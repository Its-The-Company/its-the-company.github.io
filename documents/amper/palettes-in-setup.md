---
layout: "default"
title: "Colours by hand, and palettes in Setup (T-12793)"
section: "documents"
description: "Colour is picked by hand, on the layer, as today. A Palette setting is an extra a maker may add, so that people can change the look without editing the widget."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/palettes-in-setup.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/palettes-in-setup.md</code></span></div><h1>Colours by hand, and palettes in Setup (T-12793)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-24, with Pernille's second reading. Nothing here is built. It replaces the first themes plan (T-12772).

Evan's words (an Investor, #503). At 12:39 PM (c8041352505):

> A note on this: a widget's colors can be manually selected, they don't NEED to come from Setup. Setup just provides a way for a user to change theming without editing the widget itself

At 12:31 PM (c8041144138), in part:

> For example, a user could set a "Palette" setting in Setup, with one option changing the colors of several elements to one color, and other elements to different colors.

> TLDR: arbitrary Setup settings are preferred over set Theme options

At 12:35 PM (c8041237377):

> I agree with the recommendations, and Paper as the default theme for new widgets

## What we recommend, and why

**Colour is picked by hand, on the layer, as today. A Palette setting is an extra a maker may add, so that people can change
the look without editing the widget.**

- **By hand comes first,** with the same taps. Nothing asks for a setting.
- **A Palette is optional.** The maker names a few colours (Board, Pieces, Words) and gives each option (Harbor, Clay) its own
  set. One pick in Setup or Edit Widget changes them all.
- **A new palette never restarts a game or a count.** The phone changes the colours as it draws.
- **The theme button goes.** A new widget still starts on Paper, our plain starting look.

Why a Palette, when a setting can already hold a colour? Today such a setting has one colour per option, the same in light and
dark, and changing it on a placed copy starts that copy's game again. Edit Widget has room for six settings; a palette uses one,
however many colours it has.

## The drawings

A made-up widget and palettes, drawn by `palettes-in-setup/draw.py`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The drawings, scrolls sideways" data-n="1 2" style="--tw:139px" markdown="1">

| By hand, as today | From a palette, if the maker wants |
|---|---|
|  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The drawings, scrolls sideways" data-n="1 2" style="--tw:146px" markdown="1">

| The maker sets an option's colours | A person picks one in Setup |
|---|---|
|  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The drawings, scrolls sideways" data-n="1 2" style="--tw:146px" markdown="1">

| Two copies, one game | Largest text |
|---|---|
|  |  |

</div>




Light: 01, 02,
03, 04,
05, 07.

## What the maker does

1. **By hand.** Open a layer, tap Colour, pick.
2. **To let people change it**, tap **Let people change it in Setup**. The layer's colour becomes the first colour of a new
   Palette, or joins one the widget has. Colour and Background are tied one at a time: the button is for the row last tapped.
3. **Add an option** with +. It starts as a copy of the one on screen. Change its colours, light and dark.
4. **Tie another layer** the same way, choosing Board, Pieces or Words. **Pick by hand instead** unties it and keeps the colour.

A palette can also be added on the widget's top row in Layers. At most 8 options of 8 colours, and colours only: words or
pictures need a Choice setting.

**In Python**, a widget gets the same thing:

```python
look = ui.Palette("Palette", {"Harbor": {"board": ui.Color.hex("#dce8f2", dark="#13283a")},
                              "Clay": {"board": ui.Color.hex("#f6e3d8", dark="#33190f")}})
ui.Text("Your turn").background(look.board)
```

This waits for T-9950, which gives Python widgets their Setup.

## What the person using it sees

- **Setup:** the palette's options by name, each with its colours. The widget above changes at once.
- **Edit Widget:** a Setting row reads "Palette: Clay", in words. Task 7 tries swatches in its list.
- **Which palette wins:** the copy's own pick, then Setup's, then the first option.
- **Two copies that differ only in palette share one game**, as two plain copies do today.
- **Contrast:** the maker's page checks each layer against what it is drawn on, for every option, light and dark. That includes
  words picked by hand on a palette's Board. It offers a colour that is easier to read, and never refuses.
- **VoiceOver** reads "Clay, selected"; swatches are silent. The maker's wells read "Pieces, dark". **At the largest text**, names
  go under their colours.

**Limits**

- **A colour setting that the widget's code reads still starts a copy's saved data again.** That falls short of Evan's rule. A
  palette never does it.
- A copy's palette isn't handed to its code or conditions: a picture that Python paints follows Setup's palette, at its next run.
- On Tinted and Clear Home Screens and the Lock Screen, all palettes look alike, because the app draws every picked colour as
  white there. A solid panel inside a widget can hide its words (T-12592 mends it).
- A location widget has no Setting rows until T-6827, so its copies follow Setup. Animations have no dark colours today.

## New widgets, and widgets already made

- **A new layer** wears Paper until its colour is picked. "From the theme" becomes "Paper's colour", and "Use the theme's"
  becomes "Use Paper's colour".
- **The file keeps its Paper line though the button goes.** Without it, a Gauge, a Progress bar and a refresh button offer no
  colour at all. Designs with no theme have that gap now; task 9 closes it.
- **Widgets on a theme** look exactly as they do. "No theme" stays plain greys.
- **Typeface and corners** stay on each layer. The whole widget's typeface moves to its top row.

## How it is stored

- **The design file** gets a `palette` setting: its colours' names, and each option's key, name and colours. A tied layer says
  which palette and colour it uses. Renaming an option loses nobody's pick, because picks keep its key.
- **The drawn widget** keeps an ordinary colour, the first option's, with a small tag beside it. One pass swaps tagged colours
  before drawing, so fades, charts and shapes need no change. It works on each copy's own drawing, never on the decoded one
  that copies share. The tree checker lets the tag through (run on six sample trees).
- **Where the phone finds the colours:** every option's go in `setup-fields.json`, and Setup's pick is in `premade.json`. The
  widget reads both today. If a palette or colour is missing there, the drawing keeps its own.
- **The copy's saved folder** is named from its picks. A palette pick is always left out. A colour setting's pick is left out
  only when the setting is tied straight to layers, no condition or Follows reads it, and no data function takes `settings`
  (such a function gets every setting, so nobody can tell which it uses). If any of those is so, the pick keeps its own folder,
  as today. This is worked out for each setting when the widget is sent (task 3), and `setup-fields.json` carries the answer. A
  widget built before this works as today until built again.
- **An older app** won't open the design in the Builder: "This design's settings fields are not ones the Builder can use." A
  widget already drawn should show its first option.

## Follows, and the tasks this touches

Follows changes a colour with a *value*, in a run. A palette changes it with a *person's choice*, without one. The two can be
built side by side, but they share files, so the order of merging matters.

- **T-11476** edits the same four files as task 3, and goes first. Task 3 then lets its steps and
  tables take a palette's colour; the compiler's check (`BOUND_PAINT`) refuses one today. A blend between two palette colours is
  refused in plain words, because a run works out the mix and a palette change has no run.
- **T-11805:** a line's colour can be one of the palette's. The old Colour row reads "As it is" only when it follows data; a
  palette's is named. It shares `BuilderBindings.swift` with task 6, so they merge one at a time.
- **T-12633 and T-6827** (Setup's settings in Edit Widget; "top priority", Evan, 12:32 PM) stay ahead: task 1 edits the same files.
- **T-10080:** Setup's tool row loses its palette button. Task 9 edits the same file, after it.
- **T-9950** gives Python widgets their Setup, before task 8. **T-8714** (style options in Python) gives its colours to
  task 8. The rest of it (sizes, typefaces, our own Weather and Clocks) overlaps T-9950 and is still to be decided.
- **T-8715:** rewritten as "Match my Home Screen", an option a palette may offer. The theme named `screen` goes.
- **T-8716:** the Home Screen's colours are still picked in the designer, but reach only widgets set to match. Task 12 is these
  two lines, not a new one.
- **T-8717 and T-8718** (theme styles, AI themes) fill in palettes instead. Evan's "give everything red theming" (12:12 AM)
  still stands.
- These four wait for question 1. So do four that build on themes: T-8719, T-9278, T-9279 and T-12705.

## Tasks, new abilities first


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Tasks, new abilities first, scrolls sideways" data-n="1 3" style="--tw:1181px" markdown="1">

| # | Task | Size | Files | After | Shown done by |
|---|---|---|---|---|---|
| 1 | A colour pick stays out of a copy's saved folder | S | `WidgetSetup.swift`, `WidgetPlacement.swift` | T-12633, T-6827 | Test: a marked pick keeps the folder; any other works as today, and so does a colour both tied to a layer and read by code. The mark must be a field of `Choice`, whose id drops unknown keys |
| 2 | Fill tagged colours while drawing | M | `TreePalette.swift` (new), `TreeView.swift`, `PyWidget.swift`, `LocationWidget.swift`, `TreePictures.swift`, `ProjectListing.swift`, `TreePictureWarmUp.swift` | 1 | Test: text, fade, chart and shape change with no run, from the same folder; so does the still picture in Projects, which is kept by its tree alone today. Likeliest mistake: filling after `guard key != id` in `drawn`, which skips a palette-only copy |
| 3 | The Palette setting in the design file; colour settings get a dark colour; both write the tag | L | `catalog.py`, `design.py`, `compiler.py`, `BuilderDesignReader.swift`, `pywidget_ui/__init__.py`, `viewtree.schema.json`, `PremadeSettings.swift`, `WidgetSetupFile.swift` | T-11476 | Test: designs without colour settings compile to the same bytes; `setup-fields.json` holds every option's colours. An app that doesn't know the new kind of field reads no Setup at all, so the kind goes in here |
| 4 | Pick a palette in Setup and Edit Widget | M | `BuilderSettingsFields.swift`, `PremadeSettings.swift`, `WidgetSetup.swift`, `WidgetPlacement.swift` | 1, 2, 3 | UI test: a pick changes the widget. The Setting row's help says any change starts the copy's game again; it is one text for all picks, so it must say which do |
| 5 | The maker's palette page | M | `BuilderPalettePage.swift` (new; `BuilderPalette.swift` is something else), `BuilderSettingsFields.swift` | 3, 4 | UI test: add an option, change its dark colour |
| 6 | "Let people change it in Setup" on a layer | M | `BuilderThemePanel.swift`, `BuilderBindings.swift` | 5 | UI test: tie and untie Colour, then Background; by hand takes the same taps as today |
| 7 | See two copies on a real Home Screen | S | `ops/runs` | 4 | Film: two palettes, one count that never restarts, and the seconds taken |
| 8 | Palettes in Python widgets | M | `pywidget_ui/__init__.py`, `WidgetSetup.swift` | 4, T-9950 | Test: the code above shows in Setup |
| 9 | The theme button goes; new words; every layer gets a colour | S | `BuilderCanvasView.swift`, `BuilderThemePanel.swift` | 6, T-10080 | UI test: a Gauge's colour is picked by hand with no theme |
| 10 | Edit with AI colours by hand, and adds a palette only when asked | S | `AIEditBuilder.swift` | 6 | Test: "make it red" adds no setting |
| 11 | Contrast on the palette page | S | `BuilderPalettePage.swift`, `ScreenTheme.swift` (its `ratio`) | 5 | Test: a pale option gets an offer that passes; so do words picked by hand on a palette's Board |
| 12 | Match my Home Screen (T-8715, T-8716) | L | `LayoutThemeSheet.swift` (new), `TreePalette.swift` | 4, question 1 | UI test: a matching widget changes, its neighbour doesn't |

</div>


**Tasks 4, 5, 6, 9, 11 and 12 are also looked at** on a Simulator: light, dark and the largest text, with 5 on an iPad too.

**Tasks 1, 2 and 3 reach testers together; the next build doesn't wait for them.** With task 1 alone, a copy with a new colour
would share the widget's folder and draw its old colour. A tester's copy with a colour pick may start again once when they
arrive. Tasks 1, 2 and 4 suit one long session, 3, 5 and 6 another; 4 waits for 3, and 5 for 4.

## Other ways we looked at


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Other ways we looked at, scrolls sideways" style="--tw:638px" markdown="1">

| Way | Why not |
|---|---|
| Several colour settings | Uses up the six rows, and people must match colours themselves |
| Choices through Follows | Every layer repeats every option; restarts the copy's data |
| The first plan: one theme for every widget | Evan ruled it out, and with it November's "many pre-built themes" (#291) |

</div>


## What was not checked

- Nothing ran on a phone or Simulator. The app was read in code, twice; only the drawings were seen.
- How long a redraw takes, and how the real Edit Widget card looks (task 7).
- Whether one pass reaches the Home Screen, location widget, canvas, preview, Gallery and Projects' still pictures (task 2).
- The palette page with 8 options, which won't fit in the row of names as drawn (task 5).
{% endraw %}

</div>
