---
layout: "default"
title: "How the app works"
section: "documents"
description: "How the app works: its parts, screens, Python run, path to the Home Screen, storage, widget extension, purchases, the editor's completion and caret, and Edit with AI across the app, drawn from its code."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/app-guide/' | relative_url }}">← App Guide</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Diagrams</span><span>Drawn from commit <code>cf9080ba18d 2026-12-31 4:17 PM ET</code> on every site build</span></div><h1>How the app works</h1></div>
<p class="notice"><a href="{{ '/#lk-ss' | relative_url }}">Work Now, on Home</a>: the app's tasks as a graph, what is being built, what is ready and what waits on what.</p>
<p class="notice"><a href="{{ '/app/looks/' | relative_url }}">Look picker</a>: try the three new looks (Swiss, Risograph, Blueprint) on the app's screens, with their colours, fonts and panel shapes. Explorations, not the app's look.</p>
<style>.wf-legend{display:flex;flex-wrap:wrap;gap:var(--s2) var(--s4);list-style:none;padding:0;margin:var(--s3) 0}.wf-legend li{display:flex;align-items:center;gap:6px;font-size:var(--fs-1);color:var(--muted)}.wf-key{display:inline-block;width:14px;height:14px;border-radius:3px;border:1px solid var(--line);flex:none;margin-right:6px;vertical-align:-2px}.wf-key.script{background:var(--grey-bg)}.wf-key.decision{background:var(--amber-bg)}.wf-key.operator{background:var(--blue-bg)}.wf-key.worker{background:var(--green-bg)}.wf-key.investor{background:var(--pink-bg)}.wf-key.ghost{background:var(--bg);border:1.5px dashed var(--muted)}.wf-tools{display:flex;justify-content:flex-end;margin:0 0 var(--s2)}.wf-chart{overflow-x:auto;border:1px solid var(--line);border-radius:var(--r-m);background:var(--bg);padding:var(--s3)}.wf-chart svg{display:block;margin:0 auto;height:auto}.wf-chart.fit svg{width:100%!important;max-width:100%!important}.wf-chart .node{cursor:pointer}.wf-chart .node:focus{outline:none}.wf-chart .node:focus-visible rect,.wf-chart .node:focus-visible polygon,.wf-chart .node.wf-on rect,.wf-chart .node.wf-on polygon{stroke:var(--accent)!important;stroke-width:3px!important}.wf-chart .node.script rect,.wf-chart .node.script polygon,.wf-chart .node.script path{fill:var(--grey-bg)!important;stroke:var(--line)!important}.wf-chart .node.decision rect,.wf-chart .node.decision polygon{fill:var(--amber-bg)!important;stroke:var(--amber-fg)!important}.wf-chart .node.operator rect,.wf-chart .node.operator polygon{fill:var(--blue-bg)!important;stroke:var(--blue-fg)!important}.wf-chart .node.worker rect,.wf-chart .node.worker polygon{fill:var(--green-bg)!important;stroke:var(--green-fg)!important}.wf-chart .node.investor rect,.wf-chart .node.investor polygon,.wf-chart .node.investor path{fill:var(--pink-bg)!important;stroke:var(--pink-fg)!important}.wf-chart .node.script .nodeLabel,.wf-chart .node.script text{color:var(--grey-fg)!important;fill:var(--grey-fg)!important}.wf-chart .node.decision .nodeLabel,.wf-chart .node.decision text{color:var(--amber-fg)!important;fill:var(--amber-fg)!important}.wf-chart .node.operator .nodeLabel,.wf-chart .node.operator text{color:var(--blue-fg)!important;fill:var(--blue-fg)!important}.wf-chart .node.worker .nodeLabel,.wf-chart .node.worker text{color:var(--green-fg)!important;fill:var(--green-fg)!important}.wf-chart .node.investor .nodeLabel,.wf-chart .node.investor text{color:var(--pink-fg)!important;fill:var(--pink-fg)!important}.wf-chart .node.ghost rect{fill:var(--bg)!important;stroke:var(--muted)!important;stroke-dasharray:5 4}.wf-chart .node.ghost .nodeLabel,.wf-chart .node.ghost text{color:var(--muted)!important;fill:var(--muted)!important}.wf-chart .cluster rect{fill:var(--soft)!important;stroke:var(--line)!important}.wf-chart .cluster .nodeLabel,.wf-chart .cluster-label text{color:var(--ink)!important;fill:var(--ink)!important;font-weight:600}.wf-chart .flowchart-link{stroke:var(--muted)!important}.wf-chart marker path,.wf-chart .arrowheadPath{fill:var(--muted)!important;stroke:var(--muted)!important}.wf-chart .edgeLabel,.wf-chart .edgeLabel p,.wf-chart .edgeLabel rect,.wf-chart .labelBkg{background:var(--bg)!important;background-color:var(--bg)!important;fill:var(--bg)!important;color:var(--muted)!important}.wf-step{border:1px solid var(--line);border-radius:var(--r-m);background:var(--bg);padding:var(--s3);margin:var(--s3) 0}.wf-step h4{margin:0 0 var(--s1);font-size:var(--fs-2)}.wf-step:target{border-color:var(--accent)}.wf-ref{border-left:3px solid var(--line);padding-left:var(--s3);margin:var(--s2) 0}.wf-ref p{margin:0;overflow-wrap:anywhere}.wf-ref .ref{margin-top:2px}.wf-facts{display:grid;grid-template-columns:minmax(8em,max-content) 1fr;gap:var(--s1) var(--s3);margin:var(--s2) 0}.wf-facts dt{font-weight:600}.wf-facts dd{margin:0;overflow-wrap:anywhere}.wf-ladder code{font-size:var(--fs-0)}.wf-obs caption{text-align:left;font-size:var(--fs-1);color:var(--muted);padding-bottom:var(--s1)}.wf-obs th{font-weight:600;white-space:nowrap}.wf-obs td{overflow-wrap:anywhere}.wf-dvo td{overflow-wrap:anywhere}.wf-chart .nodeLabel i{font-style:italic;font-size:var(--fs-0);opacity:.85}#wf-dlg{width:min(720px,94vw);max-height:86vh;border:1px solid var(--line);border-radius:var(--r-m);background:var(--bg);color:var(--ink);padding:0}#wf-dlg-x,.wf-zoom{font:inherit}#wf-dlg::backdrop{background:rgba(0,0,0,.45)}.wf-dlg-bar{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;padding:var(--s2) var(--s3);background:var(--bg);border-bottom:1px solid var(--line)}#wf-dlg-body{padding:0 var(--s3) var(--s3)}#wf-dlg-body .wf-step{border:0;padding:0;margin:var(--s3) 0 0}</style><style>.hiw-list li{overflow-wrap:anywhere}.hiw-list .kind{white-space:normal}</style>
<p class="meta">83 explanations are marked for a re-read.</p>
<p>pywidget is an iPhone and iPad app where a person writes a short Python script that becomes a widget on the Home Screen. The app holds the code editor, a Python interpreter and the person's projects. A separate small program, the widget extension, draws the widgets; iOS runs it apart from the app.</p>
<p>The app runs each script once, in the app, and saves the drawing it describes in a folder the app and the widget share. The widget reads that saved drawing and paints it; in any build that reaches the App Store it never runs Python itself.</p>
<h2 id="made-of">1. What the app is made of</h2>
<p>Xcode builds the app from separate pieces called targets. Arrows point from a piece to the pieces it is built with.</p>

<div class="wf-tools"><button type="button" class="btn wf-zoom" data-for="wf-made-of" aria-pressed="false" hidden><span title="Whether we may and can build it: our rules and banned areas, and a first version Idris can finish by Day 22. A subject off the Investors&#x27; list is noted, not dropped.">Fit</span> to width</button></div>
<div class="wf-chart" id="wf-made-of" data-src="wf-src-made-of"><p class="meta">Drawing the diagram...</p><noscript><p class="meta">The diagram is drawn by a script; the same facts are listed below.</p></noscript></div>
{% raw %}
<script type="text/plain" id="wf-src-made-of">flowchart LR
  subgraph n_Other["Other"]
    n_DeferredKit["DeferredKit<br/>framework"]
    n_DeferredKitAPI["DeferredKitAPI<br/>framework"]
    n_PyWidgetPreviewSandbox["PyWidgetPreviewSandbox<br/>extensionkit-extension"]
  end
  subgraph n_What_people_install["What people install"]
    n_PyWidget["PyWidget<br/>application"]
    n_PyWidgetExtension["PyWidgetExtension<br/>app-extension"]
  end
  subgraph n_Tests["Tests"]
    n_PyWidgetTests["PyWidgetTests<br/>bundle.unit-test"]
    n_PyWidgetUITests["PyWidgetUITests<br/>bundle.ui-testing"]
    n_UXDriver["UXDriver<br/>bundle.ui-testing"]
  end
  subgraph n_Code_the_app_is_built_with["Code the app is built with"]
    n_Runestone["Runestone<br/>library.static"]
    n_Runestone_Runestone["Runestone_Runestone<br/>bundle"]
    n_TreeSitter["TreeSitter<br/>library.static"]
    n_TreeSitterLanguages_TreeSitterPythonQueries["TreeSitterLanguages_TreeSitterPythonQueries<br/>bundle"]
    n_TreeSitterPython["TreeSitterPython<br/>library.static"]
    n_TreeSitterPythonQueries["TreeSitterPythonQueries<br/>library.static"]
    n_TreeSitterPythonRunestone["TreeSitterPythonRunestone<br/>library.static"]
  end
  n_DeferredKit --> n_DeferredKitAPI
  n_Python_xcframework[("Python.xcframework")]
  n_PyWidget --> n_Python_xcframework
  n_PyWidget --> n_DeferredKitAPI
  n_PyWidget --> n_DeferredKit
  n_PyWidget --> n_TreeSitter
  n_PyWidget --> n_TreeSitterPython
  n_PyWidget --> n_TreeSitterPythonQueries
  n_PyWidget --> n_Runestone
  n_PyWidget --> n_TreeSitterPythonRunestone
  n_PyWidget --> n_Runestone_Runestone
  n_PyWidget --> n_TreeSitterLanguages_TreeSitterPythonQueries
  n_PyWidget --> n_PyWidgetExtension
  n_PyWidget --> n_PyWidgetPreviewSandbox
  n_PyWidgetExtension --> n_Python_xcframework
  n_PyWidgetPreviewSandbox --> n_Python_xcframework
  n_PyWidgetTests --> n_PyWidget
  n_PyWidgetTests --> n_Python_xcframework
  n_PyWidgetUITests --> n_PyWidget
  n_Runestone --> n_TreeSitter
  n_TreeSitterPythonRunestone --> n_Runestone
  n_TreeSitterPythonRunestone --> n_TreeSitterPython
  n_TreeSitterPythonRunestone --> n_TreeSitterPythonQueries</script>
{% endraw %}
<h3>What the app is made of, as a list</h3>
<ol class="hiw-list"><li><strong>DeferredKit</strong> <span class="meta">(framework; uses DeferredKitAPI)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>DeferredKitAPI</strong> <span class="meta">(framework; uses no other target)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PyWidget</strong> <span class="meta">(application; uses Python.xcframework, DeferredKitAPI, DeferredKit, TreeSitter, TreeSitterPython, TreeSitterPythonQueries, Runestone, TreeSitterPythonRunestone, Runestone_Runestone, TreeSitterLanguages_TreeSitterPythonQueries, PyWidgetExtension, PyWidgetPreviewSandbox; also sdk GameKit.framework)</span><br>The app a person installs: the editor, the console, projects, the gallery and settings, with the Python interpreter and pywidget's own Python modules packed inside. The words the app's Swift code writes for a person to read (on a button, in a title, or spoken by VoiceOver) are in its String Catalog (Localizable.xcstrings), the one file a translation would be added to, each with its English exactly as the code writes it. Since 5 December none is missing. A check reads the code and fails when a new word has no entry, when an entry is no longer used, or when a sentence is joined from pieces inside one of those calls; the few words that must never be translated, such as the Python code drawn on the Pro screen, are marked in the code. The check cannot see a sentence put together in a variable first, so a few rows, such as a traceback's "main.py, line 4, in view", are still built in parts. The catalog is not built into the app yet, so it changes nothing a person sees today. The Settings screen keeps its words in a file of its own, settings-strings.json. Python's standard library goes in while the app is built. One build step copies it from the Python that pywidget ships, turns each of Python's compiled modules into a small signed framework (the only form iOS lets an app load), removes the modules the app must not ship, and, for a release build, packs the rest into one zip file. The same step then checks the result and stops the build if a banned module is still there or the size is off. A last build step, after everything else has been copied in, reads the whole finished app, the widget's part and any zip files too, and stops the build if a banned module came in another way. A folder counts as a module when Python could import it, even if the code sits a few folders further down, the same in a folder on disk and inside a zip file. The tests on the Mac run that same step for real, once for each set of files it reads, and keep what each run produced. A later test run with the same files reads that record instead of copying the 8,786 library files again, in any working copy: a record is filed under what those files contain, never under the folder they sit in, so a copy made for the next change reuses what an earlier copy made. On 20 November, with the Mac busy, that took the tests from more than ten minutes (stopped at their limit) to between one and four; a first run from a fresh copy took 437 seconds, and a second fresh copy then took 61. Change any of those files and the step runs again. If a test run is stopped partway, the copies it was working on are deleted when the next test run starts, so they do not fill the Mac's disk. <span class="kind amber" title="anchor project.yml PyWidget: was f8627304f26c, now 6b75123dbadd">The code changed after this was last checked.</span></li><li><strong>PyWidgetExtension</strong> <span class="meta">(app-extension; uses Python.xcframework; also sdk WidgetKit.framework, sdk SwiftUI.framework)</span><br>The widget extension: the small program iOS runs to draw pywidget's widgets on the Home Screen. It is shipped inside the app and reads what the app saved. <span class="kind amber" title="anchor project.yml PyWidgetExtension: was a217a53d92e4, now c0a8f0da05e4">The code changed after this was last checked.</span></li><li><strong>PyWidgetPreviewSandbox</strong> <span class="meta">(extensionkit-extension; uses Python.xcframework)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PyWidgetTests</strong> <span class="meta">(bundle.unit-test; uses PyWidget, Python.xcframework; also sdk StoreKitTest.framework)</span><br>The automated tests of the app's code, run on the Simulator before any build is shipped. <span class="kind amber" title="anchor project.yml PyWidgetTests: was f5976acb6f29, now a8de2accd9ae">The code changed after this was last checked.</span></li><li><strong>PyWidgetUITests</strong> <span class="meta">(bundle.ui-testing; uses PyWidget; also sdk StoreKitTest.framework)</span><br>The automated tests that open the app's screens and tap through them as a person would. <span class="kind amber" title="anchor project.yml PyWidgetUITests: was 8f0a2840e241, now 53390ad747ae">The code changed after this was last checked.</span></li><li><strong>Runestone</strong> <span class="meta">(library.static; uses TreeSitter)</span><br>The open-source text editor view the code editor is built on.</li><li><strong>Runestone_Runestone</strong> <span class="meta">(bundle; uses no other target)</span><br>The editor's own resources (its themes and privacy file), packed as a bundle.</li><li><strong>TreeSitter</strong> <span class="meta">(library.static; uses no other target)</span><br>The open-source parsing library the editor uses to understand code as it is typed.</li><li><strong>TreeSitterLanguages_TreeSitterPythonQueries</strong> <span class="meta">(bundle; uses no other target)</span><br>The colouring rule files themselves, packed as a bundle.</li><li><strong>TreeSitterPython</strong> <span class="meta">(library.static; uses no other target)</span><br>The Python grammar for that parser.</li><li><strong>TreeSitterPythonQueries</strong> <span class="meta">(library.static; uses no other target)</span><br>The rules that tell the editor which parts of Python code to colour, and how.</li><li><strong>TreeSitterPythonRunestone</strong> <span class="meta">(library.static; uses Runestone, TreeSitterPython, TreeSitterPythonQueries)</span><br>The small piece that connects the Python grammar to the editor view.</li><li><strong>UXDriver</strong> <span class="meta">(bundle.ui-testing; uses no other target)</span><br><span class="meta">No explanation written yet.</span></li></ol>
<h2 id="screens">2. Screens</h2>
<p>Every SwiftUI view in the app's App folder, grouped by folder. A view is a whole screen or a piece of one. Each window opens on AppShell, a tab bar with four tabs: Projects (home), Layouts, Gallery and Settings. The Projects tab's stack holds the editor, opened from a project; the other three tabs each hold their own screen. There is no Docs tab: the help pages are on the site. The diagram on this page draws this from the code: AppShell, and the screens it holds.</p>
<p class="meta">678 views in pywidget/ios/App/ (651 SwiftUI; slanted: UIKit wrapped for SwiftUI). Solid arrow: presents the other (sheet, cover or push); dotted: draws it inside itself.</p>
<div class="wf-tools"><button type="button" class="btn wf-zoom" data-for="wf-screens" aria-pressed="false" hidden>Fit to width</button></div>
<div class="wf-chart" id="wf-screens" data-src="wf-src-screens"><p class="meta">Drawing the diagram...</p><noscript><p class="meta">The diagram is drawn by a script; the same facts are listed below.</p></noscript></div>
{% raw %}
<script type="text/plain" id="wf-src-screens">flowchart LR
  subgraph n_f_App_AIEdit["App/AIEdit/"]
    n_AIEditSettingsRow["AIEditSettingsRow"]
    n_AIEditCardView["AIEditCardView"]
    n_AIEditFindingsShare["AIEditFindingsShare"]
    n_AIEditChatView["AIEditChatView"]
    n_AIEditChangeCard["AIEditChangeCard"]
    n_AIEditCardDiffLine["AIEditCardDiffLine"]
    n_AIEditChatProjectLine["AIEditChatProjectLine"]
    n_AIEditChatMore["AIEditChatMore"]
    n_AIEditChatHead["AIEditChatHead"]
    n_AIEditSourcesView["AIEditSourcesView"]
    n_AIEditSelectText["AIEditSelectText"]
    n_AIEditSelectableText[/"AIEditSelectableText"/]
    n_AIEditEntryButton["AIEditEntryButton"]
    n_AIEditFixButton["AIEditFixButton"]
    n_AIEditFramePanel["AIEditFramePanel"]
    n_AIEditFrameHead["AIEditFrameHead"]
    n_AIEditFrameSessions["AIEditFrameSessions"]
    n_AIEditBuilderTopButton["AIEditBuilderTopButton"]
    n_AIEditBuilderPanel["AIEditBuilderPanel"]
    n_BuilderChatEditingViews["BuilderChatEditingViews"]
    n_BuilderChatSetupView["BuilderChatSetupView"]
    n_AIEditPieceCard["AIEditPieceCard"]
    n_AIEditPieceAskCard["AIEditPieceAskCard"]
    n_AIEditPieceHead["AIEditPieceHead"]
    n_AIEditPieceValue["AIEditPieceValue"]
    n_AIEditPieceLines["AIEditPieceLines"]
    n_AIEditPiecePicture["AIEditPiecePicture"]
    n_AIEditPieceCode["AIEditPieceCode"]
    n_AIEditPieceChip["AIEditPieceChip"]
    n_AIEditSessionsView["AIEditSessionsView"]
    n_AIEditTopBarButton["AIEditTopBarButton"]
    n_AIEditSheetHost["AIEditSheetHost"]
    n_AIEditSheetContent["AIEditSheetContent"]
    n_AIEditDiffLine["AIEditDiffLine"]
    n_AIEditKeyAbout["AIEditKeyAbout"]
    n_AIEditKeySection["AIEditKeySection"]
    n_AIEditKeySettings["AIEditKeySettings"]
    n_AIEditKeyPage["AIEditKeyPage"]
  end
  subgraph n_f_App["App/"]
    n_AcknowledgementsView["AcknowledgementsView"]
    n_AckRow["AckRow"]
    n_NoticePage["NoticePage"]
    n_NoticeBlock["NoticeBlock"]
    n_ConsoleTextView[/"ConsoleTextView"/]
    n_ExamplesView["ExamplesView"]
    n_ScrollProbeControls["ScrollProbeControls"]
    n_LauncherWindowProbe[/"LauncherWindowProbe"/]
    n_LauncherSetUpSheet["LauncherSetUpSheet"]
    n_IDEScene["IDEScene"]
    n_ProjectMoveSummaryView["ProjectMoveSummaryView"]
    n_ContentView["ContentView"]
    n_ReplBar["ReplBar"]
    n_PromptField[/"PromptField"/]
    n_ConsoleBanner["ConsoleBanner"]
    n_HUDView["HUDView"]
    n_ConsoleHideButton["ConsoleHideButton"]
    n_ConsoleReopenButton["ConsoleReopenButton"]
    n_EditorZoomMenuRow["EditorZoomMenuRow"]
    n_SceneSessionProbe[/"SceneSessionProbe"/]
    n_SceneTitle[/"SceneTitle"/]
    n_SceneCounts[/"SceneCounts"/]
    n_StaleCheckView["StaleCheckView"]
    n_ThemeCheckView["ThemeCheckView"]
    n_WidgetActivityView["WidgetActivityView"]
    n_ActivityStripView["ActivityStripView"]
    n_LiftCardView["LiftCardView"]
    n_ActivityRowView["ActivityRowView"]
    n_RunDetailView["RunDetailView"]
    n_WidgetInstallView["WidgetInstallView"]
    n_WidgetRunView["WidgetRunView"]
  end
  subgraph n_f_App_Backup["App/Backup/"]
    n_ProjectCodeListView["ProjectCodeListView"]
    n_ProjectReachView["ProjectReachView"]
    n_RestoreSheet["RestoreSheet"]
  end
  subgraph n_f_App_Bridge["App/Bridge/"]
    n_HoldProbeView["HoldProbeView"]
  end
  subgraph n_f_App_Builder["App/Builder/"]
    n_AnimationFilesPicker[/"AnimationFilesPicker"/]
    n_AnimationInspector["AnimationInspector"]
    n_AnimationLayersSection["AnimationLayersSection"]
    n_BuilderAccentToggle["BuilderAccentToggle"]
    n_BuilderValueConnect["BuilderValueConnect"]
    n_BuilderPlaceAsk["BuilderPlaceAsk"]
    n_BuilderAddButton["BuilderAddButton"]
    n_BuilderAddPanel["BuilderAddPanel"]
    n_BuilderAddHeading["BuilderAddHeading"]
    n_BuilderAddRowLabel["BuilderAddRowLabel"]
    n_BuilderAddSearchField["BuilderAddSearchField"]
    n_BuilderFollowSection["BuilderFollowSection"]
    n_BuilderBoardSection["BuilderBoardSection"]
    n_BuilderBoardTracksRow["BuilderBoardTracksRow"]
    n_BuilderButtonArgsSection["BuilderButtonArgsSection"]
    n_BuilderCanvasScreen["BuilderCanvasScreen"]
    n_BuilderCanvasView["BuilderCanvasView"]
    n_BuilderCanvasWell["BuilderCanvasWell"]
    n_BuilderTestButton["BuilderTestButton"]
    n_BuilderTestLine["BuilderTestLine"]
    n_BuilderChartSection["BuilderChartSection"]
    n_BuilderChartLineRow["BuilderChartLineRow"]
    n_BuilderChartFormRow["BuilderChartFormRow"]
    n_BuilderChartSeriesSection["BuilderChartSeriesSection"]
    n_BuilderChartFieldMenu["BuilderChartFieldMenu"]
    n_BuilderChartSeriesName["BuilderChartSeriesName"]
    n_BuilderChartAcrossEnd["BuilderChartAcrossEnd"]
    n_BuilderCodeDisplayView["BuilderCodeDisplayView"]
    n_BuilderCodeHandle["BuilderCodeHandle"]
    n_BuilderCodeFoldedStrip["BuilderCodeFoldedStrip"]
    n_BuilderColumnHandle["BuilderColumnHandle"]
    n_BuilderCodeFunctionBar["BuilderCodeFunctionBar"]
    n_BuilderRunWithField["BuilderRunWithField"]
    n_BuilderCodeNote["BuilderCodeNote"]
    n_BuilderViewButton["BuilderViewButton"]
    n_BuilderViewPicker["BuilderViewPicker"]
    n_BuilderEditingViews["BuilderEditingViews"]
    n_BuilderCodeView["BuilderCodeView"]
    n_BuilderCodeBody["BuilderCodeBody"]
    n_BuilderOwnStage["BuilderOwnStage"]
    n_BuilderCodeFileBar["BuilderCodeFileBar"]
    n_BuilderReadOnlyButton["BuilderReadOnlyButton"]
    n_BuilderColorWell[/"BuilderColorWell"/]
    n_BuilderConnectSheet["BuilderConnectSheet"]
    n_BuilderControlPreview["BuilderControlPreview"]
    n_BuilderControlRows["BuilderControlRows"]
    n_BuilderCutRow["BuilderCutRow"]
    n_BuilderTintRow["BuilderTintRow"]
    n_BuilderLayerFromRows["BuilderLayerFromRows"]
    n_BuilderDataTab["BuilderDataTab"]
    n_BuilderDataPanel["BuilderDataPanel"]
    n_BuilderDataRow["BuilderDataRow"]
    n_BuilderDataRowLook["BuilderDataRowLook"]
    n_BuilderDataReach["BuilderDataReach"]
    n_BuilderDataCardPage["BuilderDataCardPage"]
    n_BuilderDataNowHeading["BuilderDataNowHeading"]
    n_BuilderDataAdd["BuilderDataAdd"]
    n_BuilderAskAIRow["BuilderAskAIRow"]
    n_BuilderDataValueRow["BuilderDataValueRow"]
    n_BuilderFileView["BuilderFileView"]
    n_DesignCodeView[/"DesignCodeView"/]
    n_BuilderDisplayStrip["BuilderDisplayStrip"]
    n_BuilderDisplayMenu["BuilderDisplayMenu"]
    n_BuilderFillWidthPicker["BuilderFillWidthPicker"]
    n_BuilderGaugeInsideLook["BuilderGaugeInsideLook"]
    n_BuilderFollowDataRow["BuilderFollowDataRow"]
    n_BuilderFollowWhy["BuilderFollowWhy"]
    n_BuilderFollowChoiceMenu["BuilderFollowChoiceMenu"]
    n_BuilderFollowSheet["BuilderFollowSheet"]
    n_BuilderFollowConnect["BuilderFollowConnect"]
    n_BuilderTryBar["BuilderTryBar"]
    n_BuilderFollowNumberField["BuilderFollowNumberField"]
    n_BuilderFollowSymbolPick["BuilderFollowSymbolPick"]
    n_BuilderFollowingRows["BuilderFollowingRows"]
    n_BuilderFollowStrip["BuilderFollowStrip"]
    n_BuilderFormulaSwatch["BuilderFormulaSwatch"]
    n_BuilderFormulaSheet["BuilderFormulaSheet"]
    n_BuilderNewFormulaRow["BuilderNewFormulaRow"]
    n_BuilderFunctionOpenRow["BuilderFunctionOpenRow"]
    n_BuilderFunctionOpenLabel["BuilderFunctionOpenLabel"]
    n_BuilderRefreshRows["BuilderRefreshRows"]
    n_BuilderGaugeSection["BuilderGaugeSection"]
    n_BuilderImageSection["BuilderImageSection"]
    n_BuilderInvisibleRow["BuilderInvisibleRow"]
    n_BuilderInvisibleSheet["BuilderInvisibleSheet"]
    n_BuilderLayerDataFiles["BuilderLayerDataFiles"]
    n_BuilderDataFileView["BuilderDataFileView"]
    n_BuilderDataPicker["BuilderDataPicker"]
    n_BuilderChoiceRow["BuilderChoiceRow"]
    n_BuilderDataMenu["BuilderDataMenu"]
    n_BuilderLayerList["BuilderLayerList"]
    n_BuilderHiddenNote["BuilderHiddenNote"]
    n_BuilderLayerRow["BuilderLayerRow"]
    n_BuilderRowHead["BuilderRowHead"]
    n_BuilderMovesMenu["BuilderMovesMenu"]
    n_BuilderRowSettings["BuilderRowSettings"]
    n_BuilderGroupLine["BuilderGroupLine"]
    n_BuilderRowAdvanced["BuilderRowAdvanced"]
    n_BuilderNameField["BuilderNameField"]
    n_BuilderTypedInSight[/"BuilderTypedInSight"/]
    n_BuilderWordsField["BuilderWordsField"]
    n_FlowChips["FlowChips"]
    n_BuilderFormatPicker["BuilderFormatPicker"]
    n_BuilderTimeZonePicker["BuilderTimeZonePicker"]
    n_BuilderDecimalsPicker["BuilderDecimalsPicker"]
    n_BuilderCurrencyPicker["BuilderCurrencyPicker"]
    n_BuilderSuffixField["BuilderSuffixField"]
    n_BuilderUnitField["BuilderUnitField"]
    n_BuilderAlignControl["BuilderAlignControl"]
    n_BuilderSettingNumber["BuilderSettingNumber"]
    n_BuilderLookNumber["BuilderLookNumber"]
    n_BuilderStepperField["BuilderStepperField"]
    n_BuilderOpacityRow["BuilderOpacityRow"]
    n_BuilderPaintRow["BuilderPaintRow"]
    n_BuilderShowsAt["BuilderShowsAt"]
    n_BuilderEdgesToggle["BuilderEdgesToggle"]
    n_BuilderStaleAfterRow["BuilderStaleAfterRow"]
    n_BuilderSavingBadge["BuilderSavingBadge"]
    n_BuilderLetterWidthRow["BuilderLetterWidthRow"]
    n_BuilderTextColorRow["BuilderTextColorRow"]
    n_BuilderFadeSheet["BuilderFadeSheet"]
    n_BuilderLetterFadeRow["BuilderLetterFadeRow"]
    n_BuilderLetterMenu["BuilderLetterMenu"]
    n_BuilderNoteMark["BuilderNoteMark"]
    n_BuilderTextNotes["BuilderTextNotes"]
    n_BuilderLetterSheet["BuilderLetterSheet"]
    n_BuilderLetterSection["BuilderLetterSection"]
    n_BuilderLinkedRowLine["BuilderLinkedRowLine"]
    n_BuilderLinkedButton["BuilderLinkedButton"]
    n_BuilderLinkedBox["BuilderLinkedBox"]
    n_BuilderLinkedMakeRow["BuilderLinkedMakeRow"]
    n_BuilderLinkedAddGroup["BuilderLinkedAddGroup"]
    n_BuilderLinkedEditLine["BuilderLinkedEditLine"]
    n_BuilderLinkedEditHead["BuilderLinkedEditHead"]
    n_BuilderLinkedHead["BuilderLinkedHead"]
    n_BuilderLinkedDim["BuilderLinkedDim"]
    n_BuilderLinkedUpdateSheet["BuilderLinkedUpdateSheet"]
    n_BuilderLinkedAfterSlot["BuilderLinkedAfterSlot"]
    n_BuilderLinkedCopySection["BuilderLinkedCopySection"]
    n_BuilderLinkedMakeSection["BuilderLinkedMakeSection"]
    n_BuilderLinkedAddSection["BuilderLinkedAddSection"]
    n_BuilderListSection["BuilderListSection"]
    n_BuilderListFieldSection["BuilderListFieldSection"]
    n_BuilderListDaysRows["BuilderListDaysRows"]
    n_BuilderListWhichSection["BuilderListWhichSection"]
    n_BuilderWhichTyped["BuilderWhichTyped"]
    n_BuilderReadOnlyTag["BuilderReadOnlyTag"]
    n_BuilderLockedNote["BuilderLockedNote"]
    n_BuilderLockedText[/"BuilderLockedText"/]
    n_BuilderMatchActionSection["BuilderMatchActionSection"]
    n_BuilderEditFunctionRow["BuilderEditFunctionRow"]
    n_BuilderPageSection["BuilderPageSection"]
    n_BuilderSettingsSection["BuilderSettingsSection"]
    n_BuilderIconRow["BuilderIconRow"]
    n_BuilderIconGrid["BuilderIconGrid"]
    n_BuilderPageSetup["BuilderPageSetup"]
    n_BuilderScriptSetup["BuilderScriptSetup"]
    n_BuilderPartsScreen["BuilderPartsScreen"]
    n_BuilderPartsDestination["BuilderPartsDestination"]
    n_BuilderPartsTitle["BuilderPartsTitle"]
    n_BuilderPartsList["BuilderPartsList"]
    n_BuilderPatternSection["BuilderPatternSection"]
    n_BuilderPostScoreButton["BuilderPostScoreButton"]
    n_BuilderPreviewView["BuilderPreviewView"]
    n_BuilderPreviewTile["BuilderPreviewTile"]
    n_BuilderProjectFileList["BuilderProjectFileList"]
    n_BuilderProjectFileRow["BuilderProjectFileRow"]
    n_BuilderCodeWatch["BuilderCodeWatch"]
    n_BuilderPythonSettingsCard["BuilderPythonSettingsCard"]
    n_BuilderPythonSettingRow["BuilderPythonSettingRow"]
    n_BuilderPythonSection["BuilderPythonSection"]
    n_BuilderPythonShelfWatch["BuilderPythonShelfWatch"]
    n_BuilderPythonList["BuilderPythonList"]
    n_BuilderQRCodeField["BuilderQRCodeField"]
    n_BuilderRefreshWatch["BuilderRefreshWatch"]
    n_BuilderRenameSheet["BuilderRenameSheet"]
    n_BuilderPlainChoice["BuilderPlainChoice"]
    n_BuilderWorksOn["BuilderWorksOn"]
    n_BuilderRowNameRow["BuilderRowNameRow"]
    n_BuilderRulesActionSection["BuilderRulesActionSection"]
    n_BuilderScreen["BuilderScreen"]
    n_BuilderScreenDone["BuilderScreenDone"]
    n_BuilderScreenSaveLine["BuilderScreenSaveLine"]
    n_BuilderFilesWatch["BuilderFilesWatch"]
    n_BuilderDraftView["BuilderDraftView"]
    n_BuilderSizePicker["BuilderSizePicker"]
    n_BuilderSetupDisplay["BuilderSetupDisplay"]
    n_BuilderCodeOnlyView["BuilderCodeOnlyView"]
    n_BuilderDrawingLine["BuilderDrawingLine"]
    n_BuilderScriptMore["BuilderScriptMore"]
    n_BuilderCodePartScreen["BuilderCodePartScreen"]
    n_BuilderSettingsHeading["BuilderSettingsHeading"]
    n_BuilderAddSettingRow["BuilderAddSettingRow"]
    n_BuilderSettingOpen["BuilderSettingOpen"]
    n_BuilderSettingPage["BuilderSettingPage"]
    n_BuilderSettingForm["BuilderSettingForm"]
    n_BuilderSetupBuilderSection["BuilderSetupBuilderSection"]
    n_BuilderSetupPanel["BuilderSetupPanel"]
    n_BuilderSetupTab["BuilderSetupTab"]
    n_BuilderShapeMapRows["BuilderShapeMapRows"]
    n_BuilderMapPaintRow["BuilderMapPaintRow"]
    n_BuilderShapeMapLine["BuilderShapeMapLine"]
    n_BuilderShapeMapData["BuilderShapeMapData"]
    n_BuilderMapLostLine["BuilderMapLostLine"]
    n_BuilderMapShowsSheet["BuilderMapShowsSheet"]
    n_BuilderMapTick["BuilderMapTick"]
    n_BuilderMapCountriesSheet["BuilderMapCountriesSheet"]
    n_BuilderShapePointsSheet["BuilderShapePointsSheet"]
    n_BuilderShapePointBadge["BuilderShapePointBadge"]
    n_BuilderShapePointNumber["BuilderShapePointNumber"]
    n_BuilderShapePointRow["BuilderShapePointRow"]
    n_BuilderShapeSection["BuilderShapeSection"]
    n_BuilderSharedForm["BuilderSharedForm"]
    n_BuilderSharedButton["BuilderSharedButton"]
    n_BuilderStagePinch[/"BuilderStagePinch"/]
    n_BuilderStagePager["BuilderStagePager"]
    n_BuilderBlankSize["BuilderBlankSize"]
    n_BuilderStagePagesStrip["BuilderStagePagesStrip"]
    n_BuilderStageAddPage["BuilderStageAddPage"]
    n_BuilderCopyButton["BuilderCopyButton"]
    n_BuilderRulesThen["BuilderRulesThen"]
    n_BuilderStateShow["BuilderStateShow"]
    n_BuilderSteerSwatch["BuilderSteerSwatch"]
    n_BuilderStylePanel["BuilderStylePanel"]
    n_BuilderPointField["BuilderPointField"]
    n_BuilderContrastHint["BuilderContrastHint"]
    n_BuilderFitSection["BuilderFitSection"]
    n_BuilderGlyphSection["BuilderGlyphSection"]
    n_BuilderPriorityRow["BuilderPriorityRow"]
    n_BuilderMotionRow["BuilderMotionRow"]
    n_BuilderOutlineSection["BuilderOutlineSection"]
    n_BuilderTurnSection["BuilderTurnSection"]
    n_BuilderEdgePaddingSection["BuilderEdgePaddingSection"]
    n_BuilderLinkSection["BuilderLinkSection"]
    n_BuilderPageAddress["BuilderPageAddress"]
    n_BuilderGradientRow["BuilderGradientRow"]
    n_BuilderShadowRow["BuilderShadowRow"]
    n_BuilderShapePointsRow["BuilderShapePointsRow"]
    n_BuilderThemeButton["BuilderThemeButton"]
    n_BuilderThemePanel["BuilderThemePanel"]
    n_BuilderThemeSwatchTile["BuilderThemeSwatchTile"]
    n_BuilderThemeWell["BuilderThemeWell"]
    n_BuilderThemeValuePage["BuilderThemeValuePage"]
    n_BuilderLayerThemeSection["BuilderLayerThemeSection"]
    n_BuilderTopBack["BuilderTopBack"]
    n_BuilderTopTitle["BuilderTopTitle"]
    n_BuilderSaveLine["BuilderSaveLine"]
    n_BuilderDoneButton["BuilderDoneButton"]
    n_BuilderTypefaceSheet["BuilderTypefaceSheet"]
    n_BuilderWebDataForm["BuilderWebDataForm"]
    n_BuilderWholeWidgetRows["BuilderWholeWidgetRows"]
    n_BuilderWrittenPicker["BuilderWrittenPicker"]
    n_DataTestView["DataTestView"]
    n_NewProjectSheet["NewProjectSheet"]
  end
  subgraph n_f_App_Device["App/Device/"]
    n_PromptPickView["PromptPickView"]
    n_PromptFormView["PromptFormView"]
  end
  subgraph n_f_App_Editor["App/Editor/"]
    n_ConsoleEditor[/"ConsoleEditor"/]
    n_ConsoleRunsLogView["ConsoleRunsLogView"]
    n_ConsoleRunRow["ConsoleRunRow"]
    n_ConsoleHeader["ConsoleHeader"]
    n_ConsoleStateLine["ConsoleStateLine"]
    n_ConsoleGrabber["ConsoleGrabber"]
    n_EditorAIEditMenuRow["EditorAIEditMenuRow"]
    n_EditorAIEditTopButton["EditorAIEditTopButton"]
    n_EditorBenchView[/"EditorBenchView"/]
    n_EditorCheckView[/"EditorCheckView"/]
    n_EditorPanel["EditorPanel"]
    n_EditorPill["EditorPill"]
    n_EditorStopButton["EditorStopButton"]
    n_EditorRunMenu["EditorRunMenu"]
    n_EditorPreviewPane["EditorPreviewPane"]
    n_LaneReadoutStrip["LaneReadoutStrip"]
    n_LaneReadoutRow["LaneReadoutRow"]
    n_LaneReadoutPopover["LaneReadoutPopover"]
    n_ImportHintView["ImportHintView"]
    n_TracebackCardView["TracebackCardView"]
  end
  subgraph n_f_App_Gallery["App/Gallery/"]
    n_GalleryAddSheet["GalleryAddSheet"]
    n_GalleryChip["GalleryChip"]
    n_GalleryChipRow["GalleryChipRow"]
    n_GalleryFiltersChip["GalleryFiltersChip"]
    n_GalleryOnChips["GalleryOnChips"]
    n_GalleryFoldedFilters["GalleryFoldedFilters"]
    n_GalleryModeSwitch["GalleryModeSwitch"]
    n_GalleryFilterControls["GalleryFilterControls"]
    n_GalleryFiltersSheet["GalleryFiltersSheet"]
    n_GalleryFilterColumn["GalleryFilterColumn"]
    n_GalleryBadges["GalleryBadges"]
    n_GalleryResultRow["GalleryResultRow"]
    n_GallerySetRow["GallerySetRow"]
    n_GalleryOfferRow["GalleryOfferRow"]
    n_GalleryNoResults["GalleryNoResults"]
    n_GalleryEmptyState["GalleryEmptyState"]
    n_GalleryFactRows["GalleryFactRows"]
    n_LayoutPresetPhone["LayoutPresetPhone"]
    n_GalleryLayoutPage["GalleryLayoutPage"]
    n_GalleryLayoutsShelf["GalleryLayoutsShelf"]
    n_LayoutGotStrip["LayoutGotStrip"]
    n_LayoutWaitingStrip["LayoutWaitingStrip"]
    n_LayoutFoot["LayoutFoot"]
    n_PagerDots["PagerDots"]
    n_PagerWell["PagerWell"]
    n_GalleryPickOwnList["GalleryPickOwnList"]
    n_GalleryPickOwnTile["GalleryPickOwnTile"]
    n_GalleryPickOpen["GalleryPickOpen"]
    n_GalleryPickFront["GalleryPickFront"]
    n_GalleryPickTile["GalleryPickTile"]
    n_GalleryPickNothing["GalleryPickNothing"]
    n_GallerySetCard["GallerySetCard"]
    n_GallerySetPicture["GallerySetPicture"]
    n_GallerySetPage["GallerySetPage"]
    n_GallerySetTile["GallerySetTile"]
    n_GalleryWell["GalleryWell"]
    n_GalleryView["GalleryView"]
    n_GalleryTile["GalleryTile"]
    n_TestWidgetsSection["TestWidgetsSection"]
    n_TestWidgetDetail["TestWidgetDetail"]
    n_GalleryDetailView["GalleryDetailView"]
    n_ShowcaseWell["ShowcaseWell"]
    n_TourDatePage["TourDatePage"]
  end
  subgraph n_f_App_Gallery_Showcase["App/Gallery/Showcase/"]
    n_ShowcaseFrontFace["ShowcaseFrontFace"]
    n_ShowcaseFrontPage["ShowcaseFrontPage"]
    n_ShowcaseFrontHeader["ShowcaseFrontHeader"]
    n_ShowcaseFrontMaker["ShowcaseFrontMaker"]
    n_ShowcaseFrontOwned["ShowcaseFrontOwned"]
    n_ShowcaseFrontLead["ShowcaseFrontLead"]
    n_ShowcaseFrontWords["ShowcaseFrontWords"]
    n_ShowcaseFrontWhy["ShowcaseFrontWhy"]
    n_ShowcaseFrontBand["ShowcaseFrontBand"]
    n_ShowcaseFrontRule["ShowcaseFrontRule"]
    n_ShowcaseFrontSide["ShowcaseFrontSide"]
    n_ShowcaseFrontHeading["ShowcaseFrontHeading"]
    n_ShowcaseFrontTile["ShowcaseFrontTile"]
    n_ShowcaseFrontSaid["ShowcaseFrontSaid"]
    n_ShowcaseFrontEnd["ShowcaseFrontEnd"]
    n_ShowcaseOwnPage["ShowcaseOwnPage"]
    n_ShowcaseGetFoot["ShowcaseGetFoot"]
    n_ShowcaseDrawing["ShowcaseDrawing"]
    n_ShowcaseScreen["ShowcaseScreen"]
    n_ShowcaseTouch["ShowcaseTouch"]
    n_Piece[/"Piece"/]
    n_ShowcaseStageView["ShowcaseStageView"]
    n_ShowcaseStageBack["ShowcaseStageBack"]
    n_ShowcaseName["ShowcaseName"]
    n_ShowcaseShapes["ShowcaseShapes"]
    n_ShowcaseDeck["ShowcaseDeck"]
    n_ShowcaseTile["ShowcaseTile"]
    n_ShowcaseNumbers["ShowcaseNumbers"]
    n_ShowcaseStars["ShowcaseStars"]
    n_ShowcaseAbout["ShowcaseAbout"]
    n_ShowcaseHead["ShowcaseHead"]
    n_ShowcaseRemixes["ShowcaseRemixes"]
    n_ShowcaseReviews["ShowcaseReviews"]
    n_ShowcaseDetails["ShowcaseDetails"]
    n_ShowcasePageFoot["ShowcasePageFoot"]
    n_ShowcaseBy["ShowcaseBy"]
    n_ShowcaseSentenceShut["ShowcaseSentenceShut"]
    n_ShowcaseSentenceWord["ShowcaseSentenceWord"]
    n_ShowcaseSentenceUp["ShowcaseSentenceUp"]
    n_ShowcaseSentenceShow["ShowcaseSentenceShow"]
    n_ShowcaseSentenceChoices["ShowcaseSentenceChoices"]
    n_ShowcaseSentenceTyping["ShowcaseSentenceTyping"]
    n_ShowcaseSentenceTyped["ShowcaseSentenceTyped"]
    n_ShowcaseSentenceAnswer["ShowcaseSentenceAnswer"]
    n_ShowcaseSentencePage["ShowcaseSentencePage"]
    n_ShowcaseSentenceTile["ShowcaseSentenceTile"]
    n_ShowcaseSentencePicture["ShowcaseSentencePicture"]
    n_ShowcaseSentenceNearLine["ShowcaseSentenceNearLine"]
    n_ShowcaseSentenceRound["ShowcaseSentenceRound"]
    n_ShowcaseSentenceButton["ShowcaseSentenceButton"]
    n_ShowcaseSentenceBeside["ShowcaseSentenceBeside"]
    n_ShowcaseScenery["ShowcaseScenery"]
    n_ShowcaseTab["ShowcaseTab"]
    n_ShowcaseNoteView["ShowcaseNoteView"]
    n_ShowcaseSwitchRow["ShowcaseSwitchRow"]
    n_ShowcaseTicks["ShowcaseTicks"]
    n_ShowcaseTurnButton["ShowcaseTurnButton"]
    n_ShowcaseTurnLine["ShowcaseTurnLine"]
    n_ShowcaseFootWords["ShowcaseFootWords"]
    n_ShowcaseFollows[/"ShowcaseFollows"/]
  end
  subgraph n_f_App_History["App/History/"]
    n_ProjectHistoryView["ProjectHistoryView"]
    n_ProjectVersionRow["ProjectVersionRow"]
    n_ProjectVersionView["ProjectVersionView"]
    n_ProjectVersionFileView["ProjectVersionFileView"]
  end
  subgraph n_f_App_Home["App/Home/"]
    n_HomeCardFace["HomeCardFace"]
    n_HomePicture["HomePicture"]
    n_HomeView["HomeView"]
    n_HomeItemScreen["HomeItemScreen"]
    n_HomeItemOpen["HomeItemOpen"]
    n_HomeList["HomeList"]
    n_HomeChips["HomeChips"]
    n_HomeSplitLine["HomeSplitLine"]
    n_HomeEmpty["HomeEmpty"]
    n_HomeNewSheet["HomeNewSheet"]
    n_HomeSplitGround["HomeSplitGround"]
  end
  subgraph n_f_App_Invisible["App/Invisible/"]
    n_InvisibleSettingsRow["InvisibleSettingsRow"]
    n_InvisibleScreenshotView["InvisibleScreenshotView"]
    n_InvisiblePickerRow["InvisiblePickerRow"]
  end
  subgraph n_f_App_Launcher["App/Launcher/"]
    n_LauncherTile["LauncherTile"]
    n_LauncherSettingsRow["LauncherSettingsRow"]
    n_LauncherAppsView["LauncherAppsView"]
    n_LauncherSlotRow["LauncherSlotRow"]
    n_LauncherSlotSheet["LauncherSlotSheet"]
    n_LauncherAppChooser["LauncherAppChooser"]
    n_LauncherSymbolGrid["LauncherSymbolGrid"]
    n_LauncherPickPage["LauncherPickPage"]
    n_LauncherPickPart["LauncherPickPart"]
  end
  subgraph n_f_App_Layouts["App/Layouts/"]
    n_HomeScreenGuidePage["HomeScreenGuidePage"]
    n_HomeScreenGuideSheet["HomeScreenGuideSheet"]
    n_HomeScreenScreen["HomeScreenScreen"]
    n_LayoutAddSheet["LayoutAddSheet"]
    n_LayoutWidgetPicker["LayoutWidgetPicker"]
    n_LayoutSizeStep["LayoutSizeStep"]
    n_LayoutShortcutSheet["LayoutShortcutSheet"]
    n_LayoutAppSearchList["LayoutAppSearchList"]
    n_LayoutBackgroundSheet["LayoutBackgroundSheet"]
    n_LayoutBackgroundPicture["LayoutBackgroundPicture"]
    n_LayoutBackgroundNotes["LayoutBackgroundNotes"]
    n_LayoutShapeRow["LayoutShapeRow"]
    n_LayoutColoursRow["LayoutColoursRow"]
    n_LayoutBackgroundColours["LayoutBackgroundColours"]
    n_LayoutChatStart["LayoutChatStart"]
    n_LayoutDescribe["LayoutDescribe"]
    n_LayoutAppsStep["LayoutAppsStep"]
    n_LayoutAppsSheet["LayoutAppsSheet"]
    n_LayoutEditorDebugView["LayoutEditorDebugView"]
    n_LayoutEditorView["LayoutEditorView"]
    n_LayoutSwapSheet["LayoutSwapSheet"]
    n_LayoutOpenWindowProbe[/"LayoutOpenWindowProbe"/]
    n_LayoutOpenSheet["LayoutOpenSheet"]
    n_LayoutPageMore["LayoutPageMore"]
    n_LayoutNoteLine["LayoutNoteLine"]
    n_LayoutSelectedLineView["LayoutSelectedLineView"]
    n_LayoutPageFoot["LayoutPageFoot"]
    n_LayoutPageSwipe[/"LayoutPageSwipe"/]
    n_LayoutPlaceFace["LayoutPlaceFace"]
    n_LayoutPlaceNote["LayoutPlaceNote"]
    n_LayoutPlaceFoot["LayoutPlaceFoot"]
    n_LayoutPlacingButtonView["LayoutPlacingButtonView"]
    n_LayoutPlacingPage["LayoutPlacingPage"]
    n_LayoutPlacingCard["LayoutPlacingCard"]
    n_LayoutPlacingMarks["LayoutPlacingMarks"]
    n_LayoutPlacingPhone["LayoutPlacingPhone"]
    n_LayoutReplaceSheet["LayoutReplaceSheet"]
    n_LayoutShareDebugView["LayoutShareDebugView"]
    n_LayoutSharePicture["LayoutSharePicture"]
    n_LayoutSharePage["LayoutSharePage"]
    n_LayoutShareSheet["LayoutShareSheet"]
    n_LayoutShareRule["LayoutShareRule"]
    n_LayoutShareLabel["LayoutShareLabel"]
    n_LayoutShareLine["LayoutShareLine"]
    n_LayoutShareSwitch["LayoutShareSwitch"]
    n_LayoutShareFoot["LayoutShareFoot"]
    n_LayoutShareSystemSheet[/"LayoutShareSystemSheet"/]
    n_LayoutStepPicture["LayoutStepPicture"]
    n_LayoutTileGlyph["LayoutTileGlyph"]
    n_LayoutBoxGlyph["LayoutBoxGlyph"]
    n_LayoutTiledWell["LayoutTiledWell"]
    n_LayoutPageWaves["LayoutPageWaves"]
    n_LayoutWidgetView["LayoutWidgetView"]
    n_LayoutsTab["LayoutsTab"]
    n_LayoutsTabEmpty["LayoutsTabEmpty"]
    n_CurrentLayoutCard["CurrentLayoutCard"]
    n_SmallLayoutCard["SmallLayoutCard"]
  end
  subgraph n_f_App_Pages["App/Pages/"]
    n_PlacePicker["PlacePicker"]
    n_LocationOffRow["LocationOffRow"]
    n_ProjectPageScreen["ProjectPageScreen"]
    n_PageCanvas["PageCanvas"]
    n_PictureChoiceRow["PictureChoiceRow"]
    n_SettingsPage["SettingsPage"]
    n_ToggleRow["ToggleRow"]
    n_ChoiceRow["ChoiceRow"]
    n_AppRow["AppRow"]
    n_SymbolRow["SymbolRow"]
    n_TextRow["TextRow"]
    n_PlaceRow["PlaceRow"]
    n_TimeRow["TimeRow"]
    n_PickRow["PickRow"]
    n_ItemEditor["ItemEditor"]
    n_ItemFieldRow["ItemFieldRow"]
    n_WeekDots["WeekDots"]
    n_DaysRow["DaysRow"]
  end
  subgraph n_f_App_Pictures["App/Pictures/"]
    n_TreePicture["TreePicture"]
  end
  subgraph n_f_App_Projects["App/Projects/"]
    n_AppShell["AppShell"]
    n_FirstRunQuestion["FirstRunQuestion"]
    n_StartTile["StartTile"]
    n_BlocksPlaceholder["BlocksPlaceholder"]
    n_WidgetTapNoticeView["WidgetTapNoticeView"]
    n_WidgetSetUpSheet["WidgetSetUpSheet"]
    n_WidgetSetUpField["WidgetSetUpField"]
    n_NeedsSetupCard["NeedsSetupCard"]
    n_NeedsSetupCards["NeedsSetupCards"]
    n_PageChoiceList["PageChoiceList"]
    n_ProjectAnswersSection["ProjectAnswersSection"]
    n_ProjectBrowser["ProjectBrowser"]
    n_ProjectCardsList["ProjectCardsList"]
    n_ProjectMoveSheet["ProjectMoveSheet"]
    n_ProjectCard["ProjectCard"]
    n_ProjectCardField["ProjectCardField"]
    n_ProjectPartTile["ProjectPartTile"]
    n_ProjectPartLocked["ProjectPartLocked"]
    n_ProjectNotDrawn["ProjectNotDrawn"]
    n_ProjectScriptLines["ProjectScriptLines"]
    n_ProjectGalleryCaption["ProjectGalleryCaption"]
    n_ProjectLockedTile["ProjectLockedTile"]
    n_ProjectMissingCard["ProjectMissingCard"]
    n_ProjectMatchedName["ProjectMatchedName"]
    n_ProjectChips["ProjectChips"]
    n_ProjectColorsSheet["ProjectColorsSheet"]
    n_ProjectLayersBadge["ProjectLayersBadge"]
    n_ProjectPartsSections["ProjectPartsSections"]
    n_ProjectPartRow["ProjectPartRow"]
    n_ProjectPartsEmpty["ProjectPartsEmpty"]
    n_ProjectPutOnHomeRow["ProjectPutOnHomeRow"]
    n_ProjectFailingBadge["ProjectFailingBadge"]
    n_ProjectFolderRow["ProjectFolderRow"]
    n_ProjectCompactRow["ProjectCompactRow"]
    n_ProjectChoiceCircle["ProjectChoiceCircle"]
    n_ProjectChosenRule["ProjectChosenRule"]
    n_ProjectViewToggle["ProjectViewToggle"]
    n_ProjectSortMenu["ProjectSortMenu"]
    n_ProjectPathRow["ProjectPathRow"]
    n_ProjectUndoNote["ProjectUndoNote"]
    n_ProjectLastRunsRow["ProjectLastRunsRow"]
    n_ProjectMainImportBadge["ProjectMainImportBadge"]
    n_ProjectPreviewsHeader["ProjectPreviewsHeader"]
    n_ProjectSetupSection["ProjectSetupSection"]
    n_CopySettingsPage["CopySettingsPage"]
    n_ProjectsView["ProjectsView"]
    n_MissingProjectView["MissingProjectView"]
    n_ProjectFilesView["ProjectFilesView"]
    n_ProjectPageView["ProjectPageView"]
    n_ReadOnlyCodeView[/"ReadOnlyCodeView"/]
    n_ShareSheet[/"ShareSheet"/]
    n_ImportingBadge["ImportingBadge"]
    n_ReceivedPageView["ReceivedPageView"]
    n_ReceivedParts["ReceivedParts"]
    n_ReceivedRow["ReceivedRow"]
    n_ReceivedChevron["ReceivedChevron"]
    n_ReceivedAddressRow["ReceivedAddressRow"]
    n_ReceivedFoot["ReceivedFoot"]
    n_ReceivedButton["ReceivedButton"]
    n_ReceivedQuestion["ReceivedQuestion"]
    n_ReceivedCodeView["ReceivedCodeView"]
    n_ReceivedCopyAll["ReceivedCopyAll"]
    n_ReceivedTile["ReceivedTile"]
    n_ReceivedLargePicture["ReceivedLargePicture"]
    n_SendSheet["SendSheet"]
    n_SendText["SendText"]
    n_SendBar["SendBar"]
    n_SendArrow["SendArrow"]
    n_SendChoice["SendChoice"]
    n_SendSettingRow["SendSettingRow"]
    n_SendFieldView["SendFieldView"]
    n_SendRows["SendRows"]
    n_SendPicture["SendPicture"]
    n_SendTile["SendTile"]
    n_SendSettingSheet["SendSettingSheet"]
    n_SendCheckingView["SendCheckingView"]
    n_SendKeyView["SendKeyView"]
    n_SendAnswerView["SendAnswerView"]
    n_SendLookOverView["SendLookOverView"]
    n_SendThumbnail["SendThumbnail"]
    n_SendShareSheet[/"SendShareSheet"/]
    n_WidgetSettingsView["WidgetSettingsView"]
    n_WidgetActionSections["WidgetActionSections"]
    n_ActionSettingRow["ActionSettingRow"]
    n_WhenTappedPicker["WhenTappedPicker"]
    n_ActionPickRow["ActionPickRow"]
    n_ActionPickLabel["ActionPickLabel"]
    n_ActionFunctionList["ActionFunctionList"]
    n_ActionCodeList["ActionCodeList"]
    n_ActionAppList["ActionAppList"]
    n_ActionLinkField["ActionLinkField"]
  end
  subgraph n_f_App_Report["App/Report/"]
    n_TestReportSheet["TestReportSheet"]
    n_TestReportWidgets["TestReportWidgets"]
    n_TestReportReader["TestReportReader"]
    n_TestReportText[/"TestReportText"/]
    n_TestReportShare[/"TestReportShare"/]
    n_TestReportRows["TestReportRows"]
    n_TestReportActivityButton["TestReportActivityButton"]
    n_TestReportChatItem["TestReportChatItem"]
  end
  subgraph n_f_App_Settings["App/Settings/"]
    n_AdvancedSettingsView["AdvancedSettingsView"]
    n_AppOpensRow["AppOpensRow"]
    n_AppOpensView["AppOpensView"]
    n_DeveloperModeSection["DeveloperModeSection"]
    n_DeveloperLogsView["DeveloperLogsView"]
    n_EditorThemePicker["EditorThemePicker"]
    n_EditorThemeSwatch["EditorThemeSwatch"]
    n_ActivitySheet[/"ActivitySheet"/]
    n_GateMeasurementsRow["GateMeasurementsRow"]
    n_PackagesView["PackagesView"]
    n_PackageFilesView["PackageFilesView"]
    n_PackageFileRows["PackageFileRows"]
    n_PackageSourceView["PackageSourceView"]
    n_IncludedPackagesSection["IncludedPackagesSection"]
    n_IncludedRow["IncludedRow"]
    n_BundledPackagePage["BundledPackagePage"]
    n_SettingsView["SettingsView"]
    n_SettingsRowLabel["SettingsRowLabel"]
    n_ThemeMaker["ThemeMaker"]
    n_ThemeSample["ThemeSample"]
  end
  subgraph n_f_App_SharedData["App/SharedData/"]
    n_SharedTypeSheet["SharedTypeSheet"]
  end
  subgraph n_f_App_Store["App/Store/"]
    n_DeferredPhotosPickerRows["DeferredPhotosPickerRows"]
    n_ProPaywallView["ProPaywallView"]
    n_ProThemeSwatch["ProThemeSwatch"]
  end
  n_AIEditSettingsRow --> n_AIEditKeySettings
  n_AIEditSettingsRow --> n_ProPaywallView
  n_AIEditSettingsRow --> n_SettingsRowLabel
  n_AIEditCardView -.-> n_AIEditFindingsShare
  n_AIEditCardView -.-> n_AIEditPieceAskCard
  n_AIEditCardView -.-> n_AIEditPieceCard
  n_AIEditChatView --> n_AIEditKeyPage
  n_AIEditChatView -.-> n_AIEditCardView
  n_AIEditChatView -.-> n_AIEditChangeCard
  n_AIEditChatView -.-> n_AIEditChatHead
  n_AIEditChatView -.-> n_AIEditPieceChip
  n_AIEditChatView -.-> n_AIEditSourcesView
  n_AIEditChatView -.-> n_LayoutChatStart
  n_AIEditChangeCard -.-> n_AIEditCardDiffLine
  n_AIEditChatMore --> n_TestReportSheet
  n_AIEditChatMore -.-> n_TestReportChatItem
  n_AIEditChatHead -.-> n_AIEditChatMore
  n_AIEditChatHead -.-> n_AIEditChatProjectLine
  n_AIEditSelectText -.-> n_AIEditSelectableText
  n_AIEditFramePanel --> n_AIEditFrameSessions
  n_AIEditFramePanel -.-> n_AIEditChatView
  n_AIEditFramePanel -.-> n_AIEditFrameHead
  n_AIEditFrameHead -.-> n_AIEditChatMore
  n_AIEditFrameSessions -.-> n_AIEditSessionsView
  n_AIEditBuilderPanel -.-> n_AIEditFramePanel
  n_BuilderChatEditingViews -.-> n_BuilderCanvasView
  n_BuilderChatEditingViews -.-> n_BuilderCanvasWell
  n_BuilderChatSetupView -.-> n_BuilderSetupDisplay
  n_AIEditPieceCard -.-> n_AIEditPieceCode
  n_AIEditPieceCard -.-> n_AIEditPieceHead
  n_AIEditPieceCard -.-> n_AIEditPieceLines
  n_AIEditPieceCard -.-> n_AIEditPiecePicture
  n_AIEditPieceCard -.-> n_AIEditPieceValue
  n_AIEditPieceAskCard -.-> n_AIEditPieceCode
  n_AIEditPieceAskCard -.-> n_AIEditPieceHead
  n_AIEditPieceAskCard -.-> n_AIEditPieceValue
  n_AIEditPieceValue -.-> n_BuilderFormulaSwatch
  n_AIEditPiecePicture -.-> n_BuilderCanvasWell
  n_AIEditPieceCode -.-> n_AIEditCardDiffLine
  n_AIEditSheetHost -.-> n_AIEditSheetContent
  n_AIEditSheetContent -.-> n_AIEditChatView
  n_AIEditSheetContent -.-> n_AIEditSessionsView
  n_AIEditKeySettings -.-> n_AIEditKeyPage
  n_AIEditKeyPage -.-> n_AIEditKeyAbout
  n_AIEditKeyPage -.-> n_AIEditKeySection
  n_AcknowledgementsView --> n_AckRow
  n_AcknowledgementsView --> n_NoticePage
  n_NoticePage -.-> n_NoticeBlock
  n_RestoreSheet -.-> n_ProjectCodeListView
  n_RestoreSheet -.-> n_ProjectReachView
  n_AnimationInspector --> n_AnimationFilesPicker
  n_AnimationInspector -.-> n_DeferredPhotosPickerRows
  n_AnimationLayersSection -.-> n_BuilderDataPicker
  n_BuilderValueConnect -.-> n_BuilderAddHeading
  n_BuilderValueConnect -.-> n_BuilderAddRowLabel
  n_BuilderAddButton -.-> n_BuilderAddPanel
  n_BuilderAddPanel -.-> n_BuilderAddHeading
  n_BuilderAddPanel -.-> n_BuilderAddRowLabel
  n_BuilderAddPanel -.-> n_BuilderAddSearchField
  n_BuilderAddPanel -.-> n_BuilderLinkedAddSection
  n_BuilderFollowSection -.-> n_BuilderDataPicker
  n_BuilderFollowSection -.-> n_BuilderFollowDataRow
  n_BuilderBoardSection --> n_ProPaywallView
  n_BuilderBoardSection -.-> n_BuilderDataPicker
  n_BuilderCanvasScreen -.-> n_BuilderCanvasView
  n_BuilderCanvasScreen -.-> n_BuilderCodeDisplayView
  n_BuilderCanvasView --> n_BuilderConnectSheet
  n_BuilderCanvasView --> n_BuilderPreviewView
  n_BuilderCanvasView --> n_BuilderSharedForm
  n_BuilderCanvasView --> n_BuilderWebDataForm
  n_BuilderCanvasView -.-> n_BuilderAddButton
  n_BuilderCanvasView -.-> n_BuilderBlankSize
  n_BuilderCanvasView -.-> n_BuilderCanvasWell
  n_BuilderCanvasView -.-> n_BuilderCodeFoldedStrip
  n_BuilderCanvasView -.-> n_BuilderCodeHandle
  n_BuilderCanvasView -.-> n_BuilderCodeWatch
  n_BuilderCanvasView -.-> n_BuilderColumnHandle
  n_BuilderCanvasView -.-> n_BuilderControlPreview
  n_BuilderCanvasView -.-> n_BuilderControlRows
  n_BuilderCanvasView -.-> n_BuilderDisplayMenu
  n_BuilderCanvasView -.-> n_BuilderDisplayStrip
  n_BuilderCanvasView -.-> n_BuilderLayerList
  n_BuilderCanvasView -.-> n_BuilderLinkedDim
  n_BuilderCanvasView -.-> n_BuilderPythonShelfWatch
  n_BuilderCanvasView -.-> n_BuilderRefreshWatch
  n_BuilderCanvasView -.-> n_BuilderStageAddPage
  n_BuilderCanvasView -.-> n_BuilderStagePager
  n_BuilderCanvasView -.-> n_BuilderStagePagesStrip
  n_BuilderCanvasView -.-> n_BuilderStagePinch
  n_BuilderCanvasView -.-> n_BuilderTestButton
  n_BuilderCanvasView -.-> n_BuilderTestLine
  n_BuilderCanvasView -.-> n_BuilderThemeButton
  n_BuilderChartSection -.-> n_BuilderChartSeriesSection
  n_BuilderChartSection -.-> n_BuilderDataPicker
  n_BuilderChartSection -.-> n_BuilderSettingNumber
  n_BuilderChartLineRow -.-> n_BuilderDataPicker
  n_BuilderChartSeriesSection -.-> n_BuilderChartAcrossEnd
  n_BuilderChartSeriesSection -.-> n_BuilderChartFieldMenu
  n_BuilderChartSeriesSection -.-> n_BuilderChartSeriesName
  n_BuilderCodeDisplayView -.-> n_BuilderCanvasWell
  n_BuilderCodeDisplayView -.-> n_BuilderSizePicker
  n_BuilderCodeFoldedStrip -.-> n_BuilderCanvasWell
  n_BuilderCodeFunctionBar -.-> n_BuilderRunWithField
  n_BuilderCodeFunctionBar -.-> n_LaneReadoutRow
  n_BuilderViewButton -.-> n_BuilderViewPicker
  n_BuilderEditingViews -.-> n_BuilderCanvasView
  n_BuilderEditingViews -.-> n_BuilderCodeOnlyView
  n_BuilderEditingViews -.-> n_BuilderCodeView
  n_BuilderEditingViews -.-> n_BuilderDataPanel
  n_BuilderEditingViews -.-> n_BuilderDataTab
  n_BuilderEditingViews -.-> n_BuilderDraftView
  n_BuilderEditingViews -.-> n_BuilderSetupPanel
  n_BuilderEditingViews -.-> n_BuilderSetupTab
  n_BuilderCodeView -.-> n_BuilderCodeBody
  n_BuilderCodeBody --> n_BuilderRenameSheet
  n_BuilderCodeBody -.-> n_BuilderCodeFileBar
  n_BuilderCodeBody -.-> n_BuilderCodeFunctionBar
  n_BuilderCodeBody -.-> n_BuilderCodeNote
  n_BuilderCodeBody -.-> n_BuilderLockedText
  n_BuilderCodeBody -.-> n_BuilderOwnStage
  n_BuilderCodeBody -.-> n_BuilderProjectFileList
  n_BuilderCodeBody -.-> n_ConsoleBanner
  n_BuilderCodeBody -.-> n_EditorPanel
  n_BuilderCodeBody -.-> n_ReplBar
  n_BuilderOwnStage -.-> n_BuilderCanvasWell
  n_BuilderOwnStage -.-> n_BuilderCodeFoldedStrip
  n_BuilderOwnStage -.-> n_BuilderCodeHandle
  n_BuilderOwnStage -.-> n_BuilderDrawingLine
  n_BuilderOwnStage -.-> n_BuilderSizePicker
  n_BuilderCodeFileBar -.-> n_BuilderReadOnlyButton
  n_BuilderCodeFileBar -.-> n_EditorRunMenu
  n_BuilderControlRows -.-> n_BuilderIconGrid
  n_BuilderControlRows -.-> n_BuilderPageAddress
  n_BuilderCutRow -.-> n_BuilderShapePointsRow
  n_BuilderCutRow -.-> n_BuilderStepperField
  n_BuilderLayerFromRows -.-> n_BuilderDataRow
  n_BuilderDataTab -.-> n_BuilderDataPanel
  n_BuilderDataTab -.-> n_BuilderOwnStage
  n_BuilderDataPanel --> n_BuilderDataAdd
  n_BuilderDataPanel -.-> n_BuilderDataCardPage
  n_BuilderDataPanel -.-> n_BuilderDataReach
  n_BuilderDataPanel -.-> n_BuilderDataRow
  n_BuilderDataRow -.-> n_BuilderDataRowLook
  n_BuilderDataCardPage -.-> n_BuilderAskAIRow
  n_BuilderDataCardPage -.-> n_BuilderDataNowHeading
  n_BuilderDataCardPage -.-> n_BuilderDataReach
  n_BuilderDataCardPage -.-> n_BuilderDataRow
  n_BuilderDataCardPage -.-> n_BuilderDataRowLook
  n_BuilderDataCardPage -.-> n_BuilderDataValueRow
  n_BuilderDataCardPage -.-> n_SettingsPage
  n_BuilderDataAdd -.-> n_BuilderAddHeading
  n_BuilderDataAdd -.-> n_BuilderAddRowLabel
  n_BuilderAskAIRow -.-> n_BuilderDataRow
  n_BuilderFileView -.-> n_BuilderLockedNote
  n_BuilderFileView -.-> n_BuilderReadOnlyTag
  n_BuilderFileView -.-> n_DesignCodeView
  n_BuilderFollowDataRow -.-> n_BuilderFollowConnect
  n_BuilderFollowDataRow -.-> n_BuilderFollowSheet
  n_BuilderFollowSheet -.-> n_BuilderDataMenu
  n_BuilderFollowConnect -.-> n_BuilderAddHeading
  n_BuilderFollowConnect -.-> n_BuilderAddRowLabel
  n_BuilderTryBar -.-> n_BuilderFollowStrip
  n_BuilderFollowNumberField -.-> n_BuilderFollowWhy
  n_BuilderFollowSymbolPick --> n_BuilderIconGrid
  n_BuilderFollowingRows -.-> n_BuilderChoiceRow
  n_BuilderFollowingRows -.-> n_BuilderFollowWhy
  n_BuilderFormulaSheet -.-> n_BuilderFormulaSwatch
  n_BuilderNewFormulaRow --> n_BuilderFormulaSheet
  n_BuilderFunctionOpenRow -.-> n_BuilderFunctionOpenLabel
  n_BuilderFunctionOpenRow -.-> n_BuilderRefreshRows
  n_BuilderRefreshRows -.-> n_BuilderFunctionOpenLabel
  n_BuilderGaugeSection -.-> n_BuilderDataPicker
  n_BuilderGaugeSection -.-> n_BuilderGaugeInsideLook
  n_BuilderGaugeSection -.-> n_BuilderIconRow
  n_BuilderImageSection -.-> n_BuilderDataPicker
  n_BuilderImageSection -.-> n_BuilderQRCodeField
  n_BuilderImageSection -.-> n_BuilderTintRow
  n_BuilderImageSection -.-> n_InvisiblePickerRow
  n_BuilderInvisibleRow --> n_BuilderInvisibleSheet
  n_BuilderInvisibleSheet --> n_InvisibleScreenshotView
  n_BuilderLayerDataFiles --> n_BuilderDataFileView
  n_BuilderDataFileView -.-> n_DesignCodeView
  n_BuilderDataPicker -.-> n_BuilderChoiceRow
  n_BuilderDataPicker -.-> n_BuilderDataMenu
  n_BuilderDataPicker -.-> n_BuilderEditFunctionRow
  n_BuilderDataMenu --> n_BuilderFormulaSheet
  n_BuilderDataMenu -.-> n_BuilderFormulaSwatch
  n_BuilderDataMenu -.-> n_BuilderNewFormulaRow
  n_BuilderLayerList -.-> n_BuilderHiddenNote
  n_BuilderLayerList -.-> n_BuilderLayerRow
  n_BuilderLayerList -.-> n_BuilderLinkedEditHead
  n_BuilderLayerList -.-> n_BuilderRowHead
  n_BuilderLayerRow -.-> n_BuilderRowHead
  n_BuilderLayerRow -.-> n_BuilderRowSettings
  n_BuilderRowHead -.-> n_BuilderLinkedRowLine
  n_BuilderRowHead -.-> n_BuilderMovesMenu
  n_BuilderRowHead -.-> n_BuilderNameField
  n_BuilderRowSettings -.-> n_BuilderAlignControl
  n_BuilderRowSettings -.-> n_BuilderContrastHint
  n_BuilderRowSettings -.-> n_BuilderCurrencyPicker
  n_BuilderRowSettings -.-> n_BuilderDecimalsPicker
  n_BuilderRowSettings -.-> n_BuilderFollowSection
  n_BuilderRowSettings -.-> n_BuilderFormatPicker
  n_BuilderRowSettings -.-> n_BuilderFunctionOpenRow
  n_BuilderRowSettings -.-> n_BuilderLayerDataFiles
  n_BuilderRowSettings -.-> n_BuilderLayerFromRows
  n_BuilderRowSettings -.-> n_BuilderLinkedCopySection
  n_BuilderRowSettings -.-> n_BuilderLinkedMakeSection
  n_BuilderRowSettings -.-> n_BuilderOpacityRow
  n_BuilderRowSettings -.-> n_BuilderPaintRow
  n_BuilderRowSettings -.-> n_BuilderPlaceAsk
  n_BuilderRowSettings -.-> n_BuilderRowAdvanced
  n_BuilderRowSettings -.-> n_BuilderSettingNumber
  n_BuilderRowSettings -.-> n_BuilderSettingsSection
  n_BuilderRowSettings -.-> n_BuilderStylePanel
  n_BuilderRowSettings -.-> n_BuilderSuffixField
  n_BuilderRowSettings -.-> n_BuilderTextColorRow
  n_BuilderRowSettings -.-> n_BuilderTextNotes
  n_BuilderRowSettings -.-> n_BuilderTimeZonePicker
  n_BuilderRowSettings -.-> n_BuilderUnitField
  n_BuilderRowSettings -.-> n_BuilderValueConnect
  n_BuilderRowSettings -.-> n_BuilderWholeWidgetRows
  n_BuilderRowSettings -.-> n_BuilderWordsField
  n_BuilderRowSettings -.-> n_BuilderWrittenPicker
  n_BuilderRowAdvanced -.-> n_BuilderBoardTracksRow
  n_BuilderRowAdvanced -.-> n_BuilderChartFormRow
  n_BuilderRowAdvanced -.-> n_BuilderChartLineRow
  n_BuilderRowAdvanced -.-> n_BuilderCutRow
  n_BuilderRowAdvanced -.-> n_BuilderEdgePaddingSection
  n_BuilderRowAdvanced -.-> n_BuilderEdgesToggle
  n_BuilderRowAdvanced -.-> n_BuilderFitSection
  n_BuilderRowAdvanced -.-> n_BuilderGradientRow
  n_BuilderRowAdvanced -.-> n_BuilderGroupLine
  n_BuilderRowAdvanced -.-> n_BuilderInvisibleRow
  n_BuilderRowAdvanced -.-> n_BuilderLookNumber
  n_BuilderRowAdvanced -.-> n_BuilderMotionRow
  n_BuilderRowAdvanced -.-> n_BuilderOpacityRow
  n_BuilderRowAdvanced -.-> n_BuilderPaintRow
  n_BuilderRowAdvanced -.-> n_BuilderPriorityRow
  n_BuilderRowAdvanced -.-> n_BuilderShadowRow
  n_BuilderRowAdvanced -.-> n_BuilderShapePointsRow
  n_BuilderRowAdvanced -.-> n_BuilderShowsAt
  n_BuilderRowAdvanced -.-> n_BuilderStaleAfterRow
  n_BuilderRowAdvanced -.-> n_BuilderStateShow
  n_BuilderRowAdvanced -.-> n_BuilderStylePanel
  n_BuilderWordsField -.-> n_BuilderDataPicker
  n_BuilderWordsField -.-> n_BuilderEditFunctionRow
  n_BuilderWordsField -.-> n_BuilderTypedInSight
  n_BuilderWordsField -.-> n_FlowChips
  n_BuilderSettingNumber -.-> n_BuilderStepperField
  n_BuilderLookNumber -.-> n_BuilderStepperField
  n_BuilderStepperField -.-> n_BuilderPointField
  n_BuilderOpacityRow -.-> n_BuilderPointField
  n_BuilderTextColorRow --> n_BuilderFadeSheet
  n_BuilderTextColorRow -.-> n_BuilderColorWell
  n_BuilderTextColorRow -.-> n_BuilderNoteMark
  n_BuilderFadeSheet -.-> n_BuilderLetterFadeRow
  n_BuilderLetterMenu --> n_BuilderLetterSheet
  n_BuilderLetterMenu -.-> n_BuilderNoteMark
  n_BuilderTextNotes -.-> n_BuilderContrastHint
  n_BuilderLetterSheet -.-> n_BuilderLetterSection
  n_BuilderLetterSection -.-> n_BuilderColorWell
  n_BuilderLetterSection -.-> n_BuilderStepperField
  n_BuilderLinkedBox -.-> n_BuilderLinkedButton
  n_BuilderLinkedAddGroup -.-> n_BuilderAddHeading
  n_BuilderLinkedEditLine -.-> n_BuilderTopTitle
  n_BuilderLinkedEditHead -.-> n_BuilderLinkedHead
  n_BuilderLinkedUpdateSheet -.-> n_BuilderLinkedButton
  n_BuilderLinkedUpdateSheet -.-> n_BuilderLinkedHead
  n_BuilderLinkedCopySection -.-> n_BuilderLinkedBox
  n_BuilderLinkedAddSection -.-> n_BuilderLinkedAddGroup
  n_BuilderListSection -.-> n_BuilderDataPicker
  n_BuilderListSection -.-> n_BuilderListDaysRows
  n_BuilderListSection -.-> n_BuilderListWhichSection
  n_BuilderListSection -.-> n_BuilderRowNameRow
  n_BuilderListFieldSection -.-> n_BuilderDataPicker
  n_BuilderListWhichSection -.-> n_BuilderDataPicker
  n_BuilderListWhichSection -.-> n_BuilderGroupLine
  n_BuilderListWhichSection -.-> n_BuilderWhichTyped
  n_BuilderSettingsSection --> n_AnimationInspector
  n_BuilderSettingsSection --> n_BuilderSharedButton
  n_BuilderSettingsSection --> n_ProPaywallView
  n_BuilderSettingsSection -.-> n_AnimationLayersSection
  n_BuilderSettingsSection -.-> n_BuilderBoardSection
  n_BuilderSettingsSection -.-> n_BuilderButtonArgsSection
  n_BuilderSettingsSection -.-> n_BuilderChartSection
  n_BuilderSettingsSection -.-> n_BuilderChoiceRow
  n_BuilderSettingsSection -.-> n_BuilderCopyButton
  n_BuilderSettingsSection -.-> n_BuilderDataPicker
  n_BuilderSettingsSection -.-> n_BuilderGaugeSection
  n_BuilderSettingsSection -.-> n_BuilderIconRow
  n_BuilderSettingsSection -.-> n_BuilderImageSection
  n_BuilderSettingsSection -.-> n_BuilderListFieldSection
  n_BuilderSettingsSection -.-> n_BuilderListSection
  n_BuilderSettingsSection -.-> n_BuilderMatchActionSection
  n_BuilderSettingsSection -.-> n_BuilderPatternSection
  n_BuilderSettingsSection -.-> n_BuilderPostScoreButton
  n_BuilderSettingsSection -.-> n_BuilderPythonSection
  n_BuilderSettingsSection -.-> n_BuilderRulesActionSection
  n_BuilderSettingsSection -.-> n_BuilderShapeSection
  n_BuilderIconRow --> n_BuilderIconGrid
  n_BuilderIconRow -.-> n_BuilderChoiceRow
  n_BuilderPartsScreen -.-> n_BuilderCodePartScreen
  n_BuilderPartsScreen -.-> n_BuilderScreen
  n_BuilderPartsDestination -.-> n_BuilderPartsScreen
  n_BuilderPartsTitle --> n_BuilderPartsList
  n_BuilderPartsTitle -.-> n_BuilderTopTitle
  n_BuilderPatternSection --> n_AnimationFilesPicker
  n_BuilderPatternSection -.-> n_BuilderDataPicker
  n_BuilderPreviewView -.-> n_BuilderPreviewTile
  n_BuilderProjectFileList -.-> n_BuilderProjectFileRow
  n_BuilderPythonSettingsCard -.-> n_AIEditFixButton
  n_BuilderPythonSettingsCard -.-> n_BuilderDataRow
  n_BuilderPythonSettingsCard -.-> n_BuilderPythonSettingRow
  n_BuilderPythonSettingRow -.-> n_BuilderColorWell
  n_BuilderPythonSettingRow -.-> n_PictureChoiceRow
  n_BuilderPythonSection --> n_BuilderPythonList
  n_BuilderPythonSection -.-> n_BuilderChoiceRow
  n_BuilderPythonSection -.-> n_BuilderPythonSettingsCard
  n_BuilderQRCodeField -.-> n_BuilderDataPicker
  n_BuilderQRCodeField -.-> n_BuilderEditFunctionRow
  n_BuilderWorksOn -.-> n_BuilderChoiceRow
  n_BuilderWorksOn -.-> n_BuilderPlainChoice
  n_BuilderRowNameRow -.-> n_BuilderChoiceRow
  n_BuilderRowNameRow -.-> n_BuilderPlainChoice
  n_BuilderRulesActionSection -.-> n_BuilderRulesThen
  n_BuilderRulesActionSection -.-> n_BuilderWorksOn
  n_BuilderScreen --> n_CopySettingsPage
  n_BuilderScreen --> n_WidgetActivityView
  n_BuilderScreen -.-> n_AIEditBuilderPanel
  n_BuilderScreen -.-> n_AIEditBuilderTopButton
  n_BuilderScreen -.-> n_BuilderChatEditingViews
  n_BuilderScreen -.-> n_BuilderChatSetupView
  n_BuilderScreen -.-> n_BuilderEditingViews
  n_BuilderScreen -.-> n_BuilderFilesWatch
  n_BuilderScreen -.-> n_BuilderPartsTitle
  n_BuilderScreen -.-> n_BuilderScreenDone
  n_BuilderScreen -.-> n_BuilderScreenSaveLine
  n_BuilderScreen -.-> n_BuilderSetupTab
  n_BuilderScreen -.-> n_BuilderTopBack
  n_BuilderScreen -.-> n_BuilderTopTitle
  n_BuilderScreen -.-> n_BuilderViewButton
  n_BuilderScreenDone -.-> n_BuilderDoneButton
  n_BuilderScreenSaveLine -.-> n_BuilderSaveLine
  n_BuilderDraftView -.-> n_BuilderCanvasView
  n_BuilderDraftView -.-> n_BuilderCodeDisplayView
  n_BuilderSetupDisplay -.-> n_BuilderCanvasWell
  n_BuilderSetupDisplay -.-> n_BuilderDrawingLine
  n_BuilderSetupDisplay -.-> n_BuilderSizePicker
  n_BuilderCodeOnlyView -.-> n_BuilderCanvasWell
  n_BuilderCodeOnlyView -.-> n_BuilderDrawingLine
  n_BuilderCodeOnlyView -.-> n_BuilderSizePicker
  n_BuilderScriptMore --> n_ConsoleRunsLogView
  n_BuilderScriptMore --> n_EditorPreviewPane
  n_BuilderScriptMore --> n_WidgetActivityView
  n_BuilderScriptMore -.-> n_EditorZoomMenuRow
  n_BuilderScriptMore -.-> n_LaneReadoutRow
  n_BuilderCodePartScreen --> n_ProjectPageScreen
  n_BuilderCodePartScreen -.-> n_AIEditBuilderPanel
  n_BuilderCodePartScreen -.-> n_AIEditBuilderTopButton
  n_BuilderCodePartScreen -.-> n_BuilderDoneButton
  n_BuilderCodePartScreen -.-> n_BuilderPageSetup
  n_BuilderCodePartScreen -.-> n_BuilderPartsTitle
  n_BuilderCodePartScreen -.-> n_BuilderSaveLine
  n_BuilderCodePartScreen -.-> n_BuilderScriptMore
  n_BuilderCodePartScreen -.-> n_BuilderScriptSetup
  n_BuilderCodePartScreen -.-> n_BuilderTopBack
  n_BuilderCodePartScreen -.-> n_BuilderViewPicker
  n_BuilderCodePartScreen -.-> n_ConsoleBanner
  n_BuilderCodePartScreen -.-> n_ConsoleEditor
  n_BuilderCodePartScreen -.-> n_ConsoleTextView
  n_BuilderCodePartScreen -.-> n_HUDView
  n_BuilderCodePartScreen -.-> n_PageCanvas
  n_BuilderCodePartScreen -.-> n_ReplBar
  n_BuilderCodePartScreen -.-> n_TracebackCardView
  n_BuilderSettingOpen -.-> n_BuilderSettingPage
  n_BuilderSettingPage -.-> n_BuilderSettingForm
  n_BuilderSettingForm -.-> n_BuilderIconGrid
  n_BuilderSetupPanel -.-> n_BuilderAddSettingRow
  n_BuilderSetupPanel -.-> n_BuilderSettingsHeading
  n_BuilderSetupPanel -.-> n_BuilderSetupBuilderSection
  n_BuilderSetupPanel -.-> n_ProjectLastRunsRow
  n_BuilderSetupPanel -.-> n_SettingsPage
  n_BuilderSetupPanel -.-> n_WidgetActionSections
  n_BuilderSetupTab -.-> n_BuilderOwnStage
  n_BuilderSetupTab -.-> n_BuilderSetupPanel
  n_BuilderShapeMapRows --> n_BuilderChoiceRow
  n_BuilderShapeMapRows --> n_BuilderMapCountriesSheet
  n_BuilderShapeMapRows --> n_BuilderMapPaintRow
  n_BuilderShapeMapRows --> n_BuilderMapShowsSheet
  n_BuilderShapeMapLine -.-> n_BuilderFollowNumberField
  n_BuilderShapeMapLine -.-> n_BuilderMapPaintRow
  n_BuilderShapeMapData -.-> n_BuilderDataPicker
  n_BuilderShapeMapData -.-> n_BuilderMapLostLine
  n_BuilderMapShowsSheet -.-> n_BuilderMapTick
  n_BuilderMapCountriesSheet -.-> n_BuilderDataPicker
  n_BuilderMapCountriesSheet -.-> n_BuilderMapLostLine
  n_BuilderMapCountriesSheet -.-> n_BuilderMapTick
  n_BuilderShapePointsSheet -.-> n_BuilderShapePointBadge
  n_BuilderShapePointsSheet -.-> n_BuilderShapePointNumber
  n_BuilderShapePointsSheet -.-> n_BuilderShapePointRow
  n_BuilderShapePointRow -.-> n_BuilderShapePointNumber
  n_BuilderShapeSection -.-> n_BuilderDataPicker
  n_BuilderShapeSection -.-> n_BuilderFollowNumberField
  n_BuilderShapeSection -.-> n_BuilderShapeMapData
  n_BuilderShapeSection -.-> n_BuilderShapeMapRows
  n_BuilderCopyButton -.-> n_BuilderDataPicker
  n_BuilderStylePanel --> n_BuilderTypefaceSheet
  n_BuilderStylePanel -.-> n_BuilderFillWidthPicker
  n_BuilderStylePanel -.-> n_BuilderGlyphSection
  n_BuilderStylePanel -.-> n_BuilderLayerThemeSection
  n_BuilderStylePanel -.-> n_BuilderLetterMenu
  n_BuilderStylePanel -.-> n_BuilderLinkSection
  n_BuilderStylePanel -.-> n_BuilderNoteMark
  n_BuilderStylePanel -.-> n_BuilderOutlineSection
  n_BuilderStylePanel -.-> n_BuilderPointField
  n_BuilderStylePanel -.-> n_BuilderSettingsSection
  n_BuilderStylePanel -.-> n_BuilderTurnSection
  n_BuilderFitSection -.-> n_BuilderLetterWidthRow
  n_BuilderFitSection -.-> n_BuilderStepperField
  n_BuilderGlyphSection -.-> n_BuilderStepperField
  n_BuilderPriorityRow -.-> n_BuilderStepperField
  n_BuilderOutlineSection -.-> n_BuilderStepperField
  n_BuilderTurnSection -.-> n_BuilderStepperField
  n_BuilderEdgePaddingSection -.-> n_BuilderStepperField
  n_BuilderLinkSection -.-> n_BuilderDataPicker
  n_BuilderLinkSection -.-> n_BuilderPageAddress
  n_BuilderPageAddress --> n_PageChoiceList
  n_BuilderShapePointsRow --> n_BuilderShapePointsSheet
  n_BuilderShapePointsRow -.-> n_BuilderShapeMapLine
  n_BuilderThemeButton -.-> n_BuilderThemePanel
  n_BuilderThemePanel --> n_BuilderThemeValuePage
  n_BuilderThemePanel -.-> n_BuilderThemeSwatchTile
  n_BuilderThemePanel -.-> n_BuilderThemeWell
  n_BuilderThemeValuePage -.-> n_BuilderThemeWell
  n_BuilderLayerThemeSection -.-> n_BuilderAccentToggle
  n_ConsoleRunsLogView -.-> n_ConsoleRunRow
  n_ConsoleHeader -.-> n_ConsoleStateLine
  n_EditorPanel --> n_ConsoleRunsLogView
  n_EditorPanel -.-> n_ConsoleEditor
  n_EditorPanel -.-> n_ConsoleGrabber
  n_EditorPanel -.-> n_ConsoleHeader
  n_EditorPanel -.-> n_ConsoleHideButton
  n_EditorPanel -.-> n_ConsoleReopenButton
  n_EditorPanel -.-> n_ConsoleTextView
  n_EditorPanel -.-> n_HUDView
  n_EditorPanel -.-> n_TracebackCardView
  n_EditorStopButton -.-> n_EditorPill
  n_EditorRunMenu -.-> n_EditorPill
  n_EditorRunMenu -.-> n_EditorStopButton
  n_EditorPreviewPane -.-> n_GalleryWell
  n_EditorPreviewPane -.-> n_PageCanvas
  n_LaneReadoutPopover -.-> n_LaneReadoutStrip
  n_TracebackCardView -.-> n_ImportHintView
  n_GalleryChipRow -.-> n_GalleryChip
  n_GalleryChipRow -.-> n_GalleryFiltersChip
  n_GalleryChipRow -.-> n_GalleryOnChips
  n_GalleryOnChips -.-> n_GalleryChip
  n_GalleryFilterControls -.-> n_GalleryChip
  n_GalleryFilterControls -.-> n_GalleryModeSwitch
  n_GalleryFiltersSheet -.-> n_GalleryFilterControls
  n_GalleryFilterColumn -.-> n_GalleryFilterControls
  n_GalleryResultRow -.-> n_GalleryBadges
  n_GalleryResultRow -.-> n_TreePicture
  n_GallerySetRow -.-> n_TreePicture
  n_LayoutPresetPhone -.-> n_TreePicture
  n_GalleryLayoutPage -.-> n_GalleryChip
  n_GalleryLayoutPage -.-> n_LayoutGotStrip
  n_GalleryLayoutPage -.-> n_LayoutPresetPhone
  n_GalleryLayoutPage -.-> n_LayoutWaitingStrip
  n_GalleryLayoutsShelf --> n_GalleryLayoutPage
  n_GalleryLayoutsShelf -.-> n_LayoutStepPicture
  n_LayoutWaitingStrip -.-> n_LayoutGotStrip
  n_LayoutFoot -.-> n_LayoutGotStrip
  n_PagerWell -.-> n_GalleryWell
  n_GalleryPickOwnList -.-> n_GalleryPickOwnTile
  n_GalleryPickOwnTile -.-> n_TreePicture
  n_GalleryPickOpen -.-> n_GalleryView
  n_GalleryPickFront -.-> n_GalleryChip
  n_GalleryPickFront -.-> n_GalleryFiltersChip
  n_GalleryPickFront -.-> n_GalleryFoldedFilters
  n_GalleryPickFront -.-> n_GalleryOfferRow
  n_GalleryPickFront -.-> n_GalleryOnChips
  n_GalleryPickFront -.-> n_GalleryPickNothing
  n_GalleryPickFront -.-> n_GalleryPickOwnList
  n_GalleryPickFront -.-> n_GalleryPickTile
  n_GalleryPickTile -.-> n_GalleryBadges
  n_GalleryPickTile -.-> n_TreePicture
  n_GallerySetCard -.-> n_GallerySetPicture
  n_GallerySetPicture -.-> n_TreePicture
  n_GallerySetPage -.-> n_GallerySetTile
  n_GallerySetTile -.-> n_GallerySetPicture
  n_GalleryView --> n_GalleryFiltersSheet
  n_GalleryView -.-> n_GalleryChipRow
  n_GalleryView -.-> n_GalleryDetailView
  n_GalleryView -.-> n_GalleryFilterColumn
  n_GalleryView -.-> n_GalleryFoldedFilters
  n_GalleryView -.-> n_GalleryLayoutsShelf
  n_GalleryView -.-> n_GalleryNoResults
  n_GalleryView -.-> n_GalleryOfferRow
  n_GalleryView -.-> n_GalleryPickFront
  n_GalleryView -.-> n_GalleryResultRow
  n_GalleryView -.-> n_GallerySetCard
  n_GalleryView -.-> n_GallerySetPage
  n_GalleryView -.-> n_GallerySetRow
  n_GalleryView -.-> n_GalleryTile
  n_GalleryView -.-> n_ShowcaseOwnPage
  n_GalleryView -.-> n_ShowcaseTab
  n_GalleryView -.-> n_TestWidgetsSection
  n_GalleryTile -.-> n_GalleryBadges
  n_GalleryTile -.-> n_TreePicture
  n_TestWidgetsSection --> n_TestWidgetDetail
  n_TestWidgetsSection -.-> n_GalleryWell
  n_TestWidgetDetail --> n_SettingsPage
  n_TestWidgetDetail -.-> n_GalleryWell
  n_GalleryDetailView --> n_GalleryAddSheet
  n_GalleryDetailView --> n_ProPaywallView
  n_GalleryDetailView -.-> n_GalleryBadges
  n_GalleryDetailView -.-> n_GalleryFactRows
  n_GalleryDetailView -.-> n_GalleryWell
  n_ShowcaseFrontPage -.-> n_ShowcaseFrontEnd
  n_ShowcaseFrontPage -.-> n_ShowcaseFrontHeader
  n_ShowcaseFrontPage -.-> n_ShowcaseFrontHeading
  n_ShowcaseFrontPage -.-> n_ShowcaseFrontLead
  n_ShowcaseFrontPage -.-> n_ShowcaseFrontTile
  n_ShowcaseFrontMaker -.-> n_ShowcaseFrontOwned
  n_ShowcaseFrontLead -.-> n_ShowcaseFrontBand
  n_ShowcaseFrontLead -.-> n_ShowcaseFrontFace
  n_ShowcaseFrontLead -.-> n_ShowcaseFrontHeader
  n_ShowcaseFrontLead -.-> n_ShowcaseFrontSide
  n_ShowcaseFrontLead -.-> n_ShowcaseFrontTile
  n_ShowcaseFrontLead -.-> n_ShowcaseFrontWhy
  n_ShowcaseFrontLead -.-> n_ShowcaseFrontWords
  n_ShowcaseFrontWords -.-> n_ShowcaseFrontMaker
  n_ShowcaseFrontWords -.-> n_ShowcaseFrontOwned
  n_ShowcaseFrontBand -.-> n_ShowcaseFrontFace
  n_ShowcaseFrontBand -.-> n_ShowcaseFrontMaker
  n_ShowcaseFrontBand -.-> n_ShowcaseFrontRule
  n_ShowcaseFrontSide -.-> n_ShowcaseFrontFace
  n_ShowcaseFrontSide -.-> n_ShowcaseFrontRule
  n_ShowcaseFrontSide -.-> n_ShowcaseFrontWhy
  n_ShowcaseFrontSide -.-> n_ShowcaseFrontWords
  n_ShowcaseFrontTile -.-> n_ShowcaseFrontMaker
  n_ShowcaseFrontTile -.-> n_ShowcaseFrontSaid
  n_ShowcaseOwnPage --> n_GalleryAddSheet
  n_ShowcaseOwnPage --> n_ProPaywallView
  n_ShowcaseOwnPage -.-> n_ShowcaseGetFoot
  n_ShowcaseOwnPage -.-> n_ShowcaseScreen
  n_ShowcaseGetFoot -.-> n_ShowcaseBy
  n_ShowcaseDrawing -.-> n_ShowcaseWell
  n_ShowcaseScreen -.-> n_ShowcaseAbout
  n_ShowcaseScreen -.-> n_ShowcaseDeck
  n_ShowcaseScreen -.-> n_ShowcaseDetails
  n_ShowcaseScreen -.-> n_ShowcaseFollows
  n_ShowcaseScreen -.-> n_ShowcaseFootWords
  n_ShowcaseScreen -.-> n_ShowcaseNumbers
  n_ShowcaseScreen -.-> n_ShowcasePageFoot
  n_ShowcaseScreen -.-> n_ShowcaseRemixes
  n_ShowcaseScreen -.-> n_ShowcaseReviews
  n_ShowcaseScreen -.-> n_ShowcaseStageView
  n_ShowcaseScreen -.-> n_ShowcaseTicks
  n_ShowcaseScreen -.-> n_ShowcaseTouch
  n_ShowcaseTouch -.-> n_Piece
  n_ShowcaseStageView -.-> n_ShowcaseDrawing
  n_ShowcaseStageView -.-> n_ShowcaseStageBack
  n_ShowcaseStageBack -.-> n_ShowcaseName
  n_ShowcaseStageBack -.-> n_ShowcaseScenery
  n_ShowcaseStageBack -.-> n_ShowcaseShapes
  n_ShowcaseDeck -.-> n_ShowcaseTile
  n_ShowcaseDeck -.-> n_ShowcaseTurnButton
  n_ShowcaseDeck -.-> n_ShowcaseTurnLine
  n_ShowcaseTile -.-> n_ShowcaseDrawing
  n_ShowcaseNumbers -.-> n_ShowcaseStars
  n_ShowcaseRemixes -.-> n_ShowcaseHead
  n_ShowcaseReviews -.-> n_ShowcaseHead
  n_ShowcaseReviews -.-> n_ShowcaseStars
  n_ShowcasePageFoot -.-> n_ShowcaseBy
  n_ShowcaseSentenceUp -.-> n_ShowcaseSentenceChoices
  n_ShowcaseSentenceUp -.-> n_ShowcaseSentenceRound
  n_ShowcaseSentenceUp -.-> n_ShowcaseSentenceShow
  n_ShowcaseSentenceShow -.-> n_ShowcaseSentenceButton
  n_ShowcaseSentenceChoices -.-> n_ShowcaseSentenceWord
  n_ShowcaseSentenceTyping -.-> n_ShowcaseSentenceRound
  n_ShowcaseSentenceTyping -.-> n_ShowcaseSentenceTyped
  n_ShowcaseSentenceTyped -.-> n_ShowcaseSentenceBeside
  n_ShowcaseSentenceTyped -.-> n_ShowcaseSentenceNearLine
  n_ShowcaseSentenceTyped -.-> n_ShowcaseSentencePicture
  n_ShowcaseSentenceAnswer -.-> n_ShowcaseSentencePage
  n_ShowcaseSentenceAnswer -.-> n_ShowcaseSentenceRound
  n_ShowcaseSentenceAnswer -.-> n_ShowcaseSentenceShut
  n_ShowcaseSentencePage -.-> n_ShowcaseSentenceBeside
  n_ShowcaseSentencePage -.-> n_ShowcaseSentenceButton
  n_ShowcaseSentencePage -.-> n_ShowcaseSentenceNearLine
  n_ShowcaseSentencePage -.-> n_ShowcaseSentencePicture
  n_ShowcaseSentencePage -.-> n_ShowcaseSentenceTile
  n_ShowcaseSentenceTile -.-> n_ShowcaseSentencePicture
  n_ShowcaseTab --> n_ShowcaseNoteView
  n_ShowcaseSwitchRow -.-> n_SettingsRowLabel
  n_TourDatePage -.-> n_GalleryWell
  n_ProjectHistoryView --> n_ProjectVersionRow
  n_ProjectHistoryView --> n_ProjectVersionView
  n_ProjectVersionView --> n_ProjectVersionFileView
  n_ProjectVersionFileView -.-> n_AIEditDiffLine
  n_HomeCardFace -.-> n_HomePicture
  n_HomeCardFace -.-> n_ProjectChoiceCircle
  n_HomeCardFace -.-> n_ProjectChosenRule
  n_HomeCardFace -.-> n_ProjectFailingBadge
  n_HomeCardFace -.-> n_ProjectMatchedName
  n_HomePicture -.-> n_ProjectGalleryCaption
  n_HomePicture -.-> n_ProjectLockedTile
  n_HomePicture -.-> n_ProjectNotDrawn
  n_HomePicture -.-> n_ProjectPartLocked
  n_HomePicture -.-> n_ProjectScriptLines
  n_HomeView --> n_ProjectHistoryView
  n_HomeView --> n_ProjectPageScreen
  n_HomeView -.-> n_HomeList
  n_HomeItemScreen -.-> n_HomeItemOpen
  n_HomeItemOpen --> n_ProjectPageScreen
  n_HomeItemOpen -.-> n_BuilderPartsDestination
  n_HomeItemOpen -.-> n_BuilderSavingBadge
  n_HomeItemOpen -.-> n_CopySettingsPage
  n_HomeItemOpen -.-> n_WidgetSettingsView
  n_HomeList --> n_ProjectMoveSheet
  n_HomeList -.-> n_HomeChips
  n_HomeList -.-> n_HomeEmpty
  n_HomeList -.-> n_HomeSplitLine
  n_HomeList -.-> n_ProjectFolderRow
  n_HomeList -.-> n_ProjectMissingCard
  n_HomeList -.-> n_ProjectPathRow
  n_HomeList -.-> n_ProjectSortMenu
  n_HomeList -.-> n_ProjectUndoNote
  n_HomeList -.-> n_ProjectViewToggle
  n_InvisibleSettingsRow --> n_InvisibleScreenshotView
  n_InvisibleSettingsRow --> n_SettingsRowLabel
  n_InvisibleScreenshotView -.-> n_InvisiblePickerRow
  n_LauncherSettingsRow --> n_LauncherAppsView
  n_LauncherSettingsRow --> n_SettingsRowLabel
  n_LauncherAppsView --> n_LauncherSlotSheet
  n_LauncherAppsView -.-> n_LauncherSlotRow
  n_LauncherAppsView -.-> n_LauncherTile
  n_LauncherSlotRow -.-> n_LauncherTile
  n_LauncherSlotSheet --> n_LauncherAppChooser
  n_LauncherSlotSheet --> n_LauncherSymbolGrid
  n_LauncherSlotSheet -.-> n_LauncherTile
  n_LauncherAppChooser -.-> n_LauncherTile
  n_LauncherPickPage -.-> n_LauncherPickPart
  n_HomeScreenScreen --> n_LayoutShareSheet
  n_HomeScreenScreen --> n_ProPaywallView
  n_HomeScreenScreen -.-> n_AIEditTopBarButton
  n_HomeScreenScreen -.-> n_LayoutEditorView
  n_LayoutAddSheet --> n_GalleryPickOpen
  n_LayoutAddSheet -.-> n_LayoutAppsStep
  n_LayoutAddSheet -.-> n_LayoutSizeStep
  n_LayoutWidgetPicker --> n_LayoutSizeStep
  n_LayoutWidgetPicker -.-> n_GalleryPickOpen
  n_LayoutSizeStep -.-> n_GalleryBadges
  n_LayoutSizeStep -.-> n_LayoutTiledWell
  n_LayoutAppSearchList -.-> n_LayoutBoxGlyph
  n_LayoutAppSearchList -.-> n_LayoutTileGlyph
  n_LayoutBackgroundSheet --> n_LayoutBackgroundColours
  n_LayoutBackgroundSheet --> n_LayoutColoursRow
  n_LayoutBackgroundSheet -.-> n_LayoutBackgroundNotes
  n_LayoutBackgroundSheet -.-> n_LayoutBackgroundPicture
  n_LayoutBackgroundSheet -.-> n_LayoutShapeRow
  n_LayoutBackgroundColours -.-> n_LayoutBackgroundNotes
  n_LayoutBackgroundColours -.-> n_LayoutBackgroundPicture
  n_LayoutAppsStep --> n_LayoutShortcutSheet
  n_LayoutAppsStep -.-> n_LayoutAppSearchList
  n_LayoutAppsSheet -.-> n_LayoutAppsStep
  n_LayoutEditorDebugView -.-> n_AppOpensView
  n_LayoutEditorDebugView -.-> n_LayoutEditorView
  n_LayoutEditorView --> n_LayoutSwapSheet
  n_LayoutEditorView -.-> n_LayoutAddSheet
  n_LayoutEditorView -.-> n_LayoutAppsSheet
  n_LayoutEditorView -.-> n_LayoutBackgroundSheet
  n_LayoutEditorView -.-> n_LayoutBoxGlyph
  n_LayoutEditorView -.-> n_LayoutDescribe
  n_LayoutEditorView -.-> n_LayoutNoteLine
  n_LayoutEditorView -.-> n_LayoutPageFoot
  n_LayoutEditorView -.-> n_LayoutPageMore
  n_LayoutEditorView -.-> n_LayoutPageSwipe
  n_LayoutEditorView -.-> n_LayoutPlaceFace
  n_LayoutEditorView -.-> n_LayoutPlaceNote
  n_LayoutEditorView -.-> n_LayoutPlacingPage
  n_LayoutEditorView -.-> n_LayoutReplaceSheet
  n_LayoutEditorView -.-> n_LayoutSelectedLineView
  n_LayoutEditorView -.-> n_LayoutTiledWell
  n_LayoutOpenSheet -.-> n_LayoutShareFoot
  n_LayoutOpenSheet -.-> n_LayoutShareLine
  n_LayoutOpenSheet -.-> n_LayoutSharePicture
  n_LayoutOpenSheet -.-> n_LayoutShareRule
  n_LayoutPageFoot -.-> n_LayoutPlaceFoot
  n_LayoutPageFoot -.-> n_LayoutPlacingButtonView
  n_LayoutPlaceFoot -.-> n_LayoutPlacingButtonView
  n_LayoutPlacingPage --> n_HomeScreenGuideSheet
  n_LayoutPlacingPage -.-> n_LayoutPlacingCard
  n_LayoutPlacingPage -.-> n_LayoutPlacingPhone
  n_LayoutPlacingCard -.-> n_LayoutPlacingButtonView
  n_LayoutPlacingPhone -.-> n_LayoutBoxGlyph
  n_LayoutPlacingPhone -.-> n_LayoutPlacingMarks
  n_LayoutPlacingPhone -.-> n_LayoutTiledWell
  n_LayoutReplaceSheet --> n_LayoutWidgetPicker
  n_LayoutShareDebugView --> n_LayoutShareSheet
  n_LayoutSharePicture -.-> n_LayoutSharePage
  n_LayoutShareSheet --> n_LayoutShareSystemSheet
  n_LayoutShareSheet -.-> n_LayoutShareFoot
  n_LayoutShareSheet -.-> n_LayoutShareLine
  n_LayoutShareSheet -.-> n_LayoutSharePicture
  n_LayoutShareSheet -.-> n_LayoutShareRule
  n_LayoutShareSheet -.-> n_LayoutShareSwitch
  n_LayoutShareLine -.-> n_LayoutShareLabel
  n_LayoutShareSwitch -.-> n_LayoutShareLabel
  n_LayoutTiledWell -.-> n_BuilderCanvasWell
  n_LayoutTiledWell -.-> n_LayoutPageWaves
  n_LayoutWidgetView -.-> n_BuilderPartsDestination
  n_LayoutWidgetView -.-> n_ProjectPageView
  n_LayoutsTab --> n_HomeScreenScreen
  n_LayoutsTab --> n_LayoutShareSheet
  n_LayoutsTab --> n_LayoutWidgetView
  n_LayoutsTab -.-> n_AIEditTopBarButton
  n_LayoutsTab -.-> n_CurrentLayoutCard
  n_LayoutsTab -.-> n_LayoutsTabEmpty
  n_LayoutsTab -.-> n_SmallLayoutCard
  n_LayoutsTabEmpty -.-> n_LayoutStepPicture
  n_CurrentLayoutCard -.-> n_LayoutStepPicture
  n_CurrentLayoutCard -.-> n_ProjectLayersBadge
  n_SmallLayoutCard -.-> n_LayoutStepPicture
  n_PlacePicker -.-> n_LocationOffRow
  n_ProjectPageScreen -.-> n_AIEditEntryButton
  n_ProjectPageScreen -.-> n_PageCanvas
  n_SettingsPage --> n_ItemEditor
  n_SettingsPage -.-> n_AppRow
  n_SettingsPage -.-> n_ChoiceRow
  n_SettingsPage -.-> n_GalleryWell
  n_SettingsPage -.-> n_PickRow
  n_SettingsPage -.-> n_PlaceRow
  n_SettingsPage -.-> n_SymbolRow
  n_SettingsPage -.-> n_TextRow
  n_SettingsPage -.-> n_TimeRow
  n_SettingsPage -.-> n_ToggleRow
  n_SettingsPage -.-> n_WeekDots
  n_ChoiceRow -.-> n_PictureChoiceRow
  n_SymbolRow -.-> n_PictureChoiceRow
  n_PlaceRow --> n_PlacePicker
  n_PlaceRow -.-> n_LocationOffRow
  n_ItemEditor -.-> n_ItemFieldRow
  n_ItemFieldRow --> n_PlacePicker
  n_ItemFieldRow -.-> n_DaysRow
  n_AppShell --> n_ContentView
  n_AppShell --> n_PackagesView
  n_AppShell --> n_ProPaywallView
  n_AppShell -.-> n_GalleryView
  n_AppShell -.-> n_LayoutOpenWindowProbe
  n_AppShell -.-> n_LayoutsTab
  n_AppShell -.-> n_ProjectsView
  n_AppShell -.-> n_ScrollProbeControls
  n_AppShell -.-> n_SettingsView
  n_AppShell -.-> n_WidgetActivityView
  n_FirstRunQuestion -.-> n_StartTile
  n_WidgetSetUpSheet -.-> n_WidgetSetUpField
  n_WidgetSetUpField --> n_ItemEditor
  n_WidgetSetUpField --> n_PlacePicker
  n_NeedsSetupCards -.-> n_NeedsSetupCard
  n_PageChoiceList -.-> n_ActionPickLabel
  n_ProjectBrowser -.-> n_ProjectCardsList
  n_ProjectCardsList --> n_ProjectMoveSheet
  n_ProjectCardsList -.-> n_ProjectCard
  n_ProjectCardsList -.-> n_ProjectChips
  n_ProjectCardsList -.-> n_ProjectCompactRow
  n_ProjectCardsList -.-> n_ProjectFolderRow
  n_ProjectCardsList -.-> n_ProjectMissingCard
  n_ProjectCardsList -.-> n_ProjectPathRow
  n_ProjectCardsList -.-> n_ProjectSortMenu
  n_ProjectCardsList -.-> n_ProjectUndoNote
  n_ProjectCardsList -.-> n_ProjectViewToggle
  n_ProjectCard -.-> n_ProjectCardField
  n_ProjectCard -.-> n_ProjectChoiceCircle
  n_ProjectCard -.-> n_ProjectChosenRule
  n_ProjectCard -.-> n_ProjectFailingBadge
  n_ProjectCard -.-> n_ProjectLayersBadge
  n_ProjectCard -.-> n_ProjectMatchedName
  n_ProjectCardField -.-> n_ProjectGalleryCaption
  n_ProjectCardField -.-> n_ProjectLockedTile
  n_ProjectCardField -.-> n_ProjectPartTile
  n_ProjectCardField -.-> n_ProjectScriptLines
  n_ProjectPartTile -.-> n_ProjectNotDrawn
  n_ProjectPartTile -.-> n_ProjectPartLocked
  n_ProjectPartTile -.-> n_TreePicture
  n_ProjectColorsSheet -.-> n_BuilderPreviewTile
  n_ProjectColorsSheet -.-> n_ProjectChoiceCircle
  n_ProjectPartsSections -.-> n_ProjectPartRow
  n_ProjectPartRow -.-> n_PagerWell
  n_ProjectPartRow -.-> n_ProjectFailingBadge
  n_ProjectPartRow -.-> n_ProjectLayersBadge
  n_ProjectFolderRow -.-> n_ProjectMatchedName
  n_ProjectCompactRow -.-> n_ProjectChoiceCircle
  n_ProjectCompactRow -.-> n_ProjectChosenRule
  n_ProjectCompactRow -.-> n_ProjectFailingBadge
  n_ProjectCompactRow -.-> n_ProjectLayersBadge
  n_ProjectCompactRow -.-> n_ProjectMatchedName
  n_ProjectCompactRow -.-> n_ProjectNotDrawn
  n_ProjectCompactRow -.-> n_ProjectPartLocked
  n_ProjectCompactRow -.-> n_ProjectPartTile
  n_ProjectCompactRow -.-> n_TreePicture
  n_ProjectLastRunsRow -.-> n_AIEditFixButton
  n_ProjectPreviewsHeader -.-> n_PagerDots
  n_ProjectPreviewsHeader -.-> n_PagerWell
  n_ProjectSetupSection -.-> n_ActionSettingRow
  n_CopySettingsPage -.-> n_SettingsPage
  n_ProjectsView --> n_BlocksPlaceholder
  n_ProjectsView --> n_HomeNewSheet
  n_ProjectsView --> n_MissingProjectView
  n_ProjectsView --> n_ProjectColorsSheet
  n_ProjectsView --> n_ProjectPageView
  n_ProjectsView -.-> n_AIEditTopBarButton
  n_ProjectsView -.-> n_HomeView
  n_ProjectsView -.-> n_ImportingBadge
  n_ProjectsView -.-> n_NewProjectSheet
  n_ProjectsView -.-> n_ProjectBrowser
  n_ProjectFilesView --> n_BuilderFileView
  n_ProjectFilesView --> n_BuilderPartsDestination
  n_ProjectFilesView --> n_CopySettingsPage
  n_ProjectFilesView --> n_DataTestView
  n_ProjectFilesView --> n_ProjectHistoryView
  n_ProjectFilesView --> n_ProjectPageScreen
  n_ProjectFilesView --> n_WidgetActivityView
  n_ProjectFilesView --> n_WidgetSettingsView
  n_ProjectFilesView -.-> n_AIEditTopBarButton
  n_ProjectFilesView -.-> n_BuilderPageSection
  n_ProjectFilesView -.-> n_BuilderSavingBadge
  n_ProjectFilesView -.-> n_ImportingBadge
  n_ProjectFilesView -.-> n_NeedsSetupCards
  n_ProjectFilesView -.-> n_ProjectAnswersSection
  n_ProjectFilesView -.-> n_ProjectLastRunsRow
  n_ProjectFilesView -.-> n_ProjectPartsEmpty
  n_ProjectFilesView -.-> n_ProjectPartsSections
  n_ProjectFilesView -.-> n_ProjectPutOnHomeRow
  n_ProjectPageView -.-> n_HomeItemScreen
  n_ProjectPageView -.-> n_ProjectFilesView
  n_ProjectPageView -.-> n_ReceivedPageView
  n_ReceivedPageView --> n_ReceivedCodeView
  n_ReceivedPageView --> n_ReceivedLargePicture
  n_ReceivedPageView -.-> n_ReceivedFoot
  n_ReceivedPageView -.-> n_ReceivedParts
  n_ReceivedPageView -.-> n_ReceivedQuestion
  n_ReceivedParts -.-> n_ReceivedAddressRow
  n_ReceivedParts -.-> n_ReceivedRow
  n_ReceivedParts -.-> n_ReceivedTile
  n_ReceivedRow -.-> n_ReceivedChevron
  n_ReceivedAddressRow -.-> n_ReceivedChevron
  n_ReceivedFoot -.-> n_ReceivedButton
  n_ReceivedQuestion -.-> n_ReceivedButton
  n_ReceivedCodeView -.-> n_ReceivedCopyAll
  n_SendSheet --> n_SendLookOverView
  n_SendSheet --> n_SendSettingSheet
  n_SendSheet --> n_SendShareSheet
  n_SendSheet -.-> n_SendAnswerView
  n_SendSheet -.-> n_SendArrow
  n_SendSheet -.-> n_SendBar
  n_SendSheet -.-> n_SendChoice
  n_SendSheet -.-> n_SendFieldView
  n_SendSheet -.-> n_SendKeyView
  n_SendSheet -.-> n_SendPicture
  n_SendSheet -.-> n_SendRows
  n_SendSheet -.-> n_SendSettingRow
  n_SendSheet -.-> n_SendText
  n_SendBar -.-> n_SendText
  n_SendFieldView -.-> n_SendText
  n_SendRows -.-> n_SendText
  n_SendPicture -.-> n_SendTile
  n_SendTile -.-> n_BuilderPreviewTile
  n_SendSettingSheet -.-> n_SendChoice
  n_SendSettingSheet -.-> n_SendFieldView
  n_SendSettingSheet -.-> n_SendText
  n_SendCheckingView -.-> n_SendText
  n_SendKeyView -.-> n_SendText
  n_SendAnswerView -.-> n_SendArrow
  n_SendAnswerView -.-> n_SendText
  n_SendLookOverView -.-> n_SendBar
  n_SendLookOverView -.-> n_SendPicture
  n_SendLookOverView -.-> n_SendText
  n_SendLookOverView -.-> n_SendThumbnail
  n_SendLookOverView -.-> n_SendTile
  n_WidgetSettingsView -.-> n_WidgetActionSections
  n_WidgetActionSections --> n_WhenTappedPicker
  n_WidgetActionSections -.-> n_ActionSettingRow
  n_WhenTappedPicker --> n_ActionAppList
  n_WhenTappedPicker --> n_ActionCodeList
  n_WhenTappedPicker --> n_ActionFunctionList
  n_WhenTappedPicker --> n_ActionLinkField
  n_WhenTappedPicker --> n_ActionPickLabel
  n_WhenTappedPicker --> n_PageChoiceList
  n_WhenTappedPicker -.-> n_ActionPickRow
  n_ActionPickRow -.-> n_ActionPickLabel
  n_ActionFunctionList -.-> n_ActionPickLabel
  n_ActionCodeList -.-> n_ActionPickLabel
  n_ActionAppList -.-> n_ActionPickLabel
  n_IDEScene --> n_ProjectMoveSummaryView
  n_IDEScene -.-> n_AppShell
  n_IDEScene -.-> n_SceneCounts
  n_IDEScene -.-> n_SceneTitle
  n_ContentView --> n_ConsoleRunsLogView
  n_ContentView -.-> n_BuilderLockedNote
  n_ContentView -.-> n_BuilderReadOnlyTag
  n_ContentView -.-> n_ConsoleBanner
  n_ContentView -.-> n_EditorAIEditMenuRow
  n_ContentView -.-> n_EditorAIEditTopButton
  n_ContentView -.-> n_EditorPanel
  n_ContentView -.-> n_EditorPreviewPane
  n_ContentView -.-> n_EditorZoomMenuRow
  n_ContentView -.-> n_HUDView
  n_ContentView -.-> n_LaneReadoutRow
  n_ContentView -.-> n_ReplBar
  n_ReplBar -.-> n_PromptField
  n_TestReportSheet --> n_TestReportReader
  n_TestReportSheet --> n_TestReportWidgets
  n_TestReportSheet -.-> n_TestReportShare
  n_TestReportReader -.-> n_TestReportText
  n_TestReportRows --> n_TestReportSheet
  n_TestReportRows -.-> n_SettingsRowLabel
  n_TestReportActivityButton --> n_TestReportSheet
  n_AdvancedSettingsView -.-> n_SettingsRowLabel
  n_AppOpensRow --> n_AppOpensView
  n_AppOpensRow --> n_SettingsRowLabel
  n_DeveloperModeSection --> n_DeveloperLogsView
  n_DeveloperModeSection --> n_SettingsRowLabel
  n_DeveloperModeSection -.-> n_ShowcaseSwitchRow
  n_DeveloperModeSection -.-> n_TestReportRows
  n_DeveloperLogsView --> n_WidgetActivityView
  n_EditorThemePicker --> n_ProPaywallView
  n_EditorThemePicker --> n_ThemeMaker
  n_EditorThemePicker -.-> n_EditorThemeSwatch
  n_GateMeasurementsRow --> n_ActivitySheet
  n_GateMeasurementsRow -.-> n_SettingsRowLabel
  n_PackagesView --> n_PackageFilesView
  n_PackagesView -.-> n_IncludedPackagesSection
  n_PackageFilesView -.-> n_PackageFileRows
  n_PackageFileRows --> n_PackageSourceView
  n_IncludedPackagesSection --> n_BundledPackagePage
  n_IncludedPackagesSection -.-> n_IncludedRow
  n_BundledPackagePage --> n_NoticePage
  n_BundledPackagePage -.-> n_PackageFileRows
  n_SettingsView --> n_AcknowledgementsView
  n_SettingsView --> n_AdvancedSettingsView
  n_SettingsView --> n_PackagesView
  n_SettingsView --> n_ProPaywallView
  n_SettingsView --> n_SettingsRowLabel
  n_SettingsView -.-> n_AIEditSettingsRow
  n_SettingsView -.-> n_AppOpensRow
  n_SettingsView -.-> n_DeveloperModeSection
  n_SettingsView -.-> n_EditorThemePicker
  n_SettingsView -.-> n_GateMeasurementsRow
  n_SettingsView -.-> n_InvisibleSettingsRow
  n_SettingsView -.-> n_LauncherSettingsRow
  n_ThemeMaker -.-> n_ThemeSample
  n_ProPaywallView -.-> n_ProThemeSwatch
  n_WidgetActivityView --> n_RunDetailView
  n_WidgetActivityView --> n_ShareSheet
  n_WidgetActivityView -.-> n_ActivityRowView
  n_WidgetActivityView -.-> n_ActivityStripView
  n_WidgetActivityView -.-> n_LiftCardView
  n_WidgetActivityView -.-> n_TestReportActivityButton
  n_RunDetailView -.-> n_AIEditFixButton
  n_RunDetailView -.-> n_ImportHintView
  n_RunDetailView -.-> n_LiftCardView</script>
{% endraw %}
<h3>Screens, as a list</h3>
<ol class="hiw-list"><li><strong>AIEditSettingsRow</strong> <span class="meta">(App/AIEdit/AIEditAccess.swift line 66; opens AIEditKeySettings, ProPaywallView, SettingsRowLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditCardView</strong> <span class="meta">(App/AIEdit/AIEditCardView.swift line 10; holds AIEditFindingsShare, AIEditPieceAskCard, AIEditPieceCard)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditFindingsShare</strong> <span class="meta">(App/AIEdit/AIEditCardView.swift line 224)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditChatView</strong> <span class="meta">(App/AIEdit/AIEditChatView.swift line 45; opens AIEditKeyPage; holds AIEditCardView, AIEditChangeCard, AIEditChatHead, AIEditPieceChip, AIEditSourcesView, LayoutChatStart)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditChangeCard</strong> <span class="meta">(App/AIEdit/AIEditChatView.swift line 575; holds AIEditCardDiffLine)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditCardDiffLine</strong> <span class="meta">(App/AIEdit/AIEditChatView.swift line 697)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditChatProjectLine</strong> <span class="meta">(App/AIEdit/AIEditChatView.swift line 747)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditChatMore</strong> <span class="meta">(App/AIEdit/AIEditChatView.swift line 771; opens TestReportSheet; holds TestReportChatItem)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditChatHead</strong> <span class="meta">(App/AIEdit/AIEditChatView.swift line 810; holds AIEditChatMore, AIEditChatProjectLine)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditSourcesView</strong> <span class="meta">(App/AIEdit/AIEditChatView.swift line 879)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditSelectText</strong> <span class="meta">(App/AIEdit/AIEditChatView.swift line 909; holds AIEditSelectableText)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditSelectableText</strong> <span class="meta">(App/AIEdit/AIEditChatView.swift line 932 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditEntryButton</strong> <span class="meta">(App/AIEdit/AIEditEntry.swift line 321)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditFixButton</strong> <span class="meta">(App/AIEdit/AIEditEntry.swift line 471)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditFramePanel</strong> <span class="meta">(App/AIEdit/AIEditFrame.swift line 252; opens AIEditFrameSessions; holds AIEditChatView, AIEditFrameHead)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditFrameHead</strong> <span class="meta">(App/AIEdit/AIEditFrame.swift line 294; holds AIEditChatMore)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditFrameSessions</strong> <span class="meta">(App/AIEdit/AIEditFrame.swift line 379; holds AIEditSessionsView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditBuilderTopButton</strong> <span class="meta">(App/AIEdit/AIEditOverBuilder.swift line 105)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditBuilderPanel</strong> <span class="meta">(App/AIEdit/AIEditOverBuilder.swift line 162; holds AIEditFramePanel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderChatEditingViews</strong> <span class="meta">(App/AIEdit/AIEditOverBuilder.swift line 183; holds BuilderCanvasView, BuilderCanvasWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderChatSetupView</strong> <span class="meta">(App/AIEdit/AIEditOverBuilder.swift line 266; holds BuilderSetupDisplay)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditPieceCard</strong> <span class="meta">(App/AIEdit/AIEditPieceCard.swift line 8; holds AIEditPieceCode, AIEditPieceHead, AIEditPieceLines, AIEditPiecePicture, AIEditPieceValue)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditPieceAskCard</strong> <span class="meta">(App/AIEdit/AIEditPieceCard.swift line 114; holds AIEditPieceCode, AIEditPieceHead, AIEditPieceValue)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditPieceHead</strong> <span class="meta">(App/AIEdit/AIEditPieceCard.swift line 195)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditPieceValue</strong> <span class="meta">(App/AIEdit/AIEditPieceCard.swift line 219; holds BuilderFormulaSwatch)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditPieceLines</strong> <span class="meta">(App/AIEdit/AIEditPieceCard.swift line 267)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditPiecePicture</strong> <span class="meta">(App/AIEdit/AIEditPieceCard.swift line 282; holds BuilderCanvasWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditPieceCode</strong> <span class="meta">(App/AIEdit/AIEditPieceCard.swift line 317; holds AIEditCardDiffLine)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditPieceChip</strong> <span class="meta">(App/AIEdit/AIEditPieceCard.swift line 356)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditSessionsView</strong> <span class="meta">(App/AIEdit/AIEditSessionsList.swift line 228)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditTopBarButton</strong> <span class="meta">(App/AIEdit/AIEditTopBar.swift line 19)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditSheetHost</strong> <span class="meta">(App/AIEdit/AIEditTopBar.swift line 185; holds AIEditSheetContent)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditSheetContent</strong> <span class="meta">(App/AIEdit/AIEditTopBar.swift line 278; holds AIEditChatView, AIEditSessionsView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditDiffLine</strong> <span class="meta">(App/AIEdit/AIEditView.swift line 293)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditKeyAbout</strong> <span class="meta">(App/AIEdit/AIEditView.swift line 368)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditKeySection</strong> <span class="meta">(App/AIEdit/AIEditView.swift line 402)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditKeySettings</strong> <span class="meta">(App/AIEdit/AIEditView.swift line 467; holds AIEditKeyPage)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AIEditKeyPage</strong> <span class="meta">(App/AIEdit/AIEditView.swift line 478; holds AIEditKeyAbout, AIEditKeySection)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AcknowledgementsView</strong> <span class="meta">(App/Acknowledgements.swift line 331; opens AckRow, NoticePage)</span><br>The open-source software in the app and the licence of each. <span class="kind amber" title="anchor App/Acknowledgements.swift AcknowledgementsView: was 7f88159034bc, now eb79f395a6d6">The code changed after this was last checked.</span></li><li><strong>AckRow</strong> <span class="meta">(App/Acknowledgements.swift line 387)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>NoticePage</strong> <span class="meta">(App/Acknowledgements.swift line 413; holds NoticeBlock)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>NoticeBlock</strong> <span class="meta">(App/Acknowledgements.swift line 439)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectCodeListView</strong> <span class="meta">(App/Backup/ProjectBackupView.swift line 56)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectReachView</strong> <span class="meta">(App/Backup/ProjectBackupView.swift line 72)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>RestoreSheet</strong> <span class="meta">(App/Backup/ProjectBackupView.swift line 246; holds ProjectCodeListView, ProjectReachView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HoldProbeView</strong> <span class="meta">(App/Bridge/HoldProbeView.swift line 19)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AnimationFilesPicker</strong> <span class="meta">(App/Builder/AnimationInspector.swift line 313 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AnimationInspector</strong> <span class="meta">(App/Builder/AnimationInspector.swift line 378; opens AnimationFilesPicker; holds DeferredPhotosPickerRows)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AnimationLayersSection</strong> <span class="meta">(App/Builder/AnimationInspector.swift line 752; holds BuilderDataPicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderAccentToggle</strong> <span class="meta">(App/Builder/BuilderAccentToggle.swift line 10)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderValueConnect</strong> <span class="meta">(App/Builder/BuilderAddConnect.swift line 266; holds BuilderAddHeading, BuilderAddRowLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPlaceAsk</strong> <span class="meta">(App/Builder/BuilderAddConnect.swift line 403)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderAddButton</strong> <span class="meta">(App/Builder/BuilderAddPopover.swift line 241; holds BuilderAddPanel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderAddPanel</strong> <span class="meta">(App/Builder/BuilderAddPopover.swift line 305; holds BuilderAddHeading, BuilderAddRowLabel, BuilderAddSearchField, BuilderLinkedAddSection)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderAddHeading</strong> <span class="meta">(App/Builder/BuilderAddPopover.swift line 707)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderAddRowLabel</strong> <span class="meta">(App/Builder/BuilderAddPopover.swift line 725)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderAddSearchField</strong> <span class="meta">(App/Builder/BuilderAddSearch.swift line 103)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFollowSection</strong> <span class="meta">(App/Builder/BuilderBindings.swift line 207; holds BuilderDataPicker, BuilderFollowDataRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderBoardSection</strong> <span class="meta">(App/Builder/BuilderBoard.swift line 326; opens ProPaywallView; holds BuilderDataPicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderBoardTracksRow</strong> <span class="meta">(App/Builder/BuilderBoard.swift line 511)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderButtonArgsSection</strong> <span class="meta">(App/Builder/BuilderButtonArgsSection.swift line 26)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCanvasScreen</strong> <span class="meta">(App/Builder/BuilderCanvasView.swift line 33; holds BuilderCanvasView, BuilderCodeDisplayView)</span><br>The Builder's canvas screen, titled "Builder". It opens the widget's design and shows the canvas; if it cannot (the Builder is off for the project, or the design or the widget's code is missing) it says "PyWidget couldn't find this widget's code." instead. While it is open it watches the design and the widget file: a change made outside (in Files, another app or another window) brings a question, "Use that version" or "Keep yours". Leaving the screen stops the watching. <span class="kind amber" title="anchor App/Builder/BuilderCanvasView.swift BuilderCanvasScreen: was d16d93c618b6, now 763de70be4d8">The code changed after this was last checked.</span></li><li><strong>BuilderCanvasView</strong> <span class="meta">(App/Builder/BuilderCanvasView.swift line 91; opens BuilderConnectSheet, BuilderPreviewView, BuilderSharedForm, BuilderWebDataForm; holds BuilderAddButton, BuilderBlankSize, BuilderCanvasWell, BuilderCodeFoldedStrip, BuilderCodeHandle, BuilderCodeWatch, BuilderColumnHandle, BuilderControlPreview, BuilderControlRows, BuilderDisplayMenu, BuilderDisplayStrip, BuilderLayerList, BuilderLinkedDim, BuilderPythonShelfWatch, BuilderRefreshWatch, BuilderStageAddPage, BuilderStagePager, BuilderStagePagesStrip, BuilderStagePinch, BuilderTestButton, BuilderTestLine, BuilderThemeButton)</span><br>The canvas itself. The widget is drawn live, by the same renderer the Home Screen uses, at the real point size of the size chosen above it, in light or dark as the app is. Over each piece of the widget lies an invisible handle in the place the renderer drew it: a tap chooses the piece, and a drag moves it, lighting the container under the finger and showing a bar where it will go. The toolbar holds Undo, Redo and Add; under the canvas are Preview (BuilderPreviewView), the chosen piece's moves and the Layers list, which names every piece and where it sits. Every new Builder widget starts with one refresh button in its top right corner (T-5817). Like any piece it can be dragged; when it is let go it rests in the corner nearest the finger, so it is only ever in one of the four corners, and a drop exactly on a middle line goes right or down. The same moves are in the piece's Move menu, its row in Layers and its VoiceOver actions ("Move to the top left corner" and so on), so no corner needs a drag. VoiceOver reads where it sits, such as "Top right corner". If the button is deleted and added back, it goes to the first free corner, top right first. The corner is saved in the project's design, and the widget file the Builder writes draws the button in that corner at every size. Tests: Tests/BuilderCanvasLayoutTests.swift (a new widget holds one refresh button, top right; a drop near each corner snaps there; the bundled runtime draws it in each corner) and UITests/BuilderCanvasUITests.swift (the button dragged with a finger to each corner, and moved to each by its accessibility actions alone). Seen on the iPhone 17e Simulator (2026-12-03, MacBook runner job J-20261203-0003-land-chk-a5ab71-1-0027a2): testTheRefreshButtonDraggedToEachCornerAndAPieceSnappedIntoARow made a new widget, found its one refresh button on the canvas, and dragged it with a finger to the bottom right, bottom left, top left and top right corners in turn, Layers reading each corner after each drop; it passed in 72 s. Its screenshots stay in that run's result bundle on the MacBook and are not copied here. <span class="kind amber" title="anchor App/Builder/BuilderCanvasView.swift BuilderCanvasView: was 69b2ed407d34, now 8f815a50489c">The code changed after this was last checked.</span></li><li><strong>BuilderCanvasWell</strong> <span class="meta">(App/Builder/BuilderCanvasView.swift line 990)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTestButton</strong> <span class="meta">(App/Builder/BuilderCanvasView.swift line 1105)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTestLine</strong> <span class="meta">(App/Builder/BuilderCanvasView.swift line 1134)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderChartSection</strong> <span class="meta">(App/Builder/BuilderChartSection.swift line 10; holds BuilderChartSeriesSection, BuilderDataPicker, BuilderSettingNumber)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderChartLineRow</strong> <span class="meta">(App/Builder/BuilderChartSection.swift line 242; holds BuilderDataPicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderChartFormRow</strong> <span class="meta">(App/Builder/BuilderChartSection.swift line 294)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderChartSeriesSection</strong> <span class="meta">(App/Builder/BuilderChartSeriesSection.swift line 307; holds BuilderChartAcrossEnd, BuilderChartFieldMenu, BuilderChartSeriesName)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderChartFieldMenu</strong> <span class="meta">(App/Builder/BuilderChartSeriesSection.swift line 494)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderChartSeriesName</strong> <span class="meta">(App/Builder/BuilderChartSeriesSection.swift line 535)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderChartAcrossEnd</strong> <span class="meta">(App/Builder/BuilderChartSeriesSection.swift line 566)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCodeDisplayView</strong> <span class="meta">(App/Builder/BuilderCodeDisplay.swift line 107; holds BuilderCanvasWell, BuilderSizePicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCodeHandle</strong> <span class="meta">(App/Builder/BuilderCodeFold.swift line 111)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCodeFoldedStrip</strong> <span class="meta">(App/Builder/BuilderCodeFold.swift line 212; holds BuilderCanvasWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderColumnHandle</strong> <span class="meta">(App/Builder/BuilderCodeFold.swift line 417)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCodeFunctionBar</strong> <span class="meta">(App/Builder/BuilderCodeFunctionBar.swift line 17; holds BuilderRunWithField, LaneReadoutRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderRunWithField</strong> <span class="meta">(App/Builder/BuilderCodeFunctionBar.swift line 229)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCodeNote</strong> <span class="meta">(App/Builder/BuilderCodeFunctionBar.swift line 257)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderViewButton</strong> <span class="meta">(App/Builder/BuilderCodeView.swift line 290; holds BuilderViewPicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderViewPicker</strong> <span class="meta">(App/Builder/BuilderCodeView.swift line 320)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderEditingViews</strong> <span class="meta">(App/Builder/BuilderCodeView.swift line 414; holds BuilderCanvasView, BuilderCodeOnlyView, BuilderCodeView, BuilderDataPanel, BuilderDataTab, BuilderDraftView, BuilderSetupPanel, BuilderSetupTab)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCodeView</strong> <span class="meta">(App/Builder/BuilderCodeView.swift line 519; holds BuilderCodeBody)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCodeBody</strong> <span class="meta">(App/Builder/BuilderCodeView.swift line 539; opens BuilderRenameSheet; holds BuilderCodeFileBar, BuilderCodeFunctionBar, BuilderCodeNote, BuilderLockedText, BuilderOwnStage, BuilderProjectFileList, ConsoleBanner, EditorPanel, ReplBar)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderOwnStage</strong> <span class="meta">(App/Builder/BuilderCodeView.swift line 736; holds BuilderCanvasWell, BuilderCodeFoldedStrip, BuilderCodeHandle, BuilderDrawingLine, BuilderSizePicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCodeFileBar</strong> <span class="meta">(App/Builder/BuilderCodeView.swift line 831; holds BuilderReadOnlyButton, EditorRunMenu)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderReadOnlyButton</strong> <span class="meta">(App/Builder/BuilderCodeView.swift line 994)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderColorWell</strong> <span class="meta">(App/Builder/BuilderColorWell.swift line 9 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderConnectSheet</strong> <span class="meta">(App/Builder/BuilderConnectData.swift line 578)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderControlPreview</strong> <span class="meta">(App/Builder/BuilderControl.swift line 161)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderControlRows</strong> <span class="meta">(App/Builder/BuilderControl.swift line 204; holds BuilderIconGrid, BuilderPageAddress)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCutRow</strong> <span class="meta">(App/Builder/BuilderCutAndTint.swift line 81; holds BuilderShapePointsRow, BuilderStepperField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTintRow</strong> <span class="meta">(App/Builder/BuilderCutAndTint.swift line 164)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLayerFromRows</strong> <span class="meta">(App/Builder/BuilderDataFromLayer.swift line 57; holds BuilderDataRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataTab</strong> <span class="meta">(App/Builder/BuilderDataPanel.swift line 18; holds BuilderDataPanel, BuilderOwnStage)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataPanel</strong> <span class="meta">(App/Builder/BuilderDataPanel.swift line 34; opens BuilderDataAdd; holds BuilderDataCardPage, BuilderDataReach, BuilderDataRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataRow</strong> <span class="meta">(App/Builder/BuilderDataPanel.swift line 189; holds BuilderDataRowLook)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataRowLook</strong> <span class="meta">(App/Builder/BuilderDataPanel.swift line 209)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataReach</strong> <span class="meta">(App/Builder/BuilderDataPanel.swift line 282)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataCardPage</strong> <span class="meta">(App/Builder/BuilderDataPanel.swift line 314; holds BuilderAskAIRow, BuilderDataNowHeading, BuilderDataReach, BuilderDataRow, BuilderDataRowLook, BuilderDataValueRow, SettingsPage)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataNowHeading</strong> <span class="meta">(App/Builder/BuilderDataPanel.swift line 513)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataAdd</strong> <span class="meta">(App/Builder/BuilderDataPanel.swift line 554; holds BuilderAddHeading, BuilderAddRowLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderAskAIRow</strong> <span class="meta">(App/Builder/BuilderDataPiece.swift line 144; holds BuilderDataRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataValueRow</strong> <span class="meta">(App/Builder/BuilderDataToLayer.swift line 108)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFileView</strong> <span class="meta">(App/Builder/BuilderDesignEdit.swift line 218; holds BuilderLockedNote, BuilderReadOnlyTag, DesignCodeView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>DesignCodeView</strong> <span class="meta">(App/Builder/BuilderDesignEdit.swift line 304 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDisplayStrip</strong> <span class="meta">(App/Builder/BuilderDisplays.swift line 170)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDisplayMenu</strong> <span class="meta">(App/Builder/BuilderDisplays.swift line 214)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFillWidthPicker</strong> <span class="meta">(App/Builder/BuilderFillAndInside.swift line 12)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderGaugeInsideLook</strong> <span class="meta">(App/Builder/BuilderFillAndInside.swift line 62)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFollowDataRow</strong> <span class="meta">(App/Builder/BuilderFollowData.swift line 173; holds BuilderFollowConnect, BuilderFollowSheet)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFollowWhy</strong> <span class="meta">(App/Builder/BuilderFollowLines.swift line 728)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFollowChoiceMenu</strong> <span class="meta">(App/Builder/BuilderFollowLines.swift line 1223)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFollowSheet</strong> <span class="meta">(App/Builder/BuilderFollowPanel.swift line 300; holds BuilderDataMenu)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFollowConnect</strong> <span class="meta">(App/Builder/BuilderFollowPanel.swift line 342; holds BuilderAddHeading, BuilderAddRowLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTryBar</strong> <span class="meta">(App/Builder/BuilderFollowPanel.swift line 460; holds BuilderFollowStrip)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFollowNumberField</strong> <span class="meta">(App/Builder/BuilderFollowPanel.swift line 609; holds BuilderFollowWhy)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFollowSymbolPick</strong> <span class="meta">(App/Builder/BuilderFollowPicks.swift line 299; opens BuilderIconGrid)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFollowingRows</strong> <span class="meta">(App/Builder/BuilderFollowRow.swift line 244; holds BuilderChoiceRow, BuilderFollowWhy)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFollowStrip</strong> <span class="meta">(App/Builder/BuilderFollowStrip.swift line 115)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFormulaSwatch</strong> <span class="meta">(App/Builder/BuilderFormulaLists.swift line 190)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFormulaSheet</strong> <span class="meta">(App/Builder/BuilderFormulaSheet.swift line 9; holds BuilderFormulaSwatch)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderNewFormulaRow</strong> <span class="meta">(App/Builder/BuilderFormulaSheet.swift line 577; opens BuilderFormulaSheet)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFunctionOpenRow</strong> <span class="meta">(App/Builder/BuilderFunctionOpen.swift line 179; holds BuilderFunctionOpenLabel, BuilderRefreshRows)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFunctionOpenLabel</strong> <span class="meta">(App/Builder/BuilderFunctionOpen.swift line 202)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderRefreshRows</strong> <span class="meta">(App/Builder/BuilderFunctionOpen.swift line 230; holds BuilderFunctionOpenLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderGaugeSection</strong> <span class="meta">(App/Builder/BuilderGaugeSection.swift line 88; holds BuilderDataPicker, BuilderGaugeInsideLook, BuilderIconRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderImageSection</strong> <span class="meta">(App/Builder/BuilderImageSection.swift line 422; holds BuilderDataPicker, BuilderQRCodeField, BuilderTintRow, InvisiblePickerRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderInvisibleRow</strong> <span class="meta">(App/Builder/BuilderInvisible.swift line 14; opens BuilderInvisibleSheet)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderInvisibleSheet</strong> <span class="meta">(App/Builder/BuilderInvisible.swift line 100; opens InvisibleScreenshotView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLayerDataFiles</strong> <span class="meta">(App/Builder/BuilderLayerDataFiles.swift line 240; opens BuilderDataFileView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataFileView</strong> <span class="meta">(App/Builder/BuilderLayerDataFiles.swift line 345; holds DesignCodeView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataPicker</strong> <span class="meta">(App/Builder/BuilderLayerDataFiles.swift line 544; holds BuilderChoiceRow, BuilderDataMenu, BuilderEditFunctionRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderChoiceRow</strong> <span class="meta">(App/Builder/BuilderLayerDataFiles.swift line 674)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDataMenu</strong> <span class="meta">(App/Builder/BuilderLayerDataFiles.swift line 758; opens BuilderFormulaSheet; holds BuilderFormulaSwatch, BuilderNewFormulaRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLayerList</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 29; holds BuilderHiddenNote, BuilderLayerRow, BuilderLinkedEditHead, BuilderRowHead)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderHiddenNote</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 147)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLayerRow</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 184; holds BuilderRowHead, BuilderRowSettings)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderRowHead</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 269; holds BuilderLinkedRowLine, BuilderMovesMenu, BuilderNameField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderMovesMenu</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 542)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderRowSettings</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 568; holds BuilderAlignControl, BuilderContrastHint, BuilderCurrencyPicker, BuilderDecimalsPicker, BuilderFollowSection, BuilderFormatPicker, BuilderFunctionOpenRow, BuilderLayerDataFiles, BuilderLayerFromRows, BuilderLinkedCopySection, BuilderLinkedMakeSection, BuilderOpacityRow, BuilderPaintRow, BuilderPlaceAsk, BuilderRowAdvanced, BuilderSettingNumber, BuilderSettingsSection, BuilderStylePanel, BuilderSuffixField, BuilderTextColorRow, BuilderTextNotes, BuilderTimeZonePicker, BuilderUnitField, BuilderValueConnect, BuilderWholeWidgetRows, BuilderWordsField, BuilderWrittenPicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderGroupLine</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 712)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderRowAdvanced</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 752; holds BuilderBoardTracksRow, BuilderChartFormRow, BuilderChartLineRow, BuilderCutRow, BuilderEdgePaddingSection, BuilderEdgesToggle, BuilderFitSection, BuilderGradientRow, BuilderGroupLine, BuilderInvisibleRow, BuilderLookNumber, BuilderMotionRow, BuilderOpacityRow, BuilderPaintRow, BuilderPriorityRow, BuilderShadowRow, BuilderShapePointsRow, BuilderShowsAt, BuilderStaleAfterRow, BuilderStateShow, BuilderStylePanel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderNameField</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 883)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTypedInSight</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 937 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderWordsField</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1057; holds BuilderDataPicker, BuilderEditFunctionRow, BuilderTypedInSight, FlowChips)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>FlowChips</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1173)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFormatPicker</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1212)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTimeZonePicker</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1237)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDecimalsPicker</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1381)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCurrencyPicker</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1410)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSuffixField</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1439)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderUnitField</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1484)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderAlignControl</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1560)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSettingNumber</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1646; holds BuilderStepperField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLookNumber</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1668; holds BuilderStepperField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderStepperField</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1693; holds BuilderPointField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderOpacityRow</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1724; holds BuilderPointField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPaintRow</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1760)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderShowsAt</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1822)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderEdgesToggle</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1898)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderStaleAfterRow</strong> <span class="meta">(App/Builder/BuilderLayerRow.swift line 1925)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSavingBadge</strong> <span class="meta">(App/Builder/BuilderLeaving.swift line 119)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLetterWidthRow</strong> <span class="meta">(App/Builder/BuilderLetterLookRows.swift line 106)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTextColorRow</strong> <span class="meta">(App/Builder/BuilderLetterLookRows.swift line 157; opens BuilderFadeSheet; holds BuilderColorWell, BuilderNoteMark)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFadeSheet</strong> <span class="meta">(App/Builder/BuilderLetterLookRows.swift line 333; holds BuilderLetterFadeRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLetterFadeRow</strong> <span class="meta">(App/Builder/BuilderLetterLookRows.swift line 348)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLetterMenu</strong> <span class="meta">(App/Builder/BuilderLetterSection.swift line 154; opens BuilderLetterSheet; holds BuilderNoteMark)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderNoteMark</strong> <span class="meta">(App/Builder/BuilderLetterSection.swift line 296)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTextNotes</strong> <span class="meta">(App/Builder/BuilderLetterSection.swift line 320; holds BuilderContrastHint)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLetterSheet</strong> <span class="meta">(App/Builder/BuilderLetterSection.swift line 423; holds BuilderLetterSection)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLetterSection</strong> <span class="meta">(App/Builder/BuilderLetterSection.swift line 451; holds BuilderColorWell, BuilderStepperField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedRowLine</strong> <span class="meta">(App/Builder/BuilderLinkedPanel.swift line 759)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedButton</strong> <span class="meta">(App/Builder/BuilderLinkedPanel.swift line 777)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedBox</strong> <span class="meta">(App/Builder/BuilderLinkedPanel.swift line 812; holds BuilderLinkedButton)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedMakeRow</strong> <span class="meta">(App/Builder/BuilderLinkedPanel.swift line 908)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedAddGroup</strong> <span class="meta">(App/Builder/BuilderLinkedPanel.swift line 971; holds BuilderAddHeading)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedEditLine</strong> <span class="meta">(App/Builder/BuilderLinkedPanel.swift line 1060; holds BuilderTopTitle)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedEditHead</strong> <span class="meta">(App/Builder/BuilderLinkedPanel.swift line 1112; holds BuilderLinkedHead)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedHead</strong> <span class="meta">(App/Builder/BuilderLinkedPanel.swift line 1130)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedDim</strong> <span class="meta">(App/Builder/BuilderLinkedPanel.swift line 1146)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedUpdateSheet</strong> <span class="meta">(App/Builder/BuilderLinkedPanel.swift line 1190; holds BuilderLinkedButton, BuilderLinkedHead)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedAfterSlot</strong> <span class="meta">(App/Builder/BuilderLinkedPanel.swift line 1416)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedCopySection</strong> <span class="meta">(App/Builder/BuilderLinkedSection.swift line 8; holds BuilderLinkedBox)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedMakeSection</strong> <span class="meta">(App/Builder/BuilderLinkedSection.swift line 100)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkedAddSection</strong> <span class="meta">(App/Builder/BuilderLinkedSection.swift line 120; holds BuilderLinkedAddGroup)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderListSection</strong> <span class="meta">(App/Builder/BuilderListBlock.swift line 271; holds BuilderDataPicker, BuilderListDaysRows, BuilderListWhichSection, BuilderRowNameRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderListFieldSection</strong> <span class="meta">(App/Builder/BuilderListBlock.swift line 451; holds BuilderDataPicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderListDaysRows</strong> <span class="meta">(App/Builder/BuilderListDays.swift line 211)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderListWhichSection</strong> <span class="meta">(App/Builder/BuilderListWhich.swift line 1027; holds BuilderDataPicker, BuilderGroupLine, BuilderWhichTyped)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderWhichTyped</strong> <span class="meta">(App/Builder/BuilderListWhich.swift line 1443)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderReadOnlyTag</strong> <span class="meta">(App/Builder/BuilderLockedFile.swift line 113)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLockedNote</strong> <span class="meta">(App/Builder/BuilderLockedFile.swift line 133)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLockedText</strong> <span class="meta">(App/Builder/BuilderLockedFile.swift line 175 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderMatchActionSection</strong> <span class="meta">(App/Builder/BuilderMatchActions.swift line 66)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderEditFunctionRow</strong> <span class="meta">(App/Builder/BuilderNewFunctionRow.swift line 47)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPageSection</strong> <span class="meta">(App/Builder/BuilderPage.swift line 193)</span><br>The Builder's part of a project's page, shown only for a project the Builder made. While the Builder is on, it holds one "Open the Builder" button per widget the project makes, which opens that widget's canvas (BuilderCanvasScreen). It also holds the switch that shows or hides the Builder's own files, the notes about copies the Builder kept, and, once the Builder is off for the project, the way back to it. <span class="kind amber" title="anchor App/Builder/BuilderPage.swift BuilderPageSection: was 38cc584f6347, now 0b2b89d908ba">The code changed after this was last checked.</span></li><li><strong>BuilderSettingsSection</strong> <span class="meta">(App/Builder/BuilderPalette.swift line 62; opens AnimationInspector, BuilderSharedButton, ProPaywallView; holds AnimationLayersSection, BuilderBoardSection, BuilderButtonArgsSection, BuilderChartSection, BuilderChoiceRow, BuilderCopyButton, BuilderDataPicker, BuilderGaugeSection, BuilderIconRow, BuilderImageSection, BuilderListFieldSection, BuilderListSection, BuilderMatchActionSection, BuilderPatternSection, BuilderPostScoreButton, BuilderPythonSection, BuilderRulesActionSection, BuilderShapeSection)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderIconRow</strong> <span class="meta">(App/Builder/BuilderPalette.swift line 660; opens BuilderIconGrid; holds BuilderChoiceRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderIconGrid</strong> <span class="meta">(App/Builder/BuilderPalette.swift line 684)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPageSetup</strong> <span class="meta">(App/Builder/BuilderPartSetup.swift line 156)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderScriptSetup</strong> <span class="meta">(App/Builder/BuilderPartSetup.swift line 219)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPartsScreen</strong> <span class="meta">(App/Builder/BuilderParts.swift line 1064; holds BuilderCodePartScreen, BuilderScreen)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPartsDestination</strong> <span class="meta">(App/Builder/BuilderParts.swift line 1276; holds BuilderPartsScreen)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPartsTitle</strong> <span class="meta">(App/Builder/BuilderParts.swift line 1323; opens BuilderPartsList; holds BuilderTopTitle)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPartsList</strong> <span class="meta">(App/Builder/BuilderParts.swift line 1449)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPatternSection</strong> <span class="meta">(App/Builder/BuilderPatternSection.swift line 13; opens AnimationFilesPicker; holds BuilderDataPicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPostScoreButton</strong> <span class="meta">(App/Builder/BuilderPostScore.swift line 101)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPreviewView</strong> <span class="meta">(App/Builder/BuilderPreviewView.swift line 202; holds BuilderPreviewTile)</span><br>The Builder's Preview page, pushed from the canvas's Preview button (T-6081). A widget fed by data functions is drawn from each function's saved sample, never a live call, in four states: as saved, with every value empty, with every text made very long, and after an error (the sample's drawing with the red mark the Home Screen adds when a run fails). Each is drawn at every Home Screen size the widget declares, in light and in dark, by the Home Screen's renderer at real size. If a function has no sample yet, the page says which one to test first. A widget with no data functions is drawn as it is and after an error. Under the drawings, "Run the whole widget" calls each data function live and draws, as the Home Screen does, and shows the run's time against 2.0 s and how far memory grew against 11.5 MB, with one sentence saying whether it will run in the widget or in the app (the widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s own rule). The button waits while the sample states are still drawing, and nothing is redrawn during a whole run, since both queue as the same widget's preview. documents/app/testing.md says how; Tests/BuilderPreviewTests.swift holds it. <span class="kind amber" title="anchor App/Builder/BuilderPreviewView.swift BuilderPreviewView: was e4a569a68aa2, now efaa380d4653">The code changed after this was last checked.</span></li><li><strong>BuilderPreviewTile</strong> <span class="meta">(App/Builder/BuilderPreviewView.swift line 361)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderProjectFileList</strong> <span class="meta">(App/Builder/BuilderProjectFiles.swift line 551; holds BuilderProjectFileRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderProjectFileRow</strong> <span class="meta">(App/Builder/BuilderProjectFiles.swift line 648)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCodeWatch</strong> <span class="meta">(App/Builder/BuilderPythonCode.swift line 176)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPythonSettingsCard</strong> <span class="meta">(App/Builder/BuilderPythonLayerSettings.swift line 905; holds AIEditFixButton, BuilderDataRow, BuilderPythonSettingRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPythonSettingRow</strong> <span class="meta">(App/Builder/BuilderPythonLayerSettings.swift line 1027; holds BuilderColorWell, PictureChoiceRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPythonSection</strong> <span class="meta">(App/Builder/BuilderPythonSection.swift line 8; opens BuilderPythonList; holds BuilderChoiceRow, BuilderPythonSettingsCard)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPythonShelfWatch</strong> <span class="meta">(App/Builder/BuilderPythonSection.swift line 115)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPythonList</strong> <span class="meta">(App/Builder/BuilderPythonSection.swift line 136)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderQRCodeField</strong> <span class="meta">(App/Builder/BuilderQRCodeSection.swift line 89; holds BuilderDataPicker, BuilderEditFunctionRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderRefreshWatch</strong> <span class="meta">(App/Builder/BuilderRefreshNames.swift line 75)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderRenameSheet</strong> <span class="meta">(App/Builder/BuilderRenameSheet.swift line 132)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPlainChoice</strong> <span class="meta">(App/Builder/BuilderRowTap.swift line 445)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderWorksOn</strong> <span class="meta">(App/Builder/BuilderRowTap.swift line 472; holds BuilderChoiceRow, BuilderPlainChoice)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderRowNameRow</strong> <span class="meta">(App/Builder/BuilderRowTap.swift line 514; holds BuilderChoiceRow, BuilderPlainChoice)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderRulesActionSection</strong> <span class="meta">(App/Builder/BuilderRulesActions.swift line 159; holds BuilderRulesThen, BuilderWorksOn)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderScreen</strong> <span class="meta">(App/Builder/BuilderScreen.swift line 1656; opens CopySettingsPage, WidgetActivityView; holds AIEditBuilderPanel, AIEditBuilderTopButton, BuilderChatEditingViews, BuilderChatSetupView, BuilderEditingViews, BuilderFilesWatch, BuilderPartsTitle, BuilderScreenDone, BuilderScreenSaveLine, BuilderSetupTab, BuilderTopBack, BuilderTopTitle, BuilderViewButton)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderScreenDone</strong> <span class="meta">(App/Builder/BuilderScreen.swift line 2014; holds BuilderDoneButton)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderScreenSaveLine</strong> <span class="meta">(App/Builder/BuilderScreen.swift line 2034; holds BuilderSaveLine)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFilesWatch</strong> <span class="meta">(App/Builder/BuilderScreen.swift line 2044)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDraftView</strong> <span class="meta">(App/Builder/BuilderScreen.swift line 2056; holds BuilderCanvasView, BuilderCodeDisplayView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSizePicker</strong> <span class="meta">(App/Builder/BuilderScreen.swift line 2088)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSetupDisplay</strong> <span class="meta">(App/Builder/BuilderScreen.swift line 2147; holds BuilderCanvasWell, BuilderDrawingLine, BuilderSizePicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCodeOnlyView</strong> <span class="meta">(App/Builder/BuilderScreen.swift line 2181; holds BuilderCanvasWell, BuilderDrawingLine, BuilderSizePicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDrawingLine</strong> <span class="meta">(App/Builder/BuilderScreen.swift line 2219)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderScriptMore</strong> <span class="meta">(App/Builder/BuilderScriptMore.swift line 9; opens ConsoleRunsLogView, EditorPreviewPane, WidgetActivityView; holds EditorZoomMenuRow, LaneReadoutRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCodePartScreen</strong> <span class="meta">(App/Builder/BuilderScriptPart.swift line 377; opens ProjectPageScreen; holds AIEditBuilderPanel, AIEditBuilderTopButton, BuilderDoneButton, BuilderPageSetup, BuilderPartsTitle, BuilderSaveLine, BuilderScriptMore, BuilderScriptSetup, BuilderTopBack, BuilderViewPicker, ConsoleBanner, ConsoleEditor, ConsoleTextView, HUDView, PageCanvas, ReplBar, TracebackCardView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSettingsHeading</strong> <span class="meta">(App/Builder/BuilderSettingPage.swift line 301)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderAddSettingRow</strong> <span class="meta">(App/Builder/BuilderSettingPage.swift line 322)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSettingOpen</strong> <span class="meta">(App/Builder/BuilderSettingPage.swift line 343; holds BuilderSettingPage)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSettingPage</strong> <span class="meta">(App/Builder/BuilderSettingPage.swift line 471; holds BuilderSettingForm)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSettingForm</strong> <span class="meta">(App/Builder/BuilderSettingPage.swift line 582; holds BuilderIconGrid)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSetupBuilderSection</strong> <span class="meta">(App/Builder/BuilderSetupBuilder.swift line 28)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSetupPanel</strong> <span class="meta">(App/Builder/BuilderSetupPanel.swift line 25; holds BuilderAddSettingRow, BuilderSettingsHeading, BuilderSetupBuilderSection, ProjectLastRunsRow, SettingsPage, WidgetActionSections)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSetupTab</strong> <span class="meta">(App/Builder/BuilderSetupPanel.swift line 200; holds BuilderOwnStage, BuilderSetupPanel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderShapeMapRows</strong> <span class="meta">(App/Builder/BuilderShapeMap.swift line 166; opens BuilderChoiceRow, BuilderMapCountriesSheet, BuilderMapPaintRow, BuilderMapShowsSheet)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderMapPaintRow</strong> <span class="meta">(App/Builder/BuilderShapeMap.swift line 210)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderShapeMapLine</strong> <span class="meta">(App/Builder/BuilderShapeMap.swift line 254; holds BuilderFollowNumberField, BuilderMapPaintRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderShapeMapData</strong> <span class="meta">(App/Builder/BuilderShapeMap.swift line 281; holds BuilderDataPicker, BuilderMapLostLine)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderMapLostLine</strong> <span class="meta">(App/Builder/BuilderShapeMap.swift line 311)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderMapShowsSheet</strong> <span class="meta">(App/Builder/BuilderShapeMap.swift line 327; holds BuilderMapTick)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderMapTick</strong> <span class="meta">(App/Builder/BuilderShapeMap.swift line 413)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderMapCountriesSheet</strong> <span class="meta">(App/Builder/BuilderShapeMap.swift line 439; holds BuilderDataPicker, BuilderMapLostLine, BuilderMapTick)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderShapePointsSheet</strong> <span class="meta">(App/Builder/BuilderShapePointsSheet.swift line 20; holds BuilderShapePointBadge, BuilderShapePointNumber, BuilderShapePointRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderShapePointBadge</strong> <span class="meta">(App/Builder/BuilderShapePointsSheet.swift line 438)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderShapePointNumber</strong> <span class="meta">(App/Builder/BuilderShapePointsSheet.swift line 462)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderShapePointRow</strong> <span class="meta">(App/Builder/BuilderShapePointsSheet.swift line 478; holds BuilderShapePointNumber)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderShapeSection</strong> <span class="meta">(App/Builder/BuilderShapeSection.swift line 121; holds BuilderDataPicker, BuilderFollowNumberField, BuilderShapeMapData, BuilderShapeMapRows)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSharedForm</strong> <span class="meta">(App/Builder/BuilderSharedViews.swift line 9)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSharedButton</strong> <span class="meta">(App/Builder/BuilderSharedViews.swift line 143)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderStagePinch</strong> <span class="meta">(App/Builder/BuilderStage.swift line 275 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderStagePager</strong> <span class="meta">(App/Builder/BuilderStagePager.swift line 125)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderBlankSize</strong> <span class="meta">(App/Builder/BuilderStagePages.swift line 240)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderStagePagesStrip</strong> <span class="meta">(App/Builder/BuilderStagePages.swift line 278)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderStageAddPage</strong> <span class="meta">(App/Builder/BuilderStagePages.swift line 436)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderCopyButton</strong> <span class="meta">(App/Builder/BuilderStateLooks.swift line 39; holds BuilderDataPicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderRulesThen</strong> <span class="meta">(App/Builder/BuilderStateLooks.swift line 113)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderStateShow</strong> <span class="meta">(App/Builder/BuilderStateLooks.swift line 241)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSteerSwatch</strong> <span class="meta">(App/Builder/BuilderSteerPanel.swift line 296)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderStylePanel</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 10; opens BuilderTypefaceSheet; holds BuilderFillWidthPicker, BuilderGlyphSection, BuilderLayerThemeSection, BuilderLetterMenu, BuilderLinkSection, BuilderNoteMark, BuilderOutlineSection, BuilderPointField, BuilderSettingsSection, BuilderTurnSection)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPointField</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 328)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderContrastHint</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 393)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderFitSection</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 637; holds BuilderLetterWidthRow, BuilderStepperField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderGlyphSection</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 760; holds BuilderStepperField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPriorityRow</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 812; holds BuilderStepperField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderMotionRow</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 840)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderOutlineSection</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 923; holds BuilderStepperField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTurnSection</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 1014; holds BuilderStepperField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderEdgePaddingSection</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 1090; holds BuilderStepperField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLinkSection</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 1175; holds BuilderDataPicker, BuilderPageAddress)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderPageAddress</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 1267; opens PageChoiceList)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderGradientRow</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 1383)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderShadowRow</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 1469)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderShapePointsRow</strong> <span class="meta">(App/Builder/BuilderStylePanel.swift line 1508; opens BuilderShapePointsSheet; holds BuilderShapeMapLine)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderThemeButton</strong> <span class="meta">(App/Builder/BuilderThemePanel.swift line 24; holds BuilderThemePanel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderThemePanel</strong> <span class="meta">(App/Builder/BuilderThemePanel.swift line 96; opens BuilderThemeValuePage; holds BuilderThemeSwatchTile, BuilderThemeWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderThemeSwatchTile</strong> <span class="meta">(App/Builder/BuilderThemePanel.swift line 438)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderThemeWell</strong> <span class="meta">(App/Builder/BuilderThemePanel.swift line 478)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderThemeValuePage</strong> <span class="meta">(App/Builder/BuilderThemePanel.swift line 536; holds BuilderThemeWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderLayerThemeSection</strong> <span class="meta">(App/Builder/BuilderThemePanel.swift line 705; holds BuilderAccentToggle)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTopBack</strong> <span class="meta">(App/Builder/BuilderTopLine.swift line 107)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTopTitle</strong> <span class="meta">(App/Builder/BuilderTopLine.swift line 191)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderSaveLine</strong> <span class="meta">(App/Builder/BuilderTopLine.swift line 210)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderDoneButton</strong> <span class="meta">(App/Builder/BuilderTopLine.swift line 251)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderTypefaceSheet</strong> <span class="meta">(App/Builder/BuilderTypefaces.swift line 70)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderWebDataForm</strong> <span class="meta">(App/Builder/BuilderWebDataForm.swift line 8)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderWholeWidgetRows</strong> <span class="meta">(App/Builder/BuilderWholeWidgetRows.swift line 122)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BuilderWrittenPicker</strong> <span class="meta">(App/Builder/BuilderWrittenPicker.swift line 7)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>DataTestView</strong> <span class="meta">(App/Builder/DataTestView.swift line 127)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>NewProjectSheet</strong> <span class="meta">(App/Builder/NewProjectSheet.swift line 59)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ConsoleTextView</strong> <span class="meta">(App/ConsoleTextView.swift line 24 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PromptPickView</strong> <span class="meta">(App/Device/PromptDesk.swift line 1152)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PromptFormView</strong> <span class="meta">(App/Device/PromptDesk.swift line 1320)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ConsoleEditor</strong> <span class="meta">(App/Editor/ConsoleEditor.swift line 17 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ConsoleRunsLogView</strong> <span class="meta">(App/Editor/ConsoleRunsLog.swift line 207; holds ConsoleRunRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ConsoleRunRow</strong> <span class="meta">(App/Editor/ConsoleRunsLog.swift line 289)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ConsoleHeader</strong> <span class="meta">(App/Editor/ConsoleSheet.swift line 183; holds ConsoleStateLine)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ConsoleStateLine</strong> <span class="meta">(App/Editor/ConsoleSheet.swift line 277)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ConsoleGrabber</strong> <span class="meta">(App/Editor/ConsoleSheet.swift line 311)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>EditorAIEditMenuRow</strong> <span class="meta">(App/Editor/EditorAIEdit.swift line 16)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>EditorAIEditTopButton</strong> <span class="meta">(App/Editor/EditorAIEdit.swift line 40)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>EditorBenchView</strong> <span class="meta">(App/Editor/EditorBench.swift line 431 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>EditorCheckView</strong> <span class="meta">(App/Editor/EditorCheck.swift line 104 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>EditorPanel</strong> <span class="meta">(App/Editor/EditorPanel.swift line 18; opens ConsoleRunsLogView; holds ConsoleEditor, ConsoleGrabber, ConsoleHeader, ConsoleHideButton, ConsoleReopenButton, ConsoleTextView, HUDView, TracebackCardView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>EditorPill</strong> <span class="meta">(App/Editor/EditorPanel.swift line 364)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>EditorStopButton</strong> <span class="meta">(App/Editor/EditorPanel.swift line 389; holds EditorPill)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>EditorRunMenu</strong> <span class="meta">(App/Editor/EditorPanel.swift line 408; holds EditorPill, EditorStopButton)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>EditorPreviewPane</strong> <span class="meta">(App/Editor/EditorPreview.swift line 415; holds GalleryWell, PageCanvas)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LaneReadoutStrip</strong> <span class="meta">(App/Editor/LaneReadoutStrip.swift line 12)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LaneReadoutRow</strong> <span class="meta">(App/Editor/LaneReadoutStrip.swift line 52)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LaneReadoutPopover</strong> <span class="meta">(App/Editor/LaneReadoutStrip.swift line 75; holds LaneReadoutStrip)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ImportHintView</strong> <span class="meta">(App/Editor/TracebackCard.swift line 136)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TracebackCardView</strong> <span class="meta">(App/Editor/TracebackCard.swift line 188; holds ImportHintView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ExamplesView</strong> <span class="meta">(App/Examples.swift line 98)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ScrollProbeControls</strong> <span class="meta">(App/FrameMonitor.swift line 270)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryAddSheet</strong> <span class="meta">(App/Gallery/GalleryAdd.swift line 200)</span><br>The sheet that the detail sheet's Put It on the Home Screen button opens, once the item is in Projects. iOS gives an app no way to place a widget, so the sheet says how, in three numbered steps for the size the tile was showing: a Home Screen size gets the Home Screen steps, a Lock Screen size gets the Lock Screen steps, and the last step names the item. Under the steps is one line: "iOS adds widgets from the Home Screen and Lock Screen; PyWidget can’t place one." The steps were checked against iOS's own add flow on the iPhone 17e Simulator (T-5708, 12-03). There, PyWidget's page in the widget gallery opened on Python location widget, which offered only the person's own widgets that use location and never a Gallery item, so both step 2s say to swipe to the widget by its name. Since 25 December 2026 (T-12879) there is one kind and the page opens on it. Since 26 December (T-13487) iOS shows it as Your widget, and both step 2s name it so, in quotation marks: swipe to “Your widget”. On the Home Screen, the Edit button at the top left is drawn as an icon, so step 1 says where it is. On the Lock Screen, Customize goes straight to the Lock Screen editor, and the empty widget area reads Add Widgets. Both step 2s are approved (#462, option A). The other four steps are still held on the copy card until the Investors approve them, because they are the step-by-step add instructions that #141 did not approve. <span class="kind amber" title="anchor App/Gallery/GalleryAdd.swift GalleryAddSheet: was 333456801d1d, now 13a871a3466c">The code changed after this was last checked.</span></li><li><strong>GalleryChip</strong> <span class="meta">(App/Gallery/GalleryFilters.swift line 19)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryChipRow</strong> <span class="meta">(App/Gallery/GalleryFilters.swift line 96; holds GalleryChip, GalleryFiltersChip, GalleryOnChips)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryFiltersChip</strong> <span class="meta">(App/Gallery/GalleryFilters.swift line 132)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryOnChips</strong> <span class="meta">(App/Gallery/GalleryFilters.swift line 168; holds GalleryChip)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryFoldedFilters</strong> <span class="meta">(App/Gallery/GalleryFilters.swift line 185)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryModeSwitch</strong> <span class="meta">(App/Gallery/GalleryFilters.swift line 215)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryFilterControls</strong> <span class="meta">(App/Gallery/GalleryFilters.swift line 246; holds GalleryChip, GalleryModeSwitch)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryFiltersSheet</strong> <span class="meta">(App/Gallery/GalleryFilters.swift line 332; holds GalleryFilterControls)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryFilterColumn</strong> <span class="meta">(App/Gallery/GalleryFilters.swift line 377; holds GalleryFilterControls)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryBadges</strong> <span class="meta">(App/Gallery/GalleryFront.swift line 11)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryResultRow</strong> <span class="meta">(App/Gallery/GalleryFront.swift line 122; holds GalleryBadges, TreePicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GallerySetRow</strong> <span class="meta">(App/Gallery/GalleryFront.swift line 189; holds TreePicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryOfferRow</strong> <span class="meta">(App/Gallery/GalleryFront.swift line 233)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryNoResults</strong> <span class="meta">(App/Gallery/GalleryFront.swift line 269)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryEmptyState</strong> <span class="meta">(App/Gallery/GalleryFront.swift line 313)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryFactRows</strong> <span class="meta">(App/Gallery/GalleryFront.swift line 336)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPresetPhone</strong> <span class="meta">(App/Gallery/GalleryLayoutPage.swift line 10; holds TreePicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryLayoutPage</strong> <span class="meta">(App/Gallery/GalleryLayoutPage.swift line 151; holds GalleryChip, LayoutGotStrip, LayoutPresetPhone, LayoutWaitingStrip)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryLayoutsShelf</strong> <span class="meta">(App/Gallery/GalleryLayoutsShelf.swift line 433; opens GalleryLayoutPage; holds LayoutStepPicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutGotStrip</strong> <span class="meta">(App/Gallery/GalleryLayoutsShelf.swift line 551)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutWaitingStrip</strong> <span class="meta">(App/Gallery/GalleryLayoutsShelf.swift line 615; holds LayoutGotStrip)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutFoot</strong> <span class="meta">(App/Gallery/GalleryLayoutsShelf.swift line 643; holds LayoutGotStrip)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PagerDots</strong> <span class="meta">(App/Gallery/GalleryPagerViews.swift line 25)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PagerWell</strong> <span class="meta">(App/Gallery/GalleryPagerViews.swift line 64; holds GalleryWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryPickOwnList</strong> <span class="meta">(App/Gallery/GalleryPickOwn.swift line 99; holds GalleryPickOwnTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryPickOwnTile</strong> <span class="meta">(App/Gallery/GalleryPickOwn.swift line 135; holds TreePicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryPickOpen</strong> <span class="meta">(App/Gallery/GalleryPickSize.swift line 257; holds GalleryView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryPickFront</strong> <span class="meta">(App/Gallery/GalleryPickSize.swift line 309; holds GalleryChip, GalleryFiltersChip, GalleryFoldedFilters, GalleryOfferRow, GalleryOnChips, GalleryPickNothing, GalleryPickOwnList, GalleryPickTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryPickTile</strong> <span class="meta">(App/Gallery/GalleryPickSize.swift line 567; holds GalleryBadges, TreePicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryPickNothing</strong> <span class="meta">(App/Gallery/GalleryPickSize.swift line 617)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GallerySetCard</strong> <span class="meta">(App/Gallery/GallerySetPage.swift line 275; holds GallerySetPicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GallerySetPicture</strong> <span class="meta">(App/Gallery/GallerySetPage.swift line 332; holds TreePicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GallerySetPage</strong> <span class="meta">(App/Gallery/GallerySetPage.swift line 352; holds GallerySetTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GallerySetTile</strong> <span class="meta">(App/Gallery/GallerySetPage.swift line 615; holds GallerySetPicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryWell</strong> <span class="meta">(App/Gallery/GalleryView.swift line 266)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryView</strong> <span class="meta">(App/Gallery/GalleryView.swift line 399; opens GalleryFiltersSheet; holds GalleryChipRow, GalleryDetailView, GalleryFilterColumn, GalleryFoldedFilters, GalleryLayoutsShelf, GalleryNoResults, GalleryOfferRow, GalleryPickFront, GalleryResultRow, GallerySetCard, GallerySetPage, GallerySetRow, GalleryTile, ShowcaseOwnPage, ShowcaseTab, TestWidgetsSection)</span><br>The gallery of ready-made widgets. One wide card, Patterns, comes first, above the other widgets, and stands for fifteen widgets: a tap on it opens a page of all of them, with Get All (documents/app/gallery.md). A tap on any other widget opens its sheet, which is View. A widget's tap on the Home Screen can open it at that widget's page. Each tile's preview runs once a session, one at a time in the gallery's order. While a console run is open (a script waiting at input(), say), the gallery waits: it starts no preview, the tiles it has not drawn yet stay empty rather than showing Failed, and they run once that console run ends. A console run pressed while a preview is running waits for that one preview only. <span class="kind amber" title="anchor App/Gallery/GalleryView.swift GalleryView: was 7f308decdd63, now 58423b5442ae">The code changed after this was last checked.</span></li><li><strong>GalleryTile</strong> <span class="meta">(App/Gallery/GalleryView.swift line 1002; holds GalleryBadges, TreePicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TestWidgetsSection</strong> <span class="meta">(App/Gallery/GalleryView.swift line 1089; opens TestWidgetDetail; holds GalleryWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TestWidgetDetail</strong> <span class="meta">(App/Gallery/GalleryView.swift line 1205; opens SettingsPage; holds GalleryWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GalleryDetailView</strong> <span class="meta">(App/Gallery/GalleryView.swift line 1281; opens GalleryAddSheet, ProPaywallView; holds GalleryBadges, GalleryFactRows, GalleryWell)</span><br>One ready-made widget at full size in every size it offers, with its name and whether it needs Pro. At its foot is one button, Get, which makes it the person's own; once they have it, "Added to your project Countdown" with Open, Put It on the Home Screen and Get another copy stand there instead (GalleryGet.swift; the drawing gallery-get.svg, beside this page, written by draw_gallery_get.py from the app's own words). The refresh button (T-5816): every ready-made widget but the five online games (Tic-tac-toe, Checkers, Chess, Claims and Word duel, which have none since T-10074: documents/app/gallery.md, "Online games"), and every test widget in a tester build, draws a refresh button, the arrow.clockwise symbol, in the top-right corner of each Home Screen size it offers (top left in a right-to-left language). A tap runs the widget's Python again and redraws it. VoiceOver reads it as a button named "Refresh" (T-7083). The widget's own VoiceOver label, such as "Countdown, no events", is set on the whole view after the button is laid over it (`finish` in _premade.py), and SwiftUI would put it on every element under it, the button too: on the iPhone 17e Simulator (2026-12-03, run J-20261203-1654) the placed Countdown's button read "Countdown, no events". The renderer now applies a label that comes after a refresh button's overlay to what lies under the button (TreeRefreshButton.keepsItsName), so the button keeps its name and the widget keeps its label. Which rules move (T-7350): a VoiceOver label, value or hidden written after the button's overlay moves ahead of it, in the order written, so none of them reaches the button (a value there was read on "Refresh" too, and hidden silenced it, leaving a tap VoiceOver could not reach); an `accessibility_element("ignore")` or `("combine")` there moves too, ahead of them, when there is a label to name the element it makes; `("contain")` and every other rule stay where they are written, a `tint` above all, since a tint after the overlay is what colours the glyph (a Builder theme's accent). The tree itself is unchanged, so a copy made with Get, whose shared parts are frozen, reads the same. Tests: Tests/RefreshButtonNameTests.swift pins the order and draws Countdown's bundled first render as a placed widget: as it ships, a button named Refresh, none named the widget's label, and an element still carrying it; then with each rule written after its label: a red tint colours the glyph and nothing else while the button reads "Refresh"; a value stays off the button; hidden leaves the button heard and the label unread (T-7460: it first reads the widget without hidden and finds the label, so the label's absence counts, and it fails if no button appears). Before the change the button read "Refresh" with the value "3 days" and hidden left nothing to read (J-20261205-2158); after it the whole unit target ran 3,785 tests with 0 failures (J-20261205-2206). The file now runs 10 of 10 with T-7248's held labels in place (they run after keepsItsName and leave it as it is): J-20261213-0709-land-chk-a5ab71-1-20e21f, 2026-12-13. UITests/WidgetKitCheckTests.swift testWPremadeRefreshButtonTopRightAndATapRerunsIt finds the placed widget's button by that name alone; it passed with the held labels in place on 2026-12-05 (J-20261205-1255, 1 of 1). Later that day testW stopped in the Add Widget gallery, before it placed anything (T-7442): the Home Screen's own widget stack (Calendar, News, Photos) has a page indicator too, the test read that one instead of the PyWidget sheet's, and its fallback tap landed on the sheet's Close button. It now reads the sheet's own indicator, and testW passed again on 2026-12-06 (J-20261206-1136, 1 of 1). It is an ordinary `ui.RefreshButton()` laid over the whole widget, so it moves like any other part: the widget's file names its corner in one line, `REFRESH_CORNER = "topTrailing"`, and "topLeading", "bottomTrailing" or "bottomLeading" snaps it to another corner. In a copy made with Get, change that line; there is no row on the Page for it yet. Nothing is drawn under it (T-5795): the button is a 32-point circle in a 44-point tap area, and each row that reaches under the circle gives up, on that side, as far as the circle reaches across it and 2 points more (40 beside its middle, 36 for a caption line above it), wherever the corner is set; the rest of the tap area may lie over a text, which stays readable. A ready-made widget does it in `clear`, a block of code the same in every ready-made file (not in the shared pywidget.premade_v1, which a copy made with Get keeps frozen), which reads the strings it is about to draw, so a longer name pads the row it now reaches along; a test widget pads the three rows beside the corner in its own `with_refresh`. A table's rows are padded together so their columns stay in line, and a ring or a bar in the corner is left alone. test_premade_refresh draws every one of these in every Home Screen size at each of the four corners and fails on any text or symbol under the circle; the Simulator is where the estimate is checked on a phone. The price is width: a Small row beside the circle's middle has 86 of its 126 points, so at the Page's limits a long name, and in GitHub a figure, is cut with an ellipsis where it was whole (test_premade_text_max lists each one, CORNER_CUTS). Clocks' Small header is short there instead: "SHARED" over the span written as iOS writes a range, whole hours short and one AM or PM when both ends share it on one day, so midnight is "8 AM–12 AM" ("1–4 PM", "7:30–10:30 PM"), or, when that takes more than 13 characters and cannot fit, its start ("From 10:30 AM", the places' bars drawing its end); during a shared span, "SHARED NOW" over "Until 12:00 PM". test_premade_small_rows lays out the widest of each form, and PremadeSnapshotTests reads them whole on the Simulator. These widgets get no refresh button on the Lock Screen, and nothing was taken from them there: Test: Taps's Lock Screen widget keeps its +1, the one tap control it has and the one that test checks, and it never had a refresh button, on main or here. Their Lock Screen sizes are left exactly as they were: the Investor has not ruled on a refresh button there, and there is no room beside their text for the button's 44-point tap area (the inline kind cannot hold a button at all). A person's own widget can have one there: `ui.RefreshButton()` is drawn in the circular and rectangular kinds, and a tap on it runs the widget (T-4433; tried on the iOS 27.0 Simulator; on iOS 26.0 only on an older version of the code, 12-27 in the morning; not yet on a phone). So "every size" above is every Home Screen size, not the Lock Screen's. Neither does Dice and coin's Small get one: its Roll and Flip already fill the two buttons a Small widget can hold. The preview in this sheet is the same drawing, so the button shows here too. How VoiceOver reads a widget's buttons (T-7248): each button is read by its own name, and the rest of the widget by the widget's label. Dice and coin's buttons read their own content, which ends in their name ("Tap Roll, Roll" before a roll, then the total and "Roll"; likewise "Flip"), Test: Taps's "+1 (0)" (its text, with the count), "Off" or "On" and "Page", and the refresh button "Refresh"; the parts outside the buttons read the widget's label (Test: Taps's text and counts; in Dice and coin's Small every part is inside Roll or Flip, so there each button's own content, the dice or coin it shows and its name, is what is read, and the widget's label is never read; with Show set to "both" (the default), Dice and coin's Medium leaves five parts outside its buttons, the "DICE" and "COIN" headings, the space under each and the line between the two halves, and each of those five reads the widget's label, so a person using VoiceOver hears the label five times there and never hears "DICE" or "COIN" on their own; with Show set to "Dice only" or "Coin only" it leaves two, its one heading ("DICE" or "COIN") and the space under it, so the label is heard twice there; only the default is tested; T-7515), a label such as "Dice and coin, 2 dice not rolled yet; coin not flipped yet". A ready-made widget's label is set on its whole view after the buttons are in it (`finish` in _premade.py), as Test: Taps sets its own, and SwiftUI puts a label on every element under it, so before this each button read as the whole widget. The renderer now holds such a label over a view with a button in it (TreeHeldLabel in Shared/TreeView.swift) and sets it on each part under it with no button in it, never on a button. A leaf that has its own label and its only button in its own overlay or background (a Text with a button laid over it) takes the label before that overlay, so the leaf reads it and the button keeps its name. A view made one element (`accessibility_element("ignore")` or `("combine")`) takes its label as written, since its buttons are merged into it. A label held by a view above reaches such parts too (T-7415): a part with a button under it that passes the label to none of its own parts takes it itself, and the parts under it then read nothing of it. That is a leaf whose only button is in its own overlay or background, which takes the label just before that overlay or background, so its content reads the label and the button keeps its name; and a view made one element with no label of its own, which takes it just after the rule that makes the element, so the element reads the label once (before, an `"ignore"` group read nothing and a `"combine"` group read the label once for each of its parts). A label of the part's own wins over the held one. No ready-made widget draws either kind of part today; a person's own widget can. Tests/WidgetButtonNameTests.swift draws a view with a held label over a button, a Text with a button in its overlay, and an `"ignore"` group, then a `"combine"` one, with a button in it: the Text and the group each read the label once, and the two buttons outside the group their own names. Whether a part has a button under it is worked out once for the whole tree each time it is drawn, in one pass that visits each part once (T-7359), so a deeply nested widget no longer costs the square of its size; the answers are the same as before. The tree is unchanged, so a copy made with Get, whose shared parts are frozen, reads the same. Test: Tests/WidgetButtonNameTests.swift draws Dice and coin's bundled first render (Small and Medium) and Test: Taps's Medium, run in the app's own Python, with each Button drawn as a button, and reads their accessibility elements: a button by each name, none by the widget's label, and, where a part sits outside the buttons (Taps, and Dice and coin's Medium), the label still read; for Dice and coin it checks the parts outside a button are exactly none in Small and the five above in Medium, and that exactly that many parts read the label. A placed widget on the Home Screen has not been heard with VoiceOver on the Simulator or a phone yet. A Page's tree is marked once per view (T-7500, T-8624): its screen and the editor's preview keep the marked tree (PageTreeCache, held as state by PageCanvas), and so does a project card's Page tile (ProjectPartTile, which before T-8624 marked its Page's tree on every draw). The cache compares only the document's view, since marking reads nothing else: it marks again when a run, a tap's or any other, returns a different view, and not when only the Page's state changes. A redraw of the same document, such as a run starting or a failed run's dimmed drawing, does not mark it again. Reopening the Page starts with a fresh cache: open() sets the document to nil, so the screen drops its PageCanvas until the run brings one back. Tests/PageTreeCacheTests.swift asks PageTreeCache directly: the same document again and an equal one built again (marked once in all), a changed view (marked again), and the same view with a changed state or none (not marked again). It also draws PageCanvas in a window under a host view that makes a new PageCanvas, with a new cache, each time its document changes: only one cache is ever asked, a state-only change asks it again without marking, and a view change marks it again. The card's cache is not tested through the card. Test: Builder is the one widget with a second button: its "Every block" case draws the Builder's own refresh block (T-5817), compiled from the blocks the person put in the view, so each of its Home Screen sizes holds two. That block stays because it is what the case tests, whether the Builder's refresh works like the widget's, and the widget's corner button is a separate thing laid over it. A ready-made widget with something to set (a place, a list, units) has a settings row under its sizes that opens its Page. The settings of each item are read on their own: if one item's settings cannot be read, that item still shows, without its settings row, and every other item keeps its own. On the Habits Page each habit's row shows this week's seven check-in dots, starting on Monday (the day the item declares), filled for the days done; the dots are tapped in the habit's own sheet. A widget tap on an item whose sheet is already open opens its Page in that sheet, at the row the tap named. Get makes a new project in Projects named after the item (Countdown), holding one Python file named for its widget (countdown.py), which the project's own file names as the widget. The file is the item's own Python, so changing the widget means editing that one file. Its shared parts are not copied beside it: they are built into the app as pywidget.premade_v1 (and pywidget.premade_lock_v1 for an item that saves), frozen, so a copy keeps running the same way after the app is updated, and each run of any script starts with them fresh. Two kinds of line are changed: the widget line gets an id of the person's own (countdown), because a person's script may not use PyWidget's own ids, and its settings are then kept apart from the Gallery's; and the lines that import the item's two shared modules name the built-in ones instead (documents/app/gallery-get.md). The copy is sent to its widget at once, so placing a widget on the Home Screen offers it before the project is ever opened, and it is edited like any project. Get another copy makes another project with the next name and id (Countdown 2, countdown-2) and never writes over the first; an id that a project or a widget already has is skipped. A widget of a set (today the fifteen patterns) goes into the set's one project instead, and so does another copy of it, which the sheet then names: "Added Rose 2 to your project Patterns" (documents/app/gallery-get.md). The bundled item is read and never written. After Get, a line says which project it is in, with Open, which shows that project's page in Projects. For a copy that cannot run on its own, the send's own console line is under it, as the editor's send would print it: a copy of an item that imports a module a widget may not use on its own (the pedometer for Steps, files for Storage, the keychain for GitHub, the web for Weather, urllib.parse for Shortcuts, threading for Sites) is kept in PyWidget's lane by that import, and the line reads, for Steps, "The script was sent. This widget updates when PyWidget runs it, not on its own, because it imports pywidget.device.pedometer." A copy of Countdown, Habits, Progress, Quote of the day or World clocks runs on its own, in the widget lane, and a copy of Sun, Distance or Altitude, whose only such import is the location, runs in the widget too in the test builds that run scripts there (T-12879); for those eight no line shows. Chosen in Pernille's T-4183 review: the person is told where they get the copy, in words already approved (lane.py's send line, Maren 11-21, under the voice rule in creative/approved.md item 8), rather than a new sentence that would need its own card. An item locked behind Pro has no Get (one rule, GalleryGet.offered: a Pro item not bought while Pro is for sale, or any item when the app cannot read what Pro covers); in the all-free build none is locked. If Get fails, nothing is left half made and the line says why. <span class="kind amber" title="anchor App/Gallery/GalleryView.swift GalleryDetailView: was b1b72b32fd67, now 6c718b31fd88">The code changed after this was last checked.</span></li><li><strong>ShowcaseWell</strong> <span class="meta">(App/Gallery/GalleryWell.swift line 27)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontFace</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 435)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontPage</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 742; holds ShowcaseFrontEnd, ShowcaseFrontHeader, ShowcaseFrontHeading, ShowcaseFrontLead, ShowcaseFrontTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontHeader</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 800)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontMaker</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 883; holds ShowcaseFrontOwned)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontOwned</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 901)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontLead</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 913; holds ShowcaseFrontBand, ShowcaseFrontFace, ShowcaseFrontHeader, ShowcaseFrontSide, ShowcaseFrontTile, ShowcaseFrontWhy, ShowcaseFrontWords)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontWords</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 1008; holds ShowcaseFrontMaker, ShowcaseFrontOwned)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontWhy</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 1057)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontBand</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 1093; holds ShowcaseFrontFace, ShowcaseFrontMaker, ShowcaseFrontRule)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontRule</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 1129)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontSide</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 1135; holds ShowcaseFrontFace, ShowcaseFrontRule, ShowcaseFrontWhy, ShowcaseFrontWords)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontHeading</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 1173)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontTile</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 1220; holds ShowcaseFrontMaker, ShowcaseFrontSaid)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontSaid</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 1305)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFrontEnd</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseFront.swift line 1349)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseOwnPage</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseGet.swift line 17; opens GalleryAddSheet, ProPaywallView; holds ShowcaseGetFoot, ShowcaseScreen)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseGetFoot</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseGet.swift line 237; holds ShowcaseBy)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseDrawing</strong> <span class="meta">(App/Gallery/Showcase/ShowcasePlaces.swift line 20; holds ShowcaseWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseScreen</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 52; holds ShowcaseAbout, ShowcaseDeck, ShowcaseDetails, ShowcaseFollows, ShowcaseFootWords, ShowcaseNumbers, ShowcasePageFoot, ShowcaseRemixes, ShowcaseReviews, ShowcaseStageView, ShowcaseTicks, ShowcaseTouch)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseTouch</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 416; holds Piece)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>Piece</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 429 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseStageView</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 449; holds ShowcaseDrawing, ShowcaseStageBack)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseStageBack</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 585; holds ShowcaseName, ShowcaseScenery, ShowcaseShapes)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseName</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 870)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseShapes</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 918)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseDeck</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 1006; holds ShowcaseTile, ShowcaseTurnButton, ShowcaseTurnLine)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseTile</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 1157; holds ShowcaseDrawing)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseNumbers</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 1247; holds ShowcaseStars)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseStars</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 1321)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseAbout</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 1353)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseHead</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 1426)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseRemixes</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 1460; holds ShowcaseHead)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseReviews</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 1528; holds ShowcaseHead, ShowcaseStars)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseDetails</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 1635)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcasePageFoot</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 1757; holds ShowcaseBy)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseBy</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseScreen.swift line 1813)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceShut</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentence.swift line 169)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceWord</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentence.swift line 299)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceUp</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentence.swift line 324; holds ShowcaseSentenceChoices, ShowcaseSentenceRound, ShowcaseSentenceShow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceShow</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentence.swift line 362; holds ShowcaseSentenceButton)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceChoices</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentence.swift line 381; holds ShowcaseSentenceWord)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceTyping</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentence.swift line 445; holds ShowcaseSentenceRound, ShowcaseSentenceTyped)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceTyped</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentence.swift line 516; holds ShowcaseSentenceBeside, ShowcaseSentenceNearLine, ShowcaseSentencePicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceAnswer</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentenceAnswer.swift line 14; holds ShowcaseSentencePage, ShowcaseSentenceRound, ShowcaseSentenceShut)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentencePage</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentenceAnswer.swift line 47; holds ShowcaseSentenceBeside, ShowcaseSentenceButton, ShowcaseSentenceNearLine, ShowcaseSentencePicture, ShowcaseSentenceTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceTile</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentenceAnswer.swift line 159; holds ShowcaseSentencePicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentencePicture</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentenceAnswer.swift line 200)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceNearLine</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentenceAnswer.swift line 239)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceRound</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentenceAnswer.swift line 310)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceButton</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentenceAnswer.swift line 331)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSentenceBeside</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseSentenceAnswer.swift line 369)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseScenery</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseStage.swift line 637)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseTab</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseTab.swift line 56; opens ShowcaseNoteView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseNoteView</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseTab.swift line 205)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseSwitchRow</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseTab.swift line 256; holds SettingsRowLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseTicks</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseViews.swift line 175)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseTurnButton</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseViews.swift line 205)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseTurnLine</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseViews.swift line 228)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFootWords</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseVoice.swift line 160)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShowcaseFollows</strong> <span class="meta">(App/Gallery/Showcase/ShowcaseVoice.swift line 259 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TourDatePage</strong> <span class="meta">(App/Gallery/TourDatePage.swift line 124; holds GalleryWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectHistoryView</strong> <span class="meta">(App/History/ProjectHistoryView.swift line 88; opens ProjectVersionRow, ProjectVersionView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectVersionRow</strong> <span class="meta">(App/History/ProjectHistoryView.swift line 153)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectVersionView</strong> <span class="meta">(App/History/ProjectHistoryView.swift line 189; opens ProjectVersionFileView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectVersionFileView</strong> <span class="meta">(App/History/ProjectHistoryView.swift line 270; holds AIEditDiffLine)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeCardFace</strong> <span class="meta">(App/Home/HomeCard.swift line 51; holds HomePicture, ProjectChoiceCircle, ProjectChosenRule, ProjectFailingBadge, ProjectMatchedName)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomePicture</strong> <span class="meta">(App/Home/HomeCard.swift line 172; holds ProjectGalleryCaption, ProjectLockedTile, ProjectNotDrawn, ProjectPartLocked, ProjectScriptLines)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeView</strong> <span class="meta">(App/Home/HomeHost.swift line 50; opens ProjectHistoryView, ProjectPageScreen; holds HomeList)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeItemScreen</strong> <span class="meta">(App/Home/HomeItemScreen.swift line 6; holds HomeItemOpen)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeItemOpen</strong> <span class="meta">(App/Home/HomeItemScreen.swift line 81; opens ProjectPageScreen; holds BuilderPartsDestination, BuilderSavingBadge, CopySettingsPage, WidgetSettingsView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeList</strong> <span class="meta">(App/Home/HomeList.swift line 22; opens ProjectMoveSheet; holds HomeChips, HomeEmpty, HomeSplitLine, ProjectFolderRow, ProjectMissingCard, ProjectPathRow, ProjectSortMenu, ProjectUndoNote, ProjectViewToggle)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeChips</strong> <span class="meta">(App/Home/HomeList.swift line 572)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeSplitLine</strong> <span class="meta">(App/Home/HomeList.swift line 602)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeEmpty</strong> <span class="meta">(App/Home/HomeList.swift line 629)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeNewSheet</strong> <span class="meta">(App/Home/HomeNewSheet.swift line 5)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeSplitGround</strong> <span class="meta">(App/Home/HomeSplitModel.swift line 273)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>InvisibleSettingsRow</strong> <span class="meta">(App/Invisible/InvisibleScreenshotView.swift line 55; opens InvisibleScreenshotView, SettingsRowLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>InvisibleScreenshotView</strong> <span class="meta">(App/Invisible/InvisibleScreenshotView.swift line 65; holds InvisiblePickerRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>InvisiblePickerRow</strong> <span class="meta">(App/Invisible/InvisibleScreenshotView.swift line 225)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LauncherTile</strong> <span class="meta">(App/Launcher/LauncherEditor.swift line 80)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LauncherSettingsRow</strong> <span class="meta">(App/Launcher/LauncherEditor.swift line 208; opens LauncherAppsView, SettingsRowLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LauncherAppsView</strong> <span class="meta">(App/Launcher/LauncherEditor.swift line 243; opens LauncherSlotSheet; holds LauncherSlotRow, LauncherTile)</span><br>The launcher widget's slots in widget order; a tap on a slot opens the sheet that picks its app and symbol. <span class="kind amber" title="anchor App/Launcher/LauncherEditor.swift LauncherAppsView: was 37adaf664475, now f5603dc4e6d5">The code changed after this was last checked.</span></li><li><strong>LauncherSlotRow</strong> <span class="meta">(App/Launcher/LauncherEditor.swift line 342; holds LauncherTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LauncherSlotSheet</strong> <span class="meta">(App/Launcher/LauncherEditor.swift line 382; opens LauncherAppChooser, LauncherSymbolGrid; holds LauncherTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LauncherAppChooser</strong> <span class="meta">(App/Launcher/LauncherEditor.swift line 804; holds LauncherTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LauncherSymbolGrid</strong> <span class="meta">(App/Launcher/LauncherEditor.swift line 850)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LauncherPickPage</strong> <span class="meta">(App/Launcher/LauncherPickPage.swift line 115; holds LauncherPickPart)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LauncherPickPart</strong> <span class="meta">(App/Launcher/LauncherPickPage.swift line 156)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LauncherWindowProbe</strong> <span class="meta">(App/LauncherTapHandling.swift line 398 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LauncherSetUpSheet</strong> <span class="meta">(App/LauncherTapHandling.swift line 419)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeScreenGuidePage</strong> <span class="meta">(App/Layouts/HomeScreenGuideView.swift line 10)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeScreenGuideSheet</strong> <span class="meta">(App/Layouts/HomeScreenGuideView.swift line 122)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HomeScreenScreen</strong> <span class="meta">(App/Layouts/HomeScreenRow.swift line 237; opens LayoutShareSheet, ProPaywallView; holds AIEditTopBarButton, LayoutEditorView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutAddSheet</strong> <span class="meta">(App/Layouts/LayoutAddSheet.swift line 177; opens GalleryPickOpen; holds LayoutAppsStep, LayoutSizeStep)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutWidgetPicker</strong> <span class="meta">(App/Layouts/LayoutAddSheet.swift line 291; opens LayoutSizeStep; holds GalleryPickOpen)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutSizeStep</strong> <span class="meta">(App/Layouts/LayoutAddSheet.swift line 483; holds GalleryBadges, LayoutTiledWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutShortcutSheet</strong> <span class="meta">(App/Layouts/LayoutAddSheet.swift line 696)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutAppSearchList</strong> <span class="meta">(App/Layouts/LayoutAppSearchList.swift line 63; holds LayoutBoxGlyph, LayoutTileGlyph)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutBackgroundSheet</strong> <span class="meta">(App/Layouts/LayoutBackgroundSheet.swift line 380; opens LayoutBackgroundColours, LayoutColoursRow; holds LayoutBackgroundNotes, LayoutBackgroundPicture, LayoutShapeRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutBackgroundPicture</strong> <span class="meta">(App/Layouts/LayoutBackgroundSheet.swift line 579)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutBackgroundNotes</strong> <span class="meta">(App/Layouts/LayoutBackgroundWaves.swift line 228)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutShapeRow</strong> <span class="meta">(App/Layouts/LayoutBackgroundWaves.swift line 241)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutColoursRow</strong> <span class="meta">(App/Layouts/LayoutBackgroundWaves.swift line 284)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutBackgroundColours</strong> <span class="meta">(App/Layouts/LayoutBackgroundWaves.swift line 322; holds LayoutBackgroundNotes, LayoutBackgroundPicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutChatStart</strong> <span class="meta">(App/Layouts/LayoutChat.swift line 98)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutDescribe</strong> <span class="meta">(App/Layouts/LayoutChat.swift line 115)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutAppsStep</strong> <span class="meta">(App/Layouts/LayoutEditorApps.swift line 54; opens LayoutShortcutSheet; holds LayoutAppSearchList)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutAppsSheet</strong> <span class="meta">(App/Layouts/LayoutEditorApps.swift line 93; holds LayoutAppsStep)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutEditorDebugView</strong> <span class="meta">(App/Layouts/LayoutEditorDebug.swift line 58; holds AppOpensView, LayoutEditorView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutEditorView</strong> <span class="meta">(App/Layouts/LayoutEditorView.swift line 30; opens LayoutSwapSheet; holds LayoutAddSheet, LayoutAppsSheet, LayoutBackgroundSheet, LayoutBoxGlyph, LayoutDescribe, LayoutNoteLine, LayoutPageFoot, LayoutPageMore, LayoutPageSwipe, LayoutPlaceFace, LayoutPlaceNote, LayoutPlacingPage, LayoutReplaceSheet, LayoutSelectedLineView, LayoutTiledWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutSwapSheet</strong> <span class="meta">(App/Layouts/LayoutEditorView.swift line 1482)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutOpenWindowProbe</strong> <span class="meta">(App/Layouts/LayoutOpenPresenter.swift line 125 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutOpenSheet</strong> <span class="meta">(App/Layouts/LayoutOpenSheet.swift line 283; holds LayoutShareFoot, LayoutShareLine, LayoutSharePicture, LayoutShareRule)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPageMore</strong> <span class="meta">(App/Layouts/LayoutPageActions.swift line 84)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutNoteLine</strong> <span class="meta">(App/Layouts/LayoutPageActions.swift line 196)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutSelectedLineView</strong> <span class="meta">(App/Layouts/LayoutPageFoot.swift line 72)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPageFoot</strong> <span class="meta">(App/Layouts/LayoutPageFoot.swift line 138; holds LayoutPlaceFoot, LayoutPlacingButtonView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPageSwipe</strong> <span class="meta">(App/Layouts/LayoutPaging.swift line 213 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPlaceFace</strong> <span class="meta">(App/Layouts/LayoutPlaceState.swift line 299)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPlaceNote</strong> <span class="meta">(App/Layouts/LayoutPlaceState.swift line 332)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPlaceFoot</strong> <span class="meta">(App/Layouts/LayoutPlacingCard.swift line 23; holds LayoutPlacingButtonView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPlacingButtonView</strong> <span class="meta">(App/Layouts/LayoutPlacingCard.swift line 68)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPlacingPage</strong> <span class="meta">(App/Layouts/LayoutPlacingCard.swift line 97; opens HomeScreenGuideSheet; holds LayoutPlacingCard, LayoutPlacingPhone)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPlacingCard</strong> <span class="meta">(App/Layouts/LayoutPlacingCard.swift line 339; holds LayoutPlacingButtonView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPlacingMarks</strong> <span class="meta">(App/Layouts/LayoutPlacingCard.swift line 552)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPlacingPhone</strong> <span class="meta">(App/Layouts/LayoutPlacingCard.swift line 678; holds LayoutBoxGlyph, LayoutPlacingMarks, LayoutTiledWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutReplaceSheet</strong> <span class="meta">(App/Layouts/LayoutReplaceSheet.swift line 5; opens LayoutWidgetPicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutShareDebugView</strong> <span class="meta">(App/Layouts/LayoutShareDebug.swift line 124; opens LayoutShareSheet)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutSharePicture</strong> <span class="meta">(App/Layouts/LayoutSharePicture.swift line 14; holds LayoutSharePage)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutSharePage</strong> <span class="meta">(App/Layouts/LayoutSharePicture.swift line 84)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutShareSheet</strong> <span class="meta">(App/Layouts/LayoutShareSheet.swift line 207; opens LayoutShareSystemSheet; holds LayoutShareFoot, LayoutShareLine, LayoutSharePicture, LayoutShareRule, LayoutShareSwitch)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutShareRule</strong> <span class="meta">(App/Layouts/LayoutShareSheet.swift line 358)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutShareLabel</strong> <span class="meta">(App/Layouts/LayoutShareSheet.swift line 364)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutShareLine</strong> <span class="meta">(App/Layouts/LayoutShareSheet.swift line 380; holds LayoutShareLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutShareSwitch</strong> <span class="meta">(App/Layouts/LayoutShareSheet.swift line 399; holds LayoutShareLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutShareFoot</strong> <span class="meta">(App/Layouts/LayoutShareSheet.swift line 420)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutShareSystemSheet</strong> <span class="meta">(App/Layouts/LayoutShareSheet.swift line 463 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutStepPicture</strong> <span class="meta">(App/Layouts/LayoutStepsView.swift line 8)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutTileGlyph</strong> <span class="meta">(App/Layouts/LayoutTileGlyph.swift line 7)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutBoxGlyph</strong> <span class="meta">(App/Layouts/LayoutTileGlyph.swift line 25)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutTiledWell</strong> <span class="meta">(App/Layouts/LayoutTiledWell.swift line 8; holds BuilderCanvasWell, LayoutPageWaves)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutPageWaves</strong> <span class="meta">(App/Layouts/LayoutTiledWell.swift line 75)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutWidgetView</strong> <span class="meta">(App/Layouts/LayoutWidgetHost.swift line 60; holds BuilderPartsDestination, ProjectPageView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LayoutsTab</strong> <span class="meta">(App/Layouts/LayoutsTab.swift line 356; opens HomeScreenScreen, LayoutShareSheet, LayoutWidgetView; holds AIEditTopBarButton, CurrentLayoutCard, LayoutsTabEmpty, SmallLayoutCard)</span><br>The Layouts tab: the Home Screen layouts the person plans in the app. A layout is only a plan. iOS lets no app read or move the Home Screen's icons, so the person places everything by hand. With no layout there is an empty iPhone, one line, New Layout and Browse Layouts (the Gallery). Otherwise the Current layout is a large card with its first two pages, how much of it is placed and its next step; the others are small cards under it, pinned ones first, then the last changed. Only the Current layout's steps are ticked by what WidgetKit says is on the Home Screen. A tap opens a layout's own screen, and + opens a blank one, kept once something is on it. Touch and hold a card for Make Current, Pin, Rename, Duplicate and Delete. Pulling down shows a search by name. A Builder design opened from inside a layout opens in the Builder on the Projects tab, and any other widget on its project's page there. <span class="kind amber" title="anchor App/Layouts/LayoutsTab.swift LayoutsTab: was d28feb81b31e, now 22ad15e3b4a2">The code changed after this was last checked.</span></li><li><strong>LayoutsTabEmpty</strong> <span class="meta">(App/Layouts/LayoutsTab.swift line 567; holds LayoutStepPicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>CurrentLayoutCard</strong> <span class="meta">(App/Layouts/LayoutsTab.swift line 604; holds LayoutStepPicture, ProjectLayersBadge)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SmallLayoutCard</strong> <span class="meta">(App/Layouts/LayoutsTab.swift line 697; holds LayoutStepPicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PlacePicker</strong> <span class="meta">(App/Pages/PlacePicker.swift line 128; holds LocationOffRow)</span><br>Choose a Place: a search over the bundled city list, and for Distance a Use Current Location row. A location fix counts only while Choose a Place is open: leaving the screen (Back, or choosing a city) cancels the wait, and a fix that arrives afterwards is dropped, so it cannot overwrite the place the person picked after giving up. In a list item (a clock, a Distance place), choosing a city fills the Name with the city's name, and choosing another city renames it as long as the Name is still the one the first choice filled in; a Name the person typed or changed is never replaced. Use Current Location has no city name, so it removes a filled-in Name (Save then asks for one) and keeps a typed one. The Place row says where the place is (the city, or its rounded coordinates), not what it is called. <span class="kind amber" title="anchor App/Pages/PlacePicker.swift PlacePicker: was e124c76d4f1b, now 40b6de14072e">The code changed after this was last checked.</span></li><li><strong>LocationOffRow</strong> <span class="meta">(App/Pages/PlacePicker.swift line 318)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectPageScreen</strong> <span class="meta">(App/Pages/ProjectPage.swift line 409; holds AIEditEntryButton, PageCanvas)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PageCanvas</strong> <span class="meta">(App/Pages/ProjectPage.swift line 523)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PictureChoiceRow</strong> <span class="meta">(App/Pages/SettingsOptionPictures.swift line 71)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SettingsPage</strong> <span class="meta">(App/Pages/SettingsPage.swift line 588; opens ItemEditor; holds AppRow, ChoiceRow, GalleryWell, PickRow, PlaceRow, SymbolRow, TextRow, TimeRow, ToggleRow, WeekDots)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ToggleRow</strong> <span class="meta">(App/Pages/SettingsPage.swift line 925)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ChoiceRow</strong> <span class="meta">(App/Pages/SettingsPage.swift line 959; holds PictureChoiceRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AppRow</strong> <span class="meta">(App/Pages/SettingsPage.swift line 998)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SymbolRow</strong> <span class="meta">(App/Pages/SettingsPage.swift line 1019; holds PictureChoiceRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TextRow</strong> <span class="meta">(App/Pages/SettingsPage.swift line 1035)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PlaceRow</strong> <span class="meta">(App/Pages/SettingsPage.swift line 1128; opens PlacePicker; holds LocationOffRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TimeRow</strong> <span class="meta">(App/Pages/SettingsPage.swift line 1265)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PickRow</strong> <span class="meta">(App/Pages/SettingsPage.swift line 1280)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ItemEditor</strong> <span class="meta">(App/Pages/SettingsPage.swift line 1302; holds ItemFieldRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ItemFieldRow</strong> <span class="meta">(App/Pages/SettingsPage.swift line 1439; opens PlacePicker; holds DaysRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>WeekDots</strong> <span class="meta">(App/Pages/SettingsPage.swift line 1526)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>DaysRow</strong> <span class="meta">(App/Pages/SettingsPage.swift line 1543)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TreePicture</strong> <span class="meta">(App/Pictures/TreePictures.swift line 465)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AppShell</strong> <span class="meta">(App/Projects/AppShell.swift line 312; opens ContentView, PackagesView, ProPaywallView; holds GalleryView, LayoutOpenWindowProbe, LayoutsTab, ProjectsView, ScrollProbeControls, SettingsView, WidgetActivityView)</span><br>The window's four tabs, in this order: Projects, Layouts, Gallery and Settings. Layouts (LayoutsTab, T-12673) lists the Home Screen layouts the person plans; a tap on one opens its layout screen. Each tab has its own stack, so going to another tab and coming back finds the screen where it was left. Projects is where the app opens, and the tab a new window with no file opens on; a window that holds a file (an iPad window opened from the editor's More menu) opens on its editor, on the Projects tab. Each window has its own AppShell, so on iPad each window keeps its own tab. A widget's tap picks the tab it needs: a ready-made widget's page opens on the Gallery tab, a script widget's file on the editor in the Projects tab, its Activity screen over that editor, and a link that names no widget on the Projects list. Which file a script widget's tap opens: among the project files whose script declares the widget's id, the one whose text is exactly what was last sent to the widget, else one that is not a conflict or Recovered copy, else the first in project and file order; with none, the Projects list. When a widget output of one of the person's projects holds the widget's key, that output's view opens and nothing is scanned (ADR-012); otherwise, to find them the app reads every .py file of every project at each such tap. That read was timed on a large library (T-4638: 1,001 files in 51 projects, 11 MB, Release build, iPhone 17e Simulator): it took 1.6 to 2.0 seconds before the fix and 37 to 62 ms after it (each project's folder checked once, the projects read side by side, and only files that hold the id's letters decoded). From the link's arrival to the editor's first frame with the file took 206 to 540 ms; on a library of that one file it took 300 ms, so the rest is the editor opening the file, not the read. Timed again on 2026-12-01 (Tests/WidgetTapScanTimingTests.swift: the same library, the whole routing call a tap makes, from its request to the file it opens, five calls in one test process on the iPhone 17e Simulator): 54 to 67 ms in a Release build (2026-12-02, first call 67 ms, on the Mac mini while other lanes loaded it), 49 to 53 ms in Debug (on the MacBook runner); the test fails a Release build at 100 ms. Those figures time the skip path only: none of the library's files holds the tapped id's letters, so none is decoded. Timed on 2026-12-03 with the parser running too (T-6876, the same test file: the same library, but its 100 files that declare a widget declare ids that share the tapped id's letters, such as big_clock_3_10 beside big_clock, so each is decoded and read for its declaration, half of them to their last line): 54.6 to 57.7 ms against 53.1 to 56.6 ms for the skip path in the same Debug run on the MacBook runner, so the parsing adds about 2 ms. Both tests write the library just before they time it, so its files are in the system's file cache; a tap after the cache has let them go was not timed, and neither path has a Release figure yet. The editor's open after it was not timed again. The tab changes in the window the tap reached. The Pro screen's "Open the Gallery" button also switches to the Gallery tab, and the Open button that follows Get on a Gallery item switches to the Projects tab with the new copy's main.py in the editor. The first-run question (FirstRunQuestion) is asked once on a device, in a window that holds no file. <span class="kind amber" title="anchor App/Projects/AppShell.swift AppShell: was 5d20d3764d80, now f843e617d23d">The code changed after this was last checked.</span></li><li><strong>FirstRunQuestion</strong> <span class="meta">(App/Projects/AppShell.swift line 969; holds StartTile)</span><br>The one question the app asks the first time it opens: "What would you like to do first?" It sets where the person lands, once, hides nothing and asks for no account. "Use a ready-made widget" lands on the Gallery tab. "Make my own, no code" makes a blank widget named New Widget (New Widget 2 when that name is taken) and opens the Builder on it, on Layers. "Write Python" makes a project named My First Widget (My First Widget 2 when that name is taken), listed as a widget, whose main.py is a small widget that draws, and opens it in the Builder on Code. Skip, or swiping the sheet away, only closes it. What is kept is only that it was asked, so it is not asked again. Settings' "Reset to first launch" in Developer mode (Xcode and internal TestFlight builds) erases that along with the rest. <span class="kind amber" title="anchor App/Projects/AppShell.swift FirstRunQuestion: was e6db09ff6925, now 8fd6cc382511">The code changed after this was last checked.</span></li><li><strong>StartTile</strong> <span class="meta">(App/Projects/AppShell.swift line 1008)</span><br>One way to start: its symbol and its name. Drawn as a row in the first-run question (Projects no longer has tiles: its New Project sheet took them, T-6069). <span class="kind amber" title="anchor App/Projects/AppShell.swift StartTile: was 3d3a4f0d4ccd, now e5f926727249">The code changed after this was last checked.</span></li><li><strong>BlocksPlaceholder</strong> <span class="meta">(App/Projects/AppShell.swift line 1038)</span><br>The sheet the blocks button opens until the Builder exists. It says building with blocks is not ready and points to a ready-made widget or Python. <span class="kind amber" title="anchor App/Projects/AppShell.swift BlocksPlaceholder: was a8c99b14a4e2, now 03a529bc5da9">The code changed after this was last checked.</span></li><li><strong>WidgetTapNoticeView</strong> <span class="meta">(App/Projects/AppShell.swift line 1125)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>WidgetSetUpSheet</strong> <span class="meta">(App/Projects/NeedsSetupForm.swift line 816; holds WidgetSetUpField)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>WidgetSetUpField</strong> <span class="meta">(App/Projects/NeedsSetupForm.swift line 950; opens ItemEditor, PlacePicker)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>NeedsSetupCard</strong> <span class="meta">(App/Projects/NeedsSetupForm.swift line 1234)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>NeedsSetupCards</strong> <span class="meta">(App/Projects/NeedsSetupStop.swift line 479; holds NeedsSetupCard)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PageChoiceList</strong> <span class="meta">(App/Projects/PageChoice.swift line 157; holds ActionPickLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectAnswersSection</strong> <span class="meta">(App/Projects/ProjectAsking.swift line 769)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectBrowser</strong> <span class="meta">(App/Projects/ProjectBrowser.swift line 266; holds ProjectCardsList)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectCardsList</strong> <span class="meta">(App/Projects/ProjectBrowser.swift line 361; opens ProjectMoveSheet; holds ProjectCard, ProjectChips, ProjectCompactRow, ProjectFolderRow, ProjectMissingCard, ProjectPathRow, ProjectSortMenu, ProjectUndoNote, ProjectViewToggle)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectMoveSheet</strong> <span class="meta">(App/Projects/ProjectBrowser.swift line 1180)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectCard</strong> <span class="meta">(App/Projects/ProjectCards.swift line 213; holds ProjectCardField, ProjectChoiceCircle, ProjectChosenRule, ProjectFailingBadge, ProjectLayersBadge, ProjectMatchedName)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectCardField</strong> <span class="meta">(App/Projects/ProjectCards.swift line 273; holds ProjectGalleryCaption, ProjectLockedTile, ProjectPartTile, ProjectScriptLines)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectPartTile</strong> <span class="meta">(App/Projects/ProjectCards.swift line 318; holds ProjectNotDrawn, ProjectPartLocked, TreePicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectPartLocked</strong> <span class="meta">(App/Projects/ProjectCards.swift line 389)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectNotDrawn</strong> <span class="meta">(App/Projects/ProjectCards.swift line 408)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectScriptLines</strong> <span class="meta">(App/Projects/ProjectCards.swift line 431)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectGalleryCaption</strong> <span class="meta">(App/Projects/ProjectCards.swift line 455)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectLockedTile</strong> <span class="meta">(App/Projects/ProjectCards.swift line 474)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectMissingCard</strong> <span class="meta">(App/Projects/ProjectCards.swift line 491)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectMatchedName</strong> <span class="meta">(App/Projects/ProjectCards.swift line 520)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectChips</strong> <span class="meta">(App/Projects/ProjectCards.swift line 537)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectColorsSheet</strong> <span class="meta">(App/Projects/ProjectColors.swift line 645; holds BuilderPreviewTile, ProjectChoiceCircle)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectLayersBadge</strong> <span class="meta">(App/Projects/ProjectLayers.swift line 94)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectPartsSections</strong> <span class="meta">(App/Projects/ProjectPartsList.swift line 378; holds ProjectPartRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectPartRow</strong> <span class="meta">(App/Projects/ProjectPartsList.swift line 482; holds PagerWell, ProjectFailingBadge, ProjectLayersBadge)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectPartsEmpty</strong> <span class="meta">(App/Projects/ProjectPartsList.swift line 657)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectPutOnHomeRow</strong> <span class="meta">(App/Projects/ProjectPutOnHome.swift line 61)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectFailingBadge</strong> <span class="meta">(App/Projects/ProjectRows.swift line 10)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectFolderRow</strong> <span class="meta">(App/Projects/ProjectRows.swift line 27; holds ProjectMatchedName)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectCompactRow</strong> <span class="meta">(App/Projects/ProjectRows.swift line 73; holds ProjectChoiceCircle, ProjectChosenRule, ProjectFailingBadge, ProjectLayersBadge, ProjectMatchedName, ProjectNotDrawn, ProjectPartLocked, ProjectPartTile, TreePicture)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectChoiceCircle</strong> <span class="meta">(App/Projects/ProjectRows.swift line 145)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectChosenRule</strong> <span class="meta">(App/Projects/ProjectRows.swift line 159)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectViewToggle</strong> <span class="meta">(App/Projects/ProjectRows.swift line 169)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectSortMenu</strong> <span class="meta">(App/Projects/ProjectRows.swift line 187)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectPathRow</strong> <span class="meta">(App/Projects/ProjectRows.swift line 233)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectUndoNote</strong> <span class="meta">(App/Projects/ProjectRows.swift line 278)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectLastRunsRow</strong> <span class="meta">(App/Projects/ProjectSetup.swift line 555; holds AIEditFixButton)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectMainImportBadge</strong> <span class="meta">(App/Projects/ProjectSetup.swift line 696)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectPreviewsHeader</strong> <span class="meta">(App/Projects/ProjectSetup.swift line 714; holds PagerDots, PagerWell)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectSetupSection</strong> <span class="meta">(App/Projects/ProjectSetup.swift line 907; holds ActionSettingRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>CopySettingsPage</strong> <span class="meta">(App/Projects/ProjectSetup.swift line 970; holds SettingsPage)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectsView</strong> <span class="meta">(App/Projects/ProjectsView.swift line 10; opens BlocksPlaceholder, HomeNewSheet, MissingProjectView, ProjectColorsSheet, ProjectPageView; holds AIEditTopBarButton, HomeView, ImportingBadge, NewProjectSheet, ProjectBrowser)</span><br>The Projects tab's home: the look's large title, then the projects, then Examples, all on one background from the title to the end of the list (the look's canvas; each row on the look's surface), with no seam between them in light or dark (T-5952; seen on the iPhone 17e Simulator, pywidget/docs/reviews/t5952-evidence/). The + in the toolbar opens the New Project sheet (what the project makes, its name, From scratch and From the Gallery); More holds Import Project and Examples. Projects can be renamed, deleted and exported as a zip. A tap opens the project's files. <span class="kind amber" title="anchor App/Projects/ProjectsView.swift ProjectsView: was 3d3a4f0d4ccd, now 921a4e547a08">The code changed after this was last checked.</span></li><li><strong>MissingProjectView</strong> <span class="meta">(App/Projects/ProjectsView.swift line 793)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProjectFilesView</strong> <span class="meta">(App/Projects/ProjectsView.swift line 880; opens BuilderFileView, BuilderPartsDestination, CopySettingsPage, DataTestView, ProjectHistoryView, ProjectPageScreen, WidgetActivityView, WidgetSettingsView; holds AIEditTopBarButton, BuilderPageSection, BuilderSavingBadge, ImportingBadge, NeedsSetupCards, ProjectAnswersSection, ProjectLastRunsRow, ProjectPartsEmpty, ProjectPartsSections, ProjectPutOnHomeRow)</span><br>One project's Python files. A tap opens the file in this window's editor. <span class="kind amber" title="anchor App/Projects/ProjectsView.swift ProjectFilesView: was 21e49d8da48a, now b575f13d8466">The code changed after this was last checked.</span></li><li><strong>ProjectPageView</strong> <span class="meta">(App/Projects/ProjectsView.swift line 1678; holds HomeItemScreen, ProjectFilesView, ReceivedPageView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReadOnlyCodeView</strong> <span class="meta">(App/Projects/ProjectsView.swift line 1728 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ShareSheet</strong> <span class="meta">(App/Projects/ProjectsView.swift line 1975 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ImportingBadge</strong> <span class="meta">(App/Projects/ProjectsView.swift line 1990)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedPageView</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 7; opens ReceivedCodeView, ReceivedLargePicture; holds ReceivedFoot, ReceivedParts, ReceivedQuestion)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedParts</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 155; holds ReceivedAddressRow, ReceivedRow, ReceivedTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedRow</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 304; holds ReceivedChevron)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedChevron</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 344)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedAddressRow</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 353; holds ReceivedChevron)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedFoot</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 433; holds ReceivedButton)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedButton</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 469)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedQuestion</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 492; holds ReceivedButton)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedCodeView</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 613; holds ReceivedCopyAll)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedCopyAll</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 712)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedTile</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 738)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ReceivedLargePicture</strong> <span class="meta">(App/Projects/ReceivedPage.swift line 768)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendSheet</strong> <span class="meta">(App/Projects/SendSheet.swift line 862; opens SendLookOverView, SendSettingSheet, SendShareSheet; holds SendAnswerView, SendArrow, SendBar, SendChoice, SendFieldView, SendKeyView, SendPicture, SendRows, SendSettingRow, SendText)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendText</strong> <span class="meta">(App/Projects/SendSheet.swift line 1120)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendBar</strong> <span class="meta">(App/Projects/SendSheet.swift line 1149; holds SendText)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendArrow</strong> <span class="meta">(App/Projects/SendSheet.swift line 1175)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendChoice</strong> <span class="meta">(App/Projects/SendSheet.swift line 1220)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendSettingRow</strong> <span class="meta">(App/Projects/SendSheet.swift line 1250)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendFieldView</strong> <span class="meta">(App/Projects/SendSheet.swift line 1314; holds SendText)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendRows</strong> <span class="meta">(App/Projects/SendSheet.swift line 1365; holds SendText)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendPicture</strong> <span class="meta">(App/Projects/SendSheet.swift line 1393; holds SendTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendTile</strong> <span class="meta">(App/Projects/SendSheet.swift line 1428; holds BuilderPreviewTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendSettingSheet</strong> <span class="meta">(App/Projects/SendSheet.swift line 1454; holds SendChoice, SendFieldView, SendText)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendCheckingView</strong> <span class="meta">(App/Projects/SendSheet.swift line 1578; holds SendText)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendKeyView</strong> <span class="meta">(App/Projects/SendSheet.swift line 1597; holds SendText)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendAnswerView</strong> <span class="meta">(App/Projects/SendSheet.swift line 1618; holds SendArrow, SendText)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendLookOverView</strong> <span class="meta">(App/Projects/SendSheet.swift line 1660; holds SendBar, SendPicture, SendText, SendThumbnail, SendTile)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendThumbnail</strong> <span class="meta">(App/Projects/SendSheet.swift line 1771)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SendShareSheet</strong> <span class="meta">(App/Projects/SendSheet.swift line 1787 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>WidgetSettingsView</strong> <span class="meta">(App/Projects/WidgetActionSetting.swift line 485; holds WidgetActionSections)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>WidgetActionSections</strong> <span class="meta">(App/Projects/WidgetActionSetting.swift line 501; opens WhenTappedPicker; holds ActionSettingRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ActionSettingRow</strong> <span class="meta">(App/Projects/WidgetActionSetting.swift line 618)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>WhenTappedPicker</strong> <span class="meta">(App/Projects/WidgetActionSetting.swift line 649; opens ActionAppList, ActionCodeList, ActionFunctionList, ActionLinkField, ActionPickLabel, PageChoiceList; holds ActionPickRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ActionPickRow</strong> <span class="meta">(App/Projects/WidgetActionSetting.swift line 808; holds ActionPickLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ActionPickLabel</strong> <span class="meta">(App/Projects/WidgetActionSetting.swift line 819)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ActionFunctionList</strong> <span class="meta">(App/Projects/WidgetActionSetting.swift line 851; holds ActionPickLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ActionCodeList</strong> <span class="meta">(App/Projects/WidgetActionSetting.swift line 906; holds ActionPickLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ActionAppList</strong> <span class="meta">(App/Projects/WidgetActionSetting.swift line 956; holds ActionPickLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ActionLinkField</strong> <span class="meta">(App/Projects/WidgetActionSetting.swift line 988)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>IDEScene</strong> <span class="meta">(App/PyWidgetApp.swift line 270; opens ProjectMoveSummaryView; holds AppShell, SceneCounts, SceneTitle)</span><br>One window, holding its own AppShell. On iPad there can be several; each has its own tab, text, console and run, and they share one Python, one run at a time. Where a widget tap was seen opening its own screen: on a real iPhone with build 7, all four taps (a ready-made and a script widget, from cold and from the background; an Investor's recordings on #319). On iPad only in the Simulator, because no iPad is bought (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> #299): there each tap opens the right screen. Where it opens on iPad, as far as was seen (T-4890): one ready-made Countdown widget, placed on the Home Screen and tapped while the app ran in the background, in the Debug build on the iPad Simulator (iOS 27.0) in Windowed Apps mode. With one window open the tap opened Countdown's page once and there was still one window; with two open it opened the page once and there were still two. Every window accepts any link from outside (`handlesExternalEvents` with "*"), because a Home Screen tap brings no `pywidget:` identifier that a narrower match could find (UITests/LauncherWindowsUITests.swift testRealWidgetTapGoesToAnOpenWindow). The same tap was then seen in all three of the iPad's window modes, Windowed Apps, Full Screen Apps and Stage Manager (T-5283, 2026-11-26): in each, with one window and then with two (Open in New Window still made the second), the tap opened Countdown's page once and the window count held. With T-4890's change, a link opened with the app not running (through `XCUIDevice.system.open`, as the system opens it) started it with one window, for the countdown's link and the launcher's. Not yet seen (T-4615): a script widget; a launcher widget placed on the Home Screen (the slot link the launcher widgets open); a placed widget tapped with the app not running; the Release build; a real iPad. <span class="kind amber" title="anchor App/PyWidgetApp.swift IDEScene: was 9386bc385666, now 278075344b21">The code changed after this was last checked.</span></li><li><strong>ProjectMoveSummaryView</strong> <span class="meta">(App/PyWidgetApp.swift line 387)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ContentView</strong> <span class="meta">(App/PyWidgetApp.swift line 2950; opens ConsoleRunsLogView; holds BuilderLockedNote, BuilderReadOnlyTag, ConsoleBanner, EditorAIEditMenuRow, EditorAIEditTopButton, EditorPanel, EditorPreviewPane, EditorZoomMenuRow, HUDView, LaneReadoutRow, ReplBar)</span><br>The editor and console, opened from a project on the Projects tab; Back returns to the project's files or to the list. Run, Stop, Clear and a More menu (Restart, Copy All, on iPad Open in New Window, and Activity when the open script declares a widget) are in its toolbar. Leaving it, by Back or by opening Activity, saves the file. <span class="kind amber" title="anchor App/PyWidgetApp.swift ContentView: was 1357f76173d3, now 825cd248b2ec">The code changed after this was last checked.</span></li><li><strong>ReplBar</strong> <span class="meta">(App/ReplBar.swift line 24; holds PromptField)</span><br>The input field under the console when a running script asks for typed input. <span class="kind amber" title="anchor App/ReplBar.swift ReplBar: was 123838f46f68, now ff49b9ce7886">The code changed after this was last checked.</span></li><li><strong>PromptField</strong> <span class="meta">(App/ReplBar.swift line 150 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ConsoleBanner</strong> <span class="meta">(App/ReplBar.swift line 217)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>HUDView</strong> <span class="meta">(App/ReplBar.swift line 237)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ConsoleHideButton</strong> <span class="meta">(App/ReplBar.swift line 268)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ConsoleReopenButton</strong> <span class="meta">(App/ReplBar.swift line 297)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>EditorZoomMenuRow</strong> <span class="meta">(App/ReplBar.swift line 336)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TestReportSheet</strong> <span class="meta">(App/Report/TestReportSheet.swift line 223; opens TestReportReader, TestReportWidgets; holds TestReportShare)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TestReportWidgets</strong> <span class="meta">(App/Report/TestReportSheet.swift line 385)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TestReportReader</strong> <span class="meta">(App/Report/TestReportSheet.swift line 417; holds TestReportText)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TestReportText</strong> <span class="meta">(App/Report/TestReportSheet.swift line 443 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TestReportShare</strong> <span class="meta">(App/Report/TestReportSheet.swift line 465 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TestReportRows</strong> <span class="meta">(App/Report/TestReportSheet.swift line 486; opens TestReportSheet; holds SettingsRowLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TestReportActivityButton</strong> <span class="meta">(App/Report/TestReportSheet.swift line 510; opens TestReportSheet)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>TestReportChatItem</strong> <span class="meta">(App/Report/TestReportSheet.swift line 532)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SceneSessionProbe</strong> <span class="meta">(App/SceneFile.swift line 384 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SceneTitle</strong> <span class="meta">(App/SceneFile.swift line 410 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SceneCounts</strong> <span class="meta">(App/SceneFile.swift line 443 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AdvancedSettingsView</strong> <span class="meta">(App/Settings/AdvancedSettingsView.swift line 5; holds SettingsRowLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AppOpensRow</strong> <span class="meta">(App/Settings/AppOpensView.swift line 85; opens AppOpensView, SettingsRowLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>AppOpensView</strong> <span class="meta">(App/Settings/AppOpensView.swift line 103)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>DeveloperModeSection</strong> <span class="meta">(App/Settings/DeveloperMode.swift line 127; opens DeveloperLogsView, SettingsRowLabel; holds ShowcaseSwitchRow, TestReportRows)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>DeveloperLogsView</strong> <span class="meta">(App/Settings/DeveloperMode.swift line 209; opens WidgetActivityView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>EditorThemePicker</strong> <span class="meta">(App/Settings/EditorThemePicker.swift line 19; opens ProPaywallView, ThemeMaker; holds EditorThemeSwatch)</span><br>Choosing the editor's colours. Every theme the app has today is free for everyone, bought or not (the Investors' answer of 30 November, #410 C): the default pair first, then Ember, Fern and Graphite, each with a swatch in its own colours, and a tap applies it to open editors at once. Only a theme added later could be Pro; such a row would carry the Pro chip and open the Pro screen, and the footer speaks of Pro only while a row is locked, which in this build none is. <span class="kind amber" title="anchor App/Settings/EditorThemePicker.swift EditorThemePicker: was 5a40db2cd7b7, now f6b74219f639">The code changed after this was last checked.</span></li><li><strong>EditorThemeSwatch</strong> <span class="meta">(App/Settings/EditorThemePicker.swift line 269)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ActivitySheet</strong> <span class="meta">(App/Settings/MeasurementExport.swift line 169 (a UIKit view wrapped for SwiftUI))</span><br><span class="meta">No explanation written yet.</span></li><li><strong>GateMeasurementsRow</strong> <span class="meta">(App/Settings/MeasurementExport.swift line 179; opens ActivitySheet; holds SettingsRowLabel)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PackagesView</strong> <span class="meta">(App/Settings/PackagesView.swift line 179; opens PackageFilesView; holds IncludedPackagesSection)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PackageFilesView</strong> <span class="meta">(App/Settings/PackagesView.swift line 257; holds PackageFileRows)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PackageFileRows</strong> <span class="meta">(App/Settings/PackagesView.swift line 286; opens PackageSourceView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>PackageSourceView</strong> <span class="meta">(App/Settings/PackagesView.swift line 303)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>IncludedPackagesSection</strong> <span class="meta">(App/Settings/PackagesView.swift line 332; opens BundledPackagePage; holds IncludedRow)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>IncludedRow</strong> <span class="meta">(App/Settings/PackagesView.swift line 385)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>BundledPackagePage</strong> <span class="meta">(App/Settings/PackagesView.swift line 403; opens NoticePage; holds PackageFileRows)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SettingsView</strong> <span class="meta">(App/Settings/SettingsView.swift line 56; opens AcknowledgementsView, AdvancedSettingsView, PackagesView, ProPaywallView, SettingsRowLabel; holds AIEditSettingsRow, AppOpensRow, DeveloperModeSection, EditorThemePicker, GateMeasurementsRow, InvisibleSettingsRow, LauncherSettingsRow)</span><br>Settings: Pro, the editor theme (for every user, bought or not, whatever the flag file says: every editor theme is free, #410 C; VoiceOver reads the row as "Editor theme" with the theme the editor draws as its value, such as "Quill and Lumen", and a test holds both), the launcher widget's apps, the Python packages a person added from Files (Packages, where they add and remove them and read each file) and the acknowledgements. In Xcode and internal TestFlight builds only, also Developer mode (Unlock Pro, where the copy came from, Refresh widgets now, the widget run logs and Reset to first launch). Every word Settings shows comes from settings-strings.json (or the Pro screen's pro-strings.json), which a script copies from the designers' table of Settings words; a Mac test fails if SettingsView types a visible word of its own into a Text, Label, Toggle, Section, title, Button, Link, Picker, Menu, TextField, LabeledContent (its name or value), alert, confirmation dialog, row (its title or detail), or a VoiceOver label, hint or value, including either side of an if-else choice written with ? and :, a word written inside a string's \(...) (as a string there, or in one of these calls there), and a word wrapped in extra parentheses. A second Mac test fails if a t[...], t.filled(...) or header(...) read in SettingsView, inside a string's \(...) too, names a string id that neither table has (the screen would show the id itself, such as "set.title"), or names one in a form the test cannot follow back to its ids. Reads in other files (Developer mode's section and the theme picker take the table and read it there) are not checked. The Support, Privacy Policy and Terms of Use rows show only once the app has their web address. A build for the App Store, App Review or outside testers cannot be made without the privacy address, but an internal TestFlight build (made with upload.sh --internal) can, so such a build may have no Privacy Policy row. <span class="kind amber" title="anchor App/Settings/SettingsView.swift SettingsView: was 30105f73bdf5, now 043ae545e992">The code changed after this was last checked.</span></li><li><strong>SettingsRowLabel</strong> <span class="meta">(App/Settings/SettingsView.swift line 440)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ThemeMaker</strong> <span class="meta">(App/Settings/ThemeMaker.swift line 16; holds ThemeSample)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ThemeSample</strong> <span class="meta">(App/Settings/ThemeMaker.swift line 196)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>SharedTypeSheet</strong> <span class="meta">(App/SharedData/SharedTypeSheet.swift line 14)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>StaleCheckView</strong> <span class="meta">(App/StaleCheckView.swift line 6)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>DeferredPhotosPickerRows</strong> <span class="meta">(App/Store/Deferred.swift line 93)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ProPaywallView</strong> <span class="meta">(App/Store/ProPaywallView.swift line 300; holds ProThemeSwatch)</span><br>The Pro screen: what Pro adds and the buy and restore buttons. Pushed from Settings, or shown as a sheet elsewhere. On the purchased screen, "Open the Gallery" leaves the Pro screen and shows the Gallery tab. <span class="kind amber" title="anchor App/Store/ProPaywallView.swift ProPaywallView: was 51c7bfa66df9, now 049cd2ec7757">The code changed after this was last checked.</span></li><li><strong>ProThemeSwatch</strong> <span class="meta">(App/Store/ProPaywallView.swift line 726)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ThemeCheckView</strong> <span class="meta">(App/ThemeCheckView.swift line 6)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>WidgetActivityView</strong> <span class="meta">(App/WidgetActivityView.swift line 327; opens RunDetailView, ShareSheet; holds ActivityRowView, ActivityStripView, LiftCardView, TestReportActivityButton)</span><br>A widget's Activity screen: each run of the last 14 days, newest first, with its time, its result and, for a failed run, its error and the line it stopped at. It opens from the editor's More menu when the open script declares a widget, and from the Activity link a widget opens. Go to Line on a failed run goes back to the editor, opens the file that run stopped in, saving the file the editor held first, and puts the caret at the start of the failing line. A run's line opens in its own file: the widget's own script, or another file of the same project beside it, such as a helpers.py the script imports, so an error in helpers.py at line 40 never puts the caret on line 40 of the widget's script. If the run named a file the project does not hold, or no file, the button reads "Open" and the file's name and opens the widget's own script with the caret left where it was (T-6692). A file in a folder of the project is named by its path there, so an error in pkg/trip.py never puts the caret on the widget's own trip.py (T-6459). A tap on a failing widget's error card lands the same way, at the line the error card names, but only in the file the failing run named, by the same rule. If the run named a file the project does not hold, the widget's status can't be read, or the status is now of a failure at another line than the card's (the card was drawn before a newer failure), the tap opens the widget's own script with the caret left where it was, never at a line of a different file (T-5481, T-6692). On the large and extra large error card, VoiceOver reads the runs the card lists after its own sentence and Failing since: "Recent runs", then each run's time, "Failed" and how long it took; the update card reads "Update in the App Store" from medium up and its numbered steps on large. Small and Lock Screen cards read as before. The list's head is stored as "Recent runs" and drawn in capitals (T-6692). If that file cannot be opened (its save was refused, or it is gone), the editor says why and the caret is not moved, so it never lands on a line of a different file (T-5272). Under Go to Line the run says "This file changed since the run." when the line may have moved: the file the line is in was saved after the run began (a save during the run counts), or the copy the Home Screen widget runs was replaced after it began, or that copy and the file no longer hold the same text, as after a pause in typing saves the file but does not send it to the widget (T-5273). Export shares the shown runs as a text file whose first line is the app's name, "activity:", the widget's name and, in brackets, the project folder that holds the widget's own script; a widget that no project on the device declares any more gets no brackets. The project comes from the request that opened the screen (the link or the editor's own file), never from the caller, so no route can head the file with the editor's project (T-4801). The text file exists only while the share sheet is open: it is written when Export is tapped and deleted when the sheet closes, whether or not it was sent. Clear Activity also deletes that widget's export files, and each launch deletes any export file an earlier session left in the app's temporary folder (T-4800). <span class="kind amber" title="anchor App/WidgetActivityView.swift WidgetActivityView: was 419a9418406b, now 81c6a9badefc">The code changed after this was last checked.</span></li><li><strong>ActivityStripView</strong> <span class="meta">(App/WidgetActivityView.swift line 530)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>LiftCardView</strong> <span class="meta">(App/WidgetActivityView.swift line 601)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>ActivityRowView</strong> <span class="meta">(App/WidgetActivityView.swift line 667)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>RunDetailView</strong> <span class="meta">(App/WidgetActivityView.swift line 705; holds AIEditFixButton, ImportHintView, LiftCardView)</span><br><span class="meta">No explanation written yet.</span></li><li><strong>WidgetInstallView</strong> <span class="meta">(App/WidgetInstallView.swift line 11)</span><br>A test-only screen: the automated widget checks use it to place a saved drawing where the widget reads it, without running Python.</li><li><strong>WidgetRunView</strong> <span class="meta">(App/WidgetRunView.swift line 15)</span><br>A test-only screen: it runs a widget script the way the product does and reads back what was saved. The test can name the widget the run saves under, so each run of the Home Screen check gets a widget name of its own. No person reaches it.</li></ol>
<h2 id="python-run">3. The Python run</h2>
<p>How the app runs a person's script. One Python interpreter lives inside the app and runs one script at a time; the app's Swift code talks to it through a small layer written in C. The drawing python-run.svg, beside this page, is written by draw_python_run.py (no generative model) and shows the steps below across the app, the C layer and Python, and what happens to a package a person adds from Files.

Where a script's packages come from, in 1.0: the ones built into the app (requests among them), and any a person adds from Files in Settings &gt; Packages. Those must be pure Python, a wheel (.whl) or a zip of Python source; the app never downloads a package, and it refuses a compiled one and says why. Scripts run in the app can import what was added. (Install from a file is in 1.0, shipped by T-4192; the chair's dated line of 12-10 in the build plan, T-6422.)

![One script run, across the app's Swift code, the C layer and Python](python-run.svg)</p>
<p class="meta">Numbered boxes: the steps of a run. Below them, 47 Python modules in pywidget/ios/App/Runtime/; dotted arrow: imports.</p>
<div class="wf-tools"><button type="button" class="btn wf-zoom" data-for="wf-python-run" aria-pressed="false" hidden>Fit to width</button></div>
<div class="wf-chart" id="wf-python-run" data-src="wf-src-python-run"><p class="meta">Drawing the diagram...</p><noscript><p class="meta">The diagram is drawn by a script; the same facts are listed below.</p></noscript></div>
{% raw %}
<script type="text/plain" id="wf-src-python-run">flowchart TD
  s1["1. Python starts once<br/>Shared/Bridge/pwbridge.h: pw_rt_start"]
  s2["2. The runtime gets ready<br/>App/Runtime/_pywidget_runtime/runner.py: bootstrap"]
  s1 --> s2
  s3["3. The app asks for a run<br/>Shared/Bridge/PyBridge.swift: RunRequest"]
  s2 --> s3
  s4["4. Runs wait their turn<br/>Shared/Bridge/PyBridge.swift: scriptLoop"]
  s3 --> s4
  s5["5. Swift hands the run to Python<br/>Shared/Bridge/pwbridge.h: pw_rt_run"]
  s4 --> s5
  s6["6. The runner runs the script<br/>App/Runtime/_pywidget_runtime/runner.py: run"]
  s5 --> s6
  s7["7. The script asks the phone for things<br/>Shared/Bridge/PyBridge.swift: DeviceCall"]
  s6 --> s7
  s8["8. A button's own numbers stay small<br/>Shared/Bridge/PyBridge.swift: WidgetActionRequest"]
  s7 --> s8
  s9["9. Output comes back as records<br/>Shared/Bridge/PyBridge.swift: drain"]
  s8 --> s9
  s10["10. The run ends<br/>App/Runtime/_pywidget_runtime/records.py: finish"]
  s9 --> s10
  subgraph n_aside["Apart from these steps"]
    a1["The speed bench's interpreter<br/>Shared/PythonRuntime.swift: PythonRuntime"]
    a2["The notifications test waits for the phone's notification service<br/>Tests/DeviceModulesSlice2Tests.swift: notificationCenterTakesRequestsOrSkip"]
  end
  subgraph n_header["The bridging header, Shared/PyBridge.h"]
    h0["PyBridge.h"]
    h1["Python/Python.h"]
    h2["Bridge/pwbridge.h"]
  end
  h0 --> h1
  h0 --> h2
  subgraph n_pkg__pywidget_runtime["Python package _pywidget_runtime (App/Runtime/_pywidget_runtime/)"]
    n_m__pywidget_runtime["_pywidget_runtime"]
    n_m__pywidget_runtime_ai_guard["_pywidget_runtime.ai_guard"]
    n_m__pywidget_runtime_app_manifest["_pywidget_runtime.app_manifest"]
    n_m__pywidget_runtime_bound["_pywidget_runtime.bound"]
    n_m__pywidget_runtime_builder_run["_pywidget_runtime.builder_run"]
    n_m__pywidget_runtime_data_test["_pywidget_runtime.data_test"]
    n_m__pywidget_runtime_device["_pywidget_runtime.device"]
    n_m__pywidget_runtime_file_check["_pywidget_runtime.file_check"]
    n_m__pywidget_runtime_lane["_pywidget_runtime.lane"]
    n_m__pywidget_runtime_limits["_pywidget_runtime.limits"]
    n_m__pywidget_runtime_memory_files["_pywidget_runtime.memory_files"]
    n_m__pywidget_runtime_preview_guard["_pywidget_runtime.preview_guard"]
    n_m__pywidget_runtime_records["_pywidget_runtime.records"]
    n_m__pywidget_runtime_repl["_pywidget_runtime.repl"]
    n_m__pywidget_runtime_replies["_pywidget_runtime.replies"]
    n_m__pywidget_runtime_runner["_pywidget_runtime.runner"]
    n_m__pywidget_runtime_shared_standin["_pywidget_runtime.shared_standin"]
    n_m__pywidget_runtime_systls["_pywidget_runtime.systls"]
    n_m__pywidget_runtime_user_packages["_pywidget_runtime.user_packages"]
    n_m__pywidget_runtime_widget_action["_pywidget_runtime.widget_action"]
    n_m__pywidget_runtime_widget_tree["_pywidget_runtime.widget_tree"]
    n_m__pywidget_runtime_write_check["_pywidget_runtime.write_check"]
  end
  subgraph n_pkg_pywidget["Python package pywidget (App/Runtime/pywidget/)"]
    n_m_pywidget["pywidget"]
    n_m_pywidget__wire["pywidget._wire"]
    n_m_pywidget_calendar["pywidget.calendar"]
    n_m_pywidget_clipboard["pywidget.clipboard"]
    n_m_pywidget_context["pywidget.context"]
    n_m_pywidget_device["pywidget.device"]
    n_m_pywidget_device_battery["pywidget.device.battery"]
    n_m_pywidget_device_info["pywidget.device.info"]
    n_m_pywidget_device_location["pywidget.device.location"]
    n_m_pywidget_device_pedometer["pywidget.device.pedometer"]
    n_m_pywidget_errors["pywidget.errors"]
    n_m_pywidget_feed["pywidget.feed"]
    n_m_pywidget_files["pywidget.files"]
    n_m_pywidget_http["pywidget.http"]
    n_m_pywidget_keychain["pywidget.keychain"]
    n_m_pywidget_live["pywidget.live"]
    n_m_pywidget_match["pywidget.match"]
    n_m_pywidget_net["pywidget.net"]
    n_m_pywidget_notifications["pywidget.notifications"]
    n_m_pywidget_premade_lock_v1["pywidget.premade_lock_v1"]
    n_m_pywidget_premade_v1["pywidget.premade_v1"]
    n_m_pywidget_prompts["pywidget.prompts"]
    n_m_pywidget_reading["pywidget.reading"]
    n_m_pywidget_shared["pywidget.shared"]
    n_m_pywidget_widgets["pywidget.widgets"]
  end
  n_m__pywidget_runtime -.-> n_m__pywidget_runtime_device
  n_m__pywidget_runtime -.-> n_m__pywidget_runtime_limits
  n_m__pywidget_runtime -.-> n_m__pywidget_runtime_runner
  n_m__pywidget_runtime_app_manifest -.-> n_m__pywidget_runtime_limits
  n_m__pywidget_runtime_app_manifest -.-> n_m__pywidget_runtime_widget_action
  n_m__pywidget_runtime_app_manifest -.-> n_m__pywidget_runtime_widget_tree
  n_m__pywidget_runtime_bound -.-> n_m__pywidget_runtime_app_manifest
  n_m__pywidget_runtime_bound -.-> n_m_pywidget_device_location
  n_m__pywidget_runtime_bound -.-> n_m_pywidget_errors
  n_m__pywidget_runtime_bound -.-> n_m_pywidget_feed
  n_m__pywidget_runtime_builder_run -.-> n_m__pywidget_runtime_app_manifest
  n_m__pywidget_runtime_builder_run -.-> n_m__pywidget_runtime_bound
  n_m__pywidget_runtime_builder_run -.-> n_m__pywidget_runtime_data_test
  n_m__pywidget_runtime_builder_run -.-> n_m__pywidget_runtime_records
  n_m__pywidget_runtime_builder_run -.-> n_m__pywidget_runtime_widget_tree
  n_m__pywidget_runtime_data_test -.-> n_m__pywidget_runtime_app_manifest
  n_m__pywidget_runtime_data_test -.-> n_m__pywidget_runtime_bound
  n_m__pywidget_runtime_data_test -.-> n_m__pywidget_runtime_device
  n_m__pywidget_runtime_data_test -.-> n_m__pywidget_runtime_records
  n_m__pywidget_runtime_data_test -.-> n_m__pywidget_runtime_runner
  n_m__pywidget_runtime_data_test -.-> n_m_pywidget__wire
  n_m__pywidget_runtime_device -.-> n_m__pywidget_runtime_bound
  n_m__pywidget_runtime_device -.-> n_m__pywidget_runtime_replies
  n_m__pywidget_runtime_device -.-> n_m__pywidget_runtime_runner
  n_m__pywidget_runtime_device -.-> n_m_pywidget_errors
  n_m__pywidget_runtime_device -.-> n_m_pywidget_feed
  n_m__pywidget_runtime_lane -.-> n_m__pywidget_runtime_app_manifest
  n_m__pywidget_runtime_memory_files -.-> n_m__pywidget_runtime_lane
  n_m__pywidget_runtime_records -.-> n_m__pywidget_runtime_limits
  n_m__pywidget_runtime_records -.-> n_m__pywidget_runtime_widget_tree
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_app_manifest
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_builder_run
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_data_test
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_device
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_lane
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_limits
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_memory_files
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_records
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_repl
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_replies
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_systls
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_user_packages
  n_m__pywidget_runtime_runner -.-> n_m__pywidget_runtime_widget_tree
  n_m__pywidget_runtime_shared_standin -.-> n_m_pywidget__wire
  n_m__pywidget_runtime_shared_standin -.-> n_m_pywidget_errors
  n_m__pywidget_runtime_shared_standin -.-> n_m_pywidget_shared
  n_m__pywidget_runtime_systls -.-> n_m__pywidget_runtime_bound
  n_m__pywidget_runtime_systls -.-> n_m__pywidget_runtime_device
  n_m__pywidget_runtime_systls -.-> n_m__pywidget_runtime_replies
  n_m__pywidget_runtime_systls -.-> n_m__pywidget_runtime_runner
  n_m__pywidget_runtime_systls -.-> n_m_pywidget_errors
  n_m__pywidget_runtime_systls -.-> n_m_pywidget_feed
  n_m__pywidget_runtime_widget_action -.-> n_m__pywidget_runtime_widget_tree
  n_m__pywidget_runtime_widget_tree -.-> n_m__pywidget_runtime_bound
  n_m__pywidget_runtime_widget_tree -.-> n_m__pywidget_runtime_limits
  n_m__pywidget_runtime_write_check -.-> n_m__pywidget_runtime_app_manifest
  n_m__pywidget_runtime_write_check -.-> n_m__pywidget_runtime_lane
  n_m__pywidget_runtime_write_check -.-> n_m_pywidget_feed
  n_m__pywidget_runtime_write_check -.-> n_m_pywidget_net
  n_m_pywidget -.-> n_m_pywidget_errors
  n_m_pywidget -.-> n_m_pywidget_reading
  n_m_pywidget__wire -.-> n_m__pywidget_runtime_device
  n_m_pywidget__wire -.-> n_m__pywidget_runtime_runner
  n_m_pywidget__wire -.-> n_m_pywidget_errors
  n_m_pywidget__wire -.-> n_m_pywidget_reading
  n_m_pywidget_calendar -.-> n_m_pywidget__wire
  n_m_pywidget_clipboard -.-> n_m_pywidget__wire
  n_m_pywidget_clipboard -.-> n_m_pywidget_errors
  n_m_pywidget_context -.-> n_m_pywidget__wire
  n_m_pywidget_device -.-> n_m_pywidget_device_battery
  n_m_pywidget_device -.-> n_m_pywidget_device_info
  n_m_pywidget_device -.-> n_m_pywidget_device_location
  n_m_pywidget_device -.-> n_m_pywidget_device_pedometer
  n_m_pywidget_device_battery -.-> n_m_pywidget__wire
  n_m_pywidget_device_info -.-> n_m_pywidget__wire
  n_m_pywidget_device_location -.-> n_m_pywidget__wire
  n_m_pywidget_device_location -.-> n_m_pywidget_errors
  n_m_pywidget_device_location -.-> n_m_pywidget_reading
  n_m_pywidget_device_pedometer -.-> n_m_pywidget__wire
  n_m_pywidget_device_pedometer -.-> n_m_pywidget_errors
  n_m_pywidget_device_pedometer -.-> n_m_pywidget_reading
  n_m_pywidget_feed -.-> n_m__pywidget_runtime_replies
  n_m_pywidget_feed -.-> n_m__pywidget_runtime_runner
  n_m_pywidget_feed -.-> n_m_pywidget__wire
  n_m_pywidget_feed -.-> n_m_pywidget_errors
  n_m_pywidget_feed -.-> n_m_pywidget_net
  n_m_pywidget_files -.-> n_m_pywidget__wire
  n_m_pywidget_files -.-> n_m_pywidget_errors
  n_m_pywidget_http -.-> n_m__pywidget_runtime_device
  n_m_pywidget_http -.-> n_m_pywidget__wire
  n_m_pywidget_http -.-> n_m_pywidget_errors
  n_m_pywidget_http -.-> n_m_pywidget_feed
  n_m_pywidget_http -.-> n_m_pywidget_files
  n_m_pywidget_http -.-> n_m_pywidget_net
  n_m_pywidget_http -.-> n_m_pywidget_reading
  n_m_pywidget_keychain -.-> n_m_pywidget__wire
  n_m_pywidget_keychain -.-> n_m_pywidget_errors
  n_m_pywidget_live -.-> n_m_pywidget__wire
  n_m_pywidget_live -.-> n_m_pywidget_errors
  n_m_pywidget_match -.-> n_m_pywidget__wire
  n_m_pywidget_match -.-> n_m_pywidget_errors
  n_m_pywidget_net -.-> n_m__pywidget_runtime_device
  n_m_pywidget_net -.-> n_m__pywidget_runtime_replies
  n_m_pywidget_net -.-> n_m_pywidget__wire
  n_m_pywidget_net -.-> n_m_pywidget_errors
  n_m_pywidget_notifications -.-> n_m_pywidget__wire
  n_m_pywidget_notifications -.-> n_m_pywidget_errors
  n_m_pywidget_premade_v1 -.-> n_m_pywidget__wire
  n_m_pywidget_prompts -.-> n_m__pywidget_runtime_device
  n_m_pywidget_prompts -.-> n_m__pywidget_runtime_runner
  n_m_pywidget_prompts -.-> n_m_pywidget__wire
  n_m_pywidget_prompts -.-> n_m_pywidget_errors
  n_m_pywidget_shared -.-> n_m__pywidget_runtime_shared_standin
  n_m_pywidget_shared -.-> n_m_pywidget__wire
  n_m_pywidget_shared -.-> n_m_pywidget_errors
  n_m_pywidget_widgets -.-> n_m_pywidget__wire
  n_m_pywidget_widgets -.-> n_m_pywidget_errors</script>
{% endraw %}
<h3>The Python run, as a list</h3>
<ol class="hiw-list"><li><strong>1. Python starts once</strong> <span class="meta">(Shared/Bridge/pwbridge.h: pw_rt_start)</span><br>The first time the app needs Python, it starts the interpreter with the Python library packed inside the app, and keeps it running for as long as the app is open.</li><li><strong>2. The runtime gets ready</strong> <span class="meta">(App/Runtime/_pywidget_runtime/runner.py: bootstrap)</span><br>pywidget's own runner sets up the rules every run shares: where scripts may import from (the app's own packages first, then the ones a person added from Files), how printed text reaches the console, and how a run can be stopped. <span class="kind amber" title="anchor App/Runtime/_pywidget_runtime/runner.py bootstrap: was 5239050da736, now 1754b5185138">The code changed after this was last checked.</span></li><li><strong>3. The app asks for a run</strong> <span class="meta">(Shared/Bridge/PyBridge.swift: RunRequest)</span><br>A run request says what to run (a saved file or the editor's text), why it runs (the console, a widget, a shortcut or a preview), and how long it may take. <span class="kind amber" title="anchor Shared/Bridge/PyBridge.swift RunRequest: was 599bdd9a85ea, now 0e63194afc49">The code changed after this was last checked.</span></li><li><strong>4. Runs wait their turn</strong> <span class="meta">(Shared/Bridge/PyBridge.swift: scriptLoop)</span><br>One thread takes the requests in order. A run that waited longer than it was allowed to take ends as "busy" without starting. <span class="kind amber" title="anchor Shared/Bridge/PyBridge.swift scriptLoop: was 3994db6041c5, now 57bb360a768b">The code changed after this was last checked.</span></li><li><strong>5. Swift hands the run to Python</strong> <span class="meta">(Shared/Bridge/pwbridge.h: pw_rt_run)</span><br>The C layer passes the request to Python as text and waits for the run's summary. Swift never touches a Python object directly.</li><li><strong>6. The runner runs the script</strong> <span class="meta">(App/Runtime/_pywidget_runtime/runner.py: run)</span><br>The runner compiles the script, runs it, catches any error, waits for the threads the script started, and works out how the run ended: finished, stopped, or failed with an error. <span class="kind amber" title="anchor App/Runtime/_pywidget_runtime/runner.py run: was 8034bc293f1a, now ef201dec7906">The code changed after this was last checked.</span></li><li><strong>7. The script asks the phone for things</strong> <span class="meta">(Shared/Bridge/PyBridge.swift: DeviceCall)</span><br>When a script uses pywidget's modules (location, steps, files, the web, notifications, secrets), each call goes to the app's Swift code, which checks permission again and answers. A call to something the app does not offer, or with its details in the wrong form, gets an error back and nothing happens: no secret is saved and nothing goes out to the web. <span class="kind amber" title="anchor Shared/Bridge/PyBridge.swift DeviceCall: was 5f5d81d1b1cb, now 2a897c05f5f5">The code changed after this was last checked.</span></li><li><strong>8. A button's own numbers stay small</strong> <span class="meta">(Shared/Bridge/PyBridge.swift: WidgetActionRequest)</span><br>When a button runs code, the app can hand that code a few values the button carries. Every number among them has to stay within 2**53 - 1, which is 9007199254740991. Past that, the app and Python would no longer read the same number, so the app refuses the button's values with the same words Python uses, before any code runs. Those values may also be nested only so far: 31 levels, counting the values themselves as the first. The same limit holds in the code that builds the button, in the app and in Python, with the same words, so a button that is accepted is never one that is later turned away. <span class="kind amber" title="anchor Shared/Bridge/PyBridge.swift WidgetActionRequest: was 26fc52018147, now 9903bfe065bb">The code changed after this was last checked.</span></li><li><strong>9. Output comes back as records</strong> <span class="meta">(Shared/Bridge/PyBridge.swift: drain)</span><br>What the script prints, asks for, and draws is queued as numbered records. The app collects them in order and shows them in the console or saves the widget's drawing.</li><li><strong>10. The run ends</strong> <span class="meta">(App/Runtime/_pywidget_runtime/records.py: finish)</span><br>A last record always goes out, saying how the run ended and how long it took, so the app never waits on a run that is over. When a widget button's code, or the code that draws the widget, ends the script itself (`sys.exit`) or raises an error, that run ends as the script's error: the widget keeps its last drawing and its saved values. In the app the console shows the line that failed; a button tap that runs inside the widget has no console, so its row in the widget's Activity names the error and, where it has one, its line. A Stop, or the run's time-out, that lands in that code is not the script's error: the run ends as stopped, and a time-out reads "Took too long" in the widget's Activity. A button's code that returns after its own time-out is the script's error. <span class="kind amber" title="anchor App/Runtime/_pywidget_runtime/records.py finish: was add84a3b3230, now 8d7c7be3d09e">The code changed after this was last checked.</span></li><li><strong>The speed bench's interpreter</strong> <span class="meta">(Shared/PythonRuntime.swift: PythonRuntime)</span><br>An older, simpler way to start Python, used only by the app's start-up speed bench. A person's scripts never run through it. <span class="kind amber" title="anchor Shared/PythonRuntime.swift PythonRuntime: was 25d54c9469b8, now cb2ccacd8eb4">The code changed after this was last checked.</span></li><li><strong>The notifications test waits for the phone's notification service</strong> <span class="meta">(Tests/DeviceModulesSlice2Tests.swift: notificationCenterTakesRequestsOrSkip)</span><br>The test that schedules and cancels a notification through Python runs against the Simulator's real notification service, which can take a while to come up for the app. So before the script runs, the test hands the service a notification of its own, set a day away, and tries again every 2 seconds while the service answers "not ready", for up to 90 seconds; then it removes it. If the service never takes it, what the test does depends on where it started. On a Simulator that had never been asked about notifications for the app, a slow first answer is the Simulator's, so the test is skipped and the skip names the service's last answer. If notifications were already allowed, quietly or fully, before the test began, the same refusal is the app's own set-up failing, so the test fails and names that answer, rather than being skipped where a full run with every other test passing would hide it.</li><li><strong>Shared/PyBridge.h</strong> <span class="meta">(lets the Swift code call C; includes Python/Python.h, Bridge/pwbridge.h, mach/mach.h, sys/sysctl.h, unistd.h)</span></li><li><strong>_pywidget_runtime</strong> <span class="meta">(App/Runtime/_pywidget_runtime/__init__.py; no public functions or classes; imports _pywidget_runtime.device, _pywidget_runtime.limits, _pywidget_runtime.runner)</span></li><li><strong>_pywidget_runtime.ai_guard</strong> <span class="meta">(App/Runtime/_pywidget_runtime/ai_guard.py; defines PreviewRefused, install)</span></li><li><strong>_pywidget_runtime.app_manifest</strong> <span class="meta">(App/Runtime/_pywidget_runtime/app_manifest.py; defines ManifestError, Manifest, check_id, check_name, check_entry, check_icons_file, check, parse, resolve_entry, read, encode, write, is_part_name, is_key, key_of, is_host, is_identifier, is_path, check_actions, design_path, read_builder, Project, check2, check_project, parse_raw, read_project, encode_project, write_project, run_setup; imports _pywidget_runtime.limits, _pywidget_runtime.widget_action, _pywidget_runtime.widget_tree)</span></li><li><strong>_pywidget_runtime.bound</strong> <span class="meta">(App/Runtime/_pywidget_runtime/bound.py; defines DataError, problem, launcher_apps, kept_problem, check_context, settings_only, takes_state, names_state, takes_settings, takes_kept, takes_apps, Kept, service_store, reads, service_copy, placed_copy, settings_values, setup_defaults, declared_settings, declared_in, saved_in, follows_phone, phone_place, know_place, hold_place, setup_offers, city_only, with_place, give_settings, call_source, from_sample, in_state, typed_over, no_widget_words, draw_from_sources; imports _pywidget_runtime.app_manifest, pywidget.device.location, pywidget.errors, pywidget.feed)</span></li><li><strong>_pywidget_runtime.builder_run</strong> <span class="meta">(App/Runtime/_pywidget_runtime/builder_run.py; defines BuilderError, problem, recorded, compiled, linked, renamed, called, worked, blocks_only_problem, isolate, preview_source, previewed, Places; imports _pywidget_runtime.app_manifest, _pywidget_runtime.bound, _pywidget_runtime.data_test, _pywidget_runtime.records, _pywidget_runtime.widget_tree)</span></li><li><strong>_pywidget_runtime.data_test</strong> <span class="meta">(App/Runtime/_pywidget_runtime/data_test.py; defines problem, kind, report, run; imports _pywidget_runtime.app_manifest, _pywidget_runtime.bound, _pywidget_runtime.device, _pywidget_runtime.records, _pywidget_runtime.runner, pywidget._wire)</span></li><li><strong>_pywidget_runtime.device</strong> <span class="meta">(App/Runtime/_pywidget_runtime/device.py; defines effective_timeout, error_for, parse_reply, call_with, remaining_budget, call; imports _pywidget_runtime.bound, _pywidget_runtime.replies, _pywidget_runtime.runner, pywidget.errors, pywidget.feed)</span></li><li><strong>_pywidget_runtime.file_check</strong> <span class="meta">(App/Runtime/_pywidget_runtime/file_check.py; defines NoAnswer, problem, sum_of, checked, answer)</span></li><li><strong>_pywidget_runtime.lane</strong> <span class="meta">(App/Runtime/_pywidget_runtime/lane.py; defines import_message, send_message, allowed, LaneImportError, Refusal, lane_of, LaneError, scan_source, app_only, send_lane, uses_location, uses_location_json, check_project, premade_hits, premade_lanes, write_premade_lanes, LaneFinder, denied, never_resident, restore_guard, reset_step, compiled_stdlib_root, install_finder, containing_app, extension_config, mirror_entry, RunFileRefused; imports _pywidget_runtime.app_manifest)</span></li><li><strong>_pywidget_runtime.limits</strong> <span class="meta">(App/Runtime/_pywidget_runtime/limits.py; no public functions or classes)</span></li><li><strong>_pywidget_runtime.memory_files</strong> <span class="meta">(App/Runtime/_pywidget_runtime/memory_files.py; defines stat, lstat, fstat, access, open_, close, read, write, lseek, ftruncate, truncate, fsync, isatty, listdir, scandir, mkdir, rmdir, remove, unlink, rename, replace, chmod, fchmod, utime, chflags, readlink, getcwd, getcwdb, chdir, open_file, open_code, install, mount, unmount; imports _pywidget_runtime.lane)</span></li><li><strong>_pywidget_runtime.preview_guard</strong> <span class="meta">(App/Runtime/_pywidget_runtime/preview_guard.py; defines prepare)</span></li><li><strong>_pywidget_runtime.records</strong> <span class="meta">(App/Runtime/_pywidget_runtime/records.py; defines encode, outcome, error_summary, finish; imports _pywidget_runtime.limits, _pywidget_runtime.widget_tree)</span></li><li><strong>_pywidget_runtime.repl</strong> <span class="meta">(App/Runtime/_pywidget_runtime/repl.py; defines problem, forget, make_room, other_run, tell, begin, compiled, keep, show)</span></li><li><strong>_pywidget_runtime.replies</strong> <span class="meta">(App/Runtime/_pywidget_runtime/replies.py; defines begin, end, current, cut_short, cut_by, answered, failed, secret, device_call, sending, watch, absolute, clean, take, clean_address)</span></li><li><strong>_pywidget_runtime.runner</strong> <span class="meta">(App/Runtime/_pywidget_runtime/runner.py; defines bootstrap, packages, reset, hard_stop, run; imports _pywidget_runtime.app_manifest, _pywidget_runtime.builder_run, _pywidget_runtime.data_test, _pywidget_runtime.device, _pywidget_runtime.lane, _pywidget_runtime.limits, _pywidget_runtime.memory_files, _pywidget_runtime.records, _pywidget_runtime.repl, _pywidget_runtime.replies, _pywidget_runtime.systls, _pywidget_runtime.user_packages, _pywidget_runtime.widget_tree)</span></li><li><strong>_pywidget_runtime.shared_standin</strong> <span class="meta">(App/Runtime/_pywidget_runtime/shared_standin.py; defines from_environment, StandIn; imports pywidget._wire, pywidget.errors, pywidget.shared)</span></li><li><strong>_pywidget_runtime.systls</strong> <span class="meta">(App/Runtime/_pywidget_runtime/systls.py; defines budget_timeout, ProxyNotSupported, TargetNotSupported, BridgeSocket, patch_http_client, patch_urllib3, SystemTLSFinder, wanted, install, active; imports _pywidget_runtime.bound, _pywidget_runtime.device, _pywidget_runtime.replies, _pywidget_runtime.runner, pywidget.errors, pywidget.feed)</span></li><li><strong>_pywidget_runtime.user_packages</strong> <span class="meta">(App/Runtime/_pywidget_runtime/user_packages.py; defines site_dir, activate, call)</span></li><li><strong>_pywidget_runtime.widget_action</strong> <span class="meta">(App/Runtime/_pywidget_runtime/widget_action.py; defines ActionProblem, WidgetAction, read, from_value, file_problem, link_problem; imports _pywidget_runtime.widget_tree)</span></li><li><strong>_pywidget_runtime.widget_tree</strong> <span class="meta">(App/Runtime/_pywidget_runtime/widget_tree.py; defines TreeTooLarge, WidgetChoiceError, WidgetRequestError, ActionTimeout, ActionStateError, parse_date, args_too_deep, args_number_text, Action, widget_id_problem, action_name_problem, canonical_bytes, decode_action_args, parse_action, check_action_context, parse_request, request_options, request_parameter, parameter_problem, is_first_party, check_first_party_source, bind_key, find_widget, find_page, run_page_handler, build_page, build, run_handler, emit; imports _pywidget_runtime.bound, _pywidget_runtime.limits)</span></li><li><strong>_pywidget_runtime.write_check</strong> <span class="meta">(App/Runtime/_pywidget_runtime/write_check.py; defines note, note_json; imports _pywidget_runtime.app_manifest, _pywidget_runtime.lane, pywidget.feed, pywidget.net)</span></li><li><strong>pywidget</strong> <span class="meta">(App/Runtime/pywidget/__init__.py; no public functions or classes; imports pywidget.errors, pywidget.reading)</span></li><li><strong>pywidget._wire</strong> <span class="meta">(App/Runtime/pywidget/_wire.py; defines now_s, remaining, run_context, run_parameter, run_options, prompt_wait, call, number, flag, text, name, moment, span, bad, want_bool, want_int, want_float, want_str, want_choice, want_strs, want_time, local_time, want_object, want_reading, stream; imports _pywidget_runtime.device, _pywidget_runtime.runner, pywidget.errors, pywidget.reading)</span></li><li><strong>pywidget.calendar</strong> <span class="meta">(App/Runtime/pywidget/calendar.py; defines read, events, status, updated; imports pywidget._wire)</span></li><li><strong>pywidget.clipboard</strong> <span class="meta">(App/Runtime/pywidget/clipboard.py; defines has_text, has_url, has_image, detect, get_text, get_texts, set_text, change_count; imports pywidget._wire, pywidget.errors)</span></li><li><strong>pywidget.context</strong> <span class="meta">(App/Runtime/pywidget/context.py; no public functions or classes; imports pywidget._wire)</span></li><li><strong>pywidget.device</strong> <span class="meta">(App/Runtime/pywidget/device/__init__.py; no public functions or classes; imports pywidget.device.battery, pywidget.device.info, pywidget.device.location, pywidget.device.pedometer)</span></li><li><strong>pywidget.device.battery</strong> <span class="meta">(App/Runtime/pywidget/device/battery.py; defines read; imports pywidget._wire)</span></li><li><strong>pywidget.device.info</strong> <span class="meta">(App/Runtime/pywidget/device/info.py; defines read; imports pywidget._wire)</span></li><li><strong>pywidget.device.location</strong> <span class="meta">(App/Runtime/pywidget/device/location.py; defines Location, status, accuracy, request_permission, request_full_accuracy, last_known, sample, updates; imports pywidget._wire, pywidget.errors, pywidget.reading)</span></li><li><strong>pywidget.device.pedometer</strong> <span class="meta">(App/Runtime/pywidget/device/pedometer.py; defines PedometerData, available, status, request_permission, history, today, by_day, updates; imports pywidget._wire, pywidget.errors, pywidget.reading)</span></li><li><strong>pywidget.errors</strong> <span class="meta">(App/Runtime/pywidget/errors.py; defines PyWidgetError, PermissionDenied, PermissionNotDetermined, NotAvailableHere, LiveOnlyInWidget, Unsupported, DeviceLocked, BridgeTimeout, StateTooLarge, StateConflict, NotSignedIn, SharedTooLarge, TooManyPending, TooLarge, TooManyLive, Offline, NotInUse, CertificateRejected, TransportSecurityRefused, HTTPStatusError)</span></li><li><strong>pywidget.feed</strong> <span class="meta">(App/Runtime/pywidget/feed.py; defines Answer, get, on_terms, RecipeError, read_recipe, services_folder, recipes, recipe, refusal; imports _pywidget_runtime.replies, _pywidget_runtime.runner, pywidget._wire, pywidget.errors, pywidget.net)</span></li><li><strong>pywidget.files</strong> <span class="meta">(App/Runtime/pywidget/files.py; defines documents, shared, pick, bookmark, bookmarks, open_bookmark, forget; imports pywidget._wire, pywidget.errors)</span></li><li><strong>pywidget.http</strong> <span class="meta">(App/Runtime/pywidget/http.py; defines NetworkStatus, Response, get, post, get_json, status; imports _pywidget_runtime.device, pywidget._wire, pywidget.errors, pywidget.feed, pywidget.files, pywidget.net, pywidget.reading)</span></li><li><strong>pywidget.keychain</strong> <span class="meta">(App/Runtime/pywidget/keychain.py; defines Secret, set, get_bytes, get, exists, delete, names; imports pywidget._wire, pywidget.errors)</span></li><li><strong>pywidget.live</strong> <span class="meta">(App/Runtime/pywidget/live.py; defines not_here_text, view_problem, Island, island, state, encode_state, json_string, encode_content_state, Activity, start, update, end, active; imports pywidget._wire, pywidget.errors)</span></li><li><strong>pywidget.match</strong> <span class="meta">(App/Runtime/pywidget/match.py; defines Down, use, available, of, new_game, join, read, send_move, leave, shown_code, post_score, scores, in_state, button, play, status_words, GameCenter, my_turn, waiting, result, problem_words; imports pywidget._wire, pywidget.errors)</span></li><li><strong>pywidget.net</strong> <span class="meta">(App/Runtime/pywidget/net.py; defines Response, get, private_host, picture, drawn, image; imports _pywidget_runtime.device, _pywidget_runtime.replies, pywidget._wire, pywidget.errors)</span></li><li><strong>pywidget.notifications</strong> <span class="meta">(App/Runtime/pywidget/notifications.py; defines Notification, status, request_permission, schedule, pending, cancel, cancel_all, set_badge; imports pywidget._wire, pywidget.errors)</span></li><li><strong>pywidget.premade_lock_v1</strong> <span class="meta">(App/Runtime/pywidget/premade_lock_v1.py; defines save, remove)</span></li><li><strong>pywidget.premade_v1</strong> <span class="meta">(App/Runtime/pywidget/premade_v1.py; defines tok, ts, eyebrow, hero, unit, label, sym, stamp, bar, ring, circ, notice, clamp, clock, day_month, local_midnight, plural, hours_minutes, grapheme_ends, place_name, trim_end, local_zone, utc, aware, parse_time, Store, MemoryStore, run_context, timed_out, sensor_status, keep_reading, kept_reading, make, finish, view, open_store, install; imports pywidget._wire)</span></li><li><strong>pywidget.prompts</strong> <span class="meta">(App/Runtime/pywidget/prompts.py; defines available, alert, text, number, choose, pick, TextField, NumberField, ToggleField, ChoiceField, DateField, form, hud; imports _pywidget_runtime.device, _pywidget_runtime.runner, pywidget._wire, pywidget.errors)</span></li><li><strong>pywidget.reading</strong> <span class="meta">(App/Runtime/pywidget/reading.py; defines Reading)</span></li><li><strong>pywidget.shared</strong> <span class="meta">(App/Runtime/pywidget/shared.py; defines encode, Lost, FieldInfo, Box, Snapshot, read, public, share, watch, boxes, fields, change, day_of, canvas, dot, report, block; imports _pywidget_runtime.shared_standin, pywidget._wire, pywidget.errors)</span></li><li><strong>pywidget.widgets</strong> <span class="meta">(App/Runtime/pywidget/widgets.py; defines state, WidgetState; imports pywidget._wire, pywidget.errors)</span></li></ol>
<h2 id="script-to-home-screen">4. Script to Home Screen</h2>
<p>How a person's script becomes the widget they see. Python runs only in the app; the widget reads the result. In the App Store build the widget never starts Python: the switch that lets the widget run a script itself, for at most 4 seconds, is compiled only into test builds.</p>

<div class="wf-tools"><button type="button" class="btn wf-zoom" data-for="wf-script-to-home-screen" aria-pressed="false" hidden>Fit to width</button></div>
<div class="wf-chart" id="wf-script-to-home-screen" data-src="wf-src-script-to-home-screen"><p class="meta">Drawing the diagram...</p><noscript><p class="meta">The diagram is drawn by a script; the same facts are listed below.</p></noscript></div>
{% raw %}
<script type="text/plain" id="wf-src-script-to-home-screen">flowchart TD
  s1["1. The app starts a widget run<br/>App/Bridge/WidgetWriter.swift: WidgetWriter"]
  s2["2. Python runs the script<br/>Shared/Bridge/PyBridge.swift: PyBridge"]
  s1 --> s2
  s3["3. The script describes its widget<br/>App/Runtime/_pywidget_runtime/widget_tree.py: emit"]
  s2 --> s3
  s4["4. The app saves the description<br/>Shared/Bridge/RunResultSink.swift: RunResultSink"]
  s3 --> s4
  s5["5. The shared folder (group.app.pywidget)<br/>Shared/WidgetID.swift: WidgetFolder"]
  s4 --> s5
  s6["6. The widget reads it<br/>Widget/PyWidget.swift: TreeProvider"]
  s5 --> s6
  s7["7. The widget plans its timeline<br/>Shared/TreeTimeline.swift: TreeTimelinePlanner"]
  s6 --> s7
  s8["8. The widget draws it<br/>Shared/TreeView.swift: TreeEntryView"]
  s7 --> s8
  subgraph n_aside["Apart from these steps"]
    a1["The send says where the widget runs<br/>App/Runtime/_pywidget_runtime/lane.py: MESSAGES"]
    a2["The end-to-end check<br/>UITests/WidgetKitCheckTests.swift: testETokenOnTheHomeScreen"]
  end</script>
{% endraw %}
<h3>Script to Home Screen, as a list</h3>
<ol class="hiw-list"><li><strong>1. The app starts a widget run</strong> <span class="meta">(App/Bridge/WidgetWriter.swift: WidgetWriter)</span><br>When a person saves a script, when the app comes to the front, or when the Refresh shortcut runs, the app runs each placed widget's script once. <span class="kind amber" title="anchor App/Bridge/WidgetWriter.swift WidgetWriter: was 165616f952ed, now bb3faea8a795">The code changed after this was last checked.</span></li><li><strong>2. Python runs the script</strong> <span class="meta">(Shared/Bridge/PyBridge.swift: PyBridge)</span><br>The bridge starts the Python interpreter inside the app and hands it the script and which widget to draw. <span class="kind amber" title="anchor Shared/Bridge/PyBridge.swift PyBridge: was 75c417a315cb, now d5623a9cefe8">The code changed after this was last checked.</span></li><li><strong>3. The script describes its widget</strong> <span class="meta">(App/Runtime/_pywidget_runtime/widget_tree.py: emit)</span><br>When the script finishes, pywidget turns the widget it built into one description of the drawing: its text, shapes and colours for each size, and when to draw it again. <span class="kind amber" title="anchor App/Runtime/_pywidget_runtime/widget_tree.py emit: was bc879530c958, now 19e922783d15">The code changed after this was last checked.</span></li><li><strong>4. The app saves the description</strong> <span class="meta">(Shared/Bridge/RunResultSink.swift: RunResultSink)</span><br>The app checks the description, writes it as tree.json in the widget's own folder, unless a newer one is already there, and asks iOS to redraw that widget. A run of the app's own that writes no picture asks for a redraw only when it changes whether the widget is failing: the first failure after a good run or none, so the error card or the badge shows at once rather than when iOS next asks the widget on its own, and the first run out of a failure that draws nothing. The same failure again asks for nothing. <span class="kind amber" title="anchor Shared/Bridge/RunResultSink.swift RunResultSink: was 5b09eb69b6c7, now 51a036c30422">The code changed after this was last checked.</span></li><li><strong>5. The shared folder (group.app.pywidget)</strong> <span class="meta">(Shared/WidgetID.swift: WidgetFolder)</span><br>The one folder both the app and the widget may open. Each widget has its own folder inside it, named by its id. <span class="kind amber" title="anchor Shared/WidgetID.swift WidgetFolder: was f9ef193b3a5f, now a81ecb9b8e93">The code changed after this was last checked.</span></li><li><strong>6. The widget reads it</strong> <span class="meta">(Widget/PyWidget.swift: TreeProvider)</span><br>When iOS asks the widget for its timeline, it reads the chosen widget's tree.json; a locked Pro widget gets the Pro card instead. Only a premade waits for Apple's purchase answer: a person's own widget is never locked, so it is drawn without asking. <span class="kind amber" title="anchor Widget/PyWidget.swift TreeProvider: was 9983f9288830, now 24089556177c">The code changed after this was last checked.</span></li><li><strong>7. The widget plans its timeline</strong> <span class="meta">(Shared/TreeTimeline.swift: TreeTimelinePlanner)</span><br>It turns the description into the entries iOS will show over time, never asking for a refresh sooner than 15 minutes, and adds an entry that marks the data as old. <span class="kind amber" title="anchor Shared/TreeTimeline.swift TreeTimelinePlanner: was f046c570884c, now 0347ef55860a">The code changed after this was last checked.</span></li><li><strong>8. The widget draws it</strong> <span class="meta">(Shared/TreeView.swift: TreeEntryView)</span><br>Each entry is painted with SwiftUI, with a small badge in the corner when the last run failed or a clock when the data is stale. A widget that has never drawn well and whose newest run failed shows an error card instead of a blank space. On the Home Screen every size shows the widget's name, "Script error", the line it failed on and "Tap to open". A tap opens the file the error happened in at that line: the widget's own script, or another file of the same project the script imports, found by its whole path in the project, so an error in pkg/trip.py at line 40 opens pkg/trip.py there and never line 40 of the widget's own trip.py. If the project no longer holds that file, or the card is older than the widget's newest failure, the tap opens the widget's own script without moving the caret (T-5481, T-6692, T-6459). The path is read from the project's top folder, as the widget's files are sent, so a widget whose script sits in a folder of its project (scripts/trip.py) still finds the project's own helpers.py, and with both a helpers.py and a pkg/helpers.py in the project an error in pkg/helpers.py opens that one (T-6667). The Lock Screen sizes show less, because the Lock Screen is public: the circle shows only "Line 12", the one-line size "Error, line 12", and the rectangle "Script error", "Line 12" and "Tap to open", without the widget's name. The medium, large and extra large Home Screen sizes also name the kind of error and the file, and say since when the widget has been failing ("Failing since 8:48", or the date when it began on an earlier day); VoiceOver reads that line too, and at midnight the time turns into the date without waiting for the next refresh. No widget ever shows the error's message or traceback, which can carry the script's data; those stay in the widget's Activity screen. The large size also lists the four most recent failed runs, each with its time, a red mark, "Failed" and how long it took, and the extra large size puts that list beside the card; a script that could not start at all lists none. A widget whose saved description is from a newer PyWidget than the one installed shows an update card instead: "Update", "Needs a newer PyWidget" and "Tap to open" (on the Lock Screen the circle shows "Update", the rectangle "Update needed", "Needs a newer PyWidget" and "Tap to open", and the one-line size "Update PyWidget"). From the medium size up it also names the description's version against the app's and ends "Update in the App Store"; the large and extra large sizes add three numbered steps: open PyWidget, update from the App Store, and the widget draws again. A tap opens the widget in the app: a premade widget's page, or the script of a person's own widget. <span class="kind amber" title="anchor Shared/TreeView.swift TreeEntryView: was aa0f3ffd900d, now e4a25610578a">The code changed after this was last checked.</span></li><li><strong>The send says where the widget runs</strong> <span class="meta">(App/Runtime/_pywidget_runtime/lane.py: MESSAGES)</span><br>When a person sends a script to the Home Screen, the app reads its imports. A script that imports a module a widget can't use on its own (ssl, the pedometer, the keychain) is still sent, but its widget stays in PyWidget, which runs it, and the console says so in one line. For a script that imports ssl: &gt; The script was sent. This widget updates when PyWidget runs it, not on its own, because it imports ssl. In a build where a widget may run its own script, if such an import is only met when the widget runs, in the widget itself, the widget moves to PyWidget by itself and the run says the same sentence without its first part: "This widget updates when PyWidget runs it, not on its own, because it imports ssl." The line names the module as the script wrote it, so it points at the line a person can change. Maren chose these words on 6 December (T-5275). <span class="kind amber" title="anchor App/Runtime/_pywidget_runtime/lane.py MESSAGES: was 10320de34026, now 7be424b59042">The code changed after this was last checked.</span></li><li><strong>The end-to-end check</strong> <span class="meta">(UITests/WidgetKitCheckTests.swift: testETokenOnTheHomeScreen)</span><br>An automated test on the iPhone 17e Simulator follows this whole path with a code made up of random letters, new each time, so nothing left over from an earlier run can pass it. It opens the app, which runs a short script as a widget run under a widget name that is also new each time, a fixed word and then six letters drawn from those the code does not use: the script prints the code and describes a widget that shows it, and the app saves that as tree.json and asks iOS to redraw. The test checks that the app wrote the file and that the script printed the code. Then it goes back to the Home Screen, puts the app's widget there at the small size, and chooses that new widget name in the widget's own Edit Widget sheet, as a person would. It photographs the placed widget for up to a minute, and the phone's own text recognition must read the code off the widget's pixels. On 18 November it failed in four full runs on the test Mac with the text recognition reading the "Choose a widget" card. Then the widget was left with no widget chosen, and iOS can give a newly placed widget what an earlier one with the same settings showed, without asking the widget again; placing it before or after the redraw request made no difference. A widget name nobody has chosen before has no earlier picture, so iOS has to ask the widget, and the file is already there. After that change, the full run late on 18 November got as far as choosing the widget, and the widget then showed "No view for this size". The widget draws that line for any entry with no picture and no card: the stand-in view iOS asks for while it waits, the widget's own answer when it cannot read its file or the file's folder is gone, and a file that has no picture for that size. The line alone does not say which of those it was. Run on its own on the office Simulator on 19 November, the test passed, also right after the test that resets the app to its first launch. The next full run on the test Mac, on 19 November, failed the same way while the file was there. So in a test build the widget now also writes down each timeline it gives iOS: which widget, which size, what it found when it read the file, and whether it drew a picture or that line. When the test fails, its message starts with the widget's last three answers, then the file's size and the sizes it describes. The test Mac keeps only the first 200 characters of that message, so they tell a file the widget could not read apart from a widget iOS never asked. The first full run with that record, early on 20 November, found it empty: in the whole run the widget either finished no timeline at all or could not write the record, yet it showed that line. Run alone on the office Simulator, on the usual one and on a brand-new one, the widget answered within a second of the choice and the test passed. So the test build now also writes down each request as it arrives, before the widget answers it: a timeline begun, a picture for the Edit Widget sheet begun, and each stand-in view iOS asks for while it waits. A failing test now says how many timelines were begun and how many were answered, which tells a widget that was never asked apart from one that was asked and never answered. Since 23 November the record also says what each picture for the sheet was drawn from, as it does for a timeline, and it counts only the stand-in views iOS itself asks for, not the widget's own fallback. Two parts of iOS writing at the same moment can no longer lose each other's line. The full runs on the test Mac from 21 to 24 November still found the record empty, with not one request of any kind written down, while on the same Simulator a later check read a file the widget had written to the same shared folder, and another check, which was not among the run's failures, read its code off another widget. That points to the record going missing there rather than the drawing, but it is not proven: the test stops at its first failure, so on the test Mac its own widget was never photographed. The test now waits for the record's answer for up to three minutes, and if one comes it must be this run's file, drawn. If none comes, the photographs still decide, and a failure then starts with "no answer" and says whether the record file was there at all. The cards the widget shows instead of a drawing (not drawn yet, a script error, an update needed) print the widget's name, and before this change that name held the code, so one of them could have passed; the six letters added to the name each run are none of the code's, and the name has no P, which every code starts with, so the name can never hold the code, and none of those cards, the "No view for this size" line, or an earlier run's code can pass. The first full run on the test Mac with all of these changes, early on 26 November (job J-20261126-0202-xc-test, at 43f94d31), ran every test to the end, and this one was not among its failures: the code was read off the widget there. Which of the explanations above was the cause is still not proven. <span class="kind amber" title="anchor UITests/WidgetKitCheckTests.swift testETokenOnTheHomeScreen: was 5a626eccfcdc, now 99ba06a4cfe5">The code changed after this was last checked.</span></li></ol>
<h2 id="storage">5. Storage</h2>
<p>Where the app keeps things on the phone, and which code opens each place. Nothing here leaves the phone unless a person exports or shares it.</p>
<p class="meta">149 Swift files in App/, Shared/ and Widget/ open one of these places; arrow: the file opens it.</p>
<div class="wf-tools"><button type="button" class="btn wf-zoom" data-for="wf-storage" aria-pressed="false" hidden>Fit to width</button></div>
<div class="wf-chart" id="wf-storage" data-src="wf-src-storage"><p class="meta">Drawing the diagram...</p><noscript><p class="meta">The diagram is drawn by a script; the same facts are listed below.</p></noscript></div>
{% raw %}
<script type="text/plain" id="wf-src-storage">flowchart LR
  subgraph n_stores["Where the app keeps things"]
    n_st_The_shared_folder[("The shared folder (group.app.pywidget)")]
    n_st_Documents[("Documents")]
    n_st_Application_Support[("Application Support")]
    n_st_Caches[("Caches")]
    n_st_Settings[("Settings")]
    n_st_Keychain[("Keychain")]
  end
  subgraph n_top_App["App/"]
    n_sf_App_AIEdit_AIEditEntry_swift["AIEditEntry.swift"]
    n_sf_App_AIEdit_AIEditKey_swift["AIEditKey.swift"]
    n_sf_App_AIEdit_AIEditRegister_swift["AIEditRegister.swift"]
    n_sf_App_AIEdit_AIEditSaved_swift["AIEditSaved.swift"]
    n_sf_App_AIEdit_AIEditSession_swift["AIEditSession.swift"]
    n_sf_App_Bench_swift["Bench.swift"]
    n_sf_App_Bridge_BackgroundRefreshTask_swift["BackgroundRefreshTask.swift"]
    n_sf_App_Bridge_HoldProbeView_swift["HoldProbeView.swift"]
    n_sf_App_Bridge_WidgetHandlerRun_swift["WidgetHandlerRun.swift"]
    n_sf_App_Bridge_WidgetWriter_swift["WidgetWriter.swift"]
    n_sf_App_Builder_BuilderCanvasLayout_swift["BuilderCanvasLayout.swift"]
    n_sf_App_Builder_BuilderCanvasModel_swift["BuilderCanvasModel.swift"]
    n_sf_App_Builder_BuilderCodeDisplay_swift["BuilderCodeDisplay.swift"]
    n_sf_App_Builder_BuilderCodeFunction_swift["BuilderCodeFunction.swift"]
    n_sf_App_Builder_BuilderCopies_swift["BuilderCopies.swift"]
    n_sf_App_Builder_BuilderDataCards_swift["BuilderDataCards.swift"]
    n_sf_App_Builder_BuilderFunctionPlace_swift["BuilderFunctionPlace.swift"]
    n_sf_App_Builder_BuilderInvisible_swift["BuilderInvisible.swift"]
    n_sf_App_Builder_BuilderLeaving_swift["BuilderLeaving.swift"]
    n_sf_App_Builder_BuilderLinkedDesk_swift["BuilderLinkedDesk.swift"]
    n_sf_App_Builder_BuilderParts_swift["BuilderParts.swift"]
    n_sf_App_Builder_BuilderPreviewView_swift["BuilderPreviewView.swift"]
    n_sf_App_Builder_BuilderPythonLayerSettings_swift["BuilderPythonLayerSettings.swift"]
    n_sf_App_Builder_BuilderScreen_swift["BuilderScreen.swift"]
    n_sf_App_Builder_BuilderSetupPanel_swift["BuilderSetupPanel.swift"]
    n_sf_App_Builder_BuilderStage_swift["BuilderStage.swift"]
    n_sf_App_Builder_BuilderTopLine_swift["BuilderTopLine.swift"]
    n_sf_App_Builder_BuilderWholeRun_swift["BuilderWholeRun.swift"]
    n_sf_App_Builder_BuilderWidgetSizes_swift["BuilderWidgetSizes.swift"]
    n_sf_App_Device_CalendarCall_swift["CalendarCall.swift"]
    n_sf_App_Device_FilesCall_swift["FilesCall.swift"]
    n_sf_App_Device_GameCenterCall_swift["GameCenterCall.swift"]
    n_sf_App_Device_KeychainCall_swift["KeychainCall.swift"]
    n_sf_App_Device_LocationCall_swift["LocationCall.swift"]
    n_sf_App_Device_LocationOff_swift["LocationOff.swift"]
    n_sf_App_Device_NetPictureFetch_swift["NetPictureFetch.swift"]
    n_sf_App_Editor_ConsoleRunsLog_swift["ConsoleRunsLog.swift"]
    n_sf_App_Editor_CustomEditorTheme_swift["CustomEditorTheme.swift"]
    n_sf_App_Editor_EditorBench_swift["EditorBench.swift"]
    n_sf_App_Editor_EditorSettings_swift["EditorSettings.swift"]
    n_sf_App_Editor_EditorThemeChoice_swift["EditorThemeChoice.swift"]
    n_sf_App_Editor_EditorZoom_swift["EditorZoom.swift"]
    n_sf_App_Editor_LaneReadoutRequest_swift["LaneReadoutRequest.swift"]
    n_sf_App_Editor_LaneReadoutSeed_swift["LaneReadoutSeed.swift"]
    n_sf_App_Editor_LaunchProbe_swift["LaunchProbe.swift"]
    n_sf_App_Gallery_GalleryAdd_swift["GalleryAdd.swift"]
    n_sf_App_Gallery_GalleryGet_swift["GalleryGet.swift"]
    n_sf_App_Gallery_GalleryGetAll_swift["GalleryGetAll.swift"]
    n_sf_App_Gallery_GalleryLayoutsShelf_swift["GalleryLayoutsShelf.swift"]
    n_sf_App_Gallery_Showcase_GallerySwitch_swift["GallerySwitch.swift"]
    n_sf_App_Gallery_Showcase_ShowcaseViews_swift["ShowcaseViews.swift"]
    n_sf_App_History_ProjectHistory_swift["ProjectHistory.swift"]
    n_sf_App_Home_HomeHost_swift["HomeHost.swift"]
    n_sf_App_Home_HomeItemScreen_swift["HomeItemScreen.swift"]
    n_sf_App_Home_HomeList_swift["HomeList.swift"]
    n_sf_App_Home_HomeScripts_swift["HomeScripts.swift"]
    n_sf_App_Home_HomeSplit_swift["HomeSplit.swift"]
    n_sf_App_Home_HomeSplitModel_swift["HomeSplitModel.swift"]
    n_sf_App_Intents_RunScriptIntents_swift["RunScriptIntents.swift"]
    n_sf_App_Invisible_InvisibleScreenshotStore_swift["InvisibleScreenshotStore.swift"]
    n_sf_App_Invisible_InvisibleScreenshotView_swift["InvisibleScreenshotView.swift"]
    n_sf_App_Launcher_LauncherEditor_swift["LauncherEditor.swift"]
    n_sf_App_LauncherTapHandling_swift["LauncherTapHandling.swift"]
    n_sf_App_Layouts_HomeScreenLayoutStore_swift["HomeScreenLayoutStore.swift"]
    n_sf_App_Layouts_LayoutAddSheet_swift["LayoutAddSheet.swift"]
    n_sf_App_Layouts_LayoutEditorDebug_swift["LayoutEditorDebug.swift"]
    n_sf_App_Layouts_LayoutEditorModel_swift["LayoutEditorModel.swift"]
    n_sf_App_Layouts_LayoutTiledWell_swift["LayoutTiledWell.swift"]
    n_sf_App_Layouts_LayoutTilesSeed_swift["LayoutTilesSeed.swift"]
    n_sf_App_Layouts_LayoutsTab_swift["LayoutsTab.swift"]
    n_sf_App_Pages_SettingsPage_swift["SettingsPage.swift"]
    n_sf_App_Pictures_TreePictures_swift["TreePictures.swift"]
    n_sf_App_Projects_AppShell_swift["AppShell.swift"]
    n_sf_App_Projects_NeedsSetupStop_swift["NeedsSetupStop.swift"]
    n_sf_App_Projects_ProjectAsking_swift["ProjectAsking.swift"]
    n_sf_App_Projects_ProjectBinding_swift["ProjectBinding.swift"]
    n_sf_App_Projects_ProjectBrowser_swift["ProjectBrowser.swift"]
    n_sf_App_Projects_ProjectColors_swift["ProjectColors.swift"]
    n_sf_App_Projects_ProjectFolders_swift["ProjectFolders.swift"]
    n_sf_App_Projects_ProjectIndex_swift["ProjectIndex.swift"]
    n_sf_App_Projects_ProjectListFilter_swift["ProjectListFilter.swift"]
    n_sf_App_Projects_ProjectListing_swift["ProjectListing.swift"]
    n_sf_App_Projects_ProjectMove_swift["ProjectMove.swift"]
    n_sf_App_Projects_ProjectPutOnHome_swift["ProjectPutOnHome.swift"]
    n_sf_App_Projects_ProjectSetup_swift["ProjectSetup.swift"]
    n_sf_App_Projects_ProjectStore_swift["ProjectStore.swift"]
    n_sf_App_Projects_ProjectTransfer_swift["ProjectTransfer.swift"]
    n_sf_App_Projects_ProjectsView_swift["ProjectsView.swift"]
    n_sf_App_Projects_ShareByFile_swift["ShareByFile.swift"]
    n_sf_App_Projects_WidgetActionSetting_swift["WidgetActionSetting.swift"]
    n_sf_App_Projects_WidgetOwners_swift["WidgetOwners.swift"]
    n_sf_App_Projects_WidgetScriptSave_swift["WidgetScriptSave.swift"]
    n_sf_App_Projects_WidgetSetupFile_swift["WidgetSetupFile.swift"]
    n_sf_App_PyWidgetApp_swift["PyWidgetApp.swift"]
    n_sf_App_RatingFactsLedger_swift["RatingFactsLedger.swift"]
    n_sf_App_RatingPrompt_swift["RatingPrompt.swift"]
    n_sf_App_ReplBar_swift["ReplBar.swift"]
    n_sf_App_Report_TestReportSheet_swift["TestReportSheet.swift"]
    n_sf_App_SceneFile_swift["SceneFile.swift"]
    n_sf_App_Settings_AdvancedSettingsView_swift["AdvancedSettingsView.swift"]
    n_sf_App_Settings_DeveloperMode_swift["DeveloperMode.swift"]
    n_sf_App_Settings_MeasurementExport_swift["MeasurementExport.swift"]
    n_sf_App_Settings_PythonInBuilder_swift["PythonInBuilder.swift"]
    n_sf_App_SharedData_SharedSync_swift["SharedSync.swift"]
    n_sf_App_Store_MapOfferCheck_swift["MapOfferCheck.swift"]
    n_sf_App_Store_ProGrantReset_swift["ProGrantReset.swift"]
    n_sf_App_Store_ProStore_swift["ProStore.swift"]
    n_sf_App_WidgetActivityView_swift["WidgetActivityView.swift"]
    n_sf_App_WidgetInstallView_swift["WidgetInstallView.swift"]
    n_sf_App_WidgetTapRouting_swift["WidgetTapRouting.swift"]
  end
  subgraph n_top_Shared["Shared/"]
    n_sf_Shared_Bridge_CrashMarker_swift["CrashMarker.swift"]
    n_sf_Shared_Bridge_DeviceInfoCall_swift["DeviceInfoCall.swift"]
    n_sf_Shared_Bridge_LaneDevice_swift["LaneDevice.swift"]
    n_sf_Shared_Bridge_LaneNetPeak_swift["LaneNetPeak.swift"]
    n_sf_Shared_Bridge_PyBridge_swift["PyBridge.swift"]
    n_sf_Shared_Bridge_UnaskedGate_swift["UnaskedGate.swift"]
    n_sf_Shared_ButtonRoutes_swift["ButtonRoutes.swift"]
    n_sf_Shared_CalendarShared_swift["CalendarShared.swift"]
    n_sf_Shared_ExtensionFootprintNote_swift["ExtensionFootprintNote.swift"]
    n_sf_Shared_ExtensionLane_swift["ExtensionLane.swift"]
    n_sf_Shared_FontProbe_swift["FontProbe.swift"]
    n_sf_Shared_GameCenterShared_swift["GameCenterShared.swift"]
    n_sf_Shared_LaneRestBench_swift["LaneRestBench.swift"]
    n_sf_Shared_LauncherSlots_swift["LauncherSlots.swift"]
    n_sf_Shared_LocationWidgets_swift["LocationWidgets.swift"]
    n_sf_Shared_MapOffer_swift["MapOffer.swift"]
    n_sf_Shared_NetPictures_swift["NetPictures.swift"]
    n_sf_Shared_OwnLink_swift["OwnLink.swift"]
    n_sf_Shared_ProjectWidgetList_swift["ProjectWidgetList.swift"]
    n_sf_Shared_RefreshWidgetIntent_swift["RefreshWidgetIntent.swift"]
    n_sf_Shared_RunLog_RunLogRecorder_swift["RunLogRecorder.swift"]
    n_sf_Shared_SensorProbe_swift["SensorProbe.swift"]
    n_sf_Shared_SharedData_SharedCache_swift["SharedCache.swift"]
    n_sf_Shared_TapStages_swift["TapStages.swift"]
    n_sf_Shared_TesterPro_swift["TesterPro.swift"]
    n_sf_Shared_TiledGround_swift["TiledGround.swift"]
    n_sf_Shared_TreeInvisible_swift["TreeInvisible.swift"]
    n_sf_Shared_WidgetButtonIntent_swift["WidgetButtonIntent.swift"]
    n_sf_Shared_WidgetControlIntents_swift["WidgetControlIntents.swift"]
    n_sf_Shared_WidgetID_swift["WidgetID.swift"]
    n_sf_Shared_WidgetOptionRows_swift["WidgetOptionRows.swift"]
    n_sf_Shared_WidgetPlacement_swift["WidgetPlacement.swift"]
    n_sf_Shared_WidgetPython_swift["WidgetPython.swift"]
    n_sf_Shared_WidgetSettingsIntent_swift["WidgetSettingsIntent.swift"]
    n_sf_Shared_WidgetSetup_swift["WidgetSetup.swift"]
    n_sf_Shared_WidgetTilePlace_swift["WidgetTilePlace.swift"]
  end
  subgraph n_top_Widget["Widget/"]
    n_sf_Widget_DebugDrawRecord_swift["DebugDrawRecord.swift"]
    n_sf_Widget_PyWidget_swift["PyWidget.swift"]
    n_sf_Widget_PyWidgetControls_swift["PyWidgetControls.swift"]
  end
  n_sf_App_AIEdit_AIEditEntry_swift --> n_st_The_shared_folder
  n_sf_App_AIEdit_AIEditKey_swift --> n_st_Keychain
  n_sf_App_AIEdit_AIEditRegister_swift --> n_st_The_shared_folder
  n_sf_App_AIEdit_AIEditSaved_swift --> n_st_Application_Support
  n_sf_App_AIEdit_AIEditSession_swift --> n_st_The_shared_folder
  n_sf_App_AIEdit_AIEditSession_swift --> n_st_Settings
  n_sf_App_Bench_swift --> n_st_The_shared_folder
  n_sf_App_Bridge_BackgroundRefreshTask_swift --> n_st_The_shared_folder
  n_sf_App_Bridge_HoldProbeView_swift --> n_st_The_shared_folder
  n_sf_App_Bridge_HoldProbeView_swift --> n_st_Settings
  n_sf_App_Bridge_WidgetHandlerRun_swift --> n_st_The_shared_folder
  n_sf_App_Bridge_WidgetWriter_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderCanvasLayout_swift --> n_st_Settings
  n_sf_App_Builder_BuilderCanvasModel_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderCodeDisplay_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderCodeFunction_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderCopies_swift --> n_st_Application_Support
  n_sf_App_Builder_BuilderDataCards_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderFunctionPlace_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderInvisible_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderLeaving_swift --> n_st_Application_Support
  n_sf_App_Builder_BuilderLinkedDesk_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderParts_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderPreviewView_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderPythonLayerSettings_swift --> n_st_Settings
  n_sf_App_Builder_BuilderScreen_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderSetupPanel_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderStage_swift --> n_st_Settings
  n_sf_App_Builder_BuilderTopLine_swift --> n_st_Settings
  n_sf_App_Builder_BuilderWholeRun_swift --> n_st_The_shared_folder
  n_sf_App_Builder_BuilderWidgetSizes_swift --> n_st_The_shared_folder
  n_sf_App_Device_CalendarCall_swift --> n_st_The_shared_folder
  n_sf_App_Device_FilesCall_swift --> n_st_The_shared_folder
  n_sf_App_Device_FilesCall_swift --> n_st_Documents
  n_sf_App_Device_FilesCall_swift --> n_st_Application_Support
  n_sf_App_Device_GameCenterCall_swift --> n_st_The_shared_folder
  n_sf_App_Device_KeychainCall_swift --> n_st_Keychain
  n_sf_App_Device_LocationCall_swift --> n_st_The_shared_folder
  n_sf_App_Device_LocationCall_swift --> n_st_Application_Support
  n_sf_App_Device_LocationOff_swift --> n_st_The_shared_folder
  n_sf_App_Device_LocationOff_swift --> n_st_Application_Support
  n_sf_App_Device_NetPictureFetch_swift --> n_st_The_shared_folder
  n_sf_App_Editor_ConsoleRunsLog_swift --> n_st_The_shared_folder
  n_sf_App_Editor_CustomEditorTheme_swift --> n_st_Application_Support
  n_sf_App_Editor_EditorBench_swift --> n_st_Documents
  n_sf_App_Editor_EditorSettings_swift --> n_st_Settings
  n_sf_App_Editor_EditorThemeChoice_swift --> n_st_Settings
  n_sf_App_Editor_EditorZoom_swift --> n_st_Settings
  n_sf_App_Editor_LaneReadoutRequest_swift --> n_st_The_shared_folder
  n_sf_App_Editor_LaneReadoutSeed_swift --> n_st_The_shared_folder
  n_sf_App_Editor_LaunchProbe_swift --> n_st_Caches
  n_sf_App_Gallery_GalleryAdd_swift --> n_st_The_shared_folder
  n_sf_App_Gallery_GalleryGet_swift --> n_st_The_shared_folder
  n_sf_App_Gallery_GalleryGetAll_swift --> n_st_The_shared_folder
  n_sf_App_Gallery_GalleryLayoutsShelf_swift --> n_st_The_shared_folder
  n_sf_App_Gallery_Showcase_GallerySwitch_swift --> n_st_Settings
  n_sf_App_Gallery_Showcase_ShowcaseViews_swift --> n_st_Settings
  n_sf_App_History_ProjectHistory_swift --> n_st_Application_Support
  n_sf_App_Home_HomeHost_swift --> n_st_The_shared_folder
  n_sf_App_Home_HomeHost_swift --> n_st_Settings
  n_sf_App_Home_HomeItemScreen_swift --> n_st_The_shared_folder
  n_sf_App_Home_HomeList_swift --> n_st_Settings
  n_sf_App_Home_HomeScripts_swift --> n_st_Settings
  n_sf_App_Home_HomeSplit_swift --> n_st_The_shared_folder
  n_sf_App_Home_HomeSplitModel_swift --> n_st_The_shared_folder
  n_sf_App_Home_HomeSplitModel_swift --> n_st_Settings
  n_sf_App_Intents_RunScriptIntents_swift --> n_st_The_shared_folder
  n_sf_App_Invisible_InvisibleScreenshotStore_swift --> n_st_The_shared_folder
  n_sf_App_Invisible_InvisibleScreenshotView_swift --> n_st_The_shared_folder
  n_sf_App_Launcher_LauncherEditor_swift --> n_st_The_shared_folder
  n_sf_App_LauncherTapHandling_swift --> n_st_The_shared_folder
  n_sf_App_Layouts_HomeScreenLayoutStore_swift --> n_st_The_shared_folder
  n_sf_App_Layouts_HomeScreenLayoutStore_swift --> n_st_Application_Support
  n_sf_App_Layouts_LayoutAddSheet_swift --> n_st_The_shared_folder
  n_sf_App_Layouts_LayoutEditorDebug_swift --> n_st_The_shared_folder
  n_sf_App_Layouts_LayoutEditorModel_swift --> n_st_Settings
  n_sf_App_Layouts_LayoutTiledWell_swift --> n_st_The_shared_folder
  n_sf_App_Layouts_LayoutTilesSeed_swift --> n_st_The_shared_folder
  n_sf_App_Layouts_LayoutsTab_swift --> n_st_The_shared_folder
  n_sf_App_Pages_SettingsPage_swift --> n_st_The_shared_folder
  n_sf_App_Pictures_TreePictures_swift --> n_st_Caches
  n_sf_App_Projects_AppShell_swift --> n_st_Settings
  n_sf_App_Projects_NeedsSetupStop_swift --> n_st_The_shared_folder
  n_sf_App_Projects_ProjectAsking_swift --> n_st_The_shared_folder
  n_sf_App_Projects_ProjectBinding_swift --> n_st_The_shared_folder
  n_sf_App_Projects_ProjectBrowser_swift --> n_st_The_shared_folder
  n_sf_App_Projects_ProjectBrowser_swift --> n_st_Settings
  n_sf_App_Projects_ProjectColors_swift --> n_st_The_shared_folder
  n_sf_App_Projects_ProjectFolders_swift --> n_st_Application_Support
  n_sf_App_Projects_ProjectIndex_swift --> n_st_The_shared_folder
  n_sf_App_Projects_ProjectListFilter_swift --> n_st_Settings
  n_sf_App_Projects_ProjectListing_swift --> n_st_Caches
  n_sf_App_Projects_ProjectMove_swift --> n_st_The_shared_folder
  n_sf_App_Projects_ProjectMove_swift --> n_st_Application_Support
  n_sf_App_Projects_ProjectPutOnHome_swift --> n_st_The_shared_folder
  n_sf_App_Projects_ProjectSetup_swift --> n_st_The_shared_folder
  n_sf_App_Projects_ProjectStore_swift --> n_st_The_shared_folder
  n_sf_App_Projects_ProjectStore_swift --> n_st_Documents
  n_sf_App_Projects_ProjectStore_swift --> n_st_Application_Support
  n_sf_App_Projects_ProjectTransfer_swift --> n_st_Application_Support
  n_sf_App_Projects_ProjectsView_swift --> n_st_The_shared_folder
  n_sf_App_Projects_ProjectsView_swift --> n_st_Settings
  n_sf_App_Projects_ShareByFile_swift --> n_st_The_shared_folder
  n_sf_App_Projects_WidgetActionSetting_swift --> n_st_The_shared_folder
  n_sf_App_Projects_WidgetOwners_swift --> n_st_The_shared_folder
  n_sf_App_Projects_WidgetScriptSave_swift --> n_st_The_shared_folder
  n_sf_App_Projects_WidgetSetupFile_swift --> n_st_The_shared_folder
  n_sf_App_PyWidgetApp_swift --> n_st_The_shared_folder
  n_sf_App_PyWidgetApp_swift --> n_st_Settings
  n_sf_App_RatingFactsLedger_swift --> n_st_Settings
  n_sf_App_RatingPrompt_swift --> n_st_Settings
  n_sf_App_ReplBar_swift --> n_st_Settings
  n_sf_App_Report_TestReportSheet_swift --> n_st_The_shared_folder
  n_sf_App_Report_TestReportSheet_swift --> n_st_Settings
  n_sf_App_SceneFile_swift --> n_st_Settings
  n_sf_App_Settings_AdvancedSettingsView_swift --> n_st_Settings
  n_sf_App_Settings_DeveloperMode_swift --> n_st_The_shared_folder
  n_sf_App_Settings_DeveloperMode_swift --> n_st_Documents
  n_sf_App_Settings_DeveloperMode_swift --> n_st_Application_Support
  n_sf_App_Settings_DeveloperMode_swift --> n_st_Caches
  n_sf_App_Settings_DeveloperMode_swift --> n_st_Settings
  n_sf_App_Settings_DeveloperMode_swift --> n_st_Keychain
  n_sf_App_Settings_MeasurementExport_swift --> n_st_The_shared_folder
  n_sf_App_Settings_PythonInBuilder_swift --> n_st_Settings
  n_sf_App_SharedData_SharedSync_swift --> n_st_Settings
  n_sf_App_Store_MapOfferCheck_swift --> n_st_The_shared_folder
  n_sf_App_Store_ProGrantReset_swift --> n_st_Keychain
  n_sf_App_Store_ProStore_swift --> n_st_Settings
  n_sf_App_WidgetActivityView_swift --> n_st_The_shared_folder
  n_sf_App_WidgetInstallView_swift --> n_st_The_shared_folder
  n_sf_App_WidgetTapRouting_swift --> n_st_The_shared_folder
  n_sf_Shared_Bridge_CrashMarker_swift --> n_st_Caches
  n_sf_Shared_Bridge_DeviceInfoCall_swift --> n_st_The_shared_folder
  n_sf_Shared_Bridge_LaneDevice_swift --> n_st_The_shared_folder
  n_sf_Shared_Bridge_LaneNetPeak_swift --> n_st_The_shared_folder
  n_sf_Shared_Bridge_PyBridge_swift --> n_st_The_shared_folder
  n_sf_Shared_Bridge_PyBridge_swift --> n_st_Documents
  n_sf_Shared_Bridge_PyBridge_swift --> n_st_Application_Support
  n_sf_Shared_Bridge_PyBridge_swift --> n_st_Settings
  n_sf_Shared_Bridge_UnaskedGate_swift --> n_st_Settings
  n_sf_Shared_ButtonRoutes_swift --> n_st_The_shared_folder
  n_sf_Shared_CalendarShared_swift --> n_st_The_shared_folder
  n_sf_Shared_ExtensionFootprintNote_swift --> n_st_The_shared_folder
  n_sf_Shared_ExtensionLane_swift --> n_st_The_shared_folder
  n_sf_Shared_FontProbe_swift --> n_st_The_shared_folder
  n_sf_Shared_GameCenterShared_swift --> n_st_The_shared_folder
  n_sf_Shared_LaneRestBench_swift --> n_st_The_shared_folder
  n_sf_Shared_LauncherSlots_swift --> n_st_The_shared_folder
  n_sf_Shared_LocationWidgets_swift --> n_st_The_shared_folder
  n_sf_Shared_MapOffer_swift --> n_st_The_shared_folder
  n_sf_Shared_NetPictures_swift --> n_st_The_shared_folder
  n_sf_Shared_OwnLink_swift --> n_st_The_shared_folder
  n_sf_Shared_ProjectWidgetList_swift --> n_st_The_shared_folder
  n_sf_Shared_RefreshWidgetIntent_swift --> n_st_The_shared_folder
  n_sf_Shared_RunLog_RunLogRecorder_swift --> n_st_The_shared_folder
  n_sf_Shared_SensorProbe_swift --> n_st_The_shared_folder
  n_sf_Shared_SharedData_SharedCache_swift --> n_st_The_shared_folder
  n_sf_Shared_TapStages_swift --> n_st_The_shared_folder
  n_sf_Shared_TesterPro_swift --> n_st_Settings
  n_sf_Shared_TiledGround_swift --> n_st_The_shared_folder
  n_sf_Shared_TreeInvisible_swift --> n_st_The_shared_folder
  n_sf_Shared_WidgetButtonIntent_swift --> n_st_The_shared_folder
  n_sf_Shared_WidgetControlIntents_swift --> n_st_The_shared_folder
  n_sf_Shared_WidgetID_swift --> n_st_The_shared_folder
  n_sf_Shared_WidgetOptionRows_swift --> n_st_The_shared_folder
  n_sf_Shared_WidgetPlacement_swift --> n_st_The_shared_folder
  n_sf_Shared_WidgetPython_swift --> n_st_The_shared_folder
  n_sf_Shared_WidgetSettingsIntent_swift --> n_st_The_shared_folder
  n_sf_Shared_WidgetSetup_swift --> n_st_The_shared_folder
  n_sf_Shared_WidgetTilePlace_swift --> n_st_The_shared_folder
  n_sf_Widget_DebugDrawRecord_swift --> n_st_The_shared_folder
  n_sf_Widget_PyWidget_swift --> n_st_The_shared_folder
  n_sf_Widget_PyWidgetControls_swift --> n_st_The_shared_folder</script>
{% endraw %}
<h3>Storage, as a list</h3>
<ol class="hiw-list"><li><strong>The shared folder</strong> <span class="meta">(opened in 110 files: App/AIEdit/AIEditEntry.swift, App/AIEdit/AIEditRegister.swift, App/AIEdit/AIEditSession.swift, App/Bench.swift, App/Bridge/BackgroundRefreshTask.swift, App/Bridge/HoldProbeView.swift, App/Bridge/WidgetHandlerRun.swift, App/Bridge/WidgetWriter.swift, App/Builder/BuilderCanvasModel.swift, App/Builder/BuilderCodeDisplay.swift, App/Builder/BuilderCodeFunction.swift, App/Builder/BuilderDataCards.swift, App/Builder/BuilderFunctionPlace.swift, App/Builder/BuilderInvisible.swift, App/Builder/BuilderLinkedDesk.swift, App/Builder/BuilderParts.swift, App/Builder/BuilderPreviewView.swift, App/Builder/BuilderScreen.swift, App/Builder/BuilderSetupPanel.swift, App/Builder/BuilderWholeRun.swift, App/Builder/BuilderWidgetSizes.swift, App/Device/CalendarCall.swift, App/Device/FilesCall.swift, App/Device/GameCenterCall.swift, App/Device/LocationCall.swift, App/Device/LocationOff.swift, App/Device/NetPictureFetch.swift, App/Editor/ConsoleRunsLog.swift, App/Editor/LaneReadoutRequest.swift, App/Editor/LaneReadoutSeed.swift, App/Gallery/GalleryAdd.swift, App/Gallery/GalleryGet.swift, App/Gallery/GalleryGetAll.swift, App/Gallery/GalleryLayoutsShelf.swift, App/Home/HomeHost.swift, App/Home/HomeItemScreen.swift, App/Home/HomeSplit.swift, App/Home/HomeSplitModel.swift, App/Intents/RunScriptIntents.swift, App/Invisible/InvisibleScreenshotStore.swift, App/Invisible/InvisibleScreenshotView.swift, App/Launcher/LauncherEditor.swift, App/LauncherTapHandling.swift, App/Layouts/HomeScreenLayoutStore.swift, App/Layouts/LayoutAddSheet.swift, App/Layouts/LayoutEditorDebug.swift, App/Layouts/LayoutTiledWell.swift, App/Layouts/LayoutTilesSeed.swift, App/Layouts/LayoutsTab.swift, App/Pages/SettingsPage.swift, App/Projects/NeedsSetupStop.swift, App/Projects/ProjectAsking.swift, App/Projects/ProjectBinding.swift, App/Projects/ProjectBrowser.swift, App/Projects/ProjectColors.swift, App/Projects/ProjectIndex.swift, App/Projects/ProjectMove.swift, App/Projects/ProjectPutOnHome.swift, App/Projects/ProjectSetup.swift, App/Projects/ProjectStore.swift, App/Projects/ProjectsView.swift, App/Projects/ShareByFile.swift, App/Projects/WidgetActionSetting.swift, App/Projects/WidgetOwners.swift, App/Projects/WidgetScriptSave.swift, App/Projects/WidgetSetupFile.swift, App/PyWidgetApp.swift, App/Report/TestReportSheet.swift, App/Settings/DeveloperMode.swift, App/Settings/MeasurementExport.swift, App/Store/MapOfferCheck.swift, App/WidgetActivityView.swift, App/WidgetInstallView.swift, App/WidgetTapRouting.swift, Shared/Bridge/DeviceInfoCall.swift, Shared/Bridge/LaneDevice.swift, Shared/Bridge/LaneNetPeak.swift, Shared/Bridge/PyBridge.swift, Shared/ButtonRoutes.swift, Shared/CalendarShared.swift, Shared/ExtensionFootprintNote.swift, Shared/ExtensionLane.swift, Shared/FontProbe.swift, Shared/GameCenterShared.swift, Shared/LaneRestBench.swift, Shared/LauncherSlots.swift, Shared/LocationWidgets.swift, Shared/MapOffer.swift, Shared/NetPictures.swift, Shared/OwnLink.swift, Shared/ProjectWidgetList.swift, Shared/RefreshWidgetIntent.swift, Shared/RunLog/RunLogRecorder.swift, Shared/SensorProbe.swift, Shared/SharedData/SharedCache.swift, Shared/TapStages.swift, Shared/TiledGround.swift, Shared/TreeInvisible.swift, Shared/WidgetButtonIntent.swift, Shared/WidgetControlIntents.swift, Shared/WidgetID.swift, Shared/WidgetOptionRows.swift, Shared/WidgetPlacement.swift, Shared/WidgetPython.swift, Shared/WidgetSettingsIntent.swift, Shared/WidgetSetup.swift, Shared/WidgetTilePlace.swift, Widget/DebugDrawRecord.swift, Widget/PyWidget.swift, Widget/PyWidgetControls.swift; file names written beside it: .blocks.json, .t4281-lane-seed-keys.json, .v1.json, Library/Caches/tap-stages.jsonl, app-opens.json, app-opens.new.json, app-store-country.json, before.json, bench.jsonl, calendar.json, catalog.json, current.damaged.json, current.damaged.told.json, current.json, device/location.json, extension-footprint-ids.json, extension-footprint.json, gamecenter.json, guide-page.json, index.json, lane-bench.jsonl, lane-net-peak.jsonl, lane-rest.jsonl, launcher/slots.json, layout.json, location-off.json, location-widgets.json, log.txt, manifest.json, missing.json, move-2.json, net-pictures.json, open-link-taken.json, open-link.json, parameter.json, premade.json, probe-log.txt, probe-result.json, project.json, projects.json, pywidget.json, pywidget/bookmarks.plist, pywidget/device/location.json, render-fault.json, routes-last.json, routes.jsonl, screen.json, seed-note.txt, send-marks-broken.json, send-marks.json, sensors.jsonl, setup-fields.json, stations.json, tap-refused.json, tap-timing.jsonl, tiles.json, today.json, tree.json, uitest-edit-widget.json, widget-projects.json, widget-python.json, widget-sizes.json)</span><br>The one folder both the app and the widget may open. It holds a folder per placed widget with its saved drawing (tree.json), the scripts' own shared data, the launcher's slots, and the run log. Scripts in the app can write here, so the widget never takes its Pro answer from this folder. The ready-made widgets' files here keep their settings and never a location fix: the Distance widget's file holds the saved places and units, not where the phone was. Test builds 0.1 (6) and 0.1 (7) kept the last position in that file; the app removes it each time it starts, whether or not Location access is on, and leaves the rest of the file as it is. A widget's saved state (state.json) is checked before it is written. A state the app cannot write back, such as a number too large for the phone to hold, is refused and the last saved state stands; a saved file holding one is left as it is and the widget's script does not run. Neither makes the app or the widget crash. <span class="kind amber" title="anchor Shared/WidgetID.swift WidgetFolder: was f9ef193b3a5f, now a81ecb9b8e93">The code changed after this was last checked.</span></li><li><strong>Documents</strong> <span class="meta">(opened in 5 files: App/Device/FilesCall.swift, App/Editor/EditorBench.swift, App/Projects/ProjectStore.swift, App/Settings/DeveloperMode.swift, Shared/Bridge/PyBridge.swift; file names written beside it: .blocks.json, editor-bench.json, pywidget/bookmarks.plist)</span><br>The person's projects and their Python files, in a folder called Scripts. This is the folder the Files app can see. <span class="kind amber" title="anchor App/Projects/ProjectStore.swift ProjectStore: was 8d066acfd3d3, now 29a4d63e8248">The code changed after this was last checked.</span></li><li><strong>Application Support</strong> <span class="meta">(opened in 15 files: App/AIEdit/AIEditSaved.swift, App/Builder/BuilderCopies.swift, App/Builder/BuilderLeaving.swift, App/Device/FilesCall.swift, App/Device/LocationCall.swift, App/Device/LocationOff.swift, App/Editor/CustomEditorTheme.swift, App/History/ProjectHistory.swift, App/Layouts/HomeScreenLayoutStore.swift, App/Projects/ProjectFolders.swift, App/Projects/ProjectMove.swift, App/Projects/ProjectStore.swift, App/Projects/ProjectTransfer.swift, App/Settings/DeveloperMode.swift, Shared/Bridge/PyBridge.swift; file names written beside it: .blocks.json, .v1.json, app-opens.json, app-opens.new.json, before.json, came.json, component.json, current.damaged.json, current.damaged.told.json, current.json, device/location.json, editor-themes.unreadable.json, folders.json, guide-page.json, index.json, layout.json, location-off.json, move-2.json, off-note.txt, pywidget/bookmarks.plist, pywidget/device/location.json, pywidget/editor-themes.json, today.json)</span><br>Small private files only the app reads: the bookmarks to files a person picked in the Files app, and the last known location a script asked for, deleted when the permission is withdrawn. The Python packages a person added from Files live here too, in pywidget/packages, apart from their projects. <span class="kind amber" title="anchor App/Device/FilesCall.swift SystemFiles: was 221c0addeb1b, now 40754f5204e0">The code changed after this was last checked.</span></li><li><strong>Caches</strong> <span class="meta">(opened in 5 files: App/Editor/LaunchProbe.swift, App/Pictures/TreePictures.swift, App/Projects/ProjectListing.swift, App/Settings/DeveloperMode.swift, Shared/Bridge/CrashMarker.swift; file names written beside it: .sample.json, faulthandler.txt, launch-probe.json, pywidget.json, run.marker, tree.json)</span><br>A marker for the run in progress and Python's crash text. If the app is killed during a run, the next launch finds the marker and records the run that was cut short. <span class="kind amber" title="anchor Shared/Bridge/CrashMarker.swift CrashMarker: was 87078206f562, now 2d61a9cbaeb3">The code changed after this was last checked.</span></li><li><strong>Settings</strong> <span class="meta">(opened in 34 files: App/AIEdit/AIEditSession.swift, App/Bridge/HoldProbeView.swift, App/Builder/BuilderCanvasLayout.swift, App/Builder/BuilderPythonLayerSettings.swift, App/Builder/BuilderStage.swift, App/Builder/BuilderTopLine.swift, App/Editor/EditorSettings.swift, App/Editor/EditorThemeChoice.swift, App/Editor/EditorZoom.swift, App/Gallery/Showcase/GallerySwitch.swift, App/Gallery/Showcase/ShowcaseViews.swift, App/Home/HomeHost.swift, App/Home/HomeList.swift, App/Home/HomeScripts.swift, App/Home/HomeSplitModel.swift, App/Layouts/LayoutEditorModel.swift, App/Projects/AppShell.swift, App/Projects/ProjectBrowser.swift, App/Projects/ProjectListFilter.swift, App/Projects/ProjectsView.swift, App/PyWidgetApp.swift, App/RatingFactsLedger.swift, App/RatingPrompt.swift, App/ReplBar.swift, App/Report/TestReportSheet.swift, App/SceneFile.swift, App/Settings/AdvancedSettingsView.swift, App/Settings/DeveloperMode.swift, App/Settings/PythonInBuilder.swift, App/SharedData/SharedSync.swift, App/Store/ProStore.swift, Shared/Bridge/PyBridge.swift, Shared/Bridge/UnaskedGate.swift, Shared/TesterPro.swift)</span><br>Small preferences: the editor theme, a note about text saved on leaving the app, and the facts used to decide when to ask for a rating. In test builds only, the tester's Pro switch sits in the shared folder's settings so the widget can read it. <span class="kind amber" title="anchor App/Editor/EditorThemeChoice.swift EditorThemeStore: was 2267f26a6e46, now 5ce17572ad1f">The code changed after this was last checked.</span></li><li><strong>Keychain</strong> <span class="meta">(opened in 4 files: App/AIEdit/AIEditKey.swift, App/Device/KeychainCall.swift, App/Settings/DeveloperMode.swift, App/Store/ProGrantReset.swift)</span><br>Secrets a person's scripts save through pywidget.keychain, each script in its own space. They stay on this device, are never synced to iCloud, and are limited to 16 KB each. Deleting a project in the app deletes the ones saved by the widgets its pywidget.json lists; the ones scripts share stay.</li></ol>
<h2 id="extension">6. The extension</h2>
<p>The widget is a separate small program that iOS starts on its own to draw the Home Screen widgets. It is built from the code in Shared/ (the same files the app is built from) and its own Widget/ folder. There is one such program and one kind of widget, whatever the widget shows; until 25 December 2026 (T-12879) a second one existed only for widgets that use the person's location. Below the diagram are the things the widget may not do.</p>

<div class="wf-tools"><button type="button" class="btn wf-zoom" data-for="wf-extension" aria-pressed="false" hidden>Fit to width</button></div>
<div class="wf-chart" id="wf-extension" data-src="wf-src-extension"><p class="meta">Drawing the diagram...</p><noscript><p class="meta">The diagram is drawn by a script; the same facts are listed below.</p></noscript></div>
{% raw %}
<script type="text/plain" id="wf-src-extension">flowchart LR
  subgraph x_app["In the app only"]
    n_x_appApp["App"]
    n_x_appCore_Sources_PyWidgetCore_ProjectManifestReader_swift["Core/Sources/PyWidgetCore/ProjectManifestReader.swift"]
    n_x_appCore_Sources_PyWidgetCore_ProjectManifestFormat2_swift["Core/Sources/PyWidgetCore/ProjectManifestFormat2.swift"]
    n_x_appCore_Sources_PyWidgetCore_BuilderDesignReader_swift["Core/Sources/PyWidgetCore/BuilderDesignReader.swift"]
    n_x_appCore_Sources_PyWidgetCore_BuilderTapSteps_swift["Core/Sources/PyWidgetCore/BuilderTapSteps.swift"]
    n_x_appCore_Sources_PyWidgetCore_IconSetReader_swift["Core/Sources/PyWidgetCore/IconSetReader.swift"]
    n_x_appCore_Sources_PyWidgetCore_IconDrawing_swift["Core/Sources/PyWidgetCore/IconDrawing.swift"]
    n_x_appApp_Runtime["App/Runtime"]
    n_x_appPrivacy_App_PrivacyInfo_xcprivacy["Privacy/App/PrivacyInfo.xcprivacy"]
    n_x_app___docs_design_viewtree_schema_json["../docs/design/viewtree.schema.json"]
    n_x_app___packages_native_names_tsv["../packages/native-names.tsv"]
    n_x_appData_cities_tsv["Data/cities.tsv"]
    n_x_appAcknowledgements_Acknowledgements_json["Acknowledgements/Acknowledgements.json"]
    n_x_appAcknowledgements_Acknowledgements_txt["Acknowledgements/Acknowledgements.txt"]
    n_x_appPreviewSandbox_Protocol["PreviewSandbox/Protocol"]
    n_x_appPreviewSandbox_PyWidget_appexpt["PreviewSandbox/PyWidget.appexpt"]
  end
  subgraph x_both["Built into both"]
    n_x_bothShared["Shared/<br/>103 code files"]
    n_x_bothShared_Animation["Shared/Animation/<br/>16 code files"]
    n_x_bothShared_Bridge["Shared/Bridge/<br/>21 code files"]
    n_x_bothShared_RunLog["Shared/RunLog/<br/>8 code files"]
    n_x_bothShared_SharedData["Shared/SharedData/<br/>6 code files"]
    n_x_bothShared_Theme["Shared/Theme/<br/>7 code files"]
    n_x_bothFonts_PatrickHand_Regular_ttf["Fonts/PatrickHand-Regular.ttf"]
    n_x_bothFonts_Oswald_Variable_ttf["Fonts/Oswald-Variable.ttf"]
  end
  subgraph x_ext["In the widget only"]
    n_x_extWidget["Widget"]
    n_x_extApp_Pages_PremadeSettings_swift["App/Pages/PremadeSettings.swift"]
    n_x_extApp_Pages_PremadeSamples_swift["App/Pages/PremadeSamples.swift"]
    n_x_extApp_CitySearch_swift["App/CitySearch.swift"]
    n_x_extApp_Layouts_HomeScreenGridTable_swift["App/Layouts/HomeScreenGridTable.swift"]
    n_x_extPrivacy_Widget_PrivacyInfo_xcprivacy["Privacy/Widget/PrivacyInfo.xcprivacy"]
    n_x_ext___widgets_premade_first_renders["../widgets/premade/first-renders"]
  end
  x_app --- x_both --- x_ext
  subgraph x_rules["What the widget may not do"]
    r1["No Python in the App Store build"]
    r2["A test build's widget run stays short"]
    r3["A widget moved to the app for its size is not marked as an error"]
    r4["One slow run does not move a widget"]
    r5["Which place a widget starts in, and why"]
    r6["A person's script is read when it is sent"]
    r7["Pro is asked of the App Store, not of the shared folder"]
    r8["The widget only reads the saved drawing"]
    r9["A refresh tap starts the app in the background"]
    r10["A widget run that never started is not left looking fine"]
    r11["When a widget's script runs again"]
    r12["Only a test build's widget can ask the phone where you are"]
    r13["The app writes down which widgets use your location"]
    r14["A widget that uses your location gets one position before its script runs"]
    r15["A test build's widget registers the probe font where it draws"]
  end
  x_ext --- x_rules</script>
{% endraw %}
<h3>The extension, as a list</h3>
<ol class="hiw-list"><li><strong>App</strong> <span class="meta">(in the app only)</span></li><li><strong>Core/Sources/PyWidgetCore/ProjectManifestReader.swift</strong> <span class="meta">(in the app only)</span></li><li><strong>Core/Sources/PyWidgetCore/ProjectManifestFormat2.swift</strong> <span class="meta">(in the app only)</span></li><li><strong>Core/Sources/PyWidgetCore/BuilderDesignReader.swift</strong> <span class="meta">(in the app only)</span></li><li><strong>Core/Sources/PyWidgetCore/BuilderTapSteps.swift</strong> <span class="meta">(in the app only)</span></li><li><strong>Core/Sources/PyWidgetCore/IconSetReader.swift</strong> <span class="meta">(in the app only)</span></li><li><strong>Core/Sources/PyWidgetCore/IconDrawing.swift</strong> <span class="meta">(in the app only)</span></li><li><strong>App/Runtime</strong> <span class="meta">(in the app only)</span></li><li><strong>Privacy/App/PrivacyInfo.xcprivacy</strong> <span class="meta">(in the app only)</span></li><li><strong>../docs/design/viewtree.schema.json</strong> <span class="meta">(in the app only)</span></li><li><strong>../packages/native-names.tsv</strong> <span class="meta">(in the app only)</span></li><li><strong>Data/cities.tsv</strong> <span class="meta">(in the app only)</span></li><li><strong>Acknowledgements/Acknowledgements.json</strong> <span class="meta">(in the app only)</span></li><li><strong>Acknowledgements/Acknowledgements.txt</strong> <span class="meta">(in the app only)</span></li><li><strong>PreviewSandbox/Protocol</strong> <span class="meta">(in the app only)</span></li><li><strong>PreviewSandbox/PyWidget.appexpt</strong> <span class="meta">(in the app only)</span></li><li><strong>Shared/</strong> <span class="meta">(built into both: AgeLine.swift, ButtonRoutes.swift, CalendarShared.swift, ChooseCardView.swift, DisplayFont.swift, DrawRecordLines.swift, ExtensionFootprintNote.swift, ExtensionLane.swift, FirstDrawCardView.swift, FirstRender.swift, FontProbe.swift, FunctionPlace.swift, GameCenterShared.swift, GatePremade.swift, LaneGuard.swift, LaneRerunRule.swift, LaneRestBench.swift, LauncherGridView.swift, LauncherHue.swift, LauncherPicks.swift, LauncherPremade.swift, LauncherPremadeSlots.swift, LauncherSlots.swift, LocationWidgets.swift, MapOffer.swift, NeedsSetup.swift, NetFetch.swift, NetPictures.swift, OpenAmperIntent.swift, OwnLink.swift, PlaceCleared.swift, Premades.swift, ProCardView.swift, ProEntitlement.swift, ProFlags.swift, ProcessKind.swift, ProjectWidgetList.swift, PyBridge.h, PythonRuntime.swift, RefreshAsks.swift, RefreshBatch.swift, RefreshOutcomeRule.swift, RefreshSchedule.swift, RefreshTapRule.swift, RefreshWidgetIntent.swift, RefreshWidgetsIntent.swift, SensorProbe.swift, SentStale.swift, ServiceRecipe.swift, StaleEntryPlan.swift, StateCardView.swift, StateLinkRoute.swift, StudyLayers.swift, TapReloadMark.swift, TapStages.swift, TestWidgets.swift, TesterPro.swift, TiledGround.swift, TreeActionButton.swift, TreeBoard.swift, TreeFaces.swift, TreeInvisible.swift, TreeLetters.swift, TreeMakesWay.swift, TreeNodes.swift, TreePaint.swift, TreePictureTint.swift, TreePresence.swift, TreeRules.swift, TreeSavedState.swift, TreeStateWhen.swift, TreeTapPlan.swift, TreeTimeline.swift, TreeTurned.swift, TreeView.swift, ViewTreeSchema.swift, WidgetAction.swift, WidgetActionSigning.swift, WidgetBadge.swift, WidgetButtonIntent.swift, WidgetButtonRun.swift, WidgetControl.swift, WidgetControlIntents.swift, WidgetDayTap.swift, WidgetDefault.swift, WidgetFaceRule.swift, WidgetID.swift, WidgetOptionRows.swift, WidgetPlacement.swift, WidgetPython.swift, WidgetPythonLimits.swift, WidgetSavedDays.swift, WidgetSavedValues.swift, WidgetSettingsIntent.swift, WidgetSetup.swift, WidgetStateCommit.swift, WidgetStateOps.swift, WidgetStateRules.swift, WidgetStatus.swift, WidgetTapLink.swift, WidgetTapSteps.swift, WidgetTilePlace.swift, ZoneProbe.swift)</span></li><li><strong>Shared/Animation/</strong> <span class="meta">(built into both: AnimationPlan.swift, FlipbookFrames.swift, FlipbookPlays.swift, FlipbookSize.swift, FrameNumber.swift, InAppFrames.swift, LoopFrames.swift, OneShotStack.swift, PatternFigure.swift, PatternFrame.swift, PatternMesh.swift, TapFlipbook.swift, TimerMaskView.swift, TreeAnimation.swift, TreeFlipbook.swift, TreeMove.swift)</span></li><li><strong>Shared/Bridge/</strong> <span class="meta">(built into both: AIPreviewGate.swift, BatteryCall.swift, BridgeLimits.swift, BuilderRunRequest.swift, BuilderTestGate.swift, CrashMarker.swift, DataTestRequest.swift, DeviceInfoCall.swift, DeviceSupport.swift, LaneDevice.swift, LaneNetPeak.swift, LayersDrawn.swift, LocationRefresh.swift, NetCall.swift, PyBridge.swift, RunGate.swift, RunResultSink.swift, UnaskedGate.swift, WidgetRunLog.swift, pwbridge.c, pwbridge.h)</span></li><li><strong>Shared/RunLog/</strong> <span class="meta">(built into both: ActivityList.swift, RunDetail.swift, RunLogExport.swift, RunLogRecorder.swift, RunLogRetention.swift, RunLogStore.swift, RunRow.swift, TracebackFold.swift)</span></li><li><strong>Shared/SharedData/</strong> <span class="meta">(built into both: SharedCache.swift, SharedCall.swift, SharedCanvas.swift, SharedCloudKit.swift, SharedStandIn.swift, SharedTypeRoute.swift)</span></li><li><strong>Shared/Theme/</strong> <span class="meta">(built into both: AppTheme.swift, ScreenTheme.swift, ThemeColors.swift, ThemeLayout.swift, ThemeMetrics.swift, ThemeType.swift, TreeThemeValues.swift)</span></li><li><strong>Fonts/PatrickHand-Regular.ttf</strong> <span class="meta">(built into both)</span></li><li><strong>Fonts/Oswald-Variable.ttf</strong> <span class="meta">(built into both)</span></li><li><strong>Widget</strong> <span class="meta">(in the widget only)</span></li><li><strong>App/Pages/PremadeSettings.swift</strong> <span class="meta">(in the widget only)</span></li><li><strong>App/Pages/PremadeSamples.swift</strong> <span class="meta">(in the widget only)</span></li><li><strong>App/CitySearch.swift</strong> <span class="meta">(in the widget only)</span></li><li><strong>App/Layouts/HomeScreenGridTable.swift</strong> <span class="meta">(in the widget only)</span></li><li><strong>Privacy/Widget/PrivacyInfo.xcprivacy</strong> <span class="meta">(in the widget only)</span></li><li><strong>../widgets/premade/first-renders</strong> <span class="meta">(in the widget only)</span></li><li><strong>No Python in the App Store build</strong> <span class="meta">(Shared/LaneGuard.swift: WidgetLane)</span><br>The switch that would let the widget run a script itself is off in every build that can reach the App Store. The code that starts Python is built into the widget, but nothing in the widget calls it in those builds, and an automated test checks that. <span class="kind amber" title="anchor Shared/LaneGuard.swift WidgetLane: was 229b98793161, now 686c9f763642">The code changed after this was last checked.</span></li><li><strong>A test build's widget run stays short</strong> <span class="meta">(Shared/ExtensionLane.swift: ExtensionLane)</span><br>In the test builds where the switch is on, a widget script gets 2 seconds, and the widget answers iOS within 4 seconds whatever the script is doing, drawing the last saved result if the run is not done. A refresh tap that comes while the widget's script is already running shares that run, and the run's line in the widget's Activity list is marked as a tap. A tap that comes after that run has written its line, while the run is still finishing, gets a run of its own straight after it, inside the tap's own 4 seconds. A tap that runs leaves a line marked as a tap, so a tap whose fetch fails can show the badge. If too little of the tap's 4 seconds is left when its turn comes, it runs nothing and is marked late, like any run that comes up too late, and a later refresh runs the widget. A script that gets stuck, so that Python can never run again in this widget process, closes the widget's runs: nothing else starts, and the widget process ends itself so iOS starts a fresh one. It ends only once every widget that was waiting on it has answered iOS with its drawing (the last saved result), and half a second after the last of them, so a widget queued behind the stuck one still draws before the end. <span class="kind amber" title="anchor Shared/ExtensionLane.swift ExtensionLane: was 3dc6ea29cca7, now 71cab7016040">The code changed after this was last checked.</span></li><li><strong>A widget moved to the app for its size is not marked as an error</strong> <span class="meta">(Shared/LaneGuard.swift: badged)</span><br>In the test builds where the switch is on, a widget's script runs in one of two places: in the widget itself, or in the app, which then hands the widget its drawing. Every person's script starts in the widget, and so does every built-in widget whose text does not already say it cannot run there (the next part). After each run the widget looks at that run: if the script asked for something only the app can do, it moves to the app at once; if it needs more memory than the widget can safely hold (twice its peak above 23 MB) or ran past its 2 seconds, it moves only when that happens again in a later widget session (the next part). That is the planned fallback, the script works there, so the widget is drawn without the error badge. A widget is also moved when runs that never came back repeat: two in a row, two drawings (or two taps) with no good one of the same kind between them, or the third of three with one good run of the same kind after each (since 25 December 2026, T-13128: before, one was enough; iOS can end a widget during a run for reasons that are not the script's, so the first is only noted, and the widget runs again), when there was not enough memory to start it in two separate widget sessions, or when its run broke the widget's rules. Since 22 December 2026 (T-10073) being moved shows no badge by itself, whatever the reason and even when the reason is missing or cannot be read: the badge says one thing, that the widget's newest run failed, and the next good run, in the widget or in the app, takes it away. So of these moves only the run that never came back shows it, and not even that one when a good run has ended since it began. A run that nobody tapped for, stopped by a limit only the widget has (its 2 seconds, or something only the app can do), does not change what the widget shows: the result of the run before it stands, good or failed. If there was no run before it, or the person tapped refresh for it, it shows the badge as any failed run does. A script that caught the refusal and finished is a good run, so it takes the badge away and moves to the app all the same. A run whose script fails still shows the badge until the next good run. A web request the widget has to cut short (for its time, or an answer over 256 KB) reaches the script as an error, or as no data; since 22 December 2026 (T-11960) a run that then draws nothing counts as stopped by the widget's own limit too, whatever the script did about it, and its line in Activity says which limit it was. If the app would have refused the same request, the run shows the badge as any failed run does. Such a run also counts toward moving the widget to the app: as too much memory for a large answer, as too much time for a slow one, so only when it happens again in a later widget session. The reason for a move is saved beside the script, and a broken rule wins over a size reason, which is taken off. Every move has its line in the widget's Activity list. Saving new script text sends the widget back to try the widget first. Saving the same text again sends nothing back: a script that was moved, or ended by iOS, stays in the app until its text changes or a new version of the app gives it another try (the next part). If the move back cannot be written, the widget stays in the app and keeps the reason it was moved, and an old run that never came back still counts. A save that lands while the old text is still running in the widget is not judged by that run's size: the old run's memory, time or refused import neither moves the new text nor counts as its first figure, and the new text's own first run decides. The same holds for a save that lands while the widget is deciding not to start the old text for lack of memory: the old text's shortage does not move the new text. Before it moves the widget, it checks that the script has not changed since its figures were read and that the shortage's record is still the one it read, and a save that lands just after the move takes it back with the rest. A run of the old text that never came back (iOS ended the widget during it, or it got stuck) is not held against the new text either: saving the new text forgets it, so the new text still starts in the widget. Saving the same text again does not forget it, and a run from a build before this one still counts once: that build did not note which text the run was for, so saving new text cannot tell it is the old text's. One failure of the old run still counts against the widget, whatever its text is now: if the run broke the widget's rules, it is moved to the app straight away. If that move cannot be written at once, it is kept for the widget's next refresh, and saving new text in between does not forget it, with one narrow exception: a save that lands in the very instant the widget is keeping that blame for later can lose it once. The new text then starts in the widget and is judged on its own run.</li><li><strong>One slow run does not move a widget</strong> <span class="meta">(Shared/ExtensionLane.swift: moveSlow)</span><br>In the test builds where the switch is on, every widget runs in the widget unless something has moved it to the app. One run that needs too much memory, or takes longer than its 2 seconds, does not move it: a single run can be slow for reasons that are not the script's, such as a busy phone or a slow network. The widget notes which widget session that run was in and keeps the widget where it is; another slow run in the same session changes nothing. The widget moves to the app only when a run in a later session is slow too, for either reason, with no run between that fit; the move names the later run's reason. A run that fits clears the note, and so does saving new script text and any move. A script that asks for something only the app can do still moves at once. A widget whose run never came back moves when it happens again and again, not at the first. A widget that was moved to the app for its memory, for its time, or because runs never came back tries the widget again on the first launch of a new version of the app, a built-in widget and a person's own alike. One moved because there was not enough memory to start it in two widget sessions, because it asked for something only the app can do, or because a run broke the widget's rules stays in the app until a person <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> it from its Activity screen after a good run in the app, or its text changes. There is no retry on a timer: retrying a widget that was moved for its memory could get it ended by iOS, which would count as a failure.</li><li><strong>Which place a widget starts in, and why</strong> <span class="meta">(Shared/Premades.swift: laneEntry)</span><br>In the test builds where the switch is on, the app's build reads each built-in widget's script before it ever runs, with the same rule the widget applies to imports. A built-in widget that uses something the widget refuses (a module such as urllib, PyWidget's web, keychain or files tools, or the location and step sensors, which only the app answers) runs in the app from its first refresh. Of the twelve built-in widgets in the gallery, GitHub, Shortcuts, Storage, Altitude, Distance, Steps and Sun run in the app for this reason; Clocks, Countdown, Habits, Progress and Quote start in the widget, where only their memory and time can move them. A person's script is read when it is sent from the editor (the next part). During every run in the widget, the widget notes each module it refuses, even when the script catches the refusal and carries on, and moves that widget to the app after the run, without the error badge. The widget writes the note down the moment it arrives, before the script starts waiting for any answer, so a refusal is noted even when the run has no time left to wait. The script then waits at most 0.2 seconds for the answer, and never into the half second each run keeps to draw, so noting a refusal cannot use up a script's time. Before this, a refused module was found only by a run that failed, and a script that caught the refusal, as GitHub does, was judged to fit and never fetched anything. If the build's list of built-in widgets that run in the app is there but cannot be read, or is not the build's own (its version is not the whole number 1), no built-in widget runs in the widget.</li><li><strong>A person's script is read when it is sent</strong> <span class="meta">(App/Projects/SendLaneScan.swift: sendWait)</span><br>In the test builds where the switch is on, each time the editor sends a widget's script, the app reads the script's imports with the same rule the widget applies. A script that uses something the widget refuses, or something only the app answers, is kept in the app for that send, and the console says once which import keeps it there; a script that is clean again goes back to the widget at its next send. Nothing is written to the project's settings, so each send decides from its own text. The reading happens on a thread of its own, usually during the pause in typing before the send, and the send waits at most 0.2 seconds for it, so the editor never freezes, even while a running script holds Python. With no answer in time, the send decides as before, from the project's settings alone (the widget, unless they name the app), and says nothing; the widget's first run then finds the refused import. The app starts this reading once per launch, when Python is ready and the app is in front, so a send just after launch does not wait for it to start up, and a send's own reading goes ahead of readings still queued from typing pauses. The whole script is read, even when a pasted character cuts it short for C code (a NUL), so nothing after that character is missed. Measured on the iPhone 17e Simulator (iOS 27.0, Debug build, 2026-11-30, the app's unit tests): the first reading after Python started took 2.4 ms (the module that does the reading was already loaded by then), and each reading of new text afterwards took 0.1 to 1.6 ms (25 readings), against the 0.2 seconds a send waits. Not yet measured on an iPhone.</li><li><strong>Pro is asked of the App Store, not of the shared folder</strong> <span class="meta">(Shared/ProEntitlement.swift: ProEntitlement)</span><br>The widget asks Apple's purchase system itself whether Pro was bought, and reads the list of Pro widgets from its own copy of the flag file. A script could write the shared folder, so a Pro answer saved there could be faked. <span class="kind amber" title="anchor Shared/ProEntitlement.swift ProEntitlement: was 63ac2d5a9181, now 5c99317136ac">The code changed after this was last checked.</span></li><li><strong>The widget only reads the saved drawing</strong> <span class="meta">(Widget/PyWidget.swift: TreeProvider)</span><br>The widget's one entry point reads the drawing the app saved for that widget and paints it; a Pro widget that is locked shows the Pro card instead. <span class="kind amber" title="anchor Widget/PyWidget.swift TreeProvider: was 56ddefcfcaa9, now 24089556177c">The code changed after this was last checked.</span></li><li><strong>A refresh tap starts the app in the background</strong> <span class="meta">(Shared/RefreshWidgetIntent.swift: RefreshWidgetIntent)</span><br>On the iOS 26.0 and 27.0 Simulators, a tap on a widget's refresh button does not run in the widget. The system starts the app in the background, or uses it if it is still there from an earlier tap. The app runs that widget's script and writes its drawing and its run row, so the process that runs a refresh tap is the app's, not the widget's. A test checks this in every run of the app's interface tests (T-4772, `testQRefreshTapRunsInTheExtension`, a name kept from when the tap was meant to run in the widget): with the app closed, one tap must put a new value on the widget's screen, write exactly one run row, marked as a tap, and never bring the app to the front; the test prints which process the row says ran it. It passed on the iOS 27.0 and 26.0 Simulators on 2026-11-23, and both times the row said the app ran the tap, with the app only ever in the background (ops/plans/T-4772-tap-runs.md). What a tap costs: measured with a small script (T-4774, ops/plans/T-4774-tap-cost.md; measured again on 2026-11-29, with every sample kept in pywidget/ios/bench/t4774-tap-cost/2026-11-29/), a tap with the app closed took about 2.9 seconds from the tap to the app's run row on iOS 27.0 and 1.2 seconds on iOS 26.0. That is not the whole wait a person sees: the widget's redraw on the Home Screen after the row is not in the figure, and the new value is read from the drawing file, not the screen. Most of that is the system starting the app and Python; the script itself ran in about 35 milliseconds. In a Debug build on the Simulator, the app's memory peaked at about 54.5 MiB on 27.0 and 73 MiB on 26.0. A tap while the app was still in the background took about 0.4 to 0.5 seconds and added at most 4 MiB. After a tap the app stays in the background holding 53 to 73 MiB: it was still there at every warm tap, 5.6 to 8.7 seconds after the tap before; when the system ends it was not measured. The phone's figures are taken in the gate build's session. <span class="kind amber" title="anchor Shared/RefreshWidgetIntent.swift RefreshWidgetIntent: was 4df388fbb1b3, now 866880c2d837">The code changed after this was last checked.</span></li><li><strong>A widget run that never started is not left looking fine</strong> <span class="meta">(Shared/ExtensionLane.swift: logStartFailed)</span><br>In the test builds where the switch is on, a widget's turn can end before its script starts: the widget has no runtime settings, Python fails to start, the run is not taken, or the mark that shows a run is under way cannot be written. Each of these saves an error in the widget's status (`status.json`) that says our side failed, not the script, so the widget shows the red badge and the turn is listed on its Activity screen. That error replaces whatever the status held, even one a script wrote itself to look fine. Which turns write the status: a run that starts writes it from its own result, except that a run nobody tapped for, stopped by a limit only the widget has, leaves the last result as it was; a start failure writes that error; a refusal for memory writes its own outcome, and so does a run found to have never come back, unless a good run has ended since it began (both exceptions since 22 December 2026, T-10073); a turn that came too late to start, and the first turn of each widget after a run in the same widget session got stuck, write only that the run was put off, and leave the last result as it was until a run that ends writes over it. A locked Pro widget's turn, and the second row a run's own report adds when it moves the widget to the app, write no status at all.</li><li><strong>When a widget's script runs again</strong> <span class="meta">(Shared/LaneRerunRule.swift: due)</span><br>In the test builds where the switch is on, iOS asks the widget for a fresh drawing whenever it chooses, and each time the widget decides whether to run the script again or draw the saved result. It counts from the widget's last run (the newest line in its run log, or else the time its drawing was saved), never from the time the script wrote into its data. The script runs again once the widget's own ask has come: the date the script set for its next update, the time of its last entry, or the moment its data goes stale, whichever is earliest. That ask is a time on the clock, so a script that labels its data an hour back, or with a fixed date, still runs on time (T-4773). Two limits hold whatever the script asks: never sooner than 15 minutes after the last run, and never later than 24 hours after it. For the later one the widget itself asks iOS for a fresh drawing by its last run plus 24 hours, even when the script asked for three days on, because the app leaves a widget that runs in the widget out of its own background asks (T-5017); as with every ask, iOS decides when it comes. A widget that asks for nothing (no update and no stale time) asks iOS for nothing either: it runs again on the next fresh drawing someone else asks for, such as a refresh tap or a reload the app asks for, once the 15 minutes have passed. A widget that has never run, or whose last run is dated after the clock (a clock set back), runs at once. A refresh tap always runs the script; the reload that follows sees the tap's run as the last one, so a tap costs one run.</li><li><strong>Only a test build's widget can ask the phone where you are</strong> <span class="meta">(Widget/CoreLocationSource.swift: CoreLocationSource)</span><br>The widget is built with the phone's location code, and tells iOS that it wants location, only in the test builds where the switch is on. In a build that can reach the App Store the widget has neither, and the app supplies the place: a new one when PyWidget runs the script open in front of you, otherwise the last one it saved, which can be old. A test reads the built widget to check that. The location code is in the widget's own Widget/ folder, never in Shared/, because Shared/ is built into the app too. <span class="kind amber" title="anchor Widget/CoreLocationSource.swift CoreLocationSource: was e7c801447294, now ca11341c0dd4">The code changed after this was last checked.</span></li><li><strong>The app writes down which widgets use your location</strong> <span class="meta">(Shared/LocationWidgets.swift: LocationWidgets)</span><br>The app reads each script when it is sent (the same read as above). When the location tool is the only thing in it that a widget can't do for itself, the app writes that widget's name in a list in the shared folder. A script that uses location together with another tool only the app answers, such as the step counter, stays in the app. Sending the script again decides again, so a script that stops using location comes off the list. Every widget is offered in the same Edit Widget list, whether or not it is on this one. <span class="kind amber" title="anchor Shared/LocationWidgets.swift LocationWidgets: was cd0f9373aeaa, now 34a258bb8947">The code changed after this was last checked.</span></li><li><strong>A widget that uses your location gets one position before its script runs</strong> <span class="meta">(Shared/Bridge/LocationRefresh.swift: beforeLane)</span><br>Only in the test builds where the switch is on, and only for a widget on that list: before the script runs, the widget program drops the position it holds if location, or location for widgets, has been switched off. If the one it holds is a minute old or more it asks for a new one, waiting at most 3 seconds. If no newer one comes, it keeps the one it has until that is 5 minutes old, for a script that accepts its age. Then the script runs and reads it. For any other widget nothing is asked of the phone, and a script that tries the location tool anyway is told that it isn't available there. The position is held in memory only, never in a file, and is gone when iOS ends the widget program. <span class="kind amber" title="anchor Shared/Bridge/LocationRefresh.swift beforeLane: was 2562251f5df3, now 958958fdc6ed">The code changed after this was last checked.</span></li><li><strong>A test build's widget registers the probe font where it draws</strong> <span class="meta">(Shared/FontProbe.swift: Registrar)</span><br>Only in the internal test builds (Debug, and the internal TestFlight copy), the widget loads a font file the app put in the shared folder, so a phone can show whether a font a person brings in can draw inside a widget at all (T-4286). It loads the file in two places, and whichever comes first in a run of the widget does it: when the widget prepares its drawings (the provider), and when it draws one (the drawing). The second place matters because iOS can start the widget only to draw a picture it already has, after a restart or for the Lock Screen or StandBy, without asking it to prepare anything; before T-4776 the font was then never loaded, and the plain fallback letters would have looked like "fonts do not draw in widgets". The font is loaded at most once per run, and only when the widget's drawing names an imported font; after that each draw costs one quick check. Each run that loads it writes the outcome to probe-result.json, naming which of the two places loaded it ("provider" or "draw"), and adds one line to probe-log.txt in the same folder (the newest 200 runs are kept), so a plain fallback on the phone can be told apart from a run that never loaded the font. Each line names the program that wrote it. Two runs of the widget program can load the font at the same moment, so each adds its line to probe-log.txt while holding a lock on that file, which the other waits for, and drops the oldest lines past 200 in the same step; neither can overwrite the other's line, as they could before T-5890. A widget whose drawing never names an imported font has each of its pictures looked over for one once per run, not again on every redraw. Every other build, and everything that can reach the App Store, does none of this.</li></ol>
<h2 id="purchases">7. Purchases</h2>
<p>How a person buys Pro, how a purchase is restored, and how the app and the widget decide what Pro unlocks. Pro is one purchase, paid once. Which widgets need it comes from a flag file built into both the app and the widget. Test builds also have Developer mode, which opens Pro without a purchase so Pro widgets can be tried on a phone.</p>

<div class="wf-tools"><button type="button" class="btn wf-zoom" data-for="wf-purchases" aria-pressed="false" hidden>Fit to width</button></div>
<div class="wf-chart" id="wf-purchases" data-src="wf-src-purchases"><p class="meta">Drawing the diagram...</p><noscript><p class="meta">The diagram is drawn by a script; the same facts are listed below.</p></noscript></div>
{% raw %}
<script type="text/plain" id="wf-src-purchases">flowchart TD
  s1["1. The flag file names the product<br/>../runtime/pro-flags.json: product"]
  s2["2. The app loads the product<br/>App/Store/ProStore.swift: loadProduct"]
  s1 --> s2
  s3["3. A person taps Buy<br/>App/Store/ProStore.swift: purchase"]
  s2 --> s3
  s4["4. The purchase is settled<br/>App/Store/ProStore.swift: settlePurchase"]
  s3 --> s4
  s5["5. Restore asks the App Store again<br/>App/Store/ProStore.swift: restore"]
  s2 --> s5
  s6["6. The one rule for Pro<br/>Shared/ProEntitlement.swift: grants"]
  s4 --> s6
  s5 --> s6
  s7["7. The widget asks for itself<br/>Shared/ProEntitlement.swift: gates"]
  s6 --> s7
  s8["8. The Developer mode group<br/>App/Settings/DeveloperMode.swift: DeveloperModeSection"]
  s6 --> s8
  s9["9. Unlock Pro opens Pro for testers<br/>Shared/TesterPro.swift: isAllowed"]
  s8 --> s9
  s10["10. This copy says where the copy came from<br/>Shared/TesterPro.swift: StoreEnvironment"]
  s8 --> s10
  s11["11. Refresh widgets now<br/>App/Settings/DeveloperMode.swift: refresh"]
  s8 --> s11
  s12["12. Widget run logs<br/>App/Settings/DeveloperMode.swift: DeveloperLogsView"]
  s8 --> s12
  s13["13. Reset to first launch keeps the purchase<br/>App/Settings/DeveloperMode.swift: DeveloperReset"]
  s8 --> s13
  s14["14. Every ready-made widget draws, and only the closed state shows the Pro card<br/>Shared/ProEntitlement.swift: mayDraw"]
  s7 --> s14
  s9 --> s14
  s15["15. The Pro tag comes from the Investors' list<br/>Shared/ProFlags.swift: isProTagged"]
  s7 --> s15
  s16["16. The Pro screen lists only what this build has<br/>App/Store/ProPaywallView.swift: ProPaywallContent"]
  s2 --> s16
  s17["17. The Pro screen's words<br/>App/Store/pro-strings.json: strings"]
  s16 --> s17
  s18["18. A Shortcut runs a ready-made script, or says why it stops<br/>App/Intents/RunScriptIntents.swift: premadeMayRun"]
  s6 --> s18
  subgraph n_aside["Apart from these steps"]
    a1["The Pro store tests wait on StoreKit<br/>Tests/ProStoreTests.swift: eventually"]
    a2["The Settings tests check Pro at the largest text<br/>UITests/SettingsUITests.swift: testProRowAtXXXLargeWithPendingForReview"]
  end
  subgraph n_data["Read from the app's data files"]
    p1[("Amper Pro<br/>app.pywidget.pro, NonConsumable<br/>test price 14.99")]
    fl[("pro-flags.json<br/>app.pywidget.pro<br/>22 free, 1 Pro widgets")]
  end</script>
{% endraw %}
<h3>Purchases, as a list</h3>
<ol class="hiw-list"><li><strong>1. The flag file names the product</strong> <span class="meta">(../runtime/pro-flags.json: product)</span><br>The flag file says which App Store product is Pro. With no product named, nothing is for sale and nothing is locked.</li><li><strong>2. The app loads the product</strong> <span class="meta">(App/Store/ProStore.swift: loadProduct)</span><br>The Pro screen asks the App Store for that product, to show its name and the price in the person's own currency. <span class="kind amber" title="anchor App/Store/ProStore.swift loadProduct: was d15e8d8135d1, now 81529527acd1">The code changed after this was last checked.</span></li><li><strong>3. A person taps Buy</strong> <span class="meta">(App/Store/ProStore.swift: purchase)</span><br>The App Store shows its own purchase sheet. The person can buy, cancel, or the purchase can wait for approval (for example, Ask to Buy). <span class="kind amber" title="anchor App/Store/ProStore.swift purchase: was 7d0cef165b6c, now 717426563e81">The code changed after this was last checked.</span></li><li><strong>4. The purchase is settled</strong> <span class="meta">(App/Store/ProStore.swift: settlePurchase)</span><br>A completed purchase is checked, marked finished with the App Store, and Pro turns on at once, even if the App Store's list of purchases has not caught up yet; the app keeps re-reading that list for a few seconds.</li><li><strong>5. Restore asks the App Store again</strong> <span class="meta">(App/Store/ProStore.swift: restore; follows The app loads the product)</span><br>Only when a person taps Restore: the app asks the App Store for this account's purchases and reads them again. It says whether anything was restored. In Settings that answer stays under the Pro group while Settings is open. If the person buys Pro on the Pro screen meanwhile, the "no purchase found" and "couldn't restore" lines go, because they would no longer be true. A person who already owned Pro when Restore answered keeps its line: an owner who taps Restore with no connection still reads "couldn't restore", rather than a spinner and then nothing. <span class="kind amber" title="anchor App/Store/ProStore.swift restore: was 94a0d46c4844, now 0f9bd2e3d802">The code changed after this was last checked.</span></li><li><strong>6. The one rule for Pro</strong> <span class="meta">(Shared/ProEntitlement.swift: grants; follows The purchase is settled, Restore asks the App Store again)</span><br>Pro is on when there is a verified purchase of the named product that has not been refunded or revoked. The app and the widget use this same rule.</li><li><strong>7. The widget asks for itself</strong> <span class="meta">(Shared/ProEntitlement.swift: gates)</span><br>The widget does not trust anything the app saved: it reads its own flag file and asks the App Store directly. In test builds a tester's switch can also turn Pro on.</li><li><strong>8. The Developer mode group</strong> <span class="meta">(App/Settings/DeveloperMode.swift: DeveloperModeSection; follows The one rule for Pro)</span><br>Builds made in Xcode and the builds the company sends to its own TestFlight testers have a Developer mode group in Settings (the Settings tab). Its rows, in this order: Unlock Pro (only where the switch is allowed, below), This copy, Refresh widgets now, Widget run logs and Reset to first launch, and a footer that says it is for testing only, nothing is charged and a purchase is unchanged. The group's code is left out of every other build when the app is compiled, so the copy people download from the App Store, the copy App Review tests and a TestFlight copy sent outside the company have none of it. A check run on every archive and every Release build looks inside the finished app and refuses one that holds the group's code, unless it is the company's internal TestFlight build. A test keeps the check's list of what it looks for fixed, and checks that each of those names appears in the app's code only inside the part compiled for test builds, so the list cannot quietly shrink and the code cannot move outside that part unnoticed. The drawing developer-mode.svg, beside this page, shows the group and what each row does; draw_developer_mode.py writes it from the app's own words. On 1 December an Investor checked the group on an iPhone 15 with internal TestFlight build 10, from a screen recording: the group was there with This copy reading TestFlight, Unlock Pro made Habit tracker draw with nothing bought, Refresh widgets now reported, and Widget run logs opened a widget's Activity. Every step asked passed; Reset to first launch was not asked and not tried (pywidget/docs/research/build10-developer-mode-411.md). <span class="kind amber" title="anchor App/Settings/DeveloperMode.swift DeveloperModeSection: was 2f1c0f263672, now ca84987fec25">The code changed after this was last checked.</span></li><li><strong>9. Unlock Pro opens Pro for testers</strong> <span class="meta">(Shared/TesterPro.swift: isAllowed; follows The Developer mode group)</span><br>The Unlock Pro switch opens every Pro feature on that device without buying anything: nothing is charged, nothing is sent to the App Store, and turning it off gives back exactly what was bought. The switch is kept in the settings the app shares with its widgets, so the widget reads the same switch and a Pro widget on the Home Screen, such as Quote of the day or Habit tracker, draws too. The widget waits at most 1 second for the App Store's record (the app waits 10). If the record has not come by then, the widget goes on with the record unconfirmed, which still lets the switch count in a test build, and does not ask again for 15 minutes while the widget stays running (iOS may start it fresh, which waits up to 1 second once more), so a slow record costs one short wait instead of 10 seconds on every redraw. That short wait comes out of the 4 seconds the widget has to answer, and a widget's script starts only with 2.5 seconds of them left, so the wait can put that one redraw's script run off to the next refresh, which shows the last drawing meanwhile; at 2 seconds it always did, which is why the wait is 1 second. A record that arrives late is used from then on, in the app too (the app used to drop an answer that came after its 10 seconds). Before this change every redraw waited the full 10 seconds. Inside a test build there is one more lock: if the App Store's own record says the copy came from the App Store, the switch is off and hidden. A copy whose record could not be read in time keeps the switch; until 18 November such a copy hid it without saying why. With no Pro product named in the flag file there is nothing to unlock, and the switch is not shown.</li><li><strong>10. This copy says where the copy came from</strong> <span class="meta">(Shared/TesterPro.swift: StoreEnvironment; follows The Developer mode group)</span><br>The This copy row shows where the App Store's own record says this copy of the app came from: TestFlight, Xcode, App Store, or Not confirmed when the record could not be read, could not be verified, or came too late. A copy installed from the company's TestFlight says TestFlight. Settings asks again each time it opens, so a copy that said Not confirmed can say TestFlight the next time; an answer that arrives after the 10 seconds is now kept, so it shows the next time too. It explains the switch: App Store is the one answer that hides Unlock Pro. <span class="kind amber" title="anchor Shared/TesterPro.swift StoreEnvironment: was ef4a9686a871, now 3377b93f2ec5">The code changed after this was last checked.</span></li><li><strong>11. Refresh widgets now</strong> <span class="meta">(App/Settings/DeveloperMode.swift: refresh; follows The Developer mode group)</span><br>Refresh widgets now runs every placed widget's script, the same way the Refresh Widgets shortcut does, and then says how many widgets wrote a new drawing: "New widget drawings: 2. iOS updates your widgets when it allows." The line reads the same way for any count, 1 and 0 included. iOS decides when the widgets show the new drawings, on the Home Screen and the Lock Screen alike, so they may appear a moment later. When no widget wrote one, it still asks iOS to redraw them all.</li><li><strong>12. Widget run logs</strong> <span class="meta">(App/Settings/DeveloperMode.swift: DeveloperLogsView; follows The Developer mode group)</span><br>Widget run logs lists each widget that has run on this device and opens its Activity screen: every run of the last 14 days, its result and its error. Each row shows the widget's name as the widget draws it, with its id under it in small type for the tester, and the rows are in order of name. The Activity screen it opens is given the widget's own file, so it says "File not found" only when that file really is gone. Before any widget has run, it says "No widget has run yet." On build 10 the rows showed only ids and the Activity screen said "File not found" beside "Working" (an Investor's iPhone, 1 December); build 12 and later have the names. <span class="kind amber" title="anchor App/Settings/DeveloperMode.swift DeveloperLogsView: was 425ff32b62bc, now 7b26f1a6643f">The code changed after this was last checked.</span></li><li><strong>13. Reset to first launch keeps the purchase</strong> <span class="meta">(App/Settings/DeveloperMode.swift: DeveloperReset; follows The Developer mode group)</span><br>Reset to first launch puts the app back as it was when first installed. It asks first ("Reset to first launch?", with an Erase and Close button). Then it erases what the app keeps on the device, and nothing outside the app: the person's projects and scripts, placed widgets' drawings and their shared data, the launcher's slots, the run logs, picked-file bookmarks and the last location, the crash marker, the app's settings (the editor theme and the rest), Developer mode's own settings (so Unlock Pro goes off), the secrets scripts saved in the Keychain, and the key a person gave Edit with AI, which is kept in the Keychain too. In the folder shared with the widgets everything goes but the system's Library folder, and the shared settings kept there are cleared one by one. It never touches a purchase: a purchase is kept by the App Store, not on the device, and the reset does not call the App Store at all. After the reset Pro is on only if it was bought. It asks iOS to redraw the widgets, whose drawings are gone, and then the app closes, because the open app still holds the old state; the next time it opens it is a first launch.</li><li><strong>14. Every ready-made widget draws, and only the closed state shows the Pro card</strong> <span class="meta">(Shared/ProEntitlement.swift: mayDraw; follows The widget asks for itself, Unlock Pro opens Pro for testers)</span><br>Every ready-made widget draws, runs and can be placed by anyone, whether or not it carries the Pro tag; the tag only locks editing (below). The widget shows the Pro card only where nothing is for sale, that is when the flag file could not be read or names no product: there every ready-made widget stays preview only, because a purchase would open nothing. A person's own widgets are never locked.</li><li><strong>15. The Pro tag comes from the Investors' list</strong> <span class="meta">(Shared/ProFlags.swift: isProTagged; follows The widget asks for itself)</span><br>A ready-made widget carries the Pro tag on its Gallery tile and among the Pro screen's chips only when the flag file marks it Pro, and only the Investors' list may mark it: Habit tracker, Focus timer, Flashcards, and Day phases once it has buttons (their answer of November 18). Of the ready-made widgets built today, only Habit tracker is on it; every other one is free (twelve of the thirteen built today), and the build check refuses a flag file that tags anything else. The test widgets that only internal TestFlight builds carry are never tagged. A bought Pro widget keeps its tag, and the tag never appears on the widget placed on the Home Screen. What the tag means is the Investors' rule of November 17: every ready-made widget works for everyone, anyone can place it and run it and set its inputs, and only changing its design, layout or code needs Pro. The code asks two questions, so the two never mix: whether a widget may be edited (the tag, until Pro is bought) and whether it may be placed, drawn and run (yes, except where nothing is for sale). The drawing edit-lock.svg, beside this page, shows what a person can do with a Pro-tagged widget without Pro, with Pro, and with Developer mode's Unlock Pro on; draw_edit_lock.py writes it from the app's own words. A Pro-tagged widget's Gallery tile and its sheet, without Pro, say "Live preview. Source opens with Pro.", and VoiceOver reads the same last sentence. The sentence is true of this build because of Get, the sheet's button that adds a person's own copy of a ready-made widget to Projects, where its code opens in the editor: without Pro the sheet has no Get and shows the button "Edit this with Pro" in its place, which opens the Pro screen with that widget marked, and the same widget has Get once Pro is bought. The app says the sentence only where both of those hold, by asking the same rule the sheet uses to offer Get twice, once as things are and once as if Pro were bought. So a free widget, a bought one, and every widget while Developer mode's Unlock Pro is on say "Live preview on your data." instead, and so does a copy whose flag file could not be read, where nothing is for sale and a purchase would open nothing. A test walks every ready-made widget in the app through those cases. <span class="kind amber" title="anchor Shared/ProFlags.swift isProTagged: was 07b1eb4e32c1, now d8a794448113">The code changed after this was last checked.</span></li><li><strong>16. The Pro screen lists only what this build has</strong> <span class="meta">(App/Store/ProPaywallView.swift: ProPaywallContent; follows The app loads the product)</span><br>The Pro screen shows a row only when the flag file built into the app turns that feature on, so it never offers something this copy of the app cannot do. Today's flag file turns on one row, for the ready-made widgets tagged Pro, and the row names them underneath (Habit tracker). What the row, the "Always free" box and the line after a purchase say depends on whether a widget is held back from being placed and run without Pro, which the screen asks the same gate the Gallery asks. On this build none is, so the row sells editing the Pro widgets, the line after a purchase says "You can edit every premade", and the box says every premade works with your own settings. Themes and libraries get a row only when the file names them, and a row with no names is left out. Buttons in widgets and Python that a button runs inside the widget have their words written but no row, because they are not built yet. The headline is the same for every build. After a purchase the screen says what is now open and offers to open the Gallery. <span class="kind amber" title="anchor App/Store/ProPaywallView.swift ProPaywallContent: was d7d5087274b6, now 95791eab12f3">The code changed after this was last checked.</span></li><li><strong>17. The Pro screen's words</strong> <span class="meta">(App/Store/pro-strings.json: strings; follows The Pro screen lists only what this build has)</span><br>The words are written once, in the Pro table of the design script draw_ide.py, and a script copies them into the app, so the design sheets and the app say the same thing; nobody edits the app's copy by hand. They follow the plain voice the Investors approved on 16 November. Under the Investors' answer of 18 November, Pro is Python that a widget button runs without opening PyWidget, and a widget's own updates are free for everyone. So the screen reads "PyWidget Pro", then "Make widgets like these your own." and "One purchase, no subscription." Habit tracker is the one widget tagged Pro. Without Pro it can be placed, it draws and runs, a Shortcut can run it, and its settings page opens: only its design, layout and code are Pro's. Buying Pro opens that. Get is how a person reaches a ready-made widget's code: it makes a new project holding the widget's own Python, which opens in the editor and can be changed; a free widget offers it, a tagged one offers it once Pro is bought, and without Pro its sheet shows "Edit this with Pro" instead (T-5842, T-5654). The premade itself is never changed. So its row is "Edit the Pro premades: Change their layout and design, or open their code and make your own version." The box under it, "Always free", reads "Running any Python, internet from your scripts, the editor and console, projects and files, Shortcuts actions, and every premade with your own settings." If a build ever held a widget back from being placed or run without Pro, the same screen would switch by itself to the row "Add the Pro premades" and the box without "every premade"; no words change by hand when that happens. After a purchase it says "Pro is active" and "You can edit every premade.", with a button to open the Gallery. The old words, which sold ready-made widgets that could not be placed without Pro and sold background refresh as Pro, are gone. Background refresh is free. The app now asks iOS for it, but a background turn does not yet run a widget's script, so the free box does not name it until one does. When the screen has no price to show, it says why, in one of three lines: "You're offline. The price shows when you reconnect." only when the phone itself has no connection; "The App Store didn't answer. The price shows when it does." when the phone is online but the App Store's request failed; and "The App Store didn't list Pro. The price shows when it does." when the App Store answered without the product. Until 1 December every missing price was drawn as offline, so build 10 said "You're offline" on working Wi-Fi. A check reads every string and refuses a countdown, a number, an urgency word such as "now", "last" or "only", and a buy button that does not show its price. <span class="kind amber" title="anchor App/Store/pro-strings.json strings: was ccd22b220590, now 8a223254da71">The code changed after this was last checked.</span></li><li><strong>18. A Shortcut runs a ready-made script, or says why it stops</strong> <span class="meta">(App/Intents/RunScriptIntents.swift: premadeMayRun; follows The one rule for Pro)</span><br>When a Shortcut runs a ready-made script, the app first reads its own flag file. On this build every ready-made script runs at once, without asking the App Store, because the Pro tag locks only editing a widget, not running it. The one case where a Shortcut stops without asking the App Store is the closed state, when the app cannot trust its flag file: the file could not be read or is broken, or it names no product yet turns a Pro row on. There nothing is for sale, every ready-made script is held back, and the Shortcut stops at once with "This script can't run in this copy of PyWidget." (approved: copy card row 34), never that it is part of Pro, since there is no Pro to buy. A flag file that names no product and turns no row on is not the closed state: it locks nothing, so there every ready-made script runs. The rest of this paragraph is for a flag file that holds a script back for Pro, which the code still handles: the app asks the App Store, and it waits no longer than the widget does for the same answer (15 seconds). If Pro is off, the Shortcut stops with "This script is part of Pro." If the App Store has not answered in time, the Shortcut stops with "Couldn't check Pro just now. Try again in a moment." (copy card row 33, T-7708). It does not say the script is part of Pro, because a person who bought Pro has not lost it. In both cases nothing runs. The wait counts against the Shortcut's 20 seconds: the script is given what is left of them, in whole seconds and at least 1, and a script stopped for time says the number it was given, so the wait and the run together stay inside the time iOS gives a Shortcut. A Shortcut cancelled while the app waits runs nothing. A person's own scripts never wait for this check.</li><li><strong>The Pro store tests wait on StoreKit</strong> <span class="meta">(Tests/ProStoreTests.swift: eventually)</span><br>The tests buy, refund and restore against Xcode's StoreKit test store, which answers in its own time. So the tests wait in two ways. A single call to StoreKit gets a deadline (30 seconds unless the test says less), and if StoreKit has not answered by then, the test fails with the call's name. A wait for something to come true, such as "the purchase has reached the app", asks again every tenth of a second until its own deadline (10 seconds unless the test says otherwise), and then stops the test at that wait, naming it. Nothing after that wait runs, so a test never carries on with a purchase still on its way or a store that has not been cleared. Before each test and after it, the tests clear the store: they wait for every purchase to reach the app, clear, and wait until the app sees none. Each of those two waits gets 10 seconds. In 18 whole-suite runs from 9 to 17 November, the slowest test took 1.23 seconds including both clears (leaving out one test that waits out a 1-second deadline on purpose), so 10 seconds leaves about eight times that. The one red in those runs did not clear in its 10 seconds and then cleared at once when the store was cleared again, so a longer wait would not have helped. A call that StoreKit answers after its deadline is ignored, so it cannot make a later test fail. One test checks the waiting itself: a wait with a 1-second deadline must stop the test no sooner than 1 second and within 5 seconds. It once allowed only 2 seconds, which left too little room on a busy Mac, where the same wait once took 1.41 seconds.</li><li><strong>The Settings tests check Pro at the largest text</strong> <span class="meta">(UITests/SettingsUITests.swift: testProRowAtXXXLargeWithPendingForReview)</span><br>Two tests drive the real Settings screen on the Simulator. One sets the text size to the largest size below the accessibility sizes, makes a purchase that waits for a parent's approval (Ask to Buy), and checks that the Pro row then reads "Waiting for approval" and that the Developer mode group and its footer fit on the screen. The other works through the Developer mode group: Unlock Pro, Refresh widgets now, Widget run logs, and Reset to first launch, after which Unlock Pro must be off. On 18 November the first test failed: it looked for the footer by its words, and the test tool refuses words longer than 128 characters. The footer was shortened to 125, and the test was changed to run without a screenshot folder, so the company's MacBook test machine can run it. In that machine's whole-suite run on 19 November (job J-20261119-0757-xc-test, at commit dba03420a8), neither test failed and neither can be skipped; the one failure was a widget test unrelated to Pro. The run's record is ops/site-checks/t4688/settings-ui-rerun.txt. The first test now runs every day in the full suite, so a footer that grows past 128 characters will be caught. <span class="kind amber" title="anchor UITests/SettingsUITests.swift testProRowAtXXXLargeWithPendingForReview: was bc574c965ed8, now a764a4af2209">The code changed after this was last checked.</span></li><li><strong>StoreKit product app.pywidget.pro</strong> <span class="meta">(StoreKit/PyWidget.storekit: NonConsumable, 'Amper Pro', test price 14.99 (a price for Xcode's testing only; the price people pay is set in App Store Connect))</span></li><li><strong>pywidget/runtime/pro-flags.json</strong> <span class="meta">(product app.pywidget.pro (non-consumable); Pro covers: premades on, themes off, packages off, components on; free widgets: countdown, sun, steps, distance, altitude, shortcuts, storage, progress, quote, clocks, github, weather, sites, dice, tictactoe, checkers, chess, dot, day_phases, wordduel, claims, patterns; Pro widgets: habits)</span></li></ol>
<h2 id="editor">8. The editor's completion</h2>
<p>This page has two halves, each with its own diagram in the site's How the app works document. The first is how the code editor suggests names while a person types, and which name it writes when one is chosen. Suggestions ignore letter case and forgive one small typo: "Pri" and "pirnt" both offer print. Names typed exactly as written come first, and choosing a row replaces the whole typed word with the name in its own case. The second half, from "A tap" on, is how the editor places the caret on a line wider than the screen, by a tap or by the space-bar trackpad (touch and hold the space bar, then slide); its drawing is also editor-caret.svg, drawn by hand as SVG source.</p>

<div class="wf-tools"><button type="button" class="btn wf-zoom" data-for="wf-editor" aria-pressed="false" hidden>Fit to width</button></div>
<div class="wf-chart" id="wf-editor" data-src="wf-src-editor"><p class="meta">Drawing the diagram...</p><noscript><p class="meta">The diagram is drawn by a script; the same facts are listed below.</p></noscript></div>
{% raw %}
<script type="text/plain" id="wf-src-editor">flowchart TD
  s1["1. Typing asks<br/>App/Editor/CompletionList.swift: trigger"]
  s2["2. Asked after the first letter<br/>App/Editor/CompletionList.swift: askOffset"]
  s1 --> s2
  s3["3. Python answers<br/>App/Editor/EditorTooling.swift: complete"]
  s2 --> s3
  s4["4. The Swift list while Python starts<br/>App/Editor/CompletionList.swift: CompletionFallback"]
  s2 --> s4
  s5["5. Each name is matched<br/>App/Editor/CompletionList.swift: match"]
  s3 --> s5
  s4 --> s5
  s6["6. The rows are ranked<br/>App/Editor/CompletionList.swift: ranked"]
  s5 --> s6
  s7["7. Choosing writes the name<br/>App/Editor/CompletionList.swift: edit"]
  s6 --> s7</script>
{% endraw %}
<h3>The editor's completion, as a list</h3>
<ol class="hiw-list"><li><strong>1. Typing asks</strong> <span class="meta">(App/Editor/CompletionList.swift: trigger)</span><br>After a dot the editor asks for suggestions at once; inside a name it waits for a short pause in typing. A space, a bracket, a number, a comment or a string asks nothing.</li><li><strong>2. Asked after the first letter</strong> <span class="meta">(App/Editor/CompletionList.swift: askOffset)</span><br>The question is asked as if only the word's first letter had been typed. The answer then holds every name starting with that letter, so the app itself can match the rest of the word without case and find a name the person nearly typed, which Python's own prefix match would drop. Two tests hold this in place. The editor's list takes its question from one helper, and a unit test asks that helper about "x = pirnt": it must ask just after the p, not at the end of the word, and an answer for "p" must still offer print for the typo. A host test asks the real jedi library both ways: after the first letter, "x = pirnt" offers print and "import os" then "os.Pa" offers path; at the end of the word, "pirnt" offers nothing, which is why the editor does not ask there.</li><li><strong>3. Python answers</strong> <span class="meta">(App/Editor/EditorTooling.swift: complete)</span><br>Once Python is ready, the app asks its Python side, which uses the jedi library to list the names that fit at that place in the script: the script's own names, the modules it imports, and Python's built-in names. If jedi is missing, fails, or takes longer than the app allows, the Python side answers instead from Python's keywords and built-in names and the members of already loaded modules the script imports, taking every name that starts with the asked letter in either case, so "Pri" still finds print. <span class="kind amber" title="anchor App/Editor/EditorTooling.swift complete: was 320619c7e332, now a6d510b8b2fc">The code changed after this was last checked.</span></li><li><strong>4. The Swift list while Python starts</strong> <span class="meta">(App/Editor/CompletionList.swift: CompletionFallback; follows Asked after the first letter)</span><br>Until Python is ready, or while a script is stopping, the app answers by itself from a fixed list of Python's keywords and built-in names, so typing never waits. The list then reads "Basic suggestions".</li><li><strong>5. Each name is matched</strong> <span class="meta">(App/Editor/CompletionList.swift: match; follows Python answers, The Swift list while Python starts)</span><br>A name matches when it starts with the typed word as typed, or starts with it in another case, or, for a word of four letters or more, is one small typo away with the same first letter: one letter wrong, missing, extra, or two neighbours swapped. The typo check walks the two words side by side once, so it stays quick however long the word gets.</li><li><strong>6. The rows are ranked</strong> <span class="meta">(App/Editor/CompletionList.swift: ranked)</span><br>Rows come in three groups: names starting with the word in the same case, then in another case, then near matches. Near matches show only when no name starts with the word at all, at most five of them. Within a group the rows keep the order of the answer, and the word itself, typed in full, is not a row. As the person types more letters the same answer is matched again, with no new wait. This runs on every keystroke, so it is kept cheap: each name is lower-cased once when the answer arrives, and the typo check runs only when no name starts with the word. On a Mac test machine, 200 names and a 30-letter word with a typo took about 0.07 ms per keystroke, against about 15 ms before (an optimized build).</li><li><strong>7. Choosing writes the name</strong> <span class="meta">(App/Editor/CompletionList.swift: edit)</span><br>A tap, Return or Tab replaces the whole typed word with the chosen name, in the name's own case: "Pri" or "pirnt" becomes print. It is one step to undo.</li></ol>
<h2 id="editor-2">9. The caret on a long line</h2>


<div class="wf-tools"><button type="button" class="btn wf-zoom" data-for="wf-editor-2" aria-pressed="false" hidden>Fit to width</button></div>
<div class="wf-chart" id="wf-editor-2" data-src="wf-src-editor-2"><p class="meta">Drawing the diagram...</p><noscript><p class="meta">The diagram is drawn by a script; the same facts are listed below.</p></noscript></div>
<script type="text/plain" id="wf-src-editor-2">flowchart TD
  s1["1. The space-bar trackpad<br/>App/Editor/RunestoneEngine.swift: followFloatingCaret"]
  s2["2. Keeping the caret in sight<br/>App/Editor/CodeEditorEngine.swift: EditorCaretScroll"]
  s1 --> s2
  s3["3. A marked line's number<br/>App/Editor/EditorMarks.swift: gutterMarks"]
  s2 --> s3
  subgraph n_aside["Apart from these steps"]
    a1["A tap<br/>App/Editor/RunestoneEngine.swift: placeCaret"]
  end</script>
<h3>The caret on a long line, as a list</h3>
<ol class="hiw-list"><li><strong>1. The space-bar trackpad</strong> <span class="meta">(App/Editor/RunestoneEngine.swift: followFloatingCaret)</span><br>While the trackpad is in use the editor draws a floating caret where your finger points. On every screen refresh until you let go, the editor checks whether that floating caret has moved and, if so, puts the real caret at the nearest character on whichever line it is over: up and down between lines, and along a line. Slide past the end of a line and the caret stops at its end.</li><li><strong>2. Keeping the caret in sight</strong> <span class="meta">(App/Editor/CodeEditorEngine.swift: EditorCaretScroll)</span><br>The part of the line you can see starts after the line numbers and ends at the right edge. As the trackpad caret moves, the editor scrolls sideways just enough to keep the caret and about two characters either side of it inside that part, never under the line numbers and never past the end of the longest line. Running the trackpad to the right therefore carries the view out to the end of a long line. Unwrapped lines also end with a small gap after the longest line's last character, so a caret at that end is not cut off by the screen's edge. For a tap, the same part of the screen also has a top and a bottom (inside the bars above and below the text): after a tap the editor checks the two directions apart. It slides the text back sideways when the character you touched was wholly inside it left to right, and back up or down when it was wholly inside it top to bottom. So a tap on a long line whose row is cut off by the top edge, the keyboard or the Console still gets its sideways slide undone, and the second tap on that row lands where your finger is. Until 23 November the editor needed both at once, and on such a row it slid nothing back. The text is never slid back past its own ends: if your finger came down while the text was still bouncing after a flick (pulled past the first line, say), the editor slides it back only as far as the first line, the last line, or the start or end of the longest line. Before 2 December it slid it back to exactly where it was, past the end, and a gap stayed above the first line until the next scroll. A unit test gives the scroll math a tap taken while the text sat past its top-left corner, and one past its bottom-right, and checks the text comes back to the first line and column, and to the last. <span class="kind amber" title="anchor App/Editor/CodeEditorEngine.swift EditorCaretScroll: was 73d63349d819, now f3c890c0d4f4">The code changed after this was last checked.</span></li><li><strong>3. A marked line's number</strong> <span class="meta">(App/Editor/EditorMarks.swift: gutterMarks)</span><br>When the checks mark a line, its number in the gutter turns warning colour, or error colour for a mistake Python cannot run, and goes semibold. A line with both shows the error. The number keeps that colour while the cursor is on the line and in the dark theme, and returns to the plain number when the mark goes. When an edit moves a marked line up or down, even by pressing Return in the middle of a line, the number follows the line it marks, and the spoken "Line n" follows with it.</li><li><strong>A tap</strong> <span class="meta">(App/Editor/RunestoneEngine.swift: placeCaret)</span><br>Long lines do not wrap at the usual text sizes, so the editor scrolls sideways; the line numbers stay pinned on the left and the text slides under them. While you are typing, iPhone's own text handling can put a tapped caret at the nearest end of a word rather than at the character you touched. In code a "word" can be long, and when its end is off the screen the editor scrolls sideways to it, so the text moves under your finger and the next tap misses too. Now, just after the system's tap, the editor puts the caret at the character boundary nearest where your finger came down, measured at the sideways position you saw even if the system has already slid the line, and if the system slid the line while the spot you tapped was already on screen in that direction, it slides it back. At the accessibility text sizes long lines wrap instead, so a long word (a long string, a web address) runs over several rows, and the system can scroll up or down to its far end before the tap is read. The editor notes where the text was in both directions when your finger came down, measures the tap there, and slides the text back up or down too, so the caret stays on the row you touched. A double tap still selects a word, and a selection is left alone. An automated test on the iPhone 17e Simulator checks this as a person would. It opens a file with a 120-letter string on one line and taps the string, then taps again 90 points to the right on the same line. Each caret must land inside the string, not at either end of it, and the second must sit about ten characters to the right of the first. A second test slides the space-bar trackpad along that line until the caret reaches its end, then down to the next line. Both passed on 18 November in a full run of the app's tests on the code that split the tap in two. A unit test for the wrapped case opens a 1,000-character string between short lines with wrapping on, lays it out, scrolls its first row to the top and asks the editor which character is 200 points down, as a tap would. Then it does what the system's tap does: puts its caret at the string's end, scrolls three rows, and reports the tap three rows lower. The caret must go to the character under the finger and the text back where it was. It passed on 19 November on the MacBook test machine, and it fails, as it should, when the editor takes back only the sideways scroll, forgets the up-and-down position at touch-down, or puts back only the sideways position afterwards (ops/runs/t4888-mutants.txt). A third unit test, with no editor on screen, gives the scroll math a row cut off at the top and one cut off at the bottom, each slid 300 points sideways by the system, and checks that the sideways slide goes back on its own. On the MacBook test machine on 23 November it passed, and it failed, as it should, on the code from before that day, which slid nothing back on such a row (ops/runs/t5325-mutants.txt). A fourth test does it as a person would, on the iPhone 17e Simulator at a large accessibility text size, where the editor wraps and each 120-letter string spans several rows: it taps mid-way into a string and checks that the caret is drawn on the row under the finger and lands inside the string, not at either end. It passed on 1 December on the MacBook test machine (the caret drawn from 238 to 271 points for a tap at 266).</li></ol>
<h2 id="ai-edit">10. Edit with AI across the app</h2>
<p>How the AI button on Projects, the Gallery, Settings and a project's page works, and what Claude may do from there. It is part of Pro and uses the person's own Anthropic key: the app sends a request to Anthropic only when the person taps Send, or Send to Claude on a card, and nothing goes to the company. Outside a project, Claude can make, rename and file projects, each with Undo, and it asks before it deletes a project or changes a setting. Inside a project, Claude can also read that project's widget timings and ask the person to tap a Button on the Home Screen. In every project it can write a short report about PyWidget for its developers, which the person shares only if they choose.</p>

<div class="wf-tools"><button type="button" class="btn wf-zoom" data-for="wf-ai-edit" aria-pressed="false" hidden>Fit to width</button></div>
<div class="wf-chart" id="wf-ai-edit" data-src="wf-src-ai-edit"><p class="meta">Drawing the diagram...</p><noscript><p class="meta">The diagram is drawn by a script; the same facts are listed below.</p></noscript></div>
{% raw %}
<script type="text/plain" id="wf-src-ai-edit">flowchart TD
  s1["1. The AI button<br/>App/AIEdit/AIEditTopBar.swift: AIEditTopBarButton"]
  s2["2. What the button opens<br/>App/AIEdit/AIEditTopBar.swift: opening"]
  s1 --> s2
  s3["3. The sheet: the chat and its Sessions<br/>App/AIEdit/AIEditTopBar.swift: AIEditSheetContent"]
  s2 --> s3
  s4["4. The Sessions list<br/>App/AIEdit/AIEditSessionsList.swift: AIEditSessionsList"]
  s3 --> s4
  s5["5. A request goes to Claude<br/>App/AIEdit/AIEditSession.swift: send"]
  s3 --> s5
  s6["6. Claude reads the projects and the Gallery<br/>App/AIEdit/AIEditAppWide.swift: performApp"]
  s5 --> s6
  s7["7. It makes, renames and files projects<br/>App/AIEdit/AIEditAppChanges.swift: performAppChange"]
  s6 --> s7
  s8["8. Undo<br/>App/AIEdit/AIEditAppChanges.swift: undoApp"]
  s7 --> s8
  s9["9. A delete or a setting waits for a yes<br/>App/AIEdit/AIEditAppChanges.swift: AIEditAsk"]
  s5 --> s9
  s10["10. An iOS setting<br/>App/AIEdit/AIEditAppSettings.swift: performSetting"]
  s5 --> s10
  s11["11. A project's widget timings<br/>App/AIEdit/AIEditMeasureTool.swift: answer"]
  s5 --> s11
  s12["12. A tap on the Home Screen<br/>App/AIEdit/AIEditLiveTest.swift: checkTaps"]
  s11 --> s12
  s13["13. Send to Claude<br/>App/AIEdit/AIEditLiveTest.swift: sendTiming"]
  s12 --> s13
  s14["14. A report for PyWidget's developers<br/>App/AIEdit/AIEditFindings.swift: performFindings"]
  s5 --> s14</script>
{% endraw %}
<h3>Edit with AI across the app, as a list</h3>
<ol class="hiw-list"><li><strong>1. The AI button</strong> <span class="meta">(App/AIEdit/AIEditTopBar.swift: AIEditTopBarButton)</span><br>A sparkles button at the right of the top bar. From iOS 26 it is a round button of its own, left of the buttons already there: + and More on Projects, New File and More on a project's page. Without Pro it carries a lock and opens the Pro screen. Where Pro isn't sold, it isn't drawn at all. <span class="kind amber" title="anchor App/AIEdit/AIEditTopBar.swift AIEditTopBarButton: was 45aedec0da4d, now 6a50a801c10c">The code changed after this was last checked.</span></li><li><strong>2. What the button opens</strong> <span class="meta">(App/AIEdit/AIEditTopBar.swift: opening)</span><br>On Projects, the Gallery and Settings, the button opens the app-wide chat, "Everything in PyWidget". There is one such chat for the person's projects, and it is kept on the device between visits. On a project's page it opens that project's own chat instead.</li><li><strong>3. The sheet: the chat and its Sessions</strong> <span class="meta">(App/AIEdit/AIEditTopBar.swift: AIEditSheetContent)</span><br>The chat opens in a sheet with Done, so the screen under it keeps its place. On an iPhone the sheet has two tabs, Chat and Sessions. On an iPad the sheet is made as wide as there is room for, up to 940 points, and when that is wide enough it shows both at once: the Sessions list on the left and the chat on the right. If the iPad window is too narrow for both, such as an iPad mini held upright, it shows the tabs, as on an iPhone. <span class="kind amber" title="anchor App/AIEdit/AIEditTopBar.swift AIEditSheetContent: was 104a0d8c5ede, now cbfa02e565a6">The code changed after this was last checked.</span></li><li><strong>4. The Sessions list</strong> <span class="meta">(App/AIEdit/AIEditSessionsList.swift: AIEditSessionsList; follows The sheet: the chat and its Sessions)</span><br>"This chat" comes first, then a row for each project that has a chat. Each row says in a word and an icon whether that chat is Working, Waiting for you or Done, so colour isn't the only sign. Working rows come first, then waiting, then done, newest first in each group. Tapping a row closes the sheet and opens that project. A chat keeps working while PyWidget is open. iOS pauses the app soon after the person leaves it, and the chat picks up again when they come back. <span class="kind amber" title="anchor App/AIEdit/AIEditSessionsList.swift AIEditSessionsList: was 3b0fca663d51, now f81dcaaabf70">The code changed after this was last checked.</span></li><li><strong>5. A request goes to Claude</strong> <span class="meta">(App/AIEdit/AIEditSession.swift: send; follows The sheet: the chat and its Sessions)</span><br>Nothing is sent without Pro, without a key, or while History is putting a project's files back. A request that can't be sent leaves the person's own words in the box to try again. If the text came from a card's Send to Claude, it leaves nothing there, and the card keeps its button. The app-wide chat's first request carries a list of the person's projects and folders. A project's chat's first request carries a list of that project's files instead. <span class="kind amber" title="anchor App/AIEdit/AIEditSession.swift send: was 94ce695494cc, now eb552663ceff">The code changed after this was last checked.</span></li><li><strong>6. Claude reads the projects and the Gallery</strong> <span class="meta">(App/AIEdit/AIEditAppWide.swift: performApp)</span><br>In the app-wide chat, Claude can list the person's projects and folders, read a project's text files (a big one in parts), search the Gallery's own words, and search the web. It can't change a project's code from here; it tells the person to open the project and use its own chat for that. <span class="kind amber" title="anchor App/AIEdit/AIEditAppWide.swift performApp: was e012d8aa9249, now 732f864a7cde">The code changed after this was last checked.</span></li><li><strong>7. It makes, renames and files projects</strong> <span class="meta">(App/AIEdit/AIEditAppChanges.swift: performAppChange)</span><br>Making a project, making a folder, renaming a project and putting projects into a folder happen at once. Each one shows as a card in the chat, and the Projects page lists the projects again straight away. <span class="kind amber" title="anchor App/AIEdit/AIEditAppChanges.swift performAppChange: was 29e6bfa28c47, now b68e009b00c6">The code changed after this was last checked.</span></li><li><strong>8. Undo</strong> <span class="meta">(App/AIEdit/AIEditAppChanges.swift: undoApp)</span><br>Each card has Undo, and "Undo all" takes back everything from one request, newest first. A made project is removed only if it is still exactly as it was made: the same name, and nothing in it but the starting main.py. Undo finds it by the ID it got when it was made, so another project the person later gave the same name is never the one removed. A project someone has changed or renamed since is kept, and the chat says how to delete it. Claude hears what was undone at the start of the next message. <span class="kind amber" title="anchor App/AIEdit/AIEditAppChanges.swift undoApp: was 9db96c5e2f4f, now bac1889ba74e">The code changed after this was last checked.</span></li><li><strong>9. A delete or a setting waits for a yes</strong> <span class="meta">(App/AIEdit/AIEditAppChanges.swift: AIEditAsk; follows A request goes to Claude)</span><br>Deleting a project, or changing one of PyWidget's own settings (Indent Width, Line Numbers or the editor's theme), only puts a question card in the chat. The card says nothing has changed yet. Only a delete's button is red. A project is deleted only when the person taps Delete, and only if it is still the same project the question was about. A setting changes only when they tap Change, and only if it still has the value the card showed. Tapping an answer sends nothing; Claude hears it with the person's next message. <span class="kind amber" title="anchor App/AIEdit/AIEditAppChanges.swift AIEditAsk: was 63abb3713ee7, now 53dd4e1b0d6a">The code changed after this was last checked.</span></li><li><strong>10. An iOS setting</strong> <span class="meta">(App/AIEdit/AIEditAppSettings.swift: performSetting; follows A request goes to Claude)</span><br>Some settings belong to iOS, such as Background App Refresh or notifications. The app can't change these, and it can open only its own page in the iOS Settings app. So Claude writes one short sentence saying what to change, and the card has an Open iOS Settings button. Nothing opens until the person taps it. <span class="kind amber" title="anchor App/AIEdit/AIEditAppSettings.swift performSetting: was ee285becd7dd, now b7386f0297ca">The code changed after this was last checked.</span></li><li><strong>11. A project's widget timings</strong> <span class="meta">(App/AIEdit/AIEditMeasureTool.swift: answer; follows A request goes to Claude)</span><br>In a project's chat, Claude can read the measurements PyWidget recorded on this device for that project's own widgets. These are each widget's recent runs, its Button routes and its taps, with how long each part took. It gets the newest rows only, and never another project's widgets. <span class="kind amber" title="anchor App/AIEdit/AIEditMeasureTool.swift answer: was 436caf7ae5d1, now 753647f90929">The code changed after this was last checked.</span></li><li><strong>12. A tap on the Home Screen</strong> <span class="meta">(App/AIEdit/AIEditLiveTest.swift: checkTaps)</span><br>Claude can't tap a widget itself, so it can ask the person to tap a named Button on one of the project's widgets. The card then says it is waiting for that tap. When PyWidget is open again, the app reads the taps that came in since the ask and shows on the card where the time went. If the widget's redraw hasn't been recorded yet, the app looks once more a few seconds later.</li><li><strong>13. Send to Claude</strong> <span class="meta">(App/AIEdit/AIEditLiveTest.swift: sendTiming)</span><br>The card sends nothing by itself, though Claude can read the tap in the widget's records after any later message. When the person taps the card's Send to Claude, the tap's timings go to Claude as one request. The chat shows it as the app's own line, not as words the person typed.</li><li><strong>14. A report for PyWidget's developers</strong> <span class="meta">(App/AIEdit/AIEditFindings.swift: performFindings; follows A request goes to Claude)</span><br>In every build, a project's chat can read what PyWidget records about that project's own widgets on this device, the newest 40 lines of each record, and write a short report. The report shows on a card in the chat, with the records it was written from. It goes nowhere unless the person taps Share and picks where to send it. Share adds only the app's version and build and the device's model and iOS version. <span class="kind amber" title="anchor App/AIEdit/AIEditFindings.swift performFindings: was e5f1b326cd30, now 1726dcae812a">The code changed after this was last checked.</span></li></ol>
<p class="latest">From pywidget/ios/ (project.yml through xcodegen, the Swift, the Python read with ast), StoreKit/PyWidget.storekit, pywidget/runtime/pro-flags.json and the entitlements. The sentences are written by people in pywidget/docs/how-it-works/ and checked against the code by fingerprint. Drawn in your browser by Mermaid 12.2.0 (MIT licence, served from this site: <a href="{{ '/assets/vendor/mermaid.LICENSE.txt' | relative_url }}">licence</a>). No model writes this page.</p>
<script src="{{ '/assets/vendor/mermaid.tiny.js' | relative_url }}"></script><script src="{{ '/assets/infra.js' | relative_url }}"></script>
