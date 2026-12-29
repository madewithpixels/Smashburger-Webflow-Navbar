# Library CSS-only fallback and rollback comparison

29 December 2026 · Codex · R-115, R-125, R-126, R-150, R-155, R-268, R-269, R-272

All 56 local browser cases passed for the shared version 24 and pending self-contained and CDN editions. Across 32 collapsed cases, Space opened the native menu and Enter closed it. The other 24 cases showed the expanded navigation with the trigger hidden. The report for comparing saved Webflow records now identifies added, removed and changed resources by ID.

## Delivery and fixture

| # | Task | Result |
| --- | --- | --- |
| 1 | Rebuild the authored styles from the saved records | Reused the October base and edition-specific variant declarations with the renamed classes and current variant markers. |
| 2 | Replay the shared self-contained CSS | Used the version 24 style-only generator, which verifies the archived stylesheet bytes. |
| 3 | Replay the shared CDN CSS | Combined the recorded aliases with the exact minified Git blob from the version 24 pin. |
| 4 | Exercise the pending self-contained delivery | Extracted the stylesheet directly from the generated candidate Embed and applied the recorded `dropdown` and `right` root settings. |
| 5 | Exercise the pending CDN delivery | Applied the same root settings with the saved CDN CSS pin. The local gate verified the candidate delivery artifacts separately. |
| 6 | Isolate all four deliveries | Each case has its own fixed-width frame and local stylesheet, with no script tags or runtime-ready attribute. The browser confirmed that the CSS readiness value was `1` and the native Details element and panel were adjacent in all 56 cases. |
| 7 | Preserve the existing Library browser fixtures | Regenerated all ten old fixtures from commit `b16ffd8` and from the refactored script. The emitted files matched byte for byte. |

## Browser checks

| # | Task | Result |
| --- | --- | --- |
| 8 | Check Always and Never | At 393 and 1280 CSS px, Always collapsed and Never stayed expanded in all four deliveries. |
| 9 | Check Tablet | 991 px collapsed and 992 px stayed expanded. |
| 10 | Check Mobile landscape | 393, 667 and 767 px collapsed. 768 px stayed expanded. This includes the local CDN phone case. |
| 11 | Check Mobile portrait | 479 px collapsed and 480 px stayed expanded. |
| 12 | Check the unmarked default | With the variant marker omitted, 767 px collapsed and 768 px stayed expanded. |
| 13 | Exercise native keyboard toggling | All 32 collapsed panels started hidden, opened with Space and returned to hidden with Enter. |
| 14 | Check link access and More | At 667 px, Tab from the open trigger reached a link inside the panel and Space opened More in each delivery. |
| 15 | Measure horizontal fit | All 56 documents matched their requested width with no horizontal scroll. All 32 open panels stayed within the frame edges. |

## Rollback and release checks

| # | Task | Result |
| --- | --- | --- |
| 16 | Add a read-only resource comparison | The report lists added, removed and changed IDs across the seven resource groups and flags saved page, site code and publication drift. |
| 17 | Replay the recorded uninstall residue | A regression built from the saved trial receipt attributes exactly two detached components, 38 styles, nine icons and two variable collections to the install. The receipt records 26 values across those collections. |
| 18 | Protect original resources in the report | A same-name style with a new ID appears under `added`. The original style's changed responsive rule appears under `changed`. The test also covers a removed original asset, changed values in an original collection, a different site, an incomplete page readback and duplicate IDs. |
| 19 | Recheck the original four-page checkpoint | The saved version 24 fallback rollback matched the tracked fingerprint. Comparing the two saved raw captures produced empty change and resource lists. |
| 20 | Recheck sharing scope and candidate build | The saved sharing review contained the two expected changed components, zero invalid items and zero conflicts. The local release gate recorded 709 passes, zero failures and 15 expected legacy TODOs. |

## Repeat the checks

Generate the matrix from the repository root and serve the resulting directory on loopback. The larger request queue lets the browser load all 14 frames on a page together.

```sh
matrix_dir=$(mktemp -d)
node scripts/build-library-fallback-matrix.mjs "$matrix_dir"
python3 - "$matrix_dir" <<'PY'
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import sys

class MatrixServer(ThreadingHTTPServer):
    request_queue_size = 64

handler = partial(SimpleHTTPRequestHandler, directory=sys.argv[1])
MatrixServer(('127.0.0.1', 8758), handler).serve_forever()
PY
```

Open [the matrix](http://127.0.0.1:8758/index.html) while the server is running. The local reconstruction uses the archived native CDN markup for both editions, the saved authored declarations and the corresponding CSS. It omits image source URLs and uses local link targets. It covers the collapse settings and the pending Dropdown defaults. The previous linked trial remains the source for the actual Webflow Preview observations, including the settings inspector in the Tab order. The linked version 24 CDN check at 393 px, the pending version's own linked trial and physical-device checks remain open. See the [linked fallback trial](new-smashburger-version24-css-only-2026-12-29.md).

Run the resource comparison with two full saved readbacks from the same site.

```sh
node scripts/check-webflow-rollback.mjs --explain BEFORE_READBACK.json AFTER_READBACK.json
```

It prints a JSON report. Exit status `0` means exact match. Exit status `1` means the report found drift or the input was invalid. The `changes` list retains the exact fingerprint checks, including ordering where it affects the saved state. The `resources` lists compare by stable ID, so an order-only difference can appear in `changes` with no resource IDs affected. Use the report to compare exact IDs against the trial receipt and retain the [tracked fingerprint](evidence/new-smashburger-rollback-baseline-2026-12-28.json) as the final rollback check. The [uninstall receipt](evidence/new-smashburger-version24-rollback-2026-12-29.json) and [site preparation record](new-smashburger-install-rollback-prep-2026-12-28.md) describe the saved inputs and cleanup boundary.

This batch used local files, saved Webflow records and a temporary local browser tab. The pending Library update remains unshared and the release unpublished.
