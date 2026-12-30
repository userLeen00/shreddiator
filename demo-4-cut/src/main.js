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

const inside = title(['LOOK INSIDE.']), info = el('div', 'info'), lead = el('div', 'lead'); lead.append(inside, P(matchMedia('(hover: hover)').matches ? 'Point at a part. It will tell you what it does.' : 'Tap a part. It will tell you what it does.')); front('robot').append(lead, info);
const cards = PARTS.map((p, k) => { const c = el('article', 'card'); c.append(title([p.name], 'h3')); p.facts.forEach(([a, b]) => { const d = el('p', 'fact'); d.append(el('b', '', a), document.createTextNode(' ' + b)); c.append(d); }); info.append(c); return c; });
const lead2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lead2.id = 'thread'; lead2.innerHTML = '<path/>'; lead2.setAttribute('aria-hidden', 'true');
const dots = PARTS.map((p, k) => { const b = el('button', 'dot'); b.type = 'button'; b.setAttribute('aria-label', p.name.toLowerCase()); return b; }); front('robot').append(lead2, ...dots);

const reel = el('div', 'reel'), chapters = []; back('story').append(reel); made.story.forEach((c, i) => { const h = el('div', 'chapter'); h.append(title(c.title), P(c.line)); reel.append(h); const pics = c.pics.map(q => { const p = new Pic(q); p.box.append(el('figcaption', '', q.cap)); reel.append(p.box); return p; }); chapters.push({h, pics}); });
const shots = chapters.flatMap(c => c.pics), seam = el('div', 'seam'); seam.append(el('i')); back('story').append(seam);

const jaws = [1, -1].map(s => { const d = el('div', 'jaw ' + (s > 0 ? 'top' : 'low')); d.append(el('i')); d.setAttribute('aria-hidden', 'true'); return d; }), gate = el('div', 'gate'); gate.append(title(['THE FIGHT.']), P('RoboFight. 3 April 2026.')); front('fight').append(...jaws, gate);
const fights = made.fights.map((c, i) => { const p = new Pic(c, 'film'), w = el('div', 'words ' + (i % 2 ? 'right' : 'left')); w.append(title([c.cap], 'h3'), P(c.line)); back('fight').append(p.box); front('fight').append(w); return {p, w}; });
$('#fight').prepend(el('h2', 'sr', 'The fight'));

const won = made.awards.map((c, i) => { const p = new Pic(c, 'prize'), w = el('div', 'words ' + (i % 2 ? 'right' : 'left')); w.append(title(c.title, 'h3')); if (c.small) w.append(el('p', 'small', c.small)); w.append(P(c.cap)); back('won').append(p.box); front('won').append(w); return {p, w}; }); $('#won').prepend(el('h2', 'sr', 'Awards'));

$('#team').prepend(el('h2', 'sr', 'The team')); const crew = made.team.map(g => { const set = el('div', 'crew n' + g.length); g.forEach(m => { const d = el('div', 'one'), fig = el('div', 'body ' + (m.own ? 'own' : 'hood')), im = el('img'); im.alt = ''; fig.append(im); if (!m.own) { const e = el('div', 'eyes'); e.append(el('i'), el('i')); fig.append(e); } const t = el('div', 'who'); t.append(title(m.name, 'h3')); if (m.role || g.length > 1) t.append(P(m.role || '')); d.append(fig, t); set.append(d); m.im = im; }); { const l = $$('.cut', set), n = Math.max(...l.map(x => +x.style.getPropertyValue('--long'))); if (n) l.forEach(x => x.style.setProperty('--long', n)); } back('team').append(set); return {set, g}; });
const group = new Pic(made.group, 'group'); group.box.append(el('figcaption', '', made.group.cap)); back('team').append(group.box);

back('end').append(title(['ONLY ONE', 'WILL STAND.'], 'h2', 'giant')); { const c = el('footer'); c.append(el('p', 'credit', 'HTU Hackerspace, Amman. Website by Leen Shannak.')); const n = el('div', 'footer-name', 'Leen Shannak'); n.setAttribute('aria-hidden', 'true'); c.append(n); front('end').append(c); }

// finds the dark opening of a hood, so that the eyes sit exactly in it
function look(im) { try { const w = 100, h = 125, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', {willReadFrequently: true}); g.drawImage(im, 0, 0, w, h); const d = g.getImageData(0, 30, w, 5).data; let a = w, b = 0; for (let y = 0; y < 5; y++) for (let x = 30; x < 70; x++) { const i = (y * w + x) * 4; if (d[i + 3] > 200 && d[i] + d[i + 1] + d[i + 2] < 70) { a = Math.min(a, x); b = Math.max(b, x + 1); } } if (b - a > 6 && b - a < 26) { const s = im.parentNode.style; s.setProperty('--ex', (a + b) / 2 + '%'); s.setProperty('--ew', (b - a) * 0.72 + '%'); } } catch {} }

/* ---------- full view: any picture, whole, with arrows ---------- */
const big = $('#big'), all = [...shots, ...fights.map(f => f.p), ...won.map(w => w.p), group]; let bigAt = -1, bigV = null;
function enlarge(i) { bigAt = (i + all.length) % all.length; const c = all[bigAt].c, f = $('figure', big); f.textContent = ''; const m = bigV = el(c.film ? 'video' : 'img'); if (c.film) { m.loop = m.playsInline = m.controls = true; m.muted = !snd?.on; need('p-' + c.key).then(u => m.poster = u); need('v-' + c.key).then(u => { m.src = u; m.play().catch(() => {}); }); } else { m.alt = c.cap || ''; need('p-' + c.key).then(u => m.src = u); } f.append(m, el('figcaption', '', c.line && c.cap ? `${c.cap} ${c.line}` : c.cap || '')); if (!big.open) big.showModal(); snd?.hold(true); }
all.forEach((p, i) => { p.box.tabIndex = -1; p.box.addEventListener('click', () => enlarge(i)); p.box.title = 'Open'; }); $('.x', big).onclick = () => big.close(); $('.prev', big).onclick = () => enlarge(bigAt - 1); $('.next', big).onclick = () => enlarge(bigAt + 1); big.addEventListener('click', e => { if (e.target === big) big.close(); }); big.addEventListener('close', () => { bigV?.pause?.(); $('figure', big).textContent = ''; snd?.hold(false); wake(); }); big.addEventListener('keydown', e => { if (e.key === 'ArrowRight') enlarge(bigAt + 1); if (e.key === 'ArrowLeft') enlarge(bigAt - 1); });

/* ---------- without 3D, or when the visitor asked for less motion: the same page, lying still ---------- */
let snd = null, wake = () => {};
function plain() { body.className = 'plain' + (portrait ? ' up' : ''); $$('.cut').forEach(t => t.classList.add('on')); [...fights, ...won].forEach(q => q.p.box.after(q.w)); const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { const p = e.target.pic; p.poster(); io.unobserve(e.target); } }), {rootMargin: '600px'}); [open, ...all].forEach(p => { p.box.pic = p; io.observe(p.box); }); crew.forEach(c => c.g.forEach(m => need('h-' + m.key).then(u => m.im.src = u))); if (location.hash) $(location.hash)?.scrollIntoView(); }
let G = null; if (!calm && !Q.has('plain')) try { G = stage($('#view'), {phone, portrait}); } catch (e) { console.warn(e); } if (!G) plain(); else start();

function start() {
  body.classList.add('live');
  /* ---------- the length of every scene, in screens ---------- */
  const FN = fights.length, WN = won.length, CN = crew.length, F0 = 1.55, FS = 1.05, WS = 1.1, CS = 0.92, ORDER = ['start', 'robot', 'story', 'fight', 'won', 'team', 'end'], LEN = {start: 1.45, robot: 5.1, story: 10, fight: F0 + FN * FS + 0.1, won: WN * WS + 0.15, team: CN * CS + 1.25, end: 1}, T = {}; let END = 0, H = 1, W = 1, unit = 1, run = 1, keys = null; const drop = [0.32, 1.02], lineY = portrait ? 0.86 : 0.93;
  const BOOM = p => span(p, 0.62, 0.95), BACK = [3.75, 4.55]; // when it comes apart, and when it is put together again
  function layout() {
    W = innerWidth; H = innerHeight; G.resize(); run = Math.max(1, reel.scrollWidth - W); LEN.story = run / (H * (portrait ? 1.05 : 1.6)) + 0.5; let t = 0; for (const k of ORDER) { T[k] = t; t += LEN[k]; } END = t; $('main').style.height = `calc(${END * 100}svh + 100svh)`; unit = $('main').offsetHeight / (END + 1);
    chapters.forEach(c => { c.x = c.h.offsetLeft + c.h.offsetWidth / 2; c.pics.forEach(p => { p.x = p.box.offsetLeft + p.box.offsetWidth / 2; p.hw = p.box.offsetWidth / 2; }); }); keys = poses();
  }
  const storyX = p => run * clamp(p / (LEN.story - 0.5)), storyT = x => T.story + clamp((x - W / 2) / run) * (LEN.story - 0.5); // a place on the row -> its moment

  /* ---------- where the robot is, all through the page ---------- */
  // [time, x, y, size, yaw, pitch, light, hot rim, floor, weapon speed]
  function poses() {
    const p = portrait, k = [], R = T.robot, S = T.story, F = T.fight, O = T.won, M = T.team, E = T.end, a = (t, ...v) => k.push([t, ...v]);
    a(R - 0.55, 0.5, p ? 0.5 : 0.62, p ? 0.26 : 0.5, 0.0, 0.2, 0, 0, 0.0, 0); a(R + 0.05, 0.5, p ? 0.5 : 0.62, p ? 0.27 : 0.52, 0.35, 0.2, 0.0, 1.0, 0.5, 0); a(R + 0.55, 0.5, p ? 0.5 : 0.62, p ? 0.27 : 0.52, 0.6, 0.28, 0.75, 1, 0.8, 0.6);
    const rx = p ? 0.5 : 0.345, ry = p ? 0.45 : 0.64, rs = p ? 0.2 : 0.385; a(R + 1.05, rx, ry, rs, 0.7, 0.36, 1.35, 0.8, 0.6, 0); for (const [d, y] of [[1.75, 1.15], [2.45, 0.45], [2.95, 1.95], [3.45, 0.6], [3.7, 0.6]]) a(R + d, rx, ry, rs, y, 0.36, 1.35, 0.8, 0.6, 0); a(R + 4.55, rx, p ? 0.5 : 0.68, p ? 0.26 : 0.46, 0.9, 0.26, 1, 0.9, 0.9, 0); a(R + 4.85, rx, p ? 0.5 : 0.68, p ? 0.26 : 0.46, 1.2, 0.24, 1, 1, 0.9, 1);
    const q = Math.PI / 2, ss = p ? 0.12 : 0.175; a(S + 0.12, p ? 0.2 : 0.14, lineY, ss, q, 0.16, 0.9, 1, 0.0, 1); a(S + 0.6, p ? 0.24 : 0.16, lineY, ss, q, 0.16, 0.9, 1, 0, 1); a(S + LEN.story * 0.5, p ? 0.5 : 0.46, lineY, ss, q - 0.12, 0.17, 0.95, 1, 0, 1); a(F - 0.5, p ? 0.8 : 0.82, lineY, ss, q, 0.16, 0.9, 1, 0, 1);
    a(F + 0.2, 0.5, p ? 0.72 : 0.84, p ? 0.14 : 0.24, Math.PI, 0.2, 0.25, 1.1, 0.3, 1); a(F + 0.75, 0.5, p ? 0.68 : 0.8, p ? 0.12 : 0.2, Math.PI, 0.22, 0.1, 1.2, 0.3, 1);
    fights.forEach((_, i) => { const t = F + F0 + i * FS, r = i % 2 ? 0.17 : 0.83, y = p ? 0.9 : 0.95, s = p ? 0.17 : 0.27, d = i % 2 ? 1 : -1; if (!i) a(t - 0.3, 0.5, p ? 0.8 : 0.9, p ? 0.2 : 0.36, Math.PI + 0.4, 0.25, 0.5, 1.3, 0.3, 1); a(t + 0.05, r, y, s, d * 0.75, 0.2, 0.85, 1.3, 0.35, 1); a(t + 0.68, r + d * 0.03, y, s, d * 0.35, 0.22, 0.85, 1.3, 0.35, 1); if (i < FN - 1) a(t + 0.87, 0.5, y, s * 1.12, i % 2 ? q : -q, 0.18, 0.6, 1.5, 0.3, 1); });
    won.forEach((_, i) => { const t = O + i * WS, r = p ? 0.5 : i % 2 ? 0.77 : 0.23, y = p ? 0.94 : 0.93, s = p ? 0.17 : 0.31, d = i % 2 ? -1 : 1; a(t + (i ? 0.12 : 0.02), r, y, s, d * 0.5, 0.26, 1.1, 0.7, 0.8, 0); a(t + 0.78, r, y, s, d * 0.8, 0.26, 1.1, 0.7, 0.8, 0); });
    crew.forEach((c, i) => { const t = M + i * CS, l = i % 2; if (c.g.length > 1) { a(t + 0.15, 0.5, 0.985, p ? 0.09 : 0.15, l ? -0.7 : 0.7, 0.2, 0.55, 1.1, 0.3, 0.7); a(t + 0.65, 0.5, 0.985, p ? 0.09 : 0.15, l ? 0.5 : -0.5, 0.2, 0.55, 1.1, 0.3, 0.7); return; } a(t + 0.15, l ? 0.88 : 0.12, 0.97, p ? 0.1 : 0.17, l ? -0.8 : 0.8, 0.2, 0.55, 1.1, 0.3, 0.7); a(t + 0.65, l ? 0.9 : 0.1, 0.97, p ? 0.1 : 0.17, l ? -1.1 : 1.1, 0.2, 0.55, 1.1, 0.3, 0.7); });
    a(E - 0.95, 1.25, 0.97, p ? 0.1 : 0.17, 1.4, 0.2, 0.5, 1, 0.3, 0.8); a(E - 0.25, 1.25, p ? 0.6 : 0.72, p ? 0.24 : 0.44, 0.2, 0.2, 0.2, 1, 0.3, 0.8); a(E + 0.45, p ? 0.5 : 0.5, p ? 0.6 : 0.7, p ? 0.27 : 0.46, -0.55, 0.24, 1.15, 1.2, 1, 1); a(E + 1, p ? 0.5 : 0.5, p ? 0.58 : 0.66, p ? 0.27 : 0.44, -0.55, 0.24, 1.15, 1.2, 1, 0.12);
    return track(k);
  }

  /* ---------- the sounds of the page ---------- */
  const cue = () => { const R = T.robot, c = [[R + 0.02, 'whoosh', 0.7], [R + 0.35, 'spinup', 0.4], [R + 0.64, 'boom', 0.85], [R + 0.64, 'scrape', 0.5]]; PARTS.forEach((_, k) => { if (k) c.push([step(k), 'tick', 0.5]); c.push([R + BACK[0] + 0.05 + k * 0.09, `place-${k % 3 + 1}`, 0.9]); }); c.push([R + BACK[1] + 0.05, 'hit-1', 0.8], [R + BACK[1] + 0.12, 'spinup', 0.6]); chapters.forEach((h, i) => c.push([storyT(h.x) - 0.25, i % 2 ? 'weld' : 'hit-2', 0.55])); fights.forEach((_, i) => i && c.push([T.fight + F0 + i * FS - 0.13, 'hit-1', 0.75])); c.push([T.won - 0.05, 'boom', 0.6], [T.won + 0.5, 'crown', 0.7], [T.won + 0.35, 'crowd', 0.5]); won.forEach((_, i) => i && c.push([T.won + i * WS, 'whoosh', 0.5])); crew.forEach((_, i) => c.push([T.team + i * CS + 0.1, 'lamp', 0.8])); c.push([T.team + CN * CS + 0.15, 'crowd', 0.6], [T.end + 0.1, 'spinup', 0.5], [T.end + 0.4, 'boom', 0.8], [T.end + 0.42, 'say-stand', 0.9]); return c.sort((a, b) => a[0] - b[0]); };
  const step = k => T.robot + 1.12 + k * 0.32; // the part the scroll is talking about

  layout(); snd = sound(cue(), ['cut', 'drop', 'countdown', 'gate', 'hit-2', 'hit-1', 'boom', 'door', 'say-stand', 'say-five', 'say-name', 'heart', 'lamp']); snd.cues = cue;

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

  /* ---------- the crowd counts down (only heard); the jaws open on "go", or when you scroll on ---------- */
  const GO = 5.1, cd = {run: 0, open: 0, c: 0}; let jawWas = 0;
  function countdown(dt) {
    const p = cur - T.fight, a = snd.clip('countdown'); if (p < 0.55 || p > F0 + 1) { if (cd.run && p < 0.55) { cd.run = 0; cd.open = 0; if (!a.paused) a.pause(); } if (p > F0 + 1) { cd.run = 3; cd.open = 1; } return; }
    if (!cd.run) { cd.run = 1; cd.c = 0; cd.heard = snd.on; cd.at = performance.now(); if (snd.on) snd.go('countdown', 1); } if (cd.run === 1) { wake(1); if (cd.heard && !snd.on) cd.heard = false; if (cd.heard) cd.c = a.currentTime || 0; if (cd.heard && a.paused && performance.now() - cd.at > 1500) { cd.heard = false; cd.c = GO; } if ((cd.heard && cd.c >= GO) || p > F0 - 0.28) cd.run = 2; }
    if (cd.run === 2) { wake(1); if (!cd.open) { snd.go('gate', 0.9); snd.go('boom', 0.9); snd.go('say-five', 0.95, 500); cd.said = performance.now(); G.shake(2); G.hit(0.5, 0.5, 90, 1.4); } cd.open = Math.min(1, cd.open + dt / 0.75); if (cd.open === 1) cd.run = 3; }
  }

  /* ---------- one moment of the page ---------- */
  const scenes = ORDER.map(k => ({k, s: $('#' + k), b: back(k), f: front(k), v: -1})), set = (e, k, v) => { if (e['_' + k] !== v) { e['_' + k] = v; e.style[k] = v; } }, vis = (e, o, extra = '') => { set(e, 'opacity', o.toFixed(3)); set(e, 'visibility', o > 0.002 ? 'visible' : 'hidden'); if (extra !== '') set(e, 'transform', extra); }, on = (e, v) => { if (e._on !== v) { e._on = v; e.classList.toggle('on', v); } };
  const xy = [0, 0]; let focusPic = null, dist = 0, lastX = null, slide = 0;
  function draw(dt) {
    const t = cur, i = scenes.findIndex(s => t < T[s.k] + LEN[s.k]); scenes.forEach(q => { const a = T[q.k], b = a + LEN[q.k], o = (q.k === 'start' ? 1 : sm(span(t, a - 0.3, a + 0.02))) * (q.k === 'end' ? 1 : 1 - sm(span(t, b - 0.32, b - 0.02))); const hid = o <= 0.002; if (hid !== q.hid) { q.hid = hid; q.s.classList.toggle('off', hid); q.b.inert = q.f.inert = hid; } if (!hid) { vis(q.b, o); vis(q.f, o); } });

    /* start */
    const p0 = t - T.start, fly = span(p0, 0.1, LEN.start), f = lit; if (t < T.robot + 0.2) { const flick = chosen ? 1 : 0.42 + 0.3 * Math.max(0, Math.sin(now * 1.1)) * (Math.random() < 0.06 ? 0.3 : 1); const done = G.plate(f, fly, now, dt, chosen ? 0.62 + 0.14 * Math.sin(now * 1.7) - fly * 0.4 : flick, mx, my); open.play(chosen); set(open.box, 'opacity', (clamp((f - 0.3) / 1.2) * (1 - sm(span(p0, 0.6, 1.1)))).toFixed(3)); set(open.box, 'transform', `scale(${(1.02 + fly * 0.25).toFixed(4)})`); if (f >= 3.15 && !slam && p0 < 0.4) { slam = 1; G.shake(2.4); G.heatHit(13); snd.go('drop', 0.9); snd.go('boom', 0.9); snd.go('say-name', 1, 550); } vis($('#start .front'), 1 - sm(span(p0, 0.05, 0.4))); }

    /* the robot */
    const pr = t - T.robot, k = keys(t), apart = PARTS.map((_, n) => { const a = BOOM(pr), b = span(pr, BACK[0] + n * 0.09, BACK[0] + 0.1 + n * 0.09); return a <= 0 ? 0 : (a < 1 ? 1 - Math.pow(1 - a, 3) * (1 - a * 0.0) + Math.sin(a * Math.PI) * 0.12 : 1) * (1 - b * b); }), ap = Math.max(...apart), st = t - T.story;
    if (pr < 0.9) { const j = span(pr, 0.42, 0.62) * (1 - span(pr, 0.62, 0.7)); k[0] += Math.sin(now * 83) * 0.0025 * j; k[1] += Math.sin(now * 71) * 0.003 * j; } if (lastX !== null && st > 0 && t < T.fight) { const d = storyX(st) - lastX; dist += d / H * 1.5; } lastX = storyX(st); if (t > T.fight && lastS !== null) dist += (t - lastS) * 1.4; lastS = t;
    if (inParts() || t > T.end) { if (!drag) { yaw += yawV * dt; yawV *= Math.exp(-dt * 2.6); if (t > T.end) yaw += dt * 0.16; } } else { yaw *= Math.exp(-dt * 4); if (Math.abs(yaw) > Math.PI) yaw -= Math.sign(yaw) * Math.PI * 2; }
    spin += k[8] * dt * 30; const wn = t - T.won, robotOn = t > T.robot - 0.5; if (robotOn) G.robot({sx: k[0] + mx * 0.004, sy: k[1], size: k[2], yaw: k[3] + yaw + mx * 0.05, pitch: k[4] + my * 0.02, key: k[5] * (t < T.robot + 0.5 ? (Math.random() < 0.9 ? 1 : 0.3) : 1), rim: k[6] * (0.9 + 0.1 * Math.sin(now * 9)), floor: k[7], speed: k[8], spin, dist, apart, crown: t > T.won && t < T.team - 0.1 ? span(wn, 0.28, 0.62) * (1 - 0) : -1, lift: ap > 0 && ap < 2 ? Math.sin(now * 0.8) * 0.012 * ap : 0}, now, dt);
    G.embers.uniforms.sc.value = t * 0.6; G.embers.uniforms.k.value = 0.35 + 0.65 * (t > T.fight && t < T.won ? 1.3 : 0.7);

    /* the parts speak */
    if (pr > -0.3 && pr < LEN.robot) { on(inside, pr > 0.72 && pr < 4.4); vis(lead, span(pr, 0.7, 0.85) * (1 - span(pr, 4.2, 4.5))); const live = inParts(); if (dirtyPick && live && !over && !drag) { aim = G.pick(...pointer); dirtyPick = false; body.classList.toggle('point', aim >= 0); } if (!live) { aim = pinned = -1; if (body.classList.contains('point')) body.classList.remove('point'); }
      const auto = live ? clamp(Math.floor((t - step(0)) / 0.32), 0, 7) : -1, n = aim >= 0 ? aim : pinned >= 0 ? pinned : auto; if (n !== shown) { shown = n; cards.forEach((c, q) => { on(c, q === n); on($('.cut', c), q === n); c.setAttribute('aria-hidden', String(q !== n)); }); G.focus(n); dots.forEach((b, q) => b.classList.toggle('now', q === n)); }
      dots.forEach((b, q) => { on(b, live); if (ap > 0.02) { G.dot(q, apart[q], xy); b._x = xy[0]; b._y = xy[1]; set(b, 'transform', `translate(${xy[0].toFixed(1)}px,${xy[1].toFixed(1)}px)`); } }); on(lead2, n >= 0); if (n >= 0) { const c = $('.cut', cards[n]).getBoundingClientRect(), b = dots[n], d = portrait ? `M${b._x} ${b._y}L${b._x} ${c.top - 26}L${c.left} ${c.top - 14}` : `M${b._x} ${b._y}L${c.left - 70} ${b._y}L${c.left - 18} ${c.top + c.height / 2}`; if (lead2._d !== d) { lead2._d = d; lead2.firstChild.setAttribute('d', d); } } } else if (shown >= 0) { shown = -1; G.focus(-1); }

    /* the story: one straight row */
    focusPic = null; if (st > -0.4 && t < T.fight + 0.1) { const x = storyX(st); set(reel, 'transform', `translate3d(${(-x).toFixed(1)}px,0,0)`); let best = 1e9; for (const c of chapters) { on($('.cut', c.h), c.x - x < W * 0.86 && c.x - x > -W * 0.3); c.h.classList.toggle('on', c.x - x < W * 0.8); for (const p of c.pics) { const d = p.x - x - W / 2, a = Math.abs(d); p.near(a < W * 1.4 + p.hw); p.play(a < W * 0.5 + p.hw); if (a < W * 0.75 + p.hw) { const v = sm(1 - span(a, W * 0.12 + p.hw * 0.4, W * 0.46 + p.hw * 0.4)); set(p.in, 'opacity', (0.3 + 0.7 * v).toFixed(3)); set(p.in, 'transform', `scale(${(0.93 + 0.07 * v).toFixed(4)})`); on(p.box, v > 0.6); if (a < best && a < W * 0.3) { best = a; focusPic = p; } } } } set(seam.firstChild, 'transform', `scaleX(${(k[0] + (portrait ? 0.07 : 0.05)).toFixed(4)})`); } else chapters.forEach(c => c.pics.forEach(p => p.v && p.near(false))); if (st < -1.5 && st > -2.5) shots.slice(0, 3).forEach(p => p.poster());

    /* the jaws, then the fights */
    const pf = t - T.fight; countdown(dt); if (pf > -0.5 && pf < LEN.fight + 0.1) { const shut = ease(span(pf, -0.25, 0.5)), o = cd.open ? 1 - Math.pow(1 - cd.open, 3) : 0, j = shut * (1 - o); if (shut >= 1 && !jawWas) { jawWas = 1; G.shake(1.6); snd.go('door', 0.9); } if (shut < 0.9) jawWas = 0; jaws.forEach((d, n) => set(d, 'transform', `translate3d(0,${((n ? 1 : -1) * (1 - j) * 140).toFixed(2)}%,0)`)); vis(gate, sm(span(pf, 0.35, 0.6)) * (1 - span(cd.open, 0, 0.3)) * (o > 0.9 ? 0 : 1)); on($('.cut', gate), pf > 0.42);
      fights.forEach((q, n) => { const u = (pf - F0) / FS - n, v = n ? span(u, -0.17, -0.02) : span(pf, F0 - 0.6, F0 - 0.2), g = n < FN - 1 ? span(u, 0.8, 0.98) : 0, show = v > 0 && g < 1; q.p.near(u > -1.4 && u < 1.5); q.p.play(show); const s = n ? mix(1.5, 1, 1 - Math.pow(1 - v, 3)) : 1; vis(q.p.box, show ? (n ? Math.min(1, v * 1.6) : v) * (1 - g * g) : 0, `translate(-50%,-50%) perspective(1200px) translate3d(${(g * (n % 2 ? 26 : -26)).toFixed(2)}vw,0,${(-g * 700).toFixed(0)}px) rotateY(${(g * (n % 2 ? -38 : 38)).toFixed(2)}deg) scale(${s.toFixed(4)})`); const w = span(u, -0.04, 0.08) * (1 - span(u, 0.72, 0.84)); vis(q.w, w); on($('.cut', q.w), w > 0.05); if (show && u > -0.1 && u < 0.88) focusPic = q.p; if (n && u >= -0.02 && !q.hit) { q.hit = 1; if (u < 0.3) { G.shake(1.4); G.hit(n % 2 ? 0.3 : 0.7, 0.5, 70, 1); } } if (u < -0.1) q.hit = 0; }); } else fights.forEach((q, n) => q.p.near(pf > -2 && n < 1));

    /* awards */
    if (wn > -0.6 && wn < LEN.won + 0.1) won.forEach((q, n) => { const u = wn / WS - n, v = sm(span(u, -0.06, 0.16)), g = n < WN - 1 ? sm(span(u, 0.82, 1.02)) : 0, d = n % 2 ? -1 : 1, o = v * (1 - g); if (u > -1.2) q.p.poster(); vis(q.p.box, o, `translate(${portrait ? '-50%' : '0'},-50%) translateX(${((1 - v) * 12 * d - g * 12 * d).toFixed(2)}vw)`); vis(q.w, o); on($('.cut', q.w), v > 0.35); }); else if (wn > -2.5 && wn < 0) won[0].p.poster();

    /* the team: a lamp finds them one after the other */
    const tm = t - T.team; if (tm > -1) { crew.forEach((c, n) => { const u = tm / CS - n; if (u > -2 && !c.asked) { c.asked = 1; c.g.forEach(m => need('h-' + m.key).then(s => { if (!m.own) m.im.onload = () => look(m.im); m.im.src = s; })); } const v = span(u, 0.08, 0.2), g = span(u, 0.84, 1.0), fl = v > 0 && v < 1 ? (Math.sin(v * 40) > -0.2 ? v : 0.08) : v; vis(c.set, fl * (1 - g), `translate3d(${((n % 2 ? -1 : 1) * ((1 - sm(span(u, 0, 0.35))) * 5 - g * 5)).toFixed(2)}vw,0,0)`); $$('.cut', c.set).forEach(q => on(q, v >= 0.6)); c.set.classList.toggle('awake', v >= 1); }); body.style.setProperty('--lx', (mx * 5).toFixed(1) + 'px'); body.style.setProperty('--ly', (my * 4).toFixed(1) + 'px'); const u = tm - CN * CS; if (u > -1.5) group.poster(); vis(group.box, sm(span(u, 0.05, 0.4)), `translate(-50%,-50%) scale(${(1.08 - 0.08 * ease(span(u, 0.05, 0.9))).toFixed(4)})`); }

    /* the end */
    const pe = t - T.end; if (pe > -0.6) { on($('.giant'), pe > 0.3); vis($('footer'), sm(span(pe, 0.7, 0.92))); $('.footer-name').classList.toggle('rise-in', pe > 0.8); }
    body.classList.toggle('grab', inParts() || pe > 0.35); $('#hint').classList.toggle('on', chosen && lit > 4 && t < 0.15);
    // sparks where it cuts
    if (Math.abs(goal - cur) > 0.002) { if (st > 0.05 && t < T.fight - 0.35) { G.spray(k[0] + (portrait ? 0.07 : 0.055), lineY - 0.002, -0.7, 0.7, phone ? 3 : 6); if (Math.random() < 0.5) G.spray(k[0] + 0.03, lineY, -1, 0.35, 3); } if (t > T.fight + F0 && t < T.won - 0.2 && Math.random() < 0.6) G.spray(k[0], k[1] - 0.02, (Math.random() - 0.5) * 2, 0.9, 4); }
    G.draw(t < T.robot + 0.02, robotOn && t > T.robot - 0.45);
  }
  let lastS = null;

  /* ---------- menu, sound, and the one film that is heard ---------- */
  const NAV = {start: 0, robot: () => T.robot + 1.15, story: () => T.story + 0.1, fight: () => T.fight + F0 + 0.1, won: () => T.won + 0.45, team: () => T.team + 0.4, end: () => END}, navT = k => typeof NAV[k] === 'function' ? NAV[k]() : 0; let mark = '';
  function status() {
    const t = cur, id = ORDER.filter(k => t >= T[k] - 0.15).at(-1), m = id === 'end' ? 'team' : id; if (m !== mark) { mark = m; $$('#nav a').forEach(a => a.hash === '#' + m ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); } body.style.setProperty('--p', (t / END).toFixed(4)); body.dataset.at = id; if (t > 0.12 && !chosen) choose(true);
    const pf = t - T.fight; snd.under(made.voice.a && pf > F0 - 0.3 && t < T.won + 0.2 && cd.open > 0.6 && performance.now() - (cd.said || 0) > 4300 ? {key: made.voice.a, name: 'commentators'} : null, 0.85); let s = focusPic; if (chosen && t < 0.35 && lit > 2.9) s = open; snd.film(s && s.film && s.c.a && !(cd.run === 1 && cd.heard) && performance.now() - (cd.said || 0) > 4300 ? {key: s.c.a, name: s.c.slot || s.c.cap, low: s.c.talk ? 0 : 0.25, at: () => s.v ? s.v.currentTime : 0} : null, s === open ? 0.6 : 0.9, null);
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
  const pace = () => { const t = cur; if (t < T.robot) return lit < 4.6 ? 0 : 0.34; if (t < T.story) return t < T.robot + 1 ? 0.4 : t < T.robot + BACK[0] ? 0.075 : 0.3; if (t < T.fight) return 0.2; if (t < T.fight + F0) return cd.run === 1 && cd.heard ? 0.03 : 0.25; if (t < T.won) return 0.22; if (t < T.end) return 0.24; return 0.3; };
  const playing = v => { if (v === auto) return; auto = v; autoY = scrollY; const b = $('#play'); b.textContent = v ? 'Pause' : 'Play'; b.setAttribute('aria-pressed', String(v)); body.classList.toggle('auto', v); wake(); }; $('#play').onclick = () => { if (!chosen) { snd.set(true); choose(); } if (cur > END - 0.05) { jump(0); } playing(!auto); }; for (const e of ['wheel', 'touchstart', 'keydown']) addEventListener(e, q => { if (auto && !q.target.closest?.('#tools')) playing(false); }, {passive: true});
  const jump = t => { scrollTo(0, t * unit); goal = t; if (Math.abs(t - cur) > 1.2) { cur = t; lastX = lastS = null; } wake(2); }; $$('#nav a, #brand').forEach(a => a.addEventListener('click', e => { e.preventDefault(); playing(false); if (!chosen) choose(true); jump(navT(a.hash.slice(1))); history.replaceState(null, '', a.hash); }));
  addEventListener('scroll', () => { goal = read(); wake(1.5); }, {passive: true}); let rz = 0, lw = innerWidth; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (phone && innerWidth === lw && Math.abs(innerHeight - H) < 130) return; if (tall() !== portrait) return location.reload(); lw = innerWidth; const c = cur; layout(); snd.recue(cue()); cur = goal = Math.min(c, END); scrollTo(0, cur * unit); wake(); }, 150); }); document.addEventListener('visibilitychange', () => { all.forEach(p => p.play(p.on)); wake(); });
  $('#view').addEventListener('webglcontextlost', e => { e.preventDefault(); location.search = '?plain'; });
  Promise.all([G.ready, open.poster(), document.fonts.ready]).then(async () => { layout(); snd.recue(cue()); open.near(true); await G.compile(); if (location.hash && NAV[location.hash.slice(1)] && scrollY < 5) scrollTo(0, navT(location.hash.slice(1)) * unit); goal = cur = read(); if (cur > 0.3) choose(true); body.classList.remove('loading'); wake(3); window.__s = {T, LEN, get END() { return END; }, get cur() { return cur; }, jump, get unit() { return unit; }, G, choose, snd}; });
}
