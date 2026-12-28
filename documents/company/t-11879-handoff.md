---
layout: "default"
title: "T-11879 and T-11880: written, not committed"
section: "documents"
description: "T-11879: a tapped notification opens the script that sent it. T-11880: an example opens as the person&#x27;s own copy. One commit for both."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11879-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 67 · Sun Dec 27</span><span><code>ops/plans/T-11879-handoff.md</code></span></div><h1>T-11879 and T-11880: written, not committed</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-11879: a tapped notification opens the script that sent it. T-11880: an example opens as the person's own copy. One
commit for both.

## Where the work is

- Uncommitted in `[local folder]` (branch `personal/a3`), based on 14045f13c7.
- `/Volumes/SANDISK SSD/company-scratch/T-11879-idris/work.patch` holds all of it, new files too: `git apply` from a
  copy's root on that base. `new-files/` beside it holds the two new test files, `commit.txt` the commit message.

## Done

- The app's code, its texts, unit and screen tests, `documents/app/projects-page.md` with its code-drawn picture, and
  [`pywidget/docs/design/builder-code-paths.md`](../amper/builder-code-paths.html).
- Type check: the app and every file in `Tests/`, no errors but four DEBUG C functions (`pw_debug_*`) the
  check can't see (11:19 PM ET, both mends below in; FirstOpenPassTests left out, it needs StoreKitTest).
- The 10 host tests this change touches pass, both mends in (11:16 PM ET).
- The line's Targets name every changed file; no other claimed line holds one of them.

## Not done

- One iPhone run ended (iPhone 18 Pro, iOS 27.2, MacBook, J-20261227-2245-land-chk-a5ab71-5-234f79, 10:58 PM ET): 157
  tests, 8 red. The notification routing's unit tests passed.
  - 5 in ExamplesBundleTests, a fault of the app: with no project yet there is no Scripts folder, and an example could not
    open. Mended in `App/Examples.swift` (`ExampleCopies.create`).
  - 3 screen tests, a fault of the tests' shared helper: `builderCodeOpen` in `UITests/UITestLaunch.swift` looked for the
    Code view's file bar, which a Script never has. Mended there. On main `newScriptProject` still has this fault.
- The second iPhone run, with both mends, was asked for at 11:01 PM ET and never started: it stood fifth in the MacBook's
  line at 11:19 PM, a minute before the last time a run could start, and was taken out. So neither mend has a green run.
- What comes after that point in the three screen tests has never run: the tap on a real notification with the app open,
  closed and with the script deleted; and the iPhone's second tap on an example.
- The iPad has never been run or seen.
- No reader yet.

Seen in the first run's pictures, and older than this work: the Examples screen's rows are all in the accent red, their
second lines faint, because each row is a Button in a List. Maren's to say.

## The commands

First put `new-files/NotificationScriptTests.swift` in `pywidget/ios/Tests/` and `new-files/NotificationTapUITests.swift` in
`pywidget/ios/UITests/` (moved out so no untracked file stays under `pywidget/`), unless you applied `work.patch`.

The iPhone run, from the copy's root after `(cd pywidget/ios && xcodegen generate)`. Exit 75 means no place yet: the same
command again within an hour keeps the place in line.

    tools/xc_run.sh T-11879 --local -- -project PyWidget.xcodeproj -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 18 Pro' -resultBundlePath "/Volumes/SANDISK SSD/company-scratch/T-11879-idris/run4.xcresult" -only-testing:PyWidgetTests/NotificationScriptTests -only-testing:PyWidgetTests/ExamplesBundleTests -only-testing:PyWidgetTests/DeviceModulesSlice2Tests -only-testing:PyWidgetTests/WidgetTapRoutingTests -only-testing:PyWidgetTests/BuilderOpeningTests -only-testing:PyWidgetTests/ConsoleModelsTests -only-testing:PyWidgetUITests/NotificationTapUITests -only-testing:PyWidgetUITests/ExamplesUITests/testIPhoneOpensAnExampleFromProjects -only-testing:PyWidgetUITests/ExamplesUITests/testTipSplitter -only-testing:PyWidgetUITests/PackagesFilesUITests/testPythonRunsAPackageFromFilesInstallsAndARefusalSaysWhy test

The iPad run, on the Mac mini only, since the MacBook runner has iPhones alone. The Simulator is made already.

    tools/xc_run.sh T-11879 --here -- -project PyWidget.xcodeproj -scheme PyWidget -destination 'platform=iOS Simulator,name=T11879 iPad' -resultBundlePath "/Volumes/SANDISK SSD/company-scratch/T-11879-idris/ipad.xcresult" -only-testing:PyWidgetUITests/ExamplesUITests/testIPadOpensAnExamplesCopyInItsOwnWindow test

Then the pictures (`tools/xcresult_shots.py`), one commit by path with `commit.txt`, a reader, the merge, and
`python3 tools/xc_sim.py remove --task T-11879`.

## Known limit

A script renamed inside its project after its notification was sent counts as gone, and Projects opens with the notice. A
file has no ID of its own; only the project and its widgets do. The docs page says so.
{% endraw %}

</div>
