---
layout: "default"
title: "C5 IDE screens: build spec"
section: "documents"
description: "Direction. Layout, spacing, the type scale, radii, motion and every state are the token set A and B share, and they are what this spec fixes. Only colour, the display face (New York in A, SF Pro Rounded in B), the Run\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/ide-spec.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 4 · Sun Oct 25</span><span><code>pywidget/docs/design/ide/spec.md</code></span></div><h1>C5 IDE screens: build spec</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-10-25. Status: **proposal** (<span title="Commandment 51: the Investors approve every visual before it ships.">Commandment 51</span>). Nothing here is approved. Build structure and behaviour from this file; keep colours on system placeholders until the Investors pick a direction.

Source of every picture: `draw_ide.py` in this folder (HTML/CSS/SVG rendered by headless Chromium, colours from `../tokens.json`, no generative model). `python3 pywidget/docs/design/ide/draw_ide.py` redraws all sheets and `qa.json`.

## 0. What is drawn, and in which direction


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 0. What is drawn, and in which direction, scrolls sideways" style="--tw:960px" markdown="1">

| Screen | iPhone sheet (390 pt) | iPad sheet (1180 × 820 pt) |
|---|---|---|
| 1 Project list | `A-projects-phone.png` | `A-projects-ipad.png` |
| 2 Editor and key row | `A-editor-phone.png` | `A-editor-ipad.png` |
| 3 Console and run states | `A-console-phone.png` | `A-console-ipad.png` |
| 4 Traceback | `A-traceback-phone.png` | `A-traceback-ipad.png` |
| 5 Native prompts | `A-prompts-phone.png` | `A-prompts-ipad.png` |
| 6 First-run tour | `A-tour-phone.png` | `A-tour-ipad.png` |
| 7 Pro | `A-pro-phone.png`, `A-proentry-phone.png` (B: `B-pro-phone.png`, `B-proentry-phone.png`) | `A-pro-ipad.png` |
| 8 iPad sidebar and split | `A-ipad-phone.png` (phone equivalents) | `A-ipad-ipad.png` |
| 9 Gallery (s5.9, `draw_gallery.py`) | `A-gallery-phone.png` (B: `B-gallery-phone.png`) | `A-gallery-ipad.png` |
| 10 Settings (s5.10, `draw_settings.py`) | `A-settings-phone.png` (B: `B-settings-phone.png`) | `A-settings-ipad.png` |
| 11 Projects as containers (s5.11, `draw_projects.py`) | `A-parts-phone.png` (B: `B-parts-phone.png`) | `A-parts-ipad.png` (B: `B-parts-ipad.png`) |
| 12 Activity (s5.12, `draw_activity.py`) | `A-activity-phone.png` (B: `B-activity-phone.png`) | `A-activity-ipad.png` (B: `B-activity-ipad.png`) |
| 13 Examples on iPhone (s5.13, `draw_examples.py`) | `A-examples-phone.png` (B: `B-examples-phone.png`; AX5: `A-ax-examples-phone.png`) | none (s5.11.10 sidebar row) |

</div>


**Direction.** Layout, spacing, the type scale, radii, motion and every state are the token set A and B share, and they are what this spec fixes. Only colour, the display face (New York in A, SF Pro Rounded in B), the Run and primary fill (solid in A, gradient in B) and B's glass panels differ, and the same functions draw both. Committed: all 16 sheets in A (recommended in design-system-v0 s9) and the 8 iPhone sheets in B (`B-*-phone.png`). B's iPad sheets: `draw_ide.py --dir B`. Committing them would add about 5 MB of pictures that show nothing new.

**Appearances and sizes.** Every iPhone sheet has light and dark frames at the default Dynamic Type size (Large) and one frame at **AX3**. iPad sheets show light and dark at Large; the iPad AX3 frame is on sheet 8 (portrait).

## 1. QA (scripted, `qa.json`)

24 sheets, 98 frames. In every frame: 0 clipped text, 0 truncated text, 0 text over text, 0 text under 11 pt, 0 contrast fails. Contrast is computed per text node against its composited background: 4,611 nodes checked, lowest 4.62:1 (iPad editor). Another 35 sit on a gradient or glass and are skipped; their pairs are checked by hand from tokens: onAccent on accent.2 is 5.18 (B light) and 9.09 (B dark). onAccent on status.danger, used by the Stop pill, is 6.12 to 7.95, and on status.success 5.79 to 9.95. `check_tokens.py`: 336 pairs, 0 fails. The largest PNG is 976 KB. Sheets over 1 MB are redrawn at a lower scale (the scale is in `qa.json`). *From 2026-10-26 (T-0333):* every sheet `draw_ide.py` redraws is an 8-bit palette PNG under 300 KB (`tools/png_small.py`; the full-colour screenshot stays in a temp folder), checked to decode in Chromium at its stated size; the Pro sheets are the first (198-300 KB). **Widget card in the sheets (T-0256):** the countdown card on tour pages 3 and 4 and in the iPad preview pane is the renderer's card, not the B accent gradient: paint by the frame's scheme from `tokens-app.json` (light `widget.card.*` solid white with the 1 px sheet hairline; dark 150deg `#5B33E6` to `#1E1450`, no outline), text `widget.onCard.primary`/`.secondary`, display New York 500 light, SF Pro Rounded 600 dark (design-system-v0 s8.4 rows 1-7, 12). Its text on the dark gradient is skipped by the DOM check; by hand on the start stop, the lighter end: primary 6.86:1, secondary 4.77:1.

Exempt by design: content behind a modal (`data-inactive`), disabled buttons, and content scrolling under floating chrome (tab bar, New button, run-status bar, HUD). Floating chrome needs a matching bottom `contentInset` so the last line can scroll clear.

## 2. Shared numbers

- Margins 16 (iPhone), 20 (iPad). Spacing steps 4, 8, 12, 16, 20, 24, 32. Rows at least 44 tall. Every hit target 44 × 44, even where the drawn control is smaller (Run pill 34, key 40 × 36, Stop chip 28).
- Radii: keys 10, cards 14, banners and strips 12, menus and floating bars 20 to 24 (pill), sheets 28 top corners, alerts 28.
- Type: the scale in tokens.json. The AX3 and xxxLarge sizes in the frames are Apple's iOS tables, read on 2026-11-04 7:44 AM ET (T-1443) from the HIG typography page's Markdown copy, https://developer.apple.com/design/human-interface-guidelines/typography.md, saved as `research/inbound/apple/developer.apple.com/design_human-interface-guidelines_typography.md-ac22ffc4.html` (sections "#### xxxLarge" and "#### AX3"). Size / leading in points:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. Shared numbers, scrolls sideways" style="--tw:374px" markdown="1">

  | Style | Large | xxxLarge | AX3 |
  |---|---|---|---|
  | Large Title | 34 / 41 | 40 / 48 | 52 / 61 |
  | Title 1 | 28 / 34 | 34 / 41 | 48 / 57 |
  | Title 2 | 22 / 28 | 28 / 34 | 44 / 52 |
  | Title 3 | 20 / 25 | 26 / 32 | 43 / 51 |
  | Headline, Body | 17 / 22 | 23 / 29 | 40 / 48 |
  | Callout | 16 / 21 | 22 / 28 | 38 / 46 |
  | Subhead | 15 / 20 | 21 / 28 | 36 / 43 |
  | Footnote | 13 / 18 | 19 / 24 | 33 / 40 |
  | Caption 1 | 12 / 16 | 18 / 23 | 32 / 39 |
  | Caption 2 | 11 / 13 | 17 / 22 | 29 / 35 |

</div>


  Against the recalled values (T-1437), AX3 Title 1, 2 and 3 were wrong (43, 39, 37; Apple 48, 44, 43), and eight leadings were 1 to 7 pt off (AX3 Title 1-3, Callout, Caption 1 and 2; xxxLarge Large Title and Subhead). Every other size matched. `TYPE` and `TYPE_XXXL` in draw_ide.py now carry Apple's numbers; code, console code, gutter and key glyphs are ours, derived as before. All sheets were redrawn on 2026-11-04 (main and `--ax`); the scripted QA counts did not change.
- Clamps: editor code 32 pt, console code 32 pt, gutter 17 pt, key glyphs 22 pt. Nav bar titles, the tab bar and the keyboard do not scale; they use the system Large Content Viewer.
- AX1 and up: rows stack (`ViewThatFits`, or `dynamicTypeSize.isAccessibilitySize`), segmented filters become a menu button, file tabs become one file menu, editor soft-wraps flush left (1.0: no hanging indent, vendored Runestone 0.5.2 has none; T-0583 review, Maren 2026-10-28), and floating buttons drop their text label (icon only, label kept for VoiceOver).
- Tabular figures on every changing number: run times, elapsed, counts, line and column.

### 2.1 Dynamic Type per 1.0 screen (T-1437)

Sheets: `ide/A-ax-<screen>-phone.png` (A Paper, light) and `ide/B-ax-<screen>-phone.png` (B Studio, dark), each screen at xxxLarge (no AX layout) and AX3 (AX layout), drawn by `python3 draw_ide.py --ax`; scripted QA in `ide/qa-ax.json`. Sizes are Apple's (s2 table, read 2026-11-04, T-1443). Large Content Viewer (LCV) = the system's long-press magnifier for bars that do not scale.

The projects and Pro rows were read from the sheets by eye; the other seven rows give the s2 rules the code draws plus the scripted QA count, not an eye check of every frame. Ines or Idris: open the sheet before building from a row.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2.1 Dynamic Type per 1.0 screen (T-1437), scrolls sideways" style="--tw:1678px" markdown="1">

| Screen | Wraps | Truncates | Stacks (AX1 and up) | Large Content Viewer | QA (xxxL / AX3) |
|---|---|---|---|---|---|
| editor | code soft-wraps flush left; code 20 pt at xxxL, clamps 32 at AX3; gutter 16, then 17 | nothing in the code; file tab names in the tab strip | file tabs become one file menu; run pill drops its label | nav bar, tab bar, key row (keys clamp 22) | 0 / 0 |
| console | output lines wrap; console code 18 pt at xxxL, 31 at AX3 | nothing | header actions drop labels, icon only | nav bar, sheet grabber | 0 / 0 |
| traceback | message and frame lines wrap in full | nothing; the exception name never truncates | Structured / Raw toggle stays two segments | nav bar | 0 / 0 |
| settings | row titles and values wrap | nothing | value moves under the title | nav bar, tab bar | 0 / 0 |
| Pro | headline, row text, the line under the button | nothing; the button wraps to two lines at AX3 and the price stays whole (C6) | links move into the scrolling body at AX3; only the button and its line stay pinned | close button | 1 / 0 in A, 2 / 0 in B: at xxxL the body scrolls under the pinned footer, which is about two-fifths of the screen (B2) |
| projects | names and dates wrap | at xxxL the four-segment filter truncates "Lock S..." (B1) | filter becomes "Showing: All" menu; part tiles go under the date; New drops its label | tab bar | 1 / 0 (the truncation) |
| Activity | reason and time wrap | nothing | filter is a menu; time over reason (layout drawn for AX5 in draw_activity.py) | nav bar | 0 / 0 |
| prompts | alert title and message wrap; form labels wrap | nothing | alert buttons stack at AX3; form rows put the field under its label | sheet nav bar | 0 / 0 |
| tour | title and body wrap | nothing | the visual hides at AX3; text and button grow; Skip stays | none | 0 / 0 |

</div>


Contrast (T-1437, 2026-11-03): `check_tokens.py --themes themes-pro/themes.json` checked 1,936 pairs (app light, dark and both Increase Contrast sets, 205 each; Pro themes Ember, Fern, Graphite, 65 a set), 0 fails; closest app pair line.strong on bg.raised in darkHC at 3.00 (min 3.0). Rendered frames: lowest text contrast 4.80 (A prompts). No token changed, no hue question for the Investors.

Build lines proposed for Idris (Ines places them; not on the board):

- **B1 Projects filter.** Use the "Showing:" menu whenever the four segments do not fit (`ViewThatFits` over the segmented `Picker` and the menu), not only at `isAccessibilitySize`. Check: xxxLarge on a 390 pt phone shows the menu and no "..." segment.
- **B2 Pro footer.** From `.xxxLarge` up, pin only the buy button and its line; Restore, Terms and Privacy move to the end of the scrolling body (as at AX3). Check: at xxxLarge the pinned footer is under a third of the screen and every link is reachable by scroll.
- **B3 Pro button.** The label has no line limit and no scale-down; it wraps. Check: AX3 shows "[price]" whole.
- **B4 Bars.** Nav titles, the tab bar, the key row and the close button keep their size and set `accessibilityShowsLargeContentViewer`. Check: long-press on a tab at AX3 shows the viewer.

### 2.2 Words: the approved voice (#141, approved 2026-11-16)

Maren, 2026-11-17, T-4671. This is the style guide's part on words; until today the guide had none, so it sits with the other shared rules. Source: an Investor, 2026-11-16 9:45 PM ET, "approve", option A of #141 ((private)), recorded in `creative/approved.md` entry 8 and `log/rulings.md` 2026-11-16 9:45 PM. The text below is quoted from entry 8 word for word. Nothing here adds to it; a change to the voice is the Investors' call (C51).

**The rule.** "Plain words, sentence case, short sentences; says what happened, then what to do; calls the product "PyWidget", never "the app"; no exclamation marks, no jokes."

**Its two samples.** "#141's two samples: the Gallery's 12 ready-made widgets ("What it shows", "Uses") and the Activity screen's strings, as listed in pywidget/docs/design/copy-card-pending.md and pywidget/docs/design/ide/spec.md (section 5 screen note 12, section 9 screen note 11)."

- Sample 1, the Gallery's 12 ready-made widgets: the `about.*` rows of s9.11 (from `pywidget/widgets/premade/catalog.json`, `caption` and `uses`).
- Sample 2, the Activity screen's strings: the whole s12.12 table (104 strings, `draw_activity.py --strings`).

**What the approval covers.** "Work inside this voice needs no further approval (C51): every sentence that follows the rule is cleared for release, and new ones written the same way need no card. One-word button labels follow Apple's conventions and need none."

**Standing note.** "The Investors may change the voice later to add more personality; until they do, it stays straightforward."

**Not approved by #141.** "A sentence that breaks the rule (a joke, a slogan, a new tone) comes back on its own card; the name (#90; "PyWidget" in the rule stands for whatever name is chosen); the Home Screen setup walkthrough; the App Store page and screenshots."

**Where each string stands.** [`pywidget/docs/design/copy-card-pending.md`](copy-card-pending.html) is the record: what is cleared (marked "approved 2026-11-16"), what breaks the rule (T-4746), and what is held. The C51 column in s3.3, s9.11, s11.13 and s12.12 below is printed by `draw_complete.py`, `draw_gallery.py`, `draw_projects.py` and `draw_activity.py` and still reads DRAFT (s11.13's `st.main` row is marked by hand, T-8095, so a rerun of `--strings` prints DRAFT there again); where it disagrees with the copy card, the copy card wins.

## 3. Components


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3. Components, scrolls sideways" style="--tw:624px" markdown="1">

| Component | Spec |
|---|---|
| Run pill | 34 tall, padding 11/14, `play` 15 + "Run" 15 semibold, `accent` fill (B: gradient). Running: morphs to Stop (`status.danger`, square icon, elapsed `m:ss`), standard 220 ms; Reduce Motion: crossfade 120 ms. ⌘R / ⌘. on iPad. |
| Status strip | min 36, radius 12, `bg.sunken`; icon 16 + word (semibold, state colour) + detail (secondary). Wraps at AX sizes. Six states in s4. |
| Run-status bar (editor, keyboard hidden) | Floating, 48 min, pill, 12 from the sides, 30 from the bottom. Same icon/word/detail as the strip, line and column on the right (hidden at AX), console button. Tap opens the console sheet. |
| Key row | `inputAccessoryView`, 44 tall, bar `key.bgAlt`, keys `key.bg`/`key.text`. iPhone: Indent (46 wide) · scroller ( ) : = " [ ] { } # _ . , ' + - * / < > ! · Undo · Hide keyboard. Keys 40 × 36, gap 6. A 28-pt fade marks the scroller's edge. Long-press shows alternates above the key, slide to pick. iPad software keyboard: the full set without scrolling plus ← →. Hardware keyboard: no key row. Rules in s3.1 (ADR-004 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> 4). |
| Completion | Popover under the caret, 282 wide, rows 32, selected row `accent.soft`, a one-line doc at the foot. Appears in 120 ms with no scale; never animates while typing. |
| Lint label | At the line's right: `F401 unused` in caption, warning colour on a 12 % warning tint. At AX: a lens line under the code line. Gutter number turns warning colour and bold. |
| Error lens | Under the failing line: 3 pt left rule `sx.error`, 9 % error tint, `xcircle` + "Type: message" (footnote semibold), then "Raised in …() · run N · Traceback" (caption; Traceback is a link). The line itself takes a 9 % error band. |
| Console sheet (iPhone) | Sheet with detents medium (code stays visible while running) and large (reading). Header: "Console", Clear, ⋯ (Runs log, Restart, Copy All, End Input). Strip. Output scroll. REPL bar pinned at the bottom. |
| REPL bar | 48 min, pill, `>>>` in accent mono. When `input()` waits it becomes the input field: accent 1.5 border, an `input()` chip, the text, and a send button (accent circle). Return also sends. |
| Output blocks | Run separator (caption, hairlines: "run 14 · 9:40"); stdout in console mono; tables and plots in cards (radius 14) with a caption label above ("console.table · 3 rows"). VoiceOver summaries as design-system-v0 s6. |
| Traceback card | Exception type (headline, danger) and message (body). "Your code · innermost first": one row per user frame (function, file and line, the code line highlighted); the frame nearest the error carries a "Start here" tag and a 8 % danger tint. Library frames fold into one row ("1 frame in the standard library (mean, statistics.py)"), which expands on tap. Actions: Go to line N (primary), Copy, Share. Structured / Raw switch: raw is exactly what CPython printed, selectable, with bundle paths shortened to `‹stdlib›/` and user paths made project-relative. |
| HUD | Floating capsule under the status bar, never blocks input. One call is one HUD: `hud(text, symbol=None, seconds=1.5)` (text, symbol `done`/`failed`/`info`/none, 0.5 to 10 s). Drawn: tick + text, dismisses by itself after `seconds` (Reduce Motion: no slide). **No progress bar and no update in place in v1** (T-0465, decided 2026-11-02: option (a)); a spinner-and-bar HUD is 1.1 and needs a wire change first, so it is not drawn. |
| Prompts | System components with our tint: `.alert` (destructive button in danger), alerts with a text or number field (keyboard type matches: `.decimalPad` for decimals), `.confirmationDialog` for 2 to 6 choices, a sheet with `Form` (Cancel / Done) for forms, and a searchable `List` sheet for long or multiple picks. At AX sizes the system stacks alert buttons. iPad: forms and lists as centred form sheets (540 wide), alerts centred. The calls under each frame are illustrations; the `pywidget.ui` API is Idris's. |

</div>


### 3.1 Key row rules (T-0232; ADR-004 rulings 3-4, Ines 2026-10-26 8:02 PM ET)

Maren, 2026-10-26. Under Runestone (ADR-004 option A). Where the section 5 fallback (TextKit 2) differs, it says so.

1. **Typing path.** A key tap calls the engine's `insertText`, never replace-range, so character pairs, skip-over-closing and undo grouping act as if typed. Indent sends `"\t"` (Runestone turns it into the file's indent unit). Undo is the engine's undo.
2. **Alternates.** `"` → `'` `"""` `f"`. A multi-character alternate inserts both halves with the caret between (`"""|"""`, `f"|"`), one undo step. **No `()` or `[]` alternate under Runestone**: with character pairs on, typing `(` already gives `()`. They return only under the fallback, which has no pairs: there, `(` → `()` and `[` → `[]`, same both-halves rule.
3. **Size.** 44 pt bar, keys 40 × 36 at every Dynamic Type size; the row does not grow, as the system keyboard does not. Glyphs `codeKey` 17 pt medium. At accessibility text sizes a long-press shows the key in the Large Content Viewer (`UILargeContentViewerInteraction`), except on `"`, whose long-press opens its alternates menu, which shows the glyphs large itself. **Ruled 2026-10-28 (Maren, T-0477, ADR-004 s7 "Key-row ruling"): alternates are the system button menu (glyph title, name subtitle), not a drawn bubble; the Large Content Viewer is one interaction on the bar, every key but `"`.**
4. **VoiceOver.** Each key is one element, trait `.keyboardKey`, label spoken as a name, never as the glyph:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 3.1 Key row rules (T-0232; ADR-004 rulings 3-4, Ines 2026-10-26 20:02 ET), scrolls sideways" style="--tw:755px" markdown="1">

| Key | Label | Custom actions (alternates) |
|---|---|---|
| Indent | "Indent" | none |
| `(` `)` | "Left parenthesis", "Right parenthesis" | none (fallback: "Insert parentheses" on `(`) |
| `[` `]` | "Left bracket", "Right bracket" | none (fallback: "Insert brackets" on `[`) |
| `{` `}` | "Left brace", "Right brace" | none |
| `:` `=` | "Colon", "Equals" | none |
| `"` | "Double quote" | "Single quote", "Triple quotes", "F-string" |
| `'` | "Single quote" | none |
| `#` `_` | "Hash", "Underscore" | none |
| `.` `,` | "Period", "Comma" | none |
| `+` `-` `*` `/` | "Plus", "Minus", "Asterisk", "Slash" | none |
| `<` `>` `!` | "Less than", "Greater than", "Exclamation mark" | none |
| Undo | "Undo" | none; dimmed and trait `.notEnabled` when nothing to undo |
| Hide keyboard | "Hide keyboard" | none |

</div>


   Alternates are `UIAccessibilityCustomAction`s because long-press-and-slide cannot be done under VoiceOver; the rotor's Actions list reads them. The scroller is not an element; its keys are, in order, so swiping walks the row. <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G2</span> covers the row as well as the text.
5. **Colour.** Bar `key.bgAlt`, keys `key.bg`, glyphs `key.text`: 4.5:1 on both fills, 7:1 in Increase Contrast (check_tokens.py rows `key.text on key.bg/key.bgAlt`). Pressed key: `key.bgAlt` for 120 ms (no scale; Reduce Motion the same).
6. **iOS 26 clear-bar rule.** If on iOS 26 the opaque 44 pt bar reads as a slab over the glass keyboard, the bar goes clear (no fill, no hairline) and each key keeps its `key.bg` fill, so `key.text` stays on a token fill and its contrast check still holds. Never `key.text` on the bare keyboard glass. G3's screenshot decides, one device check, inside the approved tokens (ruling 4); no new approval.
7. **Hardware keyboard.** Accessory view nil while one is attached, re-read on connect and disconnect (`GCKeyboard` notifications, **[recalled]**). iPad shows no bar with a hardware keyboard; G3 checks it.

### 3.2 Editor colours the engine asks for (T-0232)

Six syntax tokens per set in tokens.json (`syntax.Quill.light`, `syntax.Lumen.dark`; HC sets derived by appearance.py; asset names `Syntax<Key>`): `gutterBackground` (= bg), `gutterHairline` (= `line.hairline`; HC `line.strong`), `currentLineNumber` (= text), `invisibles` (`line.strong` moved to 3:1), `markedText` (= `accent.soft`), `findMatch` (= selection). The current-line gutter band is `currentLine`. Checks: every text role 4.5:1 on `markedText` and `findMatch` (7:1 HC); `gutter` and `currentLineNumber` on `gutterBackground` and `currentLine` (4.5 / 7); invisibles 3:1 on bg, currentLine, selection (4.5 HC). The mockups' current-match outline (`m-cur`, 1.5 pt accent ring) has no Runestone counterpart **[recalled: `HighlightedRange` carries a colour and a corner radius only]**, so with `findMatch` = selection the current match looks like the others; a distinct tint is outside creative/approved.md item 2 and waits on C51 (ops/questions.md).

### 3.3 Completion and lint states (T-1106, for T-0656; **DRAFT C51**, inside approved items)

Message shape is `pywidget_tooling/editor.py` (T-1101): `complete()` returns `mode` "jedi" or "fallback" (+ `reason`), items with `label`, `kind`, `detail` always "" and `replace`; `diagnostics()` returns `code` (a pyflakes class name such as `UnusedImport`), `message` (pyflakes text), `severity`, sorted by line then column. **Two corrections to the s3 table above:** (1) the module never returns a flake8 code, so the label is the `code` as words, sentence case (`UnusedImport` becomes "Unused import"), not `F401 unused`; the earlier frames keep the old text until Idris builds from this section. (2) `detail` is "", so the popover's one-line doc has no source; it shows only in jedi mode if Idris adds a docstring call, and 1.0 ships without it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 3.3 Completion and lint states (T-1106, for T-0656; DRAFT C51, inside approved…, scrolls sideways" style="--tw:851px" markdown="1">

| State | Rule | Frame |
|---|---|---|
| Fallback, keywords and builtins | `mode` "fallback" (reasons budget, cold, unavailable, error: the user is never told which). Same popover, same rows, same 120 ms. The doc line is replaced by the foot `cmp.basic`. No spinner, no retry button, no banner. Next keystroke asks jedi again (cold ends once `warm()` returns). | s3.3 sheet "complete", frame 1 |
| Fallback, module members | After `name.` where `name` is an imported module already loaded: its public names, kinds from the module (function, class, module, statement). Not loaded: no rows (next row). | frame 2 |
| No completions | `items` empty: **nothing is drawn.** No empty popover, no "no results" row, no haptic, no VoiceOver announcement. An open popover closes when the last row goes. | frame 3 |
| Two or more messages, one line | The label shows the first message by column, then a divider and `+N` (N is the rest). One gutter number in warning colour. Tap (44 pt target) opens a lens under the line: heading `lint.sheet.h`, then one row per message, `message` word for word. Tap again or edit the line closes it. Order is the module's. | "lint" sheet, frames 4, 5 |
| Label on a line too long for the screen | Decided on save, never while typing: if the line's text width + 8 pt + the label's width is more than the visible code width, the label does not draw and its message sits in a lens under the line (the AX mechanism, one path). A line wider than the screen on its own scrolls as before; the squiggle stays, the lens is pinned to the left edge. | frame 6 |
| Label at AX sizes, iPad | AX1 and up: no inline label at all. The lens replaces it, one row per message, `message` in full, wrapping; two or more adds the heading. Code soft-wraps flush left (s2); the lens margin follows the gutter. Portrait at AX3 is drawn; landscape follows the same rule. | "lint-ipad" sheet, frames 7, 8 |
| VoiceOver | Label: `va.lint` (one message) or `va.lint.n`; hint `va.lint.hint`. Popover rows are the system's list; the foot reads `va.cmp.basic`. | text only |

</div>


Strings (`python3 pywidget/docs/design/ide/draw_complete.py --strings`; all **DRAFT**): `cmp.basic` "Basic suggestions"; `lint.more` "+{n}"; `lint.sheet.h` "{n} messages on line {line}"; `va.lint` "Warning, {label}, line {line}. {message}"; `va.lint.n` "{n} warnings, line {line}. {first}. Double-tap to read all."; `va.lint.hint` "Opens the messages for this line."; `va.cmp.basic` "Basic suggestions". C6 word check: none banned. *2026-11-17 (T-4671):* all seven follow the approved voice (s2.2) and are cleared, approved 2026-11-16.

Sheets: `A-` and `B-` `complete-phone.png`, `lint-phone.png`, `lint-ipad.png`; QA in `qa-complete.json` (8 frames per appearance, 0 clipped, 0 truncated, 0 overlap, 0 under 11 pt, 0 contrast fails, lowest 4.98:1). Source `draw_complete.py`. Not run: the sample messages were not compared to the module's output, because pyflakes does not import on the host Python (`--strings` prints the check as unchecked); Idris's UI test should assert the label text from a real `diagnostics()` answer.

## 4. Run states


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 4. Run states, scrolls sideways" style="--tw:894px" markdown="1">

| State | Icon | Colour | Word | Detail |
|---|---|---|---|---|
| idle | ring | text.secondary | Not run yet | Run or ⌘R |
| running | dot (static under Reduce Motion) | accent | Running | elapsed · file; Stop chip on the right |
| waiting | keyboard | accent | Waiting for input | input() on line N |
| finished | check circle | status.success | Finished | duration · run N |
| failed | x circle | status.danger | Failed | ExceptionType · line N (tap: traceback) |
| stopped | square | text.secondary | Stopped | duration · line N |

</div>


Runs log (⋯ → Runs): one row per run with the same icon and word, run number and duration, kept 14 days.

## 5. Screen notes

1. **Projects.** *Replaced by s5.11 (T-0843): a project is a container, the filter is All, Scripts, Widgets, Lock Screen, and there is no Pinned section in 1.0. The iCloud and conflict states below stand.* Large title (display face), search, filter (All, Scripts, Widgets, Shortcuts), Pinned and Recent cards. Rows show a type tile (38, radius 10), name, one line of detail, and badges. iCloud: a not-downloaded row shows a download glyph and downloads on open. A conflict banner ("2 versions of util.py … Nothing was overwritten. Review") sits above the lists. The New button opens a menu: New script, New widget, New folder, Open a folder…, Import .py or .zip…, Start from an example. Empty state: three actions, no illustration.
2. **Editor.** Nav: back, project name, Run, ⋯. File tabs as chips, 30 tall. Gutter right-aligned, current line `sx.currentLine`. Find and replace is the system find interaction: every match on `sx.selection`, the current match outlined in accent, "2 of 4".
3. **Console.** Running opens the sheet at medium and streams output. Reading uses the large detent. `input()` raises the keyboard under the REPL bar.
4. **Traceback.** The screens show a real traceback. Host CPython 3.9.6 ran the sample at draw time; 3.15 adds `^` markers under the failing expression, which the raw view must keep. "Go to line" opens the editor with the error lens.
5. **Prompts.** As s3.
6. **Tour.** Four pages, with Skip on pages 1 to 3. 1: Python on this iPhone (a two-line script, its run and output). 2: your script can ask (a native prompt). 3: the free countdown premade with a date picker, on the gallery path; changing the date runs a gallery preview and redraws the widget. The page never says "as you type" and does not edit source (T-0173 ruling item 4; needs neither the editor pane nor redraw-as-you-type). 4: how to add a widget (iOS adds widgets from the Home Screen; three steps), then "Start writing" or "Open an example". At AX sizes the visual hides and the text and button grow. Shown once; available later in Settings. iPad: a centred page sheet, 560 × 700.
7. **Pro.** **DRAFT C51.** Redrawn 2026-10-26 10:30 PM ET (Maren, T-0333) to the revenue-gap memo (DECISION-2026-10-26-revenue-gap.md s3 and s8) and the state-spec split (chair ruling 2026-10-26 12:05 AM, b8b4f0e4: Free 5, Pro 7). The text below replaces this item's 2026-10-25 version, which still said "the grid of the 9", "3 premade widgets" free and a `packages` row while widgets ship. Sheets: `A-pro-phone.png`, `A-proentry-phone.png`, `A-pro-ipad.png` (A Paper, light) and `B-pro-phone.png`, `B-proentry-phone.png` (B Studio, dark). Each sheet is drawn in the one appearance it ships in (#60 reading, creative/approved.md item 2); A dark and B light are not drawn. Idris builds T-0031 from this item; Pernille's flag file (T-0338) holds the rows.

   **7.1 What ships, by flag file.** One non-consumable (placeholder id `app.pywidget.pro`). Rows appear in this order, one per entitlement that is on; a row is on only if its feature ships in that build (2.5.19: nothing dormant, nothing "coming"). The headline is `h.make` in every build (T-4715; before, it followed the first row).

   T-4715 (Maren, 2026-11-23): the words are plan T-4672 s7's under the approved voice (creative/approved.md item 8), after #324 A. One headline (`h.make`) for every build; the `premades` row is `row.add` (placing a Pro-tagged premade with its settings page, running it from Shortcuts, and the Gallery's Get, which copies its code into a new project; a locked premade has no Get, T-5842. Corrected after Odalys's T-4190 review: an earlier line said no screen opens a premade's code, which stopped being true when Get landed on 11-25) while any premade is locked without Pro, which is this build, and `row.edit` (editing it, T-5654's gate) once nothing is locked; the "Always free" box is `free.all` ("every premade with your own settings") only when no premade is locked, and `free.base` otherwise (fix after Idris's review aa4f0bc60f: on this build Habit tracker cannot be placed without Pro); background refresh is free and not a row. Second fix, after Idris's review c4a3eb4b8e: the purchased line follows the same lock: `done.add` (adding, Shortcut runs and Get) while a premade is locked, `done.edit` ("You can edit every premade.") only once none is. A themes or packages row whose file names nothing is left out. The buttons and in-widget rows (`row.buttons`, `row.inwidget`) have no flag row until widget buttons are built, so no build draws them yet. The frames on the sheets below predate this and are redrawn with the next sheet render.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 5. Screen notes, scrolls sideways" style="--tw:1493px" markdown="1">

   | Variant (flag file) | Rows | Headline | "Always free" box | Purchased line / button | Sheet frame |
   |---|---|---|---|---|---|
   | **Premades + themes** (memo s3 default) | `premades`, `themes` | `h.make` | `free.base` while a premade is locked (row `row.add`); `free.all` once none is (row `row.edit`, after T-5654) | `done.add` while a premade is locked, `done.edit` once none is / `done.gallery` | A/B-pro-phone 1 |
   | **Premades only** (the shipping file, T-4715) | `premades` | `h.make` | as above | as above | 2 |
   | **C1** (widgets cut, some packages pass) | `packages`, `themes` (themes only if approved) | `h.make` | `free.base` | `done.packages` / no button | 3 |
   | **C2** (widgets cut, none pass, themes approved) | `themes` | `h.make` | `free.base` | `done.themes` / `done.theme` | 4 |
   | C3 (widgets cut, none pass, themes not approved) | none: no product, no Pro screen, no entry point | | | | not drawn |

</div>


   The `premades` row's chips are the Pro tier read from the flag file, by premade.py name, in its order (Habit tracker, Shortcuts launcher, Storage, Day progress, Quote of the day, World clocks, GitHub repository). If GitHub repository misses the cut line it drops out; no string changes, because no string states a count. The `packages` row title is the passing names in ADR-003 s1 order (drawn: NumPy and Pillow). The `themes` row names follow PROPOSAL-004: if only some pairs are approved, the title and the swatches list those.

   Read from `pywidget/runtime/pro-flags.json` (Pernille, T-0338; variants in `pro-variants/`): a row shows when `entitlements.<row>.on`; the chips are the `premades` keys whose value is `"pro"`, in file order, shown by premade.py name; the `packages` title from `entitlements.packages.items`; the theme names from `entitlements.themes.items` (a row whose items are empty is left out); the free box is `free.all` only when the premades map is not empty and no premade is locked without Pro, else `free.base` (T-4715); a file with no `product` (C3) means no Pro screen and no entry point.

   **7.2 Entry points and where each lands** (A/B-proentry-phone). Never a pop-up, never on launch, never after an error.


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 5. Screen notes, scrolls sideways" style="--tw:1365px" markdown="1">

   | Entry | Shown when | Tap lands on | After purchase | Close / back returns to |
   |---|---|---|---|---|
   | 1. A Pro premade's detail sheet: `e.unlock` in the Add button's place | `premades` on, Pro not active | Pro screen as a sheet (large detent) over the detail sheet, the tapped premade's chip marked (accent.soft fill, 1.5 accent ring, semibold) | sheet dismisses; the detail button reads `e.add` (opens tour page 4's three steps) | the detail sheet |
   | 2. Settings, "Pro" group: `e.settings` row, detail `e.settings.off` / `e.settings.on` | every variant with a product | Pro screen pushed in the Settings stack (back "Settings", no close button) | the row opens the purchased screen (Restore stays there) | Settings |
   | 3. Gallery grid: `e.unlock` in the Pro section header (state-spec s6) | `premades` on, Pro not active | Pro screen as a sheet, nothing marked | header button goes; locked chips go | the gallery |
   | (Theme picker: a locked theme row) | `themes` on, Pro not active | Pro screen pushed, as entry 2 | the theme applies on the next tap | the picker |

</div>


   The Unlock buttons in entries 1 and 3 open the offer; they do not buy, so they carry no price. Every button that buys shows the price (7.4).

   **7.3 Redline** (iPhone 390 pt; iPad form sheet 560 × 700). Spacing and type tokens from tokens.json; colours by role, never hex in Swift.


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 5. Screen notes, scrolls sideways" style="--tw:1152px" markdown="1">

   | Element | Size and position | Type | Colour tokens |
   |---|---|---|---|
   | Close | 32 circle, 16 from the right, 62 from the top (iPad 16); hit 44 × 44; always visible; VoiceOver `close` | glyph 16 | `bg.sunken`, glyph `text.secondary` |
   | Eyebrow `eyebrow` | margin 20 | caption1 600, +0.04 em, uppercase | `accent` |
   | Headline | 2 below the eyebrow | title1 display (New York 600 in A, SF Pro Rounded 700 in B) | `text.primary` |
   | Sub `sub` | 6 below | body | `text.secondary` |
   | Row | padding 12 vertical, gap 14, hairline between rows | title headline 600; line footnote | tile 36, radius 10, `accent.soft`, glyph 20 `accent`; line `text.secondary`; hairline `line.hairline` |
   | Premade chips | min 28 tall, padding 4/10, radius 8, gap 6, wrap; no glyph (T-0474: the row tile carries it once) | footnote | `bg.sunken`, text `text.primary`; marked: `accent.soft`, inset 1.5 `accent`, text `accent` 600 |
   | Theme swatches | three equal, gap 8, padding 8/9, radius 10, 1 px `line.hairline`; name under in caption1 | code 12/16 Menlo (fixed: a sample, not text to read) | the theme's own `bg`, `text`, `keyword`, `function`, `string` for the frame's appearance (themes-pro/themes.json) |
   | "Always free" box | margin 6/20, padding 12/14, radius 14 | eyebrow + footnote | `bg.sunken` |
   | Pinned foot (every size) | bottom of the screen, padding 12/20/28, 1 px top hairline; the body scrolls above it with a matching bottom inset | | `bg.canvas`, `line.hairline` |
   | Buy button | min 50, pill, full width, gap 8 with an 18 icon | headline 600 | ready: `accent` (A), 135deg `accent` to `accent.2` (B); text `text.onAccent`; disabled: `bg.sunken`, `text.secondary`; restored: `status.success` |
   | Line under the button | 8 below, centred; at most 72 characters (`PRO_LINE_MAX`, checked with C6) | footnote | `text.secondary`; failed and restoreFailed: `status.danger` |
   | Links | row, gap 18, wrap; each 44 tall | footnote | `accent` |
   | Purchased screen | check 44 in an 84 circle (`status.success` at 14 % on `bg.canvas`), 150 from the top; title 20 below | title1 display; body | button as Buy; Done headline `accent` |

</div>


   **7.4 Purchase states** (sheet frame 7). The button and its line; StoreKit 2 names in brackets.


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 5. Screen notes, scrolls sideways" data-n="1" style="--tw:1519px" markdown="1">

   | # | State | Button | Line | Tappable | Price shown |
   |---|---|---|---|---|---|
   | 1 | loading (products not yet returned) | `btn.loading`, spinner | `ln.loading` | no | no: nothing to buy yet |
   | 2 | ready | `btn.ready` | `ln.ready` | yes: `product.purchase()` | yes, `product.displayPrice` |
   | 3 | buying (purchase in flight, system sheet up) | `btn.buying`, spinner | `ln.buying` | no | in Apple's sheet |
   | 3b | restoring (`AppStore.sync()`) | `btn.restoring`, spinner | `ln.restoring` | no | n/a |
   | 4 | pending (`.pending`: Ask to Buy or a bank confirmation; this screen's own result, a new screen opens on 2) | `btn.ready` (T-0481) | `ln.pending` | yes: a declined Ask to Buy sends no transaction, so a disabled button would never come back; `Transaction.updates` turns Pro on later | yes |
   | 5 | failed (an error, or an unverified transaction) | `btn.failed` | `ln.failed` in `status.danger` | yes | yes |
   | 5b | restoreFailed (`AppStore.sync()` threw, product loaded) | `btn.ready`, never "Try again", which would buy (T-0482) | `ln.restoreFailed` in `status.danger`; on the purchased screen the same line in `text.secondary` (Pro is still active) | yes | yes |
   | 6 | offline (no product, and the device's network path is down; T-6650) | `btn.offline` | `ln.offline` | no | no: the button cannot buy |
   | 6b | storeFailed (no product: the request to the App Store failed on a working network; T-6650, #411) | `btn.offline` | `ln.storeFailed` | no | no: the button cannot buy |
   | 6c | unavailable (no product: the App Store answered without it, as TestFlight build 10 did; T-6650, #411) | `btn.offline` | `ln.unavailable` | no | no: the button cannot buy |
   | 7 | restored / purchased (verified entitlement) | `btn.restored` with check, then the purchased screen | `ln.restored` | no | n/a |
   | 8 | none found (restore ran, no entitlement) | `btn.none` | `ln.none` | yes | yes |

</div>


   `.userCancelled` returns to 2 with no message. Restore is always the first link; it is never a second button competing with Buy. No timer, count, "launch price" or urgency word anywhere (C6); `draw_ide.py --pro-strings` checks every string for them and checks the price on every buy button (seeded mutant "Launch price ends soon, only 3 left." and a price-less "Try again": both caught). Result in qa.json `_pro_c6`: 53 strings, 0 banned words, 0 buy buttons without a price. *T-0474 (2026-10-27):* `--pro-strings` also fails on any `ln.*` over 72 characters; today 0 (longest `ln.restoreFailed`, 71).

   **7.5 Accessibility.**
   - Dynamic Type: every text role scales; at AX1 and up the row tiles hide, the body scrolls, and the button and its line stay pinned, so the price is on screen at every size (frame 5, AX3). The links move to the end of the scrolled body at AX sizes. Chips wrap; nothing truncates (qa.json: 0 truncated).
   - VoiceOver order: Close; eyebrow and headline (one element, trait header); sub; each row as one element ("Pro premade widgets. Add them to your Home Screen… Habit tracker, Shortcuts launcher, …"); swatches hidden behind their row (the row names the themes); "Always free" box as one element; the button (label as shown); the state line as its own element, read next (T-0474 ruling 1: a hint is skipped when hints are off and is not in the tree a UI test reads, and the line is the only thing telling `none` from `ready`); Restore purchase, Terms of Use, Privacy Policy. Spinners are `accessibilityHidden`; a state change posts an announcement with the new line. The marked chip in entry 1 adds "selected".
   - Contrast, measured: every text node against its composited background in qa.json (A-pro-phone 233 nodes, lowest 5.79:1; A-proentry-phone 186, 5.95; A-pro-ipad 72, 5.95; B-pro-phone 223, 7.01; B-proentry-phone 162, 5.25). Skipped by the script (on B's gradient and widget card): onAccent on the B dark gradient's stops is 6.83 (`accent`) and 9.09 (`accent.2`); onAccent on `status.success` 5.79 (A) and 9.95 (B); onAccent on `accent` in A 7.38; `key.text` on `key.bgAlt` (the Pro chip) 13.44 (A) and 14.43 (B). Increase Contrast uses the 7:1 sets as everywhere else.
   - Reduce Motion: the state change is a crossfade (120 ms), no slide; nothing on this screen moves on its own.

   **7.6 Strings.** Every string is **DRAFT C51**: the paywall's look and copy are outside approved item 2 and go to the Investors with these sheets (ops/questions.md). Generated by `draw_ide.py --pro-strings` from `PRO_STR`, the same table the frames draw from; if a string changes, regenerate this table.


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 5. Screen notes, scrolls sideways" style="--tw:860px" markdown="1">

   | ID | String | Where | C51 |
   |---|---|---|---|
   | `eyebrow` | Amper Pro | Pro screen, above the headline | DRAFT |
   | `h.make` | Make widgets like these your own. | Pro screen headline, every build (s7; the old four headline variants went with #87) | DRAFT |
   | `sub` | One purchase, no subscription. | under the headline, while the product is the one non-consumable (pay model waits on the Investors, #278) | DRAFT |
   | `row.add.t` | Add the Pro premades | row title when `entitlements.premades.on` while a Pro-tagged premade is still locked without Pro (ProGates.isPremadeLocked: no Add, no settings page, no Shortcut run; this build). Gives way to row.edit once T-5654 makes the lock edit-only; chips as row.edit | DRAFT |
   | `row.add.l` | Put them on your Home Screen with your own settings, run them from Shortcuts, and get a copy of their code in Projects. | row line, same condition. Names what Pro opens on this build: placing, the settings page, a Shortcut run, and the Gallery's Get, which a locked premade lacks and an unlocked one has (GalleryGet.offered, T-5842 5481aef76a: a new project holding its main.py). Corrected after Odalys's T-4190 review; Idris's c4a3eb4b8e predates Get | DRAFT |
   | `row.edit.t` | Edit the Pro premades | row title when `entitlements.premades.on` and no premade is locked, only its editing (T-5654's gate, not built yet); chips: the Pro-tagged premades in file order | DRAFT |
   | `row.edit.l` | Change their layout and design, or open their code and make your own version. | row line, same condition | DRAFT |
   | `row.buttons.t` | Buttons in your widgets | NOT DRAWN by this build: no flag row until widget buttons are built (ADR-011, T-4556); row title then | DRAFT |
   | `row.buttons.l` | Add buttons that run your Python from the Home Screen. iPhone asks you to unlock first. | NOT DRAWN by this build (as row.buttons.t); row line | DRAFT |
   | `row.inwidget.t` | Python inside the widget | NOT DRAWN by this build: a button's run without opening Amper (ADR-011 s4, #324 A) is not built; row title then | DRAFT |
   | `row.inwidget.l` | Short functions run without opening Amper. Longer ones open Amper and run there. | NOT DRAWN by this build (as row.inwidget.t); row line | DRAFT |
   | `row.themes.t` | More themes | row title when `entitlements.themes.on` with items (off in the shipping file for 1.0: #410 C made every theme the app has today free, so there is no Pro theme to list) | DRAFT |
   | `row.themes.l` | [names], each designed for light and dark. | row line; [names] = the flag file's theme items, only names the Investors approved | DRAFT |
   | `row.packages.t` | [names] | row title when `entitlements.packages.on` with items: the packages that pass ADR-003's gate (off while widgets ship) | DRAFT |
   | `row.packages.l` | Bundled in Amper, so import works offline with nothing to install. | row line, same condition | DRAFT |
   | `row.aiedit.t` | Edit with AI | row title, last in the list, wherever Settings offers Edit with AI with the Pro tag (AIEditAccess: Pro is for sale); no flag row, no chips. The Investors' words (#443 A, an Investor 2026-12-03 4:44 PM ET: "Edit with AI, using your own Anthropic key"), split into title and line; T-7068 | DRAFT |
   | `row.aiedit.l` | Using your own Anthropic key | row line, same condition (#443 A) | DRAFT |
   | `free.eye` | Always free | box title | DRAFT |
   | `free.all` | Running any Python, internet from your scripts, the editor and console, projects and files, Shortcuts actions, and every premade with your own settings. | box text when widgets ship and no premade is locked without Pro (after T-5654). s7 also names background refresh, free under #278; it joins this line once a background firing updates a widget (T-0793: registered today, but a firing runs no script yet) | DRAFT |
   | `free.base` | Running any Python, internet from your scripts, the editor and console, projects and files, and Shortcuts actions. | box text when widgets are cut (no premades in the flag file: C1, C2), and while a Pro-tagged premade is still locked without Pro (this build, until T-5654) | DRAFT |
   | `btn.loading` | Loading price… | button, loading (disabled) | DRAFT |
   | `btn.ready` | Unlock Pro · [price] | button, ready; [price] = product.displayPrice | DRAFT |
   | `btn.buying` | Waiting for the App Store… | button, buying (disabled) | DRAFT |
   | `btn.restoring` | Restoring… | button, restoring (disabled) | DRAFT |
   | `btn.failed` | Try again · [price] | button, failed | DRAFT |
   | `btn.offline` | Unlock Pro | button, offline (disabled; no price, so no tap) | DRAFT |
   | `btn.restored` | Pro is active | button, restored (success fill, not a button) | DRAFT |
   | `btn.none` | Unlock Pro · [price] | button after a restore that found nothing | DRAFT |
   | `ln.loading` | The price comes from the App Store. | line under the button | DRAFT |
   | `ln.ready` | One-time purchase through the App Store. | line under the button | DRAFT |
   | `ln.buying` | Confirm in the App Store sheet. | line under the button | DRAFT |
   | `ln.restoring` | Checking your Apple Account. | line under the button | DRAFT |
   | `ln.pending` | The purchase is waiting for approval. Pro turns on by itself. | line under the priced, enabled btn.ready after a .pending result (Ask to Buy or a bank confirmation); T-0474 | DRAFT |
   | `ln.failed` | The App Store couldn’t complete the purchase. | line under the button, status.danger | DRAFT |
   | `ln.restoreFailed` | The App Store couldn’t restore the purchase. Try Restore purchase again. | line under btn.ready after a failed Restore, status.danger; the purchased screen's line after one, text.secondary; Settings' Pro footer (T-0474) | DRAFT |
   | `ln.offline` | You’re offline. The price shows when you reconnect. | line under the button, only when the device has no network path (T-6650) | DRAFT |
   | `ln.storeFailed` | The App Store didn’t answer. The price shows when it does. | line under the disabled btn.offline when the product request fails on a working network (T-6650, #411) | DRAFT |
   | `ln.unavailable` | The App Store didn’t list Pro. The price shows when it does. | line under the disabled btn.offline when the App Store answers without the product, as TestFlight build 10 did (T-6650, #411) | DRAFT |
   | `ln.restored` | Restored from your Apple Account. | line under the button | DRAFT |
   | `ln.none` | No Pro purchase found for this Apple Account. | line under the button | DRAFT |
   | `link.restore` | Restore purchase | footer link | DRAFT |
   | `link.terms` | Terms of Use | footer link | DRAFT |
   | `link.privacy` | Privacy Policy | footer link | DRAFT |
   | `close` | Close | VoiceOver label of the close button | DRAFT |
   | `done.t` | Pro is active | purchased screen title | DRAFT |
   | `done.add` | You can add the Pro premades to your Home Screen, run them from Shortcuts, and get a copy of their code in Projects. | purchased screen line when the premades row leads and a premade is locked without Pro (row.add; this build; Get as row.add.l) | DRAFT |
   | `done.edit` | You can edit every premade. | purchased screen line when the premades row leads and nothing is locked (row.edit, after T-5654; s7's done.l, cut to what that build has) | DRAFT |
   | `done.l` | You can edit every premade and add buttons to your own widgets. | NOT DRAWN by this build: purchased screen line once buttons are built (as row.buttons.t) | DRAFT |
   | `done.packages` | Thank you. NumPy and Pillow are ready to import in any script. | purchased screen line when packages lead (C1; off while widgets ship) | DRAFT |
   | `done.themes` | Thank you. The new themes are in Settings, under Editor theme. | purchased screen line when themes lead (C2) | DRAFT |
   | `done.gallery` | Open the Gallery | purchased screen button when the premades row leads (row.add or row.edit) | DRAFT |
   | `done.theme` | Choose a theme | purchased screen button, C2 | DRAFT |
   | `done.done` | Done | purchased screen, second action | DRAFT |
   | `e.edit` | Edit this with Pro | a Pro-tagged premade's page without Pro, opens this screen (Evan's words, #41 12:27 AM 11-17); drawn by T-5654 | DRAFT |
   | `e.edit.on` | Edit | the same button with Pro (T-5654) | DRAFT |
   | `e.tag` | Pro | the Gallery tile and the page of a Pro-tagged premade; never on the placed widget (Apple 4.4) | DRAFT |
   | `about.pro` | Uses buttons that run Python. You can set its inputs; editing its design and code needs Pro. | a Pro-tagged premade's page, under "Uses", once its buttons are in the build | DRAFT |
   | `e.caption` | Live preview on your data. | premade tile and detail sheet caption; the old 'Source opens with Pro' contradicted T-0901 (opening a copy is free) | DRAFT |
   | `e.settings` | Amper Pro | Settings row title | DRAFT |
   | `e.settings.off` | Not purchased | Settings row detail | DRAFT |
   | `e.settings.on` | Active | Settings row detail once purchased | DRAFT |
   | `e.theme` | Editor theme | Settings row and the picker's title, for every user (#410 C) | DRAFT |
   | `e.theme.foot` | Pro themes are previewed here. Tap one to see what Pro adds. | theme picker footer while a Pro row is locked (none in 1.0, #410 C) | DRAFT |

</div>


   **7.7 C51 question.** A (recommended): approve the Pro screen as drawn, headline by variant (`h.premades`, `h.packages`, `h.themes`). B: as A, with the plain headline `h.optB` "What Pro adds." in every variant (frame 8). C: neither; the company redraws. (T-4715: `h.premades`, `h.packages`, `h.themes` and `h.optB` are retired; every build shows `h.make`, so A and B now read the same, and the question waits on the redrawn sheets.) Not asked here: the price (`[price]` stays a placeholder, the Investors' call), which premades are Pro (questions item 10), and the theme pairs themselves (PROPOSAL-004).

   *Note, 2026-10-27 (Maren, T-0474, review of T-0473 and 0d5658e5):* rulings in pywidget/docs/reviews/t0473-pro-screen-design-maren.md. Changed here: chips carry no glyph; state 4 keeps the priced Buy; state 5b added; `btn.pending` dropped (no screen shows it); final `ln.pending` and `ln.restoreFailed`; the state line is read after the button, not as its hint; a 72-character <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> on lines. The Pro sheets (A/B-pro-phone, A-pro-ipad) are owed a redraw from draw_ide.py with these changes.

   *Open for Idris (T-0031):* (a) the restore-in-progress state 3b is my addition to the eight; (b) in C1 a free user's `import numpy` needs a console line that points to Pro, not a pop-up; not drawn, Ines rules on it with the C1 case; (c) the purchased screen in C1 has no button, only Done.

8. **iPad.** *Library list and project tree: see s5.11.10.* `NavigationSplitView`: a floating sidebar (290) with Library, the project tree and Locations; the editor; and a resizable right pane (340 to 430) holding the console or the widget preview (family and mode switches, entry stepper, "Last run" time; redrawn on Run (⌘R) and on save, never while typing; no "Send to Home Screen": iOS gives an app no way to place a widget, the person adds it from the Home Screen). Divider: 9 wide with a 4 × 44 handle; double-tap resets. The sidebar collapses with ⌃⌘S. Holding ⌘ shows the shortcut list (two columns). Portrait: the console becomes a bottom split. On iPhone the sidebar is the Projects tab and the right pane is the console sheet.

   *Note, 2026-10-26 1:25 AM ET (Maren, T-0119, from PROPOSAL-003 "Found on the way" 1-2).* "Send to Home Screen" is gone from the preview pane. Sample rows: "Weather card" is now `trip_countdown` (weather is a Shortcut recipe, not a v1 widget: ADR-001 ruling, no MET Norway) and "Clean clipboard" reads "Run Script with Input" (a v1 App Intent), not "Share sheet action" (a share extension is 1.1). Changed in `draw_ide.py`; the four affected sheets (A-projects and A-ipad, phone and iPad) are redrawn on design-previews `ide/` (67c22ebc), QA 0 issues. The PNGs in this folder still show the old rows until the IDE screens are redrawn in the approved look.

   *Note, 2026-10-26 7:51 PM ET (Maren, T-0194, from the T-0173 chair ruling 2026-10-26 2:36 AM, editor-preview-note.md s6).* s5.8: the network-off switch is gone from the preview pane for v1 (ruling item 3: it comes in 1.1 with redraw as you type, item 2); the pane header gains "Last run 9:41" so the frame says when it was drawn. s5.6: tour page 3 is the countdown premade with a date picker (title "Change the date. Watch the widget."; was "Change a line." over an edited source line, captioned "redraws as you type"). The iPad 1 store shot reuses this pane (store/draw_store.py `ipad_split`), so it now shows the pane as part A builds it, and its caption is Ines's "Write a widget and / see how it looks" (PROPOSAL-003 s2.6, ruling item 5). Redrawn: A-tour-phone, A-tour-ipad, A-ipad-phone, A-ipad-ipad, B-tour-phone, B-ipad-phone; qa.json 0 issues on all six (min contrast 4.62); store shots re-rendered to a temp folder, 0 faults, not pushed to design-previews.

9. **Gallery.** **Strings DRAFT C51.** Maren, 2026-10-26 10:40 PM ET (T-0334), for Idris's T-0191. Sheets: `A-gallery-phone.png` (A Paper, light, 9 frames), `B-gallery-phone.png` (B Studio, dark, the same 9), `A-gallery-ipad.png` (2 frames); drawn by `draw_gallery.py`, which imports draw_ide.py's frames and QA and renders every preview with `../widgets/render.py` from the 12 trees in `../widgets/trees/`. Layout, spacing and colour are inside the approved tokens (creative/approved.md item 2); only the words wait on C51. Reads: state-spec s6 (locked tile) and both chair rulings there, ADR-007 s5.2, editor-preview-note s2 and the T-0173 ruling (s6 items 4, 7, 8), runtime/pro-contract/CONTRACT.md s3-s4.

   **9.1 Tiers come from the flag file, never from code.** `pywidget/runtime/pro-flags.json` (T-0338), read through the contract's `resolve()`: a premade is locked when `premades.on && tier != "free" && !entitled` (contract s4 rule 5: an unlisted premade counts as Pro). Today's file (#324 A, 2026-11-18, T-4692): Free (11) countdown, sun, steps, distance, altitude, shortcuts, storage, progress, quote, clocks, github; Pro (1) habits. No count is drawn anywhere; the sections list whatever the file says.


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: 5. Screen notes, scrolls sideways" style="--tw:640px" markdown="1">

   | Flag file says | Gallery shows |
   |---|---|
   | `premades.on`, not entitled (today) | Two sections, Free then Pro. Free tiles: `chip.free`, `cap.free`, `src`. Pro tiles: lock chip, `pro:e.caption`, no source path. Pro header carries `pro:e.unlock`, the screen's one primary action (s5.7 entry 3). |
   | `premades.on`, entitled | Same two sections; the header button goes; Pro chip without the lock; every widget's Preview gets Get (T-12993). |
   | `premades.on` false (all free) | One section, `sec.all`, no chips. |
   | `premades` map empty (widgets cut, C1/C2/C3) | No Gallery tab or sidebar row. Tour pages 3 and 4 are off too (their owner's call, not this item). |
   | Closed state (file broken; the build check stops this shipping) | One section `sec.all`, every tile preview-only, no chips, no buttons, `st.closed` under the title. Never a buy path that cannot complete (contract s4 rule 4). |

</div>


   **9.2 Layout per device class.**
   - **iPhone** (frames 1-4, 9): large title, the mode switch (segmented, full width), then the sections, one tile per row, 16 margins, 20 between tiles. One column on purpose: Medium (338 pt) only fits at 100% in a full-width well; a two-column grid would draw it at 47%, about 5 pt text, which does not read. Tab bar item "Gallery" (s5 tabs as drawn).
   - **iPad** (frame 1 of the iPad sheet): a "Gallery" row at the top of the sidebar's Library (new; s5.8's list gains it), content column 870 wide with 20 margins, two columns of 395 pt tiles, 20 apart, title and a 360-wide mode switch on one line. Portrait, sidebar collapsed: still two columns (820 − 40 margins − 20 gap leaves two 380 tiles; Medium at 100%).
   - **Tile** (both): preview well (height 194, radius 16, the tile's width) / family line (family name, caption 1 secondary, and the pager dots) / name (headline) + tier chip / caption + `src` (free) / one state line and one button when a state needs them (9.4). The whole tile opens the detail sheet. The well shows the widget at its real point size when it fits (Small, Medium, every Lock Screen family); Large and Extra large draw at 50% with `fam.half` in the family line and 100% in the detail sheet. **Change to state-spec s6:** it said Extra large tiles at 100% on iPad; 715 pt does not fit a 395 tile, so the tile draws it at 50% and the iPad detail sheet presents `.presentationSizing(.page)` (wider than the 540 form sheet) when the selected family is Extra large **[recall: API name; Idris checks]**. No premade claims Extra large today (widgets/README "Systems claimed"), so nothing draws it yet.
   - **Well ground:** what the widget meets on the device (state-spec s4 surfaces): Full colour on `bg.sunken`; Accented on the tinted Home Screen ground; Small in Vibrant on black (StandBy); Lock Screen families always vibrant on a Lock Screen ground whatever the switch says (state-spec s6).
   - **Family pager:** swipe the well sideways, or the dots; order = the premade's `families` list; in Vibrant only Small and the Lock Screen families are pages (medium and larger never meet vibrant). The pager is per tile and remembered for the session; the mode switch is one for the screen and redraws every well. Changing mode or family never starts a run: one preview run returns every family (the tree has a view per family) and the mode is a render environment (`widgetRenderingMode`, editor-preview-note s2 item 2).

   **9.3 The preview run (ADR-007 s5.2; T-0173 items 7-8).** Each tile's preview is a real run of the premade in the app on the user's data, through the `preview` context only: its tree goes to the screen, never to `tree.json`, `status.json`, the Activity log or a WidgetKit reload, and a preview never coalesces with a Home Screen refresh (the queue-key fix lands first). A free user previews Pro premades; no Pro tree is written. Runs start for visible tiles first, one at a time on the run queue, budget 2 s each [est, replaced by the measured number]; results are kept for the session and rerun when the app returns to the foreground if older than the premade's `stale_after`. The gallery never raises a permission prompt by itself (9.4).

   **9.4 Tile states** (frame 5, "Tile states"; one at a time, first match wins):


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: 5. Screen notes, scrolls sideways" data-n="1" style="--tw:1320px" markdown="1">

   | # | State | When | Well | Line / button |
   |---|---|---|---|---|
   | 1 | Loading | run in flight for over 300 ms (no flash under that) | the family's outline (bg.surface, hairline) with a spinner and `st.loading`; Reduce Motion: static ring | none |
   | 2 | Failed | the run raised, timed out or went over budget | outline card, x-circle, `st.failed`, `st.retry` | none. **Never a traceback or a line number in the gallery**: a Pro tile has no source path, and a free premade's error belongs to its editor after `src`. |
   | 3 | Permission needed | a free premade that needs a grant not yet asked (steps: Motion & Fitness; distance and altitude: Location) | the bundled preview tree with the `st.sample` chip | `st.perm.motion` or `st.perm.loc`, button `st.allow.*`; only that tap raises the system prompt (purpose string per L6). No Pro premade needs a permission (state-spec chair ruling 2026-10-26 12:05 AM), so this state never appears on a Pro tile. |
   | 4 | Declined | the grant was refused or is off | outline card, the glyph, `st.off.loc` or `st.off.motion`, `st.settings` (opens the app's Settings page) | none; shown as a state, never re-asked or nagged (T-0063). The typed place (T-0063) adds a second button "Type a place" on distance if it lands by Day 12. |
   | 5 | Offline | a network premade (github) with no network and no result this session | bundled preview tree + `st.sample` | `st.offline` |
   | 6 | No data yet | the run returns the premade's empty case (no habits, no events, no shortcuts chosen, no repository) | bundled preview tree + `st.sample` | `st.empty` |
   | 7 | Live | a good run | the run's tree | `cap.free` or `pro:e.caption` |
   | 8 | Can't count steps (T-11824; matched with rows 3 and 4, before the run is looked at) | steps, on a device where iOS says step counting isn't available, or whose pedometer answers the ask that way | bundled preview tree + `st.sample` | `st.nosteps`, no button |
   | 9 | iOS didn't ask (T-11824; matched with rows 3 and 4) | steps, after a tap on Allow that ended in an error which is neither "no step counter" nor "not authorized" (that one is row 4), with no answer recorded | bundled preview tree + `st.sample` | `st.noask`, button `st.retry`, which asks iOS again. Never row 4's words: nobody refused. |

</div>


   **Rerun over a live tile (T-1135).** A rerun on return to the foreground (9.3) never leaves state 7 while an earlier good tree is kept: the well keeps the last good tree, no spinner, no `st.loading`, no caption change, and the new tree replaces it when the run lands. Row 1 (spinner) shows only when the tile has no good result this session. A rerun that fails or goes offline keeps the last good tree and says nothing; the tile is Failed or Offline only with no result kept. This is the caller's duty in `GalleryTileRule.tile(...)` (hook below): while a rerun is in flight or after it fails, pass the kept result as `.good`, never `.inFlight`, `.failed` or `.offline`. The rule needs no change: it takes `run` as given, and 9.3 already says a result kept from earlier in the session is passed as `.good`.

   "Sample data" is the honesty rule here: whenever the well shows anything other than the user's own run, the chip says so. The caption "Live preview" appears only in state 7.

   **9.4 hook (T-1103, Pernille; for T-0191 and T-0901).** The gallery asks one pure function per tile and draws its answer; it decides no state itself: `GalleryTileRule.tile(locked: gates.isPremadeLocked(id), run:, grant:)` in `pywidget/ios/App/GalleryTileRule.swift` (in Core, `swift test`). `run` is `.notRun`, `.inFlight(milliseconds:)` (from when the tile asked, queue wait included), `.failed`, `.offline`, `.empty` or `.good`; `grant` is `.notNeeded`, `.notAsked`, `.granted` or `.declined`. It returns `state` (the seven rows above, numbered), `showsSpinner` and `actions` (`mayPreview`, `mayAdd`, `mayOpenSource`; the last two follow the lock alone, so a locked tile previews and has no add or `src`). Two things the caller owes: hold the run of a premade whose grant is not asked or is declined (pass `.notRun`), or its failure would hide the Allow or Settings button behind row 2; and pass a result kept from earlier in the session as `.good`, so `.offline` means none. With nothing matched (no run, or 300 ms or less in flight) the answer is Loading with `showsSpinner` false: the outline only. The file's header lists the six decisions.

   **9.5 Detail sheet** (frames 6-7; iPad: centred 540 form sheet, sheet frame 2). Phone: sheet, large detent. Header: name (title 3), tier chip, Done. Well 358 × 390 on phone, 508 × 390 on iPad: every claimed family at 100%. Family chips under it (wrap; selected = `text.primary` fill). "What it shows" and "Uses" (one line each, `about.*`), then the caption. Foot, pinned (T-12993, [`../many-looks.md`](many-looks.html) section 3): free or entitled: Get alone, and once the widget is in Projects its place says Added to your project {name}, with Open, Put It on the Home Screen and Get another copy; locked: `pro:e.unlock` with the lock glyph, which lands on the Pro screen as s5.7.2 entry 1 draws it (T-0333; not redrawn here). The state of 9.4 carries into the sheet unchanged.

   **9.6 Add-to-home hand-off** (frame 8). Put It on the Home Screen (T-12993; `pro:e.add`, "Add widget", before it) opens a medium-detent sheet over the detail sheet: its title (`home`, or `add.t.lock` for the Lock Screen) and three steps that name the premade, Home Screen or Lock Screen set by the selected family, and `add.foot`. iOS gives an app no way to place a widget; step 3 is T-0051's configuration (the widget's entity query lists the premade). This sheet takes the place of "tour page 4" in s5.7.2 entry 1's after-purchase cell: tour page 4's steps stop at "Search for pywidget" and never name the premade. The six step strings (`add.home1` to `add.lock3`) are no longer [recall]: Maren checked them against iOS's own add flow on the iPhone 17e Simulator on 2026-12-03 (T-5708) and corrected `add.home1`, `add.home2` and `add.lock2` inside the voice; the shots are in `ops/evidence/T-5708/`. They stay held for the Investors' approve (the request is drafted, not posted: `ops/requests/t5708-add-steps-card.md`), and `GalleryFaceTests` pins all six against the catalog values. The layout is unchanged.

   **9.7 VoiceOver.** Order: title (header); mode switch (one segmented control, value = mode); per section: the header (trait header), then `pro:e.unlock` if shown, then the tiles in grid order (iPad: row by row, left to right). Each tile is **one element**:
   - label: free "{name}, {family} widget, Free. Live preview." Pro: "{name}, {family} widget, Pro. Live preview. Source opens with Pro." (state-spec s6). In states 3, 5, 6 "Live preview." becomes "Sample data."; in 1 "Running preview."; in 2 "Preview didn’t run."; in 4 the state line.
   - value: the premade's own VoiceOver string from the tree (premade.py `a11y`, e.g. "Lisbon trip, 53 days, Friday December 18"), so the preview is read, not skipped.
   - trait `.adjustable`: swipe up or down pages the family (the dots are hidden).
   - custom actions: `src` (free or entitled), `pro:e.unlock` (locked), `st.retry`, `st.allow.*` or `st.settings` when the state has them. Double-tap opens the detail sheet.
   - Detail sheet: name + chip (one element, header), Done, the well (one element, same label and value, adjustable for family), the family chips (one segmented control), What it shows, Uses, the caption, the buttons.

   **9.8 Dynamic Type** (frame 9, AX3). Widgets in the wells do not scale with the app's text size (the system sizes widgets; the well draws the family at its point size). Everything around them scales. At AX1 and up: name and chip stack (`.hz` rule, s2), the family line becomes a menu button `fam.menu`, the mode switch becomes a menu button `mode.menu`, the section header's `pro:e.unlock` wraps under the header, and the detail sheet's body scrolls with the buttons pinned. The well keeps 194 pt.

   **9.9 Contrast, measured** (`qa-gallery.json`, every text node against its composited background, 4.5:1, 3:1 large): A-gallery-phone 498 nodes, lowest 5.95:1; A-gallery-ipad 166, 5.95; B-gallery-phone 307 checked, lowest 6.37, and 191 skipped on B's widget card gradient and glass sheets. Those pairs by hand from tokens: `widget.onCard.primary` 6.86 and `.secondary` 4.77 on the card's lighter stop (s1); render.py's pixel check gives full colour dark 5.18 worst (widgets/README). Widget text in Accented, Vibrant, StandBy and Lock Screen wells is the system's paint and is not counted here; render.py's per-mode table in widgets/README is the number for it, and the weak case there (white over a light wallpaper) is not a gallery ground: Lock Screen wells use the dark ground. Tier chips: `key.text` on `key.bgAlt` and `text.secondary` on `bg.sunken`, both inside the counted nodes.

   **9.10 QA and size.** 20 frames, 0 clipped, 0 truncated, 0 text over text, 0 under 11 pt, 0 contrast fails. All 12 premades are rendered across the A phone and A iPad sheets (`qa-gallery.json` `_coverage`, missing: none). PNG bytes (redrawn 2026-11-17, T-4746): A phone 293,075 (@1.17x), A iPad 224,751 (@2x), B phone 291,590 (@1.01x), each under 300 KB (draw_ide.py's `MAX_BYTES`, palette PNG). Large at 50% in a tile is a thumbnail (about 6 pt text); the QA reads computed sizes, so it does not flag it, and the detail sheet is where Large reads.

   **9.11 Strings** (`draw_gallery.py --strings`; `pro:` ids are s5.7's, read from `PRO_STR` so the two screens cannot drift). Every one is DRAFT C51: no copy guide is approved. *2026-11-17 (T-4671):* the voice is approved (s2.2) and these words are cleared by the copy card, except the six add steps (held; `add.home2` and `add.lock2` wrote "pywidget" and read "PyWidget" since T-4746, 2026-11-17); the `pro:` ids are approved item 4's. The DRAFT column below is the script's and is out of date.


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: 5. Screen notes, scrolls sideways" style="--tw:853px" markdown="1">

   | ID | String | Where | C51 |
   |---|---|---|---|
   | `title` | Gallery | large title; tab and sidebar row | DRAFT |
   | `mode.full` | Full colour | mode switch | DRAFT |
   | `mode.acc` | Accented | mode switch | DRAFT |
   | `mode.vib` | Vibrant | mode switch | DRAFT |
   | `mode.menu` | Mode: {mode} | mode switch at AX sizes (menu button) | DRAFT |
   | `sec.free` | Free | section header | DRAFT |
   | `sec.pro` | Pro | section header | DRAFT |
   | `sec.all` | Premades | single section header when the flag file gates no premade | DRAFT |
   | `chip.free` | Free | tile chip | DRAFT |
   | `chip.pro` | Pro | tile chip (lock glyph while locked) | DRAFT |
   | `cap.free` | Live preview on your data. | free tile caption | DRAFT |
   | `src` | Open source | free tile button; Pro tile once Pro is active | DRAFT |
   | `fam.half` | {family} · half size | family line when Large or Extra large is drawn at 50% in a tile | DRAFT |
   | `fam.menu` | Family: {family} | family pager at AX sizes (menu button) | DRAFT |
   | `fam.lock` | {family} · Lock Screen | family line for accessory families | DRAFT |
   | `fam.standby` | Small · StandBy | family line for small in Vibrant | DRAFT |
   | `st.loading` | Running preview… | tile, run in flight (shown after 300 ms) | DRAFT |
   | `st.failed` | The preview didn’t run. | tile, run failed or over budget | DRAFT |
   | `st.retry` | Try again | tile button, failed | DRAFT |
   | `st.sample` | Sample data | chip on the well when the tree is the bundled preview | DRAFT |
   | `st.perm.motion` | Steps needs Motion & Fitness to show yours. | tile line, permission not asked yet | DRAFT |
   | `st.perm.loc` | {name} needs your location to show yours. | tile line, permission not asked yet | DRAFT |
   | `st.allow.motion` | Allow Motion & Fitness | tile button; the tap raises the system prompt | DRAFT |
   | `st.allow.loc` | Allow Location | tile button; the tap raises the system prompt | DRAFT |
   | `st.off.loc` | Location is off for Amper. | tile line, permission declined (T-0063) | DRAFT |
   | `st.off.motion` | Motion & Fitness is off for Amper. | tile line, permission declined | DRAFT |
   | `st.settings` | Open Settings | tile button, declined | DRAFT |
   | `st.offline` | You’re offline. This shows sample data. | tile line, network premade with no network | DRAFT |
   | `st.empty` | No data yet, so this shows sample data. | tile line, nothing to show yet | DRAFT |
   | `st.nosteps` | This device can’t count steps, so this shows sample data. | tile line, no step counter on this device | DRAFT |
   | `st.noask` | iOS didn’t ask about Motion & Fitness, so this shows sample data. | tile line, the ask ended in an error with no answer | DRAFT |
   | `st.closed` | Premades can’t be added right now. | header line, closed state (contract s4) | DRAFT |
   | `d.done` | Done | detail sheet close | DRAFT |
   | `d.what` | What it shows | detail sheet label | DRAFT |
   | `d.uses` | Uses | detail sheet label | DRAFT |
   | `home` | Put It on the Home Screen | the Preview's button, once the widget is in Projects; opens the add sheet (T-12993), and is its title (T-14036) | DRAFT |
   | `add.t.lock` | Put It on the Lock Screen | add sheet title, Lock Screen families (T-14036) | DRAFT |
   | `add.home1` | Touch and hold the Home Screen, tap Edit at the top left, then Add Widget. | add sheet step 1, Home Screen families [checked on the Simulator, T-5708] | DRAFT |
   | `add.home2` | Search for Amper, swipe to Python widget, then tap Add Widget. | add sheet step 2 | DRAFT |
   | `add.home3` | Touch and hold it, tap Edit Widget, then choose {name}. | add sheet step 3 (T-0051 entity query) | DRAFT |
   | `add.lock1` | Touch and hold the Lock Screen, then tap Customize. | add sheet step 1, Lock Screen families [checked on the Simulator, T-5708] | DRAFT |
   | `add.lock2` | Tap Add Widgets, choose Amper, swipe to Python widget, then tap a size. | add sheet step 2, Lock Screen [checked on the Simulator, T-5708] | DRAFT |
   | `add.lock3` | Tap the widget, then choose {name}. | add sheet step 3, Lock Screen | DRAFT |
   | `add.foot` | iOS adds widgets from the Home Screen and Lock Screen; Amper can’t place one. | add sheet footer | DRAFT |
   | `pro:e.unlock` | Unlock with Pro | owned by s5.7 (T-0333); used here | DRAFT |
   | `pro:e.caption` | Live preview on your data. | owned by s5.7 (T-0333); used here | DRAFT |
   | `pro:e.live` | Live with Pro | owned by s5.7 (T-0333); used here | DRAFT |
   | `pro:e.live.on` | Live | owned by s5.7 (T-0333); used here | DRAFT |
   | `about.countdown` | Days to a date you choose. / The clock and the dates you save. | detail sheet, What it shows / Uses | DRAFT |
   | `about.sun` | Sunrise and sunset for a place you save. / A saved place, or your location if you turn that on; worked out on this iPhone. | detail sheet, What it shows / Uses | DRAFT |
   | `about.steps` | Today’s steps and floors. / Your steps, floors and distance from Motion & Fitness, asked once. | detail sheet, What it shows / Uses | DRAFT |
   | `about.distance` | How far you are from a saved place. / Your location while Amper is open, asked once, and the places you save. | detail sheet, What it shows / Uses | DRAFT |
   | `about.altitude` | Your altitude, with its accuracy. / Your location while Amper is open, asked once. | detail sheet, What it shows / Uses | DRAFT |
   | `about.habits` | A week of the habits you log. / What you log in Amper. | detail sheet, What it shows / Uses | DRAFT |
   | `about.shortcuts` | Your shortcuts, one tap away. / The shortcut names you pick. | detail sheet, What it shows / Uses | DRAFT |
   | `about.storage` | Free space on this iPhone. / The storage figure iOS gives Amper. | detail sheet, What it shows / Uses | DRAFT |
   | `about.progress` | How much of the day has gone. / The clock. | detail sheet, What it shows / Uses | DRAFT |
   | `about.quote` | A public-domain quote each day. / A list inside Amper. | detail sheet, What it shows / Uses | DRAFT |
   | `about.clocks` | The time in the places you pick. / The clock and time zones. | detail sheet, What it shows / Uses | DRAFT |
   | `about.github` | Stars, issues and checks for a repository. / The repository you name, asked of GitHub, with your token if you add one. Until you name one, python/cpython. | detail sheet, What it shows / Uses | DRAFT |

</div>


10. **Settings.** **Strings DRAFT C51.** Maren, 2026-10-26 10:45 PM ET (T-0335), for Idris's T-0031 (Pro row and Restore), T-0042 (Acknowledgements), T-0272 (theme picker), the tour (s5.6) and the Privacy Policy row (app-review-matrix row 41, gate G11). Sheets: `A-settings-phone.png` (A Paper, light, 10 frames), `B-settings-phone.png` (B Studio, dark, the same 10), `A-settings-ipad.png` (3 frames), drawn by `draw_settings.py`, which imports draw_ide.py's frames and QA and changes nothing there. Layout, spacing and colour stay inside the approved tokens (creative/approved.md item 2); only the words wait on C51. The rows are read from files, not typed: Pro and Editor groups from `pywidget/runtime/pro-flags.json` and `pro-variants/` (CONTRACT.md s3-s4), the Acknowledgements list from `log/assets.md` and `log/software.md`, the notice text from the vendored installer's own LICENSE, the version from `ios/project.yml`.

   **QA** (`qa-settings.json`): 23 frames, 0 clipped, 0 truncated, 0 text over text, 0 under 11 pt, 0 contrast fails; lowest 6.39:1 (A, 183 nodes per phone sheet, 57 on iPad) and 6.37:1 (B); none skipped. Bytes: 291,654 / 295,429 / 279,815, 8-bit palette PNGs (`tools/png_small.py`), each decoded back in Chromium at its stated size. C6 check over the 28 strings: no urgency or count word (`draw_settings.py --strings`).

   **10.1 Rows in v1.** Order top to bottom. A row exists only if its feature ships in that build (2.5.19).


<div class="tbl" role="region" tabindex="0" aria-label="Table 16: 5. Screen notes, scrolls sideways" style="--tw:2140px" markdown="1">

   | Group | Row (string id) | Shown when | Tap | Build line |
   |---|---|---|---|---|
   | (no header) | `e.settings` pywidget Pro; detail `e.settings.off`, `e.settings.on` or `set.pro.pending` | flag file `product` is not null | pushes the Pro screen in the Settings stack (s5.7.2 entry 2) | T-0031 |
   | | `link.restore` Restore purchase (accent title, no chevron) | as above | `AppStore.sync()` in place: the row dims, shows a spinner and `btn.restoring`; the result is the group's footer (`ln.restored`, `ln.none`, `set.restore.failed`). Cancelling Apple's sign-in sheet shows nothing | T-0031; review-notes-draft "Settings > [Pro] ... Restore" |
   | Developer mode (`grp.testers`) | `set.tester.pro` Unlock Pro, a switch with the `sparkles` glyph (only while `ProStore.showsTesterSwitch`: the flag file has a product and AppTransaction does not say `.production`); `set.dev.source` This copy, detail `set.dev.src.sandbox` TestFlight, `.xcode` Xcode, `.production` App Store or `.unknown` Not confirmed; `set.dev.refresh` Refresh widgets now; `set.dev.logs` Widget run logs; `set.dev.reset` Reset to first launch; footer `set.tester.foot` For testing only. Nothing is charged, and your purchase, if any, is unchanged. Turn Unlock Pro off to see what you’ve bought. | only in a binary compiled with `PYWIDGET_TESTER_PRO` (Debug, and `tools/upload.sh --internal --upload`'s internal TestFlight archive); `DeveloperModeSection` sits inside that condition, so every other build has none of the group's code. Drawn after the Pro group, before Editor. **Never** in an App Store copy, an App Review build or an external TestFlight group. Inside a flagged build AppTransaction is a second lock on the switch alone (T-4688, TesterPro rule 1): `.production` hides Unlock Pro; `.sandbox`, `.xcode` and `.unknown` (unread, unverified or late) keep it | Unlock Pro flips in place; on, the Pro gates open on this device (`purchased || tester`); no StoreKit call, so the Pro row's detail and Restore stay as StoreKit says; the widgets reload when the gates change. Refresh widgets now runs every placed widget's script and then shows `set.dev.refreshed` in the footer. Widget run logs pushes the list of widgets with a run log. Reset to first launch asks first (`set.dev.reset.title`, `set.dev.reset.msg`, `set.dev.reset.go`) | T-4093, T-4688 (`Shared/TesterPro.swift`, `App/Settings/DeveloperMode.swift`; shots `ops/site-checks/t4688/`). `draw_settings.py` holds the group's strings for the C6 check but draws it in no frame: the sheets show the App Store copy |
   | Editor | `e.theme` Editor theme; detail the theme the editor draws (`set.theme.default`, Ember, Fern or Graphite) | always: every user, bought or not, whatever the flag file says (#410 C, an Investor 2026-11-30 7:42 PM ET; T-2988) | pushes the picker (10.3) | T-0272, T-2988 |
   | Help | `set.tour` Show the tour again | always | presents the s5.6 tour from page 1 (iPhone full-screen cover; iPad 560 × 700 page sheet). Skip or the last page returns to Settings. Changes no project and does not reset "shown once" | s5.6 |
   | | `set.support` Support (trailing arrow up-right) | not in v1: PyWidget has no support URL yet (T-0485), so the row is not built; it is drawn once a published URL is added | opens `[support URL]` in `SFSafariViewController` | matrix s2c (Support URL) |
   | About | `link.privacy` Privacy Policy (arrow) | while the privacy URL is set (`LegalLinks`; no row until then) | opens `[privacy URL]`, the same URL as App Store Connect's field | matrix row 41, G11 |
   | | `link.terms` Terms of Use (arrow) | while the terms URL is set (`LegalLinks`; no row until then) | opens `[terms URL]`, the same URL as the Pro screen's link | s5.7 links |
   | | `set.ack` Acknowledgements | always | pushes the list (10.4) | T-0042, T-0345 |
   | page foot | `set.appear`, then `set.version` | always | none; long-press on the version: context menu `set.copy` Copy | |

</div>


   **Not on the screen, and why.**
   - **No Appearance switch.** It is not possible in v1, not a choice I made: creative/approved.md item 2 reads the #60 answer as "the app follows the system Light/Dark setting (no in-app theme switch)" and lists an in-app switch as not approved; ADR-004 ruling 3 picks the editor theme by trait collection. The foot line `set.appear` says where the setting lives instead.
   - **No editor preferences.** None exists in v1. Code size follows Dynamic Type (`UIFontMetrics`, ADR-004 ruling 3), the indent is the file's own unit (s3.1 item 1), soft wrap is automatic at AX sizes (s2). With `themes` off, the Editor group does not appear at all. The "Font size: Body" row in s5.7's entry-points frame (`A/B-proentry-phone.png`, frame "2 · Settings row") is wrong and this item replaces it; that frame gets redrawn the next time draw_ide.py runs (owed, Maren).
   - Nothing from 1.1: no package manager row, no sync, no network switch, no debugger.
   - **No tester build in the store's screenshots.** A shot taken from a TestFlight or Xcode copy can carry the Developer mode group, and with the switch on it shows Pro open with no purchase. Neither is what a buyer gets, so such a shot never becomes an App Store screenshot or store-page image, even cropped. Store screenshots come from code-drawn sheets or a Release build without `PYWIDGET_TESTER_PRO`.

   **10.2 States.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 17: 5. Screen notes, scrolls sideways" style="--tw:640px" markdown="1">

   | State | What shows |
   |---|---|
   | Entitlement not read yet (first frame after launch) | Pro row with an empty detail, still tappable; no spinner (`Transaction.currentEntitlements` is local) |
   | Not purchased / active / pending (Ask to Buy) | detail `e.settings.off` / `e.settings.on` / `set.pro.pending`; the Restore row stays in every state, as s5.7 keeps it on the purchased screen |
   | Restoring | frame 3: row disabled (trait `.notEnabled`), spinner, `btn.restoring` |
   | Restore result | frame 4: footer under the Pro group, and posted as a VoiceOver announcement; it lasts while Settings is on screen, across a push to the Pro screen. A purchase made there clears the "found nothing" and "failed" lines (T-4635); a person who already owned Pro keeps them (T-5296); "restored" stays |
   | Refund or revocation (`Transaction.updates`) | detail back to `e.settings.off`; a chosen Pro theme falls back to Quill and Lumen at once |
   | Offline | rows unchanged; Restore ends in `set.restore.failed`; the Pro screen shows its own offline state (s5.7.4 row 6); a web row opens Safari's own error page |
   | C3, no product (`product: null`) | frame 5: no Pro group, no Restore, no Editor group |
   | `themes` off, or a stored theme id not in `themes.items` | no Editor group; the editor uses Quill and Lumen |
   | A URL not yet set | its row is not drawn (Support, Privacy Policy, Terms of Use), so no row opens a placeholder; the Release archive fails until the privacy URL is an `https` URL with a host (`scripts/check_legal_links.py`, G11), so no store build ships without the Privacy Policy row. One archive is let through: `tools/upload.sh --internal` sets `PW_INTERNAL_TESTFLIGHT=YES`, and the check then warns and passes (T-2270), so an internal TestFlight build can lack the Privacy Policy row. Such a build goes to internal testers only and is never added to an external group or sent to App Review (T-4791) |
   | Acknowledgements file missing or empty | does not ship: T-0042's UI test fails. No empty state is drawn, because an empty screen would breach the licences |

</div>


   **10.2 hook (T-1103, Pernille; for T-0657).** The Pro group asks `SettingsProRowRule.row(Facts(sellsPro: gates.sellsPro, entitlementRead:, entitled: store.isEntitled, purchasePending:, restore:))` in `pywidget/ios/App/SettingsProRowRule.swift` (in Core, `swift test`) and draws `showsProRow`, `showsRestore`, `detail` (string id `e.settings.off`, `e.settings.on`, `set.pro.pending`, or nil for an empty detail), `restoring` (disabled, spinner, `btn.restoring`) and `footer` (`ln.restored`, `ln.none`, `set.restore.failed`, or nil). The screen keeps three facts ProStore does not: `entitlementRead` (false until its first entitlement read returns), `purchasePending` (the Pro screen's last `PurchaseOutcome` was `.pending`; it lasts while the app runs, because Settings is the root of its own tab and is never popped; after a relaunch the row reads `e.settings.off` until the approval arrives as a grant), and `restore` (`.idle`, `.running`, `.finished(result)` with `RestoreOutcome` mapped case for case; the view's own state, so pushing the Pro screen and coming back, or leaving the Settings tab and coming back, keeps it, and a relaunch starts at `.idle`; T-5323, `SettingsUITests.testRestoreFooterSurvivesOpeningTheProScreen`). Entitled outranks pending; not read yet outranks both; a cancelled restore shows nothing; `unavailable` shows `set.restore.failed`. The Editor group, the URLs and Acknowledgements are not in it.

   **10.3 Editor theme picker** (frame 6; iPad frame 2). #410 option C (an Investor 2026-11-30 7:42 PM ET, T-2987, T-2988): every editor theme the app has today is free, so the picker lists, for every user, the default pair first (`set.theme.default`, swatch in `Quill`/`Lumen` for the frame's appearance), then Ember, Fern and Graphite, each with the check when chosen and no chip. Pro gets only themes added later: such a theme follows in `entitlements.themes.items` file order, and only then does a row carry the Pro chip (`set.theme.pro`) and push the Pro screen (s5.7.2 last row) until Pro is active; back from a purchase returns to the picker and the next tap applies. The themes row of the Pro flag file stays off for 1.0 and the Pro screen names no theme. Rows 60 tall; swatch 120 wide in the theme's own colours (themes-pro/themes.json), hidden at AX sizes. The choice is a theme id in the app's `UserDefaults` (not the App Group; the widget extension draws no editor) and applies at once to open editors through the adapter (ADR-004 ruling 3). Footer `e.theme.foot` while a row is locked, otherwise `set.theme.foot.on`. The frames drawn before #410 (frame 1 without the Editor group, frame 6 with Ember, Fern and Graphite locked) show the older split.

   **10.4 Acknowledgements** (frames 7, 8, 10). Intro `set.ack.intro`, then the groups and rows of T-0345's resource file (group, name, version, licence name, full text) in its order; Swift hard-codes none of them. Row: name and version (body), licence name under it (footnote, secondary), chevron. Notice page: name (title3), licence name, then the full text in body type, `textSelection(.enabled)`, reflowed at every size; never monospaced, never truncated. Drawn from the logs today: Python (CPython 3.15.1 PSF-2.0; OpenSSL 3.5.9 Apache-2.0; xz 5.6.4 0BSD; zstd 1.5.7 BSD-3-Clause), Editor (Runestone, TreeSitterLanguages, Tree-sitter, tree-sitter-python, all MIT), Package installer (installer 0.7.0, MIT). **Found while drawing, for T-0345 (Odalys) and Idris:** (a) CPython and its static libraries are logged only in `log/software.md`, not `log/assets.md`, so a T-0345 script that reads assets.md rows would leave out the largest notice; Commandment 5 puts code libraries in assets.md, so I recommend Idris adds the rows there. (b) SQLite, libffi, bzip2, mpdecimal and zlib have no licence text read yet (software.md), and Tree-sitter's `lib/src/unicode/LICENSE` is unread (assets.md); each needs a row and its text before the release candidate. (c) Any package that ships under ADR-003 adds its row then.

   **10.5 Layout.**
   - **iPhone** (fourth tab): `NavigationStack` with an `.insetGrouped` `List`; large title in the display face; margins 16; rows at least 44 tall, padding 9/16; leading tile 30, radius 8, `accent.soft`, glyph 18 `accent`; trailing chevron 16 `text.tertiary` on rows that push, arrow up-right 16 on rows that open a web page, nothing on Restore (title `accent`). Group headers eyebrow, footers footnote `text.secondary`, cards `bg.surface` radius 14 with the hairline. The page foot lines are footnote `text.secondary`, centred. Bottom `contentInset` clears the floating tab bar (s1). *Built, read in T-2282 (Maren, 2026-11-05):* the iOS 26 system `List` sets the row height (60 pt measured), the card radius, title-case group headers and the grey disclosure chevron; those stay, because Tenet 3 says settings follow Apple's conventions. The rest of this item still holds: `bg.surface` cards and `line.hairline` separators in both appearances, the display-face title, a tile on every row with Restore included, group headers in `text.secondary` (the system grey is 3.33:1 on the light canvas), and the web arrow in `text.tertiary`. The Pro row glyph is `sparkles`. Read: [`pywidget/docs/reviews/t2282-maren.md`](t2282-maren.html).
   - **iPad**: a "Settings" row with a gear and `⌘,` at the foot of the sidebar (s5.8) opens a 560 × 700 form sheet, the same size as the Pro sheet (s5.7.3), so the Pro screen, the picker, Acknowledgements and a notice push inside it without changing size. Inline title, Done on the right, margins 20. Esc closes (system).

   **10.6 Accessibility.**
   - Dynamic Type: every role scales. From AX1 the detail moves under the title (`ViewThatFits`), the tiles and picker swatches hide, the chevron stays at the right (frame 9; iPad portrait AX3). Notice text reflows (frame 10). Nothing truncates (qa).
   - VoiceOver: each row is one element, trait button; label the title, value the detail ("pywidget Pro, Not purchased"). Web rows add hint `set.hint.web`; the tour row `set.hint.tour`. Restore while running: value `btn.restoring`, trait `.notEnabled`; its result is posted as an announcement. Group headers trait header (rotor). The version is one element, `set.ax.version`. Acknowledgements rows read "Runestone, MIT License"; on a notice page each paragraph is one element. Picker rows: label the name, value "Pro" while locked, trait selected on the chosen one; swatches hidden.
   - Contrast as measured above; Increase Contrast uses the 7:1 sets as everywhere else. Reduce Motion: standard push and sheet only; nothing on these screens moves on its own.

   **10.7 Strings.** Generated by `draw_settings.py --strings` from `SET_STR` and the s5.7 ids it reuses (one string per meaning across both screens). Working name "pywidget" as elsewhere; question item 8's answer is one find-and-replace.


<div class="tbl" role="region" tabindex="0" aria-label="Table 18: 5. Screen notes, scrolls sideways" style="--tw:874px" markdown="1">

   | ID | String | Where | C51 |
   |---|---|---|---|
   | `set.title` | Settings | large title; fourth tab (iPhone); sidebar foot row (iPad) | DRAFT |
   | `set.pro.pending` | Waiting for approval | Pro row detail while a purchase is pending (Ask to Buy) | DRAFT |
   | `set.restore.failed` | The App Store couldn’t restore the purchase. Try Restore purchase again. (same text as `pro:ln.restoreFailed`; T-0474) | Pro group footer after a failed restore | DRAFT |
   | `grp.editor` | Editor | group header; the group exists only while `themes` is on | DRAFT |
   | `set.theme.default` | Quill and Lumen | Editor theme detail and the picker's first row: the free pair | DRAFT |
   | `set.theme.foot.on` | Each theme follows the Light and Dark setting, with a high-contrast set. | picker footer once Pro is active | DRAFT |
   | `set.theme.pro` | Pro | the chip, with a lock glyph, on a Pro theme row of the picker until Pro is active | DRAFT |
   | `grp.help` | Help | group header | DRAFT |
   | `set.tour` | Show the tour again | Help row: presents the s5.6 tour from page 1 | DRAFT |
   | `set.support` | Support | Help row: opens [support URL] | DRAFT |
   | `grp.about` | About | group header | DRAFT |
   | `set.ack` | Acknowledgements | About row; Acknowledgements screen title | DRAFT |
   | `set.ack.intro` | Amper is built on open-source software. Thank you to the people who wrote it. | Acknowledgements, above the list | DRAFT |
   | `set.appear` | Light and dark follow your {device}’s setting in Display & Brightness. | page footer; {device} = UIDevice model name | DRAFT |
   | `set.version` | Version {version} ({build}) | page footer; CFBundleShortVersionString and CFBundleVersion | DRAFT |
   | `set.hint.web` | Opens a web page. | VoiceOver hint on Support, Privacy Policy, Terms of Use | DRAFT |
   | `set.hint.tour` | Shows the four tour pages again. Nothing in your projects changes. | VoiceOver hint on Show the tour again | DRAFT |
   | `set.ax.version` | Version {version}, build {build} | VoiceOver label of the version line | DRAFT |
   | `e.settings` | pywidget Pro | owned by s5.7; used here | DRAFT |
   | `e.settings.off` | Not purchased | owned by s5.7; used here | DRAFT |
   | `e.settings.on` | Active | owned by s5.7; used here | DRAFT |
   | `link.restore` | Restore purchase | owned by s5.7; used here | DRAFT |
   | `btn.restoring` | Restoring… | owned by s5.7; used here | DRAFT |
   | `ln.restored` | Restored from your Apple Account. | owned by s5.7; used here | DRAFT |
   | `ln.none` | No Pro purchase found for this Apple Account. | owned by s5.7; used here | DRAFT |
   | `e.theme` | Editor theme | owned by s5.7; used here | DRAFT |
   | `e.theme.foot` | Pro themes are previewed here. Tap one to see what Pro adds. | owned by s5.7; used here | DRAFT |
   | `link.privacy` | Privacy Policy | owned by s5.7; used here | DRAFT |
   | `link.terms` | Terms of Use | owned by s5.7; used here | DRAFT |

</div>


   **10.8 C51.** The layout is inside approved item 2; the copy is not, so the strings go to the Investors with these sheets (ops/questions.md, For the next report). *Open:* (a) review-notes-draft and store-page-draft say "Restore Purchases"; the app says `link.restore` "Restore purchase". The notes must quote the app, so they change when the string is approved. (b) There is no row that opens the app's page in iOS Settings, where location, motion and notifications are turned back on. The device-module `.fix` texts (C2-device-api) point there by words. A row would be cheap, but no build line asks for one, so Ines rules on it before I draw it.

11. **Projects as containers.** **Strings DRAFT C51** (except `st.main`, T-8095, and three more, T-12237: 11.13). Maren, 2026-10-31 (T-0843, an Investor on #41 c6536766504 and c6538547501; T-0887; the save rule of T-0866 is 11.7). Replaces s5.1's filter, type tiles, Pinned section and New menu, and s5.8's Library list. Layout and colour stay inside the approved tokens (creative/approved.md item 2); only the words wait on C51. Sheets: `A-parts-phone.png` (A Paper, light, 21 frames), `B-parts-phone.png` (B Studio, dark, the same 21), `A-parts-ipad.png`, `B-parts-ipad.png` (8 frames each), drawn by `draw_projects.py`, which imports draw_ide.py's frames and QA. **QA** (`qa-projects.json`, redrawn 2026-12-05 for T-6720): 58 frames, 0 clipped, 0 truncated, 0 text over text, 0 under 11 pt, 0 contrast fails; 2,236 text nodes checked, lowest 4.86:1, 34 skipped on B's glass. Bytes 293,453 / 289,047 / 295,232 / 286,715 (A phone, A iPad, B phone, B iPad), each under 300 KB; the phone sheets are written at 0.71x to stay under it. Word check over 72 strings: 0 hits for "app".

   **11.1 The model.** A project is a folder, as T-0355 built it (`Documents/Scripts/<project>/`). Its files are its parts. There is no new record on disk: the code is the record, so Files, zip export and a rename stay as they are. A small reader, `ProjectParts`, sorts the files each time a list loads, using T-0748's Python scan. First match wins:


<div class="tbl" role="region" tabindex="0" aria-label="Table 19: 5. Screen notes, scrolls sideways" style="--tw:724px" markdown="1">

   | Part | Rule | Opens |
   |---|---|---|
   | **Widget** | `declaredID` finds a `Widget(` id in the file (T-0748). Its claim is the `families=` list, read the same way; no list means `["systemSmall"]`, the API's default | the editor, with Run and the preview |
   | **Script** | `pywidget.json` names it as `entry` | the editor |
   | **Shared** | another project file imports it (`import x`, `from x import`), or its first line is `# shared` | the editor; Run stays there, so nothing is lost |
   | **Script** | everything else | the editor |

</div>


   The sort is for showing only. Sending a project never reads an import line (T-0844), so a wrong row cannot break a run. `.py` files directly in the project are parts; other files and folders stay out of the lists in 1.0 but travel with the project (11.7).

   **11.2 The tab bar is settled: Projects, Gallery, Console, Settings.** Settings stays fourth, so s5.10 reads true. The third tab was drawn "Docs" in the #60 mockups and in `tabbar()`, and s5 never named it. No docs screen exists, `ops/v1_scope.json` has no row and the store page cut it (row 13), so it cannot hold a tab. Console holds it: the REPL bar, the run strip and the last run's output, with no project needed. These are built (`ReplBar`, `ConsoleTextView`); they lose their home when the editor moves inside the Projects stack. It shows the same transcript as the console sheet, one per window. The change from the approved mockup is one tab, drawn in the same tokens; it goes to the Investors on #41 with frame 14, which renders the three options. Gallery keeps the second tab under that name until T-0870 is ruled; a rename to Explore changes one word. `draw_ide.py`'s `tabbar()` now says Console; the older sheets show Docs until they are next redrawn (owed, Maren). **There is no build line for the tab bar**: at HEAD Projects is pushed from a toolbar. 11.12 counts it.

   **11.3 The Projects tab** (frames 1-5, 18). Large title, search over projects and files, the filter, then one list. The filter draws at 13 pt, the system control's size: at 15 pt "Lock Screen" does not fit a quarter of 358 pt. From AX1 it is a menu button. Newest change first; Pinned waits (it needs a record, and 1.0 has none).


<div class="tbl" role="region" tabindex="0" aria-label="Table 20: 5. Screen notes, scrolls sideways" style="--tw:739px" markdown="1">

   | View | Shows | Row |
   |---|---|---|
   | All | every project | name, "Changed …", up to 4 part tiles (24 pt, radius 7) then "+n"; opens the project screen |
   | Scripts | every Script part | file name, project name, Shortcuts chip (11.6); opens the editor |
   | Widgets | every Widget part | file name, project name, a chip for each claim; opens the editor |
   | Lock Screen | Widget parts that claim a Lock Screen size | file name, project name, a chip per size claimed; opens the editor |

</div>


   Shared files are in All and the project screen, and search finds them. **One change to the #41 sketch:** it says a part appears in each view it claims. I read Widgets as every widget, because a list called Widgets that hides a Lock Screen widget reads as a bug. So a Lock Screen-only part is in Widgets and Lock Screen. Back from a part returns to the view it came from. Long-press adds Show in Project. Empty views use the words in 11.13, no illustration. The New button opens a menu: New Project, Import Project…, Open an Example (T-0811's iPhone entry, s5.13; the Scripts and Widgets views keep the same menu).

   **11.4 The project screen** (frames 6-8). Replaces `ProjectFilesView`. Back to Projects, ⋯ (Rename, Import Files…, Export as Zip, Delete, as built). Large title, "Changed …", then groups Scripts, Widgets, Shared, each only if it has rows; three equal buttons Add Script, Add Widget, Add Shared; then the Home Screen group. Rows are 64 tall: tile 38, file name in mono, one line. The line says what the part does: a Widget's claim, a Shared file's users. Swipe and long-press keep Rename, Share, Delete. A status line appears only when something is wrong (frame 8, 11.7). At AX sizes the tiles and chevrons hide and the buttons stack.

   **`st.main` on today's widget cards (T-8376, Maren, 2026-12-13; for T-0866).** Since the cards redraw, the project screen shows widgets as cards two to a row (`ProjectGroupsSections.card`, ProjectSetup.swift), then one Last runs row per widget (`ProjectLastRunsRow`), not the 64-tall rows above. This is where a widget's status line goes on that screen. Drawing: `st-main-card-phone.svg` (iPhone 17e, A Paper; frame 1 at Large, frame 2 at AX5), written by hand in SVG with no generator and no outside asset. Words: `st.main` as approved (T-8095), unchanged. No new words, colour or glyph.
   1. **Where.** The words go on the widget's **Last runs row**, under its runs, as a second button in the same list row. A `line.hairline` rule, inset 16 like the row's content, sits between the runs and the warning. They do not go on the card. On a 173 pt card column (390 − 32 − 12, halved), the line runs to 3 lines at Large, 9 at AX3 and 13 at AX5, and at AX5 it breaks inside words ("widge\|t", "impor\|t"). On the row's full width it takes 2 lines at Large, 4 at AX3 and 6 at AX5. I measured these with AppKit's system font, medium weight, at the text width left after the glyph (Apple's AX5 Footnote is 44/52, from the HIG typography page saved in research/inbound, the same page s2 cites). The row's runs show the refreshes that failed, so the cause sits beside them.
   2. **The card.** The card shows the glyph only, as a 24 pt badge: a `bgSurface` circle with a 1 pt `lineHairline` ring and a 14 pt glyph in `statusWarning`. It sits at the top trailing corner of the fixed 150 pt preview, inset 8, opposite the sample label at the top leading corner. The badge has a fixed size and does not scale with type. It sits inside the preview's fixed height, so it adds no height to the card, and **the grid stays two to a row at every size, AX5 included**. It is not its own tap target: the card still opens the widget (`openProduct`).
   3. **Glyph and look.** `exclamationmark.triangle.fill` in `statusWarning` (the pairing WidgetActivityView already uses for `tree_too_large`), at Footnote size on the row, so it scales: 13 pt at Large, 44 at AX5. It aligns to the first baseline and is hidden from VoiceOver. The words are Footnote, medium weight, `statusWarning`, with no line limit and no truncation, `step8` after the glyph. Contrast, worked out by script: A #8F5400 on `bgSurface` #FFFFFF is 6.11:1; B #FFC266 on #151926 is 10.98:1. B Studio uses the same layout with its own tokens.
   4. **VoiceOver (11.11).** *The warning line* is one element with the button trait. Its label is "[widget title], A widget can’t import main.py; move that code to another file": the name, then the status line, as 11.11's part row reads. Its value is "[path], line [n]", from `MainImport.path` and `.line`, in the console's approved form. It has no hint, because a hint would be new words. VoiceOver reaches it right after the same widget's runs element. *The card* appends the `st.main` words to its label after a space, the way `ax.sample` is appended, so a VoiceOver user meets the warning at the card too. The badge has no element of its own.
   5. **The tap is the line only, never the whole card.** `MainImport.path` can be a sibling that imports `main` (helper.py, `testASiblingThatImportsMainIsSaidOnce`), not the widget's own file. So the card keeps opening the widget, the runs keep opening Activity, and the warning line alone opens `.fileLine(<project folder>/<MainImport.path>, line: MainImport.line)` (WidgetTapRouting.swift:229, AppShell's `openAt`). Its hit area is the row's full width, from the rule to the row's bottom (`contentShape(Rectangle())`), and at least `minTapTarget` (44) tall.
   6. **For Idris.** `ProjectLastRunsRow` becomes a `VStack(spacing: 0)` holding the existing button unchanged and, only when the widget has a main import, the rule and then the warning `Button`. Both buttons use `.buttonStyle(.plain)`, so the list row sends each tap to its own button. Check by hand that a tap on the runs still opens Activity. The model holds each widget output's `MainImport?` from the reload (the handoff's Next). Where there is none, nothing is drawn and the row looks as it does today, and the next reload that finds no import clears it. Identifier `project.main.<output>` on the warning button. A UI test can read the card's label for the words, because the badge is hidden.
   7. **Later lines.** `st.notsent`, `st.fail` (with `xmark.circle.fill` in `statusDanger`) and `st.clash` will use this same slot and badge when they are built. *Decided (T-12237, Maren, 2026-12-25):* one line at a time, the first that is true of `st.notsent`, `st.clash`, `st.main`, `st.fail`. The words, each one's tap, when it goes and its VoiceOver are in `copy-card-pending.md`, "T-12237".

   **11.5 One Widget part, Where It Shows** (frames 9, 11, 12). A Lock Screen widget is a size of a widget, so one part claims Home Screen, Lock Screen or both. Two parts share code through a Shared file when the layouts differ. The claim chip under the nav bar (`Home Screen + Lock Screen`, or the one it claims) opens **Where It Shows**, also on the row's long-press: a switch per place and cards for Small, Medium, Large, Circular, Rectangular, Inline. A change edits the `families=` list in the file as one undoable edit; the sheet holds no state of its own. Turning a place on selects its first size (Small, Rectangular); the last size cannot be turned off. If `families=` is not a plain list of string literals, the switches do not show and the sheet offers `where.goto`. **A limit, said plainly:** `TreeWidget` declares every family in one kind (`TreeFamilies.supported`), so a claim cannot hide a size in iOS's own widget gallery. A person can place a Lock Screen widget and choose a script that claims only Home Screen. Idris: check what the tree draws then; the claim should also filter the Edit Widget picker if the entity query can read the family **[recall]**. If it cannot, the unclaimed size needs a card in state-spec.

   **11.6 Shortcuts and Make App.** Shortcuts is something a Script part can do, not a part type, not a filter and not a tab: iOS gives no way to list or edit a person's shortcuts (L9). The Script row says `row.sc` "Runs from Shortcuts"; the flat view carries `chip.sc`. **Both appear only once T-0790 lists plain scripts in the Run Script picker**; until then the picker holds widgets only and the words would be false, so no row says it. Make App (T-0449) is the Home Screen group at the foot of the project screen, in home-setup.md's words: `menu.setup` before `pywidget.json` exists, then `menu.edit` with "Opens trip.py" and `menu.home`. The entry's row says `row.home`. home-setup.md s1's long-press menu keeps them too. The group shows only in builds with T-0449.

   **11.7 What a project save does (T-0866; decision, Maren).** **A project saves as one thing: at a boundary, if anything in the project changed, every Widget part in it gets the whole project, then one refresh.** Build from [`project-save.md`](project-save.html) (2026-11-01), which wins where it differs from this section: it adds `status.json`, finishing after the app leaves the foreground, run-file names and the widget's own marks, and it builds on T-0906.
   1. **When.** T-0747's boundaries only (Run, opening a file, Projects, a rename or delete, close, leaving the foreground), after every window has saved. Never at the pause in typing. "Changed" is a list of path, size and date for the project, compared with the list kept from the last send (`widgets/<id>/.sent.json`), so a saved sibling, a new, renamed, deleted or imported file, a fresh template and a file a script wrote all count.
   2. **What goes.** Everything in the project folder at any depth: `.py` files, package folders, data files. Not links (refused by name, as T-0844), hidden files, `__pycache__` or `pywidget.json`. The widget's own file lands as `main.py`; a project file called `main.py` stays out, as T-0844.
   3. **What goes away.** A path on the last `.sent.json` and not in this send is removed. `tree.json`, `status.json` and anything else the folder holds are not on that list and are not touched.
   4. **Budget.** `MiniZip.Limits`, 4 MiB a file and 32 MiB a project, checked from file attributes before any read (T-0881 L2). Over it, the send is refused and names the file.
   5. **All or nothing, per widget.** T-0881's rule: a refusal leaves that widget's folder as it was. One widget's refusal does not stop the others.
   6. **Refresh.** One `scriptSaved(id)` per widget per send, the open file's widget first, on the run queue. A widget file not open in an editor is sent from disk; T-0747's id tracking stays with the open editor.
   7. **A word to the person.** The widget's row carries the result (frame 8). A refusal is `st.notsent` with the reason, and the console says it. A refresh that fails after a real send is `st.fail` from `status.json`; a tap opens the file at that line. A good send clears the first, a good run the second. Another file of the project with the widget's id shows `st.clash` (T-12237).
   8. **`import main` stays impossible** for a widget whose file is not `main.py`: at refresh, `main` is the widget's own script, and changing that means changing the runner's contract for one rare case. The reader sees the import and shows `st.main` on the row and in the console. Templates name the file `widget.py`, so nobody walks into it.
   9. **Tests at 31b0ccf1.** `testEditedSiblingReachesTheWidgetOnlyWithItsScript`, `testRemovedSiblingStaysInTheWidget` and `testPackageFolderDoesNotReachTheWidget` invert, and so does T-0865's data file probe. `testImportOfTheProjectMainPyDoesNotReachTheWidget` stays and gains the row line.

   F3: no new row. "One file importing another" is true for widgets only with this rule; add one case, edit only a sibling, leave the editor, the widget's tree changes.

   **11.8 What New Project holds (T-0887; for Idris to build).** New Project stops being an alert. It is a sheet (frame 10): Name, then Start with **Widget** (default) or **Script**; Create opens the project screen. Keep the `projectName` and `confirmName` identifiers.
   - **Widget** writes one file, `widget.py`: the bytes of `pywidget/templates/new_widget.py`, bundled, with line 17's id and name filled in. Id: the project name lower-cased, each run of anything outside `a-z0-9` becoming `_`, trimmed; empty becomes `widget`; if the id is `new_widget` (held, T-0684), fails `WidgetID.problem`, or its key is already in `library.ids()`, append `_2`, `_3`. Name: the project name as a Python string literal, `\` and `"` escaped, control characters dropped. `families` stays `["systemSmall"]`. Creating it counts as a change (11.7 item 1), so the widget reaches the Edit Widget picker the first time the person leaves the project, with no edit.
   - **Script** writes `main.py`: `ProjectStore.template`, unchanged.
   - **One file, not all three parts.** A widget in every project adds a picker entry for projects that never wanted one, and a shared file nobody imports explains nothing. Widget is the default because a widget on the Home Screen is the first thing pywidget promises (state-spec, "View on New Project").
   - **Add Widget** (frame 11) writes `<name slug>.py`, the same template, with `families` from the sheet: Home Screen `systemSmall`, Lock Screen `accessoryRectangular`. **Add Script** writes `script.py`, next free name, with the Hello line. **Add Shared** writes `shared.py`, next free name, so:

     ```python
     # shared
     # Code here can be imported by every script and widget in this project:
     #     import shared


     def greeting():
         return "Hello"
     ```
   - **Done:** a UI test: New Project with the default, back out, the part is in Widgets, `widgets/<id>/main.py` exists and a run draws. A unit test: a list of hostile names (`"`, `\`, a newline, emoji only, `New widget`, a name already used) each gives a file whose `declaredID` is set, not held, and which Python accepts. Pernille confirms the template's API. The template's words are C51 with the rest.

   **11.9 The Builder and the code editor, one project** (T-6720, Maren, 2026-12-05; ADR-008 section 22, after an Investor #325 c7330984689). Phone frames 15-19, iPad frames 6-7, and frame 11's footer. Replaces the earlier draw of this section (a Blocks or Code start choice and a read-only Code side with one action that left blocks), which the ruling ended. Layout inside creative/approved.md item 2; words DRAFT C51 (11.13).
   - **No start choice** (frame 11). Add Widget asks for a name and where it shows, then writes the Builder's frame, empty (ADR-008 22.1). Its footer says so: `new.foot.b`. A project started from scratch gets no frame, no footer and no Builder anywhere.
   - **The Builder's screen** keeps the two tabs built in T-7105, `b.setup` and `b.edit`, under the nav bar on iPhone and in the toolbar on iPad. Edit is the canvas, and the canvas is the preview (22.3 b): there is no second preview pane, and the size control acts on it.
   - **The strip of displays** (frame 15, iPad 6; 22.4). From two displays, a row of named chips sits under the canvas, `b.displays` above it. The picked chip is filled and outlined; the display that would draw now carries a dot and `b.now`, so the two marks never rely on colour and can sit on different chips. Picking one draws it on the canvas, where its pieces are chosen and edited in place. The strip scrolls sideways when the names don't fit. One display shows no strip, as a switch with one side would be a dead control. On iPad the picked display is drawn at every size side by side. The names are T-6712's transit fixture (`day-phases`): at 9:41 on a weekday its rules draw Morning trains; the frames pick Evening trains to show both marks. What moves a widget from one display to the next is T-6712's, not drawn here.
   - **Animation** (frame 16; 22.5). An Animation piece plays on the canvas at its own rate and loop. A 44 pt round button sits in the canvas's bottom corner, outside the widget: a pause glyph while it plays, a play glyph while paused, labelled `b.pause` and `b.play` for VoiceOver. `b.loop` under the canvas says what is playing. The inspector's Loop Length and Frames a Second (built, T-5830) change the loop that is playing. With Reduce Motion the canvas shows the still frame and the button does not show.
   - **A Builder file is marked and editable** (frame 17, iPad 7; 22.2). It opens in the code editor like any file (since T-8092, in the Builder on Code), with `b.made` and the Builder's glyph on a line above the code; in the project's file list it carries `b.mark`. The first edit asks before anything is written: the alert `b.off.t` with `b.warn`, buttons Turn off the Builder (destructive) and `b.cancel`. The character just typed stays on screen while it asks (the degree sign in frame 17). On iPad the code sits beside the canvas (section 19 step 7): the chosen piece lights its line, and the same question comes at the first edit. A data function or any other Python file edits freely and never asks. There is no action that leaves blocks for code, and no read-only code side.
   - **Add it back** (frame 18; 22.2). A design file opened as code and saved with one named piece missing gets the alert `b.addback` first, with that piece's own message (`b.addback.version` drawn; catalog, root and corner have theirs in `BuilderKeep`), then Turn off the Builder and Cancel, all in the alert's own colours with no default fill (T-6923). A design that reads and compiles is kept with the note `b.kept` and Undo on the project's page (not drawn).
   - **A widget that is code** (frame 19; 22.3 c). The Edit tab draws the latest run, read-only: no ring, no handles, nothing to add. Under it, a card with `b.code`, `b.code.b` and, only when the Builder was turned off for this project, `b.back`. A widget written in code, or a project started from scratch, gets the card without the button. The size control still works.
   - **The words.** ADR-008 section 22's DRAFT strings, with my words: the first-edit question, the kept note and "This widget is code." stay as written there and as built (`BuilderKeep.Words`, `BuilderCodeWords`). They are plain, say what happens and what undoes it, and the build already shows them, so changing them would only add a second version. New words: `new.foot.b`, `b.displays`, `b.now`, `b.pause`, `b.play`, `b.loop`. All are DRAFT C51.
   - **The code shown** in frames 17 and iPad 7 is the compiler's real output (`pywidget_builder.compiler`, run at draw time on `Tests/Fixtures/builder_canvas/rows.blocks.json`), so the drawing can't show code the Builder wouldn't write. Its line 2 names the Python that drew the sheet (host 3.9.6); the app writes its own version there. A design with several displays doesn't compile yet, so frames 15 and iPad 6 show no code.
   - **Open.** (a) The compiled file's first line still reads "Change it in the Builder."; with the ruling the file can be edited too. A suggestion for Pernille: "Made by the PyWidget Builder. Editing it here turns off the Builder." (b) Adding, renaming and removing a display in the strip is not drawn: it waits on T-6712's rules screen. (c) Frame 10 (New Project, Widget or Script) predates `new-project.md`'s product sheet and is not redrawn here.

   **11.10 iPad** (frames 1-7). s5.8's sidebar, with Library now All Projects, Scripts, Widgets, Lock Screen, Gallery, Console, Examples; the Shortcuts row goes. Settings stays at the foot. The tree lists a project's parts directly, with the kind's glyph. Locations stay under the tree as s5.8 and are not drawn. The project screen is two columns, Scripts and Shared, Widgets and Home Screen; one column in portrait at AX sizes. A Library row and the filter are the same state. An open Widget part keeps s5.8's preview pane; the claim chip sits under the toolbar. Where It Shows is a 540 form sheet.

   **11.11 Accessibility.** Project row, one element: "Trip Tracker, 1 script, 1 widget, 1 shared file, changed 2 minutes ago". Part row, one element: "trip_card.py, widget, Home Screen and Lock Screen", then any status line. In a flat view the project name follows the file name. Tiles and chips are hidden behind their row's label. Shape and words carry every state (warn and x-circle glyphs, never colour alone). Filter: one segmented control, a menu from AX1. Where It Shows: each switch and size card one element, trait selected; the size cards are a group under their switch. Reduce Motion: standard push and sheet only. iPhone at AX3 is frames 20-21, iPad portrait frame 8. The Builder's (11.9): a display chip is one button, "Evening trains, display, selected" or "Morning trains, display, draws now"; the pause button is one button, `b.pause` or `b.play`; the mark line is one static text.

   **11.12 Size and date.** Read from main at c0b05d85 (`App/Projects`, `PyWidgetApp.swift`, `Tests`), not from a build and not measured. Idris has not checked it; his read is the first hour of the work. Yardstick: T-0355's 1,266 lines of `App/Projects` went from first commit to landing in about 2.4 days with two reviews (10-29 4:06 AM to 10-31 12:42 PM).


<div class="tbl" role="region" tabindex="0" aria-label="Table 21: import shared, scrolls sideways" data-n="2" style="--tw:692px" markdown="1">

   | Work | Days | Note |
   |---|---|---|
   | `ProjectParts` reader over T-0748's scan, with tests | 0.5 | new |
   | iPhone tab bar: `TabView`, editor inside the Projects stack, Console tab; T-0355's UI test paths move | 1.0 | new; **no board line today**, needed by T-0191 and T-0657 anyway |
   | Projects list: All, three flat views, search | 0.75 | replaces `ProjectsView`'s list |
   | Project screen: groups, buttons, Home Screen group, status lines | 0.75 | replaces `ProjectFilesView` |
   | New Project, Add Widget, Where It Shows, `families=` edit | 0.75 | new |
   | Templates (11.8) | 0.25 | T-0887 |
   | iPad sidebar and project screen, on top of F4's sidebar | 0.5 | new |
   | Review and its fix round | 0.5 | new |
   | **New work** | **5.0** | |
   | T-0866 save rule (11.7) | 1.0 | on the board |
   | T-0881 staged send | 0.5 | on the board |
   | **Total** | **6.5** | |

</div>


   Not counted: T-0790 and T-0449, which have their own lines, and the Builder, which has its own record (ADR-008). **Date effect: Day 60 (2026-12-20) does not move.** The 5.0 new days go on the Nov 6-10 list; the working freeze (Day 21) and submit (Day 25) stand until Ines redraws the plan, and that redraw places them.

   **11.13 Strings** (`draw_projects.py --strings`). Every one is DRAFT C51 except `st.main`, approved T-8095, and `st.notsent`, `st.clash` and `st.fail`, approved T-12237 (copy-card-pending.md). For those three the words here are right: the script, and frame 8 it draws, still have the drafts. `menu.setup`, `menu.edit` and `menu.home` are home-setup.md's.


<div class="tbl" role="region" tabindex="0" aria-label="Table 22: import shared, scrolls sideways" style="--tw:933px" markdown="1">

   | ID | String (DRAFT) | Where | C51 |
   |---|---|---|---|
   | `tab.console` | Console | third tab (iPhone); Library row (iPad) | DRAFT |
   | `f.all` | All | Projects filter: one row per project | DRAFT |
   | `f.scripts` | Scripts | Projects filter: every Script part, naming its project | DRAFT |
   | `f.widgets` | Widgets | Projects filter: every Widget part, naming its project | DRAFT |
   | `f.lock` | Lock Screen | Projects filter: Widget parts that claim the Lock Screen | DRAFT |
   | `f.menu` | Showing: [view] | the filter at AX sizes (menu button) | DRAFT |
   | `search` | Search projects and files | Projects search field | DRAFT |
   | `new` | New | floating button on the Projects tab; opens the menu in s5.11.2 | DRAFT |
   | `new.t` | New Project | sheet title; menu row | DRAFT |
   | `new.name` | Name | New Project sheet, field label | DRAFT |
   | `new.start` | Start with | New Project sheet, section label | DRAFT |
   | `new.widget` | Widget | New Project sheet, the default | DRAFT |
   | `new.script` | Script | New Project sheet | DRAFT |
   | `new.foot.w` | Makes widget.py. Add a script or shared code later. | New Project sheet footer, Widget chosen | DRAFT |
   | `new.foot.s` | Makes main.py. Add a widget or shared code later. | New Project sheet footer, Script chosen | DRAFT |
   | `new.create` | Create | sheet button | DRAFT |
   | `new.cancel` | Cancel | sheet button | DRAFT |
   | `g.scripts` | Scripts | project screen group | DRAFT |
   | `g.widgets` | Widgets | project screen group | DRAFT |
   | `g.shared` | Shared | project screen group | DRAFT |
   | `g.home` | Home Screen | project screen group, Make App lives here (T-0449); rows are home-setup.md's menu.setup, menu.edit, menu.home | DRAFT |
   | `add.script` | Add Script | project screen button | DRAFT |
   | `add.widget` | Add Widget | project screen button; sheet title | DRAFT |
   | `add.shared` | Add Shared | project screen button; writes shared.py, or the next free name | DRAFT |
   | `row.sc` | Runs from Shortcuts | Script row; shown only once T-0790 lists plain scripts in the Run Script picker | DRAFT |
   | `row.home` | Opens from the Home Screen | the Script row that pywidget.json names as its entry | DRAFT |
   | `row.used` | Used by [a] and [b] | Shared row; or Used by [a], or Used by [n] files | DRAFT |
   | `row.unused` | Not imported yet | Shared row, nothing imports it | DRAFT |
   | `chip.sc` | Shortcuts | chip on a Script row in the flat view (same rule as row.sc) | DRAFT |
   | `claim.home` | Home Screen | claim, chip and line | DRAFT |
   | `claim.lock` | Lock Screen | claim, chip and line | DRAFT |
   | `claim.both` | Home Screen + Lock Screen | claim line on a Widget row; a chip in the editor | DRAFT |
   | `fam.small` | Small | Where It Shows | DRAFT |
   | `fam.medium` | Medium | Where It Shows | DRAFT |
   | `fam.large` | Large | Where It Shows | DRAFT |
   | `fam.circ` | Circular | Where It Shows | DRAFT |
   | `fam.rect` | Rectangular | Where It Shows | DRAFT |
   | `fam.inline` | Inline | Where It Shows | DRAFT |
   | `where.t` | Where It Shows | sheet title; opened from the claim chip in the editor and from a Widget row's menu | DRAFT |
   | `where.done` | Done | sheet button; the edit is already in the file | DRAFT |
   | `where.foot` | Saved in [file], line [n], as families=. | sheet footer | DRAFT |
   | `where.one` | One widget, one script, one layout per size. To show something else on the Lock Screen, add a second widget. | sheet footer, second line | DRAFT |
   | `where.code` | This widget sets its sizes in code. | sheet, when families= is not a plain list of names | DRAFT |
   | `where.goto` | Go to Line [n] | sheet button in that case; the switches do not show | DRAFT |
   | `st.fail` | The last refresh failed: [Error] in [path], line [n]. Fix the error, then run or close the file to try again. | Widget row, danger; tap opens the file at that line; its other forms are on the copy card | approved (T-12237) |
   | `st.notsent` | [file] didn't reach its widget with this project's latest files. [reason] | Widget row, warning; the widget keeps what it had; tap opens [file] | approved (T-12237) |
   | `st.big` | Over the 32 MB a widget can carry: [file] | the [reason] when the project is over budget | DRAFT |
   | `st.clash` | [other] has the same widget id, so it can replace this widget's code. Give Widget() in [other] an id of its own. | Widget row, warning; tap opens [other] | approved (T-12237) |
   | `st.main` | A widget can’t import main.py; move that code to another file | Widget row and console line, warning | approved (T-8095) |
   | `empty.scripts` | No scripts yet | Scripts view, empty | DRAFT |
   | `empty.widgets` | No widgets yet | Widgets view, empty | DRAFT |
   | `empty.lock` | No Lock Screen widgets yet | Lock Screen view, empty | DRAFT |
   | `empty.lock.b` | Open a widget and tap its Home Screen chip to add the Lock Screen. | Lock Screen view, empty, under the title | DRAFT |
   | `new.foot.b` | Starts in the Builder, empty. Its code opens in the code editor too. | Add Widget sheet footer, in a project with the Builder (ADR-008 22.1); not in a project started from scratch | DRAFT |
   | `b.setup` | Setup | the Builder's two tabs, first (built, BuilderScreen, T-7105) | DRAFT |
   | `b.edit` | Edit | the Builder's two tabs, second: the canvas, which is the preview (built, T-7105) | DRAFT |
   | `b.displays` | Displays | the Builder's Edit tab: heading over the strip of a widget's displays, shown from two displays | DRAFT |
   | `b.now` | Now | the strip: on the display that would draw now; with a dot, never colour alone | DRAFT |
   | `b.pause` | Pause Animation | the round button on the canvas while an animation plays; its VoiceOver label (glyph on screen) | DRAFT |
   | `b.play` | Play Animation | the same button while paused | DRAFT |
   | `b.loop` | Playing: [n] frames, [s] s loop | under the canvas while an Animation piece plays | DRAFT |
   | `b.made` | Made by the Builder | the line above a Builder file in the code editor (built, BuilderKeep.Words.made) | DRAFT |
   | `b.mark` | Builder | the mark on a Builder file in the project's file list (built, builder-files.md) | DRAFT |
   | `b.off.t` | Turn off the Builder | title of the first-edit question; its destructive button (built) | DRAFT |
   | `b.warn` | This edit turns off the Builder for this project. Undo puts the Builder's version back. | the first-edit question's message, before anything is written (ADR-008 22.2; built) | DRAFT |
   | `b.cancel` | Cancel | the first-edit and Add it back questions: writes nothing, the Builder stays on | DRAFT |
   | `b.addback` | Add it back | title and first button of the question when a design file misses one named piece (built) | DRAFT |
   | `b.addback.version` | This design is missing its version line. Add it back writes "version": 1, and the Builder stays on. | Add it back's message for the version line; catalog, root and corner have their own (built, BuilderKeep) | DRAFT |
   | `b.kept` | The design was changed in the code editor. The Builder made the widget's code again from it. | note on the project's page after a design file edit that reads and compiles, with Undo (ADR-008 22.2; built) | DRAFT |
   | `b.code` | This widget is code. | the Builder's display of a widget it isn't editing, read-only (ADR-008 22.3 (c); built, BuilderCodeDisplay) | DRAFT |
   | `b.code.b` | You can see it here, but only the code editor changes it. | under b.code (built) | DRAFT |
   | `b.back` | Back to the Builder | under b.code when the Builder was turned off for the project; never on a widget written in code (built) | DRAFT |

</div>


   **11.14 C51 and open.** The layout is inside approved item 2; the words go to the Investors with these sheets. *Open:* (a) T-0654 lets a window keep a deleted file's text as unsaved scratch. When the editor moves inside the Projects stack, back would lose that text; Idris, offer Save to `Recovered` there, and tell me if a screen is needed. (b) 11.5's check of an unclaimed size. (c) T-0790's answer sets whether 11.6's Shortcuts words ship. (d) A-projects-*, A-ipad-* and every sheet with a tab bar show the older filter or Docs until redrawn (owed, Maren).

12. **Activity, one widget's runs.** **Strings DRAFT C51.** Maren, 2026-11-02 (T-1104), for Idris's T-0048 (freeze row F9). Reads: PROPOSAL-002 s5 Logs row and its chair note (2026-10-26 2:36 AM), state-spec s2 (the badge slot), s3 and s3.1 (cards and taps), s3.3 "What the tap opens" (1.1), ADR-007 7.1, 7.2 and 7.5, bridge-contract s7 and s8. Layout and colour stay inside the approved tokens (creative/approved.md item 2); only the words wait on C51. Sheets: `A-activity-phone.png` (A Paper, light, 12 frames), `B-activity-phone.png` (B Studio, dark, the same 12), `A-activity-ipad.png`, `B-activity-ipad.png` (4 frames each), drawn by `draw_activity.py`, which imports draw_ide.py's frames and QA and changes nothing there. The failed run is real: host CPython 3.9.6 runs the sample `trip_card.py` at draw time against a stand-in for the runner, and the finished run is the same script on good data. **QA** (`qa-activity.json`): 32 frames, 0 issues: 0 clipped, 0 truncated, 0 text over text, 0 under 11 pt, 0 contrast fails; 814 text nodes checked, lowest 4.86:1, 0 skipped. Bytes 298,657 / 285,505 / 263,632 / 283,283, each under 300 KB. Word check over 71 strings: 0 hits for "app".

   **12.1 What it is, and what it is not.** One screen per widget id: every run of that widget in the last 14 days, newest first, each with its output and traceback. v1 holds the list, the Failed filter, the run detail, Export through the share sheet, and Clear Activity. **Not in v1:** "Run as widget" and the entry stepper (1.1 with T-0192, Ines 2026-10-27 10:05 AM, T-0441); the network-off switch (1.1, chair note 2026-10-26 2:36 AM); interval statistics and trigger shares (1.1, PROPOSAL-002 s5); the taps-off banner and "Clear {n} failed runs" (1.1 with L5's `state.json`, 12.9). **Never:** a traceback, a message or any output on a widget. The app shows them here; a widget shows at most the type, the file and the line (state-spec s3). Rows come from widget runs only (`context: .widget`), from every trigger. A preview run writes no row (contract v5, s5.9.3). Neither does a console run of the same file (the console shows it) or a `getTimeline` row (L2 s3.3 `system`, estimator data for 1.1).

   **12.2 Ways in, and the one route.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 23: import shared, scrolls sideways" style="--tw:888px" markdown="1">

   | From | Opens on | How |
   |---|---|---|
   | Widget editor ⋯ menu, `menu.activity` (frame 1); a Widget row's long-press menu (s5.11.4) | All | push |
   | Badge slot, medium and larger (state-spec s2) | Failed | `pywidget://open?widget=<id>&view=activity&show=failed` |
   | Small widget with the badge, when the script set no `widgetURL` (s2) | Failed | the same |
   | Too-big card (s3.1) | All | `pywidget://open?widget=<id>&view=activity` |
   | Error card (s3) | not here: the editor at the line | `pywidget://open?widget=<id>&line=<n>`, unchanged |
   | 1.1 taps off (s3.3) | Failed, with s3.3's banner | the badge route |

</div>


   *Note, 2026-12-25 (Pernille, T-8092).* The widget editor is the Builder now. Activity is reached from a Script's More menu there (when its file declares a widget), from Setup's Last runs, and from the project's Last runs. The error card, `act.open` (12.3) and a failed run's line open the Builder on Code at the file and line, and Back from there is the project's page. The badge opens Activity alone, and its Back is Projects, not the widget's editor as the stack below says. Where every way goes: [`pywidget/docs/design/builder-code-paths.md`](builder-code-paths.html).

   **One route answers s3.1 and s3.3** ("must become one route, Idris names it"): `pywidget://open?widget=<id>&view=activity`, with an optional `show=failed`. Any other `show` value opens All. It is unsigned because it only opens a screen (L5 s7.2). The id is checked with `WidgetID.problem` before use (contract v4.2 Swift item 4). At HEAD there is no `onOpenURL` anywhere in `App/` (grep, 2026-11-02), so T-0048 adds the handler for both routes. The stack is Projects → project → widget editor → Activity, so Back always goes to the widget's editor, and a link from a cold launch builds the same path. A deleted or renamed widget still opens Activity on the rows kept under its id, titled with the id: `act.open` hides and the strip adds `st.gone`. An id with no rows opens the empty state.

   **12.3 iPhone layout** (frames 2, 3, 6-8). A pushed screen. Nav: back with the widget's file name (the system truncates it if it must), the title `nav.title`, and a share button (`nav.export`) at the trailing end, hidden when there are no rows. Below that, one scroll view with 16 pt margins, top to bottom:
   1. **Status strip** (the s3 component), read from `status.json`: `st.fail` in `status.danger` with `failing_since`, type and line; `st.ok` in `status.success` with the last run's time; `st.big` in `status.warning`; `st.none` in `text.secondary`. It says how the widget's runs stand, which since 2026-12-22 is not always what the badge says (T-10073; an Investor, #503 c7793162139): the badge is drawn only while the newest run failed, so after a good run the widget shows none while the strip reads `st.mem` for runs skipped for memory (12.4).
   2. **Primary button**, only while failing: `act.open`, which opens the editor at that line by the error card's route. In the too-big state it is `act.open.big`. One primary per screen.
   3. **Filter**: a segmented control, `f.all` and `f.failed` followed by the count of failed rows in 14 days (no count at 0). Not drawn in the empty state. The badge route selects Failed.
   4. **The 14-day note** `note` (footnote, secondary). From AX1 it moves below Clear Activity, so the rows come sooner.
   5. **Day groups**: an eyebrow (`day.today`, `day.yday`, then the locale's short weekday and date, e.g. "Fri, Oct 30") over a card of rows, newest first.
   6. **Clear Activity** (`clear`, `status.danger`), in its own card under the last group, hidden with no rows. It asks first (frame 10, `clear.t`, `clear.m`, `clear.ok` destructive, `clear.no`). It deletes this widget's rows and their output, nothing else: `status.json`, `tree.json` and the badge stay, and the next run decides the badge.

   **Row:** at least 60 tall. A 20 pt glyph at the leading edge, 14 pt from the top. Line 1: the reason (body) and, trailing on the same baseline, the time (subheadline, secondary, tabular). Line 2 (footnote, secondary): trigger · duration. The duration is left out where none was measured (`deferred`, `busy`, `killed`). Then a chevron. A tap opens the run detail. No swipe-to-delete in v1: Clear is the one removal (the smallest version). **<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">Lane</span>:** a row whose `lane` is `widget` carries the chip `lane.widget` after line 2. The extension lane flag is off in every Release build (`LaneGuard.swift:16`), so in v1 no row ever shows it and no app-lane row carries a chip, because the app is the default. The detail's "Ran in" fact always names the lane.

   **12.4 Outcomes** (T-1798, Maren, 2026-11-04; read at HEAD 09645bfb8 from `RunOutcomeWord` in RunRow.swift, WidgetStatus.swift, Shared/Bridge/WidgetRunLog.swift, Shared/ExtensionLane.swift and RunLogRecorder; supersedes the T-1104 table). Every word the code writes on a row, with its glyph, row reason and filter. The filter reads `RunOutcomeWord.failed`. Strings DRAFT C51. Frames 13-18: `A-activity-outcomes-phone.png`, `B-activity-outcomes-phone.png`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 24: import shared, scrolls sideways" style="--tw:1374px" markdown="1">

   | Outcome (writer) | Glyph and colour | Row reason | In Failed | Detail line / adds |
   |---|---|---|---|---|
   | `ok` (both lanes) | `checkmark.circle.fill`, `status.success` | `o.ok` | no | output |
   | `error` (both lanes) | `xmark.circle.fill`, `status.danger` | `o.error` with the bridge's type, or `NoTree` → `o.notree`, `schema_error` → `o.schema`, `InternalError` → `o.internal` | yes | output, traceback card |
   | `timeout` | as error | `o.timeout` | yes | the frame at the stop |
   | `stuck` (run, or launch recovery) | as error | `o.stuck` | yes | the frame, if known |
   | `killed` (launch recovery) | as error | `o.killed` | yes | `d.killed.bg` with `backgrounded`, else `d.killed.mem` |
   | `killed`, `lane_outcome=demoted`, `reason=marker` (widget) | as error | `o.killed` | yes | `d.moved.kill`, then the 12.4.3 card |
   | `error`, `lane_outcome=start_failed` (widget; ADR-007 amendment 4, T-2574) | as error | `o.nostart` | yes | `d.nostart`, `d.noran`; no traceback card, no `act.open` |
   | `tree_too_large` (recordRenderFaults; no trigger) | s3.1's glyph, `status.warning` | `o.big`, line 2 `t.draw` | yes | `d.big`; Started by hides |
   | `deferred`, editor_save yielded to Run (T-1681, no error named) | `clock`, `text.secondary` | `o.waited` | no | `d.wait.run`, `d.noran` (frame 15) |
   | `deferred`, `lane_outcome=late`, `reason=no_time` | as above | `o.waited` | no | `d.wait.time`, `d.noran` |
   | `deferred`, `lane_outcome=late`, `reason=gave_way` | as above | `o.waited` | no | `d.wait.turn`, `d.noran` |
   | `deferred`, `lane_outcome=closed` | as above | `o.waited` | no | `d.wait.stop`, `d.noran` |
   | `busy` | as above | `o.waited` | no | `d.wait.busy`, `d.noran` |
   | `deferred` or `busy`, trigger `widget_action` (a Button tap in the widget, never queued: ADR-011 s7; T-4478 L3) | as above | `o.tapnorun` | no | `d.tap.busy`, `d.tap.closed` with `lane_outcome=closed`, `d.tap.moved` for `deferred`; `d.noran` |
   | `error`, `error_type` `TapNotRun` (every tap that ran nothing for another reason, both lanes; T-11962) | as above | `o.tapnorun` | no | the `d.tap.*` line its `reason` names (12.12), `d.noran`. Built (T-12055) |
   | `oom_guard`, `lane_outcome=oom_guard` | `clock`, `text.secondary` | `o.lowmem` | no | `d.mem.skip`, or `d.tap.mem` with trigger `widget_action`; `d.noran` (frame 14) |
   | `oom_guard`, `lane_outcome=demoted`, `reason=refused` | as above | `o.moved` | no | `d.moved.mem`, `d.noran`, the 12.4.3 card (frame 18, AX5) |
   | any word with `lane_outcome=deadline` | the word's own | the word's own | the word's | `d.late.show` first (frame 17) |
   | `expired` | `clock`, `text.secondary` | `o.expired` | no | **never written at HEAD**: `recordExpiry` has no caller (T2 not built) |
   | `conflict` (a button's function whose save came second to another change; written since ADR-011) | `clock`, `text.secondary` | `o.second` | no | `d.tap.second`, output |
   | `entitlement_lost` | no row: not a run (a locked premade logs nothing) | | | |

</div>


   **The oom_guard badge (T-1714).** From the second skip in a row, `status.json` badges a stale picture, but no oom_guard row is in Failed (nothing in the script failed). So while `last_outcome` is `oom_guard` with the badge, the strip reads `st.mem` · `st.mem.d` in `status.warning`, and `show=failed` opens **All**, so the badge's screen always holds the rows that set it (frame 13). Every other state keeps 12.2's route. Idris: confirm in T-0048. *T-10073, 2026-12-22 (an Investor, #503 c7793162139):* the strip still turns to `st.mem` from the second skip in a row, but the widget draws the badge for it only when the run before the skips had failed (`failing_since` set; state-spec s11). After a good run the strip alone says it.

   **12.4.1 Triggers** (line 2 and Started by). Written at HEAD: `app_foreground` → `t.open`; `editor_save` → `t.save`; `settings_saved` (T-4468: a premade's settings Page saved its file, so the premade runs; foreground, never a background trigger; Export reads "After a settings change"); `shortcut` → `t.sc` (T-1716, the Refresh Widgets intent); `system` → `t.sys` (every in-widget turn, and a run whose bridge info has none); no trigger → `t.draw` (too-big rows only). Recovery rows carry the crashed run's trigger. **Never written at HEAD:** `bg_refresh` (`t.bg`, T2 only; since T-2234 no frame shows it: frames 2-11 use the app lane's `t.open`, `t.save` and `t.sc`, so they hold with the lane flag off, and the in-widget `t.sys` rows are frames 13-18), `intent`, `location_wake`, `push`, `widget_action`, `control`, `deep_link`. *2026-12-22 (T-11962):* two of these are written now. `intent` is the widget's Refresh button, `t.tap` (states/state-spec.md s10 d). `widget_action` is a tap that runs something: a button, a whole widget set to run a function, or a Control; its words are `t.tapped` (built in T-12055).

   **12.4.2 In-widget rows.** The extension writes `deferred`, `killed`, `oom_guard`, its runs' own words, and `lane_outcome=deadline`. Each carries `lane.widget` on line 2 and `d.where.w` as Ran in. The lane flag is off in Release (LaneGuard.swift:16), so v1 shows none of them.

   **12.4.3 Lifting a move (T-1643, not built).** Where: a card `lift.t` under the status strip while the widget is moved to [appname] (frame 16), and the same card on the row that moved it (frame 18). What it says: `lift.wait` until a run in [appname] ends `ok`; then `lift.b` and one secondary button `lift.go`. The tap is the person's say-so: `LaneDemotions` drops the id and the card becomes `lift.done.t` over `lift.done`, with no button. The card goes once a run the widget made by itself is on the list, whatever its result (T-4182). If it fails in the widget again, it moves back by the usual rule and the card returns. No alert: the <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span> is easy to undo. *At AX5* (T-2239, Maren, 2026-11-05; frame 18): the card shortens; the frame does not just scroll to the button. A card whose button sits a scroll below its title asks the person to hold a sentence in mind across a swipe, and the button is the whole point of the card. Three cuts, none of them truncation: (1) from AX1 the widget glyph hides and the title and body take the full card width, the Apple pattern of dropping a leading decorative glyph at accessibility sizes; (2) `lift.b` loses its middle sentence, which only repeated the button, at every size, not an AX-only string; (3) `lift.go` drops "Again", so it wraps to two lines at AX5, not three. Drawn at AX5 on a 390 pt phone the card is about 715 pt against about 740 pt of scroll view, so title, body and button sit on one screen (frame 18, scrolled 700 pt). Nothing is clamped or cut: on a shorter phone (667 pt tall) the card still runs past the screen and scrolls, as all Dynamic Type content does; the frame proves the 390 x 844 case only, and AX5 sizes are the recalled table (13.7 (c)). The Simulator check in 12.11 covers it.

   **On the widget (T-3290).** Which of these outcomes draw a mark on the Home and Lock Screen, what each says, and how it clears: states/state-spec.md s11 (frames `why-stale-light.jpg`, `why-stale-dark.jpg`).

   **The Failed set is exactly ADR-007 7.1 rows 3 and 4** (error card and badge), so the list the badge opens always holds the run that set it. Not-failed rows sit in grey and never turn the strip red.

   **12.5 Run detail** (frames 4, 5, 12; the iPad's right column). Nav title `d.title` (e.g. "Today, 4:40 PM"). Its share button exports this one run in 12.7's format, as `trip_card-run-2026-11-02-1640.txt`. Header: a 28 pt glyph, the reason (title 3), then `d.failed` · trigger for a failed run, or the trigger alone. **Facts** card: `d.by`, `d.took`, `d.where` (`[appname]`, or `d.where.w` for the extension lane), `d.mem` (hidden when the peak is unknown). At AX sizes each fact stacks label over value. **Output** (`d.out`): console mono on `bg.console`, stdout and stderr in write order. stderr is not tinted, because the traceback has its own card. The traceback's own text is left out here, since the card shows it. Empty: `d.noout`; cut: `d.cut` as the first line; older than the newest 100: `d.nokept`. **Traceback** (`d.tb`): the s3 Traceback card, built from the same view the console uses: type, message, `d.yours`, `d.start` on the innermost user frame, library frames folded into one row labelled as 12.5.1 says, the repeat count and the frames-not-kept line of 12.5.1, Structured / Raw. Then `d.goto` (primary) and `d.copy` (the traceback text). If the file's modification date is later than the run's `ts`, Go to Line still jumps to the line but shows `d.changed` and draws no column underline (contract s8 "Stale positions"; `run_id` cannot be compared across launches, 12.8).

   **12.5.1 Traceback card copy** (T-1873, Maren, 2026-11-03; from `TracebackFold.Folded` at 52702d72d; review T-1829). Every word below is a 12.12 key, DRAFT, and goes to the Investors with the 12.13 sheets. T-0389 uses these keys and no other words: `d.yours`, `d.start`, `d.rep`, `d.rep.ax`, `d.lib`, `d.lib.one`, `d.lib.pkg`, `d.lib.pkg.one`, `d.lib.own`, `d.lib.own.one`, `d.lib.mix`, `d.lib.eg`, `d.lib.hint`, `d.lib.hint.one`, `d.omit`, `d.omit.one`, `d.goto`, `d.copy`, `d.changed`. A key ending `.one` is the plural "one" variant of the key before it, one String Catalog entry with two variants; the plain key is "other". English has only these two; other languages take their own categories from the catalog.
   - **Numbers.** Every `[n]` is the integer formatted for the locale (`n.formatted()`: 994, 1,994, 12,000 in en-US), never abbreviated (no "12K"), so it can be checked against Raw. Digits are monospaced (`.monospacedDigit()`). A long number wraps the line; it never truncates.
   - **(a) Repeat count.** A user-frame row with `repeats` of 2 or more shows `d.rep` after its file and line, in `text.secondary`: `walk  main.py:2  × 994` for the deep_recursion fixture, the same 994 that Raw's three printed lines plus "[Previous line repeated 991 more times]" make. `repeats` 1 shows nothing. `d.start` stays where s3 puts it on the innermost row; when that row repeats, both show. At 390 pt or AX sizes the count wraps below the file and line with the row's other text. VoiceOver: the row is one element, label `{function}, {file} line {N}` (a11y-labels `con.tb.frame`), then `d.rep.ax` when it repeats (`walk, main.py line 2. Repeated 994 times in a row.`), with "Start here." first on the innermost row as before.
   - **(b) Frames not kept.** When `Folded.omitted` is 1 or more, the frame list ends with one plain line under the folded row: `d.omit` (or `d.omit.one`), e.g. "37 frames from the middle not kept". `text.secondary`, no chevron, no tap, no jump; VoiceOver reads the text as static text. `omitted` is 0 when the cut sits inside one repeated row (the count went into `repeats`, case a) and after a SyntaxError; then no line. The string names no 50 or 100: those are runner.py's numbers, and they can change without a copy change.
   - **(c) The folded row's label** (Odalys, T-1829: `d.lib` alone was untrue when the row held site-packages or bundled frames). From the three counts: only `stdlib` above 0, `d.lib`; only `sitePackages`, `d.lib.pkg` (the packages bundled for import, 7.6 `row.packages.l`); only `bundled`, `d.lib.own` (the runner and anything else that ships inside [appname]; the runtime's `internal` kind counts here); two or three above 0, `d.lib.mix` with n = `folded`. All 0: no row. Each takes `.one` when its n is 1. Then `d.lib.eg` from `innermostLibrary`: its name as CPython gave it (`<module>` stays as written) and the last part of its path, e.g. "1 frame in the standard library (mean, statistics.py)". When the row is expanded and the label was `d.lib.mix`, each place above 0 gets its own line with its own key and count, in the order standard library, packages, [appname]. VoiceOver: label the visible text, hint `d.lib.hint` (`d.lib.hint.one` for 1); expanded or collapsed is the disclosure's own value.
   - **Not decided here:** whether Raw's text keeps the frames the runner cut. Until T-0389 checks it on the device, no string says "see Raw".

   **12.6 iPad** (iPad sheet). Activity takes the content column in place of the editor and its right pane. Landscape: the list is 400 pt wide with a hairline on its right, and the selected run fills the rest (frame 1). The newest row in the current filter is selected on open, and the selected row is `accent.soft`. The nav is 50 tall with 20 pt margins. Export is a popover on the share button (frame 2). The empty state is centred, 520 pt wide (frame 3). Portrait and Split View narrower than 700 pt: one column, at most 680 pt, centred, where a row pushes the run as on iPhone (frame 4, AX5). Back returns to the editor with its pane as it was.

   **12.7 Type, numbers, Export.**
   - Tabular figures on times, durations and counts. A number never breaks from its unit or its word ("0.05 s", "line 13", "3:58 PM" take a no-break space; draw_activity.py's `keep()`).
   - Times use the locale's short time style. Days: Today, Yesterday, then the short weekday and date. Durations: two decimals under 1 s, one decimal from 1 s. Memory: whole MB.
   - **Export is the share sheet and nothing else** (PROPOSAL-002 s5): `ShareLink`/`UIActivityViewController` with one file written to the temporary folder and deleted when the sheet closes. There is no mail composer, no upload and no "send to developer". Nothing leaves the device without that tap, which matches the privacy label draft (no data collected). The file is plain UTF-8 text named `x.file` (`trip_card-activity-2026-11-02.txt`, or `trip_card-failed-runs-2026-11-02.txt` with Failed on). It holds the runs the list shows, newest first. First line: `[appname] activity: <id> (<project>)`. Second line: the export time, the run count and the date range, with the device's UTC offset. Then one block per run: an ISO time with offset, outcome, reason, trigger, lane, duration and peak MB on one line, then `--- output` and the kept output, then `--- traceback` and the error's `text` (contract s8, bundle paths already shortened). A row whose output is gone says so in one line.

   **12.8 Data: what the screen reads, and what HEAD holds** (a6b390ba..b11fe55b, read 2026-11-02). **Neither file exists yet.** `status.json` is named only in comments (`RunResultSink.swift:9`, `:140`; project-save.md, opening list), and `log/runs.jsonl` "when they exist" (`LaneGuard.swift:203`). No product screen starts a `.widget` run yet (`WidgetRunView.swift:10`), T2 is not built (ADR-007 5.1), and nothing keeps a run's output after the console shows it. So this table is the build list, not a reading of files that exist:


<div class="tbl" role="region" tabindex="0" aria-label="Table 25: import shared, scrolls sideways" style="--tw:846px" markdown="1">

   | Screen field | File and key | At HEAD |
   |---|---|---|
   | strip state, failing since | `widgets/<id>/status.json`: `last_outcome`, `failing_since`, `error_type`, `line`, `ts` | not written; T-0866 writes the smallest version (project-save.md s3 item 1), T-0198 adds `expired_runs` |
   | time | row `ts` in `log/widgets/<id>/runs.jsonl` (one file per widget; 7.5) | no row writer |
   | outcome | row `outcome`, 7.2's words | `WidgetRunOutcome.Kind`: `ok`, `error`, `timeout`, `stuck`, `busy`; nothing yet produces `killed`, `expired`, `deferred`, `oom_guard` or `tree_too_large` |
   | reason type | row `error_type` (**new**; 7.5 has none) | `WidgetRunOutcome.errorType` exists |
   | line, file | row `line`, `file` (**new**): the innermost `user` frame of the contract s8 `error`, or the `syntax` position | in `bridge-outcome/1`; `WidgetRunOutcome` carries no line |
   | trigger | row `trigger`: L2's values plus **`editor_save`** (new; a save is <span title="The rule that decides whether an idea gets two blind graders now, waits (park), or stops.">T1</span> but reads differently) and **`settings_saved`** (T-4468: a premade's settings Page saved) | no trigger recorded |
   | lane | row `lane`, `app` or `widget` (**new**) | flag off in Release |
   | duration | row `duration_ms` from `duration_s` | in `bridge-outcome/1` |
   | memory peak | row `peak_mb` (7.5) | not sampled |
   | killed copy | row `backgrounded`, true or absent (**new**) | in the crash marker (contract s7) |
   | output, traceback | `log/widgets/<id>/out/<row>.json` (**new**; ADR-007 chair line 2026-11-02 5:15 PM): `output` as `[stream, text]` pairs, the last 16 KiB cut at a line boundary, with `cut: true`; `error` as the bridge sent it (message at most 4 KiB, at most 100 frames, `text` for Copy and Export); the whole file at most 24 KiB, and up to 8 KiB more with `replies` (T-11357: what a failed run's web requests were answered); none for `deferred`, `busy` or `oom_guard` | stdout and stderr records exist during the run only |

</div>


   **Row key.** `run_id` is Swift's increasing counter (contract s3), and the contract does not say it survives a relaunch. So each row carries `row`, a UUID, and the detail file is named by it. If Idris makes `run_id` unique across launches, key by that and drop `row`. **Retention:** rows older than 14 × 24 h, and their detail files, are deleted at launch and before each append. Details are kept for the newest 100 rows per widget and older ones are deleted (the row stays, with `d.nokept`). If `log/` passes 24 MiB, the oldest detail files across all widgets are deleted at launch until it is under, rows stay, and those rows also say `d.nokept`. `d.nokept` reads "Only recent runs keep it", true for both the 100-row cut and the 24 MiB trim. Worst case is about 3.4 MiB per widget. A widget's row, its detail file and its `status.json` are written in that order in one hold of that widget's `state.lock` (LaneGuard.swift:203's rule); `runs.jsonl` is per widget because one shared file would sit under many locks. Console runs write rows to `log/console.jsonl` and are **not listed in Activity**. **Ruled (Ines, ADR-007 chair line 2026-11-02 5:15 PM, T-1138):** yes; the new keys and the per-widget log layout are accepted, Swift writes every key, and the detail kept is what this table says. The refusal path is gone, and the screen may claim each run's stdout, stderr and traceback for 14 days.

   **12.9 1.1, so the build leaves room.** When L5 ships, s3.3's banner sits above the strip, and its "Clear {n} failed runs" replaces `act.open` as the second action under it. Its rows read `failed.jsonl`. The route and the Failed filter do not change.

   **12.10 Accessibility.**
   - **VoiceOver order:** Back, title, Export; the strip as one element ("Failing since 3:58 PM. ValueError, line 13."); the primary button; the filter (the system segmented control); the 14-day note; then for each day its header (trait `.isHeader`, so the rotor's Headings jumps by day) and its rows; Clear Activity last.
   - **A row is one element.** Label: "4:40 PM. Failed. ValueError, line 13." for a failed run, "Finished" or the not-failed reason otherwise. Value: trigger and duration ("When [appname] opened, 0.06 seconds"). Hint: "Opens the run." The glyph is hidden; its meaning is in the label. The lane chip, when shown, joins the value.
   - **Detail order:** the header, each fact as one element (label and value), the output as one text view the reader can move through by line, then the traceback card in s3's order and its two buttons.
   - **Dynamic Type to AX5** (frames 11 and 12, iPad frame 4): from AX1 the filter is a menu button (`f.menu`), a row stacks time over reason over trigger and duration, glyphs grow with the text, buttons wrap and go full width, facts stack, and console text clamps at 32 pt (s2). The nav title and the share button do not scale; they use the Large Content Viewer.
   - **Colour:** no state is told by colour alone. Glyph shape and the reason word carry it, and a failed row reads apart from a waited one in grey. Contrast is measured in QA above; Increase Contrast uses the tokens' 7:1 pairs.
   - **Motion:** only the system push and sheet, so Reduce Motion needs nothing of ours.

   **12.11 What T-0048 shows in the Simulator** (its done condition, for this screen): iPhone and iPad, light and dark: All while failing; Failed from the badge route; a failed run's detail; a finished run with output; working; Failed with none; no runs; the share sheet; the Clear alert; AX5 list and detail. Plus one row of each outcome in 12.4 that a fixture can make (`ok`, `error`, `timeout`, `NoTree`, `deferred` at least).

   **12.12 Strings** (from `draw_activity.py --strings`; `[appname]` is `CFBundleName`, read at run time; until T-4182 it was `CFBundleDisplayName`, which is "&" since T-10553): *2026-11-17 (T-4671):* this table is sample 2 of the approved voice (s2.2); every string is cleared, approved 2026-11-16. The DRAFT column is the script's and is out of date. *2026-12-22 (T-11356):* `note` is now the app's own sentence (`pywidget/ios/Shared/RunLog/ActivityList.swift:323-325`, T-10101 and T-11357). The old one said the runs are never sent anywhere, which stopped being true when Edit with AI could read a run. The drawn frames were not redrawn and still show the old sentence; the new one is longer, so check its lines when they are.


<div class="tbl" role="region" tabindex="0" aria-label="Table 26: import shared, scrolls sideways" style="--tw:989px" markdown="1">

   | ID | String (DRAFT) | Where | C51 |
   |---|---|---|---|
   | `nav.title` | Activity | nav title; the back button carries the widget's file name | DRAFT |
   | `nav.export` | Export | accessibility label of the share button, top right; opens the share sheet | DRAFT |
   | `menu.activity` | Activity | row in the widget editor's ⋯ menu and in a Widget row's long-press menu | DRAFT |
   | `note` | Runs from the last 14 days, kept on this [device]. If you use Edit with AI on this widget's project, Claude can read them, Button taps included, without asking first. What it reads goes to Anthropic with your key. For a failed run, that includes what it printed and the start of what websites answered. | under the filter; [device] is iPhone or iPad | DRAFT |
   | `f.all` | All | filter | DRAFT |
   | `f.failed` | Failed | filter; the count follows in the segment, e.g. Failed 5 | DRAFT |
   | `f.menu` | Showing: [view] | the filter at AX1 and up (menu button), as s5.11's f.menu | DRAFT |
   | `st.ok` | Working | status strip word; detail st.ok.d | DRAFT |
   | `st.ok.d` | Last run [time] | status strip detail | DRAFT |
   | `st.fail` | Failing | status strip word, status.danger; detail st.fail.d | DRAFT |
   | `st.fail.d` | since [time] · [Error], line [n] | status strip detail; [time] is failing_since | DRAFT |
   | `st.big` | Too big to draw | status strip word, status.warning (state-spec s3.1) | DRAFT |
   | `st.big.d` | The script ran fine · [time] | status strip detail | DRAFT |
   | `st.none` | Not run yet | status strip word, text.secondary | DRAFT |
   | `st.gone` | File not found | appended to the strip detail when the widget's file is gone; the primary button hides | DRAFT |
   | `act.open` | Open [file] at Line [n] | primary button while failing (one primary per screen) | DRAFT |
   | `act.open.big` | Open [file] | primary button in the too-big state; there is no line | DRAFT |
   | `day.today` | Today | day header | DRAFT |
   | `day.yday` | Yesterday | day header; older days are the short date, e.g. Fri, Oct 30 | DRAFT |
   | `o.ok` | Finished | row reason, outcome ok | DRAFT |
   | `o.error` | [Error], line [n] | row reason, outcome error (no line known: [Error] alone) | DRAFT |
   | `o.notree` | No widget drawn | row reason, error type NoTree (the script ended or exited 0 before it built its widget) | DRAFT |
   | `o.schema` | View could not be read | row reason, error type schema_error (the tree failed the schema) | DRAFT |
   | `o.internal` | Internal error | row reason, error type InternalError | DRAFT |
   | `o.nostart` | Could not start | row reason, error with lane_outcome start_failed (ahead of `o.internal`) | DRAFT |
   | `o.timeout` | Took too long | row reason, outcome timeout | DRAFT |
   | `o.stuck` | Would not stop | row reason, outcome stuck | DRAFT |
   | `o.killed` | Closed while it ran | row reason, outcome killed | DRAFT |
   | `o.big` | Too big to draw | row reason, tree_too_large | DRAFT |
   | `o.expired` | Cut short by iOS | row reason, outcome expired (not a failure) | DRAFT |
   | `o.waited` | Waited for the next run | row reason, outcome deferred or busy (not a failure) | DRAFT |
   | `o.tapnorun` | Didn't run | row reason, outcome deferred or busy with trigger widget_action (a tap is never queued; not a failure), and error type TapNotRun (T-11962) | DRAFT (Maren, T-4478 L3) |
   | `o.second` | Not saved | row reason, outcome conflict (not a failure) | DRAFT |
   | `o.lowmem` | Skipped: memory was low | row reason, outcome oom_guard (not a failure) | DRAFT |
   | `t.open` | When [appname] opened | trigger app_foreground (T1) | DRAFT |
   | `t.save` | After a save | trigger editor_save (T1 from the editor's save) | DRAFT |
   | `t.bg` | Background refresh | trigger bg_refresh (T2 only: never written at HEAD, so no frame shows it) | DRAFT |
   | `t.sc` | From Shortcuts | trigger shortcut (T3 Refresh Widgets, T4 Run Script) | DRAFT |
   | `t.tapped` | From a tap | trigger widget_action: a button, a whole widget that runs a function, or a Control (T-11962) | DRAFT |
   | `lane.widget` | In widget | chip on a row that ran in the extension lane; only when the lane flag is on | DRAFT |
   | `clear` | Clear Activity | last row of the list, status.danger | DRAFT |
   | `clear.t` | Clear Activity? | alert title | DRAFT |
   | `clear.m` | Every run of [widget] and its output is deleted from this [device]. The widget keeps what it shows. If Claude read any of them in Edit with AI, that chat keeps its copy and sends it to Anthropic again with each message, until you start a new chat. | alert message | DRAFT |
   | `clear.ok` | Clear | alert, destructive | DRAFT |
   | `clear.no` | Cancel | alert | DRAFT |
   | `empty.t` | No runs yet | empty state title (All) | DRAFT |
   | `empty.b` | Each time [widget] runs, it shows here: when [appname] opens, after a save, when iOS refreshes it, or from Shortcuts. | empty state body; drop 'when iOS refreshes it' from any build without T2 | DRAFT |
   | `emptyf.t` | No failed runs | empty state title (Failed) | DRAFT |
   | `emptyf.b` | None in the last 14 days. | empty state body (Failed) | DRAFT |
   | `d.killed.bg` | iOS closed [appname] in the background. | run detail line under the header, killed with backgrounded (ADR-007 7.2 copy) | DRAFT |
   | `d.killed.mem` | Closed while it ran, possibly out of memory. | run detail line, killed without backgrounded (ADR-007 7.2 copy) | DRAFT |
   | `d.big` | Its view is more than a widget can hold in memory. The script ran fine. | run detail line, tree_too_large (state-spec s3.1) | DRAFT |
   | `d.changed` | This file changed since the run. | shown with Go to Line when the file is newer than the run (contract s8) | DRAFT |
   | `d.title` | [day], [time] | run detail nav title, e.g. Today, 4:40 PM | DRAFT |
   | `d.failed` | Failed | run detail, word under the reason for a failed run | DRAFT |
   | `d.by` | Started by | run detail fact | DRAFT |
   | `d.took` | Took | run detail fact; seconds, two decimals under 1 s, one above | DRAFT |
   | `d.where` | Ran in | run detail fact: [appname], or The widget (lane) | DRAFT |
   | `d.where.w` | The widget | value of Ran in for an extension-lane run | DRAFT |
   | `d.mem` | Memory peak | run detail fact, MB; hidden when unknown | DRAFT |
   | `d.out` | Output | run detail section; stdout and stderr in write order | DRAFT |
   | `d.noout` | Nothing was printed. | run detail, Output section, empty | DRAFT |
   | `d.cut` | Output cut to its last 16 KB. | run detail, first line of a cut output | DRAFT |
   | `d.nokept` | Output no longer kept. Only recent runs keep it. | run detail, Output section, for an older row | DRAFT |
   | `d.tb` | Traceback | run detail section | DRAFT |
   | `d.yours` | Your code · innermost first | traceback card label, as the s3 traceback card | DRAFT |
   | `d.lib` | [n] frames in the standard library | folded row when every folded frame is stdlib; expands on tap (12.5.1) | DRAFT |
   | `d.lib.one` | 1 frame in the standard library | d.lib, plural one | DRAFT |
   | `d.lib.pkg` | [n] frames in packages | folded row when every folded frame is site-packages (12.5.1) | DRAFT |
   | `d.lib.pkg.one` | 1 frame in a package | d.lib.pkg, plural one | DRAFT |
   | `d.lib.own` | [n] frames in [appname] | folded row when every folded frame is bundled (12.5.1) | DRAFT |
   | `d.lib.own.one` | 1 frame in [appname] | d.lib.own, plural one | DRAFT |
   | `d.lib.mix` | [n] frames outside your code | folded row when two or more places hold frames; n is always 2 or more (12.5.1) | DRAFT |
   | `d.lib.eg` | ([function], [file]) | after the folded row's label: the innermost folded frame, file as its last path part | DRAFT |
   | `d.lib.hint` | Shows them. | VoiceOver hint of the folded row | DRAFT |
   | `d.lib.hint.one` | Shows it. | d.lib.hint, plural one | DRAFT |
   | `d.rep` | × [n] | after file and line on a user-frame row when repeats is 2 or more (12.5.1) | DRAFT |
   | `d.rep.ax` | Repeated [n] times in a row. | VoiceOver, appended to that row's label; n is always 2 or more | DRAFT |
   | `d.omit` | [n] frames from the middle not kept | last line of the frame list when Folded.omitted is 1 or more (12.5.1) | DRAFT |
   | `d.omit.one` | 1 frame from the middle not kept | d.omit, plural one | DRAFT |
   | `d.start` | Start here | tag on the innermost user frame | DRAFT |
   | `d.goto` | Go to Line [n] | run detail primary | DRAFT |
   | `d.copy` | Copy | run detail; copies the traceback text | DRAFT |
   | `x.file` | [widget]-activity-[date].txt | export file name; with Failed on: [widget]-failed-runs-[date].txt | DRAFT |
   | `x.run` | [widget]-run-[date]-[hhmm].txt | file name when one run is exported from its detail | DRAFT |
   | `a11y.row` | [time]. [state]. [reason]. | VoiceOver label of a row; [state] is Failed for a failed run, left out otherwise | DRAFT |
   | `a11y.hint` | Opens the run. | VoiceOver hint of a row | DRAFT |
   | `x.kind` | Plain Text · [size] | share sheet header line (system) | DRAFT |
   | `t.sys` | When iOS updated it | trigger system: iOS asked the widget for a new picture (the in-widget runs) | DRAFT |
   | `t.draw` | While drawing | line 2 of a tree_too_large row, which carries no trigger; Started by hides | DRAFT |
   | `st.mem` | Skipped | status strip word, status.warning, while status.json badges from oom_guard (T-1714) | DRAFT |
   | `st.mem.d` | Not enough memory since [time] | status strip detail; [time] is oom_guard_since | DRAFT |
   | `o.moved` | Moved to [appname] | row reason, oom_guard with lane_outcome demoted (not a failure) | DRAFT |
   | `d.noran` | Nothing ran, so nothing was printed. | run detail, Output section, for deferred, busy and oom_guard | DRAFT |
   | `d.wait.time` | Too little time was left in this update. It runs at the next one. | deferred, lane_outcome late, reason no_time | DRAFT |
   | `d.wait.turn` | Another widget had waited longer, so it went first. | deferred, lane_outcome late, reason gave_way | DRAFT |
   | `d.wait.stop` | Another widget would not stop, so this one waits for the next update. | deferred, lane_outcome closed | DRAFT |
   | `d.wait.run` | You pressed Run, so your run went first. This one runs again after it. | deferred, trigger editor_save (T-1681: a save run a Run stopped) | DRAFT |
   | `d.wait.busy` | Another run was still going. This one waits for the next update. | busy | DRAFT |
   | `d.mem.skip` | There was not enough free memory to run it safely. The widget kept its last picture. | oom_guard, lane_outcome oom_guard | DRAFT |
   | `d.moved.mem` | Not enough memory, twice. It runs in [appname] from now on, where there is more room. | oom_guard, lane_outcome demoted, reason refused | DRAFT |
   | `d.moved.kill` | Its last run never finished. It runs in [appname] from now on. | killed, lane_outcome demoted, reason marker | DRAFT |
   | `d.nostart` | Python could not start in the widget, so your script did not run. The widget kept its last picture; opening [appname] updates it. | error, lane_outcome start_failed | DRAFT |
   | `d.late.show` | This finished after the widget had to show a picture. The new one shows at the next update. | any row with lane_outcome deadline | DRAFT |
   | `d.tap.busy` | Another run was still going. Tap again. | busy, trigger widget_action (this and the d.tap rows below: T-11962, the run detail's line under the header) | DRAFT |
   | `d.tap.closed` | A run in the widget would not stop, so the widget had to start again. Tap again. | busy, trigger widget_action, lane_outcome closed | DRAFT |
   | `d.tap.moved` | This widget runs in [appname] now, and the button had not been drawn again yet. Tap again. | deferred, trigger widget_action; TapNotRun, reason `not in the widget lane` | DRAFT |
   | `d.tap.mem` | There was not enough free memory to run it safely. Tap again. | oom_guard, trigger widget_action | DRAFT |
   | `d.tap.changed` | This button changed after the widget was last drawn. It's up to date now, so tap it again. | TapNotRun, reason `changed since drawn` | DRAFT |
   | `d.tap.gone` | “[function]” isn't in this widget's script any more. Choose another in the widget's settings. | TapNotRun, reason `not declared: [function]` (N2's words) | DRAFT |
   | `d.tap.unsaved` | The tap could not be saved just then. Tap again. | TapNotRun, reason `state not saved:` with conflict, stateLockTimeout or writeFailed; `no snapshot: stateLockTimeout` | DRAFT |
   | `d.tap.full` | This widget's saved values are full, so the tap was not saved. | TapNotRun, reason `state not saved: tooLarge` | DRAFT |
   | `d.tap.unread` | This widget's saved values could not be read, so the tap was not saved. | TapNotRun, a reason that ends `unreadable` or `notAnObject` | DRAFT |
   | `d.tap.stopped` | iOS stopped this tap before it ran. Tap again. | TapNotRun, reason `cancelled` | DRAFT |
   | `d.tap.second` | Another change was saved while this ran, so this one was dropped. Tap again. | outcome conflict | DRAFT |
   | `d.tap.other` | [reason] | TapNotRun with any other reason: the row's own words, as written (a Control's `control: …` without its first word) | DRAFT |
   | `d.internal.noend` | [appname] never got word of how this run ended, so it can't say what happened. Run the widget again. | error, InternalError, `internal_reason` `no_end_record` (this and the d.internal rows below: T-14807; also under the export's heading; with trigger `widget_action` the ending is "Tap again.") | DRAFT |
   | `d.internal.unread` | The run ended, but [appname] couldn't read its result. Run the widget again. | `internal_reason` `unreadable_end_record`; trigger `widget_action`: "Tap again." | DRAFT |
   | `d.internal.nodetail` | The run failed, but [appname] got no details about the error. Run the widget again. | `internal_reason` `error_without_details`; trigger `widget_action`: "Tap again." | DRAFT |
   | `d.internal.fault` | Something went wrong inside [appname] during this run. Run the widget again. | `internal_reason` `internal_fault`; trigger `widget_action`: "Tap again." | DRAFT |
   | `d.internal.unknown` | The run ended in a way this version of [appname] doesn't know. Update [appname] if there is a newer version, then run the widget again. | `internal_reason` `unknown_state`; trigger `widget_action`: "… then tap again." | DRAFT |
   | `lift.t` | Runs in [appname] for now | T-1643 card: under the strip while the widget is moved, and on the row that moved it | DRAFT |
   | `lift.b` | It ran without a problem in [appname]. If it fails in the widget again, it moves back. | T-1643 card body after an ok run in [appname] | DRAFT |
   | `lift.wait` | Once it runs without a problem here, you can try it in the widget again. | T-1643 card body before that ok run; no button | DRAFT |
   | `lift.go` | Try in the widget | T-1643 card button, secondary; the one say-so that lifts the move (sentence case, Maren 2026-12-06, T-5855 L4) | DRAFT |
   | `lift.done.t` | Back in the widget | T-4182 card title after the tap, until the widget has run by itself; then the card goes (Maren 2026-12-23) | DRAFT |
   | `lift.done` | From its next update. | T-1643 card body after the tap; the button hides (Maren 2026-12-23, T-4182) | DRAFT |
   | `lift.no` | It could not move back to the widget. It still updates when [appname] opens. | T-3791 card body when the say-so is refused and nothing changed; the button stays. No retry is promised: an unreadable `.lane-demoted.json` refuses every tap (Maren 2026-12-06, T-5855 L2) | DRAFT |

</div>


   **12.13 C51 and open.** The layout is inside approved item 2; the words go to the Investors with these sheets. *Open:* (a) Closed: Ines ruled yes on the ADR-007 7.5 chair line, 2026-11-02 5:15 PM (T-1138; per-widget `log/widgets/<id>/`). (b) Idris: glyph names in 12.4 are recalled, confirm them; the too-big glyph is drawn as a triangle stand-in and ships as s3.1's. (c) Closed: rows are keyed by `row`; `run_id` stays a per-launch counter and is never compared across launches (same chair line). (d) `empty.b` names background refresh; a build without T2 drops that clause.

13. **Examples on iPhone.** **Strings DRAFT C51.** Maren, 2026-11-03 (T-1759), for Idris's T-0811; recovered on main 2026-11-05 from <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> c2a2f112f and redrawn against today's draw_ide.py (same bytes). The 10 bundled examples have an iPad path (s5.11.10's sidebar row) and no iPhone path, so the store page's examples sentence and review-notes demo step 1 fail on an iPhone. Layout and colour stay inside the approved tokens (creative/approved.md item 2); only the words wait on C51. Sheets: `A-examples-phone.png` (A Paper, light, 5 frames), `B-examples-phone.png` (B Studio, dark, the same 5), `A-ax-examples-phone.png` (A light, AX5, 3 frames), drawn by `draw_examples.py`, which imports draw_ide.py's and draw_projects.py's pieces and QA and changes nothing there. The rows are read from the 10 files in `pywidget/examples/` at draw time. **QA** (`qa.json`, rows `A-examples-phone`, `B-examples-phone`, `A-ax-examples-phone`): 13 frames, 0 clipped, 0 truncated, 0 text over text, 0 under 11 pt, 0 contrast fails; 475 text nodes checked, lowest 5.03:1, 3 skipped on B's glass menu. Bytes 292,453 / 295,790 / 182,865, each under 300 KB. Word check over 14 strings: 0 hits for "app".

   **13.1 Where they live: inside the Projects tab, no new tab.** The tab bar is settled (11.2). On iPad the Library rows map to iPhone like this: All to Lock Screen are the filter, Gallery and Console are tabs, and Examples had no home. It gets one in the Projects `NavigationStack`, one screen with three ways in:
   - **(a) A row after the projects** (frame 1). The All view ends with its own inset group holding one row: book tile, `ex.row`, `ex.row.sub`, chevron; it pushes the Examples screen. All view only: Scripts, Widgets and Lock Screen list the person's own parts. With no projects, the empty state keeps its actions and this group sits under them.
   - **(b) The New menu** (frame 2): New Project, Import Project…, a divider, then `ex.menu` with `ex.menu.sub`. It pushes the same screen. This path needs no scrolling, so it is the one the review notes give.
   - **(c) Tour page 4's "Open an example"** (s5.6) pushes the same screen on the Projects tab.

   Not chosen: a fifth filter segment (four already need 13 pt to fit 358 pt, 11.3, and an example is not one of the person's parts); a bare glyph in the nav bar (a stranger has to guess it); a Gallery section (the Gallery holds widgets with previews, s5.9, and if F6 moves T-0191 to 1.1 the path goes with it). Apple's pattern throughout: a `List` row that pushes inside the tab's stack, and a `Menu` with a `Section` divider. Back returns to Projects with the filter as it was.

   **13.2 The Examples screen** (frame 3). Pushed, back "Projects". Large title `ex.title`, then `ex.intro` (footnote, secondary). One inset group, one 64 pt row per file in `BundledExamples.names()` order: script tile 38, title (headline), one line (footnote, secondary), chevron. **Title and line come from the example's first docstring line:** the text before the first ": " is the title, the rest is the line with its first letter capitalised. With no colon (`dice_roller.py`) the title is the file name with underscores as spaces, first letter capitalised, and the line is the whole first line. Add `BundledExamples.summary(name) -> (title, line)` and a unit test over all 10. Footer `ex.foot`. No search: 10 rows. Bottom `contentInset` clears the floating tab bar.

   **13.3 An example open** (frames 4 and 5). A row pushes the editor as the iPad path opens an example (`SceneFile` example, `BundledExamples.runSource`, as built): back "Examples", the file name as title, Run, ⋯. Under the nav bar, the `ex.chip` chip and `ex.note`. No file tabs (one file). Run runs the bundle's file while the text is unedited, else the editor's text (as built). The ⋯ menu starts with `ex.save`. **Save as Project** makes a project named after the title (next free name: " 2", " 3"), holding one file with the example's file name and the editor's text, so it sorts as a Script part (11.1). The project's editor replaces the example in the stack. Nothing is written to the bundle. **Back with the text unedited goes straight back. Back after an edit shows a confirmation dialog** (frame 5): `ex.dlg.t`, `ex.dlg.m`, then Save as Project, Discard Changes (destructive), Cancel. An edit is never dropped without asking. Switching tabs keeps the stack, so the text survives that.

   **13.4 Accessibility** (AX5 sheet). Examples row, one element: "Examples, 10 scripts that run as they are", button. An example row, one element: "Tip splitter. Share a bill, tip included, between several people.", button. Tiles are hidden behind the row's label. From AX1 the tiles hide and the lines wrap, and the chip stands above the note. Where the AX5 frame differs from s2 (the Run pill keeps its label; `code_view` draws a hanging indent), the build follows s2: the pill drops its label and code wraps flush left. Reduce Motion: standard push and dialog only. AX5 sizes are draw_run_screen.py's recalled table: T-1443 read AX3 and xxxLarge from Apple, not AX5 (13.7 (c)).

   **13.5 For T-0811.** Identifiers: `examplesRow`, `newMenu.openExample`, `example.<stem>` (for example `example.tip_splitter`), `example.saveAsProject`. UI test on iPhone: Projects tab, New, Open an Example, `example.tip_splitter`, Run; the console shows the first `input()` prompt ("Bill amount:"). Unit test: `summary` over the 10 files. iPad is unchanged: the sidebar's Examples row (11.10) shows this screen in the content column. Review-notes demo step 1 then reads "iPhone: Projects > New > Open an Example > Tip splitter > Run" (T-0811's bracket there). The store page sentence ("10 example scripts to start from") is true on both devices once this lands.

   **13.6 Strings** (`draw_examples.py --strings`). Every one is DRAFT C51.


<div class="tbl" role="region" tabindex="0" aria-label="Table 27: import shared, scrolls sideways" style="--tw:825px" markdown="1">

   | ID | String (DRAFT) | Where | C51 |
   |---|---|---|---|
   | `ex.row` | Examples | Projects tab, All view: the one row of the group after the projects | DRAFT |
   | `ex.row.sub` | [n] scripts that run as they are | the row's second line; [n] is the bundle's count | DRAFT |
   | `ex.menu` | Open an Example | New menu, last row, after a divider (replaces s5.11.3's 'Start from an Example') | DRAFT |
   | `ex.menu.sub` | [n] scripts | New menu row subtitle | DRAFT |
   | `ex.title` | Examples | screen title, pushed on the Projects stack | DRAFT |
   | `ex.intro` | Scripts that come with pywidget. Open one to read it and run it. | Examples screen, the line under the title | DRAFT |
   | `ex.foot` | Change one as much as you like. To keep your changes, save it as a project. | Examples screen, footer of the list | DRAFT |
   | `ex.chip` | Example | editor, chip under the nav bar | DRAFT |
   | `ex.note` | Changes are not kept unless you save it as a project. | editor, the line beside the chip | DRAFT |
   | `ex.save` | Save as Project | editor ⋯ menu, first row; the dialog's first button | DRAFT |
   | `ex.dlg.t` | Keep your changes? | dialog on Back from an edited example | DRAFT |
   | `ex.dlg.m` | [file] is an example, so your edits are not saved on their own. | dialog message | DRAFT |
   | `ex.discard` | Discard Changes | dialog, destructive | DRAFT |
   | `ex.cancel` | Cancel | dialog | DRAFT |

</div>


   **13.7 C51 and open.** The layout is inside approved item 2; the words go to the Investors with these sheets. *Open:* (a) Idris: check what the iPad window does today when an edited example closes; if it drops the edit, 13.3's dialog applies there too. (b) The review notes and store page brackets are filled when T-0811 lands, not before. (c) Read the AX5 column from the same typography.md copy T-1443 used and redraw the AX sheet if it differs; the Simulator wins either way. (d) The examples' own docstrings make two weak rows: Dice roller repeats its title in its line, and Text cleaner's line says "chat app" (the word check covers our strings, not the bundle's). Rewording those docstrings is a runtime edit, not this spec's.

## 6. Open

- ~~AX3 and xxxLarge sizes are recalled, not read from Apple.~~ Closed 2026-11-04 (T-1443): read from Apple's typography.md (`research/inbound/apple/developer.apple.com/design_human-interface-guidelines_typography.md-ac22ffc4.html`); three AX3 title sizes and eight leadings corrected, sheets redrawn (s2).
- iOS 26 alert, sheet and tab bar shapes are drawn as I understand them; the system draws the real ones and wins.
- Copy uses the working name "pywidget"; the name is the Investors' call.
- Direction A or B: the Investors' pick (C51). Nothing here ships until it is approved.
{% endraw %}

</div>
