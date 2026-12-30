// Bir Raund: üç xəritənin planı və həndəsəsi. Ölçü metrlə, bir xana 2 metrdir.
const RMaps = (() => {
  const T = THREE, U = 2;
  const PLAN = {
    qala: {
      W: 30, H: 30, h: [6.5, 9.5], open: [[9, 1, 12, 4], [2, 3, 9, 8], [19, 3, 9, 8], [13, 4, 4, 6], [13, 8, 4, 18], [11, 17, 8, 4], [2, 9, 4, 16], [5, 13, 9, 2], [24, 10, 3, 15], [16, 15, 9, 2], [10, 25, 10, 4], [2, 22, 12, 3], [16, 22, 10, 3]],
      T: [11, 26, 8, 2.6], D: [10, 1.4, 10, 2.4], A: [4, 4, 4.6, 4.6], B: [21.5, 4, 4.6, 4.6], lanes: { A: [[4, 18], [9, 14], [15, 12]], B: [[25.5, 18], [20, 16], [15, 12]] },
      sky: 'sema1', sun: [.62, .55, -.55], sunC: '#FFECD2', sunI: 3.2, amb: .62, fog: ['#E9D3B0', 45, 170], exp: .82, ads: [[4, 11.98, 0], [17.98, 18, -1], [13.02, 11, 1], [22, 24.98, 2], [15, 1.02, 0], [27.98, 7, -1]]
    },
    liman: {
      W: 36, H: 28, h: [2.7, 2.7], open: [[1, 1, 34, 26]], T: [12, 23.6, 12, 2.4], D: [12, 1.6, 12, 2.2], A: [4, 5, 5, 5], B: [27, 5, 5, 5], lanes: { A: [[3, 18], [10, 13], [15, 16]], B: [[33, 18], [26, 13], [21, 16]] },
      sky: 'sema2', sun: [-.5, .62, .42], sunC: '#FFF0DC', sunI: 2.5, amb: .8, fog: ['#CBD3DA', 50, 190], exp: .86, ads: [[14, 1.02, 0], [22, 1.02, 0], [1.02, 14, 1], [34.98, 14, -1], [18, 26.98, 2], [18, 14.52, 0]]
    },
    metro: {
      W: 34, H: 24, h: [4.4, 4.4], roof: 4.4, open: [[5, 8, 24, 8], [1, 6, 5, 12], [28, 6, 5, 12], [4, 2, 26, 3], [8, 4, 2, 5], [24, 4, 2, 5], [16, 4, 2, 5], [4, 19, 26, 3], [11, 15, 2, 5], [21, 15, 2, 5], [2, 4, 3, 3], [29, 4, 3, 3], [2, 17, 3, 3], [29, 17, 3, 3], [20, 1, 6, 4], [19, 19, 8, 4]],
      T: [1.5, 8, 3.4, 8], D: [29.2, 8, 3.4, 8], A: [20.5, 1.3, 5, 3.2], B: [19.5, 19.5, 7, 3], lanes: { A: [[10, 3.5], [17, 7]], B: [[9, 20.5], [12, 17]] },
      sun: [.2, .9, .2], sunC: '#DFE8F0', sunI: .0, amb: .75, fog: ['#0E1114', 16, 80], exp: 1.05, ads: [[13, 8.02, 0], [21, 8.02, 0], [16, 15.98, 2], [1.02, 12, 1], [32.98, 12, -1], [15, 21.98, 2]]
    }
  };
  const MATS = { das: [3.2, .92, 0], suvaq: [4.5, .95, 0], yer: [3.6, .9, 0], beton: [4, .88, 0], asfalt: [5, .82, 0], kont: [2.6, .62, .05], taxta: [1.6, .8, 0], kafel: [2.2, .28, 0], qranit: [4.8, .32, 0], metal: [1.6, .5, .55], suse: [2, .12, .1], isiq: [1, 1, 0] };
  const hash = (a, b, c = 0) => { let h = Math.imul(a * 374761393 + b * 668265263 + c * 2147483647 | 0, 1274126177); h ^= h >>> 15; h = Math.imul(h, 2246822519); return ((h ^ h >>> 13) >>> 0) / 4294967296 };

  function build(id, tex, q) {
    const P = PLAN[id], W = P.W * U, H = P.H * U, boxes = [], bat = {}, group = new T.Group(), boards = [];
    const col = c => new T.Color(c).convertSRGBToLinear();
    // x, z mərkəz; y alt; solid: gülləni və oyunçunu saxlayır
    const box = (x, z, w, d, y, h, m, c = '#ffffff', solid = true, rot = 0) => {
      const b = bat[m] ||= { p: [], n: [], u: [], c: [], i: [] }, s = MATS[m][0], C = typeof c === 'string' ? col(c) : c, hw = w / 2, hd = d / 2, cs = Math.cos(rot), sn = Math.sin(rot);
      const F = [[[-1, 1], [1, 1], 0, 0, 1], [[1, -1], [-1, -1], 0, 0, -1], [[1, 1], [1, -1], 1, 0, 0], [[-1, -1], [-1, 1], -1, 0, 0]];
      const put = (px, py, pz, nx, ny, nz, u, v) => { b.p.push(x + px * cs + pz * sn, py, z - px * sn + pz * cs); b.n.push(nx * cs + nz * sn, ny, -nx * sn + nz * cs); b.u.push(u / s, v / s); b.c.push(C.r, C.g, C.b) };
      for (const [a, e, nx, , nz] of F) { const o = b.p.length / 3; for (const [k, yy] of [[a, y], [e, y], [e, y + h], [a, y + h]]) { const px = k[0] * hw, pz = k[1] * hd; put(px, yy, pz, nx, 0, nz, nx ? (z + pz) * -nx : (x + px) * nz, yy) } b.i.push(o, o + 1, o + 2, o, o + 2, o + 3) }
      for (const [yy, ny] of y > .02 ? [[y + h, 1], [y, -1]] : [[y + h, 1]]) { const o = b.p.length / 3; for (const [a, e] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) put(a * hw, yy, e * hd, 0, ny, 0, x + a * hw, -(z + e * hd)); ny > 0 ? b.i.push(o, o + 1, o + 2, o, o + 2, o + 3) : b.i.push(o, o + 2, o + 1, o, o + 3, o + 2) }
      if (solid) boxes.push({ x0: x - hw, x1: x + hw, z0: z - hd, z1: z + hd, y0: y, y1: y + h, m });
    };
    const G = []; for (let z = 0; z < P.H; z++) G.push(new Uint8Array(P.W)); for (const [x, z, w, h] of P.open) for (let j = z; j < z + h; j++) for (let i = x; i < x + w; i++) G[j][i] = 1;
    // divarlar: açıq xanaya bitişik dolu xanalar düzbucaqlılara yığılır
    const near = (i, j) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (G[j + a]?.[i + b]) return 1; return 0 }, used = new Set;
    const wallM = { qala: null, liman: 'beton', metro: 'kafel' }[id];
    for (let j = 0; j < P.H; j++) for (let i = 0; i < P.W; i++) {
      if (G[j][i] || used.has(j * 99 + i) || !near(i, j)) continue; const ok = (a, b) => a < P.W && b < P.H && !G[b][a] && !used.has(b * 99 + a) && near(a, b); let w = 1, h = 1; while (w < 6 && ok(i + w, j)) w++; grow: while (h < 6) { for (let a = 0; a < w; a++) if (!ok(i + a, j + h)) break grow; h++ } for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) used.add((j + b) * 99 + i + a);
      const r = hash(i, j), hh = P.h[0] + r * (P.h[1] - P.h[0]), m = wallM || (r < .55 ? 'suvaq' : 'das'), c = id === 'qala' ? ['#ffffff', '#f3dfc4', '#f7e9d8', '#e8cfae', '#ffe9cf'][Math.floor(r * 50) % 5] : '#ffffff', X = (i + w / 2) * U, Z = (j + h / 2) * U; box(X, Z, w * U, h * U, 0, hh, m, c);
      if (id === 'qala') { box(X, Z, w * U + .16, h * U + .16, hh, .22, 'das', '#e6d2b4', false); if (r > .4) box(X, Z, w * U - .5, h * U - .5, hh + .22, .5, m, c, false) }
      if (id === 'liman') box(X, Z, w * U + .1, h * U + .1, hh, .12, 'beton', '#cfcfcf', false);
    }
    const fl = { qala: 'yer', liman: 'asfalt', metro: 'qranit' }[id];
    { const b = bat[fl] ||= { p: [], n: [], u: [], c: [], i: [] }, s = MATS[fl][0]; b.p.push(0, 0, H, W, 0, H, W, 0, 0, 0, 0, 0); for (let k = 0; k < 4; k++) { b.n.push(0, 1, 0); b.c.push(1, 1, 1) } b.u.push(0, 0, W / s, 0, W / s, H / s, 0, H / s); b.i.push(0, 1, 2, 0, 2, 3) }
    const crate = (x, z, s = 1.15, y = 0, r = 0) => { box(x, z, s, s, y, s, 'taxta', ['#ffffff', '#e2cfb5', '#cdb793'][Math.floor(hash(x * 10 | 0, z * 10 | 0) * 3)]); for (const a of [-1, 1]) { box(x + a * (s / 2 - .06), z, .13, s + .05, y, s + .02, 'taxta', '#8a6a45', false); box(x, z + a * (s / 2 - .06), s + .05, .13, y, s + .02, 'taxta', '#8a6a45', false) } };
    const cylG = {}, cyls = []; const cyl = (x, z, r, y, h, m, c, solid = true, r2 = r) => { cyls.push([x, z, r, y, h, m, c, r2]); if (solid) boxes.push({ x0: x - r * .9, x1: x + r * .9, z0: z - r * .9, z1: z + r * .9, y0: y, y1: y + h, m }) };
    const lamps = [];

    if (id === 'qala') {
      // qapı, pəncərə, tir və talvarlar
      const E = [[0, -1, 0, 1], [0, 1, 0, -1], [-1, 0, 1, 0], [1, 0, -1, 0]];
      for (let j = 1; j < P.H - 1; j++) for (let i = 1; i < P.W - 1; i++) if (G[j][i]) E.forEach(([dx, dz, nx, nz], k) => {
        if (G[j + dz][i + dx]) return; const r = hash(i, j, k + 1), x = (i + .5 + dx * .5) * U, z = (j + .5 + dz * .5) * U, ax = dx ? 1 : 0; if ((i * (ax ? 0 : 1) + j * ax) % 2) return;
        const b = (off, w, dep, y, h, m, c) => box(x + nx * dep / 2 + (ax ? 0 : off), z + nz * dep / 2 + (ax ? off : 0), ax ? dep : w, ax ? w : dep, y, h, m, c, false);
        if (r < .3) { b(0, 1.02, .06, 3, 1.5, 'suse', '#1d2429'); b(0, 1.3, .16, 4.5, .16, 'das', '#d9c09a'); b(0, 1.34, .24, 2.86, .14, 'das', '#d9c09a'); for (const o of [-.82, .82]) b(o, .5, .1, 3, 1.5, 'taxta', ['#4f7f86', '#6d8a5a', '#8b5a3a'][Math.floor(r * 30) % 3]); b(0, .07, .1, 3, 1.5, 'taxta', '#6b4a30'); b(0, 1.02, .1, 3.7, .07, 'taxta', '#6b4a30') }
        else if (r < .42) { b(0, 1.25, .1, 0, 2.25, 'taxta', ['#7c5433', '#4f7378', '#8a4a35'][Math.floor(r * 99) % 3]); b(0, 1.6, .18, 2.25, .24, 'das', '#d9c09a'); for (const o of [-.72, .72]) b(o, .18, .18, 0, 2.25, 'das', '#d9c09a'); if (r < .36) { b(0, 2.2, 1.2, 2.75, .06, 'suvaq', ['#c4582f', '#2f6f7a', '#e0b34a'][Math.floor(r * 77) % 3]) } }
        else if (r < .6) for (const o of [-.7, 0, .7]) b(o, .13, .55, 4.9, .13, 'taxta', '#6b4a30'); else if (r > .93) { b(0, .8, .35, 2.7, .55, 'metal', '#d8d6cf') } if (r > .6 && r < .7) { b(0, .1, .5, 3.2, .06, 'metal', '#333333'); lamps.push([x + nx * .5, 3.02, z + nz * .5]) }
      });
      // tağlar və örtülü keçid
      const arch = (x, z, w, d) => { box(x * U, z * U, w * U, d * U, 3.2, 3.4, 'das', '#f1dcbb'); if (w > d) for (const s of [-1, 1]) box((x + s * (w / 2 - .12)) * U, z * U, .5, d * U, 0, 3.2, 'das', '#e2c9a0'); else for (const s of [-1, 1]) box(x * U, (z + s * (d / 2 - .12)) * U, w * U, .5, 0, 3.2, 'das', '#e2c9a0') };
      arch(4, 16, 4, .7); arch(8, 14, .7, 2); arch(20, 16, .7, 2); arch(15, 10.5, 4, .7); arch(15, 23.6, 4, .7); box(25.5 * U, 16 * U, 3 * U, 8 * U, 3.1, 3, 'suvaq', '#efdcc0'); for (let k = 0; k < 5; k++) box(25.5 * U, (12.7 + k * 1.65) * U, 3 * U, .24, 2.86, .24, 'taxta', '#6b4a30', false);
      for (const a of [[9.4, 9.6], [10.6, 9.6], [10, 9.6, 1.15, 1.15], [14.6, 14.4], [13.2, 20.4], [6.4, 19.5], [16.6, 14.6], [44.6, 9.2], [45.8, 9.2], [52.6, 15.4], [53.8, 15.4], [53.2, 15.4, 1.15, 1.15], [33.2, 40.2], [27, 24.4], [28.2, 24.4], [33, 30], [23, 36], [36.6, 37], [8.2, 34], [49.4, 40], [52.8, 27], [20.6, 46.6], [38, 46.8], [28.6, 9.2], [18.6, 7.4]]) crate(...a);
      for (const [x, z] of [[5, 8], [5.8, 8.7], [41, 12.6], [30.8, 17.6], [24, 35.2], [10.8, 30], [36, 5], [50, 44.6], [21.4, 6], [27, 50.6], [12.6, 45]]) { cyl(x, z, .36, 0, 1.05, 'metal', ['#7c4a2f', '#466b70', '#8d8a7e'][Math.floor(hash(x, z) * 3)]); }
      for (const [x, z] of [[24.8, 34.6], [35.6, 41], [7.4, 5.4], [52.4, 7]]) { cyl(x, z, .42, 0, .7, 'das', '#b97f52', true, .3); cyl(x, z, .3, .7, .55, 'yer', '#5f7a3c', false, .55) }
      for (const [x, z, w] of [[30, 38, 3.2], [22.6, 40, 0]]) if (w) { box(x, z, w, 1.6, .55, .5, 'taxta', '#a07a50'); box(x, z, w + .4, .1, 1.05, .35, 'taxta', '#7d5b3a', false) }
    }
    if (id === 'liman') {
      const CC = ['#B5432E', '#2F6E8E', '#D9A21F', '#3D7A4E', '#8C8F92', '#7A3B66', '#5845C7', '#FF6500']; let n = 0;
      const cont = (x, z, v, up = 1) => { for (let k = 0; k < up; k++) { const c = CC[n++ % 8], L = 6.06, w = v ? 2.44 : L, d = v ? L : 2.44, X = x * U + (k ? hash(n, 3) * .4 - .2 : 0), Z = z * U; box(X, Z, w - .08, d - .08, k * 2.62 + .06, 2.5, 'kont', c, false); boxes.push({ x0: X - w / 2, x1: X + w / 2, z0: Z - d / 2, z1: Z + d / 2, y0: k * 2.62, y1: k * 2.62 + 2.6, m: 'kont' }); for (const a of [-1, 1]) for (const b of [-1, 1]) box(X + a * (w / 2 - .07), Z + b * (d / 2 - .07), .16, .16, k * 2.62, 2.6, 'metal', c, false); for (const y of [0, 2.48]) for (const a of [-1, 1]) { if (v) { box(X + a * (w / 2 - .05), Z, .12, d, k * 2.62 + y, .14, 'metal', c, false) } else box(X, Z + a * (d / 2 - .05), w, .12, k * 2.62 + y, .14, 'metal', c, false) } for (const a of [-.7, -.25, .25, .7]) v ? box(X + a, Z + d / 2, .05, .08, k * 2.62 + .1, 2.4, 'metal', '#bbbbbb', false) : box(X + w / 2, Z + a, .08, .05, k * 2.62 + .1, 2.4, 'metal', '#bbbbbb', false) } };
      [[3.2, 3, 0], [9.6, 3.6, 1, 2], [3, 11.8, 0, 2], [8, 12.2, 1], [6.4, 7.4, 0], [10.6, 8.4, 1], [2.6, 16, 1], [6.6, 16.6, 0, 2], [11.6, 18.4, 1], [4.4, 21, 0], [9, 22, 0, 2], [32.8, 3, 0], [26.4, 3.6, 1, 2], [33, 11.8, 0, 2], [28, 12.2, 1], [29.6, 7.4, 0], [25.4, 8.4, 1], [33.4, 16, 1], [29.4, 16.6, 0, 2], [24.4, 18.4, 1], [31.6, 21, 0], [27, 22, 0, 2], [15.4, 6, 0], [20.8, 6.4, 0, 2], [14, 20.6, 0], [22, 20.4, 0], [18, 18.2, 1, 2], [13.4, 13, 1], [22.6, 13, 1]].forEach(a => cont(...a));
      // anbar: ortada keçid
      for (const s of [-1, 1]) { box((18 + s * 2.5) * U, 12 * U, 5, 10, 0, 6.2, 'kont', '#9fa7aa'); box((18 + s * 2.5) * U, 12 * U, 5.3, 10.3, 6.2, .3, 'metal', '#5c6468', false); for (const z of [-3, 0, 3]) box((18 + s * 2.5) * U + s * 2.52, 12 * U + z, .06, 1.6, 3.2, 1.1, 'suse', '#1c2428', false) } box(36, 24, 5, 10, 3.6, .35, 'metal', '#7c8488'); box(36, 24, 5.2, .5, 3.95, 2.2, 'kont', '#9fa7aa');
      // kran
      for (const x of [15, 57]) for (const z of [18, 40]) { box(x, z, .9, .9, 0, 17, 'metal', '#FF6500'); box(x, z, 1.5, 1.5, 0, .7, 'metal', '#333333') } for (const z of [18, 40]) { box(36, z, 44, 1.1, 17, 1.5, 'metal', '#FF6500', false) } box(30, 29, 3.4, 24, 18.4, 2, 'metal', '#e8e4da', false); box(30, 29, .1, .1, 7, 11.5, 'metal', '#222222', false); box(30, 29, 6, 2.4, 6, 2.5, 'kont', '#2F6E8E', false);
      for (const [x, z] of [[14.4, 12.6], [15.6, 12.6], [57.4, 13], [58.6, 13], [30, 32.6], [42, 33.4], [22, 28], [50, 28], [11, 38.4], [61, 38.4], [36, 45], [24, 14.6], [47.6, 15]]) crate(x, z); for (const [x, z] of [[25, 24], [25.9, 24.3], [47, 23], [36, 6.6], [16.6, 32], [55, 33], [20, 46], [52, 45]]) cyl(x, z, .33, 0, .95, 'metal', ['#2F6E8E', '#B5432E', '#D9A21F'][Math.floor(hash(x, z) * 3)]);
      for (let k = 0; k < 9; k++) box(4 + k * 8, 27, 3, .16, .005, .012, 'suvaq', '#ffd23c', false); for (const z of [2, 54]) for (let x = 6; x < 70; x += 8) box(x, z, .1, .1, 2.7, 1.2, 'metal', '#888888', false);
      for (const [x, z] of [[4, 4], [68, 4], [4, 52], [68, 52]]) { box(x, z, .28, .28, 0, 11, 'metal', '#9aa0a3'); box(x, z, 1.8, .5, 11, .3, 'metal', '#dddddd', false) }
    }
    if (id === 'metro') {
      box(W / 2, H / 2, W, H, P.roof, .3, 'beton', '#8d8f90', false);
      const E = [[0, -1, 0, 1], [0, 1, 0, -1], [-1, 0, 1, 0], [1, 0, -1, 0]];
      for (let j = 1; j < P.H - 1; j++) for (let i = 1; i < P.W - 1; i++) if (G[j][i]) { E.forEach(([dx, dz, nx, nz]) => { if (G[j + dz][i + dx]) return; const x = (i + .5 + dx * .5) * U + nx * .03, z = (j + .5 + dz * .5) * U + nz * .03, a = dx ? 1 : 0; box(x, z, a ? .06 : U, a ? U : .06, 2.7, .28, 'metal', '#5845C7', false); box(x, z, a ? .08 : U, a ? U : .08, 0, .22, 'qranit', '#777777', false); box(x, z, a ? .05 : U, a ? U : .05, 3.1, 1.3, 'beton', '#ffffff', false) }); if (i % 4 === 2 && j % 3 === 1) { box((i + .5) * U, (j + .5) * U, 2.6, .34, P.roof - .1, .08, 'metal', '#444444', false); box((i + .5) * U, (j + .5) * U, 2.5, .2, P.roof - .13, .05, 'isiq', '#F3F7FF', false); lamps.push([(i + .5) * U, P.roof - .5, (j + .5) * U]) } }
      for (let k = 0; k < 6; k++) for (const z of [10.4, 13.6]) { const x = (8 + k * 3.6) * U, Z = z * U; box(x, Z, .9, .9, 0, P.roof, 'kafel', '#ffffff'); box(x, Z, 1.04, 1.04, 0, .3, 'qranit', '#666666', false); box(x, Z, .96, .96, 2.7, .28, 'metal', '#FF6500', false) }
      // qatar
      const tr = (x, z, L) => { box(x, z, L, 2.7, .35, 2.95, 'metal', '#dfe3e6', false); boxes.push({ x0: x - L / 2, x1: x + L / 2, z0: z - 1.35, z1: z + 1.35, y0: 0, y1: 3.3, m: 'metal' }); box(x, z, L + .04, 2.76, .9, .32, 'metal', '#5845C7', false); box(x, z, L - .4, 2.4, 0, .35, 'metal', '#222222', false); for (let k = -L / 2 + 1.4; k < L / 2 - .8; k += 2.2) { box(x + k, z, 1.4, 2.74, 1.7, .9, 'suse', '#10161a', false); box(x + k, z, .06, 2.78, .5, 2.4, 'metal', '#555555', false) } };
      tr(22, 17.6, 15); tr(46, 30.2, 13); tr(18, 40.4, 11);
      for (const [x, z] of [[14, 24], [30, 24], [40, 24], [54, 24]]) { box(x, z, 2.4, .5, .42, .07, 'taxta', '#8a5a34'); for (const s of [-1, 1]) box(x + s * .9, z, .1, .45, 0, .42, 'metal', '#333333', false); box(x, z, 2.4, .06, .6, .35, 'taxta', '#8a5a34', false) }
      for (const [x, z] of [[46, 5], [47.2, 5], [46.6, 5, 1.15, 1.15], [42.6, 8], [44, 41], [51, 43.4], [52.2, 43.4], [40.6, 42.8], [18, 6.6], [28, 8.4], [36, 8.4], [23, 33.2], [43, 34.4], [6, 21], [60.6, 27], [33.6, 29.6], [26.8, 41], [9, 35.6], [58, 9.4]]) crate(...([].concat([x, z], [])));
      for (const [x, z] of [[12, 5], [56, 40], [8.6, 14], [59, 15]]) { box(x, z, 1.1, .8, 0, 1.9, 'metal', '#5845C7'); box(x, z + .41, .9, .02, .7, .9, 'isiq', '#C7EF1E', false) }
      for (const [x, z, w] of [[6, 24, 6]]) for (let k = 0; k < 4; k++) box(9.6, 18.6 + k * 3.6, .3, 1.5, 0, 1.05, 'metal', '#c9ced2');
    }
    // reklam lövhələri divarda: yön 0: +z, 1: +x, 2: -z, -1: -x
    for (const [x, z, o] of P.ads) { const ry = [0, Math.PI / 2, Math.PI][o] ?? -Math.PI / 2, w = id === 'metro' ? 4 : 5, y = id === 'metro' ? 1.65 : id === 'liman' ? 1.5 : 2.9; const g = new T.Group(); g.position.set(x * U, y, z * U); g.rotation.y = ry; const f = new T.Mesh(new T.BoxGeometry(w + .24, w / 2 + .24, .14), new T.MeshStandardMaterial({ color: '#111', roughness: .5, metalness: .6 })), s = new T.Mesh(new T.PlaneGeometry(w, w / 2), new T.MeshBasicMaterial({ toneMapped: false })); s.position.z = .08; g.add(f, s); group.add(g); boards.push({ g, scr: s, slot: 'raund', seen: 0 }) }
    for (const s of ['A', 'B']) { const [x, z, w, d] = P[s].map(v => v * U), c = s === 'A' ? '#FF6500' : '#5845C7', c2 = document.createElement('canvas'); c2.width = c2.height = 256; const g = c2.getContext('2d'); g.strokeStyle = g.fillStyle = c; g.globalAlpha = .8; g.lineWidth = 7; g.strokeRect(6, 6, 244, 244); g.font = '900 150px Inter,Arial'; g.textAlign = 'center'; g.fillText(s, 128, 182); const t = new T.CanvasTexture(c2); t.encoding = T.sRGBEncoding; const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshStandardMaterial({ map: t, transparent: true, roughness: .9, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = -Math.PI / 2; m.position.set(x + w / 2, .015, z + d / 2); m.receiveShadow = true; group.add(m) }

    // zəmin kölgəsi (küncləri qaraldır)
    const R = 4, ow = W * R, oh = H * R; let occ = new Float32Array(ow * oh); for (const b of boxes) if (b.y0 < 1 && b.y1 > .6) for (let j = Math.max(0, b.z0 * R | 0); j < Math.min(oh, b.z1 * R); j++) for (let i = Math.max(0, b.x0 * R | 0); i < Math.min(ow, b.x1 * R); i++) occ[j * ow + i] = Math.min(1, (b.y1 - b.y0) / 1.6);
    const blur = (a, r) => { const o = new Float32Array(a.length); for (const v of [0, 1]) { const src = v ? o.slice() : a, n = v ? oh : ow, m = v ? ow : oh, st = v ? ow : 1, ln = v ? 1 : ow; for (let j = 0; j < m; j++) { let s = 0; const at = i => src[j * ln + Math.max(0, Math.min(n - 1, i)) * st]; for (let i = -r; i <= r; i++) s += at(i); for (let i = 0; i < n; i++) { o[j * ln + i * st] = s / (2 * r + 1); s += at(i + r + 1) - at(i - r) } } } return o };
    const o1 = blur(blur(occ, 2), 2), o2 = blur(blur(occ, 7), 6), od = new Uint8Array(ow * oh * 4); for (let i = 0; i < occ.length; i++) { const v = 255 * Math.max(.32, 1 - .6 * o1[i] - .45 * o2[i]); od[i * 4] = od[i * 4 + 1] = od[i * 4 + 2] = v; od[i * 4 + 3] = 255 } const occT = new T.DataTexture(od, ow, oh); occT.magFilter = occT.minFilter = T.LinearFilter; occT.needsUpdate = true;
    const mats = {}; const mat = m => mats[m] ||= (() => { const [, r, mt] = MATS[m]; if (m === 'isiq') return new T.MeshBasicMaterial({ vertexColors: true }); const o = { vertexColors: true, roughness: r, metalness: mt }; if (m !== 'suse') { o.map = tex(m + '_d', true); if (q > 0) { o.normalMap = tex(m + '_n'); o.normalScale = new T.Vector2(.9, .9) } } const x = new T.MeshStandardMaterial(o); x.onBeforeCompile = s => { s.uniforms.occ = { value: occT }; s.uniforms.occS = { value: new T.Vector2(1 / W, 1 / H) }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;uniform sampler2D occ;uniform vec2 occS;').replace('#include <aomap_fragment>', '#include <aomap_fragment>\nfloat ok=mix(1.,texture2D(occ,vWp.xz*occS).r,exp(-max(vWp.y,0.)*.75));reflectedLight.indirectDiffuse*=ok;reflectedLight.indirectSpecular*=ok;reflectedLight.directDiffuse*=mix(1.,ok,.45);') }; return x })();
    for (const m in bat) { const b = bat[m], g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(b.u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(b.c, 3)); g.setIndex(b.i); const o = new T.Mesh(g, mat(m)); o.castShadow = m !== 'isiq' && m !== fl || id !== 'qala' && m !== fl; o.receiveShadow = true; group.add(o) }
    for (const [x, z, r, y, h, m, c, r2] of cyls) { const g = cylG[[r, h, r2]] ||= (() => { const g = new T.CylinderGeometry(r2, r, h, 18); const n = g.attributes.position.count; g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(n * 3).fill(1), 3)); return g })(), M = mat(m).clone(); M.onBeforeCompile = mat(m).onBeforeCompile; M.color = col(c); const o = new T.Mesh(g, M); o.position.set(x, y + h / 2, z); o.castShadow = o.receiveShadow = true; group.add(o) }
    if (id === 'liman') { const s = new T.Mesh(new T.PlaneGeometry(900, 900), new T.MeshStandardMaterial({ color: '#2b4a57', roughness: .18, metalness: .2 })); s.rotation.x = -Math.PI / 2; s.position.set(W / 2, -.6, H / 2); group.add(s) }

    // yol tapma şəbəkəsi: 0.5 m
    const NS = 2, nw = W * NS, nh = H * NS, nav = new Uint8Array(nw * nh).fill(1); for (const b of boxes) if (b.y0 < 1.7 && b.y1 > .4) for (let j = Math.max(0, Math.floor((b.z0 - .42) * NS)); j < Math.min(nh, Math.ceil((b.z1 + .42) * NS)); j++) for (let i = Math.max(0, Math.floor((b.x0 - .42) * NS)); i < Math.min(nw, Math.ceil((b.x1 + .42) * NS)); i++) nav[j * nw + i] = 0;
    const free = (x, z) => x > 0 && z > 0 && x < W && z < H && nav[(z * NS | 0) * nw + (x * NS | 0)] === 1;
    const snap = (x, z) => { if (free(x, z)) return [x, z]; for (let r = .5; r < 8; r += .5) for (let a = 0; a < 6.28; a += .4) if (free(x + Math.cos(a) * r, z + Math.sin(a) * r)) return [x + Math.cos(a) * r, z + Math.sin(a) * r]; return [x, z] };
    const gs = new Float32Array(nw * nh), from = new Int32Array(nw * nh), mark = new Int32Array(nw * nh); let tick = 0;
    const clear = (ax, az, bx, bz) => { const n = Math.ceil(Math.hypot(bx - ax, bz - az) * 3); for (let i = 1; i < n; i++) if (!free(ax + (bx - ax) * i / n, az + (bz - az) * i / n)) return false; return true };
    function route(ax, az, bx, bz) {
      [ax, az] = snap(ax, az);[bx, bz] = snap(bx, bz); if (clear(ax, az, bx, bz)) return [[bx, bz]]; const S = (az * NS | 0) * nw + (ax * NS | 0), E = (bz * NS | 0) * nw + (bx * NS | 0), ex = E % nw, ey = E / nw | 0, heap = [[0, S]]; tick++; gs[S] = 0; mark[S] = tick; from[S] = -1; let found = false, guard = 0;
      const push = (f, n) => { let i = heap.length; heap.push([f, n]); while (i) { const p = i - 1 >> 1; if (heap[p][0] <= f) break; heap[i] = heap[p]; heap[p] = [f, n]; i = p } }, pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { let i = 0; for (; ;) { let c = i * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= l[0]) break; heap[i] = heap[c]; i = c } heap[i] = l } return t };
      while (heap.length && guard++ < 40000) { const [, n] = pop(); if (n === E) { found = true; break } const x = n % nw, y = n / nw | 0; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { if (!dx && !dy) continue; const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= nw || Y >= nh) continue; const m = Y * nw + X; if (!nav[m] || dx && dy && (!nav[y * nw + X] || !nav[Y * nw + x])) continue; const g = gs[n] + (dx && dy ? 1.414 : 1); if (mark[m] === tick && gs[m] <= g) continue; mark[m] = tick; gs[m] = g; from[m] = n; push(g + Math.hypot(X - ex, Y - ey), m) } }
      if (!found) return []; const o = []; for (let n = E; n !== -1; n = from[n]) o.push([(n % nw + .5) / NS, ((n / nw | 0) + .5) / NS]); o.reverse(); const r = []; let i = 0; while (i < o.length - 1) { let j = Math.min(o.length - 1, i + 40); while (j > i + 1 && !clear(...o[i], ...o[j])) j--; r.push(o[j]); i = j } return r;
    }
    const pt = (k, n = 12) => { const [x, z, w, d] = P[k].map(v => v * U); for (let i = 0; i < 40; i++) { const a = x + .6 + Math.random() * (w - 1.2), b = z + .6 + Math.random() * (d - 1.2); if (free(a, b)) return [a, b] } return snap(x + w / 2, z + d / 2) };
    const inside = (k, x, z) => { const [a, b, w, d] = P[k].map(v => v * U); return x > a && z > b && x < a + w && z < b + d };
    return { id, P, W, H, U, group, boxes, boards, lamps, free, snap, route, clear, pt, inside, nav, nw, nh, NS };
  }
  return { PLAN, build, hash };
})();
