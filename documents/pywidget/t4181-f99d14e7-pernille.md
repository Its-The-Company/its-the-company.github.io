---
layout: "default"
title: "Review of T-4181 at 8efabe9e..f99d14e7 (T-5017, T-4657): a lane widget asks again within a day; a send sees the device package and\u2026"
section: "documents"
description: "Both steps do what their Done-when asks. The planner&#x27;s cap is right in every policy and with Pro, and the send&#x27;s device rule holds for every import form I tried that names the package. The gaps are in the bridge-call\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4181-f99d14e7-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 38 · Sat Nov 28</span><span><code>pywidget/docs/reviews/t4181-f99d14e7-pernille.md</code></span></div><h1>Review of T-4181 at 8efabe9e..f99d14e7 (T-5017, T-4657): a <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> widget asks again within a day; a send sees the device package and…</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13). Author: Idris. Reviewed: `git diff 8efabe9eda..HEAD`, which is daaa487672
(T-5017), d911cc841f (T-4657) and f99d14e754 (the handoff note). I checked each step against its board line's
Done-when (`ops/board.md`, T-5017 and T-4657) and against my own items it answers: M1 of t4773-f20116b9-pernille.md
and M2 of 420538d670-pernille.md. Paths are under pywidget/ios/ unless they say otherwise; line numbers are at
f99d14e754. Date: 2026-11-28.

## Tests run

- `python3 -m unittest test_lane` in pywidget/tests/bridge: 76 run, OK. pytest is not installed on this Mac, so
  unittest ran it.
- `tests/run.sh` (the kit's suites, not pywidget's) I started and stopped unfinished after more than 10 min. It has
  no result here.
- I probed `lane.send_lane` by hand with 20 sources (aliases, `from ... import`, importlib, `__import__` with a
  fromlist, string-built names, aliased and keyword bridge calls). The results are under L1 and L2.
- No Xcode run. The author's unit job (PyWidgetTests 2840/0/2, J-20261128-1607-land-chk-a5ab71-5-50b03b) I have not
  checked against its log.
- `python3 tools/site/how_it_works.py` reads the extension.md box "When a widget's script runs again" as `ok`
  (checked 0da3b982f9ef, now 0da3b982f9ef). See L3 for why that does not mean much here.

## Verdict: PASS (nothing blocking; four Lows)

Both steps do what their Done-when asks. The planner's <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> is right in every policy and with Pro, and the send's
device rule holds for every import form I tried that names the package. The gaps are in the bridge-call scan's
matching, which the send now uses for a person's script for the first time, and in one docs sentence.

## Done-when


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Done-when, scrolls sideways" style="--tw:724px" markdown="1">

| Step | Done-when | Came |
|---|---|---|
| T-5017 | cap the lane path's `.after`/`.atEnd` at lastRun + 24 h, `.never` left alone, with a planner test | Done. Shared/TreeTimeline.swift:308-320; Tests/TreeTimelineTests.swift:233-256 covers `.after` past and under the cap, the floor, `.atEnd` both ways, `.never`, a bound already past, Pro, and through `timeline()` |
| T-5017 | test: land:xc | The author's job above; not rerun by me |
| T-5017 | docs page extension.md | Done (pywidget/docs/how-it-works/extension.md:75); wording L3 |
| T-4657 | SendLaneTests for the three device forms and net.request give the decided lane and line | Done. pywidget/tests/bridge/test_lane.py:740-772, also `as d`, `__import__`, and the location lane |
| T-4657 | the parity test reads both Swift sets | Done (test_lane.py:887-894 reads NetCall.appOnlyMethods) |
| T-4657 | ops/plans/T-0972-handoff.md names the rule | Done (T-0972-handoff.md:50-66) |

</div>


## The planner (no finding)

`reloadPolicy` (Shared/TreeTimeline.swift:308-320): `laneDue` is raised to the 15-minute floor before it takes part
in the minimum, so a bound already past waits the floor and does not ask WidgetKit for an immediate reload. With
`recheckWithin` nil and `laneDue` nil, the `guard` falls back to the old two-argument form as before. `.never` returns
`.never` unless the Pro hour is set, as the board line chose. At `capDate`, `LaneRerunRule.due` is at most
lastRun + `RefreshAsks.cap`, so the reload the cap asks for does run the script
(Tests/Core/LaneRerunRuleTests.swift:173-184 asserts it at the second).

Order in the provider: getTimeline runs the script (Widget/PyWidget.swift:74), then `drawn` takes `now` and reads the
log (:129), so `capDate` counts from the run that just happened. One case: when the 4 s clock returns before the run's
row is written, `capDate` reads the previous run. If that run was 24 h or more ago, the policy is `.after(now + 15
min)`. That costs one extra getTimeline, and no extra run, because by then `reruns` sees the new row. That is
acceptable.

## The send's device rule (no finding)

`_send_hits` (App/Runtime/_pywidget_runtime/lane.py:503-518) adds `pywidget.device` to the `submodules` set, so
`from pywidget import device` yields the package name, and `_names_its_modules` (:488-492) exempts only a
non-relative, star-free `from pywidget.device import <names>`. pywidget/device/__init__.py exports only `location`
and `pedometer`, so no `from pywidget.device import <name>` can reach pedometer without naming it. I checked
`from pywidget import device as d`, `import pywidget.device as d`, `from pywidget import device, net`,
`importlib.import_module("pywidget.device")` and `from importlib import import_module as im` (importlib is itself
refused, so those give "app" under `importlib`). All of them come out right.

## Findings

### L1: a person's bridge calls are matched by the attribute name `call` alone, both too wide and too narrow

`App/Runtime/_pywidget_runtime/lane.py:514` reuses `_wire_calls` (:599-611), written for premades, whose code the
bundle controls. It now reads a person's script, where it matches any `<anything>.call("a", "b")` or `call("a", "b")`
with two literal strings:

- Too wide: `api.call("http", "get")` on the person's own object gives "app", and the console line says the widget
  "uses pywidget.http". The same happens for `files`, `clipboard`, `keychain`, `notifications`, `prompts`,
  `device.location`, `device.pedometer`, and `("net", "request")`. The widget still works, but it is pinned in the
  app with a line that names the wrong cause.
- Too narrow: `from pywidget._wire import call as c; c("net", "request", {})`, `f = _wire.call; f(...)` and
  `_wire.call(module="net", method="request")` all give "widget". The handoff (T-0972-handoff.md:62-63) says only a
  "computed name" is left to the run. These names are not computed.

Both fall back safely: a false "app" is a wrong line, and a missed call is moved by T-4280's runtime move. Fix later:
count a call only when its callee is bound to pywidget._wire (`import pywidget._wire as x`, `from pywidget import
_wire as x`, `from pywidget._wire import call as x`), and read keyword `module`/`method` too. That closes both
sides. Until then, say "a literal `_wire.call` or `call` by that name" in the handoff.

### L2: two import forms reach the device package without naming it

- `__import__("pywidget", fromlist=["device"])` gives "widget". `_dynamic_name` (lane.py:393-401) reads only the first
  argument, so this form escapes the scan, although it is `from pywidget import device`.
- `import pywidget.device.location` followed by `pywidget.device.pedometer.<call>` gives "location" with
  `location_lane=True`. The import binds `pywidget`, and the package's `__init__` has loaded pedometer, so the
  script reaches the package the rule is about through an attribute.

Both are rare, and both end in the runtime move. Name them in the T-0972 handoff's list of forms left to the run, or
read a `fromlist` literal, and count a `pywidget.device.pedometer` attribute chain when `pywidget` is bound by an
`import pywidget...`.

### L3: extension.md still opens with "whatever the script asks", then excepts `.never`

`pywidget/docs/how-it-works/extension.md:75`: "Two limits hold whatever the script asks: ... never later than 24 hours
after it." Two sentences later: "A widget that asks for nothing ... asks iOS for nothing either", and it runs only on
someone else's reload, which may be days later. Read alone, the first sentence is the claim my t4773 M1 was about.
Say "Whenever iOS asks, two limits hold" (they are limits on the rerun decision), or put the `.never` exception in
the same sentence.

A second, smaller point: the box's anchor is `Shared/LaneRerunRule.swift due`, but the paragraph now describes
`capDate` and `TreeTimelinePlanner.reloadPolicy`. A change to either would not mark the box as changed.

### L4: the provider's half of T-5017 is untested, and it copies the last-run read

`Shared/RefreshWidgetIntent.swift:89-94` repeats `reruns(_:tree:log:now:)`'s read of the newest row and the tree's
date (:98-100). The two copies can drift apart, and only `reruns` has a test that reads a real log
(Tests/RefreshTapTests.swift:124). `Widget/PyWidget.swift:129` (the flag gate and the `laneDue` pass) has no test.
`ExtensionBridgeTests.swift:53` pins the `reruns` line by its text; a second assertion like it would hold this one.
Suggest one `lastRun(_ id:tree:log:)` helper that both callers use, and one test of `capDate(_:tree:now:)` against a
RunLogStore row.

## Not checked

The author's Xcode job log; the T-4181 handoff note's claims about other steps, apart from reading them.
{% endraw %}

</div>
