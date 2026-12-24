---
layout: "default"
title: "ADR-013: The Home Screen planner&#x27;s screens: a pinned row, one screen of three parts, moves without a drag"
section: "documents"
description: "Drawing: documents/app/home-screen-layouts.md and .svg, made by documents/app/home_screen_layouts_svg.py, code-drawn, light and dark. Where the drawing and this record differ on what a person sees, the drawing is right\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/build-plan/decisions/' | relative_url }}">← Decisions</a><a href="{{ '/documents/amper/adr-013-home-screen-layouts.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Decision</span><span>Day 46 · Sun Dec 6</span><span><code>pywidget/docs/decisions/ADR-013-home-screen-layouts.md</code></span></div><h1>ADR-013: The Home Screen planner's screens: a pinned row, one screen of three parts, moves without a drag</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
- Status: proposed, 2026-12-06, Maren (T-7486), stage 1 of the Home Screen planner plan ([`ops/plans/home-screen-planner.md`](../company/home-screen-planner.html)). Not yet read by Idris, who builds it (T-7487 to T-7491); his read comes before T-7487. This record does not change the Builder's record or any milestone.
- Drawing: `documents/app/home-screen-layouts.md` and `.svg`, made by `documents/app/home_screen_layouts_svg.py`, code-drawn, light and dark. Where the drawing and this record differ on what a person sees, the drawing is right and this record is corrected.
- Asked by the Investors, on #325 (an Investor, 12-06): c7453458363 (2:07 AM ET) Q2 A, the planner sits below the Builder and Pages; c7453743699 (2:32 AM ET) Q1 A, in stages, and Q3 A, the wallpaper shortcut after a phone proof; c7453772040 (2:34 AM ET) Q1 A, apps start in a ranked guess by app type that the person corrects as Daily, Sometimes or Rarely, Q2 A, a "Home Screen" row pinned atop Projects with a small preview of the layout and presets on a Layouts <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> in the Gallery, its own feature and not a kind of project or a tab, Q3 A, widget-built pages last.
- Sits on: ADR-008 s7 (the canvas is the renderer's own display), s8 (saved samples, no network), s13 (every move without a drag, #300 A), s23.1 (the project page's three parts); `documents/app/gallery-get.md` (Get, Added, Open); findings [`ops/plans/T-7483-home-screen-planner-research.md`](../company/t-7483-home-screen-planner-research.html) s3 and s4; look: `creative/approved.md` items 9 and 10.
- Amended 2026-12-14 (Idris, T-8658) by the Investors' approve of the Gallery and designer plan on #524 (8:54 PM ET 12-13; the looks at 8:58 PM ET, c7685071727): section 1.6's row of buttons under the canvas (the four arrows, the Move menu, Swap with… and Replace with…) goes. A selected widget is edited the Builder's way ([`pywidget/docs/design/home-screen-designer.md`](home-screen-designer.html) section 5, frames 09 and 10): a ring and corner handles, a drag to move, a corner to resize, a double tap to open, a touch and hold for a menu of every move. 1.6's rule stays: every move still has a way without a drag (the menu, and each move as a VoiceOver action).
- Amended 2026-12-24 (Maren, T-12395) by Evan's answers on #633 (12:01 AM ET, c8021284755, and 12:12 AM ET, c8021567845). Layouts are a tab of their own and the row on Projects goes (1.1, 1.3); there is one page and no parts (1.2); Daily, Sometimes, Rarely and Suggest go (1.7); placing is a mode of the page (1.8); Get makes a new layout and replaces none (1.9), because a person keeps several, one of them Current. The new form and its build order are [`pywidget/docs/design/home-layouts-final.md`](home-layouts-final.html); until a step of it lands, the app is as section 1 says.

## 1. Decisions

1. **A row, not a project and not a tab.** The row is first on Projects, above the start buttons and Recent, and opens the Home Screen screen. Select leaves it alone; it cannot be deleted; "Start again" in its screen's menu clears the layout. *Why:* a layout draws on widgets from every project, so it sits above them (answer c7453772040 Q2); a person can't delete a feature; a fourth tab claims a pillar the planner hasn't earned (findings s4).
2. **One screen, three parts: Layout, Usage, Steps,** a three-way control under the title, any order. *Why:* each stage must be usable alone (c7453743699 Q1); one place to learn; it matches the project page's habit of one screen with ordered parts (ADR-008 s23.1). Before a layout exists the row reads "Plan My Home Screen" and opens a choice of a style or an empty layout.
3. **The row's picture is the first two pages as small phones,** a widget as a block in its own ground with two marks and no words, an app as an ink square, the dock along the bottom. *Why:* the Builder's display can't be read at that size, and a picture of blocks needs no run, so the row costs nothing to draw and cannot go stale: it redraws when the layout file does.
4. **The grid is data.** Columns, rows and the dock come from the measured table of each iPhone size (T-7492), not from a constant. Stage 1 is built first, so it starts with a default grid, four columns by six rows plus the dock (the drawing's), used until T-7492's table exists; the file records the grid it was made for. Widget cells are Small (2 by 2), Medium (4 by 2) and Large (4 by 4). *Why:* the findings could not find Apple's icon positions and said they must be measured and re-checked with each iOS; a layout file records what it was made for.
5. **Cells.** The display draws at real point size and is scaled to fit the phone frame, which is 281 px wide in the drawing (a 390 pt phone at 0.72). A widget cell is the Builder's display (`TreeView`, the cell's real point size, the theme in force, saved samples, no network; ADR-008 s7, s8). An app tile is a symbol (an SF Symbol), and a name the person types, drawn in the approved tokens only (the text token for the tile, the page token for its symbol): tile colours are limited to the approved tokens, and tiles differ by symbol and name, never by a new colour. Picking a kind (Chat, Mail, Camera and so on) fills in a starting symbol. Never another app's artwork or logo, never a badge. *Why:* the build brief's limit on trademarked marks (findings s3, R4); no store app can read other apps (findings s1); a tile holds a place and the real app stays on the Home Screen.
6. **Every move has a button.** Four arrows (one place), To page N, Swap with…, Add here…, Remove, and for a widget Smaller and Larger. A move onto an occupied place swaps the two and never covers one; a widget moves only where it fits, otherwise its arrow is dimmed and VoiceOver says why. Each cell is one VoiceOver element in reading order (page, row, place) with these as its actions; the tests drive the layout through them. A drag, when built (T-7488), snaps to cells and ends in the same moves. *Why:* #300 A and ADR-008 s13; a swap never loses a cell, and a covered cell would be silent data loss.
7. **Usage is asked, not read.** Every app in the layout is a row with Daily, Sometimes or Rarely. It starts as a guess ranked by kind, the kinds most likely to get the most screen time first (c7453772040 Q1); the first third start Daily and the next third Sometimes (a starting rule, T-7489 sets the real one). The guess shows in grey and a person's own choice in red, and a guess never overwrites a choice. Nothing is read from the phone or from other apps. At large text sizes the three-way control stacks, one choice under another, so no word is cut. *Why:* Screen Time is closed to pywidget by Apple's licence (findings s2); the person must be able to tell what is theirs. The ranking has no usage data behind it, so no store or app text calls it "your most used apps".
8. **Steps are one list.** Numbered moves with "n of m steps done"; one open at a time, with a small picture ringing the place, Mark done, and Show on layout; widget steps tick themselves from the app's own placed widgets (kind and size, not position), an app move is marked by hand. The line under the list says only the person can move icons. A new empty page is built first and old pages are hidden last, so nothing is lost. *Why:* iOS lets no app read or rearrange the Home Screen, and App Review 2.3.1 and 2.5.8 mean no text may say otherwise (plan, Risks); the new-page-first order is findings s3's.
9. **The Layouts shelf is a premade's card.** A shelf beside Widgets with a Layouts chip and "See all"; a card is two small phones, the name, the counts and Get; after Get it reads Added with Open, as `gallery-get.md` has it. Get makes the layout the person's Home Screen layout; if one exists it asks "Replace your Home Screen layout?" and keeps the old one as "Before" for one Undo. A shelf layout uses only free premades, and any it names that the person lacks are added once, never twice (the Get rule). *Why:* the Investors' answer asks for the shelf with Get "as premades are today"; a replace without a way back is data loss; free-only avoids a layout with holes where Pro premades would be.
10. **Look.** The Swiss default look and Studio's black and greys in dark (approved item 10), the accent for "Next", the chosen cell and a person's own choice; Paper for widget cells, as the Builder draws them. No new interface colour. Tiles use no colour beyond the approved tokens (section 1.5).

## 2. Options not taken

- **A fourth tab** (the findings' alternative): the Investors chose a row.
- **A Layout as a kind of project** (the findings' recommendation): the Investors chose "its own feature, not a kind of project" (Q2 A), so a layout is not copied, shared or listed as a project in this stage; a later question if people want to share one.
- **Three screens in a stack** (pick, then usage, then steps): a first run needs an order but a return visit needs any part; the three-part control serves both, with the first run opening on a style choice.
- **Live text in the row's picture:** unreadable at its size and a run per row.

## 3. Open, for the Investors or the <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span>

1. **Tile colours (settled).** Colours beyond the approved tokens would be new creative identity and need the Investors' approve, so tile colours are limited to the approved tokens: every tile is drawn in the text token with its symbol in the page token, and tiles differ by symbol and name only. If the Investors later approve a tile palette, sections 1.5 and 1.10 and the drawing change.
2. **Get replaces the current layout,** with Undo. The other reading is to keep several layouts and switch, which is stage 4's idea (widget-built pages); one current layout is enough for stage 1.
3. **The ranked guess's order and cut points** are T-7489's; the drawing shows an example only.

## 4. What the build lines read from this


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 4. What the build lines read from this, scrolls sideways" style="--tw:404px" markdown="1">

| Line | Reads |
|---|---|
| T-7487 | 1.4, 1.5: the file holds pages, grid size, cells, tiles (kind, symbol, name) and usage; "Before" is kept with it |
| T-7488 | 1.5, 1.6: the grid, the cells, every move and its VoiceOver action |
| T-7489 | 1.7, 1.9: the guess, the correction, Suggest a layout, Swap |
| T-7490 | 1.8: the list and its picture |
| T-7491 | 1.1, 1.3, 1.9: the row, its picture, the shelf and Get |

</div>


## 5. What would make this fail

- A person reads the row's picture as a promise that PyWidget will move their icons: the words on Steps and the store text must say they do not (1.8).
- The measured icon grid is wrong for a phone, so the layout looks right and the real Home Screen does not match: T-7492's table is checked with each iOS (findings s3).
- A tile fails on a person's custom theme: the text and page tokens are checked in the drawing for the two appearances only, so a custom theme (ADR-008 s14) needs its own check before it ships.
{% endraw %}

</div>
