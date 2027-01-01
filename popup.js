// RİMA pop-up. Elan RİMA panelindən gəlir (Sayt idarəetməsi, Pop-up). Açar açıqdır, yalnız bu gün aktiv olan elanı oxuyur.
// Brauzerdə yalnız hansı elanın hansı gün göründüyü qalır, heç yerə göndərilmir.
(() => {
  const SB = 'https://awmbxktektjeaqlmfhzh.supabase.co', KEY = 'sb_publishable_o7Jwp5awZztFXMF0EbkH4A_c7yzgxEM', D = document, kok = D.documentElement, AD = 'rima-popup';
  const URL_ = D.currentScript.src, ana = /^\/(index(\.html)?)?$/.test(location.pathname), gun = Math.floor((Date.now() + 4 * 36e5) / 864e5);
  const yad = (o, v) => { try { return v === undefined ? JSON.parse(o.getItem(AD)) : o.setItem(AD, JSON.stringify(v)); } catch { return null; } };
  const el = (t, c, m) => { const e = D.createElement(t); if (c) e.className = c; if (m) e.textContent = m; return e; };
  const de = (event, p) => (window.dataLayer = window.dataLayer || []).push({ event, popup_ad: p.basliq.replace(/\*/g, ''), popup_id: p.id });
  const link = (u) => (/^\/(?![/\\])/.test(u) || /^https:\/\//.test(u) ? u : '');
  const mane = () => D.hidden || D.querySelector('dialog[open], .rm-aciq, .audit-modal:not([hidden]), .nv .acik') || D.body.matches('.audit-open, .menu-open') || /^(INPUT|TEXTAREA|SELECT)$/.test(D.activeElement?.tagName);

  function goster(p) {
    const d = el('dialog', 'pp-d'), f = el('div', 'pp'), k = el('div', 'pp-k'), m = el('div', 'pp-m'), h = el('h2'), x = el('button', 'pp-x', '×'), u = link(p.unvan);
    d.setAttribute('aria-labelledby', 'pp-b'); h.id = 'pp-b'; k.dataset.fon = p.fon; x.type = 'button'; x.setAttribute('aria-label', 'Bağla');
    p.basliq.split(/\*([^*]+)\*/).forEach((q, i) => q && h.append(i % 2 ? el('em', '', q) : q)); m.append(h); if (p.metn) m.append(el('p', '', p.metn));
    const qosul = (a) => { a.href = u; if (/^https:/.test(u) && !u.startsWith('https://rima.az')) { a.target = '_blank'; a.rel = 'noopener'; } a.addEventListener('click', () => { de('popup_klik', p); klik = true; d.close(); }); return a; };
    let klik = false; const s = u ? qosul(el('a', 'pp-s')) : el('div', 'pp-s'); p.im.alt = ''; s.append(p.im); if (u && p.kecid) { s.tabIndex = -1; s.setAttribute('aria-hidden', 'true'); m.append(qosul(el('a', '', p.kecid))); } else if (u) s.setAttribute('aria-label', h.textContent);
    k.append(x, s, m); f.append(k); d.append(f); D.body.append(d);
    x.addEventListener('click', () => d.close()); f.addEventListener('click', (e) => { if (e.target === f) d.close(); });
    d.addEventListener('close', () => { if (!klik) de('popup_bagla', p); kok.classList.remove('pp-aciq'); d.remove(); });
    kok.classList.add('pp-aciq'); d.showModal(); yad(localStorage, { id: p.id, gun }); yad(sessionStorage, p.id); de('popup_goster', p);
  }
  async function basla() {
    const r = await fetch(SB + '/rest/v1/rpc/popup_oxu', { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: '{}' }), p = r.ok && await r.json();
    if (!p || !p.id || (p.yer === 'ana' && !ana)) return;
    const son = yad(localStorage); if (p.tekrar ? son?.id === p.id && gun - son.gun < p.tekrar : yad(sessionStorage) === p.id) return;
    const c = el('link'), i = new Image(), yuk = (e) => new Promise((h, x) => { e.onload = h; e.onerror = x; });
    c.rel = 'stylesheet'; c.href = new URL('popup.css?v=1', URL_).href; i.src = p.sekil[0] === '/' ? p.sekil : SB + '/storage/v1/object/public/popup/' + p.sekil; p.im = i;
    const hazir = Promise.all([yuk(c), yuk(i), new Promise((h) => setTimeout(h, p.gecikme * 1000))]); D.head.append(c); await hazir;
    const yoxla = () => (mane() ? setTimeout(yoxla, 1500) : goster(p)); yoxla();
  }
  if (!window.HTMLDialogElement) return; basla().catch(() => { /* baza cavab verməsə, sayt pop-up-sız qalır */ });
})();
