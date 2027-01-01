// RİMA hub ölçməsi, v1. Gaming Hub, EDU HUB və Partner Hub eyni faylı işlədir.
// GA4 yalnız açıq səhifələrdə işləyir. Kabinet, giriş, dəvət, razılıq və oyunçu səhifələrinin ünvanı Google-a getmir.
// Gaming və EDU HUB-da azyaşlılar var: orada əvvəl soruşulur, "yox" deyilənə qədər də, cavab verilməyənə qədər də heç nə yüklənmir.
// Meta və reklam kukiləri hub-larda həmişə bağlıdır.
(() => {
  'use strict';
  const GTM = 'GTM-W24MKLCG', GA = 'G-LTESNH97H2', ACAR = 'rima.olcme.v1', GUN180 = 180 * 864e5;
  const HUB = {
    'partner.rima.az': { aciq: /^\/($|(services|influencers|announcements)(\/[\w-]+)?\/?$|(partners|partner-apply|influencer-ol|reklam-yerlesdir|huquqi(\/[\w-]+)?)\/?$)/ },
    'edu.rima.az': { sorus: 1, aciq: /^\/(luget|partnyorlar|sertler)?\/?$/, giris: /^\/basla\/?$/ },
    'rima.az': { sorus: 1, aciq: /^\/gaming\/?($|(index|komanda-axtariram|oyun-turniri-baki|yazil|turnir|reytinq|mesqciler)(\.html)?$|oyunlar\/?(index\.html)?$)/ }
  }[location.hostname];
  if (!HUB) return; // kompüterdə və sınaq ünvanında ölçmə yoxdur

  let girib = false, icazeliHadise = false, yuklendi = false, zolaq = null;
  const secim = () => { try { const s = JSON.parse(localStorage.getItem(ACAR)); return s && s.bitir > Date.now() ? s.cavab : ''; } catch { return ''; } };
  const raziliq = () => !HUB.sorus || secim() === 'he';
  const aciq = () => HUB.aciq.test(location.pathname);

  // GA hər göndərişdən əvvəl bu dəyəri oxuyur. Səhifə dəyişəndə də, razılıq geri götürüləndə də dərhal susur
  Object.defineProperty(window, 'ga-disable-' + GA, { configurable: true, get: () => !(raziliq() && (icazeliHadise || (!girib && aciq()))) });

  const dl = (window.dataLayer = window.dataLayer || []);
  function gtag() { dl.push(arguments); }
  function yukle() {
    if (yuklendi) return; yuklendi = true;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('set', 'ads_data_redaction', true);
    dl.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM; document.head.append(s);
  }
  function yaz(cavab) {
    const evvel = secim();
    try { localStorage.setItem(ACAR, JSON.stringify({ cavab, bitir: Date.now() + GUN180 })); } catch { /* gizli rejim: növbəti dəfə yenə soruşulur */ }
    if (cavab === 'yox' && evvel === 'he') for (const k of document.cookie.match(/_ga[^=;]*(?==)/g) || []) for (const d of ['', '; Domain=rima.az']) document.cookie = k + '=; Max-Age=0; Path=/' + d;
  }

  // Pəncərə qapalı ağacdadır (shadow DOM), saytın üslubu ona təsir etmir. Qısadır, izah "Ətraflı" ilə açılır
  const CSS = ':host{all:initial}div.p{position:fixed;z-index:2147483000;left:14px;bottom:14px;width:400px;max-width:calc(100vw - 16px);box-sizing:border-box;padding:10px 12px;border-radius:16px;border:1px solid #dce3df;box-shadow:0 8px 35px #14281f29;background:#fff;color:#151515;font:13px/1.45 Inter,system-ui,sans-serif}b{font-size:14px}p{display:none;margin:4px 0 8px}.ac p{display:block}button{font-family:inherit;color:#151515;cursor:pointer}.s{display:flex;gap:8px;margin-top:6px}.s button{flex:1;min-height:44px;padding:8px 10px;border-radius:10px;border:1px solid #151515;background:#fff;font-size:14px;font-weight:600;line-height:1.25}.e{background:none;border:0;margin-left:8px;padding:4px 0;font-size:13px;text-decoration:underline;text-underline-offset:3px}button:focus-visible{outline:3px solid #5845c7;outline-offset:2px}@media(max-width:600px){div.p{left:8px;right:8px;bottom:8px;width:auto}}';
  const el = (teq, sinif, metn) => { const e = document.createElement(teq); if (sinif) e.className = sinif; if (metn) e.textContent = metn; return e; };
  let evvelkiBosluq = '';
  const bagla = () => { if (!zolaq) return; zolaq.remove(); zolaq = null; document.body.style.paddingBottom = evvelkiBosluq; };
  function goster(fokus) {
    if (zolaq) return;
    zolaq = el('div'); zolaq.id = 'rima-olcme'; zolaq.setAttribute('role', 'region'); zolaq.setAttribute('aria-label', 'Ziyarət ölçməsi');
    const kok = zolaq.attachShadow({ mode: 'open' }), p = el('div', 'p'), sira = el('div', 's'), us = el('style'); us.textContent = CSS;
    const duyme = (metn, c) => { const b = el('button', '', metn); b.type = 'button'; b.onclick = () => { yaz(c); bagla(); if (c === 'he' && aciq()) yukle(); }; return b; };
    const etrafli = el('button', 'e', 'Ətraflı'); etrafli.type = 'button'; etrafli.setAttribute('aria-expanded', 'false');
    etrafli.onclick = () => { const a = p.classList.toggle('ac'); etrafli.setAttribute('aria-expanded', String(a)); etrafli.textContent = a ? 'Bağla' : 'Ətraflı'; };
    sira.append(duyme('İcazə vermirəm', 'yox'), duyme('18 yaşım var, razıyam', 'he'));
    p.append(el('b', '', 'Ziyarətini Google ilə ölçə bilərik?'), etrafli,
      el('p', '', 'Google Analytics hansı səhifəyə baxdığını və bizə haradan gəldiyini kuki ilə sayır. Ad, nömrə və e-poçt göndərilmir. 18 yaşın yoxdursa, icazə vermə, sayt eyni cür işləyəcək.'), sira);
    kok.append(us, p); document.body.append(zolaq);
    // Telefonda səhifənin sonu pəncərənin altında qalmasın
    evvelkiBosluq = document.body.style.paddingBottom; if (innerWidth <= 600) document.body.style.paddingBottom = p.offsetHeight + 16 + 'px';
    if (fokus) sira.firstChild.focus();
  }

  // Səhifə açılanda və dəyişəndə çağırılır. d.girib: hesaba daxil olub, d.yas: profildəki yaş
  function sehife(d = {}) {
    girib = !!d.girib;
    if (HUB.sorus && d.yas < 18 && secim() !== 'yox') yaz('yox');
    const olar = (aciq() && !girib) || (HUB.giris?.test(location.pathname) && secim() === 'he');
    if (raziliq() && olar) yukle();
    if (HUB.sorus && !secim() && aciq() && !girib) goster(); else if (zolaq && secim()) bagla(); else if (!aciq() || girib) bagla();
  }
  // Göndərilmiş müraciət. Ad və nömrə bura ötürülmür. Yaşı 18-dən azdırsa, ölçmə bu brauzerdə bağlanır
  function muraciet(nov, maraq, boyukdur = true) {
    if (!boyukdur) { if (HUB.sorus) { yaz('yox'); bagla(); } return; }
    if (!raziliq() || !yuklendi || /[?&#](code|token|access_token)=/.test(location.href)) return;
    icazeliHadise = true; dl.push({ event: 'generate_lead', lead_type: nov, interest: maraq }); setTimeout(() => { icazeliHadise = false; }, 0);
  }
  addEventListener('click', (e) => {
    const a = e.target?.closest?.('a[href^="https://wa.me/994552338404"]');
    if (a && yuklendi && raziliq() && aciq() && !girib) dl.push({ event: 'whatsapp_click' });
  }, true);

  window.rimaOlcme = { sehife, muraciet, sec: () => goster(true), sorusur: !!HUB.sorus };
  // EDU HUB hesabın vəziyyətini özü bildirir. Qalan hub-larda səhifə hazır olanda başlayır
  if (!HUB.giris) { if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => sehife()); else sehife(); }
  // Statik Gaming səhifələrinin sonuna seçimi dəyişmək üçün düymə
  if (location.hostname === 'rima.az') addEventListener('DOMContentLoaded', () => {
    const f = document.querySelector('footer'); if (!f || !aciq()) return;
    const b = el('button', '', 'Ölçmə seçimi'); b.style.cssText = 'background:none;border:0;box-shadow:none;padding:12px 0;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer'; b.type = 'button'; b.onclick = () => goster(true);
    (f.lastElementChild || f).append(b);
  });
})();
