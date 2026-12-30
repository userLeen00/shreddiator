// Shreddiator, "Built to fight for its life": one scroll through six places. Each place physically turns into the next.
import * as THREE from 'three';
import {buildRobot} from './robot.js';
import {build, BZ, BY, STEP, XH, FY, GZ, AZ, NX, HR, BEAT, side} from './places.js';
import made from './made.json';
import {sound} from './sound.js';
import {bar} from './bars.js';
import {TUNNEL_BARS, PART_BARS} from './facts.js';
import {letters, need} from './reel.js';
import pLeft from './tex/pLeft.webp'; import pRight from './tex/pRight.webp'; 
import {clamp, mix, ease, sm, span, track, Sparks, shredder} from './kit.js';
import plateC from './tex/plateC.webp'; import plateR from './tex/plateR.webp'; import plateN from './tex/plateN.webp'; import brushC from './tex/brushC.webp'; import brushR from './tex/brushR.webp'; import brushN from './tex/brushN.webp'; import treadC from './tex/treadC.webp'; import treadR from './tex/treadR.webp'; import treadN from './tex/treadN.webp';
import tag1 from './tex/tag1.webp'; import tag2 from './tex/tag2.webp'; import tag3 from './tex/tag3.webp'; import tag4 from './tex/tag4.webp'; import tag5 from './tex/tag5.webp'; import tag6 from './tex/tag6.webp'; import tag7 from './tex/tag7.webp'; import tag8 from './tex/tag8.webp';
import sub from './tex/sub.webp'; import by from './tex/by.webp';
const $ = s => document.querySelector(s), body = document.body, canvas = $('#view'), calm = matchMedia('(prefers-reduced-motion: reduce)'), Q = new URLSearchParams(location.search);
function plain() { body.classList.remove('loading'); body.classList.add('plain'); if (plain.done) return; plain.done = 1; const put = (id, c, cap) => { if (!c.key) return; const f = document.createElement('figure'), m = document.createElement(c.film ? 'video' : 'img'), p = document.createElement('figcaption'); m.className = 'flat'; if (c.film) { m.muted = m.loop = m.playsInline = m.controls = true; need('p-' + c.key).then(u => m.poster = u); need('v-' + c.key).then(u => m.src = u); } else { m.alt = cap; need('p-' + c.key).then(u => m.src = u); } p.textContent = cap; f.append(m, p); $('#' + id).append(f); };
  made.shop.forEach(q => q.slice(0, 2).forEach(c => put('workshop', c, c.cap))); made.story.forEach((c, i) => { put('tunnel', c, TUNNEL_BARS[i][0]); $('#tunnel').append(bar(TUNNEL_BARS[i], 'plain-' + i, '').el); $('#plain-' + i).inert = false; }); made.clips.forEach(c => c.hide || put('arena', c, c.caption || '')); }
const CN = made.clips.length;

// the scroll, in screen heights
const T1 = [0.55, 1.5], B0 = 2.15, BS = 0.72, B1 = B0 + BS * 8, SP = [B1, B1 + 0.5], T2 = [SP[1], SP[1] + 0.95], TU = T2[1], TS = 1.2, TN = made.story.length, TB = i => TU + 1.2 + i * TS, CD = [TB(TN - 1) + 0.85, TB(TN - 1) + 1.65], T3 = [CD[1], CD[1] + 0.5], AR = T3[1] + 0.25, AS = 1.15, AH = i => AR + 1.0 + i * AS, T4 = [AH(CN - 1) + 0.6, AH(CN - 1) + 1.6], PN = made.people.length, PT = i => 1.25 + i * 0.62, NL = PT(PN - 1) + 0.55, AF = p => p ? 46 : 34, NA = [T4[1], T4[1] + NL], T5 = [NA[1], NA[1] + 1.05], END = T5[1] + 0.75, IN = 6.4;

function start() {
  if (Q.has('plain') || !document.createElement('canvas').getContext('webgl2')) return plain();
  const phone = Math.min(innerWidth, innerHeight) < 600, tall = () => innerWidth / innerHeight < 0.95, portrait = tall();
  const R = new THREE.WebGLRenderer({canvas, antialias: true, powerPreference: 'high-performance'}); R.autoClear = false; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false; R.toneMapping = THREE.ACESFilmicToneMapping;
  let pr = Math.min(devicePixelRatio || 1, phone ? 1.75 : 1.5); const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.05, 160); S.fog = new THREE.Fog(0x000000, 20, 90);
  const wait = [], T = {}, load = (src, col, rep = 1) => { const t = new THREE.Texture(), im = new Image(); wait.push(new Promise(ok => { im.onload = () => { t.image = im; t.needsUpdate = true; ok(); }; im.onerror = ok; })); im.src = src; if (col) t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
  for (const [k, s] of Object.entries({plateC, brushC, treadC})) T[k] = load(s, 1); for (const [k, s] of Object.entries({plateR, plateN, brushR, brushN, treadR, treadN})) T[k] = load(s, 0); for (const [k, s] of Object.entries({tag1, tag2, tag3, tag4, tag5, tag6, tag7, tag8, sub, by})) T[k] = load(s, 0, 0);
  for (const [k, s] of Object.entries({pLeft, pRight})) T[k] = load(s, 1, 0);
  const W3 = build({S, R, T, phone, portrait, calm, wake: () => wake()}), {all, env, cut, fights, beats, shots, first, club, at} = W3;
  first.win = [0, 1.15]; club.win = [NA[0] + 0.3, NA[0] + 1.1]; W3.cnt.s.win = [CD[0] - 0.12, T3[1]]; shots.forEach((l, k) => l.forEach(q => { q.win = [B0 + BS * (k + 0.1), B0 + BS * (k + 1.1)]; })); beats.forEach((b, i) => b.L.forEach(q => { q.win = [TB(i - 1) - 0.6, TB(i - 1) + 0.5]; q.near = 2.6; })); fights.forEach((F, i) => { F.s.win = [AH(i) - 0.62, AH(i) + 0.62]; F.s.near = i * AS + 1.2; }); const screens = [first, ...shots.flat(), ...beats.flatMap(b => b.L), ...fights.map(F => F.s), club, W3.cnt.s]; wait.push(first.poster(), letters());

  /* lights: always the same set, moved from place to place */
  const key = new THREE.SpotLight(0xffffff, 0, 0, 0.7, 0.6, 2); key.castShadow = true; key.shadow.mapSize.setScalar(phone ? 1024 : 1536); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02; key.shadow.camera.near = 1; key.shadow.camera.far = 60; const fill = new THREE.PointLight(0xffffff, 0, 0, 2), flash = new THREE.PointLight(0xffffff, 0, 0, 2), rim = new THREE.DirectionalLight(0xcfe2ff, 0); S.add(key, key.target, fill, flash, rim, rim.target); for (const l of [key, fill, flash, rim]) l.layers.enable(1);

  /* the robot, split into the eight things that get fitted */
  const RS = 4, bot = buildRobot({env: env.shop, phone, tex: null}), car = new THREE.Group(), P = []; bot.root.scale.setScalar(RS); bot.root.position.multiplyScalar(RS); bot.root.position.y += 0.201 * RS; car.add(bot.root); S.add(car);
  for (let k = 0; k < 8; k++) { const g = new THREE.Group(); bot.root.add(g); P.push(g); } for (const c of [...bot.root.children]) if (c.userData.k) { c.userData.x = c.position.x; P[c.userData.k - 1].add(c); }
  const C0 = [[0, 0.04, 0.04], [0, 0.053, 0], [0, 0.053, -0.04], [0, 0.22, 0.08], [0, 0.172, 0.222], [0, 0.12, 0.1], [0, 0.1, 0.04], [0, 0.04, 0.38]].map(a => new THREE.Vector3(...a)), GAP = [0.02, 0.1, 0.13, 0.05, 0, 0, 0.02, 0], DIR = [[0, 0.22, 0], [0, 0.0, 0], [0, 0, 0], [0, 0.3, 0], [0, 0.1, 0.34], [0, 0.26, 0.1], [0, 0.26, 0], [0, 0.02, 0.3]].map(a => new THREE.Vector3(...a)), LIFT = [0.56, 0.56, 0.56, 0.6, 0.6, 0.62, 0.6, 0.6];
  const mats = Object.values(bot.M); for (const k of ['alu', 'deck', 'up', 'floor', 'tab', 'tool']) bot.M[k].roughness *= 0.85; for (const [k, c, r] of [['tool', 0xe2e4e6, 0.8], ['chain', 0x8d9094, 0.7], ['dark', 0x686c71, 0.85], ['wedge', 0xa6a9ac, 0.8]]) { bot.M[k].color.set(c); bot.M[k].roughness = r; } const robotEnv = (e, k) => { for (const m of mats) { m.envMap = e; m.envMapIntensity = k; } }; bot.root.traverse(o => o.layers.enable(1));
  const shc = document.createElement('canvas'); shc.width = shc.height = 128; { const g = shc.getContext('2d'); g.filter = 'blur(10px)'; g.fillStyle = 'rgba(0,0,0,.85)'; g.fillRect(24, 20, 80, 88); } const blob = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.9), new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(shc), transparent: true, depthWrite: false})); blob.rotation.x = -Math.PI / 2; blob.position.y = 0.02; car.add(blob);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 6), new THREE.MeshStandardMaterial({color: 0x8a8f95, metalness: 1, roughness: 0.4, envMap: env.shop})), hook = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 8, 20, 5), cable.material); const cables = [0, 1].map(() => { const g = new THREE.Group(), a = cable.clone(), b = hook.clone(); g.add(a, b); all.shop.add(g); return {g, a, b}; });

  const sparks = new Sparks(phone ? 420 : 800); S.add(sparks.mesh); sparks.mesh.layers.enable(1);
  const glow = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.12, 'rgba(255,238,205,.9)'); q.addColorStop(0.35, 'rgba(255,140,50,.22)'); q.addColorStop(1, 'rgba(255,60,10,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: t, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true})); s.visible = false; s.renderOrder = 8; S.add(s); return s; }; })(), hot = [glow(), glow(), glow()], burst = glow(); burst.layers.enable(1);
  const strips = shredder(portrait ? 13 : 25); strips.layers.set(1); strips.material.uniforms.steel.value = T.brushC; S.add(strips);
  let page = null; const pages = () => { page?.dispose(); page = new THREE.FramebufferTexture(Math.floor(W * pr), Math.floor(H * pr)); page.minFilter = page.magFilter = THREE.LinearFilter; page.generateMipmaps = false; strips.material.uniforms.page.value = page; const u = W3.last.userData.mir.uniforms; u.page.value = page; u.res.value.set(page.image.width, page.image.height); dirty = true; };

  /* ---------- cameras ---------- */
  let W = 1, H = 1, A = 1, dirty = true, C = {}; const fit = (w, h, f) => { const t = Math.tan(f * Math.PI / 360); return Math.max(h / 2 / t, w / 2 / t / A); };
  const I = W3.l2.polys.find(p => p.letter === 1), IX = (I[0][0] + I[2][0]) / 2, IY = -2.9 + 3.5 * W3.U, RW = Math.max(W3.l1.w, W3.l2.w);
  function plan() {
    W = innerWidth; H = innerHeight; A = cam.aspect = W / H; R.setPixelRatio(pr); R.setSize(W, H, false); const p = portrait;
    C.raw = {f: p ? 46 : 38, z: fit(RW + (p ? 1.7 : 2.4), p ? 10 : 10, p ? 46 : 38)};
    C.shop = p ? {f: 46, d: fit(3.45, 7.2, 46), dx: 0, y: 1.7, ly: 0.72} : {f: 36, d: fit(6.4, 4.35, 36), dx: 1.55, y: 0.95, ly: 0.03};
    const s = shopCam(T2[0]), F = FY, vh = 2 * Math.tan(C.raw.f * Math.PI / 360) * (C.raw.z + 1.5), oa = W3.half.length && all.open.userData.a, turned = p && oa > 1; C.open = turned ? Math.min(vh * A * 0.94, vh * 0.84 / oa) : Math.min(vh * 0.95, vh * A * 0.965 / oa); all.open.scale.setScalar(C.open); all.open.position.y = p ? -0.1 : -0.5;
    // each tunnel picture: square to the camera, large, with room for its steel bar beside it (below it on a phone)
    C.bw = p ? W * 0.9 : clamp(W * 0.29, 330, 470); const tun = beats.slice(1).flatMap((b, i) => { const h = b.h, vh2 = p ? Math.max(h / (TUNNEL_BARS[i][1].length > 3 ? 0.5 : 0.55), b.w / 0.92 / A) : Math.max(h / 0.7, (b.w / A) / 0.9), hw = vh2 * A / 2, pw = b.w / (hw * 2) * W, cx = p ? 0 : ((W - pw - C.bw) / 2 + pw / 2) / W * 2 - 1, cy = p ? (58 + h / vh2 * H / 2) / H : 0.065 + h / vh2 / 2, X = b.x + (b.s < 0 ? -cx : cx) * hw, Y = b.y - (0.5 - cy) * vh2, D = vh2 / 2 / Math.tan(20 * Math.PI / 180), at = (t, o) => [t, X, Y, b.z + D + o, X, Y, b.z - 20, 40]; b.D = D; return [at(TB(i) - 0.3, 0.12), at(TB(i) + 0.32, -0.08)]; });
    const N = W3.cnt, cv = Math.max(N.h / (p ? 0.76 : 0.84), N.w / 0.95 / A), cz = N.z + cv / 2 / Math.tan(20 * Math.PI / 180), cY = N.y - cv * (p ? 0.02 : 0.03), gateAt = t => [t, XH, cY, cz, XH, cY, cz - 20, 40]; C.gz = cz;
    const ring = (th, d) => [XH + Math.sin(th) * d, AZ - Math.cos(th) * d], fight = fights.flatMap((f, i) => { const af = AF(p), v2 = p ? Math.max(f.W / 0.97 / A, (f.h + 1.1) / 0.62) : Math.max(f.h / 0.635, f.w / 0.8 / A), D = Math.min(v2 / 2 / Math.tan(af * Math.PI / 360), HR * 1.75), yc = p ? 3.3 + f.h / 2 - v2 * 0.1 : 1.5 + f.h + 1.12 - v2 / 2, t = AH(i), at = (o, d) => { const [x, z] = ring(f.th, HR - D - d), sx = Math.cos(f.th) * o, sz = Math.sin(f.th) * o; return [x + sx, F + yc, z + sz, XH + Math.sin(f.th) * HR + sx, F + yc, AZ - Math.cos(f.th) * HR + sz, af]; }; return [[t - 0.3, ...at(-0.12, 0.3)], [t + 0.34, ...at(0.12, 0)]]; });
    C.fall = track([[T2[0], ...s], [T2[0] + 0.36, XH, p ? 1.9 : 3.2, BZ + (p ? 2.1 : 1.5), XH, -3, BZ - 0.5, 48], [T2[0] + 0.62, XH, -3.4, BZ + 0.6, XH, -11, BZ - 1.6, 56], [T2[0] + 0.8, XH, FY + 3.0, BZ + 1.4, XH, FY + 0.9, BZ - 5, 58], [TU, XH, FY + 2.0, BZ + 1.6, XH, FY + 1.35, BZ - 12, 58],
      [TU + 0.4, XH, FY + 2.0, -16.5, XH, FY + 2.6, -28, 58], ...tun, gateAt(CD[0] - 0.12), gateAt(T3[0]), [T3[1], XH, FY + 2.1, GZ + 1.4, XH, FY + 2.6, GZ - 20, 58], [AR, XH, FY + 3.6, GZ - 3.6, XH, FY + 3.3, AZ - 6, 54], [AR + 0.3, XH, FY + 3.7, AZ + 13, XH + Math.sin(fights[0].th) * 12, FY + 3.6, AZ - 10, 50], ...fight, [T4[0], ...fight.at(-1).slice(1)]]);
    C.team = {f: 36, d: fit(p ? 4.5 : 10.9, 6.9, 36)}; const cover = Math.min(4.3 / 2, 2.95 / 2 / A) / Math.tan(18 * Math.PI / 180); C.cover = cover;
    C.end = p ? {f: 46, x: XH + 0.2, y: FY + 5.2, z: AZ - 9 + fit(8.9, 14, 46), lx: XH, ly: FY + 4.4, lz: AZ - 9} : {f: 40, x: XH + 0.5, y: FY + 4.0, z: AZ - 9 + fit(18.6, 12.6, 40), lx: XH + 0.1, ly: FY + 3.3, lz: AZ - 9};
    C.rob = p ? AZ - 2.5 : AZ - 4.4; C.stripD = p ? 15 : 11; aim(...C.fall(T4[0])); const d4 = drive(T4[0]); C.k0 = new THREE.Vector3(d4[0], FY, d4[1]).applyMatrix4(cam.matrixWorldInverse); C.k0.z *= Math.tan(AF(p) * Math.PI / 360) / Math.tan(18 * Math.PI / 180); C.ks = 9 / -C.k0.z; C.k0.multiplyScalar(C.ks); pages();
    $('#walk').style.height = `calc(${END * 100}svh + 100svh)`; unit = 0; for (const [id, t] of NAV) $('#' + id).style.top = `calc(${t} * 100svh)`;
  }
  const local = (t, k) => (t - B0) / BS - k;
  function sx(t, a, b) { let x = -STEP; for (let k = 0; k < 8; k++) x += STEP * ease(span(local(t, k), a, b)); return x; }
  function shopCam(t) { const s = C.shop, x = sx(t, -0.04, 0.34) + s.dx, sp = sm(span(t, SP[0], SP[1])); return [x - sp * s.dx * 0.7, s.y - sp * 0.15, BZ + s.d * (1 - sp * 0.12), x - sp * s.dx, s.ly, BZ, s.f]; }
  const NAV = [['start', 0], ['workshop', T1[1] + 0.12], ['tunnel', TU + 0.3], ['arena', CD[0] + 0.02], ['team', NA[0] + 0.004], ['end', END]];
  const tm = [0.02, 0.72, ...made.people.map((_, i) => PT(i) + 0.02), NL - 0.02], STOPS = [0, T1[1] + 0.1, ...Array.from({length: 8}, (_, k) => B0 + BS * (k + 0.92)), TU + 0.3, ...beats.slice(1).map((_, i) => TB(i)), CD[0] + 0.3, ...fights.map((_, i) => AH(i) + 0.08), ...tm.map(k => NA[0] + k - 0.02), END];

  /* ---------- light and reflections of each place ---------- */
  const L = {
    raw: {exp: 0.95, bg: 0x05070a, fog: [40, 160], key: () => [-9, 7.5, 5.2, 1, -1.2, 0, 620, 0xe3edff, 0.85], fill: [9, -5, 5, 26, 0xa9c2e2]},
    shop: {exp: 1.0, bg: 0x14110e, fog: [14, 60], key: x => [x - 1.6, 4.6, BZ + 5.2, x + 0.3, -0.5, BZ, 620, 0xffecd6, 0.5], fill: x => [x + 4.6, 2.6, BZ + 4.5, 85, 0xffe6cc]},
    tunnel: {exp: 1.1, bg: 0x020304, fog: [10, 52], key: (x, z) => [XH + (XH - x) * 0.3, FY + 4.3, z + 3.8, x, FY + 0.6, z - 1, 120, 0xcfe0ff, 0.95], fill: (x, z) => [XH, FY + 2.6, z + 3.4, 26, 0xdbe8ff]},
    arena: {exp: 0.92, bg: 0x23282d, fog: [46, 130], key: (x, z) => [XH + (x - XH) * 0.3, FY + 12, AZ + (z - AZ) * 0.3, XH + (x - XH) * 1.12, FY + 1, AZ + (z - AZ) * 1.12, 1500, 0xf4f8ff, 0.78], fill: (x, z) => [XH + (x - XH) * 0.4, FY + 6, AZ + (z - AZ) * 0.4, 130, 0xdfe9f5]},
    team: {exp: 0.86, bg: 0xaab1b7, fog: [60, 200], key: x => [x - 4 + (calm.matches ? 0 : Math.sin(now * 0.45) * 1.6), 7, 7.5, x + 0.5, -0.4, 0, 330, 0xffffff, 0.75], fill: x => [x + 5, 1, 6, 26, 0xf4f8ff]},
    end: {exp: 1.0, bg: 0x0a0c0f, fog: [18, 70], key: () => [XH - 4.5, FY + 12, C.rob + 4.5, XH, FY + 0.4, C.rob - 1, 1500, 0xeef4ff, 0.62], fill: [XH + 5, FY + 6, C.rob + 5, 190, 0xd3e0ee]},
  };
  function lit(n, x = 0, z = 0, k = 1, expo = null) {
    const c = L[n], a = c.key(x, z), f = typeof c.fill === 'function' ? c.fill(x, z) : c.fill; key.position.set(a[0], a[1], a[2]); key.target.position.set(a[3], a[4], a[5]); key.target.updateMatrixWorld(); key.intensity = a[6] * k; key.color.set(a[7]); key.angle = a[8]; fill.position.set(f[0], f[1], f[2]); fill.intensity = f[3] * k; fill.color.set(f[4]);
    rim.position.set(x - 3, 4, z - 5); rim.target.position.set(x, 0, z); rim.target.updateMatrixWorld(); rim.intensity = (n === 'shop' ? 4.5 : n === 'tunnel' ? 1.5 : 1) * k; R.toneMappingExposure = expo ?? c.exp; R.setClearColor(c.bg); S.fog.color.set(c.bg); S.fog.near = c.fog[0]; S.fog.far = c.fog[1]; robotEnv(env[n], n === 'shop' ? 3 : n === 'tunnel' ? 1.5 : n === 'end' ? 1.4 : 1.1); R.shadowMap.needsUpdate = true;
  }
  const show = (...n) => { for (const k of ['open', 'raw', 'shop', 'tunnel', 'arena', 'hall', 'team', 'end']) all[k].visible = n.includes(k); };

  /* ---------- robot choreography ---------- */
  const drive = (() => { // [t, x, z, heading]; the wheels turn by the way it really goes
    const K = [[TU - 0.12, XH, BZ - 1.4, Math.PI], [TU + 0.08, XH, BZ - 4.4, Math.PI], [TU + 0.4, XH, -25.5, Math.PI]]; beats.slice(1).forEach((b, i) => { const x = XH - b.s * (portrait ? 1.5 : 1.9); K.push([TB(i) - 0.3, x, b.z - (portrait ? 5 : 2.2), Math.PI + b.s * 0.1], [TB(i) + 0.32, x, b.z - (portrait ? 6 : 3.4), Math.PI - b.s * 0.08]); });
    K.push([CD[0] - 0.3, XH + 1, GZ + 12.5, Math.PI], [CD[1], XH, GZ + 11, Math.PI], [T3[0] + 0.22, XH, GZ + 4, Math.PI], [T3[1], XH, GZ - 5, Math.PI], [AR, XH, GZ - 12, Math.PI]);
    const put = (t, F, ax, dp, rel) => { const c = Math.cos(F.th), n = Math.sin(F.th), d = HR - dp; K.push([t, XH + n * d + c * ax, AZ - c * d + n * ax, rel - F.th]); }, P2 = Math.PI / 2;
    fights.forEach((F, i) => { const t = AH(i), near = portrait ? 5 : 2.3, end = i === CN - 1; if (F.big) { const hx = portrait ? 1.2 : 3.6; put(t - 0.5, F, -F.W * 0.5, near + 0.3, P2 + 0.2); put(t - 0.2, F, hx * 0.5, near + 0.8, P2 + 0.9); put(t, F, hx, 2.2, Math.PI + 0.3); put(t + 0.32, F, F.W * 0.27, near, P2 + 0.4); if (!end) put(t + 0.56, F, F.W / 2, near, P2 + 0.1); } else { put(t - 0.5, F, -F.W * 0.5, near, P2 + 0.1); put(t - 0.12, F, portrait ? 0 : Math.max(3.4, F.W * 0.24), near, P2 + 0.75); put(t + 0.34, F, portrait ? 0.5 : Math.max(3.8, F.W * 0.28), near, P2 + 0.45); if (!end) put(t + 0.56, F, F.W * 0.5, near, P2 - 0.05); } if (end) put(T4[0], F, portrait ? 0.3 : 0.8, portrait ? 8 : 6.6, 0.02); });
    let d = 0; return track(K.map((k, i) => { if (i) d += Math.hypot(k[1] - K[i - 1][1], k[2] - K[i - 1][2]) * (Math.sin(k[3]) * (k[1] - K[i - 1][1]) + Math.cos(k[3]) * (k[2] - K[i - 1][2]) < 0 ? -1 : 1); return [...k, d]; })); })();
  const e3 = new THREE.Euler(), q3 = new THREE.Quaternion(), v3 = new THREE.Vector3(), w3 = new THREE.Vector3();
  let yaw = 0, yawV = 0, dragging = false, spinA = 0.5, speed = 0;
  const YW = [0.72, 1.08, 2.35, 0.8, 0.55, 2.2, 0.88, 0.5], turnAt = t => { let y = YW[0]; for (let k = 1; k < 8; k++) y += (YW[k] - YW[k - 1]) * ease(span(local(t, k), -0.1, 0.32)); return y; };
  const home = g => { g.visible = true; g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); for (const m of g.children) if (m.userData.s) m.position.x = m.userData.x; };
  function assemble(t) { // each part waits on its hook, turns once, then is driven home
    const x0 = sx(t, 0, 0.3), yw = car.rotation.y; let c = 0; cables.forEach(q => q.g.visible = false);
    for (let k = 0; k < 8; k++) {
      const g = P[k], u = local(t, k), next = k * STEP - x0; g.visible = u > 0.12; if (u >= 0.8 || t > B1) { g.visible = true; home(g); continue; } if (!g.visible) continue;
      const tu = ease(span(u, 0.1, 0.56)), ap = ease(span(u, 0.5, 0.68)), sl = span(u, 0.68, 0.78), hit = 1 - sl * sl * sl, set = span(u, 0.78, 0.8);
      const wob = Math.sin(now * 1.3 + k) * 0.05 * (1 - tu) * (calm.matches ? 0 : 1); e3.set(mix(k === 4 ? 0.1 : 0.85, 0, tu) + wob, mix(-2.5 - (k % 2) * 0.7, 0, tu), mix(k === 4 ? 0.7 : -0.18, 0, tu)); q3.setFromEuler(e3);
      const far = 1 - ease(span(u, 0.14, 0.42)); const hang = w3.set(0, LIFT[k] + far * 1.1 - C0[k].y, 0); hang.lerp(DIR[k], ap).multiplyScalar(ap < 1 ? 1 : hit); if (set) hang.multiplyScalar(1 - set); // waiting parts belong to their own bay
      const dx = next / RS - 0.13 * (1 - ap); hang.x += Math.cos(-yw) * dx * -1 * -1; hang.z += -Math.sin(-yw) * dx * 1; g.quaternion.copy(q3); v3.copy(C0[k]).applyQuaternion(q3); g.position.copy(C0[k]).add(hang).sub(v3);
      const gp = GAP[k] * (ap < 1 ? 1 : hit); for (const m of g.children) if (m.userData.s) m.position.x = m.userData.x + m.userData.s * gp;
      if (c < 2 && u < 0.7) { const cb = cables[c++]; cb.g.visible = true; const wx = k * STEP - 0.13 * RS * (1 - ap), wy = BY + 0.18 + (hang.y + C0[k].y) * RS + 0.55, top = portrait ? 5.9 : 3.75, up = ease(span(u, 0.5, 0.66)), y = mix(Math.min(wy, top - 0.3), top - 0.25, up); cb.a.scale.y = Math.max(0.05, top - y); cb.a.position.set(wx, (top + y) / 2, BZ); cb.b.position.set(wx, y - 0.08, BZ); }
    }
  }
  let now = 0;
  function robot(t) {
    speed = t < SP[0] ? 0 : t < SP[1] ? Math.pow(span(t, SP[0] + 0.12, SP[1]), 1.6) : t < T5[0] ? 1 : 1 - sm(span(t, T5[1] - 0.25, END - 0.12)); let dist = 0; car.visible = true; car.scale.setScalar(1); blob.visible = t > SP[1];
    if (t < T2[0]) { dist = 0; car.position.set(sx(t, 0, 0.3), BY + 0.18, BZ); car.rotation.set(0, mix(turnAt(t), Math.PI, ease(span(t, SP[0] + 0.02, SP[1] - 0.04))), 0); }
    else if (t < TU - 0.12) { const u = span(t, T2[0] + 0.24, TU - 0.24), y = mix(BY + 0.18, FY, u * u); car.position.set(XH, y, BZ - 1.4 * u); car.rotation.set(u < 1 ? Math.sin(u * Math.PI) * 0.22 : 0, Math.PI, 0); blob.visible = u >= 1; }
    else if (t < T4[1]) { const d = drive(t); car.position.set(d[0], FY, d[1]); car.rotation.set(0, d[2], 0); dist = d[3]; }
    else { car.position.set(XH + (portrait ? 0.35 : 0.2), FY, C.rob); car.rotation.set(0, -0.62 + yaw, 0); car.scale.setScalar(portrait ? 1.25 : 1.6); }
    bot.set({angle: -spinA, speed: calm.matches ? 0 : speed, explode: 0, wedge: 1, drive: dist / (0.064 * RS)}); if (t < T2[0]) assemble(t); else P.forEach(home);
    W3.jig.position.set(sx(t, 0, 0.3), BY + 0.04, BZ); W3.jig.children[0].rotation.y = car.rotation.y; W3.jig.visible = t < T2[0] + 0.1;
  }

  /* ---------- the camera, per moment ---------- */
  let intro = calm.matches ? 1 : 0, shake = 0, shT = 0;
  const born = track([[0, 0, 0, 1.035, 0, 0], [0.36, 0, 0, 1, 0, 0], [0.47, 0, 0, 0.99, 0, 0], [0.64, -0.3, -1.5, 0.74, -0.14, -0.2], [0.82, 0.14, -0.9, 0.86, 0.1, 0], [1, 0, 0, 1, 0, 0]]);
  const aim = (x, y, z, lx, ly, lz, f) => { cam.fov = f; cam.position.set(x, y, z); if (shake > 0.001 && !calm.matches) { const s = shake; cam.position.x += Math.sin(shT * 71) * s * 0.09; cam.position.y += Math.sin(shT * 83 + 1) * s * 0.12; cam.up.set(Math.sin(shT * 57) * s * 0.012, 1, 0); } else cam.up.set(0, 1, 0); cam.lookAt(lx, ly, lz); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); };
  function camera(t) {
    if (t < T1[1]) {
      const k = span(t, ...T1), sc = shopCam(T1[1]), z0 = C.raw.z, q = k < 1 ? sm(k) : 1, z = mix(z0, sc[2], 1 - Math.pow(1 - q, 1.7)), s1 = sm(span(k, 0, 0.42)), s2 = ease(span(k, 0.44, 1));
      const lift = portrait ? -0.1 : -0.5; let x = mix(mix(0, IX, s1), sc[0], s2), y = mix(mix(lift, IY, s1), sc[1], s2), lx = mix(x, sc[3], s2), ly = mix(y, sc[4], s2), lz = mix(z - 10, sc[5], s2);
      // the fight fills the screen, the steel drops over it, and we lean around the plate while the name is cut
      if (intro < 1) { const i = born(intro), h = 1 - s1; return aim(x + i[0] * RW * h, y + i[1] * h, z * mix(1, i[2], h), lx + i[3] * RW * h, ly + i[4] * h, mix(0, lz, s1), C.raw.f); }
      return aim(x, y, z, lx, ly, lz, mix(C.raw.f, sc[6], s2));
    }
    if (t < T2[0]) return aim(...shopCam(t)); if (t < T4[0]) return aim(...C.fall(t)); if (t < T5[1]) return teamCam(t); endCam(t);
  }
  const walk = track([[0, 0], [0.35, 0], [0.58, at.film - 0.2], [0.88, at.film + 0.2], ...made.people.flatMap((_, i) => [[PT(i) - 0.16, at.s[i] - 0.12], [PT(i) + 0.2, at.s[i] + 0.12]]), ...(portrait ? [[NL - 0.1, at.last]] : [[NL - 0.1, at.last - 1.2]]), [NL, portrait ? at.last : at.last - 1]]); let mx = 0, my = 0, gx = 0, gy = 0;
  function teamCam(t) { const x = NX + walk(clamp(t - NA[0], 0, NL))[0], u = span(t, ...T5), c = ease(span(u, 0.05, 0.5)), z = C.team.d, push = ease(span(u, 0.4, 1)), zz = 0.35 + (z - 0.35) * Math.pow(C.cover * 0.97 / (z - 0.35), push), L = NX + at.last, X = mix(x, L, c), q = 1 - c; aim(X + mx * 1.1 * q, mix(0.12 - my * 0.5, 0, c), zz, X, mix(0.02, 0, c), 0, C.team.f); }
  function endCam(t) { const e = C.end, k = sm(span(t, T5[0], END)); aim(e.x + mix(2.2, 0, k), e.y + mix(1.0, 0, k), e.z + mix(1.6, 0, k), e.lx, e.ly, e.lz, e.f); }

  /* ---------- events that fire once when the scroll passes them ---------- */
  const kickAt = (x, y, z, n, v, sh, col = 0xffc890, I = 120) => { sparks.floor = z > -20 && y > -6 ? BY + 0.02 : FY + 0.03; sparks.emit(x, y, z, 0, 0.55, 0.45, calm.matches ? 0 : n, v, 0.8); shake = Math.max(shake, sh); if (now - lastFlash > 0.36 && !calm.matches) { lastFlash = now; flash.position.set(x, y + 0.6, z + 1.4); flash.color.set(col); flash.userData.i = I; burst.position.set(x, y, z + 0.1); burst.userData.s = sh; } wake(1.6); }; let lastFlash = -9;
  const spot = [[0, 0.1, 0.9], [1.25, 0.2, 0.6], [1.0, 0.2, 0.8], [0, 0.9, 0.7], [0.1, 0.8, 1.2], [0, 0.7, 0.8], [0, 0.45, 0.8], [0.5, 0.2, 1.5]], EV = [];
  for (let k = 0; k < 8; k++) EV.push([B0 + BS * (k + 0.78), () => { const [x, y, z] = spot[k], c = Math.cos(YW[k]), s = Math.sin(YW[k]); kickAt(k * STEP + x * c + z * s, BY + 0.2 + y, BZ - x * s + z * c, phone ? 45 : 80, 4.2, k === 4 ? 0.95 : 0.55, 0xffd3a0, 60); }]);
  EV.push([TU - 0.24, () => kickAt(XH, FY + 0.1, BZ - 0.6, 110, 5, 1.3, 0xffd3a0, 50)], [CD[1] + 9e9, () => {}]);
  fights.forEach((F, i) => F.big && EV.push([AH(i), () => { F.t = now; const c = Math.cos(F.th), n = Math.sin(F.th), h = portrait ? 1.2 : 3.6, d = HR - 0.9, x = XH + n * d + c * h, z = AZ - c * d + n * h; kickAt(x, FY + 0.7, z, phone ? 120 : 220, 8, 1.7, 0xfff0dc, 320); sparks.emit(x, FY + 0.6, z, -n - c * 0.6, 0.5, c - n * 0.6, 60, 9, 0.5); }]));
  EV.push([END - 0.16, () => { sparks.floor = FY + 0.03; sparks.emit(car.position.x + 0.3, FY + 0.95, car.position.z + 1.0, 0.3, 0.5, 0.6, 14, 3, 0.4, 1); wake(2); }]);

  const LAND = ['place-3', 'place-2', 'place-1', 'place-3', 'place-3', 'place-1', 'place-2', 'place-1'], bigs = made.clips.flatMap((c, i) => c.big ? [i] : []), cheer = made.clips.findIndex(c => c.slot === 'crowd-1');
  const snd = sound([[T1[0] + 0.05, 'cut', 0.55], ...LAND.flatMap((f, k) => [[B0 + BS * (k + 0.79), f, 0.8], [B0 + BS * (k + 0.79), k % 2 ? 'bolt-2' : 'bolt-1', 0.6, 260]]), [SP[0] + 0.12, 'spinup', 0.6], [T2[1] - 0.24, 'drop', 0.9], [TU + 0.3, 'drive', 0.5],
    ...bigs.map((i, n) => [AH(i), n % 2 ? 'hit-2' : 'hit-1', 0.9]), ...(cheer > -1 ? [[AH(cheer) - 0.2, 'crowd', 0.6]] : []), [T4[0] + 0.12, 'shred', 0.8], [T5[1] - 0.2, 'spindown', 0.5], [END - 0.1, 'settle', 0.6]], ['countdown', 'gate', 'weld'], t => t < T1[1] ? 0 : t < T2[1] - 0.3 ? 1 : t < CD[0] - 0.05 ? 2 : t < T3[1] + 0.05 ? 6 : t < T4[0] ? 3 : t < T5[1] - 0.25 ? 4 : 5);
  function impacts() { // the kick plates keep their dent, the bolts jump, the frames swing
    fights.forEach((f, i) => { if (!f.big) return;
      const h = AH(i), hx = portrait ? 1.2 : 3.6, d = cur >= h ? 1 : 0, age = f.t > 0 ? now - f.t : 9; const amt = d * (calm.matches ? 1 : Math.min(1, age * 14)); f.body.rotation.x = d && !calm.matches ? -Math.exp(-age * 3.2) * Math.sin(age * 17) * 0.05 : 0; f.body.position.z = d && !calm.matches ? -Math.exp(-age * 4) * 0.22 * Math.cos(age * 13) : 0;
      if (amt !== f.dent) { f.dent = amt; const a = f.kick.geometry.attributes.position, b = f.kick.userData.base, cx = hx; for (let j = 0; j < a.count; j++) { const x = b[j * 3], y = b[j * 3 + 1], q = Math.hypot((x - cx) / 1.15, (y + 0.05) / 0.62), r = Math.max(0, 1 - q); a.setZ(j, -amt * (r * r * (3 - 2 * r) * 0.42 - Math.max(0, 0.16 - Math.abs(q - 1.05)) * 0.35 + 0.05 * Math.sin(x * 9 + y * 5) * r)); } a.needsUpdate = true; f.kick.geometry.computeVertexNormals(); }
      f.nuts.forEach((n, j) => { const u = n.userData, near = Math.abs(u.x - hx) < 2.4, g = Math.min(age, 1.3); if (!d || !near) { n.position.set(u.x, 1.25, 0.5); n.rotation.set(0, 0, 0); } else { const y = 1.25 + u.v[1] * g - 8 * g * g; n.position.set(u.x + u.v[0] * Math.min(g, 0.95), Math.max(0.06, y), 0.55 + u.v[2] * Math.min(g, 0.95)); n.rotation.set(y > 0.06 ? g * 14 : 1.57, 0, u.s * Math.min(g, 0.9)); } });
    });
  }

  /* ---------- drawing one moment ---------- */
  const V = new THREE.Vector3(), paint = () => { R.clear(); R.render(S, cam); };
  function draw(t) {
    R.info.autoReset = false; R.info.reset(); cam.layers.set(0); strips.visible = false; W3.last.userData.mir.uniforms.k.value = 0; hot.forEach(h => h.visible = false); impacts(); robot(t); camera(t); R.clear();
    if (t < T4[0]) {
      const cz = cam.position.z, x = car.position.x, gt = t > CD[0] - 0.4 && t < T3[1], z = gt ? Math.min(car.position.z, C.gz - 3.6) : car.position.z;
      if (t < T1[1] && cz > -0.4) { show(...(cz > 2.2 ? ['open'] : []), 'raw', 'shop'); const f = span(t, T1[0], T1[1]); opening(cz); lit('raw', 0, 0, 1 - sm(span(cz, 3.2, 0.2)) * 0.96); if (cz < 3.2) { const m = sm(span(cz, 3.2, -0.4)); R.toneMappingExposure = mix(L.raw.exp, L.shop.exp, m); } robotEnv(env.shop, 3); cutting(); }
      else if (t < T2[0] + 0.46) { show('shop', ...(t > T2[0] - 0.05 ? ['tunnel'] : [])); lit('shop', x, z, t < T1[1] ? sm(span(cz, -0.4, -3)) : 1); if (t > T2[0]) { const u = span(t, T2[0] + 0.24, T2[0] + 0.46); key.intensity *= 1 - u * 0.75; fill.intensity *= 1 - u * 0.5; R.toneMappingExposure = mix(1, 1.1, u); S.fog.color.lerp(new THREE.Color(L.tunnel.bg), u); R.setClearColor(S.fog.color); if (u > 0.5) robotEnv(env.tunnel, 1.5); } }
      else { const g = Math.max(span(t, T3[0], T3[1]), cd.open * 0.75), inA = cz < GZ + 1.5; show(...(t < T2[0] + 0.72 ? ['shop'] : []), ...(cz > GZ - 3 ? ['tunnel'] : []), ...(t > T3[0] - 0.12 || cd.open > 0 ? ['arena', 'hall'] : [])); if (!inA) { lit('tunnel', x, z, mix(0.6, 1, sm(span(t, T2[0] + 0.46, T2[0] + 0.7)))); const fl = sm(g); if (fl > 0) { fill.position.set(XH, FY + 3, GZ - 4); fill.intensity = 40 + 700 * fl; key.position.set(XH, FY + 5, GZ - 12); key.target.position.set(XH, FY + 0.4, GZ + 10); key.target.updateMatrixWorld(); key.intensity = 2600 * fl; key.angle = 0.5; R.toneMappingExposure = mix(1.1, 1.5, fl); S.fog.color.lerp(new THREE.Color(L.arena.bg), fl); S.fog.far = mix(52, 130, fl); S.fog.near = mix(10, 46, fl); if (z < GZ) robotEnv(env.arena, 1.1); } } else { lit('arena', x, z, 1, mix(L.arena.exp, 1.5, sm(span(cz, GZ - 5, GZ + 1.5)))); } }
      if (t > T2[0]) beats.forEach(b => { const d = cam.position.z - b.z - (b.D || 5), k = sm(span(Math.abs(d), 9, 2)); b.t?.material.color.setScalar(0.12 + 0.88 * sm(span(Math.abs(d), 13, 3.5))); b.L.forEach(q => q.glow(0.3 + 0.7 * k)); }); doors(t); all.seam.visible = false; paint(); dirty = true;
    } else if (t < T4[1]) {
      const k = span(t, ...T4); // freeze the last screen once, then tear it
      if (dirty) { car.visible = false; const c = C.fall(T4[0]); aim(...c); show('arena', 'hall'); { const d = drive(T4[0]); lit('arena', d[0], d[1]); } const sv = sparks.mesh.visible, bv = burst.visible; sparks.mesh.visible = burst.visible = false; paint(); R.copyFramebufferToTexture(page); sparks.mesh.visible = sv; burst.visible = bv; R.clear(); dirty = false; }
      camera(T4[1]); show('team'); crowd(); lit('team', NX, 0); car.visible = false; W3.last.rotation.x = 0; paint();
      // the robot comes at the screen, bites, and goes under us
      cam.layers.set(1); R.clearDepth(); show(); const u = strips.material.uniforms, D = C.stripD, h = 2 * D * Math.tan(cam.fov * Math.PI / 360) * 1.002; u.size.value.set(h * cam.aspect, h); u.k.value = calm.matches ? 0 : span(k, 0.08, 1) * 1.02; strips.visible = true; strips.position.set(0, 0, -D).applyMatrix4(cam.matrixWorld); strips.quaternion.copy(cam.quaternion);
      const f = portrait ? 1.5 : 1, a = pathK(k), jn = sm(span(k, 0, 0.17)); car.scale.setScalar(mix(C.ks, 1, jn)); V.set(a[0] * f, a[1], a[2] * f).lerp(C.k0, 1 - jn).applyMatrix4(cam.matrixWorld); car.visible = k < 0.93; blob.visible = false; car.position.copy(V); car.rotation.set(a[3], a[4], 0); lit('arena', XH, AZ); key.position.set(V.x - 5, V.y + 9, V.z + 7); key.target.position.copy(V); key.target.updateMatrixWorld(); key.intensity = 620; fill.position.set(V.x + 4, V.y + 2, V.z + 4); fill.intensity = 40; bot.root.updateMatrixWorld(true); R.render(S, cam);
    } else if (t < T5[1]) {
      const u = span(t, ...T5), tip = u <= 0 ? 0 : Math.PI * (() => { const q = span(u, 0.04, 0.44); return q < 1 ? q * q * (3 - 2 * q) : 1; })() + Math.sin(span(u, 0.36, 0.72) * 9.4) * 0.05 * (1 - span(u, 0.36, 0.72)); W3.last.rotation.x = tip; const mir = tip > 1.2;
      if (mir) { show('end', 'hall'); endLight(); robot(T5[1]); endCam(t); all.lamps.visible = false; paint(); R.copyFramebufferToTexture(page); dirty = true; R.clear(); W3.last.userData.mir.uniforms.k.value = sm(span(u, 0.55, 0.96)); }
      teamCam(t); show('team'); crowd(); car.visible = false; lit('team', cam.position.x, 0); paint(); all.lamps.visible = true;
    } else { show('end', 'hall'); endLight(); all.lamps.visible = false; paint(); all.lamps.visible = true; }
  }
  const pathK = track([[0, 0, -2.25, -10, 0, 0.02], [0.16, 0, -1.7, -8.2, -0.1, 0], [0.3, 0.1, -1.0, -7.0, -0.2, 0.1], [0.55, 0.3, -0.7, -6.2, -0.05, -0.12], [0.75, 0.1, -1.3, -4.8, 0.15, 0], [0.93, 0, -3.6, -2.4, 0.4, 0]]);
  function people(t) { const n = t - NA[0]; if (n < -1.2 || n > NL + 1.2) return; W3.people.forEach(o => { if (o.asked) return; o.asked = 1; need('h-' + o.key).then(async u => { const im = new Image(); im.src = u; await im.decode().catch(() => {}); o.tex.image = im; o.tex.needsUpdate = true; R.initTexture(o.tex); wake(); }); }); }
  function crowd() { W3.crowdT.value = calm.matches ? 0.55 : ((now * 0.16) % 1.7) - 0.3; W3.crowdL.value = calm.matches ? 0.8 : Math.sin(now * 0.45) * 1.2; }
  function endLight() { lit('end'); }
  function doors(t) { const u = span(t, T2[0] + 0.06, T2[0] + 0.3), a = u * u * 1.62 - (u >= 1 ? 0.06 * Math.sin(span(t, T2[0] + 0.3, T2[0] + 0.5) * 9) * (1 - span(t, T2[0] + 0.3, T2[0] + 0.5)) : 0); W3.door.forEach(d => d.rotation.z = d.userData.s * a); const g = Math.max(span(t, T3[0], T3[1] - 0.06), cd.open), jolt = Math.min(1, g * 9) * 0.1, e = ease(span(g, 0.14, 1)); W3.gate.forEach(m => { m.position.y = FY + (m.userData.s > 0 ? jolt + e * 3.6 : -jolt - e * 3.3); }); W3.cnt.half.forEach(h => { h.position.y = W3.cnt.y + (h.userData.s > 0 ? jolt + e * 3.6 : -jolt - e * 3.6); }); if (g > 0.02 && !cd.was && drawn) { cd.was = 1; if (!calm.matches) { snd.go('gate', 0.7); shake = Math.max(shake, 0.8); sparks.floor = FY + 0.03; for (let i = -2; i <= 2; i++) sparks.emit(XH + i, W3.cnt.y, W3.cnt.z + 0.3, 0, 0.1, 0.8, 16, 4, 0.7); wake(1.5); } } if (g === 0) cd.was = 0; }
  /* ---------- the crowd counts down at the gate: runs by time, not by scroll ---------- */
  const BEATS = [0.08, 1.11, 2.11, 3.14, 4.07], GO = 5.1, cd = {run: 0, c: -1, t0: 0, open: 0, was: 0, seen: 0}; let glide = null;
  const stopGlide = () => { glide = null; }; for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, stopGlide, {passive: true});
  function countdown(dt) {
    const N = W3.cnt, s = N.s, inside = cur > CD[0] - 0.05 && cur < CD[1] + 0.02 && !document.hidden && !calm.matches, a = snd.clip('countdown');
    if (!inside) { if (cd.run && cur < CD[0] - 0.05 || cur > T3[1] || calm.matches || document.hidden) { cd.run = 0; cd.open = 0; cd.c = -1; } if (cd.run && !a.paused) a.pause(); if (s.v && !s.v.paused) s.v.pause(); if (cd.run === 1) cd.run = 3; }
    else if (!cd.run || cd.run === 3) { cd.wait = (cd.wait || 0) + dt; cd.open = 0; wake(1); if (s.ready && s.v.readyState > 2 || cd.wait > 1.5) { cd.wait = 0; cd.run = 1; cd.c = -1; cd.t0 = performance.now(); cd.log = []; if (s.v) { s.v.loop = false; s.v.currentTime = 0; s.v.play().catch(() => {}); } snd.go('countdown', 0.9); } }
    if (cd.run === 1) { wake(1); const heard = snd.on && !a.paused && a.currentTime > 0, c = heard ? a.currentTime : (performance.now() - cd.t0) / 1000, p = cd.c; if (heard) cd.t0 = performance.now() - c * 1000; cd.c = c;
      if (s.v && !portrait && s.v.readyState > 2 && !s.v.ended && Math.abs(s.v.currentTime - c) > 0.18 && c < 5) s.v.currentTime = c;
      BEATS.forEach((b, i) => { if (p < b && c >= b) { cd.log.push([5 - i, +c.toFixed(3)]); shake = Math.max(shake, 1.1); sparks.floor = FY + 0.03; for (const q of [-1, 1]) sparks.emit(XH + q * 0.5, N.y - 0.5, N.z + 0.5, q * 0.8, 0.5, 0.5, phone ? 16 : 30, 5, 0.7); flash.position.set(XH, N.y + 0.4, N.z + 1.8); flash.color.set(0xffe9cf); flash.userData.i = 26; } });
      if (c > GO) { cd.open = Math.min(1, cd.open + dt / 1.3); if (p <= GO) { const y0 = scrollY, y1 = (AH(0) - 0.05) * svh(); glide = {y0, y1, t: -0.7}; } if (cd.open === 1) cd.run = 2; } }
    if (cd.run === 2 && inside) cd.open = 1;
    if (glide) { wake(1); glide.t += dt; const u = clamp(glide.t / 3.4); if (u > 0) scrollTo({top: mix(glide.y0, glide.y1, sm(u)), behavior: 'instant'}); if (u >= 1) glide = null; }
    N.num.forEach((q, i) => { const g = cd.c - BEATS[i]; q.visible = cd.run === 1 && g >= 0 && g < 1.0; if (!q.visible) return; const k = 1 - Math.pow(1 - clamp(g / 0.13), 3), f = Math.max(0, g - 0.62); q.scale.setScalar(mix(2.6, 1, k)); q.position.set(XH, N.y - f * f * 22, N.z + 0.35 + (1 - k) * 0.8 + f * 1.2); q.rotation.set(f * 2.2, (1 - k) * 0.5, f * (i % 2 ? 1.6 : -1.6)); });
  }
  function opening(cz) { // the film parts like a gate when we fly at it; the plate falls in front of it on the first visit
    const o = ease(span(cz, C.raw.z * 0.82, C.raw.z * 0.36)), a = all.open.userData.a; W3.half.forEach(q => q.position.x = q.userData.x + q.userData.s * o * a * 0.7); const d = span(intro, 0.36, 0.45); all.raw.visible = d > 0; all.raw.position.y = calm.matches ? 0 : 19 * (1 - d * d); if (d < 1) all.shop.visible = false;
  }
  function cutting() { // the white-hot point that draws the name
    const u = intro >= 1 ? 9 : clamp((intro - 0.5) / 0.43) * 1.02; cut.mat.uniforms.cut.value = u; cut.ends.forEach((e, i) => { const m = cut.bits[i], q = clamp((u - e.t1 - 0.02) / 0.3); m.visible = u < 5 && q < 1; const d = m.userData; m.position.set(d.x, d.y - q * q * 12, -0.2 - q * 2.6); m.rotation.set(-q * 2.2, q * d.a, q * d.b); });
    let n = 0; if (intro > 0.5) for (const e of cut.ends) if (u >= e.t0 && u < e.t1 && n < 3) { const [x, y] = cut.at(e, u), h = hot[n++]; h.visible = true; h.position.set(x, y, 0.05); h.scale.setScalar(1.15 + Math.random() * 0.35); if (Math.random() < 0.95) { sparks.floor = -40; sparks.emit(x, y, 0.06, (Math.random() - 0.5) * 0.7, -0.5, 0.75, phone ? 3 : 5, 7, 0.45, 0.6); } if (n === 1) { flash.position.set(x, y, 1.0); flash.color.set(0xffb070); flash.userData.i = 16; } }
  }

  /* ---------- the choice at the start ---------- */
  let chosen = false; const chose = () => { if (chosen) return; chosen = true; $('#enter').classList.add('off'); $('#enter').inert = true; wake(3); }; $('#enter').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { snd.set(!!b.dataset.s); chose(); if (b.dataset.s && intro >= 1) snd.go('bolt-1', 0.6); }));

  /* ---------- the steel bars: beside each tunnel picture, and one for each robot part ---------- */
  const box = document.createElement('div'); box.id = 'bars'; $('#nav').before(box); body.style.setProperty('--brush', `url(${brushC})`);
  const tb = TUNNEL_BARS.map((f, i) => bar(f, 'story-' + i, portrait ? 'up' : side(i) > 0 ? 'left' : '')), pb = PART_BARS.map((f, i) => bar(f, 'part-' + i, 'down')); tb.forEach(b => box.append(b.el));
  const HS = [[-1.2, 0.12, 0.7], [1.32, 0.32, 0.1], [1.32, 0.25, -0.95], [0.3, 1.15, 0.45], [-0.05, 0.75, 1.05], [0.02, 0.62, 0.1], [-0.85, 0.5, 0.1], [0.85, 0.1, 1.55]], spots = PART_BARS.map(([t], i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'spot'; b.setAttribute('aria-label', t); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'part-' + i); box.append(b, pb[i].el); return b; });
  let part = -1, held = false, bay = -1; const lampM = new Map(), glowOn = i => P.forEach((g, k) => g.traverse(o => { if (!o.isMesh) return; const m = o.userData.m0 ||= o.material; if (k !== i) { o.material = m; return; } let c = lampM.get(m); if (!c) { c = m.clone(); if (c.emissive) { c.emissive.set(0xbfd4ea); c.emissiveIntensity = 0.42; } lampM.set(m, c); } c.envMap = m.envMap; c.envMapIntensity = m.envMapIntensity; o.material = c; })), pick = (i, h = false) => { if (i === part) { held = held || h; return; } part = i; held = h; glowOn(i); pb.forEach((b, k) => b.show(k === i)); spots.forEach((b, k) => b.setAttribute('aria-expanded', String(k === i))); wake(0.6); };
  let away = 0; const leave = () => { clearTimeout(away); away = setTimeout(() => { if (!held) pick(-1); }, 260); }, stay = () => clearTimeout(away);
  spots.forEach((b, i) => { b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { stay(); if (!held || part !== i) pick(i); } }); b.addEventListener('pointerleave', e => e.pointerType === 'mouse' && leave()); b.addEventListener('focus', () => b.matches(':focus-visible') && pick(i, true)); b.addEventListener('click', () => { stay(); held && part === i ? pick(-1) : pick(i, true); }); });
  pb.forEach(b => { b.el.addEventListener('pointerenter', stay); b.el.addEventListener('pointerleave', e => e.pointerType === 'mouse' && leave()); }); addEventListener('keydown', e => { if (e.key === 'Escape') pick(-1); });
  const ray = new THREE.Raycaster(), hit = e => { if (bay < 0) return -1; ray.setFromCamera(new THREE.Vector2(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2), cam); ray.layers.enable(1); const h = ray.intersectObjects(P.slice(0, bay + 1), true).find(q => q.object.visible); if (!h) return -1; let o = h.object; while (o && !P.includes(o)) o = o.parent; return P.indexOf(o); }; let lastHit = 0;
  canvas.addEventListener('pointermove', e => { if (bay < 0 || e.pointerType !== 'mouse' || e.timeStamp - lastHit < 60) return; lastHit = e.timeStamp; const i = hit(e); if (i >= 0) { stay(); if (!held) pick(i); canvas.style.cursor = 'pointer'; } else { canvas.style.cursor = ''; leave(); } }, {passive: true}); canvas.addEventListener('click', e => { const i = hit(e); if (bay >= 0) pick(i === part && held ? -1 : i, i >= 0); });
  const Pj = new THREE.Vector3(), px2 = (x, y, z) => { Pj.set(x, y, z).project(cam); return [(Pj.x + 1) * W / 2, (1 - Pj.y) * H / 2]; }, place = (e, o) => { for (const k of ['left', 'right', 'top', 'bottom', 'width', 'minHeight']) { const v = o[k] === undefined ? '' : Math.round(o[k]) + 'px'; if (e.style[k] !== v) e.style[k] = v; } };
  function bars(t) {
    tb.forEach((q, i) => { const on = Math.abs(t - TB(i)) < 0.37; if (on) { const b = beats[i + 1], [x0, y0] = px2(b.x - b.w / 2, b.y + b.h / 2, b.z), [x1] = px2(b.x + b.w / 2, b.y - b.h / 2, b.z); place(q.el, portrait ? {left: W * 0.05, width: W * 0.9, bottom: 72} : b.s < 0 ? {left: x1 - 1, top: y0, width: C.bw} : {left: x0 + 1 - C.bw, top: y0, width: C.bw}); } q.show(on); });
    const k = t > B0 && t < SP[0] + 0.04 ? Math.floor(local(t, 0) + 0.18) : -1, u = local(t, k), n = k >= 0 && k <= 8 && (u > 0.8 || u < 0.12) ? Math.min(7, u > 0.8 ? k : k - 1) : -1; if (n !== bay) { bay = n; if (part >= 0) pick(-1); canvas.style.cursor = ''; }
    spots.forEach((b, i) => { const on = bay >= 0 && i <= bay; b.classList.toggle('on', on); if (!on) return; const [x, y, z] = HS[i], c = Math.cos(car.rotation.y), s = Math.sin(car.rotation.y), [X, Y] = px2(car.position.x + x * c + z * s, car.position.y + y, car.position.z - x * s + z * c); b.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`; });
    if (part >= 0 && bay >= 0) { const [x0, y0, x1, y1, z] = W3.slots[bay].box, [a, b] = px2(x0, y1, z), [c, d] = px2(x1, y0, z), w = portrait ? W * 0.9 : Math.max(c - a, 340); place(pb[part].el, {left: portrait ? W * 0.05 : Math.max(12, a), top: Math.max(portrait ? 60 : 48, b), width: w + 10, minHeight: d - b}); }
  }

  let resize = false, mark = ''; function status(t) {
    let id = 'start'; for (const [n, s] of [['workshop', T1[0] + 0.5], ['tunnel', T2[0] + 0.5], ['arena', CD[0] - 0.12], ['team', T4[0] + 0.5], ['end', T5[0] + 0.7]]) if (t >= s) id = n; if (id !== mark) { mark = id; document.querySelectorAll('#nav a').forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }
    if (t > 0.12) chose(); const e = t > END - 0.35; $('#hint').classList.toggle('off', !(t < 0.12 && chosen || e)); bars(t); people(t); const h = e ? 'Drag to turn the robot' : 'Scroll'; if ($('#hint').textContent !== h) $('#hint').textContent = h; body.classList.toggle('grab', e);
    screens.forEach(q => q.update(t));
  }

  /* ---------- the loop: draws only while something moves ---------- */
  let cur = 0, goal = 0, unit = 0, last = 0, drawn = 0, raf = 0, awake = 0, slow = 0, count = 0, sum = 0, was = 0, settled = false; const top = pr; const svh = () => unit || (unit = $('#walk').offsetHeight / (END + 1)), read = () => clamp(scrollY / svh(), 0, END), wake = (s = 1.2) => { awake = Math.max(awake, performance.now() + s * 1000); if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };
  function loop(ms) {
    raf = 0; const raw = last ? (ms - last) / 1000 : 0.016; last = ms; const fl = screens.some(f => f.on && f.film) || (!calm.matches && cur > T4[0] && cur < T5[1]), busy = intro < 1 || dragging || Math.abs(yawV) > 0.002 || Math.abs(goal - cur) > 0.0003 || shake > 0.01 || sparks.live || performance.now() < awake; if (busy || fl) raf = requestAnimationFrame(loop); if (!busy && ms - drawn < 31) return;
    const dt = drawn ? clamp((ms - drawn) / 1000, 0.001, 0.05) : 0.016; drawn = ms; now += dt; shT += dt; countdown(dt); if (intro < 1) { const p = intro; if (cur > 0.12) chose(); intro = Math.min(chosen ? 1 : 0.3, intro + dt / IN * (cur > 0.1 ? 3 : 1)); if (p < 0.45 && intro >= 0.45) snd.go('drop', 0.9); if (p < 0.5 && intro >= 0.5) snd.go('cut', 0.6); for (const w of [0.76, 0.88]) if (p < w && intro >= w) snd.go('weld', 0.6); if (p < 0.45 && intro >= 0.45) { shake = 1.5; sparks.floor = -40; for (let i = -4; i <= 4; i++) sparks.emit(i * RW / 8, -4.2, 0.3, 0, 0.5, 0.7, phone ? 8 : 14, 6, 0.7); } } mx += (gx - mx) * (1 - Math.exp(-dt * 4)); my += (gy - my) * (1 - Math.exp(-dt * 4)); if (Math.abs(gx - mx) + Math.abs(gy - my) > 0.004 && cur > T4[1]) wake(0.3); const prev = cur; cur += (goal - cur) * (1 - Math.exp(-dt * 8.5)); if (Math.abs(goal - cur) < 0.0003) cur = goal; snd.step(prev, cur); if (cur > prev && cur - prev < 0.6) for (const [t, f] of EV) if (prev < t && cur >= t) f();
    if (cur < prev) fights.forEach((f, i) => { if (cur < AH(i)) f.t = -9; }); shake *= Math.exp(-dt * 6.5); if (shake < 0.01) shake = 0; flash.userData.i = (flash.userData.i || 0) * Math.exp(-dt * 9); flash.intensity = flash.userData.i < 0.05 ? 0 : flash.userData.i; burst.userData.s = (burst.userData.s || 0) * Math.exp(-dt * 11); burst.visible = burst.userData.s > 0.03; burst.scale.setScalar(burst.userData.s * 3.4);
    if (!dragging) { yaw += yawV * dt; yawV *= Math.exp(-dt * 3.2); } spinA += speed * dt * 34; const mv = Math.abs(cur - prev) > 0.0006;
    if (!calm.matches && mv) { if (cur > TU && cur < T3[1]) { sparks.floor = FY + 0.03; for (const s of [-1, 1]) if (Math.random() < 0.8) sparks.emit(car.position.x + s * 1.25, FY + 0.06, car.position.z + 0.9, s * 0.25, 0.3, 1, 3, 6, 0.3, 0.55); } if (cur > T4[0] + 0.12 && cur < T4[0] + 0.75) { const k = span(cur, ...T4); sparks.floor = -1e9; V.set(0, 0.2, -6.4).applyMatrix4(cam.matrixWorld); sparks.emit(V.x + (Math.random() - 0.5) * 6 * k, V.y + (Math.random() - 0.3) * 4 * k, V.z, (Math.random() - 0.5) * 1.6, 0.7, 0.5, phone ? 6 : 12, 7, 0.6, 0.6); shake = Math.max(shake, 0.22); } }
    sparks.step(dt); if (resize) { resize = false; R.setPixelRatio(pr); R.setSize(W, H, false); pages(); } draw(cur); status(cur);
    if (busy) { count++; sum += Math.min(raw, 0.1); if (raw > 0.024) slow++; if (count >= 50) { const avg = sum / count; if (slow > 25 && !settled) { if (was && avg > was * 0.93) { pr = top; settled = true; resize = true; } else if (pr > 0.9) { was = avg; pr = Math.max(0.9, pr * 0.78); resize = true; } } count = slow = sum = 0; } } if (Q.has('t')) (window.__f ||= []).push(raw * 1000);
  }
  const snap = t => STOPS.reduce((a, b) => Math.abs(b - t) < Math.abs(a - t) ? b : a); let blink = 0;
  addEventListener('scroll', () => { const t = read(); if (calm.matches) { const s = snap(t); if (s !== goal) { goal = s; body.classList.add('blink'); clearTimeout(blink); blink = setTimeout(() => { cur = goal; draw(cur); status(cur); body.classList.remove('blink'); }, 260); } } else { goal = t; wake(3); } }, {passive: true});
  let rz = 0, lw = innerWidth; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (phone && innerWidth === lw && Math.abs(innerHeight - H) < 130) return; if (tall() !== portrait) return location.reload(); lw = innerWidth; plan(); goal = cur = calm.matches ? snap(read()) : read(); wake(); }, 120); }); document.addEventListener('visibilitychange', () => { status(cur); if (!document.hidden) wake(); });
  if (matchMedia('(hover: hover)').matches && !calm.matches) addEventListener('pointermove', e => { gx = e.clientX / innerWidth * 2 - 1; gy = e.clientY / innerHeight * 2 - 1; }, {passive: true}); let px = 0, pt = 0; canvas.addEventListener('pointerdown', e => { if (!body.classList.contains('grab') || e.button) return; dragging = true; px = e.clientX; pt = e.timeStamp; yawV = 0; canvas.setPointerCapture(e.pointerId); body.classList.add('grabbing'); wake(); }); canvas.addEventListener('pointermove', e => { if (!dragging) return; const d = (e.clientX - px) * (portrait ? 0.011 : 0.0065); yaw += d; yawV = clamp(d / Math.max(0.008, (e.timeStamp - pt) / 1000), -7, 7); px = e.clientX; pt = e.timeStamp; }); const drop = e => { if (!dragging) return; dragging = false; if (e.timeStamp - pt > 90 || calm.matches) yawV = 0; body.classList.remove('grabbing'); wake(); }; canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop);
  document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', e => { if (body.classList.contains('plain')) return; e.preventDefault(); const t = NAV.find(n => '#' + n[0] === a.hash)[1]; scrollTo({top: t * svh(), behavior: calm.matches || Math.abs(t - cur) > 3 ? 'auto' : 'smooth'}); if (!calm.matches && Math.abs(t - cur) > 3) { cur = goal = t; dirty = true; wake(); } })); canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); plain(); });

  plan(); Promise.all(wait).then(async () => {
    goal = cur = calm.matches ? snap(read()) : read(); if (cur > 0.3) { intro = 1; chose(); } if (calm.matches) chosen = false; show('open', 'raw', 'shop', 'tunnel', 'arena', 'hall', 'team', 'end'); aim(0, 0, 10, 0, 0, 0, 40); await (R.compileAsync ? R.compileAsync(S, cam).catch(() => {}) : 0);
    const keep = intro; intro = 1; for (const t of [T1[1] - 0.3, AH(1), T4[0] + 0.3, END]) draw(t); intro = keep; dirty = true; // warm every place once, before anything is shown
    draw(cur); status(cur); body.classList.remove('loading'); Object.assign(window, {__ready: performance.now(), __info: R.info, __svh: svh, __T: {T1, B0, BS, B1, SP, T2, TU, TB, TS, TN, CD, PT, PN, NL, T3, AR, AH, AS, CN, T4, NA, T5, END}, __s: screens, __cd: cd}); wake(4);
  });
}
try { start(); } catch (e) { console.error(e); plain(); }
