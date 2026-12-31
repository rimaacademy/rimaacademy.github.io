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
  const sd = H('[data-ses]'), sdg = () => sd.forEach((b) => { b.setAttribute('aria-pressed', String(aciq)); b.setAttribute('aria-label', aciq ? 'Səsi bağla' : 'Səsi aç'); b.title = aciq ? 'Səsi bağla' : 'Səsi aç'; if (b.classList.contains('ft-hb')) b.textContent = b.title; });
  sd.forEach((b) => b.addEventListener('click', () => { aciq = !aciq; yad('rima-ses', aciq ? 'on' : 'off'); oyan(); sdg(); if (aciq) [0, 1, 2, 3].forEach((i) => setTimeout(() => ses(i, .5), 60 + i * 110)); })); sdg();

  // ---------- hərəkəti dayandır. Seçim bütün səhifələrdə yadda qalır ----------
  const hd = H('[data-hereket]'), hdg = () => { const a = kok.classList.contains('hr'); hd.forEach((b) => { b.setAttribute('aria-pressed', String(!a)); b.textContent = a ? 'Hərəkəti dayandır' : 'Hərəkəti aç'; }); };
  hd.forEach((b) => b.addEventListener('click', () => { const a = !kok.classList.contains('hr'); kok.classList.toggle('hr', a); yad('rima-motion', a ? 'on' : 'off'); dispatchEvent(new Event('rima-hereket')); hdg(); })); hdg();

  // ---------- nav.js və sehife.js-in 2D ipləri açıq fonda çəkilsin ----------
  if (window.RIMA_IP) { const c = window.RIMA_IP.cek; window.RIMA_IP.cek = (x, l, f) => c(x, l, f === '#151515' && !x.canvas.closest('.ft') ? '#f3f0e7' : f); }

  // ---------- menyu: olduğun hub, personaj, axtarış ----------
  const nv = S('.nv');
  if (nv) {
    const hub = S('main[data-hub]')?.dataset.hub, RG = { biznes: ['#ff6500', '#151515', 'Biznes'], edu: ['#5845c7', '#fffdf7', 'Edu'], partner: ['#f19ab0', '#151515', 'Partner'], gaming: ['#c7ef1e', '#151515', 'Gaming'], rima: ['#151515', '#fffdf7', 'RİMA'] };
    H('.nv-m > ul > li').forEach((li, i) => { if (li.dataset.hub ? li.dataset.hub === hub : /\/qiymetler(\.html)?$/.test(location.pathname) && li.querySelector('a.nv-d')) li.classList.add('nv-burada'); const p = li.querySelector('.nv-sol'); if (p) { const k = li.querySelector('.nv-i').cloneNode(true); k.setAttribute('class', 'nv-xer'); k.setAttribute('viewBox', '3 2 18 20'); k.querySelector('path').setAttribute('pathLength', '1'); k.insertAdjacentHTML('afterbegin', '<path class="nv-tor" d="M12 3.8V20.2M19.1 7.9L4.9 16.1M19.1 16.1L4.9 7.9M12 3.8L19.1 7.9V16.1L12 20.2L4.9 16.1V7.9Z"/>'); p.append(k); } li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && li.dataset.hub) ses(i, .22); }); });
    const ac = S('.nv-ax');
    if (ac && window.HTMLDialogElement) {
      // siyahı menyu və footer linklərindən yığılır, yeni səhifə ora düşəndə axtarışda da çıxır
      const sade = (s) => s.toLocaleLowerCase('az').replace(/[əıöüğşç]/g, (h) => ({ ə: 'e', ı: 'i', ö: 'o', ü: 'u', ğ: 'g', ş: 's', ç: 'c' })[h]).replace(/i\u0307/g, 'i');
      const ELAVE = { 'marketinq-strategiyasi': 'plan diaqnoz audit biznes', 'marketinq-agentliyi': 'agentlik firma sirket kimdir', 'smm-xidmeti': 'instagram facebook tiktok sosial sebeke post kontent reels', 'smm-qiymetleri': 'smm neceye pul instagram qiymet', 'instagram-reklam': 'meta facebook target reklam musteri', 'google-reklam': 'ads adwords axtaris reklam musteri', 'reklam-kalkulyatoru': 'roas budce hesabla pul', 'ga4-qurulmasi': 'analitika analytics olcme statistika tag manager', 'crm-sistemi': 'musteri bazasi satis muraciet', 'ai-avtomatlasdirma': 'suni intellekt bot chatbot n8n avtomat', paketler: '360 growth paket qiymet', 'akademiya-proqramlari': 'kurs tehsil oyrenmek ders sertifikat telim', 'marketinq-kursu': 'kurs tehsil oyrenmek ders sertifikat telim', 'marketinq-nedir': 'oyrenmek 4p', 'smm-teqvimi': 'bayram gunler 2027 pulsuz', platforma: 'reklam yeri bilbord influenser partnyor', qiymetler: 'qiymet pul neceye tarif', vakansiyalar: 'is karyera cv isci', suallar: 'faq sual komek', senedler: 'muqavile forma yukle', 'brend-merkezi': 'loqo reng brend', 'odenis-ve-qaytarma': 'pul geri qaytarma odenis', 'edu.rima.az': 'kurs onlayn ders oyrenmek pulsuz', 'reklam-yerlesdir': 'bilbord radio tv reklam yeri', influencers: 'bloger influenser reklam', gaming: 'oyun turnir cs komanda kubok', 'daxil-ol': 'giris hesab kabinet login' };
      const l = [], var_ = new Set(), elave = (a, h, ad, izah) => { const u = a.getAttribute('href'); if (!u || u.startsWith('#') || var_.has(a.href) || !ad) return; var_.add(a.href); const k = Object.keys(ELAVE).filter((k) => a.href.replace(/\.html/, '').replace(/\/$/, '').endsWith(k)).map((k) => ELAVE[k]).join(' '); l.push({ u, yeni: a.target === '_blank', ad, izah, h: RG[h] ? h : 'rima', m: sade(ad), acar: k.split(' '), hami: sade(ad + ' ' + izah + ' ' + (RG[h]?.[2] || '')) + ' ' + k }); };
      H('.nv-b').forEach((b) => b.querySelectorAll('.nv-sag a').forEach((a) => elave(a, b.dataset.hub, a.querySelector('strong')?.textContent, a.querySelector('small')?.textContent || '')));
      H('.nv-tek a, .nv-gir').forEach((a) => elave(a, 'rima', a.classList.contains('nv-gir') ? 'Daxil ol' : 'Qiymətlər', a.classList.contains('nv-gir') ? 'Kabinet və hesab' : 'Bütün xidmətlərin qiymət cədvəli')); H('.ft-h [data-hub] li a').forEach((a) => elave(a, a.closest('[data-hub]').dataset.hub, a.textContent.trim(), '')); H('.ft nav[aria-label="RİMA haqqında"] li a, .ft-n li a').forEach((a) => elave(a, 'rima', a.textContent.trim(), ''));
      const d = D.createElement('dialog'); d.className = 'ax'; d.setAttribute('aria-label', 'Saytda axtar'); d.innerHTML = '<div class="ax-u"><label for="ax-i">Nə lazımdır?</label><div class="ax-s"><input id="ax-i" type="search" autocomplete="off" spellcheck="false" enterkeyhint="go" role="combobox" aria-expanded="true" aria-controls="ax-l" placeholder="reklam, kurs..." /><button class="ax-x" type="button" aria-label="Bağla">×</button></div><div class="ax-t"><button type="button">müştəri</button><button type="button">instagram</button><button type="button">kurs</button><button type="button">qiymət</button><button type="button">influenser</button><button type="button">turnir</button></div></div><ul id="ax-l" role="listbox" aria-label="Nəticələr"></ul><p class="ax-q" role="status" hidden>Bunu tapmadım. <a href="https://wa.me/994552338404" target="_blank" rel="noopener">WhatsApp-da soruş</a>, komanda cavab versin.</p>'; D.body.append(d);
      const gi = d.querySelector('input'), ul = d.querySelector('ul'), q = d.querySelector('.ax-q'); let sec = 0;
      const isare = (n, sur) => { const a = [...ul.querySelectorAll('a')]; if (!a.length) { gi.removeAttribute('aria-activedescendant'); return; } sec = (n + a.length) % a.length; a.forEach((e, i) => { e.toggleAttribute('data-sec', i === sec); e.setAttribute('aria-selected', String(i === sec)); }); gi.setAttribute('aria-activedescendant', a[sec].id); if (sur) a[sec].scrollIntoView({ block: 'nearest' }); };
      const ciz = () => { const s = sade(gi.value.trim()).split(/\s+/).filter(Boolean), bal = (o) => s.reduce((t, w) => (t < 0 ? t : o.acar.includes(w) ? t + 10 + (o.m.startsWith(w) ? 4 : 0) : o.m.startsWith(w) ? t + 9 : o.m.includes(' ' + w) ? t + 7 : o.m.includes(w) ? t + 5 : (' ' + o.hami).includes(' ' + w) ? t + 3 : o.hami.includes(w) ? t + 1 : -1), 0); const n = (s.length ? l.map((o) => [bal(o), o]).filter(([b]) => b > 0).sort((a, b) => b[0] - a[0]).map(([, o]) => o) : l).slice(0, s.length ? 9 : 7);
        ul.replaceChildren(...n.map((o, i) => { const li = D.createElement('li'), a = D.createElement('a'), z = D.createElement('i'), m = D.createElement('span'), t = D.createElement('strong'), k = D.createElement('small'), h = D.createElement('em'), r = RG[o.h]; li.setAttribute('role', 'presentation'); a.id = 'ax-' + i; a.setAttribute('role', 'option'); a.tabIndex = -1; a.href = o.u; if (o.yeni) { a.target = '_blank'; a.rel = 'noopener'; } a.style.setProperty('--r', r[0]); a.style.setProperty('--ry', r[1]); t.textContent = o.ad; k.textContent = o.izah; h.textContent = r[2]; m.append(t, k); a.append(z, m, h); li.append(a); return li; })); q.hidden = n.length > 0; ul.hidden = !n.length; ul.scrollTop = 0; isare(0); };
      const acSay = () => { if (d.open) return; gi.value = ''; ciz(); d.showModal(); gi.focus(); };
      ac.addEventListener('click', acSay); gi.addEventListener('input', ciz); d.querySelector('.ax-x').addEventListener('click', () => d.close()); d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('li a')) d.close(); });
      d.querySelectorAll('.ax-t button').forEach((b) => b.addEventListener('click', () => { gi.value = b.textContent; ciz(); gi.focus(); }));
      gi.addEventListener('keydown', (e) => { const n = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (n) { e.preventDefault(); isare(sec + n, true); } else if (e.key === 'Enter') { e.preventDefault(); ul.querySelector('a[data-sec]')?.click(); } });
      addEventListener('keydown', (e) => { if ((e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !e.target.closest?.('input,textarea,select,[contenteditable]'))) { e.preventDefault(); acSay(); } });
    }
  }

  // ---------- hub seçimi ölçməsi (əvvəlki hadisə adı ilə) ----------
  H('.sm-sim').forEach((a) => a.addEventListener('click', () => de({ event: 'hub_select', hub: a.dataset.hub })));

  // ---------- akademiya səhifəsindəki sual ----------
  const ks = S('.sm-sual'); if (ks) { const c = ks.querySelector('.ed-c'), v = [...ks.querySelectorAll('.ed-v button')]; v.forEach((b) => b.addEventListener('click', () => { const d = b.dataset.d === '1'; b.classList.add(d ? 'duz' : 'sehv'); c.textContent = b.dataset.c; if (d) v.forEach((o) => { if (o !== b) o.disabled = true; }); ses(d ? 3 : 0, .5); de({ event: 'edu_sual', duz: d }); })); }

  // ---------- 3D ip səhifə açılandan sonra yüklənir ----------
  window.RIMA_SIM = { ses, surt, sehife: location.pathname.split('/').pop().replace(/\.html$/, '') };
  if (S('.sm-giris') || S('main[data-hub] > .xs-hero, main[data-hub] > .bas')) { const s = D.createElement('script'); s.src = baza + 'sim3d.js?v=2'; s.async = true; s.onerror = () => kok.classList.add('sm-2d'); D.body.append(s); }
})();
