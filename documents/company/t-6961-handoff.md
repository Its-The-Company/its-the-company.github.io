---
layout: "default"
title: "T-6961 handoff: the Invisible background"
section: "documents"
description: "Partial, research only. No code yet. Source: an Investor #325 c7372164600 (3:21 AM ET 12-03)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6961-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-6961-handoff.md</code></span></div><h1>T-6961 handoff: the Invisible background</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Partial, research only. No code yet. Source: an Investor #325 c7372164600 (3:21 AM ET 12-03).

## The two limits, checked against Apple's pages

1. **A widget can't learn where it sits on the Home Screen.** Apple's `TimelineProviderContext` page lists everything
   WidgetKit tells a widget about how it appears: its family (Small, Medium and so on), its size in points, the
   environments it might appear in, and whether it is a preview in the widget gallery. No place on the screen, no row,
   no column, no page. Saved 2026-12-08 2:36 PM ET:
   `research/inbound/apple/developer.apple.com/documentation_widgetkit_timelineprovidercontext.md-bdebc0a5.html`
   (https://developer.apple.com/documentation/widgetkit/timelineprovidercontext.md). Neither page read offers the
   wallpaper to an app; the line's own statement that no API gives it was not checked further this session.
2. **Tinted and Clear replace a widget's own look.** The Human Interface Guidelines' Widgets page (saved 2026-11-04,
   T-1443, `research/inbound/apple/developer.apple.com/design_human-interface-guidelines_widgets.md-d0d8b773.html`):
   "people choose from different appearances for widgets: light, dark, clear, and tinted"; "In a clear appearance,
   the system desaturates the widget and adds translucency, highlights, and the Liquid Glass material"; "In a tinted
   appearance, the system desaturates the widget and its content, then applies a person's selected tint color." So an
   Invisible background only lines up in the light and dark (full colour) appearances, and the app must say so.

One fetch this session asked for a page that isn't there (a guessed name for "preparing widgets for additional
contexts", 404); it was not retried under other names.

## Evan's example picture

`research/inbound/325/20261203T082137-IMG_7387.png`: 1179 by 2556 pixels (a 393 by 852 point iPhone at 3x), an
empty Home Screen page in edit mode (the jiggle mode's two buttons at the top, page dots, the Dock with four apps),
over a dark water wallpaper. It is the source the feature crops from. Whether an edit-mode screenshot draws the
wallpaper at the same scale and place as the ordinary Home Screen is not known; it is measured before a crop is
trusted.

## Edit-mode screenshot, measured (T-8102, Idris, 2026-12-10)

The wallpaper in an edit-mode screenshot is where it is at rest, at the same size: 0 apart at every point compared
(one sample a point at 3x), away from everything SpringBoard draws (95,276 of 351,348 points), in light and in dark
(dark drawn: the wallpaper itself 69.77 apart from light), with two screenshots at rest also 0 apart. The comparison's
self-check, wallpaper against wallpaper only, saw a 95 % copy as moved (9.37 light, 6.56 dark) and found it at 0.95
with no shift, and failed on the same screenshot with its wallpaper made plain. So either screenshot will do: an empty
page, at rest or in edit mode, in the look the widget will be seen in. Page: `documents/app/invisible-background.md`,
with its code-drawn diagram.

- **Where:** `HomeScreenEditModeUITests` (new, `pywidget/ios/UITests/`), run on the MacBook runner as
  `J-20261210-1541-land-chk-a5ab71-3-520252` at e470769305, on the runner's own Simulator (F19FF1A8, model iPhone19,2,
  402 x 874 pt, iOS 27.2), not the iPhone 17e the line names: the Mac mini's Simulator gate held every local run from
  10:57 AM to 1:05 PM and at 3:41 PM (`ops/metrics/xc_route.jsonl`), and the runner ignores a run's own destination while
  `ops/runner_options.json` is off. Lines: `ops/evidence/T-6961/`. No screenshots kept (the runner returns none).
- **The first runs' self-check did not hold** (Pernille's review of be78d32a32): its 95 % copy filled the screen's
  edge with black and carried the icons onto the wallpaper, so a screenshot with its wallpaper made plain passed it
  too (red run J-20261210-1558-land-chk-a5ab71-3-21ff2e: 12.06, found at 0.95). Fixed in e470769305. Those runs'
  reads stay in `t8102-wallpaper.jsonl`, marked superseded.
- **Dimming not measured:** the Simulator's iOS 27.2 Settings has no Wallpaper row, and Appearance and Home Screen &
  App Library have no dimming switch. A phone check for the TestFlight list (#422), with the wallpaper's motion.
- **Not measured on an empty page:** the run cut the icons out of a full first page.

## Left, in order

1. Measure the Home Screen grid per model and icon size (Small and Large icons): the top inset of row 1, the column
   and row <span title="A memo that proposes one idea to the Investors as the product. Only a B or better becomes one.">pitch</span>, the widget sizes, from Simulator screenshots with widgets placed at known places, per iPhone and
   iPad the Simulator has; a table in `pywidget/python/pywidget_builder` with its source run named per row.
2. The Builder's premade background "Invisible": pick a screenshot (Photos picker, kept in the app's container, never
   sent), choose the size, row and column; the widget draws the crop.
3. The app's warnings: a new wallpaper, a moved widget, Tinted or Clear, a dimmed dark wallpaper.
4. Seen on the iPhone 17e Simulator: a Small and a Large widget placed where the person said, light and dark; docs
   in `documents/app/builder-files.md`.

## Wallpaper limit, read (T-8099, Idris with Maren, 2026-12-13)

Read signed out, one page at a time, at least 5 s apart (the 10-26 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>), each saved under
`research/inbound/apple/developer.apple.com/` and listed in `research/inbound/apple/index.tsv`:

- `documentation_widgetkit.md` (WidgetKit's top page): its topics are widgets, Live Activities, controls, timelines,
  configuration and previews. Nothing hands an app or a widget the wallpaper.
- `documentation_widgetkit_widgetrenderingmode.md` and `.../widgetrenderingmode/accented.md`: fullColor, accented
  (two colour groups) and vibrant; a widget reads its mode from `.widgetRenderingMode`. It says how the system colours
  the widget, never what is behind it. Used: the widget draws its piece only in fullColor (TreeInvisibleGround).
- `creating-views-for-widgets-live-activities-and-watch-complications.md` and `widgets-and-complications-collection.md`:
  fonts, sizes, appearances; no wallpaper.
- With TimelineProviderContext (12-08; no place) and the PHPicker and PhotosPicker pages (12-10; the app sees only what
  the person picks), no iOS API gives the wallpaper or the widget's place. The person names the place and their
  screenshot is the source.

The day's <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> of 12 Apple pages was reached before "Preparing widgets for additional platforms, contexts, and
appearances" (its path from the collection page: `documentation/WidgetKit/Preparing-widgets-for-additional-contexts-and-appearances`);
read it next, one page.

## Round 3 (2026-12-13, branch builder-gaps/t6961)

Built: the Builder row and sheet (T-8106), the piece's rectangle (T-8105), the frame settled from SpringBoard's tree
in 135 earlier run logs (T-8100: 2 pt inside SpringBoard's frame), the pieces kept and drawn (T-8107), the warnings
(T-8108), the design settings (T-8103, catalog minor 36), the docs page's "How to set it up" and its diagram (T-8110).
Owed: T-8101 (one HomeScreenGridUITests run on a 393 x 852 Simulator: the MacBook runner can't target one), every
Simulator seen check, T-8109's UI test with a known wallpaper, and the widget's memory with a Large piece.
{% endraw %}

</div>
