# Canvas placement and delivery verification

28 December 2026 · Codex

The [Canvas placement verification draft](https://new-smashburger-test.design.webflow.com/?pageId=6b32defe788d43c34086e92a) on New Smashburger Test contains the new local candidate. The [earlier December draft](https://new-smashburger-test.design.webflow.com/?pageId=6b32a6f39c40566ed6096eb7) provides the comparison. Both pages are unpublished. The last publication of New Smashburger Test remains 15 October 2026.

| Ten work areas | Result |
| --- | --- |
| 1. Canvas-open placement (R-269) | The style-only helper now generates open panel layout from the runtime defaults for an explicitly configured root. It applies inside Designer when Canvas-open is on and the menu is at a collapsed breakpoint. |
| 2. Designer and Preview comparison (R-269, R-121) | The five panel placements matched on the native draft at 667 px. The saved setting is Right with Centre alignment. Canvas-open off hid the panel. Expanded desktop still used its authored layout. Both saved Embeds matched local bytes. |
| 3. Drawer position (R-269, R-155) | Fixed the anchored centre translation leaking into viewport-fixed drawers. At 667 px, Left moved from x=−192 to x=0 and Right moved from x=91 to x=283. The right edge now reaches x=667. Dropdown and Full-width still centre as intended. |
| 4. Author-owned styles (R-269) | Local Chrome passed 30 combinations of five layouts, Flex or Grid and three widths. Ordinary author classes still control panel display, colour, gap and maximum height. |
| 5. Responsive and Library markers (R-121, R-126) | Local Chrome passed 18 scope and breakpoint cases. These include the four candidate Library variant markers, desktop and Never, Canvas-open off and a root with no explicit layout. |
| 6. Browser and native regressions (R-155, R-150) | Chrome passed 45 Canvas/runtime geometry comparisons, plus the existing wheel, focus, short-screen, repeat-Embed and CSS-only checks. A separate macOS WebKit view matched all five layouts. The physical iPad check remains open. |
| 7. Exact generated CSS (R-122, R-125) | The release gate now compares alias-expanded CSS byte for byte in both Library Embeds. The Canvas Embed also has explicit size and style-only checks. The full gate passed with 705 passes, zero failures and 15 expected legacy TODOs. |
| 8. CDN response verification (R-125, R-126) | All three public assets at the old verification pin returned HTTP 200. The CDN responses for the stylesheet and both JavaScript filenames matched the pinned Git objects byte for byte. |
| 9. Safe styling after unlinking (R-268) | The read-only style check can now compare the current result with a reviewed ID. A replacement class with the same unique name is rejected. |
| 10. Dark social icon diagnosis (R-269) | The exact published Facebook SVG was retrieved and contains no paint declaration on its root or path. With presets off, the page displays the original black artwork. An artwork or styling change still needs a design choice. |

## Designer and Preview measurements

The root was set to Tablet collapse, Centre alignment and presets off. I saved each layout on the dedicated draft, then restored Right. In Preview I used the draft controls to check each runtime layout. The controls now start with the saved settings. I verified Right, Centre and presets off in a fresh Preview session. Panels had zero horizontal page overflow. Space opened each menu and Escape closed it and returned focus to the trigger.

| Layout | Panel left and top | Panel width | Placement |
| --- | --- | --- | --- |
| Dropdown | 142, 68 | 384 | Absolute |
| Full-width | 0, 68 | 667 | Absolute |
| Left | 0, 0 | 384 | Fixed |
| Right | 283, 0 | 384 | Fixed |
| Overlay | 0, 0 | 667 | Fixed |

Measurements are CSS px at 667 px wide. The frames were 996–997 px high. The Canvas drawer was visible with native Details closed. Preview's drawer was visible after runtime opening. At 1535 px, the saved Tablet drawer returned to the expanded in-flow layout on the Canvas.

The helper takes the layout from the root's `data-layout` attribute. A component whose Layout property is stored only in the settings inspector needs a root binding before it gets the new Canvas placement. That binding and a clean linked consumer still need checking on the two unshared Library definitions. Canvas uses the CSS height fallback for anchored menus and Preview can measure the actual viewport offset.

| Saved draft Embed | SHA-256 |
| --- | --- |
| Runtime | `7dcec0aebe9c96a11799e570104bda7b286eae57751cd517e327ef4ba3753087` |
| Canvas helper | `10de63dcba54004f1832acddc7f299837b5cc964206f40b7726cd0487ccb32a9` |

## Exact CDN bytes and icon evidence

The Library verification commit is `ddb83c79934914ef0f03f3f012ee2743154153f7`. The returned [CSS](https://cdn.jsdelivr.net/gh/madewithpixels/Smashburger-Webflow-Navbar@ddb83c79934914ef0f03f3f012ee2743154153f7/candidate/dist/navbar-light.min.css), [minified JavaScript](https://cdn.jsdelivr.net/gh/madewithpixels/Smashburger-Webflow-Navbar@ddb83c79934914ef0f03f3f012ee2743154153f7/candidate/dist/navbar-light.min.js) and [readable JavaScript](https://cdn.jsdelivr.net/gh/madewithpixels/Smashburger-Webflow-Navbar@ddb83c79934914ef0f03f3f012ee2743154153f7/candidate/dist/navbar-light.js) matched the exact Git objects at 22,985, 11,551 and 17,382 bytes respectively. Both the saved loader's minified filename and the generated loader's readable filename therefore resolve to their recorded bytes. These are historical test assets. The current candidate release remains unpublished.

The [published Facebook asset](https://cdn.prod.website-files.com/6aeb2f272edef7503d4839ad/6aeb43cfc5919a84d5a1d6b4_e4e9a2173656a39df687e7c0dd6335db_Navbar%20Light%20%E2%80%94%20facebook%20icon.svg) returned 542 bytes and SHA-256 `b06d18d844ed621b89faffb1a33440cc0ec4f1ffea9f36191f50db19a47c59a6`. The SVG has one path with no fill, stroke or style override. The previous computed-style record saw `filter:none` while `data-presets="False"`. Taken together, the asset and CSS explain the original dark icon on that fixture. No asset or style was modified.
