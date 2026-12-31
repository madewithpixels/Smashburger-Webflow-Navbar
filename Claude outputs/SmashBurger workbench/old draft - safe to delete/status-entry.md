## 31 December 2026 — Workbench v2 live: settings land on Webflow's own controls — Claude

**Changed (R-091, R-126, R-178)** Added social link picker (22), separate larger breakpoints, movement and timing, stagger in and out, submenu arrow, 0 to 3 menu button lines, page dim colour, strength and blur, scroll lock, brand, links and button options, and copy as HTML, Astro or Stacki. Moved the settings out of the code embed. Movement, distance, closing time, easing, dim and blur are now in the Style panel. Opening time, stagger, arrow turn and scroll lock are custom attributes on the header, because Webflow has no style control for them. Custom motion sends `sb-open` and `sb-close` to the page and to Webflow interactions.

**Outputs** Published with Michael's approval to https://smashburger-4b8f18.webflow.io/. Source and tests are in `Claude outputs/SmashBurger workbench/` (not committed). `page-head.txt` and `page-footer.txt` are the exact stored page code.

**Checked how** Pasted a dropdown, an overlay and a left drawer into Michael's Stunning Site with changed settings, then looked at the Style and Settings panels in Chrome. Every setting showed on a native control or attribute, and none under Custom properties. Changed dim, blur, distance, closing time and stagger in Webflow and saw the menu follow in Preview. Ran two real Webflow interactions from the Custom events, including a close with Escape. Ran `tests/selftest.html` in Chrome 159, Safari 27 and Firefox 162: 110 of 110 in each. Copied a left drawer from the public page, pasted it twice with a Designer reload between: 292 values exact, no numbered classes.

**Found and fixed** Dropdown and full width panels jumped as they closed in Safari and Firefox. Webflow saves the workbench's buttons as links, so the page script turns them back into buttons.

**Still open** Pasting a second menu with different settings onto the same site still numbers classes. Two menus on one page need different layouts. Not checked on a physical phone, with a screen reader, in older browsers or in the Stacki app.

**Needs Michael** Whether this menu replaces the CDN and Library versions.

**Next useful action** Share the page with two Webflow developers and note where they hesitate.

**Reviewed at commit** 1d87fcc. Webflow backup before the changes: "Before workbench v2 - 31 Dec 2026".

