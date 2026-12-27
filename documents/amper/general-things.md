---
layout: "default"
title: "The five general things, in the detail a builder needs"
section: "documents"
description: "What it is. Three rows in a List&#x27;s options, under Rows from, drawn in pictures 02 and 03. A list typed in Setup can already be sorted once (read, catalog.py:254-257); this sorts any list, and again as time passes."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/general-things.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-widget-from-layers/general-things.md</code></span></div><h1>The five general things, in the detail a builder needs</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, T-12770, 2026-12-24. A design, not a build: every "does" here means "should do once built". "Read" marks a fact found in this branch's code or a landed design; "measured" marks a reviewer's measurement on a Mac. The counts come from `count.py`. Corrected after [three reviews](review-plan.html).

## For all five

- **A new setting is a new key in the design file.** An older app refuses the whole design then, as "a setting the Builder can't use" (read, `design.py:154`). So a key is written only when the setting is used, and the message should say "Update PyWidget to open this".
- **The Gallery refuses a new setting or data row** until `community.py` says what it is (read, `:215`). That line and its test belong to the same task.

## 1. Which rows (tasks 3 and 6)

**What it is.** Three rows in a List's options, under **Rows from**, drawn in pictures 02 and 03. A list typed in Setup can already be sorted once (read, `catalog.py:254-257`); this sorts any list, and again as time passes.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. Which rows (tasks 3 and 6), scrolls sideways" style="--tw:625px" markdown="1">

| Setting | Choices | When it is absent |
|---|---|---|
| Only rows where | up to three tests; every one must pass | all rows, as today |
| In order of | one field, first to last or last to first | the data's own order |
| A new one each day | Off, In order, Shuffled | Off |

</div>


A test is a field of the item, a comparison, and a value.

- **Comparisons:** is, is not, is before, is after, is at least, is at most, has words, is empty.
- **The value:** typed, a saved value, a value the data gives, or one of **Now, Today, Today's weekday, Tomorrow's weekday, This month**.
- **A weekday is compared as a day, not as letters.** Data writes it in several ways: Now gives 4, Calendar gives "MON" (read). The test accepts the number, the short name and the full name, in English and in the phone's language.
- **"On now"** is one line in the menu, since three of the widgets tried need exactly that. It isn't just "starts before now, ends after now": when the end is earlier than the start, as in 10 PM to 6 AM, the row runs past midnight.

**A tap must reach its own row.** Today a row's button sends its place in the shown list (read, `blocks/list.py:173`). Once rows can be left out, that is the wrong place. It must send the row's place in the data.

**A tick must stay with its row.** Saved values go by the row's name, and a second "Harbour" becomes "Harbour#2" by its order (read). If the first is hidden, the second would take its tick. So rows are named before the test, not after.

**When it is looked at again.** A test on Now changes at a known moment: the next start or end among the rows. The widget plans its next updates for those moments, as Displays already do for a time (read). A List isn't told the time today, so that is new work in `bound.py` and `_time.py`.

A run keeps the updates it plans (T-10029, on main since 12-22) until one of four limits: 1,440 updates, 480 KiB, 0.8 seconds, or 4 MiB held in memory (read, `pywidget_ui/__init__.py:2550`, `:2559`, `_time.py:50`). Memory is the one that stops a moving List. Measured, with every row changing each time and four layers in a row:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. Which rows (tasks 3 and 6), scrolls sideways" data-n="1 2" style="--tw:132px" markdown="1">

| Rows shown | Updates kept |
|---|---|
| 3 | 164 |
| 6 | 83 |
| 10 | 49 |
| 20 | 24 |

</div>


At the last one kept, iOS is asked for a new run. A day of boats usually fits. Ten rows that change every minute last under an hour, so the setting should count time in minutes only when the row shows minutes. Task 3 measures a full large List.

**A new one each day.** The day's number since a fixed date, divided by the row count, remainder. Shuffled uses the same number in a fixed mix, so no item comes back before all have been shown. Every widget in the project shows the same item on the same day, and no saved value is needed. **This holds only while the list stays the same.** Adding a row, or a test that lets a different number through, makes the day's item jump. The setting's help says so. The item is picked from the rows that pass, so a day never comes up empty while any row does.

**What it isn't.** It does not join two lists, group, or add up. A total is a small formula's work (T-9946).

**Likely mistakes.** A field missing in one row: it fails the test and is left out, never an error. Two rows with one time: their order in the data holds. A time with no date or zone, such as 7:40: it should mean today where the person is, but `ui.date()` refuses it now (read), so that is new work. The night the clocks change. A list that is empty after the test, such as after the last boat: it shows "Empty words", and "No more today" is the words offered.

## 2. Now, Days, and dates your way (tasks 4, 5, 10 and 15)

**Now** is ready-made data, one tap in Connect, beside Last updated.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. Now, Days, and dates your way (tasks 4, 5, 10 and 15), scrolls sideways" style="--tw:624px" markdown="1">

| Output | Example at 2:05 PM on Thursday, December 24, 2026 |
|---|---|
| now | a real time, for a Value, a test or a sum |
| hour, minute | 14, 5 |
| weekday, day, month, year | 4 (Monday is 1), 24, 12, 2026 |
| week, day of year | 52, 358 |
| part of the hour, day, week, month, year | 0.08, 0.59, 0.51, 0.76, 0.98 |

</div>


- **Some of it exists.** Last updated gives the time, weekday and date of the last run, Sky colours gives how far through the day it is (read, `ready.py`), and the planned formulas know the hour, the weekday and today (T-9946). New are the minute, the week, and the other parts. Task 4 reuses those names and values, so two rows never disagree.
- The parts turn a hand, fill a ring and shade a year. With **Follows** (T-11473 on) they make a clock face with no function.
- **How often it changes.** A widget that reads the minute needs an update planned for each one. Up to 1,440 are allowed, inside the limits above. The five-minute step in the code is only for a Display's own ticks (read, `:2553`). What each update costs on a phone was never measured (T-6739), so `minute` starts at five-minute steps and says so beside the setting, until task 4 has measured. The Clock layer stays the way to show a running time.

**Days** is a ready-made list: This week, This month, This year, or The last N days (up to 366). Each item has date, day, weekday, month, week, is today, is past, is in this month, and an empty lead item so a month starts under its weekday. It fills a List or a grid (T-9933). Task 11 adds each day's remembered number to it. Seven days exist today, but only with permission to read the calendar (read, `ready.py:453`).

**Dates your way.** One menu, **Written**, on a Value shown as a Date: Automatic (today's behaviour), Weekday, Weekday short, Day, Month, Month short, Month and day, Weekday and day, Year. The words come from the phone's language. Nothing is typed as a pattern: "EEE d" is a code word.

**Time sums** belong to the small formulas (T-9946, T-11891, T-11892) and wait for them: `add_minutes(time, 25)`, `minutes_between(a, b)`, `next(weekday, time)`. They make a tea timer, "hours until the weekend" and a shift's length.

## 3. A saved value remembers its days (task 11)

**The setting.** On a saved value, under **Starts again** (T-9934): **Remembers**: Only the latest (as today), Its last 7 days, 30 days, A year.

- **Nothing runs at midnight** (read, T-9934's design), and only a tap changes a saved value (read, `bound.py`). So a day is closed at the next tap: the old number goes into a list of `{date, number}` with the date it belonged to, then the new day starts.
- **Every read works out the same thing.** On Wednesday morning, with no tap since Monday, Monday is in the past and Tuesday is empty, though nothing has been written yet. That sum exists once in Python and once in Swift, tested against the same cases. The widget is redrawn at midnight by the update T-9934 already plans.
- A day with no tap is empty, not 0, so a chart can leave a gap.
- **What reads it:** a List, a Chart, Days (matched by date), and small formulas: `average`, `sum`, `days_in_a_row`.
- **Size.** One value may hold 32 KiB, and all of a widget's saved values share 64 KiB (read, `WidgetStateCommit.swift:186`). A year is 366 short items, so a few of them fit, not twenty. Only numbers, on or off, and short words can remember. When the shared room is nearly full, the setting offers 30 days in place of a year, and no old day is dropped without a word.
- **It starts on the day it is switched on.** Nothing earlier can be shown, and the row says so.
- **Two midnights.** The day is the person's own at the moment of the tap. A trip across zones can give a 23-hour or 25-hour day; a day is never written twice.

This is the one new thing that keeps more of a person's life on the phone. It stays in the widget's own saved values, leaves the phone only through the ways a saved value already can, and **Clear** empties it.

## 4. Weather, sun and moon (tasks 9 and 14)

**Weather.** The ready-made weather widget already reads and keeps the hours (read, `weather.py:94`, `:553`). Weather colours, the data row, asks MET Norway by its terms and kept the first hour's word only when this was written (read, `ready.py`); since T-12126 it keeps each hour's. The new work is a data row with the numbers: now (temperature, sky word, symbol, wind, direction, rain), 24 hours, and 7 days (low, high, sky).

- **It is a new row beside Weather colours, not a change to it.** Shared projects hold the old one, and must open as they do now.
- No new service, key or cost. The credit line stays on the widget. "Umbrella today" becomes a test on rain.
- We ask for the service's short answer (read, `ready.py:177`). As far as we know it gives the rain in millimetres and no chance of rain, no "feels like", and no day's low and high. Low and high are taken from its hours, which grow to six-hour steps for the later days. Task 9 starts by saving one answer and listing what is in it; we fetched none.

**Sun and moon** are already worked out on the phone inside the ready-made sun widget, with no request (read, `sun.py:143`, `:222`, `:244`). Task 14 moves that code where a data row can use it, and gives: rise, set, first light, last light, highest point, day length, where the sun stands on its path (0 to 1), the moon's phase (0 to 1), its name, how much is lit, and the next full and new moon. To show it is right: compare with a published table for five places and twelve dates, one of them inside the polar circle, where rise and set are empty.

## 5. Tables, pictures and longer lists (tasks 13 and 15)

**Table** is ready-made data the person fills: typed cell by cell, pasted from a sheet, or read from a file in the project. The first line names the columns. Columns are words, numbers, dates or yes and no, guessed and changeable. It is kept as a plain file in the project, so Code can open it.

**How many rows isn't settled.** We wanted 1,000. A value in Setup may hold 32 KiB and a sample stops at 64 KiB (read), so 1,000 rows of any length won't fit that way, and may have to be read from the file. Task 13 measures first, then the screen states the number and refuses the next row in words.

**A set of pictures** is a list picked from the person's photos in Setup, each with words if wanted. The app keeps a copy sized for the widget; the photo library is never read again. The Gallery refuses pictures (read), so a design is shared without them and says so.

**Longer web lists.** Web data keeps ten items of up to six values today (read). When a person ticks one number, a hundred items cost little more to keep, and a month of days fits a Chart. This needs the Web data form first (T-6737).

## Duplicate, which takes the next value (task 8)

- **Inside a List** there is nothing to do: the List already repeats.
- **Outside one**, "the next value" exists only when a layer reads a numbered item of a list, such as hour 1. Its copy reads hour 2. A Row that reads three fields of hour 1 moves all three together.
- When there is no next item, or the layer reads a single value, the copy stays the same and the line under the switch says so.

## What these five leave out

They are the five that help most in the count. After them, by hand: a shared list (8 widgets), a QR code (4), a picture from data (3), map outlines (3). A web address that needs a key (5) is planned already (T-9193, T-9805), but T-6737's own words still call it code, so its line needs changing. None of these changes how a List or a Value works, so any can be added later without undoing a thing.
{% endraw %}

</div>
