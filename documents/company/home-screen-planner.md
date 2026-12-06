---
layout: "default"
title: "Home Screen planner: plan (T-7483)"
section: "documents"
description: "Help people lay out their whole Home Screen, not just build one widget: preset layout styles, a live preview true to the widgets, swaps, suggestions and several pages. The promise is &quot;see your Home Screen finished\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/home-screen-planner.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/home-screen-planner.md</code></span></div><h1>Home Screen planner: plan (T-7483)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Investor an Investor, Plan mode on #325: the idea at 1:55 AM ET 12-06 (c7453316915), the questions at 1:59 AM
(c7453353147), the answers at 2:07 AM (c7453458363); Wrenna's findings (T-7483,
ops/plans/T-7483-home-screen-planner-research.md); the follow-up questions at 2:24 AM (c7453653820), his answers at
2:32 AM (c7453743699); the last questions at 2:33 AM (c7453756112), his answers at 2:34 AM (c7453772040).

## The goal
Help people lay out their whole Home Screen, not just build one widget: preset layout styles, a live preview true to
the widgets, swaps, suggestions and several pages. The promise is "see your Home Screen finished before you move
anything", then the fewest possible moves. Reluctance to rearrange a Home Screen keeps people from widget apps, so this
can draw in people who would never look for a widget builder.

## What the answers decided
- **In 1.0, below the Builder and Pages in priority** (2:07 AM, Q2 A). Every build line is P3 until the Investors move it.
- **In stages** (2:32 AM, Q1 A): the preview with a step list first, then guide pictures and the shortcut, then
  widget-built pages. Each stage is usable on its own.
- **App usage** (2:34 AM, Q1 A): apps start in a ranked guess by app type (the kinds most likely to get the most
  screen time first), and the person corrects it (Daily, Sometimes, Rarely). Counting app opens through a Shortcuts
  automation is researched and phone-tested as a later stage. Screen Time is closed to pywidget by Apple's license
  (findings section 2), and no other app's activity is ever read.
- **Wallpaper shortcut: yes** (2:32 AM, Q3 A): a shortcut the person adds once sets each guide page, then puts their
  own wallpaper back. It needs a proof on an Investor's iPhone on iOS 27 first; if it fails, the hand-set guide
  pictures stand.
- **Where it lives** (2:34 AM, Q2 A): a "Home Screen" row pinned at the top of Projects with a small preview of the
  layout; preset layouts also on a Layouts <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> in the Gallery. Its own feature, not a kind of project and not a tab:
  a layout draws on widgets from every project, so it sits above them.
- **Widget-built pages: yes, as the last stage** (2:34 AM, Q3 A): a page of one to three large pywidget widgets whose
  tiles open the person's apps, so pywidget can rewrite and switch the whole page. Symbols, not real icons; no badges.

## Steps (board lines)
0. **T-7485** (Idris, P2): check Wrenna's estimates against the code, and correct the sums below.
1. **Stage 1, the planner core** (findings approach A, 4.0 slot weeks, 2.5 to 7, unchecked):
   - **T-7486** (Maren): draw the Home Screen row, the layout editor, the usage step, the step list and the Layouts
     shelf; the design record and the docs page.
   - **T-7487** (Idris): the layout file and its strict reader.
   - **T-7488** (Idris): the phone-shaped grid with the Builder's display, snap and several pages.
   - **T-7489** (Idris): preset styles, the ranked guess by app type and its correction, swaps.
   - **T-7490** (Idris): the step-by-step list; widget steps tick themselves.
   - **T-7491** (Idris): the row atop Projects and the Gallery's Layouts shelf.
2. **Stage 2, guides** (B and C, +1.5, 1.0 to 3.5):
   - **T-7492** (Idris): a guide picture for each page, matched to each iPhone's icon grid.
   - **T-7493** (Idris): the phone proof, then the guide set by a shortcut and the wallpaper put back.
3. **Stage 3, real usage counts:** **T-7494** (Wrenna): study and phone-test counting app opens with a Shortcuts
   automation, with an estimate for using the counts.
4. **Stage 4, the last:** **T-7495** (Idris): Home Screen pages built from pywidget widgets, switched from the app or
   by Focus. Needs the launcher widgets (T-4185) and their direct-launch phone test.

Sums from the findings, before T-7485's check: stages 1 and 2 about 5.5 slot weeks (3.5 to 10.5); with stage 4 about
7.5 (4.75 to 14.5); stage 3's estimate comes from T-7494. No dates: the Investors are not targeting one, and the slot
work starts when the Builder and Pages free it; Maren's drawings and T-7485 can start sooner.

## Risks
- iOS lets no app read or rearrange the Home Screen; the person always places icons by hand. Store text must never
  say otherwise (App Review 2.3.1, 2.5.8).
- The wallpaper actions and the new-page-then-hide flow are unproven on iOS 27 (T-7493's proof).
- The icon grid positions per iPhone size are measured, not documented, and must be re-checked with each iOS.
- The estimates are unchecked by an engineer until T-7485.

## Left out
- Screen Time, Family Controls, configuration profiles, private APIs, and other apps' real icons or artwork.
- The App Privacy Report import (findings approach E).
- A tab of its own; the planner can earn one later if people use it.
{% endraw %}

</div>
