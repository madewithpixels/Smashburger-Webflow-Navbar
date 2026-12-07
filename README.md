# SmashBurger

SmashBurger is a CSS-first, Webflow-native replacement for the native Navbar component. It keeps one shared set of links for expanded and collapsed layouts, exposes useful choices as component properties, and uses JavaScript for progressive enhancement.

The canonical repository is `madewithpixels/Smashburger-Webflow-Navbar`; the working checkout is `/Users/michaelauty/Work on MacStudio/Smashburger-Webflow-Navbar`. The package is `smashburger-webflow-navbar`.

**Unreleased candidate:** maintained `src/`, `demo/index.html` and `candidate/` use the accepted `sb-nav` / `sb-nav-{role}` classes. Version `0.3.0-rc.1` identifies this class migration; it has no published tag or CDN release. `npm run build` writes only to `candidate/`. Do not install its illustrative CDN loader: its proposed tag URLs are not live, and release promotion to `/dist` is still gated.

The current local candidate inventory, hashes and release-gate results are recorded in the [12 November 2026 evidence pack](webflow/candidate-release-evidence-pack-2026-11-12.md). It is a checked local snapshot, not release approval or Webflow, browser, hosted or human/device verification.

**Library verification candidates:** isolated copies of both real Library editions retain their native properties, assets and five variants. `candidate/webflow/library/` contains their candidate-name CSS aliases and an exact, already-pushed commit pin for CDN verification. This pin is separate from the illustrative tag loader and is for authorised test rollout only. See [checks, backup and sharing limits](webflow/library-sb-nav-candidates-2026-10-15.md); no Library update has been shared.

The Library verification loader stays pinned to `ddb83c79934914ef0f03f3f012ee2743154153f7`. Its CSS and JavaScript integrity values are generated from that commit's raw local Git objects, with no network or current-source fallback. Missing objects stop the Library build with an explicit error. This older runtime **does not include the latest overlapping-overlay scroll-lock fix**; the current-source self-contained candidate does. The illustrative tag loader separately hashes current candidate output and remains uninstalled. `npm run test:candidate` checks both pinned assets and rejects deliberately mismatched hashes. See [the integrity repair and local checks](webflow/library-verification-integrity-2026-10-16.md).

**Released baseline:** v0.2.9 is the current stable distribution; the MWP and Voice Focus staging embeds use its exact versioned CDN files. The shared Library component remains a separate v0.2.6 install. The v0.2.6 tag and its already-published bytes remain immutable. Do not mix the stable release classes with the unreleased 0.3 candidate CSS. Runtime attributes, CSS variables, APIs/events, diagnostics and variant markers remain compatible; their `mwp-*` or `NavbarLight` names are intentional.

Run `npm run test:candidate` for the fresh candidate deliveries, `npm test` for source and legacy regression coverage, `npm run check:namespace` for class/hook and immutable-file checks, and `npm run check:dist` for candidate build reproducibility. See [the migration and repository record](webflow/canonical-rename-2026-10-15.md) for evidence, remaining gates and the class map.

Run `npm run check:release` for the complete local release-candidate gate. It rebuilds in a disposable copy, compares every candidate path and byte, checks protected v0.2.6 hashes, stable-file protection, retained runtime/API hooks, class namespace rules, Embed/Library JavaScript parity, loader contracts, Library CSS alias expansion, and the serial source/candidate test suite. It prints the package version, current commit, SHA-256 for every candidate artifact and the protected v0.2.6 baseline hashes. It does not modify candidate or released files and does not establish Webflow rollout or release readiness.

For a step-by-step map from release-workflow failures to local checks, including the limits of each result, see [release workflow troubleshooting](webflow/release-workflow-troubleshooting-2026-11-10.md).

The following installation instructions use the released v0.2.6 Library component and legacy `mwp-css-nav` / `mwp-css-nav_*` classes. Isolated sb-nav source-Library candidates are prepared, but no migrated Library update has been shared and linked consumers remain unverified. The future Lite clonable is not built or published. The links below are historical acceptance locations, not a fresh live check; see [the version-specific migration guide](webflow/migration-guide.md) and [current sharing gates](webflow/library-sb-nav-candidates-2026-10-15.md#sharing-gate-and-next-action).

Published acceptance builds:

- Source library: <https://mwp-component-library.webflow.io/smashburger-navbar>
- Clean Library installation: <https://smashburger-4b8f18.webflow.io/>
- Five-layout demo area: <https://smashburger-4b8f18.webflow.io/demo>

## Design constraints

- Visible structure is made from native Webflow elements.
- Links, submenu, submenu arrow, CTA, social/contact navigation and replaceable icon Images, backdrop, icon bars, settings and embed remain visible in Designer.
- The burger trigger hides the browser's disclosure marker so the native bars form the icon.
- Webflow classes remain editable for project-specific visual design.
- The shared CSS supplies neutral visual defaults for each collapsed layout, alongside functional state and motion behavior.
- Native `<details>`/`<summary>` plus CSS provide the no-script baseline.
- JavaScript adds state events, focus management, outside/link closing, inertness and scroll locking.

## Using the Webflow component

For cross-project installation, share the MWP Component Library with the destination site and insert `SmashBurger` or `SmashBurger CDN` from Webflow Libraries. This preserves component identity, all five variants, the complete property surface and replaceable icon bindings. Ordinary cross-site clipboard paste is only a flattened fallback: it transfers native elements and assets but does not preserve component properties or variants.

Insert `SmashBurger` or `SmashBurger CDN`, then select its collapse variant at the Base breakpoint:

- `Never`
- `Tablet`
- `Mobile landscape`
- `Mobile portrait`
- `Always`

The variant applies across the component instance. Do not choose a different variant at each responsive breakpoint unless an intentionally different instance configuration is required.

The test instance is left on `Tablet`, so it is expanded on Desktop and collapsed at Tablet and below.

`Never` deliberately preserves the expanded navigation at every width. At very narrow widths, the designer must ensure the chosen links fit, wrap the native inner/panel classes, or choose a collapsing variant; SmashBurger does not silently override that selection.

The live Webflow Canvas matrix has been checked for all five variants at Desktop, Tablet, Mobile landscape and Mobile portrait. Expanded variants keep the shared native panel visible; collapsed variants keep the burger and editable panel visible in their authoring layout. The published stylesheet and acceptance page were subsequently verified at both affected mobile widths, including keyboard open/Escape close, panel containment and zero page overflow.

### Component properties

| Group | Properties |
| --- | --- |
| Layout | Layout, Panel alignment, Panel width |
| Motion | Motion class, Opening duration, Closing duration, Distance, Easing, Item stagger, Icon duration, Submenu icon duration, Submenu icon easing, Submenu icon rotation |
| Trigger | Menu label, Show menu label, Icon lines, Show submenu arrows |
| Content | Show primary navigation, Show CTA, Show secondary navigation, Show socials, Show social labels, Show contact links, Show contact labels and Show backdrop; individual Facebook, Instagram, LinkedIn, TikTok, Threads, X, WhatsApp, Telephone and Email destinations, replaceable icon Images and visibility |
| Behavior | Focus first link, Close on outside click, Close on link click, Lock page scroll |

String values use CSS syntax where appropriate, for example `280ms`, `1.5rem`, `24rem` and `cubic-bezier(0.22, 1, 0.36, 1)`.

The native `Navbar Light settings` block mirrors values that the Webflow API cannot bind directly to custom attributes. In released v0.2.6, the Canvas helper hides the redundant settings inspector and script Embed placeholder bar; both remain selectable through the Navigator. The enhancement reads the retained settings and hides the block after initialisation in Preview/published runtime. Keep the settings subtree and Canvas helper after unlinking. See [the Canvas authoring record](webflow/canvas-authoring-fixture.md) and [v0.2.6 release verification](webflow/v0.2.6-release-verification.md).

### Styling and destination-project inheritance

The included Webflow styles are deliberately structural: layout, spacing, touch targets, burger geometry, panel grouping, borders and small radii. Brand and navigation classes set only a modest type scale, weight and spacing; they do not set a font family or fixed text colour. The installed component therefore inherits the destination project's font and colour from its body/link tag styles. The burger bars, panel borders and outlined CTA use `currentColor` and follow that inherited colour automatically.

This means the component can look intentionally plain in the library. For a released v0.2.6 integration, apply project-specific presentation through the existing native `mwp-css-nav_*` classes after unlinking; do not edit the delivery Embed or use `!important`. The legacy `v0.2.0` stylesheet had one cascade exception: its collapsed-panel placement and width selector tied a single Webflow class and won because the CDN loaded later. `v0.2.1` demotes panel display, placement, insets, alignment, width and transform-origin to zero-specificity fallbacks so the ordinary panel class can override them directly.

For the burger X, `--mwp-nav-icon-shift` is the line thickness plus the vertical gap between lines. The fallback default is `0.4375rem` (7 px at a 16 px root size), matching the original 2 px bars and 5 px gap. The two-line option uses half that shift. From `v0.2.4`, the enhancement measures the native bars and gap and sets `--mwp-nav-icon-auto-shift` before opening, so ordinary Webflow changes to either dimension retain a centred X. An explicit `--mwp-nav-icon-shift` still overrides the measured value; it is also the CSS-only fallback when JavaScript is unavailable.

### Replacing an existing Webflow Navbar

A live migration trial has confirmed that SmashBurger can replace an already styled and rearranged native Webflow Navbar without reproducing that Navbar's dropdown structure. The dependable workflow is to configure the Library instance first, unlink it, retain the functional data hooks and delivery Embed, then move project-specific presentation and utility links onto the native SmashBurger elements.

Released **v0.2.6 already supports enhanced wrapped-trigger opening**: the script sets the panel's `data-state`, and the open-state CSS can respond without an adjacent menu. The canonical no-script structure still requires `Menu details` and `Navigation panel` to be adjacent, direct children of `Navbar inner`; native CSS uses `[data-mwp-menu][open] + [data-mwp-panel]`. Keep those siblings and use Flex, Grid, spacing and normal classes for visual layout. Evidence: [released CSS](dist/navbar-light.css), [released script](dist/navbar-light.js) and the [structural contract and historical fixture limits](webflow/migration-guide.md#structural-contract-v026-and-retained-candidate-hooks). Maintained [candidate CSS](src/navbar-light.css) retains the same state/fallback hooks.

Released v0.2.6 also supports optional Dropdown and Full-width backdrops with root `data-backdrop="true"` or `"True"` and a retained, visible native Backdrop. This option does not itself lock scrolling; scroll locking is configured separately. See [the version-specific backdrop instructions and evidence](webflow/migration-guide.md#backdrop-behavior).

Existing fixed or sticky page content can also paint over an otherwise open panel. Give the SmashBurger root a deliberate stacking level above normal page content before changing overflow or containment. See [the Webflow migration guide](webflow/migration-guide.md) for the complete v0.2.6 checklist, Webflow-native element restrictions and accessibility checks. Use the existing [safe-editing guide](webflow/smashburger-lite-safe-editing.md) for native content and accessibility edits; its one-Base structure is specific to the future Lite draft, not the released five-variant Library component.

### MWP Component Library demo shell

The source site has a deliberately separate demo theme for presenting components. Its `MWP Demo Theme` variables, `mwp-site-*` classes and `mwp-home-*` classes style the library pages, not the SmashBurger component itself. SmashBurger does not reference those theme variables.

The native `/style-guide` page is both a visual reference and a class-retention page. It keeps the demo typography, semantic colours, layout primitives, buttons, pills and cards attached to real Canvas elements so Webflow's unused-class cleanup does not remove useful library-site styles. Project-specific presentation belongs on these host-page classes; portable component structure belongs on `mwp-css-nav_*`.

## Layout and motion presets

Version 0.2.5 adds a `Layout presets` switch (`data-presets="false"`) that removes the visual preset styling while keeping the structural layout, so a custom-designed site's own Webflow classes own the collapsed look. Version 0.2.3 gives each collapsed layout a usable default presentation. See [layout presets](webflow/layout-presets.md) for the five shapes and styling tokens. A linked Webflow Library site receives these defaults when its Library update is accepted.

Layouts:

- `dropdown`
- `full-width`
- `left`
- `right`
- `overlay`

Motion classes:

- `mwp-motion-dropdown`
- `mwp-motion-left`
- `mwp-motion-right`
- `mwp-motion-up`
- `mwp-motion-fade`
- `mwp-motion-none`
- `mwp-motion-custom`

`Custom` removes built-in panel transforms and transitions. State, ARIA, inertness, focus behavior and lifecycle events continue to work, leaving Webflow Interactions or GSAP free to own the visual animation.

Dropdown centering uses the independent CSS `translate` property, so Custom mode can leave the animation `transform` property entirely under Webflow Interactions or GSAP control.

## CSS baseline and progressive enhancement

| Capability | CSS/native | Enhancement script |
| --- | --- | --- |
| Selected collapse breakpoint | Yes, using Webflow's native variant marker | Observes breakpoint changes and synchronizes state |
| Open/close from trigger | Native `<details>` | Adds lifecycle state and accessibility links |
| Dropdown/slide/fade motion | Yes when its class/attribute is available | Applies property-bound configuration values |
| Escape close and focus return | Browser-dependent for native details | Yes |
| Outside/link close | No | Optional |
| Panel inertness | No | Yes |
| First-link focus | No | Optional |
| Drawer/overlay scroll lock | No | Optional/automatic |
| Lifecycle events and API | No | Yes |

The stylesheet-only fallback was verified in Webflow Preview with the script removed: the Tablet variant started closed and opened using the native summary trigger.

## Editing native content

The `Navigation panel` is the single source of links for desktop and collapsed layouts. Edit, reorder or duplicate its native Link elements normally. The current-page class continues to be applied by Webflow.

Collapsed panels use a functional grid so native panel children stack into usable rows. Nested submenu links use the same native grid stacking in expanded and collapsed layouts. The matching Webflow variant styles also place the visible panel below the brand/trigger row while editing at its collapse breakpoint.

The included submenu is a nested native `<details>` pattern. Duplicate the complete `Submenu details` element to add another. Its optional chevron is made from native Divs, uses no pseudo-elements, and follows `currentColor`; duration, easing and open-state rotation are editable properties.

The panel has two direct, independently styleable groups: `Primary navigation` first and `Secondary navigation` second. DOM order is the Tab and screen-reader order, so it matches the visual order in every layout (WCAG 2.4.3). Primary navigation contains a `Navigation links` wrapper followed by the CTA as its final child. Avoid reordering the groups visually with CSS `order`; move the native elements instead. The runtime CSS still sets `order: 0` / `order: 1` on collapsed Primary/Secondary so instances created before this change keep their visual layout, but their focus order still runs Secondary first until the groups are swapped natively. Secondary navigation contains a seven-link `Social links` wrapper followed by a two-link `Contact links` wrapper for Telephone and Email. This predictable nesting supports flex, grid, reordering and alignment changes without editing the enhancement Embed.

Every named entry keeps its native Webflow Link destination, replaceable icon Image and individual visibility toggle. `Show social labels` controls the seven native social label Divs; `Show contact labels` controls the Telephone and Email label Divs. Both controls leave their replaceable icons visible. The primary, CTA, secondary master, social and contact groups each have independent visibility properties. Webflow component properties cannot generate a repeatable list, so these named slots provide a useful default; duplicate or remove native links for a different set.

The supplied SVGs are stored as normal Webflow assets, so there is no runtime icon-CDN dependency and every Image can be replaced from the component properties. Brand defaults come from versioned Simple Icons assets except LinkedIn, which uses Font Awesome Free; Telephone and Email use Lucide. Respect each brand's usage guidelines. Simple Icons is distributed as CC0 with an explicit trademark/licensing disclaimer, Font Awesome Free Icons are CC BY 4.0, and Lucide is ISC-licensed.

In Designer, submenu links remain visible so they can be selected and styled. In Preview and published output, functional CSS restores native `<details>` behavior: a closed submenu list is removed from rendering and keyboard/screen-reader order until its summary is opened.

A component Slot was evaluated but not added: Webflow slots accept component instances rather than arbitrary native elements, which would make simple link editing more restrictive. Native panel regions remain the clearer default.

## Integration hooks

Stable selectors:

- `[data-mwp-navbar]`
- `[data-mwp-menu]`
- `[data-mwp-trigger]`
- `[data-mwp-panel]`
- `[data-mwp-item]`
- `[data-mwp-submenu]`
- `[data-mwp-submenu-icon]`
- `[data-mwp-backdrop]`

Runtime `data-state` values are `expanded`, `opening`, `open`, `closing` and `closed`.

Lifecycle events bubble from the root:

- `mwp-nav:open`
- `mwp-nav:opened`
- `mwp-nav:close`
- `mwp-nav:closed`

Programmatic controls are exposed on the root:

```js
const navbar = document.querySelector('[data-mwp-navbar]').mwpNavbarLight;
navbar.open({ focusFirst: true });
navbar.close({ focusTrigger: true });
navbar.toggle();
```

See [examples/gsap.js](examples/gsap.js) for a Custom-mode GSAP handoff and [examples/webflow-interactions.md](examples/webflow-interactions.md) for the Webflow Interactions setup and its event limitations.

## Local development

```text
npm install
npm test
npm run check
npm run build
npm run check:dist
```

Open [demo/index.html](demo/index.html) directly or through a local web server after `npm run build`. Its controls exercise the renamed candidate's layouts and motion choices. Build commands write self-contained, Canvas, browser and distribution files into `candidate/`; they leave released top-level files alone. `npm run check:dist` checks that this candidate rebuilds reproducibly. Version tags and release promotion remain separate steps.

`npm run check:dist` copies the existing candidate into a disposable temporary directory and rebuilds there, including the Library outputs. It exits 0 when paths and file bytes match. Stale, missing, added or removed output returns non-zero and lists the differing paths; a failed build returns its non-zero status (or 1 if terminated). Verification preserves the original candidate tree and bytes in every case, and removes its temporary copy on normal completion or a handled build failure. Authored candidate files are copied into the comparison, not regenerated. Symbolic links and other special entries are rejected before building to avoid writes through a link.

To refresh candidates deliberately, run `npm run build`, review the generated changes, then run `npm run check:dist` again. Build scripts default to `candidate/`; verification overrides the internal `SMASHBURGER_BUILD_OUTPUT_ROOT` for its child build only. Distribution source maps retain their normal candidate-relative paths, so moving the verification build does not change output bytes. Run the bounded matching/stale/failure fixtures with `node --test tests/check-dist.test.js`. See [the preservation checks and limits](webflow/candidate-reproducibility-2026-10-16.md).

The candidate includes the earlier unreleased stylesheet-failure and breakpoint/focus fixes. On 15 October 2026, `npm run test:candidate` passed all 53 delivery, namespace and demo checks with no pending tests. `npm test` passed 75 checks with 15 known legacy-delivery checks marked TODO; those defects remain in the immutable v0.2.6 outputs. These are local automated results. A fresh native Webflow fixture has also passed [staging checks](webflow/new-smashburger-test-2026-10-15.md); existing Library upgrades, human/device accessibility and clone upgrade/rollback remain open. See [the candidate record](webflow/canonical-rename-2026-10-15.md).

Both test commands now discover the complete test set, including `tests/navbar-light.test.js`, and run files one at a time to avoid contention against existing timeouts. Ordinary `npm test` executes known immutable v0.2.6 limitations as labelled TODOs. The same assertions remain mandatory for source and fresh candidate deliveries; candidate runs must have no TODOs. See [the 16 October test-gate repair and results](webflow/test-gate-repair-2026-10-16.md).

## Optional CDN distribution

The CDN route uses exact semantic-version GitHub tags through jsDelivr. The `v0.2.9` production files are:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/madewithpixels/Smashburger-Webflow-Navbar@v0.2.9/dist/navbar-light.min.css">
<script defer src="https://cdn.jsdelivr.net/gh/madewithpixels/Smashburger-Webflow-Navbar@v0.2.9/dist/navbar-light.js"></script>
```

Never use `latest`, a branch name or a version range in a production Webflow project. Exact jsDelivr versions are permanently cached, so a correction must receive a new version and tag. The generated [webflow/navbar-light-cdn-loader.html](webflow/navbar-light-cdn-loader.html) includes the exact URLs, SHA-384 integrity values, a readable runtime version and load/error state on the native link/script elements. A failed asset dispatches `mwp-navbar-light:cdn-error` and logs a diagnostic without hiding the native navigation content.

The `v0.2.9` build keeps the v0.2.8 synthetic-resize fix and uses an explicit JavaScript file URL so jsDelivr serves the exact bytes used by Subresource Integrity. The `v0.2.8` build ignores synthetic resize events so page scripts and scroll locking cannot close an open menu; real browser resize and breakpoint changes are still handled. The `v0.2.7` build ignores same-breakpoint resizes. The `v0.2.6` build keeps the Overlay trigger in its authored header position throughout opening, open and closing states. The `v0.2.5` build adds the `Layout presets` switch. The `v0.2.4` build fixes the reduced-motion panel/item duration cascade, measures the native burger bars so the open X stays centred, recognises current and namespaced Webflow variant markers, and accepts Webflow's capitalised `True` for `Show backdrop`. `v0.2.3` added neutral layouts and timed custom motion. Sites pinned to earlier versions keep their files until their exact CDN URLs are updated.

Sites with a Content Security Policy must allow `https://cdn.jsdelivr.net` in `style-src` and `script-src`. The loader's inline diagnostic handlers also need the site's permitted inline-handler policy; blocking those handlers suppresses the custom diagnostic but does not itself block the external CSS or JavaScript. The CDN necessarily receives ordinary request metadata needed to serve the files. Use the self-contained Embed or self-hosted files when third-party requests or the required CSP allowances are unsuitable.

### Switching delivery without rebuilding the navigation

Choose the Embed that matches the component already installed. The shared Library component is still the **v0.2.6 legacy-class version**; v0.2.9 is the **current stable distribution** used by the MWP and Voice Focus staging embeds. These releases have different delivery files. Keep each version's classes and Embed together. The `src/` and `candidate/` outputs are unreleased sb-nav work; their illustrative tag loader is not an upgrade to install. The separate exact-commit Library verification loader is a test candidate, not either released version, and remains subject to [the candidate sharing and rollout gates](webflow/library-sb-nav-candidates-2026-10-15.md#sharing-gate-and-next-action).

The native Webflow structure and component properties are independent of the delivery choice. Change only the Canvas-visible delivery Embed; do not recreate the Brand, trigger, panel, links, wrappers, settings or backdrop.

- **For an existing v0.2.6 Library install:** copy the [self-contained Embed from the v0.2.6 tag](https://github.com/madewithpixels/Smashburger-Webflow-Navbar/blob/v0.2.6/webflow/navbar-light-embed.html), or the [v0.2.6 CDN loader](https://github.com/madewithpixels/Smashburger-Webflow-Navbar/blob/v0.2.6/webflow/navbar-light-cdn-loader.html). Those tagged files identify version 0.2.6 and use its exact tagged delivery files. Do not use the unversioned files below for this install; they are now v0.2.9.
- **For the current stable v0.2.9 distribution:** use [webflow/navbar-light-embed.html](webflow/navbar-light-embed.html) for self-contained delivery, or [webflow/navbar-light-cdn-loader.html](webflow/navbar-light-cdn-loader.html) for the pinned CDN. The CDN loader uses `dist/navbar-light.min.css` and the exact `dist/navbar-light.js` URL whose bytes its JavaScript Subresource Integrity value covers.
- **Self-hosted:** upload or serve the matching `dist/navbar-light.min.css` and `dist/navbar-light.min.js`, then change only the two URLs in the CDN-shaped Embed. Keep the version markers, load/error state and diagnostic handlers; generate new integrity values whenever the bytes or origin change.

Never leave two delivery Embeds active. After switching, publish and verify `data-mwp-ready="true"`, the hidden runtime settings block, the expected asset requests and native open/close fallback. In a shared Library installation, make the Embed change in a versioned source component and apply the Library update; the future Designer Extension will automate this safely.

SmashBurger is released under the [MIT License](LICENSE), copyright © 2026 madewithpixels. The repository remains `private: true` as an npm package; npm publication remains outside this migration.

In the historical v0.2.0 test setup, `Navbar Light CDN` contained the generated loader on `/navbar-light-cdn`, while `Navbar Light` on `/navbar-light` retained the self-contained Embed. These are historical fixture names, not the current candidate installation route.

Historical browser verification covered all 35 layout/motion combinations, all five collapse choices at the four core Webflow widths, all three dropdown alignments and every centered motion preset. The published `v0.2.0` acceptance build has also been verified at Desktop and Tablet in both delivery modes: nine icon links and their destinations render, all Images load, submenu arrows rotate using the bound duration, nested and outer Escape restore focus, configuration hides only after initialization, and neither page produces horizontal overflow.

The dedicated `Smashburger` clean-install site passed the historical POC release check at 1280px, 984px, 767px and 393px. The Library-installed Tablet variant expands on Desktop, collapses below 991px, keeps zero horizontal overflow, loads all nine remapped icons, initializes both pinned CDN assets with their exact SRI metadata and hides the settings inspector only after `data-mwp-ready="true"`. A cache-bypassed download confirmed that both jsDelivr files are byte-identical to the committed release. Nested and outer Escape restore focus in two stages; closed panels use matching `aria-hidden` and `inert` state. The automated suite also exercises reduced-motion timing and CDN error diagnostics while confirming native fallback content remains present. The first linked-Library upgrade to `v0.2.1` was then accepted and published without unlinking; Tablet Preview reconfirmed contained panel geometry, ARIA/inert state, Escape close and trigger focus return. See [webflow/smashburger-poc-acceptance.md](webflow/smashburger-poc-acceptance.md).

The historical published Tablet variant passed a macOS VoiceOver keyboard-and-spoken-output check. VoiceOver announced the navigation trigger as collapsed and expanded, skipped the closed nested submenu, announced `Company` and `Team` only after `More` opened, returned focus to collapsed `More` on the first Escape, and returned focus to the collapsed navigation trigger on the second Escape. That result is not a fresh sb-nav candidate accessibility check. Windows NVDA verification remains outstanding.

## Repository map

```text
.
├── README.md
├── todo.md
├── candidate/  # unreleased generated output; never install its CDN loader
├── compatibility/  # immutable-file hashes and retained runtime contracts
├── dist  # current stable v0.2.9 distribution; v0.2.6 stays in its immutable tag
│   ├── navbar-light.css
│   ├── navbar-light.js
│   └── minified files and source maps
├── demo/index.html
├── demo/navbar-light.browser.js
├── examples
│   ├── gsap.js
│   └── webflow-interactions.md
├── scripts/build-webflow-embed.mjs
├── scripts/build-dist.mjs
├── scripts/build-cdn-loader.mjs
├── src
│   ├── navbar-light.css
│   └── navbar-light.js
├── tests/navbar-light.test.js
└── webflow
    ├── component-map.md
    ├── copy-paste-test.md
    ├── migration-guide.md
    ├── navbar-light-cdn-loader.html  # current stable v0.2.9
    └── navbar-light-embed.html  # current stable v0.2.9
```

The shared Library remains on v0.2.6. Its matching [tagged self-contained Embed](https://github.com/madewithpixels/Smashburger-Webflow-Navbar/blob/v0.2.6/webflow/navbar-light-embed.html) and [tagged CDN loader](https://github.com/madewithpixels/Smashburger-Webflow-Navbar/blob/v0.2.6/webflow/navbar-light-cdn-loader.html) are preserved with that release; the top-level files and `dist/` are v0.2.9. `candidate/` is unreleased and is not an installation choice.

## Webflow testing safety

Before structural changes, create a Webflow backup. The obsolete `CSS Navbar — Details` test component has been removed; `Navbar Light` remains the sole acceptance component on its page, while the optional CDN edition is isolated on a separate page. Publishing remains a deliberate user-controlled release step.

When testing an unlinked Library instance, do not use MCP name-only style replacement if imported and local selectors share the same Designer name. The current element-style action cannot distinguish those records by style ID or Library scope. Use the verified Designer cleanup workflow from [webflow/migration-guide.md](webflow/migration-guide.md), and confirm the actual element classes after every batch.

See [ROADMAP.md](ROADMAP.md) for the current plan (the original [todo.md](todo.md) is historical context), the future explicit version-upgrade/rollback exercise and the remaining Windows NVDA verification.
