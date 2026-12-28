---
layout: "default"
title: "T-13225: real data for the study&#x27;s information widgets (hand-off, Pernille, 2026-12-28)"
section: "documents"
description: "The first batch is done: six widgets read a real service now, and Weather now, which did already, is mended. Eleven of the other twelve still need a source, and one needs a list of words. None of the seven is on the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-13225-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 68 · Mon Dec 28</span><span><code>ops/plans/T-13225-handoff.md</code></span></div><h1>T-13225: real data for the study's information widgets (hand-off, Pernille, 2026-12-28)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The first batch is done: six widgets read a real service now, and Weather now, which did already, is mended. Eleven of the
other twelve still need a source, and one needs a list of words. None of the seven is on the Gallery's <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> yet.

## Done (batch 1)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Done (batch 1), scrolls sideways" style="--tw:960px" markdown="1">

| Widget | Source | With nothing to show |
|---|---|---|
| weather-now, weather-hourly-strip, weather-week-ranges, weather-sky-gradient, wind-compass | MET Norway, Locationforecast 2.0 compact, for the place in Setup | "Add a place", or that Amper must be opened |
| tide-curve | NOAA CO-OPS predictions for the station id in Setup (United States only) | "Add a tide station", "NOAA gave no tides for station ..." |
| earthquake-feed | USGS, the feed of the last day, for the world or near the place in Setup | why, or that there was none |

</div>


- The sources are in each widget's `data.py`; `pywidget/tools/study_layers.py` writes the bundle from them (5 to 16
  minutes). `pywidget/tests/widgets/study_answers.py` makes the answers the sample pictures are drawn from.
- `test_study_real_data.py` holds them. **Recorded:** NOAA's four answers (station 8443970 and the refusal for 9999999,
  fetched 2026-12-28 5:36 AM ET) and the Geological Survey's feed of 2026-11-05 (already a fixture). **Written by hand:**
  the forecasts, in the shape MET Norway documents.
- Weather now told MET Norway its name was "Amper widget (example)" and drew no credit. It now sends the app's own form of
  name, asks through `feed.on_terms`, and draws the credit.

## Mended after Idris's reading (2026-12-28)

- **The nights the clocks change.** The five forecast widgets counted their hours on the local clock, so each such night
  they drew the wrong hour's weather, or none. `by_the_hour` now counts in seconds. Week ranges also steps at the place's
  own midnight, which in India falls half way through an hour of the forecast.
- **The turn of the week.** Tides asks for a week from Thursday 12:00 AM UTC, so each Thursday was a new address with nothing
  kept, and the widget went blank until Amper was opened. It now draws last week's answer, which covers two days more.
- **A station's first ask that failed** waited a whole day. It is asked about again within the hour, and the words no
  longer say NOAA refused a station nobody has asked about.
- `builder_blocks_split.json` was written again: 21 cases, three for each of the seven designs above, and no other.
- Put on the board: what a forecast says while a new place waits its turn, and Hourly strip's unit, heavy rain and
  half-hour zones.

## Terms read (2026-12-28, about 5:30 AM ET, signed out)

- **MET Norway:** https://api.met.no/doc/TermsOfService (last revision 2026-11-05) and https://api.met.no/doc/License.
  Free, a paid app allowed, CC BY 4.0. It asks for a credit, a User-Agent that names the app and a way to reach it, at most
  four decimals of a place, and no second question before the answer's own expiry. The Investors' acceptance:
  `ops/requests/t4707-metno-terms-card.md`.
- **USGS:** https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits and
  https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php. Public domain; it asks for the credit the widget draws.
- **NOAA CO-OPS:** https://tidesandcurrents.noaa.gov/disclaimers.html and https://api.tidesandcurrents.noaa.gov/api/prod/.
  Public domain, no key; it asks to be named and not to be presented as NOAA's own product.
- **Not usable:** Open-Meteo's free service is for non-commercial use only. `api.weather.gov` stays on hold (its robots.txt).
- **Refused by our own check, and not tried another way:** `www.ecb.europa.eu` (robots.txt could not be read, which counts
  as "no"), and earlier NOAA's space weather pages and Wikimedia.

## Drafted, not landed (batch 2)

`ops/plans/T-13225-batch2/` holds drafts of three more: Status board, Departures and Chart over time, each asking the
person's own address alone, with its design, its sample settings and its tests. `python3 ops/plans/T-13225-batch2/check.py`
compiles, draws and tests them where they lie (green on 2026-12-28). The app reads nothing from that folder.

To land them:

1. Move the three widgets' files to the survey, `departures` and `visits` to `study_answers.py`, the made-up sites and the
   late clock to `survey_run.py`, and the tests to `test_study_real_data.py` (add `YOURS`, `threading`, `time`, `errors`
   and `http`; `test_study_layers.py` runs Status board's `layers` twice at one moment and expects its history to grow,
   which it no longer does within five minutes).
2. Change their words in `survey.json`, both READMEs, their `verdict.md` and `USES_OF` in `study_layers.py`.
3. Move their ids from `service` to `real` in `StudyLayersTests.swift`, run `study_layers.py`, then the tests, `gallery.md`
   and its diagram.

Status board's strip shows one bar in the sample picture, since the picture's history begins at that moment.

## The other twelve

Nothing below has had its terms read yet, unless it says so.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The other twelve, scrolls sideways" style="--tw:640px" markdown="1">

| Widget | The way forward, or what stops it |
|---|---|
| site-status-board | The person's own saved addresses, asked as the premade Site status does (`widgets/premade/sites.py`). Needs no terms. Drafted, above. |
| transit-departures | The person's own server, as Day phases transit reads it. Needs no terms. Drafted, above. |
| chart-over-time | Numbers from an address the person sets, as API dashboard reads one. Its scale was fixed at 0 to 1,200; the draft's follows the data. Drafted, above. |
| news-thumbnails | The person's own feed, for its pictures too. |
| github-contrib-heatmap | An account's grid needs a token. A public repository's commits by day need none; that would change what the widget says it shows, so ask Maren first. |
| unit-converter | The ECB's daily rates, once its robots.txt can be read; otherwise a rate the person types, dated. |
| word-of-the-day | It has one word. It needs a list we may ship, with meanings of our own or out of copyright. |
| iss-world-map | Needs the station's orbit from an open source, and the sums for it. No source checked. |
| air-quality-pollen | Not searched for properly yet. Open-Meteo, the one service read, is non-commercial only. Pollen is the harder half. |
| sports-scoreboard, flight-status, package-tracker | Not searched for yet. I know of none with no key that allows a paid app. If a search finds none, each is named with its reason and stays out. |

</div>


## Not tried

- Nobody has seen any of the seven in a Simulator or on an iPhone, and none has asked its service from an iPhone. The look
  is what keeps them off the shelf: when one is seen, move its id from `real` in `StudyLayersTests.swift` to `studyDone` in
  `StudyShelf.swift` and redraw `documents/app/gallery.svg`.
- A real MET Norway answer has never been read by these five, only hand-written ones.
- NOAA's predictions reach two to nine days past the last ask (weeks begin on Thursday 12:00 AM UTC). A new week that can't
  be read yet falls back on the last week's kept answer, for its last two days; then the widget says its tides are over.
- The credit isn't drawn on the Lock Screen sizes, which have no room for it.
- Idris read the batch twice on 2026-12-28 and found it fit to merge the second time (commit ecb74d72f7). Two small
  things in Tides are left, noted on T-14317: on the last Friday that last week's answer covers, the curve is gone and
  the list ends early without a word; and after a timeout it says "Open Amper to read the tides" with Amper open.
- Counter from a URL still shows 0 when its address fails (an older fault, not part of this batch): T-14300.
{% endraw %}

</div>
