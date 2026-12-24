---
layout: "default"
title: "Review: is each new thing new, and does each coming thing do its job?"
section: "documents"
description: "Most of the 29 are new. web-key is already ruled on and planned, random-number is mostly planned, and four exist inside ready-made widgets (weather, sun-moon, storage, place). The order of the five general things stands."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/review-new-or-planned.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-widget-from-layers/review-new-or-planned.md</code></span></div><h1>Review: is each new thing new, and does each coming thing do its job?</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, 2026-12-24. Read in files only; nothing run or seen on a phone. Board searched by keyword.

## The answer

Most of the 29 are new. `web-key` is already ruled on and planned, `random-number` is mostly planned, and four exist inside ready-made widgets (`weather`, `sun-moon`, `storage`, `place`). The order of the five general things stands.

With the changes below, "coming" goes from 226 to 235, the five things from 337 to 345, and everything from 377 to 376 (a throwaway count that first gave your numbers).

## Not wholly new


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Not wholly new, scrolls sideways" style="--tw:755px" markdown="1">

| Thing | What exists | So |
|---|---|---|
| `web-key` | `log/rulings.md:5952-5956`: an Investor wants keys typed in chat and kept in the Keychain, and no idea turned away when a self-serve route exists. T-9193 plans "a Builder block that picks a name"; also T-9805 | Coming |
| `random-number` | Random item over a typed list: T-8082, T-12000 | Mostly coming |
| `place` | The app asks for location (`ios/project.yml:306`); Distance shows how far a place is (`distance.py`). Planned in `general-layers-plan.md:182`, no board line found | New only as ready-made data |
| `weather` | `weather.py:94, 553` reads and keeps the hours | Same |
| `sun-moon` | `sun.py:143, 222, 244` works out sun and moon | Same: move this code |
| `storage` | `storage.py` | Same |
| `now` | Time, weekday, date; "How far through the day" (`ready.py:552`); T-9946 plans `hour()`, `weekday`, `today()` | New: minute, week number, parts of week, month, year |
| `days` | `calendar_days`, 7 days (`ready.py:453`), needs calendar permission | New without it |
| `qr` | Image draws a grid of cells (`blocks/image.py:12-17`) | New: words into cells |
| `many-lines` | Up to 8 series, for bars and points (`builder-letters-shapes-charts.md:256`) | New; build on `series` |
| `list-rows` | A Setup list can be sorted (`catalog.py:254-257`); formulas leave sorting and filtering out (`builder-formulas.md:40`) | New: the test, and re-sorting later |

</div>


No board line found for `today-one`, `history`, `date-words`, `minutes`, `table`, `photos` or `web-more`: new.

**One conflict.** `general-things.md:54` writes History "at the day's end". The design it builds on says "Nothing runs at midnight" (`builder-saved-value-actions.md:176, 341`). Write the past day at the next tap or read. All of a widget's saved values share 64 KiB (line 214).

## Coming things

All 28 have open board lines; none is built or turned down. Four fall short of the claim:

- **`tap-steps`:** T-9996 is only the rules. The Builder's numbered list is T-12061 (`board.md:373`).
- **`web-form`:** T-6737 says of a key, "This needs a key, so it is code." That blocks `web-key` until it changes.
- **`trains`:** T-12464 still needs an Investor's yes to read New York's feeds all day (`board.md:497`). 2 widgets.
- **`tap-actions`:** T-9934 adds the tapped item or words, never the time. A list of the last rolls stays a function (`builder-saved-value-actions.md:26, 339`).

## Ids to change


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Ids to change, scrolls sideways" style="--tw:606px" markdown="1">

| Id | Missing should be | Decided by |
|---|---|---|
| n210 | `one-at-a-time` | `builder-next-and-again.md`, Random item |
| n211 | `one-at-a-time,tap-steps` | same |
| n209 | `one-at-a-time,formula` | same |
| d20-roll | `code` | `builder-next-and-again.md:298` |
| n041, n045 | `formula` | `choose`, `weekday`: `builder-formulas.md:35-38` |
| sticky-note | drop `font-file` | Patrick Hand approved, `rulings.md:5735`; T-8763 open |

</div>


In `gaps.psv`, `web-key` becomes coming. That moves package-tracker, flight-status, n066 and n107; n196 still waits for `web-more`.

## Questions only you can answer

1. **Sign-in or key:** already answered, yes. "Not yet" goes against the <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>. Remove it and say what is planned.
2. **Location:** the app already asks, so drop it. I found no answer on Home accessories or music; keep those.

## Not checked

Whether a home server on the person's own network can be reached (n066, n107); the other rows' verdicts; `travel`, `wrap`, `letters`, `map`, `home` and `music` beyond a board search.
{% endraw %}

</div>
