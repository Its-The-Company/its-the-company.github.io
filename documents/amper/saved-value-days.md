---
layout: "default"
title: "A saved value that remembers its days (T-12819)"
section: "documents"
description: "Dates sit under their month: a year of on takes 3,869 bytes that way, and 6,589 with whole dates."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/saved-value-days.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/saved-value-days.md</code></span></div><h1>A saved value that remembers its days (T-12819)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-25. Asked by an Investor (#638). These are the rules of **Remembers** (Only the latest, Its last 7 days, 30 days, A year; [general-things.md](general-things.html), section 3). **Built (2026-12-27): the rules, in Python (`pywidget_ui/_saved_days.py`) and Swift (`WidgetSavedDays.swift`), held to the same answers by `tests/fixtures/saved-days-vectors.json`, and joined to nothing: no widget and no screen uses them yet.**

## 1. What is written

The tree says which values remember, beside their start. `days` is 1 to 366, so A year holds a leap year:

```json
"saved": {"glasses": {"eachDay": true, "start": 0, "days": 30}}
```

The days are in the widget's own saved state under `_days`, a name no value can take, and one save writes both:

```json
{"glasses": 2, "_day": "2026-12-23",
 "_days": {"glasses": {"since": "2026-12-20", "kept": {"2026-12": {"20": 5, "21": 0, "23": 2}}}}}
```

Dates sit under their month: a year of on takes 3,869 bytes that way, and 6,589 with whole dates.

## 2. The rules


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. The rules, scrolls sideways" style="--tw:832px" markdown="1">

| Question | Rule | Why |
|---|---|---|
| Which value a day keeps | its last; with Starts again, the one before the reset | "5 glasses" is what the day came to |
| When | at each tap, over that day's own entry | nothing runs at midnight, so nothing can be missed |
| What a tap is | any whose action works on that value, changed or not | the same mood twice is two days |
| A function's tap | counts for the values it changed; it can't lose or write days | it names no values. **Gap:** saving the same words again is no tap |
| No tap that day | nothing is written: `tapped` false, `value` null | 0 is a tap down to 0 |
| Before it remembered | `tapped` null | nobody knows |
| Turned on in the evening | an each-day value already tapped today counts | the 5 is there to see |
| Which kinds | a number, on or off, words to 40 bytes; ticks and rows keep how many | "5 of 7" is what a chart draws |
| Longer words | kept as on | half a word is worse than none |
| **Clear** on the widget | today goes back to the start; earlier days stay | a stray tap must not take a year. Turning Remembers off empties it |

</div>


**The list** has as many days as the menu says, oldest first, **today always last**: the tap just made must show. Each is `{"date", "tapped", "value", "stood"}`; `stood` is what the value was as the day ended.

- **A mood chart** reads `value`; null is a gap.
- **A week of dots** reads `tapped`, or `value` against a goal: no tap, 0 and unknown are three things.
- **A total** that never starts again reads `stood`, carried forward. An each-day value stands at its start.
- **A streak** counts back from today: on, words, a number but 0, or a number at the goal. A today with nothing yet breaks nothing; an earlier day with no tap does. It counts no further than the days kept.

## 3. Room

A widget's saved values share 64 KiB. Its days may take **24 KiB (24,576 bytes)**: beside a full list of 32 KiB, 8 KiB are left. Bytes on the file for one value named `glasses`:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3. Room, scrolls sideways" data-n="2" style="--tw:384px" markdown="1">

| Each day holds | 7 days | 30 days | A year |
|---|---|---|---|
| on | 135 | 377 | 3,869 |
| the longest fraction | 275 | 977 | 11,189 |
| 40 bytes of words | 401 | 1,517 | 17,777 |

</div>


The limit is held to a count that is never less than the file, and a few bytes more: every comma is in it, and any fraction counts as the longest. One value's worst year fits, and so do six habits (counted 23,232; 23,159 on the file). Two years of the longest words don't. Then the tap is still saved, and **the day furthest from today goes**, whichever value's it is: they come to 253 and 252 days. `since` moves up, so a lost day reads as unknown, never as no tap. The Builder knows beforehand (`room`): past 24 KiB the menu offers 30 days in place of a year, and the row says since when it remembers. If all saved values together still pass 64 KiB, the tap is refused as today.

## 4. The clock and the calendar

A day is the first ten letters of the tap's own local time, as Starts again takes it. No hours are counted, so **23 or 25 hours** is a day.

- **A flight west, where it is yesterday again:** tomorrow's entry becomes today's, in the list at once and on the file at the next tap. It is never counted twice, and it replaces what that date held: it is the newer value, and the one on the widget.
- **A flight east that skips a date:** no tap that day.
- **A clock set years wrong:** the furthest days go by number, not by age, so one wrong tap costs a full year one day. Of two as far from today, the one ahead goes. A day further ahead than tomorrow is kept and not shown. After a clock set back, days before the first can read as no tap; accepted.
- After a pause the file can therefore hold older days than the menu says, never more of them. They aren't shown; `stood` is carried forward from them.

## 5. When the setting changes

- **A year to 7 days:** the list is 7 at once; the rest go at the next tap. Put back before it, nothing is lost.
- **Off, or the value is gone from the design:** its days go at the next tap.
- **Renamed:** value and days move together (`renamed`), once the Builder asks for it. A new name in use keeps what it has, and nothing moves.
- **An entry the tree has wrong, a tree nobody read, or one that says something of more than 256 saved values** (the checks refuse it; [saved-value actions](builder-saved-value-actions.html), section 7): the days are left alone.

## 6. Where they stay

On the phone, in the widget's own saved state. Amper sends them nowhere. A function isn't handed `_days`; it asks for a value's days by name, and what a person's own code does with them is its own, as with any saved value.

**Open, for the words:** "Nothing leaves this iPhone" says more than we know: we found nothing that keeps a widget's saved state out of the iPhone's own backup (read, not tried). I would leave the days in it, so a new phone keeps the year, and write "Amper sends it nowhere".

The list shows what was tapped and says nothing about it.

## 7. Tried

`tests/dsl/test_saved_days.py`, on Python 3.9.6 and 3.13.18: every row; 40 made-up days in Sydney and New York with a 23-hour day, a 25-hour day and a flight each way; the full year; 47 planted faults, each caught. `ios/Tests/SavedDaysTests.swift`, as a Mac program: every row but the 9 that are a function's, which only Python hears. No Simulator, no phone.
{% endraw %}

</div>
