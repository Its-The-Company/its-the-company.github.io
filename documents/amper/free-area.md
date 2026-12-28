---
layout: "default"
title: "The free area of a Page (T-12769)"
section: "documents"
description: "@board.tick def fall(state, seconds): ... # the board is drawn after it"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/free-area.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/pages-any/free-area.md</code></span></div><h1>The free area of a Page (T-12769)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-24. A plan only. Nothing here is built or was tried on an iPhone. Names in samples are proposals.

**In short**

- The free area is one piece, `ui.Canvas`: the person's Python says what to draw, PyWidget draws it, and it gets touches.
- **First: Python sends a list of shapes** (way A), and PyWidget itself draws the line under a finger. That covers a custom chart, a drawing tool and a falling-block game.
- **Second: PyWidget moves the pieces** (way B), for a game under a finger. The reason isn't that Python is too slow for each frame, which nobody has measured. It is that **there is one Python, and a widget's refresh can hold it for several frames**.
- **Third: a Web area** (way D), in the person's own projects. It reaches furthest, but in JavaScript, and Apple's rules are tighter once it is shared.
- **Pixels** (C) are one command inside A. **Pencil, map and camera** (E) are pieces of their own.
- Frames need a route of their own. The app keeps its last 10,000 messages from Python: sent that way, 2,000 shapes at 30 a second would fill about 1 GB in six minutes.
- **No step of a frame has an iPhone figure.** Section 5 is the test that gets them.

## 1. The five ways


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The five ways, scrolls sideways" style="--tw:1935px" markdown="1">

| Way | Suits | Speed (guesses unless said) | Memory | Apple's rules | Size | How it goes wrong |
|---|---|---|---|---|---|---|
| **A. Python sends shapes** | Charts, boards, slow games, drawing, simulations | 500 shapes at 60 a second, 2,000 at 30, 10,000 only after an event | Only the newest picture | Like any Page: the person's own script (2.5.2) | M + M for the route | Python is late, and the picture stands still |
| **B. PyWidget moves it** | Bat and ball; things that fall, fly or follow | The screen's own rate | Small | As A | L | The list of movements grows into a game engine |
| **C. Python fills pixels** | Pixel art, small cell worlds | 64 x 64 yes, 128 x 128 perhaps, a full screen no | 128 x 128: 64 KB | As A | S, on A | Looks possible, is slow; numpy, in 1.0 since T-12843, may help and is not measured |
| **D. Web area** | Fast games, 3D, anything that exists as a web page | The screen's rate; it runs beside Python | Empty: 14.5 MiB in its own process (measured, Simulator, T-0044) | 2.5.6: Apple's web view only. 4.7 names HTML5 and JavaScript; 4.7.2 forbids giving such software the phone's abilities without permission | L | Two languages; its web requests go round our checks |
| **E. Apple's parts** | Handwriting, a map, the camera | Apple's | Apple's | 2.5.14: camera needs consent and a visible mark | M each | Each does one thing, in Apple's look |

</div>


**What the person writes**

```python
@page.canvas("board", every=1/10)                 # A: ten times a second, while on screen
def board(g, state):
    for x, y, color in state["cells"]:
        g.rect(x * 20, y * 20, 19, 19, color)

@board.tick
def fall(state, seconds): ...                     # the board is drawn after it

ball = board.thing("ball", ui.Circle(12), at=(180, 300), speed=(140, -200), bounces=["walls", "bat"])   # B
bat = board.thing("bat", ui.Capsule(80, 14), at=(180, 640), follows="finger.x")

@board.bump("ball", "brick")                      # Python runs only now
def hit(state, ball, brick):
    brick.remove()
```

- **A, saved:** `board.save("poster.png")`. [Seventy-two Pages on paper](sixty-pages.html) found that saving a picture or PDF is the most common need these ways don't cover.
- **C:** `g.pixels(data, width=64, height=64, scale=5)`.
- **D:** `ui.Web("game.html", message="scored")`; JavaScript calls `pywidget.send({...})`, Python answers with `page.web("game").send({...})`.
- **E:** `ui.Sketch("note")`, `ui.Map(pins=[...])`, `ui.Camera(photo="taken")`.

**Why this order (my judgement)**

1. Everything in B and C stands on A, and a chart or drawing tool needs nothing more.
2. The test decides how much of B we need. If Python keeps up, B stays small: speed, follow the finger, edges, bumps. Never gravity, joints or stacking.
3. D is the honest answer to "any conceivable Page". It comes later because PyWidget is for Python. **Our reading, not Apple's answer:** a person's own HTML file stands where their own Python file stands. Until Apple answers, a project with a Web area isn't shared.
4. Not at all: full screens of pixels from Python, or a physics engine.

<details><summary>More on the Web area (T-0044, Simulator, October)</summary>

- An empty one took 0.54 to 0.7 s to its first message, up to 3.8 s on a loaded Mac.
- A list of allowed sites stopped ordinary requests but **not** WebRTC's packets. Removing WebRTC by script worked in the two kinds of frame tried.
- As I understand it, iOS can end the web process alone. The Page should then say "Load again", with Python's state intact.

</details>

## 2. What a frame costs

At 60 pictures a second there are **16.7 ms** for everything; at 30, 33.3.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. What a frame costs, scrolls sideways" style="--tw:860px" markdown="1">

| Step | Time for 500 shapes | Where it comes from |
|---|---|---|
| 1. The touch reaches the app | Up to one frame | Guess |
| 2. Wait for Python | None if free. **Behind a widget's run: all of that run. The Dice's took 60 to 79 ms** | The run: measured on a phone (Build 18). Being behind one: not tried |
| 3. Start the file again | 2.6 to 6.5 ms for a counter; way C of the runtime plan removes it | Measured, Mac |
| 4. The person's code | 100 balls: 0.014 ms to move, 0.4 to compare each with each. **500 compared: 11.9** | Measured, Mac |
| 5. Make the list, 6. pack it | As JSON 0.6 ms; as plain numbers **0.1** | Measured, Mac |
| 7. Hand it over | Under 0.5 ms | Guess |
| 8. The app reads it | JSON, read twice today: 1 to 5 ms. Numbers: under 0.5 | Guess |
| 9. Canvas draws | 1 to 4 ms; words cost more | Guess |

</div>


**Together**, with plain numbers: about 0.1 ms of Python on the Mac plus the person's own code, then 1.5 to 5 ms of guesses. Even at three times the Mac's time, 60 a second looks possible. That is a reason to test, not a promise.

Our earlier plan says "Python can't draw each frame". Nothing measured supports that. What the code does show is that Python can't do it **every time**, because of step 2.

**What goes instead of the whole Page**

- The Page's drawing is made once, with an empty place for the Canvas. Frames fill only that.
- A frame is plain numbers, seven or so a shape; colours, fonts and words sit in a small table sent when it changes. The person never sees this.
- Only the newest frame is kept: one being drawn, one waiting.
- A frame makes no Activity row, no card picture and no check of the project's files. Those happen when the area pauses.
- Its own <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>: 10,000 shapes. As JSON that was 505,532 bytes, nearly today's whole 512 KiB.

<details><summary>Technical detail and measurements</summary>

**Mac, not iPhone, busy.** One run, 2026-12-24, 9:47 AM ET, Python 3.15.0, load 36.8 / 41.1 / 41.3. Pure Python, no app code. Medians, in ms, of 60 repeats (25 at 10,000; 15 for 500 balls compared); the slowest single repeat took up to 14 times the median, so a phone's late frames matter more than its usual ones. Script: `/Volumes/SANDISK SSD/company-scratch/T-12769-idris/frame_cost.py`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. What a frame costs, scrolls sideways" style="--tw:615px" markdown="1">

| Shapes | Make | JSON | Make, numbers | Pack | Bytes, JSON / packed |
|---|---|---|---|---|---|
| 100 | 0.055 | 0.154 | 0.011 | 0.010 | 5,051 / 2,800 |
| 500 | 0.308 | 0.284 | 0.056 | 0.049 | 25,297 / 14,000 |
| 2,000 | 1.245 | 1.207 | 0.196 | 0.213 | 101,118 / 56,000 |
| 10,000 | 10.013 | 8.449 | 0.948 | 1.058 | 505,532 / 280,000 |

</div>


Pixels set one by one: 64 x 64 0.5; 128 x 128 2.4; 320 x 480 **35.6**. Full clean-up (`gc.collect`): 1.3, or **15.7 with 100,000 small objects kept**.

Read in the code:

- `runner.py` `_reset` calls `gc.collect()` at every run, so a frame must not go through it.
- `PyBridge.drain` puts every record in `replay`, 10,000 long (`BridgeLimits.replayRecords`).
- `PageDocument.decode` reads the bytes with `JSONSerialization`, then `JSONDecoder`. `ProjectPageModel.run` then calls `previews.keep` and `sendSavedFiles`.
- The tree draws each `Path` as its own view (`TreePathView`). A `Canvas` is one view; `TiledGround.swift` uses one.

`widget-animation-limits.md` and the L3 spike hold no frame time for Python.

</details>

## 3. One Python for everything

Way C of [how-a-page-runs.md](how-a-page-runs.html) stays the base. A free area adds four things to it:

1. **A light turn:** no clean-up between two frames unless another run came between.
2. **The frames' own route** (section 2).
3. **A shorter limit:** 1 second for a tick or a drawing. Buttons keep 30.
4. **At most one frame waits**, so a widget, the editor's Run or a Shortcut always gets in after it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3. One Python for everything, scrolls sideways" style="--tw:610px" markdown="1">

| When | What happens |
|---|---|
| A widget needs the app | It runs between two frames. A stands still meanwhile; B goes on. Widgets that run in the widget disturb nothing |
| The editor's Run or a Shortcut is long | After half a second the area dims: "Python is busy" |
| A frame is late | Skipped, never stacked. `seconds` says how much time passed, at most 0.1, so a block can't jump through a wall. If it goes on, PyWidget lowers the rate: 60, 30, 20, 10 |
| The code hangs | Stopped at 1 second. The last picture stays, with the line and **Start Again** from the last good `state`. A compiled call may not stop, as today; the Page then says so |
| Memory is low | The loaded file goes; picture and `state` stay. I found no code in the app that hears this warning today |
| The person leaves the app | Ticks stop, `state` is saved. Coming back shows it paused |
| The phone is hot, or in Low Power Mode | At most 30 a second |

</div>


The person's own threads aren't supported between turns, as in way C.

## 4. Touches, keys and VoiceOver

```python
@board.touch
def touched(state, touches):
    for t in touches:    # t.id, t.phase ("down", "move", "up", "cancel"), t.x, t.y, t.time
        ...              # t.path: every point since the last call; t.kind ("finger", "pencil"); t.pressure
```

- **How often:** at most once a frame, when Python is free. A "down" or "up" is never dropped. Moves are joined, with every point in `t.path`.
- **Several fingers** each have an `id`. `t.pressure` is for Pencil on iPad, else `None`.
- **Keys**, iPad mostly: `@board.key`, with a name, "down" and "up".
- **Scrolling:** a touch that starts in the area belongs to it. Done stays outside.

**Smooth under the finger:** with `ink="live", stroke="drawn"`, PyWidget draws the line as the finger moves. Python gets the whole stroke when it <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span>, and the live line stays until Python's drawing arrives. `follows="finger"` does the same for a piece.

**VoiceOver** finds nothing inside a drawing, so the area must offer:

- a label and a value ("Board, 4 rows filled"); Problems says when the label is missing;
- named parts it can move to and tap: `g.part("Brick 3", x, y, w, h, action="hit")`;
- `page.say("Row cleared")`;
- ordinary buttons for what a gesture does (Left, Right, Turn), in all our own examples;
- Reduce Motion told to Python, and a Pause on every area that ticks.

A drawing tool or fast game still won't be equal for everyone, and we should say so.

## 5. The one test build

One Release build on the company's iPhone SE, never merged. It runs the list by itself and writes its figures to a file. Pernille's eight checks (section 4 of her paper) go in the same build. "Late" means a frame missed its moment on screen.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 5. The one test build, scrolls sideways" data-n="1" style="--tw:1384px" markdown="1">

| # | What runs | How often | The number that decides | Pass: we build | Fail: we build |
|---|---|---|---|---|---|
| 1 | Section 2's script | 3 | 500 shapes made and packed: under 5 ms | On to 2 | Way A after events only |
| 2 | **Way A whole**, each step timed: 100, 500, 2,000, 10,000 shapes; numbers and JSON; 30 and 60 a second | 30 s, 3 times | **Under 1% late: 500 shapes at 60, and 2,000 at 30** | `every=` up to 60; B stays small | Repeat at 20 and 10: that is the limit, and B comes at once, larger |
| 3 | **Way B:** 100 moving things, 10 bumps a second, Python held 80 ms each second | 60 s, 3 times | Under 1% late | B as planned | Fewer things, or action games go to D |
| 4 | Way A, with a widget refreshed in the app every 10 s | 5 min | Longest standstill under 100 ms | Nothing more | The app's own refreshes wait for a pause, 1 minute at most |
| 5 | Pixels at three sizes | 100 | Largest size under 25 ms | That is the limit | No pixels |
| 6 | **Way D:** the same shapes in JavaScript; messages to Python and back | 30 s, 3 times; 200 | Under 1% late; round trip under 50 ms (median) | D third | D only where play needs no Python |
| 7 | Test 2 at 500 shapes for ten minutes, then with 20 MB of data | 1 each | Growth under 5 MB after the first minute; heat; iOS's "memory left" | Limits stand | Find the leak first |
| 8 | An endless loop; a long compiled call; a memory warning | 20, 5, 5 | Works again within 5 s, `state` intact, every time (the compiled call may miss) | Section 3 stands | Its limits change |
| 9 | A drag, with Python slowed to 100 ms | 20 | No points lost; live line within 2 frames | Our live line | Apple's PencilKit draws |
| 10 | A loaded sound started from Python (cheap to add) | 100 | Under 50 ms to iOS's stated output time | Python starts sounds | PyWidget starts them at a tap or bump |

</div>


**Runs alone:** 1 to 8 and 10. The Mac's test can drag one finger for 9. About an hour and a quarter by my sum.
**Needs a person, 5 minutes, later:** does the line keep up, does a bat feel tied to the finger, do two fingers work, is the sound late to the ear. It may lower what we promise but holds up no decision.
**It can't tell:** 120 Hz iPhones, an iPad, Pencil, a keyboard, or battery use.

## 6. Tasks, in order


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 6. Tasks, in order, scrolls sideways" data-n="1" style="--tw:1029px" markdown="1">

| # | Task | Size | Files, under `pywidget/` | Needs |
|---|---|---|---|---|
| 1 | The test build | M | Throwaway: `ios/App/Bench.swift`, a test screen, `ios/Shared/Bridge/pwbridge.c` | Allowed on #628 |
| 2 | The Page's file stays loaded (way C) | M | `ios/App/Runtime/_pywidget_runtime/runner.py`, `widget_tree.py`; `ios/Shared/Bridge/PyBridge.swift`; `ios/App/Pages/ProjectPage.swift`; `docs/design/bridge-contract.md` | 1, and Pages unpaused |
| 3 | The frames' route | M | `PyBridge.swift`, `pwbridge.c`, `pwbridge.h`, `BridgeLimits.swift`, `limits.py`, `runner.py`, the contract | 2 |
| 4 | `ui.Canvas`: shapes, words, pictures, ticks, save as a picture | M | `python/pywidget_ui/__init__.py`, `API.md`; `widget_tree.py`; `ios/Shared/TreeView.swift`; new `ios/App/Pages/FreeAreaView.swift` | 3 |
| 5 | Touches, keys, live line | M | New `ios/App/Pages/FreeAreaTouches.swift`, `FreeAreaView.swift`, `pywidget_ui` | 4 |
| 6 | VoiceOver, Pause, Reduce Motion | S | `FreeAreaView.swift`, `pywidget_ui` | 4; ships with 5 |
| 7 | PyWidget moves it | L (M if test 2 passes) | New `ios/App/Pages/FreeAreaMotion.swift`, `pywidget_ui` | 5 |
| 8 | Pixels | S | `FreeAreaView.swift`, `pywidget_ui` | 4 |
| 9 | Sounds | S | New `ios/App/Pages/PageSounds.swift`, `pywidget_ui` | 2 |
| 10 | Web area, own projects only | L | New `ios/App/Pages/PageWebArea.swift`, `pywidget_ui`, `docs/release/app-review-matrix.md` | 2 |

</div>


The Canvas's place in the Builder is Maren's part.

## What our posted view gets wrong or leaves out

1. "Drawn by the person's own Python" and "can move" are two things. Movement that survives a widget's refresh has to be PyWidget's.
2. Without a Web area, "any conceivable Page" isn't true: fast 3D is out of Python's reach here.
3. A live camera picture and a map aren't drawn by Python. They are ready-made pieces.
4. The free area takes turns with widgets, Run and Shortcuts.
5. It is empty to VoiceOver unless the person names things.

## Not checked

- Every iPhone time, and the memory the app may use there.
- Apple's pages on Canvas, touches, PencilKit and Low Power Mode. I didn't open them; read them before building.
- Whether Apple agrees with our reading of 4.7.
- The sample names, with anyone.
{% endraw %}

</div>
