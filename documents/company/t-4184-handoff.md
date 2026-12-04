---
layout: "default"
title: "T-4184 handoff"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. Steps in this session: T-5930, T-0866, T-0510."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 44 · Fri Dec 4</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Feature: A person's own script becomes a Home Screen widget. Steps in this session: T-5930, T-0866, T-0510.

## T-5930 (P0): committed on personal/b2 as 3ad6e81937 (MERGE POINT: yes at minute 100)

testAddWidget failed on the MacBook runner since 11-27 (about half of all runs that included it). The runner's own
logs (tools/xc_route.py logs <job>) show why: on a fresh Simulator clone, SpringBoard asks "Allow widgets from
“PyWidget” to use your location?" (T-5850's location extension, NSWidgetWantsLocation) when the gallery draws the
location kind or a placed widget first asks. The alert is modal: nothing under it is in the tree, so the count after
the add read 0, and the retry could not find Add Widget. The test now answers that prompt (Allow) in every wait
(UITestLaunch.swift: answerWidgetLocationPrompt, waitAnsweringLocationPrompt). In J-20261204-0521 the prompt came at
t=14.7 s inside the test, was answered, and the widget counted 0 -> 1.

The same class's testConsoleStripsANSIRewritesProgressAndShowsTheCapNote had failed since 12-01 with "15 earlier
lines", not 14. Not a product fault: T-6077 added Run's header line ("Run: Untitled"). The kept text began at row 13
(J-20261204-0528, printed once for that check). The test now counts the lines before Run and the header.

WidgetKitCheckTests' token rows (testE/testI/testR, "no token row in the widget's choices", 12-03 daily) may share
the location prompt; not checked here. Its placeTreeWidgets can call the same helper.

## T-0866 (P1): partial slice committed on personal/b2 as 10d7c2f4ef (MERGE POINT: yes at minute 105)

The kept patch applied clean and is deleted. The console says a boundary's failed refresh (status.json `error` or
`timeout` written by this refresh) once per widget file until a refresh works; `st.main` outranks it. New string
`con.refresh.fail` (DRAFT <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>, in project-save.md's table) waits for Maren. Checks: host 6006/0; whole unit target
3615/0 (J-20261204-0629-land-chk-a5ab71-4-448f78); UI ProjectsUITests + AddWidgetTests 11/0, 1 skipped
(J-20261204-0757-land-chk-a5ab71-1-07cded). Pernille's two Lows on 3ad6e81937/8a28df8940 are folded into this commit.
Still open on the line: status.json's refusal for the clock, and the project rows st.fail / st.main.
Runner note: the in-work <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> (T-7194, 2 jobs per clone) kept the UI run waiting about 50 minutes (nine exit-75 asks).

## T-0510 (P2): not started (no commit; the session hit its merge point)

(a) is done on main: one constant, ShortcutRun.userScriptName (RunScriptIntents.swift), used by the save
(WidgetScriptSave.swift) and the intent. OutsideProjectRunPathsTests checks save-then-intent only for an imported
project made mine; no test covers a plain own project's save. A drafted test, testTheEditorsSaveIsTheFileTheRunIntentsRun
(save weather.py declaring "tide" beside a plain main.py, ScriptQuery lists it, ShortcutRun.source runs the saved bytes
from widgets/tide/main.py, an id change makes the old id noSuchScript), is in the T-4184 scratch folder as
t0510-test.swift: append it to WidgetScriptSaveTests, red by pointing source(for:in:) at another file name, then green. (b) ProvidesDialog and a phrase with the script in it need
updateAppShortcutParameters(); the spoken words need Maren. (c) error copy waits on Maren and Wrenna (C51).

## Pernille's review of 3ad6e81937 (12-04, PASS; both Lows folded into 10d7c2f4ef, record ops/reviews/29034c4638101aac311a90c3dbb61b69bdb66201e2de4898ae70b58f0fb7396b.md)

Two Lows, not needed to merge; fold them into the next commit that touches these files:
- pywidget/ios/UITests/UITestLaunch.swift:78: the alert match `label CONTAINS[c] 'use your location'` would also tap another app's location alert on SpringBoard; add `AND label CONTAINS 'PyWidget'`.
- pywidget/ios/UITests/AddWidgetTests.swift:33-34/49: an empty console counts as `before == 1`, so a missing ready line passes; assert the console shows "ready", and drop the comment's "launch notice adds one", which no log shows.

## Still open: Pernille's two Lows on 10d7c2f4ef (12-04 review)

Not needed to merge; fold them into the next commit that touches pywidget/ios/App/PyWidgetApp.swift:
- L1 pywidget/ios/App/PyWidgetApp.swift:940-942: a refresh failure that arrives while st.main stands is recorded as said, so it is never said once st.main clears. Record a failure only when it is said.
- L2 pywidget/ios/App/PyWidgetApp.swift:934: the 1 s slack on the status.json stamp can take another run's status as this refresh's. A few ms is enough.
{% endraw %}

</div>
