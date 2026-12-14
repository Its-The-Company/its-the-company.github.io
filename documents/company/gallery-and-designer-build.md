---
layout: "default"
title: "The Gallery rework and the Home Screen Designer: the build plan (T-8774)"
section: "documents"
description: "Nothing in this plan is built until the Investors approve. It changes no app code. It adds no board line: the new lines are named below for the Operator to add."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/gallery-and-designer-build.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/gallery-and-designer-build.md</code></span></div><h1>The Gallery rework and the Home Screen Designer: the build plan (T-8774)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-13, from about 6:45 PM ET. Asked by Evan (an Investor, #503
c7681845644), 5:39 PM ET 12-13;
his answers c7682079976), 5:55
PM ET, `log/rulings.md` 2026-12-13 5:55 PM). an Investor ruled at 6:01 PM ET (`log/rulings.md` 2026-12-13 6:01 PM) that
this session owns the work end to end: mockups and a full plan first, building only after the Investors fully
approve, and the Investors asked only on the main thread or an Issue. The approval card is its own Issue, with a
pointer on #503 (T-7039: every request for an Investor's action is its own issue).

**Nothing in this plan is built until the Investors approve.** It changes no app code. It adds no board line: the
new lines are named below for the Operator to add.

## In two minutes

- **What it merges.** Four designs now on main:
  - T-8774, the searchable Gallery: [`pywidget/docs/design/gallery-search.md`](../pywidget/gallery-search.html), ten frames, three build lines
    (T-8775, T-8776, T-8777), six questions.
  - T-8652, the designer redrawn: [`pywidget/docs/design/home-screen-designer.md`](../pywidget/home-screen-designer.html), frames 01 to 17, build steps 7
    to 10 (T-8657, T-8658, T-8659, T-8660). Its text has no numbered question list; the six decisions it leaves to
    the Investors are gathered in "What waits on the Investors" below.
  - T-8778, community widgets and Pages for 1.0: [`pywidget/docs/design/community-gallery.md`](../pywidget/community-gallery.html), steps A to M, 23 days
    (18 to 35), eight questions.
  - T-8779, Shortcuts and app icons: [`pywidget/docs/research/designer-shortcuts-icons.md`](../pywidget/designer-shortcuts-icons.html), steps B1 to B8, three
    questions.
- **How big.** 27 board lines beside T-8652: 7 kept (T-8775 to T-8777, T-8657 to T-8660) and 20 new (community A
  to M, Shortcuts and icons B2 to B8). B1 folds into T-8652, which is already open.
- **Total: about 61 working days (45 to 94).** About 47 of them (33.5 to 73) are app work that merges one change at
  a time through `tools/merge.sh`; that part is what moves the release estimate, about 9.4 weeks (6.7 to 14.6) if
  all of it is in 1.0, or about 6.75 weeks if the community <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> follows 1.0 (the recommended answer). The sizes of the Gallery and designer lines are my estimates; the community and Shortcuts
  sizes are their docs' own.
- **What waits on the Investors.** The approve of the whole plan (nothing starts before it); creative identity
  (the DRAFT colours, the icon shapes, any alternate icon); real money (an optional DMCA fee; possibly an API key
  and an EU or UK representative); and their own sign-ins in the CloudKit Console when the community store is built.

## The lines

Owners are the docs' suggestions for the Operator. Every line's code is reviewed by a worker who wrote none of it
(Commandment 13); app code lands only with that review record (`tools/merge.sh review --by <Name>`). Days are
working days of build and test, with the review, likely and (range). "Slot" means the line's work is app code that
needs Xcode and takes the app turn in `tools/merge.sh`; the release estimate counts only slot days
(`ops/plans/T-4266-release-range.py`: working days on the Xcode slot, 5 a week).

### The Gallery (T-8774's lines; sizes are my estimates)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The Gallery (T-8774&#x27;s lines; sizes are my estimates), scrolls sideways" data-n="8" style="--tw:1820px" markdown="1">

| Line | What | Owner | Depends on | Files | Tests | Days | Slot |
|---|---|---|---|---|---|---|---|
| **T-8775** | Give every premade the Gallery's search facts: the `gallery` member (section 9 of gallery-search.md) in each catalog file; the tool keeps the hand-set `categories` and `keywords` as it keeps `order` and works out the rest | Pernille | the approve | `pywidget/tools/premade_catalog.py`; `pywidget/widgets/premade/catalog/*.json` (20 files); `pywidget/widgets/premade/gallery-facts.json` (new); `pywidget/widgets/premade/CATALOG.md` | land:host: `pywidget/tests/widgets/test_gallery_facts.py` (new); `test_premade_catalog.py` and `test_premade_catalog_split.py` stay green; `premade_catalog.py --check` exits 0 | 2 (1.5 to 3) | no |
| **T-8776** | Search and filter the Gallery, in two slices that land one after the other: **(a)** the facts reader, the index, search with "why it matched", the chip row, the Filters sheet and the iPad column, the badges, the detail's fact rows, the loading, no-results and empty states, `search_gallery` on the same index; **(b)** stored pictures and their cache, the lazy grid with the VoiceOver rule (plain stacks up to 60 results), live runs only in the detail | Idris | T-8775 (for a); a (for b) | `pywidget/ios/App/Gallery/GalleryView.swift`, `GallerySearch.swift` (new), `GalleryFacts.swift` (new), `GalleryFilters.swift` (new), `GalleryPictures.swift` (new), `GalleryPreview.swift`, `GalleryPager.swift`, `GalleryVoice.swift`; `pywidget/ios/App/AIEdit/AIEditAppChanges.swift`; `pywidget/ios/Localization/Localizable.xcstrings`; `documents/app/gallery.md` (new) | land:xc: `GallerySearchTests` (new; 5,000 generated items searched in under 16 ms), `GalleryPicturesTests` (new), `GalleryModelRunAllTests` and `GalleryPreviewTests` updated; UI: `GallerySearchUITests` (new: "time" gives five with Countdown first; Games and play gives five; the 30th tile of a long list reached); `GalleryUITests`, `PremadePageUITests` green. Seen: iPhone 17e, light and dark, default and AX3 | 8 (5 to 13): a 4.5 (3 to 7), b 3.5 (2 to 6) | yes |
| **T-8777** | Open the Gallery as the designer's picker: `GalleryView` takes a purpose (browse or pick); Fits here on; Page-only items hidden; the size step from the widget's own previews; Place does Get once and returns with Undo | Idris | T-8776 (a and b); T-8657 (its `LayoutAddSheet.swift`); T-8636 landed (it holds `LayoutPlacement.swift` work) | `GalleryView.swift`, `GalleryPickSize.swift` (new), `GalleryGet.swift`; `pywidget/ios/App/Layouts/LayoutPlacement.swift`, `LayoutEditorView.swift`, `LayoutEditorModel.swift`, `LayoutAddSheet.swift`; `documents/app/home-screen-layouts.md` | land:xc: `GalleryPickTests` (new), `HomeScreenLayoutTests` green; UI: `LayoutPickerUITests` (new: tap a place, search "next", Medium, Undo). Seen: iPhone 17e and an iPad, light and dark | 3 (2 to 5) | yes |

</div>


Why these sizes. `GalleryView.swift` is 1,142 lines and the front is redrawn around search, with four new files and
an index that has a speed target; (a) is the larger slice. (b) carries the one real unknown, whether a lazy stack
keeps tiles in the accessibility tree (T-5895 removed a `LazyVGrid` for that); its fallback, pages of 60 with Show
more, is in the doc, so the top of its range covers trying both. T-8777 reuses the Gallery view and the size step
drawn in T-8774; the new logic is which sizes fit at a place (`LayoutPlacement`, 470 lines today) and Get once with
Undo.

### The designer (T-8652's steps 7 to 10; sizes are my estimates)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The designer (T-8652&#x27;s steps 7 to 10; sizes are my estimates), scrolls sideways" data-n="8" style="--tw:1751px" markdown="1">

| Line | What | Owner | Depends on | Files | Tests | Days | Slot |
|---|---|---|---|---|---|---|---|
| **T-8657** | Add asks Widget or App first; the size from the widget's own pictures; the app box (a new layout item; a file with one is written at the next version, by the layout file's version rule below); Get with a new Undo; every reader of app tiles learns the box | Idris | the approve; T-8652's frames 01, 02, 05 to 08 final; `HomeScreenGuide.swift` free (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b41 holds it); follows the layout file's version rule (Cross-cutting points) | `pywidget/ios/App/Layouts/LayoutAddSheet.swift` (new; today `LayoutAddSheet` is inside `LayoutEditorView.swift`), `LayoutEditorView.swift`, `LayoutEditorModel.swift`, `LayoutWidgetLibrary.swift`, `HomeScreenLayout.swift`, `HomeScreenLayoutReader.swift`, `LayoutSteps.swift`, `LayoutStepWords.swift`, `HomeScreenGuide.swift`, `LayoutUsageGuess.swift`, `LayoutUsageView.swift`, `LayoutPresets.swift`, `LayoutEditorDebug.swift`; `pywidget/ios/App/Gallery/GalleryGet.swift`, `GalleryPreview.swift` | land:xc: `HomeScreenLayoutTests` (the box at its raised version, by the version rule), `HomeScreenPlacementTests`, `HomeScreenStepsModelTests`; UI: `LayoutDesignerUITests` (new). Seen: iPhone 17e, light and dark | 4.5 (3 to 7) | yes |
| **T-8658** | A selected widget edited the Builder's way: the ring and corner handles, drag to move, corner resize through a new pure `LayoutResize`, double tap to open, touch and hold for a menu of every move, page turn at the edge, the first-time hint, every move still a VoiceOver action; ADR-013 gets a dated line | Idris | T-8657 (same files); T-8636 landed (`LayoutPlacement.swift`) | `LayoutEditorView.swift`, `LayoutEditorModel.swift`, `LayoutPlacement.swift`, `LayoutCanvasMetrics.swift`, `LayoutResize.swift` (new); reads `pywidget/ios/App/Builder/BuilderCanvasView.swift` as the model (lane a3 holds it: read, not edited) | land:xc: `LayoutResizeTests` (new), `HomeScreenPlacementTests`; UI: `LayoutDesignerUITests` (drag, swap, corner, double tap, the seven menu items, each VoiceOver action). Seen: iPhone 17e, light and dark | 5 (3 to 8) | yes |
| **T-8659** | The layout's own AI session: the button in the bar, the chat in the panel's place, a third session scope, `read_layout` and `propose_screen`, the screen design file read strictly, the proposal dashed on the canvas under one card (Build; One at a time, Change, Discard) | Idris, reviewed by Pernille | T-8657 and T-8658 (the canvas and `LayoutEditorView.swift`) | `pywidget/ios/App/AIEdit/AIEditLayoutTools.swift` (new), `AIEditAppWide.swift`, `AIEditCardView.swift`, `AIEditOverBuilder.swift`, `AIEditSaved.swift`, `AIEditSession.swift`, `AIEditSessionsList.swift`, `AIEditInstructions.swift`; `pywidget/ios/App/Layouts/LayoutProposal.swift` (new), `LayoutEditorView.swift` | land:xc: `AIEditLayoutToolsTests` (new); UI: `AIEditLayoutUITests` (new, with the stand-in AI). Seen: Evan's waves proposal on the iPhone 17e | 5 (3.5 to 8) | yes |
| **T-8660** | Build, one at a time, and one Undo: `move_cell` and `resize_cell`; the person's Build run by the app with no model turn, as a cancellable task with Stop; each change an app change card; Undo all N changes | Idris, reviewed by Pernille | T-8659; T-8657 (Get with Undo) | `AIEditLayoutTools.swift`, `AIEditAppChanges.swift`, `AIEditCardView.swift`, `LayoutEditorModel.swift` | land:xc: `AIEditLayoutBuildTests` (new: four changes, Undo all byte for byte, Stop, a second Build makes no second copy); `AIEditLayoutUITests`. Seen: Evan's waves prompt built and undone, stand-in AI | 3.5 (2.5 to 5) | yes |

</div>


Why these sizes. T-8657 touches 15 files because every reader of an app tile learns the box (the guide pictures,
Usage, the presets, the debug layout), and Get gains an Undo it never had. T-8658's risk is gestures: a touch and
hold menu and a drag that claims the finger at once share one finger, and the doc's fallback is UIKit's
`UIContextMenuInteraction`; the range's top is that fallback built. T-8659 adds a third session scope to
`AIEditSession.swift` (1,375 lines), its saved key, the sessions list and its instructions, beside two tools and a
proposal state. T-8660 is smaller because its changes reuse the gestures' functions and T-8268's app change cards.

**T-8652** (Maren, the drawings) stays open: frames 03 to 06 now follow the Gallery as it landed (1070b04188,
f08be44a61), and B1 below goes into the same `draw.py`.

**The board lines need the redraw's words.** T-8652, T-8657, T-8658 and T-8660 still carry the first drawing's
text: T-8657 "one Add sheet with Your widgets, Gallery ... and Apps", T-8658 "a bar with Size, Background, and Open
in Builder", T-8660 "build_screen, move_cell and resize_cell tools" (the redraw dropped `build_screen`: Build is the
person's tap). The Operator should rewrite them from the doc's steps 7 to 10 before they are handed out.

### Shortcuts and app icons (T-8779's steps; sizes are the doc's: S is up to half a day, M about a day)

New lines, proposed titles:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Shortcuts and app icons (T-8779&#x27;s steps; sizes are the doc&#x27;s: S is up to half a…, scrolls sideways" data-n="8" style="--tw:2001px" markdown="1">

| Line | What | Owner | Depends on | Files | Tests | Days | Slot |
|---|---|---|---|---|---|---|---|
| B1 (into **T-8652**) | Draw the Shortcut tile and the Icon sheet into the designer's redraw | Maren | the approve (the frames 03 to 06 alignment has landed) | `pywidget/docs/design/home-screen-designer/draw.py`, its SVGs | its `--check` | S, 0.5 | no |
| **B2** "Try a Shortcut tile from the designer" | The name field and Try it, opening the checked run link; 40-character names for the Shortcut kind | Idris | T-8657 (the app box and Choose app); T-8636 landed (`LayoutPlacement.swift`) | `pywidget/ios/App/Layouts/LayoutEditorView.swift`, `LayoutPlacement.swift`; reuses `pywidget/ios/Shared/LauncherSlots.swift` | Try it opens only when `LauncherTarget.check` passes; refused names say why; an older, longer name is still read; no Shortcuts app says so | S, 0.5 | yes |
| **B3** "Keep a designed icon in the layout and draw its picture" | An optional `icon` on a tile; `LayoutIconPicture` draws a 1024 PNG from PyWidget's own shapes | Idris with Maren | B1; the Investors' approve of the icon shapes (a look); after T-8657 (same files); the layout file's version rule (Cross-cutting points); T-8653 for a waves ground | `HomeScreenLayout.swift`, `HomeScreenLayoutReader.swift`, `LayoutIconPicture.swift` (new) | reader cases (`icon` at its raised version, by the version rule); 1024 x 1024, no alpha, no text or EXIF chunk, same bytes twice; contrast on every wave band; the shapes compared once with SF Symbols | M+, 1.5 to 2 | yes |
| **B4** "Save an icon picture to Files or Photos" | The file exporter and add-only Photos; the Photos purpose string widened (DRAFT words) | Idris | B3 (and with it the approve of the icon shapes); `pywidget/ios/project.yml` free (lane b54 holds it) | the Icon sheet in `App/Layouts/`; `pywidget/ios/project.yml` | the exported bytes and name; a refused Photos permission leaves Files working; UI only to the exporter's sheet | S, 0.5 | yes |
| **B5** "Steps for Shortcut tiles and designed icons" | One step each, with the recipe, Open Shortcuts and I added it | Idris | B2, B3; T-8655 and T-8657 (same files) | `LayoutSteps.swift`, `LayoutStepWords.swift`, `LayoutStepsView.swift` | `HomeScreenStepsTests`: the steps, their order, the tick, a removed icon drops its step, the Good to know lines | M, 1 | yes |
| **B6** "Write the phone check for Shortcuts and icons" | The list an Investor runs on TestFlight when they like (it blocks nothing) | Wrenna writes; an Investor runs | B2 to B5 in a TestFlight build | a check list in `documents/app/` | each line answered; the app's words follow before release | S, 0.5 | no |
| **B7** "Let people pick PyWidget's alternate icon" | The App Icon row in Settings and `setAlternateIconName` with its error | Idris | B8 and the Investors' approve of at least one icon; `project.yml` free | `pywidget/ios/project.yml`, `pywidget/ios/App/Pages/SettingsPage.swift`, the approved `.icon` files | the names list matches the build setting; Include All App Icon Assets off; the row hidden with no alternates; Info.plist carries `CFBundleAlternateIcons` | M, 1 | yes |
| **B8** "Draw alternate icon options for the Investors" | Icon Composer files with dark, clear and tinted looks, proposed with the 1.0 icon | Maren | question 23 on the card | `pywidget/docs/design/icon/` | its own check; the Investors' approve | M, 1 | no |

</div>


B1 to B6 are 4.5 to 5 days, as the doc says; B7 and B8 wait on the Investors. All B lines: 6.75 (6.5 to 7 by the
doc's sizes; I widen the top to 10, since the company's measured work has run at its estimate or slower,
[`ops/plans/T-4770-reestimate.md`](t-4770-reestimate.html)).

### Community widgets and Pages (T-8778's steps A to M; sizes are the doc's)

New lines, proposed titles. The doc gives files and tests per step (section 13); in short:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Community widgets and Pages (T-8778&#x27;s steps A to M; sizes are the doc&#x27;s), scrolls sideways" data-n="7 8" style="--tw:1868px" markdown="1">

| Line | What | Owner | Depends on | Files | Tests | Days | Slot |
|---|---|---|---|---|---|---|---|
| **A** "Check a community copy on the phone" | Allowlist, strict read, pictures and links left out, built-in data only, <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span>, symbols | Pernille | the approve | `pywidget/python/pywidget_builder/community.py` | `pywidget/python/tests/test_community.py` | 2 | no |
| **B** "Check every word a shared item carries" | Normalising, refused words, no links, emails or phone numbers, the flag list | Odalys with Wrenna | the approve | `pywidget/python/pywidget_builder/wordcheck.py`, `gallery_words.json` | `test_wordcheck.py` | 1.5 | no |
| **C** "Keep the Gallery's community store in iCloud" | Record types, submit, withdraw, delete, the index fetch, reports, limits; compiled out of Release builds until go-live | Idris with Pernille | A, B; the letter sent (question 13 on the card); the `iCloud.app.pywidget` container (T-7996, on `builder-gaps/integrate2`, not on main); T-8764's CloudKit adapter, or C builds it | `pywidget/ios/App/Community/GalleryStore.swift` and its stand-in | host tests on the stand-in | 3 | yes |
| **D** "Share to the Gallery and My Gallery items" | Frames 01 and 02 | Maren with Idris | A, B, C; T-8776's card and facts | `pywidget/ios/App/Community/ShareToGalleryView.swift`, `MyGalleryItemsView.swift` | UI tests of each check's fix, the ticks, Withdraw | 2.5 | yes |
| **E** "Show community items in the Gallery's search" | Cards in T-8776's search, the item page, the inert preview, Get with credit, removal notices | Idris | C; T-8776 | `pywidget/ios/App/Gallery/`, `pywidget/ios/App/Projects/` (lane b holds `ProjectCards.swift` now) | premades first, Premades only, inert preview, Get writes `from` | 2 | yes |
| **F** "Report, Block and the maker page" | Frames 03 and 04; Blocked makers in Settings | Maren with Idris | C, E | `pywidget/ios/App/Community/ReportSheet.swift`, `MakerPageView.swift`, Settings | hidden at once, three reports, Block and Unblock | 2 | yes |
| **G** "Show community items only to people 13 or older" | Declared Age Range; off below 13 or when not shared | Idris with Wrenna | C | `pywidget/ios/App/Community/AgeGate.swift` | each answer, including declined | 1 | yes |
| **H** "Run the Gallery's review desk on the Mac mini" | Fetch, re-check with A and B, queue for a worker, decisions, the index, withdrawals, removals, bans, the log | Odalys with Pernille | A, B, C's records; the letter sent (question 13) | `tools/gallery_desk.py`, `ops/gallery/` | `tests/gallery_desk_test.py` against a stand-in | 3 | no |
| **I** "Draw each waiting item for the desk" | The app's renderer in the Simulator draws each size and Page, light and dark | Idris | H | `pywidget/ios/Tests/GalleryDeskRender.swift` (new; the `PyWidgetTests` target, which runs hosted in the app) | a golden item draws the same each run | 1 | yes |
| **J** "Write the desk routine and the Gallery rules" | Who reads, how often, targets, reasons, the wordings the Investors approve once | Ines with Wrenna | the approve | `handbook/`, `site/pages/gallery-rules.md`, [`pywidget/docs/release/gallery-wording.md`](../pywidget/gallery-wording.html) | the site's tests | 1 | no |
| **K** "Write the Gallery's privacy, licence and takedown words" | Both policy texts, the App Privacy label, age-rating answers, the Gallery terms, Legal notices, the store description, the review notes; reading the DPLA, Anthropic's terms, the DSA, the UK Online Safety Act, UK GDPR and 17 U.S.C. 512 | Wrenna | the approve | `pywidget/docs/release/privacy-policy-draft.md`, `site/pages/privacy.md`, `privacy-label.md`, `submission-answers.md`, `site/pages/legal-notices.md`, `site/pages/gallery-terms.md` | the site's documents tests; Pernille's review | 2 | no |
| **L** "Rewrite the letter to Apple for a 1.0 shelf" | Checked against the compiler as built | Wrenna | the approve | `pywidget/docs/release/apple-marketplace-question-draft.md` | its count command; Pernille's review | 0.5 | no |
| **M** "Prove sharing end to end" | Two test iCloud accounts in CloudKit's development environment, then an Investor's iPhone in TestFlight | Pernille with Idris | A to L | `ops/plans/T-8778-proof.md` | the proof's steps, recorded | 1.5 | yes |

</div>


Total 23 days (18 to 35), as the doc sums it (2 + 1.5 + 3 + 2.5 + 2 + 2 + 1 + 3 + 1 + 1 + 2 + 0.5 + 1.5). On the
slot: C, D, E, F, G, I and M, 13 days; I scale the doc's range to that part, about 10 to 20. The rest, 10 days, is
Python, tools and words beside the slot.

## Waves

Work beside the slot (Python, tools, words, drawings) runs at once wherever its inputs exist. App code is built in
separate working copies, as many at a time as there are owners, but it **merges one change at a time** through
`tools/merge.sh`, which holds the app turn for each. Most app lines are Idris's, so the slot is in practice his
sequence; Maren's D and F can be built beside it. Lines that edit the same files never overlap: T-8657, T-8658,
T-8659, T-8777 and B2 all edit `LayoutEditorView.swift`, so they go strictly in turn.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Waves, scrolls sideways" style="--tw:1021px" markdown="1">

| Wave | On the slot, in turn | Beside the slot, at once | Starts when |
|---|---|---|---|
| 0 (now) | nothing | this plan and its card (the frames 03 to 06 alignment has landed) | now |
| 1 | T-8657 (if lane b41 has released `HomeScreenGuide.swift`; if not, the slot waits for T-8775 and starts with T-8776 a) | T-8775; B1; community A, B, J, K, L; B8 only if question 23 says "with the 1.0 icon" | the Investors' approve |
| 2 | T-8776 a | the docs pages (`documents/app/gallery.md`, `home-screen-layouts.md`) with each line | T-8775 landed |
| 3 | T-8658, T-8776 b, then T-8777, then T-8659, then T-8660 | | T-8636 landed (`LayoutPlacement.swift`) |
| 4 | B2, then B3, B4 (after lane b54 releases `project.yml`) and B5 once the icon shapes are approved | B6 written once they are in a TestFlight build | T-8657 and T-8636 landed |
| 5a | community C's stand-in store (no iCloud), then G, E, D, F against it | | T-8776 landed |
| 5b | C's iCloud store, then I, then M | H, against C's records | the letter to Apple sent (question 13) |
| any | B7 | | the Investors approve an alternate icon |

</div>


Waves 2 to 4 can interleave: a line merges as soon as it is green and reviewed, and the next takes the turn.
gallery-search.md puts T-8776 b and T-8777 side by side; here they go in turn, because both edit `GalleryView.swift`.
community-gallery.md orders D to G after C, and its question 1 lets D to G start before the letter while C and H
wait; wave 5a reads both: C's stand-in store is not backend work, so it and the screens built on it go first, and
only C's iCloud half and the desk wait for the letter.

### How merges, tests and seen runs are used

- **Unit and host tests** run inside `tools/merge.sh`: the app's unit tests go to the MacBook runner first
  (`tools/xc.sh`, routed by `tools/xc_route.py`) and fall back to the Mac mini; a red check stops the merge and
  nothing is retried for us. A UI test class is queued on the runner with `tools/runner_queue.py --only-testing
  PyWidgetUITests/<Class> --task T-NNNN`, read with `python3 tools/xc_route.py status J-...`.
- **Seen runs need a run whose pictures stay here.** The runner sends back screenshots only for tests that fail,
  so the "seen:" pictures of a line come from a UI test that saves its screens as attachments, run on the Mac mini
  (`XC_LOCAL=1 tools/xc.sh ... test`), then `tools/xcresult_shots.py`. The Mac mini's Simulator is often refused for
  load (exit 75). So: each line's UI test asserts what its frame shows, and passes on the runner, before it merges;
  its seen run is taken when `xc_route` lets one through, at most one try per quiet hour, never in a loop; and one
  seen run per wave covers every line of that wave, so a refusal costs one wait, not one per line. A line merges on
  green tests and review and is ticked only when its seen pictures are in. A seen run still owed at a line's merge
  is written in its handoff.
- **What only a phone shows** (a moving loop, the battery hour, Shortcuts' own screens, the community proof's
  TestFlight half) goes on the Investors' iPhone list, which holds nothing up (an Investor #325 c7266537020).

## The total, and the release


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: The total, and the release, scrolls sideways" style="--tw:980px" markdown="1">

| Group | Lines | All work, days | On the slot, days |
|---|---|---|---|
| The Gallery | T-8775, T-8776, T-8777 | 13 (8.5 to 21) | 11 (7 to 18) |
| The designer | T-8657, T-8658, T-8659, T-8660 | 18 (12 to 28) | 18 (12 to 28) |
| Shortcuts and icons | B1 to B8 | 6.75 (6.5 to 10) | 4.75 (4.5 to 7) |
| Community | A to M | 23 (18 to 35) | 13 (10 to 20) |
| **Total** | 27 lines and B1 | **60.75, about 61 (45 to 94)** | **46.75, about 47 (33.5 to 73)** |
| Without the community shelf in 1.0 (question 13 A) | | | 33.75 (23.5 to 53) |

</div>


Not in these totals: T-8652's remaining drawing; the tiled-background lines (T-8636, T-8653 to T-8656, T-8661 to
T-8663) and the theme lines (T-8699, T-8712 to T-8720), which other sessions own and size; and the Investors' own
steps.

**What it means for the release estimate.** The charter's line says likely July 2027 (range early April to late
November 2027). The company's last dated estimate was 2027-08-19 (12-04, T-7149, reported on #325); since 12-11 no
date is held, because the Investors are not targeting one (an Investor #325 c7427682106; `ops/milestones.json`,
row `release`). Counted the company's way, slot days only at 5 a week: with the recommended answer to question 13
(the community shelf in its own update after 1.0), this plan adds about **6.75 weeks (4.7 to 10.6)** to 1.0, on the
likely line from 2027-08-19 to about early October 2027. With the shelf in 1.0 it is about **9.4 weeks (6.7 to
14.6)**, to about late October 2027. None of this work was in the 12-04 estimate; it was asked for on 12-13. Nor are
the other lines asked for on 12-13 (the tiled backgrounds and the themes, above), which other sessions size: so
these dates are a floor, not a new likely date.
This plan decides no date. Ines re-runs `ops/plans/T-4266-release-range.py` with these figures once the Investors
answer, and the move is reported on the main thread.

## Cross-cutting points

### Files other sessions hold

Read with `python3 tools/claim_paths.py busy` at 7:07 PM ET 12-13; claims change, so each line reads it again
when it starts.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Files other sessions hold, scrolls sideways" style="--tw:1044px" markdown="1">

| Held | By | Lines here that touch it | What the plan does |
|---|---|---|---|
| `pywidget/ios/App/Layouts/HomeScreenGuide.swift`, `HomeScreenGridTable.swift`, `UITests/HomeScreenGuideLookUITests.swift` | lane b41 | T-8657 (`HomeScreenGuide.swift`: the guide pictures learn the box) | T-8657 waits for it, or starts with every other file and takes it after (the doc says the same) |
| `pywidget/ios/project.yml` | lane b54 | B4 (the Photos purpose string), B7 (the icon build setting); possibly C (the container's entitlement) | each waits for the claim to clear |
| `pywidget/ios/App/Projects/ProjectCards.swift`, `App/Pages/ProjectPage.swift` | lane b | community E (the Get copy's credit on its project page) | E waits for the claim to clear |
| `pywidget/ios/App/Builder/BuilderCanvasView.swift` | lane a3 | T-8658 reads it as the model | read only; if the ring and handles are shared rather than copied, that part waits for a3 |
| [`pywidget/docs/design/screen-themes.md`](../pywidget/screen-themes.html) and its drawing | lane b8 | the Gallery's Theme filter, T-8777's "Theme follows the page" | read when it lands; nothing here edits it |
| `creative/approved.md`, `log/rulings.md`, [`handbook/rules.md`](rules.html), `ops/plans/gallery-and-designer.md` | lane a3 | the Investors' answers are recorded there | the Operator records the answers; this plan edits none of them |

</div>


Not claimed, but shared by several lines here, so they go in turn: `LayoutEditorView.swift` (T-8657, T-8658, T-8659,
T-8777, B2), `LayoutEditorModel.swift` (T-8657, T-8658, T-8660, T-8777), `HomeScreenLayout.swift` and its reader
(T-8657, B3, and T-8653 and T-8716 from other sessions), `LayoutSteps.swift` (T-8657, B5, and T-8655),
`AIEditAppChanges.swift` (T-8776, T-8660), `Localizable.xcstrings` (every app line), and
`documents/app/home-screen-layouts.md` (T-8657 to T-8660, T-8777).

### T-8636 and the tiled-background lines

T-8636 (the proof of <span title="One product idea inside a lane. C1 is the lane&#x27;s first idea.">concept</span>, P0) and T-8653 to T-8656 and T-8661 to T-8663 are owned by other sessions and stay
theirs. Where they meet this plan:

- **T-8636** works in `LayoutPlacement.swift` and `HomeScreenLayoutStore.swift`. T-8777 and T-8658 edit
  `LayoutPlacement.swift`, so both start after T-8636 lands.
- **T-8653** (the tile set in the layout file) edits `HomeScreenLayout.swift`, its reader and its tests, as T-8657
  and B3 do. Its `tiles` key follows the version rule below.
- **T-8655** (Place and Check the join) edits `LayoutSteps.swift` and `LayoutStepsView.swift`, as T-8657 and B5 do.
- **T-8658's Background ›** menu item and the AI's tile set (T-8659, T-8660) need the tile set to exist: until T-8653
  lands, Background › offers Its own only, and the screen design file's tile set is read but not built.
- **T-8661** (the tiled ground in the Builder) waits for `builder-gaps/integrate2`; nothing here waits for it.
- **T-8662** (store, review and privacy words) holds the designer's review notes and the AI row's new line about
  the layout; see below.

**The layout file's version rule (the plan's rule; every line that adds a key follows it).** The reader refuses
any key it does not know, at every level (`HomeScreenLayoutReader.swift`: `keys(... optional: ["name", "style",
"progress"])` for the file, and the same check for the grid, a page, a cell, a dock place, an app, a widget and the progress part),
so a build that meets a key added after it was made calls the file damaged (`bad_key`; `bad_cell` for T-8657's box
on a page, a cell with neither app nor widget). The version check is older than any of these lines: every build since T-7487
refuses a version above its own `HomeScreenLayout.version` (1 today) as `newer_version`. So:

1. **Every new key raises the version.** A change that teaches the reader a key it refuses today, at any level,
   raises `HomeScreenLayout.version` by one in the same change. The numbers go in landing order: whichever of T-8657
   (the app box), T-8653 (`tiles`), B3 (`icon`) and T-8716 (the theme keys) merges first takes version 2, the next 3,
   and so on. No step fixes its number in advance.
2. **A file is written at the lowest version that holds what it uses.** A file with none of the new keys stays
   version 1, so every build reads it; a file whose newest key is the box is written at the box's version. An older
   build then refuses only the files that need a newer one, and refuses them as `newer_version`, not as damaged.
3. **A newer build reads every older version**, as the reader does today ("every file written earlier is still
   read").
4. **The tests in each such line:** the new key written and read back at the new version; a file without it written
   at the version before; and `HomeScreenLayoutTests`' newer-version cases, which write `"version":2` today (the
   reader's case and the store's two), moved to one above the new version.
5. **The AI's screen design file** (T-8659) is read by the same reader, so it carries the same versions.

`progress` (T-7490) was added at version 1, before this rule; nothing already written changes. One point is not
decided here: today the Home Screen row shows the same words for every refusal ("Your layout can't be read. Start
again to make a new one.", `HomeScreenRowSummary.swift`), `newer_version` included, so a raised version alone does
not make an older build say "made by a newer version". Whether `newer_version` gets its own line is a wording for
T-8657 to propose with its frames.

### Themes: T-8699 and T-8712

- T-8699 (whole-screen themes) is on lane b8's branch, not on main; T-8712 (the theme file) is not built. Until
  T-8712 and T-8713 (widgets drawn in any theme) land, the Gallery's Theme filter is Any and Paper (T-8776), and
  `colours.made_for` stays empty (T-8775) until T-8714's styles exist.
- The stored pictures (T-8776 b) are keyed by theme from the start, so a new theme only makes new pictures.
- T-8777's "Theme follows the page" needs T-8716's page theme; until then the picker opens on Any.
- T-8718 (themes through the AI) adds its tools to the layout's AI session, so it follows T-8659.

### Privacy policy

- **The Gallery and the designer** collect nothing new: the index, the stored pictures and the layout stay on the
  phone. The one new line: when the person uses the AI in the designer, the layout (cells, sizes, typed app names,
  the tile set) goes to Anthropic with their own key on Send. That line is T-8662's; it must be in the policy draft
  before T-8659 reaches a release build.
- **Shortcuts and icons:** no data is collected; B4 widens the Photos purpose string (add-only, as today).
- **Community** is the large change (K): for the first time the company holds items, maker handles, reports and an
  anonymous ID per person. It goes into `privacy-policy-draft.md` and `site/pages/privacy.md` as one rewrite with the
  public canvas's (T-8747, T-8767), whose drafts are on main. K reads T-8767's text first, so the two never disagree.
- One writer at a time on `privacy-policy-draft.md`: T-8662's line first, then K.

### App Review notes

[`pywidget/docs/release/review-notes-draft.md`](../pywidget/review-notes-draft.html) gains, each when its feature first ships: the designer, the tile sets
and the layout's AI tools (T-8662; 2.3.1, 2.5.8: nothing says PyWidget arranges the Home Screen); the icon pictures
for Add to Home Screen and the Shortcut tile (2.5.8, answered in the notes; added with T-8662's text, or by B5 if
T-8662 has closed); and the community shelf, the desk and the reviewer's demo steps (K, only in the build that turns
the shelf on; 2.3.1(a), 2.5.19). The Gallery's search needs no note of its own.

## What waits on the Investors


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: What waits on the Investors, scrolls sideways" style="--tw:874px" markdown="1">

| Gate | What | What it blocks |
|---|---|---|
| **The approve** (all of it) | The four designs, their frames, this plan and the recommended answers on the card | Every line here. With no answer, nothing is built |
| **Creative identity** (gate 2) | The ten colour swatches of the Colour filter; the example theme "Waves red" and the community items' example colours; the red waves (widget content from Evan's example); the DRAFT Yours chip in the picker; the shapes in designed icons; any alternate PyWidget icon (none is drawn) | The swatches: the Colour row (hidden until an item has colours of its own anyway). The Yours chip: that part of T-8777's picker (the person's widgets stay reachable through T-8657's stand-in). The icon shapes: B3 and B4. An alternate icon: B7 and B8. The red waves: nothing here, they are an example |
| **Real money** (gate 3) | The DMCA agent's fee (about $6 a filing, unverified, renewed every three years); possibly an API key with commercial terms for the desk's reading; possibly an EU or UK representative, if K finds one is required | The fee: the safe harbor, not the takedown route. The API key, or its alternative: the shelf's go-live. A representative: the shelf's go-live in the EU or UK. Each comes as its own card with a checked price; nothing is spent by the approve |
| **Sign-ins** (their hands) | In the CloudKit Console of `iCloud.app.pywidget`: deploy the schema, set its permissions, create the server key or take the Moderator role; Telemetry reads; publishing the support address | C's production records and H's writes; the shelf's go-live. Nothing before step C |
| **Their own steps before go-live** | Send the letter to Apple (#275); read and approve the Gallery rules, the terms with CC BY 4.0, the policy changes and the app's status wordings, once each; the privacy policy's controller line | The shelf's go-live, not the build |
| **Phone checks** (block nothing) | Three loops on one clock (T-8654), the battery hour (T-8663), Shortcuts' screens (B6), the community proof's TestFlight half (M) | Only the words that depend on them, before release |

</div>


## Where the four docs disagree

Found while merging them; none blocks the approve. On 12-13 (evening) each that was a contradiction, a wrong path or
a wrong fact was fixed in the docs themselves; the rest are left to the card or the line named, and say so.

1. **Report's reasons. Fixed.** gallery-search.md section 6 and its frame 06 drew four reasons; they now draw the
   eight of community-gallery.md 11.1, in its order. community-gallery.md's own frame 03 already drew the eight. F
   builds eight.
2. **Who sets a community item's colours. Fixed.** community-gallery.md 3.1 said the colours are found from the
   blocks and "can be changed" by the maker; it now follows gallery-search.md section 9: worked out from the
   drawing, not typed by the maker, checked at the desk. Its frame 01 drew them as a field to change ("Category,
   colours: Daily life, Ocean" with a chevron); it now shows the category as the field and the colours as found
   ("Blue"). "Daily life", the category in frames 01 to 03, was not in T-8774's category table; they now show
   "Words and quotes" (Morning words) and "Games and play" (Dice tray). D shows the
   colours without an edit.
3. **Stored pictures. Fixed.** community-gallery.md 5.3 said cards are kept as pictures in the app's cache and, in the
   next breath, "there are no stored pictures". It now says they are the Gallery's stored pictures (gallery-search.md
   section 10, T-8776's cache), and that no picture is uploaded or downloaded (ADR-006 13.3 item 4).
4. **The layout file's version for new keys. Fixed by the rule above** (Cross-cutting points): T-8657 raised it,
   T-8653 did not, B3 was silent. T-8657, T-8653 and B3 here point to the rule, and so do the designer doc's steps 3
   and 7 and its AI's screen design file, and the research doc's B3. **Open:** whether an older build's Home Screen
   row gets its own words for `newer_version` (today every refusal reads "Your layout can't be read"); T-8657
   proposes it with its frames.
5. **Earlier <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>. Left to the card.** gallery-search.md names #288 A (no server and no account in 1.0), #292 B
   (the reports address, takedown replies and DMCA decided later; the shelf can't open until they are) and the #274 A
   and #275 condition, and leaves them to T-8778. community-gallery.md's question 1 covers #274 A but names neither
   #288 A nor #292 B. The card asks them together (question 13).
6. **The designer doc has no question list. Left to the card.** Its decisions for the Investors are in its options
   tables, its "unless the Investors rule otherwise" and its "Open:" line; the card gathers six (questions 7 to 12).
7. **A host test target that didn't exist. Fixed.** Step I named `pywidget/ios/HostTests/`, which is no folder. The
   app's host tests are `pywidget/ios/Tests/`, the `PyWidgetTests` target, which runs hosted in the app (`TEST_HOST`
   in `pywidget/ios/project.yml`); step I and line I now name `pywidget/ios/Tests/GalleryDeskRender.swift`.
8. **"The Gallery tab of T-8657's Add". Fixed.** The redrawn T-8657 has no tabs (Add asks Widget or App, and Widget
   opens the picker). gallery-search.md's T-8777 now says it replaces the stand-in picker T-8657's Widget choice
   opens, its Files line says "its Widget choice" for "its Gallery choice", and its "What exists today" row says
   the Add sheet with Gallery rows was the first drawing, since redrawn.
9. **What waits for the letter to Apple. Left to the card.** community-gallery.md section 13 orders D to G after C;
   its question 1 recommends that D to G start once approved while C and H wait for the letter. Wave 5a reads both
   (above).
10. **"iOS 18 to 25". Fixed.** community-gallery.md 8.4 said iOS 18 to 25 have no age range; iOS went from 18 to 26,
   so it now says iOS 18. The card says iOS 18.

The redrawn frames pass their checks: `python3 -I draw.py --check` in `gallery-search/` (10 files) and in
`community-gallery/` (4 files), 0 problems each.

## Sources

Evan's ask and answers on #503 (c7681845644, c7682079976); `log/rulings.md` 2026-12-13 5:55 PM and 6:01 PM, and the
11-14 entries for #274, #277, #288, #292 and #293; the four docs and their frames (each `draw.py --check` passed at
d120de23c6: 10, 17, 4 and 3 files, 0 problems); `git show bed8c17cad:ops/plans/gallery-and-designer.md`;
`ops/board.md` (T-8652 to T-8663, T-8699, T-8712 to T-8720, T-8764 to T-8767, T-7996, T-7997);
`python3 tools/claim_paths.py busy`; `tools/merge.sh`, `tools/xc.sh`, `tools/runner_queue.py`,
`tools/macbook-runner/runner.py`, `tools/xcresult_shots.py`; `ops/plans/T-4266-release-range.py`,
[`ops/plans/pywidget/plan.md`](../pywidget/pywidget-plan.html), `ops/milestones.json`; `pywidget/ios/App/Layouts/HomeScreenLayoutReader.swift` and
the line counts of the files each line names.
{% endraw %}

</div>
