---
layout: "default"
title: "Which themes are being worked on: a view beside the charts (T-10759)"
section: "documents"
description: "Maren, Sun 12-20, from main at 2f7444f968. Mockups and analysis only. The build starts after the Investors pick an option."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/theme-view.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/site/theme-view.md</code></span></div><h1>Which themes are being worked on: a view beside the charts (T-10759)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, Sun 12-20, from main at 2f7444f968. Mockups and analysis only. The build starts after the Investors pick an option.

**The ask.** an Investor on #503, 10:23 AM ET 12-20 (c7889287914): build the theme clustering as "an alternative view
to the charts (so you may toggle between them)", "a simple view that shows visually and intuitively which themes are
being worked on", perhaps "each theme is a circle and its size represents the number of features being actively worked
on", with another measure for "how many there are total slated in each theme". He asked for mockups before the build,
an analysis of how valuable it is for the Investors, and whether it can run on low usage. At 11:12 AM he said "Do
this immediately".

**Short answer.** Option B is recommended: one circle per theme on a fixed grid in theme order. The outer circle is the
open tasks and the filled circle inside it is the tasks in hand. It answers "is the work going where we ranked it?" at
a glance. It uses no Claude usage to run: the hourly site build reads it in about 9 seconds. It needs one session to
build. **A and B add thirteen new colours and a new kind of chart to the site, so they need the Investors' approve**
(<span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>). Option C uses only colours the site already has, needs no approve, and could be built today.

## Where it goes

**Changed 12-22 (T-11864).** The view was built inside the Efficiency panel, which stays closed until its box is tapped,
so an Investor could not find it on Home (#503 c7947454033). It is now a section of its own, **Themes**, open as the page
loads, straight after the row of boxes and before the tasks. Efficiency has only its charts again. The words above the
circles name the theme in focus, or say that none is set and how an Investor sets one, and list the order, numbered. On
a phone each theme is one short row, two to a line, and a theme's tasks stay folded until it is tapped; they open under
its own row. The rest of this part is the first plan, kept as it was.

The charts are in Home's Flow panel (`tools/site/queue_charts.py`, through `home_look.chart_html`). They have a
switch with "Waiting to merge" and "Task Queue", and a second switch for "24 h" and "7 days". The theme view adds a
third button, **Themes**, to the first switch. It uses the same pill style, so the switch itself is not a new look.

- In Themes view the 24 h / 7 days buttons are hidden, because the view shows the state now. The 7-day merge figure
  appears in the details that a tap shows.
- Without script, the panel works as it does today: every pane shows, one under another, and the theme pane comes
  last.
- A tap or a click on a theme shows a line of details under the grid. It reuses the chart's read-out line (`lk-rd`,
  `aria-live`). Example: "Builder abilities: 77 open, 43 at P0. 9 in hand: 3 moving, 6 held. 15 merged in 7 days."

## The mockups

Drawn by code: `draw_theme_view.py` in this folder (circles, rectangles and text with the site's own tokens; no
generative model, Commandment 9). The figures come from one reading, listed below. They are not live.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The mockups, scrolls sideways" style="--tw:628px" markdown="1">

| Option | 390 px light | 390 px dark | Desktop |
| --- | --- | --- | --- |
| A. Packed bubbles and the slate | frame | frame | |
| B. The themes in their order (recommended) | frame | frame | light, dark |
| C. Bars in the site's own colours | frame | frame | |

</div>


- **A. Packed bubbles and the slate.** This is the closest to Jeremy's words. Each theme with work in hand is a
  circle in its own colour, and the circle's area is the number of tasks in hand. The biggest circle sits in the
  middle and the rest pack around it. Under the circles, one bar shows all 469 open tasks split by theme in the same
  colours (the "slated" measure). A key lists every theme with "in hand of open". Themes with nothing in hand get no
  circle and are named in one line. *Against it:* the packing moves every circle whenever a count changes, so
  yesterday's picture can't be compared with today's. Small circles can't hold a name, so a reader has to match
  colours against the key. Thirteen colours are too many to tell apart by colour alone.
- **B. The themes in their order.** Fourteen cells (the thirteen themes, with "unthemed" second, where the dispatcher
  ranks it), four to a row on a phone and seven on a desktop. Each cell has its rank, an outer circle sized by open
  tasks, a filled circle inside it sized by tasks in hand on the same scale, "9 of 77" and the name. Every cell stays
  in the same place, so the theme order is part of the layout. The check is simple: the big filled circles should
  sit near the top left. A theme with nothing in hand is an empty circle, so it is still on the page. *Against it:* the filled
  circles share the open-task scale, so the measure Jeremy put first is the small mark (a radius of about 4 px for 1 in
  hand, 12 px for 9 on a phone) and the loud shapes are the slated circles; Tests' is the second biggest on the grid.
  A gap like 9 against 0 shows at once; 3 against 5 needs the figures under the circles.
- **C. Ranked bars.** One row per theme in the same order. A grey bar shows open tasks, a blue part of it shows
  tasks in hand, and "9 of 77" is at the right. It uses only the site's accent and greys. Bars are easier to read
  precisely than circles, but the view looks like a table and has no colour per theme.

## What each option reads, and how often

All three read the same four facts per theme. `tools/dispatch.py themes` (T-10451) already computes them, so nothing
new has to be counted:

- **Open:** every open (`- [ ]`) and blocked (`- [b]`) app line on `ops/board.md`. Its theme comes from
  `ops/plans/themes.json`: first by the line's ID, otherwise by its part-of link or its feature.
- **In hand:** the open lines in main's record of work in hand, claimed by a <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>, or taken by a feature session.
- **Moving** (shown only in the tap details): the in-hand lines that main's record lists as building, in review or
  merging, plus the lines a lane has claimed.
- **Merged in 7 days:** `tools/merge.sh` rows in `ops/metrics/merge.jsonl` with app work merged.

These are read **once per site build, which runs hourly.** The reads are read-only: `main_hand_any()` reads main's
record and never writes it. (The build must not call `main-feature --list`, because that command writes a heartbeat.
`tools/status_table.py` avoids it for the same reason.) The view does not update between builds. A live view would
need a new data endpoint, and I don't propose one.

**The sample in the frames:** `python3 tools/dispatch.py themes` at 11:18 AM ET 12-20, read in my worker copy (its
records run a few minutes behind main's), plus main's record split by state in the same minute.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What each option reads, and how often, scrolls sideways" data-n="1 3 4 5 6 7" style="--tw:520px" markdown="1">

| # | Theme | Open | P0 | In hand | Moving | Merged, 7 days |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Builder abilities | 77 | 43 | 9 | 3 | 15 |
| - | unthemed | 21 | 1 | 7 | 4 | 0 |
| 2 | Builder screen | 40 | 15 | 5 | 1 | 2 |
| 3 | Phone widgets | 58 | 11 | 3 | 1 | 6 |
| 4 | Projects | 33 | 7 | 0 | 0 | 0 |
| 5 | AI | 12 | 7 | 3 | 1 | 0 |
| 6 | Premades | 46 | 13 | 6 | 1 | 6 |
| 7 | Shortcuts and icon packs | 19 | 2 | 2 | 0 | 2 |
| 8 | Community sharing | 11 | 0 | 1 | 0 | 0 |
| 9 | Visual theming | 9 | 1 | 0 | 0 | 0 |
| 10 | Python | 24 | 0 | 0 | 0 | 1 |
| 11 | Designer | 31 | 0 | 5 | 0 | 2 |
| 12 | Release | 22 | 1 | 1 | 0 | 1 |
| 13 | Tests | 66 | 54 | 3 | 3 | 1 |
| | All | 469 | 155 | 45 | 14 | 36 |

</div>


(The command also counts 50 merges, not in the table, whose tasks closed before the themes map was made, so their
theme can't be read. The view leaves them out and says so in its footnote.)

**What "in hand" means, plainly.** Jeremy asked for features "being actively worked on". The view counts board
tasks, not the twenty large features in `ops/plans/app-features.json`, because tasks are the unit the dispatcher
hands out and the themes map places. "In hand" is the dispatcher's own measure, the work that is fenced off from the
other accounts. In this sample only 14 of the 45 are moving. The other 31 are held. [`ops/plans/themes.md`](../company/themes.html) (12-19)
found that fewer than half of main's record was started work waiting on a test run, a review or a merge; most of the
rest were planned batches that were reserved and never started. So the filled circle overstates active work. The tap details give the split.
If the Investors want the stricter measure, the filled circle can show "moving" only, but then 7 of the 14 themes
show nothing today. I recommend keeping "in hand" as the circle and "moving" in the details.

## What it's worth to the Investors

**The question it answers at a glance: is the company's work going where the Investors ranked it?** The theme order
(Jeremy's, 12-19) is meant to decide what each session takes. The view shows whether it does. In the sample:

- The top theme, Builder abilities, holds the most work in hand (9) and the most merges in a week (15). The order
  works there.
- Designer (rank 11) has 5 in hand, more than Phone widgets (rank 3, 3 in hand). Projects (rank 4) has none. But all
  5 of Designer's are held and none is moving; they look like the reserved #524 batches `themes.md` describes, while
  Phone widgets has 1 merging. The picture flags the gap, and the tap details tell a real rank mismatch from a
  reservation.
- 7 tasks in hand have no theme. "Unthemed" is the second-largest filled circle, which is a cue to finish the map.

**It is a faster form of facts the Investors already get.** The status table's per-theme rows reach the twice-daily
report (T-10491), and `dispatch.py themes` (T-10451) prints the full table on request. The view moves those facts from a fourteen-row table
to a picture on Home, which takes a few seconds to read instead of a minute. That matters most for the one comparison
above (rank against effort), which a table makes the reader work out.

**What it doesn't answer.** How big a task is (one task can be an hour or a week of work). Whether held work is stuck.
What finished today. **Tests is distorted:** 66 open, 54 of them at P0, mostly "fix the failed MacBook job" lines
filed by a script. T-10453 checks those against the latest runs and closes the green ones. Until then the Tests
circle looks bigger than the work it holds. I would show it in its place (last) and let the footnote say why it is
large, rather than hide it.

**Value, plainly:** medium to high for steering, low for day-to-day detail. It is worth building because it costs
little. It doesn't replace the report's table.

## Cost

- **To build: one session**, about the size of the queue-charts work (T-4110). A new "themes" part in Home's data,
  read from `dispatch.theme_table` and `main_hand_any` at build time. A third pane in `queue_charts.py` for the grid
  (B) or the bars (C). CSS: about 30 rules, plus 14 colour pairs for light and dark (A or B only). The switch script
  gains one button value and hides the time-span group. Tests cover the pane's HTML, empty and unread states ("not
  read", never 0, as the charts do), no-script stacking, and the colour contrast. Review by someone other than the
  builder, then Wrenna's 390 px and desktop check.
- **To run: no Claude usage.** One read per hourly build. The whole `dispatch.py themes` command took 9.4 s of wall
  time in my copy (1.6 s of CPU). The build takes 270 to 425 s today, so the read adds about 2.2 to 3.5 percent. The
  build can read the board once and share it if that matters.
- **Bytes:** option B's circles and words come to about 1.7 KB gzipped, measured on the mockup's own markup, which
  repeats the font name on every label. The built version uses classes, so it will be smaller. The home budget is
  60 KB transferred ([`ops/plans/site-v2.md`](../company/site-v2.html) section 5). C is smaller than B.

## Colour, contrast and access

- **The new colours (A and B).** Thirteen hues are made in OKLCH at one lightness and chroma per mode (light L 0.55 C
  0.13; dark L 0.76 C 0.12). Neighbours in the theme order never share a hue family. Each has a solid (the filled
  circle) and a tint (the open circle). "Unthemed" uses the site's grey. Checked by script, not by eye:
  `draw_theme_view.py --check` covers every solid against the panel (3:1), every solid against its own tint (3:1),
  and ink text on every tint (4.5:1). There are 0 failures. The closest pair is Builder screen's solid on its tint in
  light mode, at 3.60:1. C's blue bar on its grey bar passes too.
- **Colour never carries the meaning alone.** Thirteen hues can't be told apart reliably, especially by a colour-<span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span>
  reader. In B and C every cell or row carries its name and figures. In A the small circles depend on the key, which
  is one more reason it is not the recommendation.
- In the build, every cell is a button whose accessible name is its details line. There is no animation, so reduced
  motion needs no special case. The rank numbers (10 px) and the footnote (10.5 px) are drawn smaller than the rest;
  the build should set them at the site's small text size.

## Does any option need the Investors' approve?

**Yes, A and B.** `creative/approved.md` lists the site's colours as not yet approved, apart from the parts approved
as drawn. Item 6 (#170) lets work go ahead without approval only when it is drawn "in the same components and
colours". A colour per theme is a new set of thirteen colours, and a circle chart is a new component. Jeremy asked for
colour coding, which sets the brief but isn't an approval of a palette (C51). **The Investors' "approve" on #503,
naming the option, is what lets A or B be built.**

**C needs no approve.** It uses the site's accent and greys, and a bar like the usage bars already on Home.

## Recommendation

**B, on the Investors' approve.** It is the ask as Jeremy put it: a circle per theme, a colour per theme, and active
against slated in one mark. It also stays still between builds, so the theme order can be read in the layout. If the
Investors would rather not approve new site colours now, **C** answers the same question with the same data and
can be built straight away. B's colours can be added later. I don't recommend **A**: it looks the liveliest, but it
moves every hour and needs a key.

## For the Investors to decide

1. Which option: A, B or C (B and A need an approve for the colours and the circle chart).
2. What the filled circle counts: tasks in hand (recommended, with "moving" in the details), or moving only.
3. Tests: shown last with a note (recommended), or hidden until T-10453 has triaged its failed-job lines.

Files: [`pywidget/docs/design/site/theme-view.md`](theme-view.html) (this note), `pywidget/docs/design/site/draw_theme_view.py`, and
`pywidget/docs/design/site/frames/theme-{a,b,c}-*.{svg,png}`.
{% endraw %}

</div>
