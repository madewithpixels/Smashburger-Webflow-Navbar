# SmashBurger Home variables

2 January 2027 · Codex · R-091

Open [Smashburger NavBar](https://smashburger-navbar.design.webflow.com/?workflow=canvas) → Variables → Base collection. Edit values in place. The existing Home effects also use the CSS names below, so keep names stable or update those references together.

## Type

Barlow Condensed is the display family. Five static weights (400, 500, 600, 700 and 900) came from [Google Fonts](https://github.com/google/fonts/tree/main/ofl/barlowcondensed). The files and [licence](barlow-condensed/OFL.txt) are stored here. Lobster is the existing script. Helvetica Neue handles compact controls and the character measure of the introduction. Georgia is available for serif text. No serif treatment was added.

The main sign, glints, badge and mascot are separate artwork. Their colours and outlines live in those files. The embedded third-party widget, generated menu preview and exported menus keep their own styling. The site navigation uses the Home palette without adding its variables to a copied menu.

## Saved palette

37 Webflow variables, 222 native references across 86 classes. The last column records additional use in Home's page code. These are saved settings, separate from the last staging publish.

| Name | Value | CSS name | Native references | Page code |
| --- | --- | --- | ---: | --- |
| Brand/Ink | `#090806` | `--brand--ink` | 63 | head and footer |
| Brand/Pink | `#ffa2ce` | `--brand--pink` | 7 | — |
| Brand/Yellow | `#ffdf19` | `--brand--yellow` | 6 | head and footer |
| Brand/Cream | `#fff8e4` | `--brand--cream` | 8 | head |
| Brand/Coral | `#ff826c` | `--brand--coral` | 1 | — |
| Type/Script | `Lobster` | `--type--script` | 3 | — |
| Type/Display | `Barlow Condensed` | `--type--display` | 11 | head |
| Type/Serif | `Georgia` | `--type--serif` | 0 | — |
| Type/Sans-serif | `Helvetica Neue` | `--type--sans-serif` | 4 | — |
| Interface/White | `#ffffff` | `--interface--white` | 12 | head and footer |
| Interface/Ink | `#0a0a0a` | `--interface--ink` | 29 | head |
| Interface/Controls | `#e4e8ea` | `--interface--controls` | 4 | — |
| Interface/Input border | `#8a9095` | `--interface--input-border` | 16 | — |
| Interface/Divider | `#d5d9dc` | `--interface--divider` | 3 | — |
| Interface/Switch | `#c3c9cd` | `--interface--switch` | 1 | — |
| Interface/Muted text | `#50565b` | `--interface--muted-text` | 4 | — |
| Interface/Tree line | `#a9b0b5` | `--interface--tree-line` | 1 | — |
| Interface/Selected | `#ffc400` | `--interface--selected` | 1 | head |
| Interface/Copy hover | `#ffd44d` | `--interface--copy-hover` | 0 | head |
| Interface/Focus | `#1267ff` | `--interface--focus` | 0 | head |
| Interface/Notice | `#8a2a00` | `--interface--notice` | 1 | — |
| Interface/Panel shadow | `rgba(10,10,10,0.28)` | `--interface--panel-shadow` | 1 | — |
| Interface/Menu divider | `rgba(128,128,128,0.28)` | `--interface--menu-divider` | 1 | footer |
| Interface/Overlay | `rgba(0,0,0,0.4)` | `--interface--overlay` | 1 | footer |
| Interface/Stage | `rgba(0,0,0,0.09)` | `--interface--stage` | 1 | — |
| Interface/Dialog backdrop | `rgba(10,10,10,0.45)` | `--interface--dialog-backdrop` | 0 | head |
| Burger/Outline | `#302017` | `--burger--outline` | 28 | — |
| Burger/Bun | `#f9b452` | `--burger--bun` | 2 | — |
| Burger/Bun shade | `#df8238` | `--burger--bun-shade` | 2 | — |
| Burger/Lettuce | `#a4c85d` | `--burger--lettuce` | 3 | — |
| Burger/Tomato | `#ed5b44` | `--burger--tomato` | 1 | — |
| Burger/Tomato highlight | `#ff8b68` | `--burger--tomato-highlight` | 1 | — |
| Burger/Patty | `#805038` | `--burger--patty` | 1 | — |
| Burger/Patty shade | `#623a29` | `--burger--patty-shade` | 1 | — |
| Burger/Seeds | `#fff2bf` | `--burger--seeds` | 4 | — |
| Print/Halftone | `#30071f` | `--print--halftone` | 0 | head |
| Print/Stage dots | `#30122155` | `--print--stage-dots` | 0 | head |

## Native style readback

Base, responsive and interaction states from Webflow. Variable references are shown by CSS name. Shadow components use the same variable IDs as the palette.

| Class | Breakpoint | State | Property | Value |
| --- | --- | --- | --- | --- |
| `.wb-tip` | base | default | background-color | `var(--interface--ink)` |
| `.wb-tip` | base | default | color | `var(--interface--white)` |
| `.wb-code-title` | base | default | font-family | `var(--type--display)` |
| `.wb-thumb-left` | base | default | background-color | `var(--interface--ink)` |
| `.wb-thumb-right` | base | default | background-color | `var(--interface--ink)` |
| `.launch-intro` | base | default | font-family | `var(--type--sans-serif)` |
| `.wb-value` | base | default | border-top-color | `var(--interface--ink)` |
| `.wb-value` | base | default | border-right-color | `var(--interface--ink)` |
| `.wb-value` | base | default | border-bottom-color | `var(--interface--ink)` |
| `.wb-value` | base | default | border-left-color | `var(--interface--ink)` |
| `.wb-value` | base | default | background-color | `var(--interface--white)` |
| `.wb-value` | base | default | color | `var(--interface--ink)` |
| `.wb-number` | base | default | border-top-color | `var(--interface--input-border)` |
| `.wb-number` | base | default | border-right-color | `var(--interface--input-border)` |
| `.wb-number` | base | default | border-bottom-color | `var(--interface--input-border)` |
| `.wb-number` | base | default | border-left-color | `var(--interface--input-border)` |
| `.wb-number` | base | default | background-color | `var(--interface--white)` |
| `.wb-number` | base | default | color | `var(--interface--ink)` |
| `.sb-nav-bar` | base | default | background-color | `var(--brand--cream)` |
| `.wb-thumb-over` | base | default | background-color | `var(--interface--ink)` |
| `.wb-heading` | base | default | font-family | `var(--type--display)` |
| `.wb-panel` | base | default | background-color | `var(--interface--white)` |
| `.wb-panel` | base | default | box-shadow | `0 8px 40px 0 var(--interface--panel-shadow)` |
| `.wb-panel` | base | default | font-family | `var(--type--sans-serif)` |
| `.wb-panel` | base | default | color | `var(--interface--ink)` |
| `.wb-row` | base | default | border-top-color | `var(--interface--divider)` |
| `.wb-row` | base | default | color | `var(--interface--ink)` |
| `.wb-colour` | base | default | border-top-color | `var(--interface--input-border)` |
| `.wb-colour` | base | default | border-right-color | `var(--interface--input-border)` |
| `.wb-colour` | base | default | border-bottom-color | `var(--interface--input-border)` |
| `.wb-colour` | base | default | border-left-color | `var(--interface--input-border)` |
| `.wb-step` | base | default | border-top-color | `var(--interface--selected)` |
| `.wb-note` | base | default | color | `var(--interface--notice)` |
| `.launch-cover` | base | default | background-color | `var(--brand--pink)` |
| `.launch-cover` | base | default | font-family | `var(--type--display)` |
| `.launch-cover` | base | default | color | `var(--brand--ink)` |
| `.sb-nav-link` | medium | default | border-bottom-color | `var(--interface--menu-divider)` |
| `.launch-word` | base | default | font-family | `var(--type--script)` |
| `.launch-word` | base | default | color | `var(--brand--ink)` |
| `.launch-word` | base | default | text-shadow | `1px 2px 0px var(--brand--cream)` |
| `.launch-end` | base | default | font-family | `var(--type--script)` |
| `.launch-end` | base | default | color | `var(--brand--ink)` |
| `.launch-end` | base | default | text-shadow | `4px 5px 0px var(--brand--yellow)` |
| `.launch-end` | small | default | text-shadow | `2px 3px 0px var(--brand--yellow)` |
| `.launch-strip` | base | default | border-top-color | `var(--brand--ink)` |
| `.launch-strip` | base | default | border-bottom-color | `var(--brand--ink)` |
| `.launch-strip` | base | default | background-color | `var(--brand--yellow)` |
| `.launch-strip` | small | default | border-top-color | `var(--brand--ink)` |
| `.launch-strip` | small | default | border-bottom-color | `var(--brand--ink)` |
| `.launch-info` | base | default | border-top-color | `var(--brand--ink)` |
| `.launch-info` | base | default | border-right-color | `var(--brand--ink)` |
| `.launch-info` | base | default | border-bottom-color | `var(--brand--ink)` |
| `.launch-info` | base | default | border-left-color | `var(--brand--ink)` |
| `.launch-num` | base | default | border-top-color | `var(--brand--ink)` |
| `.launch-num` | base | default | border-right-color | `var(--brand--ink)` |
| `.launch-num` | base | default | border-bottom-color | `var(--brand--ink)` |
| `.launch-num` | base | default | border-left-color | `var(--brand--ink)` |
| `.launch-num` | base | default | background-color | `var(--brand--pink)` |
| `.launch-menu-label` | base | default | color | `var(--brand--cream)` |
| `.wb-panel-title` | base | default | font-family | `var(--type--display)` |
| `.wb-page` | base | default | background-color | `var(--brand--cream)` |
| `.wb-page` | base | default | font-family | `var(--type--display)` |
| `.wb-page` | base | default | color | `var(--brand--ink)` |
| `.launch-guide` | base | default | border-top-color | `var(--brand--ink)` |
| `.launch-guide` | base | default | background-color | `var(--brand--yellow)` |
| `.wb-tool` | base | default | border-top-color | `var(--brand--ink)` |
| `.wb-tool` | base | default | border-right-color | `var(--brand--ink)` |
| `.wb-tool` | base | default | border-bottom-color | `var(--brand--ink)` |
| `.wb-tool` | base | default | border-left-color | `var(--brand--ink)` |
| `.wb-tool` | base | default | box-shadow | `6px 7px 0px 0px var(--brand--ink)` |
| `.wb-tool` | base | default | font-family | `var(--type--sans-serif)` |
| `.wb-tool` | small | default | border-top-color | `var(--brand--ink)` |
| `.wb-tool` | small | default | border-right-color | `var(--brand--ink)` |
| `.wb-tool` | small | default | border-bottom-color | `var(--brand--ink)` |
| `.wb-tool` | small | default | border-left-color | `var(--brand--ink)` |
| `.wb-tool` | small | default | box-shadow | `4px 5px 0px 0px var(--brand--ink)` |
| `.wb-pick` | base | default | background-color | `var(--interface--controls)` |
| `.wb-pick` | base | default | color | `var(--interface--ink)` |
| `.wb-segments` | base | default | background-color | `var(--interface--white)` |
| `.sb-brand-burger-top` | base | default | border-top-color | `var(--burger--outline)` |
| `.sb-brand-burger-top` | base | default | border-right-color | `var(--burger--outline)` |
| `.sb-brand-burger-top` | base | default | border-bottom-color | `var(--burger--outline)` |
| `.sb-brand-burger-top` | base | default | border-left-color | `var(--burger--outline)` |
| `.sb-brand-burger-top` | base | default | background-color | `var(--burger--bun)` |
| `.sb-brand-burger-top` | base | default | box-shadow | `inset 0px -0.23em 0px 0px var(--burger--bun-shade)` |
| `.wb-side` | base | default | border-right-color | `var(--brand--ink)` |
| `.wb-side` | base | default | background-color | `var(--brand--cream)` |
| `.wb-segment` | base | default | background-color | `var(--interface--controls)` |
| `.wb-segment` | base | default | color | `var(--interface--ink)` |
| `.wb-item` | base | default | border-top-color | `var(--interface--divider)` |
| `.sb-brand-burger-lettuce` | base | default | border-top-color | `var(--burger--outline)` |
| `.sb-brand-burger-lettuce` | base | default | border-right-color | `var(--burger--outline)` |
| `.sb-brand-burger-lettuce` | base | default | border-bottom-color | `var(--burger--outline)` |
| `.sb-brand-burger-lettuce` | base | default | border-left-color | `var(--burger--outline)` |
| `.sb-brand-burger-lettuce` | base | default | background-color | `var(--burger--lettuce)` |
| `.wb-field` | base | default | border-top-color | `var(--interface--input-border)` |
| `.wb-field` | base | default | border-right-color | `var(--interface--input-border)` |
| `.wb-field` | base | default | border-bottom-color | `var(--interface--input-border)` |
| `.wb-field` | base | default | border-left-color | `var(--interface--input-border)` |
| `.wb-field` | base | default | background-color | `var(--interface--white)` |
| `.wb-field` | base | default | color | `var(--interface--ink)` |
| `.sb-nav-action` | base | default | background-color | `var(--interface--ink)` |
| `.sb-nav-action` | base | default | color | `var(--interface--white)` |
| `.wb-switch` | base | default | background-color | `var(--interface--switch)` |
| `.sb-brand-burger-fold-drop` | base | default | border-top-color | `var(--burger--outline)` |
| `.sb-brand-burger-fold-drop` | base | default | border-right-color | `var(--burger--outline)` |
| `.sb-brand-burger-fold-drop` | base | default | border-bottom-color | `var(--burger--outline)` |
| `.sb-brand-burger-fold-drop` | base | default | border-left-color | `var(--burger--outline)` |
| `.sb-brand-burger-fold-drop` | base | default | background-color | `var(--burger--lettuce)` |
| `.launch-footer` | base | default | border-top-color | `var(--brand--ink)` |
| `.launch-footer` | base | default | background-color | `var(--brand--pink)` |
| `.wb-unit` | base | default | color | `var(--interface--muted-text)` |
| `.wb-knob` | base | default | background-color | `var(--interface--white)` |
| `.wb-link` | base | default | color | `var(--interface--ink)` |
| `.sb-brand-burger-fold-lift` | base | default | border-top-color | `var(--burger--outline)` |
| `.sb-brand-burger-fold-lift` | base | default | border-right-color | `var(--burger--outline)` |
| `.sb-brand-burger-fold-lift` | base | default | border-bottom-color | `var(--burger--outline)` |
| `.sb-brand-burger-fold-lift` | base | default | border-left-color | `var(--burger--outline)` |
| `.sb-brand-burger-fold-lift` | base | default | background-color | `var(--burger--lettuce)` |
| `.wb-reset` | base | default | color | `var(--interface--ink)` |
| `.wb-tree` | base | default | background-color | `var(--interface--controls)` |
| `.wb-foot` | base | default | border-top-color | `var(--brand--ink)` |
| `.wb-branch` | base | default | border-left-color | `var(--interface--tree-line)` |
| `.launch-question` | base | hover | background-color | `var(--brand--pink)` |
| `.launch-question` | base | focus-visible | background-color | `var(--brand--pink)` |
| `.launch-how` | base | default | color | `var(--brand--ink)` |
| `.launch-faq` | base | default | border-top-color | `var(--brand--ink)` |
| `.launch-faq` | base | default | background-color | `var(--brand--cream)` |
| `.launch-seal` | base | default | box-shadow | `3px 4px 0px 0px var(--brand--ink)` |
| `.sb-nav` | base | default | border-bottom-color | `var(--brand--ink)` |
| `.sb-nav` | base | default | background-color | `var(--brand--pink)` |
| `.sb-nav` | base | default | font-family | `var(--type--display)` |
| `.sb-nav` | base | default | color | `var(--brand--ink)` |
| `.sb-nav-dim` | medium | default | background-color | `var(--interface--overlay)` |
| `.wb-title` | base | default | font-family | `var(--type--display)` |
| `.launch-band` | base | default | background-color | `var(--brand--pink)` |
| `.launch-detail` | base | default | border-top-color | `var(--brand--ink)` |
| `.launch-link` | base | default | color | `var(--brand--ink)` |
| `.sb-nav-button` | base | default | background-color | `var(--brand--ink)` |
| `.sb-nav-button` | base | default | color | `var(--brand--cream)` |
| `.sb-brand-burger-tomato` | base | default | border-top-color | `var(--burger--outline)` |
| `.sb-brand-burger-tomato` | base | default | border-right-color | `var(--burger--outline)` |
| `.sb-brand-burger-tomato` | base | default | border-bottom-color | `var(--burger--outline)` |
| `.sb-brand-burger-tomato` | base | default | border-left-color | `var(--burger--outline)` |
| `.sb-brand-burger-tomato` | base | default | background-color | `var(--burger--tomato)` |
| `.sb-brand-burger-tomato` | base | default | box-shadow | `inset 0px -0.105em 0px 0px var(--burger--tomato-highlight)` |
| `.wb-hint` | base | default | color | `var(--interface--muted-text)` |
| `.wb-field-wide` | base | default | border-top-color | `var(--interface--input-border)` |
| `.wb-field-wide` | base | default | border-right-color | `var(--interface--input-border)` |
| `.wb-field-wide` | base | default | border-bottom-color | `var(--interface--input-border)` |
| `.wb-field-wide` | base | default | border-left-color | `var(--interface--input-border)` |
| `.wb-field-wide` | base | default | background-color | `var(--interface--white)` |
| `.wb-field-wide` | base | default | color | `var(--interface--ink)` |
| `.sb-brand-burger-patty` | base | default | border-top-color | `var(--burger--outline)` |
| `.sb-brand-burger-patty` | base | default | border-right-color | `var(--burger--outline)` |
| `.sb-brand-burger-patty` | base | default | border-bottom-color | `var(--burger--outline)` |
| `.sb-brand-burger-patty` | base | default | border-left-color | `var(--burger--outline)` |
| `.sb-brand-burger-patty` | base | default | background-color | `var(--burger--patty)` |
| `.sb-brand-burger-patty` | base | default | box-shadow | `inset 0px -0.13em 0px 0px var(--burger--patty-shade)` |
| `.wb-layout` | base | default | font-family | `var(--type--display)` |
| `.wb-layout` | base | default | color | `var(--interface--ink)` |
| `.wb-ease` | base | default | border-top-color | `var(--interface--divider)` |
| `.wb-copy` | base | default | border-top-color | `var(--brand--ink)` |
| `.wb-copy` | base | default | border-right-color | `var(--brand--ink)` |
| `.wb-copy` | base | default | border-bottom-color | `var(--brand--ink)` |
| `.wb-copy` | base | default | border-left-color | `var(--brand--ink)` |
| `.wb-copy` | base | default | background-color | `var(--brand--yellow)` |
| `.wb-copy` | base | default | box-shadow | `3px 4px 0px 0px var(--brand--ink)` |
| `.wb-copy` | base | default | font-family | `var(--type--display)` |
| `.wb-copy` | base | default | color | `var(--interface--ink)` |
| `.sb-brand-burger-bottom` | base | default | border-top-color | `var(--burger--outline)` |
| `.sb-brand-burger-bottom` | base | default | border-right-color | `var(--burger--outline)` |
| `.sb-brand-burger-bottom` | base | default | border-bottom-color | `var(--burger--outline)` |
| `.sb-brand-burger-bottom` | base | default | border-left-color | `var(--burger--outline)` |
| `.sb-brand-burger-bottom` | base | default | background-color | `var(--burger--bun)` |
| `.sb-brand-burger-bottom` | base | default | box-shadow | `inset 0px -0.20em 0px 0px var(--burger--bun-shade)` |
| `.wb-part` | base | default | font-family | `var(--type--display)` |
| `.launch-line` | base | default | font-family | `var(--type--display)` |
| `.wb-also` | base | default | color | `var(--interface--muted-text)` |
| `.wb-thumb` | base | default | border-top-color | `var(--brand--ink)` |
| `.wb-thumb` | base | default | border-right-color | `var(--brand--ink)` |
| `.wb-thumb` | base | default | border-bottom-color | `var(--brand--ink)` |
| `.wb-thumb` | base | default | border-left-color | `var(--brand--ink)` |
| `.wb-thumb` | base | default | background-color | `var(--brand--cream)` |
| `.wb-message` | base | default | color | `var(--interface--muted-text)` |
| `.sb-brand-burger-seed-1` | base | default | background-color | `var(--burger--seeds)` |
| `.launch-build` | base | default | border-top-color | `var(--brand--ink)` |
| `.launch-build` | base | default | border-right-color | `var(--brand--ink)` |
| `.launch-build` | base | default | border-bottom-color | `var(--brand--ink)` |
| `.launch-build` | base | default | border-left-color | `var(--brand--ink)` |
| `.launch-build` | base | default | background-color | `var(--brand--yellow)` |
| `.launch-build` | base | default | box-shadow | `4px 5px 0px 0px var(--brand--ink)` |
| `.launch-build` | base | default | color | `var(--brand--ink)` |
| `.launch-build` | small | default | border-top-color | `var(--brand--ink)` |
| `.launch-build` | small | default | border-right-color | `var(--brand--ink)` |
| `.launch-build` | small | default | border-bottom-color | `var(--brand--ink)` |
| `.launch-build` | small | default | border-left-color | `var(--brand--ink)` |
| `.launch-build` | small | default | box-shadow | `3px 4px 0px 0px var(--brand--ink)` |
| `.wb-format` | base | default | color | `var(--interface--ink)` |
| `.wb-play` | base | default | background-color | `var(--interface--ink)` |
| `.wb-play` | base | default | color | `var(--interface--white)` |
| `.wb-thumb-bar` | base | default | background-color | `var(--interface--ink)` |
| `.wb-stage` | base | default | background-color | `var(--interface--stage)` |
| `.wb-stage` | small | default | border-bottom-color | `var(--brand--ink)` |
| `.sb-brand-burger-seed-2` | base | default | background-color | `var(--burger--seeds)` |
| `.wb-code` | base | default | background-color | `var(--interface--white)` |
| `.wb-code` | base | default | font-family | `var(--type--sans-serif)` |
| `.wb-code` | base | default | color | `var(--interface--ink)` |
| `.wb-thumb-drop` | base | default | background-color | `var(--interface--ink)` |
| `.sb-brand-burger-seed-3` | base | default | background-color | `var(--burger--seeds)` |
| `.launch-heading` | base | default | font-family | `var(--type--script)` |
| `.launch-heading` | base | default | text-shadow | `3px 4px 0px var(--brand--coral)` |
| `.wb-device` | base | default | background-color | `var(--interface--controls)` |
| `.wb-device` | base | default | color | `var(--interface--ink)` |
| `.wb-thumb-full` | base | default | background-color | `var(--interface--ink)` |
| `.wb-toggle` | base | default | border-top-color | `var(--brand--ink)` |
| `.wb-toggle` | base | default | border-right-color | `var(--brand--ink)` |
| `.wb-toggle` | base | default | border-bottom-color | `var(--brand--ink)` |
| `.wb-toggle` | base | default | border-left-color | `var(--brand--ink)` |
| `.wb-toggle` | base | default | background-color | `var(--interface--white)` |
| `.wb-toggle` | base | default | color | `var(--interface--ink)` |
| `.sb-brand-burger-seed-4` | base | default | background-color | `var(--burger--seeds)` |
