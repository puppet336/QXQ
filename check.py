from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as pl:
 b=pl.chromium.launch(executable_path=r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',args=['--allow-file-access-from-files'])
 p=b.new_page(); p.on('pageerror',lambda e: print('ERROR',e)); p.on('console',lambda m: print(m.text[:130]) if m.type=='error' else None)
 def shot(name,w,h):
  p.set_viewport_size(dict(width=w,height=h));p.wait_for_timeout(450);p.screenshot(path=name+'.png',full_page=True)
 if 'art' in sys.argv:
  p.goto(Path('street.svg').resolve().as_uri());shot('scene',1200,540)
 else:
  p.goto(Path('index.html').resolve().as_uri());p.evaluate('document.fonts.ready'); shot('desktop',1366,768);shot('phone',390,844)
  if 'test' in sys.argv:exec(Path('test.py').read_text('utf8'))
 b.close()