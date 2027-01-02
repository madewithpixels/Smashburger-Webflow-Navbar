// The promise: whatever you set on a class in Webflow's Style panel is what visitors get.
// Each test makes the edit where Webflow would write it (its own stylesheet, before the menu's embed)
// and reads the result on the page. A rule in the custom code that beats it fails here.
const { test, expect } = require('@playwright/test');
const m = require('../lib/menu');
const { TOGGLE, load } = require('../lib/drive');

// Settings that show up clearly and that nothing else on the page uses.
const EDIT = {
  color: 'rgb(1, 2, 3)', 'background-color': 'rgb(4, 5, 6)', 'font-size': '23px', 'font-weight': '300', 'letter-spacing': '3px',
  'text-decoration-line': 'line-through', 'text-decoration-thickness': '7px', 'text-underline-offset': '9px',
  'padding-left': '13px', 'padding-right': '11px', 'margin-top': '5px', 'border-bottom-width': '4px', 'border-bottom-style': 'dotted', 'border-bottom-color': 'rgb(7, 8, 9)',
  'border-top-left-radius': '17px',
};
const edit = (html, selector, set = EDIT) => html.replace('</style>\n<header', `\n${selector}{${Object.entries(set).map(([k, v]) => `${k}:${v}`).join(';')}}</style>\n<header`);
const read = (page, sel, props) => page.evaluate(([s, ps]) => { const c = getComputedStyle(document.querySelector(s)); return Object.fromEntries(ps.map((p) => [p, c.getPropertyValue(p)])); }, [sel, props]);

for (const layout of m.LAYOUTS) {
  const o = m.options({ layout });
  const classes = m.payload(o).payload.styles.map((s) => s.name);

  for (const name of classes) {
    test(`${layout}: your settings on .${name} win`, async ({ page }) => {
      const html = edit(m.webflowPage(o), '.' + name);
      expect(html, 'the edit must be in the page').toContain('line-through');
      await load(page, html, [1200, 800]);
      expect(await read(page, '.' + name, Object.keys(EDIT))).toEqual(EDIT);
      // The same edit made at the breakpoint where the menu collapses, with the menu open.
      const at = edit(m.webflowPage(o), `@media(max-width:991px){.${name}`).replace('rgb(7, 8, 9);border-top-left-radius:17px}', 'rgb(7, 8, 9);border-top-left-radius:17px}}');
      await load(page, at, [390, 800]);
      await page.click(TOGGLE);
      expect(await read(page, '.' + name, Object.keys(EDIT))).toEqual(EDIT);
    });
  }

  const links = [m.className('sb-nav-link', o), 'sb-nav-sub-link', 'sb-nav-action', 'sb-nav-social-link'];
  for (const name of links) for (const state of ['hover', 'active', 'focus', 'focus-visible']) {
    test(`${layout}: your ${state} style on .${name} wins`, async ({ page }) => {
      const set = { ...EDIT, 'outline-style': 'dashed', 'outline-width': '6px' };
      await load(page, edit(m.webflowPage(o), `.${name}:${state}`, set), [390, 1000]);
      await page.click(TOGGLE);
      await page.waitForTimeout(350);
      if (name === 'sb-nav-sub-link') await page.click('summary');
      const el = page.locator('.' + name).last(); // the last one shows up any leftover delay
      await el.scrollIntoViewIfNeeded();
      if (state === 'hover') await el.hover();
      if (state === 'active') { await el.hover(); await page.mouse.down(); }
      // Focus from the keyboard, so the browser treats it as keyboard focus.
      if (state.startsWith('focus')) { await page.keyboard.press('Shift'); await el.focus(); }
      const now = await el.evaluate((e, ps) => { const c = getComputedStyle(e); return Object.fromEntries(ps.map((p) => [p, c.getPropertyValue(p)])); }, Object.keys(set));
      expect(now).toEqual(set);
    });
  }

  test(`${layout}: your Current style wins, and "none" means no underline`, async ({ page }) => {
    const name = links[0];
    await load(page, edit(m.webflowPage(o, { current: true }), `.${name}.w--current`), [390, 1000]);
    await page.click(TOGGLE);
    expect(await read(page, `.${name}.w--current`, Object.keys(EDIT))).toEqual(EDIT);
    await load(page, edit(m.webflowPage(o, { current: true }), `.${name}.w--current`, { 'text-decoration': 'none' }), [390, 1000]);
    await page.click(TOGGLE);
    expect((await read(page, `.${name}.w--current`, ['text-decoration-line']))['text-decoration-line']).toBe('none');
  });

  test(`${layout}: with no changes, hover, current and keyboard focus are all marked`, async ({ page }) => {
    const name = links[0];
    await load(page, m.webflowPage(o, { current: true }), [390, 1000]);
    await page.click(TOGGLE);
    await page.waitForTimeout(350);
    const line = (sel) => read(page, sel, ['text-decoration-line', 'outline-style']);
    expect((await line(`.${name}.w--current`))['text-decoration-line']).toBe('underline');
    const other = page.locator(`.${name}:not(.w--current)`).first();
    expect((await line(`.${name}:not(.w--current)`))['text-decoration-line']).toBe('none');
    await other.hover();
    expect((await line(`.${name}:not(.w--current)`))['text-decoration-line']).toBe('underline');
    await page.keyboard.press('Shift');
    await other.focus();
    expect((await line(`.${name}:not(.w--current)`))['outline-style']).toBe('solid');
  });
}

test('hover styles arrive at once when links come in one after another', async ({ page }) => {
  for (const stag of ['in', 'both']) {
    await load(page, edit(m.webflowPage(m.options({ stag })), '.sb-nav-link:hover'), [390, 1000]);
    await page.click(TOGGLE);
    await page.waitForTimeout(900);
    const el = page.locator('.sb-nav-link').last();
    await el.hover();
    expect(await el.evaluate((e) => getComputedStyle(e).color), stag).toBe('rgb(1, 2, 3)');
  }
});

for (const stag of ['off', 'in']) {
  test(`a transition you add to the links is kept (one after another: ${stag})`, async ({ page }) => {
    // Known gap: "one after another" needs the transition itself, so it replaces yours. Remove this line once that changes.
    test.fail(stag === 'in');
    await load(page, edit(m.webflowPage(m.options({ stag })), '.sb-nav-link', { 'transition-property': 'background-color', 'transition-duration': '200ms' }), [390, 1000]);
    await page.click(TOGGLE);
    expect((await read(page, '.sb-nav-link', ['transition-property']))['transition-property']).toBe('background-color');
  });
}
