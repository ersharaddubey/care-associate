import React,{useEffect,useState} from 'react';
const API=import.meta.env.VITE_API_URL||'https://server-beryl-three-35.vercel.app';
export default function SponsorPopup({ids}){
 const [items,setItems]=useState([]),[closed,setClosed]=useState('');
 useEffect(()=>{if(ids.length)fetch(API.replace(/\/(api)?\/?$/,'')+'/api/sponsors').then(r=>r.json()).then(d=>setItems(d.items||[])).catch(()=>{})},[ids.length]);
 const s=items.find(x=>ids.includes(x.couponId));
 if(!s||closed===s.couponId)return null;
 return <div role="dialog" aria-label="Sponsor" style={{position:'fixed',inset:0,background:'rgba(0,0,0,.5)',display:'grid',placeItems:'center',zIndex:9999,padding:16}}><div style={{background:'#fff',color:'#0b2a45',borderRadius:20,padding:24,maxWidth:340,textAlign:'center'}}>
  <small>Your coupon is sponsored by</small>{s.logo&&<img src={s.logo} alt="" style={{display:'block',height:64,margin:'12px auto'}}/>}<h2>{s.name}</h2><p>{s.about}</p>
  {s.offerTitle&&<p><b>{s.offerTitle}</b> {s.offerCode}</p>}{s.website&&<p><a href={s.website} target="_blank" rel="noreferrer">Visit website</a></p>}
  <button type="button" onClick={()=>setClosed(s.couponId)}>Close</button></div></div>;
}
