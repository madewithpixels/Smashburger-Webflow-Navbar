# SmashBurger Lite public Clone trial · 30 December 2026

## Identity and boundary

Michael reported that the public **Clone in Webflow** flow succeeded in an
incognito window and supplied the new Designer URL. Webflow's site list then
confirmed **Cloned b545 Smashburger Test** (`6b35246e13e684cee32c4ade`) in
MWP's Workspace, created at 15:34:06 UTC. This is an actual public-listing clone,
separate from the earlier private Dashboard copy and the blank-site control.
The pre-clone state of the target project could not be observed because Webflow's
Clone flow created it. The clone had no published compilation, custom domain or
installed Library when checked. Home was active; Styled example, Navbar
workbench and Read Me were drafts. The Library update was not shared.

I made a pre-edit Webflow backup, ID `6b3524bc2ae551d918aed7a8`, before the
structural link repair. The clone has one local **SmashBurger Lite** component
(`a3e2e7f4-edc6-cd4d-c646-e5dceca42d1c`), one Base variant, no component
properties and two instances. Home and Styled each contain one instance. The
other two pages are native reference and instruction pages. Webflow Data showed
the header, inner, brand, native Details/Summary, panel and three links with the
`sb-nav-*` class family, plus backdrop and Embed. The component settings keep
`data-mwp-navbar=true`, `data-collapse=tablet`, `data-layout=dropdown`,
`data-presets=false` and `data-backdrop=false`. The copied Embed exactly matched
the 1,361-byte local v0.3.0 CDN loader, including both integrity values.
I then expanded the cloned component's Navigator through Summary, icon and
panel. It visibly showed `sb-nav`, `sb-nav-inner`, `sb-nav-brand`, `sb-nav-menu`,
`sb-nav-summary`, `sb-nav-label`, `sb-nav-icon`, three `sb-nav-line` items,
`sb-nav-panel`, three `sb-nav-link` items and `sb-nav-backdrop`, with the
descriptive Code Embed label. This completes the clone-side class-label check.

## Saved edit trial

The third component link had a native URL setting **and** a redundant custom
`href=/lite-workbench`. Webflow's attribute readback after removal showed only
`data-mwp-item=true`; the native URL setting remained. In the cloned Designer,
I changed the native URL to `/lite-read-me` and the label to **Editing guide**.
After leaving component edit mode and reloading Designer, the new label was
visible on Home. Styled also showed the edited label. Webflow's Canvas link
readback resolved it to `/lite-read-me`, and selecting it at 393 px in Preview
opened the draft Read Me page. This establishes saved link editing and instance
propagation for this clone. Brand/heading text was not changed.

On Styled example I changed the ordinary `lite-styled-shell` background in
Designer from `#132d3a` to `#50324f`. After reloading and reselecting that
class, the Style panel still showed `#50324f`. Preview with custom code enabled
rendered the plum header. Designer Canvas itself continued to render the page
white despite the Style panel value; the generated Preview applied the colour.
That discrepancy is a Webflow Canvas/Preview limitation to investigate before
claiming style parity.

## Preview and remaining checks

With custom code enabled, the clone showed expanded links at Desktop (1,988 px).
At Tablet (820 px), Mobile landscape (667 px) and Mobile portrait (393 px), the
three-bar Menu appeared and pointer activation opened and closed the panel. All
three component links, including the edited third link, were visible in each
open panel. At 820 px, Return and Space opened the Menu. Tab moved through
Plain example, Styled example and Editing guide in order; a visible blue focus
outline surrounded the focused link. Escape from the third link closed the
panel and returned focus to the Menu trigger. At 393 px, Return opened the
Menu and Escape closed it with focus on the trigger. Clicking **Editing
guide** navigated to Read Me; its **Open the workbench** link reached the draft
workbench, and the workbench's **Plain example** link returned Home. The three
visible pages fitted the Preview canvas at those widths. I also measured
`documentElement.scrollWidth`, `body.scrollWidth` and the Preview frame viewport:
all three values matched at 1,988, 820, 667 and 393 px for Home and Styled,
including the open panels at the three collapsed widths. No horizontal overflow
was measured. A no-JavaScript CSS-only fallback was not checked in this clone;
it has separate released-source/private-copy evidence, not a clone pass.

The clone Preview DOM contained one stylesheet and one script URL pinned to
`v0.3.0` on jsDelivr, with the expected `sha384` integrity attributes and
`crossorigin=anonymous`. The menu root reported `data-mwp-ready=true`, and
interactive behaviour was observed. This is evidence that the released loader
ran in Preview; request-level response status was not separately captured. No
Lite-specific image or font asset was observed on these pages.

The Chrome console in Designer/Preview logged `CompilationError: Invalid source
code` from Webflow's `/js/site/webflow.js`, `Invalid DOM property class` for
the native Summary, and a `createRoot()` warning from Webflow's Canvas bundle.
Menu behaviour still worked. These are **messages observed**, so the clean
Preview-console criterion is not met. The published Lite source previously had
a clean console; the clone remains unpublished and has no live console to test.
The clone gate is therefore **in progress**, with Preview warnings, Canvas style
parity and a clone-specific no-script fallback still open. The unpublished clone
cannot supply a published-console result without a separately authorised publish.

Do not publish the clone or share the pending Component Library update as part
of this trial. The original b545 source and Made in Webflow listing remain the
public route.

## Published continuation · 30 December 2026

Michael subsequently authorised publication of SmashBurger sites and allowed a
Library share if needed. Before the next trial I made a fresh clone backup,
`6b3530ad01c3f7c336d88296`. I temporarily replaced only the local component's
Embed with the pinned v0.3.0 stylesheet link. Webflow Preview at 393 px and
667 px on Home and Styled had no SmashBurger runtime script and no
`data-mwp-ready` marker. Native Details opened and closed with the three links,
including the edited `/lite-read-me` URL, and the document fitted the viewport.
This establishes the **stylesheet-only enhancement fallback** in Preview; it
does not assert that Webflow Preview itself ran with JavaScript disabled. I then
restored the exact 1,361-byte released CSS/JavaScript Embed and read it back.

The public clone had copied Styled, Workbench and Read Me as drafts with empty
SEO settings. I made all three publishable and copied the four page titles and
descriptions from the Lite source. A page-list readback showed four non-draft,
publishable pages. I published the clone to its Webflow subdomain only. Webflow
reported a site compilation at 21:48:09 UTC and no custom domains.

Live Chrome opened [the clone Home](https://cloned-b545-smashburger-test.webflow.io/)
and visited [Styled](https://cloned-b545-smashburger-test.webflow.io/lite-styled),
[Read Me](https://cloned-b545-smashburger-test.webflow.io/lite-read-me) and
[Workbench](https://cloned-b545-smashburger-test.webflow.io/lite-workbench).
The Home menu's edited link navigated to Read Me. Home and Styled both reported
`data-mwp-ready=true`; the pinned CSS and JavaScript elements had the expected
v0.3.0 URLs, `sha384` integrity values, `crossorigin=anonymous` and
`data-mwp-status=loaded`. The edited Styled background computed to
`rgb(80, 50, 79)` on the header and open panel. At 393, 667 and 820 px the
Home Menu opened, Escape closed it and `aria-expanded` tracked its state. At
1,200 px the Menu trigger was hidden and the three links were available. At
each tested width the document scroll width equalled the viewport width.
Chrome captured no console warnings or errors on the four live pages and the
responsive return visits.

The clean **published** console criterion is met for this observed run. The
Designer/Preview compiler and class warnings remain a separate Webflow issue,
and Designer Canvas still rendered the Styled wrapper white in the earlier
check even though Preview and the published page render its saved plum colour.
The clone is a test copy; the original Lite source remains the public clonable
listing. Michael has not accepted R-185. The Library update was not needed for
Lite's local component, so it was left unshared. A fresh Webflow share review
again returned exactly the two changed SmashBurger candidate components, no
other changes or invalid items. Candidate Canvas/Preview parity and a linked
consumer trial remain separate gates before sharing those editions.
