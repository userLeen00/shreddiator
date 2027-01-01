# Puts every short sound into one file, assets/sounds.js, so that the page can play them without delay. Run after changing assets/sound.
import base64,glob,json,os
r=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d={os.path.basename(f)[:-4]:base64.b64encode(open(f,'rb').read()).decode() for f in sorted(glob.glob(r+'/assets/sound/*.m4a'))}
open(r+'/assets/sounds.js','w').write('window.__SND='+json.dumps(d)+';\n'); print(len(d))
