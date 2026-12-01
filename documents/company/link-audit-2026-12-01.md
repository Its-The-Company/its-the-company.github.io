---
layout: "default"
title: "Link audit of the open app lines, 2026-12-01 (T-6655)"
section: "documents"
description: "Odalys, for Investor an Investor #325 c7314172068 (9:23 AM ET 12-01): &quot;I want to remove all arbitrary links to preserve an effective, simplified dependency flow.&quot;"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/link-audit-2026-12-01.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 41 · Tue Dec 1</span><span><code>ops/plans/link-audit-2026-12-01.md</code></span></div><h1>Link audit of the open app lines, 2026-12-01 (T-6655)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, for Investor an Investor #325 c7314172068 (9:23 AM ET 12-01): "I want to remove all arbitrary links to
preserve an effective, simplified dependency flow."

## What "needs" means

`needs T-X` in a line's Links field is strict: the dispatcher does not start the line while T-X is an open line
(tools/board_links.py held_by). A wait written in a line's own words (after, once, until, needs, waits on T-X,
before the first ` -- ` note) holds it the same way (tools/can_start.py named, read by tools/dispatch.py). So no
task marked "Needs T-X" starts before T-X is off the board. A note after ` -- ` never holds anything.

## Method

Read from main's ops/board.md at about 9:25 AM ET: every open line of kind build, fix, test, release, ios, and measure
when it is app work (T-5949, the second Mac's effect on merges, is process work and was left out). 64 app lines
carry a needs entry or a text wait; their waits were read with board_links.py show and can_start's rule.
A wait is real when (a) the line builds on code or a file the other task makes and that is not on main yet,
(b) a <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> or design record sets the order, or (c) an Investor gate holds it (an iPhone test, an upload).
The 11-30 ruling (an Investor #325 c7296191229, "a step names the exact task it waits for") makes a need on a
whole feature umbrella arbitrary: it holds the line on every open step of that feature.
Changes were made only with tools/board_tick.py links and note.

## Counts


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Counts, scrolls sideways" style="--tw:596px" markdown="1">

| Verdict | Entries |
|---|---|
| Kept: real wait on an open line | 33 |
| Converted: a real text wait made a needs link | 1 |
| Narrowed: a feature-umbrella need replaced by the exact step | 4 (on 4 lines) |
| Removed: arbitrary | 6 (on 3 lines) |
| Voided by note | 0 (one note restates a wait, T-5663) |
| Left alone: names a closed task, holds nothing | 32 needs entries, 16 text waits |

</div>


Live waits on open app lines went from 44 to 39.

## Changes


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Changes, scrolls sideways" style="--tw:811px" markdown="1">

| ID | Link | Verdict | Reason |
|---|---|---|---|
| T-5659 | needs T-4556 | removed | Its own text: the test widget "uses the buttons work as each step lands and shows 'not here: not built yet'" until then; it never needed the step to start. |
| T-5659 | needs T-4552 | removed | Same: the tap routing row shows "not built yet" until T-4552 lands. |
| T-5659 | needs T-0678 | removed | Same: the refresh button row shows "not built yet" until T-0678 lands. |
| T-5659 | needs T-4557 | removed | Same: the When tapped row shows "not built yet" until T-4557 lands. T-5657 (closed, the test widget set it builds on) stays. |
| T-6084 | needs T-4476 | removed | Feature-level need (ruling 11-30). Foundations' four open steps (T-5911, T-5912, T-4552, T-4557) are built and wait only on the Investors' build 10 iPhone test, #412, which tests them, not T-6084. |
| T-4673 | needs T-4672 | removed | T-4672 is an umbrella of seven other premades. T-4673 builds on its spec, ops/plans/T-4672-showcase-premades.md s4 "Time of day", already on main. |
| T-5434 | needs T-4478 -> needs T-4556, T-6084 | narrowed | Feature-level need (ruling 11-30). The exact steps it builds on: widget buttons (its Next Episode button) and the settings screen made a Page. |
| T-5664 | needs T-4478 -> needs T-6084 | narrowed | Feature-level need (ruling 11-30). Its settings Page builds on T-6084. Open question below: no open step builds the full-screen Page with Ask and Loop. |
| T-5663 | needs T-4477 -> needs T-6641 | narrowed | Feature-level need (ruling 11-30). The Builder's umbrella line puts ADR-008 (T-6641) before any Builder code (design record order). Noted on the line, since its words say "when T-4477's first block step has landed". |
| T-5830 | needs T-4477 -> needs T-6641 | narrowed | Same: the Animation block is Builder code, after ADR-008. Its need on T-5640 (measured limits) stays. |
| T-1882 | text "after T-1862 ..., part (1) with B5/T-0678" -> needs T-0678 | converted | Real (a): part (1) changes how B5, T-0678's in-widget refresh, sets forcedFetchOK. T-1862 and T-1863 are closed. |

</div>


## Kept


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Kept, scrolls sideways" style="--tw:854px" markdown="1">

| ID | Link | Kind | Reason |
|---|---|---|---|
| T-4202 | needs T-3401 | a | "Lands only with T-3401": stripping OpenSSL needs the Swift net.request. |
| T-4203 | needs T-3401 | a | The device test goes through T-3401's net.request. |
| T-3399 | needs T-4202 | a, b | ADR-009: the encryption key changes only in the build that drops OpenSSL. |
| T-4281 | needs T-4280 (also in its words) | a | Shows the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> choice T-4280 makes. |
| T-4536 | needs T-2943 (also in its words) | c | Asks the Investors to install the gate build T-2943 uploads. |
| T-5820 | needs T-2943 | c | App Store Connect's check of that same upload. |
| T-5522 | needs T-4282 | c | Its phone tap rides T-4282's TestFlight session (Ines, T-0680 fold, 12-01). |
| T-4468 | needs T-5050 | c | Only the iPhone check is left; its card posts with T-5050's Developer mode upload. |
| T-0044 | needs T-5462 | a, c | The device run of the web view spike. |
| T-1011 | needs T-6240 | b | Maren's decision sets the Toggle track bar the test asserts. |
| T-5912 | needs T-5911 | b | ADR-012 s12: step 2 after step 1b. |
| T-6108 | needs T-6084 | a | Pro premades are got and set on the Page T-6084 makes. |
| T-4559 | needs T-4556 | a, c | Times the buttons T-4556 draws, on an Investor phone. |
| T-4705 | needs T-4556 | b | ADR-011 s13: after steps 4, 5, 6a and 6. |
| T-4706, T-4711 | needs T-4556 | a | Buttons whose Python runs in the widget. |
| T-4712 | needs T-4673, T-4556 | a | Buttons on Day phases, the premade T-4673 makes. |
| T-4704 | needs T-4673 | a | Fields for Day phases; stop search depends on T-4673's terms row. |
| T-4904, T-4905 | needs T-4835 (T-4904 also in its words) | a | Fix T-4835's code, 70d106726b, not on main. |
| T-6458 | needs T-5481 | a | Reuses T-5481's check, 19412f2ff2, not on main. |
| T-6459 | needs T-5481, T-5273 | a | Reviews code from both, 224038e108 and 7757bd3dc3, not on main. |
| T-6032 | needs T-4588 | a | Leftovers in T-4588's code, not on main. |
| T-6091 | needs T-6076 | a | The rest of T-6076's partial ab2a1e218b, not on main. |
| T-6591 | needs T-6506 | a | The rest of T-6506. |
| T-6323 | needs T-6081 | a | Uses T-6081's Test and Preview. |
| T-5829 | needs T-5640 | a | Draws with T-5640's mask view, <span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span> at its measured limits. |
| T-5662 | needs T-5640 | a | Ships T-5640's timer-method widgets as one test widget. |
| T-6557 | needs T-6572 | a | Every store archive stops until T-6572 approves the Pro card's words. |
| T-5978 | needs T-3107 | b, c (unsure) | The launcher design record (editor.md s11c) holds this tap move for #192's release step; T-3107 reads the TestFlight build that replaced #192's session. Its text does not name the tap-flash check the release step waits on: open question below. |

</div>


## Left alone

32 needs entries and 16 text waits on 32 app lines name a task that is already closed. They hold nothing
(board_links.py show: "may start" for each), so they were left as the record of what each line was built on.

## Open questions for Ines

- T-4478 (Pages) has no open step that builds the full-screen Page that answers taps, nor the Ask and Loop
  prompts T-5664 tests. The full-screen Page is T-4478's own Done when. Until a step for it is added and linked
  to T-5664, T-5664 can start with only its settings Page.
- T-5663: no Builder block step is on the board. The first one added should be linked to it.
- T-5978: whether the launcher release step's tap-flash check lives on T-3107 or needs its own line.
- T-1882's new link does not hold by itself in board_links.py: held_by counts T-0678 as an umbrella with all
  its pieces merged (lines "part of T-0678" are ticked in the archive) even though T-0678 is an open P0 line. The
  wait in T-1882's words still holds it through tools/can_start.py. A fix belongs in tools/, outside this task.
{% endraw %}

</div>
