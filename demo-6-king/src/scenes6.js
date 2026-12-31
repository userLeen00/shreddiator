// Demo 6: the new scenes that are made of words and pictures. main.js tells each of them where the scroll is.
import made from './made.json'; import plus from './plus.json';
import {BEATS, STORY, CREDITS, STOPS, JOIN, SPONSORS, MAIL, LEEN} from './words.js';
import {el, title, Pic} from './media-el.js';
import {clamp, ease, sm, span} from './kit.js';
const P = (s, c = '') => el('p', c, s), NS = 'http://www.w3.org/2000/svg';
const pool = {...plus}; for (const c of [...made.shop, ...made.story.flatMap(s => [s.hero, ...s.wall]), ...made.awards, made.group]) pool[c.name || c.file || c.slot] ??= c;
// the shop pictures have no file name in made.json: these are their places in the list
['cutting-plate.jpg', 'assembly-1.jpg', 'drive', 'assembly-2.jpg', 'one-hit-test.mp4', 'IMG_3934.jpg', 'assembly-3.jpg', 'robot-on-scale.jpg'].forEach((n, i) => { pool[n] = made.shop[i]; }); pool['IMG_4079.jpg'] = made.awards[0];
{ const by = ['IMG_4107.jpg|plan-bar.png|robot-front-right.png', 'IMG_4052.jpg|team-gloves-robot.jpg|IMG_4002.MOV', 'IMG_3966.MOV|image35.png|image36.png|robot-flipped.png|image44.png', 'IMG_3944.MOV|box-red-green.jpg|IMG_3936.MOV|IMG_3943.MOV|IMG_3973.MOV', 'IMG_3979.jpg|IMG_4049.jpg|night-lights.jpg|IMG_4057.MOV|IMG_4020.MOV', 'IMG_4005.MOV|IMG_4071.jpg|hall-seats.jpg|IMG_3999.MOV|IMG_4073.MP4', 'IMG_4006.MOV|stage-talk.jpg|IMG_4074.MP4']; made.story.forEach((s, i) => by[i].split('|').forEach((n, k) => { pool[n] = k ? s.wall[k - 1] : s.hero; })); }
export const pic = n => { if (!pool[n]) throw new Error('no picture ' + n); return pool[n]; };
const logos = () => { const u = el('ul', 'logos'); SPONSORS.forEach(([f, n]) => { const l = el('li'), i = el('img'); i.src = `assets/sponsors/${f}.webp`; i.alt = n; i.draggable = false; l.append(i); u.append(l); }); return u; };
const link = (cls, text, to) => { const a = el('a', cls, text); a.href = to; return a; };
const say = (o, cls) => { const d = el('div', cls); d.append(title(o.title)); if (o.lead) d.append(P(o.lead, 'lead6')); if (o.text) d.append(P(o.text, 'text6')); return d; };

/* ---------- who stands behind it ---------- */
export function backed() { const d = el('div', 'backed'); d.append(P('Supported by', 'lead6'), logos(), link('btn', 'Become a sponsor', '#join')); return d; }

/* ---------- the weapon: only the words, the robot itself is 3D ---------- */
export function beats() { const o = {}; for (const k in BEATS) { o[k] = say(BEATS[k], 'beat b-' + k); } const n = el('p', 'count'); n.append(el('b', '', '0'), el('span', '', BEATS.energy.unit)); o.energy.append(n); o.energy.num = n.firstChild; return o; }

/* ---------- the story: a pile of pictures. The one you point at comes to the front ---------- */
export function pile(names, onOpen) {
  const box = el('div', 'pile'), l = names.map(n => new Pic(pic(n))), n = l.length; let at = -1, hand = -1, auto = 0, live = false;
  l.forEach((p, i) => { const a = p.c.w / p.c.h, m = a > 1 ? 30 : 21, x = n === 1 ? 50 : m + (100 - 2 * m) * i / (n - 1), y = 50 + (i % 2 ? 13 : -13) * (n > 2 ? 1 : 0.5); p.x = x; p.box.style.cssText += `;--x:${x}%;--y:${y}%;--turn:${((i * 37) % 9 - 4) * 1.5}deg;--i:${i}`; p.box.classList.add(a > 1 ? 'wide' : 'high'); p.box.append(el('figcaption', '', p.c.cap)); p.box.tabIndex = 0; p.box.setAttribute('role', 'button'); box.append(p.box);
    p.box.addEventListener('focus', () => { if (p.box.matches(':focus-visible')) { hand = i; show(); } }); p.box.addEventListener('keydown', e => { if (e.key === 'Enter') onOpen(p); }); });
  const show = () => { const k = hand >= 0 ? hand : auto; if (k === at) return; at = k; l.forEach((p, i) => { p.box.classList.toggle('top', i === k); p.box.style.zIndex = i === k ? 20 : 10 - Math.abs(i - k); if (live) p.play(i === k); }); };
  // the picture nearest to the pointer. The places never move, so nothing flickers
  const near = e => { const r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100; let b = 0; l.forEach((p, i) => { if (Math.abs(p.x - x) < Math.abs(l[b].x - x)) b = i; }); return b; };
  box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { hand = near(e); show(); } }); box.addEventListener('pointerleave', () => { hand = -1; show(); });
  box.addEventListener('click', e => { const mouse = matchMedia('(hover:hover)').matches, k = mouse ? at : near(e); if (mouse || k === at) onOpen(l[at]); else { hand = k; show(); } });
  show(); return {box, l, near(v) { l.forEach(p => p.near(v)); }, live(v) { if (v === live) return; live = v; if (!v) hand = -1; l.forEach((p, i) => p.play(v && i === at)); }, auto(k) { auto = clamp(k, 0, n - 1); show(); }, get top() { return l[at]; }};
}
export function story(onOpen) { return STORY.map((c, i) => { const d = el('div', 'chap ' + (i % 2 ? 'flip' : '')), w = say(c, 'told'), p = pile(c.p, onOpen); d.append(w, p.box); return {d, w, p, n: c.p.length}; }); }

/* ---------- the end of the film ---------- */
export function credits() {
  const d = el('div', 'credits'), roll = el('div', 'roll'), screen = el('div', 'screen'); CREDITS.forEach(c => { if (c.h) { const h = el('div', 'big6'); h.append(title(c.h, 'h3', 'on still')); if (c.s) h.append(P(c.s)); roll.append(h); return; } const r = el('div', 'row'); r.append(P(c[0], 'job')); const n = el('div', 'names'); c.slice(1).forEach(x => n.append(P(x))); r.append(n); roll.append(r); });
  const films = [1, 2, 4, 5, 3].map(i => new Pic(made.fights[i])); films.forEach(f => screen.append(f.box)); const win = el('div', 'window'); win.append(roll); d.append(win, screen); return {d, roll, win, films};
}

/* ---------- the map: dots, with our stops on it. The outlines are the ones of the DeathRoll map, drawn by hand and simple ---------- */
const LAND = [[34.2,31.3],[34.9,32.5],[35.1,33.1],[35.5,33.9],[35.9,34.9],[35.8,35.8],[36.2,36.6],[35,36.8],[34,36.2],[32.5,36.1],[30.6,36.6],[29,36.6],[27.3,37],[26.3,38.3],[26.2,39],[26.4,40],[63,40],[63,25.2],[61.6,25.2],[58.8,25.5],[57.3,25.9],[56.3,27.2],[55,26.7],[54,26.6],[52.5,27.4],[51.5,27.9],[50.8,28.9],[50.3,29.3],[49.5,30],[48.9,30.4],[48,29.9],[48.4,28.5],[48.8,27.6],[49.6,26.8],[50.1,26.2],[50.2,25.6],[50.8,24.75],[50.9,25.6],[51.2,26.1],[51.6,25.3],[51.6,24.6],[52.6,24.2],[54.2,24.3],[55.5,25.4],[56.1,26.1],[56.4,24.9],[57,24],[58.6,23.6],[59.8,22.5],[58.9,21],[57.8,20.2],[57.7,19],[56.8,18.6],[55.3,17.7],[54,17],[52.2,15.6],[49.5,14.6],[48,14],[45.5,13.2],[44,12.7],[43.4,12.7],[42.9,14.8],[42.7,16.4],[41.2,19],[40,20.5],[39.1,21.6],[38.5,23.3],[37.2,25],[36.5,26],[35.2,28],[34.95,29.35],[34.7,29],[34.25,27.75],[33.6,28.3],[32.55,29.95],[32.7,29],[33.5,27.6],[34,26.6],[35.5,24],[36.9,22],[37.3,19.5],[38.5,18],[39.7,15.5],[41.2,14],[42.6,12.6],[43.3,11.9],[44.5,10.4],[47,11.2],[51.2,11.8],[51,10],[25,10],[25,31.6],[29,30.9],[31,31.6],[32.3,31.3]];
const CYPRUS = [[32.3,35.1],[33,35.4],[34.6,35.7],[33.9,34.95],[33,34.6]], JORDAN = [[34.96,29.36],[35.15,30],[35.35,30.9],[35.5,31.5],[35.55,32.4],[35.75,32.72],[36.85,32.32],[38.79,33.37],[39.2,32.15],[37,31.5],[38,30.5],[37.67,30.33],[37.5,30],[36.75,29.87],[36.5,29.5],[36.07,29.19]];
const inside = ([x, y], poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [p, q] = poly[j]; if ((b > y) !== (q > y) && x < (p - a) * (y - b) / (q - b) + a) c = !c; } return c; };
export function map(tall) {
  const L0 = 30.2, L1 = tall ? 42 : 47.5, B1 = 36.4, K = 60, W = (L1 - L0) * K, H = (B1 - 26.4) * K * 1.13, at = (lo, la) => [(lo - L0) * K, (B1 - la) * K * 1.13], s = document.createElementNS(NS, 'svg'), box = el('div', 'map6'); let dots = '';
  for (let la = B1 - 0.12; la > 26.4; la -= 0.24) for (let lo = L0 + 0.12; lo < L1; lo += 0.27) { const p = [lo, la]; if (!inside(p, LAND) && !inside(p, CYPRUS)) continue; const [x, y] = at(...p); dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${inside(p, JORDAN) ? 4.6 : 3.3}"${inside(p, JORDAN) ? ' class="jo"' : ''}/>`; }
  const A = at(35.93, 31.95), pos = tall ? {home: [A[0] - 205, A[1] + 140], rf: [A[0] + 120, A[1] - 190], next: [A[0] + 215, A[1] + 235]} : {home: [A[0] - 220, A[1] + 165], rf: [A[0] + 95, A[1] - 205], next: [A[0] + 480, A[1] + 90]};
  const go = `M${A} Q${A[0] + (pos.next[0] - A[0]) * 0.45} ${A[1] - 90} ${pos.next}`; s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'Map. Shreddiator was built at HTU in Amman, and fought at RoboFight 2026 in Amman. The next fight will be announced.');
  s.innerHTML = `<g class="dots6">${dots}</g><path class="way" d="${go}"/><path class="way hot" pathLength="1" d="${go}"/>${['home', 'rf'].map(k => `<path class="stem" data-stop="${k}" d="M${A}L${pos[k]}"/>`).join('')}<circle class="pulse6" cx="${A[0]}" cy="${A[1]}" r="12"/><circle class="core6" cx="${A[0]}" cy="${A[1]}" r="8"/><text class="city" x="${A[0] + 20}" y="${A[1] + 34}">Amman</text>
    ${STOPS.map(q => { const [x, y] = pos[q.id]; return `<g class="pin at-${q.id}" data-stop="${q.id}" transform="translate(${x} ${y})"><circle class="hitbox" r="46"/><path class="hex" d="M0 -27L23.4 -13.5V13.5L0 27L-23.4 13.5V-13.5Z"/>${q.id === 'next' ? '<path class="mark" d="M-7 -7A7.5 7.5 0 1 1 2 1Q0 3 0 6M0 12V13"/>' : q.id === 'rf' ? '<path class="mark" d="M-9 -9L9 9M9 -9L-9 9"/>' : '<path class="mark" d="M-10 0L0 -9L10 0M-7 -2V9H7V-2"/>'}<text x="0" y="${q.id === 'rf' ? -42 : 58}">${q.label}</text></g>`; }).join('')}`;
  const legs = el('ol', 'legs6'), l = STOPS.map(q => { const li = el('li', 'at-' + q.id), b = el('button'); b.type = 'button'; b.append(el('b', '', q.label), el('span', '', q.place), el('em', '', q.when)); li.append(b); legs.append(li); return li; }), card = el('div', 'stop6'), ph = STOPS.map(q => q.pic ? new Pic(pic(q.pic)) : null); const txt = P('', 'text6'), head = P('', 'lead6'); card.append(...ph.filter(Boolean).map(p => p.box), head, txt); let now = '';
  const show = id => { if (id === now) return; now = id; const i = STOPS.findIndex(q => q.id === id), q = STOPS[i]; head.textContent = q.label; txt.textContent = q.text; ph.forEach((p, k) => p?.box.classList.toggle('on', k === i)); l.forEach((e, k) => e.classList.toggle('hot', k === i)); s.querySelectorAll('[data-stop]').forEach(e => e.classList.toggle('hot', e.dataset.stop === id)); };
  s.querySelectorAll('.pin').forEach(g => { g.addEventListener('pointerenter', () => { box.hand = 1; show(g.dataset.stop); }); g.addEventListener('click', () => { box.hand = 1; show(g.dataset.stop); }); }); l.forEach((e, k) => { for (const v of ['pointerenter', 'click', 'focusin']) e.addEventListener(v, () => { box.hand = 1; show(STOPS[k].id); }); });
  box.append(s); show('home'); return {box, legs, card, show, near() { ph.forEach(p => p?.poster()); }, get free() { return !box.hand; }, reset() { box.hand = 0; }};
}

/* ---------- become a sponsor ---------- */
export function join() {
  const d = el('div', 'join6'), w = say(JOIN, 'told'), m = P('', 'mail6'), a = link('', MAIL, `mailto:${MAIL}?subject=${encodeURIComponent('Sponsoring Shreddiator')}`), b = el('button', 'btn', 'Copy the email'); b.type = 'button'; m.append(a);
  b.onclick = async () => { let ok = false; try { await navigator.clipboard.writeText(MAIL); ok = true; } catch { const r = document.createRange(); r.selectNodeContents(a); const s = getSelection(); s.removeAllRanges(); s.addRange(r); try { ok = document.execCommand('copy'); } catch {} } b.textContent = ok ? 'Copied' : 'Select it and copy'; setTimeout(() => { b.textContent = 'Copy the email'; }, 2500); };
  const act = el('div', 'act'), go = link('btn line', 'Write to us', a.href); act.append(b, go); w.append(m, act); const plate = new Pic(pic('plate'), 'plate6'), front = new Pic(pic('inside-front'), 'front6'); for (const p of [plate, front]) p.box.append(el('figcaption', '', p.c.cap)); const r = el('div', 'steel6'); r.append(front.box, plate.box); d.append(w, r); return {d, w, pics: [front, plate]};
}

/* ---------- the chain that shows how far you are ---------- */
export function chain(list) { const n = el('nav', 'rail'); n.setAttribute('aria-label', 'Where you are on the page'); n.append(el('i', 'cold'), el('i', 'hot')); const l = list.map(([id, name]) => { const a = link('', '', '#' + id); a.append(el('span', '', name)); n.append(a); return {a, id}; }); return {n, l}; }
export const by = () => { const a = link('by', '', LEEN); a.target = '_blank'; a.rel = 'noopener'; a.append(el('span', '', 'made by '), el('b', '', 'Leen Shannak')); return a; };
