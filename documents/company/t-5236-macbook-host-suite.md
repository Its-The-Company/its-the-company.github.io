---
layout: "default"
title: "T-5236: a land&#x27;s host suites on the MacBook when the Mac mini is over its line"
section: "documents"
description: "The line: load5 / cores &gt;= 16, memory pressure warn or critical, or a Simulator booted, read from the newest machine row when it is under 5 minutes old; or every general heavy slot held (tools/heavy_slot.py, read only\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-5236-macbook-host-suite.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 29 · Thu Nov 19</span><span><code>ops/plans/T-5236-macbook-host-suite.md</code></span></div><h1>T-5236: a land's host suites on the MacBook when the Mac mini is over its line</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 2026-11-19 (night). Investor <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> an Investor #325 c7030179059, 11:12 PM ET: "send a land's host test suite to
the MacBook runner as a job whenever the Mac mini is over a load or memory line", built at once, in parallel with
T-5234's load cut, free of merge limits and the pool <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>. T-5234 keeps the load cut; this is the route only.

## The line, and where it comes from

Source: ops/metrics/machine.jsonl, tools/machine_load.py's row a minute (12,532 rows, 2026-11-10 7:06 AM to 11-20 4:18 AM
UTC). Against it I laid every subset run of tests/run.sh in the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> worktrees' ops/runs/test-runs.jsonl (667 runs
matched to a machine row within 3 min; 1,827 subset runs in all), and put each suite's seconds over that suite's own
median (suites with 3 or more runs, median over 5 s). Median ratio and p90 by the row at the run's middle:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The line, and where it comes from, scrolls sideways" data-n="2 3 4" style="--tw:299px" markdown="1">

| load5 per core | suite rows | median of time / own median | p90 |
|---|---|---|---|
| under 4 | 633 | 0.78 | 1.15 |
| 4 to 8 | 583 | 1.14 | 2.34 |
| 8 to 12 | 180 | 0.96 | 1.69 |
| 12 to 16 | 95 | 1.22 | 2.78 |
| 16 to 24 | 129 | 1.38 | 7.20 |
| 24 to 32 | 54 | 1.28 | 3.70 |
| 32 and over | 174 | 1.78 | 4.31 |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The line, and where it comes from, scrolls sideways" data-n="3 4" style="--tw:341px" markdown="1">

| memory pressure | suite rows | median ratio | p90 |
|---|---|---|---|
| normal | 1,411 | 0.98 | 2.31 |
| warn | 437 | 1.18 | 2.74 |

</div>


The line: **load5 / cores >= 16, memory pressure warn or critical, or a Simulator booted**, read from the newest
machine row when it is under 5 minutes old; **or every general heavy slot held** (tools/heavy_slot.py, read only:
its config, size and live holders), read at the moment of the land. At 16 and over a suite takes 1.3 to 1.8 times its own median and its p90 jumps to 3.7 to 7.2
times; under 12 the median stays at or near 1. Memory warn costs less (1.18x) but is the memory line the ruling names.
Over the last 7 days the machine was at load5/core >= 16 in 21% of rows, and under memory warn in 19%.
Added after T-5234's measurement (ops/plans/T-5234-macbook-merge-tests.md, 2af8bb759e): the load past 10 a core
comes from a booted Simulator (median 22-24 a core with one booted, 42-60 with an Xcode run, about 5 for host runs
alone), and at 1 general heavy slot a land's tests/run.sh waits behind any run already holding it, whatever the load
(the 149 host holds in the slot record, ~/Library/Caches/company-heavy-slot/waits.jsonl: median wait 115 s, p90 1,261 s, 56% waited over a minute). So a booted
Simulator (machine row "simulators" >= 1) and a full set of general slots each count as over the line. Over the last
7 days a Simulator was booted in 40% of rows, half of them under the load and memory line; with it the share of rows
over the line goes from 37% to 57%. At 12:15 AM ET 11-20, `land_host.py route` read "every general heavy slot is held
(2 of 1)". A caller already inside a slot (HEAVY_SLOT_HELD) does not count the slots: its run would not wait.
LAND_HOST_SIM=off and LAND_HOST_SLOTS=off take either out. The slot count needs no machine row, so it still counts
when the row is old.
mem_free_pct and swap gave no clean step (swap 11-15 GB rows were faster than 2-5 GB ones), so they are not the line.
At the time of writing the Mac mini read load1 309 on 8 cores (38.7 per core), swap 12 GB, pressure normal.

No row, a row over 5 minutes old or one that can't be read is under the line: the land runs as before.
LAND_HOST_LOAD5 and LAND_HOST_MEM move the line; LAND_HOST=off turns the route off, LAND_HOST=on sends every land.

## The route

tools/personal_land.sh run_tests, after cache_skip and before its tests/run.sh loop, calls host_mb (tools/land_host.sh,
main's copy). Over the line, tools/land_host.py check:

1. asks the runner (tools/land_xc.py online, plus runner 33 or later listing the host-suite command);
2. pushes the land's exact commit (the worktree's rebased HEAD) with one child commit adding ops/jobs/<job>.json to
   refs/heads/land/<id>-host (apart from land_xc.py's land/<id>, so the xc job and the host job never supersede each
   other). The job is command host-suite, kind test, with "suites": the land's suite set;
3. the runner runs `tests/run.sh <suites>` on that commit with RUN_STOP=1, as the land does, in its job sandbox;
4. the land waits for the result, then deletes the ref.

Green there (status passed and exit 0): the land runs no host suite here and goes on (host, xc) as after a green run.
Red there (status failed): the suites run.sh's last Red: line and its Not run line name (every suite when it names
none: a lint or name error) run here next, through the land's own loop, so a red holds the branch by the same code and
the same rules (main_red, timeout_only, the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span>) as any red here.

Why a MacBook red is confirmed here first, in this slice: the job sandbox denies all network, localhost included, and
53 of the 578 suites name a local server (127.0.0.1, http.server, a socket). Those can be red there and green here
with no change at fault (T-4807 rule 2: a red must mean broken behaviour). Each confirmation is a "verdict" row
(mini_code, confirmed); when the ledger shows MacBook reds the Mac mini never overturned, the confirm step can go, and a
red there holds directly. That is a recorded change of what the ruling asked for ("a red there holds the branch exactly
as a red on the Mac mini does"): it holds through exactly the same path, after one run of only the red suites here.

## The fallback, never a pass

Any of these runs the suites here, as before, and writes a "fallback" row: the runner offline, silent, paused,
blocked, older than 33 or without host-suite; the job not pushed; the job not started 300 s after it was queued
(runner queue wait at land: median 91 s, p90 1,360 s, n = 343, ops/metrics/land_xc.jsonl); no result by the land's
own time left (LAND_TEST_SECONDS, 900 s by default; never more than 900 s); a result refused, error or timeout; a
"passed" with a non-zero exit; land_host.py failing. A dropped job's ref is deleted, so a job not yet started never
runs for nobody. A precheck never goes to the MacBook.

## The runner side (runner 33)

tools/macbook-runner/kinds.json gains host-suite (kind test, cwd ".", argv /bin/bash tests/run.sh, takes_suites,
env RUN_STOP=1 and TEST_RUNS_LOG in the job's folder). runner.py takes an optional job field "suites" (file names
only, no leading dash, no slash, 1-600 of them), appended after the argv only for a command with takes_suites; VERSION
32 -> 33. The job sandbox is unchanged and kind test is already approved, so the runner updates itself between jobs
once this is on main: **no person needs to install anything.** Until it has (check-in runner_version 33 with
host-suite in commands), every land falls back to the Mac mini.

Not known until the first jobs run: whether the MacBook's python3 and tools match the suites (PATH is
/opt/homebrew/bin first, then /usr/bin). A suite that cannot run there shows as a MacBook red that the Mac mini
overturns, in the verdict rows; it costs that one suite's run here, never a wrong hold.

## The proposal check's whole suite (ruling an Investor #325 c7031233507, 12:21 AM ET 11-20, answer A)

The ruling: the proposal check's whole --fast suite (tools/apply_proposal.py --verify) goes to the MacBook through
this route, unchanged. In this slice (so runner 33 carries it and no second runner release is needed):

- kinds.json gains host-suite-fast: kind test, cwd ".", argv /bin/bash tests/run.sh --fast, no suites, limit 10800 s
  (the check's own VERIFY_SECONDS), TEST_RUNS_LOG in the job's folder.
- tools/land_host.py check and GitRunner.push take command (host-suite-fast), limit and max_bound, so the proposal
  check calls the same route, the same line and the same fallbacks.

Left for slice 2 (tools/apply_proposal.py is T-5234's file and was being edited in this worktree, so not touched
here; built on 2af8bb759e): in run_suite, only for the whole-suite call (cmd == suite_cmd(), no suite names after it),
call land_host.check("proposal-<sha12>", sha, [], task="", seconds=VERIFY_SECONDS, command="host-suite-fast",
limit=VERIFY_SECONDS, max_bound=VERIFY_SECONDS) before making the worktree. 0: return ([], "... passed on the MacBook").
1: return (the red suites read from the result's Red: line, summary), so the existing reruns at the parent and alone
on the applied commit run here, on a few suites, as now. 3: run here as now. The ref is land/proposal-<sha12>-host.
A start bound of 300 s still applies, so a busy MacBook costs the check 5 minutes at most before it runs here.

## How to read it

ops/metrics/land_host.jsonl: route (where mini, why, the figures), queued (job, suites, why), result (status, code,
seconds, rerun), fallback (reason runner, queue or slow; detail), verdict (job, mini_code, confirmed).
Tests: tests/land_host_test.py (the line from fixture rows and a fixture heavy-slot folder; the route, the wait, red and every fallback with a stand-in
runner on a stand-in clock; the shell glue with a stand-in tool; the real git route on a bare origin read back by
runner.py's own validate_job and job_argv).

## What a MacBook job can't run (T-11407, Odalys, 2026-12-22)

J-20261220-0046-host-suite-fast (runner 55) had 133 red suites. Method: the job rebuilt on the Mac mini, a `git archive`
checkout with the runner's own excludes under its own sandbox profile, HOME and TMPDIR (Runner.profile()); run at
5e7d5b822e and again with T-11407's fixes. The rows matched the MacBook's where both are on record
(supervisor_sync_cause 11 pass, 18 fail; the mktemp, ps and no-repository errors word for word). The Mac mini differs in
its Python (3.15, there 3.11) and has no Playwright under that HOME.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What a MacBook job can&#x27;t run (T-11407, Odalys, 2026-12-22), scrolls sideways" style="--tw:960px" markdown="1">

| cause | suites of the 133 | state |
|---|---|---|
| no research/ in the checkout | as_titles, asks, gen_yield, github_hold, gitlab_gitbook_terms, gradebook, hunt, lane_next, method_v2, mobile_gap, pitch_checks, red_team, robots_pages, robots_rules, site_build_unit, site_funnel, site_lifts, store_hints, terms_locate, terms_routes, top3_day30, wiki_robots (red in the copy again with research/ taken out) | fixed by runner 56 (T-10971) |
| green now, its 12-20 cause not traced one by one | agent_tags, fav_notice, heavy_slot, home_now_line, merge_limit_split, protect_records, site_documents, site_method_v2, site_standing, ssd_guard, supervisor_inbox_first, terms_guard, xc_gate_queue, xc_route, xc_sim, inbox_watch, guard, backlog_audit, dispatch_tick | green in the copy or on the MacBook since |
| an older Python's argparse (likely: red on 3.9 in the copy, green on 3.13; not shown on the MacBook's 3.11) | usage_limit_alarm | fixed |
| ps cannot start (setuid) | session_holder, session_end, scratch, refusals, lane_landcheck, personal_claims_sweep, site_agents_now, disk_ssd_trees, machine_load, site_running, merge_host_route, merge_together | fixed: tests/run.sh puts tests/ps_standin.py on PATH there |
| same, not covered by the stand-in | stop_stuck (pcpu, time), xc_hang (red with it, not traced) | open |
| mktemp ignores TMPDIR | upload, xc_run, agent_worktree, supervisor_sync_cause, supervisor_amend_watch, supervisor_held_merge | fixed |
| a fixed /tmp path | site_needs, h185_d, facts | fixed |
| git with no committer (the first proof job, below) | flow, records_round (red on the MacBook in merges of 12-22), check_wt (red there in the first proof job), commit_paths, land_fix, lane_landcheck, memory_commit, merge_queue (red in the copy when git can't read the machine's name). Their 12-20 rows are no longer kept, so that day's cause is not shown | fixed: tests/run.sh sets EMAIL for every suite |
| a longer TMPDIR than the Mac mini's (the second proof job, below) | alpha_run (red there in the second proof job; the 12-20 commit has the same row, and that job's folder name is 5 characters longer) | fixed |
| git packing behind a fixture | board_notes_readers (red there in a merge of 12-22) | fixed |
| no repository in the checkout | board_stale_deps, disk_sweep_temp, land_xc_halves, lane_fetch_check, nightly_mutants, nightly_suites, request_card, sim_boot_check, site_how_it_works, apply_proposal_pin (green in the copy once it had a one-commit repository); taskstore, route_status, site_ideas (they read history, green on the Mac mini); personal_land parts 8 and 9 (T-10565) | open, by the runner's design (no .git) |
| no network, localhost included | personal_cred, poc_multiplayer, site_server_backlog | by design |
| no sandbox inside a sandbox | macbook_runner, macbook_runner_update, pkg_sandbox (/tmp first), xc_helpers | by design; since T-14228 (12-28) the first three run nothing there and say "SKIP owed to the Mac mini" (tests/sandbox_here.py), so the merge has the Mac mini run each whole file and needs it green (T-12706); xc_helpers has read that refusal and run its other checks since T-13800 |
| Playwright there without its Chromium | site_timeline (seen on the MacBook); home_graph, new_look_html, new_look_options, site_look_picker, site_red_team, site_s30, site_session_chart, site_store_read, site_tables_qa (no Playwright at all in the copy, so likely, not shown); chat_pin_name, chat_plan_long_answer, chat_poll_focus, site_best_ideas, site_chat_only, site_day30, site_doc_badges, site_home_replace, site_live, site_task_graph (green in the copy, where they may skip the browser) | not known on the MacBook |
| red on the Mac mini too, 12-22 | board_held_check, lane_env, site_lanes, idle_alarm, amend_compact (no numpy), swift_strings_catalog (one changed sentence not in the app's string list, T-7638) | not the MacBook's |
| no repository in the checkout: `git write-tree` gave nothing, so tools/main_gate.py fell back to its short fixed list and one test read paths that main keys as unkeyed | main_gate | fixed in T-14308 (T-13776's fix of 12-27 never reached main): that test asks a stand-in repository of the copy's own files (tests/git_ignored.py as_checkout). Red before and green after in a copy with no .git under the job's sandbox profile, 12-28 |
| cause not found | disk_sweep, investor_waits, personal_lane, apply_proposal, land_xc, xc_route_local, merge_group, merge_side_by_side, personal_evidence, personal_pool, personal_pool_requeue | unknown. With the stand-in, disk_sweep is 67 pass, 1 fail; merge_group and personal_evidence showed failures and were not run to the end; investor_waits is red with a repository too; the rest were not run in the copy. The follow-up is T-11915 |

</div>


So the whole suite cannot be green in a MacBook job, and a red whole-suite job says nothing of a change (231bde56eb said so
on 11-22). Worse, tools/runner_watch.py read such a job on main as a full Xcode suite: replayed at 3:00 AM 12-20, this one
made main red and held every lane's Xcode check. T-11407 stops that. The proof job (host-suite, 69 suites, task T-6271)
names only the suites a job can run; T-11407 ticks itself when it passes (read in runner_watch.failed_jobs, and replayed in
memory on its own state: a pass for T-6271 ticks T-11407, a pass for another task ticks nothing).

The first proof job, J-20261222-0801-host-suite (70 suites, 12-22 8:42 AM), stopped at check_wt_test.py: "the check never
started". No TERM was sent and no worktree was left. The tool ended itself (exit 4) at `git commit-tree`, "Author identity
unknown": with no user.email git makes an address from the login and the machine's name, and refuses a name with no dot
that it can't look up. A MacBook job has no ~/.gitconfig and no DNS, so it hung on the name the machine had that hour (not
on record). Shown in the copy, old code: 0 of 5 runs red as it is, 5 of 5 red when git alone can't read the machine's name;
and the job's own command then stops where the MacBook did, with the same three suites green before it. On the MacBook: that
log kept no reason, but records_round_test.py had failed there at 7:43 AM on git's "Committer identity unknown", in the same
two rows that fail in the copy. One by one on the old code, 7 of the 19 Python suites that commit were red this way, so the
job would have stopped again and again.
Fix: tests/run.sh sets EMAIL, which git reads just before it asks for the machine's name (a real user.email still wins), and
says so where git could name no committer; a red unittest suite now prints each error's first line under the test's name.
With it, in the copy with git kept from the name: 68 of the 70 green at 9366428c8e. The two reds were red on the Mac mini
too: swift_strings_catalog (T-7638, now out of the list) and home_now_line (its test still said "Main" for the account T-10609
renamed "Company" on 12-22; put right). At main bf7750c01c with this change: 69 of 69 green, 755 s. The copy can't show
Python 3.11 or whatever else only the MacBook has.

The second proof job, J-20261222-1235-host-suite (69 suites, 12-22 12:37 PM), got past check_wt_test.py and stopped at
alpha_run_test.py, 11 suites green and 57 not run. The full log says why (the runner pushes it, and
tools/xc_route.py keeps it in the main checkout's ops/runs/macbook-jobs/<job>/output.log.gz; the joblogs ref is deleted once it
is kept, so fetching that ref finds nothing): "285 not less than 260", in the row that says a long kept line is cut on
screen. That row measured every line tools/alpha_run.sh prints, and its closing "record:" line names the test's temp folder
twice, so the row's result hung on how long TMPDIR is. A job's TMPDIR there is 84 characters, the Mac mini's 48; the row goes
red from 72. The rebuilt copy was green because its folder was shorter than the MacBook's. A fault of the test alone:
the tool cuts the line as it should. Shown in the copy with an 84-character TMPDIR, old code: the job's own command stops at
the same row with the same 285.
Fix: the row leaves the test's own folder out of the lines it measures, and its limit is now the cut itself (200 characters
and the 4 it is set in by), tighter than the 260 before; with the cut taken out of the tool it is red (613) at either length.
With it, in the copy, an 84-character TMPDIR, Python 3.13: 69 of 69 green, 812 s. The Mac mini has no 3.11, so the same 69 ran
once more on 3.9: 68 green, usage_limit_alarm_test.py red (5 rows). Its helper gave the key after the options (`said --root R
a:five`), which 3.9's argparse refuses and 3.13's takes; the documented call, `said <key>`, works on both. The helper now calls
it that way, no row changed. That suite was red on the MacBook on 12-20 too; whether 3.11 refuses the old order, and whether that
was the cause then, is not shown.

One job, every red: both proof jobs ended at their first red, because the command sets RUN_STOP=1 for the merge checks, and
50 of the 69 suites have no run on the MacBook in the logs kept (they go back to 7:57 PM 12-21). So tests/run.sh now runs to its end in a job
queued by hand (tools/jobs.py names it J-<time>-host-suite; the name is in the log path the command sets) and says so in the
log. A merge check's job (J-<time>-host-chk-...) still stopped at its first red until T-12058 (below); none of the 332 on record
has the other form of name. This needs no runner release, which a change to kinds.json would. A copy of a job must have a TMPDIR as
long as the MacBook's and must run all its suites, or it proves less than it seems to.

The third proof job, J-20261222-1412-host-suite (69 suites, 12-22 2:39 PM, 838 s), was the first to run them all: 68 green, one
red, lane_landcheck_test.py, one row of its 21 (test_green_quick_check). The row asks that the quick app check runs at nice 19,
and looked for just that number. The runner's launchd job is at nice 10 (tools/macbook-runner/install.sh) and so is all it
starts; `nice -n 19` adds to the level it is started from, and macOS stops at 20, so there the check runs at 20. The job's log
names the row, not the number it saw; on the Mac mini the old row is green at nice 0 and red at nice 10, with the tool right both
times. A fault of the test alone. Fix: the row works out the level from its own (own + 19, at most 20). It is green at nice 0,
10 and 20; with the nice taken out of the tool it is red at 0 and 10. At 20 it can't tell, since nothing is above 20.
The same trap was in one more suite, ps_standin_test.py, which is not on the job's list but can be named by a merge's MacBook
job: it started a child with `nice -n 7` and looked for 7, so it was red at nice 10 (17). Fixed the same way. No other suite in
tests/ looks for a fixed level of a running process. So a copy of a job must also run at nice 10.
Run on 12-23 on the Mac mini: both suites green through tests/run.sh (21 and 20 rows) and each green at nice 10; in the copy,
in the job's sandbox at nice 10, lane_landcheck 21 of 21, and ps_standin 15 of 16: its last row splits a line at spaces, and
the copy's folder is on a disk with a space in its name (the same red comes outside the sandbox with such a TMPDIR), so that
red is the copy's own. The other 67 suites were not run again. Green on the MacBook is not shown until a fourth job passes.

The fourth proof job, J-20261223-0921-host-suite (69 suites, 12-23 9:42 AM, 1,260 s, load up to 953 on 12 cores), had five red.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: What a MacBook job can&#x27;t run (T-11407, Odalys, 2026-12-22), scrolls sideways" style="--tw:1066px" markdown="1">

| suite | what was red | cause | fix |
|---|---|---|---|
| board_notes_readers | land_host.py reads the board and is on no list | red on main too: slow_line (new 12-22) finds its own line by the mark it wrote into the task text, before any note | on the list, with that reason |
| merge_limit_split | row 1t, ops/issue-cards.json | red on main too: ab9cafa706 made that file a round's record, tools/merge_limit.py did not know it | on merge_limit.py's list of records |
| lane_landcheck | the two tests that wait for a slot, and an error whose test the log did not name | a read of the whole process table that did not end | the ps stand-in, below |
| machine_load | record, over 30 s, though its three commands have 4.5 s together | the same | the same |
| inbox_watch | the four rows that need a status push within 90 s | the same | the same |

</div>


What points to that read: of the 69, these three suites lost minutes in single calls while their other rows kept their usual pace
(lane_landcheck 271 s against 29 and 39 s in two jobs that night; inbox_watch 319 s against 111 s, two times 90 s and a little).
Each call reads every process with its arguments through tests/ps_standin.py, and the tools give ps 2, 10 or 60 s. A limit of 2 s
that does not end a call in 30 fits a process that can't be killed because the kernel holds its read; the tool then waits for it.
Shown on the Mac mini, old code: with that read made to hang, lane_landcheck is red in the same two tests; with the first two
reads of tools/site/live_stage.py held 100 s, in the copy, inbox_watch is red in the same four rows and no other. The hang itself
was not caught here: in 25 minutes (1,092 passes over every process, load 15 to 78) the longest single read took 0.35 s. But one
whole run of the old stand-in took 33 s at a load of about 200, where the others took 2 to 6; which part of it was slow is not
known, and 698 more runs at a load of 95 to 160 had none over 4 s. Not shown: that a read hung on the MacBook, at which process,
or that it was the read and not the start of the process.
Fix: the stand-in reads the arguments in a child of its own that holds none of the caller's files. A process that gives no answer
in 5 s shows by its name, as one whose arguments can't be read, and a new child reads the rest; so ps always ends, and can be
killed. It also keeps one buffer instead of a new one of a megabyte for each process (1.1 to 1.7 s a run against 1.6 to 4.6,
run in turn at a load of about 200). Since the cause is not proven, lane_landcheck and machine_load now wait longer before they
give a process up as hung (600 and 300 s, from 60 to 120 and 30); no row of theirs is about that time. inbox_watch keeps the
watcher's own 90 s, so a stall outside the arguments' read would turn it red again. tests/run.sh now says at its end how often
that happened and at which process, so the next job's log shows whether this was it. It also names a unittest suite's errors and reasons when the suite prints a PASS line of
its own; for want of that, this log named two of lane_landcheck's three reds and no reason.
The same trap elsewhere: every suite of a job gets the stand-in, so the fix covers all that read the table. Three more were found:
- gen_yield gave its site build 600 s; the suite took 540 s in the fourth job, and in the copy that limit ended it (110 s on the
  Mac mini as a rule). It is 1,800 s now; tests/run.sh still ends a build that hangs.
- machine_load's row on the real machine was red in the copy at a load of 45: the tool gives ps 2 s and rightly writes null past
  it. The row takes up to 20 readings and needs one with every figure; with a ps that never answers in time it is still red.
- inbox_watch: three fixed waits (2, 13 and 15 s) in its restart rows were red on the Mac mini at a load of 70. The
  rows now wait for the thing itself, 300 s at most; the row that an edit restarts nothing waits for two whole cycles of the watcher.

Run on the Mac mini, 12-23 3:53 to 4:55 PM, on the finished change (what the paragraphs above say was shown before is from the
session that ended at 3:48 PM and was not run again, except the planted hang).
- Through tests/run.sh: ps_standin 22 rows, run_names 31, merge_limit_split 63, merge_limit 89, board_notes_readers 52,
  lane_landcheck 21, machine_load 75, gen_yield 61, inbox_watch 55, run_progress 16, run_stop 23, suite_limit 17, suite_stall 17,
  ux_run 209, xc_route_local 330, run_sh_git_env 4, mutant_loops 16, heavy_slot and merge_capacity: all green. known_red had one
  row red ("the same content again is the same tree"), then was green alone three times and once more through tests/run.sh. This
  change touches neither it nor its tool, and it is not one of the 69. A likely cause, a fault of tools/known_red.py: tree()
  reads through a copy of git's index that has a new time, so an edit of the same size in the same second as the index is taken
  for no edit (made to happen: 6 of 6 wrong when read 1.2 s later, 0 of 6 at once). Not fixed here.
- In the copy, the job's sandbox at nice 10, Python 3.13: lane_landcheck 21, machine_load 75, merge_limit_split 63 and gen_yield 61
  green. inbox_watch had 12 rows red and board_notes_readers one (personal_tick_waits). Both are the copy's own: its disk has a
  space in its name. With the TMPDIR reached through a link without a space inbox_watch is 55 of 55; board_notes_readers' row
  stays red there, and outside the sandbox it is red with a TMPDIR that has a space and green without. So that suite was not seen
  whole and green in the sandbox.
- With a read that never ends planted at pid 1, in the copy: the old code is red in lane_landcheck (the same two tests, and an
  error), in one row of inbox_watch and in machine_load's row on the real machine; the new code has lane_landcheck 21 of 21 and
  inbox_watch 55 of 55, with 22 such reads named at the end of the log. machine_load's row on the real machine is red with both:
  each ps then takes over 5 s and the tool allows 2. So a read that hangs once is covered there, one that hangs every time is not.
- All 69 suites as one job in that copy (4:37 to 4:51 PM, 831 s, load 17 to 22), the TMPDIR through the link: 67 green. Red:
  board_notes_readers in the row above, and upload_test.sh in one of 202 rows ("H2: ledger written to the main checkout"), which
  compares a path with the real one. That row is green in the same copy without the link (where 82 others are red, the space
  again), and the suite is 202 of 202 through tests/run.sh. No read passed 5 s in that run.
Not run: the app's own host suites, whose runner uses the stand-in where ps can't start (a run of two of its test classes in the
sandbox was refused by the session's guard and not tried again). Not shown: that a hung read was the MacBook's fault, or green on
the MacBook, until a fifth job passes.

The fifth proof job, J-20261223-1713-host-suite (69 suites, 12-23 6:27 to 6:49 PM, 1,070 s), had two red. Neither is red on main
for a reason of its own. The full log (ops/runs/macbook-jobs/ in the main checkout) says:
- board_notes_readers (195.4 s): the live_status reader gave no answer in the 180 s the test allows.
- disk_ssd_trees (37.1 s), one row of 55: tools/disk_ssd_moves.py's own reading of ps was None, which it gives when a ps takes over 30 s.
- At its end, five calls of the ps stand-in that waited 5.8 to 204.3 s for the whole process table (one read of
  kern.proc.all), with 0.0 s for the arguments.
So part 8 made the wrong read safe: it blamed the arguments. The three other long jobs since then whose log has these lines
(J-20261223-2349, J-20261224-0025, J-20261224-0312) say the same: 37 slow calls in the four jobs, 29 of them printed, all of them
the table, the arguments at most 0.2 s. 19 of the 29 ended in the same second as another that had begun at another time, so they
waited for one thing and were let go together.
What one such thing is was caught on the Mac mini on 12-24, with one probe reading the table and another each process's own record:
from 5:29:41.95 to 5:29:50.42 AM the table was held (8.46 s), and from 5:29:42.04 to 5:29:50.43 so was the record of one process,
pairedsyncd, 31 s old. So one process can hold every reader of the whole table, while the others' own records can be read. Why the
kernel held that one, and which process it was on the MacBook, is not known. (A program's slow first start, 2.4 s, held nothing.)
The cause of the two reds is likely, not proven: the log doesn't say which call belonged to which suite. Planted in the copy
(sandbox, nice 10): with the table held 240 s, and a <span title="A test written in advance. If it fires, we drop the idea.">kill</span> that doesn't end the held ps for live_status, the old code is red in the
same two places with the same two messages, after 194.6 and 35.3 s. A held ps that a kill does end costs that reader 32.8 s, no
red. The new code is green under the same plant with pid 1's own record held as well (52 and 55 rows; 9 such reads named in the log).
Fix: tests/ps_standin.py reads the table in a child of its own too. When it has not come in 2 s, each process is read by itself
(kern.proc.pid), and one whose read does not end is left out and named in the log; when nothing answers, it waits as before, but
a kill ends it. If the MacBook holds those reads as well, a suite can still be red there, and the log will say so. The two tests
keep every row: board_notes_readers takes a command for hung at 600 s, not 180, and disk_ssd_trees takes up to 5 readings and needs
one with the rows. Two tests also no longer split at a space in the copy's folder name (board_notes_readers' personal_tick_waits,
ps_standin's ensure() row), so both can be seen whole and green in the copy.
All 69 suites were then run as one job in the copy (Mac mini, sandbox, nice 10, Python 3.13, 5:12 to 5:37 AM 12-24, 1,496 s): 67
green, both of the fifth job's reds among them. The 5:29 hold above fell inside that run, and the new stand-in came through it: "the whole
table did not come in 2 s; 1075 processes read one by one, 4.4 s in all; left out, no answer: pid 86348". The two red:
- heavy_slot_test.py, one row (test_an_ordinary_start_is_idle_and_on_record). Red on main too, for a reason of its own: the row is
  newer than the fifth job (T-12041) and was red on the MacBook in J-20261223-2349 and J-20261224-0025. The record keeps 200
  characters of a caller, and python's path with a job's long TMPDIR passes that before the script's name. The test now starts the
  script by its short name and checks the same. Green in the copy.
- upload_test.sh, one row of 215 ("H2: ledger written to the main checkout"): a path compared through the copy's own link, as in part 8.
Through tests/run.sh in the worktree: board_notes_readers 52, disk_ssd_trees 55, ps_standin 28 and run_names 33 rows, all green.
heavy_slot_test.py's own run there got no test slot in 45 minutes and was stopped; it is whole and green in the copy's tests/run.sh.
Not run: board_notes_readers on main's code outside the sandbox (that command was refused by the session's guard and not tried
again). Not shown: green on the MacBook, until a sixth job passes.

What the same reds cost merges: from 12-21 to 6:56 AM 12-22, 11 of the 13 MacBook reds with a verdict were overturned on the
Mac mini, and those 11 second runs took 11,416 s (213 to 2,184 s each, the wait for a slot included; land_host.jsonl,
result to verdict).

## One red suite moves only itself (T-12058, Odalys, 2026-12-22)

Before: a merge's suites job stopped at its first red, and every suite it had not reached went back to the Mac mini with it.
Counted from ops/metrics/land_host.jsonl and the jobs' results, 12-20 6 PM to 12-22 5 PM: 145 jobs, 25 of them red. Those 25 held
287 suites: 180 passed there, 25 were red, 82 never ran there. The Mac mini's answer on what came back took a median 796 s from
the red (16 have one; 213 to 2,477 s, the wait for a place included; 15,533 s in all), and 14 of the 16 reds were the MacBook's alone.

Now the job runs to its end and only the red suites come back. tools/land_host.py puts `all` in the job's name
(J-<time>-host-all-chk-...), and tests/run.sh reads the name, as it does for a job queued by hand; no runner release. The switch
is "suites_past_red" in ops/merge_macbook.json: anything but true, and the first red stops a merge's job again, from the next
job on.

What a merge must prove is the same: every suite passes on one of the two Macs, and a red on both stops it. A suite that ends
with no summary is red there and runs again here. Three readings of a red are stricter, for a land's jobs and with the switch off
too: when the red is the run's own (gradebook, robots-cache), or the output ends before run.sh's last line, every suite runs here;
and a red in site_qa/test_additions.py beside another red is no longer dropped (run.sh names it with its folder). None of the 88
red script-test jobs the MacBook has posted has one of the three.

The price: a change that is really red hears it when the job ends, not at the first red. A green job took a median 5 s there,
72 at p90 and 284 at most (120 jobs); one at 5:56 PM on 12-22, with the merge script's own long tests, took 827 s. The merge waits
1,500 s from the push, the start (600 at most) included. A red job that runs past that now counts for nothing, as a green one
always did, and every suite runs here; the first red used to end it sooner.

What stays: the red suite still waits for a place on the Mac mini. At 4:36 PM on 12-22 that was 333 s of the 541. Only fewer reds
of the MacBook's own save that (T-11915). How many of the 82 would have been red there too isn't known, since they never ran.

That red's cause: T-12058's board line says the test's server gave no answer though the test had passed there twice that
afternoon. That is wrong. The case (T-10508's, in tests/terms_guard_test.py) was in neither earlier run, nor on main that day at
5:51 PM; it starts a server on 127.0.0.1, and a job's sandbox refuses every connection, localhost too, so it is red there each
time. Shown on the Mac mini under the runner's own job profile, with the same two lines as the MacBook's. Every merge's job names
that suite.

The app's Python tests (merge host) don't have this fault: run_host.py runs every suite past a red and names the red ones. The
six red jobs since 12-13 sent back `root`, plus ios/python-stubs, which no job may carry and which now goes with the Mac mini's share.
Another gap there is open: a suite the job skips ("Skipped here:", when the MacBook's installed skip list is longer than main's)
runs on the Mac mini after a green job, but after a red one nothing asks for it, so it has no result anywhere (tools/land_host.py
_merge_host). None of the 97 app-host jobs on record since 11-24 skipped one. It is another fix, not made here.

To read the effect: in land_host.jsonl, jobs with -host-all- in their name, the result's `rerun` against the queued row's `suites`.

## Open

- Confirm step: drop it once the verdict rows show no overturned MacBook red over at least 20 reds.
- A green MacBook run is not written to the land's per-suite pass cache (tools/check_cache.py), since the result
  carries only the last 60 lines of output; a retry of the same tree runs them again.
- A wait (the job running past the land's time) falls back rather than keeping the job for the next try, as land_xc.py
  does with exit 75; a second slice can keep it.
{% endraw %}

</div>
