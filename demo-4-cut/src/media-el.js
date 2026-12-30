// Pictures and films on the page. Each one waits in its own small file (so the page also opens with a double-click) and is fetched only when it is near.
import {line} from './letters.js';
const got = {}, wait = {}; export const need = n => got[n] ? Promise.resolve(got[n]) : new Promise(ok => { if (wait[n]) return wait[n].push(ok); wait[n] = [ok]; const s = document.createElement('script'); s.src = `assets/media/${n}.js`; s.onload = () => s.remove(); document.head.append(s); });
window.__M = (n, type, b64) => fetch(`data:${type};base64,${b64}`).then(r => r.blob()).then(b => { got[n] = URL.createObjectURL(b); (wait[n] || []).forEach(f => f(got[n])); delete wait[n]; });
export const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

// our own stencil letters as a drawing: each piece is first traced by a hot line, then filled, like a torch cutting plate
export function title(lines, tag = 'h2', cls = '') {
  const h = el(tag, 'cut ' + cls); h.append(el('span', 'sr', lines.join(' '))); let n = 0;
  lines.forEach(s => { const L = line(s, {height: 100, gap: 1.05, align: 0}), v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.setAttribute('viewBox', `-3 -103 ${(L.w + 6).toFixed(1)} 106`); v.setAttribute('aria-hidden', 'true'); v.style.setProperty('--r', ((L.w + 6) / 106).toFixed(4));
    for (const p of L.polys) { const q = document.createElementNS('http://www.w3.org/2000/svg', 'path'); q.setAttribute('d', 'M' + p.map(a => a[0].toFixed(1) + ' ' + (-a[1]).toFixed(1)).join('L') + 'Z'); q.setAttribute('pathLength', '1'); q.style.setProperty('--i', n++); v.append(q); } h.append(v); });
  h.style.setProperty('--long', Math.max(...[...h.querySelectorAll('svg')].map(v => +v.style.getPropertyValue('--r')))); return h;
}

export class Pic { // one photo or film in a figure
  constructor(c, cls = '') {
    this.c = c; this.film = !!c.film; this.box = el('figure', 'pic ' + cls); this.box.style.setProperty('--a', (c.w / c.h).toFixed(4)); if (c.h > c.w) this.box.classList.add('tall');
    this.in = el('div', 'frame'); this.img = el('img'); this.img.alt = c.cap || (c.title || []).join(' '); this.img.draggable = false; this.in.append(this.img); this.box.append(this.in);
  }
  poster() { return this.p ||= this.c.key ? need('p-' + this.c.key).then(u => { this.img.src = u; return this.img.decode().catch(() => {}); }).then(() => this.box.classList.add('ready')) : Promise.resolve(); }
  near(yes) { if (!yes) { if (this.v) { this.v.pause(); this.v.removeAttribute('src'); this.v.load(); this.v.remove(); this.v = null; this.box.classList.remove('live'); } return; } this.poster(); if (!this.film || this.v || !this.c.key) return;
    const v = this.v = el('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.preload = 'auto'; v.addEventListener('playing', () => this.box.classList.add('live')); this.in.append(v); need('v-' + this.c.key).then(u => { if (this.v === v) { v.src = u; this.play(this.on); } }); }
  play(on) { this.on = on; const v = this.v; if (!v || !v.src) return; if (on && !document.hidden) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); }
}
