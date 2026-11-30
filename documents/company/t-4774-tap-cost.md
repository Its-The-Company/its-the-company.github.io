---
layout: "default"
title: "T-4774: what one refresh tap costs the app"
section: "documents"
description: "From Pernille&#x27;s M2 in her review of T-4181 at bd131735 (T-4612): on iOS 26 and 27 every widget refresh tap is a background launch of the app, then a Python start and the script, and nobody had the figure. These are\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4774-tap-cost.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 27 · Tue Nov 17</span><span><code>ops/plans/T-4774-tap-cost.md</code></span></div><h1>T-4774: what one refresh tap costs the app</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
From Pernille's M2 in her review of T-4181 at bd131735 (T-4612): on iOS 26 and 27 every widget refresh tap is a
background launch of the app, then a Python start and the script, and nobody had the figure. These are Simulator
figures. The figures below were measured on 2026-11-29 between 8:26 PM and 8:46 PM ET, on the tree at 920ae7da60
(personal/a, T-5278), and their samples are kept in git (Run logs, below). The first measurement, on 2026-11-17, is
kept at the end for the record, but its samples are gone, so it is not the figure. The phone's figure is still owed (below).

## The figures

A Debug build, one own widget placed small: `pywidget_ui`, one Text and the refresh button (the script itself runs in
28-38 ms cold and 33-54 ms warm, by its run row's `duration_ms`). **Cold** means the app was not running when the tap
came (the test had ended it). **Warm** means the app was still in the background from the tap before, called 5.6-8.7 s
earlier. MiB = 2^20 bytes. Median, with the range in brackets. One run per runtime, 12 taps each (4 rounds of one cold
and two warm), none dropped.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The figures, scrolls sideways" data-n="2" style="--tw:736px" markdown="1">

| Runtime (Simulator) | Taps | Tap to row | App start to row | App peak footprint |
|---|---|---|---|---|
| iOS 27.0, iPhone 17e, cold | 4 | 2944 ms (2735-3511) | 2566 ms (2381-3040) | 54.5 MiB (54.3-61.6) |
| iOS 27.0, iPhone 17e, warm | 8 | 474 ms (401-577) | (no launch) | 53.6 MiB (53.2-61.7) |
| iOS 26.0, iPhone 16e, cold | 4 | 1195 ms (1145-1198) | 872 ms (843-876) | 72.8 MiB (71.8-73.9) |
| iOS 26.0, iPhone 16e, warm | 8 | 398 ms (367-464) | (no launch) | 72.0 MiB (71.2-73.2) |

</div>


In short, the peak footprint per tap: cold 54.5 MiB on 27.0 and 72.8 MiB on 26.0; warm 53.6 MiB on 27.0 and 72.0 MiB
on 26.0. A warm tap raises the app's footprint by at most 0.1 MiB on 27.0 and 3.7 MiB on 26.0 over what it held just
before the tap. The warm peak is mostly what the app already holds from its cold tap.

- **Every one of the 24 timed taps ran in the app** (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> `app`, trigger `intent`, outcome `ok`, exactly one row per
  tap), never in the widget, and the widget's token changed each time. The token is read from the drawing file the
  app writes (tree.json in the App Group), not from the screen: the test does not check that the Home Screen showed
  it. After a tap the app stays in the background holding 53.2-61.6 MiB (27.0) or 67.5-73.2 MiB (26.0). It was still
  there at every warm tap, 5.6-8.7 s after the tap before. (One 27.0 warm tap's last sample reads 0.0 MiB: its window
  runs to the next round's cold tap, and the test ended the app inside it. It is left out of that range.)
- **27.0 takes about 1.7 s longer than 26.0 to start the app**, with about the same script time. Not explained: the
  two Simulators are different models (17e is not offered on 26.0), and nothing here splits the launch into its parts.
- The run row's own `peak_mb` (the app's lifetime peak at the end of the run, rounded) reads 34-35 on 27.0 and 44-47 on
  26.0 for the cold taps (warm rows carry none). That is 19-29 MiB under the process's peak read from outside, because
  the app goes on using memory after the row is written: in the first 27.0 cold tap the footprint is 31-32 MiB at the row
  (its lifetime peak then 34 MiB, the figure the row's `peak_mb` reads) and 54 MiB 1.1 s later (ios27.0-poll.jsonl). What that second's growth is has not been looked into. On a phone,
  `peak_mb` is a lower bound, and here a low one.
- **Against 2026-11-17** (end of this file): the peaks are 20-24 MiB higher on both runtimes, the 27.0 cold tap is
  about 0.5 s quicker, and the warm script time went from 2-6 ms to 33-54 ms. The app has had twelve days of changes
  in between, so these are today's build's figures, not a like-for-like check of the old ones.

## How it was measured

Nothing in the app was changed. `pywidget/ios/scripts/tap_cost.sh` makes a private Simulator, runs
`UITests/TapCostTests.swift` (`WidgetKitCheckTests/testTTapCostInTheApp`) through `tools/xc.sh`, and beside it
`scripts/tap_cost_poll.py`. That reads the app's `proc_pid_rusage` from the Mac, asked every 10 ms (on the Simulator the
app is a Mac process). Its real period was longer, about 80-90 ms around the first 27.0 cold tap on a loaded Mac mini;
the peaks and the start time are the kernel's own figures, so the period does not bias them.

- The test places the widget, opens the app once (its launch pass writes the first tree), then runs 4 rounds: end
  the app, one tap (cold), then two more taps (warm), each 5.1-5.3 s after the row of the tap before (the test's 0.5 s after a row, its 4 s
  wait, the Home Screen query and the 0.3 s before the tap). It waits for the tap's row in
  `log/widgets/<id>/runs.jsonl`.
- **Tap to row**: the row file's modification time minus the moment the test called `tap()`: from the call to
  `tap()` to the app's run row. It is not what a person waits, and not a bound on it either way (T-5279, from
  Pernille's M2 in pywidget/docs/reviews/t4774-8f6ed1d9-pernille.md). XCUITest's `tap()` takes 0.49-0.63 s to
  return, and the event reaches the Home Screen somewhere inside that time, so the figure counts part of that as
  waiting. And it stops at the row: the widget's reload and redraw after it, which a person does wait for, are not
  measured. The app writes the drawing (tree.json) just before the row (2-15 ms before it in the 2026-11-29 taps), and
  WidgetKit then has to reload the timeline and draw it on the Home Screen.
- **App start to row** (cold only): the same row time minus the app process's start time from the kernel. It is a
  lower bound: it leaves out the system's part between the tap and the launch (the process starts 0.30-0.47 s after
  `tap()` was called).
- **Peak footprint**: cold, `ri_lifetime_max_phys_footprint` of the new process at the next tap (launch, run and the
  seconds after). Warm: `ri_interval_max_phys_footprint` after the poller reset the interval
  (`proc_reset_footprint_interval`) just before the tap, so the peak covers that tap alone.
- Debug build, not Release, on the Simulator, with a Mac's memory. These are not phone figures.

## Run logs

Kept in git, beside each other in `pywidget/ios/bench/t4774-tap-cost/2026-11-29/` (T-5278): for each run its
`taps.jsonl` (the test's lines), `poll.jsonl` (every line the poller wrote, uncut: 66 KB and 34 KB) and `summary.txt`
(`scripts/tap_cost_summary.py` on those two, which reproduces it byte for byte). Every figure above comes from these
files. The xcodebuild logs stay on the Mac mini only and are swept like any run log. Both runs used a scratch copy of
`tap_cost.sh` that differs only in waiting, with the Simulator booted, for the Mac mini's load to fall (at most 5
minutes) and in asking xc.sh again after an exit 75, so the private Simulator was not made again for each try.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Run logs, scrolls sideways" style="--tw:865px" markdown="1">

| Run | Files | xcodebuild log | Used |
|---|---|---|---|
| iOS 27.0, iPhone 17e | `ios27.0-*` | `ops/runs/xcodebuild-20261129-202613.log` | The 27.0 rows. Three tries before it ended on the Simulator gate's exit 75 (load), and nothing ran |
| iOS 26.0, iPhone 16e | `ios26.0-*` | `ops/runs/xcodebuild-20261129-203815.log` | The 26.0 rows |

</div>


The 2026-11-17 runs' `taps.jsonl` and `summary.txt` are in `2026-11-17-no-samples/`. Their `poll.jsonl` files, the
xcodebuild logs and the rest of their scratch folder were moved to the overflow disk on 2026-11-18 at 6:56 AM and deleted
by the sweep at 7:38 AM (ops/metrics/overflow.jsonl, ops/metrics/sweep.jsonl), while this plan still said they were kept
(Pernille's M1, pywidget/docs/reviews/t4774-8f6ed1d9-pernille.md). So those figures' memory lines can be followed back
only to the per-tap lines in their summaries, not to samples.

## The phone's figure

Owed in the gate build's session: [`pywidget/docs/decisions/gate-session-build.md`](../pywidget/gate-session-build.html), "How <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G1</span>-G3 get their numbers in
the gate build", item "A refresh tap's cost in the app". That needs the Apple membership and a phone, as every gate
measurement does.

## Open

- The phone figure (above).
- The time to the new value on screen, the figure a person sees. T-4772's testQ already waits for the new value on
  the widget's label; timing that wait from the call to `tap()` would add the redraw to the figure.
- Why 27.0 starts the app about 1.7 s slower than 26.0. A Simulator log of one cold tap, read for where the 2.6 s
  go, would answer it.
- What the app does in the second after the row that adds about 20 MiB (the outside peak against the row's
  `peak_mb`).
- The dropped first tap on 26.0: seen once on 2026-11-17, not in the 2026-11-29 runs.
- iOS 18: no runtime on the Mac mini (Xcode 27.1 offers none), so it is unmeasured.

## The first measurement, 2026-11-17 (no samples kept)

Measured between 5:33 PM and 6:12 PM ET, same method; superseded by the figures above because its samples are gone (Run
logs). Warm taps came 5.6-8.7 s after the tap before; the script ran in 19-25 ms cold and 2-6 ms warm. Its runs:
27.0 run 1 (timing only: the poller then missed 3 of 4 launches, judging a pid before it exec'd into the app; fixed),
27.0 run 2, 26.0 run 1 (the test failed on one dropped tap of 12) and 26.0 run 2; a 26.0 install failure ran nothing.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The first measurement, 2026-11-17 (no samples kept), scrolls sideways" data-n="2" style="--tw:736px" markdown="1">

| Runtime (Simulator) | Taps | Tap to row | App start to row | App peak footprint |
|---|---|---|---|---|
| iOS 27.0, iPhone 17e, cold | 4 | 3406 ms (3114-3560) | 3029 ms (2746-3104) | 34.2 MiB (34.1-34.7) |
| iOS 27.0, iPhone 17e, warm | 8 | 426 ms (379-488) | (no launch) | 33.3 MiB (33.1-33.8) |
| iOS 26.0, iPhone 16e, cold | 8 | 1265 ms (1214-2273) | 923 ms (880-1930) | 48.5 MiB (45.2-50.8) |
| iOS 26.0, iPhone 16e, warm | 15 | 385 ms (328-436) | (no launch) | 47.8 MiB (44.6-50.2) |

</div>


The 26.0 rows pool both 26.0 runs. One tap of 24 on 26.0 did nothing: the first tap of run 1 wrote no row in 40 s and
did not start the app; the next, meant warm, launched it cold and is counted as cold (the 2273 ms and 1930 ms maxima).
The row's `peak_mb` then read 2-4 MiB under the outside peak.
{% endraw %}

</div>
