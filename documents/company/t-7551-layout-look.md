---
layout: "default"
title: "T-7551: the layout look for the extra-large premade views"
section: "documents"
description: "For Idris&#x27;s build. It follows the Day progress pattern (T-7550, 940fca98a0): the same helpers, tokens, text styles and display face as each premade&#x27;s Small and Medium (approved items 2, 9 and 10 in creative/approved.md\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7551-layout-look.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 47 · Mon Dec 7</span><span><code>ops/plans/T-7551-layout-look.md</code></span></div><h1>T-7551: the layout look for the extra-large premade views</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
For Idris's build. It follows the Day progress pattern (T-7550, 940fca98a0): the same helpers, tokens, text
styles and display face as each premade's Small and Medium (approved items 2, 9 and 10 in creative/approved.md;
item 8 for the words). No new colour, type style, shape, symbol set or chip, so no <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span> card is needed. Sizes are from
documents/app/widget-sizes.md.

## Clocks cannot take these sizes yet (tested, not guessed)

Overlap clocks' whole timeline (22 entries, each carrying every family) measures **388,146 bytes**, 74.0% of the
524,288-byte tree <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>. test_premade_overlap TreeSize allows 75% (393,216), which leaves **5,070 bytes: about 230 per
entry**. Its Medium view alone is 9,754 bytes per entry (today's sample, four 44-byte names, night shifts). Two
extra-large views with four bars each would add roughly 2 x 10 KB x 22 = 440 KB and take it past the cap itself, not
just past the 75% share. Even a bare 300-byte view per size goes over the 75% share.

So clocks stays out of T-7551 for the same reason dice did. Getting it in would take one of these, each its own task:
shared subtrees across entries (T-0395, named in clocks.py's time-model note), a shorter one-minute horizon (a product
decision: the clock is right for fewer minutes after the app last ran), or a lighter Medium. Please put that on the
T-7551 card. The layout for when there is room is at the end, so nobody has to redo the design.

The other five are well inside their budgets. Their system views today are 1.9 to 6.1 KB each; countdown has the
most entries (8), so two views of about 7 KB each come to roughly 110 KB.

## One rule for all five

Each premade gets two blocks, used at both sizes:

- **lead**: the one number that matters, as on Small but larger: an eyebrow, a hero at **72 pt** (Day progress's
  size), one supporting line in `subheadline` S, and a stamp or bar where Small has one.
- **detail**: what the extra room is for (the list, the profile, the chart), with a `subheadline` semibold P title
  or an eyebrow on top.

- **Extra large portrait** (iPhone, 342 x 554, content 310 x 522):
  `VStack(lead, Spacer(), detail, alignment="leading", spacing=16).frame(max_width=INF, max_height=INF, alignment="leading")`.
- **Extra large** (iPad, 628 x 300, content 596 x 268 on the device, 683 x 306 on the design sheets):
  `HStack(lead.frame(width=240, alignment="leading").frame(max_height=INF, alignment="topLeading"),
  detail.frame(max_width=INF, max_height=INF, alignment="topLeading"), spacing=32)`. That leaves the detail 324 pt
  on the device and 411 on the sheet. Everything below is checked against the device's 324, the narrower one.
- The 16 pt margin is the family default, so add none. Notices (`k.notice`) already draw at any Home Screen size and
  don't change.
- The refresh circle sits top trailing in all five. The detail's first line is a short leading-aligned title, so
  `clear()` pads only that line. Don't put a stamp or any trailing text in the top line of either size; stamps go at
  the bottom of the lead.
- `hero()` shrinks to 0.6, which covers the long cases: "12,437 ft" and "123,456" stars at 72 pt in 240 pt.

## 1. Countdown: more events beside the next

**lead** ("Next up", the soonest event, `up[0]`, as on Medium): `eyebrow("Next up")`, `_name2(name)` (headline,
2 lines), `Spacer(min_length=8)`, the count `_count(nxt, nd, 72)`, or `_timer(now, at, 60)` within a day,
`label(_when(nxt, data), "subheadline", S)`, then Small's `ProgressView.timer(_start, _goal)`. Spacing 6.

**detail**: `eyebrow("Coming up")`, then **up to 6** rows for `up[1:7]` with a `Divider()` between them, VStack
spacing 8. Each row is Medium's row with the date added:
`sym(symbol, "subheadline", ACC).frame(width=18)`, the name (subheadline, scale 0.85, tail), `Spacer(min_length=4)`,
`label(k.day_month(_local(x, data), tz), "footnote", S)`, and the day count
`label(plural or "today", "footnote", P, "semibold").frame(width=64, alignment="trailing").layout_priority(1)`,
spacing 6. With a 16-character name the row is about 320 pt, so it fits 324 with the name scaled. With no other
events: `label("No other events.", "subheadline", S)` under the eyebrow.

Both sizes show 6 rows, with the eyebrow about 230 pt: 230 of 268 on the iPad, and in portrait 230 under a lead of
about 200.

Sample data: add three events after Lisbon (Dec 18) to `SAMPLES["countdown"]`, using the Page's symbols, e.g.
"Half marathon" (figure.walk) 2027-03-22, "Move house" (house.fill) 2027-04-30, "Mum's birthday" (star.fill)
2027-06-09. Small (pinned) and Medium (`up[:3]`) don't change. In the design file, put them in a new `LATER` list,
not in `EVENTS`: the design's Medium loops over all of `EVENTS`.

## 2. Distance: the saved places, each at Small's size

The Page allows **3 places** (`"max": 3`, and `_fill` keeps `saved[:3]`), and Medium already lists all three. "More
saved places" would mean raising that limit: the Page, catalog.json, premade-inputs.md s4.1 and the text-limit tests.
That's a settings change, not a layout one, and it's outside this hour. So the extra-large views show **the same three,
each drawn as Small's block**.

**place block** (one per place): `HStack(sym(symbol, "subheadline", ACC), label(name, "headline"), spacing=6)`,
`HStack(figure_hero(d, 56), unit(u), Spacer(), arrow(bearing, "title2"), alignment="lastTextBaseline", spacing=4)`
(`figure_hero` takes a size, 44 by default, keeping FLOOR 0.4), then
`label(word.capitalize() + " of you", "subheadline", S)`. Spacing 4; about 117 pt tall.

- **Portrait**: `eyebrow("Saved places")`, then the blocks with a `Divider()` between them (spacing 16), `Spacer()`,
  `stamp(at)`. About 470 of 522 pt.
- **iPad**: `eyebrow("Saved places")`, then
  `HStack(block, Divider(), block, Divider(), block, spacing=16)`, each block `.frame(max_width=INF, alignment="topLeading")`,
  then `Spacer()` and `stamp(at)`. Each column is about 177 pt, and "20,015 mi" shrinks within FLOOR. With one or two
  places, draw only those; they keep their thirds by sitting leading-aligned (one block plus `Spacer()`s).
- This premade doesn't use the lead/detail split.

## 3. Altitude: today's profile, wide

**lead**: Medium's left column, larger: `HStack(sym("mountain.2.fill", "subheadline", ACC), eyebrow("Altitude"))`,
`HStack(hero(now_v, 72), unit(u), lastTextBaseline, spacing=3)`, `label(acc + " · GPS", "subheadline", S)`,
`Spacer()`, `stamp(at)`. Spacing 4.

**detail**: `eyebrow("Today")`, the profile with its fill (`profile(vals)`), then
`label("High %d · low %d %s" % (max, min, u), "footnote", S)`. Spacing 8.
- iPad: profile `.frame(max_height=INF)`, about 324 x 215 on the device.
- Portrait: profile `.frame(height=220)`.
- Fewer than 2 readings: Medium's `label("The profile starts with the next reading.", "subheadline", S)` in its
  place.
- **The end dot**: `profile()` draws it as 0.05 x 0.12 of the box, so it would be about 16 x 23 pt here, an oval. Give
  `profile` a `dot=(w, h)` argument in box fractions (default stays 0.05, 0.12, so Small and Medium are unchanged) and
  pass an 8 pt dot for the measured box: iPad (0.025, 0.037), portrait (0.026, 0.036). It draws about 10 x 9 on the
  411 x 250 sheet, which is fine.
- Data: no change. Points are spaced by reading, as on Medium (the samples hold no times for an axis).

## 4. Storage: the 30-day chart

Data change (small): `read()` returns `"days": [(date, free_gb), ...]`, oldest first, today last. That is the
`readings` it already builds plus today's. Medium ignores it.

**lead**: `head()`, `free_hero(72)`, `label("%s GB used of %s GB", "subheadline", S)`, `Spacer()`,
`bar(used / total)`, `stamp(at)`. Spacing 6. Low space keeps WARN through `head()` and `free_hero`, as now.

**detail**: `label("Free space, last 30 days", "subheadline", P, "semibold")`, the chart, an axis row
`HStack(label("Sep 27", "caption", S), Spacer(), label("Today", "caption", S))` (the first slot's date, written
"%b %d" as Medium's change line), `Divider()`, and Medium's change row (`sym(icon, "caption2", S)` and its words,
subheadline here). Spacing 8.
- The chart is a line with 30 slots (today − 29 to today), the lowest free at the foot and the highest at the top,
  broken where a day has no reading. It is github's `spark()` copied into storage.py as `free_line(slots)`, because a
  Gallery copy can't import another premade. Stroke ACC (WARN when low), 2 pt. iPad `.frame(max_height=INF)`,
  portrait `.frame(height=200)`.
- No two neighbouring days: `label("No history yet.", "subheadline", S)` in its place.
- Sample: `SAMPLES["storage"]["days"]`: 30 days ending Oct 26, falling gently from 63.0 to 58.0, with Oct 19 = 61.6
  (WEEK_AGO) and one missed day so the break shows. The design gets the same list.

## 5. GitHub: the star history

**lead**: `label(owner + " /", "subheadline", S)`, `label(name, "headline").truncation_mode("middle")`, `Spacer()`,
`HStack(star.fill "title3" WARN, hero(stars, 72), spacing=6)`, a trend line from `trend()` in describe's words,
capitalised: `label("Up 92 stars in 29 days", "subheadline", S)` (left out when `trend()` is None), then `stamp`.
Spacing 4.

**detail**: `label("Stars, last 30 days", "subheadline", P, "semibold")`, `spark(history)`, the same axis row as
storage, `Divider()`, Medium's three `stat()` rows (open issues, forks, pushed), and `ci(ok)` when read. Spacing 6.
- Line frames: iPad `.frame(max_height=INF)`, which leaves the line about 324 x 115 on the device under the three
  stat rows and CI. Portrait uses `.frame(height=140)` and comes to about 490 of 522 pt. The stat rows are the same
  at both sizes.
- `spark()` None: `label("No star history yet.", "subheadline", S)` in its place.
- Sample: Medium would draw the line if `SAMPLES["github"]` had a history, and the design's Medium has none. So give
  the history only to the two extra-large families, through `sample(name, family)` as quote does: 30 slots rising
  from 1,192 to 1,284 with two empty days.

## New words (voice rule, item 8)

"Coming up", "No other events.", "Free space, last 30 days", "No history yet.", "Stars, last 30 days",
"No star history yet.", "High … · low …", "Up/Down N stars in N days" (describe's words), "Today" as an axis label.
All plain and in sentence case. Eyebrows are uppercased by `eyebrow()`.

## Clocks, for when there is room (not in T-7551)

**lead**: Medium's header (globe and `eyebrow(title(ov))`), the span at `title2` semibold, `starts(ov, "subheadline")`.
**detail**: Medium's rows with `NAME_W` 96, `TIME_W` 72, bars 18 pt tall, row spacing 10, and `axis()` with its
padding from the new widths. Portrait: the same rows in a VStack under the lead. iPad: beside it. Build it only after
the byte question above is settled.

## Build order and checks

1. One file at a time: the product view, the same view in pywidget/docs/design/widgets/premade.py (add the two
   families to its `W(...)` row), the sample data, then test_premade_design.
2. Rerun premade.py, make_premade_trees.py, premade_catalog.py and make_tour_fixtures.py once at the end.
3. test_premade_refresh renders each size at all four corners. A failure there means a top line reaches the circle;
   shorten the line rather than adding padding.
4. Docs: one code-drawn wireframe (plain rectangles and words, like day_progress_xl_svg.py) of the ten views, with
   its `--check`.
5. No generated images anywhere. The ops/evidence/ shots are Simulator captures.
{% endraw %}

</div>
