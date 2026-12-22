// RİMAlılar. Bir nəfər danışır, qalanları ona baxır. Üstünə gələndə, toxunanda və ya sürüşdürəndə növbə dəyişir.
(function () {
  var sehne = document.querySelector('.km-sehne');
  if (!sehne) return;
  var siyahi = sehne.querySelector('.km-siyahi'), uzv = [].slice.call(sehne.querySelectorAll('.km-uzv'));
  // hərəkət ayarı hero ilə ortaqdır, iki düymə bir-birini təkrarlayır
  var esas = document.querySelector('.hx-motion:not(.km-motion)'), oz = sehne.querySelector('.km-motion');
  var canli = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function eyni() {
    if (esas) {
      canli = esas.getAttribute('aria-pressed') === 'true';
      oz.hidden = false; oz.setAttribute('aria-pressed', String(canli)); oz.querySelector('span').textContent = esas.querySelector('span').textContent;
    }
    sehne.classList.toggle('km-canli', canli);
  }
  eyni();
  if (esas) {
    oz.addEventListener('click', function () { esas.click(); });
    new MutationObserver(eyni).observe(esas, { attributes: true, attributeFilter: ['aria-pressed'] });
  }
  var dar = window.matchMedia('(max-width: 1180px)'), aktiv = -1, gorunur = false, dayan = false, kadr = 0, sayac = 0;

  function qoy(i, k) { uzv[i].querySelector('.km-fiqur i').style.setProperty('--k', k); }
  function bax(i) { return i === aktiv ? 4 + kadr : (i < aktiv ? 2 : 1); }
  function ciz() { uzv.forEach(function (_, i) { qoy(i, bax(i)); }); }
  function danis(i) {
    if (i === aktiv) return;
    aktiv = i; kadr = 0; sayac = 0;
    uzv.forEach(function (u, k) {
      u.classList.toggle('danisir', k === i);
      u.querySelector('.km-duyme').setAttribute('aria-pressed', String(k === i));
    });
    ciz();
  }
  function surusur() { return dar.matches; }

  // şəkillər bölmə yaxınlaşanda yüklənir
  function yukle() { uzv.forEach(function (u) { var f = u.querySelector('.km-fiqur i'); f.style.backgroundImage = 'url(' + f.dataset.sekil + ')'; }); }
  if ('IntersectionObserver' in window) {
    var y = new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { yukle(); y.disconnect(); } }, { rootMargin: '900px' });
    y.observe(sehne);
    new IntersectionObserver(function (e) { gorunur = e[e.length - 1].isIntersecting; sehne.classList.toggle('isleyir', gorunur); }, { threshold: .25 }).observe(sehne);
  } else { yukle(); gorunur = true; sehne.classList.add('isleyir'); }

  uzv.forEach(function (u, i) {
    var d = u.querySelector('.km-duyme');
    d.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !surusur()) { dayan = true; danis(i); } });
    d.addEventListener('focus', function () { if (d.matches(':focus-visible')) { dayan = true; danis(i); } });
    d.addEventListener('click', function () {
      dayan = true; danis(i);
      if (surusur()) siyahi.scrollTo({ left: u.offsetLeft - (siyahi.clientWidth - u.offsetWidth) / 2, behavior: canli ? 'smooth' : 'auto' });
    });
  });
  sehne.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { dayan = false; sayac = 0; } });

  // telefonda ortadakı adam danışır
  var gozle;
  siyahi.addEventListener('scroll', function () {
    clearTimeout(gozle);
    gozle = setTimeout(function () {
      if (!surusur()) return;
      var orta = siyahi.scrollLeft + siyahi.clientWidth / 2, en = 0, f = Infinity;
      uzv.forEach(function (u, i) { var m = Math.abs(u.offsetLeft + u.offsetWidth / 2 - orta); if (m < f) { f = m; en = i; } });
      danis(en);
    }, 70);
  }, { passive: true });

  danis(0);
  setInterval(function () {                       // əl hərəkəti və növbə
    if (!canli || !gorunur || document.hidden) return;
    kadr = 1 - kadr; qoy(aktiv, 4 + kadr);
    if (!dayan && !surusur() && ++sayac >= 10) danis((aktiv + 1) % uzv.length);
  }, 380);
  setInterval(function () {                       // göz qırpma
    if (!canli || !gorunur || document.hidden) return;
    var i = Math.floor(Math.random() * uzv.length);
    if (i === aktiv) return;
    qoy(i, 3); setTimeout(function () { qoy(i, bax(i)); }, 130);
  }, 900);
})();
