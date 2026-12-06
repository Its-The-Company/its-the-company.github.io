---
layout: "default"
title: "The Builder&#x27;s second layout, drawn (T-7445)"
section: "documents"
description: "What this answers. an Investor wrote a comment on #325 (c7450315202, 9:56 PM ET on 12-05). Its items 2 to 8 change the Builder, and item 2 says &quot;Make mockups before implementing.&quot; Each frame below names the item it\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/builder-layout-2.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 45 · Sat Dec 5</span><span><code>pywidget/docs/design/builder-layout-2.md</code></span></div><h1>The Builder's second layout, drawn (T-7445)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-05, redrawn from 10:55 PM ET (by `date`). Part of T-4477, the Builder.

**What this answers.** an Investor wrote a comment on #325 (c7450315202, 9:56 PM ET on 12-05). Its items 2 to 8 change the Builder, and item 2 says "Make mockups before implementing." Each frame below names the item it answers. Item 1 (Claude's edits apply without a Keep step, T-7444) has no screen of its own. The chat frames are drawn with it already in place.

**How the frames are made.** There are 17 SVG frames in `builder-layout-2/`: 16 iPhone frames at 390 x 844 pt (the iPhone 17e's class of screen) and one 11-inch iPad frame in landscape (1180 x 820 pt). `builder-layout-2/draw.py` writes them in plain Python, as geometry and text. No image model was used, nothing was downloaded or traced, and the type uses system font names only (SF Pro, New York, SF Mono). The icons are stand-in paths. The build uses the SF Symbol named in the decisions below. Evan's three screenshots (`research/inbound/325/20261206T025557-*.png`) were read only to see today's Builder.

- `python3 draw.py` writes the frames.
- `python3 draw.py --check` exits 1 unless every frame meets all of these:
  - it is well-formed SVG with a width, height and viewBox;
  - it matches the script's output byte for byte;
  - it embeds and links nothing;
  - it names only the three system font stacks;
  - every text colour drawn reaches 4.5:1 on its ground. The lowest is 5.34:1, tertiary grey on white in the light frame.

**The look.** These are the app's approved default look, Swiss (`creative/approved.md` item 10), with the values in [`swiss-tokens.md`](swiss-tokens.html) 2.1: signal red, and Studio's black and greys in dark mode. Dark mode is drawn because Evan uses it, and frame 02 is also drawn in light. The widget on the stage is Evan's kind of widget, a word of the day, in the person's own theme (Paper, [`themes.md`](themes.html)). No colour, face or component here is new.

## Frames

### 1. Setup is the default, and an Edit button replaces the tabs (item 2)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. Setup is the default, and an Edit button replaces the tabs (item 2), scrolls sideways" data-n="1 2 3" style="--tw:233px" markdown="1">

| 01 Setup (default) | 02 Editing | 03 Discard with changes |
|---|---|---|
|  |  |  |

</div>


**Why.** Evan asked for "an edit icon" in place of the Setup and Edit tabs, with Save or Discard to go back. The Builder now opens on Setup, which shows the widget, its size and its settings (today's Setup tab). The pencil switches the same screen into editing. Setup settings are still saved as they change. Editing is a draft: Save keeps it, Discard drops it, and both return to Setup. The app's tab bar is hidden inside the Builder, because today it covers the end of the list (Evan's first screenshot).



### 2. Theme behind a small Theme button, with Custom (item 4)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. Theme behind a small Theme button, with Custom (item 4), scrolls sideways" data-n="1 2" style="--tw:160px" markdown="1">

| 04 Theme popover, Custom | 05 Choosing Studio while Custom |
|---|---|
|  |  |

</div>


**Why.** Evan asked for the panel to sit behind "a small Theme icon", and he suggested that any change should make the theme **Custom**. We agree with Custom. Today, picking a theme on a widget with its own values changes nothing on screen, because the widget's own values win. Now:

- Any theme value that differs from the theme it started from makes the choice **Custom**. Its line names that theme and how many values changed. Each changed value is marked with a dot.
- Picking Paper, Studio or No theme when there are changes asks one line first ("Clear your 2 changes and use Studio?"). **Use Studio** applies Studio in full, so the Custom row goes and no value is marked. Undo brings the changes back.
- With no changes, a pick applies at once.
- **Reset** goes back to the theme it started from, which is the same as picking that theme.
- A layer's own colour (for example the tab's "own colour") belongs to that layer. It isn't a theme value and never makes the theme Custom.

### 3. Layers that say what they are, under a pinned preview, for the chosen size only (items 3 and 5)


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3. Layers that say what they are, under a pinned preview, for the chosen size…, scrolls sideways" data-n="1 2" style="--tw:146px" markdown="1">

| 02 The list's top | 06 Scrolled to the end |
|---|---|
|  |  |

</div>


**Why.** Evan said: "it isn't clear which one is what type." Every row now starts with its type as an icon and a word, then the person's own name for it: "Text: Word of the day", "Value: definition". A detail line under it says what is set ("From word_of_day · serif, bold"). Nesting is shown three ways:

- children are indented 20 pt per level;
- each container's tile has a guide line down to its last child;
- a container has a disclosure chevron that folds its children, and its detail line counts them ("4 inside").

**Pinned.** The stage and the tool row stay at the top while editing, and only the list scrolls under the hairline (item 5).

**Size (item 3).** The list shows only the layers that draw at the size chosen in the tool row. The header counts the rest ("2 hidden"), and a note at the end names them and says to choose the other size. On Medium, a layer that shows only at Medium carries a "Medium only" tag (frame 13).

### 4. Settings open in the layer's own row, with Advanced (item 5)



**Why.** Evan asked that "clicking a layer should expand all edit options within the same panel as that layer", with "Advanced options… behind an Advanced options link". Tapping a row opens it in place: the row becomes a ringed card, and its piece is ringed on the stage. Nothing opens above the list. Only one row is open at a time. Tapping the open row's head, or another row, closes it. **Advanced** is closed by default. It holds the point-exact **Size** (W, H), **Place** (X, Y from where the layout puts the layer, with "Back to layout") and **Shows at** (the sizes it draws at, which is what item 3's list reads). Once opened, it stays open for the rest of the editing session.

### 5. Keep Proportions on the preview, and pinch to zoom (item 5)



**Why.** Evan asked for Keep Proportions "within the widget preview when a layer item is selected", and for pinch zoom "for more precise positioning". When a piece is chosen, a round **lock** sits beside its top-right handle. It is filled red when on, and an outlined grey open lock when off (frame 13). While it is on, a corner drag keeps the shape. During a drag, the size shows under the piece in points. Two fingers zoom the stage from 100% to 400%. The chip shows the zoom level, and **<span title="Whether we may and can build it: our rules and banned areas, and a first version Idris can finish by Day 22. A subject off the Investors&#x27; list is noted, not dropped.">Fit</span>** (or a double tap on empty stage) goes back to 100%. At any zoom, a drag moves or resizes in whole points, and one finger on empty stage pans. The zoom resets when editing ends. The "Pinch" hint shows the first time only.

### 6. A text layer's words and data together; a Button's action (item 8)


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 6. A text layer&#x27;s words and data together; a Button&#x27;s action (item 8), scrolls sideways" data-n="2" style="--tw:400px" markdown="1">

| 09 Words and data in one field | 10 A Button's action |
|---|---|
| ![The "Text: Word of the day" row open: Content field "Today: [word]" with a data chip and the caret after it; a "+ Data" button; a menu "Data from widget.py", word_of_day(), with word (checked, petrichor), phonetic, part_of_speech, definition and their current values; the tab on the widget reads "TODAY: PETRICHOR"](builder-layout-2/09-text-data.svg) |  |

</div>


**Why.** Evan asked: "it should be more clear how to edit the exact string, or select a value from a data function, OR a combination of the two."

**Text content.** A Text's **Content** is one field. Typed words stay as they are. **+ Data** inserts a value chip at the caret, chosen from a menu of the project's data functions and their values, each shown with what it holds now. A chip moves and deletes like one character. The widget redraws with the real value as you type. A Value layer (one value, with its number format and unit) stays as it is. Its **Shows** field holds one chip (frame 07).

**Button action.** A Button's **When pressed** lists the ready-made actions first, with where each runs, as built today (`BUTTON_ACTIONS`: Refresh, Open PyWidget). Under them, **Your functions** lists the functions in the project's Python that a button can run. A function runs in the widget, and then the widget draws again. See the first open question.

### 7. Edit with AI at the bottom, as a chat over the Builder (items 6, 7 and 1)


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 7. Edit with AI at the bottom, as a chat over the Builder (items 6, 7 and 1), scrolls sideways" data-n="1 2" style="--tw:139px" markdown="1">

| 11 Chat open | 12 Minimized |
|---|---|
|  |  |

</div>


**Why.** Evan asked for the button "always on the bottom part of the Builder", for the chat to "pop up directly on the builder" and be minimized, and for it to look like "a simple chat conversation… with a text field, send button, and option to add files/select model". He also asked that diffs be "clickable/expandable, and not open by default, simply displaying only the amount of lines changed".

- **Edit with AI** is a full-width button at the bottom, on Setup and in editing.
- It opens a sheet over the lower part of the Builder. The stage stays visible and live above it, so each change shows on the widget at once. Dragging the sheet up gives it the whole screen.
- The chevron, or a drag down, minimizes the chat to a bar in the button's place. The bar shows the last thing Claude did, or "Working…". A tap restores the chat.
- The chat is the project's one saved session, with no project picker and no key settings (item 7, T-7452). With no key set, the sheet says so in one line and links to Settings.
- Each change is a closed card per file: the file name, then **+added −removed**. A tap opens its lines.
- Changes apply as they are made (item 1), so there is no Keep button, and **Undo this change** takes one back.
- In editing, Claude's changes join the draft: Save keeps them and Discard drops them, with the rest. On Setup they are saved as they are made.

### 8. iPad



**Why.** It is the same Builder, side by side. The stage and its tools are pinned on the left, and the list scrolls on the right with rows opening in place. Edit with AI sits at the bottom of the left side, and its chat opens over the right side, so the widget is never covered.

### 9. Resizable preview: usual, expanded and folded, with the views under it (T-7464)

Added 2026-12-05, from 11:24 PM ET (by `date`). This answers an Investor on #325 (c7451334235, 11:14 PM ET): "the ability to resize the preview screen, both to expand it (for easier resizing/moving editing), and to collapse it (for easier layer editing, and code editing (if the IDE is going to be fully integrated into the builder to be a combined view))".


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 9. Resizable preview: usual, expanded and folded, with the views under it…, scrolls sideways" data-n="1 2 3" style="--tw:212px" markdown="1">

| 14 Usual | 15 Expanded, while dragging | 16 Folded |
|---|---|---|
|  |  |  |

</div>


**Why.** Evan asked for the preview to grow for moving and resizing pieces, and to shrink for editing layers and code. There is one control for both: a **size handle** under the tool row. It is a 36 x 5 pt grabber in a 44 pt tall target, between the pinned preview and what scrolls under it. Drag it down to expand the preview and up to fold it. When it is let go, it settles at the nearest of three sizes:

- **Usual** (frame 14) is the stage at 190 pt, as in frames 02 to 12. Every editing session starts here.
- **Expanded** (frame 15) grows the stage to leave room for the tool row, the handle, the views and about two rows of the list. That is 460 pt on this iPhone. Fit, the zoom that fills the stage, follows the stage's size: a Small widget draws at 200% here, which is the precise work frame 08 does by pinching. Pinch still zooms from there (100 to 400%), and Fit goes back to the stage's fill. The tool row moves down with the stage, so size, Undo, Redo, Theme and Add stay in reach.
- **Folded** (frame 16) is one line, 54 pt: the widget small, its name, its size and what is chosen, with Undo and Redo. A tap on the line opens it to Usual. The size control, Theme and Add need the widget in view, so they come back with it. The list gets the height. The hidden-layers note says to open the preview to choose Medium.

**The handle's states:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 9. Resizable preview: usual, expanded and folded, with the views under it…, scrolls sideways" style="--tw:540px" markdown="1">

| State | Drawn as |
|---|---|
| At rest | the grey grabber (`lineStrong`), frames 14 and 16 |
| While dragged | red (the accent) and 48 pt wide, with a chip naming the size it will settle at, frame 15 |
| VoiceOver and Switch Control | one adjustable element, "Preview size, Usual", whose swipe up and down step through Folded, Usual and Expanded, with the actions Fold, Usual and Expand; it is never drag-only |

</div>


A double tap on the handle toggles between Folded and Usual. With Reduce Motion, the size changes without the slide.

**The views under it.** The handle sits between the tool row and a view picker, **Layers \| Code \| AI**. This is T-7463's proposal ([`pywidget/docs/research/builder-code-view.md`](builder-code-view.html), frame 01), drawn here so the three sizes are seen with it. Whether the code editor sits inside the Builder, and whether AI becomes a view (in which case the bottom Edit with AI button of frames 01 to 12 goes), is the Investors' call. These frames draw it as an option, and the question is asked on #325. If the answer is no, the picker goes and the handle sits on the hairline above the list, with nothing else changed. The folded preview while typing code is T-7463's frame 03:



**The size is kept for the editing session.** Leaving editing (Save or Discard) brings back Usual next time. On iPhone, the preview folds by itself while the keyboard is up in the Code view (T-7463), and it comes back when the keyboard goes, unless the person folded it.

**iPad.** The preview is a column (frame 13), so the handle is the divider between the columns (T-7463's frame 07). Dragging it widens or narrows the preview, and dragging it to the edge folds the preview to one line at the column's top.

## Decisions for the builders

Identifiers marked *new* are proposals. The others exist today and keep their names. SF Symbols are Maren's picks, and Idris confirms each one at build time.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: Decisions for the builders, scrolls sideways" style="--tw:1152px" markdown="1">

| Control | Identifier | Symbol | States |
|---|---|---|---|
| Edit (Setup's top right) | `builder.edit` *new* | `pencil` | shown on Setup; hidden in editing; with a Pro-locked copy, asks for Pro as today's Edit tab does |
| Save | `builder.save` *new* | none (filled pill) | enabled always in editing; keeps the draft, returns to Setup |
| Discard | `builder.discard` *new* | none (text) | with no changes: returns at once; with changes: action sheet `builder.discard.confirm` *new* ("Discard Changes", "Keep Editing") |
| Size control | `builder.size` | none | Small, Medium; on Setup under the stage, in editing in the tool row |
| Undo, Redo | `builder.undo`, `builder.redo` | `arrow.uturn.backward`, `arrow.uturn.forward` | one history per editing session, Edit to Save or Discard; dimmed when empty |
| Theme button | `builder.themeButton` *new* | `paintpalette` | opens popover `builder.themePanel` (kept); filled circle while open |
| Theme choices | `builder.theme.paper`, `.studio`, `.none` *new* (replace the segmented `builder.theme`) | none | chosen, not chosen; while Custom, a pick shows `builder.theme.confirm` *new* |
| Custom row | `builder.theme.custom` *new*, Reset `builder.theme.reset` *new* | `checkmark` | shown only when a theme value differs |
| Theme values | `builder.theme.values` (kept), rows `builder.theme.<value>` (kept) | `chevron.right` | changed: a red dot and primary text; unchanged: secondary text |
| Add | `builder.add` | `plus` | as today |
| Layers list | `builder.layers` | | pinned stage above; lists the chosen size's layers only; header count `builder.layers.hidden` *new*; end note names the hidden ones |
| Layer row | `builder.layer.<kind>.<nth>` | the block's palette icon, from `catalog.py` `ICONS` (one source for palette and list; the frames' tiles are stand-ins). The type word is the block's `label`, except Divider, which reads "Line" | closed, chosen (grey fill), open (ringed card); one open at a time; VoiceOver reads "Text, Word of the day, Serif, bold" |
| Fold a container | `builder.layer.<kind>.<nth>.fold` *new* | `chevron.down` / `chevron.right` | open, folded |
| Size-only tag | none | none | "Small only" or "Medium only", on a layer that draws at one size; seen only at that size, since the other size doesn't list it |
| Advanced | `builder.layer.advanced` *new* | `chevron.down` / `chevron.up` | closed by default; stays open for the session |
| Size, Place fields | `builder.style.width`, `.height`, `.x`, `.y` (kept) | | whole points; Back to layout `builder.style.unplace` (kept) |
| Shows at | `builder.style.showsAt.<size>` *new* | `checkmark` | at least one size stays on |
| Keep proportions lock | `builder.style.keepRatio` (kept, moved onto the stage) | `lock.fill` on, `lock.open` off | beside the top-right handle; below the piece when the piece is at the stage's top |
| Resize handles | `builder.handle.<corner>` (kept) | | four corners; size readout during a drag |
| Zoom chip | `builder.zoom` *new*, Fit `builder.zoom.fit` *new* | `arrow.counterclockwise` | 100–400%; hidden at 100%; resets when editing ends |
| Text content | `builder.text.content` *new* | | words and value chips; caret; 1 line, wraps |
| + Data | `builder.text.addData` *new* | `plus` | menu of data functions and their values, each with its current value; disabled with a note when the project has no data function |
| Value chip | `builder.text.chip.<n>` *new* | `curlybraces` | one character for moving and deleting; reads "value: word" |
| Button action | `builder.button.action.<action>` (kept), functions `builder.button.action.fn.<name>` *new* | `arrow.clockwise`, `arrow.up.forward.app`, `function` | one chosen, with a checkmark |
| Edit with AI | `builder.aiedit` (kept, moved to the bottom) | `sparkles` | button, chat open (sheet), minimized (bar `builder.aiedit.bar` *new*); without Pro: the Pro tag and the Pro screen, as today |
| Chat minimize | `builder.aiedit.minimize` *new* | `chevron.down` | |
| Composer | `builder.aiedit.field`, `.send`, `.attach`, `.model` *new* | `arrow.up`, `plus`, `chevron.down` | Send is dimmed when the field is empty; the model menu lists the setting's models (`AIEditModel`) |
| Change card | `builder.aiedit.change.<file>` *new* | `doc` | closed (file, +n −n), open (its lines); Undo this change |
| Preview size handle | `builder.preview.size` *new* | none (a grabber) | at rest grey; dragged red and wider with a chip ("Folded", "Usual", "Expanded"); adjustable for VoiceOver, with Fold, Usual and Expand; a double tap toggles Folded and Usual (section 9) |
| Folded preview line | `builder.preview.folded` *new* | `arrow.uturn.backward`, `arrow.uturn.forward` | the widget small, its name, size and choice; a tap opens it to Usual; reads the widget's spoken words |
| Views | `builder.views` *new*, `.layers`, `.code`, `.ai` | none (segmented) | an option until the Investors answer (section 9); Layers chosen when editing starts |

</div>


Two rules hold across all of these:

- **Saving.** Setup saves as it changes, as it does today. Editing holds a draft from Edit to Save or Discard (and T-7105 decision 3's Undo limit goes).
- **Pinned preview.** The stage and tool row are outside the scroll view. The list, and any open row, scroll under them.

## Open questions (few)

1. **Can a button run one of the person's functions from the widget?** Frame 10 draws it. Today only Refresh and Open PyWidget exist (`BUTTON_ACTIONS`), and the T-6857 actions are still to come. Running a named function in the widget, before it draws again, needs the widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> to call that function. Idris and Pernille should say whether this fits T-7453, or whether it gets its own line and the frame keeps only the ready-made actions until then.
2. **Should a Value layer and a Text layer merge?** With chips, a Text can show a single value. We keep both, because a Value carries a number format and a unit. If the Investors would rather see one "Text" type, the list's type words change and nothing else.

## The board lines that build this

These are on the board already, from the same comment. Each one builds the frames named here.

- T-7446: the tabs become Edit, Save and Discard (frames 01 to 03).
- T-7447: only the chosen size's layers (frames 02, 06).
- T-7448: theme behind a Theme button, with Custom (frames 04, 05).
- T-7449: the layer list, pinned preview, settings in the row, Advanced (frames 02, 06, 07).
- T-7450: pinch zoom and Keep proportions on the stage (frame 08).
- T-7451: Edit with AI at the bottom, as a chat over the Builder (frames 11, 12).
- T-7452: the chat as the project's one session, without key settings (frame 11).
- T-7453: words and data in a Text (frame 09); the Button's function action waits on question 1 (frame 10).
- T-7444: changes apply without Keep (frame 11's cards and Undo).

Section 9 (T-7464) changes these waiting lines and adds one:

- T-7449 (the pinned preview over the list): the stage's height is no longer fixed, and the handle sits between the tool row and the list (frames 14 to 16).
- T-7450 (pinch zoom): Fit follows the stage's size, so Expanded's Fit is 200% for a Small widget (frame 15).
- T-7447 (the chosen size's layers): the folded line's note says to open the preview to choose Medium (frame 16).
- T-7451 (Edit with AI at the bottom): it changes only if the Investors choose AI as a view (section 9).
- **New, for the Operator to add:** `[build] Resize the Builder's preview with a handle: usual, expanded and folded` \| Idris with Maren, P1: the size handle and its three sizes, the folded line, and the adjustable element for VoiceOver, as section 9 and frames 14 to 16 draw them, after T-7449 and T-7450. Done when: seen: on the iPhone 17e Simulator the handle settles at each size, and VoiceOver steps through them.
- The Layers \| Code \| AI views wait for the Investors' answer on #325 (T-7463).

The first drawing of this line (fec27571e0) also put T-7454 to T-7459 on the board, and these cover the same work as T-7446 and T-7448 to T-7451. The Operator should keep one line of each pair. This doc doesn't change the board.
{% endraw %}

</div>
