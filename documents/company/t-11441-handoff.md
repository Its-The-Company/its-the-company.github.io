---
layout: "default"
title: "T-11441 hand-off: the own-function rows of the Pattern panel (lane a, 2026-12-23)"
section: "documents"
description: "Everything is built. What is left is seeing the new rows, and Maren&#x27;s yes. Remove this note with the commit that ends the task."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11441-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-11441-handoff.md</code></span></div><h1>T-11441 hand-off: the own-function rows of the Pattern panel (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a, 2026-12-23)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Everything is built. What is left is seeing the new rows, and Maren's yes. Remove this note with the commit that ends the task.

## Done

- Maren's words and layout for Draws and Function. A project with no drawing function is shown two lines that work;
  "Choose the function this pattern draws." shows only when there is one to choose; the file stands under the function's
  name; a line explains a, b and c, with a 12 pt gap under it; with none chosen the canvas says "No function chosen yet".
- Pernille read every commit of 12-22 and found it ready (record on <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a/20261223-000105-74200,
  ops/reviews/d6f1c7fdf447...md), and read the whole change again on 12-24 at fd2e9f644e: ready, nothing that blocks. The
  app's hunks are the ones she passed on 12-22, and T-11986, T-12114 and T-12220 are whole. Since 12-22 only the Add step
  of BuilderPatternRowsUITests.swift changed in the code, to her own advice (the entry's frame, not isHittable). That file
  compiled in the unit job below; none of its six tests has run. She ran dsl (640) and builder (1,395) on this head, and
  the Pattern and test_ai_edit_reads tests on a trial join with main 4e3f4400f6, which had no conflicts: all green. The
  five test_ai_edit_reads errors in the timed run of main came from a copy with no documents folder, not from main.
- **The red of 12-22 (app-host, suite dsl, killed at 600 s twice) was not this change.** 170 tests had passed; test 171 was
  test_checks' test_each_mutation_fails_the_suite, which ran the whole suite again for each mutant. This change's own
  tests start at 339, so none had run. On main 2e7f7255d4 without this change that one test takes 354 s alone at a load of
  about 20; the red's second try was at 112. T-12071 (c6ef6f7c56, on main since 12-23) mended it: 3 s, and the whole suite 28 s.
- 12-23, on the newer main (15d76b7cdf): dsl and builder pass on 3.9 and 3.13, 2,035 tests each. The whole unit target passes:
  J-20261223-2357-land-chk-a5ab71-1-407410, 5,839 run, 6 skipped, 0 failures. Two BridgeTests passed on their second try
  (testT3364Distance... and testT3364Progress..., a gallery tile's preview, at a load of about 175; nothing here draws those).

## 12-24, evening: the two reds at the largest text (Idris)

- J-20261224-0255-xc-test: four of the six tests passed, both largest-text tests failed at the first swipe in Add.
- **Cause: the app.** iOS gave Add's popover 382 by 400 points there; the panel insisted on 420 by 640 and lay centred over
  it, so its title, left edge and last row were cut off. BuilderAddPopover.swift now asks for that size (idealWidth,
  idealHeight) and takes what it gets.
- The tests: Add must fit its popover and the screen at every text size; the swipe is a drag inside the panel; a seventh test
  goes down to Add's last row at the largest text; pictures with "largest" in the name are printed into the log.
- **Not proved, so the Swift is not committed.** J-20261224-2032-land-chk-a5ab71-6-07757b (commit 85ebcc40, the change on
  5a1536f965) ran 8:55 to 9:15 PM and came back red, exit 65, without reaching the change:
  - Both files compiled, and all 28 unit tests passed (BuilderAddConnectTests 18, BuilderReadyDataTests 8,
    UITestLaunchScanTests 2).
  - The first UI test, BuilderAddConnectUITests testALayerIsAddedFromEachGroupWhereThePopoverSays, failed after 179 s in its
    launch: "Application 'app.pywidget' does not have a process ID" (GameCenterGuard.swift:37). It never opened the Builder.
  - The log stops while its second try was launching. Why the run ended there isn't known; the runner says not timed out.
  - So none of BuilderPatternRowsUITests' seven tests ran, and there is no largest-text picture. The same build started for
    the unit tests, and the MacBook's load was about 980 at 9:16 PM; that load is the cause is a guess.
- The change, whole: /Volumes/SANDISK SSD/company-scratch/T-11441-idris/add-fit.patch, and commit 85ebcc40.
- By reading only: the Theme button's popover has the same fixed size (BuilderThemePanel.swift line 80), so likely the same
  fault: T-12872 on the board. Maren's two findings in the normal-size pictures are T-12859 and T-12860.

## Left, in this order

0. **A run of the change.** Asked for at 9:18 PM on 12-24, BuilderPatternRowsUITests alone:
   J-20261224-2122-land-chk-a5ab71-2-286539 (commit 2e4c46bd), queued, not begun by 10:04 PM. Read it first with
   `python3 tools/xc_route.py wait <job> --max 230`, which queues nothing. Only if it is gone: `git apply` the patch (if the two files don't hold it already), `xcodegen generate` in
   pywidget/ios, then BuilderPatternRowsUITests ALONE through `tools/xc_run.sh T-11441 --local`: classes run by name, so
   BuilderAddConnectUITests came first and took the run with it. BuilderAddConnectUITests and BuilderComponentsUITests,
   which open Add too, in a second run.
1. **The largest-text pictures**: `python3 tools/xc_route.py logs <job>`, then `python3 -I shots.py <its xcodebuild log> <new
   folder>` (shots.py is in the scratch folder; tried on the old job's log with planted pictures, byte for byte the same).
   Look at every one, Add's too, then commit the two Swift files. If Add still overflows, the ideal size isn't honoured:
   hold the frame to the window's width and the room under the button.
2. **Maren's look at the largest text.** She said yes to every normal-size point on 12-24. Still open:
   - the largest text: no word broken in the middle, nothing past the ring, the last row clear of the bottom, down to
     Read aloud; she looks at the file under the name here, which the tests can't check
   - no functions at the largest text: it can be read by scrolling
3. **The tick**, with Plain:, Evidence: and ws: lines, once she has said yes.
{% endraw %}

</div>
