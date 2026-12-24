---
layout: "default"
title: "Testing a Page inside the Builder"
section: "documents"
description: "Idris, for T-12769, 24 December 2026. A plan: nothing here was built, run or measured. Section 1 is what I read in the code on this branch, not what I saw happen. Sections 2 to 5 are what I propose."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/testing-a-page.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/pages-any/testing-a-page.md</code></span></div><h1>Testing a Page inside the Builder</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, for T-12769, 24 December 2026. A plan: nothing here was built, run or measured. Section 1 is what I read in the
code on this branch, not what I saw happen. Sections 2 to 5 are what I propose.

## In short

- **A Page is tested where it is made.** The Page on the Builder's stage is the real drawing, made from a copy of the
  project. A switch says **Edit** or **Use**. In Edit, a finger chooses and moves layers. In Use, the Page is full size,
  every tap, letter and scroll is the Page's, and its functions run.
- **Using it never changes the project's files.** Some things stay real, and the screen says so: web requests,
  notifications, saved keys, the clipboard, files you pick.
- **After an edit you are still where you were:** same screen, same scroll place, same typed values.
- **Five "Try it with" settings** cover most of what can't be made to happen by hand: Start, Internet, Lists, Date,
  Permissions.
- **A mistake points at its layer and line.** The last good Page stays, dimmed, until it is mended.
- **The designer decides what a reopened Page shows:** as it was left (the default), fresh, or fresh each day. The person
  using it can always choose Start Again.
- **Mend first:** today, just showing a Page's code in the Builder runs the real project, with real requests and files.

Much of the testing exists for widgets. The large missing part is a design for a Page: today the Builder can only show a
Page written in Python.

## 1. What the code has today


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What the code has today, scrolls sideways" style="--tw:837px" markdown="1">

| Part | Today | For a Page |
|---|---|---|
| Test, Stop and the words | Built for widgets, on this branch (T-10081) | Reuse; the copy must hold more |
| No internet, service down | Built, for testing one data function | Reuse |
| Which layer a line of code belongs to | The layers' compiler writes this list | Reuse, once Pages have designs |
| Empty and long data | Built, for a widget's Preview | Reuse for empty lists |
| Showing a Page in the Builder | A 240-point window over the code; no scrolling, dead buttons | Replace |
| A Page made of layers | Not possible; designs are for widgets only | The large missing part |
| Pictures and saved values on a Page | Probably don't draw (T-12421, not tried on a phone) | Mend first |

</div>


**What the 23 December plan got wrong, or is now out of date**

1. It said Test wasn't in the app yet. It is on this branch; its tests passed on 22 December.
2. It missed that showing a Page's code in the Builder runs the real project: files the Page saves are sent on to widgets,
   and the project's picture is replaced.
3. It missed that "Draw Again" drops the last good drawing first, so a failed run leaves nothing to look at.
4. It missed the no-internet and service-down answers.
5. It said a widget's refresh doesn't wait for a Page. After a save, it now does.
6. It kept Test as a place you go into and come back from. I'd switch in place (section 3).

<details><summary>Files and functions</summary>

- **Test:** `ios/App/Builder/BuilderTestCopy.swift` (`make`, `button`, `sweep`); `BuilderCanvasModel.swift` (`startTest`,
  `stopTest`, `testTap`); `BuilderCanvasView.swift` (`BuilderTestWords`, `BuilderTestButton`, `BuilderTestLine`). It
  clones the widget's folder into `builder-test/<id>/`; a data function still runs in the project's own folder.
  `BuilderTestGate.swift` refuses online game calls and shared-box writes for any run in the copy (`RunRequest.ofTest`),
  a Page's too. Tests: `BuilderTestRunTests`, `BuilderTestRunUITests` (iPhone 18 Pro Simulator).
- **Page in the Builder:** `BuilderScriptPart.swift` (`BuilderCodePartModel`, `pageStage`) calls `ProjectPageModel.open()`
  on the project itself; that reaches `sendSavedFiles` and `previews.keep`, and sets `document` to nil.
- **Page model:** `ios/App/Pages/ProjectPage.swift`. `runner`, `previews` and `filesChanged` are passed in, so a test can
  replace them. `land` drops the prints and the time. Nothing opens `Failure.line`.
- **Stage:** `BuilderStage.swift` zooms 100 to 400 percent, never smaller; `flipLook` (light, dark) can be reused.
  `BuilderStagePages.swift`: a sideways swipe on empty stage changes size. `BuilderProducts.swift` makes the starting
  `page.py`.
- **No design for a Page:** `compile_design` in `python/pywidget_builder/compiler.py` builds widgets only;
  `app_manifest.py` 722 to 726 and `ProjectManifestFormat2.swift` 761 to 767 refuse a design for anything else.
- **T-12421:** `PageCanvas` sets neither the project's folder (`treeFolder`) nor `treeState`.
- **Python layer** (T-11691, T-12604): `ui.python_file` takes a Widget only and can't be added in the Builder yet. It
  says its error in its own place, with the line, while other layers still draw: a good model for 2e.
- **T-7804** (paused): the Page on the stage at the phone's width, scrolling, with Run into the console. Tasks 5 and 6
  below take it over.
- **Internet:** `ios/Shared/Bridge/DataTestRequest.swift` (`DataTestGate`); `_net_blocker` in
  `_pywidget_runtime/data_test.py` refuses sockets; `RunRequest.noNetwork` is for previews only.
- **Data and lines:** `BuilderPreview.Face`; `bound.py` `in_state`; `BuilderCompile.Preview.lines`.
- **Date:** the runtime's `_emit_page` reads a date; `RunRequest.page` never sends one.

</details>

## 2. How each thing is tested

S, M and L are sizes beside each other, not days.

**a. Typing (S, once Pages have a text field).** In Use, tap a field and the real keyboard comes up; one joined to an iPad
works too. The Page moves so the field stays in sight, as the finished Page would. In Edit, a tap chooses the field and no
keyboard comes.

**b. Scrolling (part of tasks 5 and 6).** In Use, every finger is the Page's; the stage doesn't zoom or change screens. In
Edit, up and down scrolls the Page, two fingers zoom, a sideways swipe on an empty place changes the screen, and a drag
that starts on the chosen layer moves it.

**c. Other devices and looks (M).** A **Look** menu: this iPhone, small iPhone, large iPhone, iPad; upright or on its side;
light or dark; text up to the largest size. The Page is laid out again at that size. One too big for the screen is drawn
smaller and says so ("iPad, at 45%").


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. How each thing is tested, scrolls sideways" style="--tw:640px" markdown="1">

| Honest on one device | Not honest, and the menu says so |
|---|---|
| What fits, wraps, is cut off or scrolls | Another device's speed and memory |
| Light, dark, larger text | Its exact keyboard and camera space |
| Upright or on its side, by width and height | Really turning it; two apps side by side on iPad |
| The words VoiceOver would read, in order, as a list | How that feels: turn VoiceOver on in Use |

</div>


**d. Slow or no internet (S for none and down, M for slow).** "Internet" has four answers.

- *None* and *Service down* reuse the data function test's answers. No request leaves the phone.
- *Slow* is new: each request waits 3 seconds, then is really sent, and the screen says so. This covers secure web
  addresses however the code asks. A plain `http` address or a direct connection can only be held at its start. The
  Page's own 30-second limit still counts.

**e. A mistake in the code (M).** The last good Page stays, dimmed, under one line: "Add stopped: the list is empty.
Line 12." The layer it came from is outlined, when we know it. Tap the line to land on line 12. Mend it, and **Back to the
Page** returns to the same screen, scroll place and values. The failed tap isn't repeated by itself. A mistake in another
file names that file and opens it.

**f. What is a copy and what is real (M).**


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. How each thing is tested, scrolls sideways" style="--tw:942px" markdown="1">

| On the copy | Real, and said so | Refused |
|---|---|---|
| The project's files, the Page's values, its settings | Web requests, notifications, clipboard | Online game moves |
| The app's Documents and shared folders, after task 3 | Saved keys, picked files, photos, location | Writes to a box shared with other people |

</div>


- `files.documents()` and `files.shared()` answer with the **real** folders today, even in a widget's test. A test needs
  its own pair. I'd start them empty and say so; copying everything could be slow.
- A test's notification can replace or cancel the real one of the same name. Give it a test name, and remove those still
  waiting when the test ends.

**g. What can't be made to happen by hand (M).** One **Try it with** button, five rows. When one is changed, the strip says
so: "No internet, 5,000 rows".


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 2. How each thing is tested, scrolls sideways" style="--tw:723px" markdown="1">

| Row | Choices | Covers |
|---|---|---|
| Start | As new; As I left it; One value set by me | First visit, second visit, a stored value |
| Internet | Real; Slow; None; Service down | Section d |
| Lists | Real; Empty; 5,000 rows | Empty list, long list |
| Date | Now; a day and time | New Year, late evening |
| Permissions | Real; All refused | "No" to "May I use your location?" |

</div>


Honest limits: **Lists** changes lists fed by the Page's data functions, not ones its code builds itself. **Date** changes
the date we hand the Page; code that asks Python for the clock gets the real one. A **memory warning** can't truly be
made. Its useful half, the Page being dropped and loaded again, happens every time with "As I left it".

**h. Seeing what it does (M).** In Use, a strip shows the last event: "add_item, 0.2 s, 1 print". <span title="Can a buyer find it? Yes if the phrase is a store search suggestion or a top-10 app under it has over 100 ratings.">Pull</span> it up for
**Values** (changed ones marked), **Events** (each one's time, and whether it failed) and **Printed**. Every run already
sends back its time and prints; the Page throws them away.

**i. Recording and replaying taps (L): not now.** A recording breaks when a layer moves, and each replay sends real
requests again. Most of the wish is "get me back to that point", which is Start. A cheaper later step is **Keep This as a
Start** (S): name the Page's values now, and choose them again under Start.

## 3. Live in place, or a separate Test?

**I propose live in place, with the switch**, because:

1. A Page is used for minutes, not tapped once. Going in and out for each change would cost people their place.
2. What you edit and what you test are one drawing, so they can't disagree.
3. It keeps the widget test's rule: while the thing is in use, nothing is edited by accident.

The posted "live, on a copy" stays true. What I would **not** promise is Python running all the time while someone edits.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 3. Live in place, or a separate Test?, scrolls sideways" style="--tw:576px" markdown="1">

| | Edit | Use |
|---|---|---|
| Finger | Chooses, moves, scrolls | All the Page's |
| Python runs | Once, after an edit settles | On each event and tick |
| Internet | None; saved samples of the Page's data | As set in "Try it with" |
| Undo | Undoes edits | Off |

</div>


The risk is one finger meaning two things, so Edit and Use must look different at a glance: frame, outlines and strip, not
only a word.

**A Page written in Python** may have no saved samples, and running it at each pause in typing would send real requests.
It redraws on Draw Again or Use; until then the strip says "Before your last change".

**After each edit:**

- *The loaded file* is dropped and loaded again from the copy.
- *Values* are kept and handed to the new drawing. If the Page fails on them, the strip offers **Start as New**.
- *The open screen* is kept, with the value handed to it. If it was deleted, the first screen shows.
- *The scroll place* is kept by the layer at the top of the view, not by distance, so a layer added above moves nothing.

**Undo** takes back edits, never what the Page did in the copy. Only Start as New clears the copy.

**The one queue.** The app runs one piece of Python at a time. Edits close together become one run, ticks stop in Edit,
and in Use a **Stop** button appears when an event takes over a second. A long event still holds up widgets.

**On an iPhone,** Use hides the Builder's panels. A thin bar remains, so the Page is slightly shorter than it will be.

**What would change my mind:** redraws on a phone taking over about half a second, or people in a trial moving layers they
meant to press. Then Use becomes a full-screen Test on the same copy, and little is wasted.

## 4. When someone opens the Page again

**The designer decides, as Evan suggests.** The Page's setting **When opened again** has three choices: **As it was left**
(the default), **Fresh**, and **Fresh each day**, with the hour the day starts.

Each value also has **Remember**, on unless turned off. A shopping list stays; the words in its search box needn't.

**Where it is kept.** By the app, after each event, outside the project's files, under the project's own ID. So it isn't
in the code and never travels with a shared project. Today a Page's values last only while it is open. The open screen
and scroll place are kept for a day only: landing deep in a Page after a month is confusing.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 4. When someone opens the Page again, scrolls sideways" style="--tw:640px" markdown="1">

| The designer changes the Page | What the person sees |
|---|---|
| Renames a field in the Builder | The value stays; the field keeps a hidden ID |
| Renames a field in Python | It starts at its default; the old value is kept, unused |
| Changes its kind, and the value fits (5 to "5") | The value, converted |
| Changes its kind, and it doesn't fit | That one field starts at its default |
| Removes a field | Its value is kept 30 days, in case it comes back |
| The Page fails on the kept values | The error, with **Start Again** beside it |

</div>


**Start Again** is always in the Page's menu. It asks first: "Start again? What this Page remembers is cleared. Files it
saved stay." When values are too large to keep, the Page says so; the limit is still to be set.

## 5. Tasks, in order

The design for a Page (compiler, both readers, layers on a Page) is large and counted in the main plan. Tasks 1 to 5, 7
and 14 don't need it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 5. Tasks, in order, scrolls sideways" data-n="1 3" style="--tw:1052px" markdown="1">

| # | Task | Size | Files | Done when |
|---|---|---|---|---|
| 1 | Show a Page in the Builder from a copy; keep the last good drawing | M | `BuilderTestCopy`, `BuilderScriptPart`, `ProjectPage` | A Page saves a file; project, widgets and picture are unchanged |
| 2 | Pictures and saved values on a Page (T-12421) | S | `ProjectPage` | A test red today is green; a phone screenshot |
| 3 | Test folders for Documents and shared | M | `FilesCall`, `PyBridge` | A test writes to both; the real ones are unchanged |
| 4 | Test names for notifications | S | the notifications handler | The real one is still waiting |
| 5 | The Page on the stage at phone width, scrolling (T-7804) | L | `BuilderStage`, `BuilderStagePages`, `BuilderScriptPart` | Screenshots on small and large iPhone, iPad |
| 6 | Edit and Use, keeping values, screen and scroll place | L | `BuilderCanvasModel`, `BuilderCanvasView`, `ProjectPage` | Screen test: use, edit, use, same place |
| 7 | Internet: none and down (S), then slow (M) | M | `DataTestRequest`, `PyBridge`, `data_test.py`, `runner.py` | Each way of asking the web, in each setting |
| 8 | From a mistake to its line and back | M | `ProjectPage`, `BuilderCompile`, `BuilderCodeView` | Screen test: break, tap, mend, same place |
| 9 | The strip: values, events, prints | M | `ProjectPage`, a new view | A known print and a time appear |
| 10 | "Try it with": Start, Lists, Date, Permissions | M | `PyBridge`, `bound.py`, a new view | One test for each choice |
| 11 | The Look menu and reading order | M | `BuilderStage`, a new view | Pictures at each size, one beside a real device |
| 12 | Reopened Pages, Remember, Start Again | M | `ProjectPage`, a new store, the design's format | Close the app, open it: every row of section 4 |
| 13 | Keep This as a Start | S | the new store | Later |
| 14 | Measure on the company's iPhone: redraw after an edit, copying a large project, largest text, a field over the keyboard | M | a test build, never merged | Figures in this file |

</div>


**First:** 1, a fault people could meet today, and 2, or a test shows the wrong Page. Then 14, because switching in place
rests on a quick redraw. Building Pages is paused, so all of this waits for the Investors.

## Not checked

- Nothing was run. T-12421 and the real-project run are read in the code, not seen.
- No iPhone time exists for a Page's tap or redraw. The half second in section 3 is my limit, not a figure.
- How to list VoiceOver's reading order from a drawn Page.
- A widget's text stops growing at a set size. I found no such stop on a Page; its largest text needs a look on a phone.
- Frame rate, memory, and one Builder or two are in colleagues' files.
{% endraw %}

</div>
