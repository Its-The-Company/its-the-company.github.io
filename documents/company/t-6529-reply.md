---
layout: "default"
title: "T 6529 reply"
section: "documents"
description: "Evan, here is the held-task sweep you asked for (T-6529)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6529-reply.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 40 · Mon Nov 30</span><span><code>ops/plans/T-6529-reply.md</code></span></div><h1>T 6529 reply</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Evan, here is the held-task sweep you asked for (T-6529).

How I checked: I used the task graph's own red test (tools/site/task_graph.py model(): a "- [b]" box, a "(waiting on #N)" mark, an Investors line, or a step of a feature that main's record holds as "held") on main's board and records, read at 10:29 PM ET.

What it found: 60 red tasks. 10 already name an issue (T-0479, T-0894 on #414; T-4552, T-4557, T-5911 on #412; T-4865 on #411; T-5658, T-5661 on #413; T-6236 on #405; T-1216 on #90). The other 50 show NO ISSUE. None of those 50 is a "- [b]" line. All 50 are steps of 11 features that main's in-hand record (main-in-hand.json, 12 entries) lists as "held". So each hold really sits on the feature, and I dealt with it there.

Each held feature, what I did, and why it stays held:

1. T-4476 Foundations (red, no issue: T-6407). Waits on you: the iPhone checks in #412. I blocked the feature line on #412, so its steps now show #412. Kept until #412 is answered.
2. T-4191 VoiceOver and large text (both steps were already on #414). I blocked the feature line on #414. Kept: it waits on your iPhone check. T-0894 also needs a test run that can set text size, and the local Simulator was turned away by the load limit 7 times.
3. T-5796 TestFlight test widgets (T-5659, T-5660, T-5665, T-6057). Waits on other tasks: T-4556, T-4552, T-0678 and T-4557, then T-2943, whose last step is your App Store Connect read after we upload. I linked T-5659 to those four tasks. Kept: those tasks aren't done. There's nothing to ask you yet, because the upload comes first.
4. T-4183 Gallery (T-4622, T-4647, T-4835, T-5011, T-5708, T-5896, T-6381, T-6502). T-6381 waits on T-6385, the dice premade, because both change the widgets folder. I linked T-6381 to T-6385. Kept for another reason: main keeps the whole feature for T-6381 alone, so the other 7 steps sit idle. Its copy holds nothing that isn't on main except a stash for T-6381.
5. T-4188 Location, steps and notifications (T-0046, T-0047, T-0543, T-0703, T-3554, T-4834, T-5850). Waits on T-4478's batch (T-4556, T-4577), because both change the Runtime folder. I put that on the line as a note. Kept.
6. T-4187 Scripts run and stop (T-0392, T-0447, T-0518, T-2629, T-6159). Waits on T-6473 (the full MacBook test log) and on T-4183's shared examples. Its copy has one partial commit with a test that went red twice. I put the wait on the line as a note. Kept.
7. T-4189 https through iOS (T-3401, T-3822). Kept for another reason: the permission check refused the merge review at about 6:00 PM on 11-29, and a later test call at about 7:40 PM. A refusal stops the item until a person looks at it. Pernille's second copy also holds 23 changed files that aren't committed (T-4202, T-3822).
8. T-4190 Settings and Pro (T-2987, T-2988, T-4688, T-5050, T-5631, T-5742). Kept for another reason: the session ended mid-build at 9:43 PM. Its copy holds 3 commits that aren't on main, plus 1 changed file. A new session picks it up; the board has nothing to <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>.
9. T-4478 Pages (T-4556, T-4577) and 10. T-5795 showcase premades (13 steps, T-6385 among them). Kept for another reason: the record has said "held, session ended" since 9:43 PM, but both copies got new commits at 10:20 PM and 10:27 PM. Work is going on and the record is behind.
11. T-4477 Builder (T-5817, T-6081). No real reason to hold it. Its copy has nothing that isn't on main, nothing has changed since 6:01 PM, and its note only says the steps are left. This should be lifted.

What is left for main's own session: I didn't change main's in-hand record. Only main's session writes it, and it is working on T-4478 and T-5795 right now, so a write from another copy could undo one of its own writes. It gets these four changes to make:
- Lift T-4477 (stopped, so its steps can be dealt again).
- Free T-4183's other 7 steps: commit T-6381's stash in its copy first, then stop T-4183 the same way.
- Bring T-4478 and T-5795 up to date (building, not "session ended").
- Put the task waits on the record: T-4188 waits on T-4556 and T-4577; T-4187 waits on T-6473.

The other kinds of hold:
- board.py held on main: 0 lines held by nothing.
- ops/trim_freeze.json: off since 10:14 AM on 11-28 ("Stop the freeze permanently"). Nothing to lift.
- ops/lane_stops.json: no stop rules in force.
- dispatch order (what hand-out reads): every other line that isn't startable waits on an open task it needs, on its account's free slots, or on a merge (72 lines are done in a copy and waiting to merge). None of those is a <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> without a reason. T-5820, your App Store Connect line, needs T-2943, so the graph shows it as waiting, not red.

Counts: 50 red with no issue (in 11 held features), 0 issues opened, 2 feature lines blocked on existing issues (#412, #414), 2 task links and 2 wait notes added, 0 lifted by me (T-4477 is ready to lift, by main's session), 11 features kept, with the reasons above.

(Operator, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b2)
{% endraw %}

</div>
