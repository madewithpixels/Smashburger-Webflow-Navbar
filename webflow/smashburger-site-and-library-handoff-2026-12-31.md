# SmashBurger site and private Library handoff

31 December 2026 · Codex · R-029, R-091, R-098, R-126, R-155, R-178

## Which pages to use

| Page | What it is for | State |
| --- | --- | --- |
| [Home](https://smashburger-4b8f18.design.webflow.com/?pageId=6a7d015abbb1360af4e66968&workflow=canvas) | Start here. The draft has clear links to the workbench and starter menus. | Existing page with new draft content. Its older Library header remains. |
| [Layout workbench](https://smashburger-4b8f18.design.webflow.com/?pageId=6b3645bd9ea4e2a6d6b4ff68&workflow=canvas) | Try the layouts, features and colours in a preview. Use the new Starter menus link when you want an editable menu. | Current demo. The Starter menus link is saved in Designer. |
| [Starter menus](https://smashburger-4b8f18.design.webflow.com/?pageId=6b3681b799e2e187dd3a7752&workflow=canvas) | Choose one of the five native starter instances to customise or copy. | Current, unpublished draft. |
| Overview and five layout demo pages, `/demo` and `/demo-*` | Older linked component comparisons for geometry, motion and stacking. | Reference pages. Their linked navbar version was outside this alignment. |
| `/unlink-test` | Internal component unlink and copy experiments. | Earlier test page. |
| `/smashburger-app-api-lab` | Internal app experiment. | Draft lab. |

The page map reflects the saved page list and the contents of Home, Layout workbench, Starter menus, the older demo overview and Unlink test. The earlier reference and lab pages remain available for review.

## What moved

Transferred the five starter configurations into the main project, then put all five on one local **SmashBurger Starter** component. Webflow turns cross-site copies into elements, so the local component and its settings were recreated in the main project. It exposes layout, **Show open menu in Designer**, burger, action, socials, backdrop and named link settings. Link defaults now lead to the main project and its workbench. Public preview experiments do not alter the starter instances.

In Designer, use **Variables → SmashBurger starters** for the burger lines, menu surface, menu text, trigger surface and action colour. Select the starter instance and turn on **Styling → Show open menu in Designer** at a collapsed breakpoint to style the panel in Canvas. Turn it off when done. Cross-site copies carry the selected layout and visible features as elements, with native component settings and variables available in the source project.

## One runtime

The new starters and existing Layout workbench use the stable **v0.3.0** CDN stylesheet and JavaScript. The private **SmashBurger CDN 0.3.0-rc.1 candidate** source component in MWP Component Library now embeds that same v0.3.0 asset pair with the same integrity values. The draft was prepared on the existing CDN candidate definition so installed versions remain untouched. The Library’s variant compatibility CSS and separate Canvas helper remain in place. The workbench’s interactive controls are page-specific.

- [Stable CDN release and integrity values](v0.3.0-release-verification.md)
- [Private source verification page](https://mwp-component-library.design.webflow.com/?pageId=6ad1242a9d9f8424d3ce23db&workflow=canvas)
- Source backups before edits: main `6b36816923de0ac771d1f8fb`; MWP Library `6b36816a23de0ac771d1f946`.

## What passed

- Main starter Canvas at 820 px: three dark 2 px bars. The **Show open menu in Designer** switch exposed the panel and hid it again when restored.
- Main starter Preview at 393 px: all five layouts opened on Return and closed on Escape. All panels fit inside the viewport without internal horizontal overflow. The icon, action, social and backdrop combinations matched their examples. The starter Preview showed the same v0.3.0 URLs and integrity values as the private embed readback.
- Main workbench Preview: all five buttons selected their expected layouts. A direct burger colour change rendered on the bars, reset restored the starting state, and the Starter menus link pointed to `/starter-menus`.
- Private Library source Preview at 393 px: both v0.3.0 files reported loaded, the menu initialised, Return opened the dropdown, and Escape closed it.

## Release boundary

Main-site draft changes and the private Library candidate are saved and checked in Designer Preview. No site was published, no Library release was shared, and no client site or installed Library version was updated. The older demo pages and the installed Library release are outside the paired version check. Before a public release, make the Starter menus page publishable and verify the linked Home, workbench and starter pages on the published site. Any future Library share is a separate decision and must not be used to update client sites.
