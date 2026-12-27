---
layout: "default"
title: "T-11802: what filled the Mac mini&#x27;s disk"
section: "documents"
description: "GB here is 1024^3 bytes, as df -g and ops/metrics/disk.jsonl count it. Times are ET."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/disk-room.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 62 · Tue Dec 22</span><span><code>ops/plans/disk-room.md</code></span></div><h1>T-11802: what filled the Mac mini's disk</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
GB here is 1024^3 bytes, as `df -g` and ops/metrics/disk.jsonl count it. Times are ET.

## Part 1. What grew

**One abandoned Simulator screen recording: 33.4 GB.** It was started on 12-21 at 6:24:56 AM by a probe of T-8943 and
ran for 21 hours after the probe was over. Ending it at 3:21 AM on 12-22 gave the space back.

### Proof


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Proof, scrolls sideways" style="--tw:902px" markdown="1">

| Step | What was read | Source |
|---|---|---|
| The file | probe.mp4 in /private/tmp/T-8943-idris-probe-1221, held open by the Simulator's render server (SimRenderServer, pid 82191, the iPhone 17e) | `lsof +L1`, 3:15 AM |
| It is deleted, and still full size | 0 links; 35,852,529,664 bytes allocated = 33.39 GB; born 12-21 6:24:56 AM; last write 12-22 3:18:59 AM | the kernel's own record of that open file (`proc_pidfdinfo`) |
| Who started it | "the second (started 06:24:56, ...) was stopped with TaskStop, which left the file unfinalized" | ops/evidence/T-8943/pending-probe-1221/run.txt |
| It was still running at night | `simctl recordVideo` refused a new recording: "Host recording is already in progress" | ops/evidence/T-11288/notes.md (12-21, 11 PM) |
| Ending it frees the space | 21.0 GB free at 3:20:56, 54.2 at 3:22:13; the render server is gone | ops/metrics/machine.jsonl; the shutdown is the 3:21:12 row of ops/metrics/mem_free.jsonl |

</div>


The Operator ran the shutdown (`tools/mem_free.py free --apply`, tried again until the Simulator was idle between two
test runs) and read 22.5 GB before and 57.3 after. That agrees with the row above if those two are in GB of 10^9 bytes.

### Why

`simctl io recordVideo` is only a client. The recording itself runs in the Simulator's render server. Apple's help
(`simctl help io`) says a recording is stopped by an interrupt (SIGINT); then the file is finished and closed. TaskStop
sends no interrupt. Tried on 12-22 on a harmless command of my own, it sent SIGTERM to the command and to every process
under it, and what was left was gone within 6 seconds; only a process launchd already owned went on. So on 12-21 the
client died without a word to the render server, which recorded for as long as the Simulator stayed up. Our own packets
tell every worker to stop a background command with TaskStop. For a recording that is the wrong way, and nothing said so.

### Why nobody saw it

The probe's folder was cleaned at 6:50 AM, 25 minutes into the recording. From then on the file had no name, so no `du`
and no folder listing could find it. The make-up ledger did show it, only without a name: its line "Not read" (what no
measured folder explains) rose 20 GB in 12 hours, and nothing acts on that line. The disk keeper did write to the main
thread, at 7:12 AM on 12-21 with 19.7 GB free, but it could name only the Simulators and "anything outside the company's
own folders", and a low spell gets one note.

### The month's ledger agrees (ops/metrics/disk_makeup.jsonl, internal disk, GB)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The month&#x27;s ledger agrees (ops/metrics/disk_makeup.jsonl, internal disk, GB), scrolls sideways" data-n="2 3 4 5" style="--tw:599px" markdown="1">

| Line | 12-18 12:15 PM | 12-21 3:45 AM | 12-21 3:51 PM | 12-21 9:54 PM | 12-18 to 12-21 |
|---|---|---|---|---|---|
| **Free** | 43.5 | 31.6 | 10.9 | 20.0 | **-23.5** |
| Not read by the tool | 61.3 | 68.4 | 88.7 | 84.5 | **+23.2** |
| Xcode output | 0.5 | 8.2 | 8.2 | 5.6 | +5.1 |
| Simulators | 33.8 | 34.5 | 37.3 | 37.5 | +3.7 |
| Main repository | 11.3 | 12.3 | 12.6 | 12.8 | +1.5 |
| Xcode device support | 0.0 | 6.7 | 0.0 | 0.0 | 0.0 |
| Temp leftovers | 2.4 | 4.0 | 6.1 | 0.5 | -2.0 |
| Scratch | 6.0 | 0.0 | 0.0 | 0.0 | -6.0 |
| System folders, caches, library | 16.4 | 11.7 | 11.4 | 14.4 | -2.0 |

</div>


The lines add up to 23.6 GB used against 23.5 GB of free space lost. "Not read" here is the ledger's `unread`,
`leftover_copies` and `other` together. The recording began between the second and third columns.

### Two things the recording does not explain

1. **The fall before it.** Free space went from 43.5 GB to about 30 between 12-19 and dawn on 12-21, before the
   recording began. That is work starting again: 12-17 and 12-18 were near-idle days (a median of 1 and 0 sessions;
   Xcode running in 3% and 0% of the minutes), and on 12-20 there were 6 sessions and Xcode ran in 34% of the minutes.
   Builds took 7.7 GB and device support 6.7. So 43.5 GB was a quiet machine's figure, not the working level.
2. **Tonight's dip itself.** 13.2 GB free at 1:53 AM, 2.9 at 2:13, 8.5 at 2:15. Each step is about 2.8 GB down and
   later up: whole code copies, made in the temp folder and removed again. The test slots' own record
   (waits.jsonl) shows land checks (tools/lane_landcheck.py) with two copies at 2:05, both only waiting for a slot, and
   three at 2:12 to 2:15, one of them waiting. Three copies are about 8 of the 10.3 GB; the rest was not traced. With
   the recording gone, the same dip would have ended near 36 GB and stopped nothing.

### What did not grow

- The accounts' six places: 20.4 GB now. One full code copy is 2.66 GB, against 2.61 on 12-18. No ledger holds the
  places' own past sizes.
- The company-records backup: 1.4 GB, 14 rolling days of about 0.1 GB each.
- Xcode's system images: inside "Apple downloaded assets", 20.6 GB on 12-18 and 20.7 on 12-21.
- Git's loose files: real but slow. The main repository grows about 0.3 GB a day (9.8 GB on 12-12, 12.8 on 12-21);
  packing by hand tonight gave back 4.4 GB, sixteen days' worth.

### Not known

- About 27 GB of "Not read" stays unexplained: the accounts' own Claude folders, the Investors' folders and what only
  root may read. This task did not open them.
- The recording's size at each hour before 3:15 AM on 12-22. Only its start, its end and the ledger's readings are known.
- Whether earlier jumps of "Not read" (46 GB on 11-29, 86 on 12-01) were recordings too. Nothing recorded open files then.

## Part 2. The fixes

### Built (T-11802)


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Built (T-11802), scrolls sideways" style="--tw:825px" markdown="1">

| Fix | What it does | Proof |
|---|---|---|
| tools/sim_record.py | Films a Simulator for a set time. A helper outside the worker's command owns the recording and always ends it with an interrupt, also when the command is stopped or killed. If the film does not end, or `simctl` dies by itself, it keeps the folder the Simulator may still write in and names it with the step that ends it; when the command is gone, those words go to a file beside the film's place. It writes over no other film. | tests/sim_record_test.py, with a stand-in for `simctl`; each fix made after the review has a check that failed on the code before it |
| The packet sentence | The sentence every worker gets (coordinator, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>, morning and evening prompts) now says to film only with that tool | tests/agent_tags_test.py |
| tools/disk_keeper.py | Under its 30 GB line it looks for deleted files of 1 GB or more that a program still holds open, and names the program and the size in its row, its printed line and its note. One that starts after that note gets a note of its own, at most one in 6 hours. It names a film's folder that was left behind the same way. `disk_keeper.py status` shows both at any time. It ends nothing. | tests/disk_keeper_test.py, one row with the real `lsof`; `status` run on the Mac mini, 12-22 4:55 AM |
| tools/lane_landcheck.py | A land check makes its code copy when its test slot is free, not while it waits. Over 165 checks since 12-19 the copies stood 54% of their life in the queue. | tests/lane_landcheck_test.py |

</div>


### Ending a film that was left running

For the coordinator; a worker only reports it. The Simulator's id is in the folder's name,
/private/tmp/sim-record-`<id>`-x. Without a folder, `xcrun simctl list devices booted` shows it.

1. Wait until no test runs (`pgrep -l xcodebuild` prints nothing).
2. No `simctl` runs any more: `python3 -I tools/mem_free.py free --apply`. It takes the Xcode lock and shuts down only an
   idle Simulator. This ended the film of 12-21.
3. The film's own `simctl` still runs: that tool touches nothing then, so `xcrun simctl shutdown <id>`. It is the same
   shutdown that tool sends, but nobody has tried it yet while a `simctl` was filming.
4. Then remove the folder, not before: until then its size shows, and its space comes back only with it.

### Tried before (log/optimizations.md)

- Recordings, deleted-but-open files and git packing: no entry found.
- Moving a writer to an SSD: OPT-071 (11-03) moved task scratch there. Its prediction (a daily low of 15 GB or more)
  was missed and its verdict was "inconclusive", because other writers moved the low. So the land checks' copies were
  not moved. Their leftovers are also cleaned only in the temp folder (tools/check_wt.py), so a move would bring back
  the leak of T-3709. Part 3 moves both.

### Left as it is: the gate (closes under 10 GB, opens at 20)

It closed 7 times from 11-20 to 12-22, 5.6 hours in all (ops/metrics/disk.jsonl). Three of the seven, and 3.9 of the
hours, came while the recording ran. Opening at 15 instead of 20 would have saved 1.3 hours, all but 7 minutes of it
in those three. The other four closings took 15 to 46 minutes to reach 20 GB. Read again if the gate closes twice in a
week with no cause that this page names.

### Proposals, not built

1. **The keeper ends an abandoned film by itself.** When SimRenderServer holds a deleted file of 1 GB or more and no
   `simctl recordVideo` runs, it calls `tools/mem_free.py free --apply`, the step that gave back 33 GB tonight. That tool
   shuts down only an idle Simulator, under the Xcode lock; it erases nothing and costs one cold boot. Worth it if a film
   is ever left running again. The Operator's decision.
2. **Pack git's loose files, one run at a time.** They grow about 0.3 GB a day and packing gives back about four fifths of
   that: 4.4 GB for sixteen days. Git's own packing is off for a reason: on 12-06 at about 1:23 AM some 40 `git
   maintenance` runs at once used up the memory and the Mac mini crashed. The main account's session then switched
   `gc.auto` and `maintenance.auto` off, and that night's hand-off note says to leave both off (session archive
   20261206-020254-coord). Both stay off. The safe form is one weekly `git -c pack.threads=1 -c
   pack.windowMemory=256m repack -d` at low priority, under one machine-wide lock, with no merge running, and never a
   prune. Tonight's by hand took 27 minutes on a busy machine, so it cannot be a step of the keeper, whose whole check
   has 28 minutes and holds the lock that test runs wait for. The Operator's decision.
   **Built and turned on 12-27 (T-11765, the Operator's decision, lane a):** `tools/git_pack.py`, one short run an hour under one lock instead of one long
   weekly one; `git_pack` "off": true in ops/jobs_config.json stops it. Numbers: ops/plans/mini-load.md.
3. **Simulators: 30.3 GB in nine devices** (`simctl list`, 12-22). Nothing here was touched.
   - The iPhone 17e holds 11.1 GB, the other eight 0.7 to 3.4. Most of it is what the system makes again: on 11-06 the
     lock-screen poster store was 5.9 of its 10.5 GB and language files 1.9 (tools/xc_sim.py). Getting it back means
     erasing that Simulator's data. A session's own try was refused as irreversible on 11-06 (T-2587), and the
     company's trim step skips this device since. So it is a person's decision and a person's step.
   - Four devices share the name itsthecompany-runner (2.7, 2.2, 2.0 and 0.7 GB). If the runner uses one, the other
     three hold up to 6.9 GB. Which one it uses was not checked.
   - Two devices are on iOS 26.0 (5.0 GB), beside its system image. They can go only if no test on the Mac mini still
     needs iOS 26.

### Still owed

- One full day with a median over 25 GB free and no account place empty for the disk (ops/metrics/disk.jsonl), read
  after 12-23. At 3:49 AM on 12-22 the disk had 50 GB free.
- tools/sim_record.py has not filmed a real Simulator: workers may not start one, and none was up. Its first use shows it.
  So two things are not known: how often a real film takes over 60 seconds to finish, and whether `xcrun simctl shutdown`
  ends one whose `simctl` still runs (step 3 above).
- The land check's new test was not run against the old order. The copy that run needed was refused by a deny rule
  (it included rules/file-guard.sh) and was not tried another way. The old fault was seen live instead: at 3:46 AM a
  check had held its copy for 4.5 minutes in the queue.
- The land check now makes its copy while it holds the test slot, so it holds the slot longer. By how much was not
  measured; `held_s` in the slots' record (waits.jsonl) will show it.
- tools/merge_queue.py also makes its copy before its checks wait for a slot, one copy for a whole run. Not changed.

## Part 3. T-5964, T-10943 and T-11783 (Odalys, 2026-12-22 evening)

### The three closings of 12-20 6 PM to 12-22 7 PM

From ops/metrics/machine.jsonl, by the gate's rule (closed under 10 GB, open again at 20): 4.2 hours; by the tick's own
rows in disk.jsonl, 3.9. With three to four places empty that is the 15 place-hours asked about.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The three closings of 12-20 6 PM to 12-22 7 PM, scrolls sideways" data-n="2" style="--tw:520px" markdown="1">

| Closed | Hours | Lowest | The film of Part 1 by then |
|---|---|---|---|
| 12-21 2:41 to 3:58 PM | 1.3 | 7.2 GB | about 13 GB |
| 12-21 5:40 to 7:38 PM | 2.0 | 7.0 GB | about 18 GB |
| 12-22 2:05 to 3:01 AM | 0.9 | 2.9 GB | about 31 GB |

</div>


The film's size in between is worked out as even growth from its start to its 33.4 GB, not read. On that footing the same
two days without it never close the gate; the lowest point is 11.3 GB. So the film was the cause, and what stood beside
it (land-check copies of 2.7 GB each, device support 6.7, build folders 5 to 8) left no room for it.

After the window, 12-22 8:17 to 8:27 PM: a fourth closing, 0.2 hours, 9.4 GB at the lowest. One session had made about
35 GB of whole code copies in the scratch folder Claude Code gives it, which no tool here read.

### Built


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Built, scrolls sideways" style="--tw:640px" markdown="1">

| Cause | Fix |
|---|---|
| Check copies on the internal disk, up to four at 2.7 GB | They stand on the SanDisk (then the Company SSD); with neither, on the internal disk only while it has 20 GB free, else no check runs and the tool says so. tools/check_wt.py make, for the land check, the merge queue, main's check and the proposal check. The sweeps read both places |
| A stopped land check left its suites running | tools/lane_landcheck.py and tools/with_timeout.py end them |
| Agents' copies in the harness's scratch folder | The command guard refuses a new whole copy there, in sessions that load this repository's settings. The packet sentence names the place |
| Xcode device support, 6.7 GB at each connect | Under 30 GB free it goes after one quiet day, not 14. Behind a link it was not tried: that needs a test with Xcode |
| Build folders quiet for 4 to 12 hours | Under 30 GB free, 4 hours are enough to move one |
| An abandoned film | The keeper can end one by itself: {"end_films": true} in ops/disk_keeper.json. Off, as proposal 1 of Part 2 is the Operator's decision |
| The make-up record went blank at each fall (8 of 12 readings) | One du a folder, so what was measured before the time limit is kept |

</div>


Tried and dropped: moving agents' quiet copies to the SanDisk behind a link. The review showed it could lose work written
in the last second before the source went, and it broke on a stop half way, a renamed link and links or worktrees inside.

### Not moved: the test suites' own temp folders

About 3 GB, bounded by the sweeps at 3 to 12 hours. The SanDisk's path has a space in it, and some suites do not take
one: with the temp folder there, rows of main_folder_guard_test.py go red on main's own code.
{% endraw %}

</div>
