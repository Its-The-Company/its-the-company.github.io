---
layout: "default"
title: "T-6891 hand-off: Checkers and the Tic-tac-toe seen check, built and host-tested, Xcode tests not run"
section: "documents"
description: "The work is in ops/plans/T-6891-handoff.patch (22 files, against 11c9c7c6aa on personal/a). It is not in the app: the Swift unit tests and the two Home Screen tests it adds never ran (every try exit 75: the MacBook\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6891-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 47 · Mon Dec 7</span><span><code>ops/plans/T-6891-handoff.md</code></span></div><h1>T-6891 hand-off: Checkers and the Tic-tac-toe seen check, built and host-tested, Xcode tests not run</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The work is in `ops/plans/T-6891-handoff.patch` (22 files, against 11c9c7c6aa on personal/a). It is not in the app:
the Swift unit tests and the two Home Screen tests it adds never ran (every try exit 75: the MacBook runner full for
this clone, the Mac mini's one-Simulator-boot-per-45-minutes gate, or another test run holding it), so nothing of it
is committed (Commandment 1: never ship anything untested).

Apply: `git apply ops/plans/T-6891-handoff.patch` from the copy's root, then `(cd pywidget/ios && xcodegen generate)`.

## What it holds

- `pywidget/widgets/premade/checkers.py`: Checkers, free, **Large only** (a 254 pt board, about 31 pt a square;
  Medium's would be 15 pt). English draughts written from the rules (forced capture, runs of jumps tapped landing by
  landing, crowning ends the move, no move loses, 80 quiet plies draw). Sides told by shape (Discs, Rings), not colour.
  A move is two taps on one `ui.Board("play", 8, 8, ...)`. Against the iPhone (a switch beside the board) the iPhone
  answers inside the person's own run: an alpha-beta search, at most 6 plies and 1,500 positions. No Page, no file;
  imports nothing (passes the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> scan). All words DRAFT for Maren.
- Registered as Tic-tac-toe was: pro-flags.json (free), catalog.json (tool), CATALOG.md, premade-trees and
  first-renders fixtures (scripts), test_lane.py, widgetkit_check.sh lane list (alphabetical: a test holds the order),
  premade_support (SHOWCASE, SAMPLES), test_bundle_runtime (NAMES, NO_FILE), test_first_renders, test_pro_flags, and
  the Swift lists (PremadesTests, FirstRenderTests, FirstOpenPassTests, GalleryGetTests 17, TreeNodesTests 17).
- `tests/widgets/test_premade_checkers.py` (30 tests) and `ios/Tests/CheckersPremadeTests.swift` (four taps through
  the app's bridge, against the iPhone).
- `ios/UITests/TicTacToeSeenTests.swift`: **the line's seen check**, `testZTicTacToeWholeGameOnAMediumWidget` (a whole
  game on a Medium widget, the opener wins on the diagonal, then the next game), and
  `testZCheckersMoveAndTheIPhonesAnswerOnALargeWidget`; both added to WidgetKitCheckTests' setUp list.
- `docs/design/premade-inputs.md` s3.11 (Checkers) and the list line; s3.10's "Not yet" still says the seen check is
  open: correct it from the run.

## Checks run

- Host, both interpreters: 6488 tests, 0 failed (tools/host_keep.py, 12-07 ~2:35 AM ET). Red for the right reason
  (mutants): capture not forced (6 red), search depth 1 (2 red), a crowned man jumping on as a king (1 red), the
  iPhone never answering (4 red).
- build-for-testing green, `--here`, ops/runs/xcodebuild-20261207-023537.log on the Mac mini.

## Still to run, in order (each `tools/xc_run.sh T-6891 ...` from the root)

1. The plan's unit run (`python3 tools/feature_session.py plan T-5795 T-6891` prints it; 11 filters, with
   BridgeTests/testCheckersAgainstTheIPhoneAMoveAndItsAnswerInOneRun).
2. The two UI tests, `--here` with `-resultBundlePath <scratch>/ui.xcresult`, then `xcrun xcresulttool export
   attachments` for the t6891-* shots (into documents/app/t6891/ or the docs page's "What was seen").
3. The whole unit target once (XC_WHOLE_TARGET=1).
Open after that: Pernille's review; on the Simulator, the iPhone's answer timed in the widget and a 64-cell board's
memory (documents/app/widget-interactions.md says not measured).

T-7515 (Dice and coin's label) was not reached; the packet puts it in the next session (past the 2 steps a branch
carries).
{% endraw %}

</div>
