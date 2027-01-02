// The menu as a visitor meets it: every layout, as pasted into Webflow and as plain code.
const { test, expect } = require('@playwright/test');
const m = require('../lib/menu');
const { TOGGLE, CLOSE, load, isOpen, isShown, box, style } = require('../lib/drive');

const PHONE = [390, 760];
const WIDE = [1200, 700];
const opened = async (page) => { await expect.poll(() => isOpen(page)).toBe(true); await expect.poll(() => style(page, '[popover]', 'opacity')).toBe('1'); };
const closed = async (page) => { await expect.poll(() => isOpen(page)).toBe(false); await expect.poll(() => isShown(page)).toBe(false); };
const byKey = async (page) => { await page.focus(TOGGLE); await page.keyboard.press('Enter'); await opened(page); };

const KINDS = { Webflow: m.webflowPage, code: m.plainPage };
for (const [kind, build] of Object.entries(KINDS)) for (const layout of m.LAYOUTS) {
  test.describe(`${layout} (${kind})`, () => {
    let errors;
    test.beforeEach(async ({ page }) => { errors = await load(page, build(m.options({ layout })), PHONE); });
    test.afterEach(() => expect(errors).toEqual([]));

    test('starts closed, and its links cannot be reached', async ({ page }) => {
      expect(await isShown(page)).toBe(false);
      for (let i = 0; i < 6; i++) {
        await page.keyboard.press('Tab');
        expect(await page.evaluate(() => !!document.activeElement.closest('[popover]'))).toBe(false);
      }
    });

    test('opens in the right place, with no sideways scroll', async ({ page }) => {
      await page.click(TOGGLE);
      await opened(page);
      await page.waitForTimeout(350);
      const p = await box(page, '[popover]');
      const h = await box(page, 'header');
      const [W, H] = [await page.evaluate(() => document.documentElement.clientWidth), PHONE[1]];
      const near = (a, b) => expect(Math.abs(a - b), `${a} should be near ${b}`).toBeLessThanOrEqual(3);
      if (layout === 'dropdown') { expect(p.top).toBeGreaterThanOrEqual(h.bottom - 2); expect(p.top).toBeLessThan(h.bottom + 24); expect(p.right).toBeLessThanOrEqual(W); expect(p.width).toBeGreaterThan(280); }
      if (layout === 'full') { near(p.top, h.bottom); near(p.left, 0); near(p.width, W); }
      if (layout === 'left') { near(p.left, 0); near(p.top, 0); near(p.height, H); expect(p.width).toBeLessThan(W); }
      if (layout === 'right') { near(p.right, W); near(p.top, 0); near(p.height, H); expect(p.width).toBeLessThan(W); }
      if (layout === 'overlay') { near(p.left, 0); near(p.width, W); near(p.height, H); }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    });

    test('Escape closes it and puts focus back on the button', async ({ page }) => {
      await byKey(page);
      await page.keyboard.press('Escape');
      await closed(page);
      expect(await page.evaluate(() => document.activeElement.getAttribute('popovertargetaction'))).toBe('toggle');
    });

    test('the cross closes it', async ({ page }) => {
      await byKey(page);
      await page.click(['left', 'right', 'overlay'].includes(layout) ? CLOSE : TOGGLE);
      await closed(page);
    });

    test('choosing a link closes it', async ({ page }) => {
      await byKey(page);
      await page.locator('[popover] .sb-nav-link, [popover] .sb-nav-link-large').first().click();
      await closed(page);
    });

    if (layout !== 'overlay') test('a click outside closes it', async ({ page }) => {
      await byKey(page);
      await page.mouse.click(layout === 'left' ? 378 : 8, 745);
      await closed(page);
    });

    test('tabbing past the end closes it', async ({ page, browserName }) => {
      test.skip(browserName === 'webkit', 'Safari’s Tab key skips links unless the visitor changes a setting');
      await byKey(page);
      for (let i = 0; i < 20 && (await isOpen(page)); i++) await page.keyboard.press('Tab');
      await closed(page);
    });

    test('a submenu opens inside it without closing the menu', async ({ page }) => {
      await byKey(page);
      await page.click('summary');
      await expect(page.locator('.sb-nav-sub-link').first()).toBeVisible();
      expect(await isOpen(page)).toBe(true);
    });

    test('wider screens show the links in the bar, and widening closes an open menu', async ({ page }) => {
      await byKey(page);
      await page.setViewportSize({ width: WIDE[0], height: WIDE[1] });
      await expect.poll(() => isOpen(page)).toBe(false);
      await expect(page.locator(TOGGLE)).toBeHidden();
      const p = await box(page, '[popover]');
      const h = await box(page, 'header');
      expect(p.bottom).toBeLessThanOrEqual(h.bottom + 1);
      await page.click('summary');
      await expect(page.locator('.sb-nav-sub-link').first()).toBeVisible();
      await page.click('#outside');
      await expect(page.locator('.sb-nav-sub-link').first()).toBeHidden();
      await page.focus('summary');
      await page.keyboard.press('Enter');
      await page.keyboard.press('Escape');
      await expect(page.locator('.sb-nav-sub-link').first()).toBeHidden();
      expect(await page.evaluate(() => document.activeElement.tagName)).toBe('SUMMARY');
    });
  });
}

for (const [bp, edge] of Object.entries({ medium: 991, small: 767, tiny: 479 })) for (const [kind, build] of Object.entries(KINDS)) {
  test(`changes over exactly at ${edge}px (${kind})`, async ({ page }) => {
    await load(page, build(m.options({ bp })), [edge, 700]);
    await expect(page.locator(TOGGLE)).toBeVisible();
    await page.setViewportSize({ width: edge + 1, height: 700 });
    await expect(page.locator(TOGGLE)).toBeHidden();
  });
  // The menu's own code must change over at the same width as the Webflow classes.
  if (kind === 'Webflow') test(`the custom code agrees with Webflow's ${edge}px`, () => {
    expect(m.extra(m.options({ bp }))).toContain(`(max-width:${edge}px)`);
  });
}

for (const [bp, from] of Object.entries({ large: 1280, xl: 1440, xxl: 1920 })) {
  test(`shows the full menu from ${from}px`, async ({ page }) => {
    await load(page, m.webflowPage(m.options({ bp })), [from, 700]);
    await expect(page.locator(TOGGLE)).toBeHidden();
    await page.setViewportSize({ width: from - 1, height: 700 });
    await expect(page.locator(TOGGLE)).toBeVisible();
  });
}

test('your own breakpoint, in rem', async ({ page }) => {
  await load(page, m.plainPage(m.options(), '45rem'), [720, 700]);
  await expect(page.locator(TOGGLE)).toBeVisible();
  await page.setViewportSize({ width: 721, height: 700 });
  await expect(page.locator(TOGGLE)).toBeHidden();
});

for (const [layout, lock, want] of [['dropdown', 'auto', false], ['dropdown', 'on', true], ['left', 'auto', true], ['left', 'off', false], ['overlay', 'auto', true]]) for (const [kind, build] of Object.entries(KINDS)) {
  test(`page scrolling: ${layout}, lock ${lock}, ${want ? 'held' : 'free'} (${kind})`, async ({ page }) => {
    await load(page, build(m.options({ layout, lock })), PHONE);
    await byKey(page);
    expect((await style(page, 'html', 'overflowY')) === 'hidden').toBe(want);
    await page.keyboard.press('Escape');
    await closed(page);
    expect(await style(page, 'html', 'overflowY')).not.toBe('hidden');
  });
}

for (const [kind, build] of Object.entries(KINDS)) test(`the page dims behind the menu, and clears after (${kind})`, async ({ page }) => {
  await load(page, build(m.options()), PHONE);
  await byKey(page);
  await expect.poll(() => style(page, '.sb-nav-dim', 'opacity')).toBe('1');
  await page.keyboard.press('Escape');
  await expect.poll(() => style(page, '.sb-nav-dim', 'opacity')).toBe('0');
});

for (const layout of m.LAYOUTS) for (const [kind, build] of Object.entries(KINDS)) test(`${layout} (${kind}): on a phone held sideways, the last item can be reached`, async ({ page }) => {
  await load(page, build(m.options({ layout })), [700, 300]);
  await byKey(page);
  const last = page.locator('.sb-nav-social-link').last();
  await last.scrollIntoViewIfNeeded();
  await expect.poll(async () => { const r = await last.boundingBox(); return Math.round(r.y + r.height); }).toBeLessThanOrEqual(300);
});

test('two menus on one page do not get in each other’s way', async ({ page }) => {
  const a = m.webflowPage(m.options({ layout: 'dropdown' }));
  const b = m.webflowPage(m.options({ layout: 'left' }));
  await load(page, a.replace('<main', b.slice(b.indexOf('<header'), b.indexOf('<main')) + '<main').replace('</style>', '</style>' + b.match(/<style id="webflow">[\s\S]*?<\/style>/)[0]), PHONE);
  const open = (i) => page.evaluate((n) => { const p = document.querySelectorAll('[popover]')[n]; return 'popover' in HTMLElement.prototype ? p.matches(':popover-open') : p.hasAttribute('data-sb-open'); }, i);
  await page.locator(TOGGLE).nth(1).click();
  await expect.poll(() => open(1)).toBe(true);
  expect(await open(0)).toBe(false);
  await page.keyboard.press('Escape');
  await expect.poll(() => open(1)).toBe(false);
  await page.locator(TOGGLE).nth(0).click();
  await expect.poll(() => open(0)).toBe(true);
  expect(await open(1)).toBe(false);
});
