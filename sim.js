// RİMA «Düyündən simə»: səs, hərəkət düyməsi, kiçik 2D iplərin fonu və 3D ipin yüklənməsi.
// Forma, CRM, audit, giriş və ölçmə bu faylda yoxdur. Onlar script.js, audit.js, id.js və mentor.js-dədir.
(() => {
  const D = document, kok = D.documentElement, S = (q) => D.querySelector(q), H = (q) => [...D.querySelectorAll(q)], baza = new URL('.', D.currentScript.src).href;
  const yad = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  const de = (o) => { (window.dataLayer = window.dataLayer || []).push(o); };

  // ---------- səs. Fayl yoxdur, simin səsi brauzerdə yaranır. Ziyarətçi açana qədər bağlıdır ----------
  let ac = null, aciq = yad('rima-ses') === 'on', buf = [], esas, sg, sf;
  function qur() {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; ac = new A(); esas = ac.createGain(); esas.gain.value = .75; const k = ac.createDynamicsCompressor(); esas.connect(k); k.connect(ac.destination); const sr = ac.sampleRate;
    buf = [146.83, 196, 220, 293.66].map((f) => { const n = sr * 2.4 | 0, b = ac.createBuffer(1, n, sr), d = b.getChannelData(0), p = Math.round(sr / f), l = new Float32Array(p); let y = 0; for (let i = 0; i < p; i++) { y = y * .35 + (Math.random() * 2 - 1) * .65; l[i] = y; } const s = l.slice(), q = Math.round(p * .13); for (let i = 0; i < p; i++) l[i] = s[i] - s[(i + q) % p]; let j = 0; for (let i = 0; i < n; i++) { const o = (j + 1) % p; d[i] = l[j] * .55 * Math.min(1, (n - i) / (sr * .3)); l[j] = (l[j] * .55 + l[o] * .45) * .9975; j = o; } return b; });
    const nb = ac.createBuffer(1, sr * 2, sr), nd = nb.getChannelData(0); let g = 0; for (let i = 0; i < nd.length; i++) { if (i % 260 === 0) g = Math.random() ** 3; nd[i] = (Math.random() * 2 - 1) * (.12 + g); }
    const s = ac.createBufferSource(); s.buffer = nb; s.loop = true; sf = ac.createBiquadFilter(); sf.type = 'bandpass'; sf.Q.value = 1.6; sg = ac.createGain(); sg.gain.value = 0; s.connect(sf); sf.connect(sg); sg.connect(esas); s.start(); return true;
  }
  const hazir = () => aciq && ac && ac.state === 'running';
  const ses = (i, g) => { if (!hazir()) return; const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = buf[i % 4]; v.gain.value = Math.min(1, g); s.connect(v); v.connect(esas); s.start(); };
  const surt = (g, f) => { if (!ac) return; sg.gain.setTargetAtTime(hazir() ? Math.min(.45, g) : 0, ac.currentTime, .05); sf.frequency.setTargetAtTime(f, ac.currentTime, .1); };
  const oyan = () => { if (aciq && (ac || qur())) ac.resume(); };
  for (const n of ['pointerdown', 'keydown']) addEventListener(n, oyan, { passive: true });   // brauzer səsə yalnız ilk toxunuşdan sonra icazə verir
  addEventListener('visibilitychange', () => { if (ac) D.hidden ? ac.suspend() : aciq && ac.resume(); });
  const sd = H('[data-ses]'), sdg = () => sd.forEach((b) => { b.setAttribute('aria-pressed', String(aciq)); b.setAttribute('aria-label', aciq ? 'Səsi bağla' : 'Səsi aç'); b.title = aciq ? 'Səsi bağla' : 'Səsi aç'; });
  sd.forEach((b) => b.addEventListener('click', () => { aciq = !aciq; yad('rima-ses', aciq ? 'on' : 'off'); oyan(); sdg(); if (aciq) [0, 1, 2, 3].forEach((i) => setTimeout(() => ses(i, .5), 60 + i * 110)); })); sdg();

  // ---------- hərəkəti dayandır. Seçim bütün səhifələrdə yadda qalır ----------
  const hd = H('[data-hereket]'), hdg = () => { const a = kok.classList.contains('hr'); hd.forEach((b) => { b.setAttribute('aria-pressed', String(!a)); b.textContent = a ? 'Hərəkəti dayandır' : 'Hərəkəti aç'; }); };
  if (yad('rima-motion') === null && matchMedia('(prefers-reduced-motion: reduce)').matches) kok.classList.remove('hr');
  hd.forEach((b) => b.addEventListener('click', () => { const a = !kok.classList.contains('hr'); kok.classList.toggle('hr', a); yad('rima-motion', a ? 'on' : 'off'); dispatchEvent(new Event('rima-hereket')); hdg(); })); hdg();

  // ---------- nav.js və sehife.js-in 2D ipləri açıq fonda çəkilsin ----------
  if (window.RIMA_IP) { const c = window.RIMA_IP.cek; window.RIMA_IP.cek = (x, l, f) => c(x, l, f === '#151515' && !x.canvas.closest('.ft, .sm-tund') ? '#f3f0e7' : f); }

  // ---------- hub seçimi ölçməsi (əvvəlki hadisə adı ilə) ----------
  H('.sm-sim').forEach((a) => a.addEventListener('click', () => de({ event: 'hub_select', hub: a.dataset.hub })));

  // ---------- akademiya səhifəsindəki sual ----------
  const ks = S('.sm-sual'); if (ks) { const c = ks.querySelector('.ed-c'), v = [...ks.querySelectorAll('.ed-v button')]; v.forEach((b) => b.addEventListener('click', () => { const d = b.dataset.d === '1'; b.classList.add(d ? 'duz' : 'sehv'); c.textContent = b.dataset.c; if (d) v.forEach((o) => { if (o !== b) o.disabled = true; }); ses(d ? 3 : 0, .5); de({ event: 'edu_sual', duz: d }); })); }

  // ---------- 3D ip səhifə açılandan sonra yüklənir ----------
  window.RIMA_SIM = { ses, surt, sehife: location.pathname.split('/').pop().replace(/\.html$/, '') };
  if (S('.sm-giris') || S('main[data-hub] > .xs-hero, main[data-hub] > .bas')) { const s = D.createElement('script'); s.src = baza + 'sim3d.js?v=1'; s.async = true; s.onerror = () => kok.classList.add('sm-2d'); D.body.append(s); }
})();
