---
layout: "default"
title: "Builder themes: the proof-of-concept kits for every premade part (T-7123)"
section: "documents"
description: "The ruling, in its words: &quot;all of the premade components and layer options should each fit all of the themes we design. For example, the &quot;Paper&quot; theme will have its own Text boxes, icons, buttons, shapes, and pre-made\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/themes.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 44 · Fri Dec 4</span><span><code>pywidget/docs/design/themes.md</code></span></div><h1>Builder themes: the proof-of-<span title="One product idea inside a lane. C1 is the lane&#x27;s first idea.">concept</span> kits for every premade part (T-7123)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-04, from 11:07 AM ET (by `date`). Board line T-7123, from an Investor's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> on #325 (c7397982867, 8:34 PM ET 12-03). This is a partial: the list and the kit sheets. The in-app kits come after T-7108 (Idris, the theme mechanism) lands.

> **PROOF OF CONCEPT, awaiting the Investors' creative approval (charter gate 2).** Nothing here takes effect. No app code, token file or Builder catalog reads this page or the sheets. The final theme designs come later, as the ruling says. The Investors approve or change them, and whatever they choose replaces these.

**The ruling, in its words:** "all of the premade components and layer options should each fit all of the themes we design. For example, the "Paper" theme will have its own Text boxes, icons, buttons, shapes, and pre-made components like dice, coins, etc. A no-theme option can also be selected. We should fairly few theme options, but these should be very high quality and thoughtfully designed. Some elements, like imported images, and the animation block (flipping through a user-provided set of images, or a video) should intentionally not fit any theme. The final theme designs can be left out until later, but you may design proof-of-concept themes for now" (log/rulings.md, 2026-12-03 20:34). The earlier ruling still holds: "the theming can come behind functional work" (2026-12-01 8:13 PM, c7331458864). That is why this line is drawings and a list, and the in-app work waits for T-7108.

**Inside the approved direction.** Every colour here is an existing token:

- Paper uses `tokens.json` `color.A` (creative/approved.md item 2).
- Studio uses the tokens' dark set turned to the neutral grey of the same luminance, T-4680's rule for item 9's "plain black or dark grey". Its values are the "Studio grey" column of [`swiss-tokens.md`](swiss-tokens.html) s2.2.
- The status colours keep their hue, as they do in the premades.

The faces are New York and SF Pro Rounded (item 2) and SF Pro. No colour, face or asset is new. Some arrangement choices go past what the Investors have seen: Paper in dark, the outlined and filled symbol styles, the dice and coin per theme, and what "no theme" draws. Each is marked in the tables and asked about in section 8.

Files:

- this list;
- the sheets `themes/paper.svg`, `themes/studio.svg` and `themes/none.svg`, drawn by `themes/draw_theme_kits.py` (section 7).

## 1. The three kits


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The three kits, scrolls sideways" style="--tw:596px" markdown="1">

| Kit | Character | In short |
|---|---|---|
| **Paper** | A printed page. | White ground, near-black ink and one cobalt accent, used sparingly. Numbers and titles are set in New York, and the small text in SF Pro. Boxes have a fine ink edge and, in light, the one soft shadow `e1`. Symbols are outlined at regular weight. Buttons are pills. The dice are white with an ink edge. Paper has a dark set of its own (`color.A.dark`, warm near-black); see question 1. |
| **Studio** | A dark instrument panel. | Black and dark grey, near-white text and a grey accent. Numbers and titles are set in SF Pro Rounded. There are no edges or shadows: surfaces step lighter instead (`bg.raised` on the ground). Symbols are filled. The dice are near-white with dark pips. The only hues are the status colours, so "Down" and a stale stamp are the only colour on the widget. One set serves light and dark, as T-7108 has it. |
| **No theme** | Plain system defaults. | Everything is SF Pro. Text and marks are the system's primary, black in light and white in dark. Boxes are square, with no edges or shadows. Symbols draw as named. The accent appears only where iOS tints by default (Gauge, Progress, a Button's words). This is what a design with no theme values draws (T-7108's "none"). It is what someone picks who wants only their own colours. |

</div>


## 2. What a theme token is (so T-7108's design-file values map one to one)

**A theme is a named set of values.** The compiler writes a theme value onto a layer only where that layer has no value of its own for the row the value dresses. A layer's own value always wins. Choosing another theme keeps the person's own values and changes only the rest.

The design file holds the theme as an optional top-level member (catalog 1, minor 2): `"theme": {"name": "paper" | "studio" | "none", "look": {<theme value>: value}}`. Here `look` holds the person's own changes to the theme's values. A file with no `"theme"` compiles as it did before T-7108.

These names and values are checked against T-7108's partial: copy `T-7108-idris`, commit a8993db99f, `catalog.py` `THEME_VALUES`, `THEMES` and `THEMED`, and `BuilderThemeKey` in `Core/.../BuilderTheme.swift`.

### 2.1 The five theme values T-7108 stores


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2.1 The five theme values T-7108 stores, scrolls sideways" style="--tw:1799px" markdown="1">

| Theme value (`THEME_VALUES`) | Type | What it dresses (`THEMED`) | Paper | Studio | No theme |
|---|---|---|---|---|---|
| `background` | paint | The widget's ground: the root's container background | `{"color": "#ffffff", "dark": "#1d1c18"}` (`color.A` `bg.surface`) | `{"color": "#191919"}` (Studio grey `bg.surface`) | Not set. The renderer draws the app tokens' `bg.surface` |
| `foreground` | paint | The colour of a Text and a Value | `{"color": "#1c1b19", "dark": "#f2efe8"}` (`text.primary`) | `{"color": "#f0f0f0"}` | Not set: the system's primary |
| `accent` | paint | The colour of a Symbol, Gauge, Progress and the refresh button | `{"color": "#2350b0", "dark": "#86a9ff"}` (`accent`) | `{"color": "#9c9c9c"}` (Studio grey accent) | Not set. A Symbol draws in primary, Gauge and Progress in the renderer's accent, and the refresh glyph in `text.secondary` |
| `font_design` | choice: default, rounded, serif, monospaced | The typeface of a Text and a Value | `serif` (New York) | `rounded` (SF Pro Rounded) | `default` (SF Pro) |
| `corners` | integer 0 to 64 | The corner radius of any layer (not the root) with a background of its own | `10` (`radius.r2`) | `10` | Not set (0, square) |

</div>


### 2.2 The roles the kits also use

Everything else the kits colour is one of the catalog's `roles`. The renderer resolves a role from the theme in force (ADR-008 s14), so a role name in a design file restyles with the theme. The sheets' palettes in `draw_theme_kits.py` use the short keys in brackets.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2.2 The roles the kits also use, scrolls sideways" style="--tw:1483px" markdown="1">

| Role (sheet key) | Used for | Paper light | Paper dark | Studio | No theme light / dark |
|---|---|---|---|---|---|
| `text.secondary` (`fg2`) | Eyebrows, units, second lines | `#5C5850` | `#B5B0A5` | `#AFAFAF` | `#5C5850` / `#AFAFAF` |
| `text.tertiary` (`fg3`) | Stamps, axis words | `#6A665D` | `#9A958A` | `#929292` | `#6A665D` / `#929292` |
| `text.onAccent` (`on`) | Words and glyphs on an accent fill | `#FFFFFF` | `#0B1430` | `#121212` | `#FFFFFF` / `#121212` |
| `accent.soft` (`soft`) | Soft buttons, text boxes, tiles, chart bands | `#E4EBF8` | `#1F2A44` | `#2A2A2A` | same as Paper / Studio |
| `bg.raised` (`raised`) | Boxes, die faces, the flashcard | `#FFFFFF` | `#26251F` | `#232323` | n/a: boxes use `bg.sunken` |
| `bg.sunken` (`well`) | Bar and ring tracks, the refresh disc | `#EEEBE4` | `#0E0D0A` | `accent.soft` `#2A2A2A` (see the note below) | `#EEEBE4` / `#070707` |
| `line.hairline` (`hair`) | Dividers and box edges (decorative) | `#E3DFD6` | `#2F2D27` | `#2C2C2C` | as Paper light / Studio |
| `line.strong` as a mark (`mark`) | Marks that carry meaning, at 3:1 | `widget.onCard.track` `#959085` | `text.tertiary` `#9A958A` | Studio grey `lineStrong` `#6D6D6D` | `#959085` / `#6D6D6D` |
| `status.success`, `.warning`, `.danger` | Up, stale or slow, down | `#1D7442`, `#8F5400`, `#B3261E` | `#63C98E`, `#E9B35C`, `#FF8A80` | `#4FD39A`, `#FFC266`, `#FF7A8A` | as Paper light / Studio |

</div>


The rows with a substitute:

- **Marks.** Plain `line.strong` is 1.74:1 on Paper's white and 1.70:1 on Paper's dark ground, under the 3:1 a meaningful mark needs. So the kits use the token the renderer already maps marks to on a white card (`widget.onCard.track`, T-0147). In Paper dark they use `text.tertiary`.
- **Studio's wells.** Studio's `bg.sunken` (`#070707`) on its ground is 1.15:1, the "black hole" T-0399 found on the old card. So Studio's tracks use `accent.soft` instead.

### 2.3 What the kits need that T-7108 doesn't store yet (for Idris; company work, not an Investor question)

1. **Roles resolved by the chosen theme.** Today the renderer has two theme cases: `TreeTheme.tokens` for a person's widget and `.paperStudio` for premades. For a Builder widget, the roles in 2.2 should follow the theme its design names:
   - Paper resolves to `color.A`'s light and dark sets.
   - Studio resolves to the grey set in both appearances.
   - "none" resolves to the tokens.
2. **The theme's face only at display sizes.** The approved guide gives New York to "large titles only" and Rounded to "display and widget numerals" (`tokens.json` `type.families`). The partial gives the theme's `font_design` to every Text and Value. The kits draw the face on a Value, and on a Text whose `font` is `title3` (20 pt) or larger. Smaller text stays SF Pro, so a Paper widget's small print isn't set in a serif the guide never approved for body text.
3. **Four kit values that have no theme value yet.** All four are drawn on the sheets.
   - **`edge`:** Paper 1 pt in `line.hairline` on a box; Studio and no theme have none.
   - **Symbol variant:** Paper outline, Studio `.fill`, no theme as named.
   - **Button style:** pill or plain.
   - **Shadow:** Paper's `e1` in light only. This waits for the shadow row (ADR-008 s5, L17 Q3).

   Each could become a theme value, or a fixed part of each theme's kit. That is Idris's call with me.
4. **The refresh button's disc.** T-7108 themes the glyph (`accent`); the disc stays `bg.sunken`, so Studio needs the `well` substitute above.

## 3. Every premade part, per theme

Numbers match the sheets' cells. Colours are named by theme value (section 2.1) or role (2.2). "Display face" means New York (Paper), SF Pro Rounded (Studio) or SF Pro (no theme). "Pressed" draws the whole control at the system's own dimming, about 60% (55% for the refresh button), with no colour added. Every row sits inside the approved tokens and faces unless its Why says otherwise.

### 3.1 The widget and its layout (Builder blocks today)


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3.1 The widget and its layout (Builder blocks today), scrolls sideways" data-n="1" style="--tw:1640px" markdown="1">

| # | Part | Paper | Studio | No theme | Why |
|---|---|---|---|---|---|
| 1 | A sample widget (eyebrow, number, bar, refresh) | `background` ground; New York 500 number; `accent` bar on `bg.sunken`, 4 pt | `#191919` ground; Rounded 600 number; `accent` bar on `accent.soft`, 6 pt | `bg.surface` ground; SF Pro 400 number; bar in the renderer's accent | Same layout in all three, so the theme is the only change |
| 2 | Layers, Row, Column with a background (a box) | `bg.raised`, `corners` 10, 1 pt `line.hairline` edge; `e1` shadow in light | `bg.raised` (`#232323`), `corners` 10, no edge | `bg.sunken`, square, no edge | Paper separates with ink lines, Studio with surface steps (`tokens.json` elevation note: "dark mode uses surface steps and no shadow"), no theme with a plain fill |
| 3 | Space | No look | No look | No look | Geometry only; a theme never moves anything |
| 4 | Divider | `line.hairline` 1 px | `line.hairline` `#2C2C2C` | The system's separator (drawn with the tokens' hairline) | Decorative, never the only separator of meaning (`contrast_rules.hairline_exempt`) |
| 5 | Text | `foreground`; New York at `title3` and up, SF Pro below | `foreground`; Rounded at `title3` and up, SF Pro below | Primary, SF Pro | Display face at display sizes only (2.3 item 2) |
| 6 | Text box (a Text with a background) | `accent.soft` fill, `corners` 10, `foreground` words | `accent.soft` `#2A2A2A`, `corners` 10 | `bg.sunken`, square | The ruling names text boxes. A soft fill reads as a label without competing with the accent |
| 7 | Value: a number | Display face, tabular digits, `foreground`; unit in `text.secondary` | Same, Rounded 600 | SF Pro 400 | The premades' hero rule (`_premade.hero`), now per theme |
| 8 | Value: a timer or time | As 7, with a timer bar | As 7 | As 7 | Timer text ticks alone (showcase s5); the face is the theme's |
| 9 | Symbol (icon) | `accent`, outlined, regular weight | `accent`, filled (`.fill`) | Primary, as named | Paper reads as drawn with a pen, Studio as lit keys (question 4) |
| 10 | Gauge, circular | `accent` arc on `bg.sunken`, 6 pt, round <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span>; value in the display face | 8 pt on `accent.soft` | 4 pt, renderer's accent | Studio's heavier strokes match its filled symbols |
| 11 | Gauge, linear | `accent` on `bg.sunken`, 8 pt pill | `accent` on `accent.soft` | Renderer's accent on `bg.sunken` | As 10 |
| 12 | Progress | 4 pt bar, `accent` on `bg.sunken` | 6 pt, `accent` on `accent.soft` | 4 pt (the system's), renderer's accent | iOS's own linear progress is 4 pt; Studio thickens it to match its weight |
| 13 | Refresh button (normal, pressed) | `accent` glyph on a `bg.sunken` disc | `accent` glyph on an `accent.soft` disc | `text.secondary` glyph on `bg.sunken` (as built) | T-7108 themes the glyph; the disc keeps the quiet well |

</div>


### 3.2 Blocks ADR-008 lists, not built yet (drawn ahead so each theme has them when they land)


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 3.2 Blocks ADR-008 lists, not built yet (drawn ahead so each theme has them…, scrolls sideways" data-n="1" style="--tw:1640px" markdown="1">

| # | Part | Paper | Studio | No theme | Why |
|---|---|---|---|---|---|
| 14 | Button, prominent (normal, pressed) | `accent` pill, `text.onAccent` 600 words, outlined glyph | `accent` pill (`#9C9C9C`) with `#121212` words (6.82:1) | Plain: words in the renderer's accent, no fill | Paper and Studio keep the Gallery 09 pill (T-0429 <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G1</span>, as Focus timer and Flashcards draw it). No theme is iOS's borderless button |
| 15 | Button, soft (normal, pressed) | `accent.soft` pill, `accent` words | `accent.soft` pill, `foreground` words | Plain: words in primary | Paper's soft pair is the Gallery 09 one. In Studio, grey words on grey read weakly, so the words take the text colour |
| 16 | Button with on and off ("Done today") | Off: 1.5 pt `mark` outline, empty circle. On: `accent` fill, `text.onAccent` words, outlined check | Off: `accent.soft` fill. On: `accent` fill, filled check | Off: an empty circle and words. On: a filled check in accent | The state reads by shape (empty or checked) as well as by colour (WCAG 1.4.1) |
| 17 | Shape (rectangle, rounded, circle, capsule) | 1.5 pt `foreground` outline, no fill | `text.secondary` fill, no edge | `foreground` (primary) fill, as SwiftUI fills a shape by default | Paper draws in ink, Studio in solid grey, no theme as iOS does. A rounded rectangle keeps its own rounding (`corners` or 10) |
| 18 | Ring | `accent` 7 pt on `bg.sunken`, round cap | 9 pt on `accent.soft` | 5 pt, primary | `_premade.ring`, per theme; with no theme a recipe's Path has no tint, so it draws in primary |
| 19 | Sparkline | 2 pt `accent` line over an `accent.soft` area | The same on `#2A2A2A` | 1.5 pt primary line, no area | As GitHub's star history and Altitude's profile draw it |
| 20 | Bars | Past bars in `mark`, today in `accent`; 2 pt corners | 3 pt corners | Square, today in primary | Steps' and Focus timer's bars |

</div>


### 3.3 The premades' parts (`_premade.py`'s vocabulary and each premade's own)


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 3.3 The premades&#x27; parts (_premade.py&#x27;s vocabulary and each premade&#x27;s own), scrolls sideways" data-n="1" style="--tw:1640px" markdown="1">

| # | Part | Paper | Studio | No theme | Why |
|---|---|---|---|---|---|
| 21 | Eyebrow | Caption, capitals, 600, tracking 0.5, `text.secondary` | Same | Same | One shape everywhere: the eyebrow names, it doesn't decorate |
| 22 | Label and unit | Footnote in `foreground` and `text.secondary`, tabular | Same | Primary and `text.secondary` | Same reason |
| 23 | Updated stamp (fresh, stale) | "as of" in `text.tertiary`. Stale: "Last read" in `status.warning`, 600, with an outlined warning glyph | Filled glyph | As Paper | `_premade.stamp`. Stale reads by word and glyph, not colour alone |
| 24 | Empty state | Glyph in `accent` (outlined), headline title, `text.secondary` detail | Filled glyph | Primary glyph | `_premade.notice`: said once, no nag |
| 25 | Failed update | The kept value in the display face, then "Could not get new data." in `status.warning` | Same | Same | The words are `NO_NEW_DATA`; the last good value stays |
| 26 | Status marks (up, down, slow) | `status.success` check, `status.danger` octagon, `status.warning` exclamation, all outlined; "Down" in danger, 600 | Filled glyphs | Filled, as named | As Site status: shape, word and colour together |
| 27 | Hour strip (up, down, no reading) | Up: a short `mark` bar. Down: a full-height `status.danger` bar. No reading: a short `bg.sunken` bar | No reading on `accent.soft` | As Paper | Down reads by height as well as colour (showcase s9) |
| 28 | Dot list | 6 pt `accent` dots | Grey `accent` dots | Primary dots | Today's three: rows, not checkboxes |
| 29 | Chart: line, bars, band | `accent` line and now dot, rain bars in `mark`, driest band `accent.soft` | Same, in greys | Primary line; band `accent.soft` | Next 24 hours. The band never carries meaning alone (the words above it do) |
| 30 | Sun arc | `bg.sunken` track, travelled part and sun in `status.warning`, `line.hairline` horizon | Track on `accent.soft` | As Paper | Sky: the sun keeps its warm colour in every theme; it's what the arc means |
| 31 | Moon | 1.5 pt `mark` limb, lit part in `status.warning` | Same | Same | Sky's moon, drawn from the lit fraction (no asset) |
| 32 | Overlap bars | Working hours in `mark`, shared hours `accent`, side by side; now as `foreground` stubs | Grey accent | Shared in primary | Overlap clocks: never stacked (stacking failed 3:1) |
| 33 | Shortcut tile | `accent.soft` tile, `corners` 10, outlined `accent` glyph, `foreground` name | `bg.raised` tile, filled glyph in `foreground` | `bg.sunken`, square, primary glyph | Shortcuts launcher's tiles: Paper's tiles read as paper chips, Studio's as keys |
| 34 | Habit days (done, missed, today) | Done: `accent` disc. Missed: 1.5 pt `mark` ring. Today: 2 pt `accent` ring | Grey | Primary | Shape carries the state: disc, thin ring, thick ring |
| 35 | Die, six sides | `bg.raised` face, 1.5 pt `mark` edge, `foreground` pips, corner 0.22 of its size (as `dice.py` draws it) | `foreground` face (near-white), `text.onAccent` pips, corner 0.28, no edge | No fill, 1.5 pt primary edge and pips, corner 0.12 | Paper: a bone die on paper. Studio: a lit ivory die on black, rounder like its face. No theme: a line drawing (question 5) |
| 36 | Die, other sides (d4 to d20 outline and number) | `bg.raised` with a `mark` edge; the number in New York, 600 | `foreground` fill, the number in `text.onAccent`, Rounded | Primary outline, SF Pro | As 35, from `dice.py`'s outlines |
| 37 | Coin (heads, tails) | `accent` disc, inner ring and star or bar in `text.onAccent` (as `dice.py`) | Grey `accent` disc with `#121212` ring and marks | Primary disc, marks in the ground colour | Heads and tails differ by mark, not colour |
| 38 | Flashcard | A box (row 2) with the word in the display face; a prominent "Show answer" | Same, in Studio's box and pill | As no theme's box and button | Flashcards' card and Gallery 09 buttons |
| 39 | Quote | Opening mark in `accent`, quote in the display face, author in `text.secondary` | Same | Mark in `text.secondary`, SF Pro | Quote of the day |

</div>


### 3.4 Outside every theme on purpose


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 3.4 Outside every theme on purpose, scrolls sideways" data-n="1" style="--tw:1193px" markdown="1">

| # | Part | Paper | Studio | No theme | Why |
|---|---|---|---|---|---|
| 40 | Imported image | As the person gave it | As the person gave it | As the person gave it | The ruling: imported images "should intentionally not fit any theme" (section 5) |
| 41 | Animation block (a flipbook of the person's images, or frames from their video) | As given | As given | As given | The same ruling. The sheets' `--check` holds these two cells byte-identical on all three sheets |

</div>


**41 parts in all.** Lock Screen families, the accented and clear modes, and the app's state cards aren't parts of a widget's design; section 6 says why the theme doesn't reach them.

## 4. Layer options (the Builder's style rows, catalog `style`)


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 4. Layer options (the Builder&#x27;s style rows, catalog style), scrolls sideways" style="--tw:1592px" markdown="1">

| Row | Themed? | Paper | Studio | No theme | Why |
|---|---|---|---|---|---|
| `background` | Only on the root, as the widget's ground | Root: `background`. A layer: only what the person gives; the picker offers the theme's roles first | Same | The root draws `bg.surface` | A theme never adds a box the person didn't ask for |
| `foreground` | Yes: Text and Value take `foreground`; Symbol, Gauge, Progress and the refresh button take `accent` | As 2.1 | As 2.1 | Not set | T-7108 `THEMED` |
| `font` (text style) | No | The person's | The person's | The person's | Size is content: it follows Dynamic Type, not the theme |
| `font_design` | Yes: Text and Value | `serif`, at display sizes (2.3 item 2) | `rounded`, same | `default` | The theme's voice in type |
| `bold` | No | The person's | The person's | The person's | Emphasis is the person's |
| `italic` | No | The person's | The person's | The person's | Same |
| `text_align` | No | The person's | The person's | The person's | Layout, not look |
| `corners` | Yes, on any layer with a background | 10 | 10 | 0 | T-7108; `radius.r2` |
| `padding` | No | The person's | The person's | The person's | Layout; a theme never moves anything |
| `width`, `height` | No | The person's | The person's | The person's | Same |
| `x`, `y` | No | The person's | The person's | The person's | Same |
| `opacity` | No | The person's | The person's | The person's | Same |
| Shadow (not a row yet: ADR-008 s5, L17 Q3) | Proposed | `e1` under a box, light only | None | None | Paper's one soft shadow (`tokens.json` elevation). Dark uses surface steps |

</div>


**13 layer options.** With the 41 parts, the list has 54 rows.

## 5. The imported image and the animation block inside a themed widget

They are the person's own pictures, so a theme never changes them:

- no tint, no stroke, no theme corners and no theme shadow;
- no scrim or overlay.

The person's own layer options still apply, such as their own corners or opacity. The sheets draw them over the same stand-in picture in fixed greys, identical on all three sheets.

**Where they sit.** They sit on the theme's ground, or in a box the person made, which takes the theme's corners and fill. The picture inside a box keeps its square edges unless the person rounds it (question 6).

**Text over them.** Text placed over a picture takes the theme's `foreground`. A Paper ink word on a dark photo can be hard to read, so the Builder should name the contrast on that layer. It shouldn't change the picture or the text by itself (for Idris with the style panel).

**System modes.** In accented and clear modes the system's rule still applies: a picture that isn't the content desaturates (`tokens.json` `widget.image_rule`).

**The animation block** plays the person's frames as given (T-5830, T-6719). Its frames are pictures, so the same rules hold.

## 6. What a theme doesn't reach

- **The system's own modes.** Lock Screen families, StandBy and the accented, clear and vibrant modes are drawn by the system: it tints or desaturates the widget. A theme applies in full colour on the Home Screen and in the Builder's canvas.
- **The app's own cards.** The update, error and Pro cards (`StateCardView`, `ProCardView`) replace the tree. They are the app's own, the same in every widget.
- **Screens outside the widget.** The Builder's own screens and the rest of the app follow the app's look (Swiss for now, item 10), not a widget's theme.

## 7. The kit sheets


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 7. The kit sheets, scrolls sideways" style="--tw:463px" markdown="1">

| File | What it shows |
|---|---|
| `themes/paper.svg` | Paper's 41 parts in light, then in dark |
| `themes/studio.svg` | Studio's 41 parts, one set for both appearances |
| `themes/none.svg` | No theme's 41 parts in light, then in dark |

</div>


The script is `themes/draw_theme_kits.py`. Run `python3 draw_theme_kits.py` to write the three SVGs. Run `python3 draw_theme_kits.py --check` to check them; it exits 1 unless all four of these hold:

- each SVG parses as XML and equals the script's output byte for byte;
- the imported image and the animation block are byte-identical on all three sheets;
- every pair the kits draw text on reaches 4.5:1;
- every meaningful mark reaches 3:1 (78 pairs).

Worst cases, each on the widget's ground. The worst text in every kit is `text.tertiary`:


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 7. The kit sheets, scrolls sideways" style="--tw:307px" markdown="1">

| Kit | Text | Marks |
|---|---|---|
| Paper light | 5.72:1 | `mark` 3.18:1 |
| Paper dark | 5.72:1 | `mark` 5.72:1 |
| Studio | 5.65:1 | `mark` 3.40:1 |
| No theme light | 5.72:1 | `mark` 3.18:1 |
| No theme dark | 5.65:1 | `mark` 3.40:1 |

</div>


How they're made:

- Hand-made SVG from plain geometry. No image model, and no downloaded font or asset.
- Type is named only by `tokens.json`'s system font stacks (`ui-serif, 'New York'…`, `ui-rounded…`, `system-ui…`).
- SF Symbols are stand-in glyphs (star, drop, check, octagon, bolt, refresh); the build uses the real symbols.
- The sheets' page and cell names are neutral greys that belong to no theme.
- Increase Contrast sets, Dynamic Type above the default and the real SwiftUI layout aren't drawn. The Simulator check in the Done line covers them once the kits are in the app.

## 9. Left on this line

- The in-app kits, after T-7108 lands, in `pywidget/ios/App/Builder`: each part above per theme, built from the tokens in section 2.
- The Done line's Simulator check: the Paper and Studio kits and no theme each restyle every part and layer option, and an imported image and an animation block look the same in all three, on the iPhone 17e Simulator.
- The final themes, when the Investors give them (section 8), replace these proof-of-concept values.
{% endraw %}

</div>
