---
layout: "default"
title: "T-8519 handoff"
section: "documents"
description: "Paused at the coordinator&#x27;s word under Jeremy&#x27;s 10:23 AM ET app pause (#503 c7889287914) and his 11:12 AM ET stop (#503 c7890055729). This branch was cut before both. No app code, test or doc change is committed. The\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8519-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/T-8519-handoff.md</code></span></div><h1>T-8519 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Paused at the coordinator's word under Jeremy's 10:23 AM ET app pause (#503 c7889287914) and his 11:12 AM ET stop
(#503 c7890055729). This branch was cut before both. No app code, test or doc change is committed. The worktree is
back to its base. The queued runner job was removed from ops/<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-outbox before it was committed, so no job exists.

The whole change is saved as one patch, `T-8519-work.patch` (342 lines, `git diff` against c6af179ef6), in the
scratch folder `/Volumes/SANDISK SSD/company-scratch/T-8519-idris/`. The removed outbox record is saved beside it. To
redo the work, `git apply` the patch and then check it against the notes below.

## What was found and changed, item by item

1. **UI test order check** (UITests/BuilderButtonFunctionUITests.swift around line 217).
   - Before: `if always.exists` skipped the check. The switch is absent in two cases. One is a build without the
     in-widget path (`BuilderFunctionPlace.pathHere` false, foot = `BuilderFunctionWords.appRuns`). The other is when
     the lazy list drops the switch from its tree as the Try heading scrolls up.
   - Change: the foot's label is read right after `foot.exists` is asserted (`footWords`).
   - With the no-path words ("A widget with one of these buttons is run by PyWidget"), the test asserts that neither
     `always` nor `cant` shows.
   - Otherwise it reveals `always` again if neither is in the tree. It asserts that the switch or its reason exists
     with the Try heading, and that it sits above the heading, with `digest()` in each message.
   - Compiled on the runner (see Tests). Not yet run light and dark.
2. **Design doc section 7** (pywidget/docs/design/function-place.md).
   - Rewritten as "As built": `function-places.json` in the App Group (`FunctionPlace.Choices`), keyed by widget key
     and function name. It is not pywidget.json and not actions.json.
   - It points to documents/app/builder.md, "Where a button's function runs, and where that choice is kept".
   - The "Idris to confirm" is closed: the choice was never put in a manifest, so nothing depends on the answer.
   - builder.md already said where the choice is kept. In the patch it also says the design now agrees, and it
     describes the new def rule and the refusal line that stays.
3. **placesRead clearing a refusal** (BuilderCanvasModel.swift, `placesRead`).
   - Now: `if placeRefusal != FunctionPlace.notKept() { placeRefusal = nil }`. A "wasn't kept" line stays through
     later reads until a choice is kept; `setRunsAlwaysInPyWidget` success already sets it to nil.
   - No-key and no-group refusals are still cleared, because `whyNoChoice` covers them, and the palette shows
     `whyNoChoice ?? placeRefusal`. The existing no-key test stays valid.
   - New test `testAReadAfterAChoiceThatWasntKeptKeepsTheLine` makes a directory at the Choices file so the write
     fails, then toggles, calls `loadPlaces`, and checks that the line is kept. It then removes the directory,
     toggles again, and checks that the line is cleared.
4. **reloadKindStandIn** (WidgetWriter.swift).
   - The `nonisolated(unsafe)` static and its two `?? reloadKindStandIn` uses are deleted.
   - `RunResultSink.app` now has signature `app(widgets:reload: (@Sendable (String)->Void)? = nil, reloadKind:
     (@Sendable (String)->Void)? = nil)` and resolves `reload ?? { WidgetWriter.reloadDrawnKinds(forWidget: $0,
     reloadKind) }`. Existing `reload:` callers compile unchanged.
   - The sink test now passes `reloadKind:` and collects the kinds in a locked `Kinds` box.
5. **The prune's def match** (BuilderFunctionPlace.swift; `pruneChoices` is on `BuilderFunctionPlaceReader`).
   - New `static func definesName(_:in:)`, a per-line regex with `.anchorsMatchLines`:
     `^[ \t]*(?:async[ \t]+)?def[ \t]+<escaped name>(?![\w])`.
   - A tab before "(" and a name mid-edit are kept. A commented-out def is dropped.
   - New test `testThePruneKeepsADefWithATabAndDropsACommentedOutOne` covers both cases through `pruneChoices`, plus
     six direct `definesName` cases.
6. **xcstrings check.** tests/xcstrings_add_test.py already exists (T-8121); the board's "(new)" is wrong.
   - The patch appends section 6. It counts at least 10 `String(localized:)` literals in Shared/FunctionPlace.swift,
     then runs `x.main(["--check", <that file>])` and expects exit 0.

## Tests run before the pause (all on the uncommitted tree)

- `tests/run.sh xcstrings_add_test.py`: PASS 16, FAIL 0, "All tests passed."
- `tools/xc_run.sh T-8519 --local ... -only-testing:PyWidgetTests test`: the runner narrowed it to 4 classes
  (BuilderFunctionPlaceTests, RefreshTapTests, WidgetStateCommitTests, WidgetWriterPassTests). It ran as
  J-20261220-1201-land-chk-a5ab71-6-415495 and passed: 119 tests, 0 failures. All three new or changed tests passed,
  and the UI test file compiled.
- The whole-target run (`XC_WHOLE_TARGET=1`) was still queued and never started. It was stopped at the pause.

## What is left (after the app pause <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span>)

- Apply the patch and run `xcodegen generate`.
- Run the whole PyWidgetTests target (`XC_WHOLE_TARGET=1`, since the narrowed run is not the whole target).
- Commit by path as "T-8519 Idris: ..." with Plain, Evidence and ws lines.
- Queue the UI job with `python3 tools/jobs.py create --command xc-test --by Idris --task T-8519 --purpose "..."` and
  `--only-testing` for both `PyWidgetUITests/BuilderButtonFunctionUITests/testAButtonRunsOneOfTheProjectsFunctions`
  and `...InDark`. The saved outbox record has the exact argv.
- When the UI job reports, read its result for light and dark.
{% endraw %}

</div>
