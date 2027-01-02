// Works the menu the way a visitor does, and reads what they would see.
const TOGGLE = '[popovertargetaction=toggle]';
const CLOSE = '[popovertargetaction=hide]';

/** Loads a page and collects its script errors. */
async function load(page, html, size) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  if (size) await page.setViewportSize({ width: size[0], height: size[1] });
  await page.setContent(html, { waitUntil: 'load' });
  return errors;
}

const isOpen = (page) => page.evaluate(() => {
  const p = document.querySelector('[data-sb-menu] [popover]');
  return 'popover' in HTMLElement.prototype ? p.matches(':popover-open') : p.hasAttribute('data-sb-open');
});

/** True while any part of the panel can be seen. */
const isShown = (page) => page.evaluate(() => {
  const p = document.querySelector('[data-sb-menu] [popover]');
  const c = getComputedStyle(p);
  const r = p.getBoundingClientRect();
  return c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > 0 && r.width > 0 && r.height > 0;
});

const box = (page, sel) => page.evaluate((s) => {
  const r = document.querySelector(s).getBoundingClientRect();
  return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
}, sel);

const style = (page, sel, prop) => page.evaluate(([s, p]) => getComputedStyle(document.querySelector(s))[p], [sel, prop]);

module.exports = { TOGGLE, CLOSE, load, isOpen, isShown, box, style };
