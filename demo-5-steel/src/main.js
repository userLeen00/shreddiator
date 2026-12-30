// Shreddiator. One dark world: the robot travels with you from the cut plate to the last word.
// Each <section> is a scene. The page is only a tall empty scroll; the scenes are fixed and fade into each other.
import made from './made.json';
import {stage} from './stage.js';
import {PARTS} from './parts.js';
import {sound} from './sound.js';
import {need, el, title, Pic} from './media-el.js';
import {clamp, mix, ease, sm, span, track} from './kit.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], body = document.body, Q = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = Math.min(innerWidth, innerHeight) < 600, tall = () => innerWidth / innerHeight < 0.95, portrait = tall(); body.classList.toggle('up', portrait);
const back = id => $(`#${id} .back`), front = id => $(`#${id} .front`), P = s => el('p', '', s);

/* ---------- the content ---------- */
$('#brand').append(title(['SHREDDIATOR'], 'span', 'on still'));
const open = new Pic(made.open, 'fill'); back('start').append(open.box);

const sign = el('div', 'sign'); sign.append(title(['BUILDING.']), P('Before the fight, there was a table full of parts.')); front('robot').append(sign);
const inside = title(['LOOK INSIDE.']), info = el('div', 'info'), lead = el('div', 'lead'); lead.append(inside, P(matchMedia('(hover: hover)').matches ? 'Point at a part. It will tell you what it does.' : 'Tap a part. It will tell you what it does.')); front('robot').append(lead, info);
const cards = PARTS.map((p, k) => { const c = el('article', 'card'); c.append(el('p', 'num', `${k + 1} of 8`), title([p.name], 'h3')); p.facts.forEach(([a, b]) => { const d = el('p', 'fact'); d.append(el('b', '', a), document.createTextNode(' ' + b)); c.append(d); }); const m = c.pic = new Pic(made.shop[k]); m.box.append(el('figcaption', '', made.shop[k].cap)); c.append(m.box); info.append(c); return c; });
const lead2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lead2.id = 'thread'; lead2.innerHTML = '<path/>'; lead2.setAttribute('aria-hidden', 'true');
const dots = PARTS.map((p, k) => { const b = el('button', 'dot'); b.type = 'button'; b.setAttribute('aria-label', p.name.toLowerCase()); return b; }); front('robot').append(lead2, ...dots);

// THE TUNNEL AND THE HALL are 3D (world.js). Here are only their words
const story = made.story.map(c => { const d = el('div', 'say'); d.append(title(c.title), P(c.line)); front('story').append(d); return d; }), capt = el('div', 'capt'); capt.append(el('p'), el('p')); front('story').append(capt);
const gate = el('div', 'gate'); gate.append(title(['THE FIGHT.']), P('RoboFight. 3 April 2026.')); front('fight').append(gate);
const fights = made.fights.map((c, i) => { const w = el('div', 'words ' + (i % 2 ? 'right' : 'left')); w.append(title([c.cap], 'h3'), P(c.line)); front('fight').append(w); return {c, w}; });
$('#fight').prepend(el('h2', 'sr', 'The fight'));

const rays = el('div', 'rays'), ghost = title(['WHAT WE', 'BROUGHT HOME.'], 'div', 'ghost still'), home = title(['WHAT WE', 'BROUGHT HOME.'], 'h2', 'home'); ghost.setAttribute('aria-hidden', 'true'); rays.append(el('i')); back('won').append(rays, ghost); front('won').append(home);
const won = made.awards.map((c, i) => { const p = new Pic(c, 'prize'), w = el('div', 'words ' + (i % 2 ? 'right' : 'left')); w.append(title(c.title, 'h3')); if (c.small) w.append(el('p', 'small', c.small)); w.append(P(c.cap)); back('won').append(p.box); front('won').append(w); return {p, w}; }); $('#won').prepend(el('h2', 'sr', 'Awards'));

$('#team').prepend(el('h2', 'sr', 'The team')); const crew = made.team.map(g => { const set = el('div', 'crew n' + g.length); g.forEach(m => { const d = el('div', 'one'), fig = el('div', 'body ' + (m.own ? 'own' : 'hood')), im = el('img'); im.alt = ''; fig.append(im); if (!m.own) { const e = el('div', 'eyes'); e.append(el('i'), el('i')); fig.append(e); } const t = el('div', 'who'); t.append(title(m.name, 'h3')); if (m.role || g.length > 1) t.append(P(m.role || '')); d.append(fig, t); set.append(d); m.im = im; }); { const l = $$('.cut', set), n = Math.max(...l.map(x => +x.style.getPropertyValue('--long'))); if (n) l.forEach(x => x.style.setProperty('--long', n)); } back('team').append(set); return {set, g}; });
const group = new Pic(made.group, 'group'); group.box.append(el('figcaption', '', made.group.cap)); back('team').append(group.box);

back('end').append(title(['ONLY ONE', 'WILL STAND.'], 'h2', 'giant')); { const c = el('footer'); c.append(el('p', 'credit', 'HTU Hackerspace, Amman. Website by Leen Shannak.')); const n = el('div', 'footer-name', 'Leen Shannak'); n.setAttribute('aria-hidden', 'true'); c.append(n); front('end').append(c); }

// finds the dark opening of a hood, so that the eyes sit exactly in it
function look(im) { try { const w = 100, h = 125, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', {willReadFrequently: true}); g.drawImage(im, 0, 0, w, h); const d = g.getImageData(0, 30, w, 5).data; let a = w, b = 0; for (let y = 0; y < 5; y++) for (let x = 30; x < 70; x++) { const i = (y * w + x) * 4; if (d[i + 3] > 200 && d[i] + d[i + 1] + d[i + 2] < 70) { a = Math.min(a, x); b = Math.max(b, x + 1); } } if (b - a > 6 && b - a < 26) { const s = im.parentNode.style; s.setProperty('--ex', (a + b) / 2 + '%'); s.setProperty('--ew', (b - a) * 0.72 + '%'); } } catch {} }

/* ---------- full view: any picture, whole, with arrows ---------- */
const big = $('#big'), all = [...cards.map(c => c.pic), ...made.story.flatMap(c => [c.hero, ...c.wall]).map(c => ({c})), ...fights.map(f => ({c: f.c})), ...won.map(w => w.p), group]; let bigAt = -1, bigV = null;
function enlarge(i) { bigAt = (i + all.length) % all.length; const c = all[bigAt].c, f = $('figure', big); f.textContent = ''; const m = bigV = el(c.film ? 'video' : 'img'); if (c.film) { m.loop = m.playsInline = m.controls = true; m.muted = !snd?.on; need('p-' + c.key).then(u => m.poster = u); need('v-' + c.key).then(u => { m.src = u; m.play().catch(() => {}); }); } else { m.alt = c.cap || ''; need('p-' + c.key).then(u => m.src = u); } f.append(m, el('figcaption', '', c.line && c.cap ? `${c.cap} ${c.line}` : c.cap || '')); if (!big.open) big.showModal(); snd?.hold(true); }
all.forEach((p, i) => { if (!p.box) return; p.box.tabIndex = -1; p.box.addEventListener('click', () => enlarge(i)); p.box.title = 'Open'; }); $('.x', big).onclick = () => big.close(); $('.prev', big).onclick = () => enlarge(bigAt - 1); $('.next', big).onclick = () => enlarge(bigAt + 1); big.addEventListener('click', e => { if (e.target === big) big.close(); }); big.addEventListener('close', () => { bigV?.pause?.(); $('figure', big).textContent = ''; snd?.hold(false); wake(); }); big.addEventListener('keydown', e => { if (e.key === 'ArrowRight') enlarge(bigAt + 1); if (e.key === 'ArrowLeft') enlarge(bigAt - 1); });

/* ---------- without 3D, or when the visitor asked for less motion: the same page, lying still ---------- */
let snd = null, wake = () => {};
function plain() { body.className = 'plain' + (portrait ? ' up' : ''); $$('.cut').forEach(t => t.classList.add('on')); story.forEach((d, i) => { [made.story[i].hero, ...made.story[i].wall].forEach(c => { const p = new Pic(c); p.box.append(el('figcaption', '', c.cap)); const j = all.findIndex(q => q.c === c); all[j] = p; p.box.onclick = () => enlarge(j); d.append(p.box); }); }); capt.remove(); fights.forEach(f => { const p = new Pic(f.c, 'film'), j = all.findIndex(q => q.c === f.c); all[j] = p; p.box.onclick = () => enlarge(j); f.w.before(p.box); }); won.forEach(q => q.p.box.after(q.w)); const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { const p = e.target.pic; p.poster(); io.unobserve(e.target); } }), {rootMargin: '600px'}); [open, ...all].forEach(p => { p.box.pic = p; io.observe(p.box); }); crew.forEach(c => c.g.forEach(m => need('h-' + m.key).then(u => m.im.src = u))); if (location.hash) $(location.hash)?.scrollIntoView(); }
let G = null; if (!calm && !Q.has('plain')) try { G = stage($('#view'), {phone, portrait, wake: () => wake()}); } catch (e) { console.warn(e); } if (!G) plain(); else start();

function start() {
  body.classList.add('live');
  /* ---------- the length of every scene, in screens ---------- */
  const FN = fights.length, WN = won.length, CN = crew.length, GT = 1.6, F0 = 2.75, FS = 1.05, WT = 1.2, WS = 1.1, CS = 0.92, ORDER = ['start', 'robot', 'story', 'fight', 'won', 'team', 'end'], LEN = {start: 1.45, robot: 5.7, story: 10, fight: F0 + FN * FS + 0.1, won: WT + WN * WS + 0.15, team: CN * CS + 1.25, end: 1}, T = {}; let END = 0, H = 1, W = 1, unit = 1, keys = null, path = null; const D3 = G.world, K = 0.8;
  const BOOM = p => span(p, 0.62, 0.95), STEP = 0.42, BACK = [1.2 + 8 * STEP, 1.3 + 8 * STEP]; // when it comes apart, how long each part speaks before it is put back, and when all of it is together again
  // every chapter of the tunnel: words in the dark, the large picture, then the pictures on the walls
  let tt = 0.12; for (const c of D3.chapters) { c.t = tt; c.end = tt + 1.14 * K; let q = tt + 1.2 * K; for (const p of c.pairs) { p.t = q + 0.3 * K; p.end = p.t + 0.42 * K; q = p.end; } tt = q + 0.24 * K; } const ROAD = tt; LEN.story = ROAD + 3;
  function layout() {
    W = innerWidth; H = innerHeight; G.resize(); let t = 0; for (const k of ORDER) { T[k] = t; t += LEN[k]; } END = t; $('main').style.height = `calc(${END * 100}svh + 100svh)`; unit = $('main').offsetHeight / (END + 1);
    keys = poses(); path = road();
  }
  // the camera's way through the tunnel, the gate and the hall: [time, rho, where it looks, height, roll]
  function road() {
    const k = [], S = T.story, F = T.fight, y = portrait ? 2.35 : 2.12, a = (t, z, h = y, roll = 0) => k.push([t, D3.AZ - z, 0, h, roll]); a(S - 0.5, -2.5, 1.7); a(S, -4, 1.8);
    for (const c of D3.chapters) { a(S + c.t + 0.02, c.z + 11.5, y - 0.3); a(S + c.t + 0.46 * K, c.z + 8, y - 0.1); a(S + c.t + 0.66 * K, c.z + 6); a(S + c.end, c.z + 5.05); for (const p of c.pairs) { a(S + p.t, p.z + 5.1); a(S + p.end, p.z + 3.9); } }
    a(S + ROAD + 0.1, D3.ROAD - 6, 1.6); a(S + ROAD + 1.5, mix(D3.ROAD - 6, D3.GZ + 13, 0.48), 1.35, 0.012); a(F, D3.GZ + 13, 1.5); a(F + 0.55, D3.GZ + 8.4, 1.75); a(F + GT - 0.3, D3.GZ + 7.4, 1.9); a(F + GT + 0.15, D3.GZ - 1, 2); a(F + GT + 0.6, D3.GZ - 13, 3.4);
    D3.fights.forEach((f, i) => { const t = F + F0 + i * FS, q = D3.fights[i + 1], R = 25 - f.d; if (!i) k.push([t - 0.28, 2, f.th * 0.62, f.cy * 0.8, -0.05]); k.push([t + 0.02, R - 0.35, f.th, f.cy, 0], [t + 0.72, R + 0.45, f.th, f.cy, 0]); if (q) k.push([t + 0.88, R - 8, mix(f.th, q.th, 0.5), f.cy * 0.86, 0.055]); }); return track(k);
  }

  /* ---------- where the robot is, all through the page ---------- */
  // [time, x, y, size, yaw, pitch, light, hot rim, floor, weapon speed]
  function poses() {
    const p = portrait, k = [], R = T.robot, S = T.story, F = T.fight, O = T.won, M = T.team, E = T.end, a = (t, ...v) => k.push([t, ...v]);
    a(R - 0.55, 0.5, p ? 0.5 : 0.62, p ? 0.26 : 0.5, 0.0, 0.2, 0, 0, 0.0, 0); a(R + 0.05, 0.5, p ? 0.5 : 0.62, p ? 0.27 : 0.5, 0.35, 0.2, 0.0, 1.0, 0.5, 0); a(R + 0.55, 0.5, p ? 0.56 : 0.74, p ? 0.27 : 0.5, 0.6, 0.28, 0.75, 1, 0.8, 0.6);
    const rx = p ? 0.5 : 0.345, ry = p ? 0.53 : 0.72, rs = p ? 0.2 : 0.385; a(R + 1.05, rx, ry, rs, 0.7, 0.36, 1.35, 0.8, 0.6, 0); for (const [d, y] of [[1.75, 1.15], [2.4, 0.45], [3.0, 1.75], [3.6, 0.7], [4.5, 0.5]]) a(R + d, rx, ry, rs, y, 0.36, 1.35, 0.8, 0.6, 0); a(R + 4.95, 0.5, p ? 0.5 : 0.66, p ? 0.26 : 0.48, 0.5, 0.26, 1.2, 0.9, 0.9, 0); a(R + 5.3, 0.5, p ? 0.5 : 0.66, p ? 0.26 : 0.48, 0.9, 0.24, 1.1, 1.1, 0.9, 1);
    const q = Math.PI / 2, PI = Math.PI, lo = p ? 0.885 : 0.945, ss = p ? 0.105 : 0.17; a(S + 0.1, 0.5, lo, ss, PI, 0.2, 1.3, 0.35, 0, 1); D3.chapters.forEach((c, i) => { a(S + c.t + 0.3 * K, 0.5, lo - 0.02, ss * 1.12, PI, 0.2, 1.4, 0.35, 0, 1); a(S + c.t + 0.7 * K, 0.5, lo + 0.035, ss * 0.86, PI, 0.2, 1.3, 0.35, 0, 1); a(S + c.end, 0.5, lo + 0.035, ss * 0.86, PI, 0.2, 1.3, 0.35, 0, 1); });
    a(S + ROAD + 0.5, 0.5, p ? 0.8 : 0.86, p ? 0.17 : 0.3, PI, 0.17, 1.5, 0.4, 0, 1); a(S + ROAD + 1.4, p ? 0.5 : 0.47, p ? 0.78 : 0.84, p ? 0.18 : 0.33, PI + 0.16, 0.16, 1.5, 0.5, 0, 1); a(S + ROAD + 2.3, p ? 0.5 : 0.53, p ? 0.78 : 0.84, p ? 0.18 : 0.33, PI - 0.16, 0.16, 1.5, 0.5, 0, 1);
    a(F + 0.2, 0.5, p ? 0.8 : 0.87, p ? 0.15 : 0.26, PI, 0.18, 1.1, 0.8, 0, 1); a(F + GT - 0.3, 0.5, p ? 0.8 : 0.87, p ? 0.15 : 0.25, PI, 0.18, 1.0, 0.9, 0, 1); a(F + GT + 0.6, 0.5, p ? 0.8 : 0.88, p ? 0.15 : 0.24, PI, 0.2, 1.3, 0.6, 0, 1);
    fights.forEach((_, i) => { const t = F + F0 + i * FS, r = i % 2 ? 0.17 : 0.83, y = p ? 0.9 : 0.97, s = p ? 0.17 : 0.2, d = i % 2 ? 1 : -1; if (!i) a(t - 0.3, 0.5, p ? 0.8 : 0.92, p ? 0.18 : 0.27, Math.PI + 0.4, 0.2, 1.3, 0.6, 0, 1); a(t + 0.05, r, y, s, d * 0.75, 0.2, 1.4, 0.5, 0, 1); a(t + 0.68, r + d * 0.03, y, s, d * 0.35, 0.22, 1.4, 0.5, 0, 1); if (i < FN - 1) a(t + 0.87, 0.5, y, s * 1.12, i % 2 ? q : -q, 0.18, 1.3, 0.6, 0, 1); });
    a(O + 0.05, 0.5, p ? 0.66 : 0.86, p ? 0.27 : 0.44, 0.35, 0.24, 1.2, 1.2, 0.9, 0); a(O + WT - 0.25, 0.5, p ? 0.66 : 0.86, p ? 0.28 : 0.47, -0.35, 0.24, 1.2, 1.2, 0.9, 0); won.forEach((_, i) => { const t = O + WT + i * WS, r = p ? 0.5 : i % 2 ? 0.77 : 0.23, y = p ? 0.94 : 0.93, s = p ? 0.17 : 0.31, d = i % 2 ? -1 : 1; a(t + 0.12, r, y, s, d * 0.5, 0.26, 1.1, 0.7, 0.8, 0); a(t + 0.78, r, y, s, d * 0.8, 0.26, 1.1, 0.7, 0.8, 0); });
    crew.forEach((c, i) => { const t = M + i * CS, l = i % 2; if (c.g.length > 1) { a(t + 0.15, 0.5, 0.985, p ? 0.09 : 0.15, l ? -0.7 : 0.7, 0.2, 0.55, 1.1, 0.3, 0.7); a(t + 0.65, 0.5, 0.985, p ? 0.09 : 0.15, l ? 0.5 : -0.5, 0.2, 0.55, 1.1, 0.3, 0.7); return; } a(t + 0.15, l ? 0.88 : 0.12, 0.97, p ? 0.1 : 0.17, l ? -0.8 : 0.8, 0.2, 0.55, 1.1, 0.3, 0.7); a(t + 0.65, l ? 0.9 : 0.1, 0.97, p ? 0.1 : 0.17, l ? -1.1 : 1.1, 0.2, 0.55, 1.1, 0.3, 0.7); });
    a(E - 0.95, 1.25, 0.97, p ? 0.1 : 0.17, 1.4, 0.2, 0.5, 1, 0.3, 0.8); a(E - 0.25, 1.25, p ? 0.6 : 0.72, p ? 0.24 : 0.44, 0.2, 0.2, 0.2, 1, 0.3, 0.8); a(E + 0.45, p ? 0.5 : 0.5, p ? 0.6 : 0.7, p ? 0.27 : 0.46, -0.55, 0.24, 1.15, 1.2, 1, 1); a(E + 1, p ? 0.5 : 0.5, p ? 0.58 : 0.66, p ? 0.27 : 0.44, -0.55, 0.24, 1.15, 1.2, 1, 0.12);
    return track(k);
  }

  /* ---------- the sounds of the page ---------- */
  const cue = () => { const R = T.robot, c = [[R + 0.02, 'whoosh', 0.7], [R + 0.35, 'spinup', 0.4], [R + 0.64, 'boom', 0.85], [R + 0.64, 'scrape', 0.5]]; PARTS.forEach((_, k) => { if (k) c.push([step(k), 'tick', 0.45]); c.push([step(k) + STEP * 0.98, `place-${k % 3 + 1}`, 0.9]); }); c.push([R + 0.3, 'lamp', 0.8], [R + BACK[1] + 0.05, 'hit-1', 0.8], [R + BACK[1] + 0.12, 'spinup', 0.6]); for (const h of D3.chapters) c.push([T.story + h.t + 0.03, 'whoosh', 0.4]); for (let i = 0; i < 4; i++) c.push([T.story + ROAD + 0.5 + i * 0.62, 'heart', 0.45 + i * 0.13]); fights.forEach((_, i) => i && c.push([T.fight + F0 + i * FS - 0.13, 'hit-1', 0.75])); c.push([T.won + 0.06, 'boom', 0.8], [T.won + 0.5, 'crown', 0.7], [T.won + 0.35, 'crowd', 0.5]); won.forEach((_, i) => c.push([T.won + WT + i * WS, 'whoosh', 0.5])); crew.forEach((_, i) => c.push([T.team + i * CS + 0.1, 'lamp', 0.8])); c.push([T.team + CN * CS + 0.15, 'crowd', 0.6], [T.end + 0.1, 'spinup', 0.5], [T.end + 0.4, 'boom', 0.8], [T.end + 0.42, 'say-stand', 0.9]); return c.sort((a, b) => a[0] - b[0]); };
  const step = k => T.robot + 1.2 + k * STEP; // the part the scroll is talking about

  layout(); snd = sound(cue(), ['place-2', 'cut', 'drop', 'countdown', 'gate', 'hit-2', 'hit-1', 'boom', 'door', 'say-stand', 'say-five', 'say-name', 'heart', 'lamp']); snd.cues = cue;

  /* ---------- the choice at the start ---------- */
  let lit = -1, now = 0, cur = 0, goal = 0, chosen = false, slam = 0, voiced = 0; const enter = $('#enter');
  const choose = quick => { if (chosen) return; chosen = true; lit = quick ? 9 : 0; body.classList.add('in'); enter.inert = true; if (!quick) { snd.go('cut', 0.7); } setTimeout(() => $('#start .tag').classList.add('on'), quick ? 0 : 3500); wake(6); };
  $$('button', enter).forEach(b => b.addEventListener('click', () => { snd.set(!!b.dataset.s); choose(); }));

  /* ---------- pointing at a part ---------- */
  let aim = -1, pinned = -1, shown = -1, gx = 0, gy = 0, mx = 0, my = 0, yaw = 0, yawV = 0, drag = null, pointer = [0, 0], spin = 0.6, over = false, dirtyPick = false; const inParts = () => cur > T.robot + 1.0 && cur < T.robot + BACK[0];
  addEventListener('pointermove', e => { gx = e.clientX / innerWidth * 2 - 1; gy = e.clientY / innerHeight * 2 - 1; pointer = [e.clientX, e.clientY]; if (drag) { const d = (e.clientX - drag[0]) * (portrait ? 0.011 : 0.007); yaw += d; yawV = clamp(d / Math.max(0.008, (e.timeStamp - drag[1]) / 1000), -7, 7); drag = [e.clientX, e.timeStamp, drag[2] + Math.abs(d)]; wake(1); } else if (e.pointerType === 'mouse') dirtyPick = true; wake(0.6); }, {passive: true});
  addEventListener('pointerdown', e => { if (e.button || e.target.closest('a,button,dialog,figure')) return; if (inParts() || cur > T.end + 0.3) { drag = [e.clientX, e.timeStamp, 0]; yawV = 0; if (e.pointerType === 'mouse') { e.preventDefault(); body.classList.add('grabbing'); } } });
  const drop2 = e => { if (!drag) return; const d = drag; drag = null; body.classList.remove('grabbing'); if (d[2] < 0.03 && inParts()) { const k = G.pick(e.clientX, e.clientY); pinned = k === pinned ? -1 : k; } if (e.timeStamp - d[1] > 90) yawV = 0; wake(2); }; addEventListener('pointerup', drop2); addEventListener('pointercancel', drop2);
  dots.forEach((b, k) => { b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { over = true; aim = k; wake(1); } }); b.addEventListener('pointerleave', () => { over = false; aim = -1; dirtyPick = true; wake(1); }); b.addEventListener('focus', () => { if (b.matches(':focus-visible')) { pinned = k; wake(1); } }); b.addEventListener('blur', () => { pinned = -1; wake(1); }); b.addEventListener('click', () => { pinned = pinned === k ? -1 : k; wake(1); }); });

  const over3 = e => !e.target.closest?.('a,button,dialog,.info') && !big.open && cur > T.story && cur < T.won - 0.2 ? D3.pick(e.clientX, e.clientY) : null; let hov = 0;
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || performance.now() - hov < 90) return; hov = performance.now(); if (cur > T.story && cur < T.won) body.classList.toggle('zoom', !!over3(e)); else body.classList.remove('zoom'); }, {passive: true}); addEventListener('click', e => { const s = over3(e); if (s) { playing(false); enlarge(all.findIndex(q => q.c === s.c)); } });

  /* ---------- the crowd counts down (only heard); the jaws open on "go", or when you scroll on ---------- */
  const GO = 5.1, cd = {run: 0, open: 0, c: 0}; let jawWas = 0;
  function countdown(dt) {
    const p = cur - T.fight, a = snd.clip('countdown'); if (p < 0.3 || p > GT + 1.1) { if (cd.run && p < 0.3) { cd.run = 0; cd.open = 0; if (!a.paused) a.pause(); } if (p > GT + 1.1) { cd.run = 3; cd.open = 1; } return; }
    if (!cd.run) { cd.run = 1; cd.c = 0; cd.heard = snd.on; cd.at = performance.now(); if (snd.on) snd.go('countdown', 1); } if (cd.run === 1) { wake(1); if (cd.heard && !snd.on) cd.heard = false; if (cd.heard) cd.c = a.currentTime || 0; if (cd.heard && a.paused && performance.now() - cd.at > 1500) { cd.heard = false; cd.c = GO; } if ((cd.heard && cd.c >= GO) || p > GT - 0.2) cd.run = 2; }
    if (cd.run === 2) { wake(1); if (!cd.open) { snd.go('gate', 0.9); snd.go('boom', 0.9); snd.go('say-five', 0.95, 500); cd.said = performance.now(); G.shake(2); G.hit(0.5, 0.5, 90, 1.4); D3.kick(1.6); } cd.open = Math.min(1, cd.open + dt / 0.9); if (cd.open === 1) cd.run = 3; }
  }

  /* ---------- one moment of the page ---------- */
  const scenes = ORDER.map(k => ({k, s: $('#' + k), b: back(k), f: front(k), v: -1})), set = (e, k, v) => { if (e['_' + k] !== v) { e['_' + k] = v; e.style[k] = v; } }, vis = (e, o, extra = '') => { set(e, 'opacity', o.toFixed(3)); set(e, 'visibility', o > 0.002 ? 'visible' : 'hidden'); if (extra !== '') set(e, 'transform', extra); }, on = (e, v) => { if (e._on !== v) { e._on = v; e.classList.toggle('on', v); } };
  const xy = [0, 0]; let leadO = 1, place = 0, capO = 0, D3was = false, thudAt = 0; const thud = (n, vol, F) => { const p = performance.now(); if (n === 'lamp') { if (p - thudAt < 420) return; thudAt = p; } snd.go(n, vol); if (F && !F.side) G.hit(0.5, 0.14, 26, 0.25); wake(1.2); };
  let focusPic = null, dist = 0, lastX = null, slide = 0;
  function draw(dt) {
    const t = cur, i = scenes.findIndex(s => t < T[s.k] + LEN[s.k]); scenes.forEach(q => { const a = T[q.k], b = a + LEN[q.k], o = (q.k === 'start' ? 1 : sm(span(t, a - 0.3, a + 0.02))) * (q.k === 'end' ? 1 : 1 - sm(span(t, b - 0.32, b - 0.02))); const hid = o <= 0.002; if (hid !== q.hid) { q.hid = hid; q.s.classList.toggle('off', hid); q.b.inert = q.f.inert = hid; } if (!hid) { vis(q.b, o); vis(q.f, o); } });

    /* start */
    const p0 = t - T.start, fly = span(p0, 0.1, LEN.start), f = lit; if (t < T.robot + 0.2) { const flick = chosen ? 1 : 0.42 + 0.3 * Math.max(0, Math.sin(now * 1.1)) * (Math.random() < 0.06 ? 0.3 : 1); const done = G.plate(f, fly, now, dt, chosen ? 0.62 + 0.14 * Math.sin(now * 1.7) - fly * 0.4 : flick, mx, my); open.play(chosen); set(open.box, 'opacity', (clamp((f - 0.3) / 1.2) * (1 - sm(span(p0, 0.6, 1.1)))).toFixed(3)); set(open.box, 'transform', `scale(${(1.02 + fly * 0.25).toFixed(4)})`); if (f >= 3.15 && !slam && p0 < 0.4) { slam = 1; G.shake(2.4); G.heatHit(13); snd.go('drop', 0.9); snd.go('boom', 0.9); snd.go('say-name', 1, 550); } vis($('#start .front'), 1 - sm(span(p0, 0.05, 0.4))); }

    /* the robot */
    const pr = t - T.robot, k = keys(t), apart = PARTS.map((_, n) => { const a = BOOM(pr), b = ease(span(t, step(n) + STEP * 0.72, step(n) + STEP * 1.02)); return a <= 0 ? 0 : (a < 1 ? 1 - Math.pow(1 - a, 3) * (1 - a * 0.0) + Math.sin(a * Math.PI) * 0.12 : 1) * (1 - b); }), ap = Math.max(...apart), st = t - T.story;
    if (pr < 0.9) { const j = span(pr, 0.42, 0.62) * (1 - span(pr, 0.62, 0.7)); k[0] += Math.sin(now * 83) * 0.0025 * j; k[1] += Math.sin(now * 71) * 0.003 * j; } const w3 = path(t); if (lastX !== null && st > 0 && t < T.fight + F0) dist += (w3[0] - lastX) * 0.09; lastX = w3[0]; if (t > T.fight + F0 && lastS !== null) dist += (t - lastS) * 1.4; lastS = t;
    if (inParts() || t > T.end) { if (!drag) { yaw += yawV * dt; yawV *= Math.exp(-dt * 2.6); if (t > T.end) yaw += dt * 0.16; } } else { yaw *= Math.exp(-dt * 4); if (Math.abs(yaw) > Math.PI) yaw -= Math.sign(yaw) * Math.PI * 2; }
    spin += k[8] * dt * 30; const wn = t - T.won, robotOn = t > T.robot - 0.5; if (robotOn) G.robot({sx: k[0] + mx * 0.004, sy: k[1], size: k[2], yaw: k[3] + yaw + mx * 0.05, pitch: k[4] + my * 0.02, key: k[5] * (t < T.robot + 0.5 ? (Math.random() < 0.9 ? 1 : 0.3) : 1), rim: k[6] * (0.9 + 0.1 * Math.sin(now * 9)), floor: t < T.story ? 0 : k[7], speed: k[8], spin, dist, apart, crown: t > T.won && t < T.team - 0.1 ? span(wn, 0.28, 0.62) * (1 - 0) : -1, lift: ap > 0 && ap < 2 ? 0.235 * apart[0] + Math.sin(now * 0.8) * 0.012 * ap : 0}, now, dt);
    G.embers.uniforms.sc.value = t * 0.6; G.embers.uniforms.k.value = 0.35 + 0.65 * (t > T.fight && t < T.won ? 1.3 : 0.7);

    /* the workshop */
    { const v = sm(span(pr, 0.28, 0.62)), fl = v > 0 && v < 1 ? (Math.sin(v * 46) > -0.25 ? v : 0.1) : v, o = fl * (1 - sm(span(pr, LEN.robot - 0.4, LEN.robot - 0.02))), sh = D3.shop; sh.visible = o > 0.003 && pr > 0; D3.U.shop.value = o * (0.94 + 0.06 * Math.sin(now * 2.3)); sh.userData.bulb.color.set(0xffc68a).multiplyScalar(6 * o); sh.userData.pool.forEach(g => { g.material.opacity = 0.13 * o; }); vis(sign, span(pr, 0.2, 0.36) * (1 - span(pr, 0.66, 0.8)), `scale(${(1 + 0.25 * span(pr, 0.6, 0.8)).toFixed(3)})`); on($('.cut', sign), pr > 0.22); }

    /* the parts speak */
    if (pr > -0.3 && pr < LEN.robot) { on(inside, pr > 0.86 && pr < BACK[1]); vis(lead, span(pr, 0.84, 0.98) * (portrait ? (leadO = clamp(leadO + (shown >= 0 || pr > 1.3 ? -1 : 1) * dt * 6)) : 1 - span(pr, BACK[0] + 0.05, BACK[1] + 0.1))); const live = inParts(); if (dirtyPick && live && !over && !drag) { aim = G.pick(...pointer); dirtyPick = false; body.classList.toggle('point', aim >= 0); } if (!live) { aim = pinned = -1; if (body.classList.contains('point')) body.classList.remove('point'); }
      const auto = live ? clamp(Math.floor((t - step(0)) / STEP), 0, 7) : -1, n = aim >= 0 ? aim : pinned >= 0 ? pinned : auto; if (n !== shown) { shown = n; cards.forEach((c, q) => { on(c, q === n); on($('.cut', c), q === n); c.setAttribute('aria-hidden', String(q !== n)); c.inert = q !== n; c.pic.near(Math.abs(q - n) < 2 && n >= 0); c.pic.play(q === n); }); G.focus(n); dots.forEach((b, q) => b.classList.toggle('now', q === n)); }
      dots.forEach((b, q) => { on(b, live); if (pr > 0.6) { G.dot(q, apart[q], xy); b._x = xy[0]; b._y = xy[1]; set(b, 'transform', `translate(${xy[0].toFixed(1)}px,${xy[1].toFixed(1)}px)`); } }); on(lead2, n >= 0); if (n >= 0) { const c = $('.cut', cards[n]).getBoundingClientRect(), b = dots[n], d = portrait ? `M${b._x} ${b._y}L${b._x} ${c.top - 46}L${c.left} ${c.top - 36}` : `M${b._x} ${b._y}L${c.left - 70} ${b._y}L${c.left - 18} ${c.top + c.height / 2}`; if (lead2._d !== d) { lead2._d = d; lead2.firstChild.setAttribute('d', d); } } } else if (shown >= 0) { shown = -1; G.focus(-1); cards.forEach(c => c.pic.near(false)); }

    /* the tunnel, the gate and the hall */
    focusPic = shown >= 0 && cards[shown].pic.film ? cards[shown].pic : null; const pf = t - T.fight; countdown(dt); const inside3 = t > T.story - 0.32 && t < T.won; place = 0;
    if (t > T.story - 1.6 && t < T.won + 0.3) {
      const z = D3.AZ - Math.cos(w3[1]) * w3[0], open3 = new Set(); let L = Math.floor(-z / 2.5) + 2, cap = null; if (st < 0.02) L = 0;
      D3.chapters.forEach((c, i) => { const u = (st - c.t) / K, near = st > c.t - 1.6 && st < c.pairs.at(-1).end + 0.5; const h = st > c.t + 0.45 * K && st < c.end && pf < 0; near ? c.hero.s.near(true) : c.hero.s.free(); c.hero.s.play(h); if (h) { open3.add(c.hero); L = Math.ceil(-c.z / 2.5) + 2; focusPic = c.hero.s; cap = [c.hero.s.c.cap]; }
        for (const p of c.pairs) { const v = st > p.t - 0.34 * K && z > p.z + 1.5 && st < p.end + 0.3; p.f.forEach(f => { near ? f.s.near(true) : f.s.free(); f.s.play(v); if (v) open3.add(f); }); if (v) { L = Math.max(L, Math.ceil(-p.z / 2.5) + 2); cap = p.f.map(f => f.s.c.cap); const l = p.f.map(f => f.s).filter(q => q.film); focusPic = l[st > p.t + 0.2 * K ? l.length - 1 : 0] || null; } }
        const o = span(u, -0.04, 0.05) * (1 - sm(span(u, 0.38, 0.5))); vis(story[i], o, `translate(-50%,-50%) scale(${(0.96 + 0.05 * span(u, 0, 0.38) + 0.7 * Math.pow(span(u, 0.36, 0.5), 2)).toFixed(4)})`); on($('.cut', story[i]), u > -0.02 && u < 0.6); });
      if (st > ROAD) L = Math.floor(-z / 2.5) + 3 + Math.round(3 * span(st, ROAD, ROAD + 1)); if (pf > 0.1) L += 6; const key = cap ? cap.join('|') : ''; if (key !== capt._k) { capt._k = key; if (cap) { capt.classList.toggle('two', cap.length > 1); [...capt.children].forEach((e, i) => { e.textContent = cap[i] || ''; }); } } vis(capt, capO += ((cap ? 1 : 0) - capO) * (1 - Math.exp(-dt * 9)));
      D3.U.red.value = span(st, ROAD + 1.2, LEN.story) * (0.55 + 0.45 * Math.pow(Math.max(0, Math.sin(now * 3.3)), 6)); const o = cd.open ? ease(cd.open) : 0, hallOn = (pf > GT - 0.3 ? 1 : 0) * span(cd.open, 0.1, 0.8) * (1 - 0); D3.U.base.value = 0.045 * span(st, -0.3, 0.1); G.embers.uniforms.k.value = 0.9;
      D3.step({rho: w3[0], th: w3[1], y: w3[2], roll: w3[3], L, open: o, hallOn, on: open3, mx, my}, now, dt, thud); if (inside3) place = 1 - sm(span(t, T.won - 0.34, T.won - 0.04));
      vis(gate, sm(span(pf, 0.12, 0.35)) * (1 - span(cd.open, 0, 0.3)) * (pf > GT + 0.3 ? 0 : 1)); on($('.cut', gate), pf > 0.16);
      fights.forEach((q, n) => { const s = D3.fights[n].s, u = (pf - F0) / FS - n; if (pf > -3) s.poster(); s.near(pf > GT - 1 && u > -2.6 && u < 1.6); s.play(u > -1.9 && u < 1.4 && (pf > GT)); s.light(u > -0.3 && u < 0.86 ? 1 : 0.42); const w = span(u, -0.02, 0.1) * (1 - span(u, 0.7, 0.8)); vis(q.w, w); on($('.cut', q.w), w > 0.05); if (u > -0.14 && u < 0.84) focusPic = s; if (u >= -0.05 && !q.hit) { q.hit = 1; if (u < 0.3) { G.shake(1.4); D3.kick(1.1); G.hit(n % 2 ? 0.2 : 0.8, 0.9, 70, 0.8); } } if (u < -0.2) q.hit = 0; });
    } else if (D3was) { D3.flaps.forEach(f => f.s.free()); D3.fights.forEach(f => f.s.free()); } D3was = t > T.story - 1.6 && t < T.won + 0.3;

    /* awards */
    { const o = span(wn, 0.02, 0.12) * (1 - sm(span(wn, WT - 0.3, WT - 0.04))); vis(home, o, `scale(${(1 + 0.05 * span(wn, 0, WT - 0.3) + 1.6 * Math.pow(span(wn, WT - 0.32, WT), 2)).toFixed(4)})`); on(home, wn > 0.03 && wn < WT); vis(rays, sm(span(wn, 0.05, 0.4)) * (1 - 0.72 * sm(span(wn, WT - 0.3, WT + 0.1))) * (1 - sm(span(t, T.team - 0.35, T.team - 0.05)))); vis(ghost, 0.085 * sm(span(wn, WT - 0.1, WT + 0.25)), `translateX(${(12 - 9 * (wn - WT)).toFixed(2)}vw)`); }
    if (wn > -0.6 && wn < LEN.won + 0.1) won.forEach((q, n) => { const u = (wn - WT) / WS - n, v = sm(span(u, -0.06, 0.16)), g = n < WN - 1 ? sm(span(u, 0.82, 1.02)) : 0, d = n % 2 ? -1 : 1, o = v * (1 - g); if (u > -1.2) q.p.poster(); vis(q.p.box, o, `translate(${portrait ? '-50%' : '0'},-50%) translateX(${((1 - v) * 12 * d - g * 12 * d).toFixed(2)}vw)`); vis(q.w, o); on($('.cut', q.w), v > 0.35); }); else if (wn > -2.5 && wn < 0) won[0].p.poster();

    /* the team: a lamp finds them one after the other */
    const tm = t - T.team; if (tm > -1) { crew.forEach((c, n) => { const u = tm / CS - n; if (u > -2 && !c.asked) { c.asked = 1; c.g.forEach(m => need('h-' + m.key).then(s => { if (!m.own) m.im.onload = () => look(m.im); m.im.src = s; })); } const v = span(u, 0.08, 0.2), g = span(u, 0.84, 1.0), fl = v > 0 && v < 1 ? (Math.sin(v * 40) > -0.2 ? v : 0.08) : v; vis(c.set, fl * (1 - g), `translate3d(${((n % 2 ? -1 : 1) * ((1 - sm(span(u, 0, 0.35))) * 5 - g * 5)).toFixed(2)}vw,0,0)`); $$('.cut', c.set).forEach(q => on(q, v >= 0.6)); c.set.classList.toggle('awake', v >= 1); }); body.style.setProperty('--lx', (mx * 5).toFixed(1) + 'px'); body.style.setProperty('--ly', (my * 4).toFixed(1) + 'px'); const u = tm - CN * CS; if (u > -1.5) group.poster(); vis(group.box, sm(span(u, 0.05, 0.4)), `translate(-50%,-50%) scale(${(1.08 - 0.08 * ease(span(u, 0.05, 0.9))).toFixed(4)})`); }

    /* the end */
    const pe = t - T.end; if (pe > -0.6) { on($('.giant'), pe > 0.3); vis($('footer'), sm(span(pe, 0.7, 0.92))); $('.footer-name').classList.toggle('rise-in', pe > 0.8); }
    body.classList.toggle('grab', inParts() || pe > 0.35); $('#hint').classList.toggle('on', chosen && lit > 4 && t < 0.15);
    // sparks where it cuts
    if (Math.abs(goal - cur) > 0.002) { if (st > 0.05 && t < T.fight + F0 && Math.random() < 0.5) for (const d of [-1, 1]) G.spray(k[0] + d * k[2] * 0.26, k[1] - 0.004, d * 0.6, 0.5, phone ? 1 : 2); if (t > T.fight + F0 && t < T.won - 0.2 && Math.random() < 0.6) G.spray(k[0], k[1] - 0.02, (Math.random() - 0.5) * 2, 0.9, 4); }
    G.draw(t < T.robot + 0.02, robotOn && t > T.robot - 0.45, place);
  }
  let lastS = null;

  /* ---------- menu, sound, and the one film that is heard ---------- */
  const NAV = {start: 0, robot: () => T.robot + 1.15, story: () => T.story + 0.1, fight: () => T.fight + 0.02, won: () => T.won + 0.6, team: () => T.team + 0.4, end: () => END}, navT = k => typeof NAV[k] === 'function' ? NAV[k]() : 0; let mark = '';
  function status() {
    const t = cur, id = ORDER.filter(k => t >= T[k] - 0.15).at(-1), m = id === 'end' ? 'team' : id; if (m !== mark) { mark = m; $$('#nav a').forEach(a => a.hash === '#' + m ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); } body.style.setProperty('--p', (t / END).toFixed(4)); body.dataset.at = id; if (t > 0.12 && !chosen) choose(true);
    const pf = t - T.fight; snd.under(made.voice.a && pf > GT && t < T.won + 0.2 && cd.open > 0.6 && performance.now() - (cd.said || 0) > 4300 ? {key: made.voice.a, name: 'commentators'} : null, 0.85); let s = focusPic; if (chosen && t < 0.35 && lit > 2.9) s = open; snd.film(s && s.film && s.c.a && !(cd.run === 1 && cd.heard) && performance.now() - (cd.said || 0) > 4300 ? {key: s.c.a, name: s.c.slot || s.c.cap, low: s.c.talk ? 0 : 0.25, at: () => s.v ? s.v.currentTime : 0} : null, s === open ? 0.6 : 0.9, null);
    snd.music(id, {start: chosen ? clamp((lit - 1) / 3) : 0, gate: id === 'fight' && cd.run < 2, deep: id === 'story' ? clamp((t - T.story) / LEN.story) : 0}); if (id === 'fight' && cd.run < 2 && pf > -0.1 && !cd.beat) { cd.beat = 1; if (!cd.run) snd.go('heart', 0.9); } if (pf < -0.2) cd.beat = 0;
  }

  /* ---------- the loop: it rests when nothing moves ---------- */
  let last = 0, raf = 0, awake = 0, slow = 0, count = 0, auto = false, autoY = 0; const read = () => clamp(scrollY / unit, 0, END);
  wake = (s = 1.2) => { awake = Math.max(awake, performance.now() + s * 1000); if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };
  function loop(ms) {
    raf = 0; if (document.hidden) return; const raw = last ? (ms - last) / 1000 : 0.016, dt = clamp(raw, 0.001, 0.05); last = ms; raf = requestAnimationFrame(loop); const busy = ms < awake || Math.abs(goal - cur) > 0.0004 || G.shaking || G.sparks.live || G.sparksP.live || auto; if (!busy && count++ % 2) return; // at rest: half speed is enough for the slow breathing light
    now += dt * (busy ? 1 : 2); if (auto) { autoY += dt * unit * pace(); if (autoY >= END * unit) playing(false); scrollTo(0, autoY); goal = read(); } if (chosen && lit < 9) lit += dt; mx += (gx - mx) * (1 - Math.exp(-dt * 4)); my += (gy - my) * (1 - Math.exp(-dt * 4)); const prev = cur; cur += (goal - cur) * (1 - Math.exp(-dt * 7.5)); if (Math.abs(goal - cur) < 0.0003) cur = goal; snd.step(prev, cur); draw(dt); G.settle(dt); status(); if (Q.has('t')) (window.__f ||= []).push(raw * 1000);
    if (raw > 0.026) slow++; else slow = Math.max(0, slow - 0.5); if (slow > 45) { slow = -200; G.slower(); }
  }
  // "Play" scrolls by itself, slower where there is something to read. Any touch gives the page back
  const pace = () => { const t = cur; if (t < T.robot) return lit < 4.6 ? 0 : 0.34; if (t < T.story) return t < T.robot + 1 ? 0.4 : t < T.robot + BACK[0] ? 0.085 : 0.3; if (t < T.story + ROAD) return 0.17; if (t < T.fight) return 0.28; if (t < T.fight + GT) return cd.run === 1 && cd.heard ? 0.03 : 0.25; if (t < T.won) return 0.22; if (t < T.end) return 0.24; return 0.3; };
  const playing = v => { if (v === auto) return; auto = v; autoY = scrollY; const b = $('#play'); b.textContent = v ? 'Pause' : 'Play'; b.setAttribute('aria-pressed', String(v)); body.classList.toggle('auto', v); wake(); }; $('#play').onclick = () => { if (!chosen) { snd.set(true); choose(); } if (cur > END - 0.05) { jump(0); } playing(!auto); }; for (const e of ['wheel', 'touchstart', 'keydown']) addEventListener(e, q => { if (auto && !q.target.closest?.('#tools')) playing(false); }, {passive: true});
  const jump = t => { scrollTo(0, t * unit); goal = t; if (Math.abs(t - cur) > 1.2) { cur = t; lastX = lastS = null; } wake(2); }; $$('#nav a, #brand').forEach(a => a.addEventListener('click', e => { e.preventDefault(); playing(false); if (!chosen) choose(true); jump(navT(a.hash.slice(1))); history.replaceState(null, '', a.hash); }));
  addEventListener('scroll', () => { goal = read(); wake(1.5); }, {passive: true}); let rz = 0, lw = innerWidth; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (phone && innerWidth === lw && Math.abs(innerHeight - H) < 130) return; if (tall() !== portrait) return location.reload(); lw = innerWidth; const c = cur; layout(); snd.recue(cue()); cur = goal = Math.min(c, END); scrollTo(0, cur * unit); wake(); }, 150); }); document.addEventListener('visibilitychange', () => { all.forEach(p => p.play?.(p.on)); D3.shots.forEach(p => p.play(p.on)); wake(); });
  $('#view').addEventListener('webglcontextlost', e => { e.preventDefault(); location.search = '?plain'; });
  Promise.all([G.ready, open.poster(), document.fonts.ready]).then(async () => { layout(); snd.recue(cue()); open.near(true); await G.compile(); if (location.hash && NAV[location.hash.slice(1)] && scrollY < 5) scrollTo(0, navT(location.hash.slice(1)) * unit); goal = cur = read(); if (cur > 0.3) choose(true); body.classList.remove('loading'); wake(3); window.__s = {T, D3, cd, K, GT, F0, FS, WT, WS, ROAD, step, get focus() { return focusPic; }, LEN, get END() { return END; }, get cur() { return cur; }, jump, get unit() { return unit; }, G, choose, snd}; });
}
