---
layout: "default"
title: "Ready-made widgets: our own notes"
section: "documents"
description: "People get the files of widgets/premade/ and python/pywidget_ui/ as they are: a ready-made widget&#x27;s file is copied into their project, and help() shows the docstrings. So those files carry no task numbers, names, dates\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/premade-notes.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 71 · Thu Dec 31</span><span><code>pywidget/docs/design/premade-notes.md</code></span></div><h1>Ready-made widgets: our own notes</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
People get the files of `widgets/premade/` and `python/pywidget_ui/` as they are: a ready-made widget's file is
copied into their project, and `help()` shows the docstrings. So those files carry no task numbers, names, dates of
<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>, drafts or paths of ours (`tests/widgets/test_shipped_text.py` checks it). What we still need to know about
them lives here, by file.

## To read before release

### quote.py: the quotes

Maren's layout samples, not the shipped list. None has been read in a source. A person picks the list first, by the
rule in the legal checklist (L16): the author died before 1956, the source was published before 1931, and each quote
is logged with where it was read.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: quote.py: the quotes, scrolls sideways" style="--tw:763px" markdown="1">

| Quote starts | Author | Source as shown | Read in a source |
|---|---|---|---|
| “Hope” is the thing with feathers | Emily Dickinson | Poems, 1891 | not yet |
| I went to the woods because I wished to live deliberately. | Henry David Thoreau | Walden, 1854 | not yet |
| I went to the woods because I wished to live deliberately, to front only the essential facts of life | Henry David Thoreau | Walden, 1854 | not yet |
| Lost time is never found again. | Benjamin Franklin | Poor Richard, 1748 | not yet |

</div>


### Other things not yet checked


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Other things not yet checked, scrolls sideways" style="--tw:748px" markdown="1">

| File | What | How to settle it |
|---|---|---|
| distance.py | The limits of CLGeocoder are unread (L16 item 3). | Read Apple's page. |
| dice.py | `SMALL_HEIGHT` is from memory, not measured (T-12994). | Measure Small on an iPhone SE, with and without Display Zoom. |
| storage.py | The lower free-space figure: a device value (C2) for `volumeAvailableCapacityForImportantUsage` would fix it (README, Premade 8). | One run on an iPhone. |
| shortcuts.py | Whether a widget Link may open `shortcuts://` directly is unverified (README R5). | One tap on an iPhone. |

</div>


## Words Maren has not yet read

The comments that said DRAFT are gone from the files; these are the words they stood over.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Words Maren has not yet read, scrolls sideways" style="--tw:435px" markdown="1">

| File | Words |
|---|---|
| checkers.py | The status line, each square's VoiceOver words, the buttons, the online lines, the who-line, the summary. |
| chess.py | The settings labels, the about line, SIDES, the endings, the labels, the online words, the summary. |
| claims.py | The seat colors (HEX), the status lines, the summary. |
| clocks.py | ALL_DAY. |
| day_phases.py | ABOUT, SHORT_NOTICE, INLINE_NOTICE. |
| dice.py | The settings labels, ABOUT, the speed lengths, every line for more than one coin. |
| dot.py | The labels, ABOUT. |
| patterns.py | The labels, ABOUT. |
| sites.py | ABOUT, Down, Invalid, Not yet, the "No sites" notice, "Address not valid". |
| tictactoe.py | The status, each square's words, the summary. |
| weather.py | ABOUT, CREDIT, NOT_READ, the "No place" notice. |
| wordduel.py | The scores line, today's board. |

</div>


## pywidget_ui

### Words Maren has not yet read


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Words Maren has not yet read, scrolls sideways" style="--tw:421px" markdown="1">

| File | Words |
|---|---|
| `__init__.py` | The messages for a None value, a wrong color, "color" or "background" used as a card color, a wrong time zone name, too many Buttons of one name, and the console line for a family over its <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>. |
| `_layer.py` | What a layer draws when its code drew a block that holds it can't have. |

</div>


### Limits not yet measured


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Limits not yet measured, scrolls sideways" style="--tw:916px" markdown="1">

| Limit (`__init__.py` unless named) | What it rests on | How to settle it |
|---|---|---|
| Animation: 30 frames a second for 10 s | Not measured. `docs/research/widget-animation-limits.md` | The measured cap replaces it. |
| `ANIMATION_OWN_MAX_FRAMES` = 50 | The largest loop an iPhone was seen drawing (build 10): a report, not a limit. The same two numbers are in TreeAnimation.swift. | A loop measured on a phone. |
| `ANIMATION_PICTURE_BUDGET_PIXELS` = 2,750,000 | ADR-007 s3 item 3: 11 MB of widget peak, from one phone. | The same. |
| `BOARD_MAX_SIDE` = 32, `_BUTTON_INSTANCES` = 2,048 | Measured on the host only; the extension's own cost is unknown. `docs/guide/builder-limits.md` | The phone measure (T-6739). |
| Timeline: the memory and the count of entries (`_time.py`, `_check_order`) | Host figures. | T-6739. |
| `DRAWN_MOST` and the count in path elements (`_pattern.py`) | Host figures. | The iPhone check of a loop's memory. |

</div>


The Investors' rulings behind two of these: no floor on a Board cell's size (#325, 12-03), and 10 as a Board's side
was ours, not Apple's (#325 c7607213169).

The design pages of these files, whose paths the comments no longer give, under `docs/design/`:
[`python-pieces/recording.md`](recording.html), [`python-pieces/design-file.md`](design-file.html), [`python-pieces/settings.md`](settings.html), [`pattern-own-function.md`](pattern-own-function.html),
[`saved-value-days.md`](saved-value-days.html), [`builder-saved-value-actions.md`](builder-saved-value-actions.html), [`builder-tap-steps.md`](builder-tap-steps.html) and [`builder-formulas.md`](builder-formulas.html). The fixtures in `tests/fixtures/*.json` hold
Swift and Python to the same answers. The format of `_map_outlines.txt` is in `tools/map_outlines.py`'s docstring.

## Why some things are as they are


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Why some things are as they are, scrolls sideways" style="--tw:435px" markdown="1">

| File | Note |
|---|---|
| _premade.py | TIER follows the Investors' list (#324, A), the same as `pro-flags.json` (T-4692: 11 free, 1 Pro). The grapheme tables are checked by `tools/grapheme_check.py`; its record is `docs/design/premade-grapheme-check.json`. |
| sun.py | Location is free, so App Review 5.1.1(ii) holds (ADR-001, revised). The almanac is a port of the company's H249 work (`research/hunt/H249-raw/`, Almanac.swift); `tests/widgets/test_premade_sky.py` holds it to USNO 2027 figures. |
| storage.py | ADR-001, the chair's ruling: battery is 1.1, Storage only. |
| day_phases.py | The MTA's terms: `docs/research/T-4673-mta-terms.md`. The stop list `research/inbound/mta/gtfs_subway.zip` was read once (#479 c7495780694). The test server is `relay/subway_relay.py` (Investors, #420 c7327123218). The Page does not yet refuse starts out of order. Station and lines stay defaults until the stop field (T-4704). |
| github.py | Open question for Maren: GitHub's `open_issues_count` counts pull requests too, and the label says "open issues". |
| patterns.py | All patterns are free, the loops included (an Investor, #503 12-16 and #41). |
| launcher/ | Unreleased: in PYWIDGET_LAUNCHER builds only (internal TestFlight since T-8216, ruling 2026-12-11 2:53 PM), in neither `catalog.json` nor `pro-flags.json`. It moves up only after a test on a real iPhone shows that a tap opens the other app without Amper flashing, and the Investors are told (#192). The looks are Maren's proposal under <span title="Commandment 51: the Investors approve every visual before it ships.">Commandment 51</span>; the Investors have not picked (T-2536). Rules: `docs/research/app-launcher.md`. |
| tiled/ | A proposal for the Investors to look at (T-8636), in neither the Gallery nor the flag file. They draw the word DRAFT on purpose. Design: `docs/design/home-screen-designer.md`. |

</div>
{% endraw %}

</div>
