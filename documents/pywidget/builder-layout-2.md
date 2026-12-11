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
Maren, 2026-12-05, redrawn from 10:55 PM ET (by `date`); finished for the build in T-7470, 2026-12-06 from 12:12 AM ET (section 10). Part of T-4477, the Builder.

**What this answers.** an Investor wrote a comment on #325 (c7450315202, 9:56 PM ET on 12-05). Its items 2 to 8 change the Builder, and item 2 says "Make mockups before implementing." Each frame below names the item it answers. Item 1 (Claude's edits apply without a Keep step, T-7444) has no screen of its own. The chat frames are drawn with it already in place.

**How the frames are made.** There are 40 SVG frames in `builder-layout-2/`: 35 iPhone frames at 390 x 844 pt (the iPhone 17e's class of screen), four tall iPhone frames 390 pt wide that show an open row at its full length (26, 28, 29 and 37; on the phone the list scrolls), and one 11-inch iPad frame in landscape (1180 x 820 pt); and one diagram for `documents/app/builder-blocks.md` (section 11). `builder-layout-2/draw.py` writes them in plain Python, as geometry and text. No image model was used, nothing was downloaded or traced, and the type uses system font names only (SF Pro, New York, SF Mono). The icons are stand-in paths. The build uses the SF Symbol named in the decisions below. Evan's three screenshots (`research/inbound/325/20261206T025557-*.png`) were read only to see today's Builder.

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


Since T-7470 every editing frame draws the size handle (section 9) and the **Layers \| Code** picker under the tool row, as Evan's answers on #325 (c7451628921) decided; the list starts under them.

**Why.** Evan asked for "an edit icon" in place of the Setup and Edit tabs, with Save or Discard to go back. The Builder now opens on Setup, which shows the widget, its size and its settings (today's Setup tab). The pencil switches the same screen into editing. Setup settings are still saved as they change. Editing is a draft: Save keeps it, Discard drops it, and both return to Setup. The app's tab bar is hidden inside the Builder, because today it covers the end of the list (Evan's first screenshot).



### 2. Theme behind a small Theme button, with Custom (item 4)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. Theme behind a small Theme button, with Custom (item 4), scrolls sideways" data-n="1 2" style="--tw:160px" markdown="1">

| 04 Theme popover, Custom | 05 Choosing Studio while Custom |
|---|---|
|  |  |

</div>


**Why.** Evan asked for the panel to sit behind "a small Theme icon", and he suggested that any change should make the theme **Custom**. T-7448 built Custom (`documents/app/theme.md`, "Custom, and picking a theme"), and T-7470 redrew these frames in its words:

- Any theme value that differs from the theme makes the choice **Custom**, a fourth swatch, chosen, and the heading reads **Custom (based on Paper)** (*Custom* on No theme). Each changed value is marked with a dot.
- Picking Paper, Studio or No theme on a Custom widget asks first, **Replace your custom colours?**, with **Cancel** and **Replace**. Replace applies the theme in full; one Undo brings the changes back.
- With no changes, a pick applies at once. Picking the theme Custom is based on is the way back to it, so there is no separate Reset (the first drawing had one; T-7448 didn't build it).
- The values are the built ones (Background, Text colour, Icon colour, Typeface, Corners) and **Wells**, the theme's `well` that the gap list found missing (frame 30).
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



**Why.** Evan asked that "clicking a layer should expand all edit options within the same panel as that layer", with "Advanced options… behind an Advanced options link". Tapping a row opens it in place: the row becomes a ringed card, and its piece is ringed on the stage. Nothing opens above the list. Only one row is open at a time. Tapping the open row's chevron, or another row, closes it. **Advanced** is closed by default. It holds **Size and place**: the point-exact **Size** (W, H), **Place** (X, Y from where the layout puts the layer, with Back to layout) and **Shows at** (the sizes it draws at, which is what item 3's list reads); and, since T-7470, the **Look** of the layer's box: Background, Corners, Padding and Opacity. Once opened, it stays open for the rest of the editing session. Frame 07 shows the row as it opens, Advanced closed; section 10 draws Advanced open (frames 19, 26) and every type's settings.

### 5. Keep Proportions on the preview, and pinch to zoom (item 5)



**Why.** Evan asked for Keep Proportions "within the widget preview when a layer item is selected", and for pinch zoom "for more precise positioning". When a piece is chosen, a round **lock** sits beside its top-right handle. It is filled red when on, and an outlined grey open lock when off (frame 13). While it is on, a corner drag keeps the shape. During a drag, the size shows under the piece in points. Two fingers zoom the stage from 100% to 400%. The chip shows the zoom level, and **<span title="Whether we may and can build it: our rules and banned areas, and a first version Idris can finish by Day 22. A subject off the Investors&#x27; list is noted, not dropped.">Fit</span>** (or a double tap on empty stage) goes back to 100%. At any zoom, a drag moves or resizes in whole points, and one finger on empty stage pans. The zoom resets when editing ends. The "Pinch" hint shows the first time only.

### 6. A text layer's words and data together; a Button's action (item 8)


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 6. A text layer&#x27;s words and data together; a Button&#x27;s action (item 8), scrolls sideways" data-n="2" style="--tw:400px" markdown="1">

| 09 Words and data in one field | 10 A Button's action |
|---|---|
| ![The "Text: Word of the day" row open: Words field "Today: [word]" with a data chip and the caret after it; a "+ Data" button; a menu "Data", word_of_day() from sources/word_of_day.py, with word (checked, petrichor), phonetic, part_of_speech, definition and their current values; the tab on the widget reads "TODAY: PETRICHOR"](builder-layout-2/09-text-data.svg) |  |

</div>


**Why.** Evan asked: "it should be more clear how to edit the exact string, or select a value from a data function, OR a combination of the two."

**Text content.** A Text's **Words** is one field (T-7453's `parts`: up to 16, each typed words or one value). Typed words stay as they are. **+ Data** inserts a value chip at the caret, chosen from a menu of the project's data functions and their values, each shown with what it holds now. A chip moves and deletes like one character. The widget redraws with the real value as you type. A Value layer (one value, with its number format and unit) stays as it is. Its **Shows** field holds one chip (frame 07).

**Button action.** A Button's **When pressed** lists the ready-made actions first, with where each runs, as built today (`BUTTON_ACTIONS`: Refresh, Open PyWidget). Under them, **Your functions** lists the functions in the project's Python that a button can run. A function runs in the widget, and then the widget draws again. See the first open question.

### 7. Edit with AI at the bottom, as a chat over the Builder (items 6, 7 and 1)


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 7. Edit with AI at the bottom, as a chat over the Builder (items 6, 7 and 1), scrolls sideways" data-n="1 2" style="--tw:139px" markdown="1">

| 11 Chat open | 12 Minimized |
|---|---|
|  |  |

</div>


**Why.** Evan asked for the button "always on the bottom part of the Builder", for the chat to "pop up directly on the builder" and be minimized, and for it to look like "a simple chat conversation… with a text field, send button, and option to add files/select model". He also asked that diffs be "clickable/expandable, and not open by default, simply displaying only the amount of lines changed".

- **Edit with AI** is a full-width button at the bottom, on Setup and in editing.
- It opens a sheet over the lower part of the Builder, below the Layers \| Code picker, so both views stay one tap away and a switch keeps the chat as it is (T-7466). The stage stays visible and live above it, so each change shows on the widget at once. Dragging the sheet up gives it the whole screen.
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

**The views under it.** The handle sits between the tool row and the view picker, **Layers \| Code**. Evan answered on #325 (c7451628921, 11:35 PM ET): the views show only after the pencil, and there is no AI view; Edit with AI stays the bottom button, in both views. Frames 14 to 16 first drew a third view, AI, as an option; T-7470 redrew them with two views and the button. The folded preview while typing code is T-7463's frame 03:



**The size is kept for the editing session.** Leaving editing (Save or Discard) brings back Usual next time. On iPhone, the preview folds by itself while the keyboard is up in the Code view (T-7463), and it comes back when the keyboard goes, unless the person folded it.

**iPad.** The preview is a column (frame 13), so the handle is the divider between the columns (T-7463's frame 07). Dragging it widens or narrows the preview, and dragging it to the edge folds the preview to one line at the column's top.

## 10. T-7470: the build fully planned

Maren, 2026-12-06, from 12:12 AM ET (by `date`). Evan asked in the Mac mini session for any further mockups needed so the final build is fully planned before building, and for the outdated ones that show an AI tab to be redrawn (board line T-7470). This section is that line's record.

### What was redrawn (names kept, so links stay valid)


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: What was redrawn (names kept, so links stay valid), scrolls sideways" style="--tw:874px" markdown="1">

| Frames | Why | What changed |
|---|---|---|
| 02, 02 light, 03, 06, 08, 12 | They had no size handle and no view picker | The handle and **Layers \| Code** under the tool row; the list starts under them. 03's sheet adds "Code edits and Edit with AI's changes go too." |
| 04, 05 | The popover used words T-7448 didn't build, and had no well | T-7448's Custom: a fourth swatch, "Custom (based on Paper)", "Replace your custom colours?" with Cancel and Replace, no Reset; the Wells value |
| 07, 09, 10 | Under the picker, the open rows needed new room, and the grouping changed | The head's name is a field (rename); a Value shows Data, Format and Unit; Advanced is drawn closed (its default), holding Size and place and the Look; the data menu names `sources/word_of_day.py` |
| 11 | The sheet covered the tool row and would cover the views | The sheet starts under the views (T-7466); the composer as in the code view study |
| 13 | No view picker | Layers and Code on the right, the divider handle |
| 14, 15, 16 | They drew a third view, **AI**, and no Edit with AI | Two views, and Edit with AI at the bottom |
| `builder-code-view` 01 to 05, 07 | A third view, AI | Redrawn in that study (see its note): two views, the button in Layers, the slim bar in Code |

</div>


Frame 01 (Setup) shows no Layers and no views, and keeps Edit with AI at the bottom, which Evan's item 6 asks for "always"; it is unchanged. `builder-code-view` 06 (today's separate editor) is unchanged.

### One walkthrough, Setup to Save (frames 17 to 25)


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: One walkthrough, Setup to Save (frames 17 to 25), scrolls sideways" data-n="1 2 3" style="--tw:219px" markdown="1">

| 17 Setup: tap the pencil | 18 Layers: tap a layer | 19 Its row, Advanced |
|---|---|---|
|  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 10: One walkthrough, Setup to Save (frames 17 to 25), scrolls sideways" data-n="1 2 3" style="--tw:177px" markdown="1">

| 20 Code with a data file | 21 The chat over Layers | 22 Still open over Code |
|---|---|---|
|  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 11: One walkthrough, Setup to Save (frames 17 to 25), scrolls sideways" data-n="1 2 3" style="--tw:219px" markdown="1">

| 23 A change card opened | 24 Minimized, then Save | 25 Back on Setup |
|---|---|---|
|  |  |  |

</div>


What the walkthrough settles, beyond the earlier frames:

- **A layer's data opens in Code.** The Data field's `word_of_day` link (frames 07, 19) switches to Code on that file, in place (T-7468: "opening a data file from Layers lands in Code without leaving the Builder").
- **The open row's head sticks** under the views while its settings scroll (frame 19), so the person always sees which layer they are changing, and its chevron closes it.
- **Save and Discard wait while Claude works** (frame 21): both are dimmed, and the composer's Send becomes **Stop**. A change is never half kept or half dropped. Stop ends the turn; what Claude already applied stays, with its cards and Undo.
- **The chat's cards in Code link to where a change lands**: "Lines 11–12" opens `widget.py` there; "Data" for `pywidget.json` (T-7443's binds) switches to Layers and opens the Value it connected.
- **After Save** the chat closes to the button; its history is the project's one session (T-7452) and is there next time. Setup shows "Saved: 4 changes kept" for 2 seconds (VoiceOver hears it). Discard says nothing after its own question.

### Every setting the gap list names, in a layer's row (frames 26 to 29)

From Pernille's audit of Evan's BYOK Test widget (T-7453, `builder-gaps.md`). The tall frames show an open row at full length; on the phone the list scrolls under the pinned preview.


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: Every setting the gap list names, in a layer&#x27;s row (frames 26 to 29), scrolls sideways" data-n="1 2 3 4" style="--tw:264px" markdown="1">

| 26 A Text in full | 27 Add, with Value | 28 A new Value in full | 29 Arranging, drawn together |
|---|---|---|---|
|  |  |  |  |

</div>


**Grouped: what's in the row, and what's under Advanced.** The row holds what the type is for; Advanced holds the box around it and the point-exact size and place. Every row's name is its head.


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: Every setting the gap list names, in a layer&#x27;s row (frames 26 to 29), scrolls sideways" style="--tw:762px" markdown="1">

| Type | In the row | Under Advanced |
|---|---|---|
| Every layer | its name (the head; tap to rename) | Size, Place, Back to layout, Shows at |
| Text | **Words** (typed words and + Data chips, T-7453's parts), Typeface, Text size, bold, italic, alignment, Colour | Look: Background, Corners, Padding, Opacity |
| Value | **Data** (one value), **Format** (Text, Number, Date, Timer) and **Unit** (up to 8 letters, after the value), Typeface, Text size and style, Colour | Look |
| Layers | **Align** (nine places, a 3 x 3 grid) | Padding, Ground (the root's background: the widget's own; From the theme by default), Corners, Opacity |
| Row | **Align** (Top, Centre, Bottom, First or Last text baseline, a menu), **Spacing** | Look |
| Column | **Align** (left, centre, right), **Spacing** | Look |
| Space | **At least** (its least length) | Size and place only |
| Line | **Opacity** (its one style, so it sits in the row) | Size and place only |
| Button | When pressed, Words, Icon, Colour (frame 10) | Look |
| Refresh button | its corner, Colour | Opacity |

</div>


The refresh button starts top right. When the widget's failure mark shows and the button is in that corner, the mark moves to the bottom right, so the two never share a corner (T-6757; screens.md, "The failure mark and the refresh button").

Rules for the controls:

- **Corners at any value**: a stepper in steps of 1 whose number can be typed, 0 to 64 pt, also when the layer has no background (it then rounds what the layer clips). This replaces today's steps of 2.
- **Padding**: one number for every side, 0 to 64 pt (the catalog's `padding` is one integer).
- **Background**: one well holding light and dark (picked in light, the dark colour stays, T-7448's rule); **Remove** takes it away; a new background starts from the theme's ground.
- **Opacity**: a slider in steps of 5% and a typed field to 1%.
- **Renaming**: the name in the open row's head is a field (and Rename is in the row's context menu). Emptying it gives back the type word. The rename is one edit, kept for Undo, and VoiceOver reads the new name.
- **A chip in a Text has no format or unit**: a value that needs them is a Value (open question 2 above stays).
- **Add** puts the new layer after the chosen layer, inside its container (the popover says where: "after Value: definition"), or at the end of the root when nothing is chosen; the new layer's row opens with its name field ready.

### The Theme popover in the new layout (frames 04, 05 and 30)


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: The Theme popover in the new layout (frames 04, 05 and 30), scrolls sideways" data-n="1" style="--tw:59px" markdown="1">

| 30 One value open: Wells |
|---|
|  |

</div>


The popover opens under the palette button in the tool row and covers the list, never the stage, so a pick is seen at once. A value row opens its own page inside the popover, with a back button; **Use Paper's** takes that value back to the theme's (and Custom goes when no value is left changed).

### Anything else the builders would guess (frames 31 and 32)


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: Anything else the builders would guess (frames 31 and 32), scrolls sideways" data-n="1 2" style="--tw:118px" markdown="1">

| 31 A new widget | 32 Edit with AI with no key |
|---|---|
|  |  |

</div>


- **A new widget opens the Builder in editing** (T-7462), on Layers, as if the pencil had been tapped: making a widget means wanting to build it. Its draft starts from the starting design (`base.py`: a Text of its name and the refresh button, on Paper). Discard goes back to Setup with that starting widget; it never deletes the project.
- **No key** (T-7452): one line and **Open Settings**, no key fields; the session is kept for when the person comes back.

### Which frame answers which board line


<div class="tbl" role="region" tabindex="0" aria-label="Table 16: Which frame answers which board line, scrolls sideways" style="--tw:762px" markdown="1">

| Line | What it builds | Frames |
|---|---|---|
| T-7443 | Edit with AI connects a widget's data | 22 (the `pywidget.json` "Data" card) |
| T-7444 | Changes apply without Keep | 11, 22, 23 (cards and Undo, "Changes apply as made.") |
| T-7445 | the first drawing (done) | 01 to 13 |
| T-7446, T-7454 | Edit, Save and Discard | 01, 02, 03, 17, 18, 21, 24, 25, 31 |
| T-7447 | only the chosen size's layers | 02, 06, 16 |
| T-7448, T-7455 | the Theme button and Custom | 04, 05, 30 (T-7448's logic is merged; the popover is what's left) |
| T-7449, T-7456 | the type in each row, the pinned preview | 02, 06, 14 to 16, 18 |
| T-7457 | the row's settings and Advanced | 07, 09, 10, 19, 26, 28, 29 |
| T-7450, T-7458 | pinch zoom and the proportions lock | 08, 15 |
| T-7451, T-7459 | the chat over the Builder | 11, 12, 21 to 24; `builder-code-view` 20 to 26 |
| T-7452 | the project's one session | 11, 32 |
| T-7453 | words and data in a Text | 09, 26 |
| T-7460 | a test tidy | no screen |
| T-7461 | a fix (widgets the chooser misses) | no screen |
| T-7462 | a new widget opens the Builder | 31 |
| T-7463, T-7466 | the code view study and Evan's answers (done) | `builder-code-view` 01 to 09, 20 to 26 |
| T-7464 | the resizable preview | 14 to 16 |
| T-7465 | the Projects page | not in this section (see below) |
| T-7468 | the Code view beside Layers | 20, 22 to 24; `builder-code-view` 01, 02, 04, 05, 07 |
| T-7469 | the fold and Run into the console | `builder-code-view` 03, 23 |
| T-7801 | connect a data file (ADR-008 s10) | 28's row; 33 to 39 (section 11) |

</div>


There is no T-7467 on the board.

### Still open

- **Lines the gap list needs, for the Operator to add** (none is on the board yet; this doc doesn't change the board): (1) add a Value and choose its data, format and unit (frames 27, 28); (2) connect a data file in the Builder, ADR-008 s10's "Use this file as a block" (its menu row is frame 28; its own screens are frames 33 to 39, section 11; on the board as T-7801); (3) rename a layer (07, 28); (4) the containers' settings: Layers align, Row and Column align and spacing, a Space's least length (29); (5) the look rows: background, corners in steps of 1, padding, opacity (19, 26, 29); (6) the theme's wells (04, 30), or folded into T-7455. Section 9's resize handle line is also still to be added.
- **Open question 1 above** (a Button running the person's own function) is still open; frame 10 still draws it.
- **Undo in Code**: the tool row's Undo takes back Claude's changes and layer edits; typing in the editor keeps the editor's own undo. Whether one history should hold both is Idris's call at build time.
- **The Projects page** (T-7465's flows, and Evan's answers on #325 c7452105643) was asked of this pass too. It isn't drawn here: the claim on `documents/app/projects-page.md` was refused, because T-7465 (Pernille) holds it.
- The frames are to be posted on #325 (the line's second check); this commit doesn't post them.

## 11. Connect a data file (T-7801, frames 33 to 39)

Maren, 2026-12-11 from 8:44 AM ET (by `date`). Part of T-4477. ADR-008 s10's "Use this file as a block", drawn as its own screens: frame 28 drew only its menu row, and T-7800 built the least sheet that does the job (`BuilderConnectSheet`, `documents/app/builder-canvas.md`, "Connect a data file"). These frames redraw that sheet as four steps. What T-7800 built is kept where it already fits: the entry row, the sheet's two ways in, the `sources/` file rule, the one Test run, the bind names, the sample, and Undo and Discard.


<div class="tbl" role="region" tabindex="0" aria-label="Table 17: 11. Connect a data file (T-7801, frames 33 to 39), scrolls sideways" data-n="1 2 3 4" style="--tw:271px" markdown="1">

| 33 The file | 34 Its function | 35 Name its values | 36 Refused |
|---|---|---|---|
|  |  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 18: 11. Connect a data file (T-7801, frames 33 to 39), scrolls sideways" data-n="1 2 3" style="--tw:212px" markdown="1">

| 37 The Value fed | 38 VoiceOver, no drag | 39 Step 3 in light |
|---|---|---|
|  |  |  |

</div>


**The flow.** It opens from the data menu's last row, **Connect another data file…** (frame 28), or from Add's Value when the widget has no data (T-7800). One sheet at a medium height, so the stage stays seen above it and the person sees the Value fed the moment the sheet closes. Each step pushes inside the sheet with a back button; Cancel on the first step connects nothing.

1. **The file (33).** In this project: each `.py` in `sources/` that defines a data function and isn't connected yet, with its functions named. A connected file is named in one line under them, not listed. A new data file: a name in a field between "sources/" and ".py", and **Make Data File**, which writes the starter (a `read()` returning `{"message": "Hello"}`, never over a file) and goes on to step 2 with it chosen. T-7800's "Make and connect" connected at once; now a made file takes the same steps as a picked one, so the person sees its value named before it is connected.
2. **Its function (34).** The file's functions with no parameters, **read() chosen by default** (ADR-008 s10); with no `read`, the one named for the file, else the first. A function with parameters is named under the list with why it can't be chosen. The file's lines show read-only, so the person sees what will run. **Run Test** runs it once, as Code's Test does (T-6081, `DataTestRun`). While it runs, the button reads T-7800's words, "Running read() once to read its values…", dimmed, and VoiceOver hears them.
3. **Name its values (35).** One row per key of the first good answer, in the order the file first names them: a use box (on), the name as a field, prefilled by T-7800's rule (its own name when free, else `<file>_<key>`, with a note saying whose name it is), and its value now. A name keeps a bind name's shape; a name that breaks it, or is taken, rings the field in red with one line under it, and Connect waits. The line above Connect says which value the Value will show (the first one used). **Connect n Values** writes through ADR-012's checks in one step: `sources.<file>`, the binds, and the sample (T-7800's steps 2 and 3). If the Test reports its time, the status line gives it; else it reads "Test passed."
4. **Refused (36).** A function that raises, returns no dict, or has no key that can be a value's name: the sheet stays on this step and says why in one line, with the error under it. Nothing is written, and a file the sheet made is removed again. **Open in Code** closes the sheet and opens the file at the line; **Run Test Again** runs it again.
5. **The Value fed (37).** The sheet closes; the Value shows the chosen value on the stage at once (from the sample). Its row's Data names the file, and the data menu lists the new file's values under it. With read() the default, two files' groups would both read "read()", so each group is headed by its file, with its function at the right (a change to T-7800's heading). Frame 37 replaces frame 28 for where `learned` comes from. A note, "Connected progress.py: 4 values", shows for 2 seconds as the Saved note does (frame 25), and VoiceOver hears it. **Undo** takes back the Value's change; the data function stays connected (T-7800). **Discard** puts back what was there at Edit (T-7800).

**VoiceOver (38).** Every step is taps; nothing needs a drag. The reading order on step 3: back, the title, the Test line, then each value as one element ("Name for goal. Text field. goal. Now 20."), with the use box as its action ("Don't use this value" or "Use this value"), then Connect. On step 2 each function reads "read(), the default, selected"; on step 1 each file reads its name and its functions.

**Dark and light.** Dark is drawn for every step, as the other frames are; step 3 is also drawn in light (39), as frame 02 is.

**The diagram for `documents/app/builder-blocks.md`.** `builder-layout-2/builder-blocks-connect.svg` (drawn by the same `draw.py`, Swiss light, 1040 x 520): the file, its Test, the names, then the one write (pywidget.json's source and binds, the saved sample, the design file's Value with `{"block": "value", "set": {"bind": …}}`), and the refusal that writes nothing. Idris writes the page and may move the file beside it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 19: 11. Connect a data file (T-7801, frames 33 to 39), scrolls sideways" style="--tw:975px" markdown="1">

| Control | Identifier | Symbol | States |
|---|---|---|---|
| The sheet | `builder.data.connectSheet` (kept) | | medium height; steps File, Function, Values; Cancel on the first |
| A file | `builder.data.connect.file.<path>` (kept) | `doc` | not connected yet; a connected file is only named |
| New file name, Make | `builder.data.connect.name`, `.make` (kept; the button now reads Make Data File) | | Make dimmed while the name is empty or the file exists |
| A function | `builder.data.connect.function.<name>` *new* | `function`, `checkmark` | chosen, not chosen; read() chosen first |
| Run Test | `builder.data.connect.test` *new* | `play.fill` | ready; running (dimmed, T-7800's words); Run Test Again after a refusal |
| A value's use and name | `builder.data.connect.value.<key>.use`, `.name` *new* | `checkmark` | used, not used; a name that breaks the shape or is taken: red ring and one line |
| Connect | `builder.data.connect.done` *new* | | "Connect n Values"; dimmed with no value used or a name wrong |
| Open in Code | `builder.data.connect.openCode` *new* | | after a refusal |
| Connected note | `builder.data.connected` *new* | `checkmark` | 2 seconds; VoiceOver hears it |

</div>


## Decisions for the builders

Identifiers marked *new* are proposals. The others exist today and keep their names. SF Symbols are Maren's picks, and Idris confirms each one at build time.


<div class="tbl" role="region" tabindex="0" aria-label="Table 20: Decisions for the builders, scrolls sideways" style="--tw:1549px" markdown="1">

| Control | Identifier | Symbol | States |
|---|---|---|---|
| Edit (Setup's top right) | `builder.edit` *new* | `pencil` | shown on Setup; hidden in editing; with a Pro-locked copy, asks for Pro as today's Edit tab does |
| Save | `builder.save` *new* | none (filled pill) | enabled always in editing; keeps the draft, returns to Setup |
| Discard | `builder.discard` *new* | none (text) | with no changes: returns at once; with changes: action sheet `builder.discard.confirm` *new* ("Discard Changes", "Keep Editing") |
| Size control | `builder.size` | none | Small, Medium; on Setup under the stage, in editing in the tool row |
| Undo, Redo | `builder.undo`, `builder.redo` | `arrow.uturn.backward`, `arrow.uturn.forward` | one history per editing session, Edit to Save or Discard; dimmed when empty |
| Theme button | `builder.themeButton` *new* | `paintpalette` | opens popover `builder.themePanel` (kept); filled circle while open |
| Theme choices | `builder.theme.paper`, `.studio`, `.none` *new* (replace the segmented `builder.theme`) | none | chosen, not chosen; while Custom, a pick asks "Replace your custom colours?" (T-7448's words), Cancel or Replace |
| Custom swatch | `builder.theme.custom` (T-7448's `BuilderThemePanel.customTag`) | `checkmark` | shown only when a theme value differs; heading "Custom (based on Paper)"; no Reset (T-7470) |
| Theme values | `builder.theme.values` (kept), rows `builder.theme.<value>` (kept), and `builder.theme.well` *new* ("Wells") | `chevron.right` | changed: a red dot and "Its own"; unchanged: "Paper's" in secondary text; a row opens its page in the popover, with Light and Dark and "Use Paper's" (frame 30) |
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
| Edit with AI | `builder.aiedit` (kept, moved to the bottom) | `sparkles` | button, chat open (sheet, under the views), minimized (bar `builder.aiedit.bar` *new*); in Code the slim bar (T-7466); with no key, one line and Open Settings (frame 32); without Pro: the Pro tag and the Pro screen, as today |
| Chat minimize | `builder.aiedit.minimize` *new* | `chevron.down` | |
| Composer | `builder.aiedit.field`, `.send`, `.attach`, `.model` *new* | `arrow.up`, `plus`, `chevron.down` | Send is dimmed when the field is empty; the model menu lists the setting's models (`AIEditModel`) |
| Change card | `builder.aiedit.change.<file>` *new* | `doc` | closed (file, +n −n), open (its lines); Undo this change |
| Preview size handle | `builder.preview.size` *new* | none (a grabber) | at rest grey; dragged red and wider with a chip ("Folded", "Usual", "Expanded"); adjustable for VoiceOver, with Fold, Usual and Expand; a double tap toggles Folded and Usual (section 9) |
| Folded preview line | `builder.preview.folded` *new* | `arrow.uturn.backward`, `arrow.uturn.forward` | the widget small, its name, size and choice; a tap opens it to Usual; reads the widget's spoken words |
| Views | `builder.views` *new*, `.layers`, `.code` | none (segmented) | Layers | Code only, after the pencil (Evan's answers); Layers chosen when editing starts, or Code for a widget that is code |
| Layer name | `builder.layer.name` *new* | `pencil` | the open row's head; a tap edits it in place (frames 07, 28); also Rename in the row's context menu; empty goes back to the type word |
| Open row's head | (the row) | `chevron.up` | sticks under the views while its settings scroll (frame 19) |
| Value's data, format, unit | `builder.value.data`, `.format`, `.unit` *new* | `curlybraces` | Data opens the data menu (frame 28); Format: Text, Number, Date, Timer (`VALUE_FORMATS`); Unit: up to 8 letters, after the value |
| Connect another data file | `builder.data.connect` *new* | `plus` | the data menu's last row; ADR-008 s10's "Use this file as a block"; its own line, T-7801 (section 11) |
| Container settings | `builder.style.align`, `.spacing`, `.minLength` *new* | the align symbols | Layers: a 3 x 3 grid of the nine places; Column: left, centre, right; Row: a menu of Top, Centre, Bottom, First text baseline, Last text baseline; spacing 0 to 64 pt; a Space's least length 0 to 400 pt (frame 29) |
| Look rows | `builder.style.background`, `.corners`, `.padding`, `.opacity` *new* | | under Advanced; corners and padding any whole point 0 to 64 (steps of 1, the number typed too); opacity 0 to 100% in steps of 5, typed to 1%; a Line's opacity sits in its row (frames 19, 26, 29) |
| Save and Discard while Claude works | `builder.save`, `builder.discard` | | dimmed until Claude is done or stopped; the composer's Send becomes Stop (frame 21) |
| Saved note | `builder.saved` *new* | `checkmark` | "Saved: n changes kept" on Setup for 2 seconds; VoiceOver hears it (frame 25) |

</div>


Two rules hold across all of these:

- **Saving.** Setup saves as it changes, as it does today. Editing holds a draft from Edit to Save or Discard (and T-7105 decision 3's Undo limit goes).
- **Pinned preview.** The stage and tool row are outside the scroll view. The list, and any open row, scroll under them.

## Open questions (few)

1. **Can a button run one of the person's functions from the widget?** Frame 10 draws it. Today only Refresh and Open PyWidget exist (`BUTTON_ACTIONS`), and the T-6857 actions are still to come. Running a named function in the widget, before it draws again, needs the widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> to call that function. Idris and Pernille should say whether this fits T-7453, or whether it gets its own line and the frame keeps only the ready-made actions until then.
2. **Should a Value layer and a Text layer merge?** With chips, a Text can show a single value. We keep both, because a Value carries a number format and a unit. If the Investors would rather see one "Text" type, the list's type words change and nothing else.

## The board lines that build this

These are on the board already, from the same comment. Each one builds the frames named here. Section 10 maps every line from T-7443 to T-7469 to its frames, with T-7470's.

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
