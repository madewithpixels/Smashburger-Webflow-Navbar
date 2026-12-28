# SmashBurger December candidate verification

28 December 2026 · Codex

The [December verification draft](https://new-smashburger-test.design.webflow.com/?pageId=6b32a6f39c40566ed6096eb7) duplicates the native Home fixture on New Smashburger Test. Its runtime Embed matches the candidate at `7447551`, with SHA-256 `9c19963fab55137cde2ed7bdf78f59c6b685c9212a7655af1828b6249a797eb8`. The Canvas helper and test controls were also read back byte for byte. New Smashburger Test still reports 15 October 2026 as its last publication. The original Home runtime and controls also matched their before values after the trial.

## Ten areas of work

| Roadmap work | Result |
| --- | --- |
| 1. Renamed native candidate (R-121) | Duplicated the single-menu fixture as a draft. Installed the exact 44,227-character December Embed and verified that Preview initialised its runtime. |
| 2. Preview compiler isolation (R-272) | Reproduced the same generic error with the October runtime, the December runtime, CSS-only and all three Embed fields holding only comments. Site and page freeform head and footer code were empty. The zero-code run excludes the SmashBurger Embed as a prerequisite for reproducing this error. |
| 3. Short-screen layout (R-269) | Checked Dropdown, Full-width and Overlay in the draft. At 471 × 250 the anchored panels capped at y=250 with the header offset. Overlay kept its first link reachable and its panel scrolled to 55 px. Designer Canvas still shows its authoring layout. The earlier Canvas/runtime placement difference remains. |
| 4. Interactions and breakpoint boundaries (R-155) | Passed 35 layout and motion combinations at 471 × 800. Verified the three breakpoint boundaries, Always at 992 px and Never at 393 px, plus two-stage Escape. |
| 5. CSS-only Details (R-150) | Installed the exact December CSS with the SmashBurger and test-control scripts omitted. It opened and closed the native menu and submenu with Space and suppressed the burger marker. |
| 6. Unlinked styling (R-268) | Read both stable `sb-nav-panel` IDs on Disposable SB Home. Added and tested a read-only style-target check. It rejected the real same-name records. |
| 7. Library source inventory (R-126) | Both saved editions have 144 nodes, 60 properties, five variants and nine image nodes. The saved CDN loader requests minified JavaScript. The local verification loader requests the readable file. Both refer to the same old commit, and their respective integrity values match the corresponding local Git blobs. |
| 8. Rollback rehearsal (R-115) | Restored the original October runtime and controls byte for byte on the draft and rechecked Space, Escape and focus. Reapplied the December runtime and controls and verified the saved bytes. This exercised a draft code swap. A released semantic upgrade and a Library consumer rollback remain open. |
| 9. Release and compatibility checks (R-122, R-125) | The full local gate passed with 702 passes, zero failures and 15 expected legacy TODOs. The focused migration and Library verification run passed 18 checks. The release and verification pins remain separate. |
| 10. iPad Safari marker (R-273) | The December Embed and CSS-only version both reported empty computed marker content in Chrome Preview. The isolated iPad mini booted, but Device Hub timed out after access was approved. iPad Safari touch and physical-device verification remain open. |

## Rendered measurements

The named draft has one native navbar with controls below it. Use Preview with custom code enabled. The controls in the draft change the running menu configuration for testing. The **Offset header and lengthen menu** checkbox adds a 64 px offset and tall menu items.

| Short-screen case | What Preview showed |
| --- | --- |
| Dropdown and Full-width at 471 × 400 | Resting panel top y=132. The panel ended at y=311 and all links fit. |
| Dropdown and Full-width at 471 × 250 | Resting panel top y=132 and bottom y=250. Client height was 116 px for 177 px of content. Keyboard focus made the last links visible. The anchored position and height were recalculated as the page scrolled. |
| Overlay at 471 × 250 | Panel filled the viewport with 305 px of content. The first link began at y=79 before the keyboard scroll. The last link could be reached with a panel scroll of 55 px while the page stayed at zero. |

The layout matrix covered Dropdown, Full-width, Left, Right and Overlay with the seven motion settings exposed by the fixture. Space opened the menu. Escape closed it and restored trigger focus. The panel and trigger reported the expected ARIA and inert state, the page had zero horizontal overflow, and document scroll locked only for drawers and Overlay. In the nested submenu, Escape returned focus to More while keeping the outer panel open. A second Escape returned focus to Menu.

Exact collapse checks passed at 992/991, 768/767 and 480/479 CSS px. Above each named breakpoint the menu was expanded. At the breakpoint it was closed and ready to open.

## Preview error evidence

With custom code enabled, each Preview reported `CompilationError: Invalid source code` and a matching uncaught promise. Chrome reported `/js/site/webflow.js:501:38115` and `/js/site/webflow.js:501:37929` on the Designer host. In the control with only comments in the three Embed fields, the Preview still reported it. The native markup rendered, the test controls were absent, and the navbar showed no readiness flag or inline navbar script. The error had no reported duplicate-name message or component source location. The specific rejection inside Webflow remains unknown.

## Style targeting and CDN readback

On Disposable SB Home, the local `.sb-nav-panel` is `924eec67-c994-e232-c151-24c8fc7f2622`. Its saved base gap is 0.75rem. The Library's `.mwp-component-library--sb-nav-panel` is `bf1ed693-ccd3-f67e-c138-72b9d8562de8` and has a 0.125rem base gap. Both have the Designer display name `sb-nav-panel`. This explains the 12 px and 2 px authored gaps recorded in the [earlier comparison](r269-r272-webflow-comparison-2026-12-28.md). No style record was written. The [preflight script](../scripts/check-webflow-style-target.mjs) checks a complete Webflow style inventory and blocks an exact name with multiple records, an imported record, or a record with unverified origin or identity. It does not select a record or write styles.

The saved CDN verification loader specifies `navbar-light.min.css` and `navbar-light.min.js` at `ddb83c79934914ef0f03f3f012ee2743154153f7`. The generated local loader at the same commit pin specifies `navbar-light.min.css` and `navbar-light.js`. The saved and local integrity strings agree with all three respective Git blobs. This was an offline byte check of the pinned objects. The CDN responses, Library sharing, consumer update and publication remain separate.
