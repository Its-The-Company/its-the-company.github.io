---
layout: "default"
title: "T-4182 handoff (lane a3, 2026-12-04 afternoon, Idris)"
section: "documents"
description: "Rewritten at the end of the 4:05 PM ET session (branch personal/a3 from main f34d573d32). Packet: T-1766 (Pernille&#x27;s, in this worktree), T-3291, T-2232, T-5855, T-6458. No step of mine got a commit: each one left needs\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4182-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 44 · Fri Dec 4</span><span><code>ops/plans/T-4182-handoff.md</code></span></div><h1>T-4182 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3, 2026-12-04 afternoon, Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Rewritten at the end of the 4:05 PM ET session (branch personal/a3 from main f34d573d32). Packet: T-1766
(Pernille's, in this worktree), T-3291, T-2232, T-5855, T-6458. No step of mine got a commit: each one left needs a
person's answer, or is already on main. Nothing of mine is on the branch but this note and one queued question.

## Done since the 12-03 note (on main, nothing to replay)

- T-5482 (ticked), T-6459 and T-6667 (ticked).
- T-5851 is on main (f050a6e955) but not ticked: `python3 tools/feature_session.py landed T-4182` gives its tick.
  Not run here (no step ticks of a worker's own).
- **T-6458: nothing to build.** 52bbf1a125 (T-6692, on main) does it: WidgetActivityView.goToTarget sends Go to Line
  through WidgetTapRouting.lineFile, so a row naming helpers.py never lands on a line of trip.py; red first in
  WidgetActivityModelTests.testARunsLineOpensInTheFileItNames (J-20261201-1538-...-025736); screens.md's
  WidgetActivityView box says where Go to Line lands. The line names ActivityListTests; the check lives in the app's
  goToTarget, not in ActivityList.goTo, so the test is where the code is. Ines: tick it on 52bbf1a125, or say the
  test should move.
- **T-5855 L1 and L3:** on main as 35fc3067ba (liftShowsButton, the in-flight guard, <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>.done only while the list
  does not hold the widget; WidgetActivityLiftTests).

## Open, waiting on people (no commit until they answer)

1. **T-3291, Ines and Maren.** The badge itself is on main (WidgetBadge.of, TreeProvider in Widget/PyWidget.swift,
   causes, slot Link, norun card). Left: (a) Ines, <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span>, event 2026-11-26 13:25: s11 row 6 (`expired` with
   `failing_since` keeps the badge) against ADR-007 2026-10-26 2:40 AM item 1. If s11 wins: WidgetBadge.of's
   `.expired` case already maps to script/norun, so the flip is WidgetStatus.showsBadge plus the tests pinning it
   (WidgetBadgeTests, WidgetStatusTests). (b) Maren, event 11-27 04:47: the dark ring (dark small 2.97, large 2.91,
   under 3:1; cdd665197b measures it). (c) Maren, event 11-26 17:55: s11's stale "At HEAD the no-tree case..."
   sentence. No answer in log/events.jsonl or log/decisions.md through 12-04 4 PM.
2. **T-2232, Ines** (event 2026-11-26 1:25 PM): does the app row's `peak_mb` become ADR-007 s3 item 5's figure (peak
   above the app's footprint at the run's start, which s3 item 1 names for lane rows), or stay the lifetime peak?
   New since: Ines's 12-02 T-5957 ruling added `widgets/<id>/app-peak` (AppMargin.figure, exactly that delta) and,
   in passing, describes `peak_mb` as "the whole process's lifetime peak with the app's UI in it". So option A is now
   one line in WidgetWriter (peak_mb from AppMargin.figure in MiB) plus a dated ADR line; but it would make her
   ruling's sentence describe the past, which is why I did not choose it alone. Draft for A: 323de1a27b
   (refs/archive/<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a2/20261129-200430-80399), its formula now duplicated by AppMargin.figure.
3. **T-5855 L2, L4, Maren:** lift.no's words (ActivityList.liftRefused, "...Try again in a moment.", a retry that
   cannot work when .lane-demoted.json is unreadable) and lift.go's sentence case, both spec.md 12.12. Asked this
   session (queued event in ops/lane-outbox/, it reaches the log when this branch lands); no earlier question to her
   was on record. **L5 is buildable now** (12.4.3's same card on the row that moved it, frame 18) and needs no one;
   not built here because the step as a whole waits on Maren. If the Operator wants it, split it into its own line or
   take it as a partial slice.

## Run notes

- 12-04 4:1x PM: the opening build-for-testing went exit 75 three times ("3 pre-merge checks of this clone already
  have a job on the MacBook runner, at most 2 at once", T-7194). Nothing ran; no app code changed this session.
- Before building, check main first (`git log --grep=T-NNNN main`, `grep` for the symbol): T-5855's partial and
  T-6458's fix were already there.
{% endraw %}

</div>
