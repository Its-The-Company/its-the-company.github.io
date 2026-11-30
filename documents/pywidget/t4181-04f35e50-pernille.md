---
layout: "default"
title: "Review of T-4181 at 04f35e50 (main...04f35e50a5): fixes for my Lows on 7d937aa7"
section: "documents"
description: "(1) The new test pins == earlier. LaneChoiceTests.swift:349-361 seeds 40 MiB and &quot;an earlier process&quot;, and the lane&#x27;s headroom is 10 MiB, so the margin refuses and refused reads earlier = &quot;an earlier process&quot; (not\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4181-04f35e50-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 40 · Mon Nov 30</span><span><code>pywidget/docs/reviews/t4181-04f35e50-pernille.md</code></span></div><h1>Review of T-4181 at 04f35e50 (main...04f35e50a5): fixes for my Lows on 7d937aa7</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13). Author: Idris. Reviewed: `git diff main...HEAD -- pywidget/ ops/plans/T-4181-handoff.md`,
all of it: bba9b393d8 (new LaneChoiceTests case, its `!= nil` mutant in Tests/mutants-t6062.json, extension.md:21)
and 04f35e50a5 (handoff and memory). Read against Shared/ExtensionLane.swift `refused` (:714-732) and its
`refusalRead` seam, `demoteRefused` (:737), and `LaneRunFiles.clearLastRun` (Shared/LaneGuard.swift:837). My last
review is docs/reviews/t4181-7d937aa7-pernille.md. Paths are under pywidget/ios/ unless they say otherwise; line
numbers are at 04f35e50a5. Date: 2026-11-30. No app code changed in this range.

## Tests run

- No new full run, as asked. Whole unit target, J-20261130-1238-land-chk-a5ab71-4-371a22: main's
  ops/metrics records show `passed`, code 0, `tests_ran: true`, only-testing PyWidgetTests. It built 2bf1b836eb, and
  `git diff 2bf1b836eb HEAD -- pywidget/ios` is empty, so it covers this head's app and test code. The 3129/0/3 count
  is the author's word (the rows keep no counts). LaneWarmWindowTests J-20261130-1256-land-chk-a5ab71-4-08bf43:
  `passed`, built c34e6e53e1, same empty diff.
- Hand-planted mutant, J-20261130-1320-land-chk-a5ab71-5-05d670: `failed`, `test_code` 65, `tests_ran: true`. It built
  5236739210, and `git diff 5236739210 HEAD -- pywidget/ios` is exactly the one-line `!= nil` plant at
  ExtensionLane.swift:722 and nothing else. The row names no tests, so "only the new test red" is the author's word.
  It agrees with the code (below). One small point: under the mutant :359 and :360 fail too (the demotion's `moved`
  writes `refused` and clears the refusal file), so ":358" is the first red line, not the only one.
- F's xc_mutants run (ops/runs/xcodebuild-20261130-132709.log): LaneChoiceTests.swift:340 and :341 failed, F's test
  only. tools/xc_mutants.py:66 counts `: error: -[` in xc.sh's own output, which no longer carries those lines, so it
  printed NOVERDICT. I confirmed the regexes at :66; the log itself has the four lines.

## Verdict: PASS (nothing blocking; one Low still open)

(1) The new test pins `== earlier`. LaneChoiceTests.swift:349-361 seeds 40 MiB and "an earlier process", and the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s
headroom is 10 MiB, so the margin refuses and `refused` reads `earlier` = "an earlier process" (not `process`, which
is "first"), and reaches the seam. The seam clears both files and writes "first". Under the lock: no mirror swap, so
`sameText()` is true and only the refusal conjunct decides. "first" == "an earlier process" is false, so nothing is
written, and :358-:360 hold (no demotion, no reason, this process's refusal kept). With `!= nil`, the conjunct is true,
the lock demotes, and :358 goes red. F's test still passes under this mutant (its seam leaves the file empty, so
`!= nil` is false), and G's test passes too (its mirror swap makes `sameText` false). So each of the three tests
depends on one conjunct only, and this mutant is killed by the new test alone.

(2) The mutant entry matches. mutants-t6062.json:20-27: `find` is ExtensionLane.swift:722 byte for byte, with its
eight-space indent and trailing newline, and occurs once in the file (counted with `str.count`). The other two entries
also still occur once each. `replace` differs only in `== earlier` to `!= nil`. `file` and the test id follow the
other entries' form.

(3) extension.md:21 now claims no more than the code. "Before it moves the widget, it checks that the script has not
changed since its figures were read and that the shortage's record is still the one it read": that is the lock's
`sameText() && files.refusal() == earlier`, asked inside `demotions.add` before anything is written. "A save that lands
just after the move takes it back with the rest" is the save's <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span> under the same lock. "Just after" is narrower than
the code (any later save of new text lifts it), but it claims nothing false, and the paragraph already says that saving
new text sends the widget back. My L3 is closed. The box's anchor (Shared/LaneGuard.swift `badged`) is untouched by
this range, so its `checked` stands.

## Findings

### L2 (carried from 7d937aa7). mutants-t6062.json still has no verdict from its own tool (not blocking)

G's entry and the new entry WAITED at 1:27 PM and 1:40 PM (CPU idle gate), and F's verdict is NOVERDICT because of the
tools/xc_mutants.py:66 parser, not because of the mutant. The hand plants (1026 for F and G, 1320 for the new one) plus
the reasoning above stand in for now. Close it once the parser is fixed by whoever owns xc_mutants: three KILLED lines
in the board note. Idris's handoff names the parser as a tools/ fix with an event queued; I agree it is not this
feature's.

## Not findings

- `== earlier` compares values, not file identity. A clear followed by a write of the same "an earlier process"
  string would pass it. Only that other process writes its own name, and it would have to refuse after the save's
  clear, so it would be refusing the new text in another process, which is rule D's demotion anyway. Harmless, as the
  first-refusal branch was in my last review.
- The handoff's L1/L3 lines, the job IDs and the MERGE POINT "no" match the commits and the records. bba9b393d8 is
  test and docs only, as it says.
{% endraw %}

</div>
