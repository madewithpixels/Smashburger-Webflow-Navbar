# SmashBurger — Status

## 2 January 2027 — Launch files under version control — Codex

**Changed** R-091. Michael requested a commit in chat. Collected the 51 outstanding launch files. The builder and test suite were already in `567e6d2`.

**Outputs** [Launch artwork and Home handoff](concepts/smash-launch/README.md), including the original prototype, font files and licences, title parts, Webflow records, [variables](concepts/smash-launch/variables.md) and [landscape hero settings](concepts/smash-launch/landscape-hero.md).

**Checked how** Checked JavaScript syntax, parsed 22 SVG and four JSON files, confirmed 15 title parts and built the portable prototype to a temporary file.

**Still open** Local commit only. No push or publication. The original prototype predates current Home.

**Needs Michael** Nothing for this commit.

**Next useful action** Use the Home handoff when editing the Webflow page.

**Reviewed at commit** 567e6d2.

## 2 January 2027 — Landscape hero alignment — Codex

**Changed** R-091. Michael’s phone screenshot showed three different starting points. Aligned the title, copy and yellow button under the header burger mark on Mobile (L) and Tablet. Moved the introduction’s margin to the right to preserve line length.

**Outputs** [Home in Designer](https://smashburger-navbar.design.webflow.com/?workflow=canvas) and [saved class values](concepts/smash-launch/landscape-hero.md). Backup `6b3951b80ef1baff97362984`.

**Checked how** Confirmed 13 style values on two classes. Tested in Chrome and WebKit at 18 sizes on isolated copies of staging. At 734 × 330 and 734 × 393 the left edge was about 45px in from the page. No horizontal overflow. Portrait and desktop measurements matched the original.

**Still open** Saved in Designer, unpublished. No physical phone check. Acceptance pending.

**Needs Michael** Nothing for the draft.

**Next useful action** Check the left edge on the original phone after the next authorised publish.

**Handoff** The poster controls alignment. Keep the introduction’s right margin and the existing user changes to paragraph wrapping. No changes to the shared action classes or animations.

**Reviewed at commit** 4470228.

## 2 January 2027 — Test suite, three builder fixes, docs brought up to date — Claude

**Changed** R-274, R-275. Michael asked in chat for end-to-end tests Codex can work through, then for the docs to be updated and the brief put in the repo. Writing the tests turned up three faults in `menu.js`, now fixed: (1) HTML, Astro and Stacki copies lost most of the menu's working rules, because the filter that drops Designer-only lines also dropped every line starting `html:not(.wf-design-mode)`; (2) Dropdown and Full width ran off a short screen and could not be scrolled to the last items; (3) with "one after another" off, hover styles on the button and later links still waited their turn, up to 0.2 seconds. README, SCOPE, ROADMAP and DECISIONS (D-028) now describe the builder, with the component kept as history.

**Outputs** [Tests and how to run them](Claude%20outputs/SmashBurger%20workbench/e2e/README.md), [brief for Codex](Claude%20outputs/SmashBurger%20workbench/e2e/CODEX-BRIEF.md). The fixes are in the workbench folder, in `mwp-webflow/src/workbench/index.js` (not shipped), and saved on Home in Webflow (not published). Backup "Before builder fixes - 2 January 2027". Home head code was left exactly as found.

**Checked how** The full run passed in Chrome's engine, 430 of 430, one of them a marked known gap; six breakpoint checks were added after it and pass. The menu tests also pass in Chrome 112, which has no popovers. Run against the version before these fixes and against eight copies broken on purpose, the tests fail as they should. The page test fails on Home's code from before today's hover fix and passes on the code after it, using a local model of the page. The Astro copies build in a real Astro project.

**Still open** Firefox and the Safari engine have not been run: their downloads are blocked where Claude works. The live page test has not been run against the real page. No Webflow paste of the fixed version. No real phone or screen reader. Menus already copied as code need copying again once this is published. Acceptance pending.

**Needs Michael** A yes to publish Home. Someone else took a backup named "Before landscape Home hero" at 19:21, so publishing may include unfinished work. Ship `mwp-webflow` when convenient. `old draft - safe to delete` in the workbench folder can go.

**Next useful action** Publish, then give Codex the brief.

**Handoff** Do not edit `menu.js` while Codex is testing it.

**Reviewed at commit** 4470228.

## 2 January 2027 — Landscape phone hero — Codex

**Changed** R-091. Michael requested a landscape version of Home’s hero in chat. The title, introduction and links sit alongside the burger from 480 to 991px. Height limits keep the actions in reach on short screens. Mobile portrait retains the stack. The existing artwork and GSAP targets are unchanged.

**Outputs** [Home in Designer](https://smashburger-navbar.design.webflow.com/?workflow=canvas) and [responsive class values and checks](concepts/smash-launch/landscape-hero.md). Backup `6b394e224cb6464a6c782d1e`.

**Checked how** Confirmed 61 declarations on nine existing classes, inspected the Mobile (L) canvas and Style panel, and returned the canvas to 479px. Tested the saved styles on an isolated copy of staging at 23 sizes in both Chrome and WebKit. Fixed WebKit’s excess title height and wrapping at 480px. Both links reached the correct sections at 667 × 375. No horizontal overflow. Portrait and desktop hero measurements matched the original.

**Still open** Saved in Designer. No publication or physical phone test. Acceptance pending.

**Needs Michael** Nothing for the draft.

**Next useful action** After the next authorised publication, check the hero with phone browser controls showing and hidden.

**Handoff** Keep the title height limit paired with its width. See the landscape notes before adjusting Tablet or Mobile (L). No changes to page code or the workbench.

**Reviewed at commit** 4470228.

## 2 January 2027 — Menu link states use Webflow's own controls — Claude

**Changed** R-091, R-003. Michael reported in chat that links still underlined on hover with the underline turned off in Designer, and asked for Webflow's own Current, Hover and Active styles. Cause: the Home demo script replaces the header's panel on load and added its own link rules after Designer's. (1) Home footer: that script no longer adds rules for `sb-nav-link` or any link state. (2) Home head: the two `sb-nav-link` rules are wrapped in `:where()`, so Designer states win over them. (3) Header embed: the forced current-page underline is out; the underline thickness and focus ring now give way to Style panel settings. (4) The builder: Current is a native style on `sb-nav-link`, `sb-nav-link-large` and `sb-nav-sub-link`, next to Hover.

**Outputs** Saved on Home in Webflow, not published. Same changes in `Claude outputs/SmashBurger workbench/`, `concepts/smash-launch/webflow-behaviour.*` and `mwp-webflow/src/workbench/index.js` (not shipped). Backup "Before native link states - 2 January 2027".

**Checked how** Code fields and embed read back and matched. Designer Preview: hover and keyboard focus show Designer's styles, no underline. Pasted one test link into Designer: the Current tag showed the underline on the normal Decor control; test link and class removed. Builder tests passed in Chrome.

**Still open** Base size, weight and padding of the demo menu's links still come from the Home head code. The demo's Overlay links use `sb-nav-link-large`, which has no class in this site's Designer, so they have no hover effect. No full menu pasted from the new version yet. Not checked in Safari or Firefox. Acceptance pending.

**Needs Michael** A yes to publish.

**Reviewed at commit** 4470228.

## 2 January 2027 — Home colours and typography in Webflow — Codex

**Changed** R-091. Michael asked in chat for colour and font variables, a condensed display face and separate serif and sans-serif choices. Saved 33 colours and four font families in the Base collection. Barlow Condensed handles display text, Lobster the script and Helvetica Neue the compact controls and introduction measure. Georgia is available for serif text. Updated the Home effects and menu styling to use the same palette. Preserved Michael’s stage colour and the independent styling of copied menus.

**Outputs** [Home in Designer](https://smashburger-navbar.design.webflow.com/?workflow=canvas), [variable and class reference](concepts/smash-launch/variables.md), five licensed font weights and updated Home behaviour files. Webflow backup `6b393d344cb6464a6c7728ca`.

**Checked how** Webflow readback confirmed 222 references across 86 classes and both Home code fields. Checked the published fonts and shadows on staging. Tested the final saved changes on an isolated copy in Chrome at 13 widths from 320 to 1920px. Fixed a layout label overrun, checked all five layout buttons, keyboard focus, hover and colour changes, and inspected copied Webflow data for dependencies on Home styles. Local script syntax passed.

**Still open** Latest publication at readback was 18:11 UTC, before the last saves. I did not publish. No final published layout check or paste into another project. Artwork, Ko-fi and generated menu styling remain independent. Acceptance pending.

**Needs Michael** Nothing for the saved changes.

**Next useful action** Check the narrow layout buttons on staging after the next authorised publication.

**Handoff** Read the variable reference before editing Home. Preserve the CSS names used in page effects. The current Webflow subdomain is `smashburger-navbar`. Left concurrent work in Claude outputs untouched.

**Reviewed at commit** 4470228.

## 2 January 2027 — Webclip image ready — Codex

**Changed** Michael requested a 512 × 512 webclip in chat. Exported the [header burger](concepts/smash-launch/smashburger-ink.svg) on the [navigation pink](concepts/smash-launch/webflow-plan.css) for the demo site (R-091).

**Outputs** [SmashBurger webclip PNG](concepts/smash-launch/smashburger-webclip-512.png).

**Checked how** Verified 512 × 512 RGB with no transparency, sampled #090806 and #ffa2ce, and inspected local previews at 60 and 32px.

**Still open** No upload, publication or device check. **Needs Michael** Nothing for the image.

**Next useful action** Use the PNG in the site's Webclip field when updating the site settings.

**Reviewed at commit** 4470228.

## 2 January 2027 — Ko-fi placeholder published to staging — Codex

**Changed** R-091. Michael authorised publication in chat. Published to the Webflow subdomain only.

**Outputs** [Home](https://smashburger-4b8f18.webflow.io/) served the 16:41:03 UTC publication. Webflow task `c46eb0cb-a2f7-486c-9bb3-e2165c3e1a14`.

**Checked how** Public Chrome at 1440 and 393px showed the button between the builder and guide. It was visible, inert and excluded from pointer hits. No horizontal page overflow.

**Still open** The button has no payment destination. **Needs Michael** Creator URL once available.

**Next useful action** Add the confirmed URL, remove `inert` and `aria-disabled`, and verify the destination before launch.

**Handoff** The placeholder is published. Reuse the existing link below. Main, no workbench edits.

**Reviewed at commit** 4470228.

## 2 January 2027 — Visible Ko-fi support button below the builder — Codex

**Changed** R-091 in progress. Michael requested a prominent visible Ko-fi link and confirmed in chat that he has no Ko-fi page yet. Added a native support row immediately before the guide on Home, using existing classes. The yellow button is visible and inert. No footer duplicate.

**Outputs** [Home Preview](https://smashburger-4b8f18.design.webflow.com/?workflow=sitePreview), Navigator → Ko-fi · Tip jar. Backup `6b391d7ef25293b99bd45dc2` verified before editing.

**Checked how** Read back the saved link, visibility, disabled state and original footer. Checked placement at 1279 and 393px in Designer Preview and confirmed the visible button has the inert attribute. Tested a layout copy from 320 to 1280px.

**Still open** No payment destination, click test or publication.

**Needs Michael** The creator URL once available.

**Next useful action** Set the confirmed URL and remove both `inert` and `aria-disabled` on the link. Verify the creator page before launch.

**Handoff** Reuse Home link `2b5490e7-a031-e08f-c55b-41c2ec485120`. Main, no workbench changes.

**Reviewed at commit** 4470228.

## 2 January 2027 — Full sparkle spins published — Codex

**Changed** R-091 verified live. Michael requested stronger spins and authorised publication in chat. The two large sparkles now make full clockwise turns, the smaller ones anticlockwise. Kept the 4.6-second native GSAP loop and original letter entrance.

**Outputs** [Staging Home](https://smashburger-4b8f18.webflow.io/) published at 14:23:45 UTC to the Webflow subdomain only. [Saved interaction](concepts/smash-launch/title-parts/webflow-twinkles.json). Verified backup `6b3908394cb6464a6c743e92`.

**Checked how** Read back the new timings and angles. Measured rotation across the loop boundary in Designer Preview. Public Chrome at 1440px recorded two complete turns per sparkle in ten seconds, with letters still after the entrance. At 393px with reduced motion, all four stayed still. All 15 images loaded at both sizes without horizontal page overflow.

**Still open** No physical device check. **Needs Michael** No action for this publication. Acceptance stays with Michael.

**Next useful action** Preserve the opposite rotations when adjusting the rhythm.

**Handoff** The published title uses both native interactions. No further publication required for this change.

**Reviewed at commit** 4470228.

## 2 January 2027 — Repeating title sparkles — Codex

**Changed** R-091 built. Michael requested a loop in chat. Added a separate native Webflow GSAP interaction to alternate the four title sparkles every 4.6 seconds. No custom code changes.

**Outputs** [Home Preview](https://smashburger-4b8f18.design.webflow.com/?workflow=sitePreview) and [saved Title twinkles interaction](concepts/smash-launch/title-parts/webflow-twinkles.json). Verified backup `6b3907ba4cb6464a6c74387b` before editing.

**Checked how** Read back infinite repeat, the reduced-motion condition and the unchanged entrance. Sampled desktop Preview across multiple cycles. Both pairs rotated and changed size while all 11 letters remained settled.

**Still open** No publication or physical device test. Reduced motion checked in saved settings only.

**Needs Michael** Publication and acceptance remain with Michael.

**Next useful action** Check the repeated sparkle effect after the next staging publish.

**Handoff** Preserve both native interactions and the four existing sparkle image targets. Main, no branch change.

**Reviewed at commit** 4470228.

## 2 January 2027 — Native GSAP title stagger — Codex

**Changed** R-091 built in Webflow at Michael’s request in chat. Split the Home sign into 11 letter images and four sparkles. Updated the existing load interaction with two native GSAP staggers and four sparkle actions. Preserved the seven other actions, one named level-one heading and the reduced-motion condition. No custom code edits.

**Outputs** [Home Preview](https://smashburger-4b8f18.design.webflow.com/?workflow=sitePreview) and [title controls, styles and artwork records](concepts/smash-launch/README.md#native-title-animation--2-january-2027). Backup `6b3905dc4cb6464a6c741b7b` verified before editing.

**Checked how** Compared the assembled vectors against the original, checked 15 hosted files byte for byte, and read back the structure, styles, GSAP settings and target order. In Webflow Preview, sampled individual opacity changes during desktop playback, checked sparkle pivots and inspected the settled title at 1279 and 393px. The Preview accessibility tree exposed a single SmashBurger heading on the active canvas.

**Still open** No publication, screen reader or physical device test. Reduced motion verified in saved settings only.

**Needs Michael** Publication and acceptance remain with Michael.

**Next useful action** After publication, check a fresh load with reduced motion on and off.

**Handoff** Keep the named images in place when editing assets. Read the title notes above for the latest timeline. Main, no branch change. Existing workbench changes untouched.

**Reviewed at commit** 4470228.

## 2 January 2027 — Continuous ticker published to Webflow staging — Codex

**Changed** R-091 verified live. Michael authorised publication in chat. Webflow declined a page-only publish, so I published the site to its Webflow subdomain only. No custom domains, Library changes or separate releases.

**Outputs** [Home](https://smashburger-4b8f18.webflow.io/) served the 12:28:28 UTC publication. Webflow task `e3351716-3087-4f91-851a-521aaf3c1b53`.

**Checked how** Chrome on the public URL showed the old scroll timeline before publication and two matching ticker elements on an infinite 84-second loop afterwards. Measured movement at fixed scroll positions at 1440 and 393px with no horizontal page overflow. Reduced motion disabled the animation.

**Still open** Physical devices and Safari untested. **Needs Michael** No action required for publication. Acceptance remains with Michael.

**Next useful action** Preserve the ticker code in future Home edits.

**Handoff** The staging ticker is current. No further publish needed for this change.

**Reviewed at commit** 4470228.

## 2 January 2027 — Continuous Home ticker — Codex

**Changed** R-091 built at Michael’s request in chat. The yellow strip now loops left continuously, independent of scrolling. Reduced motion keeps it still.

**Outputs** [Home](https://smashburger-4b8f18.design.webflow.com/?workflow=sitePreview) head code and [source notes](concepts/smash-launch/README.md). Verified backup `6b38ec3c0ef1baff9730a9ec` before editing.

**Checked how** Read back the full saved head and compared it with the tested code. Isolated Chrome using the published Home markup and revised head showed movement at a fixed scroll position and no animation with reduced motion. Checked the 84-second wrap at 393, 1440 and 2560px without sideways page overflow.

**Still open** The installed WebKit build was incompatible with the test runner. No Designer Preview or post-publication test. I did not publish.

**Needs Michael** Publication and acceptance remain with Michael.

**Next useful action** Check the public ticker after publication.

**Handoff** Keep the single editable line and both parts of the head change, including the script after the styles. No branch change or workbench edits.

**Reviewed at commit** 4470228.

## 2 January 2027 — Published Home paragraph width — Codex

**Changed** R-091 diagnosis only, following Michael’s question. No Webflow edits or publication.

**Outputs** The saved and [published Home](https://smashburger-4b8f18.webflow.io/) paragraph match. The [published stylesheet](https://cdn.prod.website-files.com/6a7d0157bbb1360af4e66961/css/smashburger-4b8f18.webflow.shared.a941be794.css) limits the parent `.launch-intro` to 40ch only at 991px and below.

**Checked how** Webflow element readback and Chrome on published Home. The computed maximum changed from 311.36px at 991px to none at 992px. At 1440px an isolated desktop test gave five lines on the parent and two on `.launch-line` using 40ch.

**Still open** No change requested. **Needs Michael** None for the diagnosis.

**Next useful action** If adjusting the desktop measure, check the result near 992px as well.

**Handoff** Preserve Michael’s text and tablet settings. No branch change.

**Reviewed at commit** 4470228.

## 2 January 2027 — Four-platform Home badge — Codex

**Changed** R-091, built at Michael’s request in chat. The yellow badge cycles through Webflow, Astro, Stacki and HTML every 2½ seconds per platform. Kept the GSAP entrance. The alt text and reduced-motion version include all four names.

**Outputs** [Home Preview](https://smashburger-4b8f18.design.webflow.com/?workflow=sitePreview) and [badge source and notes](concepts/smash-launch/README.md). Verified Webflow backup `6b38e78df25293b99bd19e2d` before editing.

**Checked how** Read back the image, description and Home head code. Checked Designer Preview at 393, 820 and 1279px. Verified the hosted SVG against the local file and checked a full loop plus the static version in isolated Chrome using the Home rule.

**Still open** Public Home still served the earlier Webflow-only badge. I did not publish. No physical device or screen reader check.

**Needs Michael** Acceptance and any publication decision remain with Michael.

**Next useful action** After publication, verify the badge with reduced motion on the public Home page.

**Handoff** Claude or Codex should preserve the Home head rule for `#still` when updating the workbench. See the badge notes above. Work remains on main. Existing workbench edits left alone.

**Reviewed at commit** 4470228.

## 1 January 2027 — SmashBurger launch page on Webflow Home — Codex

**Changed** Built the single-page launch design around the working menu builder (R-091). Michael asked for a fresh design, then the Webflow build, GSAP, FAQ hover states, halftones, 1940s/50s lettering and the original black burger mark. The coloured mark remains hidden in the brand link. The site's Menu button follows the selected layout. The editing guides are in disclosures below the builder.

**Outputs** [Home Preview](https://smashburger-4b8f18.design.webflow.com/?workflow=sitePreview) and [artwork, saved styles, animations and handoff](concepts/smash-launch/README.md). Verified backup `6b383144f25293b99bcb2577` before editing. The [public Webflow page](https://smashburger-4b8f18.webflow.io/) served the new design with a publication time of 23:22:19 UTC. I did not publish it.

**Checked how** Read back the structure, classes, custom code and native GSAP timelines. Used a fresh Designer Preview. Tested the public Webflow page in Chrome, including five layouts, generated copy data, code options, FAQ keyboard focus, reduced motion, the sticky header and phone layout. No horizontal page overflow across 12 widths from 320 to 1920px.

**Still open** I intercepted the copy event in isolation. No fresh paste into a Webflow project, physical phone or screen reader test. The earlier local prototype differs from the final Webflow design. Existing uncommitted workbench and status edits remain in place.

**Needs Michael** Nothing blocking this build. Acceptance remains with Michael.

**Next useful action** Check a configured paste on a disposable site before the next distribution change.

**Handoff** Claude or Codex should read the launch handoff first. Home owns the latest design and extra code. Preserve the page-specific additions when updating the workbench. No separate branch, client rollout or Library change.

**Reviewed at commit** 4470228.

## 1 January 2027 — Burger logo follows the brand link size — Codex

**Changed** The brand link centres the logo and supplies its available width and height. The mark scales to fit both dimensions. The link starts at 52 × 39px. Width, Height and Flex alignment are standard controls. The two container-sizing declarations are visible in Custom properties on the link and logo. Removed temporary sizing overrides from the link’s Current state.

**Outputs** Saved on [Home in the Webflow Designer](https://smashburger-4b8f18.design.webflow.com/). Rewrote four inset shadows and eight transforms into values that Webflow shows in its Effects controls.

**Checked how** In Chrome’s Designer, checked the Style panel for all 12 logo classes and the brand link. Tested at 72 × 39px and 72 × 60px to exercise both size limits, then restored 52 × 39px. Checked the editing canvas at 1279px and 393px and read back the saved declarations and Home link destination.

**Still open** Unpublished. **Needs Michael** Nothing for the sizing change. **Next useful action** Review the header in Designer.

**Reviewed at commit** 4470228.

## 1 January 2027 — Burger logo fixed in the editing canvas — Codex

**Changed** The Designer canvas showed 75px placeholders for the empty seed, lettuce fold and filling blocks. Added an invisible span with a zero-width character to each of the 13 leaf blocks so Webflow renders them at their styled sizes while editing.

**Outputs** Saved on [Home in the Webflow Designer](https://smashburger-4b8f18.design.webflow.com/).

**Checked how** Read the canvas at 1279px and 393px. The mark measured roughly 52 by 39px at both widths, had zero empty-block placeholders and still linked to `/`. Visually checked it on the desktop editing canvas.

**Still open** Unpublished. **Needs Michael** Nothing for the canvas fix. **Next useful action** Review the mark in Designer.

**Reviewed at commit** 4470228.

## 1 January 2027 — Burger logo on the Home header — Codex

**Changed** Replaced the visible text in the Home header’s brand link on Smashburger Dev with the burger mark. It is built from native Webflow Div Blocks and classes, with slightly simplified corner curves. The link still points to `/` and has the accessible name “SmashBurger”. This is a Home page edit outside the numbered roadmap.

**Outputs** Saved on [Home in the Webflow Designer](https://smashburger-4b8f18.design.webflow.com/). Michael confirmed the backup before the edit.

**Checked how** Read back the link, logo structure and twelve class definitions through Webflow. Visually checked the header in Designer Preview at 1279px and 393px with custom code disabled.

**Still open** The change is unpublished. No published check.

**Needs Michael** Publication approval if he wants the change live.

**Next useful action** Review the logo in Designer Preview.

**Reviewed at commit** 4470228.

## 1 January 2027 — Old menus deleted from the MWP Component Library; workbench page on madewithpixels — Claude

**Changed** Michael, of deleting the old menus and not replacing them: "Yes - clean up the library". Deleted from MWP Component Library: SmashBurger, SmashBurger CDN, and the three trials (CDN Unlink Trial, 0.3.0-rc.1 candidate, CDN 0.3.0-rc.1 candidate), with the 16 copies placed on its Home and test pages. The workbench replaces them. This goes against D-027, which makes the library the route for client sites, so D-027 needs a successor. Shared as library version 26 at Michael's request, 15:59; it only removes the five menus. Webflow's review of the update for madewithpixels, Voice Focus and Lattice: old menus removed, MWP Cookie Consent added to the library panel, nothing else. Not yet taken on any site. None has a linked copy placed on madewithpixels, Voice Focus or Lattice.

Michael then said yes to deleting the library's eight old SmashBurger test pages; done the same day, 15:45.

The workbench is also built as a draft page on madewithpixels (`/lab/smashburger`); see `mwp-webflow/STATUS.md`.

**Checked how** Read back from Webflow: three components left (Breakpoints Widget, Faulty Terminal BG, MWP Cookie Consent). Backup first: "Before deleting old SmashBurger menus - 1 Jan 2027", 15:35.

**Still open** The library's Home page was rewritten around the three components that are left ("re-write the page", 15:55; backup "Before Home rewrite - 1 Jan 2027"). Checked in Designer Preview at 1279 and 393px. Published with Michael's approval, 15:58, to mwp-component-library.webflow.io; on the live page the links work and the deleted test pages give a 404. The Swiper page looked blank on the published site. The old `mwp-css-nav` classes are still there. Keep the v0.2.9 CDN files up until Lattice has been checked for an unlinked copy.

## 1 January 2027 — Workbench menus work in older browsers, live — Claude

**Changed** Menus copied from the workbench now open in browsers without popovers (Safari 16, Chrome 113, Firefox 124 and older). A tap outside also closes the menu on iPhones before iOS 18.3. Both are in the script inside the copied menu: no class, attribute or element changed. In browsers that can't place the dropdown by its button, it now lines up with the button instead of sitting 8px further right.

**Outputs** Source is in `Claude outputs/SmashBurger workbench/` (not committed). Published with Michael's approval at 11:54 to https://smashburger-4b8f18.webflow.io/. Backup taken first: "Before older browsers update - 1 Jan 2027".

**Checked how** All five layouts in a real Chrome 112 and in current Chrome: same position, dimming, scroll lock, submenu, Escape, close button, tap outside, tabbing out and widening to desktop. The existing tests pass in current Chrome, except `t3.py`, which is out of date and fails the same way on the last version.

In Webflow: the page's own header was replaced by pasting the new menu in the Designer. It matches the old one element for element, with no numbered classes. Footer code and both embeds read back the same as the source. On the live page in Chrome: the preview, both copy tests, and the header menu in a 390px wide frame.

**Still open** A real iOS 16 or 17 device and Firefox. Voice Focus now has the new menu live; the MWP Component Library still has the old one.

## 1 January 2027 — New menu live on madewithpixels.co.uk — Claude

**Changed** The new menu is in the real SB Header, on all 50 instances, and live since 10:39. Its script is `src/site/menu.js` and its CSS is at the end of `src/site/index.css`, both in the `mwp-webflow` repo, so the component has no code embed for the menu. The site no longer loads the v0.2.9 CDN files. They still need to stay up for Voice Focus.

**Checked how** See the 1 January entries in `mwp-webflow/STATUS.md`.

**Still open** Firefox and a screen reader. Voice Focus and the MWP Component Library still have the old menu.

**Next useful action** Voice Focus, then move the workbench to a page on the madewithpixels site.

## 1 January 2027 — New menu trial on madewithpixels staging — Claude

**Changed** On the madewithpixels site: a new component, "SB Header - new menu test", and the New Menu Test page Michael made. The copy keeps every existing class and the Menu Wipe interaction. The details element is now a button and a native popover, with a second button as the close control. No new classes. The v0.2.9 CDN embed and the hidden settings block are gone from the copy. The live SB Header and its 50 pages were not changed.

**Outputs** Michael published staging: https://madewithpixels-dev.webflow.io/new-menu-test. Code is in `Claude outputs/MWP menu trial/` (not committed).

**Checked how** Old and new side by side on a local replica with the real site bundles: matching pixels at the animation points compared, at 1440, 820 and 390px. On staging in Chrome: circles, close, Escape, reopening while closing, scroll lock, cookie preferences, leaving for /#pricing, and a 390px wide frame.

**Later the same day** Michael: "Safari and phone work", and the cookie banner should stay on top. The banner now joins the top layer while the menu is open (no pixel difference from the old menu on the replica), and the no-JavaScript rules are in the embed, so `src/site/index.css` needs no change. Both are saved in the test component but not published yet. Tried on staging Home by swapping the header inside a frame in Claude's own browser tab: all six links landed on the same pixel as the old menu, and the burger slid across as before. In the first run the burger had not slid left after the first jump to About; this did not happen again in about 15 later runs. An occasional landing 873px short at About happened with both the old and the new menu, and was not explained.

**Still open** Firefox not tried. After a keyboard close the focus ring shows about a second late.

**Needs Michael** A go-ahead for the script change and the header swap. The test page is not a draft, so the next publish to the live domain would include it.

**Next useful action** Make the change in `mwp-webflow-change.diff` and ship it first (it works with both menus), then make the same edits inside SB Header, then check on staging.

## 1 January 2027 — Workbench tweaks and change guide, live — Claude

**Changed (R-091, R-126, R-178)** "Which links", "Text and links" and "Movement and timing" now open from an outlined Edit button. "Matches layout" is now "Default". "Stop it scrolling" is now "Stop page scrolling behind menu". The Desktop preview stays at 1200px, so it collapses when the chosen breakpoint says it should, and a Wide preview appears for larger breakpoints. Added a "Change a menu you've already pasted" section, which absorbed three rows from "Make it yours in Webflow".

**Outputs** Published with Michael's approval to https://smashburger-4b8f18.webflow.io/. Source is in `Claude outputs/SmashBurger workbench/` (not committed).

**Checked how** Local build in Chrome at 1970, 1440, 820 and 390px, with all seven collapse points. Every class and attribute named in the guide was checked against the menus the workbench makes. Page code read back from Webflow matches the source exactly. Six new classes, none numbered.

On the live page in Chrome: collapse points, Wide preview, Edit buttons, guide, and a 390px wide frame with no sideways scroll.

**Still open** Not checked on a physical phone. Copy and paste was not repeated, as the copied menu did not change.

**Needs Michael** Nothing for this change.

**Next useful action** Trial the menu on madewithpixels: a copy of SB Header on an unpublished page.

Webflow backup before the changes: "Before change guide - 1 Jan 2027".

## 31 December 2026 — Workbench v2 live: settings land on Webflow's own controls — Claude

**Changed (R-091, R-126, R-178)** Added social link picker (22), separate larger breakpoints, movement and timing, stagger in and out, submenu arrow, 0 to 3 menu button lines, page dim colour, strength and blur, scroll lock, brand, links and button options, and copy as HTML, Astro or Stacki. Moved the settings out of the code embed. Movement, distance, closing time, easing, dim and blur are now in the Style panel. Opening time, stagger, arrow turn and scroll lock are custom attributes on the header, because Webflow has no style control for them. Custom motion sends `sb-open` and `sb-close` to the page and to Webflow interactions.

**Outputs** Published with Michael's approval to https://smashburger-4b8f18.webflow.io/. Source and tests are in `Claude outputs/SmashBurger workbench/` (not committed). `page-head.txt` and `page-footer.txt` are the exact stored page code.

**Checked how** Pasted a dropdown, an overlay and a left drawer into Michael's Stunning Site with changed settings, then looked at the Style and Settings panels in Chrome. Every setting showed on a native control or attribute, and none under Custom properties. Changed the stored dim, blur, distance, closing time and stagger values through the Webflow connector and saw the menu follow in Preview. Ran two real Webflow interactions from the Custom events, including a close with Escape. Ran `tests/selftest.html` in Chrome 159, Safari 27 and Firefox 162: 110 of 110 in each. Copied a left drawer from the public page, pasted it twice with a Designer reload between: 292 values exact, no numbered classes.

**Found and fixed** Dropdown and full width panels jumped as they closed in Safari and Firefox. Webflow saves the workbench's buttons as links, so the page script turns them back into buttons.

**Still open** Pasting a second menu with different settings onto the same site still numbers classes. Two menus on one page need different layouts. Not checked on a physical phone, with a screen reader, in older browsers or in the Stacki app.

**Needs Michael** Whether this menu replaces the CDN and Library versions.

**Next useful action** Share the page with two Webflow developers and note where they hesitate.

**Reviewed at commit** 1d87fcc. Webflow backup before the changes: "Before workbench v2 - 31 Dec 2026".

## 31 December 2026 — New workbench on Smashburger Home, old pages cleared — Claude

**Changed (R-091, R-126, R-178)** Rebuilt the workbench and guide on the Smashburger Home page in native elements and plain classes. A Copy to Webflow button puts the configured menu on the clipboard as editable Webflow elements. The menu is new code based on the browser's built-in popover. It does not use the v0.3.0 CDN files. With Michael's approval, deleted ten old pages, five trial components, unused classes and variables, and unlinked MWP Component Library from this site only. The Library itself was not changed.

**Outputs** Published with Michael's approval to https://smashburger-4b8f18.webflow.io/. Source and tests are in `Claude outputs/SmashBurger workbench/` (not committed).

**Checked how** Pasted all five layouts one after another into one page of Michael's Stunning Site: no renamed or numbered classes, and 1,253 property checks matched. Opened all five in Webflow Preview at 820 px with custom code off, including Escape and focus return. Ran `tests/selftest.html` in Chrome 159, Safari 27 and Firefox 162: 83 of 83 in each. Checked Home in Preview at desktop, tablet and phone widths, and compared its stored script with the source.

After publishing, copied the overlay and dropdown from the public page into the test site with a Designer reload between them: 22 classes, none numbered. The first public test had numbered eight classes, because Webflow renames a class whose styles arrive in a different order from its own. The copy now writes styles in Webflow's order.

**Still open** Pasting a second menu with different settings onto the same site still numbers classes, and the page guide says so. No check on a physical phone, with a screen reader, or in older browsers. D-027 describes a shared build with the Library, and this menu is separate from it.

**Needs Michael** A decision on whether this menu replaces the CDN and Library versions.

**Next useful action** Share the page with two Webflow developers and note where they hesitate.

**Reviewed at commit** 1d87fcc. Webflow backup before the changes: "Before new workbench page - 31 Dec 2026".

## 31 December 2026 — Main starters and private Library aligned in Preview — Codex

**Changed (R-029, R-091, R-098, R-126, R-155, R-178)** Moved the five starters to the main Smashburger draft and restored their native component properties and colour variables. Added current navigation on the Home and workbench drafts. Matched the private Library CDN candidate to the same v0.3.0 release used by the main workbench and starters.

**Outputs** [Page map, version and verification handoff](webflow/smashburger-site-and-library-handoff-2026-12-31.md).

**Checked how** Used Designer Canvas at 820 px to check bars and the open styling switch. Used Preview at 393 px to check all five starters, their optional features, their panel bounds and Escape. Checked the five interactive workbench presets and the starter link. Verified the private candidate's saved CDN loader, both loaded files and keyboard operation on the Library source verification page.

**Still open** Public release and published-page checks. Older comparison pages and existing Library versions are outside this check. No publishing, Library share or client-site changes.

**Needs Michael** Release approval if the main draft is to go live. No client updates are authorised.

**Next useful action** Review the two current pages via the handoff map, then publish only when authorised and verify all links on the public site.

**Reviewed at commit** 04e72e0.

## 31 December 2026 — Sole public site and shared navbar build — Codex

**Changed (R-091, R-098, R-126, R-155)** Recorded Michael’s choice to use Smashburger as the only public Webflow project and MWP Component Library as the private client component route. The former Resources candidate is outside the delivery plan.

**Outputs** [D-027](DECISIONS.md#d-027---one-public-site-and-one-navbar-codebase) and the updated [roadmap](ROADMAP.md#immediate-attention--one-public-smashburger-site).

**Checked how** Read the existing CDN and self-contained build scripts. They already share the navbar source. The recorded public workbench uses the stable v0.3.0 CDN, while the most recent Library trial recorded a different commit pin. This was a source and project record review.

**Still open** Bring the starters and styling instructions into the main site. Read both Webflow configurations back, align them on one verified source revision, and check an isolated Library install. No live Webflow configuration changed in this session.

**Needs Michael** Publication and Library sharing decisions are separate from this scope change.

**Next useful action** Prepare the main Smashburger draft as the complete public project and do the paired version check.

**Reviewed at commit** a6f8c04.

## 31 December 2026 — Lite starter layouts, Designer colours and real paste trial — Codex

**Changed (R-003, R-029, R-091, R-178, R-182, R-185)** Updated the b545 Smashburger Test clonable draft. Its local Lite component now has five native colour variables, visible bars, a native switch to show the collapsed panel for styling, and settings for layout, icon, action, socials and backdrop. The workbench has five configured native starters and links to the interactive demo. It explains where to style the actual component and how to transfer a configured starter.

**Outputs** [Clonable workbench](https://b545-smashburger-test.design.webflow.com/?pageId=6b33db5e07d2d22c94946aca&workflow=canvas) and [private paste trial](https://smashburger-lite-blank-creation-control.design.webflow.com/?pageId=6b350a9b2563982ef7150f5f&workflow=sitePreview). The editable colour tokens are Burger lines, Menu surface, Menu text, Menu button surface and Action button. Behaviour uses the existing pinned CDN loader. Backups completed before structural edits on the source (`6b367917274a94ff767df03e`) and the empty trial (`6b367a5f44a20b3d96911f1a`).

**Checked how** On the source Canvas at 820 px, the three bars were 2 px high and dark. The Styling property changed the panel from hidden to visible and back. In the workbench Preview all five layouts opened with their configured features. At 393 px, all five open panels were inside the viewport with no panel overflow after centring the dropdown. Webflow class readback confirmed all five variable bindings. The public interactive workbench switched to all five layouts and reset to visible bars on a dark trigger. On the empty project, a real Designer copy and paste brought over an editable dropdown with visible bars and a working keyboard menu. A second configured transfer (right drawer) retained the text-only trigger, action styling and backdrop. At 393 px its open panel fitted between x=9 and x=393, and Escape closed it.

**Still open** Webflow flattens a local component when pasting across sites. Some hidden features may be omitted, and colour variable bindings become fixed styles. The two tested transfers verified appearance and operation, not full property portability. The starter path allows configuration in the cloned Designer before copying. Direct transfer from the browser playground and automatic recreation of the complete settings rail are open. No publish of the updated clonable or trial was made in this session.

**Needs Michael** Review the clonable draft before reopening the Resources listing. The project requires explicit authority to publish.

**Next useful action** Verify the published clonable and a full site clone after the staging publish. Treat a linked Library or app install as a separate delivery route for full property portability.

**Reviewed at commit** 71f4f1d. Checked the current b545 component, the private empty destination and the public workbench.

## 31 December 2026 — Workbench menu stays closed while designing — Codex

**Changed (R-029, R-091, R-003)** Restored the existing Canvas authoring pattern on the standalone Layout workbench header. The navbar behaviour and layout defaults come from the pinned CDN. The page script drives the visitor's workbench controls.

**Outputs** Saved a separate Canvas Code Embed on the demo header and set its `data-canvas-open` custom attribute to `false`. Change it to `true` in the header's Settings to show the panel and style its native classes, then set it back to `false`.

**Checked how** Confirmed the Webflow backup before editing. In Designer, the panel had zero height with the setting off and became visible with it on. Restored the off setting. In a fresh Preview the panel began hidden and opened from the Menu trigger.

**Still open** Check the saved workbench on staging after publication. There is no new published version from this session.

**Needs Michael** Explicit publication authority under the project rules.

**Next useful action** Verify the demo on the staging domain once published. Review layout defaults and class overrides in a cloned copy as part of the clonable trial.

**Reviewed at commit** 650c497.

## 31 December 2026 — Layout presets stop restoring the old layout — Codex

**Changed (R-091, R-213, R-003)** Fixed the workbench interaction order. It now stops the menu runtime before applying a new preset, then starts it with the selected settings. Previously, restarting the runtime restored the original layout, so a preset could change motion and extras while leaving the menu in dropdown mode.

**Outputs** Saved the corrected interaction to the Layout workbench page in Webflow. The five presets now apply dropdown, full-width, left drawer, right drawer and overlay layouts in a fresh Designer Preview. The four colour targets also passed with site swatches and direct colour fields. Restored the preview to its default settings.

**Checked how** Opened a fresh Designer Preview. For each preset, checked the selected layout and the open panel's position and width. For each colour target, checked both the selected field value and the matching visible menu element. Ran `git diff --check`. The public staging URL still serves the previously published version; it has not been republished in this session.

**Still open** Confirm the corrected interactions on the published staging URL after publication. The Resources listing remains off.

**Needs Michael** Publishing the repaired draft to staging requires explicit authority under the project rules.

**Next useful action** Publish the Layout workbench draft to the Webflow staging domain, then repeat the five-layout and four-colour checks there.

**Handoff** The fresh Designer Preview is open at the default settings. The local source is `webflow/smashburger-layout-workbench-2026-12-31.html`.

**Reviewed at commit** b49ab28 — checked the local workbench source and the latest saved Webflow page code before the preset fix.

## 31 December 2026 — Colour target controls verified — Codex

**Changed (R-091, R-213, R-003)** Checked the colour target behavior after Michael reported that swatches only changed the action button.

**Outputs** Confirmed the saved workbench works in a fresh Designer Preview. Choosing “Menu text” changed the menu link colour, “Menu background” changed the panel, “Action button” changed the button, and “Burger lines” changed all three lines. Contrast stays readable when a chosen colour would make the text hard to see. Restored the preview to its default colours after checking.

**Checked how** Used a fresh Designer Preview tab, confirmed it loaded the latest saved interaction script, then chose each target and clicked a named site colour. Read back the matching colour field and visible preview style after each click. The already-open Designer Preview had older compiled code; reopening Preview loaded the saved version and passed. The public page was not republished.

**Still open** Michael may review the fresh Designer Preview. The latest saved workbench is not published, and the Resources listing remains off.

**Needs Michael** Explicit authority is still required before publishing the repaired workbench.

**Next useful action** Use the fresh Layout workbench Preview tab now open to review the four target controls, then authorise publication only if the demo looks ready.

**Handoff** The fresh preview was left open at the default colours. The older preview tab may need reopening to load the latest saved code.

**Reviewed at commit** 8506915 — checked the saved page code and the fresh Designer Preview target behavior.

## 31 December 2026 — Workbench contrast and colour labels fixed — Codex

**Changed (R-091, R-213, R-003)** Fixed the two display problems shown in Michael's screenshots: low-contrast links and button text, plus colour labels squeezed together.

**Outputs** Updated the actual navigation-link class to use the light site text colour, and set the action-button combo class to use dark text on the bright accent. The preview script now keeps menu text readable against the selected background and chooses readable action-button text for each chosen button colour. Colour swatches no longer shrink and their names stay on one line, wrapping to another row when needed.

**Checked how** Webflow style readback confirms the saved link and action-button colours and the swatch sizing rules. The updated local interaction script compiled successfully and was saved back to the Webflow page. The Designer snapshot tool did not return an image, so visual Preview confirmation remains open. Nothing was published.

**Still open** Recheck the saved page visually in Designer Preview, especially the dark menu links, action button and colour swatch rows. Republish only after Michael explicitly authorises it.

**Needs Michael** Explicit authority remains required to publish the repaired workbench page.

**Next useful action** Open the Layout workbench in Designer Preview and confirm the navigation text and colour names are easy to read.

**Handoff** Keep the Resources listing off. The changes are saved on the main Smashburger draft page only.

**Reviewed at commit** 896cba1 — checked the existing workbench styles and page tree before the screenshot corrections.

## 31 December 2026 — Workbench styling moved into Webflow classes — Codex

**Changed (R-091, R-213, R-003)** Removed the workbench's page-level CSS rules and moved its presentation into native Webflow class styles. This follows Michael's standing rule: use native Webflow controls wherever they can do the job.

**Outputs** Preset cards, the appearance panel, colour controls, swatches, navigation preview, burger lines and supporting text use Webflow styles that can be inspected in Designer. The page head now contains only the pinned navbar stylesheet link. The footer script remains for interactive presets and preview controls, which update the menu in response to visitor input. Updated the local source notes to match.

**Checked how** Webflow page-code readback confirms there is no embedded page-level style block, and the footer retains the interaction script. Style readback confirms native styles for the preset layout, appearance panel, swatches, navigation colours and visible burger lines. The page was not published; Designer Preview and the public page have not been visually checked after this change.

**Still open** Review the panel in Designer Preview and confirm it matches the intended layout. Check the presets and colour controls in Preview. Republish only after Michael explicitly authorises it.

**Needs Michael** Explicit authority is still required to publish the repaired workbench page.

**Next useful action** Open /layout-workbench in Designer Preview and inspect the top menu and “Start with a look” panel before any republish.

**Handoff** Keep the Resources listing off. The Webflow draft has native presentation styles and custom code only for preview interaction and the pinned navbar runtime.

**Reviewed at commit** 8eebdd7 — checked current workbench source, native style readback and saved page-code readback.

## 31 December 2026 — Repaired workbench script error — Codex

**Changed (R-091, R-213)** Fixed the page script that stopped the beginner workbench from building its controls or setting the burger-line colour.

**Outputs** Removed an apostrophe from a JavaScript help string that had not been escaped. The saved script now parses, and its five layout presets and site-variable controls are still present. No Webflow variable values were changed.

**Checked how** Chrome on the published `/layout-workbench` reported `SyntaxError: Unexpected identifier 's'`; the page showed empty appearance and form areas, and the burger-line elements had no inline colour. Compiling the corrected local script succeeds. Webflow readback confirms the corrected code is saved. I did not republish, so the published page remains unverified after this repair.

**Still open** Publish the repaired page to make the controls and visible default burger colour available at the shared URL, then try every preset and appearance control in Chrome.

**Needs Michael** Explicit authorisation to publish the repaired Layout workbench page. The project house rules require this; a bug report alone does not authorise publication.

**Next useful action** Michael authorises publishing `/layout-workbench` to the Smashburger `webflow.io` site. Then verify controls, presets and burger visibility at the public URL.

**Handoff** The live browser check was read-only. The saved page script is repaired; the public URL was not changed by this run.

**Reviewed at commit** `7658df3` — checked the published browser, corrected script source and Webflow page-code readback.

## 31 December 2026 — Presets corrected to layouts and features — Codex

**Changed (R-091, R-213)** Corrected the beginner workbench after Michael clarified that its presets should demonstrate menu layouts and feature combinations, while “Make it yours” should use the Webflow site's saved variables.

**Outputs** The saved page now offers five menu examples: dropdown, full-width, left drawer, right drawer and full-screen overlay. Each changes layout, motion and feature switches without changing the user's font or colours. “Make it yours” uses the site's two font-family variables, eleven named colours and saved spacing, type-size and corner-radius values. Colour swatches apply to a selected part of the preview; the colour pickers allow further changes. The saved Webflow variables themselves are not changed.

**Checked how** Read the site's Webflow variable collections and values and confirmed there are no uploaded custom fonts. Webflow readback confirms five distinct preset buttons and the updated page code. The site last published at 13:36:01 UTC and the page was updated at 13:46:16 UTC, so the latest saved edits are not live. No visual or runtime check was made.

**Still open** Review each preset, font, colour swatch, colour picker and extra variable control in Designer Preview. Check the burger lines against the default site colours. Then decide whether the demo is ready to publish.

**Needs Michael** Explicit authorisation is still needed to republish this page. The Resources listing remains off.

**Next useful action** Open `/layout-workbench` in Designer Preview, compare the five layouts, then try a site colour on each preview target.

**Handoff** Preset names and details are in the page source and saved page code. Site values used come from `MWP Demo Theme` plus the site's Base collection colours; the two font variables are Arial and Courier New.

**Reviewed at commit** `ab69e26` — checked the workbench source and the Webflow variable collection before this correction.

## 31 December 2026 — Beginner-friendly layout demo saved — Codex

**Changed (R-091, R-213)** Reworked the Layout workbench so a first-time visitor can understand SmashBurger before seeing its full set of settings.

**Outputs** The page now explains what SmashBurger does and who it is for, offers three ready-made looks, and has five font and colour controls above a “Fine-tune the menu” disclosure. The detailed settings now use simpler labels and plain-English help. Presets update both the controls and the navigation preview. The burger lines receive an explicit dark colour on the default look so they are visible against the white menu.

**Checked how** Webflow readback confirms the updated introduction, three preset buttons, appearance controls, help text and page code. The page was last published at 12:43:59 UTC and updated at 13:01:51 UTC, so this saved version is not live yet. The public page and visual/runtime behaviour have not been checked. No publication or Resources-listing change was made.

**Still open** Review the saved page in Designer Preview and try all three presets, the font/colour controls, and the full settings. Check the burger visibility at desktop and mobile sizes. The linked version-25 candidate and its stylesheet-only fallback remain later work.

**Needs Michael** Republish the Layout workbench page only when he is happy with the demo and explicitly authorises publication. The Resources listing remains off.

**Next useful action** Open `/layout-workbench` in Designer Preview and follow the beginner path from the introduction through each preset, then expand “Fine-tune the menu”.

**Handoff** The live site still has the earlier saved version. Do not infer a publish from these edits. Local source is in [the workbench HTML](webflow/smashburger-layout-workbench-2026-12-31.html) and [its CSS](webflow/smashburger-layout-workbench-2026-12-31.css).

**Reviewed at commit** `a8fe63c` — checked the workbench sources, existing roadmap, Webflow page code and current site publication timestamp before this update.

## 31 December 2026 — Demo menu moved to the top — Codex

**Changed (R-091, R-092, R-213)** Moved the workbench menu to the first position on the published Layout workbench page so it serves as the demo site's real navigation. Removed the lower duplicate preview box and kept all controls connected to the top menu.

**Outputs** The saved page tree now puts `sb-demo-navigation` before the workbench content. The control instructions describe the top navigation. The Marketplace listing remains off.

**Checked how** Webflow tree readback confirms the menu precedes the main workbench and the page script targets its new DOM id. The site last-published time stayed at 12:35:57 UTC, before this 12:39 UTC saved edit, so the public URL still has the earlier version. The Webflow element snapshot could not be captured; visual review is still open.

**Still open** Check the saved arrangement in Designer Preview. Republish this page only after Michael explicitly authorises publication, then check the public page. The grouped version 25 candidate and stylesheet-only fallback checks remain later work.

**Needs Michael** Explicitly authorise republishing the Layout workbench page to make the top-navigation arrangement live.

**Next useful action** After authorisation, publish the Layout workbench page only and verify the menu is at the top and responds to its controls.

**Handoff** Keep the Resources listing off. No other page or site was targeted. The local workbench source now reflects the top navigation.

**Reviewed at commit** `db9e628` — checked current project notes and saved Webflow page state before this correction.

## 31 December 2026 — Full-controls layout workbench saved on Smashburger draft — Codex

**Changed (R-091, R-092, R-126, R-213)** Built a workbench on the main Smashburger site after Michael clarified that this is the demo home and asked for all controls.

**Outputs** The new `/layout-workbench` page contains 71 controls for the five menu layouts, collapse breakpoint, motion and timing, panel and trigger, navigation content, social/contact destinations, visibility and icon image URLs, and menu behaviour. Its page-level code loads the pinned v0.3.0 runtime and connects changes to a live native menu preview. The page remains a draft; the Resources listing remains off.

**Checked how** Confirmed the main-site backup completed before structural edits. Webflow readback shows the workbench element tree, page-level stylesheet and runtime/control code, page `draft: true`, and site last published on 14 October 2026. This is saved-state evidence; Designer Preview interaction and visual rendering have not been checked. No publication or listing reactivation occurred. The initial WHTML insert warned that the font `inherit` was unavailable; the workbench uses Arial directly.

**Still open** Review all controls and layout behavior in Designer Preview, refine any display or interaction problems, then publish the demo page only when ready. The version 25 published linked candidate and stylesheet-only fallback checks, remaining Preview warning investigation, Canvas/Preview parity, physical-device checks and human accessibility checks also remain open.

**Needs Michael** Nothing to continue the preview review. Publishing the demo page or reactivating the Marketplace listing still needs Michael's explicit authority.

**Next useful action** Open `/layout-workbench` in the main Smashburger Designer and use Preview to work through every control before deciding whether the demo page is ready to publish.

**Handoff** Keep the Marketplace listing off. Work only on the main Smashburger site for this demo; do not publish or change other sites. The page code is attached to the draft page, and local source is in the two `webflow/smashburger-layout-workbench-2026-12-31.*` files.

**Reviewed at commit** `694e21d` — checked this baseline and the related roadmap and demo plan before the Webflow work.

## 31 December 2026 — Candidate Resources listing held off; demo-first plan — Codex

**Changed (R-126, R-155, R-185, R-269)** Recorded Michael's update: the candidate he had published to the Webflow Resources section for testing has since been turned off. He wants the demo site ready before that listing goes live again, and said it may be turned back on temporarily if a test needs it. Refreshed the roadmap's immediate work into one demo-readiness and version-25 verification bundle.

**Outputs** The next work is grouped in this order: identify and prepare the demo site; check the linked version 25 candidate on its published test route and the stylesheet-only fallback; investigate the shared Preview warnings and Lite Canvas/Preview colour difference; then leave physical-device and human accessibility checks for the same review pass. The Resources listing stays off while the demo is prepared. The current public Lite clone is published and has clean observed live checks, but the records do not establish that it is the demo site Michael means for the Resources candidate.

**Checked how** Compared Michael's update in this chat with the 30 December version 25 linked trial and Lite public clone records. No Webflow or Chrome access was used and no site or listing was changed. The candidate and intended demo-site identities remain unspecified (inferred — confirm before any Webflow changes).

**Still open** Demo readiness, the published linked version-25 check, its linked stylesheet-only fallback, Preview warning isolation, Canvas/Preview parity, and physical-device/human accessibility checks. Existing Library consumers remain unchanged and auto-install remains off.

**Needs Michael** Nothing for local preparation. The Resources listing is off pending demo readiness; the exact candidate and demo site need to be identified before Webflow work.

**Next useful action** Use the [demo-readiness plan](webflow/resources-demo-readiness-2026-12-31.md); before opening Webflow, confirm the exact candidate and demo site against the authorised brief.

**Handoff** Keep the Webflow Resources candidate off while preparing the demo. If a temporary reactivation is needed for a test, scope it to that test and turn it off again. Do not treat the published Lite clone as the candidate demo without checking its contents and purpose.

**Reviewed at commit** `d9fb68a` · clean baseline before this correction.

## 30 December 2026 — Lite editing guide points to the public site — Codex

**Changed (R-185)** Replaced the safe-editing guide's unpublished-draft introduction with the public Read Me and release record.

**Outputs** The guide's functional editing instructions are unchanged; its opening now identifies the released Lite site.

**Checked how** Matched the Read Me URL to the public release record, verified the release record exists and ran `git diff --check`. This was a local document correction; the live site was not rechecked.

**Still open** Clone Designer/Preview warnings and Canvas colour parity remain separate checks. This edit does not change R-185 Acceptance.

**Needs Michael** Nothing for this correction.

**Next useful action** Continue the clone rendering investigation using the public release and clone records.

**Handoff** Use the public release record for the current Lite source; the older native-draft record remains historical.

**Reviewed at commit** `cae5a71` · clean baseline before this correction.

## 30 December 2026 — README Library status corrected — Codex

**Changed (R-126)** Corrected the README opening, which still said no Library update had been shared.

**Outputs** The introduction now describes the shared version 25 test editions, auto-install off and unchanged existing consumers, with links to the linked trial and earlier candidate evidence.

**Checked how** Compared the README opening with the version 25 linked-trial record, checked both linked files exist and ran `git diff --check`. This was a local documentation correction only.

**Still open** Published linked-version and stylesheet-only checks, Preview warning isolation and human accessibility remain open. No Webflow state was changed or rechecked.

**Needs Michael** Nothing for this correction.

**Next useful action** Use the version 25 linked record before a published test or any further Library operation.

**Handoff** The README opening now gives current sharing status; its candidate file notes and dated evidence remain relevant to the test editions.

**Reviewed at commit** `2563cdc` · clean baseline before this correction.

## 30 December 2026 — October launch plan labelled as history — Codex

**Changed (R-126, R-185)** Marked the roadmap's 16 October launch sequence as a dated plan rather than the current route.

**Outputs** Readers are directed to the current Immediate attention section; the October steps and their later continuation notes remain intact.

**Checked how** Compared the roadmap's October heading and future-tense steps with the recorded v0.3.0 release, Lite publication and version 25 linked trial; ran `git diff --check`. No Webflow check or change was made.

**Still open** Published linked-version, stylesheet-only and Preview warning checks remain current work. This edit does not change Acceptance.

**Needs Michael** Nothing for this record correction.

**Next useful action** Use Immediate attention for the next test and retain the dated plan as release history.

**Handoff** Do not treat the October sequence below the historical heading as an unfinished current launch checklist.

**Reviewed at commit** `1dc0901` · clean baseline before this correction.

## 30 December 2026 — Roadmap immediate attention refreshed — Codex

**Changed (R-126, R-269)** Replaced the roadmap's stale October access and no-publishing line with the current Library test boundary.

**Outputs** Immediate attention now states that no access step is needed for the next SmashBurger test, Acceptance remains Michael's, and existing Library consumers have not been updated.

**Checked how** Compared the roadmap opening with the current version 25 linked-trial record and STATUS handoff; ran `git diff --check`. This was a local documentation correction only.

**Still open** Published linked-version, stylesheet-only, Preview warning and human checks remain open. No consumer update or Webflow change occurred in this correction.

**Needs Michael** Nothing for the next authorised SmashBurger test. A later rollout to unrelated Library consumers needs separate direction.

**Next useful action** Check version 25 on a dedicated published SmashBurger test page.

**Handoff** Read the refreshed immediate-attention line with the linked-trial record; older dated roadmap notes remain historical evidence.

**Reviewed at commit** `7a79400` · clean baseline before this correction.

## 30 December 2026 — Upgrade guide Library status corrected — Codex

**Changed (R-126)** Corrected the v0.3.0 upgrade guide's opening, which still called the Library update pending after version 25 was shared.

**Outputs** The guide now says that version 25 is shared with auto-install off, existing consumers are unchanged, and its linked test has a separate record from the direct-Embed upgrade.

**Checked how** Compared the wording with the version 25 trial record, verified the guide link target exists and ran `git diff --check`. This was a local documentation correction; no Webflow state was changed or rechecked.

**Still open** Published linked-version and stylesheet-only checks, Preview warning isolation and human accessibility remain open.

**Needs Michael** Nothing for this correction.

**Next useful action** Continue the version 25 published test before considering updates to existing Library consumers.

**Handoff** Use the guide's current opening and the linked trial record together; the direct-Embed instructions do not establish a Library consumer rollout.

**Reviewed at commit** `462dc51` · clean baseline before this correction.

## 30 December 2026 — Legacy migration guide boundary refreshed — Codex

**Changed (R-126, R-185)** Added a current-version note to the legacy migration guide so its October candidate text is not read as the present Library or Lite status.

**Outputs** The guide now points to the v0.3.0 upgrade guide and version 25 linked trial while keeping its v0.2.6 installation steps scoped to that legacy component.

**Checked how** Compared the guide opening with the current release, Lite and linked Library records; verified both linked record paths exist and `git diff --check` passes. No Webflow or browser check was made.

**Still open** The version 25 published linked check, stylesheet-only fallback and Preview warning investigation remain separate work. The legacy guide's older dated evidence is retained as history.

**Needs Michael** Nothing for this documentation correction.

**Next useful action** Use the version-specific records for the next published linked test rather than following the legacy installation steps.

**Handoff** Start with the guide's current-position paragraph; the dated candidate material below it describes the October state.

**Reviewed at commit** `f05398e` · clean baseline before this correction.

## 30 December 2026 — Shared Library version 25 and linked trial — Codex

**Changed (R-126, R-155, R-269)** Shared the exact two-component MWP Component Library revision as version 25, then installed it only on New Smashburger Test for a linked comparison. Reset and removed the trial instances, uninstalled the Library, and cleared its detached trial resources. The [ten-part trial record](webflow/library-version25-linked-trial-2026-12-30.md) gives the scope and limits.

**Outputs** Library version `25.0.0-rc.0` is available, with auto-install off. The six existing consumer sites retain their prior installed versions; no Library push occurred. New Smashburger Test is back to its original structural inventory: no installed Library, component definitions, copied assets or active tag-style group; 26 original styles, one empty Base variable collection, four pages and an empty trial Body.

**Checked how** A fresh sharing review listed only the self-contained and CDN candidates as Changed, with no invalid items. Source and test-site backups completed before sharing/installing. Webflow confirmed the share, install and uninstall tasks. On linked instances at 667 px, Layout and alignment resolved onto the roots and Right, Left, Full-width, Overlay and aligned Dropdown placement matched Designer and Preview. At 393 px the linked Dropdown opened with 16 links, document width fitted, no image reported failure and the exact pinned CDN CSS/JS reported loaded. Preview logged Webflow compiler and Canvas warnings. Final Webflow reads showed the target inventory above and its site publication timestamp unchanged. `npm run check:release` passed locally.

**Still open** A published linked-version comparison, version-25 linked stylesheet-only fallback, Preview warning isolation and human accessibility check. A separate read-only check at 393 px reconfirmed that the Lite test clone's Designer Canvas renders its Styled header white while Preview renders the saved plum. Version 25 has empty release notes and the catalogue retains older “Unshared” candidate descriptions. The target rollback is verified by structure and inventory, not a byte-for-byte site-backup comparison. R-126 Acceptance is pending; this new evidence does not change Michael's recorded R-269 acceptance.

**Needs Michael** No access step. Michael decides Acceptance and whether to update any of the six existing Library consumers later; none were touched in this trial.

**Next useful action** Check version 25 on a dedicated published SmashBurger test page without changing an existing consumer, then isolate the Webflow Preview warnings and repeat the linked fallback for this version.

**Handoff** Read the [version 25 linked trial](webflow/library-version25-linked-trial-2026-12-30.md) before another Library operation. Backups: source `6b357de044cbd8cfd54d6cec`, test site `6b357ddfed818e09e2976bbd`. Automatic approval review rejected a whole-site restore as too broad; targeted cleanup completed instead. Keep auto-install off and do not push to unrelated Library consumers without Michael's specific direction.

**Reviewed at commit** `4e5c3e3` · clean baseline before the version 25 sharing and linked trial.

## 30 December 2026 — Published Lite clone and fallback pass — Codex

**Changed (R-185, R-186)** Backed up the public Lite clone, tested its stylesheet-only fallback on Home and Styled, restored the exact v0.3.0 loader, made all four pages publishable with source-matching metadata, and published the test clone to its Webflow subdomain. The [public clone trial](webflow/smashburger-lite-public-clone-2026-12-30.md#published-continuation--30-december-2026) records the measurements and limits.

**Outputs** The separate [public clone test site](https://cloned-b545-smashburger-test.webflow.io/) is live with Home, Styled, Read Me and Workbench. The original Lite source and listing remain the public clonable route. The pending MWP Component Library update remains unshared.

**Checked how** Webflow confirmed a fresh pre-test backup and a 21:48:09 UTC site compilation. Preview at 393 and 667 px showed native Menu operation with only the pinned stylesheet; the exact full Embed was read back after restoration. Webflow readback showed four non-draft, publishable pages. Chrome visited all four live pages and observed the edited link, plum Styled header, loaded v0.3.0 CSS/JS with integrity values, a ready menu, Escape closure at 393/667/820 px, no horizontal overflow at those widths or 1,200 px, and no console warnings or errors in the observed live run. A fresh Library share review listed only the two changed SmashBurger candidates and no invalid items.

**Still open** Clone Designer/Preview logs Webflow compiler and class warnings, and Designer Canvas previously showed white where Preview and live render the saved plum style. The stylesheet-only Preview check is not a browser-wide JavaScript-disabled test. R-185 Acceptance remains pending. Candidate Library Canvas parity and a linked consumer trial remain separate release gates.

**Needs Michael** No access step. Michael alone decides R-185 Acceptance. His permission to share the Library remains available if the pending candidate later needs it; this Lite clone did not.

**Next useful action** Isolate the clone's Designer/Preview warnings and Canvas colour discrepancy, then perform a linked candidate consumer comparison before considering a Library share.

**Handoff** Continue from the [public clone trial](webflow/smashburger-lite-public-clone-2026-12-30.md) and the [Library sharing review](webflow/library-sharing-review-2026-12-28.md). The fresh clone backup is `6b3530ad01c3f7c336d88296`; use the separate test clone for further checks. No unrelated site was changed.

**Reviewed at commit** `89955bd` · clean baseline before this published clone continuation.

## 30 December 2026 — Clone Navigator and measured layout pass — Codex

**Changed (R-164, R-185)** Completed the clone-side Navigator class check and extended the [public clone trial](webflow/smashburger-lite-public-clone-2026-12-30.md) with measured overflow, focus order and pinned loader evidence. R-164 is built with live Designer evidence; R-185 remains in progress.

**Outputs** The cloned Base visibly exposes all expected `sb-nav-*` structural labels. Home and Styled keep the saved edits and exact v0.3.0 loader. The clone remains unpublished and the pending Library update unshared.

**Checked how** Expanded Summary, icon and panel in the cloned Designer Navigator. In Preview, Home and Styled each measured `scrollWidth` equal to viewport width at 1,988, 820, 667 and 393 px, including open panels at narrow widths. At 820 px Return and Space opened Menu, Tab visited all three links in order with a visible focus outline, and Escape returned focus to Menu. The Preview DOM exposed the pinned CSS/JS URLs and expected integrity values; the root reported ready.

**Still open** Clone-specific CSS-only no-script fallback, Canvas/Preview style parity and Webflow's Preview compiler/class warnings. A published clone-console check is unavailable while the trial project stays unpublished. R-185 acceptance remains pending.

**Needs Michael** No access step. Michael decides acceptance and any future publication of the clone or sharing of the Library update.

**Next useful action** Investigate the clone's Preview compiler warnings and style discrepancy, then run the remaining fallback check without changing the public source.

**Handoff** Continue from the [public clone trial](webflow/smashburger-lite-public-clone-2026-12-30.md). The clone's pre-edit backup is `6b3524bc2ae551d918aed7a8`; it is separate from the published b545 source and the earlier private copy.

**Reviewed at commit** `111aab6` · public clone saved-edit trial baseline.

## 30 December 2026 — Public Lite clone saved edits — Codex

**Changed (R-164, R-185, R-186)** Michael's incognito public Clone created a separate Lite project. After a pre-edit backup, I removed the copied third link's redundant custom `href`, changed its native URL and label in Designer, and changed the Styled wrapper colour. The [public clone trial](webflow/smashburger-lite-public-clone-2026-12-30.md) records this alongside the historical blocked-request attempts.

**Outputs** The clone remains unpublished with Home and three draft subpages, one local component, two instances and no installed Library. Its Menu now labels the third link **Editing guide**, points it to the copied Read Me, and the Styled wrapper uses a plum background. The public Lite source and listing are unchanged.

**Checked how** Webflow site and component readback established the new project's identity and exact v0.3.0 loader. Designer reload kept the link label and wrapper colour; both component instances showed the edited link. Preview with custom code enabled rendered Desktop at 1,988 px and the collapsible Menu at 820, 667 and 393 px. The panel opened and closed by pointer at each narrow width; Return opened and Escape closed it at 393 px. The edited link reached Read Me, then the workbench and Home links worked. Chrome Preview captured Webflow compiler and class warnings.

**Still open** R-185's clean Preview console, clone-specific measured overflow, full keyboard focus order and no-JavaScript fallback. The Designer Canvas showed a white wrapper despite the saved plum class colour that Preview rendered. R-164's deepest clone Navigator labels were confirmed by Webflow Data but not all expanded visually. The pending Library update remains unshared.

**Needs Michael** No access step is needed for this clone. Michael alone decides acceptance of the public Lite route and any future Library sharing. A Webflow Support ticket was not sent; the earlier draft is now historical because the incognito Clone worked.

**Next useful action** Investigate Canvas/Preview parity and the clone's compiler warnings, then finish the measured overflow, keyboard and fallback checks without publishing the clone.

**Handoff** Use the [public clone trial](webflow/smashburger-lite-public-clone-2026-12-30.md) before further testing. The original b545 source is the published clonable; this new clone and the earlier private duplicate are separate. Its pre-edit backup is `6b3524bc2ae551d918aed7a8`. Keep the pending Library update unshared.

**Reviewed at commit** `efdd764` · clean baseline before the public clone edit trial.

## 30 December 2026 — Public Clone still blocked; blank creation works — Codex

**Changed (R-164, R-185, R-186)** Retried Lite and an unrelated public Clone from fresh Chrome tabs. Created an unpublished blank-site control through Webflow's ordinary new-site route and added the result to the [Support draft](webflow/smashburger-lite-public-release-2026-12-29.md#30-december-creation-controls). Updated the scope, decisions, Lite scope sheet and README to reflect the authorised live release and remaining clone gate. Checked the public source component's class labels in Designer.

**Outputs** The draft now distinguishes the failed Clone route from successful blank-site creation. The blank control is a separate one-page project; neither attempted clone was created.

**Checked how** Both Clone submissions showed Webflow's blocked-request message. Webflow's site list returned 27 sites including the new blank control, while neither clone-trial name appeared. The expanded Lite Base Navigator showed each expected `sb-nav-*` structural label directly. Saved Lite source audits found no invalid styles, missing asset alt text or findings in the selected accessibility checks on any of its four pages. The Library still reports shared version 24 with its 25 December publication time; Lite and the blank control have no installed Library.

**Still open** The reason Webflow rejects public Clone requests and the actual fresh-project Lite editability trial. Generic schema suggestions for the demo pages are not treated as a release blocker. The pending Library update remains unshared.

**Needs Michael** An external Support request needs his explicit authorisation; the copy-ready draft is complete. Nothing needs changing in the Lite source based on these checks.

**Next useful action** Send the prepared report when authorised, then retry the public Lite Clone after Webflow clears the block and complete the saved-edit trial.

**Handoff** The unpublished blank control is evidence that ordinary creation works, not a substitute for a public Clone. Keep it separate from the published Lite source and private Dashboard copy. Read the 30 December section of the public release record first.

**Reviewed at commit** `5e42496` · creation control, Support draft and current release handoff.

## 29 December 2026 — The unrelated public clone also failed — Codex

**Changed (R-185)** Added Michael's reported failure cloning Simple Style Guide to the [Webflow Support draft](webflow/smashburger-lite-public-release-2026-12-29.md#copy-ready-webflow-support-request).

**Outputs** The draft now includes both public listing URLs and their outcomes. No ticket was submitted.

**Checked how** Michael directly reported that the comparison clone failed. I left the browser to him while he signs out and restarts.

**Still open** The outcome after restart and the successful public Lite clone. The cause of the block remains unknown.

**Needs Michael** The restart is in his hands. The support draft is ready if the block persists.

**Next useful action** Once creation works, test the Lite clone and verify the editable link and style changes in its fresh project.

**Handoff** Lite and its listing are live. The comparison clone result is user-reported. The private Lite copy remains a separate test.

**Reviewed at commit** `f2040c6` · public release and Clone blocker record.

## 29 December 2026 — Lite is live and Webflow blocked the public clone — Codex

**Changed (R-185, R-186)** Michael authorised publication. I published the original Lite source only to its Webflow subdomain and enabled cloning on its Made in Webflow listing under `@madewithpixels`.

**Outputs** The [public release record and Support draft](webflow/smashburger-lite-public-release-2026-12-29.md) link all four live pages and the public listing.

**Checked how** Followed the full live navigation loop and tested both menus at 992, 820, 667 and 393 px. Both loaded the released CSS and JavaScript with integrity metadata and passed keyboard and overflow checks. Chrome logged zero warnings or errors during the live run. The public Clone button reached the creation dialog, but Webflow blocked submission. Michael saw the same error on a manual attempt, and a fresh site list showed no new project.

**Still open** Webflow has not identified the reason for the Clone block. The unrelated-site comparison and fresh-project Lite checks are pending. The private copy remains unpublished and the pending Library update remains unshared.

**Needs Michael** The Support request is ready to paste into the Webflow Support portal. Include the outcome of the same-workspace comparison if available.

**Next useful action** Retry from the existing public listing after Webflow clears the block, then verify the created project's component, assets, link and style edits.

**Handoff** Keep the published source and the private trial separate. The same-workspace control would distinguish a wider cloning problem from one specific to the Lite listing. A comparison clone does not satisfy the Lite clone test.

**Reviewed at commit** `f5d3485` · clean local baseline with the release preparation and listing draft.

## 29 December 2026 — Lite source prepared for a future release — Codex

**Changed (R-178–R-186, R-272)** Cleaned redundant link and class attributes from the original Lite source. Added the release notes and safe URL guidance to the native Read Me, saved four sets of page metadata and staged all four pages for a future publish.

**Outputs** The [Lite release preparation record](webflow/smashburger-lite-release-preparation-2026-12-29.md) lists the completed checks and contains draft Made in Webflow copy and the launch sequence.

**Checked how** Compared all five saved native trees before and after the cleanup. Followed the complete page navigation loop in Preview. Both examples passed four viewport checks and keyboard focus, and both passed the stylesheet-only check at two phone widths. The exact v0.3.0 loader was restored and both examples loaded it. The local release gate passed 709 checks with no failures and 15 expected legacy cases.

**Still open** The public route, Clone button, thumbnail and creator profile choice. Webflow still reports its Preview compiler and class warnings. The source and private copy remain unpublished. The shared MWP Component Library is still on version 24.

**Needs Michael** Approval before any Lite publication or public listing. The pending Library update has its separate sharing decision.

**Next useful action** Use the prepared launch record to review the four pages and listing before an authorised publication. Recheck the published console and exercise the public Clone button after the listing is approved.

**Handoff** The b545 source includes all four pages in its next-publish settings. The private edit trial remains separate. The exact released loader is in place on the source.

**Reviewed at commit** `0213393` · the clean local baseline with the URL repair and Preview compiler trace.

## 29 December 2026 — Lite copy URL fixed and Preview compiler traced — Codex

**Changed (R-185, R-272)** Removed the copied link's old custom `href` and saved **Editing guide** through Designer in URL mode. Traced the generic Preview error into Webflow's Code Components loader.

**Outputs** The [repair and compiler record](webflow/smashburger-lite-url-and-preview-2026-12-29.md) links to the copy and the native Read Me control.

**Checked how** Webflow Data read back `/lite-read-me` in URL mode with no custom `href`. Both copied examples reopened with the saved URL. At 393 px the menu opened, showed the repaired link and returned focus on Escape. On the native Read Me, toggling custom code reproduced the error without any Embed or Lite assets. DevTools showed the handler raises it before importing generated JavaScript when the result contains neither code nor a diagnostic.

**Still open** The upstream cause of the empty Code Components result and the public Clone flow remain unverified. The copy and source remain unpublished, and the pending Library update remains unshared.

**Needs Michael** Nothing for the completed copy repair and investigation.

**Next useful action** Carry the verified single-destination authoring pattern into the release draft when preparing it and repeat the console check on the authorised release surface.

**Handoff** The private test copy keeps its plum style and corrected plain URL. The source and release loader were left intact.

**Reviewed at commit** `8c15188` · the clean local baseline with the private clone trial.

## 29 December 2026 — SmashBurger Lite private clone trial — Codex

**Changed (R-185)** Duplicated the unpublished Lite source into a new Webflow project. In the copy I renamed the Workbench link to **Editing guide**, chose the copied Read Me as its destination and changed the Styled example's background to plum.

**Outputs** The [clone trial record](webflow/smashburger-lite-clone-trial-2026-12-29.md) links to the edited copy and documents the backup, saved edits and browser results.

**Checked how** Reopened both example pages and verified the label, native page destination and colour. Repeated the four-width Preview checks and stylesheet-only keyboard tests at both phone widths. Restored the exact release loader and reopened the copy to confirm it ran. The source link and loader matched their original values.

**Still open** A plain URL change reverted on reopening. Webflow's native Page picker persisted. The copy's console reported the Designer warnings and known compiler error. The public Clone button remains untested. The source and copy remain unpublished, and the pending Library update remains unshared.

**Needs Michael** Nothing for the completed private trial.

**Next useful action** Check the root cause of the copied link's stale custom `href` and the Preview warnings before preparing the public clonable.

**Handoff** The trial copy retains the visible edits. Use the original b545 project as the Lite source. The copy has its own pre-edit backup and still uses the released v0.3.0 Embed.

**Reviewed at commit** `a74ad71` · the clean local baseline that records the first native Lite draft.

## 29 December 2026 — First native SmashBurger Lite draft — Codex

**Changed (R-178–R-185)** Built one local component with one Base on b545 Smashburger Test. The plain and styled pages, static workbench and native Read Me are saved. The component uses the exact released v0.3.0 Embed.

**Outputs** The [native draft record](webflow/smashburger-lite-native-draft-2026-12-29.md) links to all four Designer pages and the responsive checks. The [editing guide](webflow/smashburger-lite-safe-editing.md) now describes the released structure.

**Checked how** Inspected Webflow Data and the expanded Base Navigator. Both examples passed enhanced Chrome Preview checks across four core widths. Both passed the stylesheet-only trial at 667 and 393 px. The full Embed was restored byte-for-byte and both examples initialised again. Read the workbench states in Preview and the guide headings in Designer.

**Still open** The blank-project clone and saved authoring edits remain untested. Webflow Preview logged its known generic compiler error while both assets loaded. The Lite sandbox is unpublished, and the pending Library update was kept unshared.

**Needs Michael** Nothing for reviewing this draft. Publication of Lite requires separate approval.

**Next useful action** Trial the real clone in a separate blank project using the [trial sheet](webflow/lite-blank-project-trial-sheet.md), then capture saved edits, navigation, asset loading and console results there.

**Handoff** Keep b545 as the source draft, with its three added pages still flagged draft. Use the restored shared Base for any copy trial. The prior New Smashburger Test rollback checkpoint remains separate.

**Reviewed at commit** `97147d8` · clean local baseline with v0.3.0 release and the completed CDN upgrade and rollback record.

## 29 December 2026 — Released CDN upgrade and rollback on New Smashburger Test — Codex

**Changed (R-115, R-121, R-125, R-150, R-269)** Rehearsed the v0.2.9 to v0.3.0 upgrade on the isolated New Smashburger Test draft using the exact released CDN files. Restored v0.2.9 and then cleared the temporary footer fixture.

**Outputs** The [release trial record](webflow/new-smashburger-v030-upgrade-rollback-2026-12-29.md) identifies the draft, paired release files, saved footer hashes and results.

**Checked how** Both pinned versions loaded CSS and JavaScript in Preview. All five v0.3.0 layouts passed keyboard and nested Escape checks at 667 px. The released CSS alone passed the native disclosure check. v0.2.9 rollback matched the original footer and reproduced the exact baseline geometry and focus. The restored site's four page trees, 106 settings, page metadata and code matched the starting capture. The original Home still opened and closed in Preview.

**Still open** The pending Webflow Library update remains unshared. The trial used native HTML in the isolated draft footer and did not publish the site. The known generic Preview compiler log still appeared while both versions worked.

**Needs Michael** Nothing for the completed test. Any Library sharing remains a separate decision.

**Next useful action** Use the verified release pairing and restored baseline for a later authorised consumer trial.

**Handoff** The test draft again contains only its original empty Body and no trial code. Its publication timestamp and the existing three comparison pages matched their starting state.

**Reviewed at commit** `e3297aa` · public release and CDN verification baseline.

## 29 December 2026 — v0.3.0 public release and CDN verification — Codex

**Changed (R-125, R-269, R-272, R-273)** Promoted the tested native menu to v0.3.0 after Michael confirmed the physical iPad pass and authorised the public release. Published the annotated tag and release notes on canonical GitHub. The pending Webflow Library update remains unshared.

**Outputs** The [v0.3.0 release record](webflow/v0.3.0-release-verification.md) links the release, exact CDN URLs, checksums and browser evidence. The [upgrade guide](webflow/upgrade-to-0.3.0.md) covers the paired class and delivery change.

**Checked how** Both jsDelivr responses returned HTTP 200 and matched the tagged files and loader integrity values. WebKit loaded both CDN assets and passed open, link focus and Escape at 820 px. The local gate passed 709 checks with zero failures and 15 expected legacy TODOs. GitHub Actions passed for the tag and its matching main commit. Michael confirmed three centred bars, no triangle and working touch toggles with JavaScript on and off.

**Still open** The pending Library update and its linked trial. The post-release semantic Webflow upgrade and rollback remain under R-115.

**Needs Michael** Nothing for this release. Library sharing remains a separate decision.

**Next useful action** Rehearse the released v0.3.0 upgrade and rollback on the named Webflow test site before wider installation.

**Handoff** Use the exact v0.3.0 loader for the new `sb-nav` markup. Keep each older installation on its matching class and delivery set. v0.2.9 remains the recorded rollback delivery.

**Reviewed at commit** `6641700` · exact tagged release commit verified against the CDN responses.

## 29 December 2026 — Exact candidate verified on disposable staging — Codex

**Changed (R-125, R-269, R-272, R-273)** Published the exact self-contained candidate to the Disposable SB Webflow staging subdomain with Michael's approval. Added a separate candidate page and scoped its Tablet menu styles so the copied Mobile landscape class could not hide the test trigger.

**Outputs** The [staging release-candidate record](webflow/disposable-staging-release-candidate-2026-12-29.md) links the test page and records the publication, byte checks, five-layout comparison and physical iPad steps.

**Checked how** The exact saved Embeds and published inline code matched the local candidate. Designer displayed the saved Full-width layout. Preview passed five layouts at 667 px. Published staging passed the same five at 667 and 820 px, the 393 px nested keyboard checks, the Tablet boundary and the short-screen stress cases. The staging console was clear. The iPad Air simulator showed three bars and opened and closed by simulated tap. A script-free local copy passed in WebKit. The local release gate recorded 709 passes, zero failures and 15 expected legacy TODOs.

**Still open** Physical iPad Safari, release version and approval, hosted CDN verification, and the pending Library update’s linked consumer trial. Preview still reports the known general compilation error while the menu works. The public release and pending Library update remain paused.

**Needs Michael** The physical iPad Safari check, which Michael offered to run later today. Public release and Library sharing are separate decisions.

**Next useful action** Record the physical iPad result against the exact staging page, then make the release decision using the byte-checked candidate and known v0.2.9 rollback path.

**Handoff** Use the separate staging candidate page for the physical test. Webflow published the disposable subdomain at site scope and rebuilt Home from its existing saved state. The CSS timeline page stayed a draft.

**Reviewed at commit** `3efb153` · candidate and project baseline checked before the staging work.

## 29 December 2026 — Library fallback matrix and rollback comparison — Codex

**Changed (R-115, R-125, R-126, R-150, R-155, R-268, R-269, R-272)** Added a 56-case local browser matrix across both Library editions and the shared and pending deliveries. Extended the saved rollback comparison to show added, removed and changed resources by ID.

**Outputs** The [20-part verification record](webflow/library-fallback-matrix-and-rollback-2026-12-29.md) contains the width and keyboard results, exact delivery sources and rollback comparison instructions.

**Checked how** All 56 browser cases matched their expected collapse state and width. All 32 collapsed panels opened with Space and closed with Enter. Tab and More worked at 667 px in each delivery. The ten older browser fixtures regenerated byte for byte. The tracked rollback fingerprint matched the four-page readback and the new report found zero drift between the saved before and restored captures. A receipt-based regression verifies the specific IDs Webflow had left after uninstall. The saved sharing review still verifies as two component changes with zero invalid items or conflicts. The local release gate recorded 709 passes, zero failures and 15 expected legacy TODOs.

**Still open** The linked version 24 CDN case at 393 px, the pending version's linked consumer trial, physical-device verification and the canonical semantic-version upgrade. The previous linked trial also found the settings inspector in the CSS-only Tab order. The pending Library update remains unshared and the release unpublished.

**Needs Michael** Nothing for the local batch. Sharing and publication remain paused.

**Next useful action** Run the paired linked CSS-only checks on an authorised consumer trial, including CDN at 393 px, the settings inspector and the resulting rollback inventory.

**Handoff** The local matrix uses archived native markup and current saved CSS deliveries. Use the live linked trial for Webflow behaviour and the exact fingerprint as the final rollback check.

**Reviewed at commit** `b16ffd8` · checked baseline after the second version 24 trial.

## 29 December 2026 — Linked version 24 CSS-only fallback — Codex

**Changed (R-115, R-126, R-137, R-150, R-155, R-269, R-272)** Reinstalled the existing shared version 24 on New Smashburger Test. Tested each linked edition alone with exact CSS and SmashBurger enhancement off, then removed the trial install and restored the exact before state. Added a reproducible style-only Embed generator with a test for the archived CSS bytes.

**Outputs** The [20-part linked fallback record](webflow/new-smashburger-version24-css-only-2026-12-29.md) records the live controls, keyboard and width checks, delivery hashes and rollback result.

**Checked how** At 667 px both editions hid the closed panel, opened natively and returned it to its hidden state. Tab reached links only with the panel open. The Embed also passed pointer open and close with no overflow at 393 px. The CDN phone breakpoint was interrupted by Chrome's automatic approval usage limit. Designer access later returned for the cleanup. The final four-page and inventory fingerprint matched byte for byte, and the original Home menu passed its regular Preview check. The local gate recorded 707 passes, zero failures and 15 expected legacy TODOs.

**Still open** The CDN phone-width CSS-only check and the equivalent consumer check for the pending Library revisions. Both version 24 settings inspectors stayed in the fallback Tab order. The pending update remains unshared and the release unpublished.

**Needs Michael** Nothing for the completed 667 px checks and rollback. Sharing and publication remain paused.

**Next useful action** Reuse the style-only setup when the matching Library version is available for an authorised consumer trial.

**Handoff** The trial draft is empty, its head and footer are empty, and the site matches the prepared checkpoint. The offline generator uses the observed version 24 CSS. The current candidate's generated files remain as saved.

**Reviewed at commit** `06f3018` · baseline before the second version 24 trial.

## 29 December 2026 — Version 24 Library install and exact rollback — Codex

**Changed (R-115, R-121, R-126, R-137, R-150, R-155, R-268, R-269, R-272)** Installed the already-shared Library version 24 on New Smashburger Test, placed both linked candidates on the trial draft and tested their rendered behaviour. Rolled back to the exact four-page checkpoint. Added a regression for the detached resources that uninstall can leave behind.

**Outputs** The [thirty-part install and rollback record](webflow/new-smashburger-version24-trial-2026-12-29.md) records the keyboard and layout checks, exact cleanup IDs and restored fingerprint.

**Checked how** Both linked menus worked in Preview, with all five layouts checked across the pair. Keyboard, focus return, nine icons per edition, and the original Home menu after rollback all passed. Uninstall cleared the Library and the active tag-style group, leaving two detached definitions, 38 styles, nine icons and two variable collections. Removed the trial-created copies. Recaptured all four pages, 106 settings records, 182 breakpoint declarations and the full checked inventory. The restored fingerprint matched byte for byte. The release gate recorded 706 passes, zero failures and 15 expected legacy TODOs.

**Still open** The pending update's own linked consumer, publication and device checks. Version 24 still uses its earlier Canvas behaviour, and Preview with custom code off established native Details toggling with no linked CSS-only presentation check. The pending update remains unshared and the release unpublished.

**Needs Michael** Nothing for the version 24 trial. Further sharing and release decisions remain paused.

**Next useful action** Use the recorded uninstall cleanup and exact checkpoint for any later authorised consumer trial of the pending update.

**Handoff** New Smashburger Test is clean again. The trial draft has an empty Body. The two source revisions remain pending under the same sharing review, and the six existing installations retain their original versions.

**Reviewed at commit** `d28ecd3` · baseline before the version 24 trial.

## 28 December 2026 — New Smashburger Test ready for the Library trial — Codex

**Changed (R-115, R-121, R-126, R-137, R-155, R-268)** Created the empty, unpublished Library install and rollback draft. Captured the four-page rollback checkpoint under the disposable-site rule in D-024. Added an offline saved-state comparison.

**Outputs** The [ten-part trial preparation](webflow/new-smashburger-install-rollback-prep-2026-12-28.md) links the draft, exact insertion point, style and dependency inventory, install review, rollback sequence and fingerprint.

**Checked how** The three original pages matched their before state across all 135 tree nodes, 105 raw settings records and nine Embeds. Read 26 local styles across seven breakpoints and confirmed the incoming edition name overlap. The saved rollback comparison detected ten simulated changes. All eight focused rollback/migration tests passed. The release gate recorded 706 passes, zero failures and 15 expected legacy TODOs. The target still has no installed Library. Both site publication timestamps and the existing Library version matched their earlier values.

**Still open** Actual install, linked authoring and rollback, using the version-specific review for the pending update. The update remains unshared and the release unpublished. Chrome was free throughout this batch.

**Needs Michael** Separate authorisation of any future share and matching consumer trial.

**Next useful action** When the matching Library version is available, recapture the target, confirm the new version's install review and use the ready draft for both linked instances.

**Handoff** The empty Body and the three unchanged native pages are the ready state. A rollback comparison includes both the pages and the Library, tags, styles, assets, variables, interactions and runtime inventory. Preserve the native pages for comparison.

**Reviewed at commit** `928df9a` · baseline before the trial draft and local comparator.

## 28 December 2026 — Library sharing review and consumer checks — Codex

**Changed (R-121, R-125, R-126, R-137, R-155)** Captured the complete Webflow sharing review for both editions. It contains exactly the two versioned SmashBurger components as Changed, with zero invalid items or conflicts. Fixed the historical evidence script to use the October Git artifacts and gave it an exact check for future copies of this review.

**Outputs** The [ten-part sharing and consumer record](webflow/library-sharing-review-2026-12-28.md) links the raw review and records the three destination changelogs, installed versions, tag styles and rollback baselines.

**Checked how** Read 214 saved settings and matched the original and candidate tree inventories, properties and variants against October. Verified the exact saved Embeds and the CDN pin's integrity attributes. Webflow's existing version 24 and all six installations remained at their original versions. The local release gate passed with 705 passes, zero failures and 15 expected legacy TODOs. The exact-scope check passed the captured review and rejected nine altered reviews. No Chrome access was needed.

**Still open** The pending Library update remains unshared and the release unpublished. The published version 24 reviews describe the existing Library. A review of the new version, the clean consumer trial, linked update and rollback, and published/device checks remain open.

**Needs Michael** Separate approval of any future Library share and consumer trial.

**Next useful action** Continue local or draft checks while sharing is paused. When approved, regenerate the share review, then capture the actual newly shared version's consumer changelog and backup before the trial.

**Handoff** Start from the two-resource sharing review and the exact destination baselines. New Smashburger Test has three native pages. The disposable test site's existing version 23 to 24 review offers only a Cookie Consent change.

**Reviewed at commit** `fe49d89` · baseline before the review and script repair.

## 28 December 2026 — Library Layout on linked instances — Codex

**Changed (R-121, R-126, R-269, R-272)** Bound Layout and Panel alignment on the menu root of both unshared Library editions. Installed the exact December self-contained Embed and both Designer helpers. The CDN verification loader retains its existing pin.

**Outputs** The [ten-part Library verification](webflow/library-layout-binding-2026-12-28.md) links both drafts and records the saved bindings, panel measurements and release checks.

**Checked how** Across the two linked source instances, all five layouts aligned as expected in Designer and Preview at 667 px. Space opened each menu and Escape returned focus to Menu. Read all source property definitions and variants back unchanged, compared nine image bindings per edition, and verified exact restoration of all 60 values and override flags on each test instance. Confirmed both default panels hid in Designer after restoration. The local release gate passed with 705 passes and 15 expected legacy TODOs. Both pages remain drafts and the source publish timestamp is unchanged.

**Still open** The generic Preview compiler error remains unexplained. The CDN tests used the existing verification pin. Cross-site linked install, update and rollback, published checks and physical iPad checks remain open. The Library and release remain unpublished.

**Needs Michael** Approval of the exact Library share review before any consumer rollout.

**Next useful action** Reconcile the current Library sharing review with the saved five-resource scope. Keep the cross-site consumer trial pending approval.

**Handoff** Both linked draft instances are back on their default properties. The source definitions retain the new root bindings and saved Embeds. Use the draft links and Layout values in the verification record to reproduce the checks.

**Reviewed at commit** `f7ff864` · baseline before the Library changes.

## 28 December 2026 — Canvas placement and delivery verification — Codex

**Changed (R-121, R-122, R-125, R-126, R-150, R-155, R-268, R-269):** Canvas-open now shows the open panel placement on an explicitly configured native menu. Fixed a centred alignment setting pulling the Left and Right drawers away from the viewport edges. Tightened the Library CSS comparison and added an optional reviewed ID to the style lookup check.

**Outputs:** The [ten-part Canvas and CDN record](webflow/canvas-placement-and-cdn-verification-2026-12-28.md) links the unpublished draft, measurements and exact Embed hashes.

**Checked how:** All five panel positions matched in Designer and Preview at 667 px. Canvas-open off hid the panel and expanded desktop stayed in flow. Local Chrome passed 45 placement comparisons, 30 Flex and Grid style cases, 18 scope checks and the previous runtime interaction suite. A macOS WebKit view matched all five layouts. The release gate passed with 705 passes, zero failures and 15 expected legacy TODOs.

**Delivery and asset checks:** The three existing jsDelivr CSS and JavaScript responses matched the fixed Git pin byte for byte. The published Facebook SVG confirmed the original black artwork seen with presets off. The Canvas draft and the release remain unpublished.

**Still open:** Bind the Layout property to the root in the two unshared Library candidates before checking linked consumer authoring. Physical iPad Safari, the Webflow Preview compiler cause and the final release checks remain open. The Facebook icon has a confirmed source cause and awaits a design choice.

**Needs Michael:** Nothing.

**Next useful action:** Verify the Library Layout binding on the unshared definitions and retest a linked consumer in Designer.

**Handoff:** Begin with the Canvas placement verification draft. It retains Right, Centre, Tablet collapse and Canvas-open on. The earlier December draft is the separate runtime baseline.

**Reviewed at commit:** `428f289` — clean baseline before this work.

## 28 December 2026 — Ten-part December candidate verification — Codex

**Changed (R-115, R-121, R-122, R-125, R-126, R-150, R-155, R-268, R-269, R-272, R-273):** Created an unpublished copy of the native test page and installed the exact December Embed. Added a short-screen stress control and a read-only check that stops an ambiguous Webflow style-name lookup.

**Outputs:** The [ten-part verification record](webflow/december-draft-verification-2026-12-28.md) links the draft and records the Preview measurements, compiler controls, source inventory and rollback.

**Checked how:** Passed 35 layout and motion combinations and the exact collapse boundaries in Preview. Verified the short-screen repair and CSS-only keyboard fallback. Webflow reported the same compiler error with all three Embed fields empty of executable code. Restored and replayed the October runtime on the draft, then reapplied the December files and verified the saved bytes. The style check rejected the live local and imported panel name collision. The release gate passed with 702 checks and 15 expected legacy TODOs.

**Still open:** Canvas and Preview placement parity, the source of Webflow's compiler rejection, iPad Safari and physical-device checks, exact CDN response checks and the Library consumer trial. The simulator booted, but access to the Device Hub window timed out twice, including after Michael approved access. The release and draft remain unpublished.

**Needs Michael:** Nothing for this draft pass.

**Next useful action:** Use the code-free compiler reproduction for a targeted Webflow investigation and continue the device check on a working iPad interface or physical iPad.

**Handoff:** Use Preview with custom code enabled on the December verification draft. Its saved runtime is the exact December candidate and the original Home remains the October comparison. Do not use the older saved CDN verification loader as evidence for the December runtime.

**Reviewed at commit:** `9b549ac` — clean baseline before the draft work.

## 28 December 2026 — Saved Embed and five-layout Webflow comparison — Codex

**Changed (R-121, R-269, R-272):** Michael resumed Designer access and asked to keep the release unpublished. Compared the saved Library and Home Embeds, then checked Dropdown, Full-width, Left, Right and Overlay in Designer, Preview and on the existing staging assets.

**Outputs:** The [Webflow comparison](webflow/r269-r272-webflow-comparison-2026-12-28.md) records the Embed hashes, panel measurements and Preview console errors. The saved copies match the November Embed. The December fixes are still local.

**Checked how:** At 667 px the Designer panel stayed in normal page flow for all five settings. Preview and staging showed the expected positions and returned focus to Menu on Escape. Full-width was the actual published setting. The other staging settings were tested with temporary browser changes. At 471 × 400, the old Full-width panel still extended below the screen in Home Preview and staging. The two Preview sessions logged the same generic Webflow compilation error while their menus continued to work. Restored the Library verification draft and compared all 60 properties and override flags after reload. Verified the staging publish date was still 10 November.

**Still open:** Testing the exact December Embed in a Webflow draft, matching Canvas placement to Preview, and identifying what Webflow's compiler rejects. The physical iPad check remains separate.

**Needs Michael:** Nothing for this comparison.

**Next useful action:** Test the current self-contained Embed in a dedicated unpublished draft and repeat the short-screen and compiler checks there.

**Handoff:** Start with the comparison and the `7447551` Embed. Keep the two saved November copies as the baseline for the before/after test. The staging alternatives are local browser measurements of the existing assets.

**Reviewed at commit:** `7447551` — clean baseline before the comparison. The prior review was at `daa9864`.

## 28 December 2026 — Short-screen fixes and candidate browser checks — Codex

**Changed (R-121, R-269, R-272, R-273):** Started with the renamed runtime and its browser checks. Dropdown and Full-width now use the space below their actual panel position. Overlay centres the menu when the links fit and starts at the top when they need to scroll. Both rules remain overridable by a normal author class.

**Outputs:** Updated the runtime, regenerated the candidate distribution and both self-contained Embeds, and added repeatable short-screen cases to the [local fixture](webflow/fixtures/full-width-short-height-use.md). The compatibility check verified the existing release files against their pinned versions.

**Checked how:** At 471 × 400, the anchored panels now end at y=400 rather than y=448 in the offset-header case. Overlay's first link is within the scrollable area. Chrome and macOS WebKit agreed on the geometry. Chrome passed 20 short-screen cases, 30 authored-style cases, and wheel, Tab, Enter and Escape checks in all five layouts. Two copies of the candidate Embed ran independently. The CSS-only burger toggle worked in both engines. The full local release gate passed with 700 checks passed, 15 expected legacy TODOs and no failures. See the [browser evidence and exact Embed hash](webflow/browser-matrix.md#28-december-2026--short-screens-authored-styles-and-embed-checks).

**Still open:** The saved shared Embed comparison, the Webflow Preview compiler error, the matched Designer/Preview/published styling pass and the physical iPad Safari check. Library consumer verification and the cloned-site upgrade and rollback trial are still pending. Lite follows the renamed release under D-021.

**Needs Michael:** Nothing for the local candidate work. The existing Designer sign-in pause still applies.

**Next useful action:** Run the saved Embed and five-layout checks together on the named disposable Webflow site when Designer access can resume. Then continue with a physical iPad check and the Library/release steps.

**Handoff:** Start with the browser matrix and the short-screen fixture. Compare the exact saved Embed against the newly built bytes before correlating any Preview console error. The fixed-commit Library CDN test pin still points at the older runtime.

**Reviewed at commit:** `daa9864` — clean baseline before edits. The three commits since the previous review held documentation and the night-shift self-test.

## 7 December 2026 — In-app Designer checks paused — Codex

**Changed (R-269, R-272):** Checked access through the in-app browser. Webflow redirected the disposable site's Designer address to sign-in. Michael asked to hold off because signing in would interrupt the Designer session he is using.

**Outputs:** Sign-in page left ready. No sign-in, Webflow edits or publication performed.

**Checked how:** Opened `https://disposable-sb-test-site.design.webflow.com/` in the in-app browser and observed Webflow's login form.

**Still open:** Designer/Preview comparison and Preview console investigation. Browser work is paused at Michael's request.

**Needs Michael:** Nothing.

**Next useful action:** Resume only when Michael says he has finished his Designer session and is ready.

**Reviewed at commit:** `cee6bb9` — unchanged baseline from this session's review.

## 7 December 2026 — Roadmap recap after Safari candidate fix — Codex

**Changed (R-115, R-121, R-125–R-126, R-178–R-186, R-268–R-269, R-272–R-273):** Reviewed the current release order and outstanding checks. No implementation, roadmap state or acceptance changed.

**Outputs:** Recap in chat: finish the Webflow comparisons and safe styling checks, complete Library and upgrade/rollback verification, release the renamed version, then build and test Lite. The Safari marker fix is now built locally; physical iPad verification remains open.

**Checked how:** Read the latest STATUS, SCOPE, ROADMAP, relevant DECISIONS and v0.2.9 release record. Git has no commits after the latest reviewed baseline. Existing uncommitted STATUS entries and the untracked MWP diagnosis were preserved. This was a record review; no tests or live checks were repeated.

**Still open:** Matched single-menu Designer/Preview/published comparisons, short-height scrolling, duplicate-name style targeting, Preview compiler investigation, saved shared Embed comparison, physical-device checks, Library consumer and real upgrade/rollback trials, renamed release and native Lite build. Older roadmap summaries contain historical counts and gates; the dated item updates and accepted successor decisions give the current position.

**Needs Michael:** Nothing.

**Next useful action:** Compare one menu at matched sizes in Designer, Preview and on staging, including short-screen scrolling, and capture the Preview console in the same session.

**Reviewed at commit:** `cee6bb9`.

## 7 December 2026 — Safari marker fix and staging check — Codex

**Changed (R-269, R-272, R-273):** Built the shared iPad Safari marker fix in the local candidate. It hides the browser triangle only on the native burger trigger. Updated the roadmap with the in-app browser checks.

**Outputs:** Candidate CSS, self-contained Embeds, proposed release loader and a test that keeps the CSS guard exception scoped to the marker. Local commit `cee6bb9`. The fixed Library review pin still points at its earlier published commit.

**Checked how:** The release gate passed with 695 tests passed, 15 expected TODOs and zero failures. It verified the candidate build and the stable release files. On the published Disposable SB test Home page at 471 × 400, the bottom Full-width menu opened with Space and closed with Escape, with focus on Menu. It measured 298 px for both client and scroll height after opening. The Email link sat below the viewport and the panel did not move on wheel input. The published browser console showed no warnings or errors. At 1280 × 720 the page showed three header rows.

**Still open:** The Designer URL redirected to Webflow sign-in. The matched single-menu Designer, Preview and published comparison, the Preview console check, the saved shared Embed comparison and a physical iPad Safari test remain open.

**Needs Michael:** Nothing.

**Next useful action:** Continue the single-menu comparison and saved Embed check in a signed-in in-app Designer session. Include touch, keyboard and native fallback on a physical iPad when the fixed candidate is available there.

**Reviewed at commit:** `cee6bb9` — verified against the tested working changes based on `2211e09`.

## 7 December 2026 — Roadmap recap — Codex

**Changed (R-115, R-121, R-125, R-126, R-178–R-186, R-268–R-269, R-272–R-273):** Reviewed the route to launch. v0.2.9 is the stable release, the shared Library is on v0.2.6, and the renamed 0.3.0-rc.1 candidate is unreleased. Lite's native Webflow build follows the renamed release (D-021).

**Outputs:** Roadmap recap in chat. The earlier note below records the madewithpixels menu-flash diagnosis. The [madewithpixels roadmap](../mwp-webflow/ROADMAP.md) records that the fix was published to staging and accepted on 20 November (MWP R-163), and the link-close task was marked done on 24 November (MWP R-077).

**Checked how:** Compared the roadmap, decisions, release evidence, madewithpixels roadmap and Git history. The source, candidate and stable distribution have no committed changes since the 12 November local evidence baseline. Evidence for this review comes from the existing test and staging records.

**Still open:** Compare all five layouts at matched sizes in Designer, Preview and on a published single-menu page (R-269). The latest R-268 check could save a local edit in Designer but could not read the style IDs needed to prove safe targeting. The general Preview compiler error remains unexplained (R-272). Consumer Library checks, the cloned-site upgrade and rollback trial, release promotion, the shared iPad marker fix and the native Lite build remain open.

**Needs Michael:** Nothing.

**Next useful action:** Run the matched single-menu comparison and check the Preview console during the same session. The shared iPad marker fix can be implemented independently and needs a physical iPad Safari check.

**Reviewed at commit:** `2211e09`.

## 20 November 2026 — MWP menu flash trigger isolated — Codex

**Changed (R-066, R-067; related MWP R-077/R-081):** Diagnosis only. The MWP site's extra 8px scrollbar adjustment shrinks the page when the menu opens and widens it again when it closes. Both changes trigger delayed refreshes of the page animations. Temporarily removing that site adjustment stopped both refreshes; restoring it brought them back. The delayed redraw is a strong explanation for the second closing flash, but painted flash frames were not recorded.

**Outputs:** [Diagnosis and controlled comparison](webflow/mwp-menu-flash-diagnosis-2026-11-20.md). The repair belongs first in MWP's custom code. No SB runtime, Webflow content, publication, backup, task or acceptance changed.

**Checked how:** Read the published Home page, current loader and CSS, and Webflow site metadata. Sampled live menu transitions at fixed 1440 × 900 in the in-app browser. In a dedicated Chrome tab, compared original → temporary width-rule removal → original restored. The original produced refreshes around 309ms after opening and 536ms after the closing click; the temporary rule produced none. Closed the test tab and reset the temporary viewport. Git was clean at the checked baseline; the only commit since the previous review was the documented R-273 planning entry.

**Still open:** Permanent MWP repair; direct recording of painted flashes; link-close behaviour; Safari, Firefox and real-phone verification. A separate asymmetric SB opening/closing transform was observed but was not established as the flash cause.

**Needs Michael:** Nothing for this diagnosis.

**Next useful action:** In an authorised MWP implementation session, remove the redundant width adjustment safely across scrollbar modes, then check button, Escape and link closure in all three browsers.

**Handoff:** MWP agent: read the linked evidence first. Keep SB v0.2.9 pinned for the first fix; the diagnostic zero-padding override was temporary, not a general solution for every scrollbar configuration. No changes were made in the MWP repo.

**Reviewed at commit:** `2211e09` — checked baseline before documenting this diagnosis.

## 15 November 2026 — iPad Safari burger-button fix planned — Codex

**Changed (R-273):** Added a planned fix for the extra triangle beside the burger bars reported on Voice Focus and madewithpixels.

**Outputs:** The roadmap item records the likely native marker cause, the scope of the shared CSS fix and the physical iPad Safari checks. It cites the madewithpixels workaround (MWP R-140).

**Checked how:** Searched the SmashBurger roadmap for a matching item and checked the existing IDs. Read the MWP workaround and confirmed that the local trigger CSS sets `list-style: none`. This was a documentation review.

**Still open:** Shared CSS implementation and physical iPad Safari verification are pending. Webflow changes and publishing are outside this session.

**Needs Michael:** Nothing for this roadmap update.

**Next useful action:** In a separate session, implement the scoped marker rules and verify the appearance and native toggle on a physical iPad.

**Handoff:** The next implementing agent should start with R-273 and the MWP R-140 workaround. Keep marker suppression scoped to the burger trigger and preserve the native toggle. Keep Webflow and publishing outside the implementation unless separately authorised.

**Reviewed at commit:** `6d1e491` — checked the local baseline before recording the item.

## 12 November 2026 — Night-shift rule in AGENTS.md no longer bars Webflow and browser briefs — Claude (night shift)

**Changed:** Replaced the night-shift paragraph in AGENTS.md section 3. The default is still the local repo only (no push, pull or fetch, no deploys, no tags, no external messages, no paid operations). Webflow and Chrome are now allowed when a brief ticks that access, on the staging or test sites it names. Publishing, Library sharing, CDN releases and tags still need Michael's explicit authority. The limits on force, rebase, reset --hard, branch deletion, history rewrite, dependency installs, deleting others' files, boss_commit with explicit paths and writing .git are kept. The brief #6 sentences are removed. The "Before structural Webflow testing, require a backup" sentence is unchanged, as briefed.

**Checked how:** Read the edited paragraph back. `git diff` shows only AGENTS.md and STATUS.md. No Webflow, Chrome or network access was used.

**Still open:** The backup sentence in AGENTS.md section 3 is untouched. Planning sessions should now be able to propose R-115, R-269 and R-272 briefs; I have not run a planning session to confirm.

**Needs Michael:** The sentence "Before structural Webflow testing, require a backup" in AGENTS.md may now conflict with the 5 November decision that backups are per-brief switches (briefs #342 and #483). Say whether to reword it. No acceptance was recorded.

**Next useful action:** Re-run "Plan next briefs" and check it now offers the Webflow and browser items.

**Reviewed at commit:** `2602a97` — checked the local baseline before editing.

## 12 November 2026 — R-115 checklist follows the site-specific backup rule — Codex (night shift)

**Changed (R-009, R-115):** I aligned the cloned-site checklist with the accepted site-specific backup rule. The five named disposable test sites do not require, request, confirm or wait for a before backup; other sites still need a confirmed backup before changes.

**Outputs:** The checklist keeps explicit site authorisation, the named-site and scope limits, and separate publication approval. This documentation change does not authorise a Webflow trial. Roadmap state, evidence and acceptance are unchanged.

**Checked how:** Compared the entry conditions and final evidence boundary with D-024 and checked the wording names all five exempt sites. `git diff --check` passed. Local diff shows only the intended checklist wording before this STATUS entry. Checked baseline: `9a6801dd81fdbea78c6fc2ac8d671d7ded79f1ba` (`9a6801d`). No Webflow or network access was used.

**Still open:** R-115's authorised cloned-site upgrade and rollback trial remains untested. No trial was started.

**Needs Michael:** Nothing for this documentation change. No acceptance was recorded.

**Next useful action:** Run the separate R-115 trial only under a brief that names and authorises its site, with the applicable backup and publication gates observed.

**Reviewed at commit:** `9a6801d` — checked the local baseline before editing the checklist.

## 12 November 2026 — README and roadmap checked against stable and candidate delivery — Codex (night shift)

**Changed (R-009):** I linked the README's 0.3 candidate overview to the current local evidence pack and updated R-009's evidence links to include that pack and the v0.2.9 release record.

**Outputs:** The guidance distinguishes the stable v0.2.9 distribution from the unreleased 0.3.0-rc.1 candidate. It states that the evidence pack is local evidence only. No incorrect release, sharing or acceptance claim was found in the reviewed sections; historical notes were retained.

**Checked how:** Read README, ROADMAP, DECISIONS, the 12 November candidate evidence pack and v0.2.9 release record. Confirmed package version `0.3.0-rc.1`, stable files under `dist/`, candidate outputs under `candidate/`, and the pack's stated local-only limits. `git diff --check` passed after the documentation edits. Checked baseline: `c4fd8a003b1894353e653f2c090786c77426ea5d` (`c4fd8a0`).

**Still open:** Browser, Webflow, hosted/CDN, release approval, Library sharing, rollback and human/device checks remain separate. No Webflow or network access was used.

**Needs Michael:** Nothing for this documentation audit. No acceptance was recorded.

**Next useful action:** Continue the separate release, Webflow and human/device gates under their existing authority.

**Reviewed at commit:** `c4fd8a0` — checked the local baseline before editing this guidance.

## 12 November 2026 — Local 0.3 evidence pack refreshed — Codex (night shift)

**Changed (R-121, R-125, R-272):** I refreshed the local evidence for the unreleased 0.3 candidate. It identifies the exact checked candidate and keeps its local test results separate from release and Webflow checks.

**Outputs:** The fresh record lists all 19 current candidate files and their SHA-256 hashes. It links the 10 November record as historical. The checker passed 695 tests, with 15 expected TODO cases and no failures. The stable v0.2.9 files and pins remain untouched.

**Checked how:** Ran `npm run check:release` on `main` at `1437345a5ef22e14339028d66aacac70c41d60fc`. Candidate rebuild and protected release checks passed. The Library CSS diagnostic notes a trailing-whitespace-only byte difference. This is local automated evidence, not release approval, CDN delivery, browser behaviour or Webflow verification.

**Still open:** Release selection and promotion, Library sharing and consumer checks, Webflow rendering, rollback, hosted/CDN verification and Michael's review remain separate.

**Needs Michael:** Nothing for this local evidence update.

**Next useful action:** Use the refreshed local pack as the candidate baseline for separately authorised review; do not treat it as release or Webflow verification.

**Reviewed at commit:** `1437345` — exact commit checked by the release-candidate gate.

## 12 November 2026 — Unlinked panel style change survived reload — Codex (night shift)

**Changed (R-268):** On Disposable SB test site's Home page, I changed only the bottom unlinked menu's local `sb-nav-panel` Flex gap from 0.625rem to 0.75rem. I did not publish or change another site.

**Outputs:** Before the change, the Navigator showed linked roots `mwp-css-nav` and `mwp-css-nav 2`, and a separate bottom `sb-nav` root. Selecting the bottom menu's `sb-nav-panel` showed a local class with four selectors, Flex layout, 0.625rem gap, 0.25rem top/bottom padding, approximately 0.2rem left/right padding and 0.75rem radius. After changing the gap and reloading Designer, the same local panel showed 0.75rem.

**Checked how:** Used signed-in Google Chrome at `https://disposable-sb-test-site.design.webflow.com/`, Home → Navigator → bottom `sb-nav` → `sb-nav-inner` → `sb-nav-panel`. Read the local style before changing it and again after a Designer reload. The Webflow MCP site list returned 16 sites and omitted Disposable SB test site, so stable style IDs and the requested before/after snapshots could not be exported. Interactions and animations are not included in the snapshot format. I did not publish or change another site.

**Still open:** The imported style record and linked sibling have not been compared by stable ID. I have not proved a deterministic agent write route, checked the remaining normal/hover/focus/breakpoint styles, Preview geometry or keyboard behaviour, or documented recovery evidence. This check proves only that a local Designer style change survived reload.

**Needs Michael:** Nothing for this bounded Designer check. The Webflow reader must include Disposable SB test site before the remaining stable-ID comparison and snapshot exports can be completed.

**Next useful action:** When the reader includes Disposable SB test site, continue the stable-ID comparison on Home and the bottom unlinked `sb-nav` menu. Do not publish.

**Reviewed at commit:** `8d019ec` — checked the project records and Git baseline before this Designer check.

## 12 November 2026 — Single-menu fixture reaches Contact us at 471 × 400 — Codex (night shift)

**Changed (R-269, R-155):** I opened the checked-in single-menu fixture in Chrome and checked it at an actual 471 × 400 CSS-pixel responsive viewport. No source, site, asset or published content was changed.

**Outputs:** Chrome's page readback reported `innerWidth: 471` and `innerHeight: 400`. With Menu open, the single navigation panel measured 328 px `clientHeight` and 480 px `scrollHeight`. Wheel scrolling over the menu moved its links and brought Contact us into view. The separate published Home-page observation at 471 × 400 is from a page with three stacked menus: the open bottom panel had equal 298 px client and scroll heights, and wheel input did not move its contents. That published result remains evidence about the stacked page only; it does not contradict or establish single-menu published behavior.

**Checked how:** Opened `webflow/fixtures/full-width-short-height.html` in the signed-in Google Chrome desktop app, enabled Responsive device mode and confirmed 471 × 400 in both the toolbar and page `innerWidth`/`innerHeight` readback. Opened Menu, read the panel dimensions in Chrome DevTools Console, and scrolled inside the responsive page until Contact us was visible. Compared with the existing 11 November published-page record; did not reopen or change that page.

**Still open:** A matched single-menu published-page check has not been made. The published 298 px result belongs to the separate page containing three stacked menus.

**Needs Michael:** Nothing for this local fixture check.

**Next useful action:** Continue the separately authorised staging comparison only when a single-menu published page is available; keep its result separate from the three-menu Home-page observation.

**Reviewed at commit:** `ca66702` — checked the project record and Git baseline before this browser check.

## 12 November 2026 — Unlinked panel style survived another Designer reload — Codex (night shift)

**Changed (R-268):** On Disposable SB test site's Home page, I changed only the bottom unlinked `sb-nav-panel` local Flex gap from 0.5rem to 0.625rem. I did not publish or change another site.

**Outputs:** Before the change, the Navigator showed linked roots `mwp-css-nav` and `mwp-css-nav 2`, plus a separate `sb-nav` root. The selected bottom panel used the local `sb-nav-panel` class with four selectors. Its Style panel showed a 0.5rem Flex gap, 0.25rem top/bottom padding, approximately 0.2rem left/right padding, transparent background and 0.75rem radius. After the change and a Designer reload, the same panel showed a 0.625rem gap.

**Checked how:** In signed-in Google Chrome at `https://disposable-sb-test-site.design.webflow.com/`, I selected Home → Navigator → bottom `sb-nav` → `sb-nav-inner` → `sb-nav-panel`, read the before values, changed the local gap, reloaded Designer, then selected the panel again and read 0.625rem. No backup was made or awaited. The Webflow MCP site list returned 16 other sites and omitted Disposable SB test site. Stable style IDs and the requested before/after snapshots could not be exported. The snapshot format also omits interactions and animations.

**Still open:** The imported style records and linked sibling have not been compared by stable ID. I have not proved a deterministic agent write route, checked the remaining normal/hover/focus/breakpoint styles, Preview geometry or keyboard behaviour, or documented recovery evidence. This check proves only that the local Designer style change survived reload.

**Needs Michael:** Restore read-only Webflow style-reader access to Disposable SB test site so stable record comparisons and the requested snapshots can be completed.

**Next useful action:** When the named site is available to the Webflow style reader, continue the stable-ID comparison on the same Home page and bottom unlinked `sb-nav` menu. Do not publish.

**Reviewed at commit:** `1a0ec44` — checked the current project record and Designer baseline before this update.

## 12 November 2026 — Unlinked local style survived a fresh Designer reload — Codex (night shift)

**Changed (R-268):** On Disposable SB test site's Home page, I changed only the bottom unlinked menu's local `sb-nav-panel` Flex gap from 0.375rem to 0.5rem. I did not publish or change another site.

**Outputs:** Before the change, I read the selected panel's `sb-nav-panel` class and four selectors. It showed a 0.375rem Flex gap, 0.25rem top/bottom padding, approximately 0.2rem left/right padding, transparent background and 0.75rem radius. The Navigator showed two linked menu roots (`mwp-css-nav` and `mwp-css-nav 2`) and a separate `sb-nav` root with local `sb-nav-inner` and `sb-nav-panel` descendants. After changing the gap, I reloaded Designer, reopened the bottom panel and read 0.5rem; it survived reload.

**Checked how:** Used signed-in Google Chrome at `https://disposable-sb-test-site.design.webflow.com/`, Home → Navigator → bottom `sb-nav` → `sb-nav-inner` → `sb-nav-panel`. No backup was made or awaited. The Webflow reader still lists 16 other sites and omits Disposable SB test site, so I could not read stable style IDs or export before/after snapshots. No snapshot files were created. The snapshot format also omits interactions and animations.

**Still open:** The imported style records and linked sibling have not been compared by stable ID. The deterministic write route, remaining normal/hover/focus/breakpoint styles, Preview geometry and keyboard checks, recovery evidence and supported workflow documentation remain open. This Designer edit proves only that the local panel gap change survived reload.

**Needs Michael:** Restore read-only Webflow style-reader access to Disposable SB test site so the record comparison and exports can be completed.

**Next useful action:** After the reader includes Disposable SB test site, continue the style-record comparison on the same Home page and bottom unlinked menu. Do not publish.

**Reviewed at commit:** `96b962a` — checked the project records and local baseline before this update.

## 12 November 2026 — Local unlinked-menu style survived Designer reload — Codex (night shift)

**Changed (R-268):** On Disposable SB test site, I changed the bottom unlinked menu's local `sb-nav-panel` Flex gap from 0.25rem to 0.375rem. I did not publish or change another site.

**Outputs:** Before the change, the Home page Navigator showed linked roots `mwp-css-nav` and `mwp-css-nav 2`, plus a separate bottom `sb-nav` root. The selected panel used the local `sb-nav-panel` class with four selectors. Its Style panel showed Flex, 0.25rem gap, 0.25rem top/bottom padding, approximately 0.2rem left/right padding, transparent background and 0.75rem radius. After the edit, the Style panel showed a 0.375rem gap. I reloaded Designer, reopened the bottom unlinked menu and read 0.375rem again. The local style change survived reload.

**Checked how:** In signed-in Google Chrome, opened `https://disposable-sb-test-site.webflow.io/` and `https://disposable-sb-test-site.design.webflow.com/`. Read the published Home page and Designer Navigator/Style panel; after editing, reloaded Designer in a fresh tab and read the selected bottom `sb-nav-panel` again. The Webflow reader returned 16 sites and omitted Disposable SB test site, so it could not provide before/after style-record exports or stable IDs. The requested snapshots could not be made because the reader omits this site; snapshots would not capture interactions or animations.

**Still open:** R-268's stable-ID/origin comparison, proof that imported records and a linked sibling stay unchanged, deterministic style-write route or unique-name route, normal/hover/focus/breakpoint comparisons, Preview desktop/mobile and keyboard checks, recovery evidence, and supported workflow documentation. The saved local style change is verified in Designer; this does not complete those exit criteria.

**Needs Michael:** Restore read-only Webflow reader access to Disposable SB test site so the remaining record comparisons and exports can be completed.

**Next useful action:** When that site is available to the reader, continue the exact Home-page comparison on the bottom unlinked `sb-nav` menu. Do not publish.

**Reviewed at commit:** `917e6aa` — checked the project records and local baseline before this update.

## 12 November 2026 — 471 × 400 single-menu check not run — Codex (night shift)

**Changed (R-269, R-155):** No new viewport or wheel-scrolling evidence was captured. The current night-shift limits prohibit browsers and desktop apps, which are needed to render this fixture at an actual CSS-pixel viewport and send wheel input.

**Outputs:** The existing single-menu record measures 471 × 500 (panel client height 428 px, scroll height 480 px; wheel scrolling reached the final link) and 471 × 900 (client and scroll heights 480 px; all links fit). It does not establish the result at 471 × 400. The separate published-page record at 471 × 400 reports equal 298 px client and scroll heights and no movement from wheel input. These are prior observations; no new local reading was made tonight.

**Checked how:** Read the fixture instructions, HTML, prior local measurements, and published-page record. The fixture is `/Users/michaelauty/Work on MacStudio/Smashburger-Webflow-Navbar/webflow/fixtures/full-width-short-height.html`; measuring it requires browser rendering and wheel input. No browser, desktop app, Webflow page, production code, asset, or published content was opened or changed.

**Still open:** The requested local measurements at 471 × 400 and the matched comparison remain unrecorded. The published 298 px observation belongs to a different page with three stacked menus and does not establish the single-menu result.

**Needs Michael:** Nothing during this session; the current brief explicitly prohibits the browser needed for the check.

**Next useful action:** In a session where a local browser check is allowed, open the fixture above at an actual 471 × 400 CSS-pixel viewport, open Menu, record `innerWidth`/`innerHeight`, panel `clientHeight`/`scrollHeight`, and whether wheel input reaches Contact us; compare only then with the separate published-page record.

**Reviewed at commit:** `917e6aa` — checked the current project records and clean local baseline before this note.

## 11 November 2026 — Designer style readback confirmed; reader still omits Disposable site — Codex (night shift)

**Changed (R-268):** I clarified that the five named disposable test sites do not require a before backup, and linked R-268 to that decision. I made no Webflow change tonight and did not publish.

**Outputs:** In the exact Disposable SB test site Designer on Home, the Navigator shows the two linked menu roots `mwp-css-nav` and `mwp-css-nav 2` above the separate unlinked `sb-nav` root. The bottom `sb-nav-panel` has the local class `sb-nav-panel`, four selectors, Flex layout, and a 0.25rem gap. Its saved value matches the previous run's readback after reopening Designer. The previous run records the before panel as `mwp-css-nav_panel 2` with a 0.125rem gap; after unlinking it records the local `sb-nav-panel` gap changed to 0.25rem and surviving Designer reload. I did not repeat that saved edit.

**Checked how:** Opened `https://disposable-sb-test-site.design.webflow.com/` in the signed-in Google Chrome desktop app, selected the bottom menu in Navigator, expanded its descendants, and read the selected panel's Style panel. The Webflow reader still returns 16 other sites and omits Disposable SB test site; a page read rejects the site ID. This prevents stable style-ID/origin comparison and the requested before/after Webflow exports. I did not create empty snapshots. No other site was opened or changed. No backup was made or awaited.

**Still open:** R-268's stable-ID/origin comparison, linked-sibling and imported-style non-change proof, deterministic agent write-route or unique-name route, normal/hover/focus/breakpoint comparisons, Preview desktop/mobile geometry and keyboard checks, recovery evidence, supported workflow documentation, and MCP exports remain incomplete. Interactions and animations are not available in the requested snapshots. The site remains unpublished.

**Needs Michael:** Restore read-only Webflow reader access to Disposable SB test site so the remaining style-record comparisons and exports can be completed. This is the same reader-access blocker already recorded in the previous run.

**Next useful action:** When the site appears in the Webflow reader's site list, continue the R-268 identity and recovery checks on Home and the bottom unlinked `sb-nav` menu. Do not publish.

**Reviewed at commit:** `c049717` — checked the current project record and clean local baseline before this update.

## 11 November 2026 — R-268 reopened for the remaining identity checks — Codex (night shift)

**Changed (R-268):** I set the roadmap item to planned, reflecting that the backup condition is removed and work can resume when the required style records are available. I made no Webflow edits and did not publish.

**Outputs:** Chrome opened the exact Designer for Disposable SB test site on Home. The Navigator showed the two linked roots `mwp-css-nav` and `mwp-css-nav 2`, plus the bottom unlinked `sb-nav` root. I selected `sb-nav-inner`; its Style panel showed Flex and a 0.75rem gap. The prior committed Designer check records the bottom panel's before classes and declarations, its local 0.25rem gap change after unlinking, and that value surviving a Designer reload. I did not repeat that saved change.

**Checked how:** Opened `https://disposable-sb-test-site.design.webflow.com/` through the signed-in Google Chrome app and read the Home canvas, Navigator and Style panel. The Webflow MCP site list again returned 16 sites and omitted Disposable SB test site, so stable style IDs, origins, exact before/after declarations through the reader, and the requested export files were unavailable. No other site was opened or changed.

**Still open:** The stable-ID comparison of local/imported records and the linked sibling; a deterministic agent write or unique-name route; normal, hover/focus and breakpoint comparisons; Preview desktop/mobile geometry and keyboard checks; recovery evidence; and the supported workflow documentation. The saved Designer gap readback does not complete R-268's full exit criteria. No before/after MCP exports were created.

**Needs Michael:** Restore read-only Webflow reader access to Disposable SB test site so the remaining R-268 record comparisons and exports can be completed.

**Next useful action:** When Disposable SB test site appears in the Webflow MCP site list, continue the R-268 identity and recovery checks on its Home page and bottom unlinked `sb-nav` menu; do not publish.

**Reviewed at commit:** 43dcc3e — checked project records and the clean Git baseline before this update.

## 11 November 2026 — Unlinked candidate style survived reload on Disposable SB test site — Codex (night shift)

**Changed (R-268):** I unlinked the bottom `SmashBurger 0.3.0-rc.1 candidate` menu on the Home page in Disposable SB test site. In Designer, its root became a regular `sb-nav` element. I changed only its local `sb-nav-panel` Flex gap from 0.125rem to 0.25rem. I did not publish.

**Outputs:** Before unlinking, the selected bottom component was Mobile landscape, Layout `full-width`, presets Off and Canvas-open Off. Its panel class showed as `mwp-css-nav_panel 2`; the Style panel showed Flex, 0.125rem gap, 0.25rem top/bottom padding, approximately 0.2rem left/right padding, transparent background and 0.75rem radius. The Navigator showed the candidate descendants with `mwp-css-nav_* 2` class names. After unlinking, the Navigator showed root `sb-nav` and local panel class `sb-nav-panel`. I changed its gap to 0.25rem, reloaded Designer, selected the bottom panel again and read back 0.25rem. The unlink and local style both survived reload.

**Checked how:** Chrome desktop app, exact Designer page `https://disposable-sb-test-site.design.webflow.com/`, Home canvas, Navigator and Style panel. I also opened the published page `https://disposable-sb-test-site.webflow.io/` in a new tab and confirmed three menu rows; that page was not changed or published. No backup was made or waited for.

**Still open:** R-268's full exit criteria are not complete. The Webflow MCP `list_sites` result contained 16 sites but omitted Disposable SB test site. So I could not export the requested before/after snapshots or read stable style IDs, origins and exact declarations through MCP. I did not prove imported duplicate records and the linked sibling stayed unchanged by stable ID, nor check Preview at desktop/mobile, breakpoint or hover/focus styles, rendered geometry and keyboard behaviour, or a deterministic agent write route. I used Designer UI for this one saved local style edit. The page remains unpublished.

**Needs Michael:** Restore read-only Webflow MCP access to Disposable SB test site so the remaining stable-ID and snapshot comparisons can be completed.

**Next useful action:** After the named site appears in the Webflow MCP site list, complete the remaining R-268 comparisons on this same Home page and exact unlinked bottom menu; do not publish.

**Reviewed at commit:** `af06cd7` — checked project records and clean Git baseline before this work.

## 11 November 2026 — Local Facebook icon source trace completed — Codex (night shift)

**Changed (R-269):** I traced the exact published Facebook asset URL from the earlier R-269 record against the local candidate CSS and repository files. No site, asset or style was changed.

**Outputs:** The exact asset is hosted on Webflow and its SVG bytes are absent from this checkout. A prior 11 November STATUS report says a browser fetch found one path without an explicit fill, reported as default black; this is historical browser evidence, not a local source read, and the earlier published trace had not exposed the SVG's internal fill. The candidate CSS paints secondary image silhouettes in link `currentColor` only when presets are on (and original-icon mode is off). The recorded published instance has presets off, so this candidate recolouring rule would not apply; if that prior SVG finding is accurate, its black path can explain the dark appearance. The same relevant rule exists in the checked-in built candidate CSS. No matching local asset file or exact published image's saved Style-panel declarations were found. The local source therefore supports a plausible explanation but cannot confirm the image's actual bytes, authored image settings or rendered cause.

**Checked how:** Read the prior STATUS and ROADMAP R-269 findings; searched local asset/evidence references; read the source and candidate CSS declarations. No browser, Webflow, network, tests or asset/style edits.

**Still open:** Independent inspection of the exact SVG bytes and the selected image's saved Style-panel declarations. These are unavailable in the local checkout; no repair is proposed.

**Needs Michael:** Nothing for this bounded evidence trace.

**Next useful action:** In a separately authorised read-only Webflow session, inspect the selected Facebook Image's Style panel and compare its saved styles with the exact asset source before deciding whether any visual change is needed.

**Reviewed at commit:** `aab4a00` — checked the project record and clean working-tree baseline before this update.

## 11 November 2026 — Short-height scroll difference narrowed, cause unresolved — Codex (night shift)

**Changed (R-269, R-155):** I compared the local Full-width fixture and candidate files with the published-page measurements already recorded. I found no supported candidate-code correction, so I made no runtime or asset changes.

**Outputs:** The local fixture has one menu root, one details/summary trigger and one panel with ten vertically stacked links. Its inline page styles set panel link padding and page-header styling; candidate CSS and JavaScript are loaded from checked-in local paths. The published page had three stacked menu roots, with the bottom Full-width menu opened. At 471 × 400, its panel was below the viewport and the recorded scroll area measured 298 px for both content and visible height; wheel input did not move it. The existing fixture check instead measured 471 × 500 and 471 × 900, and passed there. It did not test 471 × 400.

The maintained candidate CSS gives collapsed panels `overflow-y: auto` and `max-height: calc(100dvh - var(--mwp-nav-header-height, 4.5rem))`; Full-width repeats that maximum. The candidate JavaScript has no panel scroll sizing or scrolling operation. The local candidate CSS and JavaScript hashes exactly match the assets recorded as loaded by the published check. The local fixture and published failure therefore share the same candidate assets, but differ in page structure and page-authored styling. The 11 November published record does not contain the 471 × 400 panel's computed maximum height, full measured box/parent geometry, or the authored style rules that could explain why its content and visible heights were equal. The specific local cause remains unresolved; changing candidate source without those measurements would be speculative.

**Checked how:** Read the existing fixture, its usage record, maintained CSS and JavaScript, the 11 November published measurements, and ROADMAP R-269; compared SHA-256 hashes of local candidate assets with the locally available pinned candidate commit. No browser, Webflow, external page, network or test suite was used.

**Still open:** Explain why the published panel had no internal overflow at 471 × 400, and whether the cause lies in its saved markup/styles or rendered layout. No correction or regression test was justified by the available evidence. This is a source comparison, not new browser verification.

**Needs Michael:** Nothing for this local investigation.

**Next useful action:** In a separately authorised browser check, record the published panel's computed max-height, dimensions, scrollHeight/clientHeight, containing-block geometry and relevant authored rules at 471 × 400, then compare the same measurements in the single-menu fixture at that exact size.

**Reviewed at commit:** `3662dca` — checked the current project record and clean Git baseline before this update.

## 11 November 2026 — Dark Facebook icon traced to the image file — Claude (night shift)

**Changed (R-269):** Nothing in Webflow or the repo's code. Read-only checks of the published Home page and the saved Webflow styles. I made no backup, no publish, no snapshot (nothing changed).

**Outputs:**
- **Source of the dark colour: the image file.** The Facebook SVG (`..._Navbar Light — facebook icon.svg`, 150 × 150 asset) contains one `<path>` with no `fill` attribute, so it draws in the default colour, black. I read its markup by fetching it from the page.
- **Bottom MENU (header 3, `data-presets="False"`)**: Facebook `<img>` computed `filter` is `none`, `color` rgb(237, 243, 238), page background rgb(11, 14, 12). With no recolour rule, the black artwork sits on near-black. VIEW RELEASE is text with a pale border, so it stays legible.
- **Why presets-on menus differ:** the loaded CSS has a rule (`[data-mwp-navbar]:not([data-presets="false" i]):not([data-icon-mode="original"]) [data-mwp-secondary] a[data-mwp-item] img`) that applies `filter: drop-shadow(currentcolor 4rem 0 0)` with a `translateX(-4rem)`. That recolours the image to the link text colour. It does not match the presets-off bottom menu. In the two presets-on menus above it, the link colour is rgb(29, 32, 34), also dark on this page background (separate point, not investigated).
- **Saved Webflow styles (Webflow MCP, read-only, Home page):** the image classes (`mwp-css-nav_secondary-icon`, `-2`, library `sb-nav-secondary-icon`) hold only display block, 1.25rem size, flex-shrink 0, object-fit contain. The link classes hold flex layout, padding, radius, font size, no text decoration and `color: inherit`. No saved filter, opacity or fill on either.
- **Conclusion:** not a saved page style. The darkness is the black SVG with the recolour rule intentionally absent in presets-off mode.

**Checked how:** New Chrome tab on `https://disposable-sb-test-site.webflow.io/` (window resized to 667 wide; the page reported innerWidth 667, innerHeight 757, not 900). JavaScript read computed styles, matched stylesheet rules and fetched the SVG text. Webflow MCP: list sites, list pages, query styles (read only). I closed my tab.

**Still open:** Whether to fix it, and how: that is a design choice (see Needs Michael). Preview and Designer Style-panel views were not read. Interactions and any image settings Webflow MCP cannot expose were not read. Window height was 757, not 900. One of my first script reads was blocked by the tool's output filter and I reran it with simpler output.

**Needs Michael:** Choose how the presets-off menu should show social icons: (a) use icon files that carry a light fill; (b) keep a single-colour file and add an authored rule that recolours it; (c) leave as designed. Recommendation (a), because presets-off is meant to leave styling to the author.

**Next useful action:** Once Michael chooses, apply it on the disposable test site and recheck at 667 px.

**Reviewed at commit:** `1bb385c`.

## 11 November 2026 — Published keyboard, motion and fallback check — Codex (night shift)

**Changed (R-269, R-155):** I checked the published Home page on Disposable SB test site. I did not change the Webflow page, component, styles, CMS, custom code, or publication, and I did not make a backup. I temporarily blocked the candidate script in Chrome, then removed that browser rule and reloaded the page. I did not change the saved Embed.

**Outputs:**
- **Published page:** At 667 × 900 CSS px (DPR 2), the bottom third menu is the Full-width candidate with `data-presets="False"`. Its loaded runtime is the candidate JavaScript pinned to commit `58e09a204a94156aa2a15f8107d30949560a24d8`.
- **Keyboard:** Real Tab moved through the three brand links and triggers in order. Focus was visible on the candidate trigger. Space opened the outer menu, Tab reached Home, and Space opened More. Escape closed More and returned focus to its trigger; a second Escape closed the outer menu and returned focus to the candidate trigger.
- **Reduced motion:** With Chrome emulating `prefers-reduced-motion: reduce`, the open panel's computed transition duration was 0.00001 seconds, compared with 0.28 seconds without emulation. This is computed timing evidence, not a motion recording.
- **Quick reversal:** After restoring the runtime, a rapid click-and-Space reversal on the candidate trigger left the menu closed, with focus on the trigger.
- **Short-height scroll:** At 471 × 400 CSS px, the open Full-width panel extended below the viewport. Its scroll area had equal content and visible heights (298 px); wheel input over the panel did not move it. The social and contact links were below the visible viewport. **Fail: the published candidate did not scroll its panel at this short height.**
- **No-script fallback:** Chrome confirmed that the exact candidate script request was blocked. Space still opened native Details, and the menu links appeared in the accessibility tree. The temporary block rule was removed before reload.
- **Preview:** Not checked. I only opened the published staging page in this run, so there is no Preview evidence here.

**Checked how:** Used the signed-in Google Chrome desktop app and its Responsive viewport on `https://disposable-sb-test-site.webflow.io/`. Read the exact candidate's layout, presets value, script URL and computed panel timing in Chrome DevTools. Used real keyboard input for menu opening, Tab and Escape. Read the DevTools console's blocked-request warning and confirmed links remained available with the script blocked. I closed the staging tab I opened. No other tabs were closed.

**Still open:** The short-height scroll failure needs investigation in a separately authorised follow-up. Preview keyboard, motion and no-script behavior remain unverified. The VIEW RELEASE link pointed outside the named test site, so I did not activate it. Physical-device and assistive-technology checks remain separate.

**Needs Michael:** Nothing to decide for this browser check.

**Next useful action:** Check the same saved candidate in Preview, and investigate the published panel clipping at 471 × 400 before treating scroll containment as passing.

**Reviewed at commit:** `33ef7ce` — checked current project records and Git baseline before this entry.

## 11 November 2026 — Correct Designer opened; backup creation stalled — Codex (night shift)

**Changed (R-268):** I opened the exact Disposable SB test site Designer in Chrome and started the named before backup. Webflow never completed it, so I made no menu or style changes.

**Outputs:** The Designer canvas shows three menu instances. Its Backups panel showed the existing records, but not `boss · brief #480 · before`. After I saved that name, Webflow reported “Site backup started”; the save dialog then remained on “Loading…” with its Save button disabled. I closed a second, duplicate backup prompt without saving it. The original backup remains unconfirmed.

**Checked how:** Called `boss_start`, read the project record and Git baseline, called Webflow MCP `list_sites` (16 sites; the named site is absent), and used the authorised Google Chrome desktop app to open its already-present Designer tab. In Settings → Backups, I entered the exact backup name and pressed Save. I checked the visible notification and backup list; the name never appeared. The three visible menu rows do not establish which one is the saved `0.3.0-rc.1` candidate or its runtime. No Webflow MCP page, class or element records were readable, and no menu styles or structure were changed.

**Still open:** Confirm the named backup in the Designer; then identify the exact saved bottom-menu instance and runtime and perform the R-268 preflight. The Webflow MCP site list still omits the named site.

**Needs Michael:** Nothing new to decide; the site and menu choice are already settled. The backup creation process must complete before any edits.

**Next useful action:** Resume R-268 after the named backup appears in the Backups list. Do not edit the menu while recovery is unconfirmed.

**Reviewed at commit:** `9291947` — checked the project records and Git baseline before this update.

## 11 November 2026 — Lite runtime order settled — Codex (night shift)

**Changed (R-183):** Michael chose for the `sb-nav` version to be released before the SmashBurger Lite Webflow component is built. Lite keeps its agreed `sb-nav` classes; it will not be changed to the older v0.2.9 classes.

**Outputs:** The roadmap and decisions now record the release prerequisite and preserve the rule that the unreleased candidate loader must not be installed. This is a sequencing decision, not a release. No Webflow page, component, class, custom code or CMS item changed; no snapshot or backup was made.

**Checked how:** Read the boss inbox for brief #482 and Michael's selected answer, then checked D-011/D-012, D-020, R-183 and the current release route. Confirmed the project still records v0.2.9 as stable and `0.3.0-rc.1` as unreleased. No browser, Webflow or release check was needed or performed.

**Still open:** The separately authorised `sb-nav` release and its exact URL/integrity values. R-183 remains planned; Lite construction and installation wait for that release.

**Needs Michael:** Nothing to decide on this brief; Michael's choice is recorded.

**Next useful action:** Complete the release gates in the authorised release work, then resume R-183 against the released runtime.

**Reviewed at commit:** `2c80d0f` — checked the current project records and Git baseline before this update.

## 11 November 2026 — R-268 reached the named test page but not its Designer — Codex (night shift)

**Changed (R-268):** I confirmed that the named published test page loads and shows three menu rows, including the bottom candidate. I made no Webflow changes and did not create a backup.

**Outputs:** The Webflow MCP site list did not include “Disposable SB test site”. Chrome displayed the published page at `https://disposable-sb-test-site.webflow.io/`. A Dashboard navigation attempt timed out after 30 seconds; the resulting Chrome state showed a different Designer named “b545 Smashburger Test”, so I did not use it for this brief. The selected site, saved 0.3.0-rc.1 bottom menu and backup name are now authorised, but the site’s Designer and recovery point remain unconfirmed.

**Checked how:** Called `boss_start`, read the project records and Git state, used Webflow MCP `list_sites`, and opened the exact published URL in a new Google Chrome tab. Its accessibility tree showed three navigation rows and the expected test-site links. I closed the tab I opened. No saved Designer instance, runtime version, backup list, style records or element assignments were checked.

**Still open:** Create `boss · brief #480 · before` in the Designer for Disposable SB test site and confirm it appears in Backups; verify the exact saved bottom-menu instance and candidate runtime; then run the R-268 preflight and controlled test. No site or backup state was changed.

**Needs Michael:** Make the exact test site available to the connected Webflow tools and open its Designer in Chrome; the connected site list does not contain it, and the available Designer tab was a different site.

**Next useful action:** Resume after the exact Disposable SB test site is readable in Webflow MCP and its Designer is open in Chrome. Create and confirm the named before backup before any structural or style change.

**Reviewed at commit:** `c6382b9` — checked the current project record and Git baseline before this access check.

## 11 November 2026 — Published dark social icon traced — Codex (night shift)

**Changed (R-269):** I measured and inspected the published bottom menu at the reported 667 CSS px width. No Webflow content, styles, assets or colours changed. Michael's acceptance remains as recorded on R-269.

**Outputs:** On `https://disposable-sb-test-site.webflow.io/` (Home; Webflow page revision not exposed), the third `header.mwp-component-library--sb-nav` is the bottom candidate. It has `data-layout="full-width"`, `data-presets="False"` and variant `mobile-landscape`. Its panel is `.mwp-component-library--sb-nav-panel`; content includes Home, CDN build, Self-hosted, Style guide, More, VIEW RELEASE, Facebook, Instagram, LinkedIn, TikTok, Threads, X, WhatsApp, Telephone and Email.

The Facebook link uses an external 150 × 150 SVG: `https://cdn.prod.website-files.com/6aeb2f272edef7503d4839ad/6aeb43cfc5919a84d5a1d6b4_e4e9a2173656a39df687e7c0dd6335db_Navbar%20Light%20%E2%80%94%20facebook%20icon.svg`. In the open panel its image `filter` is `none`, its computed `fill` is black, its inherited `color` is `rgb(237, 243, 238)`, opacity is 1 and it has no inline style. The SVG's internal path fill was not exposed, so the computed `fill` on the `<img>` does not establish the SVG file's own fill. The panel background is transparent over a root background of `rgb(11, 14, 12)`. The `.mwp-component-library--sb-nav-cta` VIEW RELEASE control has pale text and border (`rgb(237, 243, 238)`) and a transparent background. The screenshot showed the Facebook icon nearly black against that panel, while the CTA remained legible. This rules out a computed image filter as the darkening source, but not a fill inside the external SVG or another authored rule.

The page loaded CSS and JavaScript from the candidate at commit `58e09a204a94156aa2a15f8107d30949560a24d8` (`candidate/dist/navbar-light.css` and `.js`). The measured responsive viewport was 667 × 900 CSS px at DPR 2; `innerWidth` and `innerHeight` read 667 and 900. Google Chrome desktop was used with DevTools Responsive mode. The actual desktop Chrome version was not read; the emulated page user agent reported Android 16 / Pixel 10 / Chrome 157.0.0.0. No Webflow page revision was visible. No screenshot file was saved.

**Checked how:** Opened only the named published Home page in a new Chrome tab, used DevTools Responsive controls, opened the bottom MENU trigger, compared its Facebook image with VIEW RELEASE, and read page attributes, image URL, computed styles and loaded resource URLs in the DevTools Console. The initial viewport screenshot showed three expanded desktop rows; at the measured viewport all three were collapsed before I opened the bottom row. One read-only inspection expression initially failed because its text-based CTA lookup found no match; I used the CTA's exact class selector for the successful read. This was an inspector query error, not a page edit. I closed the tab I opened and returned to the pre-existing Chrome tab.

**Still open:** The external SVG's own path/fill markup and the selected image's authored Webflow Style-panel rules are not available from this page read. Those are the exact remaining data needed to confirm whether the SVG itself is dark or an authored rule changes its appearance. No repair path is proposed from the available evidence. The published page revision and actual desktop Chrome version were not exposed.

**Needs Michael:** Nothing for this bounded observation.

**Next useful action:** Use the asset's SVG markup and the selected image's saved Style-panel declarations in a separately authorised read-only comparison before proposing a repair.

**Reviewed at commit:** `8b5cf38` — checked the current project record and Git baseline before this browser observation.

## 11 November 2026 — Both consumer resize checks recorded — Codex (night shift)

**Changed (R-271):** Verified the released menu resize fix on both named consumer staging homepages. No Webflow content or settings changed. Michael's acceptance remains pending, and the release order is unchanged.

**Outputs:** Both pages loaded the exact v0.2.9 JavaScript loader `https://cdn.jsdelivr.net/gh/madewithpixels/Smashburger-Webflow-Navbar@v0.2.9/dist/navbar-light.js`; MWP also loaded the matching v0.2.9 CSS file. Voice Focus' matching CSS was not separately read in this browser check. The release record names these homepages, but neither page exposes a Webflow publish revision in the visible browser state.

Google Chrome was used. Its version was not recorded. Device emulation used CSS viewport widths/heights of 471 × 500, 500 × 500, 991 × 500 and 992 × 500; DevTools showed DPR 2. A page read at 471 × 500 reported `innerWidth: 471` and `innerHeight: 500`. Other widths/heights are the responsive viewport controls, not separate `innerWidth` reads.

**madewithpixels staging —** `https://madewithpixels-dev.webflow.io/` (homepage; page revision not exposed)

| Requested behaviour | Result |
| --- | --- |
| Same-breakpoint resize with menu open | Pass: opened at 471 × 500 CSS px; remained open after resizing to 500 × 500. |
| Cross to expanded and back | At 991 × 500 the collapsed trigger/menu was available; at 992 × 500 the expanded layout appeared. Returning to 991 restored the collapsed layout. |
| Escape from a fresh open | Pass: Escape closed the menu and returned visible focus to its trigger. |
| Second trigger activation from a fresh open | Pass: the second activation closed the open menu. |
| Link closing from a fresh open | Pass: About closed the menu and navigated to `/#about`. |

No unwanted shift was apparent in the resize screenshots. A numeric scroll offset was not recorded. The About link intentionally moved the page to its section.

**Voice Focus staging —** `https://voice-focus.webflow.io/` (homepage; page revision not exposed)

| Requested behaviour | Result |
| --- | --- |
| Same-breakpoint resize with menu open | Pass: opened at 471 × 500 CSS px; remained open after resizing to 500 × 500. |
| Cross to expanded and back | At 991 × 500 the collapsed menu was shown; at 992 × 500 the expanded links appeared; returning to 991 restored the collapsed trigger. **Finding:** Chrome reported “Blocked aria-hidden on an element because its descendant retained focus” during the change back to collapsed while a menu link had focus. The menu was marked closing/hidden while that link still held focus. |
| Escape from a fresh open | Pass: Escape closed the menu and returned visible focus to its trigger. |
| Second trigger activation from a fresh open | Pass: the second activation closed the open menu. |
| Link closing from a fresh open | Pass: Biography closed the menu and navigated to `/biography`. |

No unwanted shift was apparent in the resize screenshots. A numeric scroll offset was not recorded. The Biography link intentionally navigated to another page. The accessibility warning is a browser observation and has not been separately tested with assistive technology.

**Checked how:** Used only the authorised Google Chrome desktop app and the two named published staging homepages. Inspected each page's loaded script URL in DevTools, read CSS viewport dimensions from the responsive controls, resized the open collapsed menu within the breakpoint and across the 991/992 px edge, and used fresh opens for Escape, second-trigger and link closing. Focus return was checked from the browser's visible focus ring/accessibility state. Screenshots and page accessibility state are observational evidence; no separate test suite, mobile device, assistive technology or Webflow revision readback was used. Closed the tabs opened for this check and returned to the pre-existing Chrome tab.

**Still open:** Michael's review and acceptance. Chrome's version and numerical scroll offsets were not captured. Voice Focus emitted the focus/`aria-hidden` warning described above.

**Needs Michael:** Review the two live staging observations and decide whether to accept R-271; keep this separate from the release order.

**Next useful action:** Michael reviews the recorded behaviour and the Voice Focus focus warning; no further site changes are authorised by this check.

**Reviewed at commit:** `beb74a3` — checked the project records and current Git baseline before the browser checks.

## 11 November 2026 — Single-menu short-height check completed — Codex (night shift)

**Changed (R-269):** The standalone Full-width menu scrolls internally at 471 × 500 CSS px, and its links fit without scrolling at 471 × 900 CSS px. No reproducible failure appeared, so no CSS fix was opened.

**Outputs:** Opened `file:///Users/michaelauty/Work%20on%20MacStudio/Smashburger-Webflow-Navbar/webflow/fixtures/full-width-short-height.html` in Google Chrome. The page loaded the checked-in candidate `0.3.0-rc.1` assets from the clean local baseline `6246bea77ffdae1a374251bff7ca684400de0c2d`: `candidate/dist/navbar-light.css` SHA-256 `22ff5988ce1144dff4eef02b3f25abf3394f84660d4344f7cecb5dd6f8c8af7c`; `candidate/dist/navbar-light.js` SHA-256 `af03d79ba1495e8f109b2b84860d4e317e6bda7c9a50847a1447460d9e663ca7`. The fixture has one Full-width menu and presets off.

- At **471 × 500**, the open panel bounds were x=0, y=56, width=471, height=428 CSS px (bottom=484). `clientHeight` was 428 and `scrollHeight` was 480, with `overflow-y: auto`. A wheel over the panel moved its own `scrollTop` from 0 to 52 while page `scrollY` stayed 0. Tab reached Contact us; the visible focus indicator moved with the final link into view. Enter activated it, closed the menu and changed the URL fragment to `#contact`.
- At **471 × 900**, the panel bounds were x=0, y=56, width=471, height=480 CSS px (bottom=536). `clientHeight` and `scrollHeight` were both 480; `overflow-y` was `auto` and `scrollTop` was 0. The entire link list fit. Tab reached Contact us with a visible focus indicator. Enter activated it, closed the menu and changed the URL fragment to `#contact`.
- The screenshot evidence was observed in Chrome at both responsive sizes, with Contact us focused at each size. No screenshot file was saved. Geometry and scroll values were read in Chrome DevTools. The browser was Google Chrome; its version was not recorded.
- Compared with the different published test page observed on 10 November: that page was 667 CSS px wide with three stacked instances and an open bottom menu. Its viewport height was not read. All bottom-menu links were exposed, while parts of the upper rows were obscured by the other stacked menus; no per-menu scroll values or Contact us activation were tested there. That stacked-page observation does not contradict the single-menu result.

**Checked how:** Followed `webflow/fixtures/full-width-short-height-use.md`; opened only the named local fixture in the authorised Chrome app. Used the responsive viewport controls for the two specified CSS sizes, read panel geometry and computed overflow in DevTools, wheeled over the open panel, tabbed from Menu to Contact us, checked the visible focus state and activated the link. The URL fragment confirmed the destination at both sizes. Compared only with the 10 November record in `webflow/r269-published-667-comparison-2026-11-10.md`. No Webflow page or project was opened or changed. This is local-fixture evidence, not Designer, Preview or published-page evidence. The exact Chrome version was not checked.

**Still open:** R-269's Designer, Preview and published comparisons across layouts, authored styles, breakpoints and short heights remain open. This fixture covers one local Full-width menu only. Michael's acceptance remains unchanged.

**Needs Michael:** Nothing for this local check.

**Next useful action:** Continue the separately authorised R-269 site comparisons; use this result only as evidence for the single-menu local short-height case.

**Reviewed at commit:** `6246bea` — checked the project records and clean local baseline before the fixture observation.

## 10 November 2026 — Lite build held at runtime and blank-project gates — Codex (night shift)

**Changed (R-178–R-185):** No Webflow project, component or page was read or changed. The native Lite build and clone trial remain on hold.

**Outputs:** The local Lite integrity check passed for all seven prepared files. The released v0.2.9 runtime uses the older class family; the matching `sb-nav` loader remains an unreleased candidate and is not installable. Asked Michael to choose the runtime direction and name the blank test project and authorised recovery point. No backup or snapshot was made.

**Checked how:** Ran `npm run check:lite`; inspected the maintained runtime selectors, Lite build/trial sheets, accepted scope and release record. These are local checks only. No Webflow site or Chrome page was opened.

**Still open:** A released runtime matching the chosen Lite class family; a named, confirmed blank project and recovery point; native component construction; separate build and blank-project observed evidence; Canvas, breakpoint, keyboard/focus, no-script, asset, overflow and Console checks.

**Needs Michael:** Choose whether Lite waits for a released `sb-nav` runtime or changes to the existing v0.2.9 classes; name the exact blank project and authorised recovery point. The brief's instruction not to make or record a backup conflicts with its structural-work gate requiring a named before backup.

**Next useful action:** Resume after Michael's replies and after a compatible released runtime is available; then confirm the named project and its recovery point before any structural change.

**Reviewed at commit:** `b68c8e3` — checked the current project record and local Lite integrity/runtime boundary for brief #458.

## 10 November 2026 — R-268 held for exact site and recovery authority — Codex (night shift)

**Changed (R-268):** No Webflow site or style record was read or changed. The test remains on hold because this brief does not identify the exact disposable site, menu/runtime or permitted recovery point.

**Outputs:** Asked Michael in boss to confirm those details. The brief's structural-work gate requires a named before backup, while its publishing note says not to make or record any backup. I will not unlink or write styles until that conflict and the target are resolved.

**Checked how:** Read the current project records, R-268 preflight and evidence requirements, Git state, and the boss inbox for this run. No Webflow read, Chrome check, backup, snapshot or site change was attempted.

**Still open:** Duplicate-class preflight on the exact site; before-state IDs and assignments; deterministic-write assessment; linked-sibling control; authorised style change and recovery evidence; desktop/mobile geometry and keyboard checks.

**Needs Michael:** Choose the disposable site, exact menu/runtime and named recovery point, and clarify whether a before backup is authorised for this structural test.

**Next useful action:** Continue the controlled R-268 test only after the exact target and recovery authority are confirmed.

**Reviewed at commit:** `9804c05` — checked the current project record and Git state before holding at the access gate.

## 10 November 2026 — R-269 styling comparison stopped before site access — Codex (night shift)

**Changed (R-269):** No Webflow content or styles were changed. I could not begin the five-layout comparison because the authorised Chrome window could not be opened, and the named disposable site could not be matched in the Webflow site list.

**Outputs:** `cua.getApp("Google Chrome")` returned `Computer Use server error -10005: cgWindowNotFound`. The read-only Webflow site list contained no site named “Disposable SB test site”, so I could not confirm the exact test target or candidate instance. I made no styling or structural changes and took no backup. No before-state snapshot was needed because nothing was changed.

**Checked how:** Used the user-authorised Chrome desktop entry exactly as specified, then made a read-only Webflow site-list request for the named target. Neither produced a usable target page. I did not try another browser route or touch another site.

**Still open:** Dropdown, Full-width, Left, Right and Overlay with presets off; Flex/Grid comparisons including stale tracks and host styles; Style-panel edits for the panel, primary/contact links, CTA and trigger; Canvas-open and Preview screenshots at desktop/mobile widths; computed styles; and linked/unlinked evidence. Published comparison is also unchecked.

**Needs Michael:** Restore Chrome access to the named disposable site and make its exact site identity available to the Webflow account used for this brief.

**Next useful action:** Re-run the authorised comparison once Chrome opens the named site and its exact Webflow identity can be confirmed.

**Reviewed at commit:** `e7f6473` — checked project records and local Git state before attempting the authorised site access.

## 10 November 2026 — Dark-icon source trace stopped at Chrome page access — Codex (night shift)

**Changed (R-269):** No Webflow content, assets or colours were changed. The exact published icon source could not be read in Chrome.

**Outputs:** The named Chrome window was “Disposable SB test site”, but Chrome’s accessibility view exposed only the macOS Edit menu, even after Escape. Its screenshot control returned `Screenshot unavailable for /Applications/Google Chrome.app`. This does not establish the current URL, loaded page version, browser version, CSS viewport, selected menu, image URL or inline SVG, image fill/filter, panel background, or authored/computed styles. No current page observation or screenshot was obtained.

The existing local source trace identifies a candidate explanation, not a confirmed cause on the published page: presets-off CSS omits the rule that recolours single-colour social/contact images to follow link text, leaving the selected images to show their source colours and authored image styling. To distinguish dark source artwork from page/runtime styling, the exact selected image bytes or SVG fill and the image’s authored/computed style on the matched menu instance are still needed. The previous 667 px note is historical and does not supply those values.

**Checked how:** Opened the authorised Google Chrome app as instructed, read the existing “Disposable SB test site” window, tried Escape to dismiss the exposed Edit menu, and requested a screenshot. The exact screenshot error is recorded above. Per the access boundary, I did not try a different browser route or inspect another page. No Preview comparison, asset export or style readback was possible.

**Still open:** Current published URL and loaded version; measured 667 CSS px viewport and browser version; exact bottom-menu selectors, variant and content; selected social image URL/SVG data; image fill/filter; panel background; relevant authored/computed styles; comparison with one legible control. The candidate CSS explanation remains unverified against the current published instance.

**Needs Michael:** Restore Chrome page reading for the named Disposable SB test site window so the matched menu and its selected image/style values can be inspected.

**Next useful action:** Re-run the bounded icon trace when Chrome exposes the page; record the exact element, viewport, source art and computed styling before considering a repair.

**Reviewed at commit:** `3b3fa12` — checked current project records and Git state before the authorised Chrome attempt.

## 10 November 2026 — Staging resize checks stopped at Chrome page access — Codex (night shift)

**Changed (R-271):** No staging site or Webflow content was changed. Neither consumer page was verified.

**Outputs:** The authorised Google Chrome app opened. I created a new tab and attempted to open the madewithpixels staging homepage, but Chrome's accessibility state remained “New tab”; its screenshot control returned “Screenshot unavailable for /Applications/Google Chrome.app.” I closed the tab I opened and returned to the existing “Disposable SB test site” window. The exact staging page, loaded site revision, browser version and CSS viewport therefore remain unobserved.

Expected loader identity from the release record is v0.2.9. The loaded runtime and actual collapse boundary could not be read. The following records are outcomes of the access stop, not passes or failures of menu behavior.

**madewithpixels staging —** `https://madewithpixels-dev.webflow.io/` (release-record homepage)

| Requested behaviour | Result |
| --- | --- |
| Same-breakpoint resize with menu open | Not checked; page unavailable |
| Cross to expanded and back | Not checked; boundary and widths unknown |
| Escape from a fresh open | Not checked |
| Second trigger activation from a fresh open | Not checked |
| Link closing from a fresh open | Not checked |

Expected loader: v0.2.9 per the release record; loaded loader not verified. CSS viewport widths and browser version not measurable. Focus return and unwanted page shift not checked.

**Voice Focus staging —** `https://voice-focus.webflow.io/` (release-record staging homepage)

| Requested behaviour | Result |
| --- | --- |
| Same-breakpoint resize with menu open | Not checked; page unavailable |
| Cross to expanded and back | Not checked; boundary and widths unknown |
| Escape from a fresh open | Not checked |
| Second trigger activation from a fresh open | Not checked |
| Link closing from a fresh open | Not checked |

Expected loader: v0.2.9 per the release record; loaded loader not verified. CSS viewport widths and browser version not measurable. Focus return and unwanted page shift not checked.

**Checked how:** Used the authorised Google Chrome desktop app only. After creating a new tab, I entered the madewithpixels staging homepage address and submitted it; the accessibility state continued to show “New tab.” The app screenshot call returned the exact unavailable message above. I did not open the Voice Focus page after this access failure. I closed the one tab I created. No browser page or menu behavior is claimed as checked.

**Still open:** Both sites' loaded runtime, actual collapse boundary, exact CSS viewport widths and all five requested behaviors; focus return and page-shift observations on both sites. The expected v0.2.9 loader identity comes from `webflow/v0.2.9-release-verification.md`, not a page readback in this check.

**Needs Michael:** Restore Chrome page access so the two staging pages can be read through the desktop controls.

**Next useful action:** Re-run the two staging checks when Chrome page access is available. Keep Michael's pending review separate and leave the release order intact.

**Reviewed at commit:** `071b823` — checked the current project record and git state before the Chrome attempt.

## 10 November 2026 — Preview reproduction blocked by Chrome page-read failure — Codex (night shift)

**Changed (R-272/R-155):** No Preview page, saved content or custom-code setting was changed. A fresh compiler reproduction could not be captured.

**Outputs:** The authorised Google Chrome app opened on a window titled “Disposable SB test site”. The desktop control then returned “The browser access host is unavailable” when asked to read the page. This does not establish the current URL, saved Home revision, selected instance, custom-code setting, CSS viewport, Console or Network state. No claim is made about a fresh compiler result. The previous 10 November capture remains the only Preview evidence: a general `webflow.js:501` error appeared before a cleared-log reload redirected to sign-in; it did not identify the failing source or establish a duplicate-name cause.

**Checked how:** Called the authorised Chrome app entry and requested its accessibility state. Chrome returned the exact access-host error before the page could be read. Per the brief's stop rule, I made no further browser attempt. No Designer or Webflow MCP state was read. No screenshot, fresh Console/Network capture, custom-code comparison, or viewport measurement was obtained.

**Still open:** Fresh reproduction on the exact saved Home page; selected instance and revision; Preview custom-code setting; measured CSS viewport; Console and Network evidence; and any enabled/disabled comparison. The duplicate-name explanation remains a hypothesis, not reproduced evidence.

**Needs Michael:** Restore Chrome page-read access for the authorised desktop controls so the existing Preview capture can be repeated.

**Next useful action:** Re-run brief #451 once Chrome can expose the page. Capture the first specific compiler diagnostic and only inspect requests tied to it; keep the duplicate-name hypothesis separate unless the evidence names it.

**Reviewed at commit:** `c4665f7` — read the current Preview capture record and relevant status before the authorised Chrome access attempt.

## 10 November 2026 — Short-height fixture browser access unavailable — Codex (night shift)

**Changed (R-269):** No fixture behavior was changed or verified. The required Google Chrome app opening call timed out after 30 seconds, before the fixture could be opened.

**Outputs:** The use note identifies the exact local fixture and candidate CSS/JavaScript paths. This is source/use-note evidence only; it does not establish the loaded version, viewport, rendered panel geometry, scrolling, focus or link activation. The prior 471 × 500 observation was on a three-menu stacked published page and remains a separate fixture result.

**Checked how:** Read the fixture use note, HTML and prior stacked-page record. Attempted `cua.getApp("Google Chrome")` as required; the CUA call timed out and reset its kernel. No browser page opened and no screenshot or geometry evidence was captured. The 471 × 500 and 471 × 900 checks, wheel/keyboard reachability, Contact us activation and comparison against the standalone fixture remain undone. No files beyond this status note were changed.

**Still open:** Both requested viewport observations and any reproducible single-menu failure remain unobserved. No CSS fix is justified by current evidence.

**Needs Michael:** Chrome must be open and available to the desktop controls before a follow-up can inspect the local fixture.

**Next useful action:** Re-run the bounded fixture check in Chrome when the app-opening control works.

## 10 November 2026 — Integrated candidate check recorded — Codex (night shift)

**Changed (R-121, R-125, R-269, R-272):** Ran the first integrated local candidate check after the recent guard and test updates. Added a revision record while preserving the earlier evidence pack as history. No candidate or released delivery bytes, pins, dependencies or Webflow content changed.

**Outputs:** The candidate rebuilt byte-for-byte across all 19 paths. All 17 protected v0.2.6 files matched their Git baseline; stable working delivery files matched v0.2.9. Runtime namespace, compatibility, contracts and CSS guard passed. The serial suite recorded 695 passed, 0 failed and 15 TODO. Repeated Embed, resize, both rollback baselines and authored Grid coverage appeared in the aggregate's intended serial test mode. The Library CSS comparison retains its known trailing-whitespace-only one-byte difference.

**Checked how:** On clean `main` revision `bc63d67a609d16bb1447d245e94f3a92bfdba5bd`, ran `npm run check:release` once; exit 0. The output included reproducible candidate bytes, protected-release and retained-contract checks, CSS alias expansion and the complete serial source/candidate suite (710 total tests). `git diff --check` passed before recording this result. The check did not write tracked candidate files. Details and limits are in [the integrated revision record](webflow/evidence/candidate-integrated-check-bc63d67-2026-11-10.md).

**Still open:** Browser, Webflow Designer/Preview/published, actual Library, CDN and hosted workflow behavior remain unchecked. The 15 TODOs are documented v0.2.9 behaviors in immutable outputs. No promotion or release-order change follows from this local pass. Acceptance remains pending.

**Needs Michael:** Nothing to finish this local check; review and acceptance remain his.

**Next useful action:** Continue the separately queued daytime rendered checks and keep release promotion behind its existing approval and hosted/CDN gates.

**Reviewed at commit:** `bc63d67a609d16bb1447d245e94f3a92bfdba5bd` — verified clean status and ran the integrated gate once before recording the result.

## 10 November 2026 — Release summaries distinguish skipped checks — Codex (night shift)

**Changed (R-125):** The release summary now reports GitHub's `skipped` outcome and a missing outcome as “not run”. Added offline regressions for dependency setup failure, a failed source test followed by successful independent checks, and cancelled/unavailable results. No workflow, triggers, permissions, gates, released files, pins or dependencies changed.

**Outputs:** The scenarios write to temporary summary files and verify the checked revision, current package version, failing step and all seven workflow result rows. A setup failure retains the install failure and shows dependent checks as not run. A source-test failure remains named while independent checks pass. Cancellation stays visible, while an absent outcome is not run.

**Checked how:** Baseline `5776a370dff56bef8a9fbd9736159f1549e13f61`; read the documented local troubleshooting guide and existing status simulations first. The initial new regression run exposed that `skipped` was printed literally; after normalisation, `node --test tests/write-release-summary.test.mjs` passed (3/3). `node --check scripts/write-release-summary.mjs` and `git diff --check` passed. Inspected `.github/workflows/release-check.yml`: the summary step uses `always()`, but invokes a script from the checkout, so after checkout failure the script is unavailable. Fixing that requires a separately authorised workflow change. No GitHub run, Actions expression evaluation or hosted summary rendering was checked.

**Still open:** A real GitHub Actions run must confirm the summary rendering and the checkout-failure path. Existing workflow triggers, permissions and gate coverage were left untouched.

**Needs Michael:** Nothing to finish this local regression work; review and acceptance remain his.

**Next useful action:** Run the release workflow in GitHub during an authorised release check and inspect its job summary, including the early checkout-failure behavior.

**Reviewed at commit:** `5776a370dff56bef8a9fbd9736159f1549e13f61` — inspected the script, documented simulations and workflow invocation before editing.

## 10 November 2026 — Lite preflight reports broken inputs without stopping — Codex (night shift)

**Changed (R-181, R-182, R-183):** The seven-file Lite check now reads each input inside its own file check. A missing file or broken local target is reported against its named file, and remaining checks for that file are marked skipped. Independent files continue to report. The remote/candidate loader rejection and explicit unreleased warning remain in place.

**Outputs:** A clean run reports all seven files passing. In two disposable copies, removing the trial sheet reports `required input is missing` under that file; breaking the workbench stylesheet target reports the missing target under the workbench HTML. Each broken copy exits non-zero, with six unaffected files passing. Source examples, released assets and pins were not changed.

**Checked how:** At baseline `3086d71`, `npm run check:lite` passed 7/7. Before the fix, disposable missing-input and broken-target copies both exited 1 before any per-file results, with respectively an uncaught `ENOENT` stack and an uncaught assertion stack. After the fix, `npm run check:lite` passed 7/7; the two disposable copies each exited 1, reported one failure and six passing files. `node --check scripts/check-lite-integrity.mjs` and `git diff --check` passed. Temporary copies were removed.

**Still open:** No browser, Webflow, rendering or clone-flow behavior was checked. Michael's acceptance remains pending.

**Needs Michael:** Nothing to finish this local checker repair.

**Next useful action:** Review the local preflight change; keep Webflow construction and blank-project checks under their existing authorised gates.

**Reviewed at commit:** `3086d71` — recorded the clean baseline and both failure modes in disposable copies before editing.

## 10 November 2026 — CSS guard catches nested author rules — Codex (night shift)

**Changed (R-269):** Closed two reproduced gaps in the local CSS guard. It now checks rules nested in grouping rules such as `@supports` and `@container`, and grants the three existing display behavior exceptions only to their exact selectors. Added positive and negative regressions. No shipped CSS, generated delivery, release pin or Webflow content changed.

**Outputs:** The guard catches high-specificity author rules inside nested groups and broad display rules that merely mention an expanded root, submenu or icon selector. The current collapsed-trigger, closed-submenu and two-line-icon behavior selectors remain exempt. Zero-specificity defaults remain allowed.

**Checked how:** Before the repair, `node --test tests/runtime-styling-contract.test.js` reproduced both gaps (11 passed, 2 failed). Afterward it passed (13/13). `npm run check:runtime-css` passed against source, candidate readable and minified CSS, and all configured Webflow and Library Embed CSS. An initial guard comparison exposed CSSOM serialization differences for unquoted `false` and spaces around `>`; the exact matches now allow those equivalent serializations. `git diff --check` passed.

**Still open:** No browser, Webflow, Canvas, Preview, published page or authoring behavior was checked. Michael's R-269 acceptance remains pending.

**Needs Michael:** Nothing to finish this local guard repair.

**Next useful action:** Review the local guard change, then continue the separately queued integrated candidate and rendered R-269 checks.

**Reviewed at commit:** `127efee` — reproduced both reported guard gaps before editing, then compared the actual source and generated CSS with the repaired guard.

## 10 November 2026 — Runtime CSS guard runs as a command — Codex (night shift)

**Changed (R-269):** Moved the runtime CSS guard's direct-entry check to module scope. Imports remain quiet, while the command now runs the guard. Added one regression for its clean and planted-failure command paths.

**Outputs:** `npm run check:runtime-css` now prints its pass result. The regression's disposable readable CSS delivery with a high-specificity author `display` rule exits 1 and names `candidate readable CSS`; its clean delivery exits 0. Candidate building still invokes the same exported guard. Candidate and stable artifact bytes were not changed: the build wrote only to a temporary output tree, and the working-tree changes are limited to the guard, its regression and this entry.

**Checked how:** At baseline `c117ef8`, `npm run check:runtime-css` exited 0 with no result. After the change, `node --test tests/runtime-css-guard-cli.test.js` passed (1/1), including clean (0) and planted violation (1); importing the guard printed only the explicit import-safety marker; `npm run check:runtime-css` printed the expected result and exited 0. `node scripts/build-all.mjs` with `SMASHBURGER_BUILD_OUTPUT_ROOT` set to a temporary directory completed and printed the same guard result. `git diff --check` passed. The script, npm command and builder all resolve to `scripts/check-runtime-style-specificity.mjs`; builder calls its exported function.

**Still open:** No browser, Webflow, published or authoring behavior was checked. Michael's acceptance remains pending.

**Needs Michael:** Nothing to finish this local guard repair.

**Next useful action:** Commit the focused guard and regression repair; keep the separate runtime-CSS gap checks and rendered R-269 gates in their own briefs.

**Reviewed at commit:** `c117ef8` — recorded the silent baseline, compared the package and builder wiring, then exercised the direct command and isolated build.

## 10 November 2026 — Larger follow-up briefs prepared — Codex

**Changed (R-115, R-121, R-125, R-126, R-155, R-178–R-185, R-268, R-269, R-271, R-272):** Prepared 15 follow-up briefs with standalone access, scope, checks and handoff instructions in every brief.

**Outputs:** [Next shift and daytime brief pack](webflow/smashburger-next-briefs-2026-11-10.md). Five Code-only briefs, five daytime observations and five held trials. No brief was queued.

**Checked how:** Reviewed the seven shift commits since `571778b`, the current Boss inbox and the remaining roadmap and evidence. A bounded local call to `npm run check:runtime-css` returned exit zero without a guard result. The first proposed brief addresses that verified entry-point symptom. No runtime code changed.

**Still open:** The draft jobs and all separate release, Webflow and acceptance gates.

**Needs Michael:** No product choice for the first five briefs. Held trials need their named prerequisites and authority.

**Next useful action:** Queue the standalone CSS guard repair first. Run the integrated candidate check after the new local changes.

**Reviewed at commit:** `bf4d7f0`.

## 10 November 2026 — Lite check names an unreleased loader install — Codex (night shift)

**Changed (R-181, R-183):** Tightened the local Lite check so the example must include its intended local runtime stylesheet and script, and so an install-like remote or candidate runtime asset is identified directly.

**Outputs:** The unchanged examples still pass. A disposable copy with the illustrative candidate URL wired into a script tag now fails with `examples must not install a remote or candidate runtime asset: https://cdn.jsdelivr.net/gh/madewithpixels/Smashburger-Webflow-Navbar@v0.3.0-rc.1/dist/navbar-light.js`. The URL was never requested. The shipped guide's explicit warning and legitimate reference text remain unchanged. No released files, pins or Webflow content changed.

**Checked how:** `npm run check:lite` passed on unchanged files (7/7) before the edit and after it. On a disposable copy, the same check failed only the example file (6/7) with the loader-specific message above; no request was sent. `git diff --check` passed. No browser, Webflow or actual Lite install was checked.

**Still open:** The actual Lite install still needs a released runtime and the blank-project trial in the [Lite trial sheet](webflow/lite-blank-project-trial-sheet.md). Michael's acceptance remains pending.

**Needs Michael:** Nothing to finish this local checker brief.

**Next useful action:** Commit this bounded checker change; later, under authorised release and trial briefs, test the released runtime in a blank project.

**Reviewed at commit:** `c184f4b` — checked the project records and current Lite checker before running the required baseline and disposable negative checks.

## 10 November 2026 — Authored Grid checked in all five layouts — Codex (night shift)

**Changed (R-269):** Extended the authored Grid and host-style fixture from Overlay to Dropdown, Full-width, Left and Right; Overlay remains covered. The existing five-layout Flex fixture is unchanged.

**Outputs:** Every layout has a named local authored Grid result. Each confirms author-set Grid display, columns and alignment, plus authored width/background, opinionated host color/padding and presets-off. Updated the local coverage map. No runtime CSS or Webflow content changed.

**Checked how:** The required first check, `node --test tests/runtime-styling-contract.test.js`, passed on unchanged files (6/6). After the fixture expansion, it passed 11/11, including named Dropdown, Overlay, Left, Right and Full-width subtests. `git diff --check` passed. No declaration won over author control and no JSDOM limitation arose. No browser, Canvas, Preview or published check was run; JSDOM results do not establish rendered Webflow behavior. Michael's acceptance remains pending.

**Still open:** Designer, Canvas, Preview and published cascade behavior remain unchecked under the separate R-269 gates.

**Needs Michael:** Nothing to finish this local test coverage brief.

**Next useful action:** During an authorised daytime R-269 check, compare authored Grid settings in Designer, Preview and the published test page.

**Reviewed at commit:** `f2ab3fe` — checked the required focused test before editing and reran it after extending the fixture.

## 10 November 2026 — README points to the matching installed-version Embed — Codex (night shift)

**Changed (R-121, R-124):** Clarified the README's delivery guidance and repository map so the v0.2.6 shared Library install is distinguished from the current stable v0.2.9 files and the unreleased candidate.

**Outputs:** Added links to both exact v0.2.6 tagged Embeds and identified the unversioned top-level Embed and loader as v0.2.9. The stable CDN JavaScript path is documented as `dist/navbar-light.js`, matching the bytes authenticated by its Subresource Integrity value. Marked `candidate/` and its illustrative loader as unreleased. No released file, installed pin, component or Webflow site changed.

**Checked how:** Read both tagged CDN loaders and confirmed their versions, repository paths, CSS and JavaScript filenames. v0.2.6 identifies `Webflow-Navbar-Light@v0.2.6` and `dist/navbar-light.min.js`; v0.2.9 identifies `Smashburger-Webflow-Navbar@v0.2.9` and `dist/navbar-light.js`. Confirmed the README now directs the shared Library install to v0.2.6 tagged files and stable use to the v0.2.9 top-level files. `git diff --check` passed. No browser, Webflow or hosted-link check was run.

**Still open:** No pin or installed component was changed; any desired Library upgrade is a separate follow-up. Michael's acceptance remains pending.

**Needs Michael:** Nothing to finish this documentation brief.

**Next useful action:** Use the tagged v0.2.6 Embed when maintaining the existing shared Library install; consider any Library upgrade only under a separate authorised brief.

**Reviewed at commit:** `7236805` — checked the project records, local tags and both tagged loaders before editing the README.

## 10 November 2026 — Rollback rehearsal names both legacy baselines — Codex (night shift)

**Changed (R-115, R-121):** Made the offline rehearsal's normal legacy baseline explicit as v0.2.9 and added a separate tagged v0.2.6 Library Embed rollback case.

**Outputs:** The three standard delivery cases now state v0.2.9. The additional Library case reads the v0.2.6 Embed from the local Git tag, upgrades to the candidate Embed, and restores the v0.2.6 delivery descriptor and bytes for the rollback check. Updated the rehearsal note to distinguish the old Library baseline from current top-level delivery. No released artifact, pin, production mapping or Webflow site changed.

**Checked how:** At baseline `b7114a0`, confirmed unprefixed `dist/` and `webflow/` delivery inputs matched local tag v0.2.9, while the note said v0.2.6. SHA-256 comparisons confirmed the current unprefixed Embed and paired distribution files match the v0.2.9 tag and differ from v0.2.6. `node --test tests/migration-rollback.test.js` passed 7/7, including exact fixture rollback, tagged Embed rollback and existing preservation assertions. `git diff --check` passed. No browser, Webflow, Library update or cloned-site check was run.

**Still open:** The named cloned-Webflow upgrade and rollback remains untested; local simulation does not establish Library or published behavior. Michael's Acceptance remains pending.

**Needs Michael:** Nothing to finish this local rehearsal update.

**Next useful action:** Use the separate R-115 clone checklist during an authorised daytime Webflow rehearsal to record an actual v0.2.6 Library rollback.

**Reviewed at commit:** `b7114a0` — checked the existing fixture, note, relevant roadmap entries and local tag bytes before changing the rehearsal.

## 10 November 2026 — Single-menu short-height fixture prepared — Codex (night shift)

**Changed (R-269):** Prepared an offline Full-width fixture so a daytime check can observe the short-height menu without the stacked rows on the published test page.

**Outputs:** The fixture uses one native menu, ten navigation links, presets off, and the checked-in candidate CSS and JavaScript. The last link is Contact us and points to a visible destination section. Its use note gives 471 × 500 and 471 × 900 CSS pixel viewports and asks the observer to record last-link reachability, panel scrolling and keyboard focus. No runtime or CSS fix was made.

**Checked how:** Read the HTML structure and relative asset paths; confirmed one root, one details/summary trigger and one adjacent navigation panel with a single link tree. Confirmed the contact destination is present. Existing candidate asset files have no working-tree changes. Existing fixtures were not equivalent: the Full-width example has stacked menus, and the single-menu native example lacks the candidate assets and long content. `git diff --check` passed. No browser check was run.

**Still open:** The rendered fixture has not been opened or observed. Whether the final link is reachable and the panel scrolls at either viewport remains unknown. R-269 runtime and CSS changes require a separate brief if a rendered observation demonstrates a failure.

**Needs Michael:** Nothing for this prepared local fixture.

**Next useful action:** Open the fixture in daytime Chrome at the two noted CSS viewport sizes and record the single-menu observations.

**Reviewed at commit:** `e6d1b89` — checked the local record, candidate assets, existing fixtures and recent history before preparing this page.

## 10 November 2026 — Repeated candidate Embed check added — Codex (night shift)

**Changed (R-272):** Added one offline regression that loads two copies of the checked-in candidate Embed as separate inline script blocks in the same JSDOM page, with a separate native menu in each root.

**Outputs:** Both menus initialise, receive distinct panel relationships and retain their own runtime instances. Opening the first menu emits one open lifecycle and leaves the second menu closed without events. Inline and JSDOM script errors are captured and must be absent. The test executes the actual candidate Embed twice; it does not compare script strings. Repeated evaluation is therefore exercised for both top-level redeclaration errors and duplicate event binding/initialisation.

**Checked how:** `node --test tests/repeated-embed.test.js` passed (1 test, 0 failures). JSDOM external resource fetching is disabled by omitting its `resources` option. `git diff --check` passed. The repeated test inputs are the same checked-in candidate file, so the saved Library parity check was not needed. No generator, delivery file, dependency, browser, Webflow page or published page changed.

**Still open:** Webflow Preview's general `CompilationError: Invalid source code` remains a separate, unidentified compiler issue; the saved capture does not name a duplicate declaration or script. The published-page Console check was not run. Neither is explained or cleared by this local regression. Michael's acceptance remains pending.

**Needs Michael:** Nothing to finish this local regression brief.

**Next useful action:** In a separately authorised daytime check, capture the Preview compiler result and published-page Console independently, without attributing either to repeated script names unless the evidence names them.

**Handoff:** The Preview capture from 10 November records the general `webflow.js:501` error and the limits of that observation. It is not evidence of a duplicate-script failure. The published-page Console remains uninspected.

**Reviewed at commit:** `3dda43b` — checked the current candidate Embed, existing Lite repeat-initialisation coverage, R-272 records and recent local history before adding this distinct repeated-script case.

## 10 November 2026 — R-271 resize evidence gaps closed locally — Codex (night shift)

**Changed (R-271):** Added distinct local cases for an open menu surviving a same-breakpoint handler call and for two native Summary activations opening then closing the menu. Updated the resize coverage map with the exact evidence and harness behavior.

**Outputs:** Both local evidence gaps now have named passing cases. No runtime, released file, pin or dependency changed. This records test evidence only; it does not change R-271 acceptance or its staging evidence.

**Checked how:** At baseline `571778b`, `node --test --test-name-pattern='keeps an open collapsed menu|native Summary activation twice' tests/navbar-light.test.js` passed both selected tests (2 pass, 0 fail). The breakpoint case calls the maintained handler directly, keeps the menu open, verifies both links and accessible panel state, and checks focus remains on its link. The Summary case uses two JSDOM `summary.click()` activations and waits for the closed lifecycle event; native Details activation is modelled by this harness. No browser or staging checks were run.

**Still open:** Voice Focus and madewithpixels staging behavior and Michael's acceptance remain open.

**Needs Michael:** Nothing to finish this local evidence work.

**Next useful action:** Check the menu on both staging pages during daytime, including same-breakpoint resizing and a second Summary activation.

**Reviewed at commit:** `571778b` — checked the coverage map, maintained handler, test cases and recent local project records before adding these focused cases.

## 10 November 2026 — Next night-shift briefs prepared — Codex

**Changed (R-115, R-121, R-124, R-181, R-183, R-269, R-271, R-272):** Prepared seven independent local briefs covering resize, repeated Embeds, a short-height fixture, rollback version evidence, README install pointers, authored Grid and Lite loader protection.

**Outputs:** [Copy-ready night-shift briefs](webflow/smashburger-night-shift-briefs-2026-11-10.md), ordered with the strongest work first. The briefs have not been queued or run.

**Checked how:** Compared the Boss inbox, recent shift results, roadmap dependencies, named test gaps, source paths and the two locally tagged loaders. The only commits since the prior reviewed baseline were the testing proposal and its checklist formatting.

**Still open:** The briefs' implementation and all separate live, release and acceptance checks.

**Needs Michael:** No product decision is needed for the local work in these briefs.

**Next useful action:** Paste the briefs into Boss in the listed order with repository access only.

**Reviewed at commit:** `b52712d`.

## 10 November 2026 — Risk-weighted testing proposal — Codex

**Changed (R-269, R-121, R-125, R-181, R-182, R-183, R-185):** Prepared a guide for choosing focused development checks, when to broaden them, and which checks belong at release, rollout and recovery.

**Outputs:** [Testing priorities proposal and brief template](webflow/testing-priorities-proposal-2026-11-10.md). No code, tests, workflow, roadmap state, Boss tasks or release policy changed.

**Checked how:** Compared the project rules and accepted decisions with the recent shift evidence, workflow, local commands and Webflow trial records. Checked the proposal's source links and the diff. The commit after the previous reviewed baseline was the recorded release-workflow correction; the recorded 680-pass suite belongs to the preceding revision. No tests, hosted run or Webflow checks were performed for this proposal.

**Still open:** The reviewed records do not provide a hosted run link and result for the correction. The outstanding R-269 comparisons, Lite clone checks and separate release and recovery gates remain as recorded.

**Needs Michael:** Nothing to finish this proposal. Any change to required checks or release policy remains his decision.

**Next useful action:** Use the template in the next development brief to name its first check, when to broaden it and what should be handed off.

**Reviewed at commit:** `33ce14b` — checked the project records, workflow and recent local evidence before drafting.

## 10 November 2026 — Release workflow troubleshooting path — Codex (night shift)

**Changed (R-125):** Mapped every release-workflow step to its purpose, local equivalent and evidence limits. The workflow now continues independent checks after a check failure when dependency setup succeeded; any failed check still fails the job. Added guidance for reading failed and skipped steps alongside local results.

**Outputs:** README links to the troubleshooting guide. The guide explains setup failures, matching local invocations, the consolidated `check:release` output, and why a local pass cannot confirm a hosted run, email, release, CDN delivery, Webflow behavior or acceptance. Checkout, Node setup and dependency installation remain prerequisites. No gate, permission or dependency was weakened or changed. No Webflow content was changed.

**Checked how:** Ruby parsed the workflow YAML; `node --check scripts/write-release-summary.mjs` and `git diff --check` passed. `npm run check:release` exited 0 at `fd15e9337f635ae56418270333d0420ca6987deb`: candidate rebuild and byte comparison passed; 17 protected historical files and stable v0.2.9 files matched; the Library CSS diagnostic still reports one trailing whitespace byte, with content matching after trim; the serial suite reported 695 tests, 680 passed, 0 failed and 15 TODO. This run does not execute GitHub Actions condition evaluation or establish hosted behavior. No GitHub access or failure email was used.

**Still open:** Hosted workflow and email rendering have not been checked. R-125 remains subject to Michael's reordered R-270 and R-271 work and its separately gated release steps.

**Needs Michael:** Nothing for these local changes. No release or hosted rerun is requested by this brief.

**Next useful action:** After R-270 and R-271, use the guide to compare any future release-check notice with local results; inspect hosted summary and email only under an authorised future check.

**Reviewed at commit:** `fd15e93` — checked the workflow, local check scripts, package commands, README and R-125 records before changing the troubleshooting path.

## 10 November 2026 — Lite readiness gates reconciled — Codex (night shift)

**Changed (R-181, R-182, R-183, R-185):** Added criterion-by-criterion links to existing local evidence and explicitly marked where Webflow evidence is missing. Corrected the distinction between R-183's local instruction-integrity evidence and the still-unbuilt released loader. Replaced no settled decision and recorded no Acceptance.

**Outputs:** R-181 and R-182 have local source and DOM preparation, but no verified rendered page, native component, Canvas edit or clone. R-183 has only a local check that instructions reject the unreleased loader; its runtime release and loader remain prerequisites. R-185 has a checklist and empty capture template, but no clone-flow observations; Evidence remains none. The 16 October site listing is historical and does not establish present access to a blank project. The roadmap now maps each R-185 criterion to a capture step and states the narrowest useful next local action for each item.

**Checked how:** Compared the four roadmap entries with the named local examples, workbench, runtime evidence, native build sheet, integrity script, trial sheet, clone-flow capture sheet and status entries dated 10 October/16 October through 10 November. Reviewed the proposed roadmap diff for link and claim accuracy. No tests, browser checks or Webflow checks were run; no Webflow project was opened or changed. The existing local pass claims are cited as prior evidence, not rerun results.

**Still open:** Released `sb-nav` runtime selection and authorisation, Webflow component/loader construction, rendered and Canvas checks, and the blank-project clone trial. There is no evidence that a blank test project is currently available.

**Needs Michael:** No decision is needed to make this evidence map. A later authorised release and accessible blank project are prerequisites for the Webflow-specific work.

**Next useful action:** When a released `sb-nav` runtime and blank test project are available under an authorised brief, build the exact pinned loader/component and fill the clone-flow capture sheet from actual observations.

**Reviewed at commit:** `73ebfbf` — checked the four Lite roadmap entries and their linked local source, documentation, integrity checks and status evidence before updating the readiness map.

## 10 November 2026 — Candidate-to-release evidence pack — Codex (night shift)

**Changed (R-121, R-125, R-126):** Added a refreshable, local-only evidence pack for the current `0.3.0-rc.1` candidate.

**Outputs:** The pack records the checked commit, 19 candidate file hashes, exact illustrative loader metadata, protected-file result, test gate and its known Library CSS whitespace diagnostic. It links each result to its check or source and separates release promotion, Library sharing, consumer update, cloned rollback and archive gates. Earlier release and Library evidence was retained unchanged. No tag, publishing, CDN read, Webflow change, Library share or release claim was made.

**Checked how:** `npm run check:release` exited 0 at `6cc44f62b9f527aab7d31d700c614937623f7602`. Candidate rebuild matched current files; all 17 protected v0.2.6 files matched their Git baseline; stable files matched v0.2.9. The Library CSS content matched after trimming trailing whitespace only (29,071 versus 29,070 bytes). The candidate hash inventory and CSS/JavaScript SHA-384 values were independently read from local files. These checks do not establish hosted workflow, CDN, browser, Webflow or approval evidence.

**Still open:** Release version/tag approval and release URL verification; the exact five-resource Library share review and backed-up consumer checks; real cloned rollback; independent old pinned URL verification before any archive; Michael's review. Candidate remains unreleased.

**Needs Michael:** Nothing blocks refreshing this local evidence pack. Release and sharing approvals remain separate future decisions.

**Next useful action:** Review [the candidate-to-release evidence pack](webflow/candidate-release-evidence-pack-2026-11-10.md) when considering a later release candidate; refresh it from the next complete local gate before any promotion proposal.

**Reviewed at commit:** `6cc44f6` — checked the current candidate gate, generated files, existing release records, Library sharing record and R-121/R-125/R-126 evidence before adding this pack.

## 10 November 2026 — Lite examples and blank-project trial preparation — Codex (night shift)

**Changed (R-181, R-182, R-185):** Added a short trial sheet that separates local preparation from the checks that require a blank Webflow project. Extended the Lite integrity gate to include the sheet and validate its required checklist sections and local links. Corrected R-185's Evidence to `none`: the blank-project clone flow has not been performed, and an access listing or local preparation does not verify it.

**Outputs:** The sheet maps existing local example and workbench evidence to the remaining clone, Navigator, Canvas editing, four-breakpoint, keyboard/focus, fallback, assets, overflow and console checks. The examples and workbench remain review references, not a native Webflow component or clonable. No runtime or Webflow content changed.

**Checked how:** `npm run check:lite` passed for all 7 files. `node --test tests/lite-candidate.test.js` passed 6/6 using the existing JSDOM fixtures. `git diff --check` passed. The tests establish local source integrity and simulated runtime behavior only.

**Still open:** A released `sb-nav` runtime and its exact loader must be selected before construction. The blank-project clone, Canvas edits, rendered breakpoint behavior, native keyboard use, live asset loading, overflow and browser console remain unchecked.

**Needs Michael:** Nothing for this local preparation.

**Next useful action:** When the released Lite setup and a blank test project are available, follow the trial sheet and record observed results in the clone-flow capture sheet.

**Reviewed at commit:** a2bf169 — checked the current Lite examples, workbench, guides, integrity gate, tests and roadmap before adding the trial preparation.

## 10 November 2026 — R-269 CSS guard stress check — Codex (night shift)

**Changed (R-269):** Extended the CSS guard's list of layout properties so it also checks Flex direction and wrapping, Grid placement, alignment shorthands and separate row/column gaps. Added focused checks showing that high-specificity rules using these properties are refused while zero-specificity defaults remain allowed.

**Outputs:** The review found that existing local tests already covered host styles, stale Grid tracks, authored Flex and Grid, presets off and all five layouts. The guard itself had a narrower property list than those layout risks required. The new cases close that confirmed local gap. The [guard limits and risk review](webflow/r269-styling-guard-limits-2026-11-10.md) records what is covered and what the guard cannot establish. No Webflow content, dependencies or generated release files changed.

**Checked how:** `node --test tests/runtime-styling-contract.test.js` passed all 6 tests. `npm run check:runtime-css` passed against current source and generated CSS deliveries. `git diff --check` passed. These checks exercise local CSS and JSDOM fixtures only.

**Still open:** This does not prove Designer Style-panel editing, Canvas layout, Preview rendering, published rendering, exact page CSS or parity with the files checked locally. The browser-only R-269 checks remain open as listed in the coverage map.

**Needs Michael:** Nothing for this local guard change.

**Next useful action:** Continue the separately authorised R-269 Designer, Preview and published-page comparisons on the disposable test site.

**Reviewed at commit:** acd5c73 — checked the current project records, guard, CSS contract tests and R-269 coverage map before this change.

## 10 November 2026 — Candidate runtime contract audit — Codex (night shift)

**Changed (R-121, R-125):** Documented the candidate’s public runtime contract and compared maintained source, generated candidate deliveries, stable v0.2.9 and protected v0.2.6 files. Added candidate-delivery regression coverage for `.sb-nav-panel` discovery when its data hook is absent.

**Outputs:** The contract note records classes and runtime hooks, configuration attributes and CSS properties, bubbling lifecycle events and payload, public JavaScript names, accessibility state, loader metadata and version expectations. It distinguishes the intended class migration from known retained v0.2.9 behavior defects exercised as TODO cases, and states that local records do not establish current consumer behavior. No product decision was required.

**Checked how:** `SMASHBURGER_CANDIDATE=1 node --test tests/class-namespace.test.js tests/runtime-delivery.test.js tests/destroy-delivery.test.js tests/configuration-delivery.test.js tests/escape-delivery.test.js tests/close-focus-delivery.test.js` passed: 602 tests, 587 passed, 0 failed, 15 expected TODO. The namespace check verified 17 protected historical files and stable files against v0.2.9. `git diff --check` passed. These checks are local; no Webflow, CDN, browser or live consumer check was made.

**Still open:** No product question blocks the class migration contract. Current Designer, Preview, published-site and consumer behavior remain unverified by this local audit.

**Needs Michael:** Nothing.

**Next useful action:** Continue the already ordered roadmap gates; use the contract note if a later authorised candidate or consumer comparison needs its hook inventory.

**Reviewed at commit:** 5d4e78a — checked source, generated candidate files, release records, compatibility manifests and focused regression tests before recording the audit.

## 10 November 2026 — Release check summaries identify failures — Codex (night shift)

**Changed (R-125):** Named each release-workflow step so the Actions run and its failure notice identify the check or setup stage that stopped.

**Outputs:** The workflow now adds a concise job summary with the checked commit, package version, completed steps, every step outcome and any failed step names. The summary script reads only package metadata and explicit step outcomes; it does not print environment secrets or raw logs. Dependency installation uses the existing lockfile without audit/funding network requests. No dependency files changed.

**Checked how:** Ruby's YAML parser accepted the workflow. `node --check scripts/write-release-summary.mjs` and `git diff --check` passed. Ran the summary script locally with all-success outcomes and with a source-syntax failure followed by skipped checks; both summaries showed the commit/version and correct completion, failure and skipped states. These simulations validate summary generation, not GitHub Actions expression evaluation or hosted-run behavior. No GitHub access or remote run was performed. `actionlint` is not installed, so no Actions-specific linter was available.

**Still open:** A hosted workflow run has not confirmed the summary appears in GitHub Actions or that the changed npm test reporter behaves in the runner environment.

**Needs Michael:** Nothing for this local workflow change.

**Next useful action:** Review the summary on a future authorised release-check run.

**Reviewed at commit:** f7bd786 — checked the workflow, package commands and local check scripts before updating the failure report.

## 10 November 2026 — Unified release-candidate gate verified — Codex (night shift)

**Changed (R-121, R-125):** Verified the documented one-command local gate against the current candidate. The earlier Lite workbench assertion is now fixed, so the complete gate finishes successfully.

**Outputs:** `npm run check:release` reports version `0.3.0-rc.1`, checked commit `2c03961e730846dc430ee0fb258c358ddc026f9a`, candidate artifact SHA-256 values and the expected hashes for all 17 protected v0.2.6 files. It checks rebuild byte parity, retained v0.2.9 files, runtime/API contracts, namespace rules, loader metadata, Library JavaScript parity and Library CSS alias expansion. The candidate rebuild left existing files unchanged. The Library CSS content matches after trimming one trailing whitespace byte; the gate reports this difference and exits successfully. No release or Webflow rollout is approved by this result.

**Checked how:** `npm run check:release` exited 0. Candidate rebuild and protected release/runtime checks passed. The serial suite reported 693 tests: 678 passed, 0 failed and 15 TODO. The CSS comparison reported expected SHA-256 `34f7067b9edd436bf570d603267112a685d8bebde4bc0b3c66b3aca5e20aa3f7` and Library SHA-256 `e6ae0212a34a2cebd3add1312ed29a6f7419220ec00ce1175075f56e9bb63d52`; only one final whitespace byte differs. All evidence is local; no browser or Webflow checks were made.

**Still open:** R-121's wider Webflow/Library/clonable work and R-125's separately gated release steps remain open. Michael reordered R-270 and R-271 ahead of R-125; this local gate does not perform or replace them.

**Needs Michael:** Nothing for this local verification gate.

**Next useful action:** Continue with the roadmap's ordered prerequisites. Keep live checks and release approval separate from this local result.

**Reviewed at commit:** 2c03961 — checked the current project records and ran the unified local candidate gate.

## 10 November 2026 — Release-check Lite assertion fixed — Codex (night shift)

**Changed (R-125, R-182):** The release-check failure was the Lite workbench source missing the exact “Backdrop reference” heading text required by its test. Added that wording to the existing static backdrop sample heading; kept the sample non-interactive and preserved its explanatory accessible label. This is the same issue noted in the previous status entry.

**Outputs:** The workbench now names the backdrop reference required by the Lite workbench specification and local assertion. No released file, runtime, generated delivery, dependency or Webflow site was changed. The email screenshot was not attached or otherwise available in this session, so I cannot confirm its visible text or details. Local reproduction identifies the failing assertion independently. A failure notice alone establishes that a workflow run failed; it does not establish this local cause or that the correction passes.

**Checked how:** Reproduced the workflow's `npm test` locally before the correction: 282 tests, 254 passes, the single failure at `tests/lite-candidate.test.js:177` (`workbench.includes('Backdrop reference')`) and 27 TODOs. The separate actual-workbench behavior test passed. After the correction, the focused failing test passed; the workflow `npm test` rerun exited 0; the full candidate runtime suite passed (693/693); `npm run check`, `npm run check:dist`, `npm run test:candidate`, `npm run check:lite` (6/6) and `git diff --check` passed. The test suite still reports expected TODO cases concerning known defects in retained v0.2.9 files; those files were preserved. `npm ci` was not run because this brief forbids dependency installation. These are local checks only; no GitHub or remote workflow was inspected.

**Still open:** Remote workflow verification remains unperformed and requires a later authorised push/run; this session did not inspect GitHub. The email screenshot itself could not be assessed because it was not provided here.

**Needs Michael:** Nothing for the local correction.

**Next useful action:** Review the next release-check run after it is available.

**Reviewed at commit:** 67c452e — checked the current project record, local workflow and workbench test/source before this correction.

## 10 November 2026 — R-269 local coverage mapped — Codex (night shift)

**Changed (R-269):** Mapped the local checks to the styling and behavior criteria they represent, and separated those results from the remaining Webflow and browser checks.

**Outputs:** The [coverage map](webflow/r269-local-coverage-map-2026-11-10.md) links the five-layout Flex/Grid cascade, preset gates, CSS specificity guard and generated deliveries, states, Canvas helper, motion, trigger/close behavior and fallback to named tests and source. It lists the Designer, Preview, published, viewport, motion, fallback and real-site upgrade/rollback checks that remain open. No missing local test was identified; no CSS or Webflow content was changed.

**Checked how:** Read the R-269 exit criteria, relevant source and candidate generation guard, existing local tests and current evidence notes. `git diff --check` passed. No test suite or browser/Webflow check was run for this documentation map; prior logged test results are linked as context, not rerun evidence.

**Still open:** All explicitly listed Designer, Preview and published cases remain open until checked on the exact candidate and recorded with page, component, state and viewport. Michael's historical reports remain identified as his observations, not independent Codex checks.

**Needs Michael:** Nothing for this local coverage map.

**Next useful action:** Use the map during the already-authorised disposable-site comparison and record each browser result separately from local test evidence.

**Reviewed at commit:** f5378fe — checked the current project record, R-269 criteria, local source/tests and evidence before writing the map.

## 10 November 2026 — Lite local integrity gate — Codex (night shift)

**Changed (R-181, R-182, R-183, R-185):** Added one local command that checks the Lite review examples, workbench and instructions and reports pass/fail by file with specific failures.

**Outputs:** The gate checks the plain and styled examples' single named native navigation trees, link destinations, trigger and navigation names, presets-off values, and absence of duplicate/Library variant or unlink-generated `.always*` classes. It checks local links, static labels and page-scoped selectors in the workbench, plus the unreleased-loader boundary in the safe-editing guide and native build sheet. The build sheet now records that both local review examples currently use presets off. No Webflow component, loader installation or release change was made.

**Checked how:** `npm run check:lite` passed all six Lite files with zero failures. `node --check scripts/check-lite-integrity.mjs` and `git diff --check` passed. The checks read local source and documentation only; they do not verify browser rendering, Webflow Canvas or clone flow.

**Still open:** R-181 and R-182 still need their separate browser/Canvas checks. R-183 still awaits an approved released runtime before a loader can be built or installed. R-185 clone-flow evidence remains unperformed.

**Needs Michael:** Nothing for this local gate.

**Next useful action:** Run the gate alongside future Lite edits; resume Canvas and clone-flow work only when its runtime and test-project gates are met.

**Reviewed at commit:** 04ba15a — checked the current project record and local Lite sources before adding this gate.

## 10 November 2026 — Offline migration fixture coverage strengthened — Codex (night shift)

**Changed (R-115, R-121):** Added explicit fixture coverage for preserving author-owned responsive and focus styles, a Webflow-style numbered class collision, and an unsupported legacy-looking class token.

**Outputs:** The rehearsal report now distinguishes these locally covered fixture cases from the still-unrun cloned-Webflow upgrade and rollback. The migration continues to rename only the documented class tokens, and rollback restores the full recorded fixture serialisation exactly.

**Checked how:** `node --test tests/migration-rollback.test.js` passed 6/6. Each of the three local delivery forms still completes two conversion/rollback cycles and runs the legacy and candidate contracts. The new CSS assertions check text preservation only; they do not render responsive or focus behavior. No Webflow page, component or style was changed. No released file or tag was changed.

**Still open:** R-115's cloned-Webflow semantic-version upgrade, explicit rollback and restored-page checks remain unrun. R-121 remains in progress for Webflow component, Library and clonable rollout. Fixture checks do not prove Designer, Preview or published behavior.

**Needs Michael:** Nothing is needed for this local fixture extension.

**Next useful action:** When a future brief authorises a named cloned test site and backup, use the existing checklist to run and record its upgrade and rollback.

**Reviewed at commit:** 6e321ff — checked the clean checkout and project record before extending the local rehearsal.

## 10 November 2026 — Unified local release-candidate gate — Codex (night shift)

**Changed (R-121, R-125):** Added one documented command that rebuilds the candidate in a disposable folder, compares every generated path and byte, checks the protected release files and retained runtime hooks, compares the aliased Library CSS, and runs source and candidate tests.

**Outputs:** `npm run check:release` prints the package version, checked Git commit, candidate artifact SHA-256 values and expected v0.2.6 protected-file hashes. It leaves the checked candidate and released files untouched. The gate does not establish release readiness or Webflow rollout.

**Checked how:** The candidate rebuild matched every existing candidate byte. The class namespace, retained runtime/API hooks and 17 protected historical files passed; stable files matched v0.2.9. Library CSS content matched after trimming one trailing whitespace byte. The full local suite reported 677 passes, 1 failure and 15 existing TODOs: the Lite workbench test expects a missing “Backdrop reference” label (`tests/lite-candidate.test.js`). This is a separate Lite workbench issue, not a candidate artifact mismatch. `git diff --check` passed. Local automated checks only; no browser or Webflow behavior was checked.

**Still open:** R-121 remains in progress pending the wider Webflow Library and rollout work. The single Lite workbench test failure remains open under the Lite work. The requested Webflow backups remain outstanding; they were not attempted under this run's local-repository-only limit.

**Needs Michael:** If the requested backups are still required, authorise a separate Webflow-enabled follow-up for the missing brief #321 after backup and the brief #419 before and after backups.

**Next useful action:** Resolve the Lite workbench label mismatch under its own brief, then rerun `npm run check:release`. Keep release approval and Webflow rollout as separate gates.

**Reviewed at commit:** a9d3c5d — checked the checkout and project record before adding this gate.

## 10 November 2026 — Built-in look removed from both Lite examples — Codex (night shift)

**Changed (R-181):** Turned the runtime's built-in visual presets off in the styled local example, matching the plain example.

**Outputs:** Both example headers now use `data-presets="false"`. The styled example therefore presents its own authored styling without the additional built-in look. No Webflow page was changed.

**Checked how:** Inspected both example header elements and confirmed each has the same preset-off attribute. This is source-level evidence only; no browser rendering, Webflow Canvas, Preview or published behavior was checked. No tests were run.

**Still open:** R-181 remains in progress; browser rendering, Webflow Canvas and clone-flow checks are outstanding under the wider Lite work.

**Needs Michael:** Nothing for this source change.

**Next useful action:** Continue the separately authorised Lite example and clone-flow checks when the named test environment is available.

**Reviewed at commit:** 0fd0bb8 — checked the current project records and local example source before this change.

## 10 November 2026 — Presets-off icon source trace — Codex (night shift)

**Changed (R-269):** Traced how the candidate handles default social and contact image icons when layout presets are off.

**Outputs:** The [asset/style trace](webflow/r269-dark-social-icons-trace-2026-11-10.md) identifies the concrete mechanism: preset-off excludes the CSS treatment that paints a copy of each image silhouette in the link's text colour, leaving the image's own colours to show. The checked-in evidence contains default asset IDs, but not the image bytes or SVG fills, so it cannot confirm the exact source colour of the icons in the supplied screenshot.

**Checked how:** Read the maintained and generated candidate CSS, the local Webflow component evidence and the preset behavior note. Confirmed the candidate CSS carries the same gate. No browser or Webflow readback was performed for this trace; no colors or site content were changed. No tests were run.

**Still open:** Exact selected icon asset contents and any per-image authored styles in the supplied Preview instance need visual/source confirmation in that same instance. The local trace does not establish rendered contrast or prove the screenshot's exact pixels.

**Needs Michael:** Nothing for this local source trace.

**Next useful action:** Read the selected icon assets and their computed image styles on the same Preview instance before considering any contrast change.

**Reviewed at commit:** b4b4cde — checked current project records and the local candidate/source evidence before this trace.

## 10 November 2026 — Short-height candidate CSS source review — Codex (night shift)

**Changed (R-269):** Recorded source-level height, overflow and positioning rules for Dropdown, Full-width, Left, Right and Overlay.

**Outputs:** The [short-height CSS source note](webflow/r269-short-height-css-source-2026-11-10.md) cites the maintained CSS lines and separates the shared header-adjusted panel cap from the full-viewport fixed drawer/overlay rules. It identifies the later single-menu browser observations needed to check actual scrolling and content reachability.

**Checked how:** Read the maintained stylesheet and its generated candidate distribution. Traced the shared collapsed-panel declarations and each layout's height, overflow and fixed-position rules. This is CSS-source evidence only; no browser, Preview, Webflow or published behavior was checked. No tests were run.

**Still open:** Whether each exact candidate menu scrolls as expected at short viewport heights, with one identifiable instance, remains a later browser check.

**Needs Michael:** Nothing for this source review.

**Next useful action:** Use the source note to guide the remaining R-269 short-height browser check on the authorised disposable test site.

**Reviewed at commit:** bc019a9 — checked the current project records and candidate source before this review.

## 10 November 2026 — Real-site upgrade and rollback checklist prepared — Codex (night shift)

**Changed (R-115):** Prepared a blank evidence checklist for a future authorised trial on one named cloned staging or test site.

**Outputs:** The [checklist](webflow/r115-cloned-site-upgrade-rollback-checklist.md) links to the existing [offline migration and rollback rehearsal](webflow/offline-migration-rollback-2026-10-16.md). It records exact old and new runtime versions and delivery files, clone/page identity, a confirmed pre-change backup, component state, authored styles, upgrade and rollback outcomes, and restored-page checks. It states that real-site upgrade and rollback remain untested until performed on a named, backed-up cloned site.

**Checked how:** Read the current project record and offline rehearsal, then reviewed the checklist against the requested evidence fields and stop conditions. Confirmed the links resolve and the results are blank/not run. No Webflow site or browser was opened; no site was changed or published. No tests were run.

**Still open:** The actual semantic-version upgrade, rollback and restored-page checks remain untested until an authorised trial is performed on a named, backed-up cloned site.

**Needs Michael:** Nothing is needed to prepare this local checklist.

**Next useful action:** Use the checklist only when a future brief authorises a named cloned staging or test site and its pre-change backup is confirmed.

**Reviewed at commit:** 49cd870 — checked the current project records and offline rehearsal before drafting this checklist.

## 10 November 2026 — Windows spoken-output protocol clarified — Codex (night shift)

**Changed (R-244):** Made the future Windows spoken-output check repeatable without presenting expected behavior as an NVDA result.

**Outputs:** The existing run sheet now records the exact component and runtime version, browser and version, viewport, zoom/scaling and tester details. Each step separates the expected behavior from blank fields for exact NVDA speech, focus target and result. It specifies the collapsed and expanded trigger states, omission of closed submenu links, authored nested-link order and two-stage Escape focus return. Historical VoiceOver evidence is identified as context only.

**Checked how:** Compared the protocol with the accessibility requirements in README, SCOPE and R-243–R-244, then reviewed the revised fields. `git diff --check` passed. No Windows or NVDA session was run; all actual speech and result fields remain blank.

**Still open:** Spoken-output behavior on Windows remains untested until a tester runs this protocol against an identified published page and exact component/runtime version.

**Needs Michael:** Nothing to prepare the protocol.

**Next useful action:** Use the run sheet when the Windows tester and the exact published Tablet page are available.

**Reviewed at commit:** 0d24860 — checked current project records and the existing R-244 run sheet before this update.

## 10 November 2026 — Lite clone-flow capture sheet prepared — Codex (night shift)

**Changed (R-185):** Prepared a repeatable record for a future blank-project clone check.

**Outputs:** The sheet has fields for project and page identity, observed component structure, Canvas edits, Desktop, Tablet, Mobile landscape and Mobile portrait, keyboard and focus, no-script fallback, assets, horizontal overflow and Console messages. It provides explicit values for unknowns, skipped checks and failures, and says that the sheet itself is not clone-flow evidence.

**Checked how:** Compared the fields with R-185, the accepted Lite scope and the native build sheet. Reviewed that observations remain blank and that template preparation is distinguished from performed checks. `git diff --check` passed. No Webflow project or browser was opened; no clone-flow behavior was checked.

**Still open:** The blank-project clone attempt and all runtime, Canvas and browser checks remain to be performed in an accessible blank test project.

**Needs Michael:** Nothing to prepare the template.

**Next useful action:** Use the capture sheet when the released Lite setup and blank test project are ready for the clone-flow check.

**Reviewed at commit:** 21450f3 — checked the current project records and Lite build evidence before drafting the template.

## 10 November 2026 — Workbench references labelled as static — Codex (night shift)

**Changed (R-182):** Clarified what the local closed/open workbench samples and backdrop represent.

**Outputs:** The closed sample is labelled as a static authoring reference; the open sample as a static forced-open authoring reference; and the backdrop as a non-interactive static sample. The page and native build sheet state that these references do not verify menu interaction or runtime behavior, nor backdrop activation, dismissal or scroll locking. No Webflow page or runtime code changed.

**Checked how:** Read the page, build sheet, R-182 and the current project record; reviewed the changed wording and ran `git diff --check`. Source wording only: no browser rendering, Webflow Canvas, Preview or published behavior was checked.

**Still open:** Browser rendering and Webflow Canvas editing remain unverified under the wider Lite work.

**Needs Michael:** Nothing for this wording update.

**Next useful action:** Continue the remaining Lite workbench and clone-flow checks.

**Reviewed at commit:** 8862ba0 — checked the workbench page, native build sheet and project records before this wording update.

## 10 November 2026 — Workbench styling contained — Codex (night shift)

**Changed (R-182):** Scoped the local workbench page styling so it cannot target the Lite example pages if the stylesheet is reused or combined.

**Outputs:** The workbench body now carries a page-specific class. Its `body`, direct-child `main`, `article`, `.workbench-example` and `.backdrop-swatch` rules all require that page scope. The [selector review](webflow/r182-workbench-css-containment-2026-11-10.md) lists the workbench, Lite example and candidate runtime selectors inspected. No runtime CSS, generated delivery files or released assets changed.

**Checked how:** Compared both Lite page stylesheets and markup with candidate runtime CSS, then reviewed the changed selectors and file list. `git diff --check` passed. Source inspection only; no browser rendering was checked.

**Still open:** Browser rendering and Webflow Canvas editing remain unverified under the wider Lite work.

**Needs Michael:** Nothing for this local correction.

**Next useful action:** Continue the remaining Lite workbench and clone-flow checks.

**Reviewed at commit:** c1ab040 — checked the current CSS, example markup and candidate runtime selectors before this correction.

## 10 November 2026 — Lite example navigation names clarified — Codex (night shift)

**Changed (R-181):** Gave the plain, styled and static workbench examples distinct navigation and trigger names.

**Outputs:** Each sample has one clearly named navigation landmark and a trigger named for its example. The review examples' backdrops remain decorative; the workbench backdrop swatch remains a labelled image. The existing Details, Summary and adjacent panel structure is retained because the local runtime and no-script fallback rely on that sibling relationship. Findings and limits are recorded in the [navigation review](webflow/r181-navigation-semantics-2026-11-10.md).

**Checked how:** Read the local example markup and existing structure checks; confirmed distinct names and backdrop treatment in source. `git diff --check` passed. No browser or screen-reader announcement, Webflow Canvas, or published behavior was checked.

**Still open:** Browser and assistive-technology behavior remain unverified as part of the wider Lite work.

**Needs Michael:** Nothing for this local correction.

**Next useful action:** Continue the remaining Lite example and clone-flow checks.

**Reviewed at commit:** e84ea28 — checked the current examples and project record before this review.

## 10 November 2026 — Lite example destinations clarified — Codex (night shift)

**Changed (R-181):** Made the local plain and styled examples’ menu destinations explicit and consistent.

**Outputs:** Both menus now use “Plain example”, “Styled example” and “Workbench references”, with each link targeting its matching section heading. The home links and navigation labels remain generic. Each menu still has one native link tree. No Webflow page or product branding changed.

**Checked how:** Inspected the two menu trees and all fragment targets in the example HTML; each target ID is present and matches its label. `git diff --check` passed. This was source inspection only; no browser, Webflow or published-page behavior was checked.

**Still open:** Browser rendering, Webflow Canvas and clone-flow checks remain open under R-181.

**Needs Michael:** Nothing for this local copy change.

**Next useful action:** Continue the separate R-181 example-navigation review.

**Reviewed at commit:** 10e6901 — checked the updated example copy and fragment destinations.

## 10 November 2026 — Published and Preview compared at 667 px — Codex (night shift)

**Changed (R-269):** Recorded a width-matched visual comparison of the bottom menu in saved Home Preview and the published Disposable SB Home page.

**Outputs:** Both bottom menus show the same Full-width panel arrangement, primary links, More row, outlined VIEW RELEASE button, social/contact links and very dark icons against the black panel. Each page has three stacked menu instances. The published bottom row is identifiable by position and content only; the browser page gives it no unique label. Its visible layout presets setting remains unknown. Earlier published-state records disagree about whether presets were on or off, and the comparison cannot resolve whether publication predates the saved settings.

**Checked how:** Chrome showed 667 CSS px in both the saved Preview Canvas and the published page's Responsive width control. The published bottom menu was opened for comparison. Height was not independently read back; this is width-matched visual evidence only. No screenshots were saved, and no computed styles, Console, link destinations or single-menu behavior were checked. No page content was edited or saved, and nothing was published or shared.

**Still open:** Exact published instance identity and preset value; matched viewport height; single-menu rendering and remaining R-269 checks.

**Needs Michael:** Nothing to complete this comparison.

**Next useful action:** Continue the remaining R-269 browser checks with a uniquely identifiable menu instance where the saved and published settings can be matched.

**Reviewed at commit:** b89b6a4 — checked current R-269 records and performed the Chrome comparison at 667 CSS px.

## 10 November 2026 — Preview error observed in Chrome — Codex (night shift)

**Changed (R-272):** Recorded the available Preview Console evidence and the limits of the browser capture. No page content, code, Preview setting or publishing state was changed.

**Outputs:** The saved Home page in Designer Preview showed Webflow's general `CompilationError: Invalid source code`, with stack locations at `webflow.js:501:37415` and `webflow.js:501:37229`. No duplicate-script or duplicate-declaration message appeared. The candidate version and any request tied to the compiler error were not identifiable. An earlier, separate PayPal SDK script request showed HTTP 400 in the Console; DevTools said that request was unavailable in Network, and no evidence connects it to the compiler error.

**Checked how:** Opened the exact Disposable SB Home Preview in Chrome, enabled Console log preservation, cleared old entries and reloaded once. The page showed “Compiling custom code…” and then redirected to GoDaddy sign-in. The exact general compiler error and source links were visible in the Console before that reload, but the cleared-log run did not reproduce it. The available viewport controls showed iPad Pro 13 emulation at 1376 × 1032 CSS px and 75% device-toolbar zoom; the Webflow Canvas viewport had initially read 2044 px. No screenshot or response excerpt was saved.

**Still open:** Fresh reproduction, candidate/version and instance identification, the failing submitted source, a page-specific compiler location and any directly related script request or response. The duplicate-script hypothesis remains unconfirmed. See [the capture record](webflow/r272-preview-error-capture-2026-11-10.md).

**Needs Michael:** Nothing for this capture record.

**Next useful action:** When the Disposable SB test site opens without redirecting to sign-in, repeat the cleared-Console Preview capture and inspect only requests demonstrably tied to that compiler error.

**Reviewed at commit:** d821bc6 — checked the current project record, R-272 capture card, saved Preview page state and Console evidence before recording this observation.

## 10 November 2026 — Minified Library Embed CSS compared — Codex (night shift)

**Changed (R-269):** Added a reproducible local comparison for the minified Library Embed CSS.

**Outputs:** The maintained CSS and readable candidate Embed CSS match exactly after trimming outer whitespace. The minified Library Embed has candidate variant aliases; after applying the Library builder's alias expansion and CSS minification, its complete CSS matches the generated result apart from a trailing newline. No selector or declaration differences remain in that comparison, including layout, visual presets and state rules.

**Checked how:** Ran `node scripts/compare-library-embed-css.mjs`. It compares the complete CSS blocks and prints character counts and SHA-256 values. No source, generated artifact, Webflow content or release was changed. No browser or Webflow behavior was checked.

**Still open:** The result verifies checked-in generated CSS only. It does not establish the current saved Webflow Embed bytes or Designer, Preview or published rendering and cascade behavior.

**Needs Michael:** Nothing to unblock this local comparison.

**Next useful action:** Continue the separately authorised R-269 staging comparisons; use the exact saved page and browser evidence to assess rendered layout and appearance.

**Reviewed at commit:** 7ca4d9c — checked the current project records and the three CSS artifacts before comparison.

## 10 November 2026 — R-271 sign-off location clarified — Codex (night shift)

**Changed (R-271):** Named the Voice Focus and madewithpixels staging pages in the sign-off instructions and clarified the menu button check.

**Outputs:** Michael can now find the two staging pages to try the resize and menu-closing outcome. State and Evidence are unchanged; Acceptance remains pending.

**Checked how:** Compared the R-271 instruction with the recorded staging-site evidence and D-095's outcome sign-off rule. Read the updated entry and checked the diff. No browser checks or tests were needed for this wording change.

**Still open:** Michael's sign-off remains pending. Fresh consumer-page checks remain open as recorded in the roadmap.

**Needs Michael:** Review the named staging pages and decide whether to sign off the outcome.

**Next useful action:** Try the R-271 checks on the Voice Focus and madewithpixels staging pages.

**Reviewed at commit:** f945390 — checked the current roadmap and project record before this wording update.

## 10 November 2026 — Preview error capture card — Codex (night shift)

**Changed (R-272):** Prepared the local capture card for the next authorised browser investigation.

**Outputs:** The short sequence records whether the page is saved Designer, Preview or published, and captures the exact Console message, source location and any related script request or response. It includes fields for page, candidate version, viewport and exact error text. It keeps Webflow's general compilation error separate from the unconfirmed duplicate-script hypothesis.

**Checked how:** Compared the card with R-272, the 10 November Preview record and the local source review. Checked that it asks for browser evidence and labels missing source/request details explicitly. No browser, Webflow or runtime check was made; the local source review is not treated as a runtime diagnosis.

**Still open:** The failing Preview input, page-specific compiler location and any related script request or response have not yet been captured.

**Needs Michael:** Nothing to prepare the card.

**Next useful action:** Use the card during the next authorised daytime Chrome investigation on the exact Disposable SB test page.

**Reviewed at commit:** 2c6f6f4 — checked the current R-272 and Preview records before drafting the card.

## 10 November 2026 — Local schema evidence indexed — Codex (night shift)

**Changed (R-261):** Indexed the checked-in source schema snapshots and historical destination comparison.

**Outputs:** The index identifies which recorded source fields are available and which destination details need a fresh Webflow read. It separates dated checked-in snapshots from current saved component state and makes no claim about files outside the inspection.

**Checked how:** Read the two 15 October Library JSON snapshots, the Library candidate report, the historical POC acceptance and copy-paste records, the destination test-page snapshot, and the 16 October combined-candidate review. Inspected snapshot keys, edition/variant counts and image-property IDs/defaults. No Webflow or browser read was made.

**Still open:** The exact current source/destination linked schemas, destination property/default rows, and destination-local icon asset-ID crosswalk require a later Webflow read.

**Needs Michael:** Nothing; this local evidence index completes the brief's inventory.

**Next useful action:** Use the index to guide a separately authorised read-only Webflow comparison for the exact R-261 source and destination.

**Reviewed at commit:** a9642f5 — checked the project records and named local evidence files before this update.

## 10 November 2026 — R-270 trigger source map — Codex (night shift)

**Changed (R-270):** Mapped local trigger and close-control styling, dimensions and timing against the earlier browser note.

**Outputs:** The ordinary trigger's source rules define behavior but no colour or box dimensions. A preset close-control rule gives Left, Right and Overlay layouts a 44px minimum and dark surface/text/border colours during opening, open and closing. Panel and icon durations are defined separately; no trigger background transition is specified. Earlier Voice Focus and madewithpixels measurements remain explicitly consumer-site browser evidence.

**Checked how:** Read the maintained CSS and JavaScript, checked the candidate generated CSS and main Embed, and compared them with the 4 November R-270 browser note. No Webflow or browser check was made tonight.

**Still open:** Current consumer rendering, state-specific colours and dimensions, computed trigger transition timing, and whether the close-control minimum is overridden remain browser-only checks.

**Needs Michael:** Nothing to unblock this local source map.

**Next useful action:** Use the authorised Chrome checks to compare trigger box and computed colour/timing in closed, hover, keyboard focus, open and closing states on each named consumer page.

**Reviewed at commit:** 8005010 — checked current project records, the R-270 browser note, and maintained and checked-in release sources before this update.

## 10 November 2026 — Duplicate-style evidence template — Codex (night shift)

**Changed (R-268):** Added a reusable evidence record for the controlled duplicate-style check.

**Outputs:** The template captures each matching style record by stable ID, selector and local/Library origin; before/after declarations by breakpoint and pseudo-state; actual element assignments; intended local and same-name imported records; rendered evidence; the linked sibling; and the named recovery point with independent recovery checks. It directs the later checker to the existing preflight and keeps this blank template distinct from test evidence.

**Checked how:** Compared the fields with R-268's exit criteria, the incident record and the duplicate-class write preflight. `git diff --check` passed. No Webflow, Designer, Preview, published-page or write check was run.

**Still open:** The controlled R-268 regression test and all site-level evidence remain unrun.

**Needs Michael:** Nothing to unblock this local template.

**Next useful action:** Use the template during the separately authorised R-268 check on its exact backed-up fixture.

**Reviewed at commit:** 0eb082a — checked the current project record and duplicate-class preflight before this update.

## 10 November 2026 — Clarified older-style upgrade and rollback guidance — Codex (night shift)

**Changed (R-269):** Updated the local candidate upgrade guide for installations that rely on v0.2.6's forced layout or visual defaults.

**Outputs:** The guide now distinguishes v0.2.6 source behavior from current candidate defaults, lists the Webflow layout, geometry, visual and motion values an author may need to save before upgrading, and gives a whole-set rollback check for component, styles and runtime. It links the candidate stylesheet, immutable v0.2.6 stylesheet, dated source comparison and prior rollback records. It says explicitly that source and bounded site observations do not prove behavior for each installation.

**Checked how:** Compared the guide with the current CSS ownership map, candidate stylesheet and Embed, v0.2.6 release record, offline rollback note and release preflight. `git diff --check` passed. No tests, Webflow, Designer, Preview, published-page or installation check was run.

**Still open:** Designer saved styles, Canvas rendering, Preview, published behavior and a real Webflow upgrade/rollback remain unverified for installations covered by this guide.

**Needs Michael:** Nothing to unblock this documentation update.

**Next useful action:** Use the guide in the separately authorised backed-up disposable-site comparison; do not infer consumer readiness from this documentation change.

**Reviewed at commit:** af169fb — checked the current source, candidate records and project documentation before this update.

## 10 November 2026 — Runtime class styling-hook audit — Codex (night shift)

**Changed (R-268, R-269):** Audited class-based selectors in maintained runtime CSS and JavaScript, plus the checked-in candidate delivery copies.

**Outputs:** The findings note classifies `.sb-nav-inner` as structural positioning, `.sb-nav-submenu-list` as structural layout with open-state visibility, `.sb-nav-panel` as a JavaScript structure fallback, and `.w-embed` as a Designer placeholder rule. None uses the three class names in the recorded R-268 style-write incident. The overlap is limited to the general risk of name-based Webflow style writes; this audit gives no evidence that changing runtime selectors would solve it. The note names the controlled follow-up and its evidence limits.

**Checked how:** Read the maintained CSS and JavaScript and compared the matching candidate distribution and generated Embed selectors. Read the R-268 incident record and roadmap exit criteria. No Webflow, browser, rendering or test check was made.

**Still open:** The controlled R-268 style-targeting regression test has not run. Any removal of legacy `.sb-nav-*` selectors requires evidence that supported legacy markup carries the equivalent data hooks.

**Needs Michael:** Nothing to unblock this local source audit.

**Next useful action:** Run the authorised R-268 controlled test against an exact pinned candidate, recording stable style IDs and element assignments before and after each write.

**Reviewed at commit:** c864f9a — reviewed current project records, source selectors, generated candidate selectors and the incident record before this audit.

## 10 November 2026 — Presets-off source audit — Codex (night shift)

**Changed (R-269):** Audited the maintained candidate CSS, readable generated CSS and main generated Embed for visual declarations across the root, panel, links, contact links, CTA, trigger and backdrop.

**Outputs:** Presets-off gates panel and overlay colours, borders, shadows, overlay type, link appearance, decorative spacing, contact separators and icon tinting. The CTA has no runtime style rule; the closed trigger has behavior rules only. Drawer close-button appearance is gated. Backdrop surface is gated while its position and visibility behavior remain unconditional. Unconditional layout rules remain for collapse, panel geometry and full-width grid tracks; the audit lists them without claiming rendered effects. No source/generated gating discrepancy was found.

**Checked how:** Read numbered declarations in `src/navbar-light.css`, `candidate/dist/navbar-light.css` and `candidate/webflow/navbar-light-embed.html`. No browser, Webflow or rendering check was made.

**Still open:** This source audit cannot establish Designer, Preview or published rendering. The broader R-269 comparisons and authored-style cases remain open as recorded below.

**Needs Michael:** Nothing to unblock this local audit.

**Next useful action:** Continue the remaining R-269 comparison work from its current authorised checklist.

**Reviewed at commit:** 7e74359 — reviewed project records and candidate source before this audit.

## 10 November 2026 — Menu button finding accepted; runtime style ownership mapped — Codex (night shift)

- 10 November 2026 — Accepted by Michael in boss: R-270 (checked: Looked at brief #318's result).

**Changed (R-269):** Recorded the source-level ownership map for Dropdown, Full-width, Left, Right and Overlay, including the shared closed/open/closing rules and the Designer-owned properties.

**Outputs:** The maintained CSS and the main candidate Embed contain the same CSS text. Candidate output styling is predominantly low-specificity structural defaults; surface, colour, borders, shadows, spacing and overlay typography are behind the presets switch. Runtime state rules still control visibility, pointer access, transforms and transitions. Full-width has a runtime grid layout and mobile one-column rule; left/right/overlay receive fixed placement and motion. The note records the separate serialization limits for the minified Library Embed and older 0.2.9 Embed.

**Checked how:** Compared numbered source and candidate CSS, inspected the style block in the generated candidate Embed, and checked the five layout selector groups plus state, backdrop, close-trigger and motion rules. Compared Webflow evidence only as historical reported observations; no Webflow or browser check was made in this session.

**Still open:** The minified Library Embed has not had a complete normalized selector/declaration comparison against source. This note cannot establish the saved Designer styles, Preview rendering or published behavior for each layout. Prior reports cover some staging observations but do not identify every layout-instance-width combination.

**Needs Michael:** Nothing to unblock this local comparison.

**Next useful action:** Continue the separately queued presets-off audit, then use the existing authorised staging comparison to capture matched Designer, Preview and published evidence for each layout.

**Reviewed at commit:** a8be015 — checked current records and source baseline before this update.

## 10 November 2026 — Sign-off wording for menu findings and release — Codex (night shift)

**Changed (R-270, R-271, R-125):** Added plain Try instructions to the menu button finding and menu resize fix. The release step is now grouped under the menu fix outcome, which lists it as covered. State and Evidence were left unchanged; the release step is not separately accepted.

**Outputs:** The two outcome items now tell Michael what to try on the staging pages. The earlier release item is identified as a covered step rather than a separate sign-off.

**Checked how:** Compared the three roadmap entries with their existing evidence and the D-095 sign-off rule. Read the edited entries and checked the diff; no tests or browser checks were needed for this wording-only update.

**Still open:** Michael’s sign-off remains pending for the two outcome items. Consumer-site checks described in the existing evidence remain open.

**Needs Michael:** Nothing to unblock this documentation update.

**Next useful action:** Michael can try the two menu checks on the staging pages and sign off the outcomes in Boss.

**Reviewed at commit:** 2ee2615 — reviewed the current roadmap, project records and Git baseline before this update.

## 10 November 2026 — Saved Preview, backup and staging comparison — Codex

**Changed (R-269):** With Michael’s instruction to keep working in Chrome and permission to back up and publish, I backed up the current saved site and published it to the Webflow staging subdomain. No page structure, style or Library content was edited or shared.

**Outputs:** Michael supplied a Designer Preview screenshot of the selected third candidate open at 667 px. All menu links and the CTA are visible in the screenshot. The social icons appear much darker than their labels against the black panel. Screenshot height is not separately recorded. In the Webflow Designer Backups list, I confirmed `R-269 before publishing current saved state` (1 page, 137 styles, 226 elements). The Publish dialog showed only `disposable-sb-test-site.webflow.io` selected and the custom-domain option disabled. After publishing and refreshing the staging page, its third row matched the saved library component by class, reported Full-width and `data-presets=False`, and was open. At 2044 × 1076 CSS pixels, computed styles showed a transparent panel with pale 1 px border and 12 px radius; pale 12.8 px links with 10 px / 12 px padding; and a pale 12 px CTA with a pale border. This confirms the current saved presets-off value reached staging, but the 2044 px style read is not a matched-width comparison with the 667 px Preview screenshot.

**Checked how:** Read Michael’s supplied screenshot and the Webflow Designer Preview. In Chrome, used Designer Settings → Backups and confirmed the named backup in the list. Checked the Publish destinations, published to the Webflow subdomain, refreshed the published page and inspected the third component’s DOM attributes and computed panel, link and CTA styles. No Console logs were read and no screenshot file was saved.

**Still open:** Compare the published component visually at 667 px with the supplied Preview screenshot; its height remains unknown. Check one identifiable menu at short viewport height, the remaining authored-style cases and the published Console. The general Preview compilation error remains unexplained. R-269 remains in progress and Michael’s acceptance remains unchanged.

**Needs Michael:** Nothing for this comparison.

**Next useful action:** Continue the browser comparison at a measured 667 px published viewport, then check short-height behavior with one identifiable menu and the remaining authored styles.

**Reviewed at commit:** 6538140 — reviewed current project records and the R-269 comparison checklist before this Chrome pass.

**Handoff:** The candidate’s current settings are now published to `disposable-sb-test-site.webflow.io`; the Webflow backup is named above. The staging page was inspected at 2044 × 1076 CSS pixels. The exact-width comparison, single-menu short-height check, remaining authored-style cases and Console read remain open. No Library share occurred.

## 10 November 2026 — Published styling, short-height and keyboard comparison — Codex

**Changed (R-269):** No Webflow content, styles, publication or Library share changed. Recorded a bounded read-only comparison of the published test page.

**Outputs:** At a measured CSS viewport of 1280 × 720, the published Home page showed three expanded menu rows. Their top edges were at 0, 91 and 183 px; the first two published roots report Dropdown and the third Full-width. The panel, first link and CTA computed styles matched across the rows: transparent panel with a pale 1 px border and 12 px radius; 12.8 px links with 10 px / 12 px padding; and a 12 px CTA with a pale border. This is a published-page read, not proof that the stacked desktop appearance is intended.

At 471 × 900, opening the top and middle rows showed their panels partly hidden behind later rows; opening the bottom row showed its full-width panel and all links. Michael has confirmed that lower rows covering upper panels is expected on this multi-menu fixture, so no stacking fix is needed.

At 471 × 500, the bottom full-width panel began at y=216 px and extended to y=610 px. Its CTA was visible, but its social and contact links fell below the viewport. The panel reported `overflow-y: auto` but had equal scroll and client heights; a wheel attempt did not move it. This is evidence about the stacked fixture only and does not establish how a single isolated menu behaves at short heights.

On the top trigger at 471 × 900, Tab moved focus from the brand link to the trigger with a visible focus indicator. Space opened the menu while focus stayed on the trigger. Escape closed it and retained focus there. After reopening, Tab moved focus to Home; Escape closed the menu and returned focus to the trigger.

The current saved Home Preview readback has three roots: a standalone menu, a root marked `data-unlink-candidate`, and a `SmashBurger 0.3.0-rc.1 candidate` component instance. The selected component instance currently reads Layout Full-width, Layout presets Off and Canvas-open Off. The published third row is the same component: its DOM class is `mwp-component-library--sb-nav` and its variant is Mobile landscape. It is Full-width in the published page, but the published markup reports presets enabled. Site metadata says it was last updated at 12:49 UTC and last published at 12:01 UTC, so the published page predates the current saved site. This does not establish when or why the presets value changed. I did not change these values.

**Checked how:** Read the live Home page in the in-app browser, measured its CSS viewport and menu rectangles, inspected computed styles and accessibility state, and performed the short-height wheel and keyboard checks. Read the saved Home page tree and component-instance props through Webflow MCP. Matched the published third row to the candidate by its `mwp-component-library--sb-nav` class and Mobile landscape variant. Confirmed site `lastUpdated` and `lastPublished` metadata. The component-instance visual snapshot and library component tree were unavailable through the Webflow tools, so I could not capture a matching saved Preview screenshot. No Console logs were read. No local screenshot files were saved.

**Still open:** Compare the current saved component instance visually with the published row at matched sizes. Webflow's component snapshot and tree-readback routes do not support this library component, so the exact saved Preview rendering remains unverified. The published page predates the current saved site and cannot verify the current presets-off state. Check short-height behavior with one identifiable menu, presets-off rendering, the remaining authored-style cases and Console. The general Preview compilation error is still unexplained.

**Needs Michael:** Please share a screenshot of the selected candidate in the saved Home Preview with its menu open and the viewport size noted. This is the missing visual evidence for comparing the current presets-off state; Webflow's connected tools cannot render this library component.

**Next useful action:** Compare the saved Preview screenshot from Michael with the matched published third row; do not change props or publish.

**Reviewed at commit:** ae92420 — checked the current status and roadmap before confirming the saved and published component identity.

**Handoff:** The in-app browser remains on `disposable-sb-test-site.webflow.io` at its default viewport with all three menus closed. The Webflow Designer remains on the saved Home Preview with the candidate component instance selected. No page structure, styles, Library share or published content changed.

## 10 November 2026 — Published mobile menu and keyboard check — Codex

**Changed (R-269, R-272):** No Webflow changes. The published test page remains as published to its Webflow subdomain.

**Outputs:** On the published Home page, the in-app browser screenshot measured 605 × 900 pixels; the CSS viewport width was not read. It showed three collapsed MENU buttons. Opening the bottom row exposed its full panel and all listed links. Opening the middle row showed its panel, but the first Home link was present in the accessibility tree and not visible in the screenshot; it appears to be obscured by the row below. Opening the top row left the panel's upper content visibly hidden behind the rows beneath it. Row-to-component identities remain unknown. On the top row, Space opened the menu; Escape closed it and focus remained on the same trigger. These are checks of the published page, separate from Michael's earlier Preview reports.

**Checked how:** Opened each published MENU button separately in Codex's in-app browser and reviewed its accessibility tree and screenshot. Used Space and Escape on the top trigger, then verified the resulting expanded/collapsed state and focused element. Left all menus closed. No Console was read.

**Still open:** Compare the saved styling with the published page; check another mobile width, short height, presets-off and Console. The earlier general Preview compilation error remains unexplained.

**Needs Michael:** Nothing for this check.

**Next useful action:** Continue with the remaining styling and runtime checks without treating the stacked test menus as a defect.

**Reviewed at commit:** 37e04fd — reviewed the latest pushed nightshift records and R-269 checklist before the published-page checks.

**Handoff:** The staging page is open in Codex's in-app browser with all three menus closed. Do not change page structure, publish again or share the Library during the comparison.

**Clarification from Michael:** The page deliberately contains multiple menu instances. Lower rows cover panels from rows above because of their position in the same page's DOM; that stacking is expected and is not a defect to fix.

## 10 November 2026 — Published-page check card — Codex (night shift)

**Changed (R-269):** Prepared a focused checklist for the next authorised browser session. No site, page or menu was changed.

**Outputs:** The checklist separates Michael's reported 667 px and Tablet/Mobile layout observations from the published Home-page evidence. It records the published baseline of three expanded navigation rows at 1280 × 720, while marking their menu identities and intended appearance unknown. It covers appearance across Canvas, Preview and the published page; presets off; short viewport height; keyboard opening; Escape closing; and focus return. Each check asks for the page, menu identity and measured viewport where known, plus screenshots or interaction evidence. Unknown width and instance identity are explicit.

**Checked how:** Read the current R-269 STATUS and ROADMAP evidence, the published-page record and the local brief draft. No Webflow, browser, network or tests were used, as required by brief #387. No site changes, publication or Library sharing were made.

**Still open:** All new published-page appearance, presets-off, short-height and keyboard/focus checks remain outstanding. The checklist does not count earlier Preview checks or Michael's reports as published results.

**Needs Michael:** Nothing for preparing the checklist.

**Next useful action:** Use the checklist in one authorised browser session on the Disposable SB test site's Home page and record results by layer, menu instance and viewport.

**Reviewed at commit:** e008273 — checked current project records and R-269 evidence before preparing the checklist.

**Handoff:** The next authorised browser session should start with the checklist and the 10 November published baseline. Match the three published rows to the saved Home page's menu roots before attributing results; keep unknown identities and widths labelled unknown. Do not infer acceptance from the checklist or the earlier reports.

## 10 November 2026 — Local Preview error source review — Codex (night shift)

**Changed (R-272):** No source or generated code changed. Added this evidence note only.

**Outputs:** Confirmed source facts: `scripts/build-webflow-embed.mjs` reads `src/navbar-light.js`, removes the `export` prefix from the class and initializer declarations (lines 8–11), minifies that browser source (lines 14–18), and wraps it in `(() => { ... })()` (line 19) before writing the style and script tags (lines 21–22). The generated candidate at `candidate/webflow/navbar-light-embed.html` ends its script body with the same closure (lines 720–723; minified body at line 721). The module has two exported declarations (`src/navbar-light.js`, lines 127 and 486); the builder removes those prefixes and appends assignments for `NavbarLight` and `initNavbarLight` on `globalThis`. The closure keeps ordinary declarations, including `const` and the class, local to each Embed execution. I found no concrete syntax or scope defect in this wrapper path that explains Webflow's general “CompilationError: Invalid source code”.

**Possible causes, not established:** A compiler limitation or a difference in Webflow's transformed Preview input could still be involved. This source review cannot determine whether Webflow parses the complete Embed, injects or combines other code, or fails on a runtime-only condition. The `globalThis` exports are intentional shared properties; they do not by themselves show a duplicate top-level lexical declaration.

**Checked how:** Read the local builder, source and generated candidate Embed with line numbers; searched the relevant files for script tags, module imports/exports and closing-script text; reviewed the prior R-272 Preview evidence and local Git history. No Webflow, browser, network, tests or code execution was used.

**Still open:** The exact failing Preview input and compiler diagnostic/source location, and whether the current candidate Embed reproduces the error in Webflow Preview.

**Needs Michael:** Nothing for this local source review.

**Next useful action:** In an authorised browser session, capture the failing Preview request and source location, then compare the exact submitted script with this local candidate.

**Reviewed at commit:** e5f9c8b — checked current project records, source, generated Embed and relevant history.

## 10 November 2026 — Test site published to staging — Codex

**Changed (R-269, R-272):** With Michael's permission, published the Disposable SB test site to its Webflow subdomain only. The site has no custom domains. No styles, page content, Library share or other domains were changed.

**Outputs:** Webflow reports the site published at 10 November 2026, 12:01 UTC. The staging Home page loads. At the 1280 × 720 browser viewport, a screenshot shows three expanded navigation rows stacked vertically; the accessibility tree exposes three menu navigation rows with links. This does not verify mobile layout, menu interactions or keyboard behavior on the published page. I also drafted two local-only nightshift briefs for R-269 and R-272 in [the brief drafts](webflow/nightshift-brief-drafts-2026-11-10.md); the connected Boss tools do not expose a create-brief action, so they have not been queued.

**Checked how:** Read the exact site's publish targets before publishing; `customDomains` was empty. After publishing, read site metadata showing the updated `lastPublished` and `fullSiteCompiledAt`, then opened the staging URL and inspected its accessibility tree. No console log was read.

**Still open:** Compare the three expanded rows with the intended published desktop layout, then check the newly published page's responsive layouts, keyboard/focus behavior and console. The screenshot is one desktop viewport only.

**Needs Michael:** The two nightshift briefs are ready in the local draft file. Queueing them requires the normal Boss brief-creation route, which is not available through this session's Boss tools.

**Next useful action:** Queue the two prepared briefs through the normal Boss brief-creation route, then continue a bounded visual and keyboard check on the published staging page.

**Reviewed at commit:** b942c44 — checked the current project record before publishing and recording the result.

**Handoff:** The exact Disposable SB test site is published to `disposable-sb-test-site.webflow.io` only. No custom domains are configured. Do not publish elsewhere or share the Library without separate authority.

## 10 November 2026 — Tablet and mobile layout checks — Codex

**Changed (R-269):** No Webflow changes. The candidate page and its layout settings were left as they were after the prior checks.

**Outputs:** Michael reports that all five layouts—Dropdown, Full-width, Left, Right and Overlay—open cleanly at Tablet and Mobile sizes in the disposable test site. This is his visual report; exact pixel widths and the menu instance used for each layout were not specified. It does not establish behavior on the published page.

**Checked how:** Recorded Michael's report in chat. I did not independently operate the Designer Preview. No new backup was made, following Michael's instruction for this session.

**Still open:** Compare Designer and Preview styling with the current published page; check presets-off, short-height, keyboard/focus and any remaining authored-style cases. The staging site was published on 10 November; open-menu, responsive, keyboard/focus and console behavior on that publish have not been checked. The earlier general Preview compilation error remains unexplained.

**Needs Michael:** Nothing for the reported Tablet and Mobile layout checks.

**Next useful action:** Continue the remaining appearance, keyboard/focus and published-page checks without changing the saved layout settings.

**Reviewed at commit:** a395206 — reviewed the current status and roadmap before recording Michael's new report.

**Handoff:** Layout state remains as previously recorded: the unlinked bottom menu is Dropdown, and the still-linked second menu is Right. No styles, page content, Library share or publication changed.

## 10 November 2026 — Dropdown and Full-width Preview checks — Codex

**Changed (R-269, R-272):** Temporarily set the saved candidate instance to Full-width and then Left. Restored its original Dropdown layout; Layout presets remain On and Canvas-open Off. No styles, page content, component definition, Library share or publication changed.

**Outputs:** In the saved Home page's 667 px Designer Preview, Michael reports that the unlinked bottom candidate opens and closes cleanly in Dropdown, Full-width and Left. The separate, still-linked second menu is set to Right; Michael reports it opens without clipping but sits underneath the bottom menu. These are his visual observations. The current Preview rendered three collapsed menu triggers with custom code enabled. The published site is still the 5 November version. Michael's phone review also reports that the upper expanded menu is cut off by menus beneath it while the lower menu works well; he chose to keep the updated version for further checks (brief #370).

**Checked how:** Reconnected Webflow MCP to the exact Disposable SB test site. Read the saved component instance and its five supported Layout values. Changed the bottom candidate's Layout property to Full-width and then Left through Webflow MCP, reading the values back each time; restored Dropdown and confirmed presets On and Canvas-open Off. Preview was at 667 px. Codex could not click within Webflow's separate-origin Preview frame; Michael performed and reported the Dropdown, Full-width, Left, Right and Overlay visual checks. No Console was read. No new backup was made, following Michael's instruction for this session.

**Still open:** Presets-off, short-height, keyboard/focus, and detailed Style-panel versus Preview/published comparisons remain open. The general Preview compilation error reported in an earlier check remains unexplained; this run does not establish a duplicate-script error or prove its absence. The published page remains at 5 November.

**Needs Michael:** Nothing for the layout comparison; Michael reports Overlay on the second, still-linked menu is good and restored Right afterwards.

**Next useful action:** Continue with the remaining presets-off, short-height, keyboard/focus, and Style-panel versus Preview/published checks. Keep the unlinked bottom candidate in Dropdown and the second linked menu in Right.

**Handoff:** Codex's in-app Designer is on the Disposable SB Home Preview at 667 px. The unlinked bottom candidate is in Dropdown; presets are On and Canvas-open is Off. The still-linked second menu is restored to Right after its Overlay check. Michael reports Overlay is good. Do not share the Library or publish.

**Reviewed at commit:** 6a07a1b — checked the saved Home page, current Preview, component props, site publication date and project records.

**Correction:** The Right-layout observation above concerns the second, still-linked menu, not the unlinked bottom candidate. The bottom candidate's confirmed open layouts are Dropdown, Full-width and Left.

## 10 November 2026 — Phone comparison decision recorded — Codex (night shift)

**Changed (R-269):** Kept the updated menu on the disposable test page for further checks, following Michael's choice in brief #370. No Webflow content or published page was changed in this session.

**Outputs:** Michael's phone review found that at mobile width the upper expanded menu is cut off by the menus beneath it; the lower menu works well. The updated menu remains the chosen test version despite that finding.

**Checked how:** Read Michael's brief answer in the boss inbox and checked the current project status and R-269 record. I did not open a browser or phone page; tonight's limits allow local repository work only. The phone finding is Michael's report, not an independent check by Codex.

**Still open:** R-269's remaining visual comparisons and the reported mobile overlap need follow-up in the authorised Webflow/browser session. This record does not establish current published-page behaviour beyond Michael's report.

**Needs Michael:** Nothing for brief #370; Michael has supplied the phone finding and selected Keep it for further checks.

**Next useful action:** Continue the remaining R-269 checks in an authorised browser session, keeping the updated test menu in place.

**Reviewed at commit:** 5df7c36 — checked the current status, roadmap, decision record and brief answer before this entry.

## 10 November 2026 — Component layout property check — Codex

**Changed (R-269, R-272):** Temporarily changed the saved Home page's embedded SmashBurger instance from Dropdown to Full width and turned on its Canvas-open helper. Both values were restored (`Layout=dropdown`, Canvas helper Off). No styles, component definition, Library share or published content changed.

**Outputs:** The instance Properties panel shows the Mobile landscape variant, Dropdown layout, 24 rem panel width, Layout presets On and Canvas-open Off. At 667 px, setting Layout to Full width changed the property readback, but the open panel did not appear in the Canvas even with Canvas-open On. Preview loaded and its accessibility tree showed three collapsed menu triggers. A click on the selected menu in Preview failed because its content is in a separate-origin frame, so no open-panel rendering was verified. This check does not prove that Full width or the other four layouts render correctly.

**Checked how:** Read the instance Properties panel, switched to the Mobile (L) breakpoint at 667 px, temporarily set Full width and Canvas-open On, then restored Dropdown and Canvas-open Off. The component property now reads Dropdown, presets On and Canvas-open Off. Tried the selected component's Preview trigger once; it was unavailable to the browser control. No new backup was made, following Michael's instruction for this session.

**Still open:** Verify open-panel rendering for all five layouts, presets off, styles across Designer Canvas and Preview, open/close and keyboard/focus behavior, short-height behavior and the current published page. The Preview click limitation and the generic compilation error reported earlier remain unresolved.

**Needs Michael:** Nothing.

**Next useful action:** Continue from this saved component instance and find a supported way to open its menu in Preview or a current rendered test page; keep the Library share and publish gates closed.

**Handoff:** Codex's in-app Designer is on the Disposable SB Home Canvas at 667 px with the SmashBurger instance selected. Its Layout is restored to Dropdown; Layout presets are On and Canvas-open is Off. No dialog is open. Read this entry and R-269/R-272 first.

**Reviewed at commit:** 659fc6f — checked the current Designer and project records before this entry.

## 10 November 2026 — Presets-off and candidate Style-panel check — Codex

**Changed (R-269, R-272):** No lasting site change. Temporarily set the unlinked menu's `data-presets` to `false` for a Canvas look, then restored it to `true`. No styles or page content were edited.

**Outputs:** At 999 px (Desktop), the candidate menu remained visible with its links and outlined CTA while presets were off; the screenshot showed no obvious appearance change from the preceding presets-on view. Read-only Style-panel checks showed: the panel is a Flex child with left/center alignment, 0.125 rem gap, 0.25 rem vertical padding, transparent background and 0.75 rem radius; the secondary links are a Flex child with left/stretch alignment, 0.5 rem gap, transparent background and inherited colour; the CTA uses inline Flex, centered content, 2.75 rem minimum height, bold text, 99 rem radius, a 1 px border, 1 rem side padding and inherited colour. This is Designer Canvas and saved Style-panel evidence; it does not prove computed styles or Preview/published rendering.

**Checked how:** Compared the Canvas at 999 px before and during the temporary presets-off setting. Settings read back `data-presets=true`, `data-canvas-open=false` and `data-collapse=tablet` after restoration. The Designer remained active. No new backup was made, following Michael's instruction for this session.

**Still open:** The five-layout presets-off comparison, the other authored elements, open/close and keyboard/focus behavior, short-height checks, and current published-page comparison. The general Preview compilation error remains unexplained; no duplicate-name error has been confirmed.

**Needs Michael:** Nothing.

**Next useful action:** Map which layout variants are available in this exact saved page, then continue the bounded comparison without sharing the Library or publishing.

**Handoff:** Codex's in-app Designer remains on the Disposable SB Home Canvas at 999 px with the unlinked menu selected and Navigator open. All temporary settings are restored. Read this entry and R-269/R-272 first. Do not publish or share the Library.

**Reviewed at commit:** 659fc6f — checked project records and the saved Designer Canvas before this entry.

## 10 November 2026 — Designer and Preview layout checks — Codex

**Changed (R-269, R-272):** Added a reversible layout-attribute check on the unlinked candidate in the saved Home page. No style, page content, component definition, Library share or published content was changed.

**Outputs:** At 820 px in Designer Preview, the standalone and nested Library menus were expanded while the unlinked candidate was collapsed. Temporarily changing only the candidate's `data-collapse` from `tablet` to `mobile-landscape` made it expand at 820 px; restoring `tablet` made it collapse again. Temporarily setting `data-canvas-open=true` displayed its panel in Designer Canvas. Both temporary attributes were restored; Settings read `data-canvas-open=false` and `data-collapse=tablet` afterwards. Read-only Style-panel inspection of the unlinked candidate's inner wrapper showed Flex, space-between on X, centred on Y, 0.75 rem gap, 4.5 rem minimum height, transparent background and 1.5 rem side padding.

**Checked how:** The active Designer session showed Michael as active. Checked the Settings and Style panels and Canvas at 820 px (Tablet). Preview showed all three sets of navigation links. Style values were read only; no styles were written. No new backup was made; Michael confirmed a backup had just been taken and asked us not to take another after each task.

**Still open:** Compare all five layouts and presets-off styling across Designer Canvas, Preview and the published page; check open/close, keyboard, focus and short-height behavior; investigate the general Preview compilation error, which is not specific evidence of duplicate script names. The published page is still the 5 November version. The menu trigger's earlier alert was dismissed, but its text was not captured.

**Needs Michael:** Nothing.

**Next useful action:** Continue the saved candidate's Canvas-open styling check, then compare Preview and the published test page where authorised. Keep the Library share and publish gates closed.

**Handoff:** Codex's in-app browser remains on the Disposable SB Designer Canvas at 820 px with the unlinked candidate selected. Its temporary settings are restored (`data-canvas-open=false`, `data-collapse=tablet`). Read this entry and R-269/R-272 first. Do not share the Library or publish. No new backup is needed unless a later step specifically requires one.

**Reviewed at commit:** ed9ebee — checked the saved page, Designer Canvas and current project records.

## 10 November 2026 — Record queued candidate task — Codex

**Changed (brief #366):** Added R-272 for Michael's queued task to update the shared candidate and check the disposable staging page.

**Outputs:** The roadmap keeps the task's acceptance open. It records the earlier local candidate match and the zero-message published-page Console result, including the 5 November publication limit.

**Checked how:** Compared the Boss inbox wording with the existing R-269 evidence and the 10 November status entry. No Webflow site was opened or changed in this brief.

**Still open:** Check the current saved Designer page or Preview for the duplicate script-name error, and confirm any shared candidate update that is still needed.

**Needs Michael:** Nothing.

**Next useful action:** Continue the R-269 comparison in Designer and Preview on the backed-up Disposable SB test site; keep the Library share and publish gates closed.

**Reviewed at commit:** 9fd984c — checked the task against the existing candidate evidence and current roadmap.

## 10 November 2026 — Candidate embed and staging script check — Codex

**Changed (brief #321, R-269):** Updated the local Webflow Embed generator so each copy keeps its JavaScript names private. Rebuilt the candidate files. The saved self-contained Library candidate already had this wrapper, so it needed no Webflow edit.

**Outputs:** The generated Library candidate Embed now matches the saved `SmashBurger 0.3.0-rc.1 candidate` code exactly. No Library share, test-page edit or publish was made. The staging page's visible layout shows three navbar rows.

**Checked how:** `npm run test:candidate` passed 693/693 checks. Reloaded the published Disposable SB test site with Chrome DevTools open; the Console showed zero messages. The site was last published on 5 November, so this is evidence for the published version, not proof of the current saved Designer version or of R-269's layout styling.

**Still open:** The Designer, Preview and five-layout styling comparison for R-269. The three visible navbar rows on the published test page are also unexplained. No layout styling, menu behavior or mobile comparison was checked in this brief.

**Needs Michael:** Nothing for brief #321.

**Next useful action:** Continue the R-269 comparison in Designer and Preview on the backed-up Disposable SB test site. Keep the separate Library share and publish gates closed.

**Handoff:** `Disposable SB test site` has a confirmed brief #321 backup named `Backup` from 10 November at 09:33. `MWP Component Library` has a confirmed `boss · brief #321 · before` backup from 10 November at 09:42. No page, component or style content changed in either site.

**Reviewed at commit:** 22c7d6d — project records and the 5 November baseline were checked before this work.

## 5 November 2026 — Shared candidate and staging check held — Codex (night shift)

**Changed (brief #321):** No shared Webflow candidate or staging page changed. The local candidate remains as it was.

**Outputs:** Confirmed the local candidate and its generated files are reproducible. No duplicate script-name result is claimed for the disposable staging page.

**Checked how:** `npm run test:candidate` passed all 693 checks with zero failures. It checks local source and generated deliveries, namespace and compatibility contracts, author-style CSS rules and simulated runtime cases. The exact Webflow staging page was not opened; these local checks do not establish its script-name behavior.

**Still open:** Updating the shared Webflow candidate and checking the disposable staging page require Webflow access. The project's current record says the exact disposable site is absent from the Webflow connection and has no confirmed before backup. Tonight's hard limits prohibit Webflow/Designer changes and browser use, so neither action was attempted.

**Needs Michael:** The already-open request to make the exact test site available and confirm its before backup remains the next owner step; no duplicate request was raised.

**Next useful action:** When the exact site is available through the Webflow connection and its before backup is confirmed, resume the shared-candidate update and staging-page duplicate-script-name check under an authorised brief.

**Reviewed at commit:** 633a52c — local candidate verification was run against this baseline.

## 5 November 2026 — Local icon matrix HTTP access blocker — Codex (night shift)

**Changed (R-037):** The existing visual-matrix page was regenerated with 120 cases. No runtime code, released asset or Webflow content changed.

**Outputs:** Recorded the local HTTP access failure in the [R-037 evidence note](webflow/icon-geometry-regression-2026-10-31.md). Node returned `listen EPERM` while binding `127.0.0.1:8765`, before Chrome was opened. No screenshot was produced.

**Checked how:** `npm run test:icon-visual` reported 120 cases generated. The local HTTP server attempt failed with `listen EPERM`. Chrome rendering and all 120 PASS results were not checked; the prior file-URL rejection remains a separate earlier attempt and is not treated as a result for this brief.

**Still open:** Chrome could not receive the page because local HTTP serving was denied. The matrix PASS/FAIL result and screenshot are absent. DPR labels are simulated; they do not emulate separate browser DPR settings or prove physical pixel rasterisation. Webflow consumer, linked candidate, versioned distribution and physical Retina-display checks remain separate.

**Needs Michael:** Nothing; the exact local access blocker is documented for brief #319.

**Next useful action:** Retry the rendered check when local HTTP serving is available to the session.

**Handoff:** This brief stopped at local server bind failure, before opening Chrome. No Chrome tab was created.

**Reviewed at commit:** 9450951 — project records and the generated icon matrix were checked against this baseline.

## 5 November 2026 — Checked reduced motion and all five candidate layouts — Codex (night shift)

**Changed (R-269):** No source, generated candidate, Webflow page, component, class, CMS item, custom code or publishing setting changed. The local checks found no specific defect to fix.

**Outputs:** Reduced-motion timing and the five layouts (Dropdown, Full-width, Left, Right and Overlay) pass in the source, candidate distribution, minified candidate and self-contained Embed. The candidate remains unreleased. The check confirms code and simulated behaviour, not how the layouts look in a rendered browser.

**Checked how:** `npm run test:candidate` passed all 693 checks. Its matrix opens and Escape-closes all 35 combinations of five layouts and seven motion modes, and checks reduced-motion opening and closing waits in all four deliveries. The CSS contract checks also confirm that authored panel layout styles can override defaults in all five layouts. These are local automated checks; they do not check a real operating-system motion setting, browser rendering, Webflow Designer, Preview or a published page.

**Still open:** R-269's exact candidate comparison in Designer, Preview and the authorised test page remains blocked because Disposable SB test site is not available to the Webflow MCP connection and lacks a confirmed before backup. Rendered-browser visual evidence and Michael's acceptance also remain open.

**Needs Michael:** Nothing for this local check.

**Next useful action:** After the exact test site is available through Webflow MCP and its before backup is confirmed, resume the bounded R-269 site comparison. Do not claim rendered or live results from this local suite.

**Handoff:** This local check adds no source changes. Continue the exact-site gate above before any Webflow comparison; earlier backups for a different test site do not cover Disposable SB test site.

**Reviewed at commit:** d2caaa0 — local candidate verification was run against this baseline.

## 4 November 2026 — Repaired the release checks after the stable update — Codex

**Changed (R-125, R-271):** Corrected checks that still expected the old working files and compressed JavaScript address. The historical v0.2.6 hashes are now checked against their recorded Git revision; the current stable files must match the v0.2.9 tag exactly. GitHub now fetches the history needed to read those releases and the existing Library verification pin. Corrected the uninstalled Library verification loader's integrity value to authenticate the uncompressed file its URL actually requests.

**Outputs:** Updated the verification scripts, their existing assertions, the generated Library verification snippet and GitHub workflow. No release tag or consumer-site code changed.

**Checked how:** The syntax check, candidate reproducibility and namespace checks pass. The full unit suite passes: 282 cases, 255 passed, zero failed and 27 existing expected failures for documented stable-release defects. The freshly built candidate suite passes all 693 cases with zero expected or unexpected failures. The online GitHub run is pending the corrective push; its result will be reported in this session and Boss.

**Still open:** The existing stable-release expected failures are retained and executed; this change does not repair those runtime defects. Browser/site checks and Michael's acceptance remain separate.

**Needs Michael:** Nothing for this check repair.

**Next useful action:** Confirm the corrected GitHub run completes successfully, then continue the existing Voice Focus browser check.


## 4 November 2026 — Merged the v0.2.9 fixes and updated Voice Focus — Codex

**Changed (R-125, R-271):** Merged the v0.2.9 release history into `main`, preserving the `0.3.0-rc.1` candidate under its separate build path. The stable top-level files now represent v0.2.9. Updated the Voice Focus Header's existing CDN Embed from v0.2.7 to v0.2.9.

**Outputs:** The exact v0.2.9 CSS and JavaScript links are in the [release verification](webflow/v0.2.9-release-verification.md). Voice Focus published to `voice-focus.webflow.io`; no custom domains were selected. MWP staging remains on v0.2.9. The shared Library component was not updated.

**Checked how:** Read the Voice Focus Header code back through Webflow MCP and confirmed the exact URLs, SRI values and `crossorigin` attributes. Webflow reports the staging publish completed. Preserved the main candidate package version and generated its build separately.

**Still open:** Not checked: the published Voice Focus page HTML or the menu interaction in a browser after this update. Automated tests were not rerun after merging. Michael's acceptance is pending.

**Needs Michael:** Open the Voice Focus staging homepage, reload, and check that the menu opens with one click, stays open, and closes with Escape, a second click and a link.

**Next useful action:** After Michael's browser check, record any issue against the exact viewport and browser; keep R-269 separate from this release.

**Stage:** Stable v0.2.9 is merged into main and published to MWP and Voice Focus staging. The `0.3.0-rc.1` candidate remains unreleased. R-269 still needs its separate site comparison.
**Last updated:** 4 November 2026 — Codex
**Reviewed at commit:** 7d53e11 — release-check repair verified against the merged v0.2.9 baseline while preserving the 0.3 candidate.
**Next action:** Michael: check the Voice Focus staging menu in the browser; the published code is updated but its interaction has not been checked after this release.
**Needs Michael:** Check the menu on [Voice Focus staging](https://voice-focus.webflow.io/). Separately, continue the R-269 comparison when the disposable site's required access is available.

## 4 November 2026 — Checked trigger timing and released the resize fix — Codex

**Changed (R-270, R-271):** The Voice Focus trigger colour takes 180 ms to fade while its panel takes 280 ms to close. On madewithpixels the trigger colour changes immediately while the configured panel close takes 220 ms. I changed no Webflow styles or content. I fixed the same-breakpoint resize behavior in a v0.2.7 patch based on v0.2.6 and published its new tag.

**Outputs:** The v0.2.7 CDN links and integrity values are in the [evidence note](webflow/evidence/r270-r271-v027-2026-11-04.md). Both CDN assets match the tested release files. The 0.3 class-migration candidate and the R-269 test site remain unchanged.

**Checked how:** Read computed styles on the published Voice Focus page at 511 px and madewithpixels at 2044 px. Ran all 43 local tests; the same-breakpoint resize, real breakpoint change, Escape, second click and link-close checks passed. Fetched both CDN files and compared them byte for byte with the release assets. The madewithpixels menu closed within 40 ms after a trigger click, but I did not capture the resize event itself.

**Still open:** Not checked: the full responsive and open/closing/closed visual matrix; live v0.2.7 behavior in either consumer; 1440 px and 1024 px open/resize checks; or the requested tablet/phone behavior after updating the sites. Michael's acceptance is pending.

**Needs Michael:** Replace the CSS and JavaScript URLs in the existing SmashBurger snippets on madewithpixels and Voice Focus with the v0.2.7 links in the evidence note, then run the live checks there. No site was changed or published in this session.

**Next useful action:** After Michael updates the two installed snippets, check the menu at 1440 px and 1024 px, send Escape, click the trigger again, follow a link, dispatch a same-size resize, cross a real breakpoint, and confirm tablet/phone behavior.

## 4 November 2026 — Exact R-269 test URL checked; comparison stopped — Codex (night shift)

**Changed (R-269):** No page, component, class, CMS item, custom code or publishing setting changed. The exact brief URL opened Designer for **Disposable SB test site**. Its Webflow dashboard Backups page showed “No versions exist for this site”, so the required before backup could not be confirmed. The earlier backup evidence belongs to the differently named **New Smashburger Test** and was not treated as this site's backup.

**Outputs:** Added the exact-site result and backup record to the [brief 286 evidence](webflow/evidence/brief-286-r269-access-block-2026-11-04.md). Created **boss · brief #286 · after** from Designer Settings → Backups and confirmed it in the dashboard list (1 page, 0 styles, 1 element). Boss recorded it as confirmed, route Designer.

**Checked how:** Opened https://disposable-sb-test-site.design.webflow.com/ in signed-in Chrome. The dashboard identifies the site as Disposable SB test site at webflow.com/dashboard/sites/disposable-sb-test-site/backups; it reported no existing versions before the after backup. Webflow MCP list_sites returned 16 sites and omitted the site. No snapshot could be exported. No structural change was attempted.

**Still open:** Designer Canvas, Preview and published comparisons; candidate verification; screenshots and computed styles; the layout, size, behavior, keyboard/focus, reduced-motion, short-height scrolling, no-script, upgrade and rollback checks remain unchecked. The exact candidate hashes in the prior evidence apply to its recorded baseline, not a fresh inspection of this site's candidate. No before backup or rollback point for the pre-attempt state was confirmed.

**Needs Michael:** Make Disposable SB test site available to the Webflow MCP connection and confirm a before backup for this exact site. The prior New Smashburger Test backup does not cover it.

**Next useful action:** After the exact site is readable through Webflow MCP and its before backup is visible, resume the bounded comparison on Disposable SB test site. Do not change the site until both gates are satisfied.

## 4 November 2026 — R-269 site comparison stopped at Webflow access — Codex (night shift)

**Changed (R-269):** No site changes. The authorised disposable site's dashboard confirms both required backups, but the current Webflow tools cannot find that site.

**Outputs:** Recorded the exact local candidate hashes, the confirmed backup names and routes, the failed site lookup, all unchecked comparison items and restore steps in the [brief 286 handoff](webflow/evidence/brief-286-r269-access-block-2026-11-04.md). Updated R-269's state to blocked pending site access.

**Checked how:** Opened New Smashburger Test in signed-in Chrome. Created the “before” backup from Designer; Designer showed a loading spinner, then the dashboard Backups list confirmed the exact name. Created and read back the “after” backup through the dashboard. The Boss Webflow tools recorded both. Webflow MCP `list_sites` omitted New Smashburger Test; `get_site`, `list_pages` and site-instruction search with its recorded site ID returned site-not-found. Computed the candidate SHA-256 hashes locally.

**Still open:** No Designer Canvas, Preview or published comparison, screenshots, computed-style evidence, layout/state/viewport matrix, keyboard/focus, reduced-motion, short-height scroll, no-script, upgrade or rollback behavior was checked. Snapshot exports could not be made because the Webflow tools could not read this site. The existing backups make rollback available; no Webflow content changed.

**Needs Michael:** Make New Smashburger Test available to the Webflow MCP connection. This unlocks the site read and snapshot required to resume the comparison.

**Next useful action:** After the site appears in the current Webflow tool site list, resume the bounded R-269 comparison on this same disposable site. Verify its current site ID, export the before snapshot, and follow the recorded test matrix; do not substitute the separate Smashburger site.

## 4 November 2026 — New bug task added to the roadmap — Codex (night shift)

**Changed (R-271):** Added Michael's task about a bug in the v0.2.6 Navbar Light script to the roadmap. The task title is preserved. The completion condition is marked as inferred because the task gives no symptom or expected result.

**Outputs:** Added R-271 with Boss task #43612358 linked.

**Checked how:** Read the Boss inbox for brief #296 and unmatched tasks, checked the verification section for the correct placement and next available roadmap ID, and reviewed the roadmap diff. No bug work or Webflow changes were performed.

**Still open:** The bug itself has not been investigated; the completion condition needs the task's missing symptom and expected behavior before implementation.

**Needs Michael:** Nothing for this roadmap entry.

**Next useful action:** An agent can investigate the bug described by task #43612358 when it is picked up.

## 3 November 2026 — New navigation check recorded — Codex (night shift)

**Changed (R-270):** Added Michael's burger menu navigation button colour and size check to the verification roadmap, using the task title from the Boss inbox and linking task #43612352.

**Outputs:** R-270 records a completion condition marked “inferred — confirm” because Michael's task does not specify the states, widths or expected appearance.

**Checked how:** Read the project record, current roadmap and Boss inbox; checked the existing navigation and verification sections and current Git status. No site or Webflow work was performed.

**Still open:** The visual check itself has not been performed. Its exact conditions in the done-when remain inferred.

**Needs Michael:** Nothing for this roadmap entry.

**Next useful action:** An agent can perform the check under R-270 when the task is picked up.

## 31 October 2026 — False Claude session warning diagnosed — Codex

**Changed:** Recorded why the nightshift waits despite Claude being idle. No SmashBurger roadmap item was changed; this was Michael's direct investigation request, separate from brief #178.

**Outputs:** Findings reported to Boss. Codex's global hooks in `/Users/michaelauty/.codex/hooks.json` pass `--agent claude` for session start, session end and turn completion. Consequently, this Codex chat itself appears as a Claude session and can block the nightshift.

**Checked how:** Read the live runner queue at 18:43 London, local hook commands and runner/server source. The runner reported Codex idle, SmashBurger skipped for a Claude session, and Claude separately waiting after a usage-limit response until 19:30 London. The process list contained no Claude CLI. The runner log repeatedly reports `unknown action run_abandon`, with the same rejection for `stalls_sync` and `push_queue`: the local runner is newer than the deployed service. The current chat ID `01a19344-1b48-77b2-bfb4-7a369730d092` was registered as Claude run `89e35003-5bb8-41c4-9b2b-a66e54c8f05c`, directly confirming the wrong attribution.

**Still open:** Correct the Codex hook attribution and switch on the already-built Boss stale-session fix, then confirm the false sessions clear and queued work resumes. The runner's 19:30 Claude retry is a separate hold; this investigation does not verify restored provider capacity.

**Needs Michael:** Ask Claude to switch on today's changes to Boss, including the stale-session fix already recorded under Boss R-144. No release or Webflow action is needed.

**Next useful action / Handoff:** Correct only the Boss commands in Codex's global hook file, preserving unrelated hooks, then activate the existing Boss migration and agent service and verify both lanes from the live queue. This investigation changed no hooks, live service, task, brief status or acceptance. The clean checkout's only commit since the prior reviewed baseline was the icon evidence commit, already described below.

## 31 October 2026 — Local icon matrix prepared; browser render blocked — Codex (night shift)

**Changed (R-037):** Added a rerunnable visual fixture with 120 open-icon cases across both icon shapes, four line thicknesses, three project spacing overrides and five simulated pixel grids. The fixture embeds the maintained source CSS and JavaScript and checks rendered line-centre alignment when opened in a browser.

**Outputs:** Added the matrix generator and generated local HTML page. Recorded the exact commands, results and limits in the [dated icon evidence note](webflow/icon-geometry-regression-2026-10-31.md), and linked it and the fixture from R-037.

**Checked how:** `npm run test:icon-visual` generated all 120 cases. `npm run test:icon-geometry` passed (1 test, 0 failures). `node --check scripts/create-icon-visual-matrix.mjs` and `git diff --check` passed. Chrome headless exited with code 134 before making a screenshot. A fresh Chrome tab attempt to open the local page was rejected by the browser URL policy (`file:` protocol not allowed); the page did not load, so no rendered-case result or screenshot is claimed.

**Still open:** The generated fixture's browser-rendered PASS/FAIL result remains unverified. The pixel-grid values are simulated, not browser DPR emulation. Retina display and Webflow consumer/version checks remain separate and open.

**Needs Michael:** Nothing for this local implementation. The browser tool blocked the local-page check; no Webflow access or action is needed for this work.

**Next useful action / Handoff:** When a permitted local browser route is available, open the generated fixture, confirm its 120-case result and save a screenshot. Then keep the Retina display and Webflow consumer/version checks as distinct follow-ups. No released asset or Webflow content was changed; no acceptance is claimed.

## 31 October 2026 — Plain sign-off wording added — Codex (night shift)

**Changed (R-269):** Added a Try line explaining that the menu should keep Michael's chosen layout, colours and spacing across Designer, Preview and the published test page. It says the test page still needs to be prepared before he can compare them. Michael confirmed in this follow-up that no other sessions are running, clearing the earlier editing conflict.

**Outputs:** One Try entry directly under the existing State line. R-269 already describes a visible outcome, so its engineering checks remain supporting exit criteria within that item; no separate outcome or Covers entry was needed.

**Checked how:** Read the current item and its runtime styling boundary note; reviewed the two documentation commits since the prior checked baseline. Compared the documentation diff and checked whitespace. State, Evidence and Acceptance are unchanged. No runtime tests were needed for this wording change.

**Still open:** Preparing the backed-up test page and comparing Designer, Preview and the published result remain separate work. This wording adds no site evidence or sign-off.

**Needs Michael:** Nothing for this documentation change.

**Next useful action / Handoff:** Continue with the bounded site comparison already described in the runtime styling boundary note. Give Michael the exact page to review after that work is ready. Brief #179's wording change is complete.

## 31 October 2026 — Runtime styling fix built locally — Codex (night shift)

**Changed (R-269):** Removed the forced overlay Grid declaration. Layout and appearance defaults on the menu, links, contact area, trigger and close control now use zero-specificity selectors so a Webflow class can override them. Visual presets, including the backdrop surface, are gated. State visibility, motion and native fallback behavior remain runtime-owned.

**Outputs:** Updated the source CSS, candidate delivery files, build guard and regression checks. Added the [runtime styling boundary and bounded Designer/Preview/published follow-up](webflow/runtime-styling-boundary-2026-10-31.md). Candidate Embed JavaScript is minified at build time so the expanded CSS/variant aliases remain under the Embed size limit. Immutable v0.2.6 files remain unchanged.

**Checked how:** `npm run build` passed, including the CSS specificity guard over source, candidate stylesheets and generated Webflow/Library Embed styles. The final `npm run test:candidate` passed 690/690, including simulated upgrade/rollback and runtime behavior. Final `npm test` passed with 279 tests: 252 passed and 27 TODO for documented immutable v0.2.6 defects. The final navbar/CSS suite passed 42/42. New source JSDOM regressions cover Flex with stale Grid columns, authored Grid, opinionated host styles, presets off and all five layouts. These are source/build checks, not rendered-browser evidence.

**Still open:** No local rendered-browser, Designer Canvas, Preview, published page, upgrade or rollback comparison. Chrome rejected the local `file:` page before opening a tab because its URL policy allows only HTTP/HTTPS; no alternative route was attempted. No Webflow change was made. R-269 remains open until the exact candidate is checked on a backed-up disposable site and Michael reviews it.

**Needs Michael:** Nothing tonight; Acceptance remains pending.

**Next useful action:** Run a separate bounded brief for Designer, Preview and published comparison on an authorised backed-up disposable Webflow site. Keep R-268 separate and do not update consumers.

**Handoff:** Read the runtime styling boundary note first. Local build and candidate checks pass in commit 39647bc. The bounded Webflow comparison remains for a separate brief. Do not change Webflow or immutable v0.2.6 assets in this brief.

## 31 October 2026 — Runtime styling work started — Codex (night shift)

**Changed (R-269):** Removed the overlay's forced Grid display and lowered specificity on several collapsed-layout defaults so ordinary Webflow classes can override them. Presets remain gated in the existing source rules. This is a partial implementation; R-269 remains open.

**Outputs:** Updated source stylesheet and generated `candidate/` outputs; added an initial CSS contract test. The candidate is local and unreleased. No v0.2.6 files were changed.

**Checked how:** `npm run build` completed. `npm test` failed: existing source assertions still expect prior forced layout/preset rules; the new test has two faulty assertions; immutable distribution checks also report pre-existing v0.2.6 defects. These results are source/test evidence only, not rendered behavior. No browser or Webflow changes were made.

**Still open:** Finish the layout/appearance specificity audit across all states and layouts; repair and extend the test to cover Flex with stale Grid tracks, intentionally styled Grid, host styles, presets-off and all layouts; add the required build guard; reconcile changed source tests; verify functional behavior against candidate. Audit Canvas helper and prepare Designer component/variant instructions. No Designer, Preview, published or upgrade/rollback checks have run.

**Needs Michael:** Nothing tonight. Acceptance remains pending.

**Next useful action:** Continue R-269 by completing the audit and guard, then run candidate checks before preparing a separate, backed-up disposable-site comparison.

**Handoff:** Follow-up must not begin R-268 Webflow testing or modify Webflow. Candidate still needs Designer Canvas-open, Preview and published test comparison after the local checks are complete.

## 31 October 2026 — Boss attention cleanup — Codex

**Changed (R-155, R-244, R-268, R-269):** At Michael's request, preserved old requests and future work with clear reactivation conditions, removed historical/premature requests from immediate attention, and separated local agent work from later personal approvals. Deferred Lite dependency items R-183/R-185 to planned; prerequisites, evidence and Acceptance are unchanged. Recorded Michael's Boss acceptance of D-014 (“yes”, 31 October), retaining Lite-first sequencing.

**Outputs:** [Boss attention cleanup and preserved original records](webflow/boss-attention-cleanup-2026-10-31.md). Current release task clarified; app/site tasks remain open and labelled Later because Boss has no task snooze state.

**Checked how:** Read full Boss question/task records through its authenticated agent API and inspected the task UI. Request #145 contains permission for local Chrome testing, not a passed check or release approval. Reviewed unchanged source baseline `9ce1d0f`; no runtime or Webflow edits. Pending request closures and renamed tasks are verified by readback before handoff.

**Still open:** All unperformed engineering, Designer, screen-reader, device, clone-flow and release checks. Future open tasks cannot be hidden from All open tasks through current Boss controls without deleting or completing them; neither is appropriate.

**Needs Michael:** Nothing now. Return only with an exact result to review or a fresh, concrete blocker.

**Next useful action / Handoff:** Nightshift continues brief #164. Read the cleanup record before asking Michael anything; re-raise future checks at their stated trigger, not during local work. No test was marked passed and no release or sharing approved by this cleanup.

## 31 October 2026 — Pending records prepared for commit — Codex

**Changed (R-268, R-269):** Reviewed the six pending documentation/evidence files and prepared them for one local commit at Michael's request. Preserved the earlier test-preparation entries and distinguished the reverted styling attempt from the later functional-only menu update.

**Outputs:** Roadmap styling tests and release blocker, status history, two dated consumer records and two historical Preview screenshots.

**Checked how:** Reviewed the pending diff and evidence references against baseline `6e576c1`; checked that the records retain their limits and pending acceptance. Documentation whitespace check passed. No new runtime, browser or Webflow checks performed.

**Still open:** Styling defects and controlled regression checks remain unresolved. The screenshot evidence is historical, not current site acceptance.

**Needs Michael:** Push the resulting local commit when ready.

**Next useful action / Handoff:** After Michael pushes, recap the roadmap from the resulting repository state. No runtime or site changes are included here.

## 24 October 2026 — Designer styling release blocker — Codex

**Changed (R-269):** Added a release blocker for runtime CSS overriding Designer layout and appearance. Kept the separate duplicate-class targeting test (R-268) intact. Added the blocker to the route to launch.

**Outputs:** ROADMAP R-269 records the cause, required runtime/Designer boundary, CSS guard, all-layout regression checks and upgrade/migration checks.

**Checked how:** Source/history audit identified the forced overlay Grid rule in commit `38bbf47` (8 October), the v0.2.6 distribution and current source. The recorded 23 October overlay configuration activated that rule. Checked the new item against S-03/S-04 and the current release gates; no runtime or site changes made. Reviewed baseline: `6e576c1`; three documentation commits follow the older header baseline, with no runtime fix among them.

**Still open:** The defect remains unfixed. No implementation or new browser/Designer test has run; existing passing tests do not cover this regression. Acceptance remains pending.

**Needs Michael:** Nothing for this documentation update. Existing Webflow testing and release approvals still apply.

**Next useful action / Handoff:** Read R-269 before the next release implementation or preflight. Fix and test the Designer/runtime boundary before promoting the candidate; coordinate class ambiguity checks with R-268. Preserve unrelated uncommitted work and immutable released files.

## 16 October 2026 — Brief #90 Lite native build preparation — Codex (night shift)

**Changed (R-177–R-186):** Prepared a source-based native component build sheet. The plain/styled examples and workbench pass the full candidate check; the native component and public clonable remain unbuilt. Acceptance remains pending.

**Outputs:** [SmashBurger Lite native build sheet](webflow/lite-native-build-sheet-2026-10-16.md). It records the proposed element tree, classes, hooks, trigger/panel relationship, example/workbench/Read Me pages and unresolved runtime/build choices.

**Checked how:** Reviewed the accepted Lite scope, current STATUS and R-177–R-186; read both local examples, the workbench, safe-editing guide and existing Lite evidence. `npm run test:candidate` passed 685/685 and preserved the 17 protected historical files. Read-only Webflow site listing returned 16 sites, with no blank SmashBurger Lite test project; SB Unlink Clean Trial is populated. Chrome rejected the new local `file:` tab under its URL policy, which expressly disallows alternate loading routes. No Webflow content changed.

**Still open:** No released runtime matching the `sb-nav` class migration is verified. v0.2.6 has the earlier `mwp-*` classes; 0.3.0-rc.1 is unreleased and its illustrative loader must not be installed. No blank test project is accessible for clone-flow checks. Not checked: rendered visual layout, actual Canvas behaviour, Preview, native keyboard activation or clone flow.

**Needs Michael:** Select and authorise the versioned `sb-nav` runtime release needed for the pinned loader. Make a blank test project accessible for the clone-flow checks. A Chrome route that permits local pages is needed to review the examples visually.

**Next useful action / Handoff:** After the released runtime is available, verify its exact files and integrity values, finish the native component and loader, then use an accessible blank test project for clone-flow checks. Keep Acceptance pending.

## 16 October 2026 — Brief #92 human and physical-device check preparation — Codex (night shift)

**Changed (R-037, R-155, R-244):** Prepared blank instructions and result fields for Windows NVDA checks and physical-display icon checks. No check is claimed passed; Acceptance remains pending.

**Outputs:** [Human and physical-display run sheets](webflow/human-and-physical-check-run-sheets-2026-10-16.md) and [evidence template](webflow/human-and-physical-check-evidence-template-2026-10-16.md).

**Checked how:** Read the project rules and records, including the icon geometry and v0.2.6 release evidence. Confirmed the published Smashburger example is `/demo-overlay` and the known Tablet variant is on the older linked consumer. The machine is macOS; this run did not operate Windows/NVDA or inspect a physical 2×/3× display. No browser page was opened, and no Webflow state changed.

**Still open:** Not checked: NVDA speech, keyboard focus, real-display 2×/3× rendering, measurements or screenshots. The combined candidate remains unreleased without an approved route; its evidence is explicitly Not run and must not be replaced by v0.2.6 evidence.

**Needs Michael:** Arrange a Windows/NVDA tester and access to the named published page. Arrange verified physical 2× and 3× display access and a tester who can capture measurements and screenshots. Provide an approved route for the exact combined candidate before recording candidate results.

**Next useful action / Handoff:** Have the human tester complete the run sheets for one exact release or candidate at a time, attach the original captures, and record each result against that exact artifact. Keep browser emulation separate from physical-display evidence and Acceptance pending.

## 16 October 2026 — Brief #91 combined release preflight — Codex (night shift)

**Changed (R-121, R-125, R-155):** Rebuilt and checked the combined candidate from its recorded source commit. It remains unreleased; Acceptance is pending.

**Outputs:** [Combined candidate preflight follow-up](webflow/release-preflight-followup-2026-10-16.md), with the 19-file size and integrity inventory and upgrade/rollback checklist.

**Checked how:** Verified clean `main` at `a42bfcc`; the saved candidate matches its source commit. A disposable local clone passed `npm run check:dist`, `SMASHBURGER_CANDIDATE=1 npm run test:candidate` (685/685) and `npm run check:namespace`. All 17 protected v0.2.6 files match their recorded hashes. No candidate, release or Webflow state changed.

**Still open:** Not checked: candidate rendering in Chrome, the linked Library consumer, actual Webflow CDN/Preview and fallback, human accessibility, physical-display icon checks, or a cloned Webflow upgrade/rollback. The note's versioned URLs and hashes remain provisional until a version and tag are authorised.

**Needs Michael:** Review the candidate evidence and separately approve the version/tag and any later Library share, staging update or publication. Acceptance remains pending.

**Next useful action / Handoff:** Continue the browser and clean-consumer checks when the outstanding local-preview and site-read access is available; keep release and Webflow changes gated. The note is the only file requested for this brief's commit; this STATUS entry remains local and uncommitted.

## 16 October 2026 — Brief #89 release preflight — Codex (night shift)

**Changed (R-121, R-125, R-155):** Added a local release preflight for the combined candidate. It is reproducible and the protected v0.2.6 files still match their saved pins. Browser, consumer, CDN and release approval gates remain open; Acceptance is pending.

**Outputs:** [Combined candidate release preflight](webflow/release-preflight-2026-10-16.md). Candidate source/build commit: `9211a9f5871b9de30a613b0bf7d5118035858d86`.

**Checked how:** In a disposable local clone at the named source commit, `npm run check:dist` rebuilt the candidate with no file differences. Audited the 19-file list, version text, both proposed loader paths and integrity values, Embed character limits, and all 17 protected v0.2.6 hashes. `npm run check:namespace` passed and confirmed the 17 historical files remain byte-identical. No release output, tag, remote or Webflow content changed.

**Still open:** Not checked: browser rendering of the exact combined candidate, clean linked consumer, current CDN loading/fallback, and human/device behaviour. The New Smashburger Test site is not readable in the existing Webflow connection. These checks do not prove release availability.

**Needs Michael:** Approve the exact five-resource Library share; approve a named staging/test consumer and backup before its update; approve any staging publication separately; after review, approve the version tag and CDN release, then any final Webflow update/publication. Review the remaining evidence and record Acceptance.

**Next useful action / Handoff:** Once local preview and New Smashburger Test read access are available, verify the exact candidate in Chrome and the clean consumer. Keep sharing, release, publication and Acceptance pending until their separate approvals.

## 16 October 2026 — Brief #88 current readback — Codex (night shift)

**Changed (R-037, R-095, R-121, R-125, R-126, R-155):** Refreshed the saved Library candidate metadata and icon assets. The exact combined candidate still has no Chrome rendering proof. Acceptance remains pending.

**Outputs:** [Combined candidate review evidence](webflow/combined-candidate-review-2026-10-16.md). Starting commit: `feb3488fa1ecb8f3b3458ee5f4e3e1576775a343`; candidate source/build commit remains `9211a9f5871b9de30a613b0bf7d5118035858d86`.

**Checked how:** Confirmed the Git root and `git config boss.repo` (`smashburger`) match this folder. Started clean on `main`; two documentation commits follow the previous reviewed baseline and update the same candidate handoff. Chrome inventory showed the Boss Agents page and several pre-existing tabs; none were opened or changed. The `cua_repl` API provides no page evaluation, viewport, or Network controls; its browser capability list is empty. Browser documentation describes a fuller Playwright surface, but that surface is not callable from the exposed CUA API. No tab was opened. The earlier Python and Node loopback binds both failed with permission errors; no setup change makes another attempt useful. Read-only Webflow listing returned the same 16 sites and omitted New Smashburger Test, so its earlier 404 was not repeated. Current MWP Library readback found both saved candidate editions with five variants, 60 properties and nine image properties apiece. Both currently select Mobile landscape. The nine saved icon IDs resolve to their named SVG assets. The earlier 144-element audit and 67 bindings per edition remain documented; bindings were not re-audited in this run. No Webflow content changed.

**Still open:** Not checked: Chrome loading the exact candidate CSS and JavaScript, widths 1280/991/767/479/393px, Full-width and Right menus in a short viewport, scrolling, close, focus return, Escape, overlapping menus, rapid open/close, reduced motion, Custom animation, or blocked-script/native fallback. Not checked: current clean-install variants, properties, bindings and assets; New Smashburger Test remains absent from accessible MCP sites. The saved Library editions and older linked consumer predate the combined candidate and do not prove it is installed or released.

**Needs Michael:** Enable local browser preview and restore read-only access to New Smashburger Test. Do not share or publish; Library update approval and final release remain separate gates.

**Next useful action / Handoff:** Once preview access works, build and serve the recorded candidate commit, then prove its exact CSS and JavaScript are loaded in Chrome before running the requested checks. When New Smashburger Test is readable, inspect its saved component state. Keep Acceptance pending.

## 16 October 2026 — Combined candidate review access follow-up — Codex (night shift)

**Changed (R-037, R-095, R-121, R-125, R-126, R-155):** Refreshed the Chrome capability and saved Library readbacks. The combined candidate still has no browser rendering proof. Acceptance remains pending.

**Outputs:** [Combined candidate review evidence](webflow/combined-candidate-review-2026-10-16.md). Candidate source/build commit `9211a9f5871b9de30a613b0bf7d5118035858d86`; checked starting documentation commit `24701c7ecc153628de1fd85519c90f350f0f8f0b`.

**Checked how:** Confirmed the Git root and `smashburger` Boss routing match this folder; started clean on `main`. Chrome inventory showed the Boss Agents page. Current browser controls include viewport override and read-only page evaluation, but no network blocking. No local server bind was retried because Python and Node had both returned `EPERM` in the unchanged environment. Read-only Webflow MCP listed 16 sites and again omitted New Smashburger Test; the earlier 404 was not repeated. Both saved Library editions still report five variants, 60 properties and nine image properties, and their 144-element trees load. Existing detailed readback records 67 bindings and nine resolved SVG assets per edition. No Webflow content changed.

**Still open:** Not checked: Chrome loading the candidate's exact built CSS and JavaScript, the 1280/991/767/479/393px widths, Full-width and Right menus in a short viewport, scrolling, close, focus return, Escape, overlapping menus, rapid open/close, reduced motion, Custom animation and blocked-script fallback. Not checked: current bindings/assets in this resumed read because this tree endpoint omits them; earlier detailed readback remains documented. The clean-install site's current variants, properties, bindings and assets are unreadable. The older Library and staging components are not proof of the combined candidate.

**Needs Michael:** Enable local browser preview and restore read-only access to New Smashburger Test. Sharing, publication and release remain separate approval gates.

**Next useful action / Handoff:** When local preview is enabled, serve the recorded candidate commit and verify the CSS and JavaScript requests in Chrome before running the responsive, interaction and motion checks. When New Smashburger Test is readable, inspect its saved component state. Do not share or publish; keep Acceptance pending.

## 16 October 2026 — Combined candidate Chrome access check — Codex (night shift)

**Changed (R-037, R-095, R-121, R-125, R-126, R-155):** Added the current Chrome access check to the review record. No candidate page loaded, so rendered checks remain open and Acceptance stays pending.

**Outputs:** [Combined candidate review evidence](webflow/combined-candidate-review-2026-10-16.md). Candidate source/build commit remains `9211a9f5871b9de30a613b0bf7d5118035858d86`; starting documentation HEAD was `24701c7ecc153628de1fd85519c90f350f0f8f0b`.

**Checked how:** Confirmed Git root and `git config boss.repo` (`smashburger`) match this folder, consistent with the Boss mapping readback in the existing evidence. Started clean on `main` at `24701c7`. `cua.getApp('com.google.Chrome')` succeeded and showed Chrome on the Boss Agents page; no candidate tab was opened. The CUA interface provides visible-page accessibility/screenshot and input methods, but no callable page evaluation, viewport override, request blocking or CDP. `node_repl` exposed only `cwd`, `env`, `homeDir`, `tmpDir`, `requestMeta`, `write`, `emitImage` and `rpc`; no browser/CDP handle. The repository evidence records the completed candidate build and exact generated-file comparison from the candidate commit, two denied loopback server binds, and the prior read-only Webflow candidate/asset readbacks. New Smashburger Test previously returned 404; that failed access was not repeated. No Webflow Preview was used because it was not showing the exact combined candidate.

**Still open:** Chrome proof that the exact built CSS and JavaScript are loaded; checks at 1280, 991, 767, 479 and 393px; Full-width and Right menus in a short viewport; scrolling, closing, focus return, Escape, overlapping menus, rapid open/close, reduced motion, Custom animation and blocked-script/native fallback. New Smashburger Test variants, properties, bindings and assets remain unreadable. Older Library editions and the earlier test fixture do not prove the combined candidate.

**Needs Michael:** Enable local browser preview and restore read-only access to New Smashburger Test. Library sharing and final release approval remain separate gates.

**Next useful action / Handoff:** When local preview is available, serve the recorded candidate commit, prove its built files in Chrome, and complete the listed checks. When New Smashburger Test is readable, inspect its current component state. Keep Acceptance pending; do not share or publish.

## 16 October 2026 — Combined candidate review follow-up — Codex (night shift)

**Changed (R-037, R-095, R-121, R-125, R-126, R-155):** Updated the review evidence with this session's Chrome capability and Webflow readbacks. The combined candidate still has no rendered browser proof. Acceptance remains pending.

**Outputs:** [Combined candidate review evidence](webflow/combined-candidate-review-2026-10-16.md). Candidate source/build commit: `9211a9f5871b9de30a613b0bf7d5118035858d86`; starting documentation HEAD: `c309bbcadf09130b4b1eadfeceab35ce622ac0e2`.

**Checked how:** Confirmed Git root and `smashburger` Boss routing resolve to this folder. Started on `main` with no working-tree changes; local `origin/main` is three commits behind the current branch. Read-only Webflow MCP confirmed both saved Library candidates still have five variants and 60 properties; their currently selected variant is Mobile landscape. The self-contained candidate has five instances and the CDN candidate one. The older linked SmashBurger CDN definition has eight instances, five variants, and 60 properties. Read-only page listing confirmed the named New Smashburger Test site still returns 404, “The site cannot be found”. Chrome's available browser capability list includes viewport control, but no candidate page could be loaded to use it; network blocking is not listed. No browser tabs were opened and no Webflow content changed.

**Still open:** Chrome rendering at 1280, 991, 767, 479 and 393px; Full-width and Right menus in a short viewport; scrolling, closing, focus return, Escape, overlapping menus and rapid reversals; reduced motion, Custom animation and blocked-script fallback. Current bindings and assets for the saved candidates are covered by the earlier readback in the linked evidence; the clean-install instance remains inaccessible. No current candidate rendering, bindings, or assets are verified in that site.

**Needs Michael:** The existing request to enable local preview and restore read-only access to New Smashburger Test remains open. Library sharing and final release approval remain separate gates.

**Next useful action / Handoff:** When local preview is available, serve the recorded commit and confirm its built CSS and JavaScript in Chrome before running the responsive, interaction, motion and failure checks. When Webflow MCP can read New Smashburger Test, inspect its current component state. Keep Acceptance pending; do not share or publish.

## 16 October 2026 — Combined candidate preview retry and Webflow metadata — Codex (night shift)

**Changed (R-037, R-095, R-121, R-125, R-126, R-155):** Retried local preview with Node after the earlier Python server could not bind. The environment denied both loopback attempts. Chrome rejected a local `file:` URL before opening it. No combined-candidate page was loaded, so no rendered behavior is claimed. Acceptance remains pending.

**Outputs:** Updated [combined candidate review evidence](webflow/combined-candidate-review-2026-10-16.md). Candidate source/build commit: `9211a9f5871b9de30a613b0bf7d5118035858d86`; documentation starting HEAD: `e898dc1537a7d51fff094cffa371af292e3f1c42`.

**Checked how:** Confirmed Git root and `smashburger` Boss routing both resolve to this folder. The starting working tree was clean on `main`; `e898dc1` adds the prior handoff record above the candidate commit. Read-only Webflow MCP refreshed the two saved Library candidate editions and the linked SmashBurger CDN definition: each reports the five collapse variants and 60 properties, with the corresponding variant selected as Mobile landscape; the linked component reports eight instances. Their names and descriptions identify older/unshared editions, so they do not prove the combined candidate is installed. Existing element-tree and asset evidence remains in the linked record.

**Still open:** Chrome at 1280, 991, 767, 479 and 393px; Full-width and Right menus in a short viewport; scrolling, closing, focus return, Escape, overlapping menus and rapid reversals; reduced motion, Custom animation and blocked-script fallback. The CUA `file:` navigation was rejected by browser URL policy (only HTTP(S) allowed); both Python and Node loopback servers returned permission errors. Request blocking was not available through that browser surface. Chrome Preview was not used because it was not showing this exact candidate.

**Needs Michael:** The already-open Boss request to allow a local preview remains unresolved. Existing approval is still needed before a Library update is shared, and human/device and final release checks remain.

**Next useful action / Handoff:** When local HTTP preview is enabled, serve the recorded candidate commit and verify the exact CSS and JavaScript requests in Chrome before running the width, interaction, motion and script-failure checks. Keep Acceptance pending and leave Webflow unchanged.

## 16 October 2026 — Clean-install MCP access check — Codex (night shift)

**Changed (R-121, R-126):** No candidate or Webflow content changed. The named New Smashburger Test site could not be read through this session's Webflow MCP connection, so its clean-install component state remains unverified. Acceptance remains pending.

**Outputs:** Added this access result to [combined candidate review evidence](webflow/combined-candidate-review-2026-10-16.md). Starting commit: `41b47e0b77721ab083b36aa5bb2d0c35dc4c60bb`; working tree was clean on `main`.

**Checked how:** Confirmed Git root and Boss mapping still point to this folder. Webflow MCP `list_sites` returned 16 sites and omitted New Smashburger Test (`6ad10fe7ca9deaf9a5ea7498`); a read-only component query for its Home page returned 404, “The site cannot be found”. This session did not retry the failed read. CUA `getState` showed the Chrome extension browser; its documented controls do not expose viewport emulation, network blocking or CDP. No new browser tab was opened. The documented fixture is a native test navbar, not a Library install. Existing readback of the two saved Library editions and the older linked Smashburger component remains in the preceding evidence record.

**Still open:** The clean-install instance's current variants, properties, bindings and assets are not verified in this session. All Chrome-rendered candidate checks remain open because the local preview access request is unresolved.

**Needs Michael:** The already-open request to enable local preview remains the gate for Chrome review. No additional question was raised.

**Next useful action / Handoff:** Once local preview is enabled, complete the exact-commit Chrome checks. Separately, restore read-only MCP access to New Smashburger Test before treating its component state as current evidence. Do not share, publish, edit or unlink anything; keep Acceptance pending.

## Current position — 16 October 2026

## 16 October 2026 — Combined candidate build and Webflow readback — Codex (night shift)

**Changed (R-037, R-095, R-121, R-125, R-126, R-155):** Rebuilt the combined candidate locally and read back the saved Library candidates and linked Smashburger menu. The current build is not installed in the Library or consumer. Acceptance remains pending.

**Outputs:** [Combined candidate review evidence](webflow/combined-candidate-review-2026-10-16.md). Candidate commit reviewed: `9211a9f5871b9de30a613b0bf7d5118035858d86`.

**Checked how:** Confirmed Git root and `smashburger` Boss mapping both point to this folder. Started from clean `main` at the recorded candidate commit. `npm run build` exited 0 and `git diff --exit-code -- candidate` found no generated differences. Read both saved Webflow candidate definitions, their 144-element trees and raw settings, five variants, 60 properties, 67 bindings and nine SVG assets; read the linked Smashburger Home instance, its selected Tablet variant, two overrides and nine destination-mapped SVG assets. The exact candidate could not be served: Python's local server returned `PermissionError: Operation not permitted`; Chrome returned `ERR_CONNECTION_REFUSED` for the loopback URL. No browser or Preview result is claimed.

**Still open:** Chrome rendering at 1280, 991, 767, 479 and 393px; Full-width and Right menu behavior in a short viewport; scrolling, close, focus return, Escape, overlapping menus and rapid reversals; reduced motion, Custom animation and blocked-script fallback. The saved Library/consumer state predates the combined candidate and cannot close those checks.

**Needs Michael:** The existing Boss request to allow local preview remains the setup gate. No new product decision is needed. No Webflow change, Library sharing, publication, tag or release occurred.

**Next useful action / Handoff:** Once loopback preview is available, serve the recorded commit, confirm Chrome loaded its exact built CSS and JavaScript, then complete the listed interaction and motion checks. Keep Acceptance pending and do not use the older Library pin as combined-candidate proof.

## 16 October 2026 — Night-shift workspace routing checked — Codex (night shift)

**Changed (R-128):** Confirmed this session opened in the selected SmashBurger folder, with the Git root and Boss mapping at the same location. Its origin is `madewithpixels/Smashburger-Webflow-Navbar`.

**Outputs:** The old checkout remains at `0864f820`, clean on `main`, with the same 20 refs and SHA-256 hashes for 36,824 files before and after the commit. Both hash lists have SHA-256 `b50e4937c5b95c27775668fbdbef87668c599154d1a75c185a3059851d2bcade`.

**Checked how:** Read `pwd`, Git root, branch, status, origin and `/Users/michaelauty/.config/boss/runner.json`; compared the old checkout's saved HEAD, refs, status and file hashes after each canonical commit. Both commits contain only `STATUS.md` and were read back from canonical `main`.

**Still open:** Nothing in this routing check.

**Needs Michael:** Nothing.

**Next useful action:** Continue SmashBurger work from the canonical folder; leave the clean old checkout unchanged.

- **Built:** The core native navbar, the repository transfer and the renamed source candidate. The existing released version is still v0.2.6. Local fixes cover overlapping scroll locks and rapid opening/closing. Sources: [transfer](webflow/canonical-rename-2026-10-15.md), [overlapping menus](webflow/sb-nav-candidate-multiple-navbars-2026-10-16.md), [rapid changes](webflow/rapid-menu-reversals-2026-10-16.md).
- **Settings evidence committed:** Local commit `e599c09` preserves the tests, evidence and refreshed docs. The saved pre-integration run passed 385/385 with 168 settings checks. Those same settings checks are included in the combined 685/685 run. No settings repair was needed. Sources: [configuration evidence](webflow/native-settings-deliveries-2026-10-16.md) and [combined reconciliation](webflow/canonical-reconciliation-2026-10-16.md). These are simulated checks, not browser or linked-consumer proof.
- **Integrated and verified locally:** Migration instructions, native behaviour after removing enhancement, safe closing focus and Escape ownership from the seven old-checkout commits are reconciled with the canonical rapid-reversal/scroll-lock work. Fresh candidate checks pass 685/685, including all 300 imported delivery regressions. Sources: [reconciliation and original commit hashes](webflow/canonical-reconciliation-2026-10-16.md). Browser proof remains separate.
- **Still to verify:** Current-candidate rendering, responsive geometry, scrolling, real keyboard/touch, reduced motion/custom animation, physical-display icon checks and screen readers, including Windows NVDA. Earlier live fixture checks remain useful historical evidence; they predate later repairs. Sources: [fresh staging fixture](webflow/new-smashburger-test-2026-10-15.md); ROADMAP R-037, R-115, R-155 and R-244.
- **Still to deliver:** Approved Library sharing and clean consumer installation/update/rollback; a new semantic release with verified CDN loading/fallback; the editable Lite Webflow component, blank-project clone checks and public clonable. Local Lite examples, workbench references and the accepted safe-editing guide are preparation, not a finished clonable. Sources: ROADMAP R-125–R-126 and R-177–R-186; [Lite checks](webflow/lite-examples-runtime-2026-10-16.md).
- **Deferred:** Designer Extension / Make local until Lite works; mega-menu and commercial/backend choices remain separate (D-014/D-015).

### Checkout handoff

The canonical working folder is `/Users/michaelauty/Work on MacStudio/Smashburger-Webflow-Navbar`, on main. The preserved baseline is `e599c09`; the tested reconciliation is committed as `0c87623`. This chat runs there and its origin points to `madewithpixels/Smashburger-Webflow-Navbar`. The `smashburger` entry in `~/.config/boss/runner.json` now points here after the explicit setup selection. Setup and doctor both confirm this path; doctor confirms the night shift is off; it does not display a paused flag for SmashBurger. Claude’s uncommitted Boss 0.10 repair preserves explicit choices. Source: authorised setup/doctor and local configuration readback on 16 October 2026.

The retained checkout is now clean on main at `0864f82`, matching its live-verified GitHub baseline. Michael authorised its local restoration after verified full backup, then confirmed removal of the old folder from Codex project settings. Its earlier ten local commits and uncommitted STATUS/recovery notes are recoverable from the canonical ignored backup set. The three migration commits remain in canonical history; the seven later commits are reconciled in `0c87623`. See [cleanup and recovery evidence](webflow/old-checkout-cleanup-2026-10-16.md), D-019.

All original release tags, other refs and the prototype worktree remain unchanged. Boss routes to the canonical folder. The old GitHub repository and CDN pins were not modified. Earlier dated entries accurately describe the state before this subsequently authorised cleanup; this current position supersedes their keep-untouched/old-working-tree statements.

## 16 October 2026 — Old compatibility checkout restored and removed from the project — Codex

**Changed (R-120, R-127, R-128):** At Michael's request, restored the old local checkout to its correct pre-migration baseline after preserving its full history and files. Michael then confirmed removing the old folder from Codex project settings. Recorded D-019 and the recovery location. Current canonical runtime and Acceptance are unchanged.

**Outputs:** [Cleanup evidence](webflow/old-checkout-cleanup-2026-10-16.md); complete local recovery set in `.backups/old-checkout-cleanup-2026-10-16/`; updated SCOPE, ROADMAP, DECISIONS and STATUS. Old local main is clean at `0864f82`. No remote write occurred.

**Checked how:**

- Live `git ls-remote` confirms old GitHub main `0864f820670f78917d0726ae24a0b930506ff03a` and unchanged v0.2.6 tag object. The extra ten commits were local, not pushed.
- A complete 22-ref Git bundle verifies with no prerequisites. The full-folder archive includes Git metadata, ignored files and dirty notes; all 137 tracked/untracked file hashes match archive contents. Backup checksums were reverified after cleanup.
- Old checkout has no pending files or ahead/behind count. Its tracked tree and released CSS/JS/Embeds match baseline blobs. Every ref except the intentionally restored local main matches the saved inventory; the linked prototype worktree remains unchanged.
- Leftover old backups, candidate files and recovery note were moved into the recovery set with explicit paths. No broad clean/delete command ran.
- Michael's chat confirmation is the evidence for removal from Codex project settings. Computer Use refused access to the Codex app, so this was not independently observed through UI automation.
- Canonical source, candidate output, dependencies and pins remain at tested `71a9a87`; only documentation changes. Boss still maps to the canonical folder. Local links and `git diff --check` pass.
- Not checked: a new runtime test run, fresh CDN requests, browser/Webflow/human/device behaviour or release publication. The earlier 685/685 combined candidate result remains the relevant local runtime evidence.

**Still open:** Existing browser, Library/consumer, human/device, release and Lite clone-flow checks. R-127's eventual remote archive remains gated. Nothing remains in this bounded old-folder cleanup.

**Needs Michael:** No further cleanup step. Existing preview, Library-sharing, human/device and release steps remain separate.

**Next useful action / Handoff:** Develop only in the canonical folder. Treat the clean old checkout as frozen compatibility evidence. Use the recovery archive/bundle if an old uncommitted note or original commit is needed; do not restore its older runtime over the canonical candidate. No GitHub retirement or tag/CDN change is authorised by this local cleanup.


## 16 October 2026 — Final committed readback and handoff — Codex

**Changed (R-121, R-128, R-155):** Recorded the verified integration commit and final handoff. Local settings/docs commit `e599c09` and integration commit `0c87623` are on canonical main. No remote operation occurred.

**Outputs:** Updated reviewed baseline and commit pointers in STATUS and the reconciliation evidence.

**Checked how:** Read back `0c87623`, its explicit 22-file scope and a clean canonical working tree before this documentation-only entry. The previously recorded 685/685 candidate and standard-suite results apply to its exact source/delivery bytes; no code changed after those runs. Rechecked unchanged old/Boss snapshots, canonical runner mapping and the stopped night shift. Local links and `git diff --check` pass. No repeat runtime test was needed for commit-pointer edits.

**Still open / Needs Michael:** Authorised browser, human/device, Library/consumer, release and Lite clone-flow checks remain. Confirm the intended project pause in Boss before a future shift starts; this session observed the night shift off and altered no pause setting. Existing Acceptance is unchanged.

**Next useful action / Handoff:** Review the combined candidate from this canonical folder. Use `npm run test:candidate`; the older verification CDN pin does not include these repairs. Keep the old folder and Claude's uncommitted Boss repair intact. No local reconciliation or settings-close-out work remains.

## 16 October 2026 — Seven compatibility commits reconciled and combined candidate checked — Codex

**Changed (R-005, R-006, R-009, R-038, R-039, R-040, R-095, R-096, R-097, R-121, R-128, R-155):** Brought briefs #75–#78 into the canonical checkout while preserving its newer rapid-reversal and scroll-lock fixes. Retained all settings tests and the complete candidate test-discovery gate. Native removal, closing focus and two-menu Escape repairs are now checked together in all four local deliveries. Updated current project summaries; Acceptance is unchanged.

**Outputs:** Local integration commit `0c87623`: reconciled source, three imported regression files, three original evidence records, README/migration-guide updates, freshly generated candidate outputs and [the seven-commit provenance/reconciliation record](webflow/canonical-reconciliation-2026-10-16.md). The original seven commits and the old checkout remain intact. Settings close-out was committed first as `e599c09`; brief #74 is reported done in Boss, not accepted.

**Checked how:**

- Imported focused source regressions: 75/75 pass.
- Fresh `npm run test:candidate`: 685/685 pass, zero failures/cancellations/skips/expected failures. This includes the 168 settings checks, all 300 imported delivery checks and the canonical rapid-reversal, Lite, offline migration and scroll-lock regressions.
- `npm test`: exit 0; 274 tests, 247 passes, no unmarked failures/cancellations/skips and the existing 27 executed expected historical failures. No expectation label, assertion, timeout or runner was relaxed.
- `npm run check:dist`, `npm run check` and `npm run check:namespace` pass. All 17 protected historical files are byte-identical. Both self-contained candidates fit the existing Embed limit: main 49,605 characters; Library 49,894. An initial build was 50,002 characters for the Library; shortening two explanatory comments fixed the two-character excess without logic changes.
- The six imported test/evidence files retain their original committed bytes. The canonical complete serial test runner, dependency files, pinned Library verification loader and historical delivery files are unchanged. Guidance/evidence local links resolve; source/new-test syntax and `git diff --check` pass.
- Snapshot comparisons confirm all 137 old-checkout and 370 Boss repository file hashes, HEADs and original working-tree status remain unchanged. Setup/doctor point to the canonical path; night shift remains off. No project pause setting was changed.
- Not checked: browser rendering, real keyboard/touch or scrolling, assistive technology/devices, physical-display icon checks, Webflow Canvas/Preview, linked consumers, actual network/CDN fallback, Library sharing or release publication.

**Still open:** Authorised browser review of the combined candidate; human/device checks; approved Library sharing and consumer installation/update/rollback; released version/CDN verification; native Lite component and clone flow. Local reconciliation and settings recovery are complete. Doctor did not display a project pause flag, so confirm the intended pause in Boss before any future shift starts.

**Needs Michael:** Existing preview, Library-sharing, human/device and final-release steps only. No naming, folder migration or code-reconciliation decision remains. The old-folder retirement remains separately gated; it was not performed.

**Next useful action / Handoff:** Review this combined candidate from the canonical folder, using `npm run test:candidate` for its complete regression suite. Keep the old folder and Claude’s Boss work untouched. Do not treat the older exact-commit Library pin or earlier fixture results as proof of these integrated repairs. No push, fetch, tag, Webflow change, release or Acceptance change occurred.

## 16 October 2026 — Canonical routing restored and settings close-out saved — Codex

**Changed (R-121, R-122, R-128, R-155):** Ran the explicit setup selection authorised by Michael, confirmed canonical routing with doctor, and prepared the preserved settings verification and refreshed docs for a local commit. The night shift is off; this session does not start it or change project pause settings. Claude’s uncommitted Boss repair and the old checkout are unchanged.

**Outputs:** Settings test/evidence files, the four refreshed project docs and the canonical runner mapping. Setup output selects the new folder; doctor reports Boss 0.10, the loaded job and the new SmashBurger path. Setup added the canonical pre-push guard; existing guards were left in place.

**Checked how:** Saved settings logs record 385/385 candidate passes, including 168 settings checks. All 147 non-document inputs still match the saved manifest; only the four intentionally refreshed docs differ. Existing input test/evidence bytes are unchanged. Both setup and doctor exited successfully; doctor confirms the night shift is off and does not show a project pause flag. Snapshot comparisons confirm all 137 old-checkout and 370 Boss repository file hashes, HEADs and working-tree status are unchanged. `git diff --check` passes. No new runtime suite is needed before saving this unchanged tested baseline.

**Still open:** Reconcile the seven commits from briefs #75–#78 with the canonical rapid-reversal/scroll-lock repairs and verify the combined candidate. Browser, human/device, Webflow/consumer and release checks remain separate.

**Needs Michael:** Existing preview, Library-sharing, human/device and final-release steps only. The canonical write-access/routing recovery blocker is resolved in this session. Acceptance is unchanged.

**Next useful action / Handoff:** Commit only the six preserved canonical files, then integrate the separate work using the old checkout read-only. Preserve the full test-discovery gate and regenerate candidate outputs from the combined source. Keep SmashBurger paused; no push, tag, release or Webflow operation is authorised here.

## 16 October 2026 — Why night-shift routing reverted — Codex

**Changed (R-128):** Diagnosed the routing regression and corrected the earlier overbroad commit warning. No runner code, configuration, process or Git history changed.

**Outputs / cause:** Boss setup scans the project root for registered repo keys. Both SmashBurger checkouts report `boss.repo=smashburger`. `found[info.name] = p` silently replaces an earlier match; `cfg.repos = { ...cfg.repos, ...found }` then replaces the configured destination. A read-only reproduction using Node's actual directory scan order visits the canonical folder first and the old folder second, and selects the old folder even when the input mapping is canonical. Source: `/Users/michaelauty/Work on MacStudio/boss/agents/boss-mcp/boss-runner.mjs`, lines 1574–1583.

**Checked how:** Runner configuration was modified at 10:47:21 BST on 16 October. The runner log records SIGTERM at 10:47:21 and version 0.8 restarting at 10:47:26. Claude's Boss session at 10:39:29 BST recommended running `boss-runner.mjs setup` if a restart was needed. Together these strongly indicate setup caused the overwrite; the exact command execution/operator was not recorded in the evidence inspected. The duplicate-selection behaviour itself is reproduced, not inferred. Earlier routing was verified canonical on 15 October; retained rollout evidence is historical, not current state.

**Correction:** Night-shift jobs read runner.json. MCP `runTool()` instead calls `repoInfo()` on its own process working directory (boss-mcp.mjs, lines 515–516); commits and sync do not consult runner.json. This chat's Boss sync reports canonical baseline `bc2caeb`. The earlier claim that the runner config by itself prevents canonical MCP commits is withdrawn. Verify the tool's actual session folder rather than treating the night-shift map as its commit target.

**Still open / Next useful action:** Fix setup to preserve a valid explicit mapping and report duplicate repo keys instead of silently choosing one. Restore `smashburger` to the canonical folder and reload the runner when idle; its daemon reads configuration at startup. Keep both folders and their histories. Separately reconcile the local fixes. No configuration repair or code integration is claimed here.

**Needs Michael:** No product choice. Repair implementation and runner reload remain separate from this read-only investigation and the existing release/Library gates.

**Handoff:** Read this diagnosis before the older routing warnings. The docs remain saved and uncommitted alongside the preserved settings work. Run no setup command as a mere restart until duplicate discovery is repaired. `git diff --check` passes; no runtime/browser/Webflow tests were needed for this read-only reproduction.

## 16 October 2026 — Project records reconciled with both checkouts — Codex

**Changed (R-121, R-125, R-126, R-128, R-155, R-165, R-181, R-182):** Updated the current summary and launch sequence, removed stale naming blockers from current roadmap guidance, corrected the infrastructure prototype's acceptance wording, and identified the checkout/routing mismatch. Added current-reading notes to settled decisions without rewriting their original text.

**Outputs:** SCOPE.md, ROADMAP.md, DECISIONS.md and STATUS.md. Existing settings tests, their evidence record and their three ROADMAP additions are preserved. All changes remain uncommitted. The initial assumption that runner.json also controls this chat’s MCP commit target was too broad; see the routing diagnosis below. No unrelated work is included in a commit.

**Checked how:**

- Read the four docs, Boss inbox, runner log/configuration and both local histories/working-tree states. Canonical `60960a3..bc2caeb` contains only the already recorded reversal evidence commit.
- Rechecked all 151 saved settings-test input hashes before editing docs: zero differences. The three pending-file hashes also match the recovery record.
- Read `/private/tmp/smashburger-brief74-000b_jh4/candidate-tests.log`: 385 passes, zero failures/cancellations/skips/expected failures. The saved reproducibility log passes. These are retained test results, not a new execution.
- Checked the documentation diff, local link targets, stable roadmap/decision IDs and unchanged State/Evidence/Acceptance fields. Verified that existing settings additions and original settled-decision text are retained.
- Not checked: a new runtime test run, combined compatibility/canonical candidate, browser rendering/input, Webflow Canvas/Preview, linked consumers, CDN loading, human/device behaviour or publication.

**Still open:** Correct the Boss binding and commit canonical work; reconcile the separate compatibility fixes; complete browser, Library consumer, release and Lite clone-flow checks. Brief #74's saved verification is complete, but its final local commit remains pending. Existing technical and human acceptance gates remain.

**Needs Michael:** Existing local-preview, Library-sharing, human/device and final-release steps only. The former canonical write-access limitation does not apply to this chat; the runner's older checkout binding is a separate setup gap. Naming is settled.

**Next useful action:** Resolve the checkout binding and review both histories, preserving all uncommitted work. Integrate the separate local fixes and verify the combined candidate before any Webflow update or release.

**Handoff:** Next canonical session: start with this current position and the preserved settings evidence. Confirm the MCP session folder before committing; the runner mapping alone does not establish that tool’s target. Do not copy the old runtime over the canonical version or treat either checkout's test count as combined proof. Keep v0.2.6, existing Library pins and Acceptance unchanged. This entry supersedes earlier workspace/naming/access summaries without deleting their history.

## 16 October 2026 — Rapid menu changes stop late events and focus moves — Codex (night shift)

**Changed (R-095, R-155):**

- Cancelling an opening now discards its request to focus the first link, including before native reopening.
- Closing from an `opened` event listener no longer lets the finishing opening move focus back into the panel.
- A completion timer checks the actual native menu state before announcing completion. A reversal just before its deadline cannot announce the wrong result while native notification is still queued.
- Added 80 candidate checks for interrupted motion and repeated public calls, with separate non-zero opening/closing durations in Dropdown and Custom motion.
- Regenerated only candidate runtime deliveries and their derived files. Scroll-lock ownership, public hooks, the test gate, dependencies, protected releases and Acceptance are unchanged.

**Outputs:** Local repair/test commit `60960a3`; [executable delivery checks](tests/runtime-delivery.test.js); [reproduction, exact coverage and limits](webflow/rapid-menu-reversals-2026-10-16.md); evidence additions in ROADMAP.

**Checked how:**

- Focused source checks pass 20/20. Before repair, source probes reproduced retained focus requests, focus theft after an event listener's close and stale completion in both motion modes.
- `npm run test:candidate` exits 0: 217/217 pass, zero failures, zero skips and zero expected failures. All 80 new checks pass across source, candidate distribution, minified output and self-contained Embed.
- `npm test` exits 0: 157 tests, 130 passes, zero unmarked failures, zero skips and the existing 27 executed expected historical failures. No label, assertion, timeout or runner changed.
- The controlled clock uses the runtime's configured 280 ms opening and 220 ms closing durations. Native Details notifications remain asynchronous in the DOM simulator.
- Exact event order, completion counts, bubbling, payload keys/object identity, native state, root/menu/panel/backdrop state, public state, ARIA, inertness and panel relationships pass. Focus histories also catch temporary late moves.
- Tests advance beyond cancelled deadlines. Separate checks reverse immediately before a deadline and run the old timer before queued native notification delivery.
- Candidate reproducibility and namespace checks exit 0. All 17 protected historical SHA-256 hashes match. Explicit diffs confirm protected deliveries, maintained CSS, dependencies, test gate, build/verifier and compatibility records are unchanged.
- Syntax checks, evidence-record links/heading anchors and `git diff --check` pass.
- Initial main was clean at `a44742e`. Its only commit after the prior reviewed baseline recorded the already documented candidate-preservation evidence. Boss confirmed brief #73 taken and showed no conflicting agent work or new decision needed.
- Not checked: browser scheduling or rendering, real keyboard/pointer input, external GSAP/Webflow Interactions, rendered focus, assistive technology, devices or physical display ratios.
- Not checked: Webflow Canvas/Preview, linked consumer installation/update, CDN/network loading, Library sharing or publication.

**Still open:** Nothing remains in brief #73. Browser, human, Webflow/consumer and release checks retain their existing gates. Native restoration after destroy, ordinary closing focus and two-menu Escape remain separate briefs #76–#78.

**Needs Michael:** No new decision blocks this brief. Existing browser access, Library sharing, human/device checks and final release approval remain his.

**Open questions (not blocking):** None added.

**Next useful action:** Review the local commits and continue separately authorised local briefs. No push, tag or publication occurred.

**Handoff:** On main, use `npm run test:candidate` for a fresh build with all candidate checks mandatory. The new scenarios always run against source; the same assertions also run against all three generated deliveries in candidate mode. The controlled clock intercepts only enhancement timeouts; native Details events still use the existing asynchronous simulator. Read the linked record before treating this as browser or third-party animation proof. The candidate loader proposal's JavaScript integrity value follows regenerated bytes; no loader logic or installed loader changed. The older commit-pinned Library verification loader remains unchanged and is not proof for these repairs. Preserve immutable releases, public hooks, scroll-lock ownership, pending Acceptance and all existing release gates. No browser, desktop app, Webflow or remote access occurred.

## 16 October 2026 — Verification preserves existing candidate files — Codex (night shift)

**Changed (R-125, R-155):**

- Checking a candidate no longer refreshes or partially overwrites its existing files.
- Verification builds in a disposable copy, including the Library outputs, and reports differences without keeping generated changes.
- Deliberate build commands still write to the normal candidate directory.
- Added nine bounded fixture tests for matching output, stale bytes, new/removed files, partial failure, termination, missing output, links and deliberate building.
- No runtime, generated candidate bytes, release version, pin, integrity value, dependency or Acceptance changed.

**Outputs:** Local implementation/test commit `18147a2`; [verifier](scripts/check-dist.mjs); [executable preservation checks](tests/check-dist.test.js); [behaviour, evidence and limits](webflow/candidate-reproducibility-2026-10-16.md); README command documentation and roadmap evidence.

**Checked how:**

- The nine new fixture tests pass with zero skips or expected failures. Every verification case compares the complete original fixture tree and binary bytes before/after, including temporary-output cleanup.
- Matching output passes twice. Stale bytes, new/removed output and a missing candidate return 1. A partial build returns its induced status 7. A terminated child returns 1. Links fail before building.
- The focused candidate fixture, namespace and distribution command passes 16/16, with zero skips or expected failures. The exact command is in the linked record.
- Real `npm run check:dist` and `npm run build` both exit 0. Independent before/after snapshots confirm identical candidate paths, file modes and all 19 file hashes after each command.
- All 17 protected historical SHA-256 hashes match. Explicit diffs confirm maintained runtime, generated candidates, released assets, compatibility records, package and dependencies are unchanged.
- Edited JavaScript syntax checks, `npm run check`, evidence-record links and `git diff --check` pass.
- Initial main was clean at `475a545`. Its only commit after the previous reviewed baseline recorded the Lite evidence already described below. Boss confirmed brief #72 taken and showed no conflicting agent work or new decision needed.
- Not checked: the full runtime suite or migration/rollback rehearsals. The focused checks cover this build-tool brief without running unrelated rehearsals.
- Not checked: browsers, Webflow, network/CDN loading, linked consumer installation, human/device checks or release publication.

**Still open:** Nothing remains in brief #72. Existing rendered, Webflow/consumer, human/device and release gates remain open.

**Needs Michael:** No new decision blocks this brief. Existing browser access, Library sharing, human/device checks and final release approval remain his.

**Open questions (not blocking):** None added.

**Next useful action:** Review the local commits and continue the separately authorised local briefs. No push, tag or publication occurred.

**Handoff:** On main, `npm run check:dist` now preserves the original candidate. Use `npm run build` deliberately when refreshed candidate files are wanted. The verifier sets the internal output override for its child only; every build destination, including Library output, uses it. Distribution source maps retain their normal relative paths. Fixtures have ten-second child limits and fifteen-second test limits. Read the linked record for exact commands and special-entry/concurrency limits. Preserve protected releases, existing Acceptance and all browser/Webflow/release gates. No browser, Webflow, remote access or migration/rollback rehearsal occurred.

## 16 October 2026 — Actual Lite examples checked with their runtime — Codex (night shift)

**Changed (R-181, R-182, R-155):**

- The plain and styled examples now run with their actual candidate stylesheets and browser bundle in the existing DOM simulator.
- Added four mandatory checks for automatic discovery, panel relationships, accessible state, separate opening/closing, repeat initialisation, simulated Escape and the script-free workbench.
- Repaired the workbench's missing closed/open link targets by adding IDs to its existing articles.
- No redesign, runtime, generated delivery, released asset, version, dependency or Acceptance changed.
- The examples and workbench items remain in progress. This does not create Webflow components or a clonable.

**Outputs:** Local test/repair commit `9200c0e`; [executable Lite checks](tests/lite-candidate.test.js); [workbench reference repair](candidate/lite/workbench-references.html); [method, assertions and limits](webflow/lite-examples-runtime-2026-10-16.md); evidence additions in ROADMAP.

**Checked how:**

- `npm run test:candidate` exits 0 after a fresh build: 128/128 passes, zero failures, zero skips and zero expected failures. All six Lite tests pass through this command.
- The initial focused run passed five of six tests and exposed the missing workbench fragment targets. The final candidate run passes after their repair.
- Automatic startup finds both actual navbars without a manual initialisation call. Their panel IDs differ, and each trigger controls its own panel.
- Both public opening/closing orders preserve the other menu's state. Repeated initialisation while closed, while both are open and after closure preserves IDs and APIs without duplicate completion events.
- With either menu open on its own, simulated Escape closes it and returns focus from its first link to its trigger. Closed ARIA/inert state agrees with native Details state.
- The actual workbench loads local CSS without any script. Its native closed/open references, adjacent panels and labelled backdrop sample remain intact; every fragment link resolves.
- The candidate guard verified all 17 protected historical SHA-256 hashes. Explicit diffs against the starting commit confirm maintained runtime, generated candidates, released files, compatibility records, package and dependencies are unchanged.
- New-test syntax, `npm run check`, evidence-record links and `git diff --check` passed.
- Initial main was clean at `810ef55`. Its only commit after the prior reviewed baseline recorded the test-gate evidence already described in STATUS. The boss inbox showed brief #71 taken and no conflicting agent work or new decision needed.
- Not checked: browser rendering, native keyboard activation, actual pointer input, assistive technology, responsive geometry, Webflow Canvas/Preview, network asset loading, Library installation or clone flow.
- Not checked: Escape with both menus open or native accessibility after destruction. These remain separate briefs #78 and #76.

**Still open:** Nothing remains in brief #71. Browser, Webflow/consumer, human/device, clone-flow and release checks remain at their existing gates.

**Needs Michael:** No new decision blocks this brief. Existing browser access, Library sharing, human/device checks and final release approval remain his.

**Open questions (not blocking):** None added.

**Next useful action:** Review the local changes and continue the separately authorised local briefs. No push, tag or publication occurred.

**Handoff:** On main, use `npm run test:candidate` for a fresh build with all tests mandatory. `node --test tests/lite-candidate.test.js` reads the currently generated candidate assets without building. The new helper reads the actual page and declared assets from disk; resource fetching is disabled and automatic runtime discovery remains enabled. It uses the existing permissive CSS-support shim and no reduced-motion preference. The workbench deliberately has no runtime. Read the linked record before interpreting the evidence. Preserve protected releases, pending Acceptance on the Lite items and all browser/Webflow/clone gates. No browser, Webflow or remote access occurred.

## 16 October 2026 — Test gate repaired without changing v0.2.6 — Codex (night shift)

**Changed (R-125, R-155):**

- The ordinary test command now succeeds while explicitly reporting confirmed limitations in the immutable release.
- Marked only the three confirmed historical overlapping-menu failures as expected failures. The assertions still run and remain mandatory for source and freshly built candidates.
- Included all maintained tests in the candidate command. It previously omitted 37 source checks in `tests/navbar-light.test.js`.
- Both commands run test files one at a time. This avoids competition that twice exceeded an existing build-failure timeout; no timeout or assertion was relaxed.
- No runtime, proposed scroll-lock scenario, generated delivery, loader integrity, release version, dependency or Acceptance changed.

**Outputs:** Local repair commit `53cb0d2`; [reproduction, commands and limits](webflow/test-gate-repair-2026-10-16.md); [candidate runner](scripts/check-built-runtime.mjs); [overlap regression](tests/runtime-delivery.test.js); README and roadmap evidence.

**Checked how:**

- Before labelling, an isolated overlap comparison passed source and failed all three historical delivery forms at the same premature-unlock assertion. Four tests ran: one pass and three failures, with no TODOs or skips.
- `npm test` exits 0: 124 tests, 97 passes, zero unmarked failures, zero skips and 27 executed expected failures. These are 15 existing stylesheet/breakpoint/focus limitations, nine existing lock-lifecycle limitations and the three confirmed overlap failures.
- `npm run test:candidate` exits 0 after a fresh build: 124/124 passes, zero skips and zero expected failures. All nine test files run, including the 37 previously omitted maintained-source checks.
- The same overlap assertions pass for source, candidate distribution, minified output and self-contained Embed.
- All 17 protected historical SHA-256 hashes match. Explicit diffs also confirm source, generated candidate files, released deliveries, compatibility records, dependency lockfile and archived demos are unchanged.
- `npm run check`, syntax checks for the edited test and runner, and `git diff --check` passed.
- Initial main was clean at `78d72f2`. Its only commit after the prior reviewed baseline recorded evidence already described in STATUS. The boss inbox showed brief #70 taken and no conflicting agent work or new decision needed.
- Not checked: browser rendering or actual scrolling, native keyboard/touch, assistive technology, network/CDN loading, Webflow Canvas/Preview, linked consumer upgrade/rollback and human/device checks.

**Still open:** Nothing remains in brief #70. Historical defects remain in immutable v0.2.6. Existing rendered, Webflow/consumer, human/device and release gates stay open; this local repair does not complete release verification.

**Needs Michael:** No new decision blocks this brief. Existing browser access, Library sharing, human/device checks and final release approval remain his.

**Open questions (not blocking):** None added.

**Next useful action:** Review the two local commits and continue the separately authorised local briefs. No push, tag or publication occurred.

**Handoff:** On main, use `npm test` for source plus historical delivery evidence and `npm run test:candidate` for a fresh build with every discovered regression mandatory. The three new TODO labels apply only to historical deliveries when neither candidate nor fresh-build mode is set. Preserve release bytes, pins, existing scenario scope and Acceptance. Read the linked record for the initial timeout runs and the clean isolated reproduction. No browser, Webflow or remote access occurred.

## 16 October 2026 — Offline class migration and exact rollback — Codex (night shift)

**Changed (R-115, R-121, R-155):**

- Added a repeatable local rehearsal that preserves client content while switching legacy classes and matching delivery files to the candidate and back.
- Saved the fixture before migration and checked that rollback restores its complete parsed structure exactly.
- Included extra classes, links, accessible names, image references, custom settings and deliberately reordered native content.
- Kept all migration helpers inside test fixtures. No runtime behaviour, released files, versions, dependencies or Acceptance changed.
- The cloned-Webflow upgrade/rollback item remains planned (R-115). This is local preparation only.

**Outputs:** Local test commit `358e157`; [executable tests](tests/migration-rollback.test.js); [fixture helpers](tests/fixtures/migration-rehearsal.mjs); inclusion in the candidate command; [steps, evidence and limits](webflow/offline-migration-rollback-2026-10-16.md); local preparation notes in ROADMAP.

**Checked how:**

- `npm run test:candidate` passed 87/87, with no skips or expected failures. All six new rehearsal tests passed.
- Normal files, minified files and the self-contained Embed each passed original legacy checks and two migration/rollback cycles. The checks used 15 fresh simulated pages, without network or browser access.
- Each phase checked opening, closing, two-stage Escape, first-link focus, trigger focus return and the ARIA/inert state that controls accessibility.
- All 37 explicit mapping entries were covered. Unknown lookalikes and unrelated authored classes survived.
- Deliberate content, order, destination, name, image, setting and unrelated-class damage was detected. A mixed historical/candidate delivery pair was rejected.
- All 17 protected historical hashes matched. Explicit diffs confirmed runtime source, generated candidate output, released files, package/version and dependencies were unchanged.
- New-file syntax checks, `npm run check`, record link checks and `git diff --check` passed.
- Initial main was clean at `d4fed86`. Its only commit since the previous reviewed baseline recorded evidence already described in STATUS. The boss inbox showed this brief taken and no conflicting agent work or new decision needed.
- Not checked: browser rendering, real keyboard activation, assistive technology, image loading, real CDN requests/integrity, Webflow class/style records, bindings/assets, Canvas/Preview, linked Library update or cloned-site upgrade/rollback.
- Not checked: the ordinary `npm test` gate. Its known historical overlap failures remain the separate brief #70.

**Still open:** Nothing remains in brief #69. The cloned-Webflow semantic-version upgrade/rollback remains planned, with live checks outstanding (R-115). Rendered review, Library sharing/consumer checks, human/device and final release gates remain open.

**Needs Michael:** No new decision blocks this brief. Existing browser, Library sharing, human/device and final release approvals remain his.

**Open questions (not blocking):** None added.

**Next useful action:** Continue the separately authorised local briefs. Use this rehearsal as preparation for a later backed-up cloned-Webflow upgrade/rollback once its release and site authority exist.

**Handoff:** On main, run `node --test tests/migration-rollback.test.js` to read existing artifacts only, or `npm run test:candidate` to build the isolated candidate and run the wider checks. Runtime checks use fresh simulated pages to represent a reload; exact restoration applies to the saved parsed author fixture, not a live runtime's destroy lifecycle or Webflow records. Keep helpers fixture-only. Preserve released files, the older Library pin, all Acceptance fields and the planned state of R-115. No browser, Webflow, remote or publication work occurred.

## 16 October 2026 — Multiple-menu teardown and resize checks — Codex (night shift)

**Changed (R-095, R-155):**

- Added checks that page scrolling stays locked when one open menu is removed while another needs the lock.
- Covered repeated removal, repeat initialisation, all three pairs of collapse breakpoints and both menu orders.
- Checked Left/Right locking drawers beside non-locking dropdowns, saved document styles and two independent owner documents.
- No new runtime defect appeared. Runtime, visual design, public configuration, generated outputs, release pins, dependencies and Acceptance are unchanged.

**Outputs:** Local test commit `17a2058`; [new lifecycle tests](tests/runtime-scroll-lock.test.js); candidate runner inclusion; [precise cases, commands and limits](webflow/sb-nav-candidate-multiple-navbars-2026-10-16.md#brief-68--teardown-resize-and-separate-documents); evidence additions under the automated checks and release verification items (R-095, R-155).

**Checked how:**

- `SMASHBURGER_CANDIDATE=1 node --test tests/runtime-scroll-lock.test.js` passed 16/16, with no skipped tests or expected failures. The four delivery forms cover 64 scenario runs.
- Final `npm run test:candidate` passed 81/81, with no skipped tests or expected failures. This includes maintained source, candidate distribution, minified output and self-contained Embed.
- The candidate guard verified all 17 protected historical SHA-256 hashes. Explicit diffs confirmed runtime, generated candidate outputs, released files, version and dependencies were unchanged.
- A historical comparison first reproduced nine failures in immutable v0.2.6: teardown and breakpoint expansion unlock too early, and a second owner document does not acquire its own lock. These three groups fail in each historical delivery form.
- Only those newly confirmed historical failures use the existing TODO convention in the new file. Its historical rerun exits 0: seven passes and nine executed expected failures. Candidate mode keeps every assertion mandatory.
- `npm run check`, new-file syntax checks and `git diff --check` passed. Initial main was clean at `f11a8f0`; the only commit since the prior reviewed baseline recorded integrity evidence already in STATUS.
- Not checked: rendered page scrolling, visual scrollbar padding, overlapping-menu stacking, narrow-height containment, physical keyboard/touch, assistive technology, Webflow Preview or linked consumer update/rollback.
- Not checked: the full ordinary `npm test` gate. Brief #70 separately owns its older unmarked overlap failures and maintained-source coverage. The old overlap test was left untouched.

**Still open:** Nothing remains in brief #68. Rendered multiple-menu scrolling and the existing Webflow, consumer rollback, human/device and release gates remain open. The older Library verification pin still cannot demonstrate the current lock fix.

**Needs Michael:** No new decision blocks this brief. Existing browser, Library sharing, human/device and final release approvals remain his.

**Open questions (not blocking):** None added.

**Next useful action:** Continue the separately authorised local briefs. When rendered checks are authorised, try teardown and each collapse boundary with two open menus, checking page scrolling and visible scrollbar padding before the final release.

**Handoff:** On main, read this entry and the appended brief #68 section in the multiple-navbar record. The new test file is included in `npm run test:candidate`; its historical TODOs never apply to source or candidate mode. Separate-document evidence covers lock ownership only, not general cross-document keyboard/event handling. Non-zero motion/reversal coverage and the existing ordinary test-gate repair remain separate briefs. Preserve protected releases, the older Library pin and all Acceptance fields. No browser, Webflow or remote access occurred.

## 16 October 2026 — Library verification integrity repaired — Codex (night shift)

**Changed (R-125, R-126, R-155):** The Library verification loader now has integrity values calculated from the exact files at its unchanged older commit. Its JavaScript hash was wrong; its CSS hash was already correct. Missing local Git objects stop the Library build clearly. The current-source illustrative loader stays separate and byte-identical. The older verification pin does not include the latest overlapping-overlay scroll-lock fix.

**Outputs:** Repair commit `4b3be79`; [integrity repair and checks](webflow/library-verification-integrity-2026-10-16.md); six new [regressions](tests/library-verification.test.js) included in the normal candidate checks; refreshed candidate verification loader; README and roadmap evidence. Version `0.3.0-rc.1`, pin `ddb83c79934914ef0f03f3f012ee2743154153f7`, released files, installed Embeds and historical snapshots are unchanged. No Acceptance was changed.

**Checked how:**

- `node --test tests/library-verification.test.js` passed 6/6. Both asset hashes match independent calculations over raw local Git bytes.
- Deliberately wrong CSS and JavaScript hashes were rejected. Reusing today's JavaScript hash with the older URL also failed as intended.
- An empty temporary Git object directory made the Library build exit 1 with the missing commit/path. Its three outputs stayed unchanged.
- `npm run test:candidate` passed 65/65 across source, candidate distribution, minified runtime and self-contained Embed. No checks were skipped or marked as expected failures.
- The guard verified all 17 protected historical hashes. Explicit diffs confirmed historical evidence, released files, package/version/dependencies and the illustrative loader were unchanged.
- `npm run check:dist`, `npm run check` and `git diff --check` passed.
- The initial working tree was clean. The one commit after the previous reviewed baseline was the Lite structure check already described in STATUS.
- Not checked: network/CDN loading, browser rendering, Webflow/Preview and installed Embeds.

**Still open:** Nothing remains in brief #67. Library sharing, consumer update/rollback, human/device checks and release approval remain at their existing gates. The corrected older pin cannot serve as evidence for the newer overlay fix.

**Needs Michael:** Review the local repair when convenient. Existing Library sharing, human/device and final release decisions remain his; no new decision blocks this brief.

**Next useful action:** Review the two local commits, then continue the separately authorised local briefs. Keep sharing and release steps gated.

**Handoff:** On main, start with this entry and the integrity repair record. The candidate build now requires both pinned artifact blobs in local Git and never fetches missing objects. Preserve the old pin, release files and historical evidence snapshots. Use `npm run test:candidate` for the six new checks as well as the delivery matrix; this is local preparation only.

## 16 October 2026 — Lite structure checks and partial roadmap progress — Codex (night shift)

**Changed (R-181–R-182):** Added a DOM regression that checks each candidate navbar has one native menu, one panel and one link tree, retains the `sb-nav` classes and runtime hooks, and has no Library-generated class trail. Recorded the plain/styled examples and closed/open workbench references as locally verified preparation only.

**Outputs:** Updated [Lite candidate checks](tests/lite-candidate.test.js) and [ROADMAP](ROADMAP.md). R-181 and R-182 are in progress with local evidence; neither is marked built. The examples are still HTML references, not native Webflow components.

**Checked how:** `node --test tests/lite-candidate.test.js` passed 2/2 checks. `SMASHBURGER_CANDIDATE=1 npm run test:built` passed 59/59 checks across source, candidate distribution, minified output and Embed; all 17 protected historical files matched. `git diff --check` passed. Boss start/inbox showed brief #66 taken and no waiting handoff. The browser check was attempted in a new Chrome tab; its URL policy rejected `file:` and permits only `http:` and `https:`. Per that policy, no alternate route was attempted.

**Still open:** Rendered desktop/phone review; the blank-project native component and clone flow; the approved five-resource Library share and consumer linkage/update/rollback; final release gates; human keyboard, screen-reader and device checks. The three Library “Changed” flags remain unexplained by saved local properties/styles comparisons.

**Needs Michael:** Enable an authorised local browser preview. Approve the exact five-resource Library review before sharing. Complete human/device and final release decisions when those stages are ready.

**Next useful action:** Continue with reproducible local release and rollback checks that do not alter released files; resume rendered Lite review when an allowed local preview URL is available.

**Handoff:** Start with this entry, `webflow/sb-nav-candidate-multiple-navbars-2026-10-16.md`, and the candidate test runner. Keep candidate outputs unreleased and v0.2.6 protected. The browser URL policy explicitly prohibited alternate access after rejecting `file:`; do not retry through another browser surface. The prior local HTTP binding failure remains in the 15 October STATUS evidence and was not repeated.

## 16 October 2026 — Candidate overlay fix and Lite local examples — Codex (night shift)

**Changed (R-121, R-178–R-182):** Fixed page scroll unlocking too early when two candidate overlay menus are open. Prepared plain and styled examples plus closed/open workbench references and a backdrop swatch. Updated the safe-editing guide to separate released instructions from candidate review.

**Outputs:** [Candidate multi-navbar check](webflow/sb-nav-candidate-multiple-navbars-2026-10-16.md), [plain and styled examples](candidate/lite/review-examples.html), [workbench references](candidate/lite/workbench-references.html), and the refreshed [safe-editing guide](webflow/smashburger-lite-safe-editing.md). These local HTML artifacts are not a native Webflow component or clonable.

**Checked how:** `SMASHBURGER_CANDIDATE=1 npm run test:built` passed 58/58 checks across source, candidate distribution, minified output and self-contained Embed. This included the new multi-navbar lock regression, native fallback, failed CDN scripts, keyboard/Escape, ARIA/inert, reduced motion, custom icon geometry and prior layout/motion checks. The runner verified 17 protected historical files byte-for-byte. `npm run check`, the Lite artifact check and `git diff --check` passed. Candidate outputs were built under `candidate/`; released v0.2.6 outputs were not rebuilt.

**Still open:** Browser rendering of the Lite pages was blocked. Chrome control rejected a new local file tab under its URL policy; a local HTTP server could not bind to 127.0.0.1 (`PermissionError: Operation not permitted`). Automated DOM/runtime checks do not prove rendered stacking or narrow-height scrolling. Webflow Canvas/Preview, Library sharing, consumer linkage/update/rollback, and physical keyboard, screen-reader and device checks remain open.

**Needs Michael:** Enable an authorised local browser preview. Approve the exact five-resource Library review before sharing. Human/device sign-off and final release approval remain his gates; no Acceptance was changed.

**Next useful action:** Render the local Lite references at desktop and phone sizes when browser preview is available. Continue Library consumer verification only after its sharing approval.

**Handoff:** Start with this entry and the multi-navbar check record. Keep all `candidate/` files labelled unreleased; preserve v0.2.6 and old pins. The two Lite pages are static HTML review artifacts, not Webflow-native work or clone-flow evidence. No Designer, Preview, staging, Library sharing or Webflow content was changed. The local browser attempt created no tab, and no browser workaround was used.

## 15 October 2026 — Library candidates prepared and Designer icons corrected — Codex

**Changed (R-121, R-125, R-126):** Prepared isolated sb-nav duplicates of both real Library editions, retaining five variants, properties, bindings and assets. Added reproducible candidate-name CSS aliases and a verified existing-commit CDN pin. Fixed the oversized Designer burger/chevron strokes with explicit zero padding and republished only New Smashburger Test staging under Michael's existing approval. Saved and verified source and target backups before structural work.

**Outputs:** [Library candidates, evidence and sharing gate](webflow/library-sb-nav-candidates-2026-10-15.md), three generated Library candidate Embeds, build/readback verification scripts, saved before/after snapshots and browser evidence. [Test-site correction](webflow/new-smashburger-test-2026-10-15.md). The canonical checkout receives this final commit and push; the old remote and immutable releases remain available.

**Checked how:** Each Library copy retains 144 nodes, 60 properties, five variants, nine assets and 67 bindings. Compared saved original settings, global styles and original variant declarations with baseline. Self-contained source-Library Canvas and Preview each passed 20 variant/width cases; ten collapsed cases passed opening, Escape, focus, ARIA/inert and horizontal containment. Nested keyboard Escape passed on the final Always fixture. A local reconstruction separately passed 15 CDN runtime and 15 runtime-script-omission fallback cases; these are not consumer or published Webflow evidence. Candidate tests passed 53/53, readback assertions, syntax, reproducible generation and namespace guards passed; all 17 protected historical files match. Designer and staging readback confirmed 24 × 2px burger strokes and zero icon padding.

**Still open:** The exact Library sharing review includes three existing definitions marked Changed plus two new candidates; checked original settings/styles match, but the remaining review flags are unexplained. No share was submitted. Linked consumer properties/assets/overrides, class prefixes, fresh unlink, update/rollback and actual Webflow CDN/fallback remain unverified. CDN-only and temporary CSS-only Preview stalled; the full self-contained runtime was restored exactly. Multi-navbar stacking/vertical placement, Lite clonable, final release promotion/tag, human/device checks and reopening Codex in the canonical workspace remain open.

**Needs Michael:** Approve the exact five-resource Library update before sharing. Human/device Acceptance and final release approval remain his calls; no Acceptance was changed.

**Next useful action:** After sharing approval, apply/install only in backed-up New Smashburger Test, preserving its existing fixture and both Library tag styles, then complete the consumer and release gates.

**Handoff:** Read this entry and the detailed Library record from `/Users/michaelauty/Work on MacStudio/Smashburger-Webflow-Navbar`. This chat's boss commit binding remains at the retained old checkout; its commit is fast-forwarded and pushed from canonical before closing. Both Designers are in Design mode, sharing review is cancelled, the restored runtime is intact, the local server/tab is closed and viewport overrides are reset. Chrome is free. Do not install the illustrative tag loader, share without approval, alter old pins or retire the old repository before its gates pass.

## 15 October 2026 — Canonical checkout verified and new Webflow fixture tested — Codex

**Changed (R-119–R-125, R-128):** Tested and pushed source candidate 1261de5 from the canonical clone. Preserved the boss key and routed future runner sessions to that path, with a configuration backup. Built a fresh native sb-nav test fixture in New Smashburger Test after saving and verifying its blank-site backup. Published only its Webflow staging subdomain after Michael explicitly approved it. At his request, updated the local Webflow MCP skill to warn before focus-dependent Chrome work and say when Chrome is free again.

**Outputs:** [Canonical transfer record](webflow/canonical-rename-2026-10-15.md), [Webflow test record](webflow/new-smashburger-test-2026-10-15.md), saved native tree/styles, measurements, mobile screenshot and outside test-controls source. Working destination: `/Users/michaelauty/Work on MacStudio/Smashburger-Webflow-Navbar`. The source candidate and final records are to be kept in sync there; old remote and original release tags remain available.

**Checked how:** From the canonical checkout: candidate checks 53/53; full suite 90 checks, 75 passed, no unmarked failures and 15 known v0.2.6 TODOs; syntax and reproducibility passed. Canonical remote main was read back at 1261de5 while old remote main remained 0864f82; all old tags and the prototype branch matched. Test-site MCP readback confirmed 45 nodes, 26 local styles, no legacy class tokens, native Details/Summary/Nav tags and both Embeds byte-identical to the candidate files. Staging passed 35 layout/motion pairs, 25 collapse/width checks, nested/outer Escape with focus return, Full-width and Right at 393 × 384, and genuine no-JavaScript native menu/submenu fallback. A final mobile in-app-browser render also initialised and contained the panel. All 17 protected historical files remained byte-identical.

**Still open:** This is a fresh native fixture, not an imported Library component: Library properties/variants/assets/linkage and upgrade/rollback remain unverified for the class migration. No new distribution tag or CDN release exists. Human/device accessibility, physical-display icon checks and final workspace reopening remain open. Preview was stuck on first-time custom-code loading and supplied no behavioral evidence.

**Needs Michael:** No Git technical steps. Human/device acceptance and later release/Library-sharing approval remain his gates. Both the transfer and test-site publishing permission questions were answered in this chat; they are not current blockers.

**Next useful action:** Use the canonical checkout and these fixture limits to prepare the actual versioned Library-edition migration, preserving backups, properties, assets, old releases and exact runtime hooks.

**Handoff:** Future agent work uses the canonical path and stable boss key smashburger. The runner's path has been updated; this already-running chat/boss commit tool remains bound to the retained old checkout, so its last record commit is fast-forwarded to canonical before closing. Designer is back in normal Design mode with the original custom-code preference off. JavaScript, viewport overrides and temporary local browser/server resources were restored; the staging deliverable remains available. Do not install the illustrative candidate CDN loader. Follow R-125–R-127 gates before distribution or retiring the old repository. Acceptance was not changed.

## 15 October 2026 — Canonical transfer and renamed source candidate — Codex

**Changed (R-119–R-124, R-128):** Copied the complete branch/tag history to the canonical repository and populated the selected clone. Renamed maintained source, demo, fixtures and tests to the accepted sb-nav classes. Package identity is smashburger-webflow-navbar; 0.3.0-rc.1 is an unreleased candidate, generated separately from the released files (technical D-017). Recorded Michael's explicit remote-operation authority under D-013 without rewriting its original decision text.

**Outputs:** Source and candidate distribution/Embeds/loader, automated class/hook and immutable-file guards, updated CI and version-boundary guides. Full transfer/check record: [canonical rename](webflow/canonical-rename-2026-10-15.md). Verified history backup copied to `.backups/` in both checkouts; existing dependencies copied into the canonical clone without installation or upgrades. Original remote, release tags, archived demos and detached trial worktree remain available.

**Checked how:** Verified both remote states before transfer. Destination HEAD/tree, both branches, eight tags and reachable history matched at 0864f82 (244 main commits); git fsck passed. Candidate tests passed 53/53; full tests: 90 checks, 75 passed, no unmarked failures, 15 known v0.2.6 TODO checks. Syntax, class/hook checks, reproducible generation and git diff --check passed. All 17 protected historical files remain byte-identical. Local in-app browser at 1280px/393px confirmed candidate loading, contained mobile panel, submenu hiding and nested/outer Escape with focus return and closed ARIA/inert. Six old CDN assets at v0.1.0/v0.2.0/v0.2.6 returned 200 and matched tagged bytes. These do not establish Webflow candidate acceptance.

**Still open:** Sync the candidate commit and run checks from the canonical clone. R-121's Webflow/Library/clonable scope, final release promotion/tag/CDN delivery, human/device accessibility, physical-display checks, cloned upgrade/rollback and final workspace reopen. The old repository must remain until release/compatibility gates are met. No new tag, Webflow edit, share, publish or CDN write was made by this entry.

**Needs Michael:** No technical Git transfer. Human/device sign-off and later release/publication approval remain his gates. Confirm or create a Webflow backup if the new test site has none; structured site inspection is next.

**Next useful action:** Verify and push the candidate from the canonical clone; inspect “new smashburger test” and use an isolated backed-up test surface for the next candidate checks.

**Handoff:** Future repository work starts at `/Users/michaelauty/Work on MacStudio/Smashburger-Webflow-Navbar`. This chat/boss commit tool still binds the old checkout, so commits are made there and fast-forwarded into the canonical clone. Do not install the illustrative candidate CDN loader or replace top-level v0.2.6 output. Read the rename record and current site state before Webflow work. Michael offered the new test site during this session; it has not yet been structurally changed.

## 15 October 2026 — Record accepted naming and repository direction — Codex

**Changed (D-012, D-013; R-119, R-121, R-128):** Recorded that SmashBurger remains the product identity, the `sb-nav` class mapping is accepted, and the selected local destination is `/Users/michaelauty/Work on MacStudio/Smashburger-Webflow-Navbar`.

**Outputs:** Updated `SCOPE.md`, `DECISIONS.md`, `ROADMAP.md` and this status record. The roadmap now says Michael will create and clone the new repository; the class migration follows once that checkout is available, and the local folder move remains last. No repository, remote, source, release or Webflow content changed.

**Checked how:** Compared the accepted D-012/D-013 verdicts in `DECISIONS.md` with SCOPE, R-119/R-121/R-128 and the current checkout. Confirmed the exact destination spelling, preserved the original decision text, and kept roadmap State, Evidence and Acceptance unchanged. The checked baseline is `e9bf567`; `git diff --check` passed. This is local documentation evidence only.

**Still open:** The new repository and clone do not exist yet. The versioned class migration, release checks and later local folder move remain planned.

**Needs Michael:** Create and clone the new repository at the selected path. Review and push local commits when ready.

**Next useful action:** After the new clone is available, continue R-119 onward there, beginning with verifying the complete history and repository state before the class migration.

## 15 October 2026 — Brief #47 D-014 sign-off wording — Codex (night shift)

**Changed (D-014):** Reworded the question to make clear that Michael should decide after using the Lite release. It remains Proposed; this is a product commitment that affects what he builds and maintains.

**Outputs:** Updated the **For Michael:** line directly below Status in `DECISIONS.md`. The decision text and other fields are unchanged.

**Checked how:** Read D-014, its source references and Lite direction in the project record. Confirmed the question follows Status, gives a recommendation, and explains what changes either way. Confirmed Status remains Proposed. `git diff --check` passed.

**Still open:** Michael's decision after using the Lite release. This wording update does not block other work.

**Needs Michael:** Use the Lite release, then decide whether to build and maintain the separate Designer Extension and menu-maintenance tool.

**Next useful action:** Continue Lite work under the existing scope; return to D-014 after Michael has used its release.

## 15 October 2026 — Brief #45 R-184 sign-off wording — Codex (night shift)

**Changed (R-184):** Added a plain check for the safe-editing guide so Michael can review how it explains safe edits and future updates.

**Outputs:** Updated the R-184 Try line in `ROADMAP.md`. State, Evidence and Acceptance remain unchanged; no implementation or Webflow content changed.

**Checked how:** Compared R-184 before and after. Confirmed the Try line follows State and the State, Evidence and Acceptance values are unchanged. `git diff --check` passed. This wording change does not verify the guide's instructions in a future project.

**Still open:** Michael's review and sign-off. The guide still needs refreshing against the chosen released files before it is used in the future project.

**Needs Michael:** Review the safe-editing guide and record a verdict in boss. Review and push the local commit when ready.

**Next useful action:** Michael checks the R-184 Try line and the guide; after runtime selection, refresh the guide against those released files.

## 15 October 2026 — Brief #44 decision sign-off wording — Codex (night shift)

**Changed (D-012, D-013, D-014):** Added a plain question and recommendation under each proposed decision for Michael. All three remain Proposed because they concern product identity, where the work lives, or future product scope.

**Outputs:** Updated `DECISIONS.md` and this status record. No decision text or implementation changed.

**Checked how:** Read the project rules and the relevant decision and roadmap context. Confirmed each **For Michael:** line is directly below Status, includes a question and recommendation and explains what changes either way. Confirmed all three Status values remain Proposed. `git diff --check` passed.

**Still open:** Michael's choices. None blocks this documentation change.

**Needs Michael:** Review the three **For Michael:** lines and give a verdict when ready.

**Next useful action:** Record Michael's choices and update the decisions in a later session.

## 15 October 2026 — Brief #43 unlink outcome sign-off wording — Codex (night shift)

**Changed (R-267):** Named the “Unlink test” page and described the visible checks in plain words: no duplicate or blank “Always” entries, and a menu that opens and closes in Preview. The technical steps remain covered by this outcome.

**Outputs:** Updated the Try line in `ROADMAP.md`. No State, Evidence or Acceptance value changed; no Webflow content changed.

**Checked how:** Compared R-267 and its covered steps R-122 and R-129–R-137 before and after. Confirmed the State and Evidence values are unchanged, each technical step still points to R-267, and the Try line follows the State line. `git diff --check` passed. This documentation edit does not verify Webflow behavior.

**Still open:** Michael's check and sign-off. Preview behavior was not checked in this session.

**Needs Michael:** Try the unlinked menu on the “Unlink test” page and record a verdict in boss. Review and push the local commit when ready.

**Next useful action:** Michael checks R-267 in Webflow; a later session records his verdict without changing acceptance.

## 15 October 2026 — Brief #42 infrastructure outcome sign-off wording — Codex (night shift)

**Changed (R-165):** Made the Preview check clear: Michael can check the readable settings list and working menu while the infrastructure box is closed. The list is a manual snapshot and may need updating if settings change. R-167 and R-170 remain technical steps covered by this outcome.

**Outputs:** Updated the Try line in `ROADMAP.md`. No implementation or Webflow content changed.

**Checked how:** Compared R-165, R-167 and R-170 before and after. Confirmed State, Evidence and Acceptance are unchanged, and the Try line is directly under State. `git diff --check` passed. This documentation change does not verify Preview behavior.

**Still open:** Michael's Preview check and sign-off. Preview behavior was not checked in this session.

**Needs Michael:** Try the settings list and menu in Preview with the infrastructure box closed, then record a verdict in boss. Review and push the local commit when ready.

**Next useful action:** Michael checks the R-165 outcome in Preview; a later agent records his verdict without changing acceptance.

## 15 October 2026 — Brief #41 Navigator sign-off wording — Codex (night shift)

**Changed (R-162):** Rewrote the Try line so Michael can check whether each part is easy to find by its name in Webflow's Navigator. Kept the State and Evidence unchanged; R-163 remains a technical step covered by R-162.

**Outputs:** Updated the sign-off wording in `ROADMAP.md`. No implementation or Webflow content changed.

**Checked how:** Compared R-162 and R-163 before and after; confirmed State, Evidence and Acceptance are unchanged, and the Try line sits directly under State. `git diff --check` passed. This is a documentation change; no Webflow check was run.

**Still open:** Michael's Navigator check and sign-off. The live result was not checked in this session.

**Needs Michael:** Try R-162 in Webflow and record a verdict in boss. Review and push the local commit when ready.

**Next useful action:** Michael checks the component names in Navigator; a later agent records his verdict without changing acceptance.

## 15 October 2026 — SmashBurger Lite safe-editing guide — Codex (night shift)

**Changed (R-184):** Reworked the future-project guide to cover safe edits, functional hooks and trigger/panel structure, native Menu Button restrictions, accessible names, stacking and duplicate-header removal. Marked current v0.2.6 selectors as version-specific and requiring refresh after class migration and runtime selection.

**Outputs:** Updated [safe-editing guide](webflow/smashburger-lite-safe-editing.md) and recorded its local documentation evidence in `ROADMAP.md`. No runtime, class namespace, clonable or Webflow project changed.

**Checked how:** Compared the guide with accepted Lite scope (D-011), R-184, the source hook selectors, README integration/runtime contract and v0.2.6 release record. `git diff --check` passed. This is local documentation evidence only.

**Still open:** Final Lite structure and runtime are unselected. Refresh and verify the version-specific instructions against the chosen released files before placing the guide in the future project; Lite is not built or published.

**Needs Michael:** Review and push the local documentation commit when ready.

**Next useful action:** After naming, class migration and runtime selection, reconcile the guide with the built component and exact pinned loader before clone-flow checks.

## 15 October 2026 — Maintained-source icon geometry matrix — Codex (night shift)

**Changed (R-037):** Added a focused local regression for open two-line and three-line icons across four bar thicknesses, three overridden gaps and five simulated pixel ratios. The immutable v0.2.6 files and Webflow were not changed.

**Outputs:** Added `npm run test:icon-geometry` and documented the 120-case coverage and its limits in the [icon geometry record](webflow/icon-geometry-regression.md).

**Checked how:** `npm run test:icon-geometry` passed (1 test, 120 combinations). It checks the maintained JavaScript shift, the source CSS translation rules and modelled line-centre rounding at simulated 1×, 1.25×, 1.5×, 2× and 3×. `git diff --check` passed.

**Still open:** This does not render or inspect browser pixels. Physical-display DPR 2×/3×, Webflow candidate checks and exact-version distribution checks remain open.

**Needs Michael:** Review and push the local commit when ready.

**Next useful action:** Use the maintained source matrix for future local regression checks; complete the physical-display and Webflow candidate checks when they can be run.

## 15 October 2026 — README and roadmap implementation check — Codex (night shift)

**Changed (R-009):** README now says the maintained source includes unreleased stylesheet-failure and breakpoint/focus timing fixes, while `dist` and Webflow Embeds remain the released v0.2.6 baseline. The roadmap now links the local comparison and release record and marks the documentation evidence verified locally.

**Outputs:** Updated `README.md`, `ROADMAP.md` and this status record. No runtime code, generated release file, Webflow content or historical decision changed.

**Checked how:** Compared `src/`, generated output paths, `package.json`, the v0.2.6 release record and the Brief #13 test record. The completed 15 October `npm run test:built` result recorded there is 33/48: all 12 maintained-source checks passed, with 15 generated-output failures covering five source-only behaviors across distribution, minified and Embed files. A fresh invocation began but did not complete in this session; generated files were restored to their starting versions and verified unchanged. `git diff --check` passes. This is local automated evidence only.

**Still open:** The unreleased candidate has not been verified in Webflow or a browser. Human/device checks, physical-display DPR 2×/3× and cloned upgrade/rollback remain open.

**Needs Michael:** Review and push the local documentation commit when ready.

**Next useful action:** A later session can verify candidate behavior when an isolated route serves the maintained files and supported browser request inspection is available.

## 15 October 2026 — Brief #16 outcome sign-off wording — Codex (night shift)

**Changed (R-009, R-122, R-129–R-137, R-162, R-163, R-165, R-167, R-170, R-177):** Reframed the built work as three outcomes Michael can check in Webflow: a tidy site after unlinking, clear names in Navigator, and a closed infrastructure box whose menu still works in Preview. Detailed engineering items now point to their outcome; housekeeping items need no separate sign-off.

**Outputs:** Updated `ROADMAP.md` with Try lines, Covers links and a new unlink outcome (R-267). Kept the existing State and Evidence fields unchanged and did not accept any outcome.

**Checked how:** Read the project rules and current project docs; checked `532f9f9..HEAD` and the working tree before editing. Compared all requested item State and Evidence values before and after; confirmed each step points to the intended outcome, the three outcome Try lines are present and `git diff --check` passes. This is a documentation rewrite; no Webflow or browser checks were run.

**Still open:** Michael's three outcome checks and sign-off. The Webflow behavior described by the existing records was not rerun in this session.

**Needs Michael:** Try the three outcomes in the roadmap and record a verdict for each in boss. Review and push the local commit when ready.

**Next useful action:** Michael tries the three outcomes; a later agent records his verdict without changing the evidence or outcome wording unless asked.

**Handoff:** For Michael: read the three Try lines in `ROADMAP.md`; they are the review surface boss will show. The work is on `main` and committed locally. Existing fixture boundaries remain in their linked records; no Webflow changes were made.

## 15 October 2026 — Brief #15 candidate browser access — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, release asset or Webflow content changed. The Clean Trial comparison route opened in a fresh tab; Chrome rejected the documented SB Test Four source-candidate route at its origin approval gate.

**Outputs:** Reported the access blocker to Boss once. Work remains pending Michael's acceptance.

**Checked how:** Started Boss for Brief #15 and read the project record. At `a136494`, `main` was clean. Opened a fresh tab at the recorded Clean Trial isolation URL and confirmed the page's navigation rendered; this does not establish that it serves the maintained candidate. The published source-candidate fixture documented in `webflow/enhanced-layout-regression.md` is `https://sb-test-four.webflow.io/sb-enhanced-regression`. Chrome rejected opening that origin with an approval-gate notice, and instructed not to try another surface or workaround. Reported the blocker to Boss. Closed both tabs created for this check. No Webflow content, draft, setting or publication changed.

**Still open:** Automatic failed-script request capture and candidate Details/focus; Full-width and Right short-height behavior; reduced-motion and custom-animation. Human screen-reader/device checks, physical-display DPR 2×/3× and cloned upgrade/rollback also remain open. The comparison route and its earlier request/focus results do not establish candidate behavior.

**Needs Michael:** Approve the SB Test Four staging origin or provide another approved candidate URL. Arrange human/device checks and a cloned release candidate when available. Review local commits.

**Next useful action:** Once an approved candidate route is available, capture its failed-script request, check Details and focus, test Full-width and Right at short heights, and check reduced motion and custom-animation. Keep Clean Trial unpublished and its empty probe and unrelated drafts unchanged.

**Handoff:** Read this entry and the latest Brief #15 section in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md). Do not retry the SB Test Four origin unless Michael approves it. Tabs opened for this check are closed.

## 15 October 2026 — Brief #15 route and request check — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, release asset or Webflow content changed. Chrome DevTools request inspection is available, but the known isolated Clean Trial route still serves v0.2.6 rather than the maintained candidate.

**Outputs:** Confirmed the published route's loaded CSS and JavaScript URLs and the Clean Trial page list. Work remains pending Michael's acceptance.

**Checked how:** Started Boss for Brief #15 and read the project record. At `2354365`, `main` was clean. In a fresh Chrome tab, opened DevTools Network and reloaded `https://sb-unlink-clean-trial.webflow.io/unlink-fallback-isolation`. The route document returned 200; Network showed `@v0.2.6/dist/navbar-light.min.css` and `navbar-light.min.js`, both 200. Read-only Webflow page listing shows that route is the only published isolation page; the empty `SB Lite Preview Compiler Probe` and three unrelated audit drafts remain drafts. No separate candidate page appears. I closed my tab; no Webflow setting, draft, request-blocking rule or publication changed.

**Still open:** Candidate failed-script request capture; candidate Details and keyboard focus; Full-width and Right at short heights; candidate reduced-motion and custom-animation. Human screen-reader/device checks, physical-display DPR 2×/3×, and cloned upgrade/rollback also remain open. No candidate behavior was inferred from the v0.2.6 comparison route.

**Needs Michael:** Provide the isolated candidate route URL or make it discoverable in the Clean Trial page list. Arrange human/device checks and a cloned release candidate when available. Review and push local commits.

**Next useful action:** On the source-candidate route, capture the failed-script request, check Details and focus, test Full-width and Right at short heights, then check reduced motion and custom-animation. Keep Clean Trial unpublished and leave the empty probe and unrelated drafts unchanged.

**Handoff:** Read this entry and the matching Brief #15 section in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md). My fresh Chrome tab is closed; Clean Trial is unchanged.

## 15 October 2026 — Brief #15 candidate route inspection retry — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, release file or Webflow content changed. The candidate route and request inspection were not verified because the page request stayed pending and Chrome switched away during the check.

**Outputs:** Opened Chrome DevTools Network on my fresh tab and confirmed the pre-existing v0.2.6 JavaScript blocking rule remained unchecked. Work remains pending Michael's acceptance.

**Checked how:** Started Boss for Brief #15 and read the project record. At `3e03ff5`, `main` was clean. Opened fresh tabs for `https://sb-unlink-clean-trial.webflow.io/unlink-fallback-isolation`; its accessibility tree showed the isolated navigation and SmashBurger infrastructure disclosure. Chrome DevTools opened on that tab and showed Network capture available, plus the existing `@v0.2.6/dist/navbar-light.min.js` blocking rule unchecked. After clearing the log and reloading, the route document remained pending after 30 seconds. Chrome then switched to a Boss tab and stopped accepting input. A second fresh-tab retry also opened, but no loaded candidate files or behavior were confirmed. Closed both tabs created for this check. The Network rule was not enabled or changed. No Webflow content or publication changed.

**Still open:** Candidate CSS/JavaScript identity and failed-script request capture; candidate Details/focus; Full-width and Right short-height behavior; reduced-motion and custom-animation. Human screen-reader/device checks, physical-display DPR 2×/3×, and cloned upgrade/rollback also remain open. Earlier v0.2.6 fallback and Details/focus evidence remains comparison evidence only.

**Needs Michael:** Arrange human/device checks and a cloned release candidate when available. Review and push local commits.

**Next useful action:** Retry the candidate route when Chrome remains available long enough to finish its document load, then capture its script request and run the layout and motion checks. Keep Clean Trial unpublished, its probe empty, and unrelated drafts unchanged.

**Handoff:** Read this entry and the latest Brief #15 entry in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md). Both tabs opened for this check are closed; the existing request-blocking rule remains unchecked.

## 15 October 2026 — Brief #15 route inspection retry — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, release file or Webflow content changed. The isolated Clean Trial route opened in Chrome, but this check did not confirm that it served the maintained candidate.

**Outputs:** Reached Chrome DevTools and inspected the existing request-blocking rule. Work remains pending Michael's acceptance.

**Checked how:** Started Boss and read the project record and project-docs workflow. At `c4611f2`, `main` was clean. I opened two fresh tabs for the named `/unlink-fallback-isolation` route. Chrome DevTools showed one unchecked blocking rule targeting `@v0.2.6/dist/navbar-light.min.js`; the Network panel showed the page document pending for 30 seconds and still pending after a reload and another 30-second wait. A fresh tab rendered the route's navigation in its accessibility tree, but that did not identify its loaded runtime. Further Chrome input stopped when the browser state changed. Both tabs opened for this check were closed. No Webflow content or publication changed, and the request rule was not enabled or altered.

**Still open:** Candidate failed-script request capture; native Details and focus behavior on the candidate; Full-width and Right short-height behavior; candidate reduced-motion and custom-animation; human screen-reader/device checks; physical-display DPR 2×/3×; and cloned upgrade/rollback. The earlier published v0.2.6 fallback result remains comparison evidence only.

**Needs Michael:** Arrange human/device checks and a cloned release candidate when available. Review and push local commits.

**Next useful action:** Reopen the isolated route in a fresh tab, confirm its CSS and JavaScript URLs in DevTools Network, then test the candidate layouts and motion settings. Keep Clean Trial unpublished, the empty probe empty, and unrelated drafts unchanged.

**Handoff:** Read this section and the latest Brief #15 entry in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md). The v0.2.6 blocking rule remains unchecked. No tabs from this check remain open.

## 15 October 2026 — Brief #15 candidate-route availability recheck — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, release file or Webflow content changed. The supplied route still serves the released v0.2.6 comparison, so the candidate checks could not proceed.

**Outputs:** Confirmed the route's CSS/JavaScript URLs and the current Clean Trial page list. Work remains pending Michael's acceptance.

**Checked how:** Started Boss for Brief #15 and read the project record and project-docs workflow. At `de788ab`, `main` was clean. Opened and closed my own fresh browser tab for `https://sb-unlink-clean-trial.webflow.io/unlink-fallback-isolation`. Its DOM reports `@v0.2.6/dist/navbar-light.min.css` and `navbar-light.min.js`. Read-only Webflow page listing shows only this published isolation page and the existing empty draft probe plus three unrelated drafts; no separate candidate page is present. The browser bridge provides viewport control and console logs, but no Network request-event capture. Native Chrome control was interrupted when the app state changed; after waiting 30 seconds and refreshing the browser inventory, I did not retry native input. No page, setting, draft, request-blocking rule or publication changed.

**Still open:** Failed-script request capture and candidate Details/focus; Full-width and Right short-height behavior; candidate reduced-motion and custom-animation. Human screen-reader/device checks, physical-display DPR 2×/3×, and cloned upgrade/rollback also remain open. The earlier v0.2.6 fallback result remains comparison evidence only.

**Needs Michael:** Provide or publish a source-candidate route on the isolated staging site so its script failure and layout/motion behavior can be checked. Arrange human/device checks and a cloned release candidate when available. Review and push local commits.

**Next useful action:** Once the candidate route serves the maintained CSS and JavaScript, capture a failed-script request, check Details and keyboard focus, test Full-width and Right at short heights, and check reduced-motion and custom-animation. Keep Clean Trial unpublished and its empty probe and unrelated drafts unchanged.

**Handoff:** Read this entry and the latest Brief #15 section in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md). The only published isolation route still loads v0.2.6. No tabs from this check remain open.

## 15 October 2026 — Brief #15 candidate route and fallback checks — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, release file or Webflow content changed. Chrome DevTools blocked the route's v0.2.6 script for one reload; I disabled the block and reloaded successfully. The published route is still the comparison, not the maintained source candidate.

**Outputs:** Captured the failed script request and checked native Details and focus behavior on the isolated route. Work remains pending Michael's acceptance.

**Checked how:** Started Boss for this continuation and read the current project record and project-docs v0.4. Chrome Network showed the route loading `@v0.2.6/dist/navbar-light.min.css` and `navbar-light.min.js`. With the pre-existing request-blocking pattern enabled, Network and Console recorded the blocked `navbar-light.min.js` request and the page's “CDN JavaScript failed to load; native details behavior remains available” message. The native disclosures opened; with “More” open, Tab focused its first link, and after closing it, Tab skipped those links to “VIEW RELEASE”. I disabled the block and reloaded, then closed the tab I opened. No Webflow page, probe, draft or publication changed. Git status was clean at `466e3d8`; the only commit after the previous reviewed baseline `91532aa` was the recorded access-limit update. No remote operation was made.

**Still open:** The route's manual settings snapshot says Dropdown layout, right alignment and dropdown motion. It does not contain the source candidate or the Full-width/Right fixtures. The Full-width and Right short-height, rendered reduced-motion and custom-animation checks remain unverified. Human screen-reader/device checks, physical-display DPR 2×/3× and cloned upgrade/rollback also remain open.

**Needs Michael:** Provide the direct route that serves the maintained candidate CSS and JavaScript. Arrange human/device checks and a cloned release candidate when available. Review and push local commits.

**Next useful action:** Once the candidate route is available, test Full-width and Right at short heights, then reduced motion and custom-animation. Keep the Clean Trial probe empty, leave unrelated drafts unchanged, and do not publish the whole site.

**Handoff:** Read the latest Brief #15 section in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md). The request-blocking pattern is disabled again. My test tab is closed.

## 15 October 2026 — Brief #13 browser control confirmation — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, release files, or Webflow content changed. Chrome is listed, but its native window cannot be bound in this session.

**Outputs:** Confirmed the supported browser surface and retained the candidate checks as open. Work remains pending Michael’s acceptance.

**Checked how:** Started Boss for R-037, R-095 and R-155. Read the project-docs v0.4 skill, STATUS, and the latest Brief #12/#13 fixture records. `cua.getState()` lists Chrome and an extension browser; `cua.getApp("com.google.Chrome")` returned `cgWindowNotFound`. The extension browser documentation describes a richer Playwright/DevTools interface, but the callable CUA surface here only supports accessibility, screenshots and input; it exposes no page evaluation, viewport control or request events. Webflow access is explicitly authorised, but the existing source-derived candidate route remains unavailable and the draft probe must stay empty. No tab or Webflow content changed.

**Still open:** Failed-script request capture; candidate Details/focus behavior; Full-width and Right narrow-height containment; rendered reduced-motion/custom-animation; human screen-reader/device checks; physical-display DPR 2×/3×; and cloned upgrade/rollback. The isolated-route blocker was already reported to Boss, so it was not repeated.

**Needs Michael:** Arrange a supported isolated candidate route with request inspection, human/device checks, and a cloned release candidate. Review and push local commits.

**Next useful action:** When a supported route and browser inspection controls are available, capture the failed-script request and continue the rendered candidate checks. Keep Clean Trial unpublished.

**Handoff:** Read the latest Brief #13 entry in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md). Preserve the empty draft probe, unrelated drafts, Navbar Light test page and SB Test Four.

## 15 October 2026 — Brief #13 current verification result — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, immutable release file or Webflow content changed. The newest built-runtime run found that the unreleased source fixes are not present in the v0.2.6 distribution and Embed.

**Outputs:** Updated the local test record and roadmap with the 33/48 result and the candidate access limits. Work remains pending Michael's acceptance.

**Checked how:** At `08e71d4`, `main` was clean; no commits followed the reviewed baseline `94a4098` except the recorded documentation commit. `npm run test:built` passed all 12 maintained-source checks but finished 33/48 overall, with 15 failures in the immutable distribution, minified files and Webflow Embed for source-latest stylesheet-failure and breakpoint/focus timing behavior. The runner restored all 12 generated files; `git diff --check` passed and the worktree is clean. No release bytes were retained or published. Read-only Webflow `list_sites` confirmed the Clean Trial staging site and unchanged publication. Chrome app lookup returned `cgWindowNotFound`; the supported Node repl Playwright import returned `The requested module './index.js' does not provide an export named 'default'`. The earlier isolated-route blocker remains the same and was not reported again.

**Still open:** Failed candidate-script request capture; source-derived candidate Details and closed-link focus; Full-width and Right narrow-height containment; rendered reduced-motion/custom-animation; human screen-reader and device checks; physical-display DPR 2×/3×; and cloned upgrade/rollback. The new build failure reflects unreleased source versus pinned v0.2.6 outputs; no release asset was altered to force a pass.

**Needs Michael:** Arrange a supported isolated candidate route with working request inspection. Arrange human/device checks and a cloned release candidate when available. Review and push local commits.

**Next useful action:** Once a candidate route and request inspection are available, capture the failed-script request and run the remaining rendered checks. Keep the whole Clean Trial site unpublished.

**Handoff:** Read this entry and the latest Brief #13 section in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md). Keep the probe empty and draft; leave its three unrelated draft pages untouched. Do not refresh the Navbar Light test page or touch SB Test Four.

## 15 October 2026 — Brief #13 current staging and Chrome controls — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, release file or Webflow content changed. No rendered candidate check could run because the available staging page is the published v0.2.6 comparison, not the source-derived candidate.

**Outputs:** Recorded current Clean Trial readback and the Chrome control retry in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md) and roadmap evidence. Work remains pending Michael's acceptance.

**Checked how:** At `94a4098`, `main` was clean. The only commit after the recorded baseline `cd04987` was `94a4098`; no remote operation was made. Read AGENTS.md, the project-docs v0.4 skill, STATUS, relevant SCOPE/DECISIONS/ROADMAP and the latest Brief #12 test sections. Started the Boss run for R-037, R-095 and R-155. Webflow `list_sites`, `get_site`, `list_pages` and `get_all_elements` confirm Clean Trial has no custom domains, was last published at `2026-10-14T23:30:40.323Z`, and its probe is still an empty draft with only Body. The six-page list has four drafts total: the probe and three unrelated pages. Designer `list_branches` returned none for the probe. Chrome appears in the app inventory, but `cua.getApp("com.google.Chrome")` returned `cgWindowNotFound` twice, including after a 30-second wait. The supported extension browser opened a fresh published comparison tab and exposed the page accessibility tree; its DevTools shortcut did not open a DevTools panel. Its documented controls do not expose Network events. The new tab was closed. No Webflow content or publication changed. Previously recorded candidate Details/focus, responsive, motion and 48/48 build results were not repeated.

**Still open:** Failed candidate-script request capture; source-derived candidate Details and closed-link focus; Full-width and Right short-height containment; rendered candidate reduced-motion/custom-animation; human screen-reader and physical-device checks; physical-display DPR 2×/3×; and cloned upgrade/rollback. No candidate runtime or Network request capture was available. The isolated-route blocker was already reported to Boss, so it was not duplicated.

**Needs Michael:** Arrange a supported isolated candidate route with working request inspection. Arrange the human/device checks and a cloned release candidate when available. Review and push local commits.

**Next useful action:** When an isolated candidate route and request inspection are available, capture the failed-script request and continue the remaining rendered checks. Keep the whole Clean Trial site unpublished.

**Handoff:** Read this entry and the latest Brief #13 section in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md). Keep the probe empty and draft. Leave all three unrelated draft pages untouched. Do not refresh the Navbar Light test page or touch SB Test Four.

## 15 October 2026 — Brief #13 live fixture count and browser capability — Codex (night shift)

**Changed (R-037, R-095, R-155):** Corrected the current Clean Trial draft count in the handoff record. The probe plus three unrelated pages are drafts; older “four other drafts” wording is stale. No product, source or Webflow content changed.

**Outputs:** Added the current live page/site readback and exact browser-control limits to the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md) and ROADMAP. Work remains pending Michael's acceptance.

**Checked how:** At `cd04987`, `main` was clean. Read AGENTS.md, project-docs v0.4, STATUS, relevant SCOPE/DECISIONS/ROADMAP, README safety and the latest Brief #12 fixture notes. Started the existing Boss run for R-037, R-095 and R-155. Webflow MCP `list_sites`, `get_site`, `list_pages` and `get_all_elements` confirm Clean Trial has no custom domains, last published at `2026-10-14T23:30:40.323Z`, and the backed-up probe remains draft with only Body. The six-page list contains the probe, three other drafts and two published pages. Browser inventory shows Chrome running, but `cua.getApp("com.google.Chrome")` returned `cgWindowNotFound`. The supported extension browser documentation exposes read-only page evaluation, viewport control and console logs, but no Network request events/list. The authorised Node repl Playwright import returned `The requested module './index.js' does not provide an export named 'default'`. No tab or Webflow content changed. No candidate runtime was available; finished Details, layout and 48/48 build evidence were not repeated. The project-docs skill was read from its canonical user-level location; the r1 alias path was absent.

**Still open:** Failed candidate-script request capture; candidate Details and closed-panel link/focus; Full-width and Right narrow-height containment; rendered reduced-motion/custom-animation; human screen-reader and physical-device checks; physical-display DPR 2×/3×; and cloned upgrade/rollback. The isolated-route and request-inspection blocker was already reported to Boss, so it was not duplicated.

**Needs Michael:** Arrange a supported isolated candidate route with request inspection. Arrange the human/device checks and a cloned release candidate when available. Review and push local commits.

**Next useful action:** When an isolated route with Network request inspection is available, capture the failed candidate-script request, then continue the remaining candidate checks. Keep the whole Clean Trial site unpublished.

**Handoff:** Keep the probe empty and draft. The three unrelated audit pages remain drafts. Do not publish the whole site, refresh the Navbar Light test page or touch SB Test Four.

## 15 October 2026 — Brief #13 browser and probe recheck — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, release asset or Webflow content changed. No source-derived candidate runtime was available, so no remaining rendered candidate check could be completed.

**Outputs:** Recorded today's Chrome-control and Clean Trial probe readback in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md) and ROADMAP. Work remains pending Michael's acceptance.

**Checked how:** Started the existing Boss run and reported this access result as progress; the isolated-route blocker had already been reported, so I did not duplicate it. Current Webflow readback: Clean Trial has no custom domains and last published at `2026-10-14T23:30:40.323Z`; the probe remains `draft: true` and its element tree contains only Body. The page list shows three other draft pages, while the brief and earlier records say four; this count needs reconciling. Chrome is listed in the app inventory, but two `cua.getApp("com.google.Chrome")` attempts returned `cgWindowNotFound`. The extension browser's CUA surface provides accessibility, screenshots and input, but no page evaluation or Network request list. Its DevTools shortcut left the fresh staging comparison page unchanged. `node_repl` Playwright import returned `The requested module './index.js' does not provide an export named 'default'`. The one staging tab opened by this session was closed; pre-existing tabs were left alone. The unavailable `visible` tab option was omitted on retry. No candidate content, styles or publication changed. Earlier Details/focus and 48/48 build evidence were not repeated.

**Still open:** Failed candidate-script request capture; candidate Details and closed-panel link/focus; Full-width and Right narrow-height containment; rendered reduced-motion/custom-animation; human screen-reader and physical-device checks; physical-display DPR 2×/3×; cloned upgrade/rollback; and the draft-page count discrepancy.

**Needs Michael:** Arrange a supported isolated candidate route and browser request inspection. Arrange the human/device checks and a cloned release candidate when available. Review and push local commits.

**Next useful action:** Reconcile the draft-page count on the next Webflow readback, then resume rendered candidate checks when an isolated route and request-inspection control are available. Keep the whole Clean Trial site unpublished.

**Handoff:** The probe remains an empty draft with only Body in its element tree. No tabs opened in this session remain open. Do not publish the whole site, refresh the Navbar Light test page or touch SB Test Four.

## 15 October 2026 — Brief #13 inspection-surface recheck — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, release asset or Webflow content changed. This session did not obtain a source-derived candidate runtime, so no remaining rendered check could be completed.

**Outputs:** Added the current Chrome and Webflow access result to the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md) and roadmap evidence. Work remains pending Michael's acceptance.

**Checked how:** Started the existing Boss run for R-037, R-095 and R-155. Read the project record and latest Brief #12/13 fixture notes. Read-only Webflow `list_sites` and `get_site` confirmed Clean Trial still has no custom domains and its last publication remains `2026-10-14T23:30:40.323Z`. The current Chrome inventory exposes an extension browser; native `cua.getApp("com.google.Chrome")` returned `cgWindowNotFound`. The available CUA page surface offers accessibility, screenshot and input methods but no DevTools Network request list or page evaluation. Node repl Playwright import returned `The requested module './index.js' does not provide an export named 'default'`. No browser tab was opened. No candidate, build or previously completed interaction check was repeated. No Webflow change or publication occurred.

**Still open:** Failed candidate-script request capture; Full-width and Right narrow-height containment; candidate reduced-motion/custom-animation; human screen-reader and physical-device checks; physical-display DPR 2×/3×; and cloned upgrade/rollback. A usable isolated candidate route and DevTools request capture remain unavailable in this session.

**Needs Michael:** Arrange an isolated candidate route and working Chrome DevTools request capture. Arrange human/device checks and a cloned release candidate when available.

**Next useful action:** Resume the rendered candidate checks when an isolated route and request capture are available. Keep the whole Clean Trial site unpublished and leave the four other drafts untouched.

**Handoff:** This records an access recheck only; the isolated-route blocker was already reported to Boss, so no duplicate blocker report was sent. No tabs were opened and no temporary staging content was created.

## 15 October 2026 — Brief #13 current access and fixture readback — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, generated release file or Webflow content changed. The current route and browser controls still do not permit the remaining candidate checks.

**Outputs:** Recorded today's Webflow and Chrome readback in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md) and added the R-037/R-095/R-155 evidence boundary to ROADMAP. Work remains pending Michael's acceptance.

**Checked how:** At baseline `2711447`, `main` was clean. Read AGENTS.md, project-docs v0.4, STATUS, SCOPE, DECISIONS, ROADMAP and the latest Brief #12 fixture notes. Started Boss for R-037, R-095 and R-155. Webflow MCP `list_sites` and `get_site` succeeded: Clean Trial has no custom domains and its last publication remains `2026-10-14T23:30:40.323Z`. Chrome's inventory exposes only the extension browser; its documented CUA surface has no request-event capture, and `cua.getApp("Google Chrome")` returned `cgWindowNotFound`. Existing tabs were left untouched; no new tab was opened because no source-derived candidate route or request-inspection control was available. No Webflow content or publication changed.

**Still open:** Failed candidate-script request capture; candidate Details and closed-link focus; Full-width and Right narrow-height containment; rendered reduced-motion/custom-animation; human screen-reader and physical-device checks; physical-display DPR 2×/3×; and cloned upgrade/rollback. Previously evidenced behavior and the 48/48 local build were not repeated. The isolated-route blocker was already reported to Boss, so no duplicate blocker report was sent.

**Needs Michael:** Provide a supported isolated candidate route that renders and allows request inspection. Arrange human/device checks and a cloned release candidate when available.

**Next useful action:** Resume candidate checks when that route and inspection surface are available. Keep Clean Trial unpublished as a whole and leave its four other draft pages untouched.

**Handoff:** Read this entry and the latest Brief #13 section in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md) first. Do not publish the whole site, refresh the Navbar Light test page or touch SB Test Four.

## 15 October 2026 — Brief #13 current route and browser-surface readback — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, release file or Webflow content changed. The current browser and site readback confirms the source-derived candidate still cannot be reached for testing.

**Outputs:** Added current route and browser-surface evidence to the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-037/R-155 roadmap notes. Work remains pending Michael's acceptance.

**Checked how:** At `00d652a`, `main` was clean; only the prior Chrome bridge and Preview retry followed the reviewed baseline `d0e6c3d`. Started Boss for R-037, R-095 and R-155. Read-only Webflow readback confirms Clean Trial has no custom domains, its last publication remains `2026-10-14T23:30:40.323Z`, the probe remains a draft and four other pages remain drafts. The site record was last updated at `2026-10-15T09:52:33.303Z`. The CUA browser list contains only the Chrome extension surface; its documented page controls do not expose automatic Network request events. The available Playwright import through `node_repl` returned an export error. No Chrome tab was opened. No Webflow content or publication changed.

**Still open:** Automatic failed-script request capture; candidate Details and closed-link focus; Full-width and Right narrow-height containment; rendered reduced-motion/custom-animation; human screen-reader/device use; physical-display DPR 2×/3×; and cloned upgrade/rollback. The route blocker was already reported to Boss, so no duplicate blocker report was sent.

**Needs Michael:** Provide an isolated candidate route that renders and exposes request inspection. Arrange the human/device checks and cloned release candidate when available.

**Next useful action:** Resume candidate browser checks after a supported isolated route renders. Keep the whole Clean Trial site unpublished and its four unrelated draft pages untouched.

**Handoff:** The probe remains an empty draft and no tabs were opened in this check. Read this entry and the latest Brief 13 test-record section first. Do not publish the whole site, refresh the Navbar Light test page or touch SB Test Four.

## 15 October 2026 — Brief #13 candidate access follow-up — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, generated release file or Webflow content changed. The available Chrome tab inspection reached only the published comparison page, not the source-derived candidate.

**Outputs:** Recorded the current browser and local-route limits in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md) and ROADMAP. Work remains pending Michael's acceptance.

**Checked how:** At `6b91cd2`, `main` was clean; only `6b91cd2` followed the previous reviewed baseline `05999ab`. Started Boss for R-037, R-095 and R-155. Read-only Webflow site/page readback confirms Clean Trial has no custom domains, its last publication is still `2026-10-14T23:30:40.323Z`, the candidate probe is draft and four other pages remain drafts. The CUA browser can open a fresh Chrome tab and read page accessibility/screenshot state, but exposes no Network request list; the candidate route is unavailable on the published comparison page. `cua.getApp("Google Chrome")` returned `cgWindowNotFound` on both attempts, and the browser tab shortcut did not open DevTools in the page surface. A local HTTP server attempt returned `PermissionError: [Errno 1] Operation not permitted` while binding to `127.0.0.1`; no alternate route was attempted. The fresh comparison tab was closed. No Webflow or source changes occurred.

**Still open:** Automatic failed-script request capture; source-derived candidate Details and closed-link focus; Full-width and Right short-height containment; rendered reduced-motion and custom-animation integration; human screen-reader/device use; physical-display DPR 2×/3×; and cloned upgrade/rollback. The recorded Details/focus pass and local build results were not repeated. The isolated-route blocker was already reported to Boss, so it was not reported again.

**Needs Michael:** Provide a supported isolated route with a working candidate runtime. Arrange the human/device checks and a cloned release candidate when available.

**Next useful action:** Resume browser checks when the candidate can render on an isolated route. Keep the whole Clean Trial site unpublished and the four unrelated drafts untouched.

**Handoff:** The Clean Trial probe remains empty and draft; four other draft pages are unchanged. The browser tab opened during this follow-up was closed. Read the latest Brief 13 entry in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md) first. Do not publish the whole site, refresh the Navbar Light test page or touch SB Test Four.

## 15 October 2026 — Brief #13 Chrome bridge and Preview retry — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, generated release file or Webflow content changed. The isolated probe still does not render in Preview.

**Outputs:** Added the current Chrome inspection controls and a fresh Preview retry to the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md). This work remains pending Michael's acceptance.

**Checked how:** At baseline `d0e6c3d`, `main` was clean. Boss was started for R-037, R-095 and R-155. Read-only Webflow readback confirms the Clean Trial site has no custom domains, the last publish remains `2026-10-14T23:30:40.323Z`, the probe is still `draft: true` with a Body-only tree and blank head/footer code, and four other pages remain drafts. A fresh Chrome Designer tab loaded the probe; after 30 seconds, Preview logged `CompilationError: Invalid source code`. Reloading and waiting 30 seconds produced the same error; a fresh Designer tab and another Preview attempt produced it again. The available Chrome browser bridge supports read-only DOM evaluation, viewport control and console logs, but lists no Network request capture. The only browser and page capabilities returned were viewport override and page assets; DevTools logs are console-only. `npm run test:built` passed 48/48 and restored all 12 generated files; `git diff --exit-code` for maintained/generated outputs and `git diff --check` passed. All three tabs opened for this check were closed. No source or Webflow content changed.

**Still open:** Automatic failed-candidate-script request capture; source-derived candidate Details and closed-link focus; Full-width and Right short-height containment; rendered reduced-motion and custom-animation integration; human screen-reader/device use; physical-display DPR 2×/3×; and cloned upgrade/rollback. The same isolated-route blocker was already reported to Boss, so no duplicate blocker report was sent.

**Needs Michael:** Provide a supported isolated candidate route whose Preview or staging runtime renders. Arrange the human/device checks and a cloned release candidate when available.

**Next useful action:** Resume source-derived candidate checks when a supported isolated route renders and provides Network request inspection. Keep the whole Clean Trial site unpublished and its four unrelated drafts untouched.

## 15 October 2026 — Brief #13 Preview retry — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source or Webflow content changed. A fresh Designer Preview still fails to compile, so candidate checks could not run.

**Outputs:** Added the Chrome inspection-surface and Preview retry evidence to the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md) and related roadmap evidence. Work remains pending Michael's acceptance.

**Checked how:** At baseline `05999ab`, the worktree was clean on `main`; only the already-recorded DevTools evidence followed reviewed commit `6f6d382`. Started Boss for R-037, R-095 and R-155. The Chrome extension runtime exposes DOM snapshots, page-console logs and a viewport override; it does not expose a Network request list. In a fresh Designer tab for the backed-up Clean Trial probe, Preview became active but the console logged `CompilationError: Invalid source code`. After 30 seconds, reloading and waiting another 30 seconds showed the same error. A second fresh Designer tab also logged the same error after Preview was entered and allowed 30 seconds. Read-only Webflow site/page readback confirms no custom domains, last publication `2026-10-14T23:30:40.323Z`, the empty draft probe and four other drafts. All tabs opened for this check were closed. No page, code, style, Library item, asset or publication changed.

**Still open:** Candidate failed-script request capture, native Details and closed-link focus, Full-width/Right short-height containment, reduced-motion/custom-animation and usable candidate Preview. Human screen-reader/device, physical-display DPR 2×/3× and cloned upgrade/rollback still need people, hardware or a release candidate. No source defect was demonstrated.

**Needs Michael:** Provide an isolated candidate route whose Preview compiles, or a supported staging route. Arrange the human/device checks and cloned release candidate when available.

**Next useful action:** Resume source-derived candidate checks when that isolated route is available. Keep product naming, class migration and Lite publication deferred.

**Handoff:** The Clean Trial probe remains empty and draft; four other draft pages are untouched. Read the latest Brief 13 test record first. Do not publish the whole site, refresh the Navbar Light test page or touch SB Test Four.

## 15 October 2026 — Brief #13 DevTools and isolated-route check — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, Webflow page, Library item, asset, release or publication changed. Chrome's visible DevTools panels are available, but no candidate runtime could be loaded for the remaining checks.

**Outputs:** Added the DevTools control and current isolated-route findings to the [Brief 13 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and related roadmap evidence. New work remains pending Michael's acceptance.

**Checked how:** At reviewed baseline `195927f`, history through `6f6d382` contained the previous Brief 13 evidence update; the worktree was clean. Started Boss for R-037, R-095 and R-155. Read project-docs v0.4 and the latest Brief 12/13 fixture entries. Webflow site/page readback confirms Clean Trial has no custom domains, last publication `2026-10-14T23:30:40.323Z`, an empty draft probe and four unrelated draft pages. Chrome's visible Developer Tools menu opens Network and responsive-dimension controls on a fresh comparison-page tab. The CUA API has no Network request log or Rendering override method; the Node repl Playwright import returns `The requested module './index.js' does not provide an export named 'default'`. Webflow guidance confirms page/site branching requires Enterprise and the supported publishing call publishes the whole site. The fresh Chrome tab was closed. No Webflow change or publication occurred.

**Still open:** Failed candidate-script request capture and candidate Details/focus behavior; Full-width and Right short-height containment; candidate reduced-motion/custom-animation; and a usable isolated staging or Preview route. The visible DevTools panel does not supply candidate behavior without that route. Human screen-reader/device, physical-display DPR 2×/3× and cloned upgrade/rollback checks still need people, hardware or a release candidate. No source defect was demonstrated.

**Needs Michael:** Provide a supported isolated SmashBurger staging or Preview route. Arrange the human/device checks and cloned release candidate when available.

**Next useful action:** Resume candidate browser checks when an isolated route is available. Keep product naming, class migration and Lite publication deferred.

**Handoff:** Clean Trial remains unchanged; the backed-up probe is empty and draft and the four other drafts remain untouched. Read the latest Brief 13 test-record section first. Do not publish the whole site, refresh the Navbar Light test page or touch SB Test Four.

## 15 October 2026 — Brief #13 fresh build and inspection-surface check — Codex (night shift)

**Changed (R-037, R-095, R-155):** No maintained source, generated release file, Webflow content, Library item, asset or publication changed. The fresh build passed; no candidate behavior check could run.

**Outputs:** Added the fresh-build result and current tool/fixture readback to the [Brief 13 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and related roadmap evidence. New work remains pending Michael's acceptance.

**Checked how:** Started Boss for Brief 13 and read the current project record, project-docs v0.4 and latest Brief 12/13 test entries. At baseline `195927f`, history since reviewed commit `3e78f81` contained only the prior access recheck; the worktree was clean. `npm run test:built` passed 48/48; its runner restored all 12 generated files, and `git diff --exit-code` confirmed no generated output changed. Read-only Webflow `get_site` and `list_pages` confirm the Clean Trial probe is still an empty draft, four other pages remain drafts, there are no custom domains, and the last publication remains `2026-10-14T23:30:40.323Z`. Chrome's callable CUA surface here exposes accessibility, screenshots and input, not DOM, viewport or request inspection. Its browser documentation describes a separate Playwright/DevTools interface, but that interface is not available from this CUA session. The authorised Node repl Playwright import returned `SyntaxError: The requested module './index.js' does not provide an export named 'default'`. No browser tab was opened and no Webflow change or publication occurred.

**Still open:** Automatic failed-candidate-script request capture; candidate Full-width/Right narrow-height scrolling; rendered reduced-motion/custom-animation integration; and a working isolated Preview or page-level staging route. Earlier Brief 12 Details and closed-panel link/focus checks were not repeated. Human screen-reader/device checks, physical-display DPR 2×/3× and cloned upgrade/rollback still require people, hardware or a clone. The isolated-route blocker was already reported to Boss, so it was not reported again.

**Needs Michael:** Provide the supported isolated route and inspection controls needed for candidate browser checks. Arrange human/device checks and a cloned release candidate when available.

**Next useful action:** Resume candidate request, layout and motion checks once the isolated route and browser inspection surface are available. Keep naming, class migration and Lite publication deferred.

**Handoff:** The Clean Trial probe remains empty and draft, four unrelated drafts remain untouched, and the last staging publication is unchanged. Read the latest Brief 13 test-record section before further fixture work. Do not publish the whole site, refresh the Navbar Light test page or touch SB Test Four.

## 15 October 2026 — Brief #13 browser and fixture access recheck — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, Webflow content, Library item, asset, publication or release changed. No completed candidate behavior check was repeated.

**Outputs:** Confirmed the current browser surface and Clean Trial page state against the latest Brief 12 fixture record. New verification remains pending Michael's acceptance.

**Checked how:** At `3e78f81`, `main` was clean; history since the prior reviewed commit `1ccf54d` contains only the already-recorded build/access recheck. Read-only Webflow site/page calls confirm the probe remains `draft: true`, the site has no custom domains, its last publication remains `2026-10-14T23:30:40.323Z`, and four other pages remain drafts. The documented CUA API in this session provides accessibility state, screenshots and input, but no Network request capture, DOM evaluation or viewport emulation. The richer browser documentation was not exposed as a callable control here. No browser tab was opened; no Webflow change or publication occurred.

**Still open:** Automatic failed-candidate-script request capture; Full-width and Right short-height containment; candidate reduced-motion/custom-animation; usable isolated Preview or staging route; human screen-reader/device checks; physical-display DPR 2×/3×; and cloned upgrade/rollback. The isolated-route blocker was already reported to Boss, so it was not reported again.

**Needs Michael:** Provide a supported isolated staging or Preview route with a working browser inspection surface. Arrange human/device checks and a cloned release candidate when available.

**Next useful action:** Resume the remaining candidate checks once the isolated route is available. Keep product naming, class migration and Lite publication deferred.

**Handoff:** The Clean Trial probe is empty and draft; four unrelated drafts remain untouched. No tabs were opened. Do not publish the whole site to reach the probe, refresh the Navbar Light test page, or touch SB Test Four.

## 15 October 2026 — Brief #13 current access recheck — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, Webflow page, asset, Library item, publication or release changed. Candidate checks remain open because there is no supported isolated route in this workspace.

**Outputs:** Added the live site and browser-surface readback to the [Brief 13 test record](webflow/lite-preparation-local-tests-2026-10-14.md). New work remains pending Michael's acceptance.

**Checked how:** Started Boss, reviewed Brief 12/13 records, and checked the clean baseline at `e2fc350`; only the previously recorded `e2fc350` entry followed the `861428b` reviewed baseline. Read-only Webflow `get_site` and `list_pages` confirm no custom domains, last publication remains `2026-10-14T23:30:40.323Z`, the probe is still draft, and four unrelated pages remain drafts. Although the page list says `canBranch: true`, Webflow AI confirms this is page eligibility only: Branch API and staging Preview require Enterprise. A new Chrome tab loaded the published v0.2.6 comparison page, not a candidate, and was closed. CUA exposed accessibility/screenshot controls but no request log, DOM evaluation or viewport control. `node_repl` exposed no browser/CDP handle. No candidate request was available to capture.

**Still open:** Automatic failed-script request capture, Full-width and Right short-height containment, candidate reduced-motion/custom-animation, usable candidate Preview, human screen-reader/device checks, physical-display DPR 2×/3×, and cloned upgrade/rollback. The same isolated-route blocker was already reported to Boss; no duplicate blocker report was sent.

**Needs Michael:** Complete the isolated-route or Preview setup in Brief 14. Arrange human/device checks and a cloned release candidate when ready.

**Next useful action:** Resume candidate browser checks after Brief 14 provides a supported isolated staging or Preview route. Keep naming, class migration and Lite publication deferred.

**Handoff:** Clean Trial remains empty/draft and no staging publication occurred. Do not use whole-site publication to reach the probe while unrelated drafts remain. Do not refresh the Navbar Light test page or touch SB Test Four.

## 15 October 2026 — Brief #13 fresh build and route recheck — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, Webflow page, asset, Library item, publication or release changed. The fresh build passed; candidate browser checks remain open because there is no supported isolated route.

**Outputs:** Added this run's build and Webflow/browser access evidence to the [Brief 13 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and relevant ROADMAP evidence. New work remains pending Michael's acceptance.

**Checked how:** Started Boss and read the current project record, project-docs v0.4 and latest Brief 12/13 fixture notes. At baseline `1ccf54d`, `main` was clean and only the already-recorded access entry followed reviewed commit `e2fc350`. `npm run test:built` passed 48/48 and restored all 12 generated files; `git diff --exit-code` confirmed no output changes. Webflow MCP `get_site` and `list_pages` confirmed no custom domains, the probe remains draft, four other pages remain drafts, and the last publication is still `2026-10-14T23:30:40.323Z`. CUA's documented Chrome surface provides screenshots and accessibility/input controls, but no request log, DOM or viewport access. The Node repl's Playwright import failed with an export syntax error, so it provided no usable browser/CDP control. No browser tabs were opened and no Webflow changes were made.

**Still open:** Automatic failed-candidate-script request capture; Full-width and Right short-height containment; candidate reduced-motion/custom-animation; a usable candidate Preview or isolated staging route; human screen-reader/device checks; physical-display DPR 2×/3×; and cloned upgrade/rollback. The same isolated-route blocker was already reported to Boss; no duplicate blocker report was sent.

**Needs Michael:** Complete the isolated-route or Preview setup in Brief 14. Arrange human/device checks and a cloned release candidate when ready.

**Next useful action:** Resume candidate browser checks once Brief 14 provides a supported isolated staging or Preview route. Keep product naming, class migration and Lite publication deferred.

**Handoff:** The probe is empty and draft; four other drafts remain untouched. No publication occurred. Do not publish the whole site to reach the probe, refresh the Navbar Light test page, or touch SB Test Four.

## 15 October 2026 — Brief #13 candidate access and cleanup — Codex (night shift)

**Changed (R-037, R-095, R-155):** The backed-up Clean Trial probe temporarily held a labelled source-derived candidate in its draft Designer page. Candidate code, elements and eight styles were removed after Preview stalled. Nothing was published or shared.

**Outputs:** Updated the [Brief 13 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-037/R-095/R-155 evidence. New work remains pending Michael's acceptance.

**Checked how:** Started Boss and reviewed Brief 12's latest records before touching the probe. Read-only Webflow data confirmed the probe was empty/draft and four other pages were drafts. Page-branch creation returned `not_enterprise_plan_site`; no retry or whole-site publish was attempted. In Chrome Preview, waited about 30 seconds, reloaded and waited about 30 seconds, then opened a fresh Designer tab and waited about 30 seconds; Preview remained at “Compiling custom code…” or returned to Design without a Preview runtime. Readback after cleanup showed empty page head/footer code and Body only; the eight temporary styles were removed by their unique names. No publication occurred. All tabs opened for this work were closed.

**Still open:** Automatic failed-script Network request capture, Full-width and Right short-height scrolling, reduced-motion/custom-animation, and a usable Preview remain open. Earlier native Details and closed-panel link/focus checks are already recorded in Brief 12 and were not repeated. Human screen-reader/device, physical-display DPR 2×/3× and cloned upgrade/rollback still need people, hardware or a clone.

**Needs Michael:** Provide an isolated test site on its Webflow subdomain with a confirmed backup and a working Preview or supported page-level publish route. Arrange the human/device and clone prerequisites when ready.

**Next useful action:** Resume candidate browser checks on the isolated route; keep naming, class migration and Lite publication deferred.

**Handoff:** The existing probe is restored to an empty draft, the site was not published, and four unrelated drafts remain untouched. Boss already received one blocker report for the missing isolated route. Keep the remaining checks open and do not refresh the Navbar Light test page or touch SB Test Four.

Stage sources: Michael’s Q-01–Q-07 answers in this session, 14 October 2026;
DECISIONS D-010–D-016; webflow/v0.2.6-release-verification.md; brief #11 local test record below and implementation `2eda9f3`. No new boss question.

## 15 October 2026 — Brief #13 remaining Lite checks — Codex (night shift)

**Changed (R-037, R-095, R-155):** No source, Webflow page, asset, Library item, publication or release changed. The fresh-build check passed; candidate browser checks remain open because no isolated route is available.

**Outputs:** Added the current build, Chrome DevTools control and Webflow readback to the [Brief 13 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-037/R-095/R-155 evidence. This work remains for Michael's review.

**Checked how:** At `f2dbd5e`, `git --no-optional-locks status` was clean on `main`; one documentation commit followed the previously reviewed `8e7f5bd`. `npm run test:built` passed 48/48 and restored all 12 generated files; `git diff --exit-code` confirmed no generated output changed. Read-only Webflow data confirms the Clean Trial site has no custom domains, the probe is Body-only/draft, and four other pages remain drafts. The current Smashburger Home tree contains a linked `SmashBurger CDN` instance with a primary-navigation override. Visible Chrome DevTools exposes Network, viewport and reduced-motion controls. The owned tab was closed. No Webflow mutation or publication occurred.

**Still open:** Automatic failed-candidate-script request capture, candidate Details/link/focus behavior, candidate full-width/right narrow-height scrolling, candidate reduced-motion/custom-animation, usable Preview, human screen-reader/device checks, physical-display DPR 2×/3×, and cloned upgrade/rollback. The earlier page-only staging publish failed with `Bad Request: Invalid parameter: pageId`; a whole-site publish would include four unrelated draft pages. No source defect was demonstrated.

**Needs Michael:** Enable single-page staging publish for the backed-up probe or provide a usable isolated Preview route. Arrange human/device checks and a cloned release candidate when available.

**Next useful action:** Resume the source-derived candidate checks on the isolated Clean Trial probe when a supported staging or Preview route is available. Keep product naming, class migration and Lite publication deferred.

**Handoff:** No temporary staging content remains. The Clean Trial probe is empty and draft; its last staging publication is still `2026-10-14T23:30:40.323Z`. Boss received one blocker report for the missing isolated route. Chrome DevTools has Network, responsive viewport and reduced-motion controls, so those checks can continue as soon as candidate content can be rendered safely.

## 15 October 2026 — Brief #12 remaining-check access review — Codex (night shift)

**Changed (R-095, R-155):** No source, Webflow page, asset, Library item, publication or release changed. Previously completed candidate checks were not repeated.

**Outputs:** Recorded the remaining browser and Preview limits in the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-095/R-155 evidence. All new work remains pending Michael's acceptance.

**Checked how:** Boss resumed the existing run and confirmed Brief 12 is taken. `git --no-optional-locks status` was clean at start on `main` `8e7f5bd`; history since the prior reviewed commit contains only the documented inspection-limit entry. Read the project-docs v0.4 skill and the current project record. The available Chrome control documentation exposes screenshots and accessibility/input interaction, but not page DOM evaluation, responsive viewport control, console logs or failed-request capture in this session. The prior Webflow Designer attempt on the probe exposed no usable canvas or Preview control. No new Chrome tab was opened, and no Webflow mutation or publication occurred.

**Still open:** Failed-script request capture, Preview compilation, candidate reduced-motion/custom-animation, full-width/right narrow-height scrolling, human screen-reader/device checks, physical-display DPR 2×/3×, and cloned upgrade/rollback. No source defect was demonstrated in this session.

**Needs Michael:** Provide a usable Preview route and a browser inspection surface with DOM, viewport, console and request access. Human/device checks and a cloned release candidate are also needed for the remaining physical accessibility and rollback checks.

**Next useful action:** Resume the missing checks on the isolated Clean Trial probe when the inspection surfaces are available. Keep product naming, class migration and Lite publication deferred.

**Handoff:** The Clean Trial probe was already read back as an empty draft after cleanup. Read the latest Brief 12 section in the test record before any further staging work; do not publish the entire site while unrelated draft pages remain.

## 15 October 2026 — Brief #12 fixture and inspection-route readback — Codex (night shift)

**Changed (R-095, R-155):** No source, Webflow content, asset, Library item, publication or release changed. I did not repeat the previously completed candidate checks.

**Outputs:** Added the current fixture state and browser inspection limits to the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-155 evidence.

**Checked how:** Started Boss and confirmed brief #12 is taken. Checked the worktree and history from the prior reviewed baseline; current `main` is `f6df7ff`, with only the recorded Preview follow-up since `8621f3d`. Read-only Webflow MCP confirms the backed-up Clean Trial probe is still `draft: true`, the site has no custom domains, and the last staging publication remains `2026-10-14T23:30:40.323Z`; four other pages remain drafts. The current browser API offers screenshots, accessibility state and input, without DOM evaluation, viewport, console or request inspection. No Chrome tab was opened, and no Webflow change was made.

**Still open:** Candidate Preview remains unavailable. Automatic failed-script request capture, candidate reduced-motion/custom-animation, full-width/right narrow-height scrolling, human screen-reader/device checks, physical-display DPR 2×/3× and cloned upgrade/rollback remain open. Earlier native fallback keyboard behavior and the source-candidate responsive/layout checks remain recorded; they were not repeated. All new work remains pending Michael's acceptance.

**Needs Michael:** Arrange a Chrome inspection route with DOM, console and request access, plus a usable Preview route and human/device session when available.

**Next useful action:** Resume only the remaining candidate checks on the isolated route after those inspection controls are available. Keep naming, class migration and Lite publication deferred.

**Handoff:** The Clean Trial probe remains an empty draft. Read the latest Brief #12 entry in the test record first; do not publish the whole site while unrelated drafts remain.

## 15 October 2026 — Brief #12 continuation and Preview availability check — Codex (night shift)

**Changed (R-095, R-155):** No maintained source, Webflow content, asset, Library item, publication or release changed. The earlier candidate verification is complete as recorded below; no finished check was repeated.

**Outputs:** Added this session's Preview availability result to the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-155 evidence.

**Checked how:** Started Boss for brief #12 and confirmed it was taken. Checked `git --no-optional-locks status`, history and current `main` at `8621f3d`; the worktree was clean. A fresh Chrome tab loaded the authorised published Clean Trial comparison. A separate new Designer tab opened the Clean Trial probe URL but exposed only an empty embedded Designer surface, with no usable canvas or Preview controls. Boss was notified once that Preview could not be checked. Both tabs opened for this session were closed. No Webflow mutation or publication occurred.

**Still open:** Preview compilation remains unresolved; earlier records contain `CompilationError: Invalid source code`. Candidate failed-script request capture, motion/custom-animation integration, narrow-height scrolling in full-width/right layouts, human screen-reader and physical-device checks, physical-display DPR 2×/3×, and cloned upgrade/rollback remain open. All new work is pending Michael's acceptance.

**Needs Michael:** Review local commits. Arrange a working Preview/browser-inspection route, cloned release candidate, and human/device screen-reader and physical-display checks when available.

**Next useful action:** Resolve Preview access/compiler behavior and perform the still-open candidate checks on an isolated route; keep naming, class migration and Lite publication deferred.

**Handoff:** No temporary Webflow content remains. Current published comparison remained readable, and the Designer route did not expose Preview. See the latest continuation in the test record.

## 15 October 2026 — Brief #12 source-derived staging candidate checks — Codex (night shift)

**Changed (R-095, R-155):** Added candidate layout, interaction, and icon measurements. No maintained source, released asset, Library resource, or ordinary consumer changed. A labelled temporary candidate was placed on the backed-up Clean Trial probe, published only to its Webflow staging subdomain, then removed and cleanup published.

**Outputs:** Updated the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-155 evidence. Designer readback after cleanup shows the probe is Body-only, has blank head/footer code, and is a draft again. The three unrelated audit drafts were left untouched. No Library share/update occurred.

**Checked how:** Verified `main` at `9adf264`; only the three project-record files named here were changed. Rendered Chrome on the temporary candidate checked five layouts at ten widths, zero horizontal overflow, the 991/992px collapse boundary, narrow-height scrolling in three layouts, backdrop/outside/link closing, keyboard focus order and restoration, and 24 icon line/gap/thickness combinations. Browser-reported DPR was 1 during CSS viewport emulation; console warnings/errors were empty. Test fixture and class-free rebuild details, publish timestamps, temporary element IDs and cleanup readback are in the test record. `npm run test:built` passed 48/48 and restored all 12 generated files; explicit generated-file diff and `git diff --check` passed. This is candidate staging runtime evidence, distinct from Designer source readback, Preview, and the published v0.2.6 comparison.

**Still open:** Captured automatic failed-script request, Preview compilation, reduced-motion/custom-animation integration in this staging candidate, narrow-height scrolling in full-width/right layouts, human screen-reader and physical-device checks, physical-display DPR 2×/3×, and cloned upgrade/rollback. The candidate contained no animation library. The earlier native fallback test and build check were not repeated. All new work is pending Michael’s acceptance.

**Needs Michael:** Review local commits. Arrange a suitable human/device screen-reader session, physical-display icon checks, and cloned release candidate when available.

**Next useful action:** Resolve Preview compilation and continue the remaining candidate checks on an isolated route; keep naming, class migration, and Lite publication deferred under current decisions.

**Handoff:** Temporary Webflow code and content have been removed, staging cleanup was published at `2026-10-15T23:30:40.323Z`, the route returns 404, the owned Chrome tab is closed, and no custom domain or Library share was involved. Read the newest Brief #12 section in the test record before continuing.

## 15 October 2026 — Brief #12 browser keyboard and access check — Codex (night shift)

**Changed (R-095, R-155):** No source, Webflow content, Library item, asset, publication or release changed. A fresh Chrome tab confirmed Space opens and Escape closes the nested menu on the published Clean Trial comparison, with focus returning to “More”.

**Outputs:** Added the staging observation and actual browser-control limits to the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and roadmap evidence. Closed the new Chrome tab; tabs from earlier sessions were left untouched.

**Checked how:** Verified `main` at `439dec2`; the worktree was clean before this entry. On the published `/unlink-fallback-isolation` comparison, CUA browser keyboard input focused “More”, opened it with Space, and closed it with Escape. Accessibility readback showed focus returned to “More”. Webflow MCP site readback reports no custom domains and last publication at `2026-10-14T22:18:18.210Z`. This is published v0.2.6 behavior, not candidate behavior. CUA exposes accessibility and screenshots but not viewport, console or request inspection in this session.

**Still open:** Candidate responsive layout and outer-menu behavior, captured automatic missing-script request, Preview compilation, reduced-motion/custom-animation rendering, broader icon geometry, physical-device and human screen-reader checks, physical-display DPR 2×/3×, and cloned upgrade/rollback. Three unrelated audit drafts remain, so do not publish the whole Clean Trial site to reach the empty probe. No candidate source defect was demonstrated.

**Needs Michael:** Review local commits. Arrange browser viewport/console/request inspection and an isolated route for Preview or staging candidate verification. Arrange a human/device screen-reader session and cloned release candidate when available.

**Next useful action:** Continue the candidate checks once the browser inspection controls and isolated Preview/publish route are available; do not repeat the completed fresh-build or fallback cleanup checks.

**Handoff:** For the next session, read this entry and the last section of the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md). The local tree is clean at `3dc49d6`; no temporary Webflow content remains. Start with candidate verification only when Chrome viewport and request/console inspection and an isolated staging or Preview route are usable. Do not publish the whole Clean Trial site while its three unrelated audit drafts remain.

## 15 October 2026 — Brief #12 fresh responsive and console check — Codex (night shift)

**Changed (R-095, R-155):** No source, Webflow page, Library item, asset, publication or release changed. A fresh Chrome inspection confirmed the published Clean Trial comparison has no horizontal overflow at ten widths from 320px to 2,060px.

**Outputs:** Added current rendered measurements and the now-available Chrome controls to the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and roadmap evidence. Closed the new Chrome tab and reset the temporary viewport.

**Checked how:** Verified `main` at `9adf264`; the worktree was clean. Opened a new Chrome tab on the published `/unlink-fallback-isolation` page. At widths 320, 393, 479, 480, 767, 768, 991, 992, 1,280 and 2,060 CSS px, document overflow was zero; the dropdown trigger was visible through 991px and hidden from 992px. Chrome reported DPR 1 and `prefers-reduced-motion: reduce` false. At 320×568, the open panel measured 304×496px with 585px content and internal vertical scrolling. Outer Escape closed it and restored focus to its trigger. Console warning/error readback was empty. This is published v0.2.6 comparison evidence, not the unreleased candidate; width emulation is not physical-display evidence.

**Still open:** Candidate rendered geometry across all five layouts and actual collapse boundaries; captured automatic failed-script request; Preview compilation; reduced-motion/custom-animation integration on the candidate; remaining visual icon geometry; human screen-reader and physical-device checks; physical-display DPR 2×/3×; and cloned upgrade/rollback. The test record already documents candidate native fallback testing and cleanup; that result is inconclusive for an actual failed candidate script request. Four unrelated Clean Trial draft pages remain, so do not publish the whole site to expose the empty probe.

**Needs Michael:** Review local commits. Arrange a human screen-reader/device session, physical-display icon checks and a cloned release candidate when available.

**Next useful action:** Continue candidate layout and runtime checks when a route can be tested without publishing unrelated drafts; use Chrome viewport and console controls now available in this session.

**Handoff:** No temporary Webflow content remains and the local worktree was clean before this entry. Read the latest Brief #12 test-record section first. Chrome viewport emulation and per-tab console logs are available through the browser connector; Network request capture is still unavailable. Do not touch SB Test Four or refresh Navbar Light.

## 15 October 2026 — Brief #12 Clean Trial state readback — Codex (night shift)

**Changed (R-095, R-155):** No code, Webflow content, Library item, asset, publication or release changed. Current readback confirms the temporary probe remains an empty draft and the Clean Trial site still has no custom domain.

**Outputs:** Added the current fixture state and remaining inspection limits to the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and roadmap evidence. Closed the fresh Chrome tab opened for inspection.

**Checked how:** Verified `main` at `d14693d`; the worktree was clean before this entry. Read Clean Trial site `6ac8c9f18e63674e4f34f88a` and its six pages through Webflow MCP. The probe `6acfd482072d7417c8ae9149` is `draft: true`; four pages are drafts, and the site reports `customDomains: []` with last publication at `2026-10-14T22:18:18.210Z`. A fresh staging tab displayed the published navigation. The available browser surface still exposes no viewport override, console log or request capture. No publish or fixture mutation was made.

**Still open:** Candidate responsive and outer-panel behavior, automatic missing-script request capture, Preview compilation, reduced-motion/custom-animation rendering, broader icon geometry, human screen-reader and physical-device checks, physical-display DPR 2×/3×, and cloned upgrade/rollback. The previous candidate failure and build checks were not repeated. Four draft pages make a full-site publish inappropriate for reaching the empty probe.

**Needs Michael:** Review local commits. Arrange a Chrome inspection surface with viewport and request/console access, a usable Preview route, a human/device screen-reader session and a cloned release candidate when available.

**Next useful action:** Continue candidate-specific checks when those inspection controls and a route that does not publish the four unrelated drafts are available. Keep the probe draft-only meanwhile.

## 15 October 2026 — Brief #12 linked staging interaction check — Codex (night shift)

**Changed (R-095, R-155):** No source or Webflow content changed. A fresh browser tab rendered the linked navigation on Smashburger's published staging home. Pointer opened the nested “More” menu; Escape closed it and returned focus to its button.

**Outputs:** Added the rendered result and limits to the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and roadmap evidence. Closed the tab opened for this check.

**Checked how:** At baseline `0117237`, opened a new Chrome tab at `https://smashburger-4b8f18.webflow.io/`. The screenshot showed the full-width desktop navigation. Accessibility readback showed the nested links after a pointer click on “More”; after Escape the control was collapsed and focused. This is published staging behavior on the linked consumer, not Lite-candidate behavior. No viewport, console or request inspection was available. Closed the new tab and left earlier-session tabs untouched.

**Still open:** Candidate viewport and outer-menu checks, automatic missing-script request capture, Preview compilation, reduced-motion/custom-animation on the current Webflow consumer, broader icon geometry, human screen-reader/device checks, physical-display DPR 2×/3× and cloned upgrade/rollback. No source, Library, release asset, staging content, sharing or publication changed; new candidate work remains pending Michael’s acceptance.

**Needs Michael:** Review local commits. Arrange Chrome viewport/request inspection, a working Preview route, a human/device screen-reader session and a cloned release candidate when available.

**Next useful action:** Complete the remaining candidate-specific checks with a Chrome surface that supports viewport and request inspection; keep the Clean Trial probe draft-only unless an isolated publishable route becomes available.

## 15 October 2026 — Brief #12 staging readback — Codex (night shift)

**Changed (R-095, R-155):** No source, Webflow, Library, release asset or staging content changed. A fresh browser tab reached the published Clean Trial comparison page and showed its expected navigation in the accessibility tree.

**Outputs:** Added this observation and its limits to the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and roadmap evidence. Closed the tab opened for this check.

**Checked how:** Read the project record and verified `main` at `8792a5e`; the only commit since the last reviewed baseline was the recorded browser-surface check. Opened a fresh Chrome tab at the published Clean Trial comparison URL. Its accessibility tree showed the full navigation and nested “More” control. This is a read-only published v0.2.6 check, not candidate evidence. The available browser API exposed no viewport, console or network-request controls. Closed the new tab; left earlier-session tabs untouched.

**Still open:** Candidate responsive layout and outer-menu behavior, browser-captured missing-script request, Preview compilation, reduced-motion and custom-animation integration, broader icon geometry, physical-device and human screen-reader checks, physical-display DPR 2×/3×, and cloned upgrade/rollback. New source fixes and evidence remain pending Michael’s acceptance.

**Needs Michael:** Review the local commits. Arrange a Chrome inspection surface with viewport and request/console access, plus a usable Preview route, human/device session and cloned release candidate when available.

**Next useful action:** Run the candidate layout and interaction checks on the backed-up Clean Trial staging fixture using the required Chrome inspection controls; keep its current draft and cleanup state intact.

## 14 October 2026 — Brief #12 browser-surface check — Codex (night shift)

**Changed (R-095, R-155):** No code, Webflow content, Library item, release asset or publication changed. I confirmed the published nested “More” menu still closes on Escape and returns focus to its trigger.

**Outputs:** Added the observation and the browser inspection limits to the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and roadmap evidence. The fresh Chrome tab was closed.

**Checked how:** Read the project record and checked `main` at `e888525`; the only commit after the previous reviewed baseline was the recorded fresh-build entry. Opened a fresh Chrome tab on the published Clean Trial comparison page, clicked “More”, and pressed Escape. The accessibility tree showed the disclosure closed and focus on its button. This is published v0.2.6 evidence only. The available browser surface did not provide viewport emulation, console logs or DevTools request capture.

**Still open:** Candidate responsive geometry and outer-menu behavior, automatic failed-script request capture, Preview compilation, motion and custom-animation checks, broader icon geometry, physical-device and human screen-reader checks, physical-display DPR 2×/3×, and cloned upgrade/rollback. No new defect was demonstrated.

**Needs Michael:** Review local commits and arrange a Preview route plus human/device and cloned-release environments when convenient. New candidate fixes and checks remain pending acceptance.

**Next useful action:** With a usable Chrome inspection surface, finish candidate layout, motion, icon and runtime checks on the authorised staging fixture, preserving its draft and cleanup state.

## 14 October 2026 — Brief #12 fresh-build verification — Codex (night shift)

**Changed (R-095, R-155):** No source, release, Library or Webflow content changed. Freshly built delivery checks passed across maintained source and generated forms.

**Outputs:** Updated the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-095/R-155 evidence. No staging publication, Library sharing or release occurred.

**Checked how:** At `fb78438`, `npm run test:built` passed 48/48 across source, dist, minified and Embed deliveries. The runner restored all 12 generated files; `git diff --exit-code` over the generated paths, `git diff --check` and `git status` confirmed no generated or unrelated changes. This verifies freshly built local candidate bytes, not immutable v0.2.6 runtime behavior or Webflow Preview.

**Still open:** The browser did not expose the automatic failed-script request entry. Webflow Preview still reports its earlier compilation error. Human screen-reader/physical-device checks, physical-display DPR 2×/3× icon checks and cloned upgrade/rollback need environments or release prerequisites not available here. No new defect was demonstrated.

**Needs Michael:** Review the local commits when convenient. Candidate fixes and checks remain pending acceptance.

**Next useful action:** Arrange a working Preview route and suitable human/device and cloned-release environments, then complete those checks before deciding on a new release.

## 14 October 2026 — Brief #12 fresh-build and browser follow-up — Codex (night shift)

**Changed (R-095, R-155):** No source, release, Library or Webflow content changed. I reran the fresh-build gate. Maintained source tests passed, but 14 checks against the committed v0.2.6 deliveries failed where those immutable files lack newer local fixes. I restored all generated files to the pre-run `959485b` bytes.

**Outputs:** Updated the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-095/R-155 evidence. No publication, sharing or release occurred.

**Checked how:** `npm run test:built` completed with 34 passes and 14 failures across source, dist, minified and Embed. The failures are the existing breakpoint timer/focus and missing-CSS fixes intentionally absent from immutable v0.2.6 deliveries; this run does not establish a passing delivery gate. The runner had been interrupted on an earlier invocation, so I restored the 12 generated files from the clean starting commit and verified `git diff --exit-code HEAD --` across every generated path. A fresh Chrome tab showed the published Clean Trial desktop navigation tree; this adds no candidate evidence and I closed the tab. No Webflow content changed. The requested project-docs skill v0.3+ file was not present in the declared `.codex/skills` or `.agents/skills` roots, so I followed the repository instructions directly.

**Still open:** Candidate responsive and browser interaction checks remain blocked pending an isolated staging route; Boss still shows Michael’s earlier whole-site publication question unanswered. Preview compilation, motion/custom-animation, icon geometry, human screen-reader/device checks and cloned upgrade/rollback remain open. Earlier fallback behavior is verified on staging, but the automatic missing-script request was not captured in DevTools.

**Needs Michael:** Review the local work; provide an isolated, backed-up staging route when available. Do not publish Clean Trial sitewide while unrelated draft pages are pending.

**Next useful action:** Run candidate rendering and behavior checks on an isolated staging route; then rerun `npm run test:built` after the exact committed delivery expectations have been deliberately resolved.

## 14 October 2026 — Brief #12 responsive and interaction follow-up — Codex (night shift)

**Changed (R-095, R-155):** No code, Webflow content, Library item or release changed. Rendered checks on the published Clean Trial comparison now cover responsive widths and outer-menu interactions.

**Outputs:** Updated the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-095/R-155 evidence. No staging publication or Library sharing occurred.

**Checked how:** Verified `main` at `eb7df0f`, with the tree clean before work. In a fresh Chrome tab on the published `Unlink Fallback Isolation` page, viewport widths 2,048, 1,280, 992, 991, 820, 768, 767, 480, 393 and 320px at 900px height had zero horizontal document overflow. The outer trigger was hidden at desktop and visible at the collapse widths. At 320×568, the open 304×496px panel fit the viewport and its 585px content scrolled internally. Real browser keyboard input passed Tab/Shift-Tab, Space, Enter, nested Escape and outer Escape with focus restoration. Pointer open and outside click closed the panel; selecting Home navigated and left it closed. Browser-reported DPR was 1, and the console had no warnings or errors. These are published v0.2.6 results, not candidate-Lite, physical-display or screen-reader evidence. The temporary viewport was reset and the tab closed. Webflow readback confirms Clean Trial has no custom domains and its last publication remains the earlier 22:18:18 cleanup; no Webflow change was made.

**Still open:** Source-candidate rendering and exact missing-script request capture; reduced-motion/custom-animation and icon visuals; Preview compilation; human screen-reader/device checks; cloned upgrade/rollback. The available published fixture uses v0.2.6. The candidate probe is an empty draft and prior page-only publication failed; full-site publication risks unrelated pending pages.

**Needs Michael:** Review and push the local commits when convenient. All newer fixes and verification remain pending acceptance.

**Next useful action:** Provide an isolated staging route or equivalent approved preview for the local source candidate, then run the same responsive and interaction checks against it.

**Handoff:** Continue from this entry and the final Brief #12 section in the local test record. The fresh Chrome tab is closed; no Webflow content changed. Do not publish the Clean Trial site as a whole to reach the candidate probe: four unrelated draft pages were pending in the last readback. Use a separately isolated, backed-up staging fixture or wait for Michael's answer to the scope question in Boss.

## 14 October 2026 — Brief #12 fresh-build and rendered follow-up — Codex (night shift)

**Changed (R-095, R-155):** No source, generated release, Library or Webflow content changed. A fresh source build passed all 48 checks and restored its generated outputs. On the existing published Clean Trial page, the nested “More” menu closed with Escape and returned focus to its trigger.

**Outputs:** Extended the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and roadmap evidence. No staging publication, Library sharing or release occurred.

**Checked how:** `npm run test:built` passed 48/48 across source, dist, minified and Embed; all 12 generated files were restored. `git diff --check` passed and the working tree was clean after the build. In a fresh Chrome tab, a real click opened the published nested menu and Escape closed it with focus on “More”. Rendered readback at 2,044 × 1,131 CSS px reported DPR 1, zero document overflow, a full-width panel container and the outer collapsed trigger hidden at this wide size. Chrome's captured console had no warnings or errors. These are published v0.2.6 observations, not candidate-Lite geometry or physical-display DPR evidence.

**Still open:** Source-candidate responsive geometry and outer-panel close behavior; browser-captured missing-script request; Preview compilation; reduced-motion and custom-animation integration; icon geometry across line counts/thicknesses/gaps and DPR; genuine screen-reader/device checks; and cloned upgrade/rollback.

**Needs Michael:** Review the local commits when convenient. New local fixes and this evidence remain pending acceptance.

**Next useful action:** Use a Chrome session with responsive viewport controls to check the source-derived candidate across collapse boundaries and layouts, then test its backdrop, outside and link closing. Keep new work on authorised test/staging fixtures.

## 14 October 2026 — Brief #12 browser-control follow-up — Codex (night shift)

**Changed (R-095, R-155):** No code, Webflow source, Library resource, staging page or release file changed. This session did not repeat checks already recorded in the Brief #12 test history.

**Outputs:** None. The published Clean Trial comparison page rendered in a fresh Chrome tab; the tab was closed after inspection.

**Checked how:** Confirmed `main` at `a467f90` and a clean tree before this entry. Chrome's computer-use surface returned the published page accessibility tree and a 2,044 × 1,131 screenshot of the full desktop navigation. It exposed no responsive viewport emulation or page-script inspection; the DevTools shortcut exposed neither. This is published v0.2.6 visual evidence only, not a Lite candidate check. A temporary built-in HTTP server for the local demo was denied permission to bind localhost, so no local candidate render was attempted through `file://` or another route. The staging tab was closed and absent from the browser tab list afterward.

**Still open:** Candidate responsive layout, panel scrolling/containment and outer backdrop/outside/link closing need a browser session with viewport controls and page inspection. This environment also needs to allow a localhost server before the maintained local demo can be rendered. Prior records cover local candidate resize/focus and icon emulation; they do not provide physical-display or human screen-reader evidence. Preview compilation and cloned upgrade/rollback also remain unresolved.

**Needs Michael:** Review and push local commits when convenient. No new acceptance was recorded.

**Next useful action:** Continue the source-candidate render matrix in a Chrome session that exposes responsive viewport and page inspection controls, or with an approved local HTTP preview available. Leave the Clean Trial fixture unchanged until then.

**Handoff:** Read this entry, then the Brief #12 test record and R-095/R-155. Clean Trial remains the published v0.2.6 comparison; no staging or Library mutation was made in this session.

## 14 October 2026 — Brief #12 missing-script fallback and cleanup — Codex (night shift)

**Changed (R-095, R-155):** The backed-up Clean Trial probe temporarily hosted a clearly labelled Details/Summary fallback with maintained candidate CSS and a deliberately missing JavaScript URL. The native menu opened and closed; no component JavaScript ran. The page, page code, temporary styles and published route have been restored or removed.

**Outputs:** Updated the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-095/R-155 evidence. No source, released asset, Library resource or consumer changed.

**Checked how:** On `SB Unlink Clean Trial` page `SB Lite Preview Compiler Probe` (`6acfd482072d7417c8ae9149`), Designer readback confirmed the probe structure and `/__brief12-candidate-js-unavailable__.js` footer URL. The temporary WHTML root was `410f6f05-7d04-7d56-96c8-3cb570dca2cd`; its temporary style classes were `brief12-js-failure`, `brief12-nav`, `brief12-inner`, `brief12-menu` and `brief12-panel`. The published staging page showed the labelled Details trigger. Space opened it, Tab reached the first link, Shift-Tab returned to the trigger, and Enter closed it. Direct HTTPS navigation to the missing script path returned Webflow's 404 page. Chrome's current control did not expose the automatic page-load request in DevTools, so that request entry is not claimed. Cleanup readback showed Body only, blank head/footer code, `draft: true` and no `brief12-*` style classes. Clean Trial was published to its Webflow subdomain only at 22:14:49, 22:15:56 and 22:18:18 UTC; `customDomains` remained empty, and the temporary route returned 404 after the final cleanup publish. The reused Chrome tab is restored to `Unlink Fallback Isolation`.

**Still open:** Source-candidate responsive geometry and outer-menu closing; reduced-motion/custom-animation; icon visuals at DPR 1×/2×/3×; actual screen-reader/device checks; Webflow Preview; and cloned upgrade/rollback. No new defect was demonstrated.

**Needs Michael:** Review and push local commits when convenient. New source fixes and these verification results remain pending acceptance.

**Next useful action:** With DevTools request/console access available, confirm the automatic failed-script entry, then continue candidate responsive and close-behaviour checks. Keep the local fixes unreleased and the product name decision open.

## 14 October 2026 — Brief #12 candidate JavaScript request attempt — Codex (night shift)

**Changed (R-095, R-155):** No source or release files changed. A clearly labelled temporary candidate was added to the backed-up Clean Trial probe with maintained candidate CSS and a one-off missing JavaScript URL. The probe has been restored to an empty draft and its temporary staging route removed.

**Outputs:** Updated the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-095/R-155 evidence. No Library share, consumer update or release occurred.

**Checked how:** `npm run test:built` passed 48/48; its runner restored all 12 generated files, and an explicit generated-file diff and `git diff --check` passed. Webflow readback showed the labelled Details/Summary and sibling links, maintained candidate CSS and a footer script URL at `/__brief12-candidate-js-unavailable__.js`. Published to the Clean Trial Webflow subdomain only; Chrome rendered the temporary label and native trigger. Chrome input timed out before I could open the trigger or inspect its network request/console, so the failed request and fallback behavior are not claimed. Cleanup readback showed zero matches for the temporary root, blank head/footer code and `draft: true`; cleanup publication completed and Chrome confirmed the temporary route returns 404. Final site readback has no custom domains.

**Still open:** Confirm the candidate script request failure and native Details behavior in Chrome; source-candidate responsive layouts and close behavior; reduced-motion/custom-animation; icon visuals at DPR 1×/2×/3×; human screen-reader/device checks; Webflow Preview; and cloned upgrade/rollback. No new defect was demonstrated.

**Needs Michael:** Review newer local changes when convenient. The local tracking ref `origin/main` still points to `07de2eb`; this run did not access or change a remote.

**Next useful action:** Use the Clean Trial probe with DevTools open to observe the failed candidate script request and operate the native trigger, then continue the source-candidate viewport checks.

## 14 October 2026 — Brief #12 fresh-build and staging follow-up — Codex (night shift)

**Changed (R-095, R-155):** No source, release, Library or Webflow content changed. The generated-delivery checks pass, and the published Clean Trial page still supports Escape closing its nested “More” disclosure with focus returned to the trigger.

**Outputs:** Added the check details to the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and updated R-095/R-155 evidence in [ROADMAP.md](ROADMAP.md).

**Checked how:** `npm run test:built` passed 48/48 across source, dist, minified and Embed. The runner restored all 12 generated files. Chrome rendered the published `Unlink Fallback Isolation` page at a wide desktop view; a real browser click opened “More”, and Escape closed it with focus on the same button. This is a published v0.2.6 nested-disclosure check, not source-candidate geometry or outer-menu close evidence. Webflow readback confirms the candidate probe is Body-only and still `draft: true`; Clean Trial reports `customDomains: []` and its prior publication timestamp. No Webflow changes or publication occurred. The temporary Chrome tab was closed.

**Still open:** Source-candidate layouts and collapse boundaries, candidate JavaScript network failure, backdrop/outside/link closing, reduced-motion and custom-animation integration, rendered icon geometry at DPR 1×/2×/3×, and human screen-reader/physical-device checks. Webflow Preview remains blocked by its recorded compilation error. No cloned upgrade/rollback fixture or suitable human screen-reader session is available.

**Needs Michael:** Review and push local commits when convenient. The newer source fixes and verification remain pending acceptance; the product name still blocks the later class migration and Lite publication.

**Next useful action:** Use Chrome DevTools on the backed-up Clean Trial fixture to block a candidate script request and set responsive viewport widths. Verify the panel and links at collapse boundaries, then test backdrop, outside and link closing. The current browser control allowed page rendering and input but did not expose DevTools viewport or request-blocking controls. Leave the probe and other fixtures untouched until the structural test setup is verified.

## 14 October 2026 — Brief #12 native fallback verification — Codex (night shift)

**Changed (R-095, R-155):** No source, release, Library or consumer files changed. The temporary no-JavaScript candidate now passes the native Details open/close check on the authorised staging site.

**Outputs:** [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md); temporary Webflow changes on `SB Unlink Clean Trial` page `SB Lite Preview Compiler Probe` were fully restored.

**Checked how:** With maintained candidate CSS retained and no candidate JavaScript in the fixture, rendered Chrome showed the labelled trigger and links. Space opened it and Enter closed it. With it open, Tab focused the first link and Shift-Tab returned to the trigger. A focused follow-up confirmed Tab after closing did not focus either navigation link; a refreshed accessibility tree then omitted the links. Designer readback confirmed the native `details`/`summary` trigger is a sibling of the navigation panel, matching the maintained CSS fallback selector. This did not simulate a failed candidate JavaScript network request, and no console capture was available.

The temporary WHTML roots were `6eeb3434-ba70-5330-f46d-b58985adb3b2` and `1fcfa9b3-8cbe-89a6-4a09-a5e120571f33`. Both were removed, page head/footer code restored to blank and the probe restored to `draft: true`. Final Designer readback showed Body only and blank code blocks. I published Clean Trial to its Webflow subdomain only for the check and cleanup. Final site readback shows `customDomains: []` and publication at `2026-10-14T21:53:10.007Z`; Chrome confirmed the temporary route returns 404. No Library sharing/update or consumer change occurred. The existing Clean Trial tab was returned to its starting page; no new browser tab was opened.

**Still open:** Source-candidate geometry across layouts and breakpoints, keyboard/pointer closing beyond native Details, reduced-motion/custom-animation integration, visual icon checks at DPR 1×/2×/3×, human screen-reader/device checks and cloned upgrade/rollback. Existing evidence for the published v0.2.6 Tablet fixture is recorded below and was not repeated.

**Needs Michael:** Review and push local commits. New source fixes remain unreleased and pending acceptance; naming still blocks the later class migration and Lite publication.

**Next useful action:** Test whether closed fallback links can receive Tab focus in a rendered candidate, then resume candidate responsive and close-behavior checks. Keep all changes on test fixtures and staging only.

## 14 October 2026 — Lite verification continuation — Codex (night shift)

**Changed (R-095, R-155):** No source or release files changed. I tested the
no-runtime candidate on the backed-up Clean Trial probe, then checked the
existing published Tablet-collapse fixture at responsive widths.

**Outputs:** [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md).

**Checked how:** `npm run test:built` passed 48/48 across source, freshly built
dist, minified and Embed deliveries. The runner restored all 12 generated
files; an explicit diff of those paths was empty. The published
`Unlink Fallback Isolation` page stayed within its viewport at 1,280, 992,
991, 820, 768, 767, 480, 479, 393 and 320 CSS px; document horizontal
overflow was zero at each width. At 393×852, the open panel was 377×543px and
contained; the browser reported DPR 1. Pointer open, Tab/Shift-Tab, Space,
Enter, nested Escape and outer Escape with focus return passed. This page has
the published v0.2.6 runtime; these checks do not verify the source candidate.

On `SB Unlink Clean Trial` page `SB Lite Preview Compiler Probe`
(`6acfd482072d7417c8ae9149`), I inserted a clearly labelled temporary WHTML
candidate (root element `9f478d5c-721e-a021-3bda-ca9a1ddf3574`), added
maintained source CSS and temporary fixture styles to page head code, and
temporarily changed the page from draft to publishable for staging. The
candidate omitted JavaScript. Designer readback showed native Details and
Summary structure, but published Chrome showed only the fixture label, brand
and test note; the trigger and navigation links were absent from the
accessibility tree, and Tab reached only the brand link. The fallback result
is therefore inconclusive. I removed that WHTML element, restored blank page
head/footer code, returned the probe to `draft: true`, and republished Clean
Trial to its Webflow subdomain. Readback showed Body only, no custom domains,
and the temporary route returned 404. The temporary publication was
21:32:28 UTC and cleanup publication was 21:33:35 UTC. No Library share,
consumer update, production-domain publication or release occurred.

**Still open:** Why the candidate trigger and links were absent in the
published render; the candidate no-runtime test; backdrop/outside/link close
on the candidate; other rendered layouts; reduced-motion/custom-animation
integration; icon visuals at physical DPR 2×/3×; human screen-reader/device
checks; and cloned upgrade/rollback. The backdrop click on the existing page
was denied by Chrome because the attempted target resolved to Instagram, so I
stopped that check. Candidate console output was not captured. The existing
fixture's console had no warnings or errors at its initial desktop read.

**Needs Michael:** Review and push the local commits. Product naming still
precedes the later class migration and Lite publication. Human screen-reader
and physical-device evidence needs a person using those devices.

**Next useful action:** Inspect the temporary probe render through supported
Designer and Chrome readback, then rerun the no-runtime case once the native
trigger is visible. Keep all new work pending Michael's acceptance.

## 14 October 2026 — Source and fixture readback; browser gate — Codex (night shift)

**Changed (R-095, R-155):** No source, Library, consumer or site content changed. Read-only Webflow MCP comparison covered the Library source, linked `/demo`, dedicated Smashburger staging Home, and the existing Clean Trial unlinked fixture.

**Outputs:** Additional evidence in the [Brief #12 test record](webflow/lite-preparation-local-tests-2026-10-14.md) and [ROADMAP.md](ROADMAP.md).

**Checked how:** Source, linked demo and dedicated staging instance each read back 60 component properties with matching settings; only nine icon asset IDs differed between source and destination. Asset readback confirmed matching icon names and sizes, with destination-local IDs shared by the linked demo and dedicated Home. The unlinked fixture read back 85 nodes, 27 navigation class variants, nine images, two Embeds, and its original Tablet-collapse and candidate attributes. These are Designer source/property reads, not Canvas, Preview or rendered-page checks. A new Chrome tab for the Smashburger staging origin was blocked by the browser's origin approval gate; the unused tab was closed. No alternate surface was used.

**Still open:** Chrome rendered checks across the Smashburger layouts and linked instance; candidate no-runtime fallback; Preview compilation; backdrop/outside/link closing; motion and custom-animation integration; physical DPR 2×/3×; human screen-reader/device checks; and cloned upgrade/rollback. The additional Chrome check could not proceed because of the origin approval gate.

**Needs Michael:** Review the local commits and resume the blocked Chrome staging checks when browser origin approval is available.

**Next useful action:** You: enable the Smashburger staging origin in Chrome's approval controls, then continue the rendered layout and close-behaviour checks. Keep the temporary candidate probe cleaned up and draft until its trigger renders correctly.

**Handoff:** Current branch `main`; no source or Webflow changes remain uncommitted. The existing Chrome denial is a real browser permission boundary; do not retry through another surface. Candidate probe is empty/draft and its staging route is 404. SB Test Four and Navbar Light remain untouched. New verification remains pending Michael's acceptance.

## 14 October 2026 — Brief #12 browser-session handoff — Codex (night shift)

**Changed (R-095, R-155):** No source, release, Library, Webflow or browser
content changed. This session confirmed the recorded verification state and
found that the available browser-control connection cannot attach to the
existing Clean Trial staging tabs: their IDs belong to another Chrome browser
session.

**Outputs:** No new test evidence. The previous candidate cleanup and local
build evidence remain recorded above and in the [test record](webflow/lite-preparation-local-tests-2026-10-14.md).

**Checked how:** `git --no-optional-locks status` was clean at `749cb8a` on
`main`; `git log 749cb8a..HEAD` was empty. The current Chrome inventory showed
the existing staging tabs, but browser control refused to bind to their
session. No new tab was opened and no alternate browser surface was used. The
earlier origin approval denial remains recorded in the test record.

**Still open:** Candidate no-runtime fallback, broader rendered layouts and
closing behavior, motion integration, icon appearance at higher display
density, human screen-reader/device checks, and cloned upgrade/rollback.
These remain open because the browser session/origin gate prevents the needed
rendered checks. No new defect was demonstrated, so no source fix or repeated
test was warranted.

**Needs Michael:** Restore a Chrome browser-control session that can access
the already-authorised SmashBurger staging origin, or approve that origin in
Chrome. Review the local commits; no push was made.

**Next useful action:** You: make the staging tab available to the browser
control session, then resume the uncompleted rendered checks without repeating
the already-recorded Tablet fixture checks.

**Handoff:** Resume from this entry and the final Brief #12 sections in the
[test record](webflow/lite-preparation-local-tests-2026-10-14.md). The prior
candidate is cleaned up and draft. Do not revisit the earlier passing
Tablet-collapse matrix, SB Test Four, or Navbar Light. New work remains pending
Michael's acceptance.

## 14 October 2026 — Rendered viewport resize and focus hardening — Codex

**Changed (R-095, R-155):** Added a maintained-source fix and regression test
for focus remaining inside desktop links while resizing into the collapsed
mobile layout. The breakpoint callback now distinguishes its initial call from
a `MediaQueryListEvent` and returns focus to the trigger before making the
panel inert/hidden. The opening/closing timer fix remains local and unreleased;
v0.2.6 release files were not changed.

**Outputs:** `src/navbar-light.js`, `tests/runtime-delivery.test.js`, R-095/R-155
notes and [rendered test record](webflow/lite-preparation-local-tests-2026-10-14.md).

**Checked how:** On the backed-up Clean Trial staging fixture, Chrome DevTools
responsive emulation at 800×852 CSS px used real Space input to open and close,
then resized to 1200×852 during each animation. After 700 ms, the timer-fix
candidate exposed all three desktop links in Chrome's accessibility tree and
Tab reached the first link in both directions. The unchanged v0.2.6 page
reproduced the race: desktop links were absent after the old timer. A second,
fresh source-derived temporary candidate passed a 1200→800 resize with focus on
a desktop link: focus returned to the trigger before the panel was hidden, and
the page had no console messages at that check. These are rendered-browser,
keyboard-event and accessibility-tree checks using emulated CSS viewport
resizing, not physical-device or human screen-reader evidence. `npm test` passed
85 tests (70 pass, 15 expected TODO demonstrations against unchanged v0.2.6
outputs); `npm run check` passed; `npm run test:built` passed 48/48 across
source and fresh deliveries. The build runner restored all 12 generated files,
confirmed by an empty diff for those paths.

The temporary candidate Embed was removed through Designer; readback showed
Body only and `isDraft: true`. Clean Trial was republished to its Webflow
subdomain only (`customDomains: []`); the temporary route returned 404. No
Library share/update or release was made. No other pages, SB Test Four,
Navbar Light, released files or consumers were changed.

**Still open:** Candidate JavaScript-asset failure, broader responsive staging
geometry, Webflow Preview (compiler error), genuine screen-reader/physical-device
checks, physical DPR 2×/3× evidence and cloned upgrade/rollback. Product naming,
class migration and Lite publication remain deferred.

**Needs Michael:** Review and push local commits; choose a product name before
the later class migration/Lite-publication gate.

**Next useful action:** Run candidate JavaScript-failure and responsive-layout
checks in the rendered staging fixture, retaining the same temporary-candidate
and cleanup controls.

**Handoff:** The candidate probe is empty/draft and its route is absent. Read the
new rendered-browser section of the local test record before resuming. Chrome
blocked a local `file://` candidate URL under its HTTP(S)-only security policy;
the same file-based check was not attempted through another browser surface.

## 14 October 2026 — Staging publication and Chrome verification — Codex

**Changed (R-095, R-155):** Published SB Unlink Clean Trial, Smashburger and
MWP Component Library to their Webflow staging subdomains only, under Michael's
explicit authority. No custom domains, Library share or candidate asset update
was made. No source or release file changed.

**Outputs:** Updated [local test record](webflow/lite-preparation-local-tests-2026-10-14.md)
and R-095/R-155 evidence in [ROADMAP.md](ROADMAP.md).

**Checked how:** Webflow MCP readback confirmed all three staging publications
and no custom domains. The Clean Trial site has six pages; its four audit/probe
pages remain `draft: true`, and the probe route returns 404. Chrome rendered
the Smashburger and MWP Component Library home pages and Clean Trial's published
Unlink Fallback Isolation page. On Smashburger, real browser Space closed and
Enter reopened the nested More disclosure while focus remained on its button.
The staging accessibility tree exposed the site navigation links. This is
rendered published-page and browser-keyboard evidence, not a screen-reader or
physical-device check. `npm run test:built` passed 44/44 and restored all 12
generated files; `git status` and generated-file diff checks were clean.

**Still open:** Candidate source runtime and asset-failure behavior on Webflow
Preview/staging; the fixed resize race on a rendered candidate; DPR 2×/3× and
physical-display icon evidence; human assistive-technology/device checks; and
cloned upgrade/rollback checks. Preview remains blocked by Webflow's
`CompilationError: Invalid source code`; isolated page publishing remains
unsupported for the probe.

**Needs Michael:** Review and push local commits. Product naming remains needed
for later class migration and Lite publication.

**Next useful action:** Diagnose or bypass the Preview compiler issue through a
reversible candidate fixture, then run the fixed source candidate in Chrome.

**Handoff:** Test sites are published only on their Webflow staging subdomains.
The probe stays an empty draft. SB Test Four and the Navbar Light test page were
not touched. Do not share an update or change a consumer until a recoverable
candidate and consumer backup are confirmed.

## 14 October 2026 — Rendered staging candidate and keyboard follow-up — Codex

**Changed (R-095, R-155):** Verified both breakpoint-timer race directions with
the freshly generated source candidate in a temporary, clearly labelled Clean
Trial staging fixture. Also checked nested submenu keyboard focus and Escape on
the published SmashBurger staging home. No release file, Library share or
consumer update changed.

**Outputs:** Added the browser and cleanup evidence to the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md)
and R-095/R-155 in [ROADMAP.md](ROADMAP.md).

**Checked how:** At `be3fc87`, `npm run test:built` passed 44/44 across source,
freshly built dist, minified and Embed outputs. The runner restored all 12
generated files; explicit generated-file diff, `git diff --check` and
`git --no-optional-locks status` were clean. On Clean Trial, the source-built
candidate passed opening and closing races in rendered Chrome after 400 ms:
the component remained expanded, the panel visible, `aria-hidden=false`,
`inert=false`, and both desktop links visible and enabled. Chrome reported
2060 CSS px and DPR 1. The fixture dispatched a synthetic Tablet
`matchMedia` change, so this proves browser runtime/timer behavior in the staged
candidate, not a physical viewport resize. Afterward I removed the Embed in
Designer, read back only the Body element, returned the page to `draft: true`,
republished Clean Trial to its Webflow subdomain, and verified the temporary
route returned 404; `customDomains` remained empty. On the published SmashBurger
home, Tab entered the More submenu and Shift-Tab returned to its trigger;
Escape collapsed it and left focus on the trigger. A pointer click on blank
page space did not collapse this separate nested More disclosure; this is not
evidence about Navbar Light's outer panel close behavior. No physical
screen-reader or device test was performed.

**Still open:** A candidate test driven by an actual browser viewport resize;
candidate JS-asset failure and Webflow Preview; narrower/wider live responsive
geometry, backdrop and overflow checks; physical DPR 2×/3× evidence; human
assistive-technology/device checks; and cloned upgrade/rollback. Webflow Preview
still reports `CompilationError: Invalid source code`.

**Needs Michael:** Review and push local commits. Product naming remains needed
for the later class migration and Lite publication.

**Next useful action:** Run the candidate through a real browser viewport
collapse-boundary change in the staging fixture, then continue live responsive
and failure-fallback checks.

**Handoff:** The candidate Embed is removed, the probe is empty and draft, and
Clean Trial's staging route is absent after republishing. The three prior site
publications remain on their Webflow subdomains only. SB Test Four and the
Navbar Light page were not touched.

## 14 October 2026 — Post-restart verification — Codex

**Changed (R-095, R-155):** Repeated the candidate-build delivery suite after
the CSS-failure hardening commit; confirmed Webflow MCP read/write access on the
backed-up test project; and tried the candidate Embed in Designer Preview. The
Embed was removed after Preview failed. No staging publication changed.

**Outputs:** Candidate Preview failure, page-only publish rejection and cleanup
evidence in the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md).

**Checked how:** At `44e4ad6`, `npm run test:built` passed 44/44 across fresh
source/dist/minified/Embed outputs and restored all 12 generated files. Read-only
Webflow `list_sites`, `get_site` and Designer current-page/current-mode calls
first succeeded after the restart. In the empty draft probe, a clearly labelled
source-candidate Embed was written and read back. Designer Preview showed only
the native Menu summary, without its candidate links; DevTools showed
`CompilationError: Invalid source code` and an uncaught rejection. I removed the
Embed, read back only the Body element, and confirmed the probe remains a draft.
A page-only staging publish request returned `Bad Request: Invalid parameter:
pageId`. The site has four other pending draft pages, so I did not fall back to
a full-site publish. Site metadata still reports its existing 13 October
publication. This provides candidate Designer Preview failure evidence, not
candidate staging runtime evidence.

**Still open:** Candidate Preview remains blocked by Webflow's compiler error;
candidate staging runtime/asset-failure checks await a safe isolated publish
route or Michael's decision on full-site staging scope. Human/device and cloned
rollback checks remain open.

**Needs Michael:** Decide whether to authorise a full-site staging publish of
Clean Trial, which will also publish four other pending draft pages, or wait
for an isolated page-publish/Preview path.

**Next useful action:** Follow Michael's staging-scope decision; if full-site
publish is not authorised, wait for Webflow to support isolated page publishing
or resolve Preview compilation before running the fresh candidate.

**Handoff:** The Designer remains on SB Unlink Clean Trial Home in Design mode.
Do not touch SB Test Four or refresh the Navbar Light test page.

## 14 October 2026 — Source candidate stylesheet-failure hardening — Codex

**Changed (R-095, R-155):** Fixed a demonstrated source-candidate failure in
which JavaScript hid and inerted the menu panel after the component stylesheet
failed. The runtime now enables itself only when its stylesheet readiness
marker is present, leaving native menu content accessible when CSS is missing.
This remains local and unreleased; immutable v0.2.6 deliveries and URLs were
preserved.

**Outputs:** Runtime/CSS readiness marker, a fresh-build regression across
source/dist/minified/Embed, and the dated [local test record](webflow/lite-preparation-local-tests-2026-10-14.md).

**Checked how:** `npm test` passed 69 tests with 12 expected TODO cases: nine
demonstrate the known v0.2.6 resize-timer defect, and three show the new CSS
failure fix is not in the immutable v0.2.6 generated deliveries. `npm run
test:built` passed 44/44 on fresh outputs and restored all 12 generated files;
restoration was checked byte-for-byte for the two temporary Webflow/demo files
used in the rendered follow-up. `npm run check` and `git diff --check` passed.
A fresh source-derived local browser candidate loaded while its stylesheet was
deliberately missing: DevTools reported `ERR_FILE_NOT_FOUND`, while the menu
remained unenhanced, its panel had no `aria-hidden` or `inert`, and all 14 links
remained in the accessibility tree; the first link had `tabIndex=0`. DevTools responsive
width was set to 393, but the page reported `innerWidth=634`; this check does
not establish narrow-layout geometry. This was local rendered-browser evidence,
not Webflow Preview or published candidate evidence.

**Still open:** Candidate CSS/JavaScript failure checks in Webflow Preview or
staging; Preview's custom-code compilation error; physical-device, human
screen-reader, touch, actual OS reduced-motion and cloned upgrade/rollback
checks. The CSS fallback's narrow visual layout remains unverified.

**Needs Michael:** Review and push the pending local commits; no product decision
is needed.

**Next useful action:** Diagnose the Webflow Preview compiler failure, then run
the fresh candidate in a recoverable Webflow fixture and verify cleanup. Continue
the device/accessibility checks only where a suitable human/device environment
exists.

**Handoff:** Designer remains on the SB Unlink Clean Trial Home Canvas. The
published fallback-isolation tab is restored at 1280px with the CSS block rule
removed and the pre-existing JavaScript rule disabled. Temporary local HTML and
generated outputs were removed/restored. The empty Preview probe is unpublished
and retained. Do not touch SB Test Four or refresh the Navbar Light test page.

## 14 October 2026 — Webflow Preview fallback continuation — Codex

**Changed (R-095, R-155):** Recorded the read-only Designer Canvas/Preview
comparison and a repeated custom-code Preview compilation failure on two pages,
then on a new empty draft probe page. Verified the published v0.2.6 CSS and
JavaScript failure fallbacks on the backed-up staging fixture using Chrome
request blocking. Recorded that the Designer MCP bridge is available again,
while the scripts readback route still fails. No site content, Library item,
or publication was changed.

**Outputs:** This status entry, the [local test record](webflow/lite-preparation-local-tests-2026-10-14.md),
and R-095/R-155 evidence in [ROADMAP.md](ROADMAP.md). The empty probe remains
as an explicitly named, unpublished draft in SB Unlink Clean Trial for follow-up.

**Checked how:** Webflow Data MCP listed the authorised sites and read the
existing linked/unlinked `Unlink Override Verification` fixture. Chrome Designer
Canvas showed the two instances. With Preview custom code enabled, Webflow
remained at “Compiling custom code…” on both `Unlink Override Verification` and
`Unlink Fallback Isolation`; DevTools reported `CompilationError: Invalid source
code` on each. I created the draft `SB Lite Preview Compiler Probe`
(`sb-lite-preview-compiler-probe`, page `6acfd482072d7417c8ae9149`) to distinguish
page content from the site or Preview compiler. Its Canvas body is empty and
both page-level custom-code fields are empty; Preview with custom code enabled
stalled with the same error. With the Preview custom-code toggle temporarily
off on the first page, it rendered; the native Details menu opened/closed and
Tab entered its link order. Restored the toggle to on and returned to Canvas.
This is Preview fallback evidence, not candidate runtime or asset-failure
evidence. Separate published v0.2.6 asset-failure checks are recorded below.
The scripts readback endpoint returned 404 “Custom code
block not found” for site and page scripts, so it did not identify the source.
The error on an empty page rules out that page's elements and page-level code,
but does not distinguish site-wide code from Webflow's Preview compiler. After
Michael restarted the connection, Designer MCP returned the current page (Home)
and mode (design) successfully. The site/page script readback endpoints still
return 404. A local CSS-failure browser harness could not start because the
sandbox denied binding `127.0.0.1:8766` with `EPERM`; I removed it without
bypassing the restriction. Separate Chrome DevTools checks then verified the
published v0.2.6 CSS/JavaScript failure fallbacks; candidate asset failure
remains untested.
`npm test`, `npm run test:built`, `npm run check` and
`git diff --check` were verified earlier; `npm run test:built` was rerun in
this continuation and passed 40/40, restoring all 12 generated files. No
implementation files changed.

**Still open:** Candidate Preview with custom code enabled; separating site-wide
custom code from a Webflow Preview compiler issue; candidate-build asset failures;
all human screen-reader/touch/physical-display checks, full custom icon DPR
combinations, actual OS reduced-motion and upgrade/rollback. Published v0.2.6
CSS/JavaScript failure fallback passed at emulated DPR 2; physical-device evidence
is still absent.

**Needs Michael:** Review/push local commits. No product decision is required.

**Next useful action:** Diagnose the Preview compiler error through the Webflow
site settings or a narrower compiler probe; then run the clearly labelled local
candidate in Preview and verify exact cleanup.

**Handoff:** The empty `SB Lite Preview Compiler Probe` draft remains in SB
Unlink Clean Trial; it has no page elements or page-level custom code and is
unpublished. The separate staging tab was restored to 1280px after the CSS/JS
request-blocking checks; both temporary rules were removed or disabled and the
page reloaded. Designer MCP is responsive again. Do not touch SB Test Four or
refresh the Navbar Light test page.

## 14 October 2026 — Rendered Chrome continuation — Codex

**Changed (R-037, R-095, R-155):** Rendered baseline/candidate tests now run in
Chrome. Added the demo's `--mwp-nav-header-height: 5rem` token after its 80px
panel anchor exceeded a 400px test viewport by 8px with the default 4.5rem
fallback. Added a regression assertion for that fixture contract. The runtime
fix remains local and unreleased; no versioned assets changed.

**Outputs:** `demo/index.html`, `tests/demo.test.js`, the dated [local test
record](webflow/lite-preparation-local-tests-2026-10-14.md), and R-095/R-155
evidence below. Temporary browser fixtures are removed before commit.

**Checked how:** Reproduced opening and closing resize races on the published
v0.2.6 page in the backed-up SB Unlink Clean Trial. A separately labelled,
source-derived local browser candidate passed both races after 350ms, with
desktop links visible, non-inert and focusable. Browser-input Tab, Shift-Tab,
Enter, Space, nested/outer Escape, trigger focus restoration, link/outside and
backdrop closing passed. Responsive width samples covered 320–767px for
mobile-landscape, 479/480px for mobile-portrait, 991/992px for tablet, and
wide desktop. At 320×400 the candidate panel stayed within the viewport, scrolled
its 354px content, and kept document horizontal overflow at zero. Full-width,
left/right drawer and overlay bounds were measured at 393×852 with zero document
overflow. Chrome reduced-motion emulation reduced panel, icon and backdrop
transitions to 0.01ms, then restored normal durations; this was CSS media
emulation, not an OS setting. A script-free fixture opened/closed with native
Details and exposed links to keyboard focus. These are browser UI events, not
physical-keyboard or assistive-technology tests.
`npm test`: 77 tests, 68 passes, nine expected TODO failures in immutable v0.2.6
delivery files. `npm run test:built`: 40/40; all 12 generated files restored and
an independent diff check passed. `npm run check` and `git diff --check` passed.

**Still open:** Candidate Preview with custom code enabled is blocked: the
existing verification page remains at “Compiling custom code…” and Webflow's
Designer console reports `CompilationError: Invalid source code`. The Designer
MCP bridge also remains disconnected. With Preview's custom-code toggle off,
native Details fallback rendered and opened/closed; this disables all Embed code,
so it does not isolate failure of only the JavaScript asset. No page/source data
was changed. The full icon thickness/gap combinations
across all DPR values and physical Retina evidence; actual OS reduced-motion and
custom-animation integration (Chrome CSS emulation passed); CSS/CDN asset-failure
variants beyond the script-free native fallback; real touch, VoiceOver/NVDA and
cloned upgrade/rollback remain. DPR 2× and 3× icon checks used Chrome device
emulation, not physical displays. No Webflow source change, Library share or
publication was made. The published page checked here still uses pinned v0.2.6
assets, not the candidate.

**Needs Michael:** Review and push local commits. Naming remains the later
class-migration/Lite-publication gate.

**Next useful action:** Diagnose the Preview compilation failure on a disposable
test page; after custom code compiles, run and read back the candidate Preview.

**Handoff:** Read this entry and the rendered-browser section of the test record.
The Clean Trial backup is confirmed by Michael. Keep the candidate local and
temporary; leave SB Test Four, pinned v0.2.6 assets, source Library definitions
and Navbar Light test page unchanged. No refresh or Webflow mutation occurred.

## 14 October 2026 — Focus cancellation regression — Codex

**Changed (R-095, R-155):** Added independent regression coverage proving that a
queued first-link focus is cancelled when opening is interrupted by a resize to
desktop. No runtime implementation change; source already clears that request.
The new fix remains local and unreleased.

**Outputs:** `tests/runtime-delivery.test.js`; updated R-095/R-155 evidence and
[pre-Lite test record](webflow/lite-preparation-local-tests-2026-10-14.md).

**Checked how:** `npm run test:built` passed 40/40 across source and all freshly
generated delivery forms. The runner restored all 12 generated files, and an
independent `git diff --exit-code` on generated paths passed. `npm test` recorded
77 tests, 68 passes and nine expected TODO failures (the opening state, queued
focus and closing state regressions in each immutable v0.2.6 generated form).
Source passed all three. `npm run check`, test syntax and `git diff --check` passed.

**Still open:** Rendered Chrome/browser verification, real keyboard/focus,
responsive geometry, real OS reduced motion, DPR visual checks, Preview and
published runtime, screen readers and upgrade/rollback. Chrome control is still
not exposed in this session; no Webflow backup or fixture was changed.

**Needs Michael:** Review and push local commits. Connect an authorised Chrome
control surface for rendered work; product naming remains the later migration
and publication gate.

**Next useful action:** Add the temporary candidate build to the isolated fixture
after rendered browser control and a recoverable backup are available, then run
the opening/closing resize plus native focus behavior.

**Handoff:** Read this entry and the focus regression section of the test record.
Preserve v0.2.6 bytes/pins, leave SB Test Four alone, and do not publish/share a
temporary same-version candidate. No Webflow mutations were made.

## 14 October 2026 — Continuation test run — Codex

**Changed (R-037, R-095, R-155):** No code or Webflow changes. Repeated the
fresh-build candidate suite and read current source/consumer component metadata
through Webflow Data MCP. The local timer fix remains unreleased and pending;
immutable v0.2.6 assets, pinned URLs and existing content remain unchanged.

**Outputs:** Continued evidence in [pre-Lite test record](webflow/lite-preparation-local-tests-2026-10-14.md) and R-037/R-095/R-155 roadmap notes. No Library update was shared; no page or site was published.

**Checked how:** Reviewed `5824d28..HEAD` (2eda9f3 implementation and 7968cb2 evidence update); `git --no-optional-locks status` was clean. `npm run test:built` passed 36/36 across source and three generated delivery forms; runner restored all 12 generated files and `git diff --exit-code` confirmed exact restoration. Read-only site, page and component calls confirmed the MWP Library's two five-variant source definitions and separate one-Base unlink candidate, plus the linked `SmashBurger CDN` instance on Smashburger `/demo`. These are structured readbacks, not runtime evidence.

**Still open:** Rendered reproduction/fix check, responsive geometry, physical keyboard/touch, no-JS and asset failure, actual reduced motion/custom animation, icon visuals at DPR 1×/2×/3×, Preview/published runtime, screen readers and upgrade/rollback. Chrome control is not exposed in this session; the local-file URL security rejection was not bypassed. No recoverable backup was confirmed for a target fixture, so no structural Webflow test was attempted.

**Additional check:** Read the stored MWP self-contained and CDN source component Embeds. Runtime and Canvas helper/loader values match their committed local files byte for byte, including pinned v0.2.6 loader URLs/SRI. Smashburger `/demo` is linked, but Webflow MCP does not expose Library component internals there. The isolated clean-trial Home and fallback page structures were read without mutation; none of these reads prove Preview, rendering or runtime behavior. Details are in the continuation section of the test record.

**Needs Michael:** Review/push local commits. Make an authorised Chrome control surface available for rendered tests; product naming remains for the later migration/publication gate.

**Next useful action:** Once Chrome control and a fixture backup are available, use a temporary candidate Embed on the isolated test fixture and run the opening/closing resize check first.

**Handoff:** Read this entry and the continuation section of the test record. Keep SB Test Four alone, do not replace v0.2.6 assets or pinned URLs, and do not share/publish a temporary same-version candidate. No Webflow changes were made in this run.

## 14 October 2026 — Brief #11: existing-menu tests and local hardening — Codex (night shift)

**Changed (R-037, R-095, R-155):** Expanded identical runtime checks for maintained
source and exact v0.2.6 unminified/minified/Embed deliveries. Demonstrated a race:
expanding the viewport during opening/closing allowed a pending collapsed timer
to overwrite `expanded` with `open`/`closed`; the closing case hid/inerted desktop
links. Source now cancels that timer and pending focus request on breakpoint
state resets. The new fix is built, verified (local), pending Michael and
unreleased. Existing historical Acceptance remains unchanged. Source: new
regression tests and [full evidence record](webflow/lite-preparation-local-tests-2026-10-14.md).

**Outputs:** `src/navbar-light.js`; `tests/runtime-delivery.test.js` and its
`scripts/runtime-test-fixture.mjs` helper; `npm run test:built` and
`scripts/check-built-runtime.mjs`; test record; ROADMAP evidence and this entry.
Generated v0.2.6 bytes, package version, CDN loader and pinned URLs are unchanged.
Implementation committed locally as `2eda9f3`; this evidence update is a separate local commit. Michael pushes.

**Checked how:** Clean main at 5824d28; reviewed 161b744..HEAD (only Michael's
answers/historical-acceptance docs, no implementation gap). Baseline 41/41 tests,
syntax and `check:dist` passed. Final `npm test`: 73 tests, 67 passes, zero
unexpected failures and six executed TODO failures documenting both known races
in the three immutable v0.2.6 delivery forms (exit 0). Fresh-build suite:
36/36 pass, zero TODOs, including both fixed races in all generated forms, demo
startup and local loader SRI. Build runner restores all 12 generated files;
readback via `git diff --exit-code` confirms restoration. Source/new-file syntax
and `git diff --check` pass. `check:dist` now fails as expected: source contains
an unreleased correction; README explicitly allows source/release drift between
releases. Do not overwrite immutable v0.2.6 to silence it. DOM tests simulate
260 collapse-boundary initialisations, 140 layout/motion opens/closes, 96 icon
token calculations, reduced-motion waits, synthetic Escape/focus, close controls,
repeat init/destroy and CSS-only Always fallback. These are not rendered checks.

**Still open:** Browser rendering, actual Enter/Space/Tab and touch, overflow,
DPR 1×/2×/3× visual convergence, OS/CSS reduced motion, custom GSAP integration,
Webflow source/linked/unlinked/clean-install and Preview/published checks, actual
CDN requests, VoiceOver/NVDA (R-244), and cloned upgrade/rollback (R-115).
Installed sandboxed Chrome exited 134 before opening; browser connector rejected
local file URLs and prohibited circumvention. No workaround was attempted and no
browser viewport/preferences were changed. Detailed actionable checks are in the
test record. Naming still gates migration/publication (D-012/D-013).

**Needs Michael:** Review and push local commits. Arrange authorised rendered
local-browser and current-fixture Webflow/human validation, with backup before
structural work, then authorise a new semantic release for the fix. Decide the
product name when ready; no repeat naming question was raised.

**Open questions (not blocking):** None added. No product/design choice was needed
for the demonstrated local timer fix.

**Next useful action:** Read the test record, reproduce the mid-transition resize
in an authorised rendered browser, and decide the next release before Lite uses
the fixed source. `npm run test:built` is the repeatable local fresh-build check;
`npm test` intentionally continues to expose six v0.2.6 TODO failures.

**Handoff:** Michael/next agent: branch main; no worktree. Source is fixed, release
files are still immutable v0.2.6 and retain the defect. Do not copy a temporary
same-version build's loader/SRI into Webflow. New version/tag/distribution work
needs a separate authorised release. Keep SB Test Four untouched under D-010.
Read the local test record and D-011–D-013 before proceeding. Brief #11 completes
the available local testing/hardening and records all unavailable checks; it does
not accept the new fix or close R-037's rendered matrix.

## 14 October 2026 — Michael’s answers and historical acceptance — Codex

**Changed:** Applied Q-01–Q-07 to the four project docs. D-011 accepts the Lite
boundary (R-177–R-186); D-015 accepts separate mega-menu scope and defers premium
pricing/licensing/backend (R-212, R-215–R-224); D-016 accepts the manual settings
snapshot as a prototype with a muted “Infrastructure and settings” label (R-165).
The label is direction only, not an implemented change. D-014 and R-187–R-214
remain deferred until Lite works. Appended Q-06 to settled D-010 without rewriting
its original record: R-160 stays a historical defect; leave SB Test Four alone and
verify fresh installs in current test projects. D-012/D-013 remain Proposed while
Michael decides the product name (R-119–R-128). Nothing is deployed on a live
domain yet, so the old repo’s CDN compatibility role matters less; no repository
change is authorised. Source: Michael’s explicit answers in this session.

**Historical acceptance — Michael, 14 October 2026:** Applied his standing rule to
183 built roadmap items supported by pre-today release or use records, including
the v0.2.6 release work. Each item now says `accepted (historical)` and cites an
acceptance basis. This applies Michael’s rule, not agent sign-off. 83 items remain
pending: 66 not built and 17 built. Of those 17, four are newer work, four are
unreleased candidate work, two are prototypes, and seven have unclear qualifying
release/use evidence. The unclear count is seven; no item-by-item questions raised.
Evidence fields and States are unchanged. Historical acceptance of superseded
milestones does not revive them. Sources: project-docs v0.3 Historical acceptance;
Michael’s instruction in this session; ROADMAP acceptance-basis links to the POC,
Canvas fixture and v0.2.4/v0.2.6 release records.

**Outputs:** Updated SCOPE.md, DECISIONS.md, ROADMAP.md and STATUS.md only. Local
commit requested: `Apply Michael's answers and historical acceptance`.

**Checked how:** Clean main baseline at 161b744. Reviewed c808ca4..HEAD: 770bcdf
contains the retrofit and 161b744 its whitespace fix; no intervening implementation
gap. Compared all 266 roadmap IDs/titles/order, State and Evidence fields against
HEAD; checked Acceptance totals, per-item sources, retained pending candidates,
prototypes and newer work, decision statuses, local Markdown file links and
`git diff --check`. Original todo and settled D-001–D-010 text remain intact;
D-010 has a dated follow-up. No code tests or live checks rerun for this docs update.

**Still open:** Product name, class migration and Lite build/publication gates;
unreleased one-Base candidate, prototype styling/upkeep, and the seven ambiguous
historical-acceptance cases remain pending. Existing rollback (R-115), icon matrix
(R-037) and Windows NVDA (R-244) validation remain open. Designer Extension /
Make local and premium commercial/backend choices are deferred as above.

**Needs Michael:** Decide the product name. This blocks the class migration and Lite publication.

**Open questions (not blocking):** None raised in this update. Deferred choices
remain recorded in D-014/D-015; they do not block this documentation work.

**Next useful action:** Continue authorised Lite preparation under D-011, using
current test projects for fresh-install verification. Michael pushes the local
commit. No repeat naming question in boss.

**Handoff:** For Michael or the next agent: read this header and D-010–D-016 first.
Branch main; no new worktree. Do not act on the historical Q-01–Q-07 question list
below: this entry supersedes it. Keep SB Test Four untouched, R-160 historical,
and D-012/D-013 Proposed. Publication, Library sharing, remote changes and tags
still require explicit authority. This update changes documentation only.

## Historical log

The retrofit entry below records the earlier position before Michael’s answers
and standing historical-acceptance rule. Its pending-acceptance statements and
question queue are preserved as history and superseded by the entry above.

## 14 October 2026 — Retrofit baseline — Codex (night shift)

**Changed:** brief #6 extracted 266 ordered checklist items as R-001–R-266,
with State, Evidence and Acceptance. Added SCOPE, ROADMAP, DECISIONS and STATUS;
added AGENTS plus CLAUDE import. Added one pointer line to todo without rewriting
its contents. This is record maintenance across existing items; no new retrofit
roadmap item was invented. Sources: todo, README, webflow release/verification
records, local git log, project-docs skill and boss docs/agents-setup.md §4.

**Outputs:** SCOPE.md, ROADMAP.md, DECISIONS.md, STATUS.md, AGENTS.md, CLAUDE.md and
the todo pointer; one local commit requested as `Retrofit project docs` (brief #6).

**Checked how:** read-only git status was clean on main at c808ca4; skimmed the
last 80 commits and inspected source records. Local document checks compare all
266 R titles/order to the original todo checklist, verify original todo bytes
remain after the pointer, require one set of State/Evidence/Acceptance fields per
item, check local file-link targets and IDs, and compare the boss reporting text
byte-for-byte to §4. `git diff --check` verifies whitespace. No code tests, builds,
Webflow or live browser checks are part of this docs-only verification. Historical
live evidence is labelled as such; it was not rerun tonight.

**Current evidence:**

- Released v0.2.6 was recorded on 8 October with 41/41 tests, syntax/distribution
  checks and CDN byte comparison. Published readback proved exact code in the
  active staging rollout; rendered acceptance came from Michael's Preview checks.
  Source: webflow/v0.2.6-release-verification.md §§Evidence, Active rollout.
- Dated historical acceptance: **8 October 2026 — Michael accepted the Preview
  results**, per todo's release status. This is release/Preview sign-off only;
  no complete individual todo item is assigned Acceptance from it. Library update
  acceptance and records headed “acceptance” are not automatically roadmap sign-off.
- The one-Base candidate was shared without Library publication. Clean destination
  retained 79 native nodes, both Embeds, no numbered variants and all 66 settings;
  non-default overrides, responsive runtime, fallback and Embed parity passed within
  the recorded fixture limits. The isolated staging route was published. The
  original five-variant v0.2.6 component remains separate. Source:
  webflow/unlink-hardening-candidate.md §§Isolated clean-destination follow-up,
  Clean-destination non-default override follow-up, Final Canvas-affordance and
  Embed-parity readback; todo §10.
- The source candidate/clean Navigator gate is recorded complete on 14 October.
  No public clonable exists and no universal future unlink guarantee is claimed.
  Source: git 802679d; todo R-163–R-164; unlink candidate Navigator sections.
- Lite scope and the exact structural class mapping are documents only, committed
  on 14 October (77716d2, 5d720b1, c808ca4). Source: namespace audit and clonable
  draft; runtime/class/Webflow construction remains unperformed.

**Still open / contradictions retained:**

- R-037 icon matrix has partial native-fixture high-DPI proof; the 4px JS two-line
  pass and recorded DPR, linked candidate and exact distribution checks remain.
  Source: webflow/icon-geometry-regression.md, especially the final 4px follow-up.
- R-115 explicit rollback and R-244 Windows NVDA remain open. Source: todo and
  webflow/smashburger-poc-acceptance.md §Result.
- R-160 old SB Test Four import defect is open but excluded from the v0.2.6 rollout
  (D-010). Future ownership needs Michael; no item was dropped.
- R-128 retains an obsolete Macbook path. Today's actual checkout is on MacStudio;
  future replacement destination is unconfirmed (D-013).
- README/migration-guide paragraphs still describe v0.2.3 candidate behavior,
  adjacent-sibling limitations for enhanced presentation, visible settings and
  older cleanup gates. Later enhanced/native, v0.2.4/v0.2.6, Canvas and 13 October
  unlink records qualify them. Those originals were not rewritten under this brief.
  Sources: README §§Replacing an existing Webflow Navbar, Component properties;
  webflow/migration-guide.md §§Backdrop behavior, Designer, Preview and delivery;
  webflow/enhanced-layout-regression.md; webflow/canvas-authoring-fixture.md;
  webflow/always-unlink-class-audit-2026-10-13.md.
- R-060 Secondary-first and R-166 floating inspector describe superseded milestones;
  D-005 and D-009 hold later settled direction. R-169 retains partial-check wording
  even though later Canvas records extend coverage. Historic ticks stay built;
  broad future-product completion is not inferred.
- A smashburger-designer-extension directory exists locally while R-187 is unchecked.
  Its existence is not proof of a completed capability prototype; keep planned until
  a relevant verification record establishes progress. Source: local directory
  inventory at c808ca4 and todo §11.
- Infrastructure Details with a manual settings snapshot remains an unstyled
  prototype requiring upkeep; not an accepted shared pattern (D-016).

**Needs Michael — complete inference list (queued in boss):**

- **Q-01 / D-011:** approve the detailed Lite first-clonable boundary (inferred — confirm).
- **Q-02 / D-012:** approve exact sb-nav / sb-nav-{role} structural mapping (inferred — confirm).
- **Q-03 / D-013:** confirm canonical repository/package identity and the MacStudio
  replacement for R-128's old Macbook target (inferred — confirm).
- **Q-04 / D-014:** confirm the preferred Designer Extension / Make local product
  commitment (inferred — confirm).
- **Q-05 / D-015:** confirm a separate premium mega-menu boundary; commercial/backend
  choices remain open (inferred — confirm).
- **Q-06 / D-010:** decide whether to resume R-160 on old SB Test Four or use current
  fixtures instead (inferred — confirm); the agent has not dropped it.
- **Q-07 / D-016:** decide whether to graduate the manual infrastructure snapshot
  prototype and choose summary styling (inferred — confirm).

**Next useful action:** review Q-01–Q-07 and the evidence boundaries. Issue a separate
brief for any migration, release, clonable or external workflow; today's brief
provides no authority for those actions.

**Handoff:** Michael in the morning, or the next agent: read this header, then SCOPE
open questions and Proposed DECISIONS. ROADMAP preserves original todo order and
wording; edit its fields going forward and retain todo as history. Current branch
is main, no new worktree. Keep v0.2.6, source/consumer sites, CDN, remotes and code
untouched under the retrofit brief. Review recorded evidence before any new live
check; do not use older memory to reopen the completed clean-destination gate.

## 14 October 2026 — Designer reconnect and candidate-build recheck — Codex

**Changed (R-095, R-155):** Confirmed the refreshed Designer connection and
repeated candidate-build verification. No Webflow content or publication
changed.

**Outputs:** Added the reconnect and current build evidence to the [local test
record](webflow/lite-preparation-local-tests-2026-10-14.md) and [ROADMAP.md](ROADMAP.md).

**Checked how:** Webflow MCP readback confirmed the compiler probe is still an
empty draft containing only Body; configured collapse boundaries are Tablet
991px, Mobile (L) 767px and Mobile 479px. `npm run test:built` passed 44/44 at
`2621a4a` and reported restoring all 12 generated files. Chrome DevTools
emulation showed the published v0.2.6 page at 800 CSS px with its collapsed
trigger visible. The subsequent input timed out, so the resize race was not
retested.

**Still open:** Candidate actual-viewport resize, JavaScript-asset failure,
Webflow Preview, responsive staging geometry, physical DPR 2×/3×, human
assistive-technology/device checks and cloned upgrade/rollback.

**Needs Michael:** Review and push local commits. Product naming remains needed
for later class migration and Lite publication.

**Next useful action:** Retry the actual viewport race after Chrome input is
stable, then continue staged responsive geometry and failure-fallback checks.

**Handoff:** The probe remains empty/draft and its staging route remains absent.
SB Test Four and the Navbar Light page remain untouched.

## 15 October 2026, 18:07 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 15 October 2026 — Accepted by Michael in boss: R-162 (checked: not stated)

## 15 October 2026, 18:18 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 15 October 2026 — Accepted by Michael in boss: R-165 (checked: not stated)
- 15 October 2026 — Accepted by Michael in boss: D-012
- 15 October 2026 — Accepted by Michael in boss: R-267 (checked: not stated)
- 15 October 2026 — Accepted by Michael in boss: R-184 (checked: not stated)
- 15 October 2026 — Accepted by Michael in boss: D-013 (*"'/Users/michaelauty/Work on MacStudio/Smashburger-Webflow-Navbar'"*)

## 4 November 2026, 13:04 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-270 before R-125 (dragged its task in boss).

## 4 November 2026, 15:16 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-271 before R-125 (dragged its task in boss).


## 5 November 2026 — Preview error source comparison — Codex (night shift)

**Changed (R-155):** Compared the saved Clean Trial probe code and earlier isolation results. No Webflow page, component, class, CMS item, custom code or publishing setting changed.

**Outputs:** The earlier empty draft probe had only Body content and blank page-level head/footer code; a later temporary candidate Embed was removed and readback confirmed the probe returned to Body-only with blank page code. Preview also failed on two existing fixtures when custom code was enabled, while native Details worked when all custom code was disabled. The same Preview error on the empty probe rules out its page elements and page-level code. It does not distinguish site-wide custom code from Webflow's Preview compiler. The saved navbar source and local checks do not reproduce Webflow's `CompilationError: Invalid source code`; no specific source can be named from available evidence.

**Checked how:** Reviewed the saved test record and roadmap entries. `node --check src/navbar-light.js` and `node --check demo/navbar-light.browser.js` passed. These syntax checks do not exercise Webflow Preview. No Chrome page was opened and no Webflow tool was used.

**Still open:** Exact failing source/script or compiler diagnostic, and a local reproduction of the Preview error. The previous run lacked Network request capture and the scripts readback route returned 404 without a source location.

**Needs Michael:** Nothing for this evidence review.

**Next useful action:** With a usable Preview and read access to the site's site-wide custom code and failed script requests, isolate the remaining source-versus-compiler question. No site backup was made because this session used no Webflow tool or site surface.

## 5 November 2026 — Preview error follow-up — Codex (night shift)

**Changed (R-155):** Compared the saved page-code findings with the earlier isolation checks. No page, component, class, CMS content, custom code or publishing setting changed.

**Outputs:** The Webflow dashboard's site-wide Head and Footer custom-code fields are empty. This makes those freeform blocks an unlikely source. The saved probe was Body-only with blank page-level code; Preview also failed on two populated fixtures with custom code enabled, and worked when custom code was disabled. These results rule out the probe's elements and page-level code, but do not identify a failing source or distinguish an unexposed registered script from Webflow's Preview compiler.

**Checked how:** Read the dashboard custom-code fields and retried the Scripts readback for site and probe page. Both returned “Custom code block not found” (404). The prior record has passing JavaScript syntax checks, but those do not reproduce Preview compilation. I used Chrome only to inspect the named test site's settings and backups; I did not open Preview.

**Still open:** The exact failing script/source, a compiler diagnostic with a source location, failed-request capture and a local reproduction of Webflow's Preview error. No Webflow content was changed or published.

**Needs Michael:** Nothing for this evidence report.

**Next useful action:** If Webflow exposes the registered script contents and the failed Preview request details, compare those against the saved probe and isolate the remaining source-versus-compiler question.

**Webflow backups:** `boss · brief #316 · before` was created from the Designer Backups panel and confirmed in the dashboard. The Designer stayed on “Loading” when making the after backup, so `boss · brief #316 · after` was created and confirmed through the dashboard. Both were recorded in boss. No snapshots were needed because no site content changed.

## 5 November 2026, 15:26 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 5 November 2026 — Accepted by Michael in boss: R-037 (checked: Looked at brief #178's result.)


## 10 November 2026 — Duplicate-class write preflight — Codex (night shift)

**Changed (R-268):** Drafted a local read-only preflight for the duplicate-class style-write risk.

**Outputs:** The procedure requires checking each style record's stable ID, selector, local/Library origin, declarations, actual element assignment and linked sibling before any proposed write. It gives explicit stop conditions and requires separate before, after and recovery evidence. It does not claim any Webflow write route is safe.

**Checked how:** Read the 23 October incident record, R-268 exit criteria and the current project records. Compared the procedure against the recorded failure: name-based writes affected imported IDs while intended local declarations remained unchanged, and name-based readback did not establish targeting. No Webflow, browser or write-route check was made.

**Still open:** The controlled R-268 regression test remains unrun. Any later Webflow check still needs its own exact-site authority, pinned candidate, recovery point and independent proof of targeting.

**Needs Michael:** Nothing to unblock this local procedure.

**Next useful action:** Use the preflight when preparing the separately authorised R-268 controlled test; stop if any required identity or evidence is unavailable.

**Reviewed at commit:** 54a5a8b — checked current records and incident evidence before this update.

## 10 November 2026 — R-271 regression coverage map — Codex (night shift)

**Changed (R-271):** Mapped each stated resize-fix exit condition to current handler code and existing named tests or release evidence.

**Outputs:** Same-breakpoint resize, breakpoint change, Escape and menu-link closing have source and recorded local test coverage. The current test source does not explicitly name or demonstrate a second user click on the trigger; API toggle coverage is adjacent evidence only. The note also identifies the narrower same-breakpoint test's closed starting state. Consumer-site behavior remains open.

**Checked how:** Read the current resize and close handlers, relevant test names and assertions, the R-271 roadmap entry, and v0.2.7/v0.2.9 release evidence. No tests, browser or Webflow checks were run.

**Still open:** Explicit test evidence for second-trigger-click closing; consumer-browser checks on the named staging sites, including resize and keyboard/link behavior.

**Needs Michael:** Nothing to unblock this local coverage map.

**Next useful action:** Use the authorised Chrome session to verify the exact staging consumer pages across same-breakpoint resizing, real breakpoint crossing and each close method.

**Reviewed at commit:** 41ba04b — checked current project records, handler, tests and release evidence before this update.

## 10 November 2026 — Lite example preset choice prepared — Codex (night shift)

**Changed (R-181):** Prepared Michael's choice on whether the local styled example should retain the runtime's built-in visual look.

**Outputs:** Boss now offers two options: keep the current difference, or turn the built-in look off in both examples so the styled example isolates its authored styling. I recommend the second option for that purpose. No example default or Webflow page was changed. This choice does not settle the final Webflow Lite default.

**Checked how:** Compared `candidate/lite/review-examples.html`, `candidate/lite/review-examples.css` and the visual preset selectors in `src/navbar-light.css`. The plain header explicitly sets `data-presets="false"`; the styled header omits it and has separate authored background, text, spacing, layout, brand, focus and narrow-screen rules. The runtime's visual preset rules are enabled unless presets are false. This is local source evidence only; no browser or Webflow behavior was checked.

**Still open:** Michael's choice; final Webflow Lite default; browser and Webflow checks for the examples.

**Needs Michael:** Choose which appearance the styled local example should demonstrate in the Boss question.

**Next useful action:** Apply only the selected local example setting in a follow-up brief; decide the final Webflow Lite default separately.

**Reviewed at commit:** c56f178 — checked the examples and preset rules before recording this choice.

## 10 November 2026 — Clean-checkout release rehearsal — Codex (night shift)

**Changed (R-121, R-125):** Documented a repeatable rehearsal from fresh local tracked files using only the already-installed locked dependencies and the existing build and verification commands. This documents the current `check:release` gate; it does not add or replace a gate.

**Outputs:** The [clean-checkout rehearsal runbook](webflow/clean-checkout-release-rehearsal-2026-11-10.md) records the exact setup, command order, version, checked commit and all candidate artifact SHA-256 values. It keeps local verification separate from release approval and Webflow/browser evidence.

**Checked how:** At `9acbd1804d43fd0ec55de4b3d459ed224041f48a`, made a local-only clone in `/tmp`, linked the existing `node_modules`, and ran `npm run build`, `npm run check:dist`, `npm run test:candidate` and `npm run check:release`. All commands exited successfully. `check:dist` found no candidate path or byte differences. The consolidated gate reported version `0.3.0-rc.1`, all 17 protected v0.2.6 files matching their Git-baseline hashes, retained v0.2.9 files matching, and 678 passed / 0 failed / 15 TODO in the full suite. It also reported the existing one-byte trailing-whitespace difference in the Library CSS comparison; content matches after trimming that byte. The clone's only status entry was the untracked `node_modules` dependency symlink; no tracked file changed. No release file was modified and no network, browser, Webflow or hosted workflow was used. `git diff --check` passed.

**Still open:** Local reproducibility does not establish release approval, a hosted workflow result, Webflow rollout or live behavior. The Library CSS comparison continues to report its trailing-whitespace diagnostic.

**Needs Michael:** Nothing for this local rehearsal.

**Next useful action:** Continue the roadmap's separately ordered prerequisites. Keep release and live checks distinct from this local evidence.

**Reviewed at commit:** 9acbd18 — checked the current project record, release gate and clean-clone results before adding the runbook.

## 11 November 2026, 13:22 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 11 November 2026 — Accepted by Michael in boss: R-271 (checked: not stated)


## Night-shift self-test - 18 December 2026 (Codex)

The Chrome page title was “Smashburger”. The visible navigation links, in order, were Home, CDN build, Self-hosted, Style guide, More, VIEW RELEASE, Facebook, Instagram, LinkedIn, TikTok, Threads, X, WhatsApp, Telephone and Email. The screenshot showed the navigation across the top and a blank page area; no heading was visible, so heading text could not be recorded.

The Webflow MCP returned the site name “Smashburger” and 9 pages. No Webflow changes, publication or backup were made. The Chrome tab opened for this check was closed.

**Signed:** Codex (night shift)
