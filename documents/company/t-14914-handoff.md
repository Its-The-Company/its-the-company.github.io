---
layout: "default"
title: "T-14914: what lane a3 still owes (Idris, 12-31 3 PM ET)"
section: "documents"
description: "Main&#x27;s decision of 2:33 PM ET (board_notes/T-14914.md): the signed version on T-14892-on-main-2 (0816357de29) does the failed run on the folded preview and the console going to your own run&#x27;s end. Lane a3 keeps two\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-14914-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span><span><code>ops/plans/T-14914-handoff.md</code></span></div><h1>T-14914: what <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3 still owes (Idris, 12-31 3 PM ET)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Main's decision of 2:33 PM ET (board_notes/T-14914.md): the signed version on T-14892-on-main-2 (0816357de29) does the
failed run on the folded preview and the console going to your own run's end. Lane a3 keeps two extras, to be put on top
once that is on main. NOTHING here ran in Xcode: job J-20261231-1403-land-chk-a5ab71-1-026104 had no result by 3:00 PM
(that tree held all of a3's work, dropped parts too). So none of it is committed as code.

The board line now says "needs T-14892" and its Targets are the two extras' files only (Operator, 3:05 PM). When this is
picked up, read T-14914's original three parts against main once: the merge ticks the whole line.

1. No indent after a one-line def: the runestone patch 0006 and `testAOneLineDefOpensNoBlock`. Then
   `bash pywidget/ios/scripts/fetch_editor.sh --offline`.
2. The false "Not run yet in the Builder" line gone, with its string and one UI assertion.

Owed: apply the diff below (`git apply`), add the two sentences to documents/app/editor.md (A new line in the code;
the line beside Run is empty before the first run), run EditorSettingsTests and
BuilderPartsUITests/testAScriptRunsFromThePickerAndTheWidgetKeepsItsLayers on land:xc, have it read, land it.
The unit tests and the app files I changed compiled with swiftc; the Runestone patch has not been compiled.

Also worth a look in the other version: a3 changed `openRunWith` (BuilderCodeFunction.swift) to use
`console?.putConsoleAway()`, so opening "Run with" doesn't count as the person closing the console. Untested.
Copies of everything: /Volumes/SANDISK SSD/company-scratch/T-14914-idris (all-of-mine.diff, extras.diff, editor-md.diff).

```diff
diff --git a/pywidget/ios/App/Builder/BuilderScriptPart.swift b/pywidget/ios/App/Builder/BuilderScriptPart.swift
index 783706aed51..478468919db 100644
--- a/pywidget/ios/App/Builder/BuilderScriptPart.swift
+++ b/pywidget/ios/App/Builder/BuilderScriptPart.swift
@@ -20,7 +20,7 @@ import SwiftUI
 //      Save. One run at a time, as everywhere (T-0568): Run waits while any run is out, and its button is Stop while
 //      this file's run is.
 //   3. The last run is this Builder's: the time it ended and how ("Finished", "Failed: line 3", "Stopped"), from the
-//      run's own outcome (ConsoleModel.lastOutcome); a part not run yet says so.
+//      run's own outcome (ConsoleModel.lastOutcome); before its first run the line is empty (T-14914).
 //   4. A Page (BuilderParts decision 8) is the same part with its Page drawn where the run would be: the Page's own run
 //      (ProjectPageModel), cut off at the foot to say it scrolls, with "Scrolls if it's long" where the size dots
 //      were, and a light/dark button as a widget's stage has (the Page here only, never the full-screen Page or the
@@ -36,7 +36,6 @@ import SwiftUI
 enum BuilderScriptWords {
     static let run = String(localized: "Run", comment: "Builder: runs the script (s26.6)")
     static let stop = String(localized: "Stop", comment: "Builder: stops the script's run")
-    static let notRun = String(localized: "Not run yet in the Builder", comment: "Builder: a script with no run yet")
     static let running = String(localized: "Running…", comment: "Builder: the script's run is going")
     static let finished = String(localized: "Finished", comment: "Builder: the script's last run ended well")
     static let stopped = String(localized: "Stopped", comment: "Builder: the script's last run was stopped")
@@ -544,7 +543,8 @@ struct BuilderCodePartScreen: View {
                 .buttonStyle(.borderedProminent)
                 .disabled(waits)
                 .accessibilityIdentifier("builder.script.run")
-                Text(verbatim: model.lastRun ?? BuilderScriptWords.notRun)
+                // T-14914: nothing before this part's first run; the console under it may hold an earlier run's lines.
+                Text(verbatim: model.lastRun ?? "")
                     .themeText(.footnote).foregroundStyle(theme.color(.textSecondary))
                     .frame(maxWidth: .infinity, alignment: .leading)
                     .accessibilityIdentifier("builder.script.last")
diff --git a/pywidget/ios/Localization/Localizable.xcstrings b/pywidget/ios/Localization/Localizable.xcstrings
index 9f8a589dc50..7ad3f8613e4 100644
--- a/pywidget/ios/Localization/Localizable.xcstrings
+++ b/pywidget/ios/Localization/Localizable.xcstrings
@@ -17746,17 +17746,6 @@
         }
       }
     },
-    "Not run yet in the Builder": {
-      "comment": "Builder: a script with no run yet",
-      "localizations": {
-        "en": {
-          "stringUnit": {
-            "state": "translated",
-            "value": "Not run yet in the Builder"
-          }
-        }
-      }
-    },
     "Not searched, as they can't be read: %@.": {
       "comment": "Builder: files the rename couldn't read (DRAFT for Maren)",
       "localizations": {
diff --git a/pywidget/ios/Tests/EditorSettingsTests.swift b/pywidget/ios/Tests/EditorSettingsTests.swift
index 92996c953b7..3da0b98c0ac 100644
--- a/pywidget/ios/Tests/EditorSettingsTests.swift
+++ b/pywidget/ios/Tests/EditorSettingsTests.swift
@@ -107,6 +107,30 @@ final class EditorSettingsTests: XCTestCase {
         XCTAssertEqual(e.text, "    x = 1\n", "the Tab key at the default width")
     }
 
+    /// T-14914: Return after a line that carries its own body (`def f(): return 1`) opens no block; after one that
+    /// ends at its colon it still does.
+    func testAOneLineDefOpensNoBlock() async throws {
+        let cases: [(String, String)] = [
+            ("def f(): return 1", ""), ("if x: pass", ""), ("class A: pass", ""), ("for i in a: f(i)", ""),
+            ("def f():\n    if x: return", "    "), ("def f():", "    "), ("def f():  # note", "    "),
+            ("if x:", "    "),
+        ]
+        for (code, indent) in cases {
+            let (e, _) = try await onScreen(code)
+            e.selectedRange = NSRange(location: (code as NSString).length, length: 0)
+            e.insertTyped("\n")
+            XCTAssertEqual(e.text, code + "\n" + indent, "after \(code.debugDescription)")
+        }
+        let (e, _) = try await onScreen("def f(): return 1")
+        e.selectedRange = NSRange(location: 8, length: 0)
+        e.insertTyped("\n")
+        XCTAssertTrue(e.text.hasPrefix("def f():\n    "), "the body taken to its own line: \(e.text.debugDescription)")
+        let (between, _) = try await onScreen("def f(): return 1\nx = 2")
+        between.selectedRange = NSRange(location: 17, length: 0)
+        between.insertTyped("\n")
+        XCTAssertEqual(between.text, "def f(): return 1\n\nx = 2")
+    }
+
     func testTwoSpacesSetTabIndentOutdentAndANewLineAfterAColon() async throws {
         EditorSettings.setIndentWidth(2)
         let (e, _) = try await onScreen("")
diff --git a/pywidget/ios/UITests/BuilderPartsUITests.swift b/pywidget/ios/UITests/BuilderPartsUITests.swift
index 9579fe67851..a9e934e7a0e 100644
--- a/pywidget/ios/UITests/BuilderPartsUITests.swift
+++ b/pywidget/ios/UITests/BuilderPartsUITests.swift
@@ -147,6 +147,8 @@ final class BuilderPartsUITests: XCTestCase {
         XCTAssertFalse(layer(app, "text").exists, "a script shows Layers")
         let end = Date().addingTimeInterval(60)
         while !run.isEnabled, Date() < end { usleep(200_000) }
+        // T-14914: the line beside Run is empty before the first run; the console may still hold an earlier run's lines.
+        XCTAssertFalse(app.staticTexts["Not run yet in the Builder"].exists, "a sentence that can be false")
         run.tap()
         let console = app.textViews["console"]
         XCTAssertTrue(console.waitForExistence(timeout: 10), "no console: \(app.digest())")
diff --git a/pywidget/ios/scripts/editor/patches/runestone-0006-one-line-body.patch b/pywidget/ios/scripts/editor/patches/runestone-0006-one-line-body.patch
new file mode 100644
index 00000000000..0e1e2a8046a
--- /dev/null
+++ b/pywidget/ios/scripts/editor/patches/runestone-0006-one-line-body.patch
@@ -0,0 +1,33 @@
+--- a/Sources/Runestone/TextView/SyntaxHighlighting/Internal/TreeSitter/TreeSitterIndentController.swift
++++ b/Sources/Runestone/TextView/SyntaxHighlighting/Internal/TreeSitter/TreeSitterIndentController.swift
+@@ -106,7 +106,7 @@
+                 //    are children of the "if" node.
+                 let shouldNodeIndent = indentationScopes.indent.contains(type) || indentationScopes.inheritIndent.contains(type)
+                 let isNodeBeforeTargetPosition = LinePosition(node.startPoint).column < caretPosition.column
+-                if shouldNodeIndent && isNodeBeforeTargetPosition {
++                if shouldNodeIndent && isNodeBeforeTargetPosition && !hasBodyOnItsLine(node, before: caretPosition) {
+                     return node
+                 }
+             }
+@@ -115,6 +115,21 @@
+         return nil
+     }
+ 
++    /// pywidget patch 0006: `def f(): return 1` has its body on the header's own line, so no block opens under it. Where
++    /// whitespace denotes blocks: a `block` child that starts on the node's row, before the caret, and holds a statement
++    /// (the Python grammar's block after a bare `def f():` holds none).
++    private func hasBodyOnItsLine(_ node: TreeSitterNode, before caretPosition: LinePosition) -> Bool {
++        guard indentationScopes.whitespaceDenotesBlocks else {
++            return false
++        }
++        return (0 ..< node.childCount).contains { index in
++            guard let child = node.child(at: index), child.type == "block", child.childCount > 0 else {
++                return false
++            }
++            return child.startPoint.row == node.startPoint.row && LinePosition(child.startPoint).column < caretPosition.column
++        }
++    }
++
+     /// Looks for a node that decreases the indentation level and is on the line of the `targetLinePosition` but after its column.
+     /// The node can be used to determine the indentation level of a new line and if we should insert an additional line break.
+     private func nodeDecreasingIndentLevel(from node: TreeSitterNode, caretPosition: LinePosition) -> TreeSitterNode? {
```
{% endraw %}

</div>
