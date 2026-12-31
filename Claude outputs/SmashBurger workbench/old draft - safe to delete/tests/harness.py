from playwright.sync_api import sync_playwright
import json,re,itertools
from PIL import Image
J=open('/home/claude/sb/menu.js').read()
R="""(P)=>{const N=Object.fromEntries(P.nodes.map(n=>[n._id,n])),S=Object.fromEntries(P.styles.map(s=>[s._id,s.name]));const h=i=>{const n=N[i];if(n.text)return n.v;if(n.type==='HtmlEmbed')return '<!--E--><div class="w-embed">'+n.v+'</div><!--/E-->';const a=[...(n.data.xattr||[]),...(n.data.attributes||[])];if(n.data.link)a.push({name:'href',value:n.data.link.url});return '<'+n.tag+' class="'+n.classes.map(c=>S[c]).join(' ')+'" '+a.map(x=>x.name+'="'+x.value+'"').join(' ')+'>'+n.children.map(h).join('')+'</'+n.tag+'>'};const m={medium:991,small:767,tiny:479},M={large:1280,xl:1440,xxl:1920};const q=(s,k,v)=>{const i=k.indexOf('_'),bp=i<0?k:k.slice(0,i),st=i<0?'':k.slice(i+1);const r='.'+s.name+(st?(st==='backdrop'?'::':':')+st:'')+'{'+v.styleLess+'}';return bp==='main'?r:M[bp]?'@media(min-width:'+M[bp]+'px){'+r+'}':'@media(max-width:'+m[bp]+'px){'+r+'}'};const css=P.styles.map(s=>'.'+s.name+'{'+s.styleLess+'}').join('')+P.styles.map(s=>Object.entries(s.variants).sort(([a],[b])=>(b.startsWith('main')-a.startsWith('main'))||a.length-b.length).map(([k,v])=>q(s,k,v)).join('')).join('');return '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><style>*{box-sizing:border-box}body{margin:0;font:14px/20px Helvetica,Arial,sans-serif;color:#333}</style><style>'+css+'</style>'+h(P.nodes[0]._id)+'<main style="height:1500px;padding:24px"><button id=out>outside</button></main>'}"""
LAY=['dropdown','full','left','right','overlay'];bad=0
def ok(n,c,x=''):
  global bad
  if not c: bad+=1
  print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
D=dict(bp='medium',word=False,cta=True,social=True,sub=True,dim=True,surface='#ffffff',text='#1a1a1a',action='#1a1a1a')
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);errs=[]
  g=b.new_page();g.goto('file:///home/claude/sb/e.html');g.add_script_tag(content=J)
  pl=lambda **k:json.loads(g.evaluate('o=>JSON.stringify(payload(o))',{**D,**k}))['payload']
  # classes never clash between layouts
  seen={};cl=[]
  for l in LAY:
    for s in pl(layout=l)['styles']:
      k=(s['styleLess'],json.dumps(s['variants'],sort_keys=True))
      if seen.setdefault(s['name'],k)!=k: cl.append((l,s['name']))
  ok('no class clashes across the five layouts',not cl,cl);print(len(seen),sorted(seen))
  for o in ('cta','social','sub','word'):
    c=[s['name'] for l in LAY for s in pl(layout=l,**{o:not D[o]})['styles'] if s['name'] in seen and seen[s['name']]!=(s['styleLess'],json.dumps(s['variants'],sort_keys=True))]
    ok('toggling '+o+' changes no shared class',not c,c)
  c={s['name'] for l in LAY for s in pl(layout=l,surface='#14342b',text='#f4efe1',action='#ff8a5b')['styles'] if seen[s['name']]!=(s['styleLess'],json.dumps(s['variants'],sort_keys=True))};ok('recolouring touches only two classes',c=={'sb-nav','sb-nav-action'},c)
  for l in LAY:
    H=g.evaluate('([o,f])=>eval(f)(payload(o).payload)',[{**D,'layout':l},'('+R+')']);open(f'/home/claude/sb/rt-{l}.html','w').write(H)
    N=re.sub(r'<!--E-->.*?<!--/E-->','',H,flags=re.S);open(f'/home/claude/sb/nc-{l}.html','w').write(N)
    for kind in ('rt','nc'):
      v=b.new_page(viewport={'width':390,'height':760});v.on('pageerror',lambda e:errs.append(l+str(e)));v.goto(f'file:///home/claude/sb/{kind}-{l}.html');v.wait_for_timeout(150)
      st=lambda:v.evaluate("document.querySelector('[popover]').matches(':popover-open')");T='[popovertargetaction=toggle]'
      c=not st();v.focus(T);v.keyboard.press('Enter');v.wait_for_timeout(400);o1=st();v.screenshot(path=f'/home/claude/sb/{kind}-{l}.png')
      v.click('summary');v.wait_for_timeout(250);sb=v.locator('.sb-nav-sub-link').first.is_visible() and st();v.screenshot(path=f'/home/claude/sb/{kind}-{l}-sub.png');ov=v.evaluate("document.querySelector('[popover]').scrollWidth-document.querySelector('[popover]').clientWidth")
      v.keyboard.press('Escape');v.wait_for_timeout(350);e=not st();f=v.evaluate("document.activeElement.getAttribute('popovertargetaction')")=='toggle'
      r=dict(startClosed=c,opens=o1,submenu=sb,noSideScroll=ov<=0,esc=e,focusBack=f)
      if kind=='rt':
        v.click(T);v.wait_for_timeout(350);v.click('.sb-nav-links-tall a, .sb-nav-links a');v.wait_for_timeout(350);r['link']=not st()
        v.focus(T);v.keyboard.press('Enter');v.wait_for_timeout(300)
        for _ in range(16):
          v.keyboard.press('Tab')
          if not st():break
        r['tabOut']=not st()
      v.focus(T);v.keyboard.press('Enter');v.wait_for_timeout(350)
      if l=='overlay':v.click('[popovertargetaction=hide]')
      else:v.mouse.click({'left':375}.get(l,10),740)
      v.wait_for_timeout(350);r['outside']=not st();v.click(T);v.wait_for_timeout(300);v.set_viewport_size({'width':1200,'height':700});v.wait_for_timeout(400)
      q=v.evaluate("(()=>{const r=document.querySelector('[popover]').getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)})()");r['resize']=q[3]<60 and q[0]>450
      if kind=='rt':
        r['resizeCloses']=not st();v.click('summary');v.wait_for_timeout(250);v.screenshot(path=f'/home/claude/sb/desk-{l}.png');r['deskSub']=v.locator('.sb-nav-sub-link').first.is_visible();v.click('#out');v.wait_for_timeout(150);r['deskSubOutside']=not v.locator('.sb-nav-sub-link').first.is_visible()
        v.focus('summary');v.keyboard.press('Enter');v.keyboard.press('Tab');v.keyboard.press('Escape');v.wait_for_timeout(100);r['deskSubEsc']=not v.locator('.sb-nav-sub-link').first.is_visible() and v.evaluate("document.activeElement.tagName")=='SUMMARY'
      ok(kind+' '+l,all(r.values()),r);v.close()
  sh=Image.new('RGB',(5*400,2*770),'#c33')
  for i,l in enumerate(LAY):
    sh.paste(Image.open(f'/home/claude/sb/rt-{l}.png'),(i*400,0));sh.paste(Image.open(f'/home/claude/sb/rt-{l}-sub.png'),(i*400,770))
  sh.save('/home/claude/sb/sheet.png');print('errors',errs,'failures',bad)
