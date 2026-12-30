// Steel bars with the explanations. They are real buttons, so mouse, finger and keyboard all work.
import {line} from './letters.js';
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h) e.textContent = h; return e; };
const cutTitle = s => { const L = line(s.replace(/,/g, ''), {height: 20, gap: 1.05, align: 0}), m = el('span', 'cut'); m.innerHTML = `<svg viewBox="0 -21 ${L.w.toFixed(1)} 22" style="max-width:${(L.w * 1.25).toFixed(0)}px" aria-hidden="true"><path fill-rule="evenodd" d="${L.polys.map(p => 'M' + p.map(q => q[0].toFixed(1) + ' ' + (-q[1]).toFixed(1)).join('L') + 'Z').join('')}"/></svg>`; const t = el('span', 'sr', s); m.append(t); return m; };
export function bar([title, points], id, kind, closed = false) {
  const b = el('section', 'bar ' + kind), s = el('div', 'slab'), h = el('h3'); h.append(cutTitle(title)); s.append(h); b.id = id;
  const rows = points.map(([a, d], i) => { const r = el('div', 'row'), k = el('button', 'pt', a), p = el('p', '', d), w = el('div', 'more'); k.type = 'button'; k.setAttribute('aria-expanded', 'false'); k.setAttribute('aria-controls', `${id}-${i}`); w.id = `${id}-${i}`; w.append(p); r.append(k, w); s.append(r); return [r, k]; });
  const open = n => rows.forEach(([r, k], i) => { r.classList.toggle('open', i === n); k.setAttribute('aria-expanded', String(i === n)); }); const first = closed ? -1 : 0; let pinned = first;
  rows.forEach(([r, k], i) => { k.addEventListener('pointerenter', e => e.pointerType === 'mouse' && !closed && open(i)); k.addEventListener('focus', () => k.matches(':focus-visible') && open(i)); k.addEventListener('click', () => { pinned = pinned === i && closed ? -1 : i; open(pinned); }); });
  s.addEventListener('pointerleave', e => e.pointerType === 'mouse' && open(pinned)); open(first); b.append(s); b.inert = true;
  let on = false; return {el: b, get on() { return on; }, show(v) { if (v === on) return; on = v; b.classList.toggle('on', v); b.inert = !v; if (v) { pinned = first; open(first); } }};
}
