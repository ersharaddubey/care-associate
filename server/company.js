const bcrypt=require('bcryptjs'),jwt=require('jsonwebtoken'),crypto=require('crypto'),mongoose=require('mongoose');
const {Company,DonationCoupon}=require('./models');
const cf=require('./cashfree');
const {rateLimit}=require('./rateLimit');
const {sendError}=require('./errors');
const t=(v,n)=>String(v||'').trim().slice(0,n);
const url=v=>{const s=t(v,500);if(s&&!/^https:\/\/\S+$/i.test(s))throw new Error('Links must start with https://');return s;};
const wrap=f=>(req,res)=>f(req,res).catch(e=>sendError(res,e));
const secret=()=>{if(!process.env.JWT_SECRET)throw new Error('Login is not configured');return process.env.JWT_SECRET+':company';};
const auth=async(req,res,next)=>{try{const d=jwt.verify(String(req.headers.authorization||'').replace('Bearer ',''),secret());req.company=await Company.findById(d.cid);if(!req.company)throw 0;next();}catch{res.status(401).json({error:'Please sign in again'});}};
const profile=c=>({name:c.name,email:c.email,whatsapp:c.whatsapp,logo:c.logo,website:c.website,about:c.about,offerTitle:c.offerTitle,offerCode:c.offerCode});
const session=c=>({token:jwt.sign({cid:c._id},secret(),{expiresIn:'7d'}),company:profile(c)});
function apply(c,b){
 for(const [k,n] of [['name',120],['whatsapp',20],['about',300],['offerTitle',120],['offerCode',40]])if(b[k]!==undefined&&(k!=='name'||t(b[k],n)))c[k]=t(b[k],n);
 for(const k of ['logo','website'])if(b[k]!==undefined)c[k]=url(b[k]);
}
async function settle(x){
 const o=await cf.fetchCashfreeOrder(x.orderId);
 if(o.order_status==='PAID'&&Number(o.order_amount)===x.originalAmount)await DonationCoupon.updateOne({_id:x._id,paidAt:null},{$set:{active:true,paidAt:new Date()}});
}
function mountCompanyRoutes(app){
 app.use(['/api/company/register','/api/company/login'],rateLimit({scope:'company-auth',limit:10,windowMs:600000}));
 app.post('/api/company/register',wrap(async(req,res)=>{
  const email=t(req.body.email,254).toLowerCase(),password=String(req.body.password||'');
  if(!t(req.body.name,120)||!/^\S+@\S+\.\S+$/.test(email)||password.length<8)throw new Error('Enter company name, a valid email and a password of 8+ characters');
  if(await Company.exists({email}))throw new Error('This email is already registered');
  const c=new Company({email,password:await bcrypt.hash(password,12)});apply(c,req.body);await c.save();res.status(201).json(session(c));
 }));
 app.post('/api/company/login',wrap(async(req,res)=>{
  const c=await Company.findOne({email:t(req.body.email,254).toLowerCase()});
  if(!c||!(await bcrypt.compare(String(req.body.password||''),c.password)))throw new Error('Wrong email or password');
  res.json(session(c));
 }));
 app.get('/api/company/me',auth,wrap(async(req,res)=>{
  for(const x of await DonationCoupon.find({company:req.company._id,paidAt:null}).sort('-createdAt').limit(5))await settle(x).catch(()=>{});
  const list=await DonationCoupon.find({company:req.company._id,paidAt:{$ne:null}}).populate('redemptions.patient','name').sort('-createdAt').lean();
  res.json({company:profile(req.company),
   coupons:list.map(x=>({code:x.code,amount:x.originalAmount,remaining:x.remainingAmount})),
   usage:list.flatMap(x=>x.redemptions.filter(r=>r.status==='used').map(r=>({code:x.code,name:String(r.patient?.name||'Patient').split(' ')[0],amount:r.amount,date:r.usedAt})))});
 }));
 app.patch('/api/company/me',auth,wrap(async(req,res)=>{apply(req.company,req.body);await req.company.save();res.json({company:profile(req.company)});}));
 app.post('/api/company/fund',auth,wrap(async(req,res)=>{
  const amount=Number(req.body.amount),phone=req.company.whatsapp.replace(/\D/g,'').slice(-10);
  if(!Number.isInteger(amount)||amount<50||amount>100000)throw new Error('Enter a whole amount from ₹50 to ₹100000');
  if(phone.length!==10)throw new Error('Save a 10-digit WhatsApp number before paying');
  const orderId='CO_'+Date.now()+'_'+crypto.randomBytes(4).toString('hex'),env=cf.cashfreeConfig().environment;
  const order=await cf.cashfreeRequest('POST','/orders',{order_id:orderId,order_amount:amount,order_currency:'INR',customer_details:{customer_id:String(req.company._id),customer_phone:phone,customer_email:req.company.email},order_note:'Company sponsored coupon',order_meta:{return_url:cf.webAppUrl()+'/company/'}});
  await DonationCoupon.create({company:req.company._id,source:'company',originalAmount:amount,remainingAmount:amount,orderId,active:false,code:'SP'+crypto.randomBytes(5).toString('hex').toUpperCase()});
  res.json({paymentSessionId:order.payment_session_id,environment:env});
 }));
 app.get('/api/sponsors',wrap(async(req,res)=>{
  const list=await DonationCoupon.find({source:'company',active:true,remainingAmount:{$gt:0}}).populate('company').limit(100).lean();
  res.json({items:list.filter(x=>x.company).map(x=>{const {email,whatsapp,...c}=profile(x.company);return {...c,couponId:x._id,amount:x.remainingAmount};})});
 }));
}
module.exports={mountCompanyRoutes};
