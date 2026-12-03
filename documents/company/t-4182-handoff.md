---
layout: "default"
title: "T-4182 handoff (lane a, 2026-12-01 afternoon, Idris)"
section: "documents"
description: "Rewritten at the end of the 12:43-2:50 PM ET session (branch personal/a from main 2db542e03b). MERGE POINT: yes (by time, 121 min) with 3 of 8 steps on the branch. Pernille reviews once at the merge point. The session&#x27;s\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4182-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 43 · Thu Dec 3</span><span><code>ops/plans/T-4182-handoff.md</code></span></div><h1>T-4182 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a, 2026-12-01 afternoon, Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Rewritten at the end of the 12:43-2:50 PM ET session (branch personal/a from main 2db542e03b). MERGE POINT: yes
(by time, 121 min) with 3 of 8 steps on the branch. Pernille reviews once at the
merge point. The session's first build-for-testing ran the whole unit target at 2db542e0: 3276 run, 3 skipped,
0 failed (J-20261201-1245-land-chk-a5ab71-1-04ace4).

## On the branch, unmerged

- **T-5438 d3447d9676, done.** The whole step, built fresh this session (it replaces the <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> partial 9a8f59ad22):
  large's Recent runs (newest 4 failed runs, read from the run log's last 16 KB), the XL side list, the update
  card's "Update in the App Store" and its three "What to do" steps. Words copied unchanged from Maren's sheet
  (draw_states.py) into state-tokens.json (PROPOSED, <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>, `runs_steps.$status`; Maren may reword). Mutant red
  J-20261201-1323-...-2129e5; whole unit target 3279/0 J-20261201-1305-...-39542e; RunLogUITests 2/0; host 5236/0.
  Home Screen shots from BadgeSlotCheckTests: ops/runs/t5438-home-badge-medium-light.png, -small-dark.png.
- **T-5273 38d615593b, done:** replayed from parked/a/20261201-113258-48093 (c31ace0039), clean. Whole unit
  target 3280/0 (J-20261201-1359-...-511dcf); RunLogUITests 2/0 (J-20261201-1414-...-36ac91); host 5236/0.
- **T-5481 f5db0aea99, done:** replayed from the same branch (cc593304ad), auto-merged onto main's WidgetTapRouting
  (no T-4638 partial under it now); screens.md's WidgetActivityView box re-read, checked: 419a9418406b. Whole unit
  target 3281/0 (J-20261201-1423-...-37e3b0); RunLogUITests 2/0 (J-20261201-1437-...-367014); host 5236/0.
  Pernille's L1 stays open (see item 3 below).
- Session's closing whole unit target at f5db0aea99: 3281 run, 3 skipped, 0 failed (J-20261201-1445-land-chk-a5ab71-1-15aa1d).

## Open, in the packet's order

1. **T-3291, no commit: waits on people.** No answer in log/events.jsonl or ops/board.md through 12-01 1 PM.
   Ines (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span>, event 2026-11-26 1:25 PM): s11 row 6 (`expired` with `failing_since` keeps the badge) against ADR-007
   2026-10-26 2:40 AM item 1; if she rules for s11, flip that case in WidgetStatus.showsBadge and the tests pinning it
   (WidgetBadgeTests, WidgetStatusTests). Maren: the dark ring's colour (event 11-27 4:47 AM; dark small 2.97 and
   large 2.91 under 3:1, measured again 12-01 in company-scratch/T-4182-idris/wk-t5438/badge-slot.jsonl) and s11's
   stale "At HEAD..." sentence (event 11-26 5:55 PM).
2. **T-2232, no commit:** waits on Ines (event 11-26 1:25 PM): ADR-007 s3 item 5, `peak_mb` as the estimate or the
   lifetime peak. Drafts for either answer: 323de1a27b (refs/archive/parked/a2/20261129-200430-80399).
3. **T-5481's L1 (Pernille, 2871dfa29e, not blocking):** WidgetTapRouting.lineFile keeps only status.json's
   lastPathComponent, so a failure in pkg/helpers.py opens a project-root helpers.py when both exist; compare the
   path under widgets/<id>/ with the project folder. A follow-up line, not a step here.
4. **T-5482, T-5851, T-5855: replay** from parked/a/20261201-071957-24474: a9698a9835 (T-5482, done), e268fd8550 +
   3efb26cf3d (T-5851, fold into one commit; 3efb26cf3d also carries Pernille's two T-5482 notes), 0a20930a39 (T-5855
   partial: L1, L3). T-5855's rest: L2 <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>.no and L4 lift.go's case are Maren's (spec.md 12.12); L5, the card on
   the row that moved it (frame 18), is not built.
5. T-6458 and T-6459 need T-5481 and T-5273 merged; this branch carries both.

## Run notes

- The build-for-testing job runs the whole unit target (about 15 min); the plan's unit line then reads that job.
  RunLogUITests about 7 min. widgetkit_check.sh boots its own Simulator at most once per 45 min (exit 75 inside
  that gap); BadgeSlotCheckTests took about 20 min at load 140.
- Before building a step, look for parked work: `git branch -a --contains` / `git log parked/a/... ^main`. This
  session rebuilt T-5438 before finding the parked partial (its whole version replaces it).
- Docs boxes still stale against code they anchor (not this branch's doing, but T-5438 adds a read): extension.md
  "The widget only reads the saved drawing" and script-to-home-screen.md "The widget reads it" (TreeProvider also reads
  status.json and, for the large error card, the run log's tail). Re-read and move their checked: with a reword.
- StateCardView's static family helpers are called from the provider and StateCardWords, so they are `nonisolated`
  (a View's statics are main-actor).

## Lane a2, 12-03 night (T-6716 only)

- T-6716's seen part (light and dark on the iPhone 17e Simulator, 18 shots) is on personal/a2 as 911b3c4ad5, with the
  kept T-4638 piece (606e7c90d3 and its review record) taken in. The plan names T-6716 a step of T-4477, not of T-4182.
  The two things seen but not fixed went to T-6923.
{% endraw %}

</div>
