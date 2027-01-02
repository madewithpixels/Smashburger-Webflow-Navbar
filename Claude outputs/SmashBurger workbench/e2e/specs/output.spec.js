// What the builder copies out. No browser needed.
const { test, expect } = require('@playwright/test');
const m = require('../lib/menu');

const styles = (o) => m.payload(o).payload.styles;
const look = (s) => s.styleLess + JSON.stringify(s.variants);
const numbered = /(-|\s)\d+$/;

test('all five layouts can share one site: no class has two meanings', () => {
  const seen = {};
  for (const layout of m.LAYOUTS) for (const s of styles(m.options({ layout }))) {
    expect(look(s), `${s.name} in ${layout}`).toBe((seen[s.name] ??= look(s)));
  }
});

test('no numbered classes', () => {
  for (const layout of m.LAYOUTS) for (const s of styles(m.options({ layout }))) expect(s.name).not.toMatch(numbered);
});

for (const part of ['cta', 'social', 'sub', 'word']) {
  test(`switching "${part}" off changes no class the other menus use`, () => {
    for (const layout of m.LAYOUTS) {
      const all = Object.fromEntries(styles(m.options({ layout })).map((s) => [s.name, look(s)]));
      const o = m.options({ layout });
      for (const s of styles({ ...o, [part]: !o[part] })) if (all[s.name]) expect(look(s), `${s.name} in ${layout}`).toBe(all[s.name]);
    }
  });
}

test('changing the colours touches only the header and the button', () => {
  for (const layout of m.LAYOUTS) {
    const before = Object.fromEntries(styles(m.options({ layout })).map((s) => [s.name, look(s)]));
    const changed = styles(m.options({ layout, surface: '#14342b', text: '#f4efe1', action: '#ff8a5b' })).filter((s) => look(s) !== before[s.name]).map((s) => s.name);
    expect(changed.sort()).toEqual(['sb-nav', 'sb-nav-action']);
  }
});

test('every class the menu uses is in the copy, and every class in the copy is used', () => {
  for (const layout of m.LAYOUTS) {
    const { nodes, styles: all } = m.payload(m.options({ layout })).payload;
    const used = new Set(nodes.flatMap((n) => n.classes || []));
    expect(all.map((s) => s._id).sort()).toEqual([...used].sort());
  }
});

test('Hover and Current are Webflow styles on the links, not custom code', () => {
  for (const layout of m.LAYOUTS) {
    const o = m.options({ layout });
    const all = Object.fromEntries(styles(o).map((s) => [s.name, s.variants]));
    for (const c of [m.className('sb-nav-link', o), 'sb-nav-sub-link']) {
      expect(Object.keys(all[c]), `${c} in ${layout}`).toEqual(expect.arrayContaining(['main_hover', 'main_current']));
    }
    expect(m.extra(o)).not.toContain('w--current');
    expect(m.extra(o)).not.toContain(':hover');
  }
});

test('no !important on anything a designer might restyle', () => {
  for (const layout of m.LAYOUTS) {
    // The one allowed use switches movement off for visitors who ask for less of it.
    const rest = m.extra(m.options({ layout })).replace(/@media \(prefers-reduced-motion:reduce\)\{[^}]*\}\}?/, '');
    expect(rest).not.toContain('!important');
  }
});

for (const [bp, key] of Object.entries({ medium: 'medium', small: 'small', tiny: 'tiny', large: 'large', xl: 'xl', xxl: 'xxl', main: null })) {
  test(`breakpoint "${bp}" is the only one written`, () => {
    for (const layout of m.LAYOUTS) {
      const found = new Set(styles(m.options({ layout, bp })).flatMap((s) => Object.keys(s.variants)).map((k) => k.split('_')[0]).filter((k) => k !== 'main'));
      expect([...found]).toEqual(key ? [key] : []);
    }
  });
}

test('code versions: no Webflow-only parts, and the visitor’s own breakpoint', () => {
  for (const layout of m.LAYOUTS) for (const astro of [false, true]) {
    const t = m.plain(m.options({ layout }), astro, '50em');
    expect(t).not.toContain('wf-design-mode');
    expect(t).not.toContain('data-canvas');
    expect(t).toContain('(max-width:50em)');
    expect(t).not.toContain('991px');
    expect(t.startsWith(astro ? '---' : '<!--')).toBe(true);
  }
});

test('text typed by a visitor cannot break out of the markup', () => {
  const o = m.options({ brandName: 'Bob & <b>"Co"</b>', ctaText: '<script>alert(1)</script>' });
  const t = m.plain(o, false);
  expect(t).toContain('Bob &amp; &lt;b&gt;');
  expect(t).not.toContain('<script>alert(1)');
});

test('the code versions keep every working rule the Webflow version has', () => {
  const squash = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ');
  const count = (s, re) => (s.match(re) || []).length;
  for (const layout of m.LAYOUTS) {
    const o = m.options({ layout, stag: 'both', lock: 'on' });
    const inWebflow = squash(m.extra(o));
    const inCode = squash(m.plain(o, false));
    for (const need of [/data-sb-open/g, /transition-delay/g, /rotate\(/g, /overflow:hidden/g, /visibility:hidden/g]) {
      expect(count(inCode, need), `${need} in ${layout}`).toBeGreaterThanOrEqual(count(inWebflow, need));
    }
    const style = inCode.match(/<style>([\s\S]*?)<\/style>/)[1];
    expect(count(style, /\{/g), `brackets in ${layout}`).toBe(count(style, /\}/g));
  }
});
