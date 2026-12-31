(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],view=$('#wb-view');if(!view)return;
/* Webflow saves these buttons as links, so make them real buttons again. */
$$('.wb-page a[type=button]').forEach(a=>{const b=document.createElement('button');for(const{name,value}of[...a.attributes])if(name!=='href')b.setAttribute(name,value);b.classList.remove('w-button','w-inline-block');b.append(...a.childNodes);a.replaceWith(b)});
/* Webflow only allows inputs inside forms, so the colour pickers are made here. */
$$('[data-colour]').forEach(r=>{const l=document.createElement('label'),i=document.createElement('input');l.className=r.className;if(r.dataset.show)l.dataset.show=r.dataset.show;l.innerHTML=r.innerHTML;i.type='color';i.className='wb-colour';i.dataset.set=r.dataset.colour;l.querySelector('.wb-colour').replaceWith(i);r.replaceWith(l)});
$$('[data-field]').forEach(d=>{const l=document.createElement('label'),i=document.createElement('input'),s=d.dataset;l.className=d.className;if(s.show)l.dataset.show=s.show;l.innerHTML=d.innerHTML;const slot=l.querySelector('.wb-field,.wb-field-wide');i.className=slot.className;i.dataset.field=s.field;if(s.step){i.type='number';i.min=s.min;i.max=s.max;i.step=s.step;i.placeholder='Auto'}else{i.type='text';i.placeholder=s.hint}slot.replaceWith(i);d.replaceWith(l)});
$$('[data-number]').forEach(d=>{const i=document.createElement('input');i.type='number';i.min=0;i.step='any';i.className=d.className;i.id='wb-size';i.setAttribute('aria-label',d.dataset.number);d.replaceWith(i)});
const START={layout:'dropdown',surface:'#ffffff',text:'#1a1a1a',action:'#1a1a1a',bp:'medium',sub:true,cta:true,social:true,word:false,dim:true,soc:'labels',dimc:'#000000',dims:'40',blur:false,links:['Instagram','LinkedIn'],brand:true,nav:true,arrow:true,lines:'3',lock:'auto',brandName:'',brandLink:'',ctaText:'',ctaLink:'',
  move:'auto',dist:'',ease:'smooth',open:280,close:220,stag:'off',step:40,burger:200,arrowTime:200,arrowTurn:180,arrowEase:'smooth'};
/* The desktop preview is always just wide enough to show the full menu. */
const wid=()=>({Desktop:isUp(o)?PX[o.bp]+1:1200,Tablet:820,Phone:390})[dev],SHOW={social:()=>o.social,dim:()=>o.dim,behind:()=>o.layout!=='overlay',nav:()=>o.nav,sub:()=>o.nav&&o.sub,arrow:()=>o.nav&&o.sub&&o.arrow,brand:()=>o.brand,cta:()=>o.cta,lines:()=>o.lines!=='0',
  custom:()=>o.move==='custom',moves:()=>!/none|custom/.test(o.move),stagger:()=>!/none|custom/.test(o.move)&&o.stag!=='off',closes:()=>o.move!=='none',travels:()=>!/none|custom|fade/.test(motion(o).kind),bounce:()=>!motion(o).whole};
const MOVES={auto:'Matches layout',down:'Drops down',up:'Rises up',left:'From left',right:'From right',fade:'Fades',none:'None',custom:'Custom'};
/* The same sizes as the Webflow Designer. Desktop is the widest until a larger breakpoint is added.
   Each entry: [breakpoint, name, tooltip, sentence]. */
let added=[];const every='Every size, so the menu button always shows',UP={1280:'large',1440:'xl',1920:'xxl'};
/* Desktop and larger run up to just below the next breakpoint that is switched on. */
const top=(n,name)=>{const next=added.find(a=>a>n);return next?[UP[next],name,next-1+'px and smaller',`The full menu shows from ${next}px. Webflow adds its ${next} breakpoint when you paste, if your site needs it.`]:['main',name,every,every+'.']};
const sizes=()=>({desktop:top(992,'Desktop'),...Object.fromEntries(added.map(a=>['b'+a,top(a,String(a))])),
  tablet:['medium','Tablet','991px and smaller','Tablet and smaller. Wider screens show the full menu.'],landscape:['small','Landscape','767px and smaller','Landscape phones and smaller. Wider screens show the full menu.'],portrait:['tiny','Portrait','479px and smaller','Portrait phones only. Wider screens show the full menu.']});
let copies=0;const HELP=$('#wb-message').textContent;
let o={...START},dev='Phone',want=true,busy=false,sig='';
const fr=document.createElement('iframe');fr.title='Menu preview';view.append(fr);
const D=()=>fr.contentDocument,panel=()=>D().querySelector('[popover]'),collapsed=()=>wid()<=PX[o.bp];
const PAGE='<main style="max-width:760px;margin:0 auto;padding:56px 24px 400px"><h1 style="font-size:44px;line-height:1.05;letter-spacing:-.03em;margin:0 0 20px">Your page goes here</h1><p style="font-size:18px;line-height:1.55;margin:0;max-width:34em">Open the menu and try it. This is the same menu you will paste.</p></main>';
function sync(){
  $$('[data-set]').forEach(e=>{const k=e.dataset.set;if(e.type==='color')e.value=o[k];else e.setAttribute('aria-checked',e.dataset.value?o[k]===e.dataset.value:o[k])});
  $$('[data-device]').forEach(e=>e.setAttribute('aria-checked',e.dataset.device===dev));
  $$('[role=radio]').forEach(e=>e.tabIndex=e.getAttribute('aria-checked')==='true'?0:-1);
  const S=sizes();$$('[data-size]').forEach(e=>{const s=S[e.dataset.size];e.hidden=!s;if(!s)return;const on=o.bp===s[0];e.setAttribute('aria-checked',on);e.setAttribute('aria-label',s[1]+', '+s[2]);e.querySelector('[data-tip]').textContent=s[2];if(on)$('#wb-hint').textContent=s[3]});
  const vis=$$('[data-size]').filter(e=>!e.hidden);vis.forEach((e,i)=>{const c=e.querySelector('.wb-tip').classList;c.toggle('to-right',i<vis.length/2);c.toggle('to-left',i>=vis.length/2)});
  $$('[data-add]').forEach(e=>e.setAttribute('aria-checked',added.includes(+e.dataset.add)));
  $$('[data-link]').forEach(e=>e.setAttribute('aria-pressed',o.links.includes(e.dataset.link)));$('#wb-social-value').textContent=o.links.length+' chosen';
  $$('[data-show]').forEach(e=>e.hidden=!SHOW[e.dataset.show]());
  $$('input[data-field]').forEach(e=>{if(e!==document.activeElement)e.value=o[e.dataset.field]});$('#wb-motion-value').textContent=MOVES[o.move];
  $('#wb-empty').textContent=o.nav||o.cta||o.social&&o.links.length?'':'The menu is empty. Switch on links, the button or social links.';
  const r=contrast(o.text,o.surface);$('#wb-note').textContent=r<4.5?`This text is hard to read on this background (contrast ${r.toFixed(1)}, aim for 4.5 or more).`:''}
function label(){const b=$('#wb-toggle');b.hidden=!collapsed();b.textContent=want?'Close menu':'Open menu'}
function show(){const p=panel();if(!p)return;const is=p.matches(':popover-open'),w=want&&collapsed();if(w&&!is){try{p.showPopover({source:D().querySelector('[popovertargetaction=toggle]')})}catch(e){}}if(!w&&is)p.hidePopover();label()}
function size(){const c=getComputedStyle(view),w=view.clientWidth-parseFloat(c.paddingLeft)*2,h=view.clientHeight-parseFloat(c.paddingBottom),W=wid(),k=Math.min(1,w/W,dev==='Phone'?h/600:1),H=Math.min(h/k,dev==='Phone'?760:1e4);Object.assign(fr.style,{width:W+'px',height:H+'px',transform:k<1?`scale(${k})`:'none',margin:k<1?`0 ${(W*k-W)/2}px`:'0'})}
function render(){
  let d=D();const s=[o.layout,o.word,o.cta,o.social,o.sub,o.soc,o.links,o.dim,o.blur,o.lock,o.stag,o.step,o.open,o.arrowTurn,o.move,o.brand,o.nav,o.arrow,o.lines,o.brandName,o.brandLink,o.ctaText,o.ctaLink].join('|');if(motion(o).whole&&o.ease==='bounce')o.ease='smooth';
  if(!d.getElementById('css')){d.open();d.write('<!doctype html><html lang="en"><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;color:#1a1a1a}[data-still] [popover],[data-still] [popover] *{transition:none!important;animation:none!important}</style><style id="css"></style><div id="nav" style="display:contents"></div>'+PAGE);d.close();
    const sc=d.createElement('script');sc.textContent=SCRIPT;d.body.append(sc);
    d.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});
    d.addEventListener('toggle',e=>{if(e.target.matches?.('[popover]')&&!busy){want=e.newState==='open';label()}},true)}
  d.getElementById('css').textContent=css(clean());
  if(s!==sig){if(sig.split('|')[0]===o.layout){const h=d.documentElement;h.setAttribute('data-still','');clearTimeout(render.t);render.t=setTimeout(()=>h.removeAttribute('data-still'),200)}sig=s;busy=true;d.getElementById('nav').innerHTML=html(tree(clean()),clean());setTimeout(()=>busy=false,60)}
  sync();size();setTimeout(show,20)}
/* These only show in the collapsed menu, so bring it into view. */
const HIDDEN=['layout','social','word','dim','soc','dimc','dims','blur','links','lines','lock'];
/* After a change to the motion, play it: close the menu, then open it again. */
const MOTION=['move','dist','ease','open','close','stag','step','burger'],ARROW=['arrowTime','arrowTurn','arrowEase'];
function play(){if(!collapsed()){dev=PX[o.bp]>=820?'Tablet':'Phone';sync();size()}want=true;clearTimeout(play.t);busy=true;const p=panel();if(p.matches(':popover-open'))p.hidePopover();play.t=setTimeout(()=>{show();setTimeout(()=>busy=false,60)},+o.close+150+(o.stag==='both'?o.step*9:0))}
function swing(){if(!collapsed()){dev=PX[o.bp]>=820?'Tablet':'Phone';sync();size()}want=true;setTimeout(()=>{show();const d=D().querySelector('details');if(d)d.open=!d.open},60)}
function change(k,v){o[k]=v;if(HIDDEN.includes(k)&&!collapsed()){dev=PX[o.bp]>=820?'Tablet':'Phone';want=true}$('#wb-message').textContent=HELP;render();if(MOTION.includes(k))play();if(ARROW.includes(k))swing()}
$$('[data-set]').forEach(e=>{const k=e.dataset.set;
  if(e.type==='color')e.addEventListener('input',()=>change(k,e.value));
  else e.addEventListener('click',()=>change(k,e.dataset.value||!o[k]))});
$$('input[data-field]').forEach(e=>{let t;e.addEventListener('input',()=>{const k=e.dataset.field;if(e.type==='text')return change(k,e.value.trim());clearTimeout(t);t=setTimeout(()=>{const n=parseFloat(e.value);change(k,isNaN(n)?START[k]:Math.min(+e.max,Math.max(+e.min,n)))},350)});e.addEventListener('blur',()=>setTimeout(sync,400))});
$('#wb-play').addEventListener('click',play);
$$('[data-device]').forEach(e=>e.addEventListener('click',()=>{dev=e.dataset.device;busy=true;sync();size();setTimeout(()=>{busy=false;show()},80)}));
$$('[role=radiogroup]').forEach(g=>g.addEventListener('keydown',e=>{const i={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!i)return;e.preventDefault();const r=[...g.querySelectorAll('[role=radio]')].filter(x=>!x.hidden),n=r[(r.indexOf(document.activeElement)+i+r.length)%r.length];n.click();n.focus()}));
$('#wb-toggle').addEventListener('click',()=>{want=!want;show()});
$('#wb-reset').addEventListener('click',()=>{o={...START};added=[];want=true;$('#wb-message').textContent=HELP;render()});
/* No links chosen is the same as switching them off. */
const clean=()=>o.links.length?o:{...o,social:false};
const put=(text,json)=>{let ok=false;const h=e=>{e.preventDefault();e.stopImmediatePropagation();if(json)e.clipboardData.setData('application/json',text);e.clipboardData.setData('text/plain',text);ok=true};
  document.addEventListener('copy',h,true);document.execCommand('copy');document.removeEventListener('copy',h,true);return ok},said=(ok,m)=>$('#wb-message').textContent=ok?m:'Your browser blocked the copy. Try again in Chrome on a computer.';
$('#wb-copy').addEventListener('click',()=>said(put(JSON.stringify(payload(clean())),true),copies++?'Copied. Replacing an earlier paste? Delete it and clean up unused classes first.':'Copied. In Webflow, select Body in the Navigator and paste.'));
/* Copy as code: the visitor's own breakpoint, in their own unit. */
let form='html',unit='px';const num=$('#wb-size'),trim=n=>String(+n.toFixed(4)),NAME={html:'HTML',astro:'Astro',stacki:'Stacki'};
function code(){$$('[data-format]').forEach(e=>{e.setAttribute('aria-checked',e.dataset.format===form);e.tabIndex=e.dataset.format===form?0:-1});$$('[data-unit]').forEach(e=>{e.setAttribute('aria-checked',e.dataset.unit===unit);e.tabIndex=e.dataset.unit===unit?0:-1});$('#wb-code-copy').textContent='Copy '+(form==='html'?'HTML':'for '+NAME[form]);$('#wb-code-message').textContent={html:'Paste it where your header goes.',astro:'Save it as Header.astro in src/components.',stacki:'Save it as Header.astro in src/components, and Stacki lists it for you.'}[form]}
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>{form=b.dataset.open;const px=o.bp==='main'?0:PX[o.bp];num.value=px?trim(unit==='px'?px:px/16):'';code()}));
$$('[data-format]').forEach(b=>b.addEventListener('click',()=>{form=b.dataset.format;code()}));
$$('[data-unit]').forEach(b=>b.addEventListener('click',()=>{const n=parseFloat(num.value),u=b.dataset.unit;if(n&&(unit==='px')!==(u==='px'))num.value=trim(u==='px'?n*16:n/16);unit=u;code()}));
$('#wb-code-copy').addEventListener('click',()=>{const n=parseFloat(num.value);$('#wb-code-message').textContent=put(plain(clean(),form!=='html',n>0?trim(n)+unit:''))?'Copied. '+{html:'Paste it where your header goes.',astro:'Save it as Header.astro in src/components.',stacki:'Save it as Header.astro in src/components, and Stacki lists it for you.'}[form]:'Your browser blocked the copy. Try again in Chrome on a computer.'});
$$('[data-size]').forEach(e=>e.addEventListener('click',()=>change('bp',sizes()[e.dataset.size][0])));
$$('[data-add]').forEach(e=>e.addEventListener('click',()=>{const n=+e.dataset.add;added=added.includes(n)?added.filter(x=>x!==n):[...added,n].sort((a,b)=>a-b);if(!Object.values(sizes()).some(s=>s[0]===o.bp))o.bp=sizes().desktop[0];render()}));
$$('[data-link]').forEach(e=>e.addEventListener('click',()=>{const n=e.dataset.link;change('links',o.links.includes(n)?o.links.filter(x=>x!==n):[...o.links,n])}));
addEventListener('resize',()=>$$('.wb-panel:popover-open').forEach(p=>p.hidePopover()));
/* Open the small panels beside the controls, so the preview stays in view. */
$$('[data-beside]').forEach(b=>{const p=document.getElementById(b.getAttribute('popovertarget'));p.addEventListener('toggle',e=>{p.style.left=p.style.top='';if(e.newState!=='open'||innerWidth<768)return;const s=$('.wb-side').getBoundingClientRect(),h=p.offsetHeight,y=b.getBoundingClientRect().top;p.style.left=s.right+8+'px';p.style.top=Math.max(8,Math.min(y-20,innerHeight-h-8))+'px'})});
addEventListener('resize',size);render();
})();
