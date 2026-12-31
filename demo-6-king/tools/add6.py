# Demo 6: puts Leen's new photos (tools/new6) into assets/media and writes src/plus.json. inside-front-face.jpg was left out on purpose: a person is visible behind the glass.
import base64, hashlib, io, json, pathlib, sys
from PIL import Image, ImageOps, ImageFilter, ImageDraw
H = pathlib.Path(__file__).resolve().parent.parent; out = {}
def put(name, im, cap):
    im = ImageOps.exif_transpose(im).convert('RGB'); im.thumbnail((1500, 1500)); b = io.BytesIO(); im.save(b, 'JPEG', quality=84); b = b.getvalue(); k = hashlib.sha1(b).hexdigest()[:10]
    (H / f'assets/media/p-{k}.js').write_text(f'__M("p-{k}","image/jpeg","{base64.b64encode(b).decode()}")'); out[name] = dict(cap=cap, film=False, key=k, w=im.width, h=im.height)
for n, c in [('inside-top', 'Everything inside, seen from above'), ('inside-front', 'The names on the front plate'), ('inside-side', 'The long side of the weapon, up'), ('inside-plate', 'The name plate, back on')]: put(n, Image.open(H / f'tools/new6/{n}.jpg'), c)
if len(sys.argv) > 1:
    src = Image.open(sys.argv[1]).convert('RGB'); a = src.transform((1500, 330), Image.QUAD, (318, 1488, 325, 1692, 1300, 1720, 1318, 1502), Image.BICUBIC); a.save(H / 'tools/new6/plate.png')
    e = src.crop((980, 1566, 1290, 1682)).convert('L').resize((1240, 464), Image.LANCZOS); e.save(H / 'tools/new6/ebtikar-raw.png')
put('plate', Image.open(H / 'tools/new6/plate.png'), 'The real front plate of the robot'); (H / 'src/plus.json').write_text(json.dumps(out)); print(out.keys())
