---
layout: "default"
title: "What a project save does for its widgets (T-0866)"
section: "documents"
description: "The rule. A project saves as one thing. At a boundary, if anything in it changed, every Widget part in it gets the whole project, then one refresh. When a widget can&#x27;t show that work, the person gets a word in the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/project-save.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 11 · Sun Nov 1</span><span><code>pywidget/docs/design/ide/project-save.md</code></span></div><h1>What a project save does for its widgets (T-0866)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-11-01. For Idris to build. Strings DRAFT <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span> except those the copy card ([`pywidget/docs/design/copy-card-pending.md`](copy-card-pending.html)) clears: `st.name`, `vo.stale.sent` and s7 (2026-11-16), `st.main` and `con.refresh.fail` (T-8095, 12-10), `con.part.notsent` and `con.refresh.fail`'s timeout form (T-0866, 12-22). Layout and colour stay in the approved tokens. Read at HEAD 1ba3b63c, by reading only; nothing here was run.

This builds spec.md s5.11.7, my rule of 2026-10-31 (b72f6458), and wins where the two differ. Reading the code again found three things that rule missed:

- `status.json` does not exist. Only comments name it (RunResultSink.swift:9, :119). s5.11.7 item 7 reads a file nobody writes.
- Nothing asks iOS for time after leaving the app (0 `beginBackgroundTask` in pywidget/ios). The likeliest route is edit, swipe Home, look at the widget, and on that route the refresh can be cut off.
- Data files travelling with the project can land on the widget's own run files. A project's `tree.json` would replace the widget's tree.

**The rule.** A project saves as one thing. At a boundary, if anything in it changed, every Widget part in it gets the whole project, then one refresh. When a widget can't show that work, the person gets a word in the editor and the widget carries a mark. It never shows old work bare.

## 1. The four cases


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The four cases, scrolls sideways" style="--tw:825px" markdown="1">

| Case | What the person sees | What the app does |
|---|---|---|
| **1. Saved only a sibling** | They leave the editor and every widget in the project draws the new work. No toast and no tap: success is the widget changing. | The list in s2 differs, so every Widget part is sent, not only the open file's. |
| **2. Removed a sibling** | The file is gone from the widget too. A widget that still imports it fails as Run fails: row `st.fail` with `ModuleNotFoundError` and the line, badge on the widget. | A path on the last `.sent.json` and not in this send goes. A rename is one removal and one addition. A delete or rename on the project screen is a boundary even with no editor open. |
| **3. A package folder** | `import helper` works on the Home Screen as it does in Run. So does a data file beside the script (T-0865 L3): same question, same answer. | Everything in the project goes, at any depth, by relative path. Exclusions and limits are in s2. |
| **4. `import main`** | Row and console say `st.main`, from the first send. The file still reaches the widget and the refresh fails, so the widget keeps its last picture with the badge. Tap opens the file at the import. | Stays impossible, in both <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span>: at refresh `main` is the widget's own script, and changing that changes the runner's contract for one rare case. The T-0748 scan looks for `import main` and `from main import` in every project file, so `helper.py` is caught too (T-0865). A dynamic import gets past the scan and lands in `st.fail`. |

</div>


On a widget whose own file is `main.py`, case 4 does not apply. On the row `st.main` outranks `st.fail`, because the error the run raises names nothing useful.

## 2. One send

1. **When.** T-0747's boundaries, after every window has saved. Never at the pause in typing. At HEAD `save(widget:)` skips the send when the open file's text is unchanged, and `deleteProjectFile` sends nothing, so the check belongs above ConsoleModel, where `everyModel` is.
2. **Changed.** Path, size and date for the project, from attributes, compared per widget with `.sent.json`. No file is read unless the list differs. `pywidget.json` counts as a change (the mirror carries it) but does not go to `widgets/<id>/`. T-0972 writes the manifest during the send, so take the list after that write, or every boundary sends again. A refused widget's list still differs, so the next boundary retries it, which is T-0881 M3 for free. *Built (T-5634):* the widget's own file no longer matches its record once it is saved and refused, so the editor keeps that refusal in memory and every boundary of the project retries it while the file holds the refused text; a project that can't be listed still finds its parts by their one recorded file and says the refusal.
3. **What goes.** Everything except links (refused by name), hidden files, `__pycache__` and `pywidget.json`. The widget's own file lands as `main.py`; a top-level project `main.py` stays out (T-0844). lane-scripts/<id>/ gets the same set.
4. **Run-file names.** A top-level project name equal to one the widget folder keeps for itself is refused by name: `tree.json`, `status.json`, `state.json`, `render-fault.json`, `state.lock`, `ext.marker`, `lane-peak`, `lane-refused`, compared by `nameKey`. One constant, with a test that every name written to `widgets/<id>/` is in it.
5. **Budget.** `MiniZip.Limits` from attributes before any read, as T-0881. Clone, don't read: T-0881 reads bytes on the main actor at every boundary, and this send can be 32 MB times the number of widgets. A clone must keep `tree.json`'s date (s4, s3).
6. **All or nothing, per widget.** One refusal stops only that widget. Build on T-0906's one rename: rebuild the folder in staging and case 2 needs no extra steps. `.sent.json` sits in the folder, so it swaps with it. Check `state.lock` under the swap, because a lock held on the old folder's file is not a lock on the new one (flag on only).
7. **Refresh.** One `scriptSaved(id)` per widget per send: the open file's widget first, then placed ones, then the rest. Runs go one at a time, so a project of 6 widgets is 6 runs. No time is measured yet.

## 3. The word when it goes wrong


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3. The word when it goes wrong, scrolls sideways" style="--tw:781px" markdown="1">

| What happened | Project row | Console | Home Screen |
|---|---|---|---|
| Sent and drew | nothing (s5.11.4: a line only when something is wrong) | nothing | the new picture |
| Send refused | `st.notsent` with the reason | one line | last picture, clock mark |
| Refresh failed | `st.fail` | one line | last picture, error badge |
| Refresh cut off by iOS | nothing yet; it reruns at the next active | nothing | last picture, clock mark |
| `import main` seen | `st.main` | one line | as refresh failed |

</div>


A good send and a good run clear all of it. Another file of the project with the widget's id shows `st.clash` until its id changes. The row shows one line at a time, the first that is true of `st.notsent`, `st.clash`, `st.main`, `st.fail`; the words are in [`pywidget/docs/design/copy-card-pending.md`](copy-card-pending.html), "T-12237" (Maren, 12-25).

What has to exist for this, none of it at HEAD:

1. **`status.json`, smallest version.** Per widget: the last run's kind, error type, line and time from `WidgetRunOutcome`, plus the last send's refusal. Written where RunResultSink says it will be. T-0198 is P2 and adds only `expired_runs`, so this half moves into T-0866 and T-0198 stays on top of it. T-0881's rule now reads "a refusal leaves that widget's work as it was": `status.json` may change, and `snapshot()` excludes it.
2. **The console hears the run.** `ConsoleModel.scriptSaved` returns Void and drops `WidgetWriter.Outcome` (PyWidgetApp.swift:362).
3. **Time to finish.** The refreshes run inside `beginBackgroundTask`. On expiry: stop, then one timeline reload so the clock draws. Apple's page exempts reloads only while the app is in the foreground, so this one counts against the budget; once per cut-off is the price of saying so (keeping-a-widget-up-to-date, research/inbound/apple). *Built (T-0866, 12-23):* `SaveHold`, one task for each widget's refresh, kept 0.25 s past its end so the app stays awake between two widgets. After a cut no other save's refresh starts until the app is on its way back to the screen, and the saves held at that moment ask for one reload between them (and for one more when a location widget is among them and the first ask left the location kind out; never one for each hold open); a save waiting behind a Run keeps waiting. The Builder's send holds one more, from the send until its run is over, because it asks WidgetKit what is placed first. *Not covered:* a placed copy with a Parameter draws from its own folder (`<id>.p-<hash>`, T-7543), which holds neither `.sent.json` nor a refusal, so it draws no clock after a cut or a refusal; an unplaced widget that was cut isn't run on the return, and draws its older picture with the clock if it is placed before the app is next opened.
4. **The widget's own check.** State-spec s1 gains triggers, order unchanged:
   - Row 4, badge: `status.json` says the newest run failed. It reuses `e.badged`, which today means demoted only.
   - Row 5, clock: as now, or `status.json` holds a refusal, or `tree.json` is older than `.sent.json`'s `sent_at`. *Built (T-0866, 12-06):* a refusal after the send knows the folder is its own writes `send_refused_at` (the first of a row) into each folder it would have changed that is there, under `state.lock` with a 0.1 s wait, never making a folder; every run outcome carries it; the next send that goes in clears it in the staged folder, so it leaves with the swap. `SentStale.clock` reads it beside `behind`; catch-up does not (a rerun would run the same old work). *T-0866, 12-08 (Pernille's L3 on 89b48b2b32):* a clear of a mark whose refusals are gone (a take-back, a delete) that can't take `state.lock` within the 0.1 s is kept by the window and tried again at every boundary until it goes in or a standing refusal holds that widget again. *Pernille's L1-L3 on 9da25b5c6b (12-08):* a clear missed in a boundary is tried again from the next boundary on, never in the same one (a save's own send and its project's send are one boundary, as are a rename's saves and a delete's send, and, from Pernille's L1 on 4ee29286b7, every window's save before opening a shared project, renaming a project or making one yours; from Pernille's L1 on 335e76e71b (T-7829), Make It Mine's saves, check and send are one boundary too; from her L2 on 335e76e71b (T-7830), every window's save when a project's screen opens, at Builder Undo, Back Up, Share's check and History's Go Back), so a held lock costs one 0.1 s wait per id per boundary. Builder and Gallery refusals (BuilderWidgetSend, GalleryGet) write the mark but no window records them, so neither a clear nor its retry knows they stand: a later clear of another file's refusal to the same widget can take such a mark off. A window that closes drops its missed clears, as quitting does; that mark stays until its widget's next send that goes in. A refused text taken back to exactly what was sent is sent once more, so the clock goes (035cfd48bb).
   - The check lives in `getTimeline`, so it holds with the app gone.
5. **Catch-up.** At the next active, any widget whose tree is older than its send runs once, outside `WidgetPasses.spacing`. *As built:* placed widgets only, and never a placed copy with a Parameter, whose folder has no send to be older than; such a copy waits for the next full pass.

New strings, not yet on the sheets. 0 hits for "app". `st.name` and `vo.stale.sent` approved 2026-11-16; `con.refresh.fail` rewritten and approved, and `st.main`'s console form written out, T-8095 (Maren, 12-10; copy-card-pending.md has the variants and reasons); `con.part.notsent` rewritten and approved, and `con.refresh.fail`'s timeout form changed, T-0866 (Maren, 12-22; the same card's "Second reading"). No string in this table is a draft now.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3. The word when it goes wrong, scrolls sideways" style="--tw:874px" markdown="1">

| Key | Text | Where |
|---|---|---|
| `st.name` | [file] is a name a widget keeps for itself; rename it | the [reason] for s2 item 4 |
| `vo.stale.sent` | {widget}. Last updated {good_time}. | VoiceOver for the new clock triggers; the current string needs a `stale_after` |
| `con.part.notsent` | [file] didn't reach its widget with this project's latest files. [reason] | console, once per file and reason: a Widget part other than the open file refused at a boundary (T-1905), or a refused part retried (T-5634); added by Idris 11-23; rewritten and approved T-0866 (Maren, 12-22): no [id], no variants |
| `con.refresh.fail` | [file] reached its widget, but the refresh failed: [Error] in [path], line [n]. The widget keeps its last picture. Fix the error, then run or close the file to try again. | console, once per widget file until a refresh works, after a boundary's refresh that raised or timed out (s3 item 2); [path] is the file under the project, the widget's own file by its name; not said while that file's `st.main` line stands, and said once that line clears if the failure stays (Pernille's L1, 12-06); added by Idris 12-04 (T-0866); rewritten and approved T-8095 (Maren, 12-10): no [id], a next step, and three variants (no line, no type, `InternalError`) on the copy card |
| `con.refresh.fail`, timeout form | [file] reached its widget, but the refresh ran out of time in [path], line [n]. The widget keeps its last picture. Make the code faster, then run or close the file to try again. | as the row above, for status.json's outcome `timeout` only; with no line, "... but the refresh ran out of time. The widget keeps ...". A TimeoutError the script raised itself is an `error` and keeps the row above. Approved T-0866 (Maren, 12-22), from Ines's Low on T-8095 |
| `st.main`, console form | [path], line [n], imports main. A widget can’t import main.py, so [file]'s widget keeps its last picture. Move the code it uses from main.py to another file, and import that file instead. | console, once per widget file while the import stands (s1 case 4); [path] is the importing file under the project, [file] the widget's own file by its name. Replaces Idris's interim words in `sayMainImport`; the row keeps spec s11.13's `st.main` as drafted. Approved T-8095 (Maren, 12-10) |

</div>


## 4. `sampled_at` (ADR-007 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span> line 2026-11-01 6:17 PM, T-0961)

- No case touches `tree.json`. The ruling rejected a save that clears it, and the last good picture is what the marks sit on.
- A sibling edit can carry an older hard-coded date. Under item 2 that refresh still lands, because the old tree landed before the run began. Flag off, no check runs at all.
- `sent_at` is a file time. It never enters `isOlder`. The clock trigger compares dates of files, not `sampled_at`.
- **One gap, flag on only, for Ines.** An old-code extension run that began before the send can land during the save's refresh, or after it with a later date. Either way a tree of old work lands after `sent_at`, so the clock trigger misses it, until the next run. The window is the 4 s deadline. Proposal: a run that began before the folder's `sent_at` writes no tree. Item 2 rejected a marker because a run in flight beats it; this check is on that run. It freezes nothing, since any run after the send writes. It changes her rule, so it is hers. It does not hold up the flag-off build. It should be answered before T-0680's chair line. **Ruled (T-0973): ADR-007 chair line 2026-11-01 6:38 PM, which wins here. The check goes in with four additions; "it freezes nothing" needed one of them. T-0866 builds only when and how `sent_at` is stamped (item 3). The rest is T-0976.**

## 5. Freeze row F3

No new row, and the date stays 11-03 11:59 PM. F3's test as written passes without T-0866, because "one imports the other, and run it" passes in the editor. Store page row 17 is gated on F3 and is not true for a widget without this rule.

- **Add one case to T-0355's UI tests:** edit only a sibling, leave the editor, the widget's tree changes.
- **Add one shot to my F3 read:** frame 8's rows on the real screen.

The case passes only after T-0866 lands. s5.11.12 said 1.0 day. s3 adds about 0.5, so 1.5 days, not measured, on top of T-0906. From 11-02 that ends at or past F3's date. If it misses, Ines rules whether the case holds F3 or moves alone.

## 6. Tests and leftovers

- **Invert:** `testEditedSiblingReachesTheWidgetOnlyWithItsScript`, `testRemovedSiblingStaysInTheWidget`, `testPackageFolderDoesNotReachTheWidget`, and T-0865's data file probe.
- **Keep:** `testImportOfTheProjectMainPyDoesNotReachTheWidget`, plus the row line.
- **New:** a run-file name is refused; a refusal draws the clock; a failed refresh draws the badge and writes `status.json`; a refresh cut off draws the clock and reruns at active; `helper.py` with `from main import X` shows `st.main`; two widgets in one project both change on a sibling edit; a delete with no editor open removes the copy.
- **T-0865 and T-0900 leftovers, closed by this:** a renamed sibling or widget file (s1 case 2); two projects with one id, whose union of siblings goes at the later send; L4, a failed refresh saying nothing (s3).
- **The remade folder (T-0900).** A run in flight during a move remakes `widgets/wea/` with only `tree.json` (RunResultSink.swift:94). Make that folder only for a premade id.
- **Deleting the Widget part itself is not one of the four, and is open.** Its folder stays, so a placed widget keeps drawing a script that no longer exists, with no mark. Check it. My rule: treat it as T-0747's move with no destination. The folder goes, the console says so, and the placed widget has no script until the person chooses one in Edit Widget.
- **A limit, said plainly.** A change made in Files while the app is not running reaches the widget at the next boundary after the app runs. iOS gives no hook before that, so the widget carries no mark until then.

## 7. A refused save and the copy (T-0355 notes, T-0666 L3)

When a save is refused (autosave paused after "Not Now", or another window saved the file meanwhile) and the scene leaves the foreground, the text goes to a copy (`main (conflict).py`) and the editor opens that copy. "Inactive" counts as leaving: pulling down Control Center or the notification list does it. So "Not Now" lasts only until the next glance at Control Center, and a tester will say "my file changed name". That is intended, the safe side: iOS may end the app after the scene leaves the foreground without another call, and the text must be on disk by then. The console says where the text went. The next launch names the copy only while it exists: a rename or delete of the copy, or of its project, in any window updates or drops that note (T-0668, L1).

### 7.1 Wording fix (T-1115, T-0996 L1; strings DRAFT C51)

Ruling s5 keeps "app" out of user-facing text. The next-launch line said "when the app left the screen". And "Autosave is paused until you save a copy." followed by "Saved your text as ..." read as a contradiction: the second line never said the pause was over. Plain words, 0 hits for "app" in all four strings; "PyWidget" passes the word check (it is the product's name, as in home-setup.md s2).


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 7.1 Wording fix (T-1115, T-0996 L1; strings DRAFT C51), scrolls sideways" style="--tw:930px" markdown="1">

| Where | Old | New |
|---|---|---|
| `recoveredHead` | A save was refused when the app left the screen, so your text was saved as  | A save was refused when you left PyWidget, so your text was saved as  |
| `recoveredLine` (head, then `folder/file`) | ... (open it from Projects). | unchanged tail: ... (open it from Projects). |
| `autosavePaused` | Autosave is paused until you save a copy. | Autosave is paused. Save a copy to turn it back on. |
| `saveCopy()` say line | Saved your text as p/main (conflict).py. | Saved your text as p/main (conflict).py. Autosave is on again. |

</div>


The last row keeps the old text as its prefix, so ProjectStoreTests line 439 (`contains`) still passes. Notes stored by an older build keep the old head and will not follow a later move (Pernille, T-0996); harmless, one launch.

## Where it stands (T-0866, 2026-12-23)

Read in the code, promise by promise (Idris). The tests of the rows marked "new, 12-23", `SiblingEditUITests` and `SendRefusedClockUITests` passed on the Simulator on 12-23 (J-20261223-0410-land-chk-a5ab71-1-38cb26); nothing here was tried on an iPhone. The changes after Pernille's review (a return clears the cut, one reload for saves held together, the Builder's hold) are typechecked and their tests have not run yet. Each row marked missing has a line of its own on the board, except the Parameter row's, which has none yet. Swift files are under `pywidget/ios/`; WSST is `Tests/WidgetScriptSaveTests.swift`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Where it stands (T-0866, 2026-12-23), scrolls sideways" style="--tw:960px" markdown="1">

| Promise | Where | Test |
|---|---|---|
| s1 case 1, a sibling alone redraws every widget | `ProjectBoundary.staleParts`, `ConsoleModel.sendProject` | WSST `testEditedSiblingReachesTheWidgetAtTheBoundary`, `testTwoWidgetsInOneProjectBothGetASiblingEdit`; in the app `SiblingEditUITests` |
| case 2, a removed or renamed file leaves the widget | `ProjectSendPlan` | WSST `testRemovedSiblingLeavesTheWidget`, `testDeleteAndRenameWithNoEditorOpenReachTheWidget` |
| case 3, folders and data files go too | `ProjectSendPlan` | WSST `testPackageFolderReachesTheWidget`, `testDataFilesGoAndHiddenOnesStay` |
| case 4, `import main` is said, on the row and in the console | `WidgetScriptSave.mainImport`, `ProjectSetup` | WSST `testASiblingThatImportsMainIsSaidOnce`; `ProjectLastRunsUITests` |
| s2 items 1 to 6, one send, all or nothing | `WidgetScriptSave`, `ProjectSendPlan` | `Tests/Core/ProjectSendPlanTests.swift`; WSST `testOneRenameReachesWidgetsPerSend`, `testT0976TheSwapOverAFolderHoldsItsStateLock` |
| s2 item 7, one refresh each, one at a time | `ConsoleModel.sendProjectParts` | WSST `testTwoWidgetsInOneProjectBothGetASiblingEdit` |
| s2 item 7, **placed widgets first** | **missing** (T-12235): they redraw in the order their files were sent | |
| s3 console lines: refused, refresh failed | `sendProjectParts`, `heardRefresh` | WSST `testARefusedSendIsRetriedAtTheNextBoundary`, `testAFailedRefreshAtABoundaryIsSaidOnceUntilARefreshWorks` |
| s3 console lines, **Maren's words of 12-22** | **missing** (T-12234): written with their tests in 07cf6ebe65 (<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>, never run), in `PyWidgetApp.swift` | |
| s3 project row: **`st.notsent`, `st.fail`, `st.clash`** | **missing** (T-12237): the words and their order were decided 12-25 (the copy card, "T-12237"); the code comes next | |
| s3 item 1, a refusal in `status.json` | `WidgetStatus.sendRefusedAt`, `WidgetScriptSave.markRefused` | WSST `testARefusedSendDrawsTheClockUntilASendGoesIn` |
| s3 item 2, the console hears the run | `ConsoleModel.heardRefresh` | WSST `testAnImportOfMainOutranksTheFailureAndASiblingsBoundaryIsHeard` |
| s3 item 3, time to finish | `App/Bridge/SaveHold.swift`, `WidgetWriter.saveRun`, `BuilderViewSend.run` (new, 12-23) | `Tests/SaveHoldTests.swift`; `Tests/BuilderWidgetSendTests.swift` `testASendIsHeldWhileItAsksWhatIsPlaced` |
| s3 items 3 to 5, **a placed copy with a Parameter** | **missing** (no line yet): no clock after a cut or a refusal, and no catch-up | |
| s3 item 4, the badge and the clock | `Shared/WidgetBadge.swift`, `Shared/SentStale.swift` | `Tests/Core/WidgetBadgeTests.swift`; WSST `testBehindIsTheClockAndOnlyOnAPicture` |
| the refusal's clock comes at once | `WidgetScriptSave.marksReload` (new, 12-23) | WSST `testARefusalsNewMarkReloadsTheWidgetOnceAndItsRetryDoesNot`; on the Home Screen `SendRefusedClockUITests` |
| s3 item 5, catch-up at the next active | `WidgetWriter.catchUp` | `Tests/WidgetWriterTests.swift` `testT0866CatchUpRunsOnlyTheBehindWidgetsOutsideTheSpacing`; `SaveHoldTests` |
| s4, a run from before the send writes nothing | `RunResultSink` (T-0976) | WSST, the `testT0976` cases |
| s6, a remade folder | `RunResultSink.premadeFoldersOnly` (T-0753) | `Tests/WidgetMoveRaceTests.swift` |
| s6, **the Widget part itself deleted** | **missing** (T-12236): its folder stays, and a placed widget goes on running its code with no mark | |
| s7, the refused save's words | `PyWidgetApp.swift` | `Tests/ProjectStoreTests.swift` |

</div>
{% endraw %}

</div>
