// Static vector artwork for the native Webflow Image layers. No site script.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const path = name => new URL(name, import.meta.url);
const source = readFileSync(path('smashburger-gold.svg'), 'utf8');
const out = 'title-parts/';
mkdirSync(path(out), {recursive:true});
const root = source.split('\n')[0];
const gradients = source.slice(source.indexOf('<linearGradient'), source.indexOf('<g id="face">'));
const shared = source.match(/<path id="[sr]"[^>]+\/>/g);
const glyphs = source.split('  </defs>')[1].split('</g>\n</defs>')[0].match(/<(?:use|path) [^>]+\/>/g);
const layers = source.match(/<use href="#face"[^>]*\/>/g).join('\n');
const stars = source.match(/<g transform="translate\([\d.]+ [\d.]+\) scale\(.*?<\/g>/g);
if (glyphs.length!==11 || stars.length!==4) throw Error('Check the original sign geometry');
const pieces = [];
function save(label, content, centre) {
  const key = String(pieces.length+1).padStart(2,'0');
  const file = 'sb-sign-'+key+'-'+label.toLowerCase()+'.svg';
  const svg = root+'\n'+content+'\n</svg>\n';
  writeFileSync(path(out+file),svg);
  const hash = createHash('md5').update(svg).digest('hex');
  pieces.push({file,hash,name:key+' · '+label,centre});
}
glyphs.forEach((shape,i)=>{
  const face = i<5 ? shape : '<g transform="translate(2 156)">'+shape+'</g>';
  const def = shared.filter(p=>shape.includes('#'+p.match(/id="(.)"/)[1])).join('');
  save('SMASHBURGER'[i],'<defs>'+gradients+def+'<g id="face">'+face+'</g></defs>\n'+layers);
});
stars.forEach((star,i)=>{
  const [,x,y]=star.match(/translate\((\d+) (\d+)\)/);
  save('Glint-'+(i+1),star,[(Number(x)+4)/554*100,(Number(y)+4)/327*100].map(n=>n.toFixed(4)+'%').join(' '));
});
console.log(JSON.stringify(pieces));
