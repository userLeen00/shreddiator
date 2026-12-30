// Pictures and films. Each one waits in its own small file and is fetched only when the visitor gets near it.
import * as THREE from 'three';
import {line, G} from './letters.js';

const got = {}, wait = {}; export const need = n => got[n] ? Promise.resolve(got[n]) : new Promise(ok => { if (wait[n]) return wait[n].push(ok); wait[n] = [ok]; const s = document.createElement('script'); s.src = `assets/media/${n}.js`; s.onload = () => s.remove(); document.head.append(s); });
window.__M = (n, type, b64) => fetch(`data:${type};base64,${b64}`).then(r => r.blob()).then(b => { got[n] = URL.createObjectURL(b); (wait[n] || []).forEach(f => f(got[n])); delete wait[n]; });

export const HIDE = 0.872; // how much of a screen recording stays visible beside the steel edge
export class Screen {
  constructor(c, win, {R, calm, wake}) { Object.assign(this, {c, win, R, calm, wake, key: c.key || '', film: !!c.film, near: 1.8, hide: c.hide === 'right', on: false, live: false, k: 1, mat: new THREE.MeshBasicMaterial({color: 0x0a0c0e, toneMapped: false, fog: false})}); this.aspect = c.w / c.h * (this.hide ? HIDE : 1); }
  size(w, h) { return w / h > this.aspect ? [h * this.aspect, h] : [w, w / this.aspect]; }
  plane(w, h, u0 = 0, u1 = 1) { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv, k = this.hide ? HIDE : 1; for (let i = 0; i < 4; i++) uv.setX(i, (u0 + uv.getX(i) * (u1 - u0)) * k); return new THREE.Mesh(g, this.mat); }
  glow(k) { if (k === this.k) return; this.k = k; if (this.mat.map) this.mat.color.setScalar(k); }
  put(t) { this.mat.map = t; this.mat.color.setScalar(this.k); this.mat.needsUpdate = true; /* a film is decoded in the shader and a photo is not: without this the film turns pale */ this.wake(); }
  poster() { return this.p ||= this.key ? need('p-' + this.key).then(async u => { const im = new Image(); im.src = u; await im.decode().catch(() => {}); const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; this.R.initTexture(t); this.still = t; if (!this.live) this.put(t); }) : Promise.resolve(); }
  start() {
    if (this.v || !this.film || !this.key || this.calm.matches) return; const v = this.v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'auto';
    const on = () => { if (this.live || this.v !== v) return; if (v.paused || !this.on) { v.requestVideoFrameCallback?.(on); return; } const t = new THREE.VideoTexture(v); t.colorSpace = THREE.SRGBColorSpace; this.R.initTexture(t); this.vt = t; this.live = true; this.put(t); };
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(on); else v.addEventListener('timeupdate', () => v.currentTime > 0.05 && on()); v.addEventListener('loadeddata', () => { this.ready = true; this.play(); }, {once: true}); need('v-' + this.key).then(u => { if (this.v === v) v.src = u; });
  }
  play() { const v = this.v; if (!v || !this.ready || this.manual) return; if (this.on && !document.hidden) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); }
  stop() { const v = this.v; if (!v) return; v.pause(); this.v = null; this.ready = this.live = false; if (this.still) this.put(this.still); this.vt?.dispose(); v.removeAttribute('src'); v.load(); }
  update(t) { const [a, b] = this.win, d = t < a ? a - t : t > b ? t - b : 0; this.on = d === 0; if (d < this.near) { this.poster(); if (this.gone) { this.gone = false; this.R.initTexture(this.still); } } else if (d > 5 && this.still && !this.live && !this.gone) { this.gone = true; this.still.dispose(); } if (d < 0.8) this.start(); else if (d > 1.7) this.stop(); this.play(); }
}

/* lettering drawn while the page opens: stencil letters and Inter, cut into plates */
const jobs = []; export const letters = () => document.fonts.load('650 40px Inter').catch(() => {}).then(() => { for (const j of jobs) j(); });
export function sign(parent, w, h, x, y, z, draw, {lit = false, px = 260} = {}) {
  const c = document.createElement('canvas'), W = c.width = Math.round(w * px), H = c.height = Math.round(h * px), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  jobs.push(() => { const g = c.getContext('2d'); for (const [d, col] of lit ? [[0, '#f1f5fa']] : [[Math.max(1, px * 0.007), 'rgba(255,255,255,.42)'], [0, '#0c0f12']]) { g.setTransform(px, 0, 0, px, d * 0.6, d); g.fillStyle = col; draw(g, w, h); } t.needsUpdate = true; });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: t, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4})); m.position.set(x, y, z); parent.add(m); return m;
}
// all measures in world units; al: 0 left, 0.5 middle
export function sten(g, s, x, y, height, width, al = 0) { if ([...s.toUpperCase()].some(c => !G[c])) return words(g, s, x, y, height * 1.35, width, al, 850); const L = line(s, {height, width, gap: 1.05, align: al}); for (const p of L.polys) { g.beginPath(); p.forEach(([a, b], i) => i ? g.lineTo(x + a, y - b) : g.moveTo(x + a, y - b)); g.fill(); } return L; }
export function words(g, s, x, y, size, width, al = 0, weight = 620) { g.save(); g.translate(x, y); g.scale(size / 100, size / 100); g.font = `${weight} 100px Inter, Arial`; g.textAlign = al === 1 ? 'right' : al ? 'center' : 'left'; const m = g.measureText(s).width * size / 100; if (width && m > width) g.scale(width / m, width / m); g.fillText(s, 0, 0); g.restore(); }
