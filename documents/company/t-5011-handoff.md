---
layout: "default"
title: "T-5011 handoff (Operator for Pernille, lane b2, 2026-12-03 11:4x ET)"
section: "documents"
description: "Done on the branch: ba25fc2ca9 (T-5011 Pernille, with Odalys&#x27;s two review fixes), the Python test through the real _sync, now also asserting F_FULLFSYNC was tried, and premade-inputs.md s2.3.1 saying the Swift half is\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-5011-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 43 · Thu Dec 3</span><span><code>ops/plans/T-5011-handoff.md</code></span></div><h1>T-5011 handoff (Operator for Pernille, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b2, 2026-12-03 11:4x ET)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Done on the branch: ba25fc2ca9 (T-5011 Pernille, with Odalys's two review fixes), the Python test through the real `_sync`, now also asserting F_FULLFSYNC was tried, and premade-inputs.md s2.3.1 saying the Swift half is pending (host_keep: 2944 + 2946 tests on two interpreters, 0 failed suites).

Left: the Swift test below, written by Pernille but never run. Its first `--local` run went to the MacBook runner and ran another tree (job J-20261203-1117-land-chk-a5ab71-5-289129). Its `--here` run exited 75: the Mac mini was 9% idle, under the 40% floor, and all 6 runner slots were waiting. Apply it to pywidget/ios/Tests/Core/PremadeSettingsTests.swift, then run
`tools/xc_run.sh T-5011 --here -- -project PyWidget.xcodeproj -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' ENABLE_DEBUG_DYLIB=NO test -only-testing:PyWidgetTests/PremadeSettingsTests`
and confirm testTheRealSyncFailsOnAClosedDescriptor passes before the commit that finishes the step (Plain:, Evidence:, ws:). That commit removes this note.

```diff
diff --git a/pywidget/ios/Tests/Core/PremadeSettingsTests.swift b/pywidget/ios/Tests/Core/PremadeSettingsTests.swift
index f259c7bc00..6bc5beffa9 100644
--- a/pywidget/ios/Tests/Core/PremadeSettingsTests.swift
+++ b/pywidget/ios/Tests/Core/PremadeSettingsTests.swift
@@ -154,6 +154,17 @@ final class PremadeSettingsTests: XCTestCase {
         XCTAssertTrue(PremadeSettingsFile.sync(fd))
     }
 
+    /// T-5011 L1: on a descriptor that is closed both F_FULLFSYNC and fsync fail (EBADF), so the real sync fails closed.
+    func testTheRealSyncFailsOnAClosedDescriptor() throws {
+        let fd = open(folder.appendingPathComponent("y").path, O_RDWR | O_CREAT, 0o600)
+        XCTAssertGreaterThanOrEqual(fd, 0)
+        XCTAssertEqual(close(fd), 0)
+        let ok = PremadeSettingsFile.sync(fd)
+        let err = errno
+        XCTAssertFalse(ok)
+        XCTAssertEqual(err, EBADF)
+    }
+
     // MARK: the file lock (s2.3.1, T-4532): the Page and a premade's Python run take the same flock
 
     var lockPath: String { folder.appendingPathComponent("premade.json.lock").path }
```
{% endraw %}

</div>
