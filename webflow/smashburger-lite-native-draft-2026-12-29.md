# SmashBurger Lite native draft · 29 December 2026

The first Lite build is saved in **b545 Smashburger Test**. Webflow reports no
publication, custom domains or installed Libraries. This is the source draft for
a later clone trial.

| Designer page | What to try |
|---|---|
| [Home / Plain example](https://b545-smashburger-test.design.webflow.com/?pageId=6af469c0eaa0cfa01b750ad1) | Open Preview, enable custom code and switch to Tablet or narrower. Open Menu and Tab into the links. |
| [Styled example](https://b545-smashburger-test.design.webflow.com/?pageId=6b33db5e575f016faa2d2756) | Try the same menu with the dark teal surface. Edit `lite-styled-shell` in Style to change the example's colours. |
| [Navbar workbench](https://b545-smashburger-test.design.webflow.com/?pageId=6b33db5e07d2d22c94946aca) | Compare the closed and open disclosure references and the labelled backdrop swatch. |
| [Read Me](https://b545-smashburger-test.design.webflow.com/?pageId=6b33db5fde5c7eaa005f692e) | Read how to edit links and styles while preserving the native disclosure, focus and stacking. |

## Saved component and delivery

- Designer and Webflow Data show one local component named **SmashBurger Lite**
  with one Base and two instances. The saved definition is
  `a3e2e7f4-edc6-cd4d-c646-e5dceca42d1c`. Expanded Navigator shows the structural
  `sb-nav` classes and one Code Embed. The Data tree has no `.always*` combos.
- Each example rendered one navigation landmark and three links to `/`,
  `/lite-styled` and `/lite-workbench`. The header uses native `details` and
  `summary` followed by the adjacent panel. Root defaults are tablet collapse
  and dropdown with visual presets and backdrop off.
- The Code Embed inside Base matches all 1,361 characters of
  `webflow/navbar-light-cdn-loader.html` from tag `v0.3.0` (`6641700`). Both
  instances load one matching stylesheet and script with integrity metadata and
  `crossorigin="anonymous"`. The exact files are `dist/navbar-light.min.css`
  and `dist/navbar-light.js`.
- The styled page uses the native `lite-styled-shell` colour settings. Its
  [page-head CSS](fixtures/lite-styled-head.html) passes the wrapper background
  and text colour into the shared header and dropdown. The plain example has no
  corresponding override. Both pages use the same Base, link tree and loader.

## Chrome Designer and Preview results

| Check | Result |
|---|---|
| Desktop, 1,988 px | Both examples used the expanded menu. The Menu trigger was hidden, all three links were available and neither page overflowed horizontally. Plain used a white panel and Styled used teal with white text. |
| Tablet, 820 px | Both examples expanded on keyboard activation. Tab reached a link. Escape hid the panel, restored focus to Menu and reset the ARIA and inert states. A keyboard focus outline was visible. |
| Mobile landscape, 667 px, and portrait, 393 px | Both examples repeated the enhanced keyboard checks with no horizontal overflow. The styled panel retained its teal surface. |
| Stylesheet-only trial, 667 and 393 px | Both examples loaded exactly one released stylesheet. The Lite script was absent and the runtime never marked the menu ready. Space opened the native disclosure, Tab reached a link and Enter on Menu closed it. The panel hid again and neither example overflowed. This trial isolated Lite's stylesheet and did not disable Webflow's own Preview scripts. |
| Loader rollback | Restored the original Embed byte-for-byte. Fresh Preview reads on both examples showed one integrity-pinned stylesheet, one integrity-pinned script and a ready menu. |
| Workbench and Read Me | Preview showed the native closed disclosure with its adjacent panel hidden, the open disclosure with its panel visible, and a 45% black backdrop swatch. The workbench had zero live navbar roots. Designer showed the four Read Me headings. |

The browser recorded Webflow's generic `CompilationError: Invalid source code`
from Designer's `js/site/webflow.js`, also seen in the earlier Webflow Preview
control. Both pinned assets loaded and the menu initialised during the test.
The Preview console cannot be recorded as clean.

## Remaining release checks

Run the [R-185 blank-project trial](lite-blank-project-trial-sheet.md) against a
separate blank project. Verify the actual clone path, make and reopen
native link, destination and styling edits, and repeat the browser matrix on
the copied project. The three added pages still have Webflow's draft flag.
Confirm all four intended pages are available in the copy and in any approved
release. The public clonable and pending Library update have separate approval
paths. No publishing or Library sharing took place during this build.
