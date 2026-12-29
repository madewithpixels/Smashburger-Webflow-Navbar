import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { assertLibraryVerificationLoader } from './library-verification.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFile(resolve(root, path), 'utf8');
export function assertNoLegacyClasses(text, label) {
  // Class selectors, runtime selector strings and actual HTML class attributes.
  // Attribute names/values (including motion presets and variant markers) survive.
  assert.doesNotMatch(text, /\.mwp-[a-z0-9_-]+/i, `${label}: legacy class selector`);
  for (const [, classes] of text.matchAll(/\bclass\s*=\s*["']([^"']*)["']/gi)) {
    assert.ok(!classes.split(/\s+/).some(token => token.startsWith('mwp-')), `${label}: legacy class token`);
  }
}
export function assertContracts(text, tokens, label) {
  for (const token of tokens) assert.ok(text.includes(token), `${label}: missing compatibility hook ${token}`);
}
export async function checkNamespace() {
  const contracts = JSON.parse(await read('compatibility/runtime-contracts.json'));
  const baseline = JSON.parse(await read('compatibility/v0.2.6-baseline.json'));
  const stable = JSON.parse(await read('compatibility/stable-release.json'));
  const { version } = JSON.parse(await read('package.json'));
  const archived = path => path.startsWith('smashed-navbar-html-demo');
  assert.deepEqual(Object.keys(stable.sha256).sort(), Object.keys(baseline.sha256).filter(path => !archived(path)).sort(),
    'Stable release manifest must cover the complete delivery');
  const gitBytes = (revision, path) => execFileSync('git', ['show', `${revision}:${path}`], {
    cwd: root, stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024,
    env: { ...process.env, GIT_NO_LAZY_FETCH: '1', GIT_NO_REPLACE_OBJECTS: '1' }
  });
  for (const [path, expected] of Object.entries(baseline.sha256)) {
    const historical = gitBytes(baseline.baseline, path);
    assert.equal(createHash('sha256').update(historical).digest('hex'), expected, `${path}: historical baseline changed`);
    const current = await readFile(resolve(root, path));
    if (archived(path)) assert.deepEqual(current, gitBytes('refs/tags/v0.2.9', path), `${path}: archived demo changed`);
    else assert.equal(createHash('sha256').update(current).digest('hex'), stable.sha256[path], `${path}: stable v${stable.version} artifact changed`);
  }
  for (const [path, expected] of Object.entries(contracts.sourceTokens)) {
    const text = await read(path);
    assertNoLegacyClasses(text, path);
    assert.deepEqual([...new Set(text.match(new RegExp(contracts.pattern, 'g')))].sort(), expected, `${path}: compatibility contracts changed`);
  }
  const cssHooks = contracts.sourceTokens['src/navbar-light.css'];
  const jsHooks = contracts.sourceTokens['src/navbar-light.js'];
  for (const name of ['navbar-light.css', 'navbar-light.min.css', 'navbar-light.js', 'navbar-light.min.js']) {
    const path = `candidate/dist/${name}`;
    const text = await read(path);
    assertNoLegacyClasses(text, path);
    assertContracts(text, name.endsWith('.css') ? cssHooks : jsHooks, path);
    if (name.endsWith('.css')) assert.match(text, /\.sb-nav-submenu-list/);
    assert.ok(text.includes(`SmashBurger v${version}`));
  }
  const embed = await read('candidate/webflow/navbar-light-embed.html');
  assertNoLegacyClasses(embed, 'self-contained Embed');
  assertContracts(embed, [...cssHooks, ...jsHooks], 'self-contained Embed');
  const libraryEmbed = await read('candidate/webflow/library/navbar-light-embed.html');
  assertNoLegacyClasses(libraryEmbed, 'unshared Library candidate Embed');
  assertContracts(libraryEmbed, [...cssHooks, ...jsHooks], 'unshared Library candidate Embed');
  assert.equal(libraryEmbed.match(/<script>([\s\S]*)<\/script>/)?.[1], embed.match(/<script>([\s\S]*)<\/script>/)?.[1], 'Library candidate JavaScript must match the source candidate');
  assert.ok(libraryEmbed.length <= 50000, 'Library candidate exceeds Webflow Embed limit');
  const libraryCanvas = await read('candidate/webflow/library/navbar-light-canvas-embed.html');
  assertNoLegacyClasses(libraryCanvas, 'unshared Library Canvas helper');
  assertContracts(libraryCanvas, contracts.sourceTokens['src/navbar-light-canvas.css'], 'unshared Library Canvas helper');
  assert.ok(libraryCanvas.length <= 50000, 'Library Canvas helper exceeds Webflow Embed limit');
  assert.doesNotMatch(libraryCanvas, /<script/i, 'Library Canvas helper must remain style-only');
  const libraryCdn = await read('candidate/webflow/library/navbar-light-cdn-candidate-loader.html');
  assertNoLegacyClasses(libraryCdn, 'unshared Library CDN verification loader');
  assertLibraryVerificationLoader(libraryCdn);
  assert.match(libraryCdn, /@ddb83c79934914ef0f03f3f012ee2743154153f7\/candidate\/dist\//);
  assert.doesNotMatch(libraryCdn, /--mwp-nav-css-ready/);
  for (const path of ['candidate/webflow/navbar-light-canvas-embed.html', 'candidate/demo/navbar-light.browser.js']) {
    const text = await read(path);
    assertNoLegacyClasses(text, path);
    assertContracts(text, contracts.sourceTokens[path.includes('canvas') ? 'src/navbar-light-canvas.css' : 'src/navbar-light.js'], path);
    if (path.includes('canvas')) {
      assert.ok(text.length <= 50000, 'Canvas helper exceeds Webflow Embed limit');
      assert.doesNotMatch(text, /<script/i, 'Canvas helper must remain style-only');
    }
  }
  const demo = await read('demo/index.html');
  assertNoLegacyClasses(demo, 'reference demo');
  const dom = new JSDOM(demo);
  assert.ok(dom.window.document.querySelector('.sb-nav[data-mwp-navbar]'));
  assert.ok(dom.window.document.querySelector('.sb-nav-panel[data-mwp-panel]'));
  dom.window.close();
  for (const name of await readdir(resolve(root, 'webflow/fixtures'))) {
    if (/\.(html|css)$/.test(name)) assertNoLegacyClasses(await read(`webflow/fixtures/${name}`), name);
  }
  const loader = await read('candidate/webflow/navbar-light-cdn-loader.html');
  assertNoLegacyClasses(loader, 'candidate loader');
  assertContracts(loader, ['data-mwp-navbar-light-cdn', 'data-mwp-navbar-light-version', 'mwp-navbar-light:cdn-error', 'mwpStatus'], 'candidate loader');
  assert.match(loader, /CANDIDATE BUILD/);
  assert.ok(loader.includes(`Smashburger-Webflow-Navbar@v${version}/dist/`));
  console.log(`Namespace and compatibility checks passed; ${Object.keys(baseline.sha256).length} historical files verified in Git and stable working files match the v${stable.version} manifest.`);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await checkNamespace();
