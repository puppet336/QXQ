p.set_default_timeout(3500)
for w,h in [(1366,768),(1024,768),(1920,1080),(390,844),(375,667),(320,640),(768,1024),(844,390)]:
 p.set_viewport_size(dict(width=w,height=h));print(w,p.evaluate('''()=>Object.fromEntries(['article','.guest','nav','#trays','#cook','.counter','#hint','.brand'].map(k=>{let el=document.querySelector(k),{x,y,width,height}=el.getBoundingClientRect();return [k,[x,y,width,height].map(Math.round)]}))'''))
p.set_viewport_size(dict(width=390,height=844))
def click(q):p.locator(q).click()
click('#listen');p.wait_for_timeout(500);print('audio',p.evaluate('[playing.currentTime,ctx.state]'));click('#sound');click('#help');click('.close');click('#book');click('.tiles button:last-child');click('.close');click('#types button:first-child');click('#cook');click('#types button:nth-child(2)');click('#trays button:last-child');click('#trays button:first-child');click('#cook');assert p.inner_text('#count')=='1 / 2';click('#trays button:first-child')
for n,(t,a,second) in enumerate([(2,1,2),(1,4,5),(3,6,4),(4,2,3),(2,1,3)]):
 if n==2:p.reload();p.set_viewport_size(dict(width=1366,height=768))
 click(f'#types button:nth-child({t})');click(f'#trays button:nth-child({a})');click(f'#trays button:nth-child({second})');click('#cook');click('#next');print('pass',n+1)
click('#again');click('#book');assert '6/6' in p.inner_text('h2');print('all OK')
