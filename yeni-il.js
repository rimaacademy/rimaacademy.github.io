// RİMA yeni il. Qar menyunun, başlığın və qapıların üstünə yığılır, siçanla silinir. İplər girlanda çevrilir (ip.js buranı çağırır).
// Vaxt bitəndə özü sönür. Tam silmək üçün bu faylı və səhifələrdəki yeni-il.js sətrini götürmək kifayətdir.
(() => {
  const ILK = Date.parse('2026-12-20T00:00:00+04:00'), YENI = Date.parse('2027-01-01T00:00:00+04:00'), SON = Date.parse('2027-01-11T00:00:00+04:00');
  if (Date.now() < ILK || Date.now() >= SON) return;
  const D = document, kok = D.documentElement, ip = D.querySelector('.ip'), nv = D.querySelector('.nv'), h1 = D.querySelector('main h1, h1');
  const dar = matchMedia('(max-width: 900px)');
  const canli = () => kok.classList.contains('hr');   // saytın ümumi qaydası (nav.js), ziyarətçi düymə ilə dayandırır
  const REN = ['#ff6500', '#8f80ee', '#f19ab0', '#c7ef1e'], AG = '#fffdf7', T = Math.PI * 2, A = 3;   // A qar sütununun eni
  const yad = (k, v) => { try { return v === undefined ? sessionStorage.getItem(k) : sessionStorage.setItem(k, v); } catch { return null; } };

  // ---------- görünüş ----------
  const papaq = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 44'%3E%3Cpath d='M9 33C12 14 26 3 40 7c8 2 12 9 13 17-5-5-9-6-12-4 4 4 6 8 7 13z' fill='%23ff6500'/%3E%3Cpath d='M41 20c-3-3-7-5-11-5 5 3 9 9 10 18h8c-1-5-3-9-7-13z' fill='%23c94d00'/%3E%3Crect x='4' y='30' width='49' height='12' rx='6' fill='%23fffdf7'/%3E%3Ccircle cx='53' cy='26' r='6' fill='%23fffdf7'/%3E%3C/svg%3E\")";
  const st = D.createElement('style');
  st.textContent = `.qs-c{position:absolute;left:0;top:0;width:100%;z-index:30;pointer-events:none}.qs-i{position:absolute;z-index:-1;left:0;top:0;width:100%;height:100%;pointer-events:none}.qs-m{position:absolute;left:0;top:-16px;width:100%;height:46px;pointer-events:none}
.rm-az::before{content:"";position:absolute;z-index:1;left:50%;bottom:36px;width:42px;height:31px;margin-left:-23px;rotate:-7deg;background:${papaq} center/contain no-repeat;pointer-events:none}
.ip-bas .qs-s{max-width:none;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 22px;margin-top:14px}.qs-s b{font-weight:800;font-variant-numeric:tabular-nums}.qs-s a{pointer-events:auto;min-height:32px;display:inline-flex;align-items:center;font-weight:700;text-decoration:underline;text-decoration-color:#c7ef1e;text-decoration-thickness:2px;text-underline-offset:6px}.qs-s a:hover{text-decoration-thickness:4px}
@media (max-width:900px){.qs-m{height:40px}.ip-bas .qs-s{flex-direction:column;gap:0;margin-top:10px;font-size:15px;white-space:nowrap}.ip .ip-bas{padding-bottom:20px}}@media print{.qs-c,.qs-i,.qs-m{display:none}}`;
  D.head.append(st);

  // ---------- geri sayım və hədiyyə, yalnız ana səhifədə ----------
  let bitdi = Date.now() >= YENI;
  if (ip) {
    const s = D.createElement('p'), v = D.createElement('span'), a = D.createElement('a');
    s.className = 'qs-s'; a.href = 'smm-teqvimi'; a.textContent = 'Hədiyyən: SMM təqvimi 2027';
    a.addEventListener('click', () => (window.dataLayer = window.dataLayer || []).push({ event: 'yeni_il_hediyye' }));
    s.append(v, a); ip.querySelector('.ip-bas').append(s);
    const iki = (n) => String(n).padStart(2, '0');
    const say = () => {
      const q = Math.ceil((YENI - Date.now()) / 1000);
      if (q <= 0) { v.innerHTML = '<b>Yeni ilin mübarək!</b>'; if (!bitdi) { bitdi = true; bayram(); } return; }
      const g = Math.floor(q / 86400); v.innerHTML = `Yeni ilə <b>${g ? g + ' gün ' : ''}${iki(Math.floor(q / 3600) % 24)}:${iki(Math.floor(q / 60) % 60)}:${iki(q % 60)}</b> qalıb`;
      setTimeout(say, 1000 - Date.now() % 1000 + 5);
    };
    say();
  }
  // Mentorun salamı
  const sal = new MutationObserver(() => { const b = D.querySelector('.rm-t button'); if (b) { b.textContent = 'Yeni ilin mübarək! Sualın var? Mentor buradadır.'; sal.disconnect(); } });
  sal.observe(D.body, { childList: true, subtree: true }); setTimeout(() => sal.disconnect(), 30000);

  // ---------- qar yığını. ust[i] hər A piksel üçün səthin y-i, NaN boşluqdur ----------
  const kuy = (x) => .5 + .22 * Math.sin(x * .031 + 1) + .17 * Math.sin(x * .083 + 4) + .11 * Math.sin(x * .19);
  function yiginlar(x0, ust, qal, sal, bas) {
    const l = []; let a = 0;
    for (let i = 1; i <= ust.length; i++) {
      if (i < ust.length && Math.abs(ust[i] - ust[i - 1]) <= A * 1.15) continue;   // dik yerdə qar qalmır
      const n = i - a; if (n >= 4 && !isNaN(ust[a])) {
        const en = Math.min(1, n * A / 34), P = new Float32Array(n), S = new Float32Array(n), H = new Float32Array(n);
        for (let j = 0; j < n; j++) { const k = Math.min(j, n - 1 - j) * A / Math.min(13, n * A * .4), w = Math.sqrt(Math.min(1, k)); P[j] = qal * en * w * (.55 + .6 * kuy(x0 + (a + j) * A)); S[j] = sal * en * w * Math.max(0, kuy((x0 + (a + j) * A) * 2.3) * 1.5 - .4) + (sal > 7 ? 2 * w : 0); H[j] = P[j] * bas; }
        l.push({ x: x0 + a * A, y: ust.slice(a, i), P, S, H });
      }
      a = i;
    }
    return l;
  }
  function cekQar(c, l) {   // sütunlarla çəkilir, bəzi videokartlar mürəkkəb canvas yolunu göstərmir
    const A3 = A / 3;
    for (const q of l) {
      const n = q.H.length, alt = (j) => q.y[j] + q.S[j] * (q.P[j] ? Math.min(1, q.H[j] / q.P[j]) : 0), ag = (j) => q.y[j] + (alt(j) - q.y[j]) * .42 - q.H[j] * .32;
      for (const kolge of [1, 0]) {
        c.fillStyle = kolge ? '#b3a8ea' : AG;
        for (let j = 0; j < n - 1; j++) { const u = q.y[j] - q.H[j], u1 = q.y[j + 1] - q.H[j + 1], b = kolge ? alt(j) : ag(j), b1 = kolge ? alt(j + 1) : ag(j + 1); if (b - u < .3 && b1 - u1 < .3) continue; for (let k = 0; k < 3; k++) { const f = (k + .5) / 3, y = u + (u1 - u) * f; c.fillRect(q.x + j * A + k * A3, y, A3 + .5, Math.max(0, b + (b1 - b) * f - y)); } }
      }
    }
  }
  const kovl = (l, dt) => { let ferq = 0; for (const q of l) for (let j = 0; j < q.H.length; j++) { const d = q.P[j] - q.H[j]; q.H[j] += d * Math.min(1, dt * (d > 0 ? .16 : .5)); if (Math.abs(d) > .25) ferq = 1; } return ferq; };
  function sil(l, x, y, r, ver) { for (const q of l) { const a = Math.round((x - q.x) / A); if (a < -r || a > q.H.length + r) continue; const m = Math.max(0, Math.min(q.H.length - 1, a)); if (Math.abs(y - q.y[m]) > 20) continue; for (let j = Math.max(0, a - r); j < Math.min(q.H.length, a + r); j++) { const k = 1 - Math.abs(j - a) / r, o = q.H[j]; q.H[j] *= 1 - .75 * k; if (o - q.H[j] > 1.2 && Math.random() < .3) ver(q.x + j * A, q.y[j] - o / 2); } } }

  // ---------- səthlər ----------
  const cv = D.createElement('canvas'), c = cv.getContext('2d'), mc = D.createElement('canvas'), m = mc.getContext('2d');
  cv.className = 'qs-c'; mc.className = 'qs-m'; cv.setAttribute('aria-hidden', 'true'); mc.setAttribute('aria-hidden', 'true'); D.body.append(cv);
  let W = 0, H = 0, sehne = [], menyu = [], sutun = new Map(), hazir = false, xal = Number(yad('rima-qar')) || 0, reng = AG;
  const olcu = (k, w, h) => { const d = Math.min(devicePixelRatio || 1, 1.5); k.width = Math.round(w * d); k.height = Math.round(h * d); k.getContext('2d').setTransform(d, 0, 0, d, 0, 0); };

  function herfler(bas) {   // başlığın hər hərfinin üst kənarı
    if (!h1) return []; const l = [], B = cv.getBoundingClientRect(), k = D.createElement('canvas'), x = k.getContext('2d', { willReadFrequently: true }), w = D.createTreeWalker(h1, NodeFilter.SHOW_TEXT), r = D.createRange(); let n;
    const setir = new Map();
    while ((n = w.nextNode())) {
      const s = getComputedStyle(n.parentElement), boy = parseFloat(s.fontSize), sr = `${s.fontStyle} ${s.fontWeight} ${boy}px ${s.fontFamily}`;
      for (let i = 0; i < n.length; i++) { if (!n.data[i].trim()) continue; r.setStart(n, i); r.setEnd(n, i + 1); const b = r.getBoundingClientRect(); if (!b.width) continue; const ad = Math.round(b.top) + sr; if (!setir.has(ad)) setir.set(ad, { sr, boy, h: [] }); setir.get(ad).h.push([s.textTransform === 'uppercase' ? n.data[i].toLocaleUpperCase('az') : n.data[i], b.left - B.left, b.top - B.top]); }
    }
    for (const { sr, boy, h } of setir.values()) {
      const x0 = Math.floor(h[0][1]) - 6, en = Math.ceil(h[h.length - 1][1] + boy * 1.2 - x0), hd = Math.ceil(boy * 1.5); k.width = en; k.height = hd; x.font = sr; x.fillStyle = '#000';
      const y0 = h[0][2], M = x.measureText('H'); for (const [q, a, b] of h) x.fillText(q, a - x0, b - y0 + M.fontBoundingBoxAscent);
      const px = x.getImageData(0, 0, en, hd).data, ust = []; for (let a = 0; a < en; a += A) { let y = 0; while (y < hd && px[(y * en + a) * 4 + 3] < 128) y++; ust.push(y < hd ? y0 + y + 1 : NaN); }
      l.push(...yiginlar(x0, ust, Math.max(4, Math.min(12, boy * .085)), Math.max(2, boy * .05), bas));
    }
    return l;
  }
  // qapıların üst kənarı. Hub seçiləndə halqalar sürüşür, üstündəki qar onlarla gedir
  let qapi = [], surus = 0;
  function qapilar(bas) {
    const B = cv.getBoundingClientRect(), qy = ip.querySelector('.ip-q').getBoundingClientRect().top - B.top, ust = Array.from({ length: Math.ceil(W / A) + 1 }, () => qy), hal = (q) => Math.min(...q.y) < qy - 10;
    if (!dar.matches) ip.querySelectorAll('.ip-k > button i').forEach((i) => { const b = i.getBoundingClientRect(), r = 23, cx = b.left + b.width / 2 - B.left; ust.forEach((_, j) => { const d = Math.abs(j * A - cx); if (d < r) ust[j] = qy - Math.sqrt(r * r - d * d); }); });
    const l = yiginlar(0, ust, dar.matches ? 9 : 14, 8, bas), kh = qapi.filter(hal), duz = new Map(); let n = 0;
    qapi.forEach((q) => { if (!hal(q)) q.H.forEach((v, j) => duz.set(Math.round(q.x / A) + j, v)); });
    if (qapi.length) l.forEach((q) => { const k = hal(q) ? kh[n++] : null; q.H.forEach((_, j) => { const v = k ? k.H[Math.min(j, k.H.length - 1)] : duz.get(Math.round(q.x / A) + j); q.H[j] = v === undefined ? q.P[j] * .3 : Math.min(v, q.P[j] * 1.35); }); });
    sehne = sehne.filter((q) => !qapi.includes(q)).concat(l); qapi = l;
  }
  function indeks() { sutun = new Map(); sehne.forEach((q) => q.y.forEach((y, j) => { const s = Math.floor((q.x + j * A) / A); if (!sutun.has(s)) sutun.set(s, []); sutun.get(s).push([y, q, j]); })); }
  function qur() {
    const o = (l) => { let a = 0, b = 0; l.forEach((q) => q.H.forEach((v, j) => { a += v; b += q.P[j]; })); return b ? Math.min(1, a / b) : xal; };
    const bas = canli() ? (hazir ? o(sehne) : xal) : 1, mb = canli() ? (hazir ? o(menyu) : xal) : 1;
    W = kok.clientWidth; H = ip ? ip.offsetHeight : Math.min(innerHeight, D.body.scrollHeight); cv.style.height = H + 'px'; olcu(cv, W, H);
    sehne = herfler(bas).filter((q) => q.y[0] < H);
    if (ip) { qapi = []; qapilar(bas); }
    if (nv) {   // geniş ekranda üst panel, telefonda alt panel
      const ev = dar.matches ? nv.querySelector('.nv-m') : nv; if (ev) { if (mc.parentNode !== ev) ev.append(mc); const w = ev.clientWidth; olcu(mc, w, dar.matches ? 40 : 46); const r = dar.matches ? 0 : 22, ust = []; for (let x = 0; x <= w; x += A) { const e = Math.min(x, w - x); ust.push(16 + (e < r ? r - Math.sqrt(r * r - (r - e) ** 2) : 0)); } menyu = yiginlar(0, ust, dar.matches ? 9 : 12.5, dar.matches ? 4 : 8, mb); }
    }
    indeks();
    let e = h1, f = [21, 21, 21]; while (e) { const v = getComputedStyle(e).backgroundColor.match(/[\d.]+/g); if (v && v[3] !== '0') { f = v; break; } e = e.parentElement; }
    reng = f[0] * .3 + f[1] * .6 + f[2] * .1 > 205 ? '#b3a8ea' : AG;   // açıq fonda ağ qar görünmür
    hazir = true; oyat(); if (!canli()) [400, 2000].forEach((t) => setTimeout(oyat, t));   // tək kadr bəzi brauzerlərdə itir
  }

  // ---------- qar dənələri. İriləri RİMA düyünüdür: altı ilgək, bir xətt ----------
  const den = [], toz = [], ates = []; let kulek = 0, oynayir = 0;
  const DUY = new Path2D(); for (let i = 0; i <= 120; i++) { const t = i / 120 * T, x = .6 * Math.cos(t) + .4 * Math.cos(5 * t), y = .6 * Math.sin(t) - .4 * Math.sin(5 * t); if (i) DUY.lineTo(x, y); else DUY.moveTo(x, y); }
  const duyun = {}; function duyunSek(g) { if (duyun[g]) return duyun[g]; const k = D.createElement('canvas'), x = k.getContext('2d', { willReadFrequently: true }); k.width = k.height = 72; x.translate(36, 36); x.scale(30, 30); x.lineWidth = .17; x.strokeStyle = g; x.stroke(DUY); return (duyun[g] = k); }
  const yeni = (ilk) => { const z = Math.random(), d = Math.random() < .13; return { x: Math.random() * W * 1.1 - W * .05, y: ilk ? -Math.random() * H * .9 : -20, r: d ? 7 + z * 8 : 1.1 + z * 2.6, v: 30 + z * 48, f: Math.random() * T, d, a: Math.random() * T, w: (Math.random() - .5) * 1.4, qon: Math.random() < .55 }; };
  const tozla = (x, y) => { if (toz.length < 160) toz.push({ x, y, vx: (Math.random() - .5) * 90 + kulek * 30, vy: -Math.random() * 70, r: 1 + Math.random() * 2.2, o: 1 }); };
  function bayram() {   // gecə 00:00
    if (!canli()) return; let n = 0; const at = () => { const x = W * (.12 + Math.random() * .76), y = Math.min(H, innerHeight) * (.14 + Math.random() * .34), g = REN[n % 4], g2 = REN[(n + 1) % 4]; for (let i = 0; i < 44; i++) { const a = i / 44 * T, v = (i % 2 ? 250 : 150) * (.85 + Math.random() * .3); ates.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: i % 2 ? g : g2, o: 1, iz: [] }); } oyat(); if (++n < 9) setTimeout(at, 420 + Math.random() * 420); }; at();
  }

  let raf = 0, son = 0, kecen = 0, gor = true, menyuDeyis = true;
  function kadr(now) {
    raf = 0; const can = canli(), dt = Math.min(.05, (now - son) / 1000 || .016); son = now; if (!hazir) return;
    c.clearRect(0, 0, W, H);
    if (now < surus) { qapilar(1); indeks(); }
    if (can) {
      kecen += dt; kulek *= 1 - dt * 1.6; const N = Math.min(150, W / 9) | 0;
      if (!oynayir) { oynayir = 1; for (let i = 0; i < N; i++) den.push(yeni(true)); }
      const artir = ip || kecen < 24; if (artir && den.length < N) den.push(yeni());
      const nb = nv && !dar.matches ? nv.getBoundingClientRect() : null, cb = cv.getBoundingClientRect();
      c.fillStyle = reng;
      for (let i = den.length - 1; i >= 0; i--) {
        const s = den[i], y = s.y; s.f += dt * 1.3; s.a += s.w * dt; s.y += s.v * dt; s.x += (Math.sin(s.f) * 14 + kulek * (20 + s.r * 9)) * dt; let bit = s.y > H + 20;
        if (s.qon && !bit) {
          for (const [ty, q, j] of sutun.get(Math.floor(s.x / A)) || []) if (y < ty - q.H[j] && s.y >= ty - q.H[j]) { for (let k = -3; k <= 3; k++) if (q.H[j + k] !== undefined) q.H[j + k] = Math.min(q.P[j + k] * 1.35, q.H[j + k] + (1 - Math.abs(k) / 4) * Math.min(2, s.r * .5)); bit = true; }
          if (nb && !bit) { const sx = s.x + cb.left, sy = s.y + cb.top; if (sx > nb.left + 20 && sx < nb.right - 20 && sy > nb.top && y + cb.top <= nb.top) { bit = true; menyuDeyis = true; const mx = Math.round((sx - nb.left) / A); for (const q of menyu) for (let k = -4; k <= 4; k++) { const j = mx - Math.round(q.x / A) + k; if (q.H[j] !== undefined) q.H[j] = Math.min(q.P[j] * 1.35, q.H[j] + (1 - Math.abs(k) / 5) * 1.6); } } }
        }
        if (bit) { if (artir) den[i] = yeni(); else den.splice(i, 1); continue; }
        if (s.x < -40) s.x = W + 30; else if (s.x > W + 40) s.x = -30;
        if (s.d) { c.save(); c.globalAlpha = .9; c.translate(s.x, s.y); c.rotate(s.a); c.drawImage(duyunSek(reng), -s.r * 1.2, -s.r * 1.2, s.r * 2.4, s.r * 2.4); c.restore(); }
        else { c.globalAlpha = .45 + s.r * .14; c.beginPath(); c.arc(s.x, s.y, s.r, 0, T); c.fill(); }
      }
      c.globalAlpha = 1;
    }
    const d1 = can && kovl(sehne, dt), d2 = can && kovl(menyu, dt); cekQar(c, sehne);
    if (d2 || menyuDeyis || !can) { m.clearRect(0, 0, 4000, 60); cekQar(m, menyu); menyuDeyis = !!d2; }
    c.fillStyle = reng; for (let i = toz.length - 1; i >= 0; i--) { const t = toz[i]; t.vy += 260 * dt; t.x += t.vx * dt; t.y += t.vy * dt; t.o -= dt * 1.3; if (t.o <= 0) { toz.splice(i, 1); continue; } c.globalAlpha = t.o; c.beginPath(); c.arc(t.x, t.y, t.r, 0, T); c.fill(); }
    c.lineCap = 'round'; c.lineWidth = 3.4; for (let i = ates.length - 1; i >= 0; i--) { const t = ates[i]; t.iz.unshift([t.x, t.y]); if (t.iz.length > 9) t.iz.pop(); t.vx *= 1 - dt * 1.5; t.vy = t.vy * (1 - dt * 1.5) + 110 * dt; t.x += t.vx * dt; t.y += t.vy * dt; t.o -= dt * .62; if (t.o <= 0) { ates.splice(i, 1); continue; } c.globalAlpha = Math.min(1, t.o * 1.6); c.strokeStyle = t.g; c.beginPath(); c.moveTo(t.x, t.y); c.lineTo(...t.iz[t.iz.length - 1]); c.stroke(); }
    c.globalAlpha = 1;
    if (can && !D.hidden && ((gor && (den.length || d1 || toz.length || ates.length)) || d2)) oyat();
    else if (now < surus) oyat();
  }
  function oyat() { if (!raf) raf = requestAnimationFrame(kadr); }

  // ---------- siçan və toxunuş: külək, qarı silmək ----------
  let sx = null;
  function toxun(e) {
    if (!hazir || !canli()) return; if (e.pointerType === 'mouse' && sx !== null) kulek = Math.max(-4, Math.min(4, kulek + (e.clientX - sx) * .006)); sx = e.clientX;
    const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (y < H + 30) sil(sehne, x, y, 9, tozla);
    const n = mc.getBoundingClientRect(); if (Math.abs(e.clientY - n.top - 16) < 24) { sil(menyu, e.clientX - n.left, e.clientY - n.top, 11, (a, o) => tozla(a + n.left - b.left, o + n.top - b.top)); menyuDeyis = true; } oyat();
  }
  addEventListener('pointermove', toxun, { passive: true }); addEventListener('pointerdown', toxun, { passive: true });
  // hub seçiləndə qapının qarı silkələnir
  addEventListener('rima-hub', (e) => { const k = ip?.querySelector(`.ip-k[data-hub="${e.detail}"]`); if (!k || !hazir) return; surus = performance.now() + 900; oyat(); if (!canli()) return; const b = cv.getBoundingClientRect(), r = k.getBoundingClientRect(); for (let x = r.left + 20; x < r.right; x += 40) sil(sehne, x - b.left, r.top - b.top, 9, tozla); oyat(); });

  // ---------- girland: ip.js hər kadrda iplərin yolunu verir ----------
  if (ip) {
    const gc = D.createElement('canvas'), g = gc.getContext('2d'), yol = []; gc.className = 'qs-i'; gc.setAttribute('aria-hidden', 'true'); ip.querySelector('.ip-c').after(gc); let gw = 0, gh = 0, gd = 1;
    const par = REN.map((r) => { const k = D.createElement('canvas'); k.width = k.height = 64; const x = k.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, r); q.addColorStop(.35, r + '66'); q.addColorStop(1, r + '00'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return k; });
    window.RIMA_QIS = {
      ip(i, X, n, w, h) { const P = yol[i] = []; for (let a = 0; a < n; a++) { const q = 1500 / (1500 - X[a][2]); P.push([w / 2 + (X[a][0] - w / 2) * q, h / 2 + (X[a][1] - h / 2) * q, X[a][2]]); } },
      kadr(w, h, rad, bo, t, get, isiq) {
        if (gw !== w || gh !== h) { gw = w; gh = h; gd = Math.min(devicePixelRatio || 1, 1.5); gc.width = Math.round(w * gd); gc.height = Math.round(h * gd); }
        g.setTransform(gd, 0, 0, gd, 0, 0); g.clearRect(0, 0, w, h); const ara = Math.max(30, rad * 5.6), L = [];
        yol.forEach((P, i) => { let u = ara * (.3 + i * .22), s = 0, n = 0; for (let a = 1; a < P.length * bo; a++) { s += Math.hypot(P[a][0] - P[a - 1][0], P[a][1] - P[a - 1][1]); if (s < u) continue; u += ara; n++; const [x, y, z] = P[a]; if (x < -20 || x > w + 20 || y < -20) continue; L.push([x, y + rad * .95, z, i, n]); } });
        for (const [x, y, z, i, n] of L) {
          let ort = false; for (let j = 0; j < yol.length && !ort; j++) { const P = yol[j]; for (let a = 0; a < P.length; a += 2) if (P[a][2] > z + rad && Math.abs(P[a][0] - x) < rad && Math.abs(P[a][1] - y) < rad) { ort = true; break; } } if (ort) continue;   // qabaqdakı ip lampanı örtür
          const k = (n + i) % 4, o = Math.min(1, (get ? .3 + .7 * (.5 + .5 * Math.sin(t * 2.4 - n * 1.7 + i * 1.3)) ** 2 : .75) + isiq[i]), b = rad * .5, r = rad * (1.8 + 1.9 * o);
          g.globalCompositeOperation = 'lighter'; g.globalAlpha = o * .8; g.drawImage(par[k], x - r, y + b - r, r * 2, r * 2); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
          g.fillStyle = '#151515'; g.fillRect(x - b * .5, y - b * .9, b, b); g.fillStyle = REN[k]; g.beginPath(); g.ellipse(x, y + b * .8, b * .85, b * 1.15, 0, 0, T); g.fill(); g.globalAlpha = .25 + o * .75; g.fillStyle = AG; g.beginPath(); g.ellipse(x, y + b * .8, b * .5, b * .75, 0, 0, T); g.fill(); g.globalAlpha = 1;
        }
      }
    };
  }

  // ---------- başlanğıc ----------
  let q; const tez = () => { clearTimeout(q); q = setTimeout(qur, 120); };
  (D.fonts?.ready || Promise.resolve()).then(() => setTimeout(() => {
    qur(); new ResizeObserver(tez).observe(ip || kok); addEventListener('resize', tez); if (h1) new ResizeObserver(tez).observe(h1);
    if (bitdi && Date.now() < YENI + 3 * 864e5 && !yad('rima-bayram')) { yad('rima-bayram', '1'); setTimeout(bayram, 700); }
  }, ip && canli() ? 1150 : 60));
  new IntersectionObserver(([e]) => { gor = e.isIntersecting; if (gor) oyat(); }).observe(cv);
  D.addEventListener('visibilitychange', () => { if (!D.hidden) { son = performance.now(); oyat(); } });
  addEventListener('rima-hereket', () => { if (hazir) { if (!canli()) { den.length = toz.length = ates.length = 0; oynayir = 0; [...sehne, ...menyu].forEach((s) => s.H.set(s.P)); } menyuDeyis = true; oyat(); } });
  addEventListener('pagehide', () => yad('rima-qar', String(Math.min(1, Math.max(xal, kecen / 12)))));
})();
