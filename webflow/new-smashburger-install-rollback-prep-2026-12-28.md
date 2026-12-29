# New Smashburger Test — clean install and rollback preparation

28 December 2026 · Codex · R-115, R-121, R-126, R-137, R-155, R-268

**Follow-up, 29 December 2026:** The [already-shared version 24 trial](new-smashburger-version24-trial-2026-12-29.md) used this checkpoint and restored it exactly. Its cleanup record covers the detached copies Webflow retained after uninstall.

The [SmashBurger Library install and rollback trial](https://new-smashburger-test.design.webflow.com/?pageId=6b32f40b7f45d504526a65d8) is ready as an empty draft on New Smashburger Test. Webflow readback shows one Body, no component instances and no installed Library or Library tag styles. The three existing native pages matched their before state after the draft was added. The pending Library update remains unshared and the release unpublished.

## Ten work items

| # | Work | Result |
| --- | --- | --- |
| 1 | Establish the clean site baseline | Verified the target site ID, absence of installed Libraries and local components, and the three existing native pages. |
| 2 | Isolate the future linked trial | Created a named draft with an empty Body. Verified its draft flag, exact page and Body IDs, and the new four-page inventory. |
| 3 | Preserve the existing controls | Read the three original trees, 105 native element settings records and nine Embeds before and after creation. Page metadata, tree order and raw settings matched. Matched each page's runtime to its exact local Git artifact. |
| 4 | Audit other code and dependencies | Checked the registered and applied scripts, freeform code, assets, components, variable collection and IX3 inventory. The starter variable collection has no values. The saved runtime on the three comparison pages is carried in their Embeds. |
| 5 | Record authored styles and incoming name overlap | Saved 26 local style IDs and 182 normal-state declaration sets across seven breakpoints. Both source components already use all 26 display names. The local style lookup accepted the reviewed local panel and rejected a simulated imported namesake. |
| 6 | Refresh the install impact | Webflow's current published version 24 still offers a first install with 45 resources, including both candidate editions and both tag styles. The future install needs the version-specific review for the pending update after sharing is authorised. |
| 7 | Define the exact trial and rollback sequence | Recorded the insertion point, edition identities, expected linked checks, consumer cleanup and how to verify the final saved state. D-024 applies to this test site. |
| 8 | Build the saved-state comparison | Added an offline check that fingerprints the site inventory, page metadata, ordered element trees, scoped settings and code. Saved the reviewed four-page checkpoint as JSON. |
| 9 | Exercise the comparison and local migration | Replayed the reviewed state successfully. Ten altered readbacks were detected, including leftover Library resources, a changed Embed, same-count child reordering and a wrong-site capture. The focused rollback and migration run passed 8 of 8 tests. |
| 10 | Recheck release and draft state | The local release gate recorded 706 passes, zero failures and 15 expected legacy TODOs. Both site publish timestamps and the source Library version matched their earlier values. The two-component pending share review still matched the previous capture. |

## Preserved pages and exact saved runtimes

| Page | Webflow page ID | Contents at the checkpoint |
| --- | --- | --- |
| [Home](https://new-smashburger-test.design.webflow.com/?pageId=6ad10fe9ca9deaf9a5ea74b9) | `6ad10fe9ca9deaf9a5ea74b9` | 45 native nodes. Tablet and Dropdown. Runtime matches `1261de5`. |
| [SmashBurger December candidate verification](https://new-smashburger-test.design.webflow.com/?pageId=6b32a6f39c40566ed6096eb7) | `6b32a6f39c40566ed6096eb7` | 45 native nodes. Tablet and Dropdown. Runtime matches `7447551`. |
| [SmashBurger Canvas placement verification](https://new-smashburger-test.design.webflow.com/?pageId=6b32defe788d43c34086e92a) | `6b32defe788d43c34086e92a` | 45 native nodes. Right drawer with Centre, presets off and Canvas-open on. Runtime matches `f7ff864`. |
| [SmashBurger Library install and rollback trial](https://new-smashburger-test.design.webflow.com/?pageId=6b32f40b7f45d504526a65d8) | `6b32f40b7f45d504526a65d8` | One empty Body, `6b32f40b7f45d504526a65de`. Draft. |

The three comparison pages reuse some element IDs because they are native fixture copies. The checkpoint keys element settings by page first. SHA-256 includes the saved code bodies as well as the native settings. Site and page freeform head and footer were empty. The registered-script list was empty, and Webflow returned its “Custom code block not found” response for each applied-script read.

The style readback covers the 26 local definitions and normal-state declarations at 1920, 1440, 1280, Main, Tablet, Mobile landscape and Mobile portrait. Webflow returned 22 non-empty declarations at Main. The site has zero uploaded assets, zero local component definitions and zero IX3 interactions exposed by the connector. Both candidate editions attach 36 distinct style names. The 26 shared display names are a pre-install overlap, and the current site contains only the local records. The local `sb-nav-panel` ID is `19b61b63-f568-ba1c-cb76-980bda314d5c`.

## Trial sequence when the pending update is available

1. Confirm the site is **New Smashburger Test** (`6ad10fe7ca9deaf9a5ea7498`) and the four-page checkpoint still matches. Use the published Library version ID returned by the new install review. Today's version 24 review offers 8 components, 26 variables, 9 assets and 2 tag styles, with tag styles active by default. This review is for the existing shared version and records the starting point.
2. In the dedicated draft, place one linked self-contained candidate and one linked CDN candidate. The source IDs are `f5b0a303-de0f-3ff8-adbe-6369ae720de8` and `6dc7881f-30d8-cf8a-c2c5-1efdfa57f459`. Resolve the installed copies against the installed version before selecting either. Record the two instance IDs, parent Body, origin, five variants, 60 properties per edition, asset bindings, settings overrides and both tag-style records.
3. Test the two linked menus in Designer and Preview. At Mobile landscape, check a changed Layout reaches the root, verify Dropdown alignment, and compare Space, Escape and focus return. At Desktop confirm expanded layout. Record the actual site/edition delivery bytes or URLs and distinguish the existing CDN verification pin from the released version. Verify the native pages' trees, settings and authored styles against the saved before capture while the Library is installed.
4. Roll back the trial changes and check the result. Remove the two trial placements and undo the test-specific installation through its installed version ID. Compare retained copies, variables, assets and tag styles with the baseline. Restore the dedicated draft to its empty Body. Any whole-site restore requires separate approval. This site uses the saved-state comparison under D-024.
5. Read the site back and run the exact comparison below. Record both saved-state and Preview outcomes for the native control pages. The actual install, linked trial and rollback remain pending.

## Replay the saved-state comparison

The [baseline](evidence/new-smashburger-rollback-baseline-2026-12-28.json) records SHA-256 digests for all four pages, 106 settings records and the eight site inventory groups. It contains no raw Embed text. The three original pages were independently read before and after the new draft. The empty trial Body and site inventory anchor the ready state.

Run `node scripts/check-webflow-rollback.mjs webflow/evidence/new-smashburger-rollback-baseline-2026-12-28.json READBACK.json` from this checkout. A fresh readback has `site` with `id` and `lastPublished`, `inventory` with `libraries`, `tagStyles`, `components`, `styles`, `assets`, `variables`, `interactions` and `siteCode`, and a `pages` array. Each page contains its exact `metadata`, the full `tree`, `settings` as `{id, values}` rows from the raw setting matches, and `code` with applied and freeform fields. Use the same ordering for inventories where it carries state, including tag styles. Store style definitions by ID with the normal-state declarations by breakpoint, and store each applied-code block missing in Webflow as `null`.

`--capture READBACK.json` writes a fingerprint to standard output. The comparison ignores page save timestamps and retains page IDs, the site's publication timestamp, draft flags, tree order and exact settings. The [cloned-site evidence checklist](r115-cloned-site-upgrade-rollback-checklist.md) covers the separate rendered and approval checks.

Use `--explain BEFORE_READBACK.json AFTER_READBACK.json` with two raw captures to see the IDs added, removed or changed after uninstall. The [rollback comparison record](library-fallback-matrix-and-rollback-2026-12-29.md#repeat-the-checks) describes the output and how it works alongside the final fingerprint.

The existing shared MWP Component Library stays at `24.0.0-rc.0`. New Smashburger Test last published `2026-10-15T18:45:54.995Z`; the source site last published `2026-12-28T00:09:25.817Z`. The two pending component changes remain unshared, and Acceptance remains pending.
