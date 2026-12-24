---
layout: "default"
title: "Pages that can be anything a person thinks of"
section: "documents"
description: "T-12769. Maren, with Idris and Wrenna, Thu 2026-12-24. It answers Evan on #628): &quot;We want users to be able to make any conceivable Page and not limit them.&quot; A plan: nothing here is built."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/pages-any.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/pages-any.md</code></span></div><h1>Pages that can be anything a person thinks of</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12769. Maren, with Idris and Wrenna, Thu 2026-12-24. It answers Evan on #628): "We want users to be able to make any conceivable Page and not limit them." **A plan: nothing here is built.**

## What we recommend

**One Page, where any place can be filled in one of four ways:**

1. **A ready-made piece**: a text field, a list, a chart, a camera, a map. What a tap does can be ready-made too: Add to a List, Tick, Remove, Go to a Screen.
2. **Your Python behind a piece**: it runs when someone types, taps or picks.
3. **A free area**: your Python says what to draw, and gets every touch. PyWidget draws the line under the finger and can move things by itself, to keep the Page smooth while Python thinks.
4. **A Web area**, last, for someone who already has an HTML file.

**One Builder makes it.** The preview is the Page itself, running on a copy of the project. **Test** lets the Page fill the phone, with a switch at the top: **Use** makes it answer as it really will, **Edit** makes a tap open a piece's settings.

**It comes in steps.** We tried 72 Pages on paper, 52 of them hard on purpose. The first version (tasks 1 to 10) makes 12 whole, with nothing missing: lists, logs, forms, board games. All 15 tasks make 45, and a Web area 54. Eight meet a limit of iOS or Apple; ten wait for later work.

**Why this way:**

- **Our first idea on #628 wasn't enough.** Pieces, Python behind them and a free area, all finished, make 7 of the 72. Nothing could leave the Page, and a drawing was silent to VoiceOver.
- **One Builder is less to learn, to build and to keep up.** Taps don't settle it: making ten Pages took 518 to 534 on paper, whichever way. Fixing mistakes took 53 when a test keeps what you typed and a tap opens a piece's settings, against 61 to 71 otherwise. So the one Builder gets both.

**The aim** is anything an iPhone and Apple allow. **What we can promise**, once built, is that any place in a Page takes your own Python, and that Edit with AI says plainly what doesn't work yet.

**Who writes the Python?** The person, or Edit with AI for them: 68 of the 72 need some. With the ready-made actions, a simple list or log needs none.

**Your other answers stand:** a tap on a row opens the Page, everything is free for now, the letter to Apple is drafted nearer launch, and only the test build (task 1) may start before #610) is answered.

## What it looks like

All contents are made up. The colours and rows are the approved ones.

### Making and setting up


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Making and setting up, scrolls sideways" data-n="2 3" style="--tw:623px" markdown="1">

| | Dark | Light | What is new |
|---|---|---|---|
| 1. Making |  |  | The preview is the running Page, on a copy. Today it runs the real project. |
| 2. Adding |  |  | The Add menu gains pieces for a Page, the phone's own parts, and Free area. |
| 3. Python behind a piece |  |  | A button says what runs, what it is given, and what shows meanwhile or if it fails. |
| 4. A free area |  |  | A layer like any other. It asks what VoiceOver should say, and for buttons that do what the finger does. |
| 5. Its code |  |  | The dial answers a finger above its own code. |
| 6. Many fields at once |  |  | Paste a list of labels, get a field for each. |
| 20. No Python |  |  | What a tap does is picked from a short list; Your Python is the last choice. |

</div>


### Testing


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Testing, scrolls sideways" data-n="2 3" style="--tw:581px" markdown="1">

| | Dark | Light | What is new |
|---|---|---|---|
| 7. Use |  |  | The Page at its real width. The strip says what ran last, and what is real. **Stop** keeps your changes to the Page and drops what you typed. |
| 8. Edit |  |  | The same Page, where you left it, with what you typed. Every piece gets a thin edge; a tap opens its usual settings. |
| 9. Try it with |  |  | No internet, a site that is down, an empty list, 5,000 rows, another day. |
| 10. A mistake |  |  | The last good Page stays, the piece is ringed, and one tap goes to the line. |
| 11. Another device |  |  | See the iPad's Page on an iPhone, light or dark, at any text size. |

</div>


### Using


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Using, scrolls sideways" data-n="2 3" style="--tw:567px" markdown="1">

| | Dark | Light | What is new |
|---|---|---|---|
| 12. Opening |  |  | Your answer 2: a tap opens the Page, and Edit is in the menu. A project with no Page opens as today. |
| 13. A game |  |  | One free area, with Pause and buttons for people who can't drag. |
| 14. Opened again |  |  | The designer chooses, in the Page's settings. |
| 15. A big table |  |  | 5,000 rows, sorted and searched. The title's menu has Start Again and Save a Copy. |

</div>


### On iPad


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: On iPad, scrolls sideways" data-n="2 3" style="--tw:525px" markdown="1">

| | Dark | Light | What is new |
|---|---|---|---|
| 16. Edit |  |  | Edit and Use stay over the preview. |
| 17. Use |  |  | Values, what ran and what it printed, beside the Page. |
| 18. Code |  |  | A free area runs beside its code. |
| 19. In use |  |  | The Page's screens side by side. |

</div>


## What a reopened Page shows

**The designer chooses, as you suggested, and the person using it can always start again.** A crossword should wait half done, a checklist start empty each morning, and only the designer knows which a Page is.

- The setting is **As it was left**, **Fresh**, or **Fresh each day**. A new Page starts on the first, because losing typed words is worse than clearing them. It keeps what was typed, and for one day the open screen and the place in it.
- **Each value also has a switch, Always kept.** Lists begin with it on, so a checklist started fresh loses its ticks and never its items.
- **Start Again** is in every Page's menu. It asks first, clears only what isn't Always kept, and can be undone.
- If changed Python can't read what was kept, the Page says so and offers Start Again.

## What people still couldn't make

**Because we haven't planned it yet** (19 of the 72; a Web area would do nine): sound or a timer once the phone is locked; a link that stays open, for live chat; Bluetooth and Apple Home; 3D; video; styled text; marking up a PDF; a game pad; dragging between lists; quick work on photos or sound.

**Because iOS or Apple's rules don't allow it:**

- Python that runs at a chosen time after the Page is closed.
- Reading other apps' messages, screens or files.
- A <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> of friends' Pages to browse and run. That is our reading; the letter will ask.
- Recording phone calls; changing the volume; a camera that keeps going off screen.

Each has a nearest thing that works, in [Seventy-two Pages on paper](sixty-pages.html); Edit with AI should offer it.

## The other ways we looked at


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: The other ways we looked at, scrolls sideways" style="--tw:561px" markdown="1">

| Way | Why not |
|---|---|
| A separate Builder for Pages | No worse to use: making and fixing take 570 actions against 577. But at least four large pieces against two and some medium ones, five new things to learn against one, and two sets of screens to keep up. |
| The same Builder, unchanged | The least work, but a test there forgets what you typed. Ours is that Builder with a memory, and Edit at full size. |
| Python draws every frame itself | Fine for charts and boards. One slow run would freeze a game, so PyWidget moves things too. |
| The Web area early | The fastest on the count (question 2). But it is JavaScript in an app for Python, VoiceOver depends on the person's file, and it can't be shared until Apple answers. |

</div>


## Evidence and judgement

**Counted by script:** the actions, on written-out steps, and the sums of the 72 verdicts. **Read in our code:** what a Page and a test do today, and what the 45 whole Pages need. **Judgement:** each verdict, all sizes, and which 72 to try. We picked them to break the plan, not to show what most people will want.

Details: [72 Pages](sixty-pages.html), [the free area](free-area.html), [testing a Page](testing-a-page.html), [one Builder or two](one-or-two.html).

## Tasks in the order to build them

Sizes are ours, not dates: S small, M medium, L large; "2 L" is two large pieces. Files are the main ones, most under `pywidget/ios/App/`. **Rows 1 to 10 make the first version people get:** nine large pieces, six medium, one small. The one we offered on #628 was three large, five medium, twelve small.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Tasks in the order to build them, scrolls sideways" data-n="1" style="--tw:1181px" markdown="1">

| # | Task | Size | Files | After | Done when |
|---|---|---|---|---|---|
| 1 | The test build you allowed: how fast a Page redraws, and a free area at 30 and 60 pictures a second | M | throwaway `Bench.swift`; never merged | | A table of times from the company's iPhone SE |
| 2 | Show a Page in the Builder from a copy that reaches nothing real: files, Documents, shared folders, notifications. Pictures and saved values on a Page (T-12421) | L | `ProjectPage.swift`, `BuilderScriptPart.swift`, `BuilderTestCopy.swift`, `files.py` | | A Page writes to all three places and the real ones are unchanged; T-12421's tests pass |
| 3 | What a Page keeps: Always kept or not, a version for changed code, Start Again with undo. A row's tap opens the Page | L | `ProjectRows.swift`, `ProjectPage.swift`, a new store | | Screen 12; a test each: app ended by iOS, code changed, too much to keep |
| 4 | The Page's Python stays loaded while it is open, and can run without a tap. Its 30 seconds pause while a person picks a file or invites someone | L | `runner.py`, `PyBridge.swift`, `ProjectPage.swift` | 1, 3 | A widget and another Page run between two taps, and nothing is lost; an endless loop stops; widgets redraw while a Page's clock ticks |
| 5 | Layers on a Page get data and a height; then the Builder makes and saves a Page from them, with its settings | M, L | `PyBridge.swift`, `TreeView.swift`, `compiler.py`, `BuilderAddPopover.swift` | 3 | A Page made only from layers opens and answers a tap; Screen 14, and 2's groups |
| 6 | Pieces that take typing and choices, a slider, a Next key, groups checked together, Python behind them | L | `TreeView.swift`, `widget_tree.py`, `BuilderLayerRow.swift` | 4, 5 | Screen 3; words typed during a two-second function aren't lost |
| 7 | Ready-made actions, Paste a List, swipe a row, ask before deleting, screens with Back and tabs | L | the same, `BuilderStagePages.swift` | 6 | Screens 6 and 20; a packing list made with no Python |
| 8 | The Page on the preview; Test at full size with Edit and Use, keeping what was typed; what the Page prints; from a mistake to its line | 2 L, M, S | `BuilderStage.swift`, `BuilderCanvasModel.swift`, `BuilderCodeView.swift` | 2, 7 | Screens 1, 7, 8, 10, 16 on two iPhones and an iPad; use, edit, use again: same place, same words |
| 9 | Work gets in and out: files, photos made small enough to show, Save a Copy as a picture or PDF. A reminder opens its Page; a sound on a tap; the screen stays on | L, M | `ProjectPage.swift`, `files.py`, `NotificationsCall.swift` | 4, 7 | A photo from an iPhone's camera shows on a Page; a Page's picture opens in Photos |
| 10 | Edit with AI learns a Page's design, says what a Page can't do, and offers the nearest thing | 2 M | `AIEditBuilder.swift` | 7 | It makes five Pages asked for in words, and says no to five impossible ones |
| 11 | Try It With, and what ran. Then a Page two people share hears of a change | L, M | `PyBridge.swift`, `data_test.py`, `shared.py` | 3, 8 | Screens 9 and 17; one test for each choice; two iCloud accounts |
| 12 | The free area: shapes on their own route, pixels, photos sharp when enlarged; touches (two fingers, Pencil, keys, live line), also under VoiceOver; Pause; saving it alone; its settings, code and starters | 4 M, S | new `FreeAreaView.swift`, `FreeAreaTouches.swift`; `pywidget_ui` | 1, 4, 8, 9 | A drawing Page, by finger and by VoiceOver; Screens 4, 5, 18 |
| 13 | PyWidget moves things in a free area. Sounds made by Python, on a beat PyWidget keeps, or as a finger lands | L, M | new `FreeAreaMotion.swift`, `PageSounds.swift` | 12 | Screen 13's game stays smooth while a widget runs, and waits where it was |
| 14 | The phone's parts, one at a time: camera and codes; scanning paper, reading words; recording and playing; speech both ways; tilt and compass; map; PDFs shown and laid out | 7 M | one new file each | 9, 12 | Each works when permission is refused, too. If the App Store privacy answers must change, you hear first |
| 15 | Long tables: sort, search, reorder, edit a cell, move by keys. Columns on iPad, iPhone sideways, the Look sheet | 2 L | `TreeView.swift`, a new table view | 7, 8 | 5,000 rows scroll on the iPhone SE; Screens 11, 15, 19 |

</div>


The Web area is one more L, any time after row 8, if question 2 says so.

**The order:** what everything else stands on comes first, then what makes most Pages whole: 12 of the 72 after row 10, then 14, 18, 26, 40 and 45 (the count). Of the 20 we didn't mark hard, 9 work after row 10.

## Questions only you can answer

1. **How much should the first version hold?** A: rows 1 to 10, nine large pieces and six medium; 12 of the 72. B: rows 1 to 13, with drawing and moving games: eleven large and twelve medium; 26. We recommend A: people get lists, logs and forms sooner, and we learn from them.
2. **May a Page hold a Web area, the person's own HTML file?** We recommend yes, last, and not shared until Apple answers the letter. It costs one large piece, and what it fetches from the internet goes round PyWidget's checks. Built last it adds 9 of the 72; right after the first version it takes 12 to 39. If reach matters more to you than Python, move it up.
3. **May Test fill the phone, with Edit and Use at the top (Screens 7 and 8)?** In the Builder you approved, the widget stays on top and the tools below. We recommend yes, for Pages only.

## What the skeptics found

Each changed the plan. Their pages use older row numbers.

- **The engineering** ([Pernille](skeptic-engine-2.html)): a test still reached real folders, and layers on a Page had no data.
- **The person's path** ([Odalys](skeptic-people-2.html)): Start Again could wipe a list, and a simple list needed Python.
- **The count** ([18 Pages](second-look-at-the-72.html), [13](third-look-a.html), [14](third-look-b.html)): 21 of the 45 lacked something no task named, such as photos made small. Each is now in a task.
- **A cold read** ([Ines](investor-read.html)): the first version's size was hidden.

## What was not checked

- **Nothing here was built or timed on an iPhone.** Row 1 measures, and could change rows 8, 12 and 13, and three of the 45 Pages.
- Sharing has never been tried on two iCloud accounts.
- Nobody but us has tried the drawings.
- Largest text sizes, right-to-left languages and an iPad's split screen weren't drawn. Apple hasn't been asked.
{% endraw %}

</div>
