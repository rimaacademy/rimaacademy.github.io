// Xal hakimi. Bütün xal, açılış, partnyor və dost qaydaları yalnız buradadır.
// Eyni fayl brauzerdə (prototip) və serverdə (server/server.js) işləyir. Canlı saytda qərarı yalnız server verir.
(function (root) {
  const Course = root.Course || (typeof require === 'function' ? require('./course.js') : null);
  const DAY = 864e5, clone = o => JSON.parse(JSON.stringify(o));
  const bakuDate = t => new Date(t + 4 * 36e5).toISOString().slice(0, 10);

  // ---------- ayarlar: [açar, ad, standart, min, maks] ----------
  const SCHEMA = {
    kreslo: ['Beşinci Kreslo', [['on', 'Oyun açıqdır (1 və ya 0)', 1, 0, 1], ['lives', 'Can sayı', 5, 1, 20], ['fallLoss', 'Hər yıxılmada itən xal', 10, 0, 100], ['chip', 'Bir çips', 1, 0, 20], ['knot', 'Bir düyün', 10, 0, 100], ['allKnots', 'Altı düyün bonusu', 40, 0, 300], ['finish', 'Kresloya çatmaq', 100, 0, 1000], ['timeMax', 'Ən çox vaxt bonusu', 100, 0, 500], ['par', 'Vaxt bonusunun bitdiyi saniyə', 240, 90, 900], ['clean', 'Yıxılmadan bitirmək', 50, 0, 500], ['easyCut', 'Rahat rejimdə kəsilən faiz', 30, 0, 90], ['minTime', 'Mümkün ən tez keçid, saniyə', 55, 30, 200], ['speed', 'Oyunçunun sürəti, m/s', 8, 6, 11]]],
    raund: ['Bir Raund', [['on', 'Oyun açıqdır (1 və ya 0)', 1, 0, 1], ['win', 'Qələbə üçün raund', 5, 2, 13], ['roundTime', 'Raund vaxtı, saniyə', 100, 45, 240], ['bombTime', 'Bomba vaxtı, saniyə', 35, 15, 60], ['money', 'Başlanğıc pulu', 800, 0, 16000], ['kill', 'Rəqibi vurmaq', 5, 0, 50], ['head', 'Baş atışı əlavəsi', 2, 0, 50], ['obj', 'Bombanı qurmaq və ya zərərsizləşdirmək', 10, 0, 100], ['round', 'Raund qələbəsi', 8, 0, 100], ['match', 'Matç qələbəsi', 60, 0, 500], ['death', 'Hər ölümdə itən xal', 4, 0, 50], ['lossCut', 'Məğlub olanda kəsilən faiz', 50, 0, 100], ['leave', 'Matçı tərk etmə cəriməsi', 20, 0, 200], ['dayMatches', 'Gündə xallı matç', 6, 1, 50], ['easyX', 'Asan bot, faizlə xal', 60, 0, 100], ['hardX', 'Çətin bot, faizlə xal', 130, 100, 200]]],
    dost: ['Dostlar və dəvət', [['refNew', 'Dəvətlə gələnə bonus', 50, 0, 500], ['refOld', 'Dəvət edənə bonus', 100, 0, 500], ['refGames', 'Bonus üçün tam oyun', 3, 1, 20], ['refDays', 'Bonus üçün fərqli gün', 2, 1, 14], ['refMonth', 'Ayda bonuslu dəvət', 5, 0, 50], ['giftMax', 'Bir istəkdə ən çox xal', 50, 5, 500], ['giftDay', 'Gündə ala biləcəyi hədiyyə', 100, 5, 1000], ['giftAge', 'Dostluğun yaşı, gün', 3, 0, 60], ['giftGames', 'Hədiyyə üçün tam oyun', 5, 0, 50], ['duel', 'Duel qələbəsi', 25, 0, 200], ['max', 'Ən çox dost', 50, 5, 500]]],
    umumi: ['Ümumi hədlər', [['dayMax', 'Gündəlik xal tavanı', 1200, 50, 10000], ['mission', 'Bir gündəlik tapşırıq', 30, 0, 200], ['codeTry', 'Gündə səhv partnyor kodu', 5, 1, 50], ['leaves', 'Fasilə verən tərk sayı (gündə)', 3, 1, 20], ['coolMin', 'Fasilə, dəqiqə', 30, 0, 1440], ['ttl', 'Oyunun etibarlılığı, dəqiqə', 60, 10, 240]]]
  };
  // damage: gövdəyə bir güllə; rpm: dəqiqədə atış; unlock: ömürlük xal həddi; price: matç daxili pul
  const WEAPONS = {
    p9: { n: 'RM-9 tapança', slot: 2, dmg: 27, rpm: 380, mag: 15, rel: 1.6, spread: .011, kick: .9, auto: 0, price: 0, unlock: 0, zoom: 1.25, gain: 300 },
    s5: { n: 'RM-5 SMQ', slot: 1, dmg: 22, rpm: 780, mag: 30, rel: 2, spread: .017, kick: .75, auto: 1, price: 1200, unlock: 0, zoom: 1.3, gain: 600 },
    q12: { n: 'Qapıaçan', slot: 1, dmg: 15, rpm: 75, mag: 7, rel: 3, spread: .055, kick: 3, auto: 0, pel: 9, price: 1500, unlock: 200, zoom: 1.15, gain: 900 },
    k15: { n: 'RM-15 karabin', slot: 1, dmg: 30, rpm: 660, mag: 30, rel: 2.4, spread: .009, kick: 1, auto: 1, price: 2900, unlock: 500, zoom: 1.5, gain: 300 },
    a7: { n: 'KX-7 avtomat', slot: 1, dmg: 36, rpm: 590, mag: 30, rel: 2.5, spread: .012, kick: 1.35, auto: 1, price: 2700, unlock: 1000, zoom: 1.4, gain: 300 },
    r8: { n: 'SR-8 snayper', slot: 1, dmg: 110, rpm: 42, mag: 5, rel: 3.2, spread: .001, kick: 4, auto: 0, price: 4500, unlock: 2000, zoom: 4.2, gain: 100 }
  };
  const MAPS = { qala: { n: 'Qala', d: 'İçərişəhər ruhunda daş küçələr, günəşli', unlock: 0 }, liman: { n: 'Liman', d: 'Xəzər sahilində konteyner terminalı', unlock: 300 }, metro: { n: 'Metro', d: 'Gecə bağlanmış stansiya, yaxın döyüş', unlock: 900 } };
  // xal qazandıqca özü açılan əşyalar. slot: geyim, vizor, cihaz, boya (silah boyası)
  const BASE = [
    ['g-sehra', 'geyim', 'Səhra', 0, '#C9A077'], ['g-mese', 'geyim', 'Meşə', 150, '#6F7A4A'], ['g-gece', 'geyim', 'Gecə', 400, '#3A3D45'], ['g-qar', 'geyim', 'Qar', 800, '#D9DDE0'], ['g-rima', 'geyim', 'RİMA', 1500, '#5845C7'],
    ['v-tund', 'vizor', 'Tünd vizor', 0, '#20242A'], ['v-turs', 'vizor', 'Turş vizor', 250, '#C7EF1E'], ['v-od', 'vizor', 'Od vizor', 600, '#FF6500'],
    ['c-yox', 'cihaz', 'Yüksüz', 0, ''], ['c-canta', 'cihaz', 'Arxa çantası', 100, '#4B4A3E'], ['c-radio', 'cihaz', 'Rabitə dəsti', 350, '#2B2E33'], ['c-serf', 'cihaz', 'Şərf', 700, '#B95D50'],
    ['b-qara', 'boya', 'Qara metal', 0, '#26282B'], ['b-qum', 'boya', 'Qum', 200, '#A98C62'], ['b-turs', 'boya', 'Turş', 550, '#B4DC10'], ['b-benov', 'boya', 'Bənövşə', 1200, '#5845C7']
  ].map(([id, slot, n, unlock, color]) => ({ id, slot, n, unlock, color }));
  const SLOTS = { geyim: 'Geyim', vizor: 'Vizor', cihaz: 'Avadanlıq', boya: 'Silah boyası' };
  const RANKS = [[0, 'Yeni gələn'], [300, 'Lobbi adamı'], [900, 'Beşinci'], [2000, 'Heyət üzvü'], [4500, 'Usta'], [9000, 'Əfsanə']];
  const rank = life => { let r = RANKS[0], nx = null; for (const q of RANKS) if (life >= q[0]) r = q; else { nx = q; break } return { n: r[1], from: r[0], next: nx && nx[0], nextN: nx && nx[1] } };
  const MISSIONS = [['m1', 'Yaşıl kresloda bir dəfə otur', 'kreslo', 1], ['m2', 'Bir yolda ən azı 4 düyün yığ', 'knots4', 1], ['m3', 'Bir Raund oyununda 15 rəqib vur', 'kills', 15], ['m4', 'Bir Raund matçını qazan', 'wins', 1], ['m5', 'Bombanı iki dəfə qur və ya zərərsizləşdir', 'obj', 2], ['m6', 'Beş baş atışı et', 'heads', 5]];
  const defaults = () => { const c = {}; for (const g in SCHEMA) { c[g] = {}; for (const [k, , d] of SCHEMA[g][1]) c[g][k] = d } c.w = {}; for (const k in WEAPONS) c.w[k] = { dmg: WEAPONS[k].dmg, rpm: WEAPONS[k].rpm, price: WEAPONS[k].price, unlock: WEAPONS[k].unlock }; c.m = {}; for (const k in MAPS) c.m[k] = { on: 1, unlock: MAPS[k].unlock }; return c };

  // ---------- SHA-256: partnyor kodları açıq saxlanmır ----------
  const sha = s => {
    const b = [...unescape(encodeURIComponent(s))].map(c => c.charCodeAt(0)), n = b.length * 8, K = [], H = []; let p = 2, cnt = 0; const fr = x => (x - Math.floor(x)) * 4294967296 | 0;
    while (cnt < 64) { let ok = 1; for (let i = 2; i * i <= p; i++) if (p % i === 0) { ok = 0; break } if (ok) { if (cnt < 8) H.push(fr(Math.sqrt(p))); K.push(fr(Math.cbrt(p))); cnt++ } p++ }
    b.push(128); while (b.length % 64 !== 56) b.push(0); for (let i = 7; i >= 0; i--) b.push(i > 3 ? 0 : n >>> i * 8 & 255);
    const rot = (x, k) => x >>> k | x << 32 - k;
    for (let o = 0; o < b.length; o += 64) { const w = []; for (let i = 0; i < 64; i++) w[i] = i < 16 ? b[o + i * 4] << 24 | b[o + i * 4 + 1] << 16 | b[o + i * 4 + 2] << 8 | b[o + i * 4 + 3] : (rot(w[i - 2], 17) ^ rot(w[i - 2], 19) ^ w[i - 2] >>> 10) + w[i - 7] + (rot(w[i - 15], 7) ^ rot(w[i - 15], 18) ^ w[i - 15] >>> 3) + w[i - 16] | 0; let [a, B, c, d, e, f, g, h] = H; for (let i = 0; i < 64; i++) { const t = h + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + (e & f ^ ~e & g) + K[i] + w[i] | 0, u = (rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + (a & B ^ a & c ^ B & c) | 0; h = g; g = f; f = e; e = d + t | 0; d = c; c = B; B = a; a = t + u | 0 } [a, B, c, d, e, f, g, h].forEach((v, i) => H[i] = H[i] + v | 0) }
    return H.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
  };

  // ---------- nəticə yoxlaması ----------
  class Bad extends Error { }
  const need = (ok, why) => { if (!ok) throw new Bad(why) };
  const num = (v, lo, hi, why) => { need(typeof v === 'number' && isFinite(v) && v >= lo && v <= hi, why); return v };
  const courses = {};
  const course = d => courses[d] || (Object.keys(courses).length > 6 && Object.keys(courses).forEach(k => delete courses[k]), courses[d] = Course.make(d));

  function judgeKreslo(run, r, elapsed) {
    const c = run.cfg, W = course(run.day), tr = r.trace;
    need(r.done === true, 'Yol sona çatmayıb');
    const t = num(r.t, c.minTime, run.ttl * 60, 'Keçid vaxtı mümkün deyil'); need(t <= elapsed + 3, 'Oyun vaxtı real vaxtdan çoxdur');
    // uzun fasilə vaxt bonusunu saxlamasın: 60 saniyədən artıq fasilə vaxta yazılır
    const rated = Math.max(t, elapsed - 60);
    need(Array.isArray(tr) && tr.length >= t * 2 * .85 && tr.length <= t * 2 * 1.15 + 6, 'Hərəkət izi natamamdır');
    const vmax = (c.speed || 8) + 2.8 + (run.char === 'raser' ? 6 : 0); let jumps = 0, stage = 0, far = 0;
    for (let i = 0; i < tr.length; i++) {
      const q = tr[i]; need(Array.isArray(q) && q.length === 4 && q.every(v => typeof v === 'number' && isFinite(v)), 'Hərəkət izi pozulub');
      if (i) { const p = tr[i - 1], dt = q[0] - p[0]; need(dt > .3 && dt < .8, 'İzin vaxtı pozulub'); const d = Math.hypot(q[1] - p[1], q[3] - p[3]); if (d > vmax * dt + 1.2) { jumps++; need(q[3] >= p[3] - 1.5, 'İrəli sıçrayış aşkarlandı') } }
      const k = W.checks[stage + 1]; if (k && Math.abs(q[3] - k.z) < 6 && Math.abs(q[1] - k.x) < 6.5 && q[2] > k.y - 2) stage++; far = Math.min(far, q[3]);
      if (W.checks[stage + 1]) need(q[3] > W.checks[stage + 1].z - 8, 'Mərhələ ötürülüb');
    }
    need(stage === W.checks.length - 1, 'Bütün mərhələlər keçilməyib');
    const e = tr[tr.length - 1]; need(Math.hypot(e[1] - W.end.x, e[3] - W.end.z) < 7, 'Kresloya çatılmayıb');
    const falls = num(r.falls, 0, 99, 'Yıxılma sayı səhvdir'); need(jumps <= falls + (r.soft || 0) && (r.soft || 0) <= (run.easy ? 99 : run.char === 'kapitan' ? 2 : 0), 'Gizlədilmiş yıxılma var'); need(falls < c.lives, 'Can qalmayıb');
    const seen = new Set, near = (o, R) => tr.some((q, i) => { const p = tr[i - 1] || q, vx = q[1] - p[1], vz = q[3] - p[3], l = vx * vx + vz * vz; if (l > 120) return Math.hypot(o.x - q[1], o.z - q[3]) < R; const u = l ? Math.max(0, Math.min(1, ((o.x - p[1]) * vx + (o.z - p[3]) * vz) / l)) : 0; return Math.hypot(o.x - p[1] - vx * u, o.z - p[3] - vz * u) < R });
    let chips = 0, knots = 0; need(Array.isArray(r.items) && r.items.length <= W.items.length, 'Yığılan əşyalar səhvdir');
    for (const id of r.items) { const o = W.items[id]; need(o && !seen.has(id), 'Təkrar və ya saxta əşya'); seen.add(id); need(near(o, (o.s ? 5.5 : 3.6) + (run.char === 'snayper' && o.k === 'c' ? 3.4 : 0)), 'Əşyanın yanından keçilməyib'); o.k === 'k' ? knots++ : chips++ }
    const rows = [['Çips', chips * c.chip], ['Düyün', knots * c.knot + (knots === 6 ? c.allKnots : 0)], ['Kreslo', c.finish], ['Vaxt', Math.max(0, Math.round(c.timeMax * Math.min(1, (c.par - rated) / 120)))]];
    if (!falls) rows.push(['Təmiz oyun', c.clean]); else rows.push([`Yıxılma, ${falls} dəfə`, -falls * c.fallLoss]);
    let s = Math.max(0, rows.reduce((a, b) => a + b[1], 0)); if (run.char === 'sen') { const x = Math.round(s * .1); rows.push(['Beşinci, +10%', x]); s += x } if (run.easy) { const x = Math.round(s * c.easyCut / 100); rows.push(['Rahat rejim', -x]); s -= x }
    return { pts: s, rows, flags: [], win: true, m: { kreslo: 1, knots4: knots >= 4 ? 1 : 0 }, t: rated, chips, knots, falls };
  }

  function judgeRaund(run, r, elapsed) {
    const c = run.cfg, w = run.w, flags = [];
    need(r.done === true && Array.isArray(r.rounds), 'Matç sona çatmayıb');
    const wins = r.rounds.filter(x => x.w).length, loss = r.rounds.length - wins; need(Math.max(wins, loss) === c.win && Math.min(wins, loss) < c.win && !!r.rounds[r.rounds.length - 1].w === (wins === c.win), 'Matçın hesabı uyğun gəlmir');
    let total = 0, kills = 0, heads = 0, deaths = 0, obj = 0;
    for (const q of r.rounds) {
      const t = num(q.t, 2, c.roundTime + c.bombTime + 15, 'Raund vaxtı mümkün deyil'); total += t; need(Array.isArray(q.k) && q.k.length <= 5, 'Bir raundda beşdən çox rəqib yoxdur'); let last = -9;
      for (const k of q.k) { const g = w[k.g]; need(g && run.guns.includes(k.g), 'Açılmamış silah istifadə olunub'); num(k.t, last, t + 1, 'Atış ardıcıllığı pozulub'); num(k.d, 0, 130, 'Məsafə mümkün deyil'); const n = Math.ceil(100 / (g.dmg * (g.pel || 1) * (k.h ? 4 : 1))); if (last >= 0) need(k.t - last >= Math.min(1, n * 60 / g.rpm) * .55 - .02, 'Silah bu sürətlə ata bilməz'); last = k.t; kills++; if (k.h) heads++ }
      if (q.dead) deaths++; if (q.o) { need(q.o <= 2, 'Obyekt sayı səhvdir'); obj += q.o }
    }
    need(total <= elapsed + 5, 'Matç vaxtı real vaxtdan çoxdur'); need(total >= r.rounds.length * 4, 'Matç mümkün olandan tez bitib');
    const shots = num(r.shots, 0, 1e5, 'Atış sayı səhvdir'), hits = num(r.hits, 0, 1e5, 'Dəymə sayı səhvdir'); need(hits <= shots * 9 && kills <= hits, 'Atış və nəticə uyğun gəlmir');
    if (shots > 40 && r.hitShots / shots > .85) flags.push('Dəqiqlik 85%-dən yüksəkdir'); if (kills >= 10 && heads / kills > .8) flags.push('Baş atışı 80%-dən çoxdur'); if (r.rounds.length >= 4 && kills / r.rounds.length > 4.2) flags.push('Demək olar bütün rəqibləri tək vurub');
    const won = wins === c.win, rows = [[`Rəqib, ${kills}`, kills * c.kill], [`Baş atışı, ${heads}`, heads * c.head], ['Bomba işi', obj * c.obj], [`Raund qələbəsi, ${wins}`, wins * c.round]]; if (won) rows.push(['Matç qələbəsi', c.match]); if (deaths) rows.push([`Ölüm, ${deaths} dəfə`, -deaths * c.death]);
    let s = Math.max(0, rows.reduce((a, b) => a + b[1], 0)); const f = run.diff === 'asan' ? c.easyX : run.diff === 'cetin' ? c.hardX : 100; if (f !== 100) { const x = Math.round(s * (f - 100) / 100); rows.push([run.diff === 'asan' ? 'Asan botlar' : 'Çətin botlar', x]); s += x } if (!won) { const x = Math.round(s * c.lossCut / 100); rows.push(['Məğlubiyyət', -x]); s -= x }
    return { pts: s, rows, flags, win: won, m: { kills, heads, obj, wins: won ? 1 : 0 }, t: total, score: wins + ':' + loss, kills, heads, deaths };
  }

  // ---------- əsas ----------
  function Core(S, opt = {}) {
    const rnd = opt.rand || Math.random; let now = opt.now || Date.now;
    S.cfg = merge(defaults(), S.cfg); for (const k of ['users', 'runs', 'codes', 'duels', 'gifts']) S[k] ||= {}; S.bonus ||= []; S.reviews ||= [];
    function merge(a, b) { for (const k in b || {}) a[k] = a[k] && typeof a[k] === 'object' ? merge(a[k], b[k]) : b[k]; return a }
    const id = (n = 10) => { let s = ''; while (s.length < n) s += 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(rnd() * 31)]; return s };
    const U = u => { need(S.users[u], 'İstifadəçi tapılmadı'); return S.users[u] };
    const today = () => bakuDate(now());
    const day = u => u.days[today()] ||= { k: 0, r: 0, n: 0, leave: 0, sum: 0, gift: 0, miss: 0, m: {}, md: [] };
    const led = (u, cur, a, n) => { if (!a) return; u[cur] += a; u.led.unshift({ t: now(), c: cur, a, n }); if (u.led.length > 120) { const o = u.led.splice(100); for (const e of o) u.old[e.c] = (u.old[e.c] || 0) + e.a } };
    const earn = (u, a, n) => { const d = day(u), x = Math.max(0, Math.min(a, S.cfg.umumi.dayMax - d.sum)); d.sum += x; u.life += x; led(u, 'bal', x, n); return x };
    const W = () => { const o = {}; for (const k in WEAPONS) o[k] = { ...WEAPONS[k], ...S.cfg.w[k] }; return o };
    const live = b => { const d = today(); return b.on !== false && (!b.from || b.from <= d) && (!b.to || d <= b.to) };
    const items = () => [...BASE, ...S.bonus.map(b => ({ ...b, bonus: 1 }))];
    const owned = (u, it) => it.bonus ? u.inv.includes(it.id) : u.life >= it.unlock || u.inv.includes(it.id);
    const guns = u => Object.keys(WEAPONS).filter(k => u.life >= S.cfg.w[k].unlock).concat(S.bonus.filter(b => b.slot === 'silah' && u.inv.includes(b.id) && u.life >= S.cfg.w[b.base].unlock).map(b => b.base));
    const friend = (a, b) => { need(S.users[a].friends[b] && S.users[b].friends[a], 'Bu oyunçu dost siyahında deyil'); return S.users[a].friends[b] };
    const note = (u, x) => { u.notes.unshift({ t: now(), x }); u.notes.length = Math.min(u.notes.length, 20) };

    const A = {
      join(uid, { nick } = {}) {
        if (!S.users[uid]) { let c; do c = id(6); while (Object.values(S.users).some(u => u.code === c)); S.users[uid] = { id: uid, nick: '', code: c, created: now(), bal: 0, life: 0, px: 0, games: 0, gdays: [], days: {}, inv: [], eq: { geyim: 'g-sehra', vizor: 'v-tund', cihaz: 'c-yox', boya: 'b-qara', gun: 's5' }, body: { h: 1, w: 1 }, friends: {}, inbox: [], block: [], ref: null, refs: [], hist: [], led: [], old: {}, notes: [], cool: 0, bad: { d: '', n: 0 }, terms: 0 } }
        if (nick !== undefined) S.users[uid].nick = String(nick).trim().slice(0, 18); return S.users[uid];
      },
      terms(uid) { U(uid).terms = now() },
      look(uid, { eq = {}, body }) {
        const u = U(uid); for (const s in eq) { if (s === 'gun') { need(guns(u).includes(eq.gun), 'Silah hələ açılmayıb'); u.eq.gun = eq.gun; continue } const it = items().find(i => i.id === eq[s] && i.slot === s); need(it && owned(u, it), 'Bu əşya hələ açılmayıb'); u.eq[s] = it.id }
        if (body) u.body = { h: Math.max(.94, Math.min(1.06, +body.h || 1)), w: Math.max(.9, Math.min(1.15, +body.w || 1)) };
      },
      // Hər xallı oyun serverin verdiyi birdəfəlik nömrə ilə başlayır
      start(uid, a) {
        const u = U(uid), g = a.game, c = S.cfg[g]; need(g === 'kreslo' || g === 'raund', 'Oyun tapılmadı'); need(c.on, 'Oyun müvəqqəti bağlıdır'); need(u.terms, 'Əvvəlcə qaydaları qəbul et'); need(u.cool <= now(), 'Matçları tərk etdiyin üçün fasilədəsən');
        for (const r of Object.values(S.runs)) if (r.uid === uid && r.st === 'open') A.leave(uid, { id: r.id });
        const run = { id: id(16), uid, game: g, at: now(), day: today(), st: 'open', cfg: clone(c), ttl: S.cfg.umumi.ttl };
        if (g === 'kreslo') { need(['kapitan', 'raser', 'snayper', 'joker', 'sen'].includes(a.char), 'Personaj səhvdir'); run.char = a.char; run.easy = !!a.easy }
        else { need(MAPS[a.map] && S.cfg.m[a.map].on, 'Xəritə bağlıdır'); need(u.life >= S.cfg.m[a.map].unlock || a.duel, 'Xəritə hələ açılmayıb'); run.map = a.map; run.diff = ['asan', 'normal', 'cetin'].includes(a.diff) ? a.diff : 'normal'; run.guns = guns(u); run.w = W() }
        if (a.duel) { const d = S.duels[a.duel]; need(d && d.st === 'on' && (d.a === uid || d.b === uid) && d.res[uid] === undefined && now() < d.exp, 'Duel aktiv deyil'); need(d.game === g && (g === 'kreslo' || d.map === a.map), 'Duel başqa oyun üçündür'); run.duel = d.id; run.diff = 'normal'; if (g === 'kreslo') { run.easy = false; run.day = d.day } d.res[uid] = null }
        S.runs[run.id] = run; return { id: run.id, cfg: run.cfg, day: run.day, guns: run.guns, w: run.w, diff: run.diff, duel: run.duel };
      },
      // Yarımçıq oyun: xal yoxdur. Atıcı matçı tərk edəndə kartdan cərimə tutulur.
      leave(uid, { id: i }) {
        const u = U(uid), r = S.runs[i]; if (!r || r.uid !== uid || r.st !== 'open') return { fine: 0 }; r.st = 'left'; let fine = 0;
        if (r.game === 'raund') { const d = day(u); d.leave++; fine = Math.min(u.bal, r.cfg.leave); led(u, 'bal', -fine, 'Matçı tərk etmə'); if (d.leave >= S.cfg.umumi.leaves) { u.cool = now() + S.cfg.umumi.coolMin * 6e4; note(u, `Bu gün ${d.leave} matç tərk edilib. ${S.cfg.umumi.coolMin} dəqiqə fasilə.`) } }
        u.hist.unshift({ t: now(), g: r.game, map: r.map, st: 'Yarımçıq', p: -fine }); u.hist.length = Math.min(30, u.hist.length); if (r.duel) settle(S.duels[r.duel], uid, 0); return { fine };
      },
      finish(uid, rep) {
        const u = U(uid), r = S.runs[rep.id]; need(r && r.uid === uid, 'Oyun nömrəsi sənin deyil'); need(r.st === 'open', 'Bu oyunun nəticəsi artıq yazılıb'); const el = (now() - r.at) / 1000;
        r.st = 'used'; const H = { t: now(), g: r.game, map: r.map }; let v;
        try { need(el <= r.ttl * 60, 'Oyunun vaxtı keçib'); v = r.game === 'kreslo' ? judgeKreslo(r, rep, el) : judgeRaund(r, rep, el) }
        catch (e) { if (!(e instanceof Bad)) e = new Bad('Nəticə oxunmadı'); r.st = 'bad'; r.why = e.message; u.hist.unshift({ ...H, st: 'Qəbul olunmadı: ' + e.message, p: 0 }); if (r.duel) settle(S.duels[r.duel], uid, 0); return { ok: false, why: e.message, gain: 0, bal: u.bal, rows: [] } }
        u.hist.unshift(Object.assign(H, { st: v.score ? (v.win ? 'Qələbə ' : 'Məğlubiyyət ') + v.score : 'Kreslo', p: 0, sc: v.pts })); u.hist.length = Math.min(30, u.hist.length); r.v = { pts: v.pts, flags: v.flags };
        if (v.flags.length) { r.st = 'review'; H.st += ', yoxlanılır'; S.reviews.push({ id: r.id, uid, nick: u.nick, g: r.game, pts: v.pts, flags: v.flags, t: now(), m: v.m }); S.reviews = S.reviews.slice(-100); return { ok: true, held: true, gain: 0, bal: u.bal, rows: v.rows, pts: v.pts, why: v.flags.join('. ') } }
        const gain = grant(u, r, v); H.p = gain.gain; return { ok: true, rows: v.rows, pts: v.pts, win: v.win, bal: u.bal, ...gain };
      },
      // ---------- partnyor xalı (PX) ----------
      redeem(uid, { code }) {
        const u = U(uid), d = today(); if (u.bad.d !== d) u.bad = { d, n: 0 }; need(u.bad.n < S.cfg.umumi.codeTry, 'Bu gün çox səhv kod yazılıb, sabah yoxla');
        const h = sha(String(code).toUpperCase().replace(/[^A-Z0-9]/g, '')), c = S.codes[h]; if (!c) { u.bad.n++; throw new Bad('Belə kod yoxdur') } need(!c.by && !(u.used ||= []).includes(h.slice(0, 16)), 'Kod artıq istifadə olunub'); need(c.exp >= d, 'Kodun vaxtı bitib'); need(!c.uid || c.uid === uid, 'Kod başqa oyunçuya verilib');
        c.by = uid; c.at = now(); u.used.push(h.slice(0, 16)); led(u, 'px', c.val, 'Partnyor kodu, ' + c.partner); return { val: c.val, partner: c.partner };
      },
      buy(uid, { item }) {
        const u = U(uid), b = S.bonus.find(x => x.id === item); need(b && live(b), 'Bonus aktiv deyil'); need(!u.inv.includes(b.id), 'Bu bonus artıq səndədir'); need(!b.stock || (b.sold || 0) < b.stock, 'Bonus bitib'); need(u.px >= b.px, `${b.px - u.px} partnyor xalı çatmır`);
        led(u, 'px', -b.px, 'Bonus: ' + b.n); u.inv.push(b.id); b.sold = (b.sold || 0) + 1;
      },
      // ---------- dostlar ----------
      addFriend(uid, { code }) {
        const u = U(uid), f = Object.values(S.users).find(x => x.code === String(code).trim().toUpperCase()); need(f, 'Bu kodla oyunçu yoxdur'); need(f.id !== uid, 'Öz kodunu yaza bilməzsən'); need(!u.friends[f.id], 'Artıq dostsunuz'); need(!f.block.includes(uid) && !u.block.includes(f.id), 'İstək göndərmək olmur'); need(Object.keys(u.friends).length < S.cfg.dost.max, 'Dost siyahısı doludur');
        if (u.inbox.includes(f.id)) return A.answerFriend(uid, { from: f.id, ok: true }); need(!f.inbox.includes(uid), 'İstək artıq göndərilib'); need(f.inbox.length < 30, 'Oyunçunun istək qutusu doludur'); f.inbox.push(uid); return { to: f.id };
      },
      answerFriend(uid, { from, ok }) { const u = U(uid), f = U(from); need(u.inbox.includes(from), 'İstək tapılmadı'); u.inbox = u.inbox.filter(x => x !== from); if (ok) { u.friends[from] = f.friends[uid] = { at: now(), duel: '' }; note(f, u.nick + ' dostluğu qəbul etdi') } },
      removeFriend(uid, { fid, block }) { const u = U(uid), f = U(fid); delete u.friends[fid]; delete f.friends[uid]; if (block && !u.block.includes(fid)) u.block.push(fid) },
      // Dəvət kodu bir dəfə, yeni hesabda yazılır. Bonus yalnız dəvət olunan həqiqətən oynayandan sonra gəlir.
      useRef(uid, { code }) { const u = U(uid), f = Object.values(S.users).find(x => x.code === String(code).trim().toUpperCase()); need(f, 'Dəvət kodu tapılmadı'); need(f.id !== uid, 'Öz kodunu yaza bilməzsən'); need(!u.ref, 'Dəvət kodu artıq yazılıb'); need(now() - u.created < 7 * DAY && u.games < 3, 'Dəvət kodu yalnız yeni oyunçular üçündür'); need(f.created <= u.created, 'Dəvət edən hesab səndən əvvəl açılmalıdır'); need(f.ref !== uid, 'Qarşılıqlı dəvət olmaz'); need(!opt.sameDevice || !opt.sameDevice(uid, f.id), 'Eyni cihazdan dəvət sayılmır'); u.ref = f.id; f.refs.push({ id: uid, t: now(), paid: 0 }) },
      ask(uid, { fid, amt }) { const u = U(uid), f = U(fid), c = S.cfg.dost; friend(uid, fid); amt = Math.floor(num(+amt, 1, c.giftMax, `Bir istək ən çox ${c.giftMax} xaldır`)); giftOk(u, f); need(!Object.values(S.gifts).some(g => g.to === uid && g.from === fid && g.st === 'open'), 'Bu dostda açıq istəyin var'); need((day(u).gift || 0) + amt <= c.giftDay, 'Gündəlik hədiyyə həddi dolub'); const g = { id: id(), to: uid, from: fid, amt, t: now(), st: 'open' }; S.gifts[g.id] = g; note(f, `${u.nick} ${amt} xal istəyir`); return g },
      answerGift(uid, { id: i, ok }) { const g = S.gifts[i], f = U(uid); need(g && g.from === uid && g.st === 'open', 'İstək tapılmadı'); if (!ok) { g.st = 'no'; return } need(now() - g.t < 7 * DAY, 'İstəyin vaxtı keçib'); const u = U(g.to); friend(uid, g.to); giftOk(u, f); need(f.bal >= g.amt, 'Kartında bu qədər xal yoxdur'); const d = day(u); need((d.gift || 0) + g.amt <= S.cfg.dost.giftDay, 'Dostunun gündəlik həddi dolub'); d.gift = (d.gift || 0) + g.amt; g.st = 'ok'; led(f, 'bal', -g.amt, 'Hədiyyə: ' + u.nick); led(u, 'bal', g.amt, 'Dostdan: ' + f.nick); note(u, `${f.nick} sənə ${g.amt} xal göndərdi`) },
      duel(uid, { fid, game, map }) { const u = U(uid); friend(uid, fid); need(game === 'kreslo' || MAPS[map] && S.cfg.m[map].on, 'Xəritə səhvdir'); need(Object.values(S.duels).filter(d => d.a === uid && d.st !== 'end' && now() < d.exp).length < 5, 'Beş açıq duelin var'); const d = { id: id(), a: uid, b: fid, game, map: map || '', day: today(), at: now(), exp: now() + 2 * DAY, st: 'ask', res: {} }; S.duels[d.id] = d; note(U(fid), u.nick + ' səni duelə çağırır'); return d },
      answerDuel(uid, { id: i, ok }) { const d = S.duels[i]; need(d && d.b === uid && d.st === 'ask' && now() < d.exp, 'Duel tapılmadı'); d.st = ok ? 'on' : 'end' },
      seen(uid) { U(uid).notes = [] }
    };
    const giftOk = (u, f) => { const c = S.cfg.dost, fr = u.friends[f.id]; need(now() - fr.at >= c.giftAge * DAY, `Dostluğunuz ən azı ${c.giftAge} günlük olmalıdır`); need(u.games >= c.giftGames && f.games >= c.giftGames, `Hər ikiniz ən azı ${c.giftGames} tam oyun bitirməlisiniz`) };
    function grant(u, r, v) {
      const d = day(u); let raw = v.pts, why = '';
      if (r.game === 'kreslo') { raw = Math.max(0, v.pts - d.k); if (!raw) why = 'Bu günkü rekordun daha yüksəkdir'; d.k = Math.max(d.k, v.pts); if (raw) { d.kt = v.t } } else { d.n++; if (d.n > S.cfg.raund.dayMatches) { raw = 0; why = 'Bu günün xallı matçları bitib' } else d.r += v.pts }
      const gain = earn(u, raw, r.game === 'kreslo' ? 'Beşinci Kreslo' : 'Bir Raund, ' + MAPS[r.map].n); if (gain < raw) why = 'Gündəlik xal tavanına çatmısan'; u.games++; if (!u.gdays.includes(today())) u.gdays.push(today());
      const done = []; for (const k in v.m) d.m[k] = (d.m[k] || 0) + v.m[k]; for (const m of missions()) if (!d.md.includes(m.id) && (d.m[m.k] || 0) >= m.n) { d.md.push(m.id); const x = earn(u, S.cfg.umumi.mission, 'Tapşırıq: ' + m.t); done.push([m.t, x]) }
      if (r.duel) settle(S.duels[r.duel], u.id, v.pts); referral(u); return { gain, why, missions: done, bal: u.bal };
    }
    function settle(d, uid, pts) { if (!d || d.st !== 'on') return; d.res[uid] = pts; const o = d.a === uid ? d.b : d.a; if (typeof d.res[o] !== 'number') return; d.st = 'end'; const a = d.res[d.a], b = d.res[d.b]; d.win = a === b ? '' : a > b ? d.a : d.b; if (!d.win || !Math.max(a, b)) return; const w = S.users[d.win], l = d.win === d.a ? d.b : d.a, f = w.friends[l]; if (!f) return; const dd = today(); if (f.duel === dd || !(Math.min(a, b) > 0)) return; f.duel = dd; const back = S.users[l].friends[d.win]; if (back) back.duel = dd; earn(w, S.cfg.dost.duel, 'Duel qələbəsi: ' + S.users[l].nick); note(w, 'Duel qələbəsi yazıldı') }
    function referral(u) { if (!u.ref || u.refPaid) return; const c = S.cfg.dost, f = S.users[u.ref]; if (u.games < c.refGames || u.gdays.length < c.refDays) return; u.refPaid = 1; earn(u, c.refNew, 'Dəvət bonusu'); const e = f && f.refs.find(x => x.id === u.id), mon = today().slice(0, 7); if (!e || f.refs.filter(x => x.paid && bakuDate(x.paid).slice(0, 7) === mon).length >= c.refMonth) return; e.paid = now(); earn(f, c.refOld, 'Dəvət: ' + u.nick); note(f, `${u.nick} oynadı, dəvət bonusun yazıldı`) }
    const missions = (d = today()) => { const R = Course.rngOf('m' + d), a = [...MISSIONS], o = []; while (o.length < 3) o.push(a.splice(Math.floor(R() * a.length), 1)[0]); return o.map(([i, t, k, n]) => ({ id: i, t, k, n })) };

    const ADM = {
      cfg({ g, k, v }) { v = +v; if (g === 'w') { need(S.cfg.w[k[0]] && k[1] in S.cfg.w[k[0]], 'Silah səhvdir'); S.cfg.w[k[0]][k[1]] = num(v, k[1] === 'dmg' || k[1] === 'rpm' ? 1 : 0, 1e5, 'Rəqəm səhvdir') } else if (g === 'm') { need(S.cfg.m[k[0]], 'Xəritə səhvdir'); S.cfg.m[k[0]][k[1]] = num(v, 0, 1e6, 'Rəqəm səhvdir') } else { const f = SCHEMA[g] && SCHEMA[g][1].find(x => x[0] === k); need(f, 'Ayar tapılmadı'); S.cfg[g][k] = num(v, f[3], f[4], `${f[1]}: ${f[3]} – ${f[4]} arası olmalıdır`) } },
      reset({ g }) { S.cfg[g] = defaults()[g] },
      bonus(b) { need(b.n && b.partner, 'Ad və partnyor lazımdır'); need(['geyim', 'vizor', 'boya', 'silah'].includes(b.slot), 'Növ səhvdir'); num(b.px, 1, 1e6, 'Qiymət səhvdir'); const o = { id: b.id || 'x' + id(6), n: String(b.n).slice(0, 30), partner: String(b.partner).slice(0, 40), slot: b.slot, base: WEAPONS[b.base] ? b.base : 'k15', color: /^#[0-9a-f]{6}$/i.test(b.color) ? b.color : '#FF6500', px: Math.floor(b.px), stock: Math.max(0, Math.floor(b.stock) || 0), from: b.from || '', to: b.to || '', on: b.on !== false }; const e = S.bonus.find(x => x.id === o.id); if (e) Object.assign(e, o); else S.bonus.push(o); return o },
      nick({ uid }) { const u = U(uid); u.nick = 'Oyunçu ' + id(4); note(u, 'Ləqəbin admin tərəfindən dəyişdirildi') },
      adjust({ uid, a, n }) { const u = U(uid); a = Math.trunc(num(+a, -1e6, 1e4, 'Rəqəm səhvdir')); need(a && n && String(n).trim().length > 2, 'Xal və səbəb lazımdır'); a = Math.max(a, -u.bal); led(u, 'bal', a, 'Admin: ' + String(n).trim().slice(0, 80)); if (a < 0) u.life = Math.max(0, u.life + a); note(u, `Kartında düzəliş: ${a} xal. ${String(n).trim().slice(0, 80)}`) },
      delBonus({ id: i }) { const b = S.bonus.find(x => x.id === i); need(b, 'Bonus tapılmadı'); if (b.sold) b.on = false; else S.bonus = S.bonus.filter(x => x !== b) },
      codes({ n, val, partner, exp }) { n = num(Math.floor(+n), 1, 200, 'Bir dəfəyə 1–200 kod'); val = num(Math.floor(+val), 1, 1e5, 'Xal səhvdir'); need(partner && /^\d{4}-\d\d-\d\d$/.test(exp), 'Partnyor və bitmə tarixi lazımdır'); const out = []; for (let i = 0; i < n; i++) { const c = id(12); S.codes[sha(c)] = { val, partner: String(partner).slice(0, 40), exp }; out.push(c.replace(/(.{4})(?=.)/g, '$1-')) } return out },
      review({ id: i, ok }) { const q = S.reviews.find(x => x.id === i), r = S.runs[i]; need(q && r && r.st === 'review', 'Nəticə tapılmadı'); S.reviews = S.reviews.filter(x => x !== q); const u = U(q.uid); if (ok) { const g = grant(u, r, { pts: q.pts, m: q.m, t: 0 }); r.st = 'ok'; note(u, `Yoxlama bitdi: +${g.gain} xal`) } else { r.st = 'bad'; if (r.duel) settle(S.duels[r.duel], u.id, 0); note(u, 'Yoxlama bitdi: nəticə ləğv olundu') } }
    };
    // Oyunçunun gördüyü hər şey. Başqasının balansı və kodların özü bura düşmür.
    const view = (uid, adm) => {
      const u = U(uid), who = i => { const x = S.users[i]; return x ? { id: i, nick: x.nick || 'Adsız', life: x.life, rank: rank(x.life).n } : { id: i, nick: 'Silinmiş hesab', life: 0, rank: '' } }, d = day(u), td = today(), w = W();
      const me = { ...u, friends: undefined, block: undefined, bad: undefined, used: undefined, dev: undefined, days: { [td]: d } };
      return clone({ me, reviews: adm ? S.reviews : undefined, today: td, now: now(), cfg: S.cfg, rank: rank(u.life), weapons: Object.keys(w).map(k => ({ id: k, ...w[k], open: guns(u).includes(k) })), maps: Object.keys(MAPS).map(k => ({ id: k, ...MAPS[k], ...S.cfg.m[k], open: u.life >= S.cfg.m[k].unlock })), items: items().filter(i => !i.bonus || live(i) || u.inv.includes(i.id)).map(i => ({ ...i, own: owned(u, i) })), missions: missions().map(m => ({ ...m, have: Math.min(m.n, d.m[m.k] || 0), done: d.md.includes(m.id) })),
        friends: Object.keys(u.friends).map(f => ({ ...who(f), at: u.friends[f].at, duelToday: u.friends[f].duel === td, giftDay: u.friends[f].at + S.cfg.dost.giftAge * DAY })), inbox: u.inbox.map(who), gifts: Object.values(S.gifts).filter(g => g.st === 'open' && (g.from === uid || g.to === uid)).map(g => ({ ...g, fromU: who(g.from), toU: who(g.to), mine: g.to === uid })), duels: Object.values(S.duels).filter(x => x.a === uid || x.b === uid).sort((a, b) => b.at - a.at).slice(0, 12).map(x => { const o = x.a === uid ? x.b : x.a; return { ...x, res: undefined, mine: x.a === uid, foe: who(o), my: x.res[uid] ?? null, their: x.st === 'end' ? x.res[o] ?? null : null, played: uid in x.res, dead: x.st !== 'end' && now() > x.exp } }),
        top: S.top || Object.values(S.users).filter(x => x.life > 0).map(x => ({ nick: x.nick || 'Adsız', total: x.life, day: td, dayPts: x.days[td]?.sum || 0, me: x.id === uid })).sort((a, b) => b.total - a.total).slice(0, 100) })
    };
    // Balans jurnalla uyğun gəlməlidir
    const audit = uid => { const u = U(uid), s = { bal: u.old.bal || 0, px: u.old.px || 0 }; for (const e of u.led) s[e.c] += e.a; return s.bal === u.bal && s.px === u.px && u.bal >= 0 && u.px >= 0 };
    const clean = () => { const t = now(); for (const k in S.runs) { const r = S.runs[k]; if (r.st !== 'open') { delete r.cfg; delete r.w; delete r.guns } if (r.st === 'open' && t - r.at > r.ttl * 6e4) r.st = 'old'; if (r.st !== 'open' && r.st !== 'review' && t - r.at > 2 * DAY) delete S.runs[k] } for (const u of Object.values(S.users)) for (const d of Object.keys(u.days).sort().slice(0, -40)) delete u.days[d]; for (const o of [S.gifts, S.duels]) for (const k in o) if (t - (o[k].t || o[k].at) > 10 * DAY) delete o[k] };
    return { S, view, do: (uid, f, a = {}) => { need(Object.hasOwn(A, f), 'Əmr tapılmadı'); return A[f](uid, a) }, admin: (f, a = {}) => { need(Object.hasOwn(ADM, f), 'Əmr tapılmadı'); return ADM[f](a) }, audit, clean, items, owned, guns, weapons: W, missions, live, today, day, course, setNow: f => now = f };
  }
  Object.assign(Core, { SCHEMA, WEAPONS, MAPS, SLOTS, RANKS, BASE, rank, defaults, sha, bakuDate, Bad });
  if (typeof module === 'object' && module.exports) module.exports = Core; else root.Core = Core;
})(typeof globalThis === 'object' ? globalThis : this);
