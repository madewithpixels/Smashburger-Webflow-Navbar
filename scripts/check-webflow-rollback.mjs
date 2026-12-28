import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const inventoryFields = [
  'libraries', 'tagStyles', 'components', 'styles', 'assets', 'variables',
  'interactions', 'siteCode'
];

function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])]));
  }
  return value;
}

function digest(value) {
  return createHash('sha256').update(JSON.stringify(canonical(value))).digest('hex');
}

function flatten(node) {
  return [node, ...(node.children ?? []).flatMap(flatten)];
}

function pageFingerprint(page, siteId) {
  const { metadata, tree, settings, code } = page;
  assert.equal(metadata.siteId, siteId, 'Page metadata is from a different site');
  assert.equal(tree.id.component, metadata.id, 'Element tree is from a different page');
  assert.equal(typeof metadata.draft, 'boolean', 'Page draft status is missing');
  assert(Array.isArray(settings) && code && typeof code === 'object', 'Page settings or code readback is missing');
  const nodes = flatten(tree);
  const elementIds = nodes.filter(node => node.type !== 'String').map(node => node.id.element).sort();
  assert.equal(new Set(elementIds).size, elementIds.length, 'Duplicate element ID on the same page');
  assert.deepEqual(settings.map(entry => entry.id).sort(), elementIds, 'Element settings readback is incomplete');
  assert(settings.every(entry => Array.isArray(entry.values)), 'An element settings result is missing');

  // A restore can change timestamps while returning the same page content.
  const { createdOn, lastUpdated, ...savedMetadata } = metadata;
  return {
    title: metadata.title,
    draft: metadata.draft,
    nodeCount: nodes.length,
    metadata: digest(savedMetadata),
    tree: digest(tree),
    code: digest(code),
    settings: Object.fromEntries(settings.map(entry => [entry.id, digest(entry.values)]))
  };
}

function fingerprint(capture) {
  const { site, inventory, pages } = capture;
  assert(site?.id && Object.hasOwn(site, 'lastPublished'), 'Site identity or publication state is missing');
  assert(Array.isArray(pages) && pages.length > 0, 'At least one page readback is required');
  for (const field of inventoryFields) {
    assert(inventory && Object.hasOwn(inventory, field) && inventory[field] !== undefined,
      `Missing inventory readback: ${field}`);
  }
  assert.equal(new Set(pages.map(page => page.metadata.id)).size, pages.length, 'Duplicate page ID');
  return {
    version: 1,
    site: { id: site.id, lastPublished: site.lastPublished },
    inventory: Object.fromEntries(inventoryFields.map(field => [field, digest(inventory[field])])),
    pages: Object.fromEntries(pages.map(page => [page.metadata.id, pageFingerprint(page, site.id)]))
  };
}

function differences(baseline, current) {
  assert.equal(baseline.version, 1, 'Unsupported rollback baseline');
  assert.equal(baseline.site.id, current.site.id, 'Readback is from a different Webflow site');
  const changes = [];
  if (baseline.site.lastPublished !== current.site.lastPublished) changes.push('Site publication timestamp');
  for (const field of inventoryFields) {
    if (baseline.inventory[field] !== current.inventory[field]) changes.push(`Site ${field}`);
  }
  for (const pageId of new Set([...Object.keys(baseline.pages), ...Object.keys(current.pages)])) {
    const before = baseline.pages[pageId];
    const after = current.pages[pageId];
    if (!before || !after) {
      changes.push(`${(before ?? after).title}: page ${before ? 'missing' : 'added'} (${pageId})`);
      continue;
    }
    for (const field of ['metadata', 'tree', 'code']) {
      if (before[field] !== after[field]) changes.push(`${before.title}: ${field}`);
    }
    const elements = new Set([...Object.keys(before.settings), ...Object.keys(after.settings)]);
    for (const id of elements) {
      if (before.settings[id] !== after.settings[id]) changes.push(`${before.title}: settings for ${id}`);
    }
  }
  return changes;
}

const [baselinePath, readbackPath, ...extra] = process.argv.slice(2);
try {
  assert(baselinePath && readbackPath && extra.length === 0,
    'Usage: node scripts/check-webflow-rollback.mjs --capture READBACK | BASELINE READBACK');
  const captured = fingerprint(JSON.parse(await readFile(readbackPath, 'utf8')));
  if (baselinePath === '--capture') console.log(JSON.stringify(canonical(captured), null, 2));
  else {
    const baseline = JSON.parse(await readFile(baselinePath, 'utf8'));
    const changes = differences(baseline, captured);
    if (changes.length) {
      console.error(`Saved Webflow state differs in ${changes.length} place(s):\n${changes.join('\n')}`);
      process.exitCode = 1;
    } else console.log(`Saved rollback state matches all ${Object.keys(captured.pages).length} pages and the site inventory.`);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
