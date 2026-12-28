# Library Layout binding and linked instance checks

28 December 2026 · Codex · R-121, R-126, R-269, R-272

The two unshared 0.3.0-rc.1 definitions in MWP Component Library now write the existing **Layout** and **Panel alignment** property values to the menu root. Linked menus in the source project used those values in Designer and Preview. Both verification pages remain drafts and the release remains unpublished.

| Edition | Draft | Linked Mobile landscape instance |
| --- | --- | --- |
| Self-contained | [SB sb-nav 0.3.0-rc.1 verification](https://mwp-component-library.design.webflow.com/?pageId=6ad11ecdf2e3c943fd2cfe24) | `ed6ca70a-c285-3ffb-2a4c-4e562802e73a` |
| CDN | [SB CDN sb-nav 0.3.0-rc.1 verification](https://mwp-component-library.design.webflow.com/?pageId=6ad1242a9d9f8424d3ce23db) | `8a7b779c-1d76-874b-2c2e-333cfa531720` |

## Ten work items

| # | Work | Result |
| --- | --- | --- |
| 1 | Connect Layout on the self-contained root | Saved `data-layout` bound to the existing Layout property. Webflow read back the same property ID and `dropdown` as the resolved default. |
| 2 | Connect Layout on the CDN root | Saved the same binding on the separate CDN definition, preserving its backdrop, presets and Canvas-open bindings. |
| 3 | Install the self-contained December runtime | The saved Embed matched the generated local file byte for byte. |
| 4 | Install Designer placement support on both editions | Both saved Canvas Embeds matched the generated Library helper byte for byte. The CDN runtime Embed still matches the original verification loader and its exact pin. |
| 5 | Exercise linked self-contained layout changes | Right, Full-width and Dropdown reached the root on the same instance. At 667 px, each matched the intended horizontal placement in Designer and Preview. |
| 6 | Exercise linked CDN layout changes | Left, Overlay and Dropdown reached the root on the same instance. They matched the intended horizontal placement in Designer and Preview. The CDN instance also rendered an expanded, in-flow panel in Designer at 1279 px. |
| 7 | Make Dropdown alignment available to Designer | Bound the existing Panel alignment property to `data-align` in both editions. Verified Centre on self-contained and Left on CDN, with presets off. |
| 8 | Verify keyboard interaction in Preview | Space opened the test menu. Escape closed it and restored focus to Menu for each tested layout at 667 px. The CDN checks exercised the existing verification pin. |
| 9 | Audit source data and restore test instances | Verified 144 nodes, 60 unchanged property definitions, five unchanged variants and nine preserved image bindings on each edition. Restored all 60 values and override flags on each test instance. After reopening Designer, both default panels were hidden at 667 px. |
| 10 | Run the local release gate and confirm draft status | `npm run check:release` passed with 705 passes, zero failures and 15 expected legacy TODOs. Webflow still marked both pages as drafts. The source site's last publication was `2026-12-28T00:09:25.817Z`, the timestamp read before the edits. |

## Rendered measurements

Chrome at 667 CSS px. The widths and x positions refer to the **open** panel. Preview ran with custom code enabled. The rendered root identified both the linked instance and its source definition. The panel contained 16 link elements in every case.

| Edition | Root layout | Presets | Canvas x / width | Preview x / width | Position |
| --- | --- | --- | --- | --- | --- |
| Self-contained | `right` | On | 283 / 384 | 283 / 384 | Fixed to the right edge |
| Self-contained | `full-width` | Off | 0 / 667 | 0 / 667 | Absolute, below the header |
| Self-contained | `dropdown`, centre | Off | 141.5 / 384 | 141.5 / 384 | Absolute, centred below the header |
| CDN | `left` | Off | 0 / 384 | 0 / 384 | Fixed to the left edge |
| CDN | `overlay` | Off | 0 / 667 | 0 / 667 | Fixed to the viewport |
| CDN | `dropdown`, left | Off | 0 / 384 | 0 / 384 | Absolute, aligned left below the header |

These are placement checks. Panel content heights differed between Designer and Preview. The supported Full-width value is `full-width`. A preliminary `full` override emitted that literal value and fell back to a Dropdown in Preview. The measured row uses the corrected value.

## Saved source and release boundary

- Layout is property `0839ed53-9994-732d-9d4c-92383986a424`. Panel alignment is `5d81da5e-6b11-f274-f1cc-9a2d4ef63c77`. The existing menu hook, backdrop, Layout presets and Canvas-open root settings compared equal to the pre-edit readback.
- The self-contained runtime SHA-256 is `ba5d9a06f337c910b1941d6b69eeb72a7c53a25fd6f5fd3fd50efa8d6b45782c`. Both saved Canvas helpers use `d80a2b435e53c252bc5e04238179030e7a94deaf1b7caef125a23b38e64a173b`.
- The CDN loader still calls `candidate/dist/navbar-light.min.css` and `candidate/dist/navbar-light.min.js` at `ddb83c79934914ef0f03f3f012ee2743154153f7`. Its Preview initially had no runtime state and the direct CSS navigation was blocked by Chrome. After reopening Preview and selecting Mobile landscape, the linked menu entered `closed` and `open` states and laid out the panel with that pin present. The earlier [CDN byte comparison](canvas-placement-and-cdn-verification-2026-12-28.md) is the evidence for the exact responses. The generic Webflow `CompilationError: Invalid source code` still appeared in the session. Its cause and script-omission fallback in the actual CDN draft remain open.
- The restored values were Dropdown, Right alignment, Layout presets on and Canvas-open off. To repeat the check, select the existing component instance, set Layout and turn on **Canvas: show open menu** at Mobile landscape. Enable custom code in Preview, then use Space and Escape on Menu. Clear any temporary overrides afterwards.

The release, Library share and cross-site consumer trial await separate approval. Consumer installation, update and rollback, plus published and physical iPad checks, remain open. Acceptance is pending.
