# Candidate browser matrix

## 28 December 2026 — Short screens, authored styles and Embed checks

**Delivery:** The local `0.3.0-rc.1` candidate Embed, SHA-256 `9c19963fab55137cde2ed7bdf78f59c6b685c9212a7655af1828b6249a797eb8`. The baseline was `daa9864`. Each layout was rendered separately in the local long-menu fixture, with reduced motion for the Chrome measurements.

| Case at 471 × 400 CSS px | Before | After in Chrome and macOS WebKit |
| --- | --- | --- |
| Dropdown and Full-width, header starts 64 px lower | The panel ended at y=448 with presets off. The last link could remain below the viewport after the panel reached the end of its scroll. | Panel starts at y=120 and ends at y=400. The last link enters the viewport at the end of the panel scroll. |
| Overlay, presets on | The first link started at y=−148. Scrolling could only move it farther out of view. | The first link starts at y=80. At maximum panel scroll the last link ends at y=320. |

- **Chrome 159:** All 20 combinations of layout, header offset and visual presets passed the short-screen scroll bounds and Escape checks. In each layout, a wheel event moved the panel without moving the page. Tab reached Contact us, Enter activated the link and the menu closed. The tall Overlay still centred the link list. An open Tablet Dropdown expanded at desktop width, then returned to the closed collapsed state and opened within the new 300 px viewport.
- **Authored styles in Chrome:** All 30 combinations of layout, Flex or Grid and viewport passed at 471 × 400, 667 × 700 and 1280 × 900. With presets off, the host text colour and authored panel surface, height limit, link colours, contact spacing and trigger background won. Authored Grid kept its two tracks. The stale tracks on the Flex panel had no effect on its layout.
- **Repeated and CSS-only delivery:** Two copies of the exact Embed initialised independent menus in one Chrome document. The console reported zero warnings or exceptions in the matrix. The candidate stylesheet alone preserved the native Details toggle with Space. A macOS WebKit view also toggled the CSS-only summary open and closed, with empty computed marker content on a summary styled as a list item.

Repeat the layout and keyboard checks with the [local fixture instructions](fixtures/full-width-short-height-use.md). The WebKit run used a standalone macOS view at 471 × 400. Saved Designer values, Preview compilation, touch and keyboard on a physical iPad, and the published Webflow page remain open for this candidate.

## Earlier checks

On 2026-10-02, the current source CSS and local interactive demo ran in a browser at 1280px, 820px, 600px and 400px. The local demo served the repository files directly; it did not load released `dist` assets.

With collapse set to `Always` and motion `none`, all five layouts opened at each width: Dropdown, Full width, Left drawer, Right drawer and Overlay (20 cases). The panel was visible, `aria-expanded` was true and the page had no horizontal overflow. Left, Right and Overlay locked page scrolling; Dropdown and Full width did not. Escape returned the final case to a hidden panel, `aria-expanded="false"`, unlocked scrolling and focus on the trigger.

The five collapse choices were then checked at the same four widths (20 cases). Expanded and collapsed state, trigger visibility, panel visibility and page width matched the expected breakpoint threshold in every case. Motion `none` was used for this state sweep so readings were not taken during a close transition.

The first sweep exposed an 8px demo overflow at 600px when `Never` kept its richly styled navigation expanded. The demo's own primary row and CTA were wider than the available space. Its destination-style CSS now wraps the inner, panel and primary row at 767px and below **only when expanded**. The repeat sweep found no overflow, including `Never` at 400px and `Mobile portrait` at 600px. This change is in `demo/index.html`; it does not change the reusable functional stylesheet or Webflow source classes.

The published [native details](native-details-regression.md) and [enhanced layout](enhanced-layout-regression.md) fixtures provide separate Webflow staging evidence. The local browser matrix does not replace a Webflow Preview/published acceptance pass for a new versioned release.

A second browser pass used a 600px viewport and `Always` collapse. Each of the five layouts was opened and Escape-closed with each of the six built-in motion choices (`dropdown`, `left`, `right`, `up`, `fade`, `none`): 30 combinations, zero state failures. Every open panel reached `data-state="open"`, `aria-expanded="true"` and zero page overflow. Drawers and Overlay locked document scroll; Dropdown and Full width did not. Escape returned `data-state="closed"`, `aria-expanded="false"`, `inert`, unlocked scrolling and trigger focus in all 30. With Fade motion, the nested native submenu opened with visible links; the first Escape closed only that submenu and the second closed the main menu with trigger focus restored. The temporary viewport override was reset afterward. The `custom` motion path and reduced-motion mode remain covered by source tests rather than this browser pass.
