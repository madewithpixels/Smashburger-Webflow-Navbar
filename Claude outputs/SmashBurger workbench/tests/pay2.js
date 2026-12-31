// The Webflow copy with every new option: valid tree, no unknown property order, style code balanced.
const fs=require('fs');const M=new Function(fs.readFileSync('menu.js','utf8')+';return{payload,plain,ORDER,classes,html,tree,extra}')();
let n=0,bad=0;const base={bp:'medium',word:false,cta:true,social:true,soc:'both',sub:true,dim:true,dimc:'#000000',dims:'40',surface:'#ffffff',text:'#1a1a1a',action:'#1a1a1a'};
for(const layout of['dropdown','full','left','right','overlay'])for(const move of['auto','up','fade','none','custom'])for(const stag of['off','in','both'])for(const lines of['0','1','2','3'])for(const brand of[true,false])for(const nav of[true,false])for(const bp of['medium','main','xl']){
 const o={...base,layout,move,stag,lines,brand,nav,bp,arrow:nav,lock:'on',ctaText:'A & B'};n++;const p=M.payload(o),ids=new Set(p.payload.nodes.map(x=>x._id));
 const props=p.payload.styles.flatMap(s=>[s.styleLess,...Object.values(s.variants).map(v=>v.styleLess)]).flatMap(s=>s.split(';').map(x=>x.split(':')[0].trim()).filter(Boolean));
 const e=M.extra(o),un=props.filter(x=>!M.ORDER.includes(x)),orph=p.payload.nodes.flatMap(x=>x.children||[]).filter(c=>!ids.has(c)).length;
 if(un.length||orph||e.includes('undefined')||e.includes('NaN')||e.split('{').length!==e.split('}').length){if(bad++<4)console.log(layout,move,stag,lines,[...new Set(un)],orph,e.match(/.{40}(undefined|NaN).{20}/)?.[0])}}
console.log('combinations',n,'bad',bad,'largest style embed',M.extra({...base,layout:'left',stag:'both',lines:'3'}).length);
