const { alertAdmin } = require('./alerts');
const mongoose=require('mongoose');
const {User,EmergencyRequest}=require('./models');
const {notifyUser}=require('./notifications');
const {sendMail}=require('./mail');
const clean=(v,max)=>String(v??'').trim().slice(0,max);
const validPhone=v=>/^[+0-9 ()-]{7,20}$/.test(v);
const SUPPORT_PHONE = process.env.SUPPORT_PHONE || '+918922096699';

/** Status notices go by email only (no SMS). Resolves email from linked patient or phone match. */
async function resolveContactEmail(request) {
  if (request.patient) {
    const u = await User.findById(request.patient).select('email emailVerified phone');
    if (u?.email && u.emailVerified) return u.email;
  }
  const digits = String(request.contactPhone || '').replace(/\D/g, '');
  if (digits.length >= 7) {
    const u = await User.findOne({
      phone: new RegExp(digits.slice(-10) + '$'),
      emailVerified: true,
      email: { $exists: true, $ne: '' },
    }).select('email');
    if (u?.email) return u.email;
  }
  return null;
}

async function sendEmergencyStatusEmail(request, status) {
  const templates = {
    pending: {
      subject: 'Care Associate — emergency request received',
      text: `We received your ${request.requestType} request for ${request.patientName}. Typical admin callback: 5–15 minutes. Keep phone ${request.contactPhone} free. Support: ${SUPPORT_PHONE}. For life emergencies in India call 112.`,
    },
    called: {
      subject: 'Care Associate — admin is calling you',
      text: `Our admin has marked your request as "called". Please keep ${request.contactPhone} free. If you missed the call, contact support ${SUPPORT_PHONE}. Typical callback window: 5–15 min. Life emergency: 112.`,
    },
    confirmed: {
      subject: 'Care Associate — ambulance request confirmed',
      text: `Your ambulance request for ${request.patientName} in ${request.city} is confirmed. Stay reachable on ${request.contactPhone}. Support: ${SUPPORT_PHONE}.`,
    },
    rejected: {
      subject: 'Care Associate — request could not be confirmed',
      text: `We could not confirm your request. Call support ${SUPPORT_PHONE} or 112 for a medical emergency.`,
    },
    acknowledged: {
      subject: 'Care Associate — assistance request acknowledged',
      text: `Your assistance request has been acknowledged. We may call ${request.contactPhone}. Support: ${SUPPORT_PHONE}.`,
    },
    closed: {
      subject: 'Care Associate — request closed',
      text: `Your emergency request is closed. Support: ${SUPPORT_PHONE}.`,
    },
  };
  const t = templates[status];
  if (!t) return { sent: false, reason: 'no_template' };
  const to = await resolveContactEmail(request);
  if (!to) return { sent: false, reason: 'no_email' };
  try {
    await sendMail({
      to,
      subject: t.subject,
      text: t.text,
      html: `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:24px;color:#14233A"><h2>Care Associate</h2><p>${t.text}</p><p style="color:#666;font-size:13px">Not a hospital. Not 112. Non-medical coordination only.</p></div>`,
    });
    return { sent: true, to };
  } catch (e) {
    console.error('Emergency status email failed:', e.message);
    return { sent: false, reason: e.message };
  }
}

function mountPhase5Routes(app,auth){
 app.get('/api/patient/experience',auth('patient'),async(req,res)=>{
  const favourites=await User.find({_id:{$in:req.user.favoriteHelpers||[]},role:'helper',verified:true}).select('name city available');
  res.json({familyProfiles:req.user.familyProfiles||[],savedHospitals:req.user.savedHospitals||[],favourites,language:req.user.language||'en'});
 });
 app.post('/api/patient/favourites/:helperId',auth('patient'),async(req,res)=>{
  if(!mongoose.isValidObjectId(req.params.helperId))return res.status(400).json({error:'Invalid Care Associate'});
  const helper=await User.findOne({_id:req.params.helperId,role:'helper',verified:true});
  if(!helper)return res.status(404).json({error:'Verified Care Associate not found'});
  const exists=(req.user.favoriteHelpers||[]).some(id=>String(id)===String(helper._id));
  await User.updateOne({_id:req.user._id},exists?{$pull:{favoriteHelpers:helper._id}}:{$addToSet:{favoriteHelpers:helper._id}});
  res.json({favourite:!exists});
 });
 app.post('/api/patient/family',auth('patient'),async(req,res)=>{
  const name=clean(req.body.name,80),relation=clean(req.body.relation,40),phone=clean(req.body.phone,20),notes=clean(req.body.notes,300),age=req.body.age===''||req.body.age==null?undefined:Number(req.body.age);
  if(!name||!relation)return res.status(400).json({error:'Name and relationship are required'});
  if(phone&&!validPhone(phone))return res.status(400).json({error:'Enter a valid contact number'});
  if(age!==undefined&&(!Number.isInteger(age)||age<0||age>120))return res.status(400).json({error:'Enter a valid age'});
  req.user.familyProfiles.push({name,relation,phone,notes,age});await req.user.save();
  res.status(201).json(req.user.familyProfiles);
 });
 app.patch('/api/patient/family/:id',auth('patient'),async(req,res)=>{
  const p=req.user.familyProfiles.id(req.params.id);if(!p)return res.status(404).json({error:'Family profile not found'});
  for(const key of ['name','relation','phone','notes'])if(req.body[key]!==undefined)p[key]=clean(req.body[key],key==='notes'?300:key==='name'?80:key==='relation'?40:20);
  if(req.body.age!==undefined){const age=Number(req.body.age);if(!Number.isInteger(age)||age<0||age>120)return res.status(400).json({error:'Enter a valid age'});p.age=age;}
  if(!p.name||!p.relation||(p.phone&&!validPhone(p.phone)))return res.status(400).json({error:'Please check family profile details'});
  await req.user.save();res.json(req.user.familyProfiles);
 });
 app.delete('/api/patient/family/:id',auth('patient'),async(req,res)=>{
  const p=req.user.familyProfiles.id(req.params.id);if(!p)return res.status(404).json({error:'Family profile not found'});
  p.deleteOne();await req.user.save();res.json(req.user.familyProfiles);
 });
 app.post('/api/patient/hospitals',auth('patient'),async(req,res)=>{
  const name=clean(req.body.name,160),city=clean(req.body.city,80).toLowerCase(),address=clean(req.body.address,300);
  if(!name||!city)return res.status(400).json({error:'Hospital name and city are required'});
  if((req.user.savedHospitals||[]).some(h=>h.name.toLowerCase()===name.toLowerCase()&&h.city===city))return res.status(409).json({error:'This hospital is already saved'});
  req.user.savedHospitals.push({name,city,address});await req.user.save();res.status(201).json(req.user.savedHospitals);
 });
 app.delete('/api/patient/hospitals/:id',auth('patient'),async(req,res)=>{
  const h=req.user.savedHospitals.id(req.params.id);if(!h)return res.status(404).json({error:'Saved hospital not found'});
  h.deleteOne();await req.user.save();res.json(req.user.savedHospitals);
 });
 app.put('/api/me/language',auth('patient','helper','admin'),async(req,res)=>{
  if(!['en','hi'].includes(req.body.language))return res.status(400).json({error:'Language must be en or hi'});
  req.user.language=req.body.language;await req.user.save();res.json({language:req.user.language});
 });
 async function createEmergencyRequest(req,res,{patientId,isGuest}){
  const patientName=clean(req.body.patientName,80),contactPhone=clean(req.body.contactPhone,20),requestType=req.body.requestType==='ambulance'?'ambulance':'assistance',pickupAddress=clean(req.body.pickupAddress,300),dropAddress=clean(req.body.dropAddress,300),hospital=clean(req.body.hospital,160),city=clean(req.body.city,80),details=clean(req.body.details,1000)||(requestType==='ambulance'?'No additional details':'');
  if(!patientName||!validPhone(contactPhone)||!hospital||!city||!details)return res.status(400).json({error:'Please complete patient name, contact phone, hospital, city and details'});
  if(requestType==='ambulance'&&(!pickupAddress||!dropAddress))return res.status(400).json({error:'Pickup and drop addresses are required for an ambulance request'});
  // Duplicate guard: same phone + type within last 2 minutes
  const recent = await EmergencyRequest.findOne({
    contactPhone: contactPhone,
    requestType,
    createdAt: { $gt: new Date(Date.now() - 2 * 60 * 1000) },
    status: { $in: ['pending', 'called', 'acknowledged'] },
  }).sort({ createdAt: -1 }).lean();
  if (recent) {
    return res.status(409).json({
      error: 'You already sent a request about 2 minutes ago. Please wait for Admin to call, or call support.',
      duplicate: true,
      request: { _id: recent._id, status: recent.status, createdAt: recent.createdAt },
      notice: 'Typical admin callback: 5–15 min. Call support if urgent.',
    });
  }
  const request=await EmergencyRequest.create({patient:patientId||undefined,isGuest:!!isGuest,patientName,contactPhone,requestType,pickupAddress,dropAddress,hospital,city,details});
  await alertAdmin(requestType==='ambulance'?'EMERGENCY: ambulance request':'EMERGENCY: assistance request',{Name:patientName,Phone:contactPhone,Type:requestType,City:city,Hospital:hospital,Pickup:pickupAddress,Drop:dropAddress,Details:details,Account:isGuest?'Guest':'Registered','Request ID':String(request._id),Time:request.createdAt});
  const admins=await User.find({role:'admin'}).select('_id');
  const title=requestType==='ambulance'?(isGuest?'New guest ambulance request':'New ambulance booking request'):(isGuest?'Guest assistance request':'Emergency assistance request');
  const message=requestType==='ambulance'?`${patientName} requested an ambulance in ${city}. Please call ${contactPhone} to confirm.`:`${patientName} needs assistance at ${hospital}, ${city}`;
  await Promise.all(admins.map(a=>notifyUser(a._id,title,message,{emergencyRequestId:String(request._id),screen:'admin-emergency'}).catch(()=>{})));
  const notice=requestType==='ambulance'
    ?'Request sent to Admin. Typical callback: 5–15 min. Not confirmed until Admin confirms. Status emails go to your registered email when available. For a medical emergency in India, call 112.'
    :'Request sent to administrators. Typical callback: 5–15 min. Status emails go to your registered email when available. For immediate danger in India, call 112.';
  // Email status notice (no SMS) — only if we can resolve a verified email
  const emailResult = await sendEmergencyStatusEmail(request, 'pending').catch(() => ({ sent: false }));
  res.status(201).json({request:{_id:request._id,status:request.status,requestType:request.requestType,patientName:request.patientName,contactPhone:request.contactPhone,city:request.city,createdAt:request.createdAt,isGuest:!!isGuest},notice,emailNotice:emailResult});
 }

 // Authenticated patient emergency request
 app.post('/api/emergency/request',auth('patient'),async(req,res)=>{
  return createEmergencyRequest(req,res,{patientId:req.user._id,isGuest:false});
 });

 // Guest emergency request — no account required (phone is the contact path)
 app.post('/api/emergency/request-guest',async(req,res)=>{
  return createEmergencyRequest(req,res,{patientId:null,isGuest:true});
 });

 // Guest status lookup by phone + request id (last 10 digits match)
 app.get('/api/emergency/status',async(req,res)=>{
  const id=clean(req.query.id,40),phone=clean(req.query.phone,20).replace(/\D/g,'');
  if(!id||!mongoose.isValidObjectId(id)||phone.length<7)return res.status(400).json({error:'Request id and contact phone are required'});
  const request=await EmergencyRequest.findById(id).select('status requestType patientName contactPhone city hospital pickupAddress dropAddress details isGuest createdAt calledAt confirmedAt');
  if(!request)return res.status(404).json({error:'Request not found'});
  const stored=String(request.contactPhone||'').replace(/\D/g,'');
  if(!stored.endsWith(phone.slice(-10))&&!phone.endsWith(stored.slice(-10)))return res.status(403).json({error:'Phone number does not match this request'});
  res.json({request});
 });

 app.get('/api/emergency/mine',auth('patient'),async(req,res)=>{
  const phone=String(req.user.phone||'').replace(/\D/g,'');
  const mine=await EmergencyRequest.find({$or:[{patient:req.user._id},...(phone.length>=7?[{isGuest:true,contactPhone:new RegExp(phone.slice(-10)+'$')}]:[])]}).sort('-createdAt').limit(50);
  res.json(mine);
 });
 app.get('/api/admin/emergency',auth('admin'),async(req,res)=>{
  res.json(await EmergencyRequest.find().populate('patient','name phone').sort('-createdAt'));
 });
 app.post('/api/admin/emergency/:id/status',auth('admin'),async(req,res)=>{
  const allowed=['called','confirmed','rejected','acknowledged','closed'];
  if(!allowed.includes(req.body.status))return res.status(400).json({error:'Invalid request status'});
  const update={status:req.body.status};
  if(req.body.status==='called')update.calledAt=new Date();
  if(req.body.status==='confirmed')update.confirmedAt=new Date();
  const request=await EmergencyRequest.findByIdAndUpdate(req.params.id,{$set:update},{new:true});
  if(!request)return res.status(404).json({error:'Emergency request not found'});
  const messages={called:'Our administrator has marked your ambulance request as called. Please keep your phone available.',confirmed:'Your ambulance request has been confirmed by the administrator.',rejected:'The administrator could not confirm your ambulance request. Please contact support or call 112 for an immediate emergency.',acknowledged:'Your assistance request has been acknowledged.',closed:'Your request has been closed.'};
  if(messages[req.body.status] && request.patient) {
    await notifyUser(request.patient,req.body.status==='confirmed'?'Ambulance request confirmed':'Update on your request',messages[req.body.status],{type:'emergency',emergencyRequestId:String(request._id),screen:'emergency-history'}).catch(()=>{});
  }
  // Status notices by email only (no SMS). "called" email includes support number as missed-call fallback.
  const emailNotice = await sendEmergencyStatusEmail(request, req.body.status).catch((e) => ({ sent: false, reason: e.message }));
  res.json({ ...((request.toObject && request.toObject()) || request), emailNotice });
 });
}
module.exports={mountPhase5Routes};
