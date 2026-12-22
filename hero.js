// Hero sistemi: altı düyün, bir mərkəz. Seçilən düyünə mərkəzdən xətt çəkilir.
(() => {
  const box = document.querySelector('.hx-system');
  if (!box) return;
  const nodes = [...box.querySelectorAll('.hx-node')];
  const title = box.querySelector('.hx-read h2');
  const text = box.querySelector('.hx-read p');
  const live = box.querySelector('.hx-live');
  const dot = box.querySelector('.hx-lines circle');
  const bar = box.querySelector('.hx-bar');
  const toggle = box.querySelector('.hx-toggle');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.16,1,.3,1)';
  let current = 0;

  const restart = (el, name) => { el.classList.remove(name); void el.getBoundingClientRect(); el.classList.add(name); };

  function show(i) {
    current = i;
    nodes.forEach((n, k) => n.setAttribute('aria-pressed', String(k === i)));
    title.textContent = nodes[i].dataset.title;
    text.textContent = nodes[i].dataset.text;
    const d = nodes[i].dataset.path;
    live.setAttribute('d', d);
    dot.style.offsetPath = `path("${d}")`;
    dot.style.offsetDistance = '100%';
    restart(title, 'hx-swap');
    restart(text, 'hx-swap');
    restart(bar, 'is-run');
    if (calm.matches) {
      [live, dot].forEach((el) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: 'ease' }));
      return;
    }
    const len = live.getTotalLength();
    live.animate([{ strokeDasharray: len, strokeDashoffset: len }, { strokeDasharray: len, strokeDashoffset: 0 }], { duration: 900, easing: ease });
    dot.animate([{ offsetDistance: '0%' }, { offsetDistance: '100%' }], { duration: 900, easing: ease });
  }

  function stop(on) {
    box.classList.toggle('is-stopped', on);
    toggle.setAttribute('aria-label', on ? 'Avtomatik keçidi başlat' : 'Avtomatik keçidi dayandır');
  }

  nodes.forEach((n, i) => n.addEventListener('click', () => { show(i); stop(true); }));
  bar.addEventListener('animationend', () => show((current + 1) % nodes.length));
  toggle.addEventListener('click', () => { const on = !box.classList.contains('is-stopped'); stop(on); if (!on) show((current + 1) % nodes.length); });

  // Oxuyarkən və ekrandan çıxanda gözləyir
  const hold = { hover: false, focus: false, away: false };
  const set = (key, value) => { hold[key] = value; box.classList.toggle('is-held', hold.hover || hold.focus || hold.away); };
  box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') set('hover', true); });
  box.addEventListener('pointerleave', () => set('hover', false));
  box.addEventListener('focusin', (e) => set('focus', e.target.matches(':focus-visible')));
  box.addEventListener('focusout', () => set('focus', false));
  new IntersectionObserver(([e]) => set('away', !e.isIntersecting), { threshold: 0.3 }).observe(box);

  show(0);
})();
