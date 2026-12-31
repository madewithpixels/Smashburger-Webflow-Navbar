# Webflow Resources candidate — demo readiness

31 December 2026 · Codex · R-126, R-155, R-185, R-269

## Current instruction

Michael reports that the candidate he published in the Webflow Resources section
for testing is now turned off. He wants the demo site ready before the candidate
goes live there again. He said the listing may be turned back on temporarily if a
test needs it. Keep it off during demo preparation.

Michael clarified that the candidate is the [b545-smashburger-test Marketplace
listing](https://webflow.com/made-in-webflow/website/b545-smashburger-test) and
the intended demo is the main [Smashburger Webflow site](https://smashburger-4b8f18.design.webflow.com/).
He wants the workbench on that site and requires all visitor-facing controls.
Michael published `/layout-workbench` and noted that the menu belonged at the top
as the demo site's actual navigation. I moved the menu before the workbench in the
saved Webflow tree, removed its lower duplicate-preview box, and kept the controls
connected to that same menu. Michael then asked for layout-and-feature presets,
plain-English help, and an explanation of SmashBurger and its audience. The page
now includes five menu examples, a collapsed fine-tuning section, and an appearance
panel based on saved site variables. The latest saved edits have not been
republished.
The Resources listing remains off.

## Grouped work

1. **Prepare the demo site.** The target and candidate are confirmed. A fresh
   backup was taken before creating the draft page. Its workbench covers the five
   layouts, collapse breakpoint, motion, sizing, trigger, navigation content,
   social and contact link destinations, visibility and icon image URLs, and
   behaviour settings. Review it in Designer Preview and refine it before any
   publication. Michael published an earlier version; the latest top-navigation
   placement is saved but awaits explicit authority to republish the page.
2. **Run the candidate checks together.** Check the linked version 25 candidate
   on the published test route, then check its stylesheet-only fallback. Capture
   responsive and keyboard behavior, overflow, asset loading and console results.
   Keep auto-install off and do not update existing Library consumers.
3. **Close the rendering and release evidence gaps.** Isolate the Webflow Preview
   warnings, compare saved styling in Canvas, Preview and the published test,
   then include physical-device and human accessibility checks. Preserve the
   Resources listing in its off state after any temporary test use.

## Starting evidence and limits

- Main Smashburger backup `6b3644c1e7f6df417f3ea262` completed before structural
  edits. Page ID `6b3645bd9ea4e2a6d6b4ff68` is `/layout-workbench`. The site was
  last published at 13:36:01 UTC; the page's latest saved update is 13:46:16 UTC.
  This is saved-state evidence, not a browser or live-page check.
- The workbench has 71 visitor-facing controls, including per-social/contact
  visibility, destination and image URL fields. Webflow page code loads the pinned
  v0.3.0 runtime and controls only on the draft page. Designer Preview interaction
  and visual review remain to be checked.
- After the original publish, the site last-published time was 12:35:57 UTC. The
  top-navigation move updated saved page state at 12:39 UTC without changing that
  publish time. Webflow readback confirms the navigation is now the first page
  element and has DOM id `sb-demo-navigation`; the page script targets that id.
  A Designer visual snapshot could not be captured, so the moved layout still
  needs a visual check before publication.

## 31 December 2026 — Beginner path and site variables saved

The saved page introduces SmashBurger and its audience and has five preset buttons
for dropdown, full-width, left drawer, right drawer and full-screen overlay
examples. Each changes layout, motion and feature switches without changing fonts
or colours. The appearance panel uses two site font-family variables, eleven
named site colours, plus saved spacing, type-size and corner-radius choices. Its
swatches target the selected part of the menu; colour pickers allow finer changes.
These are values read from the site's variables, and the page experiments change
only the preview. The existing site variables are not edited. The detailed
settings stay collapsed and have plain-English help. Webflow readback confirmed
the page code and preset buttons. No browser preview or live behaviour was checked.
The page is a published page, but this saved update is later than the site's last
publish, so the changes described here are not known to be live. See [STATUS](../STATUS.md).

## 31 December 2026 — Published page failure found and saved script repaired

Michael reported that the public workbench showed white burger lines, presets
that did nothing and no generated controls. Chrome showed a JavaScript
`SyntaxError: Unexpected identifier 's'`. The saved code had an unescaped
apostrophe in the help text for the type-size variable. That stopped the whole
workbench script before it could create appearance controls, build the detailed
settings or assign a burger-line colour. The text is corrected in the saved page
code, and the corrected script compiles. No publication occurred, so the public
URL has not been checked after the repair. See [STATUS](../STATUS.md).

- The Lite clone trial records a four-page published test clone, observed clean
  live console results, responsive Menu/Escape checks and zero measured overflow:
  [public clone trial](smashburger-lite-public-clone-2026-12-30.md).
- That same record reports Webflow Designer/Preview warnings and a Styled header
  that appeared white in Canvas while Preview and the published page showed the
  saved plum. It does not identify the cause.
- Version 25 passed a linked Designer/Preview layout trial on **New Smashburger
  Test**, which was then structurally rolled back without publishing:
  [version 25 linked trial](library-version25-linked-trial-2026-12-30.md).
- The version 25 published linked check and linked stylesheet-only fallback have
  not been done. The Lite clone's stylesheet-only check is not evidence for the
  version 25 Library-linked candidate.
- Michael's acceptance remains pending where the roadmap says so. These checks
  do not accept any roadmap item.
