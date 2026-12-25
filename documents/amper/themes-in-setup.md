---
layout: "default"
title: "Themes as a setting in Setup (T-12772)"
section: "documents"
description: "Replaced by palettes-in-setup.md (T-12793) after Evan&#x27;s words of 12:31 and 12:39 PM ET, 12-24. Nothing here is to be built."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/themes-in-setup.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/themes-in-setup.md</code></span></div><h1>Themes as a setting in Setup (T-12772)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Replaced by [palettes-in-setup.md](palettes-in-setup.html) (T-12793) after Evan's words of 12:31 PM and 12:39 PM ET, 12-24. Nothing here is to be built.**

Maren, 2026-12-24. Asked by Evan (an Investor, #633 c8034978580, 8:47 AM ET 12-24): "We are considering reworking themes soon
(moving them to a configurable setting in a widget's Setup)". A plan. Nothing here is built.

## What we recommend, and why

**Make Theme the first setting of every widget, and apply it when the widget is drawn, not when it is made.**

- **In Setup**, the first row is Theme. It opens a page of themes under the widget, and a tap dresses the widget above.
- **On the Home Screen**, Edit Widget gets the same row, so two copies of one widget can wear two themes.
- **Themes of your own** are kept in one list and work on every widget, not only the one you made them on.
- **The palette button leaves Layers**, so there is one place to pick a theme. A colour set on one layer stays there.
- **No widget already made changes its look** until a person picks a theme for it.

Why this way:

1. **Moving the button alone would look right and act wrong** (read in the code). Today a theme is written into the
   widget's code as fixed colours when it is compiled. In Setup, that would be the only setting that rewrites the design,
   would be missing on every widget written in code, and would be the same on every copy.
2. **An ordinary setting would lose people's things.** When a placed copy changes a setting, it gets a new, empty folder, so
   a game or a count starts again. That is right for a word list and wrong for a colour.
3. **Half of it exists.** The part that draws a widget from a theme file is built and tested, and nothing calls it yet
   (T-8713).
4. **It is most of the Home Screen theme too.** A theme for a page or a whole Home Screen (screen-themes.md) needs the same
   new part.

This reverses T-7105 (the theme control sits over Layers, not in Setup) and decision 10 of setup-tab.md, which keeps the
palette in Setup's tool row **as Jeremy's mockup has it**; question 1 asks about that. Decision 11 there, that Undo in Layers
takes a theme back, goes too: the way back is the row "Made with this".

## The drawings

The three themes in them are test content, not proposals. Only Paper is ours. The script is `themes-in-setup/draw.py`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The drawings, scrolls sideways" data-n="1 2" style="--tw:80px" markdown="1">

| | |
|---|---|
|  |  |

</div>


**Setup. New: Theme is the first setting of every widget**, with a tile split into its light and dark looks. A widget with no
settings of its own now has one.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The drawings, scrolls sideways" data-n="1 2" style="--tw:80px" markdown="1">

| | |
|---|---|
|  |  |

</div>


**The Theme page. New: the picture of a theme is your own widget**, on the stage above, so the list needs only names and
where each theme came from. "Follow the Home Screen" shows only once there is a Home Screen theme to follow.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The drawings, scrolls sideways" data-n="1 2" style="--tw:80px" markdown="1">

| | |
|---|---|
|  |  |

</div>


**A theme of your own. New: it belongs to you, not to one design**, and it says how many widgets a change will reach before
you make it. Undo and Redo are in the tool row here, since a change can reach several widgets.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The drawings, scrolls sideways" data-n="1 2" style="--tw:80px" markdown="1">

| | |
|---|---|
|  |  |

</div>


**Two copies. New: whoever places a widget can dress that copy**, and nothing it saved is lost. The iPhone draws the Edit
Widget card; we only name its rows, so this one is a sketch.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: The drawings, scrolls sideways" data-n="1 2" style="--tw:80px" markdown="1">

| | |
|---|---|
|  |  |

</div>


**Left, a widget with colours of its own. New: Setup says what a theme won't change.** **Right, Layers. New: seven tools
where there were eight**, and each layer says whether its colour is the theme's or its own.



**iPad. New: the stage shows the widget in light and in dark at once** while the Theme page is open. Light: 08-setup-light-ipad.svg. Largest text:
07-theme-page-ax2-iphone.svg.



**Who decides. New: steps 1 and 2.** The first that has an answer wins.

## How it works

- **What is kept.** The pick is kept in the project's own list (`pywidget.json`), with one full copy of each theme the project
  uses. Duplicate, project files and backups already carry that list. If the theme is deleted later, or the project moves to
  another phone, the widget looks the same. Renaming a widget keeps its pick; deleting it drops the pick.
- **A placed copy** keeps only its theme's name, in the iPhone's own settings. So a deleted theme stays in the store the app
  shares with its widgets for as long as a copy may wear it.
- **What the widget's code says.** Today it says "#2350B0". Then it will say "the accent, and if nobody picked, #2350B0", or
  "and if nobody picked, as the iPhone draws it" where the maker set nothing. That covers colours, fades, corners and the
  typeface. Values changed by hand become the "if nobody picked" part.
- **What a change costs.** One redraw and no run. The exception is the first pick on a Builder widget made before this: the
  stage shows it at once, and Done compiles and runs it, along with any other edits.
- **Done and Throw Away.** A pick is a Setup change like any other (setup-tab.md, decision 8): written at once, counted on
  Done's dot, put back by Throw Away. Restoring an earlier version brings that version's pick.
- **Light and dark.** A theme holds both. "Dark mode uses" can name another theme for its colours; the typeface and corners
  stay the first theme's.
- **The wallpaper.** No theme can follow it: Apple gives neither an app nor a widget the picture behind it. In the Tinted
  and Clear looks the phone colours the widget itself, and no theme shows.
- **A whole project.** "Use in all 3 widgets here" sets them once.
- **Sharing.** What you send looks the way you see it. A theme can also be sent alone, as a file (T-8719).
- **The Gallery** stays View and Get. The choice comes after Get.
- **"No theme" stays in the list**, as Evan ruled on 12-03 (#325).

## The other ways we looked at


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: The other ways we looked at, scrolls sideways" style="--tw:960px" markdown="1">

| Way | Good | Why not |
|---|---|---|
| A. Move today's panel to Setup | Small, soon | Builder widgets only; a compile each time; no choice per copy |
| B. A setting the maker may add | Uses what is there | Most widgets would have none; changing it on a copy starts its game again |
| **C. Every widget's setting, applied when drawn** | One widget, one copy, a project; your own themes | The compiler and its many saved test results change |
| D. Only for a page or the whole Home Screen | Makes everything match | One red widget would need the Home Screen designer |

</div>


The full comparison, point by point: [ways.md](ways-2.html).

## Widgets already made, premades, and Pro

Counted today in the 90 designs we ship and study (`count.py`): 73 are on Paper, 17 have no theme, and 22 name some colour of
their own. So a theme can set every colour in about 68 of the 90, and every colour, typeface and corner in 40. In the rest, it
changes its part and leaves the others.

- **A widget made before this**, premades too, stays exactly as it is until somebody picks a theme for it. Then it is
  compiled once, and a check says it draws the same in its own theme before the new one goes on.
- **Python widgets** that use named colours are dressed at once. Fixed colours in their code stay. If nothing would change,
  the row says so and isn't a button.
- **Pro.** No widget theme is Pro today. "Themes" on the Pro screen means the code editor's. We add no lock.

Every kind of widget, with the risks and what would catch them: [already-made.md](already-made.html).

## Tasks in the order to build them


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Tasks in the order to build them, scrolls sideways" data-n="1" style="--tw:1314px" markdown="1">

| # | Task | Size | Files | First | Shown done by |
|---|---|---|---|---|---|
| 1 | Pages draw in the same greys as widgets, not the old violet | S | `ProjectPage.swift` | - | A unit test of the Page's theme; a dark Page on screen |
| 2 | Keep a widget's theme pick in its project, and give it to the widget | M | `Premades.swift`, `TreeView.swift`, `PyWidget.swift`, `GalleryView.swift`, `BuilderCanvasView.swift`, `BuilderPreviewView.swift`, `TreePictures.swift`, new `WidgetTheme.swift`, `app_manifest.py`, `ProjectManifestFormat2.swift` | - | Unit tests: a pick draws; none draws as today; Duplicate, a file and a backup carry it; so do a rename and a restore; a theme that would take the list past its 64 KB is stopped before it is written |
| 3 | A list of the person's own themes | M | `ScreenTheme.swift`, new `ThemeLibrary.swift` | 2 | Unit tests: make, rename, change, delete; deleting changes no widget and no placed copy |
| 4 | The Theme row and page in Setup, for widgets written in code only | M | `BuilderScreen.swift`, new `SetupThemePage.swift` | 2, 3, T-10080 | A UI test picks a theme, the stage changes, and Throw Away puts it back; pictures at 375 points, iPad and largest text |
| 5 | The page for a theme of your own: values, contrast, "Used by" | M | `BuilderThemePanel.swift`, new `ThemeValuesPage.swift` | 4 | UI test: change the accent, two widgets redraw, undo |
| 6 | The compiler names the theme's values, with the maker's beside them (T-8715, rewritten: its "same bytes" test can't hold) | L, the least sure | `compiler.py`, `catalog.py`, `pywidget_ui` and its tree checker, `blocks/chart.py`, `list.py`, `pattern.py`, `TreePaint.swift` | - | For all 90 designs and four made-up ones (values changed by hand, mixed light and dark, a retired theme, a fade), every size, light and dark: filled with its own theme, equals today's drawing |
| 7 | Builder widgets get the row; one made before this is compiled once, at its first pick | M | `BuilderCanvasModel.swift`, `WidgetTheme.swift` | 4, 6 | Unit test: no pick, same file; pick, same state folder and one run, with Done; a refused compile leaves the old widget |
| 8 | Setup says which colours are the widget's own | S | `tools/premade_catalog.py`, `SetupThemePage.swift` | 4, 6 | Unit test on a widget with 0, 4 and only own colours |
| 9 | The palette button leaves the tool row; a layer's theme colour links to Setup | S | `BuilderCanvasView.swift`, `BuilderThemePanel.swift` | 5, 7, question 1 | A UI test counts seven tools and follows the link |
| 10 | Theme on the Edit Widget card, for one copy | M | `WidgetPlacement.swift`, `PyWidget.swift`, `LocationWidget.swift` | 2, 3 | Unit tests: the copy's folder is the same before and after; its theme is deleted and it looks the same |
| 11 | See the card and a theme change on a real Home Screen, and time it | S | `ops/runs`, no app code | 10 | A film: two copies, two themes, a count that doesn't restart; the seconds from tap to redraw |
| 12 | "Use in all widgets here" and "Follow the Home Screen" | M | `SetupThemePage.swift`, layout files | 7, T-8716, question 2 | UI test: three widgets change once; one that doesn't follow doesn't |
| 13 | Edit with AI sets the widget's theme the way Setup does | S | `AIEditBuilder.swift` | 7 | A test: "make it red" sets the pick or a layer's colour, as asked, and never both |
| 14 | Recount which premades follow a theme, and say so in the docs | S | `tools/premade_catalog.py`, `documents/app/theme.md` | 6, 9 | The catalog's check; the docs page names the new place |

</div>


Tasks 1 and 2 can start today, and 6 can run beside 2 to 5. **First release: 2 to 9 and 13, together**, so the palette and Edit
with AI never disagree with the row. **Second: 10 to 12**, once 11 is filmed on a phone. T-12705 gets smaller after 6 and 8.

## What the review found

Idris, who wrote none of this, tried to prove it wrong ([review.md](review-2.html)). He agrees with the way chosen.
What he found, now changed here:

- Deleting a theme would have undressed a placed copy.
- We had dropped "No theme" against a <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>, and hadn't said that decision 10 follows Jeremy's mockup.
- The compiler's test missed fades, hand-changed values and widgets with no theme.
- The row would have half worked on Builder widgets. It now waits for task 7.
- Done, Throw Away, renaming and the 64 KB limit were missing.

## What still holds from earlier plans, and what is new

- **Holds:** the theme file and its contrast check (T-8712, T-8713), light and dark in one theme (theme-modes.md), a layer's
  own value winning, themes sent as files.
- **Changed since:** Setup is becoming the third tab, Edit Widget has setting rows, and "No theme" draws greys.
- **New:** the pick per widget and per copy, one list of your own themes, the maker's value beside the theme's.

## What we did not check

- Nothing was run on a phone or in a Simulator: this is read in the code, counted in our designs, and drawn.
- We didn't look at the Edit Widget card on a real Home Screen, so one more row there is unproven (task 11).
- How long a redraw takes (task 11), and how many people change theme values by hand: we have no count.
- "68 of 90" counts written colours. Some shapes bring their own palette, so the true number may be a little lower.
- Whether an older app refuses the new form cleanly.
{% endraw %}

</div>
