// Loads the builder's own menu.js and turns what it makes into test pages.
// SB_DIR points the tests at another copy of the workbench folder (an older one, say).
const fs = require('fs');
const path = require('path');

const DIR = path.resolve(process.env.SB_DIR || path.join(__dirname, '..', '..'));
const source = fs.readFileSync(path.join(DIR, 'menu.js'), 'utf8');
const menu = new Function(source + ';return{css,html,tree,plain,payload,classes,className,extra,SCRIPT,SOCIAL,isCover}')();

const LAYOUTS = ['dropdown', 'full', 'left', 'right', 'overlay'];
const MAX = { medium: 991, small: 767, tiny: 479 };
const MIN = { large: 1280, xl: 1440, xxl: 1920 };

/** The builder's usual menu, with every part switched on. */
const options = (more = {}) => ({
  layout: 'dropdown', bp: 'medium', word: false, cta: true, social: true, sub: true, dim: true,
  surface: '#ffffff', text: '#1a1a1a', action: '#1a1a1a', ...more,
});

// One Webflow style as Webflow publishes it. "current" is not a pseudo-class: Webflow writes .name.w--current.
function rule(style, key, value) {
  const at = key.indexOf('_');
  const bp = at < 0 ? key : key.slice(0, at);
  const state = at < 0 ? '' : key.slice(at + 1);
  const end = !state ? '' : state === 'current' ? '.w--current' : (state === 'backdrop' ? '::' : ':') + state;
  const css = `.${style.name}${end}{${value.styleLess}}`;
  if (bp === 'main') return css;
  return MIN[bp] ? `@media(min-width:${MIN[bp]}px){${css}}` : `@media(max-width:${MAX[bp]}px){${css}}`;
}

const page = (head, body) => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<style>*{box-sizing:border-box}body{margin:0;font:14px/20px Helvetica,Arial,sans-serif;color:#333}</style>${head}
${body}<main style="height:1500px;padding:24px"><button id="outside">Outside</button></main></html>`;

/** What you get after pasting into Webflow and publishing: the class styles first, the menu's embed in the page after them. */
function webflowPage(o, { current = false } = {}) {
  const { nodes, styles } = menu.payload(o).payload;
  const node = Object.fromEntries(nodes.map((n) => [n._id, n]));
  const name = Object.fromEntries(styles.map((s) => [s._id, s.name]));
  let first = current;
  const draw = (id) => {
    const n = node[id];
    if (n.text) return n.v;
    if (n.type === 'HtmlEmbed') return `<div class="w-embed ${n.classes.map((c) => name[c]).join(' ')}">${n.v}</div>`;
    const at = [...(n.data.xattr || []), ...(n.data.attributes || [])];
    const cls = n.classes.map((c) => name[c]);
    if (n.data.link) at.push({ name: 'href', value: n.data.link.url });
    if (first && /^sb-nav-link(-large)?$/.test(cls[0])) { cls.push('w--current'); first = false; }
    return `<${n.tag} class="${cls.join(' ')}" ${at.map((a) => `${a.name}="${a.value}"`).join(' ')}>${n.children.map(draw).join('')}</${n.tag}>`;
  };
  const order = ([a], [b]) => b.startsWith('main') - a.startsWith('main') || a.length - b.length;
  const css = styles.map((s) => `.${s.name}{${s.styleLess}}`).join('\n')
    + styles.map((s) => Object.entries(s.variants).sort(order).map(([k, v]) => rule(s, k, v)).join('\n')).join('\n');
  return page(`<style id="webflow">${css}</style>`, draw(nodes[0]._id));
}

/** The code versions, for HTML, Stacki and Astro pages. */
const plainPage = (o, at) => page('', menu.plain(o, false, at));

module.exports = { ...menu, DIR, LAYOUTS, options, webflowPage, plainPage };
