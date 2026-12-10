---
layout: "default"
title: "T-7117: hold unreviewed work in place until its review"
section: "documents"
description: "A lane&#x27;s branch whose only red is its review (no review record from tools/personal_tick.sh merge_now, or RED at review from tools/merge.sh review_first) is no longer parked. Its ready marker stays, the hold is written\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7117-review-hold.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 47 · Mon Dec 7</span><span><code>ops/plans/T-7117-review-hold.md</code></span></div><h1>T-7117: hold unreviewed work in place until its review</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 2026-12-07. From T-7053 (littles_wait over its limit, 12-03).

## What changed

A <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s branch whose only red is its review (`no review record` from tools/personal_tick.sh merge_now, or
`RED at review` from tools/merge.sh review_first) is no longer <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>. Its ready marker stays, the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> is written
to `.git/personal-ready/<lane>.review` (tools/review_hold.py), tools/dispatch.py review_deal deals the lane's next
free slot `review` instead of `-` (only with machine room), and that slot's tick (personal_tick.sh review_only)
starts one review-only session in the lane's worktree, by a worker who wrote none of the app code and has not read
it yet. Its record lands on the next land_now. <span title="A measured fact that holds a grade below a letter, however good the rest is.">Cap</span>: 6 hours after the first review red of the same work (its first
tip), or 2 review sessions with no record; the next review red then goes back to its author as before, the reason
naming why the hold ended.

Known limit: a reviewer who finds the change wrong records nothing and notes the line; the lane gets a second
reader before the branch goes back (at most 2), where the main plan sends a "not right" note back at once.

## Before

Measured with ops/plans/T-7117-review-share.py on the main checkout's ops/metrics at 3:30 AM ET 12-07: each task in
ops/metrics/waiting.jsonl gets the hours between rows (gaps over 3 h skipped), set to the cause of its latest
send-back in ops/metrics/sent_back.jsonl at or before that row (the row's tasks and returns, plus the task IDs its
parked ref's commits still name). Review = "no review record" or "RED at review".


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Before, scrolls sideways" data-n="2 4 5" style="--tw:839px" markdown="1">

| Window (UTC) | Waiting task-hours | Review | Traced to a send-back | Review of traced | Send-backs, review reds |
|---|---|---|---|---|---|
| 11-30 8:00 AM .. 12-07 8:00 AM (7 days, the "before") | 2048 | 291 (14%) | 1029 | 28% | 52, 14 (17 tasks) |
| 12-01 12:00 AM .. 12-04 2:00 AM (T-7053's window) | 1158 | 102 (9%) | 581 | 18% | 19, 6 (9 tasks) |

</div>


T-7053 read 25% for its window (262 of 1037) by also counting the ticks' "is parked" lines; this script does not
read the tick logs, so half the hours trace to no send-back ("none found"). The after-measure runs this same
script, so the two are comparable with each other, not with T-7053's figure.

## After

Board line T-7626: the same script over the 7 days after this merges; the review share should fall toward 0, with
the review sessions' count and how many recorded a review beside it (tick logs: "review-only session").

## Re-check, 2026-12-10

The work reached main at 4:06 AM ET 12-07 (75289b085f, 5347c19ba3), but the board line stayed open. Checked again on
main at 0f42b6ca6e, after T-7944's changes to the same files: tools/review_hold.py is unchanged (cap HOLD_S 6 h,
TRIES 2), and tests/merge_turn_test.sh passes 33, tests/personal_pool_requeue_test.sh 199, tests/personal_pool_test.sh
65, tests/dispatch_test.py 157, and the own_first, merge_mode and hold dispatch tests pass. The after-measure is still T-7626
(not before 12-15), using the same script.
{% endraw %}

</div>
