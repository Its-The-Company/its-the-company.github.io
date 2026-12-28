---
layout: "default"
title: "How a Page&#x27;s Python runs (T-12385, part of the Pages plan)"
section: "documents"
description: "What it costs. I timed only the Python part, on the Mac, through the app&#x27;s own runner, for four small Pages. &quot;Kept loaded&quot; is a trial of the way I recommend in section 3."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/how-a-page-runs.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 63 · Wed Dec 23</span><span><code>pywidget/docs/design/pages-plan/how-a-page-runs.md</code></span></div><h1>How a Page's Python runs (T-12385, part of the Pages plan)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-23. A plan only: building Pages stays paused (an Investor, #503 c7997260444). Nothing here is built, and the names in the "proposed" samples are drafts.

**In short**

- Today every tap starts the person's file again from the top, runs one function, and draws the whole Page again. That suits a counter or a form with buttons. It doesn't suit typing, a clock, a game, or a file that loads a lot first.
- I recommend a mix. **PyWidget itself handles** typing, scrolling, moving between Pages and sheets, with no Python. **Python is called when something happens**, and **the Page's file stays loaded while the Page is open**, so it isn't started again each time.
- Between two events the Page holds nothing up: widgets refresh in the gaps, as they do now.
- What a Page must not lose goes in its `state`. PyWidget can then drop the loaded file at any time (a stuck function, low memory) and carry on from the state.
- **A Page can have several screens, with Back** (section 5). They share one file and one `state`, and Back needs no Python.
- **Test in the Builder can run on a copy of the project** (section 6), so a test leaves the project's files alone. Web requests and notifications in a test are real, and the screen must say so.
- Not known: how long any of this takes on an iPhone. I found no time for a Page's tap in the repository, from an iPhone or the Simulator. Section 4 has the test that finds out before we build.

## 1. What happens today


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What happens today, scrolls sideways" style="--tw:589px" markdown="1">

| Question | Answer |
| --- | --- |
| When does the Python start? | When the Page opens, and again at every tap of one of its buttons. Also when Edit with AI closes over it. |
| What does each start do? | Clears what the last run left, runs the whole file from its first line, calls the button's function, then draws the whole Page. |
| What is kept between taps? | Only `state`: a dictionary of plain values (text, numbers, lists). Variables, loaded files and open connections are gone. |
| What is kept after the Page closes? | Nothing, unless the code saves a file. The next opening starts with an empty state. |
| Two quick taps? | They are taken in order, one at a time. |
| How long may a tap run? | 30 seconds, then it is stopped. It may wait up to 30 more for its turn. |
| Can the person stop it? | No. A Page has no Stop, and closing it doesn't stop its run: the run goes on to its end, or to the 30 seconds. |
| Going to the Home Screen meanwhile? | iOS pauses the app, so the run waits until the person is back (T-11903, not built). |
| Another Page of the same project? | It replaces this one, with an empty state. There is no Back, and nothing can be handed to it. |

</div>


**What it costs.** I timed only the Python part, on the Mac, through the app's own runner, for four small Pages. "Kept loaded" is a trial of the way I recommend in section 3.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. What happens today, scrolls sideways" style="--tw:704px" markdown="1">

| Page | Today: started again at each tap | File kept loaded |
| --- | --- | --- |
| A counter and a button | 2.6 to 6.5 ms | 0.07 to 0.2 ms |
| A game board, 200 squares | 5.1 to 9.7 ms | 1.8 to 3.6 ms |
| A list of 200 rows, each with a button | 20 to 28 ms | 15 to 27 ms |
| A file that first reads 50,000 lines of data | 25 to 39 ms | 0.08 to 0.23 ms |

</div>


So starting again costs little by itself. What costs is **loading things again** (last row) and **drawing a big Page again** (third row), and keeping the file loaded only cures the first.

<details><summary>Technical detail</summary>

- Checked in the code: `ProjectPage.swift` (`open`, `tap`, `drain`, `run`, `land`), `PyBridge.swift` (`enqueueBackground`, `makeBusyTimer`, `scriptLoop`, `doRun`), `runner.py` (`_reset`, `_prepare`, `run`), `widget_tree.py` (`_emit_page`), `BridgeLimits.swift` (`pageBudgetSeconds` 30, `maxWidgetTreeBytes` 512 KiB). It agrees with `documents/app/pages.md` and the bridge contract's "Page run". That page doesn't say plainly that closing a Page leaves its run going.
- `_reset` removes the project's own modules and keeps Python's and PyWidget's. So `import json` is quick on the second tap, and `import helper` is read again.
- After each good run Swift also stores the drawing for the Projects card (`previews.keep`), and after the last waiting tap it checks whether the project's files must go to its widgets (`sendSavedFiles`). Both are fine for a tap and wrong for something that runs every second.
- The Mac figures: five runs of a probe on 2026-12-23, Python 3.15.0, the Mac busy (load about 25); each cell is the lowest and highest of the five medians (20 to 100 taps each). They leave out the queue, passing the drawing to Swift, reading it and SwiftUI's own drawing. The "kept loaded" column calls the function and makes the drawing without a run's bookkeeping (the request, the records, the stop checks), so a built version would be somewhat slower than it shows. The probe is not in the repository. **They are not iPhone times.**
- A list of 200 rows is 54 KB of the 512 KiB a drawing may be, so about 1,900 such rows is the ceiling today.
- What the repository does record, none of it about a Page: Python started in 11 to 13 ms and a tiny script took 13 to 14 ms in the first test app on the Simulator ([`pywidget/docs/research/L3-runtime-spike.md`](l3-runtime-spike.html), section 3); a Dice tap's run took 60 to 79 ms on the phone against 31 to 40 ms on the Simulator (`documents/app/widget-python.md`).

</details>

## 2. What people will want that a start per tap can't do


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. What people will want that a start per tap can&#x27;t do, scrolls sideways" style="--tw:895px" markdown="1">

| Want | Why today's way falls short | What it needs |
| --- | --- | --- |
| **Typing** | There is no text field on a Page, a switch is drawn but can't be tapped, and Python's own questions (`pywidget.prompts`) are refused there. | A field PyWidget draws and fills itself. Python hears the text on Done, or after a pause in typing. Never one run for each letter. |
| **Clocks, live prices** | Nothing runs unless someone taps. | A countdown needs no Python: `ui.Text.timer` counts by itself. Anything else needs "call this function every so many seconds". |
| **Games** | Turn-based games work now. A falling block or a moving ball doesn't. | A regular tick for slow games. Smooth motion needs PyWidget to move the pieces between ticks; that is later work. |
| **Long work with progress** | Nothing shows until the function returns, and it is stopped at 30 seconds. | Progress shown while it runs, a Stop button, and a longer limit when the code asks for one. |
| **Photos, camera, sound** | PyWidget has no camera or sound part for Python yet, on any screen. A function that waited for a photo would hold up everything else. | PyWidget opens the camera or picker, and calls Python once with the finished file. It plays a sound file itself. |
| **Location as it changes** | A running feed ends with its run. | Each new reading arrives as an event, while the Page is open. |
| **Remembering** | The state is lost on closing. | PyWidget saves the state after each event and hands it back. |
| **More than one screen** | Another Page replaces this one and starts empty. | Screens inside the Page, with Back, each handed a value ("show recipe 12"). See section 5. |
| **Big data, or a game's own objects** | Only plain values survive a tap, so all else is made again. | The file kept loaded while the Page is open. |

</div>


## 3. Three ways to run it

One fact shapes all three. **PyWidget has one Python, and it does one thing at a time.** Widgets that need the app, the editor's Run, Shortcuts and Pages take turns in one queue. iOS doesn't let an app start a second program, and a second Python inside the app would cost memory and wouldn't be safe with every package. So the question is how long a Page holds its turn.

### Way A: start again at each event (today, extended)

PyWidget handles typing and moving between Pages. Every event still starts the file from the top.

```python
import pywidget_ui as ui

page = ui.Page(title="Water")

@page.action("add")
def add(state, args):
    state["glasses"] = state.get("glasses", 0) + 1
    return state

@page.render
def draw(ctx):
    return ui.VStack(ui.Text("%d glasses" % ctx.state.get("glasses", 0)), ui.Button("add", "Add"))
```


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Way A: start again at each event (today, extended), scrolls sideways" style="--tw:463px" markdown="1">

| | |
| --- | --- |
| Queue and widgets | As now: one short turn for each event. |
| Memory | Least. The person's own data is let go at the next start. |
| Stuck code | Works today: stopped at 30 seconds, and the last good drawing stays. |
| Slow | Whatever the file loads is loaded at every event, every tick included. |
| Fails | The last good Page stays, dimmed, with the error and its line. |
| Background | Between events nothing is running, so nothing is lost. |
| The catch | A variable set in one tap is gone at the next, with no error. New Python writers will trip on that. |
| Work | Small beyond the new parts: the run exists. |

</div>


### Way B: one run that stays open

The person writes a loop that waits for the next event, as desktop programs do.

```python
for event in page.events():        # proposed, not recommended
    if event.name == "add":
        glasses += 1
    page.show(draw(glasses))
```


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Way B: one run that stays open, scrolls sideways" style="--tw:463px" markdown="1">

| | |
| --- | --- |
| Queue and widgets | **The Page keeps its turn for as long as it is open.** A widget that needs the app waits out its own time limit (5 seconds unless set longer), gives up and keeps its old picture. The editor's Run and Shortcuts wait too. |
| Memory | All that the Page loaded, until it closes. |
| Stuck code | Hard to tell a stuck loop from a waiting one. Stopping it loses everything not saved. |
| Slow | No starting cost. One slow step freezes the loop. |
| Fails | An error ends the loop, so the Page is over until it is opened again. |
| Background | iOS pauses it mid-loop. If iOS closes the app, all is lost. |
| Work | Large, with a change to how Python is shared. |

</div>


It could lend out its turn while it waits, but other code would then run in the middle of the person's loop, on the only thread we can safely stop. I would not build that.

### Way C: the file stays loaded, and each event is a short turn (recommended)

The file runs once, when the Page opens. PyWidget then keeps what it made. Each event calls one function, draws, and gives the turn back.

```python
import csv
import pywidget_ui as ui

page = ui.Page(title="Birds")
with open("birds.csv") as f:       # once, when the Page opens
    BIRDS = [row[0] for row in csv.reader(f)]

@page.action("search")             # after a pause in typing; the field is state["word"]
def search(state, args):
    state["found"] = [b for b in BIRDS if state["word"].lower() in b.lower()][:50]
    return state

@page.every(60)                    # proposed: each minute, while the Page is on screen
def tick(state):
    state["minutes"] = state.get("minutes", 0) + 1
    return state

@page.render
def draw(ctx):
    return ui.VStack(ui.TextField("word", "Bird", changed="search"),        # proposed
                     ui.Text("Open for %d min" % ctx.state.get("minutes", 0)),
                     *[ui.Text(b) for b in ctx.state.get("found", [])])
```


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Way C: the file stays loaded, and each event is a short turn (recommended), scrolls sideways" style="--tw:463px" markdown="1">

| | |
| --- | --- |
| Queue and widgets | One short turn for each event, as now. A widget refresh goes in between, and the Page is put back afterwards. |
| Memory | What the Page loaded stays while it is open. PyWidget lets it go on closing, or when iOS says memory is low. |
| Stuck code | Stopped as today. The loaded file is then dropped, since it may be half changed, and the next tap starts it afresh from the last good state. |
| Slow | Typing, scrolling and Back stay smooth, because PyWidget does them. A tick that is still busy is skipped, never stacked up. |
| Fails | As today: the last good Page, dimmed, with the error and its line. |
| Background | Ticks stop. A function already running needs iOS's extra time (T-11903). If iOS closes the app, the saved state brings the Page back. |
| The catch | A variable now lasts while the Page is open, but not for good. The rule to teach: *what must last goes in `state`*. |
| Work | Medium: the runner, the bridge contract and the Page's screen all change. |

</div>


A and C are written the same way. So if the test in section 4 goes badly, we can fall back to A for some or all Pages without changing anyone's code, except code that relied on a variable lasting.

<details><summary>Technical detail</summary>

- **How C keeps the file.** At the end of an event the runner sets aside the Page's `__main__`, the project's own modules, `sys.path` and the working folder; the next run's `_reset` then works as ever. Before the next event it resets, puts those back and calls the function. I tried this on the Mac through the real runner: 100 taps with another script run after every ten, and the Page's variable counted all 100 (today's way: 1). Putting back took about 0.01 ms.
- **What it can't undo.** A change another script makes to Python's own modules stays until the app quits. That is so today (contract section 6, "Kept"). Threads the Page starts and leaves running are not supported between events; ticks replace them.
- **Contract changes.** Section 6 says "Every `run` starts with a reset"; C adds page-open, page-event and page-close beside `page`, and a record for progress. A `page` run sends exactly one drawing now. ADR-007 section 4.2 needs a dated line.
- **Turns.** A pass of widget refreshes stands aside for the editor's Run (`appRunPending`) but not for a Page (`WidgetWriter.refresh`), so a tap can wait behind a widget's run. An open Page's events should go first, as the editor's Run does. A widget run queued behind a Page's long one uses up its own time waiting and ends `busy`; the app's own passes should hold back and run afterwards.
- **Widgets that run in the widget** are in another process and are not affected by any of the three ways.
- **Why not a second interpreter.** Python 3.15 can make them, but compiled packages must each support it, only the main one can be stopped by our Stop, and each has its own memory. No phone figure exists for that.
- **numpy** came into 1.0 after this was written (T-12843, 2026-12-26), so no example here leans on it; the other compiled packages aren't in 1.0 (`documents/app/import-errors.md`). It makes C matter more: nobody wants numpy set up at every tap. Its import time on an iPhone isn't measured yet (T-13390).

</details>

## 4. What I recommend

### First version

1. **Way C**, with PyWidget handling typing, switches, scrolling, sheets and Back by itself.
2. **Events:** a tap; a field finished, or paused in typing; a switch changed; a photo picked; a tick, only while the Page is on screen.
3. **Long work:** a function can say it is long. The Page then shows its progress and a **Stop** button. Closing the Page in the middle asks first, then stops it. An ordinary event still runs to its end after closing, as today, so the files it saves reach the widgets.
4. **State saved** after each event, outside the project's files, so that saving it doesn't redraw a widget each time. Whether a Page opens where it was left is question 1.
5. **Screens inside a Page**, each handed a value, with Back. Another Page of the project opens over this one, also with Back (section 5).
6. **Test in the Builder on a copy** of the project, with words that say what is real (section 6).

### Later

- Handing a value to another Page, or from a widget's tap.
- Smooth action games: a drawing surface where PyWidget moves the pieces between ticks.
- Live location and motion as events, camera inside the Page itself, recording sound.
- Questions as sheets from inside a function (`pywidget.prompts`): they hold the turn while the sheet is up.
- Anything that goes on after the person leaves the app.

### Limits I would keep, and why

Pages are looser than widgets ("Pages should be able to run pretty much any code", an Investor, 2 December, #325 c7362247964). None of these is about what the code may do. Each protects the phone or the rest of the app.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Limits I would keep, and why, scrolls sideways" style="--tw:640px" markdown="1">

| Limit | Why |
| --- | --- |
| One function at a time | There is one Python. |
| 30 seconds for an ordinary event, more when marked long | A mistake must not hold up every widget. |
| A long function runs only with Stop on screen | A person must always have a way out. |
| Ticks stop when the Page isn't on screen, and late ones are skipped | Battery; and otherwise a slow Page falls further and further behind. |
| A fastest tick, set by the test | I won't pick a number before the phone has. |
| 512 KiB for one drawing | It keeps one Page from filling the channel to the app. A list that only sends the rows near the screen would <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span> this in practice. |
| The loaded file can be dropped at any time | It is how we survive low memory and stuck code. |

</div>


### The small test, before any building

One throwaway build on the company's iPhone, never merged. It needs the pause lifted for that one test, or the Investors' word that a test isn't building.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: The small test, before any building, scrolls sideways" data-n="1" style="--tw:680px" markdown="1">

| # | What to try | It passes when |
| --- | --- | --- |
| 1 | 50 taps on each of section 1's four Pages, ways A and C, from touch to new drawing, split into waiting, Python, handing over, drawing | We have the times. Target: under 0.1 s for the counter and the board. |
| 2 | Type a sentence quickly into a field that searches 50,000 lines | No letter is lost or late, and only the newest text is searched. |
| 3 | Ticks at 1, 5 and 10 a second for five minutes on the board | Few are skipped, memory stays level, and the phone doesn't get hot. This sets the fastest tick. |
| 4 | A widget that runs in the app refreshes while the Page ticks | The widget gets its new picture and the Page keeps its variables. |
| 5 | A function that never ends, in Python and inside a compiled call | Stop answers, and the next tap works. The second may still need the app to be quit, as today; then the Page says so. |
| 6 | Go to the Home Screen in the middle of a function; then have iOS close the app | The Page returns with its last good state. |
| 7 | Load a large file, then a low-memory warning | The file is dropped, the next tap loads it again, and nothing on screen is lost. |
| 8 | Open a row's screen from the 200-row list, delete it, go back; 20 times | The screen slides in without a wait, and the row is gone by the time the list shows. |

</div>


If A is fast enough on the phone in test 1 and test 4 or 7 fails for C, build A first. If tests 2 and 3 fail for both, the plan for typing and ticks changes, not only the code.

### Not known

- Every iPhone time for a Page, and how much memory the app may use there (ADR-007 section 6 says it is unmeasured).
- How long SwiftUI takes to draw a big Page again. On the Mac, Python's share of a 200-row list was 15 to 28 ms; the drawing comes on top.
- How much extra time iOS gives a running function after the person leaves. iOS decides.

## 5. Screens, other Pages and Back

**Screens come inside one Page, each handed a value.** The [joined plan](pages-plan.html) builds them right after the first version (its question 1), so "the first version" in this section means the first version of screens. A button that opens *another* Page of the project stays, and gains Back; handing that Page a value comes later. This settles the point Maren left open in [pieces-and-builder.md](pieces-and-builder.html), section 5. I agree with her split.

Screens come first because they are what people need: a list, and the one thing they tapped. "Session" means nothing by itself, so it shouldn't be a Page in the project's list, and a second file would have to load the same data again.

```python
import json
import pywidget_ui as ui

page = ui.Page(title="Practice")

def load():
    with open("sessions.json") as f:
        return json.load(f)                  # {"12": {"title": "Scales in G", "note": ""}, ...}

def save(sessions):
    with open("sessions.json", "w") as f:
        json.dump(sessions, f)

@page.render                                 # the first screen
def draw(ctx):
    return ui.VStack(*[ui.Button(ui.Open.screen("session", key), s["title"], name="open")   # proposed
                       for key, s in load().items()])

@page.screen("session", title="Session")     # proposed: a second screen, handed the key
def session(ctx, key):
    s = load()[key]
    return ui.VStack(ui.Text(s["title"]),
                     ui.TextField("note", "Note", value=s["note"], done="keep", args={"key": key}),  # proposed
                     ui.Button("delete", "Delete session", args={"key": key}))

@page.action("keep")
def keep(state, args):
    sessions = load()
    sessions[args["key"]]["note"] = state["note"]
    save(sessions)
    return state

@page.action("delete")
def delete(state, args):
    sessions = load()
    del sessions[args["key"]]
    save(sessions)
    page.back()                              # proposed: go back once this function has ended well
    return state
```


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 5. Screens, other Pages and Back, scrolls sideways" style="--tw:797px" markdown="1">

| | A screen of the same Page | Another Page of the project |
| --- | --- | --- |
| The file | The same one, already loaded | Its own. **Only the Page in front is kept loaded**; the one behind is let go, to save memory. |
| `state` | One, shared by all the Page's screens | Each Page has its own. The one behind keeps its state. |
| Handed over | One plain value: a text or a number | Nothing in the first version |
| Opening it | One short turn: its function draws it | The file runs from the top, as at any opening |
| Back | No Python. The screen behind is there at once, at the same scroll position. | No Python either: its last picture is there at once. Its file loads again at the next event. |
| If its Python fails | The error shows on that screen, and Back still works | The same |

</div>


Four rules go with it:

- **The screen behind is brought up to date before anyone goes back.** After an event PyWidget draws the front screen, then, in a turn of its own, the one behind it. So a deleted session is normally gone from the list when the person returns.
- **A field on a second screen belongs to that one visit.** It starts from its `value=` each time the screen opens. Otherwise the note typed for one session would show up in the next.
- **Leaving a field finishes it, Back included.** Its function runs once, so a typed note isn't lost.
- **PyWidget remembers which screens are open and what each was handed**, beside the saved state. So it can drop the loaded file and still draw the right screen. If that screen can't be drawn when the Page is opened again (its session is gone), the Page starts at its first screen.

<details><summary>Technical detail</summary>

- Today `ProjectPageModel.go(to:)` swaps the output, file and title in place and opens with no state. That becomes a stack of Pages, each with its drawing and state. Swift owns the stack; the runner is told only what is in front.
- A Page's event gains the screen's name and value, both plain JSON, and answers with that screen's drawing. The 512 KiB limit then counts for each screen, not for the whole Page.
- `page.back()` in a run that then fails does nothing: the person stays on the screen, with the error.
- A tick draws the front screen only.
- Handing a value to another Page needs a rule for what it accepts, since a widget's tap and Shortcuts can open it too. Wrenna's part asks for a widget's tap to pass what was tapped; one design should answer both.

</details>

## 6. Test in the Builder: on a copy

**Yes, Test can run on a copy.** A Page's run is told which file to run and which folder to work in, and everything the Page opens by name is found there. Give it a copy of the project's folder and the real one is left alone.

I tried it on the Mac on 2026-12-23, through the app's own runner. A tap on a copied Page read and changed `sessions.json`, imported its helper file and wrote a new file. All of it landed in the copy. Only a line that named the real folder by its full path reached the real project.

The Builder's Test for widgets (T-10081, written and reviewed, not on main yet) already runs on a copy, but of the *widget's* folder: a file its data functions write in the project is really written. A Page works in the project's folder, so its Test must copy that folder.


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 6. Test in the Builder: on a copy, scrolls sideways" style="--tw:596px" markdown="1">

| | In a Page's Test |
| --- | --- |
| **On the copy** | Every file of the project, with the edits not yet saved. The Page's saved state. |
| **On the copy, if we do one more thing** | `files.documents()` and `files.shared()`. Today both answer with the real folders, whoever asks. In a test they must answer with the copy's. |
| **Doesn't happen** | No file goes to a widget, no widget is redrawn, and the Projects card keeps its picture. Online games and changes to shared data are refused, as in a widget's Test. |
| **Real, and can't be undone** | Web requests. If the Page posts something, it is posted. |
| **Real** | Notifications, the Keychain, the clipboard, and files the person picked from elsewhere (iCloud Drive, another app). |

</div>


The copy is made when Test starts and removed after Stop. A function still running at Stop ends on the copy.

### The words for frame 04

"Your saved sessions don't change" can't stay: PyWidget doesn't know what a person's Page calls its data, and the line says nothing of what is real. I suggest:

> **Testing on a copy. Your project's files stay as they are.**
> Web requests, notifications and saved keys are real.

The first line is true only with the `files.documents()` and `files.shared()` change. Without it, the line must be "Files next to your Page stay as they are."

<details><summary>Technical detail</summary>

- Checked in the code: `ProjectPageModel.run` makes a request with `file` and `cwd` (the project); `runner.py` `_prepare` puts the file's folder first on `sys.path` and goes to `cwd`. So `open("x")`, `Path(__file__).parent` and `import helper` all follow the copy.
- The app already copies a whole project in two places: `AIEditPreview.mirror`, for a preview, and `ProjectCardActions.run`, for Duplicate. T-10081's `BuilderTestCopy` (read at 17deff49f1) clones, which shares the disk blocks, holds the copy until its last run ends, and sweeps leftovers at launch. Its folder counts as the person's own code, so Stop and error lines work there. I'd extend it, not write another.
- A test's model must leave out `sendSavedFiles` and `previews.keep`, which `ProjectPageModel.run` calls today.
- `BuilderTestGate` (same branch) refuses Game Center calls and writes to shared boxes. It knows a tap's run by its file being in the copy, so a Page's run is covered once its copy sits in the same place.
- `FilesCall`'s `SystemFiles` is given its Documents folder and App Group when it is made, so a test can have one of its own whose roots are the copy's. A Page that reads *another* project's files then won't find them in a test.
- **Notifications in a test can replace or cancel the real ones**, because both run under one name. Giving a test its own name would keep them apart and let Stop remove them. Worth doing, but the words above don't need it.

</details>
{% endraw %}

</div>
