---
layout: "default"
title: "T-7866 handoff (Idris, 2026-12-20 10:47 AM ET), paused by the 12-20 ruling"
section: "documents"
description: "Paused by Jeremy&#x27;s 10:23 AM ET ruling (#503 c7889287914), which pauses app work. No code was committed."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7866-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/T-7866-handoff.md</code></span></div><h1>T-7866 handoff (Idris, 2026-12-20 10:47 AM ET), paused by the 12-20 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span></h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Paused by Jeremy's 10:23 AM ET ruling (#503 c7889287914), which pauses app work. No code was committed.

## The fix
- Cause (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-a3, 12-20): `GalleryGet.uiTestSeed` makes Gets as `shelf[i % shelf.count]`. The catalog now holds 23
  premades (24 files in pywidget/widgets/premade/catalog, counting `_header.json`). ScrollSmoothnessUITests' `PW_SEED_GETS=23`
  never goes round, so Countdown 2 is never made.
- Fix: `PW_SEED_GETS` also accepts `shelf+<k>`, which means the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>'s length plus k (`GalleryGet.seedCount`).
  ScrollSmoothnessUITests asks for `shelf+1`. A new unit test, `testSeedCountReadsTheShelfForm`, covers it.
- Patch on 4911bb057a: `/Volumes/SANDISK SSD/company-scratch/T-7866-idris/T-7866-seed-shelf-on-4911bb05.patch`
  (GalleryGet.swift, Tests/GalleryGetTests.swift, UITests/ScrollSmoothnessUITests.swift). It applies cleanly with `git apply`.
  The earlier copy is at `_kept-patches/T-7866-idris/20261220-080035/`.
- Seed check: ScrollSmoothnessUITests is the only test that sets `PW_SEED_GETS`. GalleryUITests makes Countdown 2 by
  tapping Get in the test, so it doesn't depend on the wrap.
- `GalleryUITests/testADotTurnsThePage` no longer exists: d933553646 (T-8776 slice b) removed it. Nothing to run there.

## What ran
- GalleryGetTests: passed. J-20261220-0941-land-chk-a5ab71-3-139060 on the MacBook ran it at 5cf34a32 (4911bb05 plus the
  3 paths): 19 executed, 0 failures, and testSeedCountReadsTheShelfForm passed. Log:
  ops/runs/macbook-jobs/J-20261220-0941-land-chk-a5ab71-3-139060/.
- Whole PyWidgetTests target: not run. land_xc narrowed the request to GalleryGetRunTests + GalleryGetTests (T-7531)
  and queued it as J-20261220-1007-land-chk-a5ab71-3-28f11f. It was still queued at 10:44 AM, and I stopped the wait for
  the ruling. The job itself may still run on the MacBook; read its result if it does. A whole-target run needs
  XC_WHOLE_TARGET=1.
- ScrollSmoothnessUITests: not run. It waits on a test slot.

## To resume
Apply the patch. Run the whole unit target (XC_WHOLE_TARGET=1) and ScrollSmoothnessUITests. Then review and land.
{% endraw %}

</div>
