---
layout: "default"
title: "T-7197 review: 3fd3fc4d81..4914da926b"
section: "documents"
description: "Two app commits by Idris on HoldProbeUITests, after the daily J-20261204-0328-xc-test missed the 30 s wait for &quot;holding pid=&quot; at HoldProbeUITests.swift:25."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t7197-4914da92-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 52 · Sat Dec 12</span><span><code>pywidget/docs/reviews/t7197-4914da92-pernille.md</code></span></div><h1>T-7197 review: 3fd3fc4d81..4914da926b</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Two app commits by Idris on HoldProbeUITests, after the daily J-20261204-0328-xc-test missed the 30 s wait for
"holding pid=" at HoldProbeUITests.swift:25.

**First round, d2d633a439: FAIL.** It gave the waits 90 s for a slow first run. Its own HoldProbe run,
J-20261212-2136-land-chk-a5ab71-2-15975a, missed on its first try at :139 after 91 s and passed only on xc.sh's
second try. The new miss message showed the cause: log ["holding pid=…", "back expired=false runlock=held …",
"ended ran() …"]. The probe was not slow; HoldProbeView's onChange(of: scenePhase) ran `look()` on the launch's own
first `.active` and wrote "back …" over "holding pid=" (H1). The evidence line called the run a pass without the
retry (M1). The waiter result printed as a number (L1).

**Second round, 4914da926b: PASS.** I read `git diff 3fd3fc4d81..HEAD -- pywidget/`, both files in full and both
jobs.

- H1 fixed: `wasBackground` is set in `wentBack()` (HoldProbeView.swift:81) and `look()` checks it (:102); both run
  on the main actor from onChange. Nothing else calls this `look()` (EditorToolingTests:364 is another type).
  J-20261212-2217-land-chk-a5ab71-3-071856 passed on its first try, both back-from-background checks run.
- M1 fixed: the commit names the two BridgeTests second tries in J-20261212-2227-land-chk-a5ab71-1-49e375 (4836
  executed, 0 failures), matching its output.log; the files both jobs tested match the commit's byte for byte.
- L1 fixed: the result is named (HoldProbeUITests.swift:148-157).
- The commit message is true.

## Low

- HoldProbeUITests.swift:125-128: the comment states the J-20261204-0328 cause as fact; the commit says "very likely".
- A second `.active` after a return runs `look()` again: harmless. The 8 s test's window is unchanged and described.
{% endraw %}

</div>
