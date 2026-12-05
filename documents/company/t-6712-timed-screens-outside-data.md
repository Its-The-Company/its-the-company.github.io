---
layout: "default"
title: "Timed screens and outside data (T-6712)"
section: "documents"
description: "Nothing is built in this step. The words &quot;screen&quot; (Evan&#x27;s) and &quot;display&quot; (ADR-008 section 22.4, T-6718) mean the same thing; the code and the design file say display, and the person&#x27;s word is Maren&#x27;s to choose (DRAFT\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6712-timed-screens-outside-data.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 41 · Tue Dec 1</span><span><code>ops/plans/T-6712-timed-screens-outside-data.md</code></span></div><h1>Timed screens and outside data (T-6712)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-01 (ET), a step of the Builder feature T-4477. Asked for by an Investor on #325, c7331458864
(8:13 PM ET 12-01; the words are in `log/rulings.md` under "2026-12-01 20:13 ET"): "With the day phases widget, I am
more interested in the functionality pulling from external APIs (MTA) and the ability for a widget to change its screen
at a set time of day or when a condition is reached. This should be explicitly supported functionality in our system
and on the Builder." His <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> of 7:48 PM (c7330984689, ADR-008 section 22) adds that the Builder and the code editor
work on one project, so each feature here is written once as Python and once as Builder blocks, and the two are one
thing: a block's settings are the arguments of the Python call, and the compiler writes that call.

Nothing is built in this step. The words "screen" (Evan's) and "display" (ADR-008 section 22.4, T-6718) mean the same
thing; the code and the design file say `display`, and the person's word is Maren's to choose (DRAFT: "Screen").
Names, numbers and words below are proposals until the first step that builds each part has been reviewed.

## In plain words

1. A widget can have several displays and a short list of rules that says which one shows. A rule is a time of day
   ("6 to 10 AM, weekdays") or a test on a value the widget's code or feed gives ("above 10", "the list is empty",
   "the fetch failed"). The first rule that holds wins; the last one holds always.
2. The time rules need no run at the moment of the switch: the widget's Timeline already holds one entry per switch, each
   drawn with the right display, and iOS shows the entry at its date. The entries reach 24 hours past the widget's last
   run: a widget that runs in the widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> is renewed whenever iOS reloads it, but one that runs in the app switches
   for a day after its last run and then stays on its last display until PyWidget runs it again (1.3 item 6). The value
   rules are judged whenever the widget runs, so they switch the screen at the next run, never between runs. The Builder
   says so in those words.
3. A widget asks an outside https service for data with one call, `pywidget.feed.get`, which is the same in the widget
   and in the app, never raises when the service is down (it returns an answer that says why), counts against a
   per-widget budget, and in the app keeps the last good answer for a while.
4. MTA first, under its terms: the MTA's terms bar an app from reading its servers, so the phone asks a server the
   person names (the test relay on the Mac mini for now, #420 c7327123218), which serves a small JSON answer. That
   also answers T-5494: Day phases fetches with `feed.get` only, in both lanes.
5. In the Builder: displays and "What shows when" are part of the design file; "Outside data" is a block that writes
   a checked file and a one-line data function; "Repeat for each" draws a bound list. Eleven step lines are in
   "Builder blocks".

## 0. What is already there (read at 858700cabd)

- **The timeline.** `pywidget_ui` has `Entry(date, view | views_by_family, relevance)`, `Timeline(entries, policy,
  sampled_at, stale_after)`, `ReloadPolicy.at_end / never / after(date)`, `Widget.timeline_provider`,
  `Widget.run_timeline` and `When("stale", True, ...)` (`pywidget/python/pywidget_ui/__init__.py:1960-2420`, API.md
  lines 136-156). Entries are strictly ascending by date (<span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G6</span>); `tree.json` is <span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span> at 512 KiB
  (`limits.MAX_WIDGET_TREE_BYTES`). A premade writes its own dates through `plan(now, data)`.
- **What WidgetKit does with it.** Swift turns entries into WidgetKit entries and the policy into a reload ask
  (`Shared/TreeTimeline.swift`). An ask is clamped to 24 h (`RefreshAsks.cap`). A `lane: widget` script reruns at
  `getTimeline` only 15 minutes or more after its last run (`LaneRerunRule.due`, `RefreshSchedule.floor`); an app-lane
  widget's tree is redrawn by a reload and runs no Python (ADR-007 s4.1 T6). App-lane runs come from the app coming to
  the front (<span title="The rule that decides whether an idea gets two blind graders now, waits (park), or stops.">T1</span>), a Shortcuts Refresh Widgets (T3), and background refresh only if T-0793 ships (T2, s12).
- **The bound run.** A project's `draw(data)` gets exactly the bound names, once per entry and family
  (`_pywidget_runtime/bound.py` `draw_from_sources`; ADR-012 s4). A failure there ends the run `error` and Swift keeps
  the widget's last drawing.
- **Fetching.** `pywidget.net.get` is https only, answers text, runs in the app and in the widget extension, cut to 3 s
  in the extension with 256 KiB of body (`Shared/NetFetch.swift`, `pywidget/ios/App/Runtime/pywidget/net.py`). It keeps
  no cache and is the only call the extension answers. `pywidget.http` has a cache (`cache_for`, in the script's shared
  folder) and POST, is app-lane only, and `lane.py` denies its import in the widget (T-5494 cites :291, :301, :403-427).
  `net.request` (T-3401) has bodies and binary answers and is app-only (`NetCall.appOnlyMethods`). The extension answers
  `files` only for a premade's own folder (`LaneDevice.swift`), so a lane script has no cache of its own to write, and
  any app-only call it makes marks the widget to move to the app (`appOnlyAsks`, T-4280).
- **The MTA.** [`pywidget/docs/research/T-4673-mta-terms.md`](../pywidget/t-4673-mta-terms.html) (6f15304fbf): the feed terms allow the data only from a
  non-MTA server (dft:6-11), ask for a notice when the lag passes a minute (dft:14), forbid claiming the data is accurate
  or timely (dft:15) and any claim of an MTA licence (dft:12). Evan's answers on #420: build against a small relay on the
  Mac mini, which downloads the feed politely and serves it to the Simulator and to a phone on the Mac mini's own Wi-Fi
  only (c7327123218); the one mta.info licence page may be read once, by T-4673's build (c7327279928). The premade reads
  a server address the person sets, never an MTA host. The release-time choice stays with the Investors.
- **The Builder.** The design file (`pywidget_builder/design.py`, `VERSION = 1`, one `root`, `READERS = {1: _read_v1}`),
  its catalog, and the compiler (T-6669) exist in Python. Data functions are `sources`, named in
  `pywidget.json`, and every dynamic value is a `bind` name (ADR-008 s4.1, ADR-012 s4). A design file never holds code
  or an expression.

## 1. Timed and conditional screens

### 1.1 The Python API

All in `pywidget_ui` (the widget lane's allowlist already holds it). A display is a drawing function; the schedule is
data, so the same schedule can be written as JSON by the Builder.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1.1 The Python API, scrolls sideways" style="--tw:640px" markdown="1">

| Name | What it is |
|---|---|
| `ui.Display(name, draw, tick=None, refresh=None, relevance=None)` | One screen. `draw(data)` or `draw(data, now)` returns a view that draws every family, as a bound `draw` does today (the runtime reads `draw.__code__.co_argcount`, never `inspect`: it is not on the lane's list). `name` is text up to 40 scalars, unique in the widget. `tick` is seconds between timeline entries while this display shows, so a list can drop what has passed (300 or more, since iOS wants entries about 5 minutes apart); `refresh` is seconds after which the widget asks to run again while this display shows (the Timeline's reload ask, clamped by the runtime); `relevance` is the Smart Stack score (G15). |
| `ui.Show(display_name, when=())` | A rule: show that display when every test in `when` holds (all of them, never any). A rule with no tests always holds. |
| `ui.Between(start, end, days="any")` | Time of day on the phone's clock, `"HH:MM"`, start inclusive, end exclusive, wrapping midnight (`"21:00"` to `"06:00"`). `days` is `"any"`, `"weekdays"`, `"weekends"`, or a tuple of `"mon"` to `"sun"`. `start` and `end` may each be `ui.Bind("name")` instead of text, so the person's own setting (T-4704's `time` field) is the time. |
| `ui.Above(name, line)`, `ui.Below(name, line)` | The bound value `name` is a number (not a bool) over (under) `line`. Missing or not a number: false, never an error. |
| `ui.Is(name, value)` | The bound value equals a text, number or bool (a bool is never equal to a number). |
| `ui.Empty(name)` | The bound value is missing, `None`, `""`, `[]` or `{}`. |
| `ui.Failed(name)`, `ui.Stale(name)` | `name` is a feed's `state` output (2.2), one of `"fresh"`, `"stale"`, `"failed"`, `"skipped"`. `Failed` holds only for `"failed"`: the request was made and nothing came back to draw, no kept answer either. `Stale` holds only for `"stale"`: the request failed but a kept answer (`keep_for`, 2.3) is in the data. A `"skipped"` feed (its `only` did not hold, so no request was made) is neither, so a run before a window opens draws no failure; and a stale answer is never read as no data, so what `keep_for` keeps is drawn unless a rule chooses otherwise. Neither raises for a missing name (false). The Builder offers them as "the fetch failed" and "the data is old" beside each Outside data block. |
| `ui.Screens(*displays, rules, stale_after=None)` | The schedule. `rules` is a tuple of `Show`, in order; the last has no tests (refused otherwise, so some display always shows). A rule naming no display, or two displays of one name, is refused at construction, with words naming it; a bound name the widget does not bind is refused when the bound run starts (the Screens does not know the bind). `stale_after` is the Timeline's, in seconds. |
| `Screens.pick(when, data)` | The display name that shows at `when` with `data`. Pure; the tests call it. |
| `Screens.timeline(now, data, policy=None)` | The `ui.Timeline` for a run: entries as in 1.3, `sampled_at=now`. |

</div>


**Built (T-6731, 12-01), where it differs from the table:** `ui.Bind("name")` is a small class for a time taken from a
bound name (a bad text there makes the test false); `Between` with equal ends is refused (empty or all day, never
guessed), and a window over midnight belongs to the day it starts; a `tick` needs `draw(data, now)` and is refused with
words beside `draw(data)`; `Screens.names()` and `display_names()` list what a rule reads and what exists; entries are
`Entry(view=...)`, one view for every family (a display holds its layouts under `When("family")`); the horizon is 24 hours
inclusive; and SCREENS in a bound run is **never beside** `draw`, `@widget.render` or a timeline provider (each refused
with words), as the Wiring paragraph below says, not "beside or instead of" as the board line was worded.

A Python author may also write `ui.Show("x", when=(fn,))`, where `fn(data, when)` returns a bool. That is code, so the
Builder never writes it and a project holding one is shown as code (ADR-008 22.3 c); nothing about it is refused.

**Wiring, so it is one way.** A bound widget's file holds a `Widget(...)` and either `draw(data)` or
`SCREENS = ui.Screens(...)`, never both and never with `@widget.render`. `draw_from_sources` builds the timeline from
`SCREENS` when it is there: each entry date gets `pick(date, data)`'s display drawn with the same `data` mapping.
A script that is not bound uses `widget.timeline_provider(lambda now, state: screens.timeline(now, data))` with its own
data, so the code editor and the Builder reach the same function.

### 1.2 Day phases in Python (a sketch; Pernille's T-4673 writes the real file)

```python
import pywidget_ui as ui

widget = ui.Widget("day_phases", families=("systemMedium", "systemSmall", "accessoryRectangular"))

# Two feeds, one per station (each asks only inside its phase and the 10 minutes before it: `only=` and `lead=600`,
# 2.2), bound as morning_arrivals, morning_state, evening_arrivals, evening_state. The data functions are `feed.get`
# calls. A stale answer (state "stale") draws the transit display with its "Updated 7:31 AM" line, from `age`.
def transit(rows, now): ...         # the rows after `now`; "Updated 7:31 AM" and the credit line
def today(data): ...
def night(data): ...
def no_times(data): ...

def screens(s):                      # s: the Page's values ("06:00", "10:00", "17:00", "21:00")
    return ui.Screens(
        ui.Display("Morning trains", lambda d, now: transit(d["morning_arrivals"], now), tick=300, refresh=900),
        ui.Display("Today", today),
        ui.Display("Evening trains", lambda d, now: transit(d["evening_arrivals"], now), tick=300, refresh=900),
        ui.Display("Night", night),
        ui.Display("No train times", no_times),
        rules=(
            ui.Show("No train times", when=(ui.Between(s["morning"], s["day"]), ui.Failed("morning_state"))),
            ui.Show("No train times", when=(ui.Between(s["evening"], s["night"]), ui.Failed("evening_state"))),
            ui.Show("Morning trains", when=(ui.Between(s["morning"], s["day"]),)),
            ui.Show("Today",          when=(ui.Between(s["day"], s["evening"]),)),
            ui.Show("Evening trains", when=(ui.Between(s["evening"], s["night"]),)),
            ui.Show("Night"),
        ),
        stale_after=1800)
```

### 1.3 What the runtime makes from it

For a run at `now` with `data`:

1. **Entries.** One at `now`; one at each `Between` start and end that falls in the next 24 hours, on the phone's clock
   (a boundary that does not exist that day, the spring-forward hour, moves to the first instant after it; one that
   happens twice, fall back, switches at both instants, with an entry where the clock goes back; T-6731 12-01); and, inside a display with `tick`, one every `tick` seconds from when it
   starts showing (or from `now`) for at most one hour (`TICK_SPAN`, DRAFT; the widget asks to run again sooner than that
   anyway). Entries that would draw the same display with no tick between them are merged into one. Dates strictly
   ascend (G6).
2. **Each entry draws `pick(entry_date, data)`'s display.** The data is the run's: a value test at a later entry uses
   the same numbers as `now`. That is the honest limit of "when a condition is reached": it is judged at each run,
   and the next run judges it again. A time rule, by contrast, is exact at its entry.
3. **The reload ask.** `ReloadPolicy.after(d)`, where `d` is the earliest of `now + refresh` of the display showing now
   and, for the next display that has a `refresh`, its start minus 5 minutes (`LEAD`, DRAFT), so a transit display's
   data is fresh as it begins. With neither: `at_end()`. The runtime and Swift clamp it as they do any ask (24 h cap;
   a lane reruns only 15 minutes after its last run).
4. **Size.** At most 60 entries (`MAX_ENTRIES`) and at most 256 KiB of entries (`MAX_TREE_BYTES`, the bytes the
   entries write, half the `tree.json` cap, which leaves the rest to the widget's other bytes). Over either, the ticks
   farthest ahead go first; boundaries are never dropped; if the boundaries alone are over, the run ends `error` with
   words naming the count, or the largest display. **Measured (T-6731, 12-01, host Python 3.15.0, `Measured` in
   `pywidget/tests/dsl/test_screens_t6731.py`):** Day phases' shape, four displays (two transit lists of six rows with
   ticks every 5 minutes, two plain), each view holding all three families under `When("family")`, is 29 entries
   (5 switches and 24 ticks) and 144 to 149 KB of document, 5.1 KB an entry: 56 percent of the byte cap and 48 percent
   of the entry cap, so both numbers stand, and the byte cap would bind first (about 50 entries) for displays this
   size. `TICK_SPAN` (3600 s, one hour) and `LEAD` (300 s) stand: the span is what keeps a tick display's cost to 12
   entries, and two ticking displays used 24 of the 60.
5. **Time.** The run's time inside the widget is the lane's 2.0 s (ADR-007 s5). `draw` is called once per entry, so a
   display that never reads `now` is drawn once and its tree reused; one that does is drawn per entry.
   `Screens.timeline` keeps a drawing budget of 1.5 s (`DRAW_BUDGET`): ticks not yet drawn go first when it is spent,
   and a run whose boundaries alone overrun ends `error` naming the slowest display, rather than overrun the lane.
   **Measured (same fixture, host Python 3.15.0):** `Screens.timeline` 0.008 to 0.012 s for the 29 entries, the whole
   document (checks included) 0.03 to 0.06 s; a bound run through the real runner in the widget lane's mode takes
   0.025 to 0.028 s. These are a host's figures, a floor: a phone's CPU is slower and the widget's own process starts
   cold, so the time on a phone is T-6739's to measure (and the Simulator run of T-6731, which shares the Mac's CPU, says
   nothing more). Until then 1.5 s of the lane's 2.0 s is the guard, not a figure anyone is expected to need.
6. **How long the switches last without a run.** The entries reach 24 hours past the run that made them (item 1). A
   `lane: widget` script is rerun when iOS reloads it, by the policy's ask (the 15 minute floor), so its entries are made
   again and again. An app-lane widget's reload only redraws the saved tree and runs no Python (ADR-007 s4.1 T6), so it
   switches at the set times for 24 hours after its last run and then **stays on the last entry's display** until
   PyWidget runs it (T1, T3, or T2 if it ships). The wording for such a widget is "Switches at the set times for a day
   after PyWidget last ran it. Open PyWidget to renew." (DRAFT); a widget in the widget lane says nothing of it. Step 3
   makes the 24 hours a test, and step 11 measures it on a phone.

### 1.4 How it rides the Timeline and the refresh budget


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1.4 How it rides the Timeline and the refresh budget, scrolls sideways" style="--tw:895px" markdown="1">

| What | Who does it | What it costs |
|---|---|---|
| A time rule switches the display | The pre-drawn entries; iOS shows each at its date | Nothing from the reload budget and no run at that moment. iOS decides the exact second; no figure is promised (ADR-007 s10). The entries reach 24 hours past the last run: an app-lane widget stays on its last display after that until PyWidget runs it (1.3 item 6) |
| A value rule switches the display | The next run that sees the value | A run: in the widget lane at least 15 minutes after the last (`LaneRerunRule`), when iOS gives the widget a reload; in the app lane when PyWidget opens, a Shortcuts Refresh Widgets runs, or background refresh fires if it ships. iOS's own reload budget decides how many (typically 40 to 70 a day for a widget viewed often; a Simulator says nothing about it, L2) |
| `refresh` and the lead | The ask in the Timeline | An ask, never a promise |
| Stale data | `stale_after` plus a rule that tests `Stale` or `Failed`, or the author's `When("stale")` | Nothing extra |
| A tap | Opens PyWidget, whose foreground reload costs no budget (ADR-007 s4.1 T1) | Free |

</div>


What the widget's own page and the Builder may claim follows ADR-007 s10 and the Day phases plan s4.3: the screen
changes at the set time; a condition is checked when the widget refreshes, and iOS decides how often; never "instantly",
"live", or a refresh figure. For a widget that runs in the app the Builder and the editor add the limit of 1.3 item 6, in
words beside the schedule: "Switches at the set times for a day after PyWidget last ran it. Open PyWidget to renew."
(DRAFT).

### 1.5 What a design file holds

Version 2 of `pywidget.blocks` (ADR-008 s4.1; `design.py` gains `_read_v2` beside `_read_v1`, per "the app keeps a reader
for every version it ever wrote"). A document is `root` (version 1, one display) or `displays` plus `switch` (version 2,
one or more displays). Everything else in ADR-008 s4.1 stands: sorted keys, canonical bytes made by Python, strict reading
with no repeated keys, no unknown keys, no code.

**One rule for old files, ADR-008 s4.1's "Older versions" as written.** A version 1 file is read by `_read_v1` and shown as
it is: one display named "Main", no rules. Opening or listing a project never rewrites it. It is rewritten as version 2 when
the person next changes it in the Builder, any change at all (a block moved, a setting, a rename, not only a second display
or a rule), in the same save that compiles its view again. **There is one writer**: the compile run's canonical bytes,
made by Python and written by `ProjectStore` in the save order of ADR-008 s6; Swift's reader reads, and no other code
writes a design file. The migration is fixed here: the version 1 `root` becomes the one display's `root` unchanged, so
every block id, and so every compiled `k`, stays; `switch` holds the one rule `{"show": <id>}`; and the compiled file of
a one-display document is today's output, byte for byte (1.6). A golden test per old fixture covers it (ADR-008 s4.1).

**A migrated display's id** is made, not drawn at random: the lower-case UUID version 5 of the version 1 root's `id` under
a fixed namespace kept in `design.py`, with the same words in the Swift reader's fixture. So the reader gives a version 1
file the same display id on every read (a rule or a test can name it before the file is rewritten), the rewrite stores
that same id, and no id depends on the day or the device.

```json
{
  "schema": "pywidget.blocks", "version": 2, "catalog": 1, "output": "day",
  "displays": [
    {"id": "3c1a…", "name": "Morning trains", "tick": 300, "refresh": 900, "root": {"id": "…", "block": "layers", "children": []}},
    {"id": "9e02…", "name": "Today", "root": {"id": "…", "block": "layers", "children": []}},
    {"id": "b71d…", "name": "No train times", "root": {"id": "…", "block": "layers", "children": []}}
  ],
  "switch": {"rules": [
    {"show": "b71d…", "when": [{"test": "time", "from": {"bind": "morning_start"}, "until": {"bind": "day_start"}, "days": "any"},
                               {"test": "failed", "bind": "trains_state"}]},
    {"show": "3c1a…", "when": [{"test": "time", "from": "06:00", "until": "10:00", "days": "weekdays"}]},
    {"show": "9e02…"}
  ]}
}
```

- **Tests** are a closed list of seven: `time` (`from`, `until`, `days`; each time is `"HH:MM"` or `{"bind": name}`), `above`
  and `below` (`bind`, `line`: a finite number), `is` (`bind`, `value`: text up to 500 scalars, a finite number or a bool),
  `empty` (`bind`), `failed` and `stale` (`bind`, which must be a feed's `state`). A `bind` is one of the output's `bind` names (ADR-012 s4); no value is code or an
  expression (ADR-006 13.3 item 2). The last rule has no `when`.
- **Caps** (provisional, with ADR-008 s4.1's): 8 displays, 16 rules, 4 tests a rule, each display's `root` as a document's `root`
  today, the whole file's 256 KiB and 400 blocks counted across displays. A `show` names a display `id`, so renaming one
  breaks nothing; the compiler writes the display's name into `ui.Display`.
- **The reference check** (ADR-012 s4) reads `switch` as it reads a view: a bind a rule or a time uses can't be deleted
  while the rule names it, and a rename offers to rename it in the rule too. Deleting a display a rule shows is refused,
  with the rule named.
- **Per-display data.** Displays share the output's `bind` map; a display draws only the names its own blocks use.
- **Older readers.** An app that has no version 2 reader refuses the file with ADR-012's `newer_format` words and keeps
  the Builder off for it (ADR-008 s4.1), as for any newer part.

### 1.6 What the compiler writes

For a document with one display, today's output, unchanged (one `draw(data)`). With displays (ADR-008 s6): one function
per display with invented names (`display_1(data, now)`), each with its blocks' statements and `k` keys as now, under a
comment naming the display; then `SCREENS = ui.Screens(...)` built from `ast` constants, every name, time and number a
checked constant, never pasted text. The line map gains the display each line is in; the canvas rings a rule's display
or the rule itself when a run fails on it. The golden files and hostile-value tests of section 6 cover display names,
times and `is` values as they cover titles and settings (a time must match `HH:MM` exactly; a `bind` name passes the
output's name rule).

## 2. Outside data

### 2.1 One road

Everything an outside service sends reaches a script through iOS's own network stack, as ADR-009 s3 and T-4189 settle:
`net.get` in both lanes; `net.request` and `pywidget.http` in the app. `pywidget.feed` is a thin layer for the case a
widget has: ask a https service for JSON and draw it. It rides `net.get` only, so one call works in the widget and in the
app, the lane scan of the file is clean, and no app-only device call is made in the extension (one would mark the widget
to move to the app, `appOnlyAsks`).

A fetched answer is **data, never code**: nothing in a reply is run, imported or taken as a design file, which also keeps
Apple's Guideline 2.5.2 where it is today.

### 2.2 The Python API

```python
from pywidget import feed

r = feed.get("https://relay.example.net/arrivals", params={"stop": "D17N", "routes": "B,D"},
             fresh_for=60, keep_for=3600, timeout=3,
             only=(ui.Between("06:00", "10:00"),), lead=600)
r.ok        # True: a 2xx answer whose body is JSON; r.data is the parsed value
r.data      # a dict or list, or None
r.age       # seconds since the answer was fetched: 0 from the network, more from the app's cache, None with none
r.error     # "" when ok; else "offline", "timeout", "refused", "status", "bad_json", "too_big", "budget", "skipped"
r.status    # the HTTP status, or None
r.source    # "network" or "cache"
```

- `get(url, *, params=None, headers=None, fresh_for=0, keep_for=0, timeout=3.0, only=(), lead=0)`. https only, `ValueError` at once for
  anything else, for a space or control character in the address, or for headers over `net`'s rules; the programmer's
  mistakes raise, trouble outside never does. `timeout` is cut to the run's time left, as `net.get` does.
- **`only`** is the same closed tests as a screen's rules (`ui.Between` and the value tests, over the bound values of the
  run), all of which must hold for the request to be made; otherwise no request is made and the answer is `skipped`. It is
  how a widget that shows trains only in the morning asks for them only then, so a night run spends no request, and how
  Day phases fits one fetch into a widget run (2.4). **`lead`** is seconds, 0 to 3600, by which every `ui.Between`
  in `only` is also allowed to start early, so `only=(ui.Between("06:00", "10:00"),), lead=600` asks from 5:50 to 10:00 AM;
  a bound start (`ui.Bind`) is moved the same. Without it a request could not be made "10 minutes before" a time the
  person sets. The screen's own early run is the `LEAD` of 1.3 item 3 (5 minutes), so `lead` is at least that or the run
  it causes asks nothing. The Builder shows both as "Only ask during ... and N minutes before".
- **Failure is an answer.** `offline` (no connection), `timeout`, `refused` (a certificate or App Transport Security
  refusal, which `net` already names and which never counts as offline), `status` (not 2xx), `bad_json`, `too_big`
  (over the extension's 256 KiB or the app's cap), `budget` (2.4), `skipped` (`only` did not hold). A failed answer has `ok False`, and `data` the cached
  answer when `keep_for` allows (then `source == "cache"`, `age` says how old, and `ok` is still `False`: the widget
  must say it is old, never pass it off as new).
- **In a bound widget** a feed is a data function (2.5). Its outputs are the recipe's values plus three the runtime always
  adds, so a rule's `Failed` and `Stale` and a display's "Updated" line read ordinary bound names: `ok` and `age` (as
  above), and `state`, which is `"fresh"` (ok, new or within `fresh_for`), `"stale"` (not ok, and the kept answer is in
  the data), `"failed"` (not ok and no data) or `"skipped"` (`only` did not hold, no request made, no data). A
  skipped feed is neither failed nor stale (1.1).
- **Keep what is showing.** A feed block may be set to "keep the last drawing if the service can't be reached". Then the
  data function raises a named `FeedUnavailable` when `state` is `"failed"` or `"stale"` (never for `"skipped"`) and the
  run ends `error`, so Swift keeps the last drawing (the bound run's existing rule). The default is the opposite: the
  widget draws a "No recent times" display of its own, chosen by a `Failed` rule, and a stale answer is drawn as it is
  with its age.

### 2.3 Caching

- **In the app:** `feed.get` keeps the last good answer in the script's shared folder, under a hashed name, answer only,
  never headers, as `pywidget.http` does (`cache_for` there is `keep_for` here). `fresh_for` returns a stored answer
  younger than that without asking, so a widget redrawn five times in a minute asks once.
- **In the widget: no cache of its own.** The extension may not write the shared folder or answer `files` (ADR-007 s8,
  `LaneDevice.swift`), and this plan does not widen that: the widget's last answer is its saved tree, and a failed fetch
  draws the author's failure display or, by the setting above, keeps the last drawing. The block says so in the Builder
  where it offers `keep_for`: "Kept only when the widget runs in the app." (DRAFT). If widget-lane caching is wanted
  later it is an amendment to ADR-007 s8's list, and a step of its own.
- **In the code editor's Preview and the console:** a real run in the app with the app's full runtime (ADR-007 s1 item 3:
  the IDE is untouched by any widget limit), so `feed.get` makes the real request, keeps and reads the app's cache,
  honours `fresh_for`, and counts against the widget's day budget (2.4) like any app run; Preview is not a free test of
  the budget. It is not the widget either: the extension's 3 s cut and 256 KiB do not apply (the app's cap does), `only`
  is judged by the phone's real clock (a morning-only feed previewed in the evening answers `skipped`, and the console
  prints that with its words rather than an empty answer), and nothing it caches is seen by the widget lane. The
  Builder's canvas is a different thing: it never makes a request (2.6).

### 2.4 The per-widget budget

Three limits, each real today or built in step 1:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2.4 The per-widget budget, scrolls sideways" style="--tw:776px" markdown="1">

| Limit | Where it comes from | Number |
|---|---|---|
| Per run | The lane's 2.0 s and the extension's 3 s cut; `feed` refuses a second fetch when the first left under half a second | At most 3 fetches in a run in the app, 1 in the widget (DRAFT; step 1 measures) |
| Per widget a day | `feed` counts network requests per widget per local day in the app's cache folder and answers `budget` over the cap, with no request made | 144 (one every 10 minutes), settable down in the block, up to 288 (DRAFT) |
| The widget lane | Swift's rerun rule (15 minutes after the last run) and iOS's own reload budget; `feed` adds no counter there, since it can't write | At most 96 runs a day by the floor |

</div>


A service's recipe (2.5) may lower either number; the MTA recipe asks for no more than one fetch per feed per run. The
Builder shows "Up to N requests a day" on the block from these numbers, and the Test button's one real fetch counts.

### 2.5 Services and recipes; the MTA first

A **service recipe** is a small checked file `pywidget/ios/App/Runtime/services/<id>.service.json` (read strictly, no
code), the way a premade has a catalog row. It names: `id`, `name`; `address` (`"person"` when the person types the base
address, or a fixed https host); `path` and typed `params` (text, number, a pick from a list, a list of picks, each
with a default, a limit and a label); `outputs`, each `{name, path, type}` where `path` is a dotted path with array
indexes into the JSON (never an expression), `type` text, number, bool, date (ISO) or a list with the fields of its
items; `refused_hosts` the address may never be on; `notice` and `credit` (text a design must show beside the values,
2.7); `lag_note_seconds`; `max_per_day`; `terms_row` (the path of the research row that cleared it; a test fails if
the file is missing); `status` (`released`, or `test` while only a test server is allowed). Two recipes ship first:

1. **Your own JSON service.** The person types an https address and, after the Test button's one fetch, picks values from
   the answer's tree: each pick writes an `outputs` entry. This is what a Python author gets from `feed.get` with no recipe.
2. **NYC subway arrivals (through your server).** The MTA's terms (dft:6-11) allow the data only from a non-MTA server, so
   the recipe's address is `"person"`, `refused_hosts` lists the MTA's and the static files' hosts named in
   [`pywidget/docs/research/T-4673-mta-terms.md`](../pywidget/t-4673-mta-terms.html) (the address check, in Python and in Swift, refuses them with words naming
   the reason), `notice` says the times may not be real time (dft:14), `credit` says the data came from the MTA and
   through the person's own server (dft:13, never "provided by the MTA", dft:12), and nothing says accurate, complete or
   timely (dft:15). `status` is `test` until the Investors choose the release-time server (#420: people's own servers or
   a paid one). T-4673 builds the relay and writes this recipe's row; the answer's shape is proposed here and fixed there:

```
GET <address>/arrivals?stop=D17N&routes=B,D&limit=3
{"v": 1, "fetched_at": "2026-12-02T12:31:07Z", "feed_at": "2026-12-02T12:30:48Z", "stop": "D17N",
 "arrivals": [{"route": "B", "at": "2026-12-02T12:42:00Z"}, {"route": "D", "at": "2026-12-02T12:49:00Z"}]}
```

The relay decodes the protobuf, keeps every value as the MTA gave it, and drops only the rows not asked for ("uses some but
not all of the data", the terms say, and "will not modify or delete any of the data": the reading that this keeps values
whole is mine, and it is for the Investors to accept, section 4). The phone never sees protobuf, so the widget-lane
fetch needs no binary-safe `net.get` and no decoder, and the answer is a few hundred bytes against the extension's 256 KiB.

A stop id, a direction and a route list are the recipe's typed params, so T-4704's `stop` field is where a person picks the
stop, if the terms allow bundling the stop list; otherwise the two default stops are the choices (plan T-4672 s4.5).

Risk to check in T-4673 before the phone: the Simulator reaches the Mac mini's relay, but an https address on the Mac
mini's own network needs a certificate the phone trusts, and iOS's local-network permission may not be shown to a
widget extension. I have not verified either. The first is the person's own device step if it comes to that.

### 2.6 In the Builder

- **A feed is a pair of files the Builder owns**, marked "Made by the Builder" like the design file (ADR-008 22.2):
  `feeds/<name>.feed.json` (schema `pywidget.feed`, version 1: `recipe`, `address`, `params`, `outputs`, `fresh_for`,
  `keep_for`, `only` (the same time tests as a rule), `lead`, `on_fail` (`"show"` or `"keep"`), `max_per_day`; strict reader, https only, no code, 8 KiB) and
  `feeds/<name>.py`, one generated data function: `def read(): return feed.read("<name>")` with the fixed header. The
  `sources` entry is written through ADR-012's checks. `pywidget.feed.read(name)` reads the JSON and calls `get`, so the
  Builder's block and the Python call are the same call; a Python author may write `feed.get` by hand in any data
  function and gets the same answer.
- **The block** (Data group, "Outside data"): service, address, the recipe's params, "Don't ask again for ..." (`fresh_for`),
  "Only ask during ... and N minutes before" (`only` and `lead`, the same time form as a rule), "If it can't be reached" (show a screen / keep what's showing), "Keep the last answer for ..." (`keep_for`, app only,
  said so), and the line "Up to N requests a day". Its outputs, with `ok`, `age` and `state`, appear in the palette's bind list
  like any data function's. The **Test** button (T-6081) makes one real fetch in the app and saves the answer as the
  sample the preview draws; the preview itself never makes a network request.
- **Hosts are asked about.** A design file or project from someone else that holds a feed shows its addresses' hosts when
  the person makes it theirs ("This widget asks relay.example.net for data. Allow?", DRAFT), and no feed runs until each is
  allowed; the preview before that is the sender's sample (ADR-008 Q1 A: no network).
- **No keys.** A design file is shared, so it holds no key and no secret. A service that needs one is Python only, in the
  app lane, from the Keychain (`pywidget.keychain` is app-only), and the Builder says "This needs a key, so it is code."
- **Source note (Content group).** A block that draws a recipe's `notice` and `credit` and the "Updated 7:31 AM" line from the
  feed's `age`. A design that shows a feed's values on a display with no Source note is refused by the Builder's check,
  with the recipe's reason ("The MTA's terms ask for this line.", DRAFT). The block is added automatically when a feed
  block is placed.
- **Repeat for each** (Layout group): draws its child row once for each item of a bound list, up to a `max`, with an
  "if empty" text and an optional "hide items already past" on a date field. Inside it a Value block binds `item.<field>`,
  checked against the list's fields from the recipe. **Keys:** the compiler writes every block inside a repeated row with
  its own id and the item's position as its `k`, `<id>#<n>`, n counted from 0 in the bound list before any item is
  hidden, so a row keeps its `k` from one timeline entry to the next. A `k` is at most 64 characters (the ADR-002 amendment of
  2026-11-13, item 3), an id is 36 and `#` with up to three digits 4, so `max` (up to 50, provisional) fits with room. Tap-select and
  the line map read the part before `#` as the block, and the canvas names the part after it as "row 3". This changes
  ADR-008 s4.1's "each `k` names one block" to "each `k` names one block in one row"; step 6 writes that line. Without it no feed with a list can be drawn (the catalog's growth rule,
  ADR-008 s5: a block enters when a premade needs it).
- **Limits shown** with the other limits of ADR-008 s12: the feed count, requests a day, and the notice. The check also
  notes a rule that nothing can reach (hidden by the rule above) and a display no rule shows.

### 2.7 Answer to T-5494 ("Give Day phases one way to fetch train times")

Ines's review point (M1 of [`pywidget/docs/reviews/t4793-d0c4f506-pernille.md`](../pywidget/t4793-d0c4f506-pernille.html)) is right: a premade holding both
`pywidget.http` and `urllib` is app-lane on every phone, because the scan walks the whole file and a premade is placed
by that scan before it runs. The answer is not "`pywidget.http` until a binary-safe `net.get` exists". It is **`feed.get`
only, in both lanes, from the first build.** Reasons: the MTA's terms put a server of ours between the phone and the feed
(2.5), and that server answers JSON, so `net.get`'s text is enough and no protobuf reaches the phone; the module imports
neither `pywidget.http` nor `urllib`; `lane.scan_source` of `day_phases.py` is empty, which T-4673's host tests assert;
the widget lane is the first lane and the app lane is the same code. Day phases is placed by ADR-007's size rule like any
widget, not by its fetch. Consequences for s4.3 of [`ops/plans/T-4672-showcase-premades.md`](t-4672-showcase-premades.html), to be written by T-5494:
the "binary body" bullet and the "app lane, as fallback" fetch with `pywidget.http` or `urllib` go; the line "T-4673 opens
a binary-safe `net.get` line with Idris" goes; the parsing paragraph (a pure-Python wire-format reader) goes, replaced by
`r.data["arrivals"]`; the caps bullet stays (256 KiB, and a few hundred bytes is far under it). Step 1 below adds the
file's assertion as its test. What stays true: no cache in the widget lane (2.3), so a widget-lane failure draws the
"No train times" display, and the app lane keeps the last answer for an hour.

## 3. Day phases is the first premade on both

Python first (T-4673 builds it on `feed.get` and `ui.Screens`, which is why steps 1 and 3 come before it), then as blocks
(step 10, ADR-008 s7a): four displays and the "No train times" one on the canvas strip (T-6718), the rules in the "What
shows when" panel, the times bound to the Page's settings, one Outside data block on the NYC subway recipe, one Repeat
for each in each transit display, and a Source note. Its compiled tree at the four times and the Python premade's are
compared as ADR-008 s7a asks.

## Builder blocks

The coordinator adds these lines to the board. Each is a step of T-4477 or of the https feature T-4189 (its "Links"), in
the order written. A line's reviewer is not its author (Commandment 13): Idris reviews what Pernille writes, Pernille
reviews what Idris writes. Model: Opus high. By: an Investor #325 c7331458864. Every Done when names its docs page with its
code-drawn diagram (Restructuring decision 29). "Step N" in a Links field means the Nth line here.

### Catalog and design-file additions the steps build


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Catalog and design-file additions the steps build, scrolls sideways" style="--tw:741px" markdown="1">

| Addition | Where | Holds |
|---|---|---|
| `displays` and `switch` (version 2) | design file | Section 1.5 |
| Tests: `time`, `above`, `below`, `is`, `empty`, `failed`, `stale` | design file, "What shows when" | Section 1.5 |
| `outside_data` (Data group) | catalog; writes `feeds/<name>.feed.json` and its one-line data function | Section 2.6 |
| `source_note` (Content group) | catalog | Section 2.6 |
| `repeat` (Layout group), `item.<field>` binds | catalog | Section 2.6 |
| `feeds/<name>.feed.json` (schema `pywidget.feed` v1) | project folder, a Builder file | Section 2.6 |
| `<id>.service.json` | app runtime | Section 2.5 |

</div>


### Step lines

- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [build] Title: Add one fetch call for outside data \| Pernille, P1, from an Investor #325 c7331458864 (outside data, MTA first), plan ops/plans/T-6712-timed-screens-outside-data.md s2.1 to 2.4 and 2.7: `pywidget.feed.get` over `net.get`, one call in the widget and the app, never raising on outside trouble (ok, data, age, error, status, source), the app's cache (`fresh_for`, `keep_for`), the per-run and per-day budget, and no app-only call in the extension. Reviewer: Idris, once per merge (Commandment 13). Model: Opus high. Done when: test: land:host, where each error (offline, timeout, refused, status, bad_json, too_big, budget, skipped by `only`) and each cache case answers as 2.2 says on a fake bridge, a file that imports `pywidget.feed` and calls it has `lane.scan_source` empty, and the same file run in the lane finder makes no call that marks `appOnlyAsks`; seen: on the iPhone 17e Simulator, a widget in the widget lane draws a value fetched from a test https address, then draws its failure display after the address is taken down; docs page documents/app/outside-data.md (new) with its code-drawn diagram. Targets: pywidget/ios/App/Runtime/pywidget/feed.py (new), pywidget/ios/App/Runtime/pywidget/__init__.py, pywidget/tests/stdlib (new tests), documents/app/outside-data.md (new). Links: part of T-4189
- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [build] Title: Describe outside services in recipe files \| Pernille with Idris (the Swift reader), P1, from an Investor #325 c7331458864, plan s2.5: the strict reader for `<id>.service.json` in Python (`feed.py`) and in Swift (`Shared/ServiceRecipe.swift`, read by the app and by `NetFetch` in the extension) on one fixture table, the "your own JSON service" recipe, the address check that refuses a recipe's `refused_hosts` with words naming the reason in Python and in Swift (`NetFetch` asks it before any fetch), and a test that every recipe's `terms_row` file exists. T-4673 writes the NYC subway recipe and its row on top of this. Reviewer: Idris for the Python Pernille writes, Pernille for the Swift Idris writes, once per merge (Commandment 13). Model: Opus high. Done when: test: land:host and land:xc, where both readers give the same answer for each fixture (the xc test reads the host's fixture table), an address on a refused host is refused in `feed` and in `NetFetch` with the same words, and a recipe with no terms row fails; docs page documents/app/outside-data.md, its recipes part, with its code-drawn diagram. Targets: pywidget/ios/App/Runtime/services (new), pywidget/ios/App/Runtime/pywidget/feed.py, pywidget/ios/Shared/ServiceRecipe.swift (new), pywidget/ios/Shared/NetFetch.swift, pywidget/ios/Tests (new tests), pywidget/tests/stdlib (new tests), pywidget/docs/design/service.schema.json (new), documents/app/outside-data.md. Links: part of T-4189; needs step 1
- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [build] Title: Switch a widget's screen by time or value \| Pernille, P1, from an Investor #325 c7331458864 ("change its screen at a set time of day or when a condition is reached"), plan s1.1 to 1.4: `ui.Display`, `ui.Show`, `ui.Screens`, the tests (`Between`, `Above`, `Below`, `Is`, `Empty`, `Failed`, `Stale`), `pick` and `timeline` (entries at boundaries and ticks, the reload ask, the 60-entry and 256 KiB limits, merged duplicates, DST), `SCREENS` in the bound run beside or instead of `draw`, `API.md` and the `.pyi`. Measures the lane's 2.0 s and the tree bytes for four displays at three families and fixes the provisional numbers. Reviewer: Idris, once per merge (Commandment 13). Model: Opus high. Done when: test: land:host, where `pick` is right at each boundary and one minute either side, over midnight and on both DST days (the tour fixtures), each test kind answers for missing, wrong-typed and boundary values, `Failed` is false for a skipped feed and `Stale` is true only with a kept answer, entries reach 24 hours past the run and an app-lane widget's last display is the one that stays, a rule naming nothing is refused with words, the last rule needs no test, entries ascend and merge, over-limit trees drop ticks first and end `error` when boundaries alone are over, and the file scans clean for the widget lane; seen: on the iPhone 17e Simulator, a four-display widget draws each display at four set device times with no run between; docs page documents/app/timed-screens.md (new) with its code-drawn diagram. Targets: pywidget/python/pywidget_ui/__init__.py, pywidget/python/pywidget_ui/__init__.pyi, pywidget/python/pywidget_ui/API.md, pywidget/ios/App/Runtime/_pywidget_runtime/bound.py, pywidget/ios/App/Runtime/_pywidget_runtime/widget_tree.py, pywidget/tests/dsl (new tests), documents/app/timed-screens.md (new). Links: part of T-4477
- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [build] Title: Keep displays and rules in the design file \| Pernille with Idris, P1, from an Investor #325 c7331458864 and ADR-008 22.4, plan s1.5: design file version 2 (`displays`, `switch`, the seven tests, caps), the reader for version 1 kept, canonical bytes by Python, the Swift reader agreeing through step 1's one fixture table, and the reference check reading `switch` (a used bind or display can't be deleted; a rename offers to rename it in the rule). Reviewer: Idris for the Python Pernille writes, Pernille for the Swift Idris writes, once per merge (Commandment 13). Model: Opus high. Done when: test: land:host and land:xc, where one fixture table of valid and refused documents (an unknown test, a rule naming no display, a time not `HH:MM`, a repeated display name, a last rule with tests, a bool as a line, over each cap) gives the same answer in both readers, a version 1 file reads as one display with its derived id, is not rewritten by opening or listing, and is rewritten as version 2 by the save of its next change of any kind (one writer, the compile run's bytes), with a golden per old fixture, and the reference check names the rule that holds a delete; docs page documents/app/builder-blocks.md, its displays part, with its code-drawn diagram. Targets: pywidget/python/pywidget_builder/design.py, pywidget/python/pywidget_builder/catalog.py, pywidget/python/pywidget_builder/catalog.json, pywidget/ios/App/Builder, pywidget/tests/builder, documents/app/builder-blocks.md. Links: part of T-4477; needs T-6669, step 3
- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [build] Title: Compile displays and rules to Python \| Pernille with Idris, P1, from an Investor #325 c7331458864, plan s1.6 and ADR-008 s6: one function per display with invented names and `now`, `SCREENS = ui.Screens(...)` from `ast` constants, the line map naming each display, goldens per bundled runtime, and the hostile-value tests for display names, times and `is` values. A one-display document compiles exactly as today. Reviewer: Idris for the Python Pernille writes, Pernille for the Swift Idris writes, once per merge (Commandment 13). Model: Opus high. Done when: test: land:host and land:xc, where the goldens for one, four and eight displays match, the three hostile checks of section 6 pass for display names, times and `is` values, a compiled four-display widget run in the bundled runtime draws the same displays at the same times as step 3's hand-written one, and an error on a rule rings that rule; docs page documents/app/builder-compiler.md, its displays part, with its code-drawn diagram. Targets: pywidget/python/pywidget_builder/compiler.py, pywidget/python/pywidget_builder/checks.py, pywidget/python/pywidget_builder/goldens.json, pywidget/tests/builder, documents/app/builder-compiler.md. Links: part of T-4477; needs steps 3 and 4
- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [build] Title: Repeat a piece for each list item \| Pernille with Idris, P2, from an Investor #325 c7331458864 (a feed's list needs it), plan s2.6 and ADR-008 s5's growth rule: the `repeat` block (a child row once per item of a bound list, `max`, "if empty" text, "hide items already past" on a date field), `item.<field>` binds checked against the list's fields, its renderer fixture and golden. Reviewer: Idris for the Python Pernille writes, Pernille for the Swift Idris writes, once per merge (Commandment 13). Model: Opus high. Done when: test: land:host, where a bound list of 0, 1 and 40 items draws 0, 1 and `max` rows and the empty text, every block in a repeated row has a distinct `k` of the form `<id>#<n>` within 64 characters, an item field the list lacks is refused with words naming it, and the past-item rule drops rows at each timeline entry; docs page documents/app/builder-blocks.md, its Repeat part, with its code-drawn diagram. Targets: pywidget/python/pywidget_builder/catalog.py, pywidget/python/pywidget_builder/catalog.json, pywidget/python/pywidget_builder/compiler.py, pywidget/tests/builder, documents/app/builder-blocks.md. Links: part of T-4477; needs T-6669
- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [build] Title: Add the outside data and source note blocks \| Pernille with Idris, P1, from an Investor #325 c7331458864, plan s2.6: the `outside_data` and `source_note` catalog rows, `feeds/<name>.feed.json` (strict reader, https only, 8 KiB, Python and Swift on one fixture table), the one-line generated data function with its fixed header, the `sources` entry through ADR-012's checks, `pywidget.feed.read`, the check that refuses a design showing a feed's values with no Source note, and the Test button's one real fetch saved as the sample. Reviewer: Idris for the Python Pernille writes, Pernille for the Swift Idris writes, once per merge (Commandment 13). Model: Opus high. Done when: test: land:host and land:xc, where a block writes its two files and a checked `sources` entry, a hostile address, header or output path is refused, a design with a feed and no Source note is refused with the recipe's reason, the preview makes no request, and Test makes one and saves it; docs page documents/app/builder-blocks.md, its Outside data part, with its code-drawn diagram. Targets: pywidget/python/pywidget_builder/catalog.py, pywidget/python/pywidget_builder/catalog.json, pywidget/python/pywidget_builder/checks.py, pywidget/ios/App/Runtime/pywidget/feed.py, pywidget/ios/App/Builder/DataTest.swift, pywidget/tests/builder, documents/app/builder-blocks.md. Links: part of T-4477; needs steps 1, 2, 4, T-6669 and T-6081 (the Test button's one real fetch)
- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [build] Title: Edit screens and their rules in the Builder \| Idris with Maren, P1, from an Investor #325 c7331458864 and ADR-008 22.4, plan s1.5 and 2.6: a "What shows when" panel beside T-6718's strip (rules top to bottom with "Otherwise" last, each test as a form: from and until with days, above or below a line, is, empty, the fetch failed, the data is old; move, add, remove and duplicate as named actions), a "Preview as" control that sets the time of day and the saved sample's state and marks the display that would show, the words for when each kind is judged ("Checked when the widget refreshes; iOS decides how often.", DRAFT) and, for a widget that runs in the app, how long the switches last (1.3 item 6), and notes for a rule hidden by the one above and a display no rule shows. Maren draws it inside the approved look. Reviewer: Pernille, once per merge (Commandment 13). Model: Opus high. Done when: test: land:xc, where each rule edit writes the design file and the preview follows, a UI test does every move by accessibility actions alone, and the hidden-rule note is right on stored documents; seen: on the iPhone 17e Simulator, Day phases' rules edited, then "Preview as" 7:00 AM, 1:00 PM, 6:00 PM and 11:00 PM marking the four displays, light and dark; docs page documents/app/builder-screens.md (new) with its code-drawn diagram. Targets: pywidget/ios/App/Builder, pywidget/ios/Tests, documents/app/builder-screens.md (new). Links: part of T-4477; needs step 5, T-6718
- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [build] Title: Pick an outside service in the Builder \| Idris with Maren, P1, from an Investor #325 c7331458864, plan s2.6: the Outside data block's form (service, address, the recipe's params, "Don't ask again for", "If it can't be reached", "Keep the last answer for", "Up to N requests a day"), the Test button's fetch and the answer's tree to pick values from, the hosts question when a project from someone else holds a feed, and the words when a service needs a key ("This needs a key, so it is code.", DRAFT). Reviewer: Pernille, once per merge (Commandment 13). Model: Opus high. Done when: test: land:xc, where a feed placed from the palette writes its files, a shared project's feed runs only after its host is allowed and its preview is the sender's sample with no request, and every control has an accessibility action; seen: on the iPhone 17e Simulator, a feed placed, tested against a test address, its value bound into a Value block and drawn; docs page documents/app/builder-outside-data.md (new) with its code-drawn diagram. Targets: pywidget/ios/App/Builder, pywidget/ios/Tests, documents/app/builder-outside-data.md (new). Links: part of T-4477; needs step 7
- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [build] Title: Rebuild Day phases from blocks \| Pernille with Idris, P1, from an Investor #325 c7331458864 and ADR-008 s7a, plan s3: Day phases as a design file of four displays and "No train times", rules bound to the Page's settings, one Outside data block on the NYC subway recipe, a Repeat for each and a Source note in each transit display, its data in built-in components; its compiled tree equal to the Python premade's at each phase, or Maren's accepted differences. Reviewer: Idris for the Python Pernille writes, Pernille for the Swift Idris writes, once per merge (Commandment 13). Model: Opus high. Done when: test: land:host, where the compiled and Python premades' trees are equal at 7:00 AM, 1:00 PM, 6:00 PM and 11:00 PM at every size, light and dark, from the saved sample; seen: on the iPhone 17e Simulator, Day phases opened in the Builder shows its four displays on the strip and the rules in the panel, and the placed widget follows the set times; docs page documents/app/builder-premades.md, its Day phases part, with its code-drawn diagram. Targets: pywidget/widgets/premade/day_phases.py (new, T-4673 writes the Python file), pywidget/widgets/premade/catalog.json, pywidget/docs/design/premade-inputs.md. Links: part of T-4477; needs T-4673, steps 5, 6, 7, 8, 9
- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [test] Title: Check timed screens and outside data on a phone \| Pernille, P2, from an Investor #325 c7331458864 (a Simulator says nothing about real refresh rates, L2), plan s1.4 and 2.4: on an Investor's iPhone from a TestFlight build, a four-display widget switches at each set time with no run between, a value rule switches at the next run, a feed fetches from the test relay in the widget lane and in the app lane, and the numbers are written down: how long after each set time the screen changed, how many fetches a day the widget made, and what a failure drew. Reviewer: Idris, once per merge (Commandment 13). Model: Opus high. Done when: seen: on an Investor's iPhone from an internal TestFlight build, the four switches and both fetches, with the measured delays and counts in the done-note; docs page documents/app/timed-screens.md, its "On a phone" part, with the numbers and its code-drawn diagram. Targets: documents/app/timed-screens.md, documents/app/outside-data.md. Links: part of T-4477; needs steps 1, 3 and T-4673

### Lines already on the board that this changes

- **T-4673** (the transit premade): fetch with `feed.get` from a server address the person sets; phases with `ui.Screens`
  and its `Between` rules; no binary-safe `net.get` line, no protobuf decoder; `lane.scan_source` of the module asserted
  empty; it writes the NYC subway recipe and its terms row (steps 1, 2 and 3 first); it also reads the mta.info licence page
  once (c7327279928) and builds the test relay. Its Links gain `needs` steps 1 and 3.
- **T-5494** (one way to fetch): answered by section 2.7 above; its fix to s4.3 of [`ops/plans/T-4672-showcase-premades.md`](t-4672-showcase-premades.html)
  is the one section 2.7 lists, not "`pywidget.http` until a binary-safe `net.get`". Its Done when stands.
- **T-6718** (displays on the canvas) already needs T-6712; it reads `displays` from step 4's design file. T-6713 (themes)
  needs nothing more from here.
- **T-4704** (time and stop fields): unchanged; its `time` field is what the rules' `{"bind": ...}` times read.

## 4. What needs an answer

None stops the work; each has the default written, and I follow the default unless told otherwise.

1. **The relay's reformatting (Investors).** The MTA's terms say "will not modify or delete any of the data" and allow
   using "some but not all". I read a relay that keeps every value as the MTA gave it, drops rows nobody asked for, and
   changes the format from protobuf to JSON as allowed. That is a reading of a contract, so it is theirs to accept or
   to ask a lawyer about; if it is refused, the relay passes the raw feed through, and a binary-safe `net.get` plus a decoder
   in the widget come back, with a longer widget-lane budget to measure.
2. **Whether the company publishes the relay's script (Investors)**, so people can run their own server ("other users run
   their own servers", #420 c7327123218). I assume yes for the test relay only until they say so, and the recipe's
   `status` stays `test` until then.
3. **The person's word, "screen" or "display" (Maren).** The code and files say display.
4. **A phone's trust of the relay's certificate** (a device step for an Investor, only when step 11 needs it).

## 5. What would make this fail

- **A phone does not show entries on time.** iOS may draw an entry late, and a widget in the Smart Stack is shown when
  iOS chooses. Step 11 measures it; the widget's page never promises a second.
- **The widget lane's 2.0 s is too little** for a fetch plus four displays at three families. Step 3's measurement
  decides whether `draw` runs once per display; failing that, ticks move to the app lane, and the editor says so.
- **The tree is too big.** 60 entries of Medium and Large trees may pass 256 KiB; the ticks go first, and a display with
  a heavy picture may cut `TICK_SPAN` to zero.
- **An app-lane widget stops switching after a day.** Its entries reach 24 hours past its last run and it runs no Python
  on a reload, so it stays on its last display until PyWidget runs it. The words say so (1.3 item 6); step 11 measures
  it; a screen that must switch on a day PyWidget is not opened needs the widget lane.
- **A condition flips the screen too late.** Value rules wait for a run (15 minutes in the widget lane at best), and
  people may expect them to be instant. The Builder's words say so beside every value test, and Day phases uses only time
  rules for its phases.
- **The relay is not reachable from a widget.** An https address on a private network may be refused by the phone's
  trust or local-network rules, which I have not checked. Then Day phases' transit view shows only in the Simulator until
  the Investors choose a release-time server.
- **A recipe's terms change** (dft:30: the MTA may change them at any time). The recipe's `status` goes to `test`, the
  design's feed stops with a named error, and the widget draws its failure display.
{% endraw %}

</div>
