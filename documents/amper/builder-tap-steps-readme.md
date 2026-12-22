---
layout: "default"
title: "Tap steps"
section: "documents"
description: "Largest text (10): icons go, words start under number, Pro and right end."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-tap-steps-readme.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-tap-steps/README.md</code></span></div><h1>Tap steps</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
"=": as written.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:867px" markdown="1">

|Where|Words|VoiceOver says|
|---|---|---|
|02|"Add 1 to count"|"Step 1 of 2. Add 1 to count."|
|Other steps|Take 1 from count, down to 0; Add round to total; Turn sound on or off; Next page of 3; Add word to the end of words|=|
|Closed If|If count is at least 10 and sound is on: Run next_word() and 1 more. Otherwise, 2 more|=|
|Open step|What it does|=|
|Its …, or long press|Move Up, Move Down, Duplicate, Delete (Otherwise: Delete)|as actions|
|After a move||Moved. Step 1 of 3. Into the If. Step 2b, 2 of 2. Out of the If. Step 3 of 4.|
|03|"Add a Check"|"What to check, count" "How, is at least" "Compare with, 10" "Add Otherwise, if" "Add Otherwise"|
|Compare with|Type a number or words|=|
|12|"All of these"; Any of these|"Remove the check on sound"|
|11|"Only as the last step" "This tap already refreshes the widget."|=, "Dimmed."|
|Refresh out||Refresh removed. This tap already refreshes the widget.|
|Inside an If, dimmed|If…: Not inside another If. Use Otherwise, if. Group's line: It can't go inside an If.|=|
|02|"Runs in the widget at once. If a step fails, every saved value stays as it was."|=|
|05|"Runs in PyWidget, then refreshes the widget."|"Step 2b, 1 of 1 in Otherwise, if."|
|06|"Runs in PyWidget. If a step before Refresh fails," "Always last"|=|
|Function, before iOS 27|Opens PyWidget, does the steps, then refreshes the widget.|=|
|Function, internal TestFlight|Runs in the widget, then refreshes it.|=|
|Opening last|Opens PyWidget, does the steps, then opens the address. If a step before that fails, nothing is saved or opened.|=|
|07|"Choose a saved value" "3 steps aren't finished. Until they are, a tap does nothing."|"Not finished:"|
|08|"Step 2c failed"|=|
|09|"Ran" "Skipped" "No, count was 8"|Step 2a. Set count to 0. Skipped.|

</div>


**Largest text (10):** icons go, words start under number, Pro and right end.

**Mine:**
- One last step: another replaces it.
- "Saved value": what a function sent stays sent.
{% endraw %}

</div>
