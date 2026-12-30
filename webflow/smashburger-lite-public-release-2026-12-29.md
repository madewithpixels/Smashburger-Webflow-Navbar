# SmashBurger Lite public release · 29 December 2026

Michael authorised publication to the Webflow subdomain, a live console check
and a fresh-project test from the public Clone button. He kept the pending
Library update out of scope. Webflow records publication on **29 December 2026
at 22:15:29 GMT** with no custom domains. The source is **b545 Smashburger Test**
(`6af469beeaa0cfa01b750ace`).

- [Live Home](https://b545-smashburger-test.webflow.io/)
- [Styled example](https://b545-smashburger-test.webflow.io/lite-styled)
- [Navbar workbench](https://b545-smashburger-test.webflow.io/lite-workbench)
- [Read Me](https://b545-smashburger-test.webflow.io/lite-read-me)
- [Made in Webflow listing](https://webflow.com/made-in-webflow/website/b545-smashburger-test)

## Live checks

Started the Chrome console capture before opening Home. Clicked through Home,
Workbench, Read Me, Workbench, Styled and Home. All four routes rendered the
expected content. Both examples had one native Header, Details, Summary and Nav
sequence with three links. Each loaded one pinned v0.3.0 stylesheet and script
with integrity metadata and marked the menu ready. Workbench and Read Me had
zero live navbar roots or Lite assets.

Both live examples showed the expanded navigation at 992 px. At 820, 667 and
393 px, Enter or Space opened the menu, Tab reached a link and Escape closed the
menu and returned visible focus to the trigger. The closed panel was inert and
hidden after the transition. Both appearances survived and neither page
overflowed horizontally. Chrome captured zero warnings or errors through
navigation and interactions. Earlier Designer Preview warnings were observed
in a different environment. The latest [stylesheet-only check](smashburger-lite-release-preparation-2026-12-29.md#completed-source-work)
was in Designer Preview.

## Public Clone blocker

The listing was published under the existing `@madewithpixels` profile with
cloning enabled and Webflow's automatically generated 540 × 360 thumbnail.
**Clone in Webflow** reached the Webflow Dashboard flow, offered **MWP’s
Workspace** and opened the naming dialog. The new project name was
**SmashBurger Lite Public Clone Test**, with **Only admins and people added can
view** selected. Submitting showed this message:

> We couldn't create your site because the request was blocked. Refresh the page and try again, or contact support.

Refreshing and resubmitting left the same form open. Michael also reported the
same error when he tried it himself. A subsequent site list still contained the
same 26 project IDs as the preflight and no site by the trial name. The browser
capture did not establish the exact response status or reason for the block.
Webflow's [status page](https://status.webflow.com/) reported its Dashboard and
Marketplace as operational when checked. The earlier private Dashboard copy
remains unpublished and separate. The shared Library still reports
`24.0.0-rc.0` with its 25 December timestamp.

Michael also tried the unrelated public
[Simple Style Guide](https://webflow.com/made-in-webflow/website/simple-style-guide)
and reported that its clone failed. This shows the problem affects more than
the Lite listing in his current session. The underlying cause is still unknown.

### 30 December creation controls

I retried **Clone in Webflow** from the Lite listing in a fresh Chrome tab.
It reached the same workspace and private-access naming dialog, but submitting
**SmashBurger Lite Public Clone Test** returned the same blocked-request message.
I then independently tried **Clone in Webflow** from Simple Style Guide in that
workspace, naming the copy **Simple Style Guide Clone Control**. It returned the
same message. Neither public Clone submission reached a new site.

For comparison, I used Webflow's ordinary **Blank site** route in the same
workspace, with **Only admins and people added can view**. It successfully created
the unpublished [SmashBurger Lite Blank Creation Control](https://smashburger-lite-blank-creation-control.design.webflow.com/)
(`6b350a9a2563982ef7150f2c`) at 13:43:54 GMT. Webflow's site list then held
27 sites, including this control and no site by either clone-trial name. The
control has one Home page, no custom domains and no publication. This distinguishes
ordinary project creation from the failing public Clone route; it does not
identify Webflow's underlying rejection reason or satisfy the Lite clone gate.

Saved-site audits on the Lite source found zero invalid styles, zero missing
asset alt text and zero findings in Webflow's four selected accessibility checks
on each of the four pages. All four pages have titles and descriptions. The
generic metadata audit flags missing JSON-LD schema on each demo page; no
schema was added just to satisfy that recommendation. These are saved-data
checks, separate from the earlier published browser checks.

## 30 December public Clone succeeded

Michael retried in an incognito window and reported successful creation of
[Cloned b545 Smashburger Test](https://cloned-b545-smashburger-test.design.webflow.com/).
Webflow's site list confirmed the new, unpublished project. The earlier blocked
submissions remain historical evidence of the normal-session problem, but the
public Clone route is now usable through that incognito session. The
[public Clone trial](smashburger-lite-public-clone-2026-12-30.md) records its
saved edits and Preview checks. The Support text below is retained as an
incident draft; it was not sent and does not describe the current workaround.

## Historical Webflow Support draft

**Subject** — Public Clone request is blocked for SmashBurger Lite

> I published SmashBurger Lite to https://b545-smashburger-test.webflow.io/ and enabled cloning on https://webflow.com/made-in-webflow/website/b545-smashburger-test. The live site and listing load.
>
> In Chrome, open the listing and select **Clone in Webflow**. Choose **MWP’s Workspace**, click **Create site**, enter **SmashBurger Lite Public Clone Test**, leave site access at **Only admins and people added can view**, and click **Create site** again.
>
> Webflow returns “We couldn't create your site because the request was blocked. Refresh the page and try again, or contact support.” Refreshing and retrying produces the same problem, and the new project does not appear in the workspace. The failure occurred on 29 December 2026, shortly after the 22:15 GMT publish. The source project ID is `6af469beeaa0cfa01b750ace`.
>
> I also tried cloning the unrelated Simple Style Guide at https://webflow.com/made-in-webflow/website/simple-style-guide and received the same error. Both public Clone failures reproduced in a fresh Chrome tab on 30 December. By contrast, the ordinary Blank site flow in the same workspace created a private, unpublished site named SmashBurger Lite Blank Creation Control (ID `6b350a9a2563982ef7150f2c`) at 13:43 GMT. The workspace now lists that site but neither attempted clone. Can you identify what blocks public Clone requests in this workspace and tell me what needs to change so a fresh clone can be created?

This draft was prepared before the successful incognito clone. No Support
request was submitted.
