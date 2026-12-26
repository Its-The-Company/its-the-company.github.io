---
layout: "default"
title: "T-10509 handoff: the nine blind iPhone tests that are left"
section: "documents"
description: "Plan: ops/plans/ux-tests.md, sections 3, 4 and 9. S below is &quot;/Volumes/SANDISK SSD/company-scratch&quot;."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-10509-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-10509-handoff.md</code></span></div><h1>T-10509 handoff: the nine <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> iPhone tests that are left</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Plan: ops/plans/ux-tests.md, sections 3, 4 and 9. S below is "/Volumes/SANDISK SSD/company-scratch".

## Done

- Three runs on Build 25 (12-25, 12:37 PM to 1:01 PM ET), all three allowed ones used: `b25b-1-gallery` gave up,
  `b25b-2-script` passed, `b25b-3-blocks` gave up. Steps, notes and pictures: ops/evidence/ux/2026-12-25/.
- Findings, each marked new, planned or against the plan: S/T-10509-odalys/findings-b25.md; that day's report.md is Maren's,
  testflight-comparison.md Wrenna's. What was planned per screen: S/coord/T-10509-planned-changes.md.
- The phone was freed at 1:07 PM (app.pywidget deleted). Our two test runners are still on it.

## Before a run: all of these

1. **An Investor's word for Build 26.** None yet: "Don't start Build 26 until we say so" (an Investor, #503 c8072637920).
   Prepare nothing for it before. The rows of ops/plans/builder-ready.md and its rehearsal come first. On the board
   T-10509 also needs T-13242, T-13243, T-13244 and T-12697; with all four done, this word is still required.
2. **The switch**, ops/ux_runs.json: "on", 9 for Build "26". It must name the newest <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> about these tests: a later entry
   in log/rulings.md that names them shuts it until someone has read that entry and named it. A build with another number
   has no runs.
3. **The count**, company-jobs/ux_runs_used.json in git's common folder: none for 26 on 12-25. A tester that starts uses one
   up, even when the run fails. Never edit it to win a run back; #651 was the Investors' word for one run.
4. **The goals.** Maren writes three about editing a widget that is already placed, and what counts as passed: by hand, in
   code, by asking the AI. The Build 25 goals measured placing. Each must pass `tools/ux_run.py check-goal`.
5. **The widget placed beforehand** needs T-13242: with --app the tool deletes the app and its widgets first, and
   without --app it refuses, as the run names no build.
6. **The AI goal** needs T-11993 (the key; plan section 7), and Evan told that the key's last four characters can show in a
   picture. If it isn't ready, ask the coordinator; don't put another goal in its place.
7. **The tool's faults** (T-13242, T-13243, T-13244), above all the keyboard missing after
   typing: editing is mostly typing. After a fix lands, section 9 of ops/evidence/ux/2026-12-25/report.md says which goal
   to run again, each on an Investor's go.
8. **The phone**: the coordinator gives it; no other test on it, unlocked, on its cable, Home Screen not jiggling.
9. **The signed runner**: S/T-10509-odalys/b25/runner/, started from the .xctestrun in it. disk_sweep deleted the first one,
   idle 3 hours; this copy was whole at 6:58 PM ET 12-25. Check that it exists,
   `codesign --verify --strict --deep` passes, and pywidget/ios/UXDriver on main matches the copy it was built from (S/T-10509-odalys/wt). If not, build it again with step 2 of S/coord/T-10509-ready.md. Never
   `tools/xc_run.sh --device`: it lets Xcode change the Investors' Apple account.
10. **Build 26's app**, signed for development, from its own archive, with its commit.

## The nine, in this order

My proposal; Maren may change it before the first run, not after. One after another, never two at once, and a round is
read before the next starts, so a fault of the tool costs three runs at most.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The nine, in this order, scrolls sideways" data-n="2 3 4" style="--tw:320px" markdown="1">

| Round | By hand | In code | Asking the AI |
|---|---|---|---|
| 1, persona `new` | 1 | 2 | 3 |
| 2, persona `careful` | 4 | 5 | 6 |
| 3, persona `python` | 7 | 8 | 9 |

</div>


Command: step 3 of S/coord/T-10509-ready.md, with Build 26's app and commit and new names (`b26-1-hand-new` and so on), and
`--ai` for the AI goal. Same tester (sonnet) and limits for all nine. In the background, timeout 3600000.

After each: exit 0, harness_faults empty, tester_calls equal to the lines of steps.jsonl, then every picture. A folder ending
in -harness-fault, or a tester that is refused: stop and tell the coordinator. No retry and no new wording.

## Privacy

- Look at every picture, note and last word before `git add -f <file>`, one file each, never a folder. The folder is ignored
  by git on purpose.
- Leave out any picture with the Game Center banner (right after the first choice in the app) or iOS's widget list with
  local weather. Never write the nickname, the place or the weather anywhere.
- **Never commit** (12-25; they are still in the main folder on this Mac): b25b-1-gallery 0005, 0057 to 0060; b25b-2-script
  0007, 0027, 0028, 0030; b25b-3-blocks 0004, 0067 to 0069.
- After an AI goal, look for the key's last four characters in every picture too.
- Free the phone: delete app.pywidget only (S/T-10509-odalys/free_phone.py), check that it is gone, tell the coordinator.

## Last step

ops/evidence/ux/pilot/report.md, with a line "Recommendation:" (keep, change or stop): all twelve runs, each finding with its
pictures, the runs that hit it, severity, cause and fix, and the comparison with TestFlight. Someone who didn't run them writes
it. Then the summary on #503; Evan decides.
{% endraw %}

</div>
