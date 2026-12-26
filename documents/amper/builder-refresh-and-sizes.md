---
layout: "default"
title: "A refresh button&#x27;s function, and a widget&#x27;s real sizes (T-11770)"
section: "documents"
description: "A function is gone only when its file can be read and neither defines, assigns nor imports the name. (BuilderConnect.functions can&#x27;t tell: it leaves out def read(kept):.)"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-refresh-and-sizes.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-refresh-and-sizes.md</code></span></div><h1>A refresh button's function, and a widget's real sizes (T-11770)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-22. The plan for T-10088. Code read on main at f74becd190.

**Status: reviewed by Pernille, 2026-12-22; ready to build. Nothing here is built.**

## What the Investor asked

an Investor, #503 c7792628734, 9:16 PM ET 12-16, from testing Build 22:

> "A refresh button should show it's associated function, if possible, just like any other button."

Decisions 1 to 5.

> "widget sizes should only show on the Builder for widgets who have those sizes. A widget that only has a Large size should not open to a blank Small widget."

Decisions 6 to 12.

## How it is today


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: How it is today, scrolls sideways" style="--tw:640px" markdown="1">

| Fact | Where |
|---|---|
| A Button's row says "Runs next_word()". A refresh button's says only its corner. | BuilderRowFacts.swift:91 |
| A refresh runs every data function bound to the widget, even one no layer shows. | bound.py:813 |
| A design may list its `sizes`. With no list it has all eight, and opens on Small. | BuilderStagePages.swift:61, BuilderScreen.swift:937 |
| 16 of 18 premade designs have no list; 15 have empty pages, Small on Checkers, Chess, Claims and Word duel. | A script |

</div>


## Decisions: the refresh button

1. **It names what a refresh runs, not what the layers read:** the functions behind the widget's `bind` in pywidget.json. (`BuilderLayerData.binds` misses other displays.)

2. **It names the function and its file,** since most are called `read`, and every premade's `layers`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Decisions: the refresh button, scrolls sideways" style="--tw:641px" markdown="1">

   | Data functions | Its row says | Its open row, under When pressed |
   |---|---|---|
   | One | Runs read() in weather.py | "Edit and run read()", in sources/weather.py |
   | Several | Runs 3 data functions | One such row each, in the order they run |
   | None | Draws the widget again | "This widget has no data function, so a refresh only draws it again." |

</div>


3. **The corner button and a Button set to Refresh say the same.** Canvas: the arrow alone. Layer list: the closed row's line. Panel: the open row, new for the corner button. VoiceOver: that line, on the row and the canvas piece (a function Button's too).

4. **The design stores no name, so none goes stale.** The canvas model reads the names whenever Layers shows (also when PyWidget comes back), after a connect or an Edit with AI, and when the function's screen closes.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Decisions: the refresh button, scrolls sideways" style="--tw:631px" markdown="1">

   | What happened | What it shows |
   |---|---|
   | Renamed with PyWidget's Rename | The new name: the rename rewrites pywidget.json (rename.py:847) |
   | Renamed by hand, or deleted from its file | A missing function's warning triangle, and "read() isn't in weather.py any more". The open row adds "A refresh fails until it's back." and opens the file |
   | Its file removed | The same, with "weather.py isn't in this project any more" and nothing to open |
   | Its last value taken off the widget | Nothing: it no longer runs |

</div>


   A function is gone only when its file can be read and neither defines, assigns nor imports the name. (`BuilderConnect.functions` can't tell: it leaves out `def read(kept):`.)

5. **Refresh's line in the actions list** becomes "Runs the widget's data functions again, then draws it." Today's "Runs in the widget" is wrong: it runs in PyWidget (RefreshWidgetIntent.swift).

## Decisions: sizes

6. **Where a widget's sizes are read**


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Decisions: sizes, scrolls sideways" style="--tw:498px" markdown="1">

   | The widget | Its sizes |
   |---|---|
   | Its design lists them | Those, even one that draws nothing yet |
   | Its design has no list | Those at which a layer draws, on any display. If none draws at all, all eight |
   | It is in code | `ui.Widget(families=...)`, from its last drawing. Before one, none is offered (all eight today), so `BuilderScreen.family` needs a fallback or its `f[0]` crashes |

</div>


   A layer draws at its Shows at, within its containers'. A Row, Column or Layers counts only for its own background or outline. The corner refresh button, a Space and the widget's background never count; an Invisible background counts at the size it names. A new widget keeps all eight.

7. **A design with no list gets one with its first real change,** by hand or by Edit with AI: the sizes it had just before. (Worked out just after, a new Text would bring all eight back.) An Edit with AI text that drops the list keeps the old one. Opening writes nothing and shows no unsaved dot.

8. **All eight are written as a list.** No list, as today (BuilderStagePages.swift:75), would now lose a blank size someone added.

9. **The Builder opens on the widget's first size,** set before the first drawing. Setup, Layers and Code then keep the size last shown, if the widget has it. For a design, Setup and the project's card read the design, not the last drawing (BuilderScreen.swift:937, ProjectSetup.swift:75): an old copy's claims all eight until its next save.

10. **Every list of sizes in the Builder and its project shows the widget's own:** the pages and their menu, Shows at, the Move menu, a List's and a Board's rows by size, Invisible background, the hidden layers' note, Preview, Setup, Code, the project's parts and card, and a code widget's display (BuilderCodeDisplay.swift:116). A layer still stores all eight, so one shown everywhere shows at a size added later: `BuilderMoves.apply` offers and stores by one `families`, and needs two. A layer must stay on at one of the widget's sizes. One on at none (after Remove This Size) stays in the hidden layers' note, which opens its row at the size shown.

11. **Premades list their own sizes.** Their layers keep naming the Extra large sizes, where an iPad draws Large's layout (TreeTimeline.swift:154); the host tests of that picture (`LIKE_LARGE`) compile with both added to the list. A copy got earlier follows decision 6.

12. **An added size with nothing on it says so.**

## What a person sees and does

1. Get Checkers and open the Builder: Large, one dot and the plus. VoiceOver: "Size, Large, size 1 of 1".
2. In Weather, tap the refresh button (T-10074 takes it out of the games). Its row opens: "Edit and run layers()", in weather.py. A tap opens it full screen. (Since T-13111, 2026-12-25: a tap opens weather.py in the Builder's Code, at that function, see [builder-one-code-editor.md](builder-one-code-editor.html).)
3. In Checkers, swipe to the plus page, or tap the size's name and Add a Size…, then tap Small.
4. If no layer of the display shown draws there: "No layer shows at Small yet.", then **Show Large's Layers** (one Undo step) and **Add a Layer**. With several sizes it names the one shown before the add, else the first with a layer. After the tap VoiceOver says "Large's layers show at Small".

At the largest text the row's line wraps, and step 4's buttons become a menu if they don't fit.

A placed widget keeps its old sizes until its next save. Then a size it lacks says "No view for this size". It can lose only a size where nothing but its background or the corner refresh button drew; the plus page puts it back.

## What the design file stores

`sizes` (catalog minor 37) and each layer's `show_on`: no new key. An app from before minor 37 refuses any list.

## Steps to build

Paths are under `pywidget/`; App, Localization, Tests and UITests under `pywidget/ios/`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Steps to build, scrolls sideways" style="--tw:741px" markdown="1">

| Step | Files | After |
|---|---|---|
| 1. Premades | tests/widgets/premade_designs/{checkers,chess,claims,clocks,countdown,day_phases,distance,dot,progress,quote,steps,storage,sun,tictactoe,weather,wordduel}_design.py, the same names' widgets/premade/*.blocks.json, tests/widgets/test_premade_builder.py, tests/fixtures/builder_blocks_split.json, Tests/GalleryGetRunTests.swift (Dot's eight sizes; an app test to run) | T-10074 |
| 2. Sizes | App/Builder/{BuilderStagePages,BuilderCanvasModel,BuilderDraft,BuilderScreen,BuilderCodeDisplay,BuilderPreview,BuilderPreviewView,BuilderInvisible,BuilderMoves,BuilderLayerRow,BuilderListBlock,BuilderBoard,BuilderDesignEdit,BuilderCanvasView}.swift, App/AIEdit/{AIEditSession,AIEditBuilder}.swift, App/Projects/{ProjectSetup,ProjectListing}.swift, Localization/Localizable.xcstrings, Tests/{BuilderStagePagesTests,BuilderDraftTests,BuilderCodeDisplayTests,AIEditBuilderTests,ProjectListingTests}.swift, Tests/Core/BuilderMovesTests.swift, UITests/BuilderEditingRoomUITests.swift, tests/dsl/{test_ai_edit_builder,test_ai_edit_reads}.py, /documents/app/{builder-canvas,ai-edit,edit-with-ai-reads}.md | Step 1, T-10079, T-10081, T-10084 to T-10086, then T-10087's pager (one copy) |
| 3. Refresh | App/Builder/{BuilderButtonFunctions,BuilderRowFacts,BuilderPalette,BuilderLayerRow,BuilderFunctionScreen,BuilderCanvasModel,BuilderCanvasView}.swift, Localization/Localizable.xcstrings, Tests/{BuilderButtonFunctionsTests,BuilderLayerRowTests}.swift, UITests/BuilderButtonFunctionUITests.swift, /documents/app/builder-canvas.md | Step 2 |

</div>


Since T-13111 (2026-12-25), step 3's rows are in `BuilderFunctionOpen.swift`; `BuilderFunctionScreen.swift` is deleted. T-12887 built step 3: what the closed row and VoiceOver say comes from `BuilderRefreshNames.swift`.

In step 2, sizes added to an Edit with AI change go into the text it keeps, or its Undo refuses. Its rules' "Two sizes" (B4) and "then it offers every size" are corrected, with the tests and documents that hold them.

## Test plan


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Test plan, scrolls sideways" style="--tw:414px" markdown="1">

| Case | Where |
|---|---|
| **The likeliest mistake.** Checkers' design without its list: add a Text. The pages stay Large and both Extra larges, now in the file. Undo gives the same bytes back | Unit |
| Opening it, its last drawing claiming all eight, changes no byte, shows no dot, and draws Large first in Layers, Code and Setup | Unit |
| Decision 6: only the corner button at Small, Medium on the second display only, an Invisible background alone, a container's Shows at, a widget in code not drawn yet | Unit |
| Hide Small's last layer: its page stays. Add every size and open again: eight | Unit |
| On a Large-only widget, every list in decision 10 offers Large only | Unit |
| A layer shown everywhere shows at a size added later. One on at none of the sizes still opens | Unit |
| Edit with AI adds a layer, or drops the list: the sizes stay, and its Undo works | Unit |
| Refresh with one, three and no functions; one only a colour reads; one nothing shows | Unit |
| Gone: renamed in Code, then back to Layers; file removed. Not gone: `def read(kept):`, an imported `read`, PyWidget's Rename | Unit |
| Each premade lists its own sizes, and Large's layers still name both Extra larges | Host suite |
| Checkers from the Gallery opens on Large, with no Small page. Add Small, Show Large's Layers, Undo | UI |
| Weather's refresh row names its function and opens it. Accessibility audit at the largest text | UI |

</div>


## Open questions

None. Maren checks the words and step 4's page on screen.
{% endraw %}

</div>
