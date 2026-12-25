// RİMA vakansiyalar. Elanlar RİMA panelindən gəlir (Supabase, vak_siyahi). Açar açıqdır, yalnız açıq elanları oxuyur və müraciət göndərir.
(() => {
  const SB = 'https://awmbxktektjeaqlmfhzh.supabase.co', KEY = 'sb_publishable_o7Jwp5awZztFXMF0EbkH4A_c7yzgxEM', SINAQ = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname) && !window.__vakSebeke;
  const S = (q, k = document) => k.querySelector(q), H = (q, k = document) => [...k.querySelectorAll(q)], IP = window.RIMA_IP, hr = () => document.documentElement.classList.contains('hr');
  const de = (o) => { window.dataLayer = window.dataLayer || []; dataLayer.push(o); }, dar = () => innerWidth <= 900, RENG = [[255, 101, 0], [119, 103, 224], [241, 154, 176]];
  const el = (t, m, c) => { const e = document.createElement(t); if (m) e.textContent = m; if (c) e.className = c; return e; };
  const AY = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'], bugun = () => new Date(Date.now() + 4 * 36e5).toISOString().slice(0, 10);
  const NOV = { tam: 'Tam ştat', yarim: 'Yarım ştat', layihe: 'Layihə işi', tecrube: 'Təcrübə proqramı' }, REJIM = { ofis: 'ofisdə', hibrid: 'hibrid', uzaqdan: 'uzaqdan' };
  const gun = (d) => { const [y, a, g] = d.split('-').map(Number); return `${g} ${AY[a - 1]}${String(y) === bugun().slice(0, 4) ? '' : ' ' + y}`; }, qalib = (d) => Math.round((Date.parse(d) - Date.parse(bugun())) / 864e5);
  const sonGun = (d) => { const n = qalib(d); return n <= 0 ? 'Bu gün son gündür' : n <= 7 ? `${n} gün qalıb` : `Son gün ${gun(d)}`; };
  const min = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' '), maas = (v) => v.maas_max && v.maas_max !== v.maas_min ? `${min(v.maas_min)}–${min(v.maas_max)} AZN` : v.maas_max ? `${min(v.maas_min)} AZN` : v.maas_min ? `${min(v.maas_min)} AZN-dən` : 'Söhbətdə razılaşdırılır';
  const yer = (v) => (v.rejim === 'uzaqdan' ? 'Uzaqdan' : `${v.seher}, ${REJIM[v.rejim]}`);
  const rpc = async (f, a) => { const r = await fetch(`${SB}/rest/v1/rpc/${f}`, { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify(a || {}) }); if (!r.ok) throw new Error('Server ' + r.status); return r.json(); };

  // Səhifənin iki halı var, siyahı və bir elan. Artıq hissə sehife.js işləməzdən əvvəl çıxarılır
  const is = new URLSearchParams(location.search).get('is'); H(`[data-g="${is ? 'siyahi' : 'elan'}"]`).forEach((x) => x.remove());

  // Səhnə. ciz(ctx, en, hün, dt) hərəkət davam edirsə, true qaytarır
  function sehne(cv, ciz) {
    const x = cv.getContext('2d'); let W = 0, Hn = 0, gor = false, raf = 0, son = 0;
    const kadr = (t) => { raf = 0; const dt = Math.min(.033, (t - son) / 1000) || .016; son = t; if (!W) return; const d = cv.width / W; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, Hn); if (ciz(x, W, Hn, dt) && gor && hr()) oyat(); };
    const oyat = () => { if (!raf && gor) raf = requestAnimationFrame(kadr); };
    new ResizeObserver(() => { W = cv.clientWidth; Hn = cv.clientHeight; const d = Math.min(devicePixelRatio || 1, Hn > 1600 ? 1 : 1.5); cv.width = Math.round(W * d); cv.height = Math.round(Hn * d); oyat(); }).observe(cv);
    new IntersectionObserver(([e]) => { gor = e.isIntersecting; oyat(); }, { rootMargin: '80px' }).observe(cv); return oyat;
  }
  const bez = (a, b, c, d, n, L) => { for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; L.push([0, 1].map((k) => v * v * v * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u * u * u * d[k])); } };
  const yay = (s, h, dt, k = 90, r = 9) => { if (!hr()) { s.x = h; s.v = 0; return false; } s.v += ((h - s.x) * k - s.v * r) * dt; s.x += s.v * dt; return Math.abs(h - s.x) + Math.abs(s.v) > .01; };
  const orta = (e, b) => { const o = e.getBoundingClientRect(); return [o.left + o.width / 2 - b.left, o.top + o.height / 2 - b.top]; };
  const horuk = (L, en, ad, r, oran) => IP.horuk(L, en, ad).map((yol, i) => ({ yol, r, reng: RENG[i], oran }));

  // ---------- Sahə ipi. Altı düyündən keçir, ucu açıqdır və siçana doğru uzanır ----------
  let sec = null; const form = S('#vk-form'), saheSec = form.elements.sahe, dg = H('.vk-d button');
  if (dg.length) {
    const sh = S('.vk-sehne'), cv = S('canvas', sh), sen = S('.vk-sen'), ne = S('.vk-ne'), bos = ne.textContent, w = dg.map(() => ({ x: 0, v: 0 })), ux = { x: 0, v: 0 }, uy = { x: 0, v: 0 }; let hx = 0, hy = 0, vaxt = 0;
    const oyat = sehne(cv, (x, W, Hn, dt) => {
      const b = cv.getBoundingClientRect(), m = dar(), n = dg.map((d) => orta(S('i', d), b)), R = m ? 32 : 40, L = []; let can = false; vaxt += dt;
      w.forEach((s, i) => { if (yay(s, dg[i].dataset.sahe === sec ? 1 : 0, dt)) can = true; });
      yay(ux, hx + Math.sin(vaxt * 1.1) * (m ? 10 : 22), dt, 34, 5); yay(uy, hy + Math.cos(vaxt * .8) * (m ? 6 : 14), dt, 34, 5);
      const oz = [sen.offsetLeft + sen.parentNode.offsetLeft + sen.offsetWidth / 2, sen.offsetTop + sen.offsetHeight / 2 + 60], E = [oz[0] + ux.x, oz[1] + uy.x];
      sen.style.transform = `translate(${ux.x.toFixed(1)}px,${uy.x.toFixed(1)}px) rotate(${(ux.v * .04).toFixed(2)}deg)`;
      if (m) bez([-30, n[0][1] - 30], [n[0][0] * .3, n[0][1] - 40], [n[0][0] * .6, n[0][1]], n[0], 14, L); else bez([-40, n[0][1] + 60], [n[0][0] * .4, n[0][1] + 60], [n[0][0] * .6, n[0][1]], n[0], 20, L);
      n.forEach((q, i) => {
        const r = R * Math.max(0, w[i].x); if (r > 2) for (let a = 0; a <= 60; a++) { const f = -Math.PI / 2 + a / 60 * Math.PI * 4; L.push([q[0] + Math.cos(f) * r, q[1] + r + Math.sin(f) * r - r * (1 - Math.abs(Math.sin(a / 60 * Math.PI)) * 1)]); }
        const s = n[i + 1] || E, dy = s[1] - q[1], dx = s[0] - q[0]; if (m && Math.abs(dx) < 40) { const y = q[0] > W / 2 ? 1 : -1; const u = Math.min(112, ((y > 0 ? W - q[0] : q[0]) - 12) / .75); bez(q, [q[0] + y * u, q[1] + 6], [s[0] + y * u, s[1] - 6], s, 20, L); } else if (m && i === 5) { const u = Math.min(150, (W - q[0] - 10) / .62); bez(q, [q[0] + u, q[1] + 6], [q[0] + u, s[1] + 14], s, 26, L); } else bez(q, [q[0] + dx * .45, q[1] + (m ? 26 : 0)], [s[0] - dx * .45, s[1] + (m ? 26 : 0)], s, 22, L);
      });
      IP.cek(x, horuk(L, m ? 6.5 : 10, m ? 62 : 92, m ? 4.6 : 7), '#151515'); return true;
    });
    sh.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const o = S('.vk-d').getBoundingClientRect(), dx = e.clientX - o.left - sen.offsetLeft - 46, dy = e.clientY - o.top - sen.offsetTop - 46, u = Math.hypot(dx, dy) || 1, k = Math.min(u, 130) / u; hx = dx * k; hy = dy * k; });
    sh.addEventListener('pointerleave', () => { hx = hy = 0; });
    let sy = scrollY; addEventListener('scroll', () => { uy.v += (sy - scrollY) * .9; sy = scrollY; }, { passive: true });
    dg.forEach((d) => d.addEventListener('click', () => { sec = sec === d.dataset.sahe ? null : d.dataset.sahe; dg.forEach((o) => o.setAttribute('aria-pressed', String(o.dataset.sahe === sec))); ne.textContent = sec ? d.dataset.ne : bos; if (sec) { saheSec.value = sec; saheSec.dispatchEvent(new Event('change', { bubbles: true })); de({ event: 'vakansiya_sahe', sahe: sec }); } suz(); oyat(); }));
  }

  // ---------- Asılan elanlar ----------
  let E = null; const asma = S('.vk-asma'), say = S('.vk-say'), ul = asma && S('ul', asma), bosluq = asma && S('.vk-bos', asma), kart = []; let asOyat = () => {}, ilgek = { x: 0, v: 0 }, ilgekH = 0;
  function suz() {
    if (!E || !asma) return; const deyis = () => { let n = 0; kart.forEach((k) => { k.li.hidden = !!sec && k.sahe !== sec; if (!k.li.hidden) n++; }); bosluq.hidden = E.length > 0; const ad = sec && S(`.vk-d [data-sahe="${sec}"] span`).textContent; say.textContent = !E.length ? 'Yeni elan açılanda burada görünəcək.' : n ? `${n} vakansiya${ad ? `, ${ad}` : ''}` : `${ad} sahəsində indi açıq yer yoxdur. Aşağıda CV-ni buraxa bilərsən.`; };
    if (document.startViewTransition && hr() && kart.length) document.startViewTransition(deyis).finished.then(asOyat, () => {}); else deyis(); asOyat();
  }
  if (asma) {
    asOyat = sehne(S('canvas', asma), (x, W, Hn, dt) => {
      const b = S('canvas', asma).getBoundingClientRect(), fon = '#f3f0e7', m = W < 700, g = kart.filter((k) => !k.li.hidden); let can = false;
      if (!bosluq.hidden) { // boş ilgək, düyməyə yaxınlaşanda bağlanır
        can = yay(ilgek, ilgekH, dt, 40, 9); const c = orta(bosluq, b), R = m ? Math.min(165, W / 2 - 24) : 226, L = [], ac = .5 * (1 - ilgek.x); bez([-40, 60], [W * .2, 40], [c[0] - R * 1.5, c[1] - R * 1.12], [c[0] - R * ac, c[1] - R * (1 - ac * .16)], 26, L);
        for (let a = 0; a <= 90; a++) { const f = -Math.PI / 2 - ac + a / 90 * -(Math.PI * 2 - ac * 2), q = 1 + Math.sin(f * 3) * .02; L.push([c[0] + Math.cos(f) * R * q, c[1] + Math.sin(f) * R * q]); }
        const s = L[L.length - 1]; bez(s, [c[0] + R * 1.4, c[1] - R * 1.15], [W * .82, 30], [W + 40, 70], 26, L); IP.cek(x, horuk(L, m ? 7 : 11, m ? 66 : 104, m ? 5 : 8), fon); return can;
      }
      if (!g.length) return false; const sira = {}; g.forEach((k) => { (sira[k.li.offsetTop] ||= []).push(k); });
      for (const l of Object.values(sira)) {
        const y0 = l[0].li.getBoundingClientRect().top - b.top + 26, xs = l.map((k) => { const o = k.li.getBoundingClientRect(); return o.left + o.width / 2 - b.left; }), Y = (X) => y0 + Math.sin(X / W * Math.PI) * 14 + xs.reduce((q, c) => q + 11 * Math.exp(-(((X - c) / 70) ** 2)), 0), L = [];
        for (let X = -30; X <= W + 30; X += 9) L.push([X, Y(X)]);
        const ip = l.map((k, i) => {
          if (hr()) { k.v += (-k.a * 17 - k.v * 1.15) * dt; k.a += k.v * dt; if (Math.abs(k.a) + Math.abs(k.v) > .003) can = true; else k.a = k.v = 0; } else k.a = k.v = 0;
          const uz = k.l - 26 - (Y(xs[i]) - y0) + 27, p = [xs[i], Y(xs[i])]; k.b.style.transformOrigin = `50% ${-(uz - 27)}px`; k.b.style.transform = `rotate(${k.a.toFixed(4)}rad)`; const s = [p[0] - Math.sin(k.a) * uz, p[1] + Math.cos(k.a) * uz];
          return { yol: [p, [(p[0] + s[0]) / 2 + k.v * 7, (p[1] + s[1]) / 2], s].map((q) => [...q, -40]), r: 3.4, reng: [48, 46, 44] };
        });
        IP.cek(x, [...ip, ...horuk(L, m ? 6 : 9, m ? 60 : 92, m ? 4.4 : 6.6)], fon);
      }
      return can;
    });
    asma.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const o = e.target.closest('li'); kart.forEach((k) => { if (k.li === o) k.v -= Math.max(-30, Math.min(30, e.movementX)) * .0035; }); asOyat(); });
    let sy = scrollY; addEventListener('scroll', () => { const d = Math.max(-40, Math.min(40, scrollY - sy)); sy = scrollY; kart.forEach((k, i) => { k.v += d * .0011 * (i % 2 ? 1 : -1); }); asOyat(); }, { passive: true });
    const dy = S('.eco-btn', bosluq); for (const [n, h] of [['pointerenter', 1], ['focus', 1], ['pointerleave', 0], ['blur', 0]]) dy.addEventListener(n, () => { ilgekH = h; asOyat(); });
  }
  function siyahi() {
    ul.replaceChildren(); kart.length = 0;
    E.forEach((v, i) => {
      const li = el('li'), a = el('a', '', 'vk-b'), l = [118, 92, 136, 104, 126][i % 5]; li.style.setProperty('--l', l + 'px'); a.dataset.sahe = v.sahe; a.href = '?is=' + encodeURIComponent(v.slug);
      a.append(el('span', v.sirket), el('h3', v.basliq), el('p', `${NOV[v.mesgulluq]}. ${yer(v)}. ${v.maas_min ? maas(v) : 'Maaş söhbətdə razılaşdırılır'}`), el('p', sonGun(v.son_tarix))); li.append(a); ul.append(li);
      a.addEventListener('click', () => { S('h3', a).style.viewTransitionName = 'vk-ad'; }); kart.push({ li, b: a, l, sahe: v.sahe, a: 0, v: (i % 2 ? -1 : 1) * 1.1 });
    });
    dg.forEach((d) => { const n = E.filter((v) => v.sahe === d.dataset.sahe).length; S('small', d).textContent = n ? `${n} açıq yer` : ''; }); suz();
  }

  // ---------- Bir elan ----------
  let V = null; const elan = S('.vk-elan');
  const yol = (ad) => { const n = el('nav', '', 'xs-yol'); n.setAttribute('aria-label', 'Səhifə yolu'); const a = el('a', 'RİMA'), b = el('a', 'Vakansiyalar'); a.href = './'; b.href = 'vakansiyalar'; const c = el('span', ad); c.setAttribute('aria-current', 'page'); n.append(a, ' → ', b, ' → ', c); return n; };
  function robot(m) { S('meta[name="robots"]').content = m; }
  function elanYox(xeta) {
    const k = el('div', '', 'content-shell vk-yox'), c = el('div', '', 'xs-cta'), a = el('a', 'Bütün vakansiyalar', 'eco-btn'); a.href = 'vakansiyalar'; c.append(a); if (xeta) { const y = el('button', 'Yenidən yoxla', 'eco-btn ghost'); y.type = 'button'; y.onclick = () => location.reload(); c.append(y); } else { robot('noindex,follow'); const y = el('a', 'CV-ni burax', 'eco-btn ghost'); y.href = '#muraciet'; c.append(y); }
    k.append(yol(xeta ? 'Yüklənmədi' : 'Bağlanıb'), el('h1', xeta ? 'Elan yüklənmədi' : 'Bu vakansiya bağlanıb'), el('p', xeta ? 'İnternet bağlantını yoxla və yenidən cəhd et.' : 'Son tarix keçib və ya yer tutulub. Açıq olanlara bax, ya da CV-ni aşağıda burax.'), c); elan.replaceChildren(k);
    document.title = (xeta ? 'Elan yüklənmədi' : 'Bu vakansiya bağlanıb') + ' | RİMA';
  }
  function elanCiz(v) {
    V = v; const ust = el('div', '', 'content-shell'), f = el('dl', '', 'xs-fakt'); for (const [a, b] of [['Məşğulluq', NOV[v.mesgulluq]], ['İş yeri', yer(v)], ['Maaş', maas(v)], ['Son gün', gun(v.son_tarix)]]) { const d = el('div'); d.append(el('dt', a), el('dd', b)); f.append(d); }
    ust.append(yol(v.basliq), el('p', v.sirket, 'vk-sirket'), el('h1', v.basliq), f);
    const g = el('div', '', 'vk-govde'), ic = el('div', '', 'content-shell'), m = el('div'), y = el('aside', '', 'vk-yan'); y.dataset.sahe = v.sahe;
    v.tesvir.split(/\n+/).filter((s) => s.trim()).forEach((s, i) => m.append(el('p', s.trim(), i ? '' : 'vk-mt')));
    for (const [a, b] of [['Nə edəcəksən', v.vezife], ['Nə gözləyirik', v.teleb], ['Nə təklif olunur', v.teklif]]) { const l = b.split('\n').map((s) => s.replace(/^[\s•·*–-]+/, '').trim()).filter(Boolean); if (l.length) { const u = el('ul'); l.forEach((s) => u.append(el('li', s))); m.append(el('h2', a), u); } }
    const d = el('a', 'Müraciət et', 'eco-btn'), p = el('button', 'Elanı paylaş'); d.href = '#muraciet'; p.type = 'button'; y.append(el('strong', sonGun(v.son_tarix)), el('p', `Müraciət ${gun(v.son_tarix)} gününün sonuna qədər açıqdır.`), d, p);
    p.onclick = async () => { const u = `https://rima.az/vakansiyalar?is=${v.slug}`; try { if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: v.basliq, url: u }); else { await navigator.clipboard.writeText(u); p.textContent = 'Link kopyalandı'; } } catch { /* istifadəçi bağladı */ } };
    ic.append(m, y); g.append(ic); elan.replaceChildren(ust, g);
    // Forma bu elana bağlanır
    saheSec.value = v.sahe; S('[data-sahe-sec]').hidden = true; S('#vk-fb').replaceChildren('Bu yer üçün ', el('em', 'yaz.')); S('#vk-fm').textContent = `${v.basliq}, ${v.sirket}. Hər hissəni dolduranda ip bağlanır.`;
    if (v.sirket !== 'RİMA') { const o = S('[data-oturme]'); o.hidden = false; form.elements.oturme.required = true; S('span', o).textContent = `Bu elan ${v.sirket} şirkətinindir. Məlumatımın və CV-min ona verilməsinə razıyam.`; }
    // Axtarış sistemləri üçün. Yalnız real və açıq elanda
    const ts = `${v.sirket}, ${v.basliq}. ${NOV[v.mesgulluq]}, ${yer(v)}. Son müraciət günü ${gun(v.son_tarix)}.`; document.title = `${v.basliq}, ${v.sirket} | Vakansiya`; for (const q of ['meta[name="description"]', 'meta[property="og:description"]']) S(q).content = ts; S('meta[property="og:title"]').content = document.title; S('meta[property="og:url"]').content = S('link[rel="canonical"]').href;
    const E1 = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), sx = (a, b) => (b.trim() ? `<p><strong>${a}</strong></p><ul>${b.split('\n').filter((s) => s.trim()).map((s) => `<li>${E1(s.trim())}</li>`).join('')}</ul>` : ''), uz = v.rejim === 'uzaqdan';
    const j = { '@context': 'https://schema.org', '@type': 'JobPosting', title: v.basliq, description: v.tesvir.split(/\n+/).filter(Boolean).map((s) => `<p>${E1(s)}</p>`).join('') + sx('Nə edəcəksən', v.vezife) + sx('Nə gözləyirik', v.teleb) + sx('Nə təklif olunur', v.teklif), identifier: { '@type': 'PropertyValue', name: v.sirket, value: v.slug }, datePosted: v.derc.slice(0, 10), validThrough: v.son_tarix + 'T23:59:59+04:00', employmentType: { tam: 'FULL_TIME', yarim: 'PART_TIME', layihe: 'CONTRACTOR', tecrube: 'INTERN' }[v.mesgulluq], hiringOrganization: { '@type': 'Organization', name: v.sirket, ...(v.sirket === 'RİMA' ? { sameAs: 'https://rima.az/', logo: 'https://rima.az/assets/apple-touch-icon.png' } : {}) }, directApply: true, ...(uz ? { jobLocationType: 'TELECOMMUTE', applicantLocationRequirements: { '@type': 'Country', name: 'Azerbaijan' } } : { jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: v.seher, addressCountry: 'AZ' } } }), ...(v.maas_min ? { baseSalary: { '@type': 'MonetaryAmount', currency: 'AZN', value: { '@type': 'QuantitativeValue', ...(v.maas_max ? { minValue: v.maas_min, maxValue: v.maas_max } : { minValue: v.maas_min }), unitText: 'MONTH' } } } : {}) };
    const sc = el('script', JSON.stringify(j)); sc.type = 'application/ld+json'; document.head.append(sc); de({ event: 'vakansiya_bax', vakansiya: v.slug }); addim();
  }

  async function yukle() {
    try { E = await rpc('vak_siyahi'); if (!Array.isArray(E)) throw new Error('siyahı'); } catch (x) { if (elan) elanYox(true); else { const b = el('button', 'Yenidən yoxla'); b.type = 'button'; b.onclick = () => { say.textContent = 'Vakansiyalar yüklənir'; yukle(); }; say.replaceChildren('Vakansiyalar yüklənmədi. ', b); } return; }
    if (elan) { elan.setAttribute('aria-busy', 'false'); const v = E.find((q) => q.slug === is); if (v) elanCiz(v); else elanYox(false); if (location.hash === '#muraciet') S('#muraciet').scrollIntoView(); } else siyahi();
  }

  // ---------- Forma. Doldurulan hissə qədər ip hörülür ----------
  const F = form.elements, cvq = S('.vk-cv'), cvi = F.cv, cvb = S('b', cvq), cvs = S('small', cvq), cvd = S('button', cvq), ms = S('.vk-mesaj'), li = H('.vk-add li'), ilk = [cvb.textContent, cvs.textContent]; let fayl = null;
  const tel = () => F.telefon.value.replace(/\D/g, '').length, bend = () => [!!saheSec.value, F.ad.value.trim().length > 1 && tel() >= 9 && tel() <= 15 && F.email.validity.valid, !!fayl || (/^https:\/\/\S+\.\S+/i.test(F.link.value.trim())) || F.metn.value.trim().length >= 30, F.razi.checked && (!F.oturme.required || F.oturme.checked)];
  const ir = { x: 0, v: 0 }; let hedef = 0;
  const ipOyat = sehne(S('.vk-add canvas'), (x, W, Hn, dt) => {
    const can = yay(ir, hedef, dt, 26, 10), b = S('.vk-add canvas').getBoundingClientRect(), n = li.map((l) => orta(S('i', l), b)), m = dar(), L = [], uz = [0], d = [];
    const son = m ? [W + 40, n[3][1] - 10] : [-40, n[3][1] + 44], s = [m ? [-30, n[0][1] - 24] : [-40, n[0][1] - 40], ...n, son];
    s.slice(1).forEach((q, i) => { const p = s[i], k = m ? [[(p[0] + q[0]) / 2, p[1] + 16], [(p[0] + q[0]) / 2, q[1] + 16]] : !i ? [[q[0] * .4, p[1]], [q[0], p[1]]] : i === 4 ? [[p[0], q[1]], [p[0] * .4, q[1]]] : [[p[0], (p[1] + q[1]) / 2], [q[0], (p[1] + q[1]) / 2]]; bez(p, k[0], k[1], q, 18, L); d.push(L.length - 1); });
    for (let i = 1; i < L.length; i++) uz.push(uz[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]));
    const c = uz[uz.length - 1], v = Math.max(0, Math.min(4, ir.x)), a = Math.floor(v), p = (i) => (i ? uz[d[i - 1]] : uz[d[0]] * .25), t = p(a) + ((a < 4 ? p(a + 1) : c) - p(a)) * (v - a);
    IP.cek(x, [{ yol: L.map((q) => [q[0], q[1], -80]), r: 1.6, reng: [120, 48, 0] }, ...horuk(L, m ? 6 : 11, m ? 60 : 108, m ? 4.4 : 7.6, hedef === 4 && a === 4 ? 1 : t / c).map((o, i) => ({ ...o, reng: [[48, 46, 44], [88, 69, 199], [255, 253, 247]][i] }))], '#ff6500'); return can;
  });
  function addim() { const b = bend(); li.forEach((l, i) => l.classList.toggle('bagli', b[i])); const n = b.findIndex((v) => !v); hedef = n < 0 ? 4 : n; ipOyat(); }
  form.addEventListener('input', (e) => { e.target.removeAttribute('aria-invalid'); addim(); }); form.addEventListener('change', addim);
  const mesaj = (t, x) => { ms.textContent = t; ms.classList.toggle('x', !!x); };
  async function cvSec(f) {
    fayl = null; if (f) { const b = new Uint8Array(await f.slice(0, 5).arrayBuffer()); if (String.fromCharCode(...b) !== '%PDF-') mesaj('CV yalnız PDF ola bilər.', true); else if (f.size > 5242880) mesaj('Fayl 5 MB-dan böyükdür. Kiçik PDF seç.', true); else { fayl = f; mesaj(''); } }
    cvq.classList.toggle('var', !!fayl); cvd.hidden = !fayl; cvb.textContent = fayl ? fayl.name : ilk[0]; cvs.textContent = fayl ? `${(fayl.size / 1048576).toFixed(1).replace('.', ',')} MB` : ilk[1]; if (!fayl) cvi.value = ''; addim();
  }
  cvi.addEventListener('change', () => cvSec(cvi.files[0])); cvd.addEventListener('click', () => { cvSec(null); cvi.focus(); });
  for (const [n, u] of [['dragenter', 1], ['dragover', 1], ['dragleave', 0], ['drop', 0]]) cvq.addEventListener(n, () => cvq.classList.toggle('ust', !!u));

  async function cvYukle(y) {
    const r = await fetch(`${SB}/storage/v1/object/vak-cv/${y}`, { method: 'POST', headers: { apikey: KEY, authorization: 'Bearer ' + KEY, 'content-type': 'application/pdf' }, body: fayl });
    if (r.ok) return; const t = await r.text(); if (r.status === 409 || /Duplicate|already exists/i.test(t)) return; throw new Error('CV ' + r.status); // cavab itib, amma fayl artıq çatıb
  }
  function oldu(cvYol) {
    const k = el('div', '', 'vk-oldu'), p = el('p', 'Müraciətin RİMA-ya çatdı. Uyğun olsa, yazdığın nömrə ilə əlaqə saxlayacağıq. Bu, işə qəbul vədi deyil.'); k.tabIndex = -1; k.append(el('h3', 'Düyün bağlandı.'), p);
    if (cvYol) { const q = el('p', 'Müraciət qeydə alındı, amma CV yüklənmədi. İnternetini yoxla və CV-ni yenidən göndər.'), b = el('button', 'CV-ni yenidən göndər', 'duy'); b.type = 'button'; b.onclick = async () => { b.disabled = true; try { await cvYukle(cvYol); q.textContent = 'CV də çatdı.'; b.remove(); } catch { q.textContent = 'CV yenə yüklənmədi. Onu rimamarketingacademy@gmail.com ünvanına göndərə bilərsən.'; b.disabled = false; } }; k.append(q, b); }
    const a = el('a', 'Vakansiyalara qayıt', 'xet'); a.href = 'vakansiyalar'; const s = el('p'); s.append(a); k.append(s); form.replaceWith(k); k.focus({ preventScroll: true }); k.scrollIntoView({ block: 'center' }); hedef = 4; ipOyat();
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); const b = bend(), dy = S('[type=submit]', form); H('[aria-invalid]', form).forEach((x) => x.removeAttribute('aria-invalid')); const lk = F.link.value.trim();
    const x = !b[0] ? [saheSec, 'Sahəni seç.'] : F.ad.value.trim().length < 2 ? [F.ad, 'Ad və soyadını yaz.'] : tel() < 9 || tel() > 15 ? [F.telefon, 'Telefon nömrəsini tam yaz.'] : !F.email.validity.valid ? [F.email, 'E-poçt ünvanını yoxla.'] : lk && !/^https:\/\/[^\s"<>]+\.[^\s"<>]+$/i.test(lk) ? [F.link, 'Link https:// ilə başlamalıdır.'] : !b[2] ? [F.metn, 'CV, link və ya ən azı 30 işarəlik mətn əlavə et.'] : !F.razi.checked ? [F.razi, 'Göndərmək üçün razılıq lazımdır.'] : !b[3] ? [F.oturme, 'Bu elan üçün məlumatın şirkətə verilməsinə razılıq lazımdır.'] : null;
    if (x) { x[0].setAttribute('aria-invalid', 'true'); x[0].focus(); return mesaj(x[1], true); }
    const d = { ad: F.ad.value, telefon: F.telefon.value, email: F.email.value, link: lk, metn: F.metn.value, sahe: saheSec.value, elan: V ? V.slug : '', website: F.website.value, razi: 'true', oturme: F.oturme.checked ? 'true' : '', versiya: form.dataset.versiya, cv: fayl ? 'true' : '' };
    dy.disabled = true; mesaj('Göndərilir'); let r;
    try { if (SINAQ) { (window.__vakSinaq = window.__vakSinaq || []).push(d); r = { ok: true, cv: null }; } else r = await rpc('vak_giris', { d }); } catch { r = { ok: false }; }
    if (!r.ok) { dy.disabled = false; return mesaj({ bagli: 'Bu vakansiya artıq bağlanıb. CV-ni ümumi siyahıya buraxa bilərsən.', cox: 'Bu şəbəkədən çox müraciət gəlib. Bir saat sonra yenidən yoxla.', melumat: 'Məlumatı yoxla və yenidən göndər.', razi: 'Razılıq işarəsini yoxla.' }[r.sebeb] || 'Müraciət göndərilmədi. İnternetini yoxla və yenidən cəhd et.', true); }
    let qalan = null; if (fayl && r.cv) { mesaj('CV yüklənir'); try { await cvYukle(r.cv); } catch { qalan = r.cv; } }
    de({ event: 'vakansiya_muraciet', vakansiya: V ? V.slug : 'umumi', sahe: d.sahe }); oldu(qalan);
  });
  addim(); yukle();
})();
