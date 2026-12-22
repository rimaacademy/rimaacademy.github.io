// Hero düyünü. Altı lent başlığın ətrafında hörülür, z oxuna görə hərflərin arxasından və önündən keçir.
(() => {
  const hero = document.querySelector('.hx');
  if (!hero) return;
  const back = hero.querySelector('.hx-back');
  const front = hero.querySelector('.hx-front');
  const dock = hero.querySelector('.hx-dock');
  const tabs = [...dock.querySelectorAll('button')];
  const note = hero.querySelector('.hx-note');
  const toggle = hero.querySelector('.hx-motion');
  const EASE = 'cubic-bezier(.16,1,.3,1)';
  const N = 6;

  // Sistem ayarı hərəkəti azaldırsa, sakit kadr göstərilir. Ziyarətçi düymə ilə özü yandıra bilər.
  let saved = null;
  try { saved = localStorage.getItem('rima-motion'); } catch (e) { /* yaddaş bağlıdır */ }
  let moving = saved ? saved === 'on' : !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0, picked = false, nextAt = 0, burst = 0;

  function select(i, byUser) {
    current = i;
    tabs.forEach((t, k) => t.setAttribute('aria-pressed', String(k === i)));
    const cols = getComputedStyle(dock).getPropertyValue('--cols').trim() || 6;
    dock.style.setProperty('--col', i % cols);
    dock.style.setProperty('--row', Math.floor(i / cols));
    note.textContent = tabs[i].dataset.note;
    if (moving) note.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: EASE });
    if (byUser) { picked = true; burst = moving ? 1 : 0; }
    wake();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i, true));
    t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && i !== current) select(i, true); });
  });
  dock.addEventListener('pointerleave', () => { picked = false; nextAt = performance.now() + 4000; });

  // Lentlər
  const gl = back.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  const ctx = front.getContext('2d');
  const VS = `
precision highp float;
attribute vec2 a;                       // x lent boyu 0..1, y kəsik bucağı
uniform float uTime, uPhase, uRad, uThick, uTilt, uOpen;
uniform vec2 uView, uRing, uCenter, uMouse;
varying vec3 vN; varying float vZ, vX, vS;
const float TAU = 6.2831853;
vec3 curve(float s) {
  float t = s * TAU, w = 3.0 * t + uPhase + uTime * .42;
  vec2 c = vec2(cos(t), sin(t));
  c /= pow(pow(abs(c.x), 3.2) + pow(abs(c.y), 3.2), 1.0 / 3.2);   // küncləri yumru düzbucaqlı
  vec2 n = normalize(c * abs(c) * uRing.yx);
  float breathe = 1.0 + .16 * sin(2.0 * t - uTime * .5 + uPhase);
  vec3 p = vec3(c * uRing * uOpen + n * uThick * breathe * cos(w), uThick * 1.25 * sin(w));
  float ax = uTilt + uMouse.y * .22, ay = uMouse.x * .26 + .05 * sin(uTime * .3);
  p.yz = mat2(cos(ax), sin(ax), -sin(ax), cos(ax)) * p.yz;
  p.xz = mat2(cos(ay), -sin(ay), sin(ay), cos(ay)) * p.xz;
  return p;
}
void main() {
  vec3 p = curve(a.x), q = curve(a.x + .0015);
  vec3 T = normalize(q - p), U = normalize(cross(T, vec3(.13, .21, 1.0))), V = cross(T, U);
  vec3 n = U * cos(a.y) + V * sin(a.y);
  p += n * uRad;
  float k = 1500.0 / (1500.0 - p.z);
  vec2 s = (uCenter + p.xy * k) / uView * 2.0;
  gl_Position = vec4(s, -p.z / 1500.0, 1.0);
  vN = n; vZ = p.z; vX = s.x; vS = a.x;
}`;
  const FS = `
precision highp float;
uniform float uSide, uAct, uTime, uPhase;
varying vec3 vN; varying float vZ, vX, vS;
void main() {
  if (uSide > .5 && vZ < 0.0) discard;
  vec3 purple = vec3(.345, .271, .78), terra = vec3(.725, .365, .314), orange = vec3(1.0, .396, 0.0), deep = vec3(.204, .145, .561);
  float g = clamp(vX * .55 + .5, 0.0, 1.0);
  vec3 grad = g < .55 ? mix(purple, terra, g / .55) : mix(terra, orange, (g - .55) / .45);
  vec3 base = mix(mix(deep, grad, .42), grad * 1.12, uAct);
  vec3 n = normalize(vN);
  float light = .42 + .62 * max(dot(n, normalize(vec3(-.4, .75, .6))), 0.0);
  float spec = pow(max(dot(n, normalize(vec3(-.25, .6, .95))), 0.0), 34.0);
  float run = fract(vS * 2.0 - uTime * .16 + uPhase * .16);
  float pulse = smoothstep(.88, .985, run) * smoothstep(1.0, .985, run);
  vec3 c = base * light + spec * mix(.28, .75, uAct) + pulse * mix(vec3(.2, .16, .34), vec3(.7, .42, .22), uAct);
  c *= mix(.5, 1.0, smoothstep(-260.0, 90.0, vZ));
  float o = uSide > .5 ? smoothstep(.15, .9, uAct) : 1.0;
  gl_FragColor = vec4(c * o, o);
}`;
  let prog, loc, count;
  const act = Array(N).fill(0);
  function setup() {
    if (!gl) return false;
    const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    prog = gl.createProgram();
    gl.attachShader(prog, make(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
    const SEG = 420, SIDE = 12, v = [], ix = [];
    for (let i = 0; i <= SEG; i++) for (let j = 0; j <= SIDE; j++) v.push(i / SEG, (j / SIDE) * Math.PI * 2);
    for (let i = 0; i < SEG; i++) for (let j = 0; j < SIDE; j++) { const p = i * (SIDE + 1) + j, q = p + SIDE + 1; ix.push(p, q, p + 1, p + 1, q, q + 1); }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
    count = ix.length;
    const at = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    loc = {}; ['uTime', 'uPhase', 'uRad', 'uThick', 'uTilt', 'uOpen', 'uView', 'uRing', 'uCenter', 'uMouse', 'uSide', 'uAct'].forEach((k) => { loc[k] = gl.getUniformLocation(prog, k); });
    gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
    return true;
  }
  let ready = false;
  try { ready = setup(); } catch (e) { console.warn('Hero 3D açılmadı', e); }
  back.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ready = false; });
  back.addEventListener('webglcontextrestored', () => { ready = setup(); wake(); });

  let W = 0, H = 0, geo;
  function measure() {
    W = hero.clientWidth; H = hero.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    [back, front].forEach((c) => { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
    const box = hero.getBoundingClientRect(), h = hero.querySelector('h1').getBoundingClientRect(), small = W <= 760;
    const d = dock.getBoundingClientRect();
    const thick = small ? 24 : Math.min(W * .032, H * .066);
    // Halqa başlığın üstündən istiqamət zolağının arxasına qədər bütün məzmunu əhatə edir
    const top = h.top - box.top + (small ? -14 : -4), bottom = d.bottom - box.top - (small ? 30 : 0);
    const rx = small ? W * .5 : Math.min(Math.max(h.width, d.width) / 2 + thick * 1.9, W / 2 - thick * 1.4);
    geo = { thick, rx, ry: (bottom - top) / 2, cy: (top + bottom) / 2, rad: small ? 4 : Math.max(5, Math.min(W * .005, 10)) };
    wake();
  }

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  hero.addEventListener('pointermove', (e) => { if (!moving || e.pointerType !== 'mouse') return; mouse.tx = (e.clientX / W) * 2 - 1; mouse.ty = (e.clientY / H) * 2 - 1; });
  hero.addEventListener('pointerleave', () => { mouse.tx = mouse.ty = 0; });

  let clock = 7.3, last = 0, born = null, raf = 0, seen = true;
  function draw(side) {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(loc.uSide, side);
    for (let i = 0; i < N; i++) {
      if (side && act[i] < .15) continue;
      gl.uniform1f(loc.uPhase, (i / N) * Math.PI * 2);
      gl.uniform1f(loc.uAct, act[i]);
      gl.uniform1f(loc.uRad, geo.rad * (.72 + act[i] * .85));
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
    }
  }
  function frame(now) {
    raf = 0;
    const dt = Math.min((now - last) / 1000, .05); last = now;
    if (moving) {
      clock += dt * (1 + burst * 5);
      burst *= Math.exp(-dt * 2.6);
      mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 4); mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 4);
      if (!picked && !dock.contains(document.activeElement) && now > nextAt) { if (nextAt) select((current + 1) % N); nextAt = now + 4000; }
    }
    let settled = true;
    for (let i = 0; i < N; i++) { const to = i === current ? 1 : 0; act[i] = moving ? act[i] + (to - act[i]) * Math.min(1, dt * 5) : to; if (Math.abs(to - act[i]) > .01) settled = false; }
    if (ready && geo) {
      if (born === null) born = now;
      const p = moving ? Math.min(1, (now - born) / 1800) : 1, intro = 1 - Math.pow(1 - p, 5);
      const scroll = Math.min(1, Math.max(0, scrollY / H)) * (moving ? 1 : 0);
      gl.viewport(0, 0, back.width, back.height);
      gl.uniform1f(loc.uTime, clock);
      gl.uniform1f(loc.uThick, geo.thick * (.25 + .75 * intro) * (1 + burst * .22 + scroll * .9));
      gl.uniform1f(loc.uTilt, -.2 - scroll * .9 + (1 - intro) * 1.3);
      gl.uniform1f(loc.uOpen, .2 + .8 * intro + scroll * .35);
      gl.uniform2f(loc.uView, W, H);
      gl.uniform2f(loc.uRing, geo.rx, geo.ry);
      gl.uniform2f(loc.uCenter, 0, H / 2 - geo.cy);
      gl.uniform2f(loc.uMouse, mouse.x, mouse.y);
      draw(1);
      ctx.clearRect(0, 0, front.width, front.height); ctx.drawImage(back, 0, 0);
      draw(0);
    }
    if (seen && (moving || !settled)) wake();
  }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(hero);
  new ResizeObserver(measure).observe(hero);
  document.fonts?.ready.then(measure);

  function setMoving(on, save) {
    moving = on;
    toggle.setAttribute('aria-pressed', String(on));
    toggle.querySelector('span').textContent = on ? 'Hərəkəti dayandır' : 'Hərəkəti yandır';
    if (save) { try { localStorage.setItem('rima-motion', on ? 'on' : 'off'); } catch (e) { /* yaddaş bağlıdır */ } }
    if (on) { nextAt = 0; picked = false; }
    wake();
  }
  toggle.addEventListener('click', () => { const on = !moving; setMoving(on, true); if (on) { born = null; enter(); } });

  // Hərflər bir-bir düşür, qalan elementlər arxasınca gəlir
  function enter() {
    hero.querySelectorAll('h1 b').forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(.7em) rotate(8deg) scale(.8)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: 150 + i * 28, easing: EASE, fill: 'backwards' }));
    [...hero.querySelector('.hx-ui').children].forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: 620 + i * 80, easing: EASE, fill: 'backwards' }));
  }

  setMoving(moving, false);
  select(0);
  if (moving) enter();
})();
