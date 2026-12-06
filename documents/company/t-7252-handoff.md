---
layout: "default"
title: "T-7252 handoff (Operator for Idris, lane a3, 2026-12-05 21:30 ET)"
section: "documents"
description: "Not finished. The work is written and its unit tests pass, but the line&#x27;s done check, WidgetKitCheckTests testWPremadeRefreshButtonTopRightAndATapRerunsIt (testW), fails before the code this task changes. So the commit\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7252-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 45 · Sat Dec 5</span><span><code>ops/plans/T-7252-handoff.md</code></span></div><h1>T-7252 handoff (Operator for Idris, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3, 2026-12-05 9:30 PM ET)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Not finished. The work is written and its unit tests pass, but the line's done check, `WidgetKitCheckTests`
testWPremadeRefreshButtonTopRightAndATapRerunsIt (testW), fails before the code this task changes. So the commit
(5c297db306) was taken off the branch, and the patch is kept below so nothing is lost. Not ticked.

## What was done (in the patch below)

- L2, `Shared/TreeView.swift` `TreeRefreshButton.keepsItsName`: an accessibilityValue written after the refresh
  overlay moves ahead of it, after the moved labels. Without it, the button read "Refresh" with value "3 days left".
- Tests in `Tests/RefreshButtonNameTests.swift`: two new ones, one for the order and one with Countdown drawn as a placed
  widget with a value. Red without the fix: J-20261205-2037-land-chk-a5ab71-1-534330 (the 2 new tests fail, the 7
  existing ones pass). Green with it: J-20261205-2041-land-chk-a5ab71-1-51cdfe, 11/0 (RefreshButtonNameTests +
  WidgetButtonNameTests). The whole PyWidgetTests target was not run.
- L1, `UITests/WidgetKitCheckTests.swift` setWidget: the choices list is
  `collectionViews.matching(identifier != 'add-sheet-collection-view').firstMatch`.
- `docs/how-it-works/screens.md`: the refresh-button paragraph says a value stays on the widget, not the button.

## What stopped it

testW failed at WidgetKitCheckTests.swift:3315 ("no ... page"), twice: J-20261205-2046 and
J-20261205-2101-land-chk-a5ab71-1-062c41 (the second at the commit, nothing else changed). SpringBoard's Add Widget
search lists "PyWidget", but its widget pages never open. That happens before setWidget, so the run says nothing about
L1 either way. Idris reports the same message in J-20261205-0750, -1041 and -1844, all on commits without this change.
T-7442 carries that failure.

## Update (Operator, lane a, 2026-12-05 11:05 PM ET)

L2 and the docs line are now on main from another task: T-7350 (Pernille, 228242e681, landed 12-05 10:48 PM) moves an
accessibilityValue (and accessibilityHidden) written after the refresh overlay ahead of it, pins it in
RefreshButtonNameTests (10 of 10, J-20261205-2203; PyWidgetTests 3785/0, J-20261205-2206), and screens.md says a value
no longer reaches the button. So do NOT apply the TreeView.swift, RefreshButtonNameTests.swift or screens.md hunks
below: they would conflict with T-7350 and add nothing. Only L1 is left, the `WidgetKitCheckTests.swift` hunk
(setWidget's `list` excludes 'add-sheet-collection-view'); line 2942 on main is unchanged. T-7442 was still open at
this update, so testW still fails before setWidget and this session made no commit for the fix. The line now has
Links "needs T-7442".

## To carry on

Once T-7442 is green, apply only the WidgetKitCheckTests.swift hunk of the patch (`git apply`, from the worktree root) onto main, run RefreshButtonNameTests,
PyWidgetTests and testW, and commit "T-7252 Idris: ..." with Plain:, Evidence: and ws: lines. Pernille reviews.
The same patch is also at `/Volumes/SANDISK SSD/company-scratch/T-7252-idris/T-7252-5c297db306.patch`.

```diff
diff --git a/pywidget/docs/how-it-works/screens.md b/pywidget/docs/how-it-works/screens.md
index 288297cdb3..4291978235 100644
--- a/pywidget/docs/how-it-works/screens.md
+++ b/pywidget/docs/how-it-works/screens.md
@@ -94,7 +94,7 @@ checked: b1b72b32fd67
 
 One ready-made widget at full size in every size it offers, with its name and whether it needs Pro. At the top is Get, the item's only other action, the one that makes it the person's own (GalleryGet.swift; the drawing gallery-get.svg, beside this page, written by draw_gallery_get.py from the app's own words).
 
-The refresh button (T-5816): every ready-made widget, and every test widget in a tester build, draws a refresh button, the arrow.clockwise symbol, in the top-right corner of each Home Screen size it offers (top left in a right-to-left language). A tap runs the widget's Python again and redraws it. VoiceOver reads it as a button named "Refresh" (T-7083). The widget's own VoiceOver label, such as "Countdown, no events", is set on the whole view after the button is laid over it (`finish` in _premade.py), and SwiftUI would put it on every element under it, the button too: on the iPhone 17e Simulator (2026-12-03, run J-20261203-1654) the placed Countdown's button read "Countdown, no events". The renderer now applies a label that comes after a refresh button's overlay to what lies under the button (TreeRefreshButton.keepsItsName), so the button keeps its name and the widget keeps its label; the tree itself is unchanged, so a copy made with Get, whose shared parts are frozen, reads the same. Tests: Tests/RefreshButtonNameTests.swift (Countdown's bundled first render drawn as a placed widget: a button named Refresh, none named the widget's label, and an element still carrying it) and UITests/WidgetKitCheckTests.swift testWPremadeRefreshButtonTopRightAndATapRerunsIt, which finds the placed widget's button by that name alone. Both were run again on 2026-12-05 with T-7248's held labels in place (which run after keepsItsName and leave it as it is): the unit tests 5 of 5 (J-20261205-1250) and testW 1 of 1 (J-20261205-1255). It is an ordinary `ui.RefreshButton()` laid over the whole widget, so it moves like any other part: the widget's file names its corner in one line, `REFRESH_CORNER = "topTrailing"`, and "topLeading", "bottomTrailing" or "bottomLeading" snaps it to another corner. In a copy made with Get, change that line; there is no row on the Page for it yet. Nothing is drawn under it (T-5795): the button is a 32-point circle in a 44-point tap area, and each row that reaches under the circle gives up, on that side, as far as the circle reaches across it and 2 points more (40 beside its middle, 36 for a caption line above it), wherever the corner is set; the rest of the tap area may lie over a text, which stays readable. A ready-made widget does it in `clear`, a block of code the same in every ready-made file (not in the shared pywidget.premade_v1, which a copy made with Get keeps frozen), which reads the strings it is about to draw, so a longer name pads the row it now reaches along; a test widget pads the three rows beside the corner in its own `with_refresh`. A table's rows are padded together so their columns stay in line, and a ring or a bar in the corner is left alone. test_premade_refresh draws every one of these in every Home Screen size at each of the four corners and fails on any text or symbol under the circle; the Simulator is where the estimate is checked on a phone. The price is width: a Small row beside the circle's middle has 86 of its 126 points, so at the Page's limits a long name, and in GitHub a figure, is cut with an ellipsis where it was whole (test_premade_text_max lists each one, CORNER_CUTS). Clocks' Small header is short there instead: "SHARED" over the span written as iOS writes a range, whole hours short and one AM or PM when both ends share it on one day, so midnight is "8 AM–12 AM" ("1–4 PM", "7:30–10:30 PM"), or, when that takes more than 13 characters and cannot fit, its start ("From 10:30 AM", the places' bars drawing its end); during a shared span, "SHARED NOW" over "Until 12:00 PM". test_premade_small_rows lays out the widest of each form, and PremadeSnapshotTests reads them whole on the Simulator.
+The refresh button (T-5816): every ready-made widget, and every test widget in a tester build, draws a refresh button, the arrow.clockwise symbol, in the top-right corner of each Home Screen size it offers (top left in a right-to-left language). A tap runs the widget's Python again and redraws it. VoiceOver reads it as a button named "Refresh" (T-7083). The widget's own VoiceOver label, such as "Countdown, no events", is set on the whole view after the button is laid over it (`finish` in _premade.py), and SwiftUI would put it on every element under it, the button too: on the iPhone 17e Simulator (2026-12-03, run J-20261203-1654) the placed Countdown's button read "Countdown, no events". The renderer now applies a label that comes after a refresh button's overlay to what lies under the button (TreeRefreshButton.keepsItsName), so the button keeps its name and the widget keeps its label; the tree itself is unchanged, so a copy made with Get, whose shared parts are frozen, reads the same. Tests: Tests/RefreshButtonNameTests.swift (Countdown's bundled first render drawn as a placed widget: a button named Refresh, none named the widget's label, and an element still carrying it) and UITests/WidgetKitCheckTests.swift testWPremadeRefreshButtonTopRightAndATapRerunsIt, which finds the placed widget's button by that name alone. Both were run again on 2026-12-05 with T-7248's held labels in place (which run after keepsItsName and leave it as it is): the unit tests 5 of 5 (J-20261205-1250) and testW 1 of 1 (J-20261205-1255). A VoiceOver value written after the button (`accessibility_value`, which no ready-made widget sets today) is moved ahead of it the same way (T-7252), so it stays on the widget, not the button: the button is "Refresh" with no value, and the widget's elements carry the value (RefreshButtonNameTests testAValueAfterTheRefreshOverlayStaysOnTheWidget, and testAValueAfterTheRefreshOverlayIsAppliedBeforeIt for the order). It is an ordinary `ui.RefreshButton()` laid over the whole widget, so it moves like any other part: the widget's file names its corner in one line, `REFRESH_CORNER = "topTrailing"`, and "topLeading", "bottomTrailing" or "bottomLeading" snaps it to another corner. In a copy made with Get, change that line; there is no row on the Page for it yet. Nothing is drawn under it (T-5795): the button is a 32-point circle in a 44-point tap area, and each row that reaches under the circle gives up, on that side, as far as the circle reaches across it and 2 points more (40 beside its middle, 36 for a caption line above it), wherever the corner is set; the rest of the tap area may lie over a text, which stays readable. A ready-made widget does it in `clear`, a block of code the same in every ready-made file (not in the shared pywidget.premade_v1, which a copy made with Get keeps frozen), which reads the strings it is about to draw, so a longer name pads the row it now reaches along; a test widget pads the three rows beside the corner in its own `with_refresh`. A table's rows are padded together so their columns stay in line, and a ring or a bar in the corner is left alone. test_premade_refresh draws every one of these in every Home Screen size at each of the four corners and fails on any text or symbol under the circle; the Simulator is where the estimate is checked on a phone. The price is width: a Small row beside the circle's middle has 86 of its 126 points, so at the Page's limits a long name, and in GitHub a figure, is cut with an ellipsis where it was whole (test_premade_text_max lists each one, CORNER_CUTS). Clocks' Small header is short there instead: "SHARED" over the span written as iOS writes a range, whole hours short and one AM or PM when both ends share it on one day, so midnight is "8 AM–12 AM" ("1–4 PM", "7:30–10:30 PM"), or, when that takes more than 13 characters and cannot fit, its start ("From 10:30 AM", the places' bars drawing its end); during a shared span, "SHARED NOW" over "Until 12:00 PM". test_premade_small_rows lays out the widest of each form, and PremadeSnapshotTests reads them whole on the Simulator.
 
 Lock Screen widgets get no refresh button, and nothing was taken from them: Test: Taps's Lock Screen widget keeps its +1, the one tap control a Lock Screen widget can hold and the one that test checks, and it never had a refresh button, on main or here. Lock Screen widgets are left exactly as they were: the Investor has not ruled on a refresh button there, and there is no room beside their text for the button's 44-point tap area (the inline and circular kinds cannot hold a button at all). So "every size" above is every Home Screen size, not the Lock Screen's. Neither does Dice and coin's Small get one: its Roll and Flip already fill the two buttons a Small widget can hold. The preview in this sheet is the same drawing, so the button shows here too.
 
diff --git a/pywidget/ios/Shared/TreeView.swift b/pywidget/ios/Shared/TreeView.swift
index 595d918207..c1186139de 100644
--- a/pywidget/ios/Shared/TreeView.swift
+++ b/pywidget/ios/Shared/TreeView.swift
@@ -925,6 +925,10 @@ struct TreeRefreshButton: View {
     /// read nothing, "combine" one Button "Countdown, no events, ..., Refresh"). The element is the view under the
     /// button, named by the label; the button stays "Refresh". "contain" keeps the children as elements, so it stays
     /// where it is written and the moved label reads on them (J-20261204-0930: moved ahead, the label reached none).
+    /// T-7252 (T-7083 review L2, Pernille): a VoiceOver value (`accessibility_value`, compiled as accessibilityValue)
+    /// written after the overlay moves too, just after the labels, for the same reason: SwiftUI would read it on the
+    /// button as well. The value stays on the view under the button; the button is "Refresh" with no value. An element
+    /// rule moves only along with a label or a value, never alone.
     nonisolated static func keepsItsName(_ mods: [JSONValue]) -> [JSONValue] {
         guard let at = mods.lastIndex(where: { m in
             guard m["m"]?.string == "overlay", let v = m["view"], v["t"]?.string == "Button" else { return false }
@@ -932,12 +936,12 @@ struct TreeRefreshButton: View {
         }) else { return mods }
         let after = mods[(at + 1)...]
         func kind(_ k: String) -> (JSONValue) -> Bool { { $0["m"]?.string == k } }
-        let labels = after.filter(kind("accessibilityLabel"))
-        guard !labels.isEmpty else { return mods }
+        let labels = after.filter(kind("accessibilityLabel")), values = after.filter(kind("accessibilityValue"))
+        guard !labels.isEmpty || !values.isEmpty else { return mods }
         func merges(_ m: JSONValue) -> Bool { kind("accessibilityElement")(m) && m["children"]?.string != "contain" }
         let rules = after.filter(merges)
-        let rest = after.filter { !kind("accessibilityLabel")($0) && !merges($0) }
-        return Array(mods[..<at]) + rules + labels + [mods[at]] + rest
+        let rest = after.filter { !kind("accessibilityLabel")($0) && !kind("accessibilityValue")($0) && !merges($0) }
+        return Array(mods[..<at]) + rules + labels + values + [mods[at]] + rest
     }
 
     /// How it draws in a family: the Home Screen circle, the bare glyph, or nothing.
diff --git a/pywidget/ios/Tests/RefreshButtonNameTests.swift b/pywidget/ios/Tests/RefreshButtonNameTests.swift
index 1bd6bafb78..2318bb7624 100644
--- a/pywidget/ios/Tests/RefreshButtonNameTests.swift
+++ b/pywidget/ios/Tests/RefreshButtonNameTests.swift
@@ -22,8 +22,15 @@ final class RefreshButtonNameTests: XCTestCase {
     private static func label(_ s: String) -> JSONValue { .object(["m": .string("accessibilityLabel"), "text": .string(s)]) }
     private static let frame: JSONValue = .object(["m": .string("frame"), "maxWidth": .string("infinity")])
     private static let card: JSONValue = .object(["m": .string("containerBackground")])
+    private static func value(_ s: String) -> JSONValue { .object(["m": .string("accessibilityValue"), "text": .string(s)]) }
     private static func names(_ mods: [JSONValue]) -> [String] {
-        mods.map { m in m["m"]?.string == "accessibilityLabel" ? "label:" + (m["text"]?.string ?? "") : m["m"]?.string ?? "?" }
+        mods.map { m in
+            switch m["m"]?.string {
+            case "accessibilityLabel": return "label:" + (m["text"]?.string ?? "")
+            case "accessibilityValue": return "value:" + (m["text"]?.string ?? "")
+            default: return m["m"]?.string ?? "?"
+            }
+        }
     }
 
     // MARK: the rule
@@ -49,6 +56,19 @@ final class RefreshButtonNameTests: XCTestCase {
         XCTAssertEqual(Self.names(got), ["frame", "label:x", "overlay", "containerBackground", "accessibilityElement"])
     }
 
+    /// T-7252 (T-7083 review L2, Pernille): a value written after the overlay moves to just before it, after the
+    /// labels and with any merging element rule ahead of them; alone (no label) it moves too, and a value already before
+    /// the overlay stays.
+    func testAValueAfterTheRefreshOverlayIsAppliedBeforeIt() {
+        let ignore: JSONValue = .object(["m": .string("accessibilityElement"), "children": .string("ignore")])
+        var got = TreeRefreshButton.keepsItsName([Self.frame, Self.refresh, Self.value("3 days"), Self.card, Self.label("x"), ignore])
+        XCTAssertEqual(Self.names(got), ["frame", "accessibilityElement", "label:x", "value:3 days", "overlay", "containerBackground"])
+        got = TreeRefreshButton.keepsItsName([Self.frame, Self.refresh, Self.card, Self.value("3 days")])
+        XCTAssertEqual(Self.names(got), ["frame", "value:3 days", "overlay", "containerBackground"])
+        let before = [Self.value("3 days"), Self.refresh, Self.card]
+        XCTAssertEqual(Self.names(TreeRefreshButton.keepsItsName(before)), Self.names(before))
+    }
+
     /// Where there is nothing to fix, the order is the tree's: no refresh overlay, an overlay of another Button or a
     /// plain layer, a label already before the overlay, or no label at all.
     func testEveryOtherOrderIsLeftAsWritten() {
@@ -98,6 +118,22 @@ final class RefreshButtonNameTests: XCTestCase {
         }
     }
 
+    /// T-7252 (T-7083 review L2, Pernille): the same widget with `accessibility_value("3 days left")` written after its
+    /// label, so after the refresh overlay too; no ready-made widget writes one today. Pass: the button named Refresh
+    /// carries no value, and an element under it, not a button, still carries "3 days left".
+    @MainActor func testAValueAfterTheRefreshOverlayStaysOnTheWidget() async throws {
+        let said = "3 days left"
+        _ = try await read(try countdown(adding: Self.value(said)),
+                           until: { $0.contains { $0.button && $0.label == "Refresh" } })
+        let seen = valued()
+        let all = seen.map { "\($0.button ? "button" : "element") \"\($0.label)\" value \"\($0.value)\"" }
+        print("T-7252 AX \(all)")
+        let refresh = seen.filter { $0.button && $0.label == "Refresh" }
+        XCTAssertFalse(refresh.isEmpty, "no button named Refresh: \(all)")
+        XCTAssertTrue(refresh.allSatisfy { $0.value.isEmpty }, "the refresh button carries a value: \(all)")
+        XCTAssertTrue(seen.contains { !$0.button && $0.value == said }, "no element under the button carries the value: \(all)")
+    }
+
     /// Countdown's bundled first render ("No events") for systemSmall, with `adding` appended to its root's modifiers.
     private func countdown(adding: JSONValue? = nil) throws -> JSONValue {
         let id = WidgetID.premadePrefix + "countdown"
@@ -156,14 +192,17 @@ final class RefreshButtonNameTests: XCTestCase {
     }
 
     /// Every accessibility element of the hosting window with a label, as VoiceOver walks them.
-    @MainActor private func elements() -> [(label: String, button: Bool)] {
+    @MainActor private func elements() -> [(label: String, button: Bool)] { valued().map { ($0.label, $0.button) } }
+
+    /// The same elements with each one's VoiceOver value ("" when it has none).
+    @MainActor private func valued() -> [(label: String, button: Bool, value: String)] {
         guard let root = Self.window?.rootViewController?.view else { return [] }
         var seen = Set<ObjectIdentifier>()
-        var out: [(label: String, button: Bool)] = []
+        var out: [(label: String, button: Bool, value: String)] = []
         func walk(_ o: NSObject) {
             guard seen.insert(ObjectIdentifier(o)).inserted, seen.count < 20_000 else { return }
             if o.isAccessibilityElement, let label = o.accessibilityLabel, !label.isEmpty {
-                out.append((label, o.accessibilityTraits.contains(.button)))
+                out.append((label, o.accessibilityTraits.contains(.button), o.accessibilityValue ?? ""))
             }
             if let els = o.accessibilityElements {
                 for e in els { if let e = e as? NSObject { walk(e) } }
diff --git a/pywidget/ios/UITests/WidgetKitCheckTests.swift b/pywidget/ios/UITests/WidgetKitCheckTests.swift
index 71b5540587..9aa5d07bf3 100644
--- a/pywidget/ios/UITests/WidgetKitCheckTests.swift
+++ b/pywidget/ios/UITests/WidgetKitCheckTests.swift
@@ -2939,7 +2939,11 @@ final class WidgetKitCheckTests: XCTestCase {
         // toward the row: a drawn match above the list's top (an own widget's row, listed first, that came late) is
         // scrolled down to, one below it up to; with no match drawn, 2 s after the first cell it pages down the list, and
         // back up from its end (a late own row lists at the top). At most 16 swipes; each gives the row 4 s more.
-        let list = sb.collectionViews.firstMatch, cells = list.cells
+        // T-7252 (T-7083 review L1, Pernille): the Add Widget gallery's own list ("add-sheet-collection-view") can still be
+        // in the tree under the sheet; first match could be it before the choices list appears, so paging would start
+        // early and on the wrong list. Only another collection view is the choices list, and `cells` and `drawn` follow it.
+        let list = sb.collectionViews.matching(NSPredicate(format: "identifier != 'add-sheet-collection-view'")).firstMatch
+        let cells = list.cells
         var row = found(), drawn: Date?, swipes = 0, toward = 0, pagingDown = true, ends = 0
         let opened = Date()
         var listed = opened.addingTimeInterval(18)
```
{% endraw %}

</div>
