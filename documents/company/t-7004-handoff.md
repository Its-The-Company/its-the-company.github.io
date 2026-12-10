---
layout: "default"
title: "T-7004 handoff (Idris, lane b, 2026-12-10 3:00 PM ET; first written 1:30 PM)"
section: "documents"
description: "No figures were taken in this session. Nothing in the product changed. Read this before the next session on T-7004."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7004-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/T-7004-handoff.md</code></span></div><h1>T-7004 handoff (Idris, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b, 2026-12-10 3:00 PM ET; first written 1:30 PM)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
No figures were taken in this session. Nothing in the product changed. Read this before the next session on T-7004.

## What is already on main
- `pywidget/ios/UITests/ChessSeenTests.swift`, `scripts/chess_cost.sh`, and `scripts/chess_cost_summary.py` (bc1f00326b).
  The scratch patch T-4187-idris/t7004-t7006-seen-tests.patch is superseded; do not apply it.
- research/inbound/chess-limits.md: two passing iOS 27 runs, each reply 0.64-0.78 s after the tap. Neither run has a
  memory figure.

## Found this session
- The iOS 27 runs were not on an iPhone 17e. The runner's check-in lists only iPhone 18 Pro on iOS 27.2, for every
  slot, and job J-20261209-1945 ran on device id BACFEC05. So the board line's "seen on the iPhone 17e Simulator" is
  not met yet. This Mac's iOS 27.0 iPhone 17e is FCC3968B-7D31-43EB-9C8B-98696CD4957F.
- The iOS 26.0 runtime offers no iPhone 17e (it offers 17 Pro, 17 Pro Max, 17 and 16e). I created
  "T-7004 iPhone 16e iOS 26": 62D4ADA0-8FFD-4E8C-BDE8-2DCDF90F173E, never booted. It is kept for the next session;
  delete it when the step ends. The record must say why iOS 26 used another model.
- The limit to measure against, from the code:
  - pywidget/ios/Shared/LaneGuard.swift LaneChoice.widgetBudget: W = 23 MiB, plus the margin rule
    need = 2 x (peak - residue).
  - ADR-007 s2: C = 30 MB on the iPhone 15.
  - On a Simulator, headroom reads 0 ("unknown"), so peak_mb and the host poller are the figures.
- A build-for-testing for this copy is green: ops/runs/xcodebuild-20261210-124135.log, DerivedData
  CompanyDerivedData/ios-719ac860.

## Why it stopped
The T-5865 gate refused the iOS 26 run with `tools/xc_run.sh --here` twice, both times exit 75:
- 12:56 PM: CPU 0% idle, load 34.
- 1:25 PM: a Simulator was booted 15 minutes earlier, and only one boot is allowed per 45 minutes (T-7600).

The runner can't carry an id= run on iOS 26 either, because it has no iOS 26 device.

## 3:00 PM session (T-5795 session 3): refused again, no figures
- A local build-for-testing of this copy (with the pet patch) for the 17e is green:
  ops/runs/xcodebuild-20261210-134752.log. It is what the next `--here` run tests without building.
- One boot was to carry the 17e seen run (chess, the pet's three sizes, PremadesTests, PremadeSnapshotTests), with
  the host poller started first on FCC3968B (scratch T-5795-idris/t7004-17e/; it read nothing, no Simulator booted,
  and was stopped). The T-5865 gate refused it twice with `--here`, exit 75, so nothing ran:
  - 1:59 PM: CPU 0% idle, load 42.3 1-min, 34.6 5-min, no Simulator up.
  - 2:48 PM: CPU 0% idle, load 47.6 / 49.6, no Simulator up.
  A watch of the CPU every ~28 s from 2:00 to 2:56 PM never read idle over 50% (0% at the end, load5 31-50). The load
  was other work on the Mac mini, not this lane's (no xcodebuild or Simulator of ours was running).
- So the iOS 26 run on the 16e (62D4ADA0) was not tried either: it needs the same gate and a second boot. The device
  is kept for the next session (still never booted); delete it when the step ends.
- Nothing in chess-limits.md or premade-inputs.md s3.12 changed: there is no new figure to put in.

## Next session, in order (unchanged; start when the Mac mini reads 40% idle or more)
1. Start the poller with the Bash background option:
   `python3 -I pywidget/ios/scripts/tap_cost_poll.py 62D4ADA0-... <out>/poll.jsonl --stop <out>/stop`
2. Run in the foreground:
   `tools/xc_run.sh T-7004 --here --out <out>/xc.txt -- -project PyWidget.xcodeproj -scheme PyWidget -destination 'platform=iOS Simulator,id=62D4ADA0-...' ENABLE_DEBUG_DYLIB=NO -only-testing:PyWidgetUITests/WidgetKitCheckTests/testZChessAgainstTheIPhoneAtEachLevelOnALargeWidget test-without-building`
   Then touch `<out>/stop`.
3. Read the "T-7004 SEEN" lines in the full log. On iOS 26 the lane should be the extension, with peak_mb filled. If
   it fails as on 12-08 (empty state, or "Not drawn yet"), treat that as a product fault on a supported OS: diagnose
   it, don't just run it again.
4. Run the same test on FCC3968B, the iPhone 17e on iOS 27, for the seen check.
5. Fill chess-limits.md "peak memory" and premade-inputs.md section 3.12, which still says "Mac host only".
{% endraw %}

</div>
