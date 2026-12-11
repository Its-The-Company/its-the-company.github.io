---
layout: "default"
title: "T-4183 handoff"
section: "documents"
description: "The 12-06 notes are replaced: their &quot;next session&quot; advice (fill steps from T-5795) is stale. Since the 12-10 note on T-4468 (T-6256 Ines 3:19 AM, #325 c7266537020) no phone proof gates T-4183&#x27;s lines: Done when is met\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4183-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/T-4183-handoff.md</code></span></div><h1>T-4183 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The 12-06 notes are replaced: their "next session" advice (fill steps from T-5795) is stale. Since the 12-10 note on
T-4468 (T-6256 Ines 3:19 AM, #325 c7266537020) no phone proof gates T-4183's lines: Done when is met on their tests
and the iPhone 17e Simulator, shown by a Simulator screenshot.

## This session (12-10): T-4468 only, not finished

- Restored the <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> draft refs/archive/parked/b/20261210-154326-96695 (9d979f9b28) whole; main had not touched its
  five files since its base.
- d22fd84e9e (partial): SettingsPageModel.refreshPreview runs one preview at a time (Sky's Setup kept London after
  Lisbon was saved). Pernille's review: FAIL (M1 an older ask answered nil, so the Builder's first draw could show
  "couldn't draw"; M2 a cancelled newest left the older good tree dropped; L the test leaned on a 200 ms sleep).
- 26e3bbfe80: the review fix (every ask sets and answers its own tree, in the order asked, inside the chained run;
  the test waits on `previewAsked`, not a sleep; a new test covers a cancelled newest ask). SettingsPageTests 32/0,
  J-20261210-1938-land-chk-a5ab71-2-073335. Pernille reads it next; d22fd84e9e must not land without it.
  feature_session check calls the two commits a FAULT (one step, one commit): they stay two at the Operator's word
  (a new commit for the review), for the Operator to fold or keep at the merge.
- The UI proof of the seven premades (PremadeInputProof.swift, the six new PremadePageUITests tests, the Countdown
  half in ProjectSetupUITests) was NOT committed. It ran once on the runner, J-20261210-1854-land-chk-a5ab71-1-090262,
  against the code Pernille failed: red. Passed: Countdown (ProjectSetupUITests), Sky, Overlap clocks, Distance
  (accepts "no location yet"), Habit tracker, Shortcuts. Failed: GitHub, PremadePageUITests.swift:513, the copy's
  premade.json never held "swiftlang" (the Repository field's typed return did not save; look there first).
  Countdown's size control read "Small \| Medium \| Extra Large \| Extra Large Portrait \| Lock Screen Circular \|
  Lock Screen Rectangular \| Lock Screen Inline". Its draft, with the shots moved off ops/site-checks to the T-0760 rule
  (attachment always; SHOT_DIR, or WRITE_APP_GUIDE_SHOTS=1 for pywidget/app-guide-shots/), is in scratch
  T-4183-idris/ (PremadeInputProof.swift, PremadePageUITests.swift, ProjectSetupUITests.swift).

## T-4468: what is left

- All seven premades remain unproven by a committed test and screenshot (Countdown, Sky, Overlap clocks, Distance,
  Habit tracker, GitHub, Shortcuts): six passed once on the runner, uncommitted; GitHub failed; no screenshot of any.
- Pictures: the runner returns no PNGs (its job folder holds logs, result.json, failure text). A run here
  (`--here` with `-resultBundlePath ops/runs/<name>.xcresult`, then export the attachments) needs the Mac mini's
  gate: at 6:15 PM it said 0% idle (T-5865), exit 75. Try it when the mini is idle.
- Distance and GitHub: their tests also accept "no location yet" and "not read yet". Count either as proven only if
  its screenshot shows the new value (Lisbon in the Page's row; swiftlang/swift on the face).
- Known reds not ours: GalleryUITests testADotTurnsThePage and testFamilyPagerSwipesAndRemembers fail on other trees
  and the dailies today (T-7754, T-7866).

## The other lines

- T-8111 (size names): not started; it shares ProjectSetupUITests with T-4468. Note: main already has words for all
  seven sizes in BuilderMoves.Words.size (Odalys, T-7926, e2becc5c2e), marked DRAFT for Maren. None is in
  creative/approved.md or a design spec as an approved size name, so the step is Maren's approval of those words,
  then a test reading them on Countdown's Setup.
- T-6820 withdrawn (Evan's pick A); T-6822, T-6823, T-6824 overtaken by T-7105; T-6826 out of 1.0 (spike T-6825);
  T-7206 overtaken by T-7105 (its 12-06 note). Lines to close, not to build.
{% endraw %}

</div>
