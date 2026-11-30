---
layout: "default"
title: "Review of T-4181 at 7d937aa7 (04d9e85257..7d937aa71d): T-6062, T-6140"
section: "documents"
description: "The race is closed in every order. The save does these steps in order: S1 swap the mirror, S2 clear the peak, S3 clear the refusal file (both in clearLastRun), S4 lift under the list&#x27;s lock\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4181-7d937aa7-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 40 · Mon Nov 30</span><span><code>pywidget/docs/reviews/t4181-7d937aa7-pernille.md</code></span></div><h1>Review of T-4181 at 7d937aa7 (04d9e85257..7d937aa71d): T-6062, T-6140</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13, once per merge). Author: Idris. Reviewed: `git diff 04d9e85257..HEAD`, all of it:
8a80541d72 (T-6062: the refusal demotion's lock also asks for the refusal file it read; the `refusalRead` seam; three
LaneChoiceTests; Tests/mutants-t6062.json; extension.md), 7a9778d18b (T-6140: ADR-007's dated T-6112 line and
extension.md's kept-blame sentence, from my two Lows on bad8cd3012), and the handoff and memory commits. T-6062 is my
L1 and L2 from docs/reviews/t6045-35327834-pernille.md. Also read, for what the change leans on: the save's order
(App/Projects/WidgetScriptSave.swift `newText`), `LaneRunFiles.clearLastRun`/`refusal()`/`record(refusal:)`,
`LaneDemotions.add(_:while:moved:)` and `liftForNewText`, `WidgetLaneGuard.keep`, `forgetMarker`, the turn's marker
path and `logMarkerDemotion`, and the tap path's call to `refused`. Paths are under pywidget/ios/ unless they say
otherwise; line numbers are at 7d937aa71d. Date: 2026-11-30.

## Tests run

- My own Xcode run: `XC_TASK=T-4181 tools/xc.sh ... -only-testing:PyWidgetTests/LaneChoiceTests test` after
  `xcodegen generate`. Exit 75: a <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> session only queues the job (ops/lane-outbox/a2-1796053789110754000-80121.json,
  left untracked; it is made on main when the branch lands). Nothing ran here.
- The author's green job J-20261130-1013-land-chk-a5ab71-2-495c17: main's ops/metrics/land_xc.jsonl has `passed`,
  code 0, whole PyWidgetTests. It built b1234f75be, and `git diff b1234f75be HEAD -- pywidget/ios` is empty, so it
  covers this head's app and test code. The 3126/0/2 count rests on the author's word (the row keeps no counts).
  LaneWarmWindowTests J-...1039-...51ab17: `passed`, built 243937a258, same empty diff.
- The mutant job J-20261130-1026-land-chk-a5ab71-2-19790d: `failed`, code 65, `tests_ran: true`
  (ops/metrics/xc_route.jsonl). It built 308b140d23. `git diff 308b140d23 HEAD -- pywidget/ios` is exactly the two
  mutants of Tests/mutants-t6062.json and nothing else. The row keeps no test names, so "exactly their two tests red,
  at :340 and :362" is the author's word. It agrees with the code: :340 is F's only failing assertion, and :362
  (`XCTAssertNotNil(files().refusal())`) is the first assertion G's test reaches that G can break, because the
  demotion's `moved` clears the refusal file before the `isDemoted` check at :363.
- Planted together is sound here. F's test (:332) swaps no mirror, so `sameText` is true with or without G; only the
  refusal-file conjunct stops the demotion. G's test (:347) leaves the refusal file in place, so only the mirror
  conjunct stops it. Each test can only go red by its own mutant. Both turn red on the tree without the fix (F restores
  the parent's `while: sameText`).
- Each mutant's `find` matches Shared/ExtensionLane.swift exactly once (counted with `str.count`).
- Box fingerprints, tools/site/how_it_works.py on this tree and on `git archive 04d9e85257`: "A test build's widget run
  stays short" (ExtensionLane) is 3dc6ea29cca7 now, which matches its new `checked`. It was already amber at the base
  (ebe4f84364fe against 88842e689dd3). The `badged` box is ok. The amber `sendWait`, `RefreshWidgetIntent` and
  `logStartFailed` boxes were amber at the base too, so they come from earlier changes, not this diff.
- tests/site_how_it_works_test.py: 62 passed, 1 failed. The failure is part 7 (T-5043), as the handoff says.

## Verdict: PASS (nothing blocking; three Lows)

The race is closed in every order. The save does these steps in order: S1 swap the mirror, S2 clear the peak, S3 clear
the refusal file (both in `clearLastRun`), S4 <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span> under the list's lock (WidgetScriptSave.swift:721-722). The turn reads
the generation, then the peak, then the refusal file (`earlier`, ExtensionLane.swift:716). Then it takes the lock and
asks both conjuncts (:722).

- S1 after the generation read and before the lock: `sameText` is false under the lock, and nothing is written (G's test).
- S1 before the generation read, S2 after the peak read, S3 after the refusal read and before the lock: the refusal
  file is gone, so `== earlier` is false and nothing is written. This is the order my T-6045 L1 named (F's test).
- S3 before the refusal read: `earlier` is nil, so the first-refusal branch runs (see Not findings). No demotion.
- S3 inside or after the lock body: the lock writes the list, clears the refusal file and records `refused`, and S4
  then waits for the lock and lifts all three. A lift that times out leaves the demotion standing. That is the
  documented policy for every demotion (`newText`'s comment), and this step does not change it.
- A same-text resend (`lifts` false) still clears the refusal file, so it skips one demotion. That is the existing rule
  ("nothing the old text measured counts"), and it is safe.

The tap path (:1173) calls the same `refused`, so the fix covers it. Only the test file passes `refusalRead`; the
lane's default is a no-op.

## Findings

### L1. `== earlier` is not pinned; a `files.refusal() != nil` mutant survives (not blocking)

ExtensionLane.swift:722. F's seam clears the file, so presence alone already passes F's test. The equality matters
when the file is cleared and then written again before the lock. Example: a tap's turn for the same id runs in this
process after the save's clear, refuses on the first-run figure, and writes `lane-refused` = this process. A
presence check would then demote the new text on the old figures. Add a test that keeps F's setup and uses the seam
`{ _ in LaneRunFiles(folder: folder).clearLastRun(); LaneRunFiles(folder: folder).record(refusal: "first") }`
("first" is the test lane's `process`). Expect no demotion, and add the `!= nil` mutant to mutants-t6062.json.

### L2. mutants-t6062.json has not been run by its own tool yet (not blocking)

Both entries WAITED in xc_mutants.py (the boot gate), so their verdicts come from a hand plant of both mutants in one
job, and that job's row names no tests. The reasoning above says the result is right. Still, the JSON is the record
that later sessions rerun. Run `tools/xc_mutants.py pywidget/ios pywidget/ios/Tests/mutants-t6062.json` once the gate
allows (with L1's mutant, if it is added), and put the two KILLED lines in the board note.

### L3. extension.md:21's new sentence states the mirror check more strongly than the code checks it (not blocking)

"the move happens only if the old text is still the widget's script and nothing has cleared that shortage's record
since it was read". The code asks something weaker for its first condition: that the mirror has not changed since the
margin read it. In the order this step closes, the mirror is already the new text's when the margin reads it, and the
second condition is what stops the move. Separately, a save that lands after the lock lets the move happen, and the
save's lift then takes it back. The end state is right in every order. But "only if" is not literally true of the
code, and these pages are meant to be exactly true. Suggested wording: "...the old text's shortage does not move the
new text: under the lock the move asks that the script has not changed since its figures were read and that the
shortage's record is still the one it read, and a save that lands after the move takes it back with the rest."

## Not findings

- The first-refusal branch (:716-719) still writes `record(refusal: process)` without asking about the text. A save
  whose clear lands between the peak read and that write leaves a refusal record that the old figures caused. I
  called this harmless in t6045 L1, and it still is: it demotes nothing by itself. A later process demotes only if
  the new text is refused there, on its own figure or the first-run figure. At most, the demotion comes one process
  sooner. The new comment's claim, "no order demotes the new text on the old text's figures", holds.
- `refused` returns `.demoted` when the lock wrote nothing (:729). This was already so at T-6045. A tap still logs its
  row (`logsAlways`). A turn that ran nothing logs no row, which is as before.
- ADR-007:223 (T-6112 line) matches the code: `WidgetLaneGuard.keep` (Shared/LaneGuard.swift:410-419) marks an existing
  marker judged and keeps its content. `forgetMarker` (:721-728) refuses a judged marker. The turn clears `lane-moved` for
  a judged marker (ExtensionLane.swift:485) and `logMarkerDemotion` writes the report row (:860). The lost-blame gap
  is the unlink by path after the second `lstat`, as stated. The test it names exists (ExtensionLaneTests:343).
  extension.md's softened sentence says the same in plain words. Both of my Lows on bad8cd3012 are closed.
- The handoff's MERGE POINT "no" (2 of 6 steps) and the memory line match the commits. One step ID per subject.
{% endraw %}

</div>
