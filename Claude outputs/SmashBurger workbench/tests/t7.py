from playwright.sync_api import sync_playwright
from PIL import Image
import re
bad=0
def ok(n,c,x=''):
  global bad;bad+=not c;print('PASS' if c else 'FAIL',n,'' if c else x)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);cx=b.new_context(viewport={'width':1440,'height':900},permissions=['clipboard-read','clipboard-write']);g=cx.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/sb/index.html');g.wait_for_timeout(600)
  vis=lambda:g.evaluate("[...document.querySelectorAll('[data-size]')].filter(e=>!e.hidden).map(e=>e.dataset.size).join()")
  hint=lambda:g.inner_text('#wb-hint');clip=lambda:g.evaluate('navigator.clipboard.readText()')
  ok('starts with Webflow defaults',vis()=='desktop,tablet,landscape,portrait',vis())
  g.hover('[data-size=landscape]');g.wait_for_timeout(150);g.screenshot(path='a1.png')
  [(g.click('#wb-wide'),g.click(f'[data-add="{k}"]'),g.keyboard.press('Escape')) for k in (1280,1440,1920)];ok('plus adds three',vis()=='b1920,b1440,b1280,desktop,tablet,landscape,portrait',vis())
  for s,l in(('b1920','main'),('b1440','xxl'),('b1280','xl'),('desktop','large'),('tablet','medium'),('landscape','small'),('portrait','tiny')):
    g.click(f'[data-size={s}]');g.click('#wb-copy');P=g.evaluate("(async()=>0)()");t=clip();k=set(re.findall(r'"(xxl|xl|large|medium|small|tiny)":\{"styleLess',t));ok('copies the right breakpoint: '+s,k==({l} if l!='main' else set()),(k,l))
  g.click('[data-size=b1280]');g.wait_for_timeout(150);g.screenshot(path='a2.png');print(hint())
  g.click('#wb-wide');[g.click(f'[data-add="{k}"]') for k in (1280,1440,1920)];g.keyboard.press('Escape');ok('hiding larger sizes falls back to Desktop',g.get_attribute('[data-size=desktop]','aria-checked')=='true');print(hint())
  g.click('[data-size=tablet]');g.focus('[data-size=tablet]');g.keyboard.press('ArrowRight');ok('arrow keys',g.get_attribute('[data-size=landscape]','aria-checked')=='true')
  g.keyboard.press('ArrowLeft')
  g.click('[data-open=astro]');g.wait_for_timeout(200);ok('opens on Astro at 991',g.input_value('#wb-size')=='991' and g.inner_text('#wb-code-copy')=='Copy for Astro');g.click('[data-unit=em]');ok('991px to em',g.input_value('#wb-size')=='61.9375');g.screenshot(path='a3.png')
  g.fill('#wb-size','50');g.click('#wb-code-copy');t=clip();ok('own breakpoint in Astro',t.startswith('---') and '(max-width:50em)' in t and '991px' not in t);
  g.click('[data-format=html]');g.fill('#wb-size','');g.click('#wb-code-copy');t=clip();ok('empty means always',t.startswith('<!--') and 'max-width:50em' not in t and '@media (max-width' not in t)
  g.fill('#wb-size','700');g.click('[data-unit=rem]');g.fill('#wb-size','45');g.click('#wb-code-copy');H=clip();ok('rem','(max-width:45rem)' in H)
  open('own.html','w').write('<!doctype html><meta name=viewport content="width=device-width"><body style="margin:0">'+H)
  for w,c in((720,True),(721,False)):
    v=cx.new_page();v.set_viewport_size({'width':w,'height':700});v.goto('file:///home/claude/sb/own.html');v.wait_for_timeout(200);ok(f'45rem at {w}px',v.is_visible('[popovertargetaction=toggle]')==c);v.close()
  g.keyboard.press('Escape')
  g.set_viewport_size({'width':390,'height':844});g.wait_for_timeout(300);ok('phone: no sideways scroll',g.evaluate('document.documentElement.scrollWidth<=innerWidth'));g.click('#wb-wide');g.locator('.wb-devices').scroll_into_view_if_needed();g.wait_for_timeout(200);ok('phone: still none with larger sizes',g.evaluate('document.documentElement.scrollWidth<=innerWidth'));g.click('[data-open=stacki]');g.wait_for_timeout(200);g.screenshot(path='a4.png');ok('no errors',not er,er)
  c=Image.new('RGB',(1040,1810),'red');c.paste(Image.open('a1.png').crop((0,65,340,900)),(0,0));c.paste(Image.open('a2.png').crop((0,65,340,900)),(345,0));c.paste(Image.open('a4.png'),(690-0,0));c.paste(Image.open('a3.png').crop((0,0,1040,900)),(0,900));c.save('a.png')
print('failures',bad)
