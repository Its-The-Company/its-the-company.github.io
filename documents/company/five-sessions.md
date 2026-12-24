---
layout: "default"
title: "Five sessions an account: the folders, and what must come first (T-12379)"
section: "documents"
description: "This replaces two statements below: that no command has run on the real folders, and that the shell guard is still open."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/five-sessions.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 63 · Wed Dec 23</span><span><code>ops/plans/five-sessions.md</code></span></div><h1>Five sessions an account: the folders, and what must come first (T-12379)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 2026-12-23. Asked by an Investor on #624 (approve, 9:34 AM ET) and #503 c8004584375 (1:46 PM ET). A plan: none of
the commands below has run on the real folders. It replaces steps 0 and 3 of commit f0b24ec71a's message, which put the
copies on the Mac mini's disk and emptied the spares. The settings text is in
`ops/requests/T-12379-five-sessions-settings-card.md`.

## Done on 12-24 (Odalys; times ET from `date`)

This replaces two statements below: that no command has run on the real folders, and that the shell guard is still open.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Done on 12-24 (Odalys; times ET from date), scrolls sideways" style="--tw:463px" markdown="1">

| step | state at 9:15 AM |
|---|---|
| 1 settings (#626) | In since 12-23 4:16 PM (773ae0f8c1). 17 deny lines by link and 17 by real place for each of a4, a5, b4, b5. `tools/test_personal_lane.py`: 256 tests, 2 failures, 3 skipped; 2 failures were recorded before the change too. |
| 2 proof | Passed 9:14 AM, below. Not posted yet; #626 promises it there before a fourth session opens. |
| 3 guard (#629) | In since 3:33 AM (fcfceef508), not reverted. **Its tests after the change have not passed yet**: the first run was stopped at its 3-hour limit (353 suites recorded: 332 green, 21 red) and a second has run since 6:57 AM. It runs the rest, then the red ones on the commit before the change, and those green there alone on the change. Only one red with the change and green without it counts as a failure, and that takes the change out by itself. #629 promises no fourth session until they pass. |
| 4 scripts | On main: cad78fd1a5, e83cfd4392, 86c26bbf92, 5789f17472, 5d60be4013. |
| 5 folders | Done 9:05 to 9:12 AM, below. |
| 6 numbers | Measured, drafted for #624, not posted. |
| 7 the number | Not changed: a 3, b 3. |

</div>


**The folders.** Tips, links and counts matched the plan first. A second bundle, `spares-20261224.bundle`, was made and
verified beside the first. Then, for each id, the rename to `kept/T-12379-<id>`, the new locked folder from main, and the
link. After: the kept tips are unchanged, the counts are 38, 7, 0 and 32, the four new folders are clean, and the old four
are still listed and locked. Nothing was deleted. The Company SSD has 107 GB free (118 before).

**The proof.** One `claude -p` session on main's account (2.1.354) in a throwaway folder,
`/Volumes/Company SSD/company-sessions-proof-T12379`, with a link to it and two deny lines of the same form on one file.
The edit by link and the edit by real place were both refused ("File is in a directory that is denied by your permission
settings."); an unnamed file was edited by both names. The lines came from a file given with `--settings`, not from the
folder's own settings file, and it covers the Edit tool only; commands are the guard's part.

**Before a fourth session:** the guard's tests pass; the proof is posted on #626; the account's loop starts again on the
new `personal_tick.sh` (the running ones, a since 12-22 6:44 PM and b since 8:44 PM, predate it; stopping a loop stops
its sessions too); then the number.

**A restart that stops no session (by reading, not tried).** Only the loop is old: each session's own tick is a new process
on today's script. The loop ends by itself when no session runs, none is dealt and no branch waits to land. The
coordinator takes every step; the loop is never killed, and `tools/install-launchd.sh --personal` (an Investor's step) is
not needed.

1. `"a": 0` under "sessions" in `ops/dispatch.json`. The sessions at work go on; no new one is dealt.
2. Wait until pid 16274 is gone (`ps -p 16274`).
3. Then the number: 4 if the guard's tests have passed and the proof is on #626, else back to 3. launchd starts the script
   again within 15 minutes (`StartInterval` 900), and the new loop reads the number on every pass, so a later raise from 3
   to 4 needs no second restart.
4. `ps -Ao pid,lstart,command | grep "personal_tick.sh a"`: the line with no slot number has a new start time.

Way back at any point: `"a": 3`. The cost: places that come free stand idle until the last session has ended and landed.

## The folders


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The folders, scrolls sideways" data-n="1" style="--tw:835px" markdown="1">

| id | link (stays) | real place (new, fixed) | where the link points today |
|---|---|---|---|
| a4 | `~/company-personal/a4` | `/Volumes/Company SSD/company-sessions/a4` | `/Volumes/Company SSD/company-big/work/a4-dd31fb86/tree-20261109-150946-90715` |
| a5 | `~/company-personal/a5` | `/Volumes/Company SSD/company-sessions/a5` | `/Volumes/Company SSD/company-big/work/a5-29569e15/tree-20261109-152824-67752` |
| b4 | `~/company-personal/b4` | `/Volumes/Company SSD/company-sessions/b4` | `/Volumes/Company SSD/company-big/work/b4-7b69753d/tree-20261109-153012-26502` |
| b5 | `~/company-personal/b5` | `/Volumes/Company SSD/company-sessions/b5` | `/Volumes/Company SSD/company-big/work/b5-d5ea8aa9/tree-20261109-151707-80784` |

</div>


- The links' names stay, since every tool builds `~/company-personal/<id>`. Each is moved once, to its new folder.
- Not today's folders: their names carry a date, they hold unmerged work, and `company-big/work` is a folder
  `tools/disk_keeper.py` cleans. No tool names `company-sessions` (grep of tools, tests, rules, ops/plans).
- The real place must never move: half the deny lines name it. `revive_wt` in `tools/personal_land.sh` moves a link to a
  new `tree-<date>` folder when a git entry is lost, so it must skip a slot's folder. That is for the session that owns
  the file (Jeremy's, "Daily merge throughput").

## Room (df and du, 1:59 PM ET 12-23)

The six slots' copies are 3.2 to 4.1 GB (`du`); a fresh one was 2.7 GB. Four: 11 to 16.4 GB.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Room (df and du, 1:59 PM ET 12-23), scrolls sideways" style="--tw:526px" markdown="1">

| disk | free | with four copies |
|---|---|---|
| Company SSD | 114 GB | 98 to 103 GB (a new spare needs 30 GB free there) |
| Mac mini's own | 23 GB | 7 to 12 GB; new sessions stop under 10 GB until 20 GB is free |
| SANDISK SSD | 406 GB | not used: the scratch and overflow drive |

</div>


Cost of the SSD: when it hangs (11-06, 4:09 to 8:08 AM and 10:24 AM to 10:51 PM), the sessions there stop with it.

## Keeping what the four folders hold (commands, not run)

Rehearsed on a made-up repository with a locked worktree and a link: the renamed branch kept its commit, the old folder
stayed, the link moved. First: no `a4`, `a5`, `b4` or `b5` file (ready, `.held`) in `.git/personal-ready`, no
`.busy-` folder for them, and SPARES in `tools/personal_land.sh` no longer names 4 or 5, or a merge could take one midway.

1. A second copy of the commits, on the Mac mini's own disk, and b4's picture, which is in no commit:

        mkdir -p [local folder]
        git -C [local folder] bundle create [local folder] personal/a4 personal/a5 personal/b5 ^main
        git -C [local folder] bundle verify [local folder]
        cp -n [local folder] [local folder]
        cmp [local folder] [local folder]

   This bundle was tried once into /private/tmp (2.3 MB, verified, the three tips right). b4's tip is on main already.
2. For each id (a4 shown), note the tip, then rename the branch. The old folder stays on it, locked, with all its files:

        git -C [local folder] rev-parse personal/a4
        git -C [local folder] branch -m personal/a4 kept/T-12379-a4
        git -C [local folder] rev-parse kept/T-12379-a4

   Same hash both times, or stop. Tips today: a4 a13d9f70ad, a5 443fe37395, b4 92b062d47a, b5 847ada05d2. The name is
   `kept/`, not `parked/`: the merge tool's retry feed reads `parked/<id>/` names and could land old commits.
3. The new folder, locked so a prune during a hang can't drop it, then the link:

        git -C [local folder] worktree add -b personal/a4 "/Volumes/Company SSD/company-sessions/a4" main
        git -C [local folder] worktree lock --reason "a session's folder (T-12379)" "/Volumes/Company SSD/company-sessions/a4"
        ln -sfn "/Volumes/Company SSD/company-sessions/a4" [local folder]

4. Check: `git rev-list --count main..kept/T-12379-a4` is 38 (a5 7, b4 0, b5 32), `readlink` gives the table's real place,
   and the old folders are still in `git worktree list`. Nothing is deleted. Whether those 77 commits landed under other
   names is a later question; `git cherry main` finds none of them on main by content.

Way back: the link to its old target, and `branch -m` the names back after the new branch is renamed away.

## The protections

- Settings: 17 deny lines for each folder by the link and 17 by the real place, 136 in all, made from a3's lines. The six
  folders of today have the same 17 each. 24 entries in `REQUIRED_DENY`, 24 in the test's made-up settings.
- By Claude Code's own page (code.claude.com/docs/en/permissions, read 12-23), a deny rule written through a linked
  folder also covers its real place since version 2.1.268; the Mac mini has 2.1.354. So the gap that held the card is
  closed on paper and the real-place lines are a second layer. Unproven either way: a proof needs a new session.
- **Still open, and not in the card's text: the shell guard.** `protected()` in `rules/hooks/security-guard.py` compares
  path names without following links. Called on a made-up folder and a link to it, it keeps a file by the session
  folder's own name only: with the session's folder given by its real place, the link's name passes, and the other way
  round; given by the link while commands run in the real place, a bare `CLAUDE.md` passes too. The six folders
  of today have one name each, so this can't happen there. Which name Claude Code hands the guard was not tested. The fix is the Investors'
  file, so it needs its own proposal: compare real paths as well. `CHECKOUTS` there also names only the main folder,
  a and b, so a2, a3, b2 and b3 are kept from their own sessions' commands but not from another session's.

## Order

1. Approve on the settings card; apply; run `tools/test_personal_lane.py` and compare with the day's baseline.
2. The proof: one throwaway session, three edits (link, real place: refused; an unnamed file: goes through). Post it.
3. The shell guard's proposal: written, approved, applied.
4. The scripts' lines (f0b24ec71a's message, steps 2, 4 and 5, plus `revive_wt` above), with their tests, merged.
5. The four folders, by the commands above.
6. The full day of numbers posted on #624, or an Investor's "open them now".
7. `ops/dispatch.json`: the number, last. "Open them now" means Evan's account unless both are named.

A shorter way for Evan's account alone: a4 and a5 as plain folders on the Mac mini's disk have one name, as a3 does, so
step 3 would not hold them up. They'd take 5.4 to 8.2 GB of the 23 GB free, leaving 15 to 18, close to the 10 GB stop.
The card's lines cover them there too.
{% endraw %}

</div>
