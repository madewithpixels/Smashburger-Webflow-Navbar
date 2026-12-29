import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { libraryBrowserStyles } from './library-browser-styles.mjs';

const root = resolve(import.meta.dirname, '..');
const [output, ...extra] = process.argv.slice(2);
assert(output && !extra.length, 'Usage: node scripts/build-library-fallback-matrix.mjs OUTPUT_DIRECTORY');
const directory = resolve(output);
const read = path => readFile(resolve(root, path), 'utf8');
const readSnapshot = async name => JSON.parse(await read(`webflow/evidence/library-sb-nav-${name}-2026-10-15.json`));
const [baseline, candidate, markup, pendingEmbed] = await Promise.all([
  readSnapshot('baseline'), readSnapshot('candidate'),
  read('webflow/evidence/library-cdn-designer-native-html-2026-10-15.html'),
  read('candidate/webflow/library/navbar-light-embed.html')
]);

// Each child document is script-free and isolated from the other edition's CSS.
const cases = [
  ['always', 393, true], ['always', 1280, true], ['never', 393, false], ['never', 1280, false],
  ['tablet', 991, true], ['tablet', 992, false], ['mobile-landscape', 393, true],
  ['mobile-landscape', 667, true], ['mobile-landscape', 767, true], ['mobile-landscape', 768, false],
  ['mobile-portrait', 479, true], ['mobile-portrait', 480, false],
  ['unmarked', 767, true], ['unmarked', 768, false]
];
const groups = [
  ['v24-embed', 'Version 24 self-contained', 'embed', false],
  ['v24-cdn', 'Version 24 CDN', 'cdn', false],
  ['candidate-embed', 'Pending self-contained', 'embed', true],
  ['candidate-cdn', 'Pending CDN with its saved CSS pin', 'cdn', true]
];
const archive = edition => execFileSync(process.execPath, [
  resolve(root, 'scripts/build-library-css-fallback-trial.mjs'), edition
], { cwd: root, encoding: 'utf8' });
const head = title => `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self' 'unsafe-inline'; frame-src 'self'; form-action 'none'; base-uri 'none'"><title>${title}</title></head>`;

function stylesheetText(source) {
  const dom = new JSDOM(source);
  try {
    const styles = [...dom.window.document.querySelectorAll('style')];
    assert(styles.length > 0, 'A fallback delivery has no CSS');
    return styles.map(node => node.textContent).join('\n');
  } finally {
    dom.window.close();
  }
}

function nativeMarkup(marker, pending, variant) {
  const dom = new JSDOM(markup);
  try {
    const nav = dom.window.document.querySelector('[data-mwp-navbar]');
    nav.querySelectorAll('.w-embed, script, iframe, link').forEach(node => node.remove());
    for (const attribute of [...nav.attributes]) {
      if (attribute.name.endsWith('--variant')) nav.removeAttribute(attribute.name);
    }
    if (pending) {
      // Matches the updated Layout and Panel alignment bindings on the source drafts.
      nav.dataset.layout = 'dropdown';
      nav.dataset.align = 'right';
    }
    if (variant !== 'unmarked') nav.setAttribute(marker, variant);
    for (const img of nav.querySelectorAll('img')) {
      img.removeAttribute('src');
      img.removeAttribute('srcset');
    }
    nav.querySelectorAll('a[href]').forEach(link => link.setAttribute('href', '#fallback-links'));
    return nav.outerHTML;
  } finally {
    dom.window.close();
  }
}

await mkdir(directory, { recursive: true });
const links = [];
const archiveCss = { embed: stylesheetText(archive('embed')), cdn: stylesheetText(archive('cdn')) };
for (const [group, title, edition, pending] of groups) {
  const marker = `data-wf--mwp-component-library--smashburger${edition === 'cdn' ? '-cdn' : ''}-0-3-0-rc-1-candidate--variant`;
  const css = libraryBrowserStyles(baseline, candidate, { edition: edition === 'cdn' ? 1 : 0, marker });
  const delivery = pending && edition === 'embed' ? stylesheetText(pendingEmbed) : archiveCss[edition];
  await writeFile(resolve(directory, `${group}.css`), `${css}\n${delivery}`);
  const frames = [];
  for (const [variant, width, collapsed] of cases) {
    const id = `${variant}-${width}`;
    const filename = `${group}-${id}.html`;
    const navbar = nativeMarkup(marker, pending, variant);
    const childHead = head(`${title} ${id}`).replace('</head>', `<link rel="stylesheet" href="${group}.css"></head>`);
    await writeFile(resolve(directory, filename), `${childHead}<body>${navbar}</body></html>`);
    frames.push(`<section><h2>${id}</h2><iframe id="${id}" title="${id}" src="${filename}" data-collapsed="${collapsed}" width="${width}" height="620" sandbox="allow-same-origin"></iframe></section>`);
  }
  await writeFile(resolve(directory, `${group}.html`), `${head(title)}<body><h1>${title}</h1><a href="index.html">All deliveries</a>${frames.join('\n')}</body></html>`);
  links.push(`<li><a href="${group}.html">${title}</a></li>`);
}
await writeFile(resolve(directory, 'index.html'), `${head('Library CSS-only fallback matrix')}<body><h1>Library CSS-only fallback</h1><ul>${links.join('')}</ul></body></html>`);
console.log(`Wrote ${groups.length * cases.length} isolated cases to ${directory}`);
