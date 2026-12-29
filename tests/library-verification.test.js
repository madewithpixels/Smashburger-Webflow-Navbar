import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { assertLibraryVerificationLoader, createLibraryVerificationLoader,
  readPinnedArtifact, verificationCommit } from '../scripts/library-verification.mjs';

const root = resolve(import.meta.dirname, '..');
const loaderPath = 'candidate/webflow/library/navbar-light-cdn-candidate-loader.html';
const read = path => readFile(resolve(root, path), 'utf8');
const hash = bytes => `sha384-${createHash('sha384').update(bytes).digest('base64')}`;

test('Library verification loader authenticates both exact pinned Git blobs', async () => {
  assert.equal(verificationCommit, 'ddb83c79934914ef0f03f3f012ee2743154153f7');
  const loader = await read(loaderPath);
  assertLibraryVerificationLoader(loader);
  const dom = new JSDOM(loader);
  try {
    for (const [kind, extension, attribute] of [['css', 'css', 'href'], ['javascript', 'js', 'src']]) {
      const node = dom.window.document.querySelector(`[data-mwp-navbar-light-cdn="${kind}"]`);
      const path = `candidate/dist/navbar-light${kind === 'css' ? '.min' : ''}.${extension}`;
      const bytes = execFileSync('git', ['show', `${verificationCommit}:${path}`], {
        cwd: root, env: { ...process.env, GIT_NO_LAZY_FETCH: '1', GIT_NO_REPLACE_OBJECTS: '1' }
      });
      assert.equal(node.getAttribute('integrity'), hash(bytes));
      assert.ok(node.getAttribute(attribute).endsWith(`@${verificationCommit}/${path}`));
    }
    assert.ok(loader.endsWith(createLibraryVerificationLoader('0.3.0-rc.1')));
    assert.match(loader, /Predates the overlapping-overlay scroll-lock fix/);
  } finally {
    dom.window.close();
  }
});

for (const kind of ['css', 'javascript']) {
  test(`Library verification rejects a deliberately mismatched ${kind} integrity value`, async () => {
    const dom = new JSDOM(await read(loaderPath));
    try {
      dom.window.document.querySelector(`[data-mwp-navbar-light-cdn="${kind}"]`)
        .setAttribute('integrity', `sha384-${Buffer.alloc(48).toString('base64')}`);
      assert.throws(() => assertLibraryVerificationLoader(dom.serialize()),
        new RegExp(`Library verification ${kind}: integrity does not match pinned Git bytes`));
    } finally {
      dom.window.close();
    }
  });
}

test('illustrative loader remains tied to current candidate bytes and proposed tag URLs', async () => {
  const { version } = JSON.parse(await read('package.json'));
  const proposal = await read('candidate/webflow/navbar-light-cdn-loader.html');
  const dom = new JSDOM(proposal);
  try {
    for (const [kind, extension, attribute] of [['css', 'css', 'href'], ['javascript', 'js', 'src']]) {
      const node = dom.window.document.querySelector(`[data-mwp-navbar-light-cdn="${kind}"]`);
      assert.equal(node.getAttribute('integrity'), hash(await readFile(resolve(root, `candidate/dist/navbar-light${kind === 'css' ? '.min' : ''}.${extension}`))));
      assert.ok(node.getAttribute(attribute).endsWith(`@v${version}/dist/navbar-light${kind === 'css' ? '.min' : ''}.${extension}`));
    }
    assert.match(proposal, /Use the stable release loader for Webflow/);
    assert.ok(!proposal.includes(verificationCommit));
    // Reproduce the original bug by putting today's JS hash on the older pin.
    const pinned = new JSDOM(await read(loaderPath));
    try {
      pinned.window.document.querySelector('script').setAttribute('integrity',
        dom.window.document.querySelector('script').getAttribute('integrity'));
      assert.throws(() => assertLibraryVerificationLoader(pinned.serialize()), /javascript: integrity does not match/);
    } finally {
      pinned.window.close();
    }
  } finally {
    dom.window.close();
  }
});

test('missing pinned artifact reports the local Git path without a fallback', () => {
  assert.throws(() => readPinnedArtifact('candidate/dist/not-an-artifact.js'), error => {
    assert.ok(error.message.includes(`${verificationCommit}:candidate/dist/not-an-artifact.js`));
    assert.match(error.message, /unavailable in local Git objects/);
    assert.match(error.message, /No network or current-source fallback/);
    return true;
  });
});

test('version 24 fallback controls retain the observed CSS with no script or external loader', () => {
  const expected = {
    embed: ['bed255b11379cd23f6689472fdc0967368c29ffcb3772d78f9fba7fc81cf22ef'],
    cdn: ['e3d34820a8698790b5230bcd15073d0671fe5e49fd46f19c7314103ea3745818',
      createHash('sha256').update(readPinnedArtifact('candidate/dist/navbar-light.min.css')).digest('hex')]
  };

  for (const [edition, hashes] of Object.entries(expected)) {
    const html = execFileSync(process.execPath, ['scripts/build-library-css-fallback-trial.mjs', edition],
      { cwd: root, encoding: 'utf8' });
    const dom = new JSDOM(html);
    try {
      const document = dom.window.document;
      assert.equal(document.querySelectorAll('script, link').length, 0);
      const styles = [...document.querySelectorAll('style[data-sb-css-only-trial]')];
      assert.deepEqual(styles.map(style => createHash('sha256').update(style.textContent).digest('hex')), hashes);
    } finally {
      dom.window.close();
    }
  }
});

test('Library build fails before writing outputs when pinned Git objects are unavailable', async () => {
  const emptyObjects = await mkdtemp(resolve(tmpdir(), 'smashburger-empty-objects-'));
  const paths = [loaderPath, 'candidate/webflow/library/navbar-light-embed.html',
    'candidate/webflow/library/navbar-light-canvas-embed.html'];
  const before = await Promise.all(paths.map(read));
  try {
    const result = spawnSync(process.execPath, ['scripts/build-webflow-library-candidates.mjs'], {
      cwd: root, encoding: 'utf8', timeout: 10000,
      env: { ...process.env, GIT_OBJECT_DIRECTORY: emptyObjects,
        GIT_ALTERNATE_OBJECT_DIRECTORIES: '', GIT_NO_LAZY_FETCH: '1' }
    });
    assert.equal(result.error, undefined);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Library verification artifact unavailable in local Git objects/);
    assert.ok(result.stderr.includes(`${verificationCommit}:candidate/dist/navbar-light.min.css`));
    assert.deepEqual(await Promise.all(paths.map(read)), before);
  } finally {
    await rm(emptyObjects, { recursive: true, force: true });
  }
});

test('CSS-only matrix keeps each delivery in its own script-free fixture', async t => {
  const output = await mkdtemp(resolve(tmpdir(), 'smashburger-fallback-matrix-'));
  t.after(() => rm(output, { recursive: true, force: true }));
  execFileSync(process.execPath, ['scripts/build-library-fallback-matrix.mjs', output], { cwd: root });
  const fixture = path => readFile(resolve(output, path), 'utf8');
  for (const name of ['v24-embed', 'v24-cdn', 'candidate-embed', 'candidate-cdn']) {
    const group = new JSDOM(await fixture(`${name}.html`));
    try {
      const frames = [...group.window.document.querySelectorAll('iframe')];
      assert.equal(frames.length, 14);
      assert.equal(new Set(frames.map(frame => frame.src)).size, 14);
      assert.equal(frames.filter(frame => frame.dataset.collapsed === 'true').length, 8);
      for (const frame of frames) {
        assert.equal(frame.getAttribute('sandbox'), 'allow-same-origin');
        const markup = await fixture(frame.src);
        assert.doesNotMatch(markup, /<script\b|<img\b[^>]+\bsrc(?:set)?=/i);
        assert.match(markup, new RegExp(`<link rel="stylesheet" href="${name}\\.css">`));
      }
      const representative = new JSDOM(await fixture(`${name}-mobile-landscape-393.html`));
      try {
        const document = representative.window.document;
        const navbar = document.querySelector('[data-mwp-navbar]');
        assert.equal(navbar.dataset.layout, name.startsWith('candidate') ? 'dropdown' : undefined);
        assert.equal(navbar.dataset.align, name.startsWith('candidate') ? 'right' : undefined);
        assert.equal(navbar.querySelector('[data-mwp-menu]').nextElementSibling, navbar.querySelector('[data-mwp-panel]'));
        assert.equal(document.querySelectorAll('link').length, 1);
      } finally {
        representative.window.close();
      }
      if (name.endsWith('-cdn')) {
        const css = await fixture(`${name}.css`);
        assert.ok(css.endsWith(readPinnedArtifact('candidate/dist/navbar-light.min.css').toString('utf8')));
      }
    } finally {
      group.window.close();
    }
  }
});
