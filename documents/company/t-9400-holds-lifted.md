---
layout: "default"
title: "T-9400: the holds put in for Build 21, and when each was lifted"
section: "documents"
description: "Odalys, 12-14 (checked 6:05 to 6:11 PM ET against main at 9ed5dec653). The ask: Evan on #503 at 5:24 PM ET (c7715931123): &quot;resume all work and lift any holds that were implemented if safe&quot;. This is information for the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9400-holds-lifted.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 54 · Mon Dec 14</span><span><code>ops/plans/T-9400-holds-lifted.md</code></span></div><h1>T-9400: the <span title="What keeps an idea below the top: the cap that applies to it now.">holds</span> put in for Build 21, and when each was <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span></h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 12-14 (checked 6:05 to 6:11 PM ET against main at 9ed5dec653). The ask: Evan on #503 at 5:24 PM ET
(c7715931123): "resume all work and lift any holds that were implemented if safe". This is information for the
company's own switches. It does not reach a gate or a ban (charter 57, 58).

Build 21's timeline from the record:
- Gate test green at 5:13 PM ET (add758fc4e).
- Upload started at 5:26 PM ET (07a071cbdc) and exited 0 at 5:30 PM ET (b33fb82adb, ops/testflight-internal.tsv).
- Posted on #503 as on internal TestFlight at 5:30 PM ET (c7716083355; commit 80e5917678).

Every hold placed for Build 21 had been lifted by 5:34 PM ET, four minutes after the upload finished, except one. That
one (T-7598) is still held, but for the Mac mini's load, not for the build. This file found nothing still in force
that it could lift itself, so it changes no switch.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" data-n="1" style="--tw:1320px" markdown="1">

| # | Hold | Where | Placed (when, by) | Lifted (when, how) or why kept |
|---|------|-------|-------------------|--------------------------------|
| 1 | Quiet window, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b's side: Jeremy's account starts no new work sessions | ops/dispatch.json `sessions.b` 3 -> 0 | 3:18 PM ET, by main's coordinator (Operator) under Evan's A on #535 (3:17 PM ET); commit 732e545598 | **Lifted 3:57 PM ET**: main's coordinator ended the window early because the work already running never drained and the gate never found 40% idle. `sessions.b` went back to 3 (fd72222b94). On main now: `b: 3`, `a: 3`, `main: 4`. |
| 2 | Quiet window, main's side: no new agent or merge, and the three build sessions start no new test runs | Main coordinator's own session (no file). <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">Ruling</span> in log/rulings.md and handbook/rules.md, 12-14 3:17 PM ET | 3:18 PM ET, main's coordinator, same ruling | **Lifted 3:57 PM ET** with the window (#503 c7713709145). Main's record shows new merges and agents after it, e.g. T-9273 merging at 4:57 PM and T-8659 at 5:06 PM. |
| 3 | Mac mini load check switched **off** for Build 21's gate runs (the reverse of a hold: a safeguard taken down) | ops/xc_gate.json `on` | Off at 4:34 PM (a3d1e36cb1, #536), 4:47 PM (f083f017fa) and 5:02 PM ET (79a4e5bfda, #538) | **Back on** at 4:45 PM (5e93ab8929), 4:58 PM (cb41233fc8) and 5:14 PM ET (add758fc4e). **Kept on.** This is the standing 11-25 gate (T-5865), not a hold for Build 21. Both rulings and the 5:35 PM hand-off limit "off" to Build 21's gate run only. Turning it off again would go past a recorded decision, and the Mac mini ran at load 10 to 36 all afternoon. On main now: `"on": true`. |
| 4 | T-7710 (with T-8677) and T-8712: merge after Build 21 | Main's in-hand record (.git/main-in-hand.json), why "merging after Build 21" | Not recorded (the record keeps only the latest state); main's coordinator | **Lifted 5:34 PM ET**: both entries moved to `merging` at 5:34:36 PM ET, after the 5:30 PM exit 0. Main's coordinator did it. |
| 5 | T-7598 held, `waits: ["T-8755"]` | Main's in-hand record | 4:16 PM ET, main's coordinator | **Kept (not lifted by me).** Its T-8755 wait has been spent since T-8755 ticked. Its why, though, is "needs a Mac mini Simulator run (not the MacBook); held while the load check blocks every local run", and that is still true (row 3). At 6:10 PM ET the newest gate row (ops/metrics/xc_route.jsonl, T-9428) read 15.7% idle against the 40% line, and my own `top` read 7.2% idle at load 8.1 on 8 cores. The tick's hold check already flags it (ops/holds_check.json at 6:05 PM ET: "waits on T-8755 with no open issue"). The record belongs to main's live coordinator, so lane b does not write it. Main's coordinator should re-hold it on its real wait, or put it back to building, which only queues on the load check. |
| 6 | Cards #535 (quiet window), #536 and #538 (load check off for the gate run) | GitHub, the company's own cards | Opened 3:14, 3:59 and 4:59 PM ET | **Already closed** at 3:18 PM, 4:36 PM and 5:24 PM ET, each with its answer posted. Nothing to close or comment. |
| 7 | Board lines `- [b]` waiting on Build 21 | ops/board.md | none | **None found.** I read all 14 `- [b]` lines: none waits on T-8755 or Build 21. T-5708 runs the other way: it blocks the next upload and waits on #462. T-7137 waits on #325 and an iPhone. |
| 8 | Other hold switches checked | ops/trim_freeze.json (off since 11-28), ops/lock_in.json (12-06), ops/merge_queue_hold.txt (last 11-22), ops/sync_held_merge.json (off), ops/land_xc_queue.json (on since 12-08, a wait, not a hold), ops/lane_stops.json (no rules), ops/merge_first.txt (the 5:45 PM ET change only adds T-9400's rank), ops/dispatch.json `own_first` (Builder ruling 12-07), no ops/.push_held | Not for Build 21 | **Not Build 21 holds; left as they are.** |

</div>


The two Handbook standing entries for Build 21 (12-14 3:17 PM ET, the quiet window; 12-14 5:01 PM ET, "whatever is needed for
Build 21") end on their own terms. Both are in handbook/rules.md, so any wording change goes by proposal (charter 59).
This file proposes none.

## #503

Main's 5:25 PM ET reply (c7715951482) promised that the TestFlight post would say which holds were lifted. The
TestFlight post (c7716083355) does not mention holds, and nothing on #503 up to 6:06 PM ET did. So one plain comment
went up:

- #503 comment (6:09 PM ET): (private)
{% endraw %}

</div>
