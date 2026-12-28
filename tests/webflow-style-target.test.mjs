import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const name = 'sb-nav-panel';
const script = fileURLToPath(new URL('../scripts/check-webflow-style-target.mjs', import.meta.url));
const local = { id: 'local-panel', name, selector: '.sb-nav-panel', isFromLibrary: false };
const imported = {
  id: 'library-panel', name, selector: '.mwp-component-library--sb-nav-panel', isFromLibrary: true
};

function check(inventory, expectedId) {
  const args = expectedId === undefined ? [script, name] : [script, name, expectedId];
  const { status, stdout } = spawnSync(process.execPath, args, {
    input: JSON.stringify(inventory), encoding: 'utf8'
  });
  return { status, ...JSON.parse(stdout) };
}

test('a same-named Library class blocks a name-only write even when the local selector is known', () => {
  const result = check({ result: [local, imported] });
  assert.equal(result.status, 1);
  assert.equal(result.safe, false);
  assert.deepEqual(result.records, [local, imported]);
});

test('a reviewed ID prevents a name-only write from following a replacement class', () => {
  assert.equal(check([local], local.id).status, 0);
  const replacement = { ...local, id: 'replacement-panel' };
  const result = check([replacement], local.id);
  assert.equal(result.status, 1);
  assert.match(result.reason, /differs from the reviewed record/);
  assert.deepEqual(result.records, [replacement]);
});

test('only a unique local style with a stable ID and selector passes', () => {
  const { status, safe, records } = check([local]);
  assert.equal(status, 0);
  assert.equal(safe, true);
  assert.deepEqual(records, [local]);

  for (const styles of [[], [imported], [{ ...local, isFromLibrary: undefined }], [{ ...local, id: '' }]]) {
    const rejected = check(styles);
    assert.equal(rejected.status, 1);
    assert.equal(rejected.safe, false);
  }
});
