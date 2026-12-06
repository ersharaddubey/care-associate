/* Care Associate public site — menu, active link, year, scroll shadow, feature directory */
(function () {
  const ready = (fn) => document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn);
  ready(function () {
    // A fresh visit to the home page always starts at the hero, never at a restored mid-page scroll.
    if (location.pathname === '/' && !location.hash) {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    // Clicking the home logo while already on the homepage should return to the hero,
    // not leave the visitor at their previous scroll position.
    document.querySelectorAll('.sitehead .logo[href="/"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (location.pathname !== '/' || location.hash) return;
        event.preventDefault();
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      });
    });
    const cityInput=document.getElementById('hospitalCity'), hospitalButton=document.getElementById('findHospitals'), hospitalResults=document.getElementById('hospitalResults'), hospitalSearch=document.getElementById('hospitalSearch'), hospitalSuggestions=document.getElementById('coveredHospitalNames');
    const apiBase=(window.CA_API||'https://server-beryl-three-35.vercel.app').replace(/\/$/,'');
    if(cityInput&&hospitalButton&&hospitalResults){
      let coveredHospitals=[];
      const renderHospitals=()=>{const q=(hospitalSearch?.value||'').trim().toLowerCase();const matches=coveredHospitals.filter(x=>String(x.name||'').toLowerCase().includes(q));hospitalResults.replaceChildren();if(!matches.length){hospitalResults.textContent=coveredHospitals.length?'No hospital matches that search.':'No verified Care Associate coverage is currently listed for this city.';return}const list=document.createElement('div');list.className='hospital-result-list';matches.forEach(x=>{const card=document.createElement('article');card.className='hospital-result';const name=document.createElement('b');name.textContent=x.name;const link=document.createElement('a');link.className='btn secondary';link.href='/dashboard/?auth=login&next=book&city='+encodeURIComponent(cityInput.value.trim())+'&hospital='+encodeURIComponent(x.name);link.textContent='Book here';card.append(name,link);list.append(card)});hospitalResults.append(list)};
      const findHospitals=async()=>{const city=cityInput.value.trim();if(!city){hospitalResults.textContent='Enter your city to check current coverage.';cityInput.focus();return}hospitalResults.textContent='Checking verified hospital coverage…';try{const response=await fetch(apiBase+'/api/hospitals?city='+encodeURIComponent(city));if(!response.ok)throw new Error('Coverage could not be checked right now.');const data=await response.json();coveredHospitals=Array.isArray(data.items)?data.items:[];if(hospitalSuggestions){hospitalSuggestions.replaceChildren();coveredHospitals.forEach(x=>{const option=document.createElement('option');option.value=x.name;hospitalSuggestions.append(option)})}renderHospitals()}catch(error){hospitalResults.textContent=error.message||'Please call India Support to check availability.'}};
      hospitalButton.addEventListener('click',findHospitals);cityInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();findHospitals()}});hospitalSearch?.addEventListener('input',renderHospitals);
    }
    const callbackForm=document.getElementById('callbackForm');
    if(callbackForm){
      callbackForm.addEventListener('submit',e=>{
        e.preventDefault();
        const name=callbackForm.elements.name.value.trim();
        const phone=callbackForm.elements.phone.value.trim();
        const status=document.getElementById('callbackStatus');
        const message='Hello Care Associate, I would like to request a call back.\nName: '+name+'\nMobile: '+phone;
        status.textContent='Opening WhatsApp with your request…';
        window.open('https://wa.me/918922096699?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
      });
    }
    // Footer year
    document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

    // Keep the public header in sync with login/logout changes made by the dashboard app.
    function syncHeaderAuth(user) {
      const signedIn = !!localStorage.getItem('ca_web_token') && !!user;
      document.querySelectorAll('[data-guest-only]').forEach((el) => { el.hidden = signedIn; });
      document.querySelectorAll('[data-user-only]').forEach((el) => {
        el.hidden = !signedIn;
        if (signedIn) el.textContent = user.name ? user.name : 'My dashboard';
        else if (el.dataset.cms === 'global.head.10') el.textContent = 'My dashboard';
      });
    }
    try { syncHeaderAuth(JSON.parse(localStorage.getItem('ca_web_user') || 'null')); }
    catch (e) { syncHeaderAuth(null); }
    window.addEventListener('ca-auth-change', (event) => syncHeaderAuth(event.detail?.user || null));
    window.addEventListener('storage', (event) => {
      if (event.key === 'ca_web_token' || event.key === 'ca_web_user') {
        try { syncHeaderAuth(JSON.parse(localStorage.getItem('ca_web_user') || 'null')); }
        catch (e) { syncHeaderAuth(null); }
      }
    });

    // Mobile menu
    const btn = document.querySelector('.menu');
    const nav = document.getElementById('primary-nav');
    const setMenu = (open) => {
      if (!btn || !nav) return;
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    if (btn && nav) {
      btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
      nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
      window.addEventListener('resize', () => { if (window.innerWidth > 1320) setMenu(false); });
    }

    // Active nav link
    const clean = (p) => { p = p.endsWith('index.html') ? p.slice(0, -10) : p; return p.endsWith('/') ? p : p + '/'; };
    const here = clean(location.pathname);
    document.querySelectorAll('nav[aria-label="Main navigation"] a[href]').forEach((a) => {
      const u = new URL(a.href, location.origin);
      if (u.pathname.startsWith('/dashboard')) return;
      if (clean(u.pathname) === here && !a.classList.contains('navcta')) a.setAttribute('aria-current', 'page');
    });

    // Header shadow on scroll
    const head = document.querySelector('.sitehead');
    if (head) {
      const onScroll = () => head.classList.toggle('is-scrolled', window.scrollY > 8);
      onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    }

    // ---- Editable content + slider (content is managed from the admin panel at /admin/) ----
    const API = (window.CA_API || '').replace(/\/$/, '');
    const assetUrl = (u) => (u && (u.startsWith('/uploads/') || u.startsWith('/api/')) ? API + u : u);
    const q1 = (s) => String(s).replace(/'/g, '%27');

    function applyText(map) {
      Object.keys(map).forEach((key) => {
        document.querySelectorAll('[data-cms="' + key + '"]').forEach((el) => {
          const val = map[key];
          if (typeof val !== 'string') return;
          if (!el.children.length) { el.textContent = val; return; }
          const node = [...el.childNodes].find((n) => n.nodeType === 3 && n.nodeValue.trim());
          if (node) node.nodeValue = ' ' + val + ' ';
        });
      });
    }

    const OLD_PHONE = '+91 89220 96699', OLD_TEL = 'tel:+918922096699', OLD_WA = 'wa.me/918922096699';
    function applySettings(st) {
      if (!st) return;
      if (st.phone && st.phone.trim()) {
        const tel = 'tel:' + st.phone.replace(/[^\d+]/g, '');
        document.querySelectorAll('a[href="' + OLD_TEL + '"]').forEach((a) => { a.setAttribute('href', tel); });
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach((n) => { if (n.nodeValue.includes(OLD_PHONE) && !/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)) n.nodeValue = n.nodeValue.split(OLD_PHONE).join(st.phone.trim()); });
      }
      if (st.whatsapp && st.whatsapp.replace(/\D/g, '')) {
        document.querySelectorAll('a[href*="' + OLD_WA + '"]').forEach((a) => { a.setAttribute('href', a.getAttribute('href').replace(OLD_WA, 'wa.me/' + st.whatsapp.replace(/\D/g, ''))); });
      }
    }

    function buildSlides(root, slides) {
      const box = root.querySelector('.slides');
      box.textContent = '';
      slides.forEach((s, i) => {
        const slide = document.createElement('div');
        slide.className = 'slide' + (i === 0 ? ' is-active' : '');
        const bg = document.createElement('img'); bg.className = 'slide-bg'; bg.alt = ''; bg.setAttribute('aria-hidden', 'true'); bg.src = assetUrl(s.image || ''); slide.append(bg);
        const wrap = document.createElement('div'); wrap.className = 'wrap';
        const text = document.createElement('div'); text.className = 'slide-text';
        const t = document.createElement('p'); t.className = 'slide-title'; t.textContent = s.title || '';
        const c = document.createElement('p'); c.className = 'slide-caption'; c.textContent = s.caption || '';
        text.append(t, c); wrap.append(text); slide.append(wrap); box.append(slide);
      });
    }

    function initSlider(root) {
      if (root._timer) clearInterval(root._timer);
      const slides = [...root.querySelectorAll('.slide')];
      slides.forEach((slide) => { if (slide.dataset.image && !slide.querySelector('.slide-bg')) { const bg = document.createElement('img'); bg.className = 'slide-bg'; bg.alt = ''; bg.setAttribute('aria-hidden', 'true'); bg.src = assetUrl(slide.dataset.image); slide.prepend(bg); } });
      const dots = root.querySelector('.slider-dots');
      dots.textContent = '';
      root.hidden = slides.length === 0;
      root.classList.toggle('single', slides.length < 2);
      let i = 0;
      const show = (n) => {
        i = (n + slides.length) % slides.length;
        slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
        [...dots.children].forEach((d, k) => d.setAttribute('aria-current', k === i ? 'true' : 'false'));
      };
      slides.forEach((_, k) => {
        const d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', 'Go to slide ' + (k + 1));
        d.addEventListener('click', () => { show(k); restart(); }); dots.append(d);
      });
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const pause = root.querySelector('.slider-pause');
      let paused = false;
      const restart = () => { clearInterval(root._timer); if (!reduce && !paused && slides.length > 1) root._timer = setInterval(() => { if (!root.matches(':hover') && !root.contains(document.activeElement)) show(i + 1); }, 6000); };
      if (pause) pause.addEventListener('click', () => { paused = !paused; pause.setAttribute('aria-pressed', String(paused)); pause.textContent = paused ? 'Play' : 'Pause'; pause.setAttribute('aria-label', paused ? 'Resume automatic slides' : 'Pause automatic slides'); restart(); });
      root.querySelector('.prev').onclick = () => { show(i - 1); restart(); };
      root.querySelector('.next').onclick = () => { show(i + 1); restart(); };
      let x0 = null;
      root.ontouchstart = (e) => { x0 = e.touches[0].clientX; };
      root.ontouchend = (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { show(i + (dx < 0 ? 1 : -1)); restart(); } x0 = null; };
      show(0); restart();
    }

    const sliderRoot = document.querySelector('[data-slider]');
    if (sliderRoot) initSlider(sliderRoot);

    fetch(API + '/api/content', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((c) => {
        if (!c) return;
        if (c.text) applyText(c.text);
        try { syncHeaderAuth(JSON.parse(localStorage.getItem('ca_web_user') || 'null')); } catch (e) { syncHeaderAuth(null); }
        applySettings(c.settings);
        const slug = sliderRoot && sliderRoot.dataset.slider;
        if (slug && c.sliders && Array.isArray(c.sliders[slug])) { buildSlides(sliderRoot, c.sliders[slug]); initSlider(sliderRoot); }
      })
      .catch(() => { /* no content server: the built-in defaults stay */ });

    // Feature directory (home page): tabs + search
    const search = document.getElementById('featureSearch');
    const count = document.getElementById('featureCount');
    const filters = [...document.querySelectorAll('.filter-btn')];
    const groups = [...document.querySelectorAll('.feature-group')];
    if (!groups.length) return;
    const labels = {};
    filters.forEach((f) => { labels[f.dataset.filter] = f.textContent.trim(); });
    let active = location.pathname.replace(/\/+$/, '') === '/features' ? 'all' : 'start';
    function apply() {
      const q = (search && search.value || '').trim().toLowerCase();
      let shown = 0;
      groups.forEach((g) => {
        let visible = 0;
        const inCategory = active === 'all' || g.dataset.category === active;
        g.querySelectorAll('.action-tile').forEach((t) => {
          const match = q ? t.textContent.toLowerCase().includes(q) : inCategory;
          t.hidden = !match;
          if (match) { visible++; shown++; }
        });
        g.hidden = visible === 0;
      });
      count.textContent = q
        ? 'Showing ' + shown + ' matching feature' + (shown === 1 ? '' : 's') + ' across all workspaces'
        : 'Showing ' + shown + ' feature' + (shown === 1 ? '' : 's') + (active === 'all' ? '' : ' in “' + labels[active] + '”');
    }
    filters.forEach((b) => b.addEventListener('click', () => {
      active = b.dataset.filter;
      filters.forEach((x) => x.classList.toggle('is-active', x === b));
      if (search) search.value = '';
      apply();
    }));
    if (search) search.addEventListener('input', apply);
    filters.forEach((x) => x.classList.toggle('is-active', x.dataset.filter === active));
    apply();
  });
})();


/* Accessible scroll-reveal motion for every public page; deliberately skips the footer */
(function(){
  const init=()=>{
    if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const roots=[...document.querySelectorAll('main, .site-main, .page-main')];
    if(!roots.length)return;
    const selector='main > section, .site-main > section, .page-main > section, .hero-grid>*, .section-head, .grid3>*, .grid2>*, .tile, .step-card, .feature-card, .feature-group, .bandrow, .contact-card, .faq-item, .community-feature-grid>*';
    const items=[...new Set(roots.flatMap(root=>[...root.querySelectorAll(selector)]))].filter(el=>!el.closest('.sitefoot, footer, [hidden]'));
    if(!items.length)return;
    document.documentElement.classList.add('motion-ready');
    items.forEach(el=>el.classList.add('motion-item'));
    if(!('IntersectionObserver'in window)){items.forEach(el=>el.classList.add('is-visible'));return}
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -36px 0px'});
    items.forEach(el=>observer.observe(el));
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Home-only FAQ disclosure state and gentle reveal enhancement */
(function(){const ready=()=>{document.querySelectorAll('#faq details').forEach(d=>{const s=d.querySelector('summary');if(!s)return;const sync=()=>s.setAttribute('aria-expanded',String(d.open));sync();d.addEventListener('toggle',sync)});};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready()})();
