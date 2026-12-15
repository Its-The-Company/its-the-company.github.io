---
layout: "default"
title: "Stills for Gallery and Projects cards: findings and plan"
section: "documents"
description: "Paths are relative to pywidget/ios/. I only read the code. Nothing was built or run."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/projects-stills.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 54 · Mon Dec 14</span><span><code>ops/plans/projects-stills.md</code></span></div><h1>Stills for Gallery and Projects cards: findings and plan</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Paths are relative to `pywidget/ios/`. I only read the code. Nothing was built or run.

## 0. The headline

- **Gallery already shows stills, as of today.** T-8776 slice (b) (`App/Gallery/GalleryPictures.swift`) landed on main at 7c75d2f70b (12-14 5:00 PM). Any build the Investors have from before that drew live tiles. What is left in the Gallery is the cost of making the stills the first time (§2).
- **Projects still draws every card live.** This is where the real work is.

## 1. How each card is drawn now

**Gallery** (`App/Gallery/GalleryView.swift`)
- Screen: `GalleryView` (:373), with `ScrollView` and `front()` (:483) and `tiles()` (:600).
- Tile: `GalleryTile` (:704), Equatable, uses `GalleryPicture` (:736).
- `GalleryPicture` (`GalleryPictures.swift:273`) shows a cached PNG and a spinner while it is missing.
  - The PNG comes from `GalleryWell` rendered through `ImageRenderer` (:241) from the bundled sample tree. No Python runs.
  - Cache: memory `NSCache` plus `Caches/gallery-pictures/<build>/`.
  - Key: item, SHA of the tree, family, pixel size, dark, theme, mode, Dynamic Type.
- Only the open detail sheet runs live (`GalleryModel.open`, `GalleryPreview.swift:354`).

**Projects** (`App/Projects/ProjectsView.swift:62` → `ProjectBrowser.swift:251` → `ProjectCardsList` :328, a plain `List` at :489)
- Card: `ProjectCard` (`ProjectCards.swift:181`) → `ProjectCardField` (:227) → `ProjectPartTile` (:269).
- **A widget part is live SwiftUI.** `GalleryWell(...).scaleEffect` (:310) draws the full-size tree and scales it down to 60 pt. Each time it draws, it also:
  - runs `TreeTimelinePlanner.entries(now:)` (`GalleryView.swift:279`);
  - decodes bitmaps on the main thread (`Shared/TreeNodes.swift:550`, `Data(base64:)`, file read, `UIImage(data:)`);
  - redraws every frame if the widget has an animation node (`TimelineView(.animation)`, `Shared/Animation/InAppFrames.swift:25`, used from `TreeAnimation.swift:204/254/277/337`), a timer progress bar (`TreeNodes.swift:403`), or `Text(timerInterval:)` (`TreeView.swift:1305`).
- **A Page part is live.** It calls `PageDocument.decode(tree)` twice in `body` (`ProjectCards.swift:318,321`, a JSON decode on the main thread on every draw). Then `TreeNodeView` draws the whole Page 320 pt wide and scales it to 45 pt (:324).
- Compact row: same pattern (`ProjectRows.swift:114`).
- Python: only `ProjectSampleQueue`, for cards on screen, after 1 s with no scrolling (`ProjectSampleRuns.swift` decision 2). It does not run during a scroll.

## 2. Other per-frame or per-appear costs

- `ProjectSummary.Widget.family` (`ProjectListing.swift:44`) **decodes the whole tree JSON on every access**. It is read by `part.width` → `ProjectCardLayout.fit` (`ProjectCards.swift:168,239`) and 3 more times in `ProjectPartTile`, on every card draw.
- A sample run landing replaces `browser.summaries[i]` (`ProjectBrowser.swift:129-138`, an `@Observable` array). That re-runs `ProjectListFilter.shown` and every visible card. `ProjectCard` is not Equatable.
- `ProjectCardField` stores its width with `onGeometryChange` (`ProjectCards.swift:264`), so each card lays out twice when it appears.
- `ProjectCardPart.parts(of:)` is rebuilt in each `body` (:234).
- `HomeScreenRow(library: LayoutWidgetLibrary(summaries:))` is rebuilt on each list redraw (`ProjectBrowser.swift:497`). This one is small.
- Gallery:
  - Up to 60 tiles sit in a **non-lazy** `VStack` (`GalleryView.swift:609`, `GalleryPager.swift:183`). Every tile's picture `.task` starts at once, and the cache misses run `ImageRenderer` back to back **on the main actor** (`GalleryPictures.swift:210-231`). The first open hitches.
  - The cache folder is per build and other builds' folders are deleted (`GalleryPictures.swift:13,160-170`). **Every TestFlight update makes all the pictures again**, with spinners and hitching on the first visit.
  - Exact pixels are in the key, so an iPad rotation or Split View width change makes new pictures.

## 3. What can be reused

- `GalleryPictures` / `GalleryPicture` / `GalleryPictureKey`: the whole still pipeline (memory and disk cache, made once per key, a failure remembered, spinner or outline while missing). Tested in `Tests/GalleryPicturesTests.swift`.
- `ProjectPreviews.keep/record/write` (`ProjectListing.swift:540-570`): **every** place a card's tree is saved goes through it. That includes the Builder save (`BuilderScreen.swift:998`), project setup runs (`ProjectSetup.swift:350`), Page runs (`ProjectPage.swift:220`), the editor (`EditorPreview.swift:341`), Gallery Get (`GalleryGet.swift:185`), sample runs (`ProjectSampleRuns.swift:97`) and AI edits. This is the "on save/install" hook.
- `PageTreeCache` (`App/Pages/ProjectPage.swift:405`) and `PreviewTreeCache` (`App/Gallery/PreviewTreeCache.swift`).
- `HomeScreenGuideView.swift:85`: `ImageRenderer` plus a deterministic PNG writer (GuidePNG).
- Scroll budget: `UITests/ScrollSmoothnessUITests.swift` with `ScrollProbe` (`App/FrameMonitor.swift`). It probes Projects and the Gallery (twice), budget 5% dropped frames and 150 ms. Snapshot tests: `Tests/PremadeSnapshotTests.swift`, `GalleryModesSnapshotTests.swift`.

## 4. Design

- **One store.** Generalise `GalleryPictures` into `TreePictures`, with a drawing kind: `.widget(family, mode)` or `.pageCrop`.
  - Key: owner (Gallery item id, or `projectID/output`), SHA-256 of the tree bytes (the content hash), family or `page`, pixel size, light/dark, Dynamic Type, theme, `drawing` version, and **the start date of the timeline entry in force**, so a still moves on with its timeline.
  - Files: `Caches/tree-pictures/d<drawing>/<owner-hash>/<key>.png`.
  - When a new hash is written for an owner, delete that owner's older files.
  - Drop the build number from the folder. Keep only `drawing`, and bump it when the renderer changes, so a TestFlight update does not throw every picture away.
- **When stills are made.**
  - (a) **On save**: `ProjectPreviews.record` posts a "tree changed" event. A MainActor warm-up queue renders the default sizes (iPhone 60 pt card, the current appearance and type size) at `.utility`, one per run-loop turn (`await Task.yield()` between renders), and only while no scroll is in progress (re-use `ScrollProbe`/`quietSeconds` from `ProjectSampleQueue`).
  - (b) **On first show** if a key is still missing, through the same queue, cards on screen first.
  - (c) Gallery: warm up all tiles from `loadIndex()` once the screen is quiet.
- **While a still is missing**: a skeleton of the part's own shape (the `ProjectNotDrawn` outline, without the words) rather than a spinner, so 20 spinners don't animate at once. Lock (`ProjectPartLocked`), stale, Sample and failing marks stay **live overlays** and are never baked into the PNG. The Pro lock is checked before the picture, as now.
- **Light/dark**: widget wells are fixed by mode (light in Full colour), but the Page crop uses theme tokens. Key both by `colorScheme`. Make only the current appearance; make the other when it changes.
- **Dynamic Type**: already in the key. At accessibility sizes, make the still only when it is first shown.
- **iPad**: round the pixel size up to set buckets per family (60, 80, 124, 150, 194 pt × scale) and let `Image.resizable` scale it down, so rotation and Split View don't make new pictures.
- **Pages and widgets**: the same store. A Page is a 320-pt render cropped to its top 4:3, keyed `page`. Pages have no sample run, so they show the skeleton until the Page is opened, as now.
- **Animations and timers**: the still is the frame at the time it was made (ImageRenderer draws "now"). The card already says when it was drawn. Full motion is on the project page, in the Builder and in the Gallery detail.
- **Tap**: no change. The picture sits inside the same tile. `onTapGesture` sends the tap to `land(s, part:)` and `ProjectLanding` (`ProjectBrowser.swift:742`), which opens the live Builder, Page or project page. Keep the `projectCard.<part.id>`, `project.<name>` and `gallery.tile.<id>` identifiers.

## 5. Board

- **T-8776** (ops/board.md:51) is open: "stored pictures while scrolling". Slice (b) is on main and the task waits for its seen run (`ops/board_notes/T-8776.md`, 12-14 6:30 PM).
- **T-4183** (:216) still says "each with a live preview". Its wording is out of date.
- No line covers Projects stills. **T-8863** (:62) is waiting for its lock on `ProjectCards.swift` to clear, so plan around it.

## 6. Mergeable chunks

1. **Quick wins in Projects, no stills yet.** Store `family` in `ProjectSummary.Widget` at listing time, off the main thread (`ProjectListing.swift`). Decode the Page once (a `PageTreeCache`-style keyed cache). Make `ProjectCard`/`ProjectCompactRow` Equatable and add `.equatable()`. Build `parts` once.
   Tests: extend `ProjectListingTests` (family read without decode). A cost test like `GalleryCostTests` (decodes per card draw = 0).
2. **`TreePictures` store.** Move `GalleryPictures.swift` to `App/Pictures/TreePictures.swift`. Folder without the build number, owner pruning, size buckets, the timeline entry in the key, a `.pageCrop` drawing. Gallery behaviour stays the same.
   Tests: carry `GalleryPicturesTests` over, plus: an update keeps the pictures, a new hash prunes the old file, a page crop is drawn, a change of timeline entry gives a new key.
3. **Warm-up queue.** Hook it into `ProjectPreviews.record`, wait for a quiet scroll, one render per turn. Make the Gallery `tiles()` lazy at any count (keep the T-5895 accessibility check) or rely on the warm-up.
   Tests: unit tests (renders yield, none while scrolling).
4. **Projects cards use stills.** In `ProjectPartTile` (`ProjectCards.swift:303-332`) and `ProjectRows.swift:111-125`, replace the live `GalleryWell`/`TreeNodeView` with `TreePicture`. Keep the skeleton and the overlays.
   Tests: `ProjectBrowserUITests` (a card shows `projectCard.<id>` and a tap still opens the Builder). Seed a Page and an animation widget into `ScrollSmoothnessUITests` (`PW_SEED_*`). Today it seeds only premade Gets, so neither costly case is measured.
5. **Docs.** Update `documents/app/scrolling-smoothness.md` and `documents/app/projects-page.md`, and correct T-4183's wording.

Release check: a seen run on an iPhone, light and dark, default and AX3 text, an iPad in Split View, and Projects with 30+ projects including Pages and Test: Animation.
{% endraw %}

</div>
