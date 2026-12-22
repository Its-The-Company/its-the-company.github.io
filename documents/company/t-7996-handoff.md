---
layout: "default"
title: "T-7996 handoff: seeing shared data on the Home Screen"
section: "documents"
description: "Shared data itself is built and on main (282893f675). Nothing of it has been seen on a Home Screen, and there is no picture. This session wrote the check that would show it, found faults on the way, and did not get a\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7996-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 62 · Tue Dec 22</span><span><code>ops/plans/T-7996-handoff.md</code></span></div><h1>T-7996 handoff: seeing shared data on the Home Screen</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Board line T-7996 (P0, Investor an Investor #325 c7575523790). <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">Lane</span> a2, session of 2026-12-22, 10:22 AM to 1:15 PM ET,
branch personal/a2. The line stays open. No app code from this session is on the branch: 006c670ca5 went in and
2f35575c4a took it back out.

## Where it stands

Shared data itself is built and on main (282893f675). Nothing of it has been seen on a Home Screen, and there is no
picture. This session wrote the check that would show it, found faults on the way, and did not get a finished Simulator
run of the final code. Of three hours, about 55 minutes went to one run waiting for the Mac mini, and 26 more to a run
that never started.

## What is kept here (ops/plans/T-7996-handoff/)

Apply in this order, from the worktree's root, with `git apply`. Both applied cleanly at 2f35575c4a, whose app code is
main's at 9366428c8e.

1. `1-fixes.patch`. A sign-out or another iCloud account runs every widget that showed shared data again; a box that
   arrives from iCloud after a sign-out can't reach the next person; the Save to shared words say whether the tap opens
   PyWidget on this iOS; the docs page; SharedSeed (PW_SEED_SHARED, a made-up iCloud, Debug builds only) with its guard
   test. **Never built or run in the app.** Its 7 SharedSyncTests pass on the Mac outside the app, and the late-box tests
   fail on the reviewed code.
2. `2-screen-test.patch`. SharedDataSeenUITests (Groceries, Our list, Thinking of you and Daily canvas on the Home
   Screen, light and dark, and the Builder's button and form) and its one entry in UITestLaunchScanTests. Type-checked
   only.

`review-006c670ca5.md` is Pernille's review of the first version: not passed. Patch 1 answers its findings 1, 2, 3 and 6.
Findings 4, 5 and 7 and the first of the smaller ones are T-12014.

## What to do next

1. Apply both patches. Start the runs first, before reading further: the queue is the slow part.
2. The whole unit target (`-only-testing:PyWidgetTests`), then `-only-testing:PyWidgetUITests/SharedDataSeenUITests`, on
   the iPhone 17e Simulator. Two runs, so a red screen test doesn't hold the privacy fix.
3. If the unit target is green, commit patch 1 without waiting for the screen test. The fault it fixes in main is real:
   after a sign-out, widgets keep drawing the last account's data until PyWidget next runs them.
4. Look at every picture of the screen test. In its only run, on 006c670ca5's seed, Daily canvas was never sent. By
   reading, the seed's own project was wrong (it bound "paint", which the source doesn't list); patch 1 corrects that.
5. Review by someone who wrote none of it (Pernille read the first version), then `tools/merge.sh review`.
6. Maren reads the two Save to shared sentences.

Three other tests went red once and passed on retry in the 11:43 AM ET run: AIPreviewSandboxTests
testTheSecondLayerRefusesEveryEscapeInsideTheSandbox, BridgeTests testT3364Distance... and testT3364Progress.... None
uses shared data; Idris counts many earlier retries of each.

## Investors (#487)

The signing result is posted (c7960579814, 12-22): builds 22 and 23 carry the iCloud, Push and Game Center entitlements
and uploaded without error. They were told not to do step 15 yet. Still owed there: the word that step 15 is due, with the
record types and where the deploy control is. It waits on the canvas types (T-8764) and on the types existing in the
development environment, which takes a signed-in development build or an Investor making them in the Console. The check
between two iCloud accounts on TestFlight builds comes after step 15.
{% endraw %}

</div>
