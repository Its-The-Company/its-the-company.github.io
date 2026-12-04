---
layout: "default"
title: "T-7149 Live Activities: where slice 1 left off (Idris, Fri 2026-12-04)"
section: "documents"
description: "The plan is ops/plans/pywidget/live-activities.md. Read its s2 (what exists today), s3 (the design and the table of where each call works), s5 (steps L0 to L5) and s6 (weeks, date, what would make it fail). This note\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7149-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 44 · Fri Dec 4</span><span><code>ops/plans/T-7149-handoff.md</code></span></div><h1>T-7149 Live Activities: where slice 1 left off (Idris, Fri 2026-12-04)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The plan is [`ops/plans/pywidget/live-activities.md`](../pywidget/live-activities.html). Read its s2 (what exists today), s3 (the design and the table of
where each call works), s5 (steps L0 to L5) and s6 (weeks, date, what would make it fail). This note covers what slice
1 did and where the next session starts.

## Done in slice 1 (5:37 to about 5:50 PM ET)

- **Sized against the code at HEAD 8ca5d9c6a6:** 12.5 slot days (7.5 to 22), 2.5 weeks (1.5 to 4.4). No ActivityKit
  code exists; the tree schema and `TreeView`, the `DeviceRouter` call route and the run contexts are reused. A Live
  Activity runs in its own sandbox [P3], so the drawing travels inside its 4 KB `ContentState`, not as the App Group
  file the widget reads.
- **Date effect posted on #325** (5:41 PM ET 12-04):
  (private) text in
  [`ops/plans/T-7149-live-activities-comment.md`](t-7149-live-activities-comment.html). Counted in phase C beside Controls, the release moves from Mon
  2027-08-02 to **Thu 2027-08-19** (+17 days), range 2027-04-25 to 2028-02-08. `ops/milestones.json` (phase C, D,
  Pages, app-name, submit, final-report, release), the Target line of `ops/state.md` and
  `ops/plans/T-4266-release-range.py` (new T-7149 line, `LIVE`) moved with it. Plan s11 has the link.
- **Board lines beside the slot** (main board, "part of T-7149"): T-7318 `[build] Live Activities in Python, documented
  and tested` (Pernille, about 2 days, before L2) and T-7319 `[design] Draw the Live Activity defaults and strings`
  (Maren, about 1.5 days, before L1 closes). board_tick flagged both "no feature fits" and filed them under a new
  F-424; a person may want to link them to the Widgets feature instead.
- **No app code** was written or built this slice. The runner state was not checked (`tools/runner_busy.py` hung for
  two minutes and was stopped); earlier today runs ended in exit 75 (Mac mini busy).

## Next: L0, then L1 to L5 in order

1. **L0 Check Live Activities before building them** (1 day, 0.5 to 2), first in slice 2. A throwaway, never
   committed, kept under `spike/` in the folder `python3 tools/scratch.py new T-7149 --worker Idris` prints:
   - `SpikeLiveShared.swift` in `Shared/` (an `ActivityAttributes` whose `ContentState` carries a tree's JSON bytes),
     an `ActivityConfiguration` in `Widget/` added to `PyWidgets` drawing it with `TreeView`, `NSSupportsLiveActivities`
     YES in `App/Info.plist`, a debug button or launch argument that starts and updates one, and a UI test that starts
     one and reads the updated text where iOS shows it (the Lock Screen or the Notification Center pull-down; how a UI
     test reaches the Lock Screen on the Simulator is unchecked, find that out first).
   - Answers to write in plan s10: does `TreeView` draw there (fonts, shapes); can the activity read the App Group;
     encoded size of five premade-sized trees against 4 KB; does an `update` from the extension's process (a widget
     button, iOS 26 and 27 Simulators) change it; does the iPhone 17e Simulator have a Dynamic Island.
   - Build: `xcodegen generate` in `pywidget/ios`, then `tools/xc_run.sh T-7149 -- ...` from the worktree root with
     the Bash tool's `run_in_background` and a long timeout; findings in the failure text (`xcresult-summary.json`),
     since files written on the Mac mini do not come back from the MacBook runner.
2. **L1 The Live Activity in the widget bundle** (3 days, 2 to 5), tests first, `-only-testing:PyWidgetTests` green
   before any commit, Pernille reviewing.
3. **L2 Start, update and end from a script** (3 days): `App/Device/LiveCall.swift` routed as `live.*`; needs T-7318's
   Python half.
4. **L3 Runs while pywidget is not in front** (1.5 days), **L4 the "Start Live Activity" Shortcut action** (1.5 days),
   **L5 docs page `pywidget/docs/how-it-works/live-activities.md` with `draw_live_activities.py`, and the Simulator
   proof** (2.5 days).

Then the board line's Done: on the iPhone 17e Simulator, a script starts a Live Activity on the Lock Screen and an
update from it shows; the docs page with its code-drawn diagram; the #325 post (done).

## Things to know

- Push updates while pywidget is closed are not in this task (gate 3: a server and Apple's push key). Plan s8.
- If L0 shows the tree cannot be drawn in a Live Activity, the fallback is a fixed card (title, value, symbol,
  progress), about 2 days less; say so on #325, as the comment promised.
- T-7148 (Controls) is the same <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> and runs on the same slot; the date above counts both in phase C.
{% endraw %}

</div>
