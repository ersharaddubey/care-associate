'use client';
import {useEffect,useState} from 'react';

const PROVIDERS=[
 {id:'crossindie',name:'CrossIndie',kind:'Cross-promotion video',detail:'Video inventory is not a rewarded-ad SDK. Do not grant rewards for views unless the provider explicitly permits it.'},
 {id:'taku',name:'Taku',kind:'Cross-promotion',detail:'Provider access and supported mobile integration must be confirmed with Taku.'},
 {id:'tradplus',name:'TradPlus',kind:'Rewarded mediation',detail:'Rewarded mediation candidate. Requires approved account, Android SDK and ad-unit configuration.'},
 {id:'indie-ad-network',name:'Indie Ad Network',kind:'Cross-promotion',detail:'Mobile/React Native rewarded support must be confirmed before enabling delivery.'}
];
const initial={primary:'tradplus',providers:Object.fromEntries(PROVIDERS.map(p=>[p.id,{enabled:false}])),rewarded:{enabled:false,dailyCap:5,cooldownMinutes:30}};
export default function AdNetworkManager({token,api,msg}){
 const [config,setConfig]=useState(initial),[busy,setBusy]=useState(false),[loaded,setLoaded]=useState(false);
 useEffect(()=>{let live=true;api('/admin/ad-networks','GET',undefined,token).then(d=>{if(live){setConfig({...initial,...d.config,providers:{...initial.providers,...d.config?.providers},rewarded:{...initial.rewarded,...d.config?.rewarded}});setLoaded(true)}}).catch(e=>msg(e.message));return()=>{live=false}},[token]);
 const save=async()=>{setBusy(true);try{const d=await api('/admin/ad-networks','PUT',config,token);setConfig(d.config);msg('Ad network settings saved. SDK integration is still required before ads can serve.')}catch(e){msg(e.message)}finally{setBusy(false)}};
 return <section className="ca-card">
  <div className="ca-section-head"><div><h2>Ad network manager</h2><p>Select providers and configure the rewarded-video policy.</p></div><span className="ca-eyebrow">{loaded?'CONFIG LOADED':'LOADING'}</span></div>
  <div className="ca-form"><label>Preferred provider<select value={config.primary} onChange={e=>setConfig(v=>({...v,primary:e.target.value}))}>{PROVIDERS.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
  <h3>Available providers</h3>
  {PROVIDERS.map(p=><article className="ca-record" key={p.id}><div><b>{p.name}</b><p>{p.kind}</p><small>{p.detail}</small><small style={{display:'block',marginTop:5}}>SDK status: Not integrated · Account: Not configured</small></div><label><input type="checkbox" checked={!!config.providers?.[p.id]?.enabled} onChange={e=>setConfig(v=>({...v,providers:{...v.providers,[p.id]:{...v.providers[p.id],enabled:e.target.checked}}}))}/> Select</label></article>)}
  <h3>Rewarded video policy</h3>
  <label><input type="checkbox" checked={!!config.rewarded.enabled} onChange={e=>setConfig(v=>({...v,rewarded:{...v.rewarded,enabled:e.target.checked}}))}/> Allow rewarded-video placement (after SDK integration)</label>
  <label>Maximum rewarded videos per user per day<input type="number" min="1" max="20" value={config.rewarded.dailyCap} onChange={e=>setConfig(v=>({...v,rewarded:{...v.rewarded,dailyCap:Number(e.target.value)}}))}/></label>
  <label>Cooldown between rewarded videos (minutes)<input type="number" min="5" max="1440" value={config.rewarded.cooldownMinutes} onChange={e=>setConfig(v=>({...v,rewarded:{...v.rewarded,cooldownMinutes:Number(e.target.value)}}))}/></label>
  <p className="ca-notice">Important: Saving this page stores the admin selection only. It does not activate ad delivery. Native SDKs, ad-unit IDs, provider account approval and a new Android build are required. CrossIndie video promotion is kept separate from rewarded ads.</p>
  <button className="btn btn-primary" disabled={busy||!loaded} onClick={save}>{busy?'Saving…':'Save ad network settings'}</button></div>
 </section>;
}
