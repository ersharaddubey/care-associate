const test=require('node:test');
const assert=require('node:assert/strict');
const express=require('express');
const {app}=require('../index');
const {SiteContent,SiteImage}=require('../models');
const {mountCmsRoutes,sanitizeContent,parseImageDataUrl,MAX_IMAGE_BYTES}=require('../cms');
function has(method,path){return app._router.stack.some(x=>x.route&&x.route.path===path&&x.route.methods[method]);}
const PNG='data:image/png;base64,'+Buffer.from('89504e470d0a1a0a','hex').toString('base64');

test('website content routes are mounted on the API',()=>{
 assert.equal(has('get','/api/content'),true);
 assert.equal(has('get','/api/uploads/:name'),true);
 assert.equal(has('put','/api/admin/cms/content'),true);
 assert.equal(has('post','/api/admin/cms/upload'),true);
});
test('sanitizeContent keeps only valid keys, limits sizes and cleans phone numbers',()=>{
 const out=sanitizeContent({
  text:{'home.1':'Hello','bad key!':'x','home.2':42,'home.3':'y'.repeat(5000)},
  sliders:{home:Array.from({length:20},(_,i)=>({image:'/a.svg',title:'t'+i,caption:'c',extra:'ignored'})),'bad page!':[{}],faq:'nope'},
  settings:{phone:'+91 89220-96699 <script>',whatsapp:'918922096699abc',other:'x'}
 });
 assert.deepEqual(Object.keys(out.text).sort(),['home.1','home.3']);
 assert.equal(out.text['home.3'].length,4000);
 assert.equal(out.sliders.home.length,12);
 assert.deepEqual(Object.keys(out.sliders.home[0]).sort(),['caption','image','title']);
 assert.equal(out.sliders['bad page!'],undefined);
 assert.equal(out.sliders.faq,undefined);
 assert.equal(out.settings.phone,'+91 89220-96699 ');
 assert.equal(out.settings.whatsapp,'918922096699');
 assert.equal(out.settings.other,undefined);
});
test('parseImageDataUrl accepts raster images and rejects SVG, junk and oversized files',()=>{
 assert.equal(parseImageDataUrl(PNG).type,'image/png');
 assert.ok(parseImageDataUrl('data:image/svg+xml;base64,PHN2Zy8+').error);
 assert.ok(parseImageDataUrl('not an image').error);
 assert.ok(parseImageDataUrl(undefined).error);
 const big='data:image/png;base64,'+Buffer.alloc(MAX_IMAGE_BYTES+1).toString('base64');
 assert.ok(parseImageDataUrl(big).error);
});
test('content editor API saves, serves and protects website content',async()=>{
 const store={doc:null,images:new Map()};
 const origs=[SiteContent.findOne,SiteContent.findOneAndUpdate,SiteImage.create,SiteImage.findOne];
 SiteContent.findOne=()=>({lean:async()=>store.doc});
 SiteContent.findOneAndUpdate=async(_q,u)=>{store.doc={...u.$set,updatedAt:new Date('2026-01-01')};return store.doc;};
 SiteImage.create=async(d)=>{store.images.set(d.name,d);return d;};
 SiteImage.findOne=async({name})=>store.images.get(name)||null;
 const mini=express();mini.use(express.json({limit:'9mb'}));
 // stand-in for the real JWT auth(): the Authorization header picks the signed-in admin
 const fakeAuth=()=>(req,res,next)=>{
  const who=req.headers.authorization;
  if(who==='primary'){req.user={_id:'a1',role:'admin'};return next();}
  if(who==='staff-users'){req.user={_id:'a2',role:'admin',adminPermissions:['users']};return next();}
  if(who==='staff-site'){req.user={_id:'a3',role:'admin',adminPermissions:['website']};return next();}
  res.status(401).json({error:'Please log in again'});
 };
 mountCmsRoutes(mini,fakeAuth);
 const server=await new Promise(r=>{const s=mini.listen(0,()=>r(s));});
 const base='http://127.0.0.1:'+server.address().port;
 const call=(path,{method='GET',auth,body}={})=>fetch(base+path,{method,headers:{'Content-Type':'application/json',...(auth?{Authorization:auth}:{})},body:body?JSON.stringify(body):undefined});
 try{
  // public read works before anything is saved
  let r=await call('/api/content');assert.equal(r.status,200);
  assert.deepEqual(await r.json(),{text:{},sliders:{},settings:{},updatedAt:null});
  // saving requires a signed-in admin with website access
  assert.equal((await call('/api/admin/cms/content',{method:'PUT',body:{text:{'home.1':'x'}}})).status,401);
  assert.equal((await call('/api/admin/cms/content',{method:'PUT',auth:'staff-users',body:{text:{'home.1':'x'}}})).status,403);
  assert.equal((await call('/api/admin/cms/upload',{method:'POST',auth:'staff-users',body:{data:PNG}})).status,403);
  r=await call('/api/admin/cms/content',{method:'PUT',auth:'primary',body:{text:{'home.1':'New heading'},settings:{phone:'+91 99999 11111'}}});
  assert.equal(r.status,200);
  r=await call('/api/admin/cms/content',{method:'PUT',auth:'staff-site',body:{text:{'home.1':'Staff edit'}}});
  assert.equal(r.status,200);
  r=await call('/api/content');const saved=await r.json();
  assert.equal(saved.text['home.1'],'Staff edit');
  assert.match(r.headers.get('cache-control'),/s-maxage/);
  // upload + serve
  assert.equal((await call('/api/admin/cms/upload',{method:'POST',auth:'primary',body:{data:'data:image/svg+xml;base64,PHN2Zy8+'}})).status,400);
  r=await call('/api/admin/cms/upload',{method:'POST',auth:'primary',body:{data:PNG}});
  assert.equal(r.status,200);
  const {url}=await r.json();
  assert.match(url,/^\/api\/uploads\/[a-f0-9]{20}\.png$/);
  r=await call(url);
  assert.equal(r.status,200);
  assert.equal(r.headers.get('content-type'),'image/png');
  assert.equal(r.headers.get('x-content-type-options'),'nosniff');
  assert.equal(Buffer.from(await r.arrayBuffer()).toString('hex'),'89504e470d0a1a0a');
  assert.equal((await call('/api/uploads/not-a-real-name.png')).status,404);
  assert.equal((await call('/api/uploads/'+'0'.repeat(20)+'.png')).status,404);
 }finally{
  SiteContent.findOne=origs[0];SiteContent.findOneAndUpdate=origs[1];SiteImage.create=origs[2];SiteImage.findOne=origs[3];
  await new Promise(r=>server.close(r));
 }
});
