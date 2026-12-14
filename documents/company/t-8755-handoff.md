---
layout: "default"
title: "T-8755 handoff: Build 21 for internal TestFlight"
section: "documents"
description: "Paused by lane b2 on 2026-12-13 at 18:00 ET, after its first half."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8755-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-8755-handoff.md</code></span></div><h1>T-8755 handoff: Build 21 for internal TestFlight</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Paused by <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b2 on 2026-12-13 at 6:00 PM ET, after its first half.

## Done here

- `pywidget/ios/project.yml`: build number 21 (`CURRENT_PROJECT_VERSION: "21"`), with its dated comment. Commit
  "T-8755 Operator: partial, build number 21", reviewed under `tools/merge.sh review`, landing with this lane's branch.

## Why the upload was not done here

`tools/upload.sh --upload` takes only a source commit on origin/main (T-2588), from a clean checkout. A lane can't push,
so build 21 can't be uploaded until the bump has landed. Build 20 went the same way (T-8239: the bump at 7:16 PM on 12-11,
the upload at 8:38 PM from 7e3e0374bc).

## What is left (the next session, Idris)

1. Check that origin/main reads `CURRENT_PROJECT_VERSION: "21"` and that `ops/testflight-internal.tsv` has no 21 row yet.
2. Check that the Builder's widget and Page picker, its AI chat panel and the survey's Builder pieces are in the build
   with no compilation condition that upload.sh's internal archive line leaves out (on 12-13 none of the app's `#if
   PYWIDGET_*` conditions named the Builder; check any runtime switch too). If one is off, the line waits on that fix.
3. From a clean clone of origin/main (`python3 tools/scratch.py new T-8755 --worker Idris`): the gate test
   (`pywidget/ios/scripts/gate_session_build.sh --test`), then its `--testflight` (which runs `tools/upload.sh
   --project PyWidget.xcodeproj --scheme PyWidget --internal --upload --gate-session <its setting>`),
   as for builds 17 to 20: internal only, no external group, no App Review, tester Pro switch.
4. `ops/build-notes-0.1-21.txt`: `tools/build_notes.py --build 21 --version 0.1 --to <uploaded commit>`, with a short
   plain-words header on top naming what is new since build 20: the Builder's widget and Page picker, its AI chat
   panel, the survey's Builder pieces, the day's fixes.
5. `documents/app/testflight-test-widgets.md` names Build 21; its code-drawn diagram stays byte for byte.
6. Once the ledger shows "0.1 21 upload exit 0": a comment on #503 that Build 21 is on TestFlight, with what it adds
   (`python3 tools/ampm.py lint` first). The finishing commit carries `Plain:`, `Evidence:` and `ws:` lines.
{% endraw %}

</div>
