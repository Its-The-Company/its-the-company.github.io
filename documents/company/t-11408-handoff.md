---
layout: "default"
title: "T-11408 handoff"
section: "documents"
description: "Not proven, and no code is committed. On the MacBook, testE and testR passed with this change. testT never finished, so it has no result."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11408-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 62 · Tue Dec 22</span><span><code>ops/plans/T-11408-handoff.md</code></span></div><h1>T-11408 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Not proven, and no code is committed.** On the MacBook, testE and testR passed with this change. testT never finished, so it has no result.

The change is `ops/plans/T-11408-final.patch`: three files, made on 583ed0e464. From the repository root:

```
git apply ops/plans/T-11408-final.patch
```

## 1. The run

J-20261222-0849-land-chk-a5ab71-2-384ce0 tested the patch's test file and tool (74b89a27) with the three tests. It ended as a timeout, exit 143, after 2,615.3 s.

- testETokenOnTheHomeScreen passed in 164.7 s, testRCustomFontFromTheAppGroupDraws in 182.7 s, each on its first try.
- testTPremadeDrawsPaperInLightAndStudioGreyInDark was stopped in its 20th of 44 steps, with no failure recorded.
- Full log: `ops/runs/macbook-jobs/J-20261222-0849-land-chk-a5ab71-2-384ce0/`. Copy: `/Volumes/SANDISK SSD/company-scratch/T-11408-idris/job/`, unpacked beside it as `job.log`. `measure.py` in the same folder prints the times in section 3.

Six earlier requests (6:35 AM to 8:39 AM) got no MacBook place and ran nothing.

After the time-out the tool queued the same code once more by itself (T-5818): J-20261222-0939-land-chk-a5ab71-2-04c0fc, still queued at 9:43 AM with the same 2,613 s limit. Its command was stopped here, the job was not withdrawn, and no one waits for it. Read it with `python3 tools/xc_route.py status J-20261222-0939-land-chk-a5ab71-2-04c0fc`. It will probably time out in testT again, unless its Simulator lists few widgets; a red or a time-out there is this same code, not a new fault.

## 2. Why each test failed

**testE, testR and testT in J-20261220-0226-xc-test-3: `setWidget` gave up on Edit Widget's list after 2 swipes.** T-8042's note, written from the log before it was cleared, has "list ends reached: 2" with the list at 0% of 10 pages and the wanted rows near its foot. So the old loop counted ends that were not there. How it came to do so is not proven. Two explanations fit:

- A failed read of the list came back empty, and two empty reads counted as "unchanged". The new run gives this no support: 356 swipes, and no empty read.
- The list's cells have no label (0 of 356 reads had one), so the old rule compared only the last cell's height on screen. A page that moved but put its last cell at the same height read as the foot. The loop then swiped back up and counted the top: 2 swipes, 2 ends, 0%. In the new run this match came up once in 356 swipes, to the nearest point.

What the new run does show: on a 20-page list all 356 swipes moved it, and every call that finished found its row after 17 to 19 swipes. The old code was not run on that list, so this does not show that it would have failed there.

The patch's comment in `setWidget` still names only the first explanation as likely. Correct it when the patch is applied.

**testT in J-20261221-0301-xc-test: a stale colour rule in the test.** Patterns opens on Sky ridges, one line over the hour's sky, the same in light and dark (`pywidget/widgets/premade/patterns.py`; its catalog entry has `follows_theme` false). The test held it to Paper's white. The new run read almost the same shares (dark 0.900, hued 0.959) and found the premade's own colours: ground 0.715 of the card, line 0.047. All 18 small premades passed in light, and Countdown in dark. The other 17 in dark and the four large ones (Checkers, Chess, Claims, Word duel) were not reached.

## 3. Where testT's time went


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 3. Where testT&#x27;s time went, scrolls sideways" style="--tw:433px" markdown="1">

| | |
|---|---|
| Build and start, before the first test | 451 s |
| One premade in one style | about 91 s |
| of that, in the list | 67 to 76 s |
| Swipes to reach a row | 17 to 19 |
| One swipe to the next | 3.9 s (median) |
| of that, waiting for the list to be still | about 2.3 s |
| Steps done | 19 of 44 |

</div>


- The wait is the waste: about 2.3 s after each swipe. Corrected after Pernille's second reading: 354 of the 356 waits ended because two reads agreed, not at the 3 s limit. The list goes on coasting after a slow swipe, and the wait lasts until it stops.
- The new paging looks slower than the old: 3.9 s a swipe against about 2.4 s. The old figure is three intervals from one other test (J-20261221-1739-xc-test), so it is a small sample.
- At this pace testT needs about 4,060 s, plus the build. A check naming one method of this class gets 2,613 s.
- testT reached its last assert on 12-21, on a list whose length is not known.

## 4. Why the older jobs ran out of time

- J-20261220-0226-xc-test-3: its limit was too small for what it held, 3,516 s for 12 classes. It was stopped 25 minutes into WidgetKitCheckTests, a class seen to run past 3,675 s later that day.
- J-20261221-0301-xc-test: not found. It had the 5,400 s <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>. A guess: testT failed and was run a second time.
- `JOB_LOGS_KEEP` caused neither. At 200 folders the kept logs cover about 17 hours, so the nightly plan had lost the class's long reading by 12-22. The patch keeps 1,000.

## 5. What the patch does, and its review

1. `setWidget`: an empty read costs no swipe and no time; an end is the scroll bar at 0% or 100%, or ten swipes that moved nothing; each swipe prints a `PWTREE-WK-PAGE` line.
2. testT holds Patterns to its own ground (over half the card) and line (over 1%), read from its tree.json. Other premades keep their bars.
3. `tools/xc_route.py` keeps 1,000 job logs, with a new check in `tests/xc_route_test.py`: 233 ok, 0 failed; that check fails with 200.

Pernille's first review had no High, one Medium and six Lows. The patch answers all seven: no swipe or added time on an unknown read; ten stalls, not three; more time at an end; the bar read from a snapshot; a line colour required for Patterns; the picker's cause called unproven; the 200-folder comment corrected.

Pernille's second reading (9:47 AM EST, of the patch as it is here): all seven fixed, no High, no check loosened. No review record was made, since nothing was committed to review. Two new findings to answer before this lands:

- Medium, `WidgetKitCheckTests.swift:3846` with the patch applied: the paging is markedly slower than before, 3.9 s a page against about 2.4 s (three samples), of which `still()` is 2.3 s. No stall came up in 356 pages.
- Low, `WidgetKitCheckTests.swift:3836`: about 3.5 s of failed reads in the middle of paging can end the call early (modelled, not seen).

The smallest safe change, by that review: when paging down, accept the first read if it moved and the bar is not at 100%. Keep `still()` for stalls, for ends, for paging up, and once before the tap, finding the row again after it. Modelled, a call's 65 s of paging becomes 31 s. testT still needs splitting.

No app source changes, so the whole unit target is not owed.

## 6. Next step

More time alone would not do it: the check's limit is fixed by the class. I recommend both of these:

1. **Faster paging.** Use the first read after a swipe when it is known and the bar moved; wait for a still list only when it did not. Ends come from the bar, so a list still moving can't be taken for an end. By the figures above that is near 2.4 s a swipe and 65 s a step.
2. **Split testT by style**, one test for light and one for dark, 22 steps each: about 1,430 s and the build, inside 2,613 s. A failure then repeats half the work, not all of it.

Then, after `xcodegen generate` in pywidget/ios, one run at a time from the root (the two testT names are the ones I would give the halves; they don't exist yet):

```
tools/xc_run.sh T-11408 --local -- -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' -only-testing:PyWidgetUITests/WidgetKitCheckTests/testTPremadeDrawsPaperInLight -only-testing:PyWidgetUITests/WidgetKitCheckTests/testETokenOnTheHomeScreen test
tools/xc_run.sh T-11408 --local -- -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' -only-testing:PyWidgetUITests/WidgetKitCheckTests/testTPremadeDrawsStudioGreyInDark -only-testing:PyWidgetUITests/WidgetKitCheckTests/testRCustomFontFromTheAppGroupDraws test
```

## 7. Also left

- Patterns drew its Night sky at about 9:36 AM EST, when its own hours say Morning (winter: 9 to 12). The test passes because it compares the card with the tree. The tree may have been old, or the Simulator's clock zone off; I did not look. On the board as T-11988.
- [`pywidget/docs/design/premade-inputs.md`](../amper/premade-inputs.html), lines 38 to 43: say that Patterns draws its own sky.
- Run WidgetKitCheckTests alone once at 5,400 s after the change lands, so the nightly plan has a reading again.
- The runner deleted this Simulator after the timeout, so the next run may have a short list. The Mac mini's iPhone 17e holds 240 widget folders (T-8367).
- This patch replaces the one in ops/plans/T-8042-handoff.md.
{% endraw %}

</div>
