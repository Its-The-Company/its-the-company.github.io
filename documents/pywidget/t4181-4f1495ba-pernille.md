---
layout: "default"
title: "Review of T-4181 at c4ec7c2a..4f1495ba (T-4837, T-4633): the notes describe today&#x27;s widget rule; a save is judged on its own text"
section: "documents"
description: "The generation check closes the race the board line names. The order is right: a save swaps the mirror (one rename, LaneMirror.commit), then lifts under the list&#x27;s lock. The run&#x27;s move asks sameText under that same lock\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4181-4f1495ba-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 38 · Sat Nov 28</span><span><code>pywidget/docs/reviews/t4181-4f1495ba-pernille.md</code></span></div><h1>Review of T-4181 at c4ec7c2a..4f1495ba (T-4837, T-4633): the notes describe today's widget rule; a save is judged on its own text</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13). Author: Idris. Reviewed: `git diff main...HEAD` (merge base 0c1efd292c), which is
c4ec7c2a7b (T-4837), 3f0cc5efca (T-4633) and 4f1495ba36 (the handoff note and memory). I checked each step against its
board line's Done-when (`ops/board.md`, T-4633 and T-4837) and against T-4518 L1 and L2. Paths are under pywidget/ios/
unless they say otherwise; line numbers are at 4f1495ba36. Date: 2026-11-28.

## Tests run

- `python3 -m unittest test_lane` in pywidget/tests/bridge: 77 run, OK (the new pin test included).
- No Xcode run: no finding needed one. The author's jobs (whole target 2844/0/2, J-20261128-1925-...309f5a;
  LaneWarmWindowTests 6/0, J-20261128-1939-...0425e7) I have not checked against their logs.
- The mutants file the handoff names (T-4181-idris/t4633-mutants.json) is in Idris's scratch, not in this worktree. I
  read the one verdict from the handoff ("no generation check" killed); the five on exit 75 have none.

## Verdict: PASS (nothing blocking; four Lows)

The generation check closes the race the board line names. The order is right: a save swaps the mirror (one rename,
LaneMirror.commit), then <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> under the list's lock. The run's move asks `sameText` under that same lock
(LaneGuard.swift:325). So a move either sees the swap and writes nothing, or comes first and is lifted. The reason is
written inside that lock, so no reason lands after a lift has cleared it. The mirror's device and inode work as a
generation. A RENAME_SWAP gives the new folder its own inode, and an undone send swaps the old one back, inode and all,
so the run is again judged on its own text. A run's own write inside the folder changes nothing
(testARunsOwnWriteInTheMirrorStillMovesTheWidget). A dropped mirror reads nil and moves nothing. With no group the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>
never runs (ExtensionLane.swift:318), so `mirror != nil` blocks no real move. liftForNewText now clears lane-moved only
after a read-back that worked (L1), and clearLastRun keeps the file.

The tests go red without the fix. testANewTextLiftThatFailsKeepsTheReason fails on the old clearLastRun.
testASaveDuringTheRunIsNotChargedWithThatRun fails without the move check (the killed mutant) and without the peak check
(the save's clear runs inside `during`, before the record). testTheSameTextResentLiftsNoKilledWidget fails with `lifts`
always true.

T-4837: each named file now states T-4494's rule. privacy-label.md has "every sent script", C2-device-api.md s1.7 names
no default "app", and LauncherPremadeSlots.swift:179-183 gives a reason for the forced redraw that holds
(RefreshSchedule.floor is 15 * 60, the rerun rule's interval). test_widgetkit_checks_default_is_the_record goes red
if the script's default and the record drift apart. ADR-007 s5 is Ines's and is not in this change.

## Findings

### L1. The docs sentence claims more than the code holds

pywidget/docs/how-it-works/extension.md:21: "A save that lands while the old text is still running in the widget is
not judged by that run". Two paths still charge the new text with the old run:
- a stuck run's marker (ExtensionLane.swift, `files.markStuck()`). The next process demotes the new text as killed, with
  the badge. testNewTextForgetsTheLastRun (Tests/LaneMirrorTests.swift:271-275) pins this, and the handoff names it as
  open.
- the guard's judging (`judge`, ExtensionLane.swift:783), which blames the widget id for a broken rule or a malformed
  reply.
The second is right as a rule about the process. The first is the open decision. Either way the page should say
"the old run's size", or name the <span title="A test written in advance. If it fires, we drop the idea.">kill</span> exception, until the decision lands. The marker decision has no board line yet.
It needs one, or it lives only in a handoff note.

### L2. The peak's unlocked check has a worse result than its comment says

ExtensionLane.swift:498. The comment says a stale peak only means the next run "starts from this peak". Through the
margin it can do more. A peak taken from the old text and twice the headroom refuses the new text in one process and
again in the next, and `refused` (ExtensionLane.swift:633-635) then demotes it as `refused`, with no run of its own. The
window is small (the save's swap and clearLastRun between the check and the write). It can be closed cheaply: ask
`sameText()` again after `record(peak:)` and remove the peak if it no longer holds. If the swap comes before that second
check, the check sees it. If it comes after, the save's clearLastRun does the removing. Not blocking. Fix it or reword
the comment.

### L3. A save during a margin refusal still leaves a stale reason (the L1 class, older code)

ExtensionLane.swift:633-635: `demotions.add([id])`, then `record(moved: .refused)` outside the lock. A lift that lands
between them leaves `refused` on a widget that is no longer listed. This line is not in the diff, but it is the
pattern T-4633 fixed for the size move, and `add(_:while:moved:)` (with `{ true }`) fixes it the same way.

### L4. No test holds isNew's sibling and removal halves

WidgetScriptSave.swift:471-480. Only the main script's bytes have a test that fails if they are ignored: the last send in
testTheSameTextResentLiftsNoKilledWidget. A mutant that compares only the main entry, or skips the `removing` check,
passes every test I can find. testAnEditedSiblingForgetsTheLastRun and testRemovedSiblingLeavesTheWidget (Tests/WidgetScriptSaveTests.swift:661) neither asserts a lift.
Add the demotion and its reason to each, as the resend test does. These are probably among the five mutants with no
verdict, so run those again before calling isNew covered.

## Not findings

- `.moves` with `isNew` false would keep the cloned lane-moved under a new id. It cannot come up: the id is in the
  script's own text, so a rename always changes the main entry.
- A premade's generation is a constant (0, 0): a premade has no send, so `sameText` is always true for it. That is
  correct.
{% endraw %}

</div>
