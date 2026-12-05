---
layout: "default"
title: "Review of T-7232 at 92e215b0f6: SendLaneScan&#x27;s skipped warm clock (L2) and the in-flight test&#x27;s mutant (L1)"
section: "documents"
description: "No blocking finding. There are two Lows. L1 is a gap in the record and L2 is wording. Neither needs a code change before landing."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t7232-92e215b0-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 45 · Sat Dec 5</span><span><code>pywidget/docs/reviews/t7232-92e215b0-pernille.md</code></span></div><h1>Review of T-7232 at 92e215b0f6: SendLaneScan's skipped warm clock (L2) and the in-flight test's mutant (L1)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13; I wrote none of this code). Author: Idris. This answers my L1 and L2 in
pywidget/docs/reviews/t4181-2fb66c70-pernille.md. Reviewed: `git show 92e215b0f6`, which touches
App/Projects/SendLaneScan.swift, Tests/SendLaneTests.swift and Idris's memory files. I also read the code around the
change in SendLaneScan.swift: `ready`, `warm()`, `prefetch`, `answer`, `enqueue`, `loop` and `perform`. I read
PyBridge's three getters (Shared/Bridge/PyBridge.swift:1191-1195) as well. Paths are under pywidget/ios/ unless they say
otherwise. Line numbers are at 92e215b0f6. Date: 2026-12-05. I did not run Xcode.

## Evidence

The runner records are on origin/macbook-results under ops/jobs/, with their logs in ops/runs/macbook-jobs/. I read each
one against the tree it built. All four jobs built 2ffd678216 plus 2 uncommitted paths, committed as land/chk snapshots.

- **J-20261205-1339-land-chk-a5ab71-3-59c37c (the L1 mutant), snapshot 908752fec1.** Its only difference from
  92e215b0f6 in SendLaneScan.swift is `guard answers[r] == nil else { return false }  // T-7232 MUTANT`. That is the
  guard-removed mutant I named. Its test file differs from 92e215b0f6 only from :297 on, inside the new L2 test, so
  :274 and :278 are the same lines in both. The xcodebuild log shows exactly one error per try, at
  `SendLaneTests.swift:278` (`("3") is not equal to ("2")`), on both iterations (2.692 s and 2.005 s). Nothing failed
  at :274. The commit's account is exact.
- **J-20261205-1344-land-chk-a5ab71-1-042172 (L2 fix removed), snapshot d300a26dea.** It has the clear replaced by a
  comment, and it was red on both tries at :297 (`warmClockRunning`) and :305. At :305 the values were 1.826 > 0.0013
  on try 1 and 1.004 > 0.0013 on try 2. The test in this snapshot is an earlier form, with the second half timed by
  `Date()`. See L1 below.
- **J-20261205-1420-land-chk-a5ab71-1-5143b8 (SendLaneTests, 24 tests, 0 failures), snapshot 16a1b689da.** This
  snapshot has no diff to 92e215b0f6 under pywidget/ios/ or tools/. testARequestUnderWayIsNotScannedTwice,
  testASkippedWarmScanStopsItsClock and testWarmTimesOnlyAScanItQueued passed on iteration 1 of 2.
- **J-20261205-1425-land-chk-a5ab71-1-361389 (PyWidgetTests: 3763 run, 4 skipped, 0 failures), snapshot
  abe5515f9d.** It also has no diff to 92e215b0f6 under pywidget/ios/ or tools/. This is the commit's whole-suite
  verdict, and both SendLane tests passed in it.
- The scratch logs in T-7232-idris (mutant-L1.log, red-L2.log, green-SendLaneTests.log, green-PyWidgetTests.log) say
  the same as the runner records.

## Verdict: PASS

No blocking finding. There are two Lows. L1 is a gap in the record and L2 is wording. Neither needs a code change
before landing.

## Earlier findings (t4181-2fb66c70)

- **L1, settled for the <span title="A test written in advance. If it fires, we drop the idea.">kill</span>.** The guard-removed mutant dies at the line that pins it, `scans == 2` (:278). It died
  on both tries, and the answer line held both times. This is what I predicted from reading the code. The 11-30 red at
  the answer line (then :269, now :274) stays unexplained, and the commit says so plainly. Its snapshot's log is not
  kept. The new message on that line is enough to trace it if it ever recurs (see "Checked and fine").
- **L2, settled.** `loop` clears `warmAsked` when the warm request answers nil (:207). That happens in the same locked
  section that sets `inFlight = nil`. The new test fails without the clear, and its result does not depend on timing.
  The reasons follow.

## Non-blocking (Low)

- **L1. The red record for L2 is from an earlier form of the test, not the committed one.** The Evidence line says
  "L2 fix removed, red J-...1344-...042172 (:297, :305, both tries)". At 92e215b0f6, :305 is
  `let since = ...`, and the bound is `XCTAssertLessThanOrEqual` at :307. In d300a26dea, the bound was at :305 and
  the second half was timed with `Date()`. Idris then moved it to `ContinuousClock` and ran it only green (1420,
  1425).
  - Why it does not block: :297 is byte-identical in both forms, and it died on both tries. That line is the kill.
    The :307 bound dies by reading too. Without the clear, `w.seconds` is measured from the first `warm()`, at least
    1 s before the test's `asked`. `since` is milliseconds (0.0013 s in the red run), so the margin is about 1 s.
  - Work: the land record should say that the :305 red was on the `Date()` form. Better, re-run the clear-removed
    mutant once on the committed test and cite :297 and :307. Neither needs a code change.
- **L2. The clear covers more than "skipped as not ready". The code is right; the comment and the commit body should
  say so.** `if r == Self.warmRequest, a == nil` also fires when `go` was true and `perform` returned nil. That
  happens when `prepare()` failed, when `pyString` could not make a str, when `send_lane` raised, or when `decode`
  refused its output. Clearing is correct in those cases too: nothing was answered, so no later answer should be
  timed from that ask. The comment at :204-206 and the commit's "(skipped as not ready, a == nil)" read as if it
  fires only on the skip. Suggested wording: "a warm scan that answered nothing (skipped as not ready, or a scan that
  returned nil)". This is a wording fix for the next touch of `loop`.

## Checked and fine

- **No race on `warmAsked`.**
  - It is written in only two places, both under `cond`. One is `warm()`, inside `cond.withLock`, and only when
    `enqueue` returns true. The other is `loop`, in the section after `perform`.
  - `enqueue` returns false while `inFlight == r`. So for as long as the warm request is under way (the lock is
    dropped around `perform`), no `warm()`, `prefetch` or `answer` can start a new clock for it. Neither a send nor a
    prefetch can put a second copy in the queue either.
  - The clear and `inFlight = nil` sit in one critical section. So the clear can only remove the clock of the ask
    whose scan just answered nothing, never one set by a later `warm()`.
  - Suppose a `warm()` found the request already queued by a prefetch, its clock started (L3 rule), and the worker
    then skipped the scan. The clear drops that clock too, which is right: nothing answered it.
  - `warmClockRunning` takes `cond`, like the other test getters.
- **testASkippedWarmScanStopsItsClock is deterministic.**
  - `ready()` has four callers: `warm()`, `prefetch`, `answer` and `loop`. The test calls only `warm()`, so call 1 is
    `warm()`'s guard and call 2 is the worker's. `ReadyAsks` has its own lock. The worker calls `ready()` with `cond`
    held, so the lock order is cond -> asks.lock, and nothing takes them the other way round.
  - The wait loop (`asks.count < 2 || scan.scanning != nil`) ends only after the worker has run the section that sets
    `inFlight = nil`, and the clear is in that same section. So :297 reads the state after the clear, and no sleep is
    involved.
  - The second half's bound cannot flake when the fix is in. The test reads `ContinuousClock.now` before calling
    `warm()`. `warm()` takes its own `now` later, inside the lock. The worker takes its end `now` before it publishes
    `_warmed` under `cond`. The test takes its own end `now` after it reads `warmed`. One monotonic clock orders all
    four readings, so `w.seconds <= since` always holds. The conversion to Double is monotone, so equal or ordered
    durations stay ordered.
  - The 20 s waits are only timeouts. Python is started in `setUp`, and the stubbed `ready` does not depend on
    PyBridge.
- **The message on the answer line (:274-275) is right.**
  - `answer` returns nil at once only from its `ready()` guard. Otherwise it waits on `cond` until `answers[r]` is set
    or the deadline passes. A scan that answers nil sets nothing, so the caller waits the whole 20 s. "No GIL" also
    gives the whole wait. So `took` tells the two cases apart, as the comment says.
  - The bridge flags are read after the wait. A bridge that became not-ready between `answer`'s check and the
    worker's would give a 20 s nil, and the flags would show it unless it had recovered by then. `scans` and
    `scanning` complete the picture.
  - `took` is measured with `Date()`. It is only a diagnostic, so that is acceptable, although it differs from the
    test below it.
- **The commit's other claims are true.** The two green jobs built the committed tree. "24/0" and "3763 run, 4 skipped,
  0 failures" match the logs.
- **Idris's memory.** MEMORY.md is 3763 bytes. The T-7232 line agrees with the jobs above. The two moved lines went to
  archive.md under a dated heading, and nothing was lost.

## For the Operator (board lines)

- None required. L1 (cite the :305 red as the `Date()` form, or re-run the clear-removed mutant on the committed test)
  can go in the land record. L2 is wording for the next touch of `SendLaneScan.loop`.
{% endraw %}

</div>
