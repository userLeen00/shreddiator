# Makes the opening film (wide and tall) and its sound from the team's own films: the fight, very fast cuts of the people, then all of it rewinding.
# Only reads the Hackerspace folder. Run:  python3 tools/intro.py   then   ./build.sh
import subprocess, os, tempfile, pathlib
H = pathlib.Path.home() / 'Desktop/Hackerspace/01_Robots/Shreddiator'; V = H / 'Videos/From-Osama-WhatsApp'; HERE = OUT = pathlib.Path(__file__).parent / 'pictures'; T = tempfile.mkdtemp()
def ff(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True)
def src(n): return next(p for p in V.rglob('*') if p.stem == n)
A0, A1 = 33.3, 37.6            # the UP CLOSE shot, one take. The hit is at 35.77
COLS = [[('IMG_4078', .9), ('IMG_4008', 33.4), ('IMG_4006', 1.0), ('IMG_4078', 5.0), ('IMG_4008', 37.2), ('IMG_4057', .4)],
        [('IMG_4006', 4.5), ('IMG_3943', .15), ('IMG_3987', 41.2), ('IMG_4002', 3.6), ('IMG_4078', 7.3), ('IMG_4002', 1.0)],
        [('IMG_3943', 2.45), ('IMG_4064', 30), ('IMG_4008', 34.4), ('IMG_4057', 2.8), ('IMG_3943', 1.15), ('IMG_4078', 0.05)]]
D, SPEED = .4, 3.5             # each picture 0.4 s, the three columns change one after the other
X = ['-c:v', 'libx264', '-preset', 'fast', '-crf', '14', '-pix_fmt', 'yuv420p', '-r', '30', '-an']; n = 0
def piece(name, ss, d):
    global n; n += 1; s = src(name); tr = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=color_transfer', '-of', 'csv=p=0', s], capture_output=True, text=True).stdout
    if 'arib' in tr or '2084' in tr:
        m = f'{T}/h{n}.mov'; subprocess.run(['avconvert', '--source', str(s), '--preset', 'Preset1920x1080', '--output', m, '--start', str(max(0, ss - .5)), '--duration', '1.6', '--replace'], check=True, capture_output=True); s, ss = m, min(ss, .5)
    o = f'{T}/p{n}.mp4'; ff('-ss', ss, '-t', d + .1, '-i', s, '-frames:v', round(d * 30), '-vf', 'fps=30,scale=720:1280:force_original_aspect_ratio=decrease:flags=lanczos,pad=720:1280:(ow-iw)/2:(oh-ih)/2:color=0x0b0d0f,setsar=1', *X, o); return o
def concat(fs, o):
    open(f'{T}/l.txt', 'w').write(''.join(f"file '{f}'\n" for f in fs)); ff('-f', 'concat', '-safe', 0, '-i', f'{T}/l.txt', *X, o); return o
P = [[piece(a, b, D) for a, b in c] for c in COLS]; black = f'{T}/b.mp4'; N = round(D * 30); L = N * 6
for j, c in enumerate(P): concat(c, f'{T}/c{j}.mp4')
ff('-i', f'{T}/c0.mp4', '-i', f'{T}/c1.mp4', '-i', f'{T}/c2.mp4', '-filter_complex', ''.join(f'[{j}]scale=404:718,trim=start_frame={j * 4},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop={j * 4},pad=426:720:11:1:color=0x0b0d0f[q{j}];' for j in range(3)) + '[q0][q1][q2]hstack=3,pad=1280:720:1:0:color=0x0b0d0f', '-frames:v', L, *X, f'{T}/cw.mp4')
order = [(0, 0), (2, 0), (1, 2), (1, 0), (0, 3), (2, 1), (1, 1), (1, 3), (2, 2), (0, 1), (2, 5), (0, 5)]
short = []
for k, (j, i) in enumerate(order): o = f'{T}/s{k}.mp4'; ff('-i', P[j][i], '-frames:v', 6, *X, o); short.append(o)
concat(short, f'{T}/ct.mp4')
F = src('IMG_4011'); ff('-ss', A0, '-t', A1 - A0, '-i', F, '-vf', 'transpose=2,scale=1280:720,fps=30,setsar=1,eq=contrast=1.16:saturation=1.25:gamma=.94', *X, f'{T}/fw.mp4'); ff('-ss', A0, '-t', A1 - A0, '-i', F, '-vf', 'scale=720:1280,fps=30,setsar=1,eq=contrast=1.16:saturation=1.25:gamma=.94', *X, f'{T}/ft.mp4')
for k in 'wt':
    f = concat([f'{T}/f{k}.mp4', f'{T}/c{k}.mp4'], f'{T}/go{k}.mp4'); w = 1280 if k == 'w' else 720
    ff('-i', f, '-vf', f"reverse,setpts=PTS/{SPEED},fps=30,rgbashift=rh=9:bh=-9,eq=saturation=.55:contrast=1.12,drawbox=x=0:y='mod(t*2300\\,ih)':w=iw:h=26:color=white@.22:t=fill,drawbox=x=0:y='mod(t*1500+300\\,ih)':w=iw:h=9:color=white@.4:t=fill,drawgrid=w=iw:h=4:t=1:c=black@.22", *X, f'{T}/r{k}.mp4')
    concat([f, f'{T}/r{k}.mp4'], f'{T}/z.mp4'); ff('-i', f'{T}/z.mp4', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', 26, '-g', 30, '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-map_metadata', -1, '-an', OUT / f'intro-{"wide" if k == "w" else "tall"}.mp4')
# the same seconds of sound: the grinding, the crowd, and both again backwards
C = 6 * D; ff('-ss', A0, '-t', A1 - A0, '-i', F, '-ss', 0.3, '-t', C, '-i', src('IMG_4078'), '-filter_complex', f'[0:a]aresample=48000,aformat=channel_layouts=stereo,volume=-3dB[a];[1:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-15:TP=-2,aresample=48000,afade=t=out:st={C - .05}:d=0.05[b];[a][b]concat=n=2:v=0:a=1,alimiter=limit=0.8:level=0', f'{T}/go.wav')
ff('-i', f'{T}/go.wav', '-filter_complex', f'[0:a]asplit[a][b];[b]areverse,asetrate={int(48000 * SPEED)},aresample=48000,lowpass=f=7000,volume=-4dB,afade=t=out:st={(A1 - A0 + C) / SPEED - .08}:d=0.08[r];[a][r]concat=n=2:v=0:a=1', '-c:a', 'aac', '-b:a', '128k', '-map_metadata', -1, OUT / 'intro.m4a')
# the drawing on its sheet
CAD = H / 'Design/From-brand-guide/cad-materials.png'
for nm, w, h, s, y in (('wide', 1600, 900, '900:-1', 'H-h-60'), ('tall', 900, 1600, '640:-1', '(H-h)/2+170')):
    ff('-f', 'lavfi', '-i', f'color=c=0xdfe4e8:s={w}x{h}', '-i', CAD, '-filter_complex', f'[0]drawgrid=w=50:h=50:t=1:c=0x7f93a8@.28,drawgrid=w=250:h=250:t=2:c=0x7f93a8@.4[g];[1]scale={s}:flags=lanczos[c];[g][c]overlay=(W-w)/2:{y}', '-frames:v', 1, OUT / f'plan-{nm}.png')
# the drawing of the spinning bar, lying on the same paper
ff('-f', 'lavfi', '-i', 'color=c=0xdfe4e8:s=1600x1080', '-i', HERE / 'image31.png', '-filter_complex', '[0]drawgrid=w=50:h=50:t=1:c=0x7f93a8@.28,drawgrid=w=250:h=250:t=2:c=0x7f93a8@.4[g];[1]crop=iw:ih-24:0:24,transpose=1,scale=1340:-1:flags=lanczos[c];[g][c]overlay=(W-w)/2:(H-h)/2', '-frames:v', 1, OUT / 'plan-bar.png')
# the deck drawing without the handwritten note in its corner
SEG = lambda a, b, c, d: f"lt(hypot(X-({a})-({c}-({a}))*clip(((X-{a})*({c}-{a})+(Y-{b})*({d}-{b}))/{(c - a) ** 2 + (d - b) ** 2},0,1),Y-({b})-({d}-({b}))*clip(((X-{a})*({c}-{a})+(Y-{b})*({d}-{b}))/{(c - a) ** 2 + (d - b) ** 2},0,1)),7)"
ON = '(' + SEG(108, 128, 121, 149) + '+' + SEG(121, 149, 153, 163) + ')'; PX = lambda c, v: f"if({ON},{v},{c}(X,Y))"
ff('-i', HERE / 'image36-note.png', '-vf', f"format=rgba,geq=r='{PX('r', 61)}':g='{PX('g', 125)}':b='{PX('b', 190)}':a='if(lt(X,W*.215)*lt(Y,H*.365-X*.55+16*between(X,88,108)),0,alpha(X,Y))'", '-frames:v', 1, OUT / 'image36.png')
# the award: the students' names and small portraits on the screen behind them are blurred, the people in front are untouched
BOX = [(0, 0, 420, 152), (600, 0, 330, 160), (0, 178, 250, 98), (338, 180, 116, 50), (712, 178, 198, 40), (0, 300, 126, 250), (0, 605, 190, 70), (408, 578, 34, 40), (602, 562, 23, 40), (250, 236, 13, 38), (910, 178, 8, 34), (706, 180, 6, 38)]
g = f"[0]split={len(BOX) + 1}[o0]" + ''.join(f'[i{k}]' for k in range(len(BOX))) + ';' + ''.join(f"[i{k}]crop={w}:{h}:{x}:{y},scale=iw/14:ih/14:flags=area,scale={w}:{h}:flags=bicubic[b{k}];" for k, (x, y, w, h) in enumerate(BOX)) + ';'.join(f'[o{k}][b{k}]overlay={x}:{y}[o{k + 1}]' for k, (x, y, w, h) in enumerate(BOX))
ff('-i', HERE.parent.parent / 'incoming/photos/university-award.jpg', '-filter_complex', g, '-map', f'[o{len(BOX)}]', '-frames:v', 1, '-map_metadata', -1, '-q:v', 2, OUT / 'award-blurred.jpg')
print('intro made')
