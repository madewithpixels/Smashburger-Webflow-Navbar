# Library sharing review and consumer checks

28 December 2026 · Codex · R-121, R-125, R-126, R-137, R-155

The [current Webflow sharing review](evidence/library-share-review-2026-12-28.json) contains exactly two rows. Both are changed components. Webflow reported zero additions, removals, conflicts or invalid items. This is a pending update to the existing MWP Component Library. It remains unshared, and the SmashBurger release remains unpublished.

| Resource | Status | Source definition |
| --- | --- | --- |
| SmashBurger 0.3.0-rc.1 candidate | Changed | `f5b0a303-de0f-3ff8-adbe-6369ae720de8` |
| SmashBurger CDN 0.3.0-rc.1 candidate | Changed | `6dc7881f-30d8-cf8a-c2c5-1efdfa57f459` |

The [15 October review](evidence/library-sb-nav-sharing-scope-2026-10-15.json) had both candidates as Added and marked SmashBurger, SmashBurger CDN and SmashBurger CDN Unlink Trial as Changed. Those three rows are absent today. Both candidate IDs already appear in the latest published Library catalogue. The latest Library version is `24.0.0-rc.0`, published 25 December 2026 at 22:37 UTC with a Cookie Consent change. Auto-install is off. This batch generated changelogs and read source settings. The Library version, six installed versions and four checked site publication timestamps matched their before values after the work.

## Ten work items

| # | Work | Result |
| --- | --- | --- |
| 1 | Generate the exact pending sharing review | Read Webflow's completed review and saved the two Changed rows and empty invalid list. |
| 2 | Reconcile the earlier review and published distribution | Compared the October five-row review with today's two rows. Confirmed both candidate IDs already exist in Library version 24, and inventoried the six existing installations and their versions. |
| 3 | Audit both source editions for additional changes | Compared all 214 native settings records against October. Verified the four component trees, properties and variants, and compared the exact saved Embeds and CDN integrity values. |
| 4 | Prepare the clean consumer check | Generated the fresh-install review for New Smashburger Test. It contains 45 resources. Read back its three existing native pages, two of them drafts. |
| 5 | Prepare the Smashburger linked update check | Generated the version 20 to 24 review. It would add four components. Located the legacy linked CDN menu on Home and /demo, and recorded the existing tag-style setting. |
| 6 | Check the disposable staging upgrade path | Generated the version 23 to 24 review. Its sole change is Cookie Consent. Inspected the saved Home baseline and recorded the active tag-style setting. |
| 7 | Verify rollback points and current page scope | Read the latest available backups for all three destinations and compared their coverage with the saved pages. Identified where a fresh backup would be needed for a later authorised trial. |
| 8 | Repair the October evidence checker | Pinned its Embed comparisons to the exact Git commit that recorded the October capture. The check now passes against that capture even after subsequent candidate rebuilds. |
| 9 | Add a repeatable exact-scope check | The same script can check a saved Webflow review against the two expected component IDs and their Changed state. It passed the captured review and a reordered copy, and rejected nine altered reviews. |
| 10 | Run the local release gate and seal the evidence | 705 passed, zero failed and 15 expected legacy TODOs. Confirmed the version and publication timestamps again after the audit. |

## Source comparison

Both candidates and the two released source editions each match the October tree inventory of 144 nodes, their exact 60 property definitions and five variants. The audit compared tree IDs, order, native element types, child counts and attached class names. The unlink trial still has 59 properties and one variant.

Across the 214 candidate settings records, the differences were the two added root bindings per edition, three updated Embed bodies, and a `loading: lazy` field on the nine images per edition. The same lazy-loading field was present on all 18 released-source image controls. October's settings capture omitted the field. The data establishes what today's connector reports. The reason it was omitted in the October capture is unknown. All candidate image bindings match October.

The self-contained Embed and both Canvas helpers match the generated files in this checkout. The saved CDN runtime Embed matches the October capture. The integrity attributes on its minified CSS and JavaScript both match the bytes at `ddb83c79934914ef0f03f3f012ee2743154153f7` in local Git. This audit checked the saved code and pinned bytes. Browser delivery from the linked draft was last checked in the [Layout verification](library-layout-binding-2026-12-28.md).

## Consumer exposure and exact update previews

| Existing destination | Installed Library version |
| --- | --- |
| Smashburger, Lattice, madewithpixels | `20.0.0-rc.0` |
| SB Unlink Clean Trial, Voice Focus | `21.0.0-rc.0` |
| Disposable SB test site | `23.0.0-rc.0` |

All six were behind version 24 and had no Library task in flight when read back. The consumer reviews below use the already-published version 24. A future check of a newly shared version would need to use that version's own changelog.

| Destination | Version 24 preview | Saved baseline |
| --- | --- | --- |
| [New Smashburger Test](https://new-smashburger-test.design.webflow.com/) | Fresh install. 8 components, 26 variables, 9 assets and 2 tag styles (`a` and `body`). The install preview defaults to activating the tag styles and reported no cloning acknowledgement required. | Home and both verification drafts have one native `sb-nav` root each, with 45 nodes per page. There is no Library install or installed tag style. |
| [Smashburger](https://smashburger-4b8f18.design.webflow.com/) | Update from version 20. Adds MWP Cookie Consent, both SmashBurger candidates and SmashBurger CDN Unlink Trial. | Home and /demo each contain a linked legacy SmashBurger CDN menu, with 2 and 3 overrides respectively. MWP Component Library tag styles are inactive. |
| [Disposable SB test site](https://disposable-sb-test-site.design.webflow.com/) | Update from version 23. Changes MWP Cookie Consent only. | The saved Home tree exposes three native menu roots. The installed Library tag styles are active. |

The eight components in the clean-install preview are Breakpoints Widget, Faulty Terminal BG, MWP Cookie Consent, SmashBurger, SmashBurger CDN, SmashBurger CDN Unlink Trial and both versioned candidates. The install preview requires the published **version ID** `6b2ef03a86fbc878647cd50b`. The Library profile ID identifies the shared Library across versions.

## Rollback baseline

| Destination | Newest available backup | Coverage and check |
| --- | --- | --- |
| New Smashburger Test | `6b32df1b26d8c4c42b44d886`, 28 Dec 22:13 UTC | Three pages, 135 nodes, 26 styles, zero component definitions. Current page counts agree. The site reports a later save, so the backup remains historical. |
| Smashburger | `6ad0f88eff1feb086f6cae89`, 15 Oct 16:00 UTC | Ten pages in the backup versus nine listed now. A fresh snapshot is needed before a later structural trial on this site. |
| Disposable SB test site | `6b3146be151b842fabb3e9bd`, 27 Dec 17:11 UTC | Two pages, 370 nodes and 174 styles. The current site has two pages and a save after the backup. |

For the next authorised consumer trial, capture the exact version's install preview, preserve the test site's native pages as a comparison, and record the installed version and both tag styles before testing the linked instances. A consumer install, unlink or restore remains a separate operation. No consumer change was performed in this batch.

## Reproduce the local comparisons

Run `node scripts/check-webflow-library-candidate.mjs webflow/evidence/library-share-review-2026-12-28.json` from this checkout. The script checks the October snapshots against Git commit `11a1e2a32bc7e3e20a64aba190d7dc87c4dd909b` and checks the saved review without contacting Webflow. Rejection cases covered an extra resource, a missing edition, a duplicate, a different state, a conflicting row, an invalid item, separately listed conflicts, a pending review and a first share. The current [Library binding verification](library-layout-binding-2026-12-28.md) records the rendered checks separately.

Acceptance remains pending. The pending update, matching consumer trial and semantic release still await separate approval.
