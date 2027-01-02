// A published page: do the styles set in Webflow's Style panel survive everything else on the page?
// This is the check that would have caught the hover underline of 2 January 2027, when the page's own
// demo script added link styles after Webflow's. It only reads the page; nothing is changed or sent.
//   npm run test:live
//   LIVE_URL=https://another-site.webflow.io npm run test:live
const { test, expect } = require('@playwright/test');

const URL = process.env.LIVE_URL || 'https://smashburger-navbar.webflow.io/';
const MARK = { color: 'rgb(1, 2, 3)', 'background-color': 'rgb(4, 5, 6)', 'text-decoration-line': 'line-through', 'padding-left': '13px', 'letter-spacing': '3px' };
const TOGGLE = '[data-sb-menu] [popovertargetaction=toggle]';
const LINKS = '[data-sb-menu] [popover] :is(.sb-nav-link,.sb-nav-link-large)';

// Adds the style where Webflow would publish it: at the end of Webflow's own stylesheet.
const designer = (page, selector) => page.evaluate(([sel, css]) => {
  const sheet = [...document.styleSheets].find((s) => /webflow[^/]*\.css/.test(s.href || '') || s.ownerNode.id === 'webflow');
  if (!sheet) throw new Error('No Webflow stylesheet on this page');
  sheet.insertRule(`${sel}{${css}}`, sheet.cssRules.length);
}, [selector, Object.entries(MARK).map(([k, v]) => `${k}:${v}`).join(';')]);
const seen = (el) => el.evaluate((e, ps) => { const c = getComputedStyle(e); return Object.fromEntries(ps.map((p) => [p, c.getPropertyValue(p)])); }, Object.keys(MARK));

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(URL, { waitUntil: 'load' });
  await expect(page.locator('[data-sb-menu]').first()).toBeVisible();
});

async function open(page) {
  const button = page.locator(TOGGLE).first();
  if (await button.isVisible()) { await button.click(); await page.waitForTimeout(900); }
}
// The SmashBurger home page has a layout picker that swaps its own menu. Other sites have one layout, so they get one pass.
for (const state of ['hover', 'focus', 'current']) for (const layout of ['dropdown', 'full', 'left', 'right', 'overlay']) {
  test(`${layout}: your ${state} style on the menu links reaches the page`, async ({ page }) => {
    const choice = page.locator(`.wb-layout[data-value=${layout}]`);
    const picker = await choice.count();
    test.skip(!picker && layout !== 'dropdown', 'this page has one layout, already checked');
    // Known gap: the home page's head code still sets the size and spacing of the large Overlay links. Remove this line once that changes.
    test.fail(!!picker && layout === 'overlay');
    for (const cls of ['sb-nav-link', 'sb-nav-link-large']) await designer(page, `.${cls}${state === 'current' ? '.w--current' : ':' + state}`);
    if (picker) await choice.evaluate((e) => e.click());
    await page.evaluate(() => window.scrollTo(0, 0));
    await open(page);
    const el = page.locator(LINKS).nth(1);
    if (state === 'hover') await el.hover();
    if (state === 'focus') await el.focus();
    if (state === 'current') await el.evaluate((e) => e.classList.add('w--current'));
    await page.waitForTimeout(350); // any transition set on the links
    expect(await seen(el)).toEqual(MARK);
  });
}

test('the menu opens and closes, with no script errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.reload({ waitUntil: 'load' });
  const button = page.locator(TOGGLE).first();
  if (!(await button.isVisible())) await page.setViewportSize({ width: 390, height: 800 });
  const on = () => page.locator('[data-sb-menu] [popover]').first().evaluate((p) => p.matches(':popover-open'));
  await button.click();
  await expect.poll(on).toBe(true);
  await page.keyboard.press('Escape');
  await expect.poll(on).toBe(false);
  expect(errors).toEqual([]);
});

for (const width of [320, 390, 768, 1024, 1440]) test(`no sideways scroll at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 850 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
});
