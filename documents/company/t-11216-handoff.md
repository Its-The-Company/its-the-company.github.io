---
layout: "default"
title: "T-11216 handoff: the three work measures for the Investors"
section: "documents"
description: "Odalys, Tue 12-22, 9:35 to 9:55 PM ET. Read this first. Nothing is posted and nothing here is a result yet: all three windows are still open. Every figure marked &quot;partial day, not for the post&quot; only shows that its\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11216-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 63 · Wed Dec 23</span><span><code>ops/plans/T-11216-handoff.md</code></span></div><h1>T-11216 handoff: the three work measures for the Investors</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, Tue 12-22, 9:35 to 9:55 PM ET. Read this first. **Nothing is posted and nothing here is a result yet**: all
three windows are still open. Every figure marked "partial day, not for the post" only shows that its command runs.

## 1. What is owed: one post on #503, three measures


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What is owed: one post on #503, three measures, scrolls sideways" data-n="1" style="--tw:1234px" markdown="1">

| | Measure | Asked by | Window | True from |
|---|---|---|---|---|
| A | App changes a day and points per app change, per account and in total, against 70 to 100+ a day | an Investor #503 c7888864524, 9:55 AM ET 12-20 ("how this actually improves the 'app changes per token' metric") | 12-22, 12-23, 12-24, full days | 3:00 AM ET 12-25 (costs are recorded when a session ends) |
| B | Merges landed after main's week crosses its 97% line, and the hours with no merge tried | an Investor #503 c7892809932, 2:11 PM ET 12-20 ("C, but make it the last 3% instead of 10%", on card #574) | the crossing to main's reset | 2:00 AM ET 12-27 |
| C | Whether the theme order helped: keep, change or switch off | an Investor #503 c7872754389, 1:48 PM ET 12-19 (his note asks whether themes "will add meaningful value") | 12-19 4:23 PM to 12-26 4:23 PM | 4:23 PM ET 12-26 |

</div>


Why those windows:
- **A.** The app pause went off at 5:57 AM ET 12-21 (b76e577b61), so 12-22 is the first full day. It was on again by
  mistake from 7:18 to 7:20 PM ET 12-22 (65f8d937c8, 28e64d2a65); say so in the post. No account resets inside the
  window (a 10:00 AM and b 2:00 PM on 12-26, main 2:00 AM on 12-27).
- **B.** The 97% line landed with T-10847 (2990134b41). Main's highest reading this week is 82% (9:26 PM ET 12-22).
  It may never cross. Then post that, with the highest reading and its time, and no merge count.
- **C.** The theme order merged at 4:23 PM ET 12-19 (361e64e678, T-10451).

## 2. The "before" figures

Terms, the same as ops/plans/T-10730-usage-drop.md and ops/plans/productivity-sweep-2026-12-20.md: a **point** is 1% of
one account's weekly limit; an **app change** is a merge row with `app` true and `result` merged; an **app commit** is a
commit on main that touches pywidget/ outside docs and .md files. Account a is Evan's, b is Jeremy's.

### A. App changes per point

All re-run on 12-22 with commands P and G below. P gives the sweep's 164, 225 and 1.37 exactly.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: A. App changes per point, scrolls sideways" style="--tw:1018px" markdown="1">

| Window (ET) | App changes | App commits | Points (a + b + main) | Points per app change |
|---|---|---|---|---|
| Good week, 12-07 to 12-11, 5 full days | 164 (33 a day) | 408 (62 to 95 a day) | 225 (70 + 81 + 74) | **1.37** |
| After the refresh, 10:00 AM 12-19 to 1:24 PM 12-20 | 4 (about 3 a day) | 11 (G with these two times) | 57 (18 + 39 + 0) | **about 14** |

</div>


- App changes by day, 12-07 to 12-11: 41, 33, 31, 30, 29. App commits: 93, 78, 62, 80, 95. The sweep has 92 for 12-07;
  use 93, so before and after come from one command.
- P prints 56 points for the second row, not 57: b's last point was read a moment after 1:24 PM. Both give 14.0 to 14.3.
- Main's meter could not be read from 6:49 AM to 5:27 PM ET 12-20, so its 0 is the first reading after that gap.
- "70 to 100+ a day" fits app commits, not merged changes (T-10730, "About the target"). Give both.

**Not recorded:**
- App changes per account in the good week: merge rows name an account only from 8:50 PM ET 12-19. Points per account
  are known; points per app change per account are not.
- Session costs of a and b before 12-19: their rows start that day. Main's session streams do go back past 12-07.
- Sessions typed by hand have no cost record, except thecompany-53.
- Tokens per account. Points, and dollars at API rates, stand in for them.
- The `account` on a merge row is the account that ran the merge, not always the one that built the change.

### B. Last week, main's line at 90%

Crossed 11:39 AM ET 12-16, at 100% from 3:33 PM ET 12-17, reset 2:00 AM ET 12-20 (command L).
- **16 merges (14 app)** from the crossing to 100%. This is card #574's 16. It does not run to the reset.
- 53 merges (17 app) from the crossing to the reset. T-10942 asked for "to the reset", so give both spans.
- **45.6 hours** with no merge tried: 12:28 PM ET 12-17 to 10:05 AM ET 12-19.
- Not like for like: last week a and b were already out when main crossed. If they are still working this time, their
  merges count too. L splits this week's merges by account; last week's cannot be split.

### C. The week before the theme order, 4:23 PM ET 12-12 to 4:23 PM ET 12-19


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: C. The week before the theme order, 4:23 PM ET 12-12 to 4:23 PM ET 12-19, scrolls sideways" style="--tw:960px" markdown="1">

| Item | Before | Source |
|---|---|---|
| App changes a day | 101 in 7 days, 14.4 a day | command P |
| Features finished (app features newly "done") | 26, of which 14 had an app change merged in that week | command F, ops/plans/features.json in git |
| Lines in hand per theme | One count only, 2:10 PM ET 12-19: Community sharing 8, Builder abilities 7, Designer 7, Premades 5, Shortcuts and icon packs 5, Phone widgets 4, Builder screen 4, AI 3, Release 1, Tests 1, no longer open 3 (48) | ops/plans/themes.md, "Status" |
| Partial copies on the SSD | The number of copies was **never recorded**. Size of live copies: 10.75 GB at 5:07 PM ET 12-12, 23.97 GB at 2:13 PM ET 12-19 | ops/metrics/disk_makeup.jsonl, `gb.live_copies` |

</div>


- Lines in hand were not recorded through that week, so there is no weekly average. The 12-19 count read main's record
  of work in hand only; `dispatch.py themes` also counts accounts' claims and feature sessions. Say so beside them.
- A feature turns "done" when none of its lines is open, so a cleanup finishes features too (the 12-22 cleanup did).
  Lead with the second number, features with an app change merged in the window.
- Many disk readings since 8:14 PM ET 12-19 gave no size (the 30-minute limit). Use the latest that has one.
- The two weeks differ by more than themes. Before: no account could work for 42 hours (12-17 to 12-19). After: the
  app pause (12-20 to 5:57 AM ET 12-21), the merge speedups, theme focus (T-10895) and the priority reset (T-10453).
  A change in the totals can't be credited to the theme order alone.

## 3. The commands

Run from a checkout of the repository. They only read, and P, F and L find main's records by themselves.

**P. App changes, points, tries and Mac mini load.** One argument per window, start/end, ET.

```sh
python3 -I - 2026-12-22T00:00/2026-12-23T00:00 2026-12-23T00:00/2026-12-24T00:00 2026-12-24T00:00/2026-12-25T00:00 2026-12-22T00:00/2026-12-25T00:00 <<'E'
import sys, statistics as S, datetime as dt, collections as C
sys.path.insert(0, "tools"); import pace_measure as p
root = p.records_root(); use = []
for (acct, reset), pts in p.cycles(p.readings(root))[0].items():   # one account's week: only a new high counts as use
    top = 0.0
    for t, x in pts:
        if x > top: use.append((t, acct, x - top)); top = x
load = lambda f: [r for r in p._jsonl(root + "/ops/metrics/" + f) if r.get("at")]
rows, mini = load("merge.jsonl"), load("machine.jsonl")
for w in sys.argv[1:]:
    a, b = (dt.datetime.fromisoformat(s).replace(tzinfo=p.TZ) for s in w.split("/"))
    pt = C.Counter()
    for t, acct, d in use: pt[acct] += d if a <= t < b else 0
    inw = [r for r in rows if a <= p.parse(r["at"]) < b]
    app = [r for r in inw if r.get("result") == "merged" and r.get("app")]
    l15 = [r["load15"] for r in mini if r.get("load15") is not None and a <= p.parse(r["at"]) < b]
    print(w, "| app changes", len(app), dict(C.Counter(r.get("account") or "not recorded" for r in app)),
          "| points", {k: round(v) for k, v in sorted(pt.items())}, "total", round(sum(pt.values())),
          "| points per app change", round(sum(pt.values()) / len(app), 2) if app else "none merged",
          "| tries", len(inw), "come back later", sum(r.get("exit") == 75 for r in inw),
          "| median load", round(S.median(l15), 1) if l15 else "not read")
E
```

Each account's week is followed on its own and only a new high counts, so a reset inside a window adds nothing false.
The good week is `2026-12-07T00:00/2026-12-12T00:00`; the theme weeks are `2026-12-12T16:23/2026-12-19T16:23` and
`2026-12-19T16:23/2026-12-26T16:23`.

**G. App commits per day** (the day's date in ET, then its count):

```sh
TZ=America/New_York git log main --since=2026-12-07T00:00:00 --format=%cd --date=format-local:%m-%d -- pywidget ':!pywidget/docs' ':!pywidget/**/*.md' | sort | uniq -c
```

**S. Session costs by account.** The tool has a start date and no end date: run it for 2026-12-22 and for 2026-12-25 and
subtract. Without the three paths it reads this copy's empty folder and prints 0 sessions.

```sh
M=ops/runs
python3 tools/session_cost.py summary --by account --since 2026-12-22 --top 1 --runs $M --runs $M-archive --rows $M/session_cost.jsonl
```

It took 13 seconds alone for one day, and about 3 minutes for two days beside two other runs. Run it by itself. The security guard refused T-10730's run of this tool in main's folder on 12-21; the
form above, run from this copy, was not refused on 12-22. If it is refused, stop there and post A without costs, saying so.

**L. Main's week line.** Arguments: the reset, the line, any time early in that week.

```sh
python3 -I - 2026-12-27T02:00 97 <<'E'
import sys, datetime as dt, collections as C
sys.path.insert(0, "tools"); import pace_measure as p
reset, line = dt.datetime.fromisoformat(sys.argv[1]).replace(tzinfo=p.TZ), float(sys.argv[2]); root = p.records_root()
pts = sorted((t, x) for (who, r), v in p.cycles(p.readings(root))[0].items() if who == "main" and r == reset for t, x in v)
hit = next((t for t, x in pts if x >= line), None); high = max(pts, key=lambda q: q[1])
if not hit: print("never at", line, "| highest", high[1], "first read", p.ampm(high[0]), "| last read", p.ampm(pts[-1][0])); sys.exit()
end = min(reset, dt.datetime.now(p.TZ)); full = next((t for t, x in pts if x >= 100), end)
rows = [(p.parse(r["at"]), r) for r in p._jsonl(root + "/ops/metrics/merge.jsonl") if r.get("at")]
for name, stop in (("to 100% (or the reset)", full), ("to the reset", end)):
    m = [r for t, r in rows if hit <= t < stop and r.get("result") == "merged"]
    print("crossed", p.ampm(hit), name, p.ampm(stop), "| merges", len(m), "app", sum(bool(r.get("app")) for r in m),
          dict(C.Counter(r.get("account") or "not recorded" for r in m)))
tries = sorted(t for t, r in rows)
edge = [hit] + [t for t in tries if hit <= t < end] + [next((t for t in tries if t >= end), end)]
gap = max(zip(edge, edge[1:]), key=lambda g: g[1] - g[0])
print("longest stretch with no merge tried", round((gap[1] - gap[0]).total_seconds() / 3600, 1), "h from", p.ampm(gap[0]), "to", p.ampm(gap[1]))
E
```

Last week's figures: the same command with `2026-12-20T02:00 90`.

**F. App features finished.** Arguments: start and end, ET.

```sh
python3 -I - 2026-12-19T16:23 2026-12-26T16:23 <<'E'
import sys, json, subprocess, datetime as dt
sys.path.insert(0, "tools"); import pace_measure as p
git = lambda *a: subprocess.run(["git", *a], capture_output=True, text=True, check=True).stdout
def snap(w):
    h = git("rev-list", "-1", "--before=" + w + ":00-05:00", "main", "--", "ops/plans/features.json").strip()
    return {f["id"]: f for f in json.loads(git("show", h + ":ops/plans/features.json"))["features"]}
a, b = sys.argv[1:3]; A, B = snap(a), snap(b); ta, tb = (dt.datetime.fromisoformat(x).replace(tzinfo=p.TZ) for x in (a, b))
merged = {r.get("task") for r in p._jsonl(p.records_root() + "/ops/metrics/merge.jsonl")
          if r.get("result") == "merged" and r.get("app") and ta <= p.parse(r["at"]) < tb}
new = [f for i, f in B.items() if f["kind"] == "app" and f["status"] == "done" and A.get(i, {}).get("status") != "done"]
print("app features finished", len(new), "| with an app change merged in the window", sum(bool(merged & set(f["members"])) for f in new))
E
```

**T. Lines in hand per theme**, at the moment it runs: `python3 tools/dispatch.py themes`. No past moment can be read
later, so the post must give the time of the reading.

**D. Size of live copies on the SSD**, the latest reading that has one:

```sh
python3 -I -c 'import json; r=[json.loads(l) for l in open("ops/metrics/disk_makeup.jsonl")]; x=[q for q in r if "SANDISK" in str(q.get("drive")) and q["gb"].get("live_copies") is not None][-1]; print(x["at"], x["gb"]["live_copies"], "GB")'
```

### What they printed on 12-22: partial day, not for the post


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: What they printed on 12-22: partial day, not for the post, scrolls sideways" style="--tw:640px" markdown="1">

| Command | Result, 12:00 AM to about 9:50 PM ET 12-22 unless said |
|---|---|
| P | 16 app changes (main 6, a 5, b 5); 90 points (a 16, b 17, main 57); 5.62 points per app change; 57 "come back later" in 197 tries; median load 26 |
| G | 88 app commits |
| S | $2,040.38 at API rates (main $801.81, b $643.49, a $595.09), 54 sessions, 4 of them still open |
| L | never at 97%; highest 82%, first read 9:26 PM |
| P and F, theme week so far (from 4:23 PM 12-19) | 56 app changes; 43 app features done, 9 of them with an app change merged |
| T, 9:39 PM | 20 lines in hand: Builder abilities 9, unthemed 4, Tests 3, Phone widgets 2, Premades 1, Community sharing 1 |
| D | 24.58 GB at 10:00 AM |

</div>


12-21 is no part of the window (paused until 5:57 AM), and its 37 app changes for 32 points include work built earlier.
Points are spent while work is built and the merge comes later, so one day's ratio is noisy. Lead with the 3 days together.

## 4. Still to do

1. **From 3:00 AM ET 12-25:** run P, G and S for A. All three can also be read later; nothing is lost by waiting.
2. **As near 4:23 PM ET 12-26 as a session allows:** T and D for C. P and F can be read later.
3. **From 2:00 AM ET 12-27:** run L for B, then write the one post on #503 (`python3 tools/main_thread.py current`).
4. **The post also says whether a 3, b 3 and main 3 should change.** T-10730's rule: raise the number only while the
   merge turn sits empty and the Mac mini's load stays under 16. P gives both signs. Good week for comparison: 94 "come
   back later" in 667 tries, and daily median loads of 18.8 to 33.6. Main is **not at 3 today**: ops/dispatch.json says
   a 3, b 3, main 6 (0b7a620b24, Evan's word of 1:17 PM ET 12-15). Name the number in force before advising a change.
5. Then tick T-11216 with the comment's link.

**The board link does not cover the last hours.** T-11216 now needs T-10549, whose own week ends 8:30 PM ET 12-26. That is
5 and a half hours before main's reset. If T-10549 is ticked that evening, this line opens too early for B: do not post
before 2:00 AM ET 12-27. The line's Until is 12-31, so 4 days remain after the reset.
{% endraw %}

</div>
