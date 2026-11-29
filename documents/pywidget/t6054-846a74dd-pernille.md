---
layout: "default"
title: "Review of T-6054 at c6e2e0cde3..30d2e1db76 (Ines&#x27;s B&#x27;): new text forgets an old run&#x27;s marker"
section: "documents"
description: "The marker is no longer empty in shipping builds. I checked what reads it. logMarkerDemotion only reads judged, stuck and figures. markStuck decodes and re-encodes, so it keeps the stamp. The runtime&#x27;s lane.py only\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t6054-846a74dd-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 39 · Sun Nov 29</span><span><code>pywidget/docs/reviews/t6054-846a74dd-pernille.md</code></span></div><h1>Review of T-6054 at c6e2e0cde3..30d2e1db76 (Ines's B'): new text forgets an old run's marker</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13). Author: Idris. Decision: Ines. Reviewed: `git diff c6e2e0cde3..HEAD`, which is
eeab144a2b (the decision memo, docs/decisions/T-6054-stuck-marker-and-new-text.md), 846a74ddf4 (the build) and
30d2e1db76 (memory and event). I checked the code against the memo's Decision section, its three changes and its test
list. This started from my L1 in docs/reviews/t4181-4f1495ba-pernille.md. Paths are under pywidget/ios/ unless they
say otherwise; line numbers are at 30d2e1db76. Date: 2026-11-29.

## Tests run

- The author's job, J-20261129-0119-land-chk-a5ab71-1-59e8bd: main's ops/metrics/land_xc.jsonl has its `result` row
  (status passed, code 0, 608.6 s, only_testing PyWidgetTests). It ran on 5948709f53, "eeab144a with 8 uncommitted
  path(s)". `git diff 5948709f53 846a74ddf4` is empty, so the tree it tested is the build, byte for byte. The row gives
  no counts, so I have not checked 2877/0/2. ops/metrics/xc_second_tries.jsonl has no row for it.
- My own focused run of the ten T-6054 tests plus testTheSameTextResentLiftsNoKilledWidget did not run. xc.sh queued it
  as a <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-session job to be made on main when this branch lands
  (ops/lane-outbox/a-1795934284116947000-78298.json, untracked). The classifier refused my delete of that file, so it
  is still in the worktree, and I have not committed it. No finding below needs that run.
- The mutants file is in Idris's scratch, not here. I read the four mutants from the test comments ("clear never",
  "clear always", plain `add([id])`, "forgotten before the <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>'s checks or whatever the lift said") and worked
  through each by hand. Each turns a named test red.
- `python3 tools/site/how_it_works.py`: the page's `badged` anchor reads ok (7e8158687860). Its `ExtensionLane` anchor
  reads CHANGED. That anchor is for the run-length section, which this change does not touch.

## Verdict: PASS (nothing blocking; four Lows)

Each line of the Decision holds in the code:

- **One generation read per run.** ExtensionLane.swift:474 reads `generation` once, before the margin. That one value
  is used by the refusal's closure (:481), the marker's stamp (:494-495) and `sameText` (:506-507). The second read
  after the marker is gone.
- **Forgotten only on the lift's true path, under its lock.** LaneGuard.swift:318-323 (the call at :322) calls `forgetMarker` inside
  `locked`, after the read-back and on the path where the id was never listed. That second path is the important one:
  a stuck run is not demoted in its own process (memo fact 4), so the save finds the id off the list. The failed
  branches return false before that. The new mirror's generation is read there, after `mirror.commit`
  (WidgetScriptSave.swift:435, :457), so the comparison is against the mirror this save left. The other caller
  (`undone`, :432) has dropped the mirror, so the generation is nil and an old stamp differs, which is right for new
  text with no mirror.
- **Unstamped, junk and judged markers stay.** `forgetMarker` (LaneGuard.swift:707-714) needs a decoded marker that is
  not judged and has a stamp other than the mirror's. An empty marker or junk decodes to nil, and a stampless one fails
  `let stamp`.
- **A same-text resend keeps the marker.** `lifts` is `isNew`, and `newText` calls nothing else that touches the marker.
- **The extension's re-check.** ExtensionLane.swift:437 asks `files.hasMarker` inside `add(_:while:moved:)`, under the
  same flock the lift takes, so a lift either comes first (nothing is added and `.notInLane` is returned, :442-443) or
  comes after the add and lifts it. `add(_:while:moved:)` with an empty `moved` is `add([id])` plus the guard. A lock
  timeout with the marker still there returns `.demoted` and keeps the marker, as before.

The marker is no longer empty in shipping builds. I checked what reads it. `logMarkerDemotion` only reads `judged`,
`stuck` and `figures`. `markStuck` decodes and re-encodes, so it keeps the stamp. The runtime's lane.py only names the
file. Older builds' decoders ignore the new key. A premade's generation is the constant (0,0), and no new-text save
reaches a premade, so its marker never matches the forgetting rule.

The tests pin the Decision's list: testNewTextForgetsTheLastRun flips, and its message says what it now pins. The fact
4 path runs end to end through the real save and two ExtensionLane processes
(testAStuckRunOfTheOldTextLeavesTheFixedTextInTheWidget): no killed row, no lane-moved, no badge after `ok`. There
are tests for a new run's own stamp kept, a same-text resend over a moved mirror, empty/stampless/junk/judged markers
kept, a failed lift keeping the marker, markStuck keeping the stamp, the read-to-add window, and a stamped marker
still demoting in the extension. The docs (extension.md:21, ADR-007 s3 item 6, s5's marker bullet, the dated s7.2
line, and the comments the memo lists) say what the code does, and the s7.2 line keeps the iPhone check as owed.

## Findings

### L1. "One read per run" is in the code, but no test pins it

Change 2 is met (ExtensionLane.swift:474), but a mutant that reads the generation again just before `writeMarker`, or
again for `sameText` after the marker (the old code), stays green. In testARunsMarkerIsStampedWithTheMirrorItRead the
mirror swaps during the run (`hold`), after every read. `headroom()` is called after the read and before the marker
(:475), so a `headroom` closure that swaps the mirror pins the change: the stamp must be the old mirror's, and the
run's peak must not be kept. Add that case.

### L2. forgetMarker's identity check narrows the window but does not close it

LaneGuard.swift:700-705 says the marker "is removed only if it is still the one read". The unlink is by path, after
the second `lstat` (:711-713), so a rename in between is still unlinked. I worked out which writers can land in that
gap, and none of them does harm:
- `markStuck` of the same old-text run: removing it is what the Decision asks for.
- `WidgetLaneGuard.keep` (LaneGuard.swift:409) writes only when there is no marker, and here there is one.
- A new run's `writeMarker` needs a turn that found no marker while the old one was still there.

So the comment should say "narrows to the gap before `unlink`; the only writer that can land there is the same run's
stuck mark". Also, no test drops the inode check. A mutant without it stays green. The case is a marker re-written
(new inode) between the two `lstat`s, and it needs a hook, so a reworded comment is enough.

### L3. A blame folded into an existing marker is not marked judged, so new text now forgets it

`WidgetLaneGuard.keep` (LaneGuard.swift:403-411) leaves an existing marker as it is. Take a blamed id that already has
a stamped, unjudged marker: for example, `lane_tampered_before` blames a widget whose last run was killed, and the list
can't take the add. A new-text save then forgets that marker, and the blame goes with it. Before T-6054, that marker
demoted (as `killed`). The result is what the list path gives, since a new-text lift removes a listed judged id too.
So this does not go against the memo's reasoning. But "a judged marker demotes as before" (ADR-007 s3 item 6, s7.2) and
the `Marker.generation` comment ("Nil: ... or a judged one") hold only for markers `keep` writes itself. Either have
`keep` set `judged` on a marker that is already there, as `markStuck` sets `stuck`, or say in s7.2 that a blame kept
on an existing marker goes with new text. The case is narrow: it needs an unwritable list and a second widget's
leftover marker.

### L4. The docs don't say that a marker from the build before this one still counts

A marker written by a build from before 846a74ddf4 has no stamp, so after the update, a stuck or killed run from that
build still moves the new text to the app with the badge. ADR-007 s3 item 6 says "an unstamped marker demotes as
before", which is true but reads as an edge case. extension.md:21 says nothing. It is a one-time effect in test builds
with the switch on. Add a clause to extension.md ("a run from before this build still counts once"), or leave it and
note it on the iPhone check, which will meet it if the phone has an old marker.

### Not findings, carried

- After `add` returns true, the marker path still clears the marker, writes `lane-moved` `killed` and the killed row
  outside the lock (ExtensionLane.swift:438-441). So a lift in that gap leaves a `killed` reason and row on a widget
  that is off the list. This is the memo's out-of-scope item, unchanged by B'.
- Risk (a) stands as the memo says: a save between `writeMarker` and the run's read of its script runs the new text
  under the old stamp, and the save removes that marker, so a <span title="A test written in advance. If it fires, we drop the idea.">kill</span> there goes unrecorded once. In the reverse order (a
  save between the read at :474 and `writeMarker`), a kill is charged to the new text, which errs toward the demotion.
- The iPhone check (one kill and one stuck run) is still owed before the card closes.
{% endraw %}

</div>
