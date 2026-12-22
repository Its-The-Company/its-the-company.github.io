---
layout: "default"
title: "Every way into a widget&#x27;s code opens the Builder (T-11778)"
section: "documents"
description: "A is Projects/AppShell.swift, V Projects/ProjectsView.swift, W WidgetTapRouting.swift, P PyWidgetApp.swift; &quot;list&quot; is T-10079&#x27;s parts list. The old editor (ContentView, P:2346) shows only where A sets .editor, in 8\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/builder-code-paths.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-code-paths.md</code></span></div><h1>Every way into a widget's code opens the Builder (T-11778)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-22. Design note and test plan for T-8092 and T-7805. Read in the code at f74becd190; nothing built or run.

**Status: reviewed by Pernille, 2026-12-22, by reading only; ready to build.** The question at the end holds only way 9 and loose scripts.

## What the Investor asked

an Investor, #325 c7587663220, December 10, 8:31 AM ET:

> clicking a widget that opens the widget's code still opens the legacy IDE. Should we update this to always update the code section of the Builder, or is the legacy IDE needed for anything? Admittedly, I like the amount of space that is reserved for the code in the legacy IDE, but it loses the functionality of being able to easily switch to the Builder and to easily preview in all formats. What do you think?

- **Always the Builder's Code?** Yes, from every way in to a project's file.
- **Is the old editor needed?** Only for the bundled examples, for now.
- **The space?** The preview arrives folded to one 52-point line: close to the old room, not yet measured (test 10).
- **Layers, and every size?** One tap away.

## How it is today

A is Projects/AppShell.swift, V Projects/ProjectsView.swift, W WidgetTapRouting.swift, P PyWidgetApp.swift; "list" is T-10079's parts list. The old editor (`ContentView`, P:2346) shows only where A sets `.editor`, in 8 places; V reaches it by 8 `done()` calls. That makes **15 ways in**.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: How it is today, scrolls sideways" style="--tw:986px" markdown="1">

| Way in | Today | In the Builder | Back |
|---|---|---|---|
| 1. A widget's own tap; a Button's or Control's link | W:266, A:592 | that widget: Code, its own file | Projects |
| 2. A tap set to open a file | W:437, A:592 | same: that file | Projects |
| 3. An error card's failing line | W:276, A:609 | same: that file, caret on the line | Projects |
| 4. The badge; an error card with no run | W:274, A:604 | no: Activity alone | Projects |
| 5. Activity's Open, or a run's line | A:656 | that widget: Code, file, line | Activity |
| 6. The same from Last runs | V:806 | same, in the Builder it came from | list |
| 7. A card whose script is no part | V:270 | no: the list (T-10079) | Projects |
| 8. New Project with only a Page or script | V:307, BuilderProducts.swift:170 | the new part: Code, its file | list |
| 9. First run's Write Python | V:347, 492 | the new Script: Code, main.py | list |
| 10. A Python file's row (T-10079: a Function's too) | V:691 | the part that uses it: Code, the file; or the function's screen | list |
| 11. A Shared `.py` row | V:768 | same: the file | list |
| 12. A widget's `st.main` line | V:778 | that widget: Code, the import's line | list |
| 13 to 15. An example: iPhone; a new iPad window; one iOS restores | V:135, A:524; A:521, P:2483; P:255 | not yet | Projects |

</div>


**Checked, no way in:** Search, `.pywidget` files, the Gallery's Open, Sessions, Shortcuts, Settings' run logs, History, Edit with AI's "Lines" links. A notification should be one: nothing hears the `openScript` it posts (Device/NotificationsCall.swift:379), and a run in the app names no script (`savedScriptID`, Shared/Bridge/PyBridge.swift:783).

Nothing reaches `openPart` (V:729) or `.python` (V:341): they go. A:449 may still be reached with the chat open (BuilderScreen.swift:1139 doesn't set `openInCode`, 1145 does): step 3 sets it on both, then A:449 goes. `PW_START` (A:356) is for UI tests.

**What only the old editor has, and where it goes**

- `ReplBar` (P:2429), the line that answers `input()`: under Code's and a Script's console, first of all. **Today a question asked in the Builder can only be stopped,** in a Script (BuilderScriptPart.swift:279) or a widget's Code (EditorPanel.swift:155, 191).
- The banner (P:2401), "Python couldn't start" or "stuck": above both consoles, same step. A stuck Script holds Back unexplained.
- Clear, End Input, Find, Restart, Copy All and its message (`HUDView`, P:2433), Code Size, Command-period: a More menu in Code's file bar.
- Preview and Activity: the stage and Setup's LAST RUNS; in More for a widget or Page no part lists: "previews should always be able to run, regardless of whether the Builder is compatible" (an Investor, c7330984689).

This replaces "the code editor" in setup-tab.md:163, 187 and 188.

## Decisions

1. **One value for every way, `BuilderOpening`:** the project, the part, and Setup, Layers, Code (file, line) or a function. T-10080's landing uses it too.
2. **`BuilderPartsModel` holds it until one function applies it** or the person goes elsewhere: last in `startEditing`, which sets Layers and the file list after its wait (BuilderScreen.swift:721-723); last in a Script's or Page's `show()`, which reopens its own file (BuilderScriptPart.swift:162); at once when that part is already open, where `startEditing` returns early. `choose` can refuse, so only once the part asked for is on screen.
3. **Which part:** the widget the way names (W:221 and W:229 must carry it), else the file's own part, else the first that uses it, else the first.
4. **Code, even for a widget made of layers,** as the setting and the ask say; widget.py opens read only.
5. **On iPhone the preview arrives folded** until its line, handle or Layers is tapped, by its own mark (`BuilderStage.byHand` is Layers' too). iPad keeps its columns. *Turned down:* a full-height button.
6. **Files no part lists** are Scripts in the list and picker (ProjectParts.swift): each top-level `.py` in a project with no part, and anywhere a file whose widget no part lists. `pywidget.json` stays as it is: looking must not change a project.
7. **Who pushes:** the shell for a tap and Activity's Open, so the tap's notice keeps its timing (T-4476), with what the project's page gives (facts, lock, undo, `mayEdit`, its file check, V:897); the project for its rows and cards. `ConsoleModel` holds the open Builder weakly: never two in one window.
8. **The badge's Back is Projects:** a Builder under Activity would start editing unasked.
9. **A Builder already open** is asked before `landOnList` (A:619) pops it. Same project: it takes the opening, drafts and Back kept. Another: it closes as Save All does, its changes being on disk, or stays and says why. While Claude works, a script runs or a save goes, the opening waits and a line says so, with Stop for a script, which may never end. A test (T-10081) ends first.
10. **Refusals come before the push,** by `openProjectFile`'s rules (P:781): someone else's project opens its read-only page, a locked copy the Pro screen, a missing file Projects with its notice. Gone after the push: Code's file list, with a line. If editing can't start, Setup says why.
11. **Examples wait for their own line:** the first tap copies one into Projects, later taps open the copy: drafts and History need a project.
12. **A Script is the code panel alone (T-7805, frame 08),** no longer under a 180-point console: Code's file bar, one line for its last run and starts (until T-10080's Setup), code, console. Helpers open there, so its draft counts every file opened.

## What a person sees and does

A tap opens Code: Back, the widget's name, one line of preview, the file's name, the code. VoiceOver lands on the file's name, read with its line. At the largest text the file bar wraps. Nothing moves.

Drafts for Maren: "Opens %@ when Claude is done.", "Opens %@ when this run ends.", "%@ is no longer in this project."

## What the design file stores, and what an older app does with it

Nothing new; an older app opens the same links in its old editor. Write Python now lists its Script, as New Project does.

## Steps to build

App files are under pywidget/ios/App; tests, scripts, Localization under pywidget/ios.

1. **Answer `input()`, show the banner:** Builder/BuilderCodeView.swift, BuilderScriptPart.swift; Tests/BuilderInputTests.swift, UITests/BuilderInputUITests.swift (new); documents/app/builder.md.
2. **T-7805 and More,** after 1: the same two and UI test, Editor/EditorPanel.swift, Localization/Localizable.xcstrings, Tests/BuilderScriptPanelTests.swift (new), documents/app/builder-blocks.md, .svg, scripts/builder_blocks_svg.py. T-10081 edits two of these.
3. **The opening,** after 2 and T-10081 (T-10080 edits these too): Builder/BuilderOpening.swift (new), BuilderParts.swift, BuilderScreen.swift, BuilderScriptPart.swift, BuilderStage.swift, BuilderCodeView.swift, Localizable.xcstrings, Tests/BuilderOpeningTests.swift (new).
4. **The ways,** after 3 and T-10079: Projects/AppShell.swift, ProjectsView.swift, ProjectPartsList.swift, ProjectParts.swift; WidgetTapRouting.swift, PyWidgetApp.swift; Builder/BuilderProducts.swift, BuilderScriptPart.swift, BuilderCodeView.swift; Tests/BuilderOpeningTests.swift, WidgetTapRoutingTests.swift, StateCardTests.swift, OutsideProjectRunPathsTests.swift, ProjectLastRunsTests.swift, NewProjectTests.swift; UITests/BuilderCodeViewUITests.swift; documents/app/builder-canvas.md, .svg, scripts/builder_canvas_svg.py; the old words in documents/app/editor.md, builder.md, projects-page.md, ADR-008 s26.6, ide/spec.md 12.2; the UI tests in T-8092's Targets.
5. **Later, a line each:** a notification's script; examples; the old editor's removal.

## Test plan

BuilderOpeningTests:

1. **The likeliest mistake: the Builder opens, but on Layers or the file list.** Two Builder-made widgets in one project; tap the second through a hosted AppShell: that part, Code, its widget.py, preview folded, Layers' not. Then a hand-written one.
2. A failing line in a helper both import: the tapped widget, the helper, the caret.
3. Ways 1 to 12: part, file, line, Back.
4. A tap over an open Builder: the same widget, the same project, another; a field that refuses its text, Claude working, an endless script, a test.
5. Each refusal in decision 10.
6. Loose scripts opened: `pywidget.json` keeps its bytes. An unlisted widget keeps Preview and Activity.
7. A Button's run while the Builder first draws: runs once, result shown.
8. The source sets `.editor` only for examples, UI tests and, until answered, what the question holds.

BuilderInputTests: both banners. BuilderScriptPanelTests: a changed helper gives Done its dot, Throw Away puts it back; Copy All says so.

UI tests, iPhone 17e:

9. `input()` answered in a Script and in Code; End Input with step 2.
10. Code's height at rest: at most 52 points under the old editor's, a Script's no less than a widget's. Keyboard up: code lines, before and after. Largest text; VoiceOver's first stop (BuilderCodeViewUITests).

Company iPhone:

11. Tap to code on screen, before and after (WidgetTapTiming).

## Open question, for Ines

**May a project with no part in `pywidget.json`, Write Python's too, open in the Builder?** (One whose Script is listed does since T-8416.) an Investor, December 1 (c7330984689): "Only when a project is started from scratch is the Builder never shown as an option"; ADR-008 s26.6 follows it. His December 10 ask and an Investor's December 13 words (one Builder, scripts too) point the other way. Recommended: yes; a Script shows no Layers. Until answered, way 9 and loose scripts keep the old editor; a no keeps it for good.
{% endraw %}

</div>
