---
layout: "default"
title: "Small formulas in Builder designs (T-11774)"
section: "documents"
description: "A word before &quot;(&quot; is a function, any other a name; only saved is reserved. Left out: powers, sorting, filtering, joining words."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/builder-formulas.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-formulas.md</code></span></div><h1>Small formulas in Builder designs (T-11774)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-22. **Status: reviewed by Idris, 2026-12-22; ready to build. Nothing here is built.** "Tried" means a prototype on the Mac.

## 1. What the Investors asked

- "essentially everything that's possible with Python" in layers, and "waiting for evidence" (an Investor, #503 c7770468508): no longer; five of the study's 37 tap designs need a worked-out value (two, signals and streak-duel, stay functions all the same).
- "the gap-forward approach" (an Investor, #503 c7755192748): closes gap F9.
- "any conceivable project" (an Investor, #547 c7937778690): loops, text work and the web are the code layer's.

## 2. How it is today

Data that changes on time is a list of dated steps, an entry each for the next 24 hours (`bound.py:67`). A saved-value tap runs no Python (`WidgetButtonIntent.swift:188`).

## 3. Decisions

1. **A formula makes a named value, never inside a setting.** Whatever reads data by name (`compiler.py:1359`) reads it: a Value, Show when, a display's rule, a follow (`{"bind": "days_left"}`), which keeps its one straight line. *Turned down:* one in each setting, which two layers can't share.
2. **Typed as in a spreadsheet, read only by Python.** A phone's capitals, “ ”, × ÷ − and ≤ ≥ ≠ read as the plain signs. Swift checks the list's shape. *Turned down:* a JSON tree nobody can type.
3. **Compiled to calls of our own functions, never `eval` or a Python operator:** `total * 2` is `f.times(f.data('total'), 2)`. Python's `"x" * 1000000000` fills the memory.
4. **Worked out before the view draws:** now, at each step of dated data, each hour if it reads the hour, and seven midnights (as the premade Countdown plans) if it reads the day or a value that starts again each day (T-11772's section 5, read for that moment). Answers join the data as dated steps. Only 24 hours of them are drawn today (`_time.py:247`): past one midnight a day count stands still until PyWidget runs. A line of its own <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> that.
5. **A tap saves in Swift, then Python draws.** When a formula reads what a Button changes, the rule saves at once, then the widget runs, never joining a run already going (as `settingsSaved`, `WidgetWriter.swift:461`), which may have read the old value. Where Python is off in the widget (every App Store build, `widget-python.md:154`), PyWidget does both in the background: by iOS 27's app intent (`WidgetButtonIntent.swift:45`), before 27 by one like Refresh's (`RefreshTapRule.swift:8`, measured on the iOS 26 Simulator).
   - *The wait* is a function tap's: on the company iPhone 402 ms warm, 670 cold from arrival to timeline, 1.35 and 1.78 s from a test's touch to a changed screen (`widget-python.md:1105`), plus any data function's. The new count comes with the answer. Other Buttons stay instant.
   - *No answer yet:* the tap stays saved, and the old answer stands beside the new count until a run works. The run is logged `widget_action`: a failed one shows its own mark, offline shows none. Where no Python runs, and for a Control's switch or a Button that also opens something, the answer waits for the next run.
   - *Turned down:* a function's tap, which saves nothing when the drawing fails (`WidgetButtonRun.swift:39`); formulas in Swift at each draw, **which T-11772's note asked for (section 6) and this overrules:** instant, but two copies of every function, no follow, colour or display's rule (Python writes those), and L5's S2 ("No expressions") would fall.
6. **Nothing raises; every fault is no value.** Words in a sum, a missing value, a division by zero, over 15 digits: a Value shows "--", a follow keeps its fixed setting, Show when reads missing data, the sheet gives the first reason. In a test a missing value alone is no. `=` with a missing side is no, `!=` yes; a sum, `<` or `>` that can't be worked out leaves the whole formula without a value, never the other choice. A formula reads another's answer itself, not the data made from it, so splitting one changes nothing. Numbers typed as words count. Answers keep 15 digits and no ".0": `0.1 + 0.2` is 0.3, `10 / 2` is 5.
7. **Days are calendar days where the phone is** (`PYWIDGET_ZONE`), never seconds over 86,400. `"2026-12-26"` and Setup's all-day dates are the day as written. Any other date, a Python datetime too, is the phone's day at that moment: 7 PM on the 25th in New York is `2026-12-26T00:00:00Z`.
8. **The border with T-11777:** a formula decides what is drawn. It never saves, and no tap reads its answer, which may be old. A tap's "if", and today's date in a tap, are that note's.
9. **Names.** A formula wins over data of its name, since a design can't know what a data function returns; a List item's own field still wins. Formulas may read each other, never in a circle. Renaming or deleting a name looks in them (`design.py:1189`); a name the app picks (T-11691) avoids theirs.
10. **Limits, each technical** (#325 c7607213169) and provisional: 100 deep, counting brackets, functions and signs together (the Mac's Python failed at 165 brackets and 201 signs); 4,000 words and signs in all (3.6 MiB to parse); later moments stop after 0.2 of the run's 2.0 seconds, and the run's stop reaches the first (`bound._as_user`). Formulas are put in order by a loop: recursion failed at 1,300. Lists have none (2,520 items: 4 ms).

**The language**

- Values: `5`, `0.5`, `"Done"`, a data or Setup name, `saved.count`, `scores.points` (that field of every item)
- Signs: `+ - * /`, `= != < <= > >=`, brackets
- Choosing: `if(test, a, b)`, `and`, `or`, `not`, `if_missing(a, b)`, `choose(n, a, b…)`
- Numbers: `round`, `floor`, `ceil`, `abs`, `min`, `max`, `remainder`
- Lists: `count` (0 counts; missing, false and "" don't), `sum` and `average` (numbers only; none among words is no value), `first`, `place(mine, scores.points)`, `days_in_a_row`
- Days: `today()`, `hour()`, `weekday`, `days_until`, `days_since`, `days_between`, `add_days`

A word before "(" is a function, any other a name; only `saved` is reserved. Left out: powers, sorting, filtering, joining words.

**The test widgets.** water-tally stays: "if" is in. streak-duel and signals go: their tap writes to a field that differs by person. rank-ring goes: shared data doesn't say which field is yours. **T-9946's four, without their `read()`: water-tally, bill-split, days-since, trip-countdown-circular** (Countdown-style); the first three keep their tap function until T-9934. *Tried:* 2,000 moments each matched `read()` (the trip's ring now counts whole days, up to 0.03 apart). With small changes to three, the app's runtime drew all four, the prototype in the data function's place.

## 4. What a person sees

Draft words, for Maren.

1. Every data or Follows menu gets **New formula…**.
2. The empty sheet offers **Days until a day** (with a date picker), **Part of a total**, **This or that**, **How many**; each writes a formula.
3. Type, or tap keys: values with samples, × and ÷, functions.
4. Below: "Now: 4"; "Now: --" and why ("goal is 0"); or what to fix: "Something is missing at the end." A broken one isn't saved.
5. **Done** puts it on the layer and in every data menu, to edit or delete.

VoiceOver reads the answer when typing pauses. At the largest text the field wraps and the keys scroll. Nothing moves (Reduce Motion).

## 5. The design file

    "formulas": [{"name": "days_left", "title": "Days left", "formula": "days_until(first(plan.when))"}]

Optional, at the top. `name` is made once, from the first title. A wrong shape or broken formula is `bad_formulas` (new), naming it. An older app says `bad_key`, "This design has a field the Builder doesn't know.", and leaves the file alone. The Gallery refuses it.

## 6. Rules to change

- **ADR-008 lines 65 and 100, and its next free section:** "A setting is never code or a formula. One list, `formulas`, holds formulas in the closed language of builder-formulas.md, read only by our own reader."
- **[`atomic-layers.md`](atomic-layers.html) lines 95 and 103:** "F9 is `formulas`. A follow holds no operator; it may name a formula."
- **B2 (`AIEditBuilder.swift:437`, `ai-edit.md:750`):** "No code in a design. A number, choice, count or day worked out from what the widget has is a formula; the web, text work, sorting and loops are a data function."
- **T-11772's note:** section 6's last bullet becomes "A formula on a saved value is worked out in Python: the tap saves, then the widget runs." In section 8's last, only the "if" goes against S2.

ADR-006 line 353 (shared designs) and L5's S2 (`L5-interactivity.md:757`) stand.

## 7. Steps to build

P is `pywidget/python/`, I `pywidget/ios/`, T `pywidget/tests/`.

1. **Language, compiler, run** (T-9946, Pernille).
   - P`pywidget_builder/`: `formula.py` (new), `design.py`, `catalog.py`, `compiler.py`, `community.py`, `checks.py`, `goldens.json` (generated)
   - P`pywidget_ui/`: `_formula.py` (new), `__init__.py`, `__init__.pyi`, `API.md`; I`App/Runtime/_pywidget_runtime/bound.py`
   - T, new: `builder/test_formula.py`, `widgets/test_formula_widgets.py`, `builder/survey_gaps/formula-{bill-split,days-since,trip-countdown,water-tally}.design.json`
   - T: `bridge/test_bound.py`, `builder/test_rules_buttons.py`, `bridge/fixtures/builder_blocks/cases.expect.json`
   - `pywidget/docs/design/viewtree.schema.json`, `pywidget/docs/guide/builder-limits.md`, `documents/app/builder-blocks.md`, section 6's first two
2. **Swift keeps the list** (Idris); lands with 1: I`Core/Sources/PyWidgetCore/BuilderDesignReader.swift`, I`App/Builder/BuilderDocument.swift`, I`Tests/Core/BuilderDesignReaderTests.swift`
3. **The tap's run** (Idris), on the mark step 1 writes, `{"ops": […], "draws": true}`: I`Shared/`: `WidgetStateRules.swift`, `WidgetButtonIntent.swift`, `TreeActionButton.swift`, `ExtensionLane.swift`; I`Widget/PyWidget.swift`; I`App/Bridge/`: `WidgetWriter.swift`, `WidgetHandlerRun.swift`; I`Tests/`: `WidgetStateRulesTests.swift`, `TreeButtonTests.swift`, `ExtensionLaneTests.swift`, `WidgetHandlerRunTests.swift`
4. **The sheet** (Idris), after T-10084 to T-10086: I`App/Builder/`: `BuilderFormulaSheet.swift` (new), `BuilderPalette.swift`, `BuilderBindings.swift`, `BuilderCanvasModel.swift`; I`App/Runtime/_pywidget_runtime/builder_run.py`; I`UITests/BuilderFormulaUITests.swift` (new)
5. **Edit with AI** (Pernille): I`App/AIEdit/AIEditBuilder.swift`, `documents/app/ai-edit.md`, [`documents/app/edit-with-ai-reads.md`](edit-with-ai-reads.html) (generated)
6. **One for each row**, `"each": "events"`: 1's `formula.py`, `design.py`, `_formula.py`; 2's
7. **Number and Date fields in Setup; a week of dated steps:** a line each

1 and 2 run side by side, then 3, then 4 and 5. T-9934, T-11473, T-11691, T-11839 and T-10029 share files with 1 and 2: one line at a time.

## 8. Test plan

On the Mac (land:host):

- **The likeliest mistake: a day counted by UTC, the run's clock or seconds.** 11:50 PM in New York draws 4, the midnight entry 3; both clock-change days; an all-day date in Auckland and Honolulu; decision 7's game, as words, seconds and a datetime.
- The four widgets without `read()`; a Countdown with Setup's date; a formula with no data or Setup, which `bound.settings_only` skips today.
- Each fault of decision 6, whole and split in two; a display's rule on a formula; a rename and a delete.
- Every refusal's words; a phone's quotes and signs; 30,000 random formulas raise nothing; the view holds only constants and `f`'s calls; each limit at its edge; old goldens unchanged; the Gallery's refusal.

In Xcode (land:xc):

- **The next likeliest: Swift drops the list at an edit.** Change a layer: `formulas` is unchanged.
- Two quick taps draw the second's answer; a tap stays saved, and the run's own mark shows, when a data function fails; with Python off in the widget, PyWidget runs it.
- Days left made by tapping alone, at the largest text, with VoiceOver's words; then seen on the iPhone 17e.

## 9. Open questions

- **T-10029:** a large design keeps one timeline entry today, so its days wouldn't change at midnight.
- **Shared designs carry no formulas:** ADR-006 calls one a language (13.3 item 2). Its question to Apple (section 5) is whether a Builder document, "data compiled by our fixed block set", is downloaded code. Add: "Is it, if it may hold short formulas from a closed list of 26 functions, with no loops, read by the app's own reader?" Only the Investors ask.
- **Not measured:** a formula's time on an iPhone; where such a tap runs before iOS 26 (T-9283). If that is in the widget, a tap there looks half done until PyWidget next runs; the other way is a Button that opens PyWidget, as function Buttons do.
{% endraw %}

</div>
