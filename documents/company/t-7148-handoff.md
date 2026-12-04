---
layout: "default"
title: "T-7148 Controls: where slice 1 left off (Idris, Fri 2026-12-04)"
section: "documents"
description: "The plan is ops/plans/pywidget/controls.md (T-4842). Read its s3 (settings), s4 (where the script runs), s9 (C0 to C5) and s13 (C0&#x27;s answers). This note covers what slice 1 did and what comes next."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7148-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 265 · Tue Jul 13</span><span><code>ops/plans/T-7148-handoff.md</code></span></div><h1>T-7148 Controls: where slice 1 left off (Idris, Fri 2026-12-04)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The plan is [`ops/plans/pywidget/controls.md`](../pywidget/controls.html) (T-4842). Read its s3 (settings), s4 (where the script runs), s9 (C0 to C5) and s13 (C0's answers). This note covers what slice 1 did and what comes next.

## Done in slice 1

- **Size and date effect posted on #325** (1:20 AM ET 12-04): (private) text in [`ops/plans/T-7148-controls-comment.md`](t-7148-controls-comment.html). The size stands at 14 slot days (8 to 24) against the code at HEAD. Counted in phase C, the release moves from Tue 2027-07-13 to **Mon 2027-08-02** (+20 days), range 2027-04-15 to 2028-01-09. `ops/milestones.json` (phase C, D, Pages, app-name, submit, final-report, release), the Target line of `ops/state.md` and `ops/plans/T-4266-release-range.py` (new T-5819, T-6641 and T-7148 lines) moved with it. controls.md s12 has the link.
- **Board lines beside the slot** (on the main board, linked "part of T-7148"): T-7175 `[design] Draw the Controls setting` (Maren, about 3 days, before C4) and T-7176 `[build] Document Controls for scripts and test them` (Pernille, about 1 day, before C3).
- **C0 on the Simulator, iOS 27.2 only:** see controls.md s13. In short: an extension-only intent runs in the extension from a control, and so does one in both targets; the template builder takes no if/else, so one control cannot pick between two intents; an extension intent can hand off to an `OpenIntent` with `.result(opensIntent:)`, but only always, never by branch; `OpenIntent` runs in the app; a switch's intent and value provider run in the extension; `.requiresAuthentication` says nothing on an unlocked Simulator. The spike code is not committed; nothing of it is in the app.

## Open from C0 (do this first)

- **The iOS 26 run.** The question that can make the figure fall (does a control's run stay in the widget on iOS 18 to 26?) is still unanswered: the runner has only iOS 27.2 (it ignored `OS=26.0`), and the Mac mini's iOS 26.0 Simulator was busy (exit 75 at 2:08 AM ET). The spike is kept in the scratch folder `python3 tools/scratch.py new T-7148 --worker Idris` prints, under `spike/`: copy `SpikeControlsShared.swift` to `pywidget/ios/Shared/`, `SpikeControls.swift` to `Widget/`, `ControlsSpikeUITests.swift` to `UITests/`, apply `PyWidget.swift.diff`, `xcodegen generate`, then run with the Bash tool's `run_in_background` and a long timeout: `tools/xc_run.sh T-7148 --here -- -scheme PyWidget -destination 'platform=iOS Simulator,id=A31FF951-94E1-4C1A-9543-A27A9BD2BEC9' test -only-testing:PyWidgetUITests/ControlsSpikeUITests/testC0ControlsSpike`. The findings are in the failure text (`xcresult-summary.json`). Then take the files out again and add the rows to controls.md s13. If the run lands in `PyWidget` on 26, post that on #325 (the comment promised it) and re-size.

## Next: C1, then C2 to C5 in order

Each step is one or more slices on the iOS slot, Pernille reviewing each merge (Commandment 13).

1. **C1 Store controls in the manifest** (2 days, 1 to 3). The `control` output (controls.md s3's table) in `ProjectManifestFormat2` (Core) and its Python mirror, `formats.controls: 1`, the bad-control table refused the same way by both readers, `controls/controls.json` written on save the way `actions.json` is (`Shared/WidgetAction.swift`'s strict reader is the model), `ControlEntity` and its query. Dated lines in ADR-011 (rule 2, a control as a place) and ADR-007 s4.1. Tests first.
2. **C2 Draw Run Python and Python Switch** (3 days, 2 to 5). Two `ControlWidget`s with `AppIntentControlConfiguration` (the `ControlEntity` parameter, `promptsForUserConfiguration`), the value provider reading `controls.json` and `state.json`, symbol, title, value, tint, `privacySensitive`, pending label. Add them to `PyWidgets` in `Widget/PyWidget.swift` and update `Tests/WidgetKindsTests.swift`'s list. C0 showed the template builder takes no if/else: a control's kind (button or switch) and its intent type are fixed per `ControlWidget`, so the run-or-open choice is made in `perform()` or by a second gallery entry (s13).
3. **C3 Run a control's action** (4 days, 2 to 7). The extension-only run intents on `WidgetButtonTap.inWidget`'s path (`Widget/WidgetButtonExtensionIntent.swift` is the pattern, `ExtensionLane.tap` the run), the switch's `SetValueIntent` with `args["on"]`, `ControlOpenIntent` (both targets) for "open pywidget and run", the iOS 27 app types, `.requiresAuthentication`, `control_action` run-log rows and status text, `ControlCenter.shared.reloadControls(ofKind:)` after every state commit. The page, code, link and app open forms wait on T-4552's routing (blocked); add them when it lands. Needs T-7176 first.
4. **C4 Build the Controls setting** (2.5 days, 1.5 to 4). The project page's rows and form after Maren's frames (T-7175); symbol check at save; "Match my widget". It sits in the widget's one Settings section T-6808 builds, so read that line's state first.
5. **C5 Check controls on phones** (1.5 days, 1 to 3). controls.md s8's P1 to P9. P4 and P7's Action button half needs an Investor iPhone 15 Pro or later (asked again on #325); without one it is the Simulator only, and the report says so.

Then the board line's Done: on the iPhone 17e Simulator, a saved script added as a control in Control Center runs when tapped and its result shows, and the docs page `pywidget/docs/how-it-works/controls.md` with its code-drawn diagram (a `draw_controls.py` beside the other `draw_*.py` there).

## Things to know

- Run Simulator UI checks with the Bash tool's `run_in_background` and a long timeout: a foreground call stops at 10 minutes, and a killed client cancels its runner job.
- A UI run with uncommitted files goes to the MacBook runner when the Mac mini is busy (`--here` is not taken then), so files a test writes to a Mac mini path never come back; put what you need in the failure message or an attachment.
- Live Activities (T-7149) come from the same <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> and are sized apart; their date effect is not in this one.
{% endraw %}

</div>
