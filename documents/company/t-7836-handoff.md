---
layout: "default"
title: "T-7836 handoff (lane a3, 12-09 3:20 AM ET)"
section: "documents"
description: "Done and committed (4b8ee0888c, partial): runner._input writes the prompt only while a run is live, so a late input() raises EOFError and nothing reaches the console. BridgeTests/testALateInputWritesNoPromptToTheConsole\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7836-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-7836-handoff.md</code></span></div><h1>T-7836 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3, 12-09 3:20 AM ET)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Done and committed (4b8ee0888c, partial): runner._input writes the prompt only while a run is live, so a late
input() raises EOFError and nothing reaches the console. BridgeTests/testALateInputWritesNoPromptToTheConsole pins it
(whole unit target green on the iPhone 17e Simulator, 4542/0; the test fails without the fix). The page
documents/app/run-prompts.md has the section and its code-drawn diagram, run-prompts-late.svg.

Left: the seen test. T4187SeenTests' late-prompt test should check that the console holds no "Late input?" (and no
"Late question?", and no "From a background thread:" label, since the thread now prints nothing), with Pernille's
Lows from pywidget/docs/reviews/t4187-bb9d1971-pernille.md: L2 (Stop test checks the whole "Stopped at main.py,
line 9"), L3 (late test checks the ended-run message "the run that asked has ended"), L4 (t4187Launch fails at once
when the console never says "ready"). L5 needs no change: t4187Mark's guard returns before its sleep unless recording.

The patch below is written but was never run: from 2:16 to 3:15 AM ET every try of xc_run.sh T-7836 exited 75, "1
Simulator(s) in use here (an app running in it)" (app.pywidget, pid 20193, in the booted iPhone 17e; not this lane's).
Apply it with `git apply`, then run, in the foreground:
`-only-testing:PyWidgetUITests/ExamplesUITests/testT4187Seen...` for each of the three tests (they are methods of
ExamplesUITests; `PyWidgetUITests/T4187SeenTests` matches nothing). Green: commit with Plain:, Evidence:, ws: lines.

```diff
diff --git a/pywidget/ios/UITests/T4187SeenTests.swift b/pywidget/ios/UITests/T4187SeenTests.swift
index 63779a07e7..ee7672250c 100644
--- a/pywidget/ios/UITests/T4187SeenTests.swift
+++ b/pywidget/ios/UITests/T4187SeenTests.swift
@@ -32,6 +32,7 @@ extension ExamplesUITests {
             try? Data(line.utf8).write(to: url)
         }
         // A recorder that starts on this mark (scratch watcher) takes about a second to begin; give it two.
+        // Only when recording: with no T4187_DIR the guard above has returned (T-7836, on Pernille's L5).
         if what.hasSuffix("-start") { sleep(2) }
     }
 
@@ -45,6 +46,8 @@ extension ExamplesUITests {
         XCTAssertTrue(console.waitForExistence(timeout: 10), "no console")
         let ready = Date().addingTimeInterval(20)
         while !text(console).contains("ready"), Date() < ready { usleep(100_000) }
+        // T-7836 (Pernille's L4): say so here, not later as a missing prompt or a run that did not start.
+        XCTAssertTrue(text(console).contains("ready"), "the console never said ready in 20 s:\n\(text(console).suffix(400))")
         return (app, console)
     }
 
@@ -123,6 +126,8 @@ extension ExamplesUITests {
         let (app, console) = t4187Launch(source: source)
         t4187Mark("stop-start")
         let run = app.buttons["run"], stop = app.buttons["stop"]
+        // T-7836 (Pernille's L2): the whole line, so a Stop that lost its frame (a bare "Stopped") does not count.
+        let stopped = "Stopped at main.py, line 9"
         for n in 1...2 {
             XCTAssertTrue(run.waitForExistence(timeout: 10), "no Run button before run \(n)")
             run.tap()
@@ -136,10 +141,10 @@ extension ExamplesUITests {
             t4187Shot(app, "\(n * 2 + 3)-stop-run-\(n)-looping")
             let tapped = Date()
             stop.tap()
-            shown = t4187Wait(console, 10) { $0.components(separatedBy: "Stopped").count - 1 == n }
+            shown = t4187Wait(console, 10) { $0.components(separatedBy: stopped).count - 1 == n }
             let took = Date().timeIntervalSince(tapped)
             print(String(format: "T-4187 SEEN run %d: Stop to \"Stopped\" in %.2f s", n, took))
-            XCTAssertEqual(shown.components(separatedBy: "Stopped").count - 1, n, "Stop did not end run \(n):\n\(shown.suffix(400))")
+            XCTAssertEqual(shown.components(separatedBy: stopped).count - 1, n, "Stop did not end run \(n) at line 9:\n\(shown.suffix(400))")
             XCTAssertTrue(run.waitForExistence(timeout: 5), "no Run button after Stop in run \(n)")
             XCTAssertFalse(shown.contains("Finished in"), "a looping run said it finished:\n\(shown.suffix(400))")
             t4187Shot(app, "\(n * 2 + 4)-stop-run-\(n)-stopped")
@@ -166,7 +171,7 @@ extension ExamplesUITests {
                         from pywidget import prompts
                         got.append("prompts.text returned %r" % (prompts.text("Late question?"),))
                     except Exception as e:
-                        got.append("prompts.text raised " + type(e).__name__)
+                        got.append("prompts.text raised %s: %s" % (type(e).__name__, e))
                     try:
                         got.append("input returned %r" % (input("Late input? "),))
                     except BaseException as e:
@@ -188,19 +193,24 @@ extension ExamplesUITests {
         t4187Shot(app, "10-late-nothing-shown")
         XCTAssertEqual(seen, 0, "a prompt or input field showed after its run had ended (\(seen) samples)")
         XCTAssertFalse(app.keyboards.firstMatch.exists, "a keyboard came up after the run had ended")
-        // input() writes its prompt text before it asks; from a thread after the run's end that text is output like any
-        // print, shown under the console's background-thread label (ConsoleModel.backgroundLabel), with nothing to answer.
+        // T-7836: input() writes its prompt only while a run is live. Before, the late "Late input? " reached the
+        // console under the background-thread label (ConsoleModel.backgroundLabel), with nothing to answer it. The
+        // thread prints nothing itself (it writes its results to a file), so no label shows either.
         let after = text(console).components(separatedBy: "Finished in").dropFirst().joined()
         print("T-4187 SEEN after the run's end the console holds: \(after.debugDescription)")
-        if after.contains("Late input?") {
-            XCTAssertTrue(after.contains("From a background thread:"), "the late text is not marked as a thread's: \(after)")
-        }
+        XCTAssertFalse(after.contains("Late input?"), "the late input()'s prompt reached the console: \(after.debugDescription)")
+        XCTAssertFalse(after.contains("Late question?"), "the late prompts.text's title reached the console: \(after.debugDescription)")
+        XCTAssertFalse(after.contains("From a background thread:"),
+                       "the thread printed nothing, yet the console labels output as a thread's: \(after.debugDescription)")
 
         app.buttons["run"].tap()
         shown = t4187Wait(console, 20) { $0.contains("the last run's late asks:") || $0.contains("Traceback") }
         print("T-4187 SEEN late asks: \(shown.components(separatedBy: "the last run's late asks:").last?.prefix(200) ?? "")")
-        XCTAssertTrue(shown.contains("the last run's late asks: prompts.text raised"),
+        // T-7836 (Pernille's L3): the ended-run refusal (T-0463), not a refused context, which raises the same type.
+        XCTAssertTrue(shown.contains("the last run's late asks: prompts.text raised NotAvailableHere"),
                       "the thread's prompts.text was not refused:\n\(shown.suffix(400))")
+        XCTAssertTrue(shown.contains("the run that asked has ended"),
+                      "prompts.text was refused, but not because its run had ended:\n\(shown.suffix(400))")
         XCTAssertTrue(shown.contains("input raised EOFError"), "the thread's input() did not end at once:\n\(shown.suffix(400))")
         XCTAssertFalse(shown.contains("returned"), "a late ask was answered:\n\(shown.suffix(400))")
         t4187Shot(app, "11-late-next-run-reports")
```
{% endraw %}

</div>
