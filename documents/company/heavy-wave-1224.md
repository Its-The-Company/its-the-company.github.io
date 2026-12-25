---
layout: "default"
title: "Five heavy sessions on Evan&#x27;s account, from December 24"
section: "documents"
description: "One session takes one part below, whole: part 1 is T-12796, part 2 is T-12794, part 3 is T-12795, part 4 is T-12835, part 5 is T-12836. Parts 6 to 8, for the evening of December 24: T-12875, T-12876, T-12877. Parts 9\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/heavy-wave-1224.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/heavy-wave-1224.md</code></span></div><h1>Five heavy sessions on Evan's account, from December 24</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Asked for by an Investor on #503: "please continue work, using incredibly heavy sessions with many subagents. These may
build upon the work it suggested in its large plans, or create mockups if these plans did not already include them"
(c8041318234, 12:38 PM ET 12-24), and "such as grouping tasks together or assigning heavy agent sessions to build this"
about the long chain of connected tasks (c8041492127, 12:44 PM). New app work comes first (c8041414935). an Investor:
new abilities before polish (c8040874830). His account's week resets Saturday 12-26, 10:00 AM ET. Nobody is at the Mac
mini, so no step may need a person there.

One session takes one part below, whole: part 1 is T-12796, part 2 is T-12794, part 3 is T-12795,
part 4 is T-12835, part 5 is T-12836. Parts 6 to 8, for the evening of December 24: T-12875, T-12876, T-12877.
Parts 9 and 10, for the night of December 25: T-12995, T-12991.

## Rules for all of them

- **You lead; helpers do the work, many at once.** Up to 12 helpers for each session while the Mac mini's load average
  (`uptime`) is under 40; over that, start no new ones until it falls. Opus for every builder, reviewer and drawer; name
  the model in each call. Each helper gets its own files and its own question. Two helpers never edit one file at the
  same time.
- **One copy, a few merges.** Work in your session's own copy. Merge in groups of tasks that belong together, each group
  reviewed by someone who wrote none of it, each merged as soon as it is whole. Never one merge for each task, and never
  one at the very end. Name every task a group finishes in its commit words and in the hand-back.
- **Save as you go:** commit by path after each large step, so the session's time limit loses nothing. Before the time
  limit, write what is done, what is owed and the next step into the line's state file and a note on the line.
- **Files others are changing.** `python3 tools/dispatch.py main-feature --list` and `python3 tools/personal_claims.py
  list` say who has what. Write new files first. Join a shared file (design.py, catalog.py, compiler.py, community.py,
  BuilderDesignReader.swift, BuilderCanvasModel, BuilderRowFacts, BuilderStylePanel, BuilderLayerRow, AIEditBuilder)
  last, on a fresh main, in one short step, then merge at once. The charts work (T-12346) and T-12340's copy change most
  of them today and merge first. Parts 1 and 2 share design.py, catalog.py, compiler.py and BuilderDesignReader.swift:
  the one that is ready first merges first, and the other joins after it.
- **Xcode is short.** Build 25's checks come first until it is sent. Python tests on the Mac mini and a Swift type check
  prove most of a step; ask for MacBook runs once for a group, never once for a task. No upload, no phone run. A
  measurement on the iPhone is written down as owed.
- **Checks stay as they are.** Every test that a task's line asks for is run before it is called done. Say what didn't run.
- **A question only the Investors can answer** is named in the hand-back, never posted, and never guessed: build what
  doesn't depend on it.
- **Colours** (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span> of 12-24): any layer's colour may be picked by hand; colour and palette settings in Setup are
  optional. Build nothing from the first themes plan. T-12793 has the new one.
- No new tools, test systems or process lines.
- Until the six plans are on main, read them with `git show personal/a21:<path>`. Never edit their files: a merge of them
  is running.

## Part 1. The chain that holds up 40 tasks (T-12796)

Forty open Builder tasks wait on T-11473. The longest chain on the board, 11 tasks, starts with it. T-12796 is the line
this session takes; T-11473 waits on it so that no other session takes the same work. T-12796's own files are all new.
T-11473's files are being changed by the charts work (T-12346) now: prepare its step in the new files and in your own
copy, and join it as soon as the charts are on main. In this order:

1. **T-11473**, the Follows rule in the file and both readers. Alone in the first merge, as early as it can go: it frees
   T-11474, T-11476 and T-11839 for everybody.
2. At the same time as 1, in new files that nothing else changes: **T-11840 and T-11841** (`linked.py` and its tests), and
   the new Swift files of **T-11843, T-11845 and T-11846**.
3. Second merge: **T-11474** (a follow's range, the Ring gauge) with **T-11839** (both readers carry a copy's tag), T-11840
   and T-11841.
4. Third: **T-11842, T-11843, T-11844**, and **T-11475** (the Follows row in the settings).
5. Fourth: **T-11845, T-11846, T-11848, T-11850**.
6. Then, if the session still has room: T-11847 (it also needs T-9994, which isn't in this part), T-11476, T-9995, T-7110.

Read each task's own line and its notes on the board first: they hold the "Done when". Designs:
pywidget/docs/design/atomic-layers.md (section 7 for the steps, section 9 for what changed) and
pywidget/docs/design/linked-components.md. A line that waits on T-11473 is this session's; nobody else is dealt it before
T-11473 is done. After that, claim a line (`tools/personal_claims.py claim`) before going on with it.

## Part 2. New things to build with, from the Layers plan (T-12794)

The plan: any-widget-from-layers.md, with general-things.md for the details. Its task numbers:

1. First group, almost all in new files and ready-made data: **2** a Value with no data connected, **4** Now as
   ready-made data, **9** weather numbers (hours and days), **10** days as a list, **14** sun and moon.
2. Second group: **3** Which rows (tests and order in a List), **6** a new one each day, **5** dates written your way.
3. Then, with room left: **13** a table and picture set as lists, **7** settings' names, **8** Duplicate taking the next
   value.

T-9933 (a grid of any layers) and T-9934 (saved values' richer actions) are their own lines; use them if they have landed,
and leave the join out if not. Weather and sun keep the credit line the data's terms ask for. Every new row says what it
needs from the phone, and works when permission is refused. Each new thing also gets its line in the documents, its place
in Edit with AI's facts if the test for that asks for it, and a picture on the iPhone 17e Simulator in light and dark.

## Part 3. What the plans for Pages, Python scripts and newcomers still lack (T-12795)

Drawing, trying and new Python files. No Swift, no Xcode, no Simulator. Three lead helpers at the same time:

1. **Pages** (pages-any.md has 20 screens drawn). Draw what it says it left out: the largest text size, right to left, an
   iPad's split screen; and every state of each screen: first use, empty, loading, no internet, permission refused, too
   much to keep. Make one mockup that can be tried in a browser: make a small Page, use it, change it, use it again, on
   iPhone and iPad sizes. Work each building step out so far that a builder needs no more questions: the files, the
   functions, the tests, what can go wrong. No app code: building Pages waits for the Investors' answers.
2. **Python scripts as Layers** (any-python-to-layers.md). Build its tasks **1, 2 and 3** as new Python files with their
   tests: each piece's place recorded only when asked, the five settings put on a finished drawing, a change found again
   after the code is edited. The design file's format (task 4) was approved on #639 at 2:48 PM ET 12-24: do it last, as T-12826. Write the 40
   fresh scripts and their edits, by helpers who haven't read the matching code. Then run the parts of the repeated test
   that need no iPhone, and report the numbers as they are, against the limits already set. Check first what T-11691,
   the layer that holds a person's code, has on main; where a step needs more than that, stop there and say so.
3. **Not the first ten minutes.** Jeremy, #642, 3:13 PM ET 12-24: "Postpone these newcomer design features by like a
   month." No drawing, building or testing of first-run screens before about 2027-01-24. The time goes to 2 instead, and
   on to T-12826 (the changes kept in the design file: Jeremy answered "A" on #639 at 2:48 PM ET, so task 4 may be built).

Mockups are drawn by code, light and dark, with made-up content, inside creative/approved.md. No AI-made pictures. New
folders only: pages-screens and python-pieces in pywidget/docs/design. Someone who drew none of it
tries each mockup and says where they got stuck.

## Part 4. The Home Screen designer's next abilities (T-12835)

Added at 3:30 PM ET for an Investor's #503 c8045312281, 3:23 PM ("Adding more agents per account, or heavier sessions that
take on way more tasks comes to mind"). Everything for designing a whole Home Screen that is ready to build. Read each
task's own line and its notes first; the designs are home-screen-designer.md and icon-sets.md in pywidget/docs/design.

1. At the same time, by different helpers: **T-9422**, a swipe between pages that moves as the real Home Screen does;
   **T-9274**, the icon set's file, all new files; **T-8659**, the tools and the file for asking the AI for a whole Home
   Screen, with nothing on screen yet (start from branch T-8659-settle2, as its note says); **T-11549**, the test of
   reading app names from screenshots (earlier work: refs/archive/<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a2/20261222-030256-94791).
2. **T-8653**, tile sets kept in the layout file (six tasks wait on it), and **T-11548**, find an app by its first letters.
3. **T-9275**, icon sets added and deleted in a project.
4. With room left: **T-12678** and **T-12682**, and **T-11550** only if T-11549's reading test passes.

What to wait for: T-12673 (the Layouts tab) and T-12674 (layouts in the backup) before joining T-8653, T-9275 and T-12678;
T-10080 (the Setup tab) too before ProjectsView.swift is touched; T-12692 (the AI key) before T-8659 merges, for
AIEditAppWide.swift. LayoutDesignerUITests.swift is changed by several: add to it last. Three or four merges. Owed on the
iPhone and written down, not run: T-11549's one real screenshot. T-8777 waits for T-12759 and is not in this part.

## Part 5. A person's own Python as a layer (T-12836)

The same message asked for it; the wish is older: "anything should be supported using the proposed Code Block layer"
(an Investor #547 c7937778690). Most of it is on main, but nobody can add the layer yet: this session opens it. Read
pywidget/docs/design/code-layer.md, section 8 above all: it gives each step's files and tests. Steps 1 to 7 and 14 are built.

1. At the same time: **T-12750** (say it when the layer's Python file is gone; it must be in before the layer can be
   added), what section 8 asks for before step 8 (the tap link settled size by size, in Python; Edit with AI holds the
   layer; Maren's answer on the background), the watch on another player's move in a layer's own saved state (T-11691's
   note from T-10074), and the rows, the file picker and the words of step 8 in new files.
2. **Step 8, a person adds their own Python as a layer**: the Add menu, the rows, Run it now, the documents. This closes
   T-12506's last owed page. Its shared Builder files (BuilderAddPopover, BuilderCanvasView, BuilderLayerRow,
   BuilderRowFacts, BuilderMoves, AIEditBuilder) are joined last, after T-10080 (the Setup tab) and the charts (T-12346).
3. **T-12664**, step 15: a chosen widget's settings come along. Then step 16, if it isn't on main yet.
4. With room left: **step 17**, a person's Python in a List row, a Board cell, a Button's face or an Animation's frame,
   and **T-6856**, button functions that any widget or page of the project may use.

Steps 9 to 13 are T-11692's: not here. Parts 1, 2 and 5 share compiler.py, catalog.py and design.py: the one that is
ready first merges first. Maren is a helper of this session for the words and the pictures, light and dark, on the 17e.

## Parts 6 to 8, added at 9:22 PM ET: work that needs no test place

Asked for by an Investor on #503, 9:05 PM ET (c8052934892): "Evan's account is stalling in usage. USE IT ALL AS FAST AS
POSSIBLE!" The first five parts were written by about 8 PM and then waited for the MacBook. These three need no Xcode,
no Simulator and no MacBook run, so none of them can wait for a test place. For these parts only, the helper rule is:
start all 12 helpers at once, whatever the load average is, because they read, write and draw. Python tests: one small
batch at a time in each session (12 files at most). When a helper hands back, start the next one straight away. A second,
separate helper tries or checks everything a first one made. When a part is done and the session has time, take the next
free part of these three. No app code (nothing under pywidget/ios): the steps that need it go in the plan and, reviewed,
on the board.

### Part 6. Connect any service, and one place for keys (T-12875)

Takes T-9804 and T-9193 whole; read both lines and their notes first. an Investor asks for as many services as possible,
set up by people themselves. Leads work at the same time:

1. **The services.** One helper for each group: libraries and reading, music and podcasts, transit and travel, smart home,
   fitness (numbers a person already owns, no health advice), notes and tasks, calendars and mail, weather and sky, games
   and hobbies, developer tools, school. For each service: what one person may do with their own key or sign-in, what
   needs an agreement, what is closed, with the terms' own words and link. Signed out, one page at a time, robots.txt and
   terms followed, `tools/terms_guard.py` asked first; a site that refuses is written down as refused and left. No
   account is opened anywhere. Nothing in the Charter's section 7.
2. **The place for keys.** The plan `ops/plans/secrets.md`: where a key is kept, how Python and a layer ask for it by
   name, how a sign-in with a token works in a data function, what a shared project shows when a key is missing, what
   Edit with AI may do and never sees, the privacy words. Someone who wrote none of it then tries to break it on paper: a
   key in a log, an export, a Gallery copy, a crash report, an AI request.
3. **The screens**, drawn by code in light and dark, and one mockup that can be tried in a browser: add a key, use it in
   a layer, use it in Python, remove it, open a shared project that lacks it.
4. **Ten finished examples**, as design files or Python widgets with made-up answers in place of the service: one for
   each of the ten services that open the most widgets.

### Part 7. A look with no limits (T-12876)

an Investor, #643, 3:03 PM ET 12-24: "the theme should be completely customizable and steerable into however the User
wants. There shouldn't be preset options". Read the whole ruling in log/rulings.md, palettes-in-setup.md, and #643's four
open questions first. an Investor the same day: any layer's colour may be picked by hand; Setup's colours are optional.

1. **One mockup that can be tried in a browser**, iPhone and iPad sizes, light and dark: start from the plain look; change
   any colour, font, shape, spacing, ground and texture; steer the whole widget with one move and then undo a piece of it;
   match a picture of one's own Home Screen (made-up ones, drawn by code); keep the result and use it on another widget.
   Draw each of the four questions' answers as a version that can be switched on, so an Investor can try them instead of
   reading them. Mark it as a drawing, not the app.
2. **Thirty very different looks made with it**, from the same three widgets, to find what can't be reached. Every
   limit found becomes a step in the plan, with what it needs in the design file.
3. **palettes-in-setup.md checked against the ruling**, line by line: what stays, what changes, what goes. Propose the
   changed steps in a new file; nothing is built before the answers.

### Part 8. What numpy, Pillow and the other new libraries make possible (T-12877)

an Investor, #503, 4:41 PM ET 12-24: "What will numpy and Pillow unlock for Pages and widgets?" Both, with Beautiful Soup,
python-dateutil, icalendar, feedparser, Astral and segno, are being built into the app by T-12842 and T-12843 (main's; never
edit their files). Write **forty widgets and small tools** that need them, as single Python files using pywidget's own
calls: picture effects and collages from a person's photos, pixel art, generated patterns, sound-free waves and moire,
maps drawn from numbers, statistics of a person's own list, simulations that run a step at each refresh, calendars and
feeds read and shown, sun and shadow, codes to scan. Made-up content, original looks.

- Run them with the libraries' exact pinned versions, on the Mac mini, in an own new folder outside the repository, from
  the makers' published files only (#646's yes covers these libraries and what they need, and no others). Without them
  yet: write against the published documentation and say "not run".
- Measure each: time, memory at its highest, the size of what it hands to the widget, against the widget's limits in the
  documents. Say for each whether it can run inside the widget or must run in the app first.
- Another helper who wrote none of it reads each one as a person new to Python would, and says where they got stuck.
- Rank them: the best ten become proposed Gallery widgets (a step each, reviewed before it is on the board); what couldn't
  be done becomes a list of what the app lacks, each with the smallest change that would allow it.

## Parts 9 and 10, added at 2:50 AM ET on December 25: Evan's Patterns and Dice, two whole groups

an Investor, #503, 1:19 AM ET 12-25 (c8058232029: "How we handle these widgets is top priority") and 2:37 AM (c8059918561:
"Use the heaviest possible sessions on all accounts tonight, get as much done as possible per session"). The plan is
pywidget/docs/design/many-looks.md with its drawings; read it first. Up to 12 helpers. Each part is one session's: it
claims every line of its part at the start (`tools/personal_claims.py claim`), so no other session is dealt one. The
rules at the top hold: merge in groups, a reader who wrote none of it, MacBook runs once for a group. The Mac mini's
type check has a line of over an hour: a group headed straight for its merge skips it, because the merge compiles the app
and its tests on the MacBook.

### Part 9. The patterns (T-12995 leads)

In this order, in three merges: **T-12995** (seven patterns, each its own widget) with **T-12996** (eight more, the 3D
model included); **T-12993** (Get everywhere, a got widget opens its Preview) with **T-12997** (several widgets in one
project); **T-12998, T-12999, T-13000** (one Patterns card, search, Get All). Gallery files are changing under T-9863
(fifteen widgets, merging now): start on a main that has it.

### Part 10. Dice, and the extra reloads (T-12991 leads)

**T-12991** with **T-12992** first, in one merge: they are the likeliest causes of the blinking that an Investor reports, and
they help every widget. Then **T-12994** (Dice from one repeated piece, 12 layers in place of 242). The roll itself,
T-12731, belongs to T-12829's iPhone measurement on the main account: don't change how a roll is drawn, and write down
what Dice needs from it.

## The hand-back

What is on main and what isn't, each task by number; what was tested and what wasn't; what is owed on an iPhone; the
questions for the Investors, each with a recommendation; and what the next session should take first.
{% endraw %}

</div>
