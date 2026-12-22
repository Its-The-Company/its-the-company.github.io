---
layout: "default"
title: "Looks still owed on built work (2026-12-22)"
section: "documents"
description: "The task cleanup of 2026-12-22 (an Investor, log/rulings.md 08:25 ET) closed 50 tasks whose code, tests and pages are on main and whose only open part was a look on a device. Each look is a row here; one task per\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/owed-looks.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 62 · Tue Dec 22</span><span><code>ops/plans/owed-looks.md</code></span></div><h1>Looks still owed on built work (2026-12-22)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The task cleanup of 2026-12-22 (an Investor, log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md 8:25 AM ET) closed 50 tasks whose code, tests and pages are on main and whose only open part was a look on a device. Each look is a row here; one task per section carries them all, so one session can do a section in one or two UI test runs. A row that fails opens its own [fix] task with what was seen. Mark a row by writing the date and the picture's path in its last column.

## T-11970: What the Builder draws

Where: on the iPhone 17e Simulator, light and dark.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: T-11970: What the Builder draws, scrolls sideways" data-n="5" style="--tw:870px" markdown="1">

| Task | What it is | What is left to see | On main at | Seen |
|---|---|---|---|---|
| T-8244 | Let people set a gauge's value in the Builder | see a gauge added and its value chosen on the iPhone 17e Simulator. | f08667f343 | |
| T-8030 | Pad one edge of a Builder layer | see a row padded on one edge on the iPhone 17e Simulator. | f08667f343 | |
| T-8029 | Show a Builder time in another place's time zone | look at the pictures of BuilderValueZoneSeenUITests (a clock in Tokyo time). | f08667f343 | |
| T-8028 | Turn a Builder layer by an angle from data | see an arrow turned to a bound angle on the iPhone 17e Simulator. | f08667f343 | |
| T-10085 | Show a layer's own options first, smaller | run testTheNotesOptionsAreShorterAndInOrderAtDefaultAndLargestText on the iPhone 17e Simulator and put its card heights in documents/app/builder-canvas.md (measured so far on an iPhone 18 Pro). | 50e21d4211 | |
| T-8550 | Builder look rows from the widget survey | see a to-do row tick and strike through on the iPhone 17e Simulator. Fonts have their own line, T-8763. | 282893f675 | |
| T-8551 | An Image block and motion between redraws | see a picture a data function returns, on the iPhone 17e Simulator. | 282893f675 | |
| T-8787 | Uneven Board tracks and dashed chart lines | see a Board with a wide first column on the iPhone 17e Simulator. | 282893f675 | |
| T-8788 | Calendar events and device facts as Builder data | see the next calendar event on a widget on the iPhone 17e Simulator. Reminders stay with T-8746; its calendar part overlaps this and needs a trim. | 282893f675 | |
| T-8790 | Smooth drawn loops and more pattern kinds | see a smooth looping Pattern on the iPhone 17e Simulator. | 282893f675 | |
| T-8413 | Give a Builder Symbol an exact size and weight | see a 15 pt symbol stay in its circle at the largest text size on the iPhone 17e Simulator. | f08667f343 | |
| T-8414 | Place and size Builder layers from data | see four tiles placed from data on the iPhone 17e Simulator. Follows (T-11475) replaces its _from rows for new work. | f08667f343 | |
| T-8419 | Give a Builder layer a layout priority | see a row cut its long name before its count on the iPhone 17e Simulator. | f08667f343 | |
| T-8420 | Per-value chart colours and a fixed scale | see a strip of 24 bars in two colours on the iPhone 17e Simulator. | f08667f343 | |
| T-7811 | Add the Builder's look rows | look at the pictures of its UI test, which passed on 12-14. | ede988d26e | |
| T-7107 | Size, place and style layers precisely in the Builder | someone looks at the three pictures on the iPhone 17e. | 2f66f9b8cc | |
| T-7108 | Theme a widget's colours, fonts, shapes and backgrounds | one run on the iPhone 17e; it passed on another iPhone Simulator. | fe64d4545f | |
| T-7410 | Show every widget size on the Builder canvas | someone looks at the pictures on the iPhone 17e. | 4024ac63ee | |

</div>


## T-11971: What a tap, a setting and a screen of the Builder do

Where: on the iPhone 17e Simulator (the two-column layout on an iPad Simulator).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: T-11971: What a tap, a setting and a screen of the Builder do, scrolls sideways" data-n="5" style="--tw:870px" markdown="1">

| Task | What it is | What is left to see | On main at | Seen |
|---|---|---|---|---|
| T-8025 | Start a drawn animation on a tap in the Builder | the UI test on branch T-8025-idris run once: a Builder die rolls on a tap. | b50341fe66 | |
| T-8026 | Let a Builder button wrap a group of layers | tap a drawn die inside a Button on the iPhone 17e Simulator and see it roll. | f08667f343 | |
| T-8027 | Open a link from any Builder layer | tap one list row on the iPhone 17e Simulator and see its address open. | f08667f343 | |
| T-8549 | Fix the widget survey's draw bugs and links | tap a headline on the iPhone 17e Simulator and see its web page open. | 282893f675 | |
| T-8552 | Builder settings, buttons and rules from the survey | see a Button pass a value its function shows, on the iPhone 17e Simulator. | 282893f675 | |
| T-8786 | Taps that change looks and open pages | see a water tally fill on a tap on the iPhone 17e Simulator. | 282893f675 | |
| T-8789 | Typed input and public writes for shared widgets | see a shared list take a typed item on the iPhone 17e Simulator. Real public writes stay with T-8764. | 282893f675 | |
| T-8415 | Hand a Builder data function the person's saved launcher apps | see a list of saved apps follow an edit, in a launcher build on the Simulator. | f08667f343 | |
| T-8417 | More kinds of settings fields for Builder designs | add two places in Setup and see the widget show both, on the iPhone 17e Simulator. | f08667f343 | |
| T-7471 | Let a Builder button run a function of the project | tap a Builder button on the Simulator's Home Screen and see its function's result. Trying it inside the Builder was seen with T-7932. | 766f9768dd | |
| T-7106 | Show a layer's data files and open them | the look on the iPhone 17e. | 9ef2c09d02 | |
| T-7803 | Lay the Builder out in two columns on iPad | run BuilderColumnsUITests once on an iPad Simulator. | 59aae1a64e | |

</div>


## T-11972: Home Screen Designer and Projects

Where: on the iPhone 17e Simulator, light and dark.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: T-11972: Home Screen Designer and Projects, scrolls sideways" style="--tw:1166px" markdown="1">

| Task | What it is | What is left to see | On main at | Seen |
|---|---|---|---|---|
| T-8658 | Size, background and open from the designer's selection | each action on a selected widget seen on the iPhone 17e Simulator, light and dark (frames 09 and 10), and the page-turn delay read. | bb7b45269b | |
| T-8852 | Try a Shortcut tile from the designer | Try it on a Shortcut tile seen on the iPhone 17e Simulator (frame 18). | d595c91423 | |
| T-5911 | Move existing projects to the format 2 manifest | on the iPhone 17e Simulator, a Shortcut and a saved-key widget still work after a project made in the old format is moved. | 068689c4ab | |
| T-5912 | Give each project one ID, checked at every listing | Files' Duplicate, a folder copied in and Replace each show Code from someone else; the outside page in light and with VoiceOver; a restore. | 531f43e862 | |
| T-7785 | Make the theme maker test put the default theme back | the whole unit target run right after it on the same Simulator, green. | 87bf9fbe39 | |
| T-7718 | Keep the layout screen title whole | "Home Screen" whole on its own line under the layout screen's bar on the iPhone 17e Simulator, at the default text size and at Accessibility XL; opened from Projects at the default size, the dock's apps and their names clear of the tab bar. Also seen on the company iPhone SE on 12-22, where the page scrolls to the dock. | see its record | 2026-12-22, as asked: pywidget/docs/evidence/T-7718/iphone-17e-layout-projects-default-light.png and the seven other iphone-17e pictures there |

</div>


## T-11973: Placed widgets: taps, refresh and controls

Where: on the iPhone 17e Simulator with the widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> on, and on iOS 26.0 where a row says so.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: T-11973: Placed widgets: taps, refresh and controls, scrolls sideways" data-n="5" style="--tw:898px" markdown="1">

| Task | What it is | What is left to see | On main at | Seen |
|---|---|---|---|---|
| T-0678 | Make a refresh tap redraw its widget | the refresh tap UI test green on iOS 26.0 and 27.0, as Ines ruled on 12-14. | 724d40eb76 | |
| T-5843 | End the widget process only after widgets draw | one Simulator run with the widget lane on. | 251cfe2ffb | |
| T-3554 | Tidy the time reserve's edge cases and docs | the measured time from the timeout to the finished run. | 0ca25f84f9 | |
| T-7004 | Add chess against the computer, with levels | one run on the iOS 26.0 Simulator and the peak memory. | 16b30adcf3 | |
| T-4435 | Draw the wrapped refresh glyph on both runtimes | a placed widget on two iOS versions, one tap and one run row. | see its record | |
| T-4552 | Route a widget tap by its chosen action | each of the six choices, a bad link and an unknown slot seen on the Simulator. | cb3e0898f8 | |
| T-4556 | Draw buttons as links or intents | seen on iOS 26 and with VoiceOver. | see its record | |
| T-4557 | Build the When tapped setting | each choice seen to change the placed widget, light and dark. | see its record | |
| T-6889 | Let a whole-widget tap run code without opening | one run of the whole-widget tap UI test with the widget lane on. | 251cfe2ffb | |
| T-7148 | Controls that run a person's Python | a Run Python control seen running its function on the iPhone 17e, iOS 18 to 26, and controls.md corrected, which still says nothing is built. | see its record | |

</div>


## T-11974: Test widgets on the company iPhone

Where: on the company's test iPhone (iPhone SE, used since 12-22 8:07 AM).


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: T-11974: Test widgets on the company iPhone, scrolls sideways" data-n="5" style="--tw:898px" markdown="1">

| Task | What it is | What is left to see | On main at | Seen |
|---|---|---|---|---|
| T-5829 | Animate a widget from frames as a Pro view | the loop filmed on the test iPhone. The Pro part is gone; T-10025 removes its marks. | see its record | |
| T-5830 | Pick animation frames or take them from a video | a loop from a person's own video seen playing. | 3bd17d7b17 | |
| T-5658 | Build the permissions test widget | each row seen in each state of Settings, on the test iPhone. Its Ask row in the app is T-6057. | fced0ff4db | |
| T-5660 | Build the Python in the widget test widget | seen in its five modes, and two small review points on python_run.py. | 7e6baafd7a | |
| T-5661 | Build the shipped libraries test widget | both columns seen on the test iPhone, with the rows posted to Jeremy as promised. | 2dd900c52d | |
| T-5662 | Build the animation test widget from the timer method | two minutes with no jump or blank frame, and one refresh tap; T-7015 films the same widget. | 7d2ee86f04 | |

</div>


A row's saved tests and branches are named in ops/board_notes/<its task>.md (T-8025: branch T-8025-idris; T-4435: 4a91f58916 on <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a2/20261123-232140-15736).

Moved elsewhere: the four Invisible background looks (T-8104, T-8106, T-8107, T-8108) to T-8109; the Board of layers (T-8418) to T-9933; Add from the Designer (T-8657) to T-10428; the three CloudKit premades (T-7997) to T-7996; a person's VoiceOver walk of the Gallery's long list (T-10416) to the Investors' TestFlight list, which no session can do for them.
{% endraw %}

</div>
