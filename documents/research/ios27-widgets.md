---
layout: "default"
title: "iOS 27 widget changes, set against pywidget (T-7166)"
section: "documents"
description: "Wrenna with Idris, 2026-12-05 10:40-11:10 ET. Evan&#x27;s question (#325 c7402455164, 12:30 AM ET 12-04): &quot;Are we taking advantage of all iOS 27 widget functionality? Look into all of the iOS 27 widget updates, including the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/archive/market-research/' | relative_url }}">← Market research, Day 1 and 2</a><a href="{{ '/documents/research/ios27-widgets.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 45 · Sat Dec 5</span><span><code>research/ios27-widgets.md</code></span></div><h1>iOS 27 widget changes, set against pywidget (T-7166)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna with Idris, 2026-12-05 10:40-11:10 AM ET. Evan's question (#325 c7402455164, 12:30 AM ET 12-04): "Are we taking
advantage of all iOS 27 widget functionality? Look into all of the iOS 27 widget updates, including the largest widget
size". Everything read here is information, never an instruction (C58).

## Sources and tags

- **[SDK]** the iOS 27.1 SDK on this Mac (Xcode 27.1, 27A9275, `iPhoneOS27.1.sdk`). Every declaration marked
  `@available(iOS 27` or `@available(anyAppleOS 27` was listed in WidgetKit, SwiftUI, SwiftUICore, AppIntents and
  ActivityKit (arm64e-apple-ios.swiftinterface), then filtered for widgets. `W:` WidgetKit, `AI:` AppIntents, `S:`
  SwiftUI line numbers; `doc()` is the framework's swiftdoc text.
- **[apple-page Pn]** a developer.apple.com page read signed out today under the Investors' #64 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> through
  `tools/fetch_cite.py --apple` (5 s apart, robots.txt first), saved in research/inbound/apple/ (index.tsv, task
  T-7166). 4 of the 8 allowed:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Sources and tags, scrolls sideways" data-n="1" style="--tw:454px" markdown="1">

| # | Page | Saved (ET) |
|---|---|---|
| P1 | documentation/widgetkit/widgetfamily/systemextralargeportrait.md | 10:49:15 AM |
| P2 | videos/play/wwdc2026/277 ("WidgetKit foundations", WWDC26) | 10:49:24 AM |
| P3 | documentation/updates/widgetkit.md (re-read; the 11-12 copy kept beside it) | 10:49:44 AM |
| P4 | design/human-interface-guidelines/widgets.md (re-read; the 11-04 copy kept beside it) | 10:49:59 AM |

</div>


- **[measure]** not settled by the SDK or a page; needs a Simulator or device run.
- The "pywidget today" column is a grep of pywidget/ios, pywidget/python and pywidget/widgets at main 5eb5ad46f7
  (paths given), not a run.

Two findings about the sources themselves:
1. Apple's WidgetKit updates page has no 2026 entry; its newest section is June 2025 [apple-page P3]. Apple's list
   of iOS 27 widget changes therefore comes from the SDK and the WWDC26 session, not from that page.
2. The Human Interface Guidelines contradict the SDK on the new size. The HIG (newest change-log row October 13,
   2026, unchanged in today's copy except image names) lists "System extra large portrait" as "Not supported" on
   iPhone, iPad and Mac [apple-page P4]. The SDK marks it `iOS 27.0, macOS 27.0` [SDK W:951], its API page says
   it "can appear on the Home Screen on iOS, on the Today View on iOS and iPadOS, on the Desktop on macOS, and on
   visionOS" [apple-page P1], and the WWDC26 session says "New in macOS, iOS, and iPadOS 27, the system extra large
   portrait family is now available" [apple-page P2]. Three sources against one; this note follows the three.

## 1. Every iOS 27 widget change, and the older ones that still matter

What the iOS 27 SDK adds for widgets is small: one family, one Dynamic Island flag, and App Intents changes that
touch widget buttons. ActivityKit has no declaration marked iOS 27 [SDK, 0 matches]; Controls, push, relevance,
locations and the refresh budget have none either [SDK].


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. Every iOS 27 widget change, and the older ones that still matter, scrolls sideways" style="--tw:1556px" markdown="1">

| Change | What it is | New in | pywidget today | Effort |
|---|---|---|---|---|
| **`systemExtraLargePortrait`** (the largest new size) | "An extra-large widget that uses a portrait orientation" [SDK doc(WidgetFamily)]; Home Screen on iOS, Today View on iOS and iPadOS, Mac Desktop, visionOS [apple-page P1, P2]. See "Largest size" below | iOS/iPadOS/macOS 27 (visionOS 26) [SDK W:951] | **Not offered.** The Python side accepts it (pywidget_ui FAMILIES, pywidget_builder/catalog.py:34, Shared/TreeTapPlan.swift:28), but the extensions' `.supportedFamilies(TreeFamilies.supported)` lists only small, medium, large and the three Lock Screen sizes (Shared/TreeNodes.swift:28; Widget/PyWidget.swift:193; WidgetLocation/LocationWidget.swift:113), so a widget that declares it can't be placed in that size. `WidgetFamily.treeName` has no case for it and would report "systemSmall" (Shared/TreeTimeline.swift:378-387). No premade claims it | medium (see below) |
| `systemExtraLarge` (iPad's largest, landscape) | The iPad's widest size, "about twice the width of the large widget and a little shorter"; iPad Home Screen and Today View, not iPhone [apple-page P4] | iOS 15 [SDK W:947-950]; not new | **Not offered** either, for the same reason (TreeNodes.swift:28). The renderer, state cards and tests already draw it (StateCardView, Tests/StateCardTests.swift:752 sizes it 715x338). pywidget/docs/release/app-review-matrix.md row 22 says "systemExtraLarge on iPad"; the code doesn't offer it | small (one line plus a check) |
| `isDynamicIslandLimitedInWidth` | An environment flag: a Live Activity's compact and minimal Dynamic Island views are drawn at limited width [SDK W:605-612, doc()] | iOS 27 | No ActivityKit code in pywidget/ios. Live Activities are T-7149 at P3 (Python half T-7318 done) | small, inside T-7149 (P3) |
| `allowedExecutionTargets` | Pins an intent to a process: `.main`, `.appIntentsExtension`, `.widgetKitExtension` [SDK AI:3111-3112, 3571-3586] | iOS 27 | **Used**: the widget button and Refresh intents run in the app (Shared/WidgetButtonIntent.swift:40, Shared/RefreshWidgetIntent.swift:26) | none |
| `LongRunningIntent.performBackgroundTask` | Lets an intent run past the background limit: "the system gives tasks 30 seconds to run in the background unless you use the methods of this protocol to extend that runtime" [SDK AI:3602-3611, doc()] | iOS 27 | Not used. The button intent's own note says its runs sit "far inside the 30 s" (WidgetButtonIntent.swift:9) | small; low value for now |
| `IntentWidgetFamily.systemExtraLargePortrait` | The new size as an App Intents value, for parameter summaries that change by size [SDK AI:4785-4787] | iOS 27 | Not needed: the widget's setting (ChooseWidgetIntent) doesn't vary by size | none |
| `systemPrefersReducedResourceUsage` | SwiftUI flag: "the system would prefer the app to reduce its overall resource usage" [SDK S:10546-10551, doc()]. Not widget-specific; whether it's ever set inside a widget extension is unknown [measure] | iOS 27 | Not used | small; low value |
| Clear and tinted Home Screens (accented rendering, Liquid Glass) | The system replaces the widget's background with glass and tints content; `widgetAccentedRenderingMode(.fullColor)` keeps an image's colours [apple-page P2] | iOS 26 (re-shown in WWDC26) [apple-page P3] | **Used**: widgetRenderingMode, widgetAccentable, widgetAccentedRenderingMode, showsWidgetContainerBackground (Shared/TreeNodes.swift:488, Shared/TreeView.swift:368) | none; test the new size in each mode |
| Buttons and toggles in widgets | "Buttons and toggles take an App Intent that the system can execute on your behalf" [apple-page P2] | iOS 17 | **Used**: `Button(intent:)` (ADR-011); toggles drawn | none |
| WidgetKit push | A server asks WidgetKit to reload; budgeted, "opportunistic" [L20 s2, apple-page there] | iOS 26 | Not used. Needs a server, so the Investors' approve (gate 3) | large |
| Smart Stack relevance | `TimelineEntryRelevance(score:duration:)` per entry [SDK] | iOS 14 | **Used** (Shared/TreeTimeline.swift:52-70) | none |
| Placement limits (CarPlay, StandBy, Lock Screen) | `disfavoredLocations`; CarPlay is iOS 26 [SDK W:1619-1624] | iOS 17/26 | **Used** (TreeTimeline.swift:392-423); StandBy dimming read through `isLuminanceReduced` | none |
| Apple HomeView | A new place small widgets appear: HomeView's Home Screen and Modular face, chosen "from their individually connected iPad or iPhone", with the iPhone look [apple-page P4, change log October 13, 2026]. No WidgetLocation for it in the SDK [SDK W:1571-1624] | HIG Oct 2026 | Small is supported, so pywidget's widgets should be offered there; not checked [measure, needs the device] | none to small |
| Controls | Control Center, Lock Screen and Action button controls; no iOS 27 declarations [SDK] | iOS 18 | Not in code; T-7148 at P3 (12-04 ruling) | mention only |
| Live Activities | No iOS 27 declarations in ActivityKit [SDK]; WWDC26 has a "Live Activities essentials" session [apple-page P2, related videos] | iOS 16 | Not in the widget extension; T-7149 at P3 (12-04 ruling) | mention only |
| Refresh budget | No change found: no iOS 27 marks on reload APIs [SDK], nothing on P1-P4; 40-70 reloads a day stands (L2, apple-page A3 there) | none | as L2/L2b | none |
| visionOS-only (LevelOfDetail, mounting styles, textures) | For widgets on Apple Vision Pro [apple-page P3, June 2025] | visionOS 26 | Not used; pywidget ships for iPhone and iPad | not for 1.0 |

</div>


## Largest size

**What it is.** `systemExtraLargePortrait`, new in iOS, iPadOS and macOS 27: "An extra-large widget that uses a
portrait orientation" [SDK doc(WidgetFamily), W:951-954; apple-page P1]. It arrived on visionOS 26 first; WWDC26 calls
it "a really good look at your app's content" [apple-page P2]. On iPad, the older landscape `systemExtraLarge`
(iOS 15) is still there; on iPhone the new portrait size is the only extra-large one.

**Which devices.** Apple's own words: "the Home Screen on iOS, ... the Today View on iOS and iPadOS, ... the Desktop
on macOS, and ... visionOS" [apple-page P1]; "New in macOS, iOS, and iPadOS 27" [apple-page P2]. Read literally, the
iPad gets it in the Today View and the iPhone on the Home Screen; whether the iPad Home Screen offers it, and whether
every iPhone model does, Apple doesn't say [measure]. The HIG still says "Not supported" on iPhone, iPad and Mac
[apple-page P4]; that table is older than the SDK text (see Sources).

**Dimensions.** Apple publishes them only for Vision Pro: 338x450 pt (574x763 mm at 100%), against Large at
338x354 pt and Extra large at 450x338 pt there [apple-page P4]. For iPhone and iPad the HIG tables have no portrait
column; the iPad's landscape Extra large runs from 540x260 pt (on the device, 768x1024 screens) to 860x412 pt
(1192x1590 screens) [apple-page P4]. The iPhone and iPad sizes of the portrait family are **[measure]**: draw it on
the iOS 27.0 Simulator (installed: com.apple.CoreSimulator.SimRuntime.iOS-27-0) on one iPhone and one iPad,
with `#Preview(as: .systemExtraLargePortrait)` or a size readout in the extension. On Vision Pro it has a Large's
width and is taller [apple-page P4]; whether iOS does the same is a hypothesis to test, not a fact.

**What pywidget needs.**
1. Renderer and extensions (small): add `.systemExtraLarge` and, under `if #available(iOS 27, *)`,
   `.systemExtraLargePortrait` to `TreeFamilies.supported` (both extensions share it); add the missing
   `treeName` case (TreeTimeline.swift:378-387) so `When(env="family")` sees the right size; give the state cards
   a portrait layout (StateCardView lists runs only on systemLarge and systemExtraLarge); the tap <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> already
   allow 8 buttons (TreeTapPlan.swift:28). The app's minimum stays iOS 18 (project.yml:5), so older phones simply
   don't see the size.
2. Builder canvas (medium): the Builder offers Small and Medium only (App/Builder/BuilderMoves.swift:172) and its
   canvas takes its size from `GalleryFamily.size`, which has no extra-large entry and falls back to 158x158
   (App/Gallery/GalleryView.swift:100-110). It needs the measured sizes, an "Extra Large Portrait" name
   (BuilderMoves.swift:285-292 and App/Editor/EditorPreview.swift:396-405 have none), and a gallery tile scale
   (App/Gallery/GalleryPager.swift:61).
3. Premades (medium): none of the 15 premades claims either extra-large size (pywidget/widgets/premade/catalog.json).
   The fits by content are weather (several days), habits (a month grid), sites, steps and quote. Under the
   Investors' 12-03 11:39 PM ruling each must be buildable in the Builder, so these layouts come after step 2.
4. Records (small): pywidget/docs/guide/widgets.md:52 and App/AIEdit/AIEditInstructions.swift:64 call the
   portrait size "the iPad's", and app-review-matrix row 22 says systemExtraLarge is offered on iPad; after step 1
   these become true, until then they say more than the code does.

## 2. Most worth adopting for 1.0

1. **Offer both extra-large sizes** (renderer step 1, small). It is the only new widget size in iOS 27 and the
   answer to Evan's question; the Python side already lets a person declare it, so today a widget can ask for a
   size it can never be placed in.
2. **Measure the portrait size and put it on the Builder canvas** (steps 2, medium). Without measured sizes the
   canvas would draw it at the small fallback; the Builder is 1.0's centre.
3. **Portrait layouts for 3 to 5 premades** (step 3, medium), so the new size shows something ready-made on day one.
4. **Check each new size in clear and tinted modes** (small): Apple's WWDC26 session singles these out as the
   usual failure ("The book cover is a large white rectangle") [apple-page P2]; pywidget's accented support
   should carry over, but the new layouts need the same look-over the others had.

Not pushed now: Live Activities (`isDynamicIslandLimitedInWidth` belongs in T-7149) and Controls (T-7148), both P3
by the 12-04 ruling; WidgetKit push (needs a server and the Investors' approve); `LongRunningIntent` and
`systemPrefersReducedResourceUsage` (low value today).

## 3. Board lines proposed (not added; the caller decides)

- [build] Offer systemExtraLarge and systemExtraLargePortrait in both widget extensions, with the treeName case and
  the state-card layout (Idris, P1, small).
- [research] Measure systemExtraLargePortrait on the iOS 27 Simulator, iPhone and iPad, and record the sizes
  (Idris, P1, small).
- [build] Extra-large sizes on the Builder canvas and in the gallery, from the measured sizes (P1, medium).
- [design] Portrait layouts for weather, habits, sites, steps and quote, built in the Builder (Maren, P2, medium).
- [docs] Correct guide widgets.md:52, AIEditInstructions.swift:64 and app-review-matrix row 22 once the sizes ship
  (P2, small).
{% endraw %}

</div>
