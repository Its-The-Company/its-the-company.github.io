---
layout: "default"
title: "T-12023, BuilderBindingsUITests: what was found (2026-12-25)"
section: "documents"
description: "Done. The colour and icon menus on Setup close when an option is picked (.menuActionDismissBehavior(.enabled) on the palette Picker in SettingsOptionPictures.swift)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12023-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12023-handoff.md</code></span></div><h1>T-12023, BuilderBindingsUITests: what was found (2026-12-25)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Done.** The colour and icon menus on Setup close when an option is picked (`.menuActionDismissBehavior(.enabled)` on the
palette Picker in SettingsOptionPictures.swift).

- **Red before:** J-20261225-1425-xc-test, main at 03a19564d, both tries, BuilderBindingsUITests.swift:56: the menu's
  options were still on screen over 5 s after the pick, over the widget.
- **Green after:** J-20261225-2005-land-chk-a5ab71-2-499f44 (this change on 19372225): BuilderBindingsUITests passed first
  time. The menu was gone 0.2 to 1.2 s after six of seven picks; once, 17.9 s: the option was still there at the first
  look, and the second look itself took about 17 s, so when it closed in that time isn't known.
- **The line's other classes:** green in J-20261225-0416-xc-test (9 run, 5 for iPad only skipped, 0 failures).
- **Not this task's:** the same run is red as a whole for BuilderSetupTabUITests/testARemovedSettingLeavesItsLayersAsTheyWere,
  line 399: iOS lists the alert's Remove button twice, one in the other, so `app.alerts.buttons["Remove"].tap()` finds two.
  Noted on T-12978, whose test it is.
- **Not seen:** the menu on a real iPhone.
{% endraw %}

</div>
