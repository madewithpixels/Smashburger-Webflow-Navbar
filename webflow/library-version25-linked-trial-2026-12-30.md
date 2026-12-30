# MWP Library version 25 linked trial and rollback

30 December 2026 · Codex · R-126, R-155, R-269

Michael authorised sharing the Component Library if needed and work on
SmashBurger sites. This trial shared only the two reviewed SmashBurger
revisions, installed the result only on New Smashburger Test, compared the
linked editions in Designer and Preview, and removed the test installation.
No update was pushed to an existing Library consumer and no test-site page was
published.

## Ten work items

| # | Work | Observed result |
| --- | --- | --- |
| 1 | Recheck the source and sharing scope | Both candidate definitions still expose 60 properties and five variants. Webflow's fresh share review listed only the self-contained and CDN candidates as Changed, with no additions, removals, conflicts or invalid items. |
| 2 | Protect the source and target | Fresh Webflow backups completed: Library source `6b357de044cbd8cfd54d6cec`; New Smashburger Test `6b357ddfed818e09e2976bbd`. The latter had four pages, 26 styles and no component definitions. |
| 3 | Share the reviewed revision | MWP Component Library advanced from `24.0.0-rc.0` to `25.0.0-rc.0` (version ID `6b357dfdee5c2edf6c301681`) at 21:56:13 UTC. Auto-install remained off. Webflow's share action did not accept release notes, so this version's releaseNotes/description are empty. |
| 4 | Bound the consumer impact | The six existing installations still reported their prior versions: Smashburger, Lattice and madewithpixels at 20; SB Unlink Clean Trial and Voice Focus at 21; Disposable SB test site at 23. No push was made. |
| 5 | Review and install on the clean target | New Smashburger Test had no installed Library. Webflow's first-install preview listed 8 components, 26 variables, 9 assets and 2 tag styles, with no cloning acknowledgement requirement. Version 25 installation finished on this target only. |
| 6 | Materialise linked editions | Imported only the two candidate definitions and placed one linked instance of each on the empty draft `/smashburger-library-install-rollback-trial`. Both had 60 property values. |
| 7 | Check linked root bindings and drawers | At 667 px the self-contained linked root resolved `data-layout=right` and `data-align=right`; the CDN root resolved `data-layout=left`. With Canvas-open on, Designer placed the 384 px panels at x=283 and x=0. Preview opened the same Right and Left drawers at those positions, reported both roots ready, and Escape closed the CDN drawer. |
| 8 | Compare the other placements | With presets off, Full-width and Overlay each measured x=0, width=667 in both Designer and Preview. Dropdown with Centre alignment measured x=141.5, width=384; Dropdown with Left alignment measured x=0, width=384. This covers all five layout modes on linked version 25 at 667 px. |
| 9 | Check phone behaviour and delivery | At 393 px, both linked menus reported ready, the self-contained Dropdown opened with 16 links, and document width matched the viewport. No image in either instance reported incomplete or zero natural width. The CDN candidate CSS and JavaScript at the exact `ddb83c79934914ef0f03f3f012ee2743154153f7` pin carried `sha384` integrity and reported loaded. Preview also logged Webflow Canvas `createRoot`, CSS-token-prefix, invalid Summary `class` and `CompilationError: Invalid source code` messages. The menu still worked. |
| 10 | Roll back the test site | Reset both linked instances to zero overrides, removed the two placements and uninstalled version 25. Uninstall left two detached component copies, 36 styles, 9 icons, 2 variable collections and 2 tag styles. Removed only those trial-created copies. Final readback showed no installed Library, active tag-style group, components or assets; the original 26 styles, original empty Base collection, four pages and empty trial Body remained. |

## Rollback boundary and remaining checks

Webflow automatically backed up the site before install and uninstall. A
whole-site restore to the fresh pre-trial backup was rejected by automatic
approval review because it would rewrite the entire site without a separate
confirmation for that specific action. I used narrower cleanup instead. The
review initially blocked deletion of the remaining `MWP Demo Theme` collection
because its name might describe pre-existing data. I compared its new local ID
`collection-7e30ae48-623b-44f0-8d64-4351911ec23c` and 22 variable names with
the source Library, and with the previous clean [rollback record](new-smashburger-version24-trial-2026-12-29.md#rollback-evidence),
which identifies a different copied ID removed in that trial. The targeted
deletion then completed. The two tag-style records were visibly referencing
that copied theme, so I removed them through Designer's Style selectors.

This is a structural and inventory rollback, not an assertion that every
Webflow internal timestamp or deleted-asset record matches the backup byte for
byte. The three comparison pages retained their earlier lastUpdated values;
only the named trial draft has a new edit timestamp. The target site's
`fullSiteCompiledAt` stayed at 15 October 2026, so this linked trial did not
publish it. `npm run check:release` passed after the trial; it checks local
source and distribution, not the Webflow import.

Version 25's Layout and Panel alignment bindings now have a clean linked
consumer check. A published linked version-25 comparison, a version-specific
linked stylesheet-only fallback, the Preview warning investigation, and a
human accessibility check remain separate. The shared catalogue still carries
the candidates' earlier “Unshared”/“do not share” descriptions and this version
has empty release notes; those labels should be corrected in a subsequent
reviewed Library update before a wider rollout. The Library revision is shared
but not pushed to any existing consumer. Acceptance remains Michael's.

A separate read-only check of the published Lite test clone's Designer at 393 px
confirmed its earlier colour discrepancy: Preview rendered the saved plum
Styled header, while Canvas rendered a white header. No clone content was changed.
