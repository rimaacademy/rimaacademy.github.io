// RİMA Ekosistem: growth naviqatoru, kalkulyator, platformadan canlı elanlar, animasiya
(function () {
  var P = 'https://rima-platform.pages.dev';
  window.dataLayer = window.dataLayer || [];

  // 0) Sabit header: sürüşdürəndə fon əlavə olunur
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 0b) RİMA Audit Lens extension-dan gələn müraciət: formanı əvvəlcədən doldur
  try {
    var qp = new URLSearchParams(location.search);
    var auditUrl = qp.get('audit_url');
    if (auditUrl && /^https?:\/\//i.test(auditUrl)) {
      var score = (qp.get('audit_score') || '').replace(/\D/g, '').slice(0, 3);
      var radio = document.querySelector('input[name="lead_type"][value="service"]');
      if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change', { bubbles: true })); }
      var sel = document.querySelector('#service-select');
      if (sel) {
        Array.prototype.forEach.call(sel.options, function (o) { if (o.text === 'Pulsuz ilkin audit') sel.value = o.value; });
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
      var msg = document.querySelector('textarea[name="message"]');
      if (msg && !msg.value) msg.value = 'Sayt: ' + auditUrl.slice(0, 300) + (score ? '\nRİMA Audit Lens balı: ' + score + '/100' : '');
      window.dataLayer.push({ event: 'audit_lens_visit', audit_score: score });
    }
  } catch (e) {}

  // 1) Growth naviqatoru
  var routes = {
    growth: {
      kicker: 'PROBLEM: SATIŞ ARTMIR',
      title: 'Əvvəl diaqnoz. <em>Sonra büdcə.</em>',
      text: 'Reklama pul xərcləməzdən əvvəl harada itirdiyini tapırıq: kanal, mesaj, sayt, yoxsa satış prosesi. Sonra bir komanda ilə icra edib hər ay rəqəmlə ölçürük.',
      steps: [['Pulsuz ilkin audit', 'Kanallar, reklam və tracking yoxlanılır', 'GROWTH'], ['90 günlük strategiya', 'KPI, büdcə və kanal planı', 'GROWTH'], ['360° icra və dashboard', 'Kontent, reklam, CRM, aylıq hesabat', 'GROWTH']],
      a: ['#contact', 'Pulsuz ilkin audit al', 'service', 'Pulsuz ilkin audit'], b: ['#packages', 'Paketlərə bax']
    },
    ads: {
      kicker: 'MƏQSƏD: REKLAM YERLƏŞDİRMƏK',
      title: 'Bir müraciət. <em>Bütün kanallar.</em>',
      text: 'Bilbord, nəqliyyat, lift, radio, TV, rəqəmsal reklam — RİMA platformasında kataloqdan seç və ya müraciət et. Uyğun kanalı və partnyoru biz tapırıq.',
      steps: [['Reklam yerləşdir', 'İstiqamət və büdcəni qeyd et', 'PLATFORMA'], ['Fərdi təklif', 'Kanal, müddət və qiymət', 'PLATFORMA'], ['İcra və hesabat', 'Partnyorla birlikdə yerləşdirmə', 'GROWTH']],
      a: [P + '/reklam-yerlesdir', 'Reklam yerləşdir ↗'], b: [P + '/services', 'Kataloqa bax']
    },
    influencer: {
      kicker: 'MƏQSƏD: İNFLUENSER REKLAMI',
      title: 'Doğru səs. <em>Şəffaf ödəniş.</em>',
      text: 'Qiyməti əvvəlcədən görünən paketlər. Ödəniş RİMA vasitəsilə keçir, iş ödəniş təsdiqlənəndən sonra başlayır, nəticə təhvil verilməyincə influenserə köçürmə edilmir.',
      steps: [['İnfluenser seç', 'Mövzu, platforma və büdcəyə görə', 'PLATFORMA'], ['Paket və brif', 'Reels, story, post, UGC', 'PLATFORMA'], ['Ödə və nəticəni al', 'Link/QR ilə, 2 düzəliş hüququ', 'PLATFORMA']],
      a: [P + '/influencers', 'İnfluenser tap ↗'], b: [P + '/influencer-ol', 'Mən influenserəm']
    },
    learn: {
      kicker: 'MƏQSƏD: KOMANDANI GÜCLƏNDİRMƏK',
      title: 'Marketinqi <em>içəridə qur.</em>',
      text: 'Sahibkar öz biznesi üzərində 90 günlük plan qurur, komanda şirkət keysləri ilə öyrənir, yeni marketoloqlar real layihə ilə portfolio toplayır.',
      steps: [['Business Growth', 'Sahibkarlar üçün · 6 həftə · 12 dərs', 'AKADEMİYA'], ['Korporativ təlim', 'Komandanız üçün fərdi proqram', 'AKADEMİYA'], ['Full Academy', '34 dərs · 8+ portfolio işi', 'AKADEMİYA']],
      a: ['#academy', 'Proqramlara bax'], b: ['#contact', 'Korporativ təlim istə', 'service', 'Korporativ təlim və konsultasiya']
    }
  };
  var tabs = document.querySelectorAll('.nav-tab');
  var panel = document.querySelector('#nav-panel');
  function link(cfg, cls) {
    var ext = cfg[0].indexOf('http') === 0;
    var a = '<a class="eco-btn ' + cls + '" href="' + cfg[0] + '"' + (ext ? ' target="_blank" rel="noopener"' : '');
    if (cfg[2]) a += ' data-lead="' + cfg[2] + '" data-pick="' + (cfg[3] || '') + '"';
    if (cfg[3] === 'Pulsuz ilkin audit') a += ' data-audit';
    return a + '>' + cfg[1] + '</a>';
  }
  function showRoute(key) {
    var r = routes[key];
    if (!r || !panel) return;
    tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.route === key)); });
    panel.innerHTML =
      '<div><span class="section-index section-index-light">' + r.kicker + '</span><h3>' + r.title + '</h3><p>' + r.text + '</p>' +
      '<div class="nav-actions">' + link(r.a, '') + link(r.b, 'ghost') + '</div></div>' +
      '<ol class="nav-route">' + r.steps.map(function (s, i) {
        return '<li><b>0' + (i + 1) + '</b><div><strong>' + s[0] + '</strong><span>' + s[1] + '</span></div><em>' + s[2] + '</em></li>';
      }).join('') + '</ol>';
    panel.querySelectorAll('[data-pick]').forEach(function (a) {
      a.addEventListener('click', function () {
        var radio = document.querySelector('input[name="lead_type"][value="' + a.dataset.lead + '"]');
        if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change')); }
        var sel = document.querySelector('#service-select');
        if (sel && a.dataset.pick) {
          Array.prototype.forEach.call(sel.options, function (o) { if (o.text === a.dataset.pick) sel.value = o.value; });
          sel.dispatchEvent(new Event('change'));
        }
      });
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      showRoute(t.dataset.route);
      window.dataLayer.push({ event: 'navigator_select', route: t.dataset.route });
    });
  });
  if (tabs.length) showRoute('growth');

  // 2) Growth kalkulyatoru
  var calc = document.querySelector('#calc');
  if (calc) {
    var fmt = function (n) { return Math.round(n).toLocaleString('az-AZ').replace(/,/g, ' '); };
    var update = function () {
      var v = {};
      calc.querySelectorAll('input[type=range]').forEach(function (i) {
        v[i.name] = Number(i.value);
        var o = calc.querySelector('output[for="' + i.id + '"]');
        if (o) o.textContent = (i.dataset.prefix || '') + fmt(v[i.name]) + (i.dataset.suffix || '');
      });
      var leads = v.budget / v.cpl;
      var sales = leads * v.conv / 100;
      var revenue = sales * v.check;
      var roas = revenue / v.budget;
      document.querySelector('#k-leads').textContent = fmt(leads);
      document.querySelector('#k-sales').textContent = fmt(sales);
      document.querySelector('#k-revenue').textContent = fmt(revenue) + ' AZN';
      document.querySelector('#k-roas').textContent = roas.toFixed(1) + 'x';
      document.querySelector('#k-cac').textContent = sales >= 1 ? fmt(v.budget / sales) + ' AZN' : '—';
      var max = Math.max(v.budget, revenue);
      var bars = document.querySelectorAll('.calc-bars i');
      var vals = [v.budget, v.budget * .8, (v.budget + revenue) / 2.2, revenue * .85, revenue];
      bars.forEach(function (b, i) { b.style.height = Math.max(6, (vals[i] / max) * 100) + '%'; });
    };
    calc.addEventListener('input', update);
    update();
  }

  // 3) Platformadan canlı elanlar
  var feed = document.querySelector('#feed-list');
  if (feed && window.fetch) {
    var K = 'sb_publishable_o7Jwp5awZztFXMF0EbkH4A_c7yzgxEM';
    var U = 'https://awmbxktektjeaqlmfhzh.supabase.co/rest/v1/';
    var months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
    var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    fetch(U + 'announcements?select=id,title,category,published_on,featured&published=eq.true&order=featured.desc,published_on.desc&limit=3', { headers: { apikey: K, Authorization: 'Bearer ' + K } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (rows) {
        if (!rows.length) { feed.innerHTML = '<p class="feed-empty">Hələ elan yoxdur.</p>'; return; }
        feed.innerHTML = rows.map(function (a) {
          var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(a.published_on || '');
          var d = m ? Number(m[3]) + ' ' + months[Number(m[2]) - 1] + ' ' + m[1] : '';
          return '<a class="feed-item" target="_blank" rel="noopener" href="' + P + '/announcements/' + encodeURIComponent(a.id) + '"><span class="meta"><b>' + esc(a.category || 'Xəbər') + '</b>' + d + '</span><strong>' + esc(a.title) + '</strong></a>';
        }).join('');
      })
      .catch(function () { feed.innerHTML = '<p class="feed-empty">Elanlar hazırda yüklənmədi. <a href="' + P + '/announcements">Platformada bax ↗</a></p>'; });
  }

  // 4) Görünəndə yüngül animasiya
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }
})();
