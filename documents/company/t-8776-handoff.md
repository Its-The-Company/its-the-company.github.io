---
layout: "default"
title: "T-8776 handoff: Search and filter the Gallery (Idris)"
section: "documents"
description: "Working copy: /Volumes/SANDISK SSD/company-scratch/T-8776-idris/wt (tools/scratch.py worktree T-8776, worker idris, claim T-8776, owner main), from main 12146f5860 (T-8775 landed). Spec\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8776-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-8776-handoff.md</code></span></div><h1>T-8776 handoff: Search and filter the Gallery (Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Working copy: `/Volumes/SANDISK SSD/company-scratch/T-8776-idris/wt` (tools/scratch.py worktree T-8776, worker idris,
claim T-8776, owner main), from main 12146f5860 (T-8775 landed).
Spec: pywidget/docs/design/gallery-search.md sections 1 to 10, the T-8776 build step, frames 01 to 05, 08 and 10;
ops/plans/gallery-and-designer-build.md (the T-8776 row: two slices, one after the other); ops/board_notes/T-8776.md.
Approved: Evan, #524 8:54 PM and 8:58 PM ET 12-13 (log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md 2026-12-13 8:54 PM, 8:58 PM), every recommended answer,
the looks "approved for now" (creative/approved.md item 11).

## Landed

Slice (a) is on main: `tools/merge.sh --task T-8776`, second try (the first waited out the app turn's 2 h, exit 75),
merged as a group with T-8755, main 2ad858844c -> 02e7f7f1d0 (12-14 about 1:15 PM ET). The merge's checks on that
tree: the guard suites, app-host (the MacBook's red was the runner's own `git ls-files` error in its job folder; the
Mac mini's run was green), and the app's unit tests on the MacBook in two halves (half b
J-20261214-1238-land-chk-a5ab71-6-21f2ac: 2,001 executed, 0 failures; the merge counted app-unit-tests green). The
board line is not ticked by this session. Slice (b): see "Slice (b)" below.

## Slice (a): built

- **The facts reader** (`App/Gallery/GalleryFacts.swift`): `GalleryEntry.gallery`, optional per item; `facts` above 1
  or a member that can't be read is refused for that item, which stays on the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> (found by name and caption).
- **The tables, compiled into Swift** (`GalleryFactsTables`), not gallery-facts.json read at run time: the category and
  hue labels are words people see and go through the String Catalog; nothing else in the file is needed on the phone.
  So no bundle phase, no PremadesTests change, no project.yml (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b54 holds nothing there now anyway).
  `pywidget/tests/widgets/test_gallery_facts_swift.py` holds the Swift ids and English labels to the JSON.
- **The index and search** (`GallerySearch.swift`): sorted folded words with postings; a word matches the start of a
  word (Projects' fold, ASCII fast path); every word typed must match, but for "and" beside other words (decision 4); order premades first, then name, whole keyword,
  keyword start, category, caption, maker; catalog order for premade ties, name for community; why it matched; a
  matching category offered with its count; filters (category, theme Any/Paper, colour, Premades only); a no-results
  word. `GalleryIndex.shared(for:)` is the one index the Gallery and the AI's `search_gallery` both ask.
- **The front** (`GalleryView.swift`, `GalleryFront.swift`, `GalleryFilters.swift`): `.searchable` "Search widgets and
  Pages" (in the bar's drawer, above the large title, as on Projects); rows while the keyboard is up, tiles after Search
  with "Matches “…”"; the offer row; "5 results"; the chip row (Filters with its count, chips for filters that are on,
  All, the categories that hold items); the Filters sheet (Category with counts, Theme Any/Paper, Colour hidden,
  Premades only hidden, Pictures as, Reset, Done, Show N widgets); at AX sizes "Filters: none"; the iPad's 300 pt
  column; the empty state with Try again; no results with a word to try, Make one with AI (the app-wide session, the
  words in its composer) and Clear search / Clear filters (n); the count spoken after a pause.
- **Badges**: Premade (accent seal), Pro (today's tag), Page; the Free chip is gone. VoiceOver: "Countdown, Small
  widget, Premade. Time and dates. Live preview." (the comma after the family kept, so labels read as before up to the
  badges).
- **Detail**: badges and "By PyWidget" under the name; fact rows Category (a link that shows that category), Colours,
  Has a Page.
- `search_gallery` (AIEditAppChanges): the index's search; its answer names each item's category.
- UI tests that found the Gallery by its front's mode switch now look for `gallery.front` (Shell, ProPaywall,
  SceneWindows, LauncherWindows, WidgetKitCheck).

## Decisions a reviewer may disagree with

- Several words: an item's place is its weakest word's best place (GallerySearch decision 1).
- "time" gives Countdown, Day progress, Overlap clocks, Site status, Day phases: T-8775 gave Site status the keyword
  "response time", a whole-word keyword match, so it comes above Day phases' "train times" by the design's own rule;
  frame 02 drew it last from when only its caption held the word (decision 2).
- The Colour row (hidden now) names hues in words only: the swatch colours wait for the Pink/orange hue question with
  Maren (board notes).
- Tiles stay live, one a row on iPhone, until slice (b) (Q1 allows it); result rows have no picture in (a).
- Theme only filters in (a): drawing the pictures in the chosen theme comes with (b)'s stored pictures (keyed by
  theme). No "Pictures are drawn in the theme you pick" line until then (Pernille's M2, round 1).
- "and" is left out of category labels' words (index and offers), so "a" doesn't offer nine categories (round 1's L3);
  and out of the words typed when others are typed with it (round 3's M1), its start "a" or "an" too while it is the
  last word being typed (round 4's L1): a departure from section 1's "every word must match", for a word that carries
  nothing to search by. English only, as the String Catalog is today (GallerySearch decision 4).
- Departures from the approved frames, for Maren to agree or not: the search field is in the bar's drawer above the
  large title (frame 01 draws it under the title), as on Projects, because `.searchable` puts it there; on iPad it spans
  the bar, not the filter column (frame 08). The iPad's four tile columns are not built: today's tiles (395 pt, live)
  fit two beside the column; (b)'s smaller stored-picture tiles bring four.
- Get stays at the top of the detail. Section 5 moves it to the foot beside Add widget; that is not in slice (a)'s
  list and no later line names it, so it is listed below as owed, to settle with Maren (Pernille's L8).
- A filter that finds nothing says "No widgets with these filters" with Clear filters; frame 03's reason ("Premades
  take your theme's colours, so none has a red of its own") belongs to the Colour row, hidden until an item has its own
  colours, and comes with it.

## Held files

- `pywidget/ios/UITests/GalleryUITests.swift` was held by lane a (T-7866) until about 8:35 AM, when lane a's worktree
  went (its branch, rebased, still waits to land its +37 lines around the Pro sheet's Unlock Pro). Once free, this
  change's edits went in on main's version (the new labels; Pictures as through the Filters sheet; the folded
  "Filters: none" at large text). They touch other hunks than lane a's, so either may land first.

## Test runs

MacBook runner, iPhone 17e Simulator, via `tools/xc_run.sh T-8776 --local`.

- Unit, J-20261214-0721-land-chk-a5ab71-2-1377f0 at 73f5fd2d: 76 executed, 1 failing test: the speed test, slowest
  search 25.5 ms ("t", 4,398 hits; "ka" 25.9 ms, "time" 15.0, "board game" 9.1, a miss 5.7; index built in 0.29 s).
  Everything else green (GallerySearchTests' rules, GalleryFaceTests, AIEditAppWideTests, GalleryPreviewTests,
  GalleryModelRunAllTests, GalleryPagerTests).
- Fixed in a8ae54d964 (rank-order buckets, no sort; no filter or count work when nothing asks): the same harness
  compiled -Onone on the Mac mini gives 6.8 ms worst against 29.4 ms for the old code (the old code measured 25.5 ms on
  the runner, so the two hosts agree within about 15%).
- Unit, J-20261214-0726-land-chk-a5ab71-2-411c3a at a8ae54d964: 108 executed, 0 failures (GallerySearchTests,
  GalleryFaceTests, AIEditAppWideTests, GalleryPreviewTests, GalleryModelRunAllTests, GalleryPagerTests,
  WidgetTapRoutingTests). **The speed test on the runner: slowest search 5.2 ms** ("t", 4,398 hits; "ka" 4.4,
  "time" 2.6, "board game" 2.7, a miss 1.2; "time" with Time and dates and Paper on 3.3 ms; index built in 0.31 s),
  against the design's 16 ms. Debug build, iPhone 17e Simulator.
- Unit at 66b03ae483 (round 1's fixes): J-20261214-0745-land-chk-a5ab71-4-538a66, passed, 0 failures.
- Unit at 39036df230 (round 2's fixes, with the Try again test): J-20261214-0757-land-chk-a5ab71-5-3027bb, 111 executed, 0 failures.
- UI at 2205819f5e (GallerySearchUITests, PremadePageUITests, ShellUITests, ProPaywallUITests):
  J-20261214-0723-land-chk-a5ab71-3-5328bf, 49 executed, 6 failing tests. ShellUITests and ProPaywallUITests green (the
  `gallery.front` marker works); GallerySearchUITests 3 of 4 green ("time", no results, the Filters sheet): the Games
  chip was off the right of the chip row (the test now scrolls the row). PremadePageUITests: Site status not reached
  in 14 drags (2 tests), and the Sky tile's tap landed on the tab bar (3 tests): the chip row and section head put the
  tiles about 90 pt lower, and the helper stopped at "hittable" with the tile's middle under the bar. The helper now
  waits for the whole tile between the bars, with up to 24 drags.

- UI at 73c89680b3 (GallerySearchUITests, PremadePageUITests, SceneWindowsUITests, LauncherWindowsUITests):
  J-20261214-0811-land-chk-a5ab71-2-184dcf, 39 executed, 13 skipped, 1 failing test: PremadePageUITests,
  SceneWindowsUITests and LauncherWindowsUITests green (the scroll helper's fix works); GallerySearchUITests' Games
  test failed at the chip row (`isHittable` throws for a chip wholly off the row's edge), and the "time" test counted
  a leaving row once and passed on its retry. Both fixed in e47a3cf71c and 6ae3bb5d70.
- UI at aac1d7d9b7 (GalleryUITests with this change's edits, GallerySearchUITests, PremadePageUITests):
  J-20261214-0846-land-chk-a5ab71-1-1255c5, 42 executed: **GalleryUITests 17 passed** (1 skipped: the opt-in shots
  sheet), including testAProTaggedPremade… (round 6's L3 needs nothing now); **PremadePageUITests 19 passed**;
  GallerySearchUITests 3 passed, the Games test failed at the chip row (the code before e47a3cf71c and 6ae3bb5d70).
- UI at 872d62ccdc (the final GalleryUITests): J-20261214-0901-land-chk-a5ab71-5-182a25, the same as above: GalleryUITests
  and PremadePageUITests green, only the old Games test red.
- **UI at fbc7900e8c (the final app code): J-20261214-0941-land-chk-a5ab71-6-546ee5, GallerySearchUITests 4 of 4
  passed** ("time" gives five rows in order with the category offered, then tiles; Games and play shows five and opens
  Chess with its facts; no results for "tide" and Clear search; the Filters sheet with Pictures as and the Theme chip).
- Unit at 97bf66cea2: not run separately (the runner's queue for this copy was full); `tools/merge.sh` runs the unit
  tests at the head it lands.

## Review

- Round 1 (Pernille, a fresh agent, at a8ae54d964): FAIL. M1: GalleryUITests (held by lane a) still expects the
  "Free" label and the front's mode switch, so it goes red when this lands; M2: the Filters sheet said pictures are
  drawn in the chosen theme, which (a) doesn't do. Lows: "and" in category labels flooded the offers; loadIndex's stale
  check compared the shelf with itself; the index cache keyed on ids only; refused facts read as PyWidget's premade
  (fine for the bundled catalog, said so for T-8778); "question 5" for Pictures as (it is 6); departures from the frames
  not listed; no test of the several-words rule; a single-sample filtered timing; a UI wait that couldn't fail; the
  runs not recorded; chips over the empty state. Fixed in 66b03ae483 except M1, which waits for lane a, and two
  "question 5"s round 2 found left.
- Round 2 (a fresh agent, at 66b03ae483): FAIL. M1: the empty state's Try again brought the tiles back but never ran
  their previews (the screen's runShelf had ended on the empty shelf). Lows: "question 5" left in the UI test and the
  prepared GalleryUITests script; that script's no-segmented-control check ran before the sheet was up; the iPad column
  over the empty state; the no-results word ignored the filters; GalleryLayout.modeSwitchWidth left with no caller;
  runs not recorded; the docs page's time. All fixed in the next commit (reload() runs the shelf, with a unit test that
  starts from a bundle with no premades).
- Round 3 (a fresh agent, at 39036df230): FAIL. M1: "and" was out of the labels but still a typed word that had to
  match, so a category's own name ("Words and quotes") found nothing and offered nothing. Low: the offer row read its
  "·" aloud. Both fixed in the next commit (a joining word typed beside others is skipped; the row has its own label),
  with tests.
- Round 4 (a fresh agent, at 73c89680b3): PASS. Lows: "Words an" found nothing until "and" was whole; the header and
  this handoff still said every typed word must match. Both fixed in the next commit, with tests.
- Round 5 (a fresh agent, at 97bf66cea2): PASS. Low: the docs page didn't say a half-typed "and" is skipped too;
  Info: no test of the last-word guard. Both done in the next commit.
- Round 6 (a fresh agent, at aac1d7d9b7, the GalleryUITests edits): PASS. Lows: the file's `scrollViews.firstMatch`
  picks the filter column on iPad (now `gallery.front` throughout); the large-text test didn't wait for the sheet to
  close (now does); testAProTaggedPremade… taps a tile XCUITest scrolls to, now about 90 pt lower (left alone: lane a's
  pending T-7866 change rewrites that test, so a fix there would conflict; whether it passes on the iPhone 17e is in
  Test runs above, else it is fixed after lane a lands).
- Round 7 (a fresh agent, at 872d62ccdc, round 6's Lows): PASS.
- Round 8 (a fresh agent, at e47a3cf71c: GallerySearchUITests after J-…0811's failures): FAIL. M: the chip helper
  flicked the chip row, which can coast past the Games chip, with no check after the loop. Lows: assert the full "time"
  order; check the sheet open is Chess's. Fixed in 6ae3bb5d70.
- Round 9 (a fresh agent, at 6ae3bb5d70): PASS, no findings. Recorded with `tools/merge.sh review --by Pernille`. Lane a's change and this one merge cleanly (`git merge-tree`).

## Slice (b): built (12-14, from main c06715ab69)

Spec: gallery-search.md sections 1, 4, 5, 8, 10, question 1 and the T-8776 build step; Maren's "After the build" item 3
(in `/Volumes/SANDISK SSD/company-scratch/T-8776-maren/wt`, under review, not on main when this was built): Get in the
detail's foot. Maren accepted the other three departures (search field above the title, iPad field across the bar,
"time" with Site status fourth); no build change for those, nor for her hue-table edges (JSON and section 9 only).

- **Stored pictures** (`App/Gallery/GalleryPictures.swift`, new): each item's bundled sample tree drawn by GalleryWell
  through ImageRenderer, no Python. Made once per key, kept in memory (NSCache, 96 MB / 400 pictures) and as PNGs in
  Caches/gallery-pictures/<version>-<build>-d<drawing>/ (other builds' folders removed). Key: item, version (SHA-256 of
  the sample tree), size in pixels, light/dark, theme drawn, mode, text size. Its decisions 1 to 7 are in the file.
  A picture not made yet shows a spinner; one that can't be drawn shows the outline.
- **Theme:** the key's theme is the one drawn: Any = the item's own (premades: Paper and Studio's greys), Paper =
  `paperStudio`. So a premade's picture is the same file under both; an item with its own theme gets a new one. The
  Filters sheet now says "Pictures are drawn in the theme you pick; own colours stay." (frame 03).
- **Tiles** (`GalleryTile`): one button: the picture in the card frame (well 124 pt iPhone, 150 iPad, 194 at AX sizes),
  the name, the category line ("By maker" for community), badges, why it matched. Two a row on iPhone (174 pt on the
  17e), four on iPad (fewer, never under two, when the column is under 4 x 150 pt), one at AX sizes (`GalleryLayout`).
  No family pager, no state line or button. VoiceOver: "Countdown, Small widget, Premade. Time and dates." (no state).
  "Pictures show sample data. Open one to see yours." over the tiles. Result rows carry the picture in a 60 pt square
  (not at AX sizes).
- **The lazy grid:** up to 60 results plain stacks; above, the same rows in a `LazyVStack` (tiles and result rows).
- **Only the open item runs** (`GalleryModel.ask/open/closed`): the run engine is unchanged but runs only items asked
  for; the detail's `.task` opens its item, closing it un-asks it. The foreground rerun reruns only an open detail's
  kept preview; reopening past stale_after reruns it. The screen's own `runShelf` is gone.
- **The detail** holds the run's states: spinner, the state line (`gallery.state.<id>`), Allow / Try again / Open
  Settings (`gallery.action.<id>`).
- **Get in the foot** (Maren's item 3): one row, Get left (filled), Add widget / Unlock Pro right (outlined), half each,
  10 pt apart; alone, full width and filled; the got line with Open, lane line, Add another copy, failure line and the
  Pro lines (with Edit this with Pro) above the row; at AX sizes the buttons stacked and the lines at the end of the
  body. Ids unchanged.
- **Debug:** `PW_GALLERY_LONG=<n>` makes the shelf n items ("long-k"), for the lazy-grid UI test.
- Docs: `documents/app/gallery.md`.

### Decisions a reviewer may disagree with (slice b)

- Tiles lost their VoiceOver value (the widget's own words) and have no custom actions. Section 8 / frame 10 give a
  tile the actions Get and Add widget; not built: Get needs the detail's whole Get flow (design compile, send, samples)
  and Add widget the detail's add sheet. Owed, for Maren to keep or drop (Pernille's L3, round 1).
- Section 10's "rows fixed-height per text size" is not built: the lazy stack measures rows as they come.
- Light/dark stays in the key though GalleryWell fixes the well's appearance by mode (GalleryPictures decision 4).
- The detail's Add widget now always names the first family (no tile page is remembered; GalleryAdd decision 2).

### VoiceOver and the lazy grid

GallerySearchUITests.testTheThirtiethTileOfALongListIsReachedAndOpens (200 items) checks the stack is really lazy
(fewer than 200 tiles in the tree at the top), then scrolls until the 30th, and later the 120th, tile is in the
accessibility tree, checks each is one element with its own label, taps it and checks its own detail opened. That is
the tree VoiceOver reads; VoiceOver's own swipe-to-scroll was not walked by a person with VoiceOver on (no VoiceOver
automation in XCUITest). Results: see Test runs (b).

### Held file: AppPicturesMoreUITests (lane b66)

`pywidget/ios/UITests/AppPicturesMoreUITests.swift` is held by lane b66 and still looks for the state's button on the
tile, which slice (b) moved into the detail (Pernille's M2, round 1). Its fix, for b66 or whoever lands after both:
- `shootPrompt`: after `scrollTo(app, tile(app, id), ...)`, `tile(app, id).tap()`, wait for `gallery.done`, then find
  `gallery.action.<id>` in the detail (a plain bordered button in its body) and tap it.
- `testMotionPrompt`: open steps' detail before the guard; read `gallery.well.systemSmall`'s label (it ends "Sample
  data." while Motion is not asked) and look for `gallery.action.steps` there.
- `testEveryPremadePage`: after opening each detail, wait up to 60 s for `gallery.well.<family>` to exist and for its
  label not to contain "Running preview." (the detail starts the run now).
Until then `testLocationPrompt` fails and `testMotionPrompt` skips with a wrong reason; both are opt-in picture runs.

### Test runs (b)

- Unit at 7656e18036, J-20261214-1332-land-chk-a5ab71-2-209e3e: GalleryPicturesTests, GalleryModelRunAllTests,
  GalleryPreviewTests, GalleryPagerTests, GalleryRetryTests, GallerySearchTests, GalleryFaceTests, GalleryCostTests: 87
  executed, 0 failures.
- UI at fd13f9934f, J-20261214-1338-land-chk-a5ab71-1-06633d: GallerySearchUITests and GalleryUITests, 20 executed,
  1 skipped (the opt-in shots), 0 failures, none on a second try. Among them **the lazy list's 30th and 120th tiles
  reached, one element each, and opened** (210 s), the permission detail with Allow, two tiles a row, one at AX sizes,
  the whole Gallery scrolled with no run.
- Unit at fe0b08f0, J-20261214-1437-land-chk-a5ab71-1-519e01: exit 65, a Swift 6 compile error (fixed in 57dd6735f7).
  UI jobs J-…1443-…-37f7ad and J-…1444-…-0527a1 at 930ae591 failed on the same build error.
- **Unit at 123566dc, J-20261214-1520-land-chk-a5ab71-2-08d6fe: 92 executed, 0 failures** (the eight Gallery classes,
  with rounds 1 to 4's new tests).
- **UI at b20e2062 (app code as 123566dc), J-20261214-1550-land-chk-a5ab71-6-30c6b3: GallerySearchUITests and
  GalleryUITests 20 executed, 1 skipped (opt-in shots), 0 failures**, none on a second try: the long list's 30th and
  120th tiles (205 s), Get beside Add widget and stacked at AX3, the permission detail.
- UI at b20e2062, J-20261214-1606-land-chk-a5ab71-1-47e018: PremadePageUITests and ShellUITests green (32 executed,
  one failing test): ScrollSmoothnessUITests' Gallery sideways probe found nothing ("scroll horizontal: none"; its
  vertical Gallery scrolls 1.0% and 1.2% dropped, longest 51 and 54 ms, inside 5% / 150 ms). Probe dropped in
  64ccba8df5.
- UI at 64ccba8d, J-20261214-1650-land-chk-a5ab71-1-3745eb: ScrollSmoothnessUITests passed (1 executed, 0 failures).
- Rebased onto main 2026-12-14 ~5 PM with Maren's T-8776 commits (9cb6835f45 to 54eab97d29): one conflict, in
  documents/app/gallery.md (her wording kept for the field and "time"; this slice's for the rest).

### Review (b)

- Round 1 (Pernille, a fresh agent, at fd13f9934f): FAIL. M1: a closed detail stayed asked, so its item reran on
  foreground return and a run cut short by closing was picked up by the next open; M2: AppPicturesMoreUITests (held,
  above). Lows: tile actions (owed, above); rows not lazy above 60; renders on the main actor and no cost limit; the
  light/dark key part; stale pictures across Debug builds; a failed render spinning for ever; stale comments; this
  handoff. Fixed in 5d0eaef9a9 (M1 with two tests; rows lazy; 96 MB cost limit; `drawing` in the folder name; a failed
  key remembered with a test; comments; ScrollSmoothnessUITests' vacuous wait dropped and its chip-row probe renamed),
  except M2 (held) and the tile actions (owed).
- Round 2 (a fresh agent, at 5803754083): FAIL. M1: a detail opened for the first time showed nothing while its run
  went (the tile rule's quiet first 300 ms, and nothing observed changed until the run landed). Lows: a stale rerun
  cut short by closing was recorded (an offline preview became "didn't run"); docs (folder name, rerun wording);
  no test of Get's place in the foot; the held file's fix needs to reach lane b66; VoiceOver walk and the seen run
  not listed as owed; a test name. Fixed in fe0b08f0f8 (GalleryDetailRun: spinner and "Running preview…" at once,
  with a test; cancelled reruns record nothing, with a test; Get beside Add widget, and stacked at AX3, in
  GalleryUITests; docs; test renamed), the rest listed below.
- Round 3 (a fresh agent, at 66f7aba9d8): FAIL. M1: PremadePageUITests' weather sheet test read its Medium well's
  value before the well existed (the run now starts as the sheet opens). Lows: a spinner for ever on an item that
  can't run (the Debug long list); owed items only in this handoff (the coordinator files board lines); the opt-in
  shots test waited on a missing well. Fixed in 930ae59139. The next unit job found a Swift 6 error there
  (J-20261214-1437-land-chk-a5ab71-1-519e01, exit 65: `GalleryPictures.drawing`, a main-actor static, read from the
  nonisolated `appBuild`), fixed in 57dd6735f7.
- Round 4 (a fresh agent, at 57dd6735f7, with an isolation sweep): PASS. Lows: a picture the store held but the view
  didn't could stick on a spinner after an eviction (fixed in 123566dcb5); this record; watch the 10 s waits for Sun's
  Small well in ShellUITests and PremadePageUITests (no change; raise to 30 s if they flake).
- Round 5 (a fresh agent, at 123566dcb5): PASS. Low, left: each picture view holds its picture in `@State`, so a long
  lazy list keeps every picture it has shown and the 96 MB bound doesn't <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> that; fine at 20 premades, to revisit with
  community items (`.onDisappear { made = nil }` was not taken: an eager stack doesn't rerun `.task` on reappearing).
- Round 6 (a fresh agent, at 64ccba8df5, the scroll test's change): PASS. Lows: the scrolling-smoothness page and the
  test's comments still named the pager probe (fixed in 3697586924); FrameMonitor's sideways axis and its "H" control
  have no user now (left: app debug code outside this slice).

## Left after slice (b), and T-8777

- (b): built, above. Owed: the tile's VoiceOver actions Get and Add widget (or Maren drops them); the
  AppPicturesMoreUITests fix (held by b66; the coordinator passes it on); VoiceOver's own swipe through the long list
  walked by a person (or Accessibility Inspector's auto-navigate) on the Simulator; the seen run (light and dark,
  default and AX3 text) the board line asks for.
- Settled by Maren (12-14): Get in the foot (built in b); the field above the title and across the iPad's bar, kept.
- T-8777: GalleryView's purpose (browse or pick), Fits here, Page-only items hidden, the size step, Place with Get once
  and Undo.
  What slice (b) leaves it: tiles are `GalleryTile(entry:model:open:item:why:picture:box:)`, one button whose tap
  opens the detail (or the copy in Projects); a pick purpose replaces that tap. `pictureSpec(_:)` in GalleryView draws
  any item in the screen's mode and chosen theme, so "Theme follows the page" is setting `filter.theme`; the size
  step can draw each family with `GalleryPicture` (a `GalleryPictureSpec` per family) or live wells. Only an opened
  item runs (`GalleryModel.open/closed`), so the picker runs nothing. Get lives in `GalleryDetailView`'s foot
  (`getButton`, `getLines`, `get()`); Place's "Get once" can reuse `GalleryGet.copies`/`copyWithDesign` as `getNow`
  does. Columns come from `GalleryLayout.columns(width:regular:large:set:)` (the picker's side panel draws three).

## Session 12-19 (Idris, lane a3, 10:08 AM to 12:00 PM ET): the seen run not taken; the VoiceOver walk filed

- **The VoiceOver walk is on the board** as its own line for a person: T-10416 "Walk the Gallery's long list with
  VoiceOver" (Investors, P2; added with `board_tick.py add --by Idris`; how to set it up is in the line).
- **The seen walk is written, built, not run.** `GallerySeenUITests` (opt-in, `TEST_RUNNER_GALLERY_SEEN=1`): four
  tests, light and dark by default text and AX3 (`UICTContentSizeCategoryAccessibilityXL`), each shooting
  t8776-seen-<1-front\|2-time-rows\|3-time-tiles\|4-filters-sheet\|5-detail-top\|6-detail-facts\|7-no-results>-<style>-<size>.
  Chess's detail is reached by searching "chess" (at AX3 the chip row folds into "Filters: none"). Premades only can't
  be shown: it is hidden while every item is a premade (question 4, no community store on main), so the Filters
  sheet's shot is where its absence is seen and the test asserts it absent. The file is in scratch
  T-8776-idris/GallerySeenUITests.swift (copy it to pywidget/ios/UITests/, then `xcodegen generate`). With it,
  `build-for-testing` was green on this Mac (exit 0, ops/runs/xcodebuild-20261219-102102.log) after
  `scripts/fetch_editor.sh --offline` re-vendored Runestone: this worktree's Vendor/Runestone lacked patch 0004
  (T-7807's line bars), so main failed to compile here first (`AccessibleTextView` has no `drawnLineBars`).
- **Why not run:** the pictures need a `--here` run on the Mac mini (the runner returns only a failing test's
  attachments). Every try was refused, exit 75, nothing ran: 10:12 AM and 10:13 AM (a Simulator booted here minutes before;
  one boot per 45 min while busy, T-7600), 10:56 AM and 11:06 AM (T-8657's LayoutDesignerUITests running here), 11:10 AM and
  11:41 AM (boots at 10:56 AM and 11:25 AM restarted the 45-minute gap). The next window after 11:25 AM's boot is 12:10 PM, past
  this session's reply time.
- **The run, when a window opens** (one command, from the worktree root):
  `TEST_RUNNER_GALLERY_SEEN=1 tools/xc_run.sh T-8776 --here --out <scratch>/seen-1.txt -- test -project
  PyWidget.xcodeproj -scheme PyWidget -destination id=<the 17e> -resultBundlePath <scratch>/seen-1.xcresult
  -only-testing:PyWidgetUITests/GallerySeenUITests`, then `python3 tools/xcresult_shots.py <bundle>
  documents/app/gallery-seen --match t8776-seen`, look at all 28, and record them in gallery.md as
  projects-page.md's step 10 does.
- **gallery.md is stale against the tests** (patch in scratch T-8776-idris/gallery-md.patch, held for the shots to
  confirm): "time" gives seven, not five (Word duel and Patterns by their captions, after the five keywords); the
  Colour row shows (Claims: orange, green, blue, purple; Patterns: blue), not "no premade has any"; the Theme row's
  "Every premade takes your theme ... all twenty" is wrong for those two, and "Show 20 widgets" and "a widget in two
  categories (Day phases)" (Word duel is in two too) want the count the Filters sheet shows; the Not yet VoiceOver
  bullet now points at T-10416. 23 premades in widgets/premade/catalog/.
{% endraw %}

</div>
