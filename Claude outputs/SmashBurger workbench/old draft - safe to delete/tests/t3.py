from playwright.sync_api import sync_playwright
import re,io
from PIL import Image,ImageChops
src=open('harness.py').read();R=src[src.index('R="""')+5:src.index('"""',src.index('R="""')+5)]
J=open('menu.js').read();bad=0
def ok(n,c,x=''):
  global bad
  if not c:bad+=1
  print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
D=dict(bp='medium',word=False,cta=True,social=True,sub=True,dim=True,surface='#ffffff',text='#1a1a1a',action='#1a1a1a')
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page();g.goto('file:///home/claude/sb/e.html');g.add_script_tag(content=J)
  def page(w,nc=False,h=760,**k):
    H=g.evaluate('([o,f])=>eval(f)(payload(o).payload)',[{**D,**k},'('+R+')'])
    if nc:H=re.sub(r'<!--E--><div class="w-embed"><(style|script).*?<!--/E-->','',H,flags=re.S)
    open('t3.html','w').write(H);v=b.new_page(viewport={'width':w,'height':h});v.goto('file:///home/claude/sb/t3.html');v.wait_for_timeout(150);return v
  img=lambda v:Image.open(io.BytesIO(v.screenshot())).convert('RGB')
  for l in ('dropdown','full','left','right','overlay'):
    for bp,w in (('large',1280),('xl',1440),('xxl',1920)):
      for nc in (0,1):
        a=page(w,nc,layout=l,bp=bp);r=page(w,nc,layout=l);same=ImageChops.difference(img(a),img(r)).getbbox() is None;a.close();r.close()
        n=page(w-1,nc,layout=l,bp=bp);c=not n.is_visible('[popover]') and n.is_visible('[popovertargetaction=toggle]');n.click('[popovertargetaction=toggle]');n.wait_for_timeout(400);o=n.evaluate("document.querySelector('[popover]').matches(':popover-open')") and n.is_visible('.sb-nav-action');s=n.evaluate('document.documentElement.scrollWidth<=innerWidth')
        n2=page(390,nc,layout=l,bp=bp);r2=page(390,nc,layout=l)
        for q in(n2,r2):q.click('[popovertargetaction=toggle]');q.wait_for_timeout(450)
        same2=ImageChops.difference(img(n2),img(r2)).getbbox() is None;[q.close() for q in(n,n2,r2)]
        ok(f'{l} {bp} {"no code" if nc else ""}',same and c and o and s and same2,(same,c,o,s,same2))
  for soc in('icons','both','labels'):
    for l in('dropdown','overlay'):
      v=page(390,True,layout=l,soc=soc);v.click('[popovertargetaction=toggle]');v.wait_for_timeout(300)
      ls=v.get_by_role('link',name='Instagram');ok(f'social {soc} {l}: named for screen readers',ls.count()==1 and ls.is_visible());ok(f'social {soc} {l}: icons',v.locator('.sb-nav-social svg').count()==(0 if soc=='labels' else 2));v.close()
  v=page(390,True,layout='left',dimc='#cc0044',dims='60',blur=True);v.click('[popovertargetaction=toggle]');v.wait_for_timeout(300);cs=v.evaluate("(()=>{const c=getComputedStyle(document.querySelector('[popover]'),'::backdrop');return c.backgroundColor+c.backdropFilter})()");ok('backdrop colour, strength and blur',cs=='rgba(204, 0, 68, 0.6)blur(6px)',cs)
  # workbench
  v=b.new_page(viewport={'width':1440,'height':900});er=[];v.on('pageerror',lambda e:er.append(str(e)));v.goto('file:///home/claude/sb/index.html');v.wait_for_timeout(600)
  v.click('[data-value=both]');v.click('[data-set=blur]');v.evaluate("(()=>{const i=document.querySelector('input[data-set=dimc]');i.value='#14342b';i.dispatchEvent(new Event('input'))})()");v.click('[data-value="60"]');v.wait_for_timeout(500);v.locator('.wb-controls').evaluate('e=>e.scrollTop=9999');v.screenshot(path='w1.png')
  v.click('[data-value=overlay]');v.wait_for_timeout(200);ok('page-behind options hide for overlay',not v.is_visible('[data-set=blur]'))
  v.click('[data-set=social]');ok('icon choice hides with socials off',not v.is_visible('[data-value=icons]'))
  v.click('.wb-summary');v.click('[data-value=xl]');v.click('[data-device=Desktop]');v.wait_for_timeout(300);ok('desktop preview shows full menu at Below 1440',not v.is_visible('#wb-toggle'));v.locator('.wb-controls').evaluate('e=>e.scrollTop=150');v.screenshot(path='w2.png');ok('no page errors',not er,er)
  a=Image.open('w1.png');c=Image.open('w2.png');s=Image.new('RGB',(2890,900),'red');s.paste(a,(0,0));s.paste(c,(1450,0));s.save('w.png')
print('failures',bad)
