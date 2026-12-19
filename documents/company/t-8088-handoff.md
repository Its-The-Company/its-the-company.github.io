---
layout: "default"
title: "T-8088 handoff"
section: "documents"
description: "The 12-14 handoff&#x27;s patches are all on main and STALE: do not apply T-8088-decode-cut.patch, T-8088-page.patch or"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8088-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 59 · Sat Dec 19</span><span><code>ops/plans/T-8088-handoff.md</code></span></div><h1>T-8088 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Read this first. The bar (#530, an Investor c7699659734): touch to the FIRST change on the widget is under 1 s; the 0.6 s
tumble does not count and stays (gate 2).

## Where it stands

- The 12-14 handoff's patches are all on main and STALE: do not apply `T-8088-decode-cut.patch`, `T-8088-page.patch` or
  `T-8088-review-fixes.patch` (45a5893a80, c7fd68d56f, e10fa11414, 399740cb15; Pernille's review records 73bc0ff722
  and 1ba887545c). They are kept only until the task is ticked, which removes them with this note.
- The timed seen run RAN on 12-19, 11:25-11:34 AM ET (`gate_session_build.sh --seen`, iPhone 17e Simulator iOS 27.0,
  Mac mini, test load 12.7/25.8/29.1): passed first try, every tap <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> `widget`, outcome `ok`.
- **The bar is missed.** From the touch to the first changed screen shot (the shot before it, ~170 ms earlier, still
  unchanged): Roll 1 1,355 ms (1,181 unchanged), Roll 2 1,083 (910), Flip 1,515 (1,339). Roll 3: its first shot,
  391 ms, already differed, before its timeline was made (725 ms): not the new entry, cause unknown.
- Split per tap: iOS touch to perform() 100-291 ms; our perform() 124-265 (Python 41-114; tree schema check and write
  64-111; rules check and place read 1-9 each now); iOS run end to timeline asked 441-605; our provider 22-27; timeline
  made to screen 223-498 (iOS's draw, part may be ours). iOS's stretches alone: 0.76-1.22 s.
- Evidence: `ops/evidence/T-8088/seen-run-20261219-1125*` and `seen-20261219-*.png`. Page: documents/app/widget-python.md,
  "The seen run, timed". No app code changed.

## What is owed

1. **The bar on a phone.** On the Simulator iOS's own share is about 1 s on Roll 1 and the Flip (1.02 and 1.05 s at
   the shots' middles, within a shot's ~85 ms), so a cut of ours alone would at best reach the bar's edge there. A phone's figures (build 20's Settings > Export measurements, `routes-<id>.jsonl`, T-8212) show iOS's
   share on real hardware. Ask the Investors for that export (the CEO's call), then judge the bar against it.
2. **Proposed cut, not made:** the new tree's schema check and write in the tap (64-111 ms, T-8943's path). On these
   figures it cannot bring Roll 1 or the Flip under 1 s; worth making only if the phone's figures put the bar within
   ~100 ms. App code: needs the whole `-only-testing:PyWidgetTests` run, a new seen run, and a non-author review.
3. **Seen test fixes before its next run:**
   - Roll 3's change before its timeline: find what drew it (the pressed button plus other dice at 391 ms).
   - `SeenShot.differ`'s 0.5% line misses a landed face whose pips only move (4+1 after 1+4 is 0.19%). Compare the dice
     area alone, or lower the line, with a test on two such shots.
   - No shot caught a tumble frame (first changed shot was already the landed face on 3 taps): check whether
     XCUIScreen shots on the Simulator show the flipbook's frames at all.
4. Re-run: `XC_TASK=T-8088 pywidget/ios/scripts/gate_session_build.sh --seen`, then
   `python3 -I documents/app/widget_python_seen_taps.py <log> --json <out>` (it now pairs each TAP line with the tap
   activity just before it). The Mac mini lets a Simulator boot inside the 45-min gap only at load5 < 10 and 60% idle.
{% endraw %}

</div>
