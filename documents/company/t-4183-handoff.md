---
layout: "default"
title: "T-4183 handoff"
section: "documents"
description: "Board notes on the steps below were checked 12-05 at 3 PM; only T-4468 changed (this session&#x27;s note, in the lane outbox). On this branch, waiting to land: 6483477f17 (T-4468 partial: the build 14 phone check and its\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4183-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 45 · Sat Dec 5</span><span><code>ops/plans/T-4183-handoff.md</code></span></div><h1>T-4183 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Board notes on the steps below were checked 12-05 at 3 PM; only T-4468 changed (this session's note, in the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> outbox).
On this branch, waiting to land: 6483477f17 (T-4468 partial: the build 14 phone check and its card), and the handoff,
memory and outbox commit after it. Records only; no app code.

## What each open step waits on (none is buildable by a session)
- T-4468: a person's iPhone check on build 14 only. Card ops/requests/t4468-premade-pages-phone-card.md (Investor test
  card, passes request_card.py --action), plan ops/plans/T-4468-phone-check.md (each step's source at e90d9bcfc47d).
  Not posted: the Operator posts it as build 14's one iPhone-check issue, other build-14 checks added first, then
  blocks the line on it. When the answer comes: all seven pass, tick T-4468 with the recording; each "not" is a fix.
- Two things read from the code at e90d9bcfc47d, not yet seen on a Simulator (reported, not built):
  1. The Builder's Setup size control (BuilderSetupDisplay) labels families with BuilderMoves.Words.size, which names
     only system sizes, so Countdown's likely reads "accessoryCircular" etc. Card step 1 asks the phone for the names.
     Needs a board line (owner of T-7105's follow-ups) if a Simulator shot confirms it.
  2. A Get copy's whole-widget tap opens its code by default (When tapped reads "Opens its code"); "Open its Page" is a
     choice. Card steps 4 and 5 record both. A product question, not a bug, unless the Investors want the Page first.
- T-5708 (Maren): the Investors' approve, card #462 (deadline 12-08); its line is blocked on it.
- T-6971 (Maren): L4 only, Simulator shots; needs a person at a Simulator, and T-5708's approve.
- T-6820: withdrawn by Evan's pick A (#325 c7360113379, 12-02 5:01 PM). The coordinator closes the line.
- T-6822, T-6823, T-6824: T-7105 on main (3ee7bd5385) retired WidgetScreen.swift and covers them in the Builder's
  Setup/Edit tabs. Each waits on a rewrite or close by the coordinator (my 12-04 8:30 AM notes say what is missing).
- T-6826, T-6827 (and T-6828..T-6830): out of 1.0, spike T-6825 said no (Operator 12-02 7:16 PM). Lines to close.
- T-6831, T-6808: need the coordinator to rewrite or close (T-6831 needs T-6830; T-6808 is the parent of the above).

## <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">Parked</span> refs still relevant
- parked/b2/20261203-221910-62051: T-6822 partial (82cbc3f3f6) and T-6824 (2f0debd7f3). Don't restore onto a lane;
  for T-7105's owner to reuse or close.

## Next session
- Build only once a line above is rewritten, or the build 14 phone check comes back with fixes to make.
- If a later build replaces 14 before the card is posted: update its build number, upload time, deadline and commit,
  and recheck the steps against that build's code (Get, Setup, the samples, WidgetPlacement's names).
- Run xcodegen + build-for-testing only when a step is actually being built.
{% endraw %}

</div>
