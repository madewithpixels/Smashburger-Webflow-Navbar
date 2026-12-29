# SmashBurger Lite release preparation · 29 December 2026

The source is [b545 Smashburger Test in Webflow Designer](https://b545-smashburger-test.design.webflow.com/?pageId=6af469c0eaa0cfa01b750ad1).
All four pages are staged for a future publish in Webflow's page settings. The
site has no published build, custom domains or installed Libraries. The
private trial copy remains unpublished. The shared MWP Component Library still
reports `24.0.0-rc.0`, published on 25 December 2026.

## Completed source work

| Area | Result |
|---|---|
| Native links | Removed redundant custom `href` attributes from 14 existing links across Base and the four pages. Webflow Data showed the same native link destinations after saving. The new release-notes link also has just its native link setting. |
| Native classes | Removed six duplicate custom `class` attributes. Native Details and Summary retained their Webflow classes, tags and settings. The shared Base still has one native Details/Summary, the adjacent nav, three decorative bars and one code Embed. |
| Page settings | Saved a distinct search title and description for each page. All four list `draft: false` and `shouldPublish: true`. The three supporting pages will be included in a future authorised site publish. |
| Read Me | Added a native section for the release notes, safe URL editing and the route for designers who already have the managed Library. Opened the exact v0.3.0 release page in Chrome and confirmed its installation links. |
| Navigation | Followed Home → Workbench → Read Me → Workbench → Styled → Home by clicking the rendered links in Webflow Preview. Each click reached the expected Designer page. |
| Responsive and keyboard | Both examples passed at 1,988, 820, 667 and 393 px. The collapsed menu opened with Enter or Space, Tab reached a link, and Escape restored focus with a visible outline. The closed panels were inert and hidden after the transition. No horizontal overflow was observed. Pointer open and close also passed on Styled at 393 px. |
| Styling and workbench | Kept the white plain and teal styled menus. At 393 px the workbench showed one closed sample, one open sample and the labelled 45% black swatch, with zero live navbar roots or overflow. |
| Stylesheet fallback | Both examples opened with Space, let Tab reach the links and closed with Enter at 667 and 393 px while only the released stylesheet was present. Three bars and all three destinations remained available. |
| Released delivery | Restored the exact 1,361-character v0.3.0 Embed. Fresh Preview on both pages reported one CSS and one JS asset loaded with integrity metadata. The menu reported ready. The repository's stable artifacts match the v0.3.0 tag. |
| Local release gate | `npm run check:release` passed 709 checks with zero failures and 15 expected legacy cases. `npm run check:lite` passed seven file checks. |

Chrome still reports Webflow's `Invalid DOM property` warning and the generic
Code Components compiler error in Preview. The native link, class and runtime
checks passed. The [compiler trace](smashburger-lite-url-and-preview-2026-12-29.md)
documents why the compiler message can appear without Lite's script. The clean
console and public Clone criteria remain open.

## Draft Made in Webflow listing

**Title** — SmashBurger Lite · Editable Webflow navbar

**Description**

> An editable Webflow navbar with one set of links for desktop and mobile.
> Start with a plain or styled example, then use the workbench to compare the
> closed and open menu. Edit links and colours in Designer. The menu uses
> native Webflow elements and a pinned SmashBurger v0.3.0 loader. The Read Me
> explains what to keep in place when you adapt it to your site.

**Tags** — navigation, navbar, responsive, accessibility, components

For the listing image, use the open teal dropdown from the
[Styled example](https://b545-smashburger-test.design.webflow.com/?pageId=6b33db5e575f016faa2d2756&workflow=sitePreview)
at Mobile portrait. Preserve the Menu trigger and all three destinations in a
540 × 360 PNG crop. The thumbnail and creator profile choice remain open.
Webflow documents the current format, plan and creator requirements in its
[Showcase setup guide](https://help.webflow.com/hc/en-us/articles/33961397260819-Showcase-your-site-on-Made-in-Webflow).

## Release sequence after approval

1. Recheck that the source lists Home, Styled example, Navbar workbench and
   Read Me as staged. Publish the approved source to its Webflow subdomain,
   then open all four routes to verify the menu, the release links and the
   published browser console. Read back the actual public URL.
2. Use the approved creator profile and the listing copy. Add the approved
   thumbnail and enable public cloning through Made in Webflow. Webflow
   requires a published Webflow subdomain for the listing. See
   [Showcase setup](https://help.webflow.com/hc/en-us/articles/33961397260819-Showcase-your-site-on-Made-in-Webflow).
3. Use the public Clone button to create a fresh project. Confirm all four
   pages, one local component, two instances and zero Library installs. Repeat
   the small link, destination and colour edits, then reopen and verify them.
   Record the four breakpoints, asset requests, fallback and console on the
   published source and in the clone. See [Webflow's clone instructions](https://help.webflow.com/hc/en-us/articles/33961311242515-Clone-a-site-in-Webflow)
   and the [trial capture sheet](lite-clone-flow-capture-sheet.md).

Lite already gives a project-local starting point. The Read Me points teams
with the existing Library to its managed editions. Add a public Library link
when there is an authorised public route. The future app remains a separate
product track under D-014.
