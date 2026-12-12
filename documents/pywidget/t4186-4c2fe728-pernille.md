---
layout: "default"
title: "T-4186 review: 684ff99289..4c2fe7283e"
section: "documents"
description: "Four commits by Idris: T-7520 handoff (no code), T-4281 partial (my M1 and L1 from the review of 86451f1876), T-7519 (ConsoleIntake: a flood decoded off the main actor, handed over in bounded batches), T-7785 partial\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4186-4c2fe728-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 52 · Sat Dec 12</span><span><code>pywidget/docs/reviews/t4186-4c2fe728-pernille.md</code></span></div><h1>T-4186 review: 684ff99289..4c2fe7283e</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Four commits by Idris: T-7520 handoff (no code), T-4281 partial (my M1 and L1 from the review of 86451f1876),
T-7519 (ConsoleIntake: a flood decoded off the main actor, handed over in bounded batches), T-7785 partial (the theme
maker test scrolls to New Theme). I read the whole diff, the ConsoleModel paths it touches (render, feed, flush, close,
ProjectConsole.feed/append, PyBridge.records) and the four flood logs. No Xcode run from me.

**Verdict: PASS with notes.** The intake is correct on order, per-run decoding and the end-of-run flush, and the
measurement holds up against its logs. The Mediums below should be fixed before this reaches TestFlight; none of them
corrupts output in the common case.

## Blocking

None.

## Medium

**M1. close() no longer stops delivery.** `pywidget/ios/App/Editor/ConsoleIntake.swift:144-162`,
`pywidget/ios/App/PyWidgetApp.swift:1796-1800`, `:1971`, `:2181`.
`close()` cancels `recordsTask`, which now ends only the reader. A `drain()` task already scheduled is an unstructured
main-actor Task that nobody cancels. It keeps handing over everything buffered, one batch per ~20 ms, to the model
through the weak `deliver` closure, and neither the closure nor `render(_ items:)` checks `closed`. If the window closes
while a run's `finished` sits in the buffer (for example behind a flood backlog after Stop), that `finished` renders.
That calls `logConsoleRun` (a second runs-log row after close's own `runRowWritten`) and `RatingPrompt.runFinished`, and
writes output into a project console the window has detached from. The comment at `:1971` ("the records task ends
below, so this run's `finished` is never rendered and no row is written") is no longer what the code guarantees.
Today `ConsoleModels.discard` usually frees the model at once, so the weak reference most often ends it, but the
guarantee now rests on deallocation timing. Fix: `guard let self, !self.closed else { return false }` in the deliver
closure, and a test that closes a model with a buffered `finished` and checks that no row is written.

**M2. The bound limits a batch, not memory or latency.** `ConsoleIntake.swift:26-27` (unbounded `items`), `:32`, `:144-147`.
The drain sleeps 16 ms *after* each delivery, so the cadence is a little over a frame. The after logs show it:
`flushes 393 ... 8.03 s` (xcodebuild-20261212-131558.log), one batch per ~20 ms, a ceiling of about 25,000 two-piece
lines a second. HEAD took all 200,000 lines in 6.64-6.85 s, so flood.py prints at least ~30,000 lines a second.
Nothing slows the producer: `backpressureBytes` <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parks</span> write() only on the C ring, which the consumer queue empties into
the AsyncStream at once, and the intake empties that at once. So for as long as a script prints faster than the ceiling
(`while True: print(i)`), the intake buffer grows without limit. `finished`, Stop's "Stopped" line, an input prompt and
the Run button's return all wait behind the whole backlog. The transcript keeps only 10,000 lines
(`BridgeLimits.consoleMaxLines`), so beyond that the backlog is decoded and held only to be thrown away. On iPad every
window's intake also decodes and buffers every run's output (the `lastRunID` check now comes at delivery, not before
decoding). I did not measure memory; the numbers here come from the logs' own counts. Suggested fix: when the waiting
output passes what the transcript keeps, drop the oldest output items in the intake (keep every non-output record) and
count them toward the truncation note. Optionally pace the drain to the frame rather than sleep-after-work.

**M3. The bounded-take test has no recorded Xcode pass.** Commit 7367931b0f cites "ConsoleIntakeTests 7/0"
(J-20261212-1331-...-28cf63), but `pywidget/ios/Tests/ConsoleIntakeTests.swift` has 8 tests. The eighth,
`testATakeHoldsAtMostMaxPiecesAndTheRestWaitsInOrder`, is the one that holds the bound. Its only recorded pass is the
12-11 host harness. The job result is not in the repository, so I cannot tell whether one test did not run or the count
is a slip. Idris: say which, and run the class once on the branch.

## Low

**L1. `testTheIntakeStopsWhenNoOneTakesItsBatches` can hang on a loaded Simulator.** `ConsoleIntakeTests.swift:141-157`.
It relies on the reader taking "a" and the drain answering false within the 200 ms sleep. If the reader is late and
reads a, b and c in one go, all three `add`s return true, and the reader then waits for a fourth record that never
comes. The 5 s guard then fails the test. Finish the stream (`cont.finish()`) after c, or assert on `add`'s return
directly. This is the one item I see that could turn the whole-target run red, and only under load.

**L2. Weak batching assertion.** `ConsoleIntakeTests.swift:136`: `got.batches < 2001` passes when only one pair of
records was joined. Assert that each delivered batch weighs at most `maxPieces` (as the buffer test does) and that the
batch count is small, say at most 10.

**L3. The shipped stdout/stderr path is no longer the one most console tests exercise.** `PyWidgetApp.swift:2133-2135`:
for a run's output, `render(_ r:)` is now reached only by tests that call it directly (19 calls in ConsoleModelsTests),
and the model-level `decoders` at `:2152` are flushed but never fed in production. Either route those tests through a
`ConsoleIntakeBuffer` or say in the comment that this branch is test-only.

**L4. The doc says "at most 1,024 a screen frame".** `documents/app/editor.md` (T-7519 section). The log says
one batch per ~20 ms (M2). Change the doc's wording if the pacing stays as it is.

## Info

- **T-4281 M1: closed in code.** `LaneReadoutSeed.swift` keeps a ledger in the App Group. Each seeded launch takes back
  every ledger key plus its own: the demotion, `lane-moved`, `widgets/<key>/` and `log/widgets/<key>/`. It records its
  key before writing anything. `testTheSeedTakesBackEveryKeyAnEarlierLaunchLeft` holds the take-back on a made
  container, and a key the seed did not write stays demoted. It calls `takeBack` directly, so the order inside
  `seed()` (take back, then record, then write) is covered only by the UI walk.
- **T-4281 L1: half closed, as the handoff says.** `LaneReadoutUITests.swift:73-95` reads the strip's pixels with
  Vision (accurate, no language correction), in light and dark, and requires every line's words. That is a real check
  of what is drawn. The light and dark PNGs have still not been looked at by a person. The `none` case draws "Not
  measured yet" twice, which is a matter for Maren's words.
- **Order, per-run streams, end of run:** correct. Records and output items keep their arrival order across stdout,
  stderr, run 0 and other records. A split character or escape stays whole within its run and stream. A dangling
  partial goes out as U+FFFD before its run's `finished`, in HEAD's order. Run N's open escape no longer swallows run
  N+1's output (HEAD's filters were per console, not per run). The lock and `deliver` run in one main-actor job with no
  suspension between them, so a drain that ends and the next one cannot reorder batches. The model is held weakly, so
  ConsoleModelsTests' freed-model check is unaffected.
- **Small leak:** a run whose `finished` never arrives keeps its decoder and filter in `streams` (`ConsoleIntake.swift:26`).
- **T-7785:** `reach` (`EditorThemeMakerUITests.swift:49-53`) has no initial wait before it starts swiping, which
  `tapWhenThere` had. It passed once on FCC3968B. The leftover themes on that Simulator are worked around, not removed.
- **Measurement:** the four logs' frame lines match the table in editor.md and the handoff exactly, and the runs used
  `name=iPhone 17e`.
- **Whole PyWidgetTests:** apart from L1 under load, nothing here looks likely to turn it red. The bridge-backed
  console tests poll with `eventually`, and the added latency is about 16-20 ms a batch. The new LaneReadoutTests case
  writes only to a temporary container.
{% endraw %}

</div>
