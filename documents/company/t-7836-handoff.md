---
layout: "default"
title: "T-7836 handoff (lane a3, rewritten 12-09 7:50 AM ET, third session added 9:47 AM; earlier notes folded in)"
section: "documents"
description: "Done and on main (517bced00d/4b8ee0888c): runner._input writes the prompt only while a run is live, pinned by BridgeTests/testALateInputWritesNoPromptToTheConsole; page documents/app/run-prompts.md with\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7836-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-7836-handoff.md</code></span></div><h1>T-7836 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3, rewritten 12-09 7:50 AM ET, third session added 9:47 AM; earlier notes folded in)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Done and on main (517bced00d/4b8ee0888c): runner._input writes the prompt only while a run is live, pinned by
BridgeTests/testALateInputWritesNoPromptToTheConsole; page documents/app/run-prompts.md with run-prompts-late.svg.
Pernille's review: pywidget/docs/reviews/t7836-4b8ee088-pernille.md. L1 and I1 are on the board as T-7859 (added
12-09, part of T-4187). L2 and the seen test are in the patch below, written and not committed.

The patch (`git apply` from the worktree root; it applied clean on 3fd7999e04; a copy is in
/Volumes/SANDISK SSD/company-scratch/T-4187-idris/t7836-l2-seen.patch, not under /Users):
- T4187SeenTests.swift: no "Late input?", "Late question?" or background label after the run's end; Pernille's
  L2-L4 on t4187-bb9d1971: whole "Stopped at main.py, line 9", the ended-run message, "ready" asserted.
- runner.py (L2): run()'s finally sets stdin_mode "none" and preset [], so a preset a Shortcuts run left unread never
  answers a late input().
- tests/bridge/test_runner.py: test_a_preset_left_unread_does_not_answer_a_late_input (red without the fix, 4:05 AM).
- run-prompts.md: the EOFError bullet covers a Shortcuts preset; the test paragraph names what the seen test checks.

Green so far (12-09 5:00-5:20 AM ET, the patch on 3fd7999e04): `host_keep.py run --wt . --task T-7836` exit 0,
50 suites on Python 3.9.6 and 3.13.18, 6840 tests, 0 failed (runner 70 tests on each). Kept per suite, so a re-run on
the same content skips them. Log: company-scratch/T-4187-idris/host-7836.log.

What ran (12-09 6:36-7:49 AM ET, the patch on 544f5f8b8f, `git apply` clean, xcodegen regenerated):
- `host_keep.py run --wt . --task T-7836`: exit 0, 50 suites, 6840 tests, 0 failed (3.9.6 and 3.13.18).
- `xc_run.sh T-7836 --here ... build-for-testing`: exit 0 at 6:39 AM (ops/runs/xcodebuild-20261209-063634.log, this
  Mac only, not committed).
- The unit check (the 5 filters `feature_session.py plan T-4187 T-7836` prints, --here), three tries, each exit 75 with
  nothing run: 6:39 AM "--here not taken: the MacBook's 1112 s is not over 1.25 x the Mac mini's 900 s"; 6:59 and
  7:29 AM "the Mac mini is busy: 1 Simulator(s) in use here (an app running in it)". Each went to the MacBook queue
  (3-5 ahead, 2-3 jobs of this clone already there) and got no place in 1200 s.
Second session (12-09 7:52-9:10 AM ET, patch on 30475f3d60, `git apply` clean, xcodegen regenerated): host_keep.py run
exit 0 (50 suites, 6840 tests, 0 failed); `xc_run.sh T-7836 --local ... build-for-testing` exit 0. The unit check (same 5
filters) ran twice with --local and both times exit 75 with nothing run: the MacBook queue, 4-5 ahead each time, no place
after 1203 s and 1184 s (in the first it reached 0 ahead, 259 s short). The UI check and PyWidgetTests whole target did
not start. The patch was reverted from the tree after (the copy below and in the scratch folder is the whole of it).
Third session (12-09 8:59-9:46 AM ET, patch on 673c254c4d, `git apply` clean, xcodegen regenerated): host_keep.py run
exit 0 (50 suites, all kept on this content). `xc_run.sh T-7836 --local ... build-for-testing` was itself sent to the
MacBook queue as a whole-PyWidgetTests check (T-7531) and exit 75 twice with nothing run: 9:19 AM (6 ahead, reached 0
ahead, no place in 1191 s) and 9:46 AM (6 ahead, 3 ahead at the end, no place in 1202 s). Another session's --here run
(T-7878) held this Mac's Simulator meanwhile. No unit, UI or whole-target run started. Patch reverted from the tree again.
What ran nothing: the UI check (ExamplesUITests/testT4187SeenATipSplitterAsksWithNativePrompts,
testT4187SeenStopEndsALoopForeverAndTheNextRunStarts, testT4187SeenNoPromptAfterItsRunHasEnded, InputHoldUITests) and
the whole -only-testing:PyWidgetTests, not started since the unit check never ran.
Next: apply the patch, rebuild (the build is not kept), then the unit check, the UI check and -only-testing:PyWidgetTests
once, at an hour when the MacBook queue is short or no other session's Simulator is in use here. Three sessions have now
gone without an Xcode test run; the Operator should give this a runner hour before a fourth. Green: commit with
Plain:, Evidence:, ws:, delete this note, and run `feature_session.py check T-4187 --worker Idris`.

```diff
diff --git a/documents/app/run-prompts.md b/documents/app/run-prompts.md
index e6eea95fff..bf8c2a0d6a 100644
--- a/documents/app/run-prompts.md
+++ b/documents/app/run-prompts.md
@@ -39,7 +39,8 @@ there to answer it, so nothing is asked:
 
 - `input()` raises `EOFError` at once. Its prompt text is not written, so nothing of the question reaches the
   console; before T-7836 the text ("Late input?") still appeared there under "From a background thread:", with
-  nothing to answer it.
+  nothing to answer it. This holds whatever input the run had: lines a Shortcuts "Run Script with Input" run left
+  unread end with that run, so they never answer a late `input()`.
 - `prompts.text` (and every other `pywidget.prompts` call) raises `NotAvailableHere`, saying the run that asked has
   ended. Nothing is sent to the app.
 - Nothing shows: no alert, no field, no keyboard. The next run's own questions come as usual.
@@ -51,8 +52,10 @@ print from a thread.
 
 Drawn by the same script. `BridgeTests.testALateInputWritesNoPromptToTheConsole` pins it: a daemon thread asks
 `input("Late input?")` once its run is over, gets `EOFError`, and the only output between the runs is the line it
-prints after. The test that watches this in the app itself (T4187SeenTests) checks the console for the label only so
-far; checking that no question text is there comes once that test is on main.
+prints after. The host runner test `test_a_preset_left_unread_does_not_answer_a_late_input` pins the Shortcuts case.
+The test that watches this in the app itself (T4187SeenTests) checks that after the run's end the console holds no
+"Late input?", no "Late question?" and no "From a background thread:" label, and that the next run reports the late
+`prompts.text` refused because the run that asked has ended.
 
 ## How each prompt looks, on iPhone and on iPad (T-7351)
 
diff --git a/pywidget/ios/App/Runtime/_pywidget_runtime/runner.py b/pywidget/ios/App/Runtime/_pywidget_runtime/runner.py
index c6f002d4ea..ce190496a6 100644
--- a/pywidget/ios/App/Runtime/_pywidget_runtime/runner.py
+++ b/pywidget/ios/App/Runtime/_pywidget_runtime/runner.py
@@ -1668,6 +1668,10 @@ def run(request_json):
         # refused by pywidget.prompts instead of parking on run id 0 with the input lock.
         _S["context"] = None
         _S["parameter"] = None  # T-7543: a run's Parameter is that run's alone
+        # T-7836 (Pernille's L2): nor its stdin. A preset (Shortcuts "Run Script with Input") left unread would
+        # otherwise answer a late thread's input(); with none, every late input() raises EOFError at once.
+        _S["stdin_mode"] = "none"
+        _S["preset"] = []
         if builder is not None or _S.pop("builder_preview", None) is not None or no_net:
             data_test.end_run()  # v5.23: a Builder preview's no-network window ends with its run
         if test is not None:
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
diff --git a/pywidget/tests/bridge/test_runner.py b/pywidget/tests/bridge/test_runner.py
index 7f44db7791..519fc4747a 100644
--- a/pywidget/tests/bridge/test_runner.py
+++ b/pywidget/tests/bridge/test_runner.py
@@ -476,6 +476,25 @@ class InputTests(unittest.TestCase):
         self.assertEqual(r[j].text("stdout"), "'x\\ny\\n'\n")
         self.assertEqual(r[k].error["type"], "EOFError")
 
+    def test_a_preset_left_unread_does_not_answer_a_late_input(self):
+        # T-7836 (Pernille's L2): a run's preset stdin ends with the run. A daemon thread that asks after its run has
+        # ended gets EOFError, not the line its run left unread, and its prompt reaches nobody.
+        sc = Scenario(self)
+        a = sc.run("import threading\nprint(input())\n"
+                   "go, done, got = threading.Event(), threading.Event(), []\n"
+                   "def late():\n    go.wait(10)\n    try:\n        got.append('returned %r' % (input('late? '),))\n"
+                   "    except BaseException as e:\n        got.append(type(e).__name__)\n    done.set()\n"
+                   "threading.Thread(target=late, daemon=True).start()\n"
+                   "threading._pw_t7836 = (go, done, got)\n",
+                   stdin={"mode": "preset", "text": "first\nleft over\n"})
+        e = sc.step("eval", expr="(lambda t: (t[0].set(), t[1].wait(10), list(t[2]))[2])"
+                                 "(sys.modules['threading']._pw_t7836)")
+        r = sc.go()
+        self.assertEqual(r[a].text("stdout"), "first\n")
+        self.assertEqual(r[a].outcome["status"], "ok")
+        self.assertEqual(r[e].result, ["EOFError"], "a late input() read its ended run's preset")
+        self.assertEqual(r[e].records, [], "the late input() wrote its prompt")
+
     def test_stop_during_input_is_interrupted_not_eof(self):
         sc = Scenario(self)
         i = sc.run("input('? ')\n", stop_after=0.3)
```
{% endraw %}

</div>
