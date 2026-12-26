---
layout: "default"
title: "A setting&#x27;s own value at one widget size (T-11775)"
section: "documents"
description: "Offered only where another size draws the layer. A removed size keeps its values."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-size-settings.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-size-settings.md</code></span></div><h1>A setting's own value at one widget size (T-11775)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-22, for T-10028 and T-9994. **Status: Pernille's findings are settled here; nothing is built.** "Tried" was on main's Python (d86fbd84b6); Swift was only read. Lines are main's at 5c7d28f414. Paths are under `pywidget/ios/App/Builder/` or `pywidget/python/pywidget_builder/` unless given.

## What the Investor asked

an Investor, #503 c7770468508, 7:22 AM ET 12-16, on gap F6:

> "Explain “waiting for evidence that a widget needs them” […] the Investors want essentially everything that’s possible with Python to be renderable using the Layers/atoms in the Builder"


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What the Investor asked, scrolls sideways" style="--tw:526px" markdown="1">

| He asked | Answer |
|---|---|
| Rare, or possible already? | Possible: a second layer for Small, kept alike by hand ([`general-layers-plan.md`](general-layers-plan.html), 7.1) |
| Does waiting still hold? | No. Python needs one `if`, so every setting gets it, less decision 2's few |

</div>


## How it is today

- **The file can say it:** `by_size` holds a layer's rows for one size, over its own (`design.py:860`), and the compiled view draws them (`compiler.py:2101`).
- **The app can't open it** (`Core/Sources/PyWidgetCore/BuilderDesignReader.swift:659`). Branch T-10028-reader can, and merges but for `builder-blocks.md` (tried).
- **The panel** reads with `layer(id)` and writes with `style` and `setSetting`, for every size (`BuilderCanvasModel.swift:1166`, `:1177`, `:1189`).
- **Faults, each tried:** `{"systemSmall": null}` crashes the compile (`design.py:879`). A layer with its own size gives its Animation a blank frame. A rename misses a Button's row at one size (`rename.py:928`), and any Board. A Shape's 500 points take 43 KB at one size, not 8 (`design.py:1064`).

## Decisions


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Decisions, scrolls sideways" style="--tw:839px" markdown="1">

| | Decided | Why, and what was turned down |
|---|---|---|
| 1. Both readers | One table of cases, answered alike. A null size is refused. A null **row**, never a required one, means "not set at this size", whatever the layer says or follows | 36 of 55 styles have no value for none, so "no background at Small" couldn't be said |
| 2. Left out | An Animation's `frames`, `take`, `still` and a Pattern's `model` (refused by both readers); the widget's own layer, but its tap; a List's or Board's rows, by size already | A clean-up (`BuilderCanvasModel.swift:310`) would delete a take only Small uses: use two layers. The widget's layer would copy everything: use a group |
| 3. One setting | The rows one control writes, and the row that feeds them data; Size and Place are two. An own setting stores all its rows, unset ones null | Else a change at Medium leaks into Small. A linked copy owns its Place, not its Size |
| 4. A change goes | to this size if the setting is its own here, else to every size without one. A corner drag (Size and Place) goes whole to this size if either is | Not a switch for the panel (left on by mistake), nor always this size (sizes drift unseen) |
| 5. Starting | A change that reaches other sizes says so in the pinned header, beside "This Size Only", until another setting, size, layer, Undo or Redo. In one edit, that gives the others the value from before this run of changes | In reach after a drag; no row moves. Not a long press: steppers use it |
| 6. The mark | Linked copies' line under a setting ([`linked-components.md`](linked-components.html), frame 04): "This size only ⌄", "Other sizes: 16 pt". Menu: "Use the Other Sizes'"; "Use at Every Size", clearing every own value | One line for both. It stays when the values match: a stepper passes through |
| 7. Canvas | `layer(id)` gives the layer as the shown size draws it. `holding(id)` stays the whole design, where every write starts | A write from the shown one wipes every own value |
| 8. Swipe | The open layer and keyboard stay; rows show the new size's values. A typed value goes in first, for the size it was typed at | Else Return puts Small's number on Medium. Adds to [`builder-size-swipe.md`](builder-size-swipe.html)'s "typed words stay" |
| 9. Undo | Each edit is one step. Undoing one made at another size shows that size | Else nothing seems to happen |
| 10. Edit with AI | Each request names the size on the screen, and Claude follows decision 4. Asked for one size, it sets that size's own value; for every size, it clears own values too. No size showing: every size without its own | Else "make the title bigger" undoes Small's 12 |
| 11. Gallery, Make It Mine | A copy keeps own values. Get binds names read at one size, which it misses today (`App/Gallery/GalleryGet.swift:436`) | Habits' and Shortcuts' Small has its own tap |
| 12. Community check | Allowed. Every size in the file is checked, drawn or not, its rows over the layer's own; a text counts once | Else none could be shared. A Button may run a function at Small alone (`community.py:477` reads the layer's own) |

</div>


## What a person sees and does

1. At Small, Title's Size in points goes from 16 to 12. The header says "Size in points changed at other sizes too", beside This Size Only.
2. Tap that: Medium is 16 again. Under Size in points: "This size only ⌄", "Other sizes: 16 pt". The header: "This size only: 1 setting".
3. Swipe to Medium: Title stays open, at 16, over "Small has its own", which goes there.
4. 18 here changes Medium and Large; Small keeps 12.

Offered only where another size draws the layer. A removed size keeps its values.

- **VoiceOver** says "Size in points, 12, other sizes too". This Size Only is also an action on the setting. The mark: "Size in points, this size only. Other sizes, 16. Button."
- **Largest text:** the mark takes two lines; the header's button goes under the name.
- **Reduce Motion:** nothing slides.

## What the design file stores

Small at 12 points, no shadow:

```json
"look": {"font_size": 16, "shadow": "small"},
"by_size": {"systemSmall": {"look": {"font_size": 12, "shadow": null}}}
```

- **An older app** refuses it (`bad_key`) and keeps the file; the widget still draws. Step 1 goes in 1.0, so no public app does.
- Setting back also removes a part, size or key left empty: readers refuse those. Null takes the next free catalog minor.

## Steps to build

Session A takes 1, 3, 4; B takes 2, 5. Steps 3 and 4 wait for T-10081, T-10087 and T-10088, and never run beside T-11475 or T-11847.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Steps to build, scrolls sideways" style="--tw:620px" markdown="1">

| Step | Files | After |
|---|---|---|
| 1. File, readers (T-10028) | `design.py` (one `at_size` for five places), `compiler.py`, `catalog.py`, `blocks/animation.py`; `BuilderDesignReader.swift`, `BuilderDocument.swift`, `BuilderDisplays.swift`, `GalleryGet.swift`, `App/AIEdit/AIEditBuilder.swift`, `Shared/WidgetTapLink.swift`, `Widget/PyWidget.swift`; `documents/app/builder-blocks.md`, [`documents/app/edit-with-ai-reads.md`](edit-with-ai-reads.html) | – |
| 2. Rename, sharing | `rename.py`, `community.py`; [`pywidget/docs/design/community-sharing.md`](community-sharing.html) | 1's Python |
| 3. Canvas | `BuilderSizeSettings.swift` (new); `.swift` too: `BuilderCanvasModel`, `BuilderStagePages`, `BuilderStylePanel`, `BuilderLayerRow`, `BuilderMoves`, `BuilderImageSection`, `BuilderSavedState`, `AnimationInspector`, `BuilderAccentToggle`, `BuilderFillAndInside`, `BuilderPatternSection`, `BuilderShapePointsSheet`, `BuilderBoard`, `BuilderFunctionOpen` (`BuilderFunctionScreen` until T-13111, 2026-12-25), `BuilderLayerDataFiles`, `BuilderListBlock`, `BuilderGaugeSection`, `BuilderChartSection`, `BuilderPalette` | 1 |
| 4. Panel | `BuilderSettingLine.swift` (new), `BuilderLayerRow.swift`, `BuilderStylePanel.swift`, `BuilderLayerStyle.swift`, `BuilderShapeSection.swift`, `BuilderBindings.swift`, `Localization/Localizable.xcstrings`; `documents/app/builder-canvas.md` | 3 |
| 5. Edit with AI | `App/AIEdit/AIEditBuilder.swift`, `App/AIEdit/AIEditSession.swift`, `BuilderScreen.swift`; `documents/app/ai-edit.md`, [`documents/app/edit-with-ai-reads.md`](edit-with-ai-reads.html) | 4 |

</div>


- **1:** Claude's rules allow no key they don't list (`AIEditBuilder.swift:61`), so an edit would drop `by_size`: they list it, with "leave it as it is".
- **3:** one `show(size:)` replaces the five places that set `family`, once a typed value is in the design (not saved or drawn: that's slow). The last twelve files read the design itself, not `layer(id)`; so does the Colour row (`BuilderLayerRow.swift:1310`). A tap on a Board must find the shown size's copy; `BuilderBoard.swift:174` takes any.
- **4:** the line goes under its own setting, inside the groups `BuilderLayerRow.swift:440` and `:497` join.
- **Whichever lands second** brings the case of a `follow` at one size (T-11473). T-11777's step 3 brings a list of steps.

## Test plan

Python, `land:host` (`pywidget/tests/`):

- **1**, `builder/test_by_size.py`: null size and null required row refused; null row drops the layer's; a null `parts` reads (`_reads_bind`); media refused; four frames stay four; 500 points cost no more; other designs compile to the same bytes. `bridge/fixtures/builder_blocks/cases.expect.json`: the readers' table. The new minor: `builder/test_catalog_minor.py`, `fixtures/builder_blocks_split.json`. `dsl/test_ai_edit_builder.py`: the key and its sentence.
- **2**, `builder/test_rename.py`: a function only Small runs, and a Board's. `builder/test_community.py`: the same Button refused, at a removed size too; Small's link left out, and the copy still reads.
- **5**, `dsl/test_ai_edit_builder.py`: null, and decision 10's rule.

Swift, `land:xc`, on the MacBook (`pywidget/ios/`):

- **1**, `Tests/Core/BuilderDesignReaderTests.swift`: the table; a saved design keeps the key. `Tests/GalleryGetTests.swift`: a name only Small reads. `Tests/Core/WidgetTapLinkTests.swift`: Small's own tap.
- **3**, `Tests/BuilderSizeSettingsTests.swift` (new). **The likeliest mistake, a change that wipes other own values:** Title has its own at Medium; change Count at Small; the saved file still has Title's. Then: every write is one setting's; Colour shows Small's; a corner drag with Place its own; 12 typed, then a swipe; Undo from Medium; a picture only Small uses stays; a tap on a Board with its own columns.
- **4**, `UITests/BuilderSizeSettingsUITests.swift` (new), iPhone 17e Simulator: the four steps above, at usual and largest text. `Tests/BuilderSizeSettingsTests.swift`: the control VoiceOver stops at offers This Size Only.
- **5**, `Tests/AIEditBuilderTests.swift`: Claude can't change a picture Animation at one size. `Tests/AIEditOverBuilderTests.swift`: each request names the shown size, after a swipe too; none outside the Builder.
- Company iPhone: one widget at Small and Medium, each with its own Size in points.

## Open questions

None for the Investors. Maren sees the header's line before step 4 merges.
{% endraw %}

</div>
