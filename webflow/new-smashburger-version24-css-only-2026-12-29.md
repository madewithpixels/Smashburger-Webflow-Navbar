# New Smashburger Test — linked version 24 CSS-only fallback

29 December 2026 · Codex · R-115, R-126, R-137, R-150, R-155, R-269, R-272

Both linked editions from the already-shared Library `24.0.0-rc.0` passed the CSS-only disclosure check in Webflow Preview at 667 px. Each was tested alone on the named trial draft. The delivered stylesheet bytes were supplied through a temporary style-only Embed, with Preview custom code off and SmashBurger's enhancement absent. The draft and site inventory were then restored to the exact saved checkpoint. The pending Library update remains unshared and the release unpublished.

## 20 work items

### Install and isolate the test

| # | Work | Evidence |
| --- | --- | --- |
| 1 | Reconfirm the clean destination | New Smashburger Test had the four expected pages, the empty trial Body, empty freeform code and no installed Library, assets or local component definitions. |
| 2 | Review and reinstall the exact shared version | The fresh review returned 8 components, 26 variables, 9 assets and 2 tag styles. The trial installed version ID `6b2ef03a86fbc878647cd50b`. |
| 3 | Verify both linked definitions and their provenance | Both imported definitions pointed back to version 24, with 60 properties and five variants. Import materialised nine local icon copies and added 38 style records. |
| 4 | Establish the script-enabled Preview control | Both linked menus initialized at 667 px with a ready flag, runtime state and `aria-expanded`. The normal CDN minified CSS and JavaScript references were present. |
| 5 | Rule out the initial head controls | The trial-only script policy, a CSS-readiness override and the runtime auto-init flag each appeared in Preview. Both controllers still initialized in those trials. Restored the empty head before the final check. |
| 6 | Match the actual CSS and build reproducible style-only controls | Webflow's emitted inline CSS matched the archived self-contained and CDN alias styles by SHA-256. The exact CDN CSS Git blob matched the archived loader's integrity value. Added an offline generator and an archived-byte regression test. |

### Check both linked menus with CSS alone

| # | Work | Evidence |
| --- | --- | --- |
| 7 | Isolate the linked self-contained edition | With the CDN instance removed, the draft had one linked menu and one temporary Embed. The saved stylesheet matched the generator and Preview rendered it with custom code off. |
| 8 | Verify the closed Embed state | At 667 px the panel was hidden, opacity 0 and pointer events disabled. Details and the panel were adjacent, the CSS readiness value was `1`, and the runtime ready flag and state were absent. |
| 9 | Verify Embed keyboard and link reachability | Space opened the panel. It became visible at opacity 1 with pointer events enabled. Tab entered at Home when open and skipped the panel when closed. Enter returned the panel to its hidden state. |
| 10 | Verify the Embed nested disclosure | Enter opened and closed More while the outer menu stayed open. |
| 11 | Check Embed at phone, tablet and desktop widths | At 393 px the panel opened and closed by pointer and stayed within the viewport. At 820 and 1653 px the 16 links stayed in flow. |
| 12 | Isolate the linked CDN edition | Replaced the test-only stylesheet with the exact archived aliases and pinned minified CSS. The trial had one linked CDN menu. Preview contained the two expected styles and no CDN runtime script. |
| 13 | Verify the CDN CSS-only close and re-open cycle | At 667 px Enter opened the hidden panel, enabling visibility, opacity and pointer events. Space closed it again. All nine icons loaded, and the page stayed 667 px wide. |
| 14 | Verify CDN Tab order and nested navigation | Open Tab reached Home. With More closed, Tab moved to View release. With More open, Tab entered its Swiper link. Escape left the native outer Details open. |
| 15 | Record remaining fallback behaviour and coverage | The settings inspector was visible and in the Tab order in both versions of the CSS-only check. Chrome's automatic approval review hit its usage limit when selecting the CDN phone breakpoint. The CDN CSS-only run therefore covers 667 px. |

### Roll back and verify the release boundary

| # | Work | Evidence |
| --- | --- | --- |
| 16 | Restore the empty draft and uninstall | Removed the temporary style-only Embed and the last trial instance. The Body matched the original ID and the version 24 uninstall reached `finished`. |
| 17 | Remove detached resources from this install | Removed the two unused detached component definitions, 38 detached styles and nine copied icons using the captured resource IDs. Webflow removed the active Library tag-style group on uninstall. |
| 18 | Restore the original variable inventory | Designer access returned for cleanup. Removed only the two install-created collections and their 26 copied variables. The original empty base collection remained. |
| 19 | Compare the exact saved state and recheck Home | Recaptured four pages, 106 native settings records, 182 responsive style reads and the eight site inventories. The fingerprint matched byte for byte. Home at 667 px opened with Space and returned focus on Escape in regular Preview. |
| 20 | Verify source scope and the local release gate | The source Library version, all six original installations, two-item pending sharing review and both publication timestamps matched the before values. The local gate recorded 707 passes, zero failures and 15 expected legacy TODOs. The focused generator and rollback run passed all eight tests. |

## What the CSS-only control preserves

The temporary Embed supplied only the archived runtime styles. The linked components and their actual Webflow-generated markup, authoring classes, variant markers and native Details stayed on the draft. Preview's original per-component scripts were omitted through the **Enable custom code?** control. Ordinary Webflow Preview scripts were still present. Neither navbar carried `data-mwp-ready`, runtime state or the enhancement's ARIA state. In both editions the closed panel computed `visibility: hidden`, `opacity: 0` and `pointer-events: none`. The open panel computed `visible`, `1` and `auto` respectively.

- The self-contained stylesheet matched `9fd984c2bc48c72dd60cda2c4a31cce73cd1aacf`. Its 29,072-character style body had SHA-256 `bed255b11379cd23f6689472fdc0967368c29ffcb3772d78f9fba7fc81cf22ef`.
- The 13,399-character CDN inline aliases matched `11a1e2a32bc7e3e20a64aba190d7dc87c4dd909b`, with SHA-256 `e3d34820a8698790b5230bcd15073d0671fe5e49fd46f19c7314103ea3745818`. The 22,985-character minified CSS was inlined from the verified `ddb83c79934914ef0f03f3f012ee2743154153f7` Git blob for this test. The [script-enabled version 24 trial](new-smashburger-version24-trial-2026-12-29.md) records delivery from the CDN URL.

To repeat this on a separately authorised trial, generate a temporary style-only Embed with `node scripts/build-library-css-fallback-trial.mjs embed` or `node scripts/build-library-css-fallback-trial.mjs cdn`. Use the corresponding stylesheet with just one linked instance on the draft and switch Preview custom code off. Measure the CSS readiness value and native state before testing mouse or keyboard. The version 24 replay does not change the current candidate files.

## Rollback result

The [trial draft](https://new-smashburger-test.design.webflow.com/?pageId=6b32f40b7f45d504526a65d8) is empty again. Its head and footer are empty, both site publication timestamps are unchanged, and New Smashburger Test has no installed Library, copied components, assets or Library tag-style group. The independent restored fingerprint matched the [prepared checkpoint](evidence/new-smashburger-rollback-baseline-2026-12-28.json) at SHA-256 `44396142e59da6828fcb27418cba3e66b6c2b6600c3f4bf408938cfb4d5702f8`.

The pending revisions still need their own consumer fallback check when that Library version is available. Acceptance remains pending.
