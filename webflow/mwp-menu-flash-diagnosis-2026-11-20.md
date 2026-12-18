# MWP menu flash diagnosis — 20 November 2026

Michael asked for diagnosis of one opening flash and two rapid closing flashes on
the new MWP site, reported in Chrome, Safari and Firefox. He explicitly waived
Webflow backups for this investigation. Codex made no Webflow changes or publish.

## Finding

The MWP site's extra scrollbar compensation causes a reproducible width change and
two unnecessary ScrollTrigger refreshes over an open/close cycle. Removing that
compensation temporarily in a dedicated Chrome tab removes both refreshes;
restoring it restores both. This isolates a site integration fault without changing
the SmashBurger runtime. The delayed redraw after closing is a strong explanation
for the reported second flash. Individual painted flash frames were not recorded,
so this does not establish that every reported flash has the same cause.

## Current published sources

- Site: <https://madewithpixels-dev.webflow.io/>, Webflow site
  `683cced100c63d0f60a847a3`, Home `683cced100c63d0f60a847af`.
- Webflow Data MCP lists last publication as `2026-11-20T09:57:25.619Z`.
  Instruction discovery returned no site instructions. Style/custom-code MCP reads
  could not be completed because the exposed tool schemas rejected the requests;
  the diagnosis uses the actual published DOM, custom code, CSS and runtime.
- The page loads pinned SmashBurger v0.2.9 CSS and JS successfully. Root:
  `header.mwp-css-nav[data-mwp-navbar]`, `data-collapse="always"`,
  `data-layout="overlay"`, `data-motion="dropdown"`, `data-presets="false"`.
- Published site-head CSS contains the R-081 workaround below, under
  `(hover: hover) and (pointer: fine)`:

```css
html.lenis.lenis-stopped { padding-right: 8px; }
html.lenis.lenis-stopped .header { max-width: calc(100% - 8px); }
```

The same custom code sets `html { scrollbar-gutter: stable; }`. Lenis uses
`autoToggle: true`. SB sets root overflow to hidden and restores it when its
closing timer finishes. The extra site rule reacts to Lenis's stopped class.

## Controlled Chrome comparison

Dedicated new Chrome tab; original user tabs retained. The diagnostic function
clicked the native menu summary, sampled each animation frame for one second,
clicked it again, then sampled for another second. It recorded menu state, page
width, panel opacity and page-blur opacity, and listened for ScrollTrigger's
`refresh` event. Times below are milliseconds from the opening click.

| Run | Opening width | Closing width restoration | Refresh events |
| --- | --- | --- | --- |
| Baseline | 2044 → 2036 at 16ms | 2044 at 1248ms | 309ms, 1536ms |
| Temporary compensation removal | 2044 throughout | 2044 throughout | none |
| Original restored | 2044 → 2036 at 16ms | 2044 at 1244ms | 308ms, 1536ms |
| Original, caller trace | 2044 → 2036 at 17ms | 2044 at 1247ms | 308ms, 1538ms |

The temporary style was only:

```css
html.lenis.lenis-stopped { padding-right: 0 !important; }
html.lenis.lenis-stopped .header { max-width: 100% !important; }
```

This was an isolation probe, **not a proposed permanent !important override**.
The original rule was restored before the second baseline. The test tab was then
closed, removing all probes and listeners. No Webflow state was changed.

Caller tracing reached GSAP 3.15.0 ScrollTrigger `Tween._refreshAll`, called by its
delayed tween. The exact upstream refresh scheduler was not instrumented. The
controlled removal/restoration establishes that the extra width adjustment
triggers the measured refreshes in this Chrome session.

At a separately fixed 1440 × 900 viewport in the in-app browser, the same width
change measured 1440 → 1432 → 1440, with scrollY staying at zero. The menu completed
one normal opening/open/closing/closed cycle; the old spontaneous-close bug was
not reproduced.

## Other visual handovers

The Home custom code creates `.mwp-nav-blur`, with `backdrop-filter: blur(4px)
brightness(0.5)`, z-index 997 and a 300ms opacity transition. A MutationObserver
follows the native details `open` attribute. SB uses 280ms opening and 220ms
closing, and releases scroll lock after closing. Thus the page width is restored
while the blur is almost gone, then the measured refresh happens roughly 300ms
later, with the page exposed.

Published computed styles also showed the overlay snapping from its offscreen
`translateY(100%)` closed position to `transform:none` before fading in. Closing
did animate the downward translation. This is a separate asymmetry in the
published SB behaviour; no test here establishes it as the cause of the reported
flashes. The opening/closing opacity samples were monotonic.

Home link navigation additionally holds the blur for a 450ms settling period and
forces scroll-animation redraws. This investigation's controlled comparison used
the menu button to close, so link-specific behaviour still needs checking.

## Fix direction and limits

Fix the MWP site integration first: replace the hard-coded 8px compensation with
one coherent scrollbar/scroll-lock policy that keeps content and header widths
constant. Recheck both overlay and space-consuming scrollbars before choosing
the final rule; the temporary zero-padding probe is not a general scrollbar fix.
Preserve scroll lock and the site's intended blur and link landing behaviour.

Then verify button, Escape and link closure at the top and mid-page, desktop and
phone widths, and Chrome/Safari/Firefox. Safari and Firefox are Michael's reported
reproductions, not browsers tested by Codex in this session. No physical-phone or
frame-recorded paint verification was made. No fix, release or acceptance is
claimed.

Related: MWP R-077 and R-081; SmashBurger R-066/R-067. Sources: published runtime
inspection and controlled Chrome traces above; local `dist/navbar-light.js` and
`dist/navbar-light.css` at `2211e09`; MWP ROADMAP R-077 and historical 4 November
menu stress-test entry in MWP STATUS. — Codex
