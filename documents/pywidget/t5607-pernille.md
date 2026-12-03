---
layout: "default"
title: "Review of T-5607&#x27;s step 9 test fixes: d01a7a1f1e, 8d2fecc7c3, 0adae9d357"
section: "documents"
description: "Pass. No test was made green by checking less. Every fault I put back turned the tests that guard it red, each at the assertion that names it, and none turned into a skip. One Low (L1, below) for Idris; it does not\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t5607-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 43 · Thu Dec 3</span><span><code>pywidget/docs/reviews/t5607-pernille.md</code></span></div><h1>Review of T-5607's step 9 test fixes: d01a7a1f1e, 8d2fecc7c3, 0adae9d357</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (T-5631, Commandment 13). Author: Idris. Reviewed: the three commits as they stand on main at
e3eeb52c77 (`pywidget/ios/Tests/FirstOpenPassTests.swift`, `Tests/StoreKitStartState.swift` (new),
`Tests/DeviceModulesSlice2Tests.swift`). I read the diffs, the commit messages and the board line, not the author's
memory or reasoning. Line numbers are main's at e3eeb52c77. Date: 2026-12-03.

The question asked: does each test still fail when the fault it guards comes back, or was any of them made green by
checking less?

## Verdict

Pass. No test was made green by checking less. Every fault I put back turned the tests that guard it red, each at
the assertion that names it, and none turned into a skip. One Low (L1, below) for Idris; it does not block anything.

## Tests run

All in the scratch copy `/Volumes/SANDISK SSD/company-scratch/T-5631-pernille/wt` (main at e3eeb52c77, detached), each
fault as an uncommitted edit, restored with `git checkout` before the next. Run with `tools/xc_run.sh T-5631 --here`;
each went to the MacBook runner (the T-5865 gate) as a check job carrying the uncommitted paths. Filter: the five tests
below, `-only-testing:PyWidgetTests/BridgeTests/<name>`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Tests run, scrolls sideways" data-n="1" style="--tw:989px" markdown="1">

| Run | Fault put back | Job | Result |
|---|---|---|---|
| 0 | none (baseline) | J-20261203-1339-land-chk-a5ab71-2-516e99 | green, 5 executed, 0 skipped, 0 failures |
| 1 | M-A: the guard ignores a grant (`noProFailure`: `guard gates.entitled, false` at :59) and M-C: the app's offered list drops a free premade without Pro (`WidgetWriter.offeredPremades` filters out `dice` unless entitled) | J-20261203-1344-land-chk-a5ab71-1-26f301 | red, all 4 Pro tests |
| 2 | M-B: the leftover grant survives the setup (`freeBuildSession` turns the tester switch on and buys Pro after its clear; a teardown undoes both) | J-20261203-1351-land-chk-a5ab71-1-5371de | red, both T-3557 tests |
| 3 | M-D: the bridge's schedule fails with UNErrorDomain 2003 (`NotificationsCall` throws in place of `center.add`); the 4 Pro tests unmutated beside it | J-20261203-1355-land-chk-a5ab71-1-5170e6 | red, notification test only; the 4 Pro tests green |

</div>


A first try of run 2 (J-20261203-1348-land-chk-a5ab71-1-4035ec) did not compile (my mutant's teardown captured
`self` in a `@Sendable` closure); nothing ran, so it counts for nothing. Fixed and run again as run 2.

What each red said:

- Run 1, `testT5607NoProGuardFailsWhileAPurchaseIsLive`: `FirstOpenPassTests.swift:147` "a live purchase passed the
  no-Pro guard". `testT5607NoProGuardFailsWhileTheTesterSwitchIsOn`: `:167` "the tester switch on passed the no-Pro
  guard". Both roads to Pro are covered by a guard test that a <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> guard fails.
- Run 1, `testT3557FirstOpenPassWithoutProWritesEveryFreeShelfPremade`: `:85`, the pass's ids against the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>.
  `testT3557OfferedPremadesWithoutProAreTheFreeShelf`: `:115`, "the app pass's offered list". Both failed on the app
  fault itself, past the new setup and the no-Pro guard: the setup did not cut what these tests compare.
- Run 2, both T-3557 tests: `:82` (the mutated file's `assertNoPro`) "StoreKit grants Pro in this run; the test needs
  no Pro (currentEntitlements lists [0], tester switch on)". The fault of J-20261122-1144-xc-test, a grant the setup
  did not clear, still fails these tests by name; the setup is what makes them green, not a weaker check.
- Run 3, `testNotificationScheduleAndCancelThroughTheBridge`: `DeviceModulesSlice2Tests.swift:1127`, status "error"
  where "ok" was expected, on both tries. The log shows "T-5607 notifications ready check: ok after 1 try(s), 0.0 s"
  before each: the probe asks the center directly, so a bridge fault cannot hide behind it, and its 90 s skip was not
  reached. In the same run the 4 Pro tests were green after run 2's mutant, so its teardown left that device clean.

## What holds

- **d01a7a1f1e + 8d2fecc7c3, the free-shelf tests.** The assertions of both T-3557 tests are unchanged by either
  commit; only a setup (`freeBuildSession`, :45) was put in front of the existing `assertNoPro`. The old
  `assertNoPro` checked two things (`gates.config` not nil, `gates.entitled` false); `noProFailure` (:57) checks the
  same two and adds the listed ids and the switch to the message. Nothing was dropped.
- **The guard tests** (:127, :159) read through the same `liveGates()` the T-3557 tests read, and each first asserts
  the guard passes after the setup, so a setup that fails to clear is caught there too. The purchase test reads the
  purchase back before its closing clear (T-0530) and clears on every path.
- **`StoreKitStartState.swift`.** `boundedStoreKit` uses a standalone expectation and only fulfils it while the wait
  is open (T-4782 L1); a stall fails and throws, named. `storeKitWithNoPurchase` clears again while a purchase is
  still landing, bounded at 10 s, and fails naming what is still listed.
- **0adae9d357, the notification test.** The probe (:1053) runs before the bridge, under its own identifier, removed
  on return and in teardown; the bridge's checks after it (:1105-1143) are unchanged, and the test's list reads filter
  by its own id, so the probe's request cannot satisfy or spoil them.

## Findings

- **L1 (Low), a new skip road from an already-granted status** (`DeviceModulesSlice2Tests.swift:1053-1093`). Before
  0adae9d357 a center that refused `add` with 2003 skipped the test only when the status started `.notDetermined`
  (:1123); from provisional or authorized it was red. Now a center that answers 2003 to the probe for 90 s skips from
  any status. If a change ever made the app's own notification registration fail that way (a lost capability, a
  broken App Group set-up of the center), the test would skip in a full run where it used to fail; xc.sh lists skips,
  but a full suite with other tests green stays green. The commit says the cause of J-20261122-1521 was inferred, not
  read. Suggest: when `setup.before` was already provisional or authorized, a probe that never gets past 2003 fails
  instead of skipping (or the skip is counted somewhere a person reads, as second tries are in
  `ops/metrics/xc_second_tries.jsonl`), until a run shows the slow-server case reaching the 90 s limit. Not a merge
  blocker: no fault I put back reached this path.

No other findings. The mutants were never committed; the scratch copy is clean again.
{% endraw %}

</div>
