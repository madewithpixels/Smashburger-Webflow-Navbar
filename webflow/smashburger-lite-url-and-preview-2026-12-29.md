# Lite URL repair and Preview compiler trace · 29 December 2026

The [Lite test copy](https://b545-smashburger-test-454a71646530639a2.design.webflow.com/?pageId=6b34284a528ee1de9d496350)
now stores **Editing guide** as an ordinary URL link to `/lite-read-me`. The
source and copy remain unpublished. The pending Library update was kept
unshared.

## URL repair

Webflow Data initially showed two destinations on the copied Base link. Its
native link setting targeted the copied Read Me. Its custom attributes also
held `href="/lite-workbench"` from the original link.
This was the link where [the earlier trial](smashburger-lite-clone-trial-2026-12-29.md#authoring-and-reopening)
found that a normal URL edit reverted.

I made backup `6b342a6ca7c48cf67a45c50f` and removed just that custom `href`
on the copied Base link. I then selected **URL** in Designer, entered
`/lite-read-me` and saved it. Webflow Data read it back as
`{"mode":"url","to":"/lite-read-me"}` with only `data-mwp-item="true"`
in the custom attributes. One immediate reload briefly showed `#`. Subsequent
reopens rendered `/lite-read-me` on both Styled and Home. The original link on
the source site still reads **Workbench** with `/lite-workbench`.

In a fresh Chrome Preview at 393 px, Space opened the plum menu, the corrected
link showed `/lite-read-me`, and Escape closed the panel and returned focus to
Menu. Both v0.3.0 CDN assets reported loaded, the menu marked itself ready and
the page did not overflow horizontally. The saved 1,361-character loader
matched the pre-test value. The check verified the stored and rendered
destination while the page was unpublished.

## Why Webflow logs the compiler error

I used the copied [Read Me](https://b545-smashburger-test-454a71646530639a2.design.webflow.com/?pageId=6b34284a528ee1de9d496352)
as a control. Webflow Data showed ordinary native content with zero
components or Embeds and empty site and page head and footer code. Chrome
showed zero SmashBurger roots and CDN elements. The same error appeared with
**Enable custom code?** on, produced no new entries when it was off, and
appeared again on re-enabling it. Chrome showed one report and an uncaught
promise at `js/site/webflow.js:501:38115` and `:501:37929`.

Chrome DevTools opened the already-loaded Webflow source at the failing
frame. The frame handles the `evaluateComponents` message in Webflow's Code
Components loader. The generic `CompilationError: Invalid source code` branch
is selected when the message has no truthy `params.js` and no truthy
`params.diagnostics`. That branch returns a compile error before the loader
creates or imports the generated JavaScript module. This identifies the
condition that produced the error. The upstream reason the Preview session
sent an empty Code Components result remains unknown.

DevTools also showed a PayPal SDK HTTP 400 in the native control. The failing
stack led to the Code Components message handler. No evidence linked the SDK
request to the compiler error. The console remains open as a release check,
as does the public Clone flow. This trial used the private Webflow copy.
