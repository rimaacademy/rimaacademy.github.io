// Daxili səhifələr: hub yolu, oxu ipi, ipdən asılan kart, personaj. İp çəkən funksiya nav.js faylındadır
(() => {
  const main = document.querySelector('main[data-hub]'); if (!main) return;
  const hub = main.dataset.hub, IP = window.RIMA_IP, hr = () => document.documentElement.classList.contains('hr'), sixma = (v) => Math.max(0, Math.min(1, v));
  const RENG = { biznes: [[255, 101, 0]], edu: [[119, 103, 224]], partner: [[241, 154, 176]], rima: [[255, 101, 0], [119, 103, 224], [241, 154, 176]] }[hub];
  const ipler = (orta, r, oran) => (RENG.length === 1 ? [{ yol: orta.map((p) => [p[0], p[1], 0]), r, reng: RENG[0], oran }] : IP.horuk(orta, r * .85, r * 9).map((yol, i) => ({ yol, r: r * .62, reng: RENG[i], oran })));
  const hazirla = (cv) => { const W = cv.clientWidth, H = cv.clientHeight, q = Math.min(devicePixelRatio || 1, 1.5); if (cv.width !== Math.round(W * q) || cv.height !== Math.round(H * q)) { cv.width = Math.round(W * q); cv.height = Math.round(H * q); } const x = cv.getContext('2d'); x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H); return [x, W, H]; };

  // 1) Hub yolu. Düyünə toxunanda həmin qrupun səhifələri görünür
  const yl = document.querySelector('.yl');
  if (yl) {
    const cv = yl.querySelector('canvas'), d = [...yl.querySelectorAll('.yl-d button')], k = [...yl.querySelectorAll('.yl-k')], y = d.map(() => 0), v = d.map(() => 0); let ir = 0, gor = false, raf = 0;
    const kadr = () => {
      raf = 0; const [x, W, H] = hazirla(cv), b = cv.getBoundingClientRect(), can = hr(); if (!W) return; ir = can ? Math.min(1, ir + .022) : 1; let isle = ir < 1;
      const n = d.map((e, i) => { if (can) { v[i] = (v[i] - y[i] * .09) * .9; y[i] += v[i]; if (Math.abs(v[i]) + Math.abs(y[i]) > .06) isle = true; else y[i] = v[i] = 0; } else y[i] = 0; e.style.setProperty('--o', y[i].toFixed(2) + 'px'); const q = e.firstElementChild.getBoundingClientRect(); return [q.left + q.width / 2 - b.left, q.top + q.height / 2 - b.top]; });
      const s = [[-30, n[0][1] - 22], ...n, [W + 30, n[n.length - 1][1] - 26]], orta = [];
      for (let i = 0; i < s.length - 1; i++) { const [a, c] = [s[i], s[i + 1]], ad = Math.max(8, Math.round((c[0] - a[0]) / 12)); for (let j = 0; j < ad; j++) { const u = j / ad, e = u * u * (3 - 2 * u); orta.push([a[0] + (c[0] - a[0]) * u, a[1] + (c[1] - a[1]) * e + Math.sin(u * Math.PI) * 13]); } } orta.push(s[s.length - 1]);
      IP.cek(x, ipler(orta, W < 700 ? 7 : 10, 1 - (1 - ir) ** 3), '#151515'); if (gor && isle) oyat();
    }, oyat = () => { if (!raf) raf = requestAnimationFrame(kadr); };
    const sec = (i, fokus) => { d.forEach((e, j) => { e.setAttribute('aria-selected', String(i === j)); e.tabIndex = i === j ? 0 : -1; k[j].hidden = i !== j; }); v[i] += 5; oyat(); if (fokus) d[i].focus(); };
    d.forEach((e, i) => { e.addEventListener('click', () => sec(i)); e.addEventListener('pointerenter', (q) => { if (q.pointerType === 'mouse') { v[i] -= 4; oyat(); } }); e.addEventListener('keydown', (q) => { const a = { ArrowRight: 1, ArrowLeft: -1 }[q.key]; if (a) { q.preventDefault(); sec((i + a + d.length) % d.length, true); } }); });
    new ResizeObserver(oyat).observe(cv); new IntersectionObserver(([e]) => { gor = e.isIntersecting; if (gor) oyat(); }, { threshold: .2 }).observe(cv);
  }

  // 2) Oxu ipi. Geniş ekranda solda şaquli, dar ekranda üfüqi. Düyünlər bölmə başlıqlarıdır
  {
    const oi = document.createElement('div'); oi.className = 'oi'; oi.setAttribute('aria-hidden', 'true'); oi.innerHTML = '<canvas></canvas>'; document.body.append(oi);
    const cv = oi.firstChild, genis = matchMedia('(min-width: 1360px)'); let n = [], hun = 1, raf = 0;
    const bas = [...main.querySelectorAll('h1, h2')].filter((h) => !h.closest('.mq-yaxin, .xs-metn article ~ article'));
    const olc = () => {
      n.forEach((q) => q.a.remove()); n = []; hun = Math.max(1, document.documentElement.scrollHeight - innerHeight); if (!genis.matches) return kadr();
      const H = cv.clientHeight, qayit = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0; let son = -99;
      bas.forEach((h, i) => { const yer = i ? h.getBoundingClientRect().top + scrollY - qayit - 40 : 0, p = 24 + sixma(yer / hun) * (H - 48); if (p - son < 40) return; son = p; const a = document.createElement('button'); a.type = 'button'; a.tabIndex = -1; a.style.top = p + 'px'; const s = document.createElement('span'); s.textContent = h.innerText.replace(/\s+/g, ' ').trim(); a.append(s); a.addEventListener('click', () => scrollTo({ top: yer, behavior: hr() ? 'smooth' : 'auto' })); oi.append(a); n.push({ a, p }); });
      kadr();
    };
    function kadr() {
      raf = 0; if (!cv.clientWidth) return; const [x, W, H] = hazirla(cv), o = sixma(scrollY / hun), orta = [];
      if (genis.matches) { for (let y = -20; y <= H; y += 8) orta.push([W / 2 + Math.sin(y / 46) * 3, y]); const uc = 24 + o * (H - 48); IP.cek(x, ipler(orta, 8, (uc + 20) / (H + 20)), '#151515'); n.forEach((q) => q.a.classList.toggle('on', uc >= q.p - 2)); }
      else { for (let t = -20; t <= W + 20; t += 8) orta.push([t, H / 2]); IP.cek(x, ipler(orta, 4, (o * W + 20) / (W + 40)), '#151515'); }
    }
    const oyat = () => { if (!raf) raf = requestAnimationFrame(kadr); };
    addEventListener('scroll', oyat, { passive: true }); genis.addEventListener('change', olc); let saat; new ResizeObserver(() => { clearTimeout(saat); saat = setTimeout(olc, 120); }).observe(document.body); addEventListener('resize', olc); olc();
  }

  // 3) Hero-dakı kart iki ipdən asılıb. Siçan və sürüşmə onu yırğalayır
  const as = document.querySelector('.as');
  if (as) {
    let a = 0, v = 0, raf = 0, son = scrollY; const kadr = () => { raf = 0; v = (v - a * .012) * .965; a += v; if (!hr() || Math.abs(a) + Math.abs(v) < .01) { a = v = 0; } as.style.rotate = a.toFixed(3) + 'deg'; if (a || v) oyat(); }, oyat = () => { if (!raf) raf = requestAnimationFrame(kadr); }, it = (g) => { if (!hr()) return; v = Math.max(-.3, Math.min(.3, v + g)); oyat(); };
    as.closest('section').addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') it(e.movementX * .0016); });
    addEventListener('scroll', () => { if (scrollY < innerHeight) it((scrollY - son) * .0009); son = scrollY; }, { passive: true }); setTimeout(() => it(.22), 350);
  }

  // 4) Personaj şəkli yalnız yaxınlaşanda yüklənir
  const son = document.querySelector('.xs-son'); if (son) { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { son.classList.add('yaxin'); o.disconnect(); } }, { rootMargin: '500px' }); o.observe(son); }

  // 5) Sənədlərdə oxunan bənd mündəricatda seçilir
  const md = [...document.querySelectorAll('.hb-mundericat a[href^="#"]')];
  if (md.length) { const s = md.map((a) => document.getElementById(a.getAttribute('href').slice(1))), bax = () => { let k = 0; s.forEach((e, i) => { if (e && e.getBoundingClientRect().top < innerHeight * .35) k = i; }); md.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }; let r = 0; addEventListener('scroll', () => { if (!r) r = requestAnimationFrame(() => { r = 0; bax(); }); }, { passive: true }); bax(); }

  // 6) SMM təqvimi: işarəyə toxunanda yalnız həmin növ tarixlər qalır
  const ac = document.querySelector('.mq-acar');
  if (ac) {
    ac.setAttribute('role', 'group'); ac.setAttribute('aria-label', 'Tarixləri növünə görə seç'); const l = [...document.querySelectorAll('.mq-gun li')]; let sec = null;
    const b = [...ac.children].map((s) => { const e = document.createElement('button'); e.type = 'button'; e.className = s.className; e.textContent = s.textContent; e.setAttribute('aria-pressed', 'false'); s.replaceWith(e); return e; });
    b.forEach((e) => e.addEventListener('click', () => { sec = sec === e.textContent ? null : e.textContent; b.forEach((q) => q.setAttribute('aria-pressed', String(q.textContent === sec))); l.forEach((q) => { q.hidden = !!sec && q.lastElementChild.textContent !== sec; }); document.querySelectorAll('.mq-ay').forEach((q) => { q.hidden = !!sec && !q.querySelector('.mq-gun li:not([hidden])'); }); }));
  }
})();
