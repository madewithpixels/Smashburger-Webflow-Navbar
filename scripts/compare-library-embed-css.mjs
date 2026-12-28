import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { transform } from 'esbuild';
import { addCandidateAliases, canvasAliases, embedAliases } from './build-webflow-library-candidates.mjs';

const root = new URL('../', import.meta.url);
async function css(path) {
  const text = await readFile(new URL(path, root), 'utf8');
  const match = text.match(/<style>\n([\s\S]*?)<\/style>/);
  if (!match) throw new Error(`No generated style block in ${path}`);
  return match[1];
}

function sha256(text) {
  return createHash('sha256').update(text).digest('hex');
}

const source = await readFile(new URL('src/navbar-light.css', root), 'utf8');
const runtime = await css('candidate/webflow/navbar-light-embed.html');
if (`${source.trim()}\n` !== runtime) throw new Error('Readable candidate Embed CSS differs from maintained CSS');

for (const [name, aliases] of [
  ['navbar-light-embed.html', embedAliases],
  ['navbar-light-canvas-embed.html', canvasAliases]
]) {
  const [readable, library] = await Promise.all([
    css(`candidate/webflow/${name}`), css(`candidate/webflow/library/${name}`)
  ]);
  const expanded = addCandidateAliases(readable, aliases);
  const { code: expected } = await transform(expanded, { loader: 'css', minify: true });
  if (expected !== library) throw new Error(`Library ${name} CSS differs from minified alias expansion`);
  console.log(`Library ${name} CSS matches byte for byte (${library.length} characters, SHA-256 ${sha256(library)}).`);
}

