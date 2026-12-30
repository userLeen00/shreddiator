// Sound is off until the visitor asks for it.
// Short effects play once when their moment is crossed going forward. Every film brings its own original sound:
// only the film in focus is heard, with a soft fade, and everything stops when the tab is hidden or the sound is switched off.
import {need} from './media-el.js';
export function sound(cues, extra) {
  const b = document.getElementById('sound'), A = {}, play = new Map(), buf = {}; let on = false, held = false, ctx = null, now = null, bed = null; const log = window.__voice = [];
  for (const f of [...cues.map(c => c[1]), ...extra]) A[f] ??= Object.assign(new Audio(), {preload: 'none', src: `assets/sound/${f}.m4a`});
  const get = k => buf[k] ||= need('a-' + k).then(u => fetch(u)).then(r => r.arrayBuffer()).then(d => ctx.decodeAudioData(d)).catch(() => null);
  const fade = (g, v, s) => { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(v, t + s); };
  const end = (n, s = 0.35) => { if (!n || n.dead) return; n.dead = 1; if (n.src) { fade(n.g, 0, s); n.src.stop(ctx.currentTime + s + 0.05); } log.push([Math.round(performance.now()), 'stop', n.name]); };
  const voice = (key, name, at, vol, o) => { o ||= {}; const n = {key, name}; get(key).then(d => { if (!d || n.dead || !on || document.hidden) return; const off = Math.max(0, at()), src = ctx.createBufferSource(), g = ctx.createGain(); if (off >= d.duration - 0.1 && !o.loop) { n.over = 1; if (n === now) level(); return; } src.buffer = d; src.loop = !!o.loop; g.gain.value = 0; src.connect(g).connect(ctx.destination); src.start(0, off % d.duration); n.src = src; n.g = g; fade(g, vol, o.fast ? 0.03 : 0.35); src.onended = () => { if (n.dead) return; n.over = 1; log.push([Math.round(performance.now()), 'end', name]); if (n === now) level(); }; log.push([Math.round(performance.now()), 'play', name, +off.toFixed(2)]); }); return n; };
  const level = (s = 0.6) => { if (bed?.g && !bed.dead) fade(bed.g, now && !now.over ? now.low : bed.vol, s); };
  const quiet = () => { end(now, 0.12); now = null; end(bed, 0.12); bed = null; };
  const stop = keep => { for (const h of play.values()) clearTimeout(h); play.clear(); for (const k in A) if (!A[k].paused && k !== keep) A[k].pause(); };
  // THE MUSIC: five layers of one original piece (tools/music.mjs), always running together, so the place only changes how loud each layer is.
  // It steps back by itself while a film or the commentators are heard.
  const M = {src: null, bus: null, g: {}, was: '', at: {start: [1, 0, 0, 0, 0], robot: [0.9, 0.55, 0.5, 0, 0], story: [0.6, 0.7, 0.85, 0.12, 0.25], gate: [1, 0, 0, 0, 0], fight: [0.5, 1, 0, 1, 0], won: [0.6, 0.35, 0.7, 0.35, 1], team: [0.9, 0.4, 0.55, 0, 0.55], end: [0.8, 0.9, 0.4, 0.75, 0.8]}, names: ['dark', 'metal', 'bells', 'drums', 'hope'],
    start() { if (M.src || !ctx) return; M.src = []; M.bus = ctx.createGain(); M.bus.gain.value = 0.85; M.bus.connect(ctx.destination); Promise.all(M.names.map(n => get('music-' + n))).then(l => { if (!M.src) return; const t0 = ctx.currentTime + 0.1; l.forEach((d, i) => { if (!d) return; const s = ctx.createBufferSource(), g = M.g[i] = ctx.createGain(); s.buffer = d; s.loop = true; s.loopStart = 0.5; s.loopEnd = 0.5 + 40; g.gain.value = 0; s.connect(g).connect(M.bus); s.start(t0, 0.5); M.src.push(s); }); M.was = ''; }); },
    stop() { if (!M.src) return; const l = M.src, b = M.bus; fade(b, 0, 0.25); setTimeout(() => { l.forEach(s => s.stop()); b.disconnect(); }, 350); M.src = null; M.g = {}; M.was = ''; },
    set(id, o) { if (!on || !ctx) return; M.start(); if (!M.src?.length) return; const v = (o.gate ? M.at.gate : M.at[id]).map((x, i) => id === 'start' ? x * (0.35 + 0.65 * o.start) + (i === 1 ? 0.5 * o.start : 0) : id === 'story' ? x + (i === 3 ? 0.45 * Math.round(o.deep * 4) / 4 : 0) : x), k = v.map(x => x.toFixed(2)).join(); if (k !== M.was) { M.was = k; v.forEach((x, i) => M.g[i] && fade(M.g[i], x, 1.6)); }
      const d = held ? 0.12 : now && !now.over ? 0.34 : bed ? 0.45 : 0.72; if (d !== M.d) { M.d = d; fade(M.bus, d, d < 0.6 ? 0.35 : 1.2); } }};
  const go = (f, vol, wait = 0) => { if (!on || document.hidden) return; clearTimeout(play.get(f)); const run = () => { const a = A[f]; if (!a) return; a.volume = vol; a.currentTime = 0; (window.__snd ||= []).push(f); a.play().catch(() => {}); }; wait ? play.set(f, setTimeout(run, wait)) : run(); };
  const set = v => { on = v; b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Sound on' : 'Sound off'; if (on) { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); for (const k in A) if (A[k].preload !== 'auto') { A[k].preload = 'auto'; A[k].load(); } } else { stop(); quiet(); M.stop(); } };
  b.textContent = 'Sound off'; b.onclick = () => { set(!on); go('bolt-1', 0.6); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { stop(); quiet(); ctx?.suspend(); } else if (on) ctx?.resume(); });
  return {go, set, stop, music: M.set, recue(c) { cues = c; }, hold(v) { held = v; if (v) { end(now, 0.2); now = null; end(bed, 0.2); bed = null; } }, clip: f => A[f], get on() { return on; },
    // the film the visitor is looking at (or null). at(): where its picture is now, so that both stay together
    film(s, vol = 1, o) { if (!on || held || document.hidden) return; const k = s?.key; if (k === now?.key) return; end(now, o?.cut ? 0.04 : 0.35); now = k ? voice(k, s.name, s.at, vol, o) : null; if (now) now.low = s.low ?? 0; level(now ? 0.3 : 0.8); },
    // one long voice under a whole place
    under(s, vol = 0.8) { if (!on || held || document.hidden) return; if (s?.key === bed?.key) return; end(bed, 0.6); bed = s ? Object.assign(voice(s.key, s.name, () => 0, now && !now.over ? now.low || 0 : vol, {loop: true}), {vol}) : null; },
    warm(k) { if (on && k) get(k); },
    step(prev, cur) { if (!on) return; if (cur <= prev || cur - prev > 0.6) return; for (const [t, f, vol, wait] of cues) if (prev < t && cur >= t) go(f, vol, wait); }};
}
