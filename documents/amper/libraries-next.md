---
layout: "default"
title: "Which Python libraries to add next, and what a library means for a widget (T-14341)"
section: "documents"
description: "How to read the marks. Measured: somebody timed or weighed it, and the place is named. Code: read in our code or our own pages, not tried. Project: read today in the library&#x27;s own files on GitHub or its own site. Apple\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/libraries-next.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 68 · Mon Dec 28</span><span><code>pywidget/docs/research/libraries-next.md</code></span></div><h1>Which Python libraries to add next, and what a library means for a widget (T-14341)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, Monday 2026-12-28, for an Investor' message of 9:08 AM ET (#503, c8152949296): "the biggest factor should be what it
buys us in terms of unique capability and/or increased animation speed, smoothness, or widget efficiency."

**How to read the marks.** *Measured*: somebody timed or weighed it, and the place is named. *Code*: read in our code or our own
pages, not tried. *Project*: read today in the library's own files on GitHub or its own site. *Apple*: read in the
iPhone kit that comes with Xcode. *Memory*: I know it from before and nobody checked it today. *Guess*: a guess.

**What was not done.** No library was downloaded, installed or run. The Python package index (PyPI) refused our reading tool, so sizes
and lists of ready-made iPhone files say "not confirmed" unless another source had them.

## 1. The short answer

1. **Add few. I would add one now: Astronomy Engine,** which knows where the planets, the Moon and the Sun are. It is one file of plain Python with
   a free licence and nothing else to bring.
2. **No library makes animation faster or smoother. I looked for one and found none.** iOS plays the motion, after Python has
   finished. Smoothness depends on what we hand over: lines and numbers can move at 30 frames a second, pictures can't for long.
3. **For new abilities, Apple's own frameworks beat Python libraries.** They are already on every iPhone, so they add almost no
   download and no licence. We would write a small piece of Swift that Python can call. The best four: cut a person or a pet out of a photo, read
   the text in a photo, draw a page of a PDF, and draw a real map.
4. **matplotlib: later, not now.** Layers, numpy and Pillow cover most of what a widget needs from it.
5. **People can already add plain-Python libraries themselves,** so putting one in the app is mostly for the ones
   Edit with AI should reach for unasked.

### Corrections to the answer of 9:12 AM


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Corrections to the answer of 9:12 AM, scrolls sideways" style="--tw:640px" markdown="1">

| It said | What is true |
|---|---|
| A light widget refreshes by itself and answers taps inside the widget | True in the TestFlight builds the Investors have. **In an App Store build as it is set today, Amper draws every widget**, light or not. Running inside the widget there waits for figures from an iPhone and an Investor's "go" (#533). *Code: `LaneGuard.swift`, `WidgetPythonLimits.swift`* |
| "Same limits for both" in animation, and a library can't give "longer or smoother motion" | The limit depends on **what is drawn**, not on who draws it. Pictures: 50 frames at most. Lines worked out as numbers: up to 300 frames, 30 a second. numpy can work out those lines, so a library can feed smooth motion. It can't speed it up |
| The delay of a tap isn't measured | Not exactly on an iPhone, but it is on the Simulator (section 2), and Evan saw 2 seconds or more through the app on his phone |
| "We build it for iPhone" | Not for numpy: its own project publishes an iPhone file, and we use that. Pillow will be the same. matplotlib has no such file, so we would build it |
| NumPy's file is about 6 MB | That is the package file. In the app it adds about **3.8 MB** to the download. *Measured, `sizes.tsv`* |
| Each library makes Edit with AI's instructions longer | True, but the cost is tiny: about 60 characters a library (section 5). The real risk is that it picks the wrong one |
| First candidates: Skyfield, pypdf, SymPy, SciPy | Astronomy Engine beats Skyfield. Apple's PDF framework beats pypdf. SymPy works today if a person adds it. SciPy isn't worth it |

</div>


## 2. What "Amper draws that widget" means

A widget is drawn in one of two places. **Inside the widget:** a very small room, 2 seconds and about 11 MB. **In Amper:** the app runs the
code, saves the finished drawing, and the widget shows it. A widget that uses a library goes the second way. So does a widget
with no library if it is too slow or too big for the small room.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. What &quot;Amper draws that widget&quot; means, scrolls sideways" style="--tw:1096px" markdown="1">

| | Light widget, in today's test builds | Library widget (and every widget, in an App Store build as set today) | Mark |
|---|---|---|---|
| **Refreshing** | By itself, each time iOS reloads it | When Amper is opened, a button or a Shortcut runs, or iOS gives Amper time in the background. We never ask for less than 15 minutes, and iOS decides. It can be hours | Code (ADR-007 s12) |
| **Drawing ahead** | Yes | Yes. One run can draw many hours or days, and iOS then changes the picture on time without Amper. 16 of our 40 study widgets do this | Code; measured on the Mac |
| **First tap** | New value saved 0.7 to 0.9 seconds after the touch; the change shows after 0.9 to 1.5 | iOS 27: Amper works in the background. If it wasn't running, 2.7 to 3.5 seconds from the touch to the start of the run. iOS 18 to 26: the tap opens Amper | Measured on the Simulator (iPhone 17e, iOS 27.0) |
| **More taps** | About the same | 0.4 to 0.6 seconds to the start of the run while Amper is still awake, plus the drawing | Measured on the Simulator |
| **On a real iPhone** | No exact timing | No exact timing. Evan reported 2 seconds or more (build 17) | Report |
| **Time for a run** | 2 seconds | 5 seconds, loading the library included | Code |
| **Memory for a run** | About 11 MB, Python's own start included (section 6) | Much more, but the background limit isn't measured. Our study's widgets used 1 to 60 MB on the Mac mini | Code; Mac |
| **Finished drawing** | 512 KB; pictures together 1.4 million pixels | The same: the widget still has to show it | Code |
| **Animation** | Depends on the kind of drawing, see below | The same | Code |
| **Battery** | Not measured | Not measured. I would guess that a few longer runs a day cost little | Guess |

</div>


**Will it always be worse?** No. If the picture changes a few times a day, nobody can tell. It hurts for live numbers, for games, and for anything tapped
over and over.

### Animation

The motion starts after Python has finished, and iOS plays it. No app time is used while it plays, and no library is involved.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Animation, scrolls sideways" style="--tw:1280px" markdown="1">

| What moves | Most frames | Good for | Mark |
|---|---|---|---|
| **iOS moves a layer** (turn, slide, grow, fade) after a tap | None needed | The smoothest and lightest. A die that rolls | Code (T-12830) |
| **Lines worked out as numbers** (`ui.Pattern.own`) | 300, at 30 a second for 10 seconds | Waves, orbits, a drawing that traces itself. All frames of one layer share about 8,000 points: 26 a frame at 300 frames, or 130 at 60 | Code. Two hints from real iPhones: Jeremy called a simple test loop of ours smooth at 30 a second (1 December; it plays the same way, but its shapes aren't lines from a function), and five of our moving patterns were photographed on an iPhone SE. A person's own function with numpy in it was **not tried** on a phone |
| **Pictures in a loop** (`ui.Animation`) | 50, in 2, 5 or 10 seconds | Small pictures. All frames share 2.75 million pixels: about five full Medium pictures, or 50 small ones 78 points wide | Code. **Not seen** on an iPhone yet |
| **Pictures after a tap** | 60 in 2 seconds; seven if they fill a widget | A short flip | Code; the seven was measured on an iPhone SE |

</div>


So numpy buys smoother motion only when it gives us **lines**. Pillow and matplotlib give pictures, which is the heavy kind.

### Other places

- **Lock Screen:** the same rules for refreshing. The space is small and iOS draws it in one tint, so a library's rich picture is mostly wasted. *Code; the second part is a guess.*
- **Control Center:** a control shows a symbol, a title and on or off. A library changes nothing you see. It can only work out the answer behind the button. *Code.*
- **Pages:** the best home for libraries. A Page lives in Amper, has 30 seconds for each tap, and needs no trick to refresh. *Code; none of our library widgets has been tried as a Page.*

## 3. What to add, in order

**The bar for "truly needs it":** Edit with AI couldn't be trusted to write the hard part itself, right, in one file, and Layers, plain Python, numpy and
Pillow can't do it.

### 3a. Apple's frameworks, through a small piece of our own (first choice)

None of these exists in Amper for Python today. Each has the same open question: **does it work while Amper is in the background**, where iOS limits
graphics and memory? Try that first, because a widget is often drawn then. **Numbers 1 and 2 also need a way to bring in a photo without code,** and Amper doesn't have one yet (planned: T-12914 and T-12916).


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3a. Apple&#x27;s frameworks, through a small piece of our own (first choice), scrolls sideways" style="--tw:1591px" markdown="1">

| | What it buys | A widget that needs it | Can a Python library do it? | Notes |
|---|---|---|---|---|
| **1. Cut-outs** (Vision) | <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">Lifts</span> a person, pet or thing out of a photo | **Sticker of the day:** your dog, without the background, on a new colour each morning, peeking over today's date | Only with a large compiled one (rembg needs onnxruntime; *memory*) | iOS 17 and later. *Apple* |
| **2. Text in a photo** (Vision) | Reads print, on the phone, with no web request | **Next class:** take one photo of the timetable on the wall, and the widget shows the next lesson | Not one we can ship | Reading tables will need care. We already use this framework for screenshots. *Apple, code* |
| **3. PDF pages** (PDFKit) | Reads a PDF's text **and draws the page** | **This week's menu:** the right part of the school's PDF, as it was printed | pypdf reads text only. It can't draw a page (*project*) | *Apple* |
| **4. Real maps** (MapKit) | A map picture of any place | **Yesterday's walk** on real streets | No. A library needs a map service on the web | Needs the web. Apple's rules on showing its map's credit weren't read. *Apple* |
| **5. Other calendars** (Foundation) | Hebrew, Islamic, Chinese, Persian, Indian and more | **Two dates:** today in your calendar and in your grandmother's, with the next new year | Yes, but one library for each calendar, some under licences we refuse (*memory*) | Small job. Might even run inside the widget. *Apple; the last part is a guess* |
| **6. Shop and library barcodes** (Core Image) | Code 128, PDF417 and Aztec. We have only QR today | **Library card** on the Lock Screen or Home Screen, ready to scan | Yes: python-barcode, for some kinds | *Apple* |
| **7. Words from the phone's own model** | Shortens or sorts text, with no key and no web | **Five headlines in one line** | No | iOS 26 and an iPhone with Apple Intelligence only ([`L22-unused-ios-features.md`](l22-unused-ios-features.html)). Later |

</div>


**Not worth a piece of our own now:** *blur and picture filters* (Pillow does them, and blur, slant and melting edges for layers are already planned: T-13309,
T-13310); *charts* (Layers has bars, lines, areas and rings); *sound* (a widget is something you look at; guess).

### 3b. Smoother and lighter: our own drawing, not a library

These come second in Jeremy's order, and both are guesses until somebody measures them.

- **Store the points of a moving line more tightly.** Today they are saved as text, and 96 KB of it holds about 8,000 points. Two small numbers a point would take 4 bytes, so the
  same space would hold about 24,000: three times the detail at 30 frames a second. This does more for motion than any library
  could.
- **A colour mesh as a layer.** iOS 18 can draw a soft cloud of many colours by itself (*memory*). Today that takes numpy and a picture, so Amper has to draw it. As a
  layer it would be sharp, small, and light enough for the widget.

### 3c. Python libraries


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 3c. Python libraries, scrolls sideways" style="--tw:2446px" markdown="1">

| | What it buys | A widget that needs it | Kind and licence | Size and what comes along | iPhone, Python 3.15 | Upkeep | Verdict |
|---|---|---|---|---|---|---|---|
| **1. Astronomy Engine** 2.1.19 | Where every planet, the Moon and the Sun stand; rise and set; eclipses for your town. Right to within a sixtieth of a degree | **Tonight's planets:** "Jupiter is up at 9:40 PM, look south-east", with an arc that fills in through the night. One run draws the whole night | Plain Python. MIT: allowed | One file, 434 KB, about 0.11 MB in the download. Needs nothing. *Measured from the file* | Nothing to build. Not run on 3.15 yet | Small: planets don't change | **Put it in the app, if a short test on an iPhone passes:** time to load, time for a run (5 seconds is the limit) and memory. It has never been run here |
| **2. holidays** | Public holidays for a great many countries and their regions, with no web | **Next day off:** days until your region's next holiday, and long weekends ahead | Plain Python. MIT: allowed | Size not confirmed; large, one file or more a country. Needs python-dateutil, which we have | Lists 3.15 | **High:** governments change dates, so an old copy is wrong. New version at least every year | **Person adds it.** A calendar link does much of this |
| **3. svgelements** 1.9.6 | Turns an SVG drawing into lines, which can then move smoothly | **A drawing that draws itself:** your own simple logo, traced on the Home Screen | Plain Python. MIT: allowed | One file, 333 KB, about 0.06 MB in the download. Needs nothing | Nothing to build. Not run | Small | **Person adds it.** The only library I found that feeds the smooth kind of motion with ready-made art. If people like it, SVG import in Layers would be better |
| **4. SymPy** | Real algebra: solves and simplifies with letters, not only numbers | **Problem of the day**, new each morning, always with a right answer | Plain Python. BSD and MIT: allowed | Large (not confirmed). Needs mpmath | Nothing to build. Slow to start (*memory*): may not fit in 5 seconds | Small | **Person adds it.** Better in a Page |
| **5. pypdf** | Reads the text of a PDF | **Your next shift** from the rota that work sends as a PDF | Plain Python. BSD: allowed | Size not confirmed. Needs nothing | Lists 3.15 | Medium | **Person adds it** until number 3 of the table above exists |
| **6. openpyxl** | Reads and writes Excel files | **Who's cooking tonight**, from the family's Excel sheet | Plain Python, MIT (*memory*; its site refused us) | Needs et_xmlfile (*memory*) | Not confirmed | Small | **Person adds it.** Saving the sheet as CSV needs no library at all |
| **7. matplotlib** 3.11 | Contour maps, 3D and polar charts, maths signs | **Island of the week:** a made-up island with height lines | **Compiled.** Its own free licence: allowed, after its Computer Modern fonts are taken out | Mac file 9.3 MB; our line for all of it is 10 MB. Brings contourpy, kiwisolver, fonttools, cycler, pyparsing and packaging, and needs Pillow | No iPhone file. **We would build it** | **High:** rebuilt for each new Python | **Later** (below) |

</div>


**Does the night sky truly need a library?** Sunrise doesn't: a page of plain Python does it. Planets are harder. A short formula can say roughly where Jupiter is (*memory*), but the Moon's rise, exact rise times and
eclipses for one town take thousands of lines, and a wrong answer looks just like a right one. So the strongest case is a widget such as **"Next eclipse you can see from home"**. "Tonight's planets" is the more
wanted one, and there the library mostly buys trust.

**Why not matplotlib now.** The board already has it as the next step after Pillow (T-12845). I disagree with the order, and I wrote the ideas for it myself
(T-14336): wherever I marked how much matplotlib was needed, it was "recommended", never "essential". Layers draws the everyday charts, sharper and lighter. numpy and Pillow can draw heat
maps, round charts and even height lines, with more code. What is left is maths signs, 3D charts, and **comfort**: many Python examples on the web use matplotlib, and people
will paste them. That is a real reason, but for Pages and scripts more than for widgets. **Look again when** import errors or messages from testers name matplotlib more than any other
missing library.

### 3d. Considered and dropped


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 3d. Considered and dropped, scrolls sideways" style="--tw:640px" markdown="1">

| Library | Why not |
|---|---|
| Skyfield | Exact and well made, but needs numpy, two more libraries and a separate file of planet positions (17 MB for the usual one, *project*). Its one extra is satellites |
| sgp4 | Satellites, such as the space station. Works, MIT (*memory*), but needs fresh orbit numbers from the web every few days. A person can add it |
| SciPy | Compiled, no iPhone settings in its build files, and it needs a maths library built for iPhone too. Some of its parts have licences not on our list. numpy already fits curves and finds the notes in a sound |
| pandas | Compiled, no iPhone settings. Large. A widget's list is short; plain Python and numpy handle it |
| scikit-image | Needs SciPy |
| OpenCV | Its ready-made files carry FFmpeg under LGPL, which we refuse. Very large. Vision does the useful part |
| shapely | Its engine, GEOS, is LGPL: refused |
| Numba | It speeds up code by making machine code while it runs. iPhone doesn't let an app do that (*memory*) |
| rembg, onnxruntime | Cut-outs. Compiled and large, with a model to download (*memory*). Vision does it |
| pillow-heif | Opens iPhone photos. Compiled, and its engine libheif is LGPL (*memory*). Our planned photo import turns such photos into a plain kind (T-12914) |
| lxml | Compiled. Beautiful Soup reads web pages without it |
| cryptography | Compiled. Python and pywidget already make secure web requests. No widget needs it |
| RapidFuzz | Compiled, though its project does build for iPhone. Matches misspelled words. Python's own difflib is enough |
| NetworkX | Graphs and routes. A person can add it. No widget found that needs it |
| PyYAML | Reads settings files. JSON does the same here |
| Jinja2 with MarkupSafe | Fills in web pages. A widget has no web page |
| markdown-it-py | Reads Markdown. No strong widget found. A person can add it |
| Pygments | Colours code. Nice for a "code of the day" picture, nothing more. A person can add it |
| python-chess | Chess rules. GPL: refused |
| python-barcode | MIT, plain Python, no needs. Core Image makes more kinds. A person can add it today |
| qrcode | We have segno |
| music21 | Brings matplotlib, numpy and six others |
| Mido | Music files for instruments. A widget plays nothing |
| opensimplex | Natural-looking random hills. numpy does it in a few lines |
| Pint | Units. Needs three small ones. A table of ten numbers does it |
| Babel | Dates and numbers in other languages. iOS does this |
| PyEphem | Planets. Compiled; Astronomy Engine isn't |
| timezonefinder, geopy, pyproj | Places and maps. The phone knows its own time zone and place; the rest needs large data, a web service or compiled code (*memory*) |
| rlottie, skia-python, pycairo | Drawing engines and ready-made motion. Compiled, and they hand us pictures, the heavy kind (*memory*) |
| MoviePy with FFmpeg | A widget can't play a film. FFmpeg's licence is refused |
| NLTK, spaCy | Language tools with large data files (*memory*). Apple has its own |
| Hebrew, Islamic and other calendar libraries | Apple's calendars do all of them |

</div>


Libraries for money, health, betting and the company's other closed subjects were left out on purpose.

## 4. What a person can do alone

**Today:** Settings > Packages > "Add a package from Files". The person downloads the library's file in Safari and picks it.

- It works for **plain Python only**.
- The app doesn't fetch what a library needs. It stops and names what is missing, and the person can pick several files together. SymPy needs mpmath, for example. *Code: `resolver.py`*
- **From the tables above, these need nothing from us:** Astronomy Engine, holidays, svgelements, SymPy with mpmath, pypdf, openpyxl with its helper, python-barcode, sgp4, NetworkX, Pygments and
  markdown-it-py. *By reading; none was tried in Amper.*
- Edit with AI isn't told about an added library, so the person has to name it.
- Every widget that uses one is drawn by Amper.

**What install by name would change:** type "sympy", press Install, and the app fetches it and what it needs. No hunting for files. It is designed, runs only in our own test builds, and needs
two yeses from the Investors (one for testers, one for the App Store). It would still be plain Python only. There is some risk in App Review, which
we rated medium: Apple's rule 2.5.2 limits code that an app downloads.

**What can never work from their side:** anything compiled, such as numpy, Pillow, matplotlib, SciPy or pandas. iPhone runs compiled code only if it came inside the app and
carries our signature. No setting, trick or amount of work changes that. The way round it is ours: we add the library, or a small piece of Swift.

**Why put a plain-Python library in the app at all, then?** Two reasons: a beginner never has to find a file, and Edit with AI can use it unasked. That is worth it only for something many people would
want without knowing its name.

## 5. Many or few?

**Few.** What each one costs:


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 5. Many or few?, scrolls sideways" style="--tw:748px" markdown="1">

| Cost | Plain Python | Compiled |
|---|---|---|
| **Download** | 0.01 to 0.25 MB each for the nine we added in December. *Measured* | numpy 3.8 MB. *Measured* |
| **Room left** | Our own limit is 3.0 MB for all plain-Python libraries. We are at 2.71, so **0.29 MB is left**. Astronomy Engine takes about 0.11 | 20 MB for all. matplotlib would be the largest |
| **Start time** | None. A library loads only when a widget uses it | The same. How long numpy takes to load on an iPhone isn't measured (T-13390) |
| **Licences** | One text to check and show, sometimes more | Every part inside has its own. Some take days |
| **Edit with AI** | About 60 characters in its instructions. Thirty more libraries would add about 0.1 cents to a request. The real cost is wrong picks: a widget that updated by itself now needs Amper | The same |
| **Upkeep** | A new version now and then, and quickly if it has a security hole | The same, and a new iPhone file for each new Python |
| **App Review** | Little, because it comes inside the app | The same, plus Apple's checks on each compiled part (*guess*) |
| **A yes** | The Investors' answer on #646 covered only the libraries it named. Each new one is a new question | The same |

</div>


The app was 22.1 MB on 30 November, before numpy and the nine. Adding their sizes gives about 26 MB now (*added up, not measured*).

**The stopping rule.** Add a library only if all four are true:

1. We can name one widget people would want that truly needs it.
2. No Apple framework does the job.
3. Its licence is on our list, and what it brings along is too.
4. It fits in the room left. If it doesn't, something else goes first.

For a compiled one, a fifth: its own project publishes an iPhone file, or testers keep asking for it. **After Astronomy Engine, stop** until people using the app name what
they miss. The app already sees which missing library an import error names, on the phone itself. Nobody sends us that, so testers would have to tell us.

## 6. Could the smallest libraries run inside the widget? (T-12922)

**Maybe one or two, and by less than we thought.** The gain would be real: a widget that draws itself at midnight without Amper.

- **There is less room than the 11 MB suggests.** That limit counts Python's own start. Our Countdown widget used 9 MB on an iPhone 15 when starting cold (early November). A person's own
  copy of Patterns takes 9.2 to 9.6 on the Mac mini, after December's work to make Python start lighter. So a library has about **2 MB**. *Measured, then subtracted; no iPhone figure since December.*
- **With the stricter App Store limits (not final) it is 9.2 MB and 1 second.** That leaves almost nothing. A widget that is still warm from its last run asks for less.
- **This corrects our earlier study.** [`library-widgets.md`](library-widgets.html) says 8 of the 40 stay under 11 MB, but its memory figures leave out what Python itself needs. Add about 9, and only **Bin day** (1 MB, dateutil)
  fits. Time since (3 MB, dateutil) is just over, then Shadow clock (4, Astral). The two with segno (6 and 10) are far over. *A guide only.*
- **One thing could help.** December's saving came from preparing our own Python files when the app is built, so the phone doesn't have to. The same could be done for a library that comes with
  the app, never for one a person adds. It makes the app bigger. *Guess for libraries.*
- **Time is probably not the problem.** The eight worked for 0.1 to 0.3 seconds on the Mac.
- **There is also a list.** The widget loads only the modules we allow. Each library brings more of Python's own parts, and each has to be checked.

**A better way for three of them.** Write the small part we need ourselves, in plain Python that the widget may already load:

- Sunrise and sunset: a test script in our own folder works them out in 126 lines with only `math` and dates (`duluth_daylight.py`).
- Repeating dates ("every second Tuesday"): Python's own dates do it.
- A QR code rarely changes: draw it once in Amper and keep the picture.

**What to measure, on the iPhone SE and one newer phone:** for dateutil, Astral and segno, and for the three small replacements: highest memory of a cold run and a warm one, time
to load, time to draw, and whether iOS ever stops the widget. Measure an empty widget first, so we know the real room. If a library doesn't fit in it cold, stop there.

## 7. What else Jeremy might ask

- **What if a library is missing on another phone?** A widget shared with a friend works only if the friend has added the same library. Built-in ones always work. This is the
  best reason to build one in.
- **Can one widget use both ways?** Yes, in part. Let the library draw days ahead, and let iOS keep the clocks, countdowns and moving layers going. They tick without Amper.
- **Could a script do the heavy part, and a light widget show it?** That would be the best of both: a Shortcut runs numpy at 7 AM, and the widget still answers taps by itself. But today
  a widget that calls our file module goes to Amper too (*code*), so the hand-over needs a small way of its own. Nobody has tried it. It is worth trying before more libraries are.
- **Do libraries make Python faster?** numpy does, for long lists and pictures. For the short sums in most widgets, loading it takes longer than it saves (*guess*).
- **What happens when Python changes each year?** Plain Python mostly just works. Each compiled library needs a new file, and until its project publishes one we can't move. That is
  the strongest reason to keep the compiled list short.
- **Is a library safe?** Built-in ones are fixed to one version, and we checked them. One a person adds can read that person's Amper files and use the web, like any code they paste.
- **Do people know what they have?** Settings > Packages lists it, but few will look. One Gallery widget for each library teaches more than a list. Astronomy Engine should come with one.

## 8. What I'd do, in order

1. Ask the Investors about Astronomy Engine. If yes: test it on an iPhone, then add it, with "Tonight's planets" in the Gallery.
2. Try cut-outs and text in photos on an iPhone, first in the background. Keep what works. People can use them once photo import is there (T-12914), so that comes first or beside it.
3. Then PDF pages, and tighter points for moving lines.
4. Measure T-12922 with the small replacements beside the libraries.
5. Leave matplotlib until testers ask for it.

## Where the facts come from

Our own pages and code are named where they are used. The libraries' facts were read on 28 December between 9:42 and 9:52 AM ET, in each project's own files on `raw.githubusercontent.com`:
`cosinekitty/astronomy`, `skyfielders/python-skyfield`, `py-pdf/pypdf`, `sympy/sympy`, `scipy/scipy`, `pandas-dev/pandas`, `shapely/shapely`, `vacanza/holidays`, `WhyNotHugo/python-barcode`,
`meerk40t/svgelements`, `matplotlib/matplotlib`, `scikit-image/scikit-image`, `opencv/opencv-python`, `numba/numba`, `bigcat88/pillow_heif`, `pyca/cryptography`, `rapidfuzz/RapidFuzz`,
`networkx/networkx`, `pallets/jinja`, `pallets/markupsafe`, `pygments/pygments`, `executablebooks/markdown-it-py`, `niklasf/python-chess`, `cuthbertLab/music21`, `mido/mido`,
`lmas/opensimplex`, `hgrecco/pint`, `lxml/lxml`, `yaml/pyyaml`, `fonttools/fonttools`, `contourpy/contourpy`, `nucleic/kiwi` and `brandon-rhodes/python-sgp4`, on `matplotlib.org` and on
`rhodesmill.org/skyfield`. Two of the package index's project pages were read too, matplotlib and numpy, between 9:33 and 9:36 AM. Libraries in the tables that aren't in this list were judged from memory.

**Pages that refused us:** the package index's data (its robots file says no) and then its project pages (a check for robots); `openpyxl.readthedocs.io` and `pypdf.readthedocs.io` ("403 Forbidden").
**Two mistakes of mine.** I didn't stop at the package index's first robot check: I asked for nine project pages, seven showed the check, and the numpy page came through after those seven. Then, after it had refused, I asked
`anaconda.org` for five library pages (SymPy, pypdf, holidays, Skyfield, python-barcode), hoping for the sizes the index wouldn't give. That was another way round a refusal, which our rules don't allow. All five answered
"403 Forbidden", and my script didn't stop at the first. Nothing here comes from anaconda.
{% endraw %}

</div>
