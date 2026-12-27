// Gaming Hub açıq səhifələri. Reytinq, komandalar, oyunçular, məşqçilər. Yalnız oxuyur, baza hissəsi rima-admin/supabase/008_gaming_platforma.sql
// Açar açıqdır (publishable). Nəyin görünəcəyini baza funksiyaları həll edir, mətnlər textContent ilə yazılır. Dəyişiklik /id kabinetində olur
(() => {
  const YERLI = /^(localhost|127\.0\.0\.1)$/.test(location.hostname), API = YERLI ? location.origin : 'https://awmbxktektjeaqlmfhzh.supabase.co', KEY = 'sb_publishable_o7Jwp5awZztFXMF0EbkH4A_c7yzgxEM';
  const OYUNLAR = ['CS2', 'Valorant', 'Dota 2', 'PUBG Mobile', 'Mobile Legends', 'EA FC', 'Tekken', 'Digər'];
  const UUID = /^[0-9a-f-]{36}$/i, NIK = /^[A-Za-z0-9_]{3,20}$/;
  const kok = document.getElementById('p'), sehife = document.body.dataset.s, q = new URLSearchParams(location.search);

  function el(t, p, ...k) {
    const [tag, ...c] = t.split('.'), e = document.createElement(tag);
    if (c.length) e.className = c.join(' ');
    for (const [a, v] of Object.entries(p || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (a.startsWith('on')) e.addEventListener(a.slice(2), v); else e.setAttribute(a, v === true ? '' : v);
    }
    e.append(...k.filter((x) => x !== null && x !== undefined && x !== false && x !== ''));
    return e;
  }
  const rpc = async (f, a = {}) => {
    const r = await fetch(`${API}/rest/v1/rpc/${f}`, { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify(a) });
    if (!r.ok) throw new Error(f);
    return r.json();
  };
  const gun = (t) => (t ? new Date(t).toLocaleDateString('en-GB', { timeZone: 'Asia/Baku' }).replace(/\//g, '.') : '');
  const kab = (yer) => '/id?h=gaming#' + yer;
  const komandaUrl = (id) => '/gaming/komanda?id=' + encodeURIComponent(id), oyuncuUrl = (n) => '/gaming/oyuncu?l=' + encodeURIComponent(n);
  const duy = (ad, yer) => el('a.dy.kic', { href: yer }, ad);
  const link = (ad, yer) => el('a.s-link', { href: yer }, ad);
  const bos = (metn, ...k) => el('div.p-bos', {}, el('p', {}, metn), ...k);
  const nisan = (l) => el('ul.p-nisan', {}, ...l.filter(Boolean).map((x) => (Array.isArray(x) ? el('li.vur', {}, x[0]) : el('li', {}, x))));
  const paylas = (ad) => {
    const b = el('button.s-link', { type: 'button' }, 'Linki paylaş');
    b.addEventListener('click', async () => {
      try {
        if (navigator.share) await navigator.share({ title: ad, url: location.href });
        else { await navigator.clipboard.writeText(location.href); b.textContent = 'Link kopyalandı'; }
      } catch { /* istifadəçi bağladı */ }
    });
    return b;
  };
  const chips = (l, sec, sec_et) => el('div.p-sec', {}, ...l.map(([v, ad]) => el('button', { type: 'button', 'data-v': v, 'aria-pressed': String(v === sec), onclick: (e) => { e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); sec_et(v); } }, ad)));
  const axtar = (ad, f) => el('div.p-sec', {}, el('input', { type: 'search', placeholder: ad, 'aria-label': ad, oninput: (e) => f(e.target.value.trim().toLowerCase()) }));
  const cedvel = (baslar, setirler) => el('div.p-cerceve', {}, el('table.p-cedvel', {},
    el('thead', {}, el('tr', {}, ...baslar.map(([a, c]) => el('th' + (c || ''), { scope: 'col' }, a)))),
    el('tbody', {}, ...setirler)));
  const reqem = (s) => el('ul.p-reqem', {}, ...[['Xal', s.xal], ['Turnir', s.turnir], ['Matç', s.mac], ['Qələbə', s.qelebe], ['Qələbə faizi', s.mac ? Math.round((100 * s.qelebe) / s.mac) + '%' : '0%'], ['Çempionluq', s.cempion]].map(([a, v]) => el('li', {}, el('b', {}, String(v ?? 0)), a)));
  const tarixce = (l, komandaSutunu) => (l.length ? cedvel([['Turnir'], ['Oyun', '.az'], ['Tarix', '.az'], ['Matç', '.say'], ['Qələbə', '.say'], ['Xal', '.say']], l.map((t) => el('tr', {},
    el('td', {}, t.turnir + (komandaSutunu && t.komanda ? ', ' + t.komanda : '') + (t.cempion ? ' ✦ Çempion' : '')),
    el('td.az', {}, t.oyun), el('td.az', {}, gun(t.tarix)), el('td.say', {}, String(t.mac)), el('td.say', {}, String(t.qelebe)), el('td.say', {}, String(t.xal))))) : bos('Hələ rəsmi turnir nəticəsi yoxdur. İlk matçdan sonra burada görünəcək.', duy('Turnirlərə bax ↗', '/gaming/turnir')));

  const ciz = (basliq, alt, ust, ...govde) => {
    document.title = basliq + ' | RİMA Gaming Hub';
    kok.replaceChildren(
      el('section.s-tund.p-bas', {}, el('h1', {}, basliq), alt ? el('p', {}, alt) : null, ...ust),
      el('section.s-kagiz.p-govde', {}, ...govde));
  };
  const tapilmadi = (ad, geri, yer) => ciz(ad + ' tapılmadı', 'Link köhnəlib və ya profil gizlədilib.', [el('div.p-duy', {}, duy(geri, yer))], bos('Başqasını axtar.', link(geri + ' →', yer)));

  // ---------- reytinq ----------
  async function reytinq() {
    let nov = q.get('nov') === 'komanda' ? 'komanda' : 'oyuncu', oyun = OYUNLAR.includes(q.get('oyun')) ? q.get('oyun') : '', d = await rpc('gh_reytinq', { o: oyun });
    const yer = el('div');
    const doldur = () => {
      const l = nov === 'komanda' ? d.komandalar : d.oyuncular;
      yer.replaceChildren(l.length ? cedvel([['Yer'], [nov === 'komanda' ? 'Komanda' : 'Oyunçu'], ['Turnir', '.say.az'], ['Matç', '.say.az'], ['Qələbə', '.say'], ['Çempionluq', '.say.az'], ['Xal', '.say']], l.map((x, i) => el('tr', {},
        el('th', { scope: 'row' }, String(i + 1)),
        el('td', {}, el('a', { href: nov === 'komanda' ? komandaUrl(x.id) : oyuncuUrl(x.nick) }, nov === 'komanda' ? `${x.ad} [${x.teq}]` : x.nick)),
        el('td.say.az', {}, String(x.turnir)), el('td.say.az', {}, String(x.mac)), el('td.say', {}, String(x.qelebe)), el('td.say.az', {}, String(x.cempion)), el('td.say', {}, el('b', {}, String(x.xal))))))
        : bos('Reytinq hələ boşdur. Turnirdə oynayan ilk adlar burada olacaq. Profilini indidən yarat ki, nəticən sənə yazılsın.', duy('Profil yarat ↗', kab('profil'))));
      history.replaceState(null, '', location.pathname + (nov === 'komanda' || oyun ? '?' + new URLSearchParams({ ...(nov === 'komanda' && { nov }), ...(oyun && { oyun }) }) : ''));
    };
    const oyunlar = d.oyunlar.includes(oyun) || !oyun ? d.oyunlar : [...d.oyunlar, oyun];
    ciz('Reytinq', 'Xal yalnız RİMA turnirlərinin rəsmi nəticəsindən hesablanır. Özün yaza bilməzsən, qazanmalısan.',
      [nisan(['İştirak 10 xal', 'Qələbə 3 xal', 'Heç-heçə 1 xal', 'Çempionluq 15 xal'])],
      el('div', {}, chips([['oyuncu', 'Oyunçular'], ['komanda', 'Komandalar']], nov, (v) => { nov = v; doldur(); }),
        oyunlar.length ? chips([['', 'Bütün oyunlar'], ...oyunlar.map((o) => [o, o])], oyun, async (v) => { oyun = v; try { d = await rpc('gh_reytinq', { o: v }); doldur(); } catch { xeta(); } }) : null),
      yer);
    doldur();
  }

  // ---------- komanda ----------
  async function komandalar() {
    const l = await rpc('gh_komandalar'), yer = el('div');
    let soz = '', oyun = '', ax = false;
    const doldur = () => {
      const s = l.filter((k) => (!oyun || k.oyun === oyun) && (!ax || k.axtarir) && (!soz || (k.ad + ' ' + k.teq).toLowerCase().includes(soz)));
      yer.replaceChildren(s.length ? el('ul.p-kartlar', {}, ...s.map((k) => el('li', {}, el('h3', {}, `${k.ad} [${k.teq}]`), el('p', {}, `${k.oyun}, ${k.say} oyunçu`), k.axtarir ? nisan([['Oyunçu axtarır']]) : null, duy('Komandaya bax →', komandaUrl(k.id)))))
        : bos(l.length ? 'Bu seçimə uyğun komanda yoxdur.' : 'Hələ açıq komanda yoxdur. İlk komandanı sən yarat.', duy('Komanda yarat ↗', kab('komandam'))));
    };
    const oyunlar = [...new Set(l.map((k) => k.oyun))];
    ciz('Komandalar', 'Öz komandanı yarat və ya oyunçu axtaran komandaya sorğu göndər.',
      [el('div.p-duy', {}, duy('Komanda yarat ↗', kab('komandam')), link('Komandasız oyunçular →', '/gaming/oyuncu'))],
      el('div', {}, axtar('Ad və ya teq ilə axtar', (v) => { soz = v; doldur(); }),
        oyunlar.length > 1 ? chips([['', 'Bütün oyunlar'], ...oyunlar.map((o) => [o, o])], '', (v) => { oyun = v; doldur(); }) : null,
        l.some((k) => k.axtarir) ? chips([['', 'Hamısı'], ['1', 'Oyunçu axtaranlar']], '', (v) => { ax = !!v; doldur(); }) : null),
      yer);
    doldur();
  }
  async function komanda(id) {
    const k = UUID.test(id) ? await rpc('gh_komanda_bax', { i: id }) : null;
    if (!k) return tapilmadi('Komanda', 'Bütün komandalar', '/gaming/komanda');
    ciz(`${k.ad} [${k.teq}]`, k.haqqinda,
      [nisan([k.oyun, `${k.say} oyunçu`, k.axtarir && ['Oyunçu axtarır']]), el('div.p-duy', {}, duy('Komandaya qoşul ↗', kab('komandam/' + k.id)), paylas(k.ad), link('Bütün komandalar →', '/gaming/komanda'))],
      reqem(k.stat),
      el('div', {}, el('h2', {}, 'Heyət'), k.uzvler.length ? el('ul.p-kartlar', {}, ...k.uzvler.map((u) => el('li', {}, el('h3', {}, u.nick), u.kapitan ? nisan([['Kapitan']]) : null, duy('Profilə bax →', oyuncuUrl(u.nick))))) : bos('Açıq profili olan üzv yoxdur.'),
        k.say > k.uzvler.length ? el('p.s-qeyd', {}, `Daha ${k.say - k.uzvler.length} üzvün profili bağlıdır.`) : null),
      el('div', {}, el('h2', {}, 'Turnir tarixçəsi'), tarixce(k.tarixce)),
      el('p', {}, link('Bu komandadan şikayət et', kab('sikayet/komanda/' + k.id))));
  }

  // ---------- oyunçu ----------
  async function oyuncular() {
    const l = await rpc('gh_axtaranlar'), yer = el('div');
    let soz = '', oyun = '';
    const doldur = () => {
      const s = l.filter((p) => (!oyun || p.oyunlar.includes(oyun)) && (!soz || p.nick.toLowerCase().includes(soz)));
      yer.replaceChildren(s.length ? el('ul.p-kartlar', {}, ...s.map((p) => el('li', {}, el('h3', {}, p.nick), el('p', {}, [p.oyunlar.join(', '), p.rol].filter(Boolean).join(' ✦ ')), duy('Profilə bax →', oyuncuUrl(p.nick)))))
        : bos(l.length ? 'Bu seçimə uyğun oyunçu yoxdur.' : 'Hazırda komanda axtaran açıq profil yoxdur. Profilini aç və "Komanda axtarıram" seç.', duy('Profil yarat ↗', kab('profil'))));
    };
    const oyunlar = OYUNLAR.filter((o) => l.some((p) => p.oyunlar.includes(o)));
    ciz('Komanda axtaranlar', 'Heyətinə oyunçu lazımdırsa, buradan tap. Kapitan profildəki ləqəblə dəvət göndərir.',
      [el('div.p-duy', {}, duy('Profil yarat ↗', kab('profil')), link('Komandalar →', '/gaming/komanda'))],
      el('div', {}, axtar('Ləqəblə axtar', (v) => { soz = v; doldur(); }), oyunlar.length > 1 ? chips([['', 'Bütün oyunlar'], ...oyunlar.map((o) => [o, o])], '', (v) => { oyun = v; doldur(); }) : null),
      yer);
    doldur();
  }
  async function oyuncu(n) {
    const p = NIK.test(n) ? await rpc('gh_oyuncu', { n }) : null;
    if (!p) return tapilmadi('Oyunçu', 'Reytinqə bax', '/gaming/reytinq');
    ciz(p.nick, p.haqqinda,
      [nisan([...p.oyunlar, p.rol, p.axtarir && ['Komanda axtarır'], p.mesqci && ['Məşqçi']]),
        el('div.p-duy', {}, duy('Komandama dəvət et ↗', kab('komandam/devet/' + p.nick)), p.mesqci ? link('Məşq istə →', kab('mesqci/' + p.nick)) : null, paylas(p.nick))],
      reqem(p.stat),
      el('div', {}, el('h2', {}, 'Komandaları'), p.komandalar.length ? el('ul.p-kartlar', {}, ...p.komandalar.map((k) => el('li', {}, el('h3', {}, `${k.ad} [${k.teq}]`), el('p', {}, k.oyun), k.kapitan ? nisan([['Kapitan']]) : null, duy('Komandaya bax →', komandaUrl(k.id))))) : bos('Hələ açıq komandada deyil.')),
      el('div', {}, el('h2', {}, 'Turnir tarixçəsi'), tarixce(p.tarixce, true)),
      el('p', {}, link('Bu profildən şikayət et', kab('sikayet/oyuncu/' + p.nick))));
  }

  // ---------- məşqçilər ----------
  async function mesqciler() {
    const l = await rpc('gh_mesqciler'), yer = el('div');
    let oyun = '';
    const doldur = () => {
      const s = l.filter((m) => !oyun || m.oyun === oyun);
      yer.replaceChildren(s.length ? el('ul.p-kartlar', {}, ...s.map((m) => el('li', {}, el('h3', {}, m.ad), el('p', {}, `${m.oyun} ✦ ${m.format}`), el('p', {}, m.tecrube), link('Profil və nəticələr →', oyuncuUrl(m.nick)), duy('Məşq istə ↗', kab('mesqci/' + m.nick)))))
        : bos(l.length ? 'Bu oyun üzrə hələ məşqçi yoxdur.' : 'Məşqçi bazası yeni açılır. Təcrübən varsa, ilk anketi sən göndər.', duy('Məşqçi ol ↗', kab('mesqci'))));
    };
    const oyunlar = [...new Set(l.map((m) => m.oyun))];
    ciz('Məşqçilər', 'Hər anketi RİMA yoxlayır. Sorğu göndər, məşqçi qəbul edəndə əlaqəsini kabinetində görəcəksən. Vaxtı və şərti özünüz razılaşırsınız.',
      [el('div.p-duy', {}, duy('Məşqçi ol ↗', kab('mesqci')))],
      oyunlar.length > 1 ? chips([['', 'Bütün oyunlar'], ...oyunlar.map((o) => [o, o])], '', (v) => { oyun = v; doldur(); }) : el('div', { hidden: true }),
      yer);
    doldur();
  }

  function xeta() {
    ciz('Açılmadı', 'Məlumat gəlmədi. İnternet bağlantısını yoxla.', [el('div.p-duy', {}, el('button.dy.kic', { type: 'button', onclick: basla }, 'Yenidən yoxla'))], bos('Problem qalırsa bizə yaz.', link('WhatsApp ↗', 'https://wa.me/994552338404')));
  }
  function basla() {
    const is = { reytinq, mesqciler, komanda: () => (q.get('id') ? komanda(q.get('id')) : komandalar()), oyuncu: () => (q.get('l') ? oyuncu(q.get('l')) : oyuncular()) }[sehife];
    is().catch(xeta);
  }
  basla();
})();
