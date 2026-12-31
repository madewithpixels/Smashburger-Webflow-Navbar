from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1440,'height':860});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/sb/index.html');g.wait_for_timeout(700)
  st=lambda:(g.evaluate("document.querySelector('[data-device][aria-checked=true]').dataset.device"),g.evaluate("!!document.querySelector('#wb-view iframe').contentDocument.querySelector('[popover]:popover-open')"))
  def go(bp,ctl,exp):
    g.click('#wb-reset');g.click(f'[data-size={bp}]');g.click('[data-device=Desktop]');g.wait_for_timeout(200);g.click(ctl);g.wait_for_timeout(500);r=st();print('PASS' if r==exp else 'FAIL',bp,ctl,r)
  go('tablet','[data-value=overlay]',('Tablet',True));go('portrait','[data-value=left]',('Phone',True));go('desktop','[data-value=right]',('Desktop',True));go('tablet','[data-set=dim]',('Tablet',True));go('tablet','[data-set=cta]',('Desktop',False));go('landscape','[data-set=social]',('Phone',True))
  print('errors',er)
