---
layout: "default"
title: "T-6890 (widget pet premade): handoff, 2026-12-10 12:15 ET (Idris, T-5795 session 2; first written 11:57)"
section: "documents"
description: "Not committed: the seen check is red, so the code stays uncommitted. T-7004 was not started (it waits for T-6890)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6890-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/T-6890-handoff.md</code></span></div><h1>T-6890 (widget pet premade): handoff, 2026-12-10 12:15 PM ET (Idris, T-5795 session 2; first written 11:57 AM)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Not committed: the seen check is red, so the code stays uncommitted. T-7004 was not started (it waits for T-6890).

## Where the work is
- Uncommitted in [local folder] (branch personal/b): the 17 paths of the 5:05 AM note, restored
  with `git diff 3e97996bef 052176d141 | git apply -3` (clean on today's main), plus this session's edits:
  PetSeenTests.swift (a "T-6890 LOST" record instead of an unwrap, no expected failure), pet.py's OPEN paragraph and
  premade-inputs.md s3.14 (the fault as it really is, below). All of it as one patch against this note commit (new files
  included): /Volumes/SANDISK SSD/company-scratch/T-5795-idris/t6890-work-1157.patch.

## What is green (on today's base)
- Host suites, both interpreters: 50 suites, 7324 tests, 0 failed (host_keep).
- Unit classes PremadesTests, TesterProTests, TreeNodesTests: 85 run, 0 failed, J-20261210-1127-land-chk-a5ab71-2-3002d8.
  Not run: BridgeTests bundled premades, PremadeSnapshotTests, the whole WidgetKitCheckTests class, the whole unit target.

## What is not: the fault was misread
- J-20261210-0452-land-chk-a5ab71-3-38e52f (the 5:05 AM queue): red. Small walked 3 of 3; Medium's first tap then lost
  the widget, both iterations. That was a walk tap, not the pet's own square.
- J-20261210-1135-land-chk-a5ab71-2-523483 (with the LOST record): the "lost widget" is PyWidget opened in front
  (observed only here; 0333 and 0452 show the same symptom at the same taps, app state not logged).
  The run row is app/app_foreground, with no widget_action row. The app's open wrote a tree with no state (taps 0),
  and that is why `taps` "moved" in the earlier runs. Seen on Medium's first tap after Small (row 1, column 1) and on
  the tap on the pet's own square (Large). Small walked 3 of 3, Medium 2 of 3, Large 3 of 3, and SpringBoard read the
  pet in each tapped square. Odd: the own-square element read "Row 4, column 4, the pet" at the frame of row 1,
  column 6 (where the state had the pet).
- The test also overran XCTest's 10-minute allowance on the runner, so the job counted 0 executed. Before the next
  run, split it per size or raise its allowance.
- Board line T-8113 (added 11:54 AM) holds the defect. Its overlap with T-8088 (dice taps on iOS 27) may be the same
  route.

## 12:15 PM round (logs read, no run queued): two faults, not one
Read from the kept logs in the main checkout's ops/runs/macbook-jobs/<J>/xcodebuild-*.log.gz (0333, 0452, 1135).
- **A, a tap on the pet's own square opens PyWidget: 3 of 3** (0333 Small twice, 1135 Large). No walk tap in any run
  ever landed on a square holding the idle ui.Animation or a Flipbook; the own square is the only one that does. So the
  lead is a Board cell whose label holds the timer-mask loop (TreeAnimation/TimerMaskView) and the walk's flipbook.
- **B, Medium's first tap (row 1, column 1) opens PyWidget: 3 of 3** (0452 twice, 1135). Large's first tap had the
  same shape (a state carried from another grid, no flipbook, the pet off the tapped square) and ran, so B is not the
  tree's structure. Medium's taps 2 and 3 (column 6, same y 129.3) ran. Not yet separated: "first tap after a Small"
  versus "Medium's column 1".
- Ruled out, do not repeat: (1) tap coordinates or rounding: Medium's squares are 52.3 x 42.7 pt, x 70.5 ran as
  Large's row 1, column 1; (2) a sprite or overlay outside a cell's Button: every pet shape is in its cell's label, the
  Board wraps each label as a Button with a Rectangle content shape over its whole share, and the only overlay is the
  board's 1 pt stroke; (3) taps off (`treeTapsOff`, which draws medium and up as a link): nothing outside tests sets
  it; (4) the planner: TreeTapPlan gives every Board cell `#i` by order and draws it whenever the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> is over 0,
  whatever its label holds.
- The "odd" own-square label is explained: the test prints `pet.label` after the tap, and XCUI resolves firstMatch
  again, so it read the redraw after the app's open (no state, pet in the middle, row 4, column 4); the frame was
  taken before the tap. SpringBoard's labels and frames agree.
- PetSeenTests is now one test a size (testZPetWalksToTheSquareTappedSmall/Medium/Large, each with its own setup;
  Large keeps the own-square tap), and WidgetKitCheckTests' skip list matches the shared prefix. Not built yet.
  Patch of everything: /Volumes/SANDISK SSD/company-scratch/T-5795-idris/t6890-work-1212.patch.

## Next (replaces the list below)
1. A, one unit run first: host the pet fixture tree (Small, Large, with the pet's state) as the extension draws it
   (treeIsExtension, files, `.appIntent` form) and read TreeButtonTap.Chosen: expect rows x columns `.appIntent` taps
   with distinct instances. If the animated cell is `.none` or `.link`, that is T-8113. If all are `.appIntent`,
   WidgetKit does not honour a Button(intent:) whose label holds the timer-mask loop: try one test build that draws
   the idle pet as a still (no ui.Animation) and tap the own square.
2. B: run testZPetWalksToTheSquareTappedMedium alone (its first tap no longer follows a Small); if it still fails,
   tap column 6 first to tell position from first-ness.
3. Then the walks green on Small, Medium and Large, and the rest of the old step 2.

## Next (11:57 AM, superseded above)
1. Find why those taps open the app. Read WidgetActionSigning.candidates/defaults: the tap link names a Button by
   name and index, matched against every entry and family of tree.json. Then compare a tree with the idle
   ui.Animation in the tapped cell, and one drawn from a state of another size. Not a same-row pattern: 1135's first
   Small tap shared the pet's row and ran.
2. Then PetSeenTests green on the iPhone 17e (every run so far was on the runner's iPhone 18 Pro slot). Then write
   "A widget pet: seen" in documents/app/widget-interactions.md, run the plan's checks 3 to 5 and the whole unit
   target, and commit T-6890 with Plain/Evidence/ws.
3. Maren: the pet's look and the DRAFT words.
{% endraw %}

</div>
