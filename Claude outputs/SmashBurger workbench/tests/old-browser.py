from playwright.sync_api import sync_playwright
from PIL import Image
LAY=['dropdown','full','left','right','overlay'];bad=0;S=[]
T='[popovertargetaction=toggle]'
with sync_playwright() as p:
  B={'new':p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']),'old':p.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox'])}
  print({k:b.version for k,b in B.items()})
  for l in LAY:
    R={}
    for k,b in B.items():
      r={};er=[];v=b.new_page(viewport={'width':390,'height':760});v.on('pageerror',lambda e:er.append(str(e)[:150]));v.goto(f'file:///home/claude/sb/rt-{l}.html');v.wait_for_timeout(250)
      st=lambda:v.evaluate("(p=>p.hasAttribute('data-sb-open')||(window.CSS.supports('selector(:popover-open)')&&p.matches(':popover-open')))(document.querySelector('[popover]'))")
      vis=lambda:v.evaluate("(p=>{const c=getComputedStyle(p),r=p.getBoundingClientRect();return [c.visibility,+c.opacity,c.display,...[r.x,r.y,r.width,r.height].map(Math.round)]})(document.querySelector('[popover]'))")
      v.evaluate("window.ev=[];['sb-open','sb-close'].forEach(n=>document.addEventListener(n,()=>ev.push(n)))")
      r['closed']=[st(),vis()[0]];v.focus(T);v.keyboard.press('Enter');v.wait_for_timeout(600);r['open']=[st()]+vis()
      r['lock']=v.evaluate("getComputedStyle(document.documentElement).overflowY");r['dim']=v.evaluate("(e=>e?+getComputedStyle(e).opacity:0)(document.querySelector('.sb-nav-dim'))")
      v.screenshot(path=f'old-{l}-{k}.png');S.append(Image.open(f'old-{l}-{k}.png').convert('RGB'))
      v.click('summary');v.wait_for_timeout(300);r['submenu']=[v.locator('.sb-nav-sub-link').first.is_visible(),st()]
      v.keyboard.press('Escape');v.wait_for_timeout(450);r['esc']=[st(),vis()[0],v.evaluate("document.activeElement.getAttribute('popovertargetaction')")]
      v.click(T);v.wait_for_timeout(450);v.click('.sb-nav-links-tall a, .sb-nav-links a');v.wait_for_timeout(450);r['link']=st()
      v.click(T);v.wait_for_timeout(450)
      if l in('dropdown','full'):v.click(T);v.wait_for_timeout(400);r['toggle']=st()
      else:v.click('[popovertargetaction=hide]');v.wait_for_timeout(400);r['close']=st()
      if st():v.keyboard.press('Escape')
      v.click(T);v.wait_for_timeout(450)
      if l!='overlay':v.mouse.click({'left':375}.get(l,10),740);v.wait_for_timeout(400);r['outside']=st()
      else:v.keyboard.press('Escape')
      v.focus(T);v.keyboard.press('Enter');v.wait_for_timeout(450)
      for _ in range(18):
        v.keyboard.press('Tab')
        if not st():break
      r['tabout']=st()
      v.focus(T);v.keyboard.press('Enter');v.wait_for_timeout(400);v.set_viewport_size({'width':1200,'height':700});v.wait_for_timeout(500);r['wide']=[st()]+vis()
      r['ev']=v.evaluate("ev.length");r['err']=er;R[k]=r;v.close()
    for q in R['new']:
      if R['new'][q]!=R['old'][q]:print(l,q,'NEW',R['new'][q],'OLD',R['old'][q])
    print(l,'done')
  o=Image.new('RGB',(5*410,2*770),'white')
  for i,s in enumerate(S):o.paste(s,((i//2)*410,(i%2)*770))
  o.save('oldsheet.png')
