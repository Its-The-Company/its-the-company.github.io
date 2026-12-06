---
layout: "default"
title: "T-7545 handoff: the Simulator check of History"
section: "documents"
description: "/// T-7545 (documents/app/project-history.md): a project&#x27;s History on the Simulator, as a person uses it. A fresh /// projects folder with an index (so the new project has its manifest ID); main.py opened and edited\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7545-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-7545-handoff.md</code></span></div><h1>T-7545 handoff: the Simulator check of History</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-06. The board line's seen check (three editor edits and one Builder Save list four versions; an earlier one
opens read-only; Go Back restores it and records a fifth) and its light and dark frames under
pywidget/docs/evidence/T-7545/ have not run: no Simulator was free (the Mac mini at 5% idle, the MacBook runner full,
exit 75 twice). The UI test below drives the editor half (three edits, three versions, the oldest read-only, Go Back,
a fourth, Restored) and writes its frames to /tmp/T-7545-shots/ when that folder exists. It has never run, so it is
kept here, not in UITests/. To use it: save it as pywidget/ios/UITests/ProjectHistoryUITests.swift, run xcodegen, then
one run with `--here` and `-only-testing:PyWidgetUITests/ProjectHistoryUITests`; add the Builder Save step (a
Builder widget, Edit, a change, Save) before History for the line's fourth version; copy the frames to
pywidget/docs/evidence/T-7545/.

```swift
import XCTest

/// T-7545 (documents/app/project-history.md): a project's History on the Simulator, as a person uses it. A fresh
/// projects folder with an index (so the new project has its manifest ID); main.py opened and edited three times, each
/// time from the project's screen, lists three versions newest first; the oldest opens read-only with its changes; Go
/// Back to This Version puts it back and records a fourth, Restored. Light and dark frames are kept as attachments, and
/// written to /tmp/T-7545-shots/ only when that folder exists (a run on this Mac that asks for them).
@MainActor
final class ProjectHistoryUITests: XCTestCase {
    override func setUpWithError() throws { continueAfterFailure = false }

    override func tearDown() { XCUIDevice.shared.appearance = .light }

    func text(_ e: XCUIElement) -> String { (e.value as? String) ?? "" }

    func shot(_ app: XCUIApplication, _ name: String) {
        let s = app.screenshot()
        let a = XCTAttachment(screenshot: s); a.name = name; a.lifetime = .keepAlways; add(a)
        var folder: ObjCBool = false
        let dir = "/tmp/T-7545-shots"
        if FileManager.default.fileExists(atPath: dir, isDirectory: &folder), folder.boolValue {
            try? s.pngRepresentation.write(to: URL(fileURLWithPath: dir).appendingPathComponent(name + ".png"))
        }
    }

    func any(_ app: XCUIApplication, _ id: String) -> XCUIElement { app.descendants(matching: .any)[id] }

    func testThreeEditsAreThreeVersionsAndGoBackRecordsAFourth() throws {
        let app = XCUIApplication.pywidget()
        app.launchEnvironment["PW_PROJECTS_ROOT"] = "uitest-history-\(UUID().uuidString.prefix(8))"
        app.launchEnvironment["PW_PROJECTS_INDEX"] = "1"
        app.launch()
        let console = app.textViews["console"]
        XCTAssertTrue(console.waitForExistence(timeout: 10))
        let ready = Date().addingTimeInterval(20)
        while !text(console).contains("ready"), Date() < ready { usleep(100_000) }

        app.showProjects()
        app.newScratchProject()
        let field = app.alerts.firstMatch.textFields.firstMatch
        XCTAssertTrue(field.waitForExistence(timeout: 5), "no name field")
        field.tap()
        field.typeText("Tides")
        app.alerts.firstMatch.buttons["Create"].firstMatch.tap()
        let project = app.buttons["project.Tides"]
        XCTAssertTrue(project.waitForExistence(timeout: 5), "created")

        // Three edits, each in its own visit to main.py, so each is one version.
        for n in 1...3 {
            app.showProjects()
            project.tap()
            let file = app.buttons["file.main.py"]
            XCTAssertTrue(file.waitForExistence(timeout: 10), "no main.py: \(app.debugDescription.prefix(400))")
            file.tap()
            let editor = app.textViews["editor"]
            XCTAssertTrue(editor.waitForExistence(timeout: 10))
            let shown = Date().addingTimeInterval(5)
            while !text(editor).contains("Hello from main.py"), Date() < shown { usleep(100_000) }
            editor.tap()
            editor.typeText("\n# edit \(n)\n")
            let typed = Date().addingTimeInterval(5)
            while !text(editor).contains("# edit \(n)"), Date() < typed { usleep(100_000) }
            XCTAssertTrue(text(editor).contains("# edit \(n)"), "editor shows: \(text(editor).prefix(300))")
            usleep(1_500_000)  // past the typing pause's save
        }

        app.showProjects()
        project.tap()
        XCTAssertTrue(app.buttons["projectMore"].waitForExistence(timeout: 10))
        app.buttons["projectMore"].tap()
        let open = app.buttons["projectHistory"].firstMatch
        XCTAssertTrue(open.waitForExistence(timeout: 5), "More offers no History")
        open.tap()
        let v3 = any(app, "history.version.3")
        XCTAssertTrue(v3.waitForExistence(timeout: 15), "three edits, no third version: \(app.debugDescription.prefix(1500))")
        XCTAssertTrue(any(app, "history.version.2").exists)
        XCTAssertTrue(any(app, "history.version.1").exists)
        XCTAssertFalse(any(app, "history.version.4").exists, "more versions than edits")
        XCTAssertLessThan(v3.frame.minY, any(app, "history.version.1").frame.minY, "not newest first")
        shot(app, "01-history-light")
        XCUIDevice.shared.appearance = .dark
        usleep(800_000)
        shot(app, "02-history-dark")
        XCUIDevice.shared.appearance = .light

        // The oldest, read-only, with its changes; then Go Back.
        any(app, "history.version.1").tap()
        let change = any(app, "history.change.main.py")
        XCTAssertTrue(change.waitForExistence(timeout: 10), "the version lists no change to main.py")
        shot(app, "03-version-light")
        change.tap()
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "edit 1")).firstMatch
            .waitForExistence(timeout: 10), "the file's text isn't shown")
        XCTAssertFalse(app.keyboards.firstMatch.exists, "a keyboard on a read-only version")
        shot(app, "04-version-file-light")
        app.navigationBars.buttons.element(boundBy: 0).tap()
        let goBack = app.buttons["history.goBack"]
        XCTAssertTrue(goBack.waitForExistence(timeout: 10), "no Go Back on an earlier version")
        goBack.tap()
        let confirm = app.buttons.matching(NSPredicate(format: "label == %@", "Go Back to This Version"))
        let sure = Date().addingTimeInterval(5)
        while confirm.count < 2, Date() < sure { usleep(100_000) }
        confirm.element(boundBy: confirm.count - 1).tap()
        let ok = app.alerts.firstMatch.buttons["OK"]
        XCTAssertTrue(ok.waitForExistence(timeout: 15), "Go Back said nothing")
        ok.tap()
        let v4 = any(app, "history.version.4")
        XCTAssertTrue(v4.waitForExistence(timeout: 15), "Go Back recorded no fourth version")
        XCTAssertTrue(v4.label.contains("Restored"), v4.label)
        shot(app, "05-after-go-back-light")
        XCUIDevice.shared.appearance = .dark
        usleep(800_000)
        shot(app, "06-after-go-back-dark")
    }
}
```
{% endraw %}

</div>
