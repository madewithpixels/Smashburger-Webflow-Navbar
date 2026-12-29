# SmashBurger Lite private clone trial · 29 December 2026

The [copied Styled example](https://b545-smashburger-test-454a71646530639a2.design.webflow.com/?pageId=6b34284a528ee1de9d496350)
keeps the trial edits. In Designer, open Preview, enable custom code and select
Tablet or Mobile. The plum menu contains **Editing guide**, which points to the
[Read Me in the copy](https://b545-smashburger-test-454a71646530639a2.design.webflow.com/?pageId=6b34284a528ee1de9d496352).

## How the copy was made

Used **Duplicate** on the Webflow Dashboard card for **b545 Smashburger Test**
at about 21:38 GMT. Webflow provisioned a new project in the same workspace.
Hosting, SEO and integration settings were unchecked. The project list gained
one site ID, `6b34284a528ee1de9d496354`, named **Copy of b545 Smashburger Test**.
This was a private site duplication into a newly provisioned project. The
public Showcase Clone flow remains untested.

Webflow Data confirmed four copied pages, one local component, one Base, two
instances, zero installed Libraries and no publication or custom domains. The
copy retained the three draft flags and the styled page's scoped head CSS. The
copied Embed matched the tagged release loader byte-for-byte. The backup taken
before testing finished as `6b342872a7c48cf67a45b0bc`.

## Authoring and reopening

| Edit in Designer | Result after reopening |
|---|---|
| Changed the Workbench link's text to **Editing guide** inside Base. | Both the copied Home and Styled example showed the new label. |
| Set the link type to **Page** and picked **Read Me**. | Both instances rendered `/lite-read-me`. The saved native page link points to copied page `6b34284a528ee1de9d496352`. The target heading was visible when opened independently in Designer. |
| Changed the existing `lite-styled-shell` Base background from `#132d3a` to `#41254f` in the Style panel. | The reopened Styled example used `rgb(65, 37, 79)` on the wrapper and Preview panel. Copied Home kept its white background. |

Entering `/lite-read-me` as a plain URL initially appeared to save in the
Settings panel. Reopened Designer still rendered `/lite-workbench`. The native
Page picker persisted successfully. The element retains the original custom
`href` in its saved attributes, so the URL editing path needs another check
before release. The original source still reads **Workbench** and
`/lite-workbench`. Only the duplicate received edits.

The copied Navigator showed `sb-nav` structural labels, one native disclosure,
the adjacent navigation panel, three links, a backdrop and one Embed. Designer
also displayed the copied workbench headings and the Read Me sections.

## Browser results on the copied Styled page

| Width | Observed in Chrome Preview |
|---|---|
| Desktop, 1,988 px | Expanded navigation, three links, hidden Menu trigger and no horizontal overflow. |
| Tablet, 820 px | Enter opened Menu, Tab reached a link and Escape closed it and returned visible focus to Menu. Closed/open ARIA states matched visibility. No horizontal overflow. |
| Mobile landscape, 667 px | The same checks passed using Space to open. |
| Mobile portrait, 393 px | The same checks passed using Enter to open. |
| Released stylesheet only, 667 and 393 px | With zero Lite scripts and no readiness marker, Space opened the native disclosure, Tab reached a link and Enter on Menu closed it. The plum panel and edited destination persisted with no horizontal overflow. |

Both pinned v0.3.0 assets loaded with integrity metadata and the menu marked
itself ready. After the fallback trial, the original 1,361-character Embed was
restored exactly and Preview showed a ready menu with both assets and the saved
edits. Direct browser navigation through the unpublished menu was not checked.

The console was not clean. Chrome recorded Webflow's Designer `createRoot()`
warning, an `Invalid DOM property` warning for `class` on `summary`, and the
known `CompilationError: Invalid source code` from `js/site/webflow.js`. The
keyboard checks and released files worked despite these messages.

The source and copy remain unpublished. No Library change was shared. The
trial copy retains the visible test edits and the exact released loader.
