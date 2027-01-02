// Build the four-format badge from the original seal and the workbench's export icons.
import { readFileSync, writeFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
const file = path => new URL(path, import.meta.url);
const read = path => readFileSync(file(path), 'utf8');
const original = read('built-for-webflow.svg');
const doc = new JSDOM(read('../../Claude outputs/SmashBurger workbench/wb.html')).window.document;
const platforms = ['Webflow', 'Astro', 'Stacki', 'HTML'];
const alt = 'Built for Webflow, Astro, Stacki and HTML';
const ring = original.slice(0,original.indexOf('<text ')).replace('Built for Webflow',alt);
const [top,bottom] = original.match(/<text .*?<\/text>/g);
const webflow = original.split(bottom)[1].split('<use')[0].trim();
function mark(name) {
  if (name==='Webflow') return webflow;
  const icon = doc.querySelector('[data-open="'+name.toLowerCase()+'"] svg');
  if (icon?.getAttribute('viewBox') !== '0 0 16 16') throw Error('Check '+name+' artwork');
  const size = name==='HTML' ? 66 : 57;
  return `<g transform="translate(${75-size/2} ${75-size/2}) scale(${size/16})">${icon.innerHTML}</g>`;
}
// Stagger with negative delays so the first frame is the settled Webflow face.
// The fixed rim prevents jumps and preserves the Webflow shadow during each change.
const faces = platforms.map((name,i) => {
  const label = bottom.replace('WEBFLOW',name.toUpperCase())
    .replace('letter-spacing="2"', 'letter-spacing="'+[2,3.8,3,5][i]+'"');
  return `<g class="face" style="animation-delay:${[ -0.4,-7.9,-5.4,-2.9 ][i]}s">
  ${mark(name)}
  ${label}
</g>`;
});
const svg = `${ring}
<style>
.face{opacity:0;transform-origin:75px 75px;animation:turn 10s linear infinite}
@keyframes turn {
  0%{opacity:0;transform:rotate(32deg) scale(.55);animation-timing-function:ease-out}
  1.9%{opacity:1;transform:rotate(-5deg) scale(1.07);animation-timing-function:ease-in-out}
  3.7%,23.1%{opacity:1;transform:rotate(0deg) scale(1);animation-timing-function:ease-in}
  25%,100%{opacity:0;transform:rotate(-30deg) scale(.55)}
}
.still{display:none}
#still:target ~ .face{display:none;animation:none}
#still:target ~ .still{display:inline}
@media(prefers-reduced-motion:reduce){
  .face{display:none;animation:none}
  .still{display:inline}
}
</style>
${top}
<g id="still"/>
${faces.join('\n')}
<g class="still" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="bold" stroke="black" stroke-width=".55" text-anchor="middle">
  ${platforms.map((s,i)=>'<text x="75" y="'+(57+i*19)+'">'+s.toUpperCase()+'</text>').join('\n  ')}
</g>
${original.slice(original.indexOf('<use href="#burst"'))}`;
writeFileSync(file('built-for-four.svg'),svg);

