---
layout: "default"
title: "Group tasks dissolved"
section: "documents"
description: "On December 30 the board had 771 open lines. 412 of them were part of another line, and 18 lines had others under them. Nine of the 18 were only a group. One more, T-13268, was finished and stayed open only as a parent\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/umbrellas-dissolved.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 70 · Wed Dec 30</span><span><code>ops/plans/umbrellas-dissolved.md</code></span></div><h1>Group tasks dissolved</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines, 2026-12-30, for T-14815 (an Investor, #688, the night of December 30). Read from the board, the code on main, the
hand-over files and the test records in the first two hours after midnight ET. No app build, Simulator or test was run for it.
The board changes it describes are made after this page lands, so for a short while the board may still show the old links.

## The rule

- An area of work is a name in a list (`ops/plans/features.json`). It is never a task that others are part of or wait for.
- A task waits only for a task that is still open, and that task holds the exact change it needs.
- What a group still owed, and none of its tasks held, is a task of its own now.

## What was dissolved

On December 30 the board had 771 open lines. 412 of them were part of another line, and 18 lines had others under them. Nine of
the 18 were only a group. One more, T-13268, was finished and stayed open only as a parent. The other eight are real tasks:
they stay open, and nothing is part of them any more.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What was dissolved, scrolls sideways" data-n="2" style="--tw:856px" markdown="1">

| Group | Open tasks in it | Area it stays under | Where the work it still owed is |
|---|---|---|---|
| T-4477 People build a widget from blocks without code | 298 | F-16 | T-12333 builds, places and taps a widget on the company iPhone for each new build. T-13894 holds the Builder's finish line. |
| T-12888 Keep keys in one place | 29 | F-7 | T-12903 tries it on the test iPhone and turns it on; T-12902 writes its page. |
| T-4192 Python in the app: smaller bundle, installable packages | 26 | F-13 | T-6557 states the download size on the store page. The rest was proven by November 30. |
| T-5836 Fix the MacBook test jobs that keep failing | 15 | F-281 | Nothing. Each cause has had its own task since December 22. |
| T-4193 TestFlight builds and the App Store page are ready | 12 | F-14 | **New task:** settle every open mark on the App Store page. |
| T-13548 Build the new Gallery as one owned piece | 9 | F-882 | **New task:** open the new Gallery in the App Store build. |
| T-4186 The editor completes code, shows errors and previews | 8 | F-7 | All of it is in the app. I found no set of pictures of it; T-0556 takes them. |
| T-13369 Give every widget and Page its place on Home | 7 | F-865 | T-13379 checks it all and turns it on. |
| T-4478 A project shows a full-screen Page that answers taps | 4 | F-17 | T-7335 sees a Page open from a tap and from Shortcuts. Held on #610, as its tasks are. |

</div>


F-7 is the code editor's name. Keys has no name of its own in the list yet, and should get one.

T-13268 (bring in Jeremy's study of sharing) met its "Done when" on December 26.

**Two of these close later than the rest.** T-13548 closes once the Gallery session that works from it has ended and its
switch is off. T-5836 closes once our tools stop making such a group by themselves (T-14818); until then the next failed job
would open it again. If the board still shows either one as open, that is why.

VoiceOver was in the "Done when" of T-4477. It has no new task on purpose: accessibility work waits until closer to launch (#688).

## Tasks that had others under them and stay

T-13225, T-12731, T-7551, T-7149, T-7274, T-13352, T-5964 and T-4282 each have work and a "Done when" of their own. The board
held each of them until the tasks under it were done, which was often wrong. Read one by one:

- **T-4282** really needs T-10616: its reading rests on the sizes measured on the company iPhone.
- **T-13352** really needs T-14556: the report uses its two figures.
- **T-7149** was held by T-8205, and it is the other way round: T-8205 adds to a page that T-7149 makes.
- **T-13225** has seven finished widgets that never reached main. They are a **new task**, and T-13225, T-14519 and T-14520
  wait for that one.
- T-12731, T-7551, T-7274 and T-5964 wait for none of theirs.

## The Builder (T-13894)

It is an ordinary task, not a group, and it stays open until any conceivable widget can be built by hand, in Python layers or
with AI, and its Layers are easy to use. Eight tasks waited for all of it. This is what each of them really waits for:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The Builder (T-13894), scrolls sideways" style="--tw:594px" markdown="1">

| Task | It waits for |
|---|---|
| T-9934, T-11805, T-11480, T-11482, T-12927 | nothing |
| T-12796 | T-12794 |
| T-12819 | T-9934, T-12794 |
| T-12060 | T-14723, and it stays on hold (#721) |

</div>


## What no longer stops a task

422 waits, on 301 lines, pointed at tasks that were already closed. They stopped nothing, but they made the list wrong, so they go.
By their closing notes, nearly all of those tasks were built; T-6084 was closed without being built, and T-5664 no longer needs it.

## What the tools must do (T-14818)

The board refuses a task that is part of another, and a wait for a closed task. A daily check removes a wait when its task
merges. Our tools first stop writing such links themselves.
{% endraw %}

</div>
