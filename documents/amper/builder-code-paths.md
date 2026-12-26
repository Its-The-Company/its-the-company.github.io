---
layout: "default"
title: "Every way into a widget&#x27;s code opens the Builder (T-11778)"
section: "documents"
description: "Decided by the Operator, 2026-12-24, over what this note first said. A tap on a widget made in the Builder opens the Builder on Layers, with that widget loaded; a tap on a hand-written one opens it on Code, at its own\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-code-paths.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-code-paths.md</code></span></div><h1>Every way into a widget's code opens the Builder (T-11778)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-22. Design note and test plan for T-8092 and T-7805. Read in the code at f74becd190; nothing built or run.

**Status: reviewed by Pernille, 2026-12-22, by reading only. T-8092's part is on main since 2026-12-25; the app's unit tests passed in Xcode, its screen tests haven't run on it and nobody has seen it on a phone;** "What is built" below says what is there, what differs from this note and what is left. The question at the end is answered: yes.

**Decided by the Operator, 2026-12-24, over what this note first said.** A tap on a widget made in the Builder opens the Builder on **Layers**, with that widget loaded; a tap on a hand-written one opens it on **Code**, at its own file. A choice under When tapped always wins, and a widget got from the Gallery that has a settings Page opens that Page. This agrees with log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md of 11-28 and 12-24. The words below follow it.

## What the Investor asked

an Investor, #325 c7587663220, December 10, 8:31 AM ET:

> clicking a widget that opens the widget's code still opens the legacy IDE. Should we update this to always update the code section of the Builder, or is the legacy IDE needed for anything? Admittedly, I like the amount of space that is reserved for the code in the legacy IDE, but it loses the functionality of being able to easily switch to the Builder and to easily preview in all formats. What do you think?

- **Always the Builder's Code?** The Builder, from every way in to a project's file: on Code for a file, a line, a hand-written widget or Open its code; on Layers for a plain tap on a widget made in the Builder.
- **Is the old editor needed?** Only for the bundled examples, for now, and for the few cases under "What is built".
- **The space?** The preview arrives folded to one 52-point line: close to the old room, not yet measured (test 10).
- **Layers, and every size?** One tap away.

## What is built (T-8092, 2026-12-25)

Ways 1 to 12 open as the table's third column says, except way 4 (Activity) and way 7, whose script now opens as a Script. A project of only scripts opens in the Builder too. The unit tests passed in Xcode before it landed (6,173 run, none failed); the screen tests are still to run.

**Different from this note:**

- **Back** from the Builder goes to the project's page for every way, a tap's and Activity's Open included, not to Projects or Activity. Only the badge's Activity goes back to Projects.
- **A tap to another project while Claude works or a script runs isn't held up.** It goes on without closing the first Builder, whose changes are on disk already. A tap within the same project waits, as decision 9 says.
- **The Builder's closing notes aren't shown on a tap** that leaves for another project.
- **A Function's row** opens Code at the function's file, not the function screen (which T-13111 took out: every function opens in Code).
- **What is up over the app closes** as a tap lands, on every tab (`onWidgetTapLanding`, WidgetTapLanding.swift): the chat, a Gallery widget's page, a sheet, a question that takes words. A name typed there, or a list's row half typed on a widget's settings, is offered again; an unsaved API key is not kept. Some questions and messages without words to lose don't have it yet: Packages, Developer Mode, a widget's Activity and Git history are among them.
- **A Gallery copy tapped while a Script or a Page shows** moves the Builder to that widget's Setup (`takeCopyLink`).
- **More is a Script's only,** beside its Run. A widget's Code and a Page have none yet.

**Left:** T-7805's layout (decision 12: a Script still has its 180-point console above the code) and More in Code's file bar; T-11878's rest; a notification's script; the examples (T-11880).

**The old editor still shows for** a bundled example, on iPhone, in a new iPad window or in one iOS restores; a tapped or failing file that is in no project here; and UI tests (`PW_START`). With the Edit with AI chat open, **Open in Code**, on Connect a data file's refused file, now stays in the Builder too: the chat's view sets `openInCode`.

## How it was before T-8092

A is Projects/AppShell.swift, V Projects/ProjectsView.swift, W WidgetTapRouting.swift, P PyWidgetApp.swift; "list" is T-10079's parts list. The old editor (`ContentView`, P:2346) shows only where A sets `.editor`, in 8 places; V reaches it by 8 `done()` calls. That makes **15 ways in**.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: How it was before T-8092, scrolls sideways" style="--tw:986px" markdown="1">

| Way in | Today | In the Builder | Back |
|---|---|---|---|
| 1. A widget's own tap; a Button's or Control's link | W:266, A:592 | that widget: Layers when made in the Builder, else Code, its own file; a Gallery copy's Page | Projects |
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

Nothing reaches `openPart` (V:729) or `.python` (V:341): they go. A:449 could still be reached with the chat open, until both of BuilderScreen's views set `openInCode`: now they do, so A:449 can go. `PW_START` (A:356) is for UI tests.

**What only the old editor has, and where it goes**

- `ReplBar` (P:2429), the line that answers `input()`: under Code's and a Script's console, first of all. Built: a question is answered in a Script, a Page and a widget's Code. Before, it could only be stopped there.
- The banner (P:2401), "Python couldn't start" or "stuck": above both consoles, same step. Built, so a stuck Script says why Back is held.
- Clear, End Input, Find, Restart, Copy All and its message (`HUDView`, P:2433), Code Size, Command-period: a More menu in Code's file bar. Built so far as a Script's More menu beside Run.
- Preview and Activity: the stage and Setup's LAST RUNS; in More for a widget or Page no part lists: "previews should always be able to run, regardless of whether the Builder is compatible" (an Investor, c7330984689).

This replaces "the code editor" in setup-tab.md:163, 187 and 188.

## Decisions

1. **One value for every way, `BuilderOpening`:** the project, the part, and Layers or Code (file, line). Setup and a function aren't in it yet.
2. **`BuilderPartsModel` holds it until one function applies it** or the person goes elsewhere: last in `startEditing`, which sets Layers and the file list after its wait (BuilderScreen.swift:721-723); last in a Script's or Page's `show()`, which reopens its own file (BuilderScriptPart.swift:162); at once when that part is already open, where `startEditing` returns early. `choose` can refuse, so only once the part asked for is on screen.
3. **Which part:** the widget the way names (W:221 and W:229 must carry it), else the file's own part, else the first that uses it, else the first.
4. **Layers for a widget made in the Builder, Code for a hand-written one** (the Operator, 12-24), when nothing is chosen under When tapped. Open its code, a file and a failing line open Code for both; a compiled widget.py opens read only.
5. **On iPhone the preview arrives folded** until its line, handle or Layers is tapped, by its own mark (`BuilderStage.byHand` is Layers' too). iPad keeps its columns. *Turned down:* a full-height button.
6. **Files no part lists** are Scripts in the list and picker (ProjectParts.swift): each top-level `.py` in a project with no part, and anywhere a file whose widget no part lists. `pywidget.json` stays as it is: looking must not change a project.
7. **Who pushes:** the shell for a tap and Activity's Open, so the tap's notice keeps its timing (T-4476), with what the project's page gives (facts, lock, undo, `mayEdit`, its file check, V:897); the project for its rows and cards. `ConsoleModel` holds the open Builder weakly: never two in one window.
8. **The badge's Back is Projects:** a Builder under Activity would start editing unasked.
9. **A Builder already open** is asked before `landOnList` (A:619) pops it. Same project: it takes the opening, drafts and Back kept. Another: it closes as Save All does, its changes being on disk, or stays and says why; its page then goes before the other project's comes, or it would stay on top. A project opened from Layouts, a file or a chat's list closes it the same way. While Claude works, a script runs or a save goes, an opening in the same project waits and a line says so, with Stop for a script, which may never end; a tap to another project goes on. A test (T-10081) ends first.
10. **Refusals come before the push,** by `openProjectFile`'s rules (P:781): someone else's project opens its read-only page, a locked copy the Pro screen, a missing file Projects with its notice. Gone after the push: Code's file list, with a line. If editing can't start, Setup says why.
11. **Examples wait for their own line:** the first tap copies one into Projects, later taps open the copy: drafts and History need a project.
12. **A Script is the code panel alone (T-7805, frame 08),** no longer under a 180-point console: Code's file bar, one line for its last run and starts (until T-10080's Setup), code, console. Helpers open there, so its draft counts every file opened.

## What a person sees and does

A tap on a widget made in the Builder opens its Layers. A tap that opens Code shows Back, the widget's name, one line of preview, the file's name, the code. VoiceOver lands on the file's name, read with its line. At the largest text the file bar wraps. Nothing moves.

Drafts for Maren: "Opens %@ when Claude is done.", "Opens %@ when this run ends.", "%@ is no longer in this project."

## What the design file stores, and what an older app does with it

Nothing new; an older app opens the same links in its old editor. A Python file no part lists shows as a Script while the Builder is open, and nothing is written for it.

## Steps to build

App files are under pywidget/ios/App; tests, scripts, Localization under pywidget/ios. Steps 1, 3 and 4 are written; of step 2, only a Script's More menu. "What is built" has the differences. BuilderInputTests and BuilderScriptPanelTests don't exist yet.

1. **Answer `input()`, show the banner:** Builder/BuilderCodeView.swift, BuilderScriptPart.swift; Tests/BuilderInputTests.swift, UITests/BuilderInputUITests.swift (new); documents/app/builder.md.
2. **T-7805 and More,** after 1: the same two and UI test, Editor/EditorPanel.swift, Localization/Localizable.xcstrings, Tests/BuilderScriptPanelTests.swift (new), documents/app/builder-blocks.md, .svg, scripts/builder_blocks_svg.py. T-10081 edits two of these.
3. **The opening,** after 2 and T-10081 (T-10080 edits these too): Builder/BuilderOpening.swift (new), BuilderParts.swift, BuilderScreen.swift, BuilderScriptPart.swift, BuilderStage.swift, BuilderCodeView.swift, Localizable.xcstrings, Tests/BuilderOpeningTests.swift (new).
4. **The ways,** after 3 and T-10079: Projects/AppShell.swift, ProjectsView.swift, ProjectPartsList.swift, ProjectParts.swift; WidgetTapRouting.swift, PyWidgetApp.swift; Builder/BuilderProducts.swift, BuilderScriptPart.swift, BuilderCodeView.swift; Tests/BuilderOpeningTests.swift, WidgetTapRoutingTests.swift, StateCardTests.swift, OutsideProjectRunPathsTests.swift, ProjectLastRunsTests.swift, NewProjectTests.swift; UITests/BuilderCodeViewUITests.swift; documents/app/builder-canvas.md, .svg, scripts/builder_canvas_svg.py; the old words in documents/app/editor.md, builder.md, projects-page.md, ADR-008 s26.6, ide/spec.md 12.2; the UI tests in T-8092's Targets.
5. **Later, a line each:** a notification's script; examples; the old editor's removal.

## Test plan

BuilderOpeningTests:

1. **The likeliest mistake: the Builder opens on the wrong widget, or on Setup or the file list.** Two Builder-made widgets in one project; tap the second through a hosted AppShell: that part, on Layers, its preview not folded. Then a hand-written one: Code, its widget.py, preview folded.
2. A failing line in a helper both import: the tapped widget, the helper, the caret.
3. Ways 1 to 12: part, file, line, Back.
4. A tap over an open Builder: the same widget, the same project, another; a field that refuses its text, Claude working, an endless script, a test.
5. Each refusal in decision 10.
6. Loose scripts opened: `pywidget.json` keeps its bytes. An unlisted widget keeps Preview and Activity.
7. A Button's run while the Builder first draws: runs once, result shown.
8. The source sets `.editor` only for examples, UI tests and a file that is in no project here.

BuilderInputTests: both banners. BuilderScriptPanelTests: a changed helper gives Done its dot, Throw Away puts it back; Copy All says so.

UI tests, iPhone 17e:

9. `input()` answered in a Script and in Code; End Input with step 2.
10. Code's height at rest: at most 52 points under the old editor's, a Script's no less than a widget's. Keyboard up: code lines, before and after. Largest text; VoiceOver's first stop (BuilderCodeViewUITests).

Company iPhone:

11. Tap to code on screen, before and after (WidgetTapTiming).

## The question, answered

**Yes (#608, answer A).** What was asked: **May a project with no part in `pywidget.json`, Write Python's too, open in the Builder?** (One whose Script is listed does since T-8416.) an Investor, December 1 (c7330984689): "Only when a project is started from scratch is the Builder never shown as an option"; ADR-008 s26.6 follows it. His December 10 ask and an Investor's December 13 words (one Builder, scripts too) point the other way. Recommended: yes; a Script shows no Layers. Way 9 and loose scripts open in the Builder since T-8092.
{% endraw %}

</div>
