---
layout: "default"
title: "Small formulas in Builder designs (T-11774)"
section: "documents"
description: "A word before &quot;(&quot; is a function, any other a name; only saved is reserved. Left out: powers, sorting, filtering, joining words."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-formulas.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-formulas.md</code></span></div><h1>Small formulas in Builder designs (T-11774)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-22. **Status: reviewed by Idris, 2026-12-22; ready to build.** Steps 1 and 2 of section 7 were written on 2026-12-26 (T-9946); the rest isn't built. "Tried" means a prototype on the Mac.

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

**The language** (exactly: Settled, S3 to S5)

- Values: `5`, `0.5`, `"Done"`, a data or Setup name, `saved.count`, `scores.points` (that field of every item)
- Signs: `+ - * /`, `= != < <= > >=`, brackets
- Choosing: `if(test, a, b)`, `and`, `or`, `not`, `if_missing(a, b)`, `choose(n, a, b…)`
- Numbers: `round`, `floor`, `ceil`, `abs`, `min`, `max`, `remainder`
- Lists: `count` (0 counts; missing, false and "" don't), `sum` and `average` (numbers only; none among words is no value), `first`, `place(mine, scores.points)`, `days_in_a_row`, `oldest`, `newest`
- Days: `today()`, `hour()`, `weekday`, `days_until`, `days_since`, `days_between`, `add_days`

A word before "(" is a function, any other a name; only `saved` is reserved. Left out: powers, sorting, filtering, joining words.

**The test widgets.** water-tally stays: "if" is in. streak-duel and signals go: their tap writes to a field that differs by person. rank-ring goes: shared data doesn't say which field is yours. **T-9946's four, without their `read()`: water-tally, bill-split, days-since, trip-countdown-circular** (Countdown-style); the first three keep their tap function until T-9934. *Tried on 25 December, against that day's widgets:* 2,000 moments each matched `read()` (the trip's ring now counts whole days, up to 0.03 apart). On 26 December three of the four were rewritten, and `test_formula_widgets.py` compares with today's. A formula can't build a list, so water-tally's drops are twelve layers; nor join words, so days-since's "Last:" is a word beside a date. With small changes to three, the app's runtime drew all four, the prototype in the data function's place.

## 4. What a person sees

Draft words, for Maren.

1. Every data or Follows menu gets **New formula…**.
2. The empty sheet offers **Days until a day** (with a date picker), **Part of a total**, **This or that**, **How many**, **Days in a row** (over a list of days); each writes a formula.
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

## Settled

Pernille, 2026-12-25, for T-9946 and T-9996. Where this and a section above differ, this stands. Words are drafts for Maren.

### S1. A saved value with nothing saved

What `saved.count` reads, in order: what is saved; else its **Starts at**; else `[]` when the design adds to it; else it is **unset**. A saved null is unset too. An unset value is what a tap's Add 1 and Show when already take it for:

- **Where a number is needed, it is 0** (sums, `<`, `>`, `round`, `max`): `saved.count / 8` is 0 before the first tap, as Add 1 and "at least" count it.
- **Where a list is needed, it is an empty list:** `count` is 0.
- **In `=`, it fits only a typed 0 or off:** `0`, `"0"` or `"false"` written in the formula itself. A 0 from data, a setting or another saved value doesn't fit, nor does another unset value or `""`. `!=` is always the opposite.
- **Alone in a test it is no.** `if_missing(saved.count, 5)` is 5.
- **Anywhere else it is missing:** a date function has no value, and a formula that is only `saved.count` shows "--", as a Value of it does.

Splitting changes nothing: `a` = `saved.count` hands on "unset", and `a = 0` is yes. A typed value stays typed when it is only handed on, by brackets, a name, `if`, `if_missing`, `choose` or `first`; a sum or a minus sign makes a new value. `0.0` is a typed 0, the words `"0.0"` are not.

**Missing data is not unset.** It is never 0: a sum with it has no value.

### S2. Which words are a number

One pattern, for formulas, checks in a tap, `from` and Add, in Python and Swift: the whole text is `-?([0-9]+(\.[0-9]*)?|\.[0-9]+)`, digits 0 to 9 only, with at most 15 digits once the zeros in front are dropped (zeros at the end count).

- Numbers: `12`, `.5` (0.5), `05` (5), `5.` (5), `007` (7), `-3`. Not numbers: `1e3`, a 17-digit ID, `+5`, `1,000`, ` 5 `, `5%`, `0x10`, `inf`, `٣`, an empty text.
- **In `=` and `!=` only,** words that start `-?0[0-9]` stay words: `"007" = 7` is no, `"007" = "007"` is yes, `"0.5" = ".5"` is yes.
- The pattern and both rules live once, in `pywidget_ui/_number_words.py`; the rows both languages must answer alike are `pywidget/tests/fixtures/number-words.json`. T-9996 imports the first and reads the second.

### S3. Grammar

    formula := either
    either  := both ("or" both)*
    both    := denied ("and" denied)*
    denied  := "not" denied \| compare
    compare := sum (("=" \| "!=" \| "<" \| "<=" \| ">" \| ">=") sum)?
    sum     := product (("+" \| "-") product)*
    product := minus (("*" \| "/") minus)*
    minus   := "-" minus \| value
    value   := NUMBER \| WORDS \| NAME \| NAME "." FIELD \| "saved" "." NAME
             \| FUNCTION "(" (either ("," either)*)? ")" \| "(" either ")"

- NUMBER: S2's pattern without the minus, 15 digits at most. WORDS: between any two of the marks `"`, `“` and `”` (a keyboard mixes them), on one line, with none of the three inside.
- NAME: `[a-z][a-z0-9_]{0,31}`; capitals are read as small letters. FIELD: `[A-Za-z_][A-Za-z0-9_]*` as written, or in quotes (`chores."Due date"`).
- `and`, `or`, `not` and `saved` are never names. A word before "(" is a function, any other a name, so data may be called `count`.
- `×` `÷` `−` `–` `≤` `≥` `≠` read as `*` `/` `-` `-` `<=` `>=` `!=`, never inside quotes. Spaces and line breaks don't matter, but a name has none round its dot: `a .b` is refused, `not .5` is a number.

### S4. How it works out

- **Kinds:** a number, words, a switch (yes or no), a list, an item (an object).
- **Numbers are exact fractions all the way,** also from one formula to the next: `1 / 3 * 3` is 1, `100.1 - 100` is 0.1, `floor(0.3 / 0.1)` is 3. A number from data is read to 15 digits. Only the answer, and both sides of a comparison, are rounded to 15 digits (the nearest double, then 15 digits), with no ".0" on a whole one. At any step, a number of 1,000,000,000,000,000 or more, either way, has no value; one nearer to 0 than 10^-30 is 0; a fraction whose lower number passes 10^60 is rounded to 60 decimals (1/3 stays 1/3). An answer that rounds up to 1,000,000,000,000,000 has no value.
- **A number from data that is too big for that, such as an ID,** stays as it came while it is only handed on: it can be an answer, is yes in a test, counts in `count`, and compares by its digits in `=`. In a sum, a function or `<` it has no value, and so has a list with one in `sum`, `average`, `min`, `max` or `place`. Python's inf and nan are missing.
- **`=`:** two numbers by value; two dates as dates (below); a switch as the words `true` and `false`, so it never fits 1; else the same words, capitals too. A number too long for S2 compares as its digits. A list or an item on either side has no value, whatever the other side; then a missing side makes `=` no and `!=` yes.
- **`<`, `>`, `<=`, `>=`:** two numbers, or two dates. Two words, a date with a number, or a missing side: no value.
- **Yes and no:** `false`, 0, `""`, an empty list or item, missing and unset are no, and so are words that are the number 0 (`"0"`, `"0.0"`). Everything else is yes, the words `"no"` and `"false"` too.
- **`and`, `or`, `not`** answer a switch. One no settles an `and`, one yes an `or`, on either side of something that can't be worked out; otherwise the whole has no value. Order never matters.
- **`if`:** only the branch taken matters: `if(goal = 0, 0, count / goal)` is 0. A test that can't be worked out leaves the `if` without a value.
- **Lists:** where a list is needed, one value is a list of one, and an item is the list of its values, so a value saved for each row can be summed. Where one value is needed, a list or an item has none.
- **An answer** is one of those kinds, or a date from Python, as it came: a list or an item is handed on untouched.
- **Missing is not "no value":** a name data didn't bring, a field that isn't there, `first` of an empty list and `oldest` with no date are missing, so `=` with them is no. What a function or a sum makes of a missing value has no value, and `days_since(gone) = 0` has none either.
- **Fields:** `scores.points` of a list is a list as long, with a gap where an entry has no such field or isn't an item, so two fields of one list line up. Of one item it is that field's value; of anything else, missing.
- **Dates:** the words `2026-12-26` are that whole day; with `T` or a space, then `14:00` or `14:00:05.25`, then nothing, `Z` or `+01:00`, they are a moment, in the phone's zone when they name none. In a date function a number, or words that are one, is Unix seconds; in `=` and `<` it stays a number. A Python date and datetime too. An item whose `all_day` is true has whole days, as written: each date in it is its day, `2026-12-27`, also as an answer. Two dates compare by day when either is a whole day, else by moment; so `saved.last = today()` is yes all day. Years 1 to 9999.
- **A date in a sum has no value:** `add_days` and `days_between` do that.

### S5. The 28 named functions

`and`, `or` and `not` count among them.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: S5. The 28 named functions, scrolls sideways" style="--tw:582px" markdown="1">

| Function | Answer |
|---|---|
| `if(test, a, b)` | a when the test is yes, else b |
| `if_missing(a, b)` | b when a has no value for any reason, else a |
| `choose(n, a, b…)` | the nth, from 1; no value when n isn't whole or isn't one of them |
| `round(x)`, `round(x, digits)` | halves go away from 0; digits whole, -15 to 15 |
| `floor(x)`, `ceil(x)` | the whole number below, above (-1.5: -2, -1) |
| `abs(x)` | without its minus |
| `min(a…)`, `max(a…)` | of values and lists, mixed. A single value must be a number; a list's other entries are skipped, and no number at all is no value |
| `remainder(a, b)` | a - b × floor(a / b): it has b's sign |
| `count(list)` | the entries but missing, `false` and `""` (0 counts) |
| `sum(list)`, `average(list)` | of its numbers, the rest skipped; no value when it has entries and none is a number. Of an empty one: 0, and no value |
| `first(list)` | the first entry; missing when empty |
| `place(mine, list)` | 1, and one more for each number in the list above mine; ties share a place; mine needn't be in it, and missing has no value |
| `days_in_a_row(dates)` | days in a row up to today, or up to yesterday when today isn't there; any order, a day twice counts once, days to come and non-dates are skipped |
| `oldest(dates)`, `newest(dates)` | that date, as it was given; missing when there is none |
| `oldest(dates, items)`, `newest(…)` | **the entry beside that date:** `oldest(chores.done, chores.name)` is the name of the chore done longest ago. A whole day counts from its midnight here. Entries without a date are skipped; the first wins a tie; lists of two lengths have no value |
| `today()`, `hour()` | the phone's day, as the words `2026-12-26`; 0 to 23 |
| `weekday(date)` | 1 is Monday, 7 Sunday |
| `days_until(date)`, `days_since(date)` | from today to it; from it to today; whole, less than 0 the other way round |
| `days_between(a, b)` | from a to b, less than 0 when b is first |
| `add_days(date, n)` | a whole day, as words; no value when n isn't whole or the year leaves 1 to 9999 |

</div>


"Skipped" entries of a list: words that aren't a number, switches, gaps, lists, items. Words that are a number (S2) count as one everywhere.

### S6. Limits

4,000 words and signs, 100 deep (brackets, functions and signs together: `1 + 1 + 1` is 2 deep, `(1)` is 1), 200,000 characters. In one moment all formulas together look at 1,000,000 list entries at most: past that, what still needs a list has no value. No loop, no name made by a formula, no `eval`, no attribute read.

### S7. Words when a formula is wrong

`formula.py` raises `FormulaError` with a stable `code`, `at` (the character, from 0), `name` (the formula's, in a list) and its words. A broken formula, a name the design doesn't have and a circle are all refused in the file; a name that data didn't bring at a run is missing.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: S7. Words when a formula is wrong, scrolls sideways" style="--tw:470px" markdown="1">

| Code | Words |
|---|---|
| `empty` | Write a formula first. |
| `unfinished` | Something is missing at the end. |
| `missing` | Something is missing before “%s”. |
| `no_sign` | There is no sign between “%s” and “%s”. |
| `not_closed` | A “(” is never closed. |
| `not_opened` | There is a “)” too many. |
| `open_quote` | The words after “%s” have no closing quote. |
| `bad_sign` | Formulas don't use “%s”. (then a hint: `==`, `<>`, `%`, `^`, `&`, `'`, `;`, `[`) |
| `comma` | A comma only goes between a function's values. Write a decimal with a point, as in 0.5. |
| `chain` | Compare two things at a time, as in a < b and b < c. |
| `bad_number` | “%s” isn't a number a formula can read. |
| `long_number` | “%s” has more than 15 digits. |
| `bad_name` | “%s” isn't a name a formula can read. |
| `saved_alone` | After “saved”, write a dot and the value's name, as in saved.count. |
| `dots` | A name takes one dot, as in scores.points. (`a.b.c`) |
| `no_function` | There is no function called “%s”. (then: Did you mean “%s”?) |
| `values` | “%s” takes %s, not %d. (“round” takes 1 or 2 values, not 3.) |
| `no_name` | This widget has nothing called “%s”. (then: Did you mean “%s”?) |
| `no_saved` | This widget saves nothing called “%s”. (then the same) |
| `too_long`, `too_deep` | This formula is too long. / This formula has too many steps inside one another. (then: Split it into two.) |
| `circle` | “%s” uses its own answer. / “%s” and “%s” wait for each other's answers. |

</div>


### S8. Words when there is no value

The answer is `None`; the sheet asks `explain`, which gives the first reason: innermost, then leftmost.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: S8. Words when there is no value, scrolls sideways" style="--tw:414px" markdown="1">

| Code | Words |
|---|---|
| `missing` | %s has no value yet. |
| `not_number` | %s isn't a number. |
| `is_list` | %s is a list, not one value. |
| `is_item` | %s is a whole item. Pick one of its fields, as in scores.points. |
| `zero` | %s is 0, and nothing can be divided by 0. |
| `too_big` | This number has more than 15 digits. |
| `not_whole` | %s isn't a whole number a formula can use here. |
| `not_date` | %s isn't a date. |
| `not_alike` | %s and %s can't be compared. |
| `no_numbers` | %s holds no numbers. |
| `no_choice` | There is no choice for %s. |
| `lengths` | The two lists don't have the same number of items. |
| `far_date` | That day is outside the calendar. |
| `too_much` | The lists are too long to work out in time. |

</div>


### S9. What to call

In `pywidget_builder/formula.py`:

- `read(text, titles=None)`: one formula, or `FormulaError`. It has `names` and `saved` (sets of what it reads) and `clock`: `"hour"`, `"day"` or `None`.
- `check(formulas, names=None, saved=None, titles=None)`: the design's list, `[{"name", "title", "formula"}]`; returns the names in the order to work out, or raises. With `names` (data and settings) and `saved`, an unknown one is refused. With `titles`, as in `explain`, the error's words say those; the compiler gives none, so its words have the names in the file.
- `source(formulas)`: the view's text, `def formulas(f):` with one `f.put(name, …)` for each formula, in order.
- `explain(formulas, moment, titles=None)`: `{name: (answer, words or None)}`, with no source run. `titles`, `{name: what the person calls it}`, is how the words name a setting or another formula.
- `reads(formulas)`: `{name: (data names, saved values, clock)}`, through the formulas each one names.
- `loads(formulas, starts=None)`: the view's lines that hand its formulas to the widget; empty for a design with none.
- `renamed(text, old, new, saved=False)`: the formula with one name written anew, and nothing else changed.

In `pywidget_ui/_formula.py`:

- `Moment(data, saved=None, starts=None, now=None, zone=None)`: the `f` of one moment. `now` is an aware datetime, `zone` a tzinfo; without them, the clock and `PYWIDGET_ZONE`.
- `answers(formulas, moment)`: runs the view's function and gives `{name: answer}`, `None` for no value. It never raises.
- `moments(now, zone, clock)`: when to work out: now; with `"hour"`, each hour of the next 24; with `"day"` or `"hour"`, the next seven midnights.
- `Formulas(widget, formulas, names, clock, starts).joined(data, now, state=None, zone=None)`: the data with each answer under its name, as a value, or as a timed value where it changes. A formula wins over data of its name.
- `shown_day(value, *zones)`: a whole day (`2026-12-25`) as the moment it begins in the zone the layer draws in, else the phone's, for a Value with a date format; anything else as it came.

## 9. Open questions

- **T-10029:** a large design keeps one timeline entry today, so its days wouldn't change at midnight.
- **Shared designs carry no formulas:** ADR-006 calls one a language (13.3 item 2). Its question to Apple (section 5) is whether a Builder document, "data compiled by our fixed block set", is downloaded code. Add: "Is it, if it may hold short formulas from a closed list of 28 functions, with no loops, read by the app's own reader?" Only the Investors ask.
- **Not measured:** a formula's time on an iPhone; where such a tap runs before iOS 26 (T-9283). If that is in the widget, a tap there looks half done until PyWidget next runs; the other way is a Button that opens PyWidget, as function Buttons do.
{% endraw %}

</div>
