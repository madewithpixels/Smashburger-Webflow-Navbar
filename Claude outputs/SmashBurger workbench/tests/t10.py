from playwright.sync_api import sync_playwright
bad=0
def ok(n,c,x=''):
    global bad;bad+=not c;print('ok  ' if c else 'FAIL',n,'' if c else x)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  g=b.new_page(viewport={'width':1440,'height':900});err=[];g.on('pageerror',lambda e:err.append(str(e)))
  g.goto('file:///home/claude/sb/index.html');g.wait_for_timeout(700)
  fr=lambda:[f for f in g.frames if f!=g.main_frame][0]
  setv=lambda k,v:g.evaluate("([k,v])=>document.querySelector(`[data-set=${k}][data-value='${v}']`).click()",[k,v])
  tog=lambda k:g.evaluate("k=>document.querySelector(`[data-set=${k}]`).click()",k)
  def fld(k,v):
    g.evaluate("([k,v])=>{const e=document.querySelector(`input[data-field=${k}]`);e.value=v;e.dispatchEvent(new Event('input'))}",[k,str(v)]);g.wait_for_timeout(480)
  # sample the panel over time from the css, by opening it slowly
  probe="""async()=>{const P=document.querySelector('[popover]'),w=t=>new Promise(r=>setTimeout(r,t));if(P.matches(':popover-open'))P.hidePopover();await w(900);P.showPopover({source:document.querySelector('[popovertargetaction=toggle]')});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const c=getComputedStyle(P),m=new DOMMatrix(c.transform);const a=[Math.round(m.e),Math.round(m.f),+(+c.opacity).toFixed(2),P.offsetWidth,P.offsetHeight];await w(900);const n=new DOMMatrix(getComputedStyle(P).transform);return{a,end:[n.e,n.f,+getComputedStyle(P).opacity]}}"""
  fld('open',800);g.wait_for_timeout(600)
  g.wait_for_timeout(1200)
  for L in('dropdown','full','left','right','overlay'):
    setv('layout',L);g.wait_for_timeout(400)
    for m in('auto','down','up','left','right','fade','none','custom'):
      setv('move',m);g.wait_for_timeout(1300)
      r=fr().evaluate(probe);x,y,op,w,h=r['a'];end=r['end']==[0,0,1]
      k={'dropdown':'down','full':'down','left':'left','right':'right','overlay':'fade'}[L] if m=='auto' else m
      good={'down':y<0 and x==0,'up':y>0 and x==0,'left':x<0 and y==0,'right':x>0 and y==0,'fade':x==y==0 and op<1,'none':x==y==0 and op==1,'custom':x==y==0 and op==1}[k]
      if L in('left','right','overlay') and k in('down','up','left','right'):good=good and op==1 and abs(x or y)>.5*(w if x else h)
      ok(f'{L} {m}',good and end,r)
  setv('layout','dropdown');setv('move','up');fld('dist',120);g.wait_for_timeout(1400);r=fr().evaluate(probe);ok('distance 120',60<r['a'][1]<=120,r)
  # timings and custom hold
  css=lambda:fr().evaluate("document.getElementById('css').textContent")
  fld('open',400);fld('close',600);g.wait_for_timeout(1500)
  c=fr().evaluate("async()=>{const P=document.querySelector('[popover]');if(!P.matches(':popover-open'))P.showPopover();const a=getComputedStyle(P).transitionDuration;P.hidePopover();return[a,getComputedStyle(P).transitionDuration]}");ok('times',c==['0.4s','0.6s'],c);g.wait_for_timeout(900)
  setv('stag','in');fld('step',50);g.wait_for_timeout(1800)
  look='''async()=>{const P=document.querySelector('[popover]'),w=t=>new Promise(r=>setTimeout(r,t)),items=()=>[...document.querySelectorAll('[popover]>div:first-of-type>*'),P.querySelector(':scope>a'),P.querySelector(':scope>div:last-child')].map(e=>+(+getComputedStyle(e).opacity).toFixed(2));if(P.matches(':popover-open'))P.hidePopover();await w(1600);P.showPopover();await w(130);const a=items();await w(1200);const b=items();P.hidePopover();await w(200);const c=items(),pc=+(+getComputedStyle(P).opacity).toFixed(2);await w(1300);return{a,b,c,pc,d:getComputedStyle(P).visibility}}'''
  r=fr().evaluate(look);dn=lambda a:all(x>=y for x,y in zip(a,a[1:]))
  ok('stagger in',dn(r['a']) and r['a'][0]>r['a'][3] and r['a'][5]==0 and set(r['b'])=={1},r);ok('in only: links leave together',len(set(r['c']))==1 and r['d']=='hidden',r)
  setv('stag','both');g.wait_for_timeout(1800);r=fr().evaluate(look)
  ok('stagger out, last first',r['c'][0]>r['c'][3] and r['c'][3]>=r['c'][4] and r['pc']==1 and r['d']=='hidden' and set(r['b'])=={1},r)
  setv('layout','left');setv('move','auto');fld('dist','');g.wait_for_timeout(1900);r=fr().evaluate(look);ok('stagger out in a drawer',r['c'][0]>r['c'][3] and r['d']=='hidden',r)
  setv('layout','dropdown');g.wait_for_timeout(1500);g.screenshot(path='stag.png')
  setv('stag','off');setv('ease','bounce');ok('bounce','1.56' in css());fld('dist','');setv('layout','left');setv('move','auto');g.wait_for_timeout(200);ok('no bounce on full slides','1.56' not in css() and g.locator('[data-set=ease][data-value=bounce]').evaluate('e=>e.hidden'))
  setv('layout','dropdown');setv('move','custom');fld('close',600);g.wait_for_timeout(1200)
  r=fr().evaluate("""async()=>{const P=document.querySelector('[popover]'),log=[];window.Webflow={require:n=>({emit:e=>log.push(n+':'+e)})};['sb-open','sb-close'].forEach(n=>document.addEventListener(n,e=>log.push('dom:'+n+':'+(e.detail.panel===P))));const w=t=>new Promise(r=>setTimeout(r,t));if(!P.matches(':popover-open')){P.showPopover();await w(100)}
    log.length=0;P.hidePopover();const at=[getComputedStyle(P).visibility];await w(350);at.push(getComputedStyle(P).visibility);await w(450);at.push(getComputedStyle(P).visibility);P.showPopover();await w(60);return{log,at}}""")
  ok('custom: stays 600ms then goes',r['at']==['visible','visible','hidden'],r);ok('custom: tells page and Webflow',r['log']==['dom:sb-close:true','ix3:sb-close','dom:sb-open:true','ix3:sb-open'],r)
  ok('custom hides distance and easing',g.locator('[data-field=dist]').evaluate_all('a=>a.length')==1 and g.evaluate("document.querySelector('input[data-field=dist]').closest('label').hidden"))
  setv('move','auto');setv('stag','both');g.wait_for_timeout(1500)
  r=fr().evaluate('''async()=>{const h=document.querySelector('[data-sb-menu]'),P=h.querySelector('[popover]'),w=t=>new Promise(r=>setTimeout(r,t));if(!P.matches(':popover-open'))P.showPopover();await w(700);h.setAttribute('data-open-time','1234');h.setAttribute('data-stagger-delay','90ms');h.setAttribute('data-arrow-turn','90');const sc=document.createElement('script');sc.textContent=[...document.scripts].map(s=>s.textContent).find(x=>x.includes('sbMenu'));document.body.append(sc);const c=getComputedStyle(P),i=getComputedStyle(P.querySelectorAll('.sb-nav-links>*')[2]).transitionDelay;const d=document.querySelector('.sb-nav-dim'),q=getComputedStyle(d);P.querySelector('details').open=true;await w(400);const m=new DOMMatrix(getComputedStyle(P.querySelector('.sb-nav-chevron')).transform);const out=[c.transitionDuration,i,q.opacity,q.backgroundColor,Math.round(Math.atan2(m.b,m.a)*57.3)];h.setAttribute('data-scroll-lock','on');out.push(getComputedStyle(document.documentElement).overflowY);h.setAttribute('data-scroll-lock','off');out.push(getComputedStyle(document.documentElement).overflowY);h.removeAttribute('style');return out}''')
  ok('edited attributes take effect',r==['1.234s','0.18s','1','rgba(0, 0, 0, 0.4)',135,'hidden','visible'],r);setv('stag','off');g.wait_for_timeout(600)
  # scroll lock
  setv('move','auto');lock=lambda:fr().evaluate("getComputedStyle(document.documentElement).overflowY")
  for L,l,w in(('dropdown','auto','visible'),('dropdown','on','hidden'),('left','auto','hidden'),('left','off','visible'),('overlay','auto','hidden')):
    setv('layout',L);setv('lock',l);g.wait_for_timeout(900);ok(f'lock {L} {l}',lock()==w,lock())
  setv('lock','auto')
  # lines
  for L in('dropdown','left'):
    setv('layout',L)
    for n in '0123':
      setv('lines',n);g.wait_for_timeout(700)
      q='[popovertargetaction=toggle]' if L=='dropdown' else '[popovertargetaction=hide]'
      r=fr().evaluate("q=>{const b=document.querySelector(q);return{t:b.innerText.trim(),bars:[...b.querySelectorAll('.sb-nav-bar')].map(e=>{const m=new DOMMatrix(getComputedStyle(e).transform),r=e.getBoundingClientRect();return[Math.round(Math.atan2(m.b,m.a)*57.3),Math.round(r.top+r.height/2-b.getBoundingClientRect().top)]}),w:b.offsetWidth}}",q)
      ang=[a for a,_ in r['bars']];cy={y for a,y in r['bars'] if a}
      ok(f'{L} {n} lines',len(ang)==int(n) and {'0':r['t'] in('Menu','Close'),'1':ang==[45],'2':ang==[45,-45],'3':ang==[45,0,-45]}[n] and len(cy)<=1,r)
      g.locator('#wb-view').screenshot(path=f'l{L[0]}{n}.png')
  setv('lines','3');setv('layout','dropdown')
  # arrow
  fld('arrowTurn',90);g.wait_for_timeout(900);fr().evaluate("document.querySelector('details').open=true");g.wait_for_timeout(500)
  ok('arrow turn',fr().evaluate("(()=>{const m=new DOMMatrix(getComputedStyle(document.querySelector('.sb-nav-chevron')).transform);return Math.round(Math.atan2(m.b,m.a)*57.3)})()")==135)
  tog('arrow');g.wait_for_timeout(300);ok('arrow off',fr().locator('.sb-nav-chevron').count()==0);tog('arrow')
  # content
  fld('brandName','Bob & <b>Co</b>');fld('brandLink','/home');fld('ctaText','Book');fld('ctaLink','/book');g.wait_for_timeout(300)
  ok('texts',fr().inner_text('.sb-nav-brand')=='Bob & <b>Co</b>' and fr().get_attribute('.sb-nav-brand','href')=='/home' and fr().inner_text('.sb-nav-action')=='Book' and fr().get_attribute('.sb-nav-action','href')=='/book')
  g.click('[data-open=astro]');g.wait_for_timeout(200)
  g.evaluate("document.addEventListener('copy',e=>setTimeout(()=>0),false)")
  cap="""()=>{let got;const s=DataTransfer.prototype.setData;DataTransfer.prototype.setData=function(t,v){got=v;return s.call(this,t,v)};document.querySelector(Q).click();DataTransfer.prototype.setData=s;return got}"""
  a=g.evaluate(cap.replace('Q',"'#wb-code-copy'"));ok('astro text',a and 'brand = "Bob & <b>Co</b>"' in a and 'href={brandLink}' in a and 'buttonLink = "/book"' in a,a and a[:900])
  g.keyboard.press('Escape')
  tog('brand');g.wait_for_timeout(300);ok('no brand, button stays right',fr().evaluate("(()=>{const r=document.querySelector('.sb-nav-button').getBoundingClientRect();return innerWidth-r.right})()")<=26 and fr().locator('.sb-nav-brand').count()==0)
  tog('nav');g.wait_for_timeout(200);ok('no links',fr().locator('.sb-nav-links').count()==0);tog('cta');tog('social');g.wait_for_timeout(200);ok('empty warning',g.inner_text('#wb-empty')!='')
  w=g.evaluate(cap.replace('Q',"'#wb-copy'"));ok('webflow copy still valid',w and '@webflow/XscpData' in w)
  g.click('#wb-reset');g.wait_for_timeout(400);ok('reset',fr().inner_text('.sb-nav-brand')=='Your brand' and g.inner_text('#wb-empty')=='')
  g.evaluate("scrollTo(0,0)")
  for i in('wb-motion','wb-text'):
    t=g.locator(f'[popovertarget={i}][data-beside]');t.scroll_into_view_if_needed();t.click();g.wait_for_timeout(700);g.screenshot(path=i+'.png');g.keyboard.press('Escape')
  # reduced motion
  g.emulate_media(reduced_motion='reduce');ok('reduced motion',fr().evaluate("getComputedStyle(document.querySelector('[popover]')).transitionDuration").split(',')[0] in('0s','1e-05s') or 'none' in fr().evaluate("getComputedStyle(document.querySelector('[popover]')).transitionProperty"));g.emulate_media(reduced_motion='no-preference')
  g.set_viewport_size({'width':390,'height':844});g.wait_for_timeout(300);t=g.locator('[popovertarget=wb-motion][data-beside]');t.scroll_into_view_if_needed();t.click();g.wait_for_timeout(300);g.screenshot(path='mph.png');ok('phone width',g.evaluate("document.documentElement.scrollWidth")<=390)
  ok('no errors',not err,err)
print('failures',bad)
