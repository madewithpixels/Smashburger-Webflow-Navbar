from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    g=b.new_page(viewport={'width':1970,'height':800});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/sb/index.html');g.wait_for_timeout(500)
    st=lambda:(g.evaluate("document.querySelector('[data-device][aria-checked=true]').dataset.device"),g.evaluate("(()=>{const f=document.querySelector('#wb-view iframe');return [f.style.width,f.contentWindow.getComputedStyle(f.contentDocument.querySelector('[popovertargetaction=toggle]')).display,f.contentDocument.querySelector('[popover]').matches(':popover-open')]})()"),g.is_visible('[data-device=Wide]'))
    g.click('[data-device=Desktop]');g.click('#wb-wide');[g.click(f'[data-add="{k}"]') for k in (1280,1440,1920)];g.keyboard.press('Escape')
    for k in ('b1920','b1440','b1280','desktop','tablet','landscape','portrait'):
        g.click(f'[data-size={k}]');g.wait_for_timeout(350);a=st();
        print(k,a)
        if a[2]:
            if k=='b1440':g.click('#wb-toggle') if a[1][2] else None;g.wait_for_timeout(300);g.screenshot(path='w1.png')
            g.click('[data-device=Wide]');g.wait_for_timeout(350);print('   wide',st())
            if k=='b1440':g.screenshot(path='w2.png')
            if k=='b1280':g.click('[data-set=blur]');g.wait_for_timeout(300);print('   blur from wide',st());g.click('[data-device=Wide]');g.wait_for_timeout(200)
    print(er)
    m=b.new_page(viewport={'width':390,'height':800});m.goto('file:///home/claude/sb/index.html');m.wait_for_timeout(400);m.click('#wb-wide');m.click('[data-add="1440"]');m.keyboard.press('Escape');m.click('[data-size=desktop]');m.wait_for_timeout(300);m.evaluate("scrollTo({top:0,behavior:'instant'})");m.wait_for_timeout(200);m.screenshot(path='w3.png');print(m.evaluate("[document.documentElement.scrollWidth,document.querySelector('.wb-bar').scrollWidth,document.querySelector('.wb-bar').clientWidth]"))
    a,c,d=[Image.open(f'w{i}.png') for i in (1,2,3)];o=Image.new('RGB',(1600,1310),'red');o.paste(a.resize((1182,480)),(0,0));o.paste(c.resize((1182,480)),(0,490));o.paste(d,(1200,0));o.crop((0,0,1600,980)).save('w.png')
