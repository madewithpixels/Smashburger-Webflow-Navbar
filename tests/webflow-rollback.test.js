import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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

test('rollback report attributes recorded uninstall residue to resource IDs', t => {
  const receipt = JSON.parse(readFileSync(new URL(
    '../webflow/evidence/new-smashburger-version24-rollback-2026-12-29.json', import.meta.url
  )));
  const { components, styles, assets, variableCollections } = receipt.uninstallResidue;
  const dir = mkdtempSync(join(tmpdir(), 'smash-rollback-explain-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const beforePath = join(dir, 'before.json');
  const afterPath = join(dir, 'after.json');
  const compare = (before, after) => {
    writeFileSync(beforePath, JSON.stringify(before));
    writeFileSync(afterPath, JSON.stringify(after));
    return spawnSync(process.execPath, [script, '--explain', beforePath, afterPath], { encoding: 'utf8' });
  };
  const protectedStyle = { id: 'protected-style', name: styles[0].name, selector: styles[0].selector };
  const removedAsset = { id: 'original-asset', name: 'Original icon' };
  const before = {
    site: { id: receipt.siteId, lastPublished: null },
    inventory: {
      libraries: [], tagStyles: [], components: [], assets: [removedAsset],
      styles: {
        definitions: [protectedStyle],
        responsive: { medium: [{ id: protectedStyle.id, properties: { display: 'grid' } }] }
      },
      variables: [{ collection: { id: 'original-variables' }, values: ['original'] }],
      interactions: [], siteCode: {}
    },
    pages: [{
      metadata: { id: 'trial', siteId: receipt.siteId, title: 'Trial', draft: true },
      tree: { id: { component: 'trial', element: 'body' }, type: 'Body' },
      settings: [{ id: 'body', values: [] }], code: {}
    }]
  };
  const after = structuredClone(before);
  after.inventory.components.push(...components);
  after.inventory.styles.definitions.push(...styles);
  after.inventory.styles.responsive.medium[0].properties.display = 'flex';
  after.inventory.assets = assets;
  after.inventory.variables[0].values.push('new-value-in-original-collection');
  after.inventory.variables.push(...variableCollections.map(collection => ({ collection, values: [] })));
  after.site.lastPublished = 'unexpected-publication';
  after.inventory.siteCode = { body: 'private code that should not appear in the report' };
  const compared = compare(before, after);
  assert.equal(compared.status, 1, compared.stderr);
  assert.equal(compared.stderr, '');
  const report = JSON.parse(compared.stdout);
  assert.equal(report.siteId, receipt.siteId);
  assert.deepEqual(report.changes, [
    'Site publication timestamp', 'Site components', 'Site styles', 'Site assets', 'Site variables', 'Site siteCode'
  ]);
  assert.doesNotMatch(compared.stdout, /private code/);
  const ids = entries => entries.map(entry => entry.id).sort();
  for (const [field, expected] of Object.entries({ components, styles, assets, variables: variableCollections })) {
    assert.deepEqual(ids(report.resources[field].added), ids(expected));
  }
  assert.deepEqual(report.resources.styles.changed, [protectedStyle]);
  assert.deepEqual(report.resources.assets.removed, [removedAsset]);
  assert.deepEqual(report.resources.variables.changed, [{ id: 'original-variables' }]);

  const exact = compare(before, before);
  assert.equal(exact.status, 0, exact.stderr);
  assert.deepEqual(JSON.parse(exact.stdout), { siteId: receipt.siteId, changes: [], resources: {} });

  const wrongSite = structuredClone(before);
  wrongSite.site.id = wrongSite.pages[0].metadata.siteId = 'other-site';
  assert.match(compare(before, wrongSite).stderr, /different Webflow site/);
  const incomplete = structuredClone(before);
  incomplete.pages[0].settings = [];
  assert.match(compare(before, incomplete).stderr, /settings readback is incomplete/);
  const duplicate = structuredClone(before);
  duplicate.inventory.styles.definitions.push({ ...protectedStyle });
  const rejected = compare(before, duplicate);
  assert.equal(rejected.status, 1);
  assert.equal(rejected.stdout, '');
  assert.match(rejected.stderr, /duplicate resource ID in styles/);
  const duplicateResponsive = structuredClone(before);
  duplicateResponsive.inventory.styles.responsive.medium.push({ id: protectedStyle.id, properties: {} });
  assert.match(compare(before, duplicateResponsive).stderr, /Duplicate responsive style ID at medium/);
});
