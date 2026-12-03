import React,{useEffect,useState} from 'react';

const Panel=({title,children,actions})=><section className="card listing feature-panel"><div className="section-title"><h2>{title}</h2>{actions}</div>{children}</section>;
const Field=({label,...props})=><label className="feature-field">{label}<input {...props}/></label>;
const money=v=>'₹'+Number(v||0).toLocaleString('en-IN',{maximumFractionDigits:2});
const when=v=>v?new Date(v).toLocaleString('en-IN'):'—';
const Empty=()=> <p className="empty">No records yet.</p>;

function Profile({user,api,msg,onUserChange}){
 const [f,F]=useState({name:user?.name||'',city:user?.city||'',address:user?.address||'',language:user?.language||'en',upiId:user?.upiId||''});
 const [coverage,C]=useState((user?.hospitalCoverage||[]).map(x=>({name:x.name||'',city:x.city||'',address:x.address||''})));
 const save=async e=>{e.preventDefault();try{const d=await api('/me/profile','PUT',{...f,...(user?.role==='helper'?{hospitalCoverage:coverage}:{})});onUserChange(d);msg('Profile updated')}catch(x){msg(x.message)}};
 return <Panel title="Edit profile"><form onSubmit={save}><div className="two"><Field label="Full name" required value={f.name} onChange={e=>F({...f,name:e.target.value})}/><Field label="City" required value={f.city} onChange={e=>F({...f,city:e.target.value})}/></div><label className="feature-field">Address<textarea value={f.address} onChange={e=>F({...f,address:e.target.value})}/></label><label className="feature-field">Language<select value={f.language} onChange={e=>F({...f,language:e.target.value})}><option value="en">English</option><option value="hi">हिन्दी</option></select></label>{user?.role==='helper'&&<><Field label="UPI ID" value={f.upiId} onChange={e=>F({...f,upiId:e.target.value})}/><h3>Hospital coverage</h3>{coverage.map((h,i)=><div className="feature-row" key={i}><Field label="Hospital" value={h.name} onChange={e=>C(a=>a.map((x,j)=>i===j?{...x,name:e.target.value}:x))}/><Field label="City" value={h.city} onChange={e=>C(a=>a.map((x,j)=>i===j?{...x,city:e.target.value}:x))}/><Field label="Address" value={h.address} onChange={e=>C(a=>a.map((x,j)=>i===j?{...x,address:e.target.value}:x))}/><button type="button" onClick={()=>C(a=>a.filter((_,j)=>j!==i))}>Remove</button></div>)}<button type="button" onClick={()=>C(a=>[...a,{name:'',city:'',address:''}])}>+ Add hospital</button></>}<button className="primary">Save changes</button></form></Panel>
}

function PatientTools({api,msg}){
 const [d,D]=useState(null),[f,F]=useState({name:'',relation:'',phone:'',age:'',notes:''}),[h,H]=useState({name:'',city:'',address:''});
 const load=()=>api('/patient/experience').then(D).catch(e=>msg(e.message));useEffect(()=>{load()},[]);
 return <><Panel title="Family profiles" actions={<button onClick={load}>Refresh</button>}>{(d?.familyProfiles||[]).map(x=><article key={x._id}><div><b>{x.name} · {x.relation}</b><p>{x.phone||''} {x.age||''}</p></div><button onClick={async()=>{await api('/patient/family/'+x._id,'DELETE');load()}}>Remove</button></article>)}<form onSubmit={async e=>{e.preventDefault();try{await api('/patient/family','POST',f);F({name:'',relation:'',phone:'',age:'',notes:''});load();msg('Family profile saved')}catch(x){msg(x.message)}}}><div className="two"><Field label="Name" required value={f.name} onChange={e=>F({...f,name:e.target.value})}/><Field label="Relation" required value={f.relation} onChange={e=>F({...f,relation:e.target.value})}/></div><div className="two"><Field label="Phone" value={f.phone} onChange={e=>F({...f,phone:e.target.value})}/><Field label="Age" value={f.age} onChange={e=>F({...f,age:e.target.value})}/></div><Field label="Notes" value={f.notes} onChange={e=>F({...f,notes:e.target.value})}/><button className="primary">Add family member</button></form></Panel><Panel title="Saved hospitals">{(d?.savedHospitals||[]).map(x=><article key={x._id}><b>{x.name} · {x.city}</b><button onClick={async()=>{await api('/patient/hospitals/'+x._id,'DELETE');load()}}>Remove</button></article>)}<form onSubmit={async e=>{e.preventDefault();try{await api('/patient/hospitals','POST',h);H({name:'',city:'',address:''});load()}catch(x){msg(x.message)}}}><div className="two"><Field label="Hospital" required value={h.name} onChange={e=>H({...h,name:e.target.value})}/><Field label="City" required value={h.city} onChange={e=>H({...h,city:e.target.value})}/></div><Field label="Address" value={h.address} onChange={e=>H({...h,address:e.target.value})}/><button className="primary">Save hospital</button></form></Panel><Panel title="Favourite Care Associates">{(d?.favourites||[]).map(x=><article key={x._id}>{x.name} · {x.city} · {x.available===false?'Unavailable':'Available'}</article>)}</Panel></>
}

function SimpleRecords({api,msg,page}){
 const cfg={
  documents:['/documents',null],jobs:['/bookings/open',null],
  emergency:['/emergency/mine','/emergency/request'],
  safety:['/incidents/mine','/incidents'],
  performance:['/helper/performance',null],
  earnings:['/helper/earnings','/helper/payouts'],
  calendar:['/bookings/mine',null],
  visit:['/bookings/mine',null],
  training:['/helper/training',null]
 }[page];
 const [data,D]=useState(null),[secondary,S]=useState(null),[form,F]=useState({requestType:'ambulance',patientName:'',contactPhone:'',pickupAddress:'',dropAddress:'',hospital:'',city:'',details:'',category:'safety',description:'',bookingId:''});
 const load=()=>Promise.all([api(cfg[0]),page==='earnings'?api(cfg[1]):Promise.resolve(null)]).then(([a,b])=>{D(a);S(b)}).catch(e=>msg(e.message));useEffect(()=>{load()},[page]);
 if(page==='emergency'||page==='safety')return <><Panel title={page==='emergency'?'Emergency assistance':'Safety & incident report'}><p className="notice">For immediate danger or medical emergency in India, call 112. Care Associate is not an ambulance or emergency dispatch service.</p><a className="primary" href="tel:112">Call 112</a><form onSubmit={async e=>{e.preventDefault();try{await api(cfg[1],'POST',page==='emergency'?form:{category:form.category,description:form.description,bookingId:form.bookingId});F({...form,patientName:'',contactPhone:'',description:'',details:''});load();msg('Request submitted')}catch(x){msg(x.message)}}}>{page==='emergency'?<><Field label="Patient name" required value={form.patientName} onChange={e=>F({...form,patientName:e.target.value})}/><Field label="Contact phone" required value={form.contactPhone} onChange={e=>F({...form,contactPhone:e.target.value})}/><Field label="Pickup address" value={form.pickupAddress} onChange={e=>F({...form,pickupAddress:e.target.value})}/><Field label="Drop address" value={form.dropAddress} onChange={e=>F({...form,dropAddress:e.target.value})}/><Field label="Hospital" value={form.hospital} onChange={e=>F({...form,hospital:e.target.value})}/><Field label="City" required value={form.city} onChange={e=>F({...form,city:e.target.value})}/><label className="feature-field">Details<textarea value={form.details} onChange={e=>F({...form,details:e.target.value})}/></label></>:<><label className="feature-field">Category<select value={form.category} onChange={e=>F({...form,category:e.target.value})}>{['safety','harassment','service','payment','privacy','other'].map(x=><option>{x}</option>)}</select></label><Field label="Booking ID (optional)" value={form.bookingId} onChange={e=>F({...form,bookingId:e.target.value})}/><label className="feature-field">Description<textarea required minLength="10" value={form.description} onChange={e=>F({...form,description:e.target.value})}/></label></>}<button className="primary">Submit</button></form></Panel><Panel title="Request history">{(data||[]).map(x=><article key={x._id}><b>{x.requestType||x.category} · {x.status}</b><p>{x.city||''} · {when(x.createdAt)}</p>{x.description||x.details}</article>)}</Panel></>;
 const rows=Array.isArray(data)?data:(data?.bookings||data?.reviews||data?.modules||data?.records||[]);
 return <Panel title={{performance:'My performance',earnings:'My earnings',calendar:'My availability & bookings',visit:'Visit operations',training:'Care Associate training'}[page]} actions={<button onClick={load}>Refresh</button>}>{page==='performance'&&data&&<h2>{data.ratingCount?'★ '+Number(data.ratingAverage).toFixed(2)+' / 5':'Not rated yet'}</h2>}{page==='earnings'&&data&&<h2>{money(data.associateEarning)}</h2>}{page==='training'&&data&&<p>{data.completed} / {data.total} modules completed</p>}{rows.map((x,i)=><article key={x._id||x.id||x.bookingId||i}><div><b>{x.title||x.hospital||x.service||x.name||x.key||'Record'}</b><p>{x.summary||x.status||x.description||x.comment||when(x.createdAt)}</p></div></article>)}{!rows.length&&<Empty/>}{page==='calendar'&&<p>For leave dates, use the Care Associate availability calendar in the mobile app. Web calendar controls are being added in the next pass.</p>}{page==='visit'&&<p>Booking and handover records are displayed here. Visit checklist controls will be added after the web API flow is verified.</p>}{page==='training'&&(data?.modules||[]).map(x=><article key={x.id}><b>{x.title}</b><p>{x.summary}</p>{(x.lessons||[]).map((lesson,i)=><p key={i}>{i+1}. {lesson}</p>)}</article>)}</Panel>
}

const ADMIN={
 services:'/admin/services',referrals:'/admin/referrals',wallet:'/admin/wallet/withdrawals',payouts:'/admin/reconciliation',audit:'/admin/audit-logs?limit=100',reports:'/admin/reports/operations',delivery:'/admin/notification-deliveries?limit=100',diagnostics:'/admin/client-diagnostics',finance:'/admin/finance',users:'/admin/users',staff:'/admin/staff',emergency:'/admin/emergency',incidents:'/admin/incidents',documents:'/admin/documents?status=pending'
};
function AdminPage({page,api,msg}){
 const [data,D]=useState(null);const load=()=>api(ADMIN[page]).then(D).catch(e=>msg(e.message));useEffect(()=>{load()},[page]);
 const rows=Array.isArray(data)?data:(data?.items||data?.records||data?.bookings||[]);
 return <Panel title={'Admin · '+page} actions={<button onClick={load}>Refresh</button>}><p className="notice">Administrator workspace. Confirm every payment, refund, payout and account decision against the source record before applying it.</p>{rows.map((x,i)=><article key={x._id||x.id||x.key||i}><div><b>{x.name||x.title||x.user?.name||x.helper?.name||x.patient?.name||x.action||x.key||x.category||'Record'}</b><p>{x.status||x.description||x.resource||x.phone||x.hospital||x.code||when(x.createdAt||x.at)}</p><small>{x.city||x.role||x.payoutStatus||x.reviewStatus||''}</small></div></article>)}{!rows.length&&<pre className="data-preview">{data?JSON.stringify(data,null,2):'Loading…'}</pre>}</Panel>
}

export default function FeaturePage({page,user,api,msg,onUserChange}){
 if(page==='profile')return <Profile user={user} api={api} msg={msg} onUserChange={onUserChange}/>;
 if(page==='family')return <PatientTools api={api} msg={msg}/>;
 if(page==='emergency'&&user?.role==='admin')return <AdminPage page="emergency" api={api} msg={msg}/>;
 if(page==='incidents'&&user?.role==='admin')return <AdminPage page="incidents" api={api} msg={msg}/>;
 if(page==='documents'&&user?.role==='admin')return <AdminPage page="documents" api={api} msg={msg}/>;
 if(['emergency','safety','performance','earnings','calendar','visit','training','jobs'].includes(page))return <SimpleRecords page={page} api={api} msg={msg}/>;
 if(page==='documents'&&user?.role!=='admin')return <SimpleRecords page="documents" api={api} msg={msg}/>;
 if(ADMIN[page])return <AdminPage page={page} api={api} msg={msg}/>;
 return null;
}
