---
layout: "default"
title: "Premade inputs: one Page per premade (T-4468, design half)"
section: "documents"
description: "Frames: mockups/premade-inputs/premade-inputs-A-phone.png (A Paper, light) and -B-phone.png (B Studio, dark), ten iPhone frames each at 390 pt, drawn by mockups/premade-inputs/draw_premade_inputs.py with the helpers and\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/premade-inputs.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 25 · Sun Nov 15</span><span><code>pywidget/docs/design/premade-inputs.md</code></span></div><h1>Premade inputs: one Page per premade (T-4468, design half)</h1><div class="byline"><span>By Maren, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-11-15. Idris builds it in T-4468; Pernille reviews the build (Commandment 13) and owns the small
premade changes in s6. Asked for by an Investor on #306 (4:55 PM ET 11-14, build 6 on his iPhone): "the user should be
able to select a location or create events for the other widgets. There is no UI to do this with (should be a Page
within the same project), or code to directly edit (widgets added from the Gallery should be customizable)". The
second half, code to edit, is T-0901 (Open source makes an editable copy) and is not designed here.

Frames: `mockups/premade-inputs/premade-inputs-A-phone.png` (A Paper, light) and `-B-phone.png` (B Studio, dark),
ten iPhone frames each at 390 pt, drawn by `mockups/premade-inputs/draw_premade_inputs.py` with the helpers and QA
of `ide/draw_ide.py`. QA results: `mockups/premade-inputs/qa.json`. The widget previews in the frames are **real
runs** of `pywidget/widgets/premade/countdown.py` and `sun.py` through the host runner (the tour fixtures'
`run_zone`), drawn by `widgets/render.py`; the city list is a search of the real `pywidget/ios/Data/cities.tsv`
with CitySearch's rules. Event names are invented placeholders (C42). Glyphs are render.py's plain-geometry stand-ins
for the SF Symbols named. No generative model.

**Inside approved work.** Screens drawn from the app's tokens and system components (creative/approved.md item 2:
"screens, states and widgets drawn from these tokens"). No new colour, face, icon or arrangement: the Page is an iOS
inset grouped form, with the same cards, rows, sheets and footers as Settings and the launcher editor
([`launcher/editor.md`](editor.html)). Strings are DRAFT, like every app string, since no copy guide is approved. The visual
direction question (#291, Restructuring 22) is open; this Page uses only parts all three of its options keep.

**The premades' colours (T-4681, Idris, 2026-11-19).** #291 was answered on 2026-11-16 at 10:42 PM ET
(creative/approved.md item 9): "For now, the pre-mades should use Paper/Studio as the default for light/dark mode",
with Studio plain black or dark grey, not purple. So every premade draws in Paper in light mode and in Studio's black
and dark greys in dark mode, on the Home Screen and in the Gallery's previews (the Lock Screen draws no colour of its
own: the system tints it). How it is built:

- The renderer chooses the theme from the widget's id: `pywidget.premade.<name>` takes Paper and Studio
  (`Premades.theme`, `TreeTheme.paperStudio` in `pywidget/ios/Shared/Premades.swift`); a person's own widget keeps
  the app's tokens, whose dark set is not changed yet (item 9: "the tokens are not changed yet").
- Paper is the tokens' light set as approved in item 2. Studio is the tokens' dark set with every value that has a
  hue drawn as the neutral grey of the same relative luminance, the rule Maren redrew the 04-mockups by in T-4680
  (render.py `greyed`): the card's gradient #5B33E6 to #1E1450 becomes #5A5A5A to #1F1F1F, the accent #A08BFF
  becomes #9C9C9C, the grounds and text their greys, so every contrast pair stays within 0.1 of the approved one.
  The status colours (success, warning, danger) keep their hue, as in the mockups. Increase Contrast is greyed the
  same way from its own dark set.
- A premade names only semantic tokens and the widget card, never a colour of its own (`_premade.THEME`), so the
  theme decides every colour it draws. `pywidget/tests/widgets/test_premade_theme.py` checks that over every view,
  family and state of Maren's twelve; `PremadeThemeTests` checks the colours each appearance resolves to. Two later
  premades have colours of their own, the same in light and dark, and their catalog files say so (`follows_theme`
  false): **Patterns** draws its own sky and line over the whole card, and **Claims** gives each of its four seats a
  colour on the theme's card.
- On the Home Screen, two tests of `WidgetKitCheckTests`, `testTPremadeDrawsPaperInLight` and
  `testTPremadeDrawsStudioGreyInDark`, place each of the 22 free premades and read its card (iPhone 18 Pro Simulator,
  2026-12-22). In light, the 21 on the theme's card are 76 % or more Paper white and its well. In dark they are 55 % or
  more dark and under 0.1 % hued, but for Claims' four seat colours (6 %). Patterns is held to its own sky (79 %) and
  line (5 %) in both. The tests read the card only: the placed widget's frame also holds its label and some wallpaper.
  The dark test passed again on 2026-12-23, with Storage 1.4 % hued and Patterns' sky 72 % of its card.
  **Word duel's own look is not tested there**, though it is one of the 21: its one size is Medium, and the tests place
  a premade with no Small at Large, where it has nothing to draw. What they read is an empty card in the right colour.
- The Page's frames named at the top were drawn before this answer; their Studio is still the purple one.

## 0. The 1.0 showcase set (T-4672, Ines, 2026-11-17)

Dated line; brought up to date 2026-12-05 (T-4672, Ines) with the <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span> and lines since. From #278 (an Investor, 9:55 PM ET 11-16: the twelve built premades are not a limit and may not all ship;
1.0 ships many premades that show what Python and iOS widget features do together and demo what Pro unlocks) and the
Pro widgets ruling on #41 (12:27 AM ET 11-17: every premade works for everyone; a premade that uses a Pro feature is
tagged Pro, its inputs stay settable, its design, layout and code need Pro). The plan, with each premade's data
source, terms and Python and iOS features, is [`ops/plans/T-4672-showcase-premades.md`](../company/t-4672-showcase-premades.html).

**The three Pro features (#278; T-5504, Ines, 2026-11-21).** In an Investor's #278 words (9:43 PM ET 11-16): "Pro
should expand the use of "advanced" Python libraries, Buttons in widgets, and Python running within the widget." A
premade that uses any of the three carries the Pro tag. #324 settled only the third, below; it did not redefine
"Buttons in widgets". Whether a widget's refresh button is a Pro button: no, for anyone (#340 A, an Investor, 9:48 PM ET
11-21, c7073137251): it only reruns the widget's own update, which #324 A made free; Pro buttons are those that run a
widget's own handlers. Since 11-24 every premade draws a refresh button, top-right by default and movable to any
corner (#325 c7141696226; T-5816), and it adds no tag. s9.3 counts handler buttons only, not this one.

**Which runs count for the Pro tag: Python a widget button runs (A, #324; T-4796, Ines, 2026-11-20).** The Investors
answered "A" on <span title="A GitHub issue asking the Investors for something that is blocking work.">Urgent Request</span> #324 (an Investor, 12:36 AM ET 11-18, c6970133683,
(private) log/rulings.md, entry of
12:36 AM ET 11-18). "Python running within the widget" in Pro (#278, 9:43 PM ET 11-16) is Python a button on the widget runs
without opening PyWidget (ADR-011 s4). In the widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>, the lane's own runs (a widget's own updates, the timeline
runs ADR-007 s3 places in the widget whenever they fit) are not Pro for anyone: every widget, premades included, keeps
running in the widget first (#283, 10:46 AM ET 11-13), as Countdown did 69 times on the phone, free and untagged.
Tagged, in the words of the card the Investors answered: "Habit tracker, Focus timer, Flashcards, Day phases once it
has buttons (and Pattern of the day only if it uses an advanced library)"; the other eight are untagged. The plan's s1
carries the same passage, and the brackets below follow it.

**The new set, in build order** (Pro tag in brackets, #324 A):

1. **Day phases** (`day_phases.py`, new, T-4673, open; Pro once Today's three has Done buttons, T-4712): morning
   trains, a day view, evening trains, a night view, by time of day. Defaults: downtown B and D from 125 St, 6:00 to
   10:00 AM; uptown B and D from 34 St-Herald Sq, 5:00 to 9:00 PM. Its settings need two new field kinds, `time` and
   `stop` (plan s4.5; T-4704). The MTA's terms were read first (12-01): the app may not read the MTA's servers
   directly, so the times come from a test relay on the Mac mini at an address the person sets (#420; plan s4).
2. **Habit tracker** (kept; Pro): gains Done today (s9 below; T-4705, open).
3. **Focus timer** (new, T-4706, open; Pro): start, pause and skip buttons that run Python in the widget.
4. **Next 24 hours** (`weather.py`, new, built in T-4707, s3.8; no tag): a temperature and rain chart for a saved place, MET Norway data (L16).
5. **Sky** (`sun.py`, rework of Sunrise and sunset, built in T-4708, s3.2; no tag): the sun's arc, twilight, moon phase, daylight gained.
6. **Overlap clocks** (`clocks.py`, rework of World clocks, built in T-4709, s3.3; no tag): working hours across zones and the shared hours.
7. **Site status** (`sites.py`, new, built in T-4710, s3.9; no tag): up or down, the response time and a 24-hour strip for up to four sites the person names.
8. **Flashcards** (new, T-4711, open; Pro): Show answer, Again and Got it buttons, Leitner boxes run in the widget.
9. **GitHub repository** (kept, s3.6; no tag): adds a star-history line (built, T-4713).
10. **Shortcuts launcher** (kept, s3.7; no tag).
11. **Countdown** (kept, s3.1; no tag).
12. **Pattern of the day** (new, last, conditional; Pro only if it uses an advanced library that ships in 1.0). No
    line yet.

**Joined since, from the Investors' own asks** (2026-12-05, T-4672; plan s2.1 has each with its ruling):
13. **Dice and coin** (`dice.py`, built, T-6450; no tag; documents/app/premade-dice.md): dice and a coin that roll and
    flip on a tap inside the widget, a plain toy with no betting and no scores (an Investor #325 c7286669180, 11-30).
14. **A dot that moves where you tap** (T-7006), on a board of tap regions (T-6887).
15. **A widget pet** (T-6890; Pro by its line), after the dot.
16. **Board game**, tic-tac-toe then checkers (T-6891; `tictactoe.py` and `checkers.py`, built, s3.10 and s3.11), and
    **chess against the computer** (T-7004).
17. **A two-player game against a local server** on the Mac mini, a proof of <span title="One product idea inside a lane. C1 is the lane&#x27;s first idea.">concept</span> (T-6893).
18. **TV show ratings with its own Page** (T-5434, not started): its licensed data source is the Investors' choice
    first (gate 3).

Under #325 c7091558334 (an Investor, 11:24 PM ET 11-22) the final list of premades that ship is the Investors', near
release; until then every one of these is a proof of concept, not a finished product. Each, new or existing, must be
buildable from scratch in the Builder and use the premade themes, built fast first and brought into the Builder's
format after (#325 c7401494266, 11:39 PM ET 12-03).

**How Day phases refreshes (T-4793, Ines, 2026-11-21; plan s4.3).** *(12-05: the fetch is now `pywidget.feed.get`
from the test relay's address and the phases are `ui.Screens` (T-6712; T-6729, T-6731), so the binary `net.get` and
the in-widget feed decode named below are dropped; the "Updated" and "No recent times" rules and the Gallery page's
limits stand. The refresh tap exists on every premade now, above.)* The view changes at each phase start from
timeline entries, with no run. The train times come from the widget lane first. When iOS reloads the widget, its
script fetches and decodes the MTA feed inside the widget, at most once every 15 minutes, free for everyone (#324 A).
That holds only if four things are true: the fetch plus decode fits 2.0 s at P <= 11 MB, measured in T-4673; the feed
fits the extension's 256 KiB cap; `pywidget.net.get` can return the binary feed intact (at HEAD it returns text only);
and the lane is on in the store build (at HEAD it is on only in Debug and gate builds). Otherwise Day phases runs in
the app lane. It then fetches when PyWidget opens, when a Shortcuts automation runs Refresh Widgets, or on a refresh
tap (its face has none). An iOS reload then only redraws the saved times. Background refresh counts only once T-0793
is built and kept in 1.0. The widget always shows "Updated" with the time, and "No recent times. Open PyWidget to
update." after 30 minutes. Its Gallery page claims only what the build does, with no refresh figure and never "live"
(ADR-007 s10).

**Recommended to leave the Gallery** (code and tests stay in the repo): Day progress (folds into Day phases), Steps
and floors, Distance to a saved place (s3.4), Altitude, Storage, Quote of the day. *(12-05: none has left. The final
list is the Investors' near release (c7091558334), so this is the company's recommendation for it, and all six stay
in the Gallery until then; plan s5 and s10 item 6.)* Sections 3 and 9 below describe the built
premades as designed; the reworked ones get their Page fields in their own build lines. No Pro tag or offer is ever
drawn on a placed widget (Apple 4.4); the tag lives on the Gallery tile and the premade's page.

## 1. The reading, and what is built now

*2026-12-02, T-6807 (an Investor #325 c7354015890, 1:09 PM ET, "do it" to the proposal c7352449012): the settings
Page this document designs becomes the widget's **Settings section**, on the widget's own screen inside its project
(ADR-008 s23.2; Maren's drawing `documents/app/project-screen.md`). It is no longer a Page: a Page is something a
person builds, and a Page that changes a widget's settings edits the same file. The section holds both kinds of
setting a widget has: what it shows (this document's fields, kinds, saving, lock, place picker, privacy and strings,
all unchanged) and what taps and buttons do (ADR-011 s9's rows). The same rows also reach the Home Screen's Edit
Widget sheet where iOS allows (ADR-008 s23.5). Where this document says "the Page" of a premade, read "the
widget's Settings section"; s2.1's nav bar and preview well become the widget screen's display above the section,
and s2.5 and s2.6 are re-read below. Build: T-6822 (part of T-6808).*

- **"A Page within the same project."** In phase C a premade is a project ([`documents/restructuring/03-structure.md`](../restructuring/03-structure.html)
  s1: "A premade is a project"), and a Page is one of a project's outputs (#272: Pages in 1.0; #281: the Project
  first in phase C). A premade added from the Gallery has no project today. So this build makes each premade's
  settings screen **in the shape of that Page**: one screen per premade, drawn from a declaration the premade
  carries, writing the premade's own file, reached from the premade's widget and its Gallery page. In phase C the
  same declaration becomes the project's `settings`, the same screen becomes the project's settings Page, and
  nothing is rebuilt (s2.6).
- **One screen, seven declarations.** Idris builds one SwiftUI view, `SettingsPage`, and one place picker. Each
  premade declares its fields (s4); the screen draws them. No premade gets its own Swift screen.
- **The person's own data only.** Each Page collects what that premade reads and nothing more (s2.8).

## 2. The shared Page

### 2.1 Anatomy (frames 2, 3, 6, 8)

Top to bottom, pushed inside the Gallery's detail sheet (s2.5), large detent:

1. **Nav bar.** Back button with the premade's name; the title is the Page's label (`page.title.*`: "Events",
   "Place", "Cities", "Places", "Habits", "Repository", "Shortcuts"). No Save: the Page saves as it goes (s2.3).
2. **Preview well.** 358 × 194 on iPhone (the Gallery tile well), radius 16, `bg.sunken`. It shows the premade's
   `page_family` (Countdown Medium, Sun Small, Clocks Medium, Distance Medium, Habits Medium, GitHub Small,
   Shortcuts Medium) from a **preview** run of the saved file (ADR-007 s5.2: the tree goes to the screen only).
   Under it one caption line, footnote, secondary: `page.preview`.
3. **Sections** from the declaration (s4), each a card (radius 14, `bg.surface`, hairline) with an eyebrow header
   and a footnote footer. Rows 44 pt minimum; list rows 52 pt with a 30 pt symbol tile.
4. **A privacy footer where the data is a place:** `page.local` (Sun, Clocks, Distance).

Margins 16; 22 above an eyebrow, 6 below it, 6 above a footer. Accent only on the one add row, links and selection
(design-system-v0 s2.2). Danger colour only with the warning glyph and words.

### 2.2 Field kinds

Seven kinds cover all seven premades; `time` (T-4709) is the eighth. Each maps one to one onto a phase C component setting (s2.6).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2.2 Field kinds, scrolls sideways" style="--tw:1044px" markdown="1">

| Kind | Control | Writes | Rules |
|---|---|---|---|
| `text` | a TextField row; label left, value right; at AX sizes the label stacks above | a string | trimmed; no line breaks (a pasted one becomes a space); NFC; `max` counted in characters (grapheme clusters), typing stops at `max`; `required` blocks Save while empty; `format` names a normaliser and check (s3.6, s3.7) |
| `toggle` | a system Toggle row | `true`, or the key removed | removed when off, so the premade's own default holds |
| `choice` | a segmented control under an eyebrow (two or three options) | the option's value | the premade's default shows selected when the key is absent |
| `date` | a compact DatePicker row, and a "Time" toggle row that adds a time picker | ISO 8601 with the device zone's offset, plus `all_day` | date only: the picked date at 12:00 PM in the device zone (the tour's picker rule, `tests/fixtures/tour/make_tour_fixtures.py`) and `"all_day": true` (s6, Pernille item 1). With a time: that local time |
| `symbol` | a row that pushes a 4-column grid of the premade's options | an SF Symbol name | only names in `options`; the first is the default |
| `place` | a row that pushes **Choose a Place** (s2.4) | `{"name", "lat", "lon"}`, and `"zone"` when `zone: true`, or with `zone_known: true` when the hit has one (Sky) | lat and lon as `cities.tsv` gives them (2 decimals, about 1 km); a current location is rounded to 3 decimals (about 110 m) before it is written |
| `time` | a compact hour-and-minute DatePicker row (tapping it opens the system wheel); built in T-4709 inside a list item, for Overlap clocks | `"HH:MM"`, 24-hour, the wall clock the picker showed, in no zone | `default` (`"HH:MM"`, required by the catalog check) shows and is written when an item is added; the premade reads a missing or malformed value (`"9:00"`, `"24:00"`, `"+9:00"`) as that default. T-4704 adds it as a section row for Day phases, and its equal-start refusal |
| `list` | a card of rows (symbol tile, name, detail, chevron) and an accent "Add …" row last; tap a row for its edit sheet; swipe to delete; Edit in the nav bar to reorder where `order: "manual"` | a JSON array of item objects | `min`, `max`; at `max` the add row is disabled and the footer says why; `unique` names a key compared case- and accent-folded; without `order: "manual"` the Page sorts by the key named in `sort` |

</div>


Two helper kinds sit inside these: `pick` (a menu row whose options are one list's items, writing an item's key;
Countdown's pinned event) and `days` (Habits' week of check-ins, s3.5).

**Edit sheet for a list item** (frames 4, 5). The launcher editor's sheet ([`launcher/editor.md`](editor.html) s4): Cancel, title
("Add Event" or "Edit Event"), Save, disabled until every required field is valid. Fields in declaration order.
Checks run when a field ends editing and again on Save; a refusal is one line under its card, `status.danger` text
with the warning glyph, `role=alert`, and the card's edge turns `status.danger`. The edit sheet of a saved item ends
with a destructive "Delete …" row; it asks first only when the item carries history (Habits). Cancel or a swipe down
on a sheet with changes asks Discard Changes or Keep Editing.

### 2.3 Saving, and how a change reaches the placed widget

The Page has no Save button, like iOS Settings: a toggle or choice saves when it changes; a list saves on its edit
sheet's Save, on delete, and when Edit ends after a reorder; a lone `text` field saves when it ends editing and passes
its check.

Each save, in this order:

1. **Write.** Read `premade.json` from the premade's App Group folder (`files.shared(script_id)`, the folder
   `_premade.Store` opens); replace only the keys the Page owns (s4.2); keep every other key (the GitHub cache, a
   sensor's kept reading); write a temp file and rename it, as `Store.save` does. The write takes the
   file's own lock (s2.3.1), which a widget run that saves its cache takes too, so the two never interleave. It was
   also queued on the run queue until 2026-12-29 (T-14775): behind any run, for at most 5 s, and then the change was
   taken back. The lock never needed it. A file that exists and does not parse is never overwritten: the Page shows
   `page.unreadable` and saves nothing.
2. **Run.** Queue a widget run of that premade (`WidgetWriter.refresh([id], trigger:)` with a new trigger,
   `.settingsSaved`), the way `launcherSlotsChanged` re-runs launchers after a slot edit (T-4218). It writes
   `tree.json`, then `WidgetCenter.reloadTimelines(ofKind:)`.
3. **Preview.** Rerun the well's preview once the write lands. While it runs, the well keeps the last tree (Gallery
   s5.9 9.4, "Rerun over a live tile"): no spinner unless there is no tree at all.

Every placed copy of a premade shows the same settings: there is one file per premade (`files.shared` is keyed by the
premade's id, not by the placed widget). That is today's model and this build keeps it (s7 item 3).

A save that fails (no App Group, disk full) leaves the file as it was, shows `page.cantsave` under the section, and
puts the control back to the saved value.

#### 2.3.1 The file lock both writers take (T-4468 H1; Python half landed, Swift half next)

Two processes write `premade.json`: the Page (Swift) and the premade's own run (Python, `_premade.Store.save`, done
by `_premade_lock.save`). The run queue orders only the app's own runs, and a widget run holds the copy it read for
seconds (a fetch, a sensor wait), so whole-file writes lose updates. Every writer of `premade.json` follows this
contract:

- **Lock file.** `premade.json.lock` in the same folder as `premade.json` (the folder `files.shared(script_id)` answers).
  Open it with `O_RDWR | O_CREAT`, mode `0600`. Never delete it, and never lock `premade.json` itself: the rename
  replaces that inode, so a lock on it locks the old file.
- **Lock kind.** BSD `flock(fd, LOCK_EX)` on that descriptor, exclusive, whole file. Not `fcntl(F_SETLK)` or `lockf`:
  those POSIX record locks belong to the process, and the app process holds both the Page's writer and the app's
  Python runs, so they would not exclude each other. `flock` belongs to the open file description, so two opens in one
  process exclude, as two processes do. Release by `close(fd)` (or `flock(fd, LOCK_UN)` then close).
- **Waiting.** Poll `LOCK_EX | LOCK_NB` (Python: every 10 ms, for at most 2 s). A writer that cannot get it in its
  deadline writes nothing (Swift: `.writeFailed`, `page.cantsave`; Python: the run's history waits for its next run).
- **Under the lock, in this order:** read `premade.json` again; if it is missing, start from `{}`; if it exists and is
  not a UTF-8 JSON object, write nothing and stop. Merge: for each key the writer owns, set it to the writer's value
  (or remove it, as the Page removes `pinned`); every other key keeps the value the file has **now**, not the one the
  writer read earlier. The Page owns its s4.2 keys; a Python run owns exactly the keys it `set()` during the run.
  Write a temp file in the same folder, then flush it, then rename it over `premade.json`, then release. Both halves
  keep this order (2026-11-18, T-4533; T-5011: both halves are tested; Python by test_premade_store_lock.py with fcntl and fsync both raising, Swift by PremadeSettingsTests.testTheRealSyncFailsOnAClosedDescriptor, which passed on the runner): (1) write the whole merged file to the temp file and flush
  the writer's buffer; (2) sync the temp file's descriptor, `fcntl(F_FULLFSYNC)` first (on Apple systems plain
  `fsync` only hands the bytes to the drive, which may reorder them after the rename), then plain `fsync` if the
  filesystem refuses F_FULLFSYNC; (3) fail closed: an error from both means no rename, the temp file is removed,
  `premade.json` stays byte for byte, and the writer reports failure (Swift `.writeFailed`; Python `save()` returns
  `False` and keeps its keys dirty for the next save); (4) rename, then release. No fsync of the folder after the
  rename: a rename lost in a power cut leaves the old file complete and readable, so the writer's change waits for its
  next save, and a second full flush under the lock would only make the other writer wait. Python: `_premade_lock._sync`;
  Swift: `PremadeSettingsFile.sync`.
- **Hold.** Only the read, merge, write and rename: milliseconds. Never across a fetch, a sensor wait or an `await`.
  An app suspended while it holds a file lock in the App Group container is killed (`0xdead10cc`), so the Swift
  writer takes and releases the lock inside one synchronous block.
- **The writers (T-4570).** Three take it: the Page (`PremadeSettingsFile.write`, 2 s), a Python run
  (`_premade_lock.save`, 2 s), and a launcher premade's slot copy (`LauncherPremadeSlots.write`, 0.5 s, because it runs
  while the launcher store holds `launcher/slots.lock` and that lock's own waiters give up after 0.5 s). The order is
  always `slots.lock`, then `premade.json.lock`; no writer of `premade.json` takes `slots.lock`, so it cannot deadlock.
- **Temp files.** Python names its temp file `.premade-<16 hex>`. A `.premade-*` file older than 60 s, seen while
  holding the lock, belongs to a killed writer; Python removes it. The Swift writer may use any other name.
- **The widget lane.** `fcntl` is not on the lane's import list (`lane.py` `ALLOWED`), and the lane premades import
  `_premade`, which passes the lane's scan. So the locked save is its own file, `_premade_lock.py`; each premade that
  saves (Altitude, Distance, GitHub, Steps, Storage) imports it and sets `k.SAVE = _premade_lock.save`. Without it
  `Store.save()` writes nothing, never an unlocked whole file. No lane premade saves today (Countdown, Habits,
  Quote only read). A lane premade that must save needs `fcntl` added to `ALLOWED` first (70,112 bytes on the device
  slice, already shipped), a lane decision.

**Dated line, Maren, 2026-11-17 (T-4763, from T-4601 H1, `reviews/359a4e52fb-pernille.md`).** A key with two writers
merges by operation, never by value. The merge above sets each owned key to the writer's own copy, and that copy was
read before the lock. With one writer per key nothing is lost. With two, whichever saves last wins, silently (Pernille's
scratch run: a Done today mark lost and a rename kept). So for a key with two writers, each writer brings the change it
made (an operation), takes the lock, re-reads the file, and applies that change to the value it has just read. It never
sets the key to the copy it read earlier. In 1.0 exactly one key has two writers: Habits' `habits`, written by the
Page and by the Done today button (s9.2 gives both operations). For that key this replaces s2.3 step 1's "replace the
keys the Page owns" and s4.2's whole-list write. Every other key keeps one writer and the by-key merge. A second writer
for any other key needs its operation written here first. `habits.py` never `set()`s `habits`, so the Python by-key
save never touches that key. Test: s9.4.

**Dated line, Maren, 2026-11-18 (T-4763, checked against the code).** Restated so it cannot be misread: a key with two
writers merges by operation under the lock, never by value. The Swift half named in this heading has landed:
`PremadeSettingsFile.write` (T-4532) takes this lock in the app. The operation writer, `PremadeFileOp.apply`, and the
lock code it shares live in `Shared/` so that the widget extension can build them (s9.2).

Tests: `pywidget/tests/widgets/test_premade_store_lock.py` (a writer in another process holding the lock, a holder in
this process, an unreadable file, keys the run did not set, no locked save installed, orphan temp files, and which
premades import `_premade_lock`).

#### 2.3.2 When an all-day event stops being upcoming (T-4468 M5; rule changed by T-4835)

One rule for the widget and the Page. A timed event is upcoming while now is before its `at`. An event with
`all_day: true` (stamped 12:00 PM of the picked day, with the offset of the zone it was picked in) belongs to the date
written in its stamp, the `YYYY-MM-DD` before the `T`, wherever the phone is now. It stays upcoming until the phone's
local midnight, in its zone now, that ends that date: the start of that date plus a calendar day, not `+ 86,400`
seconds, which is an hour wrong on the two days a year the clocks change. Its day count, "Today", "Tomorrow", the bar's
end and the date shown are all read from that written date in the phone's zone.

- Swift owns the Page's half: `SettingsKinds.isUpcoming` (Idris, 86cf6f47bd; T-4835), used by the Past section and
  the save check: the written date at 12:00 PM in `calendar`'s zone (`SettingsKinds.writtenNoon`, built in a Gregorian
  calendar: the stamp's year is Gregorian, and read in the phone's own Buddhist or Japanese calendar 2026 is 1483 CE or
  the year 4044; T-4183 review H1), `startOfDay` of that, and the end is the start of the next
  day, found from that 12:00 PM (`startOfDay` of 12:00 PM plus one calendar day; T-4905). The skipped-midnight day: where the
  clocks spring forward at midnight (Havana, Beirut, Santiago, Cairo) a day starts at 1:00 AM, and the start plus one
  calendar day kept that 1:00 AM, so the Page ended an event an hour after the widget did (an all-day 8 March 2026 event
  on a Havana phone: Swift 9 March 1:00 AM, Python 12:00 AM). Tests: `testAnAllDayEventEndsAtMidnightOnASkippedMidnightDay`
  (Havana 7 and 8 March 2026, and the 25-hour New York 1 November 2026); the `...OnAPhone12HoursEast`, `12HoursWest`
  and `19HoursWest` cases in `PremadeSettingsTests.swift`, and the same three on a Buddhist and a Japanese calendar
  phone (`...OnABuddhistCalendarPhone`, `...OnAJapaneseCalendarPhone`).
- The Page reads a row's date in one place, `SettingsKinds.rowDate` (T-4904; review t4183-c8f89e0d-idris.md M1): a
  timed row's instant, an all-day row's `writtenNoon` in the phone's zone. `isUpcoming` (above) reads it, and so do the
  Page's three other readers: the row's date under its name (`SettingsKinds.detail`, in the phone's own calendar), the
  date editor's DatePicker selection and its Time switch (`SettingsKinds.withTime`), and the list's order
  (`SettingsKinds.sorted`, as `_upcoming` sorts: an all-day row at 12:00 PM of its written date). Before, those three read
  the stamp's instant in the phone's zone: on a Honolulu phone a Dec 18 picked in Tokyo showed Dec 17, and turning Time
  on and off wrote it again as Dec 17. Tests in `PremadeSettingsTests.swift`:
  `testThePageShowsAndEditsAnAllDayRowOnItsWrittenDateAfterTravel` and `testAnAllDayRowSortsByItsWrittenDateAfterTravel`
  (Tokyo to Honolulu, New York to Bangkok; the sort also Kiritimati to New York).
- The list is put in order when the Page reads it, not only when a row is saved (T-6755; review L1 of T-4904): an
  all-day row's place in the order depends on the phone's zone, so a list saved in Tokyo and opened on a Honolulu phone
  would keep the Tokyo order until the next edit. `SettingsKinds.rows` (every read of a list: the Page, the focus
  anchor, the tap routing) returns `sorted` in the phone's zone now, and every index the Page holds (edit, delete,
  anchor) is an index into that order. A `manual` list keeps its saved order. The file on disk is not rewritten by a
  read: it takes the new order at the next save. The date editor's DatePicker selection is `SettingsKinds.editorDate`
  (review L2), so a test reads it. Tests: `testTheListIsInOrderWhenThePageReadsItAfterTravelWithNoSave` and
  `testTheDateEditorSelectsTheWrittenDateAfterTravel`.
- Python owns the widget's half: `countdown.py` `_local` (12:00 PM on the written date in the phone's zone), which
  `_end` (`local_midnight(..., 1)`), `_goal`, `_start`, `_days` and the shown date read. Tests: `AllDay` in
  `test_premade_settings.py` (11:59 PM and midnight, a 25-hour day, a timeline entry at the boundary, a phone 12 h
  east, 14 h east, 12 h west and 19 h west of where the event was picked, each on its day, the day before and three
  days before, in every family's tree, `describe`, and the bar's start with no `set_at`; and the sort order, an
  all-day Dec 18 picked at +2:00 PM after a timed Dec 17 11:00 PM on a New York phone).
- Why it changed (Pernille, T-4533, 2026-11-17, from Idris's review t4468-lock-idris.md; work T-4835): the old rule
  took the local day, in the phone's zone now, that contains the stamp's instant. A phone 12 h or more east of where
  the event was picked read the next day; one more than 12 h west read the day before (exactly 12 h west lands on
  12:00 AM of the right day). The written date does not move. Both halves change in one commit, never one alone. Fixed
  before the App Store release, not before TestFlight: it loses no data, crashes nothing, and App Review does not see
  it, but a countdown that names the wrong day to a traveller is a visible wrong answer on the one widget whose whole
  job is the date.
- A stamp written with `Z` or no zone is read as the UTC date it says. `SettingsKinds.date` writes the picking zone's
  own offset, and at a zero offset (London in winter, Reykjavik, UTC) it writes that offset as `Z`
  (`2026-12-18T12:00:00Z`, `ISO8601DateFormatter`'s form), which names the same date. Either way the written date is
  the picked date (`testAZeroOffsetPickWritesZAndKeepsItsDate`). A `Z` or zone-less stamp written by hand is read as
  UTC.

### 2.4 Choose a Place (frame 7)

Pushed from a `place` row. A search field (`page.place.search`), then CitySearch's hits for the typed text: prefix
match on the folded name, largest population first, at most 20, each labelled "name, admin-1, country"
(`CitySearch.swift`, unchanged). Empty field: no list, one footnote, `page.place.empty` (7,342 = the data rows of
`cities.tsv`, counted 2026-11-15). No hits: `page.place.none`. The search makes no network request and needs no
permission.

The bundled city list was built from Natural Earth 5.1.2 and **tzdata 2026f** (line 1 of `cities.tsv`; rebuilt on
2026f by T-5262 on 2026-11-22, the zone table unchanged from 2026b; T-12396 on 2026-12-26 gave 400 of its 429 cities
without a zone one, and mended 45, from `pywidget/tools/city_zones.tsv`). The host tests hold line 1 to this name, not to
the build machine's current tzdata, so a macOS time zone update does not turn main red; rebuild with
`pywidget/tools/city_list.py` and change this name together.

Where the premade allows it, a **current location** is offered:
- Sun: it is the `use_current` toggle on the Page itself, not a row here (s3.2).
- Distance: a row "Use Current Location" above the hits saves the last When In Use fix as a place, rounded (s2.2).
  When location has never been asked, tapping it raises the system prompt (that tap only; 5.1.1); when it is off,
  the row reads `page.loc.off` with an Open Settings link and does nothing else.
- Clocks: none (a clock needs a zone, and the phone already shows its own).

Clocks needs a zone: a hit with no zone in `cities.tsv` (for example Fort Severn, Canada) is dimmed with
`page.place.nozone` and cannot be chosen. Sky (`zone_known: true`) writes the zone when the hit has one and never
dims a hit without one (s3.2).

Choosing a hit returns with the place filled, and puts the city's name in the item's Name field when that field is
empty or still holds the name the sheet copied from an earlier pick (the person may change it: "Home", "Mum's").
So Lisbon then Tokyo, with Name untouched, gives "Tokyo"; a Name the person typed, or edited after the copy, is kept
by every later pick. The sheet remembers only the one name it copied, and only while it is open: a Name the item
opened with is never replaced. Use Current Location has no city name, so it clears a copied Name (Save then asks for
one, `page.required`: "Home") and leaves a typed one. The Place row shows the place, never the Name: the picked
city's label ("Lisbon, Portugal"), else the zone, else the rounded coordinates (a fix) (T-4639).

### 2.5 Where the Page is reached from

*2026-12-02, T-6807: each route below now opens the premade's widget screen with its Settings section (ADR-008
s23.2), not a pushed Page; a project with only that widget opens straight on it (s23.4). Route 1's habit row still
scrolls to that habit. The Gallery card of route 2 opens the widget's screen in Projects once the premade is got.*

Now (before phase C):
1. **The placed widget.** A tap on any of the seven opens the app at the Gallery with that premade's detail sheet
   and its Page pushed on top (T-3671's route, plus one push). Habits rows already link to
   `pywidget://widget/habits/open?habit=<id>`: that opens the Page scrolled to that habit, its row outlined in
   `accent` for 1.5 s (Reduce Motion: the outline appears without movement). Shortcuts tiles keep running their
   shortcut; only the widget's background and its "Edit in pywidget" label open the Page.
2. **The Gallery detail sheet** (frame 1). A new card under the family chips: one row, the Page's label and a summary
   (`page.sum.*`), chevron; it pushes the Page. It shows only where the detail sheet shows Add widget (`mayAdd`,
   Gallery 9.4 hook), so a locked premade has no Page.
3. **The empty notice.** The seven notices already send the person to pywidget ("Add a countdown in PyWidget.");
   route 1 is that tap. Their words do not change.

In phase C: the premade's project page lists its outputs (03-structure s1, "The project page"), the widget and the
settings Page. Route 1 then opens the project's Page directly; route 2 stays.

Route 1 is the widget's **default action** in ADR-011 (T-4542, proposed): from phase C a person may choose another
action for the widget's tap and its buttons on the project page; with nothing chosen, route 1 stays exactly as above.

### 2.6 How it becomes an ordinary Page in phase C, unchanged

*2026-12-02, T-6807: superseded in its last row and its conclusion. The settings are not a `page` output: they
are the widget's Settings section, drawn by the same `SettingsPage` field kinds, with the same declaration and file
(the first two rows stand). The view can stay in `pywidget/ios/App/Pages/` as the field kinds' home.*


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2.6 How it becomes an ordinary Page in phase C, unchanged, scrolls sideways" style="--tw:960px" markdown="1">

| Now | Phase C | What moves |
|---|---|---|
| `SETTINGS` in the premade's `.py`, copied into `catalog.json` | the component's `component.json` "settings with types and defaults" (03-structure s1) | the same JSON |
| `premade.json` in `files.shared(id)` | the project's settings file, read by its source's `read(settings)` | the tested move of existing projects (#281 A) carries the file |
| `SettingsPage(schema:, file:)`, drawn by SwiftUI | the project's `settings` output, kind `page`, drawn by the same view (a Python Page is another output kind) | nothing |
| reached from the widget and the Gallery | reached from the project page too | one more entry |

</div>


So the view belongs in `pywidget/ios/App/Pages/` (T-4478's new folder) now, not under Gallery. The seven field kinds
are the start of the settings vocabulary a person's own project can declare later; a kind added for one premade is
added for everyone.

### 2.7 Accessibility

- VoiceOver order: back, title, the preview well (one element; label `page.ax.well`, value = the premade's own
  VoiceOver string from the tree, as in the Gallery well), then each section's header, rows and footer. List rows
  read "{name}, {detail}", hint `page.ax.row`. The add row is a button. Show on Small's value is the chosen event.
- Dynamic Type: all text scales; at AX1 and up label and value rows stack (`.hz` rule, ide/spec.md s2), symbol tiles
  hide, nothing truncates; the preview well keeps its point size (the system sizes widgets). Frame 10.
- Increase Contrast: the HC token sets, as everywhere. Reduce Motion: no movement in the Habits outline or the well's
  redraw (a 120 ms crossfade).
- Every error is words with a glyph, never colour alone.

### 2.8 Privacy: only what each premade needs

- No calendar, contacts, photos or Shortcuts library access: Countdown takes typed events, Shortcuts typed names.
- Places come from the bundled city list (no network) or one When In Use fix the person asks for, rounded to about
  110 m. They are written only to the premade's file in the App Group, which stays on the device (no sync in 1.0).
  Sun's `use_current` reads the app's last fix at run time and stores nothing new.
- GitHub sends only the repository's name to api.github.com, as the premade already does. No token field in this
  build (s3.6).
- Site status sends one request to each address the person typed, and to no one else; that server sees the
  request, its User-Agent (which names PyWidget) and this iPhone's IP address. The addresses and 24 hours of their
  answers (up, slow or down, the time taken) stay in the premade's file; an address taken off the Page loses its
  history at the next run (s3.9).
- Day phases sends one request a run, inside a transit phase, to the server the person typed and to no one else:
  the stop id, the lines and a count. Never to the MTA (s3.13).
- Nothing typed on a Page is logged or sent. If the Activity log records a save, it records "Settings saved" and the
  premade's name only.

## 3. The seven

Limits follow what each premade's draw actually shows (the slices in its code), so nothing saved is silently
invisible. Character limits are the measured ones, the `SETTINGS` literal each module carries (T-4468, measured
2026-11-15; T-4648 brought this page to them): Countdown Name 16, Sky Name on Widget 20, Overlap clocks Name 11,
Distance Name 10, Habits Name 13, Shortcuts Name 40, GitHub Repository 140. `tests/widgets/test_premade_text_max.py`
decides them: it draws every family at each `max`, and a number here that it does not pass is the page's mistake.

### 3.1 Countdown (`countdown.py`; frames 1 to 5, 10)


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3.1 Countdown (countdown.py; frames 1 to 5, 10), scrolls sideways" style="--tw:755px" markdown="1">

| Field | Kind | Limits and checks |
|---|---|---|
| Events | `list`, sorted by `at`, `max` 20 (upcoming and past together), `unique` name | Upcoming in date order; past events in a second card, "Past", detail `page.cd.ended`, swipe to delete |
| · Name | `text`, required, `max` 16 | unique among events (`pinned` names an event by its name): `page.cd.dup`. 16 is where Small's name still fits its line at the 0.8 scale floor; Medium's next-up column takes two lines, and the day count takes layout priority over a name in the list |
| · Date | `date` | later than now on Save (`page.cd.past`); Time off by default |
| · Symbol | `symbol`: calendar, airplane, star.fill, house.fill, flag.fill, book.fill, car.fill, figure.walk | default calendar |
| · Short Name | `text`, `max` 12, optional | the Lock Screen inline line; footer `page.cd.short` |
| Show on Small | `pick` from Events by name; first option `page.cd.soonest` | writes `pinned`, or removes it for The soonest; follows a rename; removed when its event is deleted |

</div>


Footer under Events: `page.cd.foot`. Empty (frame 2): the well shows the premade's own "No events" notice (the truth,
not sample data); the Events card holds only the add row. Refusals: a past date, a duplicate name; at 20,
`page.cd.full`. On add the app writes `set_at` (now), so the bar starts when the event was made; changing the date
writes a new `set_at`.

The caption under the hero (T-4647; words Maren's, 2026-12-01): on Medium, an all-day event on its own day has the
hero "Today", so the caption under it is the date in `k.day_month` ("Fri, Dec 18"), with no prefix, as Small's caption
is. A timed event today keeps "Today, 3:00 PM" (its hero is a timer); an all-day event tomorrow says "Tomorrow";
further out, the date. Test: `AllDay.test_medium_says_today_once_and_the_date_once_on_its_day`.

### 3.2 Sky, formerly Sunrise and sunset (`sun.py`; frames 6 to 9)

Sky keeps Sun's id (`sun`), its file keys and this Page unchanged (T-4708), so a saved place and a placed widget
carry over; only the widget's name, its Gallery caption and what it draws change. What it draws, from the place
below and nothing else (no network, L16 "Go, local"):

- **The arc:** dawn to dusk across the width, civil twilight as an `accent.soft` band under the horizon at each end,
  the sun's path between sunrise and sunset with the part travelled and the dot at now in `status.warning`. The dot
  moves by the 15-minute entries; the next sunrise or sunset and "in 2 hr" tick on their own, and each sunrise and
  sunset has an entry of its own so the count never runs past its event.
- **Polar day and night:** a day the sun never sets draws the arc across the whole day, <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> off the horizon, and
  says "Midnight sun / Up all day"; a day it never rises draws the twilight band alone (or the horizon alone when
  the sun stays below civil twilight), and says "Polar night / No sunrise". The Lock Screen families say the same
  words as a notice.
- **The moon:** its phase drawn from the lit fraction (a `line.strong` ring, the lit part in `status.warning`), its
  name for the local day, the percent lit, and in Large the next full moon (the next new moon on a full moon's day).
  It is drawn as the place sees it: north of the equator a waxing moon is lit on the right, south of it (Sydney)
  on the left, and a waning moon the other way round (T-4708 review, Idris). Close to the equator the real lit side
  turns toward the top or bottom; the disc keeps to the side its latitude's sign gives.
- **Daylight:** today's hours of daylight and the change since yesterday ("2 min 29 s less than yesterday").
- **Source:** a Python port, inside `sun.py`, of the company's almanac (H249, `research/hunt/H249-raw`, Meeus):
  sunrise, sunset and civil twilight within 1 minute of USNO's 2027 tables on every day at six places, polar days
  included, and the 49 phases of 2027 within 2 minutes (`tests/widgets/test_premade_sky.py`). The lit fraction is
  exact at the four phases and interpolated between them.
- **Families:** Small, Medium and Large (Maren's showcase sheet, [`widgets/showcase.md`](showcase.html) "Sky"), and Lock Screen
  circular, rectangular and inline. The circular and rectangular gauges fill toward the sunrise or sunset they name,
  from the last one: by day they follow the arc, by night they run from sunset to the next sunrise (empty at sunset,
  nearly full at dawn), so they are never full all night. After a polar night the first sunrise's gauge counts from
  yesterday's midnight.
- **Sky shows times in the place's own time zone** (T-5936, Maren; Pernille's open point from T-4708): Lisbon's
  sunrise reads "7:31 AM" on a phone in New York, as it would on a clock in Lisbon, and never both times at once.
  Why: the widget is about that place's sky, so its sunrise is read as the place's 7:31, the way the Weather app
  shows a far city's sunrise; "2:31 AM" reads as a sunrise in the dark. The phone's side is already on the widget,
  because "in 2 hr" counts from now wherever the phone is. Two clocks will not fit the Lock Screen's circular gauge
  (one time, four digits) or its inline line, and two times side by side make a glance into a sum.
  Only Large names the place today (`sun.py:482`, beside "Sky"); Small, Medium and the Lock Screen draw no name
  except on a polar day or night (`_rel`, `sun.py:432`, and the rectangular's notice, `sun.py:501`). So when the
  place's zone is not the phone's, the name says whose clock it is: Small and Medium read "in 2 hr · Lisbon" under
  the time (one line; the name is cut first), and the rectangular's footnote reads "Lisbon · Waxing crescent, 40%"
  (one line; the moon's words are cut first). In the phone's own zone both stay as they are now. The circular and the inline line stay one time with no name: there is no room.
  The place's zone sets the day too: the arc runs from that place's midnight to midnight, and today's daylight, the
  moon's name for the day and the Large weekday are the place's. Use Current Location keeps the phone's zone (the
  phone is there), and so does any place saved without a zone. VoiceOver says which clock when the two differ:
  "Sunrise at 7:31 AM local time, in 2 hours 10 minutes, at Lisbon"; in the phone's own zone the words stay as
  they are now.
  **How the code does it (T-5939):** the Page's place (`zone_known: true`) writes `zone` when its `cities.tsv`
  hit has one, and a hit with no zone is still chosen as before (29 of the 7,342 have none, Fort Severn among them;
  Clocks dims those, Sky does not). `read` takes the saved place's zone (`ZoneInfo`) as `tz` when it has one, else
  the phone's (also for a zone this build does not know), and keeps the phone's as `here`. Every
  `ui.Text(at, style="time")` passes `time_zone=` the place's zone name when it is not the phone's (the renderer
  applies a Text's zone): the hero time in Small, Medium and Large (`_hero`), the Sunrise, Sunset, Dawn and Dusk
  columns in Medium and Large (`_col`) and the Lock Screen rectangular's time; the circular and inline format with
  `k.clock(at, tz)` in the same zone. The zones "differ" when the place's clock reads other than the phone's, now
  or at the sunrise or sunset the widget names (`far`), so Lisbon seen from London reads as one clock. Then `_rel`
  (Small and Medium) adds "· Lisbon" after "in 2 hr", the rectangular's footnote leads with "Lisbon ·", and
  `describe` adds "local time". Tests: `PlaceZone` in `tests/widgets/test_premade_sky.py` (Lisbon from a New York
  phone at 10 PM Thursday: 7:31 AM in every time, Lisbon's Friday and its midnight, the name in Small, Medium and
  the rectangular and not in the circular or inline, the VoiceOver words; Use Current Location, a place with no
  zone and a place in the phone's own zone draw as before), and the Page's write in
  `PremadeSettingsTests.testSkyPlaceWritesNameTwoDecimalCoordsAndItsZoneWhenKnown`.
- **Tree size (T-5939):** a run writes the whole timeline, 13 or 14 entries in six families, and the app refuses
  a tree over 512 KB (`MAX_WIDGET_TREE_BYTES`). With the arc and moon coordinates written in full, New York came
  within 5% of it, and Lisbon's name and zone took it over (536,558 bytes at 1:45 PM UTC: `TreeTooLarge`, so the
  Gallery said "The preview didn't run."). The path coordinates are now kept to 4 places (0.04 pt on Large's arc,
  under a pixel; nothing drawn moves), and the worst of four places, three dates and every 20 minutes is 456,659
  bytes, 87% of the limit. Each byte of the name is drawn about 141 times, so 20 family emoji (20 characters, 500
  bytes) took Lisbon's 5:20 PM UTC run to 524,339 (T-5939 review, Idris): the name is cut at 80 UTF-8 bytes too
  (the row below), and at 80 bytes the same sweep's worst is Sydney's, 466,334 bytes (88.95%). `TreeSize` in
  `test_premade_sky.py` holds those cases, an 80-byte and a 500-byte name among them, under 90%, and
  `BridgeTests.testBundledPremadesRunFromTheBundleInTheAppProcess` runs Sky for Lisbon in the app's own Python at
  the real time, as the Gallery does.
- **Tests:** `tests/widgets/test_premade_sky.py` (the almanac against the H249 fixtures, the arc in day, polar day,
  twilight-only and dark cases, the Lock Screen gauge, the moon's lit side at Boston, London and Sydney after each
  quarter of 2027) and `PremadePageUITests/testSkySheetDrawsTheArcAndMoonForASavedPlace`, which saves New York into the
  premade's file and shoots the Gallery sheet with the Small and Medium arcs on the iPhone 17e Simulator:
  `ops/site-checks/T-4708/t4708-sky-sheet-light.png`; `testSkySheetDrawsLisbonInLisbonsOwnTimeOnANewYorkPhone` saves
  Lisbon with its zone and shoots the same sheet on the New York Simulator:
  `ops/site-checks/T-5939/t5939-sky-lisbon-from-new-york-light.png` (T-5939).

The Page:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3.2 Sky, formerly Sunrise and sunset (sun.py; frames 6 to 9), scrolls sideways" style="--tw:753px" markdown="1">

| Field | Kind | Limits and checks |
|---|---|---|
| Use Current Location | `toggle` → `use_current` | turning it on asks When In Use if never asked (that tap only); refused or off: the toggle goes back off and the footer shows `page.loc.off` with Open Settings (frame 9) |
| Place | `place`, `zone_known: true` → `place` | the place used when there is no fix; reads `page.place.choose` until set; writes `zone` when the `cities.tsv` hit has one, and a hit with no zone stays choosable (Sky uses the phone's zone for it) |
| · Name on Widget | inside the place: `text`, `name_max` 20 | the city's name by default. 20, measured in T-4468 and the same as Weather's place: Large shows it whole; Small and Medium cut it first after "in 2 hr" and the rectangular cuts the moon's words after it, so 24 would add only letters that are cut (T-5939). Also at most 4 x `name_max` = 80 UTF-8 bytes, cut at a whole character (`SettingsKinds.placeName`, for every place name, Weather's too): 20 letters, accents, CJK or single emoji stay whole, 20 family emoji keep 3. `read` cuts a saved name over 80 bytes in the same way (`_premade.place_name`), so an older or hand-written file cannot take the tree over the limit. Both cut on whole characters (grapheme clusters, as Swift's `Character` counts them; Python's tables are measured from Swift, as the widget lane has no `unicodedata`; `pywidget/tools/grapheme_check.py` compares the two and records the count in `pywidget/docs/design/premade-grapheme-check.json`): never a family's last person, a skin tone, an accent, half a flag or a conjunct's virama, and the same strings give the same results (`test_premade_sky.TreeSize.CUTS`, `PremadeSettingsTests`). After the cut both drop white space at the end as Swift's `CharacterSet.whitespaces` has it (19 code points, U+200B among them; `_premade.trim_end`, and `grapheme_check.py` compares it with `trimmingCharacters(in: .whitespaces)` for every code point). Where they differ: the Page writes NFC and cuts at 20 characters before the bytes, and `read` cuts only the bytes as written, so a name the Page did not write can keep more characters in `read` (decomposed "é" x 30: 26 in `read`, 20 on the Page; U+FB2A x 27, which NFC splits in two: 26 and 20) or fewer ("ệ" decomposed into three code points x 20: 16 in `read`, all 20 on the Page) |

</div>


Footer under the toggle: `page.sun.cur`. Empty (frame 6): the well shows the premade's own "No place set". Polar day
and night are the premade's own states and need nothing here.

### 3.3 Overlap clocks, formerly World clocks (`clocks.py`; T-4709, Pernille, 2026-11-27)

Plan T-4672 s2 row 6, free, no tag. Maren's frames: `widgets/showcase/08-overlap_clocks.jpg` (showcase.md "Overlap
clocks"); the module draws that design. It keeps World clocks' id, `cities` key, Page and families (Small, Medium,
Lock Screen rectangular and inline), so a placed widget and a saved list carry over; a saved place without hours works
9 to 5.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 3.3 Overlap clocks, formerly World clocks (clocks.py; T-4709, Pernille…, scrolls sideways" style="--tw:746px" markdown="1">

| Field | Kind | Limits and checks |
|---|---|---|
| Places | `list`, `order: manual`, `min` 1, `max` 4 | the premade reads the first four, and an empty list falls back to its defaults, so the last place cannot be deleted (no delete action; footer `page.cl.min`) |
| · City | `place`, `zone: true` | writes `zone`, the IANA name from `cities.tsv` line 1; a hit with no zone cannot be chosen |
| · Name | `text`, required, `max` 11 | the city's name by default; `read` also cuts it at 4 x 11 = 44 UTF-8 bytes at a whole character (`_premade.place_name`, as Sky's 80, s3.2) |
| · Work Starts | `time`, default `09:00` | the place's own wall clock |
| · Work Ends | `time`, default `17:00`, footer `page.cl.hours` | an end before the start ends the next morning (a night shift); an end equal to the start is the whole day |

</div>


When the file has no `cities`, the Page lists the three defaults as real rows (New York, London, Berlin, 9:00 to
5:00 PM), which is what the widget shows; on 27 October 2026 they share 9 AM to noon in New York. The first edit writes
all three plus the change. Footer `page.cl.foot`.

**How the overlap is worked out.** Each place's hours become instants for that place's own dates (the day before to
the day after, in its zone), with `zoneinfo` giving each date its own offset; the shared hours are where every
place's instants meet. So a date line needs no rule of its own (Apia and Pago Pago read the same clock a day apart and
share all eight hours; Auckland's Saturday morning meets Honolulu's Friday), and on a change day the hours move with
the clocks (New York and London share 9 AM to noon in New York on 7 March 2026, 9 AM to 1 PM on 8 March, when New
York has moved and London has not). The bars cover the phone's own day, midnight to midnight, which is 23 or 25 hours
long on a change day; each place's hours are `line.strong` cells and the shared part `accent` beside them, never
stacked (Maren: stacking fell under 3:1).

**Words.** "Shared hours / 9:00 AM–12:00 PM, in 39 min, 59 sec" before the next shared span (Small: "Shared / 9 AM–12 PM",
short beside the refresh button, T-5795: one AM or PM when both ends share it on one day ("8 AM–12 AM" to midnight), "7:30–10:30 PM", and only the start,
"From 10:30 AM", when more than 13 characters would not fit; the count is a relative Text that ticks alone; per-minute entries replace it), "Shared now / to 12:00 PM" (Small: "Until 12:00 PM") during
one, ending where the shared span really ends, past the phone's midnight if it runs on (10 PM to 4 AM reads "to 4:00
AM"), and "Shared all day" (Small and Medium: "Shared now / All day") when every place works the whole day, so the
span has no end to name (T-4709 review: it read "to 12:00 AM", where the three-day look cut it), "No shared hour /
None today" when the places do not meet in the next three days. After today's span the words name tomorrow's, with its
count. "All day" and "Shared all day" are DRAFT for Maren. Times are the phone's. The Lock Screen rectangular reads "Shared 9 AM–12 PM" over two
places whose clocks are not the phone's; inline, "Shared from 9:00 AM". VoiceOver: "Shared hours 9 AM to 12 PM, in 40
minutes. New York 8:20 AM, London 12:20 PM, Berlin 1:20 PM."

**After the horizon** (World clocks' T-0519 entry, kept): the last entry shows each place's offset and no bars, as
[`widgets/clocks-after-horizon.md`](clocks-after-horizon.html) describes.

**Tests:** `tests/widgets/test_premade_overlap.py` (the date line, the daylight-saving change, no shared hour, the
words, the bars, `read`, and the whole timeline's bytes under 75% of the tree limit with four 44-byte names and night
shifts); `PremadeSettingsTests` (the `time` kind); `PremadePageUITests` (three places on the Simulator; the shot is
`ops/site-checks/T-4709/t4709-overlap-clocks-light.png`).

**Open.** (1) Every day is a working day: weekends are not on the Page. (2) The Gallery caption is DRAFT for Maren.
(3) Maren's axis labels sit in four equal columns under the bar, so each starts a quarter of the bar along at
any Medium width (T-4709 review; PremadeSnapshotTests reads them at 292 to 379 pt), shrinking to 70% before they
crowd; on a change day a quarter of the bar is not six hours, so they are up to an hour off the bars.

### 3.4 Distance to a saved place (`distance.py`)


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 3.4 Distance to a saved place (distance.py), scrolls sideways" style="--tw:724px" markdown="1">

| Field | Kind | Limits and checks |
|---|---|---|
| Places | `list`, `order: manual`, `max` 3 | the premade reads the first three |
| · Place | `place`, with Use Current Location (s2.4) | |
| · Name | `text`, required, `max` 10, unique | "Home", "Work" |
| · Symbol | `symbol`: mappin, house.fill, building.2.fill, briefcase.fill, cart.fill, figure.walk, tram.fill, star.fill | default mappin |
| Units | `choice`: `metric` "Kilometres", `imperial` "Miles" | when absent, the Page shows the device's measurement system and writes it with the first save |

</div>


The premade measures from a fix, so when location is not allowed the Page shows the Gallery's permission line above
the Places card (`st.perm.loc` with Allow, or `st.off.loc` with Open Settings; Gallery 9.4 rows 3 and 4). Places
still save.

### 3.5 Habit tracker (`habits.py`)


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 3.5 Habit tracker (habits.py), scrolls sideways" style="--tw:741px" markdown="1">

| Field | Kind | Limits and checks |
|---|---|---|
| Habits | `list`, `order: manual`, `max` 6 (Large shows six) | |
| · Name | `text`, required, `max` 13, unique | 13, measured (s7 item 3) |
| · Check-ins | `days` → `done` | each row shows this week's seven dots, Monday first (the premade's `DAY_LETTERS`); today and the six days before are tappable, each a 44 pt target; VoiceOver per dot "Tuesday 10 November, done", adjustable |
| · id | written once by the app on add | `"h"` and 8 lowercase hex digits, never shown, never changed; the widget's links use it |

</div>


Deleting a habit asks first (`page.hb.del`). Renaming keeps the id and every check-in.

### 3.6 GitHub repository (`github.py`)


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 3.6 GitHub repository (github.py), scrolls sideways" style="--tw:725px" markdown="1">

| Field | Kind | Limits and checks |
|---|---|---|
| Repository | `text`, `format: github-repo`, `max` 140 → `repo` | accepts `owner/name` or a pasted `https://github.com/owner/name` (any further path and a `.git` end are dropped); owner 1 to 39 letters, digits and hyphens, not starting with a hyphen; name 1 to 100 letters, digits, `.`, `_`, `-`, not `.` or `..`; refusal `page.gh.bad` |

</div>


Footer `page.gh.foot`. Saving asks nothing of GitHub; the widget run does, as today. "Not found" is the premade's
state after its run (private or gone) and shows in the well; the field does not guess. No token field: public
repositories need none, and a token is a secret the Page would have to hold (s7 item 4).

**Star history (T-4713).** The premade keeps the star count of each of its own fetches in its `cache`, as
`history`: `[["YYYY-MM-DD", stars], ...]`, oldest first, one member a local day (that day's last reading), the last
30 days with today counted; older days are dropped at the next reading. It asks GitHub for nothing more: the history
is filled only by the fetch it already makes, at most every 15 minutes (L16), so a day with no run, or whose fetches
all failed, has no member. Medium draws the 30 days under the star count as one `Path` line in the star's colour
(`stroke` 1.5 pt, round <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span>), one point a day across the column, the lowest count at the foot and the highest at the
top (flat through the middle when they are equal). A day with no reading is a gap: the line stops and starts again,
and a reading with no neighbour draws nothing, so a new widget shows no line until its second day. Small and the Lock
Screen draw no line. Since the line is drawn only, the widget's description adds what it shows ("up 84 stars in 29
days"). A member of any other shape is dropped when read, and another repository starts its own history. The
Gallery's sample (`PremadeSamples`, python/cpython) carries 30 days so the preview shows the line. Tests:
`tests/widgets/test_premade_github.py` (kept across runs, the day's last reading, capped at 30 days, no extra
request, a failed fetch adds nothing, a malformed or hand-edited history, the gap drawn as a gap, Medium only, the
description), and Swift `PremadeSnapshotTests.testGitHubMediumDrawsItsStarLine`, which draws the bundled Medium tree
in the Simulator's renderer, light and dark, against the same tree with the line emptied, and writes the pictures to
`pywidget/app-guide-shots/premades/github-systemMedium-light.png` and `-dark.png` on the machine that runs it. Both
are checked in there (T-4713), from Idris's Simulator run of that test at 08:59 AM ET on 12-01 (a MacBook runner job
sends back no picture from a passing run).

### 3.7 Shortcuts launcher (`shortcuts.py`)


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 3.7 Shortcuts launcher (shortcuts.py), scrolls sideways" style="--tw:727px" markdown="1">

| Field | Kind | Limits and checks |
|---|---|---|
| Shortcuts | `list`, `order: manual`, `max` 8 (Large shows eight) | |
| · Name | `text`, required, `max` 40 | exactly as in the Shortcuts app; iOS gives no list of a person's shortcuts, so it cannot be checked; footer `page.sc.foot` |
| · Symbol | `symbol`: bolt.fill, house.fill, car.fill, cup.and.saucer.fill, moon.fill, music.note, timer, star.fill | default bolt.fill |

</div>


The edit sheet has the launcher editor's Try It row, which runs the shortcut through the tile's own link
(`pywidget://run?shortcut=`), so the person sees whether the name is right, and an Open Shortcuts row. Built (T-5630):
Try It, drawn under the fields once Name has text, builds the tile's link for that Name exactly as the tile writes it
(the Name percent-encoded, `safe=""`), so a name the tile would draw wrongly is wrong in Try It too. The app reads that
link in one place (`ShortcutRunLink`, Shared/LauncherSlots.swift), for the tile's tap (the window's `onOpenURL`) and for
Try It alike, and opens `shortcuts://run-shortcut?name=<name>` (unconfirmed on a device until #192). A name that is
empty, over 40 characters, or holds a control or direction character opens nothing, and Try It is not drawn for it.
Try It opens the Shortcuts url itself rather than the `pywidget` link: a released app registers no `pywidget` scheme.
The Open Shortcuts row is not built.

### 3.8 Next 24 hours (`weather.py`; T-4707, Pernille, 2026-11-25)

The 1.0 showcase set's first fetched premade (plan s2 row 4, free, no tag). Frames: `widgets/showcase/06-next_24_hours.jpg`
(Maren, T-4703); the module draws that design with the person's forecast in place of its sample.


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 3.8 Next 24 hours (weather.py; T-4707, Pernille, 2026-11-25), scrolls sideways" style="--tw:724px" markdown="1">

| Field | Kind | Limits and checks |
|---|---|---|
| Place | `place` → `place` `{"name", "lat", "lon"}`, `zone: false`, `name_max` 20 (and 80 UTF-8 bytes, s3.2) | the saved-place search the Sun page has; no current location in 1.0; footer `page.wx.foot` |
| Units | `choice` → `units` (`metric` or `imperial`), `default: "device"` | metric: degrees C and millimetres; imperial: degrees F and inches. MET Norway sends C and mm; the conversion is the premade's |

</div>


**What it draws.** Temperature is an accent line with a dot at now, rain is bars in `line.strong`, and the driest two-hour
window is an `accent.soft` band behind both, named in words ("Driest 5–7 PM") so the band never carries it alone. The
window is the least rain summed over two consecutive hours of the next 24; a tie goes to the sooner. A day with no
rain says "Dry all day" and draws no band. Small and Medium carry the credit line "Data from MET Norway" (DRAFT for
Maren) at caption2; Large adds High, Low and Rain rows; Lock Screen rectangular and inline carry none (see Open).

**Where it fetches.** In PyWidget's run, never in the widget: the script uses `pywidget.http`, which the lane scan
keeps out of the widget lane, so the premade is placed in the app lane. PyWidget also runs it with nobody using the app
(a background refresh, a Shortcut), which the terms do not allow to ask ("Applications on mobile devices must not
retrieve new data as long as the application is not in use"): since T-12039 (2026-12-22) MET Norway is asked only while
PyWidget is in front of the person, whatever started the run (documents/app/gallery.md). The widget draws what the last
answer saved, with its time: a timeline entry each hour moves the dot and the window with no run.

**L16's conditions, where each is held** (`weather.py`, tests in `tests/widgets/test_premade_weather.py`):


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 3.8 Next 24 hours (weather.py; T-4707, Pernille, 2026-11-25), scrolls sideways" style="--tw:640px" markdown="1">

| Condition | How |
|---|---|
| a User-Agent naming PyWidget and the company site | `PyWidget-iOS/1.0 its-the-company.github.io`; no email, nothing personal |
| cached, with If-Modified-Since | the answer, its Last-Modified and its Expires are kept in the premade's file; a later ask sends that Last-Modified word for word; a 304 keeps the forecast and moves only the clocks |
| one fetch per forecast cycle | never before the answer's Expires, never within one hour of the last ask, and one to nine minutes after (the place fixes how many) so every phone does not ask on the hour |
| the credit line | "Data from MET Norway" on Small, Medium and Large; in the Gallery page's "Uses" |
| 429 | stops for an hour, or the Retry-After when longer; a 403 stops for six hours; a 5xx, a timeout (or any other failure once a request left the phone) or a body that is not a forecast, 30 minutes, and every one of these counts as an ask, so the hour's floor holds after it too; only Offline (nothing left the phone) asks again at the next run; the saved forecast stays on the widget |
| coordinates | cut to four decimals (a fifth answers 403) |

</div>


**The terms page, re-read once for this line (2026-11-25, through `terms_guard`, one page, robots.txt followed).**
https://api.met.no/doc/TermsOfService now carries "last revision 2026-11-05". Against the copy L16 read
(`research/L16-raw/terms/metno_tos.html`), what is new or changed: the four-decimal coordinate rule and 403 for more
digits; "Applications on mobile devices must not retrieve new data as long as the application is not in use";
"Don't schedule many requests at the same time" and spread them; never repeat before Expires; the 20-requests-a-second
ceiling is now stated as total traffic; AI-run use: "The Terms of Service constitute a legally binding agreement which
must be read, understood and accepted by a human in authority before using our service." The last one is the
Investors' to answer before the first request leaves a phone (see Open); no worker has called the API, and the tests use a
saved forecast made up in its shape.

**Open (for the Investors, Ines and Maren).** (1) The terms ask a human in authority to accept them; until an Investor
has, the premade should not ship. (2) The Lock Screen families have no room for the credit line; L16 asks for it "on the
widget": say whether the system families and the app are enough (frames gap 7). (3) The privacy text must say that the
saved place's coordinates and the phone's IP address go to MET Norway's servers in Oslo and are logged there (L16,
terms "Personal data"). (4) At real volume the terms ask for our own caching proxy: a server, the Investors' call (L16
ceiling). (5) 12-hour times only, as the frames draw. (6) When T-0793's background refresh lands, each wake would run this premade with no one using the app: the terms' "must not retrieve new data as long as the application is not in use" then needs a fresh answer from the Investors before the premade is allowed in a background run; the floor and backoffs above hold either way. It landed, and each wake did ask, until T-12039 (2026-12-22): a wake still runs the premade, and asks MET Norway nothing.

### 3.9 Site status (`sites.py`; T-4710, Pernille, 2026-11-28)

The 1.0 showcase set's second fetched premade (plan s2 row 7, free, no tag). Frames: `widgets/showcase/09-site_status.jpg`
(Maren, T-4703); the module draws that design with the person's addresses and their own history in place of its sample.


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 3.9 Site status (sites.py; T-4710, Pernille, 2026-11-28), scrolls sideways" style="--tw:727px" markdown="1">

| Field | Kind | Limits and checks |
|---|---|---|
| Sites | `list` → `sites`, `order: manual`, `max` 4 (Medium and Large show four), `unique: name` | footer `page.st.foot` |
| · Address | `text` → `name`, required, `max` 200 | footer `page.st.addr`. Checked as it is typed, by the rule below (T-6058): an address the widget could not read shows `page.st.bad` under the field and Save stays off, so the list keeps what it had. A file written some other way is still read by the widget, and a row it cannot read shows "Invalid" and is never asked |

</div>


**What counts as an address** (`address()`): what was typed, trimmed; `https://` in front when no scheme is given;
`http` or `https` only; a host with a dot, or an IPv6 literal; no user name or password; no space or control
character; at most 200 characters. The host is lowercased and sent as IDNA (`bücher.example` asks
`xn--bcher-kva.example`); the fragment is dropped and the query kept. The same address typed twice is asked once. The
name drawn is the host, its port and its path, cut at 160 UTF-8 bytes at a whole character (T-5939's rule).
The Page asks the same rule before Save (T-6058; `SettingsKinds.isWebAddress` in Pages/SettingsPage.swift, tested on
test_premade_sites.py's own good and bad addresses and the review's cases in SettingsPageTests, each with Python's
verdict). It follows urlsplit and ipaddress too: host and port split at the first colon; a bracket only around the
whole host, with nothing after it but a port; inside, an IPv6 address (an optional `%zone`) or an IPvFuture
`v1.fe`, which Python then reads as a host name; and a host part refused when its NFKC form holds `/ ? # @ :`
(`example.com／x`). Two differences remain (T-6058 review). A host that is not all ASCII is not run through IDNA on the
Page, so one IDNA refuses (a label too long once encoded, a character nameprep forbids, an empty label between
ideographic dots as in `a.。b`) passes the Page and reads "Invalid" on the widget. And the Page normalises with the
system's Unicode tables, Python with its own (17.0), so a character only one of them knows can be judged differently.

**What it draws.** Maren's frames: each address with its mark (`checkmark.circle.fill` in `status.success`,
`xmark.octagon.fill` in `status.danger`), its time ("182 ms", "1.2 s" from a second on) or "Down", and the strip, one
mark per hour for the last 24: up a short `line.strong` bar, down a full-height `status.danger` bar, no reading a
short `bg.sunken` bar. Slow (frames gap 9) is the third height the frames named, a `line.strong` bar between the two;
no new colour. An hour keeps its worst answer (down over slow over up). The header names the site when one is down
("api.example.net is down"), counts them when more are ("2 down"), and otherwise reads "All 2 up", or "1 of 2 up"
while an address is invalid or not asked yet. Large says "Down since 12:00 PM" and "Address not valid". The Lock
Screen rectangular lists the down and invalid ones first. Timeline: an entry now and at each of the next two hours,
so the strip moves on with no run (an hour with no check is drawn as no reading); a reload in 15 minutes; stale after
2 hours, as the frames say.

**Where it asks, and how often.** In PyWidget's run, never in the widget: the script uses `pywidget.http`, so the lane
scan places it in the app lane (`urllib.parse` is its first hit). Each due address gets one GET per run with the
User-Agent `PyWidget-iOS/1.0 (Site status) its-the-company.github.io`, `Range: bytes=0-0` (a server that honours it
sends one byte; one that does not sends the page, up to `pywidget.http`'s 10 MiB cap) and `Cache-Control: no-cache`,
which stays behind when a redirect leads to another site (`http://` to `https://`, or `example.com` to
`www.example.com`), as only a short list of headers goes along there; the other two are on it (T-12883).
An address asked in the last 5 minutes is not asked again, so opening PyWidget twice in a minute asks each server
once. The requests go out together, one thread each: a widget run has 5 seconds in all
(`BridgeLimits.stopDeadlineSeconds`), and one server that never answers must not use up the others' time.


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: 3.9 Site status (sites.py; T-4710, Pernille, 2026-11-28), scrolls sideways" style="--tw:839px" markdown="1">

| Answer | Recorded | Why |
|---|---|---|
| under 400 after `pywidget.http`'s redirects (at most five), or 416 | up, or slow from 1,000 ms | the server answered; 416 answers the Range header |
| 400 and over | down | |
| no answer within the wait, after 2 s or more | down ("no answer") | the wait is 4 s, less when the run has less time left (it keeps 1 s to save and draw); with under 1 s to give, nothing is asked |
| a timeout under 2 s | nothing | the run's time cut it, not the server |
| cannot reach the server, with the phone on a network | down ("unreachable") | |
| the phone says it has no network (`http.status()`), or every address unreachable at once | nothing | the phone's network, not the sites |
| a certificate or App Transport Security refusal | down ("not secure") | |
| a redirect `pywidget.http` will not follow (https to http, more than five), or any other failure | down ("failed") | |
| a request still running when the wait ends | nothing | the run moves on; the address waits its 5 minutes |
| MET Norway's address while PyWidget isn't open (`errors.NotInUse`, T-12039) | nothing | nothing left the phone; the next run with PyWidget open asks at once |

</div>


Every request that left the phone sets the address's `asked_at`, whatever was recorded, so the 5 minutes hold after it
too. The history (`checks`, keyed by the address asked) keeps 24 hours; a member of any other shape is dropped when
read, and an address taken off the Page loses its history at the next run.

**Tests.** `tests/widgets/test_premade_sites.py`: up, down (and since when), slow, a redirect not followed, 416, a bad address never asked, an empty history (no reading, "Not yet"), the 5-minute floor, a timeout
after a real wait and one cut short, the run's budget cutting the wait, a phone with no network, every address
unreachable at once, a certificate refusal, a request that never returns, an hour keeping its worst, the 24-hour
prune, a removed site, a missing `pywidget.http`, a malformed history, the design scene's words and strips, and the
whole timeline at four 160-byte names under 75% of the tree limit (115 KB of 512 KB). Those requests are the host
stub's; `SitesThroughTheRunner` runs the bundled `sites.py` through the real runner on the staged Runtime with the
5-second budget, and the real `pywidget.http` asks a server the test starts on 127.0.0.1: two addresses, one 2 s slow,
both recorded and the run over inside its budget, and a 301 followed to its 200. No test and no worker asked a real
server. The Simulator check is `PremadePageUITests
testSiteStatusSheetShowsTwoAddressesAndTheirStrips`, from a seeded file on the reserved example domains, with
nothing asked.

**Open (for Idris, Maren and Ines).** (1) Built (T-6058): the Address field takes the URL keyboard with no
capitals or autocorrect, and the check on Save above. Both are keyed on the Site status list rather than a
`format: web-address` in the declaration; moving them to such a format is for Idris when a second premade needs it. (2) The words
"Invalid", "Not yet", "Address not valid", "1 of 2 up", "No sites" and the two footers are DRAFT for Maren, as is the
slow bar's height and the 1,000 ms line. (3) A server slower than the wait (4 s at most) reads "down"; a status widget
in a 5-second run cannot wait longer. (4) When T-0793's background refresh lands, each wake would ask these servers
with no one using the app, on cellular data too; whether Site status takes part is a decision for then. It landed and
Site status takes part; since T-12039 its footer and its Gallery line say "also in the background". (5) Not seen
on a real iPhone: the threads, the 5-second run with four real servers and the Range header are host and Simulator
checks only. (6) An https address that redirects to http reads "down" ("failed"), since `pywidget.http` will not
follow it; whether the widget should say so in other words, or count it otherwise, is DRAFT for Maren.

### 3.10 Tic-tac-toe (`tictactoe.py`; T-6891, Idris, 2026-12-06)

The first board-game premade (an Investor #325 c7366518537, item 6; documents/app/widget-interactions.md), free, on no
Pro list. Two people play on one iPhone; checkers comes next on the same line. **No Page**: nothing is set, so
`settings` is null and the premade has no file. The game is the widget's own state, `{"board", "first", "games"}`,
which the actions return and PyWidget keeps (ADR-011 s7).

- **The board** is one `ui.Board("play", 3, 3, ...)` (T-6887): each square is a cell of the `play` action, and the
  handler reads the square from the cell's args. Board cells are outside the family's button cap and have no 44 pt
  floor, so Small is the whole board (about 39 pt a square) and Medium a 126 pt board beside the status.
- **A tap** on an empty square places the mark whose turn it is; on a taken square it changes nothing; on a finished
  game (won or drawn) it starts the next game. **New game** (Medium only, a Button beside the board; Small has no room
  that is not a square) starts the next game too, unless the board is still empty. The mark that did not open the
  last game opens the next, so neither player always starts.
- **What shows**: X as two strokes and O as a ring, drawn with shapes. The winning line's tiles and marks are in the
  accent colour; once the game ends every other mark is grey. Medium says the state beside the board ("X to play",
  "O wins", "Draw"); Small says it by the colours and to VoiceOver.
- **VoiceOver**: the widget reads "Tic-tac-toe, X to play" (or the result); each square reads its mark or "Empty" with
  its row and column ("O, row 1, column 3"). All of these words are DRAFT for Maren.
- **Refresh button**: Medium only, top right over the status column; not in Small, where it would lie over a square.
- **In the widget**: the module imports nothing, so it passes the widget lane's scan and a tap runs inside the widget
  on iOS 18 to 26 with the lane flag on; on iOS 27 a tap runs in PyWidget in the background, as Dice and coin's do.
- **Seen** (2026-12-07, iPhone 17e Simulator, iOS 27.0, `TicTacToeSeenTests.testZTicTacToeWholeGameOnAMediumWidget`,
  shots in documents/app/t6891/): a whole game on a Medium widget on the Home Screen with the app closed. Placed, the
  widget read "X to play" with no state in its tree yet (the fresh game; the first tap writes it). Five taps on the
  squares, each found by the words VoiceOver reads, X on 0, 4, 8 and O on 1, 2: each tap one run (lane `app`, outcome
  `ok`), the tree's board as the rules give, the widget reading "O to play" / "X to play" in turn and then "X wins"
  with the diagonal in the accent colour; a tap on the won board started the next game, "O to play" on a clear board.
  The app stayed in the background throughout (iOS 27 runs a tap in PyWidget in the background).
- **Not yet**: a computer opponent (within the widget's 2 s and memory, per the line); the same game on iOS 18 to 26,
  where a tap runs inside the widget.

Tested by `tests/widgets/test_premade_tictactoe.py`: the rules, the drawn board, and two whole games played tap by tap
through the real runner in the widget lane's config.

### 3.11 Checkers (`checkers.py`; T-6891, Idris, 2026-12-07)

The second board-game premade on the same line, free, on no Pro list, **Large only**: eight squares across Medium's
126 pt board would be about 15 pt each, too small for a finger, and Large's 254 pt board gives about 31 pt. **No Page**:
the game, and who plays it, is the widget's own state, `{"board", "turn", "sel", "jump", "vs", "quiet", "games",
"last"}` (ADR-011 s7); `settings` is null and the premade has no file.

- **The rules** are English draughts (American checkers), written from the rules, not from any program (Commandment
  6): 12 pieces a side on the dark squares; a man moves one square diagonally forward, a king one square any diagonal
  way; a capture must be taken when one is open, and a piece that can jump again must go on jumping; a man reaching the
  far row is crowned and its move ends there; a side with no move left loses; 80 plies running with no capture and no
  man moved (40 moves each) is a draw.
- **The sides are told by shape**, so they read the same in every theme and with no colour: Discs (filled) start at
  the bottom and open every game; Rings start at the top. A king has a second, smaller shape inside it.
- **A move is two taps** on one `ui.Board("play", 8, 8, ...)` (T-6887): the piece, then its square. The picked piece
  and its tile go to the accent colour and a dot marks each square it may land on; a tap on another piece of the side
  to move that has a move picks that one; a tap anywhere else drops the pick. When a capture is open only a piece that
  can capture is picked. A run of jumps is tapped landing by landing; part way through, only the next landing counts.
  A tap on a finished game starts the next one.
- **Against the iPhone** (the switch beside the board): the person plays Discs and the iPhone answers within the
  person's own run, so one tap brings both moves. It searches the moves ahead one ply deeper each round, at most 6
  plies and at most 1,500 positions (`SEARCH_NODES`), and plays the best of the last round it finished: pieces count
  (a king more than a man), men further up the board and men kept on the back row count a little. On the Mac mini
  the slowest answer of a whole game took 0.04 s, and up to 0.28 s with the Mac under a load of over 100 (12-07),
  against the action's 1 s (the widget's 2 s, ADR-011, less the run before it); in the widget it has not been timed
  yet (below). Its last move is outlined on the board.
- **Beside the board**, under the refresh button's corner: the switch (an iPhone symbol, "Play against the iPhone";
  two people, "Play two people") and New game (a fresh board, the same opponent). The status line over the board says
  "Discs to play", "Discs: jump again", "Rings win", "Draw", or against the iPhone "Your move", "You win", "iPhone
  wins", with "Two players" or "Against the iPhone" beside it.
- **VoiceOver**: the widget reads "Checkers, Discs to play, two players"; each square its piece, row and column ("Disc
  king, row 2, column 1", "Disc, picked, row 5, column 4", "Move here, row 3, column 2", "Empty, ...", "Light square,
  ..."). All words are DRAFT for Maren.
- **In the widget**: it imports nothing, so it passes the widget lane's scan; on iOS 27 a tap runs in PyWidget in the
  background, as Tic-tac-toe's do.
- **No bundled first render**: its first run's tree is about 25 KB (64 squares, each a tap region with its words), over
  the extension's 16 KB a file (FirstRenderTests), so `scripts/first_renders.py` does not bundle it and Checkers chosen
  before the app's first open shows the first-draw card until the app opens (the <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">generator</span> now refuses any render at or
  over the budget, a host test before Xcode).
- **Seen in part** (2026-12-07, iPhone 17e Simulator, iOS 27.0, `testZCheckersMoveAndTheIPhonesAnswerOnALargeWidget`):
  on a Large widget with the app closed, the switch, New game, the disc on row 6, column 5 picked, and its move to row
  5, column 4 were each one run (lane `app`, outcome `ok`; the move's run, the iPhone's answer included, took 41 ms),
  and the tree's state then held the iPhone's answer (a Ring from square 8 to 13) with Discs to move; the app stayed in
  the background. The shots are not kept: each showed the step before (WidgetKit drew the new tree after the test's 2 s
  wait), so the test should wait for a square's VoiceOver words of the new drawing before each shot.
- **Not yet**: that wait and the shots of the iPhone's answer; the answer timed on iOS 18 to 26, where it runs inside
  the widget; and the memory of a 64-cell board in the widget (documents/app/widget-interactions.md: not measured).

Tested by `tests/widgets/test_premade_checkers.py` (the rules, the taps, the iPhone's move and its count of positions, the
drawn board, and four taps through the real runner in the widget lane's config) and `CheckersPremadeTests.swift` (the
same four taps through the app's bridge).

### 3.12 Chess (`chess.py`; T-7004, Idris, 2026-12-06)

The chess premade an Investor asked for (#325 c7378076677): two people on one phone, or one person against the
iPhone at a level they choose, on a Large widget. Free: it is on no Pro list (#324 A). It runs inside the widget on
iOS 18 to 26 when the lane allows (it passes the widget lane's scan: `datetime` for the iPhone's clock and `os.urandom`
for its choices, never `time` or `random`). Not designed by Maren: the look is the premades' parts (squares in
`bg.surface` and `bg.sunken`, the picked square and the last move in `accent.soft`, New Game as Dice and coin's
capsule), and every string is DRAFT for her. The pieces are the Unicode chess symbols set as text in the ink, White's
in outline and Black's solid, so the sides differ by shape in light, dark, tinted and clear; each carries U+FE0E so
the black pawn is never drawn as its emoji. No image, generated or otherwise.

**The board.** 8 x 8 squares of 30 pt (a 240 pt `ui.Board`, between Apple's 28 pt minimum and the 44 pt default;
sized so the 40 pt header, the 8 pt gap and the board fit iOS 18's smallest Large, the iPhone SE's 321 x 324 pt, 289 x
292 inside its margins; Pernille's review of T-7004 found the first 272 pt board clipped there) under a header with whose move it is, a second line (the level, the iPhone's last move, or how the game ended) and New
Game. A move is two taps: the first picks a piece (its square ringed in the accent, the squares it can reach dotted, a
piece it can take ringed), the second the square it goes to. A tap on another of your pieces picks that one; any other
tap lets go. Castling is the king's two-square move; en passant is offered on the one move it is legal; a pawn on the
last rank always becomes a queen (a two-tap board has no place to choose), for the iPhone too: its search never weighs
a rook, bishop or knight. The game ends at checkmate, stalemate, the
fifty-move rule or too little material to mate; threefold repetition is not counted (it would keep every position in
the widget's state), so New Game ends a game that goes round. A tap on a finished board starts the next game.


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: 3.12 Chess (chess.py; T-7004, Idris, 2026-12-06), scrolls sideways" style="--tw:676px" markdown="1">

| Field | Kind | Values |
|---|---|---|
| Play Against | `choice` → `against`, default `friend` | Another Person (`friend`), iPhone, Easy (`easy`), iPhone, Medium (`medium`), iPhone, Hard (`hard`) |

</div>


**The iPhone.** Against the iPhone the person is White, and the iPhone's reply is made in the same run as the
person's move, so one tap draws both. The search is chess.py's own: material and a bonus by square worked out by
formula, alpha-beta to a fixed depth, then the captures that follow, and a mate seen on the last move searched. Each
level is a depth and a budget read from the clock: Easy looks one move ahead and picks at random among moves up to a
pawn and a half worse than its best; Medium looks two ahead; Hard deepens up to four while 0.5 s lasts (0.9 s until T-8081) and plays the
best move of the last depth it finished; a level that finishes no depth in its budget plays the first move of its
order (the best capture, else a queen), not one at random. The `move` handler declares `timeout=1.0` (1.5 until T-8081), so its first
tap on a square fits the widget's 2.0 s with up to 1.0 s for the widget's own run, and a measured Hard reply stays
under half of it (documents/app/widget-buttons.md, "The fast path"); `new_game` declares 0.5.

Measured on the Mac mini's host Python 3.15 (`tests/widgets/test_premade_chess.py` checks the bound; these are one
run of the handler, the person's move and the reply, not the redraw, and not on a phone): Easy at most 0.005 s, Medium
at most 0.04 s, Hard 0.13 s from the start position, 0.42 s in an Italian game after 4. O-O, and its full 0.9 s budget
in a crowded test position ("Kiwipete", 48 moves), where it finishes depth 3 of 4. Python's own peak allocation during
a Hard reply is under 10 KB (tracemalloc); the widget's whole process is what the 11 MB estimate is about, and it is
not measured yet.

**State and VoiceOver.** The game is the widget's own state (ADR-011 s7): `{board, turn, castle, ep, half, sel, last,
games}`; a state the premade did not write, or a position that could not stand in a game, is read as a new game. Each
square reads its name and what is on it ("g1, White knight, picked"; "f3, Empty, can move here"), and the widget's label
says the game's state ("Chess, White to move; Two players"; "Chess, Your move; iPhone played e7 to e5").

**What is tested, and what is not.** `tests/widgets/test_premade_chess.py`: the rules by perft counts from the start
position and four test positions (castling, en passant, promotion, pins), the ends of a game, the two-tap move, the
iPhone at each level (a mate in one, a free queen, its budget with a stand-in clock that stops the search at once),
the drawing and its labels, the theme tokens, and four taps run through the real runner in the widget lane against
Hard. Measured on the Mac host only (research/inbound/chess-limits.md): a reply takes up to its budget (Easy 0.25 s,
Medium 0.5 s, Hard 0.9 s then; 0.5 s since T-8081) and the search holds at most about 11 KB of Python objects. Not yet measured (the rest of
T-7004): the widget's peak memory against its limit and the time of one tap on the iOS 26 and iOS 27 Simulators at each
level, and a game seen on the iPhone 17e Simulator's Home Screen.

### 3.13 Day phases (`day_phases.py`; T-4673, Pernille, 2026-12-08)

The premade the Investors named (#278, an Investor 2026-11-16): a widget that changes through the day (plan
[`ops/plans/T-4672-showcase-premades.md`](../company/t-4672-showcase-premades.html) s4; built on T-6712's `ui.Screens` and `feed.get`). Free, no tag: the Pro tag
comes only when Today's three gains Done buttons (plan s4.6). Frames: Maren's sheets 01 to 04
([`pywidget/docs/design/widgets/showcase.md`](showcase.html), "Day phases"); T-7939 brought the build to them (her review, "Pernille's
render, reviewed against these frames").

**The four phases.** A phase runs from its start to the next phase's start, so the four always cover the day with no
gap and no overlap.


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: 3.13 Day phases (day_phases.py; T-4673, Pernille, 2026-12-08), scrolls sideways" style="--tw:603px" markdown="1">

| Phase | Default start | View | What it shows |
|---|---|---|---|
| Morning | 6:00 AM | Transit | The next B and D trains at **125 St, downtown** (stop `A15S`) |
| Day | 10:00 AM | Today | Today's three, "Evening trains in 2 hr, 54 min" (counts by itself), and a bar from the day's start to the evening's that fills by itself |
| Evening | 5:00 PM | Transit | The next B and D trains at **34 St-Herald Sq, uptown** (stop `D17N`) |
| Night | 9:00 PM | Night | The next morning's weekday and date, that morning's sunrise at 125 St, and "Downtown B and D from 6:00 AM" |

</div>


The stop ids are the MTA's own, from its static stop list (`research/inbound/mta/gtfs_subway.zip`, downloaded once
under #479 c7495780694, 2026-12-08): `stops.txt` names A15 and D17 "125 St" and "34 St-Herald Sq", and in
`stop_times.txt` B and D trips call at A15S southbound (to Brighton Beach and Coney Island-Stillwell Av) and at D17N
northbound (to Bedford <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">Park</span> Blvd and Norwood-205 St). `test_premade_day_phases.py` reads them from that file.

**Transit view** (T-7939). Arrivals are clock times with no AM or PM ("7:04"; a train is minutes away, so the half of
the day is never in doubt) and **no count-down** in any family: relative text counts up once the train has gone, timer
text holds "0:00" for it, and entries are about 5 minutes apart, so either would be false between them (frames T-5000).
A row is the line letter (plain bold, in primary, `.widgetAccentable()`, no circle or route colour), then the times,
the first semibold in primary and the rest in secondary, all one text style and with no minimum scale factor, so the B
and D rows are set alike. A line with nothing in the answer reads "No B times right now" (Medium, Large) or "No times
now" (Small, Lock Screen), never a guess. Under the rows "Updated 7:30 AM" (the feed's own time, else the server's;
"Last read" in the warning colour once stale), the lag notice the MTA's feed terms ask for wherever times show
(dft:14), and the recipe's credit, "Data obtained from the MTA and served from your own server." (Medium and Large).


<div class="tbl" role="region" tabindex="0" aria-label="Table 16: 3.13 Day phases (day_phases.py; T-4673, Pernille, 2026-12-08), scrolls sideways" style="--tw:1143px" markdown="1">

| Family | Header | Arrivals a line | Foot |
|---|---|---|---|
| Small | short name in footnote semibold, direction in caption2 ("125 St downtown") | 2, subheadline | Updated, "May not be real time" |
| Medium | eyebrow ("MORNING TRAINS"), "125 St, downtown" in headline | 3, subheadline (all three whole on the 17e) | Updated, "May not be real time", credit |
| Large | as Medium | 3, title3 | Updated, the recipe's whole notice, credit |
| Lock Screen rectangular | "May lag: 125 St, downtown" (the notice first, so a cut title keeps it) | 2, footnote | none |
| Inline | tram glyph, "May lag: B 7:04, D 7:07" | 1 | none |

</div>


VoiceOver keeps AM and PM: "Day phases, 125 St, downtown: B trains at 7:04 AM, 7:14 AM; ... May not be real time."
Times more than 30 minutes old: the header, "No recent times." and "Open PyWidget to update.", and the Updated line
stays, so the face says how old the times are; never fetched (no answer ever), the same words with no Updated line.
Plain letters only: no route bullet, MTA colour, map or logo (the licence question in T-4673's hand-off).

**Today view** (Day). Today's three as rows, each with a 6 pt accent dot (`.widgetAccentable()`), not an empty
circle, which read as a checkbox that does nothing until the Done buttons of plan s4.6. None set: "Add today's three
on the Page." Then "Evening trains in 2 hr, 54 min" (relative text: it stays true because the Evening entry replaces
the view at 5:00 PM), and the workday bar, from the day's start to the evening's, filling by itself. Small keeps two
rows and says only a tram glyph and "in 2 hr, 54 min" (the whole words do not fit 126 pt). Weekdays only on a weekend:
"No trains set for Saturday" instead of the count. Lock Screen rectangular: "Today" and two rows; inline: the first
item.

**Night view.** The next morning's date, then its sunrise at the morning station (125 St, from the stop's own
`stops.txt` latitude and longitude) in the display face, then "Downtown B and D from 6:00 AM". The sunrise is worked
out on the phone, no network, with Sky's almanac (`sun.py`'s port of the company's H249, Meeus), repeated in
`day_phases.py` because a Gallery copy cannot import a sibling; the test holds the two to the same minute (Dec 9, 2026:
7:08 AM). Small: the date ("Wed, Dec 9") as its eyebrow, which stays right after midnight, "Sunrise" and the time at
32 pt; Medium: "TOMORROW" (or "THIS MORNING" after midnight), the weekday and date, the time at 34 pt with "sunrise"
beside it; Large: the same with the time at 56 pt. Lock Screen rectangular: the date, a sunrise glyph and time, and "B
and D from 6:00 AM"; inline: "Downtown B and D from 6:00 AM". VoiceOver ends "Sunrise 7:08 AM".

**No train times.** In a transit phase with no server set ("Add your server's address in Settings."), or a server
that did not answer ("Your server did not answer (offline).") or an address `feed.get` refuses with words (an MTA
host, a plain `http://` address): that view instead of the transit one, chosen by the Screens' `Failed` and `Is`
rules. Today and Night need no server.


<div class="tbl" role="region" tabindex="0" aria-label="Table 17: 3.13 Day phases (day_phases.py; T-4673, Pernille, 2026-12-08), scrolls sideways" style="--tw:960px" markdown="1">

| Field | Kind | Limits and checks |
|---|---|---|
| Your Server | `text` → `server`, `max` 200 | the base address of the person's own server (the test one is `pywidget/relay/subway_relay.py`); `https://` in front when no scheme is given; `/arrivals` is added, unless the typed address already ends with it. Never an MTA host: `feed.get` refuses those with the recipe's words |
| Morning Starts, Day Starts, Evening Starts, Night Starts | `time` → `morning`, `day`, `evening`, `night` | defaults 6:00 AM, 10:00 AM, 5:00 PM, 9:00 PM. Four different times that follow each other round the clock, morning first; anything else (two the same, out of order) and the widget uses the defaults. The Page does not yet refuse it on Save (T-4704) |
| B Trains, D Trains | `toggle` → `line_b`, `line_d`, on | both off is read as both on (the Page should refuse it, T-4704) |
| Weekdays Only | `toggle` → `weekdays_only`, off | on: Saturday and Sunday show Today in the transit hours, and no request is made then |
| Today's Three | `list` → `today`, `max` 3, `order: manual`; item `text` → `text`, required, `max` 28 | Small shows two, the others three |

</div>


Station and direction stay the two defaults until T-4704's `stop` field lands (plan s4.5); each phase's view is its
default until a `choice` row for it is added (plan s4.5 "Shows").

**How it runs.** `read()` asks `feed.get` once a transit phase, each with `only=(ui.Between(start, end),)` and
`lead=600`, so a request is made only inside that phase or in the 10 minutes before it; the other answers "skipped"
and costs nothing. `fresh_for` 60 s and `keep_for` an hour in the app (the widget keeps no cache). `plan()` is the
Screens' own timeline: an entry now, one at each phase start in the next 24 hours (the switch needs no run), and one
every 5 minutes for an hour inside a transit phase so gone trains drop off; the reload ask is 15 minutes inside a
transit phase, else 5 minutes before the next one. Measured on the host (2026-12-08): 41 entries and 254 KB of
entries at 7:00 AM (the Screens drop the farthest ticks if a timeline would pass 256 KiB), 29 entries and 146 KB at
1:00 PM, under 0.03 s. The file imports neither `pywidget.http` nor `urllib`: the widget lane runs it
(`lane.premade_hits` is empty; `test_lane`).

**Seen on the iPhone 17e Simulator (2026-12-08, 10:58 AM to 11:01 PM ET).** UITests/DayPhasesSeenTests.swift (not on main yet: parked at refs/wip/T-4673-seen-test until the whole
WidgetKitCheckTests class it extends passes on the shared Simulator; `testZDayPhasesFourViewsWithLiveTrainTimes`, run with `tools/xc_run.sh --here`, 1 test, 0 failures, log
ops/runs/xcodebuild-20261208-225809.log) places a Medium Python widget set to Day phases on the Home Screen, with the
server set to the company's test relay (`pywidget/relay/subway_relay.py --mta-bd`, TLS on 127.0.0.1:8787, its test CA
trusted on that Simulator only) reading the MTA's B/D feed through `tools/terms_guard.py`'s relay route. The default
starts at 10:58 PM gave Night ("Tomorrow, Wednesday, Dec 9, Downtown B and D from 6:00 AM"). Live times exist only
now, so the other three phases were seen by moving their start to 30 minutes before the run (the Page's own `time`
fields; the other phases 2 hours apart, in order): Morning (125 St, downtown: D 11:11 PM, 11:18 PM), Day (today's
three and "Evening trains 1 hr, 28 min"), Evening (34 St-Herald Sq, uptown: D 11:14 PM, 11:24 PM). The test reads each
face with Vision and checks that a time on it is one the relay gave at that moment. **No B times:** the B does not run
late at night, and the feed read at 11:01 PM held no B trips at all (F, D, M and FS only), so both transit faces said
"No B times right now", as they should. A B time on the widget still needs a run in B service hours. Which view the
default times give at 7:00 AM, 1:00 PM, 6:00 PM and 11:00 PM is the host suite's (test_premade_day_phases.py). Shots:
pywidget/docs/design/day-phases-seen/t4673-*.png. Every feed read the relay made is saved with its address and date in
research/inbound/mta/relay-reads/ (reads.tsv and the raw bytes), as ruling #479 asks.

**Privacy.** The server the person types sees one request a run in a transit phase: the stop id, the lines and a
count, and this iPhone's IP address. Nothing else leaves the phone; nothing is written to the premade's file.

## 4. The data shape (what Idris and Pernille build to)

### 4.1 The declaration each premade carries

A literal dict `SETTINGS` in each of the seven modules, read without running anything (`ast.literal_eval`) by
`pywidget/tools/premade_catalog.py` into that premade's entry of `catalog.json`, which the app already bundles and
decodes (`GalleryEntry`). Countdown's, in full:

```json
"settings": {
  "v": 1,
  "title": "Events",
  "page_family": "systemMedium",
  "summary": {"list": "events", "one": "1 event", "many": "{n} events", "none": "No events yet"},
  "sections": [
    {"key": "events", "kind": "list", "label": "Events", "add": "Add Event", "edit": "Edit Event", "max": 20,
     "unique": "name", "sort": "at", "past_section": true, "footer": "page.cd.foot",
     "item": [
       {"key": "name", "kind": "text", "label": "Name", "required": true, "max": 16},
       {"key": "at", "kind": "date", "label": "Date", "after_now": true, "stamp": "set_at"},
       {"key": "symbol", "kind": "symbol", "label": "Symbol",
        "options": ["calendar", "airplane", "star.fill", "house.fill", "flag.fill", "book.fill", "car.fill", "figure.walk"]},
       {"key": "short", "kind": "text", "label": "Short Name", "max": 12, "footer": "page.cd.short"}]},
    {"key": "pinned", "kind": "pick", "label": "Show on Small", "from": "events", "by": "name", "none": "page.cd.soonest"}]
}
```

Sun's:

```json
"settings": {
  "v": 1, "title": "Place", "page_family": "systemSmall",
  "summary": {"key": "place", "field": "name", "none": "No place yet"},
  "sections": [
    {"key": "use_current", "kind": "toggle", "label": "Use Current Location", "permission": "location.when_in_use",
     "footer": "page.sun.cur"},
    {"key": "place", "kind": "place", "label": "Place", "zone_known": true, "name_max": 20, "footer": "page.local"}]
}
```

The other five follow s3 with the same keys. `"v"` is the declaration's format; the Page refuses a higher one it does
not know (`page.newer`), as the manifest reader refuses `newer_version`.

### 4.2 What each Page writes to `premade.json`

Keys the Page owns; every other key is left as found. These are the keys each premade already reads (its module
docstring), plus Countdown's `all_day` and the Habits `id` rule.


<div class="tbl" role="region" tabindex="0" aria-label="Table 18: 4.2 What each Page writes to premade.json, scrolls sideways" style="--tw:755px" markdown="1">

| Premade | Keys | Example |
|---|---|---|
| Countdown | `events`, `pinned` | `{"events": [{"name": "Lisbon trip", "at": "2026-12-18T12:00:00-05:00", "all_day": true, "symbol": "airplane", "set_at": "2026-11-15T09:41:00-05:00"}], "pinned": "Lisbon trip"}` |
| Sun | `use_current`, `place` | `{"place": {"name": "Lisbon", "lat": 38.72, "lon": -9.15}}` |
| Clocks | `cities` | `{"cities": [{"name": "Lisbon", "zone": "Europe/Lisbon", "start": "09:00", "end": "17:30"}, {"name": "Tokyo", "zone": "Asia/Tokyo", "start": "10:00", "end": "19:00"}]}` |
| Distance | `places`, `units` | `{"places": [{"name": "Home", "symbol": "house.fill", "lat": 40.713, "lon": -74.006}], "units": "imperial"}` |
| Habits | `habits` | `{"habits": [{"id": "h3f9a0c21", "name": "Read", "done": ["2026-11-14", "2026-11-15"]}]}` |
| GitHub | `repo` | `{"repo": "python/cpython"}` |
| Shortcuts | `shortcuts` | `{"shortcuts": [{"name": "Morning run", "symbol": "figure.walk"}]}` |
| Next 24 hours | `place`, `units` | `{"place": {"name": "Home", "lat": 59.9139, "lon": 10.7522}, "units": "metric"}` |
| Site status | `sites` | `{"sites": [{"name": "example.com"}, {"name": "https://example.org/status"}]}` |
| Day phases | `server`, `morning`, `day`, `evening`, `night`, `line_b`, `line_d`, `weekdays_only`, `today` | `{"server": "https://192.168.1.20:8787", "morning": "06:30", "weekdays_only": true, "today": [{"text": "Call the bank"}]}` |

</div>


## 5. Strings (DRAFT; no copy guide is approved)

This table is the full set. The strings the frames draw are the drawing script's own table (`draw_premade_inputs.py
--strings`); where both have a string, they match. T-5193 (Maren): the five rows from `page.dup` to `page.loc.nofix` were written
by the build (Idris, T-4468); each follows the voice rule (approved.md section 8) and is kept word for word. Apostrophes are
mixed already (straight in the four "couldn't" lines, curly in "hasn’t", "can’t"); the table copies the Swift exactly.


<div class="tbl" role="region" tabindex="0" aria-label="Table 19: 5. Strings (DRAFT; no copy guide is approved), scrolls sideways" style="--tw:790px" markdown="1">

| ID | String | Where |
|---|---|---|
| `page.title.*` | Events · Place · Cities · Places · Habits · Repository · Shortcuts | Page title; Gallery row label |
| `page.preview` | How your widget looks now. | under the well |
| `page.local` | Places stay on this iPhone. | footer, Sun, Clocks, Distance |
| `page.unreadable` | PyWidget couldn't read this widget's settings, so it changed nothing. | in place of the sections |
| `page.cantsave` | PyWidget couldn't save this change. Try again. | under the section |
| `page.newer` | These settings come from a newer PyWidget. Update PyWidget to change them. | in place of the sections |
| `page.ax.well` | Preview of your widget | VoiceOver label of the well |
| `page.ax.row` | Opens its settings. | VoiceOver hint of a list row |
| `page.place.choose` | Choose a Place | place row before one is set; search screen title |
| `page.place.search` | City | search field placeholder |
| `page.place.empty` | Search 7,342 cities stored on this iPhone. What you type never leaves it. | empty search |
| `page.place.none` | No city starts with “{q}”. Try its English name. | no hits |
| `page.place.nozone` | No time zone known | dimmed hit, Clocks |
| `page.place.current` | Use Where I Am Now (T-12979; Use Current Location before) | Distance's search screen |
| `page.loc.off` | Location is off for PyWidget. | footer, with Open Settings |
| `page.cd.foot` | Medium shows the next three. Small and the Lock Screen show the one you choose. | Countdown footer |
| `page.cd.add` | Add Event | add row; sheet title |
| `page.cd.edit` | Edit Event | sheet title |
| `page.cd.past` | Choose a date that hasn’t passed. | refusal |
| `page.cd.dup` | You already have an event called “{name}”. | refusal |
| `page.cd.full` | Countdown keeps up to 20 events. Delete a past one to add another. | footer at the cap |
| `page.cd.short` | Shown on the Lock Screen line. Leave it empty to use the name. | Short Name footer |
| `page.cd.soonest` | The soonest | first option of Show on Small |
| `page.cd.ended` | Ended | detail of a past event |
| `page.sun.cur` | Uses where this iPhone was when PyWidget was last open, or the place below when it has no location. | Sun footer |
| `page.cl.min` | A clock needs at least one city. | footer when one city is left |
| `page.cl.foot` | Small and the Lock Screen show the first three. | Clocks footer |
| `page.cl.hours` | In the place’s own time. An end before the start is the next morning; the same time is all day. | under Work Ends, in a place's sheet (DRAFT, T-4709) |
| `page.hb.del` | Delete “{name}”? Its check-ins are deleted too. | confirmation |
| `page.gh.bad` | Enter it as owner/name, like python/cpython. | refusal |
| `page.gh.foot` | Public repositories only. The widget asks GitHub for this repository’s numbers about every 15 minutes. | GitHub footer |
| `page.wx.foot` | The widget asks MET Norway for this place’s forecast only while PyWidget is open. Its coordinates and this iPhone’s address are sent and logged there. | Next 24 hours footer (DRAFT, T-4707, T-12039) |
| `page.st.foot` | Up to four. PyWidget asks each one at most every 5 minutes, also in the background, and keeps 24 hours of answers on this iPhone. | Site status footer (DRAFT, T-4710, T-12039) |
| `page.st.addr` | A web address, like example.com. Without http:// or https:// in front, https:// is used. | under Address, in a site's sheet (DRAFT, T-4710) |
| `page.st.bad` | Enter a web address, like example.com. | refusal under Address, in a site's sheet (DRAFT for Maren, T-6058) |
| `page.sc.foot` | Type the name exactly as it is in Shortcuts. PyWidget can’t see your shortcuts to check it. | Shortcuts footer |
| `page.try` | Try It | Shortcuts edit sheet's row; the launcher editor's own word |
| `page.try.hint` | Runs the shortcut with this name, to check that it is right. | its VoiceOver hint |
| `page.dup` | You already have one called “{name}”. | refusal; a list other than Countdown's events |
| `page.full` | This list is full. Delete one to add another. | footer at a list's cap, where no cap-specific line exists |
| `page.required` | This can’t be empty. | refusal, a required text field |
| `page.nocities` | PyWidget couldn't read its city list. Reinstall PyWidget to get it back. | in place of the search, when the city list cannot be read |
| `page.loc.nofix` | PyWidget couldn't find where this iPhone is. Try again outside or near a window. | Use Current Location, when no fix comes |
| `page.sum.*` | “{n} events”, “No events yet”, the place's name, “{n} cities”, “No places yet”, “{n} habits”, the repository, “{n} shortcuts” | Gallery row detail |

</div>


## 6. Build notes

For Idris (Swift):
1. `SettingsPage` and `PlacePicker` in `pywidget/ios/App/Pages/` (s2.6), decoding `GalleryEntry.settings`; a pure
   test per field kind's write (`swift test`, like CitySearchTests), including "keeps the keys it does not own" and
   "never overwrites a file it cannot parse".
2. The write on the run queue, then `WidgetWriter.refresh` with `.settingsSaved` (s2.3).
3. The Gallery detail row and the widget-tap route (s2.5). CitySearch reused unchanged; `cities.tsv` built into the
   app (CitySearch.swift's header: nothing builds it in yet).
4. Done when (the board line): on the iPhone, Countdown's event and Sun's place set from the app show on the placed
   widgets, and each of the other five takes its input the same way.

For Pernille (Python, small):
1. Countdown reads `all_day`: true drops the clock from `_when` ("Today", "Tomorrow") and keeps the event upcoming
   until the end of its local day, with no under-a-day timer. Without it a date-only event says "Today, 12:00 PM",
   a time nobody chose.
2. `SETTINGS` in the seven modules, and `premade_catalog.py` copying it into `catalog.json`.
3. A render test per premade with each text field at its `max`, in every family the premade claims. **Found while
   drawing:** in Countdown's Medium right column, render.py draws "Half marathon" (13 characters) as "Half mar…"
   and "126 days" as "126 da…", and the two text boxes overlap (the only QA issues in the sheets, frames 1, 3 and
   10). render.py does not apply `minimum_scale_factor`, so SwiftUI may shrink the name instead; the day count must
   never be the part that is cut. A 28-character name will not fit that column at any scale. Either the day count
   gets layout priority in `countdown.py` (my recommendation), or Name's `max` drops; the test decides which.
   *Settled (T-4468):* both: the day count has layout priority, and Name's `max` is 16.

## 7. Open items (company decisions; none needs the Investors)

1. **The reading in s1.** The Page lives with the premade's Gallery entry and widget until phase C makes premades
   projects. If the Investors meant an entry in the Projects list now, their words will say so.
2. **Copy.** Every string is DRAFT, with the rest of the app's strings.
3. **One file per premade.** Two placed Countdowns show the same events. Settings per placed copy need the widget's
   configuration to carry a settings id; phase C's project model is the place to decide it (Ines, Idris).
   *2026-12-02: settled. A widget's settings live in one place, its Settings section, and nothing is kept per placed
   widget (an Investor's 2:14 PM ET rule, #325 c7355832862; ADR-008 s23.5); a "no" from T-6825 leaves Edit Widget
   out of 1.0.*
4. **GitHub token.** Private repositories need the person's token in the Keychain; a secure field is a later step,
   reviewed on its own.
5. **Measured, not judged.** The character limits in s3 are design widths until s6 item 3 measures them.

## 8. Frames and QA


<div class="tbl" role="region" tabindex="0" aria-label="Table 20: 8. Frames and QA, scrolls sideways" data-n="1" style="--tw:559px" markdown="1">

| # | Frame | Shows |
|---|---|---|
| 1 | Gallery detail, Countdown | the new Events row under the family chips (route 2) |
| 2 | Events, empty | the well's real "No events" notice; only the add row |
| 3 | Events, saved | upcoming in date order, one past, Show on Small |
| 4 | Add Event | name, date, Time off, symbol, short name; Save on |
| 5 | Add Event, refused | a past date; Save off; the alert line |
| 6 | Place, empty | Sun's real "No place set"; toggle off; Choose a Place |
| 7 | Choose a Place | "Lis": real hits from cities.tsv, population order |
| 8 | Place, Lisbon | the well's real Lisbon sunrise and sunset |
| 9 | Place, location off | toggle off, the footer with Open Settings |
| 10 | Events at AX3 | rows stack, tiles hide, nothing truncates |

</div>


`qa.json` holds draw_ide.py's per-frame checks (clipped, truncated, overlapping, under 11 pt, and text contrast per
node against its composited background, 4.5:1, 3:1 large). Content behind a sheet and the disabled Save are exempt by
design, as in the launcher editor. Result, 2026-11-15: 10 frames per sheet, 6 issues per sheet, all the Countdown
widget overlap in s6 (Pernille item 3), none in the Page itself; lowest text contrast 5.49:1 (A) and 6.37:1 (B).
Dates in the frames are drawn in one English format; the build uses the system's date styles.

## 9. Buttons in 1.0 (T-4558)

**2026-11-18 (T-4764, Maren, from `reviews/359a4e52fb-pernille.md` L1).** This section covers the built twelve. s0
(T-4672) supersedes its 1.0 count: "one premade gains a button" and "the other eleven gain none" below were true when
written; s0 now plans Focus timer, Flashcards and Day phases with buttons, and six of the eleven leave the Gallery. The
slot figure in s9.4 is Habits' alone. Each new premade's buttons are counted against s3's caps in its own build line.

**Dated line, Maren, 2026-11-16 6:30 AM ET, with Ines's limits (ADR-011 s13 step 10, accepted at 137c133087; plan.md
chair note 2026-11-15 10:00 PM).** One premade gains a button in 1.0: **Habit tracker**, a **Done today** button per
habit shown. The other eleven gain none. Every count sits inside ADR-011 s3's caps, and the build fits the 1 slot day
(0.5 to 2) plan.md gives step 10 (s9.4). The launcher premades (`widgets/premade/launcher/`, built, not released) are
not among the twelve; their tiles are `Link`s through the launcher path, which s3 does not count, and nothing changes.

**2026-11-17 (T-4763):** the slot figure above no longer holds. The mark became an operation with its own result
channel (s9.2), and s9.4 now puts it at 1.5 (1 to 2.5) slot days.

### 9.1 The test each premade had to pass

1. **It does more than open pywidget.** Apple: "An interaction with a button or toggle should do more than open the
   app" (ADR-011 [A3]). Opening a Page, a link or an app is the tap's job, or a `Link`. So a premade's button runs one
   of its own declared functions.
2. **It can run inside the widget.** On iOS 18 to 26 an in-widget run has no location fix, no motion reading, no
   network wait and no keyboard, in one 2.0 s budget (ADR-011 s4). A button that needs any of those opens pywidget
   on every tap, which is the tap again.
3. **A person would do it from the Home Screen, often.** Daily, not once at setup.
4. **It fits.** Each counted button has a 44 x 44 pt hit area with 12 pt to the next (ADR-011 s3), measured on the
   smallest iOS 18 phone (375 x 667 pt; 16 pt widget margins: Small 116 x 116 usable, Medium 289 x 116, Large
   289 x 292).

No premade draws a `Button`, `Toggle` or `RefreshButton` today (`grep` of `widgets/premade/*.py`, 2026-11-16), so the
habit buttons are the only counted instances in any premade.

### 9.2 Habit tracker: Done today

**What exists (T-10011, Pernille, 2026-12-25).** The Builder design (`habits.blocks.json`) draws the button; the Python
premade's own views don't. The app carries the file, but Get's copy stays the premade's own Python, for a tap can't save yet. Where it
differs from the text below:
- **Built, in `habits.py`:** `stored` in `read()`; `mark_op` (the checks on a tap's args, giving the operation or
  nothing); `apply_op` (the operation on the file's data; here and not in `_premade.py`, because a Gallery copy carries
  the frozen `premade_v1`); `check`, the button's function. The shared cases are
  `pywidget/tests/fixtures/premade_ops.json`.
- **`check` raises for a mark it can't save.** There is no `ui._premade_op`, slot, `premade_op` in the document or
  writer in the app, so nothing is written and the button does not turn. `test_premade_design_gate` fails if Habits
  joins `PremadeDesigns.held` while it raises.
- **The args come as a List row's do**, `{"index", "item"}`: `habit`, `day` and `done` are in `item`, with the row's
  words. The function's time limit is the Builder's 1 s, not 0.5.
- **The channel must take a Gallery copy.** Below it is first-party only (`pywidget.premade.` ids), but the design only
  ever runs in a copy, `<project id>.habits`, a widget of the person's own project, whose file the app's writer has to
  find. That is a decision for the build of the channel: it opens the operation to code a person can edit.
- **The layouts** make room for the refresh button (T-5816, newer than this section). Medium keeps its head; Large has
  each button beside its habit's name and dots and keeps the best streak; Small's button sits at the foot of the
  streak. The dots are 8 pt symbols on Medium and Large. By the estimates (none measured), on the smallest phone
  Small's button is about 10 pt under the refresh button's tap area, not 12. The largest-text steps are not built: a
  Builder layer can't change with the text size.
- **VoiceOver's words are fixed**, "Mark done today" and "Undo today": a Button's words can't carry the habit's name.
  The name is read just before it.

**What it does.** A tap marks today done for that habit; on a habit already done today, a tap takes today's mark off,
so a slip of the thumb is undone with a second tap. It is a `Button`, not a `Toggle`, because `Toggle` stays inert in
1.0 (ADR-011 s7 item 5). The background tap is unchanged: the Page, focused on the habit (s2.5, T-4515). The week's
other days are still set in the Page.

**The action.** `@widget.action("check", timeout=0.5)` in `habits.py`, one name for every row (one setting, separate
taps; ADR-011 s7 item 2). Each drawn instance carries `args` of numbers only (ADR-011 s1):


<div class="tbl" role="region" tabindex="0" aria-label="Table 21: 9.2 Habit tracker: Done today, scrolls sideways" style="--tw:724px" markdown="1">

| arg | value | why |
|---|---|---|
| `habit` | the habit's `id` read as a number: `"h1a2b3c4d"` -> `0x1a2b3c4d` (at most 4,294,967,295, exact in JSON) | names the habit, not its row, so a reorder in the Page between draw and tap cannot mark the wrong one |
| `day` | the local day drawn, as days since 1970-01-01 | a tap just after midnight marks the day the person saw |
| `done` | 1 to mark, 0 to unmark: the opposite of what the button showed | a repeated or stale tap does what the person saw, never a <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> flip |

</div>


The handler treats `args` as untrusted (ADR-011 s7, L2): an unknown `habit`, a `day` outside today and the six days
before (the Page's own limit, s3.5) or any other value changes nothing. Only a habit whose `id` came from
the file draws a button; any other keeps its `Link`. `habits.py` `read()` cannot tell the two apart as it stands: it
writes `str(h.get("id") or _slug(str(h["name"])))`, so a file from before the Page (no `id`) still gets an id, the
slug of the name's first word, and `draw()` would put a button on it with a made-up id. A slug can also take the
stored id's own shape: a first word `h1a2b3c4d` gives the id `h1a2b3c4d`. So `read()` sets `"stored": True` on a habit
only when the file's entry has an `id` that is a string of `h` and 8 lower-case hex digits (the form the Page writes,
s4.1), and `False` otherwise, and `draw()` draws a button only where `stored` is true. The slug stays as the habit's
`id` for the row's `Link` URL (`_url`). T-4705's handler cases add a pre-Page habit (no `id`) and one whose name's first
word is `h` plus 8 hex digits: neither draws a button. The tree's `v` covers the `args`, so a tap on a widget drawn
before a change is N4 (ADR-011 s8), not a wrong mark.

**Per family, against s3's caps.** Area figures in this table are estimates from the type sizes at the default text size
(subheadline 20 pt line, footnote 18, headline 22), worked in one script on 2026-11-16; larger text sizes follow the
table, under "When the text grows". Pernille's render test and Idris's step-6 screenshots measure them.


<div class="tbl" role="region" tabindex="0" aria-label="Table 22: 9.2 Habit tracker: Done today, scrolls sideways" style="--tw:898px" markdown="1">

| Family | Buttons / cap | Layout with buttons | <span title="Whether we may and can build it: our rules and banned areas, and a first version Idris can finish by Day 22. A subject off the Investors&#x27; list is noted, not dropped.">Fit</span> (usable 375 pt phone) |
|---|---|---|---|
| `systemSmall` | 1 / 2 | the one habit; the button at the trailing end of the streak line; the streak number drops from 44 to 34 pt; "day streak" moves under it; the "Habit" eyebrow goes | height 109 of 116; width at a 3-digit streak 113 of 116 (3 pt spare: the render test at "365" decides; if it fails, the number drops to 30 pt) |
| `systemMedium` | 3 / 4 | three columns instead of three rows: name (footnote, up to two lines), the week's dots at 9 pt, the button under them; the "This week" head goes | three stacked rows need 156 of 116 pt, so rows are impossible. Columns 88 pt wide: dots 84; height 101 of 116; 56 pt between hit areas |
| `systemLarge` | 6 / 8 | two columns of three cells: name above (subheadline, one line), dots at 9 pt and the button beside them; the head becomes one line; the letters row, the "Best streak" footer and the "Tap a habit to log" hint go | six stacked rows need 324 of 292 pt, so rows are impossible. Cells 138 pt wide (row 133), 68 tall; grid 228, with the head 264 of 292 |
| `accessoryCircular` | 0 / 0 | unchanged (the gauge) | cap is 0 |

</div>


In every cell and column the name and dots stay a `Link` to the Page with the habit's focus; links are not counted
(ADR-011 s3). These are my layouts; their frames, in Paper and Studio, are drawn before the build (s9.4).

**When the text grows (T-4764, from review M2).** Every text in these layouts is a text style, so it grows with Dynamic
Type. The 44 pt hit areas do not, and neither do the dots: they are circles drawn in points. So the rule is that text
gives way and the button never does. A button keeps its whole 44 x 44 pt hit area, 12 pt from the next button and
inside the widget, at every text size. A layout that cannot keep that is not squeezed: it is replaced by the next step.
Inside the approved look (creative/approved.md): the steps use the same type styles, the same 9 pt dots and the same
button, and nothing is added to the identity. In this order, in every family:
1. **The head, eyebrow and hint lines go** (what the cell says anyway: "This week", "Tap a habit to log").
2. **The name goes from two lines to one**, then scales to 0.8 for width (`minimum_scale_factor`, never under 11 pt: the
   floor ADR-011 s3 sets for a button's label), then ends in an ellipsis. The full name is still read by VoiceOver, on
   the `Link` and in the button's label.
3. **The cell changes shape and fewer habits show.** Medium's three columns become two, drawn as Large's cell. Large's
   three rows become one column of two, from AX3. The Page still holds every habit; the widget
   shows the first ones, as now.
4. **The dots do not shrink.** They do not grow with the text, so there is nothing for them to give back. Review M2
   offered "the dots shrink" as one order; 84 pt of dots in an 88 pt column is already the smallest the 9 pt design
   allows, and a smaller dot is a new look.

Where each step starts (estimates from Apple's Dynamic Type table as I recall it, footnote 13 / 19 / 44 pt and
subheadline 15 / 21 / 49 pt at Large / xxxLarge / AX5; not measured: Idris checks in the Simulator, and the render test
and screenshots at the largest text size measure):


<div class="tbl" role="region" tabindex="0" aria-label="Table 23: 9.2 Habit tracker: Done today, scrolls sideways" style="--tw:1280px" markdown="1">

| Text size | Medium (116 pt tall, 289 wide) | Large (292 pt tall) | Small (116 pt tall) |
|---|---|---|---|
| Large to xLarge (the default range) | the table above: three columns, name up to two lines | the table above: two columns of three, head on one line | the table above |
| xxLarge to xxxLarge | step 2: name on one line, because two lines need 117 of 116 pt at xxxLarge; 91 of 116; the name shows about 11 characters at 0.8 scale, so a 13-character name ends in an ellipsis | step 1: the head goes (it would need 296 of 292); cells 76 tall, grid 252 of 292; the name shows its 13 characters | the streak number is 30 pt (the existing fallback) because "day streak" grows from 18 to 26 pt of line and 109 would become 117 of 116; now 112 of 116 |
| AX1 to AX5, only if a widget draws them (below) | step 3: two columns, 140 pt each, the first two habits; a cell is name above (one line), dots 84 and button 44 beside it, 136 of 140; height 78 at AX1 to 106 of 116 at AX5 | AX1 and AX2: cells 82 and 88 tall, grid 270 and 288 of 292. AX3 to AX5: one column of two habits, cells 96 to 113 tall, 204 to 238 of 292, because a name in a 138 pt cell shows only 7 to 9 characters | as the row above |

</div>


Which AX sizes a widget draws is not settled. ADR-011 s3 says widgets take Large to AX5 (Apple, [A4]); the renderer's
clamp at xxxLarge (design-system-v0 s3.2; API.md A5, proposed; `viewtree.schema.json`) says no widget sees an
accessibility size. The steps hold either way: the AX row applies only if the clamp does not. The largest text size a
widget draws at is xxxLarge while the clamp holds and AX5 if it does not, and s9.4's frames and screenshots are taken
there. The tiers are `When("dynamicTypeSize", [...])` branches, each a whole layout (API.md, `When`), so Pernille builds
them in `habits.py` and the render test reads each branch.

**How it reads.** The button is a symbol only, drawn at 28 pt in its 44 pt hit area: `circle` when not done,
`checkmark.circle.fill` in the accent when done (the dots' fill, `widget_accentable`). Its VoiceOver label (DRAFT, <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>):
"Mark Reading done today" when not done; "Undo Reading for today" when done (the habit's own name in place of
"Reading"). Words stay about the person's own log (done, not done, streak); nothing says what a habit is good for or
gives health advice (Commandment 7). The redraw adds no transition (ADR-011 s3). On a locked phone the button waits
for unlock (ADR-011 [A3]); Habits has no Lock Screen family with a button.

**Where the mark is written.** Check-ins live in `premade.json` under `habits[].done`, written today only by the Page
(s3.5). Habits runs in the widget lane, where `Store.save()` writes nothing because `fcntl` is not on the lane's import
list (s2.3.1). The handler's mark must reach that same file, or the widget and the Page disagree. With the button,
`habits` has two writers, so it merges by operation (s2.3.1, dated line 2026-11-17). Each copy of the list is read
seconds before its writer saves: the run's copy at the run's read, and the Page's when it opened. Neither copy is ever
written back whole. (Revised 2026-11-17, T-4763, from T-4601 H1 and M1. The 2026-11-16 text had route B return the
whole changed list. Under s2.3.1's by-key merge that loses a mark or a Page edit, whichever saved first, with no error.
Checked against the code on 2026-11-18. Four corrections, all below: the channel's gate is a slot `widget_tree.emit`
opens, because the handler runs outside `ui._first_party()`; the request rule is checked in `emit`, because
`validate(doc)` never sees the request; the render's own read reapplies the operation; and the writer moves to `Shared/`
so the extension can build it.)

*The mark is an operation.* The handler never returns the list. After its checks it yields one operation, made of the
same three numbers as its `args`:
`{"key": "habits", "op": "mark", "habit": 439041101, "day": 20774, "done": 1}` (habit `h1a2b3c4d`, 2026-11-17).
The handler hands it over with `ui._premade_op(op)` (the result channel, below) and returns `None`, so the state stays
`{}`. It never puts the list, or `premade_file`, in the state: that would be committed to `state.json` and read by the
next run in place of the file (`_premade.open_store`, `FILE_KEY`).

*The render in the same run draws the mark.* The render does not see the handler's copy: `install()`'s timeline
provider calls `read(now, open_store(widget.id, state))`, which opens the file again. So `_premade.open_store`
applies the run's pending operation (if its `key` is one the opened store holds) to the store's data in memory, with
`_premade.apply_op(data, op)`, and never through `Store.set`, so the store is not dirty and no save writes it. Until
the commit the file still lacks the mark; the tree drawn from the marked copy is the one committed with it.

*The operation, exactly* (one pure function on each side: `_premade.apply_op` in Python, `PremadeFileOp.apply` in
Swift; both test against the same cases, s9.4). The habit is the one whose stored `id` equals `"h"` plus `habit` as
8 lower-case hex digits (`"h%08x"`). The date is 1970-01-01 plus `day` days in the Gregorian calendar with no time
zone (Python `dt.date(1970, 1, 1) + dt.timedelta(days=day)`; Swift: UTC calendar), written `YYYY-MM-DD`. For
`done: 1` that date is appended to the habit's `done` if missing, and for `done: 0` every copy of it is removed. Nothing
else in the file changes: not the order of habits or of other dates, the name, the habit's other days, or the other
habits and keys. Applying the operation twice gives the same file as applying it once, because `done` is the state the
person chose, not a flip. If no habit has that id (the Page deleted it after the draw), or nothing would change, the
file is not written and no error is raised. The run's tree and state still commit, and a `.settingsSaved` refresh
(s2.3 step 2) is queued so the tree catches up.

*The Page applies its own edit per habit id.* `habits` is the one list in 1.0 with an `id` rule (s4.1;
`SettingsField.id` is non-nil only there). For such a list, `SettingsPageModel.putRow`, `deleteRow` and `moveRows`
(`App/Pages/SettingsPage.swift`) stop sending the whole list through `saveList`. Each turns its edit into operations and
hands them to `PremadeFileOp.apply(_:folder:wait:)`, which re-reads the file under the lock and applies them, habit by
habit, in one hold:
- a rename (the sheet's `name` differs from `edit.original`'s) sets that id's `name`;
- check-ins: the dates in the sheet's `done` and not in `edit.original`'s are `mark` with `done: 1`, the dates in the
  original and not in the sheet are `mark` with `done: 0`, the same operation as the button's. Only the days the person
  toggled in this sheet are applied;
- an add appends the new row with its new id, and does nothing if the id is already there;
- a delete removes the id, and does nothing if it is already gone;
- a reorder puts the ids in the Page's order, with any id the Page did not have kept after them in the file's order.

The row being edited is found by its `id`, never by value. Today `putRow` and `deleteRow` look the original up with
`rows.firstIndex(of:)` and write nothing if it is gone (review M3). After a reload has brought in a mark, the original
held by an open sheet no longer equals the row, so a by-value lookup would refuse the rename. By id, it goes through.
Habits this edit did not touch keep the file's value. So a mark and a rename made from copies read before either
saved are both kept, in either order. A mark and a Page toggle of the same habit and day are two target states, and
the later save's state stands: that is what the person did last, not a silent loss. Countdown's `events` and the other
lists keep their single writer and the whole-key write.

*The Page reloads when a widget run commits.* `PremadeFileOp.apply` posts one Darwin notification after a rename that
changed the file: `app.pywidget.premade.changed`, no payload. The name is spelled once in `Shared/`, never built from
`Bundle.main`, because the extension's bundle id differs from the app's. Python never posts: the lane refuses `ctypes`
(`lane.py`), and the keys Python saves by key are keys no Page edits. Under route A, the Swift run code posts it after
the action run returns. An open Page (`SettingsPageModel`) calls `load()` when the notification arrives and when its
scene becomes active. Today `load()` runs only in `init`. An open edit sheet keeps its fields and its `edit.original`.
Its Save is applied per id as above, so the reload neither throws the edit away nor overwrites the mark. A widget can
be tapped while pywidget is in front, from Notification Center or the Today view, so foreground alone is not enough.

*The result channel* (ADR-011 s7 has none: a handler returns state, and a premade's state is `{}` in 1.0). In 1.0 the
channel is first-party only and carries one operation per run:
- **Python.** `pywidget_ui._premade_op(op)`, private and not in API.md's public rows. It works only while a slot is
  open, and only once per slot. `widget_tree.emit` opens the slot around `run_handler` when the request
  `is_first_party` and carries an `action`, and closes it when the handler returns or raises. Any other call raises,
  which fails the handler, so nothing is written (ADR-011 s7 (b)). The gate is the slot, not `ui._first_party()`:
  the runner enters `_first_party()` only around the module's own execution (`runner.py`, `_go`), and the handler runs
  later, in `records.finish`'s tree step, outside it. The runner's `_clear_first_party()`, at the start of every run,
  also empties the slot, because `pywidget_ui` stays loaded across runs. If the handler succeeds, `emit` takes the
  operation from the slot and passes it through `build` to `Widget.document(timeline, state=state, premade_op=op)`,
  which writes it at the document's top level as `premade_op`. The document's `state` is unchanged. A host test reads
  it with `ui._take_premade_op()` after `Widget.run_action`; `run_action` still returns the state.
- **Checked in four places.** (1) At the call: a dict with keys exactly `key`, `op`, `habit`, `day`, `done`; `habit`
  an integer from 0 to 4,294,967,295; `day` an integer; `done` 0 or 1. (2) In the document: `validate(doc)` checks the
  same shape and that `widget.id` starts `pywidget.premade.`. `validate` sees only the document, so the request rule,
  `premade_op` only with `first_party: true` and an `action`, is checked in `widget_tree.emit`, which has the request.
  (3) In Swift, decoding the result in the action run's body before `Commit.commit`: the same shape again, the widget id
  `pywidget.premade.habits`, and the `(key, op)` pair on a fixed Swift allow-list with one row in 1.0. Anything else
  ends the run as `error`, and nothing is written: state, tree and file all stay as they were. (4) In the writer: the
  id lookup above.
- **Committed** inside `run.lock`, in ADR-011 s7's lock order: `run.lock`, then `state.lock`, then
  `premade.json.lock`. No writer takes them in another order; the Page and Python take only `premade.json.lock`.
  `WidgetStateCommit.Commit.commit` (`Shared/WidgetStateCommit.swift`) gains an optional `before: () -> Bool`. It is
  called inside its `state.lock` hold, after the `rev` check and before `state.json` is written. For a run with a
  `premade_op`, `before` runs `PremadeFileOp.apply`. If `before` returns false, nothing is written and the commit
  answers a new case, `.premadeBusy`. The tree's compare-and-replace follows in its own hold, as now. The file goes
  first because it is the record. If `state.json`'s write then fails, the mark stands and the next run draws it: a
  premade's state is `{}`, so nothing is lost. In the extension, `apply`'s wait is cut to what is left of the run's
  2.0 s budget, and `.premadeBusy` is the run's `busy` row (ADR-011 s7). The extension finds the file's folder as
  `ExtensionLane` does for a premade's scripts folder (`WidgetFolder.sharedScripts` in the App Group).
- **Contract lines.** bridge-contract.md gains v5.12 (the document's `premade_op`, request unchanged, `contract: 5`
  kept because it is additive in one bundle). ADR-011 s7 gains a dated line that a first-party handler may yield one
  premade operation. Both are Pernille's to write at step 5.

The same Swift writer, `PremadeFileOp.apply`, serves the Page, the extension on iOS 18 to 26 and the app's run on
iOS 27. It lives in a new `Shared/PremadeFileOp.swift`. The Page's locked writer, `PremadeSettingsFile.write`, and its
`read` and `locked` sit in `App/Pages/PremadeSettings.swift`, which the extension target does not compile
(`project.yml`: `PyWidgetExtension` takes `Widget` and `Shared`). So `read`, `locked`, `lockName`, `lockWait` and
`tempPrefix` move to `Shared/` with it, and the Page keeps calling them there. Two ways to get the mark into the file, Pernille's and Idris's to choose at
the step-5 and step-6 reviews:
- **B, recommended:** the channel and the Swift writer above. No lane change.
- **A:** `fcntl` joins the lane's `ALLOWED` (70,112 bytes, already on the device slice). The handler applies the same
  operation itself through a new operation save in `_premade_lock` (`_premade_lock.apply(folder, op)`, using
  `_premade.apply_op` under the lock), not the by-key `save`. This is a lane decision.
  The file is written before the commit, outside s7 (b)'s "writes nothing", and the Page still needs the per-id edit
  and the reload.

Not chosen: keeping the button's marks in the widget's `state.json`. Two stores of one person's check-ins would show
different weeks in the widget and the Page.

### 9.3 The eleven without a button


<div class="tbl" role="region" tabindex="0" aria-label="Table 24: 9.3 The eleven without a button, scrolls sideways" style="--tw:958px" markdown="1">

| Premade | Why not in 1.0 | What would change it |
|---|---|---|
| Countdown | adding or renaming an event needs typing (the Page); choosing the event Small shows is a setting, not a daily act | none planned |
| Sunrise and sunset | shows a figure; nothing to act on | none |
| Steps and floors | the reading comes from Motion & Fitness; a button could only refresh, which is ADR-007's `RefreshButton`: not person-settable, and it would spend a cap for a reading the app already updates | none in 1.0 |
| Distance to a saved place | needs a location fix, which a widget run here does not get ("while PyWidget is open"); every tap would open pywidget, the tap's job | none |
| Altitude | the same: a fix while pywidget is open | none |
| Shortcuts launcher | its tiles are `Link`s that run a shortcut through pywidget, which iOS must bring forward to open Shortcuts; links are not buttons and stay uncounted | none |
| Storage | shows a figure | none |
| Day progress | shows the clock | none |
| Quote of the day | its caption promises one quote a day, and its list is not picked yet (`PERSON_PICKED = False`: three layout samples). "Another quote" over three samples would show the same lines | first candidate after 1.0, once the L16 list is picked |
| Overlap clocks (World clocks until T-4709) | shows times and shared hours | none |
| GitHub repository | a refresh is a network fetch, and GitHub is not a lane premade (it saves its cache through `_premade_lock`, s2.3.1), so the button would open pywidget on every tap | none |

</div>


### 9.4 Build cost, for Idris (Commandment 13 reviewer)

**Done of this table (T-10011, 2026-12-25):** the `habits.py` row, but for its largest-text layouts, its first-render
sheets and the render measurements, and `apply_op` with its shared cases from the row under it. Of the test below, a
mark made after the Page's rename or delete, the operation twice, a habit with no id and a bad day or habit pass in
Python (`test_premade_builder.Habits`). A rename saved after a mark, the lock and an open sheet need the app's half.

After ADR-011 steps 4, 5, 6a and 6 (the generic path: signing, the Python run, the state commit, drawing). Nothing
here adds a Swift view; the habit button is an ordinary drawn `Button`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 25: 9.4 Build cost, for Idris (Commandment 13 reviewer), scrolls sideways" style="--tw:1044px" markdown="1">

| Part | Who | Size | On the slot |
|---|---|---|---|
| Frames for Small, Medium and Large in Paper and Studio, hit areas outlined, VoiceOver order; and Medium and Large at the largest text size (s9.2, "When the text grows"), hit areas outlined (no frames are drawn yet; no script draws them, so each is drawn by code when this row starts) | Maren | 0.5 day, plus 0.25 for the two larger frames | no, beside it, before the build |
| `habits.py`: the `check` handler, the three layouts, the docstring's "no widget buttons in v1" line; host tests (mark, unmark, unknown `habit`, `day` out of range, a failed handler writes nothing); render tests at name `max` 13 and a 3-digit streak; trees, first renders and `catalog.json` re-run | Pernille | 0.5 day | no, beside it, as plan.md counts her step 5 |
| The result channel's Python half (s9.2): `ui._premade_op` and its slot, opened by `widget_tree.emit` around `run_handler` for a first-party action run and emptied by `_clear_first_party()`; `premade_op` through `build` and `Widget.document`, its shape in `validate(doc)` and its request rule in `emit`; `ui._take_premade_op()` for host tests; `_premade.apply_op` and `open_store`'s in-memory apply for the same run's render; bridge-contract v5.12 and the ADR-011 s7 dated line; tests (refused with no slot, in a non-first-party or non-action run, twice, with a bad shape; a handler that raises after the call yields none; the render after a mark draws it; the store is not dirty after it) | Pernille | 0.5 (0.25 to 1) | no, beside it as step 5 work; it must land before Idris's next row starts |
| The extension's writer (s9.2): `Shared/PremadeFileOp.swift` with `apply`, and `PremadeSettingsFile`'s `read`, `locked` and their constants moved from `App/Pages/` to `Shared/` so the extension builds them; the lock wait cut to the run's budget; decoding and checking `premade_op` in the action run's body; `Commit.commit`'s `before` and `.premadeBusy`; the Page's per-id `putRow`, `deleteRow` and `moveRows` for an `id` list, finding the row by id; the Darwin notification after a changing rename, and `load()` on it and on scene active; tests as below | Idris | 1 (0.5 to 1.5) | yes |
| On the iPhone (iOS 26): a lane Habits widget's button marks today without opening pywidget; Habits' measured T against `timeout` 0.5 + T <= 2.0 s; a locked-phone tap; a tap from the Today view with the Page open, whose rows show the mark; screenshots of the three sizes with hit areas outlined, and Medium and Large again at the largest text size, each button's whole 44 pt area inside the widget | Idris | 0.5 (0.25 to 1) | yes |
| **Total on the slot** | | **1.5 (1 to 2.5)**; plan.md's 1 (0.5 to 2) no longer holds | |

</div>


**The test (replaces "a mark and a Page save in the same second both survive", which a whole-list writer could pass by
timing).** A mark and a rename, each made from a copy read before the other wrote, are both kept. Shape, from
Pernille's `lost_mark.py`: two writers read the same file; the widget writer marks today on `h0000abcd`; the Page
renames `h0000abcd` from `Read` to `Reading`; both commit, mark first and then the other order. Each order must end
with the name `Reading` **and** today in `done`. The same test also covers: a Page toggle of another day of that habit
alongside the mark, both kept; a Page delete before the mark, where the mark writes nothing and no error is raised; the
operation applied twice, giving the same file; the second writer in another process holding the lock (s2.3.1's
cases); and an edit sheet opened before a mark, saved after the Page reloaded, which keeps both the rename and the mark
(the by-id lookup). Idris's Swift tests, run through `tools/xc.sh`. `_premade.apply_op` and `PremadeFileOp.apply` read
the same cases from one file, `pywidget/tests/fixtures/premade_ops.json` (before, operation, after), so the two sides
cannot drift. Pernille's host test runs the Python order of the same shape with `lost_mark.py`'s two copies.

**Does 1 slot day hold? No.** The old 0.5 for the commit assumed reusing a writer as it stood. The operation writer,
the Page's per-id save and its reload, and the result check are new Swift, and they need to reach the extension as
well as the app. The likely figure is 1.5 slot days, with a range of 1 to 2.5. Changing plan.md's step 10 row is
Ines's. Checked on 2026-11-18, the figure stands. The Page's locked writer has landed (`PremadeSettingsFile.write`,
T-4532), so the lock itself is not new. Moving it to `Shared/`, the `Commit.commit` hook and the by-id lookup are each
small, and they sit inside Idris's range. ADR-011 step 6's action commit has no caller yet (`WidgetStateCommit.run` is
used only by its tests), and this row starts after it, as the table's head says. What would push it to 2.5: route A
instead of B; step 6 landing without a place for the body to read the document before the commit; the Python channel
landing late; or Habits' T above 1.5 s, so its buttons fall back to links that open pywidget (it still works,
visibly; ADR-011 s4). `LauncherPremadeSlots.write` still takes no lock (T-4570), but it writes launcher folders, not
Habits', so it does not hold this up.

The board line is Idris's to add when T-4558 is ticked (the board line says so). A draft he can take or change:
`[build] Habit tracker's Done today button \| Idris with Pernille, step of T-4478, after ADR-011 steps 4, 5, 6a, 6:
premade-inputs.md s9. Done when: tests: the handler cases in s9.4, and a mark and a rename from copies read before
the other wrote, both kept, in both orders; seen: on the iPhone (iOS 26) a lane Habits widget marks today without pywidget opening, and Small, Medium
and Large screenshots with hit areas outlined, plus Medium and Large at the largest text size.`

### 9.5 Open

1. **Route A or B** (s9.2): Pernille and Idris, at the step-5 and step-6 reviews. I recommend B. Either way the mark
   is an operation, and the Page saves `habits` per id (s2.3.1, 2026-11-17).
2. **The `entry()` lint and `accessibility_label`.** ADR-011 s3 has the lint print "Button 'x' has no text" when a
   label has no text. The habit button's label is a symbol with an `accessibility_label`; the lint should count that
   as text. Pernille's, in step 5.
3. **Name length.** Settled: s3.5 says Name `max` 13, as `habits.py` `SETTINGS` has it (measured, c00ce27e15); the
   layouts here use 13 (T-4648 corrected s3.5).
4. **Strings** are DRAFT, like every app string, until a copy guide is approved (C51).
5. **Which text sizes a widget draws** (s9.2, "When the text grows"): ADR-011 s3 says Large to AX5, the renderer's
   clamp says xxxLarge. Idris checks in the Simulator; the AX row of the table is built only if the clamp lifts.
{% endraw %}

</div>
