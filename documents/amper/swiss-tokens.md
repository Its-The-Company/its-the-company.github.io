---
layout: "default"
title: "The Swiss token sheet for the app (T-6218)"
section: "documents"
description: "This sheet holds every value the theme layer (T-6219, Idris) needs for three sets: Swiss, Paper and Studio. It covers the colours in light, dark and Increase Contrast, the type scale and how it maps onto Dynamic Type\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/swiss-tokens.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 39 · Sun Nov 29</span><span><code>pywidget/docs/design/swiss-tokens.md</code></span></div><h1>The Swiss token sheet for the app (T-6218)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-11-29. Step 1 of [`ops/plans/swiss-theme-layer.md`](../company/swiss-theme-layer.html). an Investor asked for it on #325 (c7259685913), 12:25 PM ET), and `creative/approved.md` item 10 records the approval.

This sheet holds every value the theme layer (T-6219, Idris) needs for three sets: **Swiss**, **Paper** and **Studio**. It covers the colours in light, dark and Increase Contrast, the type scale and how it maps onto Dynamic Type, the spacing, the grid, the corner radii and the rules. Section 8 is a contrast table that a script works out from the tables in this file, section 9 holds that script, and section 10 records what review settled and what is still open. Nothing here changes the app on its own. Screens start reading these values in T-6220 and T-6221.

- **Swiss** is the default look for now (item 10). Its light values come from `pywidget/docs/design/new-look/swiss.py` (`INKS["light"]`, the grid constants and the CSS block). Its dark values use **Studio's black and dark greys**, with the signal-red accent (item 10, Q3). They are *not* swiss.py's own dark set (`#101010` and its greys).
- **Paper** is given exactly as the app ships it today in `pywidget/ios/Shared/Theme.xcassets` (the catalogue's light column).
- **Studio is black and dark grey** (item 9: "the Studio design should NOT be purple: please make this plain black or dark grey"). The layer's Studio set is the **Studio grey** columns in sections 2.2 and 3. They are made by T-4680's rule: each hued value becomes the neutral grey of the same relative luminance, so the accent `#A08BFF` becomes `#9C9C9C` and the pill's second stop becomes `#B4B4B4`. The catalogue's own dark column still has navy grounds and a violet accent. It is listed beside the grey columns, marked **Studio** and **Studio IC**, as the record of what ships today and where each grey came from. The layer doesn't use it.

## 1. How the sets fit together

- **A set covers one appearance.** Item 9 lets people design light and dark separately, so the layer's basic unit is one appearance's set. A *look* is a pair of sets, one for light and one for dark.
  - **Swiss** is a look with two sets: *Swiss light* and *Swiss dark*.
  - **Paper and Studio** is *Paper* in light with *Studio grey* in dark. Today the app draws the catalogue's navy Studio in dark. It turns grey when its screens read the layer (T-6220 and T-6221).
- **Each set has an Increase Contrast twin** (marked IC below). It is used when the person turns on Increase Contrast, and it takes text to 7:1, as the asset catalogue's "high" variants do today. Every set has the same tokens, so a screen never has to ask which set it's in.
- **Two tokens are new:** `field` and `rule`. Swiss needs them for its grey field under widgets and its heavy black rules. Paper and Studio get values for both, so all three sets have the same shape.
- **Left out of the sets: the widget tokens.** `WidgetCardStart`, `WidgetCardEnd` and the seven `WidgetOnCard*` tokens colour the premade widgets. Item 9 says premades use Paper and Studio for now, and Swiss leaves widgets in their own colours (README section 10). These tokens stay in the asset catalogue, which the widget extension reads, and the theme layer doesn't hold them.
- **Also left out:** the extra editor themes (Ember, Fern and Graphite, item 5, in `App/EditorThemes.xcassets`; free to everyone since #410 C). They are code colours the person picks, and the look doesn't change them. Swiss adds its own code colours (section 3), which are used when the editor theme follows the look.

## 2. Colours

### 2.1 Swiss

Names follow the asset catalogue's colour sets (`Theme/BgCanvas` becomes `bgCanvas`), so the layer can map them one to one.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2.1 Swiss, scrolls sideways" style="--tw:881px" markdown="1">

| Token | What it colours | Swiss light | Swiss light IC | Swiss dark | Swiss dark IC |
|---|---|---|---|---|---|
| `bgCanvas` | the screen's ground | `#FFFFFF` | `#FFFFFF` | `#0C0C0C` | `#0C0C0C` |
| `bgSurface` | cards, lists, the run card | `#FFFFFF` | `#FFFFFF` | `#191919` | `#191919` |
| `bgRaised` | sheets, menus, the add button's panel | `#FFFFFF` | `#FFFFFF` | `#232323` | `#232323` |
| `bgSunken` | wells, inputs, quiet fills | `#F1F1EF` | `#F1F1EF` | `#070707` | `#070707` |
| `bgEditor` | the code page | `#FFFFFF` | `#FFFFFF` | `#121212` | `#121212` |
| `bgConsole` | the console | `#F1F1EF` | `#F1F1EF` | `#0A0A0A` | `#0A0A0A` |
| `field` | NEW: the flat field under a card's widget, Gallery tiles, the Builder stage | `#F1F1EF` | `#F1F1EF` | `#191919` | `#191919` |
| `lineHairline` | hairlines (decorative) | `#D6D6D3` | `#8B8B89` | `#2C2C2C` | `#414141` |
| `lineStrong` | borders that carry meaning (3:1) | `#8B8B89` | `#6E6E6B` | `#6D6D6D` | `#8A8A8A` |
| `rule` | NEW: the heavy rules on cards, section heads and the run card | `#111111` | `#111111` | `#F0F0F0` | `#F0F0F0` |
| `textPrimary` | words | `#111111` | `#111111` | `#F0F0F0` | `#F0F0F0` |
| `textSecondary` | second-line words, captions | `#595959` | `#515151` | `#AFAFAF` | `#AFAFAF` |
| `textTertiary` | the quietest words still read (4.5:1) | `#6B6B69` | `#515151` | `#929292` | `#AEAEAE` |
| `textOnAccent` | words on a filled accent button | `#FFFFFF` | `#FFFFFF` | `#140404` | `#140404` |
| `accent` | buttons, links, the chosen block, the tab you're on, a switch that is on | `#C8281D` | `#A70201` | `#FF6B5B` | `#FF8E7F` |
| `accent2` | the second stop of a filled pill | `#C8281D` | `#A70201` | `#FF6B5B` | `#FF8E7F` |
| `accentSoft` | chips and wells behind accent icons | `#F1F1EF` | `#F1F1EF` | `#232323` | `#232323` |
| `statusSuccess` | finished, done | `#111111` | `#111111` | `#F0F0F0` | `#F0F0F0` |
| `statusWarning` | a warning (always with its symbol) | `#111111` | `#111111` | `#F0F0F0` | `#F0F0F0` |
| `statusDanger` | an error, a destructive action | `#C8281D` | `#A70201` | `#FF6B5B` | `#FF8E7F` |
| `glassFill` | the floating bar's fill | `#FFFFFF` | `#FFFFFF` | `#232323@0.55` | `#232323@0.85` |
| `glassStroke` | the floating bar's edge | `#D6D6D3` | `#8B8B89` | `#FFFFFF@0.14` | `#FFFFFF@0.14` |
| `keyBg` | a key on the extra-keys row | `#FFFFFF` | `#FFFFFF` | `#313131` | `#313131` |
| `keyBgAlt` | the row behind the keys | `#E3E3E3` | `#E3E3E3` | `#1F1F1F` | `#1F1F1F` |
| `keyText` | a key's label | `#111111` | `#111111` | `#F0F0F0` | `#F0F0F0` |

</div>


How the Swiss values were chosen:

- **Light** uses swiss.py's values as drawn: ground and surface `#FFFFFF`, fill and field `#F1F1EF`, line `#D6D6D3`, text `#111111`, second text `#595959` and accent `#C8281D`. swiss.py has no raised, editor, console, tertiary, key or glass colours. They are filled from its own values: raised and editor are white, console is the fill grey, and tertiary `#6B6B69` sits between the second text and the hairline, at 4.72:1 on the fill grey. `lineStrong` `#8B8B89` is the hairline darkened in OKLCH lightness until it reaches 3:1 on the fill grey.
- **Dark grounds and hairlines are Studio's, turned grey.** Each Studio ground, hairline and text grey in the catalogue is replaced by the neutral grey with the same relative luminance. This is the rule T-4680 used to redraw the #291 mockups and that `widgets/render.py` documents (`#0A0C13` becomes `#0C0C0C`, `#151926` becomes `#191919`, `#1E2333` becomes `#232323`, and so on). No dark grey carries a hue.
- **`lineStrong` is not luminance-matched. It is <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> to its floor.** Studio's `#394158` turned grey would be `#414141`, which is only 1.5:1 on the grounds. So `lineStrong` is the darkest grey that reaches 3:1 on `bgRaised` (the lightest of the three grounds it borders), which is `#6D6D6D` at 3.04:1. In IC it is the darkest grey that reaches 4.5:1 there, which is `#8A8A8A` at 4.55:1. Studio grey uses the same two values.
- **The dark red is `#FF6B5B`, swiss.py's lighter signal red, kept as drawn.** On Studio's greys it reaches 4.65:1 even on the lightest ground it could sit on (the key grey `#313131`) and 5.62:1 on `bgRaised`. Near-black words on it (`#140404`) reach 7.16:1. With the signal hue held fixed (OKLCH hue 29), the darkest red that still reaches 4.5:1 on every ground is `#FE6856`, which is almost the same colour, so a darker red isn't possible. The IC red `#FF8E7F` is the same hue, lightened until it reaches 7:1 on every ground.
- **The light IC red is `#A70201`.** This is `#C8281D` darkened in OKLCH lightness until it reaches 7:1 on the fill grey. White on it reaches 7.92:1. The hue stays the same, but the chroma is cut back to fit sRGB.
- **One accent, and no other hue in the app's own drawing** (README section 10). `statusSuccess` is the text colour, because Swiss says "finished" with the word and the check mark, not with green. `statusDanger` is the accent red. `statusWarning` is the text colour, and a warning is always the text colour plus its triangle symbol. The Swiss frames never drew a warning. Idris settled this in his review of this sheet: the warning is the words and the symbol, with no second hue. `accentSoft` is a plain grey (the fill grey in light, the raised grey in dark), so chips behind red icons don't add a pink. `accent2` is the same as `accent`, because Swiss has no gradient.
- **`rule` is the text colour.** It's black in light and near-white in dark, as swiss.py's `rule`. The rule widths are in section 5.

### 2.2 Paper, and Studio in grey

The Paper, Paper IC, Studio and Studio IC columns are read from `Shared/Theme.xcassets` (Paper is "any", Paper IC is "high", Studio is "dark", Studio IC is "dark + high"). `field` is `bgSunken`, which is what the Gallery tiles fill with today (`GalleryView.swift`). `rule` is the text colour. Paper and Studio draw no heavy rules (their rule widths are 0 in section 5), but the token still has a value that reads.

The **Studio grey** and **Studio grey IC** columns are the layer's Studio. Each is made from the shipped column beside it by T-4680's rule, as above. The accent is `#9C9C9C` (IC `#B5B5B5`), `accent2` is `#B4B4B4`, `accentSoft` is `#2A2A2A` and the words on the accent are `#121212`, as in the redrawn mockups (`documents/restructuring/04-mockups/a`). The status colours keep their hue, as T-4680 kept them. Two values are lifted to their floors rather than matched:

- **`lineStrong`** is `#6D6D6D`, and `#8A8A8A` in IC, the same as Swiss dark (section 2.1). Matched, it would be `#414141` and `#6D6D6D`, and the normal one would be under 3:1.
- **IC `textSecondary`** is `#B5B5B5`, the darkest grey that reaches 7:1 on `accentSoft` `#2A2A2A`. Matched, it would be `#AFAFAF` at 6.54:1. This is the same shortfall the shipped Studio IC has (6.62:1, section 8).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2.2 Paper, and Studio in grey, scrolls sideways" style="--tw:729px" markdown="1">

| Token | Paper | Paper IC | Studio | Studio IC | Studio grey | Studio grey IC |
|---|---|---|---|---|---|---|
| `bgCanvas` | `#F7F5F0` | `#F7F5F0` | `#0A0C13` | `#0A0C13` | `#0C0C0C` | `#0C0C0C` |
| `bgSurface` | `#FFFFFF` | `#FFFFFF` | `#151926` | `#151926` | `#191919` | `#191919` |
| `bgRaised` | `#FFFFFF` | `#FFFFFF` | `#1E2333` | `#1E2333` | `#232323` | `#232323` |
| `bgSunken` | `#EEEBE4` | `#EEEBE4` | `#06070C` | `#06070C` | `#070707` | `#070707` |
| `bgEditor` | `#FCFBF8` | `#FCFBF8` | `#0E1120` | `#0E1120` | `#121212` | `#121212` |
| `bgConsole` | `#F3F1EB` | `#F3F1EB` | `#080A12` | `#080A12` | `#0A0A0A` | `#0A0A0A` |
| `field` | `#EEEBE4` | `#EEEBE4` | `#06070C` | `#06070C` | `#070707` | `#070707` |
| `lineHairline` | `#E3DFD6` | `#C9C4B8` | `#262C3E` | `#394158` | `#2C2C2C` | `#414141` |
| `lineStrong` | `#C9C4B8` | `#8C877C` | `#394158` | `#646C86` | `#6D6D6D` | `#8A8A8A` |
| `rule` | `#1C1B19` | `#1C1B19` | `#EEF0F8` | `#EEF0F8` | `#F0F0F0` | `#F0F0F0` |
| `textPrimary` | `#1C1B19` | `#1C1B19` | `#EEF0F8` | `#EEF0F8` | `#F0F0F0` | `#F0F0F0` |
| `textSecondary` | `#5C5850` | `#514D46` | `#A9AFC5` | `#A9AFC5` | `#AFAFAF` | `#B5B5B5` |
| `textTertiary` | `#6A665D` | `#514D45` | `#8A91AA` | `#A6ADC7` | `#929292` | `#AEAEAE` |
| `textOnAccent` | `#FFFFFF` | `#FFFFFF` | `#120A33` | `#120A33` | `#121212` | `#121212` |
| `accent` | `#2350B0` | `#1B47A6` | `#A08BFF` | `#B6ABFC` | `#9C9C9C` | `#B5B5B5` |
| `accent2` | `#2350B0` | `#1B47A6` | `#FF9B6A` | `#FF9B6A` | `#B4B4B4` | `#B4B4B4` |
| `accentSoft` | `#E4EBF8` | `#E4EBF8` | `#2A2350` | `#2A2350` | `#2A2A2A` | `#2A2A2A` |
| `statusSuccess` | `#1D7442` | `#075A2F` | `#4FD39A` | `#4FD39A` | `#4FD39A` | `#4FD39A` |
| `statusWarning` | `#8F5400` | `#714309` | `#FFC266` | `#FFC266` | `#FFC266` | `#FFC266` |
| `statusDanger` | `#B3261E` | `#9F0808` | `#FF7A8A` | `#FE8C97` | `#FF7A8A` | `#FE8C97` |
| `glassFill` | `#FFFFFF` | `#FFFFFF` | `#1E2333@0.55` | `#1E2333@0.85` | `#232323@0.55` | `#232323@0.85` |
| `glassStroke` | `#E3DFD6` | `#C9C4B8` | `#FFFFFF@0.14` | `#FFFFFF@0.14` | `#FFFFFF@0.14` | `#FFFFFF@0.14` |
| `keyBg` | `#FFFFFF` | `#FFFFFF` | `#2A3044` | `#2A3044` | `#313131` | `#313131` |
| `keyBgAlt` | `#E7E3DA` | `#E7E3DA` | `#1A1F2E` | `#1A1F2E` | `#1F1F1F` | `#1F1F1F` |
| `keyText` | `#1C1B19` | `#1C1B19` | `#EEF0F8` | `#EEF0F8` | `#F0F0F0` | `#F0F0F0` |

</div>


## 3. Code colours

The editor stays calm in Swiss: black and greys, with keywords and numbers in red (swiss.py: `sx-kw` and `sx-num` are the accent, `sx-str` and `sx-com` are the second text). Most roles reuse a colour token, as the "Same as" column says. Three are new values:

- **`code.currentLine`** is a step off the page (`#F7F7F6` in light, Studio's current-line grey `#1A1A1A` in dark).
- **`code.selection`** is the darkest grey every code colour still reaches its floor on: `#E8E8E8` in light, `#333333` in dark, and `#F1F1F1` and `#232323` in the IC sets.
- **`code.findMatch`** is item 3's pale amber, which is approved for every editor theme (`#FAE6D4` light, `#3B2602` dark). The IC sets move it one step, to `#FEEFE1` and `#321F00`, so the IC red and greys reach 7:1 on it. It is the one other hue in Swiss, and it appears only while searching.

Paper and Studio are the catalogue's `Syntax/` sets, Quill light and Lumen dark, as shipped. T-0635 gave the catalogue's `findMatch` item 3's amber too (`#FAE6D4`, `#3B2602`); its Increase Contrast sets keep the fill and move the words, two light ones and six dark ones by one step each, so every code colour reaches 7:1 on it. Studio grey takes Swiss's four ambers. In every theme the current match keeps the selection colour, so it stands apart from the other matches.

**Lumen's violet `#C59BFF` doesn't stay in Studio.** Lumen is not one of item 5's separately approved editor themes (those are Ember, Fern and Graphite). It is Studio's own code theme, approved with Studio in item 2, and item 9 changes item 2's Studio to "not purple". So in the Studio grey columns the violet roles take the grey of the same luminance: the keyword is `#AEAEAE` (IC `#B5B5B5`), the caret is the grey accent `#9C9C9C`, and the selection, marked-text and current-line grounds and the blue-tinted greys (text, comment, operator, gutter, invisibles) turn grey the same way. Lumen's other hues aren't purple, so they stay: green strings, orange numbers, blue functions, yellow types, pink builtins and decorators, and the red error. Two IC values moved one step to reach 7:1 on the greyed marked-text ground (`#2A2A2A`, a little lighter than `#2A2350` was). The pink `#FC96B7` became `#F999B7` and the error `#FF97A0` became `#FD99A1`, at the same OKLCH hue within half a degree.

This leaves keywords in the same grey as operators (and, in IC, as comments too), so Studio's code has no keyword colour of its own. A keyword hue to replace the violet would be a new hue for Studio, which item 9 lists as not approved. So it can't be chosen here. It would come back as its own proposal with previews (section 10). Until then, a person who wants coloured keywords can pick Ember, Fern or Graphite.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3. Code colours, scrolls sideways" style="--tw:1492px" markdown="1">

| Token | Same as | Swiss light | Swiss light IC | Swiss dark | Swiss dark IC | Paper | Paper IC | Studio | Studio IC | Studio grey | Studio grey IC |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `code.bg` | bgEditor | `#FFFFFF` | `#FFFFFF` | `#121212` | `#121212` | `#FCFBF8` | `#FCFBF8` | `#0E1120` | `#0E1120` | `#121212` | `#121212` |
| `code.text` | textPrimary | `#111111` | `#111111` | `#F0F0F0` | `#F0F0F0` | `#1C1B19` | `#1C1B19` | `#E6E9F5` | `#E6E9F5` | `#E9E9E9` | `#E9E9E9` |
| `code.comment` | textSecondary | `#595959` | `#515151` | `#AFAFAF` | `#AFAFAF` | `#6B675E` | `#504C44` | `#9198B5` | `#ADB5D2` | `#999999` | `#B5B5B5` |
| `code.keyword` | accent | `#C8281D` | `#A70201` | `#FF6B5B` | `#FF8E7F` | `#8A2F8F` | `#7F2384` | `#C59BFF` | `#CAA4FF` | `#AEAEAE` | `#B5B5B5` |
| `code.string` | textSecondary | `#595959` | `#515151` | `#AFAFAF` | `#AFAFAF` | `#1D6B40` | `#095831` | `#7FE3BA` | `#7FE3BA` | `#7FE3BA` | `#7FE3BA` |
| `code.number` | accent | `#C8281D` | `#A70201` | `#FF6B5B` | `#FF8E7F` | `#9A4500` | `#7F3803` | `#FFB86E` | `#FFB86E` | `#FFB86E` | `#FFB86E` |
| `code.function` | textPrimary | `#111111` | `#111111` | `#F0F0F0` | `#F0F0F0` | `#2350B0` | `#1A46A6` | `#72BBFF` | `#72BBFF` | `#72BBFF` | `#72BBFF` |
| `code.type` | textPrimary | `#111111` | `#111111` | `#F0F0F0` | `#F0F0F0` | `#795700` | `#644805` | `#FFD970` | `#FFD970` | `#FFD970` | `#FFD970` |
| `code.builtin` | textPrimary | `#111111` | `#111111` | `#F0F0F0` | `#F0F0F0` | `#0B6670` | `#03555E` | `#FF93B6` | `#FD97B7` | `#FF93B6` | `#F999B7` |
| `code.decorator` | accent | `#C8281D` | `#A70201` | `#FF6B5B` | `#FF8E7F` | `#8A2F8F` | `#7F2384` | `#FF93B6` | `#FD97B7` | `#FF93B6` | `#F999B7` |
| `code.operator` | textSecondary | `#595959` | `#515151` | `#AFAFAF` | `#AFAFAF` | `#5C5850` | `#504C45` | `#A9AFC5` | `#AEB5CB` | `#AFAFAF` | `#B5B5B5` |
| `code.gutter` | textTertiary | `#6B6B69` | `#515151` | `#929292` | `#AEAEAE` | `#6A665D` | `#56524A` | `#8089A6` | `#9AA4C1` | `#8A8A8A` | `#A4A4A4` |
| `code.currentLine` | a step off the page | `#F7F7F6` | `#F7F7F6` | `#1A1A1A` | `#1A1A1A` | `#F6F4EE` | `#F6F4EE` | `#151929` | `#151929` | `#1A1A1A` | `#1A1A1A` |
| `code.selection` | the darkest grey every code colour passes on | `#E8E8E8` | `#F1F1F1` | `#333333` | `#232323` | `#E3EAF8` | `#E3EAF8` | `#28234F` | `#28234F` | `#292929` | `#292929` |
| `code.error` | statusDanger | `#C8281D` | `#A70201` | `#FF6B5B` | `#FF8E7F` | `#B3261E` | `#9E0406` | `#FF7A8A` | `#FD99A2` | `#FF7A8A` | `#FD99A1` |
| `code.caret` | accent | `#C8281D` | `#A70201` | `#FF6B5B` | `#FF8E7F` | `#2350B0` | `#2350B0` | `#A08BFF` | `#A08BFF` | `#9C9C9C` | `#9C9C9C` |
| `code.gutterBackground` | bgEditor | `#FFFFFF` | `#FFFFFF` | `#121212` | `#121212` | `#FCFBF8` | `#FCFBF8` | `#0E1120` | `#0E1120` | `#121212` | `#121212` |
| `code.gutterHairline` | lineHairline | `#D6D6D3` | `#8B8B89` | `#2C2C2C` | `#414141` | `#E3DFD6` | `#C9C4B8` | `#262C3E` | `#394158` | `#2C2C2C` | `#414141` |
| `code.currentLineNumber` | textPrimary | `#111111` | `#111111` | `#F0F0F0` | `#F0F0F0` | `#1C1B19` | `#1C1B19` | `#E6E9F5` | `#E6E9F5` | `#E9E9E9` | `#E9E9E9` |
| `code.invisibles` | lineStrong | `#8B8B89` | `#6E6E6B` | `#6D6D6D` | `#8A8A8A` | `#8B867B` | `#6E695F` | `#68728B` | `#858FA9` | `#727272` | `#8F8F8F` |
| `code.markedText` | accentSoft | `#F1F1EF` | `#F1F1EF` | `#232323` | `#232323` | `#E4EBF8` | `#E4EBF8` | `#2A2350` | `#2A2350` | `#2A2A2A` | `#2A2A2A` |
| `code.findMatch` | item 3's pale amber | `#FAE6D4` | `#FEEFE1` | `#3B2602` | `#321F00` | `#FAE6D4` | `#FAE6D4` | `#3B2602` | `#3B2602` | `#3B2602` | `#321F00` |

</div>


## 4. Type

All three sets use the system fonts through Apple's font API, so no font file ships with the app. (Since T-8763, 28 December 2026, two do: Oswald and Patrick Hand, approved on #523. They are for the letters of a person's own widgets; the three sets still use the system fonts alone.) Every size is tied to a Dynamic Type text style, so text grows and shrinks with the person's setting. Sizes and leading are given at the default setting (Large), in points.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. Type, scrolls sideways" style="--tw:1405px" markdown="1">

| Token | Dynamic Type style | Paper | Studio | Swiss |
|---|---|---|---|---|
| `screenTitle` | `.largeTitle` | New York, 600, 34 / 41 | SF Pro Rounded, 700, 34 / 41 | **SF Pro, 800 (heavy), 52 on the system's natural leading, tracking −1.9** |
| `emptyTitle` ("No projects yet") | Paper and Studio `.headline`, Swiss `.title2` | SF Pro, 600, 17 / 22 | SF Pro, 600, 17 / 22 | **SF Pro, 600, 22 / 28, tracking −0.4** |
| `title1` | `.title` | SF Pro, 700, 28 / 34 | the same | the same |
| `title2` (sheet titles) | `.title2` | SF Pro, 700, 22 / 28, tracking −0.4 | the same | the same |
| `sectionHead` (Recent, Widgets) | `.title3` | SF Pro, 700, 20 / 25, tracking −0.3 | the same | the same, with a 2 pt rule above (section 5) |
| `groupHead` (Settings groups) | `.caption` | SF Pro, 600, 12 / 16, tracking +0.3, capitals | the same | the same |
| `headline` | `.headline` | SF Pro, 600, 17 / 22 | the same | the same |
| `body` | `.body` | SF Pro, 400, 17 / 22 | the same | the same |
| `callout` | `.callout` | SF Pro, 400, 16 / 21 | the same | the same |
| `subheadline` | `.subheadline` | SF Pro, 400, 15 / 20 (600 for row heads) | the same | the same |
| `footnote` | `.footnote` | SF Pro, 400, 13 / 18 | the same | the same |
| `caption1` | `.caption` | SF Pro, 400, 12 / 16 | the same | the same |
| `caption2` | `.caption2` | SF Pro, 500, 11 / 13 (the smallest size anywhere) | the same | the same |
| `codeEditor` | relative to `.body` | system monospaced, 400, 15 / 22, person's range 11 to 24 | the same | the same |
| `codeConsole` | relative to `.subheadline` | system monospaced, 400, 13 / 19 | the same | the same |
| `codeGutter` | relative to `.footnote` | system monospaced, 400, 12 / 22 (leading always equals the editor's) | the same | the same |

</div>


- **Only two sizes change in Swiss:** the screen title and the first run's empty title (README section 10: "Every other size is the shared one"). The shared sizes are `tokens.json`'s scale and the mockup kit's classes, and they match Apple's iOS table (the saved typography page: Large Title 34 / 41, Body 17 / 22, and 11 pt as the smallest size).
- **The 52 pt title still scales.** Its size is 52 at the default setting and scales with `.largeTitle` (in SwiftUI, `@ScaledMetric(relativeTo: .largeTitle)`, or `UIFontMetrics(forTextStyle: .largeTitle)`), so it runs from about 47 pt at the smallest setting up. It is **<span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span> at 80 pt** (T-6219 clamps it there), which is where `.largeTitle`'s accessibility sizes would put it at AX3. Above that, "Projects" or "Settings" in heavy weight would no longer fit across 361 pt. A title that doesn't fit wraps onto a second line at a word break. It is never cut off and never shrunk below its scaled size. Tracking scales with the size: −1.9 at 52 pt is −0.0365 em.
- **Its leading is the system's own.** The Swiss frames draw 52 on 54, which is tighter than the system font's natural line height at that size. SwiftUI's `Text` can't set a line height directly, so Idris settled it in his review: the title uses the system's natural leading at every size. One-line titles look the same either way. A title that wraps has a little more space between its lines than the frames show.
- **The title stays a header for VoiceOver.** The big title is drawn in the screen, not by the navigation bar, so it carries the header trait. The navigation bar's small inline title still appears when the screen scrolls, as iOS does for its own large titles. Impeccable's iOS notes ask for large titles on top-level screens and inline titles on detail screens. Swiss keeps that rule and changes only the large title's size and weight.
- **Display faces by set.** Paper sets its screen titles in New York and Studio sets them in SF Pro Rounded (`DisplayFont.swift`, item 2). Swiss uses SF Pro (the default design) for everything. Widget hero numbers stay with the widget (section 1), so they keep New York or Rounded.
- **Code is the system monospaced face in the app, in every set.** The mockups use Menlo only because SF Mono's licence rules it out in drawings (README section 6). Through the iOS font API the app may use SF Mono.
- **Widgets clamp at `.xxxLarge`, and the editor clamps at 32 pt and wraps**, as in `tokens.json`. Swiss doesn't change either.

## 5. Spacing, the grid, corners and rules

### 5.1 Spacing steps (all three sets)

The 4 pt steps from `tokens.json` stay: 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48 and 64. Rows and tap targets are at least 44 pt tall. Swiss changes only the values below.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 5.1 Spacing steps (all three sets), scrolls sideways" data-n="3" style="--tw:637px" markdown="1">

| Token | Paper and Studio | Swiss | What it sets |
|---|---|---|---|
| `screenMargin` | 16 (20 on iPad) | 16 | the left and right edge of the content, measured from the safe area |
| `cardTextInset` | 12 | 0 | the words under a project card or Gallery tile; in Swiss they sit flush on the column |
| `panelMargin` | 12 | 16 | the run card's and the Builder stage's distance from the screen edge |
| `kickerHeight` | none | 10 | the red bar over a large title |
| `kickerToTitle` | none | 12 | from the bar's bottom edge to the top of the title's line |
| `sectionRuleGap` | none | 7 | from the bottom of a section head's rule to the top of its words |

</div>


### 5.2 The grid (Swiss)

- **There are four columns between 16 pt margins, with 10 pt gutters**, across the screen's width inside the safe area. A column is (width − 32 − 30) ÷ 4. That is 78.25 pt at 375 pt, 82 pt at 390, 82.75 pt at 393, 85 pt at 402 and 94.5 pt at 440.
- **These things span a set number of columns:** the red bar takes one column. A project card or Gallery tile takes two columns and a gutter (175.5 pt at 393), and two sit side by side. The search field, the segmented controls, the With blocks button, the first run's three start buttons, the block list, the Settings groups, the run card and the Builder stage take all four (361 pt at 393).
- **These things start on a column edge:** the large titles, "No projects yet", the section heads, the Settings group heads, the Builder's two rows above its block list, and the words under cards and tiles.
- **The grid runs across the screen only.** Tops follow the shared layout, and there is no baseline grid. These things stay off the columns: the tab bar, the editor's file tabs and code, the Builder's Small and Medium control, and what's inside a widget.
- Paper and Studio have no column grid. They use `screenMargin` only.

### 5.3 Corner radii

What the app draws is square in Swiss. What iOS draws keeps its own shape: the tab bar, the search field, segmented controls, capsule buttons, the switch, sheets and alerts. Widgets always use `ContainerRelativeShape`. The chosen block's ring is square in the block list and follows the widget's corners inside the widget. Paper and Studio share the same radii, all continuous corners.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 5.3 Corner radii, scrolls sideways" style="--tw:823px" markdown="1">

| Token | What it rounds | Paper and Studio, as drawn (`kit.PANEL`) | Swiss |
|---|---|---|---|
| `radiusCard` | project cards, Gallery tiles, the first run's tile, the start buttons | 20 | 0 |
| `radiusCardSmall` | the two small start buttons under With blocks | 18 | 0 |
| `radiusRunCard` | the editor's run card | 22 | 0 |
| `radiusStage` | the Builder stage | 28 | 0 |
| `radiusWell` | a page's preview well | 16 | 0 |
| `radiusList` | the Builder's block rows, a page's section cards | 14 | 0 |
| `radiusGroup` | Settings groups | 16 | 0 |
| `radiusChip` | the symbol tile of a stacked start button | 13 | 0 |
| `radiusChipRound` | the round symbol of the With blocks button | 20 (a circle) | 0 |
| `radiusChipSmall` | a block row's symbol tile | 9 | 0 |
| `radiusChipXS` | a Settings row's or a page row's symbol tile | 8 | 0 |
| `radiusInline` | search and error marks behind code | 2 | 0 |
| (iOS's own) | tab bar, search field, segmented control, capsules, switch, sheets | system | system |

</div>


**The app today doesn't always match the drawn numbers**, because corners are still set screen by screen. The counts are 9 corners at 12, 5 at 20, 5 at 8, 3 at 16, 3 at 10, 2 at 6, 2 at 2, and one each at 7, 14 and 22. For example, Gallery tiles are 16 (`GalleryView.swift`), activity rows are 12 (`WidgetActivityView.swift`) and the add panel is 20 (`AppShell.swift`). Idris settled this in his review: **the Paper and Studio sets carry the drawn numbers above**, not each screen's current one. T-6219 still changes nothing on screen, because no screen reads the layer's corners in that step. A screen's corners move to the drawn numbers when it moves onto the layer (T-6220 and T-6221).

### 5.4 Rules and lines


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 5.4 Rules and lines, scrolls sideways" style="--tw:832px" markdown="1">

| Token | Paper and Studio | Swiss | What it draws |
|---|---|---|---|
| `hairline` | 1 px (1 ÷ screen scale) | 1 px | list separators, card edges, the run card's box; colour `lineHairline` |
| `borderStrong` | 1 pt | 1 pt | borders that carry meaning; colour `lineStrong` |
| `ruleCard` | 0 | 3 pt | the black rule on top of a project card, a Gallery tile and the first run's Moon card; colour `rule` |
| `ruleSection` | 0 | 2 pt | the rule above each section head, the full width of the content; colour `rule` |
| `ruleRunCard` | 0 | 3 pt | the rule on top of the run card's hairline box; colour `rule` |
| `ringChosen` | 2.5 pt | 2.5 pt | the ring round the chosen block; colour `accent` |
| `shadow` | light: one soft shadow plus the hairline; dark: none | none | Swiss uses rules, not shadows |

</div>


## 6. The Swiss layout pieces, kept in one place

The theme layer keeps these pieces with the Swiss set, not in the screens. A screen asks for "the screen's title" or "a card". The look decides what that looks like, so another look can replace a piece without any screen changing.

1. **The grid.** It gives the column count, margins and gutters, the width of *n* columns, and the x position of column *i*. Paper and Studio supply a one-column grid with the 16 pt margin, so a screen laid out "on the grid" looks as it does today.
2. **The large title.** This holds the title's font, size, cap, tracking, its place flush on the margin and its header trait. Paper and Studio supply their 34 pt display-face title.
3. **The kicker bar.** It is one column wide, 10 pt tall and accent-coloured, set over the large title on Projects, the first run and the Gallery. Paper and Studio supply nothing, so the piece draws no bar.
4. **The card frame.** It is the surface, corner, inset and top rule of a project card or Gallery tile. Swiss uses the `field` colour, a square corner, no inset and the 3 pt `rule`. Paper and Studio use `bgSurface` with a hairline and their radius.
5. **The section head.** This is the head's type, with a 2 pt rule above it in Swiss and nothing above it in Paper and Studio.
6. **The motif slot.** Each screen part (header, card, tile, first run, stage, editor, Settings) asks the look for its decoration. Swiss gives the bar for the header, the grey field for cards, tiles and the stage, and the four grey columns for the first run. It gives nothing for the editor or Settings, which stay calm. This is the same idea as `kit.Look.motif()` in the mockup code, and it's the place a watercolor or risograph look would plug in.

## 7. What was checked against

- **Apple's Human Interface Guidelines, as saved in `research/inbound/apple/developer.apple.com/`.** From the typography page: the iOS type sizes, 17 pt as the default and 11 pt as the smallest size, a warning against light weights, and Dynamic Type through the text styles. From the accessibility page: the contrast table (4.5:1 for text up to 17 pt, 3:1 for 18 pt and up or for bold), a higher-contrast set when Increase Contrast is on, and checking both light and dark. Swiss's heavy 800 is used only at 47 pt and up.
- **Impeccable's iOS reference** (`skill/reference/ios.md` in github.com/pbakaus/impeccable, Apache-2.0). I read it once and copied nothing from it. Its points, and where this sheet follows them:
  - *Colours should adapt to Dark Mode and Increase Contrast.* Every token here has light, dark and IC values in named colour sets.
  - *No hard-coded type sizes.* Every size is tied to a text style.
  - *One tint for interactive things.* The red is that tint.
  - *System controls rather than hand-made ones.* iOS's own controls keep their shapes.
  - *Settings in grouped lists.* Swiss keeps Settings' grouped list and only squares its corners.
  - It warns against "bespoke card stacks". Swiss cards are a rule and a field on the grid, not floating panels, but section 10 still lists squared app-drawn shapes as the risk most likely to read as not-iOS.

## 8. Contrast

Every pair below is worked out by the script in section 9, from the tables in this file. The floors are 4.5:1 for text, 3:1 for the large title and for marks that carry meaning (strong borders, the accent as a switch, bar or ring, the rule, the caret and invisibles), and 7:1 for text in the IC sets (4.5:1 for the IC large title). Values with transparency (glass) are not text grounds and are left out.



<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 8. Contrast, scrolls sideways" style="--tw:1513px" markdown="1">

| Kind | Words or mark | On | Swiss light | Swiss light IC | Swiss dark | Swiss dark IC | Studio grey | Studio grey IC | Paper | Paper IC | Studio | Studio IC |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| text | `textPrimary` | `bgCanvas` | 18.88 | 18.88 | 17.17 | 17.17 | 17.17 | 17.17 | 15.80 | 15.80 | 17.17 | 17.17 |
| text | `textPrimary` | `bgSurface` | 18.88 | 18.88 | 15.43 | 15.43 | 15.43 | 15.43 | 17.21 | 17.21 | 15.39 | 15.39 |
| text | `textPrimary` | `bgRaised` | 18.88 | 18.88 | 13.79 | 13.79 | 13.79 | 13.79 | 17.21 | 17.21 | 13.74 | 13.74 |
| text | `textPrimary` | `bgSunken` | 16.70 | 16.70 | 17.68 | 17.68 | 17.68 | 17.68 | 14.46 | 14.46 | 17.69 | 17.69 |
| text | `textPrimary` | `bgEditor` | 18.88 | 18.88 | 16.44 | 16.44 | 16.44 | 16.44 | 16.63 | 16.63 | 16.48 | 16.48 |
| text | `textPrimary` | `bgConsole` | 16.70 | 16.70 | 17.37 | 17.37 | 17.37 | 17.37 | 15.24 | 15.24 | 17.37 | 17.37 |
| text | `textSecondary` | `bgCanvas` | 7.00 | 7.94 | 8.92 | 8.92 | 8.92 | 9.54 | 6.50 | 7.71 | 8.95 | 8.95 |
| text | `textSecondary` | `bgSurface` | 7.00 | 7.94 | 8.02 | 8.02 | 8.02 | 8.57 | 7.08 | 8.40 | 8.03 | 8.03 |
| text | `textSecondary` | `bgRaised` | 7.00 | 7.94 | 7.17 | 7.17 | 7.17 | 7.66 | 7.08 | 8.40 | 7.16 | 7.16 |
| text | `textSecondary` | `bgSunken` | 6.19 | 7.02 | 9.18 | 9.18 | 9.18 | 9.82 | 5.95 | 7.06 | 9.22 | 9.22 |
| text | `textSecondary` | `bgEditor` | 7.00 | 7.94 | 8.54 | 8.54 | 8.54 | 9.14 | 6.84 | 8.12 | 8.60 | 8.60 |
| text | `textSecondary` | `bgConsole` | 6.19 | 7.02 | 9.03 | 9.03 | 9.03 | 9.66 | 6.27 | 7.44 | 9.06 | 9.06 |
| text | `textTertiary` | `bgCanvas` | 5.34 | 7.94 | 6.29 | 8.82 | 6.29 | 8.82 | 5.25 | 7.72 | 6.24 | 8.77 |
| text | `textTertiary` | `bgSurface` | 5.34 | 7.94 | 5.65 | 7.92 | 5.65 | 7.92 | 5.72 | 8.41 | 5.60 | 7.86 |
| text | `textTertiary` | `bgRaised` | 5.34 | 7.94 | 5.05 | 7.08 | 5.05 | 7.08 | 5.72 | 8.41 | 5.00 | 7.01 |
| text | `textTertiary` | `bgSunken` | 4.72 | 7.02 | 6.47 | 9.08 | 6.47 | 9.08 | 4.80 | 7.06 | 6.43 | 9.03 |
| text | `textTertiary` | `bgEditor` | 5.34 | 7.94 | 6.02 | 8.44 | 6.02 | 8.44 | 5.53 | 8.13 | 5.99 | 8.42 |
| text | `textTertiary` | `bgConsole` | 4.72 | 7.02 | 6.36 | 8.92 | 6.36 | 8.92 | 5.06 | 7.44 | 6.32 | 8.87 |
| text | `accent` | `bgCanvas` | 5.56 | 7.92 | 6.99 | 8.78 | 7.13 | 9.54 | 6.77 | 7.71 | 7.10 | 9.51 |
| text | `accent` | `bgSurface` | 5.56 | 7.92 | 6.28 | 7.89 | 6.40 | 8.57 | 7.38 | 8.40 | 6.37 | 8.52 |
| text | `accent` | `bgRaised` | 5.56 | 7.92 | 5.62 | 7.06 | 5.72 | 7.66 | 7.38 | 8.40 | 5.68 | 7.61 |
| text | `accent` | `bgSunken` | 4.92 | 7.00 | 7.20 | 9.04 | 7.34 | 9.82 | 6.20 | 7.06 | 7.31 | 9.79 |
| text | `accent` | `bgEditor` | 5.56 | 7.92 | 6.70 | 8.41 | 6.82 | 9.14 | 7.13 | 8.12 | 6.82 | 9.13 |
| text | `accent` | `bgConsole` | 4.92 | 7.00 | 7.08 | 8.89 | 7.21 | 9.66 | 6.53 | 7.44 | 7.18 | 9.62 |
| text | `statusSuccess` | `bgCanvas` | 18.88 | 18.88 | 17.17 | 17.17 | 10.36 | 10.36 | 5.31 | 7.67 | 10.34 | 10.34 |
| text | `statusSuccess` | `bgSurface` | 18.88 | 18.88 | 15.43 | 15.43 | 9.31 | 9.31 | 5.79 | 8.36 | 9.27 | 9.27 |
| text | `statusSuccess` | `bgRaised` | 18.88 | 18.88 | 13.79 | 13.79 | 8.32 | 8.32 | 5.79 | 8.36 | 8.27 | 8.27 |
| text | `statusSuccess` | `bgSunken` | 16.70 | 16.70 | 17.68 | 17.68 | 10.66 | 10.66 | 4.86 | 7.02 | 10.65 | 10.65 |
| text | `statusSuccess` | `bgEditor` | 18.88 | 18.88 | 16.44 | 16.44 | 9.92 | 9.92 | 5.59 | 8.08 | 9.93 | 9.93 |
| text | `statusSuccess` | `bgConsole` | 16.70 | 16.70 | 17.37 | 17.37 | 10.48 | 10.48 | 5.12 | 7.40 | 10.46 | 10.46 |
| text | `statusWarning` | `bgCanvas` | 18.88 | 18.88 | 17.17 | 17.17 | 12.26 | 12.26 | 5.61 | 7.68 | 12.24 | 12.24 |
| text | `statusWarning` | `bgSurface` | 18.88 | 18.88 | 15.43 | 15.43 | 11.02 | 11.02 | 6.11 | 8.37 | 10.98 | 10.98 |
| text | `statusWarning` | `bgRaised` | 18.88 | 18.88 | 13.79 | 13.79 | 9.85 | 9.85 | 6.11 | 8.37 | 9.80 | 9.80 |
| text | `statusWarning` | `bgSunken` | 16.70 | 16.70 | 17.68 | 17.68 | 12.62 | 12.62 | 5.13 | 7.03 | 12.61 | 12.61 |
| text | `statusWarning` | `bgEditor` | 18.88 | 18.88 | 16.44 | 16.44 | 11.74 | 11.74 | 5.91 | 8.09 | 11.75 | 11.75 |
| text | `statusWarning` | `bgConsole` | 16.70 | 16.70 | 17.37 | 17.37 | 12.41 | 12.41 | 5.41 | 7.41 | 12.39 | 12.39 |
| text | `statusDanger` | `bgCanvas` | 5.56 | 7.92 | 6.99 | 8.78 | 7.83 | 8.77 | 6.00 | 7.67 | 7.82 | 8.76 |
| text | `statusDanger` | `bgSurface` | 5.56 | 7.92 | 6.28 | 7.89 | 7.04 | 7.88 | 6.54 | 8.36 | 7.01 | 7.85 |
| text | `statusDanger` | `bgRaised` | 5.56 | 7.92 | 5.62 | 7.06 | 6.29 | 7.04 | 6.54 | 8.36 | 6.25 | 7.01 |
| text | `statusDanger` | `bgSunken` | 4.92 | 7.00 | 7.20 | 9.04 | 8.06 | 9.03 | 5.49 | 7.02 | 8.05 | 9.02 |
| text | `statusDanger` | `bgEditor` | 5.56 | 7.92 | 6.70 | 8.41 | 7.50 | 8.40 | 6.32 | 8.08 | 7.50 | 8.41 |
| text | `statusDanger` | `bgConsole` | 4.92 | 7.00 | 7.08 | 8.89 | 7.92 | 8.87 | 5.79 | 7.40 | 7.91 | 8.86 |
| text | `textPrimary` | `accentSoft` | 16.70 | 16.70 | 13.79 | 13.79 | 12.60 | 12.60 | 14.37 | 14.37 | 12.69 | 12.69 |
| text | `textSecondary` | `accentSoft` | 6.19 | 7.02 | 7.17 | 7.17 | 6.54 | 7.00 | 5.91 | 7.02 | 6.62 | **6.62 under 7** |
| text | `accent` | `accentSoft` | 4.92 | 7.00 | 5.62 | 7.06 | 5.23 | 7.00 | 6.16 | 7.02 | 5.25 | 7.03 |
| text | `textOnAccent` | `accent` | 5.56 | 7.92 | 7.16 | 8.99 | 6.82 | 9.14 | 7.38 | 8.40 | 6.83 | 9.15 |
| text | `keyText` | `keyBg` | 18.88 | 18.88 | 11.42 | 11.42 | 11.42 | 11.42 | 17.21 | 17.21 | 11.50 | 11.50 |
| text | `keyText` | `keyBgAlt` | 14.71 | 14.71 | 14.46 | 14.46 | 14.46 | 14.46 | 13.44 | 13.44 | 14.43 | 14.43 |
| large title | `textPrimary` | `bgCanvas` | 18.88 | 18.88 | 17.17 | 17.17 | 17.17 | 17.17 | 15.80 | 15.80 | 17.17 | 17.17 |
| text | `code.text` | `code.bg` | 18.88 | 18.88 | 16.44 | 16.44 | 15.43 | 15.43 | 16.63 | 16.63 | 15.48 | 15.48 |
| text | `code.text` | `code.currentLine` | 17.62 | 17.62 | 15.27 | 15.27 | 14.34 | 14.34 | 15.65 | 15.65 | 14.41 | 14.41 |
| text | `code.text` | `code.selection` | 15.41 | 16.72 | 11.09 | 13.79 | 11.98 | 11.98 | 14.25 | 14.25 | 12.01 | 12.01 |
| text | `code.text` | `code.findMatch` | 15.59 | 16.77 | 12.59 | 13.84 | 11.81 | 12.99 | 14.21 | 14.21 | 11.84 | 11.84 |
| text | `code.text` | `code.markedText` | 16.70 | 16.70 | 13.79 | 13.79 | 11.82 | 11.82 | 14.37 | 14.37 | 11.92 | 11.92 |
| text | `code.comment` | `code.bg` | 7.00 | 7.94 | 8.54 | 8.54 | 6.58 | 9.14 | 5.45 | 8.25 | 6.58 | 9.21 |
| text | `code.comment` | `code.currentLine` | 6.53 | 7.40 | 7.93 | 7.93 | 6.11 | 8.49 | 5.12 | 7.77 | 6.12 | 8.58 |
| text | `code.comment` | `code.selection` | 5.72 | 7.03 | 5.76 | 7.17 | 5.11 | 7.10 | 4.67 | 7.07 | 5.10 | 7.15 |
| text | `code.comment` | `code.findMatch` | 5.78 | 7.05 | 6.54 | 7.19 | 5.03 | 7.69 | 4.65 | 7.05 | 5.03 | 7.05 |
| text | `code.comment` | `code.markedText` | 6.19 | 7.02 | 7.17 | 7.17 | 5.04 | 7.00 | 4.71 | 7.13 | 5.06 | 7.09 |
| text | `code.keyword` | `code.bg` | 5.56 | 7.92 | 6.70 | 8.41 | 8.44 | 9.14 | 7.04 | 8.20 | 8.49 | 9.17 |
| text | `code.keyword` | `code.currentLine` | 5.19 | 7.39 | 6.22 | 7.81 | 7.84 | 8.49 | 6.62 | 7.71 | 7.90 | 8.53 |
| text | `code.keyword` | `code.selection` | 4.54 | 7.01 | 4.52 | 7.06 | 6.56 | 7.10 | 6.03 | 7.02 | 6.59 | 7.11 |
| text | `code.keyword` | `code.findMatch` | 4.59 | 7.03 | 5.13 | 7.08 | 6.47 | 7.69 | 6.01 | 7.00 | 6.49 | 7.01 |
| text | `code.keyword` | `code.markedText` | 4.92 | 7.00 | 5.62 | 7.06 | 6.47 | 7.00 | 6.08 | 7.08 | 6.54 | 7.06 |
| text | `code.string` | `code.bg` | 7.00 | 7.94 | 8.54 | 8.54 | 12.13 | 12.13 | 6.28 | 8.28 | 12.15 | 12.15 |
| text | `code.string` | `code.currentLine` | 6.53 | 7.40 | 7.93 | 7.93 | 11.27 | 11.27 | 5.91 | 7.79 | 11.30 | 11.30 |
| text | `code.string` | `code.selection` | 5.72 | 7.03 | 5.76 | 7.17 | 9.42 | 9.42 | 5.39 | 7.09 | 9.42 | 9.42 |
| text | `code.string` | `code.findMatch` | 5.78 | 7.05 | 6.54 | 7.19 | 9.29 | 10.21 | 5.37 | 7.07 | 9.29 | 9.29 |
| text | `code.string` | `code.markedText` | 6.19 | 7.02 | 7.17 | 7.17 | 9.29 | 9.29 | 5.43 | 7.15 | 9.35 | 9.35 |
| text | `code.number` | `code.bg` | 5.56 | 7.92 | 6.70 | 8.41 | 11.00 | 11.00 | 6.29 | 8.22 | 11.01 | 11.01 |
| text | `code.number` | `code.currentLine` | 5.19 | 7.39 | 6.22 | 7.81 | 10.22 | 10.22 | 5.92 | 7.73 | 10.25 | 10.25 |
| text | `code.number` | `code.selection` | 4.54 | 7.01 | 4.52 | 7.06 | 8.54 | 8.54 | 5.39 | 7.04 | 8.54 | 8.54 |
| text | `code.number` | `code.findMatch` | 4.59 | 7.03 | 5.13 | 7.08 | 8.42 | 9.26 | 5.37 | 7.02 | 8.42 | 8.42 |
| text | `code.number` | `code.markedText` | 4.92 | 7.00 | 5.62 | 7.06 | 8.43 | 8.43 | 5.44 | 7.10 | 8.48 | 8.48 |
| text | `code.function` | `code.bg` | 18.88 | 18.88 | 16.44 | 16.44 | 9.16 | 9.16 | 7.13 | 8.21 | 9.17 | 9.17 |
| text | `code.function` | `code.currentLine` | 17.62 | 17.62 | 15.27 | 15.27 | 8.51 | 8.51 | 6.71 | 7.73 | 8.54 | 8.54 |
| text | `code.function` | `code.selection` | 15.41 | 16.72 | 11.09 | 13.79 | 7.11 | 7.11 | 6.11 | 7.04 | 7.11 | 7.11 |
| text | `code.function` | `code.findMatch` | 15.59 | 16.77 | 12.59 | 13.84 | 7.01 | 7.71 | 6.09 | 7.02 | 7.01 | 7.01 |
| text | `code.function` | `code.markedText` | 16.70 | 16.70 | 13.79 | 13.79 | 7.02 | 7.02 | 6.16 | 7.10 | 7.06 | 7.06 |
| text | `code.type` | `code.bg` | 18.88 | 18.88 | 16.44 | 16.44 | 13.75 | 13.75 | 6.39 | 8.21 | 13.76 | 13.76 |
| text | `code.type` | `code.currentLine` | 17.62 | 17.62 | 15.27 | 15.27 | 12.77 | 12.77 | 6.01 | 7.73 | 12.81 | 12.81 |
| text | `code.type` | `code.selection` | 15.41 | 16.72 | 11.09 | 13.79 | 10.68 | 10.68 | 5.48 | 7.04 | 10.68 | 10.68 |
| text | `code.type` | `code.findMatch` | 15.59 | 16.77 | 12.59 | 13.84 | 10.53 | 11.57 | 5.46 | 7.02 | 10.53 | 10.53 |
| text | `code.type` | `code.markedText` | 16.70 | 16.70 | 13.79 | 13.79 | 10.53 | 10.53 | 5.52 | 7.10 | 10.59 | 10.59 |
| text | `code.builtin` | `code.bg` | 18.88 | 18.88 | 16.44 | 16.44 | 9.01 | 9.16 | 6.44 | 8.23 | 9.02 | 9.19 |
| text | `code.builtin` | `code.currentLine` | 17.62 | 17.62 | 15.27 | 15.27 | 8.37 | 8.51 | 6.06 | 7.75 | 8.40 | 8.55 |
| text | `code.builtin` | `code.selection` | 15.41 | 16.72 | 11.09 | 13.79 | 7.00 | 7.11 | 5.52 | 7.06 | 7.00 | 7.13 |
| text | `code.builtin` | `code.findMatch` | 15.59 | 16.77 | 12.59 | 13.84 | 6.90 | 7.71 | 5.51 | 7.03 | 6.90 | 7.03 |
| text | `code.builtin` | `code.markedText` | 16.70 | 16.70 | 13.79 | 13.79 | 6.90 | 7.02 | 5.57 | 7.11 | 6.94 | 7.07 |
| text | `code.decorator` | `code.bg` | 5.56 | 7.92 | 6.70 | 8.41 | 9.01 | 9.16 | 7.04 | 8.20 | 9.02 | 9.19 |
| text | `code.decorator` | `code.currentLine` | 5.19 | 7.39 | 6.22 | 7.81 | 8.37 | 8.51 | 6.62 | 7.71 | 8.40 | 8.55 |
| text | `code.decorator` | `code.selection` | 4.54 | 7.01 | 4.52 | 7.06 | 7.00 | 7.11 | 6.03 | 7.02 | 7.00 | 7.13 |
| text | `code.decorator` | `code.findMatch` | 4.59 | 7.03 | 5.13 | 7.08 | 6.90 | 7.71 | 6.01 | 7.00 | 6.90 | 7.03 |
| text | `code.decorator` | `code.markedText` | 4.92 | 7.00 | 5.62 | 7.06 | 6.90 | 7.02 | 6.08 | 7.08 | 6.94 | 7.07 |
| text | `code.operator` | `code.bg` | 7.00 | 7.94 | 8.54 | 8.54 | 8.54 | 9.14 | 6.84 | 8.25 | 8.60 | 9.17 |
| text | `code.operator` | `code.currentLine` | 6.53 | 7.40 | 7.93 | 7.93 | 7.93 | 8.49 | 6.44 | 7.76 | 8.00 | 8.54 |
| text | `code.operator` | `code.selection` | 5.72 | 7.03 | 5.76 | 7.17 | 6.63 | 7.10 | 5.86 | 7.07 | 6.67 | 7.12 |
| text | `code.operator` | `code.findMatch` | 5.78 | 7.05 | 6.54 | 7.19 | 6.54 | 7.69 | 5.84 | 7.04 | 6.57 | 7.02 |
| text | `code.operator` | `code.markedText` | 6.19 | 7.02 | 7.17 | 7.17 | 6.54 | 7.00 | 5.91 | 7.13 | 6.62 | 7.06 |
| text | `code.error` | `code.bg` | 5.56 | 7.92 | 6.70 | 8.41 | 7.50 | 9.14 | 6.32 | 8.20 | 7.50 | 9.16 |
| text | `code.error` | `code.currentLine` | 5.19 | 7.39 | 6.22 | 7.81 | 6.96 | 8.49 | 5.94 | 7.72 | 6.99 | 8.52 |
| text | `code.error` | `code.selection` | 4.54 | 7.01 | 4.52 | 7.06 | 5.82 | 7.10 | 5.41 | 7.03 | 5.82 | 7.10 |
| text | `code.error` | `code.findMatch` | 4.59 | 7.03 | 5.13 | 7.08 | 5.74 | 7.70 | 5.40 | 7.01 | 5.74 | 7.00 |
| text | `code.error` | `code.markedText` | 4.92 | 7.00 | 5.62 | 7.06 | 5.74 | 7.00 | 5.46 | 7.09 | 5.78 | 7.05 |
| text | `code.currentLineNumber` | `code.bg` | 18.88 | 18.88 | 16.44 | 16.44 | 15.43 | 15.43 | 16.63 | 16.63 | 15.48 | 15.48 |
| text | `code.currentLineNumber` | `code.currentLine` | 17.62 | 17.62 | 15.27 | 15.27 | 14.34 | 14.34 | 15.65 | 15.65 | 14.41 | 14.41 |
| text | `code.currentLineNumber` | `code.selection` | 15.41 | 16.72 | 11.09 | 13.79 | 11.98 | 11.98 | 14.25 | 14.25 | 12.01 | 12.01 |
| text | `code.currentLineNumber` | `code.findMatch` | 15.59 | 16.77 | 12.59 | 13.84 | 11.81 | 12.99 | 14.21 | 14.21 | 11.84 | 11.84 |
| text | `code.currentLineNumber` | `code.markedText` | 16.70 | 16.70 | 13.79 | 13.79 | 11.82 | 11.82 | 14.37 | 14.37 | 11.92 | 11.92 |
| text | `code.gutter` | `code.gutterBackground` | 5.34 | 7.94 | 6.02 | 8.44 | 5.43 | 7.52 | 5.53 | 7.51 | 5.40 | 7.55 |
| mark (3:1) | `lineStrong` | `bgCanvas` | 3.41 | 5.11 | 3.78 | 5.67 | 3.78 | 5.67 | **1.60 under 3** | 3.28 | **1.93 under 3** | 3.75 |
| mark (3:1) | `lineStrong` | `bgSurface` | 3.41 | 5.11 | 3.40 | 5.09 | 3.40 | 5.09 | **1.74 under 3** | 3.58 | **1.73 under 3** | 3.36 |
| mark (3:1) | `lineStrong` | `bgRaised` | 3.41 | 5.11 | 3.04 | 4.55 | 3.04 | 4.55 | **1.74 under 3** | 3.58 | **1.54 under 3** | 3.00 |
| mark (3:1) | `accent` | `bgCanvas` | 5.56 | 7.92 | 6.99 | 8.78 | 7.13 | 9.54 | 6.77 | 7.71 | 7.10 | 9.51 |
| mark (3:1) | `accent` | `bgSurface` | 5.56 | 7.92 | 6.28 | 7.89 | 6.40 | 8.57 | 7.38 | 8.40 | 6.37 | 8.52 |
| mark (3:1) | `accent` | `bgRaised` | 5.56 | 7.92 | 5.62 | 7.06 | 5.72 | 7.66 | 7.38 | 8.40 | 5.68 | 7.61 |
| mark (3:1) | `rule` | `bgCanvas` | 18.88 | 18.88 | 17.17 | 17.17 | 17.17 | 17.17 | 15.80 | 15.80 | 17.17 | 17.17 |
| mark (3:1) | `rule` | `bgSurface` | 18.88 | 18.88 | 15.43 | 15.43 | 15.43 | 15.43 | 17.21 | 17.21 | 15.39 | 15.39 |
| mark (3:1) | `rule` | `bgRaised` | 18.88 | 18.88 | 13.79 | 13.79 | 13.79 | 13.79 | 17.21 | 17.21 | 13.74 | 13.74 |
| mark (3:1) | `code.caret` | `code.bg` | 5.56 | 7.92 | 6.70 | 8.41 | 6.82 | 6.82 | 7.13 | 7.13 | 6.82 | 6.82 |
| mark (3:1) | `code.invisibles` | `code.bg` | 3.41 | 5.11 | 3.62 | 5.43 | 3.89 | 5.79 | 3.50 | 5.27 | 3.90 | 5.80 |
| **lowest text** | | | 4.54 | 7.00 | 4.52 | 7.06 | 5.03 | 7.00 | 4.65 | 7.00 | 5.00 | 6.62 |

</div>



**What the table shows**

- **Swiss passes every pair in all four of its sets.** There are 121 pairs in each set. The lowest text pairs are 4.54:1 in light and 4.52:1 in dark: in both, a red keyword on the code selection grey, which was chosen as the darkest grey that keeps them at the floor. In the IC sets the lowest are 7.00:1 and 7.06:1. The large title reaches 18.88:1 in light and 17.17:1 in dark. The tightest mark is `lineStrong` on the dark raised grey, at 3.04:1.
- **Studio grey passes every pair in both its sets.** The lowest text pair is 5.04:1 (a comment on the marked-text grey). In IC the lowest are 7.00:1: the accent on `accentSoft`, and a comment and an error on the marked-text grey. The tightest mark is `lineStrong` on `bgRaised`, at 3.04:1 (4.55:1 in IC).
- **The shipped Studio columns have two shortfalls, and Studio grey fixes both.** Studio IC's `textSecondary` on `accentSoft` is 6.62:1, under the 7:1 floor (`check_tokens.py` doesn't test text on `accentSoft`, which is why it hadn't come up). Studio's `lineStrong` is under 3:1 on every ground (1.54 to 1.93:1). The shipped columns stay as the catalogue's record, and the layer doesn't use them.
- **Paper's `lineStrong` is under 3:1 on every ground** (1.60 to 1.74:1). Paper IC passes. `tokens.json` lists `line.strong` as a colour that must reach 3:1. *Follow-up, a line of its own:* lift Paper's `lineStrong` to 3:1. Item 2 already allows a fix that brings an approved pair up to its floor. This sheet doesn't change Paper.

## 9. The script

Run it from the repository's top folder. It reads the colour tables in this file, prints the contrast table, and with `--write` puts the table into section 8. It exits with an error if any Swiss or Studio grey pair is under its floor. Shortfalls in the shipped Paper and Studio columns are only listed, because those are the catalogue's values today and changing them is outside this sheet.

```
awk '/^```python check/{f=1;next} /^```$/{f=0} f' pywidget/docs/design/swiss-tokens.md | python3 -I - pywidget/docs/design/swiss-tokens.md --write
```

```python check
"""Contrast check for swiss-tokens.md (T-6218). Reads the colour tables in the sheet itself, so a value
changed in a table is checked as written. WCAG 2.x relative luminance. Exits 1 if any Swiss or Studio grey pair is
under its floor; shipped Paper and Studio shortfalls are listed, as they are the catalogue's values today. --write puts the table between the contrast markers in the sheet."""
import re, sys
path = sys.argv[1]
doc = open(path, encoding="utf-8").read()
sets = {}                                    # set name -> {token: value}
lines = doc.splitlines()
for i, ln in enumerate(lines):
    if not ln.startswith("| Token |"):
        continue
    head = [c.strip() for c in ln.strip("|").split("|")]
    for row in lines[i + 2:]:
        if not row.startswith("| `"):
            break
        cells = [c.strip().strip("`") for c in row.strip("|").split("|")]
        for name, val in zip(head, cells):
            if re.fullmatch(r"#[0-9A-F]{6}(@[0-9.]+)?", val):
                sets.setdefault(name, {})[cells[0]] = val
def lum(h):
    def ch(c):
        c = int(c, 16) / 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * ch(h[1:3]) + 0.7152 * ch(h[3:5]) + 0.0722 * ch(h[5:7])
def ratio(a, b):
    x, y = sorted((lum(a), lum(b)))
    return (y + 0.05) / (x + 0.05)
GROUNDS = ["bgCanvas", "bgSurface", "bgRaised", "bgSunken", "bgEditor", "bgConsole"]
CODE_GROUNDS = ["code.bg", "code.currentLine", "code.selection", "code.findMatch", "code.markedText"]
CODE_TEXT = ["code.text", "code.comment", "code.keyword", "code.string", "code.number", "code.function", "code.type",
             "code.builtin", "code.decorator", "code.operator", "code.error", "code.currentLineNumber"]
PAIRS = []                                   # (kind, fg, bg); kind: text, large, line
for fg in ["textPrimary", "textSecondary", "textTertiary", "accent", "statusSuccess", "statusWarning", "statusDanger"]:
    PAIRS += [("text", fg, bg) for bg in GROUNDS]
PAIRS += [("text", fg, "accentSoft") for fg in ["textPrimary", "textSecondary", "accent"]]
PAIRS += [("text", "textOnAccent", "accent"), ("text", "keyText", "keyBg"), ("text", "keyText", "keyBgAlt"),
          ("large", "textPrimary", "bgCanvas")]
PAIRS += [("text", fg, bg) for fg in CODE_TEXT for bg in CODE_GROUNDS] + [("text", "code.gutter", "code.gutterBackground")]
PAIRS += [("line", fg, bg) for fg in ["lineStrong", "accent", "rule"] for bg in ["bgCanvas", "bgSurface", "bgRaised"]]
PAIRS += [("line", "code.caret", "code.bg"), ("line", "code.invisibles", "code.bg")]
ORDER = ["Swiss light", "Swiss light IC", "Swiss dark", "Swiss dark IC", "Studio grey", "Studio grey IC",
         "Paper", "Paper IC", "Studio", "Studio IC"]
SHIPPED = {"Paper", "Paper IC", "Studio", "Studio IC"}     # the catalogue as it ships; listed, never failed
def floor(kind, s):
    if kind == "line":
        return 3.0
    if kind == "large":
        return 4.5 if s.endswith("IC") else 3.0
    return 7.0 if s.endswith("IC") else 4.5
out = ["| Kind | Words or mark | On | " + " | ".join(ORDER) + " |", "|---|---|---|" + "---|" * len(ORDER)]
bad, notes = [], []
for kind, fg, bg in PAIRS:
    cells = []
    for s in ORDER:
        a, b = sets[s].get(fg), sets[s].get(bg)
        if a is None or b is None or "@" in a + b:
            cells.append("n/a"); continue
        r, f = ratio(a, b), floor(kind, s)
        ok = r >= f
        cells.append(f"{r:.2f}" if ok else f"**{r:.2f} under {f:g}**")
        if not ok:
            (notes if s in SHIPPED else bad).append(f"{s}: {fg} on {bg} {r:.2f} < {f:g}")
    label = {"text": "text", "large": "large title", "line": "mark (3:1)"}[kind]
    out.append(f"| {label} | `{fg}` | `{bg}` | " + " | ".join(cells) + " |")
lows = []
for s in ORDER:
    rs = [ratio(sets[s][fg], sets[s][bg]) for k, fg, bg in PAIRS if k == "text" and fg in sets[s] and bg in sets[s]
          and "@" not in sets[s][fg] + sets[s][bg]]
    lows.append(f"{min(rs):.2f}")
out.append("| **lowest text** | | | " + " | ".join(lows) + " |")
table = "\n".join(out)
print(table)
print(f"\n{len(PAIRS)} pairs x {len(ORDER)} sets; Swiss and Studio grey pairs under floor: {len(bad)}; shipped Paper and Studio pairs under floor: {len(notes)}", file=sys.stderr)
for x in bad + notes:
    print("  " + x, file=sys.stderr)
if "--write" in sys.argv:
    new = re.sub(r"(\n).*?(\n)", lambda m: m.group(1) + table + m.group(2), doc, flags=re.S)
    open(path, "w", encoding="utf-8").write(new)
sys.exit(1 if bad else 0)
```

## 10. Settled in review, and still open

Idris settled four points in his review of this sheet (T-6218):

1. **Studio is grey.** The layer's Studio set is the Studio grey columns (sections 2.2 and 3), made by T-4680's rule with the accent `#9C9C9C` and `accent2` `#B4B4B4`. The catalogue's navy Studio stays listed but is not used.
2. **The warning is the text colour plus its symbol.** There is no second hue for warnings in Swiss (section 2.1).
3. **Titles use the system's natural leading,** and T-6219 clamps the scaled 52 pt title at 80 pt (section 4).
4. **The sets carry the drawn corner numbers** (section 5.3). A screen's corners move when it moves onto the layer.

Still open:

1. **A keyword colour for Studio.** With Lumen's violet gone, Studio's keywords are grey (section 3). A replacement hue would be a new hue for Studio, which item 9 lists as not approved, so it needs its own proposal with previews.
2. **The iPad grid. Follow-up for me, before T-6220.** The Swiss frames are iPhone only. Four columns across an iPad page would make cards very wide. I'll set the iPad's column count, margins and gutters before T-6220. The grid piece takes its numbers from the set, so no screen changes when they're set.
3. **Paper's `lineStrong` to 3:1.** This is its own follow-up line (section 8).
4. **To check by eye in T-6222:** the 80 pt cap at the accessibility sizes; a wrapped title on natural leading; the warning as words and symbol; the squared app-drawn shapes, the risk most likely to read as not-iOS (section 7); and the light IC red `#A70201`, which sits at the edge of sRGB and next to `#C8281D` reads as a purer red. It passes, but it should be seen on the device.
5. **Item 3's search amber is in every theme since T-0635:** Swiss and Studio grey as section 3 gives it, Paper and Studio through the catalogue's `SyntaxFindMatch`. The current match draws in the selection colour.
{% endraw %}

</div>
