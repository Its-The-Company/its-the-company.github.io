---
layout: "default"
title: "Pages that can be anything a person thinks of"
section: "documents"
description: "T-12769. Maren, with Idris and Wrenna, Thu 2026-12-24. It answers Evan on #628): &quot;We want users to be able to make any conceivable Page and not limit them.&quot; Jeremy approved it on Dec 28 on #640), with the Web area as a\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/pages-any.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/pages-any.md</code></span></div><h1>Pages that can be anything a person thinks of</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12769. Maren, with Idris and Wrenna, Thu 2026-12-24. It answers Evan on #628): "We want users to be able to make any conceivable Page and not limit them." Jeremy approved it on Dec 28 on #640), with the Web area as a firm part, and asked what closes the gap to all 72: see [The last ten Pages](#the-last-ten-pages). **A plan: nothing here is built.**

## What we recommend

**One Page, where any place can be filled in one of four ways:**

1. **A ready-made piece**: a text field, a list, a chart, a camera, a map. What a tap does can be ready-made too: Add to a List, Tick, Remove, Go to a Screen.
2. **Your Python behind a piece**: it runs when someone types, taps or picks.
3. **A free area**: your Python says what to draw, and gets every touch. Amper draws the line under the finger and can move things by itself, to keep the Page smooth while Python thinks.
4. **A Web area**: the person's own HTML file, running inside the Page. It is a firm part of the plan, built after the other three.

**One Builder makes it.** The preview is the Page itself, running on a copy of the project. **Test** lets the Page fill the phone, with a switch at the top: **Use** makes it answer as it really will, **Edit** makes a tap open a piece's settings.

**It comes in steps.** We tried 72 Pages on paper, 52 of them hard on purpose. The first version (tasks 1 to 10) makes 12 whole, with nothing missing: lists, logs, forms, board games. Tasks 1 to 15 make 45, and the Web area (task 16) 54. Four more parts (tasks 17 to 20) make 62. A fifth, Bluetooth sensors (task 21), would make 63, if you allow it. Nine stay out, because iOS or Apple's rules keep them from working in full.

**Why this way:**

- **Our first idea on #628 wasn't enough.** Pieces, Python behind them and a free area, all finished, make 7 of the 72. Nothing could leave the Page, and a drawing was silent to VoiceOver.
- **One Builder is less to learn, to build and to keep up.** Taps don't settle it: making ten Pages took 518 to 534 on paper, whichever way. Fixing mistakes took 53 when a test keeps what you typed and a tap opens a piece's settings, against 61 to 71 otherwise. So the one Builder gets both.

**The aim** is anything an iPhone and Apple allow. **What we can promise**, once built, is that any place in a Page takes your own Python, and that Edit with AI says plainly what doesn't work yet. It won't be all 72: [nine stay out](#the-nine-that-stay-out).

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

**Until tasks 16 to 21 are built** (18 of the 72): sound or a walk recorded once the phone is locked; a link that stays open, for live chat; Bluetooth sensors, if they are allowed; cutting video; marking up a PDF; and what the Web area brings.

**Without a web page of their own** (8 of the 72, even after every task here): styled text, 3D, a game pad, games with many levels, dragging between lists, and quick work on photos or sound. The Web area does these in HTML and JavaScript. No task does them in Python.

**Because iOS or Apple's rules don't allow it:**

- Python that runs at a chosen time after the Page is closed.
- Reading other apps' messages, screens or files.
- A <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> of friends' Pages to browse and run. That is our reading; the letter will ask.
- Lamps and scenes in Apple Home.
- Recording phone calls; changing the volume; a camera that keeps going off screen.

Each has a nearest thing that works, in [Seventy-two Pages on paper](sixty-pages.html); Edit with AI should offer it.

## The other ways we looked at


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: The other ways we looked at, scrolls sideways" style="--tw:561px" markdown="1">

| Way | Why not |
|---|---|
| A separate Builder for Pages | No worse to use: making and fixing take 570 actions against 577. But at least four large pieces against two and some medium ones, five new things to learn against one, and two sets of screens to keep up. |
| The same Builder, unchanged | The least work, but a test there forgets what you typed. Ours is that Builder with a memory, and Edit at full size. |
| Python draws every frame itself | Fine for charts and boards. One slow run would freeze a game, so Amper moves things too. |
| The Web area early | The fastest on the count: right after the first version it takes 12 to 39. But it is JavaScript in an app for Python, VoiceOver depends on the person's file, and it can't be shared until Apple answers. It comes after the other abilities. |

</div>


## Evidence and judgement

**Counted by script:** the actions, on written-out steps, and the sums of the 72 verdicts. **Read in our code:** what a Page and a test do today, and what the 45 whole Pages need. **Read on Apple's pages:** the rules in The last ten Pages. Our copy of the review rules is from Dec 26, the license from Nov 12, the local network note from Dec 22, the photo picker from Dec 10, alarms from Dec 5, and the other three from Dec 28. **Read in Apple's developer kit, never tried:** the pieces of iOS that rows 17 to 21 need. **Judgement:** each verdict, all sizes, and which 72 to try. We picked them to break the plan, not to show what most people will want.

Details: [72 Pages](sixty-pages.html), [the free area](free-area.html), [testing a Page](testing-a-page.html), [one Builder or two](one-or-two.html).

## Tasks in the order to build them

Sizes are ours, not dates: S small, M medium, L large; "2 L" is two large pieces. Files are the main ones, most under `pywidget/ios/App/`. **Rows 1 to 10 make the first version people get:** nine large pieces, six medium, one small. The one we offered on #628 was three large, five medium, twelve small.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Tasks in the order to build them, scrolls sideways" data-n="1" style="--tw:1321px" markdown="1">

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
| 13 | Amper moves things in a free area. Sounds made by Python, on a beat Amper keeps, or as a finger lands | L, M | new `FreeAreaMotion.swift`, `PageSounds.swift` | 12 | Screen 13's game stays smooth while a widget runs, and waits where it was |
| 14 | The phone's parts, one at a time: camera and codes; scanning paper, reading words; recording and playing; speech both ways; tilt and compass; map; PDFs shown and laid out | 7 M | one new file each | 9, 12 | Each works when permission is refused, too. If the App Store privacy answers must change, you hear first |
| 15 | Long tables: sort, search, reorder, edit a cell, move by keys. Columns on iPad, iPhone sideways, the Look sheet | 2 L | `TreeView.swift`, a new table view | 7, 8 | 5,000 rows scroll on the iPhone SE; Screens 11, 15, 19 |
| 16 | **The Web area**: the person's own HTML file in a Page. It hands values to Python and back, keeps what it saves with the Page, may use the microphone or a chosen photo if the person agrees, and takes a game pad. A project with one isn't shared until Apple answers the letter | L | new `PageWebArea.swift`; `pywidget_ui` | 8, 9, 14 | A game, a 3D model and a tuner run from HTML files; a value goes to Python and back; Share says why it can't yet |
| 17 | Sound that goes on, and a walk that is recorded, while the phone is locked | 2 M | new `PageLockedSound.swift`, `PageLockedPlace.swift`; `project.yml` | 13, 14 | With the phone locked for 30 minutes, a timer is heard on time, a song goes on, and a walk has no gap |
| 18 | A connection that stays open: to a server or a lamp's hub on the Wi-Fi; between phones close by; how loud the microphone hears it, live | L, M, S | new `PageLine.swift`, `PageNearby.swift` | 4, 12, 13, 14 | Two iPhones share one ball and one board; a real lamp follows a song; a chat message arrives with no tap; after a lost network it joins again |
| 19 | Marking up a PDF: draw, write, sign, save a copy | 2 M | new `PagePDFMarks.swift` | 9, 12, 14 | A marked PDF opens with its marks in another app; the first file is unchanged |
| 20 | Cutting video: a player, then cut, join, put words on, save | L, M | new `PageVideo.swift`, `PageFilm.swift` | 9 | A one-minute film from three clips opens in Photos; on iOS 26 or later, also when the person left Amper while it was made |
| 21 | **Only if you allow sensors, after the iPhone checks from #686):** Bluetooth sensors on a Page | L | the reader in [the Bluetooth plan](bluetooth-devices.html) | 4, 5; that plan's steps 1 to 3 | A real sensor draws its line for ten minutes; one that goes quiet says so |

</div>


**The order:** what everything else stands on comes first, then what makes most Pages whole: 12 of the 72 after row 10, then 14, 18, 26, 40 and 45; 54 with the Web area; and 57, 60, 61, 62 and 63 after rows 17 to 21 (the count). Of the 20 we didn't mark hard, 9 work after row 10.

**Nothing in this plan starts work.** Pages are paused until #610) is answered.

## The last ten Pages

Jeremy asked on #640 what closes the gap to all 72. The plan with the Web area makes 54, and we thought five more parts would make 64. **We went through the ten one by one, and the true number is 62, or 63 if you later allow Bluetooth sensors.** One of the ten, Apple Home, is against Apple's license. Another, a Bluetooth sensor, needs two checks on a real iPhone, then a yes from you: the one on #686 covers game controllers only. And eight of the 62 work only for someone with a web page of their own.

Together the five parts are three large pieces, six medium and one small.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: The last ten Pages, scrolls sideways" data-n="5" style="--tw:867px" markdown="1">

| Order | Part | Size | Pages it makes possible | Total |
|---|---|---|---|---|
| Row 16 | The Web area | L | 5, 13, 16, 22, 37, 38, 44, 51, 66 | 54 |
| Row 17 | Sound and location while the phone is locked | 2 M | 31 Interval timer; 52 Player; 54 Record a walk | 57 |
| Row 18 | A connection that stays open | L, M, S | 21 Two phones, one ball; 36 Lamps that follow the music; 61 Two people draw on one board | 60 |
| Row 19 | Marking up a PDF | 2 M | 11 Mark up and sign a PDF | 61 |
| Row 20 | Cutting video | L, M | 46 Cut a video and put words on it | 62 |
| Row 21 | Bluetooth sensors, only if you allow them | L | 34 Read a Bluetooth sensor | 63 |

</div>


**Why this order:** the Web area comes after rows 1 to 15, as approved, and before the five parts, because one large piece makes nine Pages. Then parts that make three Pages come before parts that make one, and the smaller first. Bluetooth is last because it may never be built.

**What the Web area's nine need from the person:** a web page of their own. Eight of the nine have no other way in this plan. The ninth, a chat with your own server (37), also works in Python after row 18. Edit with AI could learn to write the web page for them; no task has that yet.

### Sound and location while the phone is locked

- **Making it:** a sound gets a switch, **Goes on when locked**. A new piece, **Record a walk**, has Start and Stop. Its points go into a list the Page keeps.
- **Using it:** a timer is heard from a pocket. A song goes on, with its name and buttons on the Lock Screen. A walk goes on recording, with iOS's own sign at the top of the screen, and Python gets the points when the Page is opened.
- **What Apple asks:** an app may work in the background only for the purpose it names, such as playing sound or location ([rule 2.5.4][g]; [background modes][b]). Amper has to add both. So a timer must really be heard all the way, with ticks or music: playing silence to stay awake breaks that rule. For a silent timer, on iOS 26 or later, Amper can set Apple's own alarms ahead, if the person [allows them][al].
- **Permission:** a walk is started on the screen, so "While Using the App" is enough ([Apple's page][loc]). Our sentence for that question must also say that recording goes on with the phone locked.
- **Not in it:** heart rate, steps or calories. A walk is a line on a map.
- **Unconfirmed:** whether App Review accepts a ticking timer as playing sound.

### A connection that stays open

- **Making it:** the person adds **Live connection** and picks **A server**, with its address, **Something on my Wi-Fi**, such as a lamp or its hub, or **Phones nearby**. Python can send, and runs when something arrives.
- **Using it:** with a server, messages arrive with no tap. With phones nearby, one person taps Invite, the other sees the name and taps Join, and both see the same ball or board. Both need the Page. When the line drops, the Page says so and joins again.
- **What Apple asks:** for Wi-Fi and phones nearby, iOS asks the first time whether Amper may find devices on the local network ([Apple's note][ln]). Amper already has a sentence for that; the kind of connection must also be named in the app. A server on the internet needs no question. Lamps that follow the music also need the microphone: the person must agree, and see a sign while it listens ([rule 2.5.14][g]). If Amper connects to a device such as a lamp, we must tell Apple so and name one ([license][l]).
- **The limit:** the line is open while the Page is on the screen. When the person leaves Amper, iOS stops it. Two people far apart need a server of their own; we run none.
- **Unconfirmed:** lamps work only if the lamp or its hub takes such a connection from other apps, and we have tried none. Apple's SharePlay may link two people during a FaceTime call. We haven't read Apple's page on it.

### Marking up a PDF

- **Making it:** the PDF piece from row 14 gets a switch, **Can be marked**, and the tools it offers: pen, highlighter, words, signature.
- **Using it:** open a PDF from Files, draw or write on it, undo, sign with a finger, save. It is saved as a copy; the first file stays as it was.
- **What Apple asks:** no permission that we know of, since the person picks the file in Apple's own picker. Amper opens files that way today and asks nothing. We haven't read a page of Apple's that says so.
- **The limit:** "sign" means a drawn signature. It doesn't prove who signed, and Amper must say so.

### Cutting video

- **Making it:** the person adds **Video**, which plays a film, or **Film maker**, and chooses what may be changed: start and end, order, words on the picture, sound.
- **Using it:** pick clips, drag the ends, type the words, watch it, then tap Save. A bar shows how far it is.
- **What Apple asks:** picking a clip in [Apple's own picker][pp] should need no permission: Amper uses it today and asks nothing, though the page we saved doesn't say so. Saving to Photos does, and our sentence for it speaks only of Home Screen guide pictures, so it needs new words. On iOS 26 or later, making the film may go on after the person leaves Amper, if a tap started it; iOS shows how far it is and lets them cancel ([Apple's page][lr]).
- **The limit:** only the person's own films. Saving video from sites like YouTube is out ([rule 5.2.3][g]).
- **Unconfirmed:** how long a film an older iPhone can make before it runs out of memory.

### Bluetooth and Apple Home

**Bluetooth sensors need a yes you haven't been asked for yet.** Jeremy chose A on #686) on Dec 28. That covers checks on an iPhone, then game controllers, and a controller's battery makes none of the 72 Pages. A sensor is a later step in [the Bluetooth plan](bluetooth-devices.html), after two of those checks, which haven't been run.

- **Making it:** the person adds **Bluetooth device**, picks theirs from a list, then a value, such as temperature. A chart draws it.
- **Using it:** the line grows while the Page is open. If the sensor goes quiet, the Page shows the last value and its time.
- **What Apple asks:** iOS asks for Bluetooth the first time, and only people who add a device see that question. We must tell Apple that the app connects to devices and name one, and Apple may ask us for one at our cost ([license][l]). Inaccurate device data is against [rule 1.1.6][g].
- **The limit:** no health or fitness devices, by our own charter. A sensor that uses only its maker's own format needs one more step, and a decision about health data first.

**Apple Home can't be built.** Apple's license says an app must not use Home "unless it is primarily designed to provide home configuration or home automation services" ([3.3.3(I)][l]). Amper isn't. That holds for a Page's own Python too, because it could reach Home only through Amper. It doesn't cover a lamp or hub on the person's own Wi-Fi, or their own shortcut. Evan said on #638) that we may ask people for Home and music; [our page on both](home-and-music.html) then found that the license rules Home out.

### The nine that stay out


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: The nine that stay out, scrolls sideways" style="--tw:1280px" markdown="1">

| Page | Why | What works instead | Would anything change it? |
|---|---|---|---|
| 27 Measure a room through the camera | The phone gives an estimate, not a survey | An estimate, if we add a measuring piece. No task has it | Only better sensors in the phone |
| 29 Rename 2,000 files and watch progress | iOS lets an app reach only the folders a person picks ([rule 2.5.2][g]) | Renaming in a picked folder, if Python may run longer, with Stop. No task has it | For a picked folder, that work of ours; for any other, only Apple |
| 33 Watch my door camera | Apple's player takes only some kinds of stream | Cameras that send a kind it plays, after row 20 | Partly: a player of our own, a large piece |
| 35 Rooms and scenes in Apple Home | Apple's license, above | A home hub on the person's own Wi-Fi (Page 32). Perhaps a button that runs their own shortcut; we haven't tried that with a lamp | Only Apple's agreement in writing |
| 45 Time-lapse of a building site | The camera stops when the Page leaves the screen | It works while the Page stays open, after row 14 | Only Apple |
| 62 Guests vote from their own phones | Amper can answer other phones only while the Page is open | A vote on the same Wi-Fi with the Page open, for one more medium piece in row 18 | A server; we run none |
| 70 Check a web page every minute, all night | Once the Page is closed, iOS picks the times | Every minute while it is open; now and then when closed | A server; we run none |
| 71 One inbox for messages from all my apps | An app can't read another app's messages ([rule 2.5.2][g]) | Nothing that reads them | Only Apple |
| 72 A shelf of friends' Pages: browse and run | Rules [2.5.2 and 3.2.2(i)][g], as we read them | Sending one Page to one person | Apple's answer to our letter |

</div>


**How far "anything conceivable" goes.** The 72 are Pages we picked, not everything a person can think of. Two limits stay, whatever we build. No iPhone app can look inside other apps, or run all day at times it chooses once it is closed. And our own charter rules out health, finance, legal advice, gambling, adult content, weapons, alcohol, tobacco and drugs, children under 13, and politics; none of the 72 is about these.

**Later step:** draw Record a walk, Join, the marking tools, Film maker and the sensor list, each before its row starts.

[g]: https://developer.apple.com/app-store/review/guidelines/
[l]: https://developer.apple.com/support/terms/apple-developer-program-license-agreement/
[b]: https://developer.apple.com/documentation/xcode/configuring-background-execution-modes
[loc]: https://developer.apple.com/documentation/corelocation/handling-location-updates-in-the-background
[lr]: https://developer.apple.com/documentation/backgroundtasks/performing-long-running-tasks-on-ios-and-ipados
[ln]: https://developer.apple.com/documentation/technotes/tn3179-understanding-local-network-privacy
[al]: https://developer.apple.com/documentation/alarmkit
[pp]: https://developer.apple.com/documentation/photosui/photospicker

## Questions only you can answer

**Answered by Jeremy on Dec 28, on #640):**

- **The first version holds rows 1 to 10**, 12 of the 72.
- **A Page may hold a Web area.** It is built after the other abilities, and isn't shared until Apple answers the letter. What it fetches from the internet goes round Amper's checks.
- **Test may fill the phone**, with Edit and Use at the top (Screens 7 and 8), for Pages only.

**Still open:**

1. **When may work on Pages start?** That is #610).
2. **May Amper read Bluetooth sensors?** Nothing to answer yet: we ask once the iPhone checks from #686) are done. Jeremy's A there covers game controllers.
3. **Should the letter to Apple also ask about Apple Home?** We recommend no: it would make one Page of the 72, and Apple keeps Home for apps made mainly for the home. If we don't hear, the letter leaves it out.

## What the skeptics found

Each changed the plan. Their pages use older row numbers.

- **The engineering** ([Pernille](skeptic-engine-2.html)): a test still reached real folders, and layers on a Page had no data.
- **The person's path** ([Odalys](skeptic-people-2.html)): Start Again could wipe a list, and a simple list needed Python.
- **The count** ([18 Pages](second-look-at-the-72.html), [13](third-look-a.html), [14](third-look-b.html)): 21 of the 45 lacked something no task named, such as photos made small. Each is now in a task.
- **A cold read** ([Ines](investor-read.html)): the first version's size was hidden.

## What was not checked

- **Nothing here was built or timed on an iPhone.** Row 1 measures, and could change rows 8, 12 and 13, and three of the 45 Pages.
- Rows 16 to 21 weren't walked through our code step by step, as the 45 Pages were. That walk found something missing in 21 of the 45, so these sizes may grow.
- Maren wrote rows 16 to 21 and The last ten Pages, on Dec 28. Wrenna checked the count, and the Apple rules named there against our saved copies. Idris hasn't checked the facts about iOS.
- That a Web area can do its nine Pages is general knowledge, not a test.
- Sharing has never been tried on two iCloud accounts.
- Nobody but us has tried the drawings.
- Largest text sizes, right-to-left languages and an iPad's split screen aren't drawn here; [a second set](pages-screens-readme.html) shows them. Apple hasn't been asked.
{% endraw %}

</div>
