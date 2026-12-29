import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { JSDOM } from 'jsdom';
import { integrity } from './cdn-loader.mjs';
import { readPinnedArtifact, verificationCommit } from './library-verification.mjs';

// These archived sources match the stylesheet text read from the installed
// version 24 components in Webflow Preview. The current generated files can differ.
const sources = {
  embed: {
    path: 'candidate/webflow/library/navbar-light-embed.html',
    commit: '9fd984c2bc48c72dd60cda2c4a31cce73cd1aacf',
    inlineHash: 'bed255b11379cd23f6689472fdc0967368c29ffcb3772d78f9fba7fc81cf22ef'
  },
  cdn: {
    path: 'candidate/webflow/library/navbar-light-cdn-candidate-loader.html',
    commit: '11a1e2a32bc7e3e20a64aba190d7dc87c4dd909b',
    inlineHash: 'e3d34820a8698790b5230bcd15073d0671fe5e49fd46f19c7314103ea3745818'
  }
};

const [edition, ...extra] = process.argv.slice(2);
assert((edition === 'embed' || edition === 'cdn') && extra.length === 0,
  'Usage: node scripts/build-library-css-fallback-trial.mjs embed|cdn');
const source = sources[edition];
const dom = new JSDOM(readPinnedArtifact(source.path, source.commit).toString('utf8'));
try {
  const document = dom.window.document;
  const styles = [...document.querySelectorAll('style')];
  assert.equal(styles.length, 1, 'Archived delivery should contain one inline stylesheet');
  const inline = styles[0].textContent;
  assert.equal(createHash('sha256').update(inline).digest('hex'), source.inlineHash,
    'Archived CSS no longer matches the linked browser readback');
  let output = `<style data-sb-css-only-trial="${edition}">${inline}</style>`;

  if (edition === 'cdn') {
    const css = readPinnedArtifact('candidate/dist/navbar-light.min.css');
    const link = document.querySelector('link[rel="stylesheet"]');
    assert(link?.getAttribute('href')?.endsWith(`@${verificationCommit}/candidate/dist/navbar-light.min.css`),
      'Archived loader points to different CSS');
    assert.equal(link.getAttribute('integrity'), integrity(css), 'Exact pinned CSS failed its integrity check');
    output += `\n<style data-sb-css-only-trial="cdn-pinned">${css.toString('utf8')}</style>`;
  }

  process.stdout.write(`${output}\n`);
} finally {
  dom.window.close();
}
