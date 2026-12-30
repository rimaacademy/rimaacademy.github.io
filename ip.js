// Hər qapıya bir ip. Ekranın kənarından gəlir, bir düyündə hörülür və qapılara gedir. Kənar kitabxana yoxdur.
(() => {
  const ip = document.querySelector('.ip'); if (!ip) return;
  const cv = ip.querySelector('.ip-c'), k = [...ip.querySelectorAll('.ip-k')], dg = ip.querySelector('.ip-dg'), dur = ip.querySelector('.ip-dur');
  let yad = null; try { yad = localStorage.getItem('rima-motion'); } catch { /* yaddaş bağlıdır */ }
  let get = yad !== 'off';
  let secim = 0; const IPS = k.length;

  // ---------- qapı seçimi, WebGL olmasa da işləyir ----------
  function sec(i, istifadeci) {
    if (i === secim && istifadeci) return;
    secim = i; ip.dataset.hub = k[i].dataset.hub;
    k.forEach((q, j) => { const on = j === i; q.classList.toggle('acik', on); q.firstElementChild.setAttribute('aria-expanded', String(on)); q.querySelector('.ip-ic').inert = !on; });
    if (istifadeci) { window.dataLayer = window.dataLayer || []; dataLayer.push({ event: 'hub_select', hub: k[i].dataset.hub }); dispatchEvent(new CustomEvent('rima-hub', { detail: k[i].dataset.hub })); if (get) { vur[i].v -= 9; isiq[i] = 1; } oyat(900); }
  }
  k.forEach((q, i) => { q.firstElementChild.addEventListener('click', () => sec(i, true)); q.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && i !== secim && get) { vur[i].v += 3; isiq[i] = Math.max(isiq[i], .6); } }); });

  // ---------- fizika ----------
  const vur = k.map((_, i) => ({ x: i ? 1 : 0, v: 0 })), aktiv = k.map((_, i) => (i ? 0 : 1)), isiq = k.map(() => 0);   // vur.x ipin boşluğu, 0 dartılıb
  const don = { x: 0, y: 0, vx: 0, vy: 0 }, sic = { x: 0, y: 0, tx: 0, ty: 0 };
  let tut = null;
  ip.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { sic.tx = e.clientX / W * 2 - 1; sic.ty = e.clientY / H * 2 - 1; } });
  dg.addEventListener('pointerdown', (e) => { tut = [e.clientX, e.clientY]; dg.setPointerCapture(e.pointerId); });
  dg.addEventListener('pointermove', (e) => { if (!tut) return; const dx = e.clientX - tut[0], dy = e.clientY - tut[1]; tut = [e.clientX, e.clientY]; don.y += dx * .008; don.x -= dy * .008; don.vy = dx * .3; don.vx = -dy * .3; oyat(1200); });
  for (const n of ['pointerup', 'pointercancel']) dg.addEventListener(n, () => { tut = null; });

  // ---------- WebGL ----------
  const gl = cv.getContext('webgl', { alpha: true, antialias: true });
  const VS = 'precision highp float;attribute vec3 p,n;attribute vec2 u;uniform vec2 V;varying vec3 N;varying vec2 U;varying float Z;void main(){float k=1500./(1500.-p.z);vec2 c=vec2(p.x-V.x*.5,V.y*.5-p.y)*k;gl_Position=vec4(c/V*2.,-p.z/1500.,1.);N=vec3(n.x,-n.y,n.z);U=u;Z=p.z;}';
  const FS = `precision highp float;varying vec3 N;varying vec2 U;varying float Z;uniform vec3 C;uniform float A,T,G,I,M;
void main(){if(U.x>G)discard;
 float w=U.y*3.+U.x*.21,g=sin(w);                                   // hörmə naxışı
 vec3 n=normalize(N+vec3(.22,.1,0.)*cos(w)*.8);
 float d=max(dot(n,normalize(vec3(-.45,.75,.55))),0.),s=pow(max(dot(n,normalize(vec3(-.3,.62,.9))),0.),26.);
 vec3 c=C*(.3+.85*d)*(.74+.26*g);
 c+=mix(C,vec3(1.),.55)*s*(.3+.5*A);
 c+=C*pow(1.-max(n.z,0.),3.)*.35;
 float r=fract(U.x/520.-T*.42),q=smoothstep(.9,.985,r)*smoothstep(1.,.985,r);
 c+=mix(C,vec3(1.),.7)*q*M*(.12+.75*A+I);
 float f=(U.x/G);c+=mix(C,vec3(1.),.6)*I*exp(-pow((f-(1.-I))*7.,2.));   // seçiləndə bir işıq keçir
 c*=mix(.42,1.,smoothstep(-190.,70.,Z))*mix(.82,1.1,A);
 gl_FragColor=vec4(c,1.);}`;
  const RENG = [[1, .396, 0], [.42, .33, .93], [.945, .604, .69], [.7, .86, .1]];
  let pr, L, buf, vb, ib, TEL = 0, YAN = 0, say = 0, hazir = false;
  function qur() {
    if (!gl) return false;
    const m = (t, s) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); return h; };
    pr = gl.createProgram(); gl.attachShader(pr, m(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, m(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    L = {}; for (const n of ['V', 'C', 'A', 'T', 'G', 'I', 'M']) L[n] = gl.getUniformLocation(pr, n);
    vb = gl.createBuffer(); ib = gl.createBuffer(); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0); TEL = 0; return true;
  }
  function tor(tel, yan) {
    if (tel === TEL && yan === YAN) return; TEL = tel; YAN = yan; buf = new Float32Array(IPS * tel * (yan + 1) * 8); const ix = [];
    for (let i = 0; i < IPS; i++) for (let a = 0; a < tel - 1; a++) for (let j = 0; j < yan; j++) { const p = (i * tel + a) * (yan + 1) + j, q = p + yan + 1; ix.push(p, q, p + 1, p + 1, q, q + 1); }
    say = ix.length / IPS; gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, buf.byteLength, gl.DYNAMIC_DRAW);
    [['p', 3, 0], ['n', 3, 12], ['u', 2, 24]].forEach(([n, s, o]) => { const l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 32, o); });
  }
  try { hazir = qur(); } catch (e) { console.warn('İplər açılmadı', e); }
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); hazir = false; });
  cv.addEventListener('webglcontextrestored', () => { hazir = qur(); olc(); });

  // ---------- WebGL yoxdursa, eyni iplər adi 2D ilə çəkilir ----------
  const x2 = gl ? null : cv.getContext('2d');
  function cek2(yollar, uz, bo) {
    const d = cv.width / W, P = 3, h = []; x2.setTransform(d, 0, 0, d, 0, 0); x2.clearRect(0, 0, W, H); x2.lineJoin = 'round';
    yollar.forEach((y, i) => { const n = Math.floor((y.length - 1) * bo); for (let a = 0; a < n; a += P) { const b = Math.min(a + P, n); h.push([y[(a + b) >> 1][2] + i * .01, i, y.slice(Math.max(0, a - 1), b + 1), a / n]); } });
    h.sort((a, b) => a[0] - b[0]);
    const xett = (l, ox, oy) => { x2.beginPath(); l.forEach((p, j) => { const q = 1500 / (1500 - p[2]), x = W / 2 + (p[0] - W / 2) * q + ox, yy = H / 2 + (p[1] - H / 2) * q + oy; if (j) x2.lineTo(x, yy); else x2.moveTo(x, yy); }); x2.stroke(); };
    for (const [z, i, l, u] of h) {
      const r = rad * (.86 + aktiv[i] * .2), f = Math.max(.34, Math.min(1, .72 + z / 420)) * (.82 + aktiv[i] * .26), n = (((u * uz[i] / 520 - saat * .42) % 1) + 1) % 1, g = (get && n > .9 ? (n - .9) * 7 : 0) * (.25 + aktiv[i] * .75) + isiq[i] * Math.exp(-(((u - 1 + isiq[i]) * 7) ** 2));
      const c = (k, ag) => 'rgb(' + RENG[i].map((v) => Math.round(255 * Math.min(1, v * k + ag))).join() + ')';
      x2.lineCap = 'butt'; x2.strokeStyle = '#151515'; x2.lineWidth = r * 2 + 5; xett(l, 0, 0);
      x2.lineCap = 'round'; x2.strokeStyle = c(f * .62, 0); x2.lineWidth = r * 2; xett(l, 0, 0);
      x2.strokeStyle = c(f, g * .5); x2.lineWidth = r * 1.3; xett(l, -r * .16, -r * .22);
      x2.strokeStyle = c(f, .12 + aktiv[i] * .22 + g); x2.lineWidth = r * .3; xett(l, -r * .34, -r * .46);
    }
  }

  // ---------- ölçülər ----------
  let W = 1, H = 1, cx = 0, cy = 0, R = 100, rad = 9, mSag = 0, dar = false, yuva = [];
  function olc() {
    const b = ip.getBoundingClientRect(); W = ip.clientWidth; H = ip.clientHeight; dar = W <= 900;
    const d = Math.min(devicePixelRatio || 1, dar ? 1.75 : 1.6), w = Math.round(W * d), h = Math.round(H * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const q = k[0].parentNode.getBoundingClientRect().top - b.top, h1 = ip.querySelector('h1'), hb = h1.getBoundingClientRect(), sozEn = Math.max(...[...h1.children].map((s) => s.offsetWidth));
    if (dar) { const ust = hb.bottom - b.top - 6; R = Math.min((q - ust) * .40, W * .24); cx = W - R * 1.32 - 8; cy = (ust + q) / 2 + 4; rad = 5.6; }
    else { mSag = hb.left - b.left + sozEn; const sol = mSag + 24, sag = W - 24; R = Math.min((sag - sol) * .5, (q - 96) * .43, 270); cx = Math.max(sol + R, Math.min((sol + sag) / 2, W - Math.max(24, (W - 1240) / 2) - R)); cy = 96 + (q - 96) * .47; rad = Math.max(8, Math.min(W * .0088, 13.500)); }
    dg.style.cssText = `left:${cx - R}px;top:${cy - R}px;width:${R * 2}px;height:${R * 2}px`;
    yuva = k.map((x, i) => { const o = x.querySelector('button i').getBoundingClientRect(); return dar ? [W - 29 - (IPS - 1 - i) * 24, q + 4] : [o.left + o.width / 2 - b.left, q + 4]; });
    oyat(0);
  }

  // ---------- ipin yolu ----------
  const X = [], bez = (a, b, c, d, u) => { const v = 1 - u; return [0, 1, 2].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * c[j] + u * u * u * d[j]); };
  function duyun(t, i, sx, cxr, sy, cyr, ac) {
    const r = (2 + Math.cos(3 * t) * 1.02) / 3, c2 = Math.cos(2 * t), s2 = Math.sin(2 * t), f = i * 6.2832 / IPS + t * 2.5, ro = rad / R * ((IPS > 3 ? 1.58 : 1.32) + ac * 1.4);
    let x = r * c2 + Math.cos(f) * ro * c2, y = r * s2 + Math.cos(f) * ro * s2, z = Math.sin(3 * t) * .36 + Math.sin(f) * ro;
    let y1 = y * cxr - z * sx, z1 = y * sx + z * cxr; const x1 = x * cyr + z1 * sy; z1 = -x * sy + z1 * cyr;
    return [cx + x1 * R, cy + y1 * R, z1 * R];
  }
  function yol(i, t, ac) {
    const ax = .5 + don.x + sic.y * .16 + (get ? Math.sin(t * .37) * .07 : 0), ay = -.18 + don.y + sic.x * .3 + (get ? Math.sin(t * .29) * .12 : 0);
    const s = Math.sin(ax), c = Math.cos(ax), sy = Math.sin(ay), cy2 = Math.cos(ay), D = (q) => duyun(q, i, s, c, sy, cy2, ac);
    const T0 = .62, T1 = T0 + 6.2832 * .93, n0 = Math.round(TEL * .15), n2 = Math.round(TEL * .23), n1 = TEL - n0 - n2;
    const a = D(T0), a1 = D(T0 + .02), b = D(T1), b1 = D(T1 - .02), nor = (p, q) => { const v = [p[0] - q[0], p[1] - q[1], p[2] - q[2]], l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
    const ta = nor(a1, a), tb = nor(b, b1);
    const E = dar ? [[W * 1.2, cy - R * .5, -120], [W * 1.2, cy + R * .5, -130], [W * 1.2, cy + R * .1, -150], [W * 1.2, cy + R * .9, -140]][i] : [[W * 1.14 + 60, cy - R * .9, -170], [cx + R * .9, -140, -200], [W * 1.14 + 60, cy + R * .4, -120], [W * 1.14 + 60, cy - R * .25, -210]][i];
    const u1 = a.map((v, j) => v - ta[j] * R * 1.15), Y = [yuva[i][0], yuva[i][1], 20], bos = Math.max(-.4, vur[i].x), saga = Math.sin(t * .9 + i * 2) * (get ? .16 : 0);
    const b2 = b.map((v, j) => v + tb[j] * R * (.75 + bos * .35)), en = Y[1] - b[1], b3 = [Y[0] + (bos * 70 + saga * 40) * (dar ? .4 : 1), Y[1] - Math.max(60, en * (.62 + bos * .3)), 40 + bos * 60];
    if (!dar) {   // mətnin altındakı qapıya gedən ip yazının arxasından keçmir, qapıların üstü ilə gəlir
      let w = Math.min(1, Math.max(0, (mSag + 60 - Y[0]) / 160)); w = w * w * (3 - 2 * w); const q = (c, h) => c + (h - c) * w;
      b3[0] = q(b3[0], Math.max(mSag + 30, Y[0] + 120)); b3[1] = q(b3[1], Y[1] - 8 - Math.max(0, bos) * 4); b3[2] = q(b3[2], 10); Y[0] = q(Y[0], Y[0] + 14); Y[1] = q(Y[1], Y[1] - 8);
    }
    let m = 0;
    for (let q = 0; q < n0; q++) X[m++] = bez(E, [(E[0] + u1[0]) / 2, (E[1] + u1[1]) / 2 - 30, -150], u1, a, q / n0);
    for (let q = 0; q < n1; q++) X[m++] = D(T0 + (T1 - T0) * q / n1);
    for (let q = 0; q < n2; q++) { const u = q / (n2 - 1), p = bez(b, b2, b3, Y, u), dal = Math.sin(u * Math.PI) * Math.sin(u * 9 - t * 9) * Math.abs(vur[i].v) * 1.6; p[0] += dal; X[m++] = p; }
  }
  function boru(i, r) {
    let N = [0, 0, 1], len = 0, o = i * TEL * (YAN + 1) * 8;
    for (let a = 0; a < TEL; a++) {
      const p = X[a], q = X[Math.min(a + 1, TEL - 1)], w = X[Math.max(a - 1, 0)]; let tx = q[0] - w[0], ty = q[1] - w[1], tz = q[2] - w[2]; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l;
      if (a) len += Math.hypot(p[0] - w[0], p[1] - w[1], p[2] - w[2]);
      const d = N[0] * tx + N[1] * ty + N[2] * tz; let nx = N[0] - tx * d, ny = N[1] - ty * d, nz = N[2] - tz * d; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl; N = [nx, ny, nz];
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
      for (let j = 0; j <= YAN; j++) { const f = j / YAN * 6.28318, c = Math.cos(f), s = Math.sin(f), x = nx * c + bx * s, y = ny * c + by * s, z = nz * c + bz * s; buf[o++] = p[0] + x * r; buf[o++] = p[1] + y * r; buf[o++] = p[2] + z * r; buf[o++] = x; buf[o++] = y; buf[o++] = z; buf[o++] = len; buf[o++] = f; }
    }
    return len;
  }

  // ---------- kadr ----------
  let raf = 0, son = 0, saat = 4, dogum = null, gor = true, bitme = 0;
  function kadr(now) {
    raf = 0; const dt = Math.min((now - son) / 1000, .04) || .016; son = now; if (get) saat += dt;
    let sakit = !tut;
    for (let i = 0; i < IPS; i++) {
      const h = i === secim ? 1 : 0; aktiv[i] = get ? aktiv[i] + (h - aktiv[i]) * Math.min(1, dt * 7) : h; isiq[i] = get ? Math.max(0, isiq[i] - dt * .9) : 0;
      const v = vur[i], he = i === secim ? 0 : 1; if (get) { v.v += (-(v.x - he) * 130 - v.v * 7) * dt; v.x += v.v * dt; } else { v.x = he; v.v = 0; }
    }
    if (!tut) { don.vx += (-don.x * 26 - don.vx * 3.4) * dt; don.vy += (-don.y * 26 - don.vy * 3.4) * dt; don.x += don.vx * dt; don.y += don.vy * dt; if (Math.abs(don.x) + Math.abs(don.y) > .01) sakit = false; }
    sic.x += (sic.tx - sic.x) * Math.min(1, dt * 4); sic.y += (sic.ty - sic.y) * Math.min(1, dt * 4); if (!get) sic.x = sic.y = 0;
    if (hazir || x2) {
      if (dogum === null) dogum = now; const p = get ? Math.min(1, (now - dogum) / 1900) : 1, bo = 1 - (1 - p) ** 3, ac = Math.min(1, Math.max(0, scrollY / H)) * (get ? 1 : 0);
      if (x2) TEL = dar ? 150 : 240; else tor(dar ? 190 : 300, dar ? 8 : 12);
      const uz = [], yollar = []; for (let i = 0; i < IPS; i++) { yol(i, saat, ac); window.RIMA_QIS?.ip(i, X, TEL, W, H); if (x2) { yollar[i] = X.slice(0, TEL); uz[i] = yollar[i].reduce((s, p, j, l) => (j ? s + Math.hypot(p[0] - l[j - 1][0], p[1] - l[j - 1][1]) : 0), 0); } else uz[i] = boru(i, rad * (.86 + aktiv[i] * .2)); }
      window.RIMA_QIS?.kadr(W, H, rad, bo, saat, get, isiq);   // yeni-il.js, mövsüm bitəndə yoxdur
      if (x2) { cek2(yollar, uz, bo); davam(sakit, now); return; }
      gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, buf);
      gl.uniform2f(L.V, W, H); gl.uniform1f(L.T, saat); gl.uniform1f(L.M, get ? 1 : 0);
      for (let i = 0; i < IPS; i++) { gl.uniform3fv(L.C, RENG[i]); gl.uniform1f(L.A, aktiv[i]); gl.uniform1f(L.I, isiq[i]); gl.uniform1f(L.G, uz[i] * bo + 1); gl.drawElements(gl.TRIANGLES, say, gl.UNSIGNED_SHORT, i * say * 2); }
    }
    davam(sakit, now);
  }
  function davam(sakit, now) { if (gor && !document.hidden && (get || !sakit || now < bitme)) oyat(0); }
  function oyat(ms) { if (ms) bitme = performance.now() + ms; if (!raf) raf = requestAnimationFrame(kadr); }
  new IntersectionObserver(([e]) => { gor = e.isIntersecting; document.documentElement.classList.toggle('ip-gor', e.intersectionRatio > .45); if (gor) oyat(0); }, { threshold: [0, .45] }).observe(ip);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { son = performance.now(); oyat(0); } });
  const ro = new ResizeObserver(olc); ro.observe(ip); k.forEach((x) => ro.observe(x));
  document.fonts?.ready.then(olc);

  function hereket(on, yaz) {
    get = on; dur.setAttribute('aria-pressed', String(!on)); dur.lastElementChild.textContent = on ? 'Hərəkəti dayandır' : 'Hərəkəti davam etdir';
    if (yaz) try { localStorage.setItem('rima-motion', on ? 'on' : 'off'); } catch { /* yaddaş bağlıdır */ }
    document.documentElement.classList.toggle('hr', on); dispatchEvent(new Event('rima-hereket')); oyat(0);
  }
  dur.addEventListener('click', () => hereket(!get, true));
  hereket(get, false); olc();
  if (get) ip.querySelectorAll('h1 span').forEach((s, i) => s.animate([{ transform: 'translateX(-40px)', clipPath: 'inset(-20% 100% -20% 0)' }, { transform: 'none', clipPath: 'inset(-20% -10% -20% 0)' }], { duration: 900, delay: 80 + i * 110, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
})();
