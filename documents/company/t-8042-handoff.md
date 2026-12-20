---
layout: "default"
title: "T-8042 handoff (Operator for Idris, 2026-12-20 09:05 ET)"
section: "documents"
description: "Paused: the fix below is written but has never run. Nothing for T-8042 is committed. Lane-b session of 12-20: no test slot all morning. The Mac mini&#x27;s load sent the run to the MacBook, which won&#x27;t run uncommitted files\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8042-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/T-8042-handoff.md</code></span></div><h1>T-8042 handoff (Operator for Idris, 2026-12-20 9:05 AM ET)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Paused: the fix below is written but has never run. Nothing for T-8042 is committed. <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">Lane</span>-b session of 12-20: no test slot all morning. The Mac mini's load sent the run to the MacBook, which won't run uncommitted files (exit 2, 8:22 AM). A `--here` run waited 1185 s and exited 75 (8:42 AM). One was still queued at 9:00 AM and was stopped there.

## 1. What the failed job is

J-20261210-0201-xc-test-2 is the nightly UI part of 12 classes. Its board line takes the first class's name (AIEditEntryUITests), as T-7854's does. The re-run J-20261220-0226-xc-test-3 at 302a9ec69 found two things:
- Every class before WidgetKitCheckTests passed, including the 12-10 failures HomeScreenGridUITests and ShellUITests.
- The run was stopped at its 3,516 s limit inside WidgetKitCheckTests, which started at 4:17:57 AM and was stopped at 4:43:18 AM.

Two causes:
1. **The time limit.** T-10688 (tools/xc_route.py) and T-10687 (tools/failed_job_recheck.py) own this. T-8042 can't go green until T-10688 lands too.
2. **The test code (this note).** testE (twice), testI (iteration 1), testR (twice) and testT all failed at WidgetKitCheckTests.swift:3761 in setWidget with the same summary: "no [...] row in the widget's choices after 19 s (0 listed but not hittable, 12 cells drawn, 2 swipes, 0 toward a listed match, list ends reached: 2)". The PWTREE-WK-CHOOSE dumps show a long list: dozens of "Keep (<uuid>.widget)" rows sorted by id, and the token_/font_/premade rows near its foot. Even so, the loop counted both ends after one swipe each way.

## 2. Cause (Idris, not yet proven on a run)

In all 6 failures the list never moved: the scroll bar read "10 pages", 0%. The trace shows the list counted as "at the top" while its first row sat at the top, which fits an empty list snapshot. `edge()` read the list 500 ms after a slow swipe, got the same value (or "" from an empty snapshot) and toggled `ends`. Two such reads gave up.

## 3. The fix (test-only, on 9f44ddbe98)

setWidget reads the list only after it stops moving. An empty read counts as unknown, never as "no change". An end needs 3 unchanged swipes in a row, or the scroll bar at 0%/100%. maxSwipes keeps its meaning. Each swipe prints a PWTREE-WK-PAGE line. Apply with `git apply` from the worktree root:

```diff
diff --git a/pywidget/ios/UITests/WidgetKitCheckTests.swift b/pywidget/ios/UITests/WidgetKitCheckTests.swift
index 96d2899233..d4bbb34f62 100644
--- a/pywidget/ios/UITests/WidgetKitCheckTests.swift
+++ b/pywidget/ios/UITests/WidgetKitCheckTests.swift
@@ -3714,7 +3714,7 @@ final class WidgetKitCheckTests: XCTestCase {
         // and T stopped at 16 swipes with the list at 81%, a bare "Countdown" row drew at 91%, and testR, at 40, passed.
         // One slow swipe pages about one page, so 60 reaches the end and back on a 25-page list; paging still stops once
         // both ends are reached (`ends`).
-        var row = found(), drawn: Date?, swipes = 0, toward = 0, pagingDown = true, ends = 0
+        var row = found(), drawn: Date?, swipes = 0, toward = 0, pagingDown = true, ends = 0, stalls = 0
         let opened = Date()
         var listed = opened.addingTimeInterval(18)
         // T-7734: the drawn cells from one snapshot of the list. Read by index (allElementsBoundByIndex, then each one's
@@ -3727,10 +3727,31 @@ final class WidgetKitCheckTests: XCTestCase {
             }
             return walk(root)
         }
-        func edge() -> String {
-            let all = drawnCells()
-            return (pagingDown ? all.last : all.first).map { "\($0.label) \($0.frame.minY)" } ?? ""
+        // T-8042: the list's own scroll bar ("Vertical scroll bar, 10 pages", value "0%" at the top), read by one query
+        // and not through the snapshot, so an end has a second witness.
+        let bar = list.descendants(matching: .any).matching(NSPredicate(format: "label BEGINSWITH 'Vertical scroll bar'")).firstMatch
+        func barValue() -> String? { bar.exists ? bar.value as? String : nil }
+        // T-8042: what the list shows: every drawn cell's label and top, and the scroll bar's value. An empty cell read (a
+        // snapshot that failed) is unknown, never "unchanged" and never "at the top".
+        struct View: Equatable { var cells: [String]; var top: CGFloat?; var bar: String? }
+        func view() -> View {
+            var all = drawnCells()
+            if all.isEmpty { usleep(500_000); all = drawnCells() }
+            return View(cells: all.map { "\($0.label)@\(Int($0.frame.minY))" }, top: all.first?.frame.minY, bar: barValue())
+        }
+        // After a swipe, read until two reads in a row agree (the list stopped), at most 3 s.
+        func settled() -> View {
+            var last = view()
+            let until = Date().addingTimeInterval(3)
+            while Date() < until {
+                usleep(400_000)
+                let now = view()
+                if now == last, !now.cells.isEmpty { return now }
+                last = now
+            }
+            return last
         }
+        var lastRead = ""
         while row == nil, Date() < listed {
             if drawn == nil, cells.count > 0 { drawn = Date() }
             if let drawn, swipes < maxSwipes {
@@ -3739,16 +3760,27 @@ final class WidgetKitCheckTests: XCTestCase {
                     swipes += 1; toward += 1
                     listed = max(listed, Date().addingTimeInterval(4))
                 } else if ends < 2, Date() > drawn.addingTimeInterval(2) {
-                    // At the top (its first drawn cell at the list's top edge) a swipe down could pull the sheet away.
-                    let atTop = !pagingDown && (drawnCells().first?.frame.minY ?? 0) >= list.frame.minY - 1
-                    let was = edge()
-                    if !atTop {
+                    // T-8042 (J-20261220-0226-xc-test-3): an end was counted on one read 500 ms after one swipe, so E, I, R
+                    // and T stopped after a swipe each way with the list still at 0% of 10 pages. Now an end is a positive
+                    // read (the first cell at the list's top, or the bar at 0% going up, 100% going down) or three
+                    // swipes in a row that moved nothing, each read once the list has settled.
+                    let was = settled()
+                    let atTop = !pagingDown && (was.bar == "0%" || (was.top.map { $0 >= list.frame.minY - 1 } ?? false))
+                    let atFoot = pagingDown && was.bar == "100%"
+                    var now = was
+                    if !atTop, !atFoot {
                         if pagingDown { sb.swipeUp(velocity: .slow) } else { sb.swipeDown(velocity: .slow) }
                         swipes += 1
                         listed = max(listed, Date().addingTimeInterval(4))
-                        usleep(500_000)
+                        now = settled()
+                        let known = !was.cells.isEmpty && !now.cells.isEmpty
+                        let moved = (known && was.cells != now.cells) || (was.bar != nil && now.bar != nil && was.bar != now.bar)
+                        stalls = moved ? 0 : stalls + 1
                     }
-                    if atTop || edge() == was { pagingDown.toggle(); ends += 1 }
+                    lastRead = "\(now.cells.count) cells, last \(now.cells.last ?? "none"), bar \(now.bar ?? "none")"
+                    print("PWTREE-WK-PAGE \(pagingDown ? "down" : "up") swipe \(swipes): before \(was.cells.count) cells, "
+                          + "last \(was.cells.last ?? "none"), bar \(was.bar ?? "none"); after \(lastRead); stalls \(stalls)")
+                    if atTop || atFoot || stalls >= 3 { pagingDown.toggle(); ends += 1; stalls = 0 }
                 }
             }
             usleep(500_000)
@@ -3760,7 +3792,7 @@ final class WidgetKitCheckTests: XCTestCase {
         let waited = Int(Date().timeIntervalSince(opened).rounded())
         let pick = try XCTUnwrap(row, "no \(Self.pickerTitles(title)) row in the widget's choices after \(waited) s (\(rows.count) listed "
                                      + "but not hittable, \(cells.count) cells drawn, \(swipes) swipes, \(toward) toward a listed match, "
-                                     + "list ends reached: \(ends))")
+                                     + "list ends reached: \(ends); last read: \(lastRead.isEmpty ? "none" : lastRead))")
         pick.tap()
         sleep(2)
         // Below the sheet is the blurred Home Screen; a tap there closes it. Home, if the sheet is still up.
```

## 4. What is left

1. Apply the patch. Run `xcodegen generate` in pywidget/ios. Run `tools/xc_run.sh T-8042 -- ... -only-testing:PyWidgetUITests/WidgetKitCheckTests/testRCustomFontFromTheAppGroupDraws`, with the scheme. The Mac mini's iPhone 17e Simulator holds about 172 widget folders, so it reproduces the long list. Then run testETokenOnTheHomeScreen.
2. Run `-only-testing:PyWidgetTests` once. Commit "T-8042 Idris: ...". Have the change reviewed (it touches pywidget/).
3. T-8367 (P3, rows among many widgets) overlaps. If the fix meets its Done-when, say so; do not tick it from here.
4. Don't tick T-8042 by hand. runner_watch ticks it once a nightly part passes, which also needs T-10688.

## 5. 12-20 11:2x ET, lane-b (Idris)

Stopped by the Investors' pause <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> (Jeremy, #503 c7890055729, 11:12 AM ET). The patch is reverted in the work copy. Nothing in pywidget/ is committed.

**What ran.** No test ran. testR was asked for twice with `tools/xc_run.sh T-8042 --here`:
- 10:57: the Mac mini's gate refused `--here` (CPU 0% idle, load 30/35). The run was sent to the MacBook runner's pre-merge queue. It waited 1,208 s and was still 4th when it timed out with exit 75 at 11:17 AM (a wait, not a red).
- 11:18: the second request kept its place (1 ahead). It was stopped at about 11:22 AM for the pause, before it reached the runner.

There are no PWTREE-WK-PAGE lines and no finding. The cause in section 2 is still unproven.

**Corrected patch (review before any run; it replaces section 3's diff).** There are two changes to the diff in section 3:
1. **Timing.** `listed` was extended by 4 s at the swipe. The settle after it and a second settle before the next swipe could take about 7-8 s per step, so the loop could stop partway down the list with `ends < 2`. Now the read after one swipe is reused as the read before the next one (`prev`, cleared when the toward-a-match branch swipes). The 4 s starts only after the settle.
2. **Top.** Going up with a scroll bar, only its 0% counts as the top. The first cell's place is used only when there is no bar.

**Routing note for the next run.** The patch is uncommitted, so the MacBook runner can't take it (exit 2). The Mac mini's gate sends Simulator runs to the MacBook when the Mac mini is loaded. A pass only counts if it ran on a Simulator with the long list (the Mac mini's iPhone 17e) and its PWTREE-WK-PAGE lines show the bar moving past 0% over several swipes. If `stalls` climbs while the bar holds still, the swipe target (`sb`, mid-screen) is the cause, not the reads.

Apply this from the worktree root with `git apply`, then follow section 4:

```diff
diff --git a/pywidget/ios/UITests/WidgetKitCheckTests.swift b/pywidget/ios/UITests/WidgetKitCheckTests.swift
index 96d2899233..529b3150cf 100644
--- a/pywidget/ios/UITests/WidgetKitCheckTests.swift
+++ b/pywidget/ios/UITests/WidgetKitCheckTests.swift
@@ -3714,7 +3714,7 @@ final class WidgetKitCheckTests: XCTestCase {
         // and T stopped at 16 swipes with the list at 81%, a bare "Countdown" row drew at 91%, and testR, at 40, passed.
         // One slow swipe pages about one page, so 60 reaches the end and back on a 25-page list; paging still stops once
         // both ends are reached (`ends`).
-        var row = found(), drawn: Date?, swipes = 0, toward = 0, pagingDown = true, ends = 0
+        var row = found(), drawn: Date?, swipes = 0, toward = 0, pagingDown = true, ends = 0, stalls = 0
         let opened = Date()
         var listed = opened.addingTimeInterval(18)
         // T-7734: the drawn cells from one snapshot of the list. Read by index (allElementsBoundByIndex, then each one's
@@ -3727,28 +3727,64 @@ final class WidgetKitCheckTests: XCTestCase {
             }
             return walk(root)
         }
-        func edge() -> String {
-            let all = drawnCells()
-            return (pagingDown ? all.last : all.first).map { "\($0.label) \($0.frame.minY)" } ?? ""
+        // T-8042: the list's own scroll bar ("Vertical scroll bar, 10 pages", value "0%" at the top), read by one query
+        // and not through the snapshot, so an end has a second witness.
+        let bar = list.descendants(matching: .any).matching(NSPredicate(format: "label BEGINSWITH 'Vertical scroll bar'")).firstMatch
+        func barValue() -> String? { bar.exists ? bar.value as? String : nil }
+        // T-8042: what the list shows: every drawn cell's label and top, and the scroll bar's value. An empty cell read (a
+        // snapshot that failed) is unknown, never "unchanged" and never "at the top".
+        struct View: Equatable { var cells: [String]; var top: CGFloat?; var bar: String? }
+        func view() -> View {
+            var all = drawnCells()
+            if all.isEmpty { usleep(500_000); all = drawnCells() }
+            return View(cells: all.map { "\($0.label)@\(Int($0.frame.minY))" }, top: all.first?.frame.minY, bar: barValue())
+        }
+        // After a swipe, read until two reads in a row agree (the list stopped), at most 3 s.
+        func settled() -> View {
+            var last = view()
+            let until = Date().addingTimeInterval(3)
+            while Date() < until {
+                usleep(400_000)
+                let now = view()
+                if now == last, !now.cells.isEmpty { return now }
+                last = now
+            }
+            return last
         }
+        var lastRead = "", prev: View?
         while row == nil, Date() < listed {
             if drawn == nil, cells.count > 0 { drawn = Date() }
             if let drawn, swipes < maxSwipes {
                 if let match = rows.allElementsBoundByIndex.first {
                     if match.frame.midY < list.frame.minY { sb.swipeDown(velocity: .slow) } else { sb.swipeUp(velocity: .slow) }
-                    swipes += 1; toward += 1
+                    swipes += 1; toward += 1; prev = nil
                     listed = max(listed, Date().addingTimeInterval(4))
                 } else if ends < 2, Date() > drawn.addingTimeInterval(2) {
-                    // At the top (its first drawn cell at the list's top edge) a swipe down could pull the sheet away.
-                    let atTop = !pagingDown && (drawnCells().first?.frame.minY ?? 0) >= list.frame.minY - 1
-                    let was = edge()
-                    if !atTop {
+                    // T-8042 (J-20261220-0226-xc-test-3): an end was counted on one read 500 ms after one swipe, so E, I, R
+                    // and T stopped after a swipe each way with the list still at 0% of 10 pages. Now an end is a positive
+                    // read (the first cell at the list's top, or the bar at 0% going up, 100% going down) or three
+                    // swipes in a row that moved nothing, each read once the list has settled. The read after one swipe is
+                    // the read before the next (only a 500 ms wait and `found()` lie between), so each swipe costs one
+                    // settle, and the 4 s it adds start after that settle. With a bar, its 0% is the top; the first cell's
+                    // place is the witness only when there is no bar.
+                    let was = prev ?? settled()
+                    let atTop = !pagingDown && (was.bar.map { $0 == "0%" } ?? (was.top.map { $0 >= list.frame.minY - 1 } ?? false))
+                    let atFoot = pagingDown && was.bar == "100%"
+                    var now = was
+                    if !atTop, !atFoot {
                         if pagingDown { sb.swipeUp(velocity: .slow) } else { sb.swipeDown(velocity: .slow) }
                         swipes += 1
+                        now = settled()
                         listed = max(listed, Date().addingTimeInterval(4))
-                        usleep(500_000)
+                        let known = !was.cells.isEmpty && !now.cells.isEmpty
+                        let moved = (known && was.cells != now.cells) || (was.bar != nil && now.bar != nil && was.bar != now.bar)
+                        stalls = moved ? 0 : stalls + 1
                     }
-                    if atTop || edge() == was { pagingDown.toggle(); ends += 1 }
+                    lastRead = "\(now.cells.count) cells, last \(now.cells.last ?? "none"), bar \(now.bar ?? "none")"
+                    print("PWTREE-WK-PAGE \(pagingDown ? "down" : "up") swipe \(swipes): before \(was.cells.count) cells, "
+                          + "last \(was.cells.last ?? "none"), bar \(was.bar ?? "none"); after \(lastRead); stalls \(stalls)")
+                    prev = now
+                    if atTop || atFoot || stalls >= 3 { pagingDown.toggle(); ends += 1; stalls = 0 }
                 }
             }
             usleep(500_000)
@@ -3760,7 +3796,7 @@ final class WidgetKitCheckTests: XCTestCase {
         let waited = Int(Date().timeIntervalSince(opened).rounded())
         let pick = try XCTUnwrap(row, "no \(Self.pickerTitles(title)) row in the widget's choices after \(waited) s (\(rows.count) listed "
                                      + "but not hittable, \(cells.count) cells drawn, \(swipes) swipes, \(toward) toward a listed match, "
-                                     + "list ends reached: \(ends))")
+                                     + "list ends reached: \(ends); last read: \(lastRead.isEmpty ? "none" : lastRead))")
         pick.tap()
         sleep(2)
         // Below the sheet is the blurred Home Screen; a tap there closes it. Home, if the sheet is still up.
```
{% endraw %}

</div>
