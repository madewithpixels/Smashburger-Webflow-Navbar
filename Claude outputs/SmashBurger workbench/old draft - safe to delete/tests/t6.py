from playwright.sync_api import sync_playwright
bad=0
def ok(n,c):
  global bad;bad+=not c;print('PASS' if c else 'FAIL',n)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for src in('http://localhost:8123/%s/','file:///home/claude/sb/plain-%s.html'):
    for l in('dropdown','full','left','right','overlay'):
      v=b.new_page(viewport={'width':390,'height':760});er=[];v.on('pageerror',lambda e:er.append(str(e)));v.goto(src%l);v.wait_for_timeout(200)
      st=lambda:v.evaluate("document.querySelector('[popover]').matches(':popover-open')")
      c=not v.is_visible('[popover]');v.click('[popovertargetaction=toggle]');v.wait_for_timeout(450);o=st() and v.is_visible('.sb-nav-action') and v.locator('.sb-nav-social svg').first.is_visible()
      v.click('summary');v.wait_for_timeout(200);s=v.is_visible('.sb-nav-sub-link')
      if l=='dropdown':v.screenshot(path='as.png')
      v.keyboard.press('Escape');v.wait_for_timeout(400);e=not v.is_visible('[popover]');v.click('[popovertargetaction=toggle]');v.wait_for_timeout(300);v.click('a.sb-nav-link,a.sb-nav-link-large');v.wait_for_timeout(400);k=not st()
      v.set_viewport_size({'width':1200,'height':700});v.wait_for_timeout(200);d=v.is_visible('[popover]') and not v.is_visible('[popovertargetaction=toggle]')
      ok(('Astro ' if 'http' in src else 'HTML ')+l,c and o and s and e and k and d and not er);v.close()
  g=b.new_page(viewport={'width':1440,'height':900});g.goto('file:///home/claude/sb/index.html');g.wait_for_timeout(600);g.screenshot(path='w3.png');g.set_viewport_size({'width':390,'height':844});g.wait_for_timeout(300);ok('no sideways scroll on phone',g.evaluate('document.documentElement.scrollWidth<=innerWidth'))
print('failures',bad)
