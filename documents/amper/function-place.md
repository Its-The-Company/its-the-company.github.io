---
layout: "default"
title: "Where a button&#x27;s function runs: shown, and chosen (T-7989)"
section: "documents"
description: "Today the place is decided by T-7878&#x27;s four checks (documents/app/widget-python.md, &quot;What fits means&quot;; WidgetPython.whyNot) and nothing on screen says which one won. This page adds one line per function that says where\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/function-place.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 49 · Wed Dec 9</span><span><code>pywidget/docs/design/function-place.md</code></span></div><h1>Where a button's function runs: shown, and chosen (T-7989)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-09. For Idris to build. Asked by Evan (#325 c7575022481, 11:27 PM ET 12-09): "can users choose
whether a function is run within the app or widget? Is it clear in the Builder UI when a function is widget-safe".

Today the place is decided by T-7878's four checks (documents/app/widget-python.md, "What fits means";
`WidgetPython.whyNot`) and nothing on screen says which one won. This page adds one line per function that says where
its taps run and, when that is PyWidget, why, in plain words; and one choice per function, "Always run in PyWidget".
Everything is drawn with today's Builder parts, type styles and colour tokens. Nothing new for the identity
(creative/approved.md items 1 and 8): no new glyph, no new colour, no new tone.

## 1. Decisions

1. **One choice, one way only.** A person can send a function to PyWidget. Nobody can force a function into the
   widget. A widget that goes over its memory is stopped by iOS and that tap is lost; the checks exist so that never
   happens to someone's tap. So there is no "Always run in the widget" control, anywhere.
2. **The words say what happens on this phone.** On iOS 27 a function that leaves the widget runs in PyWidget in the
   background, and PyWidget does not open (widget-python.md: "It never falls back to opening pywidget on screen").
   So the line there says "Runs in PyWidget", not "Opens PyWidget". On iOS 18 to 26 the same tap opens PyWidget, and
   the line says "Opens PyWidget". The brief's samples used "Opens PyWidget" for both; that would be false on iOS 27.
3. **One rule, two readers.** The Builder must not keep its own copy of the checks. It calls the same function the
   widget calls when it draws (as `SendLane.runs` is shared by the send and the Builder), with the same files. If the
   two could disagree, the line would lie.
4. **Builds without the in-widget path show no choice.** In an App Store build (the switch is off there, and
   `WidgetLane.extensionFlag` is false) every function runs in PyWidget. A toggle with nothing to choose between would
   be a control without a reason. There, the row keeps today's line (`BuilderFunctionWords.runs(withoutOpening:)`)
   and no toggle. A stored choice is still kept and still obeyed once T-7990 turns the path on.
5. **Not an error.** Running in PyWidget is a normal place, not a fault. No warning colour, no triangle. Those stay
   for a function the project no longer defines (T-7471's `missing`).

## 2. Where the place shows

**a. The open Button row, When pressed > Your functions** (BuilderPalette `functionRow`). Each function's footnote
line, which today says `runs(withoutOpening:)`, becomes that function's place line (section 3). Under the list, the
chosen function gets a small group, "Where it runs":

```
  When pressed
  ( ) Refresh                               runs in the widget
  ( ) Open PyWidget                         opens PyWidget
  Your functions
  in words.py
  f  next_word()                                         [check]
     Runs in the widget
  f  mark_learned()
     Runs in PyWidget: its taps take up to 1.4 s, and the limit is 1 s
  Each function runs in the widget when it fits the widget's limits,
  and in PyWidget when it doesn't.

  Where it runs
  Always run in PyWidget                                 [ toggle ]
  For every button that runs next_word().
```

- Order and spacing as `functionsGroup` today: `heading()` for "Where it runs", `ThemeSpacing.step8` between parts,
  footnote in `textSecondary`. The toggle is a plain SwiftUI `Toggle`, label in body, tinted as the Builder's other
  toggles (BuilderPage's "Show the Builder's files").
- The footnote under the list replaces `BuilderFunctionWords.appRuns` in builds with the in-widget path. `appRuns`
  ("A widget with one of these buttons is run by PyWidget...") stays only where it is still true: builds without the
  path. After T-7985 it is false in the internal build, so it must not show there.
- The group shows only for the chosen function, so the toggle sits next to the button it changes. The line under the
  toggle says it is the function's choice, not this button's.
- A function whose file fails the module check gets no toggle. In its place, one footnote line:
  "It can't run in the widget while words.py imports requests." (section 4, `fp.cant`). No greyed toggle.
- A locked (Pro) function row keeps its Pro tag and also shows its place line; it can't be chosen, so it never has
  the group.

**b. The Layers row** (BuilderRowHead's detail line, `BuilderRowFacts.detailParts`). Today: "Runs next_word()". It
becomes "Runs next_word() · In the widget", or "· In PyWidget", or "· Not measured yet" (short forms, section 4).
The reason is in the open row only: the closed row has two lines at most. The layer's VoiceOver value reads the same
facts, as it does now (`spokenValue`).

**c. Code-written widgets.** The code editor has no list of functions, so nothing is added to the editor. A
code-written widget's buttons are listed already in its settings screen (when-tapped/README.md s1, "Buttons": one
row per button name). Each Buttons row whose action runs a function gets the same place line as its last sub-line,
and its picker screen gets the same "Where it runs" group. That is a second slice; the Builder comes first. The
editor's console keeps its one line on save for a refused import (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>.py `CODE_IMPORT`), unchanged.

## 3. The states

In this order; the first that holds is shown. "Widget" means the placed widgets of this project's output. With no
widget placed yet, only states 1, 2, 3 and 9 can show.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 3. The states, scrolls sideways" data-n="1" style="--tw:851px" markdown="1">

| # | When (the facts) | Row line, iOS 27 | Short form (Layers) |
|---|---|---|---|
| 1 | Build has no in-widget path | today's `runs(withoutOpening:)` | none (today's detail) |
| 2 | The function's own file has a refused import (save-time `scan_source`, the first `Refusal.name`) | Runs in PyWidget: it imports {module}, which a widget can't load | In PyWidget |
| 3 | The widget's view or one of its data functions has one (`SendLane.runs` misfit) | Runs in PyWidget: this widget imports {module}, which a widget can't load | In PyWidget |
| 4 | Chosen "Always run in PyWidget" | Runs in PyWidget: you chose this | In PyWidget |
| 5 | The widget was moved out of the lane (`lane-moved` / LaneChoice reason) | memory: Runs in PyWidget: this widget needs more room to run than a widget has. time: Runs in PyWidget: this widget takes too long to draw. killed or refused: Runs in PyWidget: iOS stopped this widget | In PyWidget |
| 6 | `WhyNot.moved(word)` | timeout, stuck, time: Runs in PyWidget: a tap ran out of time. oom_guard, killed: Runs in PyWidget: a tap ran short of memory. size: Runs in PyWidget: in a tap, a website's answer was larger than a widget can take. count (T-12021): Runs in PyWidget: a tap asked for web data more than once, which a widget can't do | In PyWidget |
| 7 | `WhyNot.tooSlow` with a measured tap | Runs in PyWidget: its taps take up to {s} s, and the limit is 1 s | In PyWidget |
| 8 | `WhyNot.tooSlow` before any measured tap, or `.notMeasured` with no lane run yet | Not measured yet: runs in PyWidget first | Not measured yet |
| 9 | Fits (`whyNot` nil) | Runs in the widget | In the widget |

</div>


- On iOS 18 to 26, in a build with the path, "Runs in PyWidget" reads "Opens PyWidget" in rows 2 to 7, and row 8
  reads "Not measured yet: opens PyWidget first". Rows 1 and 9 are unchanged.
- Row 2 before 4: an import is a fact of the code, and the choice can't change it. Row 4 before 5 to 8: those change
  as taps are measured; the choice doesn't.
- Rows 6 and 5 add a second footnote line in the open row: "Until you change its code." (`fp.untilSave`). It is true:
  the record and the move are cleared by a new code generation, not by Save alone.
- {s} is the slowest of the function's last 5 good taps (`Measured.Function.slowestSeconds`), rounded **up** to one
  decimal, so 1.04 s shows "1.1 s", never "1.0 s" next to a limit it broke. The limit shown is half of
  `ExtensionLane.budgetSeconds` (`timeMargin`), from the constant, not typed.
- Row 8's second line in the open row: "After its first tap, it runs in the widget if that tap was quick."
  (`fp.firstTap`). Before measuring, a function whose declared `timeout` plus the widget's drawing time fits is row 9
  at once, as the widget draws it (widget-python.md check 3).
- Check 4 (memory free at this moment) is not shown. It is decided in the widget at each drawing; the app can't see
  it. When it sends one tap to PyWidget, the widget's own badge and Activity already say so.
- **Several placed widgets.** Show "Runs in the widget" only if every placed copy draws it for the widget. Otherwise
  show the first copy's reason that doesn't, and add " (1 of 3 widgets)" with the count of copies it applies to
  (`fp.copies`). The key in the record is the drawn `v` (function and args); a Builder button has no args, so the
  function's own row reads the copy's entry for that `v`.
- **Until T-7985 lands**, every Builder function's widget fails row 3 on `importlib`, which is our compiler's call,
  not the person's code. Don't ship a line that names `importlib`: this build waits on T-7985, or row 3 leaves out a
  name that only the compiler wrote.

## 4. Words (DRAFT for <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>, inside the approved voice)

`fp.memory` and `fp.tapAnswer` are no longer drafts: words by Maren, 12-23 (T-12025).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 4. Words (DRAFT for C51, inside the approved voice), scrolls sideways" style="--tw:547px" markdown="1">

| Key | Words |
|---|---|
| `fp.widget` | Runs in the widget |
| `fp.module` | Runs in PyWidget: it imports {module}, which a widget can't load |
| `fp.widgetModule` | Runs in PyWidget: this widget imports {module}, which a widget can't load |
| `fp.chosen` | Runs in PyWidget: you chose this |
| `fp.memory` | Runs in PyWidget: this widget needs more room to run than a widget has (T-12025: also after a website's answer too large for the widget; "to run", as "room" alone is space on screen in the Builder) |
| `fp.draw` | Runs in PyWidget: this widget takes too long to draw |
| `fp.stopped` | Runs in PyWidget: iOS stopped this widget |
| `fp.tapTime` | Runs in PyWidget: a tap ran out of time |
| `fp.tapMemory` | Runs in PyWidget: a tap ran short of memory |
| `fp.tapAnswer` | Runs in PyWidget: in a tap, a website's answer was larger than a widget can take (T-12025) |
| `fp.tapCount` | Runs in PyWidget: a tap asked for web data more than once, which a widget can't do (T-12021; Idris's draft, for Maren) |
| `fp.slow` | Runs in PyWidget: its taps take up to {s} s, and the limit is 1 s |
| `fp.new` | Not measured yet: runs in PyWidget first |
| `fp.untilSave` | Until you change its code. |
| `fp.firstTap` | After its first tap, it runs in the widget if that tap was quick. |
| `fp.copies` | ({n} of {total} widgets) |
| `fp.cant` | It can't run in the widget while {file} imports {module}. |
| `fp.where` | Where it runs |
| `fp.always` | Always run in PyWidget |
| `fp.alwaysOpen` | Always open PyWidget (iOS 18 to 26) |
| `fp.forEvery` | For every button that runs {name}(). |
| `fp.list` | Each function runs in the widget when it fits the widget's limits, and in PyWidget when it doesn't. |
| `fp.short.widget` / `.app` / `.new` | In the widget / In PyWidget / Not measured yet |
| `ax.fp.hint` | Its taps run in PyWidget, even when they would fit in the widget. |
| `ax.fp.said.on` / `.off` | {name} runs in PyWidget / {name} runs where it fits |

</div>


iOS 18 to 26 swaps "Runs in PyWidget" for "Opens PyWidget" and "runs in PyWidget first" for "opens PyWidget first"
in each key that has it. Plain words, sentence case, "PyWidget" never "the app", no exclamation marks (item 8).

## 5. VoiceOver

- A function row stays one element (`.combine`): "next_word, Runs in PyWidget: a tap ran out of time, Selected,
  button". The name is read without "()": `call()` is display only, as `chosenSpoken` does now.
- The toggle: label `fp.always`, value on or off (the system's), hint `ax.fp.hint`. On change, say `ax.fp.said.on`
  or `.off` through the model's `say:` as other Builder settings do.
- `fp.cant` and `fp.forEvery` are plain text, read after the toggle or in its place.
- Layers row: the short form is one more fact in `spokenValue`: "Button, Next, Runs next_word(), In the widget".
- Identifiers for the tests: `builder.button.fn.place.<name>` (the place line), `builder.button.fn.always` (the
  toggle), `builder.button.fn.cant` (the line in its place), `builder.layer.fnPlace` (the Layers fact).

## 6. When the line changes

- Read when the Builder opens, when PyWidget comes back to the foreground (`scenePhase` active), and after each
  save. No polling. The facts are files in the App Group the app can already read: the widget's
  `widget-python.json`, its `lane-moved` and lane runs, and the save-time scan.
- After a save that changes the code, the record is of other code and reads empty, so measured rows go back to row
  8 (or 9 for a function whose declared time fits). That is right: the new code has not been measured.
- Turning the toggle changes the line at once (row 4, or back to the measured state), and the widget is reloaded
  (`WidgetCenter.reloadTimelines` for its kind, as the when-tapped setting does), so the next tap obeys it.
- No moving parts: the line swaps without an animation, so Reduce Motion needs nothing.

## 7. Where the choice is stored

- **Per function, in the project:** the output's entry in the project manifest (`pywidget.json`, format 2, written
  by `ProjectActions.write` as the when-tapped actions are), as `"functions": {"next_word": {"runs": "pywidget"}}`.
  No key means automatic. Keyed by function name, so every button and the whole-widget tap that run it obey it, and
  a rename drops it (the name is gone, as `missing` already says).
- **Cached for the widget:** written into each placed widget's `widgets/<id>/actions.json`, beside `buttons`, and the
  widget reloaded, as when-tapped does. The extension reads it at drawing; `WidgetPython.whyNot` gets a first case,
  `.chosen`, that sends the function to the app's intent. On iOS 18 to 26 the same flag draws the button as the link
  that opens PyWidget.
- Idris to confirm a Builder project's output has a format 2 manifest to hold it. If not, the Builder's design file
  for that output is the place, and the compile carries it into the cache; the words do not change.

## 8. What the build is done by

The board line's test: the function row shows its place and reason (rows 2, 4, 7, 8 and 9 at least, from seeded
files), the choice is kept across closing the Builder, and a tap of a chosen function runs in PyWidget (its run row
says `app`). Seen on the iPhone 17e Simulator in light and dark, at the largest accessibility text size, where the
row line wraps to two or three lines and must not be cut.
{% endraw %}

</div>
