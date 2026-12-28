---
layout: "default"
title: "The searchable Gallery: search, filters, badges and the designer&#x27;s picker (T-8774)"
section: "documents"
description: "What changes. The Gallery today is one long list of 20 premades, each running a live preview. Evan expects thousands of widgets and Pages, from PyWidget and, later in 1.0, from the people who use it. So the Gallery\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/gallery-search.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 53 · Sun Dec 13</span><span><code>pywidget/docs/design/gallery-search.md</code></span></div><h1>The searchable Gallery: search, filters, badges and the designer's picker (T-8774)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-13, from about 6:10 PM ET, with Wrenna named on the line. Asked by Evan (an Investor, #503
c7681845644), 5:39 PM ET 12-13);
his answers to the plan's questions are
c7682079976) (5:55 PM ET,
recorded in `log/rulings.md`, 2026-12-13 5:55 PM). The plan is `ops/plans/gallery-and-designer.md` (the Operator, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>
a3; on that lane's branch, not on main yet). Jeremy ruled at 6:01 PM ET (`log/rulings.md`, 2026-12-13 6:01 PM) that
mockups and a full plan come first and **nothing is built until the Investors approve them on #503**. This page is
that design. No app code changes with it.

## In two minutes

**What changes.** The Gallery today is one long list of 20 premades, each running a live preview. Evan expects
thousands of widgets and Pages, from PyWidget and, later in 1.0, from the people who use it. So the Gallery becomes
**search first**: one search field at the top, results as you type, and filters for **category** and **colour**.

**What you see.**

- **The front** (frame 01): the search field, the large title, a row of chips (Filters, then the categories; Premades
  only joins them once community items exist), and the tiles, two to a row on iPhone. **Premades come first and carry a
  Premade badge.** (First in a search only while the new Gallery's switch is off; see Order in section 1.) A widget that also has a **Page** carries a Page badge. Each tile shows a stored picture of the
  widget; the live preview runs only for the item you open.
- **Typing** (frame 02): results update with each letter. Each result says why it matched ("matches “time zones”"),
  and a category whose name matches is offered first.
- **Filters** (frame 03): **Category** (one at a time), **Theme** (the colours every picture is drawn in, ready for
  the whole-screen themes of T-8699), **Colour** (a widget's own colours), and the **Premades only** switch. While
  the Gallery holds only premades, Colour and Premades only stay hidden, because neither can change a result yet
  (questions 3 and 4); every frame that draws them says so under its title. Free or Pro is left out until Pro is
  scoped, as Evan said.
- **A community item** (frame 06) is drawn but not live: it shows its maker's name ("By Ana"), and its menu holds
  **Report** and **Block**. Nothing community works until T-8778 plans it.
- **The designer's picker** (frame 07): the Home Screen Designer's Add opens this same Gallery, headed for the place
  you tapped. "Fits here" is on, so you see only widgets that fit. Choosing one shows **its own Small, Medium and
  Large**; you pick one and it is placed.

**Behind it.** Each item carries a small set of **search facts** (category, colours, sizes, has a Page, premade or
community, maker, keywords) in one format for premades and community items alike (section 9). The app keeps an
index of them, draws the grid lazily, scrolls over stored pictures and runs Python only for the open item, so the
Gallery stays fast with thousands of items (section 10).

**What I recommend.** Approve the frames and the format, and the three build lines at the end: T-8775 (the facts on
every premade, with a host test), T-8776 (search and filter), T-8777 (the picker). Six questions for you are near
the end; each has a recommendation, so a plain "approve" takes them all.

## The frames

Ten SVGs in `gallery-search/`, each with its screens in light above and dark below, written by
`gallery-search/draw.py` as geometry and text (no generated image, no outside asset, no SF Symbol file: every symbol
is a stand-in path; the build uses SF Symbols). `python3 -I pywidget/docs/design/gallery-search/draw.py --check`
holds every text run to 4.5:1 on every colour it sits on (3:1 for large text), and flags the words in buttons, chips,
tiles and rows that are wider than the room given them (an estimate: an
SVG can't measure text).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The frames, scrolls sideways" data-n="1" style="--tw:835px" markdown="1">

| # | Screen | iPhone 17e | iPad (11-inch, landscape) |
|---|---|---|---|
| 01 | The front, and the front while pictures are still being made | 01-front-iphone.svg | 08-ipad.svg |
| 02 | Typing a search, with results; after Search | 02-search-iphone.svg | (the same field, across the bar of 08) |
| 03 | The filters; two filters on; a filter that finds nothing | 03-filters-iphone.svg | (the filter column of 08) |
| 04 | No results; an empty Gallery | 04-states-iphone.svg | |
| 05 | An item's detail with its badges: a premade, a Pro premade | 05-detail-iphone.svg | 08-ipad.svg, right |
| 06 | A community item, drawn but not live: results, detail, Report | 06-community-iphone.svg | |
| 07 | The picker the designer opens; choosing a size | 07-picker-iphone.svg | 09-picker-ipad.svg |
| 10 | Large text (AX3) and VoiceOver | 10-access-iphone.svg | |

</div>




**What is inside the approved look, and what is DRAFT.** The interface is the Swiss set, the app's approved look for
now (`creative/approved.md` item 10), drawn with the same colours and parts as the Projects redraw
(`projects-page/draw.py`): the kicker bar and 52 pt title, the search field, chips, Swiss cards with the 3 pt rule,
section heads. The widgets in the tiles are premades in their own approved look, Paper in light and Studio's greys in
dark (item 9; `themes.json` `paper_studio`). The new words follow the approved voice (item 8). Three things are
**DRAFT for the Investors' look**, because nothing approved covers them: the ten colour swatches of the Colour
filter; the theme "Waves red", which stands for a theme a person made (T-8699's example, in T-8635's red); and the
community items' own colours (Big clock's orange), which stand for people's content. The Premade badge is built
from approved parts (the accent and a system seal symbol), so I don't count it as new identity, but say so if you do.
(All three were then approved "for now" on #524, `creative/approved.md` item 11; this paragraph keeps the words the
Investors read.)

## What exists today, and what it decides


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What exists today, and what it decides, scrolls sideways" style="--tw:960px" markdown="1">

| What | Where | What it decides |
|---|---|---|
| The Gallery is one tile per row on iPhone and two columns on iPad, laid out in plain stacks, not a lazy grid: in a `LazyVGrid` the sixth and seventh tiles were never in the accessibility tree on the iPhone 17e, so VoiceOver and the UI tests could not reach them | `ios/App/Gallery/GalleryView.swift`, `GalleryPager.swift` (`GalleryLayout.rows`, T-5895) | Thousands of items need a lazy grid, so T-8776 must prove VoiceOver and a UI test reach tiles past the first screen (section 8) |
| Every tile runs its own live preview through the bridge, tiles on screen first, with automatic retries | `GalleryPreview.swift` (`GalleryModel.runShelf`, `shown`, T-6677) | Fine for 20, impossible for thousands; tiles move to stored pictures and only the open item runs (section 10) |
| The mode switch (Full colour, Accented, Vibrant) sits under the title on iPhone and on the title's line on iPad | `GalleryView.swift` `modeSwitch` (spec 9.2) | It moves into Filters as "Pictures as", so search can be first |
| The catalog is one file per premade, 20 premades, written by a tool; each entry has `id`, `name`, `caption`, `uses`, `families`, `empty_case`, `trees`, `settings`, `stale_after_seconds`; the tool keeps a hand-set `order` | `widgets/premade/catalog/`, `CATALOG.md`, `tools/premade_catalog.py` | No category, colour or keyword exists yet; the facts are added the way `order` is kept (section 9) |
| The app decodes only the keys it knows; Swift's decoder ignores others | `GalleryEntry` in `GalleryPreview.swift` | A new `gallery` member can be added to the catalog without breaking today's app |
| If the catalog can't be read, the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> is empty: the title, the mode switch and the Layouts shelf draw, with no premade and no word about why | `GalleryEntry.shelf` returns `[]`; `GalleryView.swift` body | The empty state (frame 04) says what happened instead |
| Every premade draws only the theme's colours (semantic tokens or the widget card), held by a test | `tests/widgets/test_premade_theme.py` (T-4681) | Every premade "takes your theme" today; none has colours of its own |
| No premade has a real Page (a `page` output, T-7026); their settings forms are settings, not Pages | `documents/app/pages.md`; `catalog/*.json` | Every premade's `has_page` is false today; the Page badge appears first on community items or new premades |
| The Layouts shelf (ready-made Home Screens, with Get) sits under the premades | `GalleryLayoutsShelf.swift` (T-7491) | Kept on the front, under the results, when nothing is typed |
| The AI button sits at the right of the Gallery's bar, and the app-wide AI session searches the Gallery with `search_gallery` (every word in the name, id, caption or uses) | [`builder-code-and-parts.md`](builder-code-and-parts.html) Part B frame 09; `ios/App/AIEdit/AIEditAppChanges.swift` | One search serves people and the AI (T-8776 makes `search_gallery` use the new index); no results offers Make one with AI |
| The designer's first drawing listed the Gallery's widgets as rows in its Add sheet, grouped as on the Gallery, with no search (since redrawn: Add asks Widget or App, and Widget opens a picker) | [`home-screen-designer.md`](home-screen-designer.html), frames 01 to 04 | What Evan disliked; T-8777 makes this Gallery that picker, in place of T-8657's stand-in |
| <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">Rulings</span> that shape community items (all 11-14 unless dated): shared items carry text and Apple's system symbols only, at first (#277 A); no likes, comments or feeds, terms 13 or over, an age check before the live shelf (#293 A); no server and no account in 1.0, Sign in with Apple only to publish at the live shelf (#288 A); who owns the reports address is decided later, and the live shelf can't open until it is (#292 B); the live shelf comes only if Apple's written answer allows it (#274 A, #275 A); other people's code gets less reach and is shown before it first runs (#284 A). #503 Q2 B (12-13 5:55 PM) moved community widgets and Pages into 1.0 | `log/rulings.md` | Pictures of community items are drawn on the phone from their data, never downloaded images; community order is never by popularity. Q2 B moved the timing; whether it <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> #288 A, #292 B and the #275 condition for 1.0 is the Investors' to say, through T-8778 |

</div>


## 1. Search first (frames 01, 02)



- **One search field**, the system's (`.searchable`), at the top of the front, in the bar's drawer above the large
  title, as on Projects: "Search widgets and Pages". The AI button stays at the right of the bar. (Drawn under the
  title when #524 approved this page; moved to match the build, see "After the build" below.)
- **Results as you type.** Each letter runs the search again; there is no Search button to wait for. While the
  keyboard is up, results are rows (more fit above the keyboard); after Search, or when the keyboard goes, they are
  tiles.
- **What it searches:** the name, the keywords, the category's name, the caption ("What it shows") and the maker's
  name. Matching ignores case and accents ("tromso" finds "Tromsø"), with Projects' own fold
  (`ProjectListFilter.fold`), and a word matches the start of a word ("tim" finds "time zones").
- **Why it matched**, under each result: "matches “time zones”", or "matches the name" (the matched letters
  underlined, as on Projects). A person can see why something odd turned up.
- **Order:** premades always before community items (Evan's answer), while the new Gallery's switch is off. With the
  switch on, the best match comes first, whoever made it, and ours come first only when two match equally well (T-13570;
  gallery.md has both orders). With it off, within each: a match in the name, then a keyword
  holding the typed word as a whole word ("time" in "time left"), then a keyword with a word that starts with it ("time"
  in "train times"), then the category's name, then the caption; ties keep the catalog's order for premades (the
  bundled list's order, which the tool sets from `order`) and go by name for community items. Never by popularity:
  there are no likes, and Get counts are not used (#293 A). So "time" gives Countdown ("time left"), Day progress
  ("time"), Overlap clocks ("time zones"), Site status ("response time") and Day phases ("train times"), as frame 02
  draws them.
- **A category whose name matches** is offered first, as a row that opens that category ("Time and dates · Category ·
  4 widgets").
- **The result count is spoken** to VoiceOver as it changes ("5 results"), after a short pause in typing.

## 2. Filters (frame 03)



Frame 03 draws the Colour row and Premades only as they will be once community items are in the Gallery. With
premades only, both stay hidden (questions 3 and 4), and the sheet shows Category, Theme and Pictures as. The same
holds wherever another frame draws the Premades only chip (01, 02, 04, 07, 08, 09, 10) or the Colour row (08): each
says so under its title.

- **Where they live.** On iPhone, a chip row under the large title: **Filters** (opens the sheet, and counts the
  filters on), **Premades only** (once community items exist), then **All** and each category. On iPad, the filters are
  a column at the left, always open (frame 08). Every filter that is on shows as a chip, so nothing filters out of
  sight.
- **Category**, one at a time, with its count. A widget can sit in two categories (Day phases is in Places and
  travel, and in Time and dates); it then counts in both. The list is in section 9.
- **Theme.** "Any" (each widget as it was made: Paper and Studio's greys for the premades), "Paper", and any theme the
  person has. Picking one **draws every picture in it** and keeps only the widgets that can be drawn in it: those
  that take a theme's colours, and those with a version made for that theme (T-8699's "Made for"). This is where
  the colour scheme meets several themes: a premade has no fixed colour scheme, it has whatever theme you choose.
  Until T-8712 builds theme files, the list is Any and Paper.
- **Colour.** Ten hue swatches, each with its name (never colour alone). They find widgets by **their own
  colours**, the colours a widget fixes for itself, worked out from its drawing (section 9), not typed by its maker.
  Widgets that take your theme have no colours of their own, so a swatch never finds them; frame 03's third screen
  says so in words and offers a theme. With premades only, no swatch finds anything today, so **the Colour row shows
  only once the Gallery holds an item with its own colours** (question 3).
- **Premades only**, a switch (Evan's answer). In the chip row it toggles; in the sheet it is a switch row.
- **Pictures as**: Full colour, Accented, Vibrant (today's mode switch, moved here).
- **Left out:** Free or Pro, until Pro is scoped (Evan's answer). A "has a Page" filter: a Page doesn't change how a
  widget looks on the Home Screen, so the picker doesn't filter on it, and the badge is enough on the front. Size, on
  the front: the picker's "Fits here" covers the case that matters.

## 3. Badges (frames 01, 05, 06)

- **Premade**: the accent seal with the word "Premade", on every premade's tile, row and detail. The detail adds "By
  PyWidget". Premades come first in every list; with the new Gallery's switch on, a search puts the best match
  first instead.
- **Page**: a page mark with the word "Page", on a widget that also has a Page (a `page` output). Its detail says
  "Has a Page: Yes". The picker shows the badge but never filters by it (Evan's answer).
- **Pro**: today's filled Pro tag stays on a Pro premade (Habit tracker), beside Premade.
- A community item has no badge; its line says its maker: "By Ana".
- Each badge is part of the tile's VoiceOver label ("Premade", "Has a Page"), not an image read alone.

## 4. States (frames 01, 03, 04)



- **Loading** (frame 01, right). Premades are inside PyWidget, so their names show at once. A picture not made yet
  shows a spinner in its place, never a blank. Community items, later, load from the network under their own heading,
  "Getting community widgets…", and the premades never wait for them.
- **No results** for a search: what was searched, a word to try that does find something, **Make one with AI** (it
  opens the app-wide AI session with the words typed, AI Everywhere's way), and Clear search. When filters are on, the
  second button is "Clear filters (2)".
- **No results for a filter** (frame 03, right): says why in words ("Premades take your theme's colours, so none has
  a red of its own") and offers the fix.
- **Empty**: the Gallery's list couldn't be read. Today it shows the title and the Layouts shelf with no premade and no
  reason; it will say so, with Try again. It is a fault, since the premades ship inside PyWidget.

## 5. The detail (frame 05)



- The sheet keeps today's parts (`GalleryDetailView`): the name, the live preview on your data (the one Python run on
  this screen), the sizes it draws, What it shows, Uses, **Get** and **Add widget** (`pro:e.add`), and for a Pro
  premade today's "Free: the widget and its settings. Pro adds: its code and the Builder." One change: Get moves from
  the top of the sheet to the foot, beside Add widget, so the two actions sit together.
- New: the badges and the maker under the name; three fact rows: **Category** (a link that filters by it),
  **Colours** ("Takes your theme", or "Its own: orange"), **Has a Page**; and **More** (…), which for a community item
  holds Report and Block.
- Permission and offline states (Allow Location, Sample data, Try again) move from the tile to the detail's preview,
  because tiles no longer run.

## 6. A community item, drawn but not live (frame 06)



- **Nothing in this frame works yet.** The Gallery holds premades only until the submission system exists (Evan's
  answer); T-8778 plans it, with App Review 1.2 (filter, report, block, a contact), the age check (#293 A) and the
  licence a submission is given under. Report, Block and their words here are drafts for T-8778 to settle.
- Community items show **under their own heading, "From the community", after the premades**, each with "By" and the
  maker's name. Nothing else marks them.
- A community item carries **text and Apple's system symbols only** (#277 A). Its tile picture is drawn on the phone
  from its data, like every other tile; no picture is downloaded from a stranger, so no picture needs moderating.
- **Report** opens a sheet with the eight fixed reasons of community-gallery.md 11.1 (T-8778's list, drawn in its
  order) and Send Report; "Reports go to PyWidget. Ana isn't told who sent one."
  **Block Ana** hides her items from that person. **More by Ana** searches by maker.
- The names Sam and Ana are made-up examples.

## 7. The picker the designer opens (frame 07; T-8777)



- **The same Gallery view**, with a head of its own: Cancel, "Add a widget", and the place that was tapped ("Page 1,
  row 3, place 1"). Filters, the categories, the badges and the tiles are the Gallery's, so nothing new is learned.
  Three things differ, each because of where it opens:
  - The field says **"Search widgets"**, not "Search widgets and Pages", because Page-only items are hidden here (a
    Page can't go on the Home Screen).
  - The chips have **Fits here** where the front has **All**, taking its role, not its place: it comes first, before Premades only and the categories. Fits here is the picker's starting filter, and on the narrower
    sheet it keeps the first categories in view. Tapping a chosen category again clears it, as All would.
  - The tiles keep **the Gallery's own order** (the catalog's order, section 1), among the widgets that fit; the
    picker moves nothing to the front. Frame 07 draws Countdown, Sky, Steps and floors, Distance to a saved place,
    Altitude and Habit tracker first, as the catalog has them; Next 24 hours, chosen in the second screen, is reached
    by scrolling or by typing.
- **Fits here** is on when it opens: it keeps only widgets with a size that fits the free room at that place, and
  each tile says which ("Small, Medium fit here"). It can be turned off to browse everything; a widget that doesn't
  fit then offers the next place where it does. Page-only items never show in the picker: a Page can't go on the Home
  Screen.
- **Theme follows the page.** When the page has a theme (T-8699), the picker's Theme starts on it, so every picture
  shows how the widget will look there.
- **Choosing a widget picks its size from the widget's own previews**: its Small, Medium and Large, drawn as they
  will look, the one that fits best already chosen. A size that doesn't fit says why ("Too tall here: apps fill rows 5
  and 6") and offers **Place on page 2**. **Place Medium** places it on the tapped place, does the Gallery's Get once
  (a second copy is never made by accident, `gallery-get.md`), and the designer shows its card with Undo. The size can
  be changed later by dragging a corner (T-8658).
- On iPad the picker fills the designer's side panel, with the page and the ringed place still in view (frame 09).
- The designer's other sources (Your widgets, Apps, the Widget or App choice and the placeholder app box) are T-8657's
  and T-8652's; this picker is only its Gallery part. `draw.py`'s `picker_body()` and `size_body()` draw it into any
  box, so T-8652's frames show this same picker.



## 8. iPhone, iPad and access (frames 08, 10)



- **iPhone**: two tiles a row, each two of Swiss's four columns (174 pt on the iPhone 17e, [`swiss-tokens.md`](swiss-tokens.html) 5).
  Today's single column of full-width tiles was right for 20 items; two a row shows twice as many per screen.
- **iPad**: the search field across the bar, above the filters and the tiles, as on Projects; the filters as a
  column at the left (300 pt), always open; the tiles in four columns; the detail as a centred sheet. Frame 08's
  column draws Premades only and the Colour row as they will be once community items, and items with their own
  colours, exist (questions 3 and 4); until then the column holds Category and Theme.
- **Dynamic Type** (frame 10, left): at the accessibility sizes, one tile a row; the chips fold into a "Filters" button
  that says what is on ("Filters: none") and, once community items exist, a Premades only switch row; names wrap and are
  never cut; badges grow with the text.
- **VoiceOver** (frame 10, right): each tile is one element, "Sky, Small widget. Premade. Weather and sky.", with
  actions Get and Add widget, as today's tile is one element with actions (`GalleryVoice`). Chips are buttons
  that say whether they are on. The result count is spoken as it changes. Every drag in the picker has a button.
- **The lazy grid and VoiceOver.** T-5895 removed a `LazyVGrid` because tiles past the first screen were missing from
  the accessibility tree on the iPhone 17e. Thousands of tiles can't be plain stacks. So T-8776 uses plain stacks up to
  60 results (every result in the tree, as today) and a lazy stack of rows above that, and its UI test must scroll to
  and activate the 30th tile of a long list, with VoiceOver's own scrolling checked on the Simulator. If the lazy rows
  still drop elements, the fallback is pages of 60 with "Show more", which keeps every shown tile in the tree.



## 9. The search facts, as a format

One shape, `pywidget.gallery-facts` version 1, for every item. In a premade's catalog file it is the member
`gallery`; in a community item's record (T-8778) it is the same object. The app reads both the same way.

```json
"gallery": {
  "facts": 1,
  "categories": ["weather"],
  "keywords": ["forecast", "rain", "temperature", "umbrella", "hourly"],
  "colours": {"follows_theme": true, "own": [], "made_for": []},
  "sizes": ["small", "medium", "large", "lock_screen"],
  "has_widget": true,
  "has_page": false,
  "source": "premade",
  "maker": {"id": "pywidget", "name": "PyWidget"}
}
```


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 9. The search facts, as a format, scrolls sideways" style="--tw:811px" markdown="1">

| Field | Allowed values | Written by |
|---|---|---|
| `facts` | `1` (the format's version; a reader refuses a higher one for that item and keeps the rest of the shelf) | the tool |
| `categories` | 1 or 2 ids from the category table, no repeat; the first is the item's main one | by hand; T-8775 extends the tool's `orders()`, `place()` and `write()`, which today keep only `order`, to keep it, and refuses a premade with none |
| `keywords` | 3 to 12 strings; lowercase; 1 to 3 words each, at most 24 characters; letters, digits, spaces and hyphens; no repeats; none equal to the name; English in version 1 | by hand, kept and checked as `categories` is |
| `colours.follows_theme` | `true` when every colour in the item's drawing is a theme colour (a semantic token or the widget card), else `false`; true exactly when `own` is empty | worked out from the sample drawing |
| `colours.own` | hue ids from the hue table, in the table's order, no repeats: every fixed colour in the sample drawing (fills, strokes and text), put in its hue family; `grey` only when there is no other hue | worked out from the sample drawing |
| `colours.made_for` | theme ids (T-8712's `pywidget.theme` ids) for which the item has a version (a T-8699 style); empty until styles exist | worked out from the item's styles |
| `sizes` | from `small`, `medium`, `large`, `extra_large`, `lock_screen`, in that order: `systemSmall` to `small`, `systemMedium` to `medium`, `systemLarge` to `large`, `systemExtraLarge` and `systemExtraLargePortrait` to `extra_large`, any `accessory` family to `lock_screen`; empty exactly when `has_widget` is false | worked out from `families` |
| `has_widget` | `true` when the item has at least one widget output | worked out from the outputs |
| `has_page` | `true` when the item has at least one `page` output (`documents/app/pages.md`); a settings form is not a Page | worked out from the outputs |
| `source` | `"premade"` or `"community"` | the tool (premades); the catalog service (T-8778) |
| `maker` | `{"id", "name"}`: `{"pywidget", "PyWidget"}` for premades; for community items the maker's public id and the name they chose, 1 to 30 characters of text | the tool; T-8778 |

</div>


At least one of `has_widget` and `has_page` is true. The name, caption and uses stay where they are in the entry;
the index reads them too.

**The category table** (version 1; a new category is a new table version, so old items stay valid). The labels are
the words people see.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 9. The search facts, as a format, scrolls sideways" style="--tw:561px" markdown="1">

| id | Label | Premades in it (a draft for T-8775; Pernille may move one) |
|---|---|---|
| `time` | Time and dates | Countdown, Day progress, Overlap clocks (and Day phases, second) |
| `weather` | Weather and sky | Sky, Next 24 hours |
| `activity` | Activity | Steps and floors |
| `places` | Places and travel | Distance to a saved place, Altitude, Day phases |
| `habits` | Habits and goals | Habit tracker |
| `games` | Games and play | Dice and coin, Tic-tac-toe, Checkers, Chess, Dot |
| `words` | Words and quotes | Quote of the day |
| `tools` | Tools and shortcuts | Shortcuts launcher, Storage |
| `web` | Web and code | GitHub repository, Site status |
| `other` | Other | (none; for community items that fit nowhere else) |

</div>


No category names a field the charter keeps the company out of (Commandment 7): there is no money, health, legal,
betting or politics category, and "Activity" counts steps, it gives no advice. T-8778 decides how community items
that fall in those fields are refused.

**The hue table** (version 1), in OKLCH, the same colour space `themes-pro/themes_pro.py` uses. A colour with chroma
under 0.04 is `grey` (black and white included). Otherwise by hue angle, each range from its start up to its end:
`red` 10 to 35, `orange` 35 to 75 with lightness 0.55 or more (under that it is `brown`), `yellow` 75 to 110, `green`
110 to 165, `teal` 165 to 215, `blue` 215 to 275, `purple` 275 to 315, `pink` 315 to 10 (through 0). The swatch
colours drawn in frame 03 were DRAFT here and are approved for now (#524, `creative/approved.md` item 11); each falls
in its own range, held by `tests/widgets/test_gallery_facts.py`:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 9. The search facts, as a format, scrolls sideways" style="--tw:566px" markdown="1">

| Swatch | Colour | OKLCH L, C, hue | Range |
|---|---|---|---|
| Red | #D93A2B | 0.587, 0.198, 29.6 | red 10 to 35 |
| Orange | #E8821E | 0.705, 0.160, 57.7 | orange 35 to 75, L 0.55 or more |
| Yellow | #E8C21E | 0.823, 0.163, 94.0 | yellow 75 to 110 |
| Green | #2E9E4F | 0.619, 0.153, 149.1 | green 110 to 165 |
| Teal | #1F9E9A | 0.635, 0.103, 191.5 | teal 165 to 215 |
| Blue | #2F6FDB | 0.561, 0.178, 260.3 | blue 215 to 275 |
| Purple | #7B4FD0 | 0.544, 0.190, 295.0 | purple 275 to 315 |
| Pink | #D9488F | 0.623, 0.192, 354.0 | pink 315 to 10 |
| Brown | #8A5A3B | 0.513, 0.078, 53.0 | brown 35 to 75, L under 0.55 |
| Grey | #8B8B89 | 0.636, 0.003 | grey, chroma under 0.04 |

</div>


The first edges (red 345 to 35, orange 35 to 70, yellow 70 to 110, pink 315 to 345) put the Pink swatch (hue 354) in
red and CSS orange (#FFA500, hue 70.7) in yellow; the edges moved on 2026-12-14 before any item had colours of its own,
so no item's facts changed and the table stays version 1.

**Keywords, a first draft for T-8775** (Pernille owns the final list): Countdown: days, date, until, time left, trip,
birthday. Sky: sun, sunrise, sunset, moon, twilight, daylight. Next 24 hours: weather, forecast, rain, temperature,
umbrella, hourly. Overlap clocks: time zones, world clock, meeting, work hours. Day progress: time, percent, day,
hours left. Day phases: train times, commute, subway, departures. Steps and floors: walking, stairs, pedometer.
Habit tracker: streak, routine, daily, check off. Chess: board game, two players, strategy, checkmate. Dice and coin:
roll, flip, random. The rest follow the same rule: words a person would type who doesn't know the name.

## 10. How it stays fast with thousands of items

- **An index, built once.** When the Gallery opens, the facts, names and captions become an in-memory index: each
  folded word and each of its starts points to the items that hold it. A search is a few lookups and an intersection,
  not a scan. Built off the main thread; for 5,000 items it is a few hundred thousand entries. The target T-8776 tests
  on the Simulator: a search over 5,000 generated items returns in under 16 ms (one frame). If it doesn't, the
  fallback is SQLite's full-text index, which iOS ships, with no new dependency.
- **A lazy grid.** Only the rows near the screen exist. Rows are fixed-height per text size, so the scroll position is
  known without drawing what is off screen (with section 8's rule for VoiceOver).
- **Stored pictures for scrolling.** A tile shows a picture of the widget made by the app's own renderer from the
  item's sample drawing (its view tree; no Python runs). Each picture is made once, the first time its tile comes
  near the screen, and kept in the app's caches folder, keyed by the item, its version, the size, light or dark, the
  theme and the picture mode. Scrolling then only shows images. A new theme or a new item version makes new pictures,
  as they scroll in. The cache is a cache: iOS may clear it, and it is made again.
- **Live previews only for the open item.** The detail runs the item's Python once, on your data, as a tile does
  today. Tiles never run. This removes up to 20 runs at every Gallery visit now, and thousands later.
- **Community data, later.** The community catalog is one file of facts, fetched and kept, then updated by
  difference; the premades never wait for it (T-8778 decides where it lives).

## After the build: slice (a)'s departures, settled (Maren, 2026-12-14)

T-8776 slice (a) (main 1c19cc7904 to c06715ab69) departed from the frames #524 approved in four places, listed below
(first listed in the slice's handoff, deleted by T-8776's finishing commit: `git show e48fcbe82f:ops/plans/T-8776-handoff.md`;
its fix steps for the held AppPicturesMoreUITests are now in `ops/board_notes/T-8062.md`). As this page's owner:

1. **The search field above the large title** (frame 01 drew it under). Accepted; the frames now draw it there. The
   field is the system's (`.searchable`, section 1), which iOS puts in the navigation bar's drawer, above the scroll
   content; the Swiss large title is content (`ThemeLargeTitle`), so the field sits above it. Projects is built the
   same way (`ProjectBrowser.swift`, though its frames also drew the field under the title), so the app's two lists
   agree. The field is still first, always shown, with the same words; nothing the Investors chose changes.
2. **On iPad the field spans the bar** (frame 08 put it at the top of the filter column). Accepted; frame 08 now
   draws it across the bar, with the bar's inline title the Gallery has had on iPad since T-6220 (frame 08 had drawn
   a large title there too). Same reason as 1, and Projects' iPad matches; the column, always open, holds the filters.
3. **Get stays at the top of the detail.** Not accepted: section 5's one change ("Get moves from the top of the sheet
   to the foot, beside Add widget") is part of what #524 approved, and frames 05 and 08 draw it. Slice (b) builds it:
   - The pinned foot (`GalleryDetailView.foot`, its `safeAreaInset`) holds one row: **Get** at the left
     (`.borderedProminent`, today's Get, Adding… and Added states, id `gallery.get`) and the foot's other button at
     the right (Add widget `gallery.foot.add`, or Unlock Pro `gallery.foot.unlock`, as `GalleryFoot.button` chooses),
     now `.bordered`, as frame 05 draws it. Each takes half the row, 10 pt apart, `.controlSize(.large)`.
   - With only one of them offered (Get not offered, or no foot button), that one takes the whole row, prominent.
   - What answers Get moves with it, into the foot above the row, so the answer shows where the tap was: the "got"
     line with Open, the lane line, Add another copy, and the failure line. On a Pro premade not bought, the Free / Pro
     adds lines sit there too, as frame 05's Habit tracker draws them, with today's Edit this with Pro under them
     (frame 05 doesn't draw it; it stays, as a borderless button, as now).
   - At the accessibility text sizes the foot holds only the two buttons, stacked, Get above, each the full width; the
     lines that answer Get and the Pro lines stay at the end of the scrolling body, so the foot never fills the sheet;
     after a Get there, VoiceOver reads the answer line, as it reads the lane line now.
   - The body loses `getRow` and `proSplit`; the scroll view keeps its bottom inset from the foot, so the last fact
     row rests above it. Tests that find Get by `gallery.get` keep working; any that scroll the body to reach it
     change to look in the foot.
4. **"time" puts Site status fourth.** Accepted; frame 02 now draws it fourth and Day phases last. Frame 02 already
   said Site status matched "response time", a keyword T-8775 gave it, and section 1's own order puts a whole-word
   keyword ("response time") above a keyword's word start ("train times"). The rule the Investors approved is kept;
   only the drawing was wrong.

The hue table's edges moved too (section 9), so each approved swatch falls in its own named range.

## Build steps

Each refines a board line already open. Nothing is built before the Investors approve this page on #503. Every
line's code is reviewed by someone other than its author.

### T-8775: Give every premade the Gallery's search facts (Pernille)

- **What.** Each `catalog/<id>.json` gains the `gallery` member of section 9. Today the tool keeps only `order`
  from each file (`orders()`, `place()`) and writes the rest afresh (`write()`); T-8775 extends it to keep the
  hand-set `categories` and `keywords` too, with no default (a premade without them is refused), and to work out the
  rest: `colours` from the sample
  tree (`trees`), `sizes` from `families`, `has_widget` and `has_page` from the premade's outputs, `source` and
  `maker`. The category and hue tables live in one file both Python and Swift read. The bundled `catalog.json`
  carries `gallery` (today's app ignores it). `CATALOG.md` documents the member.
- **Files.** `pywidget/tools/premade_catalog.py`; `pywidget/widgets/premade/catalog/*.json` (20 files);
  `pywidget/widgets/premade/gallery-facts.json` (new: the category, hue and size tables, version 1);
  `pywidget/widgets/premade/CATALOG.md`.
- **Tests (land:host).** `pywidget/tests/widgets/test_gallery_facts.py` (new; the board names
  `pywidget/tests/test_gallery_facts.py`, but the catalog's tests and `premade_support` live in `tests/widgets/`):
  every catalog file has `gallery`; refuses a premade without it, with an unknown category, with too few or bad
  keywords, or with derived facts that differ from what the tool works out; `colours.follows_theme` agrees with
  `test_premade_theme`'s paint rule; `sizes` agrees with `families`; the tables' ids are unique. The existing
  `test_premade_catalog.py` and `test_premade_catalog_split.py` stay green; `premade_catalog.py --check` exits 0.

### T-8776: Search and filter the Gallery (Idris)

- **What.** The front of frames 01 to 05 and 08 to 10: the search field, results as you type with "why it matched",
  the chip row and the Filters sheet (iPad: the column), Category, Theme (Any and Paper until T-8712), Colour (hidden
  while no item has its own colours, question 3), Premades only (question 4), Pictures as; the badges; the detail's
  fact rows; the loading, no-results and empty states; the index; the lazy grid with section 8's VoiceOver rule; the
  stored pictures; live runs only in the detail. `search_gallery` (the AI's tool) uses the same index, so the AI and
  the person get the same results.
  Two slices, so each lands reviewed: (a) the facts reader, the index, search and filters, the states; (b) the stored
  pictures, the lazy grid and moving live runs into the detail.
- **Files.** `pywidget/ios/App/Gallery/GalleryView.swift`; `GallerySearch.swift` (new: the index, matching, order,
  filters; plain logic); `GalleryFacts.swift` (new: decodes `gallery` and the tables); `GalleryFilters.swift` (new:
  the chip row, the sheet, the iPad column); `GalleryPictures.swift` (new: the stored pictures and their cache);
  `GalleryPreview.swift` (`GalleryEntry` reads `gallery`; `GalleryModel` runs only the open item); `GalleryPager.swift`
  (`GalleryLayout`: two a row, lazy above 60); `GalleryVoice.swift` (badges and facts in the label, the count
  announcement); `pywidget/ios/App/AIEdit/AIEditAppChanges.swift` (`search` uses `GallerySearch`);
  `pywidget/ios/Localization/Localizable.xcstrings`; `documents/app/gallery.md` (new).
- **Tests.** Unit (land:xc): `pywidget/ios/Tests/GallerySearchTests.swift` (new: folding, word starts, the order with
  premades first, each filter and their mix, a refused `facts` version keeps the rest, 5,000 generated items searched
  in under 16 ms on the Simulator); `GalleryPicturesTests.swift` (new: one picture per key, made from the tree with no
  run, a theme change makes new ones); `GalleryModelRunAllTests.swift` and `GalleryPreviewTests.swift` updated (no
  tile runs; the open item runs once). UI: `pywidget/ios/UITests/GallerySearchUITests.swift` (new: type "time" and see
  five results in order, Countdown, Day progress, Overlap clocks, Site status, Day phases; Games and play shows five;
  open Chess; the 30th tile of a generated long list is reached and activated); `GalleryUITests.swift` and
  `PremadePageUITests.swift` kept green.
  Seen: the iPhone 17e Simulator, light and dark, default and AX3 text.

### T-8777: Open the Gallery as the designer's picker (Idris)

- **What.** Frames 07 and 09: `GalleryView` takes a purpose, browse or pick (a page and place, and the free room
  there). In pick: the head, Fits here on, Page-only items hidden, Theme starting on the page's theme when it has one,
  each tile saying what fits; choosing opens the size step with the widget's own previews, what doesn't fit says why
  and offers the next place; Place puts it on the tapped place, does Get once, and returns to the designer with its
  card and Undo. It replaces the stand-in picker that T-8657's Widget choice opens until it lands (the person's
  widgets and today's Gallery list in one sheet; T-8657 has no tabs: Add asks Widget or App).
- **Files.** `pywidget/ios/App/Gallery/GalleryView.swift` (the purpose); `GalleryPickSize.swift` (new: the size
  step); `pywidget/ios/App/Gallery/GalleryGet.swift` (Get once from a placement);
  `pywidget/ios/App/Layouts/LayoutPlacement.swift` (which sizes fit at a place, and the next place that fits);
  `pywidget/ios/App/Layouts/LayoutEditorView.swift` and `LayoutEditorModel.swift` (the placed card and Undo);
  `pywidget/ios/App/Layouts/LayoutAddSheet.swift` (new with T-8657; its Widget choice opens the picker); docs page
  `documents/app/home-screen-layouts.md` (the board line's), with the picker added.
- **Tests.** Unit: `pywidget/ios/Tests/GalleryPickTests.swift` (new: Fits here per room; Page-only items hidden; the
  size step's choices and reasons; Get once on a second placement; Undo removes the placement, and the copy follows
  T-8657's Undo rule); `HomeScreenLayoutTests.swift` kept green. UI:
  `pywidget/ios/UITests/LayoutPickerUITests.swift` (new: tap an empty place, search "next", choose Medium, see it on
  the canvas, Undo). Seen: the iPhone 17e Simulator and an iPad Simulator, light and dark.

### Order

T-8775 first (the facts), then T-8776 slice (a), then (b) and T-8777 side by side. T-8652's redraw of the designer
reads this page's picker (it can load `draw.py`), and T-8778 (community) decides what frame 06 leaves open.

## What I could not check

- **How a lazy grid behaves with VoiceOver on iOS 27.** T-5895 saw tiles missing from the accessibility tree in a
  `LazyVGrid`; whether a lazy stack of rows does better is unmeasured. Section 8 names the test and the fallback.
- **The 16 ms search target and the picture cache's size** are estimates until T-8776 measures them on the Simulator;
  a phone may differ, and that goes on the Investors' TestFlight list (it blocks nothing).
- **Every widget drawn in the frames is a sketch of the premade**, not its real tree drawn by the renderer; the build
  shows the real ones.
- **T-8699 (whole-screen themes) is on lane b8's branch, not on main**, and T-8712 (the theme file) isn't built, so
  the Theme filter's ids and the "Made for" rule follow that plan as written today.
- **Community items' rules** (who may submit, moderation, Report's handling, Block, the licence, where the catalog
  lives) are T-8778's; nothing in frame 06 is decided by this page.
- The plan file (`ops/plans/gallery-and-designer.md`) was read from the Operator's branch (commit bed8c17cad); if it
  changes before it lands, this page follows it.

## Sources read

Evan's ask and answers on #503 (c7681845644, c7682079976); `log/rulings.md` (2026-12-13 5:55 PM and 6:01 PM; #277 A,
#274 A and #293 A of 11-14); the plan at bed8c17cad; `creative/approved.md` items 2, 8, 9 and 10;
`pywidget/ios/App/Gallery/` (GalleryView, GalleryPreview, GalleryPager, GalleryAdd, GalleryLayoutsShelf,
PreviewTreeCache); `pywidget/widgets/premade/CATALOG.md` and `catalog/`; `pywidget/tools/premade_catalog.py`;
`pywidget/tests/widgets/test_premade_theme.py`; `pywidget/ios/App/AIEdit/AIEditAppChanges.swift`;
[`home-screen-designer.md`](home-screen-designer.html) and its `draw.py`; [`builder-code-and-parts.md`](builder-code-and-parts.html) Part B; `projects-page/draw.py` and
`documents/app/projects-page.md`; `documents/app/pages.md`; [`themes.md`](themes.html), [`theme-modes.md`](theme-modes.html), [`swiss-tokens.md`](swiss-tokens.html);
`pywidget_builder/themes.json`; [`screen-themes.md`](screen-themes.html) at 005dddd963 (lane b8).
{% endraw %}

</div>
