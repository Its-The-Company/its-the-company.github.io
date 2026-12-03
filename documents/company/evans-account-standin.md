---
layout: "default"
title: "Sessions typed into the Mac mini on Evan&#x27;s account"
section: "documents"
description: "an Investor, typed into the Mac mini session 11:13 PM ET 12-02: the hand-off to Evan&#x27;s account in full swing when the main account runs out (its week was at 98%; it resets 2:00 AM ET 12-06), and (11:18 PM) BYOK and\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/evans-account-standin.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 42 · Wed Dec 2</span><span><code>ops/plans/evans-account-standin.md</code></span></div><h1>Sessions typed into the Mac mini on Evan's account</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
an Investor, typed into the Mac mini session 11:13 PM ET 12-02: the hand-off to Evan's account in full swing when the
main account runs out (its week was at 98%; it resets 2:00 AM ET 12-06), and (11:18 PM) BYOK and Previews built on
Evan's account in direct Mac mini sessions this week (log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md 2026-12-02 11:18 PM; #437). an Investor #325
c7365678137 (9:37 PM): the main account's jobs pass to other accounts. Until T-6902 starts the coordinator and the
report runner on whichever account has usage by itself, an Investor starts these sessions by hand.

An Investor starts each one in Terminal on the Mac mini:

    cd ~/itsthecompany
    CLAUDE_CONFIG_DIR="$HOME/.claude-personal/a" claude --model opus --effort high --permission-mode auto

and types one of the two opening lines below. Each session is a Direct session on Evan's account
(tools/direct_session.py records it as account a). Its memory folder is Evan's profile's, not the main account's, so
each session first reads the main account's memory index:
[local folder] (and any memory it names that the
work touches), then `tail -60 log/rulings.md`.

## 1. The stand-in coordinator

Opening line: `Read ops/plans/evans-account-standin.md and act as section 1, the stand-in coordinator.`

1. **Only while main's coordinator is not running.** `pgrep -f '^claude -p # The coordinator'` (a PID: it runs; exit
   1: it doesn't). Not `... | grep -v grep`: the coordinator's prompt text holds the word grep, so that drops its line
   and reads "not running" (12-02 11:25 PM, the stand-in started beside main's running coordinator and stopped). If one
   runs, say so to the Investor and stop: two coordinators would build the same features.
2. **Be the coordinator.** Read ops/coord_handoff.md, then follow ops/prompts/coordinator.md as the main account's
   kept-running session does, with these differences:
   - It runs on Evan's account. Name it that way on the main thread ("the stand-in coordinator on Evan's account").
   - main's features in hand carry over unchanged: `python3 tools/dispatch.py main-feature --list` names each one, its
     state and its copy; keep recording through `main-feature` exactly as the prompt says, so lending still reads it.
   - Leave the editor feature T-4186 and its steps alone (held on #437 for section 2).
   - Wait with `tools/inbox_wait.sh 1800` (run in the background, timeout 1860000), not 5400: no report notice wakes
     this session (step 3), so it looks at least every 30 minutes.
3. **Reports.** The report runner starts reports on the main account's login only, so with main out they fail. At
   this session's start, set ops/report_run.json to `{"on": false}` (keep its other fields), commit that file by path
   and say so on the main thread. Then on each wake from 5:45 AM and from 5:45 PM ET: run
   `GOVERNOR_REPORTS=1 python3 -I tools/governor.py decide --dry-run --now <today 06:00 or 18:00, ISO with -05:00>`;
   when its `run` is morning, evening or weekly and reports/last_report.txt does not already show that report sent,
   run `python3 tools/report_facts.py --kind <run>` and start one background report agent described
   "[report] <run>" with ops/prompts/work.md's "A report due" packet (coordinator.md step 5). One report each time.
4. **Hand back.** At 2:00 AM ET Sun 12-06 (main's weekly reset), or when T-6902 has landed. Not for main's coordinator
   running before then: an Investor #325 c7371990156 (3:13 AM 12-03, log/rulings.md) keeps the stand-in in charge through
   the keeper's short main runs, which check the inbox and end. Step 1's check applies only at the stand-in's start.
   Then: set ops/report_run.json back to `{"on": true}`, write ops/coord_handoff.md as step 6 of the
   prompt says, commit both by path, say so on the main thread, and stop.

## 2. BYOK and Previews (#437)

Opening line: `Read ops/plans/evans-account-standin.md and act as section 2, BYOK and Previews.`

1. Read #437, the T-4186 feature line on ops/board.md, and its open steps (each held "waiting on #437"). The steps run
   here by name; no <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> deals them while #437 is open.
2. **First, Jeremy's account's unmerged editor work.** Jeremy's account ran a T-4186 session from 9:53 PM ET 12-02
   until the 10:56 PM power cut; at 11:20 PM its lane branch personal/b held one commit not on main (T-0635, the
   amber search-match pictures). Check `git log main..personal/b` and the branches under <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/b, parked/b2 and
   parked/b3 for commits naming T-4186 or its steps, and land what is not on main yet through tools/merge.sh before
   building anything new, so nothing is written twice.
3. **Build** as the coordinator builds a feature (ops/prompts/coordinator.md step 3): one copy under
   /Volumes/SANDISK SSD/company-scratch/T-4186-<worker>/wt, the files registered with `python3 tools/claim_paths.py add
   <step> --owner <worker> <paths>` while they are worked, Pernille's review, then `tools/merge.sh --task <step>`,
   which ticks the step. BYOK (T-6859, Edit with AI with the person's own key, Pro only) and the previews steps first.
4. **Track** on #437: one comment per merged step or blocker, plain English, times with AM/PM.
5. When every step has merged, the feature's evidence is taken and T-4186 ticked as the prompt says; close #437 then.
   Closing #437 earlier gives the open steps back to Jeremy's account's lanes.
{% endraw %}

</div>
