// Prepares every picture and film: Leen's finished films first, then our drafts. Turns them upright, removes sound and location data,
// and packs them so the page plays from a double-click. It only reads Leen's folder and Hackerspace, never writes there.
import fs from 'fs'; import path from 'path'; import os from 'os'; import {execFile} from 'child_process'; import {promisify} from 'util'; import {createHash} from 'crypto';
import {OPEN, SHOP, STORY, FIGHTS, VOICE, AWARDS, TEAM, GROUP} from '../src/media.js';
const HERS = {}, PEOPLE = TEAM.flat();
const X = promisify(execFile), D = path.resolve(import.meta.dirname, '..'), OUT = D + '/assets/media', TMP = fs.mkdtempSync(os.tmpdir() + '/shred-'), HS = os.homedir() + '/Desktop/Hackerspace/01_Robots/Shreddiator', MINE = process.env.FINISHED || os.homedir() + '/Desktop/Shreddiator Videos for Leen/3 Finished by Leen';
const isFilm = f => /\.(mov|mp4|m4v)$/i.test(f), index = {}, walk = d => { if (fs.existsSync(d)) for (const e of fs.readdirSync(d, {withFileTypes: true})) e.isDirectory() ? walk(d + '/' + e.name) : index[e.name.toLowerCase()] ??= d + '/' + e.name; }; [D + '/incoming/films', D + '/incoming/photos', D + '/tools/pictures', HS + '/Videos', HS + '/Photos', HS + '/Design'].forEach(walk);
const mine = {}; if (fs.existsSync(MINE)) for (const f of fs.readdirSync(MINE).sort()) if (isFilm(f) && !f.startsWith('.')) mine[f.replace(/\.\w+$/, '').trim().toLowerCase()] = MINE + '/' + f;
const bad = [], news = [], keep = new Set(), used = new Set(), oldF = D + '/src/made.json', old = fs.existsSync(oldF) ? JSON.parse(fs.readFileSync(oldF)) : {}, was = old.cache || {}, cache = {}; fs.mkdirSync(OUT, {recursive: true});

// put each place together: Leen's film if there is one, otherwise the draft
const fill = (slot, c) => { const m = mine[slot]; if (!m) return {...c, slot, src: c.file ? index[c.file.toLowerCase()] : index[slot + '.mp4'], name: c.file || slot}; used.add(slot); const {file, start, end, turn, slow, hide, sheet, snd, look, ...rest} = c, o = {...rest, ...HERS[slot], slot, src: m, name: slot, hers: 1}; news.push(`${slot}: Leen's film${(o.caption || o.cap) ? `. Words on the page: "${o.caption || o.cap}". Do they still fit?` : ''}`); return o; };
const list = {open: fill('opening', OPEN), shop: SHOP.map(p => fill(p.slot || '-', p)), story: STORY.map(({hero, wall, ...c}) => ({...c, hero: fill(hero.slot || '-', hero), wall: wall.map(p => fill(p.slot || '-', p))})), fights: FIGHTS.map(c => fill(c.slot, c)), awards: AWARDS.map(c => fill('-', c)), group: fill('-', GROUP), voice: {...fill('-', {file: VOICE.file, start: VOICE.start}), film: true, snd: {start: VOICE.start, len: VOICE.end - VOICE.start}}};
for (const k of Object.keys(mine)) if (!used.has(k)) bad.push(`"${path.basename(mine[k])}" has a name the page does not know. Names look like five-1, duel-2, opening.`);

const ff = (...a) => X('ffmpeg', ['-v', 'error', '-y', ...a]), probe = async (f, e) => (await X('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=' + e, '-of', 'csv=p=0', f])).stdout.trim().replace(/,$/, '');
const pack = (name, type, f) => fs.writeFileSync(`${OUT}/${name}.js`, `__M(${JSON.stringify(name)},${JSON.stringify(type)},"${fs.readFileSync(f).toString('base64')}")`);
const hide = b => b ? `,format=gbrp,split=3[a][b][c];[b]gblur=sigma=26[b2];[c]format=gray,geq=lum='255*(${b.map(([x, y, X, Y]) => `between(X/W,${x},${X})*between(Y/H,${y},${Y})`).join('+')})',lut=y='min(val,255)',gblur=sigma=5,format=gbrp[m];[a][b2][m]maskedmerge` : '';
async function one(c, long) {
  const film = c.film = isFilm(c.src || c.name) || !/\./.test(c.name); c.key = ''; c.w = 1280; c.h = 720; if (!c.src) return bad.push(`Not found: ${c.name}`);
  const st = fs.statSync(c.src), k = createHash('md5').update([c.src, st.size, Math.round(st.mtimeMs), c.start, c.end, c.turn, c.slow, c.sheet, long, 'q3', ...(c.look ? [c.look] : []), ...(c.blur ? [JSON.stringify(c.blur)] : [])].join('|')).digest('hex').slice(0, 10), files = ['p-' + k, ...(film ? ['v-' + k] : [])]; files.forEach(f => keep.add(f + '.js')); if (made[k]) return Object.assign(c, await made[k]);
  return Object.assign(c, await (made[k] = (async () => {
    if (was[k] && files.every(f => fs.existsSync(`${OUT}/${f}.js`))) { cache[k] = was[k]; return {key: k, w: was[k][0], h: was[k][1]}; }
    let src = c.src; const jpg = `${TMP}/${k}.jpg`, mp4 = `${TMP}/${k}.mp4`;
    if (film) {
      let ss = c.start || 0; const len = c.end ? c.end - ss : 0; if (c.end && len <= 0) throw Error('"end" must be bigger than "start"');
      if (/arib|2084/.test(await probe(src, 'color_transfer'))) { const s0 = Math.max(0, ss - 1); await X('avconvert', ['--source', src, '--preset', 'Preset1920x1080', '--output', `${TMP}/${k}.mov`, ...(len ? ['--start', String(s0), '--duration', String(ss + len - s0 + 0.4)] : []), '--replace']); src = `${TMP}/${k}.mov`; if (len) ss -= s0; }
      const vf = [c.turn === 'left' ? 'transpose=2' : c.turn === 'right' ? 'transpose=1' : '', c.slow ? `setpts=${c.slow}*(PTS-STARTPTS)` : '', `scale='if(gt(iw,ih),min(iw,${long}),-2)':'if(gt(iw,ih),-2,min(ih,${long}))':flags=lanczos,scale=trunc(iw/2)*2:trunc(ih/2)*2,setsar=1`, c.look || '', 'fps=30'].filter(Boolean).join(',') + hide(c.blur);
      await ff('-ss', String(ss), ...(len ? ['-t', String(len)] : []), '-i', src, '-map', '0:v:0', '-an', '-vf', vf, '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'medium', '-crf', '25', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-map_metadata', '-1', '-movflags', '+faststart', '-fflags', '+bitexact', mp4);
      await ff('-i', mp4, '-frames:v', '1', '-map_metadata', '-1', '-q:v', '3', jpg); pack('v-' + k, 'video/mp4', mp4);
    } else {
      if (/heic$/i.test(src)) { await X('sips', ['-s', 'format', 'png', src, '--out', `${TMP}/${k}-h.png`]); src = `${TMP}/${k}-h.png`; }
      const sc = `scale='if(gt(iw,ih),min(iw,${Math.max(1000, long)}),-2)':'if(gt(iw,ih),-2,min(ih,${Math.max(1000, long)}))':flags=lanczos`; // drawings and cut-outs lie on a light sheet of paper
      if (c.sheet) { const png = `${TMP}/${k}.png`; await ff('-i', src, '-vf', `format=rgba,${sc},pad=iw+80:ih+80:40:40:color=black@0`, '-frames:v', '1', png); const wh = (await probe(png, 'width,height')).replace(',', 'x'); await ff('-f', 'lavfi', '-i', `color=c=0xe9ebea:s=${wh}`, '-i', png, '-filter_complex', '[0][1]overlay=format=auto,format=yuvj420p', '-frames:v', '1', '-map_metadata', '-1', '-q:v', '4', jpg); }
      else await ff('-i', src, '-vf', sc + hide(c.blur) + ',format=yuvj420p', '-frames:v', '1', '-map_metadata', '-1', '-q:v', '4', jpg);
    }
    pack('p-' + k, 'image/jpeg', jpg); const [w, h] = (await probe(jpg, 'width,height')).split(',').map(Number); cache[k] = [w, h]; console.log('ready', c.name, `${w}x${h}`); return {key: k, w, h};
  })()));
}
// the film's own sound: the same first second as its picture, a little longer (the picture loops, the sound does not), brought to one loudness
// snd: false = silent, 'file.m4a' = a finished sound, or {file, start, len}
async function voice(c) {
  if (c.film === false || !c.src || c.snd === false) return; const o = typeof c.snd === 'object' ? c.snd : {}, f = o.file ? index[o.file.toLowerCase()] : typeof c.snd === 'string' ? index[c.snd.toLowerCase()] : c.src; if (!f) return bad.push('No sound file for ' + c.name);
  const ch = (await X('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=codec_name:format=duration', '-of', 'csv=p=0', f])).stdout.trim().split('\n'); if (ch.length < 2) return; const whole = +ch.at(-1), ss = o.start ?? (o.file || typeof c.snd === 'string' ? 0 : c.start || 0), len = Math.min(whole - ss, o.len || (typeof c.snd === 'string' ? whole : Math.max(9, ((c.end || 0) - (c.start || 0)) * (c.slow || 1))));
  const st = fs.statSync(f), k = createHash('md5').update([f, st.size, ss, len, o.gain || '', 'a2'].join('|')).digest('hex').slice(0, 10), out = `${OUT}/a-${k}.js`; keep.add(`a-${k}.js`); c.a = k; if (/IMG_4076/i.test(f)) c.talk = 1; if (fs.existsSync(out)) return; const m4 = `${TMP}/${k}.m4a`;
  if (typeof c.snd === 'string') return pack('a-' + k, 'audio/mp4', f);
  const m = (await X('ffmpeg', ['-hide_banner', '-ss', String(ss), '-t', String(len), '-i', f, '-vn', '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'])).stderr, I = +(m.match(/I:\s+(-?[\d.]+) LUFS/g) || ['I: -20 LUFS']).at(-1).match(/-?[\d.]+/)[0], gain = Math.max(-12, Math.min(20, -17 - I + (o.gain || 0)));
  await ff('-ss', String(ss), '-t', String(len), '-i', f, '-vn', '-af', `aresample=48000,aformat=channel_layouts=stereo,highpass=f=60,volume=${gain.toFixed(1)}dB,alimiter=limit=0.8:level=0,afade=t=in:d=0.04,afade=t=out:st=${(len - 0.7).toFixed(2)}:d=0.7`, '-c:a', 'aac', '-b:a', '96k', '-map_metadata', '-1', m4); pack('a-' + k, 'audio/mp4', m4); console.log('sound', c.name, `${I} LUFS`, `${gain.toFixed(1)} dB`, `${len.toFixed(1)} s`);
}
const made = {}, queue = [[list.open, 1600], ...list.fights.map(c => [c, 1600]), ...list.shop.map(c => [c, 1000]), ...list.story.flatMap(s => [[s.hero, 1500], ...s.wall.map(c => [c, 1000])]), ...list.awards.map(c => [c, 1700]), [list.group, 1800]], work = async () => { for (let c; (c = queue.shift());) await one(...c).then(() => voice(c[0])).catch(e => bad.push(c[0].name + ': ' + String(e.stderr || e.message).slice(0, 300))); };
await Promise.all([work(), work(), work(), work(), voice(list.voice)]);
// people: a photo in new-people/ named after the person wins over the hooded figure
const PIC = process.env.PEOPLE || D + '/new-people', hoods = ['hood-left', 'hood-center', 'hood-right'], pics = fs.existsSync(PIC) ? fs.readdirSync(PIC) : [];
const ppl = await Promise.all(PEOPLE.map(async ([id, name, role], i) => { const own = pics.find(f => new RegExp(`^${id}\\.(png|webp|jpe?g)$`, 'i').test(f)); let src = own ? `${PIC}/${own}` : `${D}/incoming/figures/${hoods[i % 3]}.webp`, type = /webp$/i.test(src) ? 'image/webp' : /png$/i.test(src) ? 'image/png' : 'image/jpeg'; const k = createHash('md5').update(fs.readFileSync(src)).digest('hex').slice(0, 10); keep.add(`h-${k}.js`);
  if (own && type !== 'image/webp') { const o = `${TMP}/${k}.${type === 'image/png' ? 'png' : 'jpg'}`; await ff('-i', src, '-vf', "scale=-2:'min(ih,1400)':flags=lanczos", '-frames:v', '1', '-map_metadata', '-1', '-q:v', '2', o); src = o; } const [w, h] = (await probe(src, 'width,height')).split(',').map(Number);
  pack('h-' + k, type, src); if (own) console.log(`${id}: own photo (${own})`); return {id, name, role, key: k, w, h, own: own ? 1 : 0, solid: type === 'image/jpeg' ? 1 : 0}; })); fs.rmSync(TMP, {recursive: true}); { let n = 0; list.team = TEAM.map(g => g.map(() => ppl[n++])); }
for (const f of fs.readdirSync(OUT)) if (/^[pvha]-/.test(f) && !/^a-music/.test(f) && !keep.has(f)) fs.unlinkSync(`${OUT}/${f}`); // only old packs that this tool made
const slim = v => Array.isArray(v) ? v.map(slim) : v && typeof v === 'object' ? Object.fromEntries(['title', 'line', 'small', 'sheet', 'hero', 'wall', 'cap', 'slot', 'film', 'key', 'a', 'talk', 'w', 'h', 'id', 'name', 'role', 'own', 'solid'].filter(k => v[k] !== undefined && v[k] !== '' && !(k === 'name' && typeof v[k] === 'string')).map(k => [k, v[k]])) : v;
fs.writeFileSync(oldF, JSON.stringify({...Object.fromEntries(Object.entries(list).map(([k, v]) => [k, slim(v)])), cache})); console.log(keep.size, 'packs,', list.fights.length, 'fights'); if (news.length) console.log('\nFrom Leen:\n' + news.join('\n')); if (bad.length) console.log('\nPlease check:\n' + bad.join('\n'));
