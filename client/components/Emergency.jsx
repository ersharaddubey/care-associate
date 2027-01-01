'use client';
import { useEffect, useRef, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, '');
const EXTRA = [['patientName', 'Patient name', 'name'], ['city', 'City', 'address-level2'], ['dropAddress', 'Drop / hospital address'], ['hospital', 'Hospital name']];
const DEFAULTS = { patientName: 'Not given', city: 'Not given', dropAddress: 'Not given', hospital: 'Hospital / destination', details: 'Ambulance needed — please call back' };

const Field = ({ name, label, ...props }) => (
  <div className="gf"><label htmlFor={`ge-${name}`}>{label}</label><input id={`ge-${name}`} name={name} {...props} /></div>
);

export default function Emergency() {
  const dialog = useRef(null);
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const open = () => {
    const d = dialog.current;
    if (!d.showModal) location.href = 'tel:+918922096699';
    else if (!d.open) d.showModal();
  };

  useEffect(() => {
    const onClick = (e) => { if (e.target.closest('[data-open-emergency]')) { e.preventDefault(); open(); } };
    const onHash = () => { if (location.hash === '#emergency') open(); };
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', onHash);
    onHash();
    return () => { document.removeEventListener('click', onClick); window.removeEventListener('hashchange', onHash); };
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body = { requestType: 'ambulance' };
    for (const k of ['contactPhone', 'pickupAddress', ...Object.keys(DEFAULTS)]) body[k] = String(fd.get(k) || '').trim() || DEFAULTS[k] || '';
    setStatus('Sending…');
    setSending(true);
    try {
      const res = await fetch(`${API}/api/emergency/request-guest`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || data.message || `Request failed (${res.status})`);
      setStatus(data.notice || 'Request sent. Typical admin callback: 5–15 min. Keep your phone free.');
      form.reset();
    } catch (err) {
      setStatus(err?.message || 'Could not send request. Please call us.');
    } finally {
      setSending(false);
    }
  };

  const onClose = () => { if (location.hash === '#emergency') history.replaceState(null, '', location.pathname + location.search); };

  return (
    <>
      <button className="btn btn-primary" type="button" data-open-emergency aria-haspopup="dialog">
        <svg className="icon"><use href="#i-alert" /></svg>Ambulance
      </button>
      <dialog ref={dialog} id="emergency" className="emergency-dialog" aria-labelledby="emergency-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <div className="ed-head">
          <h2 id="emergency-title">Ambulance / urgent help</h2>
          <button type="button" className="btn btn-primary" aria-label="Close" onClick={() => dialog.current.close()}>×</button>
        </div>
        <p className="ed-lead">Life-threatening emergency? Call <a href="tel:112">112</a> first. No account needed; our team usually calls back in 5–15 min.</p>
        <a className="button ambulance-call ed-call" href="tel:+918922096699"><svg className="icon"><use href="#i-phone" /></svg>Call +91 89220 96699</a>
        <p className="ed-or">or send a request</p>
        <form id="guest-emergency-form" className="callback-form guest-form" onSubmit={submit}>
          <Field name="contactPhone" label="Your phone number" required inputMode="tel" autoComplete="tel" placeholder="+91" />
          <Field name="pickupAddress" label="Pickup location" required />
          <details className="gf full ge-more">
            <summary>Add more details (optional)</summary>
            <div className="ge-more-grid">
              {EXTRA.map(([name, label, autoComplete]) => <Field key={name} name={name} label={label} autoComplete={autoComplete} />)}
              <div className="gf full"><label htmlFor="ge-details">Notes</label><textarea id="ge-details" name="details" rows={2} /></div>
            </div>
          </details>
          <button type="submit" className="btn btn-primary" disabled={sending}>Send ambulance request</button>
          <p id="guest-emergency-msg" className="ambulance-112" role="status">{status}</p>
        </form>
      </dialog>
    </>
  );
}
