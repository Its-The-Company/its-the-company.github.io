---
layout: "default"
title: "Whole-screen themes in the Home Screen Designer: themes, style options, remixes and AI (T-8699)"
section: "documents"
description: "Overruled in part (December 24, 2026). an Investor on #643 (c8044856215): no ready-made themes. So the ready-made set and the Gallery shelf on this page won&#x27;t be built. What takes their place is in\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/screen-themes.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 53 · Sun Dec 13</span><span><code>pywidget/docs/design/screen-themes.md</code></span></div><h1>Whole-screen themes in the Home Screen Designer: themes, style options, remixes and AI (T-8699)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Overruled in part (December 24, 2026).** an Investor on #643 (c8044856215): no ready-made themes. So the ready-made set and the
Gallery <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> on this page won't be built. What takes their place is in [`free-look/palette-plan-checked.md`](palette-plan-checked.html) (T-12876).

Maren, 2026-12-13, from 4:03 PM ET, with Pernille (Python runtime) and Idris (iOS) named on the line. Asked by Jeremy
(an Investor, #503 c7679856959, 3:33 PM ET 12-13). It builds on the designer plan (T-8635,
[`home-screen-designer.md`](home-screen-designer.html)), the Builder's themes (`pywidget/python/pywidget_builder/themes.json`, T-7108 and
T-7954's [`theme-modes.md`](theme-modes.html)), the theme kits ([`themes.md`](themes.html), T-7123) and the dynamic themes planned in T-8096
([`ops/plans/T-8096-animated-premades.md`](../company/t-8096-animated-premades.html), on `builder-gaps/integrate2`, not on main yet). This page is a plan and a
drawing: nothing here is built. Pernille and Idris have not read it yet; each owner's read comes before the build
lines they own.

Jeremy's words, as he wrote them: "Would it make sense to have the option to choose between preset or user-created
visual themes for all of the widgets directly in the home screen designer? I imagine that each Python widget can have
selectable style options which people could remix and publish as an individual contribution to other people's
widgets. Then in the home screen designer, the user could select the theme for their whole home screen (or individual
pages separately) and it will make all of the selected widgets have that theme. If a version of one or more widgets
hasn't yet been created in that theme, the app will tell you and could be prompted to generate one in that theme with
AI or otherwise create it yourself. As with all other screens, these functionalities will be available via prompting
with the AI assistant."



The drawing is `screen-themes.svg`, written by `screen_themes_svg.py` beside it as geometry and text (no generated
image, no outside asset; `--check` holds every text to 4.5:1 on its ground). Paper in it is the approved widget look
(`creative/approved.md` item 9); Swiss is the app's approved look (item 10), shown as a widget preset only if the
Investors approve that use (section 7). "Waves red" is drawn as a theme a person made, in T-8635's example
colours: it is a person's content in the drawing, and if the company ever shipped it, it would be a DRAFT for the
Investors' look. The names "Sam" and "Ana" are made-up examples of people's names. On a Small widget the drawing
shortens the three state lines of the next section to "Made for it", "Takes its colours" and "Keeps its own"; the
words themselves are drafts for the screens of step 9.

## In two minutes

**What you will be able to do.** In the designer, tap **Theme** and pick one: a preset (Paper; others such as Swiss
once the Investors approve them), one you made,
or one you got from a file. Choose **Whole Home Screen** or **This page**. Every widget on it takes the theme: its
ground, its colours, its corners and its typeface, in light and in dark. A widget you want left alone gets **Keep its
own look**.

**Each widget says how it takes the theme.** Under each widget the designer shows one of three short lines:

- **Made for Waves red**: someone made this widget's version of the theme (you, PyWidget, or the person whose file you
  opened). It may change more than colours: a thin clock hand, the symbols filled, no seconds.
- **Takes Waves red's colours**: no one made a version, but the widget draws only in the theme's colours, so it
  follows the theme as it is. You can still make a version.
- **Keeps its own colours**: the widget draws colours of its own that a theme can't reach. The app says so and offers
  **Make one with AI**, **Make one yourself**, or **Leave it**.

That third line is a check, not a guess: the app reads the widget's last drawing and finds colours that aren't the
theme's.

**A widget's style options.** A widget can say which of its parts may be styled: a choice ("Hands: classic or
thin"), a switch ("Seconds"), a colour, a number. A theme can set them, and a person can too. A set of choices for
one widget in one theme is a **style**. A style is a small file of values, never code, so you can make one for anyone's
widget, keep it, share it as a file, and see who made the one it came from.

**Publishing to other people.** The file can be shared today's way, by file (the share sheet). A shelf in the Gallery
where anyone's styles and themes show to everyone is a different thing: it needs a server, sign-in, and Apple's rules
for content people post (report, block, filtering, a contact, age). The Investors ruled that 1.0 has no shelf of other
people's work (#274 A); whether and when themes and styles get one, and under which licence, is theirs to decide.
Until then the Gallery shows only the company's own themes and styles.

**What the AI does.** You can ask, for example, "Give my whole Home Screen a calm green theme" or "Make a Waves red
version of Weather". The AI writes a theme file and style files (numbers and names, checked by the app's strict
readers), and, only where a widget can't take a theme any other way, changes that widget's code in its project, shown
as a change you can undo. It never makes or picks a picture.

**What I recommend.** One theme file that holds a look and nothing else; themes resolved where the widget is drawn,
not written into each widget; style options declared as data beside each widget; remixes kept as style files with a
"based on" chain; sharing by file now, a shelf only on the Investors' word. Nine board-sized steps, listed at the end.

## What exists, and what it decides


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What exists, and what it decides, scrolls sideways" style="--tw:960px" markdown="1">

| What | Where | What it decides |
|---|---|---|
| The Builder has one listed theme, **Paper** (`paper_studio`: Paper in light, Studio's greys in dark), and two retired ones kept for old designs | `pywidget/python/pywidget_builder/themes.json`; [`theme-modes.md`](theme-modes.html) s2 | A theme already has a light and a dark look; its values are paints (`{"color", "dark"}`), `corners` and `font_design` |
| A theme value dresses only the rows a layer has no value of its own for; the person's own value always wins | [`themes.md`](themes.html) s2; `compiler.py` `themed` | The order of precedence below starts from this rule |
| The compiler writes the theme's values into the compiled Python as fixed colours | `compiler.py` `themed` and `look` (`_const(look[k])`) | A Builder widget can't change theme today without being compiled again. This is the real constraint behind question 3 |
| The renderer draws a tree's semantic colours (`text.primary`, `accent`, the widget card) from a theme it chooses: `TreeTheme.tokens` for a person's widget, `.paperStudio` for premades | `pywidget/ios/Shared/Premades.swift` `TreeTheme`; `TreePaint.swift` `TreeInk` | A theme can be applied at drawing time, with no run of the widget, for anything drawn in semantic colours |
| 21 of the 23 premades draw only semantic colors, and a test holds them to that; Claims and Patterns also draw fixed ones (section 2) | `pywidget/widgets/premade/_premade.py` (`THEME`); `test_premade_theme` | Those 21 can take any theme as soon as the renderer can |
| A widget is never told where it is; the designer's layout is the record, written for the widgets as `home-screen/tiles.json` in the App Group, with a Place setting when a widget can't tell | [`home-screen-designer.md`](home-screen-designer.html) s2; T-8636, T-8653, T-8655 (Place) | A page's theme reaches a widget through the same record and the same lookup |
| Edit Widget gives a placed copy settings of its own, a text among them, which the run reads as `pywidget.context.parameter` | `documents/app/widget-parameter.md` | The way a placed widget's choices reach its run already exists |
| The project file is written only by the app; it already records where a project came from (`origin`: the Gallery item, its release, a fingerprint per file) | `documents/app/project-manifest.md` | Credit for a remix can follow the same pattern |
| 1.0's Gallery holds only the company's own items, plus sharing by file; a shelf of other people's work at 1.2, only with Apple's written answer | [`ops/plans/pywidget/plan.md`](pywidget-plan.html) (#274 A, #275, 11-14); ADR-006 s2 | Publishing to others is not a 1.0 feature unless the Investors rule again |
| Terms say 13 or over; Apple's Declared Age Range check gates the marketplace; no likes, comments or feeds | `plan.md` (#293 A) | A shelf, if it comes, has no likes, comments or feed |
| Other people's Python never runs in the app's own process; marketplace items are data compiled by our own code | ADR-006 s4 | A remix must be data, not code |
| Guideline 1.2: an app where users "create, generate, upload, share, or otherwise contribute content" needs filtering, reporting with "timely responses", blocking, and published contact information; 1.2.1(a) age restriction for creator content | [`pywidget/docs/research/L6-app-review.md`](l6-app-review.html) (quoted there; no Apple page fetched for this plan) | The shelf's duties, named for the Investors below |

</div>


## 1. What a theme holds

A **theme** is one small file, `pywidget.theme` version 1, read strictly (a key the reader doesn't know refuses the
file, so there is no place in it for a picture, a web address or code). It grows today's `themes.json` entry; each of
today's three themes is one such file with the same values, so no saved design changes.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. What a theme holds, scrolls sideways" style="--tw:902px" markdown="1">

| Part | What it holds | From |
|---|---|---|
| **Name and credit** | `id` (made once, never changed), `name`, `version` (counts up on each change), `by` (a name the person typed when sharing, or none; "PyWidget" for ours), `based_on` (the theme it started from: its id, version and `by`) | New |
| **Colours** (each a paint, `{"color": light, "dark": dark}`; one colour = both modes) | `background` (the widget's ground), `foreground` (text), `accent` (symbols, gauges, progress, buttons), `well` (tracks, wells, the refresh disc) | `themes.json` today |
| **Second colours**, optional | `secondary`, `tertiary`, `on_accent`, `soft`, `raised`, `hairline`, `mark`, and the three status colours. When left out, the app works each one out from the four above by contrast (the way `themes-pro/themes_pro.py` solves a role's lightness to its target ratio), so a person sets four colours, not fifteen | [`themes.md`](themes.html) s2.2 roles |
| **Corners** | 0 to 64 points, on any layer with a background | `themes.json` |
| **Typeface** | One of the system designs: `default`, `rounded`, `serif`, `monospaced`, or `display` (New York in light, Rounded in dark). The theme's face is used at display sizes only (Title 3 and up, and values), as today. A large number with no weight of its own takes its face's weight, the same in light and dark: `serif` medium; `default`, `rounded` and `monospaced` semibold. `display` stays as it is (New York medium in light, Rounded semibold in dark). A weight the widget sets wins | `themes.json`, [`themes.md`](themes.html) s2.3 item 2 |
| **Ground** | `solid` (the background colour), `gradient` (two paints and an angle), `tiles` (a tile set, exactly as T-8653's layout key holds it: a kind such as `waves`, its light and dark palettes and its numbers), or later `sky` (T-8096's colours that follow the time of day, after `integrate2` lands) | T-8635, T-8096 |
| **Kit** | The four kit values [`themes.md`](themes.html) s2.3 item 3 left open: `edge` (none or hairline), `symbols` (outline or fill), `buttons` (pill or plain), `shadow` (none or soft, light only) | [`themes.md`](themes.html) s2.3 |
| **Option values for any widget** | `options`: values for widely used style option names (`seconds`, `density`), which a widget that declares that name takes (section 2) | New |

</div>


**What a theme never holds:** text sizes (they follow Dynamic Type), padding, sizes or places (layout is the person's),
pictures, web addresses, code, or a font file. Fonts stay the four system designs: no font file ships inside a theme,
so no font licence is ever in question (Commandment 6's asset rule), and the app's size doesn't grow with each theme.

**Icons.** A theme does not hold an icon set either. A set (a project's part, [`icon-sets.md`](icon-sets.html), T-9194) takes its colours
from a theme and remembers which, and a theme can be shared together with the sets made from it; the Theme sheet lists
them. A theme can never change an icon already on the Home Screen, which iOS keeps as a saved picture. That is
[`icon-sets.md`](icon-sets.html), section 4, and it adds no key to this file.

**Light and dark** follow [`theme-modes.md`](theme-modes.html): one theme, two looks; a person may mix one theme's light with another's dark
on a page, as a Builder widget can today.

**Checked, never refused.** The app checks a theme's colors when it is made, changed or opened. A theme that fails still opens, saves and draws: the colors are the person's to choose. The app lists each pair that is hard to read and offers the nearest color that passes. The renderer draws the file's colors as written and never swaps one. The one exception is Increase Contrast, which the person turns on in iOS: there, text and the accent move in lightness to 7:1, and marks to 4.5:1, by `appearance.py`'s rule. Themes PyWidget ships must pass with nothing listed. When the AI writes a theme, the failing pairs go back to it before the person sees the theme.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 1. What a theme holds, scrolls sideways" style="--tw:596px" markdown="1">

| Color | On | At least |
|---|---|---|
| `foreground`, `secondary` | every ground (each gradient end and tile band), `well`, `soft`, `raised` | 4.5:1 |
| `tertiary` | every ground | 4.5:1 |
| `success`, `warning`, `danger` | every ground | 4.5:1 |
| `success`, `warning`, `danger` | `well`, where they are rings and arcs, not words | 3:1 |
| `accent` | every ground, `well` | 3:1 |
| `accent` | `soft`, because New Game and the other small buttons set words in it | 4.5:1 |
| `mark` | every ground | 3:1 |
| `on_accent` | `accent` | 4.5:1 |

</div>


`tertiary` and `mark` are not checked on a well: no ready-made widget draws them there.

Each color gets one offer in each mode, which meets all its floors at once. `soft` is mixed from the accent, so taking an offer can move another pair: the app checks again after each one.

The screen works out each accent it offers together with the soft button color that accent would make, so taking the offer can't undo it. On some backgrounds of middle brightness no lightness of the accent passes: there the screen says "This icon color can't be made easy to read on this background." and offers the nearest lighter or darker background, together with the icon and text colors that pass on it, as one change that one Undo takes back. The person can keep their colors instead, and a gradient or tile background gets the sentence and no offer. The buttons: **Use These Colors** and **Keep Mine**.

**The failure mark.** On a theme's own ground, the red mark is drawn with no disc behind it in dark. The disc was added for Paper's dark card. In a theme it would lower the red from 4.5:1 to between 3.3 and 3.7:1 in most of the drawn themes. Paper, and a widget with a ground of its own, keep the disc.

**A file that can't be opened.** Under "This file can't be opened", one of these. They replace the words drawn in screens 07 and 08. They repeat nothing from the file, whose keys can be any text.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 1. What a theme holds, scrolls sideways" style="--tw:640px" markdown="1">

| When | Words |
|---|---|
| Unreadable, not an ordinary file, or over 64 KB | PyWidget can't read this file, or it's too big to be a theme. Choose another file, or get a new copy of the theme. |
| Not JSON, not an object, or its `format` is wrong or missing | This isn't a theme file, or it's damaged. Check that you chose the right file, or get a new copy of the theme. |
| Another `version` | This version of PyWidget can't read this theme. Update PyWidget, then open the file again. |
| An unknown key | This file has something a theme can't hold. A theme holds only colors and settings. Check that you chose the right file, or get a new copy of the theme. |
| A part is missing | This theme is missing its {part}. Get a new copy of the theme, or fix the file and open it again. |
| A part has a bad value | PyWidget can't use this theme's {part}. Get a new copy of the theme, or fix the file and open it again. |

</div>


The parts, in the Builder's names where it has one:
- **Colors:** `background` background color, `foreground` text color, `accent` icon color, `well` well color, `secondary` second text color, `tertiary` third text color, `on_accent` filled button text color, `soft` soft button color, `raised` raised background color, `hairline` thin line color, `mark` line color, `success` success color, `warning` warning color, `danger` failure color. `colors` itself, or a color the reader doesn't know: colors.
- **The rest:** `id` ID, `name` name, `version` and `revision` version number, `by` and `based_on` credit, `corners` corner size, `typeface` typeface, `ground` background style, `kit` edge, symbol, button or shadow setting, `options` widget options. Anything else: settings.

### Options for the theme's shape


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Options for the theme&#x27;s shape, scrolls sideways" style="--tw:960px" markdown="1">

| Option | Cost | Risk |
|---|---|---|
| **A. One theme file: colours, corners, typeface, ground, kit, option values** (recommended) | One reader in Python and Swift, as `themes.json` has now | Grows by version; the strict reader keeps it from becoming a bag of anything |
| B. Colours only (a palette), everything else per widget | Smallest | A "theme" that can't round corners or set a ground doesn't make a page look like one set |
| C. A theme that also carries each widget's layout and sizes | Largest | Takes over what the person arranged; layout belongs to the designer, not the theme |

</div>


## 2. How a Python widget declares its style options

**Step one costs nothing: draw in the theme's colours.** A widget that draws only semantic colours (`text.primary`,
`accent`, the widget card) already takes any theme, because the renderer picks those colours at drawing time
(`TreeTheme`). Of the 23 premades, 21 are like this today. The change is in the renderer: `TreeTheme` gains a third case, a
theme's values, so it can draw any theme, not only Paper and the tokens (build step 2). A colour a widget writes as
`#ff8800` is the widget's own and stays, as a Builder layer's own value does.

**Step two: declare what else may change.** A widget lists its style options in a small data file beside it,
`<output>.style.json` (`pywidget.style-options` version 1), which the project file names on that output. It is data
the app reads without running anything, so the designer, the Gallery and the AI can list a widget's options before
it ever runs, including a widget from someone else.

```
{"format": "pywidget.style-options", "version": 1,
 "options": [
   {"key": "hands",   "label": "Hands",   "kind": "choice", "choices": ["classic", "thin"], "default": "classic"},
   {"key": "seconds", "label": "Seconds", "kind": "toggle", "default": true},
   {"key": "hand",    "label": "Hand colour", "kind": "paint", "follows": "accent"},
   {"key": "rings",   "label": "Rings",   "kind": "number", "min": 1, "max": 4, "default": 3}
 ]}
```

- Kinds: `choice`, `toggle`, `paint` (light and dark), `number` (a range), `face`, `corners`.
- `follows` names the theme value an option takes when nothing more particular sets it (`accent`, `corners`, a kit
  value, or an option name from the theme's `options`).
- The run reads the chosen values as `pywidget.context.style` (`context.style["hands"]`), as it reads
  `context.parameter` today; a missing value reads as its default. A helper, `ui.style("hands")`, does the same in one
  call and is what the AI writes.

**How one value is chosen** (the drawing's lower row), first that applies:

1. The person's own value on this placed widget (Edit Widget, or the designer's style sheet).
2. The widget's **style** for the theme in force (section 4): made by the person, shipped by us, or opened from a file.
3. The theme's value: the option's `follows`, or a role the widget draws in.
4. The option's `default`.

**Which widgets "have a version" in a theme** (Jeremy's "the app will tell you"). The app decides from the widget's
last saved drawing (the preview cache, else its saved sample), with no run:


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 2. How a Python widget declares its style options, scrolls sideways" style="--tw:839px" markdown="1">

| State | Rule | What the designer shows |
|---|---|---|
| Made for the theme | A style exists for this widget and this theme | "Made for Waves red" |
| Takes the theme's colours | No style, and every colour in its drawing is a semantic colour or a `follows` option, and it can draw the theme's ground (a tiled ground needs the widget's root ground to be the theme's) | "Takes Waves red's colours" and, in its menu, Make a version |
| Keeps its own colours | Any fixed colour in its drawing, or a ground of its own | "Keeps its own colours", and a card: Make one with AI, Make one yourself, Leave it |

</div>


**The two premades with colors of their own.** T-8713 changes neither.
- **Claims** keeps its four player colors in every theme, because they tell the players apart. Its ground, words and buttons follow the theme.
- **Patterns** keeps the sky's colors in Sky ridges and Day rose, because the color is what they show. Its other five patterns hold Paper's ground and accent as fixed values. A later step gives them the theme's `background` and `accent` by name, with Paper's pixels unchanged. A moving pattern needs a flat, opaque ground, so that step must also keep a gradient theme from showing a seam round the figure.

The other 21 need no change. Amber for the sun, moon and stars is `warning`, which a theme may set.

### Options for declaring style options


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Options for declaring style options, scrolls sideways" style="--tw:937px" markdown="1">

| Option | Cost | Risk |
|---|---|---|
| **A. A data file beside the widget, read without running it** (recommended) | A reader, a manifest key, `context.style` | Two places to keep in step (the code and the file); the AI and the style sheet write both, and a run warns when the code reads a key the file doesn't declare |
| B. Declared in Python (`STYLE = ui.Styles(...)`), read by running the widget | No second file | Listing a stranger's widget's options means running their code, which ADR-006 s4 rules out for other people's code; slow in the designer |
| C. No declarations: only the semantic colours | Nothing to build beyond the renderer | A theme can recolour but never change a clock's hands or switch seconds off; "selectable style options" isn't met |

</div>


## 3. How a Builder design takes a theme

Today a design names its theme (`"theme": {"name": "paper_studio", "look": {...}}`) and the compiler writes the theme's
values into the compiled Python as fixed colours. So the question is where the theme is applied.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 3. How a Builder design takes a theme, scrolls sideways" style="--tw:1280px" markdown="1">

| Option | What it means | Cost | Risk |
|---|---|---|---|
| A. Write the screen's theme into each design and compile again | Choosing a theme rewrites every Builder widget's design file | Small code | Changes the person's own files for a choice made elsewhere; one widget on two pages with two themes can't be both; Undo must cover many files |
| **B. "Follow the Home Screen": resolved at drawing time** (recommended) | A design may say `"theme": {"name": "screen", "else": "paper_studio"}`. For it, the compiler writes a theme reference (a new `pywidget_ui` value, `ui.ThemeValue("accent")`) in place of each colour, corner and face the theme dresses; the renderer fills each from the theme in force for that placed widget, else from `else` | Compiler, catalog (a minor version up; an older app refuses `screen` as `bad_theme`, which is right, as T-7954's mix was), the renderer case of section 2 | The compiled Python no longer shows the final colours; the code view says "colours from the Home Screen's theme" on those lines |
| C. Compile once per theme in use | Each placed widget runs the output for its page's theme | Files multiply per widget and theme | Python widgets can't do the same; two ways to theme |

</div>


With B:

- A new Builder widget starts on **Follow the Home Screen**, with Paper as its `else`, so a widget not in any layout
  looks exactly as today. Saved designs keep their named theme and compile to the same bytes (the golden check of
  [`theme-modes.md`](theme-modes.html) s3 holds).
- The person's own changes (`look`) stay fixed values and still win, as now.
- **The Builder's style options are made for the person**: every theme value the design uses is an option that
  `follows` it, and any layer value can be marked **Offer as a style option** (a hand's colour, a ring's count); the
  Builder writes the `<output>.style.json` itself.
- The tiled ground is T-8661's root setting; under a theme whose ground is `tiles`, "the screen's tile set" is the
  theme's.

## 4. Where the theme is in force: whole screen, a page, a widget

- The layout file (T-8653's optional keys, version stays 1) gains `theme` for the whole layout and an optional
  `theme` per page, plus **Keep its own look** per cell. **Whole Home Screen** sets the layout's theme and asks before
  clearing a page's own; **This page** sets that page's.
- The app writes the themes in force into the same derived record T-8635 writes for tiles (`home-screen/tiles.json`
  in the App Group gains a `themes` member: each page's theme values, and each placed widget's style values for it).
  One record, one lookup by project, output and size, one **Place** setting when a widget can't tell (T-8655). No
  second record.
- A placed widget that isn't in the layout, or that the lookup can't place, draws its own theme (`else` for a Builder
  design, the tokens for a person's Python widget, Paper for a premade), so it is never broken, only unthemed.
- A theme change redraws every widget: colours at drawing time; a changed style value reaches `context.style` on the
  widget's next run, which the app asks for at once (reloads asked while the app is in front cost no budget,
  `L2-refresh-budget.md`).

## 5. Remixes: styles, credit, and the Gallery

**What a remix is.** A **style** is a file, `pywidget.style` version 1: which widget (its Gallery item and release, or
its project and output), which theme (id and version), the option values, `by`, and `based_on` (the style or widget it
started from). It holds no code, no picture and no address; its reader refuses any key it doesn't know. Making a
style for someone else's widget changes nothing in their widget: it is a set of choices from the options their
widget offers. That is what makes Jeremy's "individual contribution to other people's widgets" possible without
running anyone's code (ADR-006 s4).

**Credit.** The `based_on` chain is kept on every copy and every remix of a remix, and the app shows it in words on a
style's row: "Waves red for Weather · by Sam · based on Weather by PyWidget". `by` is only ever a name the person
typed when they shared; nothing else about them is in the file. The widget's own credit stays the project's `origin`.

### Options for publishing


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: Options for publishing, scrolls sideways" style="--tw:1280px" markdown="1">

| Option | What it is | Fits the recorded decisions? | Needs |
|---|---|---|---|
| **A. Share by file** (recommended now) | Share a theme or style through the share sheet; opening one shows its name, `by`, `based_on`, what it changes, and Keep or Discard | Yes: #274 A keeps sharing by file in 1.0 | Nothing from the Investors beyond this plan |
| **B. The company's own themes and styles on the Gallery** (recommended now) | Presets and styles we make, on a Gallery shelf, with Get | Yes: the Gallery holds the company's items | Gate 2 for any look outside the approved guide (below) |
| C. A shelf of everyone's themes and styles | Anyone publishes; everyone browses and gets; credit shown | Not in 1.0 (#274 A); the Investors decide whether a data-only shelf waits for Apple's answer (#275) as code does | The Investors' decisions below, a server and sign-in (spending, theirs) |

</div>


**The Investors' decisions, if C is wanted** (the company decides none of these):

1. **App Review 1.2 duties** for content people post: a way to filter objectionable material before it shows (a style
   is numbers, but its name, its description and the `by` name are words people type); a way to **report** content
   with timely responses; a way to **block** a person; published contact information; and who answers reports and
   takes things down, and how fast. 1.2.1(a): age gating, already ruled as Apple's Declared Age Range check with
   Terms at 13 or over (#293 A).
2. **Licensing.** Which licence a published theme or style carries (for example a public-domain dedication, or a
   licence that requires credit, which the `based_on` chain already supports), what the Terms say a publisher grants
   to other people and to the company, and whether a widget's maker may turn off styles for their widget.
3. **Consent.** Whether a style for someone else's widget may be published without that widget's maker agreeing.
4. **Names and marks.** Theme names that use other companies' names or marks ("like Spotify") are refused at publish
   (5.2); the list and the review are part of decision 1.
5. **Whether the shelf waits for Apple's written answer** (#275), as the shelf of block projects does.
6. **Pro.** Whether making and choosing themes is free or part of Pro. The Investors' #410 C (7:42 PM ET, 11-30)
   already says every theme the app has today is free, and Pro gets looks and themes added later and the theme
   editor; making a theme by hand is the theme editor, so under #410 C it is Pro. This plan first recommended free
   without #410 in view; with it on record, the T-8720 card recommends keeping #410 C (the AI stays Pro as now, and a
   moving tiled ground stays Pro as T-8635 says). It is that card's question 2.

Under #293 the shelf, if built, has no likes, comments or feed: a widget's page lists its styles, the maker's own
first, then newest first.

## 6. AI: making a themed version

The designer's AI session (T-8635 section 3) gains four tools, each through the same code as the buttons:


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 6. AI: making a themed version, scrolls sideways" style="--tw:435px" markdown="1">

| Tool | What the app does |
|---|---|
| `read_themes` | Gives the themes the person has, the theme in force on each page, and each cell's state (made for, takes, keeps its own) |
| `propose_theme` | Takes a theme file, checks it (strict reader, contrast), and draws the page in it as a proposal, dashed as T-8635's proposals are; changes nothing yet |
| `make_style` | Takes a widget and a theme and writes a style file of option values; refused, with the reason, when the widget declares no options |
| `apply_theme` | Sets the theme on the whole screen or a page, one card with Undo |

</div>


**"Make the missing ones."** When cells keep their own colours, the card offers **Make them with AI**. For each:

1. A widget with style options gets a **style file** (values only).
2. A Builder design gets design-file changes by the Builder's rules (B1 to B5): switch it to Follow the Home Screen,
   and mark values as style options.
3. A Python widget with fixed colours needs a code change: in that project's session, the AI replaces its fixed
   colours with semantic colours or `ui.style(...)` reads and writes its `<output>.style.json`. The change shows as a
   change to the file, runs in the preview first, and is kept or undone; it is never made to a widget the person only
   has from someone else without making their own copy first (Get's rule).

All of one request undoes together (**Undo all**, as T-8660 builds it).

**What the AI writes, and never.** Theme files, style files, design files and the person's own project code, all read
by strict readers or shown as a change. It never makes, picks or fetches a picture: no key in any of these files can
hold one. A prompt such as "a theme like a photo of the sea" gets colours and a code-drawn `waves` ground, and the
reply says so.

**By prompt**, as everywhere: "Give my whole Home Screen a calm green theme", "Use Paper on page 2 only", "Make a
Waves red version of Weather with thin hands", "Which widgets don't take this theme?", "Keep Calendar as it is".

## 7. What needs the Investors (Gate 2 and the rest)


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 7. What needs the Investors (Gate 2 and the rest), scrolls sideways" style="--tw:960px" markdown="1">

| Part | Needs an approve? | Why |
|---|---|---|
| The theme mechanism, files, the designer's flow, the AI tools | No | Company decisions; the screens are drawn in the approved Swiss set |
| **Paper** (`paper_studio`) as a preset | No | The approved widget look: item 9 ("the pre-mades should use Paper/Studio as the default for light/dark mode") and [`theme-modes.md`](theme-modes.html) |
| **Swiss as a widget theme** | Yes (<span title="Commandment 51: the Investors approve every visual before it ships.">C51</span> card with previews, T-8720, question 1) | Item 10 approves Swiss as the app's own look, provisionally; it says nothing of widget themes, and the guide infers nothing (checked again 12-14: no <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> in `log/rulings.md` settles it) |
| Themes a person makes | No | Their own content, as a person's own colours in the Builder are today |
| **Ember, Fern and Graphite as widget themes** | Yes (C51 card with previews, T-8720, question 1) | Item 5 approved them as editor themes only |
| Any other preset we would ship, and the Waves red colours if we shipped them | Yes | Item 9 leaves "which other prebuilt themes ship and how each looks" open |
| The new screens' look beyond today's components | Yes, on the card | Item 9: "the specifics of the design work come later" |
| A Gallery shelf of everyone's themes and styles | Yes: section 5's decisions 1 to 5 (the T-8720 card's question 3; decision 6 is its question 2) | #274 A, #275, #293; 1.2; spending on a server |
| Pro or free | Yes (the T-8720 card's question 2) | #87 set Pro's contents; #410 C (11-30) made today's themes free and put the theme editor and later themes in Pro |

</div>


## 8. App Review and privacy

- **2.3.1.** Words say what is true: "Takes the theme's colours", never "works with every widget". The designer still
  never claims to see the real Home Screen (T-8635 s4).
- **4.2.** Themes are app features drawn from data; they add to the designer's real work.
- **5.2.** Presets use no one else's names or marks; a person's theme name stays theirs on their phone, and is only
  checked if a shelf ever publishes it.
- **1.2** applies only when other people's content is shown to everyone (section 5, option C). Sharing a file person
  to person, which the app already allows for projects, adds no 1.2 duty that the Investors haven't already weighed in
  #274.
- **Privacy.** Themes and styles stay on the phone. A shared file holds a `by` name only if the person types one at
  sharing; it holds nothing else about them. With the AI, the themes and the layout go to Anthropic with the person's
  own key, on Send, as the layout does in T-8635 (its step 12's privacy line covers themes too).

## The screens, drawn (T-8720)

Drawn 12-14 by `screen-themes/draw.py` (run `python3 -I draw.py --check` there: every file matches the script, holds
no picture, link or outside font, and every text run reaches 4.5:1, or 3:1 for large words, on every ground it sits
on; 998 runs, 0 problems). Each file holds the light appearance above and the dark below. The interface is the
approved Swiss set; the dashed presets, Swiss, Ember, Fern and Graphite, are marked **Awaiting the Investors'
approve** wherever they show. Waves red (yours) and Sea glass (from a file, by a made-up "Ana") stand for people's
themes. The script loads `home-screen-designer/draw.py` for its frame, buttons and symbols, so `--check` fails here
when a change there would move these files.


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: The screens, drawn (T-8720), scrolls sideways" data-n="2" style="--tw:536px" markdown="1">

| Screen | iPhone 17e | iPad |
|---|---|---|
| The Theme sheet: Whole Home Screen or This page; PyWidget's presets; yours and from files; New theme and Make with AI; the question before Whole Home Screen clears a page's own theme | 01 | 02 |
| Each widget's state: Made for it, Takes its colours, Keeps its own (a badge on the page, the words beside it); the card with Make one with AI, Make one yourself, Leave it; Keep its own look in a widget's menu | 03 | 04 |
| A widget's style sheet: each option and where its value comes from (you, the theme, the widget's default); the styles for one widget, each with its credit | 05 | 06 |
| The opening card: a theme file (name, by, based on, what it changes, Keep or Discard), a style file, and a file the strict reader refuses | 07 | 08 |
| The presets for the card: Weather, Time and Sunset in Paper, Swiss, Ember, Fern and Graphite | 09 | (the same widgets) |

</div>




Ember, Fern and Graphite are drawn in item 5's approved colours, mapped: the page colour is the widget's ground, the
keyword colour its accent, the selection colour its wells, the comment colour its second words; the system typeface.
**The card** is `ops/requests/t8720-screen-themes-card.md`: question 1 the four presets and the screens' look, question
2 Pro or free (#410 C: the five presets free, making a theme by hand or with AI and a moving tiled ground Pro), question 3 the shelf's five decisions (section 5's 1 to 5). Recommended: A (all four presets),
E (keep #410 C), F (no shelf in 1.0). With no answer only Paper ships, #410 C stands and there is no shelf.

## Recommendation

**One theme file that holds a look; themes applied where the widget is drawn; style options declared as data; remixes
as credited style files, shared by file until the Investors decide on a shelf.**

1. **A theme** is one strictly read file: four colours (others worked out by contrast), corners, a system typeface,
   a ground (solid, gradient, or a T-8653 tile set), the four kit values, and option values. Never a picture, a font
   file, a size or code. Today's three Builder themes become three such files unchanged.
2. **The renderer applies it.** `TreeTheme` grows from two fixed cases to any theme's values, so every widget drawn in
   semantic colours, 21 of the 23 premades included, takes a theme with no run. Builder designs get **Follow the Home
   Screen**, compiled to theme references with a fallback theme. The theme in force reaches each placed widget through
   T-8635's App Group record and its lookup.
3. **Style options are a data file beside each widget** (`<output>.style.json`), read without running it; the run
   reads the values as `pywidget.context.style`. The Builder writes this file itself. The app tells each widget's
   state from its last drawing: made for the theme, takes its colours, or keeps its own, and offers AI or by hand for
   the last.
4. **A remix is a style file** with a `based_on` chain shown in words. Sharing by file and the company's own Gallery
   shelf now; a shelf of everyone's work only on the Investors' decisions in section 5 (the T-8720 card).
5. **The AI** writes theme files, style files, design changes and, only where needed, a change to the person's own
   code shown as a change; never a picture.

What this costs: nine board lines. What it risks most: Python widgets with fixed colours, which can't take a theme
until someone changes them; the third state and Make one with AI are there so the app says so instead of hiding it.

## Build steps

Board-line-sized, in order. Owners are a suggestion for the Operator; every line's code is reviewed by someone other
than its author.

1. **T-8712 The theme file and its check.** Pernille with Idris. `pywidget.theme` version 1: reader and writer in Python
   and Swift checked against one table of cases; derived second colours; the contrast check with the nearest passing
   colours; today's three themes as files with identical compiled output. Targets:
   pywidget/python/pywidget_builder/screen_theme.py (new), pywidget/python/pywidget_builder/themes.json,
   pywidget/ios/Shared/Theme/ScreenTheme.swift (new), pywidget/tests/builder/test_screen_theme.py (new).
2. **T-8713 The renderer draws any theme.** Idris. `TreeTheme` gains a theme's values; premades and semantic-colour
   widgets drawn in Paper, Swiss and a test theme on the iPhone 17e Simulator, light and dark, matching today's
   pixels for Paper. Targets: pywidget/ios/Shared/Premades.swift, pywidget/ios/Shared/TreePaint.swift,
   pywidget/ios/Tests/PremadeThemeTests.swift.
3. **T-8714 Style options for Python widgets.** Pernille. `<output>.style.json`, the project file's `style` key,
   `pywidget.context.style` and `ui.style()`; Weather, Clocks and Sun & moon declare theirs. Targets:
   pywidget/ios/App/Runtime/pywidget/context.py, pywidget/python/pywidget_ui/__init__.py,
   pywidget/widgets/premade/clocks.py, pywidget/tests/bridge/test_widget_style.py (new).
4. **T-8715 Builder designs follow the Home Screen.** Pernille with Idris. The `screen` theme with `else`, theme
   references in the compiled Python, Offer as a style option, the Builder writing the style file, and the AI's rule
   text. Targets: pywidget/python/pywidget_builder/catalog.py, pywidget/python/pywidget_builder/compiler.py,
   pywidget/tests/builder/test_theme.py, pywidget/ios/App/AIEdit/AIEditBuilder.swift.
5. **T-8716 Theme in the designer.** Idris. Whole Home Screen or This page, Keep its own look, each cell's state, the
   layout keys and the App Group record's `themes` member with T-8636's lookup. After T-8653 and T-8636. Targets:
   pywidget/ios/App/Layouts/HomeScreenLayout.swift, pywidget/ios/App/Layouts/LayoutEditorView.swift,
   pywidget/ios/App/Layouts/LayoutThemeSheet.swift (new).
6. **T-8717 Make a style by hand.** Idris with Maren. The style sheet on a selected widget: its options for the
   theme in force, saved as a style file, with Undo. Targets: pywidget/ios/App/Layouts/LayoutStyleSheet.swift (new),
   pywidget/ios/App/Layouts/LayoutEditorModel.swift.
7. **T-8718 AI themes and styles.** Idris, reviewed by Pernille. `read_themes`, `propose_theme`, `make_style`,
   `apply_theme`; Make them with AI with one Undo all. After T-8659 and T-8660. Targets:
   pywidget/ios/App/AIEdit/AIEditLayoutTools.swift, pywidget/ios/App/AIEdit/AIEditAppChanges.swift,
   pywidget/ios/Tests/AIEditLayoutThemeTests.swift (new).
8. **T-8719 Share themes and styles by file, with credit.** Idris. Export and open through the share sheet; the
   opening card shows name, by, based on and what changes. Targets: pywidget/ios/App/Layouts/ThemeShare.swift (new),
   pywidget/ios/Tests/ThemeShareTests.swift (new).
9. **T-8720 Draw the theme screens and ask the Investors.** Maren with Ines. The Theme sheet, cell states, style
   sheet and opening card, code-drawn, light and dark; one card for the presets that need an approve (Swiss, Ember,
   Fern and Graphite as widget themes), Pro or free, and the shelf's decisions. Targets:
   pywidget/docs/design/screen-themes/ (new). Drawn 12-14: see "The screens, drawn" above; the card is
   `ops/requests/t8720-screen-themes-card.md`.

Not in these steps, named so they aren't forgotten: Patterns' five fixed-color patterns in a theme, with Claims' green square made dark enough for its white letter (section 2; needs a board line); icon sets that take a theme's colours ([`icon-sets.md`](icon-sets.html), T-9194: its steps 7 and 8 sit after T-8716 and T-8719); the shelf itself (waits on step 9's answers); `sky` grounds
(after `integrate2` lands); a person's own photo as a ground (T-8635 left it for later; never chosen by the AI).

## What would make this fail

- **Many widgets keep their own colours.** Person-written Python with fixed colours can't take a theme; the third state
  says so. If it is most widgets, the editor's completion should offer semantic colours first.
- **Theme references slow the Builder's compiled code or confuse the code view.** The code view's note covers the
  reading; a host timing check in step 4 covers the cost.
- **A theme's colours fail on a tile set's bands.** The check reads every band and lists each pair that fails, with the nearest color that passes. The theme still saves (section 1).
- **The placement record is wrong** (a widget moved by hand). Then a widget may draw another page's theme; the same
  three fixes as T-8635's (put it back, tell the designer, Place) apply.

## Sources read

[`pywidget/docs/design/home-screen-designer.md`](home-screen-designer.html) and `home_screen_designer_svg.py`; [`theme-modes.md`](theme-modes.html); [`themes.md`](themes.html);
`pywidget/python/pywidget_builder/themes.json` and `compiler.py` (`theme_values`, `themed`, `look`);
`pywidget/docs/design/themes-pro/themes.json`; [`ops/plans/T-8096-animated-premades.md`](../company/t-8096-animated-premades.html) on `builder-gaps/integrate2`;
`pywidget/ios/Shared/Premades.swift` (`TreeTheme`) and `TreePaint.swift`; `pywidget/widgets/premade/_premade.py`;
`documents/app/theme.md`, `widget-parameter.md`, `project-manifest.md`, `gallery-get.md`;
[`pywidget/docs/decisions/ADR-006-marketplace-staging.md`](adr-006-marketplace-staging.html); [`ops/plans/pywidget/plan.md`](pywidget-plan.html) (#274, #275, #293);
[`pywidget/docs/research/L6-app-review.md`](l6-app-review.html) (1.2, 1.2.1); `creative/approved.md`. No outside page was fetched.
{% endraw %}

</div>
