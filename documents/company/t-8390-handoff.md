---
layout: "default"
title: "T-8390 hand-off"
section: "documents"
description: "Make tools/flow.py collect fast again. Nothing is committed: one suite is still red because of the change."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8390-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/T-8390-handoff.md</code></span></div><h1>T-8390 hand-off</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Make `tools/flow.py collect` fast again. Nothing is committed: one suite is still red because of the change.

## Measured
- Before: the live log (`ops/runs/flow-collect.log`, 12-21 1:44 AM to 2:58 AM UTC, load about 40) shows 87.6 to 109.8 s
  for collects that read the sent-back queue. A cProfile run of the same collect, against main's checkout with the
  record copied to scratch, took 207 s. Of that, 165 s was `lifecycle.parked()`: 40 git calls, about 36 of them one
  `git cherry main <ref>` per waiting ref. An old ref's cherry works out the patch of about 17,000 main commits.
  `_still_waiting`/`_on_main` took 0.07 s and `flow.ref_states` 0.17 s, so both are left alone.
- After (uncommitted code, cache in scratch, load about 40): the first collect with no kept answers took 58.2 s (8
  cherries at once). The next one took 19.0 s.
- Live parity: kept answers for all 221 <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> refs, after main moved, against a fresh `git cherry` at the same main
  sha: 0 refs differ, 451 "+" commits. The kept read took 0.2 s; the fresh cherries took 436 s.
- Re-ask rate: of main's 367 commits in the last 24 h, 1 had the numstat of a kept "+" commit, which re-asked 2 refs.

## The change (patch: company-scratch/T-8390-odalys/T-8390-wip.patch, and still in the a2 worktree)
- New file `tools/cherry_plus.py`, `plus(root, names, upstream)`. The answer is git cherry's own. It is kept by tip
  sha in `<git common dir>/cherry-plus.json`, together with the main sha it was asked at, the listed commits and the
  numstat of each "+" commit. Git is asked again only if one of these happens:
  - main was rewound;
  - a new main commit is one of the ref's commits;
  - a new single-parent main commit has a "+" commit's numstat. This is the T-4677 flip: an equal patch id means an
    equal numstat.
- `lifecycle.parked()` and `parked_count.waiting_refs()` both read through it, so Home and the count share one answer.
- Tests in `tests/flow_test.py` (12 checks, all green) use a fixture repo with these cases: a commit main later
  cherry-picks, a merge, a held commit, an old copy past KEY_DEPTH, a ref merged into main, a ref that moved, main
  rewound, and a same-path commit with a different numstat. Each answer is checked against a fresh `git cherry`. A
  planted wrong reader fails the parity check.

## Still red
- `tests/merge_reset_test.py` check 2: "a plan changes no ref and no file". It now sees `.git/cherry-plus.json` written.
  A `cherry_plus.read_only()` wrapper around `PC.waiting(root)` in `merge_reset.plan` did not clear it in the 11:41 PM
  run. Next step: find which call in a plan run writes the file. The text and JSON runs are subprocesses, so check
  whether the CLI path reaches the count outside `plan()`. Then either make that call read-only too or skip the write.
  Do not weaken the test.
- `tests/merge_limit_split_test.py` 1t (`ops/catalog_status.json`) fails too. It is unrelated: neither
  records_round.py nor merge_limit.py is in this change.

## Until
No `board_tick.py` subcommand rewrites a line's Until slot (`targets` edits Targets only; `wait` is retired), and a
slot written in a note is not read. A note on the line asks for Until 2026-12-24.
{% endraw %}

</div>
