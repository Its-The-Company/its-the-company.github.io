---
layout: "default"
title: "Review of T-4181 at 68ac8237 (ede4fabc5c..68ac8237fa): T-5276 partial, T-4821, T-5022, T-5060, T-5061"
section: "documents"
description: "Host, test_gate_premade.py whole file on a clean copy of HEAD (scratch T-4181-pernille): OK on 3.9.6 and 3.13.18."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4181-68ac8237-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 40 · Mon Nov 30</span><span><code>pywidget/docs/reviews/t4181-68ac8237-pernille.md</code></span></div><h1>Review of T-4181 at 68ac8237 (ede4fabc5c..68ac8237fa): T-5276 partial, T-4821, T-5022, T-5060, T-5061</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13, once per merge). Author: Idris. Reviewed: the whole diff and each commit,
1c9d4b6b0d (T-5276, partial), a613b338a3 (T-4821), f86e32828d (T-5022), eeebd60756 (T-5060), 6ebcf82f8a (T-5061),
the handoff's 11-30 sections (ops/plans/T-4181-handoff.md:871-904), Idris's memory line and the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-outbox event.
Board lines read for each step. Also read, for what the change leans on: lane.py `send_lane`'s error row, HoldGIL.c,
ConsoleModel.boot, PyWidgetApp's launch path, ExtensionLane.turn's marker path, LaneDemotions.remove, WidgetActivityView,
DeveloperMode.swift and ActivityList.<span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>. Line numbers are at 68ac8237fa. Date: 2026-11-30.

## What I ran

- Host, `test_gate_premade.py` whole file on a clean copy of HEAD (scratch T-4181-pernille): OK on 3.9.6 and 3.13.18.
- Mutant, scratch only: `_premade.open_store` ignoring `FILE_KEY` (`if False and FILE_KEY in state`):
  `LadderTests.test_read_draws_what_it_did_and_a_preview_writes_nothing` red, `{'lane-held': b'10'} != {}`. KILLED, as the
  commit says. The scratch copy was thrown away; nothing in the worktree was touched.
- Host probe of lane.py's `send_lane` (as the glue calls it, `-I`, both Pythons) on SendLaneTests' NUL text: whole text
  `{"lane": "app", "name": null, "line": null}`, the text cut at the NUL `{"lane": "widget", ...}`. That matches the new
  test's two rows on 3.9 and 3.13.
- Runner jobs in main's ops/metrics/land_xc.jsonl: all eight the commits cite have `status: passed`, code 0. The job
  for 3112/0/3 (J-20261130-0548-...26bc91) built 59b46c2e7e, and `git diff 59b46c2e7e HEAD -- pywidget/ios` is empty,
  so that result covers this head's app and test code. The log keeps no counts, so 3112/0/3 rests on the author's word.
- Swift mutants: none run; a lane session's xc.sh only queues jobs for the runner, which builds a commit, not a scratch
  tree. I worked them through by reading instead (below).

## Blocking

### B1. The killed-rung instruction is wrong about the code, and following it deletes the session's readings (T-5061)

- Where: `pywidget/docs/decisions/gate-session-build.md:235-239`; commit body of 6ebcf82f8a.
- The page says "Nothing in the build takes a premade off that list (`LaneDemotions.remove` has no caller outside
  tests ...). Only deleting the app clears it." That was true on 11-19 when I wrote T-4931 L1. It stopped being true on
  11-25, when T-3791 (692ac2e857) added the Activity screen's lift card. `WidgetActivityModel.sayLift`
  (`pywidget/ios/App/WidgetActivityView.swift:87-92`) calls `demotions.remove`, and LaneGuard.swift:240-241 names it as
  the caller. `ActivityList.lift` (`Shared/RunLog/ActivityList.swift:207-213`) has no exception for premades. Once
  the demoted rung has one ok app-lane run, the card offers "Try in the Widget". `turn` cleared the <span title="A test written in advance. If it fires, we drop the idea.">kill</span> marker when it
  demoted (`ExtensionLane.swift:488`), so after the lift the next call runs the rung in the widget again. In the gate
  build the screen can be reached: the gate build is upload.sh `--internal`'s archive, which compiles
  `PYWIDGET_TESTER_PRO` (project.yml:234-238). That gives Settings > Developer > logs > the rung's id
  (`App/Settings/DeveloperMode.swift:155, 201`), and there is also the app's `.activity` link (AppShell.swift:507-511).
- Why it blocks: the page is what the phone session is run from. PyWidget is the only app in its App Group, so
  deleting it deletes the group container. That is every `runs-<id>.jsonl`, sensors.jsonl and the demotion list,
  which are what "Export measurements" (`:107-116`) collects. A tester who deletes the app between readings, as the
  page says, loses everything read so far unless they exported first, and the page does not tell them to. My own
  T-4931 fix suggested the same sentence and missed both points. That is my error, and Idris carried it forward.
- Fix (docs only): to read a killed rung again, let it run once in the app, then open its Activity (Settings >
  Developer > logs) and tap "Try in the Widget". If the app is ever deleted instead, Export measurements first.
  Remove the "no caller" and "Only deleting the app" sentences, and correct the commit's claim in the T-5061 done-note.
  Seen by reading only, not on a phone. The session's first step should confirm that the card appears for a rung.

## Non-blocking (Low)

- L1. `SendLaneScan.swift:134` (`inFlight != r`): nothing tests the "never scanned twice" claim in the commit body
  and the comment at :78. With the guard removed, a send of the request already under way queues it a second time, and
  no SendLaneTests assertion counts scans. The answer stays right, because the first completion is kept, so only a
  parse is wasted. A test that counts `perform` calls for an in-flight request would hold it.
- L2. `SendLaneTests.swift:195` cannot fail. testANul (:155) asks the shared scanner for exactly `warmRequest`
  ("import json\n", main.py, no key), and XCTest runs it before testBoot. The host's own launch has also answered it
  already. The console made at :188 is never what is checked. The `warmed` unwrap at :197 is what kills a removed
  `warm()`, and it reads the host launch's warm. The doc comment at :185 should say that, or the assertion should
  check this console's boot.
- L3. `SendLaneScan.swift:108-113, 161-166`: when `warmRequest`'s answer is already kept, `warm()` sets `warmAsked`
  and queues nothing, so `warmed` stays nil. A later answer of the same request (after eviction, from any send of that
  text) then records seconds from the stale instant. This is a diagnostic only. Set `warmAsked` only when the request
  was actually queued.
- L4. Two stale sentences from the fold. The doc comment at `SendLaneTests.swift:160-162` still says the first
  print includes lane.py's import "when this test is the first in its process", but :172 now asserts lane.py was
  already imported. The commit body's "3110/0/3 on the runner at this tree" cites J-...0500-06d954, which built
  29e2abda42, before 24931bbade was folded in. The 0548 job is the one at this tree.

## Checked and fine

- `pyString` (`SendLaneScan.swift:203-209`): it gives a new reference over the string's UTF-8 bytes and their count,
  under the GIL, and the pointer is used only inside `withUTF8`. A Swift String is always valid UTF-8, so only
  MemoryError can fail it. In `perform` (:184-191), `typed.map(pyString) ?? Py_GetConstant(None)` types as
  `PyObject?`, so a failed typed str fails the call and is not read as None. On failure each made item is DecRef'd
  once and the error is cleared. On success the tuple steals all three, and `args`' DecRef frees them. A
  partly-filled tuple's dealloc skips NULL slots. Small point: when the text fails, the next item's PyUnicode call
  runs with the error still set. That is harmless in a release build, and it can only happen on MemoryError.
- Byte-count mutant (`b.count` -> the character count): the third assertion in testANul (:156-157) dies on it. The
  script's tail is ASCII, so the 3 bytes cut are `])\n`, which gives a SyntaxError and no "ssl".
- Queue order: `answer` moves the send's request to the head, `loop` takes it out of `queue` into `inFlight` under
  `cond`, and every guard reads under the lock. The mutants `first: true` -> `false` (testTheSends..., :203-235, the
  send after p1..p3) and "warm() removed from boot" (L2's :197) die by reading, and so does `PyUnicode_FromString` put
  back (:154). The test holds the GIL with HoldGIL.c's busy-wait, which never releases it.
- `warm()` in `boot` (`PyWidgetApp.swift:1042-1043`) runs after `start()` and does not wait. Later consoles' boots
  are no-ops.
- T-4821: the three Pro mentions are gone from ADR-007 (s3 item 7, the s4.1 T2 row, s12 "For whom"). The dated line
  matches log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md (#278, an Investor 2026-11-16 9:43 PM ET, quoted; #324 A 2026-11-18 12:36 AM). No other T2 Pro
  claim is left in the ADR.
- T-5022: the preview now runs against an empty folder and the test asserts it stays empty. OPENER is reset by the
  existing cleanup (:487). The mutant dies (above).
- T-5060: `takesWith` is applied before the reading's wait (`SensorProbe.swift:341, 354`). A mutant that drops it fails
  testAnIntentFirstTakesRestWithIt (`[true, true]`). `prepareLockProbe` (:262) has the gate and folder defaults, which
  LaneRestBenchTests now pins (3 defaults, one launch call with no arguments). The doc sentences in L3-runtime-spike.md
  s8 match the code.
- T-5061's table wording (1-2 MiB) matches `_ladder.py:12-13`.
- Handoff and memory agree with the commits and land_xc.jsonl. T-5276 is correctly left open: extension.md's figures
  are not done.

## Re-read

- 2026-11-30 6:31 AM ET: B1 closed in 48a2a2fdfd. Read in code: the foreground pass (`app_foreground`, not a
  background trigger, so `readsBackground` keeps no demoted widget out; 30 s `WidgetPasses.spacing`) writes app-lane
  rows; `ActivityList.lift` and `LaneDemotions.proves` give the button only for an `ok` app row dated after the
  list's last write; `sayLift` (`WidgetActivityView.swift:87-92`) calls `remove`, which clears `lane-moved`, then
  reloads; `turn` clears the kill marker when the demotion lands (ExtensionLane.swift:487-488). The commit message
  and its Plain line agree with this. One wording nit, not blocking: step 2 says upload.sh `--internal` sets
  `PYWIDGET_TESTER_PRO`; it takes `--internal --upload` (upload.sh:201-203), which the gate build always has (:84).
{% endraw %}

</div>
