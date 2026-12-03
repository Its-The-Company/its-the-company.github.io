---
layout: "default"
title: "Review of 22016c0c82: T-4858, a slow store check no longer stalls tester widgets"
section: "documents"
description: "Do not land 22016c0c82: main already has it. The same change landed on main on 11-28 as 11c9c6549e (&quot;T-4858 Idris: a slow store check no longer stalls tester widgets for 10 s on every redraw&quot;), and Odalys&#x27;s review fixes\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4858-22016c0c-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 43 · Thu Dec 3</span><span><code>pywidget/docs/reviews/t4858-22016c0c-pernille.md</code></span></div><h1>Review of 22016c0c82: T-4858, a slow store check no longer stalls tester widgets</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (T-5742, Commandment 13). Author: Idris. Reviewed: 22016c0c82 (11-18, only in copy
`/Volumes/SANDISK SSD/company-scratch/T-4858-idris/wt`, detached; `Shared/TesterPro.swift`, `Tests/TesterProTests.swift`,
`docs/how-it-works/purchases.md`), against main at 5423f9477d. I read the diff, the commit message and the board line,
not the author's memory or reasoning. Line numbers are main's. Date: 2026-12-03.

## Verdict

**Do not land 22016c0c82: main already has it.** The same change landed on main on 11-28 as 11c9c6549e ("T-4858 Idris:
a slow store check no longer stalls tester widgets for 10 s on every redraw"), and Odalys's review fixes followed in
9736da6735 (L1-L4) and 337e670274. The 11-18 commit applies to none of its three files on main (`git apply --check`
fails on all three; `--3way` conflicts in all three), and its purchases page text still has the error Odalys's L1
corrected: "does not ask again for 15 minutes", where the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> lives only as long as the extension process. So I did
**not** write a review record in the T-4858 copy: a record there would let an out-of-date copy of landed work land
again. The copy can be retired.

**The change as it is on main: pass**, with one Low (L1). Its test fails when the old 10 s wait comes back, in every
form I put back, and the page's tester section is correct.

## Tests run

Scratch copy `/Volumes/SANDISK SSD/company-scratch/T-5742-pernille/wt` (main at 5423f9477d, detached), each fault as an
uncommitted edit, restored before the next and never committed. `tools/xc_run.sh T-5742 --here`, sent each time to
the MacBook runner as a check job. Filter: `-only-testing:PyWidgetTests/TesterProTests`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Tests run, scrolls sideways" data-n="1" style="--tw:903px" markdown="1">

| Run | Fault put back in `Shared/TesterPro.swift` | Job | Result |
|---|---|---|---|
| 0 | none (baseline) | J-20261203-1408-land-chk-a5ab71-1-53b8ff | green, 12 executed, 0 failures |
| 1 | M1: `make(isExtension:)` returns the app's reader for both kinds (the old 10 s wait, no hold, in the widget) and M3: the hold check in `value()` removed | J-20261203-1413-land-chk-a5ab71-1-145b89 | red, 2 tests |
| 2 | M2: `extensionReadTimeout` back to `.seconds(10)` | J-20261203-1419-land-chk-a5ab71-1-555ee8 | red, 1 test |

</div>


- Run 1: `testSharedReaderPicksConstantsByProcessKind` red at `TesterProTests.swift:219` ("10.0 seconds" is not "2.0
  seconds"): M1. `testExtensionKeepsUnknownForTheHoldAndLearnsALateAnswer` red at `:258`, "a call in the hold waited"
  (20 calls took 6.09 s against a 0.3 s limit): M3. The two faults touch different tests, and each red names its own.
- Run 2: `testExtensionKeepsUnknownForTheHoldAndLearnsALateAnswer` red at `:237`, `extensionReadTimeout` not less than
  `readTimeout`.

The process-kind test is the one 22016c0c82 lacked: in the 11-18 commit, `shared` picked its reader inline from
`TreeHost.isExtension` and no test read it, so by reading (not run) M1 against that commit would have stayed green. Main's `make(isExtension:)`
and `testSharedReaderPicksConstantsByProcessKind` (Odalys's L2) close that gap.

## The limits against the widget's timeline

The extension reads the store only for a tester: a PYWIDGET_TESTER_PRO build, the switch on (`TesterPro.active`, :91),
nothing bought (`ProEntitlement.gates`, :67). An `.unknown` answer opens the switch just as `.sandbox` does (rule 1), so
a longer wait can only learn `.production`, which a flagged build is not given. A short bound costs nothing in what is
drawn; it only saves time.

- **15 minutes: right.** The hold is in memory, so in practice it is "once per extension process": a "Refresh widgets
  now" that builds a timeline for every placed widget waits once, not once a widget. A late answer is kept when it
  lands (`learn`), so the hold never keeps a wrong answer once the store has replied.
- **2 seconds: fits the outer 4 s, not the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> turn inside it (L1).** The lane's deadline is 4 s
  (`ExtensionLane.deadlineSeconds`) and a turn starts only with `turnNeedsSeconds` = 2.0 + 2 x 0.25 = 2.5 s left,
  checked after the Pro gate (`ExtensionLane.swift:502-509`, "After the gate, which can wait on StoreKit"). The gate is
  `mayWriteTimeline`, which reads the store. So when the store is slow, the first premade turn in a new extension
  process waits the whole 2 s, has about 2 s left, and ends `.late`: the cached tree stands and the script runs on the
  next reload, not this one. The page says a slow record "costs one short wait"; it also costs that redraw's run. A
  bound at or under about 1 s (4 - 2.5 s, less the queue and a cold bridge start) would let that turn run with
  `.unknown`, which allows the same thing. The test only asks for `extensionReadTimeout < readTimeout`, so any value up
  to 9.99 s passes it.

## The purchases page's tester section (main, `purchases.md:61` and `:68`)

Correct against the code: 2 s in the widget and 10 s in the app; an unconfirmed record still lets the switch count in a
test build; the 15 minutes last only while the widget's process runs, and a fresh process waits up to 2 s again; a late
answer is kept in the app as well; "Before this change every redraw waited the full 10 seconds." The 11-18 commit's
version of this paragraph is the one to discard (the "15 minutes" sentence above). Missing only the L1 point: the one
short wait can also put that redraw's script run off to the next reload.

## Findings

- **L1 (Low), the extension's bound against the lane's turn margin** (`Shared/TesterPro.swift` `extensionReadTimeout`;
  `Shared/ExtensionLane.swift:19,28,502-509`). Above. Suggest `extensionReadTimeout` at 1 s, a test that pins
  `extensionReadTimeout + ExtensionLane.turnNeedsSeconds < ExtensionLane.deadlineSeconds`, and the page's sentence to
  match. Tester builds only; not a store or App Review risk.
- **N1 (note, same change if L1 is taken).** `value()` sets `inFlight = nil` after its bound even while the read still
  runs, so in a long-lived process with a hung AppTransaction each hold's end starts one more read beside the stuck
  one. Harmless at one per 15 minutes; joining a still-running read would remove it.
- **Copy.** `T-4858-idris` holds only 22016c0c82, which is on main as 11c9c6549e; nothing in it is left to land.
{% endraw %}

</div>
