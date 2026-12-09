---
layout: "default"
title: "T-7792: the build 15 phone test (one checklist)"
section: "documents"
description: "Build 15 goes to the Investors&#x27; iPhones as an update over build 14. Do not delete the app first: the update is itself a test."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/build-15-phone-test.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/build-15-phone-test.md</code></span></div><h1>T-7792: the build 15 phone test (one checklist)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines, Tue 2026-12-08, 9:15 AM ET. Card: board T-7792 (an Investor, #325 c7519346372, 9:01 AM ET 12-08: "for all open iPhone test
requests, can we move these to test on build 15 instead as one test? If possible, we'd like to automate this test on the
iPhone SE when it arrives"). Written from main at 8b1c311dea. Plan only; nothing here changes a board line.

## Build 15 as uploaded (9:28 PM ET 12-08): what to run

Ines, Tue 2026-12-08, 9:35 PM ET. This list was written at 9:15 AM for build 15 as "main plus T-7447, T-7448 and T-7462".
Build 15 went out earlier than that plan, at the Investors' request (Jeremy, #325, 5:29 PM and 6:15 PM ET), and the
upload (0.1 (15), 9:28 PM ET) is from main at edc2f7197e. I checked each step's "Settles:" lines against
`git log edc2f7197e` and the board. Two steps name a line that edc2f7197e does not hold, and one line, T-7471, is in
the build with no step, so:

- **105 steps to run** (103 of the original 105, and two new ones, 106 and 107, for T-7471).
- **2 steps not in this build:** 12 (T-7462, opening the Builder when a widget is made: no commit on main, board line open) and 16
  (T-7447, the layer list by size: no commit on main, board line open). Their text stays below, marked, so nothing is lost; do not run them.
- **55 SE-auto and 50 person** among the 105 to run (before: 54 and 51; the two marked steps were both person, the two new steps
  are one person and one SE-auto).
- **Step 17 (T-7448) stays in.** The line is still open on the board, but its partial e33aa5673a (picking a theme applies it
  fully, Custom, one Undo) and the Theme icon from T-7455 (354e45585a) are both on main at edc2f7197e, so a person can run it.
- **T-7471 (a Builder Button that runs one of your functions) is in build 15** (0a6e6978ec, 3:01 PM ET 12-08). New steps 106
  and 107 are at the end, so no other number changed.
- None of T-7801 to T-7812 is on main at edc2f7197e (no commit names one); no step settles them, so nothing else changed.
- Everything below that says "build 15 is main plus T-7447, T-7448 and T-7462" is the 9:15 AM plan; read it as above.

## In short

1. **One list for build 15, 105 steps, grouped by screen (9:15 AM plan; see the block above for what to run).** Build 15 was to be main as of this morning plus the Builder lines
   T-7447, T-7448 and T-7462, which were still to merge; they did not make the 9:28 PM upload except T-7448's partial. The Investors' 12-07 9:22 AM <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> (#325 c7484973766) makes build 15
   when the work from the mockups has landed.
2. **I checked every open line that waits on a real iPhone: 60 looked at.** 35 wait on this checklist, 19 are
   not carried by build 15 (each with its reason), 1 has its phone side already met, and 5 turned out not to be phone checks.
3. **54 steps are SE-auto and 51 are person.** SE-auto means a UI test on the iPhone SE could run it once the phone is
   registered (ops/plans/T-6663-device-tests.md). Person means someone has to judge a look, a feel, a sound or a place, or do
   something a test cannot (Apple's payment sheet, walking, the TestFlight copy itself, Files and Shortcuts).
4. **Three open Investor requests fold into it:** #422 (build 12 checks, items A to D and F; E waits for release), #444
   (film Test: Animation) and #474 (the Home Screen guide shortcut). The build 14 card for T-4468
   (ops/requests/t4468-premade-pages-phone-card.md; I found no issue for it on GitHub) is folded in too, one step per widget. When the Operator posts this list
   as build 15's one issue, those three can close as replaced; that is the Operator's call, not mine.
5. **Two findings change what a phone can show.** The launcher widgets (T-4185) can never be in a TestFlight build until the
   Investors have the real-iPhone check, because tools/upload.sh refuses such an archive. And the widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> (small scripts
   running inside the widget) is off in every ordinary and internal build, so T-4280, T-4494 and T-5660 cannot pass on
   build 15. Both fit the iPhone SE well, which can run development builds with the switches on.

## How to read it

- Run it top to bottom. Earlier steps set up later ones (the widget you make in the Builder is the one you place).
- Each step says what to do on the phone, what you should see ("See:"), and the lines it settles ("Settles:"). A line is
  ticked when every step that names it has a result. #422 A2 means item 2 of section A of issue #422.
- **SE-auto:** a UI test on the company's iPhone SE could do it with no one there, once the Investors' one-time setup
  (T-6663 section 3) is done and the `--device` flag, the survey run and the nightly job exist (T-6663 section 4: none
  is a board line yet). The SE runs development builds, not TestFlight, with the tester switch on (the Mac test builds
  have it). It is the smallest and oldest phone the app supports, a 4.7 inch screen. A test saves a screenshot and a step
  log for each step. Check the SE's iOS version first (T-6663 section 2): steps that say iOS 27 may need a newer iOS.
- **person:** an Investor on their own iPhone with the TestFlight build. A screen recording is the easiest record (the
  card's "Before you start" says how). Tags are about who can finish the step, not how long it takes.

## Checklist


### Install and first look

Build 15 goes to the Investors' iPhones as an update over build 14. Do not delete the app first: the update is itself a test.

1. **person.** Open TestFlight and update PyWidget to 0.1 (15). Open PyWidget and look in Settings. See: it says 0.1 (15). *Settles: #422 A1, #422 C10.*
2. **SE-auto.** Write down the iPhone model and iOS version (Settings, General, About). See: both noted in the result, because steps that say "iOS 26" or "iOS 27" depend on them. *Settles: T-4556, #474.*
3. **person.** Open Projects. See: every project from build 14 is listed, none says Missing, and no update sheet appears. Open two old projects: their files are as you left them. *Settles: T-4476, T-5911, T-5912.*
4. **SE-auto.** Swipe PyWidget away in the app switcher and open it again. See: the same list, nothing Missing, and nothing marked "Code from someone else". *Settles: T-5911, T-5912.*
5. **person.** Look at the widgets already on the Home Screen from build 14. See: each still draws, none says "Not drawn yet". *Settles: T-5911.*

### Projects

Files is another app, so these are done by hand.

6. **person.** In Files, Duplicate one project's folder inside PyWidget's folder. Open PyWidget. See: the copy is marked "Code from someone else"; the original is not. *Settles: T-5912.*
7. **person.** In Files, copy in a project folder from elsewhere, then Replace one project's folder with another. Close PyWidget fully and open it again. See: each shows "Code from someone else", before and after the restart. *Settles: T-5912.*
8. **person.** Export a project as a Zip, then import the Zip (AirDrop or Files). See: "Code from someone else", "From <name>.zip", "PyWidget shows this code but doesn't run it", its files and what it touches, in light and in dark. *Settles: T-4476, T-5912.*
9. **SE-auto.** On that import, try to run a file before tapping Make It Mine. See: it is refused, and it cannot read any saved key or another project's files. *Settles: T-4476.*
10. **person.** Tap Make It Mine. See: the question names the project and what it can use; the copy opens as yours with its Outputs group; the original's widget tap is unchanged. *Settles: T-4476, T-5912, #422 B.*
11. **person.** Optional, last: restore a spare iPhone from a backup that holds PyWidget. See: every project is yours, its widget, Shortcut and saved key work, or a note says which one does not. *Settles: T-5912.*

### Builder

Build 15 carries the Builder as of main at edc2f7197e: the Theme icon with theme picking (T-7448's partial, T-7455) and Button functions (T-7471, steps 106 and 107). It does not carry the layer list by size (T-7447) or a new widget opening in the Builder (T-7462); steps 12 and 16 are marked.

12. **not in this build (T-7462); was person.** Do not run. Projects, +, Widget, Create. See: the new widget opens in the Builder, not in the code editor. *Settles: T-7462, T-4477.*
13. **SE-auto.** From a project's page tap the widget's card. See: the Builder opens on Setup with no tabs, a pencil at the top right, the tab bar hidden, and the widget at the top with its size control. *Settles: T-4477, T-4468.*
14. **SE-auto.** Tap the pencil, add a Text, tap Discard. See: it asks "You made 1 change"; Keep Editing returns, Discard Changes drops it. Add the Text again and tap Save. See: "Saved: 1 change kept". *Settles: T-4477.*
15. **person.** While editing, add ten or more layers. See: the widget and its tool row stay put while the list scrolls under them; each row says what it is; tapping a layer opens its settings in its own row; Advanced options sets an exact width and the widget redraws. *Settles: T-4477.*
16. **not in this build (T-7447); was person.** Do not run. Switch the size control from Small to Medium. See: the list shows only the chosen size's layers. *Settles: T-7447, T-4477.*
17. **person.** Tap the Theme icon and pick a named theme. Change one colour by hand. See: the hand change marks the theme Custom; picking a theme restyles the whole widget; Undo brings the changes back. *Settles: T-7448, T-4477.*
18. **person.** Drag a piece, resize it by a corner, pinch the preview with two fingers. See: moves feel right on this screen and pieces land where you put them. *Settles: T-4477.*
19. **SE-auto.** Make a widget from a starter using blocks only, never opening the code view. Save, then on the Home Screen add PyWidget, Edit Widget, choose it. See: it draws. *Settles: T-4477, T-6669, #422 D17.*
20. **person.** Put the placed widget beside the Builder's preview. See: they look the same. *Settles: T-4477.*
21. **SE-auto.** In a project tap New File, name it checks, type `import pywidget_builder.checks as c` and then `c.main()`, and run it. See: it prints that every check passed. *Settles: T-6669, #422 D16.*
22. **SE-auto.** Home Screen, Edit Widget, the Widget row. See: your own widgets are listed by name, never by a code or a "T-" number. *Settles: #422 A8.*

### Editor and console

23. **SE-auto.** In a script type a module name and a dot (for example `json.`). See: a list of completions. *Settles: T-4186.*
24. **SE-auto.** Type a mistake on purpose. See: the line is marked and its message shown. *Settles: T-4186.*
25. **SE-auto.** Open the preview pane on a widget script and change a number without saving. See: the preview draws the unsaved script as a widget. *Settles: T-4186.*
26. **SE-auto.** Run a script that fails. See: a folded traceback; tapping a frame opens that line. *Settles: T-4186.*
27. **person.** Search for a word in the editor, in light and in dark. See: matches are amber and easy to read. *Settles: T-4186.*
28. **SE-auto.** Run the tip splitter example, then run a script that loops forever and tap Stop, then run it again. See: native prompts ask for the bill and the tip and the split is printed; Stop ends the loop; the next run starts; no prompt appears after a run has ended. *Settles: T-4187.*
29. **person.** Look at those prompts and the console with the keyboard up, in light and in dark. See: nothing hidden or cut off. *Settles: T-4187.*
30. **SE-auto.** Run any script in this release-type build. See: Python starts and the script runs. *Settles: T-4192.*
31. **person.** Settings, Packages: pick a package file in Files. See: it installs, and a script can import it. *Settles: T-4192.*
32. **person.** Pick a file that is not a usable package. See: a plain-words reason. *Settles: T-4192.*
33. **person.** Compare the app's size in TestFlight with the figure on the store page draft. See: they agree. *Settles: T-4192.*
34. **SE-auto.** Write a script with a helper file, save it as a widget and place it. See: it draws the script's output. *Settles: T-4184.*
35. **SE-auto.** Change the helper file, then go to the Home Screen. See: the widget updates or says it is out of date; write down which. *Settles: T-4184.*
36. **person.** In Shortcuts add PyWidget's Run Script action. See: the list holds every saved script and running one works. *Settles: T-4184.*

### Gallery

The Gallery now holds more than twelve premades, and Habit tracker carries a Pro tag, so the old line "twelve, all free" is read as "every premade in the list".

37. **SE-auto.** Open the Gallery and scroll the whole list. See: each premade has a live preview, in light and in dark; none says "the preview didn't run". *Settles: T-4183, #422 A5.*
38. **SE-auto.** Open one premade's page and swipe through its sizes. See: every size it offers. *Settles: T-4183.*
39. **SE-auto.** Tap Get on a premade, then look at it again. See: the button reads Added with Open; the tile opens its project, not the Get screen. *Settles: T-4183, #422 A3.*
40. **SE-auto.** Open one bundled example and one Shortcut recipe from the Gallery. See: each opens. *Settles: T-4183.*
41. **SE-auto.** Go to the third page of the tour and change the countdown's date. See: the date changes. *Settles: T-4183.*
42. **SE-auto.** Open Test: Animation in the Gallery and change its frame rate. See: no crash. *Settles: T-4183, #422 A4.*
43. **person.** Open Habit tracker with no Pro. See: "Free: the widget and its settings." and "Pro adds: its code and the Builder."; Get works. *Settles: T-4468.*

### Gallery widgets set up in the app

From the build 14 card, one step per widget. For each: Gallery, the tile, Get, Open, the widget's card; then on the Home Screen add PyWidget at the size named, Edit Widget, choose your copy (the name with a code in brackets), and give it up to a minute.

44. **SE-auto.** Countdown, Small: add the event "Phone test" three days away with Time off. See: it is first in the list, the sample line is gone, and the widget shows Phone test and 3 days. Tap the widget: it opens countdown.py. *Settles: T-4468.*
45. **SE-auto.** Countdown: set When tapped to Open its Page, go to the Home Screen, tap the widget. See: PyWidget opens the project with the Events page on top. *Settles: T-4468, T-4478, T-4557.*
46. **SE-auto.** Sky, Medium: set Place to Lisbon. See: Lisbon, sunrise about 7:40 AM and sunset about 5:15 PM, Lisbon's own time on any phone. *Settles: T-4468.*
47. **person.** Sky: turn Use Current Location on and allow it. See: within a minute the place reads Here with your own area's times; off again returns to Lisbon. *Settles: T-4468, T-4188.*
48. **SE-auto.** Overlap clocks, Medium: change Berlin to Lisbon. See: New York, London, Lisbon, and Lisbon shows London's time. *Settles: T-4468.*
49. **SE-auto.** Distance to a saved place, Medium: delete the samples, add Lisbon and add Here with Use Current Location. See: Lisbon at the right distance for where you are and Here near 0 km; Miles changes the numbers. *Settles: T-4468, T-4188.*
50. **SE-auto.** Habit tracker, Large: add Water, Journal, Run. See: six habits and Add Habit greyed out. Close PyWidget, tap Run on the widget. See: PyWidget opens the Habits page, moves to Run and outlines it. Delete Run on Setup, then tap the widget quickly: opens with nothing outlined and no message. *Settles: T-4468, T-4478.*
51. **SE-auto.** GitHub repository, Small: enter `not a repo`, then `apple/swift`. See: "Enter it as owner/name, like python/cpython."; then the widget names swift with a star count within a few minutes. *Settles: T-4468, T-4203.*
52. **person.** Shortcuts launcher, Medium: add one of your own shortcuts with Try It. See: Try It runs it, the widget shows four tiles, and a tap on the fourth runs your shortcut. *Settles: T-4468.*

### Home Screen widgets

53. **SE-auto.** Place a premade at Small, Medium and Large. See: each draws. *Settles: T-4181.*
54. **SE-auto.** Tap a widget's refresh button. See: the value and its age line update; write down whether PyWidget came to the front. *Settles: T-4181, T-4435.*
55. **SE-auto.** Tap the refresh button on a widget that reads the web (Weather). See: the same, with fresh data. *Settles: T-4181, T-4203.*
56. **SE-auto.** Leave a placed widget alone overnight on Wi-Fi and a charger, with Pro unlocked in Developer mode. See: its age line moved without you opening PyWidget; write the times. *Settles: T-4181.*
57. **SE-auto.** Place a widget whose script fails. See: the red mark; Activity lists each run with time, result and error; after one good run in the app, tapping say-so <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> the mark and the widget draws. *Settles: T-4182.*
58. **SE-auto.** Settings, Developer mode, a widget's Activity. See: each row names its widget; none says "Working" next to "File not found". *Settles: #422 A7.*
59. **SE-auto.** Dice and coin: tap Roll, then Flip. See: each works with no error in Activity. *Settles: #422 A2.*
60. **SE-auto.** Open Settings, Developer mode. See: Refresh widgets now redraws every placed widget and none is left blank by a slow one. *Settles: T-4188.*
61. **SE-auto.** Tap a button on a widget, at Small and at Medium. See: the button's code runs; write the iOS version and whether PyWidget came to the front. *Settles: T-4556.*
62. **SE-auto.** Under When tapped choose each action in turn, then tap the widget. See: each does what it names; a bad link and an unknown choice fall back to opening the widget's code. *Settles: T-4552, T-4557.*
63. **person.** Under When tapped switch between choices in light and in dark. See: the placed widget changes at once. *Settles: T-4557.*
64. **person.** Place Weather and Site status. See: each draws live data from the web, not an error. *Settles: T-4203, T-4189.*
65. **SE-auto.** Run a script that calls a web service with a request body and a picture download, and the same call with Python's own urllib. See: both draw. *Settles: T-4189, T-4203.*
66. **SE-auto.** Time the device test for the time reserve: a call cut off by its budget. See: the time from the timeout to "finished" is logged. *Settles: T-3554.*
67. **SE-auto.** Allow Location when asked, then set it to Never in iOS Settings, then back to While Using. See: Distance shows a distance, then says location is off in plain words, then shows a distance again. *Settles: T-4188, #422 C12.*
68. **SE-auto.** Turn Motion and Fitness off in iOS Settings, then back on. See: Steps says Motion is off, then shows a count. *Settles: T-4188, #422 C13.*
69. **person.** Open PyWidget with Location allowed and do not tap Refresh. See: does a place show? Write the answer either way. *Settles: T-4188, #422 C14.*
70. **person.** When Steps first asks, look at the prompt; walk a few hundred steps. See: the Motion and Fitness prompt appears once and today's count rises. *Settles: T-4188, #422 C11.*

### Lock Screen

71. **person.** Add a ready-made widget with a refresh button to the Lock Screen as a rectangle. Unlock the phone and tap it. See: it runs once; Activity has one new row. *Settles: T-4433, T-4435.*
72. **person.** Lock the phone and tap the same button. See: write what happens (it asks to unlock, runs, or does nothing). *Settles: T-4433.*
73. **person.** Look at the widget right after a tap. See: write what it shows before the new drawing arrives (the pending look). *Settles: T-4433.*
74. **person.** Compare the refresh glyph on the Lock Screen with the Home Screen's. See: the same shape and size in plain and accented colours. *Settles: T-4435.*

### Pages

75. **person.** In a project that has a Page, open the Page from the app, in light and in dark. See: it opens full screen. *Settles: T-4478.*
76. **person.** In Shortcuts use PyWidget's Open action on that Page. See: the Page opens full screen. *Settles: T-4478.*
77. **SE-auto.** Tap a control on the Page. See: it runs its Python and answers; the placed widget matches the Page within one refresh. *Settles: T-4478.*
78. **SE-auto.** Tap the widget's refresh button and a Page control at about the same time. See: both finish, the Page's answer waits for the refresh. *Settles: T-4478.*

### Settings and Pro

79. **person.** Open Settings, in light and in dark. See: it matches the design: spacing, rows, words. *Settles: T-4190.*
80. **person.** Settings, Pro screen on Wi-Fi. See: the approved words and the price, and no "You're offline"; the last row reads "Edit with AI, using your own Anthropic key". *Settles: T-4190, #422 A6.*
81. **person.** Buy Pro with a TestFlight sandbox account. See: Apple's payment sheet works; Habit tracker's code and the Builder open, the Animation component unlocks, and Edit with AI turns on. *Settles: T-4190.*
82. **person.** On a second phone or after a reinstall, tap Restore. See: Pro comes back. *Settles: T-4190.*
83. **person.** Optional: with a child account, tap Buy. See: "Waiting for approval", and Pro stays locked. *Settles: T-4190.*
84. **SE-auto.** Settings, Acknowledgements. See: every bundled package is listed. *Settles: T-4190.*
85. **person.** After a real success in the app, look for the rating request. See: it appears once, not again. *Settles: T-4190.*

### Test widgets (internal builds only)

Six of the seven are in build 15. The seventh, Page and project, is not built.

86. **SE-auto.** Gallery, Test widgets <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>. See: six widgets named "Test: ...", all free, none with a Pro tag. *Settles: T-5796.*
87. **SE-auto.** Test: Permissions, Large. See: ten lines; the top line counts pass, fail and not here; the Time zone line names your zone; with Location allowed, a fix "yes, within ... m". *Settles: T-5658, T-5796, #422 C12, #422 C15.*
88. **SE-auto.** Tap Send test. See: one notification arrives in about 10 seconds, once. *Settles: T-5658, T-4188.*
89. **SE-auto.** Test: Taps and buttons, Medium. Tap +1 three times and flip On/Off. See: the count rises by one each time within about 2 seconds without PyWidget opening; On/Off flips once a tap. *Settles: T-5659.*
90. **SE-auto.** Same widget: refresh, then Activity. See: the age line moves; Activity lists as many tap rows as taps. *Settles: T-5659.*
91. **person.** Same widget as a Lock Screen rectangle. See: +1 counts there too. *Settles: T-5659.*
92. **SE-auto.** Test: Libraries, Large. See: every line is a pass or "not here" with its reason; add the tiny test library in Settings, Packages and refresh: its line shows "answers 42". *Settles: T-5661.*
93. **SE-auto.** Test: Builder edge cases, every case in Small, Medium and Large in light, dark and tinted, and at the largest text size. See: no clipped or overlapping text, or a plain message. *Settles: T-5663.*
94. **person.** Look through those screenshots. See: nothing that looks broken. *Settles: T-5663.*

### Animation

95. **person.** Add Test: Animation, Large, at 30 frames a second (set under Frames a Second on its Gallery page). Watch two minutes, tap refresh, watch one more. Record the screen. See: no jump at the loop, no dark cell in the strip, no blank frame, still going after the refresh. *Settles: T-5662, T-5797, T-4286, #444.*
96. **person.** Do the same at 5 and at 60 frames a second. See: say which rates are smooth and which blank. *Settles: T-7015, #444.*
97. **person.** Same widget as a Lock Screen circle, then Circle, Rings and Bars. See: it plays gently and each shape loops without a jump. *Settles: T-5797, #444.*
98. **person.** Restart the phone, then put it in StandBy. See: the animation widget still draws after the restart and in StandBy. *Settles: T-4286.*
99. **person.** Large size, tap Play once. See: a 1.5 second animation starts about half a second after the tap and stops on its last frame. *Settles: T-5797.*
100. **SE-auto.** With no Pro, place a widget made with ui.Animation. See: the Pro card shows. *Settles: T-5829.*
101. **person.** With Pro, place it. See: it loops two minutes with no blank frame and again after a refresh tap. *Settles: T-5829.*
102. **person.** In the Builder add an Animation block, Choose Frames from a video of your own, Make Frames, save and place. See: it loops two minutes with no jump and no blank frame. *Settles: T-5830.*

### Home Screen guide shortcut

Needs iOS 27 and an iPhone with the same screen size as the 17e (17e, 16e, 14, 13, 13 Pro, 12, 12 Pro).

103. **person.** Gallery, Layouts shelf: pick a layout, Get. Open it in Projects, More, Guide pictures, Save to Photos. See: "guide pictures saved to Photos". *Settles: #474.*
104. **person.** Make the two shortcuts as the card says: Next page and Put my wallpaper back. See: each action is found under the name given. *Settles: #474.*
105. **person.** Run Next page, then the Home Screen, then Next page again, then Put my wallpaper back. See: Page 1, then Page 2, then your own wallpaper untouched. *Settles: #474.*

### Builder Button that runs a function

Added 9:35 PM ET 12-08 for T-7471, which build 15 holds (0a6e6978ec). Numbered after the rest so no other step moved. Needs Pro to run without opening PyWidget on iOS 27 and later (Developer mode, Unlock Pro, or a sandbox purchase); on iOS 18 to 26 it is free and the tap opens PyWidget.

106. **person.** In a widget's project, New File, name it `words`, and type `def bump(state, args):` and under it `return None`. Go to the widget's Builder, Edit, add a Button (or open the refresh Button's row), and open its row. See: When pressed lists the ready-made actions first, then Your functions with "in words.py" and `bump()`, and a line saying whether it runs without opening PyWidget (iOS 27 and later) or opens the app to run it; without Pro on iOS 27 or later the row carries a Pro tag and opens the Pro screen. Tap `bump()`. See: it is checked, Undo takes it back, Save keeps it, and the widget's age line moves. *Settles: T-7471.*
107. **SE-auto.** Place that widget on the Home Screen (Edit Widget, choose it) and tap the Button. See: the function runs once (Activity, Developer mode, has one new row for the tap) and the widget draws again; write the iOS version and whether PyWidget came to the front. Then rename `bump` to `bumped` in words.py and open the Builder. See: the Button's layer row is marked and its row says `bump()` is not in this project's code any more. *Settles: T-7471.*

## Which steps settle which line


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Which steps settle which line, scrolls sideways" style="--tw:262px" markdown="1">

| Line | Steps |
|---|---|
| T-3554 | 66 |
| T-4181 | 53-56 |
| T-4182 | 57 |
| T-4183 | 37-42 |
| T-4184 | 34-36 |
| T-4186 | 23-27 |
| T-4187 | 28-29 |
| T-4188 | 47, 49, 60, 67-70, 88 |
| T-4189 | 64-65 |
| T-4190 | 79-85 |
| T-4192 | 30-33 |
| T-4203 | 51, 55, 64-65 |
| T-4286 | 95, 98 |
| T-4433 | 71-73 |
| T-4435 | 54, 71, 74 |
| T-4468 | 13, 43-52 |
| T-4476 | 3, 8-10 |
| T-4477 | 12-20 |
| T-4478 | 45, 50, 75-78 |
| T-4552 | 62 |
| T-4556 | 2, 61 |
| T-4557 | 45, 62-63 |
| T-5658 | 87-88 |
| T-5659 | 89-91 |
| T-5661 | 92 |
| T-5662 | 95 |
| T-5663 | 93-94 |
| T-5796 | 86-87 |
| T-5797 | 95, 97, 99 |
| T-5829 | 100-101 |
| T-5830 | 102 |
| T-5911 | 3-5 |
| T-5912 | 3-4, 6-8, 10-11 |
| T-6669 | 19, 21 |
| T-7015 | 96 |
| T-7447 | 16 (not in this build) |
| T-7448 | 17 |
| T-7462 | 12 (not in this build) |
| T-7471 | 106-107 |
| #422 A1 | 1 |
| #422 A2 | 59 |
| #422 A3 | 39 |
| #422 A4 | 42 |
| #422 A5 | 37 |
| #422 A6 | 80 |
| #422 A7 | 58 |
| #422 A8 | 22 |
| #422 B | 10 |
| #422 C10 | 1 |
| #422 C11 | 70 |
| #422 C12 | 67, 87 |
| #422 C13 | 68 |
| #422 C14 | 69 |
| #422 C15 | 87 |
| #422 D16 | 21 |
| #422 D17 | 19 |
| #444 | 95-97 |
| #474 | 2, 103-105 |

</div>


## Not in build 15

Nineteen lines wait on a phone but build 15 does not carry what they need. Each reason was read from the code or the
board at 8b1c311dea, not assumed.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Not in build 15, scrolls sideways" style="--tw:960px" markdown="1">

| Line | Why build 15 cannot settle it | What would carry it |
|---|---|---|
| T-4185 launcher widgets | Never in any TestFlight build yet: the six launcher widgets are held until the Investors' real-iPhone check (#192), `pywidget/widgets/premade/launcher/catalog.json` says "released": false, and tools/upload.sh refuses any archive that holds them, internal included | A development build with the launcher switch (PYWIDGET_LAUNCHER) on the iPhone SE: tap each slot and read which app comes forward (SE-auto, T-6663 section 5). Or the Investors lift the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> and say so |
| T-5660 Python in the widget test widget, T-4280 and T-4494 run each widget in the widget or the app by size | The widget lane is off in every ordinary and internal build (`Shared/LaneGuard.swift`: on only in a Debug build with PYWIDGET_LANE_FORCED, or the gate build), so every widget runs in the app. T-5660's Normal, Heavy, Slow and Refused modes all expect the widget lane; the Libraries widget's widget column has the same limit (its step is in the checklist with that said) | A lane-on build: the SE with the forced-lane Debug build (SE-auto), or a gate upload |
| T-0703 time zone data inside the widget extension | The probe exists (`Shared/ZoneProbe.swift`) but nothing in the extension calls it, only its tests (Idris's 11-16 review, M1), and the lane that would read it is off | Wire the probe into a Debug build, then run it on the SE (SE-auto) |
| T-4282 real scripts in the widget, T-4536 the <span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">ladder</span> export request, T-3107 reading the phones' real numbers, T-4840 the sensor rows, T-0793 background refresh as it fires on a phone | They are read from Settings, Export measurements, which only the gate-session build draws (`App/Settings/MeasurementExport.swift` is compiled for PYWIDGET_LANE_GATE or Debug; Settings shows the row only there), and the size ladder and memory-overrun widgets are copied into the gate build alone (`scripts/gate_premade.py`). T-4536's own steps say "install a gate build carrying 98b2f14988" | One more upload with the gate switch (`tools/upload.sh --internal --upload --gate-session <setting>`, the setting `pywidget/ios/scripts/gate_session_build.sh --testflight` names), or the SE running the gate build over several nights: no Investor needed, and the SE's log is the three-day reading |
| T-5664 Page and project test widget | Not built: `pywidget/widgets/testflight/` holds six test widgets, and documents/app/testflight-test-widgets.md says the seventh is still to do | Its build line |
| T-6739 timed screens and outside data on a phone | There is no widget a person can place with several screens and time rules: the Builder cannot yet edit them (T-6732 to T-6738 open), and the only four-display widget is a Simulator test fixture | T-6738 (Day phases from blocks) and T-4673 (transit) |
| T-7042 Test: Animation reports its own numbers | Not built (open build line). T-7015's memory and timer-count numbers wait on it; its frame-rate and refresh numbers come from steps 95 to 97 by recording | T-7042, then a film or an SE run |
| T-7137 refresh routes on a real iPhone | The measurements M1 to M10 need a tap test widget with delay boards (T-6886, open) and probes for geofence, push and the notification extension; the Taps test widget times a tap only roughly | T-6886. Then the SE for tap timing, warm-up cost and the background reload budget; a person for geofence (moving) and push |
| T-0044 and T-5462 marketplace Python in a web view | A separate spike app (`pywidget/ios/spikes/T-0044-webview`), not part of PyWidget builds, held after 1.0 (Ines 11-24, T-5788) | The SE: memory under the real limit and whether the page runs in the background (T-6663 section 5) |
| T-4191 VoiceOver and large text on every screen, T-0479 the VoiceOver and text size checks | On hold by the Investors' 12-01 ruling (#414 c7311254926): tested much closer to release; a passing Simulator test is enough proof now | The release-time pass. The SE can do the largest text sizes and Apple's accessibility audit; listening to VoiceOver stays with a person |
| T-7274 Edit with AI previews inside the preview sandbox | Open build line: the sandbox is not finished, so its file half has nothing to run on a device yet (the sandbox needs iOS 26 or later) | The line, then an SE run |

</div>


**Parts of lines that are in the checklist, left out of build 15**

- VoiceOver parts: T-4477 (VoiceOver finishes every move), T-4552 (fallback notice read aloud), T-4556 (icon-only button read by
  name), T-4557 (rows read), T-5912 (outside page with VoiceOver). They go with the 12-01 ruling above.
- T-4181: "time and memory inside the widget measured with the gate build" needs the gate build (row above).
- T-4188: "the time zone read inside the widget needs a real iPhone" is T-0703 (row above).
- T-4476: "a newer premade is offered, never applied silently" has nothing to test: a copy keeps the premade it was made from
  and no update offer exists (documents/app/gallery-get.md, "Why built in and frozen").
- T-4556: "a lane widget's button runs without opening PyWidget" on iOS 18 to 26 needs the lane (row above). Step 61 reads
  what a button does in build 15, with the iOS version.
- T-4190: "a test purchase unlocks the editor themes and background refresh" is out of date: every theme is free (#410 C) and
  `pywidget/runtime/pro-flags.json` has no background-refresh row. Step 81 buys Pro and checks what Pro does list: Habit
  tracker's code and the Builder, the Animation component, Edit with AI.
- T-4183: "all twelve premades, all free": the premade catalog lists 19 and Habit tracker carries the one Pro tag.
- T-5658: the "Ask in the app" row is not built; the card says it reads "not built yet", which is expected.
- T-5796: "an App Store build holds none of them" is checked when the app is built, not on a phone
  (`check_tester_pro.py`, documents/app/testflight-test-widgets.md).
- T-5911: T-M5 asks for a check over build 8. The Investors' phones took the move when they went past build 8, so steps 3
  to 5 are the honest version: the build 14 to build 15 update.
- T-4192: the run of a Release build is the phone's own; a development build on the SE would be a Debug build unless the
  SE test asks for Release.

## Already met

- **T-4193, the phone side.** The line asks that a build installed from TestFlight opens to the Gallery and a placed widget
  draws. The Investors have had builds 2 to 14 from TestFlight, and Evan recorded placed widgets drawing on build 10 (iPhone 15,
  iOS 27.2.1): pywidget/docs/research/build10-phone-test-412.md (steps 4, 9, 12, 17) and
  pywidget/docs/research/build10-steps-location-413.md (steps 6 to 8). The line stays open for the What to Test note and the
  store page draft, which are not phone checks.
- **Clauses already seen, kept in the checklist only as a regression look:**
  - T-4476: earlier projects open unchanged, none Missing, an import shows "Code from someone else" (build 10, #412 steps
    2 to 5 and 17, read by Idris 12-01).
  - T-4188: Distance with Location on and off, Steps with Motion on, no blank widget, Test: Permissions' top line "8 pass,
    0 fail, 2 not here" (build 10, #413 steps 3 to 12, read by Pernille 12-01; the zone name failed and was fixed after).
  - T-4552 and T-4557: Open Projects, a web link and Run a function passed on a second tap; the first-tap failures were
    fixed after build 10, so steps 8, 11, 13 and 14 of #412 are asked again (#422 B).
  - T-4189: the app holds no OpenSSL: build 13's archive was checked 12-03 (ops/requests/build13-export-card.md).
  - T-4286: the Home Screen drawing of the fonts: Jeremy on build 11, "30 a second is very smooth" (#325 c7319082271,
    quoted in the T-7015 note). Lock Screen, StandBy and after a restart are still open (steps 97 and 98).

## Looked at, and not a phone check

- T-6256 (take phone proofs out of the gates) and T-6253 (what is left in phase B) are process and planning lines.
- T-4670 (the letter to Apple) waits for a build in the Investors' hands, but asks nothing of a phone.
- T-4281 (where a widget runs) and T-5708 (the add-to-home steps, waiting on #462) are proved on the Simulator.
- 84 other open lines name "the iPhone 17e Simulator" or the iOS 27 Simulator in their Done-when. They are Simulator proofs; no
  phone is needed, and build 15 settles none of them (T-7448's partial gets a free look above, step 17).

## Sources

ops/plans/T-6663-device-tests.md (what the SE can and cannot do); ops/plans/T-4468-phone-check.md and
ops/requests/t4468-premade-pages-phone-card.md (the setup steps); issues #422, #444 and #474; documents/app/testflight-test-widgets.md
(the test widgets); documents/app/builder.md (Setup, Edit, Save, Discard); pywidget/docs/research/build10-*.md (what the Investors
have already shown); log/rulings.md (12-01 #414, 12-07 build 15); tools/upload.sh and pywidget/ios/Shared/LaneGuard.swift (what a
build can carry).
{% endraw %}

</div>
