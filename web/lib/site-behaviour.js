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
    const apiBase=(window.CA_API||'').replace(/\/$/,'');
    if(cityInput&&hospitalButton&&hospitalResults){
      let coveredHospitals=[];
      const requestBox=document.getElementById('hospital-request');
      const showHospitalRequest=(on,focus)=>{if(!requestBox)return;requestBox.hidden=!on;if(on){const hrCity=document.getElementById('hrCity');if(hrCity&&!hrCity.value.trim())hrCity.value=cityInput.value.trim();if(focus)document.getElementById('hrName')?.focus()}};
      const renderHospitals=()=>{const q=(hospitalSearch?.value||'').trim().toLowerCase();const matches=coveredHospitals.filter(x=>String(x.name||'').toLowerCase().includes(q));hospitalResults.replaceChildren();if(!matches.length){hospitalResults.textContent=coveredHospitals.length?'No hospital matches that search.':'No verified Care Associate coverage is currently listed for this city. Tell us your hospital below and we will check.';showHospitalRequest(true);return}showHospitalRequest(false);const list=document.createElement('div');list.className='hospital-result-list';matches.forEach(x=>{const card=document.createElement('article');card.className='hospital-result';const name=document.createElement('b');name.textContent=x.name;const link=document.createElement('a');link.className='btn secondary';link.href='/dashboard/?next=book&city='+encodeURIComponent(cityInput.value.trim())+'&hospital='+encodeURIComponent(x.name);link.textContent='Book here';card.append(name,link);list.append(card)});hospitalResults.append(list);const notListed=document.createElement('button');notListed.type='button';notListed.className='text-link link-btn';notListed.textContent='Hospital not listed? Request it';notListed.addEventListener('click',()=>showHospitalRequest(true,true));hospitalResults.append(notListed)};
      const findHospitals=async()=>{const city=cityInput.value.trim();if(!city){hospitalResults.textContent='Enter your city to check current coverage.';cityInput.focus();return}showHospitalRequest(false);hospitalResults.textContent='Checking verified hospital coverage…';try{const response=await fetch(apiBase+'/api/hospitals?city='+encodeURIComponent(city));if(!response.ok)throw new Error('Coverage could not be checked right now.');const data=await response.json();coveredHospitals=Array.isArray(data.items)?data.items:[];if(hospitalSuggestions){hospitalSuggestions.replaceChildren();coveredHospitals.forEach(x=>{const option=document.createElement('option');option.value=x.name;hospitalSuggestions.append(option)})}renderHospitals()}catch(error){hospitalResults.textContent=error.message||'Please call India Support to check availability.'}};
      hospitalButton.addEventListener('click',findHospitals);
      const chips=[...document.querySelectorAll('.city-chip')];
      const markChip=()=>{const v=cityInput.value.trim().toLowerCase();chips.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.city.toLowerCase()===v)))};
      chips.forEach(c=>c.addEventListener('click',()=>{cityInput.value=c.dataset.city;markChip();const hrCity=document.getElementById('hrCity');if(hrCity&&!hrCity.value.trim())hrCity.value=c.dataset.city;findHospitals()}));
      cityInput.addEventListener('input',markChip);
      cityInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();findHospitals()}});hospitalSearch?.addEventListener('input',renderHospitals);
    }

    // Header "More" menu: close on outside click, Escape, or choosing a link
    const more = document.querySelector('.nav-more');
    if (more) {
      document.addEventListener('click', (e) => { if (more.open && !more.contains(e.target)) more.open = false; });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && more.open) { more.open = false; more.querySelector('summary').focus(); } });
      more.addEventListener('click', (e) => { if (e.target.closest('a')) more.open = false; });
    }

    // Price calculator: service -> hours -> pickup/drop -> total. Start time and coupon are asked while booking.
    const calc = document.getElementById('priceCalc');
    if (calc) {
      const $ = (id) => document.getElementById(id);
      const service = $('calcService'), mode = $('calcMode'), hours = $('calcHours'), pickup = $('calcPickup');
      const modeWrap = $('calcModeWrap'), hoursWrap = $('calcHoursWrap'), book = $('calcBook');
      const lines = $('calcLines'), totalEl = $('calcTotal');
      const PICKUP_MIN_HOURS = 1;
      const rupee = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
      // Hour options: 1-12; pickup & drop pricing is fixed regardless of duration.
      const fillHours = () => {
        const min = pickup.checked ? PICKUP_MIN_HOURS : (service.value === 'queue' ? 8 : 1);
        const keep = Math.max(Number(hours.value) || 1, min);
        hours.replaceChildren();
        for (let h = min; h <= 12; h++) { const o = document.createElement('option'); o.value = String(h); o.textContent = h + (h === 1 ? ' hour' : ' hours'); hours.append(o); }
        hours.value = String(keep);
      };
      fillHours();
      const addLine = (label, amount) => { const row = document.createElement('div'); const a = document.createElement('span'); a.textContent = label; const b = document.createElement('span'); b.textContent = amount; row.append(a, b); lines.append(row); };
      // Calculated in the browser so the total never depends on the network. Same rules as server/pricing.js;
      // live rates replace these defaults when /api/pricing responds. Checkout is still priced by the server.
      let rates = { tokenBase: 500, standardBase: 500, queueAssistanceBase: 1500, extraHourRate: 250, pickupDropDayFee: 2500, pickupDropNightFee: 3500 };
      const update = () => {
        const isQueue = service.value === 'queue';
        const token = service.value === 'token';
        // Pickup & drop is always an hourly booking, so token-only is switched off while it is ticked.
        if (token) pickup.checked = false;
        pickup.disabled = token;
        modeWrap.hidden = true;
        hoursWrap.hidden = token;
        lines.replaceChildren();
        let total;
        if (token) { total = rates.tokenBase; addLine('Token booking (one flat fee; no hourly charge)', rupee(total)); }
        else if (pickup.checked) { total = rates.pickupDropDayFee; addLine('Fixed daytime pickup & drop (night rate ₹' + rates.pickupDropNightFee + ')', rupee(total)); }
        else if (isQueue) { const extra = Math.max(0, Number(hours.value) - 8); total = rates.queueAssistanceBase + extra * rates.extraHourRate; addLine('Queue assistance · first 8 hours + ' + extra + ' extra hour(s) at ₹' + rates.extraHourRate, rupee(total)); }
        else { total = rates.standardBase + Math.max(0, Number(hours.value) - 1) * rates.extraHourRate; addLine('Service starting charge · first hour + ' + Math.max(0, Number(hours.value) - 1) + ' extra hour(s)', rupee(total)); }
        totalEl.textContent = rupee(total);
        if (book) {
          const q = new URLSearchParams({ next: 'book', service: service.value });
          if (!token) q.set('hours', hours.value);
          if (pickup.checked) q.set('pickup', '1');
          if (isQueue) q.set('type', 'hourly');
          book.href = '/dashboard/?' + q.toString();
        }
      };
      pickup.addEventListener('change', () => { fillHours(); update(); });
      service.addEventListener('change', () => { fillHours(); update(); });
      [mode, hours].forEach((el) => { el.addEventListener('input', update); el.addEventListener('change', update); });
      update();
      fetch(apiBase + '/api/pricing').then((r) => (r.ok ? r.json() : null)).then((d) => {
        if (!d || !['tokenBase','standardBase','queueAssistanceBase','extraHourRate','pickupDropDayFee','pickupDropNightFee'].every((k) => Number.isFinite(d[k]))) return;
        rates = d; update();
      }).catch(() => {});
    }


    // Donate page: show how many donated coupons are available; otherwise the designed "No coupon available" slots stay.
    const couponSlots = document.getElementById('couponSlots');
    if (couponSlots) {
      fetch(apiBase + '/api/coupons/summary').then((r) => (r.ok ? r.json() : null)).then((d) => {
        if (!d || !(d.count > 0)) return;
        const slots = couponSlots.querySelectorAll('.coupon-slot');
        const note = document.getElementById('couponSlotsNote');
        slots.forEach((el, i) => {
          if (i >= d.count) return;
          el.classList.remove('is-empty'); el.classList.add('is-live');
          el.querySelector('.coupon-slot-state').textContent = 'Donated coupon available';
          el.querySelector('p').textContent = 'Sign in to see the code and apply it to a booking.';
        });
        if (note) note.textContent = d.count + (d.count === 1 ? ' donated coupon is' : ' donated coupons are') + ' available right now. Sign in to apply one at checkout.';
      }).catch(() => {});
    }

    // Proof numbers: the section stays hidden unless the server returns real figures that passed its minimums.
    const proof = document.getElementById('proof'), proofList = document.getElementById('proofList');
    if (proof && proofList) {
      fetch(apiBase + '/api/public/stats').then((r) => (r.ok ? r.json() : null)).then((d) => {
        if (!d) return;
        const items = [];
        if (Number.isFinite(d.completedBookings)) items.push(['i-check', d.completedBookings.toLocaleString('en-IN'), d.completedBookings === 1 ? 'booking completed' : 'bookings completed']);
        if (Number.isFinite(d.verifiedAssociates)) items.push(['i-shield', d.verifiedAssociates.toLocaleString('en-IN'), d.verifiedAssociates === 1 ? 'verified Care Associate' : 'verified Care Associates']);
        if (d.reviews && Number.isFinite(d.reviews.average) && Number.isFinite(d.reviews.count)) items.push(['i-heart', d.reviews.average.toFixed(1) + ' / 5', 'average from ' + d.reviews.count.toLocaleString('en-IN') + ' patient reviews']);
        if (!items.length) return;
        proofList.replaceChildren();
        items.forEach(([icon, num, label]) => {
          const li = document.createElement('li'); li.className = 'proof-item';
          const ico = document.createElement('span'); ico.className = 'proof-ico'; ico.setAttribute('aria-hidden', 'true');
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'icon');
          const use = document.createElementNS('http://www.w3.org/2000/svg', 'use'); use.setAttribute('href', '#' + icon); svg.append(use); ico.append(svg);
          const box = document.createElement('div'); const b = document.createElement('b'); b.textContent = num; const sp = document.createElement('span'); sp.textContent = label; box.append(b, sp);
          li.append(ico, box); proofList.append(li);
        });
        proof.hidden = false;
      }).catch(() => { /* no data: the section simply stays hidden */ });
    }
    // Ambulance: one sticky button opens the request dialog on every page
    const emergency = document.getElementById('emergency');
    if (emergency && typeof emergency.showModal === 'function') {
      const openEmergency = () => { if (!emergency.open) emergency.showModal(); };
      document.querySelectorAll('[data-open-emergency]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); openEmergency(); }));
      document.querySelectorAll('[data-close-emergency]').forEach((b) => b.addEventListener('click', () => emergency.close()));
      emergency.addEventListener('click', (e) => { if (e.target === emergency) emergency.close(); });
      if (location.hash === '#emergency') openEmergency();
      window.addEventListener('hashchange', () => { if (location.hash === '#emergency') openEmergency(); });
      emergency.addEventListener('close', () => { if (location.hash === '#emergency') history.replaceState(null, '', location.pathname + location.search); });
    } else if (emergency) {
      document.querySelectorAll('[data-open-emergency]').forEach((b) => b.setAttribute('href', 'tel:+918922096699'));
    }
    const guestForm = document.getElementById('guest-emergency-form');
    if (guestForm) {
      guestForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const msg = document.getElementById('guest-emergency-msg');
        const submit = guestForm.querySelector('button[type="submit"]');
        const fd = new FormData(guestForm);
        const v = (k) => String(fd.get(k) || '').trim();
        const body = { requestType: 'ambulance', patientName: v('patientName') || 'Not given', contactPhone: v('contactPhone'), city: v('city') || 'Not given', pickupAddress: v('pickupAddress'), dropAddress: v('dropAddress') || 'Not given', hospital: v('hospital') || 'Hospital / destination', details: v('details') || 'Ambulance needed — please call back' };
        msg.textContent = 'Sending…';
        if (submit) submit.disabled = true;
        try {
          const res = await fetch(apiBase + '/api/emergency/request-guest', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || data.message || ('Request failed (' + res.status + ')'));
          msg.textContent = data.notice || 'Request sent. Typical admin callback: 5–15 min. Keep your phone free.';
          guestForm.reset();
        } catch (err) {
          msg.textContent = (err && err.message) || 'Could not send request. Please call us.';
        } finally {
          if (submit) submit.disabled = false;
        }
      });
    }
    // "Request your hospital" form
    const hrForm = document.getElementById('hospitalRequestForm');
    if (hrForm) {
      hrForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const status = document.getElementById('hospitalRequestStatus');
        const submit = hrForm.querySelector('button[type="submit"]');
        const val = (n) => hrForm.elements[n] ? hrForm.elements[n].value.trim() : '';
        if (submit) submit.disabled = true;
        status.textContent = 'Sending your request…';
        try {
          const r = await fetch(apiBase + '/api/hospital-requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: val('name'), phone: val('phone'), city: val('city'), hospital: val('hospital'), website: val('website') }) });
          const d = await r.json().catch(() => ({}));
          if (!r.ok) throw new Error(r.status === 429 ? 'Too many requests from this device. Please try again later or call us.' : (d.error || 'Could not send your request right now.'));
          hrForm.reset();
          status.textContent = d.message || 'Thanks. We have your hospital request and will contact you.';
        } catch (err) {
          status.textContent = (err && err.message) || 'Could not send your request right now.';
        } finally {
          if (submit) submit.disabled = false;
        }
      });
    }
    const callbackForm = document.getElementById('callbackForm');
    if (callbackForm) {
      callbackForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const status = document.getElementById('callbackStatus');
        const submit = callbackForm.querySelector('button[type="submit"]');
        const val = (n) => (callbackForm.elements[n] ? callbackForm.elements[n].value.trim() : '');
        const name = val('name'), phone = val('phone'), city = val('city'), reason = val('reason'), details = val('details');
        // WhatsApp stays available as an optional follow-up, never as the only channel.
        const waLink = () => {
          const a = document.createElement('a');
          a.href = 'https://wa.me/918922096699?text=' + encodeURIComponent('Hello Care Associate, I would like to request a call back.\nName: ' + name + '\nMobile: ' + phone + '\nCity: ' + city + '\nHelp needed: ' + reason);
          a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = 'Message us on WhatsApp'; return a;
        };
        const show = (text, withWa) => { status.textContent = text + (withWa ? ' ' : ''); if (withWa) status.append(waLink()); };
        if (submit) submit.disabled = true;
        status.textContent = 'Sending your request…';
        try {
          const response = await fetch(apiBase + '/api/callback-requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, phone, city, reason, details, website: val('website') }) });
          const data = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(response.status === 429 ? 'Too many requests from this device. Please try again later or use WhatsApp.' : (data.error || 'Could not send your request right now.'));
          callbackForm.reset();
          show(data.message || 'Your callback request has been received. Our team will contact you.', true);
        } catch (error) {
          show((error && error.message) || 'Could not send your request right now.', true);
        } finally {
          if (submit) submit.disabled = false;
        }
      });
    }
    // Footer year
    document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

    // Keep the public header in sync with login/logout changes made by the dashboard app.
    function syncHeaderAuth(user) {
      const signedIn = !!localStorage.getItem('ca_web_token') && !!user;
      document.querySelectorAll('[data-guest-only]').forEach((el) => { el.hidden = signedIn; });
      document.querySelectorAll('[data-user-only]').forEach((el) => {
        // The public header never shows an admin entry; admins open /admin/ directly.
        el.hidden = !signedIn || user.role === 'admin';
        const label = el.querySelector('[data-user-name]') || el;
        label.textContent = (signedIn && user.name) || label.dataset.defaultLabel || 'My dashboard';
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

    // Side menu (all screen sizes)
    const btn = document.querySelector('.menu');
    const nav = document.getElementById('primary-nav');
    const setMenu = (open) => {
      if (!btn || !nav) return;
      nav.classList.toggle('open', open);
      if (open) nav.querySelector('.sm-close').focus();
      else if (nav.contains(document.activeElement)) btn.focus();
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    if (btn && nav) {
      btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
      nav.addEventListener('click', (e) => { if (e.target.closest('a, .sm-close')) setMenu(false); });
      document.addEventListener('click', (e) => { if (!nav.contains(e.target) && !btn.contains(e.target)) setMenu(false); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    }

    // Active nav link
    const clean = (p) => { p = p.endsWith('index.html') ? p.slice(0, -10) : p; return p.endsWith('/') ? p : p + '/'; };
    const here = clean(location.pathname);
    document.querySelectorAll('nav[aria-label="Main navigation"] a[href]').forEach((a) => {
      const u = new URL(a.href, location.origin);
      if (u.pathname.startsWith('/dashboard')) return;
      if (clean(u.pathname) === here && !a.classList.contains('navcta')) a.setAttribute('aria-current', 'page');
    });

    // Header solid style after scrolling past the cinematic slider (or a small threshold)
    const head = document.querySelector('.sitehead');
    if (head) {
      const slider = document.querySelector('.slider.cinematic, .slider[data-slider]');
      const onScroll = () => {
        let threshold = 24;
        if (slider) {
          const rect = slider.getBoundingClientRect();
          // solid once the bottom of the slider is near the top of the viewport
          threshold = Math.max(40, slider.offsetHeight - 80);
        }
        head.classList.toggle('is-scrolled', window.scrollY > threshold);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    // ---- Editable content + slider (content is managed from the admin panel at /admin/) ----
    const API = (window.CA_API || '').replace(/\/$/, '');
    const assetUrl = (u) => (u && (u.startsWith('/uploads/') || u.startsWith('/api/')) ? API + u : u);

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
      root.classList.add('cinematic');
      const slides = [...root.querySelectorAll('.slide')];
      slides.forEach((slide) => { if (slide.dataset.image && !slide.querySelector('.slide-bg')) { const bg = document.createElement('img'); bg.className = 'slide-bg'; bg.alt = ''; bg.setAttribute('aria-hidden', 'true'); bg.decoding = 'async'; bg.src = assetUrl(slide.dataset.image); slide.prepend(bg); } });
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
      if (!root._cineSpotBound) {
        root._cineSpotBound = true;
        const move = (e) => {
          const r = root.getBoundingClientRect();
          const x = ((e.clientX - r.left) / Math.max(r.width, 1)) * 100;
          const y = ((e.clientY - r.top) / Math.max(r.height, 1)) * 100;
          root.style.setProperty('--spot-x', x.toFixed(2) + '%');
          root.style.setProperty('--spot-y', y.toFixed(2) + '%');
          // Mild parallax on active background (Shadow & Light style depth)
          const px = ((x - 50) / 50) * 12; // px
          const py = ((y - 50) / 50) * 8;
          root.style.setProperty('--parallax-x', px.toFixed(1) + 'px');
          root.style.setProperty('--parallax-y', py.toFixed(1) + 'px');
        };
        root.addEventListener('pointermove', move, { passive: true });
        // Reset spotlight toward center when pointer leaves
        root.addEventListener('pointerleave', () => {
          root.style.setProperty('--spot-x', '70%');
          root.style.setProperty('--spot-y', '40%');
          root.style.setProperty('--parallax-x', '0px');
          root.style.setProperty('--parallax-y', '0px');
        }, { passive: true });
      }
      slides.forEach((_, k) => {
        const d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', 'Go to slide ' + (k + 1));
        d.addEventListener('click', () => { show(k); restart(); }); dots.append(d);
      });
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const pause = root.querySelector('.slider-pause');
      let paused = false;
      // Autoplay always runs unless the user presses Pause (hover no longer stops it).
      const restart = () => {
        clearInterval(root._timer);
        if (!reduce && !paused && slides.length > 1) {
          root._timer = setInterval(() => show(i + 1), 5500);
        }
      };
      if (pause) {
        pause.onclick = () => {
          paused = !paused;
          pause.setAttribute('aria-pressed', String(paused));
          pause.textContent = paused ? 'Play' : 'Pause';
          pause.setAttribute('aria-label', paused ? 'Resume automatic slides' : 'Pause automatic slides');
          restart();
        };
      }
      const prev = root.querySelector('.prev');
      const next = root.querySelector('.next');
      if (prev) prev.onclick = () => { show(i - 1); restart(); };
      if (next) next.onclick = () => { show(i + 1); restart(); };
      let x0 = null;
      root.ontouchstart = (e) => { x0 = e.touches[0].clientX; };
      root.ontouchend = (e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) { show(i + (dx < 0 ? 1 : -1)); restart(); }
        x0 = null;
      };
      // Keep autoplay running when tab is visible
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) clearInterval(root._timer);
        else restart();
      });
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
