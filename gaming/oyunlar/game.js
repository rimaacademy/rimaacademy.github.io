// Beşinci Kreslo: 3D dünya, personajlar, fizika, gündəlik xətt.
const Game = (() => {
  const T3 = THREE, C = { ink: '#151515', purple: '#5845C7', orange: '#FF6500', white: '#FFFDF7', paper: '#F3F0E7', deep: '#34258F', acid: '#C7EF1E', pink: '#F19AB0', terra: '#B95D50', sand: '#E3C48F' };
  const STAGES = ['Lobbi', 'İçərişəhər', 'Bulvar', 'Klaviatura', 'Arena'];
  const SAY = ['Kim çips gətirir?', 'Bu dəfə plan işləyəcək', 'Külək əsir, bəhanə hazırdır', 'Klaviatura günahkardır', 'Lag var, bacarıq da var'];
  const CHARS = {
    kapitan: { name: 'Kapitan', skill: 'B planı', info: 'İki dəfə yıxılanda son platformaya qayıdır.' },
    raser: { name: 'Raşer', skill: 'Sıçrayış', info: 'Qısa sürətli hücum. Shift və ya ⚡ düyməsi.', act: 1 },
    snayper: { name: 'Snayper', skill: 'Maqnit', info: 'Çipsləri uzaqdan çəkib götürür.' },
    joker: { name: 'Joker', skill: 'İkiqat tullanma', info: 'Havada bir dəfə də tullanır.' },
    sen: { name: 'Sən', skill: 'Beşinci', info: 'Xüsusi gücü yoxdur, amma hər xala 10% əlavə olunur.' }
  };
  let cfg = Core.defaults().kreslo;
  const G = { CHARS, STAGES, state: 'menu', char: 'kapitan', color: C.acid, easy: false, sound: true };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // ---------- səhnə ----------
  const box = document.getElementById('view');
  const ren = new T3.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  const coarse = matchMedia('(pointer:coarse)').matches;
  ren.setPixelRatio(Math.min(devicePixelRatio, coarse ? 1.5 : 2));
  ren.outputEncoding = T3.sRGBEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T3.PCFSoftShadowMap;
  box.prepend(ren.domElement); G.canvas = ren.domElement;
  const scene = new T3.Scene(); scene.fog = new T3.Fog('#F7A27A', 70, 210);
  const cam = new T3.PerspectiveCamera(58, 1, .1, 600);
  scene.add(new T3.HemisphereLight('#FFE9DC', '#6A55C9', .6));
  const sun = new T3.DirectionalLight('#FFF0D8', .66); sun.castShadow = true;
  sun.shadow.mapSize.setScalar(coarse ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, far: 90 }); scene.add(sun, sun.target);
  const resize = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; ren.setSize(w, h); cam.aspect = w / h; cam.fov = w < h ? 68 : 58; cam.updateProjectionMatrix() };
  new ResizeObserver(resize).observe(box); resize();

  const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T3.CanvasTexture(c); t.encoding = T3.sRGBEncoding; t.anisotropy = 4; return t };
  const ramp = new T3.DataTexture(new Uint8Array([150, 205, 255]), 3, 1, T3.RedFormat); ramp.needsUpdate = true;
  const stud = canvasTex(64, 64, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#dcdcdc'; g.beginPath(); g.arc(32, 35, 17, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(32, 31, 17, 0, 7); g.fill(); g.strokeStyle = '#e8e8e8'; g.stroke() });
  stud.wrapS = stud.wrapT = T3.RepeatWrapping;
  const mats = {};
  const mat = (color, studs, extra) => mats[color + !!studs + (extra ? JSON.stringify(extra) : '')] ||= new T3.MeshToonMaterial({ color: new T3.Color(color).convertSRGBToLinear(), gradientMap: ramp, map: studs ? stud : null, ...extra });
  const geos = {};
  const boxG = (w, h, d) => geos[[w, h, d].map(v => v.toFixed(2))] ||= (() => { const g = new T3.BoxGeometry(w, h, d), u = g.attributes.uv; for (let i = 0; i < 24; i++) i >= 8 && i < 12 ? u.setXY(i, u.getX(i) * Math.round(w), u.getY(i) * Math.round(d)) : u.setXY(i, .01, .01); return g })();
  const mesh = (g, m, x = 0, y = 0, z = 0, par, shadow = true) => { const o = new T3.Mesh(g, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; par?.add(o); return o };

  // səma, günəş, dəniz
  const sky = new T3.Mesh(new T3.SphereGeometry(420, 24, 16), new T3.MeshBasicMaterial({ side: T3.BackSide, fog: false, depthWrite: false, map: canvasTex(16, 512, (g, w, h) => { const r = g.createLinearGradient(0, 0, 0, h); [[0, '#34258F'], [.24, '#5845C7'], [.4, '#F19AB0'], [.49, '#F7A27A'], [1, '#F7A27A']].forEach(a => r.addColorStop(...a)); g.fillStyle = r; g.fillRect(0, 0, w, h) }) }));
  scene.add(sky);
  const disc = new T3.Mesh(new T3.CircleGeometry(34, 48), new T3.MeshBasicMaterial({ color: '#FFF6DF', fog: false })); disc.position.set(40, 52, -390); sky.add(disc);
  const SEA = -11;
  const seaTex = canvasTex(256, 256, (g) => { g.fillStyle = '#4636A8'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#6F5FD6'; for (let i = 0; i < 46; i++) { const x = (i * 73) % 256, y = (i * 41) % 256; g.fillRect(x, y, 18 + i % 5 * 9, 3) } g.fillStyle = '#F19AB0'; for (let i = 0; i < 12; i++) g.fillRect((i * 97) % 256, (i * 59) % 256, 16, 2) });
  seaTex.wrapS = seaTex.wrapT = T3.RepeatWrapping; seaTex.repeat.set(60, 60);
  const sea = mesh(new T3.PlaneGeometry(900, 900), new T3.MeshBasicMaterial({ map: seaTex }), 0, SEA, 0, scene, false); sea.rotation.x = -Math.PI / 2; sea.receiveShadow = false;

  // ---------- personajlar (saytdakı heyətə uyğun) ----------
  const SK = '#D9925F';
  const face = (kind) => canvasTex(128, 128, g => {
    g.fillStyle = SK; g.fillRect(0, 0, 128, 128); g.lineCap = 'round'; g.strokeStyle = '#1b1210'; g.fillStyle = '#1b1210';
    if (kind === 'joker') { g.lineWidth = 5; for (const x of [40, 88]) { g.beginPath(); g.arc(x, 58, 11, Math.PI * 1.1, Math.PI * 1.9); g.stroke() } }
    else for (const x of [40, 88]) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, 54, 11, 10, 0, 0, 7); g.fill(); g.fillStyle = '#1b1210'; g.beginPath(); g.arc(x + (x < 64 ? 2 : -2), 55, 6.5, 0, 7); g.fill() }
    g.lineWidth = 6; const b = { raser: [40, 36], kapitan: [38, 36], snayper: [30, 37], joker: [34, 36], sen: [35, 35] }[kind];
    g.strokeStyle = kind === 'raser' ? '#8E3512' : '#1b1210';
    g.beginPath(); g.moveTo(26, b[1]); g.lineTo(52, b[0]); g.moveTo(102, kind === 'raser' ? 28 : b[1]); g.lineTo(76, b[0]); g.stroke();
    g.fillStyle = '#5b1a1c'; g.beginPath(); g.moveTo(34, 78); g.quadraticCurveTo(64, 86, 94, 78); g.quadraticCurveTo(88, 112, 64, 112); g.quadraticCurveTo(40, 112, 34, 78); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(37, 80); g.quadraticCurveTo(64, 88, 91, 80); g.lineTo(88, 90); g.quadraticCurveTo(64, 97, 40, 90); g.fill();
  });
  const hullM = new T3.MeshBasicMaterial({ color: '#151515', side: T3.BackSide });
  function makeChar(id, color) {
    const r = new T3.Group(), body = new T3.Group(); r.add(body);
    const cfg = { kapitan: ['#B3261E', '#2B3550'], raser: ['#1E1D1F', '#1E1D1F'], snayper: ['#CFA67C', '#3A3440'], joker: ['#CFA67C', '#34258F'], sen: [color || C.acid, '#151515'] }[id];
    const top = mat(cfg[0]), leg = mat(cfg[1]), skin = mat(SK), shoe = mat(C.white);
    const line = (o, k = .05) => { const g = o.geometry; g.boundingBox || g.computeBoundingBox(); const s = new T3.Vector3(); g.boundingBox.getSize(s); const h = new T3.Mesh(g, hullM); h.scale.set(1 + k / s.x, 1 + k / s.y, 1 + k / s.z); o.add(h); return o };
    const P = {};
    for (const s of [-1, 1]) {
      const L = new T3.Group(); L.position.set(s * .19, .72, 0); body.add(L); P['l' + s] = L;
      line(mesh(boxG(.32, .6, .36), leg, 0, -.3, 0, L)); line(mesh(boxG(.34, .16, .5), shoe, 0, -.64, .06, L));
      const A = new T3.Group(); A.position.set(s * .52, 1.38, 0); body.add(A); P['a' + s] = A;
      line(mesh(boxG(.28, .58, .32), top, 0, -.24, 0, A)); line(mesh(boxG(.24, .16, .26), skin, 0, -.6, 0, A));
      if (id === 'kapitan') { mesh(boxG(.3, .1, .34), mat(C.white), 0, .02, 0, A); mesh(boxG(.3, .05, .34), mat(C.white), 0, -.46, 0, A) }
      if (id === 'raser') for (const z of [-.07, .07]) mesh(boxG(.03, .58, .05), mat(C.orange), s * .15, -.24, z, A);
      if (id === 'snayper' || id === 'joker' || id === 'sen') mesh(boxG(.3, .08, .34), mat('#A98259'), 0, -.49, 0, A).material = id === 'sen' ? mat(C.ink) : mat('#B58B62');
    }
    line(mesh(boxG(.76, .78, .44), top, 0, 1.08, 0, body));
    if (id === 'kapitan') { mesh(boxG(.28, .76, .03), mat('#55524F'), 0, 1.09, .225, body); for (const s of [-1, 1]) for (const y of [.86, 1.06, 1.26]) mesh(boxG(.05, .05, .03), mat(C.white), s * .2, y, .235, body); mesh(boxG(.78, .07, .46), mat(C.white), 0, .72, 0, body); mesh(boxG(.5, .12, .46), mat('#8E1C16'), 0, 1.5, -.02, body) }
    if (id === 'raser') { mesh(boxG(.03, .78, .03), mat('#B9B9B9'), 0, 1.08, .225, body); mesh(boxG(.46, .14, .42), top, 0, 1.52, 0, body); for (const s of [-1, 1]) mesh(boxG(.1, .03, .45), mat(C.orange), s * .3, 1.475, 0, body) }
    if (id === 'snayper' || id === 'joker' || id === 'sen') {
      const dk = id === 'sen' ? mat(C.ink) : mat('#B58B62');
      mesh(boxG(.5, .22, .05), dk, 0, .86, .225, body); mesh(boxG(.6, .2, .3), top, 0, 1.5, -.14, body);
      for (const s of [-1, 1]) mesh(boxG(.03, .24, .03), mat(C.white), s * .1, 1.3, .23, body)
    }
    if (id === 'sen') mesh(new T3.PlaneGeometry(.34, .34), new T3.MeshBasicMaterial({ transparent: true, map: canvasTex(64, 64, g => { g.font = '900 60px Inter,Arial'; g.textAlign = 'center'; g.fillStyle = C.ink; g.fillText('?', 32, 53) }) }), 0, 1.16, .245, body, false);
    if (id === 'snayper') { const blk = mat('#26262B'); const t = mesh(new T3.TorusGeometry(.3, .05, 8, 20, Math.PI), blk, 0, 1.47, 0, body); t.rotation.x = -Math.PI / 2; for (const s of [-1, 1]) { const c = mesh(new T3.CylinderGeometry(.15, .15, .12, 16), blk, s * .27, 1.4, .24, body); c.rotation.x = Math.PI / 2; const c2 = mesh(new T3.CylinderGeometry(.08, .08, .13, 12), mat(C.purple), s * .27, 1.4, .25, body); c2.rotation.x = Math.PI / 2 } }
    const H = new T3.Group(); H.position.set(0, 1.5, 0); body.add(H); P.h = H;
    const hd = mesh(boxG(.66, .62, .6), skin, 0, .33, 0, H); line(hd);
    mesh(new T3.PlaneGeometry(.66, .62), new T3.MeshToonMaterial({ map: face(id), gradientMap: ramp }), 0, .33, .303, H, false);
    for (const s of [-1, 1]) mesh(boxG(.08, .16, .14), skin, s * .36, .3, 0, H);
    const hairC = { kapitan: '#1A1717', raser: '#C9461B', snayper: '#7A4A25', joker: '#2B2222', sen: '#2B2222' }[id], hair = mat(hairC);
    if (id === 'snayper') { const ig = new T3.IcosahedronGeometry(.17, 1); for (let i = 0; i < 26; i++) { const a = i * 2.4, k = i / 26, y = .42 + k * .32, rr = .4 * Math.sqrt(1 - k * k * .8); const x = Math.cos(a) * rr, z = Math.sin(a) * rr - .04; if (z > .2 && y < .6) continue; mesh(ig, hair, x, y, z, H) } }
    else if (id === 'joker') {
      const pc = mat(C.purple); line(mesh(boxG(.72, .2, .66), pc, 0, .66, -.01, H)); mesh(boxG(.6, .12, .54), pc, 0, .8, -.02, H);
      mesh(boxG(.5, .05, .3), mat(C.deep), 0, .58, -.44, H).rotation.x = -.25; mesh(boxG(.36, .1, .03), hair, 0, .62, .325, H);
      for (const s of [-1, 1]) mesh(boxG(.09, .24, .3), hair, s * .35, .44, -.12, H); mesh(boxG(.68, .34, .1), hair, 0, .38, -.3, H)
    } else {
      line(mesh(boxG(.72, .2, .66), hair, 0, .68, -.02, H)); mesh(boxG(.72, .42, .14), hair, 0, .46, -.28, H); for (const s of [-1, 1]) mesh(boxG(.08, .26, .34), hair, s * .36, .5, -.1, H);
      const cg = new T3.ConeGeometry(.13, .34, 4), n = id === 'raser' ? 13 : 7;
      for (let i = 0; i < n; i++) { const a = i / n * 6.28, k = i % 2 ? .12 : .24; const o = mesh(cg, hair, Math.cos(a) * k * 1.1, .84, Math.sin(a) * k, H); o.rotation.set(Math.sin(a) * .7 + (id === 'raser' ? .2 : .5), 0, -Math.cos(a) * .7) }
      if (id !== 'raser') for (let i = 0; i < 4; i++) { const o = mesh(cg, hair, -.24 + i * .16, .62, .3, H); o.rotation.x = Math.PI - .15; o.scale.setScalar(.8) }
    }
    r.userData = { P, body, ph: 0 };
    return r;
  }
  function pose(ch, mode, t, k = 1) {
    const { P, body } = ch.userData; let l1 = 0, a1 = 0, a2 = 0, az = .08, y = 0, bx = 0;
    if (mode === 'run') { l1 = Math.sin(t * 13) * .95 * k; a1 = -l1 * .9; a2 = l1 * .9; y = Math.abs(Math.sin(t * 13)) * .07; bx = .12 * k }
    else if (mode === 'air') { l1 = .6; a1 = a2 = -2.7; az = .3 }
    else if (mode === 'sit') { l1 = null; a1 = a2 = -2.6 + Math.sin(t * 9) * .25; az = .35; y = -.1 }
    else if (mode === 'wave') { a1 = Math.sin(t * 2) * .06; a2 = -2.75 + Math.sin(t * 8) * .22; az = .2; y = Math.abs(Math.sin(t * 4)) * .06 }
    else if (mode === 'cheer') { a1 = a2 = -2.8 + Math.sin(t * 11) * .2; az = .25; y = Math.abs(Math.sin(t * 6)) * .5 }
    else { a1 = Math.sin(t * 2) * .06; a2 = -a1; y = Math.sin(t * 2.2) * .012 }
    const q = .35, L = (o, p, v) => o[p] += (v - o[p]) * q;
    L(P['l-1'].rotation, 'x', l1 === null ? -1.5 : l1); L(P.l1.rotation, 'x', l1 === null ? -1.5 : -l1);
    L(P['a-1'].rotation, 'x', a1); L(P.a1.rotation, 'x', a2); L(P['a-1'].rotation, 'z', -az); L(P.a1.rotation, 'z', az);
    L(body.position, 'y', y); L(body.rotation, 'x', bx); P.h.rotation.z = mode === 'wave' ? Math.sin(t * 4) * .06 : 0;
  }

  // ---------- reklam lövhələri ----------
  const imgs = {}, adTex = {};
  const loadImg = u => imgs[u] ||= new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u });
  function paintAd(g, W, H, a, im) {
    const fit = (s, max, size, w = 900) => { do g.font = `${w} ${size}px Inter,Arial,sans-serif`; while (g.measureText(s).width > max && (size -= 2) > 14); return size };
    const s = v => String(v ?? '');
    g.fillStyle = a.bg || C.ink; g.fillRect(0, 0, W, H); g.fillStyle = a.fg || C.white; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    let x = 60, mw = W - 120;
    if (im) {
      if (!s(a.title) && !s(a.text)) { const k = Math.max(W / im.width, H / im.height); g.drawImage(im, (W - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k) }
      else { const bw = W * .4, bh = H - 100, k = Math.min(bw / im.width, bh / im.height); g.drawImage(im, 50 + (bw - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k); x = 50 + bw + 44; mw = W - x - 44 }
    }
    fit(s(a.partner), mw - 170, 40, 700); if (!im || s(a.title) || s(a.text)) g.fillText(s(a.partner), x, 96);
    const words = s(a.title).split(/\s+/); let lines = [s(a.title)];
    if (words.length > 1) { let best = 1e9; for (let i = 1; i < words.length; i++) { const p = [words.slice(0, i).join(' '), words.slice(i).join(' ')], m = Math.max(...p.map(q => q.length)); if (m < best) { best = m; lines = p } } }
    const size = Math.min(...lines.map(l => fit(l, mw, lines.length > 1 ? 138 : 170))); g.font = `900 ${size}px Inter,Arial,sans-serif`;
    let y = H * .5 + (lines.length > 1 ? -size * .02 : size * .3); lines.forEach((l, i) => g.fillText(l, x - 4, y + i * size * .98));
    fit(s(a.text), mw, 44, 500); g.fillText(s(a.text), x, H - 54);
    g.font = '700 24px Inter,Arial,sans-serif'; g.fillStyle = C.ink; g.fillRect(W - 142, 22, 120, 40); g.fillStyle = C.white; g.fillText('Reklam', W - 127, 51);
  }
  G.paintAd = async (canvas, a) => { const u = Store.imgUrl(a), im = u ? await loadImg(u) : null; paintAd(canvas.getContext('2d'), canvas.width, canvas.height, a, im) };
  function texFor(a) {
    const key = JSON.stringify([a.id, a.partner, a.title, a.text, a.bg, a.fg, a.img]);
    if (adTex[key]) return adTex[key];
    const t = adTex[key] = canvasTex(1024, 512, (g, w, h) => paintAd(g, w, h, a)); const u = Store.imgUrl(a);
    if (u) loadImg(u).then(im => { if (im) { paintAd(t.image.getContext('2d'), 1024, 512, a, im); t.needsUpdate = true } });
    return t;
  }
  let boards = [];
  function billboard(par, x, y, z, ry, slot, w = 8) {
    const g = new T3.Group(); g.position.set(x, y, z); g.rotation.y = ry; par.add(g); const h = w / 2;
    mesh(boxG(w + .5, h + .5, .4), mat(C.ink), 0, h / 2, 0, g); const scr = mesh(new T3.PlaneGeometry(w, h), new T3.MeshBasicMaterial({ fog: false }), 0, h / 2, .22, g, false);
    if (slot === 'yol') for (const s of [-1, 1]) { mesh(boxG(.4, y - SEA, .4), mat(C.purple), s * w * .32, -(y - SEA) / 2, -.1, g); mesh(boxG(.9, .16, .5), mat(C.acid), s * w * .25, h + .5, .5, g, false) }
    boards.push({ g, scr, slot, seen: 0 }); return g;
  }
  const setAd = b => { b.ad = Store.pick(b.slot); b.scr.material.map = texFor(b.ad); b.scr.material.needsUpdate = true; b.seen = 0; b.until = performance.now() + 24e3 + Math.random() * 12e3 };
  G.refreshAds = () => boards.forEach(setAd);

  // ---------- gündəlik xətt: ölçülər course.js-dən gəlir, burada yalnız çəkilir ----------
  let world, W, solids, items, checks, sweeps, path, chair, chipI, endZ, seatY;
  const sign = (par, text, sub, x, y, z, w, bg, fg) => mesh(new T3.PlaneGeometry(w, w / 4), new T3.MeshBasicMaterial({ map: canvasTex(1024, 256, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.textAlign = 'center'; let s = 130; do g.font = `900 ${s}px Inter,Arial`; while (g.measureText(text).width > 940 && (s -= 4)); g.fillText(text, W / 2, sub ? 142 : 172); if (sub) { g.font = 'italic 54px Georgia,serif'; g.fillText(sub, W / 2, 216) } }) }), x, y, z, par, false);

  const N = 8, kg = {}; let keyMat;
  const keyGeo = i => kg[i] ||= (() => { const g = new T3.BoxGeometry(1.75, .8, 1.75), u = g.attributes.uv; const cx = i % N, cy = i / N | 0; for (let j = 0; j < 24; j++) j >= 8 && j < 12 ? u.setXY(j, (cx + u.getX(j)) / N, 1 - (cy + 1 - u.getY(j)) / 4) : u.setXY(j, .002, .998); return g })();
  function build(date) {
    if (world) { scene.remove(world); world.traverse(o => { if (o.isInstancedMesh) o.dispose() }) }
    world = new T3.Group(); scene.add(world); boards = []; crowd.length = 0; W = Course.make(date); ({ solids, items, checks, sweeps, path } = W); G.date = date; const R = Course.rngOf('bezek' + date);
    keyMat ||= new T3.MeshToonMaterial({ gradientMap: ramp, map: canvasTex(1024, 512, (g) => { g.fillStyle = '#2A2730'; g.fillRect(0, 0, 1024, 512); g.textAlign = 'center'; g.font = '900 72px Inter,Arial'; [...W.keys].forEach((q, i) => { const x = i % N * 128, y = (i / N | 0) * 128; g.fillStyle = '#3B3744'; g.fillRect(x + 10, y + 10, 108, 108); g.fillStyle = [C.acid, C.white, C.white, C.pink][i % 4]; g.fillText(q, x + 64, y + 90) }) }) });
    for (const s of solids) {
      const m = s.m = mesh(s.type === 'key' ? keyGeo(s.key) : boxG(s.w, s.h, s.d), s.type === 'key' ? keyMat : s.type === 'blink' ? new T3.MeshToonMaterial({ color: new T3.Color(s.color).convertSRGBToLinear(), gradientMap: ramp, map: stud, transparent: true }) : mat(s.color, 1), s.x, s.y, s.z, world);
      if (s.ghost) m.visible = false;
      if (s.pad) mesh(new T3.CylinderGeometry(1.2, 1.35, .22, 24), mat(C.acid), 0, .5, 0, m);
      if (s.type === 'bob') { mesh(boxG(3.3, .3, 4.1), mat(C.orange), 0, -.35, 0, m); const c = mesh(new T3.ConeGeometry(1.5, 1.4, 4), mat(C.white), 0, .1, -2.3, m); c.rotation.set(-Math.PI / 2, Math.PI / 4, 0); c.scale.z = .35 }
    }
    for (const s of sweeps) { const g = s.g = new T3.Group(); g.position.set(s.x, s.y, s.z); world.add(g); mesh(new T3.CylinderGeometry(.5, .6, 1.1, 12), mat(C.ink), 0, .55, 0, g); mesh(boxG(9.4, .34, .34), mat(C.orange), 0, .5, 0, g); for (const q of [-1, 1]) mesh(boxG(.5, .5, .5), mat(C.acid), q * 4.6, .5, 0, g) }
    for (const { x, y, z, i } of checks) {
      const g = new T3.Group(); g.position.set(x, y, z); world.add(g);
      for (const q of [-1, 1]) mesh(boxG(.6, 5, .6), mat(C.ink), q * 4, 2.5, 0, g); mesh(boxG(8.6, 2.1, .5), mat(C.ink), 0, 5.4, 0, g); sign(g, STAGES[i], SAY[i], 0, 5.4, .27, 8, i % 2 ? C.white : C.acid, C.ink); decor(i, x, z, y, R);
    }
    for (const b of W.boards) billboard(world, ...b);
    const f = W.floor; seatY = W.end.y; endZ = f.z; G.end = W.end; G.length = W.length;
    chair = makeChair(); chair.position.set(f.x, seatY, f.z - 4); world.add(chair); chair.scale.setScalar(1.7);
    billboard(world, f.x, f.y + 5.5, f.z - 13, 0, 'arena', 18); for (const q of [-1, 1]) { mesh(boxG(1, 20, 1), mat(C.ink), f.x + q * 10, f.y + 4, f.z - 13.2, world); for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const o = mesh(boxG(.8, 1.1, .8), mat([C.orange, C.white, C.pink, C.acid][(r * 3 + c * 5) % 4]), f.x + q * (12 + r * 1.5), f.y + r * 1.1, f.z + 7 - c * 2.2, world); mesh(boxG(.56, .5, .56), mat(SK), 0, .8, 0, o); crowd.push(o) } mesh(boxG(7, 1, 17), mat(C.ink), f.x + q * 14.3, f.y - 1, f.z, world) }
    const chips = items.filter(i => i.k === 'c'); chipI = new T3.InstancedMesh(new T3.CylinderGeometry(.36, .36, .13, 3), mat('#FFB020', 0, { emissive: '#7a3a00' }), chips.length); chipI.frustumCulled = false; chips.forEach((c, i) => c.i = i); world.add(chipI);
    const kgm = new T3.TorusKnotGeometry(.34, .12, 64, 8); items.filter(i => i.k === 'k').forEach(i => i.m = mesh(kgm, mat(C.acid, 0, { emissive: '#3d4c00' }), i.x, i.y, i.z, world));
    G.maxChips = chips.length; skyline(R); setCast(); G.refreshAds();
  }
  const crowd = [];
  function makeChair() {
    const g = new T3.Group(), a = mat('#B7DE17'), k = mat('#26251F'), p = mat('#7A4C86');
    mesh(boxG(1.3, .3, 1.2), a, 0, .62, 0, g); for (const s of [-1, 1]) { mesh(boxG(.24, .4, 1.2), k, s * .72, .68, 0, g); mesh(boxG(.2, .12, .8), k, s * .86, 1.12, .05, g); mesh(boxG(.12, .4, .14), k, s * .86, .9, -.1, g) }
    mesh(boxG(1.1, 1.5, .26), a, 0, 1.5, -.56, g); mesh(boxG(.8, .42, .24), a, 0, 2.4, -.58, g); for (const s of [-1, 1]) { const w = mesh(boxG(.3, 1.25, .34), k, s * .66, 1.42, -.5, g); w.rotation.z = -s * .08; mesh(boxG(.24, .28, .03), p, s * .24, 1.95, -.42, g) }
    mesh(new T3.CylinderGeometry(.1, .1, .5, 10), k, 0, .3, 0, g); for (let i = 0; i < 5; i++) { const o = mesh(boxG(.8, .1, .14), k, Math.cos(i * 1.256) * .36, .1, Math.sin(i * 1.256) * .36, g); o.rotation.y = -i * 1.256 } return g;
  }
  function decor(i, x, z, y, R) {
    const g = new T3.Group(); g.position.set(x, y, z); world.add(g);
    const isl = (px, pz, w, c, py = -2) => { mesh(boxG(w, 1.4, w), mat(c, 1), px, py - .7, pz, g); mesh(new T3.ConeGeometry(w * .62, w * .8, 5), mat(C.terra), px, py - 1.4 - w * .4, pz, g).rotation.x = Math.PI; return py };
    if (i === 0) for (const [px, pz, c] of [[-13, -8, C.orange], [13, -34, C.purple], [-14, -44, C.pink], [15, 2, C.orange]]) { const b = isl(px, pz, 6, C.white); const o = new T3.Group(); o.position.set(px, b, pz); o.rotation.y = px > 0 ? -.6 : .6; g.add(o); mesh(boxG(2.6, 5, 2.2), mat(c), 0, 2.5, 0, o); mesh(boxG(2.8, .8, 2.6), mat(C.ink), 0, 5.2, .1, o); mesh(boxG(2, 1.6, .2), mat(C.ink), 0, 3.6, 1.1, o); mesh(boxG(1.7, 1.3, .1), mat(C.acid, 0, { emissive: '#5a6d00' }), 0, 3.6, 1.2, o); mesh(boxG(2.6, .3, 1), mat(C.ink), 0, 2.3, 1.4, o); for (const [q, cc] of [[-.6, C.acid], [0, C.orange], [.6, C.pink]]) mesh(new T3.SphereGeometry(.18, 10, 8), mat(cc), q, 2.5, 1.5, o) }
    if (i === 1) {
      const b = isl(-20, -26, 15, C.sand, -4), s = mat('#D8AE74'), s2 = mat('#C4935A');
      for (let k = 0; k < 9; k++) mesh(new T3.CylinderGeometry(4 - k * .06, 4.05 - k * .06, 1.9, 20), k % 2 ? s : s2, -20, b + .95 + k * 1.9, -26, g); mesh(boxG(4.4, 16.4, 2.6), s, -15.2, b + 8.2, -26, g); for (let k = 0; k < 4; k++) mesh(boxG(.5, .9, .2), mat(C.ink), -18.6, b + 4 + k * 3.4, -22.2, g);
      const b2 = isl(18, -18, 12, C.sand, -3); mesh(boxG(11, 5, 1.6), s, 18, b2 + 2.5, -18, g); for (let k = 0; k < 6; k++) mesh(boxG(1.1, 1.1, 1.6), s2, 13.2 + k * 1.95, b2 + 5.5, -18, g); for (const q of [-5, 5]) { mesh(new T3.CylinderGeometry(1.7, 1.9, 7.5, 14), s2, 18 + q, b2 + 3.7, -18, g); mesh(new T3.SphereGeometry(1.7, 14, 8, 0, 7, 0, 1.6), mat(C.terra), 18 + q, b2 + 7.4, -18, g) }
      const b3 = isl(-15, -58, 9, C.sand, -3); mesh(boxG(6, 4, 6), s, -15, b3 + 2, -58, g); mesh(new T3.SphereGeometry(2.7, 18, 10, 0, 7, 0, 1.6), mat(C.purple), -15, b3 + 4, -58, g)
    }
    if (i === 2) {
      const w = new T3.Group(); w.position.set(-30, 8, -34); w.rotation.y = .5; g.add(w); const wh = new T3.Group(); w.add(wh); G.wheel = wh; mesh(new T3.TorusGeometry(12, .35, 8, 44), mat(C.white), 0, 0, 0, wh); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; const o = mesh(boxG(.2, 12, .2), mat(C.white), Math.cos(a) * 6, Math.sin(a) * 6, 0, wh, false); o.rotation.z = a - Math.PI / 2; mesh(boxG(1.7, 1.7, 1.7), mat([C.orange, C.acid, C.pink][k % 3]), Math.cos(a) * 12, Math.sin(a) * 12, 0, wh, false) } for (const q of [-1, 1]) { const o = mesh(boxG(.7, 22, .7), mat(C.purple), q * 4, -10, -1, w); o.rotation.z = q * .38 }
      for (const [px, pz] of [[14, -6], [-13, -20], [15, -48], [-14, -62]]) { const b = isl(px, pz, 5, C.sand, -2.5); const t = mesh(new T3.CylinderGeometry(.22, .4, 6, 7), mat('#8A5A3B'), px, b + 3, pz, g); t.rotation.z = .08; for (let k = 0; k < 7; k++) { const o = mesh(boxG(.6, .1, 3.2), mat('#4E9A3B'), 0, 0, 0, g); o.position.set(px - .2 + Math.sin(k * .9) * 1.3, b + 5.9, pz + Math.cos(k * .9) * 1.3); o.rotation.set(.38, k * .9, 0, 'YXZ') } }
    }
    if (i === 3) {
      const b = isl(17, -20, 9, C.white, -3); mesh(new T3.CylinderGeometry(3, 3.2, .3, 24), mat(C.white), 17, b + .2, -20, g); const gl = new T3.LatheGeometry([[0, 0], [1.5, .1], [1.9, 1], [1.7, 2.1], [1.2, 3], [1.35, 3.9], [1.95, 5]].map(a => new T3.Vector2(...a)), 24); const tea = mesh(gl, mat('#B4400F', 0, { emissive: '#3b1000', side: T3.DoubleSide }), 17, b + .4, -20, g); mesh(new T3.CylinderGeometry(1.8, 1.5, .1, 24), mat('#7a2a08'), 17, b + 4.7, -20, g);
      const b2 = isl(-20, -30, 15, C.ink, -3); mesh(boxG(14, 9, .8), mat(C.ink), -20, b2 + 7, -30, g).rotation.y = .55; const sc = sign(g, 'GG WP', 'Çay gəldi, pauza', -19.7, b2 + 7, -29.5, 13, C.purple, C.acid); sc.rotation.y = .55; sc.scale.y = 2.3; mesh(boxG(1, 4, 1), mat(C.ink), -20, b2 + 1, -30.6, g);
      const b3 = isl(16, -58, 8, C.white, -2); const m = mesh(new T3.SphereGeometry(2.6, 20, 14), mat(C.orange), 16, b3 + .4, -58, g); m.scale.set(.8, .6, 1.25); mesh(boxG(.25, .5, 1), mat(C.ink), 16, b3 + 1.8, -56.6, g)
    }
    if (i === 4) for (let k = 0; k < 6; k++) { const px = (k % 2 ? 1 : -1) * 13, pz = -8 - k * 13; mesh(boxG(.6, 18, .6), mat(C.ink), px, -2, pz, g); const o = mesh(boxG(2.4, 1.2, .8), mat(C.acid, 0, { emissive: '#7d9800' }), px, 7.4, pz, g); o.rotation.z = px > 0 ? .25 : -.25; const l = new T3.Mesh(new T3.ConeGeometry(3, 16, 16, 1, true), new T3.MeshBasicMaterial({ color: C.acid, transparent: true, opacity: .1, depthWrite: false, side: T3.DoubleSide })); l.position.set(px * .62, 1, pz); l.rotation.z = px > 0 ? -.55 : .55; g.add(l) }
  }
  function skyline(R) {
    const n = 150, im = new T3.InstancedMesh(boxG(1, 1, 1), mat(C.white), n), m = new T3.Matrix4(), cols = [C.deep, '#6D4FB8', C.terra, '#C9789A', '#E39A7A'].map(c => new T3.Color(c).convertSRGBToLinear()); im.frustumCulled = false;
    for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, h = 8 + R() * 26; m.makeScale(6 + R() * 8, h, 6 + R() * 8); m.setPosition(s * (58 + R() * 60), SEA + h / 2, 30 - R() * (G.length + 160)); im.setMatrixAt(i, m); im.setColorAt(i, cols[i % 5]) } world.add(im);
    const prof = [[0, 0], [7, 0], [8, 10], [7.2, 24], [4.6, 38], [1.6, 48], [0, 52]].map(a => new T3.Vector2(...a));
    [[-74, -70, 1], [-92, -96, .9], [-62, -104, .82]].forEach(([x, z, k]) => { const o = mesh(new T3.LatheGeometry(prof, 14), mat(C.orange, 0, { emissive: '#5a1800' }), x, SEA, z - G.length * .3, world, false); o.scale.set(k, k, k * .7) });
  }

  // ---------- heyət ----------
  const cast = {}; let hero;
  const ids = Object.keys(CHARS); ids.forEach(id => { cast[id] = makeChar(id); scene.add(cast[id]) });
  G.setColor = c => { G.color = c; const o = cast.sen; scene.remove(o); cast.sen = makeChar('sen', c); cast.sen.position.copy(o.position); scene.add(cast.sen); if (hero === o) hero = cast.sen };
  function setCast() { ids.forEach((id, i) => { cast[id].position.set((i - 2) * 1.75, 0, 1); cast[id].rotation.set(0, 0, 0); cast[id].userData.body.rotation.set(0, 0, 0) }) }
  G.portraits = () => {
    const r = new T3.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(240, 240); r.outputEncoding = T3.sRGBEncoding; const s = new T3.Scene(); s.add(new T3.HemisphereLight('#fff', '#8877dd', .75)); const d = new T3.DirectionalLight('#fff', .8); d.position.set(-2, 4, 5); s.add(d);
    const c = new T3.PerspectiveCamera(26, 1, .1, 20); c.position.set(.7, 1.95, 4.1); c.lookAt(0, 1.63, 0); const out = {};
    ids.forEach(id => { const m = makeChar(id); s.add(m); r.render(s, c); out[id] = r.domElement.toDataURL(); s.remove(m) }); r.dispose(); r.forceContextLoss(); return out;
  };

  // ---------- səs ----------
  let ac; const beep = (f, d = .1, type = 'square', v = .05, f2) => { if (!G.sound) return; try { ac ||= new (window.AudioContext || webkitAudioContext)(); ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d) } catch { } };
  const tune = (a, s = .09) => a.forEach((f, i) => setTimeout(beep, i * s * 1000, f, .16, 'triangle', .09));

  // ---------- oyun ----------
  const p = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, dir: Math.PI }; const inp = { x: 0, y: 0, jump: false, act: false }; G.input = inp;
  let run, yaw = 0, pitch = .36, T = 0, ground = null, coyote = 0, buf = 0, jumps = 0, dash = 0, cool = 0, lastDrag = 0, last = null, trans = 0;
  G.look = (dx, dy) => { yaw -= dx * .0055; pitch = Math.max(.08, Math.min(1.1, pitch + dy * .004)); lastDrag = performance.now() };
  const HW = .36, PH = 1.9, EPS = .001;
  G.start = (tk = {}) => {
    cfg = { ...Core.defaults().kreslo, ...tk.cfg }; if (tk.day && tk.day !== G.date) build(tk.day);
    items.forEach(i => { i.got = false; if (i.m) i.m.visible = true }); solids.forEach(s => { s.t = 0; s.on = true }); hero = cast[G.char]; setCast();
    run = { id: tk.id, train: !tk.id, t: 0, chips: 0, knots: 0, falls: 0, soft: 0, lives: cfg.lives, stage: 0, plan: G.char === 'kapitan' ? 2 : 0, done: false, easy: tk.easy ?? G.easy, trace: [], items: [] }; G.run = run;
    Object.assign(p, { x: hero.position.x, y: 0, z: 1, vx: 0, vy: 0, vz: 0, dir: 0 }); ground = null; last = null; yaw = 0; pitch = .36; T = 0; trans = 1; cool = dash = 0; G.state = 'play'; G.refreshAds(); tune([392, 523, 659]);
  };
  G.bag = () => Math.max(0, run.chips * cfg.chip + run.knots * cfg.knot - run.falls * cfg.fallLoss);
  G.report = () => ({ id: run.id, done: run.done, t: run.t, falls: run.falls, soft: run.soft, items: run.items, trace: run.trace });
  G.quit = () => { G.state = 'menu'; setCast(); hero = null };
  const hit = (s, x = p.x, y = p.y, z = p.z) => s.on && Math.abs(x - s.x) < s.w / 2 + HW - EPS && Math.abs(z - s.z) < s.d / 2 + HW - EPS && y < s.y + s.h / 2 - EPS && y + PH > s.y - s.h / 2 + EPS;
  const snap = () => run.trace.push([run.t, p.x, p.y, p.z].map(v => Math.round(v * 100) / 100));
  function fall() {
    burst(p.x, Math.max(SEA + .5, p.y), p.z, C.white); beep(300, .4, 'sawtooth', .06, 70); let soft = run.easy; if (run.plan) { run.plan--; run.soft++; soft = true; G.onToast?.('B planı işlədi, xal itmədi') } else { run.falls++; run.lives--; if (run.lives <= 0) { G.state = 'over'; G.onToast?.('Can qalmadı'); G.onFail?.(); return } G.onToast?.(`−${cfg.fallLoss} xal. Qalan can: ${run.lives}`) }
    const c = checks[run.stage]; const l = soft && last ? { x: last.x, y: last.y + last.h / 2, z: last.z } : c; Object.assign(p, { x: l.x, y: l.y + .6, z: l.z, vx: 0, vy: 0, vz: 0 }); ground = null; dash = 0; yaw = 0;
  }
  function step(dt) {
    T += dt; run.t += dt; if (run.t >= run.trace.length * .5) snap(); const k = run.easy ? .6 : 1;
    for (const s of solids) {
      if (!s.type) continue; s.dx = s.dy = 0;
      if (s.type === 'move') { const x = s.x0 + Math.sin(T * s.sp * k + s.ph) * s.amp; s.dx = x - s.x; s.x = x; s.m.position.x = x }
      else if (s.type === 'bob') { const y = s.y0 + Math.sin(T * 1.6 * k + s.ph) * .35; s.dy = y - s.y; s.y = y; s.m.position.y = y; s.m.rotation.z = Math.sin(T * 1.3 + s.ph) * .03 }
      else if (s.type === 'blink') { const c = 3.6, on = run.easy ? 3.1 : 2.7, t = (T + s.ph) % c; s.on = t < on; s.m.material.opacity = s.on ? (t > on - .6 ? (Math.sin(T * 40) > 0 ? 1 : .4) : 1) : .12; s.m.castShadow = s.on }
      else if (s.type === 'key') { if (ground === s && !s.t) { s.t = .001; beep(900 + Math.random() * 300, .03, 'square', .03) } if (s.t) { s.t += dt; const lim = run.easy ? 1.4 : .8, y = s.t < lim ? s.y0 - .12 : s.t < 2.8 ? s.y0 - Math.min(9, (s.t - lim) * 9) : s.y0; s.dy = y - s.y; s.y = y; s.m.position.y = y; s.on = s.t < lim + .12 || s.t >= 2.8; if (s.t >= 2.8) s.t = 0 } }
    }
    sweeps.forEach(s => s.g.rotation.y = -(s.a = T * s.sp * k));
    if (ground) { p.x += ground.dx; p.y += ground.dy }
    // idarə
    const il = Math.min(1, Math.hypot(inp.x, inp.y)), a = Math.atan2(inp.x, inp.y), sp = cfg.speed * il; let wx = Math.sin(a - yaw) * sp, wz = -Math.cos(a - yaw) * sp; const q = 1 - Math.exp(-dt * (ground ? 13 : 7)); p.vx += (wx - p.vx) * q; p.vz += (wz - p.vz) * q;
    if (il > .1) { let d = Math.atan2(wx, wz) - p.dir; d = Math.atan2(Math.sin(d), Math.cos(d)); p.dir += d * (1 - Math.exp(-dt * 14)) }
    cool -= dt; if (inp.act && G.char === 'raser' && cool <= 0) { dash = .22; cool = 2.5; beep(200, .2, 'sawtooth', .05, 800) } inp.act = false;
    if (dash > 0) { dash -= dt; p.vx = Math.sin(p.dir) * 21; p.vz = Math.cos(p.dir) * 21; p.vy = Math.max(p.vy, 0); if (dash <= 0) { p.vx *= .4; p.vz *= .4 } }
    if (inp.jump) { buf = .13; inp.jump = false } buf -= dt; coyote = ground ? .12 : coyote - dt; if (ground) jumps = 0;
    if (buf > 0) { if (coyote > 0) { p.vy = 10.6; coyote = buf = 0; ground = null; beep(330, .12, 'square', .04, 560) } else if ((G.char === 'joker' || run.easy) && !jumps) { jumps = 1; p.vy = 10; buf = 0; burst(p.x, p.y, p.z, C.acid, 6); beep(440, .14, 'square', .04, 760) } }
    if (dash <= 0) p.vy -= 26 * dt; p.vy = Math.max(p.vy, -30);
    // toqquşma
    const near = solids.filter(s => Math.abs(s.z - p.z) < s.d / 2 + 4 && Math.abs(s.x - p.x) < s.w / 2 + 4), was = ground;
    const slide = ax => { for (const s of near) if (hit(s)) { const top = s.y + s.h / 2; if (was && top - p.y < .36) { p.y = top; continue } const v = ax === 'x' ? p.vx : p.vz, e = (ax === 'x' ? s.w : s.d) / 2 + HW; p[ax] = s[ax] + (p[ax] < s[ax] ? -e : e); if (ax === 'x') p.vx = 0; else p.vz = 0 } };
    p.x += p.vx * dt; slide('x'); p.z += p.vz * dt; slide('z');
    const py = p.y; p.y += p.vy * dt; ground = null;
    for (const s of near) if (hit(s) || s === was && p.vy <= 0 && s.on && Math.abs(p.x - s.x) < s.w / 2 + HW - .02 && Math.abs(p.z - s.z) < s.d / 2 + HW - .02 && p.y - (s.y + s.h / 2) < .25) { const top = s.y + s.h / 2; if (p.vy <= 0 && py >= top - .45) { p.y = top; if (p.vy < -12) burst(p.x, p.y, p.z, C.paper, 5); p.vy = 0; ground = s } else if (p.vy > 0 && py + PH <= s.y - s.h / 2 + .3) { p.y = s.y - s.h / 2 - PH; p.vy = 0 } }
    if (ground?.safe) last = ground;
    if (ground?.pad && Math.hypot(p.x - ground.x, p.z - ground.z) < ground.pad.r + .2) { p.vy = 18.2; ground = null; coyote = 0; jumps = 0; beep(220, .3, 'triangle', .1, 900) }
    for (const s of sweeps) { const dx = p.x - s.x, dz = p.z - s.z, d = Math.hypot(dx, dz); if (d < s.r + .3 && p.y > s.y - .3 && p.y < s.y + .62) { const c = Math.cos(s.a), n = Math.sin(s.a), off = -dx * n + dz * c; if (Math.abs(off) < .5 && d > .5) { const o = Math.sign(s.sp) * Math.sign(dx * c + dz * n) * 15; p.vx = -n * o; p.vz = c * o; p.vy = 6; ground = null; beep(140, .2, 'square', .07) } } }
    // yığmaq
    const reach = G.char === 'snayper' ? 4.6 : 1.25;
    for (const i of items) { if (i.got) continue; const ix = i.s ? i.s.x + i.sx : i.x, r = i.k === 'k' ? 1.5 : reach; if (Math.abs(i.z - p.z) < r && Math.abs(ix - p.x) < r && Math.abs(i.y - p.y - .9) < r + .4) { i.got = true; run.items.push(i.id); if (i.k === 'k') { run.knots++; i.m.visible = false; burst(i.x, i.y, i.z, C.acid, 16); tune([523, 784, 1047], .07); G.onToast?.(run.knots === 6 ? 'Altı düyün tamam: +40' : 'Düyün ' + run.knots + '/6') } else { run.chips++; beep(880 + run.chips % 8 * 70, .07, 'square', .035) } } }
    for (const c of checks) if (c.i === run.stage + 1 && Math.abs(p.z - c.z) < 3.5 && Math.abs(p.x - c.x) < 5 && p.y > c.y - 1) { run.stage = c.i; last = null; tune([659, 880]); G.onToast?.(STAGES[c.i] + ': ' + SAY[c.i]) }
    const low = ground ? 0 : (last || checks[run.stage]); if (p.y < SEA || !ground && p.y < Math.min(low.y - 9, checks[run.stage].y + 30)) fall();
    if (ground && Math.hypot(p.x - G.end.x, p.z - G.end.z) < 2.6) { run.done = true; snap(); run.trace.length > 1 && run.trace[run.trace.length - 1][0] - run.trace[run.trace.length - 2][0] < .31 && run.trace.splice(-2, 1); run.stage = 4; G.state = 'finish'; run.ft = 0; tune([523, 659, 784, 1047, 1319], .12); if (!calm) for (let i = 0; i < 5; i++) burst(p.x + (i - 2) * 2, p.y + 4, p.z, [C.acid, C.orange, C.pink, C.white, C.purple][i], 26, 7); let n = 0; ids.forEach(id => { if (id !== G.char) cast[id].position.set(G.end.x + [-4, -2.7, 2.7, 4][n++], seatY - (n > 1 && n < 4 ? 0 : 0), G.end.z + 1.6) }) }
  }

  // hissəciklər
  const PN = 160, parts = [], pI = new T3.InstancedMesh(boxG(.2, .2, .2), new T3.MeshBasicMaterial(), PN); pI.frustumCulled = false; scene.add(pI); let pn = 0; const M = new T3.Matrix4(), Q = new T3.Quaternion(), V = new T3.Vector3(), S = new T3.Vector3(), E = new T3.Euler(), COL = new T3.Color();
  for (let i = 0; i < PN; i++) { parts.push({ l: 0 }); pI.setMatrixAt(i, M.makeScale(0, 0, 0)); pI.setColorAt(i, COL.set('#fff')) }
  function burst(x, y, z, c, n = 12, v = 4) { for (let i = 0; i < n; i++) { const j = pn++ % PN; parts[j] = { x, y, z, vx: (Math.random() - .5) * v * 2, vy: Math.random() * v + 2, vz: (Math.random() - .5) * v * 2, l: 1 + Math.random() }; pI.setColorAt(j, COL.set(c).convertSRGBToLinear()) } pI.instanceColor.needsUpdate = true }

  const cp = new T3.Vector3(0, 2.4, 9), cl = new T3.Vector3(0, 1, 0), fr = new T3.Frustum(), pm = new T3.Matrix4();
  let prev = performance.now(), acc = 0, clock = 0; G.paused = false; G.hidden = false;
  G.bot = null;
  function frame(now) {
    requestAnimationFrame(frame); let dt = Math.min(.05, (now - prev) / 1000); prev = now; if (G.hidden) return; clock += dt;
    if (G.state === 'play' && !G.paused) { acc += dt; while (acc >= 1 / 60 && G.state === 'play') { G.bot?.(p, ground, path, solids); step(1 / 60); acc -= 1 / 60 } }
    draw(dt, now);
  }
  function draw(dt, now) {
    const portrait = cam.aspect < 1;
    ids.forEach(id => { const c = cast[id]; if (c !== hero) pose(c, G.state === 'menu' ? (id === G.char ? 'wave' : 'idle') : G.state === 'finish' ? 'cheer' : 'cheer', clock + ids.indexOf(id) * .7) });
    if (G.state === 'menu') {
      ids.forEach((id, i) => { const c = cast[id], sel = id === G.char; c.position.z += ((sel ? 2.3 : .6) - c.position.z) * .12; c.rotation.y = -(i - 2) * .09 });
      const sx = (ids.indexOf(G.char) - 2) * (portrait ? 1.5 : .5), sw = calm ? 0 : Math.sin(clock * .4) * .25, far = portrait ? 8.6 : Math.max(9.6, 11.6 / cam.aspect); cp.lerp(V.set(sx + sw, 2.5, far), .08); cl.lerp(S.set(sx, portrait ? 1.7 : 1.85, 0), .08); sun.target.position.set(0, 0, 0);
    } else {
      const sp = Math.hypot(p.vx, p.vz);
      if (G.state === 'finish') { run.ft += dt; hero.position.lerp(V.set(G.end.x, seatY + .62, G.end.z + .25), .12); hero.rotation.y = 0; pose(hero, 'sit', clock); const a = calm ? .3 : .3 + run.ft * .25; cp.lerp(V.set(G.end.x + Math.sin(a) * 9, seatY + 3.4, G.end.z + Math.cos(a) * 9), .05); cl.lerp(S.set(G.end.x, seatY + 2.2, G.end.z), .08); if (run.ft > 1.6 && !run.told) { run.told = true; G.onFinish?.() } }
      else {
        hero.position.set(p.x, p.y, p.z); hero.rotation.y = p.dir; pose(hero, ground ? (sp > .6 ? 'run' : 'idle') : 'air', clock, Math.min(1, sp / 7)); if (now - lastDrag > 2200) yaw += (0 - yaw) * Math.min(1, dt * .8);
        trans = Math.max(0, trans - dt * .9); const D = portrait ? 8.8 : 8.2; V.set(p.x + Math.sin(yaw) * Math.cos(pitch) * D, p.y + 1.6 + Math.sin(pitch) * D, p.z + Math.cos(yaw) * Math.cos(pitch) * D); cp.lerp(V, trans ? .07 : 1 - Math.exp(-dt * 11)); cl.lerp(S.set(p.x, p.y + 1.9, p.z), trans ? .1 : 1 - Math.exp(-dt * 14));
      }
      sun.target.position.set(p.x, p.y, p.z - 6);
    }
    cam.position.copy(cp); cam.lookAt(cl); sun.position.copy(sun.target.position).add(V.set(-14, 34, 16)); sky.position.set(cam.position.x, 0, cam.position.z); sea.position.set(cam.position.x, SEA, cam.position.z); seaTex.offset.set(cam.position.x / 15 + clock * .02, -cam.position.z / 15);
    // çipslər fırlanır
    E.set(1.35, clock * 2.4, 0); Q.setFromEuler(E); for (const i of items) if (i.k === 'c') { V.set(i.s ? i.s.x + i.sx : i.x, i.y + Math.sin(clock * 3 + i.z) * .1, i.z); S.setScalar(i.got ? 0 : 1); chipI.setMatrixAt(i.i, M.compose(V, Q, S)) } else i.m.rotation.y = clock * 1.6; chipI.instanceMatrix.needsUpdate = true;
    parts.forEach((o, i) => { if (o.l <= 0) return; o.l -= dt; o.vy -= 9 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; E.set(o.l * 6, o.l * 5, 0); Q.setFromEuler(E); S.setScalar(Math.max(0, Math.min(1, o.l))); pI.setMatrixAt(i, M.compose(V.set(o.x, o.y, o.z), Q, S)) }); pI.instanceMatrix.needsUpdate = true;
    if (G.wheel) G.wheel.rotation.z = clock * .12; if (G.state === 'finish') crowd.forEach((o, i) => { o.scale.y = 1 + Math.abs(Math.sin(clock * 6 + i)) * .5 });
    // reklam baxışı: lövhə kadrda, 36 m-dən yaxın, ən azı 1 saniyə
    if (G.state !== 'menu') { cam.updateMatrixWorld(); fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); for (const b of boards) { const d = cam.position.distanceTo(b.g.position), vis = d < (b.slot === 'arena' ? 60 : 36) && cam.position.z > b.g.position.z && fr.containsPoint(V.copy(b.g.position).setY(b.g.position.y + 2)); if (vis && b.seen >= 0 && !G.paused) { b.seen += dt; if (b.seen > 1) { b.seen = -1; Store.track(b.ad, 'v') } } if (!vis && now > b.until) setAd(b) } }
    ren.render(scene, cam);
  }
  G.boot = () => { build(Store.bakuDate()); resize(); requestAnimationFrame(frame) };
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) G.dev = { p, build, get solids() { return solids }, get path() { return path }, get run() { return run }, step, draw, stats: () => ren.info.render, jumpTo(i) { const c = checks[i]; run.stage = i; Object.assign(p, { x: c.x, y: c.y + .5, z: c.z, vy: 0 }) } };
  return G;
})();
