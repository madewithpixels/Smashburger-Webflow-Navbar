// The workbench page: the controls, the preview beside them, and what each copy button hands over.
const path = require('path');
const { pathToFileURL } = require('url');
const { test, expect } = require('@playwright/test');
const { DIR, LAYOUTS } = require('../lib/menu');

const URL = pathToFileURL(path.join(DIR, 'index.html')).href;
let errors;
test.beforeEach(async ({ page }) => {
  errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  // Keep a note of everything the page puts on the clipboard, without touching the real one.
  await page.addInitScript(() => {
    window.copied = {};
    const set = DataTransfer.prototype.setData;
    DataTransfer.prototype.setData = function (type, value) { window.copied[type] = value; return set.call(this, type, value); };
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(URL);
});
test.afterEach(() => expect(errors).toEqual([]));

const preview = (page) => page.frameLocator('#wb-view iframe');
const pick = (page, set, value) => page.evaluate(([s, v]) => document.querySelector(`[data-set=${s}]${v ? `[data-value='${v}']` : ''}`).click(), [set, value]);
const copy = async (page) => {
  await page.evaluate(() => { window.copied = {}; });
  await page.click('#wb-copy');
  await expect.poll(() => page.evaluate(() => !!window.copied['application/json'])).toBe(true);
  return JSON.parse(await page.evaluate(() => window.copied['application/json']));
};

for (const layout of LAYOUTS) test(`${layout}: the preview and the Webflow copy are the same menu`, async ({ page }) => {
  await pick(page, 'layout', layout);
  await expect(preview(page).locator('[data-sb-menu]')).toHaveAttribute('data-sb-menu', layout);
  const data = await copy(page);
  expect(data.type).toBe('@webflow/XscpData');
  const inCopy = [...new Set(data.payload.styles.map((s) => s.name))].sort();
  const inPreview = await preview(page).locator('[data-sb-menu]').evaluate((h) => [...new Set([h, ...h.querySelectorAll('[class]')].flatMap((e) => [...e.classList]))].sort());
  expect(inCopy).toEqual(inPreview);
});

for (const [size, key] of Object.entries({ desktop: null, tablet: 'medium', landscape: 'small', portrait: 'tiny' })) test(`size "${size}" copies the right Webflow breakpoint`, async ({ page }) => {
  await page.click(`[data-size=${size}]`);
  const data = await copy(page);
  const found = new Set(data.payload.styles.flatMap((s) => Object.keys(s.variants)).map((k) => k.split('_')[0]).filter((k) => k !== 'main'));
  expect([...found]).toEqual(key ? [key] : []);
});

test('larger breakpoints can be added and taken away', async ({ page }) => {
  await page.click('#wb-wide');
  for (const n of [1280, 1440, 1920]) await page.click(`[data-add="${n}"]`);
  await expect(page.locator('[data-size]:not([hidden])')).toHaveCount(7);
  await page.keyboard.press('Escape');
  await page.click('[data-size=b1280]');
  expect(JSON.stringify(await copy(page))).toContain('"xl":{"styleLess"');
  await page.click('#wb-wide');
  for (const n of [1280, 1440, 1920]) await page.click(`[data-add="${n}"]`);
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-size=desktop]')).toHaveAttribute('aria-checked', 'true');
});

for (const format of ['html', 'astro', 'stacki']) test(`copies code for ${format}, at your own breakpoint`, async ({ page }) => {
  await page.click(`[data-open=${format}]`);
  await page.click('[data-unit=em]');
  await expect(page.locator('#wb-size')).toHaveValue('61.9375');
  await page.fill('#wb-size', '50');
  await page.click('#wb-code-copy');
  await expect.poll(() => page.evaluate(() => window.copied['text/plain'] || '')).toContain('(max-width:50em)');
  const text = await page.evaluate(() => window.copied['text/plain']);
  expect(text.startsWith(format === 'html' ? '<!--' : '---')).toBe(true);
  expect(text).not.toContain('991px');
});

test('words and links you type reach the preview and the copy', async ({ page }) => {
  const type = (k, v) => page.evaluate(([f, x]) => { const e = document.querySelector(`input[data-field=${f}]`); e.value = x; e.dispatchEvent(new Event('input')); }, [k, v]);
  await type('brandName', 'Bob & <b>Co</b>');
  await type('ctaText', 'Book');
  await type('ctaLink', '/book');
  await expect(preview(page).locator('.sb-nav-brand')).toHaveText('Bob & <b>Co</b>');
  await expect(preview(page).locator('.sb-nav-action')).toHaveAttribute('href', '/book');
  const data = JSON.stringify(await copy(page));
  expect(data).toContain('Book');
  expect(data).toContain('/book');
});

test('switching parts off, the empty warning, and Reset', async ({ page }) => {
  for (const [set, cls] of [['brand', '.sb-nav-brand'], ['nav', '.sb-nav-links'], ['cta', '.sb-nav-action'], ['social', '.sb-nav-social']]) {
    await pick(page, set);
    await expect(preview(page).locator(cls)).toHaveCount(0);
  }
  await expect(page.locator('#wb-empty')).not.toBeEmpty();
  await page.click('#wb-reset');
  await expect(page.locator('#wb-empty')).toBeEmpty();
  await expect(preview(page).locator('.sb-nav-brand')).toHaveText('Your brand');
});

test('warns when the text is hard to read', async ({ page }) => {
  await page.evaluate(() => { const e = document.querySelector('input[type=color][data-set=text]'); e.value = '#eeeeee'; e.dispatchEvent(new Event('input')); });
  await expect(page.locator('#wb-note')).toContainText('hard to read');
});

test('arrow keys move along a row of choices', async ({ page }) => {
  await page.focus('[data-size=tablet]');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-size=landscape]')).toHaveAttribute('aria-checked', 'true');
});

for (const width of [320, 390, 768, 1024, 1440]) test(`no sideways scroll at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 850 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
});

test('the built page matches menu.js', () => {
  // Catches a menu.js that was edited without rebuilding index.html and page.js.
  const fs = require('fs');
  const source = fs.readFileSync(path.join(DIR, 'menu.js'), 'utf8').trim();
  expect(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8').includes(source), 'index.html is out of date: run build.py').toBe(true);
  // page.js leaves out the social icons, which the Webflow page supplies.
  const rest = source.slice(source.indexOf('const socialIcon'));
  expect(fs.readFileSync(path.join(DIR, 'page.js'), 'utf8').includes(rest), 'page.js is out of date: run build.py').toBe(true);
});
