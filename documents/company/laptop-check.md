---
layout: "default"
title: "Laptop check: which safety checks and tools work on Jeremy&#x27;s laptop"
section: "documents"
description: "2026-12-24, in WSL, on branch laptop/setup-check. [T] = tested here, [R] = only read."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/laptop-check.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/laptop-check.md</code></span></div><h1>Laptop check: which safety checks and tools work on Jeremy's laptop</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
2026-12-24, in WSL, on branch `laptop/setup-check`. **[T]** = tested here, **[R]** = only read.

**In short:** the main guards work on Linux, but one is off without saying so: `protect-records.sh` lets every command through, because `jq` isn't installed. Fix that before any investigation.

**Machine [T]:** Ubuntu 26.04.1 LTS (WSL2, kernel 6.18.58.1), Python 3.14.4, 949 GB free of 1007 GB (WSL's virtual disk; the real Windows drive may have less), 19 GB memory (18 GB available), 16 cores.

## The hooks in `.claude/settings.json`


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The hooks in .claude/settings.json, scrolls sideways" style="--tw:739px" markdown="1">

| File | On this laptop | Why |
|---|---|---|
| `session-canary.sh` | Works [T] | It wrote `ops/.hooks_ok` at 11:01 AM. It checks that the guard files exist, not that they work, so it misses the `jq` problem. |
| `protect-records.sh` | **Does nothing** [T] | It reads the command with `jq`. With no `jq` it sees an empty command and allows it: a sample `rm -rf log`, given to it as text, passed (exit 0). |
| `security-guard.py` | Works [T] | Python only. Its rules for the firewall, FileVault, Keychain and so on name Mac tools; it has no rules for Linux ones such as `ufw` [R]. It protects the kept files (`CLAUDE.md`, `rules/hooks/` and others), not `log/`, `story/` or `reports/` [R]. |
| `model-guard.py` | Works, less strict [T] | It refused a diary on Opus. There is no `ops/run.json` here, so it allows Fable outside a company session. |
| `config-guard.py` | Does nothing, by design [T] | It blocks only when `COMPANY_RUN=1`, which the supervisor sets. With that set, it refused. |
| `tools/ssd_guard.py` | Runs, nothing to guard [T] | The Company SSD isn't here, so it allows calls. |
| `tools/main_folder_guard.py` | Works, only on `main` [T] | On any other branch it allows everything. Its rule about copies on the internal disk needs a Mac disk under `/Volumes` [R]. |

</div>


Other checks:
- `rules/posture.sh` (firewall, disk encryption) is silent outside macOS [T, a row in `guard_test.sh`]. Nothing checks this laptop's own security.
- The commit checks in `tools/hooks/pre-commit` don't run: `core.hooksPath` isn't set [T].
- The settings' deny rules (force push, protected files) should apply as on the Mac [R].

## The three tests

As asked, each stopped at once with exit 1 [T]: `tests/run.sh: line 88: TMPDIR: unbound variable`. A Mac sets `TMPDIR`; this shell doesn't. No safety check refused anything. Run again with `TMPDIR` set for that command only [T]:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The three tests, scrolls sideways" style="--tw:412px" markdown="1">

| Test | Result |
|---|---|
| `guard_test.sh` | 515 passed, 0 failed (33 s) |
| `guard_two_names_test.py` | 97 passed, 0 failed (7 s) |
| `main_folder_guard_test.py` | 129 passed, 0 failed (4 s) |

</div>


These passes don't show the `jq` problem. No other suite was run.

## What must change before investigations

1. **Install `jq`** (Jeremy), then check that `protect-records.sh` refuses a sample `rm -rf log`. Better too: have the hook refuse, or use Python, when `jq` is missing. That file is the Investors', so it goes through the applier.
2. **Set `TMPDIR`** in the shell, or change line 88 of `tests/run.sh` to use `${TMPDIR:-/tmp}`.
3. **Give git a name and email** (none is set [T]). This file's commit used a stand-in for that one command.
4. **Turn on the commit checks** with `sh tools/hooks/install.sh`, if commits will be made here.
5. **Set `SCRATCH_OLD_ROOT`** if `tools/scratch.py` is used: its fallback, `/private/tmp`, doesn't exist here [R].

Not possible here: `swift` and `xcodebuild` are missing [T], so no app builds or iPhone tests. `gh` is missing too, so tools that read GitHub through it won't work [R].

## What became of each point (added on the Mac mini, 2026-12-26, T-12784)

Everything above is the laptop's own report, as it came on `laptop/setup-check` (8e497ec273). We can't see the laptop from here. What we know of it comes from Jeremy's replies on #503 and the commits it pushed.

1. **`jq`: fixed on the laptop, by Jeremy's word.** Our 11:18 AM ET reply on 12-24) asked him to install it, run the sample `rm -rf log` again, and answer "done" when it showed `result: 2`. He answered "done") at 11:28 AM. The check itself is not changed yet: the change is written in `ops/requests/T-12784-no-jq-guard-card.md`, for the applier.
2. **`TMPDIR`: fixed on both sides.** The same reply had him set it, and the same "done" covers it. `tests/run.sh` now uses `/tmp` when it isn't set. The Mac never showed this fault: its bash 3.2 lets an unset name through on that line, and bash 4 and later stop.
3. **Git name: set.** The laptop's later commits carry the name "Jeremy's laptop" (`laptop/code-on-iphone`, `laptop/gallery-study`).
4. **Commit checks: not asked for.** The same reply said the other points could wait. The prompt he pasted has the laptop push only its own `laptop/` branch, never `main`.
5. **`SCRATCH_OLD_ROOT`: not asked for.** It is still needed before `tools/scratch.py` is used there.

**What stays as it is:** the laptop has an SSH key and no `gh`. We treat a comment from Jeremy's account as an Investor's word. The key can move code but can't post comments, so nothing Claude does there can be mistaken for him.

**How its work reaches the issue, and the answers come back (T-13715, 2026-12-29):** the laptop pushes a `post.md`, the company posts it on the issue, and the Investors' comments there go to the branch `company/laptop-answers`, which the laptop can fetch with the same key. The lines to paste into a laptop session are in `ops/prompts/laptop.md`; the tool is `tools/laptop_post.py`.

**First investigation:** posted on #503 on 12-24 at 11:25 AM ET) (T-12789), and replaced by a better prompt at 11:39 AM). It starts by running the sample `rm -rf log` past the check, and stops if the result isn't 2.
{% endraw %}

</div>
