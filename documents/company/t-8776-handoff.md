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
board line is not ticked by this session. Slice (b) is not started.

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

## Left for slice (b) and T-8777

- (b): stored pictures and their cache (keyed by item, version, size, light/dark, theme, mode), the line "Pictures show
  sample data. Open one to see yours.", two tiles a row on iPhone, the lazy grid with plain stacks up to 60 and the
  30th-tile UI test, live runs only in the detail (permission and offline states move there), GalleryPicturesTests,
  GalleryModelRunAllTests and GalleryPreviewTests updated; the result rows' pictures.
- Owed beyond (b), to settle with Maren: Get at the detail's foot beside Add widget (section 5); the search field
  under the large title and, on iPad, in the column (frames 01, 08).
- T-8777: GalleryView's purpose (browse or pick), Fits here, Page-only items hidden, the size step, Place with Get once
  and Undo.
{% endraw %}

</div>
