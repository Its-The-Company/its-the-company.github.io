---
layout: "default"
title: "T-0472 handoff (paused 2026-11-28, lane a2, Idris)"
section: "documents"
description: "The code is on main: 0b716f874e &quot;T-0472 Idris: partial, s5 corner slot per Lock Screen family&quot; (TreeView.swift; three tests in CardMarksTests; PyWidgetTests 2833/0 on 11-28)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-0472-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 38 · Sat Nov 28</span><span><code>ops/plans/T-0472-handoff.md</code></span></div><h1>T-0472 handoff (paused 2026-11-28, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a2, Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The code is on main: 0b716f874e "T-0472 Idris: partial, s5 corner slot per Lock Screen family"
(TreeView.swift; three tests in CardMarksTests; PyWidgetTests 2833/0 on 11-28).

Left to finish the task:
1. Re-shoot with `WK_ONLY=testDLockScreenAccessories pywidget/ios/scripts/widgetkit_check.sh` into a
   scratch folder (`python3 tools/scratch.py new T-0472 --worker Idris`; the script deletes wk-*.png
   where it writes). Twice on 11-28 (7:30-8:10 AM) the Simulator gate refused it with exit 75 (load 70-105
   on the Mac mini; it runs once load is under 40). No shot was taken, so it is no test result.
   A third try at 10:21 AM on 11-28 started at load 15/39 (1/5-min); after the boot the load rose to 69/117 and stayed
   over 40 through the script's 300 s settle wait, so xc.sh's gate refused it again (exit 75, 0 shots). Log:
   scratch T-0472-idris/run.log. Don't retry it in a loop (T-5946); start it once, when 5-min load is well under 40.
   A fourth session at 11:12 AM on 11-28 waited 10 min for 5-min load under 30 and never started the script:
   load went from 30/47 to 424/303 (1/5-min) by 11:23 AM. No Simulator boot, no shot.
   A fifth session at 11:32 AM on 11-28 waited 15 min for load under 25/30: 1/5-min went from 16/126 to 246/182 by 11:42 AM
   and 184/185 at 11:48 AM (fseventsd at 99%, another lane's iOS 27 Simulator busy). Not started; no boot, no shot.
   A sixth session at 12:35 PM on 11-28 waited 15 min for 1/5-min load under 25/30: 5-min fell from 65 to 39 by 12:40 PM,
   then 1/5-min jumped to 380/132 at 12:42 PM and was 208/247 at 12:51 PM (fseventsd at 95%, three Python jobs near 75-85%).
   Not started; no boot, no shot (scratch T-0472-idris/load-wait.log). xcodegen generate ran; nothing else.
2. Look at the circular corner mark in the new shot; Maren confirms the circular placement.
3. Copy the accessory and lock PNGs into ops/site-checks/renderer-v1/widgetkit/ and commit them in the
   commit that finishes the task ("T-0472 Idris:", with Plain/Evidence/ws lines).
   A seventh session at 12:54 PM on 11-28 waited 15 min for 1/5-min load under 30/30: 5-min fell from 159 to 37 by 1:04 PM
   (closest 28.5/36.6), then 1/5-min jumped to 300/148 at 1:07 PM and was 79/121 at 1:10 PM. Not started; no boot, no shot
   (scratch T-0472-idris/load-wait-7.log).
   An eighth session at 1:14 PM on 11-28 waited for 1/5-min load under 30/30: 5-min fell from 93 to 29.7 by 1:25 PM
   (18.9/29.7), and the script started once at 1:25:56 PM (17.3/29.0). During its 300 s settle wait the 1/5-min load rose
   to 37/99, so xc.sh's gate refused the test run at 1:31 PM (exit 75, 35.5/97.5; 0 shots, 0 crash reports). No shot, so
   no test result. Logs: scratch T-0472-idris/load-wait-8.log and run8.log.
   A ninth session at 1:35 PM on 11-28 waited 15 min for 1/5-min load under 30/30: 5-min fell from 56.5 to 42.5 by 1:41 PM
   (closest 28.4/56.5 at 1:35 PM, 30.7/46.9 at 1:38 PM), then 1/5-min rose to 77.9/65.8 at 1:46 PM and was 44.0/60.6 at 1:51 PM
   (fseventsd at 98%, four Python jobs at 20-26%). Not started; no xcodegen, no boot, no shot
   (scratch T-0472-idris/load-wait-9.log). Note: load-wait-8.log and run8.log are not in that scratch folder.
{% endraw %}

</div>
