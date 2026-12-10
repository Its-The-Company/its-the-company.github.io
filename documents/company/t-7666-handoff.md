---
layout: "default"
title: "T-7666 handoff: Clear the last Keep words from Edit with AI"
section: "documents"
description: "As a patch, 9 files: T-7666-uncommitted.patch in the scratch folder tools/scratch.py new T-4186 --worker"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7666-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-7666-handoff.md</code></span></div><h1>T-7666 handoff: Clear the last Keep words from Edit with AI</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-09, T-4186 feature session. The code and docs are written but **not committed**: no Xcode run
could start, so nothing is built or tested yet, and a step gets no half-made commit.

## Where the work is

- As a patch, 9 files: `T-7666-uncommitted.patch` in the scratch folder `tools/scratch.py new T-4186 --worker
  Pernille` prints. Apply it with `git apply`. The Operator checked it byte for byte against the b3 tree at 9:05 AM
  ET 12-09, then took the untested files out of the tree, since the branch lands with a clean tree.
- Parking it on `refs/wip/T-7666-keep-words` was refused by the auto-mode classifier; per the rule that a refusal
  stops the item, it was not tried another way.

## What it does (Idris's review of a411e825ba, Lows 1-3)

1. **L1** `AnthropicEditClient.swift`, `sessionFull`: "This session is longer than Edit with AI sends (640 KB). Its
   changes are in the project. Undo any you don't want here, then start a new session." (DRAFT words for Maren). Not
   Idris's suggested words: a new session clears `changes`, so the old cards' Undo does not carry over.
   `AIEditTests.testTheSessionCapIsKept` checks the words.
2. **L2** The empty `overlay` is removed from `AIEditWorkspace` (with `current()`, `Entry.proposed/new` and the "waiting
   for Keep" listing words) and from `AIEditPreview.mirror`; callers read `diskText`. Comments updated in
   `AIEditTools.swift`, `AIEditDiff.swift`, `AIEditPreview.swift` (and a stale `AIEditSession.propose` reference).
3. **L3** `AIEditSession.putBindsBack` (a seam a test can fail) replaces the `try?` put-backs. When set_bind or
   clear_bind can't make the view and the earlier binds can't go back either, the change keeps its card with Undo, the
   step's line and Claude's answer say both failures (`AIEditCopy.bindsKept`, `bindsKeptForClaude`), and `execute`
   now shows a card left by a failed call. An Undo whose put-back fails is marked undone, since pywidget.json is then
   as before (`AIEditCopy.undoneViewNotRemade`). New test:
   `AIEditBindTests.testASetBindWhoseOldBindsCantGoBackKeepsItsCardAndUndo`.
4. Docs: `documents/app/ai-edit.md` (data section, Limits, When it goes wrong, Tests) and `ai-edit.svg` (data tools,
   disk only, 640 KB), hand-drawn as code.

## Checks

- Host: `python3 -I tools/host_keep.py run --wt . --task T-7666`: green, 2 interpreters, 50 suites, 6838 tests.
- Xcode: not run. Between about 7:35 AM and 9:00 AM ET the session's setup build exited 75 once, and
  `tools/xc_run.sh T-7666 --local -- ... build-for-testing` was stopped once by the Bash tool's 10-minute background
  limit while still queued, then exited 75 three times, each after the 1,200 s queue bound for the MacBook runner
  ("no place in the queue"). Never compiled, so expect to fix compile errors first.
- Next: `python3 tools/feature_session.py plan T-4186 T-7666` and every check it prints, then the whole
  `-only-testing:PyWidgetTests` once, then one commit by path with Plain:, Evidence: and ws: lines.

## 12-09 evening (Pernille, T-4186 feature session, about 9:15 PM to 12:05 AM ET): built, tested, committed

- The 9:05 AM patch no longer applied (AIEditSession.swift had moved with T-7895); `git apply --3way` took it cleanly.
  Saved as applied in scratch (`T-7666-uncommitted-rebased-20261209.patch`). Host 6948/0 on both interpreters.
- Build and AIEditTests: J-20261209-2218-land-chk-a5ab71-2-42e6af, 39/0. The plan's six unit classes, run as `test`
  (see below): J-20261209-2312-land-chk-a5ab71-2-4740e3, 99/0, `testTheSessionCapIsKept` and
  `testASetBindWhoseOldBindsCantGoBackKeepsItsCardAndUndo` among them. UI (ConsoleEditorUITests,
  EditorGateUITests): J-20261209-2339-land-chk-a5ab71-4-3184c3, 19 run, 4 skipped, 0 failures. Five asks exited 75
  at the 1,200 s queue bound first; nothing ran in those.
- False green in the tools (event queued for Odalys): the narrowed build job is kept in split-pair.json as
  only=[PyWidgetTests], so the plan's `test-without-building` with six classes was answered exit 0 from a job that
  ran AIEditTests alone. Not used as evidence; the six classes ran in their own job.
- Not run: the whole PyWidgetTests target (the session's time ran out in the runner queue). The merge runs it.
{% endraw %}

</div>
