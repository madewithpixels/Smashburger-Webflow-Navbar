import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { libraryBrowserStyles } from './library-browser-styles.mjs';
const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const after = JSON.parse(await read('webflow/evidence/library-sb-nav-candidate-2026-10-15.json'));
const baseline = JSON.parse(await read('webflow/evidence/library-sb-nav-baseline-2026-10-15.json'));
const markup = await read('webflow/evidence/library-cdn-designer-native-html-2026-10-15.html');
const loader = await read('candidate/webflow/library/navbar-light-cdn-candidate-loader.html');
// Recreate only the saved authored class declarations; this is local browser
// evidence, not an exported/published Webflow page or a linked-Library test.
const marker = 'data-wf--smashburger-cdn-0-3-0-rc-1-candidate--variant';
const css = libraryBrowserStyles(baseline, after, { edition: 1, marker });
const directory = new URL('candidate/webflow/library/browser-checks/', root);
await mkdir(directory, { recursive: true });
for (const variant of ['never', 'tablet', 'mobile-landscape', 'mobile-portrait', 'always']) {
  for (const nojs of [false, true]) {
    const dom = new JSDOM(markup), nav = dom.window.document.querySelector('[data-mwp-navbar]');
    nav.querySelectorAll('.w-embed').forEach(embed => embed.remove());
    nav.setAttribute(marker, variant);
    const delivery = nojs ? loader.replace(/<script\b[\s\S]*?<\/script>/g, '') : loader;
    const page = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unreleased native Library CDN verification</title><style>${css}</style><body>${nav.outerHTML}<p>Local reconstruction of saved native markup — ${variant}${nojs ? ', runtime script omitted' : ', exact commit CDN pin'}. Library installation and Webflow staging remain separate checks.</p>${delivery}</body></html>`;
    await writeFile(new URL(`${variant}${nojs ? '-nojs' : ''}.html`, directory), page);
    dom.window.close();
  }
}
