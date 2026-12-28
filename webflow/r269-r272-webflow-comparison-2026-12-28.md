# SmashBurger Webflow layout and Embed comparison

28 December 2026 · Codex · R-269 and R-272

## Saved Embed

The self-contained Embed in the MWP Component Library candidate and the one saved in the bottom `sb-nav` on Disposable SB Home are byte-identical. They match the candidate Library Embed at `9fd984c` (November), including the private script wrapper. The two saved Canvas helpers also match each other.

| File read directly | Characters | SHA-256 |
| --- | ---: | --- |
| Saved Library candidate and saved Disposable SB Home copy | 43,237 | `bae1096445d835c0cd74f5c9b7cfdba124de4acb6fa3b9ea1f3245deb943ca7f` |
| [Current local Library Embed](../candidate/webflow/library/navbar-light-embed.html) at `7447551` | 44,418 | `0c6f5cd22f7586a711e65ea2b8126cb0a98a6aaffd8e3bda2d4c30b8ecd5236b` |

The saved JavaScript and CSS both differ from the current local files. The saved code predates the Safari marker rules and the short-screen panel fixes. The Library draft Preview rendered with five inline copies of the older JavaScript. Disposable SB Home Preview and published staging also listed CSS and JavaScript pinned to `58e09a204a94156aa2a15f8107d30949560a24d8`. Neither Webflow test exercised the local December fixes.

The exact readback used Webflow's element settings tool. The Library definition was `SmashBurger 0.3.0-rc.1 candidate` and the disposable page was `Home`. The local comparison included the generated Library Embed and the corresponding Git blob.

## Five-layout matrix at 667 px

- **Designer and Preview:** Used the bottom Always-collapse instance on the [Library verification draft](https://mwp-component-library.design.webflow.com/?pageId=6ad11ecdf2e3c943fd2cfe24). I switched its Layout property through all five values with presets off and Canvas-open on. I then undid the six property changes. After reload, Webflow read back all 60 instance properties and override flags exactly as before.
- **Staging:** Used the bottom menu on [published Disposable SB Home](https://disposable-sb-test-site.webflow.io/), where the saved deployment is Full-width with presets off. The four alternate layouts used a temporary `data-layout` edit in Chrome's Elements panel. The same markup and published CSS and JavaScript ran in every case. A page reload restored the published Full-width value.
- **Viewport:** Preview and staging were 667 × 940 CSS px. Designer was 667 px wide and 939–941 px high. The draft has five stacked collapse variants. Staging has three menus, with a different authored panel and link arrangement. The draft's panel position on the page and its dimensions therefore differ from those on staging.

Coordinates below are CSS pixels in the form `x, y · width × height`.

| Layout | Designer with Canvas-open | Draft Preview | Existing staging assets |
| --- | --- | --- | --- |
| Dropdown | In flow · 24, 634 · 619 × 168 | Anchored · 283, 650 · 384 × 258 | Anchored · 283, 216 · 384 × 382 |
| Full-width | In flow · 24, 634 · 619 × 168 | Anchored · 0, 650 · 667 × 174 | Anchored · 0, 216 · 667 × 258 |
| Left | In flow · 24, 634 · 619 × 168 | Left edge · 0, 0 · 384 × 940 | Left edge · 0, 0 · 384 × 940 |
| Right | In flow · 24, 634 · 619 × 174 | Right edge · 283, 0 · 384 × 940 | Right edge · 283, 0 · 384 × 940 |
| Overlay | In flow · 24, 634 · 619 × 174 | Viewport · 0, 0 · 667 × 940 | Viewport · 0, 0 · 667 × 940 |

**Designer finding.** The open panel was editable and visible in every case. Changing Layout did not give it the runtime position in the Canvas. The panel remained a statically positioned Grid with a 2 px gap, transparent surface and pale text.

**Preview and staging behaviour.** Space opened every layout and Escape from the first link returned focus to Menu and made the closed panel inert. Left, Right and Overlay locked document scrolling while open. Dropdown and Full-width allowed document scrolling. Panels retained a transparent surface and pale text with presets off.

## Same page and matching width

The bottom Home menu in Designer and Preview was the local `sb-nav`. The bottom published menu had the Library-prefixed class and Mobile landscape variant. Both reported Full-width and presets off. Their different saved class versions limit a parity claim.

| Viewport | Designer Home | Home Preview | Published Home |
| --- | --- | --- | --- |
| 1280 px wide, 719–720 px high | Expanded Flex, panel 102 px tall with 12 px gap. Trigger rendered on the Canvas. | Expanded Flex, panel 102 px tall with 12 px gap. Trigger hidden. | Expanded Flex, panel 92 px tall with 2 px gap. Trigger hidden. |
| 667 × 940 for Preview and staging | The saved Canvas-open setting was off and the collapsed panel was hidden. | Open panel from y=216 to y=484, gap 12 px. Home and CTA aligned with staging. | Open panel from y=216 to y=474, gap 2 px. The Email link was 10 px higher. |
| 471 × 400 for Preview and staging | At 471 × 401 the collapsed panel was hidden and Menu was visible. | Open panel from y=216 to y=526. Email ended at y=521. Panel client and scroll heights both measured 308 px. | Open panel from y=216 to y=516. Email ended at y=511. Panel client and scroll heights both measured 298 px. |

At 471 × 400, focusing the last links scrolled the page enough to bring them into view in Preview and staging. The panel's own scroll position stayed at zero. This reproduces the short-screen defect in the Webflow version that predates the local fix.

## Preview console

With custom code enabled, both the Library verification draft and Disposable SB Home reported `CompilationError: Invalid source code` from their Designer hosts' `/js/site/webflow.js` at `501:38115` and `501:37929`. Each also logged the same error as an uncaught promise. The previews rendered and the selected menus initialised. The logs did not identify a duplicate declaration, an Embed line or a failing response. Chrome logged no warnings or errors on the published staging tab during its matrix.

Disposable SB staging was last published on 10 November 2026 at 13:51 UTC. Webflow confirmed that date after the checks. The December candidate remains unpublished. The exact current Embed still needs a Webflow Preview check, and the Canvas and runtime positioning difference still needs a decision before release.
