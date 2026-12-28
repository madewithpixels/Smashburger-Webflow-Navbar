import { readFileSync } from 'node:fs';

const [name, expectedId] = process.argv.slice(2);
if (!name) {
  console.error('Usage: node scripts/check-webflow-style-target.mjs "Style name" [expected-id] < styles.json');
  process.exit(1);
}

let inventory;
try {
  const payload = JSON.parse(readFileSync(0, 'utf8'));
  inventory = Array.isArray(payload) ? payload : payload?.result;
  if (!Array.isArray(inventory)) throw new Error('Expected the complete Webflow style inventory.');
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

const matches = inventory.filter(style => style?.name === name);
const style = matches[0];
let reason;
if (matches.length === 0) {
  reason = 'Style name was not found.';
} else if (matches.length > 1) {
  reason = 'Style name is ambiguous. Select the intended record in Designer.';
} else if (style.isFromLibrary !== false || !style.id || !style.selector) {
  reason = 'A local style with a stable ID and selector could not be verified.';
} else if (expectedId && style.id !== expectedId) {
  reason = 'The style ID differs from the reviewed record. Read back the current assignment before editing.';
}

const records = matches.map(({ id, name, selector, isFromLibrary }) => ({ id, name, selector, isFromLibrary }));
console.log(JSON.stringify({ safe: !reason, reason, records }, null, 2));
if (reason) process.exitCode = 1;
