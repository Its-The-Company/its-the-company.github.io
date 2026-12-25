---
layout: "default"
title: "T-12794: words, from Maren"
section: "documents"
description: "24 December 2026. I read every new sentence of this task against the voice in creative/approved.md, item 8. Below are the ones to change, with the exact old and new words. Every other new sentence is approved as it\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12794-words.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12794-words.md</code></span></div><h1>T-12794: words, from Maren</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
24 December 2026. I read every new sentence of this task against the voice in `creative/approved.md`, item 8. Below are
the ones to change, with the exact old and new words. Every other new sentence is approved as it stands, and its "DRAFT
words for Maren" comment can go.

Replace only the words between the quote marks, and keep each `comment:`. Apply 1 and 2 first: the old words are wrong or can't be
followed. The rest is easier reading.

## 1. Connect tab, `pywidget/ios/App/Builder/BuilderAddConnect.swift`


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. Connect tab, pywidget/ios/App/Builder/BuilderAddConnect.swift, scrolls sideways" style="--tw:1044px" markdown="1">

| Name | Old words | New words | Why |
|---|---|---|---|
| `weather` | Colours for the weather where you are | Colours for the weather at a place you add | It reads the Place setting, never where the phone is |
| `now` | The hour, weekday, week, part of the year | The time and date as numbers, and how much of the day has gone | "Part of the year" could mean the season |
| `sunMoon` | Rise, set and the moon, for a place you add | Sunrise, sunset and the moon, for a place you add | "Rise" and "set" need their word |
| `forecast` | Now, hours and days, for a place you add | Now, the next 24 hours and 7 days, for a place you add | Says how far it looks |

</div>


The `weather` sentence is older than this task and is in `pywidget/ios/Localization/Localizable.xcstrings`, so its
translations need the new sentence too.

## 2. "Add a place", `pywidget/python/pywidget_builder/ready_forecast.py` and `ready_sun.py`

**Keep "Add a place"** on the widget itself, in both files and in `ready.py`. It is short, and it says what to do.

The note beside it has to say where. A widget made in the Builder has no Place setting until the person adds one, and
today's note sends them to a setting that may not be there.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. &quot;Add a place&quot;, pywidget/python/pywidget_builder/ready_forecast.py and…, scrolls sideways" style="--tw:960px" markdown="1">

| File, place | Old words | New words |
|---|---|---|
| `ready_forecast.py`, the note when there is no place | Choose a place in this widget's settings to see its weather. | Choose a place in this widget's Setup. If there is none to choose, add a Place setting in the Builder. |
| `ready_forecast.py`, `about` | The weather at your place: now, the next 24 hours and 7 days. Choose the place in the widget's settings. | The weather at a place you add: now, the next 24 hours and 7 days. It needs a Place setting. |
| `ready_sun.py`, `about` | Sunrise, sunset, day length, where the sun is and the moon's phase at your place, worked out on the phone. | Sunrise, sunset, day length, where the sun is and the moon's phase, worked out on the phone. The sun needs a Place setting. |

</div>


`test_ready_forecast.py` holds the note's old words.

## 3. Words a widget draws


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3. Words a widget draws, scrolls sideways" style="--tw:1052px" markdown="1">

| File, place | Old words | New words | Why |
|---|---|---|---|
| `ready_forecast.py`, `day_of` and the sample's `_SIXTH` (both) | From every sixth hour | From one forecast every 6 hours | The old words don't say what comes every sixth hour |
| `ready_sun.py`, `words` | Up all day | Sun up all day | On a widget the words stand alone |
| `ready_sun.py`, `words` | Down all day | Sun down all day | The same |

</div>


The code adds " tomorrow" to the last two, and "Sun down all day tomorrow" still reads well. `test_ready_forecast.py` and
`test_ready_sun.py` hold the old words, and so do the two files' own opening comments.

## 4. Names of values, `pywidget/python/pywidget_builder/ready_time.py`

The same ending the sun's and moon's values have, so a person knows what number to expect.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. Names of values, pywidget/python/pywidget_builder/ready_time.py, scrolls sideways" style="--tw:524px" markdown="1">

| Old words | New words |
|---|---|
| How much of the hour has gone | How much of the hour has gone, 0 to 1 |
| How much of the day has gone | How much of the day has gone, 0 to 1 |
| How much of the week has gone | How much of the week has gone, 0 to 1 |
| How much of the month has gone | How much of the month has gone, 0 to 1 |
| How much of the year has gone | How much of the year has gone, 0 to 1 |

</div>


After this, run `python3 documents/app/builder_ready_made_data_svg.py`: the diagram takes its names from the code.

## 5. A List's Which rows, `pywidget/ios/App/Builder/BuilderListWhich.swift`

`direction` gives weekdays, months and yes-or-no fields the words of another kind. A weekday goes from Monday to Sunday,
which is not "soonest". Split the first case and give each its own words.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 5. A List&#x27;s Which rows, pywidget/ios/App/Builder/BuilderListWhich.swift, scrolls sideways" style="--tw:531px" markdown="1">

| Kind | Old words, first and last | New words, first and last |
|---|---|---|
| `.time` | Soonest first, Latest first | Earliest first, Latest first |
| `.day` | Soonest first, Latest first | Monday first, Sunday first |
| `.month` | Soonest first, Latest first | January first, December first |
| `.yesNo` | First to last, Last to first | No first, Yes first |
| `.unknown` | First to last, Last to first | keep |

</div>


"Earliest" and not "Soonest", because the times can be in the past.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 5. A List&#x27;s Which rows, pywidget/ios/App/Builder/BuilderListWhich.swift, scrolls sideways" style="--tw:989px" markdown="1">

| Name | Old words | New words | Why |
|---|---|---|---|
| `looksAgain` | The widget looks again when the next row's time comes. | The widget changes by itself when a row's time comes. | Says what the person will see |
| `needsListAbout` | Choose the list under Repeats first. Its fields are what the rows are chosen by. | Choose a list under Repeats first. Then you can pick which of its rows show. | Says what they get |
| `gone` | The items have no field of this name now, so no row passes. | The data no longer has this field, so no row passes. | Plainer |
| `unknown` | How many pass depends on a value that isn't known here yet. | The count needs a value that has nothing saved yet. | Plainer |
| `numberHelp` | This field holds numbers: type one. | Type a number. This field holds numbers. | What to do comes first |

</div>


## 6. Read and approved as they are

- **Choose data** (`choose`), its line "No data yet, so it shows “--”." and its two VoiceOver hints. The words name the
  thing and say what happens.
- Add's line under Value, "Now, a saved value, or data you connect".
- **Which rows**, **Only rows where**, **and where**, **In order of**, **A new one each day**, **Off**, **In order**,
  **Shuffled**, **No more today**, and every comparison. "Leaves is after now" reads as a sentence.
- Both lines under A new one each day, the two counts of rows that pass, `noSample` (the List's own line uses the same
  words), `added` and `timeHelp`.
- **Written** and its nine choices.
- "Not read yet", "Not read lately" and the other weather notes. Each says what happened, then what to do.
- **Data from MET Norway**. It is the credit the licence asks for: change it only with the licence in hand.
{% endraw %}

</div>
