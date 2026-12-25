---
layout: "default"
title: "answer 503"
section: "documents"
description: "Answering Evan&#x27;s 1:19 AM ET message: the plan is written, drawn and on the board. None of it is built yet."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/answer-503.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/many-looks/answer-503.md</code></span></div><h1>answer 503</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Answering Evan's 1:19 AM ET message: the plan is written, drawn and on the board. None of it is built yet.

**Decided**

- **Patterns** (T-12995): fifteen widgets, one per pattern, 3D Model included. Setup starts with drawing and background colors, then frame rate and that pattern's numbers. Colors can change with light and dark or the time of day; rain and the like stay in Layers.
- **Gallery** (T-12998): one Patterns card opens to all fifteen, with Get on each and Get All.
- **Get** (T-12993): it replaces "Add Widget", and a widget you have opens its Gallery Preview. This reverses Jeremy's 12-01 request that it open in Projects.
- **Dice** (T-12994): dice or coins, with count, faces, colors and speed.
- **Layers:** Dice doesn't use Displays. It is 242 layers, up to 11 deep. The plan is one repeated piece: 12 layers, 4 deep. Displays suit widgets that rearrange themselves. Fourteen other widgets get the same cleanup.

**Reloading:** our code causes extra reloads in three ways. Moving patterns and Dice ask for an update every 15 minutes. A tap on one widget, or an update PyWidget makes, reloads the others. Opening PyWidget asks again for each widget. T-12991 and T-12992 address these and can start now. iOS will still reload sometimes.

**Not known yet**

- Which of these is the blinking you see. A film on the iPhone should tell.
- The highest frame rate. Most run at 8 to 10 a second. We aim for 15, and 30 where it fits.
- Whether four dice fit in memory, even still.
- Whether the full roll can come back (T-12731, now top priority). It needs an iPhone test first.
{% endraw %}

</div>
