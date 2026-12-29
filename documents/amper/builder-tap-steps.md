---
layout: "default"
title: "Several steps in one tap, with an &quot;if&quot;"
section: "documents"
description: "For T-9996 (T-11777, Idris, 2026-12-22), with Maren&#x27;s panel. Built so far (2026-12-29): section 7&#x27;s steps 1 and 2. A widget&#x27;s Python may give a tap several steps, an If and functions (widget.state_action, ui.Op), and a\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-tap-steps.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-tap-steps.md</code></span></div><h1>Several steps in one tap, with an "if"</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
For T-9996 (T-11777, Idris, 2026-12-22), with Maren's [panel](builder-tap-steps-readme.html). **Built so far (2026-12-29): section 7's steps 1 and 2. A widget's Python may give a tap several steps, an If and functions (`widget.state_action`, `ui.Op`), and a tap that runs in Python does them (`pywidget_ui/_tap_steps.py`). A list of saved values and Ifs runs in the widget itself (`WidgetTapSteps.swift`); one with a function runs in Python. Of steps 3 and 4, the design file (T-12060, catalog minor 64): a Button's or a Board's `steps` is read and refused by both readers, by `pywidget_builder/tap_steps.py` and `BuilderTapSteps.swift`. Its block draws with no tap and a warning, Share refuses it, and no screen writes one yet.** "Tried": in a rough copy. Lines are main's at 5c7d28f414. P is `pywidget/python/`, I `pywidget/ios/`, T `pywidget/tests/`, SV the [saved-value note](builder-saved-value-actions.html).

## 1. What the Investor asked

> "… the use cases for these are few and far between, or … this functionality can already be done by combining existing features?" (an Investor, #503 c7770468508) "I approve on the gap-forward approach…" (c7755192748)

- **Few?** One study design in 37, pocket-pet (SV, section 2); panels awaited a second (`general-layers-plan.md:245`).
- **Still right to wait?** No: layers should do "essentially everything that’s possible with Python".
- **Already possible?** Partly. A best score, or two changes in one tap, takes Python.

## 2. How it is today

- A tap may hold 8 saved-value operations, saved once (P`pywidget_ui/__init__.py:3265`, I`Shared/WidgetStateRules.swift:113`). The Builder writes one (P`pywidget_builder/compiler.py:1432`), then a Shortcut or an address, which PyWidget opens even after a failed save (I`App/LauncherTapHandling.swift:116`).
- None has an "if" or reads another saved value; S2 (`pywidget/docs/research/L5-interactivity.md:757`) barred both.

## 3. Where a list runs

A tap is one Button, which opens nothing, or one Link, which opens Amper, fixed when drawn. So what a list holds, skipped or not, decides where it runs:

- **Saved values and Ifs:** in the widget.
- **Also a function, shared box or game:** in Amper, which opens before iOS 27 (internal TestFlight: in the widget if it fits 2 seconds). That run reads the data again and saves only if everything works (I`Shared/WidgetButtonRun.swift:158`), so **beside one, Refresh is dimmed** wherever an action is picked: "This tap already refreshes the widget." Refresh may replace the only one: nothing else then refreshes.
- **Refresh, last:** the values are saved, then Amper draws in the background. Until step 6, Refresh after other steps gives no tap.
- **Something that opens, last:** Amper opens, does the steps, then opens it. Its link brings no tapped row or data, so a function in such a list gets no item, and Copy of words from data can't be last, even alone. `open_app` with no address, after other steps, gives no tap until the app has an address for Projects.

A last step comes once, outside every If: the Link is drawn before checks are read.

## 4. Decisions

1. **One numbered list, top to bottom,** on a Button or a Board.
2. **An If holds its steps,** any number of "Otherwise, if", and one "Otherwise"; the first that fits is done. *Turned down:* Ifs in a row: off, on, auto all fire; an If inside an If: a second one serves.
3. **A check is three menus:** a saved value or data; is, is at least, is on, is empty, or their opposites; something typed, a saved value or data. All must hold, or any. A saved value may be this row's own, or how many it holds if the design adds to it (ticks would count rows since removed).
4. **It reads values as the steps above left them:** add 1, at 10 back to 0, gives 8, 9, 0.
5. **Data is what the widget shows** and comes with the tap; past 1,024 bytes the tap is refused, never "Otherwise", and no step is named. A check that reads data the tap didn't bring fails its step, even if another check settled it. A field the data doesn't have comes as null, which reads as nothing. No formulas or dates ("Starts again each day" serves).
6. **All or none:** one save. If a step before it fails, nothing is saved or opened (today's address too); Amper, if open, says why, and Activity "Step 2c failed". A last step's failure undoes nothing. What a function or a shared save already did outside the saved values stays done when a later step fails; the help must say so. What a function returns replaces every saved value, as JSON carries it (a tuple as a list); what JSON can't carry, a key that isn't text, an exception or `sys.exit()` fails that step by name.
7. **Each change is one Undo,** also a new function, shared box or game taking Refresh out; the list's line and VoiceOver then say the widget is refreshed.
8. **<span title="A measured fact that holds a grade below a letter, however good the rest is.">Caps</span>:** however many steps, 8,192 bytes a list, as today's 8 operations; 1,024 a step, an If without its steps (the list's bytes count them); compact JSON, a whole number as written whole, 5.0 as 5; time limits added along the longest way, then cut at 5 seconds; JSON 40 deep. A join puts at most 200 letters between two pieces and makes at most 32 KiB (SV, section 7): past that its step fails, and it is counted before anything is put together.
9. **S2 allows the If** (Ines, 2026-12-22): `if` joins, with checks and lists of other operations. Checks, `set`, `add` and `append` may read another saved value, or the tap's data. Still no loops, nesting or formulas.
10. **SV owns each action.** Here: the list, If, functions, `from`. **Checks and `from` read typed pieces as one word:** C, A, T, Enter is "CAT". A check compares like Show when (nothing saved, no start: `is` only the check's own 0 or off), but here and in Add, words that are a number (`-?([0-9]+\.?[0-9]*|\.[0-9]+)`, to 15 digits) count as one; in `is`, not those starting `-?0[0-9]` ("007"). Fractional sums keep 15 digits (tried). Add to the end takes a number's words.
    - Clear, as a step, clears one value.
    - Up to, with an amount from data, is the most when the amount adds and the least when it takes away, decided at the tap. An amount of 0 has no limit.
    - A `from` that can't be used changes nothing and the tap goes on. Empty text from data can be used by Set to, not by Add or Add to the end.
    - A check reads any finite number; Add, Add to the end and Set to from data stop at 2^53 - 1. Two whole numbers are the same only when every digit is (in Swift up to 39 digits: past that iOS's own JSON reader rounds them, so two may read the same there); "is at least" compares them as floating-point numbers, and counts nothing, or no number, on its right as 0.
    - Typed "true" and "false" are also on and off; those words from data or a saved value are words.
    - A number's words never have an exponent: 0.00001.
    - 15 digits hold for each sum as it is saved: 1/3 added three times is 0.999999999999999, so "is at least" 1 says no. Only odd amounts meet it.
    - A row with no entry yet starts from the value's start only when that is a number (SV): a start of "12" in words is 0 there.
    - A set link runs no function yet, so until Amper does such a list behind a link (section 3) `ui` refuses one to a list with a function in it, in an If too. `ui.Op.check` refuses two typed sides, whose answer never changes; a list that holds such a check still reads.
    - Two values change places through a third only when both are saved or have a start; with one missing, both end the same.
11. **Edit with AI** writes lists as settings, never code. **The Gallery** refuses a Button's list and drops a Board's.

## 5. What a person sees and does

1. **Add a Step,** under "When pressed": a numbered list.
2. **If…** adds a sentence to fill in, its steps under it.
3. A row opens in place; dragging or its menu moves it, in and out of an If. With a step unfinished, a tap does nothing.
4. A line says where it runs. **Test** marks steps "Ran" or "Skipped", and what checks read.

VoiceOver reads number and sentence; moves are actions. Largest text: a menu takes a row, words start under the number. Reduce Motion: rows don't slide.

## 6. The design file

    {"action":"steps","steps":[
      {"action":"add_one","key":"count"},
      {"action":"if","parts":[{"checks":[{"a":{"key":"count"},"how":"least","b":10}],
                               "steps":[{"action":"set","key":"count","to":0}]}],
       "else":[{"action":"function","function":"cheer"}]}]}

- Steps use the Button's setting names. The last may be `refresh`, `open_app`, `copy`, `shared_type`, or `open` with `then_open` or `shortcut`; both readers refuse one against section 3 (`bad_setting`).
- `a`, `b` and `from` have one shape: typed, `{"bind":…}`, or `{"key":…}` with `"each":true` (this row's own) or `"count":true` (how many). `how` is `is`, `least` or `empty`; `"not":true` reverses it; `"any":true`: one is enough. `any` and `not` are written only when on; Edit with AI is told never to write them false.
- A step holds only the settings its action uses; the panel drops the others when the action, To or How changes (a check's `b` when How becomes "is empty"). One exception, read and ignored: `to` or `to_words` beside another `to_kind`.
- Half-written steps are read and kept, and the tap waits until they are finished: `open` with neither `then_open` nor `shortcut`, or with a Shortcut's name that is empty, over 40 characters or holds a hidden one; `then_open` with an address that gets no tap (`pywidget://set?…`, a copy link already signed); `"from":{"key":""}`; a check with a side left out. Refused: `then_open` and `shortcut` together, `{"key":""}` as a check's side, `{"bind":""}`, `{"key":"","each":true}`.

In the tree, saved values and Ifs stay operations; any other list gets a handler:

    {"ops":[{"op":"if","parts":[{"checks":[{"a":{"key":"word","join":""},"how":"is","b":{"arg":"answer"}}],
             "steps":[{"op":"append","key":"words","from":{"key":"word","join":""}}]}],"else":[…]}]}
    {"handler":…,"timeout":…,"steps":[…,{"op":"call","function":"cheer"}]}

- Data comes in `args`. The compiler writes SV's `"each":"item"`, and `join` for a value the design adds to; without `join`, `set` copies the value whole. Up to beside an amount from data is `up_to`, on `add` only.
- The tree refuses an empty part, check list, step list or Otherwise.
- An older app refuses a list (`bad_setting`) and leaves the file alone.

## 7. Steps to build

1. **Rules in Python,** after SV's step 1. P`pywidget_ui/`: `_tap_steps.py` (new), `__init__.py`, `__init__.pyi`, `API.md`; P`pywidget_builder/catalog.py`; I`App/Runtime/_pywidget_runtime/widget_tree.py`; `pywidget/docs/design/viewtree.schema.json`, `pywidget/docs/guide/builder-limits.md`, `L5-interactivity.md`; T`fixtures/state-ops-vectors.json`, T`fixtures/state-when.json`, T`dsl/test_state_ops_t6888.py`
2. **The same in Swift,** landing with 1. I`Shared/`: `WidgetTapSteps.swift` (new), `WidgetStateOps.swift`, `WidgetStateRules.swift`, `StateLinkRoute.swift`; I`Tests/`: `WidgetStateOpsTests.swift`, `WidgetStateRulesTests.swift`, `StateLooksTests.swift`
3. **File and compiler,** after SV's step 5 and T-10028. P`pywidget_builder/`: `tap_steps.py` (new; its `every_action` alone looks inside a list), `design.py`, `catalog.py`, `compiler.py`, `rename.py`, `community.py`, `checks.py`, `goldens.json`, `blocks/button.py`, `blocks/board.py`, `blocks/list.py`; `pywidget/docs/guide/builder-limits.md`; I`App/AIEdit/AIEditBuilder.swift`, [`documents/app/edit-with-ai-reads.md`](edit-with-ai-reads.html); T`bridge/fixtures/builder_blocks/`: `cases.expect.json`, `migrated/button-steps.blocks.json` (new); T`fixtures/builder_blocks_split.json`; T`builder/`: `test_tap_steps.py` (new), `test_rules_buttons.py`, `test_shared_builder.py`, `test_rename.py`, `test_community.py`; T`dsl/test_ai_edit_builder.py`. A Button with no words keeps its first action's.
4. **Swift's reader, opening last, Activity's words,** landing with 3. I`Core/Sources/PyWidgetCore/`: `BuilderTapSteps.swift` (new: `everyAction`), `BuilderDesignReader.swift`; I`Shared/`: `StateLinkRoute.swift`, `TreeActionButton.swift`, `TreeView.swift`, `RunLog/RunLogExport.swift`; I`App/`: `LauncherTapHandling.swift`, `Gallery/GalleryGet.swift`; I`Tests/`: `Core/BuilderDesignReaderTests.swift`, `StateLooksTests.swift`, `GalleryGetTests.swift`; I`Localization/Localizable.xcstrings`. Sign a copy link before the link around it.
5. **The panel,** after SV's step 6. I`App/Builder/`, new: `BuilderStepsList.swift`, `BuilderStepIf.swift`; a block's or step's settings: `BuilderPalette.swift`, `BuilderRulesActions.swift`, `BuilderStateLooks.swift`, `BuilderMatchActions.swift`, `BuilderSharedViews.swift`, `BuilderButtonArgsSection.swift`, `BuilderBoard.swift`; readers: `BuilderButtonFunctions.swift`, `BuilderSharedData.swift`, `BuilderSavedState.swift`, `BuilderLayerDataFiles.swift`, `BuilderFunctionPlace.swift`, `BuilderFunctionOpen.swift` (`BuilderFunctionScreen.swift` until T-13111, 2026-12-25), `BuilderRowFacts.swift`, `BuilderListBlock.swift`, `BuilderLayerRow.swift`, `BuilderCanvasModel.swift`; I`Localization/Localizable.xcstrings`; I`Tests/BuilderButtonFunctionsTests.swift`, I`UITests/BuilderStepsUITests.swift` (new). A function Button's unused `then_open` never becomes a step.
6. **Refresh last, and Test,** after T-10081 and T-11891, whose `"draws":true` the compiler writes. P`pywidget_builder/`: `compiler.py`, `tap_steps.py`; I`App/AIEdit/AIEditBuilder.swift`, [`documents/app/edit-with-ai-reads.md`](edit-with-ai-reads.html); I`App/Builder/`: `BuilderStepsList.swift`, `BuilderStepIf.swift`, `BuilderPalette.swift`, `BuilderTestCopy.swift`, `BuilderCanvasModel.swift`, `BuilderCanvasView.swift`; I`Localization/Localizable.xcstrings`; I`App/Runtime/_pywidget_runtime/builder_run.py`; T`builder/test_tap_steps.py`, T`dsl/test_ai_edit_builder.py`; I`Tests/`: `BuilderButtonFunctionsTests.swift`, `BuilderTestRunTests.swift`, `WidgetHandlerRunTests.swift`; I`UITests/`: `BuilderTestRunUITests.swift`, `BuilderStepsUITests.swift`
7. **Pages, and pocket-pet without `go`,** after 6: its list ends in Refresh. `documents/app/builder-blocks.md`, `documents/app/widget-buttons.md`, [`pywidget/docs/design/general-layers-plan.md`](general-layers-plan.html), `pywidget/tools/feature_coverage.py`, T`widgets/test_survey_on_main.py`; `pywidget/docs/research/widget-survey/play/pocket-pet/`: `design.json`, `data.py`, `verdict.md`

Two sessions: 1, 3, 7; 2, 4-6 (Xcode).

## 8. Test plan

land:host:

- **The likeliest mistake: code that reads a Button, never its list.** One design has a function, a saved value, data, a shared box and its only Add to the end, each in an "Otherwise", also at one size; rename, delete, missing function, time limit, Gallery, row taps, `join` and a formula's redraw must find theirs.
- 8, 9, 0; pocket-pet's list against `go`, 45,360 cases (tried).
- Rows both languages read: C, A, T, Enter is "CAT", and is added to a list; 1, 2, Enter is 12; ".5", "05", "5." and "007" in Add, at least and is; 0.1 and 0.2 make 0.3; an emptied word; a row's own, how many; off, on, auto; no part fits; yesterday's value; a start, read but not saved; nothing saved, against a check's 0 and data's; data that didn't come; 8,193 bytes; a step moved out of its If changes the link's `v`.
- A function that returns some values or none, raises, or is slow; in a row, a tick beside a function. One action, an unused address too: the same bytes.

land:xc: that design through Swift's readers, "Always run in Amper" too; those rows; two taps at once; a failed save opens nothing and says why; Refresh offline keeps the change; build the list, move a step into the If, undo; a new function takes Refresh out, dims its row and says so, the line changes, Undo brings both back; the only function becomes Refresh; largest text, `next_word()` unbroken; VoiceOver; Test leaves the project alone.

iPhone: a list with a function.

## 9. Open questions

None.
{% endraw %}

</div>
