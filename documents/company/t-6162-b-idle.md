---
layout: "default"
title: "T-6162: why Jeremy&#x27;s account (lane b) stopped and stays idle"
section: "documents"
description: "Odalys, 11-29. Investor an Investor #392 c7255036046 (6:19 AM ET): &quot;fix root cause&quot;. Also answers T-6109 (the 1:35 AM ET freeze line, same spell) and Evan&#x27;s 6:26 AM ET #325 c7255112899 (&quot;Is there any work this account\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6162-b-idle.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 39 · Sun Nov 29</span><span><code>ops/plans/T-6162-b-idle.md</code></span></div><h1>T-6162: why Jeremy's account (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b) stopped and stays idle</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 11-29. Investor an Investor #392 c7255036046 (6:19 AM ET): "fix root cause". Also answers T-6109 (the 1:35 AM ET
freeze line, same spell) and Evan's 6:26 AM ET #325 c7255112899 ("Is there any work this account can take?").

## Timeline (ET, Sun 11-29)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Timeline (ET, Sun 11-29), scrolls sideways" style="--tw:804px" markdown="1">

| Time | What | Where |
|---|---|---|
| 12:09 AM | b session (T-6076) ends clean, exit 0 | ops/runs/personal-tick-b.log |
| 12:15 AM to 12:19 AM | b2 session on T-5935, ends clean | same |
| 12:29 AM | personal/b and personal/b2 land on main | same |
| 12:46 AM | b's last good reading: week 19% (resets Dec 5, 2:00 PM), no 5-hour row ("counted as 0%", T-6025) | ops/personal_meter/b.json, personal-tick-b.log |
| 12:47 AM | b session starts on T-5086 (b3 has run since 11:31 PM 11-28) | personal-tick-b.log, dispatch.log |
| 1:01:01 AM | b3 session killed by the in-run check: exit 143; result is_error=True, num_turns=1, 2 `<synthetic>` replies | personal-tick-b.log |
| 1:01:08 AM | b session killed the same way, 7 s later: same shape | same |
| 1:01:10 AM | emergency issue #392 opened: "the session reported a failure outside the known list" | same |
| 1:17 AM | the stop <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> by itself (15 min, trip 1 in a day). evidence(): check-stream says the same refusal; the shape names no field | same |
| 1:17 AM | first reading after the lift: init, 1 reply, clean result of 0 turns, **no usage report** | same ("reading:" lines) |
| 1:17 AM to 1:56 AM | b eligible (score 10.0 to 11.4) but "machine limit reached: memory pressure warn", 0 may start | ops/runs/dispatch.log |
| 1:35 AM | freeze: b stuck, one fresh reading failed; P0 line T-6109 and issue #393 opened | dispatch.log |
| about 1:56 AM | b's 12:46 AM reading passes 70 min (METER_FRESH_MINUTES): b becomes "not eligible (reading stale)" | dispatch.log |
| 2:00 AM | the **main** account's week resets (main beat 2:28 AM: week 1%); b's week does not reset until Dec 5 | dispatch.log |
| 2:28 AM on | each pass: "refresh b slot 1 ... starts with no task to read it", tick b says "no task: 0 on the menu", then "no usable reading", every 17 to 21 min | dispatch.log, personal-tick-b.log |

</div>


## Cause 1: the 1:01 AM failure, and why it fell outside the known list

What the records show: both sessions of the one account failed within 7 seconds of each other, each with a
failed result of one turn and two `<synthetic>` replies (replies Claude Code writes itself, for an API error, not
model text). An account-wide refusal by the API is the one thing that hits two sessions at once.

Why it is "outside the known list": rules/personal_lane.py (Investor-owned) knows one failed result, the session
limit (`api_error=usage_limit_reached`, status 429, `terminal_reason=api_error`), and two benign event errors
(`rate_limit`, `server_error`). Anything else is FAILED. So the 1:01 AM result carried other codes, or a reply
carried another error value (for example an authentication or billing error).

Which one: **the lane's log could not say.** tools/personal_stream_shape.py, the only reader of the stream
allowed to write to the log, printed no error field at all. The stream itself sits in the account's own state folder,
which no session may read (T-4084). That gap is the code cause, and it is fixed (below).

Not the usage limit: b's last reading showed its week at 19%, and when b hit its 5-hour limit on 11-28 (issue
#383) the lane read it as a limit, not a failure.

## Cause 2: why no usable reading has come since

The refresh slot is not a no-op. Each "slot 1 starts with no task to read it" runs tools/personal_tick.sh with
`DISPATCH_TASKS="-"`; it finds no task, and on the way out (last_reading, take_reading) runs `claude -p "/usage"`
on b's profile. That reading runs and ends at once (1:17 AM: 0 s, 0 turns, a clean result), and its one reply holds
no `usage_report`, so tools/governor.py personal-meter says "no usage report" and nothing is written. The tick logs
a failed reading's shape only when it changes (state/reading-shape), so the later "no usable reading" lines are the
same failure with nothing more said.

The same command reads fine for the main account (2:28 AM, 1:53 AM) and for account a (fresh readings from 1:08 AM on),
on the same Claude Code. So the CLI and the parser are fine, and it is **account b's own usage page** that stopped
answering, from the same minute its sessions failed. That is not code. The likeliest reading of both facts together
is that account b's sign-in (or its access to its plan) failed at 1:01 AM. Checking that needs a person on the Mac
mini, and signing in again stays with the Investors.

## Cause 3: why the menu is empty

Not the area, not a claim, not a stale hold. b's area (ops/areas.json "scripts": editor and packages) has work:
`python3 tools/dispatch.py order --json` (with main's ops/runs/.waiting.json) shows **T-5937 startable** now. The
rest wait for reasons that hold: T-4184 is done on a lane, waiting to merge; T-4186's feature session runs behind
T-4182 (they share pywidget/ios/Shared/RunLog/TracebackFold.swift); T-4192 has no step left a session may take;
T-5938 and T-0299 need T-5937.

"no task: 0 on the menu" is what a tick says when the dispatcher hands it "-" (menu_ids reads only task IDs). The
dispatcher hands b "-" because b is not eligible: from 1:17 to about 1:56 AM the machine limit allowed 0 starts
(memory pressure); since then b's reading is stale (cause 2). So the empty menu follows from cause 2. Once b reads
again it is dealt T-5937 at the next pass.

## Fixes

1. **Cause 1 (code), commit e4edf4ed10.** tools/personal_stream_shape.py `shape` prints two more lines:
   `errors:` (the result's api_error, api_error_status, terminal_reason and error, and each event's error, as codes
   only; text prints as "unreadable") and `usage report:` (how many replies carried one, and the content block
   types of those that did not). evidence() and take_reading already print every shape line, so no tick change.
   Because the shape now differs from the stored 1:17 AM one, **the first failed reading of b after this lands logs
   once what /usage returned**, and the next trip names its codes. Test: tests/personal_idle_test.py, red 7 of 8
   before, green 8 of 8 after.
2. **Cause 2: no code fix.** b's /usage stopped answering at 1:01 AM while main's and a's work. A person needs to
   check account b's sign-in on the Mac mini (the Investors' gate). The line logged after fix 1 lands says which.
3. **Cause 3: no code fix.** The area has work (T-5937). The menu fills when the reading does.

Not changed: tools/personal_tick.sh, tools/dispatch.py, tools/personal_claims.py (on the card as likely targets;
none of them holds a cause). The known list itself is in rules/personal_lane.py, which only the Investors change. If
the logged code turns out to be a benign one, that is a proposal for them, not an edit.

## Evidence paths

- ops/runs/personal-tick-b.log, 11-29 12:09 AM to 6:13 AM (the session ends, evidence and reading shapes)
- ops/runs/dispatch.log, 11-29 12:41 AM to 6:22 AM (eligibility, machine limit, refresh slots, freeze T-6109)
- ops/personal_meter/b.json (last good reading, 12:46 AM)
- ops/runs/.waiting.json (main's waiting-to-merge count, 6:21 AM), ops/areas.json
- `python3 tools/dispatch.py order --json` and `python3 tools/feature_session.py due`, run 6:28 AM in the T-6162 copy
- rules/personal_lane.py SESSION_LIMIT_RESULT, BENIGN_ERRORS, result_refusals, event_refusals (read only)
{% endraw %}

</div>
