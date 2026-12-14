---
layout: "default"
title: "T-4468: the phone check for the premade settings, build 14"
section: "documents"
description: "Rewritten by Idris, 2026-12-05, for build 14 (0.1 (14), uploaded Sat 12-05 at 3:11 PM ET from main e90d9bcfc47d, ops/testflight-internal.tsv). It replaces the 11-19 plan, which no build since 13 could follow: setup left\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4468-phone-check.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 45 · Sat Dec 5</span><span><code>ops/plans/T-4468-phone-check.md</code></span></div><h1>T-4468: the phone check for the premade settings, build 14</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Rewritten by Idris, 2026-12-05, for build 14 (0.1 (14), uploaded Sat 12-05 at 3:11 PM ET from main e90d9bcfc47d,
ops/testflight-internal.tsv). It replaces the 11-19 plan, which no build since 13 could follow: setup left the Gallery
(T-6331), then the project's page (T-7105), and only Habit tracker is Pro-tagged (T-4692).

The steps a person follows are in the card, `ops/requests/t4468-premade-pages-phone-card.md` (an Investor test card,
`ops/requests/investor-test-issue-template.md`). It is meant to be build 14's one iPhone-check issue: any other check
on build 14 is added to that card, in the order it is done, before it is posted. The Operator posts it
(`tools/request_card.py`, "The Operator posts it"); it passed `request_card.py --action` on 12-05. Since the 11-29
<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> a phone check blocks no work; this one blocks only closing T-4468.

This file says where each step comes from in the code at e90d9bcfc47d, what the Simulator tests already cover, and
what was left out. Nobody has run these steps on a phone yet.

## Seen on the iPhone 17e Simulator: the line's Done when (12-14)

Since Ines's note of 12-10 on the line (T-6256; an Investor #325 c7266537020, `log/rulings.md` 2026-11-29 8:54 PM), no
phone proof gates T-4468: its Done when is read on its tests and the iPhone 17e Simulator. This check is now an item
on the Investors' TestFlight list (#422) and blocks nothing. What the Simulator showed, each premade got from the
Gallery, opened, its card tapped, its input set on the Builder's Setup, and the widget there drawn by one run of the
copy's own file, which reads the same `scripts/<key>/premade.json` a placed widget's next run reads:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Seen on the iPhone 17e Simulator: the line&#x27;s Done when (12-14), scrolls sideways" style="--tw:1358px" markdown="1">

| Premade | Input set on Setup | The widget on Setup (what the test waits for in its words; what the shot draws) | Test | Shot |
|---|---|---|---|---|
| Countdown | an event added, "Setup 972522", Dec 18 | the event's name; draws "Setup 972…", 7 days, Fri, Dec 18 | ProjectSetupUITests.testGetFromGalleryThenSetUpInTheBuilderAndSeeTheChangeOnSetupAndEdit | `t4468-1-countdown-setup.png` |
| Sky (Sun) | Place: Lisbon, for the sample London | "Lisbon"; draws Sunrise 7:44 AM, "in 42 min, 54 sec · L…" (the name cut at Small) | PremadePageUITests.testSkyTakesItsPlaceOnSetupAndItsWidgetNamesIt | `t4468-2-sky-setup.png` |
| Overlap clocks | a place added: Tokyo | "Tokyo"; Small draws its first three (New York, London, Berlin) | PremadePageUITests.testOverlapClocksTakesAPlaceOnSetupAndItsWidgetNamesIt | `t4468-3-overlap-clocks-setup.png` |
| Distance | the first place changed to Lisbon | "Lisbon, 1,618 kilometers, south of you, as of 6:04 PM" | PremadePageUITests.testDistanceTakesAPlaceOnSetup | `t4468-4-distance-setup.png` |
| Habit tracker | the habit Read renamed Swim laps | "Swim laps"; draws Swim laps, 5 day streak | PremadePageUITests.testHabitsTakesAHabitOnSetupAndItsWidgetNamesIt | `t4468-5-habits-setup.png` |
| GitHub repository | swiftlang/swift, for the sample python/cpython | "swiftlang/swift, 70,687 stars, 9,734 open issues, CI passing" | PremadePageUITests.testGitHubTakesItsRepositoryOnSetup | `t4468-6-github-setup.png` |
| Shortcuts launcher | a shortcut added: Lights off | "Lights off"; Small draws its first (Good morning) | PremadePageUITests.testShortcutsTakesAShortcutOnSetupAndItsWidgetNamesIt | `t4468-7-shortcuts-setup.png` |

</div>


The shots are in `pywidget/app-guide-shots/`. Six come from the 12-11 run (`ops/runs/xcodebuild-20261211-014622.log`,
those six tests passed; 5ec52f2e52) and Distance from the 12-12 run of 6:02 PM, where it passed (ff36eb5d82; its log
is not on this branch, the commit names it). Pernille ruled
the Distance change (46501714ba) acceptable in her review 0e07a4ac1f ([`pywidget/docs/reviews/t4183-1df22cde-pernille.md`](../pywidget/t4183-1df22cde-pernille.html)).
Seen on the Distance shot and left to its own lines: Units showed Miles while the widget said kilometers (T-8372,
T-8375). What no Simulator shows is still the phone's part, on the Investors' list: a widget placed on a real Home
Screen redrawing after a change, the phone's own location, and a real shortcut running.

## What changed since the 11-19 plan

- **Setup is in the Builder.** Gallery is View and Get only (T-6331). Get, then Open, shows the copy's project page; a
  tap on the widget's card opens the Builder on **Setup**, with the widget at the top and the copy's settings, When
  tapped and Buttons under it (T-7105, BuilderScreen.swift; documents/app/builder.md). The settings write the copy's
  own `scripts/<project id>.<premade>/premade.json`, never the premade's.
- **No Pro step.** pro-flags.json tags only `habits` Pro. Get works on a Pro-tagged premade without Pro, and its copy's
  settings are free (GalleryGet.offered, ProPremadeCopy; GalleryView's get.free and get.pro lines). The Developer mode
  Unlock Pro step is gone.
- **Copies start on samples** (PremadeSamples.swift): Countdown Concert, Trip, Birthday; Sky London; Distance <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">Park</span> and
  Station; Habit tracker Read, Walk, Stretch; Shortcuts Good morning, Focus, Home; GitHub python/cpython. Overlap
  clocks lists its declared New York, London, Berlin as real rows. The steps start from those. Distance takes 3 places,
  so the samples are deleted first (step 14).
- **Two premades were reworked.** Sunrise and sunset is **Sky** (sun.py), its times in the saved place's own zone
  (T-5936). World clocks is **Overlap clocks** (clocks.py), Places with City, Name, Work Starts and Work Ends.
- **Dropped, by the Investors' 12-01 ruling on #414** (no VoiceOver or large text checks on a phone until close to
  release): the Larger Text step (old 5.4) and the VoiceOver step (old 5.11). I also left out Reduce Motion (old 5.10),
  an accessibility setting of the same kind; it waits with #414. Old 5.13 ("put things back") went with them.

## Where each card step comes from (e90d9bcfc47d)

- "Get one": GalleryView.getRow (Get, Added, "Added to Projects as …", Open, "Add another copy as …");
  ProjectSetupUITests.testGetFromGalleryThenSetUpInTheBuilderAndSeeTheChangeOnSetupAndEdit (Get, Open, card, Setup).
- "Place one": WidgetPlacement.offered and ownTitle. A copy is an own widget named by its last tree's name; when a
  premade has the same title the list shows it as "Countdown (<its key>)", the key `<project id>.countdown`. The plain
  name is the premade's own widget, which reads `scripts/pywidget.premade.countdown/`. A locked premade (Habit tracker
  without Pro) is not listed, so then the copy is the only "Habit tracker". Someone with several copies sees several
  bracketed entries.
- 1, 2: catalog.json Countdown settings; SettingsPage footer (page.sample.list); ItemEditor date row: a new event starts
  with Time on (`withTime` is true while `all_day` is unset), hence "turn Time off". countdown.py: Small shows the
  pinned event or the soonest, so Phone test (3 days) beats Concert (9).
- 1 (size control): BuilderSetupDisplay draws BuilderMoves.Words.size for each family the tree claims, and that names
  only Small, Medium, Large and Extra Large; any other family shows its raw id. Countdown's tree claims
  accessoryCircular, accessoryRectangular and accessoryInline, so the control likely reads "accessoryCircular" and the
  rest. Read from the code only, not seen on a Simulator; the step asks for the names so the phone answers it.
- 4, 5: a copy's whole-widget tap is `pywidget://w/<key>` (WidgetTapLink), a script target. With no When tapped choice
  WidgetTapRouting opens its file (the Setup row reads "Opens its code"). "Open its Page" (WidgetActionSetting, offered
  for a copy with a Page) routes to `.projectPage`, the project with its Page pushed. Back to the Projects list first,
  since an open Builder takes the link itself (BuilderScreenModel.takeLink).
- 6: PageStrings page.cd.dup; the editor's Save is disabled while a check refuses.
- 7 to 10: sun.py settings (Use Current Location toggle, place row, Name on Widget); PlaceRow and PlacePicker ("City");
  sun.py names a fix "Here". Sunrise and sunset for Lisbon 12-05 to 12-09 by the NOAA formula: 7:39 to 7:43 AM and
  5:15 to 5:16 PM, Lisbon's time (UTC). PremadePageUITests.testSkySheetDrawsLisbonInLisbonsOwnTimeOnANewYorkPhone.
- 11 to 13: clocks.py settings and its declared default. The City pick does not replace a Name the sheet didn't copy
  (T-4639), so the step changes Name by hand.
- 14 to 18: distance.py settings (max 3, Use Current Location first in its place picker, Units Kilometres or Miles) and
  notices ("No saved places", "Open PyWidget once to take a fix."). The item sheet's Delete asks nothing for Distance.
- 19 to 25: habits.py (max 6, Large shows six; a copy's row link is `...open?habit=<id>&widget=<key>`, T-4183 M1);
  WidgetTapRouting `.premade(copy:)` to `.projectPage` with the focus; SettingsPage.showFocus (350 ms, the scroll, the
  2 pt accent outline for 1.5 s); ProjectsView.takePageFocus and CopySettingsPage for a second tap with the Page up;
  BuilderScreenModel.takeLink for a link while the Builder is open (Setup, no Page pushed; T-7002, T-7105 decision 6);
  page.hb.del for the delete; a habit the file no longer holds opens with nothing outlined.
- 26 to 28: github.py (format check, page.gh.bad, "Not read yet", "No repository"; Small shows "owner /" and the name).
- 29 to 32: shortcuts.py (Medium shows the first four tiles; each tile's link is `pywidget://run?shortcut=`); the item
  sheet's Try It row (SettingsKinds.tryTarget, shown once the name has text).

## What the Simulator already covers (so the phone adds only the phone's part)

- ProjectSetupUITests (T-7105): Get Countdown, Open, the card opens Setup, an added event shows on Setup and Edit, and a
  Page link while the Builder is open switches it to Setup with no Page pushed.
- PremadePageUITests: Countdown's samples mark, Distance's Use Current Location and Lisbon, Shortcuts' Try It, and
  Sky, Overlap clocks, Site status, Next 24 hours and Dice and coin sheets.
- HabitsFocusUITests (T-5542, T-5317): a Habits copy's row link scrolls to the habit and outlines it, a second link
  with the Page up, and an unknown id; at Accessibility XXXL so the last row starts off screen.
- What no Simulator shows: a placed widget on a real Home Screen redrawing after a change, a real tap's cold start,
  the phone's location, GitHub's answer, and a real shortcut running.

## Not in this check

Next 24 hours, Site status and Dice and coin also have settings now; they belong to their own lines (T-4707, T-4710,
T-6385 and later), not to T-4468's seven.

## What comes back, and what happens

For each of the seven, passed or not, with the time and what the widget showed instead; Countdown's size-control
names; steps 22 to 25 and 31 answered one by one; iPhone model and iOS version; the recording. All seven passed:
T-4468 is ticked with the recording as its evidence. Each "not" becomes a fix line for the next build.
{% endraw %}

</div>
