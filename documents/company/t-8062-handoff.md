---
layout: "default"
title: "T-8062 handoff: AppPicturesMoreUITests on the Gallery detail route (paused, partial)"
section: "documents"
description: "Nothing. One local run (testLocationPrompt, iPhone 17e FCC3968B-...) waited in the Mac mini&#x27;s Simulator queue from 10:17 to 10:33 (load 25-31, another session&#x27;s test run, then an app merge&#x27;s host tests) and was\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8062-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/T-8062-handoff.md</code></span></div><h1>T-8062 handoff: AppPicturesMoreUITests on the Gallery detail route (paused, partial)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-20 10:34 AM ET. Paused by the coordinator for Jeremy's pause of app work (#503 c7889287914, 10:23 AM
ET). No code committed, no run made, no MacBook job queued.

## What I found (read from the app code at a56eb21fc9's tree)

- The failures (J-20261210-0411-xc-test line 226; J-20261220-0738-xc-test line 204 and the motion skip) are the test
  still using the pre-T-8776-slice-(b) route. In `GalleryView.swift` the tile (`gallery.tile.<id>`) is one button with a
  stored picture; its label (`GalleryVoice.tile`) carries **no run state**, so the old wait "tile label NOT CONTAINS
  'Running preview.'" passes at once and means nothing.
- The detail sheet runs the item as it opens (`.task(id:) { await model.open(...) }`). While it runs it shows
  `gallery.detail.running` (spinner + "Running preview…") and **no well**: wells (`gallery.well.<family>`) are drawn only
  when there is a tree, i.e. face `.run` ("Live preview.") or `.sample` ("Sample data."). So the real settle signal is
  well exists + `gallery.detail.running` gone.
- The state's button `gallery.action.<id>` is a `.bordered` button in the detail body, under the wells. Its title is
  "Allow Location" / "Allow Motion & Fitness" when not asked, "Open Settings" when denied (no prompt), "Try again"
  after a failed run. So the motion guard must check the label starts with "Allow", not only that the button exists.
- A tile whose premade already has a Get copy in Projects opens that project, not the sheet (`GalleryTile.openSheet`,
  T-6652, `GalleryGet.copies(store: .app)`). The three tests launched with the default projects root, so a leftover copy
  would stop the sheet. Planned: a fresh `PW_PROJECTS_ROOT` per launch (as testBuilderScreens does).
- `GalleryPager.placeable` drops only the extra-large families, so the "first family" choice (checkers, chess: Large)
  still draws its well.
- The route into the Gallery (`app.openTab("Gallery")`) is untouched by my T-10071 commit f5fdb0797b; that commit only
  changed testProjectsScreens' `newScratchProject` call to `newScriptProject("trips")`. Not yet proven by a run.
- Opt-in flags: none gates these tests. SHOT_DIR only redirects the pictures (default `pywidget/app-guide-shots/`, kept
  out of commits); PROMPT_LOOK defaults to light. The one real precondition is the motion reset:
  `xcrun simctl privacy <udid> reset motion app.pywidget` as its own call right before testMotionPrompt. A run must name
  the Simulator by id (`-destination 'platform=iOS Simulator,id=<udid>'`), which keeps it on the Mac mini and gets
  xc.sh's location grant. On the MacBook runner testMotionPrompt will skip (nothing resets Motion there): a true reason.
- `tools/feature_session.py check` does not know T-8062 (not a feature in the plan), so it gives no merge point.

## What ran

Nothing. One local run (testLocationPrompt, iPhone 17e FCC3968B-...) waited in the Mac mini's Simulator queue from
10:17 AM to 10:33 AM (load 25-31, another session's test run, then an app merge's host tests) and was cancelled before
xcodebuild started. `xcodegen generate` ran (project file is not tracked).

## What's left

1. Apply the patch below (also at `/Volumes/SANDISK SSD/company-scratch/T-8062-idris/AppPicturesMore-detail-route.patch`;
   the working file was put back to HEAD so the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> stays clean). It has never compiled.
2. Runs, one per call, via `tools/xc_run.sh T-8062 --out /tmp/T8062-<name>.log -- -project PyWidget.xcodeproj -scheme
   PyWidget -destination 'platform=iOS Simulator,id=<udid>' -only-testing:PyWidgetUITests/AppPicturesMoreUITests/<test>
   test`, in this order: testLocationPrompt; (motion reset) testMotionPrompt; testEveryPremadePage (long: 2 looks x every
   premade but Countdown, each running its preview; allowance raised to 1800 s, watch it); then `-only-testing:PyWidgetTests` once.
3. Review by someone else, commit by path ("T-8062 Idris: ..." with Plain/Evidence/ws), then
   `python3 tools/jobs.py create --task T-8062 --command xc-test --by Idris --only-testing
   PyWidgetUITests/AppPicturesMoreUITests --purpose "..."` (in a lane it goes to the lane outbox; commit that file).

## The planned edit (pywidget/ios/UITests/AppPicturesMoreUITests.swift)

- New helpers: `galleryEnv(_:)` (fresh PW_PROJECTS_ROOT), `waitForSettledDetail(app, well, what)` (well exists in 60 s,
  `gallery.detail.running` gone in 30 s, label not "Running preview."), `openDetail(app, id)` (wait tile, scroll, tap,
  wait `gallery.done`).
- testEveryPremadePage: openDetail, then waitForSettledDetail on `gallery.well.<family>`; tile-label wait removed.
- shootPrompt: opens the detail if no sheet is up, waits 60 s for `gallery.action.<id>`, asserts its label starts
  "Allow", scrolls to it in the sheet, taps.
- testMotionPrompt: opens steps' detail, settles on `gallery.well.systemSmall`, skips (with well label and action label
  in the message) unless the action exists and starts "Allow", asserts the well says "Sample data.", then shootPrompt.

```diff
diff --git a/pywidget/ios/UITests/AppPicturesMoreUITests.swift b/pywidget/ios/UITests/AppPicturesMoreUITests.swift
index 9459212bbb..21d4c9f462 100644
--- a/pywidget/ios/UITests/AppPicturesMoreUITests.swift
+++ b/pywidget/ios/UITests/AppPicturesMoreUITests.swift
@@ -204,33 +204,50 @@ final class AppPicturesMoreUITests: XCTestCase {
         XCTFail("\(what) is not on screen after 14 drags")
     }
 
+    /// A fresh projects folder for the Gallery tests: a tile whose premade already has a Get copy in Projects opens that
+    /// project, not the sheet (T-6652, GalleryTile.openSheet), so a copy an earlier run left would stop the sheet.
+    private func galleryEnv(_ test: String) -> [String: String] {
+        ["PW_PROJECTS_ROOT": "uitest-\(test)-\(UUID().uuidString.prefix(8))"]
+    }
+
+    /// T-8062 (T-8776 slice b): the detail runs its item as it opens; a tile is a stored picture with no run, so its
+    /// label never says the run's state. The run is settled once `well` (drawn only with a tree: the live run's or the
+    /// sample) exists and the detail's spinner (`gallery.detail.running`) has gone.
+    private func waitForSettledDetail(_ app: XCUIApplication, _ well: XCUIElement, _ what: String) {
+        XCTAssertTrue(well.waitForExistence(timeout: 60), "\(what) is not drawn after 60 s: \(app.digest())")
+        XCTAssertTrue(app.descendants(matching: .any)["gallery.detail.running"].waitForNonExistence(timeout: 30),
+                      "\(what): the detail still shows its run's spinner")
+        XCTAssertFalse(well.label.contains("Running preview."), "\(what) still says its preview is running: \(well.label)")
+    }
+
+    /// Opens `id`'s detail from its tile and waits for the sheet's Done.
+    private func openDetail(_ app: XCUIApplication, _ id: String) {
+        let tile = self.tile(app, id)
+        XCTAssertTrue(tile.waitForExistence(timeout: 15), "no \(id) tile")
+        scrollTo(app, tile, "the \(id) tile")
+        tile.tap()
+        XCTAssertTrue(app.buttons["gallery.done"].waitForExistence(timeout: 10), "the \(id) sheet did not open")
+    }
+
     /// Every premade's page but Countdown's (GalleryUITests/testGalleryPicturesLightAndDark shoots that one), as the
-    /// sheet opens from its tile once the tile's preview run has settled: gallery-premade-<id>-<look>.png. The
+    /// sheet opens from its tile, once the detail's own preview run has settled: gallery-premade-<id>-<look>.png. The
     /// appearance is read from the navigation bar, as GalleryUITests does: the widget wells keep their own ground.
     func testEveryPremadePage() throws {
-        executionTimeAllowance = 1200
+        executionTimeAllowance = 1800
         let data = try RepoPremadeCatalog.data(pywidget: Self.ios.deletingLastPathComponent())
         let premades = try JSONDecoder().decode(Catalog.self, from: data).premades.filter { $0.id != "countdown" }
-        let settled = NSPredicate(format: "NOT (label CONTAINS 'Running preview.')")
         for look in Self.appearances {
-            let app = launch(look)
+            let app = launch(look, env: galleryEnv("pages"))
             XCTAssertTrue(app.openTab("Gallery", timeout: 30), "no Gallery tab")
             for premade in premades {
                 let id = premade.id
                 // The sheet's first well: Small where the premade has it; checkers and chess are Large only (catalog).
                 let family = premade.families.contains("systemSmall") ? "systemSmall" : premade.families.first ?? "systemSmall"
-                let tile = self.tile(app, id)
-                XCTAssertTrue(tile.waitForExistence(timeout: 15), "no \(id) tile")
-                scrollTo(app, tile, "the \(id) tile")
-                wait(for: [expectation(for: settled, evaluatedWith: tile)], timeout: 60)
-                tile.tap()
-                let done = app.buttons["gallery.done"]
-                XCTAssertTrue(done.waitForExistence(timeout: 10), "the \(id) sheet did not open")
-                XCTAssertTrue(app.descendants(matching: .any)["gallery.well.\(family)"].waitForExistence(timeout: 10),
-                              "the \(id) sheet draws no \(family) well")
+                openDetail(app, id)
+                waitForSettledDetail(app, app.descendants(matching: .any)["gallery.well.\(family)"], "the \(id) sheet's \(family) well")
                 try save(app, "gallery-premade-\(id)", look, ground: app.navigationBars.firstMatch)
-                done.tap()
-                XCTAssertTrue(tile.waitForExistence(timeout: 5))
+                app.buttons["gallery.done"].tap()
+                XCTAssertTrue(tile(app, id).waitForExistence(timeout: 5))
             }
             app.terminate()
         }
@@ -247,12 +264,15 @@ final class AppPicturesMoreUITests: XCTestCase {
     /// the look, so a run whose device was not set fails rather than keeping a wrong picture.
     private var promptLook: String { ProcessInfo.processInfo.environment["PROMPT_LOOK"] ?? "light" }
 
-    /// Taps `id`'s Allow button, shoots the system prompt it raises (the whole screen, the app behind it in `look`
-    /// too), then answers `answer` so the Simulator is left granted, as tools/xc.sh leaves location.
+    /// Opens `id`'s detail from its tile, taps the Allow button in its body (T-8776 slice b moved it there from the
+    /// tile), shoots the system prompt it raises (the whole screen, the app behind it in `look` too), then answers
+    /// `answer` so the Simulator is left granted, as tools/xc.sh leaves location.
     private func shootPrompt(_ app: XCUIApplication, tile id: String, _ name: String, _ look: String,
                              answer: String) throws {
+        if !app.buttons["gallery.done"].exists { openDetail(app, id) }
         let allow = app.buttons["gallery.action.\(id)"]
-        XCTAssertTrue(tile(app, id).waitForExistence(timeout: 15), "no \(id) tile")
+        XCTAssertTrue(allow.waitForExistence(timeout: 60), "\(id)'s detail shows no Allow button: \(app.digest())")
+        XCTAssertTrue(allow.label.hasPrefix("Allow"), "\(id)'s action is \"\(allow.label)\", not Allow")
         scrollTo(app, allow, "\(id)'s Allow button")
         allow.tap()
         let alert = Self.springboard.alerts.firstMatch
@@ -265,10 +285,11 @@ final class AppPicturesMoreUITests: XCTestCase {
         XCTAssertTrue(alert.waitForNonExistence(timeout: 10), "the prompt stayed up after \(answer)")
     }
 
-    /// The location prompt from Distance's Allow Location (location is reset first, which also stops the app).
+    /// The location prompt from Distance's Allow Location, in its detail (location is reset first, which also stops
+    /// the app).
     func testLocationPrompt() throws {
         let look = promptLook
-        let app = launch(look)
+        let app = launch(look, env: galleryEnv("location"))
         app.resetAuthorizationStatus(for: .location)  // stops the app
         app.launch()
         XCTAssertTrue(app.openTab("Gallery", timeout: 30), "no Gallery tab")
@@ -276,26 +297,29 @@ final class AppPicturesMoreUITests: XCTestCase {
         app.terminate()
     }
 
-    /// The Motion & Fitness prompt from Steps' Allow Motion & Fitness. XCTest cannot reset that permission: reset it
-    /// beforehand with `xcrun simctl privacy <udid> reset motion app.pywidget`; the test skips when the Simulator has
-    /// already answered. Answering crashed the app until GalleryAsk's handler was made nonisolated (T-0556); a crash
-    /// fails this test.
+    /// The Motion & Fitness prompt from Steps' Allow Motion & Fitness, in its detail. XCTest cannot reset that
+    /// permission: reset it beforehand with `xcrun simctl privacy <udid> reset motion app.pywidget`; the test skips when
+    /// the Simulator has already answered. Answering crashed the app until GalleryAsk's handler was made nonisolated
+    /// (T-0556); a crash fails this test.
     func testMotionPrompt() throws {
         let look = promptLook
-        let app = launch(look)
+        let app = launch(look, env: galleryEnv("motion"))
         XCTAssertTrue(app.openTab("Gallery", timeout: 30), "no Gallery tab")
-        let steps = tile(app, "steps")
-        XCTAssertTrue(steps.waitForExistence(timeout: 15), "no steps tile")
-        scrollTo(app, steps, "the steps tile")
-        let settled = NSPredicate(format: "NOT (label CONTAINS 'Running preview.')")
-        wait(for: [expectation(for: settled, evaluatedWith: steps)], timeout: 60)
-        guard app.buttons["gallery.action.steps"].exists else {
+        openDetail(app, "steps")
+        // T-8062: the detail decides once its run has settled: the Small well says "Sample data." and Allow is in the
+        // body while Motion is not asked; granted, the well is live and there is no action; denied, it is Open Settings.
+        let well = app.descendants(matching: .any)["gallery.well.systemSmall"]
+        waitForSettledDetail(app, well, "steps' Small well")
+        let allow = app.buttons["gallery.action.steps"]
+        guard allow.exists, allow.label.hasPrefix("Allow") else {
             // T-0556 (Pernille's review, L2): a skip here is not a pass. The crash this test guards is reached only when
             // the prompt is answered, and XCTest cannot reset Motion & Fitness, so the message says what to run.
-            throw XCTSkip("SKIPPED, NOT PASSED: Motion & Fitness is already answered on this Simulator (\(steps.label)), "
-                          + "so the prompt and the T-0556 crash path were not exercised. Run "
-                          + "`xcrun simctl privacy <udid> reset motion app.pywidget` first, then this test again.")
+            throw XCTSkip("SKIPPED, NOT PASSED: Motion & Fitness is already answered on this Simulator (well: \(well.label); "
+                          + "action: \(allow.exists ? allow.label : "none")), so the prompt and the T-0556 crash path were "
+                          + "not exercised. Run `xcrun simctl privacy <udid> reset motion app.pywidget` first, then this "
+                          + "test again.")
         }
+        XCTAssertTrue(well.label.contains("Sample data."), "steps asks Motion but its well is not the sample: \(well.label)")
         try shootPrompt(app, tile: "steps", "prompt-motion", look, answer: "Allow")
         // The answer reaches GalleryAsk's handler on CoreMotion's queue; the app must still be up after it.
         sleep(2)
```
{% endraw %}

</div>
