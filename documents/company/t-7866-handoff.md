---
layout: "default"
title: "T-7866 handoff"
section: "documents"
description: "Paused: the fix below is written but never run. Nothing for T-7866 is committed yet."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7866-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-7866-handoff.md</code></span></div><h1>T-7866 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Paused: the fix below is written but never run. Nothing for T-7866 is committed yet.

## 1. Four of the five tests are already fixed on main

- GalleryUITests/testADotTurnsThePage and testFamilyPagerSwipesAndRemembers: fixed by T-7754 f91e52649a. That fix passed 2 of 2 in J-20261213-1302-land-chk-a5ab71-1-5910ea. No daily full-suite run of GalleryUITests has happened since that commit.
- ScrollSmoothnessUITests/testScrollingProjectsPreviewsAndTheGalleryStaysWithinTheHitchBudget: the missing second copy was fixed by T-7462 412c9a56b8, which seeds 23 Gets. The over-budget failure was fixed by T-7465 984374b413. Passed in J-20261212-0208-xc-test-2.
- TestAnimationRateUITests/testTheRateRowReads30AndChoosing60SavesItForTheWidget: fixed by T-8196 3840441f90. Passed in J-20261213-0311-xc-test and in J-20261213-1156-land-chk-a5ab71-2-38ccb6 (e7e7f069e7).

## 2. GalleryUITests/testAProTaggedPremadeSaysEditThisWithProAndOpensThePro: cause

This test fails on some runs and passes on others; the cause is not a stale test. It failed in 12-09 0405-2, 12-10 0411 and 12-12 0253. It passed in 12-11 0357 and 12-13 0412. Nothing in Gallery or Store changed between those runs.

The cause is Developer mode's Unlock Pro switch (`settings.tester.pro`, key `tester.pro.unlock`), which is stored in the App Group's defaults. The runner's Simulator keeps those defaults from one job to the next. Three suites turn the switch on and never turn it off: BuilderButtonFunctionUITests, BuilderSavedStateUITests and EditorThemeMakerUITests. While the switch is on, the gates count the app as Pro, so the sheet rightly has no "Edit this with Pro".

Evidence: J-20261212-0208-xc-test ran BuilderButtonFunctionUITests on slot 0 (D81E5D23). J-20261212-0253-xc-test then failed on that same slot. J-20261210-0411-xc-test had BuilderButtonFunctionUITests in the same job. The 12-09 failure came before PW_PRO_GRANT_RESET (6181e0c284), so a kept Keychain grant may also explain that one.

## 3. The fix (test-only, against main 655b3963e4)

```diff
diff --git a/pywidget/ios/UITests/GalleryUITests.swift b/pywidget/ios/UITests/GalleryUITests.swift
index ae040d6edd..77c8589a7a 100644
--- a/pywidget/ios/UITests/GalleryUITests.swift
+++ b/pywidget/ios/UITests/GalleryUITests.swift
@@ -566,10 +566,17 @@ final class GalleryUITests: XCTestCase {
     /// with "Edit this with Pro", opening the Pro screen with the premade marked. T-6108 (an Investor #325 c7250707528):
     /// Get is there too, anyone's, and the button sits under it with what is free and what Pro adds
     /// (ProPremadeCopyUITests follows the copy into Projects).
+    ///
+    /// T-7866: Developer mode's Unlock Pro is checked off first. The switch lives in the App Group's defaults, which the
+    /// runner's Simulator keeps from job to job, and BuilderButtonFunctionUITests, BuilderSavedStateUITests and
+    /// EditorThemeMakerUITests turn it on and leave it on; with it on the gates count as Pro and the sheet rightly has no
+    /// "Edit this with Pro". J-20261212-0253-xc-test failed so on slot 0 straight after J-20261212-0208-xc-test ran
+    /// BuilderButtonFunctionUITests there.
     func testAProTaggedPremadeSaysEditThisWithProAndOpensThePro() {
         let app = XCUIApplication.pywidget(start: .home)
         app.launchEnvironment["PW_PROJECTS_ROOT"] = "uitest-editlock-\(UUID().uuidString.prefix(8))"
         app.launch()
+        unlockProOff(app)
         XCTAssertTrue(app.openTab("Gallery", timeout: 20), "no Gallery tab")
         let tile = self.tile(app, "habits")
         var swipes = 0
@@ -578,7 +585,7 @@ final class GalleryUITests: XCTestCase {
         tile.tap()
 
         let edit = app.buttons["gallery.edit.pro"]
-        XCTAssertTrue(edit.waitForExistence(timeout: 5), "the sheet has no \"Edit this with Pro\"")
+        XCTAssertTrue(edit.waitForExistence(timeout: 5), "the sheet has no \"Edit this with Pro\": \(app.digest())")
         XCTAssertEqual(edit.label, "Edit this with Pro")
         XCTAssertTrue(app.buttons["gallery.get"].exists, "T-6108: Get is offered without Pro")
         keep(app, "gallery-edit-with-pro")
@@ -588,6 +595,20 @@ final class GalleryUITests: XCTestCase {
         XCTAssertTrue(app.descendants(matching: .any)["pro.chip.habits"].exists, "Habit tracker is not marked on the Pro screen")
     }
 
+    /// T-7866: Settings > Developer mode's Unlock Pro, checked off and read back as off (BuilderAnimationProUITests'
+    /// unlockProOff). A Debug build always draws the switch, so a missing one fails rather than being passed over.
+    private func unlockProOff(_ app: XCUIApplication) {
+        XCTAssertTrue(app.openTab("Settings", timeout: 20), "no Settings tab")
+        let toggle = app.switches["settings.tester.pro"]
+        for _ in 0..<8 where !toggle.exists { app.swipeUp(velocity: .slow) }
+        XCTAssertTrue(toggle.waitForExistence(timeout: 15), "no Unlock Pro switch in a Debug build: \(app.digest())")
+        func isOn() -> Bool { (toggle.value as? String) == "1" }
+        if isOn() { (toggle.switches.firstMatch.exists ? toggle.switches.firstMatch : toggle).tap() }
+        let deadline = Date().addingTimeInterval(5)
+        while isOn(), Date() < deadline { usleep(200_000) }
+        XCTAssertEqual(toggle.value as? String, "0", "Unlock Pro is still on")
+    }
+
     /// T-5842: Get on a Gallery item puts the person's own copy in Projects, and the named button makes a second copy with
     /// the next name (T-6652: Get itself reads Added once a copy is there). Both are in the Projects list; the first holds
     /// one file, countdown.py (T-6247); the tile then opens the copy's screen (T-6652), and its file row the editor. A fresh projects folder per run (PW_PROJECTS_ROOT, Debug only).
```

Apply it with `git apply` after saving the block above to a file. Then run `xcodegen generate` in pywidget/ios.

## 4. Still owed

1. One run on the MacBook runner: `tools/xc_run.sh T-7866 --local -- -project PyWidget.xcodeproj -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' test -only-testing:PyWidgetUITests/EditorThemeMakerUITests -only-testing:PyWidgetUITests/GalleryUITests`. EditorThemeMakerUITests leaves the switch on, so including it puts the fix under the condition that used to fail.
   - A local `--here` run with `-parallel-testing-enabled NO` was refused at 21:2x because the load was 145.
   - Two runner asks ended in exit 75 while waiting in the queue (9:45-10:05 PM, then 10:05-10:15 PM, stopped). No job id was ever given.
2. When it is green, commit GalleryUITests.swift with a subject that starts with T-7866. The body should name the four fixes above, with their jobs, and close the line.
{% endraw %}

</div>
