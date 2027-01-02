# Brief for Codex: test SmashBurger

From Michael, written by Claude, 2 January 2027.

## Your job

Try to prove the SmashBurger menu is broken. Claude wrote the menu and these tests, so look hardest at what Claude may have missed. **Report faults. Do not fix them**, and do not edit `menu.js`, `page.js`, the specs or the live page.

Read `README.md` in this folder first, then AGENTS.md at the top of the repo.

## Limits

- Paste only into **Griddle Native Test**. It is on the list of disposable test sites in D-024, so it needs no backup first. Keep the changes to a new page named `SmashBurger tests`.
- Do not publish, edit or restore `smashburger-navbar`, madewithpixels, Voice Focus or any client site. Reading them is fine.
- Publishing it needs Michael's yes, each time. Do the unpublished checks first, then ask once.
- No commits, pushes or releases.
- `npm install` and the browser downloads in this `e2e` folder are allowed for this job. Install nothing else.

## Already found

Claude's first run found these, fixed them in the repo copy and added tests. If you see one on the public page, the page is out of date rather than the fix being wrong.

1. Code copies (HTML, Astro, Stacki) lost most of the menu's working rules: the cross, the dimmed background, links in turn, the closing movement.
2. Dropdown and Full width could not be scrolled to their last items on a short screen.
3. Hover styles on the button and later links arrived up to 0.2 seconds late.
4. On the SmashBurger home page, the demo script overrode the link states set in Designer. Fixed and published on 2 January.

## Part 1: run the automatic tests

1. Set up and run `npm test`, then `npm run test:live`. Commands are in `README.md`.
2. Claude could only run Chrome's engine. **Firefox and the Safari engine have never been run**, so expect some failures there. For each one, repeat it by hand in the real browser and say which it is: a fault in the menu, a fault in the test, or a difference that visitors would not notice.
3. Run `npm test` twice. Report any test that passes once and fails once.

## Part 2: paste into Webflow

The tests use a model of Webflow's output. This part checks the real thing. Use the builder at https://smashburger-navbar.webflow.io, once Michael confirms the current version is published. The version to test has the fixes listed under "Already found" below; check that first, by copying the HTML version and looking for `html:root` in it. Work through all five layouts.

For each layout:

- [ ] Copy it, select Body in the Navigator, paste. It arrives as one header with its links, button and two code embeds.
- [ ] No class has a number on the end, such as `sb-nav-link 2`.
- [ ] Nothing appears under Custom properties in the Style panel for any `sb-nav` class.
- [ ] Change these in the Style panel and publish: header background, link colour, link Hover, link Pressed, link Focused, and the button's colour. Each shows on the published page.
- [ ] Point a link at the current page. The green Current tag appears, and its underline can be changed or removed under Decor.
- [ ] Set `data-canvas` to `open` on the header. The panel shows on the canvas. Set it back to `closed`.
- [ ] Change `data-open-time` and `data-stagger-delay` on the header. Both show when published.

Then, across layouts:

- [ ] Paste all five into the same site. Still no numbered classes.
- [ ] Delete one, clean up unused classes, paste it again. Still none.
- [ ] Turn the menu into a component, use it on two pages, and check both.
- [ ] Copy one for each of Tablet, Landscape, Portrait and 1440. The menu changes over at the right width.

## Part 3: try to break it

Spend at least as long here as on part 1. Ideas, not limits:

- Twelve links, very long link names, one link, no links, a logo image in place of the name.
- German and Arabic text. Right-to-left pages.
- 200% and 400% zoom. Large default text size.
- A page with its own sticky header, a cookie banner, a modal or a video in front.
- A header part-way down the page, or inside a section with `overflow: hidden`, a transform or a filter.
- Site styles for plain `a`, `button`, `nav` and `ul` that fight the menu.
- Clicking the button quickly many times. Opening while it is still closing. Rotating the phone while it is open.
- Going back to the page with the browser's Back button while the menu was open.
- Two menus on one page, including two of the same layout.
- VoiceOver: is the button's name and open state read out? Does focus go somewhere sensible on open and close?
- The HTML, Astro and Stacki copies in a real project.

## How to report

Add a dated entry to `STATUS.md` in the repo's usual format, and put the detail in `e2e/FINDINGS.md`. For each fault:

- **What happens**, in one plain sentence
- **Steps** to repeat it, from a fresh paste or page
- **Expected** and **actual**
- **Where**: layout, Webflow or code copy, browser and version, screen size
- **How bad**: stops people using the menu, looks wrong, or minor
- A screenshot

Also list what you could not check. Say "not checked" rather than leaving it out. Put a fault in once, even if it fails many tests. Do not mark anything accepted; that is Michael's call.
