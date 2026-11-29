const mongoose=require('mongoose');
const {User,EmergencyRequest}=require('./models');
const {sendPushToUser}=require('./notifications');
const clean=(v,max)=>String(v??'').trim().slice(0,max);
const validPhone=v=>/^[+0-9 ()-]{7,20}$/.test(v);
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
 app.post('/api/emergency/request',auth('patient'),async(req,res)=>{
  const patientName=clean(req.body.patientName,80),contactPhone=clean(req.body.contactPhone,20),requestType=req.body.requestType==='ambulance'?'ambulance':'assistance',pickupAddress=clean(req.body.pickupAddress,300),dropAddress=clean(req.body.dropAddress,300),hospital=clean(req.body.hospital,160),city=clean(req.body.city,80),details=clean(req.body.details,1000)||(requestType==='ambulance'?'No additional details':'');
  if(!patientName||!validPhone(contactPhone)||!hospital||!city||!details)return res.status(400).json({error:'Please complete patient, contact, destination, city and details'});
  if(requestType==='ambulance'&&(!pickupAddress||!dropAddress))return res.status(400).json({error:'Pickup and drop addresses are required for an ambulance request'});
  const request=await EmergencyRequest.create({patient:req.user._id,patientName,contactPhone,requestType,pickupAddress,dropAddress,hospital,city,details});
  const admins=await User.find({role:'admin'}).select('_id');
  const title=requestType==='ambulance'?'New ambulance booking request':'Emergency assistance request';
  const message=requestType==='ambulance'?`${patientName} requested an ambulance in ${city}. Please call ${contactPhone} to confirm.`:`${patientName} needs assistance at ${hospital}, ${city}`;
  await Promise.all(admins.map(a=>sendPushToUser(a._id,title,message,{emergencyRequestId:String(request._id),screen:'admin-emergency'}).catch(()=>{})));
  res.status(201).json({request,notice:requestType==='ambulance'?'Ambulance request sent to Admin. Admin will call you to verify details and confirm availability. Your request is not confirmed until Admin confirms it. For an immediate medical emergency in India, call 112.':'This sends a request to Care Associate administrators; it is not an emergency dispatch service. For immediate danger or medical emergency in India, call 112.'});
 });
 app.get('/api/emergency/mine',auth('patient'),async(req,res)=>{
  res.json(await EmergencyRequest.find({patient:req.user._id}).sort('-createdAt'));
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
  const messages={called:'Our administrator has marked your ambulance request as called. Please keep your phone available.',confirmed:'Your ambulance request has been confirmed by the administrator.',rejected:'The administrator could not confirm your ambulance request. Please contact support or call 112 for an immediate emergency.',acknowledged:'Your assistance request has been acknowledged.'};
  if(messages[req.body.status])await sendPushToUser(request.patient,req.body.status==='confirmed'?'Ambulance request confirmed':'Update on your request',messages[req.body.status],{emergencyRequestId:String(request._id),screen:'emergency-history'}).catch(()=>{});
  res.json(request);
 });
}
module.exports={mountPhase5Routes};
