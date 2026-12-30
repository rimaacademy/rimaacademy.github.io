// Beşinci Kreslo: gündəlik yolun ölçüləri. Qrafika yoxdur, ona görə server də eyni yolu qurub nəticəni yoxlaya bilir.
(function (root) {
  const C = { ink: '#151515', purple: '#5845C7', orange: '#FF6500', white: '#FFFDF7', deep: '#34258F', acid: '#C7EF1E', pink: '#F19AB0', terra: '#B95D50', sand: '#E3C48F' };
  const L = 'QÜERTYUİOPÖĞASDFGHJKLIƏZXCVBNMÇŞ';
  const rngOf = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h |= 0; h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } };
  function make(date) {
    const W = { solids: [], items: [], checks: [], sweeps: [], path: [], boards: [], C, keys: L };
    const R = rngOf('rima' + date), rr = (a, b) => a + R() * (b - a), sgn = () => R() < .5 ? -1 : 1;
    const cur = { x: 0, y: 0, z: 0 }; let st = 0, pi = 0;
    const pal = [[C.white, C.purple], [C.sand, C.terra], [C.white, C.orange], [C.pink, C.deep], [C.purple, C.acid]];
    const solid = (x, top, z, w, h, d, color, o = {}) => { const s = { x, y: top - h / 2, z, w, h, d, color, x0: x, y0: top - h / 2, z0: z, dx: 0, dy: 0, dz: 0, on: true, stage: st, ...o }; W.solids.push(s); return s };
    const chip = (x, y, z, s) => W.items.push({ x, y, z, s, sx: s ? x - s.x0 : 0, k: 'c' });
    const plat = ({ gap = 2.4, w = 3.2, d = 3.2, dx = 0, dy = 0, h = .8, color, chips = 1, way = 1, ...o }) => {
      const nx = Math.abs(cur.x + dx) > 5 ? cur.x - dx : cur.x + dx; cur.y += dy; const z = cur.z - gap - d / 2;
      const s = solid(nx, cur.y, z, w, h, d, color || pal[st][pi++ % 2], o);
      if (gap > 1.5 && chips > 1) chip((cur.x + nx) / 2, cur.y + 2.3, cur.z - gap / 2);
      cur.x = nx; cur.z -= gap + d; if (chips) chip(nx, cur.y + 1, z, o.type === 'move' ? s : null); if (way) W.path.push({ s }); return s;
    };
    const safe = () => plat({ gap: 2, w: 4.4, d: 4.4, chips: 0, safe: true });
    const seg = {
      hop(n = 4, w = 3) { for (let i = 0; i < n; i++) plat({ gap: rr(2.2, 3), w, d: w, dx: rr(-2, 2), dy: rr(-.2, .95), chips: 2, safe: true }) },
      bob(n = 4) { for (let i = 0; i < n; i++) plat({ gap: rr(2, 2.6), w: 3, d: 3.8, dx: rr(-1.8, 1.8), chips: 2, type: 'bob', ph: rr(0, 6), color: C.white }) },
      beam() { const l = rr(10, 14), s = plat({ gap: 2, w: 1.3, d: l, chips: 0, way: 0 }); W.path.push({ x: s.x, z: s.z + l / 2 - 1 }, { x: s.x, z: s.z - l / 2 + 1 }); for (let i = 0; i < 5; i++) chip(s.x, cur.y + 1, s.z - l / 2 + 1 + i * (l - 2) / 4) },
      stairs() { for (let i = 0; i < 5; i++) plat({ gap: .1, w: 4.6 - i * .2, d: 2, dy: .95, h: 1.2, chips: i % 2, safe: true }) },
      walls() {
        const s = plat({ gap: 2, w: 7, d: 15, chips: 0, way: 0, safe: true }), k = sgn(), top = cur.y, z0 = s.z + 7.5;
        solid(s.x, top + 1, z0 - 3.5, 7, 1, .7, C.orange); solid(s.x - k * 1.5, top + 3, z0 - 7.5, 4, 3, .7, C.deep); solid(s.x + k * 1.5, top + 3, z0 - 11.5, 4, 3, .7, C.deep);
        W.path.push({ x: s.x, z: z0 - 1.5 }, { x: s.x + k * 2.2, z: z0 - 6 }, { x: s.x + k * 2.2, z: z0 - 8.8 }, { x: s.x - k * 2.2, z: z0 - 10.2 }, { x: s.x - k * 2.2, z: z0 - 12.6 }, { x: s.x, z: z0 - 14 });
        chip(s.x, top + 2.3, z0 - 3.5); for (const [q, z] of [[k, 7.5], [-k, 11.5]]) { chip(s.x + q * 2.3, top + 1, z0 - z); chip(s.x + q * 2.3, top + 1, z0 - z - 1.4) }
      },
      move(n = 3) { for (let i = 0; i < n; i++) plat({ gap: 2.1, w: 3.6, d: 3.6, chips: 1, type: 'move', amp: rr(1.8, 2.8), sp: rr(.9, 1.3), ph: rr(0, 6), color: C.orange }) },
      sweep() {
        const s = plat({ gap: 2, w: 10, d: 10, chips: 0, way: 0 }); W.sweeps.push({ x: s.x, y: cur.y, z: s.z, sp: rr(1.1, 1.5) * sgn(), r: 4.8 }); solid(s.x, cur.y + 1.1, s.z, .9, 1.1, .9, C.ink, { ghost: true });
        W.path.push({ x: s.x + 3, z: s.z + 3.6 }, { x: s.x + 3, z: s.z - 3.6 }, { x: s.x, z: s.z - 4.2 }); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + .5; chip(s.x + Math.cos(a) * 3.2, cur.y + 1, s.z + Math.sin(a) * 3.2) }
      },
      blink(n = 4) { for (let i = 0; i < n; i++) plat({ gap: 2.1, w: 3.4, d: 3.4, dx: rr(-1.4, 1.4), chips: 1, type: 'blink', ph: 36 - i * .6, color: C.pink }) },
      pad() { const s = plat({ gap: 2, w: 4, d: 4, chips: 0, safe: true, pad: { r: 1.3 } }); for (let i = 1; i < 4; i++) chip(s.x, cur.y + 1 + i * 1.4, s.z - i * .8); plat({ gap: 2.2, w: 5, d: 5, dy: 5, h: 1.4, chips: 1, safe: true }) },
      keys() {
        const rows = 8, k = 1.75, pitch = 1.95, z0 = cur.z - 1.6;
        for (let r = 0; r < rows; r++) for (let c = 0; c < 5; c++) { const i = Math.floor(R() * L.length), x = cur.x + (c - 2) * pitch, z = z0 - k / 2 - r * pitch; solid(x, cur.y, z, k, .8, k, C.ink, { type: 'key', t: 0, key: i }); if (R() < .22) chip(x, cur.y + 1, z) }
        for (let r = 0; r < rows; r += 2) W.path.push({ x: cur.x, z: z0 - k / 2 - r * pitch, run: 1 }); cur.z = z0 - rows * pitch;
      }
    };
    solid(0, 0, 0, 16, 1.4, 12, C.purple, { safe: true }); cur.z = -6; W.path.push({ x: 0, z: -4 });
    const mids = [['hop', 'beam', 'walls'], ['stairs', 'walls', 'hop', 'pad'], ['move', 'bob', 'sweep', 'beam'], ['keys', 'pad', 'keys', 'hop'], ['blink', 'move', 'sweep', 'pad']];
    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
    const sides = [];
    mids.forEach((list, i) => {
      st = i; const s = plat({ gap: i ? 2.2 : 0, w: 9, d: 7, h: 1.4, chips: 0, color: [C.acid, C.terra, C.orange, C.ink, C.deep][i], safe: true });
      W.checks.push({ x: s.x, y: cur.y, z: s.z, i }); W.boards.push([s.x + (i % 2 ? -11 : 11), cur.y - .5, s.z - 13, (i % 2 ? 1 : -1) * .42, 'yol']);
      (i ? shuffle([...list]) : list).forEach((k, j) => {
        seg[k](); if (j === 1) W.boards.push([cur.x + (i % 2 ? 11.5 : -11.5), cur.y, cur.z - 12, (i % 2 ? -1 : 1) * .45, 'yol']);
        const f = safe(); if (j === (i ? 1 : 0) || i === 4 && j === 2) sides.push(f);
      });
    });
    sides.slice(0, 6).forEach((f, n) => { const k = n % 2 ? -1 : 1, top = f.y + f.h / 2 + .4, x = f.x + k * 5.6; solid(x, top, f.z, 2.2, .6, 2.2, C.acid); W.items.push({ x, y: top + 1.2, z: f.z, k: 'k' }) });
    const f = plat({ gap: 2.2, w: 18, d: 18, h: 2, chips: 0, color: C.deep, safe: true, way: 0 }); solid(f.x, cur.y + .34, f.z - 3, 9, .8, 7, C.purple);
    W.path.push({ x: f.x, z: f.z + 4 }, { x: f.x, z: f.z + 1.2 }, { x: f.x, z: f.z - 3.6 });
    W.floor = { x: f.x, y: cur.y, z: f.z }; W.end = { x: f.x, y: cur.y + .34, z: f.z - 4 }; W.length = -f.z;
    W.items.forEach((o, i) => o.id = i); W.chips = W.items.filter(i => i.k === 'c').length;
    return W;
  }
  const Course = { make, C, rngOf };
  if (typeof module === 'object' && module.exports) module.exports = Course; else root.Course = Course;
})(typeof globalThis === 'object' ? globalThis : this);
