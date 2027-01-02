// Run with Node. The workbench and its menu generator stay in their own folder.
import { readFileSync, writeFileSync } from 'node:fs';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const wb = file => read('../../Claude outputs/SmashBurger workbench/' + file);
const options = {
  layout:'dropdown', bp:'main', dim:true, word:true, cta:true, stag:'in',
  surface:'#ffa2ce', text:'#090806', action:'#090806',
  content:{brand:'SmashBurger', brandLink:'#top', links:[
    ['Home','#top'], ['Workbench','#workbench'], ['How it works','#how'],
    ['Editing guide','#editing'], ['FAQs','#faq']
  ], action:['Build your menu ↓','#workbench']}
};
const menu = wb('menu.js');
const {css, html, tree, SCRIPT} = new Function(menu+';return {css, html, tree, SCRIPT}')();
const doc = wb('wb.html');
const block = (from, to) => doc.slice(doc.indexOf(from), doc.indexOf(to));
const workbench = block('<section id="workbench"', '<section id="guide"')
  .replace(/<h1.*?<\/h1>/,'<h2 class="wb-title">Build your menu</h2><p class="try">Pick a layout and try it with the Menu button at the top of this page.</p>');
const guide = [
  ['editing','Editing in Webflow',block('<section id="edit"', '<section id="find"')],
  ['classes','Menu class guide',block('<section id="find"', '<section id="notes"')],
  ['tips','Good to know',block('<section id="notes"', '<footer')]
].map(([id,title,content])=>`<details id="${id}"><summary>${title}</summary>${content}</details>`).join('');
const page = read('page.html');
const quick = options.content.links.slice(1).filter(([,href])=>href!=='#editing')
  .map(([title,href])=>`<a href="${href}">${title}</a>`).join('');
const header = html(tree(options),options)
  .replace(/<a class="sb-nav-brand".*?<\/a>/,blockBrand()+'<nav class="quick" aria-label="Shortcuts">'+quick+'</nav>');
function blockBrand(){return page.match(/<template id="brand">(.*)<\/template>/)[1]}
const tape = ['WEBFLOW NATIVE', 'FIVE LAYOUTS', 'COPY & PASTE', 'FULLY RESPONSIVE', 'HTML + ASTRO', 'STACKI READY']
  .map(item=>`<span>${item}</span><svg><use href="#burst"/></svg>`).join('');
const style = [wb('wb.css'),wb('wb-extra.css'),read('site.css')].join('\n');
const app = [SCRIPT+';', '(()=>{', menu, wb('wb.js'),
  'const headerOptions = '+JSON.stringify(options)+';', read('site.js'), '})();'].join('\n');
const site = page.replace(/<template id="brand">.*?<\/template>/,'')
  .replace('<style id="menu-styles"></style>',()=>'<style id="menu-styles">'+css(options)+'</style>')
  .replace('/*SITE*/',()=>style).replace('<!--HEADER-->',()=>header)
  .replace('<!--TITLE-->',()=>read('title.svg'))
  .replace('<div class="track"></div>',()=>'<div class="track">'+tape.repeat(3)+'</div>')
  .replace('<!--WORKBENCH-->',()=>'<div class="wb-page">'+workbench+'</div>')
  .replace('<!--GUIDE-->',()=>'<div class="references">'+guide+'</div>')
  .replace('/*APP*/',()=>app);
const path = process.argv[2];
const portable = path ? site.replace('smash.png','data:image/png;base64,'+
  readFileSync(new URL('smash.png',import.meta.url)).toString('base64')) : site;
writeFileSync(path || new URL('index.html',import.meta.url),portable);

