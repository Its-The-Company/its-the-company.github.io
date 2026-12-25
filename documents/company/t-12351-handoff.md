---
layout: "default"
title: "T-12351, &quot;Say when a List hides rows&quot;: handoff"
section: "documents"
description: "Pernille, 12-25. The first part (the words in the List&#x27;s options) is on main. This note is about the second part."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12351-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12351-handoff.md</code></span></div><h1>T-12351, "Say when a List hides rows": handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 12-25. The first part (the words in the List's options) is on main. This note is about the second part.

**The diff below has never been compiled as part of the app, and none of its tests has run.** No Xcode run had started
when this was written. What was checked without Xcode is listed at the end.

## Done, not committed

The work is in the worktree `/Volumes/Company SSD/company-sessions/a5` (branch personal/a5, on 30e569a7d5), and as a patch
in `/Volumes/SANDISK SSD/company-scratch/T-12351-pernille/work.patch` (all four files, the new one too; it applies to
30e569a7d5 with `git apply`).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Done, not committed, scrolls sideways" style="--tw:640px" markdown="1">

| File | State |
| --- | --- |
| `pywidget/ios/App/Builder/BuilderListBlock.swift` | A fix: the counts now follow Which rows (T-12794). Before, a List that chooses its rows could say a false "3 of 7 rows". The Debug-only seed `PW_SEED_LIST` can also take a whole design as JSON. |
| the same file, after Idris's reading (10:26 AM) | In a List inside a List, a test's value is read from the row's own field first, then the widget's. A value that changes by itself (steps with a time each) is counted at the step of the moment, not by its steps; that fault was already on main. |
| `pywidget/ios/Tests/BuilderListBlockTests.swift` | Two new tests, `testAListThatChoosesItsRowsCountsThoseThatPass` and `testAValueThatChangesByItselfCountsTheStepOfTheMoment`. |
| `pywidget/ios/UITests/BuilderListHiddenRowsSeenUITests.swift` | New. The study's ten-bars (Medium) and ten-table (Large), without the row count each had set by hand. |
| `documents/app/builder-blocks.md` | A new section, "A List says when a size leaves rows out". It describes the fix, so it lands with the code and not before. |

</div>


## Owed

1. One green run, from the worktree's root (`xcodegen generate` in `pywidget/ios` first in any other copy; a new number
   for the log and the bundle each time). It stays on the Mac mini, because the pictures are in its result bundle:

   `tools/xc_run.sh T-12351 --here --out "/Volumes/SANDISK SSD/company-scratch/T-12351-pernille/test5.log" -- -project PyWidget.xcodeproj -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' ENABLE_DEBUG_DYLIB=NO -only-testing:PyWidgetTests/BuilderListBlockTests -only-testing:PyWidgetUITests/BuilderListHiddenRowsSeenUITests -resultBundlePath "/Volumes/SANDISK SSD/company-scratch/T-12351-pernille/test5.xcresult" test`
2. The pictures: `python3 tools/xcresult_shots.py <bundle.xcresult> <a new folder in the scratch> --match t12351`. There
   are eight, four for each design: nothing set, the options saying so, raised to seven, all seven drawn. Look at each one.
   The good ones go in `documents/app/builder-list-seen/`, linked from the new section of `builder-blocks.md`.
3. The page's test: `bash tests/run.sh site_documents_test`.
4. One commit by path, with `Plain:`, `Evidence:` and `ws:` lines. This note is removed in the same commit.

## Runs so far, 12-25

- 8:47 AM ET, `--local`: exit 75, no place on the MacBook in 20 minutes.
- 9:08 AM, `--here`: exit 75 after 60 minutes in the Mac mini's queue (its load, and its CPU 0% idle).
- 10:09 AM, `--here`: stopped at 10:17 AM, fourth in the queue.
- 10:18 AM, `--here`, `test3.log`: exit 75 after 60 minutes. It was first in the queue from 11:13 AM, but the CPU was 0%
  idle and the gate wants 40%.
- 11:18 AM, `--here`, `test4.log`: stopped at 11:31 AM, third in the queue, never started.

## Checked without Xcode

- `site_documents_test` passed with the new section as it is in the patch, before any picture was linked.
- Idris's three findings of 12-25 are mended in the patch, the sentence about a Board too. A small Mac program with
  copies of the new functions gave the counts the tests expect (`probe7/` in the scratch). It stands in for
  `BuilderListWhich.swift`, so the real readers of a number and a time weren't run.
- The two designs and their data in the UI test are the study's own, but for the row count and the output's name
  (`same.py` in the scratch).
- The three Swift files parse. Small programs with the same shapes as the new code compile in Swift 6 (`probe/` in the
  scratch). That is not a compile of the files themselves.

## To know

- "Show all" is gone since 3acb13df3b: the words are in the row count's own label. The page doesn't mention a button.
- `tools/swift_typecheck.sh` stops on `Shared` itself (`SettingsValue` not found), so it says nothing about a test file.
{% endraw %}

</div>
