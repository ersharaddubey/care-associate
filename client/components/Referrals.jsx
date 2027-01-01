import React,{useEffect,useState} from 'react';

const money=v=>'₹'+Number(v||0).toLocaleString('en-IN',{maximumFractionDigits:2});
const day=v=>v?new Date(v).toLocaleDateString('en-IN'):'';

export function ReferralCentre({api,msg}){
 const [d,D]=useState(null),[upi,U]=useState(''),[busy,B]=useState(false);
 const load=()=>api('/referrals/mine').then(x=>{D(x);U(v=>v||x.upiId||'')}).catch(e=>msg(e.message));
 useEffect(()=>{load()},[]);
 if(!d)return <section className="card listing"><p className="empty">Loading…</p></section>;
 const pending=d.withdrawals.some(w=>w.status==='pending');
 const copy=()=>navigator.clipboard.writeText(d.code).then(()=>msg('Referral code copied')).catch(()=>msg('Copy the code manually'));
 const withdraw=async e=>{e.preventDefault();B(true);try{await api('/referrals/withdraw','POST',{upiId:upi.trim()});msg('Withdrawal requested');await load()}catch(x){msg(x.message)}finally{B(false)}};
 return <>
  <section className="card listing"><div className="section-title"><h2>Your code: {d.code}</h2><button className="btn btn-primary" onClick={copy}>Copy code</button></div>
   <p>You earn {money(d.rewardPerBooking)} every time someone you referred completes a paid booking.</p></section>
  <section className="card listing"><h2>Balance: {money(d.referralRewardBalance)}</h2>
   <p>Use it on an hourly booking, or withdraw it at {money(d.withdraw.minAmount)} or after {d.withdraw.holdDays} days.</p>
   {pending?<p className="appnotice">Your withdrawal is being processed.</p>
   :d.withdraw.eligible?<form onSubmit={withdraw}><label className="feature-field">UPI ID<input required value={upi} onChange={e=>U(e.target.value)} placeholder="name@bank"/></label><button className="btn btn-primary" disabled={busy}>{busy?'Requesting…':'Withdraw '+money(d.referralRewardBalance)}</button></form>
   :d.referralRewardBalance>0&&<p className="appnotice">Withdrawal opens on {day(d.withdraw.unlockAt)}.</p>}
   {d.withdrawals.map(w=><article key={w._id}><div><b>{money(w.amount)}</b><p>{w.upiId} · {day(w.createdAt)}</p></div><small>{w.status}</small></article>)}
  </section>
  <section className="card listing"><h2>Your referrals</h2>
   {d.items.length?d.items.map(i=><article key={i._id}><div><b>{i.referredUser?.name||'New referral'}</b><p>{i.uses} completed bookings</p></div><strong>{money(i.totalEarned)}</strong></article>):<p className="empty">No referrals yet. Share your code to start earning.</p>}
  </section>
 </>;
}

export function ReferralPayouts({api,msg}){
 const [items,I]=useState([]),[refs,R]=useState({});
 const load=()=>api('/admin/referral-withdrawals').then(d=>I(d.items)).catch(e=>msg(e.message));
 useEffect(()=>{load()},[]);
 const act=(id,status)=>api('/admin/referral-withdrawals/'+id,'PATCH',{status,reference:refs[id]||''}).then(()=>{msg('Withdrawal updated');load()}).catch(e=>msg(e.message));
 return <section className="card listing"><div className="section-title"><h2>Withdrawal requests</h2><button className="btn btn-primary" onClick={load}>Refresh</button></div>
  <p className="appnotice">Send the money by UPI first, then enter the transaction reference and mark it paid.</p>
  {items.length?items.map(w=><article key={w._id}><div><b>{w.user?.name||'Deleted account'} · {money(w.amount)}</b><p>{w.upiId} · {w.user?.phone} · {day(w.createdAt)}</p><small>{w.status} {w.reference}</small></div>
   {w.status==='pending'&&<div className="admin-booking-actions"><input aria-label="UPI reference" placeholder="UPI reference" value={refs[w._id]||''} onChange={e=>R(v=>({...v,[w._id]:e.target.value}))}/><button className="btn btn-primary" disabled={!refs[w._id]} onClick={()=>act(w._id,'paid')}>Mark paid</button><button className="btn btn-primary" onClick={()=>act(w._id,'rejected')}>Reject</button></div>}
  </article>):<p className="empty">No withdrawal requests.</p>}
 </section>;
}
