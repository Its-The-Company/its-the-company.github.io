---
layout: "default"
title: "Work ahead - the next ten design notes and the first six batches"
section: "documents"
description: "The ten features to write design notes and test plans for next, six batches of P0 and P1 app steps and one of P2 and P3, and which steps share a file."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/work-ahead.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 62 · Tue Dec 22</span><span><code>ops/plans/work-ahead.md</code></span></div><h1>Work ahead - the next ten design notes and the first six batches</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Investor asks: an Investor #503 c7935533140 and c7935761250; an Investor c7935894191 and c7936034216 (very large batches).

## How far this is checked

- Ines wrote this page at 11:12 PM ET 12-21 from the board at cacf409993. Wrenna checked it on 12-22 against the sources: the code and
  pages on main at 5ea40e3aef, and ops/board.md, main's record of work in hand and the accounts' claims in the main folder, read
  again from 1:02 to 1:22 AM ET.
- The batches, by script: Wrenna's 51 steps are open and listed once, no line they need is still open, and one, T-11441, is claimed.
  The files were estimates; with the code, the <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> work or the held copy of each step opened, 37 of the 51 lists were corrected
  (143 files added, 13 taken out). Parked patches were read, not applied. A session still checks its own step when it claims it:
  the work in hand moves by the hour.
- The ten: searched for in pywidget/docs, documents/app and the copies in hand; what each note must settle was checked against the
  code and the designs it names.
- Ines read Wrenna's corrections on 12-22 and kept them; what she changed is said where it stands. She checked by hand: the claims
  about the ten that name code or a <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>, the generated files' numbers, the runner's Simulator model, the runs and commits behind
  the seven ticks, and, by Wrenna's script, every file that steps of two batches share. The corrected file lists themselves rest on
  Wrenna's reading.
- The 35 Investor lines the last version left out were each read on the board with their notes, commits and kept work, then placed or
  answered ("Where the 35 went"). Their file lists come from those commits and patches where there are any, else from the line.
- Not checked: nothing was built or run in Xcode for this page. The runs it quotes are earlier ones, by name; the host tests marked
  12-22 are Wrenna's.

## The next ten without a design note or test plan (Investor asks and P0s first, then theme order)

Not listed, because a note covers them: T-11691 with T-10029 and T-11692 (one note, code-layer.md in T-11691's copy, in Opus
review; its 13 build steps are T-10029, step 1; T-11691, steps 2 to 8; T-11692, steps 9 to 13; T-11692 is being built now, 12-22, by
Jeremy's account, ahead of the other two), and T-10079 and T-10080 (pywidget/docs/design/setup-tab.md). T-10081 to T-10086 are being built or merged. A line's test plan today is only its "Done
when" unless said. A step that is here and in a batch waits for its note.

1. **T-10087 Swipe smoothly between widget sizes** (Idris, P0, Investor). Note: none, and it reverses a rule on main:
   pywidget/docs/design/builder-editing-room.md, frame 06 (a drag that starts on a piece moves it; only one from the empty stage
   turns the page). Today the turn is decided when the finger <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span>, from 44 points (BuilderStagePages.swipe). Settle: how a
   swipe that starts on a layer is told from a drag that moves it; the page following the finger, letting go half way; the
   zoomed stage and the add page; Reduce Motion; what the UI test does.
2. **T-10088 Show a refresh button's function and only real sizes** (Idris, P0, Investor). Note: none (setup-tab.md only names
   it). Settle: what a refresh button names when the design reads one data function, several or none; where a widget's sizes
   are read (a design with no `sizes` counts as having every size, and the canvas starts on Small).
3. **T-7923 Connect Builder widgets to the Mac mini server** (Idris with Pernille, P0, Investor). Note: the server and the
   phone's rules only (pywidget/docs/design/game-relay.md, "The phone's side", which lists four open points for the Builder); no
   test plan. A later ruling (an Investor #325 c7575523790, 11:55 PM ET 12-09) put Game Center in the relay's place for the games,
   so no move button, seat token or join code is left; Day Phases already reads the server's trains by an address typed on its
   Page. Settle first whether a Builder data block for the trains is still wanted (an Investor's answer); then the address
   setting, HTTPS and the local-network prompt, "Server not reachable", and App Review, which can't reach a private server.
4. **T-9934 Give Builder saved values richer actions** (Idris with Pernille, P0, Investor). Note: none. Already there:
   ui.Op.clear, and ui.Op.set takes a list of up to 64 (Python and Swift); the Builder has no row for either. Settle: sort the
   37 tap-function designs by what each needs (no Xcode); the new Op kinds (append, remove last, set to the tapped item), in
   pywidget_ui and ios/Shared/WidgetStateOps.swift, held equal by tests/fixtures/state-ops-vectors.json (the schema takes any
   rule); a value per item; a saved value that starts again each day (T-6857's "mark done today" needs it); the <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> (8 rules a
   tap, 1,024 bytes a rule); the split with T-9996 on "if".
5. **T-8082 Let Builder buttons change what a widget shows** (Idris with Maren, P1, Investor). Note: none; test plan is "seen"
   only. Already there: rules actions add_one, on_off, next (ui.Op.cycle) and set; a data function can read the widget's state
   (T-7932); button args (T-8552). Settle: how "step to the next item" reads a list's length (cycle's count is fixed); "pick
   another at random" (no Op: a new one as in T-9934, or a function using os.urandom); how Edit with AI writes them;
   the card's plain words (AIEditView rule() shows the raw rule id, name and text); the catalog minor and what an older app does.
6. **T-9946 Small formulas in a Builder design** (Pernille with Idris, P1, Investor), with **T-9997** (same gap; one note, on
   the terms in the last section). Note: none, no formula.py. Settle: amend ADR-008 section 3 ("never code or expressions"),
   Edit with AI's rule B2 and the ADR-008 amendment planned in pywidget/docs/design/atomic-layers.md, which leaves formulas out;
   how a setting reads one (T-11473's follow record); the grammar; compile to Python and never eval, or run without Python as
   T-9997's line says; limits, missing data, time zones, plain errors. Its four test widgets need more than a value formula (the survey's 12-15 notes): streak-duel and signals
   write a worked-out value on a tap, to a field that differs by person; rank-ring needs a place in a ranking; water-tally needs
   T-9996's "if". So settle whether the grammar covers those or the "Done when" names other widgets. Countdown is T-9997's.
7. **T-9994 Change any setting at one widget size** (Idris with Pernille, P1, Investor). Note: none for the app; the file and the
   compiler are written up in documents/app/builder-blocks.md ("A setting at one widget size", T-9887, partial, in main's
   record). The compiler has by_size; the Swift reader refuses it, there is no UI, Edit with AI leaves it out and community.py
   refuses it. Settle: reader parity, the canvas, "this size only" marking and reset, Edit with AI, Gallery, tests.
8. **T-9995 Link a component so every copy updates** (Idris with Pernille, Maren's panel first, P1, Investor). Note: none. It
   goes against ADR-008 section 11 (inserting copies; a library change never changes a placed widget) and
   pywidget/docs/design/general-layers-plan.md section 5, whose option B waits until copies have shown people can't find the
   knobs. The Investors asked for F6 to F9 after that plan (an Investor #503 c7770468508), so the note settles how, or takes the
   "whether" back to them; then scope, placed widgets, unlink, format, older apps.
9. **T-9996 Run several steps in one tap with an if** (Idris with Pernille, Maren's panel design, P1, Investor). Note: none.
   Already there: a tap takes 1 to 8 saved-value rules in order (Widget.state_action), then a link; the Builder writes one rule;
   ui.Op has no "if". Settle: the step list and order, the condition form, where function steps run, what iOS allows in one tap,
   all-or-nothing, caps, the split with T-9934.
10. **T-8092 Open a widget's code in the Builder** (Idris, P1, Investor). Note: partial: setup-tab.md's table says where each row
    of a project's list opens (a Python file on the Builder's Code; the old editor only when the project has no part), and
    T-10083 gives Code the whole screen; a layer's data file opens in the Builder's own Code already (BuilderScreen.openInCode).
    Settle: every other path to the old editor, all in App/Projects/AppShell.swift (`path = [.editor]`: a tap that names a file
    or a failing line, Activity's Open, an example, a new Page or script), and plain-script projects (T-7805).

Next after these: **T-10127** (Set each placed widget's options in Edit Widget; Idris with Maren, P1, Investor; no note, no test
plan, and in batch 4), **T-9193** (one place for keys and secrets; Pernille with Idris, P1, Investor; the line itself is the plan,
so it is a step of batch 3 and needs no Xcode), then **T-7110** (favourite components; P2; ADR-008 section 11 settles where they are kept, fresh ids and
names; the search of other people's is community sharing, T-10454).

## The first six batches

Two for each account, all P0 and P1. The P2 and P3 steps that were in them are together in batch 7, for any account, once no P0 or
P1 step can start.

**How to take them.** This holds whether a session is dealt one step or several at once (T-11638), and whether a finished step merges
alone, with its batch or with the next merge (T-11699):

1. Take steps in the order listed (P0, then Investor asks in theme order, then the other P1s). Pass over a step that waits.
2. Steps dealt together share no file. The files are in the tables; two steps with a file in common go one after the other: the
   pairs below in their order, any others in the order listed. In a batch, when the one listed first still waits on something, the
   next may go before it, unless its own row says it comes after. A shared page doesn't count, nor do the three generated files
   (both below).
3. The second of a pair starts once the first is on main, or in the same session on top of it.
4. A finished, reviewed step rides with the next merge. It waits for no other step of its batch but one it is built on.
5. The dispatcher reads each board line's Targets, not this page. When this page lands, each step's file list goes onto its line,
   or two steps that share a file can be dealt at once. Leave the shared pages out: it counts a page like any other file, and would
   hold batch 6 and the test widgets to one step at a time.

**How the files are written.** `App/` is pywidget/ios/App/, `ios/` pywidget/ios/, `py/` pywidget/python/, `docs:` documents/app/;
`widgets/`, `tests/` and `docs/` are folders of pywidget/. A path that isn't on main is new, or in the parked work the note names.

**Hub files.** Among the P0 and P1 steps each of these stays in one batch: compiler.py, catalog.py, design.py, TreeView.swift,
pywidget_ui/__init__.py and builder-blocks.md (batch 1); BuilderCanvasView, BuilderCanvasModel, BuilderScreen, BuilderCodeView and
builder-canvas.md (batch 2); the AIEdit files (batch 3, except AIEditBuilder.swift, which batch 1 needs, and
AIEditOverBuilder.swift, which T-10080 in batch 2 needs); Widget/PyWidget.swift, WidgetPlacement.swift, project.yml and
widget-python.md (batch 4); home-screen-layouts.md (batch 6).

**Files two batches share.** The second of each pair starts once the first has merged:

- T-11441 (batch 1), then T-6714 (batch 3): builder_run.py, BuilderRunRequest.swift, tests/bridge/test_builder_run.py.
- T-11441 (batch 1), then T-10436 (batch 4), and T-10088: BuilderButtonFunctions.swift.
- T-7799 (batch 1), then T-10436 (batch 4), and T-10088: BuilderButtonFunctions.swift; WidgetActionSetting.swift for the first two.
- T-8714 (batch 1), then T-10127 (batch 4): context.py.
- T-6857 (batch 1), then T-6858 (batch 2): BuilderPalette.swift.
- T-10080 (batch 2), then T-10103 (batch 3): BuilderParts.swift.
- T-8999 (batch 7, free now), then T-6890 (batch 5): tests/bridge/test_lane.py; and T-8372 and T-7991 (batch 7):
  tests/bridge/test_runner.py.
- T-6890 (batch 5, an Investor's ask), then T-5843 and T-10436 (batch 4): WidgetKitCheckTests.swift.
- T-8372 and T-8410 (batch 7), then T-10127 (batch 4, after its note): PyBridge.swift.
- Every other file that batch 7 shares with batches 1 to 6: the P0 or P1 step first. So T-6714, then T-11466
  (ProjectSetupUITests.swift).

So two P1 steps come after a P2 step: T-6890 after T-8999, and T-10127 after T-8372 and T-8410. It costs neither anything today:
T-6890 also waits for T-10011's held copy, and T-10127 for its note.

**When a batch does merge as one piece:** batch 1, then 2, then 3, then 5, then 4; batch 6 at any time. Only T-6858 puts batch 1
before batch 2, so batch 2 can go first without it. Batch 4's P0 steps, T-10073 and T-10075, share no code with another batch, so
they can merge before the rest of it. A step whose first half isn't on main yet is left out and rides later. Batch 7 never merges
as a piece: some of its steps come before batches 4 and 5 and most after them.

A shared page alone needn't hold a step up, as the second to merge can add its lines in its rebase: projects-page.md (T-10080,
T-10075), bridge-contract.md (T-6714, T-7991, T-8372, T-10127), gallery.md (T-10077, T-10074, T-9863), ai-edit.md (T-8083, T-10072),
builder.md, builder-blocks.md, builder-buttons.md, widget-python.md, widget-buttons.md, home-screen-layouts.md and
testflight-test-widgets.md.

**The iPhone 17e.** These steps are seen or tested on the iPhone 17e Simulator: T-11473, T-11482, T-6857, T-8124, T-6858,
T-7806, T-8083, T-9181, T-6714, T-0866, T-4281, T-6889, T-10514, T-4552, T-5843, T-6890, T-7004, T-9863, T-8713, T-5658 to T-5662 and
T-10428, and in batch 7 T-8479, T-7520 and T-8104. Only the Mac mini has one: the MacBook runner's Simulators are all iPhone 18 Pro
(runner/checkin.json on macbook-results, 12-04 to 12-21), though some commits call theirs a 17e. T-7803 needs an iPad Simulator,
also the Mac mini's. Evan ruled on 12-19 at 5:30 PM ET that every outstanding check a phone can do runs on the company iPhone SE, so
the checks of a placed widget go there, one run at a time, in this order: T-5658 to T-5662 in one session, T-4552, T-6889, T-11380.
T-11380 is the only one that must have the phone; T-10514 needs a Simulator, as it ends the widget's process between taps.

**Generated files** (no merge driver settles them; .gitattributes names none):

1. documents/app/edit-with-ai-reads.md: **regenerate.** Merge the Swift sources first, then
   `python3 -I documents/app/edit_with_ai_reads.py`, and the same with `--check`.
2. pywidget/tests/fixtures/builder_blocks_split.json: **regenerate, on the merged tree only.** Settle the code and the catalog's
   minor by hand; `python3 -I pywidget/ios/scripts/builder_goldens.py` (goldens.json, a fourth generated file that batch 1 shares
   with T-11691 and T-11692); then `python3 -I pywidget/tests/test_builder_blocks_split.py --write`. The file guards against a
   change nobody meant, so against main's it may differ only in the designs the branch meant to change.
3. pywidget/ios/Localization/Localizable.xcstrings: **not by a script.** tools/xcstrings_add.py refuses main's file today (it holds
   ten keys twice), reads only `String(localized:comment:)`, can rebuild 1,652 of 2,016 keys and never removes one. Take main's
   file (`--ours` in a rebase), put back the branch's own entries key by key, take out the keys it removed, then run
   `python3 pywidget/tools/swift_strings_check.py` and `python3 tests/swift_strings_catalog_test.py`. The second is red on main
   already: LayoutUsageView.swift:34's new words (285e968892) are not in the file and the old ones still are.

### Batch 1: Account b, Builder format and compiler (10 steps)

**Waits:** T-11374 (claimed, account a) and T-11692 (being built now by Jeremy's account) change compiler.py, catalog.py, checks.py
and builder-blocks.md, and T-11691's build, T-10029 first, needs the same files after them. T-11441 is claimed too (account a).
T-10458 (held) changes TreeView.swift, which T-11482 needs. T-11357 (claimed, account b) changes runner.py, which T-6856 and T-8714
need. None of the ten is free now.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Batch 1: Account b, Builder format and compiler (10 steps), scrolls sideways" style="--tw:1309px" markdown="1">

| Step | Title | Owner | P | Files | Note |
|---|---|---|---|---|---|
| T-11441 | Pick your own drawing function in the Builder's Pattern rows | Idris with Pernille | P0, Investor | py/pywidget_builder/blocks/pattern.py, py/pywidget_builder/catalog.py, py/pywidget_builder/compiler.py, py/pywidget_builder/checks.py, App/Builder/BuilderPatternSection.swift, App/Builder/BuilderPatternRules.swift, App/Builder/BuilderKeep.swift, App/Builder/BuilderButtonFunctions.swift, App/AIEdit/AIEditBuilder.swift, App/Runtime/_pywidget_runtime/builder_run.py, ios/Shared/Bridge/BuilderRunRequest.swift, ios/Tests/Core/BuilderPatternTests.swift, ios/UITests/BuilderButtonFunctionUITests.swift, tests/bridge/test_builder_run.py, tests/builder/test_pattern_own_builder.py, docs/design/pattern-own-function.md, docs/guide/builder-limits.md, docs:builder-blocks.md | claimed by account a; its parked work is refs/archive/parked/b3/20261221-225457-36913 (the newest of two) |
| T-11473 | Read and save the Follows rule in both readers | Pernille with Idris | P0, Investor | py/pywidget_builder/design.py, py/pywidget_builder/catalog.py, py/pywidget_builder/compiler.py, py/pywidget_builder/rename.py, py/pywidget_builder/checks.py, ios/Core/Sources/PyWidgetCore/BuilderDesignReader.swift, App/Builder/BuilderDocument.swift, App/Builder/BuilderRename.swift, tests/bridge/fixtures/builder_blocks/cases.expect.json, docs/decisions/ADR-008-builder.md, docs:builder-blocks.md | cases.expect.json is written by hand |
| T-11482 | Let a Text carry styled runs | Idris with Pernille | P1, Investor | ios/Shared/TreeView.swift, ios/Shared/ViewTreeSchema.swift, ios/Core/Sources/PyWidgetCore/ViewTreeSchema.swift, py/pywidget_ui/__init__.py, docs/design/viewtree.schema.json, docs/design/widgets/render.py, py/pywidget_builder/blocks/text.py, App/Builder/BuilderLayerStyle.swift, docs:builder-blocks.md | after T-11441 and T-11473 in the same session |
| T-10415 | Loop a Pattern on the widget's own background, no box | Idris | P1, Investor | ios/Shared/Animation/PatternFrame.swift, py/pywidget_builder/blocks/pattern.py, docs:builder-blocks.md | may also redraw the Patterns premade's design |
| T-10001 | Make Edit with AI build fast in Layers | Idris with Pernille | P1, Investor | App/AIEdit/AIEditBuilder.swift, docs/research/ai-layers-speed.md, docs:edit-with-ai-reads.md |  |
| T-6732 | Keep displays and rules in the design file | Pernille with Idris | P1, Investor | py/pywidget_builder/design.py, py/pywidget_builder/compiler.py, ios/Core/Sources/PyWidgetCore/BuilderDesignReader.swift, App/Builder/BuilderRename.swift, App/Projects/ProjectBinding.swift, tests/builder/test_design_v2.py, docs:builder-blocks.md | after T-11473. Both readers are on main; left ("Not yet" on its page): version 2 written by the next save, a rule named when it holds a delete, a rename offered in the rule |
| T-6856 | Let any widget or page use shared button functions | Idris | P1, Investor | py/pywidget_ui/__init__.py, py/pywidget_ui/API.md, App/Runtime/_pywidget_runtime/runner.py, docs/decisions/ADR-011-widget-actions.md | not on main, though T-7799's line says so: its first half is _kept-patches/T-4187-idris/t6856-slice-a.diff in the scratch folder, with _shared.py and its test in 3291fb70ef |
| T-6857 | Add ready-made button actions that need no code | Idris with Maren | P1, Investor | py/pywidget_builder/blocks/button.py, App/Builder/BuilderRulesActions.swift, App/Builder/BuilderPalette.swift, docs:builder-buttons.md | add, take away, next and reset are on main (T-7406's rules); left: "mark done today" (T-9934's note first), the page (new) and the seen count |
| T-7799 | Offer shared button functions in the project and pickers | Idris | P1, Investor | ios/Core/Sources/PyWidgetCore/ProjectManifestFormat2.swift, App/Runtime/_pywidget_runtime/app_manifest.py, App/Builder/BuilderButtonFunctions.swift, App/Projects/WidgetActionSetting.swift, py/pywidget_ui/__init__.py, docs/decisions/ADR-011-widget-actions.md | after T-6856 and T-11441 |
| T-8714 | Let Python widgets offer style options | Pernille | P1, Investor | App/Runtime/pywidget/context.py, App/Runtime/_pywidget_runtime/app_manifest.py, App/Runtime/_pywidget_runtime/runner.py, ios/Core/Sources/PyWidgetCore/ProjectManifestFormat2.swift, py/pywidget_ui/__init__.py, widgets/premade/clocks.py, widgets/premade/weather.py, widgets/premade/sun.py, tests/bridge/test_widget_style.py, docs:widget-python.md | after T-7799; its design is docs/design/screen-themes.md, step 3; the test is new |

</div>


### Batch 2: Main, Builder screen (11 steps)

**Waits:** T-10079 and T-10081 to T-10086 are being built or merged in the Builder's screen files, and T-11200 (claimed, account b)
changes BuilderCanvasView.swift, builder-canvas.md and GalleryGet.swift, so T-10087, T-10080, T-10077, T-10076 and T-7520 (App/Editor)
come after them. T-10087 also waits for its note (above). The coordinator's hand-off puts T-10088 in one copy with T-10080 and
T-10087. T-6858, T-7806, T-7803 and T-8083 come after the Builder screen steps in hand, so that what is seen is the screen that
ships; T-9275 comes after T-10079 and T-10080. Free now: T-10074 and T-8124 (the copies in hand change only their pages).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Batch 2: Main, Builder screen (11 steps), scrolls sideways" style="--tw:1309px" markdown="1">

| Step | Title | Owner | P | Files | Note |
|---|---|---|---|---|---|
| T-10087 | Swipe smoothly between widget sizes | Idris | P0, Investor | App/Builder/BuilderStagePages.swift, App/Builder/BuilderCanvasModel.swift, App/Builder/BuilderCanvasView.swift, ios/UITests/BuilderEditingRoomUITests.swift, docs/design/builder-editing-room.md, docs:builder-canvas.md | its note first |
| T-10080 | Make Setup the Builder's third tab | Idris with Maren | P0, Investor | App/Builder/BuilderScreen.swift, App/Builder/BuilderParts.swift, App/Builder/BuilderCodeView.swift, App/Builder/BuilderDraft.swift, App/AIEdit/AIEditOverBuilder.swift, App/Projects/ProjectsView.swift, docs:builder.md, docs:projects-page.md | after T-10081 to T-10083 merge |
| T-10077 | Draw Sun and moon in the Builder from Setup | Idris with Pernille | P0, Investor | App/Builder/BuilderCanvasModel.swift, App/Gallery/GalleryGet.swift, docs:gallery.md |  |
| T-10074 | Update online games when the opponent moves | Idris with Pernille | P0, Investor | App/Device/GameCenterCall.swift, ios/Tests/GameCenterCallTests.swift, widgets/premade/tictactoe.py, widgets/premade/tictactoe.blocks.json, widgets/premade/checkers.py, widgets/premade/checkers.blocks.json, widgets/premade/claims.py, widgets/premade/claims.blocks.json, widgets/premade/wordduel.py, widgets/premade/wordduel.blocks.json, widgets/premade/chess.py, widgets/premade/chess.blocks.json, tests/widgets/premade_designs/tictactoe_design.py, tests/widgets/premade_designs/checkers_design.py, tests/widgets/premade_designs/claims_design.py, tests/widgets/premade_designs/wordduel_design.py, tests/widgets/premade_designs/chess_design.py, docs:gallery.md | five online games hold the refresh button on main (chess too; the line says four); a turn event reaches GameCenterCall, not App/Runtime/ |
| T-10076 | Deselect a layer by tapping off the widget | Idris | P1, Investor | App/Builder/BuilderCanvasModel.swift, App/Builder/BuilderCanvasView.swift, App/Builder/BuilderLayerRow.swift, docs:builder-canvas.md |  |
| T-6858 | Set a button's action by tapping it in the Builder | Idris with Maren | P1, Investor | App/Builder/BuilderCanvasView.swift, App/Builder/BuilderPalette.swift, App/Builder/BuilderSettingsFields.swift, docs:builder-buttons.md | after T-6857 and T-7799 (batch 1): the list must hold a shared function, a Page and a web page, and Setup must show the same choice |
| T-7806 | Show the folded preview's last run and lines header | Idris | P1, Investor | docs:builder-blocks.md | no code left: 87ee45a279 built the line; one run on the iPhone 17e, as its first was on the MacBook. Its other half went with the slim AI bar (T-8266): close that half as overtaken |
| T-7803 | Lay the Builder out in two columns on iPad | Idris | P1, Investor | ios/UITests/BuilderColumnsUITests.swift, docs:builder-blocks.md | built (d22c598403); left: the seen run on an iPad Simulator, Mac mini only, refused by load on every try so far |
| T-9275 | Show icon sets on the project page | Idris | P1, Investor | App/Projects/ProjectParts.swift, App/Projects/ProjectSetup.swift, App/Projects/ProjectsView.swift, App/Projects/ProjectPartsList.swift, ios/Tests/ProjectPartsTests.swift, docs:project-screen.md | the group is on main (ad52405078); left: Icon set in the **+**, written in 874627a779 and 47beb5b2cb (refs/archive/parked/a/20261219-164848-97631) for the page T-10079 replaces, so move it to ProjectPartsList.swift |
| T-8083 | Keep the keyboard clear and give code more room | Idris with Maren | P1, Investor | App/Builder/BuilderCodeView.swift, App/Editor/ConsoleEditor.swift, ios/UITests/BuilderCodeViewUITests.swift, docs:editor-settings.md, docs:ai-edit.md | after T-10083, which gives Code the screen; Edit with AI's Done button is on main (T-11336). Left: the console hidden until a first run, every other field checked over the keys, code lines counted before and after |
| T-8124 | See the chart block on the Simulator | Odalys | P1 | docs/evidence/T-7934/, docs:builder-canvas.md | no code: one run on the Mac mini's iPhone 17e, its pictures kept |

</div>


### Batch 3: Main, Edit with AI, new projects and the Python runtime tests (7 steps)

**Waits:** T-11579 is merging (AIEditChatView, AIEditSession, edit-with-ai.md); T-11357 (claimed, account b) changes AIEditView,
AIEditInstructions, AIEditTests and ai-edit.md, so T-9181 and T-10072 come after it; T-9809 (held) changes AIEditAppWide,
AIEditAppChanges and AIEditSession. T-10103 comes after T-10080 and T-6714 after T-11441 (shared files, above). T-10082 (merging)
changes LaneReadoutSeed.swift, which T-4281 needs. Free now: T-9193 and T-0866.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Batch 3: Main, Edit with AI, new projects and the Python runtime tests (7 steps), scrolls sideways" style="--tw:1309px" markdown="1">

| Step | Title | Owner | P | Files | Note |
|---|---|---|---|---|---|
| T-9181 | Show the message box when an AI chat resumes | Idris | P0, Investor | App/AIEdit/AIEditChatView.swift, App/AIEdit/AIEditView.swift, App/AIEdit/AIEditSession.swift, App/AIEdit/AIEditSessionsList.swift, ios/UITests/AIEditChatUITests.swift, docs:edit-with-ai.md | after T-11579 merges |
| T-0866 | Tell people when a sibling file leaves widgets stale | Idris with Maren | P1, Investor | App/Projects/WidgetScriptSave.swift, ios/Tests/WidgetScriptSaveTests.swift, docs/design/copy-card-pending.md, docs/design/ide/project-save.md | all but built: left are Maren's last words (`con.part.notsent`), her pictures of the row and badge at Large and AX5, and the refusal clock seen on a placed widget (ops/plans/T-4184-handoff.md, "Left") |
| T-10072 | Let Edit with AI read big files and search | Idris with Pernille | P1, Investor | App/AIEdit/AIEditAppWide.swift, App/AIEdit/AIEditDiff.swift, App/AIEdit/AIEditInstructions.swift, App/AIEdit/AIEditSaved.swift, App/AIEdit/AIEditSession.swift, App/AIEdit/AIEditTools.swift, App/AIEdit/AIEditView.swift, App/AIEdit/AnthropicEditClient.swift, ios/Tests/AIEditTests.swift, docs:ai-edit.md, docs:ai-edit.svg, docs:edit-with-ai.md | branch T-10072-limits 61a14fe903 and its 4 review findings; also carries a P0 ask (an Investor #503 c7796495687: keep a person's edits while the AI works) |
| T-10103 | Add widgets, pages and scripts to any project | Idris with Pernille | P1, Investor | App/AIEdit/AIEditAppWide.swift, App/AIEdit/AIEditAppChanges.swift, App/AIEdit/AIEditRegister.swift, App/Builder/BuilderParts.swift, docs:new-project.md | after T-10079 and T-10080; adding by hand (+ on the project's list) is in T-10079's copy, so the chat's half is left |
| T-6714 | Start every new Widget project with the Builder's frame | Idris | P1, Investor | App/Builder/BuilderProducts.swift, App/Builder/BuilderCompile.swift, App/Projects/AppShell.swift, App/Runtime/_pywidget_runtime/builder_run.py, ios/Shared/Bridge/BuilderRunRequest.swift, py/pywidget_builder/base.py, ios/Tests/NewProjectTests.swift, ios/UITests/ProjectSetupUITests.swift, tests/bridge/test_builder_run.py, tests/builder/test_compiler.py, docs/design/bridge-contract.md, docs/how-it-works/screens.md, documents/builder-catalogue.md, docs:new-project.md, docs:new-project.svg | not built on main; a kept patch of 32 files: _kept-patches/T-6714-idris/t6714-v2.patch in the scratch folder, with 10 more unit and 9 more UI test files |
| T-4281 | Show where a widget runs, its memory and time | Idris with Maren | P1, Investor | App/Editor/LaneReadout.swift, App/Editor/LaneReadoutStrip.swift, App/Editor/LaneReadoutSeed.swift, ios/Tests/LaneReadoutTests.swift, ios/UITests/LaneReadoutUITests.swift | built; left: Maren's words (still a draft), the pictures again with them, the strip in the stand-alone editor, and Pernille's review of the 12-12 code (ops/plans/T-4281-handoff.md) |
| T-9193 | Plan one place for keys and secrets | Pernille with Idris | P1, Investor | ops/plans/secrets.md, docs:secrets.md, docs:secrets.svg | a plan, no Xcode, all three files new; Evan added two asks on 12-16 and 12-17: requests that sign in, and changing a key from the chat |

</div>


### Batch 4: Account a, Widgets, taps and the extension (11 steps)

**Waits:** three held copies change these files: T-10731 (PyWidget.swift, WidgetPlacement.swift, project.yml,
WidgetKitCheckTests.swift, L2b), T-8421 (ExtensionLane.swift, WidgetButtonIntent.swift, WidgetPythonTests.swift, widget-python.md) and
T-4191 (ExtensionLane.swift, WidgetKitCheckTests.swift). T-10079's copy changes projects-page.md and WidgetKitCheckTests.swift, and
T-11357 (claimed, account b) widget-python.md. T-5843, T-10436 and T-10127 also wait on steps of other batches (shared files,
above). Free now: T-9282, T-4552, T-6889 and T-10514.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Batch 4: Account a, Widgets, taps and the extension (11 steps), scrolls sideways" style="--tw:1309px" markdown="1">

| Step | Title | Owner | P | Files | Note |
|---|---|---|---|---|---|
| T-10073 | Show the failure mark only when a widget failed | Idris with Pernille | P0, Investor | ios/Shared/WidgetBadge.swift, ios/Shared/WidgetStatus.swift, ios/Widget/PyWidget.swift, ios/Tests/Core/WidgetBadgeTests.swift, docs:widget-python.md | the mark is decided in WidgetBadge.of |
| T-10075 | List only project widgets in the Home Screen picker | Idris | P0, Investor | ios/Shared/WidgetPlacement.swift, docs:projects-page.md | WidgetChoiceQuery in WidgetPlacement.swift lists the choices |
| T-6889 | Let a whole-widget tap run code without opening | Idris | P1, Investor | docs:widget-buttons.md | on main (251cfe2ffb); left: WidgetKitCheckTests.testWholeWidgetTapRunsWithoutOpeningPyWidget, one run. Pernille's Lows on its words go to T-10436, which changes WidgetActionSetting.swift anyway |
| T-10514 | Find why some widget taps change nothing | Idris | P1, Investor | ios/Shared/TapReloadMark.swift, ios/UITests/TapStagesTests.swift, docs/research/L2b-refresh-triggers.md | a measurement first; nothing is written yet |
| T-10127 | Set each placed widget's options in Edit Widget | Idris with Maren | P1, Investor | ios/Shared/WidgetPlacement.swift, ios/Widget/PyWidget.swift, App/Bridge/WidgetWriter.swift, App/Bridge/PlacementSweep.swift, ios/Shared/ExtensionLane.swift, ios/Shared/WidgetButtonRun.swift, ios/Shared/WidgetActionSigning.swift, ios/Shared/Bridge/PyBridge.swift, App/Runtime/pywidget/context.py, App/Runtime/_pywidget_runtime/widget_tree.py, docs/design/bridge-contract.md, docs:widget-setup.md | its note first (none yet); the files are those of the Parameter field it replaces (documents/app/widget-parameter.md); widget-setup.md is new. T-6826 folds in here (below) |
| T-4552 | Route a widget tap by its chosen action | Idris | P1, Investor | ios/UITests/WidgetTapChoicesUITests.swift, docs:widget-tap-actions.md | built (11-27); left: seen, each of the six choices, a bad link and an unknown slot. The test is new. Its VoiceOver part waits for launch (Evan, 12-10) |
| T-9960 | Build the launcher phone test for iOS 27 | Idris with Maren | P1, Investor | ios/Widget/LauncherProbeWidget.swift, ios/Widget/PyWidget.swift, ios/Shared/LauncherProbeRows.swift, ios/Tests/LauncherProbeTests.swift, ios/Tests/WidgetKindsTests.swift, tests/widgets/test_launcher_phone_test.py, docs:launcher-phone-test.md, docs:launcher-phone-test.svg | written, not on main: 814d34e347 to 327e40b6c8 in refs/archive/disk-clean/20261217/T-4185-idris/wt-bfb81aee446d, reviewed by Pernille; the hand-off of 12-16 has it red at its own unit test |
| T-5843 | End the widget process only after widgets draw | Idris | P1 | ios/Shared/ExtensionLane.swift, ios/Widget/PyWidget.swift, ios/Tests/ExtensionLaneTests.swift, ios/UITests/WidgetKitCheckTests.swift, docs/how-it-works/extension.md | partial on main (12-08) |
| T-10520 | Find what a cold widget tap loads before our code | Idris | P1 | ios/project.yml, ios/Widget/PyWidget.swift, docs/research/L2b-refresh-triggers.md, docs:widget-buttons.md |  |
| T-10436 | Run iOS 26 widget taps without opening pywidget | Idris | P1 | ios/Shared/TreeActionButton.swift, ios/Shared/WidgetButtonIntent.swift, ios/Shared/WidgetButtonRun.swift, App/Bridge/WidgetHandlerRun.swift, App/Builder/BuilderButtonFunctions.swift, App/Projects/WidgetActionSetting.swift, App/PyWidgetApp.swift, ios/Widget/PyWidget.swift, ios/Tests/BuilderButtonFunctionsTests.swift, ios/Tests/WidgetButtonIntentTests.swift, ios/Tests/WidgetWholeTapTests.swift, ios/UITests/WidgetKitCheckTests.swift, docs/research/L2b-refresh-triggers.md, docs:widget-buttons.md | the held patch 00494d4ec7 changes these 14; its gate comes first: a check on an iOS 26.0 Simulator |
| T-9282 | Say in the code comments where a refresh tap runs | Idris | P1 | ios/Shared/RefreshTapRule.swift, ios/Shared/RefreshWidgetIntent.swift, ios/Tests/Core/RefreshTapRuleTests.swift, docs:widget-interactions.md |  |

</div>


### Batch 5: Account a, Premades, themes and test widgets (10 steps)

**Waits:** T-10458 (held) changes TreePictures.swift (T-8713) and T-10011 (held) PremadesTests.swift (T-6890). T-6890 comes after
T-8999 (batch 7; shared files, above). Free now: T-5658 to T-5662, T-7004, T-9863, T-8654.

The five test widgets are one session and one run, so Release's four sit beside T-5662, whose theme puts it first. All five are on
main and in the internal builds.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Batch 5: Account a, Premades, themes and test widgets (10 steps), scrolls sideways" style="--tw:1309px" markdown="1">

| Step | Title | Owner | P | Files | Note |
|---|---|---|---|---|---|
| T-5662 | Build the animation test widget from the timer method | Idris with Maren | P1, Investor | widgets/testflight/animation.py, docs:testflight-test-widgets.md | built (7d2ee86f04); left: seen, two minutes with no jump, dark cell or blank frame, and one more after a refresh tap |
| T-5658 | Build the permissions test widget | Pernille with Idris | P1, Investor | widgets/testflight/permissions.py, docs:testflight-test-widgets.md | built (fced0ff4db); left: seen, each row in each state of Settings |
| T-5659 | Build the taps and buttons test widget | Idris | P1, Investor | widgets/testflight/taps.py, docs:testflight-test-widgets.md | built (0f4c6bf411 on main); left: seen, and Pernille's two Lows on taps.py |
| T-5660 | Build the Python in the widget test widget | Pernille with Idris | P1, Investor | widgets/testflight/python_run.py, docs:testflight-test-widgets.md | built (7e6baafd7a on main); left: seen in its five modes, and her two Lows on python_run.py |
| T-5661 | Build the shipped libraries test widget | Pernille | P1, Investor | widgets/testflight/libraries.py, docs:testflight-test-widgets.md | built (2dd900c52d); left: seen, both columns; the company iPhone's results were promised to Jeremy row by row (#503 c7879196255) |
| T-6890 | Build a widget pet premade | Idris with Maren | P1, Investor | widgets/premade/pet.py, widgets/premade/catalog/pet.json, pywidget/runtime/pro-flags.json, ios/UITests/PetSeenTests.swift, ios/UITests/WidgetKitCheckTests.swift, ios/scripts/widgetkit_check.sh, ios/Tests/PremadesTests.swift, ios/Tests/TesterProTests.swift, ios/Tests/TreeBoardTests.swift, ios/Tests/TreeNodesTests.swift, tests/bridge/test_lane.py, tests/pro_flags/test_pro_flags.py, tests/widgets/fixtures/premade-trees/pet.json, tests/widgets/premade_support.py, tests/widgets/test_bundle_runtime.py, tests/widgets/test_premade_pet.py, tests/widgets/test_premade_refresh.py, docs/design/premade-inputs.md | the newest parked work changes these 18: refs/archive/parked/b/20261210-150505-94109; its open fault is T-8113 |
| T-7004 | Add chess against the computer, with levels | Idris with Maren | P1, Investor | ios/UITests/ChessSeenTests.swift, ios/scripts/tap_cost.sh, research/inbound/chess-limits.md, docs/design/premade-inputs.md | chess is on main (16b30adcf3, bc1f00326b); left: the iOS 26.0 Simulator run and the peak memory |
| T-9863 | Open the study's widgets in Layers | Idris with Maren | P1, Investor | widgets/study/, pywidget/tools/study_layers.py, tests/widgets/test_study_layers.py, docs/research/widget-survey/README.md, docs:gallery.md | 19 of the 117 are bundled, held off the Gallery (d06cc8cb43); left: the other categories, and finishing each widget, with real data, a sample and its service's terms met (Evan, 12-16); then one of each category seen opened in Layers. A slice for each category, not one step |
| T-8713 | Let widgets draw in any theme | Idris | P1, Investor | ios/Shared/Premades.swift, ios/Shared/TreePaint.swift, App/Pictures/TreePictures.swift, ios/Tests/PremadeThemeTests.swift, docs:theme.md |  |
| T-8654 | Measure three tiled loops on one clock | Idris with Wrenna | P1, Investor | ios/UITests/TiledLoopUITests.swift, docs/research/tiled-loop-sync.md | both are new, and so is the script that reads the film |

</div>


### Batch 6: Account b, Home Screen designer (5 steps)

No copy in hand changes the other four steps' files, so those can start now. T-11380 waits for more than 20 GB free on the Mac mini
and for the company iPhone, and T-10079's and T-10084's copies change its UITestLaunch.swift.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Batch 6: Account b, Home Screen designer (5 steps), scrolls sideways" style="--tw:1236px" markdown="1">

| Step | Title | Owner | P | Files | Note |
|---|---|---|---|---|---|
| T-9422 | Swipe between Home Screen pages in the designer | Idris | P1, Investor | App/Layouts/LayoutEditorView.swift, App/Layouts/LayoutEditorModel.swift, ios/Tests/HomeScreenLayoutTests.swift, docs:home-screen-layouts.md |  |
| T-9424 | Show real widget previews by project in the designer's Add | Idris | P1, Investor | App/Layouts/LayoutAddSheet.swift, App/Layouts/LayoutWidgetLibrary.swift, ios/Tests/HomeScreenLayoutTests.swift, docs:home-screen-layouts.md | settle with T-8777 (P1, Investor, open, in no batch), which puts the Gallery in the same Add sheet |
| T-8653 | Keep a tile set in the Home Screen layout file | Idris | P1, Investor | App/Layouts/HomeScreenLayout.swift, App/Layouts/HomeScreenLayoutReader.swift, App/Layouts/HomeScreenLayoutStore.swift, App/Layouts/LayoutPlacement.swift, App/Layouts/LayoutEditorModel.swift, ios/Shared/TiledGround.swift, ios/Tests/TiledGroundTests.swift, ios/Tests/HomeScreenLayoutTests.swift, docs:home-screen-layouts.md |  |
| T-11380 | Finish the Home Screen guide check on the company iPhone | Idris | P1, Investor | ios/UITests/HomeScreenGuideDeviceTests.swift, ios/UITests/UITestLaunch.swift, docs:home-screen-layouts.md | carries all that is left of T-10544; its test is written, not run: _kept-patches/T-11380-idris in the scratch folder; the steps are in its board note |
| T-10428 | Show the whole size reason in the designer | Idris | P1 | App/Layouts/LayoutAddSheet.swift, ios/UITests/LayoutDesignerUITests.swift, docs:home-screen-layouts.md |  |

</div>


### Batch 7: Any account, the P2 and P3 steps (21 steps)

A session takes one of these only when no P0 or P1 step of batches 1 to 6 can start. T-8999, T-8372 and T-8410 are listed first, as
a P1 step waits on each; once that step waits on nothing else, they go with it.

**Waits:** T-8372, T-8410 and T-7991 come after T-6856 and T-8714 (runner.py, weather.py), and T-8424 and T-8462 after T-11482 and
T-8714 (TreeView.swift, pywidget_ui/__init__.py, clocks.py). T-7520 comes after T-8083 and T-4281 (App/Editor/), T-11466 after
T-6714, T-9289 after T-10428, T-8473 after T-8999, and T-8422 after T-10075 and T-10127. T-10458 (held) changes TreeView.swift and
GalleryPreview.swift (T-7904); T-10079's copy ProjectSetupUITests.swift (T-11466) and PremadePageUITests.swift (T-8372, T-8410); T-11357
(claimed, account b) runner.py and bridge-contract.md; T-8421 (held) WidgetPythonTests.swift (T-8422). Free now: T-8999, T-8378,
T-8479, T-9573, T-8450, T-8104, T-7827, T-8727, T-9392, T-7716.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Batch 7: Any account, the P2 and P3 steps (21 steps), scrolls sideways" style="--tw:1309px" markdown="1">

| Step | Title | Owner | P | Files | Note |
|---|---|---|---|---|---|
| T-8999 | Pass the bridge tests on host Python 3.15 | Pernille | P2 | tests/bridge/test_runner.py, tests/bridge/test_lane_lazy.py, tests/bridge/test_ai_guard.py, tests/bridge/test_lane.py, tests/bridge/test_lane_t0734_odalys.py, tests/run_host.py, tests/bridge/README.md | README.md is new |
| T-8372 | Show Distance's device-default units as the units it draws | Idris | P2 | widgets/premade/distance.py, App/Pages/PremadeSettings.swift, App/Runtime/_pywidget_runtime/runner.py, ios/Shared/Bridge/DeviceUnits.swift, ios/Shared/Bridge/PyBridge.swift, ios/Tests/RunRequestZoneTests.swift, ios/UITests/PremadePageUITests.swift, tests/bridge/test_runner.py, tests/widgets/test_premade_units.py, docs/design/bridge-contract.md, docs:project-setup.md, docs:project-setup.svg | written, not on main: 6d3e23b2a9, in refs/archive/parked/b3/20261213-165035-59266 (Pernille's review is there); DeviceUnits.swift is new |
| T-8410 | Show Next 24 hours' default units as it draws them | Idris | P2 | widgets/premade/weather.py, App/Pages/PremadeSettings.swift, App/Runtime/_pywidget_runtime/runner.py, ios/Shared/Bridge/DeviceUnits.swift, ios/Shared/Bridge/PyBridge.swift, ios/UITests/PremadePageUITests.swift, docs:project-setup.md | after T-8372; runner.py and PyBridge.swift only if the unit is sent in the run request |
| T-8104 | Keep the picked Home Screen screenshot on the device | Idris with Maren | P2, Investor | App/Invisible/InvisibleScreenshotStore.swift, App/Invisible/InvisibleScreenshotView.swift, ios/UITests/InvisibleScreenshotUITests.swift, docs:invisible-background.md | built 12-10; left: its UI test, not passed yet, on the Mac mini's iPhone 17e |
| T-8424 | Let one timeline entry repeat each minute for Overlap clocks | Idris with Pernille | P2 | ios/Shared/TreeTimeline.swift, ios/Shared/TreeNodes.swift, ios/Shared/TreeView.swift, ios/Tests/RepeatEntriesTests.swift, widgets/premade/clocks.py, py/pywidget_ui/__init__.py, py/pywidget_ui/_repeat.py, py/pywidget_ui/_validate.py, docs/design/viewtree.schema.json, docs/design/widgets/render.py, docs/decisions/ADR-002-widget-view-tree.md, tests/fixtures/repeat-vectors.json | parked work: refs/archive/parked/b3/20261213-145653-49719, with 5 tests and 3 fixtures of clocks more |
| T-8462 | Close what the review of repeated timeline entries left open | Pernille with Idris | P2 | ios/Shared/TreeTimeline.swift, ios/Shared/TreeView.swift, py/pywidget_ui/_repeat.py, docs/design/widgets/render.py, docs/decisions/ADR-002-widget-view-tree.md, tests/fixtures/repeat-vectors.json, tests/widgets/test_clocks_repeat.py | after T-8424 |
| T-8479 | See the run-place switch and close its race | Idris | P2 | ios/Shared/FunctionPlace.swift, ios/Tests/BuilderFunctionPlaceTests.swift, docs:builder.md | the race's fix is written (644fcf1b89, in refs/archive/parked/b/20261213-080938-49204); then four pictures on the iPhone 17e |
| T-9573 | Make a Control's run redraw its widget on older iOS | Idris | P2 | ios/Shared/WidgetControlIntents.swift, ios/Tests/WidgetControlTests.swift, docs:widget-buttons.md |  |
| T-8422 | Correct the StoreKit cut's page and test its asking path | Idris | P2 | ios/Shared/WidgetPlacement.swift, ios/Tests/WidgetPythonTests.swift, docs:widget-python.md | after T-10075 and T-10127 |
| T-8450 | Watch each seen tap until the face rests | Idris | P2 | ios/UITests/DiceWidgetPythonSeenTests.swift, docs:widget-python.md |  |
| T-7904 | Make the Distance and Progress gallery checks pass | Idris | P2 | App/Gallery/GalleryPreview.swift, ios/Tests/PremadeFirstRenderTests.swift, ios/Tests/PremadeSensorStallTests.swift, docs:gallery-previews.md | cause found 12-09; its uncommitted fix: _kept-patches/T-4187-idris/t7904-uncommitted/t7904.diff in the scratch folder |
| T-8473 | Stop two tests leaving cache files in the app's Python | Pernille | P2 | tests/stdlib/test_feed.py, tests/widgets/test_premade_day_phases.py, tests/run_host.py, docs:testing.md | after T-8999 (run_host.py) |
| T-8378 | Keep the GitHub budget-reserve test green under host load | Pernille | P2 | tests/widgets/test_http_budget_reserve.py |  |
| T-9289 | Open a widget from the Gallery's Layouts designer | Idris | P2 | App/Gallery/GalleryLayoutsShelf.swift, App/Gallery/GalleryView.swift, ios/UITests/LayoutDesignerUITests.swift, docs:home-screen-layouts.md | copy the opener from ProjectBrowser.swift, don't move it |
| T-8727 | Keep the guide look's reveal goal inside its band | Idris | P2 | ios/UITests/HomeScreenGuideLookUITests.swift, docs:home-screen-layouts.md |  |
| T-9392 | Tidy three small points from the app-open counts review | Idris | P3 | App/Layouts/AppOpenCounts.swift, App/Intents/AppOpenCountIntent.swift, ios/Tests/AppOpenCountTests.swift, docs:home-screen-layouts.md |  |
| T-7716 | Check the Home Screen row and steady its look test | Idris | P3 | ios/UITests/HomeScreenGuideLookUITests.swift, App/Layouts/HomeScreenRow.swift, docs/evidence/T-7716/, docs:home-screen-layouts.md | the evidence folder is new |
| T-7520 | Finish the console's spec items and Maren's traceback review | Idris | P3 | App/Editor/, docs:editor.md, docs:editor.svg |  |
| T-7991 | Keep stray output and live passwords off a prompt's run | Idris | P3 | App/Runtime/_pywidget_runtime/runner.py, ios/Shared/Bridge/pwbridge.c, ios/Tests/BridgeTests.swift, tests/bridge/test_runner.py, docs/design/bridge-contract.md, docs:run-prompts.md | after T-8999, T-8372 and T-8410 |
| T-11466 | The held premades test fits its time allowance | Idris | P3 | ios/UITests/ProjectSetupUITests.swift, docs:project-setup.md |  |
| T-7827 | Make the cancelled-read test tell first-kept from last-kept | Idris | P3 | ios/Tests/ProjectLastRunsTests.swift, docs:widget-activity.md |  |

</div>


## Where the 35 went

Wrenna listed 35 more open P1 Investor lines that no batch held. 24 are now steps, each ahead of every P2 and P3 step:

- Batch 1: T-6732, T-6856, T-6857, T-7799, T-8714. Batch 2: T-6858, T-7806, T-7803, T-8083, T-9275. Batch 3: T-0866, T-4281, T-9193.
  Batch 4: T-6889, T-10514, T-4552, T-9960. Batch 5: T-5662, T-5658 to T-5661, T-9863. Batch 6: T-11380.
- 13 of them are built, wholly or nearly, and wait on a run, pictures or words: T-7806, T-7803, T-0866, T-4281, T-6889, T-4552, T-9960,
  T-5658 to T-5662 and T-11380.

The other 11 have nothing for a session to build:

- **Close, as overtaken or withdrawn (4).** T-6820: Evan chose on 12-02 that every project opens on its page (#325 c7360113379).
  T-6824: the Builder with Setup and Edit does it (3ee7bd5385). T-6822: the same change put the settings in Setup, and
  PremadePageUITests has tests that set one there and read it on the widget (not run for this page). T-6808: T-10079, T-10080 and T-10127 are its three parts now;
  close it when they land.
- **Look built, tick after a check (2).** T-8247: the 12 frames are on main (pywidget/docs/design/builder-fine-tune-pad.md). T-8256: the
  page was linked on #503 on 12-14 (c7716930743), and the pad Jeremy then asked for is built and waits to merge (T-8248).
- **Fold (3).** T-6826 into T-10127, which must take its source (an Investor #325 c7354015890) and its test: each option's choices for
  Countdown and Sky, and none for a widget without that setting. T-10414 into T-11374, which carries all its unbuilt rows. T-10544
  into T-11380.
- **Wait (2).** T-8861: on T-10454, which starts when Premades is the top theme, and on the letter to Apple (#524, question 13).
  T-6859: no code is left; its check needs a real key. Evan's test key of 12-19 is for the Edit with AI tests on the company
  iPhone only, so the check goes with the first of those (ops/plans/ux-tests.md).

## Why some batches are short, and what is left out

- Batches 3, 5 and 6: the other open lines there are built and unticked, share a file with another batch, or wait on an unmerged
  step.
- Taken out of the batches by Wrenna's check: T-10029 (T-11691's session does it first), T-7410 and T-8105 (built, below) and T-11382
  (its test needs the phone).
- Shares files with two batches, so goes after they merge: T-10088 (BuilderButtonFunctions.swift with batch 1, CanvasModel
  with batch 2); T-9950 (widget-python.md, batch 4; AIEditInstructions.swift, batch 3); T-7890 (widget-python.md); T-7805
  (builder-blocks.md and BuilderScreen.swift); T-8169 and T-8161 (catalog or design.py and builder-canvas.md); T-9847
  (WidgetPlacement.swift and catalog.py). T-11357 (widget-python.md) is claimed, account b.
- Run alone (they touch most of the app): T-10504 (rename), T-7848.
- Needs the company's iPhone SE (`--device`, one run at a time): T-10580 (P0; its fix is on main, 5c71bce309, so one phone run is
  left), T-11022, T-11044, T-10613, T-11382 (after T-11579 merges).
- Needs a person or an Investor's iPhone: T-0479 (VoiceOver heard), T-6739 (a TestFlight build), T-4203 (no "Done when").
- Waits on a person or a pause: T-9805, T-9810 (premades first), T-7804, T-7335, T-4704 (Pages paused 12-15), T-8857 (the
  Investors' approval of an alternate icon), T-7927 (P0; its text fitting is built, its spoken labels wait for launch).
- Waits on an unmerged step: T-8113 (pet.py comes with T-6890); T-11474 to T-11481 and T-11483 to T-11485 (the atomic layers' other
  steps) wait on T-11473. T-10697 is free: T-10640 is done.
- P0 and in no batch: T-11472 (mockups, Maren with Ines; no Xcode, so it can start now; T-11475 waits on it) and T-8943 (its owed
  run on the Mac mini's iPhone 17e, then the next cut of the tap's delay). T-7406, T-9840 and T-10759 are held in main's record.
  T-7003 waits on T-7406, T-9065 on T-8943, and T-8244 on T-8025 and T-8031 (both below).

**Folds.**

- **T-9997 into T-9946:** the same gap (F9 of general-layers-plan.md). Before T-9997 is closed, T-9946's line must take over its
  Investor source (an Investor #503 c7770468508), its checks (a Countdown-style design shows days left from a formula, an unsafe or
  broken formula is refused in plain words, and land:xc beside land:host) and its two files T-9946 doesn't name, blocks/value.py and
  checks.py.
- **T-9883 into T-9933** (in main's record), as pywidget/docs/design/premade-capabilities.md already says.
- **T-9993 and T-11481** ask for the same thing (a layer's size as a share of its container, gap F5): T-11481 has the note
  (atomic-layers.md, step 10), which leaves T-9993's bar between two dates to the Progress block.

**Built: checked against each "Done when".** The first list of this page named 42 lines as built. A "seen: on the iPhone 17e"
clause counts here when a UI test that asserts it passed on that Simulator, as for T-7812 and T-9935.

1. **Met, tick now (7).** Ines read each "Done when" again on 12-22 against main: the commits are on it, the tests and pages are
   there, and the logs of the two 17e runs name the iPhone 17e and show the tests passing.
   - T-6081: documents/app/testing.md, "What was seen" (12-06), with documents/app/t6323/whole-light.png; the 17e run
     xcodebuild-20261206-040703 on the Mac mini, 3 of 3; ab51a98abf. It saw Small and Medium, the two sizes that widget has
     (compiler.py FAMILIES).
   - T-8216: documents/app/build-switches.md and its diagram; tests/upload_test.sh, 195 pass, 0 fail (12-22); b0b0046757.
   - T-9991: documents/app/edit-with-ai-reads.md, among the site's key documents (tools/site/documents.py); its host test
     tests/dsl/test_ai_edit_reads.py, 5 of 5 (12-22); 92921013fa.
   - T-9892: documents/app/builder-blocks.md, the chart controls' section; BuilderChartBlockTests in the full unit run
     J-20261221-2010-xc-test (5,555 run, 0 failed); test_chart_form, 21 of 21 (12-22), and test_premade_builder, green in this
     check; b4c1dc05c7. This tick frees T-9961 and T-11358. The look on a phone that its page still owes is in no line's "Done
     when": add it to T-9961's, on the company iPhone (Evan named T-9892 for it on 12-19).
   - T-7109: documents/app/builder-blocks.md, ready-made layers; BuilderReadyMadeUITests' widget built only from ready-made parts,
     passed on the 17e (xcodebuild-20261221-102023; the one test that failed in that run is T-7800's, and it passed in the
     11:46 AM run); 23ef5436e1, a932762a8a. No picture of the finished widget was kept. It frees T-7110 and T-7453.
   - T-8105 (it was a step of batch 6): documents/app/invisible-background.md, "The piece", and invisible-background-place.svg (the
     grid and the cut piece); InvisiblePieceTests, 10 tests, in the same full run; 282893f675.
   - T-11458 (P0, not named here before): documents/app/public-canvas.md, "The gate"; SharedCanvasGateTests, 7 tests, in the same
     full run; 968a88f271.
2. **Built; one run on the Mac mini's iPhone 17e is left.** T-7108 (its UI test passed on an iPhone 18 Pro only: J-20261206-2041 and
   J-20261209-1543; it frees T-7123 and T-8103), T-7106, T-7107, T-7410 and T-8124. Not named here before: T-7471, T-7811 and T-8657
   (T-8777 waits on it).
3. **Built, and the "seen" check is still owed, as their pages say:** T-8025 to T-8030 (T-8030 after T-7811), T-8413 to T-8415, T-8417 to
   T-8419, T-8549, T-8551, T-8552, T-8786, T-8788 (after T-8746), T-8789, T-8790, T-7993, T-7996, T-5911 (an iPhone) and T-9429 (its first
   round). T-8420, T-8550 (its list was run on the host only) and T-8787 owe it too.
4. **Not met: a session, not a tick.**
   - T-9428: the UI test of Done's save and discard has failed in all six recorded runs since 12-16; T-9982 holds it.
   - T-9460: the scroll test failed in all eight recorded runs, 12-16 to 12-21; T-11410 holds it.
   - T-10581: all 8 AIPreviewSandboxTests failed on the iPhone SE at 8:57 AM 12-21 with the fix in (575d950d78): it needs another.
   - T-8031: the fix of its UI test and page was never committed (_kept-patches/T-8031-idris in the scratch folder).
   - T-9839: Altitude's design doesn't exist yet (T-10012, T-10021). T-6734: no past-item rule, and an unknown item field isn't
     refused. T-8563: no curves between points, no section in builder.md, never seen.
   - T-7810 (not named here before): its UI test is red in both runs of 12-21 (BuilderRowSettingsUITests.swift:238).
   - T-7105: nothing shows a Setup change on the canvas, and T-10080 replaces its design: close it as overtaken, not as met.
{% endraw %}

</div>
