---
layout: "default"
title: "Re-review of T-5937 (the package sandbox&#x27;s last five fixes), Odalys, 2026-11-30 (T-6370)"
section: "documents"
description: "Item 1 of the lift is met. T-5937 landed with tests/run.sh pkg_sandbox_test.py green (392/0), and by sandbox_check against the real profile and both controls: libinfo answers 1 as an XPC service name and 0 as a global\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/pkg-sandbox-t5937-review-odalys.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 40 · Mon Nov 30</span><span><code>pywidget/docs/reviews/pkg-sandbox-t5937-review-odalys.md</code></span></div><h1>Re-review of T-5937 (the package sandbox's last five fixes), Odalys, 2026-11-30 (T-6370)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
What this checks: only the list in item 1 of "The <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>, so this ends" (Ines's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span> ruling, T-5513, at the end of
pkg-sandbox-t0801-review-odalys.md). It is not a review of the whole box again. The author is Pernille; I am not.

Subject: commit 01274ced98 (tools/pkg_sandbox.py, tests/pkg_sandbox_test.py, tests/pkg_sandbox_mutants.json). It merged
on 11-29 8:29 PM ET as a tools change, suites green, with no review carried (ops/metrics/merge.jsonl line 757). This is
the re-review the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> names. Checked at HEAD 724fd243e8 on personal/b3; 01274ced98 is an ancestor of HEAD and of
origin/main.

## Method

- libsandbox's own answer, asked from outside with sandbox_check(3) (`SANDBOX_CHECK_NO_REPORT`), the way the suite asks
  it: 1 denied, 0 allowed, -1 it cannot say. Each profile is put on `/bin/sleep` with sandbox-exec; the check waits until
  the process is `sleep` and sandboxed, asks, and <span title="A test written in advance. If it fires, we drop the idea.">kills</span> it. Nothing is looked up, registered, bound or posted.
- Real profile: the text `profile(run_dir, verb)` returns, imported from tools/pkg_sandbox.py and from
  rules/pkg_sandbox.py, for both verbs (import-test, build).
- Two controls: a bare `(version 1)(allow default)` profile, and no profile at all (plain `/bin/sleep`).
- libinfo is `com.apple.system.opendirectoryd.libinfo`, asked as an XPC service name (filter type 12) and as a global
  name (filter type 2).
- The probe is kept beside this review: pywidget/docs/reviews/pkg-sandbox-t5937-probe.py (run it with
  `python3 -I <it> <repo root>`).
- A method note, so nobody repeats it: sandbox_check is variadic. My first run declared the name as a fourth fixed
  ctypes argtype, and every libinfo answer came back -1 under every profile, the controls included. Passed as a
  variadic argument past the three fixed argtypes (as the suite does), the answers below come back. The -1 was my
  call, not the box.

## The list

All four real-profile columns (tools import-test, tools build, rules import-test, rules build) gave the same answer
for every row, so they are shown as one column.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The list, scrolls sideways" data-n="3 4 6" style="--tw:986px" markdown="1">

| Item | Real profile (tools and rules, both verbs) | Bare (allow default) | No profile | Expected (real) | Result |
|---|---|---|---|---|---|
| libinfo as an XPC service name (filter 12) | 1 | 0 | 0 | 1 | pass |
| libinfo as a global name (filter 2) | 0 | 0 | 0 | 0 | pass |
| mach-cross-domain-lookup | 1 | 0 | 0 | 1 | pass |
| mach-register | 1 | 0 | 0 | 1 | pass |
| network-inbound | 1 | 0 | 0 | 1 | pass |
| network-bind | 1 | 0 | 0 | 1 | pass |
| hid-control | 1 | 0 | 0 | 1 | pass |
| mutant O1 (same-sandbox signal allow removed) | suite red, 390/2 | | | killed | pass |

</div>


Every control answered 0, so each 1 under the real profile is the profile's, not the default's. The libinfo global
answer of 0 under the real profile means the new `(deny mach-lookup (xpc-service-name-regex #""))` line does not also
refuse global names (the third "what would make this fail" case in the ruling).

## The suite


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The suite, scrolls sideways" style="--tw:812px" markdown="1">

| Run | Command | Result | Wall |
|---|---|---|---|
| tools/ copy | `tests/run.sh pkg_sandbox_test.py` | PASS 392 FAIL 0 | 71.6 s |
| rules/ copy | `PKG_SANDBOX_UNDER_TEST=<abs path>/rules/pkg_sandbox.py tests/run.sh pkg_sandbox_test.py` | PASS 392 FAIL 0 | 11:42:26 AM to 11:43:48 AM ET |
| O1 mutant copy | `PKG_SANDBOX_UNDER_TEST=<scratch>/pkg_sandbox_O1.py tests/run.sh pkg_sandbox_test.py` | PASS 390 FAIL 2, exit 1 | 11:43:54 AM to 11:46:18 AM ET |

</div>


The suite reads `PKG_SANDBOX_UNDER_TEST` as a path to the file under test (tests/pkg_sandbox_test.py line 27), not as
the word "rules", so I gave it an absolute path. The O1 run going red through the same variable shows it reaches the
suite inside run.sh's throwaway copy, so the rules/ run did test the rules/ file.

Same numbers as Pernille's 11-30 check (392/0 on both copies).

## rules/pkg_sandbox.py (item 2, checked because the task asks)

rules/pkg_sandbox.py (blob 4e86010163, applied as #401 in 020b7b33c8) differs from tools/pkg_sandbox.py (blob
ea1cd2522b) in three lines only: the two usage lines and one refusal message name `rules/` instead of `tools/`. The
profile text the two return is identical for both verbs (compared string for string in the probe), and its suite run
is 392/0 above.

## O1

O1 is the T-0801 review's mutant: delete `(allow signal (target same-sandbox))` from the profile. In that review it
survived (N3). I made the mutated copy in my scratch folder (the find string appears exactly once; the diff is that one
line), so tools/ was never edited; `git status` shows no change in tools/ or rules/.

The suite went red on two checks, both the child-signal control from T-5937:
- `FAIL import-test: the allowed Mach name, exec of /usr/bin/true and a signal to itself still work (probes not hollow)`
  (this check now also requires `signal_control_child` open, line 733 of the suite)
- `FAIL build: control probes still open (a signal to its own child too, T-5937 N3)`

To be sure the cause is that line and not something else in the run, I ran the same fork-and-signal-0 child directly
under each profile's import-test text: real profile `open`; O1 profile `blocked`, errno 1 (EPERM). O1 is killed.

## Seen, not new

rules/pkg_sandbox.py is still mode 644 (tools/ is 755). That is already T-5235 on the board, and the ruling put it with
T-5938's apply; it does not touch item 1. Nothing new was found, so no new board line.

## Verdict

**Item 1 of the lift is met.** T-5937 landed with `tests/run.sh pkg_sandbox_test.py` green (392/0), and by
sandbox_check against the real profile and both controls: libinfo answers 1 as an XPC service name and 0 as a global
name; mach-cross-domain-lookup, mach-register, network-inbound, network-bind and hid-control answer 1 (0 under the
controls); mutant O1 is killed. The rules/ copy carries the same profile and its own suite run is 392/0, which is what
item 2 asks; whether item 2 is met with the mode bit open (T-5235) is Ines's to say, not this review's.

What stays held by text, as ruled, and what this review did not test: job-creation; route A's launchd path (whether
launchd asks the profile at all on the XPC path); the IOKit operations. N3's probe was built, so N3 is not on that list.
{% endraw %}

</div>
