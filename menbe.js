// RİMA mənbə yaddaşı. İlk və son mənbəni saxlayır, WhatsApp linkinə kod əlavə edir.
// script.js-dən əvvəl yüklənməlidir. UTM 90 gün, reklam klik ID-si yalnız Meta razılığı "yes" olanda saxlanır.
(() => {
  'use strict';
  const ACAR = 'rima.menbe.v1', RAZI = 'rima.meta.preference.v1', GUN90 = 90 * 864e5, NOMRE = '994552338404';
  const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'], KLIK = ['fbclid', 'gclid', 'gbraid', 'wbraid', 'ttclid'];
  const RPC = 'https://awmbxktektjeaqlmfhzh.supabase.co/rest/v1/rpc/crm_klik', API = 'sb_publishable_o7Jwp5awZztFXMF0EbkH4A_c7yzgxEM';
  const SINAQ = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
  const oxu = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const yaz = (v) => { try { localStorage.setItem(ACAR, JSON.stringify(v)); } catch { /* gizli rejim */ } };
  const razi = () => { const r = oxu(RAZI); return !!r && r.choice === 'yes' && r.until > Date.now(); };
  const q = new URLSearchParams(location.search);
  const sec = (l, n) => Object.fromEntries(l.filter((k) => q.get(k)).map((k) => [k, q.get(k).slice(0, n)]));

  // Bu baxışın mənbəyi. Daxili keçid və birbaşa giriş əvvəlki mənbəni silmir
  let yad = oxu(ACAR); if (!yad || typeof yad !== 'object' || !(yad.bitir > Date.now())) yad = null;
  let ref = ''; try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch { /* boş qalır */ }
  const daxili = !ref || ref === 'rima.az' || ref.endsWith('.rima.az');
  const utm = sec(UTM, 100), klikUrl = sec(KLIK, 500);
  // Saytın öz qısa linkləri (utm_source=rima.az) kənar mənbə sayılmır
  const utmVar = Object.keys(utm).length > 0 && utm.utm_source !== 'rima.az', klikVar = Object.keys(klikUrl).length > 0;
  const reklam = { fbclid: 'facebook', gclid: 'google', gbraid: 'google', wbraid: 'google', ttclid: 'tiktok' }[Object.keys(klikUrl)[0]];
  if (utmVar || klikVar || !daxili || !yad) {
    const indi = { vaxt: new Date().toISOString(), sehife: location.pathname.slice(0, 150), ...(utmVar ? utm : {}), ...(!utmVar && reklam ? { utm_source: reklam } : {}), ...(!daxili ? { ref: ref.slice(0, 100) } : {}) };
    yad = { ilk: yad?.ilk || indi, son: indi, klik: yad?.klik || {}, bitir: Date.now() + GUN90 };
    yaz(yad);
  }
  // Razılıq verilməyibsə klik ID saxlanmır, geri götürülübsə silinir
  const klikYoxla = () => {
    if (razi()) { if (klikVar && JSON.stringify(yad.klik) !== JSON.stringify(klikUrl)) { yad.klik = klikUrl; yaz(yad); } }
    else if (Object.keys(yad.klik).length) { yad.klik = {}; yaz(yad); }
    return yad.klik;
  };
  klikYoxla(); addEventListener('pagehide', klikYoxla);

  // Google Analytics-in təsadüfi ziyarətçi nömrəsi. Satış olanda nəticə bu nömrə ilə Google-a qayıdır, ad və nömrə yox
  const ga = () => { const c = document.cookie, i = c.match(/(?:^|; )_ga=GA\d\.\d\.(\d+\.\d+)/), s = c.match(/_ga_LTESNH97H2=GS\d\.\d\.s?(\d{10})/); return i ? { cid: i[1], ...(s ? { sid: s[1] } : {}) } : undefined; };
  const al = () => ({ menbe_ilk: yad.ilk, menbe_son: yad.son, klik_id: klikYoxla(), ga: ga() });

  // ---------- WhatsApp kodu ----------
  const HERF = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // qarışan 0, O, 1, I yoxdur
  const tesadufi = () => [...crypto.getRandomValues(new Uint8Array(4))].map((x) => HERF[x % 32]).join('');
  const hub = () => /akademiya|kurs|telim|teqvim|marketinq-nedir|plan/.test(location.pathname) ? 'ED' : /platforma|influenser|reklam-yerlesdir|partn/.test(location.pathname) ? 'PR' : /gaming/.test(location.pathname) ? 'GM' : 'BZ';
  const kanal = () => { const s = `${yad.son.utm_source || ''} ${yad.son.ref || ''}`.toLowerCase(); return /insta|facebook|meta|^fb|^ig/.test(s) ? 'MT' : /tiktok/.test(s) ? 'TT' : /google|bing|yandex/.test(s) ? 'GO' : /linkedin/.test(s) ? 'LI' : 'ST'; };
  const esas = (k) => /^[A-Z]{2}(-[A-Z0-9]{2,6}){1,2}$/.test(k || '') ? k : `${hub()}-${kanal()}`;
  function whatsapp(metn, k) {
    const kod = `${esas(String(k || '').toUpperCase())}-${tesadufi()}`;
    const d = { kod, sehife: location.pathname.slice(0, 150), ...al() };
    if (SINAQ) (window.__klikSinaq = window.__klikSinaq || []).push(d);
    else try { fetch(RPC, { method: 'POST', keepalive: true, headers: { apikey: API, 'content-type': 'application/json' }, body: JSON.stringify({ d }) }).catch(() => {}); } catch { /* link yenə açılır */ }
    return `https://wa.me/${NOMRE}?text=${encodeURIComponent(`${(metn || '').trim() || 'Salam, RİMA! Məlumat almaq istəyirəm.'}\n\n(Kod: ${kod})`)}`;
  }
  // Bütün düymələr bir yerdən işlənir. Kod klik anında yaranır, linkin öz mətni qalır
  const bas = (e) => {
    if (e.type === 'auxclick' && e.button !== 1) return;
    const a = e.target?.closest?.('a[href]'); if (!a) return;
    let u; try { u = new URL(a.href); } catch { return; }
    if (u.hostname !== 'wa.me' || u.pathname.replace(/\//g, '') !== NOMRE) return;
    const metn = (u.searchParams.get('text') || '').replace(/\s*\(Kod: [A-Z0-9-]+\)\s*$/, '');
    a.href = whatsapp(metn, a.dataset.kod);
  };
  addEventListener('click', bas, true); addEventListener('auxclick', bas, true);
  window.rimaMenbe = { al, whatsapp };
})();
