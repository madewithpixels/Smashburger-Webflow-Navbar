# SmashBurger 0.3.0: release notes and upgrade guide

Use the [v0.3.0 Embed](navbar-light-embed.html) or the [exact v0.3.0 CDN loader](navbar-light-cdn-loader.html) for the released native `sb-nav` menu. The [Disposable SB staging record](disposable-staging-release-candidate-2026-12-29.md) covers layout, keyboard and physical iPad verification. The two updated Webflow Library editions are shared in version 25 with auto-install off; existing consumers have not been updated. Their [linked test and rollback](library-version25-linked-trial-2026-12-30.md) are separate from this direct-Embed upgrade.

## Release notes

### Breaking changes

- **Class names change** from `mwp-css-nav` / `mwp-css-nav_*` to `sb-nav` /
  `sb-nav-*`. New markup, CSS and JavaScript must be swapped together. See the
  [class mapping](class-namespace-migration-audit.md#chosen-class-mapping).
- **Your Webflow styles now win.** Layout and appearance defaults have zero
  specificity, so existing classes that were previously overridden may now
  take effect.
- **Overlay no longer forces Grid.** A Flex panel stays Flex.
- **The backdrop colour is a preset.** With `data-presets="false"`, style the
  backdrop yourself.

### Fixes

- Dropdown, Full-width and Overlay links stay reachable on short screens.
- The burger shows three bars without the extra triangle in physical iPad Safari. Touch open and close passed with and without JavaScript.
- Focus and state handling is more reliable when the screen crosses a breakpoint
  or the menu is opened and closed quickly.
- If the component stylesheet fails to load, the script leaves the native menu
  un-enhanced.

### Unchanged

`data-*` attributes, `--mwp-nav-*` variables, `mwp-nav:*` events and the
`NavbarLight` JavaScript names keep their old names.

## Upgrading

1. Work on a clone or staging copy first. Back up the site.
2. Note your current version and how it is installed (Library component or Embed).
3. Before swapping, save in Webflow any styling you currently get only from the
   old runtime: panel Grid or Flex, tracks, gaps, colours, borders, shadow,
   link spacing and backdrop. This matters most coming from v0.2.6.
4. Rename the classes using the mapping. Change only the listed names; leave
   your own classes alone. Check that styles and responsive overrides moved.
5. Replace the CSS, JavaScript or Embed, and the integrity values, as one set.
6. Check each layout you use at every breakpoint: open, close, Escape, focus
   return, short screens, and the menu with JavaScript off.

## Rolling back

Restore the whole previous set: classes, component or Embed, asset URLs,
integrity values, variant bindings and saved styles. Swapping only the script
or stylesheet is not enough. Old pinned releases are left unchanged.

The [offline migration and rollback rehearsal](offline-migration-rollback-2026-10-16.md) exercises the paired deliveries. The post-release semantic upgrade and rollback on a Webflow clone and the linked Library update trial have separate roadmap entries.
