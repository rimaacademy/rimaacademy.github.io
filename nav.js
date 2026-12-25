// Hərəkət rejimi bütün səhifələr üçün birdir. html.hr varsa, hərəkət açıqdır. Standart halda açıqdır, ziyarətçi düymə ilə dayandırır.
(() => {
  let y = null; try { y = localStorage.getItem('rima-motion'); } catch { /* yaddaş bağlıdır */ }
  document.documentElement.classList.toggle('hr', y !== 'off');
})();

// RIMA_IP: hörülmüş ip çəkir. l = [{ yol: [[x, y, z]], r, reng: [r, g, b], oran }], fon kəsişmə boşluğunun rəngidir
window.RIMA_IP = (() => {
  function bol(P, d) { const L = [P[0]]; let q = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let s = d - q; while (s <= l) { const u = s / l; L.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * u]); s += d; } q = l - (s - d); } return L; }
  function cek(x, l, fon) {
    const h = [], P = l.map((o) => bol(o.yol, o.r * .92)), C = 5; x.lineJoin = 'round';
    l.forEach((o, i) => { const n = Math.floor((P[i].length - 1) * Math.max(0, Math.min(1, o.oran ?? 1))); for (let a = 0; a < n; a += C) { const b = Math.min(n, a + C); h.push([P[i][(a + b) >> 1][2] || 0, i, Math.max(0, a - 1), Math.min(n, b + 1)]); } });
    h.sort((a, b) => a[0] - b[0]);
    for (const [z, i, a, b] of h) {
      const o = l[i], r = o.r, p = P[i], f = Math.max(.6, Math.min(1.06, 1 + z / 160)), c = (k, q = 0) => 'rgb(' + o.reng.map((v) => Math.min(255, Math.round(v * k * f + q))).join() + ')', yol = () => { x.beginPath(); for (let j = a; j <= b; j++) x.lineTo(p[j][0], p[j][1]); x.stroke(); };
      x.lineCap = 'butt'; x.strokeStyle = fon; x.lineWidth = r * 2 + 5; yol(); x.strokeStyle = c(.5); x.lineWidth = r * 2; yol(); x.strokeStyle = c(.9); x.lineWidth = r * 1.62; yol();
      x.beginPath(); const isiq = []; for (let j = a; j <= b; j++) { const e = p[Math.min(j + 1, p.length - 1)], g = p[Math.max(j - 1, 0)], m = Math.hypot(e[0] - g[0], e[1] - g[1]) || 1, tx = (e[0] - g[0]) / m * r, ty = (e[1] - g[1]) / m * r, X = p[j][0], Y = p[j][1]; x.moveTo(X + ty * .93 - tx * .55, Y - tx * .93 - ty * .55); x.quadraticCurveTo(X - tx * .1, Y - ty * .1, X - ty * .93 + tx * .55, Y + tx * .93 + ty * .55); const s = Math.abs(tx) > Math.abs(ty) ? -Math.sign(tx) : Math.sign(ty); isiq.push([X - ty * .42 * s * -1 * (Math.abs(tx) > Math.abs(ty) ? -1 : -1), Y + tx * .42 * s]); }
      x.strokeStyle = c(.52); x.lineWidth = r * .3; x.stroke(); x.beginPath(); isiq.forEach((q) => x.lineTo(q[0], q[1])); x.strokeStyle = 'rgba(255,253,247,.3)'; x.lineWidth = r * .34; x.stroke();
    }
  }
  // Üç ipin hörüyü, orta xətt boyunca. orta = [[x, y]], dalğa eni en, addım ad
  function horuk(orta, en, ad, N = 3) { return Array.from({ length: N }, (_, i) => i).map((i) => { let u = 0; return orta.map((p, k) => { const a = orta[Math.max(0, k - 1)], b = orta[Math.min(orta.length - 1, k + 1)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; if (k) u += Math.hypot(p[0] - orta[k - 1][0], p[1] - orta[k - 1][1]); const f = (u + i * ad / N) / ad * 6.2832, o = Math.sin(f) * (typeof en === 'function' ? en(p) : en); return [p[0] - (b[1] - a[1]) / m * o, p[1] + (b[0] - a[0]) / m * o, Math.cos(f) * 60]; }); }); }
  return { cek, horuk };
})();

// Footer: hər hub-dan bir ip qalxır, üçü RİMA işarəsində birləşir və hörülüb yuxarı gedir. Siçana yüngül tərpənir
(() => {
  const cv = document.querySelector('.ft-c'); if (!cv) return;
  const x = cv.getContext('2d'), ft = cv.parentNode, RENG = [[255, 101, 0], [112, 92, 230], [241, 154, 176], [199, 239, 30]]; let W = 0, Hn = 0, gor = false, raf = 0, ir = 0, d = 0, hd = 0;
  function kadr() {
    raf = 0; if (!W) return; const can = document.documentElement.classList.contains('hr'), k = cv.width / W, dar = W <= 900, b = cv.getBoundingClientRect();
    ir = can ? Math.min(1, ir + .016) : 1; d += (hd - d) * (can ? .06 : 0); x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, W, Hn);
    const r = dar ? 6.5 : 10, o = ft.querySelector('.ft-m').getBoundingClientRect(), cx = o.left + o.width / 2 - b.left, cy = o.top + o.height / 2 - b.top, e = 1 - (1 - ir) ** 3, s = d * 60;
    const y = [...ft.querySelectorAll('.ft-h > div > i')].map((o, i, l) => { const q = o.getBoundingClientRect(); return q.width ? [q.left + q.width / 2 - b.left, q.top + q.height / 2 - b.top] : [cx + (i - (l.length - 1) / 2) * W * .72 / (l.length - 1), Hn + 20]; });
    const orta = []; for (let n = 0; n <= 40; n++) orta.push([cx + Math.sin(n / 40 * Math.PI) * s, cy - (cy + 30) * n / 40]);
    const h = RIMA_IP.horuk(orta, dar ? 9 : 15, dar ? 84 : 138, y.length);
    const L = y.map((a, i) => { const P = [], q = [a, [a[0] + s * .4, a[1] - (a[1] - cy) * .95], [cx + (a[0] - cx) * .5 + s, cy + 14], [cx + (i - (y.length - 1) / 2) * 32 / (y.length - 1), cy]]; for (let n = 0; n < 50; n++) { const u = n / 50, v = 1 - u; P.push([0, 1].map((j) => v * v * v * q[0][j] + 3 * v * v * u * q[1][j] + 3 * v * u * u * q[2][j] + u * u * u * q[3][j]).concat(0)); } return { yol: [...P, ...h[i]], r, reng: RENG[i], oran: e }; });
    RIMA_IP.cek(x, L, '#151515'); if (gor && can && (ir < 1 || Math.abs(hd - d) > .002)) oyat();
  }
  const oyat = () => { if (!raf) raf = requestAnimationFrame(kadr); };
  new ResizeObserver(() => { W = cv.clientWidth; Hn = cv.clientHeight; const q = Math.min(devicePixelRatio || 1, 1.5); cv.width = Math.round(W * q); cv.height = Math.round(Hn * q); oyat(); }).observe(cv);
  new IntersectionObserver(([e]) => { gor = e.isIntersecting; if (gor) oyat(); }, { threshold: .15 }).observe(cv);
  ft.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { hd = (e.clientX / W - .5) * .9; oyat(); } });
})();

// Menyu. Siçanla üstünə gələndə, klik, toxunuş və klaviatura ilə açılır. Escape bağlayır.
(() => {
  const nv = document.querySelector('.nv'); if (!nv) return;
  const b = [...nv.querySelectorAll('.nv-b')], dar = matchMedia('(max-width: 900px)');
  let aktiv = null, saat, perde;
  function ac(x) {
    clearTimeout(saat); if (x === aktiv) return; aktiv = x;
    b.forEach((k) => { k.classList.toggle('acik', k === x); k.firstElementChild.setAttribute('aria-expanded', String(k === x)); });
    if (x && dar.matches && !perde) { perde = document.createElement('div'); perde.className = 'nv-perde'; perde.addEventListener('click', () => ac(null)); document.body.append(perde); }
    if (!x && perde) { perde.remove(); perde = null; }
    document.documentElement.style.overflow = x && dar.matches ? 'hidden' : '';
  }
  b.forEach((k, i) => {
    const d = k.firstElementChild;
    d.addEventListener('click', (e) => { if (!dar.matches && e.detail && k.dataset.sican === '1' && aktiv === k) { k.dataset.sican = ''; return; } ac(aktiv === k ? null : k); });
    k.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse' || dar.matches) return; clearTimeout(saat); saat = setTimeout(() => { if (aktiv !== k) k.dataset.sican = '1'; ac(k); }, aktiv ? 60 : 110); });
    d.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); ac(k); k.querySelector('.nv-p a').focus(); }
      const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); const h = [...nv.querySelectorAll('.nv-d')].filter((n) => n.offsetParent); h[(i + s + h.length) % h.length].focus(); }
    });
  });
  nv.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !dar.matches) { clearTimeout(saat); saat = setTimeout(() => ac(null), 260); } });
  nv.addEventListener('pointerenter', () => { if (aktiv) clearTimeout(saat); });
  nv.querySelectorAll('.nv-tek').forEach((k) => k.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !dar.matches) { clearTimeout(saat); saat = setTimeout(() => ac(null), 110); } }));
  nv.addEventListener('focusout', (e) => { if (e.relatedTarget && !nv.contains(e.relatedTarget)) ac(null); });
  nv.addEventListener('click', (e) => { if (e.target.closest('a')) ac(null); });
  document.addEventListener('pointerdown', (e) => { if (aktiv && !e.target.closest('.nv-m')) ac(null); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && aktiv) { const d = aktiv.firstElementChild; ac(null); d.focus(); } });
  nv.querySelector('[data-mentor]')?.addEventListener('click', () => { ac(null); document.querySelector('.rm-ac')?.click(); });
  dar.addEventListener('change', () => ac(null));
})();
