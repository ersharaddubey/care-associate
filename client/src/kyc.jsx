import React,{useState} from 'react';

const DOCS=[['aadhaar','Aadhaar card (masked)'],['pan','PAN card'],['photo','Your photo (optional)']];

// Shrink large camera photos so uploads stay well under the server's request limit.
function toJpeg(file){return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const k=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);resolve(c.toDataURL('image/jpeg',0.8))};img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('Choose a JPG or PNG image.'))};img.src=url})}

export async function uploadKyc(post,files){
 let user=null;const failed=[];
 for(const [type,label] of DOCS){if(!files[type])continue;try{user=await post('/me/kyc/'+type,{image:files[type].data})}catch{failed.push(label)}}
 return {user,failed};
}

function FileField({label,done,onPick,msg}){
 return <label className="feature-field">{label}{done&&<small> ✓ {done}</small>}<input type="file" accept="image/jpeg,image/png" onChange={async e=>{const file=e.target.files?.[0];if(!file)return;try{onPick({name:file.name,data:await toJpeg(file)})}catch(x){e.target.value='';msg(x.message)}}}/></label>;
}

export function KycPicker({files,setFiles,msg}){
 return <fieldset className="kyc-box"><legend>Identity documents</legend><p>Upload your Aadhaar or PAN card (at least one). JPG or PNG only. Show only the last 4 digits of your Aadhaar number.</p>
  {DOCS.map(([type,label])=><FileField key={type} label={label} done={files[type]?.name} msg={msg} onPick={f=>setFiles(v=>({...v,[type]:f}))}/>)}
 </fieldset>;
}

export function KycProfile({user,api,msg,onUserChange}){
 const [busy,B]=useState(false);
 const upload=async(type,file)=>{B(true);try{onUserChange(await api('/me/kyc/'+type,'POST',{image:file.data}));msg('Uploaded')}catch(e){msg(e.message)}finally{B(false)}};
 return <section className="card listing"><h2>Identity documents</h2><p>Aadhaar or PAN is required for verification. Replacing either one sends your account for review again.</p>
  {DOCS.map(([type,label])=><FileField key={type} label={label} done={user[type+'Uploaded']?'Uploaded':''} msg={msg} onPick={f=>upload(type,f)}/>)}
  {busy&&<p>Uploading…</p>}
 </section>;
}
