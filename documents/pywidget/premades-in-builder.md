---
layout: "default"
title: "Every Gallery premade in the Builder: what builds today and what each still needs"
section: "documents"
description: "Slice 2 (12-14, Idris with Maren): measured again on main with the Builder&#x27;s rounds 2 and 3 (T-4477-plain). They close N4 (the Shape block&#x27;s Lock Screen backdrop, T-8550, SHAPE_BACKDROP_SINCE) and add three Gallery\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/premades-in-builder.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 54 · Mon Dec 14</span><span><code>pywidget/docs/design/premades-in-builder.md</code></span></div><h1>Every Gallery premade in the Builder: what builds today and what each still needs</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-14, T-9429 (Investor an Investor #503 c7716815902, 6:01 PM ET 12-14: "all premades should be Builder friendly, and installing them still doesn't show the Builder as an option"). First slice. Measured on main at 9ed5dec653 (the Builder after T-4477 round 1: catalog 1 minor 21). Rounds 2 and 3 are not counted; where a premade's blocker may be one they close, the list below does not say so, because their contents were not read.

**Slice 2 (12-14, Idris with Maren):** measured again on main with the Builder's rounds 2 and 3 (T-4477-plain). They close N4 (the Shape block's Lock Screen backdrop, T-8550, `SHAPE_BACKDROP_SINCE`) and add three Gallery premades that bundle a design (Word duel and Claims, T-7998; Patterns, T-8096), so the table has 23 rows. Get now installs a held design as the copy's **one** widget ("What a person sees" below), from all three places a premade is got.

## The question and how it was asked

For each of the 23 Gallery premades (`pywidget/widgets/premade/catalog/*.json`): does a Builder design exist that **draws it the way its Python does**, at every size the Python claims, and compiles on main today?

"The way its Python does" is checked, not judged. `pywidget/tests/widgets/premade_builder.py` reduces a finished view of one size to its **picture** (each stack with its alignment and spacing, each Text with its words, font, colour, line limit, smallest scale and letter spacing, each symbol, shape and bar with its drawing numbers, in drawing order). The design is compiled with `pywidget_builder.compile_design` for every size, as the app's Builder sends them (all eight, `BuilderRunRequest.families`), drawn at each size the premade claims from the values the premade's own data function (`layers(state)`) gives for the premade's own sample (`premade_support.sample`) at the sample's moment, and diffed against the premade's own finished view of the same sample. Any difference fails `pywidget/tests/widgets/test_premade_builder.py`. What the picture leaves out is the same for every premade, so it is named once:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The question and how it was asked, scrolls sideways" data-n="1" style="--tw:685px" markdown="1">

| | left out | why it is not a different look |
|---|---|---|
| X1 | (compared since slice 3) `widgetAccentable` | The Builder has N1 now (`accentable`), so the picture compares it: a design marks the same pieces its premade marks. |
| X2 | the widget's VoiceOver summary (`accessibilityLabel` on the root) in the picture | Compared on its own since slice 3 (`premade_builder.summary`): the design's root `summary_from` (N2) must say what the premade's `describe()` says. A label deeper in the tree (a Button's name) is left out. |
| X3 | the card paint and the frame that fills it | The premade's `widgetCard` and the design's theme colour (Paper in light, Studio's grey in dark) are the same card. |
| X4 | the padding that gives the refresh button's corner up | The premade works it out from the words it holds (`clear()`); the design carries the most it needs (40 pt), a little more room for a short line. |
| X5 | a stack's unset spacing, a Spacer's minimum of 0, a centred stack's alignment | These are the defaults; the Builder writes them out (8 pt for the system's spacing between most views). |
| X6 | no colour set | The system's primary colour; the Builder writes it as `semantic("primary")`. |
| X7 | a bar's or a gauge's mark and track in the theme's own accent and well | A themed design writes them out (`foregroundStyle`, `tint`, `backgroundStyle` on a ProgressView or a Gauge); the premade sets none and the renderer draws an untinted bar in the same accent on the same track (TreeNodes, TreeWell). Any other colour is compared. |
| X8 | a text of one line (a line limit of 1, or a number or a date) whose frame holds the same alignment as its lines | The Builder writes its one alignment row both ways (the frame's and `multilineTextAlignment`); lines that never wrap draw the same. |
| X9 | a font of the system's body style in its default face | It is the font a text with no font draws in; a themed design writes it to keep the theme's display face off a text. |
| X10 | a colour on the Lock Screen's backdrop (`AccessoryWidgetBackground`) | The system draws its own material whatever the colour (the app's renderer, its stand-in in white at 0.17). |

</div>


`tracking` and `kerning` are one letter spacing and read as one, and a view held in a property (a Gauge's label) is compared without its block id (`k`), as every node is.

Three verdicts:

- **BUILDS**: a design is written (`<id>.blocks.json`, beside the premade's Python), compiles, and `test_premade_builder.py` holds its picture equal to the premade's at every size the premade claims.
- **NEEDS**: no design can draw it the same today; the blocker was checked in the code on main and is named.
- **NOT TRIED**: no design was attempted in this slice and no blocker found yet. It is not a "no": the list says what to look at first.

## The 23 premades

Counts: **BUILDS 2, NEEDS 7, NOT TRIED 14.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The 23 premades, scrolls sideways" style="--tw:1048px" markdown="1">

| id | name | sizes it claims | verdict | what it needs |
|---|---|---|---|---|
| quote | Quote of the day | Small, Medium, Large, Lock Screen rectangular | BUILDS | nothing. Its design reads `quote.layers`, twelve timed values (the eleven words and the summary VoiceOver says), one step now and one at each of the next seven local midnights, as the premade's own timeline has them; its quote mark takes the tint. |
| countdown | Countdown | Small, Medium, XL, XL portrait, Lock circular, rectangular, inline | NEEDS | **N5**: the events and the pinned one are its Page's settings, which a design does not get yet. The bar that fills between two dates (N3, `ProgressView.timer` in Small, XL, XL portrait and Lock rectangular) and the Lock Screen backdrop (N4, circular) exist now; no design of it was tried. |
| progress | Day progress | Small, Medium, XL, XL portrait, Lock circular, rectangular, inline | BUILDS | nothing. Slice 3: its design reads `progress.layers`, twelve timed values (each span's percent and dates, the time left, the day's share, the inline line and the summary), a step at each of the premade's own entry dates (now, then each quarter hour for four hours); the bars fill by themselves between their span's dates (N3); the hero, the bars and the gauge take the tint. It needed two Builder rows, now built: **N6** `fill_width` (Extra Large's two halves) and **N7** a Gauge's `value_style` and `value_format` (the circular gauge's 59% in headline). |
| day_phases | Day phases | Small, Medium, Large, Lock rectangular, inline | NEEDS | **N5**: the person's server and its settings. The timer bar Small, Medium and Large draw (N3) exists now; no design of it was tried. |
| sun | Sun and moon | Small, Medium, Large, Lock circular, rectangular, inline | NEEDS | **N5**: the place and "use current location" (and the location <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>). The Lock backdrop (N4, circular) exists now; the sun's arc and the moon are Path nodes (18 across its sizes), and whether the Shape block's arc and path-from-data can draw the same is not tried. |
| steps | Steps | Small, Medium, Large, Lock circular, rectangular, inline | NOT TRIED | first look: the pedometer reading and the kept readings: the premade imports `pywidget.device.pedometer`, which only the app lane runs (GalleryGet's decision 6), so the reading would have to be kept for the widget to read (T-8032's kept data, on main, not tried); the week's and day's bars (Chart bars exist, not tried). The Lock backdrop (N4, circular) exists now. |
| habits | Habits | Small, Medium, Large, Lock circular | NEEDS | **N5**: the habits, their marks and each row's link are the Page's settings and store (the Builder's link-from-data row exists, T-8027; not tried against these). The Lock backdrop (N4, circular) exists now. |
| shortcuts | Shortcuts | Small, Medium, Large, Lock circular | NEEDS | **N5**: the tiles are the person's shortcuts from the Page, each tile a link that runs one. The Lock backdrop (N4, circular) exists now. |
| storage | Storage | Small, Medium, XL, XL portrait, Lock circular, rectangular | NOT TRIED | first look: the disk reading is stdlib, but the 30-day line and the week's change need kept history (T-8032, on main, not tried) and the Chart line's gaps on days with no reading. The Lock backdrop (N4, circular) exists now. |
| altitude | Altitude | Small, Medium, XL, XL portrait, Lock circular, rectangular | NOT TRIED | first look: today's profile needs the location lane and kept readings (T-8032, on main, not tried). The Lock backdrop (N4, circular) exists now. |
| tictactoe | Tic-tac-toe | Small, Medium | NEEDS | its online match (`match_find`, `match_new`, `match_join`, `match_check`, `match_leave` and `online_body`): the Builder has no turn-based Game Center match yet (T-7993 is open). The local game alone is Chess's shape (a Board, `layers(state)`, `play`) and was not tried. |
| weather | Weather | Small, Medium, Large, Lock rectangular, inline | NEEDS | the forecast: ADR-008 section 24.3 holds it, because a data function cannot meet MET Norway's terms with what the runtime gives it. |
| distance | Distance | Small, Medium, XL, XL portrait, Lock rectangular, inline | NOT TRIED | first look: the arrow turned by the bearing (a layer turned from data exists, T-8028); the places are the Page's settings (N5) read in the location lane; the stale stamp. |
| github | GitHub | Small, Medium, XL, XL portrait, Lock rectangular | NOT TRIED | first look: the repos are the Page's settings (N5); the data is `api.github.com` through the app lane, with a kept history. |
| clocks | World clocks (Overlap clocks) | Small, Medium, Lock rectangular, inline | NOT TRIED | first look: 24 Path nodes across its sizes for the hour strips (a Chart of bars with a colour per value exists, T-8420) and times that tick by the minute (a live clock Value is the survey's `live-clock` gap). |
| sites | Site status | Small, Medium, Large, Lock rectangular, inline | NOT TRIED | first look: the sites' state and hourly strip need app-lane requests and a kept history. |
| dice | Dice | Small, Medium | NOT TRIED | first look: the Flipbook tumble is the Animation block's "press" start (T-8025); 86 ZStacks, offsets, rotations and scales to match. |
| dot | Dot | Small, Large | NOT TRIED | first look: a Board of 100 cells at its largest (the Board's <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> is 10 by 10) with the dot's place as the widget's own state; Large. |
| chess | Chess | Large | NOT TRIED | its design today (T-7894) draws Small and Medium at 15 pt squares, which the premade does not claim; the premade is Large only, 30 pt squares, and draws the last move under the dots. |
| checkers | Checkers | Large | NOT TRIED | as Chess: a Board at Large with the premade's picked, target and last-move looks. |
| claims | Claims | Large | NOT TRIED | its design (T-7998, `claims.blocks.json`, output `map`) is checked by its own test (`test_premade_gamecenter.py`) and added in a test build only, as a second widget; no picture test holds it equal to the Python yet. First look: the 6 by 6 Board and the Builder's online game actions. |
| patterns | Patterns | Small, Medium, Large, Lock circular | NOT TRIED | its design (T-8096, `patterns.blocks.json`, Sky ridges) is checked by `test_premade_patterns.py` and added in a test build only; the Page picks one of six patterns, each its own design (`patterns/*.blocks.json`), and one design file can hold only one. First look: one design per pattern as a display, the Page's choice as the setting that picks it (N5). |
| wordduel | Word duel | Medium | NOT TRIED | its design (T-7998, `wordduel.blocks.json`, output `duel`) is checked by `test_premade_gamecenter.py` and added in a test build only. First look: the 7 by 4 letter Board and the online turn actions. |

</div>


The six launcher premades (`pywidget/widgets/premade/launcher/`, Mosaic, Prompt, Pegboard, Dial, Now, Words) are not Gallery premades: they have their own catalog and ship only in a build with the launcher editor (`project.yml`, `LauncherEditorGate`). They are left out of this list; `pywidget/docs/research/premades-builder/launcher.md` is their analysis.

## What every blocked premade shares (Builder needs)

- **N1** accent tint on a text or symbol (X1). **Built in slice 3** (catalog minor 37): `accentable`, Tint on a Tinted Home Screen, a switch on a Text, Value, Symbol, Gauge, Progress bar or Shape.
- **N2** the widget's VoiceOver summary from data (X2). **Built in slice 3**: the Layers block's `summary_from`, VoiceOver Says in the widget's Follows Data.
- **N3** a Progress that fills between two dates and keeps filling by itself (`ProgressView.timer`): countdown, progress, day_phases. **It was there already** (T-7930: a Progress bound to a span `{"start", "end"}`); slice 1 missed it. `test_tint_and_summary.py` holds it.
- **N4** the Lock Screen's own backdrop (`AccessoryWidgetBackground`) as a layer: the circular size of eight premades (countdown, sun, steps, habits, shortcuts, storage, altitude, progress). It is the survey's `accessory-backdrop` gap (`widget-survey/gaps.md`, rank 10). **Closed by rounds 2 and 3** (T-8550: a Shape's backdrop, `SHAPE_BACKDROP_SINCE`); no row lists it as a blocker now, and the rows say it exists where it was the first thing named.
- **N6** a piece that fills its container's width (`frame(maxWidth: .infinity, alignment:)`), as Day progress's Extra Large lays out its halves. **Built in slice 3** (catalog minor 38): `fill_width`, Fill the Width, under Size.
- **N7** a gauge's value inside drawn as the premades draw it: in a text style with even digits, whole (Habits' "1/6", Steps' "7.8k", Sun's "5:59", all headline), and a number as a percent (Day progress's 59%). **Built in slice 3**: the Gauge's `value_style` and `value_format`, under Value Inside.
- **N5** the premade's own settings in the design. Fourteen premades declare settings in the catalog (chess, clocks, countdown, day_phases, dice, distance, dot, github, habits, patterns, shortcuts, sites, sun, weather); a data function can read `settings` (T-7929) and a design declares settings (T-8417), but Get binds only `def layers(state):` today (`GalleryGet.designData`) and writes no settings list into the design. This is Get's work, not a Builder feature, and the next step for countdown, day_phases, sun, habits, shortcuts, distance, github, clocks, sites and weather.

## What was changed

1. This page and its table (`test_premades_in_builder_doc.py` keeps it true: every Gallery premade is a row, and the BUILDS rows are the premades whose design a picture test holds).
2. Quote's design: `pywidget/widgets/premade/quote.blocks.json`, written from `pywidget/tests/widgets/premade_designs/quote_design.py`; its data function `layers(state)` in `quote.py`; the picture test.

The file is `<id>.blocks.json`, not `design.json`: it is the name Get's bundle phase copies (`project.yml`, `*.blocks.json`) and `ProjectStore.designSuffix` reads, and one folder holds all the premades.

## What a person sees

**One widget, not two** (T-9429 decision, flagged to the Investors). Get makes the copy and, for a premade whose design is held equal to its Python (`PremadeDesigns.held`: Quote today), makes the design the copy's one widget: the output keeps the premade's name and title (so a Home Screen layout that names it, and its settings key, are the same), its view is the design compiled as `widget.py` (the file the Builder's own new widget has), the design is `blocks/<id>.blocks.json`, and the premade's Python stays beside it as `<id>.py`, the widget's data function (`layers(state)`; Get's rule also takes `layers(state, settings)`, but no Page settings are carried into a design yet: N5 is not built and nothing tests it, so a premade with a settings Page is not held today), never a widget of its own: an edit of it sends nothing by itself (`WidgetScriptSave.isDataFile`). The project and the widget open straight on Layers. There is no "<name> layers" second widget for a held design.

All three places that get a premade add the design: the Gallery's Get (which waits for the compile, at most 30 s, and reads Adding… meanwhile), the Gallery's layouts <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> and the Home Screen Designer's Get. The last two make the copy at once, as before, so the layout or the cell has it to name; the design follows a moment later, once the app's Python has compiled it (`GalleryGet.designFollows`), and its view is then sent to the same widget. A copy changed before the design arrives keeps what it has. The Designer's Undo takes back a copy that is as Get made it or as its design step left it.

The Builder widget is offered at all eight sizes, because the Builder compiles them all; it draws nothing at a size none of its layers names (Quote: the Lock Screen's circular and inline). Quote's premade has no Extra Large view, and the app draws a tree's Large view at Extra Large and Extra Large portrait when it has none of its own (`TreeTimeline.swift`, `ViewTreeEntry.root`, T-7409), so Quote's design shows its Large layers at both (`LIKE_LARGE`; `test_premade_builder.py` compares them with Large's picture).

A design that is not held (Chess, Word duel, Claims, Patterns) is still the copy's second widget, "<name> layers", beside the playable premade, and only in a test build.

## Open for a decision (not mine)

`PremadeDesigns.inThisBuild` (T-7894's L2, the Operator's decision, 12-09) keeps every premade's design out of an App Store build until the Builder can make Chess's layers play. Get now asks it per premade: a design held equal to its Python's by the test above is added in every build, and Chess's (with Word duel's, Claims' and Patterns') stays in test builds. That narrows the recorded L2 decision to the designs no picture test holds. The <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> that covers the narrowing is the Investor's of 2026-12-14 6:54 PM ET (`log/rulings.md`, an Investor, session thecompany-53), which sends the session to make every premade Builder-friendly "so a downloaded premade opens in Layers" and the survey's Builder-friendly widgets Gallery-ready, "and none that aren't yet": a design held equal by a test is Builder-friendly in that sense and is offered in every build; one that is not held is not, and stays out of an App Store build.
{% endraw %}

</div>
