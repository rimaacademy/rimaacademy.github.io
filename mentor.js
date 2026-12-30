// RİMA Mentor, saytın sağ aşağısında avtomatik köməkçi. Cavablar mentor-baza.js faylındadır.
(() => {
  'use strict';
  const V = '4';
  const API = 'https://script.google.com/macros/s/AKfycbx33n8GnSn9kqGj_q3UJgSkDjUEXT3VLeroWEzPTrhH2WUV4047LJ5mR2MgN0mvJME9/exec';
  const EHTIYAT = 'https://formspree.io/f/meeyeoog';
  const KOK = document.currentScript.src;
  const SINAQ = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname); // kompüterdə heç nə göndərilmir
  const YADDAS = 'rima-mentor';
  const sakit = !document.documentElement.classList.contains('hr');
  const unvan = (h) => new URL(h, KOK).href;
  const olcme = (o) => (window.dataLayer = window.dataLayer || []).push(o);

  // ---------- yaddaş, yalnız bu vərəq açıq olanda ----------
  let h = { id: '', ad: '', soyad: '', tel: '', log: [], bax: 0 };
  try { h = Object.assign(h, JSON.parse(sessionStorage.getItem(YADDAS) || '{}')); } catch { /* boş */ }
  const saxla = () => { try { sessionStorage.setItem(YADDAS, JSON.stringify(h)); } catch { /* boş */ } };

  // ---------- element köməkçisi ----------
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const maskot = (poza, en, hun, cls) => { const i = el('img', cls); i.src = unvan(`assets/mentor/${poza}.webp`); i.alt = ''; i.width = en; i.height = hun; return i; };
  const portret = () => { const s = el('span', 'rm-az'); s.append(maskot('bas', 240, 240)); return s; };

  const css = el('link'); css.rel = 'stylesheet'; css.href = unvan('mentor.css?v=' + V);
  const kok = el('div', 'rm');
  const duyme = el('button', 'rm-ac'); duyme.type = 'button';
  duyme.setAttribute('aria-expanded', 'false'); duyme.setAttribute('aria-controls', 'rm-pencere');
  duyme.append(portret(), el('span', '', 'Mentordan soruş'));
  kok.append(duyme);
  css.onload = () => document.body.append(kok);
  document.head.append(css);

  // Reklam razılığı zolağı görünəndə düymə onun üstünə qalxır
  const yer = () => {
    const z = document.querySelector('aside[aria-label="Reklam ölçümü"]');
    const r = z && getComputedStyle(z).display !== 'none' ? z.getBoundingClientRect() : null;
    const q = r && r.height && r.bottom > innerHeight - 40 ? Math.round(innerHeight - r.top) : 0;
    kok.style.setProperty('--rm-qalx', q + 'px');
    return q;
  };
  addEventListener('resize', yer);
  setInterval(yer, 700);

  // ---------- göndərmə ----------
  async function gonder(emel, elave = {}) {
    const d = { lead_type: 'mentor', action: emel, chat: h.id, ad: h.ad, soyad: h.soyad, phone: h.tel, page: location.href.split(/[?#]/)[0], website: '', ...elave };
    window.rimaCrm?.({
      menbe: 'mentor', website: d.website, ad: (h.ad + ' ' + h.soyad).trim(), telefon: h.tel, xarici_id: h.id, reklam: elave.reklam || '',
      metn: emel === 'sual' ? elave.question + (elave.answered === '1' ? '' : ' (Mentor cavab tapmadı)') : emel === 'whatsapp' ? 'Mentordan WhatsApp-a keçdi' : ''
    });
    if (SINAQ) { (window.__mentorSinaq = window.__mentorSinaq || []).push(d); return true; }
    try {
      const r = await fetch(API, { method: 'POST', body: new URLSearchParams(d), keepalive: true });
      if ((await r.json()).ok === true) return true;
    } catch { /* ehtiyat kanala keç */ }
    if (emel !== 'basla') return false;
    try {
      const r = await fetch(EHTIYAT, { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams({ _subject: 'RİMA Mentor, yeni müraciət', name: h.ad + ' ' + h.soyad, phone: h.tel, page: d.page }) });
      return r.ok;
    } catch { return false; }
  }

  // ---------- sualı tanımaq ----------
  const HERF = { ə: 'e', ı: 'i', ş: 's', ç: 'c', ğ: 'g', ö: 'o', ü: 'u' };
  const sade = (s) => s.replace(/[Iİ]/g, 'i').toLowerCase().replace(/i\u0307/g, 'i').replace(/[əışçğöü]/g, (c) => HERF[c]).replace(/[^a-z0-9]+/g, ' ').trim();
  function yaxin(a, b) { // eyni uzunluqda bir hərf səhvi, buraxılmış və ya artıq hərf
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
  }
  function sozVar(p, sozler) {
    if (p.endsWith('$')) return sozler.includes(p.slice(0, -1));
    if (sozler.some((s) => s.startsWith(p))) return true;
    return p.length >= 6 && sozler.some((s) => [0, 1, -1].some((d) => s.length >= p.length + d && yaxin(s.slice(0, p.length + d), p)));
  }
  function tap(sual) {
    const sozler = sade(sual).split(' ');
    let en = null, bal = 0;
    for (const [id, b] of Object.entries(window.RIMA_MENTOR.baza)) {
      for (const n of b.s) {
        const p = n.split(' ');
        if (!p.every((x) => sozVar(x, sozler))) continue;
        const x = (b.bir ? 1000 : 0) + (b.g ? 5 : p.length * 10 + 4 + (b.p || 0)) + n.length / 10;
        if (x > bal) { bal = x; en = id; }
      }
    }
    return en;
  }
  window.rimaMentorTap = tap;

  // ---------- səs, yalnız ziyarətçi özü açanda ----------
  let ses = false; try { ses = localStorage.getItem('rima-mentor-ses') === '1'; } catch { /* boş */ }
  const calgi = {};
  let gozle, mahni = 0;
  function cal(ad) {
    if (!ses) return;
    const a = calgi[ad] || (calgi[ad] = new Audio(unvan(`assets/mentor/${ad}.mp3?v=${V}`)));
    a.volume = ad === 'zumzume' ? .45 : .7; a.currentTime = 0; a.play().catch(() => { /* brauzer icazə vermədi */ });
    if (ad === 'zumzume') { kok.classList.add('rm-oxuyur'); a.onended = () => { kok.classList.remove('rm-oxuyur'); gozlet(); }; }
  }
  const sus = () => { if (calgi.zumzume) calgi.zumzume.pause(); kok.classList.remove('rm-oxuyur'); };
  // 25 saniyə sakitlikdən sonra zümzümə, bir ziyarətdə ən çox üç dəfə
  function gozlet() {
    clearTimeout(gozle); if (!ses || mahni > 2 || !kok.classList.contains('rm-aciq')) return;
    gozle = setTimeout(() => { if (document.hidden) return gozlet(); mahni++; cal('zumzume'); }, 25000);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) sus(); });

  // ---------- pəncərə ----------
  let pencere, axin, forma, giris, bazaYukle;
  const bazaHazir = () => bazaYukle || (bazaYukle = new Promise((ok, no) => {
    if (window.RIMA_MENTOR) return ok();
    const s = el('script'); s.src = unvan('mentor-baza.js?v=' + V); s.onload = ok;
    s.onerror = () => { bazaYukle = null; s.remove(); no(); }; document.head.append(s);
  }));

  const waLink = (sual) => {
    const kim = h.ad ? `Salam, mən ${h.ad} ${h.soyad}.` : 'Salam.';
    const metn = sual ? `${kim} Saytda RİMA Mentordan soruşdum, “${sual}”` : `${kim} Saytdan yazıram.`;
    return 'https://wa.me/994552338404?text=' + encodeURIComponent(metn);
  };
  const sonSual = () => { const s = h.log.filter((x) => x.k === 'm').pop(); return s && !s.d ? s.t : ''; };
  function waDuyme(cls, yazi, sual) {
    const a = el('a', cls, yazi); a.target = '_blank'; a.rel = 'noopener';
    a.href = waLink(sual);
    a.addEventListener('click', () => { olcme({ event: 'whatsapp_click' }); if (h.id) gonder('whatsapp'); });
    return a;
  }

  function yaz(x, canli) { // x.k  m = müştəri, b = bazadan cavab, y = cavab tapılmadı, t = sadə mətn
    const q = el('div', 'rm-m ' + (x.k === 'm' ? 'rm-sen' : 'rm-men'));
    if (x.k === 'm' || x.k === 't') x.t.split('\n').forEach((s) => q.append(el('p', '', s)));
    let cips = [];
    if (x.k === 'b') {
      const b = window.RIMA_MENTOR.baza[x.t];
      if (!b) return;
      b.c.forEach((s) => q.append(el('p', '', s)));
      const l = el('div', 'rm-l');
      (b.l || []).forEach(([u, ad]) => {
        const a = el('a', '', ad + (/^https/.test(u) ? ' ↗' : ' →')); a.href = unvan(u);
        if (/^https/.test(u)) { a.target = '_blank'; a.rel = 'noopener'; }
        l.append(a);
      });
      if (b.wa) l.append(waDuyme('rm-wa', 'WhatsApp-da yaz ↗', x.s));
      if (l.children.length) q.append(l);
      cips = b.n || (b.wa ? [] : window.RIMA_MENTOR.menyu);
    }
    if (x.k === 'y') {
      q.classList.add('rm-yox'); q.append(maskot('komek', 420, 480, 'rm-komek'));
      q.append(el('p', '', 'Bu sualı komandamız cavablandırsın. WhatsApp-da davam edək, sualını mesaja yazdım, yalnız göndərmək qalır.'));
      q.append(el('p', 'rm-kicik', 'İş vaxtı bazar ertəsi – şənbə, 09.00–20.00.'));
      const l = el('div', 'rm-l'); l.append(waDuyme('rm-wa', 'WhatsApp-da göndər ↗', x.s)); q.append(l);
    }
    if (x.k === 't' && x.n) cips = x.n;
    axin.querySelectorAll('.rm-c').forEach((c) => c.remove());
    axin.append(q);
    if (cips.length) {
      const c = el('div', 'rm-c');
      cips.forEach((id) => {
        const b = window.RIMA_MENTOR.baza[id]; if (!b || !b.ad) return;
        const d = el('button', '', b.ad); d.type = 'button';
        d.addEventListener('click', () => sorus(b.ad, id)); c.append(d);
      });
      axin.append(c);
    }
    if (canli) { surus(q); if (x.k !== 'm') cal(x.k === 'y' ? 'hmm' : x.t === 'sagol' ? 'hele' : 'pop'); }
  }
  const surus = (q) => { axin.scrollTo({ top: Math.max(0, q.offsetTop - 14), behavior: sakit ? 'auto' : 'smooth' }); };
  const elave = (x) => { h.log.push(x); if (h.log.length > 60) h.log = h.log.slice(-60); saxla(); yaz(x, true); };

  let mesgul = false;
  function sorus(metn, id) {
    if (mesgul) return;
    const sual = metn.trim().slice(0, 400).replace(/(?:\d[ -]?){13,19}/g, '[rəqəm silindi] ');
    if (!sual) return;
    const cavab = id || tap(sual);
    const gizli = cavab === 'sifre';
    elave({ k: 'm', t: gizli ? 'Gizli məlumat silindi' : sual, d: id ? 1 : 0 });
    mesgul = true;
    const g = el('div', 'rm-m rm-men rm-gozle'); g.append(el('i'), el('i'), el('i')); g.setAttribute('aria-hidden', 'true'); axin.append(g); surus(g);
    setTimeout(() => {
      g.remove(); mesgul = false;
      elave(cavab ? { k: 'b', t: cavab, s: gizli || id ? '' : sual } : { k: 'y', s: sual });
    }, sakit ? 0 : 450);
    const b = window.RIMA_MENTOR.baza[cavab];
    gonder('sual', { topic: cavab ? (b.ad || cavab) : 'Tanınmadı', question: gizli ? 'Gizli məlumat, yazılmadı' : sual, answered: cavab ? '1' : '0' });
  }

  // ---------- tanışlıq forması ----------
  const nomre = (s) => {
    const n = s.replace(/[^\d+]/g, '');
    if (/^0\d{9}$/.test(n)) return '+994' + n.slice(1);
    if (/^(\+|00)?994\d{9}$/.test(n)) return '+994' + n.slice(-9);
    if (/^\+(?!994)\d{9,15}$/.test(n)) return n;
    return '';
  };
  function tanisliq() {
    const f = el('form', 'rm-f'); f.noValidate = true;
    const xana = (ad, yazi, tip, ac, ph) => {
      const l = el('label'); l.append(el('span', '', yazi));
      const i = el('input'); i.name = ad; i.type = tip; i.autocomplete = ac; i.required = true; i.maxLength = 60; if (ph) i.placeholder = ph; if (tip === 'tel') i.inputMode = 'tel';
      const x = el('small'); x.id = 'rm-x-' + ad; i.setAttribute('aria-describedby', x.id); l.append(i, x); f.append(l);
      i.addEventListener('input', () => { x.textContent = ''; i.removeAttribute('aria-invalid'); });
      return [i, x];
    };
    const ad = xana('ad', 'Ad', 'text', 'given-name'), soyad = xana('soyad', 'Soyad', 'text', 'family-name'), tel = xana('tel', 'Əlaqə nömrəsi', 'tel', 'tel', '050 123 45 67');
    const tele = el('input', 'rm-tele'); tele.name = 'website'; tele.tabIndex = -1; tele.autocomplete = 'off'; tele.setAttribute('aria-hidden', 'true');
    const r = el('label', 'rm-r'), ri = el('input'), rs = el('span'), ra = el('a', '', 'məlumatımın işlənməsinə'), rx = el('small');
    ri.type = 'checkbox'; ri.name = 'raziliq'; ri.required = true; rx.id = 'rm-x-r'; ri.setAttribute('aria-describedby', rx.id);
    ra.href = unvan('ferdi-melumat-raziligi'); ra.target = '_blank'; ra.rel = 'noopener';
    rs.append('Sualıma cavab vermək üçün ', ra, ' razıyam.'); r.append(ri, rs, rx);
    ri.addEventListener('change', () => { rx.textContent = ''; ri.removeAttribute('aria-invalid'); });
    const d = el('button', 'rm-g', 'Söhbətə başla ↗'); d.type = 'submit';
    const k = el('label', 'rm-r'), ki = el('input'), ks = el('span', '', 'Yeni təkliflər barədə mənə yaza bilərsiniz (məcburi deyil).');
    ki.type = 'checkbox'; ki.name = 'reklam'; k.append(ki, ks);
    f.append(tele, r, k, d);
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const yoxla = (s) => /^[\p{L}][\p{L} '’-]+$/u.test(s.trim());
      const t = nomre(tel[0].value);
      const sehv = [
        !yoxla(ad[0].value) && [...ad, 'Adını yaz'],
        !yoxla(soyad[0].value) && [...soyad, 'Soyadını yaz'],
        !t && [...tel, 'Nömrəni tam yaz, məsələn 050 123 45 67'],
        !ri.checked && [ri, rx, 'Davam etmək üçün razılığın lazımdır'],
      ].filter(Boolean);
      sehv.forEach(([i, x, m]) => { x.textContent = m; i.setAttribute('aria-invalid', 'true'); });
      if (sehv.length) { sehv[0][0].focus(); return; }
      d.disabled = true; d.textContent = 'Göndərilir…';
      h.ad = ad[0].value.trim(); h.soyad = soyad[0].value.trim(); h.tel = t;
      h.id = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
      const oldu = await gonder('basla', { website: tele.value, reklam: ki.checked ? 'true' : '' });
      if (oldu) olcme({ event: 'generate_lead', lead_type: 'mentor', interest: 'RİMA Mentor' });
      saxla(); f.remove(); acilis();
      elave({ k: 't', t: oldu ? `Tanış olduq, ${h.ad}! Nə maraqlandırır? Mövzu seç və ya sualını yaz.` : `${h.ad}, nömrəni qeyd edə bilmədim. Suallarına cavab verə bilərəm, zəng gözləyirsənsə, WhatsApp-da da yaz.`, n: window.RIMA_MENTOR.menyu });
      giris.focus();
    });
    return f;
  }
  const elle = () => { const i = axin.querySelector('.rm-qars img'); if (i) { i.classList.remove('rm-elle'); void i.offsetWidth; i.classList.add('rm-elle'); } };
  const acilis = () => { const v = !!h.id; forma.hidden = !v; pencere.classList.toggle('rm-hazir', v); };

  function qur() {
    pencere = el('section', 'rm-p'); pencere.id = 'rm-pencere'; pencere.setAttribute('role', 'dialog'); pencere.setAttribute('aria-label', 'RİMA Mentor');
    const bas = el('header', 'rm-b'), ad = el('div'), bagla = el('button', 'rm-x', '×');
    ad.append(el('strong', '', 'RİMA Mentor'), el('span', '', SINAQ ? 'Sınaq rejimi' : 'Həmişə yanında'));
    bagla.type = 'button'; bagla.setAttribute('aria-label', 'Bağla'); bagla.addEventListener('click', () => ac(false));
    const sd = el('button', 'rm-ses'); sd.type = 'button';
    const sg = () => { sd.setAttribute('aria-pressed', String(ses)); sd.textContent = ses ? '♪ Səs açıq' : '♪ Səsi aç'; };
    sd.addEventListener('click', () => { ses = !ses; try { localStorage.setItem('rima-mentor-ses', ses ? '1' : '0'); } catch { /* boş */ } sg(); if (ses) { cal('salam'); elle(); } else { Object.values(calgi).forEach((a) => a.pause()); sus(); } gozlet(); });
    sg(); bas.append(portret(), ad, sd, bagla);
    for (const n of ['pointerdown', 'keydown']) pencere.addEventListener(n, () => { sus(); gozlet(); });
    axin = el('div', 'rm-s'); axin.setAttribute('role', 'log'); axin.setAttribute('aria-live', 'polite'); axin.tabIndex = 0; axin.setAttribute('aria-label', 'Söhbət');
    forma = el('form', 'rm-y'); giris = el('input'); giris.type = 'text'; giris.maxLength = 400; giris.placeholder = 'Sualını yaz'; giris.setAttribute('aria-label', 'Sualını yaz'); giris.autocomplete = 'off'; giris.enterKeyHint = 'send';
    const g = el('button', '', '↗'); g.type = 'submit'; g.setAttribute('aria-label', 'Göndər');
    forma.append(giris, g);
    forma.addEventListener('submit', (e) => { e.preventDefault(); if (mesgul) return; const m = giris.value; giris.value = ''; sorus(m); });
    const alt = el('p', 'rm-alt'); const a = waDuyme('', 'Komanda ilə WhatsApp-da danış ↗', '');
    a.addEventListener('pointerdown', () => { a.href = waLink(sonSual()); }); a.addEventListener('focus', () => { a.href = waLink(sonSual()); });
    alt.append(a);
    pencere.append(bas, axin, forma, alt);
    pencere.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); ac(false); } });
    kok.append(pencere);
    const qars = el('div', 'rm-qars'); qars.append(maskot('salam', 420, 576)); axin.append(qars);
    yaz({ k: 't', t: `Salam! Mən RİMA Mentor, saytın avtomatik köməkçisiyəm.${h.id ? '' : '\nTanış olaq, sonra sualına keçək.'}` });
    if (h.id) h.log.forEach((x) => yaz(x)); else axin.append(tanisliq());
    acilis();
  }

  async function ac(v) {
    if (v) {
      teaserSil(); duyme.disabled = true;
      try { await bazaHazir(); } catch { duyme.disabled = false; window.open(waLink(''), '_blank', 'noopener'); return; }
      duyme.disabled = false;
      if (!pencere) { qur(); olcme({ event: 'mentor_open' }); }
      h.bax = 1; saxla(); cal('salam'); elle();
    } else { sus(); if (h.id) cal('hele'); }
    kok.classList.toggle('rm-aciq', v); document.documentElement.classList.toggle('rm-kilid', v);
    duyme.setAttribute('aria-expanded', String(v)); gozlet();
    if (v) { if (h.id) { axin.scrollTop = axin.scrollHeight; giris.focus({ preventScroll: true }); } else pencere.querySelector('.rm-f input').focus({ preventScroll: true }); } else duyme.focus({ preventScroll: true });
  }
  duyme.addEventListener('click', () => ac(!kok.classList.contains('rm-aciq')));

  // ---------- avtomatik salam, vərəqdə bir dəfə ----------
  let teaser;
  const teaserSil = () => { if (teaser) { teaser.remove(); teaser = null; } };
  // Telefonda menyuda onsuz da Mentor var. Orada salam bir dəfə, ilk ekran keçiləndən sonra çıxır və özü bağlanır ki, hub seçiminin üstünü örtməsin.
  const telefon = matchMedia('(max-width: 900px)').matches, GORDU = 'rima-mentor-salam';
  let gordu = false; try { gordu = localStorage.getItem(GORDU) === '1'; } catch { /* boş */ }
  if (!h.bax && !(telefon && gordu)) setTimeout(function goster() {
    if (h.bax || kok.classList.contains('rm-aciq')) return;
    if (yer() || document.hidden || (telefon && scrollY < innerHeight) || document.querySelector('.nv-b.acik') || document.body.classList.contains('menu-open') || document.querySelector('.audit-modal:not([hidden])')) { setTimeout(goster, 4000); return; }
    h.bax = 1; saxla();
    teaser = el('div', 'rm-t'); const a = el('button', '', 'Salam! Sualın var? Mentor buradadır.'), x = el('button', 'rm-tx', '×');
    a.type = x.type = 'button'; x.setAttribute('aria-label', 'Salamı bağla');
    a.addEventListener('click', () => ac(true)); x.addEventListener('click', teaserSil);
    teaser.append(a, x); kok.append(teaser);
    if (telefon) { setTimeout(teaserSil, 7000); try { localStorage.setItem(GORDU, '1'); } catch { /* boş */ } }
  }, telefon ? 25000 : 9000);
})();
