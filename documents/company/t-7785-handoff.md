---
layout: "default"
title: "T-7785 handoff: the theme maker test puts the theme back, built, not run"
section: "documents"
description: "The change is in scratch T-7785-idris/putback-20261209.patch (from the parked copy refs/archive/parked/b2/20261208-131625-28625, unchanged): EditorThemeMakerUITests reads the row the picker checks before it starts\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7785-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-7785-handoff.md</code></span></div><h1>T-7785 handoff: the theme maker test puts the theme back, built, not run</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-09 (feature session T-4186). No commit: no test ran.

The change is in scratch T-7785-idris/putback-20261209.patch (from the <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> copy
refs/archive/parked/b2/20261208-131625-28625, unchanged): EditorThemeMakerUITests reads the row the picker checks
before it starts (chosenRow) and, in a teardown block, chooses it again (the default when it can't be read) and deletes
the theme the run made (putBack). The identifiers it uses (theme.default, theme.custom.<name>, theme.delete.confirm) are
the picker's on main. It compiled in this session's build-for-testing (ops/runs/xcodebuild-20261209-024342.log).

To finish: apply the patch; run EditorThemeMakerUITests, then the whole PyWidgetTests on the same Simulator (the
done-when), both green; then commit with Plain:, Evidence: and ws: lines.

## 2026-12-09 (Idris, 6:10-7:15 AM ET)

`git apply --check` of putback-20261209.patch still clean at 666a2571ce. Not run: the runner gave no place to two
runs in 50 minutes (exit 75) and the mini was 2-29% idle. Nothing committed.

## 2026-12-10 (Idris, T-4186 session, 6:55-8:25 PM ET): ran, red in the put-back itself

putback-20261209.patch applied to 7d42f7c4f3. Host suites green (2 interpreters, 50 suites, 7358 tests).
build-for-testing green on the MacBook (J-20261210-1942-land-chk-a5ab71-1-0494e9, after one exit 75 at 1200 s).
UI classes red (J-20261210-2003-land-chk-a5ab71-2-29cf10, 21 run, 4 skipped, 1 test failed on both tries): the test
itself got through to its teardown, then putBack's `tapWhenThere(app, confirm, ...)` failed with "Multiple matching
elements found" for `theme.delete.confirm`: the Delete confirmation sheet ("Delete "Ember 51760"?") exposes two
elements with that id. So the run's theme was not deleted, and whether the original row was chosen again was not
reached. ConsoleEditorUITests and EditorGateUITests green.

The fix, untested so not committed: `app.buttons["theme.delete.confirm"].firstMatch` (one line), saved as
scratch T-7785-idris/putback-20261210.patch (the whole change, against HEAD). The tree is back to HEAD.

To finish: apply putback-20261210.patch; build-for-testing, the plan's unit and UI checks; then the done-when (whole
PyWidgetTests on the same runner slot after EditorThemeMakerUITests: the scheme runs PyWidgetTests before
PyWidgetUITests in one invocation, so it takes two runs; check both logs name the same device). The runner slot may
now hold leftover "Ember 5xxxx" themes from these two tries; the test names its own each run, so they don't block it.

## 2026-12-11 evening (Idris, T-4186 session, 6:20-6:59 PM ET)

The put-back is on main (87bf9fbe39). EditorThemeMakerUITests passed alone (J-20261211-1820-land-chk-a5ab71-2-08fe87,
runner slot 2, 1 run, 0 failures); the whole PyWidgetTests after it passed too (J-20261211-1838-land-chk-a5ab71-4-42d5dd,
4788 run, 4 skipped, 0 failures), but on slot 4, so the done-when's "same Simulator" order is still not shown. The
runner cannot be asked for a slot; the next try is both runs `--here` on the Mac mini's iPhone 17e when it is quiet.

## 2026-12-12 (Idris, T-4186 session, 1:45-2:15 PM ET): on the Mac mini's iPhone 17e, red for a new reason, fixed

The same-Simulator pair was tried `--here` on the Mac mini's iPhone 17e by id (FCC3968B-7D31-43EB-9C8B-98696CD4957F).
EditorThemeMakerUITests went red at its start (ops/runs/xcodebuild-20261212-134723.log): "no New Theme row with Pro
on". That Simulator holds four themes earlier runs left ("My ThemeEmber Mine", "Ember Mine" twice, "Ember 15192"),
which push New Theme past the fold, where the List has not made its row, and the test only waited for it. The
put-back passed in both tries' teardowns. Fix (EditorThemeMakerUITests.swift): New Theme is scrolled to with the
test's own `reach`, as the put-back's rows are. With it, EditorThemeMakerUITests passed on FCC3968B
(ops/runs/xcodebuild-20261212-135119.log, 1 test, 0 failures).

Checks: host suites green; unit classes J-20261212-1404-...-37bff3 (56, 0 failures); UI classes with it J-20261212-1404-...-40c9e7 (20, 4 skipped, 0 failures).

Left: the whole PyWidgetTests on FCC3968B right after it. Four times refused by the Simulator gate (exit 75: the mini 0-33%
idle, under 40%); the runner's "whole target" ask is narrowed to the changed classes (26 tests), so it is
not the done-when's run. Next: when the mini is 40%+ idle, `tools/xc_run.sh T-7785 --here -- ... -destination
'platform=iOS Simulator,id=FCC3968B-7D31-43EB-9C8B-98696CD4957F' ENABLE_DEBUG_DYLIB=NO -only-testing:PyWidgetTests
test-without-building`, after EditorThemeMakerUITests on the same id.

## 2026-12-12 (Idris, T-4186 session, 4:52-5:25 PM ET): the first half on FCC3968B; the whole target refused a boot

EditorThemeMakerUITests passed on the Mac mini's iPhone 17e FCC3968B (`--here`, ops/runs/xcodebuild-20261212-165156.log,
with LaneReadoutUITests: 3 executed, 0 failures), but only on its second try: the first missed the colour picker's
Sliders tab in 15 s (EditorThemeMakerUITests.swift:17). The whole PyWidgetTests on the same id was asked right after
(5:04 PM) and refused: xc.sh shuts the Simulator after a run, and the boot gate lets one boot every 45 min while the
mini is busy (T-7600); the quiet way through (load5 under 10, 60% idle) did not come by 5:28 PM. Earlier the same day
the whole target passed on the runner at HEAD (J-20261212-1545-land-chk-a5ab71-3-15ae0d, 4834, 0 failures), not on
the same Simulator. Next: start the pair 75 minutes before a session's last run, or ask Odalys whether xc.sh can keep
the Simulator booted between two runs of one task.

## 2026-12-12 (Idris, T-4186 session, 5:32-6:05 PM ET): the pair could not start

No code change. EditorThemeMakerUITests `--here` on FCC3968B was asked six times and refused each time (exit 75,
nothing ran): 5:34 PM the boot gate (a Simulator booted on the mini 40 min before); 5:41 PM, 5:47 PM, 5:52 PM, 5:57 PM the
mini's CPU 0% idle (load 15-27 1-min, no Simulator daemons; the busiest processes at 6:03 PM were agent sessions and git); 6:02 PM another <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s
xc.sh Simulator run at the Xcode lock (lane b, its destination the iPhone 17e by name; FCC3968B was the one booted).
The boot gap is kept for the whole mini (tools/xc_route.py BOOT_GAP_S: "a Simulator was booted on the Mac mini N min
ago"), so any lane's boot restarts it, and xc.sh shuts what a run booted (T-1014). While the mini stays busy and other
lanes boot, the pair's second run waits 45 minutes after the first, and with lane b's 6:01 PM boot the pair would not end
before this session's 7:30 PM reply. A quiet mini (load5 under 10, 60% idle: T-7600) lets a boot through inside the gap,
so the pair fits in a quiet window. Next: try it then, or ask Odalys whether xc.sh can keep the Simulator booted between
two runs of one task, or whether this check may use a Simulator id of its own.

## 2026-12-12 (Idris, T-4186 session, 9:34-10:50 PM ET): the pair could not start again

No code change. EditorThemeMakerUITests `--here` on FCC3968B was asked thirteen times from 9:46 PM to 10:45 PM and refused
each time (exit 75, nothing ran): 9:46 PM the boot gate (a Simulator booted on the mini 36 min before); every try from
9:57 PM on the mini's CPU at 0-10% idle, under the 40% line (load 13-41 1-min, 0 Simulator daemons, so the load was not
a Simulator's). By 10:45 PM the pair could no longer end before this session's 11:20 PM last-run time: the first half's boot
holds the second half 45 minutes unless the mini is quiet (load5 under 10, 60% idle; T-7600), and it was not.
Next: the same pair in a quiet window (the mornings have been no better: see the 12-12 entries above), or Odalys's
answer to the 5:32 PM question (keep the Simulator booted between two runs of one task, or a Simulator id of the
check's own), which would let the second half follow the first without a second boot.

## 2026-12-14 (Idris, T-4186 session, 8:03-9:45 AM ET): no commit

The put-back is on main (87bf9fbe39) and passed twice; what the done-when still asks is EditorThemeMakerUITests and then
the whole PyWidgetTests on one Simulator. This session's runs all queued on the MacBook runner (20 to 25 min each,
three checks at a time, several exit 75 "no place in the queue"), and the Mac mini was busy, so the pair could not be
placed on one id. No code change.
{% endraw %}

</div>
