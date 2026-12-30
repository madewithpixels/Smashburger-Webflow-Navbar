# SmashBurger Lite: safe editing

Editing guidance for the [published Lite Read Me](https://b545-smashburger-test.webflow.io/lite-read-me); the [public release record](smashburger-lite-public-release-2026-12-29.md) identifies the source site and checked routes.
Lite uses one native Base and the released v0.3.0 files. Its authored classes
follow the `sb-nav` and `sb-nav-{role}` mapping Michael accepted under D-012 on
15 October 2026. Existing projects on v0.2.6 retain their own classes and loader.
The 0.3.0-rc.1 loader is unreleased review material and not an installation instruction.

## Safe changes

- Edit link text and destinations, and style the existing native elements with
  their Webflow classes.
- Keep the one native navigation tree; it serves desktop and collapsed layouts.
- Keep the single Base structure. Do not add collapse variants as a styling
  shortcut or duplicate the links for desktop and mobile.
- Retain the supplied v0.3.0 Embed and its integrity values. Update the URL
  and integrity value for each file together if you later upgrade Lite.

## Keep the functional structure

In Lite, `[data-mwp-navbar]` marks the `.sb-nav` root. `[data-mwp-menu]` marks
the native `.sb-nav-menu` `<details>` element and `[data-mwp-trigger]` marks
its `.sb-nav-summary` `<summary>` trigger. `[data-mwp-panel]` marks the
`.sb-nav-panel`. Keep the menu and panel as adjacent direct children of
`.sb-nav-inner`. The CSS-only open state depends on that relationship.

Do not rename, remove, duplicate or move these functional hooks. Do not replace
the native `<details>`/`<summary>` menu with Webflow's Menu Button, a separate
button or a clickable Div; the runtime and CSS fallback expect the native
disclosure. Do not put a button inside `<summary>`: the summary is already the
disclosure control. If making a structural change, treat it as a rebuild and
verify the result against the selected released runtime.

## Accessibility and stacking

- Give the menu trigger a clear accessible name. If its visible label is hidden,
  preserve an accessible name.
- Give each icon-only link a specific accessible name, such as “Email us”. Hide
  decorative icons from assistive technology.
- Keep visible keyboard focus styles on the trigger and links.
- Do not set runtime-managed `aria-expanded`, `aria-hidden` or `inert` states in
  Designer. The script updates these for the enhanced menu. Without JavaScript,
  native disclosure open/close remains available; scripted Escape, focus return,
  ARIA updates and inertness do not.
- Keep the backdrop within the navigation root and behind the panel. If fixed or
  sticky page content paints over an open menu, check stacking contexts and set
  a deliberate root stacking level. Do not hide overflow or add broad
  containment without checking their effect on the panel.
- Keep link DOM order aligned with the visual order. Primary links precede
  secondary links.

## Removing a duplicate header

Before removing either header, compare its links and destinations, accessible
names, responsive behavior and role on the page. Keep the intended single
navigation landmark, remove the other instance, then check the remaining header
at Desktop, Tablet, Mobile landscape and Mobile portrait, including open and
closed menu states and keyboard focus.

## Checking the version

When upgrading Lite, compare the Embed's CDN URLs, version markers, integrity
hashes and `crossorigin` attributes with the selected release. Then repeat the
four breakpoint checks with the script and the native fallback test with only
the stylesheet. For an existing project, follow its current classes and exact
pinned runtime together.
