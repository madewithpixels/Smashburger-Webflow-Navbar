import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { projectRoot, outputRoot } from './build-paths.mjs';

// The Canvas helper is a separate style-only Embed: Webflow never renders an
// Embed containing <script> on the Designer Canvas.
const [canvasCss, runtimeCss] = await Promise.all([
  readFile(resolve(projectRoot, 'src/navbar-light-canvas.css'), 'utf8'),
  readFile(resolve(projectRoot, 'src/navbar-light.css'), 'utf8')
]);
const dom = new JSDOM(`<style>${canvasCss}</style><style>${runtimeCss}</style>`);
const [canvas, runtime] = dom.window.document.styleSheets;
const running = '[data-mwp-navbar][data-mwp-collapsed="true"]';
const hidden = ':not([data-canvas-open="true" i])';
const panel = ' [data-mwp-panel]';
const layouts = ['dropdown', 'full-width', 'left', 'right', 'overlay'];
const explicitLayout = `:is(${layouts.map(layout => `[data-layout="${layout}"]`).join(', ')})`;

// Put ordinary runtime layout defaults in the Canvas at zero specificity.
// Skip closed-state, motion, fallback and diagnostics rules. The authoring
// preview does not create a runtime controller or depend on native open state.
function openLayoutRules(rules) {
  return [...rules].flatMap(rule => {
    if (rule.type === 4) {
      const content = openLayoutRules(rule.cssRules);
      return content ? `@media ${rule.conditionText} {\n${content}\n}` : [];
    }
    const selector = rule.selectorText ?? '';
    if (!selector.startsWith(':where(') || !selector.endsWith(')') ||
        !selector.includes(running) ||
        /\[data-(?:collapse|state|motion|wf--|mwp-backdrop|align)/.test(selector)) return [];
    return `${selector.replaceAll(running, '&')} {${rule.style.cssText}}`;
  }).join('\n');
}

const openDefaults = `
  & { position: relative; isolation: isolate; --mwp-nav-panel-width: min(24rem, 100vw); }
  :where(& :is([data-mwp-inner], .sb-nav-inner)) { position: relative; z-index: 2; }
  :where(& [data-mwp-menu]) { position: relative; z-index: 3; }
  :where(& [data-mwp-panel]) { display: grid; position: absolute; top: 100%; right: 0; width: var(--mwp-nav-panel-width); }
  :where(&[data-align="left"] [data-mwp-panel]) { left: 0; right: auto; }
  :where(&[data-align="center"] [data-mwp-panel]) { left: 50%; right: auto; translate: -50% 0; }
`;

const layoutStyles = openLayoutRules(runtime.cssRules);
function canvasOpenRules(rules) {
  return [...rules].flatMap(rule => {
    if (rule.type === 4) return `@media ${rule.conditionText} {\n${canvasOpenRules(rule.cssRules)}\n}`;
    const selector = rule.selectorText ?? '';
    if (!selector.includes(hidden) || !selector.endsWith(panel)) return [];
    const collapsed = selector.slice(0, -panel.length).replaceAll(hidden, '[data-canvas-open="true" i]');
    return `:where(${collapsed}${explicitLayout}) {\n${openDefaults}${layoutStyles}\n}`;
  }).join('\n');
}

const openCss = canvasOpenRules(canvas.cssRules);
dom.window.close();
await writeFile(resolve(outputRoot, 'webflow/navbar-light-canvas-embed.html'),
  `<style>\n${canvasCss.trim()}\n\n/* Canvas-open layout for explicitly configured instances. */\n${openCss}\n</style>\n`);
