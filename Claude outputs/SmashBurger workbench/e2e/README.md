# SmashBurger end-to-end tests

They test the menu the builder makes, the builder page itself, and a published page. The older loose scripts in `../tests/` are kept for reference only.

## Run them

In Terminal, the first time only:

```
cd "/Users/michaelauty/Work on MacStudio/Smashburger-Webflow-Navbar/Claude outputs/SmashBurger workbench/e2e"
npm install
npx playwright install chromium firefox webkit
```

Then, from the same folder:

| Command | What it does |
| --- | --- |
| `npm run test:quick` | Everything in Chrome's engine. Use it after every change. |
| `npm test` | The same tests in the Chrome, Firefox and Safari engines. Use it before a release. |
| `npm run test:live` | Reads the published page at smashburger-navbar.webflow.io. Changes nothing. |
| `LIVE_URL=https://example.webflow.io npm run test:live` | The same for another site with a SmashBurger menu. |
| `OLD_CHROME=/path/to/chrome npm run test:old` | The menu in a browser from before popovers (Chrome 113 or older). |
| `npm run report` | Opens the last report, with a picture of each failure. |

If you change `menu.js`, run `build.py` first. A test fails if the built files are out of date.

## What is where

- `specs/output.spec.js`: what gets copied, for Webflow and as code. Classes, breakpoints, missing rules.
- `specs/menu.spec.js`: opening, closing, keyboard, submenus, screen sizes, scrolling. Every layout, as a Webflow paste and as code.
- `specs/motion.spec.js`: direction, the cross, links arriving in turn, reduced motion.
- `specs/designer-wins.spec.js`: whatever is set in the Style panel is what visitors get. Every class, and the link states.
- `specs/builder.spec.js`: the workbench page.
- `specs/live.spec.js`: the Style panel promise again, on a published page.
- `lib/menu.js`: turns the builder's output into test pages. The Webflow page is a model of what Webflow publishes, not Webflow itself, so the paste checks in `CODEX-BRIEF.md` still matter.

`SB_DIR=/path/to/another/workbench npm run test:quick` tests another copy of the workbench folder.

## Known gaps

Two kinds of test are marked as expected to fail. Playwright counts them as passes and complains when they start to work, so the mark gets removed.

1. With "one after another" on, a transition added to the links in the Style panel is not used.
2. On the SmashBurger home page, the head code still sets the size and spacing of the large Overlay links.
