---
layout: "default"
title: "Review of T-7859 at 1b3fe6ab68: a late question&#x27;s text never reaches the console (input() race, getpass)"
section: "documents"
description: "Accept. L1 and I1 of my T-7836 review are fixed as asked, in C, and both new tests are red without the fix and green with it, on the host and (by the jobs) on the Simulator. Three Lows and three Infos; none blocks merge\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t7859-1b3fe6ab-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 50 · Thu Dec 10</span><span><code>pywidget/docs/reviews/t7859-1b3fe6ab-pernille.md</code></span></div><h1>Review of T-7859 at 1b3fe6ab68: a late question's text never reaches the console (input() race, getpass)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 10; I wrote none of this code, and the findings it answers are mine: L1 and I1 of
pywidget/docs/reviews/t7836-4b8ee088-pernille.md). Author: Idris. Reviewed: `git diff main...HEAD` on personal/a2,
which is 1b3fe6ab68 plus 78454d0d54 (Idris's memory and a <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-outbox note only; nothing in it is reviewed). Read in
full: pwbridge.c `write_stamped` (:736), `br_write`, `br_write_for` (:775), `br_request_line` (:788-800) and, for
context, `emit_for_run` (:703) and the back-pressure slot; runner.py `_Raw.write` (:130), `_read_line` (:155),
`_Pinned` (:197), `_input` (:216), `_getpass` (:237), the getpass import in `bootstrap` and `_install_io` (:702);
fake_pwbridge.py `write_for` (:72) and `request_line` (:103); the two new runner tests (test_runner.py:498, :518); the
two new BridgeTests and `lateRecords` (BridgeTests.swift:559-653); bridge-contract.md s4 and the v5.32 row;
documents/app/run-prompts.md and the text of run-prompts-late.svg. I also read PyWidgetApp.swift:2125-2133 (how the
console shows `input_echo`) for I2. Code comments read as information only. Date: 2026-12-09.

## Run here (host Python 3.15.0, scratch copy of `git archive HEAD pywidget`, no Xcode)

- `python3 -m unittest test_runner.InputTests`: 6 ok.
- Red check: the same scratch with main's runner.py, branch tests and fake: both new tests fail, and they fail on the
  exact bug. The race test gets `[2, 0, 'stdout', 'late? ']`; the getpass test gets the GetPassWarning line,
  "Warning: Password input may be echoed.\n" and "pw? ", all as run 0.
- Whole bridge suite (`unittest discover -s . -t .` in pywidget/tests/bridge): branch 610 run, main's runner, fake and
  test_runner 608 run; the same 4 reds in both (test_lane_lazy lazy import, test_ai_guard ctypes, test_lane compiled
  root, test_lane_t0734 LIMIT_R2), which are this host's 3.15.0 and not this change.
- `run_prompts_svg.py --check`: exit 0.
- Probes of my own (scratch file, not committed): getpass in a live run, and two cross-thread orders; results in L1,
  L2 and L3 below.
- Simulator evidence: the three jobs the page names are on origin/macbook-results and say what the page says (278
  run, 1 skipped, 0 failures; InputHoldUITests 2/0). J-20261209-2219 ran e4d5ed5cc5, whose pwbridge.c, runner.py,
  BridgeTests.swift and test_runner.py equal 1b3fe6ab68's (it differs only in GalleryPreview.swift and two Premade
  tests). J-20261209-2154 ran 4ee1f62605, whose runner.py still lacked the `except ImportError` around the getpass
  import. So one of the "twice" is on the final code, not both; the difference cannot change those tests' outcome.

## Verdict

Accept. L1 and I1 of my T-7836 review are fixed as asked, in C, and both new tests are red without the fix and green
with it, on the host and (by the jobs) on the Simulator. Three Lows and three Infos; none blocks merge or TestFlight.
The two leaks left (L1, L2) are narrower than the one fixed and need another thread to write in the same few
bytecodes.

## The questions I was asked

1. **Does C decide and write under one GIL hold?** Yes. `br_write_for` refuses `run_id` 0 before anything else, and
   otherwise passes the caller's id to `write_stamped`, which ends in `emit_for_run(rid, ...)`: `rid !=
   g_run_id` returns 0 without queuing. g_run_id changes only under the GIL, and nothing between the compare and
   `pw_emit_live` releases it. Under back-pressure the GIL is released to wait, but the liveness check comes after the
   wait, so a run that ends during the wait still refuses the bytes. `br_request_line` with a second argument returns
   None when that id is not the live one, after the existing run-0 return and before a slot is opened, so no request
   is queued. Both read g_run_id once, in the call.
2. **runner.py's paths.** `_input` reads `run_id()` first, flushes the thread's earlier output unpinned, then writes
   and flushes the prompt inside `_Pinned(rid)`, so every byte `_Raw.write` sees in that block goes through
   `write_for(rid, ...)`; `_Raw.write` returns `len(b)` on a refusal, so BufferedWriter does not retry. `_read_line`
   gets the same `rid`. `_Pinned(0)` pins (0 is not None), which is what makes the T-7836 case go through `write_for`'s
   0 branch. `_getpass` raises EOFError at run 0 before any write; in a run it calls CPython's getpass under the pin,
   so the warning, the prompt and the stdin read are that run's. Kept at bootstrap, put back by every reset; the
   widget lane is left alone. getpass is in runtime/stdlib-manifest.json, so the import costs nothing new on device.
3. **Do the tests really exercise the race and the late getpass?** The race tests do, deterministically: the thread's
   own `sys.stdout` object blocks inside `input()`'s pinned write until the run is over (in C, `activeRunInC == 0`, on
   the Simulator; a run-0 `eval` step on the host), then the bytes go on. The run always ends between the id read and
   the write, which is exactly my L1. The getpass tests call getpass after the run is over. Not exercised: see L3.
4. **Does fake_pwbridge.py match the C?** Yes for every call the runner makes: `write_for` refuses 0 or a run that is
   not live and returns `len(data)` otherwise, raises ValueError on a bad stream; `request_line` returns None at run 0
   and on a mismatched id. One difference no caller hits: the fake takes `run_id=None` as "not pinned", where C's `K`
   would raise TypeError. The runner never passes None.
5. **Do the docs say the same as the code?** Yes, with I1 below. bridge-contract.md s4 describes `write_for`, the
   pinned `request_line` and getpass at run 0 correctly. run-prompts.md and the diagram match the code and name the
   tests correctly; its sentence "nothing of the question is written and nothing is asked, in that run or in the next
   one" is true for the thread itself, and L1 is the exception.

## Findings

**L1. The prompt still sits in the shared stdout buffer between the pinned write and the pinned flush, and another
thread's write can flush it unpinned.** `sys.stdout` is one TextIOWrapper over one BufferedWriter for every thread.
`_input` does `sys.stdout.write(prompt)` then `sys.stdout.flush()` inside the pin; between the two the prompt (no
newline) waits in the wrapper. If another thread writes a line there, line buffering flushes the whole buffer from
that thread, unpinned, through `br_write` with g_run_id as it is then. If the asking run has ended, the prompt goes out
as run-0 output, the T-7836 symptom. Reproduced on the host: run a's thread holds between its write and its flush, the
run ends, an `eval` step writes "other\n": the step's records are `[2, 0, 'stdout', 'late? other\n']`, and the thread
still gets EOFError. Same width as the old L1 (a few bytecodes) but needs a second writer. The same holds for
getpass's writes to stderr.

**L2. The pinned flush carries other threads' unflushed bytes under the pinned id, and drops them when that id is not
live.** The reverse of L1, and new with this change: before, such bytes went out as the live run's (or run 0's). Any
bytes another thread wrote without a newline after `_input`'s unpinned flush are sent by the pinned flush as run
`rid`'s, and refused when `rid` is 0 or over. Reproduced on the host: an `eval` step writes "partial\|" before the
thread's held write goes on, then "tail\n" after: the step's records hold only `'tail\n'`; "partial\|" is lost. When
`rid` is the live run nothing is lost. For both L1 and L2 I would, when `sys.stdout is _CFG["out"]` (the runner's
own), flush it unpinned and send the encoded prompt straight to `_bridge.write_for(rid, 1, ...)`, so the prompt never
enters the shared buffer and no one else's bytes enter the pinned path; keep the pinned path for a user-replaced
`sys.stdout` (which is what the new tests use, so they would need a sibling with the real stdout). getpass writes
through CPython's code, so its stderr would keep the narrow window; that is acceptable. A board line, not a blocker.

**L3. Two of the new paths have no test.** (a) The reverse gap: a question that started in run a, asked while run b
is live. Both new tests end at run 0, where the older `rid == 0` return answers first, so `br_request_line`'s
`pinned && want != rid` (:800), the fake's matching clause and `_read_line`'s preset `rid != run_id()` are not
reached. In the scratch copy I deleted the fake's clause, and separately the runner's preset check: all 75
test_runner tests still pass with either gone. A host test with a held
thread from run a and a second interactive `run` step (expect EOFError and no `input_request` in run b) would pin it.
(b) getpass in a live run, which is now the runtime's wrapper around CPython's, with `**kw` passed through. My probe
passes: `getpass.getpass('pw? ')` answered "s3cret" prints `got s3cret`, with the warning, the prompt and the echo in
run 1's records, and `from getpass import getpass` in a second run also works (the reset re-installs it). That is
worth keeping as a test so a CPython change to getpass's signature shows up on the host.

**I1. The v5.32 row of the contract's change table has three cells where the table has four.** It is missing the
Commit column ("this commit; Idris" in the rows above it), so the row renders without its last cell.

**I2. In a live run, getpass shows the typed password in the console.** Not this change: the console prints every
`input_echo` line (PyWidgetApp.swift:2131), and the sheet is a plain text field, so a script that uses getpass gets the
password echoed in clear, as CPython's own warning says it may be. The T-7859 page now tells readers getpass "asks for
the answer like `input()`" in a run, which is accurate. If we want getpass to behave as people expect on a phone (a
secure field, no echo), that is its own task; one board line.

**I3. The GetPassWarning now shows once per process, not once per run.** getpass is imported at bootstrap and kept,
so its `__warningregistry__` survives resets: in my probe the second run printed the "may be echoed" line but no
GetPassWarning line. Harmless, arguably better (the warning's text is a framework path). Noting it so nobody reads it
as a lost warning later.
{% endraw %}

</div>
