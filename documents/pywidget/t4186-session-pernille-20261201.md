---
layout: "default"
title: "Review of T-4186 at 747203d3fc: problem words on iPad (T-4257), AX3 row inset (T-4290), AX3 row fit (T-4291)"
section: "documents"
description: "Verdict: PASS. No blocking finding. Two low findings below."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4186-session-pernille-20261201.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 41 · Tue Dec 1</span><span><code>pywidget/docs/reviews/t4186-session-pernille-20261201.md</code></span></div><h1>Review of T-4186 at 747203d3fc: problem words on iPad (T-4257), AX3 row inset (T-4290), AX3 row fit (T-4291)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13, once per merge). Author: Idris. Branch personal/b against main, three commits:
95f5f3916b (T-4257), 17559bf3df (T-4290), 747203d3fc (T-4291). Date: 2026-12-01.

Verdict: **PASS.** No blocking finding. Two low findings below.

## What I read

- Every changed file: CompletionPopoverInsetTests.swift (new AX3 test and the `drawnInset` helper it reuses),
  CompletionPopoverRowFitTests.swift (new), mutants-t4290.json, mutants-t4291.json, UITests/CompletionUITests.swift
  (`keep`), Idris's MEMORY.md and archive.md, and all six PNGs in docs/screenshots/t4257/.
- For what the tests run against: App/Editor/CompletionPopover.swift `heightForRowAt` and `configure` (unchanged on
  this branch), and my own T-4258 review (docs/reviews/t4258-pernille.md, L1 and L2), which T-4290 and T-4291 answer.
- The runner job records the commits cite, in the main checkout's ops/runs/macbook-jobs/ (result.json, failures,
  the xcodebuild logs). I ran nothing in Xcode: no doubt needed it.

## Does each test prove its step

**T-4290** (`testRowTextSitsTheAnchorInsetInAtAX3`). Lays a real `CompletionPopover` out in a window at AX3, at
x 40 where nothing clamps it, and reads the drawn "ceil" label's minX in the popover. That frame is what a person
sees, so any AX-only change to the cell's margins, the content configuration or the cell's own layout moves it. Red:
J-20261201-1745-land-chk-a5ab71-4-48e1ee ran at f5512360cb, whose pywidget/ diff from 17559bf3df is the mutant
exactly (inset scaled by the body metrics); the test failed at line 69, "row text drawn 35.00000000000001 pt in at
AX3", the only failing test of 2. Green at the real code: 16 pt. My L1 on T-4258 said about 21 pt in, read by eye
from placed-ax3-light.png; the measured frame says 16, and I take the measurement over my reading of the picture.

**T-4291** (`testAX3RowsHoldTheirWholeTextAndALongRowGrowsPastTheScaled44`). At AX3 with three rows, one of them a
name long enough to wrap, it checks each name label's height against `sizeThatFits` at its own width, that the label
ends inside its row, and that the long row is taller than the scaled 44 + 1. `UIListContentConfiguration` text
defaults to `numberOfLines = 0`, so a cut name shows as a label shorter than its text. Red:
J-20261201-1746-land-chk-a5ab71-6-010d2e ran at a2ee0ffe79, whose pywidget/ diff from 747203d3fc is the mutant
exactly (`return row`); it failed at line 68, "copysign_with_a_name_long_enough_to_wrap: row 96.0 pt, no taller
than the scaled 44" (96.0 is not greater than 97.0). This closes both halves of my L2: the fit branch is now shown
taken, and a single-line truncated name would also leave the long row at the scaled 44 and fail line 68.

**T-4257** has no new assertion; its claim is the iPad and AX3 pictures, and `keep` now writes each shot to
`SHOT_DIR` (xcodebuild hands `TEST_RUNNER_SHOT_DIR` to the runner without its prefix, as AcknowledgementsUITests
already relies on). The six shots show what the commit says: on iPad the "Undefined name" label at the right of
line 4, the lens with "undefined name 'valeu'" under line 4, and at AX3 no label and the message in the lens; same
on the phone.

## Evidence against the commit messages

- Every J- job cited exists with the stated result: 1745 and 1746 failed (exit 65) on the new test only; 1742-1-163420
  3311/3 skipped/0; 1742-3-29182e 15/4/0; 1803-1-333e6f 3312/3/0; 1809-3-57aaa7 15/4/0; 1712-1-5197be exit 0;
  1725-1-4883f8 23/4/0. The pywidget/ trees of 1803 and 1809 are identical to 747203d3fc.
- 1742-1-163420, cited as T-4290's green, ran at ffe19a1108, which already holds T-4291's test and mutant file
  (that is why it counts 3311, both new tests, and both pass in its log). Still a valid green for T-4290's code.
- Local logs ops/runs/xcodebuild-20261124-202419.log (iPad Air 11-inch (M4)) and -203159.log (iPhone 17e) exist,
  each 2 executed, 0 failures. Shot sizes fit the devices: 1640x2360 iPad, 1170x2532 phone.
- Plain: lines say what the branch holds; ws: Editor on all three is right.

## Commandment 6, privacy, stray files

- The six PNGs are Simulator screenshots of the app (status bar, system keyboard, code-drawn editor). No generated
  image, no personal data, no account, no file path beyond the sample code.
- Idris's MEMORY.md is 3,823 bytes (under 4 KB); the two lines moved out went to archive.md verbatim. No secret,
  key or personal detail in either.
- Nothing under ops/metrics/, ops/site-checks/ or pywidget/app-guide-shots/ in `git diff --stat main...HEAD`.

## Findings


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Findings, scrolls sideways" data-n="1 3" style="--tw:760px" markdown="1">

| # | Where | Severity | Finding |
|---|---|---|---|
| L1 | `pywidget/ios/Tests/CompletionPopoverRowFitTests.swift:5-10`, `:60-64` | Low | The doc comment says that with the fit branch forced "the long row's label is cut". The red run does not show that: in J-...1746-...010d2e only line 68 (row height) failed; the name label's whole-text check and its in-row check held at 96 pt. So what did not fit at 96 pt was something else in the row, most likely the stacked kind ("function"), and the test does not check that label. The step's claim still holds through line 68. Fix: run the whole-text and in-row checks on the kind label too (it is the one a short AX row cuts first), or correct the comment to what the red showed. |
| L2 | 747203d3fc message, Evidence | Low | It gives J-...1803-...333e6f as "3312 unit tests executed, 3 skipped, 0 failures". The 3312th is a second try: the job's output says "second try passed: OwnFramesAnimationTests/testBitmapFramesDrawThroughTheRenderer". Not this change's code, but a first-try failure belongs in the evidence and that test wants a flake line on the board if it has none. |

</div>


No finding needs a change before merge.
{% endraw %}

</div>
