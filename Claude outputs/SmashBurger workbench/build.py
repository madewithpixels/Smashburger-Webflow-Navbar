import subprocess,json
r=lambda f:open('./'+f).read()
hdr=dict(layout='right',bp='medium',word=False,cta=True,social=False,sub=False,dim=True,surface='#ffffff',text='#0a0a0a',action='#0a0a0a',content=dict(brand='SmashBurger',links=[['Workbench','#workbench'],['How to use it','#guide'],['Edit it in Webflow','#edit'],['Good to know','#notes']],action=['Made by madewithpixels','https://www.madewithpixels.co.uk/'],social=[]))
json.dump(hdr,open('./header.json','w'))
node=subprocess.run(['node','-e',r('menu.js')+f';const o={json.dumps(hdr)};console.log(JSON.stringify([css(o),html(tree(o),o)]))'],capture_output=True,text=True,check=True).stdout
c,h=json.loads(node)
s='(()=>{\n'+r('menu.js')+r('wb.js')+'\n})();'
doc=f'''<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>SmashBurger workbench</title>
<meta name="claude:search" content="The SmashBurger workbench: choose one of five navigation menus for Webflow, set colours and options, preview it at desktop, tablet and phone sizes, then copy it and paste it into the Webflow Designer. Includes a short guide. Also a navbar builder or menu generator.">
<style>:root{{color-scheme:light}}*{{box-sizing:border-box}}html{{scroll-behavior:smooth}}body{{margin:0;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}}{c}
{r('wb.css')}{r('wb-extra.css')}@media(prefers-reduced-motion:reduce){{html{{scroll-behavior:auto}}}}</style></head><body>
{h}
{r('wb.html')}
<script>{s}</script></body></html>'''
open('./index.html','w').write(doc);import re
# The Webflow page reads the social icons from the picker, which keeps the script under Webflow's 50,000 character limit.
i=s.index('const SOCIAL={');j=s.index('};',i)+2
p=s[:i]+"const SOCIAL=Object.fromEntries([...document.querySelectorAll('[data-link]')].map(e=>[e.dataset.link,[e.dataset.url,[...e.querySelectorAll('path')].map(p=>p.getAttribute('d')).join(' ')]]));"+s[j:]
open('./page.js','w').write(p);print(len(doc),len(s),len(p))
