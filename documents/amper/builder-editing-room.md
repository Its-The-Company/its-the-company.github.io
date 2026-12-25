---
layout: "default"
title: "The Builder&#x27;s editing screen, given to layers and code (T-8255)"
section: "documents"
description: "What this answers. an Investor wrote on #503 (c7639864823, 7:20 PM ET 12-11), with a screenshot of build 19 (research/inbound/503/20261212T002029-IMG_7415.png). With the stage open, the editing screen leaves room for\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-editing-room.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 51 · Fri Dec 11</span><span><code>pywidget/docs/design/builder-editing-room.md</code></span></div><h1>The Builder's editing screen, given to layers and code (T-8255)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-11, evening. Part of T-4477, the Builder. Nothing here is built. The build waits for the Investors to
answer on #503.

**What this answers.** an Investor wrote on #503 (c7639864823, 7:20 PM ET 12-11), with a screenshot of build 19
(`research/inbound/503/20261212T002029-IMG_7415.png`). With the stage open, the editing screen leaves room for one
layer row. He asked for these changes:

- a smaller title;
- Save and Discard behind one button, with Discard warning first;
- the widget's sizes reached by swiping across the stage, with a "+" to add a size;
- Layers and Code behind one button;
- a function edited from its layer, and the whole code file kept in a more restricted place, since editing it turns
  the Builder off.

He then added that Edit with AI can move too (c7639952522, 7:24 PM ET). The company's replies (c7639887285, 7:21 PM
ET; c7639971070, 7:25 PM ET) agreed. They added three things these frames also draw:

- Save stays one tap away inside the one button.
- An unsaved change shows a dot on that button.
- The stage's usual size is the default while you work in the layers.

Jeremy's fine-tune pad (T-8247, [`ops/plans/builder-fine-tune-pad.md`](../company/builder-fine-tune-pad.html)) needs the same height, so every iPhone frame
leaves room for it. Its own frames are T-8247's (Maren, commit 8441cee05d on <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b40, not yet on main), so here the
pad is only its outline and its height.

**How the frames are made.** There are 15 SVG frames in `builder-editing-room/`:

- 12 on the iPhone 17e (390 x 844 pt);
- 3 on an 11-inch iPad in landscape (1180 x 820 pt).

`builder-editing-room/draw.py` writes them in plain Python, as geometry and text. It loads `builder-layout-2/draw.py`
and uses its pieces: the widget, the layer rows, the zoom chip and the code colours. No image model was used. Nothing
was downloaded, traced or embedded, and the type names only system fonts. The new icons are stand-in paths, and the
build uses the SF Symbol named for each in the script.

- `python3 draw.py` writes the frames and prints every row count.
- `python3 draw.py --check` exits 1 unless every frame meets all of these:
  - it is well-formed SVG with a size and a viewBox;
  - it matches the script's output byte for byte;
  - it embeds and links nothing;
  - it names only system fonts;
  - every text colour reaches 4.5:1 on its ground. The lowest is 5.62:1, the accent on the raised chip.

**How rows are counted.** A row counts when all 52 pt of it is inside the list's visible area, so a cut-off row never
counts. The script counts from the numbers it draws with, and the chip at the foot of each frame shows the count.

- **Frame 00, build 19.** It is drawn from the screenshot's measurements. The shot is 1179 x 2556 px, a 393 x 852 pt
  screen at 3x, so Evan's phone is not a 17e. The frame places the shot's controls at their measured heights on the
  390 x 844 frame, and it is counted by the same rule.
- **The iPad.** No build 19 iPad shot exists, so the iPad frames are compared with builder-layout-2's frame 13
  (nine rows and the open row). That is a drawing, not a measurement.

**The look.** These frames use the app's approved Swiss look (`creative/approved.md` item 10) with the
[`swiss-tokens.md`](swiss-tokens.html) 2.1 values, in dark mode. The widget is the word of the day in Paper, as in builder-layout-2. Nothing
here is a new colour, face or component. Every new control is a system one: a menu, an alert, a page control, or a
round button like the stage's lock. In menus and alerts, red marks only the actions that throw work away or turn the
Builder off ([`alerts.md`](alerts.html), the question rule).

## Frames

### 00. Build 19, as the screenshot shows it: 1 layer row



From the top, build 19 shows:

- the two pills and a two-line title (44 pt);
- the stage at 200%;
- the size menu on its own line (40 pt);
- the tools;
- the grabber;
- Layers \| Code (44 pt);
- Edit with AI (46 pt).

That leaves 58 pt for the list, one row.

### 01. The new top line, at build 19's own 200% stage: 4 rows



**Why.** This frame changes the chrome only. The stage is build 19's height at 200%, so the gain from one to four
rows comes from the chrome alone. The list goes from 58 pt to 236 pt. The top line is one 44 pt line:

- **The view button (Layers or Code)**, on the left. Frame 07 shows its menu.
- **The title at 15 pt semibold, on one line.** "Editing" goes: the Done button already says you are editing.
- **Edit with AI**, the sparkles button. It opens the same chat sheet as today (builder-layout-2 frames 11 and 12). It
  only moves; nothing about the chat changes.
- **The Done button**, a checkmark. A red dot shows while there are unsaved changes.

The size menu's line goes, because the stage's pages and their dots now name the size. The Layers \| Code control
goes into the view button. Edit with AI's bar goes into the sparkles button, so the list runs to the home indicator's
safe area. Moving Edit with AI alone is worth one row: with its bar kept at the foot, this frame would show 3 rows, and
frame 02 would show 7.

### 02. The usual stage, the default while working in the layers: 8 rows



**Why.** The company's reply of 7:21 PM ET promised this: the usual stage is the default while a person works in
the layers. Editing opens at the usual size (190 pt). The grabber still drags it to Expanded or folds it (builder-layout-2
section 9), and that choice is kept until Save or Discard. Eight of Small's nine rows show whole, and the ninth starts
at the foot. Build 19 showed them one at a time.

### 03. Save and Discard behind the Done button



**Why.** One button, as Evan asked. Save is its first item, one tap after the button, and the menu says how many
changes it keeps. "Discard Changes…" is red and ends in an ellipsis, because it asks before it acts. The red dot on the
button is how a person notices unsaved work without the two pills.

### 04. Discard warns first



**Why.** These are builder-layout-2 frame 03's words, already the app's. Discard Changes is the only red. Keep Editing
is the bold default, so a stray tap keeps the work.

### 05. The sizes are pages of the stage; the last page adds a size



**Why.** A swipe past the widget's last size reaches this page. It lists every size the Builder draws
(`BuilderMoves.families`) that this widget does not have yet, by the short names of the size table
(`documents/app/builder-canvas.md`, "Size names"). A tap adds that size and turns to its page. The sample widget has
Small and Medium, so the dots are two dots and a plus. The list keeps the last size's layers until a size is added.

### 06. Swiping between sizes



**Why.** Each page is a size, and the list follows the page. The swipe and a piece's drag share the stage, so the rule
is:

- **The layer with the ring moves; everywhere else, a swipe turns the page** (changed on 25 December 2026, T-10087, for
  Jeremy's request on #503; before, any piece moved under a drag). The numbers and the reasons are in
  [a swipe between sizes that starts anywhere](builder-size-swipe.html).
- **Zoomed in past <span title="Whether we may and can build it: our rules and banned areas, and a first version Idris can finish by Day 22. A subject off the Investors&#x27; list is noted, not dropped.">Fit</span>**, a drag on the empty stage pans first. At the edge, the next swipe turns the page, as Photos
  does with a zoomed photo.
- **The dots are a page control.** A tap on either side turns the page.
- **With VoiceOver**, the page control is adjustable and reads "Small, size 1 of 2". The plus page reads "Add a size".
  Nothing is gesture-only.

**Sizes and displays are separate.** A widget's displays (ADR-008 section 22.4, the tools' square-on-square button,
T-7926) stay where they are. Every display has every size, so the pages show the sizes of the display being edited.

### 07. Layers and Code behind one button



**Why.** Build 19 keeps Code one tap from Layers, in a 44 pt control that is always on screen. Here Code is a menu
item, set apart by a gap, with a line that says what editing it can do before anyone opens it. This is the "more
restricted place" for the whole file. Day to day, a person no longer needs it, because a piece's own function opens in
its row (frames 08 and 09).

### 08. A Button's own function, edited in its layer row: 5 rows



**Why.** Evan's proposal, and the strongest one. A Button that runs one of the person's functions (T-7471: a
top-level `def name(state, args):` in a project file that is not the Builder's `widget.py`) shows that function in its
open row, and it can be edited there. ADR-008 section 22.2 already says editing such a file never turns the Builder off,
so the row says so in one line, with a check and not a warning. "Open next_word in Code" goes to the whole file at that
function. The count is five: the open row counts as one, with four whole rows around it.

### 09. A data piece's own function, edited in its layer row: 4 rows



**Why.** This is the same for a Value: its data function opens in its row. A data function is ordinary Python, and it
never turns the Builder off (ADR-008 section 9, "What never turns the Builder off"). The run and its sample stay where
they are today (`BuilderConnectData`, the Test). The row only edits the function's text.

### 10. Code: the widget's own file says what editing it does, and the first edit asks



**Why.** This keeps ADR-008 section 22.2 exactly. The file opens editable, and the first edit asks before any change
is made, in the app's own words and buttons (`BuilderKeep.swift`, `Words.warning` and `Words.turnOff`). There is one
action and one pair of words. What is new is only where Code sits (frame 07) and the line over the file, which says
what will happen before the first keystroke. No lock comes back: section 22.2 took the pre-edit lock away, and these
frames don't restore it. The file's lines are a stand-in, not the compiler's output. This frame counts 21 lines of
code, not layer rows.

### 11. Room for the fine-tune pad: 6 rows with it open



**Why.** The pad sits under the tools, where T-8247 draws it. It takes 144 pt, or 178 pt with the Text size row. The
grabber steps aside while it is open, as in T-8247. With the new chrome there is room for the stage, the pad and six
rows at once (five for a text piece). In T-8247's frames, drawn on builder-layout-2's drawing of the chrome, it
was three.

### 12. iPad: one top line, the stage paged on the left, the list on the right: all 11 rows



**Why.** The same controls, at the same places, with nothing iPad-only to learn. The list gets the full height of the
right side, room for 13 rows, so all 11 of Medium's rows show.

### 13. iPad: a function open in its row, the pad's room under the stage: 10 rows



**Why.** On the iPad the pad takes height from the stage, never from the list, as T-8247 draws it. With the function
open in its row, ten rows show: nine whole rows and the open one.

### 14. iPad: the add page



**Why.** It is the same page as frame 05. With the room, the iPad groups the sizes under Home Screen and Lock Screen.

## The rows, counted


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The rows, counted, scrolls sideways" style="--tw:1045px" markdown="1">

| Frame | What is on screen | Layer rows seen | Build 19 |
|---|---|---|---|
| 00 | Build 19, from the shot: stage at 200% | **1** | 1 |
| 01 | New chrome, the same 200% stage (the chrome alone) | **4** | 1 |
| 02 to 07 | New chrome, the usual stage (190 pt) | **8** (of Small's 9) | 1 |
| 01, 02 (not drawn) | The same, with Edit with AI's bar kept at the foot | **3** at 200%, **7** at the usual stage | |
| 08 | A Button's function open in its row | **5** (the open row counts as one) | 1 |
| 09 | A data piece's function open in its row | **4** (the same) | 1 |
| 10 | Code, the whole file | 21 lines of code | |
| 11 | The usual stage with the fine-tune pad open (144 pt) | **6** | 1 |
| 11 (not drawn) | The same with the pad's Text size row (178 pt) | **5** | |
| 11 (not drawn) | The pad open under a 200% stage | **2** | |
| 12, 14 | iPad, the list on the right | **11** (all of Medium's; room for 13) | 9 and the open row (builder-layout-2 frame 13, a drawing) |
| 13 | iPad, a function open, the pad's room under the stage | **10** | the same |

</div>


## For the build

- **Proposed identifiers** (Idris confirms each at build time). The Builder's existing ones keep their names.
  - `builder.view` (the view button, symbols `square.3.layers.3d` and `curlybraces`);
  - `builder.done` (symbol `checkmark`, the dot by `.badge`-style overlay);
  - `builder.done.save`, `builder.done.discard`;
  - `builder.ai` (symbol `sparkles`; today's Edit with AI bar's actions move to it);
  - `builder.sizes` (the page control);
  - `builder.sizes.add`;
  - `builder.row.function` (the function's code field in an open row).
- **VoiceOver.**
  - The Done button reads "Save or discard", with "3 unsaved changes" as its value while the dot shows.
  - The view button reads "Showing Layers" and is a menu.
  - The page control is adjustable (frame 06).
  - The function's code field is the editor's own text view, with its line numbers hidden from VoiceOver.
- **Seen checks.** On the iPhone 17e and iPad Simulators, at the default text size and at the largest accessibility
  size, count the rows each frame counts. At large text sizes, the top line's title gives way first (it truncates, then
  hides), and the three buttons stay.

## Still open, for the Investors or the build

1. **Which sizes a widget "has".** ADR-008 section 7 says one document draws every size its output supports. The size
   menu today lists all eight sizes for every Builder widget. A page per size needs a stored list of the sizes the
   widget offers, so that "+" has something to add to. Idris confirms whether the manifest already holds that list,
   and if it doesn't, it is a small format change for Pernille.
2. **Removing a size** isn't drawn. I propose a long press on a page's size name, giving a menu with "Remove This
   Size…", red, which asks first.
3. **Save's single tap.** Here Save is the menu's first item, two taps from the screen. If the Investors prefer one
   tap, the Done button itself can save, and a long press opens the menu with Discard. That is Apple's pattern for
   Done in a toolbar, but it hides Discard from anyone who doesn't know about long presses. I recommend the menu as
   drawn.
4. **The usual stage as the default** (frame 02) is the company's promise of 7:21 PM ET, drawn here. Whether opening a
   layer's row should also bring an Expanded stage back to usual is for the Investors.

Nothing here changes ADR-008. Section 22.2's rule, words and buttons are kept as they are. Only where the Code view
sits and the line over the widget's own file are new, and both are layout.
{% endraw %}

</div>
