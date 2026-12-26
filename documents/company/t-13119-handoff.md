---
layout: "default"
title: "T-13119: the fifteen patterns, whole (state file and shared contract)"
section: "documents"
description: "Session lane-b5, started 11:31 AM ET 2026-12-25. Part 12 of ops/plans/heavy-wave-1224.md; design pywidget/docs/design/many-looks.md sections 1 to 4, drawings 01, 02, 08, 09. One branch, personal/b5, landed once at the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-13119-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-13119-handoff.md</code></span></div><h1>T-13119: the fifteen patterns, whole (state file and shared contract)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Session <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-b5, started 11:31 AM ET 2026-12-25. Part 12 of [`ops/plans/heavy-wave-1224.md`](heavy-wave-1224.html); design
[`pywidget/docs/design/many-looks.md`](../amper/many-looks.html) sections 1 to 4, drawings 01, 02, 08, 09. One branch, `personal/b5`, landed once at
the session's end. Lines held: T-13119, T-12993, T-12996, T-12997, T-12998, T-12999, T-13000, T-13007.

## Who writes which files


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Who writes which files, scrolls sideways" style="--tw:627px" markdown="1">

| Helper | Lines | Files (nobody else edits them) |
|---|---|---|
| A Pernille | T-12996, T-13007's Mac half | `premade_designs/figures.py`, `widgets/premade/figures/`, `test_premade_patterns.py`, `builder_blocks_split.json`, `documents/app/animation-premade.md` and its figure script and SVG |
| B Idris | T-12997 | `GalleryGet.swift`, `ProjectOrigin.swift`, `WidgetSetupFile.swift`, `GallerySetup.swift`, `ProPremadeCopy.swift`, `ProjectListing.swift`, `ProjectWidgetPublish.swift`, `BuilderParts.swift`, `GalleryGetTests.swift`, `GalleryGetRunTests.swift` |
| C Idris | T-12993 | `GalleryView.swift`, `GalleryAdd.swift`, `GalleryVoice.swift`, `GalleryTileRule.swift`, `pro-strings.json`, `GalleryUITests.swift` and the other UI tests that quote the old words |
| D Maren | T-12998 | `GallerySetPage.swift` (new), `GalleryFront.swift` |
| E Idris | T-12999, the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> | `GallerySet.swift` (new), `GallerySearch.swift`, `GalleryFilters.swift`, `StudyShelf.swift`, `StudyLayers.swift`, `GalleryPreview.swift`, `GallerySearchTests.swift`, `GallerySearchUITests.swift`, `StudyLayersTests.swift`, `test_study_layers.py` |
| F Idris | T-13000 | `GalleryGetAll.swift` (new), `Tests/GalleryGetAllTests.swift` (new: an `extension GalleryGetRunTests`) |
| G Pernille | T-13119's own check | `pywidget/tests/widgets/test_patterns_set.py` (new), `pywidget/ios/UITests/GalleryPatternsUITests.swift` (new) |

</div>


`documents/app/gallery.md` and `gallery-get.md` are written after the join, by one writer. String Catalog rows too. <span title="How many people show, in their own words, that they want this.">Need</span> a
change in someone else's file: put it in the reply, exact words, and leave the file.

## The contract (Swift)

```swift
/// GallerySet.swift (E): Gallery widgets that share one card and one project.
struct GallerySet: Equatable, Identifiable, Sendable {
    let id: String              // "patterns_set"
    let title: String           // "Patterns": the card's name and the project's first name
    let members: [String]       // the fifteen ids, in Runtime/figures/catalog.json's order
    static func all(in bundle: URL = AppBundle.url) -> [GallerySet]          // read once for the app's bundle
    static func of(_ member: String, in bundle: URL = AppBundle.url) -> GallerySet?
}
/// GalleryGet (B)
static func added(in set: GallerySet, store: ProjectStore) -> [String: ProjectStore.Project]   // member id -> its project
// copies(of: member, store:) also answers for a member of a set: the set's project that holds it.
// copyWithDesign(premade: member, ...) puts a member of a set in the set's project: found by origin, never by name; made
// when there is none. A cut or failed Get leaves the project as it was before that widget.
/// GalleryGetAll.swift (F)
@MainActor @Observable final class GalleryGetAll {
    enum Phase: Equatable { case idle, getting(done: Int, of: Int), stopped(got: Int, left: Int, why: String?), done(got: Int) }
    private(set) var phase: Phase
    init(get: @escaping @MainActor (_ member: String) async throws -> Void)   // the page passes GalleryGet's own road
    func start(_ missing: [String])   // one after another, in order; a second start while getting does nothing
    func stop()                       // the widget in hand is finished whole, the rest are left
}
/// GallerySearch.swift (E)
// GalleryResults.Hit for a member carries `inSet: GallerySet?`, drawn as "In Patterns" under the name.
// GalleryResults.sets: [GalleryResults.SetHit] { set: GallerySet; matching: [String] }: the front, "patterns" and any
// filter that a member passes give the card; its page shows `matching`, with "Show all 15".
/// GallerySetPage.swift (D)
struct GallerySetCard: View     // as wide as two tiles, four pictures, "15 widgets" or "3 of 15 added"
struct GallerySetPage: View     // Get All, then the fifteen, each with Get or Added; a tap on a picture opens its Preview
```

Accessibility identifiers: `gallery.set.patterns` (card), `gallery.setpage.patterns`, `gallery.setpage.getall`,
`gallery.setpage.stop`, `gallery.setpage.progress`, `gallery.setpage.showall`, `gallery.setpage.picture.<id>`,
`gallery.setpage.get.<id>`, `gallery.setpage.added.<id>`. In the Preview (C): `gallery.get` as today, `gallery.added`,
`gallery.open`, `gallery.home` (Put It on the Home Screen), `gallery.again` (Get another copy); keep an identifier that
exists today for the same thing.

The eight new ids: `pattern_lissajous`, `pattern_spirograph`, `pattern_tree`, `pattern_sunflower`, `pattern_moire`,
`pattern_hypercube`, `pattern_orbits`, `pattern_model`. Titles: Lissajous, Spirograph, Tree, Sunflower, Moiré, Hypercube,
Orbits, 3D Model. The order is the table in many-looks.md section 1.

## Decided

1. **Names.** The patterns keep the plan's names. The study's eight drawings of the same figures (turning_icosahedron,
   koch_snowflake, harmonograph_large, truchet_wave, sunflower_spiral, moire_rings, hypercube, smooth_orbits) leave the
   Gallery's shelf and search with the old Patterns, since six of them would show the same name twice. Nothing is deleted:
   they stay bundled, and a copy somebody has, or an old widget on a Home Screen, works as before.
2. The fifteen are free, as they are today (StudyLayers decision 1).
3. The fifteen's card is on the front once, first, above the premades' tiles (the approved drawing 01), never a tile for
   each. It first stood under the premades; Maren's review changed it, 12-25, 12:12 PM.

## State

- 11:35 AM: helpers A to G started. Swift is only parsed until the join; no one has compiled it.
- 11:46 AM: F back (9c64bab12e, 0be194bb41). 11:47 AM: D back (d37336b877, 8703afed61, 9f9eeab24f).

- 11:49 AM: E back (docs-E.md). 11:51 AM: G back (29a0662448, ee374644dc); its screen tests are parsed, never run, and the
  stop test goes red if Get All ends before Stop is tapped. 11:52 AM: H (Idris) started on the lists and tests outside the
  Gallery that still read the old shelf, the one-widget words of Get All, and the waiting memory files.
- 11:54 AM: A back: T-12996 finished (c2ee736ae5), T-13007 partial (dd971efa03) and staying open, since no moving pattern
  was ever weighed on the iPhone. `test_patterns_set.py` passes on the committed fifteen (14 tests).
- 11:55 AM to 12:05 PM: C back (2c16a61a31, e5cbf72482), B back (9b3d657ab2, f5011d27d2, 71a1e87e2c), H back (5942e6cb69).
  The join (Idris) started, the two documents (Pernille), and round one of the review: Odalys on projects and Get, Maren on
  the card, page, Preview and search. Their findings: review1-odalys.md and review1-maren.md in the scratch folder below.
- 12:18 PM to 12:37 PM: the Company SSD didn't answer (T-2999's guard); nothing was lost, three helpers started again.
- 12:50 PM: every Swift file compiled once; that build failed at linking, amid edits. Round one's findings: Maren's ten are mended (fe3efb8650; the card is now FIRST, as drawing
  01 has it, which replaces decision 3 as first written). Odalys's: 1 (two writers of pywidget.json) and 4 (a sample
  without a limit) mended in f4c4e1da21 and c7aa95736c, the lock is `ProjectManifestLine.change`; 3 (the Builder's one
  switch for a project: the question says so) and 2 (delete one widget) are being made. Tests of all this not yet run.
- 1:32 PM: one widget of a project can be deleted. Round two (Ines, review2-ines.md): four faults mended, each with a
  test (a delete while the Builder has the project open; the card's count after a Preview is closed early; a Get counted
  as your change; one write outside the lock); the rest are T-13144. The branch is on main 61e665facd, its hashes above
  are the old ones (old tip: refs/settle/personal/b5). A third reading covers the mends and the join with main.
  Python: every suite passes but bridge, whose three red tests are red on main too (T-13140). The app has been type
  checked since the last change, never linked, and no app test has run: the run waits for the MacBook.
- 2:31 PM: still no app test has run. Three asks waited at the MacBook and got no turn, and the Mac mini was too busy;
  the last ask was stopped unstarted. At 00abe63b8c the changed files and the test files type check. The first run is
  owed, and so is every picture: the two commands and the list of pictures are in
  `/Volumes/SANDISK SSD/company-scratch/T-13119-idris/owed-runs.md`.
- 2:44 PM: the branch is on main b3bd1a53dd (one comment in WidgetSetupFile.swift settled), and Ines's review is recorded
  for it. Two MacBook jobs, the unit classes and the screen classes, are made by themselves when the branch lands: read
  them with `python3 tools/jobs.py list`. The MacBook sends no pictures of a passing test back, so the pictures need one
  run on the Mac mini: `tools/xc_run.sh T-13119 --out FILE -- -scheme PyWidget -resultBundlePath NEW.xcresult
  -only-testing:PyWidgetUITests/GalleryPatternsUITests test`, then `python3 tools/xcresult_shots.py NEW.xcresult FOLDER
  --max 1300`. By hand: the card and page with three got, and the Preview after Get in dark. Then Maren reads the draft
  sentences (each says DRAFT for Maren in the String Catalog) and looks at every state.
- 7:13 to 10:06 PM: a second session (lane b5). The first landing had come back red at its quick app check. Its app job,
  J-20261225-1532-land-chk-a5ab71-6-386b35, was the first run of the app's unit tests on this work (6,690 passed, 3 failed,
  6 skipped), so "no app test has run" in the lines above no longer holds. The three are mended: `GalleryGetTests` and
  `StudyLayersTests` (3a2c1b5881 is Maren's, 6d09264846 Idris's; hashes from before the join with main; now be634a9fb4 and 9296681fa7) and
  `GalleryWellMarginTests` (twelve patterns keep iOS's margins; Ridges, Tiles and Gravel run to the edges by design).
  J-20261225-2124-land-chk-a5ab71-1-52738f, on the MacBook: those three classes and `BuilderLinkedTests`, 88 tests, no failure.
- Maren settled the twelve draft sentences, three of them reworded. The Builder's last write of pywidget.json is inside
  the lock. Two new screen tests in `GalleryUITests` passed on the MacBook: the Preview after Get in light and dark, and an
  old copy of Patterns that still has its settings in Setup. Ines's fourth and fifth readings: nothing to mend.
- 10:26 PM: the branch is on main 3fe8352fc9 (its old tip: refs/settle/personal/b5); three documents were settled by hand. No
  Swift test has run on the joined code; it type checks, and the Python tests of the Gallery and the patterns pass on it.
- **Still owed** (10:30 PM ET):
  1. `GalleryPatternsUITests`, first run: J-20261225-2248-land-chk-a5ab71-10-3002d6, on the MacBook's Simulator, at f06bea986e.
     Three of its five passed at the first try: single Gets and then Get All, light and dark, and Get All stopped partway.
     `testOneOfTwoDeletedFromTheProject`, light and dark, failed at both tries, "the Gallery doesn't offer Rose again". The
     test's own fault, by its log: its tap on the status bar didn't clear Ridges' hold menu, so its tap on the Gallery tab
     reached nothing and the page was never looked at. By reading, the app counts again when the page comes back
     (`GallerySetPage`'s `onAppear`). The test is mended and type checked, 12-26; its run is owed.
  2. The other screen entries: the MacBook job in `ops/lane-outbox/b5-1798227439678646000-21003.json` makes itself when the
     branch lands. Read it with `python3 tools/jobs.py list`.
  3. Every picture; nobody has seen one. The list is in `/Volumes/SANDISK SSD/company-scratch/T-13119-idris/owed-runs.md`,
     and since then: `t13119-2-three-*` and `t13119-2-three-card-*`, `gallery-premade-countdown-added-light` and `-dark`,
     `gallery-old-patterns-setup-pattern` and `-motion`. They need a run on the Mac mini (the command is at 2:44 PM above).
     Then Maren looks at every state, and at a moving pattern, in full color and tinted, for a square around it.
  4. `EditWidgetChangeDeviceUITests` gets Rose by the Patterns card now: type checked, never run. It needs the company iPhone.
  5. T-13007: how much memory a moving pattern takes on the iPhone.
  6. Whether the unit tests build with the Mac mini's Xcode again (T-13259's mend is on this branch).
- "Countdown 2" is still called "Countdown" in the Home Screen steps, because Edit Widget lists a widget by its title.
- Later work on the board: T-13141 (the Builder's switch for each widget), T-13142 (a Get during Go Back in the history).
- Spirograph is shown as "Loops" (`pattern_loops`, babb84ca83, 73044c093f): the old word is a toy company's brand as far as
  the company knows, not looked up. The design's own kind value stays `spirograph`.

For the join (one Idris, after A, B, C and H):
1. Pernille's `.claude/agent-memory/pernille/MEMORY.md` goes with a T-13119 or T-12996 commit (T-4446).
2. A's eight patterns must be committed, then `test_patterns_set.py` run again.
3. The new strings in docs-D.md and docs-F.md go in the String Catalog.
4. The Preview's Get and Get All both go through `GalleryGetRoad.get`.
5. Compile, then the test classes the lines name, then the UI tests; then Maren looks at every state, light and dark.
Facts for the two documents: `/Volumes/SANDISK SSD/company-scratch/T-13119-idris/docs-*.md`.
{% endraw %}

</div>
