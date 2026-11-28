---
layout: "default"
title: "T-4182 handoff (lane a, 2026-11-28, Idris)"
section: "documents"
description: "Rewritten at the end of the 8:55-10:50 AM ET session (branch personal/a from main 4945d7432d). Pernille reviews once at the merge point. Earlier steps on main: T-2497, T-3294, T-4800, T-3792 (ticked); T-3291&#x27;s slices\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4182-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 38 · Sat Nov 28</span><span><code>ops/plans/T-4182-handoff.md</code></span></div><h1>T-4182 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a, 2026-11-28, Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Rewritten at the end of the 8:55-10:50 AM ET session (branch personal/a from main 4945d7432d). Pernille reviews once at
the merge point. Earlier steps on main: T-2497, T-3294, T-4800, T-3792 (ticked); T-3291's slices 605f376561 and
cdd665197b (the Simulator badge measure); T-4802 is main's 2113fee266.

- Session's first build-for-testing at 4945d743 ran on the MacBook runner as a whole-target test: 2835 executed,
  2 skipped, 0 failed (J-20261128-0857-land-chk-a5ab71-6-52847d).
- MERGE POINT: yes, by time (check said hand in at 111 min), with 2 of 5 steps on the branch:
  - **T-4801 f549117e59.** WidgetActivityView.init(request:) takes the export's project from the request, not a
    parameter (the L1 fault's way in); WidgetActivityModelTests.testTheExportHeaderForALinkWithNoFileNamesNoProject.
    Red first J-20261128-0912-...-15c11c; whole target 2836/0 J-20261128-0918-...-303e6f; RunLogUITests 2/0.
  - **T-5272 e4e68694e7.** No code change (built in c0e4a0f0b7); pywidget/ios/Tests/mutants-t5272.json and
    ops/runs/t5272-mutants.txt: control green, M1 (goToLine removed), M2 (path check), M3 (no open) all killed.
- Both commits carry Plain/Evidence/ws, so the merge with --task ticks them. Pernille's review covers these two.

## Open, in the packet's order

1. **T-3291, no commit: waits on people.**
   1. Ines (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span>, event 2026-11-26 1:25 PM), unanswered at 10:50 AM 11-28: s11 row 6 (`expired` with `failing_since`
      keeps the badge) against ADR-007 2026-10-26 2:40 AM item 1. If she rules for s11, flip that case in
      WidgetStatus.showsBadge and the two tests that pin it (WidgetBadgeTests, WidgetStatusTests).
   2. Done on main (cdd665197b): the Simulator measure. Dark small 2.97 and large 2.91 are under 3:1; the ring's
      colour is asked of Maren (event 2026-11-27 4:47 AM), unanswered.
   3. Maren (event 2026-11-26 5:55 PM): s11's stale "At HEAD the no-tree case draws No view for this size" sentence.
2. **T-2232, no commit:** waits on Ines (event 2026-11-26 1:25 PM). ADR-007 s3 item 5 (line 40) still records no answer
   on whether the app row's `peak_mb` becomes the estimate or stays the lifetime peak.
3. **T-5672, not started in the tree; drafted only, never built or run.** In company-scratch/T-4182-idris/:
   - `t5672_apply.py <pywidget/ios>`: M1, StateCardView gets `now` (the entry's date; TreeEntryView passes
     `entry.date`) and stateCardTimeline(…, calendar:) adds an entry at the next local midnight for an error card
     with `failing_since`; L1, `.accessibilityValue(StateCardView.spokenSince(...))`, the since line read where it is
     drawn (medium and larger), with no new words (Maren's <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span> table untouched).
   - `t5672_tests.py <pywidget/ios>`: three StateCardTests (midnight entry, the card told against its entry's date,
     VoiceOver's value per family). Run them red first (apply the tests, then the code), then a mutants file like
     mutants-t5272.json: drop the midnight entry; `since(f)` with no `now`; TreeView without `now: entry.date`; no
     accessibilityValue.
   - M2 is not drafted: script-to-home-screen.md:53 "Every size shows the widget's name, Script error and the line"
     is false on the Lock Screen (circular "Line 12"; rectangular "Script error", the line, "Tap to open", no name;
     inline "Error, line 12"). Rewrite per family, add the midnight turn and VoiceOver, and move that box's `checked:`
     after re-reading it (`python3 -I tools/site/how_it_works.py` prints the fingerprint).
   - Open point for Maren, not a blocker: VoiceOver reads the value after the label, so "…Double-tap to open the
     script. Failing since 8:48." A sentence inside the label would need a new voiceover key, which is hers.
4. **Run notes.** tools/xc_mutants.py passes -collect-test-diagnostics, which keeps a run on the Mac mini; at load
   over 40 it exits 75 on every mutant. `company-scratch/T-4182-idris/run_mutants.py <proj> <mutants.json> <task>`
   plants each one and runs it through tools/xc.sh `test` with class filters (method filters also got 75), which the
   runner takes. Host suites took 20 min at load 70-150.

## Next step

After the merge: T-5672 from the scratch drafts (red first), then T-3291 and T-2232 when Ines and Maren answer.
{% endraw %}

</div>
