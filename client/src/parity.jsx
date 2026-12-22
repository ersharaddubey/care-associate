import React,{useEffect,useState} from 'react';

const LABELS={queue:'Queue assistance',token:'Token booking',report:'Reports collection',accompany:'Patient companion',appointment:'Doctor appointment assistance',registration:'OPD registration',diagnostics:'Lab & diagnostic coordination',medicine:'Medicine pickup',pharmacy:'Pharmacy & prescription collection',admission:'Admission support',insurance:'Insurance / Ayushman paperwork',billing:'Billing & payment desk assistance',records:'Medical records & file collection',attendant:'Attendant & family coordination',food:'Meal & essentials coordination',transport:'Hospital transport coordination',wheelchair:'Wheelchair / porter coordination',discharge:'Discharge & follow-up coordination',other:'Other hospital task'};

/* Book again, covered hospital suggestions and associate availability */
export function BookingExtras({b,SB,user,api}){
  const [last,setLast]=useState(null),[hospitals,setHospitals]=useState([]),[note,setNote]=useState('');
  useEffect(()=>{let live=true;setLast(null);if(user?.role==='patient')api('/bookings/mine').then(rows=>{const paid=rows.filter(x=>x.paymentStatus==='paid').sort((a,c)=>new Date(c.createdAt||0)-new Date(a.createdAt||0));if(live)setLast(paid[0]||null)}).catch(()=>{});return()=>{live=false}},[user?.email,user?.phone]);
  useEffect(()=>{let live=true;setHospitals([]);if(b.city.trim())api('/hospitals?city='+encodeURIComponent(b.city.trim())).then(r=>{if(live)setHospitals(r.items||[])}).catch(()=>{});return()=>{live=false}},[b.city]);
  useEffect(()=>{let live=true;setNote('');const start=new Date(`${b.date}T${b.time}`);if(!b.city.trim()||Number.isNaN(start.getTime())||start<=new Date())return;const end=new Date(start.getTime()+Number(b.hours||1)*3600000);const q=new URLSearchParams({city:b.city.trim(),hospital:b.hospital.trim(),startTime:start.toISOString(),endTime:end.toISOString()});const t=setTimeout(()=>api('/availability?'+q).then(r=>{if(live)setNote(r.length?`${r.length} associate(s) free for this time.`:'No associate is free for this time. Try another slot.')}).catch(()=>{}),400);return()=>{live=false;clearTimeout(t)}},[b.city,b.hospital,b.date,b.time,b.hours]);
  return <>
    {last&&<button type="button" className="parity-again" onClick={()=>SB(x=>({...x,service:LABELS[last.service]||x.service,bookingType:last.bookingType||'hourly',hospital:last.hospital||'',city:last.city||x.city,details:last.details||'',date:'',time:''}))}>Book again: {last.hospital}, {last.city}</button>}
    <datalist id="covered-hospitals">{hospitals.map(h=><option key={h.name} value={h.name}/>)}</datalist>
    {note&&<p className="parity-note" role="status">{note}</p>}
  </>;
}

/* Add or remove favourite associates from past bookings */
export function FavouritePicker({api,msg,favourites,reload}){
  const [helpers,setHelpers]=useState([]);
  useEffect(()=>{api('/bookings/mine').then(rows=>setHelpers([...new Map(rows.filter(x=>x.helper?._id).map(x=>[x.helper._id,x.helper])).values()])).catch(e=>msg(e.message))},[]);
  const saved=new Set(favourites.map(x=>String(x._id)));
  const toggle=id=>api('/patient/favourites/'+id,'POST').then(reload).catch(e=>msg(e.message));
  return <>{helpers.map(h=><p className="parity-row" key={h._id}><span>{h.name}</span><button type="button" className="parity-btn" onClick={()=>toggle(h._id)}>{saved.has(String(h._id))?'Remove favourite':'Add favourite'}</button></p>)}</>;
}

export function UpiEditor({user,api,msg,onUserChange}){
  const [upi,setUpi]=useState(user.upiId||'');
  const save=async e=>{e.preventDefault();try{await api('/me/upi','POST',{upiId:upi.trim()});onUserChange({...user,upiId:upi.trim(),verified:false});msg('UPI ID saved. An admin will verify your account again.')}catch(x){msg(x.message)}};
  return <form className="card listing feature-panel parity-upi" onSubmit={save}><h2>Payout UPI ID</h2><p>Changing this pauses job acceptance until an admin verifies you again.</p><input required value={upi} onChange={e=>setUpi(e.target.value)} placeholder="name@bank"/><button className="primary" disabled={upi.trim()===(user.upiId||'')}>Save UPI ID</button></form>;
}
