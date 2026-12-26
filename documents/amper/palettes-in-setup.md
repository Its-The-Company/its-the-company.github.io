---
layout: "default"
title: "Any look, by hand; palettes only if a maker adds one (T-12793)"
section: "documents"
description: "A person has complete freedom over how a widget looks."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/palettes-in-setup.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/palettes-in-setup.md</code></span></div><h1>Any look, by hand; palettes only if a maker adds one (T-12793)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-24, changed the same afternoon to follow an Investor's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> on #643. Nothing here is built.

## The rule

**A person has complete freedom over how a widget looks.**

- Every layer's look is set by hand: colours, typeface, corners, backgrounds, pictures, and what shows.
- PyWidget supplies one starting look, close to blank, in light and dark. It ships no preset palettes or themes to choose from.
- A palette exists only when a maker adds that setting to their own widget. A widget may have none, one or several.
- Anyone may match a widget to their Home Screen.
- PyWidget may point out words that are hard to read. It never refuses a look.

**The test for every task below: does this take away a choice?** If it does, it needs a reason the iPhone forces on us, with the
number written down. If there is none, the limit goes.

an Investor (#643, c8044856215, 3:03 PM), in part:

> Besides just the “default” palette (light and dark theme, essentially blank) for each widget/Page, the theme should be completely customizable and steerable into however the User wants. There shouldn’t be preset options (such as Harbor and Clay).

> Widgets shouldn’t be put into a box defined by a Palette (although a widget could certainly include a Palette setting or a set of Palette settings if they so choose […])

> someone should absolutely be able to match their widget appearance with their home screen or add whatever kinds of visual elements that they like.

> Ensure that we emphasize the lack of restrictiveness and complete freedom over visual design as a key tenet of the theme design.

an Investor (#503, c8041352505, 12:39 PM), in part:

> a widget's colors can be manually selected, they don't NEED to come from Setup. Setup just provides a way for a user to change theming without editing the widget itself

## The drawings

**The names (Mine, Dad's, Nana's) and their colours are invented by the maker in this example. PyWidget ships none of them.**
Drawn by `palettes-in-setup/draw.py`.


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

## How it works

**The maker**

1. **By hand:** open a layer, tap Colour, pick.
2. **To let people change it,** tap **Let people change it in Setup**. The colour starts a new palette, or joins one the widget
   has; the maker chooses which, and names it. **Pick by hand instead** unties it and keeps the colour.
3. **Add an option** with +. It starts as a copy of the one on screen. The Option row opens a list, so any number fits.

**The person using it** picks an option in Setup, and the widget above changes at once. Edit Widget's row reads "Palette: Dad's".
The copy's own pick wins, then Setup's, then the first option. VoiceOver reads "Dad's, selected"; the maker's wells read "Pieces,
dark".

**In Python** (after T-9950, which gives Python widgets their Setup):

```python
look = ui.Palette("Palette", {"Mine": {"board": ui.Color.hex("#dce8f2", dark="#13283a")},
                              "Dad's": {"board": ui.Color.hex("#f6e3d8", dark="#33190f")}})
ui.Text("Your turn").background(look.board)
```

## What a setting can change, and what starts again

A pick in the app's **Setup** never restarts a game or a count. A pick in **Edit Widget** can, because that copy then gets its own
folder, and its saved data lives there.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: What a setting can change, and what starts again, scrolls sideways" style="--tw:879px" markdown="1">

| A setting changes | When | Picked in Edit Widget |
|---|---|---|
| Colours, backgrounds among them, light and dark | Tasks 1 to 4 | Never restarts, if only colours hang on it |
| What is shown, and which of your pictures | Today, with a Choice setting | Restarts that copy |
| Corners and sizes | After T-11896 (Number settings) | Restarts that copy |
| Typeface: the iPhone's four designs | After T-11476 (Follows) | Restarts that copy |

</div>


- **One palette pick may change all of these.** The maker turns on **Let it change more than colours**, and Follows, conditions
  and code can then read the pick. The switch says first that a pick in Edit Widget will start that copy's data again. While it
  is off, a picture that Python paints follows Setup's pick, not a copy's own.
- **The restart is our limit, not the iPhone's.** A copy's drawing and its saved data share one folder. Keeping them apart would
  end it; that isn't planned or checked yet.
- **Two copies that differ only in a colours-only palette share one game.** That follows from what was recorded with an Investor's
  answer at 12:35 PM (#503, c8041237377): a colour change must not restart saved data.
- Your own font files wait for approval (T-8763).

## Limits, from the code

**There is no limit on the number of options, colours or palettes;** the iPhone doesn't force one. What remains is size:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Limits, from the code, scrolls sideways" style="--tw:711px" markdown="1">

| Limit | Where | What it means |
|---|---|---|
| 256 KiB for the whole design | `catalog.py:114` | Held in memory at once |
| 256 KiB for `setup-fields.json` | `WidgetSetup.swift:22` | 50 options of 50 colours, written as planned, took 107 KiB. Over the limit, Edit Widget loses every setting and says nothing, so task 3 says it in words before that |
| 512 KiB for a drawing | `limits.py:29` | Holds one option's colours and small tags, so more options don't grow it |
| 12 settings in a widget | `catalog.py:299` | Protects the memory of a run. A palette's pick is a short key, so palettes won't count (task 3) |
| 6 settings in Edit Widget | `WidgetSetup.swift:24` | iOS fixes the rows when the app is built; the six is ours. The rest follow Setup |

</div>


Limits of ours that fail the test:

- A Choice's saved value is cut to 40 characters (`BuilderSettingsFields.swift:256`), which can break a picture's path. Task 4.
- Follows is planned with 16 table entries, 8 colour stops and 16 steps. Past 16, a setting's options can only share "Otherwise".
  T-11476 and T-11805 should drop the <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> or give the reason.
- A blend between two palette colours was to be refused. Now the phone mixes them as it draws (task 2).
- **"Every look by hand" isn't true yet.** A Divider has no colour or background. A refresh button has no background or corners.
  A Gauge and a Progress bar have no corners. The last three have no colour without a theme. Task 9 closes these.
- Animations have no dark colours (not rechecked), and none of these tasks covers it.
- A location widget had no Setting rows until T-6827; since T-12879 it has the same card as every widget.

What the iPhone decides: iOS drops every colour on Tinted and Clear Home Screens (`builder-blocks.md`, T-12560), so all palettes look
alike there. T-12592 mends solid panels.

## The starting look, and widgets already made

- **Paper is the start.** Its accent is blue in light only; in dark it is grey. It also sets corners of 10, and its own typefaces
  only in large words. How plain it should be is question 4. A change would reach new widgets only.
- **The theme button goes,** and with it the list of ready-made themes. "From the theme" becomes "Paper's colour". The file keeps
  its Paper line, and the whole widget's typeface moves to its top row.
- **Widgets already on a theme** look exactly as they do.

## How it is stored

- **The design file** gets a `palette` setting: its colours' names, each option's key, name and colours, and the switch. Renaming
  an option keeps everyone's pick.
- **The drawn widget** keeps the first option's colour with a small tag beside it; a blend's tag names both colours and the share.
  One pass fills tagged colours before drawing, on each copy's own drawing, never on the decoded one that copies share.
- **The phone finds the colours** in `setup-fields.json`, and Setup's pick in `premade.json`. If one is missing, the drawing keeps
  its own.
- **A copy's folder** is named from its picks. A pick is left out only when nothing but colour hangs on it: for a palette, the
  switch is off; for a colour setting, no condition, Follows or data function that takes `settings` reads it. The send works this
  out and writes the answer in `setup-fields.json`. Older widgets work as today until built again.
- **An older app** won't open such a design in the Builder. A widget already drawn should show its first option.

## Tasks

Each task's files are in its board line.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Tasks, scrolls sideways" data-n="1 3" style="--tw:889px" markdown="1">

| # | Task | Size | After | Shown done by |
|---|---|---|---|---|
| 1 | A colour-only pick stays out of a copy's folder (T-12800) | S | T-12633, T-6827 | Test: a marked pick keeps the folder; any other works as today. The mark must be a field of `Choice`, whose id drops unknown keys |
| 2 | Fill tagged colours while drawing (T-12801) | M | 1 | Test: text, fade, chart, shape and a blend change with no run, and so does the still picture in Projects. Likeliest mistake: filling after `guard key != id` in `drawn`, which skips a palette-only copy |
| 3 | The Palette setting and its switch in the design file; colour settings get a dark colour (T-12802) | L | T-11476 | Test: designs without colour settings compile to the same bytes; 50 options of 50 colours arrive; too big is said in words; 13 palettes are allowed. An app that doesn't know the new kind of field reads no Setup at all, so the kind goes in here |
| 4 | Pick a palette in Setup and Edit Widget (T-12803) | M | 1, 2, 3 | UI test: a pick changes the widget. The row's help says which picks start again. A saved value over 40 characters stays whole |
| 5 | The maker's palette page (T-12804) | M | 3, 4 | UI test: add an option, change its dark colour, turn on the switch |
| 6 | "Let people change it in Setup" on a layer (T-12805) | M | 5 | UI test: tie to a new palette and to a second one; by hand takes the same taps as today |
| 7 | Two copies on a real Home Screen (T-12806) | S | 4 | Film: two palettes, one count, the seconds taken, and a list of 50 options in Edit Widget |
| 8 | Palettes in Python widgets (T-12807) | M | 4, T-9950 | Test: the code above shows in Setup. How Python turns the switch on is settled here |
| 9 | The theme button goes; the gaps above close (T-12808) | M | 6, T-10080 | UI test: a Gauge's and a Divider's colour are picked by hand with no theme |
| 10 | Edit with AI colours by hand (T-12809) | S | 6 | Test: "make it red" adds no setting |
| 11 | Point out words that are hard to read (T-12810) | S | 5 | Test: a pale option gets an offer, and can be kept as it is |
| 12 | Match my Home Screen (T-8715, T-8716) | L | 4, questions 1 to 3 | UI test: a matched widget changes, its neighbour doesn't, and undo brings it back |

</div>


- **Tasks 1, 2 and 3 reach testers together.** With task 1 alone, a copy with a new colour would draw its old one. A tester's copy
  with a colour pick may start again once when they arrive.
- **Tasks 4, 5, 6, 9, 11 and 12 are also looked at** on a Simulator in light, dark and the largest text, with 5 on an iPad too.
- **Order:** T-11476 edits task 3's files and goes first. T-11805 shares `BuilderBindings.swift` with task 6. T-8714 (style options
  in Python) gives its colours to task 8.
- **Task 12 needs its own design** if question 3 is a yes: a widget with no palette has no tagged colours for the phone to fill.
- **T-8717 and T-8718** (theme styles, AI themes) change the layers' own looks and add no preset.

## What was not checked

- Nothing ran on a phone or Simulator. The app was read in code; only the drawings were seen. This version had no second reading.
- How a Page takes its starting look: this plan covers widgets, and an Investor named Pages too.
- How long a redraw takes, and how Edit Widget shows a very long list (task 7).
- Whether one pass reaches every place a widget is drawn, and whether the phone can mix a blend's two colours there (task 2).
- The switch in task 5 and Divider's colour in task 9 are not drawn here.
{% endraw %}

</div>
