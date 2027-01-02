'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';

// Website Content panel: edit every public-page text and the slider of each page.
// Talks to the Care Associate API (server/cms.js) with the signed-in admin's token — no separate password.
const CMS = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/$/, '');
const MAX_UPLOAD = 3 * 1024 * 1024; // the API accepts images up to 3 MB (Vercel request limit)
const TAGS = { h1: 'Main heading', h2: 'Heading', h3: 'Sub-heading', h4: 'Sub-heading', p: 'Paragraph', li: 'List item', a: 'Link / button text', summary: 'Question', span: 'Text', div: 'Text', b: 'Bold text', strong: 'Bold text', small: 'Small text', label: 'Label', td: 'Table cell', th: 'Table heading' };

async function call(path, { method = 'GET', body, token } = {}) {
  const r = await fetch(CMS + path, { method, headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { const e = Error(d.error || 'Request failed'); e.status = r.status; throw e; }
  return d;
}
const imgSrc = (u) => (u && (u.startsWith('/uploads/') || u.startsWith('/api/')) ? CMS + u : u);
const pageUrl = (id) => (id === 'home' || id === 'global' ? '/' : '/' + id + '/');

export default function CmsPage({ token, onAuthError }) {
  const [note, msg] = useState('');
  const [defaults, setDefaults] = useState(null);
  const [text, setText] = useState({});
  const [sliders, setSliders] = useState({});
  const [settings, setSettings] = useState({});
  const [page, setPage] = useState('home');
  const [tab, setTab] = useState('text');
  const [query, setQuery] = useState('');
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [path, setPath] = useState('/');
  const [sel, setSel] = useState(null);
  const [phone, setPhone] = useState(false);
  const [ready, setReady] = useState(0);
  const frame = useRef(null);
  const timer = useRef(null);

  const fail = (e) => { if (e.status === 401 && onAuthError) onAuthError(); msg(e.message); };

  useEffect(() => {
    if (!token) return;
    Promise.all([fetch('/content.json').then((r) => r.json()), call('/api/content', { token })])
      .then(([d, saved]) => { setDefaults(d); setText(saved.text || {}); setSliders(saved.sliders || {}); setSettings(saved.settings || {}); })
      .catch((e) => msg('Could not load content: ' + e.message));
  }, [token]);

  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const fields = useMemo(() => {
    if (!defaults) return [];
    const q = query.trim().toLowerCase();
    return Object.entries(defaults.fields)
      .filter(([, f]) => f.page === page)
      .sort((a, b) => Number(a[0].split('.').pop()) - Number(b[0].split('.').pop()))
      .filter(([k, f]) => !q || (text[k] ?? f.text).toLowerCase().includes(q));
  }, [defaults, page, query, text]);

  const setField = (key, val, def) => {
    setText((t) => { const n = { ...t }; if (val === def) delete n[key]; else n[key] = val; return n; });
    setDirty(true);
  };

  const defSlides = (defaults && defaults.sliders[page]) || [];
  const slides = sliders[page] ?? defSlides;
  const setSlides = (list) => {
    setSliders((s) => { const n = { ...s }; if (JSON.stringify(list) === JSON.stringify(defSlides)) delete n[page]; else n[page] = list; return n; });
    setDirty(true);
  };
  const editSlide = (i, patch) => setSlides(slides.map((s, k) => (k === i ? { ...s, ...patch } : s)));
  const moveSlide = (i, d) => { const j = i + d; if (j < 0 || j >= slides.length) return; const l = [...slides]; [l[i], l[j]] = [l[j], l[i]]; setSlides(l); };

  // Phone photos are often 4-8 MB: shrink large JPG/PNG/WebP in the browser so they fit the 3 MB upload limit.
  const prepare = (file) => new Promise((resolve, reject) => {
    const asData = (blob) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = () => reject(new Error('Could not read the image')); r.readAsDataURL(blob); };
    if (file.size <= 2.5 * 1024 * 1024 || file.type === 'image/gif') return asData(file);
    const url = URL.createObjectURL(file); const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 2000 / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      c.toBlob((blob) => (blob ? asData(blob) : reject(new Error('Could not shrink the image'))), 'image/jpeg', 0.85);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Could not read the image')); };
    img.src = url;
  });

  const upload = async (i, file) => {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) { msg('Choose a JPG, PNG, WebP or GIF image'); return; }
    if (file.type === 'image/gif' && file.size > MAX_UPLOAD) { msg('GIF images must be under 3 MB'); return; }
    try {
      const data = await prepare(file);
      const d = await call('/api/admin/cms/upload', { method: 'POST', token, body: { data } });
      editSlide(i, { image: d.url }); msg('Image uploaded. Remember to Save changes.');
    } catch (x) { fail(x); }
  };

  const save = async () => {
    setBusy(true);
    try { await call('/api/admin/cms/content', { method: 'PUT', token, body: { text, sliders, settings } }); setDirty(false); msg('Saved. The website now shows your changes.'); }
    catch (x) { fail(x); } finally { setBusy(false); }
  };

  // Make every editable item on the previewed page visible and clickable.
  const onFrameLoad = () => {
    clearInterval(timer.current);
    setReady(0);
    timer.current = setInterval(() => {
      const win = frame.current?.contentWindow;
      if (!win?.caPreview) return;
      clearInterval(timer.current);
      const doc = win.document;
      const style = doc.createElement('style');
      style.textContent = '[data-cms],[data-slider]{outline:2px dashed #0B6394;outline-offset:2px;cursor:pointer}[data-cms]:hover,[data-slider]:hover{outline-style:solid;background-color:rgba(184,212,232,.35)}[data-cms].ca-sel{outline:3px solid #E8890C}';
      doc.head.append(style);
      win.addEventListener('submit', (e) => e.preventDefault(), true);
      win.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        const el = e.target.closest('[data-cms]');
        if (el) { setSel(el.dataset.cms); setTab('text'); return; }
        if (e.target.closest('[data-slider]')) { setTab('slider'); return; }
        if (e.target.closest('a[href^="tel:"],a[href*="wa.me/"]')) setTab('contact');
      }, true);
      setReady(Date.now());
    }, 200);
  };
  useEffect(() => () => clearInterval(timer.current), []);

  // Show saved text and unsaved changes in the preview as you type.
  useEffect(() => {
    const win = frame.current?.contentWindow;
    if (!ready || !defaults || !win?.caPreview) return;
    const map = {};
    Object.entries(defaults.fields).forEach(([k, f]) => { if (f.page === page || f.page === 'global') map[k] = text[k] ?? f.text; });
    win.caPreview.text(map);
  }, [ready, text, defaults, page]);

  // Contact details and slider are applied once per load of the preview.
  useEffect(() => {
    const win = frame.current?.contentWindow;
    if (ready && win?.caPreview) win.caPreview.extras({ settings, sliders });
  }, [ready]);

  useEffect(() => {
    const el = frame.current?.contentDocument;
    if (!ready || !el) return;
    el.querySelectorAll('.ca-sel').forEach((n) => n.classList.remove('ca-sel'));
    const target = sel && el.querySelector('[data-cms="' + sel + '"]');
    if (target) { target.classList.add('ca-sel'); target.scrollIntoView({ block: 'center' }); }
  }, [sel, ready]);

  if (!defaults) return <div className="ca-site-editor"><p className="cse-note">Loading website…</p></div>;

  const pages = defaults.pages.filter((p) => p.id !== 'global');
  const current = pages.find((p) => p.id === page) || {};
  const openPage = (id) => { setPage(id); setPath(pageUrl(id)); setSel(null); setQuery(''); setReady(0); };
  const saveAndReload = async () => { await save(); frame.current?.contentWindow?.location.reload(); };
  const field = sel && defaults.fields[sel];
  const value = field ? text[sel] ?? field.text : '';
  const setting = (k, v) => { setSettings({ ...settings, [k]: v }); setDirty(true); };
  const q = query.trim().toLowerCase();

  return <div className="ca-site-editor">
    <header className="cse-bar">
      <a className="cse-brand" href="/admin/"><img src="/logo-icon.png" alt="" width="36" height="36" /><span>Care Associate</span></a>
      <label>Page <select value={page || 'home'} onChange={(e) => openPage(e.target.value)}>{pages.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
      <button type="button" className="button" aria-pressed={phone} onClick={() => setPhone(!phone)}>{phone ? 'Desktop view' : 'Phone view'}</button>
      <a className="button" href={pageUrl(page)} target="_blank" rel="noreferrer">View live page</a>
      <a className="button" href="/admin/">Dashboard</a>
      <button type="button" className="button cse-save" disabled={!dirty || busy} onClick={saveAndReload}>{busy ? 'Saving…' : dirty ? 'Save changes' : 'All saved'}</button>
    </header>
    <div className="cse-body">
      <div className="cse-stage"><iframe key={path} ref={frame} title="Website preview" className={phone ? 'is-phone' : ''} src={path + '?cms-preview=1'} onLoad={onFrameLoad} /></div>
      <aside className="cse-panel">
        <div className="cse-tabs" role="tablist">
          {[['text', 'Text'], ['slider', 'Slider'], ['contact', 'Contact']].map(([id, label]) => <button type="button" role="tab" key={id} aria-selected={tab === id} onClick={() => setTab(id)}>{label}</button>)}
        </div>
        {tab === 'text' && <>
          {field ? <div className="cse-current">
            <label className="feature-field">Editing: {TAGS[field.tag] || 'Text'}{field.page === 'global' ? ' (changes on all pages)' : ` on ${current.name}`}
              <textarea autoFocus key={sel} rows={Math.min(8, Math.ceil(value.length / 36) + 1)} value={value} onChange={(e) => setField(sel, e.target.value, field.text)} /></label>
            {text[sel] !== undefined && <button type="button" className="button" onClick={() => setField(sel, field.text, field.text)}>Restore original text</button>}
          </div> : <p className="cse-note">Click any dashed text on the page to edit it. You can also pick it from the list below.</p>}
          <input type="search" placeholder="Search text on this page…" value={query} onChange={(e) => setQuery(e.target.value)} />
          <ul className="cse-list">{Object.entries(defaults.fields).filter(([k, f]) => (f.page === page || f.page === 'global') && (!q || (text[k] ?? f.text).toLowerCase().includes(q))).map(([k, f]) => <li key={k}><button type="button" aria-current={k === sel} onClick={() => setSel(k)}><small>{TAGS[f.tag] || 'Text'}{text[k] !== undefined ? ', changed' : ''}</small>{text[k] ?? f.text}</button></li>)}</ul>
        </>}
        {tab === 'slider' && <>
          <p className="cse-note">Slider changes appear on the page after you save.</p>
          {slides.map((s, i) => <div className="cse-slide" key={i}>
            <img src={imgSrc(s.image)} alt="" />
            <label className="feature-field">Title<input value={s.title} maxLength={160} onChange={(e) => editSlide(i, { title: e.target.value })} /></label>
            <label className="feature-field">Caption<input value={s.caption} maxLength={400} onChange={(e) => editSlide(i, { caption: e.target.value })} /></label>
            <label className="feature-field">Upload image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(e) => upload(i, e.target.files?.[0])} /></label>
            <label className="feature-field">Or image link<input value={s.image} onChange={(e) => editSlide(i, { image: e.target.value })} /></label>
            <div className="button-row"><button type="button" className="button" disabled={i === 0} onClick={() => moveSlide(i, -1)}>Move up</button><button type="button" className="button" disabled={i === slides.length - 1} onClick={() => moveSlide(i, 1)}>Move down</button><button type="button" className="button" onClick={() => setSlides(slides.filter((_, k) => k !== i))}>Remove</button></div>
          </div>)}
          <button type="button" className="button" disabled={slides.length >= 12} onClick={() => setSlides([...slides, { image: '/assets/slides/queue.svg', title: 'New slide', caption: 'Write a short line here.' }])}>Add slide</button>
          {sliders[page] && <button type="button" className="button" onClick={() => { setSliders((s) => { const n = { ...s }; delete n[page]; return n; }); setDirty(true); }}>Restore original slider</button>}
        </>}
        {tab === 'contact' && <>
          <p className="cse-note">These numbers change across the whole website after you save.</p>
          <label className="feature-field">Phone number<input value={settings.phone ?? '+91 89220 96699'} onChange={(e) => setting('phone', e.target.value)} /></label>
          <label className="feature-field">WhatsApp number (digits with country code)<input value={settings.whatsapp ?? '918922096699'} onChange={(e) => setting('whatsapp', e.target.value)} /></label>
        </>}
      </aside>
    </div>
    {note && <p className="cse-toast" role="status">{note}</p>}
  </div>;
}
