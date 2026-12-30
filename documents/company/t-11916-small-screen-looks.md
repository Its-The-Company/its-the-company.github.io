---
layout: "default"
title: "&quot;Seen on the iPhone 17e&quot;: which of these lines rest on an iPhone 18 Pro (T-11916)"
section: "documents"
description: "&quot;Later looks&quot; were found by task ID, so a screen seen again under a task that doesn&#x27;t name the old one would be missed. Job IDs are shortened: J-20261206-1851..585b05 is J-20261206-1851-land-chk-...-585b05. In brackets\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11916-small-screen-looks.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 69 · Tue Dec 29</span><span><code>ops/plans/T-11916-small-screen-looks.md</code></span></div><h1>"Seen on the iPhone 17e": which of these lines rest on an iPhone 18 Pro (T-11916)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 2026-12-29. Read from the records only: the board and its archives, the notes, `ops/metrics/xc_route.jsonl`, and each MacBook job's own result and check-in in the history of `origin/macbook-results`. Nothing was run for it.

## In short

- **351 ticked lines** asked for a look on the iPhone 17e or say they had one. 86 of them name a MacBook job as proof, and for 81 of those every job named ran on an **iPhone 18 Pro**. No recorded MacBook job of any of them ran on a 17e.
- **19 records say "iPhone 17e" of a run that was an iPhone 18 Pro**, with no small-screen look found since (table 1). T-7588 and T-7710 say it too, but also have a Mac mini run whose model isn't recorded (table 2a).
- Is a small-screen look still owed, over all 351: **yes 159, no 74, unknown 118**.
- **196 open lines** name a 17e; 30 of them have MacBook runs, and no record shows one on a 17e. One, T-8083, states a 17e run that was an 18 Pro (table 6).
- What was proved is not undone: a test of what the app does is as good on an 18 Pro (402 x 874 points). What it can't show is whether the page fits the 17e's 390 x 844 points.

## How "still owed" was decided

The first that fits, for every line:

1. **no**: pictures in the shape of a 390-point iPhone (1170 x 2532 or a smaller copy) are filed under the task, or its record names a Mac mini run on a 17e (the Mac mini does use the model it is asked for), or a later task looked again. The Mac mini's old logs are mostly not kept, so "names a run" means the record says so.
2. **yes**: the record itself says it wasn't looked at, or every recorded run was an 18 Pro, no Mac mini run is recorded and no small-screen picture is filed.
3. **unknown**: everything else. The Mac mini's run records don't keep the model, the MacBook's check-ins name one only from about November 25 to 28, and some ticks name no run at all.

"Later looks" were found by task ID, so a screen seen again under a task that doesn't name the old one would be missed. Job IDs are shortened: `J-20261206-1851..585b05` is `J-20261206-1851-land-chk-...-585b05`. In brackets is how the job ended.

## 1. The record says iPhone 17e, its MacBook runs were not one, and no later look was found (19)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The record says iPhone 17e, its MacBook runs were not one, and no later look…, scrolls sideways" style="--tw:1138px" markdown="1">

| Task | Ticked | What the record says | Real model, and the run that shows it | Small-screen look still owed |
|---|---|---|---|---|
| T-5955 | 2026-11-28 | Evidence: URL Detail: SettingsUITests on the iPhone 17e Simulator, second try off (XC_SECOND_TRY=0), three runs in a row green: J-20261128-0041-land-chk-a5ab71-1-50f01c (28 executed, 5 skipped, 0 failures, with ProPaywallUITests a... | iPhone 18 Pro: J-20261128-0030..2643da (passed), J-20261128-0041..50f01c (passed), J-20261128-0057..41102c (passed) and 1 more | **yes**: every recorded run was an iPhone 18 Pro |
| T-5959 | 2026-11-28 | Evidence: URL Detail: J-20261128-0311-land-chk-a5ab71-4-34de94 (unit 2829/0, iPhone 17e Simulator on the MacBook runner); | iPhone 18 Pro: J-20261128-0311..34de94 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-6076 | 2026-12-04 | ws: editor) Plain: On the iPhone 17e Simulator the More menu's Code Size buttons and a pinch make the code larger and smaller, and the size stays the same after the app is closed and opened again, in light and dark. | iPhone 18 Pro: J-20261204-0022..48d4b7 (passed), J-20261204-0045..348c60 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-6077 | 2026-12-04 | pywidget/ios/UITests/ProjectConsolesUITests.swift testEachProjectKeepsItsOwnConsole on the iPhone 17e Simulator (J-20261204-0045-land-chk-a5ab71-1-348c60, 3/0); | iPhone 18 Pro: J-20261204-0022..48d4b7 (passed), J-20261204-0030..569419 (failed), J-20261204-0045..348c60 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7187 | 2026-12-05 | RatingRequestUITests green J-20261205-1623-land-chk-a5ab71-3-29333a (1/0, iPhone 17e), mutant red J-20261205-1627-land-chk-a5ab71-3-52e9e3, PyWidgetTests green J-20261205-1633-land-chk-a5ab71-3-05d6f7; | iPhone 18 Pro: J-20261205-1623..29333a (passed), J-20261205-1627..52e9e3 (failed), J-20261205-1633..05d6f7 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-5817 | 2026-12-03 | ws: build) Plain: A new widget in the Builder shows its refresh button in the top right corner, and on the iPhone 17e Simulator a finger dragged it to each of the other corners, where it stayed; | iPhone 18 Pro: J-20261203-0003..0027a2 (failed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-5827 | 2026-12-04 | ...editor) Plain: A problem's message box on the last line of a file now shows whole above the keyboard on the iPhone 17e Simulator, and a test that first failed on the old placement keeps it that way. | iPhone 18 Pro: J-20261204-0030..569419 (failed), J-20261204-0031..179f7e (failed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-5930 | 2026-12-04 | Evidence: URL Detail: MacBook runner, iPhone 17e Simulator: build-for-testing with the whole unit target J-20261204-0532-land-chk-a5ab71-1-5325dc (3611 run, 0 failures); | iPhone 18 Pro: J-20261204-0207-xc-test (failed), J-20261204-0521..133a62 (failed), J-20261204-0532..5325dc (passed) and 1 more | **yes**: every recorded run was an iPhone 18 Pro |
| T-7104 | 2026-12-06 | Evidence: URL Detail: UI tests AIEditEntryUITests 4/0 on the iPhone 17e Simulator (Builder, editor on tides.py, Page, without Pro; | iPhone 18 Pro: J-20261205-0702..4579eb (passed), J-20261205-0718..2331eb (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7350 | 2026-12-06 | whole PyWidgetTests 3785 run, 0 failures, 3 skipped, J-20261205-2206 (MacBook runner, iPhone 17e); | iPhone 18 Pro: J-20261205-2158..454a94 (failed), J-20261205-2203..17a2b2 (passed), J-20261205-2206..59ce8c (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7461 | 2026-12-06 | seen on the iPhone 17e Simulator by NewProjectChooserTests 1/0 (J-20261206-0747-land-chk-a5ab71-2-426f0b); | iPhone 18 Pro: J-20261205-2324..273e2f (passed), J-20261206-0747..426f0b (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7455 | 2026-12-06 | ...tests, 0 failures, no second tries (BuilderThemeTests, BuilderCanvasThemeTests, BuilderThemeUITests on the iPhone 17e Simulator), including testAPagesPickChangesOnlyItsOwnAppearance, testThePendingTileIsTheChosenOneWhileTheQuesti... | iPhone 18 Pro: J-20261206-2041..44e85f (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7539 | 2026-12-06 | ...ors.md Detail: landed on main earlier today with Idris's review record 56cada1eaa; 21/21 tests green on the iPhone 17e Simulator (job J-20261206-1851-land-chk-a5ab71-2-585b05); | iPhone 18 Pro: J-20261206-1851..585b05 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-5850 | 2026-12-07 | ws: build) Plain: A widget that shows the phone's location runs in its own widget program, and on the iPhone 17e Simulator it drew the exact location the test set. | iPhone 18 Pro: 6 jobs, last J-20261206-0353..31fe4b | **yes**: every recorded run was an iPhone 18 Pro |
| T-7456 | 2026-12-08 | Evidence: URL Detail: BuilderLayoutUITests 3/3 J-20261207-1823-land-chk-a5ab71-2-1884a2 (iPhone 17e Simulator, the runner); | iPhone 18 Pro: J-20261207-1810..195789 (passed), J-20261207-1818..56d27a (passed), J-20261207-1823..1884a2 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7894 | 2026-12-10 | ws: widgets) Plain: On the iPhone 17e Simulator, Chess from the Gallery now comes with its picture as Builder layers that open listed and take an edit, and the game itself still plays a move on a Large Home Screen widget. | iPhone 18 Pro: J-20261209-2012..065873 (passed), J-20261209-2021..39c033 (passed) | **yes**: every recorded run was an iPhone 18 Pro; the follow-up picture task T-7973 was closed without new work on 12-22 (log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md) |
| T-7006 | 2026-12-10 | ws: widgets) Plain: A Small and a Large dot widget on the iPhone 17e Simulator each moved the dot to every square tapped, down to 12.7 pt squares in Small and 31.3 x 32.7 pt in Large, so the page can now say how small a board's sq... | iPhone 18 Pro: J-20261208-2031..484f0e (failed), J-20261209-1913..4192a0 (passed), J-20261209-2004..15d819 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-8677 | 2026-12-15 | ...a5ab71-1-040cd9 (passed, exit 0, 4 tests: PromptFormSpokenNameTests 2, PromptFormAX5UITests 2, at e45e4762, iPhone 17e); | iPhone 18 Pro: J-20261213-1749..34b150 (failed), J-20261214-0013..040cd9 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-11549 | 2026-12-26 | read by Pernille (review 223e40da60d2). 11 tests passed on the MacBook's iPhone 17e Simulator on 12-22 and again on the Mac mini on 12-24. | iPhone 18 Pro: 1 job, last J-20261221-2350..085e42 | **unknown**: its MacBook job was an iPhone 18 Pro; the Mac mini run it names (12-24) doesn't say its model |

</div>


## 2a. The record names a 17e and a MacBook job, but either says itself that the look is owed, or can't be settled (12)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2a. The record names a 17e and a MacBook job, but either says itself that the…, scrolls sideways" style="--tw:1138px" markdown="1">

| Task | Ticked | What the record says | Real model, and the run that shows it | Small-screen look still owed |
|---|---|---|---|---|
| T-4892 | 2026-11-18 | Detail: J-20261118-0802-xc-test, full suite at 4d0b5a7e, iPhone 17e Simulator, 2229 executed, 1 red elsewhere: WidgetKitCheckTests/testETokenOnTheHomeScreen (Vision read the widget gallery, not the token; | unknown: J-20261118-0802-xc-test (failed) | **unknown**: no recorded run says the model |
| T-7588 | 2026-12-09 | Detail: 18/18 green on the iPhone 17e Simulator, MacBook job J-20261209-0130-land-chk-a5ab71-2-1436ae at 0587b151, including ImportHintUITests.testPackagesFromSettingsActivityGoesBackToActivity (the seen check: Settings > Activity... | iPhone 18 Pro: J-20261209-0130..1436ae (passed) | **unknown**: 1 Mac mini run(s) recorded, last 2026-12-08T20:22, model not recorded |
| T-7710 | 2026-12-15 | ...etail: ops/runs/macbook-jobs/J-20261214-0013-land-chk-a5ab71-1-040cd9 (passed, exit 0, 4 tests at e45e4762, iPhone 17e); | iPhone 18 Pro: J-20261214-0013..040cd9 (passed) | **unknown**: 1 Mac mini run(s) recorded, last 2026-12-15T13:36, model not recorded |
| T-13370 | 2026-12-26 | Screens not looked at yet: choosing a Page of another project and tapping the widget, iPhone 17e, light and dark. | iPhone 18 Pro: J-20261226-0728..28c3e0 (passed) | **yes**: its own record says this look is still to come |
| T-12388 | 2026-12-26 | the before and after screens on the iPhone 17e not looked at yet. | iPhone 18 Pro: J-20261223-1756..118ae6 (failed) | **yes**: its own record says this look is still to come |
| T-6737 | 2026-12-26 | Screens not looked at yet: the form filled in and tested, iPhone 17e. | iPhone 18 Pro: J-20261226-0717..04c8a7 (passed) | **yes**: its own record says this look is still to come |
| T-12879 | 2026-12-26 | Not seen yet: the iPhone 17e screens, when iOS asks its location question, the memory, and what an update does to an old placed location widget. | iPhone 18 Pro: J-20261226-0628..304b29 (passed) | **yes**: its own record says this look is still to come |
| T-12887 | 2026-12-26 | its pictures so far are from a wider iPhone, so the four on the iPhone 17e are taken in the pictures run of T-12386 (pictures-1226), by the rule that screens are looked at after the merge. | iPhone 18 Pro: J-20261226-1400..516849 (passed) | **yes**: its own record says this look is still to come |
| T-12993 | 2026-12-26 | Screens not looked at yet: the Preview before and after Get, iPhone 17e, light and dark. | iPhone 18 Pro: J-20261226-0628..304b29 (passed) | **yes**: its own record says this look is still to come |
| T-12998 | 2026-12-26 | Screens not looked at yet: card and page with none, three and all got, iPhone 17e, light and dark. | iPhone 18 Pro: J-20261226-0628..304b29 (passed) | **yes**: its own record says this look is still to come |
| T-13111 | 2026-12-26 | Screens not looked at yet: iPhone 17e and SE, light, dark and the largest text; | iPhone 18 Pro: J-20261226-0628..304b29 (passed) | **yes**: its own record says this look is still to come |
| T-14019 | 2026-12-29 | These runs were on an iPhone 18 Pro Simulator where the model was read (J-20261228-2314, J-20261229-0019), not a 17e as the 12:37 AM note says. | iPhone 18 Pro: J-20261228-2314..124847 (failed), J-20261229-0019..596a0d (failed), J-20261229-0019..596a0d (failed) and 1 more | **yes**: its own record says iPhone 18 Pro and that the 17e was not run |

</div>


## 2b. A 17e was asked for, and the tick names a MacBook job without naming a model (36)


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2b. A 17e was asked for, and the tick names a MacBook job without naming a…, scrolls sideways" style="--tw:1122px" markdown="1">

| Task | Ticked | Asked or said | Real model, and the run that shows it | Small-screen look still owed |
|---|---|---|---|---|
| T-5842 | 2026-11-25 | asked for a 17e; the tick names no model | unknown: J-20261125-0740..11e42a (passed), J-20261125-0752..245f64 (passed) | **unknown**: no recorded run says the model |
| T-4715 | 2026-11-26 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261126-1928..28603c (passed), J-20261126-1942..13fd04 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-6069 | 2026-11-29 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261129-1856..313ca1 (passed), J-20261129-1912..471339 (passed) | **unknown**: 8 Mac mini run(s) recorded, last 2026-11-29T17:50, model not recorded |
| T-6821 | 2026-12-03 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261203-0605..222a97 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7002 | 2026-12-04 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261204-0414..39bc9d (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7469 | 2026-12-07 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261207-0339..419300 (passed) | **unknown**: 1 Mac mini run(s) recorded, last 2026-12-08T10:26, model not recorded |
| T-7451 | 2026-12-07 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261206-1617..07af32 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7686 | 2026-12-08 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261208-0157..47d279 (passed), J-20261208-0225..5429f1 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-5275 | 2026-12-07 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261207-1643..359fbe (failed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7450 | 2026-12-08 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261208-0138..210718 (passed), J-20261208-0304..406c9b (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7444 | 2026-12-07 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261207-0948..3120f0 (passed), J-20261207-1007..066b20 (passed) | **unknown**: 1 Mac mini run(s) recorded, last 2026-12-06T07:13, model not recorded |
| T-7452 | 2026-12-07 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261207-1317..258c99 (passed), J-20261207-1339..354b0f (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7543 | 2026-12-08 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261207-2133..094cf5 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7544 | 2026-12-08 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261208-0637..46cc50 (passed) | **unknown**: names Mac mini log 20261208-064924, not kept |
| T-7779 | 2026-12-08 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261208-1555..38c553 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7573 | 2026-12-09 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261208-2322..034d71 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7895 | 2026-12-09 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261209-1124..39c27e (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7472 | 2026-12-09 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261209-0145..1757d8 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7954 | 2026-12-09 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261209-1831..22a92d (passed), J-20261209-1859..53b0f2 (passed), J-20261209-2042..20bd24 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7933 | 2026-12-09 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261209-2113..144ce4 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7926 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261210-1020..544442 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7462 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261210-2140..40f96f (passed), J-20261210-2154..30aee6 (failed), J-20261210-2252..234f8e (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7838 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261210-2119..38993a (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-8081 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261210-2034..244dd0 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7802 | 2026-12-11 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261211-0800..295319 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7801 | 2026-12-12 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261211-1555..56df3f (passed), J-20261211-1616..5909aa (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-8121 | 2026-12-13 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261213-0637..058f11 (failed), J-20261213-0748..205574 (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-8636 | 2026-12-15 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261214-0315..5757b0 (passed) | **unknown**: 2 Mac mini run(s) recorded, last 2026-12-15T18:21, model not recorded |
| T-9935 | 2026-12-16 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261215-2008..186921 (failed), J-20261215-2026..08060b (passed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-9119 | 2026-12-19 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261219-1714..1041f0 (passed), J-20261219-1732..32b046 (passed) | **unknown**: 1 Mac mini run(s) recorded, last 2026-12-15T12:53, model not recorded |
| T-7806 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261214-2042..4513c8 (failed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-12387 | 2026-12-24 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261224-1024..33fb5b (failed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-12836 | 2026-12-25 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261225-0641..37e6b6 (failed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-7810 | 2026-12-26 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261224-1106-xc-test (passed) | **yes**: its own record says not looked at yet |
| T-12698 | 2026-12-28 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261228-0338-host-<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-b13bfed2-h-04da3d (failed) | **yes**: every recorded run was an iPhone 18 Pro |
| T-14114 | 2026-12-28 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261227-2204..3850e8 (passed) | **yes**: every recorded run was an iPhone 18 Pro |

</div>


## 3. Names a MacBook job (an 18 Pro or unknown), but a small screen was really seen (21)


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3. Names a MacBook job (an 18 Pro or unknown), but a small screen was really…, scrolls sideways" style="--tw:1122px" markdown="1">

| Task | Ticked | Asked or said | Real model, and the run that shows it | Small-screen look still owed |
|---|---|---|---|---|
| T-2699 | 2026-11-07 | says 17e | unknown: J-20261105-1444-xc-test-2 (passed), J-20261105-2106-xc-test (failed) | **no**: its record names a Mac mini run on a 17e |
| T-4199 | 2026-11-12 | says 17e | unknown: J-20261112-1344-land-m2-56e841 (passed) | **no**: 7 pictures of a 390-point iPhone filed under it |
| T-5285 | 2026-11-27 | says 17e | iPhone 18 Pro: J-20261126-2320..096ed3 (passed) | **no**: its record names a Mac mini run on a 17e |
| T-6393 | 2026-11-30 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261130-1934..22fba7 (passed) | **no**: 6 pictures of a 390-point iPhone filed under it |
| T-6407 | 2026-11-30 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261130-1611..2010c0 (passed), J-20261130-1619..01e9c0 (passed) | **no**: seen again 11-30: T-6432, 2 pictures of a 390-point iPhone in ops/evidence/T-6432/ |
| T-4257 | 2026-12-02 | says 17e | unknown: J-20261124-2043..23c796 (passed), J-20261124-2053..1211a0 (passed), J-20261124-2110..301e61 (passed) | **no**: 3 pictures of a 390-point iPhone filed under it |
| T-6716 | 2026-12-03 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261203-0018..2442d0 (passed) | **no**: 18 pictures of a 390-point iPhone filed under it |
| T-6091 | 2026-12-04 | says 17e | iPhone 18 Pro: J-20261204-0518..09c97f (passed) | **no**: seen again 12-05: T-7211, 6 pictures of a 390-point iPhone in ops/evidence/T-7211/ |
| T-6923 | 2026-12-03 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261203-0125..337793 (passed) | **no**: 4 pictures of a 390-point iPhone filed under it |
| T-6058 | 2026-12-06 | says 17e | iPhone 18 Pro: J-20261203-1257..439b00 (failed), J-20261203-1447..03c2af (passed) | **no**: says 17e and names Mac mini log 20261203-135844 (not kept); the Mac mini uses the model it is given |
| T-5816 | 2026-12-06 | says 17e | iPhone 18 Pro: J-20261203-2309..36978e (failed) | **no**: seen 12-05: T-7084 says its three Home Screen tests passed on the 17e; one Mac mini run at that minute |
| T-6740 | 2026-12-07 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261205-2125..0584b5 (passed) | **no**: 18 pictures of a 390-point iPhone filed under it |
| T-7440 | 2026-12-07 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261206-1521..55bf23 (passed), J-20261206-1538..5059b9 (passed) | **no**: seen again 12-09: T-7479, 4 pictures in pywidget/docs/screenshots/t7479/ |
| T-7540 | 2026-12-07 | says 17e | iPhone 18 Pro: J-20261207-0537..37a767 (passed) | **no**: its record names a Mac mini run on a 17e |
| T-7449 | 2026-12-07 | says 17e | iPhone 18 Pro: J-20261207-1515..474956 (passed), J-20261207-1529..18b868 (passed) | **no**: its record names a Mac mini run on a 17e |
| T-7454 | 2026-12-07 | says 17e | iPhone 18 Pro: J-20261207-1633..44fc7b (passed) | **no**: 3 pictures of a 390-point iPhone filed under it |
| T-7457 | 2026-12-08 | says 17e | iPhone 18 Pro: J-20261207-1330..52b340 (passed), J-20261207-1529..18b868 (passed) | **no**: its record names a Mac mini run on a 17e |
| T-7458 | 2026-12-08 | asked for a 17e; the tick names no model | iPhone 18 Pro: J-20261208-0526..469f2b (passed) | **no**: its record names a Mac mini run on a 17e |
| T-7823 | 2026-12-08 | says 17e | iPhone 18 Pro: J-20261208-1757..1611d2 (passed) | **no**: seen again 12-08: T-7828, Mac mini run xcodebuild-20261208-223804 (5 tests, 0 failures) |
| T-8776 | 2026-12-21 | says 17e | iPhone 18 Pro: J-20261221-0656-land-b8-47337b (passed) | **no**: 30 pictures of a 390-point iPhone filed under it |
| T-10128 | 2026-12-21 | says 17e | iPhone 18 Pro: J-20261221-0609..126600 (passed), J-20261221-0643..08e2ad (passed) | **no**: seen again 12-21: T-10481, Mac mini run xcodebuild-20261221-114617 on the 17e |

</div>


## 4. The tick names no job; the task's MacBook runs were an 18 Pro, and the look is still owed (85)


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 4. The tick names no job; the task&#x27;s MacBook runs were an 18 Pro, and the look…, scrolls sideways" style="--tw:1138px" markdown="1">

| Task | Ticked | Asked or said | Real model, and the run that shows it | Small-screen look still owed |
|---|---|---|---|---|
| T-6220 | 2026-11-29 | asked for a 17e; the tick names no model | iPhone 18 Pro: 2 jobs, last J-20261129-1427..031321 | **yes**: every recorded run was an iPhone 18 Pro |
| T-6221 | 2026-11-29 | asked for a 17e; the tick names no model | iPhone 18 Pro: 7 jobs, last J-20261129-1713..33ea0f | **yes**: every recorded run was an iPhone 18 Pro |
| T-5654 | 2026-11-30 | asked for a 17e; the tick names no model | iPhone 18 Pro: 5 jobs, last J-20261129-2147..15a380 | **yes**: every recorded run was an iPhone 18 Pro |
| T-6385 | 2026-12-01 | asked for a 17e; the tick names no model | iPhone 18 Pro: 4 jobs, last J-20261130-2210..49e84a | **yes**: every recorded run was an iPhone 18 Pro |
| T-6450 | 2026-12-01 | asked for a 17e; the tick names no model | iPhone 18 Pro: 3 jobs, last J-20261130-2244..273e5c | **yes**: every recorded run was an iPhone 18 Pro |
| T-4713 | 2026-12-01 | asked for a 17e; the tick names no model | iPhone 18 Pro: 5 jobs, last J-20261201-1131..269c31 | **yes**: every recorded run was an iPhone 18 Pro |
| T-6078 | 2026-12-03 | asked for a 17e; the tick names no model | iPhone 18 Pro: 3 jobs, last J-20261203-1745..35c0e7 | **yes**: every recorded run was an iPhone 18 Pro |
| T-6108 | 2026-12-03 | asked for a 17e; the tick names no model | iPhone 18 Pro: 6 jobs, last J-20261203-0853..42d034 | **yes**: every recorded run was an iPhone 18 Pro |
| T-7468 | 2026-12-07 | asked for a 17e; the tick names no model | iPhone 18 Pro: 4 jobs, last J-20261207-0108..029f4b | **yes**: every recorded run was an iPhone 18 Pro |
| T-7550 | 2026-12-07 | asked for a 17e; the tick names no model | iPhone 18 Pro: 8 jobs, last J-20261207-0437..29496c | **yes**: every recorded run was an iPhone 18 Pro |
| T-7916 | 2026-12-09 | asked for a 17e; the tick names no model | iPhone 18 Pro: 7 jobs, last J-20261209-1634..578079 | **yes**: every recorded run was an iPhone 18 Pro |
| T-7928 | 2026-12-09 | asked for a 17e; the tick names no model | iPhone 18 Pro: 5 jobs, last J-20261209-1638..35ad03 | **yes**: every recorded run was an iPhone 18 Pro |
| T-7932 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: 5 jobs, last J-20261210-0312..54831c | **yes**: every recorded run was an iPhone 18 Pro |
| T-7930 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: 7 jobs, last J-20261210-0651..304f56 | **yes**: every recorded run was an iPhone 18 Pro |
| T-7914 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: 11 jobs, last J-20261210-0743..2322cf | **yes**: every recorded run was an iPhone 18 Pro |
| T-7992 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: 1 job, last J-20261210-0036..32ec30 | **yes**: every recorded run was an iPhone 18 Pro |
| T-7929 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: 8 jobs, last J-20261210-1720..267d03 | **yes**: every recorded run was an iPhone 18 Pro |
| T-7934 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: 5 jobs, last J-20261210-1348..222c0a | **yes**: every recorded run was an iPhone 18 Pro |
| T-7989 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: 8 jobs, last J-20261210-1314..28ee1b | **yes**: every recorded run was an iPhone 18 Pro |
| T-8133 | 2026-12-10 | asked for a 17e; the tick names no model | iPhone 18 Pro: 4 jobs, last J-20261210-2114..54803d | **yes**: every recorded run was an iPhone 18 Pro |
| T-8089 | 2026-12-11 | asked for a 17e; the tick names no model | iPhone 18 Pro: 9 jobs, last J-20261211-0416..4734c5 | **yes**: every recorded run was an iPhone 18 Pro |
| T-8084 | 2026-12-11 | says: ...in: The editor notes now say truthfully where the copy-from-chat test ran (the MacBook's Simulator, not the iPhone 17e) and that only the build check, not a test, confirms release builds have no Copy Conversation. | iPhone 18 Pro: 6 jobs, last J-20261211-1435..353165 | **yes**: every recorded run was an iPhone 18 Pro |
| T-7448 | 2026-12-14 | asked for a 17e; the tick names no model | iPhone 18 Pro: 3 jobs, last J-20261205-2313..487914 | **yes**: every recorded run was an iPhone 18 Pro |
| T-7809 | 2026-12-15 | asked for a 17e; the tick names no model | iPhone 18 Pro: 2 jobs, last J-20261214-2106..16a69d | **yes**: every recorded run was an iPhone 18 Pro |
| T-7447 | 2026-12-15 | asked for a 17e; the tick names no model | iPhone 18 Pro: 1 job, last J-20261214-2157..1020b1 | **yes**: every recorded run was an iPhone 18 Pro |
| T-9932 | 2026-12-16 | asked for a 17e; the tick names no model | iPhone 18 Pro: 4 jobs, last J-20261215-1928..00c722 | **yes**: every recorded run was an iPhone 18 Pro |
| T-8791 | 2026-12-20 | asked for a 17e; the tick names no model | iPhone 18 Pro: 2 jobs, last J-20261213-1953..58d664 | **yes**: every recorded run was an iPhone 18 Pro |
| T-8025 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: 10 jobs, last J-20261211-2132..320e56 | **yes**: every recorded run was an iPhone 18 Pro |
| T-7993 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: 3 jobs, last J-20261213-1430..31accb | **yes**: every recorded run was an iPhone 18 Pro |
| T-8244 | 2026-12-22 | says: Only left: see a gauge added and its value chosen on the iPhone 17e Simulator. | iPhone 18 Pro: 3 jobs, last J-20261213-0900..521d91 | **yes**: its own record says this look is still to come |
| T-8029 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: 2 jobs, last J-20261221-0736..55d949 | **yes**: every recorded run was an iPhone 18 Pro |
| T-7003 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: 23 jobs, last J-20261207-1548..2595e7 | **yes**: every recorded run was an iPhone 18 Pro |
| T-8028 | 2026-12-22 | says: Only left: see an arrow turned to a bound angle on the iPhone 17e Simulator. | iPhone 18 Pro: 1 job, last J-20261213-0142..435ea7 | **yes**: its own record says this look is still to come |
| T-8549 | 2026-12-22 | says: Only left: tap a headline on the iPhone 17e Simulator and see its web page open. | iPhone 18 Pro: 3 jobs, last J-20261213-1314..0008a4 | **yes**: its own record says this look is still to come |
| T-8657 | 2026-12-22 | says: Its one owed look on the iPhone 17e Simulator is part of T-10428, which fixes what the first look found. | iPhone 18 Pro: 6 jobs, last J-20261214-0035..48a24a | **yes**: its own record says this look is still to come |
| T-8658 | 2026-12-22 | says: Check left: each action on a selected widget seen on the iPhone 17e Simulator, light and dark (frames 09 and 10), and the page-turn delay read. | iPhone 18 Pro: 12 jobs, last J-20261214-1235..46eaad | **yes**: its own record says this look is still to come |
| T-10458 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: 5 jobs, last J-20261221-0812..365ac0 | **yes**: every recorded run was an iPhone 18 Pro |
| T-8852 | 2026-12-22 | says: Check left: Try it on a Shortcut tile seen on the iPhone 17e Simulator (frame 18). | iPhone 18 Pro: 4 jobs, last J-20261214-1745..114298 | **yes**: its own record says this look is still to come |
| T-8550 | 2026-12-22 | says: Only left: see a to-do row tick and strike through on the iPhone 17e Simulator. | iPhone 18 Pro: 2 jobs, last J-20261213-1230..438efd | **yes**: its own record says this look is still to come |
| T-8551 | 2026-12-22 | says: Only left: see a picture a data function returns, on the iPhone 17e Simulator. | iPhone 18 Pro: 2 jobs, last J-20261213-1141..30bdb4 | **yes**: its own record says this look is still to come |
| T-8552 | 2026-12-22 | says: Only left: see a Button pass a value its function shows, on the iPhone 17e Simulator. | iPhone 18 Pro: 2 jobs, last J-20261213-1119..42fa2e | **yes**: its own record says this look is still to come |
| T-8786 | 2026-12-22 | says: Only left: see a water tally fill on a tap on the iPhone 17e Simulator. | iPhone 18 Pro: 2 jobs, last J-20261213-2016..243963 | **yes**: its own record says this look is still to come |
| T-8787 | 2026-12-22 | says: Only left: see a Board with a wide first column on the iPhone 17e Simulator. | iPhone 18 Pro: 1 job, last J-20261213-1849..217083 | **yes**: its own record says this look is still to come |
| T-8788 | 2026-12-22 | says: Only left: see the next calendar event on a widget on the iPhone 17e Simulator. | iPhone 18 Pro: 4 jobs, last J-20261214-0543..4577c4 | **yes**: its own record says this look is still to come |
| T-8789 | 2026-12-22 | says: Only left: see a shared list take a typed item on the iPhone 17e Simulator. | iPhone 18 Pro: 5 jobs, last J-20261213-2340..118700 | **yes**: its own record says this look is still to come |
| T-8790 | 2026-12-22 | says: Only left: see a smooth looping Pattern on the iPhone 17e Simulator. | iPhone 18 Pro: 2 jobs, last J-20261213-2037..2098ad | **yes**: its own record says this look is still to come |
| T-7471 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: 10 jobs, last J-20261208-1934..58b8cc | **yes**: every recorded run was an iPhone 18 Pro |
| T-7520 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: 4 jobs, last J-20261212-2301..0409d7 | **yes**: every recorded run was an iPhone 18 Pro |
| T-5843 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: 10 jobs, last J-20261208-1434..1784ce | **yes**: every recorded run was an iPhone 18 Pro |
| T-5911 | 2026-12-22 | says: Check left: on the iPhone 17e Simulator, a Shortcut and a saved-key widget still work after a project made in the old format is moved. | iPhone 18 Pro: 16 jobs, last J-20261128-2251..03437f | **yes**: its own record says this look is still to come |
| T-6889 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: 4 jobs, last J-20261208-1545..05a640 | **yes**: every recorded run was an iPhone 18 Pro |
| T-6961 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: 1 job, last J-20261213-1858..55d1d6 | **yes**: every recorded run was an iPhone 18 Pro |
| T-8104 | 2026-12-22 | says: Left: its UI test on the iPhone 17e (pick, relaunch, replace, remove), which has never passed; | iPhone 18 Pro: 3 jobs, last J-20261210-1249..2208fc | **yes**: its own record says this look is still to come |
| T-7105 | 2026-12-22 | asked for a 17e; the tick names no model | iPhone 18 Pro: 6 jobs, last J-20261204-0610..54fa3a | **yes**: every recorded run was an iPhone 18 Pro |
| T-7106 | 2026-12-22 | says: Left: the look on the iPhone 17e. | iPhone 18 Pro: 1 job, last J-20261204-2303..54c811 | **yes**: its own record says this look is still to come |
| T-7107 | 2026-12-22 | says: Left: someone looks at the three pictures on the iPhone 17e. | iPhone 18 Pro: 6 jobs, last J-20261204-0649..38584b | **yes**: its own record says this look is still to come |
| T-7108 | 2026-12-22 | says: Left: one run on the iPhone 17e; | iPhone 18 Pro: 6 jobs, last J-20261204-2204..02f4aa | **yes**: its own record says this look is still to come |
| T-7148 | 2026-12-22 | says: Left: a Run Python control seen running its function on the iPhone 17e, iOS 18 to 26, and controls.md corrected, which still says nothing is built. | iPhone 18 Pro: 8 jobs, last J-20261213-2343..3079ed | **yes**: its own record says this look is still to come |
| T-7410 | 2026-12-22 | says: Left: someone looks at the pictures on the iPhone 17e. | iPhone 18 Pro: 2 jobs, last J-20261205-2136..5414cc | **yes**: its own record says this look is still to come |
| T-12034 | 2026-12-23 | asked for a 17e; the tick names no model | iPhone 18 Pro: 2 jobs, last J-20261223-0132..50fd2d | **yes**: every recorded run was an iPhone 18 Pro |
| T-6827 | 2026-12-24 | asked for a 17e; the tick names no model | iPhone 18 Pro: 1 job, last J-20261224-1723..432f8b | **yes**: every recorded run was an iPhone 18 Pro |
| T-12850 | 2026-12-25 | asked for a 17e; the tick names no model | iPhone 18 Pro: 2 jobs, last J-20261225-0103..12357a | **yes**: every recorded run was an iPhone 18 Pro |
| T-12849 | 2026-12-25 | asked for a 17e; the tick names no model | iPhone 18 Pro: 2 jobs, last J-20261225-0331..40e37d | **yes**: every recorded run was an iPhone 18 Pro |
| T-11691 | 2026-12-26 | asked for a 17e; the tick names no model | iPhone 18 Pro: 3 jobs, last J-20261222-0923..33ad85 | **yes**: every recorded run was an iPhone 18 Pro |
| T-12340 | 2026-12-26 | says: The study's design has not been made again in the Builder on the iPhone 17e Simulator: screens not looked at yet. | iPhone 18 Pro: 1 job, last J-20261225-0042..458353 | **yes**: its own record says this look is still to come |
| T-12348 | 2026-12-26 | asked for a 17e; the tick names no model | iPhone 18 Pro: 1 job, last J-20261226-0242..58b2e9 | **yes**: every recorded run was an iPhone 18 Pro |
| T-12851 | 2026-12-26 | asked for a 17e; the tick names no model | iPhone 18 Pro: 4 jobs, last J-20261225-0716..313d97 | **yes**: every recorded run was an iPhone 18 Pro |
| T-4476 | 2026-12-26 | says: Screens not looked at yet on the iPhone 17e Simulator for this line. | iPhone 18 Pro: 38 jobs, last J-20261201-0902..231df6 | **yes**: its own record says this look is still to come |
| T-10011 | 2026-12-26 | asked for a 17e; the tick names no model | iPhone 18 Pro: 1 job, last J-20261216-1220..209681 | **yes**: every recorded run was an iPhone 18 Pro |
| T-12978 | 2026-12-26 | asked for a 17e; the tick names no model | iPhone 18 Pro: 6 jobs, last J-20261225-2109..21c711 | **yes**: every recorded run was an iPhone 18 Pro |
| T-13119 | 2026-12-26 | says: Screens not looked at yet: the Patterns page, iPhone 17e, light and dark. | iPhone 18 Pro: 2 jobs, last J-20261225-2124..52738f | **yes**: its own record says this look is still to come |
| T-12673 | 2026-12-26 | asked for a 17e; the tick names no model | iPhone 18 Pro: 7 jobs, last J-20261225-1831..06c0d5 | **yes**: every recorded run was an iPhone 18 Pro |
| T-4191 | 2026-12-26 | asked for a 17e; the tick names no model | iPhone 18 Pro: 7 jobs, last J-20261221-0841..28a363 | **yes**: every recorded run was an iPhone 18 Pro |
| T-4203 | 2026-12-27 | says: the iPhone 17e was not run. | iPhone 18 Pro: 1 job, last J-20261227-1649..19a424 | **yes**: its own record says this look is still to come |
| T-12386 | 2026-12-28 | asked for a 17e; the tick names no model | iPhone 18 Pro: 12 jobs, last J-20261229-0002..527283 | **yes**: every recorded run was an iPhone 18 Pro |
| T-12942 | 2026-12-27 | asked for a 17e; the tick names no model | iPhone 18 Pro: 2 jobs, last J-20261227-1014..491692 | **yes**: every recorded run was an iPhone 18 Pro |
| T-12928 | 2026-12-28 | asked for a 17e; the tick names no model | iPhone 18 Pro: 9 jobs, last J-20261228-0454..50d486 | **yes**: every recorded run was an iPhone 18 Pro |
| T-13208 | 2026-12-28 | asked for a 17e; the tick names no model | iPhone 18 Pro: 10 jobs, last J-20261228-0307..44f5d7 | **yes**: every recorded run was an iPhone 18 Pro |
| T-13562 | 2026-12-27 | asked for a 17e; the tick names no model | iPhone 18 Pro: 8 jobs, last J-20261227-1623..4993dd | **yes**: every recorded run was an iPhone 18 Pro |
| T-14042 | 2026-12-29 | says: The line first named the iPhone 17e; | iPhone 18 Pro: 4 jobs, last J-20261228-2235..09091f | **yes**: every recorded run was an iPhone 18 Pro |
| T-14036 | 2026-12-29 | says: Seen on the iPhone 18 Pro Simulator only, not yet on the 17e, an iPad or a real iPhone; | iPhone 18 Pro: 5 jobs, last J-20261228-2349..57817f | **yes**: its own record says this look is still to come |
| T-11779 | 2026-12-29 | asked for a 17e; the tick names no model | iPhone 18 Pro: 1 job, last J-20261229-0730..079fe8 | **yes**: every recorded run was an iPhone 18 Pro |
| T-14135 | 2026-12-28 | asked for a 17e; the tick names no model | iPhone 18 Pro: 7 jobs, last J-20261228-1807..517982 | **yes**: every recorded run was an iPhone 18 Pro |
| T-14140 | 2026-12-28 | asked for a 17e; the tick names no model | iPhone 18 Pro: 7 jobs, last J-20261228-1451..42ac1e | **yes**: every recorded run was an iPhone 18 Pro |
| T-13112 | 2026-12-29 | asked for a 17e; the tick names no model | iPhone 18 Pro: 4 jobs, last J-20261229-1632..0400ea | **yes**: every recorded run was an iPhone 18 Pro |

</div>


## 5. The rest: no job named (178)

For these no record shows a 17e claim resting on an 18 Pro. "Unknown" means nothing recorded says which model it was.

- **yes**, the record says 17e (18): T-8030, T-8027, T-8026, T-8413, T-8414, T-8417, T-8419, T-8420, T-7997, T-8106, T-8108, T-11473, T-12339, T-12341, T-12343, T-12347, T-12342, T-12344.

- **no**, the record says 17e (36): T-0312, T-0418, T-0586, T-0604, T-0610, T-0612, T-0585, T-1068, T-1266, T-4597, T-4697, T-6432, T-7136, T-6717, T-0447, T-7446, T-7711, T-4190, T-7828, T-7563, T-7878, T-7479, T-8111, T-7465, T-4468, T-10481, T-6741, T-7351, T-7718, T-8031, T-12539, T-12657, T-4187, T-8655, T-13590, T-14726.

- **no**, a 17e was asked for, the tick names no model (17): T-4707, T-5939, T-4708, T-4709, T-4710, T-4688, T-6819, T-5952, T-7211, T-6323, T-7459, T-4673, T-8257, T-7734, T-4704, T-6859, T-9181.

- **unknown**, the record says 17e (18): T-0057, T-0114, T-1282, T-1716, T-1693, T-2062, T-0622, T-4661, T-5498, T-3792, T-7084, T-8247, T-7907, T-8124, T-7109, T-8563, T-5708, T-13210.

- **unknown**, a 17e was asked for, the tick names no model (89): T-4692, T-4662, T-4681, T-5815, T-5942, T-6694, T-6084, T-7439, T-7067, T-7102, T-7536, T-7545, T-6731, T-7537, T-7538, T-6891, T-6729, T-7541, T-7542, T-7906, T-7935, T-7931, T-7910, T-7519, T-7812, T-8088, T-7839, T-7923, T-10428, T-10416, T-8415, T-8418, T-7908, T-7927, T-7811, T-7848, T-6081, T-7004, T-6718, T-6736, T-6738, T-6830, T-7688, T-8113, T-8455, T-8479, T-8765, T-6808, T-7791, T-4494, T-5500, T-4705, T-4712, T-8107, T-7598, T-9847, T-10626, T-7939, T-12338, T-12703, T-12346, T-12692, T-9422, T-11548, T-9863, T-12842, T-12844, T-13141, T-11474, T-11475, T-12810, T-12881, T-13000, T-13206, T-12677, T-12678, T-12679, T-12680, T-12681, T-12682, T-4181, T-4183, T-5795, T-12676, T-8777, T-12740, T-7123, T-12926, T-8763.

## 6. Open lines (196 name a 17e)

An open line's look is still to come, so nothing is ticked wrongly here. These matter only because a MacBook run already made for them can't count as that look.

- **T-8083** says "105 of 110 unit and screen tests green on the iPhone 17e (J-20261226-0550-land-chk-a5ab71-5-19ad39)". That job ran on an **iPhone 18 Pro** (iOS 27.2, slot 4) and ended failed. A 17e look is still owed; its Mac mini runs of 12-28 are recorded without a model: unknown.
- **T-12794**: its notes already say the MacBook runs were an 18 Pro and the 17e look is owed.
- **T-14744**: its newest job (J-20261229-2045-land-chk-a5ab71-3-373692) is the first on the MacBook on a Simulator made for the model named, an iPhone SE (3rd generation), after T-11916 and `--exact-model`. That is a small screen, not a 17e.
- MacBook runs so far on an 18 Pro (or, before 11-28, unknown), so not a 17e look (27): T-12350, T-11805, T-11482, T-8248, T-6890, T-8943, T-8908, T-8656, T-7996, T-4186, T-4192, T-0556, T-4477, T-4193, T-6714, T-11999, T-10582, T-7552, T-7453, T-9933, T-11892, T-10514, T-7998, T-13207, T-13214, T-13226, T-13565.

## Can T-11916 be ticked?

Its "Done when": *test: tests/xc_device_asked_test.py, a MacBook run asked for on another model prints both models, and one marked as needing its model never runs on another.*

- The test file is on main (51051ad70d2, 9daa09f6967) and passes: 52 checks, 0 failures, run 2026-12-29 on main's own files at cb4a955b12d (T-14665's branch adds 7 more checks to it, also green).
- "Prints both models": covered in it, and on main in `tools/xc_route.py`.
- "Never runs on another": covered in it; `--exact-model` makes a Simulator of that model on the MacBook or keeps the run on the Mac mini.
- The listing the line also asks for is this file.

**Yes, it can be ticked as true** once this list is filed. The looks still owed are not part of its "Done when"; they need a line of their own if someone wants them made.
{% endraw %}

</div>
