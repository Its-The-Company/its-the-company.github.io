---
layout: "default"
title: "T-5964 handoff (2026-11-28, Odalys): the Mac mini&#x27;s disk pile is macOS swap"
section: "documents"
description: "ops/metrics/machine.jsonl: swap_used_mb 24.8 until 2026-11-27 21:15 UTC, then about +1 GB an hour to 19,450 MB at"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-5964-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 37 · Fri Nov 27</span><span><code>ops/plans/T-5964-handoff.md</code></span></div><h1>T-5964 handoff (2026-11-28, Odalys): the Mac mini's disk pile is macOS swap</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
## What the records show (read-only, 11-28 ~2:00-3:00 PM ET)
- ops/metrics/machine.jsonl: swap_used_mb 24.8 until 2026-11-27 9:15 PM UTC, then about +1 GB an hour to 19,450 MB at
  11-28 7:26 PM UTC; disk_free_gb fell 54.1 -> 29.8 over the same span. Swap accounts for ~19.4 of the ~24 GB fall.
- `sysctl vm.swapusage`: total 20,480M, used 19,450M; /System/Volumes/VM holds 20 swapfiles of 1 GB.
- `top -o cmprs`: fseventsd (pid 746, root, up since 11-22 2:54 PM) MEM 30G, CMPRS 23-28G, ~100 % CPU (38.6 CPU-hours).
  Next holder: Claude Helper, 0.5 GB.
- Earlier spells in the same file: swap 31.5 GB on 11-16 and 39.5 GB on 11-20; each fell to ~1 GB only at a restart.
  T-3588 (11-08) already saw fseventsd at 12 GB and left it as "the operating system's".
- File-event rate now is low: FSEventsGetCurrentEventId() rose 14-24 a second; a 60 s FSEvents count saw 1,330 events
  (792 in the per-user temp folder, 236 ~/Library/Developer, 137 the main checkout's .git). Event ids went from
  0x4f17c at boot to ~2.40 billion: from the SanDisk's .fseventsd file names and times, ~10-40 M an hour 11-22..11-27
  (5,000-10,000 a second), 1-8 M an hour on 11-28. So fseventsd's memory did not track today's event rate.
- Why the keepers missed it: every disk tool clears company files (DerivedData, scratch, temp, Simulators); none read
  swap, so disk_keeper ran each 5 minutes, found nothing and said nothing.

## Done in this slice
tools/disk_keeper.py: when the steps leave the disk under its line, a real `tick` reads swap and its largest holder
into the ops/metrics/disk_keeper.jsonl row, and at 8 GB or more posts one main-thread note a low spell (6 h apart)
asking the Investors for a restart, which is the only thing that frees it. tests/disk_keeper_test.py: 4 new rows,
63/0 through tests/run.sh.

## Left
1. Why fseventsd grows. See the T-6007 section below. 11-28: not found: its client list and footprint need root (lsmp, footprint, fs_usage), which sessions
   do not use. Leading guess: a client that stopped draining its stream, so fseventsd queues for it. An Investor could
   run `sudo footprint 746` and `sudo lsmp -p 746` once, or the company asks on the main thread.
2. A stray `/usr/bin/log stream --predicate process contains "Xcode" ... --debug --info` (pid 14317, parent 1) has run
   since 11-27 3:25 PM ET, 50 minutes before swap began to rise. Not proven related; whose session left it is unknown.
   12-14 (T-6007): gone. No `log stream` runs (ps and pgrep, 4:52 PM ET); the Mac mini has restarted three times since
   (`last reboot`: 7:31 AM and 10:56 PM ET 12-02, 1:25 AM 12-06).
3. 171 orphaned heavy_slot_test children (`Python -I -c ... stuck .../heavy-slot-test-*/go`, parent 1, started
   11-23..11-27 3:20 PM) poll a deleted folder 20 times a second each, for good. T-5947 fixed the test; the leftovers
   remain and add to load. A keeper (tools/stop_stuck.py may already cover the shape) should stop them.
   12-14 (T-6007): 0 left (ps and pgrep, 4:52 PM ET); the restarts of 12-02 ended them at the latest and none has
   appeared in the 12 days since, so T-5947's fix holds. No keeper step added: stop_stuck.py would not cover the shape (its rules are the Xcode
   lock holder and SSD tools only, and its bare run stays refused, T-2996), but there is nothing left to stop.
4. The watcher ticks T-5964 after a day within the limit; that needs a restart first (the note asks for it).

## T-6007 (2026-12-14, Odalys): why fseventsd grows

Read without root (the packet bars sudo), 4:39-5:00 PM ET 12-14. fseventsd grows because (best-supported; proving it
needs root) one client stops draining its event stream and fseventsd holds the undelivered backlog for it; only a
restart of fseventsd frees it. It starts at a moment, not steadily with the company's file churn, and the only client
fseventsd itself named for failed deliveries in this spell is an idle Xcode (pid 45483). Evidence:
- The memory is fseventsd's alone. At 11:56 AM ET the Operator ran `sudo killall fseventsd` once under the
  Investors' #531 permission (c7706828374; ops/board_notes/T-9242.md). The unified log shows pid 444 (up since the
  12-06 boot) run its exit handler at 11:56:55 AM and launchd start pid 35659 at 11:57:00 AM; nothing else restarted (uptime
  8 days 15 h unbroken). machine.jsonl: swap 13,267 MB at 11:56 AM, 879 MB at 11:58 AM. So a restart of fseventsd alone
  frees it; the whole Mac need not restart.
- It starts as a step, then grows steadily. After the 12-06 boot swap stayed at 0-1.1 GB for 7 days with the same
  Xcode, sessions and <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span> running, then rose from 0.4 GB at 9:36 AM ET 12-13 to 13.3 GB at 11:56 AM 12-14 (about
  0.5 GB an hour) and never fell back; disk_keeper.jsonl names fseventsd the largest holder from its first swap row
  of the spell (11:42 PM 12-13, 14 GB) to its last (11:54 AM 12-14, 19 GB; 21 GB at 11:44 AM). 11-27..11-29 had the
  same shape (25 MB to 39.5 GB), and it too ended without a reboot, between 3 and 6 PM ET 11-29 (`last reboot` lists
  none that day). On 11-28 the event rate fell while it grew (handoff above), and
  T-9242 found the SanDisk's event-log writes fell 2,079 to 38 files a day while it grew: it does not track churn.
- A client failing to take its events: fseventsd's own log (kept only from 7 AM ET 12-14) has one
  `SLOWDOWN: client ... (pid 45483) sleeping due to too many errors (num usleeps 753)` at 11:04 AM, during the
  spell, and none from any other client 7 AM-4:45 PM. Pid 45483 is Xcode (our user, parent 1, up since 10:10 AM
  12-06, 45 CPU-minutes in 8 days, no project open; no company tool starts Xcode; who opened it is not on record).
  A 1 s `sample` shows its DVTFilePathEventWatcher taking FSEvents callbacks on one serial queue (30 of 418 samples)
  with no project open; which paths it watches the sample does not show. (It holds `/` open six times, but ibtoold,
  xcodebuild and Claude hold `/` open too, so that alone marks nothing.)
- Against it: the same Xcode ran 7 days before 12-13 without a spell, and since 11:57 AM swap has stayed at
  0.9-2.0 GB and fseventsd read 5.6-7.7 MB at 4:40-5:00 PM, with Xcode still open and load up to 500 (4:52 PM); five
  hours is short against a 7-day quiet run, so this says little alone. So an open Xcode does not grow it; if Xcode is the
  client, the trigger is its watcher stalling. Load bursts do not explain the start either. Rule: a burst is
  load1 over 400 after 60 minutes without one; counted only while swap was under 1.5 GB; "followed" means swap over
  3 GB within 12 h (machine.jsonl, 11-10..12-14). 4 of 47 were followed: 3:30 PM 11-27, 4:12 and 9:36 AM 12-13 (one
  spell), and 7:20 PM 12-05 (the runaway below, 6 h later); 43 were not.
- Not the same thing: at 1:15-1:22 AM 12-06 swap jumped 0.8 to 23.4 GB in 7 minutes with 0.4 GB disk free, then the
  Mac restarted at 1:25 AM; a sudden runaway, not this slow growth. The keeper's last row (1:12 AM) read 0.1 GB of swap
  and no row was written 1:15-1:22, so no reading names its process.

What remains to prove it, at the next spell (tools/mem_watch.py flags fseventsd over 2 GB), before the restart:
1. Without root, first: quit the idle Xcode (ask whoever opened it) and read fseventsd's size by `top -pid` every
   minute for 10 minutes. If the memory falls (its queue freed with its client), Xcode is the client.
2. If not: one administrator reading, `sudo lsmp -p <fseventsd pid>` (ports with deep message queues and which process
   holds each, which names the client that does not drain) and `sudo footprint <fseventsd pid>` (whether the growth is
   malloc'd event buffers). T-9242's line already carries this ask, in its own issue, if fseventsd regrows; a reading
   of today's 6 MB fseventsd would settle nothing, so no request is opened now.
3. The keeper's swap note (tools/disk_keeper.py swap_note) still asks for a restart of the whole Mac mini; today shows
   a restart of fseventsd alone frees it. On the board as T-9391 (with the Xcode test of 1); not changed here.
Readings kept in the scratch folder (fseventsd client lines since 7 AM, the Xcode sample); not committed.
{% endraw %}

</div>
