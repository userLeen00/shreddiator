// Runs once in a headless browser: draws steel, tread plate, brushed steel and all stamped lettering.
import {line} from './letters.js';
window.bake = async () => {
  const out = {}, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const canvas = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  function noise(px, py, seed) { const r = rng(seed), g = new Float32Array(px * py); for (let i = 0; i < g.length; i++) g[i] = r(); return (u, v) => { const x = u * px, y = v * py, xi = Math.floor(x), yi = Math.floor(y); let fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); const a = (xi % px + px) % px, b = (a + 1) % px, c = ((yi % py + py) % py) * px, d = (((yi + 1) % py + py) % py) * px; return mix(mix(g[a + c], g[b + c], fx), mix(g[a + d], g[b + d], fx), fy); }; }
  function fbm(px, py, oct, seed, gain = 0.5) { const l = []; for (let i = 0; i < oct; i++) l.push(noise(px << i, py << i, seed + i * 77)); return (u, v) => { let s = 0, a = 1, t = 0; for (const f of l) { s += a * f(u, v); t += a; a *= gain; } return s / t; }; }
  const field = (N, fn) => { const h = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) h[y * N + x] = fn(x / N, y / N); return h; };
  function save(name, w, h, fn, q = 0.85) { const c = canvas(w, h), g = c.getContext('2d'), d = g.createImageData(w, h); fn(d.data); g.putImageData(d, 0, 0); out[name] = c.toDataURL('image/webp', q); }
  const gray = (name, N, h, a, b, q, tint = [1, 1, 1]) => save(name, N, N, d => { for (let i = 0; i < N * N; i++) { const v = mix(a, b, clamp(h[i])) * 255; d[i * 4] = v * tint[0]; d[i * 4 + 1] = v * tint[1]; d[i * 4 + 2] = v * tint[2]; d[i * 4 + 3] = 255; } }, q);
  const normal = (name, N, h, k, q = 0.88) => save(name, N, N, d => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const L = h[y * N + (x + N - 1) % N], R = h[y * N + (x + 1) % N], U = h[((y + N - 1) % N) * N + x], D = h[((y + 1) % N) * N + x]; const nx = (L - R) * k, ny = (D - U) * k, l = Math.hypot(nx, ny, 1), i = (y * N + x) * 4; d[i] = 128 + 127 * nx / l; d[i + 1] = 128 + 127 * ny / l; d[i + 2] = 128 + 127 / l; d[i + 3] = 255; } }, q);
  // draws strokes on a wrapping canvas and reads them back as a field
  function strokes(N, fn) { const c = canvas(N), g = c.getContext('2d', {willReadFrequently: true}); g.fillStyle = '#808080'; g.fillRect(0, 0, N, N); const w = d => { for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) { g.setTransform(1, 0, 0, 1, ox, oy); d(g); } }; fn(w, g); const a = g.getImageData(0, 0, N, N).data, h = new Float32Array(N * N); for (let i = 0; i < h.length; i++) h[i] = a[i * 4] / 255; return h; }
  { // raw plate: mill scale, grinder arcs, scratches, dents
    const N = 1024, r = rng(77), big = fbm(3, 3, 5, 11, 0.55), blot = fbm(5, 5, 6, 91, 0.62), grain = fbm(256, 256, 2, 31, 0.8), dent = fbm(4, 4, 2, 61, 0.35);
    const arcs = strokes(N, w => { for (let k = 0; k < 120; k++) { const x = r() * N, y = r() * N, R = 60 + r() * 130, a0 = r() * 6.28, n = 16 + r() * 22; for (let i = 0; i < n; i++) { const rr = R + (r() - 0.5) * 46, a = a0 + (r() - 0.5) * 0.7, l = 0.4 + r() * 1.1, v = r() < 0.5 ? 255 : 0, o = 0.05 + r() * 0.13, lw = 0.6 + r() * 1.3; w(g => { g.strokeStyle = `rgba(${v},${v},${v},${o})`; g.lineWidth = lw; g.beginPath(); g.arc(x, y, rr, a, a + l); g.stroke(); }); } } });
    const scr = strokes(N, w => { for (let k = 0; k < 210; k++) { const x = r() * N, y = r() * N, a = r() * 6.28, l = 20 + 380 * r() * r() * r(), lw = 0.6 + r() * r() * 2, o = 0.25 + r() * 0.6, c = (r() - 0.5) * 40; w(g => { g.strokeStyle = `rgba(0,0,0,${o})`; g.lineWidth = lw; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l / 2 + c, y + Math.sin(a) * l / 2 - c, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }); } });
    const B = field(N, blot), G0 = field(N, big), gr = field(N, grain), dn = field(N, dent); for (let k = 0; k < 26; k++) { const cx = r() * N, cy = r() * N, R = 10 + r() * 34; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x, y) / R; if (d < 1) dn[((Math.floor(cy + y) + N) % N) * N + (Math.floor(cx + x) + N) % N] -= 0.14 * (1 - d * d) * (1 - d * d); } }
    const sc = B.map(v => ss(0.25, 0.9, v)), col = new Float32Array(N * N), ro = new Float32Array(N * N), h = new Float32Array(N * N);
    for (let i = 0; i < N * N; i++) { const s = (0.5 - scr[i]) * 2, a = arcs[i] - 0.5; col[i] = 0.74 + (G0[i] - 0.5) * 0.32 - sc[i] * 0.1 + a * 0.85 + (gr[i] - 0.5) * 0.12 + s * 0.35; ro[i] = 0.36 + (G0[i] - 0.5) * 0.5 + sc[i] * 0.16 + a * 0.8 + (gr[i] - 0.5) * 0.16 - s * 0.1; h[i] = dn[i] * 3.2 + a * 0.32 - s * 0.24 + gr[i] * 0.09 - sc[i] * 0.06; }
    gray('plateC', N, col, 0.28, 0.98, 0.84, [0.985, 1, 1.02]); gray('plateR', N, ro, 0.14, 0.95, 0.8); normal('plateN', N, h, 3.1);
  }
  { // brushed steel: long fine lines
    const N = 512, r = rng(5), f = strokes(N, w => { for (let k = 0; k < 2600; k++) { const x = r() * N, y = r() * N, l = 60 + r() * 420, v = r() < 0.5 ? 255 : 0, o = 0.04 + r() * 0.12, lw = 0.5 + r() * 0.9; w(g => { g.fillStyle = `rgba(${v},${v},${v},${o})`; g.fillRect(x, y, l, lw); }); } for (let k = 0; k < 16; k++) { const x = r() * N, y = r() * N, a = r() * 6.28, l = 20 + r() * 120; w(g => { g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }); } });
    gray('brushC', N, f, 0.55, 1.05, 0.82, [0.99, 1, 1.01]); gray('brushR', N, f, 0.12, 0.62, 0.8); normal('brushN', N, f, 1.1);
  }
  { // tread plate, polished on top by wheels
    const N = 512, dirt = fbm(4, 4, 6, 9, 0.6), gr = fbm(128, 128, 2, 19), lz = (u, v) => { let m = 0; for (const [cx, cy, a] of [[0.25, 0.25, 0.785], [0.75, 0.75, 0.785], [0.75, 0.25, -0.785], [0.25, 0.75, -0.785]]) { const x = u - cx, y = v - cy, p = x * Math.cos(a) + y * Math.sin(a), q = -x * Math.sin(a) + y * Math.cos(a), d = 1 - Math.hypot(p / 0.2, q / 0.055); m = Math.max(m, ss(0, 0.42, d)); } return m; };
    const L = field(N, (u, v) => lz((u * 4) % 1, (v * 4) % 1)), D = field(N, dirt), g = field(N, gr), h = L.map((v, i) => v * 1.2 + g[i] * 0.1), c = L.map((v, i) => 0.46 + v * 0.4 + (D[i] - 0.5) * 0.36 + (g[i] - 0.5) * 0.12), ro = L.map((v, i) => 0.6 - v * 0.36 + (D[i] - 0.5) * 0.36);
    gray('treadC', N, c, 0.2, 1, 0.84, [0.985, 1, 1.02]); gray('treadR', N, ro, 0.14, 0.95, 0.8); normal('treadN', N, h, 3.4);
  }
  // stamped lettering: distance to the edge becomes depth, depth becomes a normal map, alpha is the letter
  const INF = 1e20;
  function edt1(f, n) { const d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1); let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF; for (let q = 1; q < n; q++) { let s; do { const r = v[k]; s = (f[q] - f[r] + q * q - r * r) / (q - r) / 2; } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = INF; } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; d[q] = f[v[k]] + (q - v[k]) ** 2; } return d; }
  function stamp(name, w, h, draw, cap = 5) {
    const S = 2, W = w * S, H = h * S, c = canvas(W, H), g = c.getContext('2d', {willReadFrequently: true}); g.scale(S, S); g.fillStyle = '#fff'; draw(g, w, h);
    const a = g.getImageData(0, 0, W, H).data, f = new Float64Array(W * H); for (let i = 0; i < f.length; i++) f[i] = a[i * 4 + 3] < 128 ? 0 : INF;
    for (let x = 0; x < W; x++) { const col = new Float64Array(H); for (let y = 0; y < H; y++) col[y] = f[y * W + x]; const r = edt1(col, H); for (let y = 0; y < H; y++) f[y * W + x] = r[y]; } for (let y = 0; y < H; y++) f.set(edt1(f.slice(y * W, y * W + W), W), y * W);
    const z = f.map(v => -Math.min(cap * S, Math.sqrt(v)));
    save(name, w, h, d => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let nx = 0, ny = 0, al = 0; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const X = x * S + i, Y = y * S + j; nx += z[Y * W + Math.max(0, X - 1)] - z[Y * W + Math.min(W - 1, X + 1)]; ny += z[Math.min(H - 1, Y + 1) * W + X] - z[Math.max(0, Y - 1) * W + X]; al += a[(Y * W + X) * 4 + 3]; } nx /= 7; ny /= 7; const l = Math.hypot(nx, ny, 1), i = (y * w + x) * 4; d[i] = 128 + 127 * nx / l; d[i + 1] = 128 + 127 * ny / l; d[i + 2] = 128 + 127 / l; d[i + 3] = al / (S * S); } }, 0.88);
  }
  const put = (g, s, x, y, height, o = {}) => { const L = line(s, {height, align: 0, ...o}); for (const p of L.polys) { g.beginPath(); p.forEach(([a, b], i) => i ? g.lineTo(x + a, y - b) : g.moveTo(x + a, y - b)); g.fill(); } return L.w; };
  const txt = (g, s, x, y, size, w = 620, al = 'left') => { g.font = `${w} ${size}px InterV`; g.textAlign = al; g.fillText(s, x, y); };
  const parts = [['BASE PLATES', ['The floor that holds', 'everything else.']], ['SIDE FRAMES', ['Triangle windows. Less metal,', 'same strength.']], ['WHEELS', ['Flip it over and', 'it still drives.']], ['A FRAME', ['Two tall arms that', 'hold the weapon.']], ['THE WEAPON', ['One heavy spinning bar.', 'This is what hits.']], ['CHAIN DRIVE', ['It carries the power', 'to the weapon.']], ['WAFFLE DECK', ['Pockets cut out to', 'save weight.']], ['WEDGES', ['They slide under the', 'other robot.']]];
  parts.forEach(([n, l], i) => stamp('tag' + (i + 1), 1024, 560, g => { put(g, `${i + 1} OF 8`, 74, 116, 46); g.fillRect(74, 142, 876, 5); put(g, n, 74, 306, 128, {width: 876, gap: 0.9}); l.forEach((s, j) => txt(g, s, 74, 398 + j * 74, 57)); }));
  stamp('sub', 1400, 90, (g, w) => { const L = line('BUILT TO FIGHT FOR ITS LIFE.', {height: 60, width: 1360, gap: 1.3}); put(g, 'BUILT TO FIGHT FOR ITS LIFE.', (w - L.w) / 2, 74, 60, {width: 1360, gap: 1.3}); });
  const mid = (g, s, w, y, h, o = {}) => { const L = line(s, {height: h, ...o}); put(g, s, (w - L.w) / 2, y, h, o); };
  stamp('cap1', 1400, 150, (g, w) => mid(g, 'FIVE GO IN. ONE DRIVES OUT.', w, 112, 74, {width: 1340}));
  stamp('cap2', 900, 150, (g, w) => mid(g, 'ONE AGAINST ONE.', w, 112, 74, {width: 850}));
  stamp('team', 1024, 420, g => { put(g, 'THE TEAM', 60, 210, 140, {width: 900}); txt(g, 'The people behind the robot.', 62, 312, 58); });
  stamp('name', 700, 230, (g, w) => { mid(g, 'NAME HERE', w, 104, 76, {width: 620}); txt(g, 'Portrait to come', w / 2, 188, 54, 620, 'center'); });
  stamp('by', 600, 100, (g, w) => txt(g, 'Website by', w / 2, 70, 66, 640, 'center'));
  return out;
};
