// Əsas menyu. Geniş ekranda üstünə gələndə panel açılır, dar ekranda tam ekran vərəq.
(function () {
  var nav = document.querySelector('.mn'), ac = document.querySelector('.mn-ac'), bas = document.querySelector('.site-header');
  if (!nav || !ac) return;
  var bolme = [].slice.call(nav.querySelectorAll('.mn-b[data-id]')), fiqur = nav.querySelector('.mn-fiqur'), soz = nav.querySelector('.mn-soz');
  var dar = window.matchMedia('(max-width: 1180px)'), aktiv = null, saat, kim = '', titre;
  var kok = (document.querySelector('.brand-mark') || {}).src || ''; kok = kok.replace(/rima-mark\.svg.*$/, '');

  function tam() { return dar.matches; }
  function hereket() { try { var s = localStorage.getItem('rima-motion'); if (s) return s === 'on'; } catch (e) {} return !window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  // personaj menyu bəndi haqqında danışır
  function danis(a) {
    if (!a || !a.dataset.kim) return;
    soz.textContent = a.dataset.soz;
    if (kim !== a.dataset.kim) { kim = a.dataset.kim; fiqur.style.backgroundImage = 'url(' + kok + 'komanda/' + kim + '.webp?v=1)'; }
    clearInterval(titre); var n = 0; fiqur.style.setProperty('--k', 4);
    if (!hereket()) return;
    nav.classList.remove('mn-tepki'); void nav.offsetWidth; nav.classList.add('mn-tepki');
    titre = setInterval(function () { n++; fiqur.style.setProperty('--k', n > 7 ? (n % 9 === 8 ? 3 : 1) : 4 + n % 2); }, 300);
  }
  function goster(b) {
    clearTimeout(saat);
    if (aktiv === b) return;
    aktiv = b;
    bolme.forEach(function (x) { var on = x === b; x.classList.toggle('acik', on); x.querySelector('.mn-d').setAttribute('aria-expanded', String(on)); });
    nav.classList.toggle('mn-var', !!b); if (b) nav.classList.toggle('mn-qisa', !b.querySelector('.cox')); bas.classList.toggle('mn-qara', !!b && !tam());
    if (b) danis(b.querySelector('.mn-l a')); else if (!tam()) clearInterval(titre);
  }
  function vereq(on, fokus) {
    document.body.classList.toggle('mn-acildi', on); ac.setAttribute('aria-expanded', String(on)); ac.querySelector('.mn-ac-s').textContent = on ? 'Bağla' : 'Menyu';
    goster(on ? bolme[0] : null);
    if (!on) { clearInterval(titre); if (fokus) ac.focus(); }
  }
  function bagla() { vereq(false); }

  ac.addEventListener('click', function () { vereq(ac.getAttribute('aria-expanded') !== 'true'); });
  bolme.forEach(function (b) {
    var d = b.querySelector('.mn-d');
    b.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse' || dar.matches) return;
      clearTimeout(saat); saat = setTimeout(function () { goster(b); }, aktiv ? 90 : 60);
    });
    d.addEventListener('click', function (e) {
      clearTimeout(saat);
      if (!dar.matches && e.detail && aktiv === b) return;                 // siçanla açılıbsa klik bağlamasın
      goster(aktiv === b ? null : b);
      if (dar.matches && aktiv === b) setTimeout(function () { b.parentNode.scrollTo({ top: b.offsetTop - b.parentNode.offsetTop, behavior: hereket() ? 'smooth' : 'auto' }); }, 320);   // açılan başlıq görünsün
    });
    d.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); goster(b); b.querySelector('.mn-l a').focus(); } });
  });
  nav.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !tam()) { clearTimeout(saat); saat = setTimeout(function () { goster(null); }, 220); } });
  nav.querySelector('.mn-tek').addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; if (tam()) danis(this.querySelector('a')); else { clearTimeout(saat); saat = setTimeout(function () { goster(null); }, 90); } });
  ['pointerover', 'focusin'].forEach(function (t) { nav.addEventListener(t, function (e) { var a = e.target.closest('.mn-l a'); if (a && a !== danis.son) { danis.son = a; danis(a); } }); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) bagla(); });
  nav.addEventListener('focusout', function (e) { if (!tam() && e.relatedTarget && !nav.contains(e.relatedTarget)) goster(null); });
  document.addEventListener('pointerdown', function (e) { if (!tam() && aktiv && !nav.contains(e.target)) goster(null); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (document.body.classList.contains('mn-acildi')) vereq(false, true);
    else if (aktiv) { var d = aktiv.querySelector('.mn-d'); goster(null); d.focus(); }
  });
  dar.addEventListener('change', bagla);
})();
