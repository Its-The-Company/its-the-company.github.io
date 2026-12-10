---
layout: "default"
title: "T-6890 (widget pet premade): handoff, 2026-12-10 14:40 ET (Idris, T-5795 session 3; first written 11:57)"
section: "documents"
description: "Not committed: the seen check is red (the own-square tap, item A below), so the pet code stays uncommitted. T-7004 has no code dependency on it and goes on alone."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6890-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/T-6890-handoff.md</code></span></div><h1>T-6890 (widget pet premade): handoff, 2026-12-10 2:40 PM ET (Idris, T-5795 session 3; first written 11:57 AM)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Not committed: the seen check is red (the own-square tap, item A below), so the pet code stays uncommitted. T-7004 has no code dependency on it and goes on alone.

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

## 2:05 PM round (session 3): item A's unit run, all intents
- The 1212 patch applied cleanly; this session adds one test, TreeBoardTests
  testThePetDrawsTheIntentOnEverySquareInEachSize: the pet fixture tree (premade-trees/pet.json) written as tree.json
  with a key, drawn by TreeEntryView as the extension (treeIsExtension, its files read from the folder, `.appIntent`),
  reading TreeButtonTap.Chosen. Passed on the runner (iPhone 18 Pro slot, not the 17e): J-20261210-1344-land-chk-a5ab71-4-50c628.
  Small 9 of 9, Medium 18 of 18, Large 36 of 36, every square `.appIntent` for `go` with its own instance (0..n-1),
  the pet's own square (ui.Animation + Flipbook in its label) included. No `.none`, no `.link`: not T-8113's planner.
- `.widgetPython` (iOS 27, switch on) gives `.widgetIntent` or `.appIntent`, never a link, so it can't explain a tap
  that opens the app either.
- So by the note's rule: the lead for A is WidgetKit not honouring a Button(intent:) whose label holds the timer-mask
  loop (the tap falls to the widget's own tap, which opens PyWidget). Next for A: one test build drawing the idle pet as
  a still (no ui.Animation) and the own-square tap.
- Unit classes PremadesTests, TesterProTests, TreeNodesTests on this patch: 85 run, 0 failed,
  J-20261210-1333-land-chk-a5ab71-3-395643.
- Patch of everything (note commit as base): /Volumes/SANDISK SSD/company-scratch/T-5795-idris/t6890-work-1440.patch.

## 2:20 PM round: item B, Medium alone walks 3 of 3
- testZPetWalksToTheSquareTappedMedium alone on the runner (iPhone 18 Pro slot): passed,
  J-20261210-1352-land-chk-a5ab71-4-1147eb. Row 1, column 1 (70.5,129.3, the same point that failed 3 of 3) walked
  after 4.70 s, then Row 3, column 6 (2.63 s) and Row 1, column 6 (2.31 s); one app/widget_action/ok row each
  (140, 89, 75 ms); SpringBoard read the pet in each square; app state 3 only (never the foreground); lost 0.
- So B is "Medium's first tap right after a Small was tapped and removed", not Medium's column 1. Not yet separated:
  the shared state (one widget ID for every size, so Medium's first draw is a state from the Small grid) versus the
  Small widget's removal and the Medium placement just before the tap. Since the test is now one size a run, B no
  longer occurs in the seen check; it stays a product question (a person who changes the size) under T-8113.
- Local build-for-testing of this copy for the 17e: green, ops/runs/xcodebuild-20261210-134752.log.
- The host suites (host_keep) were not completed this session: the first run was stopped at the 10-minute background
  cap, and the rerun was refused by the auto-mode classifier (Commandment 14: not retried).

## 2:40 PM round: A is the idle ui.Animation in the square's label
- One test build with the idle pet drawn as a still (pet.py idle() returning its first frame instead of the
  ui.Animation; reverted at once, never committed), Large alone on the runner (iPhone 18 Pro slot):
  J-20261210-1401-land-chk-a5ab71-3-02148a, passed. Three walks (3.69, 1.71, 1.70 s; ok rows 112, 65, 65 ms) and the
  tap on the pet's own square ran `go` (taps 20 -> 21), app state 3 only, the widget still listed. The shipped loop
  failed that tap 3 of 3 (0333 twice, 1135). So: on iOS 27 a tap on a Button(intent:) whose label holds the
  timer-mask loop (TreeAnimation/TimerMaskLoop) opens PyWidget instead of performing the intent. One still run
  against four loop failures (0333 twice, 1135, 1414), all on the runner's iPhone 18 Pro.
- The Flipbook is cleared of blame for the end square: the third walk (Row 6, column 6 to Row 1, column 6) leaves
  that square's own Flipbook (its ground, then clear) in its label, so the own-square tap in -1401 met the still pet
  plus a Flipbook and ran, and in -1414 the loop plus the same Flipbook and failed. Untested: a mid-walk square's
  Flipbook (the one with the pet's walking frames). Runner iPhone 18 Pro both times, not the 17e.
- A second test build with `.allowsHitTesting(false)` on TreeAnimation's body (shipped loop kept):
  J-20261210-1414-land-chk-a5ab71-2-379f4e: failed the same way. Three walks ran (5.34, 2.65, 3.49 s), then the
  own-square tap opened PyWidget (app state 4, taps 17 -> 0, state {} after the app's open). Reverted. So the hit
  test of the loop's own views is not the route; the loop's presence in the Button's label is.

## Next (2:40 PM; replaces the lists below)
1. A, a fix to try: keep the idle loop out of every Button's label. Draw the board's squares as they are, with the
   pet's square's label a still (its ground), and lay the ui.Animation over the board at that square's place with no
   Button around it (the walk Flipbooks the same way, if a Flipbook square fails too). Then Large alone on the
   runner; if the own-square tap runs, the same on the 17e. Ask Pernille whether the renderer should refuse or warn
   on an Animation inside a Button label on iOS 27 (every premade with a looping Button would meet it).
2. Tap a mid-walk square (its Flipbook holds the pet's walking frames) in the seen test: not covered so far.
3. B (first tap after another size) stays under T-8113; the seen test no longer meets it (one size a run).
4. Then the walks green on Small, Medium and Large on the iPhone 17e, the host suites, the plan's checks, commit.
5. Maren: the pet's look and the DRAFT words.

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
