import React, { useEffect, useMemo, useState } from 'react';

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

export default function CmsPage({ msg, adminMode, token, onAuthError }) {
  const [defaults, setDefaults] = useState(null);
  const [text, setText] = useState({});
  const [sliders, setSliders] = useState({});
  const [settings, setSettings] = useState({});
  const [page, setPage] = useState(null);
  const [tab, setTab] = useState('text');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(40);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);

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

  if (!defaults) return <section className="card listing"><p className="empty">Loading content…</p></section>;

  const open = (id) => { setPage(id); setTab('text'); setLimit(40); setQuery(''); window.scrollTo(0, 0); };
  const saveButton = <button className="button" disabled={!dirty || busy} onClick={save}>{busy ? 'Saving…' : dirty ? 'Save changes' : 'All saved'}</button>;

  if (!page) return <>
    <section className="card listing cms-bar"><div><h2>Website content</h2><p>Choose what you want to update.</p></div>{dirty && <div className="button-row">{saveButton}</div>}</section>
    <div className="ca-admin-shortcut-grid">
      {[...defaults.pages, { id: '__settings', name: 'Contact details' }].map((p) => <button type="button" className="ca-admin-shortcut" key={p.id} onClick={() => open(p.id)}><b>{p.name}</b><em>Open and edit</em></button>)}
    </div>
  </>;

  const isGlobal = page === 'global';
  const isSettings = page === '__settings';
  return <>
    <section className="card listing cms-bar">
      <div><h2>{isSettings ? 'Contact details' : (defaults.pages.find((p) => p.id === page) || {}).name}</h2><p>Make your changes, then press <b>Save changes</b>.</p></div>
      <div className="button-row">
        <button type="button" className="button" onClick={() => open(null)}>All pages</button>
        {!isSettings && <a className="button" href={pageUrl(page)} target="_blank" rel="noreferrer">View page</a>}
        {saveButton}
      </div>
    </section>

    {!isGlobal && !isSettings && <div className="roles cms-tabs" role="tablist">
      <button role="tab" aria-selected={tab === 'text'} className="button" onClick={() => setTab('text')}>Page text</button>
      <button role="tab" aria-selected={tab === 'slider'} className="button" onClick={() => setTab('slider')}>Slider images ({slides.length})</button>
    </div>}

    {isSettings ? <section className="card listing feature-panel">
      <div className="section-title"><h2>Contact details</h2></div>
      <p>Changes the phone number and WhatsApp number everywhere on the website (header, footer, contact page, buttons).</p>
      <label className="feature-field">Phone number (shown and dialled)<input value={settings.phone ?? '+91 89220 96699'} placeholder="+91 89220 96699" onChange={(e) => { setSettings({ ...settings, phone: e.target.value }); setDirty(true); }} /></label>
      <label className="feature-field">WhatsApp number (country code + number, digits only)<input value={settings.whatsapp ?? '918922096699'} placeholder="918922096699" onChange={(e) => { setSettings({ ...settings, whatsapp: e.target.value }); setDirty(true); }} /></label>
    </section> : (tab === 'slider' && !isGlobal) ? <section className="card listing feature-panel">
      <div className="section-title"><h2>Slider on this page</h2><div className="button-row cms-actions">
        {sliders[page] && <button className="button" onClick={() => { setSliders((s) => { const n = { ...s }; delete n[page]; return n; }); setDirty(true); }}>Reset to default</button>}
        <button className="button" disabled={slides.length >= 12} onClick={() => setSlides([...slides, { image: '/assets/slides/queue.svg', title: 'New slide', caption: 'Write a short line here.' }])}>+ Add slide</button></div></div>
      <p>Wide images work best (about 1600 × 560). Remove every slide to hide the slider on this page.</p>
      {!slides.length && <p className="empty">No slides. The slider is hidden on this page.</p>}
      {slides.map((s, i) => <div className="cms-slide" key={i}>
        <div className="cms-thumb" aria-label="Slide preview"><img src={imgSrc(s.image)} alt="" /></div>
        <div className="cms-slide-fields">
          <label className="feature-field">Title<input value={s.title} maxLength={160} onChange={(e) => editSlide(i, { title: e.target.value })} /></label>
          <label className="feature-field">Caption<input value={s.caption} maxLength={400} onChange={(e) => editSlide(i, { caption: e.target.value })} /></label>
          <label className="feature-field">Image (upload, or paste a link)<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(e) => upload(i, e.target.files?.[0])} /></label>
          <input className="cms-url" value={s.image} placeholder="/api/uploads/… or https://…" onChange={(e) => editSlide(i, { image: e.target.value })} />
          <div className="button-row cms-slide-actions"><button className="button" type="button" onClick={() => moveSlide(i, -1)} disabled={i === 0}>↑ Up</button><button className="button" type="button" onClick={() => moveSlide(i, 1)} disabled={i === slides.length - 1}>↓ Down</button><button className="button" type="button" onClick={() => setSlides(slides.filter((_, k) => k !== i))}>Remove</button></div>
        </div>
      </div>)}
    </section> : <section className="card listing feature-panel">
      <div className="section-title"><h2>{(defaults.pages.find((p) => p.id === page) || {}).name} — text</h2><input className="cms-search" type="search" placeholder="Search this page…" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
      <p>{fields.length} editable item{fields.length === 1 ? '' : 's'}. Leave a box unchanged to keep the original text.</p>
      {fields.slice(0, limit).map(([key, f]) => {
        const val = text[key] ?? f.text; const long = val.length > 80 || f.tag === 'p' || f.tag === 'li';
        return <div className="cms-field" key={key}>
          <label className="feature-field"><span className="cms-label">{TAGS[f.tag] || 'Text'} <i>{key}</i></span>
            {long ? <textarea rows={Math.min(6, Math.ceil(val.length / 90) + 1)} value={val} onChange={(e) => setField(key, e.target.value, f.text)} /> : <input value={val} onChange={(e) => setField(key, e.target.value, f.text)} />}
          </label>
          {text[key] !== undefined && <button type="button" className="button" onClick={() => setField(key, f.text, f.text)}>Reset</button>}
        </div>;
      })}
      {fields.length > limit && <button className="button" onClick={() => setLimit(limit + 60)}>Show more ({fields.length - limit} left)</button>}
    </section>}
  </>;
}
