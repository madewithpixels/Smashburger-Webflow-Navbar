const media = {
  xxl: '(min-width:1920px)', xl: '(min-width:1440px)', large: '(min-width:1280px)',
  medium: '(max-width:991px)', small: '(max-width:767px)', tiny: '(max-width:479px)'
};
const iconStrokes = new Set(['mwp-css-nav_line', 'mwp-css-nav_submenu-icon-line-left', 'mwp-css-nav_submenu-icon-line-right']);
const className = name => name.replace(/^mwp-css-nav/, 'sb-nav').replace(/_/g, '-');
const nameOfVariant = name => name.toLowerCase().replace(/ /g, '-');

function declaration(selector, properties, breakpoint) {
  const rule = `${selector}{${Object.entries(properties).map(([name, value]) => `${name}:${value}`).join(';')}}`;
  return breakpoint === 'main' ? rule : `@media ${media[breakpoint]}{${rule}}`;
}

export function libraryBrowserStyles(baseline, candidate, { edition, marker }) {
  let css = 'body{margin:0;font:14px/1.5 Arial,sans-serif;color:#222;background:#fff}*{box-sizing:border-box}';
  for (const row of baseline.baseStyles) {
    const [, name, breakpoint, pseudo] = row.label.split('|');
    const properties = { ...row.result[0].properties };
    if (breakpoint === 'main' && iconStrokes.has(name)) {
      for (const side of ['top', 'right', 'bottom', 'left']) properties[`padding-${side}`] = '0px';
    }
    css += declaration(`.${className(name)}${pseudo === 'noPseudo' ? '' : `:${pseudo}`}`, properties, breakpoint);
  }
  for (const row of candidate.variantStyles.filter(row => row.label.startsWith(`${edition}|`))) {
    const [, variant, name, breakpoint] = row.label.split('|');
    const selector = `[${marker}="${nameOfVariant(variant)}"]${name === 'mwp-css-nav' ? '' : ' '}.${className(name)}`;
    css += declaration(selector, row.result[0].properties, breakpoint);
  }
  return css;
}
