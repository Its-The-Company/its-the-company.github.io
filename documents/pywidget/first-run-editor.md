---
layout: "default"
title: "UI review: the first run and the editor (where the buttons sit)"
section: "documents"
description: "Where to see it. The look picker on the site, /app/looks/: pick First run or Editor in any of the three looks (Swiss, Risograph, Blueprint), light or dark; the address keeps the choice, so\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/first-run-editor.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 38 · Sat Nov 28</span><span><code>pywidget/docs/design/ui-review/first-run-editor.md</code></span></div><h1>UI review: the first run and the editor (where the buttons sit)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines, 2026-11-28 (T-6068). Part of the UI/UX investigation an Investor asked for on #325
(c7249905259), 10:12 PM ET:
"deliberate and intuitive placement of buttons"; c7249946177),
10:16 PM: add the work to the look picker's mock-ups). **Proposals only.** Paper and Studio
(`creative/approved.md` item 9) stay the app's look, and nothing here changes the app.

**Where to see it.** The look picker on the site, `/app/looks/`: pick *First run* or *Editor* in any of the three
looks (Swiss, Risograph, Blueprint), light or dark; the address keeps the choice, so
`/app/looks/#look=swiss&screen=first-run&mode=light` and `/app/looks/#look=swiss&screen=editor&mode=light` open
them directly (swap `swiss` for `risograph` or `blueprint`, `light` for `dark`). Those live pages now show the **after**. The **before** is the
still sets on the same page (the PNGs Maren drew on 11-26), which did not change: the code keeps both, so the two
can be put side by side.

## The one rule I applied

What a person does most on a screen is the largest control and sits nearest the thumb (the bottom third of the
phone, the left two thirds for a right hand). What they do once, or rarely, sits behind a smaller control. Top
right is the hardest spot to reach one-handed on a 6.1-inch phone, so nothing a person presses many times a minute
belongs there. I ranked each screen's actions from the real app (`pywidget/app-guide-shots/`, `ProjectsView.swift`,
`EditorKeyRow.swift`, `ConsoleEditor.swift`) and from what the app is for, not from what was easiest to draw.

## Screen 1: the first run (Projects with no projects yet)

### What a person does here, most to least

1. Start something, exactly once. On this screen there is nothing to edit or preview yet, so this is the one screen
   where the ways in may be large. But a newcomer cannot yet choose *between methods* ("blocks" or "Python" means
   nothing to them yet); they can choose between *outcomes* (make my own, or try a finished one).
2. Try a finished widget first, to see one on the Home Screen in a minute. For a widget app this is often the real
   first action.
3. Rarely: start from a blank Python file, or import a project they already have.

### Before

Three equal rows, "With blocks", "From the Gallery", "With Python", one under the other, all the same size and
weight; "New in the Gallery" with the Moon card under them. No `+` in the header, so the first screen never shows
where new projects will be started from once the list fills. (The real app today: a `+` and a `...` top right,
three big "New" buttons, and three blue text links in the middle.)

### After

- **One big way in, in the accent: "Start a project. Pick a widget, a page or a script; the Builder opens."** This
  is an Investor's new-project flow (c7249905259): a new project assumes the Builder and asks what the project holds.
  It is the largest thing on the screen and the first row under the title.
- **One quieter way in, on a plain panel: "Try a finished widget. From the Gallery, on your Home Screen in a
  minute."** The same height, but not filled: the eye reads it second.
- **The rare ways as two small pills: "Start from scratch" (Python, in the editor) and "Import a project".** Still on
  the page, one tap each, but a third the height and no panel.
- **A small round `+` top right.** It does nothing the big button does not, but it is the control the Projects page
  keeps once there are projects (an Investor's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>: the ways to make a project hide behind a smaller `+`), so the
  first screen teaches where it lives. Top right is fine for it: it is pressed rarely from then on.
- The title, "No projects yet", "New in the Gallery" and the Moon card stay where they were.

### Why

- Three equal choices ask the newcomer a question they cannot answer; one filled button and one quiet one ask the
  question they can ("make, or try?"). The method is decided inside the Builder, later, by what they pick.
- The old order put "From the Gallery" between the two building methods, so the most likely first action sat in the
  middle of a list about something else.
- The pills keep "from scratch" and "import" one tap away without making them look like equals.

### Ranked changes (most worth doing first)

1. One filled "Start a project" row that opens the Builder's what-does-it-hold choice (the ruling's flow).
2. "Try a finished widget" as the second, quiet row.
3. "Start from scratch" and "Import" as small pills.
4. The `+` top right, matching the Projects page after its own redesign.

### Open

- The app's own line, "Everything you write stays on this device", belongs under "No projects yet". I drew it and
  took it out: in Risograph it fell on the print's pink disc at 1.2:1. It fits once the motif leaves that strip clear,
  or inside the first row's words.
- Whether "Try a finished widget" opens the Gallery tab or a sheet of three ready-made ones is a Gallery question
  (Maren's screen), not decided here.

## Screen 2: the editor, with its console

### What a person does here, most to least

1. Type, and undo a slip. (On a phone, undo is pressed far more than on a Mac.)
2. Run, then read what came out, then fix the line that failed, then run again. This loop is the editor.
3. Switch files; look at the Blocks view.
4. Once per project: add the widget to the Home Screen, rename, share, restart Python, copy the output.

### Before

Run top right in the navigation bar: the most-pressed button, in the hardest corner, 32 pt tall. Undo exists only in
the key row, so only while the keyboard is up. The run's result is a 196 pt card at the bottom with two pills,
"Console" and "Add to Home Screen", side by side, as equals. Nothing for the rare actions; "Add to Home Screen" (once
per project) sits where the eye lands after every run.

### After

- **Run is the biggest control on the screen and sits at the bottom, where the thumb is:** a 48 pt bar across most
  of the width, filled in the accent, with Undo and Redo as two squares at its right. This is the bottom toolbar
  iOS already gives an app, not a new idea.
- **The run's result is a short console drawer just above Run:** the project's console, "Finished", the file, run
  number and time, the same two plain-words lines as before, and the project's name as a link ("Weather console ^")
  that opens the whole console (the real app's Console screen,
  with its output, input and Restart). Reading the result costs no tap; reading all of it costs one.
- **"Add to Home Screen" and the rare actions move behind a small `...` top right,** where Run used to be: Add to
  Home Screen, Rename, Share, Restart Python, Copy output. One tap more for things done once.
- **The console opens and closes** (Evan, #325 c7250265206),
  10:47 PM ET). Open, the drawer is 134 pt: the project's name, the run headed by its file, the last two lines of output and
  the `>>>` prompt (next heading). The header carries a small chevron at its right; a tap on it, or on the header, folds
  the drawer to a 36 pt bar just above Run, and the code gains the room. Folded, the bar still says what the last run
  did ("Finished · run 15 · 2:05 PM"), a chevron up says how to bring it back, and when a run finishes while it is
  folded a small accent badge counts the lines that arrived ("2 new lines"). It never disappears: the thumb always
  has a thing to press. A swipe up on the bar opens it; a swipe down on the drawer folds it. The app remembers
  open or folded per project.
- **The code zooms.** Pinch in the code to grow or shrink the text, the way a photo zooms; and an **Aa** control
  beside the `...` top right opens a stepper (smaller, larger, reset) for people who don't pinch, with the same
  item in the `...` menu. The size is one setting for the editor, kept across projects and relaunches, not per
  file; the console keeps its own. It is a text size, not a view zoom: lines rewrap and the gutter stays put.
- **A small `+` at the end of the file tabs** for a new file (rarely done; small; where the files are).
- The Blocks \| Code control, the file tabs, "Used by" and the code do not move. Switching modes is a deliberate
  choice and its place is learned; it also matches the Builder's control.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: After, scrolls sideways" data-n="1 2 3" style="--tw:219px" markdown="1">

| Open (Swiss, light) | Folded (Swiss, light) | Folded (Swiss, dark) |
|---|---|---|
|  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 2: After, scrolls sideways" data-n="1 2" style="--tw:202px" markdown="1">

| Folded (Risograph, light) | Folded (Blueprint, light) |
|---|---|
|  |  |

</div>


The open state is the picker's live Editor page in all three looks; the folded state is these stills
(`screens.editor_proposed(look, console="closed")`).

### What the console is, and whose

Evan chose (#325 c7250339119),
10:55 PM ET): **the run's output, the answers a person types while a run waits on `input()`, and a `>>>` Python prompt
that runs a line in the project between runs.** Not a full terminal. The first two are the app today
(`ReplBar.swift`); the prompt is T-0518, planned.

And it is **the project's own, never shared across files** (c7250382059),
10:59 PM ET). So the drawer, open, reads top to bottom: its header is the project's name as a link ("Weather console ^") that
opens the full console, the Console \| Preview segment (next heading) and the fold chevron; then each run headed by the file that ran it ("Finished ·
weather.py · run 14 · 2:03 PM"), so a project with `weather.py` and `today.py` shows whose lines are whose; then
the last lines of output (or the `input()` question with its answer field while a run waits); then the `>>>` line,
"a line of Python, run in Weather", where a typed line runs in the project's own Python with its files and the
last run's names in reach, and its answer joins the output above under a `>>>` heading. Switching project switches
the console: output, run count, prompt and its names. A lone file opened outside a project gets a console of its
own, headed by the file's name. The full Console screen is the same three things with the whole output. Folded,
only the bar shows ("Finished · weather.py · run 15", and the new-lines badge); the prompt comes back with the drawer.

### Run leads to a Preview

Evan (#325 c7250404805), 11:01 PM ET):
running a file that makes a widget or a Page should show that widget or Page inside the IDE. T-0192 already plans
the widget Preview (iPhone: a Preview tab in the console sheet; iPad: the right column); a Page preview is a new
step. Drawn here:

- **The drawer has two faces, Console and Preview, and one control between them:** a small segmented control in the
  drawer's header, 26 pt tall, at the right of the project's name. It sits in the bottom third of the phone, just
  above Run, so the thumb that pressed Run moves a centimetre to switch. A swipe left or right across the drawer's
  body does the same, for people who don't aim.
- **Run decides which face comes up.** A run whose file drew a widget or a Page lands on Preview, with the thing it
  drew: the small widget at half size, its name and size, and the run's heading ("Finished · weather.py · run 14").
  A run of a plain script lands on Console. A failed run always lands on Console, on the error.
- **The other face says when it has news.** While Preview is up, a dot on the Console segment means lines arrived;
  while Console is up, a dot on Preview means the widget or Page was redrawn.
- **The project's name opens the full sheet** ("Weather console ^"), which has the same two tabs full-size: the
  whole output and the prompt, or the widget in both sizes and the Page at the phone's width, scrolling. On iPad
  the sheet is the right column (T-0192) and both faces can be open at once.
- **A Page in the drawer** is the Page's top at half scale, the same way the widget is drawn; tapping it opens the
  full Preview. That is the new step; its scale and what a Page with inputs does on tap are open.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Run leads to a Preview, scrolls sideways" data-n="1 2 3" style="--tw:247px" markdown="1">

| Console face (Swiss, light) | Preview face, after a run that drew the widget (Swiss, light) | Preview face (Risograph, dark) |
|---|---|---|
|  |  |  |

</div>


### Why

- Run and Undo are the two things pressed most, so they are the largest and the nearest. Top right to bottom
  centre is the whole length of the phone for the thumb; on every run.
- Reading output and fixing an error is the second loop: the drawer keeps the last result in view without covering
  the code (the old card took 196 pt; the drawer takes 134 with the prompt, 36 folded, and the code gains the rest), and the full console is one
  tap away when the output is long.
- Nothing done once should sit beside something done every minute: "Add to Home Screen" as an equal of "Console"
  was the clearest case of that on the whole app.
- Undo outside the keyboard matters because the keyboard is often down when a person spots a mistake while reading
  the output.

### Ranked changes

1. Run to a bottom bar, large.
2. Undo and Redo beside it.
3. The result as a drawer above Run that folds to a bar and says when new output arrived, with the whole console
   one tap away.
4. The drawer's Preview face, where a run that drew a widget or a Page lands (T-0192 for the widget; the Page is new).
5. Pinch to zoom the code, with the Aa stepper and its menu item.
6. "Add to Home Screen" and the other once-per-project actions behind `...`.
7. The `+` for a new file at the end of the tabs.

### Open

- When the keyboard is up the bottom bar is covered. The real app's key row (indent, brackets, undo, hide keyboard)
  is the bar then; Run would need a place in it (rightmost, beside "hide keyboard") so a person can run without
  dismissing the keyboard. Not drawn.
- A failed run: the drawer's first line would be the error and the line number, with a "Go to line" chip. The screen
  shows only the finished state; a failed state is a second picture, and adding a screen is Maren's call.
- Stop while a run is going: Run becomes Stop in the same place. Not drawn.

## Evidence and what changed in the files

- **Contrast.** The twelve new pages (three looks, light and dark, two screens) drawn in Chromium with the kit's own
  check, every run of text against the pixels behind it: 606 runs, 66 colour pairs, none under 4.5:1 (the lowest
  4.92:1, "Start from scratch" in Swiss light). The first draft had four pairs under (text on Risograph's print);
  those words moved off the print. After the console (the project's own, with its prompt) and the zoom controls went in: the six live editor
  pages, 486 runs, 32 pairs, none under (lowest 4.92:1, "Aa" in Swiss light); the stills on this page, 627 runs, 40
  pairs, none under.
- **Code.** `pywidget/docs/design/new-look/screens.py`: `first_run_proposed`, `editor_proposed` (with its `console="closed"` and `"preview"` states), the helpers under
  the "T-6068" heading, and `PROPOSED`, which `html_pages` reads for the live pages. `first_run` and `editor` are
  unchanged, so the PNG sets and the watercolor, blueprint, risograph and swiss stills draw byte for byte as before
  (checked by rendering the old and new code side by side). The twelve `html/*-first-run.html` and `html/*-editor.html`
  pages were rewritten; the other thirty are untouched.
- **For Maren.** `PROPOSED` is the one shared line another investigator adds their screen to. Nothing in
  `kit.py`, the look files, the picker or the tests changed.
- **Not done, on purpose.** No change to the app, the approved look, the picker's screen list or any other screen.
{% endraw %}

</div>
