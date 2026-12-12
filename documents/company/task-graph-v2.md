---
layout: "default"
title: "The Tasks as a Graph page, drawn as a real graph (mock-up)"
section: "documents"
description: "T-8281, Maren. Asked by an Investor on #503 (c7642775343, 9:51 PM ET 12-11): &quot;Ready to start tasks are on the top, and their dependencies are linked below as a true connected graph; each labeled based on the session\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/task-graph-v2.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/task-graph-v2.md</code></span></div><h1>The Tasks as a Graph page, drawn as a real graph (mock-up)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-8281, Maren. Asked by an Investor on #503 (c7642775343, 9:51 PM ET 12-11): "Ready to start tasks are on the top, and their
dependencies are linked below as a true connected graph; each labeled based on the session working on it, and
color-coded based on if its blocked, building, merging, held due to a conflict, etc." And: several sessions on one
feature should show apart. "Make a mock-up now, but no need to implement immediately." Nothing is built.

Drawn from the records at 10:09 PM ET 12-11 (snapshot: `task-graph-v2/data.json`), by `task-graph-v2/draw.py`
(code-drawn SVG, system fonts, no generated images; `--from data.json` redraws it without reading any record).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:545px" markdown="1">

| Frame | File |
|---|---|
| Desktop, 1280 px, the default view | `task-graph-v2/desktop.svg` / `.png` |
| Desktop, the Held view | `task-graph-v2/desktop-held.svg` / `.png` |
| Phone, 390 px | `task-graph-v2/phone.svg` / `.png` |
| Phone, a task opened | `task-graph-v2/phone-task.svg` / `.png` |
| Key | `task-graph-v2/legend.svg` / `.png` |

</div>


## The layout
- **Rows by depth.** Row 1 is every task that waits on no open task, so the ready, in-hand and held tasks are on top. A
  task sits one row below the lowest task it needs. Today the deepest chain is seven rows (a task that waits on a task
  that waits on ... six times).
- **Edges.** One per "needs" on the board: a dot on the task that is needed, an arrow into the task that waits. Today 77
  edges join 99 tasks in 28 groups. Three "needs" name an open task that is not an app task; they are not drawn. A
  finished task is not drawn and its edges go with it.
- **Groups side by side.** Each group (tasks joined by edges) is its own block with a head: in hand, ready, held for
  files, held, then the feature and its size. Groups with a session on them come first, then the larger ready ones.
  Inside a group the tasks are ordered by a few crossing sweeps so edges cross as little as they can.
- **Not every task is a card.** 248 app tasks are open; 149 have no edge either way. Drawing them would bury the 99
  that are linked, so they are one count by state under the graph, opened one list a feature. The three of them that a
  session is on are the cards in Sessions.
- **A view, and a map.** The graph is wider than a screen (28 groups), so the page shows a view and a map of the whole
  thing at the top right: one square a task, in its state, with the outline on the part in view. The chips choose the
  view (Ready first, In hand, Held, one feature, All linked). On a phone the sessions swipe and the groups stack one
  under another; a group two cards wide or less is drawn as cards (tonight's in-hand group), a wider one as a small
  picture of its shape with its counts and "Open", which opens it in its own view.
- **Counts.** One bar of all 248 open app tasks by state, with the numbers.

## Session labels
- A label is the account the session runs in, then the worker: **Main · Maren**, **Main · Pernille**. The live page's
  account colours are kept (Main blue, Evan's plum, Jeremy's teal). Two sessions on one feature, as the Builder (T-4477)
  has tonight, carry two labels, so they show apart.
- The label is on the card of the task the session is on and in a Sessions strip above the graph, one card a session. The
  strip counts the working entries in main's in-hand record (7 tonight; dispatch.json gives main 3 slots, so the
  record holds sessions past them, and the page says only what the record holds); it also holds sessions on work that is not an app task (T-8278, T-8281, T-8282 tonight), drawn plain. Evan's and
  Jeremy's accounts have no session running: the strip says so.
- **What the live page gets wrong, and this mock-up does not.** Main's in-hand record has one entry a feature and no task
  field, and the live page gives every open step of a feature in hand the feature's first session. Tonight that shows
  T-8025, T-8031, T-8257 (Idris's own entries) and every other T-4477 step as "Main 1". Here a task takes its own entry's
  session when it is the key (T-8025, T-8257), a shared feature's session is given the first open task its note names
  (T-7808 Maren, T-8033 Pernille), and every other step of an in-hand feature is Ready or Blocked like any task. Only
  those four are green. Building this needs the record to carry the task each session holds (a field written when a
  session takes a line), not a guess from the note.

## The states and their colours
Colours are the live page's own light set (Swiss ground, ink, greys and red; its green and yellow): no new colour, one
face. Green, yellow and red for these states are Evan's own, from his answers on #325 (ops/plans/task-graph.md). Colour is never the only sign: every card has its state in words, and a bar and a border that differ.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The states and their colours, scrolls sideways" style="--tw:830px" markdown="1">

| State | Look | Means |
|---|---|---|
| Ready | white, black bar | waits on no open task, no files held |
| Blocked | grey, dashed border | waits on an open task (named, or a count) |
| Building / Review / Merging | green, three-step foot (1, 2, 3 filled) | a session is on it, and where |
| Held for files | yellow, hatched bar | another task in hand holds the files; names it |
| Held | red bar, red words | held for an Investor issue (#N), for the Investors, or set aside |

</div>


Review has no task tonight, so the key draws it from an example, marked EXAMPLE. Dark mode takes the live page's dark
values and is not drawn here.

## Checks
- Contrast: every text is checked against the fill it is drawn on, in `draw.py`, which exits 1 under 4.5:1. 21 pairs;
  the lowest is 5.34:1. The table is `task-graph-v2/contrast.md`.
- Nothing wider than its box: `draw.py` also flags a word wider than its card. None today.
- Public: only IDs, short titles, state words, issue numbers and session labels. No note text, no copy path.
- Drawn at 1280 and 390 px; each frame was looked at for cut-off words and overlapping cards.

## Questions for Evan
1. **Session label: the worker's name, or a number?** I drew "Main · Maren", so two sessions on one feature show apart by
   name. Your 11-30 note said by account session, not by worker ("Main 1"); numbers hide who it is but need no worker
   name on a public page. A: names (drawn). B: "Main 1", "Main 2".
2. **The 149 tasks with no links.** A: one count by state, opened one list a feature (drawn). B: a wide Ready band of
   cards above the graph, with every one of them.
3. **On a phone.** A: groups stacked one under another, you scroll; a wide group is a small picture that opens (drawn).
   B: the one desktop canvas, panned with a finger, the map in a corner.
{% endraw %}

</div>
