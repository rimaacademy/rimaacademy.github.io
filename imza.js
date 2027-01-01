// Sənədin link ilə oxunması və RİMA ID ilə imzalanması. Baza rima-admin/supabase/010_imza.sql, server functions/imza.
// Linkin açarı ünvanın # hissəsindədir, ona görə serverə və statistikaya düşmür. Mətnlər textContent ilə yazılır.
import { mohurSvg, imzaSvg, imzaSahe } from './imza-mohur.js';
const YERLI = /^(localhost|127\.0\.0\.1)$/.test(location.hostname), URL_ = YERLI ? location.origin : 'https://awmbxktektjeaqlmfhzh.supabase.co', KEY = 'sb_publishable_o7Jwp5awZztFXMF0EbkH4A_c7yzgxEM', AD = 'rima-id-ses', GERI = 'rima-id-imza';
const app = document.getElementById('app'), [, T = '', BAX = ''] = location.hash.match(/^#([0-9a-f]{64})(\.b)?$/) || [], LOQO = '/assets/brend/rima-loqo-aciq-yazi.svg', WA = 'https://wa.me/994552338404';
function el(t, p = {}, ...k) { const [tag, ...c] = t.split('.'), e = document.createElement(tag); if (c.length) e.className = c.join(' '); for (const [a, v] of Object.entries(p)) { if (v === null || v === undefined || v === false) continue; if (a.startsWith('on')) e.addEventListener(a.slice(2), v); else if (a in e) e[a] = v; else e.setAttribute(a, v); } e.append(...k.flat(9).filter((x) => x !== null && x !== undefined && x !== false && x !== '').map((x) => (x instanceof Node ? x : String(x)))); return e; }
const svg = (h, c = '') => { const s = el('span'); s.innerHTML = h; const x = s.firstElementChild; if (x && c) x.classList.add(c); return x; }; // yalnız imza-mohur.js-in yığdığı SVG
const baki = (t) => { const d = new Date(new Date(t).getTime() + 4 * 36e5), i = (n) => String(n).padStart(2, '0'); return `${i(d.getUTCDate())}.${i(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}, ${i(d.getUTCHours())}.${i(d.getUTCMinutes())}`; };

// ---------- RİMA ID sessiyası, id.js ilə eyni yaddaş ----------
const oxuS = () => { try { return JSON.parse(localStorage.getItem(AD)); } catch { return null; } }, yazS = (s) => { try { s ? localStorage.setItem(AD, JSON.stringify(s)) : localStorage.removeItem(AD); } catch { /* yaddaş bağlıdır */ } };
const cix = () => { yazS(null); return Object.assign(new Error('Yenidən daxil olun'), { cix: true }); };
async function token() {
  const s = oxuS(); if (!s) throw cix(); if (Date.now() < s.b) return s.a;
  let r; try { r = await fetch(`${URL_}/auth/v1/token?grant_type=refresh_token`, { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify({ refresh_token: s.r }) }); } catch { throw new Error('İnternet bağlantısını yoxlayın'); }
  if (r.status >= 400 && r.status < 500) throw cix(); if (!r.ok) throw new Error('Server cavab vermədi'); const j = await r.json(); yazS({ a: j.access_token, r: j.refresh_token, b: Date.now() + ((j.expires_in || 3600) - 60) * 1000, e: j.user?.email || s.e || '' }); return j.access_token;
}
async function rpc(f, a) {
  let r; try { r = await fetch(`${URL_}/rest/v1/rpc/${f}`, { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify(a) }); } catch { throw new Error('İnternet bağlantısını yoxlayın'); }
  if (!r.ok) throw new Error('Sənəd açılmadı. Bir azdan yenidən yoxlayın'); return r.json();
}
async function server(d, fayl) {
  const a = await token(); let r; try { r = await fetch(`${URL_}/functions/v1/imza`, { method: 'POST', headers: { apikey: KEY, authorization: 'Bearer ' + a, 'content-type': 'application/json' }, body: JSON.stringify({ t: T, ...d }) }); } catch { throw new Error('İnternet bağlantısını yoxlayın'); }
  if (r.ok && fayl) return r.blob(); const j = await r.json().catch(() => ({})); if (r.status === 401) throw cix(); if (!r.ok) throw new Error(j.xeta || 'Alınmadı. Bir azdan yenidən yoxlayın'); return j;
}

// ---------- səhifə ----------
const cerc = (...ic) => app.replaceChildren(el('header.im-bas', {}, el('a', { href: '/' }, el('img', { src: LOQO, alt: 'RİMA ana səhifə' })), el('span', {}, 'Elektron imza')), ...ic);
const xeber = (b, m, ...k) => cerc(el('main.im.dar', {}, el('h1', {}, ...b), el('p', {}, m), el('div.dl', {}, ...k, el('a.d', { href: WA, target: '_blank', rel: 'noopener' }, 'RİMA-ya yazın ↗'))));
const NE = { muqavile: 'Müqaviləni', elave: 'Əlavəni', akt: 'Aktı' };
const blok = (bl, n) => { let k = 0; return bl.map((z) => typeof z === 'string' ? el('p.bn', {}, el('b', {}, `${n}.${++k}`), el('span', {}, z)) : z.duz ? el('p', {}, z.duz) : z.qeyd ? el('p.qd', {}, z.qeyd) : z.siyahi ? el('ul', {}, ...z.siyahi.map((x) => el('li', {}, x)))
  : z.cedvel ? el('div.tb', {}, el('table' + (z.bas ? '.gn' : ''), {}, z.bas ? el('thead', {}, el('tr', {}, ...z.bas.map((x) => el('th', { scope: 'col' }, x)))) : null, el('tbody', {}, ...z.cedvel.map((r, i) => el('tr' + (z.yekun && i === z.cedvel.length - 1 ? '.ye' : ''), {}, ...r.map((x, j) => j || z.bas ? el('td', {}, x) : el('th', { scope: 'row' }, x))))))) : null); };
const teref = (b, sir, x, A) => el('div', {}, el('small', {}, b), el('strong', {}, sir), x ? [el('span', {}, [x.vezife, x.ad].filter(Boolean).join(' ')), el('div.cz', {}, A ? svg(mohurSvg(A, 124), 'mh') : null, x.imza ? svg(imzaSvg(x.imza, 190)) : el('p.ya', {}, x.ad)), el('small.al', {}, 'Elektron imza, ' + baki(x.vaxt))] : el('div.bo', {}, 'Sizin imzanız burada görünəcək'));
function ciz(D) {
  const M = D.metn, im = D.hal === 'imzalandi', ne = NE[M.nov] || 'Sənədi', ses = oxuS(); document.title = `${M.ad}, ${M.nomre} | RİMA`;
  const pdfD = el('button.d.pu', { onclick: async (e) => { const d = e.currentTarget; d.disabled = true; try { const u = URL.createObjectURL(await server({ emel: 'pdf' }, true)), a = el('a', { href: u, download: M.nomre + '-imzali.pdf' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 10000); } catch (x) { if (x.cix) kecid(D); else xb.textContent = x.message; } d.disabled = false; } }, 'İmzalı PDF-i endirin'), xb = el('p.xe', { role: 'alert' });
  cerc(el('main.im', {},
    im ? el('div.im-note.ok', {}, el('h2', {}, 'Sənəd imzalanıb'), el('p', {}, `Hər iki tərəfin imzası var. Yoxlama kodu ${D.yoxla.replace(/(.{4})(?=.)/g, '$1-')}.`), D.mektub === false ? el('p', {}, 'Məktub hələ getmədi, RİMA onu yenidən göndərəcək. Nüsxəni buradan indi endirə bilərsiniz.') : D.mektub ? el('p', {}, 'İmzalı nüsxə e-poçtunuza göndərildi. Görmürsünüzsə, Spam qovluğuna baxın.') : null, el('div.dl', {}, pdfD, el('a.d', { href: '/imza-yoxla#' + D.yoxla }, 'İmzanı yoxlayın')), xb)
      : el('div.im-note', {}, el('h2', {}, 'Oxuyun, sonra RİMA ID ilə imzalayın'), el('p', {}, 'İmza üçün RİMA ID mütləqdir. Hesabınız yoxdursa, qeydiyyatdan keçib imzalaya bilərsiniz, bu pulsuzdur. Hesabı ', el('strong', {}, D.email), ' ünvanı ilə açın, çünki sənəd həmin ünvan üçün hazırlanıb.'), el('p.kic', {}, `İmzalanan nüsxə həmin e-poçta PDF kimi gəlir. Link ${baki(D.biter)} tarixinədək açıqdır.`)),
    el('article.kag', {}, el('p.br', {}, 'RİMA | Marketinq Agentliyi və Akademiyası'), el('h1', {}, M.ad), el('p', {}, M.alt), ...M.bolme.map(([b, bl], i) => el('section', {}, el('h2', {}, (M.nomresiz ? '' : i + 1 + '. ') + b), ...blok(bl, i + 1))), el('section', {}, el('h2', {}, 'İmzalar'), el('div.trf', {}, teref('İcraçı', M.icraci.ad, D.r, M.icraci), teref('Sifarişçi', M.sifarisci.ad, D.m)))),
    el('p.iz', {}, 'Mətnin izi, SHA-256. ' + D.sha)),
  im ? '' : el('div.im-alt', {}, el('p', {}, ses ? `RİMA ID ilə daxil olmusunuz${ses.e ? ', ' + ses.e : ''}.` : 'İmza üçün RİMA ID ilə daxil olun və ya qeydiyyatdan keçin.'), el('button.d.es', { id: 'imzala', onclick: () => oxuS() ? forma(D) : kecid(D) }, ne + ' imzalayın')));
}

// ---------- imza ----------
function pencere(b, ...ic) { const p = el('dialog', { 'aria-label': b }, el('div.pb', {}, el('h2', {}, b), el('button.bg', { 'aria-label': 'Bağla', onclick: () => p.close() }, '×')), ...ic); document.body.append(p); p.addEventListener('close', () => p.remove()); p.showModal(); return p; }
const idYe = (yeni) => { try { localStorage.setItem(GERI, JSON.stringify([T, Date.now()])); } catch { /* yaddaş bağlıdır */ } location.assign('/id' + (yeni ? '?yeni' : '')); };
function kecid(D) { document.querySelector('dialog')?.close(); pencere('Əvvəl RİMA ID', el('div.mt', {}, el('p', {}, 'İmzanın kimə aid olduğu RİMA ID ilə bilinir. Girişdən sonra bu sənədə özünüz qayıdacaqsınız.'), el('p', {}, 'Ünvan ', el('strong', {}, D.email || 'sənədi imzalayan e-poçt'), ' olmalıdır.'), el('button.d.pu', { onclick: () => idYe(true) }, 'Qeydiyyatdan keçin'), el('button.d', { onclick: () => idYe(false) }, 'Hesabım var, daxil olun'))); }
function forma(D) {
  const M = D.metn, fz = M.sifarisci.fiziki, ad = el('input', { required: true, minLength: 5, maxLength: 120, autocomplete: 'name', placeholder: 'Şəxsiyyət vəsiqəsindəki kimi' }), vz = el('input', { required: !fz, maxLength: 120, autocomplete: 'organization-title', placeholder: 'Məsələn, Direktor' }), im = imzaSahe(), xe = el('p.xe', { role: 'alert' }), ck = D.razilig.map((m) => { const i = el('input', { type: 'checkbox', required: true }); return [i, el('label.ck', {}, i, el('span', {}, m))]; });
  const kd = el('input.kd', { inputMode: 'numeric', autocomplete: 'one-time-code', maxLength: 6, pattern: '[0-9]{6}', required: true, 'aria-label': 'E-poçta gələn 6 rəqəmli kod' });
  const isle = async (d, f) => { d.disabled = true; xe.textContent = ''; try { await f(); } catch (e) { if (e.cix) { p.close(); return kecid(D); } xe.textContent = e.message; } d.disabled = false; };
  const basqa = el('button.lk', { type: 'button', onclick: () => { yazS(null); idYe(false); } }, 'Başqa RİMA ID ilə daxil olun');
  const f1 = el('form', { onsubmit: (e) => { e.preventDefault(); if (!/\S+\s+\S+/.test(ad.value.trim())) { xe.textContent = 'Ad və soyadınızı tam yazın'; return ad.focus(); } isle(e.submitter, async () => { await server({ emel: 'kod' }); f1.hidden = true; f2.hidden = false; f2.prepend(xe); kd.focus(); }); } },
    el('label', {}, 'Ad və soyad', ad), fz ? null : el('label', {}, 'Vəzifə', vz), el('div', {}, el('p', { style: 'font-size:14px;font-weight:650;margin-bottom:6px' }, 'İmzanız, istəyə bağlı'), im.el, el('p.boz.kic', {}, 'Barmaqla və ya siçanla çəkin. Boş qalsa, adınız yazılır.')), ...ck.map((x) => x[1]), xe, el('button.d.pu', {}, 'Təsdiq kodunu göndərin'), basqa);
  const f2 = el('form', { hidden: true, onsubmit: (e) => { e.preventDefault(); isle(e.submitter, async () => { const r = await server({ emel: 'imzala', kod: kd.value, ad: ad.value, vezife: vz.value, imza: im.yol(), oxudum: ck[0][0].checked, elektron: ck[1][0].checked, selahiyyet: !!ck[2]?.[0].checked }); p.close(); ciz({ ...await rpc('imza_bax', { t: T }), mektub: r.mektub }); scrollTo(0, 0); }); } },
    el('p', {}, 'E-poçtunuza 6 rəqəmli kod göndərdik, 10 dəqiqə işləyir. Kodu yazıb düyməni basanda sənəd imzalanmış olur.'), kd, el('button.d.pu', {}, 'Sənədi imzalayın'), el('button.lk', { type: 'button', onclick: (e) => isle(e.currentTarget, async () => { await server({ emel: 'kod' }); xe.textContent = 'Yeni kod göndərildi'; }) }, 'Kod gəlmədi, yenidən göndərin'));
  const p = pencere('Sənədi imzalayın', f1, f2);
}

if (!T) xeber(['Link ', el('em', {}, 'tam deyil.')], 'Linki məktubdan və ya mesajdan bütöv köçürüb yenidən açın.');
else try {
  const D = await rpc('imza_bax', { t: T, b: !!BAX });
  if (!D) xeber(['Sənəd ', el('em', {}, 'tapılmadı.')], 'Linki bütöv köçürdüyünüzü yoxlayın.');
  else if (D.hal === 'legv') xeber(['Link ', el('em', {}, 'bağlanıb.')], 'Sənəd dəyişib və ya ləğv olunub. RİMA-dan yeni link istəyin.');
  else if (D.hal === 'vaxt') xeber(['Vaxtı ', el('em', {}, 'bitib.')], 'Bu link daha işləmir. RİMA-dan yeni link istəyin.');
  else { ciz(D); let q = false; try { q = sessionStorage.getItem('imza-ac') === '1'; sessionStorage.removeItem('imza-ac'); } catch { /* boş */ } if (q && D.hal === 'gozleyir' && oxuS()) forma(D); }
} catch (e) { xeber(['Açılmadı', '.'], e.message, el('button.d.pu', { onclick: () => location.reload() }, 'Yenidən yoxlayın')); }
addEventListener('hashchange', () => location.reload());
