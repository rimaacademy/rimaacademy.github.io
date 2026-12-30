// Məlumat qatı. UI yalnız Store.v (görünüş), Store.do (oyunçu əmri) və Store.adm (admin əmri) ilə işləyir.
// window.RIMA_OYUN = { url, key } olanda bütün qərarları Supabase-dəki "oyun" funksiyası verir, giriş RİMA ID ilədir. Olmasa, sınaq rejimi brauzerdədir.
const Store = (() => {
  const DAY = 864e5, API = window.RIMA_OYUN || null, bakuDate = (t = Date.now()) => Core.bakuDate(t);
  const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * DAY).toISOString().slice(0, 10);
  const SLOTS = { yol: 'Yol lövhələri', arena: 'Arena LED ekranı', raund: 'Bir Raund xəritələri', netice: 'Nəticə ekranı' };
  const HOUSE = [
    { id: 'ev1', house: 1, partner: 'RİMA', title: 'Bu yer boşdur', text: 'Brendin burada görünə bilər', bg: '#151515', fg: '#C7EF1E', cta: 'Əlaqə', url: 'https://rima.az/gaming/#biznes', weight: 1 },
    { id: 'ev2', house: 1, partner: 'RİMA Edu Hub', title: 'Öyrən. Tətbiq et.', text: 'edu.rima.az', bg: '#5845C7', fg: '#FFFDF7', cta: 'Edu Hub', url: 'https://edu.rima.az', weight: 1 }
  ];
  const ls = { get(k, d) { try { return JSON.parse(localStorage.getItem('besinci.' + k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem('besinci.' + k, JSON.stringify(v)) } catch { } } };
  const clone = o => JSON.parse(JSON.stringify(o));
  const sampleAds = () => { const t = bakuDate(); return [{ id: 'n1', partner: 'Nümunə Klub', cat: 'Klub', title: 'Gecə 5v5', text: 'Sakit saatda üzv qiyməti', cta: 'Yer tut', url: 'https://rima.az/gaming/', bg: '#FF6500', fg: '#151515', slots: ['yol', 'arena', 'raund', 'netice'], from: addDays(t, -5), to: addDays(t, 20), weight: 3, on: true, img: '' }, { id: 'n2', partner: 'Nümunə Mağaza', cat: 'Mağaza', title: 'Al, əvvəl sına', text: 'Qulaqlıq və kreslo guşəsi', cta: 'Bax', url: 'https://rima.az/gaming/', bg: '#FFFDF7', fg: '#34258F', slots: ['yol', 'raund', 'netice'], from: addDays(t, -2), to: addDays(t, 40), weight: 2, on: true, img: '' }] };
  const sampleBonus = () => [
    { id: 'xklub', n: 'Klub forması', partner: 'Nümunə Klub', slot: 'geyim', base: 'k15', color: '#FF6500', px: 60, stock: 0, from: '', to: '', on: true },
    { id: 'xturs', n: 'Turş vizor+', partner: 'Nümunə Klub', slot: 'vizor', base: 'k15', color: '#F19AB0', px: 25, stock: 0, from: '', to: '', on: true },
    { id: 'xsilah', n: 'Mağaza KX-7', partner: 'Nümunə Mağaza', slot: 'silah', base: 'a7', color: '#34258F', px: 120, stock: 100, from: '', to: '', on: true }
  ];
  const S = { mode: 'local', isAdmin: false, ads: ls.get('ads', null) || sampleAds(), board: [], statsAll: [], SLOTS, HOUSE, bakuDate, addDays, ls, demo: !API, guest: false };
  let db = null, uid = 'men', assets = null, myStats = ls.get('stats', {}), core, saveT = 0, cfgT = 0; const subs = {}, pend = {}, chains = {}; let dirty = false;
  S.on = (e, f) => (subs[e] ||= []).push(f); const emit = e => (subs[e] || []).forEach(f => f());
  const write = (path, data) => chains[path] = (chains[path] || Promise.resolve()).catch(() => { }).then(() => db.doc(path).set(clone(data)));

  // ---------- sınaq rejimi: hakim brauzerdə ----------
  const DEMO = { d1: ['Aysel (nümunə)', 'AYSEL7'], d2: ['Orxan (nümunə)', 'ORXAN4'] };
  const priv = s => ({ users: s.users, runs: s.runs, duels: s.duels, gifts: s.gifts, reviews: s.reviews }), shared = s => ({ cfg: s.cfg, bonus: s.bonus, codes: s.codes });
  function boot(a, b, old) {
    core = Core({ ...clone(b || { bonus: sampleBonus() }), ...clone(a || {}) }); core.clean(); const U = core.S.users, fresh = !U[uid]; core.do(uid, 'join');
    if (fresh) { // əvvəlki versiyanın kartından yalnız sona çatmış oyunlar köçür
      const s = Object.values(old?.days || {}).filter(d => d.done).reduce((x, d) => x + d.pts, 0), u = U[uid]; if (old?.nick) u.nick = old.nick; if (s) { u.bal = u.life = s; u.led.push({ t: Date.now(), c: 'bal', a: s, n: 'Əvvəlki kart' }) }
      for (const k in DEMO) { core.do(k, 'join', { nick: DEMO[k][0] }); Object.assign(U[k], { code: DEMO[k][1], created: Date.now() - 60 * DAY, games: 40, terms: 1, life: 1400, bal: 900, old: { bal: 900 } }) } u.friends.d1 = { at: Date.now() - 5 * DAY, duel: '' }; U.d1.friends[uid] = { at: Date.now() - 5 * DAY, duel: '' }; u.inbox.push('d2')
    } refresh()
  }
  const refresh = () => { S.v = core.view(uid, S.isAdmin); if (!db) S.board = S.v.top; emit('view') };
  const persist = () => { if (saveT) return; saveT = setTimeout(async () => { saveT = 0; const p = priv(core.S); if (db && S.canSave) { try { await write('data/users/' + uid + '/core', p); const u = S.v.me, d = u.days[S.v.today]; if (u.games) await write('scores/' + uid, { nick: u.nick, char: 'sen', total: u.life, day: S.v.today, dayPts: d?.sum || 0 }) } catch { S.canSave = false; ls.set('core', p) } } else ls.set('core', p) }, 250) };
  const saveCfg = () => { clearTimeout(cfgT); cfgT = setTimeout(() => { const p = shared(core.S); if (db) write('config/main', p).catch(() => emit('cfgfail')); else ls.set('cfg', p) }, 300) };
  // RİMA ID girişi: açarı /id səhifəsi saxlayır, vaxtı bitəndə burada yenilənir
  const SES = 'rima-id-ses', ses = () => { try { return JSON.parse(localStorage.getItem(SES)) } catch { return null } }; let ren = null;
  const net = async (u, o) => { let r; try { r = await fetch(API.url + u, { method: 'POST', ...o, headers: { apikey: API.key, 'content-type': 'application/json', ...o.headers } }) } catch { throw Object.assign(Error('İnternet bağlantısını yoxla'), { net: 1 }) } const j = await r.json().catch(() => null); if (!r.ok) throw Object.assign(Error(j?.xeta || (r.status >= 500 ? 'Server cavab vermədi' : 'Alınmadı')), { kod: r.status, net: r.status >= 500 || r.status === 409 }); return j };
  async function token() { let s = ses(); if (!s) throw Object.assign(Error('RİMA ID ilə daxil ol'), { kod: 401 }); if (Date.now() > s.b) { ren ||= net('/auth/v1/token?grant_type=refresh_token', { body: JSON.stringify({ refresh_token: s.r }) }).then(j => localStorage.setItem(SES, JSON.stringify({ ...s, a: j.access_token, r: j.refresh_token, b: Date.now() + ((j.expires_in || 3600) - 60) * 1000 }))).finally(() => ren = null); await ren; s = ses() } return s.a }
  const post = async (f, a) => { const j = await net('/functions/v1/oyun', { headers: { authorization: 'Bearer ' + await token() }, body: JSON.stringify({ emel: 'oyna', f, a }) }); S.v = j.view; S.board = j.view.top; emit('view'); return j.out };
  S.do = async (f, a = {}) => { await S.ready; if (S.guest) throw Error('Bunun üçün RİMA ID ilə daxil ol'); if (API) return post(f, a); const out = clone(core.do(uid, f, a) ?? null); if (S.isAdmin && (f === 'redeem' || f === 'buy')) saveCfg(); persist(); refresh(); simulate(f, out); return out };
  S.adm = async (f, a = {}) => { await S.ready; if (!S.isAdmin) throw Error('Bu yalnız admin üçündür'); const out = clone(core.admin(f, a) ?? null); saveCfg(); persist(); refresh(); return out };
  // Nümunə dostlar yalnız sınaq rejimində özü cavab verir
  function simulate(f, o) {
    if (f === 'ask' && DEMO[o.from]) setTimeout(() => { try { core.do(o.from, 'answerGift', { id: o.id, ok: true }) } catch { } persist(); refresh() }, 2200);
    if (f === 'addFriend' && DEMO[o?.to]) setTimeout(() => { try { core.do(o.to, 'answerFriend', { from: uid, ok: true }) } catch { } persist(); refresh() }, 1500);
    if (f === 'duel' && DEMO[o.b]) setTimeout(() => { const d = core.S.duels[o.id]; if (d) { d.st = 'on'; d.res[o.b] = d.game === 'kreslo' ? 190 + Math.random() * 90 | 0 : 70 + Math.random() * 80 | 0 } persist(); refresh() }, 1500)
  }

  S.ready = (async () => {
    if (API) {
      net('/rest/v1/rpc/oyun_reklamlar', { body: '{}' }).then(l => { S.ads = l; emit('ads') }).catch(() => { }); S.ads = []; S.mode = 'api'; const qonaq = why => { S.guest = true; S.why = why; core = Core({ bonus: [] }); core.do('men', 'join'); S.v = core.view('men'); emit('view'); emit('mode') };
      if (!ses()) return qonaq(''); try { await post('join', {}) } catch (e) { if (e.kod === 401 || e.kod === 400 || e.kod === 428 || e.kod === 403) return qonaq(e.kod === 401 || e.kod === 400 ? '' : e.message); throw e } emit('mode'); return
    }
    const use = n => window.claude?.use ? Promise.race([claude.use(n), new Promise(r => setTimeout(r, 9000, null))]).catch(() => null) : null, [d, u] = await Promise.all([use('db'), use('user')]);
    const id = d && u ? await u.id().catch(() => null) : null;
    if (!d || !u) { S.isAdmin = !window.claude?.use; S.statsAll = [myStats]; boot(ls.get('core', null), ls.get('cfg', null), ls.get('card', null)) }
    else {
      db = d; S.mode = 'server'; S.isAdmin = !!(await u.canEdit()); S.ads = []; if (id) uid = id; if (S.isAdmin) use('assets').then(a => assets = a);
      db.collection('ads').onSnapshot(s => { S.ads = s.docs.map(x => ({ ...x.data(), id: x.id })); emit('ads') }, () => { }); db.collection('scores').onSnapshot(s => { S.board = s.docs.map(x => ({ ...x.data(), me: x.id === uid })).filter(x => x.total > 0); emit('view') }, () => { }); db.collection('stats').onSnapshot(s => { S.statsAll = s.docs.map(x => x.data().ads || {}); emit('stats') }, () => { });
      const g = p => db.doc(p).get().then(x => ({ ok: 1, d: x.exists ? x.data() : null })).catch(() => ({ ok: 0, d: null })), none = { ok: 0, d: null }; const [cf, pr, oc, st] = await Promise.all([g('config/main'), id ? g('data/users/' + id + '/core') : none, id ? g('data/users/' + id + '/card') : none, id ? g('stats/' + id) : none]);
      S.canSave = !!id && pr.ok; boot(pr.d || (S.canSave ? null : ls.get('core', null)), cf.d, oc.d); if (S.canSave && !pr.d) persist(); if (st.d) { const o = clone(st.d.ads || {}); for (const k in pend) { o[k] ||= { v: 0, c: 0 }; o[k].v += pend[k].v; o[k].c += pend[k].c } myStats = o }
      db.doc('config/main').onSnapshot(s => { if (!s.exists || s.metadata.hasPendingWrites || cfgT && S.isAdmin) return; const c = clone(s.data()); Object.assign(core.S.cfg, c.cfg); core.S.bonus = c.bonus || []; const by = core.S.codes; core.S.codes = c.codes || {}; for (const k in by) if (by[k].by && core.S.codes[k]) core.S.codes[k] = by[k]; refresh() }, () => { })
    } emit('ads'); emit('mode');
  })();

  // ---------- reklam ----------
  S.active = (slot, date = bakuDate()) => S.ads.filter(a => a.on && (a.slots || []).includes(slot) && a.from <= date && date <= a.to);
  S.pick = (slot, date) => { let list = S.active(slot, date); if (!list.length) list = HOUSE; let r = Math.random() * list.reduce((s, a) => s + (+a.weight || 1), 0); for (const a of list) if ((r -= +a.weight || 1) <= 0) return a; return list[0] };
  S.saveAd = async ad => { const { id, ...body } = ad, key = id || 'r' + Date.now().toString(36); if (db) await write('ads/' + key, body); else { S.ads = S.ads.filter(a => a.id !== key).concat({ ...body, id: key }); ls.set('ads', S.ads); emit('ads') } return key };
  S.deleteAd = async id => { if (db) await db.doc('ads/' + id).delete(); else { S.ads = S.ads.filter(a => a.id !== id); ls.set('ads', S.ads); emit('ads') } };
  S.imgUrl = a => !a.img ? '' : /^data:image\//.test(a.img) ? a.img : /^[\w-]+$/.test(a.img) ? '/_blob/' + a.img : '';
  S.uploadImage = async file => { const bmp = await createImageBitmap(file), k = Math.min(1, 900 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas'); c.width = bmp.width * k; c.height = bmp.height * k; c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); if (db) { if (!assets) throw Error('Şəkil yükləmək icazəsi yoxdur'); const blob = await new Promise(r => c.toBlob(r, 'image/png')); return (await assets.upload(blob, { type: 'image/png' })).id } return c.toDataURL('image/webp', .8) };
  S.track = (ad, kind) => { if (!ad || ad.house) return; for (const o of new Set([pend, myStats])) { o[ad.id] ||= { v: 0, c: 0 }; o[ad.id][kind]++ } dirty = true; if (kind === 'c') S.flush() };
  S.flush = () => { if (!dirty) return; dirty = false; if (API) { const d = clone(pend); for (const k in pend) delete pend[k]; net('/rest/v1/rpc/oyun_reklam_say', { body: JSON.stringify({ d }), keepalive: true }).catch(() => { }) } else if (db && S.canSave) write('stats/' + uid, { ads: myStats }).catch(() => { }); else { ls.set('stats', myStats); S.statsAll = [myStats]; emit('stats') } };
  S.statFor = id => S.statsAll.reduce((r, s) => ({ v: r.v + (+s[id]?.v || 0), c: r.c + (+s[id]?.c || 0) }), { v: 0, c: 0 });
  return S;
})();
