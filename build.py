from pathlib import Path
from base64 import b64encode
import json,random,zipfile
from fontTools import subset
def text(f):return Path(f).read_text('utf8')
def enc(f):return b64encode(Path(f).read_bytes()).decode()
random.seed(95)
wood='<svg xmlns="http://www.w3.org/2000/svg" width="850" height="180">'
for y in range(0,180,60):
 wood+=f'<path d="M0 {y+1}h850" stroke="#50200e" opacity=".6" stroke-width="3"/><path d="M0 {y+4}h850" stroke="#ffc78e" opacity=".6"/>'
 for i in range(32):
  x=random.randrange(-110,850);v=random.randrange(y+5,y+59);l=random.randrange(24,270)
  wood+=f'<path d="M{x} {v}q{l//3} {random.randrange(-8,9)} {l} 0q-{l//2} {random.randrange(-6,7)} -{l} 0" fill="{random.choice(["#ffcf7a","#632916"])}" opacity=".23"/>'
code=text('herbs.js')+'\n'+text('game.js').replace("'v'+level%4","'v'+(level===4?6:level)")
html=text('page.html').replace('/*STYLE*/',text('style.css')+'#leaves.rain i{background:#f5faff90;width:2px;height:36px;animation:rain 1s linear infinite}@keyframes rain{to{translate:-6vw 71vh}}').replace('/*CODE*/',code)
font=subset.load_font('brush.ttf',subset.Options());s=subset.Subsetter();s.populate(text=html+'0123456789');s.subset(font);font.flavor='woff2';font.save('font.woff2')
html=html.replace('FONT',enc('font.woff2')).replace('STREET',enc('street.svg')).replace('WOOD',b64encode((wood+'</svg>').encode()).decode()).replace('/*POT*/',text('pot.svg')).replace('/*GIRL*/',json.dumps(text('girl.svg'),ensure_ascii=False)).replace('/*AUDIO*/',json.dumps({p.stem:'data:audio/mpeg;base64,'+enc(p) for p in Path('.').glob('*.mp3')})).replace('</body>','<!--'+text('OFL.txt').replace('--','—')+'--></body>')
Path('index.html').write_text(html,'utf8')
with zipfile.ZipFile('rongxia.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in ['index.html','page.html','style.css','game.js','herbs.js','street.svg','girl.svg','pot.svg','brush.ttf','OFL.txt','build.py',*Path('.').glob('*.mp3')]:z.write(f)
