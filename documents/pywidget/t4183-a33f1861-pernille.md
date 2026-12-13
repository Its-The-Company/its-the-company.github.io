---
layout: "default"
title: "Review: T-4183 lane, a33f186199 (T-4468 Distance shot, partial) and 7783d58750 (handoff), Idris"
section: "documents"
description: "65b5bc36bb and ad27e0adbe are the commits I passed in 0e07a4ac1f. Same patch-id as 1df22cde39 and e13f7a46a2"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4183-a33f1861-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 52 · Sat Dec 12</span><span><code>pywidget/docs/reviews/t4183-a33f1861-pernille.md</code></span></div><h1>Review: T-4183 <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>, a33f186199 (T-4468 Distance shot, partial) and 7783d58750 (handoff), Idris</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille, 2026-12-12 ~6:50 PM ET. Branch personal/b; whole branch read from main (`main...HEAD`):
65b5bc36bb (T-8111's 17e picture), ad27e0adbe and 7783d58750 (handoff), my 0e07a4ac1f and its record 83a831062c,
and a33f186199. No app code changed. No Xcode run by me; none is needed.

## Verdict: PASS (with Lows)

## What I checked

- **65b5bc36bb and ad27e0adbe are the commits I passed in 0e07a4ac1f.** Same patch-id as 1df22cde39 and e13f7a46a2
  (7c7aabac0b40, b11aac8850a0); rebased, not changed. The size-menu PNG is still SHA-1 ec8eb1dc..., the bundle's
  `t8111-countdown-size-menu`. Seen again: Countdown's Setup, Size menu open, Small ticked, Medium, Extra large,
  Extra large portrait, divider, Lock Screen circular, Lock Screen rectangular, Lock Screen inline.
- **The Distance picture is the run's own.** pywidget/app-guide-shots/t4468-4-distance-setup.png, 1170x2532, SHA-1
  f58cb171...; the attachment `t4468-4-distance-setup` exported from ops/runs/t4183-shots-1212.xcresult has the same
  SHA-1 (it is the scratch file 988FE0EA...). "Copied unchanged" is true.
- **It says what the subject claims.** Distance's Setup, Small; Places: Lisbon (first), Station; widget "TO LISBON,
  1,618 km, South of you, as of 6:04 PM" with a south arrow. Lisbon was chosen by the test, not seeded: the run log
  (xcodebuild-20261212-180214.log, lines 179-216) types Lisbon into City, taps "Lisbon, Portugal", names it, saves.
- **The figure is computed, not canned.** xc.sh sets the Simulator at 53.27,-9.05 (tools/xc.sh:332). Great-circle
  distance to Lisbon (38.7223,-9.1393) is 1,617.6 km, so 1,618 km, due south. The widget used the live fix.
- **The test can no longer pass on "no location yet".** PremadePageUITests.swift:485 requires "Lisbon" and "of you";
  the spoken attachment reads "Lisbon, 1,618 kilometers, south of you, as of 6:04 PM". This closes my 12-11 L that
  Distance's widget check proved nothing. Passed on iteration 1 of 2 (log line 249), 80.9 s.
- **Host.** host_keep.jsonl 6:38:29 PM, task T-4468, wt personal/b, code 0, 50 suite/interpreter keys on both
  interpreters (3.9 system, 3.13 Homebrew). I did not recount 7742.
- **Units fault.** On main's board as T-8372 (line 130, Idris, P2, part of T-4183) and T-8375 (line 455, the
  duplicate, noted). The handoff's cause is right: `"default": "device"` sits in catalog/distance.json:62 and
  distance.py:41, outside the options metric/imperial, and distance.py:90 reads `store.get("units", "metric")`.
- **Partial.** No Plain/Evidence/ws trailers on a33f186199, so it closes no step. Correct for a partial.

## Findings

- **L1** The handoff (7783d58750, 6:30-6:50 section) lists "Pernille's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> on 46501714ba" as still owed for
  T-4468's finishing commit. It was given in 0e07a4ac1f (6:24 PM), earlier on this branch: acceptable. The next
  session should cite it, not wait for it.
- **L2** The handoff says T-8375 "carries a note 'duplicate of T-8372'". At 6:46 PM main's board line 455 carries no
  such note; it sits unapplied in the uncommitted ops/lane-outbox/b-1797118809880715000-68060.json. True once the
  outbox drains; check then.
- **L3** My 0e07a4ac1f L1 is unfixed and has spread: a33f186199's message quotes the spoken words as "south of you
  as of 6:04 PM" (the attachment has a comma after "you"), and the 4:36-6:25 section still has it. The message
  cannot be amended; fix the handoff.
- **L4** The handoff header says ~6:50 PM and the session 6:30-6:50; it was committed at 6:40 PM.
{% endraw %}

</div>
