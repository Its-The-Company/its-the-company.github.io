---
layout: "default"
title: "T-12926, &quot;Draw the widget&#x27;s fading background&quot;: handoff"
section: "documents"
description: "The fault has not been seen yet, and no product code is changed. No Xcode run started between 11:57 AM and 1:36 PM, so there is no &quot;before&quot; picture, no &quot;after&quot; picture and no test result. The mend is written, but as two\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12926-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12926-handoff.md</code></span></div><h1>T-12926, "Draw the widget's fading background": handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 12-25, 1:40 PM ET.

**The fault has not been seen yet, and no product code is changed.** No Xcode run started between 11:57 AM and 1:36 PM, so
there is no "before" picture, no "after" picture and no test result. The mend is written, but as two patches outside
the repository.

## What is known, by reading and by the compiler on this Mac

- A design on Paper with a fade on the widget itself compiles to a root `containerBackground` whose paint is a
  `linearGradient` (down, across) or a `radialGradient` (out). Seen in the compiler's output.
- `TreeBackground.known` in `TreePaint.swift` has no case for them and fills `bg.surface`. With a theme file
  `TreeToken.isThemeGround` says yes to them, so the theme's own ground is drawn.

## The two patches

In `/Volumes/SANDISK SSD/company-scratch/T-12926-pernille/`. Both apply to 20a6b98d4f with `git apply`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The two patches, scrolls sideways" style="--tw:449px" markdown="1">

| Patch | What is in it |
| --- | --- |
| `1-tests.patch` | `Tests/TreeBackgroundTests.swift` (new, 6 tests on the drawn picture, one of them on the Builder's canvas), `UITests/FadingGroundSeenTests.swift` (new, the Home Screen in Default, Dark and Tinted), one line in `UITests/WidgetKitCheckTests.swift` so that test runs without a setting |
| `2-product.patch` | `TreePaint.swift` (the three fades, a line in the log once for each kind it can't draw), `TreePictures.drawing` 3 to 4, `documents/app/builder-blocks.md`, `free-look/reach.md` |

</div>


A material behind the whole widget stays the plain ground and is logged: nothing is behind a widget's ground to blur.

## To do, in this order

1. `git apply` the first patch only, then `xcodegen generate` in `pywidget/ios`.
2. The "before". It has to run on the Mac mini, because the pictures are in its result bundle and the MacBook doesn't
   carry a bundle while `ops/runner_options.json` says `"on": false`:

   `tools/xc_run.sh T-12926 --here --out "/Volumes/SANDISK SSD/company-scratch/T-12926-pernille/before5.log" -- -scheme PyWidget -resultBundlePath "/Volumes/SANDISK SSD/company-scratch/T-12926-pernille/before5.xcresult" -only-testing:PyWidgetTests/TreeBackgroundTests -only-testing:PyWidgetUITests/WidgetKitCheckTests/testZFadeBehindTheWholeWidgetLightDarkAndTinted test`

   Expected if the fault is real: the plain-ground test passes and the fade tests are red. If the fades show, change
   nothing, keep neither patch, and close the line.
3. The pictures: `python3 tools/xcresult_shots.py <bundle> <a new folder in the scratch> --match t12926`. Look at each.
4. The second patch, then the same run again with these classes too: TreeThemeValuesTests, TreeNodesTests,
   TreePicturesTests, WidgetCardTests, CardMarksTests, PremadeThemeTests, BuilderThemePairTests, PatternGroundTests.
5. Before and after side by side in `documents/app/fading-ground-seen/`, linked from the new paragraph of
   `builder-blocks.md`, with what Tinted really shows. The patch's text says nothing about Tinted yet.
6. One commit by path, with `Plain:`, `Evidence:` and `ws:` lines. This note is removed in the same commit.

## Runs so far, 12-25

- 11:57 AM ET, `--here`: exit 75 at 12:58 PM after 60 minutes, first in the queue for the last 40. The Mac mini's CPU
  was 0% idle and the gate wants 40%.
- 12:58 PM, `--local` with a result bundle: it went to the Mac mini's queue (third), so I stopped it within three minutes.
- 1:00 PM, `--local` without a bundle, for the numbers only: exit 75 at about 1:20 PM, no place on the MacBook.
- 1:25 PM, the same again: stopped at 1:36 PM, five ahead of it.

## Checked without Xcode

- The UI test files type-check together against the Simulator's SDK, before the setting was taken out of the new one.
- `Shared` with the new `TreePaint.swift`, and the new unit tests without the canvas one, gave no error of their own in a
  type check, but the check stopped on types that live in the app (`CityIndex` and others), so it is not a clean one.
  The canvas test has never been compiled.
- A small Mac program that draws the grounds (`cat.sh`, `main.swift`) did not finish compiling in the time it had, so
  it drew nothing.
{% endraw %}

</div>
