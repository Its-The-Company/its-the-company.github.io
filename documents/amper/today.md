---
layout: "default"
title: "What a theme is today (T-12772)"
section: "documents"
description: "One word, three things: a widget&#x27;s theme, the code editor&#x27;s theme, and the app&#x27;s own look. This plan is about the first."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/today.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/themes-in-setup/today.md</code></span></div><h1>What a theme is today (T-12772)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-24. Details for [../themes-in-setup.md](themes-in-setup.html). Everything here was **read in the code** on
branch personal/a2 (base `fac5c464d0`), not seen on a phone. Paths are under `pywidget/`. Line numbers are that day's.

## Where a theme is chosen, stored, applied and counted


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Where a theme is chosen, stored, applied and counted, scrolls sideways" style="--tw:874px" markdown="1">

| What | Where | What it does |
|---|---|---|
| The themes | `python/pywidget_builder/themes.json`, `catalog.py` 824-974 | Paper (`paper_studio`): white and blue in light, plain greys in dark, corners of 10 points, the display face. Two older ones, Paper and Studio apart, are retired: kept for designs that name them, not offered |
| What a person can pick | `ios/App/Builder/BuilderThemePanel.swift` 92 | Paper or No theme. Then the values behind it, one by one (532), and "Pick light and dark separately" |
| Where they pick | `BuilderThemePanel.swift` 24, placed by `BuilderCanvasView.swift` 364 | The palette button in the Builder's tool row, over Layers. It is there for Builder designs only |
| Where the pick is kept | the design file, `"theme": {"name", "look", "light", "dark"}`; checked in `design.py` 609-630 | One pick for one design |
| When it is applied | `compiler.py` 1045-1095 (`theme_values`), 1628-1645 (`themed`) | When the design is compiled. Every row a layer leaves unset gets the theme's value, **written into the widget's Python as a fixed colour**. After that nothing on the phone knows a theme was there |
| A second, separate theme | `ios/Shared/Premades.swift` 190-245 | Every placed widget is also drawn "in" a `TreeTheme`: a table that turns colour names (accent, text, surface) into colours. `Premades.theme(forWidgetID:)` answers Paper's greys for every widget. Its comment says the `id` is kept "so a later theme per widget needs no new call sites" |
| Drawing from a theme file | `ios/Shared/Theme/TreeThemeValues.swift` 1-40, `Premades.swift` 202-206 (T-8713) | **Built and tested, and nothing calls it.** Given a `.theme` file it says what each named colour is, "so a theme changes with no run of the widget". Corners and faces wait for T-8715 |
| Pages | `ios/App/Pages/ProjectPage.swift` 505, 512 | Draw in `.tokens`, the older table with a violet accent on navy in dark: not the one widgets use. A fault to fix whatever is decided here |
| The Gallery | `ios/App/Gallery/GallerySearch.swift` 67, `tools/premade_catalog.py` 356 | A filter, "Any theme" or "Paper". It dresses nothing |
| Kept pictures | `ios/App/Pictures/TreePictures.swift` 94 | The theme is part of each picture's name, so a new theme draws a new picture |
| The AI | `ios/App/AIEdit/AIEditBuilder.swift` 57, 310-327 | Writes the design file's `theme` |
| Icon sets | `ios/App/Projects/ProjectParts.swift` 407 | Remember a theme's id. Icons are not part of a theme (icon-sets.md) |
| Setup | `ios/App/Builder/BuilderScreen.swift` 1541 | No theme row |
| Edit Widget on the Home Screen | `ios/Shared/WidgetPlacement.swift` 588-640 | Widget, six Setting rows, Parameter. No theme row |
| Pro | `ios/Shared/ProFlags.swift`, `runtime/pro_flags.py` | "Themes" in Pro means the code editor's colour themes. **No widget theme is Pro today** |

</div>


One word, three things: a widget's theme, the code editor's theme, and the app's own look. This plan is about the first.

## How many of our designs a theme reaches

`python3 count.py` (beside this file, about a second) reads the design files we ship and study, and changes nothing.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: How many of our designs a theme reaches, scrolls sideways" data-n="2 3 4 5 6" style="--tw:410px" markdown="1">

| | Designs | On Paper | No theme | Name a colour of their own | On Paper with no colour of their own |
|---|---|---|---|---|---|
| Study set | 69 | 55 | 14 | 19 | 46 |
| Gallery | 21 | 18 | 3 | 3 | 16 |
| **Both** | **90** | **73** | **17** | **22** | **62** |

</div>


- 68 of the 90 name no colour of their own: these are the ones whose every colour a theme can set. The 62 on Paper, and 6
  with no theme. A theme also sets a typeface and corners: 40 of the 90 set none of the three themselves. It may be a little high: some shapes, such as backdrops and ridges, bring a named palette the count doesn't see.
- **None of the 90 changes a theme's values by hand, and none mixes one theme's light with another's dark.** (Our own
  designs, so this says what we do, not what people do. We have no count of what people do.)
- The Gallery's own list (`study` part, 69 rows) says only 3 follow a theme, because it looks at the drawn widget, where
  Paper has already become fixed colours. So the app itself can't tell a Paper widget from one with its own colours.
- 21 of the 23 premades written in code draw only named colours, so a table swap dresses them whole. Claims and Patterns
  keep some of their own. `tests/widgets/test_premade_theme.py` holds that (screen-themes.md).

## What people can't do today

1. **Change the look of a widget they got.** The choice is over Layers, so it is an edit to the design, and code widgets
   have no choice at all.
2. **Have two copies of one widget in two looks.** One design, one theme, one compiled file.
3. **Change the look without a compile.** The colours are in the code.
4. **Keep a theme of their own.** Values changed by hand belong to that one design. The next widget starts from Paper again.
5. **Dress a project, a page or a Home Screen at once.** Planned in screen-themes.md (T-8715, T-8716), not built.
6. **Send a theme, or open one.** Planned (T-8719), not built. The `.theme` file itself is built (T-8712, T-8713).
7. **See what a theme won't reach** before choosing it.

And one thing nobody can do, us included: **follow the wallpaper.** Apple gives neither an app nor a widget the picture
behind it (`documents/app/invisible-background.md`, from Apple's pages kept in `research/inbound/apple/`). In the Tinted
and Clear looks the phone itself colours the widget, and no theme is seen there (themes.md section 6).
{% endraw %}

</div>
