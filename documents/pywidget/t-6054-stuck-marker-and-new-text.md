---
layout: "default"
title: "T-6054: does an old run&#x27;s marker charge new script text? (decision memo)"
section: "documents"
description: "B&#x27;, with three changes. Decided by Ines, 2026-11-28, under ADR-007 s7.2 (dated line added there). Idris builds; the card&#x27;s reviewer reviews (Commandment 13). Until that build lands, A is what ships, and extension.md:21\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/build-plan/decisions/' | relative_url }}">← Decisions</a><a href="{{ '/documents/pywidget/t-6054-stuck-marker-and-new-text.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Decision</span><span>Day 38 · Sat Nov 28</span><span><code>pywidget/docs/decisions/T-6054-stuck-marker-and-new-text.md</code></span></div><h1>T-6054: does an old run's marker charge new script text? (decision memo)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Draft by Idris, 2026-11-28, for Ines to decide (ADR-007 s7.2). Not committed, nothing changed in code. Line numbers are
at c6e2e0cde3, paths under pywidget/. Source: Pernille's L1, docs/reviews/t4181-4f1495ba-pernille.md:40-51.

## Facts

1. A run writes `ext.marker` before it starts (ios/Shared/ExtensionLane.swift:478) and clears it after, except a stuck
   run, which keeps it and marks it as its own (`markStuck`, :504-506; ios/Shared/LaneGuard.swift:684-692). A run
   killed by iOS never reaches :506, so its marker stays too. The shipping marker is an empty file (ExtensionLane:471-472).
2. The next turn that finds any marker demotes the widget at once, writes `lane-moved` `killed` (badged) and a `killed`
   row, or no row for a stuck-marked marker behind its own `stuck` row (ExtensionLane:418-432, :766-778). "Whatever it
   holds, a marker demotes" (LaneGuard:636-640).
3. A save of new text clears the peak and the refusal (`clearLastRun`, LaneGuard:791-794) and <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> the demotion
   (`liftForNewText`, LaneGuard:302-321; ios/App/Projects/WidgetScriptSave.swift:467-472). It leaves the marker.
   testNewTextForgetsTheLastRun pins that (ios/Tests/LaneMirrorTests.swift:267-277).
4. So the window is longer than "while the old run is stuck": it is any time between the old run's start and the next
   extension turn for that widget. The likely path: a stuck badge, the person fixes the loop and saves, the save's
   reload finds the old marker, and the fixed text is demoted to the app with the badge. It stays there until another
   new-text save, or an app run plus the person's say-so (ADR-007 s5, docs/decisions/ADR-007-execution-architecture.md:90).
5. The size path already forgets the old run: T-4633 checks `LaneEntry.generation` (the mirror folder's device and
   inode, ExtensionLane:966-981) so the old run's figures neither move nor measure the new text (:459-467, :486-489,
   LaneGuard:323-330).
6. ADR-007 s3 item 6 (:41) says "a marker found (killed) ... a refusal ... Saving new script text clears both, so an
   edited script tries the widget again." The code clears the refusal file but not the marker file. Either the ADR means
   only the demotion, or the code falls short of it.
7. docs/how-it-works/extension.md:21 already states today's rule (A): an old run that iOS ends, or that broke the
   widget's rules, still counts against the new text. Pernille's docs point is met; only the decision is open.
8. The guard's blame (`judge`, ExtensionLane:814; `carryOut`, LaneGuard:370-388) is a verdict on the process. When the
   list can't take it, it is kept as a judged marker (LaneGuard:395-401). Pernille calls that one right (L1).
9. A script can write its own marker and its own demotion list (LaneGuard:592-597, :648-651). The memory <span title="A test written in advance. If it fires, we drop the idea.">kill</span> is the
   backstop.

## Option A: keep it (a kill belongs to the process)

- Code, tests: none. Docs: one dated line in ADR-007 s7.2 recording the rule, and a word in s3 item 6 so "clears both"
  says the demotion, not a marker still pending.
- Cost: nothing now.
- Risk: the fix-a-stuck-script flow in fact 4 ends with the fixed text in the app, badged, on the first try. It breaks
  "new text is a first run" (s3 item 6) for kills only, while the size path (fact 5) keeps it. The reason given, the
  guard's process blame, fits tampering (fact 8). A kill or a hang is a verdict on the text that ran, like the size figure.

## Option B: stamp the marker with the generation

As the board puts it, the extension would skip a marker whose generation differs from the mirror's. That breaks in two
places:
- A same-text resend over a mirror that moved anyway (a file a run left there: `isNew` false, WidgetScriptSave:457-472)
  changes the generation, so a killed text would get tried again. testTheSameTextResentLiftsNoKilledWidget
  (LaneMirrorTests:291-311) exists to stop exactly that, and a script can move its own mirror on purpose.
- It ends "whatever it holds, a marker demotes" (fact 2) on the read side.

**B as I would build it (B'):** the stamp is written by the extension; the forgetting is done by the app's new-text save.
- Code: `Generation` becomes Codable. `Marker` gets `generation`, read just before `writeMarker` (ExtensionLane:478).
  `markStuck` already keeps the marker's fields. `newText(lifts: true)` removes, inside `liftForNewText`'s lock, a marker
  that has a generation that differs from the new mirror's and is not `judged`. A marker with no stamp (an older
  build's, a judged one, junk) stays and demotes as now. Same-text resends touch nothing. In the extension, the marker
  demotion's `add` checks, under the same lock, that the marker is still there, as `add(_:while:moved:)` does. Otherwise a
  turn that read the marker before the save cleared it demotes the new text after the lift. The extension's read rule
  stays the same.
- Tests: testNewTextForgetsTheLastRun flips (an old-generation marker is gone after new text). New tests: a marker
  stamped with the new generation stays; a same-text resend over a moved mirror keeps the marker; a judged or unstamped
  marker survives new text; `markStuck` keeps the stamp; the marker cleared between the read and the add demotes
  nothing. Mutants: "clear always" and "clear never" each turn a test red.
- Docs: extension.md:21 (the iOS-ended clause goes, the broken-rules clause stays), ADR-007 s5 bullet (:90) and s3
  item 6 (:41), the Marker and LaneRunFiles comments (LaneGuard:585-590, :636-640; ExtensionLane:471-472, :750-765).
- Cost: about a day with tests and mutants, a review (Commandment 13), and an iPhone check of one kill and one stuck run.
- Risk: (a) a run that read the generation just before a swap can run the new text under an old stamp. The save clears
  that marker, and that one kill goes unrecorded. The next run writes a correct marker, so it costs at most one more
  killed run per save. (b) A forged stamp gets nothing: only a new-text save clears it, and that save lifts the
  demotion anyway. (c) An APFS inode reused for a new folder looks like the same text and errs toward A. (d) The
  loop breaker no longer sees that one old kill on the new text.
- Out of scope, noted: the marker path writes `lane-moved` after `add` returns, outside the lock (ExtensionLane:427-429),
  so a lift in that gap leaves a `killed` reason on a widget that is off the list. This is true under both A and B'.

## Recommendation

B'. A kill or a hang is a verdict on the text that ran. The size path and ADR-007 s3 item 6 already treat new text as a
first run. A leaves the most likely repair (fixing a stuck script) badged in the app. B' keeps the extension's
fail-closed read and puts the forgetting in the save, which already lifts the demotion. Judged markers stay as they are.
If Ines picks A, the work is the two ADR lines above and the board line closes.

## Decision

**B', with three changes.** Decided by Ines, 2026-11-28, under ADR-007 s7.2 (dated line added there). Idris builds;
the card's reviewer reviews (Commandment 13). Until that build lands, A is what ships, and extension.md:21 stays as it is.

What I checked myself, at c6e2e0cde3: facts 1 to 5 and 8 hold as written (ExtensionLane:418-432, :478, :506, :766-778,
:966-981; LaneGuard:302-321, :636-640, :684-692, :791-794; WidgetScriptSave:457-472; LaneMirrorTests:267-311). The fix-a-
stuck-loop path in fact 4 is real: the stuck run writes its `stuck` row and status but is not demoted in its own process,
so the save lifts nothing and the next process's marker read moves the fixed text to the app with the `killed` badge.

One claim needs correcting. B as the board words it would not turn testTheSameTextResentLiftsNoKilledWidget red: that
test plants no marker, so the extension's read never sees it. What B breaks is the rule the test pins. A run killed with
a marker left, then a same-text resend over a mirror that moved, gives the marker an older generation, and B would run
the killed text in the widget again. A script can move its own mirror, so that is a way round the demotion. The objection
to B stands; the test's name is the wrong evidence for it. B' needs the new test that covers this, which the memo already
lists ("a same-text resend over a moved mirror keeps the marker").

Reason. ADR-007 s3 item 4 says a new or edited script starts in the widget, and s4.3 counts `stuck` and a dead process as
the script's own failure. So a kill or a hang is a verdict on the text that ran, as the size figure is (T-4633). Under A
the most likely repair, fixing a hung loop and saving, lands in the app with the badge on its first try, which neither
rule allows. B' keeps the extension's read fail-closed ("whatever it holds, a marker demotes") and puts the forgetting in
the one place that already decides new text: the save's lift, keyed on `isNew`. The marker was never a security boundary
(fact 9: a script can write or remove its own); the memory kill is, and B' leaves it alone. The cost, about a day and an
iPhone check, is small against a release planned for 2027-07-15.

To argue A once more: an iOS kill can be the process's (memory at rest) rather than the text's. If so, the new text is
killed on its own first run and demoted then, so B' costs at most one more kill per new-text save. I accept that cost.

Changes to B' as drafted:
1. **The marker goes only with a lift that worked.** Remove the old-generation, unjudged marker inside
   `liftForNewText`'s lock and only on its true path, as `lane-moved` goes (T-4633 L1). A lift that fails leaves the
   demotion, the reason and the marker together.
2. **One generation read per run.** Read `LaneEntry.generation` once, before `writeMarker`, and use that one value both
   for the stamp and for `sameText` (now read after the marker, ExtensionLane:486). Then the marker and the size path
   charge a run to the same text, and risk (a) has one window, not two.
3. **Tests, added to the memo's list:** a stuck-marked marker of the old generation is gone after new text, and the next
   turn writes no `killed` row and no `lane-moved` (the fact 4 path end to end, with the badge gone after the new text's
   `ok`); a lift that fails keeps the marker. testNewTextForgetsTheLastRun flips as the memo says; its assertion message
   must say what it now pins.

Not changed by this decision: the guard's judged markers (fact 8, they demote as now); the loop breaker's reading of old
rows (risk (d) and the old `stuck` row still in runs.jsonl stay as they are, and a later card can take them up if the
phone shows them); the unlocked `lane-moved` write after `add` (out of scope, as noted).

Docs, with the build and in the same change: extension.md:21, ADR-007 s3 item 6 and the s5 marker bullet, and the
comments the memo lists. Each says B' only once the code at HEAD does it.
{% endraw %}

</div>
