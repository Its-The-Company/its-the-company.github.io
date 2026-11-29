---
layout: "default"
title: "UI review: Gallery and Settings, placed by use (T-6068)"
section: "documents"
description: "Where to see it: the look picker at /app/looks/, screens Gallery and Settings, in every look, light and dark. The files are pywidget/docs/design/new-look/html/&lt;look&gt;-&lt;mode&gt;-gallery.html and ...-settings.html, drawn by\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/gallery-settings.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 38 · Sat Nov 28</span><span><code>pywidget/docs/design/ui-review/gallery-settings.md</code></span></div><h1>UI review: Gallery and Settings, placed by use (T-6068)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-11-28. Part of the UI/UX investigation an Investor asked for on #325 (c7249905259, 10:12 PM ET, and
c7249946177, 10:16 PM: add the findings to the look picker's mock-ups). **Proposals only.** Paper and Studio stay the
app's look (`creative/approved.md` item 9), and nothing here changes the app.

**Where to see it:** the look picker at `/app/looks/`, screens Gallery and Settings, in every look, light and dark.
The files are `pywidget/docs/design/new-look/html/<look>-<mode>-gallery.html` and `...-settings.html`, drawn by
`gallery(look, review=True)` and `settings(look, review=True)` in `screens.py`. The earlier drawing is kept: the PNG
frames of the four directions (`swiss/`, `risograph/`, `blueprint/`, `watercolor/`) still come out byte for byte the
same, so the record of what the Investors chose from stands, and `REVIEW` in `screens.py` is what sends the live
HTML to the reviewed drawing.

The rule I placed by (an Investor): what people do most is largest and nearest the thumb; what they rarely do sits
behind a smaller control, farther away. On a phone the near zone is the lower two thirds; the far corner is top right.

**The five changes most worth making, across both screens:**

1. Settings gets a "Your widgets" group, first, each row opening that premade's settings Page. Changing a widget's
   own settings is what people come back for, and the Settings tab has no way there today.
2. The Gallery's tiles move up under the title; the search field and the four-way filter leave the top of the screen.
3. The Gallery's drawing mode (Full colour, Accented, Vibrant), the app's most prominent and least used control, goes
   behind a small "..." menu, top right.
4. A paid tile says "Pro" beside its name and its button says "See Pro": the cost is known before the tap.
5. Restore purchase stays a full row directly under the Pro row in every look, with "One purchase, no subscription."
   under the group.

In numbers: the first tile's top goes from 276 pt to 186 pt; the first section's header from 248 pt to 160 pt; the Gallery loses two full-width controls (38 pt and 34 pt) above the fold and
gains the next section's header and 46 pt of its tiles; Settings' Pro row sits at 287 pt instead of 150 pt, still in
the first screen, and its Restore row directly under it as before.

## 1. Gallery

### What a person does there, most to least

1. **Look at the widgets.** Every visit. In the app today a tile is one big live preview with a size pager
   (`app-guide-shots/gallery-shelf-light.png`).
2. **Get one** (a copy goes to Projects and the Home Screen). A few times, early on.
3. **Open a premade's settings Page** (Countdown's events, Sky's place): in the app, through the tile's sheet.
4. **Change the drawing mode** (Full colour, Accented, Vibrant): rarely, if ever; yet in the app it is the first
   control under the title, full width.
5. **Search:** rarely; the catalog is small (the mock-up says 12 widgets).
6. **Filter** (All, Widgets, Starters, Parts, in the mock-up): rarely; the sections already do this.

### Before (the mock-up as drawn)

Title, a full-width search field, a four-way segmented filter, then the first section's header at 248 pt and the 2 x 2
tiles from 276 pt, ending exactly at the tab bar. Each tile has a 30 pt pill: Get, or "Make it mine" on the Pro tile.
Nothing shows that Starters and Parts exist below, except the filter.

### After

- **The tiles start at 186 pt** (90 pt higher): the first four widgets fill the screen, and the thing people come
  for is the largest thing on it. The whole tile opens the widget; Get stays its one button.
- **Search and the drawing mode are two small round controls, top right** (the nav bar's row, where Projects' Select
  sits). The mode goes behind the "..." menu. Rare things, far corner.
- **The segmented filter is gone.** Under the first four tiles, the next section ("Starters, See all 5") and the
  top 46 pt of its tiles show before the tab bar: a person sees there is more and scrolls. The header and tiles
  disappear under the floating bar as a list does.
- **Get stays 30 pt tall.** I tried 34 pt: in the wider fonts (Space Grotesk, Source Serif 4) the pill's top sat
  under the caption's second line, and the options suite caught it (1.00:1, four screens). Apple's minimum touch
  target is 44 x 44 pt; that is for the app's tap area (the tile's padding around the pill counts), not the drawing.
- **The Pro tile is honest before the tap:** a "Pro" chip beside its name, and its button says where it leads,
  "See Pro", not "Make it mine", which promises a copy and opens a price. No hidden cost.

### Ranked changes (most worth doing first)

1. Tiles up, filter and search field out of the way (the biggest gain in space and clarity).
2. The drawing mode behind a menu, not the top control. In the app today it is the most prominent control on the
   Gallery and the least used.
3. The "Pro" chip and "See Pro" on paid tiles.
4. The next section peeking under the first (a scroll cue the mock-up lacked).
5. A 44 pt tap area for Get in the app.

### What I did not change, and why

- The 2 x 2 grid stays, though the app today shows one big live preview per premade with a size pager. Which is right
  depends on the catalog's size at 1.0 (four premades: one big preview each; twelve: a grid). That is a product call,
  not a placement one; I note it for Maren.
- Words and sample data are Maren's, except "See Pro" and the two Starters ("Event countdown", "Local weather",
  invented as placeholders).

## 2. Settings, with Pro and a premade's Page

### What a person does there, most to least

1. **Change a widget's own settings** (Countdown's events, Weather's place): the thing a person comes back to the app
   for. Today it is reached only through the Gallery's sheet (`gallery-premade-countdown-light.png`: the Events
   row) or a project's Page; the Settings tab, where people look for "settings", has no way there.
2. **Pro:** see whether it is bought, and buy it (once), and **Restore** it on a new iPhone (once, but it must be
   easy to find: consumer protection).
3. **Editor theme** (`EditorThemePicker`) and **Packages** (install from file): now and then.
4. **The tour again, Support:** rarely.
5. **Privacy Policy, Terms of Use, Acknowledgements:** almost never, but they must be there.

### Before (the mock-up as drawn; the app is the same order)

Pro group first (PyWidget Pro: Not purchased; Restore purchase), then Editor (theme), Help (tour, Support), About
(Privacy, Terms, Acknowledgements), the version line. The app adds Python (Packages) between Help and About.

### After

- **A "Your widgets" group first:** one row per premade you have got, each opening that premade's Page (the Page
  screen in the picker, Maren's, is what it opens; from Settings its back button would read Settings, not Projects).
  The value shows what the Page holds ("2 events", "Home"). This is the one structural proposal here and needs a
  design decision before any app work; it is not in the app today.
- **Pro second, unchanged in form:** the Pro row with its state, and **Restore purchase as a full row directly under
  it**, in the accent colour, not demoted to the Pro screen alone. A footer under the group says the terms in six
  words: "One purchase, no subscription." No price on the row (the price is the App Store's and is shown on the Pro
  screen beside the button), no badge, nothing that counts down.
- **Editor theme and Packages share one Editor group** (both are about the writing side; one header fewer).
- **Help, then About.** The legal rows are the least used and sit under the fold: the About header and the first row
  show before the tab bar, so a person knows they are there.

### The Pro screen (as built: `pro-offer-light.png`), checked against the same rule

The Unlock button with its price sits at the bottom, nearest the thumb; "One-time purchase through the App Store" under
it; Restore purchase and Terms of Use beside each other under that; "Always free" lists what costs nothing. Nothing is
hidden and nothing is urgent. I propose no change to it. The only thing I would watch: the headline promise ("Make
widgets like these your own") must stay true to what Pro unlocks at 1.0.

### Ranked changes

1. "Your widgets" in Settings, each row opening the premade's Page (the missing route).
2. Restore purchase kept as a full row under Pro, in every look (a check as much as a change: the mock-ups already
   do this; keep it when the groups are reordered).
3. The six-word footer under Pro.
4. Editor theme and Packages in one group.
5. About last, under the fold, with its header peeking.

## 3. Checks

- Every run of text in both screens, all three looks, light and dark: 390 runs, 50 colour pairs, none under 4.5:1
  on the real pixels (`kit.render` and `kit.report` on the twelve review frames; the lowest 4.92:1, Swiss light's
  "Pro" chip, the same pair as its light pill).
- One fix while drawing: Risograph's header halftone sat behind "See all 12" once the section moved up (accent on
  accent, 1.00:1). The Gallery's header window is now 150 pt tall and ends above the first section.
- A list's content is clipped where the tab bar begins (`scroller`), because the contrast check measures every run
  against the pixels behind it, bar included, and in the app the bar covers what scrolls under it.
- Tests: `tests/new_look_html_test.py`, `tests/new_look_options_test.py`, `tests/site_look_picker_test.py` all pass
  on the merged branch (tip 35cbb7e17f). Odalys ran them one at a time on 11-29: PASS 431 FAIL 0 (1:27 to 1:30 AM ET),
  PASS 264 FAIL 0 (1:42 AM), and all passed (1:47 AM; that suite prints no count). Results in the [README](ui-review-readme.html).

## 4. Open

- Whether the Gallery at 1.0 is a grid or a <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> of big previews (section 1).
- Whether "Your widgets" lists what is on the Home Screen, what was got, or both; and what it shows before anything
  is got (an empty group should not be drawn; the row-less state needs words).
- Maren owns the picker's screen list and the Page; both proposals reach into screens that are hers.
{% endraw %}

</div>
