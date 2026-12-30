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
open panel. At 393 px, Return opened
the Menu, Escape closed it and focus remained on the trigger. Clicking **Editing
guide** navigated to Read Me; its **Open the workbench** link reached the draft
workbench, and the workbench's **Plain example** link returned Home. The three
visible pages fitted the Preview canvas at those widths. This was a visual
check, not a measured document-width audit. Space, full tab order, visible focus
on every link, and a no-JavaScript CSS-only fallback were not checked in this
clone. These have separate released-source/private-copy evidence, not a clone
pass. No external images or fonts were required by the observed native pages;
the exact CDN loader was saved, but request-level delivery in this unpublished
clone was not separately captured.

The Chrome console in Designer/Preview logged `CompilationError: Invalid source
code` from Webflow's `/js/site/webflow.js`, `Invalid DOM property class` for
the native Summary, and a `createRoot()` warning from Webflow's Canvas bundle.
Menu behaviour still worked. These are **messages observed**, so the clean
Preview-console criterion is not met. The published Lite source previously had
a clean console; the clone remains unpublished and has no live console to test.
The clone gate is therefore **in progress**, with Preview warnings, Canvas style
parity, measured overflow and clone-specific fallback/focus checks still open.

Do not publish the clone or share the pending Component Library update as part
of this trial. The original b545 source and Made in Webflow listing remain the
public route.
