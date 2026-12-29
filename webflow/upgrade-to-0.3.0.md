# SmashBurger 0.3.0: release notes and upgrade guide

**Draft, 28 December 2026 (Claude). 0.3.0 is not released.** There is no tag or
CDN release, so do not install `0.3.0-rc.1` on a real site. Written from source
and local records; nothing here was checked in a browser or on Webflow.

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
- The extra burger triangle in Safari is hidden (physical iPad not yet checked).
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

## Before this can be published

- [ ] Version number confirmed and released assets linked
- [ ] Steps trialled on a cloned Webflow site (R-115)
- [ ] Canvas, Preview and published behaviour compared (R-269)
- [ ] Library component update steps added (R-126)
