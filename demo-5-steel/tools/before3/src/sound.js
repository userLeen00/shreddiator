// Sound: off until the visitor asks for it. Each clip plays once when its moment is crossed going forward,
// and everything stops when the place changes, the tab is hidden or the sound is switched off.
export function sound(cues, extra, placeOf) {
  const b = document.getElementById('sound'), A = {}, play = new Map(); let on = false, place = '';
  for (const f of [...cues.map(c => c[1]), ...extra]) A[f] ??= Object.assign(new Audio(), {preload: 'none', src: `assets/sound/${f}.m4a`});
  const stop = () => { for (const h of play.values()) clearTimeout(h); play.clear(); for (const k in A) if (!A[k].paused) A[k].pause(); };
  const go = (f, vol, wait = 0) => { if (!on || document.hidden) return; clearTimeout(play.get(f)); const run = () => { const a = A[f]; a.volume = vol; a.currentTime = 0; (window.__snd ||= []).push(f); a.play().catch(() => {}); }; wait ? play.set(f, setTimeout(run, wait)) : run(); };
  const set = v => { on = v; b.textContent = on ? 'Sound off' : 'Sound on'; if (on) for (const k in A) { if (A[k].preload !== 'auto') { A[k].preload = 'auto'; A[k].load(); } } else stop(); };
  b.hidden = false; b.onclick = () => { set(!on); go('bolt-1', 0.6); };
  document.addEventListener('visibilitychange', () => document.hidden && stop());
  return {go, set, stop, clip: f => A[f], get on() { return on; }, step(prev, cur) { if (!on) return; const p = placeOf(cur); if (p !== place) { if (place !== '') stop(); place = p; } if (cur <= prev || cur - prev > 0.6) return; for (const [t, f, vol, wait] of cues) if (prev < t && cur >= t) go(f, vol, wait); }};
}
