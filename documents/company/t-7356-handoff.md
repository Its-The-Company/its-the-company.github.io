---
layout: "default"
title: "T-7356 handoff (paused 2026-12-13 04:3x, lane a3, Idris)"
section: "documents"
description: "No fix committed: four tries at a local run (03:24-04:28) got no result. One was a missing -scheme; three got exit 75 (CPU load, then the 45-minute Simulator boot gate)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7356-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-7356-handoff.md</code></span></div><h1>T-7356 handoff (paused 2026-12-13 04:3x, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3, Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
No fix committed: four tries at a local run (3:24-4:28 AM) got no result. One was a missing `-scheme`; three got exit 75 (CPU load, then the 45-minute Simulator boot gate).

Likely cause, from the code and not reproduced: testAddWidget's long press at (0.5, 0.55) can land on a widget or icon. SpringBoard then shows that item's menu with "Edit Home Screen", which this test never taps. The sibling tests do tap it (WidgetKitCheckTests.enterEditMode, LauncherWindowsUITests, HomeScreenEditModeUITests). That gives line 242 plus 3 knock-on failures. Intermittent: testAddWidget ran in the daily jobs 12-06..12-12 without failing.

Next: apply the patch below, then run `tools/xc_run.sh T-7356 -- ... -scheme <scheme> -only-testing:<UI target>/AddWidgetTests/testAddWidget`. Start the run early: the boot gate can hold it up to 45 min. Once it passes, commit "T-7356 Idris: ..." with Plain/Evidence/ws lines and queue a MacBook job for the test (`tools/jobs.py create`). The line ticks itself when that job passes. A copy of the patch is also in `/Volumes/SANDISK SSD/company-scratch/T-7356-idris/`.

The patch taps "Edit Home Screen" if shown, matches "Add Widget" by suffix and waits 5 s. On a red run it prints what lies under the press point and the path taken, and keeps a screenshot and the element tree.

```diff
diff --git a/pywidget/ios/UITests/AddWidgetTests.swift b/pywidget/ios/UITests/AddWidgetTests.swift
index e5e791683e..656b104658 100644
--- a/pywidget/ios/UITests/AddWidgetTests.swift
+++ b/pywidget/ios/UITests/AddWidgetTests.swift
@@ -229,19 +229,31 @@ final class AddWidgetTests: XCTestCase {
         // T-0743: a widget from an earlier run must not pass this test, so count first, require one more after.
         let before = placedCount(sb)
         print("PWCOUNT-BEFORE \(before)")
-        // Long-press empty Home Screen area to enter jiggle mode.
-        sb.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.55)).press(forDuration: 1.5)
+        // A long press on the wallpaper enters edit mode; one that lands on an icon or a widget shows that item's menu,
+        // whose Edit Home Screen does the same (WidgetKitCheckTests.enterEditMode, HomeScreenEditModeUITests).
+        // T-7356: this test had no menu path, so when the press point was covered (widgets left by earlier tests, which
+        // the before-count above allows for) neither Edit nor Add Widget came: J-20261205-0254, line 242 and 3 after it.
+        let point = CGVector(dx: 0.5, dy: 0.55)
+        logPressPoint(sb, point)
+        sb.coordinate(withNormalizedOffset: point).press(forDuration: 1.5)
+        let menu = sb.buttons["Edit Home Screen"]
         let edit = sb.buttons["Edit"]
+        let add = sb.buttons.matching(NSPredicate(format: "label ENDSWITH 'Add Widget'")).firstMatch
+        var path = "wallpaper"
+        if sb.waitAnsweringLocationPrompt(for: menu, timeout: 2) {
+            path = "menu"
+            menu.tap()
+        }
         if sb.waitAnsweringLocationPrompt(for: edit, timeout: 3) {
+            path += "+edit"
             edit.tap()
-            let add = sb.buttons["Add Widget"]
-            XCTAssertTrue(sb.waitAnsweringLocationPrompt(for: add, timeout: 3), sb.debugDescription)
-            add.tap()
-        } else {
-            let plus = sb.buttons["Add Widget"]
-            XCTAssertTrue(sb.waitAnsweringLocationPrompt(for: plus, timeout: 3), sb.debugDescription)
-            plus.tap()
         }
+        print("PWPRESS \(path)")
+        let addShown = sb.waitAnsweringLocationPrompt(for: add, timeout: 5)
+        if !addShown { keepScreen(sb, "t7356-no-add-widget-after-\(path)") }
+        XCTAssertTrue(addShown, "no Add Widget after the long press (path \(path)): \(sb.debugDescription)")
+        guard addShown else { return }
+        add.tap()
         let search = sb.searchFields.firstMatch
         XCTAssertTrue(search.waitForExistence(timeout: 5), sb.debugDescription)
         search.tap()
@@ -276,6 +288,30 @@ final class AddWidgetTests: XCTestCase {
         XCTAssertEqual(after, before + 1, "the add must place exactly one widget (before \(before), after \(after))")
     }
 
+    /// T-7356: what lies under the long press, printed before it, so a red run says whether the point was wallpaper.
+    func logPressPoint(_ sb: XCUIApplication, _ point: CGVector) {
+        let f = sb.frame
+        let p = CGPoint(x: f.minX + f.width * point.dx, y: f.minY + f.height * point.dy)
+        // One snapshot of the tree, walked here: a query per element would cost a round trip each.
+        var under: [String] = []
+        func walk(_ e: XCUIElementSnapshot) {
+            if e.frame.contains(p), e.frame.width < f.width, !e.label.isEmpty {
+                under.append("\(e.elementType.rawValue) '\(e.label)' \(e.frame)")
+            }
+            e.children.forEach(walk)
+        }
+        if let root = try? sb.snapshot() { walk(root) }
+        print("PWPRESS-POINT \(p): " + (under.isEmpty ? "nothing" : under.joined(separator: "; ")))
+    }
+
+    /// T-7356: a red run keeps SpringBoard's screen and its element tree (the failure line alone is cut short).
+    func keepScreen(_ sb: XCUIApplication, _ name: String) {
+        let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
+        shot.name = name; shot.lifetime = .keepAlways; add(shot)
+        let tree = XCTAttachment(string: sb.debugDescription)
+        tree.name = name + "-tree"; tree.lifetime = .keepAlways; add(tree)
+    }
+
     /// PyWidget widgets on the visible Home Screen page (same query as WidgetKitCheckTests.homeWidgets,
     /// counted, not keyed by family, so two of one size both count).
     func placedCount(_ sb: XCUIApplication) -> Int {
```
{% endraw %}

</div>
