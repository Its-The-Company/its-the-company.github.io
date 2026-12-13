---
layout: "default"
title: "T-7498 handoff (paused 2026-12-13 6:47 AM ET, lane a3, Idris)"
section: "documents"
description: "Not stale. No fix committed: two tries at a local run (5:16 AM ET and 6:47 AM ET) got exit 75 at 0% CPU idle, and the idle wait ran out at its 90-minute limit."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7498-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-7498-handoff.md</code></span></div><h1>T-7498 handoff (paused 2026-12-13 6:47 AM ET, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3, Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Not stale. No fix committed: two tries at a local run (5:16 AM ET and 6:47 AM ET) got exit 75 at 0% CPU idle, and the idle wait ran out at its 90-minute limit.

Evidence: the newest run with WidgetKitCheckTests, J-20261213-0206-xc-test at 21b2b0b527 (every test change since 7cfa4d4ae), still fails E, F, I, M, Q and T, twice each, at WidgetKitCheckTests.swift:3752 (setWidget found no row). J and R passed. W never ran: the job hit its time limit. Read it with `python3 tools/xc_route.py status J-20261213-0206-xc-test`.

Cause, from that job's log: the runner's Simulator holds many leftover widget folders, so the Edit Widget choices list ran 21 pages. setWidget stopped at its default 16 swipes with the list at 81%; a "Countdown" row only drew at 91%. testR passes 40 swipes and passed.

The line's title names AcknowledgementsUITests only because runner_watch names a card after the first class in the job's test list; none of its tests failed.

Overlaps T-8367 and T-8425 (same 12-13 job).

Next: apply the patch below, run `tools/xc_run.sh T-7498 -- ... -only-testing:<UI target>/WidgetKitCheckTests` on the Mac mini's iPhone 17e (FCC3968B, 172 folders), and once all nine (E F I J M Q R T W) pass, commit "T-7498 Idris: ..." with Plain/Evidence/ws lines. The test change needs a review record (`tools/merge.sh review`) by a worker who did not write it. A copy of the patch is also in `/Volumes/SANDISK SSD/company-scratch/T-7498-idris/maxswipes-60.patch`.

```diff
diff --git a/pywidget/ios/UITests/WidgetKitCheckTests.swift b/pywidget/ios/UITests/WidgetKitCheckTests.swift
index d273643612..16b01f4e77 100644
--- a/pywidget/ios/UITests/WidgetKitCheckTests.swift
+++ b/pywidget/ios/UITests/WidgetKitCheckTests.swift
@@ -3670,7 +3670,7 @@ final class WidgetKitCheckTests: XCTestCase {
     /// below it.
     /// `current`: the title the widget is set to now, when its parameter button shows that title (T-4093: a Pro premade
     /// chosen before reads as its own title, not "Widget").
-    func setWidget(_ widget: XCUIElement, to title: String, current: String? = nil, maxSwipes: Int = 16) throws {
+    func setWidget(_ widget: XCUIElement, to title: String, current: String? = nil, maxSwipes: Int = 60) throws {
         widget.press(forDuration: 1.2)
         let edit = sb.buttons["Edit Widget"]
         XCTAssertTrue(edit.waitForExistence(timeout: 4), "no Edit Widget: \(sb.debugDescription)")
@@ -3703,8 +3703,13 @@ final class WidgetKitCheckTests: XCTestCase {
         // a premade's row is not drawn at all. Review M (Pernille): it scrolls only once the list has drawn a cell, and
         // toward the row: a drawn match above the list's top (an own widget's row, listed first, that came late) is
         // scrolled down to, one below it up to; with no match drawn, 2 s after the first cell it pages down the list, and
-        // back up from its end (a late own row lists at the top). At most 16 swipes (`maxSwipes`; T-8088: a premade low in
-        // the list on a Simulator holding 119 own widgets needs more); each gives the row 4 s more.
+        // back up from its end (a late own row lists at the top). At most `maxSwipes` swipes; each gives the row 4 s more.
+        // T-7498: the default was 16 (T-8088 and T-4286 passed 40 for a premade low in a long list). On the runner's
+        // Simulator (widget folders left by other tests; the Mac mini's iPhone 17e holds 172) the list ran 21 pages, rows
+        // sorted by id, so "token_", "tap_" and the premades sit at its foot: J-20261213-0206-xc-test's E, F, I, M, Q
+        // and T stopped at 16 swipes with the list at 81%, a bare "Countdown" row drew at 91%, and testR, at 40, passed.
+        // One slow swipe pages about one page, so 60 reaches the end and back on a 25-page list; paging still stops once
+        // both ends are reached (`ends`).
         var row = found(), drawn: Date?, swipes = 0, toward = 0, pagingDown = true, ends = 0
         let opened = Date()
         var listed = opened.addingTimeInterval(18)
```
{% endraw %}

</div>
