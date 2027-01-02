// Movement: direction, timing, the lines that join in, and visitors who ask for less.
const { test, expect } = require('@playwright/test');
const m = require('../lib/menu');
const { TOGGLE, load, isShown, style } = require('../lib/drive');

const PHONE = [390, 760];
const KINDS = { Webflow: m.webflowPage, code: m.plainPage };
const angle = (page, sel) => page.evaluate((s) => { const t = new DOMMatrix(getComputedStyle(document.querySelector(s)).transform); return Math.round(Math.atan2(t.b, t.a) * 57.2958); }, sel);
// Stops the opening movement part-way and reads it, so a slow computer cannot change the answer.
const midway = (page) => page.evaluate(async () => {
  const p = document.querySelector('[popover]');
  p.showPopover();
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  for (const a of p.getAnimations()) { a.pause(); a.currentTime = 40; }
  const c = getComputedStyle(p), t = new DOMMatrix(c.transform);
  return { x: Math.round(t.e), y: Math.round(t.f), fade: +c.opacity };
});

const own = { dropdown: 'down', full: 'down', left: 'left', right: 'right', overlay: 'fade' };

for (const [kind, build] of Object.entries(KINDS)) {
  for (const layout of m.LAYOUTS) for (const move of ['auto', 'down', 'up', 'left', 'right', 'fade', 'none']) {
    test(`${layout} moves: ${move} (${kind})`, async ({ page }) => {
      await load(page, build(m.options({ layout, move, open: 600 })), PHONE);
      const r = await midway(page);
      const dir = move === 'auto' ? own[layout] : move;
      if (dir === 'down') { expect(r.y).toBeLessThan(0); expect(r.x).toBe(0); }
      if (dir === 'up') { expect(r.y).toBeGreaterThan(0); expect(r.x).toBe(0); }
      if (dir === 'left') { expect(r.x).toBeLessThan(0); expect(r.y).toBe(0); }
      if (dir === 'right') { expect(r.x).toBeGreaterThan(0); expect(r.y).toBe(0); }
      if (dir === 'fade') { expect([r.x, r.y]).toEqual([0, 0]); expect(r.fade).toBeLessThan(1); }
      if (dir === 'none') expect(r).toEqual({ x: 0, y: 0, fade: 1 });
    });
  }

  for (const [lines, want] of [['1', [45]], ['2', [45, -45]], ['3', [45, 0, -45]]]) {
    test(`${lines} line${lines > 1 ? 's' : ''} make a cross (${kind})`, async ({ page }) => {
      await load(page, build(m.options({ lines })), PHONE);
      await page.click(TOGGLE);
      await expect.poll(() => page.evaluate((t) => [...document.querySelectorAll(t + ' .sb-nav-bar')].map((e) => { const x = new DOMMatrix(getComputedStyle(e).transform); return Math.round(Math.atan2(x.b, x.a) * 57.2958); }), TOGGLE)).toEqual(want);
    });
  }

  test(`links arrive one after another, and all arrive (${kind})`, async ({ page }) => {
    await load(page, build(m.options({ stag: 'in', step: 60 })), PHONE);
    await page.click(TOGGLE);
    const delays = await page.evaluate(() => [...document.querySelectorAll('.sb-nav-links>*')].map((e) => parseFloat(getComputedStyle(e).transitionDelay)));
    expect(delays).toEqual([...delays].sort((a, b) => a - b));
    expect(delays[3]).toBeGreaterThan(delays[0]);
    await expect.poll(() => page.evaluate(() => [...document.querySelectorAll('.sb-nav-links>*')].every((e) => getComputedStyle(e).opacity === '1'))).toBe(true);
  });

  test(`the header’s settings can be edited after pasting (${kind})`, async ({ page }) => {
    const made = build(m.options({ stag: 'in' }));
    await load(page, made.replace(/data-open-time="[^"]*"/, 'data-open-time="1234"').replace(/data-arrow-turn="[^"]*"/, 'data-arrow-turn="90"'), PHONE);
    await page.click(TOGGLE);
    expect(await style(page, '[popover]', 'transitionDuration')).toBe('1.234s');
    await page.click('summary');
    await expect.poll(() => angle(page, '.sb-nav-chevron')).toBe(135);
  });

  test(`tells the page, and Webflow’s own interactions, when it opens and closes (${kind})`, async ({ page }) => {
    await load(page, build(m.options({ move: 'custom' })), PHONE);
    await page.evaluate(() => { window.log = []; window.Webflow = { require: (n) => ({ emit: (e) => log.push(n + ':' + e) }) }; for (const n of ['sb-open', 'sb-close']) document.addEventListener(n, () => log.push(n)); });
    await page.click(TOGGLE);
    await expect.poll(() => page.evaluate(() => log)).toEqual(['sb-open', 'ix3:sb-open']);
    await page.keyboard.press('Escape');
    await expect.poll(() => page.evaluate(() => log)).toEqual(['sb-open', 'ix3:sb-open', 'sb-close', 'ix3:sb-close']);
  });

  test(`no movement for visitors who ask for less (${kind})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const layout of m.LAYOUTS) {
      await load(page, build(m.options({ layout, open: 900, close: 900, stag: 'both' })), PHONE);
      await page.click(TOGGLE);
      expect(await page.evaluate(() => document.getAnimations().length), layout).toBe(0);
      expect(await isShown(page), layout).toBe(true);
      await page.keyboard.press('Escape');
      expect(await isShown(page), layout).toBe(false);
    }
  });
}
