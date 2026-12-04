---
layout: "default"
title: "Live Activities started and updated by a person&#x27;s script: design and size (T-7149)"
section: "documents"
description: "A Live Activity is the live card iOS shows on the Lock Screen (and in the Dynamic Island on iPhones that have one, in StandBy, and on a paired Apple Watch or Mac) for something happening now: a delivery, a game score, a\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/build-plan/' | relative_url }}">← Build Plan</a><a href="{{ '/documents/pywidget/live-activities.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 44 · Fri Dec 4</span><span><code>ops/plans/pywidget/live-activities.md</code></span></div><h1>Live Activities started and updated by a person's script: design and size (T-7149)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
- Plan, Idris, Fri 2026-12-04 (slice 1, from 5:37 PM ET). Nothing here is built yet. Sized against the code at HEAD
  (8ca5d9c6a6, branch personal/a2; the board line's base is 690a54a224).
- Asked by: an Investor on #325 at 11:02 PM ET 12-03 (c7400762855; `log/rulings.md` 2026-12-03 11:02 PM): "what are Live
  Activities? ... integrate these immediately". The same <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> as Controls (T-7148, [`ops/plans/pywidget/controls.md`](controls.html));
  the two are sized apart.
- From: [`pywidget/docs/research/L2b-refresh-triggers.md`](l2b-refresh-triggers.html) row 6 and s4 item 6 (line ~171); L20 s2 rows 2 and 3; L5 s0
  item 4 and its 2.5.4 note; L4 s6 ("Live Activities ... would get their own small schemas later").
- Not in this task: updates by push while pywidget is closed. They need a push server holding Apple's push key, which is
  a paid service and a sign-up (gate 3, the Investors' approve). Section 8 says what that would add.
- Apple's behaviour is cited from pages saved signed out under the #64 ruling (section 9) and the iPhoneOS 27.1 SDK on
  this Mac. Where neither says something, this plan says "unchecked" and step L0 settles it.

## Plain summary

A **Live Activity** is the live card iOS shows on the Lock Screen (and in the Dynamic Island on iPhones that have one,
in StandBy, and on a paired Apple Watch or Mac) for something happening now: a delivery, a game score, a timer. Unlike a
widget it is not on the daily refresh budget: while the app runs, the app can change it and iOS shows the change
straight away (P3 names no budget for the app's own updates; P4 budgets only pushes).

With this work a person's script can do three things: **start** a Live Activity (what it shows is drawn with the same
building blocks as their widget), **update** it, and **end** it. It lasts up to 8 hours, then stays on the Lock Screen
for up to 4 more; all its data together must fit in 4 KB, so it shows a few lines, numbers and symbols, not pictures.

The limits a person will meet:
- **It changes only while pywidget is running** (in front, or for a short time in the background: a Shortcut
  automation, a background refresh, on iOS 27 a widget button). When pywidget is closed it stays as it was until the
  next run. Changing it while pywidget is closed needs a push server, which is the Investors' decision and not here.
- **Starting one normally needs pywidget in front.** A script run in the background can update or end one, but starting
  one from the background needs a special Shortcut action that iOS allows for this one purpose; it is in step L4.
- **The person can turn Live Activities off** for pywidget in Settings; the script then gets a clear error.

Size: **12.5 days of iOS build time, 2.5 weeks (range 7.5 to 22 days, 1.5 to 4.4 weeks)**, plus about 2 days of
Pernille's Python and docs and about 1.5 of Maren's design beside it. Counted now, beside Controls, it moves the
likely release from Mon 2027-08-02 to **Thu 2027-08-19 (+17 days)** (section 6).

## 1. What Apple gives

From the saved page "Displaying live data with Live Activities" [P3] unless marked:
- The Live Activity's interface "is part of your app's widget extension"; the app's Info.plist needs "the Supports
  Live Activities entry", `NSSupportsLiveActivities`, set to YES. An `ActivityAttributes` type holds the static data and
  its `ContentState` the dynamic data; an `ActivityConfiguration` in the widget bundle draws the Lock Screen
  presentation and the Dynamic Island's compact (leading and trailing), minimal and expanded presentations.
- "Static and dynamic data for a Live Activity, including data for ActivityKit updates and ActivityKit push
  notifications, can't exceed a combined size of 4 KB."
- "A Live Activity can be active for up to eight hours"; then the system ends it, removes it from the Dynamic Island,
  and it "remains on the Lock Screen ... for a maximum of 12 hours".
- "In general, your app needs to be in the foreground to start a Live Activity. You can update or end a Live Activity
  from your app while it runs in the background"; it can be started in the background "by using an app intent that
  conforms to" `LiveActivityIntent` (for example from a control). iOS 26 adds a scheduled start date [SDK A:68-75].
- "Each Live Activity runs in its own sandbox, and, unlike a widget, a Live Activity can't access the network or
  receive location updates."
- Image assets must not be larger than the presentation, or "the system might fail to start the Live Activity".
- `areActivitiesEnabled` says whether a person allows them; `activityEnablementUpdates` streams changes; people "can
  choose to deactivate Live Activities for an app in the Settings app".
- `staleDate` marks content out of date; `relevanceScore` orders several; `end(_:dismissalPolicy:)` with a final
  content; an update with an `AlertConfiguration` lights the screen or shows the banner.
- Buttons and toggles in a Live Activity run App Intents [A3]; a `LiveActivityIntent` "launches your app process
  without opening the app" [SDK AppIntents, L5 s0 item 4].
- Push: "a certain budget of ActivityKit push notifications per hour"; priority 5 "doesn't count toward the budget";
  push-to-start from iOS 17.2 [P4]. Not in this task.
- SDK check today: `Activity.request`, `update` and `end` carry no `iOSApplicationExtension, unavailable` mark
  [SDK ActivityKit swiftinterface, lines 48-191], so the widget extension compiles them; whether iOS honours an update
  from the extension's process is unchecked (L0).

## 2. What exists today (HEAD 8ca5d9c6a6)

- **No ActivityKit code anywhere**: no `ActivityAttributes`, no `ActivityConfiguration`, no `NSSupportsLiveActivities`
  in `pywidget/ios/App/Info.plist` (its keys today: background modes `fetch`, location and motion texts, fonts,
  scenes). `pywidget/ios/project.yml` sets iOS 18.0 as the floor, above ActivityKit's 16.2.
- **How a script's drawing reaches the widget today**: a run (in the app, or in the extension's <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> on iOS 18 to 26)
  emits a `widget_tree` record; it is checked (`Shared/ViewTreeSchema.swift`, `TreeRules.swift`) and saved in the App
  Group as the widget's tree, and the extension draws it with `Shared/TreeView.swift` (+ `TreePaint`, `TreeNodes`,
  `TreeTimeline`). State is committed across the two processes by `Shared/WidgetStateCommit.swift`. A Live Activity can
  reuse the schema and the renderer, but **not the App Group file**: it runs in its own sandbox [P3], so whatever it
  draws travels inside its 4 KB `ContentState`.
- **How a script calls iOS**: a Python module calls `_wire.call(module, method, args)`; the app answers through
  `App/Device/DeviceRouter.swift`, one handler per `module.method`. `App/Runtime/pywidget/notifications.py` (163 lines)
  with `App/Device/NotificationsCall.swift` (407 lines) is the closest model: a system feature with a permission, a
  count limit, and refusals that differ by where the script runs (`DeviceContext.Mode`: app, widget, shortcut).
- **Where scripts run in the app while it is not in front**: Shortcut runs (`App/Intents/RunScriptIntents.swift`),
  background refresh (`App/Bridge/BackgroundRefresh*.swift`), and on iOS 27 widget buttons in the app process
  (`Shared/RefreshWidgetIntent.swift`'s split). On iOS 18 to 26 a widget button runs in the extension's lane
  (`Shared/ExtensionLane.swift`), where `DeviceRouter`'s app handlers are not present (`Shared/Bridge/LaneDevice.swift`).
- **The widget bundle**: `Widget/PyWidget.swift` (257 lines) lists the widget kinds; `Tests/WidgetKindsTests.swift`
  holds the list. The Live Activity's `ActivityConfiguration` joins this bundle.

## 3. The design

**Python API** (`pywidget.live`, names DRAFT; Pernille owns the Python half and `API.md`):

```python
from pywidget import live, ui
a = live.start(ui.vstack(ui.text("Pizza"), ui.text("10 min")),      # the Lock Screen view, a small tree
               island=live.island(leading=ui.symbol("bag"), trailing=ui.text("10m"), minimal=ui.symbol("bag")),
               stale_after=15 * 60)
live.update(a, ui.vstack(ui.text("Pizza"), ui.text("On its way")), alert=True)
live.end(a, ui.text("Delivered"), dismiss="after", at=...)            # "now", "default", or a time up to 4 h on
for x in live.active(): print(x.id, x.started, x.script_id)
```

- The view is the widget's own tree schema, cut to what a Live Activity can draw: text, symbols, stacks, spacers,
  shapes, timer and date text, progress; no pictures (size rule) and no fonts loaded from the App Group (unchecked,
  L0). `island` is optional: without it the Dynamic Island shows the script's symbol and the tree's first text.
- **4 KB**: the encoded `ContentState` (the tree, island parts, the script id and a version) is measured in Swift before
  `request` or `update`; over 4096 bytes raises `live.TooLarge` naming the size, before iOS sees it. Python checks the
  same limit first so the message comes from one place (shared fixture, both readers).
- **One script, at most 2 live at once** (DRAFT; iOS's own count "may depend on a variety of factors" [P3]); a third
  `start` raises `TooManyLive`. `update` and `end` take only an activity the same script started.
- **Where each call works:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 3. The design, scrolls sideways" style="--tw:960px" markdown="1">

| Run | start | update / end |
|---|---|---|
| pywidget in front (editor, Page, project page) | yes | yes |
| Shortcut run, background refresh, iOS 27 widget button (app process) | only through the "Start Live Activity" Shortcut action (`LiveActivityIntent`, L4); otherwise `NotAvailableHere` with the reason | yes |
| iOS 18-26 widget button or timeline run (extension lane) | no: `NotAvailableHere` | L0 decides: yes if iOS honours an extension's `update`, else `NotAvailableHere` |
| Live Activities turned off for pywidget | `PermissionDenied` with where to turn them on | `PermissionDenied` |

</div>


- **What happens on its own:** after 8 hours iOS ends it; pywidget records the end in the run log the next time it
  runs. Deleting a script or project ends its Live Activities. A tap on the Live Activity opens pywidget at the script
  (the existing route, `Shared/WidgetTapLink.swift`).
- **Run log**: `live_start`, `live_update`, `live_end` and each refusal written as rows, so Activity shows what happened.
- **App Review**: a `LiveActivityIntent` that starts a real Live Activity is the purpose Apple names; L5's 2.5.4 note
  and ADR-011's rejection stand for any use that starts none. The Shortcut action always starts one or fails.

## 4. The diagram (text; the docs page gets the code-drawn one)

```text
  person's script (in pywidget)        pywidget app (Swift)                   iOS + widget extension
  -----------------------------        --------------------                   ----------------------
  live.start(view, island=...) ---->   LiveCall: checks where it runs,        ActivityKit starts it;
                                       encodes ContentState (<= 4 KB),  --->  ActivityConfiguration draws
                                       Activity.request(...)                  view with TreeView:
                                                                              Lock Screen, Dynamic Island,
  live.update(a, view) ------------>   Activity.update(...)            --->   StandBy, Watch
  live.end(a, view) --------------->   Activity.end(..., dismissal)    --->   stays on Lock Screen <= 4 h
                                       run log rows                           ends itself after 8 h
  (pywidget closed: nothing changes; a push server would be needed, gate 3)
```

## 5. Steps (iOS slot, slot days of five to the week)

Each step is one or more slices on the iOS slot, Pernille reviewing each merge.

- **L0. Check Live Activities before building them** (1 day, 0.5 to 2). A throwaway `ActivityConfiguration` in the
  extension bundle on the iPhone 17e Simulator: start from the app in front; update from the app in the background (a
  Shortcut run); update from the extension's process (a widget button on an iOS 26 and an iOS 27 Simulator); whether
  `TreeView` draws in the Lock Screen presentation and the Dynamic Island, and whether the activity's sandbox can read
  the App Group (fonts, images); the encoded size of five premade-sized trees against 4 KB. Whether the iPhone 17e Simulator has a Dynamic Island is
  unchecked; the island presentations are checked on a Pro Simulator if it has none. Answers in s10 here;
  nothing committed.
- **L1. The Live Activity in the widget bundle** (3 days, 2 to 5). `PyLiveAttributes` in `Shared/` (script id, title;
  `ContentState`: the cut tree, island parts, version), the 4 KB measure, `NSSupportsLiveActivities` in
  `App/Info.plist`, `ActivityConfiguration` in `Widget/PyWidget.swift` drawing the Lock Screen and the three island
  presentations with `TreeView`, the stale look, the tap link, `WidgetKindsTests`. Tests: a tree over 4 KB is refused in
  words; a tree with a picture is refused; the schema cut matches Python's.
- **L2. Start, update and end from a script** (3 days, 2 to 5). `App/Device/LiveCall.swift` routed as `live.*`: the
  table in s3 by `DeviceContext.Mode` and app state, `areActivitiesEnabled`, the per-script count, `Activity.activities`
  re-read after a relaunch, run-log rows, ending a deleted script's activities. Tests first (host tests for the table and
  the refusals); UI test: a script in the editor starts one and updates it.
- **L3. Where it runs while pywidget is not in front** (1.5 days, 1 to 3). Updates from Shortcut runs and background
  refresh; the iOS 18 to 26 extension lane per L0 (route `live.update`/`live.end` through `LaneDevice` if iOS honours
  them, otherwise refuse in words); the iOS 27 app-process widget button.
- **L4. "Start Live Activity" Shortcut action** (1.5 days, 1 to 3). A `LiveActivityIntent` that runs a chosen script
  in the background whose `start` is then allowed; it fails in words if the script started nothing (2.5.4). Tested
  with a UI test from the Shortcuts route the app already has.
- **L5. Docs page, diagram, and the Simulator proof** (2.5 days, 1.5 to 4). `pywidget/docs/how-it-works/
  live-activities.md` with its code-drawn diagram (`draw_live_activities.py` beside the other `draw_*.py` there), the
  board line's seen check on the iPhone 17e Simulator (a script starts one on the Lock Screen and an update shows,
  recorded), dark and light, VoiceOver labels; a phone look on an Investor's iPhone 15 (it has a Dynamic Island) when an
  Investor has time, said plainly if not.

Beside the slot (not counted, as for Controls):
- Pernille: `pywidget.live` in Python, its checks mirroring Swift's, `API.md`'s Live Activities section and host
  tests (about 2 days, before L2). Board line T-7318.
- Maren: the Lock Screen and Dynamic Island look for the default island and the stale state, and the strings (about 1.5
  days, before L1 closes). Board line T-7319.

## 6. Weeks and the date


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 6. Weeks and the date, scrolls sideways" style="--tw:688px" markdown="1">

| Step | Likely | Range |
|---|---|---|
| L0 check | 1 | 0.5 to 2 |
| L1 the Live Activity in the bundle | 3 | 2 to 5 |
| L2 start, update, end | 3 | 2 to 5 |
| L3 runs while not in front | 1.5 | 1 to 3 |
| L4 Shortcut start action | 1.5 | 1 to 3 |
| L5 docs, diagram, Simulator proof | 2.5 | 1.5 to 4 |
| **Total** | **12.5 days = 2.5 weeks** | **7.5 to 22 days = 1.5 to 4.4 weeks** |

</div>


**Why this size.** The drawing (tree schema and `TreeView`), the Python-to-Swift call route and the run contexts exist
and are reused; nothing of ActivityKit exists, and a Live Activity cannot read the widget's saved drawing, so the
tree travels in a new, size-<span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span> form.

**Date.** Counted in phase C's slot weeks beside Controls (where the work runs now), with
`ops/plans/T-4266-release-range.py`'s T-7149 line: the likely release moves from Mon 2027-08-02 to **Thu 2027-08-19
(+17 days)**, range Sun 2027-04-25 to Tue 2028-02-08 (was 2027-04-15 to 2028-01-09). Phase C ends Wed 2027-03-17 (was
Sat 2027-02-27); phases D, Pages, the name, submission, the final report and the release move 17 days.

**Cheaper choices.**
- *No Shortcut start action (L4):* 1.5 days less; a script can then start one only with pywidget in front.
- *A fixed card instead of the person's own drawing* (title, value, symbol, progress; no tree): about 2 days less in
  L1, and safer against 4 KB, but the Live Activity no longer looks like the person's widget. Not recommended.

**What would make this fail.**
- `TreeView` cannot draw in a Live Activity's sandbox (fonts or shapes need App Group files): the cut schema shrinks
  to system fonts and symbols; inside L1's range.
- Typical trees do not fit 4 KB once encoded: a compact encoding (short keys, no defaults), about a day more in L1.
- iOS ignores updates from the extension's process: on iOS 18 to 26 a widget button cannot change a Live Activity;
  L3 shrinks, and the docs say so.

## 7. Done for T-7149

Seen: on the iPhone 17e Simulator, a script starts a Live Activity on the Lock Screen and an update from it shows (L2
and L5); docs page `pywidget/docs/how-it-works/live-activities.md` with `draw_live_activities.py` (L5); file: the date
effect posted on #325 (section 11).

## 8. Not in this task: push while pywidget is closed

ActivityKit push [P4] would let a person's own server (or ours) change a Live Activity with pywidget closed. It needs a
server holding Apple's push key, each activity's push token sent to it, and a webhook URL per project; the key is a
secret, the tokens tie to a phone, and the service costs money: gate 3, the Investors' approve. Sized only if they ask.

## 9. Sources

Apple, saved signed out under the #64 ruling (`research/inbound/apple/index.tsv`), read again from disk today:
- [P3] Displaying live data with Live Activities, https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities.md, saved 2026-10-29 7:39 AM ET (T-0671).
- [P4] Starting and updating Live Activities with ActivityKit push notifications, https://developer.apple.com/documentation/activitykit/starting-and-updating-live-activities-with-activitykit-push-notifications.md, saved 2026-10-29 7:39 AM ET (T-0671).
- [A3] Adding interactivity to widgets and Live Activities, https://developer.apple.com/documentation/widgetkit/adding-interactivity-to-widgets-and-live-activities.md, saved 2026-10-29 7:39 AM ET (T-0671).
- [SDK] iPhoneOS27.1.sdk, `ActivityKit.framework/Modules/ActivityKit.swiftmodule/arm64e-apple-ios.swiftinterface`
  (request, update and end, lines 48-191; `areActivitiesEnabled`, line 542).

Company sources: `log/rulings.md` 2026-12-03 11:02 PM; L2b s4 item 6; L20 s2; L5 s0; L4 s6; ADR-011 s4 "Rejected";
[`ops/plans/pywidget/controls.md`](controls.html) (the model); the code files named in s2.

## 10. L0's answers

Not run yet (slice 2 starts here; [`ops/plans/T-7149-handoff.md`](../company/t-7149-handoff.html)).

## 11. Reported

file: posted on #325: (private) (5:41 PM ET
Fri 12-04, Idris; text [`ops/plans/T-7149-live-activities-comment.md`](../company/t-7149-live-activities-comment.html)). Release likely Thu 2027-08-19 (+17 days from Mon
2027-08-02), range Sun 2027-04-25 to Tue 2028-02-08. Moved with it: `ops/milestones.json` (phase C, D, Pages, app-name,
submit, final-report, release), the Target line of `ops/state.md`, and `ops/plans/T-4266-release-range.py` (its T-7149
line). Beside-the-slot board lines added on the main board: T-7318 (Pernille, Python and API.md) and T-7319 (Maren,
defaults and strings), both "part of T-7149".
{% endraw %}

</div>
