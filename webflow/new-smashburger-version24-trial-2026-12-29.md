# New Smashburger Test — version 24 clean install and rollback

29 December 2026 · Codex · R-115, R-121, R-126, R-137, R-150, R-155, R-268, R-269, R-272

**Follow-up:** The [linked CSS-only repeat trial](new-smashburger-version24-css-only-2026-12-29.md) verified both styles at 667 px and restored the same checkpoint.

Installed the already-shared MWP Component Library `24.0.0-rc.0` on New Smashburger Test, exercised both linked SmashBurger editions and restored the prepared site checkpoint exactly. Webflow's uninstall removed the Library and its active tag-style group. It also detached several imported resources into local copies. Removing those trial-created copies was necessary to complete the rollback.

The [trial page](https://new-smashburger-test.design.webflow.com/?pageId=6b32f40b7f45d504526a65d8) is back to its empty draft Body. The pending two-component update remains unshared and the release unpublished. The source Library is still on version 24 with its original six installations. The source and target site publication timestamps match their before values.

## Thirty work items

| # | Work | Evidence |
| --- | --- | --- |
| 1 | Lock the target to the prepared test site | Verified New Smashburger Test's site ID, all four pages and the empty named trial draft against the [preparation record](new-smashburger-install-rollback-prep-2026-12-28.md). |
| 2 | Verify the clean install baseline | The target had zero Library installs, tag styles, local components or assets. Its 26 style records were local. |
| 3 | Refresh the exact install review | Webflow returned a first install for version `24.0.0-rc.0`, with 45 resources and no conflicts. The release note describes the Cookie Consent wording change. |
| 4 | Install the existing version | Webflow's install task reached `finished`, and the target listed the exact installed version ID `6b2ef03a86fbc878647cd50b`. |
| 5 | Verify the available catalogue | All eight reviewed components appeared as version-scoped Library resources. Both SmashBurger candidate IDs matched the reviewed edition IDs. |
| 6 | Verify installation-wide tag styles | Both imported tag-style records were present, and the Library's tag-style group was active. |
| 7 | Check the asset and variable inventory | Saw all nine Library icon entries and two additional variable collections. The original base collection remained present. |
| 8 | Import only the two edition definitions | Webflow mapped the two source component IDs to separate linked component IDs on the test site. |
| 9 | Place the two linked instances on the trial draft | Placed one self-contained and one CDN instance as children of the dedicated Body. Both resolved to the expected linked definition. |
| 10 | Compare edition metadata and defaults | Each linked definition reported one instance, 60 properties and five collapse variants. Both started in Mobile landscape with Dropdown, right alignment and Canvas-open off. |
| 11 | Verify icon references at the instance level | Both sets of properties referred to the same nine copied local asset IDs. Asset inventory showed nine Library entries plus nine materialised copies. |
| 12 | Audit local-versus-imported styles | All 26 local style records matched their before values. Import introduced 36 component styles alongside the two tag styles, with 26 display-name overlaps. |
| 13 | Exercise the style-target guard against a real collision | The checker rejected the live exact-name `sb-nav-panel` lookup. The two selectors and IDs are listed below. |
| 14 | Re-read the three original pages during installation | All 135 nodes and 105 settings records still matched the before capture, including the nine original Embeds. |
| 15 | Check expanded Designer rendering | At 1535 px both linked candidate panels were in flow, showed 16 links each and stayed within the page width. |
| 16 | Check how version 24 carries instance settings | At 667 px the settings inspector showed Right and Left as selected. Both Designer roots lacked the Layout and alignment attributes, so their open Canvas panels remained in flow. |
| 17 | Verify the self-contained Right drawer | Its open Preview panel was fixed at x=283, width 384 at 667 px. Space opened it and Escape restored focus. |
| 18 | Verify the CDN Left drawer | Its open Preview panel was fixed at x=0, width 384 at 667 px. Enter opened it and Escape restored focus, with presets off. |
| 19 | Verify closed and open accessibility state | Both drawers changed `aria-expanded` from false to true and removed the panel's `inert` state when open. Escape restored both values. |
| 20 | Verify real Preview icon delivery | All nine images in each open drawer were complete and had a non-zero natural width. |
| 21 | Check nested Escape and focus | Space opened the self-contained submenu. Escape closed only the submenu and focused More. A second Escape closed the outer menu and focused Menu. |
| 22 | Verify the saved CDN loader in the rendered page | Preview showed the pinned CSS and JavaScript URLs and integrity attributes. The CDN menu reached ready, open and closed states. |
| 23 | Check Full-width and Overlay with presets off | Both Preview panels spanned 667 px. Full-width opened below the bar; Overlay filled the viewport. Their Canvas panels remained in flow on this version. |
| 24 | Verify both Dropdown alignment overrides | The self-contained panel centred at x=141.5 px, and the CDN panel aligned left at x=0. Both were 384 px wide and closed with focus return. |
| 25 | Check phone containment and Tablet collapse | At 393 px Full-width and Overlay stayed within the viewport. At 820 px the selected self-contained Tablet variant collapsed, while the CDN base Mobile landscape variant stayed expanded. Canvas-open off hid both collapsed panels at 667 px. |
| 26 | Exercise the native fallback control | Preview with custom code disabled had no runtime ready flag. Each native Details changed closed → open → closed with Space. The panels stayed visible in that control, leaving CSS-only presentation for the linked editions unverified. |
| 27 | Restore instance values before removing placements | Both resets matched all 60 original values and override flags, including the Tablet selection. Removed only the two recorded trial instances and read the empty Body back. |
| 28 | Uninstall version 24 and identify detached resources | Webflow finished uninstalling. The Library and active tag-style group were gone. The inventory still contained two component definitions, 38 styles, nine icons and two variable collections with 26 variables. |
| 29 | Remove the trial residue and verify exact rollback | Removed the two unused detached definitions, the 38 trial styles, the nine copied icons and the two copied collections. Recaptured the four pages, 106 settings records and 182 breakpoint declarations. The restored fingerprint matched byte for byte. |
| 30 | Recheck the original runtime and release gates | Home Preview worked at 667 px after rollback. The local release gate recorded 706 passes, zero failures and 15 expected legacy TODOs. The rollback regression now tests leftover copies after a successful uninstall. The two-item sharing review remained unchanged. |

## Linked Preview measurements

| Edition and setting | Designer at 667 px | Open Preview x / width at 667 px |
| --- | --- | --- |
| Self-contained Right | In flow | 283 / 384 |
| CDN Left | In flow | 0 / 384 |
| Self-contained Full-width | In flow | 0 / 667 |
| CDN Overlay | In flow | 0 / 667 |
| Self-contained Dropdown, centre | Hidden with Canvas-open off | 141.5 / 384 |
| CDN Dropdown, left | Hidden with Canvas-open off | 0 / 384 |

The CDN requests were `navbar-light.min.css` and `navbar-light.min.js` at `ddb83c79934914ef0f03f3f012ee2743154153f7`. The working menu and rendered request markup establish the Preview behaviour. The [earlier exact-byte and integrity check](library-sharing-review-2026-12-28.md#source-comparison) identifies the pinned files separately. Preview still logged Webflow's generic `CompilationError: Invalid source code` while the linked menus worked. The structured connector exposed the linked property definitions and origins, but reported that reading a linked component root through its element-tree endpoint is unsupported.

## Rollback evidence

The [residue and cleanup record](evidence/new-smashburger-version24-rollback-2026-12-29.json) lists the exact local IDs observed after uninstall. The two collections were `Base collection-2` with four variables and `MWP Demo Theme` with 22. Webflow had detached both collections and the two candidate definitions. The 38 styles were 36 component styles and the copied `a` and `body` tag records. The nine icon removals were asset soft deletes. The original `Base collection` remained empty.

The collision check compared local `19b61b63-f568-ba1c-cb76-980bda314d5c` (`.sb-nav-panel`) with imported `06c5524f-9ad6-3ae4-724a-6d0de6a89033` (`.mwp-component-library--sb-nav-panel`). After uninstall, the detached counterpart became `sb-nav-panel 2` with a different ID. Cleanup was scoped to the added records. The original local style kept its ID and declarations.

The [prepared fingerprint](evidence/new-smashburger-rollback-baseline-2026-12-28.json) and the independently captured restored fingerprint both have SHA-256 `44396142e59da6828fcb27418cba3e66b6c2b6600c3f4bf408938cfb4d5702f8`. The restored site has no installed Library, local components, assets, asset folders or tag-style group. All four pages and the eight checked site inventory groups match. Home Preview at 667 px opened the Dropdown with Space and returned focus on Escape. No site restore was required.

Any trial of the pending update needs its own version-specific install review and fresh verification. The post-uninstall inventory check is part of rollback even when Webflow reports success. The approved install and rollback in this record cover the already-shared version 24; Michael's release Acceptance remains pending.
