// Açıq turnir səhifəsi. Yalnız oxuyur (gh_sebeke). Nəticələr admin paneldən yazılır.
(() => {
  const BAZA = 'https://awmbxktektjeaqlmfhzh.supabase.co/rest/v1/rpc/gh_sebeke', ACAR = 'sb_publishable_o7Jwp5awZztFXMF0EbkH4A_c7yzgxEM';
  const kok = document.getElementById('turnir');
  // Mətn yalnız textContent ilə yazılır, komanda adı HTML kimi işləmir
  const el = (teq, sinif, ...ic) => { const e = document.createElement(teq); if (sinif) e.className = sinif; e.append(...ic.filter((x) => x !== null && x !== '')); return e; };
  const STATUS = { qeydiyyat: 'Qeydiyyat açıqdır', gedir: 'Turnir gedir', bitib: 'Turnir bitib' };
  const tarix = (t) => { if (!t) return ''; const d = new Date(new Date(t).getTime() + 4 * 3600e3), i = (n) => String(n).padStart(2, '0'); return `${i(d.getUTCDate())}.${i(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}, ${i(d.getUTCHours())}.${i(d.getUTCMinutes())}`; }; // Bakı vaxtı
  const yazilib = (m) => m.n1 !== null && m.n2 !== null;
  const qalib = (m) => (!m.k2 ? m.k1 : !yazilib(m) || m.n1 === m.n2 ? null : m.n1 > m.n2 ? m.k1 : m.k2);

  // Paneldəki qruplar() ilə eyni hesab: qələbə 3, heç-heçə 1, sonra hesab fərqi, sonra vurulan
  const qruplar = (mac) => {
    const Q = {};
    for (const m of mac.filter((x) => x.qrup)) {
      const g = (Q[m.qrup] ||= {});
      for (const [k, a, b] of [[m.k1, m.n1, m.n2], [m.k2, m.n2, m.n1]]) { const s = (g[k] ||= { k, o: 0, x: 0, f: 0, v: 0 }); if (!yazilib(m)) continue; s.o++; s.x += a > b ? 3 : a === b ? 1 : 0; s.f += a - b; s.v += a; }
    }
    return Object.entries(Q).sort().map(([g, l]) => [g, Object.values(l).sort((a, b) => b.x - a.x || b.f - a.f || b.v - a.v)]);
  };

  function turnir(t) {
    const ad = Object.fromEntries(t.komandalar.map((k) => [k.id, k.ad])), de = (id) => ad[id] ?? 'Komanda';
    const pley = t.mac.filter((m) => !m.qrup), son = pley.filter((m) => m.raund === Math.max(...pley.map((x) => x.raund)));
    const cempion = t.status === 'bitib' && son.length === 1 && son[0].k2 ? qalib(son[0]) : null;
    const bas = el('section', 's-tund t-bas', el('h1', '', t.ad), el('p', 't-melumat', [STATUS[t.status], t.format, t.oyun, t.klub, tarix(t.tarix)].filter(Boolean).join(' · ')), cempion && el('p', 't-melumat', `✦ Çempion ${de(cempion)}`));
    const govde = el('section', 's-kagiz');

    if (t.mac.length) {
      const qr = qruplar(t.mac);
      if (qr.length) govde.append(el('h2', '', 'Qruplar'), el('div', 't-qruplar', ...qr.map(([g, l]) => el('table', '',
        el('thead', '', el('tr', '', el('th', '', `${g} qrupu`), el('th', '', 'Oyun'), el('th', '', 'Fərq'), el('th', '', 'Xal'))),
        el('tbody', '', ...l.map((s) => el('tr', '', el('td', '', de(s.k)), el('td', '', String(s.o)), el('td', '', String(s.f)), el('td', '', String(s.x)))))))));
      const raundlar = [...new Set(t.mac.map((m) => m.raund))];
      const teref = (m, id, n) => el('div', yazilib(m) && qalib(m) === id ? 'qalib' : '', el('span', '', de(id)), el('span', '', n === null ? '' : String(n)));
      govde.append(el('h2', '', 'Matçlar'), el('div', 't-raundlar', ...raundlar.map((r) => el('div', '', el('h3', '', `Raund ${r}`),
        ...t.mac.filter((m) => m.raund === r).map((m) => el('div', 't-mac', teref(m, m.k1, m.n1), m.k2 ? teref(m, m.k2, m.n2) : el('div', '', el('span', '', 'Rəqibsiz keçir'))))))));
    }

    govde.append(el('h2', t.mac.length ? 's-ara' : '', 'İştirakçılar'), t.komandalar.length
      ? el('ul', 't-siyahi', ...t.komandalar.map((k) => { const m = k.geldi && t.status !== 'bitib' ? `${k.ad} ✓ gəlib` : k.ad; if (!k.heyet) return el('li', '', m); const a = el('a', '', m); a.href = '/gaming/komanda?id=' + encodeURIComponent(k.heyet); return el('li', '', a); }))
      : el('p', 's-boyuk', 'Hələ təsdiqlənmiş iştirakçı yoxdur.'));
    return [bas, govde];
  }

  const bos = (metn) => kok.replaceChildren(el('section', 's-tund t-bas', el('h1', '', 'Turnir şəbəkəsi'), el('p', 't-melumat', metn)));

  async function yukle() {
    try {
      let data = window.GH_NUMUNE;
      if (!data) {
        const c = await fetch(BAZA, { method: 'POST', headers: { apikey: ACAR, 'content-type': 'application/json' }, body: '{}' });
        if (!c.ok) throw new Error(c.status);
        data = await c.json();
      }
      if (!data.length) return bos('Hələ açıq turnir yoxdur. Tarix elan olunanda şəbəkə burada görünəcək.');
      kok.replaceChildren(...data.flatMap(turnir));
      if (data.some((t) => t.status === 'gedir')) setTimeout(yukle, 60000);
    } catch {
      bos('Nəticələr yüklənmədi. Səhifəni yenilə.');
      setTimeout(yukle, 60000);
    }
  }
  yukle();
})();
