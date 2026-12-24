---
layout: "default"
title: "A second look at the 72 Pages"
section: "documents"
description: "Pernille, 24 December 2026, for T-12769. I walked 18 of the Pages through the code and the 15 tasks. Nothing was run on a phone. A file and line means I read it there; the rest is judgement."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/second-look-at-the-72.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/pages-any/second-look-at-the-72.md</code></span></div><h1>A second look at the 72 Pages</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 24 December 2026, for T-12769. I walked 18 of the Pages through the code and the 15 tasks. Nothing was run on a phone. A file and line means I read it there; the rest is judgement.

**The count is too high.** Of the 12 I took from the first version's 15, 5 lack something no task names. The whole count becomes **10, 14, 20, 31, 34** instead of 15, 20, 27, 40, 45. iOS forbids none of what is missing: these are gaps in our task list, and naming them in the tasks brings the numbers back.

I picked the six later Pages because I doubted them, so they aren't a fair sample.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:561px" markdown="1">

| Page | Verdict | What is missing or limits it |
|---|---|---|
| 2 Reading log | smaller | Photo size (1) |
| 3 Form | whole | Row 7 should name the Next key |
| 6 Recipe | whole | – |
| 7 Plant log | smaller | Photo size (1). 16 reminders a script; a tap on one doesn't open the Page (2) |
| 8 Handbook | whole | One screen at a time should fit 512 KiB |
| 18 Word puzzle | whole | – |
| 19 Chess | whole | Through Game Center; not proved on a Page |
| 28 Text cleaner | whole | – |
| 32 Lights | whole | No reason text for the local network question |
| 55 Trip board | smaller | Nothing shows a PDF |
| 59 Shift board | smaller | Shared Page (3) |
| 60 Shopping for two | smaller | Shared Page (3) |
| 43 Collage | smaller | Dragging photos is row 13, not 12; photo size (1) |
| 50 Drum machine | smaller | Steady beat (4) |
| 57 Site report | smaller | Laid-out PDF; photo size (1) |
| 26 Level, compass | smaller | Compass: row 14 says only tilt |
| 30 Scoreboard | smaller | iPhone sideways, bars hidden (5) |
| 64 Spreadsheet | smaller | Arrow and Tab keys in a table: row 12's keys belong to the free area |

</div>


## Read in the code

1. A picture must be a PNG of at most 1 MiB and 1.5 million pixels, or nothing is drawn (`TreeNodes.swift:702-716`). iPhone photos are bigger and not PNG, and Pillow isn't in the app (`packages/manifest.toml:133-148`).
2. `notifications.py:32`; `NotificationsCall.swift:362-379` announces the tap, and I found nothing in the app that listens.
3. A Page's run stops at 30 seconds (`BridgeLimits.swift:19`), and the clock keeps going while a person chooses (`PyBridge.swift:1992-2006`). The invitation allows 300 seconds (`shared.py:410`), the file picker 600 (`files.py:36`). So both would be cut off. `watch` is for widgets only (`shared.py:421`), so an open Page isn't told of the other person's change. Sharing has not been tried between two accounts (`documents/app/shared-data.md:18`).
4. There is one Python, and a Dice run held it 60 to 79 ms ([free area](free-area.html)). A beat timed by Python would stumble, so PyWidget must time it.
5. Only iPad's directions are listed (`project.yml:280-285`). Wrenna's "+wide" includes sideways; row 15 says only iPad columns.

## Needs no task covers

- **Photos made small and turned into PNG**: 2, 7, 43, 57, and by their descriptions 58 and 65. The cheapest repair: named in row 10, it gives 12, 16, 23, 34, 37.
- **A shared Page**: time that stops while a person chooses, news of a change, and a test between two accounts. 59, 60. The time also matters to any Page whose Python opens the file picker.
- **PDFs**: showing one (55), laying one out (57, and by its description 24).
- **Compass**: 26, and by its description 56.
- **One Page each**: a steady beat (50), iPhone sideways (30), keys in a table (64), a reminder that opens its Page (7).
- **Sending a Page to a friend**: an exported project carries Python, designs and settings, not pictures or data files (`ProjectTransfer.swift:351-375`).

## How far off


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: How far off, scrolls sideways" data-n="2 3 4 5 6" style="--tw:511px" markdown="1">

| Whole after row | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|
| The plan | 15 | 20 | 27 | 40 | 45 |
| The 18 corrected | 10 | 14 | 20 | 31 | 34 |
| Four more by description (24, 56, 58, 65) | 10 | 14 | 20 | 28 | 30 |
| Every need above added to row 10 | 15 | 19 | 27 | 40 | 45 |

</div>


**A guess, not a count:** I didn't walk through 27 of the 45. A few more probably fall, so as the tasks are written today I expect 9 or 10 in the first version and 25 to 30 at the end.
{% endraw %}

</div>
