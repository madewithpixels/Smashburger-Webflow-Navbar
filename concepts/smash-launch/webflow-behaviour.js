/* Codex · 1 January 2027 · Preview the chosen layout in the Home header.
   The preview and copy functions above keep their own options and markup. */
(()=>{
  const header=document.querySelector('.sb-nav');
  if(!header || !document.querySelector('.launch-cover')) return;
  const trigger=header.querySelector('.sb-nav-button');
  const style=document.createElement('style');
  document.head.append(style);
  function tryLayout(){
    const layout=document.querySelector('.wb-layout[aria-checked=true]')?.dataset.value;
    if(!layout || style.dataset.layout===layout)return;
    const config={layout,bp:'main',word:true,dim:true,stag:'in',cta:true,surface:'#ffdf19',text:'#090806',action:'#090806',
      content:{brand:'SmashBurger',links:[['Home','#top'],['Workbench','#workbench'],['How it works','#guide'],['Editing guide','#editing'],['FAQs','#faq']],action:['Build your menu ↓','#workbench']}};
    const sample=document.createElement('template');
    sample.innerHTML=html(tree(config),config);
    const panel=sample.content.querySelector('nav');
    const attrs=sample.content.querySelector('header').attributes;
    for(const attr of attrs)if(attr.name.startsWith('data-')&&attr.name!=='data-canvas')header.setAttribute(attr.name,attr.value);
    trigger.setAttribute('popovertarget',panel.id);
    header.querySelector('nav[popover]').replaceWith(panel);
    style.dataset.layout=layout;
    // Only mount the changing popover rules. Keep the real logo, bar, trigger and links in Designer.
    style.textContent=css(config).replace(/\.sb-nav(?:-inner|-brand|-button|-icon|-bar)?\{[^}]*\}/g,'')
      // Menu links, with their Hover, Pressed, Focused and Current states, are styled in Designer.
      .replace(/\.sb-nav-link(?:-large)?[:.][\w-]+\{[^}]*\}|\.sb-nav-link\{[^}]*\}/g,'')
      .replaceAll('#ffdf19','var(--brand--yellow, #ffdf19)')
      .replaceAll('#090806','var(--brand--ink, #090806)')
      .replaceAll('#ffffff','var(--interface--white, #ffffff)')
      .replaceAll('rgba(0,0,0,0.4)','var(--interface--overlay, rgba(0,0,0,0.4))')
      .replaceAll(LINE,'var(--interface--menu-divider, '+LINE+')');
  }
  document.querySelectorAll('.wb-layout,#wb-reset').forEach(b=>b.addEventListener('click',tryLayout));
  tryLayout();
  const art=document.querySelector('.launch-art');
  art.addEventListener('pointermove',e=>{
    const r=art.getBoundingClientRect();
    art.style.setProperty('--tilt',((e.clientX-r.left)/r.width-.5)*7+'deg');
  });
  art.addEventListener('pointerleave',()=>art.style.removeProperty('--tilt'));
  // Webflow's anchor animation ignores the sticky bar's scroll padding.
  const links=['#workbench','#top','#guide','#editing','#faq'];
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]');
    if(!a || e.button!==0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const hash=a.getAttribute('href');
    if(!links.includes(hash)) return;
    const dest=document.getElementById(hash.slice(1));
    if(!dest) return;
    e.preventDefault();
    e.stopPropagation();
    const panel=a.closest('nav[popover]');
    if(panel?.hidePopover)panel.hidePopover();
    else if(panel)trigger.click();
    if(dest.matches('details'))dest.open=true;
    if(location.hash!==hash){try{history.pushState(null,'',hash)}catch{}}
    dest.setAttribute('tabindex','-1');
    dest.focus({preventScroll:true});
    dest.scrollIntoView({block:'start'});
  },true);
  function reveal(){
    const el=document.getElementById(location.hash.slice(1));
    const d=el?.closest('details.launch-detail');
    if(d){d.open=true;d.scrollIntoView({block:'start'})}
  }
  addEventListener('hashchange',reveal);
  reveal();
})();

