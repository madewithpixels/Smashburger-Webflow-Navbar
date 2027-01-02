from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for l in('dropdown','full','left','right'):
    c=b.new_context(viewport={'width':390,'height':760},has_touch=True,is_mobile=True);v=c.new_page();v.goto(f'file:///home/claude/sb/rt-{l}.html');v.wait_for_timeout(200)
    v.evaluate("document.querySelector('[popover]').setAttribute('popover','manual')")
    st=lambda:v.evaluate("document.querySelector('[popover]').matches(':popover-open')")
    v.tap('[popovertargetaction=toggle]');v.wait_for_timeout(400);a=st();v.tap('summary');v.wait_for_timeout(300);i=st();v.touchscreen.tap(375 if l=='left' else 10,740);v.wait_for_timeout(400);print(l,'opens',a,'tap inside keeps open',i,'tap outside closes',not st())
