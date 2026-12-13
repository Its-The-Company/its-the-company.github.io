---
layout: "default"
title: "Edit with AI everywhere: handoff (T-8266 to T-8270, T-8273, T-8274, T-8277)"
section: "documents"
description: "Session of 2026-12-13 00:35 to 03:2x ET, Idris (claims owner ai-everywhere), from main 14687bd9b1, worktree /Volumes/SANDISK SSD/company-scratch/T-8267-idris/wt (branch ai-everywhere/T-8267). Asked for by an Investor at\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/ai-everywhere-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/ai-everywhere-handoff.md</code></span></div><h1>Edit with AI everywhere: handoff (T-8266 to T-8270, T-8273, T-8274, T-8277)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Session of 2026-12-13 12:35 AM to 03:2x ET, Idris (claims owner ai-everywhere), from main 14687bd9b1, worktree
/Volumes/SANDISK SSD/company-scratch/T-8267-idris/wt (branch ai-everywhere/T-8267). Asked for by an Investor at
12:29 AM ET 12-13 (log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md), beside the other Builder sessions, taking only files no other session held.

## Landed: seven of the eight lines, as one app change

On main 2c2723e9bd (merge.sh --task T-8267, 03:1x ET, grouped with T-8088's personal/a2 change, checked once on one
tree): 17537f19ad (the feature), e548f0749e (Pernille's first review: M1 privacy texts, Lows), 2c3e86b4e5 (a test fix),
f631ea27ab (her second review's Lows), review record 9176c4b602 (Pernille, app change 39b47ffc8532). The merge's checks:
host suites 7794 tests, 0 failed; the whole unit target J-20261213-0253-land-chk-a5ab71-3-26b344 (2939 executed, 3
skipped, 0 failures) and J-20261213-0253-land-chk-a5ab71-4-293f6f (1933 executed, 2 skipped, 0 failures). Board lines
ticked by hand at 03:1x with ws: editor (the commits' own "ws: app" is no workstream id, so the queue check after the
merge ticked none).

- **T-8267** the AI button on Projects, the Gallery, Settings and a project's page; the app-wide session
  ("Everything in PyWidget") or the project's own (AIEditTopBar.swift, AIEditAppWide.swift).
- **T-8268** create, rename, file projects and make folders with Undo / Undo all; delete only after Delete on a question
  card; Gallery search (AIEditAppChanges.swift, AIEditCardView.swift).
- **T-8269** PyWidget's own settings (Indent Width, Line Numbers, editor theme) after Change; an iOS setting's page with
  Claude's one sentence (AIEditAppSettings.swift).
- **T-8270** Chat \| Sessions in the sheet, each project's session with Working / Waiting for you / Done; a row opens its
  project (AIEditSessionsList.swift).
- **T-8273** read_measurements over this project's widgets only; the tap pairing moved to ButtonTapTimings.swift (every
  build); test_lane_gate_flag.py pins it (AIEditMeasureTool.swift).
- **T-8274** ask_widget_tap; the tap read on return with its timing; sent to Claude on the card's Send to Claude
  (AIEditLiveTest.swift). Deviation from frame 17: Claude does not answer by itself; one tap sends (the privacy
  policy's "nothing is sent until you tap Send").
- **T-8277** read_app_records and write_findings in every build; the report on a card, shared only from its Share button
  (AIEditFindings.swift).
- Privacy: site/pages/privacy.md and pywidget/docs/release/privacy-policy-draft.md rewritten for all of the above
  (Pernille's review M1). Docs: documents/app/ai-edit.md "Across the app" and "Debugging with the AI".

Tests (MacBook runner): J-20261213-0149-land-chk-a5ab71-1-419e96 at 0a84dfc9 (116 unit, 5 UI, 0 failures);
J-20261213-0223-land-chk-a5ab71-1-240609 at bafb4638 (AIEditDebugToolsTests, AIEditAppWideTests, passed);
J-20261213-0229-land-chk-a5ab71-1-138e55 at 48b5ca7703 (76 unit, AIEditEverywhereUITests 5, 0 failures).
Reds on the way, all fixed before the green runs: J-20261213-0052-...-01ebf8 and J-...-0059-...-050852 (compile),
J-...-0102-...-03cd2d (5 tests: tool-list expectations, two test mistakes, the UI test's Undo all off screen),
J-...-0111-...-4506e8, J-...-0119-...-41f50d (the app-wide session kept across UI test roots), J-...-0125-...-357af0,
J-...-0134-...-338eaa (a stale browser reload brought a deleted card back: ProjectBrowser now re-reads only its folders),
J-...-0212-...-04f03f (a test asked after its own tap). Review: Pernille, three rounds (FAIL on M1, then PASS twice);
records ops/reviews/39b47ffc85...md for the landed change.

## Not started: T-8266 (the Builder's panel swap)

Held when the session started and at ~01:45: BuilderCanvasView.swift, BuilderScreen.swift and BuilderCodeFold.swift by
<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b (T-4477's T-7803 two-column work). At 3:15 AM `claim_paths.py check` found all of them and AIEditOverBuilder.swift
and AIEditBuilder.swift free, but the chat's state (BuilderScreenModel.chatShown, openChat) and the Builder's top bar
are in BuilderScreen.swift, which the Project Builder session (T-8259 to T-8264) asked this session not to edit (it owns
the title/parts picker there). So T-8266 waits for that session, or for one session to take BuilderScreen.swift's top
bar for both. Owed when they are
free: the Builder's top-bar AI button (outlined / filled, frame 10) in place of AIEditBuilderButton at the bottom,
showing AIEditChatView inline in place of the Layers or Code panel with the stage above (frames 10, 11, 22), Layers /
Code / the button returning to the tab that was open, the UI test the line names, and docs. The app-wide sheet's
Sessions (AIEditSheetContent) is the piece to reuse for the head's Sessions button.

## Owed (Lows left open by Pernille's third review, and others)

- A timing text can stay in the composer when send() refuses on its own checks (no Pro, no key, History restoring)
  after Send to Claude: clear `request` in send()'s early returns when the line is the app's (AIEditSession.send,
  `byApp`).
- AIEditMeasureTool.widgets is tested only on a project with no widget outputs; a made project's Undo finds it by name
  (the untouched check guards it). Both stated in ai-edit.md.
- Not drawn as the frames: the iPad's two-column sheet (frame 23); the sparkles button as its own glass circle on
  Projects (it sits in the trailing group); frame 17's "Button delay (set in Layers)" row.
- No `--here` seen run on the iPhone 17e: the UI tests ran on the runner's Simulator (iPhone 18 Pro); their t8267-* to
  t8274-* screenshots stay in the runner's results.
- The how-it-works page (handbook section 3) for these parts is not written.
{% endraw %}

</div>
