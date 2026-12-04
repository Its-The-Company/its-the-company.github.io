---
layout: "default"
title: "T 7148 controls comment"
section: "documents"
description: "Controls: their size and what they do to the 1.0 date (T-7148, Idris)"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7148-controls-comment.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 44 · Fri Dec 4</span><span><code>ops/plans/T-7148-controls-comment.md</code></span></div><h1>T 7148 controls comment</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Controls: their size and what they do to the 1.0 date (T-7148, Idris)**

Jeremy asked at 11:02 PM ET on Thu 12-03 for Controls to be built into the app now. They no longer wait for this report, and the work has started; this is the size and the date effect, as that <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> asks.

**What a control is.** The small round button or switch in Control Center, in the Lock Screen's two bottom corners, and on the Action button. pywidget gets two: a button that runs one of the person's Python functions, and a switch that flips an on/off value their script reads. One control works in all three places, but the person puts it there; iOS does not let an app place it for them.

**What "the widget's own style" can mean.** iOS draws every control itself, the same way for every app: a symbol, a title, a short optional value (for example "3 glasses") and one colour. No fonts, backgrounds or pictures. So the closest we can get is the widget's colour and a symbol the person picks; a "Match my widget" choice copies the widget's accent colour. On the Lock Screen only the symbol shows; on the Action button, the symbol and the value.

**Size, checked against today's code.** 14 days of my iOS build time, about 2.8 weeks (range 1.6 to 4.8), the same as on 11-20. That figure assumed the widget buttons' groundwork would exist first, and most of it is now built: the action type, actions stored with the widget, the Python side, the safe save of a widget's state, and a button that runs its script inside the widget (built; its phone check is still to come). So nothing is built twice, and nothing comes off the figure either. One gap: a control that opens a widget's Page, its code or a link needs the tap routing, which is not built yet, so the first controls run Python or open pywidget, and the other choices join when the routing lands, inside the range.

**The date.**
- Today: likely Tue 2027-07-13, range Sun 2027-04-04 to Mon 2027-12-06.
- With Controls built now: likely **Mon 2027-08-02, 20 days later**, range Thu 2027-04-15 to Sun 2028-01-09.

This is the same 20 days as choice A on 11-20. Building now rather than after the Builder does not change the total, because one engineer builds the iOS work in turn; it does mean the Builder starts later, so its first phone proof, which fixes the firm date, also moves about 20 days. I have moved `ops/milestones.json` to Mon 2027-08-02. Live Activities, from the same message, are sized on their own and are not in this figure.

**Next.** Step one is a day's throwaway test on the Simulator of what the build depends on, chiefly whether tapping a control can run the script without opening pywidget. If it cannot, every control opens pywidget to run, the figure falls by about a week, and I will say so here. The answers go in [`ops/plans/pywidget/controls.md`](../pywidget/controls.html).

**Still open from 11-20:** does an Investor have an iPhone 15 Pro or later, the models with the Action button? Without one, the Action button part is tested only on the Simulator, and the report will say so.
{% endraw %}

</div>
