// Prepares every picture and film: Leen's finished films first, then our drafts. Turns them upright, removes sound and location data,
// and packs them so the page plays from a double-click. It only reads Leen's folder and Hackerspace, never writes there.
import fs from 'fs'; import path from 'path'; import os from 'os'; import {execFile} from 'child_process'; import {promisify} from 'util'; import {createHash} from 'crypto';
import {CLIPS, OPENING, HERS} from '../clips.js'; import {SHOP, STORY, GROUP} from '../src/media.js';
const X = promisify(execFile), D = path.resolve(import.meta.dirname, '..'), OUT = D + '/assets/media', TMP = fs.mkdtempSync(os.tmpdir() + '/shred-'), HS = os.homedir() + '/Desktop/Hackerspace/01_Robots/Shreddiator', MINE = process.env.FINISHED || os.homedir() + '/Desktop/Shreddiator Videos for Leen/3 Finished by Leen';
const isFilm = f => /\.(mov|mp4|m4v)$/i.test(f), index = {}, walk = d => { if (fs.existsSync(d)) for (const e of fs.readdirSync(d, {withFileTypes: true})) e.isDirectory() ? walk(d + '/' + e.name) : index[e.name.toLowerCase()] ??= d + '/' + e.name; }; [D + '/incoming/films', D + '/tools/pictures', HS + '/Videos', HS + '/Photos', HS + '/Design'].forEach(walk);
const mine = {}; if (fs.existsSync(MINE)) for (const f of fs.readdirSync(MINE).sort()) if (isFilm(f) && !f.startsWith('.')) mine[f.replace(/\.\w+$/, '').trim().toLowerCase()] = MINE + '/' + f;
const bad = [], news = [], keep = new Set(), used = new Set(), oldF = D + '/src/made.json', old = fs.existsSync(oldF) ? JSON.parse(fs.readFileSync(oldF)) : {}, was = old.cache || {}, cache = {}; fs.mkdirSync(OUT, {recursive: true});

// put each place together: Leen's film if there is one, otherwise the draft
const fill = (slot, c) => { const m = mine[slot]; if (!m) return {...c, slot, src: c.file ? index[c.file.toLowerCase()] : index[slot + '.mp4'], name: c.file || slot}; used.add(slot); const {file, start, end, turn, slow, hide, sheet, ...rest} = c, o = {...rest, ...HERS[slot], slot, src: m, name: slot, hers: 1}; news.push(`${slot}: Leen's film${(o.caption || o.cap) ? `. Words on the page: "${o.caption || o.cap}". Do they still fit?` : ''}`); return o; };
const extra = (pre, group) => { const have = new Set(CLIPS.map(c => c.slot)); return Object.keys(mine).filter(k => new RegExp(`^${pre}-\\d+$`).test(k) && !have.has(k)).sort((a, b) => a.split('-')[1] - b.split('-')[1]).map(k => fill(k, {group})); };
const clips = []; CLIPS.forEach((c, i) => { clips.push(fill(c.slot, c)); if (CLIPS[i + 1]?.group !== c.group) clips.push(...(c.group === 'five' ? extra('five', 'five') : c.group === 'one' ? extra('duel', 'one') : c.group === 'stage' ? extra('stage', 'stage') : [])); });
const crowd = clips.findIndex(c => c.slot === 'crowd-1'), late = clips.filter(c => /^five-/.test(c.slot) && clips.indexOf(c) > crowd); if (crowd > -1 && late.length) { const c = clips[crowd]; clips.splice(crowd, 1); clips.splice(clips.indexOf(late.at(-1)) + 1, 0, c); }
const list = {opening: fill('opening', OPENING), clips, shop: SHOP.map(([a, b, pick], i) => { const film = isFilm(a.file) ? 0 : isFilm(b.file) ? 1 : 0, r = [a, b].map((c, j) => j === film ? fill(`build-${i + 1}`, c) : fill('-', c)); return [...r, r[film].hers ? film : pick]; }), story: STORY.map(([t, s, a, b], i) => [t, s, fill(`tunnel-${i + 1}a`, a), fill(`tunnel-${i + 1}b`, b)]), group: fill('team-1', GROUP)};
for (const k of Object.keys(mine)) if (!used.has(k)) bad.push(`"${path.basename(mine[k])}" has a name the page does not know. Names look like five-1, duel-2, opening.`);

const ff = (...a) => X('ffmpeg', ['-v', 'error', '-y', ...a]), probe = async (f, e) => (await X('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=' + e, '-of', 'csv=p=0', f])).stdout.trim().replace(/,$/, '');
const pack = (name, type, f) => fs.writeFileSync(`${OUT}/${name}.js`, `__M(${JSON.stringify(name)},${JSON.stringify(type)},"${fs.readFileSync(f).toString('base64')}")`);
async function one(c, long) {
  const film = c.film = isFilm(c.src || c.name) || !/\./.test(c.name); c.key = ''; c.w = 1280; c.h = 720; if (!c.src) return bad.push(`Not found: ${c.name}`);
  const st = fs.statSync(c.src), k = createHash('md5').update([c.src, st.size, Math.round(st.mtimeMs), c.start, c.end, c.turn, c.slow, c.sheet, long].join('|')).digest('hex').slice(0, 10), files = ['p-' + k, ...(film ? ['v-' + k] : [])]; files.forEach(f => keep.add(f + '.js')); if (made[k]) return Object.assign(c, await made[k]);
  return Object.assign(c, await (made[k] = (async () => {
    if (was[k] && files.every(f => fs.existsSync(`${OUT}/${f}.js`))) { cache[k] = was[k]; return {key: k, w: was[k][0], h: was[k][1]}; }
    let src = c.src; const jpg = `${TMP}/${k}.jpg`, mp4 = `${TMP}/${k}.mp4`;
    if (film) {
      let ss = c.start || 0; const len = c.end ? c.end - ss : 0; if (c.end && len <= 0) throw Error('"end" must be bigger than "start"');
      if (/arib|2084/.test(await probe(src, 'color_transfer'))) { const s0 = Math.max(0, ss - 1); await X('avconvert', ['--source', src, '--preset', 'Preset1920x1080', '--output', `${TMP}/${k}.mov`, ...(len ? ['--start', String(s0), '--duration', String(ss + len - s0 + 0.4)] : []), '--replace']); src = `${TMP}/${k}.mov`; if (len) ss -= s0; }
      const vf = [c.turn === 'left' ? 'transpose=2' : c.turn === 'right' ? 'transpose=1' : '', c.slow ? `setpts=${c.slow}*(PTS-STARTPTS)` : '', `scale='if(gt(iw,ih),min(iw,${long}),-2)':'if(gt(iw,ih),-2,min(ih,${long}))':flags=lanczos,scale=trunc(iw/2)*2:trunc(ih/2)*2,setsar=1`, 'fps=30'].filter(Boolean).join(',');
      await ff('-ss', String(ss), ...(len ? ['-t', String(len)] : []), '-i', src, '-map', '0:v:0', '-an', '-vf', vf, '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', c.slot === 'opening' ? '23' : '27', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-map_metadata', '-1', '-movflags', '+faststart', '-fflags', '+bitexact', mp4);
      await ff('-i', mp4, '-frames:v', '1', '-map_metadata', '-1', '-q:v', '5', jpg); pack('v-' + k, 'video/mp4', mp4);
    } else {
      if (/heic$/i.test(src)) { await X('sips', ['-s', 'format', 'png', src, '--out', `${TMP}/${k}-h.png`]); src = `${TMP}/${k}-h.png`; }
      const sc = "scale='if(gt(iw,ih),1000,-2)':'if(gt(iw,ih),-2,1000)':flags=lanczos"; // drawings and cut-outs lie on a light sheet of paper
      if (c.sheet) { const png = `${TMP}/${k}.png`; await ff('-i', src, '-vf', `format=rgba,${sc},pad=iw+80:ih+80:40:40:color=black@0`, '-frames:v', '1', png); const wh = (await probe(png, 'width,height')).replace(',', 'x'); await ff('-f', 'lavfi', '-i', `color=c=0xe9ebea:s=${wh}`, '-i', png, '-filter_complex', '[0][1]overlay=format=auto,format=yuvj420p', '-frames:v', '1', '-map_metadata', '-1', '-q:v', '4', jpg); }
      else await ff('-i', src, '-vf', sc + ',format=yuvj420p', '-frames:v', '1', '-map_metadata', '-1', '-q:v', '4', jpg);
    }
    pack('p-' + k, 'image/jpeg', jpg); const [w, h] = (await probe(jpg, 'width,height')).split(',').map(Number); cache[k] = [w, h]; console.log('ready', c.name, `${w}x${h}`); return {key: k, w, h};
  })()));
}
const made = {}, queue = [[list.opening, 1920], ...clips.map(c => [c, 1280]), ...list.shop.flatMap(s => [[s[0], 800], [s[1], 800]]), ...list.story.flatMap(s => [[s[2], 800], [s[3], 800]]), [list.group, 1280]], work = async () => { for (let c; (c = queue.shift());) await one(...c).catch(e => bad.push(c[0].name + ': ' + String(e.stderr || e.message).slice(0, 300))); };
await Promise.all([work(), work(), work()]); fs.rmSync(TMP, {recursive: true});
for (const f of fs.readdirSync(OUT)) if (/^[pv]-/.test(f) && !keep.has(f)) fs.unlinkSync(`${OUT}/${f}`); // only old packs that this tool made
const slim = v => Array.isArray(v) ? v.map(slim) : v && typeof v === 'object' ? Object.fromEntries(['cap', 'caption', 'group', 'big', 'hide', 'slot', 'film', 'key', 'w', 'h'].filter(k => v[k] !== undefined && v[k] !== '').map(k => [k, v[k]])) : v;
fs.writeFileSync(oldF, JSON.stringify({...Object.fromEntries(Object.entries(list).map(([k, v]) => [k, slim(v)])), cache})); console.log(keep.size, 'packs,', clips.length, 'fight screens'); if (news.length) console.log('\nFrom Leen:\n' + news.join('\n')); if (bad.length) console.log('\nPlease check:\n' + bad.join('\n'));
