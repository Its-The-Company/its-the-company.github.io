---
layout: "default"
title: "Review of the plan (T-12770)"
section: "documents"
description: "By a review engineer, December 24, 2026. &quot;Read&quot; means read in the code. Only a List&#x27;s updates were measured, on the Mac."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/review-plan.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-widget-from-layers/review-plan.md</code></span></div><h1>Review of the plan (T-12770)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
By a review engineer, December 24, 2026. "Read" means read in the code. Only a List's updates were measured, on the Mac.

**Verdict: buildable after the changes below, not as it stands.** Tasks 3, 9 and 12 change most.

## What breaks the design

1. **A saved value can't be written "at the day's end".** Nothing runs at midnight (T-9934's design), and only a tap changes a saved value (read, `bound.py`). Close the day at the next tap, work it out at every read, in Python and Swift, and use T-9934's midnight update.
2. **After Which rows, a tap can reach the wrong row.** A row's button sends its place in the shown list (`blocks/list.py:173`). Send its place in the data.
3. **A row's tick can move to another row.** Saved values go by the row's name, and a second "Harbour" becomes "Harbour#2" by order. Hide the first and the second takes its tick. Name the rows before the test.
4. **A moving List keeps far fewer than 1,440 updates.** Measured, every row changing each time, four layers a row: 3 rows kept 164, 6 kept 83, 10 kept 49, 20 kept 24. The 4 MiB held in memory stops it (`_time.py:50`). iOS is then asked for a new run at the last one kept. A boat list usually fits a day; 10 rows changing each minute last under an hour.
5. **Times.** `ui.date()` refuses a time with no zone, so "7:40 means today" is new work. "Starts before now, ends after now" fails for 10 PM to 6 AM. After the last boat the List is empty until midnight.
6. **Weekday forms differ:** Now gives 4, Calendar "MON". Name the form "Today's weekday" compares.
7. **A new one each day** jumps when a row is added, or when a test changes the count. "No repeat" then fails.
8. **An older app refuses the whole design** as "a setting the Builder can't use" (`design.py:154`).
9. **The Gallery refuses each new setting and data row** until `community.py` classifies it (`:215`).

## False or out of date

- **Paste doesn't exist** (page line 127, picture 09). The Builder copies no layers (`BuilderMoves.swift:26`).
- **"1,440 updates in 512 KiB"** (general-things.md lines 21, 42). The updates' <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> is 480 KiB (`pywidget_ui/__init__.py:2550`); 0.8 seconds (`:2559`) and 4 MiB in memory also stop it.
- **"Its own ticks are five minutes apart"** is true only of a Display's tick (`:2553`), not of planned values.
- **Picture 10, "From 0° to 360°".** The code allows -720 to 720 (`BuilderShapeSection.swift:91`).
- **Picture 08's Today row.** Value's line is "One value, its format, unit…" (`BuilderAddPopover.swift:94`).
- **32 KiB for one saved value** is right, but all of a widget's share 64 KiB (`WidgetStateCommit.swift:186`).

`count.py`, run again, matches the page's totals.

## The table

- **3, 6:** `block_list.py` only re-exports; the code is `blocks/list.py`.
- **3, 5, 6, 12:** add `design.py`, `BuilderDesignReader.swift`, `community.py` and its test.
- **4, 10, 11, 13, 14:** add `community.py`.
- **3:** add `_time.py`, `pywidget_ui/__init__.py` and `bound.py`; a List isn't told the time today. Also test a tap after a row leaves, a full large List and a row across midnight.
- **5:** M, not S. Also `pywidget_ui`, `TreeView.swift`, `TreeRules.swift`, `BuilderLayerRow.swift`.
- **1:** add `BuilderAccentToggle.swift`, `compiler.py`.
- **8:** say what "the next value" is outside a List. Add `BuilderCanvasModel.swift`.
- **9:** finished pieces are in `ready.py:691`, not `catalog.py`. It needs 10 (Forecast), 12 (Day dots) and T-9934 (Tick row), so it moves after them.
- **10:** add a new data row; changing Weather colours breaks shared projects that hold it.
- **11:** its join with remembered days needs 12.
- **12:** add the saved-value Swift files in `ios/Shared/` and `bound.py`.
- **13:** a sample stops at 64 KiB and a Setup value at 32 KiB, so 1,000 rows may not fit. The Gallery refuses Images.
- **15:** names no files; also waits for T-11891 and T-11892.
- **No task for 14 of the 33 new faults:** 2, 3, 8 to 12, 14, 17, 18, 23, 26, 28, 29. Fault 2 is drawn in picture 10.

## Faults: 12 of 12 held (read)

3, 4, 13, 15, 17, 20, 24, 26, 29, 32, 37, 41, drawn at random. The <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> 29 cites wasn't checked.

## Steps: 3 of 3 within 3, none exact

Next event: theirs 55, mine 57. Days since: 40, 43. Month calendar: 87, 84.

Mine use the survey's designs and [`steps.md`](steps.html)'s costs. It lists no actions, so counts can't be compared. My Days since leaves out two Setup fields (8 more). It is marked "no function", but its tap saves a time, which no ready-made action does (`blocks/button.py:25`).

## Not checked

Phone behaviour, other tasks' sizes, the board, and the 28 planned things' designs.
{% endraw %}

</div>
