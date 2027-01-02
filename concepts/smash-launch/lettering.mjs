import {readFileSync,writeFileSync} from 'node:fs';
const file=name=>new URL(name,import.meta.url);
const shapes=readFileSync(file('title.svg'),'utf8').split('>\n').slice(1).join('>\n').split('</svg>')[0];
const layer=(x,y,fill,stroke='none',width=0)=>`<use href="#face" x="${x}" y="${y}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
const glint=(x,y,scale)=>`<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-24 0Q-2 -2 0 -29Q2 -2 24 0Q2 2 0 29Q-2 2 -24 0" fill="#fffdf1"/><path d="M-12 -12L12 12M12 -12L-12 12" stroke="white" stroke-width="1.2"/></g>`;
const out=`<svg xmlns="http://www.w3.org/2000/svg" width="1108" height="654" viewBox="-4 -4 554 327" fill-rule="evenodd">
<defs>
<linearGradient id="lacquer" x1="0" y1="0" x2=".95" y2=".35">
<stop stop-color="#050404"/><stop offset=".21" stop-color="#141113"/><stop offset=".23" stop-color="#292429"/><stop offset=".29" stop-color="#100d0f"/><stop offset=".31" stop-color="#242024"/><stop offset=".33" stop-color="#0a080a"/><stop offset=".62" stop-color="#050404"/><stop offset=".71" stop-color="#231e21"/><stop offset=".735" stop-color="#161316"/><stop offset=".746" stop-color="#322a30"/><stop offset=".81" stop-color="#090707"/><stop offset="1" stop-color="#050404"/>
</linearGradient>
<linearGradient id="gold" x2="0" y2="1">
<stop stop-color="#fff9c8"/><stop offset=".16" stop-color="#ffdf15"/><stop offset=".5" stop-color="#ff9b17"/><stop offset=".53" stop-color="#fff597"/><stop offset=".78" stop-color="#ffdf15"/><stop offset="1" stop-color="#ff9118"/>
</linearGradient>
<g id="face">${shapes}</g>
</defs>
${layer(9,11,'#080608','#080608',3)}
${layer(6,7,'#090706','#090706',4)}
${layer(3,4,'#090706','#090706',4)}
${layer(0,0,'#090706','#090706',3)}
${Array.from({length:9},(_,i)=>layer(6-i*.65,7-i*.75,'url(#gold)')).join('\n')}
${layer(.5,.7,'#fff6d5','#ffec9a',1)}
${layer(0,0,'url(#lacquer)')}
${glint(76,20,.92)}${glint(100,37,.34)}${glint(468,217,1.06)}${glint(451,193,.36)}
</svg>`;
writeFileSync(file('smashburger-gold.svg'),out);

