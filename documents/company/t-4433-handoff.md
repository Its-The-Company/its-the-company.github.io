---
layout: "default"
title: "T-4433 handoff: the Lock Screen refresh tap"
section: "documents"
description: "Not finished. No test has run, so none of the three checks has an answer on any device, and the tap stays off on main. The code that turns it on is written and builds, but must not land before its runs."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4433-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 66 · Sat Dec 26</span><span><code>ops/plans/T-4433-handoff.md</code></span></div><h1>T-4433 handoff: the Lock Screen refresh tap</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Not finished. No test has run, so none of the three checks has an answer on any device, and the tap stays off on
main.** The code that turns it on is written and builds, but must not land before its runs.

## What is written, and where

- The earlier session's work: commit 3aec405417 (refs/archive/<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a2/20261226-182333-68265). It turns the tap on in
  `TreeRefreshButton.tap`, changes the unit tests to match, and adds `testZRefreshTapOnTheLockScreen`.
- This session's version, on top of it and not in git: `/Volumes/SANDISK SSD/company-scratch/T-4433-idris/work-1226.patch`
  (the three tracked files) and `LockRefreshUITests.swift.keep` beside it (the new test file, to be copied to
  `pywidget/ios/UITests/LockRefreshUITests.swift`). What was added to the test:
  - it reads the Lock Screen before touching it, and on a phone stops there if a widget that isn't PyWidget's is on it;
  - it asks iOS whether a passcode is set (`LAContext.canEvaluatePolicy`, which prompts nobody). On a phone that has one
    the side-button step is left out, because the phone would stay locked until a person came to it. The Investors' last
    word is "passcode set" (T-6663-device-tests.md, 12-19), so expect check 2 to stay unanswered there;
  - at the end it opens the Lock Screen editor to take off what it placed. **This is only a first try:** it prints the
    editor's buttons and hierarchy ("T-4433 EDITOR") but taps no remove button yet, since nobody had seen their names.
    Finish it from the first Simulator run's print before the phone run. That is a code change, so both Simulators run
    again after it.
- `draft-s10.md` in the same folder: s10's text and table and the three document sentences, with blanks for the results.
- `build-for-testing` of exactly this passed for the Simulator at 8:48 PM ET
  (ops/runs/xcodebuild-20261226-202327.log in the a4 copy). That is a build only, not a test.

## What is left

1. iOS 27.0, then iOS 26.0, from the worktree's root, one at a time (`test` in a fresh copy, `test-without-building`
   where the build above still stands):
   `tools/xc_run.sh T-4433 --here --out <log> -- -scheme PyWidget -destination 'platform=iOS Simulator,id=87E108D4-B395-4306-B935-01ED75226628' -only-testing:PyWidgetTests/TreeNodesTests -only-testing:PyWidgetUITests/WidgetKitCheckTests/testZRefreshTapOnTheLockScreen test`
   (iOS 26.0 is id=7240D375-6960-44D1-910C-18E46EED138A). Read the "T-4433 LOCKTAP" lines and look at the pictures
   (`xcrun xcresulttool export attachments`).
2. The phone, `tools/xc_run.sh T-4433 --device --out <log> -- -scheme PyWidget -only-testing:... test`. It was connected
   and unlocked at 8:14 PM ET, its Home Screen a plain one with only PyWidget and the test runners added. Its Lock Screen
   has not been seen. If only the phone stays unanswered, it gets its own board line and does not hold the change.
3. state-spec s10: the status paragraph, the table (iOS 26.0, 27.0, phone; iOS 18, 27.1 and 27.2 are not measured: no
   runtime here), the "Open" line, B2, and "Circular: none" where T-8089 <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> of 0. A Simulator without a
   passcode is not a locked device in Apple's sense; s10 must say so.
4. Three sentences in the app's documents go false when the tap is on: documents/app/builder-blocks.md line 2916 ("a
   refresh takes no tap there yet"), builder-canvas.md line 2375 (already false since T-8089: circular draws the button)
   and widget-interactions.md line 192 ("drawn plain on the Lock Screen").

## Why it stopped

The Mac mini's gate lets a Simulator run start only with the CPU 40% idle, and it never was at its turn. The asks:
8:12 to 8:23 PM (then the build, to 8:48), 8:48 to 9:49 PM behind another session's run (T-12794), 9:49 to 10:49 PM first
in the queue at 0% idle, and 10:50 PM to about 11:05 PM, when the session's time for new runs ended. Twice in the last ask the
gate opened, and the CPU was full again by the time the run held the Xcode lock. Ask at a quiet hour; the two runs need
no other session on the Mac mini.
{% endraw %}

</div>
