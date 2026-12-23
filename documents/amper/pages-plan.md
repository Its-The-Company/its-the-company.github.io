---
layout: "default"
title: "Pages: what people make, and how"
section: "documents"
description: "T-12385. Wrenna (this file), with Maren (the pieces and the Builder drawings) and Pernille (how a script runs). Started Wed 2026-12-23. A plan, not code. Building Pages stays paused (Evan, #503 c7751506631, 5:10 PM ET\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/pages-plan.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 63 · Wed Dec 23</span><span><code>pywidget/docs/design/pages-plan.md</code></span></div><h1>Pages: what people make, and how</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12385. Wrenna (this file), with Maren (the pieces and the Builder drawings) and Pernille (how a script runs). Started
Wed 2026-12-23. **A plan, not code. Building Pages stays paused** (Evan, #503 c7751506631, 5:10 PM ET 12-15).
**When** it starts again is card #610), already open with
the Investors. **What** gets built then is this plan; its questions are at the end. Two parts have a page of their own:
[A Page's pieces, and the Builder it is made in](pieces-and-builder.html) (Maren) and
[How a Page's Python runs](how-a-page-runs.html) (Pernille). Where the three differ, this page settles it.

Evan's words (#503 c7997260444, 9:58 AM ET 12-23): Pages are "visual elements that can be run in-app, rather than in a
widget", "allowing their own Python scripts to be run with a UI". The pieces "can be the same or similar to those used
in the Layers for the Widget, although functionality is increased, since Pages are not bound to the restrictions of
widgets."

## Where this stands, in short

- **A Page today is for people who write Python.** Their script can draw most of what a widget can, and answer taps on
  buttons. It can't take a typed word or do anything until it is tapped.
- **The Builder can't make a Page from layers at all.** For everyone who doesn't write Python, that large step comes
  before any new piece (parts 2 and 4).
- **Typing is the piece missing from most examples** (11 of 20). Code that runs without a tap is next (8), then
  switches, sliders and pickers (6). One of the 20 works in full today. With the first version we recommend, 11 would,
  for three large pieces of work. Long lists and screens come right after it: two more large pieces, and 15 (part 1).
- **The Page's Python stays loaded while the Page is open**, and PyWidget does the typing and scrolling itself (part 3).
- **One Builder for widgets and Pages**, not a second one (part 4).
- **Inside the app there is now no plain way to use a Page.** Since T-9428 a tap on a Page's row opens it in the
  Builder. Only a widget's tap, a Control or Shortcuts opens it full screen (part 5).
- **Apple's rules allow Pages a person makes on their own phone, as we read them.** Pages made by other people are the
  risk: Apple's definition of the kind of software added after install names HTML5 and JavaScript, "or another language
  approved by Apple", and Python is not named (part 6).

## 1. What people would make

### What is evidence here, and what is my judgement

**Evidence.** I listed GitHub's public repositories that name Pythonista (the long-standing Python app for iPhone) and
iOS. Its scripts can open their own full screens, so it is the nearest thing to Pages already in people's hands. There
were 296 on 2026-12-23 at 11:51 AM ET. I read the names and descriptions of the first 200 by stars and gave each one
code by hand. Of the 200, 66 are mixed collections or say too little, 41 are parts for other makers, 7 are something
else, and **86 are one named thing a person uses**:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What is evidence here, and what is my judgement, scrolls sideways" data-n="2" style="--tw:534px" markdown="1">

| What it is | Count of 86 | An example |
|---|---|---|
| Talks to one web service | 18 | [bus times](https://github.com/hardikpandya/9292) |
| Game | 10 | [Minesweeper](https://github.com/mevdschee/pythonista-minesweeper) |
| Keeps a person's records | 8 | [a personal dictionary](https://github.com/johnridesabike/WordRoom) |
| Moves or backs up files | 8 | [script backup](https://github.com/ConnerWill/iBackup-Pythonista) |
| Works on text | 7 | [text tools](https://github.com/paultopia/Text-tools-for-ios-pythonista) |
| Widget | 7 | [weather](https://github.com/PyDann/WeatherWidget) |
| Talks to a device | 6 | [a remote for a robot kit](https://github.com/mithrendal/boostanista) |
| Photo tool | 5 | [photo collage](https://github.com/twilsonco/PyPhotoCollage) |
| Saves media from a site | 5 | not one we would make (part 6, 5.2.3) |
| Drawing or 3D | 5 | [particles](https://github.com/slashback/particles) |
| Calculator or timer | 4 | [interval timer](https://github.com/whustedt/Noti) |
| Sound | 2 | [music player](https://github.com/mogira/MP4Pythonista) |
| Reader | 1 | a book reader |

</div>


Every row, with its link and code: `research/inbound/t12385-pythonista/coded.tsv`.

**What this doesn't show.** These are people who publish code, many of them years ago, not our buyers. A description
says what a thing is, not which pieces it needs. So **the kinds of things are evidence; who wants each example, and the
pieces it needs, are my judgement** unless the last column says otherwise.

### Twenty examples

"Today" means the Page as built (`documents/app/pages.md`), **for a person who writes Python** or has Edit with AI
write it. **Yes**: it can be made now. **Partly**: a smaller version works. **No**: the main thing it does can't be
done. I judged this from the docs and the code; none of the 20 was built. **Made from layers in the Builder, the answer
today is No for all 20.**

I checked the column again after Idris read the code (12:02 PM ET). No answer changed: these smaller versions read their
own files, and draw words, buttons and shapes from Python. None leans on the two faults named below.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Twenty examples, scrolls sideways" data-n="1" style="--tw:1547px" markdown="1">

| # | Example | Who wants it, and what they do on it | Today | What is missing | Where the need comes from |
|---|---|---|---|---|---|
| 1 | Packing list | Someone who travels often. Adds things, ticks them off, swipes one away, starts again next trip | Partly: ticks on a list fixed in the code | Missing: typing, editable lists | Judgement. Records: 8 of 86 |
| 2 | Daily journal | Someone who writes a line a day. Picks a day, types, looks back over the month | No | Missing: typing, controls, editable lists, screens | Judgement. Records: 8 of 86 |
| 3 | Plant watering log | Someone with many plants. Picks the plant and the date, types a note, saves; the widget shows what is due | Partly: a "watered today" button for each plant in the code | Missing: typing, controls, editable lists | Judgement. Records: 8 of 86 |
| 4 | TV show ratings | Someone partway through a series. Sets the show, the episode and a rating line; Save redraws the widget | Partly: next and back buttons for a show fixed in the code | Missing: typing, controls | **Evan asked for it** (T-5434, #325 c7065527548). The data source is still open there |
| 5 | Settings for their own widget | Anyone whose widget has a place, a colour or a unit to set | Partly: one button for each choice | Missing: typing, controls | **Evan's words**: a Page can be a "user-friendly widget config tool" (`log/rulings.md`, line 4365), and #306 for premades |
| 6 | Chart of a file | Someone with a spreadsheet from work or a sensor. Picks the file, sees the line, touches a point to read it | Partly: a chart of a file already in the project | Missing: files in and out, touch | A Pythonista review (2 stars): "This app will not produce interactive plots in a separate window" |
| 7 | Next bus or train | A commuter. Types a stop once, then sees the times count down and refresh | Partly: a fixed stop and a Refresh button | Missing: typing, live | Web service: 18 of 86, one of them bus times |
| 8 | Lights and plugs at home | Someone who runs their own home server. Turns things on, dims one, sees the state change | Partly: on and off buttons, state read at each tap | Missing: controls, live | Device: 6 of 86. At least 3 of those 6 use Bluetooth, which scripts can't reach today |
| 9 | Minesweeper | Someone who likes to write small games. Taps squares, with a button that switches to flags | **Yes**, one button for each square; holding to flag and sound would make it better | Missing: none | Game: 10 of 86, this one among them |
| 10 | Falling blocks | The same person, one step on. Pieces fall by themselves; a drag moves them | No | Missing: live, touch, sound from the script | Game: 10 of 86, two of them this game. A review (3 stars) of a moving dot: it "flickers as it moves across the screen" |
| 11 | Flashcards | Someone learning a language. Adds cards, picks a set, turns each card over, sees a score | Partly: a set fixed in the code | Missing: typing, screens | A personal dictionary and a translator are among the 86 |
| 12 | Photo collage | Someone who posts trip photos. Picks three, chooses a layout, saves the result | No | Missing: photo picker, files in and out | Photo tool: 5 of 86, this one among them. The picture library most scripts use (Pillow) doesn't come with the app |
| 13 | Site photo log | A builder or surveyor. Takes a photo, types a note, ticks checks, sends the lot as one file | No | Missing: camera, typing, editable lists, screens, files in and out | A photo report with checklists is among the 86 |
| 14 | Interval timer | A runner. Sees the countdown, hears each change without touching the phone | Partly: the countdown shows, but nothing happens when it ends unless a notification was set | Missing: live, sound from the script | Calculator or timer: 4 of 86, two of them timers |
| 15 | Text cleaner | Someone who writes in several apps. Pastes text, taps a fix, copies it back | Partly: from the clipboard, with no way to edit on the Page | Missing: typing | Text: 7 of 86 |
| 16 | Tile and paint calculator | Someone doing up a room. Types the sizes, sees the answer change as they type | Partly: plus and minus buttons | Missing: typing, live | Calculator or timer: 4 of 86 |
| 17 | Long job with progress | Someone who backs up files with a script. Starts it, watches it, can stop it | Partly: a job under 30 seconds, with no progress shown | Missing: live | Files: 8 of 86 |
| 18 | Pattern maker | Someone who draws with code. Moves sliders, sees the drawing change, saves the picture | Partly: buttons change a number, one drawing at a time | Missing: controls, live, files in and out | Drawing: 5 of 86 |
| 19 | Map of saved places | Someone who collects cafes or climbs. Sees pins, adds one with a name | No: a list of distances only | Missing: map, typing | Judgement |
| 20 | Sound board | Someone running a quiz or a rehearsal. Adds sound files, taps to play, sees what is playing | No | Missing: sound on a tap, files in and out, live | Sound: 2 of 86 |

</div>


**Works today, so not counted as missing:** fetching from the web, notifications, location, steps, calendar and saved
keys, all from a script. **Works, but by hand:** keeping things. A Page starts empty each time it opens, so its code has
to write its own file. Almost every example needs that, so a Page that remembers by itself should come with the first
step.

**Left out on purpose** (charter section 7): budgets and trading, calorie and dose counters, betting pools, and
anything aimed at children under 13. The 86 hold some of these. We don't make them as examples or premades.

### Two faults in Pages as built

Idris found these by reading the code, and I read the same lines. **Neither has been tested yet**, so a test comes before
any fix. They are faults in what is already built, not missing pieces. They are on the board as T-12421, which waits for
the answer on #610):

1. **A picture file in the project draws nothing on a Page.** The Page's screen never tells the drawing code where the
   project's files are. A Flipbook made of picture files has the same gap.
2. **A piece that shows a saved value shows its fallback instead.** The Page's screen never hands over the saved values.
   A script that puts the value into its words itself isn't affected.

One more limit was chosen, not a slip: a Page can't be fed by a project's data functions, as a widget can. Its script
reads files and fetches for itself.

### Which missing piece helps most

Counted by script from the table above.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Which missing piece helps most, scrolls sideways" style="--tw:767px" markdown="1">

| Missing piece | Examples that need it | Which |
|---|---|---|
| **Typing** (a word, a number, a long text) | **11 of 20** | 1, 2, 3, 4, 5, 7, 11, 13, 15, 16, 19 |
| **Live** (code that runs with no tap: every second, as you type, while a job goes on) | 8 | 7, 8, 10, 14, 16, 17, 18, 20 |
| **Controls** (switch, slider, choices, date) | 6 | 2, 3, 4, 5, 8, 18 |
| Files in and out (pick a file, share the result) | 5 | 6, 12, 13, 18, 20 |
| Editable lists (add, tick, swipe away, reorder) | 4 | 1, 2, 3, 13 |
| Screens (go to one and back) | 3 | 2, 11, 13 |
| Touch (drag, swipe, read a point) | 2 | 6, 10 |
| Sound from the script (at a moment the code picks) | 2 | 10, 14 |
| Sound on a tap | 1 | 20 |
| Photo picker | 1 | 12 |
| Camera | 1 | 13 |
| Map | 1 | 19 |

</div>


### The build order, with its cost

Most examples need more than one piece, so I also counted how many work in full after each step. The sizes were checked
by Idris, who read the code. Two were not: step 2 is Pernille's, and the Test on a copy in step 4 is Maren's own estimate.
**They are sizes, not dates.** "Not sized" means nobody has judged it yet.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The build order, with its cost, scrolls sideways" data-n="4" style="--tw:774px" markdown="1">

| Step | What is built | Size | Examples that work in full, once somebody writes their code |
|---|---|---|---|
| 1 | What today's layers lack on a Page: picture files and saved values (the two faults, T-12421), data, and a height | Not sized | 1 |
| 2 | The Page's file stays loaded (part 3) | 1 medium | 1 |
| 3 | **The Builder can make and save a Page from layers** | **1 large** | 1 |
| 4 | **The Page on the Builder's stage**: it fits, it scrolls, and Test runs it on a copy | **1 large**, 1 medium, 2 small | 1 |
| 5 | **Values a person types or sets**, kept by name; then the text field, choice, switch, slider, stepper and date | **1 large**, 1 medium, 5 small | 4 |
| 6 | Live: code that runs while the Page is open | 1 medium | 8 |
| 7 | Files in and out, and the photo picker | 1 medium, 2 small | 10 |
| 8 | Sound on a tap; a question before something is deleted; pull to refresh | 3 small | 11 |
| | ***The first version we recommend ends here*** | **3 large, 5 medium, 12 small** | **11** |
| 9 | **Long lists** that swipe, reorder and open on a tap | **1 large** | 13 |
| 10 | **Screens** inside a Page, with Back, and their dots in the Builder | **1 large**, 1 medium | 15 |
| | ***With long lists and screens*** | **5 large, 6 medium, 12 small** | **15** |
| Later | Sound from the script | Not sized: it needs a new channel | 16 |
| Later | Camera, touch, a map | Camera and map medium, touch not sized | 20 |

</div>


**What this order settles:**

- **For people who don't write Python, steps 3 and 4 come before everything else they would see.** They finish no
  example by themselves, and without them none of the rest reaches the Builder.
- **Typing and controls are one step**, because a field, a switch and a slider all rest on the same rule.
- **Files, photos and sound on a tap move ahead of lists and screens.** Together they finish three examples and need
  nothing large. Lists and screens finish four and need two large pieces.
- **A first version without step 9 still has lists.** A script can draw 200 rows, each with its own buttons, and typing
  lets a person add one. What waits is swiping, reordering and tapping the whole row.
- **Holding the first version back for lists and screens is reasonable too.** Maren and Pernille both had them in it.
  Without files and sound, their list finishes 12 examples for five large pieces. Ours finishes 11 for three, so people
  get Pages sooner and lists next. Question 1 puts both to the Investors.

The Files picker may already open from a Page's script. I found nothing that refuses it, but nobody has tested it, and
the time a person takes to choose counts against the run's 30 seconds as far as I can tell.

## 2. Pieces: what carries over and what is new

In full: [pieces-and-builder.md](pieces-and-builder.html), sections 1 to 3.

**What carries over.** The same code draws a Page and a widget, so **18 of a widget's 19 layers are drawn on a Page
today**. Being drawn isn't the same as working:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 2. Pieces: what carries over and what is new, scrolls sideways" style="--tw:640px" markdown="1">

| | Layers |
|---|---|
| **6 need nothing more** | Text and Symbol (with fixed content), Layers, Row, Column, Line |
| **12 wait for something the Page lacks**: data, saved values, the project's picture files, or a height | Value, Progress bar, Ring gauge, Chart, Board, Shape, Pattern, Space, Image, Flipbook, Button, List |
| **1 goes** | Refresh button. Pulling the Page down does its job |

</div>


What the 12 wait for is step 1 of the build order. Someone who writes the Page in Python can already load numbers in
the script and hand them to a chart; a layer set up in the Builder can't.

- **Colours and themes** carry over.
- **Sizes, refresh times and the Home Screen looks** don't apply. A Page has one shape, the phone's.

**What is new,** in the order of part 1: a text field; choice, switch, slider, stepper, date and time; "update while
open"; opening and sharing a file; a photo picked from the person's library; a sound played on a tap; a question before
something is deleted; pull to refresh. After that, long lists and screens with Back.

**Later:** sound the script starts by itself, the camera and recording sound (each needs a new permission), reading words
aloud, a map, drawing with a finger, and a surface for smooth games.

Here is a finished Page, with everything up to step 10. The bars and the big number are layers a widget has today; the
field, the stepper, the long list and the second screen are new. The practice log and its numbers are made up.





## 3. How a script runs behind a Page

In full: [how-a-page-runs.md](how-a-page-runs.html).

**Today** every tap starts the person's file again from its first line, runs one function and draws the whole Page
again. Only a few plain values are kept between taps. A run has 30 seconds, there is no Stop, and closing the Page
leaves the run going. That suits a counter. It doesn't suit typing, a clock, or a file that loads a lot first.

**Pernille compared three ways:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 3. How a script runs behind a Page, scrolls sideways" data-n="1" style="--tw:680px" markdown="1">

| | How it works | Verdict |
|---|---|---|
| A | Start the file again at each event, as today | The fallback. The person's code is written the same way as for C |
| B | One run that stays open, waiting for events | No. Widgets, Shortcuts and the editor would wait for as long as the Page is open |
| **C** | **The file stays loaded while the Page is open. Each event calls one function and gives the turn back** | **Recommended.** Widgets refresh in between |

</div>


In C, PyWidget does the typing, dragging, scrolling and Back itself, with no Python running. Python is called when
something happens: a tap, a pause in typing, a changed switch, a picked photo, or a tick while the Page is on screen. A
function can say it is long; the Page then shows its progress and a Stop button. PyWidget saves the Page's `state` after
each event, so a Page can remember.

**Does this agree with the order in part 1? Yes, with three effects:**

1. Way C is step 2, because typing, live and screens all use it.
2. Part of "live" comes early. As-you-type (16) comes with the text field, and a plain countdown needs no Python. What
   is left for step 6 is the tick and the progress of long work.
3. Falling blocks (10) can run at a slow tick with buttons. Smooth movement under a finger is later work.

**Screens, other Pages and Back** (her section 5). A **screen** belongs to one Page: the same file, the same state, and
one value handed to it, such as which session. **Another Page** of the project opens over this one. Both get Back, and
Back needs no Python: the picture behind is there at once. Only the Page in front stays loaded. Handing a value to
another Page comes later.

**What we don't know.** Pernille's timings were made on the Mac, with the Mac busy, and cover the Python part only.
**They are not iPhone times**, and we found no iPhone time for a Page's tap anywhere in our records. Her section 4 has a
small test on the company's iPhone that would give them before we build. If C does badly there, we build A for some or
all Pages, and the steps stay in the same order.

## 4. One Builder or a Page mode

In full, with all 18 drawings: [pieces-and-builder.md](pieces-and-builder.html), section 4.

**Way A, the same Builder (recommended).** A Page is one more part in the Builder's picker. Three things differ from a
widget: a wider Add menu, screens where a widget has sizes, and a Test that fills the phone.



**Way B, a Page mode.** The Page fills the screen, its layers become a sheet over it, and pieces are dragged from a tray.




<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 4. One Builder or a Page mode, scrolls sideways" style="--tw:818px" markdown="1">

| | A: the same Builder | B: a Page mode |
|---|---|---|
| Learning it | Nothing new after making a widget | A second way to add, move and test |
| The Page while editing | About 570 points of it, at three quarters size | About 440 at full size with the layers open; about 700 with them down |
| Adding a piece | A tap | A drag to the spot, which feels more direct |
| Trying it | Test fills the phone, Stop comes back | One switch, in place. Better than A |
| Afterwards | One set of screens to keep up | Every later change made and tested twice |

</div>


We recommend A. It is what the <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span> already say (one Builder for widgets, Pages and scripts, 13 December), and the
time is better spent on the pieces. A should borrow B's quick testing: Test opens at once, and Stop comes back to the
same place. A also changes one label on a frame Evan approved on 11 December: dots for a Page's screens take the place
of "Page · scrolls · no sizes".

**What it costs.** A needs **two large pieces, two medium and two small**. B needs all of that and **about two large
more**. Idris sized these from the code, except one of the two mediums: Test on a copy is Maren's own estimate, which he
hasn't sized. The other medium, dots for screens, comes with screens in step 10. So choosing between A and B doesn't save
the large work: **either way, the Builder must first learn to make a Page.** Today it draws a Page at the top, cut off at
its foot, with its buttons doing nothing and its code below (T-9428). It can't scroll it, edit it as layers or save it as
a design. The three-quarters size in the drawing above is new work too.

**What Test may change** (Pernille, her section 6). Test can run on a copy of the project's folder, so the project's own
files stay as they are. Two helpers that hand a script its folders must answer with the copy's for that to be fully true.
**Web requests, notifications and saved keys are still real in a test**, and so are the clipboard and files the person
picked from elsewhere. If a Page posts something while being tested, it is posted. So the Test screen (Maren's frame 04)
says: "Testing on a copy. Your project's files stay as they are. Web requests, notifications and saved keys are real."

## 5. Where a Page opens from

"Built" is what the code does at f7ec293e14, read on 2026-12-23, not tried on a phone.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 5. Where a Page opens from, scrolls sideways" style="--tw:1600px" markdown="1">

| From | Built? | What the person sees | What goes wrong | Recommendation |
|---|---|---|---|---|
| **The project's own screen** | **Partly.** A tap on the Page's row opens the Builder (T-9428). The row's menu also says Open, and it opens the Builder too | The Builder, on that Page | There is no way here to just use the Page | **A play button on the row runs the Page full screen; the row itself still opens the Builder.** One tap to use, one tap to change. Do this first |
| **The Builder and the code editor** | Partly. Both draw the Page; T-7804 (paused) adds its full width and scrolling | A picture of the Page, cut off at its foot in the Builder. Its buttons do nothing | A person can't try what they just made without leaving | The Builder's Test at full size (part 4, frame 04), with Stop to come back |
| **A widget's tap, or a button on it** | **Yes** (T-7067) | PyWidget comes forward with the Page over its project | The Page can't tell what was tapped: the link carries only the Page's name. A Page that is gone shows "Page is gone". Done leaves the person in the project, not on their Home Screen | Keep. **Later, let the tap pass one value** (which plant, which stop), so a widget's row can open its own item |
| **Shortcuts, Siri and Spotlight: Open Page** | **Yes** (T-7067) | A list of the person's Pages by title; the chosen one opens full screen | The Siri phrase opens "a Page", not one by name | Keep. Add the Page's name to the phrase, as scripts have |
| **An icon on the Home Screen** | Through Shortcuts: its Add to Home Screen makes an icon for an Open Page shortcut (from general knowledge, not tested here) | The person's own icon and name; a tap opens the Page | Few people know it can be done | Explain it in the Page's own menu, with the steps. Build nothing that copies a Home Screen (part 6, 2.5.8) |
| **Control Center, the Lock Screen, the Action button** | Partly. A control can open a PyWidget address, so a Page by its address | A button with the control's symbol and title | As I read the code, the person has to know the Page's address | Offer the project's Pages by name when a control is set up. Small, and later |
| **A notification** | No. A tap opens the script that set it | The script's file | A reminder to water a plant should open the plant's Page | Let a script name a Page to open. Useful with examples 3, 7 and 14 |
| **Another Page** | Partly. `ui.Open.page("menu")` puts the other Page in this one's place | The new Page, started empty | No way back, and what was on the first Page is lost | It opens over the first, with Back, and the first keeps its state. Handing it a value comes later (part 3) |
| **The Gallery: our own** | Settings Pages only, inside premades. No premade is a Page by itself | | | **Yes, a few Pages of ours**, inside the app like every premade, each opening as the person's own editable copy |
| **The Gallery: other people's** | No. The plan ([`community-gallery.md`](community-gallery.html)) ships after 1.0 and waits for Apple's written answer (#524, 13 A) | | See part 6 | Keep that order. Blocks only, never someone else's Python |
| **A file someone sends** | Yes, by the project import rules (#368 A) | The project's files, shown and never run, until Make It Mine | A Page draws nothing before that; a blocks-only file may draw a preview (#325 c7312924712) | Keep. Nothing from someone else is offered in Open Page, which is how it works now |

</div>


**Not recommended for the first version:** a tab or <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> of all Pages that looks like a Home Screen or a store (part
6), and a Page that opens when the app starts.

## 6. Apple's rules

**Apple's text** is in quotation marks. Everything else is **our reading**, not Apple's answer and not legal advice.

Sources, all read signed out under the Investors' standing ruling (Commandment 58):

- **App Review Guidelines**, https://developer.apple.com/app-store/review/guidelines/ ("Last Updated: October 16,
  2026"). Our copy was saved 2026-12-19, 5:34 PM ET. Read 2026-12-23.
- **Mini Apps Partner Program**, https://developer.apple.com/programs/mini-apps-partner/. Saved and read 2026-12-23,
  11:53 AM ET.
- **Developer Program License Agreement**,
  https://developer.apple.com/support/terms/apple-developer-program-license-agreement/. Our copy was saved 2026-11-12,
  3:10 AM ET. Read 2026-12-23.

### The rules, one by one


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: The rules, one by one, scrolls sideways" style="--tw:846px" markdown="1">

| Rule | Apple's text | Our reading for Pages |
|---|---|---|
| **2.5.2** | Apps may not "download, install, or execute code which introduces or changes features or functionality of the app, including other apps." | The rule that matters most. A person's own script in their own project is what the app is for, as with the scripts it runs today. A Page fetched from someone else is what the words describe |
| **License Agreement 3.3.1(B)** | "Interpreted code may be downloaded to an Application but only so long as such code" doesn't "change the primary purpose of the Application", doesn't "bypass signing, sandbox, or other security features of the OS" and "does not create a store or storefront for other Applications." | A Page is Python, so interpreted code. No Page may switch on Pro features or reach round the sandbox, and nothing may look like a store of Pages |
| **4.7** | "Apps may offer certain software that is not embedded in the binary, specifically HTML5 and JavaScript mini apps and mini games, streaming games, chatbots, and plug-ins." | "Specifically" reads as a closed list, and Python isn't on it. So a Page by another person, in Python, has no clear place here |
| **Mini Apps page** | "Mini apps are software packages, scripts, or game content that are added after app installation and executed on the device, provided such code is written in HTML5 or JavaScript, or another language approved by Apple." | This is Apple's own term, and it comes with a language rule we don't meet. It is a second reason not to call Pages that. Honest notes to the reviewer matter more than the word |
| **4.7.2** | "Your app may not extend or expose native platform APIs or technologies to the software without prior permission from Apple." | If 4.7 ever covers other people's Pages, they get no camera, location or notifications without Apple's permission |
| **3.2.2(i)** | Not allowed: "Creating an interface for displaying third-party apps, extensions, or plug-ins similar to the App Store or as a general-interest collection." | No shelf of other people's Pages with icons, ratings and prices |
| **4.2** | "Your app should include features, content, and UI that elevate it beyond a repackaged website." | This judges PyWidget, not each Page. Our own Gallery Pages should each do something useful |
| **4.2.6** | "Apps created from a commercialized template or app generation service will be rejected unless they are submitted directly by the provider of the app's content." | About apps sent to the store. We don't offer to turn a Page into an app of its own, and shouldn't say we do |
| **1.2** | Covers apps that let people "create, generate, upload, share" content, and names "AI content creation apps". They need filtering, reporting, blocking and published contact information. | Applies once Pages are shared between people. A Page that stays on its maker's phone is posted to nobody |
| **1.2.1** | Creator content "must not change the core features and functionality of the native app" and is "content within the app itself". | The best fit for Pages made only of our blocks. Not settled: only Apple can say |
| **2.5.14** | Apps must "request explicit user consent and provide a clear visual and/or audible indication when recording", including "any use of the device camera, microphone, screen recordings, or other user inputs." | Before any camera or microphone piece: ask each time a project first uses it, and show a mark the script can't hide |
| **5.1.1(iii)** | "Where possible, use the out-of-process picker or a share sheet rather than requesting full access to protected resources like Photos or Contacts." | Photos come through Apple's own picker, so a Page sees only the pictures the person chose |
| **5.1.2(i)** | "You must clearly disclose where personal data will be shared with third parties, including with third-party AI, and obtain explicit permission before doing so." | Edit with AI on a Page sends the project's text, under the same permission as today. What a person typed into a Page shouldn't be sent unless they say so |
| **2.5.6** | "Apps that browse the web must use the appropriate WebKit framework and WebKit JavaScript." | If a Page ever shows a web page, it is Apple's web view |
| **2.5.8** | "Apps that create alternate desktop/home screen environments will be rejected." | No screen of Page icons that stands in for the Home Screen |
| **3.1.1** | "If you want to unlock features or functionality within your app", "you must use in-app purchase." | No Page sells anything inside the app. Pro stays an Apple purchase |
| **5.2.3** | Apps should not "include the ability to save, convert, or download media from third-party sources" without permission. | 5 of the 86 are downloaders of this kind. We never ship or suggest one |
| **2.3.1(a)** | "All new features, functionality, and product changes must be described with specificity in the Notes for Review". | Our draft notes give Pages one line ("Open Page opens a user's page"). They need a section of their own |

</div>


### What it means for each kind of Page


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: What it means for each kind of Page, scrolls sideways" style="--tw:1124px" markdown="1">

| | A Page a person makes on their phone | A Page from the Gallery | A Page made with AI |
|---|---|---|---|
| **Our reading** | Allowed. Low to medium risk. The code is the person's, and Pythonista is on the store with scripts that open their own screens. Its last update was in April 2023 (our store reading of 2026-10-24), and another app's approval doesn't bind Apple | **Ours, inside the app: allowed**, low risk. **Other people's, in blocks only: not settled.** **Other people's Python: don't** | Allowed as we read it, medium risk. It is the person's project and their request, but by March 2026 Apple had held back updates of some apps whose AI made code that ran inside them (`L6-app-review.md`, section 2, from news reports) |
| **We already have** | Files the person can read and change; one fixed set of phone abilities; a permission question for each | Our premades open as editable copies. An approved plan for reports, blocking, age and review (#524) | The person's own request, each change shown and undoable, code they can open |
| **We would have to add** | A Notes for Review section on Pages, with a sample Page to try. Camera and microphone consent with a visible mark, if we add those pieces | For ours: nothing more. For other people's: **Pages named in the letter to Apple.** The draft (`apple-marketplace-question-draft.md`) asks only about "a widget made with our Builder" | A new Page doesn't run until the person opens it. The store page never says "build apps with AI" |

</div>


### What could change this plan

1. **Apple's answer on shared items.** If it calls block designs code, other people's Pages don't come to the Gallery.
   A person's own Pages and ours aren't touched.
2. **The letter leaves Pages out.** An answer about widgets might not cover a full screen that takes typing. Adding
   Pages now is one paragraph; asking twice costs a second wait. The Investors send it, never the company.
3. **More powerful Pages look more like apps.** Camera, sound and live games are allowed in a person's own Page, but
   they are what a reviewer would question first in a shared one. So shared Pages should keep a shorter list of pieces.
{% endraw %}

</div>
