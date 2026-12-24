---
layout: "default"
title: "T-11890, the Control Center tests: where it stands"
section: "documents"
description: "ControlCenterTests is red now and then in both its tests. The probe run, J-20261224-1016-land-chk-a5ab71-1-5814f1 (exit 65, commit 7244140a), points to why. The mend is written and the UI tests typecheck with it, but it\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11890-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/T-11890-handoff.md</code></span></div><h1>T-11890, the Control Center tests: where it stands</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-24. For the session that takes the next slice of T-11890.

`ControlCenterTests` is red now and then in both its tests. The probe run, J-20261224-1016-land-chk-a5ab71-1-5814f1 (exit
65, commit 7244140a), points to why. The mend is written and the UI tests typecheck with it, but it has never run: asked
for the MacBook twice, once ended exit 75 with no place, once stopped at 11:19 AM ET still waiting.

## What the run measured

- Both tests' own first tries were red, both second tries green, on a Simulator that jobs 0159 and 0253 had used.
- Before the tap every tile read "Make one in PyWidget" or "Choose in PyWidget", the new one too, about 14 s after the
  choice. Tiles earlier tries had left stood beside it.
- iOS had asked for a value once, for the gallery, with nothing chosen. It asked for the chosen control's only after the
  tap, about 2.6 s later, and then every such tile took the title together.
- The red taps ran with "no control chosen"; the tap by the gallery's name hit the first tile, an older one.
- iOS never called `previewValue`. With it reading the choice, `testCSwitchLateFixed` was still red twice: that suspicion
  is wrong, and `previewValue` stays as it is.

## What that points to

Every try used the same widget ID and title. iOS showed the new control as an older one set to the same widget last
looked, and that value was read while the widget's files were gone ("Make one" is only said when no widget has a switch).
In the logs of 0159, 0253 and 1016, on one Simulator: 0159's two first tries green, the four after it red. This is an
inference until a run with an ID of its own is green.

Not explained: J-20261224-0000-xc-test's first Run Python try, which tapped the right tile and wrote nothing.

## The mend, in T-11890-probe.patch beside this note (the name is the packet's; no probe is in it)

- Each try's widget has its own ID and title (`ownNumber`), and only the tile with that title is tapped.
- The widget's run log is emptied before and after (mend a); a tap and iOS's asks leave stage marks, Debug only (mend b).

## Next

1. `git apply ops/plans/T-11890-probe.patch`, then run `ControlCenterTests` and `PyWidgetTests/WidgetControlTests`.
2. Green: commit it and remove these two files. A miss at "the control" step: read the TILE and STAGE lines for whether iOS
   asked for the new control's value. If it didn't, a person would meet it too, and it is the app's to mend.
3. The tests leave their controls on the Simulator, two or more a run. Removing them in the teardown is not written.
{% endraw %}

</div>
