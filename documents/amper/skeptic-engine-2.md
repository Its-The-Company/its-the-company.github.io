---
layout: "default"
title: "Skeptic&#x27;s read: the engineering"
section: "documents"
description: "Pernille, 12-24. The plan&#x27;s shape holds. Its first version is smaller than it says, and some promises break as written."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/skeptic-engine-2.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/pages-any/skeptic-engine.md</code></span></div><h1>Skeptic's read: the engineering</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 12-24. The plan's shape holds. Its first version is smaller than it says, and some promises break as written.

I wrote [how a Page runs](how-a-page-runs.html), which row 3 builds, so I'm no outsider on finding 3. This is reading and counting; I ran no app. Code paths are under `pywidget/ios/App/`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" data-n="1" style="--tw:1101px" markdown="1">

| # | The plan says | What is true | How serious | Change |
|---|---|---|---|---|
| 1 | Row 4: a Page made only from layers | Layers on a Page can't get data: it's refused outside a widget or preview run (`../Shared/Bridge/PyBridge.swift:767`). The 12-23 plan's first step had data and a height (`pages-plan.md:146`); no row here does. Screen 1 shows a value, a chart and a list. | Must fix | A new row before 4, at least M. Done when those three draw from data. |
| 2 | 14 whole Pages after row 9, 48 after row 15 | The count ignores needs: screens (2, 6, 8, 38, 39, 55), a swipe (1), and things no row names: marking a PDF (11), falling (16), a game pad (22), pinch (42, 58). Rerun with those: **9 and 43.** | Must fix | Correct the count or add the parts. Move Screens with Back before row 7. |
| 3 | Row 3: "A tap doesn't start the file again; a clock ticks" | That passes with the hard parts broken. The reset between runs undoes the environment, recursion limit, time limits and logging a file set at its top (`Runtime/_pywidget_runtime/runner.py:1002-1064`). Today each tap sets them again. | Must fix | Between two taps, run a widget, a Builder test and a Page with a same-named module: variable and settings remain. A stopped endless loop leaves the next tap working. Low memory drops the file, keeps `state`. |
| 4 | A clock ticks beside widgets | Every Page run stops a saved widget's redraw (`Pages/ProjectPage.swift:323`), which starts over (`Bridge/WidgetWriter.swift:525-565`). At ten ticks a second it may never finish. By reading, not seen. | Must fix | Ticks never stop redraws. Test: a widget saved while a Page ticks finishes. |
| 5 | Row 2: shown from a copy | A copy still reaches the real Documents and shared folders (`Runtime/pywidget/files.py:80, 90`). [`testing-a-page.md`](testing-a-page.html) has tasks for these and for notifications; the 15 rows dropped them. | Must fix | Put both in row 2 and its Done when. |
| 6 | "As it was left" survives renamed, changed and removed fields | `state` is a free dictionary (`pywidget/python/pywidget_ui/__init__.py:3861`), so the rules fit only fields made in the Builder. Old state can fail in new code at every opening, and Start Again loses what was typed. | Must fix | A version on a Page, with an optional upgrade function; an undo for Start Again. Row 8 tests changed code, iOS ending the app mid-function, state too large, two iPad windows. |
| 7 | "A typed word reaches Python" | A run's answer replaces all of `state` (`ProjectPage.swift:266`), losing words typed meanwhile. | Should fix | Row 6: type during a two-second function; nothing is lost. |
| 8 | Rows 6, 11 and 13 are one L each | Row 11 is three M and two S in [`free-area.md`](free-area.html), and names no Builder file, though screens 4 and 5 need one. Row 13 is four features, four permissions. | Should fix | Split 11 in three, 13 in four, 6 in two. |
| 9 | The "After" column | Row 5 needs 6 (a text field) and 9 (the strip). Row 9's "As I left it" needs 8. Row 15 needs the bridge: a Page's tree stops at 512 KiB. Row 4 doesn't need 3 (judgement). | Should fix | Correct these. |
| 10 | PyWidget moves things | Places live in Swift, not `state`, so closing the app loses the game. A bump waits for Python, so a brick can be hit twice. A tall area traps scrolling. Judgement. | Should fix | PyWidget removes the brick, then tells Python. Save places. Leave a margin. |
| 11 | "Same place, same words" after an edit | True for `state` only: variables clear and the file's top runs again, web requests included. | Small | Say so on screen. |
| 12 | Stop is in Test | A Page in use has none. | Small | Show Stop after one second. |

</div>


## What I'd build differently

The same shape in another order. First the state rules (version, merging, size) and data for layers, because later rows stand on them. Then the loaded file, with ticks on a light path that never touches widgets. Then the Builder, with Back in the first version. Then the free area, as three rows. Keep today's way, starting the file at each tap, as the fallback when memory is low.

## Tried to break and couldn't

- The Builder runs the real project: true (`Builder/BuilderScriptPart.swift:116, 372`).
- A tap starts the file again: true (`runner.py:1473, 1602, 1772`).
- Same-named modules in two projects: each reset clears them (`runner.py:1019-1022`), by reading.
- Pictures and saved values don't reach a Page: true, by reading.
- The count script prints the plan's figures.

## Not checked

- Anything on an iPhone or Simulator: speed, memory, keyboard focus, finding 4.
- [`one-or-two.md`](one-or-two.html)'s counts, and Apple's pages.
{% endraw %}

</div>
