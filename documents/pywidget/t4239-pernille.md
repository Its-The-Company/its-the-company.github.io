---
layout: "default"
title: "T-5656: review of T-4239 (Idris, f8da0f2f62): a let-go widget pass is cancelled, its limit sums the real run ceiling"
section: "documents"
description: "PASS with notes. The pass recorded on 11-24 stands. L3 is fixed on the path it was written about: a pass WidgetPasses lets go is cancelled, starts no widget after the one in hand, and writes no row for an id it did not\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4239-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 43 · Thu Dec 3</span><span><code>pywidget/docs/reviews/t4239-pernille.md</code></span></div><h1>T-5656: review of T-4239 (Idris, f8da0f2f62): a let-go widget pass is cancelled, its limit sums the real run ceiling</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille, 2026-12-03. Independent review (Commandment 13). I read the code only. I changed no code and
started no Xcode run, and I ran no mutants: every "fails when its fault comes back" below is by reading, except the
three tests the red-first run shows red. Read: f8da0f2f62 (`git show`, on <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/T-4239-for-review) against L1 to L5
of my review of T-3900, [`pywidget/docs/reviews/t3900-pernille.md`](t3900-pernille.html); its follow-up 61f6ce980c (the T-5788 review's
M1); and main at e3a9006557 for `pywidget/ios/App/Bridge/WidgetWriter.swift` and
`pywidget/ios/Tests/WidgetStepTimeoutTests.swift`, with what they reach today: `BackgroundBatch.swift` and
`RefreshBatch.swift` (T-0793, from 11-26), the stop <span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">ladder</span> and busy timer in `PyBridge.swift`, `BridgeLimits`.
Line numbers are main's at e3a9006557 unless named.

## Where this stands

This file is late. The pass itself was recorded on 11-24, before any written review existed:
`ops/reviews/e11460c1606b1de9901af248ae4ec3127a34774a363df742ce0f3d5efbd08eff.md` (commit 24987b6949), my pass on
the re-review of bb83cb717b. The first review of f8da0f2f62, in the T-5788 landing round, found M1: the cancel ended
`RunResultSink.collect`'s `for await` at once, so a let-go pass wrote its queued run's row with no `finished` record
while the run could still be going (ops/board_notes/T-5788.md, 7:4x AM 11-24). Idris fixed it in 61f6ce980c.
T-4239 landed as 40f88e98c6 and 61f6ce980c. Its merge ended 9:53 AM ET 11-24 (ops/metrics/merge.jsonl: app-host
green 792 s, app-unit-tests green 1225 s, review green). This file writes that review down and adds what main has
changed around it since.

## Verdict

**PASS with notes.** The pass recorded on 11-24 stands. L3 is fixed on the path it was written about: a pass
WidgetPasses lets go is cancelled, starts no widget after the one in hand, and writes no row for an id it did not
reach. L4's sum is now true: 85 s, from the run's real 10 s ceiling. L1 was already fixed by T-4277 and now has a
test. L2 is a recorded decision to keep the behaviour, and I accept it. L5 has both tests. The three tests the
red-first run shows red each fail when their fault comes back. I found no High or Medium finding. Two Lows are new
since the pass. L1: since T-0793 slice 5 (11-27), the background batch also runs as a WidgetPasses pass, and on
that path a let-go pass still writes rows and the counts file. L2: one guard has no test, and one timing test
needed a second try. Neither blocks the next TestFlight build. Fix lines: T-7114 and T-7115, for Idris.

## The claims, checked

1. **L3, a let-go pass is cancelled and writes no rows: holds on the foreground path, with M1's qualification.**
   `ended` cancels a pass it lets go (:1074), and stops waiting on one another waiter cancelled (:1069).
   `refresh(_ ids:)` breaks at the top of its loop when cancelled (:439). After 61f6ce980c the widget in hand
   finishes. Its queued run's row is owed (`rowOwed: true`) and is written when the run really ends (`finished`, or
   the stop ladder's `stuck`), because `collect` runs in its own task (:565). That is right: one row per run id
   (`RunClaims`), written at the run's real end. Nothing the cancel reaches can fake an outcome. `within`'s timer
   and body are unstructured tasks (:596-605), so a cancel cannot turn into a "timed out" `deferred` row.
   `BackgroundHold.app` has no sleep to throw. `debugHoldRow` holds in its own task. The background path does not
   hold: L1 below.
2. **L4, the limit sums the real run ceiling: holds.** `WidgetPasses.wait` (:922-923) is 5 x `stepLimit` (15 s) +
   `budgetS` (5 s) + `stopDeadlineSeconds` (5 s) = 85 s. I checked the ceiling against PyBridge: the busy timer
   counts the queue wait against the budget (`budget - waited`, :1667-1672), and the ladder marks the run stuck
   `stopDeadlineSeconds` after the stop begins, with the 2 s hard stop inside that (:1451-1466). The comment now
   says the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> is unbounded and the fifth slot is its margin.
3. **L1, one gates read for the offered list and the pass: holds** (T-4277). `testT4239TheOfferedListAndThePass...`
   uses the real `offeredPremades` and counts `proGates` calls through `refreshPlaced`, healthy and hung. A second
   read makes the count 2, so it fails.
4. **L2, decided: kept.** The decision is written at the `hung` shortcut (:490-495) and in the commit. No device cold
   start near 15 s has been measured since, so the reasoning still holds.
5. **L5, both tests: holds.** L5 (a): under the old rule the joiner waits a full second from its arrival, at least
   1000 ms against `< 900 ms`, so it fails. L5 (b): let go 600 ms after the start fails `>= 1000 ms`. On 11-24 they
   printed 0.41 s and 1.11 s (ops/runs/xcodebuild-20261124-150549.log).
6. **Red first: holds for three tests.** ops/metrics/merge.jsonl records the 11-22 11:47 PM say-only run red at
   app-unit-tests. The commit names the three failing tests: `ACancelledPassRunsNoMoreIDs`, `APassLetGoIsCancelled`
   and `TheWaitCovers...`. The xcodebuild log it cites (xcodebuild-20261122-233619) is not in this copy, so the
   names rest on the commit message. The other three new tests could not be red on that code, because their faults
   were already fixed. I checked them by reading (items 3 and 5). The T-5788 test goes red without 61f6ce980c, as
   my 11-24 record says.

## What I looked for and did not find

- **The settle of a let-go pass (T-0793 slices 10 to 13).** A cancelled pass now returns only the ids it reached.
  `settle` (:1051-1060) leaves an unreached id as it was, so an owed widget stays owed. That matches slice 11's
  "let go before it reached them ... stays owed".
- **Joiners after a let-go.** The waiter that lets go clears `inFlight` (:1075-1082). A joiner that finds the pass
  cancelled gets nil and runs its own pass. It never counts the let-go pass's outcomes as the last full pass.
- **Release.** Nothing new is DEBUG-only except `debugHoldRow`, and `Task.isCancelled` and `Task.cancel` behave the
  same under `-O`.

## Findings

### L1 (Low): a let-go background pass still writes a `deferred` row and the counts file for widgets it never reached

- **Where:** BackgroundBatch.swift:56-77 (`run`: rows at :71-73, counts at :75), RefreshBatch.swift:104.
- **Failure:** Since 445422dec1 (T-0793 slice 5, 11-27), a background firing's batch runs inside
  `WidgetPasses.pass`. `RefreshBatch.run` reads `Task.isCancelled` as 4.3's expiry. T-4239's let-go cancel reaches
  that task, so a let-go background pass stops, and `BackgroundBatch.run` then writes a row saying "deferred: the
  background batch stopped", plus its status write, for every id it did not reach. Then it writes the
  deferred-in-a-row counts from the values it read before it started. All of this lands after the next pass has
  started, so a later count of that pass's can be replaced by an older one. I did not check what a late `deferred`
  status write does over a newer status. The foreground path writes nothing for an unreached id, which is the
  claim T-4239 makes. The row's reason is also wrong, because the firing did not stop. It needs a let-go inside a
  background firing (85 s with no outcome, from a hung `collect` or hold), so it is rare, which is why it is Low.
- **Fix:** Tell a let-go cancel apart from the expiry. The expiry sets `Stop`, and a let-go does not. With
  `Task.isCancelled` and `!stop.isSet`, write no row and leave the counts file alone. Test: a
  `WidgetPasses(wait: 300 ms)` around `backgroundBatch`, where the first widget hangs past the wait. Assert no row
  for the second id and an unchanged counts file. It should fail on today's code.

### L2 (Low): one new guard has no test, and the late-joiner test needed a second try

- **(a) Where:** WidgetWriter.swift:1069, `guard !task.isCancelled else { break }` in `ended`. Remove it and every
  test still passes, by my reading. The fault it guards: a waiter whose wait ends just after another waiter let the
  pass go, while the widget in hand moved the clock. It waits again, then returns the let-go pass's partial outcomes
  instead of running its own pass. **Fix:** a test with two waiters, where the second's window ends after the
  let-go and the pass makes progress in between. Assert that the second runs its own pass.
- **(b) Where:** `testT4239AWaiterCountsFromThePassNotItsArrival` needed a second try on 12-01
  (ops/metrics/xc_second_tries.jsonl:121, MacBook runner with 6 jobs at once). The passing side has 0.5 s of slack:
  0.41 s was seen on 11-24 against `< 900 ms`. **Fix:** scale it up, for example a 2 s wait, joined at 1.2 s, with
  `< 1.6 s`. The old rule then gives at least 2.0 s, so it still fails for the right reason.

## Notes, not findings

- `budgetS` is defined as `BridgeLimits.stopDeadlineSeconds` (:276). It is the same 5 s, but the budget is tied to
  the ladder's deadline by value, and WidgetRunView.swift:51 still passes the deadline directly. The sum follows
  `budgetS`, so nothing is wrong today. A budget constant of its own in `BridgeLimits` would end the coupling.
- `testT4239APassLetGoIsCancelled` busy-waits with `usleep` for 900 ms on a cooperative-pool thread. It passed at
  0.91 s on 11-24. It is worth replacing if the suite starts to starve.

## Held

None. Nothing here describes an exploitable weakness.

## Fix lines

T-7114 (L1) and T-7115 (L2), both for Idris, part of T-4181.
{% endraw %}

</div>
