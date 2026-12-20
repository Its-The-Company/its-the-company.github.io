---
layout: "default"
title: "T-8088 handoff"
section: "documents"
description: "The 12-14 handoff&#x27;s patches are all on main and STALE: do not apply T-8088-decode-cut.patch, T-8088-page.patch or"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8088-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 59 · Sat Dec 19</span><span><code>ops/plans/T-8088-handoff.md</code></span></div><h1>T-8088 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Read this first. The bar (#530, an Investor c7699659734): touch to the FIRST change on the widget is under 1 s; the 0.6 s
tumble does not count and stays (gate 2).

## Where it stands

- The 12-14 handoff's patches are all on main and STALE: do not apply `T-8088-decode-cut.patch`, `T-8088-page.patch` or
  `T-8088-review-fixes.patch` (45a5893a80, c7fd68d56f, e10fa11414, 399740cb15; Pernille's review records 73bc0ff722
  and 1ba887545c). They are kept only until the task is ticked, which removes them with this note.
- The timed seen run RAN on 12-19, 11:25-11:34 AM ET (`gate_session_build.sh --seen`, iPhone 17e Simulator iOS 27.0,
  Mac mini, test load 12.7/25.8/29.1): passed first try, every tap <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> `widget`, outcome `ok`.
- **The bar is missed.** From the touch to the first changed screen shot (the shot before it, ~170 ms earlier, still
  unchanged): Roll 1 1,355 ms (1,181 unchanged), Roll 2 1,083 (910), Flip 1,515 (1,339). Roll 3: its first shot,
  391 ms, already differed, before its timeline was made (725 ms): not its timeline entry (see 12-19 afternoon).
- **12-19 afternoon, the shots looked at again:** the Simulator's shots DO show flipbook frames. Roll 1's first change
  is its result ("Total 7"; no tumble, its dice were blank before). Roll 2's first change and all its later shots are a
  tumble frame ("Rolling", turned dice), Roll 3 ends on one, and the Flip's on a coin frame ("Flipping"): the widget
  stopped on an in-between frame for 2.7 s or more, never the result. The 11:50 AM note's "landed face" was wrong; the
  page is corrected. Roll 3's early change: the press's look on the buttons (81 points) plus the dice at another tumble
  frame (6 and 5, 318 points); either the press redrew the play on screen at another frame, or iOS asked a snapshot
  (reads tree.json, written by 236 ms). Not told apart yet: the test now prints the draw record (`draws`).
- Split per tap: iOS touch to perform() 100-291 ms; our perform() 124-265 (Python 41-114; tree schema check and write
  64-111; rules check and place read 1-9 each now); iOS run end to timeline asked 441-605; our provider 22-27; timeline
  made to screen 223-498 (iOS's draw, part may be ours). iOS's stretches alone: 0.76-1.22 s.
- Evidence: `ops/evidence/T-8088/seen-run-20261219-1125*` and `seen-20261219-*.png`. Page: documents/app/widget-python.md,
  "The seen run, timed". No app code changed.

## What is owed

1. **The bar on a phone.** (The export is asked on card #505, `ops/requests/t8088-build18-export-card.md`, open: do
   not ask again.) On the Simulator iOS's own share is about 1 s on Roll 1 and the Flip (1.02 and 1.05 s at
   the shots' middles, within a shot's ~85 ms), so a cut of ours alone would at best reach the bar's edge there. A phone's figures (build 20's Settings > Export measurements, `routes-<id>.jsonl`, T-8212) show iOS's
   share on real hardware. Ask the Investors for that export (the CEO's call), then judge the bar against it.
2. **Proposed cut, not made:** the new tree's schema check and write in the tap (64-111 ms, T-8943's path). On these
   figures it cannot bring Roll 1 or the Flip under 1 s; worth making only if the phone's figures put the bar within
   ~100 ms. App code: needs the whole `-only-testing:PyWidgetTests` run, a new seen run, and a non-author review.
3. **Seen test fixes: made 12-19 afternoon, reviewed PASS by Pernille 12-19; her four code findings fixed 12-19 evening
   in 1fadf1b6c9, which still needs its own non-author review** (see "12-19 evening" below). The
   comparison is `pywidget/ios/Tests/Core/SeenShotPixels.swift` (since 1fadf1b6c9 the faces alone, top 28% of the
   shot; 0.1% line; both targets build it), checked by `SeenShotPixelsTests` on the committed seen-20261219 PNGs. The test adds `entryChanged` (judge the
   bar on it), `rest` (was `landed`), a `settled` shot after a 3 s pause, `play`, `draws`; the parser prints them.
3b. **New, owed: does the widget rest on the result?** On the Simulator the flipbook stopped mid-play after Rolls 2, 3
   and the Flip. If a phone does the same, a person sees "Rolling" and never the total: a product bug, before any
   speed work. Read the next seen run's `settled` shots first, then a phone (the same export ask, or an Investor's look).
4. Re-run: `XC_TASK=T-8088 pywidget/ios/scripts/gate_session_build.sh --seen`, then
   `python3 -I documents/app/widget_python_seen_taps.py <log> --json <out>` (it now pairs each TAP line with the tap
   activity just before it). The Mac mini lets a Simulator boot inside the 45-min gap only at load5 < 10 and 60% idle.

## This session (12-19, 2:51 to 4:20 PM ET)

- Committed 7a8c5acb39: `Tests/Core/SeenShotPixels.swift` + `SeenShotPixelsTests` (4 tests on the seen-20261219 PNGs),
  project.yml (UITests builds it), the seen test's new fields, the parser. Whole PyWidgetTests: 5435 run, 0 failures
  (J-20261219-1547-land-chk-a5ab71-1-540dfc, MacBook, with these files).
- Seen run held 3:33 to 3:47 PM: nine exit 75, every one the Mac mini's CPU gate
  (`seen-run-20261219-1608-held-tries.txt`). The tenth try, from about 3:48 PM: its own xc.sh lines,
  now at the end of that file, say it waited
  1,206 s for an app merge's host tests (T-5804), then went on with them still running. Build began 4:08 PM
  (`ops/runs/xcodebuild-20261219-160846.log`), passed 4:14 PM; the taps may have shared the Mac with those tests.
  New entry's first change from the touch: Roll 1 1,310, Roll 2 1,080, Roll 3 1,085, Flip 1,075 ms. **Bar missed.**
  Roll 3's and the Flip's ~390 ms change is not the tap's new tree: no snapshot in the draw record, and the Flip's
  383 ms shot still has the dice turned ("Rolling") and the coin on "Heads", where its entry (1,075 ms) draws the dice
  at rest, "Total 6", and the coin "Flipping". Our reading, not proven: the press redraws the play on screen at
  another frame. The settled shots (7 s, no shots for 3 s): Roll 1 "Total 8" (no play ran); Rolls 2 and 3 still
  "Rolling"; after the Flip the coin still "Flipping" while the dice rest on "Total 6". The Simulator's Home Screen
  itself rests mid-play.
- Page: "The seen run, timed" corrected (no "landed face"), new "The seen run again" section. Evidence
  `ops/evidence/T-8088/seen-run-20261219-1608*` and `seen-20261219-1608-*.png`.

## 12-19 evening (5:24 to 6:50 PM ET)

- Committed 1fadf1b6c9, Pernille's four findings on 7a8c5acb39: (Medium) a missing or unlike-sized faces' part is now
  no answer (`differ` gives nil), never a change, and `face`/`entryChanged` give no answer when a shot they must
  compare cannot be; the seen test counts such shots (`unread`) and asserts it is 0. (Medium) the test asserts
  `entryChanged` is not nil. (Low) `play` is the count the run wrote (`StateWatch.seen`), not the count waited for.
  (Low) the part is the faces alone: the top 158 of the 566 px shot (28%; the turned dice end by 147 px, their text
  line starts at 165; the coin's last ~20 px are left out), so "Rolling", "Total 6", "Heads" and "Flipping" are not
  read. Reading of "the label" as those text lines is mine: her review record (77ee747d) has no note, only the
  handoff's summary. New tests: `testTheFacesAloneAreRead` (a box over the text lines or the buttons is no change, a
  box over a die or the coin is), `testAPartThatCannotBeComparedIsNoAnswer`, and the 4:08 PM Flip's entry is a change.
- Whole PyWidgetTests with these files: 5445 executed, 5 skipped, 0 failures, all 6 SeenShotPixelsTests passed
  (J-20261219-1745-land-chk-a5ab71-5-31731c, MacBook, 5:45 PM to 6:06 PM; PyWidgetUITests, with the seen test, compiled
  in the same run). Parser docstring updated (the fields' meanings); the parser still reads the 4:08 PM log.
- Seen run on 1fadf1b6c9: NOT run. 18 tries from 5:50 to 6:43 PM ET, every one exit 75 on the Mac mini's CPU gate
  (0 to 36% idle, under 40%; load 8 to 40), then none after 6:45 so a run could end before the 7:24 reply-by
  (`ops/evidence/T-8088/seen-run-20261219-evening-held-tries.txt`, xc.sh's line for each). So 3b (does the widget
  rest on the result?) has no new figures; the 4:08 PM run's settled shots stand.
- Checked on the host (swiftc, not Xcode), as the faces-only part leaves out "Heads"/"Flipping": the coin's columns
  alone (dice painted out) still change on a Flip: "Heads" (`seen-20261219-after-3.png`) against the Flip's frames
  (1608 `-tap4-entry-changed`, `-tap4-settled`; 11:25 AM `after-4`, `tap4-first-changed`) 274 of 4,836 points off
  each, far over the line. No unit test covers a coin-only change; if the next seen run fails `entryChanged` on the
  Flip, check this first (a remedy for review: keep the coin's text line in the part).

## What is owed now (in order)

0. **Pernille's review of 1fadf1b6c9: PASS (12-19, 6:50 PM ET; record 1b3f330fb2)**, her four earlier findings
   fixed. Four new ones, open, to fix before the next seen run (test code under `pywidget/`: the whole
   `-only-testing:PyWidgetTests` run and a non-author review again):
   - Medium, `pywidget/ios/Tests/Core/SeenShotPixelsTests.swift:64`: the Flip case passes because the dice changed,
     not the coin (the 4:08 PM Flip's reference shot had the dice turned). Paint the dice out of both shots with
     `painted()` and assert the coin alone still differs.
   - Low (older), `pywidget/ios/UITests/DiceWidgetPythonSeenTests.swift:210-218`: `rest` and `settledSame` are never
     asserted, so a Flip still on "Flipping" 7 s after the tap (`seen-20261219-1608-tap4-settled.png`) passes. Ties to
     3b; assert once the rest-on-result question is settled.
   - Low, `pywidget/ios/Tests/Core/SeenShotPixels.swift:72,85-87`: shots that could not be compared are marked 0
     (same) or 1 (changed); make them no answer there too.
   - Low, `documents/app/widget_python_seen_taps.py:28`: the docstring names `unread`, which the parser never prints.
   Then the seen run on it (item 4 above).
1. 3b above: does a phone rest on the result after a Roll? (product bug if not; before speed work). Then whether
   TapFlipbook can rest on the last frame on the Simulator too (a design question with Maren if the play changes).
2. Item 1 (phone figures, card #505), then item 2's cut only if they put the bar within ~100 ms.
3. T-8450 (Pernille's review, watch until the face rests) is partly met by the settled shot; check it against her text.


## 12-19 late (10:16 AM to 11:22 PM ET)

- Committed b6b44971f3, Pernille's four findings on 1fadf1b6c9 (record 1b3f330fb2):
  - Medium: `testTheFlipsCoinAloneIsAChange`. The dice are painted out of both 4:08 PM Flip shots (box 0-252 x 0-158 px,
    covering the dice turned or at rest), and the coin alone still differs: 274 of 4,836 points off on the host.
    A control: two shots whose dice differ (`after-1`, `after-2`) and whose coin is the same are 0 off with the dice
    painted out. Caveat, checked on the host: between the two Flip shots the coin also moves 8 px (266 to 258 px; the
    layout reflows with the dice). The coin's own 120 x 128 px, each at its own place, are 482 of 15,360 off at the
    best of +-4 px shifts, where the same coin twice is 0. So the coin's frame changed as well as its place. The test
    still cannot tell those two apart; no saved pair has the coin changing in place.
  - Low: `face` marks are `[Int?]`, and a shot that cannot be compared is nil, never 0 or 1. `Tap.shots` in the seen
    test is `[[Int?]]` (a type change only).
  - Low: the parser prints `unread` as a column ('-' on older lines). The 4:08 PM log reads as before, plus the column.
- Host check (swiftc on SeenShotPixels.swift): the new test's values and the marks hold. **The whole PyWidgetTests
  has NOT run on these files.** A run was stopped while it waited behind an app merge. A second (exit 65) had no
  `-destination`, my slip: xcodebuild chose a signing target and no test ran. The third went to the lane queue (exit
  75, `ops/lane-outbox/a2-1797740479993866000-23191.json`). It runs on the MacBook when this branch lands; read it
  with `python3 tools/jobs.py list`.
- Owed, in order: that run's result (check PyWidgetUITests compiled, since its file changed), a non-author review of
  b6b44971f3, then the seen run (item 4). `rest`/`settledSame` are still not asserted (3b).
- **Green, 12-19 11:23 AM to 11:45 PM ET:** whole PyWidgetTests at 1a4b9cd561 (b6b44971f3 in it), 5,446 executed, 4
  skipped, 0 failures, all 7 SeenShotPixelsTests passed, PyWidgetUITests compiled (J-20261219-2323-land-chk-a5ab71-5-0901f4,
  MacBook, 1,266 s; the Mac mini's CPU gate sent it there). The lane-outbox job request is deleted, as this run replaces it.
- Pernille's review of b6b44971f3: PASS. Her one Low is owed and was not fixed tonight (no app-code change without a
  new review): `SeenShotPixelsTests.swift:80` would also pass if the coin only moved 8 px. Crop each shot's coin at its
  own place (266 and 258 px) and assert `differ` is true there.
{% endraw %}

</div>
