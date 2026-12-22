---
layout: "default"
title: "The Builder on a small iPhone (T-12003)"
section: "documents"
description: "Seen on the company iPhone SE on 2026-12-22 (T-10497). Pictures: reports/evidence/2026-12-22-small-iphone/. Also in the file menu&#x27;s picture: the Run button&#x27;s word breaks in two."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/builder-small-iphone.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 62 · Tue Dec 22</span><span><code>ops/plans/builder-small-iphone.md</code></span></div><h1>The Builder on a small iPhone (T-12003)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Seen on the company iPhone SE on 2026-12-22 (T-10497). Pictures: reports/evidence/2026-12-22-small-iphone/. Also in the file menu's picture: the Run button's word breaks in two.

## 1. Code's file menu doesn't open the file

[fix] Open the file chosen in Code's file menu on a small iPhone
Idris, P1, from T-10497 (company iPhone SE, 375 x 667, iOS 27.3, 12-22).

What a person does: in the Builder, on a widget the Builder makes, opens Code, opens widget.py from the list, taps the
file's name in the bar over the code, and picks sources/rain.py in the menu.

What happens: the menu closes and widget.py stays open. No message. Four tries of four, in two runs.

What shows it: PyWidgetUITests/BuilderCodeViewUITests/testLayersAndCodeTheFileMenuAndDiscardPutsACodeEditBack.
- Run at 6d457d9aea, ops/runs/xcodebuild-20261222-110634.log in the T-10497 copy: the tap at lines 6349 and 6780, the
  failure at 6555 and 6986: "rain.py didn't open in Code: rows ["(75.0, 204.0, 250.0, 42.0) hittable true"], the bar says
  widget.py".
- Run at 905f54811a, ops/runs/xcodebuild-20261222-101023.log: taps at 5001 and 5281, failures at 5059 and 5339.
- Picture, the menu and the screen after it: lines/file-menu-se.png beside this file.

On a taller phone: not seen there. The same test passed on the MacBook's Simulator (402 x 874, the iPhone 18 Pro's size),
in J-20261221-2136-land-chk-a5ab71-5-494815, J-20261221-2224-land-chk-a5ab71-5-204a47 and J-20261222-0408-xc-test. The
app files below are the same in the last of these as in the phone's build. So it is this screen or a real phone; the runs
don't tell which. No Simulator of the SE's size and no taller real phone has been tried.

Where in the app (line numbers at main 9bc4a10f42), read, not proved:
- pywidget/ios/App/Builder/BuilderCodeView.swift:602, the file bar's Menu, and :648, a row's tap, openFromList(row.path).
- pywidget/ios/App/Builder/BuilderScreen.swift:525, openInCode. It returns false at :526 and :538 and nobody is told: the
  menu row drops the answer. Whether the row's action runs at all is not known. The cause is not known.

First step: the test now (0603d38098, type checked, not run) picks rain_words.py after the failure, then sources/rain.py
again, and says what the bar holds each time. That tells a lost tap from a file that won't open.

Other ways to the same file: the Files list opens it full screen as a function. That path was not run for this file on the
SE; the list opened a helper there (BuilderCompiledFilesUITests/testT8261..., passed 12-22).

Done when: test: land:xc, and the test above passes on the company iPhone SE.
Targets: pywidget/ios/App/Builder/BuilderCodeView.swift, pywidget/ios/App/Builder/BuilderScreen.swift,
pywidget/ios/UITests/BuilderCodeViewUITests.swift. T-10081 changes BuilderCodeView's bar too.

## 2. A failed test is out of sight, and the Add panel is cut off

For T-12003: a data file's failed test is out of sight on a small iPhone
From T-10497 (company iPhone SE, 375 x 667, iOS 27.3, 12-22). It is the Connect a data file sheet, not the Add panel itself.

What a person does: in the Builder, adds a Value, picks a data file in Connect a data file, and taps Run Test. The file's
read() raises an error.

What happens: at the height the sheet opens at, only the button's words change, from Run Test to Run Test Again. The
error and its Open in Code button are in the list under that button, which is pinned over the foot of the sheet. Nothing
says to scroll. The sheet can be scrolled or pulled taller, so nothing is lost, only not seen.

What shows it: PyWidgetUITests/BuilderConnectStepsUITests/testAProjectsDataFileConnectedFromTheBuilderFeedsAValue, both
tries, run at 6d457d9aea, ops/runs/xcodebuild-20261222-110634.log in the T-10497 copy: Run Test tapped at lines 9613 and
9883, "no Open in Code" at 9770 and 10040. Picture, before the test and four moments after: lines/connect-failed-test-se.png
beside this file.

On a taller phone: the same test passed on the MacBook's iPhone 18 Pro Simulator, in J-20261222-0636-land-chk-a5ab71-4-05dd71
and J-20261222-0748-land-chk-a5ab71-2-3961a2, with the same app file. That says Open in Code was in the list there without
a scroll. It doesn't say it was in plain view: nobody has looked at that picture for this.

Where in the app (line numbers at main 9bc4a10f42), pywidget/ios/App/Builder/BuilderConnectData.swift:
- :589, the sheet opens at the medium height.
- :756, the error's section, last in the list; :766, Open in Code.
- :779, Run Test, pinned under the list.

A way to fix it: when the test fails, scroll the list to the error (builder.data.connect.problem), or put the error above
the function's code. For Maren to choose.

The test: since 0603d38098 it scrolls to the error on a short phone (type checked, not run), so it no longer fails on this.
The fix should check that the error and Open in Code are in view with no scroll, and take that scroll out.
Targets to add: pywidget/ios/App/Builder/BuilderConnectData.swift, pywidget/ios/UITests/BuilderConnectStepsUITests.swift.

Also for T-12003, seen on the same phone: the cut Add panel hides more than the tabs. Its title and "after ..." line are
off the top, and the last entry, Online game, never comes whole into view. Four tests fail on it on the SE:
BuilderAddConnectUITests/testALayerIsAddedFromEachGroupWhereThePopoverSays,
BuilderConnectSheetUITests/testAReadyMadeRowIsConnectedFromTheConnectTab,
BuilderComponentsUITests/testAComponentIsPickedFromTheAddMenuAndOneOfItsLayersIsEdited and
BuilderEditingRoomUITests/testRowsAtTheDefaultTextSize. At the largest text size it opens as a sheet with both tabs in reach.
Likely lines: BuilderAddPopover.swift:227 (room measured to the screen's edge against 320) and the panel's fixed 470 points.
{% endraw %}

</div>
