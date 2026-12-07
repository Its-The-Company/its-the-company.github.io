---
layout: "default"
title: "T-7540 handoff: the seen check"
section: "documents"
description: "What it does, in light then dark (Debug app, -ui-style): Settings &gt; Packages; in light it adds pwhello_&lt;tag&gt; from Files so Added shows above Included with PyWidget; asserts both sections are on one screen and shoots\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7540-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-7540-handoff.md</code></span></div><h1>T-7540 handoff: the seen check</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Status: the UI test for the seen check is written but has NEVER RUN, so it is not committed.
Patch: ops/plans/T-7540-seen-test.patch (adds PackagesFilesUITests.testPackagesShowsAddedAboveIncludedAndABundledPageInLightAndDark
and a keepShot helper; it reuses the class's setUp, which writes this run's wheel into On My iPhone).

What it does, in light then dark (Debug app, -ui-style): Settings > Packages; in light it adds pwhello_<tag> from Files so
Added shows above Included with PyWidget; asserts both sections are on one screen and shoots
packages-both-sections-<look>.png; opens requests' page (purpose + Licence row) and shoots packages-bundled-requests-<look>.png
into pywidget/app-guide-shots/ (SHOT_DIR to redirect); in dark it goes back and removes the package.

Run (needs a Simulator slot here; the runner sends attachments only for a failing job):
  git apply ops/plans/T-7540-seen-test.patch
  (cd pywidget/ios && xcodegen generate)
  tools/xc_run.sh T-7540 --here --out /tmp/T-7540-ui.log -- -project PyWidget.xcodeproj -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' -resultBundlePath /tmp/T-7540-ui.xcresult -only-testing:PyWidgetUITests/PackagesFilesUITests/testPackagesShowsAddedAboveIncludedAndABundledPageInLightAndDark test

Tries on 12-06: 13, all exit 75 (Mac mini CPU 0-37% idle, under 40%, or another xcodebuild test run going: pids 59660, 3023).
Risks to check on the first run: whether "Included with PyWidget" is found as a staticText (section header);
whether the back button is navigationBars.buttons.firstMatch; whether the both-sections screen fits without scrolling
on the 17e (the assert says so if not).
After it passes: commit the test and the 4 PNGs, copy the two light/dark pairs into documents/app/ if the page should
show them, replace "Not done yet" first bullet in documents/app/packages-included.md, then Pernille review.
{% endraw %}

</div>
