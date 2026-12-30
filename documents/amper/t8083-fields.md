---
layout: "default"
title: "Every field in the app, and whether what is typed stays above the keyboard"
section: "documents"
description: "T-8083, Idris, 2026-12-25, measured again on 12-27, 12-28 and 12-30. Read at 4749287f67. The question for each field: with the keyboard up, is the field (for one that takes several lines, the line with the caret) in\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/t8083-fields.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/reviews/t8083-fields.md</code></span></div><h1>Every field in the app, and whether what is typed stays above the keyboard</h1><div class="byline"><span>By Idris, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-8083, Idris, 2026-12-25, measured again on 12-27, 12-28 and 12-30. Read at 4749287f67. The question for each field: with the keyboard up, is the field
(for one that takes several lines, the line with the caret) in sight, between what is fixed at the top of the page and the
keys?

**Run**: `FieldsOverKeyboardUITests` tapped into it, typed, and measured it. **Read**: only its code was read; nothing was
measured. A field read is not a field tested.

**On the iPhone 18 Pro, 12-27, 9:02 PM ET**, the MacBook runner's Simulator (402 x 874), job
J-20261227-2102-land-chk-a5ab71-6-50e61e: **all twelve measured fields are in sight, with the keyboard up**, each at the first try. The tables
give each one's top and bottom, and the open room, in points. A Note's words were measured too, at the usual and the largest text.

Two of the twelve were not shown in the run of 6:23 PM (J-20261227-1820-land-chk-a5ab71-3-1400f2), and why is found:

- **A Shape's label** touched the keys with its lower edge (512 to 546, the room ending at 546). The row "Kind from", which had not been there that
  morning, pushed it one row down, and iOS brings a field only as far as the edge of the keys. While a field of the list is typed in,
  the list now ends 12 points higher (`BuilderTryFoot`). With that room there all the time instead, a run (J-20261227-1953-land-chk-a5ab71-1-4718a0)
  had one test hang twice on a new widget. With the room there only while typing, the same test passed in the 9:02 PM run; what hung was not traced.
- **A Chart's label** was read with no keyboard up. The app didn't put the keys away: in a run that recorded each change of
  focus, the Simulator's keyboard lost its connection and iOS took the focus from the field. The test calls a field with no keyboard
  not seen. If the keys go, it says so, taps the field once more and measures again; the 9:02 PM run didn't need it.

An earlier run that day had all twelve in sight too (e0a4d86e02, job J-20261227-1054-land-chk-a5ab71-2-211f6c). The run
of 12-26 (J-20261226-0550-land-chk-a5ab71-5-19ad39), which this page had called a 17e, was on an 18 Pro too: nine were in sight,
and a Text's words with the preview kept open by hand were hidden (570 to 656, with the room ending at 546). The preview now
gives way there as well, and the words are seen. Where the table says "mended", the code is changed and that field has not been seen.

**On the iPhone 17e, 12-28**, the Mac mini's Simulator (390 x 844), log `ops/runs/xcodebuild-20261228-053501.log`, in the app as main had it at
ce1f5c1811: **eight of the twelve were measured, and all eight are in sight**. A Note's words are too, at the usual and the largest text.
The other four were not reached. The Mac was slow, and two tests were cut off at their limit of 10 minutes while still typing.
They may take 20 now. With that, both passed on the MacBook runner's iPhone 18 Pro Simulator the same morning, all their fields in sight
(job J-20261228-0654-land-chk-a5ab71-3-242282); there they took five minutes and three.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:578px" markdown="1">

| Field, iPhone 17e | Field, top to bottom | Open room |
|---|---|---|
| Image: address | 303 to 337 | 228 to 543 |
| Image: description | 303 to 337 | 228 to 516 |
| A place's name on Setup | 236 to 258 | 163 to 516 |
| Text: its words, several lines | 406 to 492 | 208 to 516 |
| New project's name | 168 to 190 | 117 to 516 |
| Connect's data file name | 427 to 449 | 117 to 516 |
| New file in Code | 275 to 310 | 0 to 516 |
| Gallery's search | 47 to 91 | 0 to 516 |
| Button: label, 12-30 | 291 to 325 | 229 to 516 |
| Shape: label, 12-30 | 419 to 453 | 228 to 516 |
| Chart: label, 12-30 | 293 to 327 | 228 to 516 |
| Text: its words with the preview kept open by hand, 12-30 | 269 to 356 | 228 to 516 |

</div>


The last four are from the MacBook runner's iPhone 17e Simulator (iOS 27.2, job J-20261230-0159-land-chk-a5ab71-2-0192a8). With
them all twelve are in sight on the 17e. No field is measured on the iPhone SE.

**How much code shows while you type**, 12-28, the MacBook runner's iPhone 18 Pro Simulator (402 x 874), `CodeLinesUITests`, job
J-20261228-1556-land-chk-a5ab71-1-34f0a9: 17 whole lines with the keyboard away and 10 with it up, then 9 once "Tap the
checkmark to save your changes." shows over the code, as it does until a person's first save. One line is 22 points high. No console was
open. On the iPhone 17e, 12-30 (the job above): 16, 9 and 8; the app of 26 December, before the change, showed 9 and 7 there (job
J-20261230-0909-land-chk-a5ab71-3-59b0d8). On the iPhone SE (3rd generation, 375 x 667), 12-30, job
J-20261230-0737-land-chk-a5ab71-5-416986: 11, 6 and 5.

## The fields at risk: under the Builder's fixed preview

The widget's preview, its tools and its handle stay put over the list of settings. A field in that list is moved above the
keys by the system, but only into the room the preview leaves. So the preview folds to one line while a field of the list
has the keyboard. It learns that from the field itself (`BuilderFieldTyping`), and a field that doesn't say so leaves it
standing.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The fields at risk: under the Builder&#x27;s fixed preview, scrolls sideways" style="--tw:1038px" markdown="1">

| Field | Where | Said so before | How it was checked |
|---|---|---|---|
| Image: address | BuilderImageSection 385 | no | In sight, 342 to 376 of 223 to 573 |
| Image: description | BuilderImageSection 411 | no | In sight, 329 to 363 of 223 to 546 |
| Button: label | BuilderPalette 275 | no | In sight, 331 to 365 of 237 to 546 |
| Shape: label | BuilderShapeSection 331 | no | In sight, 463 to 497 of 223 to 546 |
| Chart: label | BuilderChartSection 133 | no | In sight, 331 to 365 of 223 to 546 |
| A place's name on Setup | SettingsPage 1038 | no | In sight, 286 to 308 of 178 to 546 |
| Text: its words, several lines | BuilderLayerRow 819 | yes | In sight, 436 to 522 of 223 to 546 |
| Text: the same, preview kept by hand | BuilderLayerRow 819 | kept on purpose | In sight, 305 to 391 of 237 to 546 (hidden on 12-26, mended since) |
| Note: its words, with a value | BuilderLayerRow | yes | In sight, 436 to 522 of 233 to 546; at the largest text the caret's line is, 522 its foot |
| Button: key, limit and value of a rule's action | BuilderRulesActions 147, 166, 183 | no | Read; mended with the others |
| Button: words to copy, shortcut, address, a state's words | BuilderStateLooks 52, 132, 141, 304 | no | Read; mended with the others |
| Button: a function's names and values | BuilderButtonArgsSection 52, 59 | no | Read; mended with the others |
| Button: score's board and key | BuilderPostScore 118, 135 | no | Read; mended with the others |
| Button: match's game | BuilderMatchActions 124 | no | Read; mended with the others |
| Button: value saved to a shared box | BuilderSharedViews 190 | no | Read; mended with the others |
| Pattern: label | BuilderPatternSection 430 | no | Read; mended with the others |
| Chart: goal, a number, a form's settings | BuilderChartSection 74, 180, 330 | no | Read; mended with the others |
| Chart: a series' field and name | BuilderChartSeriesSection 502, 535 | no | Read; mended with the others |
| Gauge: its numbers | BuilderGaugeSection 229 | no | Read; mended with the others |
| Board: its cells | BuilderBoard 519 | no | Read; mended with the others |
| List: words when empty, a typed field | BuilderListBlock 317, 452 | no | Read; mended with the others |
| Shown only when: the words | BuilderBindings 257 | no | Read; mended with the others |
| A layer's name, suffix, unit | BuilderLayerRow 757, 1168, 1240 | yes | Read |
| A style's number, a layer's link | BuilderStylePanel 315, 1160 | yes | Read |
| Which rows a list shows | BuilderListWhich 1435 | yes | Read |
| A control's fields | BuilderControl 303 | yes | Read |
| A setting's words on Setup | SettingsPage 964 | yes | Read |
| A page part's title on Setup | BuilderPartSetup 158 | yes | Read |

</div>


## Fields on a page of fixed parts


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Fields on a page of fixed parts, scrolls sideways" style="--tw:1220px" markdown="1">

| Field | Where | What keeps it in sight | How it was checked |
|---|---|---|---|
| Edit with AI: the message, 1 to 6 lines | AIEditChatView 377 | At the foot of a column the system shortens for the keys; Done beside it hides them | In sight with Done, over Code and over a script, iPhone 18 Pro, 12-27 (two tests of `AIEditResumeUITests`); Done put the keys away over a script |
| Rename a function | BuilderRenameSheet 229 | At the top of a full-height sheet, over a scrolling list; Rename is pinned below | Read |
| A function's inputs, 1 to 4 lines | BuilderFunctionScreen 684 | Another worker's file in this step | Read, not judged |
| The console's typed line (`>>>`) | ReplBar 27 | At the foot of the console's sheet, over the keys | It could be tapped with the keyboard up, iPhone 18 Pro, 12-27 (`testT8083TheConsoleIsASheetOverTheCode`, job J-20261227-1820-land-chk-a5ab71-3-1400f2) |
| The code editor and its key row | ConsoleEditor 18, RunestoneEngine 363 | A text view that insets itself; the key row is part of the keyboard | Read; `ConsoleEditorUITests` covers it; not run here |
| A widget's code after Edit Code | BuilderDesignEdit 244, 304 | A text view at the end of a column the system shortens | Read |

</div>


## Fields on pages the system moves

A Form, a List and a ScrollView bring the field with the keyboard into the room that is left, in a sheet too. An alert stands
above the keys. A search field is at the top of its page, or on the keys.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Fields on pages the system moves, scrolls sideways" style="--tw:802px" markdown="1">

| Kind | Fields | How it was checked |
|---|---|---|
| List | New project's name (NewProjectSheet 85) | In sight, 182 to 204 of 132 to 546 |
| List | The search among a layout's widgets (LayoutAddSheet 219), an action's setting (WidgetActionSetting 943), a point of a shape (BuilderShapePointsSheet 508), Claude's key (AIEditView 314) | Read |
| Form, in a half-height sheet | Connect's data file name (BuilderConnectData 654) | In sight, 442 to 464 of 132 to 546 |
| Form | Connect's values (BuilderConnectData 930), a theme's name (ThemeMaker 57), a launcher's name, link and shortcut (LauncherEditor 519, 655, 668), a layout's usage (LayoutUsageView 390, 481, 492), a place in a layout (LayoutAddSheet 458), a shared type (SharedTypeSheet 49), Ask on the device (PromptDesk 1364, 1366, 1374), a widget setting's fields (BuilderSettingPage 524, 630, 748, 861), an item's fields (SettingsPage 1273) | Read |
| ScrollView, in a sheet | A shared box's name and fields (BuilderSharedViews 28, 97) | Read |
| Alert | New file in Code (BuilderProjectFiles 560) | In sight, 297 to 332 of 0 to 546 |
| Alert | ProjectsView 170, 1009, 1014; ProjectBrowser 455; LayoutsTab 382; EditorThemePicker 90; ProjectIconSets 198; BuilderParts 933 | Read |
| Search | Gallery (GalleryView 433) | In sight, 62 to 106 of 0 to 546 |
| Search | LauncherEditor 875; LayoutAppSearchList 85; ProjectBrowser 1130; PromptDesk 1188; LayoutsTab 413; PlacePicker 135; BuilderLayerRow 996; BuilderLayerDataFiles 728 | Read |

</div>


## Fields that came to the app after this list was read

The lists above were read on 25 December (4749287f67). On 28 December the app's code (dff164d72b) was compared with that. These
fields are new. **None was measured in this task's runs**; each was only read. Two pages of fields in the lists above are gone since:
BuilderFunctionScreen and LayoutUsageView.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Fields that came to the app after this list was read, scrolls sideways" style="--tw:923px" markdown="1">

| Field | Where | What keeps it in sight |
|---|---|---|
| A function's values, over its code | BuilderCodeFunctionBar 239 | A scrolling list; the field says it is being typed in |
| Follow: a range's numbers | BuilderFollowPanel 558 | The same |
| Follow, in a layer's row: its numbers | BuilderFollowRow 389 | The Builder's list, whose preview folds: the field says it is being typed in |
| New Formula: its name and its line | BuilderFormulaSheet 136, 211 | A scrolling sheet. `BuilderFormulaUITests` checks that the answer stays above the keys; not run here |
| Widget from a web address: address, titles, name, credit | BuilderWebDataForm 122, 383, 418, 432 | A scrolling sheet |
| A linked layer's name | BuilderLinkedPanel 947, 989 | An alert |
| A layout's name | LayoutPageActions 157 | An alert |
| A widget's page: a new page's name, and the search | PageChoice 227, 219 | An alert; the search is at the top of its page |
| A replaced widget: its name and shortcut | LayoutReplaceSheet 79, 88 | A Form |
| Report a problem: what happened | TestReportSheet 296 | A List |
| Gallery's sentence: the word typed (test builds only) | ShowcaseSentence 494 | At the foot of a column the system shortens for the keys |

</div>


Text views that take no typing, so no keyboard: ConsoleTextView 15, ProjectsView 1495, AIEditChatView 759, BuilderLockedFile
149, BuilderLayerDataFiles 346.
{% endraw %}

</div>
