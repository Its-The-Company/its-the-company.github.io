---
layout: "default"
title: "T-0299 lift: the real-packages hold ends"
section: "documents"
description: "The hold said no real package runs through the package sandbox until Odalys&#x27;s blockers were fixed and re-reviewed. Ines&#x27;s chair ruling (end of pkg-sandbox-t0801-review-odalys.md, &quot;The lift, so this ends&quot;) names two\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/pkg-sandbox-t0299-lift-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 40 · Mon Nov 30</span><span><code>pywidget/docs/reviews/pkg-sandbox-t0299-lift-pernille.md</code></span></div><h1>T-0299 <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>: the real-packages hold ends</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> said no real package runs through the package sandbox until Odalys's blockers were fixed and re-reviewed.
Ines's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span> ruling (end of pkg-sandbox-t0801-review-odalys.md, "The lift, so this ends") names two items. Both are met
at main f5805d207f. This note is the done-note the ruling asks for.

## The two items

1. **T-5937 landed and its re-review passed.** 01274ced98 (tools/pkg_sandbox.py). Odalys's re-review T-6370,
   pkg-sandbox-t5937-review-odalys.md, Verdict: "Item 1 of the lift is met" (f5805d207f). By sandbox_check against the
   real profile and the controls: libinfo answers 1 as an XPC service name and 0 as a global name;
   mach-cross-domain-lookup, mach-register, network-inbound, network-bind and hid-control answer 1; mutant O1 is killed.
2. **T-5938 is applied.** Proposal #401, approved by an Investor, applied in 020b7b33c8. rules/pkg_sandbox.py carries the
   same profile: against tools/pkg_sandbox.py it differs only in the four lines that name its own path (usage text
   and the shebang refusal). Its own suite run is green.

## The executable bit (T-5235) does not hold item 2

Odalys left this one point to Ines. The ruling's text settles it, so I do not ask her again:

- Item 2 asks for three things: applied, same profile, own suite green. It does not name the file mode.
- The ruling says the bit "can go in the same apply", not that it must, and "T-5235 alone must not be read as
  permission to run anything". T-5938's board line, which Ines wrote, says the same: the bit is its own open line.
- The bit is not a route out of the box. With rules/pkg_sandbox.py at mode 100644, the settings rule cannot start that
  copy at all. That fails closed. T-5235 stays open as its own line and lifts nothing when it lands.

## My re-run on this branch (main at f5805d207f)

- `tests/run.sh pkg_sandbox_test.py`: PASS 392, FAIL 0.
- `PKG_SANDBOX_UNDER_TEST=rules/pkg_sandbox.py tests/run.sh pkg_sandbox_test.py`: PASS 392, FAIL 0.

## What the lift means

- The known routes are closed: Mach lookups are denied by default with one measured allowed name, which is itself
  denied as an XPC service name; cross-domain lookup, register, inbound and bind networking, hid-control, task ports and
  signals outside the box are denied, and the suite tests each deny (signals by signal-0 probes run inside the box,
  the others by sandbox_check against the real profile).
- Held by text, not tested: job-creation; route A's launchd path (whether launchd asks the profile at all on the XPC
  path); the IOKit operations (iokit-open-user-client, iokit-open-service, iokit-set-properties,
  iokit-get-properties). N3 is not on this list: its probe was built and O1 is killed.
- This is not proof that no route exists. It says the routes we know of are closed or written down.
- Lifting does not schedule a real package run. Native builds are 1.1 work (T-0287). A real build that needs
  network-bind, a cross-domain lookup or mach-register fails closed and goes to Ines.
{% endraw %}

</div>
