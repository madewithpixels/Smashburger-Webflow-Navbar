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

function recordsFor(inventory, field) {
  const value = inventory[field];
  const styles = field === 'styles' && !Array.isArray(value);
  const declarations = styles ? Object.entries(value.responsive ?? {}).map(([breakpoint, rows]) => {
    const byId = new Map(rows.map(row => [row.id, row.properties]));
    assert.equal(byId.size, rows.length, `Duplicate responsive style ID at ${breakpoint}`);
    return [breakpoint, byId];
  }) : [];
  const rows = styles ? value.definitions : value;
  assert(Array.isArray(rows), `Invalid inventory for ${field}`);
  const records = new Map();
  for (const row of rows) {
    const identity = field === 'variables' ? row.collection : row;
    assert(typeof identity?.id === 'string' && identity.id && !records.has(identity.id),
      `Missing or duplicate resource ID in ${field}`);
    const detail = { id: identity.id };
    const name = identity.name ?? identity.displayName;
    if (typeof name === 'string') detail.name = name;
    if (typeof identity.selector === 'string') detail.selector = identity.selector;
    const payload = styles ? { row, declarations: Object.fromEntries(declarations.map(([bp, byId]) =>
      [bp, byId.get(identity.id)])) } : row;
    records.set(identity.id, { detail, hash: digest(payload) });
  }
  return records;
}

function explain(before, after) {
  const changes = differences(fingerprint(before), fingerprint(after));
  const resources = {};
  for (const field of inventoryFields.filter(name => name !== 'siteCode')) {
    const original = recordsFor(before.inventory, field);
    const current = recordsFor(after.inventory, field);
    const added = [], removed = [], changed = [];
    for (const id of [...new Set([...original.keys(), ...current.keys()])].sort()) {
      const a = original.get(id), b = current.get(id);
      if (!a) added.push(b.detail);
      else if (!b) removed.push(a.detail);
      else if (a.hash !== b.hash) changed.push(b.detail);
    }
    if (added.length || removed.length || changed.length) resources[field] = { added, removed, changed };
  }
  return { siteId: before.site.id, changes, resources };
}

const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const [mode, firstPath, secondPath, ...extra] = process.argv.slice(2);
try {
  const explaining = mode === '--explain';
  assert(mode && firstPath && Boolean(secondPath) === explaining && extra.length === 0,
    'Usage: node scripts/check-webflow-rollback.mjs --capture READBACK | --explain BEFORE_READBACK AFTER_READBACK | BASELINE READBACK');
  if (explaining) {
    const [before, after] = await Promise.all([readJson(firstPath), readJson(secondPath)]);
    const report = explain(before, after);
    console.log(JSON.stringify(report, null, 2));
    if (report.changes.length) process.exitCode = 1;
  } else {
    const captured = fingerprint(await readJson(firstPath));
    if (mode === '--capture') console.log(JSON.stringify(canonical(captured), null, 2));
    else {
      const changes = differences(await readJson(mode), captured);
      if (changes.length) {
        console.error(`Saved Webflow state differs in ${changes.length} place(s):\n${changes.join('\n')}`);
        process.exitCode = 1;
      } else console.log(`Saved rollback state matches all ${Object.keys(captured.pages).length} pages and the site inventory.`);
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
