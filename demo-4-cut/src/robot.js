// Shreddiator, rebuilt in code from the team's CAD views and photos (no CAD file was needed).
// x = width, y = up, z = front. Units are roughly metres; proportions are read off the pictures, not measured.
import * as THREE from 'three';

const HUB = {y: 0.172, z: 0.222}, TIP = {y: 0.405, z: 0.118}, T = 0.008, H = 0.106, IN = 0.066, OUT = 0.312, BACK = -0.29, FRONT = 0.29;
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(4711);

/* worn aluminium: fine machining lines, scratches and smudges, drawn once on a canvas */
function wear(size, base, lines, scratches) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  g.fillStyle = `rgb(${base},${base},${base})`; g.fillRect(0, 0, size, size);
  for (let i = 0; i < 26; i++) { const x = rnd() * size, y = rnd() * size, r = size * (0.08 + rnd() * 0.22), q = g.createRadialGradient(x, y, 0, x, y, r), v = rnd() < 0.5 ? 255 : 0; q.addColorStop(0, `rgba(${v},${v},${v},.16)`); q.addColorStop(1, `rgba(${v},${v},${v},0)`); for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) { g.setTransform(1, 0, 0, 1, ox, oy); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); } } g.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < lines; i++) { const v = rnd() < 0.5 ? 255 : 0; g.fillStyle = `rgba(${v},${v},${v},${0.03 + rnd() * 0.05})`; g.fillRect(0, rnd() * size, size, 1); }
  for (let i = 0; i < scratches; i++) { const x = rnd() * size, y = rnd() * size, a = rnd() * 6.28, l = size * (0.02 + rnd() * rnd() * 0.3); g.strokeStyle = `rgba(255,255,255,${0.12 + rnd() * 0.35})`; g.lineWidth = 0.5 + rnd() * 1.1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + rnd() * 8, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3.4, 3.4); t.anisotropy = 4; return t;
}

const poly = pts => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; };
// a hole with rounded corners through any polygon
function hole(pts, r) {
  const p = new THREE.Path(), n = pts.length;
  pts.forEach((b, i) => {
    const a = pts[(i + n - 1) % n], c = pts[(i + 1) % n], la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]), q = Math.min(r, la * 0.4, lc * 0.4);
    const s = [b[0] + (a[0] - b[0]) / la * q, b[1] + (a[1] - b[1]) / la * q], e = [b[0] + (c[0] - b[0]) / lc * q, b[1] + (c[1] - b[1]) / lc * q];
    i ? p.lineTo(...s) : p.moveTo(...s); p.quadraticCurveTo(b[0], b[1], e[0], e[1]);
  }); p.closePath(); return p;
}
const ring = (x, y, r) => { const p = new THREE.Path(); p.absarc(x, y, r, 0, Math.PI * 2, true); return p; };
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const inset = (pts, d) => { const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length; return pts.map(([x, y]) => { const l = Math.hypot(x - cx, y - cy); return [cx + (x - cx) * (1 - d / l), cy + (y - cy) * (1 - d / l)]; }); };
const plate = (shape, t, bevel = 0.0011) => { const g = new THREE.ExtrudeGeometry(shape, {depth: t - 2 * bevel, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 1, curveSegments: 14}); g.translate(0, 0, -t / 2 + bevel); return g; };
// stand a (z, y) drawing up as a side plate, or lay an (x, z) drawing flat
const side = g => { g.rotateY(-Math.PI / 2); return g; };          // drawing x becomes z
const flat = g => { g.rotateX(Math.PI / 2); return g; };            // drawing y becomes z
// the outline of two circles joined by straight sides: the shape of the uprights
function tear(a, ra, b, rb) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), th = Math.atan2(b[1] - a[1], b[0] - a[0]), k = Math.acos((ra - rb) / d), s = new THREE.Shape();
  s.absarc(a[0], a[1], ra, th + k, th - k + Math.PI * 2, false); s.absarc(b[0], b[1], rb, th - k, th + k, false); s.closePath(); return s;
}

export function buildRobot({env, phone, tex}) {
  const rough = wear(phone ? 256 : 512, 118, 420, 90), rough2 = wear(256, 96, 260, 60);
  const metal = (color, r, o = {}) => new THREE.MeshStandardMaterial({color, metalness: 1, roughness: r, roughnessMap: rough, bumpMap: rough, bumpScale: 0.35, envMap: env, ...o});
  const M = {
    alu: metal(0xb4b6b9, 0.86), deck: metal(0x8f9296, 0.92), floor: metal(0xdcdcdc, 0.7), tab: metal(0xdadbdc, 0.74), up: metal(0xc4c6c8, 0.76), dark: metal(0x46484c, 0.95),
    tool: metal(0xa9a7a6, 0.5, {roughnessMap: rough2, bumpMap: rough2}), chain: metal(0x4b4a49, 0.7), bolt: metal(0x55585c, 0.6), black: new THREE.MeshStandardMaterial({color: 0x070707, roughness: 0.95}),
    disc: new THREE.MeshStandardMaterial({color: 0xc9cacb, metalness: 1, roughness: 0.42, envMap: env}),
    rubber: new THREE.MeshStandardMaterial({color: 0x0d0d0e, roughness: 0.82, envMap: env}), red: new THREE.MeshStandardMaterial({color: 0x2a2c2f, roughness: 0.42, metalness: 0.35, envMap: env}), wedge: metal(0x6a6a6b, 0.85),
  };
  const root = new THREE.Group(), parts = []; let K = 1, SD = 0; const tag = m => { m.userData.k = K; m.userData.s = SD; return m; };
  const add = (geo, mat, dir = [0, 0, 0], parent = root, pos) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; if (pos) m.position.set(...pos); parent.add(m); if (parent === root) tag(m); if (dir.some(Boolean)) parts.push({m, p: m.position.clone(), d: new THREE.Vector3(...dir)}); return m; };
  const many = (geo, mat, list, dir, parent) => { const m = new THREE.InstancedMesh(geo, mat, list.length), q = new THREE.Object3D(); list.forEach(([x, y, z, rx = 0, ry = 0, rz = 0], i) => { q.position.set(x, y, z); q.rotation.set(rx, ry, rz); q.updateMatrix(); m.setMatrixAt(i, q.matrix); }); m.castShadow = m.receiveShadow = true; (parent || root).add(m); if (!parent) tag(m); if (dir) parts.push({m, p: m.position.clone(), d: new THREE.Vector3(...dir)}); return m; };

  /* the two halves of the body */
  const WR = 0.064, WY = 0.053, WF = 0.178, WB = -0.262, wx0 = 0.196, wx1 = 0.262;
  for (const s of [-1, 1]) {
    SD = s; K = 7;
    const X = v => s * v, box = (a, b) => [Math.min(X(a), X(b)), Math.max(X(a), X(b))];
    // deck: ribs on top, bright pocket floors below, with the front wheel coming through
    const [x0, x1] = box(IN + 0.004, OUT - 0.004), ribs = poly(rect(x0, -0.2, x1, FRONT)), low = poly(rect(x0, -0.2, x1, FRONT)), wh = box(wx0 - 0.01, wx1 + 0.01), win = rect(wh[0], WF - 0.075, wh[1], WF + 0.075);
    ribs.holes.push(hole(win, 0.004)); low.holes.push(hole(win, 0.004));
    const cols = [[0.078, 0.112], [0.12, 0.154], [0.162, 0.186]], cols2 = [[0.196, 0.226], [0.234, 0.264], [0.272, 0.3]], step = 0.0465;
    for (let r = 0; r < 10; r++) { const z = -0.189 + r * step; if (r === 5) continue; for (const c of cols) { const [a, b] = box(...c); ribs.holes.push(hole(rect(a, z, b, z + step - 0.009), 0.004)); } }
    for (let r = 0; r < 6; r++) { const z = -0.189 + r * step; if (r === 3) continue; for (const c of cols2) { const [a, b] = box(...c); if (z + step < WF - 0.08) ribs.holes.push(hole(rect(a, z, b, z + step - 0.009), 0.004)); } }
    add(flat(plate(ribs, 0.0062, 0.0009)), M.deck, [s * 0.03, 0.2, 0], root, [0, H - 0.003, 0]); add(flat(plate(low, 0.003, 0.0004)), M.floor, [s * 0.03, 0.2, 0], root, [0, H - 0.0076, 0]);
    K = 1; add(flat(plate(poly(rect(x0, -0.2, x1, FRONT)), 0.006)), M.alu, [s * 0.03, -0.14, 0], root, [0, 0.003, 0]);
    // outer truss, with round ears for the back axle
    const o = new THREE.Shape(); o.moveTo(FRONT, 0); o.lineTo(FRONT, H); o.lineTo(-0.225, H); o.absarc(WB, WY, 0.047, Math.PI * 0.42, Math.PI * 1.58, false); o.lineTo(-0.225, 0); o.closePath();
    const zs = [-0.205, -0.155, -0.105, -0.055, -0.005, 0.045, 0.095];
    zs.forEach((z, i) => { const a = 0.014, b = H - 0.014, w = 0.05; o.holes.push(hole(inset(i % 2 ? [[z, a], [z + w, a], [z, b]] : [[z + w, a], [z + w, b], [z, b]], 0.006), 0.004), hole(inset(i % 2 ? [[z + w, a], [z + w, b], [z, b]] : [[z, a], [z + w, a], [z, b]], 0.006), 0.004)); });
    o.holes.push(hole(inset([[0.225, 0.014], [0.275, 0.014], [0.275, H - 0.014]], 0.004), 0.004), hole(inset([[0.225, 0.02], [0.27, H - 0.014], [0.225, H - 0.014]], 0.005), 0.004));
    K = 2; add(side(plate(o, 0.009)), M.alu, [s * 0.17, 0, 0], root, [X(OUT - 0.0045), 0, 0]);
    // the dark inside, so the trusses have depth
    K = 1; add(new THREE.BoxGeometry(0.1, H - 0.05, 0.27), M.dark, [0, 0, 0], root, [X(0.13), H / 2, 0.02]); add(new THREE.BoxGeometry(0.05, 0.05, 0.2), M.dark, [0, 0, 0], root, [X(0.235), 0.05, -0.04]);
    // back wall of the body, inner wall, front plate
    add(new THREE.BoxGeometry(0.13, H - 0.012, 0.007), M.alu, [0, 0, -0.1], root, [X(0.135), H / 2, -0.2]);
    const iw = poly(rect(-0.2, 0, FRONT, H)); add(side(plate(iw, 0.007)), M.dark, [s * 0.02, 0, 0], root, [X(IN + 0.0035), 0, 0]);
    const fp = poly(rect(...[x0, 0].map((v, i) => i ? 0 : x0), x1, H)); if (s > 0) fp.holes.push(ring(0.262, 0.058, 0.015)); add(plate(fp, 0.009), M.alu, [s * 0.03, 0, 0.16], root, [0, 0, FRONT - 0.0045]);
    if (tex) for (const [t, x, y, w, h] of s < 0 ? [[tex.htu, -0.108, 0.069, 0.07, 0.052], [tex.ebtikar, -0.225, 0.054, 0.12, 0.066]] : [[tex.htu, 0.112, 0.064, 0.07, 0.052]]) { const m = add(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({map: t, roughness: 0.75, envMap: env, envMapIntensity: 0.5, color: 0xb9b5b0}), [s * 0.03, 0, 0.16], root, [x, y, FRONT + 0.0004]); m.castShadow = false; }
    // finger joints: the bright tongues that lock the plates together
    const tabs = []; for (const z of [-0.15, -0.02, 0.11, 0.24]) tabs.push([X(OUT - 0.0042), H - 0.0025, z]); const tabs2 = []; for (const x of [0.1, 0.19, 0.28]) tabs2.push([X(x), H - 0.0025, FRONT - 0.0042], [X(x), 0.0025, FRONT - 0.0042]);
    K = 7; many(new THREE.BoxGeometry(0.0096, 0.0064, 0.042), M.tab, tabs, [s * 0.17, 0, 0]); K = 1; many(new THREE.BoxGeometry(0.036, 0.0064, 0.0096), M.tab, tabs2, [s * 0.03, 0, 0.16]);
    many(new THREE.BoxGeometry(0.0096, 0.03, 0.0096), M.tab, [[X(OUT - 0.0042), 0.02, FRONT - 0.0042], [X(OUT - 0.0042), 0.085, FRONT - 0.0042]], [s * 0.1, 0, 0.16]);
    const b1 = [], b2 = [], b3 = []; for (const x of [0.082, 0.15, 0.2, 0.3]) for (const y of [0.014, 0.092]) b1.push([X(x), y, FRONT + 0.0006, Math.PI / 2]);
    for (const z of [0.275, 0.212, 0.085, -0.03, -0.12, -0.21]) for (const y of [0.0075, H - 0.0075]) b2.push([X(OUT + 0.0006), y, z, 0, 0, Math.PI / 2]); for (const z of [-0.17, 0.045, 0.27]) b3.push([X(0.157), H + 0.0006, z], [X(0.302), H + 0.0006, z]);
    const bolt = new THREE.CylinderGeometry(0.0042, 0.0042, 0.003, 10); many(bolt, M.bolt, b1, [s * 0.03, 0, 0.16]); K = 2; many(bolt, M.bolt, b2, [s * 0.17, 0, 0]); K = 7; many(bolt, M.bolt, b3, [s * 0.03, 0.2, 0]);
    // wheels: taller than the body, so it drives either way up
    K = 3; for (const z of [WF, WB]) {
      const w = new THREE.Group(); w.position.set(X((wx0 + wx1) / 2 + (z < 0 ? 0.004 : 0)), WY, z); root.add(w); tag(w); parts.push({m: w, p: w.position.clone(), d: new THREE.Vector3(s * 0.1, 0, z > 0 ? 0.05 : -0.16)});
      const tyre = new THREE.LatheGeometry([[0.036, -0.022], [0.059, -0.024], [WR, -0.019], [WR, 0.019], [0.059, 0.024], [0.036, 0.022]].map(p => new THREE.Vector2(...p)), phone ? 36 : 56); tyre.rotateZ(Math.PI / 2); add(tyre, M.rubber, undefined, w);
      const hub = new THREE.CylinderGeometry(0.037, 0.037, 0.036, 32); hub.rotateZ(Math.PI / 2); add(hub, M.alu, undefined, w); const cap = new THREE.CylinderGeometry(0.014, 0.014, 0.048, 20); cap.rotateZ(Math.PI / 2); add(cap, M.dark, undefined, w); w.name = 'wheel';
      const br = new THREE.TorusGeometry(0.0135, 0.0035, 8, 26); br.rotateY(Math.PI / 2); add(br, M.red, [s * 0.17, 0, 0], root, [X(OUT + 0.001), WY, z]); const bc = new THREE.CylinderGeometry(0.0095, 0.0095, 0.008, 18); bc.rotateZ(Math.PI / 2); add(bc, M.tool, [s * 0.17, 0, 0], root, [X(OUT), WY, z]);
    }

    /* spine: the long truss that carries the weapon load to the back */
    K = 4; const sp = new THREE.Shape(), hx = HUB.z, hy = HUB.y, R = 0.07; sp.moveTo(FRONT - 0.004, 0.02); sp.lineTo(FRONT - 0.004, hy); sp.absarc(hx, hy, R - 0.002, 0, Math.PI * 0.62, false); sp.lineTo(-0.165, H + 0.012); sp.lineTo(-0.165, 0.02); sp.closePath();
    const top = z => H + 0.012 + (z + 0.165) / (hx - 0.03 + 0.165) * (hy + R - 0.012 - H - 0.012);
    for (let i = 0; i < 9; i++) { const z = -0.12 + i * 0.031, a = H + 0.006, w = 0.031, t0 = top(z) - 0.008, t1 = top(z + w) - 0.008; if (z + w > hx - R - 0.002) break; if (t1 - a < 0.014) continue;
      const mid = (a + (t0 + t1) / 2) / 2, tall = t1 - a > 0.055, tri = (q0, q1, u0, u1) => { sp.holes.push(hole(inset(i % 2 ? [[z, q0], [z + w, q0], [z, u0]] : [[z + w, q0], [z + w, u1], [z, q0]], 0.0042), 0.0028)); sp.holes.push(hole(inset(i % 2 ? [[z + w, q1], [z + w, u1], [z, u0]] : [[z, q1], [z + w, u1], [z, u0]], 0.0042), 0.0028)); };
      if (tall) { tri(a, a, mid - 0.002, mid - 0.002); tri(mid + 0.002, mid + 0.002, t0, t1); } else tri(a, a, t0, t1); }
    add(side(plate(sp, 0.007)), M.alu, [s * 0.05, 0.1, -0.02], root, [X(0.057), 0, 0]);

    /* upright: a teardrop plate leaning back, cut like bone */
    const A = [hx, hy], B = [TIP.z, TIP.y], u = tear(A, 0.078, B, 0.0185), L = Math.hypot(B[0] - A[0], B[1] - A[1]), ax = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], nx = [-ax[1], ax[0]];
    const at = (l, w) => [A[0] + ax[0] * l + nx[0] * w, A[1] + ax[1] * l + nx[1] * w], half = l => 0.078 + (0.0185 - 0.078) * (l / L);
    let l = 0.088, row = 0; while (l < L - 0.02) {
      const h = Math.min(0.026, half(l) * 0.52), e = half(l + h / 2) - 0.0085, e2 = half(l + h) - 0.0085;
      if (e > 0.022) { const n = e > 0.04 ? 4 : 3; for (let i = 0; i < n; i++) { const w0 = -1 + 2 * i / n, w1 = -1 + 2 * (i + 1) / n, up = (i + row) % 2; u.holes.push(hole(inset(up ? [at(l, w0 * e), at(l, w1 * e), at(l + h, (w0 + w1) / 2 * e2)] : [at(l + h, w0 * e2), at(l + h, w1 * e2), at(l, (w0 + w1) / 2 * e)].reverse(), 0.0022), 0.004)); } for (const w of [-1, 1]) if (n === 4) u.holes.push(ring(...at(l + h * 0.5, w * (e - 0.002) * 0.97), 0.0024)); }
      else for (const w of e > 0.012 ? [-0.55, 0.55] : [0]) u.holes.push(ring(...at(l + h * 0.4, w * e), Math.min(0.0055, e * 0.42)));
      l += h + 0.0045; row++;
    }
    add(side(plate(u, 0.012, 0.0016)), M.up, [s * 0.13, 0.05, 0.05], root, [X(0.078), 0, 0]);
    const disc = new THREE.CylinderGeometry(0.066, 0.0668, 0.003, 60); disc.rotateZ(Math.PI / 2); add(disc, M.disc, [s * 0.13, 0.05, 0.05], root, [X(0.0852), hy, hx]);
    many(new THREE.CylinderGeometry(0.0046, 0.0046, 0.005, 6), M.bolt, [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * 6.283 + 0.4; return [X(0.0872), hy + Math.sin(a) * 0.052, hx + Math.cos(a) * 0.052, 0, 0, Math.PI / 2]; }).concat([[X(0.0855), TIP.y, TIP.z, 0, 0, Math.PI / 2]]), [s * 0.13, 0.05, 0.05]);
    const bea = new THREE.CylinderGeometry(0.0185, 0.0185, 0.012, 30); bea.rotateZ(Math.PI / 2); add(bea, M.tool, [0, 0.12, 0], root, [X(0.063), TIP.y, TIP.z]); const seal = new THREE.TorusGeometry(0.0125, 0.003, 8, 26); seal.rotateY(Math.PI / 2); add(seal, M.red, [0, 0.12, 0], root, [X(0.0565), TIP.y, TIP.z]);

    /* season two wedges */
    K = 8; for (const x of [0.128, 0.25]) {
      const g = new THREE.Group(); g.name = 'wedge'; g.position.set(X(x), 0.062, FRONT + 0.006); root.add(g); tag(g);
      const w = poly([[-0.047, 0], [0.047, 0], [0.047, 0.155], [-0.047, 0.155]]); for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const [a, b] = sx > 0 ? [0.006, 0.039] : [-0.039, -0.006]; w.holes.push(hole(rect(a, 0.02 + i * 0.041, b, 0.02 + i * 0.041 + 0.032), 0.004)); }
      const t1 = add(plate(w, 0.004, 0.0008), M.wedge, undefined, g), t2 = add(new THREE.BoxGeometry(0.092, 0.012, 0.007), M.wedge, undefined, g); const a = Math.PI / 2 + 0.38; t1.rotation.x = a; t2.rotation.x = a; t2.position.set(0, -0.0036, -0.0014); t2.position.addScaledVector(new THREE.Vector3(0, Math.cos(a), Math.sin(a)), 0.15);
      const br = new THREE.BoxGeometry(0.1, 0.02, 0.012); add(br, M.alu, undefined, g, [0, 0, 0]); const pin = new THREE.CylinderGeometry(0.006, 0.006, 0.108, 14); pin.rotateZ(Math.PI / 2); add(pin, M.tool, undefined, g, [0, 0.002, 0.007]);
    }
  }
  SD = 0; K = 4; const bar = new THREE.CylinderGeometry(0.0085, 0.0085, 0.15, 24); bar.rotateZ(Math.PI / 2); add(bar, M.tool, [0, 0.12, 0], root, [0, TIP.y, TIP.z]);
  K = 1; add(new THREE.BoxGeometry(0.1, 0.03, 0.05), M.red, [0, 0.05, -0.1], root, [0, 0.05, -0.12]); const kn = new THREE.CylinderGeometry(0.012, 0.014, 0.03, 20); add(kn, M.red, [0, 0.12, -0.1], root, [0, 0.082, -0.12]);
  K = 6; const mot = new THREE.CylinderGeometry(0.036, 0.036, 0.07, 40); mot.rotateZ(Math.PI / 2); add(mot, M.dark, [0, 0, -0.12], root, [-0.008, 0.07, 0.01]);

  /* the weapon: one block of H13 steel, wide tooth on one end, counterweight on the other */
  const spin = new THREE.Group(); spin.position.set(0, HUB.y, HUB.z); root.add(spin); K = 5; tag(spin); parts.push({m: spin, p: spin.position.clone(), d: new THREE.Vector3(0, 0.02, 0.3)});
  const blade = () => { const s = new THREE.Shape(); s.moveTo(-0.064, 0.139); s.quadraticCurveTo(0, 0.17, 0.064, 0.139); s.lineTo(0.036, 0.07); s.quadraticCurveTo(0.034, 0.056, 0.046, 0.041); s.absarc(0, 0, 0.0617, 0.727, -0.727, true); s.quadraticCurveTo(0.033, -0.056, 0.034, -0.07); s.lineTo(0.047, -0.142); s.quadraticCurveTo(0, -0.156, -0.047, -0.142); s.lineTo(-0.034, -0.07); s.quadraticCurveTo(-0.033, -0.056, -0.046, -0.041); s.absarc(0, 0, 0.0617, Math.PI + 0.727, Math.PI - 0.727, true); s.quadraticCurveTo(-0.034, 0.056, -0.036, 0.07); s.closePath(); s.holes.push(ring(0, 0, 0.018)); return s; };
  const skin = () => { const s = blade(); s.holes.push(hole([[-0.0445, 0.129], [0.0445, 0.129], [0.024, 0.076], [-0.024, 0.076]], 0.006), hole([[0.034, -0.132], [-0.034, -0.132], [-0.023, -0.076], [0.023, -0.076]], 0.006)); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + 0.52; s.holes.push(ring(Math.cos(a) * 0.036, Math.sin(a) * 0.036, 0.0052)); } return s; };
  const wCore = side(plate(blade(), 0.03, 0.0012)), wSkin = side(plate(skin(), 0.011, 0.0018)), w1 = wSkin.clone().translate(-0.0185, 0, 0), w2 = wSkin.clone().translate(0.0185, 0, 0);
  const blades = []; const weapon = mat => { const g = new THREE.Group(); for (const q of [wCore, w1, w2]) { const m = new THREE.Mesh(q, mat); m.castShadow = m.receiveShadow = mat === M.tool; g.add(m); } return g; };
  const main = weapon(M.tool); spin.add(main);
  // fast steel smears: faint copies trail behind the tooth
  for (let i = 0; i < 6; i++) { const m = new THREE.MeshBasicMaterial({color: new THREE.Color(1, 0.055 - i * 0.008, 0.012 - i * 0.001).multiplyScalar(1.15 - i * 0.08), transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending}); const g = weapon(m); g.visible = false; spin.add(g); blades.push({g, m}); }
  const axle = new THREE.CylinderGeometry(0.0175, 0.0175, 0.13, 28); axle.rotateZ(Math.PI / 2); add(axle, M.tool, undefined, spin);
  const drum = new THREE.CylinderGeometry(0.056, 0.056, 0.012, 48); drum.rotateZ(Math.PI / 2); add(drum, M.dark, undefined, spin, [0.034, 0, 0]); add(drum.clone(), M.dark, undefined, spin, [-0.034, 0, 0]);
  // roller chain round the weapon sprocket and back to the motor
  const links = [], C1 = [HUB.z, HUB.y, 0.062], C2 = [0.01, 0.07, 0.024], th = Math.atan2(C2[1] - C1[1], C2[0] - C1[0]), dd = Math.hypot(C2[0] - C1[0], C2[1] - C1[1]), kk = Math.acos((C1[2] - C2[2]) / dd), pathPts = [];
  for (let i = 0; i <= 60; i++) { const a = th + kk + (Math.PI * 2 - 2 * kk) * i / 60; pathPts.push([C1[0] + Math.cos(a) * C1[2], C1[1] + Math.sin(a) * C1[2]]); } for (let i = 0; i <= 14; i++) { const a = th - kk + 2 * kk * i / 14; pathPts.push([C2[0] + Math.cos(a) * C2[2], C2[1] + Math.sin(a) * C2[2]]); } pathPts.push(pathPts[0]);
  const cum = [0]; for (let i = 1; i < pathPts.length; i++) cum.push(cum[i - 1] + Math.hypot(pathPts[i][0] - pathPts[i - 1][0], pathPts[i][1] - pathPts[i - 1][1])); const total = cum[cum.length - 1], nL = Math.round(total / 0.0098 / 2) * 2, pit = total / nL;
  const chain = [0, 1].map(k => { const g = new THREE.CapsuleGeometry(0.0036, 0.0062, 3, 8); g.scale(k ? 2.5 : 1.7, 1, 1); g.scale(1, 1, 1); const m = new THREE.InstancedMesh(g, M.chain, nL / 2); m.castShadow = true; m.frustumCulled = false; root.add(m); K = 6; tag(m); parts.push({m, p: m.position.clone(), d: new THREE.Vector3(0.04, 0.02, 0.24)}); return m; });
  const q = new THREE.Object3D(); let chainAt = NaN;
  function setChain(a) {
    const off = ((a * C1[2] / pit) % 2 + 2) % 2; if (Math.abs(off - chainAt) < 1e-3) return; chainAt = off; let j = 1;
    for (let i = 0; i < nL; i++) { const s = ((i + off) * pit) % total; if (s < cum[j - 1]) j = 1; while (cum[j] < s) j++; const f = (s - cum[j - 1]) / (cum[j] - cum[j - 1] || 1), A = pathPts[j - 1], B = pathPts[j]; q.position.set(0.036, A[1] + (B[1] - A[1]) * f, A[0] + (B[0] - A[0]) * f); q.rotation.set(Math.PI / 2 - Math.atan2(B[1] - A[1], B[0] - A[0]), 0, 0); q.updateMatrix(); chain[i % 2].setMatrixAt(i >> 1, q.matrix); }
    chain.forEach(c => c.instanceMatrix.needsUpdate = true);
  }
  setChain(0);

  const wedges = root.children.filter(c => c.name === 'wedge'), wheels = root.children.filter(c => c.name === 'wheel'), wz = wedges.map(w => w.position.clone());
  root.position.set(0, -0.19, -0.02);
  return {
    root, M, spin,
    set({angle, speed, explode, wedge, drive}) {
      spin.rotation.x = angle; setChain(-angle);
      const sm = Math.min(1, speed * 1.5); blades.forEach(({g, m}, i) => { g.visible = sm > 0.12; m.opacity = sm * 0.3 * (1 - i / 6.5); g.rotation.x = -(i + 1) * 0.13 * speed; });
      for (const {m, p, d} of parts) m.position.copy(p).addScaledVector(d, explode);
      wedges.forEach((w, i) => { w.visible = wedge > 0.01; w.position.set(wz[i].x, wz[i].y + (1 - wedge) * 0.05, wz[i].z + (1 - wedge) * 0.3); w.rotation.x = (1 - wedge) * -0.7; });
      wheels.forEach(w => w.rotation.x = drive);
    },
  };
}
