# SmashBurger — Scope

Extracted 14 October 2026 for brief #6. Sources are the README, original
`todo.md`, the linked Webflow records and git history at `c808ca4`.
Updated with Michael’s Q-01–Q-07 answers on 14 October 2026 (this session).
Michael settled D-012 and D-013 in boss on 15 October 2026. SmashBurger remains the
product identity; the `sb-nav` class mapping and new repository/local path are set.

## Current scope (2 January 2027)

The product is the builder and the menu it makes ([D-028](DECISIONS.md#d-028---the-builder-replaces-the-library-component)). S-01 to S-05 still hold, with one change: the menu uses the browser's own popover in place of `details`, and a small script covers browsers without it. S-06 and S-07 apply only to the released v0.3.0 files and earlier. Lite (S-08 and the boundary below) is retired with the component.

**In:** five layouts, the builder's settings, copying to Webflow, HTML, Astro and Stacki, the guide, and the tests.
**Out, for now:** a mega menu, an app or Designer extension, a Library component, paid features.
**Done means:** the tests in `e2e/` pass in all three browser engines, the Webflow paste checks pass, and Michael accepts it.

Everything from here down describes the earlier component and is kept as history.

## Purpose

A CSS-first, Webflow-native replacement for the native Navbar, with one shared set
of expanded/collapsed links, editable component properties and progressive
JavaScript enhancement. Source: [README — introduction](README.md#smashburger).

## Principles

- **S-01:** Visible structure uses native Webflow elements, with no pseudo-elements.
  Source: README §Design constraints; ROADMAP R-001, R-004.
- **S-02:** CSS and native details/summary provide the functional no-script baseline;
  JavaScript adds accessibility and progressive behavior. Source: README §Design
  constraints; R-005–R-007, R-031, R-038–R-042.
- **S-03:** Use one link tree across expanded and collapsed layouts, with normal
  editable Webflow classes for destination styling. Source: README introduction
  and §Styling and destination-project inheritance; R-024–R-026.
- **S-04:** Native content, configuration and delivery remain available to authors;
  Canvas-only controls must preserve Preview/published behavior. Source: R-002,
  R-029–R-030, R-165–R-176; [Canvas fixture](webflow/canvas-authoring-fixture.md).
- **S-05:** Preserve keyboard, focus, ARIA/inert, reduced-motion and native fallback
  behavior through maintenance. Source: R-038–R-042, R-150, R-225–R-266.
- **S-06:** Self-contained delivery is the dependable default; CDN is optional and
  exact-version pinned with integrity metadata. Source: todo §9; README §Optional
  CDN distribution; R-098–R-117.
- **S-07:** Immutable releases require new versions for corrections. Protect existing
  CDN URLs and compatibility contracts through the planned class migration.
  Source: README §Optional CDN distribution; R-120–R-127;
  [namespace audit](webflow/class-namespace-migration-audit.md).
- **S-08:** Generated output remains editable and functional after the future app is
  closed or uninstalled. The proposed Make local track preserves authored structure and provides a
  recoverable conversion; commitment is deferred until Lite works (Michael,
  Q-04, 14 October 2026; D-014). Source: todo §11; R-192, R-200–R-208.
- **S-09:** Structural Navigator labels should expose descriptive `sb-*` classes.
  SmashBurger is the product identity and SmashBurger Lite is the free clonable
  name. Michael accepted the `sb-nav` mapping in D-012 on 15 October 2026.
  Source: R-121, R-162–R-164; namespace audit §Chosen class mapping; D-012.
- **S-10:** Backup before structural Webflow testing and retain deliberate publication
  approval. Source: README §Webflow testing safety; R-008. The 14 October retrofit brief authorised documentation and one local commit only. The 15 October completion brief separately authorises the repository transfer and necessary remote operations.

## In scope

Native self-contained and optional CDN Library editions, standalone sources,
generated Embeds, reference demo, tests, integration/migration documentation and
responsive/accessibility verification. Source: README §Repository map and §Optional
CDN distribution; todo §§1–10, 13.

The accepted Lite boundary is a native local component with plain and styled
examples, a workbench, a safe-editing guide and one pinned CDN loader. No Library
install, app dependency, CMS or mega-menu. Source: Michael, Q-01, 14 October 2026;
D-011; R-177–R-186. The four-page native source is live on its Webflow subdomain and its public listing has cloning enabled. Michael's incognito public Clone created a separate project where link and style edits survived reopening. That test clone is now live on its own Webflow subdomain and passed the observed live console, responsive and stylesheet-only fallback checks. Clone Preview still logs Webflow compiler warnings, and Canvas/Preview colour parity remains open. Source: [Lite public release](webflow/smashburger-lite-public-release-2026-12-29.md) and [public clone trial](webflow/smashburger-lite-public-clone-2026-12-30.md).

The two migrated Library candidates were shared as version 25 on 30 December
after the exact two-component review. New Smashburger Test passed their linked
Designer/Preview placement check and returned to its clean inventory. Existing
consumer sites were not pushed or updated. Preview warnings and published
linked-version checks remain open. Source: [version 25 linked trial](webflow/library-version25-linked-trial-2026-12-30.md).

The Designer Extension / Make local commitment is deferred until Lite works.
Mega-menu stays separate from the basic navbar; premium pricing, licensing and
backend are deferred. Source: Michael, Q-04/Q-05, 14 October 2026; D-014/D-015;
R-187–R-224. The manual settings snapshot stays a prototype, with a muted
“Infrastructure and settings” label direction. Source: Michael, Q-07,
14 October 2026; D-016; R-165. Label styling is not implemented by this update.

## Out of scope / gates

- No duplication of desktop/mobile navigation or proprietary app-owned runtime.
  Sources: README introduction; todo §11, R-207.
- Mega-menu complexity stays separate from the default instance. Source: todo §12;
  D-015 records Michael’s accepted separation; commercial choices are deferred.
- The original Lite plan placed public publication after the clone-flow check.
  Michael later expressly authorised publication of the released v0.3.0 Lite
  source and its public listing before that test. The source is live and the
  incognito public Clone succeeded. Keep the clone-flow acceptance gate open for
  its remaining Preview warnings and Canvas/Preview parity check.
  Sources: [clonable draft §§Explicit exclusions, Build and acceptance gates](webflow/smashburger-lite-clonable-scope.md),
  Michael's publication instruction in this chat, and the [public clone trial](webflow/smashburger-lite-public-clone-2026-12-30.md).
- SB Test Four/Five were explicitly excluded from the 8 October v0.2.6 rollout.
  Verify fresh installs in current test projects. Keep R-160 as a historical
  defect and leave the SB Test Four page alone (Michael, Q-06, 14 October 2026; D-010).
  Source: [release §Test-site scope](webflow/v0.2.6-release-verification.md).
- The 14 October documentation-only authority is historical. Michael’s 15 October completion brief authorises Codex to perform the repository transfer and necessary remote Git operations; it retains the release and Webflow gates.

## Success criteria

Native editable installation, one shared link tree, correct collapse/layout behavior,
keyboard/focus and ARIA/inert, working CSS-only fallback, zero horizontal overflow,
loaded assets and matching pinned release bytes. Sources: R-113–R-114, R-137,
R-185, R-225, R-260–R-261;
[POC record](webflow/smashburger-poc-acceptance.md) and
[clonable acceptance gates](webflow/smashburger-lite-clonable-scope.md).
These are technical criteria; Michael alone signs off Acceptance.

## Naming and repository direction

The SmashBurger product identity and `sb-nav` class mapping are settled (D-012).
The canonical repository/package direction and local destination are settled in
D-013. On 15 October 2026 Michael explicitly authorised Codex to complete the transfer and necessary remote repository operations. Both branches and all existing release tags were copied to `madewithpixels/Smashburger-Webflow-Navbar` without rewriting history. The selected working checkout is `/Users/michaelauty/Work on MacStudio/Smashburger-Webflow-Navbar`.

The source class migration remains an unreleased `0.3.0-rc.1` candidate. Michael separately authorised the fresh New Smashburger Test fixture and its staging-only publication on 15 October 2026; [live checks and limits](webflow/new-smashburger-test-2026-10-15.md) do not establish a Library upgrade. The stable top-level distribution has since advanced to v0.2.9; the v0.2.6 tag and its published bytes remain immutable. Existing pinned assets, the old compatibility remote and the isolated 0.3 candidate remain protected. Webflow rollout, publication, Library sharing, new release tags and retirement remain subject to their release/backup gates. The original folder is retained; no destructive folder rename is needed because the selected clone already exists.
Source: Michael’s completion brief in this chat, 15 October 2026; [transfer evidence](webflow/canonical-rename-2026-10-15.md); R-119–R-128.

**15 October 2026 — Library migration preparation:** isolated copies of both real Library editions now use sb-nav classes while preserving their properties, assets and five variants. Source readback and self-contained Preview are verified; the CDN exact-commit pin and runtime-script-omission fallback are locally verified. This does not complete Library installation/update linkage, the separate one-Base Lite direction, a released version or Michael's Acceptance. See [the candidate and sharing record](webflow/library-sb-nav-candidates-2026-10-15.md); D-018, R-121, R-125–R-126.

## Current delivery position — 16 October 2026

Naming and the canonical destination are settled. The core navbar and renamed candidate are built locally, with settings verification committed as `e599c09` and a combined candidate passing 685/685 local checks. Current browser, consumer installation/update/rollback, release and Lite clone-flow checks remain open. Sources: [STATUS current position](STATUS.md#current-position--16-october-2026), [settings evidence](webflow/native-settings-deliveries-2026-10-16.md), ROADMAP R-115, R-121, R-125–R-126 and R-177–R-186.

Boss now explicitly routes `smashburger` to the canonical folder. The seven retained-old-checkout commits for migration instructions, native removal, closing focus and Escape are reconciled with the newer canonical fixes, with full local candidate verification. The old history/working-tree state was fully backed up before Michael’s subsequently authorised local cleanup: the old checkout now matches its remote baseline at `0864f82` and is removed from this Codex project. Claude’s Boss work and all remote/release/Acceptance gates are unchanged. Source: D-019 and [cleanup evidence](webflow/old-checkout-cleanup-2026-10-16.md). Source: [reconciliation and limits](webflow/canonical-reconciliation-2026-10-16.md), [STATUS checkout handoff](STATUS.md#checkout-handoff).

## Deferred decisions (not blocking the docs update)

Designer Extension / Make local waits until Lite works (D-014). Premium pricing,
licensing and backend remain deferred (D-015). Source: Michael, Q-04/Q-05,
14 October 2026 (this session).
