/* Care Associate public site — menu, active link, year, scroll shadow, feature directory */
(function () {
  const ready = (fn) => document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn);
  ready(function () {
    const languageToggle = document.getElementById('languageToggle');
    const translations = new Map([['Services','सेवाएँ'],['How it works','कैसे काम करता है'],['For associates','सहयोगियों के लिए'],['Community','समुदाय'],['Safety','सुरक्षा'],['About','हमारे बारे में'],['Contact','संपर्क'],['Sign in','लॉग इन'],['My dashboard','मेरा डैशबोर्ड'],['Book assistance','मदद बुक करें'],['Hospital Sahayak · non-medical help','अस्पताल सहायक · गैर-चिकित्सीय मदद'],['Hospital Sahayak for queues, reports and medicines.','कतार, रिपोर्ट और दवाइयों के लिए अस्पताल सहायक।'],['Book hospital help','अस्पताल सहायता बुक करें'],['Call for help','मदद के लिए कॉल करें']]);
    const homeTranslations = new Map([
      ['What we help with','हम किन कामों में मदद करते हैं'],['Non-medical help only.','केवल गैर-चिकित्सीय सहायता।'],
      ['Queue & token','कतार और टोकन'],['Queue support, token collection and updates when your turn is near.','कतार में सहायता, टोकन लेना और आपकी बारी आने पर जानकारी।'],
      ['Medical reports','मेडिकल रिपोर्ट'],['Help collecting diagnostic and lab reports and delivering them to you.','जाँच और लैब रिपोर्ट लेने और आप तक पहुँचाने में सहायता।'],
      ['Patient companion','मरीज के साथ सहायक'],['A companion for non-clinical tasks and movement between departments.','गैर-चिकित्सीय कामों और विभागों के बीच आने-जाने में साथ।'],
      ['Medicine pickup','दवाई लाने में सहायता'],['Pickup only against a valid prescription. No medicine substitution, dosage guidance or medical advice; handover is recorded.','वैध पर्चे पर ही दवाई ली जाती है। दवाई बदलना, खुराक बताना या चिकित्सा सलाह देना शामिल नहीं है।'],
      ['Admission & discharge','भर्ती और छुट्टी'],['Forms, billing counters and hospital file formalities.','फॉर्म, बिलिंग काउंटर और अस्पताल की फाइल संबंधी काम।'],
      ['Insurance assistance','बीमा संबंधी सहायता'],['Paperwork help only. We are not an insurer, TPA or government body and cannot approve or guarantee coverage.','केवल कागजी प्रक्रिया में मदद। हम बीमा कंपनी, TPA या सरकारी संस्था नहीं हैं।'],
      ['Know the base price before you book','बुकिंग से पहले शुरुआती कीमत जानें'],['Hourly · Day','प्रति घंटा · दिन'],['Hourly · Night','प्रति घंटा · रात'],['Queue token','कतार टोकन'],
      ['Find a covered hospital','उपलब्ध अस्पताल खोजें'],['Search the city to see hospitals currently covered by verified Care Associates.','अपने शहर में सत्यापित सहायक द्वारा कवर किए गए अस्पताल खोजें।'],
      ['Your city','आपका शहर'],['Find hospitals','अस्पताल खोजें'],['Enter your city to check current coverage.','उपलब्धता देखने के लिए अपना शहर लिखें।'],
      ['Prefer a phone call?','फोन पर बात करना चाहते हैं?'],['Request a callback','वापस कॉल का अनुरोध करें'],['Your name','आपका नाम'],['Mobile number','मोबाइल नंबर'],['Request a call','कॉल का अनुरोध भेजें'],
      ['Safety & trust','सुरक्षा और भरोसा'],['Safe and accountable','सुरक्षित और जवाबदेह'],['Need help at a hospital?','अस्पताल में मदद चाहिए?'],
      ['Book hospital help','अस्पताल सहायता बुक करें'],['Call for help','मदद के लिए कॉल करें'],['Booking FAQs','बुकिंग से जुड़े सवाल'],
      ['Verified identity checks','पहचान का सत्यापन'],['Associates are checked first.','सहयोगियों की पहले जाँच की जाती है।'],
      ['Clear booking updates','बुकिंग की स्पष्ट जानकारी'],['Status and notes in one place.','स्थिति और जानकारी एक ही जगह।'],
      ['Secure online payment','सुरक्षित ऑनलाइन भुगतान'],['Verified before confirmation.','पुष्टि से पहले भुगतान सत्यापित होता है।'],
      ['Non-medical support','गैर-चिकित्सीय सहायता'],['Errands only, never clinical care.','केवल सहायक काम, चिकित्सा उपचार नहीं।']
    ]);
    homeTranslations.forEach((v,k)=>translations.set(k,v));
    let hindiMode=false;
    if(languageToggle) languageToggle.addEventListener('click',()=>{
      hindiMode=!hindiMode;
      document.documentElement.lang=hindiMode?'hi':'en';
      const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
      const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
      nodes.forEach(node=>{
        if(!node.caOriginalText)node.caOriginalText=node.nodeValue;
        const original=node.caOriginalText;
        const key=original.trim();
        if(hindiMode&&translations.has(key))node.nodeValue=original.replace(key,translations.get(key));
        else node.nodeValue=original;
      });
      languageToggle.textContent=hindiMode?'EN':'हिंदी';
    });
    const cityInput=document.getElementById('hospitalCity'), hospitalButton=document.getElementById('findHospitals'), hospitalResults=document.getElementById('hospitalResults');
    if(cityInput&&hospitalButton&&hospitalResults){const findHospitals=async()=>{const city=cityInput.value.trim();if(!city){hospitalResults.textContent='Please enter your city.';cityInput.focus();return}hospitalResults.textContent='Checking verified hospital coverage…';try{const response=await fetch(API+'/api/hospitals?city='+encodeURIComponent(city));if(!response.ok)throw new Error('Coverage could not be checked right now.');const data=await response.json(),items=Array.isArray(data.items)?data.items:[];hospitalResults.textContent=items.length?items.map(x=>x.name).join(' · '):'No verified Care Associate coverage is currently listed for this city. Call India Support to ask about availability.'}catch(error){hospitalResults.textContent=error.message||'Please call India Support to check availability.'}};hospitalButton.addEventListener('click',findHospitals);cityInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();findHospitals()}})}
    const callbackForm=document.getElementById('callbackForm');if(callbackForm)callbackForm.addEventListener('submit',e=>{e.preventDefault();const name=callbackForm.elements.name.value.trim(),phone=callbackForm.elements.phone.value.trim(),message='Please call me back. Name: '+name+'. Mobile: '+phone+'.';window.open('https://wa.me/918922096699?text='+encodeURIComponent(message),'_blank','noopener')});
    // Footer year
    document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

    // Signed-in state (session is written by the web app at /dashboard/): show "My dashboard" instead of "Sign in"
    try {
      const signedIn = !!localStorage.getItem('ca_web_token') && !!JSON.parse(localStorage.getItem('ca_web_user') || 'null');
      document.querySelectorAll('[data-guest-only]').forEach((el) => { el.hidden = signedIn; });
      document.querySelectorAll('[data-user-only]').forEach((el) => { el.hidden = !signedIn; });
    } catch (e) { /* storage unavailable: stay in guest mode */ }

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
      window.addEventListener('resize', () => { if (window.innerWidth > 1100) setMenu(false); });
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
        slide.style.backgroundImage = "url('" + q1(assetUrl(s.image || '')) + "')";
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
