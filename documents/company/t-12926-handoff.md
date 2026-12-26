---
layout: "default"
title: "T-12926, &quot;Draw the widget&#x27;s fading background&quot;: handoff"
section: "documents"
description: "Pernille, 12-25, 9:39 PM ET. Replaces the note of 1:40 PM."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12926-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12926-handoff.md</code></span></div><h1>T-12926, "Draw the widget's fading background": handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 12-25, 9:39 PM ET. Replaces the note of 1:40 PM.

**The tests are green with the mend in (155 of 155, 9:24 PM). Only the pictures are owed: the same widget before and after on
the iPhone 17e Simulator in light, dark and tinted, and with them the sentence on what Tinted shows. So no product code
is committed.** The mend is two patches outside the repository. That the fade was missing before has been seen in a small
Mac program built from the app's own drawing code, not on an iPhone or in the Simulator.

## What was seen, 12-25, 7:36 and 7:45 PM ET

A Mac program built from `pywidget/ios/Shared` (as it was around noon) drew `TreeBackground` with four fades (down,
across, out, round), an unknown kind and the plain ground, in light and dark, on Paper.

- With the `TreePaint.swift` of noon: none of the four fades is drawn. All six come out the same, as empty as the plain
  ground beside them (that program has no colour catalogue, so the plain ground itself is see-through there).
- With the mended `TreePaint.swift`: all four fades are drawn, each with its own light and dark colours. The unknown kind
  and the plain ground stay as they were.

The picture is `mac-side.png` in the scratch folder. It is not the "seen" the board line asks for.

## The two patches

In `/Volumes/SANDISK SSD/company-scratch/T-12926-pernille/`. Both apply to a7d305c0e0 with `git apply`. The folder
`after-wt` there is a git worktree with both applied: remove it with `git worktree remove --force` when the task ends.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The two patches, scrolls sideways" style="--tw:449px" markdown="1">

| Patch | What is in it |
| --- | --- |
| `1-tests.patch` | `Tests/TreeBackgroundTests.swift` (new, 7 tests on the drawn picture, one on the Builder's canvas and one on a Page), `UITests/FadingGroundSeenTests.swift` (new, the Home Screen in Default, Dark and Tinted), one line in `UITests/WidgetKitCheckTests.swift` so that test runs without a setting |
| `2-product.patch` | `TreePaint.swift` (the three fades, a line in the log once for each kind it can't draw), `TreePictures.drawing` 3 to 4, `documents/app/builder-blocks.md`, `free-look/reach.md` |

</div>


Idris read both: no blocker in the product patch. His five points on the tests are in: wider tolerances, the clock's
halo test also asks that the ground isn't the plain one, a mended log check, a lower count of colours. His point on
Pages is in the docs page and in the new Page test, which keeps its pictures (`t12926-page-*`). Nobody has looked at
a Page yet: the MacBook sends no pictures back.
Not ours, on the board as T-13283: `stops` in `TreeNodes.swift` draws a named colour in a fade as black, on layers too.

## To do, in this order

1. The "before": check first that T-13259 is in the copy (`git merge-base --is-ancestor`, or no `extension
   WidgetOptionQuery` under `Tests`); without it the build fails. Its three files are also `borrowed-T-13259.patch` in the
   scratch folder. Then `git apply` the first patch only, `xcodegen generate` in `pywidget/ios`, and on the Mac mini, since the
   pictures are in its result bundle and the MacBook carries none while `ops/runner_options.json` says `"on": false`:

   `tools/xc_run.sh T-12926 --here --out "/Volumes/SANDISK SSD/company-scratch/T-12926-pernille/before8.log" -- -scheme PyWidget -resultBundlePath "/Volumes/SANDISK SSD/company-scratch/T-12926-pernille/before8.xcresult" -only-testing:PyWidgetTests/TreeBackgroundTests -only-testing:PyWidgetUITests/WidgetKitCheckTests/testZFadeBehindTheWholeWidgetLightDarkAndTinted test`

   Expected: the plain-ground test passes and the fade tests are red.
2. The pictures: `python3 tools/xcresult_shots.py <bundle> <a new folder in the scratch> --match t12926`. Look at each.
3. The second patch, then the same run again, for the "after" pictures. The eight neighbour classes are green already, at
   these patches on a7d305c0e0: run them again only if main has changed the drawing code since.
4. Before and after side by side in `documents/app/fading-ground-seen/` (`side` in the scratch folder does it: `side OUT.png
   WIDTH Before After LABEL before.png after.png ...`), linked from the new paragraph of `builder-blocks.md`, with what
   Tinted really shows. The patch's text says nothing about Tinted yet.
5. One commit by path, with `Plain:`, `Evidence:` and `ws:` lines. This note is removed in the same commit.

## Runs so far, 12-25

- 11:57 AM to 1:36 PM ET, four asks: no place on the Mac mini (0% idle, the gate wants 40%) or the MacBook.
- 6:47 PM, `--here`, the "before": second in the queue from about 6:55 PM, exit 75 at 7:46 PM after 60 minutes.
- 7:47 PM, `--here`, the same again: got its place about 8:26 PM and ended at 8:47 PM, exit 65. The build failed and no
  test ran: "Entity type ... from query 'PyWidget.WidgetOptionQuery' cannot be found in App Intents metadata", in the step
  ExtractAppIntentsMetadata for PyWidgetTests. The cause is not this task's change: `Tests/WidgetPlacementTests.swift`
  extends one of the app's App Intents types, which the Mac mini's Xcode refuses (T-12158, `documents/app/testing.md`).
  Every Mac mini build of the unit tests fails this way until T-13259 is on main (Idris, d52c5e0904, three test files).
- 8:53 PM, `--here`, the same again, with T-13259's three files put in for the run only and not committed: still
  second in the queue at 9:38 PM, when I stopped it, because it could no longer finish by 9:45 PM. Nothing was built or run.
- 7:01 PM, `--local`, the numbers with both patches and the eight neighbour classes: I stopped it to put the mended tests
  in. Asked again at 7:07, 7:29, 7:51, 8:12 and 8:32 PM: no place on the MacBook each time, exit 75. Asked
  again at 8:55 PM: ran on the MacBook's Simulator at 9:20 PM, **exit 0, 155 tests executed, 0 failures, 0 skipped**
  (job J-20261225-2113-land-chk-a5ab71-1-030286): TreeBackgroundTests 7, TreeNodesTests 79, PremadeThemeTests 17,
  TreePicturesTests 13, TreeThemeValuesTests 12, WidgetCardTests 11, CardMarksTests 10, BuilderThemePairTests 4,
  PatternGroundTests 2. The log-reading test passed too. These tests have not been run without the mend, so nobody has
  seen them go red yet.

## Checked without Xcode's tests

- `FadingGroundSeenTests.swift`: a type check of the UI test files named no error in it; the check itself was not a clean
  one (it lacks StoreKitTest and one shared file). The test has never run.
{% endraw %}

</div>
