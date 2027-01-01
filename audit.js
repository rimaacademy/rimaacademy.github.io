// RİMA — Pulsuz audit pəncərəsi: 2 yol (ani audit / ekspertlə), sonda ekspertlə müzakirə.
// Ani audit Google PageSpeed Insights API (Lighthouse) ilə işləyir. Açar yalnız bu sayta və yalnız bu API-yə məhduddur.
(function () {
  var PSI_KEY = 'AIzaSyC_JfMPAJw6K0hmCneEN0RRDWuSFREugxQ';
  var WA = 'https://wa.me/994552338404';
  window.dataLayer = window.dataLayer || [];
  var push = function (o) { window.dataLayer.push(o); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var modal = document.createElement('div');
  modal.className = 'audit-modal';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="audit-backdrop" data-close></div>' +
    '<div class="audit-dialog" role="dialog" aria-modal="true" aria-labelledby="audit-title">' +
      '<button class="audit-x" type="button" data-close aria-label="Bağla">×</button>' +
      '<div class="audit-body" id="audit-body"></div>' +
    '</div>';
  document.body.appendChild(modal);
  var stil = document.createElement('style');
  stil.textContent = '.a-sahe{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}.a-sahe .audit-input{display:grid;gap:6px;font-size:15px;font-weight:700}.a-gizli{position:absolute!important;left:-9999px;width:1px;height:1px;opacity:0}.a-razi{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.45}.a-razi input{flex:none;width:20px;height:20px;margin:0;accent-color:#151515}.a-razi a{text-decoration:underline}.a-discuss [disabled]{opacity:.6}';
  document.head.appendChild(stil);
  var body = modal.querySelector('#audit-body');
  var lastFocus = null, state = { url: '', result: null };

  function open() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('audit-open');
    stepChoose();
    push({ event: 'audit_open' });
  }
  function close() {
    modal.hidden = true;
    document.body.classList.remove('audit-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  modal.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });

  // Bütün [data-audit] düymələri pəncərəni açır (JS işləməsə, #contact-a gedir)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-audit]');
    if (!a) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    var menu = document.querySelector('.mn-ac[aria-expanded="true"]');
    if (menu) menu.click();
    open();
  }, true);

  // 1) Yol seçimi
  function stepChoose() {
    body.innerHTML =
      '<span class="audit-kicker">PULSUZ AUDİT</span>' +
      '<h3 id="audit-title">Auditi necə <em>edək?</em></h3>' +
      '<p class="audit-lead">İki yol var. Hansını seçsəniz də, son nəticəni ekspertimizlə müzakirə edə bilərsiniz.</p>' +
      '<div class="audit-paths">' +
        '<form class="audit-path a-instant" id="audit-form" novalidate>' +
          '<span class="path-tag">01 · İNDİ · ~1 DƏQ</span>' +
          '<strong>Ani audit</strong>' +
          '<span class="path-text">Saytın ünvanını yazın: sürət, SEO, texniki baza və analitika alətləri real olaraq yoxlanılır.</span>' +
          '<label class="audit-input"><span class="sr">Saytın ünvanı</span><input id="audit-url" type="text" inputmode="url" autocomplete="url" placeholder="saytiniz.az" value="' + esc(state.url) + '" required /></label>' +
          '<p class="audit-err" id="audit-err" hidden></p>' +
          '<button class="eco-btn" type="submit">Yoxla →</button>' +
        '</form>' +
        '<div class="audit-path a-expert">' +
          '<span class="path-tag">02 · EKSPERTLƏ</span>' +
          '<strong>Bizə yazın</strong>' +
          '<span class="path-text">Kanallar, reklam hesabları, tracking və satış prosesi ekspert tərəfindən yoxlanılır. Sonra fərdi təklif.</span>' +
          '<div class="path-actions">' +
            '<button class="eco-btn purple" type="button" data-go="form">Formanı doldur</button>' +
            '<a class="eco-btn ghost" href="' + WA + '?text=' + encodeURIComponent('Salam! Pulsuz ilkin audit istəyirəm.') + '" target="_blank" rel="noopener" data-go="wa">WhatsApp ↗</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    var form = body.querySelector('#audit-form');
    form.addEventListener('submit', function (e) { e.preventDefault(); runAudit(body.querySelector('#audit-url').value); });
    body.querySelector('[data-go="form"]').addEventListener('click', function () { toForm(''); push({ event: 'audit_path', path: 'expert_form' }); });
    body.querySelector('[data-go="wa"]').addEventListener('click', function () { push({ event: 'audit_path', path: 'expert_whatsapp' }); });
    setTimeout(function () { var i = body.querySelector('#audit-url'); if (i && window.matchMedia('(min-width: 700px)').matches) i.focus(); }, 30);
  }

  function normalize(u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    try {
      var x = new URL(u);
      if (!/\./.test(x.hostname) || /^(localhost|127\.|10\.|192\.168\.)/.test(x.hostname)) return '';
      return x.href;
    } catch (e) { return ''; }
  }

  // 2) Ani audit
  function runAudit(raw) {
    var url = normalize(raw);
    var err = body.querySelector('#audit-err');
    if (!url) { err.textContent = 'Düzgün sayt ünvanı yazın, məsələn: saytiniz.az'; err.hidden = false; return; }
    state.url = url;
    push({ event: 'audit_start', audit_host: new URL(url).hostname });
    body.innerHTML =
      '<span class="audit-kicker">ANİ AUDİT</span>' +
      '<h3 id="audit-title">Yoxlanılır…</h3>' +
      '<p class="audit-lead">' + esc(new URL(url).hostname) + ' Google Lighthouse ilə mobil cihaz kimi açılır. Adətən 20–40 saniyə çəkir.</p>' +
      '<ol class="audit-steps"><li class="on">Sayt açılır</li><li>Sürət ölçülür</li><li>SEO və texniki baza</li><li>Analitika alətləri</li></ol>' +
      '<div class="audit-bar"><i></i></div>';
    var steps = body.querySelectorAll('.audit-steps li'), k = 0;
    var tick = setInterval(function () { k = Math.min(k + 1, steps.length - 1); steps[k].classList.add('on'); }, 7000);

    var q = 'url=' + encodeURIComponent(url) + '&strategy=mobile&category=PERFORMANCE&category=SEO&category=BEST_PRACTICES&category=ACCESSIBILITY&key=' + PSI_KEY;
    var ctrl = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { if (ctrl) ctrl.abort(); }, 90000);
    fetch('https://www.googleapis.com/pagespeedonline/v5/runPagespeed?' + q, ctrl ? { signal: ctrl.signal } : {})
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error((j.error && j.error.message) || r.status); return j; }); })
      .then(function (j) { return gtmScan(j).then(function (g) { clearInterval(tick); clearTimeout(to); showResult(analyse(j, g)); }); })
      .catch(function (e) { clearInterval(tick); clearTimeout(to); showError(e); });
  }

  function reqUrls(j) {
    var A = (j.lighthouseResult || {}).audits || {};
    return ((A['network-requests'] && A['network-requests'].details && A['network-requests'].details.items) || []).map(function (i) { return i.url || ''; });
  }

  // GTM konteynerini oxu: cookie razılığından sonra işə düşən teqləri (Meta Pixel, TikTok) Lighthouse görmür
  function gtmScan(j) {
    var ids = [];
    reqUrls(j).forEach(function (u) { var m = u.match(/googletagmanager\.com\/gtm\.js\?(?:[^#]*&)?id=(GTM-[A-Z0-9]+)/); if (m && ids.indexOf(m[1]) < 0) ids.push(m[1]); });
    if (!ids.length) return Promise.resolve({});
    return Promise.all(ids.slice(0, 2).map(function (id) {
      return fetch('https://www.googletagmanager.com/gtm.js?id=' + id).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; });
    })).then(function (texts) {
      var t = texts.join('\n');
      return {
        meta: /connect\.facebook\.net[^"']*fbevents|fbq\(/.test(t),
        tiktok: /analytics\.tiktok\.com|ttq\.load/.test(t),
        ga4: /["']G-[A-Z0-9]{6,}["']/.test(t)
      };
    }).catch(function () { return {}; });
  }

  function analyse(j, g) {
    g = g || {};
    var lh = j.lighthouseResult || {}, A = lh.audits || {}, C = lh.categories || {};
    var cat = function (k) { return C[k] && C[k].score != null ? Math.round(C[k].score * 100) : null; };
    var reqs = reqUrls(j);
    var has = function (re) { return reqs.some(function (u) { return re.test(u); }); };
    var tools = {
      ga4: has(/google-analytics\.com\/g\/collect|googletagmanager\.com\/gtag\/js\?id=G-|[?&]tid=G-/) || !!g.ga4,
      gtm: has(/googletagmanager\.com\/gtm\.js/),
      meta: has(/connect\.facebook\.net\/.*fbevents|facebook\.com\/tr/) || !!g.meta,
      tiktok: has(/analytics\.tiktok\.com/) || !!g.tiktok,
      yandex: has(/mc\.yandex\./),
      clarity: has(/clarity\.ms|hotjar\.com/)
    };
    var tracking = (tools.ga4 ? 50 : 0) + (tools.gtm ? 20 : 0) + (tools.meta ? 20 : 0) + (tools.tiktok ? 10 : 0);
    var s = { perf: cat('performance'), seo: cat('seo'), bp: cat('best-practices'), a11y: cat('accessibility'), track: tracking };
    var total = Math.round((s.perf || 0) * 0.3 + (s.seo || 0) * 0.3 + (s.bp || 0) * 0.15 + (s.a11y || 0) * 0.1 + tracking * 0.15);

    var issues = [];
    if (!tools.ga4) issues.push({ lvl: 'bad', t: 'GA4 tapılmadı', d: 'Saytdan gələn müraciətləri və işləyən kanalı ölçmək mümkün deyil.' });
    if (!tools.meta) issues.push({ lvl: 'warn', t: 'Meta Pixel tapılmadı', d: 'Instagram/Facebook reklamının nəticəsi ölçülmür, retargeting olmur.' });
    if (!tools.gtm) issues.push({ lvl: 'warn', t: 'Google Tag Manager yoxdur', d: 'Hər yeni teq üçün proqramçı lazım olur.' });
    var lcp = A['largest-contentful-paint'];
    if (s.perf != null && s.perf < 50) issues.push({ lvl: 'bad', t: 'Mobil sürət zəifdir (' + s.perf + '/100)', d: 'Əsas məzmun ' + (lcp && lcp.displayValue ? lcp.displayValue : 'gec') + ' görünür. Reklamdan gələn ziyarətçinin bir hissəsi gözləmədən çıxır.' });
    else if (s.perf != null && s.perf < 80) issues.push({ lvl: 'warn', t: 'Mobil sürət orta səviyyədədir (' + s.perf + '/100)', d: 'Əsas məzmun ' + (lcp && lcp.displayValue ? lcp.displayValue : '') + ' görünür.' });
    var seoMap = {
      'meta-description': 'Meta description yoxdur — Google təsviri özü seçir.',
      'document-title': 'Səhifə başlığı (title) yoxdur.',
      'is-crawlable': 'Səhifə axtarış sistemlərindən gizlədilib.',
      'http-status-code': 'Səhifə uğursuz status kodu qaytarır.',
      'link-text': 'Linklərin mətni aydın deyil ("ətraflı", "bura bas").',
      'image-alt': 'Şəkillərin alt mətni yoxdur.',
      'viewport': 'Mobil uyğunluq teqi yoxdur.',
      'is-on-https': 'Sayt HTTPS ilə işləmir.',
      'hreflang': 'Dil versiyaları düzgün işarələnməyib.',
      'canonical': 'Canonical teqi səhvdir.'
    };
    Object.keys(seoMap).forEach(function (id) {
      if (A[id] && A[id].score === 0) issues.push({ lvl: id === 'is-crawlable' || id === 'is-on-https' ? 'bad' : 'warn', t: seoMap[id], d: '' });
    });
    var good = [];
    if (tools.ga4) good.push('GA4'); if (tools.gtm) good.push('GTM'); if (tools.meta) good.push('Meta Pixel'); if (tools.tiktok) good.push('TikTok Pixel');
    if (tools.yandex) good.push('Yandex Metrica'); if (tools.clarity) good.push('Clarity/Hotjar');
    var order = { bad: 0, warn: 1 };
    issues.sort(function (a, b) { return order[a.lvl] - order[b.lvl]; });
    return { url: lh.finalDisplayedUrl || lh.finalUrl || state.url, host: new URL(state.url).hostname, total: total, s: s, tools: good, issues: issues.slice(0, 6), lcp: lcp && lcp.displayValue };
  }

  function verdict(t) {
    return t >= 80 ? 'Güclü baza. Növbəti addım: reklamı, CRM-i və satışı birlikdə ölçmək.'
      : t >= 55 ? 'Baza var, amma müştəri itirilən yerlər var.'
      : 'Sayt reklama hazır deyil: ölçmə və sürət zəifdir.';
  }

  function summary(r) {
    var lines = ['Sayt: ' + r.url, 'Ani audit balı: ' + r.total + '/100',
      'Sürət ' + r.s.perf + ' · SEO ' + r.s.seo + ' · Texniki ' + r.s.bp + ' · Analitika ' + r.s.track,
      'Tapılan alətlər: ' + (r.tools.length ? r.tools.join(', ') : 'yoxdur')];
    if (r.issues.length) lines.push('Əsas problemlər: ' + r.issues.slice(0, 4).map(function (i) { return i.t; }).join('; '));
    return lines.join('\n');
  }

  // 3) Nəticə + ekspertlə müzakirə
  function showResult(r) {
    state.result = r;
    push({ event: 'audit_complete', audit_score: r.total, audit_host: r.host });
    var color = r.total >= 80 ? 'var(--acid)' : r.total >= 55 ? 'var(--orange)' : 'var(--pink)';
    var bar = function (name, v) { return '<div class="a-cat"><b><span>' + name + '</span><span>' + (v == null ? '—' : v) + '</span></b><i style="--w:' + (v || 0) + '%"></i></div>'; };
    body.innerHTML =
      '<span class="audit-kicker">ANİ AUDİT · ' + esc(r.host) + '</span>' +
      '<div class="a-score"><div class="a-ring" style="--p:' + r.total + ';--c:' + color + '"><span>' + r.total + '</span><small>/100</small></div>' +
        '<div><h3 id="audit-title">' + esc(verdict(r.total)) + '</h3><p class="audit-lead">Tapılan alətlər: <b>' + (r.tools.length ? esc(r.tools.join(', ')) : 'heç biri') + '</b></p></div></div>' +
      '<div class="a-cats">' + bar('Sürət (mobil)', r.s.perf) + bar('SEO', r.s.seo) + bar('Texniki', r.s.bp) + bar('Analitika', r.s.track) + '</div>' +
      (r.issues.length ? '<ul class="a-issues">' + r.issues.map(function (i) { return '<li class="' + i.lvl + '"><strong>' + esc(i.t) + '</strong>' + (i.d ? '<span>' + esc(i.d) + '</span>' : '') + '</li>'; }).join('') + '</ul>' : '<p class="audit-lead">Avtomatik yoxlamada ciddi problem tapılmadı.</p>') +
      '<form class="a-discuss" id="audit-lead" novalidate>' +
        '<strong>Nəticəni ekspert izah etsin</strong>' +
        '<span>Nömrənizi yazın. Ekspertimiz iş saatında WhatsApp-da yazıb nəyi birinci düzəltməyi göstərəcək. Pulsuzdur.</span>' +
        '<div class="a-sahe">' +
          '<label class="audit-input"><span>Adınız</span><input name="ad" type="text" autocomplete="name" maxlength="80" required /></label>' +
          '<label class="audit-input"><span>WhatsApp nömrəniz</span><input name="tel" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" placeholder="050 123 45 67" required /></label>' +
          '<input name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" class="a-gizli" />' +
        '</div>' +
        '<label class="a-razi"><input name="razi" type="checkbox" required /><span>Məlumatlarımın müraciətimə cavab üçün işlənməsinə <a href="ferdi-melumat-raziligi" target="_blank" rel="noopener">razılıq mətninə</a> uyğun razıyam.</span></label>' +
        '<p class="audit-err" role="alert" hidden></p>' +
        '<div class="path-actions">' +
          '<button class="eco-btn" type="submit">Nəticəni göndər →</button>' +
          '<a class="eco-btn ghost" target="_blank" rel="noopener" data-go="wa" href="' + WA + '?text=' + encodeURIComponent('Salam! Saytımın ani auditini etdim, nəticəni müzakirə etmək istəyirəm.\n\n' + summary(r)) + '">WhatsApp-da müzakirə ↗</a>' +
        '</div>' +
      '</form>' +
      '<p class="a-note">Nəticə Google Lighthouse-un mobil testinə əsaslanır və hər yoxlamada bir qədər dəyişə bilər. Cookie razılığı ilə bloklanan teqlər görünməyə bilər. <button type="button" class="a-link" data-go="form">Ətraflı forma</button> <button type="button" class="a-link" data-again>Başqa sayt yoxla</button></p>';
    body.querySelector('#audit-lead').addEventListener('input', function (e) { e.currentTarget.querySelector('.audit-err').hidden = true; });
    body.querySelector('#audit-lead').addEventListener('submit', function (e) { e.preventDefault(); sendLead(e.target, r); });
    body.querySelector('[data-go="form"]').addEventListener('click', function () { toForm(summary(r)); push({ event: 'audit_discuss', channel: 'form', audit_score: r.total }); });
    body.querySelector('[data-go="wa"]').addEventListener('click', function () { push({ event: 'audit_discuss', channel: 'whatsapp', audit_score: r.total }); });
    body.querySelector('[data-again]').addEventListener('click', function () { state.url = ''; stepChoose(); });
  }

  // 4) Ad və nömrə panelə yazılır, xəbər komandaya gedir
  function sendLead(f, r) {
    var err = f.querySelector('.audit-err'), btn = f.querySelector('[type="submit"]'), ad = f.elements.ad.value.trim(), tel = f.elements.tel.value.trim();
    var n = tel.replace(/\D/g, ''), fail = function (t, el) { err.textContent = t; err.hidden = false; btn.disabled = false; btn.textContent = 'Nəticəni göndər →'; if (el) el.focus(); };
    if (ad.length < 2) return fail('Adınızı yazın.', f.elements.ad);
    if (n.length < 9 || n.length > 15) return fail('Nömrəni tam yazın, məsələn: 050 123 45 67', f.elements.tel);
    if (!f.elements.razi.checked) return fail('Göndərmək üçün razılığı işarələyin.', f.elements.razi);
    err.hidden = true; btn.disabled = true; btn.textContent = 'Göndərilir…';
    var ok = window.rimaCrm ? window.rimaCrm({ menbe: 'sayt', forma: 'audit', istiqamet: 'biznes', website: f.elements.website.value, ad: ad, telefon: tel, maraq: 'Ani audit, ' + r.total + '/100', metn: summary(r) }) : Promise.resolve(false);
    ok.then(function (v) {
      if (!v) return fail('Göndərilmədi. Bir az sonra yenidən yoxlayın və ya WhatsApp-da yazın.');
      push({ event: 'audit_discuss', channel: 'phone', audit_score: r.total });
      push({ event: 'generate_lead', lead_type: 'audit', interest: 'Ani audit' });
      f.innerHTML = '<strong tabindex="-1">Nəticəniz bizdədir.</strong><span>Ekspertimiz ' + esc(tel) + ' nömrəsinə WhatsApp-da yazacaq. İş saatı B.e.–Şənbə 09.00–20.00.</span>';
      f.querySelector('strong').focus();
    });
  }

  function showError(e) {
    var msg = String(e && e.message || e);
    var unreachable = /FAILED_DOCUMENT_REQUEST|ERRORED_DOCUMENT_REQUEST|DNS|unable to (reach|resolve)|NO_FCP/i.test(msg);
    push({ event: 'audit_error', audit_error: unreachable ? 'unreachable' : 'api' });
    body.innerHTML =
      '<span class="audit-kicker">ANİ AUDİT</span>' +
      '<h3 id="audit-title">' + (unreachable ? 'Sayt açılmadı' : 'Yoxlama alınmadı') + '</h3>' +
      '<p class="audit-lead">' + (unreachable ? 'Google bu ünvanı aça bilmədi. Ünvanı yoxlayın və ya ekspertə yazın.' : 'Yoxlama xidməti hazırda cavab vermədi. Bir az sonra yenidən yoxlayın və ya ekspertə yazın — saytınızı biz yoxlayaq.') + '</p>' +
      '<div class="path-actions">' +
        '<button class="eco-btn" type="button" data-again>Yenidən yoxla</button>' +
        '<button class="eco-btn purple" type="button" data-go="form">Ekspertə yaz</button>' +
        '<a class="eco-btn ghost" target="_blank" rel="noopener" href="' + WA + '?text=' + encodeURIComponent('Salam! Saytımın auditini istəyirəm: ' + state.url) + '">WhatsApp ↗</a>' +
      '</div>';
    body.querySelector('[data-again]').addEventListener('click', stepChoose);
    body.querySelector('[data-go="form"]').addEventListener('click', function () { toForm('Sayt: ' + state.url); });
  }

  // Formaya keçid: xidmət "Pulsuz ilkin audit", mesajda nəticə
  function toForm(text) {
    close();
    var radio = document.querySelector('input[name="lead_type"][value="service"]');
    if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change', { bubbles: true })); }
    var sel = document.querySelector('#service-select');
    if (sel) {
      Array.prototype.forEach.call(sel.options, function (o) { if (o.text === 'Pulsuz ilkin audit') sel.value = o.value; });
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
    var msg = document.querySelector('textarea[name="message"]');
    if (msg && text) msg.value = text;
    var c = document.querySelector('#contact');
    if (c) c.scrollIntoView({ behavior: 'smooth' });
    setTimeout(function () { var n = document.querySelector('#registration-form input[name="name"]'); if (n) n.focus({ preventScroll: true }); }, 600);
  }
})();
