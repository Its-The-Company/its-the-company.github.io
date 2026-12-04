---
layout: "default"
title: "T-4183 handoff"
section: "documents"
description: "The 11-17 note is replaced; its steps (T-0193, T-0811, T-2723, T-4139) are closed."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4183-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 44 · Fri Dec 4</span><span><code>ops/plans/T-4183-handoff.md</code></span></div><h1>T-4183 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The 11-17 note is replaced; its steps (T-0193, T-0811, T-2723, T-4139) are closed.

## On this branch (not on main yet)
- ebe2b8760d ops <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-outbox note (T-7073, Evan's tap-speed request)
- fff33f75b0 T-6755 (empty commit; runner evidence in its body)
Not on this branch: T-6822's partial (82cbc3f3f6) and T-6824 (2f0debd7f3). They were picked, then dropped by the
lane-b Operator on 12-04. Evan's 12-03 7:46 PM words (#325 c7397144921) take setup options off the project page and
open a widget straight into the Builder's Setup tab (T-7105). The 10:4x PM note on T-6822 says not to restore these
commits onto a lane, and the "lane b2 lands what it has already built" line is a board note, not Evan's words.
Both commits stay at <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/b2/20261203-221910-62051 for T-7105 to reuse or close.

## Steps left in the packet, and why none was built on 12-04
- T-4468: only a person's iPhone check is left (card ops/requests/t4468-premade-pages-phone-card.md, needs T-5050).
- T-6820: withdrawn by Evan's pick A on 12-02 5:01 PM (#325 c7360113379): every project opens on its project
  page. Its board line is still open and should be withdrawn (not ticked by a session).
- T-6822 (rest) and T-6823: wait for T-7105 (Builder Setup tab, open; a T-7105 run was going in Pernille's scratch copy at 1:30 AM 12-04), which decides where
  the setup rows live. Then rewrite or close both lines.
- T-6826: not built. Spike T-6825 said no, so Edit Widget is out of 1.0 (Operator note 12-02 7:16 PM).
  The line is still open and should be closed.
- T-5708 (Maren), T-5011 (Pernille): not mine.

## Next session
Unit run at c72116a5 (HEAD with all four picks, before the drop): J-20261204-0133-land-chk-a5ab71-3-06423d, 3606 executed, 5 skipped, 0 failed.
Open only after T-7105 lands, or after a person's iPhone check on T-4468. Nothing in the working tree.
{% endraw %}

</div>
