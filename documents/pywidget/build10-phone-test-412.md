---
layout: "default"
title: "Build 10 on an iPhone: projects, IDs and widget taps (T-4476, issue #412)"
section: "documents"
description: "Checked by Idris, 2026-12-01, from Evan&#x27;s screen recording of build 10 (TestFlight, internal), tap-test.mp4 (11 min 51 s, 710.6 s, 1180 x 2556), 6:49 to 7:01 AM on the phone&#x27;s clock. The phone: iPhone 15, iOS 27.2.1\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/build10-phone-test-412.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 41 · Tue Dec 1</span><span><code>pywidget/docs/research/build10-phone-test-412.md</code></span></div><h1>Build 10 on an iPhone: projects, IDs and widget taps (T-4476, issue #412)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Checked by Idris, 2026-12-01, from Evan's screen recording of build 10 (TestFlight, internal), `tap-test.mp4`
(11 min 51 s, 710.6 s, 1180 x 2556), 6:49 to 7:01 AM on the phone's clock. The phone: iPhone 15, iOS 27.2.1,
build 10 (Evan, #412 c7311108283, 7:25 AM ET 12-01). Evan's own summary (#412 c7310654658, 7:06 AM ET): "tests
not working the first time, widget names not displaying immediately, and outputs not showing for an imported widget".

It was read as one frame every 2 s at 600 px wide, then every 1 s or 0.5 s around each tap. Times are from the start
of the video (m:ss); the PNG names beside this page carry the same moment in seconds. Personal data in the frames
(notifications, contacts, Evan's other widgets and files) is not copied here; the Home Screen frame is cropped to the
one PyWidget widget. The phone was in Dark Mode for the whole recording.

## Per-check result


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Per-check result, scrolls sideways" data-n="1" style="--tw:842px" markdown="1">

| Step | Check | Result | Time |
|---|---|---|---|
| 1 | TestFlight shows PyWidget 0.1 (10) | not shown (the recording starts on #412); build 10 by Evan's reply | - |
| 2 | Every earlier project listed, none Missing | passed: 12 projects, none says Missing; no update sheet (the move ran on 11-30) | 0:08 |
| 3 | An earlier widget project: files, Outputs naming its widget, not "Code from someone else" | passed: Altitude 2, Outputs "altitude-2, Widget · main.py", its three files | 0:18 |
| 4 | Earlier PyWidget widgets still draw | passed for the five on screen; no Shortcut or saved key was run | 0:34 to 0:38 |
| 5 | Close PyWidget, open it again: same list, nothing Missing | passed (the list, after the app switcher; whether PyWidget's card was swiped away is not clear); the step 3 project was not opened again | 0:24 to 0:44 |
| 6 | + , "Tap test", Widget, Create: editor on widget.py with "Tap test" | passed | 0:46 to 1:16 |
| 7 | Paste the action, Run, Projects: no red error, Tap test listed | passed: "Finished in 0.15 s", Tap test listed | 1:44, 2:02 |
| 8 | Add the small widget, choose Tap test: it shows "Tap test" | **failed**: Edit Widget's list has no "Tap test", only folder keys; Evan chose `0315fad6-…-77b73bc66237.widget`; the widget said "Not drawn yet / Open PyWidget to draw it" until PyWidget was opened and run again, and the row still reads the key after | 3:02 to 4:56 |
| 9 | Tap the widget: the editor on Tap test's widget.py | passed | 5:06, 5:08 |
| 10 | Under Outputs "Tap test", a screen titled Tap test, When tapped reads Opens its code, the five rows | partly: the row and title say "widget" (the output's name), not "Tap test"; When tapped and its five rows are right | 2:04, 5:12 to 5:20 |
| 11 | Open Projects: the mark moves at once; the tap opens Projects | **failed on the first tap**: the mark moved at once (5:40), but the tap opened PyWidget on Tap test's own page, not the list (5:44 to 5:50). The second tap, after Evan had gone back to the list himself, showed the list | 5:40 to 5:58 |
| 12 | http: "Links start with https://."; the tap opens PyWidget, then Safari | passed: the red line (6:22); Evan saved `https://apple.com`, so "Saves as" was not shown; PyWidget, then Safari on apple.com | 6:22 to 6:38 |
| 13 | Run a function, hello: the tap shows "Ran “hello”." | **failed on the first tap**: hello listed under "From @widget.action…" (6:56); the first tap opened widget.py with no notice (7:00 to 7:08); the second showed "Ran “hello”." with its X | 6:56 to 7:32 |
| 14 | New File other, Open its code > other.py, then delete other.py | partly: other.py made and chosen (7:56 to 8:22); the first tap opened widget.py with a notice that went in about a second (8:24 to 8:26), the second opened other.py (8:42); other.py was not deleted | 7:56 to 8:46 |
| 15 | VoiceOver reads the notice of a gone file, which stays until closed | not shown: VoiceOver was turned on and left before a tap | 9:00 to 9:32 |
| 16 | VoiceOver reads the When tapped rows | not shown | - |
| 17 | Export as Zip, Import: "Code from someone else", its files, Make It Mine | passed: a 406-byte zip, then "Tap test 2" with "Code from someone else", "From “Tap test.zip”.", "PyWidget shows this code but doesn't run it.", other.py and widget.py | 10:00 AM to 10:50 AM |
| 18 | Dark Mode; Make It Mine's question; the copy opens as yours; the original widget's tap unchanged | partly: readable in dark; the question names the project and says it can use saved keys, other projects and the internet (11:10 AM); the copy opens as his own, but with **no Outputs group** (11:12 AM, 11:34 AM, 11:46 AM); the original widget's tap was not shown | 10:50 AM to 11:46 AM |
| 19 | Stop and send the recording | passed: in the Mac mini's Downloads | 11:50 AM |

</div>


## Evan's three issues

**1. "Tests not working the first time."** Three first taps did not do what the card says; each second tap did.

- Step 11 (5:44). Evan chose Open Projects on the widget's settings, went back to Tap test's page, went Home and
  tapped. Expected: the Projects list. Seen: Tap test's page again. Cause: the shell's `.projects` route set its own
  navigation path to empty and the tab to Projects, but the project page was pushed by the Projects list itself
  (`ProjectsView.opened`), which the path never held, so it stayed up. Main had the same code. **Fixed** (below).
- Step 13 (7:00) and step 14 (8:19). The placed widget still carried the link of its previous drawing: after
  "Open a web page" an unsigned link, after "Run a function" a signed one. ADR-011 s6 and s8 say that a tap whose
  drawing is older than the choice runs nothing and opens the widget's code with a notice: N5 ("this link didn't
  come from one of your widgets") for an unsigned link whose action is now a run, N4 ("this widget changed since it
  was last drawn… tap it again") for a signed one that no longer matches. So the editor was the designed result,
  but the notice that explains it was not on screen: none at 7:03 to 7:08, and at 8:24 one that was gone by 8:26.
  Cause: the tap pushed the editor while the widget's settings were up over Tap test's page; the list's own stack
  dropped that page as the editor came, and the notice's screen watch (`WidgetRunWatch`) counted that as leaving
  the screen the notice was posted over, so the notice went. **Fixed** (below): the page goes as the tap lands,
  and the notice stays until it is closed.
- Left open, a design question for Maren and Pernille, not a code fault: a choice saved in the app reloads the
  widget, but iOS redraws it a moment later, so a tap within a few seconds still meets the old drawing. N5's words
  blame the link ("didn't come from one of your widgets") when the cause is a drawing older than the choice.

**2. "Widget names not displaying immediately."** Step 8: Edit Widget listed own widgets by their folder keys:
`0315fad6-…-77b73bc66237.widget` (Tap test), `b6cc8adb-…sites`, `f085e23b-…habits`, and `altitude`, `altitude-2`,
`countdown` beside the premades "Altitude" and "Countdown" (3:02, 4:10). Expected: "Tap test". Cause: since ADR-012 a
new project's widget folder is keyed `<project ID>.<output>`, and the picker (`WidgetChoices`) titled every own widget
by its key. **Fixed** (below): an own widget is called by the name its last drawing gives it. Two more parts:

- "Not drawn yet" with the key (4:14) until Evan opened PyWidget again. Cause: by T-0750's rule a save sent while a
  console run waits (Run sends the widget, then runs) draws nothing for a widget that is not placed, and iOS tells
  the app nothing when a widget is placed, so the first drawing came from the next scene-active pass (4:46). Not
  changed here: it needs a decision on T-0750's rule (draw an unplaced widget once the console run ends), and until
  a widget has drawn once, the picker has no name for it either.
- Step 10's "widget" (5:12): the project's output is named "widget" by the + sheet, and the Outputs row and the
  settings title show the output's name. The card expected "Tap test". Not changed: whether an output takes the
  widget's name is ADR-012's naming, for the <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span>.

**3. "Outputs not showing for an imported widget."** Step 18 (11:12 AM): after Make It Mine, "Tap test 2" listed its
files but no Outputs group, so its widget could not be set up from its page. Expected: the same Outputs as Tap test.
Cause: Export as Zip wrote only the `.py` files, so the import carried no `pywidget.json` and got the index's
smallest one, which has no outputs. **Fixed** (below): the export carries the project's own `pywidget.json`, which the
import already keeps (keys left out, a new ID).

## What was fixed (on the Simulator)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What was fixed (on the Simulator), scrolls sideways" style="--tw:1054px" markdown="1">

| Fix | Commit | Test that fails without it | Unit run (all PyWidgetTests) |
|---|---|---|---|
| Export as Zip carries `pywidget.json`; an imported widget project made yours keeps its Outputs | 13b952a0fa | `ProjectOriginTests.testAnExportedWidgetProjectComesBackInWithItsOutputs` | 3243/0, J-20261201-0743-land-chk-a5ab71-2-38f6a8 |
| Open Projects from a widget tap lands on the Projects list, and its notice stays there | 0d513bd105 | `WidgetTapNoticeShellTests.testOpenProjectsLandsOnTheListAndItsNoticeStays` | 3244/0, J-20261201-0805-land-chk-a5ab71-3-36befb |
| A tap that opens a file or Activity over a project page keeps its notice | 8107bd89df | `WidgetTapNoticeShellTests.testATapThatOpensAFileOverAProjectPageKeepsItsNotice` | 3245/0, J-20261201-0828-land-chk-a5ab71-3-2821bb |
| Edit Widget names own widgets by their drawn name, with the key after a name two widgets (or a premade) share | b6e3a0c6cc | `WidgetPlacementTests.testOwnWidgetsAreListedByTheNameTheyDrewWith` | 3246/0, J-20261201-0902-land-chk-a5ab71-3-231df6 |

</div>


All four tests failed without their fixes in one runner job, J-20261201-0733-land-chk-a5ab71-4-50b52b (the notice
test saw the notice go 0.3 s after it showed). The host suites passed before each commit (5134 tests, 0 failed).
None of this is reviewed yet (Pernille, Commandment 13). Each needs build 11 on a phone to be seen there: steps 8,
11, 13, 14 and 18 again, and 15 and 16 with VoiceOver, which this recording did not reach.

## Pernille's five notes from #411 against these findings

1. Internal names in the widget picker and the run logs: the picker part is issue 2's cause (keys as titles), fixed
   above, the lower-case `altitude`, `altitude-2`, `countdown` included: each is now called by the name it last drew
   with, and a name a premade or another widget also has gets the key after it ("Altitude (altitude-2)"). The run logs' list shows ids by its own code; not changed here.
2. The Activity page not naming its widget, "Working" beside "File not found": not seen in this recording; no shared
   cause found.
3. "You're offline" on the Pro screen with Wi-Fi on: not in this recording; no shared cause.
4. Test premades and task numbers in the widget list and on the Home Screen: seen here too (3:04, "Test:
   Permissions" to "Test: Animation"); the tester build's <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> by design (T-5657), not this card's cause.
5. Get still tappable after a premade is added: not in this recording; no shared cause.

## Key frames

- `build10-412-0124-outputs-named-widget.png`: 2:04, Tap test's page, Outputs "widget".
- `build10-412-0184-picker-shows-keys.png`: 3:04, Edit Widget's list of folder keys, no "Tap test".
- `build10-412-0254-not-drawn-yet.png`: 4:14, the placed widget, "Not drawn yet" under its key (cropped).
- `build10-412-0345-open-projects-first-tap.png`: 5:45, the first Open Projects tap shows Tap test's page.
- `build10-412-0424-run-function-first-tap.png`: 7:04, the first Run a function tap: widget.py, no notice.
- `build10-412-0452-run-function-second-tap.png`: 7:32, the second: "Ran “hello”." with its X.
- `build10-412-0650-import-someone-else.png`: 10:50 AM, Tap test 2, "Code from someone else".
- `build10-412-0672-made-mine-no-outputs.png`: 11:12 AM, Tap test 2 made his own, no Outputs.
{% endraw %}

</div>
