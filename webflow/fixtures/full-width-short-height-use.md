# Short-height menu fixture

Open `full-width-short-height.html` directly in a browser. It loads the checked-in candidate CSS and JavaScript by relative local paths; it does not need a site or network connection.

Use a 471 × 400 CSS pixel viewport first, then 471 × 900 CSS pixels. Open the single Menu trigger. At each height, make sure Home is visible on opening, the open panel scrolls when needed, and keyboard focus can reach Contact us while it remains visible. Activate Contact us and check that the browser reaches its destination. Reopen the menu and press Escape to check that focus returns to Menu.

The default is Full-width with visual presets off. Add query parameters to the fixture URL to repeat the short-screen cases.

| Query | What to check |
| --- | --- |
| `?offset` | Full-width starts 64 px lower. The bottom of the panel should fit inside the viewport and the last link should scroll into view. |
| `?layout=dropdown&offset` | Repeat with Dropdown. |
| `?layout=overlay&presets=on` | Confirm Home is visible on the short screen and fitting content is centred on a tall screen. |
| `?layout=left` or `?layout=right` | Check scrolling and Escape in the two drawers. |

The HTML has one root, one native details/summary trigger and one adjacent panel containing one link tree. Candidate assets are `../../candidate/dist/navbar-light.css` and `../../candidate/dist/navbar-light.js` relative to the page. The final Contact us link targets the visible `#contact` section.
