---
layout: "default"
title: "T-7874 handoff: ProPremadeCopyUITests &quot;the sheet does not say what is free&quot; (paused 2026-12-13 22:25 ET, lane a3)"
section: "documents"
description: "Daily UI groups failed the same way three days running, always at ProPremadeCopyUITests.swift:51 (gallery.get.free missing on Habit tracker&#x27;s sheet in the without-Pro test): J-20261209-0505-xc-test (eb48c4d2ae)\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7874-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 54 · Mon Dec 14</span><span><code>ops/plans/T-7874-handoff.md</code></span></div><h1>T-7874 handoff: ProPremadeCopyUITests "the sheet does not say what is free" (paused 2026-12-13 10:25 PM ET, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Read this first, then carry on from it. Nothing of T-7874 is committed: the fix below is written but never ran.

## The failure

Daily UI groups failed the same way three days running, always at ProPremadeCopyUITests.swift:51
(`gallery.get.free` missing on Habit tracker's sheet in the without-Pro test):
J-20261209-0505-xc-test (eb48c4d2ae), J-20261210-0411-xc-test-2 (61e3e7ea3c), J-20261211-0427-xc-test (9d25df3dbf).
No run of this class since then is on origin/macbook-results (a pass never names the class, so one was looked for
by failure only). The full logs are gone from origin.

## Two candidate causes (neither seen in a run yet)

The sheet hides the free/Pro lines when the gates say Pro (GalleryView.swift ~885, `GalleryGet.opensWithPro`).
Checked and unchanged: habits is still Pro (pywidget/widgets/premade/tiers/habits.json, T-7986), and the words and
identifiers the test reads are the same as at eb48c4d2a.

A. Leaked Unlock Pro. The gates count Developer mode's Unlock Pro (`TesterPro.key` "tester.pro.unlock", App Group
   defaults; on in a Debug Simulator build). It outlives every launch, and PW_PRO_GRANT_RESET (T-7877) clears only the
   Keychain grant. BuilderButtonFunctionUITests, BuilderSavedStateUITests and EditorThemeMakerUITests turn it on and
   never off, and one of them was in each failing group (12-09, 12-10, 12-11 in that order). But those jobs ran on 2, 4
   and 3 parallel clones, so being listed earlier does not show that class ran earlier on the same Simulator.
B. The class's own order, the one order all three runs share: testWithPro... sorts before testWithoutPro... and buys
   Pro in an SKTestSession; T-7271 shows the app's StoreKit can keep a cleared purchase.

The patch rules out A; a failure still at line 51 with it applied (read the digest) points to B.

Shared with T-5836: any UI test that assumes "without Pro" can fail after one of those three classes. The wider fix
is a launch-time reset of the switch beside PW_PRO_GRANT_RESET (app code, needs the whole unit target); not done.

## The fix (test only)

The patch below, also at `/Volumes/SANDISK SSD/company-scratch/T-7874-idris/t7874-unlock-pro-off.patch`;
applies on b5b9300757 (`git apply --check`). It turns Unlock Pro off after each launch in both tests (as
BuilderAnimationProUITests.unlockProOff), so "with Pro" is the bought Pro only, and line 51's message carries
`app.digest()`.

## Runs tried (none ran)

- 8:58 PM and 9:19 PM `tools/xc_run.sh T-7874 -- test -only-testing:...` (the packet's form): the first was killed by
  the tool's 20-minute background limit while it waited; the second ended exit 64, because xcodebuild needs a scheme.
  Use: `tools/xc_run.sh T-7874 --local -- -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' test -only-testing:PyWidgetUITests/ProPremadeCopyUITests`
- 9:41 PM without --local: refused, uncommitted path.
- 9:42 PM --local: exit 75, no queue place in 1200 s (3 checks of this clone live, 6 ahead).
- 10:02 PM --here: not taken (0% idle, load 62.7), went to the runner: exit 75 again at 10:22 PM, 5 ahead.

## Still owed

1. Apply the patch; run the class (command above). If testWithout... still fails at line 51, read the digest:
   with Unlock Pro off, the class's own order is the cause, so run `testWithoutPro...` alone next.
2. Green: one commit "T-7874 Idris: ..." with Plain:, Evidence: (the job id) and ws: lines; review by someone else.

## Patch

```diff
diff --git a/pywidget/ios/UITests/ProPremadeCopyUITests.swift b/pywidget/ios/UITests/ProPremadeCopyUITests.swift
index 335ca9d8b0..a15548a27c 100644
--- a/pywidget/ios/UITests/ProPremadeCopyUITests.swift
+++ b/pywidget/ios/UITests/ProPremadeCopyUITests.swift
@@ -36,6 +36,23 @@ final class ProPremadeCopyUITests: XCTestCase {
         return app
     }
 
+    /// T-7874: Settings > Developer mode's Unlock Pro, checked off. The switch lives in the App Group's defaults
+    /// (TesterPro.key), which outlive the app and PW_PRO_GRANT_RESET, and BuilderButtonFunctionUITests,
+    /// BuilderSavedStateUITests and EditorThemeMakerUITests turn it on and leave it on, and one of them was in each daily
+    /// group that failed here (12-09, 12-10, 12-11, line 51). With the switch on the sheet, rightly, sells nothing.
+    /// Off here, a failure left at line 51 is this class's own order. As BuilderAnimationProUITests.unlockProOff.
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
     /// Gallery, Habit tracker's sheet, Get, Open: the copy's page in Projects. Returns once its Widgets heading shows.
     private func getHabits(_ app: XCUIApplication, withoutPro: Bool, shot: String?) throws {
         XCTAssertTrue(app.openTab("Gallery", timeout: 30), "no Gallery tab")
@@ -48,7 +65,7 @@ final class ProPremadeCopyUITests: XCTestCase {
         XCTAssertTrue(get.waitForExistence(timeout: 10), "Habit tracker's sheet has no Get: \(app.digest())")
         let free = app.staticTexts["gallery.get.free"], pro = app.staticTexts["gallery.get.pro"]
         if withoutPro {
-            XCTAssertTrue(free.waitForExistence(timeout: 5), "the sheet does not say what is free")
+            XCTAssertTrue(free.waitForExistence(timeout: 5), "the sheet does not say what is free: \(app.digest())")
             XCTAssertEqual(free.label, "Free: the widget and its settings.")
             XCTAssertEqual(pro.label, "Pro adds: its code and the Builder.")
             XCTAssertTrue(app.buttons["gallery.edit.pro"].exists, "no way to the Pro screen from the sheet")
@@ -66,6 +83,7 @@ final class ProPremadeCopyUITests: XCTestCase {
     func testWithoutProAGotProPremadeIsSetOnItsPageWhileItsCodeOpensWithPro() throws {
         for style in ["light", "dark"] {
             let app = launch(style, "free")
+            unlockProOff(app)
             try getHabits(app, withoutPro: true, shot: "pro-premade-sheet-\(style)")
 
             // The widget and its settings are the free person's: the card and the Habits row are there and open.
@@ -118,6 +136,7 @@ final class ProPremadeCopyUITests: XCTestCase {
 
         for style in ["light", "dark"] {
             let app = launch(style, "pro")
+            unlockProOff(app)  // T-7874: the Pro here is the one bought, never the tester's switch
             try getHabits(app, withoutPro: false, shot: nil)
             let row = app.buttons["file.habits.py"]
             var drags = 0
```
{% endraw %}

</div>
