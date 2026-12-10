---
layout: "default"
title: "Every theme has a light and a dark mode (T-7954)"
section: "documents"
description: "What this answers. Evan&#x27;s ruling on #325 (c7568200882, 5:38 PM ET 12-09), recorded in log/rulings.md: &quot;If these two themes are just recolored versions of each other with no other major differences, they should be\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/theme-modes.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 49 · Wed Dec 9</span><span><code>pywidget/docs/design/theme-modes.md</code></span></div><h1>Every theme has a light and a dark mode (T-7954)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-09, from 5:53 PM ET (by `date`). Part of T-4477, the Builder. Idris builds it in the same copy.

**What this answers.** Evan's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> on #325 (c7568200882, 5:38 PM ET 12-09), recorded in log/rulings.md: "If these two
themes are just recolored versions of each other with no other major differences, they should be combined into one
theme that has both a light and dark mode! Users can select the combined theme, mix-and-match themes based on mode, edit
a theme's mode independently from the other (or apply an edit to both modes). Figure out the most intuitive way to allow
this, as well as themes that don't have differences between the two, without overcomplicating settings." He was
answering "a new widget still starts on plain Paper. Should it start on the pair?", so a new widget starts on the
combined theme.

**The look.** Nothing new. The combined theme is the approved pair, Paper in light and Studio's greys in dark
(`creative/approved.md` items 2, 9 and 10), with the values T-7928 already ships as `paper_studio`. The popover keeps
frame 04's place, type and red ring ([`builder-layout-2.md`](builder-layout-2.html)); its tiles become rows. Words follow the approved voice
(item 8). No wireframe here is an image: the boxes below are typed by hand.

## 1. The model in one paragraph

A theme has a **light mode** and a **dark mode**. A mode is a recolouring: Background, Text colour, Icon colour and
Wells, plus the face the theme's typeface draws in that mode. **Typeface and Corners belong to the whole theme**, as
they do today. A theme whose two modes are equal in all of these is **the same in both**; that is worked out from its
values, never stored. A widget either uses one theme in both modes (today's file) or picks the look for each mode
separately (a **mix**), and its own changes to the values sit on top of either, per mode or in both.

Why Typeface and Corners are not per mode: the runtime draws one typeface and one corner radius per piece. The only
typeface that changes with the mode is the theme face `display` (New York in light, SF Pro Rounded in dark). A free
choice of typeface per mode needs a new `pywidget_ui` value and renderer support (Pernille's side). That is not in this
line, and I am saying so plainly instead of drawing a control that can't be built. Section 8 lists it as a follow-up.

## 2. The data

**themes.json keeps its shape.** Each paint already holds `{"color": light, "dark": dark}` (no `dark` = one colour in
both). A theme's **look** for a mode is computed, not stored: `look(theme, "light")` takes each paint's `color`, and
`look(theme, "dark")` takes its `dark`, else its `color`. The face is the theme's `font_design`, with `display` resolved
to `serif` in light and `rounded` in dark. Two changes to the file:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. The data, scrolls sideways" style="--tw:917px" markdown="1">

| id | label (picker) | change | why |
|---|---|---|---|
| `paper_studio` | **Paper** (was "Paper and Studio") | label only; values unchanged | the combined theme, the default |
| `paper` | **Earlier Paper** | `"retired": true`; values unchanged | its warm dark (#1d1c18) is the old color.A dark |
| `studio` | **Studio** | `"retired": true`; values unchanged | dark in both modes; now part of Paper |

</div>


`retired` hides a theme from the picker unless the widget already uses it (section 4). `THEME_CHOICES` keeps all three
names valid, in today's order, so every saved design still reads. Swift's `BuilderCatalog.Theme` gains `retired: Bool?`.

**The design file's `theme` member** gains two optional keys (catalog minor 8 to 9; an older app refuses a mix as
`bad_theme`, which is right, as its reader allows only `name` and `look`):

```
"theme": {"name": "paper_studio"}                                    one theme, its own two modes (today)
"theme": {"name": "paper_studio", "light": "paper_studio.dark"}      a mix: dark in both modes
"theme": {"name": "studio", "dark": "paper_studio.dark"}             a mix: Studio in light, Paper's dark in dark
```

- `light` and `dark` each hold `"<theme>.<light|dark>"`: which look that mode draws. With none, mode M draws
  `name.M`. `none` can't appear in either (No theme has no look to borrow; it is the whole widget's choice).
- `name` is the theme of the light mode's look. It gives Typeface and Corners, and it is the "based on" in Custom.
  The app writes `light` only when it differs from `name.light`, and `dark` only when it differs from `name.dark`.
  Both readers accept a key equal to its default (Edit with AI may write one); the next app edit drops it.
- `look` is unchanged: the widget's own changes. A paint change is `{"color", "dark"}` as today, so an edit to one
  mode is already a change to that half of the paint.

**Composing the values** (one function in `compiler.py`, `theme_values`, and its twin in `BuilderThemes`, checked
against one shared table of cases): for each paint value, light = the light look's colour, dark = the dark look's colour,
written `{"color": l}` when equal, else `{"color": l, "dark": d}`. If one look has no value (only Earlier Paper's
Wells), the value is left out in both modes, so the system draws it. Face: equal faces give that face; `serif` in light
with `rounded` in dark gives `display`; any other pair gives the light face in both (the Typeface row then says so,
section 5). Corners: `name`'s. Then `look` goes over the result as today.

## 3. Migration: nothing a person made changes

- **Every saved design draws exactly as before.** No value in themes.json changes, and no file is rewritten. A design
  on `paper`, `studio` or `paper_studio`, with or without a `look`, compiles to the same bytes. Host check: compile
  every golden and every fixture design before and after; every result must be identical.
- **Custom widgets** keep their base and their changes. Their heading reads *Custom (based on Paper)* on
  `paper_studio`, *Custom (based on Earlier Paper)* on `paper`, and *Custom (based on Studio)* as before.
- **The premades** already draw Paper in light and Studio in dark (`_premade.THEME`); nothing changes for them.
- **A new widget starts on Paper**: `base.py` `THEME = "paper_studio"`. Only the base design's fixtures change.
- **UI tests** that pick `builder.theme.studio` to reach Replace pick `builder.theme.none` instead: Studio is no
  longer listed on a new widget.

## 4. The picker (frame 04, rows instead of tiles)

```
┌ Theme ─────────────────────────────── 330 pt ┐
│ Theme                                        │
│ ┌──┬──┐                                      │
│ │Aa│Aa│ Paper                            ✓   │  builder.theme.paper_studio
│ └──┴──┘ Light and dark                       │
│ ┌──┬──┐                                      │
│ │Aa│Aa│ No theme                             │  builder.theme.none
│ └──┴──┘ The system's look                    │
│ Pick light and dark separately       (  ○)   │  builder.theme.separate
│ THEME VALUES FOR THIS WIDGET                 │
│ …                                            │
└──────────────────────────────────────────────┘
```

- **One row per theme**: the swatch tile from T-7928 (44 by 44 pt, half light on the leading side, half dark on the
  trailing side), the name in body, and under it in footnote secondary: *Light and dark*, *Same in light and dark*, or
  *The system's look* for No theme. A retired theme in use reads *Kept for this widget*. The chosen row has frame 04's
  red ring on its tile and a `checkmark` at the trailing edge. Custom stays a row of its own while the widget has
  changes (*Custom*, its tile drawn from the widget's values).
- **Listed**: every theme not retired, in catalog order, then any retired theme this widget uses (in `name`, `light`
  or `dark`), then No theme, then Custom. A retired row goes when the widget stops using it; Undo brings it back.
- **A tap** works as today: it applies the theme in both its own modes, removes `light` and `dark`, and on a Custom
  widget first asks *Replace your custom colours?* (frame 05, unchanged).
- **The switch, *Pick light and dark separately***, shows unless the widget is on No theme. While it is off there is
  one list. Turned on, the single list is replaced by two groups in the same popover, one level deep:

```
│ Pick light and dark separately       (●  )   │
│ LIGHT MODE                                   │
│ [ Aa ] Paper, light                      ✓   │  builder.theme.light.paper_studio.light
│ [ Aa ] Paper, dark                           │  builder.theme.light.paper_studio.dark
│ DARK MODE                                    │
│ [ Aa ] Paper, light                          │  builder.theme.dark.paper_studio.light
│ [ Aa ] Paper, dark                       ✓   │  builder.theme.dark.paper_studio.dark
```

- Each group lists every look of the listed themes: a two-mode theme gives *Paper, light* and *Paper, dark*; a
  same-in-both theme gives one row with its name alone (*Studio*). The tile is the single look, full width. Today this
  is two rows per group (Paper's two looks), which already makes an always-light or an always-dark widget. Every new
  premade theme adds its looks here with no new control.
- A pick in **Light mode** sets `name` to that look's theme, and `light` when the look is that theme's dark. The dark
  mode keeps the look it had: `dark` is written if the new `name.dark` would differ from it. A pick in **Dark mode**
  sets `dark`, or removes it when it equals `name.dark`. Each pick is one edit, kept for
  Undo, compiled and drawn. On a Custom widget, the pick asks first, as in frame 05.
- **The switch is on** whenever the file holds `light` or `dark`. Turning it on alone changes nothing; with no pick
  it shows off next time. Turning it off removes both keys (one edit). The widget then uses `name`, the light mode's
  theme, in both its modes, and the single list comes back with that theme ticked.

## 5. The values: one mode, the other, or both

```
│ THEME VALUES FOR THIS WIDGET                 │
│ [ Light | Dark | Both ]                      │  builder.theme.mode
│ Background                      ■ Paper's  › │
│ Text colour                     ■ Paper's  › │
│ Icon colour                 ● ■ Its own    › │
│ Wells                           ■ Paper's  › │
│ Typeface        Serif in light, Rounded in dark │
│ Corners                             10 pt  › │
```

- **The control** (a segmented control, *Light*, *Dark*, *Both*) shows only when the widget's composed values differ
  between modes, and always on No theme, whose system look has two modes. Once shown in an open popover it stays
  until the popover closes, even if an edit makes the modes equal.
- **It starts on the mode the stage shows** (T-7472's toggle, or the system's when nothing is chosen). Picking
  **Light** or **Dark** also turns the stage's widget to that mode, so the edit is seen at once. Tapping the stage's
  sun or moon moves the control with it, unless it is on Both. Both leaves the stage alone.
- **Rows** show the chosen mode's well and status. On **Both** the well is split, light leading and dark trailing,
  and *Its own* shows if either half is changed.
- **A value's page** (frame 30) shows one picker for the chosen mode, titled *In light mode*, *In dark mode* or *In
  both modes*. This replaces the page's two Light and Dark wells and the note *A colour picked in light keeps the dark
  one.* A pick on Light changes only `color`, and a pick on Dark only `dark`; the other half keeps the colour it shows
  (`BuilderThemes.paint(hex:dark:over:shown:)`, unchanged). A pick on **Both** writes one colour, `{"color": x}`. If the
  two modes differ, the page says *Different in each mode. A colour picked here is used in both.* above the picker.
- **Use Paper's** takes back only the chosen mode's half (both halves on Both). It names the theme the mode's look
  came from: *Use Studio's* in a mix whose light mode is Studio, and *Use the theme's* on Both when the two looks come
  from different themes.
- **Typeface and Corners** apply to both modes in any position of the control. Their pages say *Used in light and dark
  mode.* The Typeface page still offers *Serif in light, Rounded in dark* first when the theme face is `display`. In a
  mix whose two faces can't be drawn together, the row reads *Rounded in both modes* and the page adds *A different
  typeface in each mode isn't available yet.*
- **A theme that is the same in both** shows no control and one well per row. Under the list there is one button,
  **Make dark mode different** (`builder.theme.splitModes`). It shows the control set to Dark and turns the stage
  dark, and nothing is written until a value changes. Making every value the same again (all on Both) brings back the
  one-set view the next time the popover opens.

## 6. Edit with AI

In `AIEditBuilder.swift`'s rules, replace the theme line's names with:

> "name": one of paper_studio, none, and, only on a design that already has them, paper and studio (never pick these
> two). paper_studio is Paper: white in light mode and dark grey in dark mode, the theme every new widget starts on.
> To draw a mode with another look, add "light" or "dark", each "<name>.light" or "<name>.dark" naming a theme that is
> not none: "dark": "paper_studio.light" keeps the widget white in dark mode, "light": "paper_studio.dark" keeps it
> dark in light mode. Add them only when asked for a widget that does not follow light and dark mode. A paint in "look"
> with "color" and "dark" changes each mode; with "color" alone it is that colour in both.

`AIEditBuilderTests` checks that the rules name each key and that a reply with a mix reads and compiles.

## 7. Words, identifiers and VoiceOver


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 7. Words, identifiers and VoiceOver, scrolls sideways" style="--tw:1038px" markdown="1">

| Control | Words on screen | VoiceOver | Identifier |
|---|---|---|---|
| Theme row | *Paper* / *Light and dark* | "Paper, light and dark", selected trait when chosen | `builder.theme.<name>` |
| Same-in-both row | *Studio* / *Same in light and dark* | "Studio, same in light and dark" | `builder.theme.studio` |
| Retired row | its label / *Kept for this widget* | "Earlier Paper, kept for this widget" | `builder.theme.<name>` |
| No theme row | *No theme* / *The system's look* | "No theme, the system's look" | `builder.theme.none` |
| Switch | *Pick light and dark separately* | label as shown, value on or off | `builder.theme.separate` |
| Group heads | *Light mode*, *Dark mode* (caption, capitals as frame 04's head) | header trait | none |
| Look row | *Paper, light* | "Paper, light mode", in the group's header | `builder.theme.<mode>.<name>.<look>` |
| Mode control | *Light*, *Dark*, *Both* | "Change for", value "Light" | `builder.theme.mode` |
| Split button | *Make dark mode different* | label as shown | `builder.theme.splitModes` |
| Value page title | *In light mode* / *In dark mode* / *In both modes* | the picker reads "Background in dark mode" | as today |
| Theme button | (palette symbol) | value: "Paper", "Custom (based on Paper)", or "Paper, light and dark picked separately" | `builder.themeButton` |

</div>


Spoken after an edit (announcements, as today): "Theme: Paper"; "Light mode: Paper, dark"; "Background changed in dark
mode"; "Background changed in both modes"; "Background: Paper's, in light mode". The words go in
`Localizable.xcstrings` with comments, as `BuilderThemeWords` does now.

## 8. What Idris builds, and how it is checked

1. `themes.json`: the label and the two `retired` flags. `catalog.py` and the catalog export carry `retired`; minor 9.
2. Both readers (`design.py _check_theme`, Swift `BuilderDesignReader`) accept `light` and `dark` as section 2 says.
   Anything else is `bad_theme`.
3. `theme_values` and `BuilderThemes.value` compose per section 2, from one shared case table
   (`tests/builder/theme_modes_cases.json`, new), read by the host tests and by `BuilderThemeTests`.
4. `BuilderThemes`: `looks(listed:)`, `differs(_:)`, `pickLook(_:mode:)`, `separate(_:on:)`, and a mode argument
   on `change` and on Use Paper's. `State` gains `mix: Bool`.
5. The panel: rows, the switch and its two groups, the mode control tied to `BuilderStage.look`, the value page's
   single picker, and Make dark mode different.
6. `base.py`: a new widget on `paper_studio`.
7. Edit with AI's rules (section 6). `documents/app/builder-canvas.md` gets a section, "Every theme has a light and a
   dark mode (T-7954)", that replaces T-7928's line "A new widget still starts on Paper…".

**Tests** (the board line's Done when): host, every saved design compiles unchanged; the composition table; a mix and
a Both edit survive save, reopen and compile. `land:xc`, unit: `BuilderThemeTests` (listing with retired themes, the
switch, picks per mode, the control's presence, Both writing one colour, Use Paper's per mode). UI, on the iPhone 17e
Simulator in light and dark: `BuilderThemeUITests` gains (a) a new widget is on Paper, drawn white in light and
#191919 in dark from the pixels; (b) the switch on, Dark mode set to *Paper, light*, then Save and reopen: the widget
is white in dark and the switch is on; (c) Background picked on Both, then Save and reopen: one colour in both modes;
(d) a same-in-both widget shows no control until Make dark mode different. Screenshots go in the docs section.

**Follow-up, not this line:** a free typeface per mode needs `pywidget_ui` to accept a light and dark pair and the
renderer to draw it (Pernille, then Idris). Until then the theme face `display` is the only typeface that changes with
the mode, and the page says so (section 5).

## 9. Decisions taken here (no Investor question)

- The combined theme is called **Paper**, the app's light look's name, with Studio's greys as its dark mode. Both
  names are approved. The row's line *Light and dark* and its two-half swatch say the rest.
- Paper and Studio are not listed on their own any more, as Evan asked. Widgets on them keep drawing unchanged, and
  their rows show while in use, so no one's widget changes and the list stays short.
- The mix picks **looks** (a theme's light or dark), not whole themes. With one theme listed today, that is what
  makes mixing useful now (an always-light or always-dark widget), and it grows with every theme that ships.
- No theme is never half of a mix: a paint can't say "the system's colour in one mode only".
- Typeface and Corners stay whole-theme (section 1). A mode is a recolouring, which is also how Evan described the
  difference between two modes.
{% endraw %}

</div>
