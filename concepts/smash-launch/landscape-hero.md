# Home hero on landscape phones

2 January 2027 · Codex · R-091

[Home in Webflow](https://smashburger-navbar.design.webflow.com/?workflow=canvas) uses one hero. Mobile landscape and Tablet set the sign, copy and links on the left and the burger on the right. The height of the visible screen limits the size of the artwork. Portrait restores the stack up to 479px. The title, paragraph and button share the header burger’s left edge on both landscape phones and tablets. Desktop starts at 992px.

Edit the existing classes in Style. No new classes, custom code, animation changes or duplicate heading. The Ko-fi section shares the action classes. Its own button font size still takes precedence. The two existing Ko-Fi combo styles were checked by ID and left alone.

## Saved values

The table lists the declarations written and confirmed by Webflow. Other styling stays in place. All rows use the default state.

| Breakpoint | Class | Property | Value |
| --- | --- | --- | --- |
| Tablet | `.launch-poster` | `align-items` | `flex-start` |
| Tablet | `.launch-poster` | `padding-left` | `4px` |
| Tablet | `.launch-poster` | `min-height` | `min(54vw, 80svh)` |
| Tablet | `.launch-poster` | `padding-top` | `min(4.7vw, 4svh)` |
| Tablet | `.launch-poster` | `padding-bottom` | `min(5.6vw, 5svh)` |
| Tablet | `.launch-poster` | `padding-right` | `42vw` |
| Tablet | `.launch-title` | `width` | `clamp(156px, 136svh - 262px, 94%)` |
| Tablet | `.launch-title` | `max-height` | `max(92px, 80.27svh - 154.64px)` |
| Tablet | `.launch-intro` | `max-width` | `100%` |
| Tablet | `.launch-intro` | `margin-left` | `0px` |
| Tablet | `.launch-intro` | `margin-top` | `min(2.1vw, 2.5svh)` |
| Tablet | `.launch-intro` | `margin-bottom` | `min(2.3vw, 3svh)` |
| Tablet | `.launch-intro` | `text-align` | `left` |
| Tablet | `.launch-line` | `font-size` | `clamp(16px, 4.6svh, 21px)` |
| Tablet | `.launch-actions` | `font-size` | `clamp(15px, 4.1svh, 18px)` |
| Tablet | `.launch-actions` | `grid-column-gap` | `2vw` |
| Tablet | `.launch-build` | `font-size` | `clamp(15px, 4.1svh, 19px)` |
| Tablet | `.launch-art` | `width` | `min(44%, 65svh)` |
| Tablet | `.launch-art` | `right` | `max(0%, 22% - 32.5svh)` |
| Tablet | `.launch-seal` | `width` | `25%` |
| Tablet | `.launch-how` | `min-height` | `44px` |
| Mobile landscape | `.launch-poster` | `padding-top` | `min(4.7vw, 4svh)` |
| Mobile landscape | `.launch-poster` | `padding-left` | `calc(0.6vw + 4px)` |
| Mobile landscape | `.launch-poster` | `align-items` | `flex-start` |
| Mobile landscape | `.launch-poster` | `padding-bottom` | `min(5.6vw, 5svh)` |
| Mobile landscape | `.launch-poster` | `padding-right` | `calc(40.4vw - 4px)` |
| Mobile landscape | `.launch-title` | `width` | `clamp(156px, 136svh - 262px, 92%)` |
| Mobile landscape | `.launch-intro` | `margin-top` | `min(2.1vw, 2.5svh)` |
| Mobile landscape | `.launch-intro` | `margin-right` | `1rem` |
| Mobile landscape | `.launch-intro` | `text-align` | `left` |
| Mobile landscape | `.launch-intro` | `margin-left` | `0px` |
| Mobile landscape | `.launch-intro` | `margin-bottom` | `min(2.3vw, 3svh)` |
| Mobile landscape | `.launch-intro` | `max-width` | `100%` |
| Mobile landscape | `.launch-line` | `font-size` | `clamp(15px, min(2.7vw, 4.4svh), 19px)` |
| Mobile landscape | `.launch-actions` | `font-size` | `clamp(14px, 2.35vw, 16px)` |
| Mobile landscape | `.launch-actions` | `grid-column-gap` | `1.5vw` |
| Mobile landscape | `.launch-build` | `font-size` | `clamp(13px, 2.4vw, 18px)` |
| Mobile landscape | `.launch-build` | `min-height` | `44px` |
| Mobile landscape | `.launch-art` | `position` | `absolute` |
| Mobile landscape | `.launch-art` | `top` | `50%` |
| Mobile landscape | `.launch-art` | `right` | `max(0%, 22% - 32.5svh)` |
| Mobile landscape | `.launch-art` | `width` | `min(44%, 65svh)` |
| Mobile landscape | `.launch-art` | `margin-left` | `0%` |
| Mobile landscape | `.launch-art` | `margin-top` | `0%` |
| Mobile landscape | `.launch-art` | `transform` | `translate(0px, -50%)` |
| Mobile landscape | `.launch-seal` | `left` | `-4%` |
| Mobile portrait | `.launch-poster` | `padding-top` | `8vw` |
| Mobile portrait | `.launch-poster` | `padding-left` | `0px` |
| Mobile portrait | `.launch-poster` | `align-items` | `center` |
| Mobile portrait | `.launch-poster` | `padding-bottom` | `9vw` |
| Mobile portrait | `.launch-poster` | `padding-right` | `0px` |
| Mobile portrait | `.launch-title` | `width` | `98%` |
| Mobile portrait | `.launch-title` | `max-height` | `none` |
| Mobile portrait | `.launch-intro` | `max-width` | `70ch` |
| Mobile portrait | `.launch-intro` | `margin-right` | `0rem` |
| Mobile portrait | `.launch-intro` | `text-align` | `center` |
| Mobile portrait | `.launch-intro` | `margin-top` | `4vw` |
| Mobile portrait | `.launch-intro` | `margin-bottom` | `5vw` |
| Mobile portrait | `.launch-line` | `font-size` | `clamp(19px, 5.4vw, 30px)` |
| Mobile portrait | `.launch-actions` | `grid-column-gap` | `5vw` |
| Mobile portrait | `.launch-build` | `padding-top` | `0.91em` |
| Mobile portrait | `.launch-build` | `padding-bottom` | `0.91em` |
| Mobile portrait | `.launch-build` | `padding-left` | `1.15em` |
| Mobile portrait | `.launch-build` | `padding-right` | `1.15em` |
| Mobile portrait | `.launch-art` | `position` | `relative` |
| Mobile portrait | `.launch-art` | `top` | `auto` |
| Mobile portrait | `.launch-art` | `right` | `auto` |
| Mobile portrait | `.launch-art` | `width` | `76%` |
| Mobile portrait | `.launch-art` | `margin-left` | `3%` |
| Mobile portrait | `.launch-art` | `margin-top` | `5%` |
| Mobile portrait | `.launch-art` | `transform` | `translate(0px, 0px)` |

## Why the title has a height limit

Chrome used the visible width of the sign to work out its height. WebKit initially reserved the full column height for the 554 × 327 sign, leaving a gap beneath it. The maximum height follows the width formula multiplied by 327/554. Keep these two values in step when adjusting the sign. The portrait override lets the stacked sign fill its column.

## Checks

The Designer Style panel and canvas showed the side-by-side layout at Mobile (L). Chrome and WebKit tests used saved values applied to an isolated copy of the current staging page. They covered 23 viewport sizes from 320 × 568 to 1440 × 800, including 480 × 320, 667 × 375, 768 × 320, 844 × 390 and 932 × 430. Both links were followed at 667 × 375. The test was separate from publication and physical phone testing.

## Alignment follow-up

Michael supplied IMG_3300.PNG. The visible page was approximately 734 CSS pixels wide between the phone gutters. The header mark starts 4px inside the header container. The poster’s extra 0.6vw on Mobile (L) accounts for the difference between its 90% width and the header’s 88.8%. Moving the introduction’s 1rem margin to the right kept its original line length. Only `.launch-poster` and `.launch-intro` changed in this pass.

Read back 13 values and tested the saved layout on a separate copy of staging in Chrome and WebKit at 18 sizes. The left edge was about 45px at both 734 × 330 and 734 × 393. The 320, 393, 479, 992 and 1440px checks matched the previous geometry. No physical phone check or publication in this pass.
