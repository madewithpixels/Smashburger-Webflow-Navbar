import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const script = fileURLToPath(new URL('../scripts/check-webflow-rollback.mjs', import.meta.url));

test('rollback comparison detects residual site state and page-level drift', t => {
  const dir = mkdtempSync(join(tmpdir(), 'smash-rollback-check-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const readback = join(dir, 'readback.json');
  const baselinePath = join(dir, 'baseline.json');
  const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
  const save = capture => writeFileSync(readback, JSON.stringify(capture));
  const capture = {
    site: { id: 'test-site', lastPublished: null },
    inventory: {
      libraries: [], tagStyles: [], components: [], styles: [], assets: [],
      variables: [], interactions: [], siteCode: {}
    },
    pages: [{
      metadata: { id: 'trial', siteId: 'test-site', title: 'Trial', draft: true, lastUpdated: 'before' },
      tree: { id: { component: 'trial', element: 'body' }, type: 'Body' },
      settings: [{ id: 'body', values: [{ key: 'attributes', value: [] }] }],
      code: {}
    }]
  };
  save(capture);
  const baseline = run('--capture', readback);
  assert.equal(baseline.status, 0, baseline.stderr);
  writeFileSync(baselinePath, baseline.stdout);

  const savedAgain = structuredClone(capture);
  savedAgain.pages[0].metadata.lastUpdated = 'after';
  save(savedAgain);
  assert.equal(run(baselinePath, readback).status, 0, 'A save timestamp alone does not alter the baseline');

  const altered = structuredClone(capture);
  altered.inventory.libraries.push({ id: 'installed-version' });
  altered.inventory.tagStyles.push({ id: 'installed-version', active: true });
  altered.inventory.assets.push({ id: 'imported-icon' });
  altered.pages[0].metadata.draft = false;
  altered.pages[0].settings[0].values[0].value.push({ name: 'data-layout', value: 'left' });
  save(altered);
  const differences = run(baselinePath, readback);
  assert.equal(differences.status, 1);
  for (const label of ['Site libraries', 'Site tagStyles', 'Site assets', 'Trial: metadata', 'Trial: settings for body']) {
    assert(differences.stderr.includes(label), differences.stderr);
  }

  const detached = structuredClone(capture);
  detached.inventory.components.push({ id: 'detached-component' });
  detached.inventory.styles.push({ id: 'detached-style' });
  detached.inventory.assets.push({ id: 'detached-icon' });
  detached.inventory.variables.push({ collection: { id: 'detached-collection' }, values: ['copied-variable'] });
  save(detached);
  const leftovers = run(baselinePath, readback);
  assert.equal(leftovers.status, 1, 'Uninstall alone does not restore copied resources');
  for (const label of ['Site components', 'Site styles', 'Site assets', 'Site variables']) {
    assert(leftovers.stderr.includes(label), leftovers.stderr);
  }

  const incomplete = structuredClone(capture);
  incomplete.pages[0].settings = [];
  save(incomplete);
  assert.match(run(baselinePath, readback).stderr, /Element settings readback is incomplete/);

  const wrongSite = structuredClone(capture);
  wrongSite.site.id = wrongSite.pages[0].metadata.siteId = 'different-site';
  save(wrongSite);
  assert.match(run(baselinePath, readback).stderr, /different Webflow site/);

  save(capture);
  assert.equal(run(baselinePath, readback).status, 0, 'Removing the simulated changes restores the baseline');
});
