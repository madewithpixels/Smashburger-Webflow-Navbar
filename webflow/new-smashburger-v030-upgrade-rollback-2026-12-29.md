# New Smashburger Test v0.3.0 CDN upgrade and rollback

29 December 2026 · Codex · R-115, R-121, R-125, R-150, R-269

**Result:** The published v0.3.0 CDN release passed the upgrade in Webflow Preview. Restoring the saved v0.2.9 version reproduced the original Preview result. The temporary fixture was then removed from the draft, and all four pages matched their starting state. The site's publication timestamp is still `2026-10-15T18:45:54.995Z`. The pending Library update remains unshared.

## Scope and starting state

Michael requested the trial on **New Smashburger Test**. It used the [existing unpublished trial draft](https://new-smashburger-test.design.webflow.com/?pageId=6b32f40b7f45d504526a65d8), whose Body `6b32f40b7f45d504526a65de` and head and footer were empty. D-024 applies to the named disposable site. The three existing comparison pages and site-wide settings were read for comparison.

The fixture used the native `<details>` menu from the archived v0.2.9 demo, its authored CSS, a fixture-specific accent and responsive spacing, and a tagged CDN loader. The trial wrote only the draft's footer. The switch used the documented class mapping on 18 class tokens and paired the new classes and author selectors with the released v0.3.0 stylesheet and JavaScript. It retained 37 HTML elements, 15 links including the brand, and their order, destinations and names. The two releases used their original exact URLs and integrity values.

| Phase | Saved footer SHA-256 | Saved readback |
| --- | --- | --- |
| v0.2.9 baseline | `fe96e5fe2192747549c51454149a1097ddd4e8b5851a1ae7621bbbea3dac5f2e` | Exact match to the 31,583-character trial footer. |
| v0.3.0 upgrade | `6f157a52f740d084b84f8e870a5bb2bd1eac9ba9cf2df4be21e5fef4b5ef0295` | Exact match to the 31,392-character trial footer. |
| v0.2.9 rollback | `fe96e5fe2192747549c51454149a1097ddd4e8b5851a1ae7621bbbea3dac5f2e` | Byte-for-byte match to the original trial footer. |

## Rendered checks in Webflow Preview

- **v0.2.9 baseline.** Chrome loaded both tagged assets with integrity checking, and the menu reported ready. At 667 CSS px Space opened the legacy Grid panel, Tab reached a panel link, and Enter opened More. The first Escape closed More and focused its trigger. The second closed the menu, made the panel inert and returned focus to Menu.
- **v0.3.0 upgrade.** The menu had the new `sb-nav` classes alongside the same authored classes. The [released stylesheet and readable JavaScript](v0.3.0-release-verification.md#cdn-readback) both reported `loaded` with their exact release integrity values. The 14 panel links matched the v0.2.9 runtime in order, destination and accessible naming. The authored accent and 8 px mobile gap survived. The archive's authored layout uses full-width panels at 667 px. The default open panel was 178 px tall, compared with 380 px for v0.2.9.
- **All layouts and widths.** Dropdown, Full-width, Left, Right and Overlay passed the keyboard cycle at 667 px. The default layout also passed at 393 px. No horizontal overflow was measured. At 1990 px the links were expanded in the authored Flex panel, which kept its 12 px desktop gap.
- **CSS alone.** The v0.3.0 stylesheet stayed in the draft while the SmashBurger script and trial controls script were omitted. In Preview at 667 px the closed panel was hidden, Space opened native Details, Tab reached a panel link and Enter closed it again. The CSS readiness value was `1`, and the script ready flag was absent.
- **v0.2.9 rollback.** After reopening Preview at 667 px, both original assets reported `loaded`. Classes, panel links, authored accent, Grid layout, 8 px gap and `0, 80 · 667 × 380` panel geometry matched the first run. The keyboard cycle, nested Escape and focus return matched as well.
- **Console.** The known generic Webflow Preview compilation error appeared again. Both versioned assets loaded and initialised successfully. There were no CDN load or integrity errors from these checks.

## Final saved-state comparison

After the v0.2.9 check, the trial footer was returned to its original empty value. Fresh reads matched all four page trees and 106 element settings. Page metadata matched after excluding save timestamps. Freeform and applied code across the site and pages matched, and the registered-script list was empty. The final inventory showed the expected 26 local style definitions by ID, the original base variable collection, and zero installed Libraries, Library tag styles, components, assets or interactions. No style declarations were written. Preview showed the empty trial and the original Home opened with Space and returned focus on Escape at 667 px.

The focused local migration and rollback checks passed nine of nine.

This trial covers the released CDN switch using native HTML in the draft footer and the rendered outcome in Preview. A linked Webflow Library update and production-site rollout require their own trials and authorisation.
