const { alertAdmin } = require('./alerts');
const { notifyBooking } = require('./notifications');
const mongoose = require('mongoose');
const { User, Booking, Review, IncidentReport, Payout, AuditLog } = require('./models');
const { sendError } = require('./errors');
const { financialBreakdown } = require('./phase4');

const safe = fn => (req,res,next) => Promise.resolve(fn(req,res,next)).catch(e => sendError(res,e));
const clean = (v, n) => String(v ?? '').trim().slice(0, n);
const money = v => Math.round((Number(v) + Number.EPSILON) * 100) / 100;

function mountPhase6Routes(app, auth) {
  // Audit metadata only: never persist request bodies, identity documents, medical notes or tokens.
  app.use((req, res, next) => {
    const originalJson = res.json.bind(res);
    res.locals.phase6Response = null;
    res.json = body => { res.locals.phase6Response = body; return originalJson(body); };
    res.on('finish', async () => {
      if (res.statusCode >= 400) return;
      try {
        const actor = req.user;
        const path = req.path;
        let bookingId = path.match(/^\/api\/bookings\/([a-f0-9]{24})\//i)?.[1];
        const body = res.locals.phase6Response;
        let event = null;
        if (path === '/api/bookings/create-payment' && body?.bookingId) { bookingId = String(body.bookingId); event = 'booking_requested'; }
        else if (path === '/api/payments/verify' || path === '/api/payments/cashfree/webhook') {
          const orderId = req.body?.orderId || req.body?.data?.order?.order_id || req.body?.data?.payment?.order_id;
          if (orderId) {
            const b = await Booking.findOne({ cashfreeOrderId: orderId }).select('_id paymentStatus status helper');
            if (b && b.paymentStatus === 'paid') { bookingId = String(b._id); event = 'payment_confirmed'; if (b.helper) res.locals.phase6AssignedHelper = String(b.helper); }
            else if (b && b.paymentStatus === 'failed') { bookingId = String(b._id); event = 'payment_failed'; }
          }
        } else if (path.endsWith('/accept')) event = 'associate_assigned';
        else if (path.endsWith('/on-the-way')) event = 'associate_on_the_way';
        else if (path.endsWith('/start')) event = 'duty_started';
        else if (path.endsWith('/end')) event = 'duty_completed';
        else if (path.endsWith('/cancel')) event = 'booking_cancelled';
        else if (path.endsWith('/review')) event = 'review_submitted';
        if (bookingId && event) {
          const b = await Booking.findById(bookingId).select('status statusHistory');
          if (b) {
            if (!b.statusHistory?.some(item => item.event === event)) {
              b.statusHistory.push({ event, status: b.status, actor: actor?._id, actorRole: actor?.role || 'system', at: new Date() });
              await b.save();
            }
            if (event === 'payment_confirmed' && res.locals.phase6AssignedHelper && !b.statusHistory?.some(item => item.event === 'associate_assigned')) {
              b.statusHistory.push({ event:'associate_assigned', status:b.status, actor:undefined, actorRole:'system', at:new Date() });
              await b.save();
            }
          }
        }
        if (actor?.role === 'admin' && (['POST','PUT','PATCH','DELETE'].includes(req.method) || (req.method === 'GET' && path.endsWith('/aadhaar'))) && path.startsWith('/api/admin/')) {
          await AuditLog.create({ actor: actor._id, action: req.method, resource: path.replace(/[a-f0-9]{24}/gi, ':id'), outcome: 'success', ip: clean(req.ip, 80), at: new Date() });
        }
      } catch (e) { /* audit must not break the user request; alert through server logging */ console.error('Phase 6 audit write failed:', e.message); }
    });
    next();
  });

  // Hospital coverage is the sole associate matching criterion; no user or associate GPS is collected.
  app.get('/api/matching/associates', auth('patient'), safe(async (req,res) => {
    const city = clean(req.query.city,80).toLowerCase();
    const hospital = clean(req.query.hospital,160).toLowerCase();
    const start = new Date(req.query.startTime), end = new Date(req.query.endTime);
    if (!city || !hospital || !Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || end <= start || end-start > 240*3600000) {
      return res.status(400).json({error:'Valid hospital, city, startTime and endTime are required'});
    }
    const days=[]; const day=new Date(start); day.setHours(0,0,0,0);
    while(day<end && days.length<11){days.push(day.toISOString().slice(0,10));day.setDate(day.getDate()+1);}
    const candidates=await User.find({
      role:'helper',verified:true,isSuspended:{$ne:true},available:{$ne:false},leaveDates:{$nin:days},
      hospitalCoverage:{$elemMatch:{nameKey:hospital,city}}
    }).select('name city ratingAverage ratingCount');
    const busy=await Booking.find({helper:{$in:candidates.map(x=>x._id)},status:{$in:['accepted','on_the_way','ongoing']},startTime:{$lt:end},endTime:{$gt:start}}).distinct('helper');
    const busySet=new Set(busy.map(String));
    const rows=candidates.filter(x=>!busySet.has(String(x._id))).map(x=>({
      id:x._id,name:x.name,city:x.city,ratingAverage:x.ratingAverage||0,ratingCount:x.ratingCount||0,availability:true
    })).sort((a,b)=>b.ratingAverage-a.ratingAverage||b.ratingCount-a.ratingCount);
    res.json({associates:rows,matching:'hospital coverage and availability'});
  }));

  app.post('/api/bookings/:id/on-the-way', auth('helper'), safe(async (req,res) => {
    const b=await Booking.findOneAndUpdate({_id:req.params.id,helper:req.user._id,status:'accepted',paymentStatus:'paid'},{$set:{status:'on_the_way',onTheWayAt:new Date()}},{new:true});
    if(!b)return res.status(409).json({error:'Only your confirmed paid booking can be marked on the way'});
    await notifyBooking(b,b.patient,'Care Associate is on the way','Your Care Associate has started travelling to you.');
    res.json(b);
  }));

  app.post('/api/bookings/:id/review', auth('patient'), safe(async (req,res) => {
    const rating=Number(req.body.rating), comment=clean(req.body.comment,1000);
    if(!Number.isInteger(rating)||rating<1||rating>5)return res.status(400).json({error:'Rating must be between 1 and 5'});
    const booking=await Booking.findOne({_id:req.params.id,patient:req.user._id,status:'completed',paymentStatus:{$in:['paid','refunded']}});
    if(!booking||!booking.helper)return res.status(404).json({error:'Completed booking not found'});
    try {
      const review=await Review.create({booking:booking._id,patient:req.user._id,helper:booking.helper,rating,comment});
      const stats=await Review.aggregate([{$match:{helper:booking.helper}},{$group:{_id:null,avg:{$avg:'$rating'},count:{$sum:1}}}]);
      await User.updateOne({_id:booking.helper},{$set:{ratingAverage:Math.round((stats[0]?.avg||0)*100)/100,ratingCount:stats[0]?.count||0}});
      booking.reviewSubmittedAt=new Date(); await booking.save();
      await alertAdmin('New review',{Name:req.user.name,Rating:rating+' / 5',Comment:comment,'Booking ID':String(booking._id)});
      res.status(201).json(review);
    } catch(e) {
      if(e.code===11000)return res.status(409).json({error:'A review has already been submitted for this booking'});
      throw e;
    }
  }));

  app.post('/api/incidents', auth('patient','helper'), safe(async (req,res) => {
    const category=clean(req.body.category,50), description=clean(req.body.description,2000);
    if(!['safety','harassment','service','payment','privacy','other'].includes(category)||description.length<10)return res.status(400).json({error:'Choose a valid category and provide at least 10 characters'});
    let booking;
    if(req.body.bookingId){
      if(!mongoose.isValidObjectId(req.body.bookingId))return res.status(400).json({error:'Invalid booking'});
      booking=await Booking.findById(req.body.bookingId);
      if(!booking||![String(booking.patient),String(booking.helper)].includes(String(req.user._id)))return res.status(404).json({error:'Booking not found'});
    }
    const incident=await IncidentReport.create({reporter:req.user._id,booking:booking?._id,category,description});
    await alertAdmin('SAFETY: incident report',{Name:req.user.name,Phone:req.user.phone,Role:req.user.role,Category:category,Description:description,'Booking ID':booking&&String(booking._id)});
    res.status(201).json({id:incident._id,status:incident.status,createdAt:incident.createdAt});
  }));
  app.get('/api/incidents/mine', auth('patient','helper'), safe(async(req,res)=>{
    res.json(await IncidentReport.find({reporter:req.user._id}).select('-description').sort('-createdAt'));
  }));
  app.get('/api/admin/incidents', auth('admin'), safe(async(req,res)=>{
    res.json(await IncidentReport.find().select('+description').populate('reporter','name role').populate('booking','hospital status').sort('-createdAt'));
  }));
  app.patch('/api/admin/incidents/:id', auth('admin'), safe(async(req,res)=>{
    if(!['investigating','resolved','dismissed'].includes(req.body.status))return res.status(400).json({error:'Invalid incident status'});
    const item=await IncidentReport.findByIdAndUpdate(req.params.id,{$set:{status:req.body.status,resolutionNote:clean(req.body.resolutionNote,1000),resolvedBy:req.user._id,resolvedAt:new Date()}},{new:true});
    if(!item)return res.status(404).json({error:'Incident not found'});
    res.json(item);
  }));

  app.post('/api/admin/helpers/:id/suspension', auth('admin'), safe(async(req,res)=>{
    const suspended=!!req.body.suspended, reason=clean(req.body.reason,500);
    if(suspended&&!reason)return res.status(400).json({error:'A reason is required to suspend an associate'});
    const helper=await User.findOneAndUpdate({_id:req.params.id,role:'helper'},{$set:{isSuspended:suspended,suspensionReason:suspended?reason:'',suspendedAt:suspended?new Date():null,suspendedBy:suspended?req.user._id:null,verified:suspended?false:undefined,available:suspended?false:undefined}},{new:true});
    if(!helper)return res.status(404).json({error:'Care Associate not found'});
    res.json({id:helper._id,isSuspended:helper.isSuspended,verified:helper.verified,available:helper.available});
  }));

  app.post('/api/admin/helpers/:id/payouts', auth('admin'), safe(async(req,res)=>{
    const helper=await User.findOne({_id:req.params.id,role:'helper'});
    if(!helper)return res.status(404).json({error:'Care Associate not found'});
    const amount=money(Number(req.body.amount)), reference=clean(req.body.reference,120);
    if(req.body.status!==undefined&&!['pending','paid'].includes(req.body.status))return res.status(400).json({error:'Payout status must be pending or paid'});
    if(!Number.isFinite(amount)||amount<=0)return res.status(400).json({error:'Payout amount must be greater than zero'});
    if(req.body.status==='paid'&&!reference)return res.status(400).json({error:'A bank/UPI transfer reference is required to mark payout paid'});
    const completed=await Booking.find({helper:helper._id,status:'completed',paymentStatus:{$in:['paid','refunded']}});
    const earned=money(completed.reduce((sum,b)=>sum+financialBreakdown(b).associateNet,0));
    const prior=await Payout.find({helper:helper._id,status:{$in:['pending','paid']}});
    const reserved=money(prior.reduce((sum,p)=>sum+p.amount,0));
    if(amount>money(earned-reserved))return res.status(409).json({error:'Payout exceeds unallocated associate earnings',available:money(earned-reserved)});
    const payout=await Payout.create({helper:helper._id,amount,status:req.body.status==='paid'?'paid':'pending',reference,statusChangedBy:req.user._id,statusHistory:[{status:req.body.status==='paid'?'paid':'pending',actor:req.user._id,at:new Date()}],paidAt:req.body.status==='paid'?new Date():undefined});
    res.status(201).json(payout);
  }));
  app.patch('/api/admin/payouts/:id', auth('admin'), safe(async(req,res)=>{
    const payout=await Payout.findById(req.params.id);
    if(!payout)return res.status(404).json({error:'Payout not found'});
    if(payout.status!=='pending')return res.status(409).json({error:'Only pending payouts can be updated'});
    const status=req.body.status, reference=clean(req.body.reference,120);
    if(!['paid','failed'].includes(status))return res.status(400).json({error:'Payout status must be paid or failed'});
    if(status==='paid'&&!reference)return res.status(400).json({error:'A transfer reference is required to confirm payout'});
    payout.status=status;payout.reference=reference;payout.statusChangedBy=req.user._id;payout.statusHistory.push({status,actor:req.user._id,at:new Date()});payout.paidAt=status==='paid'?new Date():undefined;
    await payout.save();res.json(payout);
  }));
  app.get('/api/admin/audit-logs', auth('admin'), safe(async(req,res)=>{
    const limit=Math.min(100,Math.max(1,Number(req.query.limit)||50));
    const logs=await AuditLog.find().populate('actor','name phone role').sort('-at').limit(limit);
    res.json(logs);
  }));
  app.get('/api/admin/reconciliation', auth('admin'), safe(async(req,res)=>{
    const bookings=await Booking.find({status:'completed',paymentStatus:{$in:['paid','refunded']}});
    const totals=bookings.reduce((acc,b)=>{const f=financialBreakdown(b);acc.gross+=f.gross;acc.refunded+=f.refunded;acc.platformFee+=f.platformFee;acc.associateNet+=f.associateNet;return acc;},{gross:0,refunded:0,platformFee:0,associateNet:0});
    const payouts=await Payout.find().populate('helper','name phone').sort('-createdAt');
    const sum=key=>money(payouts.filter(p=>p.status===key).reduce((a,p)=>a+p.amount,0));
    res.json({currency:'INR',bookings:bookings.length,totals:Object.fromEntries(Object.entries(totals).map(([k,v])=>[k,money(v)])),payouts:{pending:sum('pending'),paid:sum('paid')},records:payouts});
  }));
}
module.exports={mountPhase6Routes};
