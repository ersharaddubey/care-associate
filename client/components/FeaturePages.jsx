import React,{useEffect,useState} from 'react';
import {FavouritePicker,UpiEditor} from './WorkspaceParity.jsx';
import {KycProfile} from './Kyc.jsx';

const Panel=({title,children,actions})=><section className="card listing feature-panel"><div className="section-title"><h2>{title}</h2>{actions}</div>{children}</section>;
const Field=({label,...props})=><label className="feature-field">{label}<input {...props}/></label>;
import {LABELS as SERVICE_LABELS} from '../lib/services.js';
const serviceLabel=id=>SERVICE_LABELS[id]||id;
const money=v=>'₹'+Number(v||0).toLocaleString('en-IN',{maximumFractionDigits:2});
const when=v=>v?new Date(v).toLocaleString('en-IN'):'—';
const Empty=()=> <p className="empty">No records yet.</p>;

function CancelRequest({b,api,msg}){
 const [reason,R]=useState(''),[sent,S]=useState(false),[busy,B]=useState(false);
 const ref=String(b._id).slice(-6).toUpperCase();
 const send=async()=>{B(true);try{await api('/support/tickets','POST',{subject:'Cancellation and refund request - booking '+ref,category:'payment',message:'Please cancel my paid booking and review a refund.\nBooking ID: '+b._id+'\nHospital: '+b.hospital+'\nScheduled: '+when(b.startTime)+'\nStatus: '+b.status+(reason.trim()?'\nReason: '+reason.trim():'')});S(true);msg('Cancellation request sent. Our team will contact you.')}catch(e){msg(e.message)}finally{B(false)}};
 if(sent)return <p className="appnotice">Cancellation and refund request sent. Track it under Support.</p>;
 return <><h3>Cancel this paid booking</h3><label className="feature-field">Reason (optional)<textarea rows={2} maxLength={300} value={reason} onChange={e=>R(e.target.value)}/></label><button className="button" disabled={busy} onClick={send}>{busy?'Sending…':'Request cancellation & refund'}</button><p className="appnotice">Paid bookings are cancelled by our team. Refund is reviewed as per the Refund &amp; Cancellation Policy.</p></>;
}

function Profile({user,api,msg,onUserChange}){
 const [f,F]=useState({name:user?.name||'',city:user?.city||'',address:user?.address||'',language:user?.language||'en',upiId:user?.upiId||''});
 const [coverage,C]=useState((user?.hospitalCoverage||[]).map(x=>({name:x.name||'',city:x.city||'',address:x.address||''})));
 const save=async e=>{e.preventDefault();try{const d=await api('/me/profile','PUT',{...f,...(user?.role==='helper'?{hospitalCoverage:coverage}:{})});onUserChange(d);msg('Profile updated')}catch(x){msg(x.message)}};
 return <Panel title="Edit profile"><form onSubmit={save}><div className="two"><Field label="Full name" required value={f.name} onChange={e=>F({...f,name:e.target.value})}/><Field label="City" required value={f.city} onChange={e=>F({...f,city:e.target.value})}/></div><label className="feature-field">Address<textarea value={f.address} onChange={e=>F({...f,address:e.target.value})}/></label><label className="feature-field">Language<select value={f.language} onChange={e=>F({...f,language:e.target.value})}><option value="en">English</option><option value="hi">हिन्दी</option></select></label>{user?.role==='helper'&&<><Field label="UPI ID" value={f.upiId} onChange={e=>F({...f,upiId:e.target.value})}/><div className="appnotice">Aadhaar verification: {user?.aadhaarUploaded?'Uploaded · pending administrator review':'Not uploaded'}</div><label className="feature-field">Upload / replace Aadhaar photo<input type="file" accept="image/jpeg,image/png" onChange={e=>{const file=e.target.files?.[0];if(!file)return;if(!['image/jpeg','image/png'].includes(file.type)||file.size>7*1024*1024){msg('Choose a JPG or PNG image up to 7 MB');return}const reader=new FileReader();reader.onload=async()=>{try{const u=await api('/me/aadhaar','POST',{image:reader.result});onUserChange(u);msg('Aadhaar uploaded; administrator review is required')}catch(x){msg(x.message)}};reader.readAsDataURL(file)}}/></label><div className="section-title"><h3>Hospital coverage</h3><button className="button" type="button" onClick={()=>C(a=>a.length<20?[...a,{name:'',city:f.city,address:''}]:a)}>+ Add hospital</button></div>{coverage.map((h,i)=><div className="feature-row" key={i}><Field label={`Hospital ${i+1}`} value={h.name} onChange={e=>C(a=>a.map((x,j)=>i===j?{...x,name:e.target.value}:x))}/><Field label="City" value={h.city} onChange={e=>C(a=>a.map((x,j)=>i===j?{...x,city:e.target.value}:x))}/><Field label="Address" value={h.address} onChange={e=>C(a=>a.map((x,j)=>i===j?{...x,address:e.target.value}:x))}/>{coverage.length>1&&<button className="button" type="button" onClick={()=>C(a=>a.filter((_,j)=>j!==i))}>Remove</button>}</div>)}</>}<button className="button">Save changes</button></form></Panel>
}

function PatientTools({api,msg}){
 const [d,D]=useState(null),[f,F]=useState({name:'',relation:'',phone:'',age:'',notes:''}),[h,H]=useState({name:'',city:'',address:''}),[editing,ED]=useState(null),[ef,EF]=useState({name:'',relation:'',phone:'',age:'',notes:''});
 const load=()=>api('/patient/experience').then(D).catch(e=>msg(e.message));useEffect(()=>{load()},[]);
 return <><Panel title="Family profiles" actions={<button className="button" onClick={load}>Refresh</button>}>{(d?.familyProfiles||[]).map(x=><article key={x._id}><div><b>{x.name} · {x.relation}</b><p>{x.phone||''} {x.age||''}</p></div><div><button className="button" onClick={()=>{ED(x._id);EF({name:x.name||'',relation:x.relation||'',phone:x.phone||'',age:x.age??'',notes:x.notes||''})}}>Edit</button><button className="button" onClick={async()=>{await api('/patient/family/'+x._id,'DELETE');load()}}>Remove</button></div>{editing===x._id&&<form onSubmit={async e=>{e.preventDefault();try{await api('/patient/family/'+x._id,'PATCH',ef);ED(null);load();msg('Family profile updated')}catch(err){msg(err.message)}}}><Field label="Name" required value={ef.name} onChange={e=>EF({...ef,name:e.target.value})}/><Field label="Relation" required value={ef.relation} onChange={e=>EF({...ef,relation:e.target.value})}/><Field label="Phone" value={ef.phone} onChange={e=>EF({...ef,phone:e.target.value})}/><Field label="Age" value={ef.age} onChange={e=>EF({...ef,age:e.target.value})}/><Field label="Notes" value={ef.notes} onChange={e=>EF({...ef,notes:e.target.value})}/><button className="button">Save family member</button></form>}</article>)}<form onSubmit={async e=>{e.preventDefault();try{await api('/patient/family','POST',f);F({name:'',relation:'',phone:'',age:'',notes:''});load();msg('Family profile saved')}catch(x){msg(x.message)}}}><div className="two"><Field label="Name" required value={f.name} onChange={e=>F({...f,name:e.target.value})}/><Field label="Relation" required value={f.relation} onChange={e=>F({...f,relation:e.target.value})}/></div><div className="two"><Field label="Phone" value={f.phone} onChange={e=>F({...f,phone:e.target.value})}/><Field label="Age" value={f.age} onChange={e=>F({...f,age:e.target.value})}/></div><Field label="Notes" value={f.notes} onChange={e=>F({...f,notes:e.target.value})}/><button className="button">Add family member</button></form></Panel><Panel title="Saved hospitals">{(d?.savedHospitals||[]).map(x=><article key={x._id}><b>{x.name} · {x.city}</b><button className="button" onClick={async()=>{await api('/patient/hospitals/'+x._id,'DELETE');load()}}>Remove</button></article>)}<form onSubmit={async e=>{e.preventDefault();try{await api('/patient/hospitals','POST',h);H({name:'',city:'',address:''});load()}catch(x){msg(x.message)}}}><div className="two"><Field label="Hospital" required value={h.name} onChange={e=>H({...h,name:e.target.value})}/><Field label="City" required value={h.city} onChange={e=>H({...h,city:e.target.value})}/></div><Field label="Address" value={h.address} onChange={e=>H({...h,address:e.target.value})}/><button className="button">Save hospital</button></form></Panel><Panel title="Favourite Care Associates">{(d?.favourites||[]).map(x=><article key={x._id}>{x.name} · {x.city} · {x.available===false?'Unavailable':'Available'}</article>)}<FavouritePicker api={api} msg={msg} favourites={d?.favourites||[]} reload={load}/></Panel></>
}

function SimpleRecords({api,msg,page,user,onUserChange}){
 const cfg={
  documents:['/documents',null],jobs:['/bookings/open',null],
  emergency:['/emergency/mine','/emergency/request'],
  safety:['/incidents/mine','/incidents'],
  performance:['/me',null],
  earnings:['/helper/earnings','/helper/payouts'],
  calendar:['/bookings/mine',null],
  visit:['/bookings/mine',null],
  training:['/helper/training',null]
 }[page];
 const [data,D]=useState(null),[form,F]=useState({requestType:'ambulance',patientName:'',contactPhone:'',pickupAddress:'',dropAddress:'',hospital:'',city:'',details:'',category:'safety',description:'',bookingId:''});
 const load=()=>api(cfg[0]).then(D).catch(e=>msg(e.message));useEffect(()=>{load()},[page]);
 if(page==='emergency'||page==='safety')return <><Panel title={page==='emergency'?'Emergency assistance':'Safety & incident report'}><p className="appnotice">For immediate danger or medical emergency in India, call 112 or your local ambulance service now. Care Associate is not an ambulance or emergency dispatch service. Ambulance requests submitted here go to the admin team for a callback; this is not real-time dispatch and vehicle availability is not guaranteed. 108/102 availability varies by state. Do not wait for this form during an emergency.</p><a className="button" href="tel:112">Call 112</a><form onSubmit={async e=>{e.preventDefault();try{await api(cfg[1],'POST',page==='emergency'?form:{category:form.category,description:form.description,bookingId:form.bookingId});F({...form,patientName:'',contactPhone:'',description:'',details:''});load();msg('Request submitted')}catch(x){msg(x.message)}}}>{page==='emergency'?<><Field label="Patient name" required value={form.patientName} onChange={e=>F({...form,patientName:e.target.value})}/><Field label="Contact phone" required value={form.contactPhone} onChange={e=>F({...form,contactPhone:e.target.value})}/><Field label="Pickup address" value={form.pickupAddress} onChange={e=>F({...form,pickupAddress:e.target.value})}/><Field label="Drop address" value={form.dropAddress} onChange={e=>F({...form,dropAddress:e.target.value})}/><Field label="Hospital" value={form.hospital} onChange={e=>F({...form,hospital:e.target.value})}/><Field label="City" required value={form.city} onChange={e=>F({...form,city:e.target.value})}/><label className="feature-field">Details<textarea value={form.details} onChange={e=>F({...form,details:e.target.value})}/></label></>:<><label className="feature-field">Category<select value={form.category} onChange={e=>F({...form,category:e.target.value})}>{['safety','harassment','service','payment','privacy','other'].map(x=><option>{x}</option>)}</select></label><Field label="Booking ID (optional)" value={form.bookingId} onChange={e=>F({...form,bookingId:e.target.value})}/><label className="feature-field">Description<textarea required minLength="10" value={form.description} onChange={e=>F({...form,description:e.target.value})}/></label></>}<button className="button">Submit</button></form></Panel><Panel title="Request history">{(data||[]).map(x=><article key={x._id}><b>{x.requestType||x.category} · {x.status}</b><p>{x.city||''} · {when(x.createdAt)}</p>{x.description||x.details}</article>)}</Panel></>;
 const rows=Array.isArray(data)?data:(data?.bookings||data?.reviews||data?.modules||data?.records||[]);
 return <Panel title={{performance:'My performance',earnings:'My earnings',calendar:'My availability & bookings',visit:'Visit operations',training:'Care Associate training'}[page]} actions={<button className="button" onClick={load}>Refresh</button>}>{page==='performance'&&data&&<><h2>{data.ratingCount?'★ '+Number(data.ratingAverage).toFixed(2)+' / 5':'Not rated yet'}</h2><p>{data.ratingCount||0} patient reviews</p></>}{page==='earnings'&&data&&<h2>{money(data.associateEarning)}</h2>}{page==='training'&&data&&<p>{data.completed} / {data.total} modules completed</p>}{rows.map((x,i)=><article key={x._id||x.id||x.bookingId||i}><div><b>{x.title||x.hospital||serviceLabel(x.service)||x.name||x.key||'Record'}</b><p>{x.summary||x.status||x.description||x.comment||when(x.createdAt)}</p></div></article>)}{!rows.length&&<Empty/>}{page==='calendar'&&<p>For leave dates, use the Care Associate availability calendar in the mobile app. Web calendar controls are being added in the next pass.</p>}{page==='visit'&&<p>Booking and handover records are displayed here. Visit checklist controls will be added after the web API flow is verified.</p>}{page==='training'&&(data?.modules||[]).map(x=><article key={x.id}><b>{x.title}</b><p>{x.summary}</p>{(x.lessons||[]).map((lesson,i)=><p key={i}>{i+1}. {lesson}</p>)}</article>)}</Panel>
}




function VisitTools({api,msg,user,bookingId,onBack}){
 const [selected,S]=useState(null),[visit,V]=useState(null),[chat,C]=useState([]),[message,M]=useState(''),[eta,E]=useState('30'),[note,N]=useState(''),[rating,G]=useState('5'),[comment,Q]=useState(''),[rescheduleAt,RS]=useState('');
 const load=()=>api('/bookings/mine').then(data=>data).catch(e=>{msg(e.message);return []});
 const open=async b=>{S(b);N('');try{const v=await api('/bookings/'+b._id+'/visit');V(v);N(v.handoverNote||'')}catch(e){V(null)}try{C(await api('/bookings/'+b._id+'/chat'))}catch(e){C([])}};
 useEffect(()=>{load().then(data=>{if(bookingId){const match=data.find(x=>String(x._id)===String(bookingId));if(match)open(match);else msg('Booking not found in your account.')}})},[bookingId]);
 const act=async(path,body,label)=>{try{await api(path,'POST',body||{});msg(label);await load();if(selected){const fresh=(await api('/bookings/mine')).find(x=>x._id===selected._id);if(fresh){S(fresh);try{V(await api('/bookings/'+fresh._id+'/visit'))}catch{}}}}catch(e){msg(e.message)}};
 const checklist=[['arrival_confirmed','Arrival confirmed'],['identity_confirmed','Patient identity confirmed'],['task_completed','Agreed task completed'],['belongings_returned','Documents and belongings returned'],['handover_completed','Handover completed']];
 const toggle=async(key,checked)=>{try{const r=await api('/bookings/'+selected._id+'/visit/checklist','PATCH',{key,checked});V(v=>({...v,checklist:r.checklist}))}catch(e){msg(e.message)}};
 const send=async()=>{try{const r=await api('/bookings/'+selected._id+'/chat','POST',{text:message});C(old=>[...old,r]);M('')}catch(e){msg(e.message)}};
 const saveNote=async()=>{try{const r=await api('/bookings/'+selected._id+'/visit/handover','PATCH',{note});V(v=>({...v,handoverNote:r.handoverNote}));msg('Handover saved')}catch(e){msg(e.message)}};
 const review=async()=>{try{await api('/bookings/'+selected._id+'/review','POST',{rating:Number(rating),comment});msg('Review submitted');load()}catch(e){msg(e.message)}};
 if(!selected)return <Panel title="Visit details" actions={<button className="button" onClick={onBack}>Back to bookings</button>}><p className="empty">Choose a booking from My bookings or My jobs to open its visit details.</p></Panel>;
 const b=selected,helper=user?.role==='helper';
 return <Panel title={'Booking · '+b.hospital} actions={<button className="button" onClick={onBack}>Back to bookings</button>}>
  <p>Status: <b>{b.status}</b> · {when(b.startTime)}</p>
  {helper&&b.status==='accepted'&&<><label className="feature-field">Arrival ETA (minutes)<input type="number" min="1" max="600" value={eta} onChange={e=>E(e.target.value)}/></label><button className="button" onClick={()=>act('/bookings/'+b._id+'/eta',{minutes:Number(eta)},'ETA shared with patient')}>Share ETA</button><button className="button" onClick={()=>act('/bookings/'+b._id+'/on-the-way',{},'Marked on the way')}>Mark on the way</button><button className="button" onClick={()=>act('/bookings/'+b._id+'/start',{},'Duty started')}>Start duty</button></>}
  {helper&&b.status==='on_the_way'&&<button className="button" onClick={()=>act('/bookings/'+b._id+'/start',{},'Duty started')}>Start duty</button>}
  {helper&&b.status==='ongoing'&&<><h3>Visit checklist</h3>{checklist.map(([key,label])=><label className="feature-field" key={key}><input type="checkbox" checked={!!visit?.checklist?.find(x=>x.key===key)?.checked} onChange={e=>toggle(key,e.target.checked)}/>{label}</label>)}<label className="feature-field">Handover note<textarea rows={3} value={note||visit?.handoverNote||''} onChange={e=>N(e.target.value)}/></label><button className="button" onClick={saveNote}>Save handover</button><div className="chips"><button className="button" onClick={()=>act('/bookings/'+b._id+'/safety-check-in',{},'Safety check-in saved')}>Safety check-in</button><button className="button" onClick={()=>act('/bookings/'+b._id+'/safety-check-out',{},'Safety check-out saved')}>Safety check-out</button><button className="button" onClick={()=>act('/bookings/'+b._id+'/end',{},'Duty completed')}>End duty</button></div></>}
  {visit&&<p className="appnotice">Safety check-in: {when(visit.safetyCheckInAt)} · Check-out: {when(visit.safetyCheckOutAt)}</p>}
  {['accepted','on_the_way','ongoing'].includes(b.status)&&<><h3>Secure booking chat</h3><div className="chat-history">{chat.map((x,i)=><article key={x._id||i}><b>{x.sender?.name||x.sender?.role||'Message'}</b><p>{x.text||x.message||x.body}</p></article>)}</div><label className="feature-field">Message<textarea rows={2} value={message} onChange={e=>M(e.target.value)}/></label><button className="button" onClick={send} disabled={!message.trim()}>Send message</button></>}
  {user?.role==='patient'&&['awaiting_payment','pending','accepted'].includes(b.status)&&b.paymentStatus!=='paid'&&<button className="button" onClick={()=>act('/bookings/'+b._id+'/cancel',{},'Booking cancelled')}>Cancel unpaid booking</button>}
  {user?.role==='patient'&&b.paymentStatus==='paid'&&['pending','accepted','on_the_way'].includes(b.status)&&<CancelRequest b={b} api={api} msg={msg}/>}
  {user?.role==='patient'&&b.paymentStatus==='paid'&&['pending','accepted'].includes(b.status)&&<><h3>Reschedule booking</h3><label className="feature-field">New start date and time<input type="datetime-local" value={rescheduleAt} onChange={e=>RS(e.target.value)}/></label><button className="button" disabled={!rescheduleAt} onClick={async()=>{try{const start=new Date(rescheduleAt);const duration=new Date(b.endTime)-new Date(b.startTime);await api('/bookings/'+b._id+'/reschedule','POST',{startTime:start.toISOString(),endTime:new Date(start.getTime()+duration).toISOString()});msg('Reschedule request completed');load();S(null)}catch(e){msg(e.message)}}}>Submit reschedule</button><p className="appnotice">Rescheduling follows the booking policy and may be restricted within 24 hours of the scheduled start.</p></>}
  {user?.role==='patient'&&b.status==='completed'&&!b.reviewSubmittedAt&&<><h3>Rate your Care Associate</h3><label className="feature-field">Rating<select value={rating} onChange={e=>G(e.target.value)}>{[5,4,3,2,1].map(x=><option value={x}>{x} stars</option>)}</select></label><label className="feature-field">Comment<textarea rows={2} value={comment} onChange={e=>Q(e.target.value)}/></label><button className="button" onClick={review}>Submit review</button></>}
 </Panel>
}

function TrainingCentre({api,msg}){
 const [data,D]=useState(null),[answers,A]=useState({}),[active,S]=useState(null),[busy,B]=useState(false);
 const load=()=>api('/helper/training').then(D).catch(e=>msg(e.message));useEffect(()=>{load()},[]);
 const submit=async module=>{const a=answers[module.id]||[];if(a.length!==module.questions.length||a.some(x=>x===undefined)){msg('Please answer every question');return}B(true);try{const r=await api('/helper/training/'+module.id+'/complete','POST',{answers:a});msg(r.message);S(null);A({});load()}catch(e){msg(e.message)}finally{B(false)}};
 if(!data)return <Panel title="Care Associate training"><p>Loading training modules…</p></Panel>;
 if(active){const m=data.modules.find(x=>x.id===active);return <Panel title={m.title} actions={<button className="button" onClick={()=>S(null)}>All modules</button>}>
  <p>{m.summary} · {m.duration}</p>{m.lessons.map((x,i)=><article key={i}><b>Lesson {i+1}</b><p>{x}</p></article>)}
  <h3>Knowledge check</h3>{m.questions.map((q,i)=><div className="quiz-question" key={i}><b>{i+1}. {q.q}</b>{q.options.map((v,j)=><label key={j}><input type="radio" name={m.id+'-'+i} checked={(answers[m.id]||[])[i]===j} onChange={()=>A(old=>{const next=Array.from({length:m.questions.length},(_,k)=>(old[m.id]||[])[k]);next[i]=j;return {...old,[m.id]:next}})}/>{v}</label>)}</div>)}
  <button className="button" disabled={busy} onClick={()=>submit(m)}>{busy?'Submitting…':'Submit knowledge check'}</button>
 </Panel>}
 return <Panel title="Care Associate training" actions={<button className="button" onClick={load}>Refresh</button>}>
  <p>{data.completed} of {data.total} modules passed. A score of at least 80% is required to pass each module.</p>{data.modules.map(m=><article key={m.id}><div><b>{m.title}</b><p>{m.summary}</p><small>{m.duration} · {m.progress?.passed?'Passed':m.progress?'Attempted':'Not started'}{m.progress?.score!=null?' · '+m.progress.score+'%':''}</small></div><button className="button" onClick={()=>{A({});S(m.id)}}>{m.progress?.passed?'Review':'Start module'}</button></article>)}
 </Panel>
}

function AvailabilityTools({user,api,msg,onUserChange}){
 const [date,D]=useState(''),[busy,B]=useState(false);
 const update=async(path,body,label)=>{B(true);try{const u=await api(path,'POST',body);onUserChange(u);msg(label)}catch(e){msg(e.message)}finally{B(false)}};
 return <Panel title="Availability & leave calendar">
  <article><div><b>Booking availability</b><p>{user?.available===false?'Currently unavailable for new bookings':'Available for eligible bookings'}</p></div><button className="button" disabled={busy} onClick={()=>update('/me/available',{available:user?.available===false},'Availability updated')}>{user?.available===false?'Go available':'Pause new bookings'}</button></article>
  <h3>Leave dates</h3><label className="feature-field">Select a date<input type="date" value={date} onChange={e=>D(e.target.value)}/></label>
  <button className="button" disabled={!date||busy} onClick={()=>update('/me/leave',{date},'Leave calendar updated')}>Add / remove leave date</button>
  <div className="chips">{(user?.leaveDates||[]).map(d=><span key={d} className="appnotice">{d}</span>)}</div>
  <p className="appnotice">Matching uses your city and verified hospital coverage, availability and leave dates. No GPS tracking is used.</p>
 </Panel>
}
function Documents({api,msg,user,openFile}){
 const [items,D]=useState([]),[title,T]=useState(''),[category,C]=useState('medical_report'),[expiry,E]=useState(''),[busy,B]=useState(false),[consent,SC]=useState(false);
 const load=()=>api('/documents').then(x=>D(x.items||[])).catch(e=>msg(e.message));useEffect(()=>{load()},[]);
 const upload=async file=>{if(!file)return;if(!consent){msg('Please confirm that you are authorised to share this document for the selected service.');return}if(!['image/jpeg','image/png'].includes(file.type)){msg('Only JPG and PNG are supported');return}if(file.size>5*1024*1024){msg('Document must be smaller than 5 MB');return}
  const reader=new FileReader();reader.onload=async()=>{B(true);try{await api('/documents','POST',{title,category,image:reader.result,expiryDate:expiry||undefined});T('');E('');await load();msg('Document uploaded securely')}catch(e){msg(e.message)}finally{B(false)}};reader.readAsDataURL(file)};
 const remove=async id=>{if(!confirm('Delete this private document?'))return;try{await api('/documents/'+id,'DELETE');load();msg('Document deleted')}catch(e){msg(e.message)}};
 return <Panel title="Private document vault" actions={<button className="button" onClick={load}>Refresh</button>}>
  <p className="appnotice">Documents are private. Upload JPG or PNG files up to 5 MB. Care Associate documents may require administrator review.</p>
  <form onSubmit={e=>{e.preventDefault();document.getElementById('ca-document-file')?.click()}}>
   <Field label="Document title" required value={title} onChange={e=>T(e.target.value)}/>
   <label className="feature-field">Category<select value={category} onChange={e=>C(e.target.value)}>{[['medical_report','Medical report'],['prescription','Prescription'],['insurance','Insurance'],['identity','Identity'],['certificate','Certificate'],['other','Other']].map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
   <label className="feature-field">Expiry date (optional)<input type="date" value={expiry} onChange={e=>E(e.target.value)}/></label>
   <label className="feature-field consent-row"><input type="checkbox" checked={consent} onChange={e=>SC(e.target.checked)}/> I am the patient or authorised to share this document. I consent to Care Associate using it only to coordinate the selected non-medical service, subject to the <a href="/privacy-policy.html" target="_blank" rel="noreferrer">Privacy Policy</a>.</label>
   <input id="ca-document-file" type="file" accept="image/jpeg,image/png" hidden onChange={e=>upload(e.target.files?.[0])}/>
   <button className="button" disabled={busy||!title.trim()||!consent}>{busy?'Uploading…':'Choose file & upload'}</button>
  </form>
  <h3>Uploaded documents</h3>{items.map(x=><article key={x.id}><div><b>{x.title}</b><p>{x.category.replace('_',' ')} · {x.reviewStatus} · {when(x.createdAt)}</p>{x.expiryAt&&<small>Expires {when(x.expiryAt)}</small>}{x.reviewNote&&<p>{x.reviewNote}</p>}</div><div><button className="button" onClick={()=>openFile?.('/documents/'+x.id+'/file')}>View</button><button className="button" onClick={()=>remove(x.id)}>Delete</button></div></article>)}{!items.length&&<Empty/>}
 </Panel>
}
function Support({api,msg}){
 const [items,I]=useState([]),[selected,S]=useState(null),[form,F]=useState({subject:'',category:'booking',message:''}),[reply,R]=useState('');
 const load=()=>api('/support/tickets').then(x=>I(x.items||[])).catch(e=>msg(e.message));useEffect(()=>{load()},[]);
 const create=async e=>{e.preventDefault();try{const x=await api('/support/tickets','POST',form);F({subject:'',category:'booking',message:''});await load();S(x.ticket);msg('Support ticket created')}catch(e){msg(e.message)}};
 const send=async()=>{try{const x=await api('/support/tickets/'+selected._id+'/messages','POST',{message:reply});S(x.ticket);R('');load()}catch(e){msg(e.message)}};
 if(selected)return <Panel title={selected.subject} actions={<button className="button" onClick={()=>S(null)}>All tickets</button>}>
  <p>Status: {selected.status}</p>{(selected.messages||[]).map((m,i)=><article key={m._id||i}><b>{m.senderRole==='admin'?'Support team':'You'}</b><p>{m.body}</p><small>{when(m.createdAt)}</small></article>)}
  {!['resolved','closed'].includes(selected.status)&&<><textarea rows={3} value={reply} onChange={e=>R(e.target.value)} placeholder="Write a reply"/><button className="button" disabled={!reply.trim()} onClick={send}>Send reply</button></>}
 </Panel>;
 return <><Panel title="Create support ticket"><form onSubmit={create}><Field label="Subject" required value={form.subject} onChange={e=>F({...form,subject:e.target.value})}/><label className="feature-field">Category<select value={form.category} onChange={e=>F({...form,category:e.target.value})}>{['booking','payment','account','associate','safety','other'].map(x=><option key={x}>{x}</option>)}</select></label><label className="feature-field">Message<textarea required rows={4} value={form.message} onChange={e=>F({...form,message:e.target.value})}/></label><button className="button">Create ticket</button></form></Panel><Panel title="Your support tickets" actions={<button className="button" onClick={load}>Refresh</button>}>{items.map(x=><article key={x._id}><div><b>{x.subject}</b><p>{x.category} · {x.status} · {when(x.updatedAt)}</p></div><button className="button" onClick={()=>S(x)}>Open</button></article>)}{!items.length&&<Empty/>}</Panel></>
}
function CallbackRequests({api,msg,canManageTestData=false}){
 const [items,I]=useState([]),[filter,F]=useState('pending');
 const load=()=>api('/admin/callback-requests'+(filter==='all'?'':'?status='+filter)).then(x=>I(x.items||[])).catch(e=>msg(e.message));
 useEffect(()=>{load()},[filter]);
 const update=async(id,status)=>{try{await api('/admin/callback-requests/'+id,'PATCH',{status});msg('Callback request updated');load()}catch(e){msg(e.message)}};
 return <Panel title="Callback requests" actions={<button className="button" onClick={load}>Refresh</button>}>
  <div className="chips">{['pending','contacted','closed','all'].map(x=><button key={x} className="button" onClick={()=>F(x)}>{x==='all'?'All':x[0].toUpperCase()+x.slice(1)}</button>)}</div>
  {items.map(x=><article key={x._id}><div><b>{x.name} · {x.city}</b>{x.source==='hospital-request'&&<p>Hospital request: <b>{x.hospital||'—'}</b></p>}{x.reason&&<p>Help needed: <b>{x.reason}</b>{x.details?' — '+x.details:''}</p>}<p><a href={'tel:'+x.phone}>{x.phone}</a> · {when(x.createdAt)}</p><small>Status: {x.status}</small></div><div className="button-row">{x.status!=='contacted'&&<button className="button" onClick={()=>update(x._id,'contacted')}>Mark contacted</button>}{x.status!=='closed'&&<button className="button" onClick={()=>update(x._id,'closed')}>Close</button>}{x.status!=='pending'&&<button className="button" onClick={()=>update(x._id,'pending')}>Reopen</button>}{canManageTestData&&<button className="button" type="button" onClick={async()=>{try{await api('/admin/test-data/callbacks/'+x._id,'PATCH',{isTestData:!x.isTestData});msg(x.isTestData?'Test mark removed':'Callback marked as test data');load()}catch(e){msg(e.message)}}}>{x.isTestData?'Unmark test':'Mark as test'}</button>}</div></article>)}
  {!items.length&&<Empty/>}
 </Panel>
}
function AdminSupport({api,msg,canManageTestData=false}){
 const [items,I]=useState([]),[filter,F]=useState('open'),[replies,R]=useState({});
 const load=()=>api('/admin/support/tickets'+(filter==='all'?'':'?status='+filter)).then(x=>I(x.items||[])).catch(e=>msg(e.message));useEffect(()=>{load()},[filter]);
 const patch=async(id,body)=>{try{await api('/admin/support/tickets/'+id,'PATCH',body);load();msg('Ticket updated')}catch(e){msg(e.message)}};
 return <Panel title="Support ticket queue" actions={<button className="button" onClick={load}>Refresh</button>}>
  <div className="chips">{['open','in_progress','resolved','closed','all'].map(x=><button className="button" key={x} onClick={()=>F(x)}>{x.replace('_',' ')}</button>)}</div>
  {items.map(x=><article key={x._id}><div><b>{x.subject}</b><p>{x.owner?.name||'User'} · {x.owner?.phone||''} · {x.role} · {x.category}</p><small>Status: {x.status}</small>{(x.messages||[]).map((m,i)=><p key={m._id||i}><b>{m.senderRole}</b>: {m.body}</p>)}</div><div className="feature-field"><textarea rows={2} placeholder="Reply to user" value={replies[x._id]||''} onChange={e=>R({...replies,[x._id]:e.target.value})}/><button className="button" onClick={()=>patch(x._id,{message:replies[x._id]||''}).then(()=>R(v=>({...v,[x._id]:''})))}>Send reply</button>{['open','in_progress','resolved','closed'].filter(v=>v!==x.status).map(v=><button className="button" key={v} onClick={()=>patch(x._id,{status:v})}>Mark {v.replace('_',' ')}</button>)}{canManageTestData&&<button className="button" type="button" onClick={async()=>{try{await api('/admin/test-data/support/'+x._id,'PATCH',{isTestData:!x.isTestData});msg(x.isTestData?'Test mark removed':'Support ticket marked as test data');load()}catch(e){msg(e.message)}}}>{x.isTestData?'Unmark test':'Mark as test'}</button>}</div></article>)}{!items.length&&<Empty/>}
 </Panel>
}

function AccountPrivacy({api,msg,user}){
 const [profiles,P]=useState([]),[selected,S]=useState([]),[busy,B]=useState(false);
 useEffect(()=>{if(user?.role==='patient')api('/patient/experience').then(x=>P(x.familyProfiles||[])).catch(e=>msg(e.message))},[]);
 const remove=async()=>{if(!confirm('Permanently delete your Care Associate account and linked private data? This cannot be undone.'))return;B(true);try{await api('/me/account','DELETE',{confirm:true,familyProfileIds:selected});msg('Account deletion request completed');localStorage.removeItem('ca_web_token');localStorage.removeItem('ca_web_user');window.location.reload()}catch(e){msg(e.message)}finally{B(false)}};
 return <Panel title="Privacy & account deletion"><p className="appnotice">This permanently deletes your account and private uploaded documents. Financial and legally required records may be retained in de-identified form.</p>{user?.role==='patient'&&profiles.length>0&&<><p>Select every saved family profile to confirm deletion:</p>{profiles.map(x=><label className="feature-field" key={x._id}><input type="checkbox" checked={selected.includes(x._id)} onChange={e=>S(v=>e.target.checked?[...v,x._id]:v.filter(id=>id!==x._id))}/>{x.name} · {x.relation}</label>)}</>}<button className="button" disabled={busy||(user?.role==='patient'&&profiles.some(x=>!selected.includes(x._id)))} onClick={remove}>{busy?'Deleting…':'Permanently delete account'}</button></Panel>
}

function NotificationPreferences({api,msg}){
 const [p,P]=useState(null);useEffect(()=>{api('/notification-preferences').then(P).catch(e=>msg(e.message))},[]);
 const set=async(k,v)=>{try{P(await api('/notification-preferences','PATCH',{[k]:v}))}catch(e){msg(e.message)}};
 return <Panel title="Notification preferences">{p&&[['pushEnabled','Push notifications'],['bookingUpdates','Booking updates'],['chatMessages','Chat messages'],['marketing','Product updates']].map(([k,l])=><article key={k}><b>{l}</b><input type="checkbox" checked={!!p[k]} onChange={e=>set(k,e.target.checked)}/></article>)}</Panel>
}

const ADMIN={
 bookings:'/admin/bookings',payouts:'/admin/reconciliation',audit:'/admin/audit-logs?limit=100',delivery:'/admin/notification-deliveries?limit=100',diagnostics:'/admin/client-diagnostics',finance:'/admin/finance',users:'/admin/users',staff:'/admin/staff',emergency:'/admin/emergency',incidents:'/admin/incidents',documents:'/admin/documents?status=pending'
};

function AdminSecurity({api,msg}){
 const [data,D]=useState(null),[typed,T]=useState(''),[roles,R]=useState({}),[busy,B]=useState(false);
 const load=()=>api('/admin/security/admin-accounts').then(D).catch(e=>msg(e.message));
 useEffect(()=>{load()},[]);
 const revoke=async account=>{
  if(typed!=='REVOKE ADMIN ACCESS')return;
  const targetRole=roles[account.id]||'patient';
  if(!window.confirm('Revoke administrator access for '+account.name+' ('+account.phone+'), restore role as '+targetRole+', and suspend the account?'))return;
  B(true);
  try{const result=await api('/admin/security/admin-accounts/'+account.id+'/revoke','PATCH',{targetRole,confirm:typed});msg(result.message);T('');await load()}
  catch(e){msg(e.message)}
  finally{B(false)}
 };
 return <Panel title="Admin access audit" actions={<button className="button" type="button" onClick={load} disabled={busy}>↻ Refresh account list</button>}>
  <div className="ca-cleanup-warning"><b>Primary administrator security check</b><p>Only the configured ADMIN_PHONE account is the primary administrator. Delegated staff accounts must have an explicit permissions list. Any other admin account is flagged for review. Revoke access only after confirming who owns the account and its correct patient/helper role.</p></div>
  {(data?.items||[]).map(account=><article className="ca-admin-security-record" key={account.id}>
   <div><b>{account.name||'Unnamed account'}</b><small>{account.phone} · {account.email||'No email recorded'}</small><small>Permissions: {account.adminPermissions?.join(', ')||'None'}</small><code>{account.id}</code></div>
   <div className={account.isUnrecognized?'ca-admin-security-status is-warning':'ca-admin-security-status'}>{account.isPrimary?'Configured primary admin':account.isStaff?'Delegated staff account':'Unrecognized admin role'}</div>
   {account.isUnrecognized&&<p className="ca-admin-security-alert">This account is not the configured primary admin and has no delegated staff permissions. Its admin API access is blocked by the server.</p>}
   {!account.isPrimary&&<div className="ca-admin-security-actions"><label>Restore account as<select value={roles[account.id]||'patient'} onChange={e=>R(v=>({...v,[account.id]:e.target.value}))}><option value="patient">Patient</option><option value="helper">Care Associate</option></select></label><button className="button is-danger" type="button" disabled={busy||typed!=='REVOKE ADMIN ACCESS'} onClick={()=>revoke(account)}>Revoke admin access & suspend</button></div>}
  </article>)}
  {data&&data.items?.length===0&&<p className="ca-empty">No administrator accounts were found.</p>}
  {!data&&<p className="ca-empty">Loading administrator accounts…</p>}
  <label className="feature-field">To revoke an account, type REVOKE ADMIN ACCESS<input value={typed} onChange={e=>T(e.target.value)} placeholder="REVOKE ADMIN ACCESS" autoComplete="off"/></label>
 </Panel>
}

function DataCleanup({api,msg}){
 const [data,D]=useState(null),[typed,T]=useState(''),[busy,B]=useState(false);
 const load=()=>api('/admin/test-data').then(D).catch(e=>msg(e.message));
 useEffect(()=>{load()},[]);
 const remove=async()=>{if(typed!=='DELETE TEST DATA')return;if(!window.confirm('Delete every record currently marked as test data? Paid, refunded and completed bookings and protected user accounts will be kept.'))return;B(true);try{const result=await api('/admin/test-data','DELETE',{confirm:typed});msg(result.message+' Deleted: '+result.total+' · Protected bookings: '+result.protectedBookings+' · Protected users: '+(result.protectedUsers||0));T('');await load()}catch(e){msg(e.message)}finally{B(false)}};
 const unmark=async(kind,id)=>{try{await api('/admin/test-data/'+kind+'/'+id,'PATCH',{isTestData:false});msg('Test mark removed');await load()}catch(e){msg(e.message)}};
 const labels={bookings:'Bookings',users:'User accounts',emergency:'Emergency requests',incidents:'Incidents',support:'Support tickets',notifications:'Notifications',callbacks:'Callback requests'};
 const detail=(kind,x)=>kind==='bookings'?[x.hospital,x.city,x.status,x.paymentStatus].filter(Boolean).join(' · '):kind==='users'?[x.phone,x.city,x.role].filter(Boolean).join(' · '):kind==='emergency'?[x.contactPhone,x.hospital,x.city,x.status].filter(Boolean).join(' · '):kind==='incidents'?[x.category,x.status].filter(Boolean).join(' · '):kind==='support'?[x.role,x.status].filter(Boolean).join(' · '):kind==='callbacks'?[x.phone,x.city,x.status].filter(Boolean).join(' · '):String(x.body||'').slice(0,160);
 return <Panel title="Test data cleanup" actions={<button className="button" type="button" onClick={load} disabled={busy}>↻ Refresh preview</button>}>
  <div className="ca-cleanup-warning"><b>Destructive action — review records before deleting.</b><p>Only records explicitly marked as test data are eligible. Paid, refunded and completed bookings are protected. Admin accounts and users with linked business, payment, KYC, safety or referral history are protected.</p></div>
  <div className="ca-cleanup-grid">{(data?.items||[]).map(item=><article className="ca-cleanup-count" key={item.key}><span>{labels[item.key]||item.key}</span><strong>{item.count}</strong><small>{item.key==='bookings'?item.deletableCount+' deletable · '+item.protectedCount+' protected':item.count+' marked · checked again before deletion'}</small><small>{item.records?.length||0} shown in preview</small></article>)}</div>
  <p><b>{data?.total??'—'}</b> marked records · <b>{data?.deletableTotal??'—'}</b> potential cleanup candidates; user accounts are rechecked for linked history before deletion. {data?.previewLimit?'Showing up to '+data.previewLimit+' records per collection.':''}</p>
  <div className="ca-cleanup-preview">{(data?.items||[]).filter(item=>item.count>0).map(item=><section className="ca-cleanup-section" key={item.key}><header><h3>{labels[item.key]||item.key}</h3><span>{item.count} marked</span></header>{(item.records||[]).map(record=><article className="ca-cleanup-record" key={record.id}><div><b>{record.name||record.patientName||record.patientProfile?.name||record.subject||record.title||record.category||'Record'}</b><small>{detail(item.key,record)||'No extra details'} · {record.createdAt?when(record.createdAt):'Date unavailable'}</small><code>{record.id}</code></div><button className="button" type="button" disabled={busy} onClick={()=>unmark(item.key,record.id)}>Keep this record</button></article>)}{item.count>(item.records||[]).length&&<p className="appnotice">Preview is limited to the newest 100. Bulk cleanup still covers all marked records.</p>}</section>)}</div>
  {!data?.total&&data&&<p className="ca-empty">No records are marked as test data. Mark a dummy record from its admin list first; it will appear here for review.</p>}
  <label className="feature-field">To delete all marked test records, type DELETE TEST DATA<input value={typed} onChange={e=>T(e.target.value)} autoComplete="off" placeholder="DELETE TEST DATA"/></label>
  <button className="button is-danger" type="button" disabled={busy||typed!=='DELETE TEST DATA'||!data?.deletableTotal} onClick={remove}>{busy?'Deleting…':'Delete all marked test data'}</button>
 </Panel>
}
function ReportsExport({openFile}){
 const [city,C]=useState('');
 return <Panel title="Operations report export"><p>Download the administrator operations report as a CSV file. Leave city blank to export all cities.</p><Field label="Filter by city (optional)" value={city} onChange={e=>C(e.target.value)}/><button className="button" onClick={()=>openFile?.('/admin/reports/operations.csv'+(city.trim()?'?city='+encodeURIComponent(city.trim()):''))}>Download CSV report</button></Panel>
}

function AdminPage({page,api,msg,openFile,canManageTestData=false}){
 const [data,D]=useState(null),[refs,RF]=useState({}),[amounts,AM]=useState({}),[notes,NO]=useState({}),[staffEmails,SE]=useState({}),[staff,ST]=useState({name:'',phone:'',email:'',password:'',permissions:['dashboard']});
 const load=()=>api(ADMIN[page]).then(D).catch(e=>msg(e.message));useEffect(()=>{load()},[page]);
 const rows=Array.isArray(data)?data:(data?.items||data?.records||data?.bookings||[]);
 const recordName=x=>x.patientName||x.name||x.title||x.user?.name||x.owner?.name||x.helper?.name||x.patient?.name||x.action||x.key||x.category||'Record';
 const recordStatus=x=>x.status||x.payoutStatus||x.reviewStatus||'—';
 const recordDetail=x=>{
  if(page==='emergency'){
    const phone=x.contactPhone||x.phone||'';
    const parts=[x.requestType||'request', x.isGuest?'GUEST':'', phone, x.pickupAddress?('Pickup: '+x.pickupAddress):'', x.dropAddress?('Drop: '+x.dropAddress):'', x.hospital||'', when(x.createdAt)].filter(Boolean);
    return parts.join(' · ');
  }
  return x.description||x.resource||x.email||x.phone||x.hospital||x.code||when(x.createdAt||x.at)||'—';
 };
 const recordActions=(x,id)=><div className="admin-table-actions">
 {page==='staff'&&<><input aria-label="Staff OTP email" type="email" placeholder="Staff OTP email" value={staffEmails[id]??x.email??''} onChange={e=>SE(v=>({...v,[id]:e.target.value}))}/><button className="button" onClick={()=>api('/admin/staff/'+id+'/email','PATCH',{email:staffEmails[id]??x.email??''}).then(r=>{load();msg(r.message)}).catch(e=>msg(e.message))}>Save OTP email</button></>}
 {page==='documents'&&<><button className="button" onClick={()=>openFile?.('/admin/documents/'+id+'/file')}>View</button><button className="button" onClick={()=>api('/admin/documents/'+id+'/review','PATCH',{status:'approved',note:notes[id]||''}).then(load).catch(e=>msg(e.message))}>Approve</button><button className="button" onClick={()=>api('/admin/documents/'+id+'/review','PATCH',{status:'rejected',note:notes[id]||'Please upload a clearer document'}).then(load).catch(e=>msg(e.message))}>Reject</button><input aria-label="Review note" placeholder="Review note" value={notes[id]||''} onChange={e=>NO(v=>({...v,[id]:e.target.value}))}/></>}
 {page==='incidents'&&<>{['investigating','resolved','dismissed'].map(v=><button className="button" key={v} onClick={()=>api('/admin/incidents/'+id,'PATCH',{status:v,resolutionNote:notes[id]||''}).then(load).catch(e=>msg(e.message))}>{v}</button>)}<input aria-label="Resolution note" placeholder="Resolution note" value={notes[id]||''} onChange={e=>NO(v=>({...v,[id]:e.target.value}))}/></>}
 {page==='emergency'&&<div className="admin-emergency-actions">
 {(x.contactPhone||x.phone)&&<a className="button" href={'tel:'+String(x.contactPhone||x.phone).replace(/\s/g,'')}>Click to call</a>}
 {['called','confirmed','acknowledged','rejected','closed'].map(v=><button key={v} className="button" onClick={()=>api('/admin/emergency/'+id+'/status','POST',{status:v}).then(r=>{load();if(r?.emailNotice?.sent)msg('Status updated · email sent');else if(r?.emailNotice?.reason)msg('Status updated · email: '+r.emailNotice.reason);else msg('Status updated')}).catch(e=>msg(e.message))}>{v}</button>)}
 </div>}
 
 
 {page==='bookings'&&<><input aria-label="Verified helper ID" placeholder="Verified helper ID" value={refs[id]||''} onChange={e=>RF(v=>({...v,[id]:e.target.value}))}/><button className="button" onClick={()=>api('/admin/bookings/'+id+'/assign','POST',{helperId:refs[id]}).then(load).catch(e=>msg(e.message))}>Assign</button><button className="button" onClick={()=>api('/admin/bookings/'+id+'/unassign','POST',{}).then(load).catch(e=>msg(e.message))}>Unassign</button><input aria-label="Refund amount" type="number" min="1" placeholder="Refund ₹" value={amounts[id]||''} onChange={e=>AM(v=>({...v,[id]:e.target.value}))}/><button className="button" disabled={!amounts[id]} onClick={()=>api('/admin/bookings/'+id+'/refunds','POST',{amount:Number(amounts[id]),reason:'Admin initiated refund'}).then(load).catch(e=>msg(e.message))}>Request refund</button></>}
 {page==='users'&&canManageTestData&&<button type="button" className="button" onClick={async()=>{if(!x.isTestData&&!window.confirm('Mark this account as test data? It will only be deleted later if it has no booking, payment, safety, support or referral history.'))return;try{await api('/admin/test-data/users/'+id,'PATCH',{isTestData:!x.isTestData});msg(x.isTestData?'Test mark removed':'User marked as test data');load()}catch(e){msg(e.message)}}}>{x.isTestData?'Unmark test user':'Mark user as test'}</button>}
 {canManageTestData&&['bookings','emergency','incidents'].includes(page)&&<button type="button" className="button" disabled={page==='bookings'&&(['paid','refunded'].includes(x.paymentStatus)||x.status==='completed')} title={page==='bookings'&&(['paid','refunded'].includes(x.paymentStatus)||x.status==='completed')?'Paid, refunded or completed bookings are protected':''} onClick={async()=>{const kind=page==='bookings'?'bookings':page;try{await api('/admin/test-data/'+kind+'/'+id,'PATCH',{isTestData:!x.isTestData});msg(x.isTestData?'Test mark removed':'Record marked as test data');load()}catch(e){msg(e.message)}}}>{x.isTestData?'Unmark test':'Mark as test'}</button>}
  {page==='bookings'&&(['paid','refunded'].includes(x.paymentStatus)||x.status==='completed')&&<small className="admin-protected-note">Protected booking — paid, refunded or completed records cannot be marked for deletion.</small>}
 </div>;
 return <Panel title={'Admin · '+page} actions={<button className="button" onClick={load}>↻ Refresh</button>}>
 <p className="appnotice">Administrator workspace. Confirm every payment, refund, payout and account decision against the source record before applying it.</p>
 {page==='emergency'&&<p className="appnotice">Emergency queue is newest first. Use Click-to-call, then one-tap status (email notice goes to verified email when available). Duplicate phone numbers are highlighted.</p>}
 {rows.length>0?<div className="admin-table-wrap"><table className="admin-data-table"><thead><tr><th>Record</th><th>Status</th><th>Details</th><th>Location / Role</th><th>Actions</th></tr></thead><tbody>{rows.map((x,i)=>{const id=x._id||x.id||x.bookingId||x.key||i;const phoneKey=String(x.contactPhone||x.phone||'').replace(/\D/g,'').slice(-10);const dup=page==='emergency'&&phoneKey&&rows.filter(y=>String(y.contactPhone||y.phone||'').replace(/\D/g,'').slice(-10)===phoneKey).length>1;return <tr key={id} className={dup?'admin-duplicate-row':undefined}><td data-label="Record"><strong>{recordName(x)}</strong>{dup&&<small className="admin-duplicate-note"> · duplicate phone</small>}<small className="admin-record-id">{x._id||x.id||x.bookingId||''}</small></td><td data-label="Status"><span className={'status-pill status-'+String(recordStatus(x)).toLowerCase().replace(/[^a-z0-9]+/g,'-')}>{recordStatus(x)}</span></td><td data-label="Details">{recordDetail(x)}</td><td data-label="Location / Role">{x.city||x.role||x.hospital||'—'}</td><td data-label="Actions">{recordActions(x,id)}</td></tr>})}</tbody></table></div>:<div className="admin-empty-state">{data?'No records found for this section.':'Loading records…'}</div>}
 {page==='staff'&&<form className="admin-staff-form" onSubmit={async e=>{e.preventDefault();try{await api('/admin/staff','POST',staff);ST({name:'',phone:'',email:'',password:'',permissions:['dashboard']});load();msg('Admin staff account created')}catch(x){msg(x.message)}}}><h3>Add admin staff</h3><Field label="Name" required value={staff.name} onChange={e=>ST(v=>({...v,name:e.target.value}))}/><Field label="Mobile" required value={staff.phone} onChange={e=>ST(v=>({...v,phone:e.target.value}))}/><Field label="Staff email (OTP will be sent here)" type="email" required value={staff.email} onChange={e=>ST(v=>({...v,email:e.target.value.trim()}))} inputMode="email"/><Field label="6-digit password" type="password" autoComplete="new-password" maxLength={6} required value={staff.password} onChange={e=>ST(v=>({...v,password:e.target.value.replace(/\D/g,'').slice(0,6)}))} inputMode="numeric"/><div className="chips">{['dashboard','users','bookings','finance','reports','support','safety','documents','notifications','staff','diagnostics','website'].map(p=><label key={p}><input type="checkbox" checked={staff.permissions.includes(p)} onChange={e=>ST(v=>({...v,permissions:e.target.checked?[...v.permissions,p]:v.permissions.filter(x=>x!==p)}))}/>{p}</label>)}</div><button className="button">Create staff account</button></form>}
 </Panel>
}
export default function FeaturePage({page,user,api,msg,onUserChange,openFile,bookingId,onBack,canManageTestData=false}){
 if(page==='profile')return <><Profile user={user} api={api} msg={msg} onUserChange={onUserChange}/>{user.role==='helper'&&<UpiEditor user={user} api={api} msg={msg} onUserChange={onUserChange}/>}{user.role==='helper'&&<KycProfile user={user} api={api} msg={msg} onUserChange={onUserChange}/>}</>;
 if(page==='family'&&user?.role==='patient')return <PatientTools api={api} msg={msg}/>;
 if(page==='emergency'&&user?.role==='admin')return <AdminPage page="emergency" api={api} msg={msg} openFile={openFile} canManageTestData={canManageTestData}/>;
 if(page==='incidents'&&user?.role==='admin')return <AdminPage page="incidents" api={api} msg={msg} openFile={openFile} canManageTestData={canManageTestData}/>;
 if(page==='documents'&&user?.role==='admin')return <AdminPage page="documents" api={api} msg={msg} openFile={openFile} canManageTestData={canManageTestData}/>;
 if(page==='documents'&&user?.role!=='admin')return <Documents api={api} msg={msg} user={user} openFile={openFile}/>;
 if(page==='calendar'&&user?.role==='helper')return <AvailabilityTools user={user} api={api} msg={msg} onUserChange={onUserChange}/>;
 if(page==='visit')return <VisitTools api={api} msg={msg} user={user} bookingId={bookingId} onBack={onBack}/>;
 if(page==='training'&&user?.role==='helper')return <TrainingCentre api={api} msg={msg}/>;
 if(page==='callback-requests'&&user?.role==='admin')return <CallbackRequests api={api} msg={msg} canManageTestData={canManageTestData}/>;
 if(page==='support'&&user?.role==='admin')return <AdminSupport api={api} msg={msg} canManageTestData={canManageTestData}/>;
 if(page==='support')return <Support api={api} msg={msg}/>;
 if(page==='preferences')return <><NotificationPreferences api={api} msg={msg}/><AccountPrivacy api={api} msg={msg} user={user}/></>;
 if(page==='reports'&&user?.role==='admin')return <ReportsExport openFile={openFile}/>;
 if(page==='admin-security'&&user?.role==='admin'&&canManageTestData)return <AdminSecurity api={api} msg={msg}/>;
 if(page==='admin-security'&&user?.role==='admin')return <Panel title="Admin access audit"><p>Only the configured primary administrator can inspect and revoke administrator accounts.</p></Panel>;
 if(page==='data-cleanup'&&user?.role==='admin'&&canManageTestData)return <DataCleanup api={api} msg={msg}/>;
  if(page==='data-cleanup'&&user?.role==='admin')return <Panel title="Test data cleanup"><p>Only the configured primary administrator can view or delete test data.</p></Panel>;
 if(['emergency','safety','performance','earnings','jobs'].includes(page))return <SimpleRecords page={page} api={api} msg={msg} user={user} onUserChange={onUserChange}/>;
 if(ADMIN[page])return <AdminPage page={page} api={api} msg={msg} openFile={openFile} canManageTestData={canManageTestData}/>;
 return null;
}
