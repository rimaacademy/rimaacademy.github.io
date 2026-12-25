// RİMA ana səhifə bölmələri. İplər RIMA_IP ilə (nav.js) çəkilir, yalnız görünəndə və dəyişəndə.
(() => {
  const S = (q, k = document) => k.querySelector(q), H = (q, k = document) => [...k.querySelectorAll(q)], IP = window.RIMA_IP, hr = () => document.documentElement.classList.contains('hr');
  const de = (o) => { window.dataLayer = window.dataLayer || []; dataLayer.push(o); }, sixma = (v) => Math.min(1, Math.max(0, v)), yum = (v) => v * v * (3 - 2 * v);
  const RENG = { biznes: [255, 101, 0], edu: [112, 92, 230], partner: [241, 154, 176], ink: [48, 46, 44] };

  // personaj şəkilləri bölmə yaxınlaşanda yüklənir
  const yuk = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { H('.fq[data-s]', e.target).forEach((f) => f.style.setProperty('--sh', `url(${new URL('assets/komanda/' + f.dataset.s + '.webp?v=1', document.baseURI)})`)); yuk.unobserve(e.target); } }), { rootMargin: '700px' });
  H('.bz,.pt,.km,.el').forEach((b) => yuk.observe(b));

  // Səhnə: kətan, ölçü, görünmə və kadr dövrü. ciz(ctx, en, hün, dt) "hələ hərəkət var" qaytarır
  function sehne(cv, ciz) {
    const x = cv.getContext('2d'); let W = 0, Hn = 0, gor = false, raf = 0, son = 0;
    const kadr = (t) => { raf = 0; const dt = Math.min(.04, (t - son) / 1000) || .016; son = t; if (!W) return; const d = cv.width / W; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, Hn); if (ciz(x, W, Hn, dt) && gor) oyat(); };
    const oyat = () => { if (!raf && gor) raf = requestAnimationFrame(kadr); };
    new ResizeObserver(() => { W = cv.clientWidth; Hn = cv.clientHeight; const d = Math.min(devicePixelRatio || 1, 1.5); cv.width = Math.round(W * d); cv.height = Math.round(Hn * d); oyat(); }).observe(cv);
    new IntersectionObserver(([e]) => { gor = e.isIntersecting; oyat(); }, { rootMargin: '80px' }).observe(cv);
    addEventListener('rima-hereket', oyat); return oyat;
  }
  const bez = (a, b, c, d, n, L = []) => { for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; L.push([v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1], 0]); } return L; };

  // ---------- Biznes Hub: ip dörd dayanacaqdan keçir, seçiləndə düyün bağlanır ----------
  const bz = S('.bz');
  if (bz) {
    const t = H('.bz-d button', bz), p = H('.bz-k', bz), kv = S('.bz-p', bz), w = t.map((_, i) => ({ x: i ? 0 : 1, v: 0 })); let sec = 0;
    const cv = S('canvas', bz), oyat = sehne(cv, (x, W, Hn, dt) => {
      let can = false; w.forEach((s, i) => { const h = i === sec ? 1 : 0; if (hr()) { s.v += ((h - s.x) * 90 - s.v * 9) * dt; s.x += s.v * dt; if (Math.abs(h - s.x) + Math.abs(s.v) > .01) can = true; } else { s.x = h; s.v = 0; } });
      const b = cv.getBoundingClientRect(), n = t.map((d) => { const o = S('i', d).getBoundingClientRect(); return [o.left + o.width / 2 - b.left, o.top + o.height / 2 - b.top]; }), r = W > 900 ? 10 : 6.5, L = [];
      bez([-40, Hn * .12], [n[0][0] * .3, Hn * .1], [n[0][0] * .5, n[0][1]], [n[0][0] - 1, n[0][1] - (W > 900 ? 26 : 21) * w[0].x], 24, L);
      n.forEach((q, i) => {
        const R = (W > 900 ? 41 : 31) * Math.max(0, w[i].x); if (R > 1) for (let a = 0; a <= 44; a++) { const f = -Math.PI / 2 + a / 44 * Math.PI * 4, rr = R * (1 + Math.sin(f * 1.5) * .13); L.push([q[0] + Math.cos(f) * rr, q[1] + Math.sin(f) * rr, Math.sin(f * 1.5 + 1) * 30]); }
        const s = n[i + 1] || [W + 60, q[1] - 30], e = (s[0] - q[0]) / 2.4, bos = (W > 900 ? 60 : 24) * (1 - Math.max(w[i].x, w[i + 1]?.x || 0) * .7); bez([q[0], q[1] - R, 0], [q[0] + e, q[1] - R + bos], [s[0] - e, s[1] + bos * .6], [s[0], s[1] - (w[i + 1] ? (W > 900 ? 41 : 31) * Math.max(0, w[i + 1].x) : 0)], 26, L);
      });
      IP.cek(x, [{ yol: L, r, reng: RENG.biznes }], '#151515'); return can;
    });
    const ac = (i, f) => { if (i === sec) return; sec = i; t.forEach((d, k) => { d.setAttribute('aria-selected', k === i); d.tabIndex = k === i ? 0 : -1; }); p.forEach((q, k) => { q.hidden = k !== i; }); kv.style.setProperty('--s', i); if (f) t[i].focus(); if (hr()) p[i].animate([{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' }); de({ event: 'navigator_select', route: t[i].dataset.yol }); oyat(); };
    t.forEach((d, i) => { d.addEventListener('click', () => ac(i)); d.addEventListener('keydown', (e) => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); ac((i + s + 4) % 4, true); } }); });
  }

  // ---------- Edu Hub: sual, proqramlar, ipdən asılan etiket ----------
  const ed = S('.ed');
  if (ed) {
    const c = S('.ed-c', ed), v = H('.ed-v button', ed);
    v.forEach((b) => b.addEventListener('click', () => { const d = b.dataset.d === '1'; b.classList.add(d ? 'duz' : 'sehv'); c.textContent = b.dataset.c; if (d) v.forEach((o) => { if (o !== b) o.disabled = true; }); de({ event: 'edu_sual', duz: d }); if (d) vur(4); }));
    const pr = H('.ed-pr li', ed); pr.forEach((l) => l.firstElementChild.addEventListener('click', () => pr.forEach((o) => { const a = o === l; o.classList.toggle('acik', a); o.firstElementChild.setAttribute('aria-expanded', a); })));
    const et = S('.ed-et', ed), y = S('.ed-ip', ed), cv = S('canvas', y); let a = 0, av = 0, tut = null, sur = false;
    const L0 = () => Math.min(cv.clientHeight - 250, 660);
    const oyat = sehne(cv, (x, W, Hn, dt) => {
      const L = L0(); if (!tut) { if (hr()) { av += (-a * 13 - av * .7) * dt; a += av * dt; } else a = av = 0; }
      const cx = W / 2, e = [cx + Math.sin(a) * L, Math.cos(a) * L], q = -av * 34;
      IP.cek(x, [{ yol: bez([cx, -20], [cx, L * .35], [cx + Math.sin(a) * L * .7 + q, L * .7], [e[0], e[1] + 8], 60), r: 9, reng: RENG.edu }], '#f3f0e7');
      et.style.transform = `translate(${e[0] - 84}px,${e[1] - 14}px) rotate(${-a * 1.2 - av * .05}rad)`; return tut || Math.abs(a) + Math.abs(av) > .004;
    });
    const vur = (s) => { if (hr()) { av += s * .12; oyat(); } };
    if (y.offsetParent) y.append(et);
    et.addEventListener('pointerdown', (e) => { if (!y.offsetParent) return; tut = e.clientX; sur = false; et.setPointerCapture(e.pointerId); });
    et.addEventListener('pointermove', (e) => { if (tut === null) return; const o = cv.getBoundingClientRect(), n = Math.max(-.3, Math.min(.3, (e.clientX - o.left - o.width / 2) / L0())); if (Math.abs(e.clientX - tut) > 5) sur = true; if (sur) { av = (n - a) * 20; a = n; oyat(); } });
    for (const n of ['pointerup', 'pointercancel']) et.addEventListener(n, () => { tut = null; oyat(); });
    et.addEventListener('click', (e) => { if (sur) e.preventDefault(); }); et.addEventListener('dragstart', (e) => e.preventDefault());
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { vur(3.4); o.disconnect(); } }, { threshold: .5 }).observe(et);
  }

  // ---------- Partner Hub: ikiüzlü lövhə ----------
  const pt = S('.pt');
  if (pt) {
    const d = H('.pt-sec button', pt), m = H('.pt-m > div', pt), lv = S('.pt-lv', pt), ad = S('#pt-ad'), yer = S('.pt-u strong', pt), cv = S('canvas', pt); let a = 0, av = 0;
    const oyat = sehne(cv, (x, W, Hn, dt) => {
      if (hr()) { av += (-a * 22 - av * 1.1) * dt; a += av * dt; } else a = av = 0;
      lv.style.transform = `rotate(${a}rad)`; const ust = lv.offsetTop - cv.offsetTop, px = W / 2, py = ust - 500, d2 = (X, Y) => [px + (X - px) * Math.cos(a) - (Y - py) * Math.sin(a), py + (X - px) * Math.sin(a) + (Y - py) * Math.cos(a)];
      IP.cek(x, [.14, .86].map((k) => { const e = d2(W * k, ust + 8); return { yol: bez([W * k, -20], [W * k, ust * .4], [e[0] - a * 60, ust * .7], e, 50), r: W > 500 ? 9 : 6, reng: RENG.ink }; }), '#f19ab0'); return Math.abs(a) + Math.abs(av) > .001;
    });
    const it = (s) => { if (hr()) { av += s; oyat(); } };
    d.forEach((b, i) => b.addEventListener('click', () => { pt.dataset.uz = i ? 'arxa' : 'on'; d.forEach((o, k) => o.setAttribute('aria-pressed', k === i)); m.forEach((o, k) => { o.hidden = k !== i; }); it(i ? .5 : -.5); de({ event: 'partner_uz', uz: i ? 'yer_var' : 'yer_axtarir' }); }));
    ad.addEventListener('input', () => { const s = ad.value.trim() || 'Brendin'; yer.textContent = s; yer.style.setProperty('--o', Math.max(.42, Math.min(1.35, 10 / Math.max(7, s.length)))); it(.09); });
    lv.addEventListener('pointerenter', () => it(.22));
  }

  // ---------- Proses: sürüşdürdükcə üç ip hörülür, düyünlər bağlanır ----------
  const ps = S('.ps-g');
  if (ps) {
    const li = H('li', ps), cv = S('canvas', ps); let ir = 0;
    const oyat = sehne(cv, (x, W, Hn, dt) => {
      const b = cv.getBoundingClientRect(), h = hr() ? sixma((innerHeight * .7 - b.top) / b.height) : 1; ir += (h - ir) * (hr() ? Math.min(1, dt * 7) : 1);
      const n = li.map((l) => { const o = S('i', l).getBoundingClientRect(); return [o.left + o.width / 2 - b.left, o.top + o.height / 2 - b.top]; }), dar = W < 760, r = dar ? 5 : 9, s = [[n[0][0], -30], ...n, [n[3][0], Hn + 40]];
      const M = (y) => { let k = 0; while (k < 4 && y > s[k + 1][1]) k++; return s[k][0] + (s[k + 1][0] - s[k][0]) * yum(sixma(((y - s[k][1]) / (s[k + 1][1] - s[k][1]) - .17) / .66)); };
      const orta = [], uz = [0], uc = ir * Hn; let cat = 0; for (let y = dar ? n[0][1] : -30; y <= Hn + 40; y += 5) { orta.push([M(y), y]); const k = orta.length - 1; if (k) uz.push(uz[k - 1] + Math.hypot(orta[k][0] - orta[k - 1][0], 5)); if (y <= uc) cat = uz[k]; }
      const y3 = IP.horuk(orta, (p) => (dar ? 9 : 17) * (.45 + .55 * sixma(Math.min(...n.map((q) => Math.abs(p[1] - q[1]))) / 80)), dar ? 96 : 174).map((yol, i) => ({ yol, r, reng: Object.values(RENG)[i], oran: hr() ? cat / uz[uz.length - 1] : 1 }));
      IP.cek(x, y3, '#151515'); li.forEach((l, i) => l.classList.toggle('bagli', uc > n[i][1] - 6)); return hr() && Math.abs(h - ir) > .0008;
    });
    addEventListener('scroll', oyat, { passive: true });
  }

  // ---------- Komanda: altı düyün ----------
  const km = S('.km');
  if (km) {
    const d = H('.km-h button', km), xt = H('.km-h line', km), sz = S('.km-s blockquote', km), fq = S('.km-s .fq', km), ad = S('.km-ad', km); let i = 0, kd = 0, gor = false, dayan = false, say = 0;
    const qoy = (n) => { i = n; say = 0; d.forEach((b, k) => { b.setAttribute('aria-pressed', k === n); S('.fq', b).style.setProperty('--k', k === n ? 4 : 0); }); xt.forEach((l, k) => l.classList.toggle('on', k === n)); const b = d[n]; sz.textContent = b.dataset.soz; S('strong', ad).textContent = b.dataset.ad; S('span', ad).textContent = b.dataset.rol; fq.dataset.s = b.dataset.s; if (S('.fq', b).style.getPropertyValue('--sh')) fq.style.setProperty('--sh', S('.fq', b).style.getPropertyValue('--sh')); if (hr()) { fq.animate([{ transform: 'scale(1.05,.92)' }, { transform: 'translateY(-26px) scale(.97,1.04)', offset: .45 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' }); sz.animate([{ transform: 'scale(.86) rotate(-3deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.3,1.6,.5,1)' }); } };
    d.forEach((b, n) => { b.addEventListener('click', () => { dayan = true; qoy(n); }); b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { dayan = true; if (n !== i) qoy(n); } }); b.addEventListener('focus', () => { if (b.matches(':focus-visible')) { dayan = true; if (n !== i) qoy(n); } }); });
    S('.km-h', km).addEventListener('pointerleave', () => { dayan = false; });
    new IntersectionObserver(([e]) => { gor = e.isIntersecting; }, { threshold: .2 }).observe(S('.km-g', km));
    setInterval(() => { if (!gor || document.hidden || !hr()) return; kd = 1 - kd; fq.style.setProperty('--k', 4 + kd); if (!dayan && ++say >= 13) qoy((i + 1) % 6); }, 380);
  }

  // ---------- Əlaqə: müraciət seçilmiş hub-a uyğunlaşır. Göndərmə script.js-dədir ----------
  const el = S('.el');
  if (el) {
    const b = H('.el-h button', el), rd = H('input[name=lead_type]', el), xs = S('#service-select'), PR = ['İnfluenser reklamı', 'Açıq hava, radio, TV reklamı'];
    const goster = (h) => { el.dataset.hub = h; b.forEach((k) => k.setAttribute('aria-pressed', k.dataset.hub === h)); };
    const oxu = () => goster(rd.find((r) => r.checked)?.value === 'academy' ? 'edu' : PR.includes(xs.value) ? 'partner' : 'biznes');
    const qoy = (h) => { const r = rd.find((q) => q.value === (h === 'edu' ? 'academy' : 'service')); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); if (h !== 'edu' && (h === 'partner') !== PR.includes(xs.value)) { xs.value = h === 'partner' ? PR[1] : '360° Growth paketi'; xs.dispatchEvent(new Event('change', { bubbles: true })); } goster(h); };
    b.forEach((k) => k.addEventListener('click', () => qoy(k.dataset.hub))); xs.addEventListener('change', oxu); rd.forEach((r) => r.addEventListener('change', oxu));
    document.addEventListener('click', (e) => { if (e.target.closest('[data-lead],.choose-course,.choose-service')) setTimeout(oxu); }); addEventListener('rima-hub', (e) => e.detail !== 'gaming' && qoy(e.detail)); oxu();
  }
})();
