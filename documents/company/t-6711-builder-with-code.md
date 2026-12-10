---
layout: "default"
title: "T-6711: the Builder and the code editor on one project"
section: "documents"
description: "How the five land on ADR-008 (written into its new section 22 and marked in sections 3, 8, 9 and 19): the lock and its &quot;Edit by hand&quot; button go; Builder files open editable with the Builder&#x27;s mark; the warning comes at\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6711-builder-with-code.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 41 · Tue Dec 1</span><span><code>ops/plans/T-6711-builder-with-code.md</code></span></div><h1>T-6711: the Builder and the code editor on one project</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines, 2026-12-01 (ET), for the Investors' <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> an Investor #325 c7330984689 (7:48 PM ET; the words are in
`log/rulings.md` under "2026-12-01 19:48 ET" and in the Handbook's Standing Investor instructions). The same evening's
c7331458864 says functional work comes before theming, and that timed screens and outside data are T-6712's (Pernille);
neither is planned here. The earlier rulings this refines stand: Builder editing is one way for code (#325 c7142863083,
c7149027427 A), and a design file changed outside the app that still reads is kept (Q2 B, c7312924712).

## What the ruling says, and how I read it

1. **One project, both tools.** The Builder and the code editor open the same project, and a person can move between
   them. It is not "blocks or script".
2. **A new build with a Page or Widget gets the Builder's frame, empty.** Nothing asks "blocks or code". The frame is
   the base design (its root, and for a widget the corner layer with the refresh button of c7141696226, no content
   blocks), the view compiled from it, the manifest's `builder` entry on, and the fingerprints. Only a project started
   from scratch never shows the Builder. I read "from scratch" as the + sheet's **From scratch** and a pick of only
   **Script**, since neither makes a Widget or a Page.
3. **Code stays viewable and editable within limits.** A data function's body (and any ordinary Python) edits freely and
   never turns the Builder off. A design file edits directly; the structure the Builder needs is not edited without
   either saying that the edit turns the Builder off, or the editor offering to add the missing piece back.
4. **Previews always run**, Builder-compatible or not, so a developer can test as they build.
5. **The Builder's own display is the preview**, and it handles several displays (Day phases, the multi-phase transit
   widget) and animations, previewed and editable.

How the five land on ADR-008 (written into its new section 22 and marked in sections 3, 8, 9 and 19): the lock and its
"Edit by hand" button go; Builder files open editable with the Builder's mark; the warning comes at the first edit of
the compiled Python or of a design file that no longer reads (same words, same Undo and "Back to the Builder"); a design
file edited in the editor that still reads is kept, with the Builder on (Q2 B's rule applied to an edit made inside the
app); an unreadable design file edit offers "Add it back" where the app can name one missing piece with a default. The
compiled Python is still never read back into blocks. Files from someone else keep Q1 A and the share-time pictures
(c7313195686): "previews always run" is about a person's own project.

## Checked

Each place I read for the editor, the Builder and previews, and what changed. "Changed" means edited in this copy.

### App documents (`documents/app/`)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: App documents (documents/app/), scrolls sideways" style="--tw:640px" markdown="1">

| Place | Result |
|---|---|
| `editor.md`, `editor.svg` | Changed. New first part "The editor, the Builder and the preview on one project" with `editor-builder.svg` (new, code-drawn); the console and zoom text kept under its own heading. The `editor.svg` console diagram: no change (T-6710 is Idris's). |
| `editor-builder.svg` | New: the code editor, the Builder and the preview on one set of project files, with the from-scratch box. Drawn by hand as SVG code. |
| `builder.md`, `builder.svg`, `pywidget/ios/scripts/builder_svg.py` | Changed. Status and summary; "What it is for" (not either-or); step 1 (canvas is the preview); the new section "The Builder and the code editor, on one project"; "One way" rewritten (no lock, no "Edit by hand", the warning at the first edit, a design file kept when it reads); "What comes next" steps 3, 4 and 7. The diagram is generated: the script's step 1 and 4 boxes and the "One way" box changed, `builder.svg` regenerated with `builder_svg.py`. |
| `new-project.md`, `new-project.svg` | Changed (text): new section on the framework for Widget and Page picks and none for Script or From scratch; "What is not here yet". The svg has no blocks-or-code text: no change. |
| `builder-blocks.md`, `.svg` | No change: its "an entry the app can't read turns the Builder off" is about the manifest's `builder` key. |
| `builder-compiler.md`, `.svg` | No change: it is about previewing a design someone shared (Q1 A), which stands. |
| `animation-component.md`, `.svg`, `animation-premade.md` | No change now; the Builder section of `animation-component.md` that T-5830 writes must cover the canvas (new line 6 below). |
| [`testflight-test-widgets.md`](testflight-test-widgets.html) | Changed: the "As code" case, from "Edit by hand and back" to a hand edit of the compiled Python and back to the Builder. |
| `project-setup.md`, `widget-binding.md`, `gallery-get.md`, `project-import.md`, `project-manifest.md`, `settings-pro-row*.md`, `pro-screen.md`, `theme*.md`, `widget-*.md`, `animation-*`, `run-file-check.md`, `scrolling-smoothness.md`, `project-*.md` | No change: none says the Builder is locked, one-or-the-other, or that a preview needs the Builder. |

</div>


### Design records and plans


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Design records and plans, scrolls sideways" style="--tw:640px" markdown="1">

| Place | Result |
|---|---|
| [`pywidget/docs/decisions/ADR-008-builder.md`](../pywidget/adr-008-builder.html) | Changed: amendment line at the top, an "Asked by" bullet, Plain summary note, notes at section 3 item 5, 8, 9, 17, 19 (steps 3, 4, 7), and the new section 22 (22.1 frame, 22.2 editing, 22.3 previews, 22.4 displays, 22.5 animations, 22.6 steps). |
| `ADR-001-mvp-and-phasing.md` | Changed: dated line (its Builder row and "locked" clauses). Its IDE row, which already lists the editor preview pane with "Run as widget" and the entry stepper: no change. |
| `ADR-002`, `ADR-004`, `ADR-006`, `ADR-007`, `ADR-009` to `ADR-012` | No change. ADR-002 line 31 ("Builder preview is the SwiftUI one") and ADR-012 s7 (a project from a file is shown, not run) agree with the ruling. |
| [`pywidget/docs/design/ide/spec.md`](../pywidget/ide-spec.html) 11.9, `draw_projects.py`, `qa-projects.json` | Changed (spec): dated line, since "Nothing of this ships in 1.0", "Start with Blocks or Code" and a read-only Code side with "Edit as Code" contradict the ruling. The drawn frames 16, 17 and iPad 6 stay as drawn: Maren redraws them (new line 7). |
| [`pywidget/docs/design/ide/editor-preview-note.md`](../pywidget/editor-preview-note.html) (T-0135) | No change: a dated recommendation whose part A (the pane runs the unsaved buffer on Run) is what the ruling asks. |
| `pywidget/docs/design/new-look*`, `swiss-tokens.md`, `builder-dnd` (`design/`) | No change: the Builder frames follow #291 and say nothing of a lock. |
| `pywidget/docs/how-it-works/screens.md` | No change by me: its Projects, StartTile and BlocksPlaceholder entries still describe three start buttons and "With blocks" (stale since T-6069), they carry hash checks tied to the code, and they are Idris's. The fix is in new line 1's Targets. |
| [`pywidget/docs/release/press-kit-draft.md`](../pywidget/press-kit-draft.html), `store-page-draft.md`, `launch-plan-draft.md` | Changed (notes): they said the preview pane and a no-code builder are not in 1.0 or are cut to 1.1; both are in 1.0 (plan 11-04 B-staged; #270 A) and the ruling says previews always run. `review-notes-draft.md` already says "in 1.0 now": no change. Claim words still wait for the builds. |
| [`documents/restructuring/03-structure.md`](../restructuring/03-structure.html), `05-timeline.md`, `06-decisions.md` (item 18) | Changed: dated lines (the lock and the "Blocks or Code" switch; the estimate is not changed; item 18). The old mockups under `04-mockups/` are history: no change. |
| [`ops/plans/pywidget/plan.md`](../pywidget/pywidget-plan.html) | Changed: dated line after the 11-24 one. `build-brief.md` L17 and `L17-builder.md`: the brief's question and the research note, history: no change. |
| `ops/state.md` | Changed: the Builder line now carries the ruling. |
| [`ops/plans/testflight-test-widgets.md`](testflight-test-widgets.html) | Changed: the "As code" row. |
| [`ops/plans/app-features.md`](app-features.html) (T-4186 card, line 316) and `ops/plans/features.json` | No change to the card's words (they stay true); the board line is reworded below and the coordinator's tools carry it into the card. I did not touch the generated `features.json`. |
| [`ops/plans/T-4672-showcase-premades.md`](t-4672-showcase-premades.html), [`T-4770-reestimate.md`](t-4770-reestimate.html), `T-4266-release-range.py` | No change. Day phases (s4) is the multi-phase widget the displays line must handle; the re-estimate waits on new lines 5 and 8. |
| [`handbook/rules.md`](rules.html), [`handbook/HANDBOOK.md`](handbook.html), `log/rulings.md` | No change: the ruling is already recorded at 7:48 PM ET; HANDBOOK's "features not yet listed" is about decision 17. |
| `ops/v1_scope.json` | No change by me, and out of date: its 1.1 row still holds the "drag-and-drop Builder" and its 1.0 release reads 2026-12-15, both from before #270 A (11-13) put the Builder in 1.0. That is not this ruling's contradiction and the file is the scope owner's; I name it here so it is not lost. |
| `ops/milestones.json` (phase-d; row added 2026-12-10, T-6728, from Pernille's review) | No change here: its "what" still says the Builder's files are "locked in the code editor, with 'Edit by hand' and Undo", which the ruling replaces. ADR-008 section 22 does not move the milestones file, so its words change in a commit of their own, not in this plan; I name it here so it is not lost. |

</div>


### Open board lines read

All 274 open lines were scanned for "Builder", "editor" and "preview" (about 60 hit). Those that bear on the ruling are
under "Board lines" below. Read and found consistent, no change: T-6669 (the compiler; its base design document is
what the frame is made of), T-5817 (the refresh button, which stays in the frame), T-6323, T-6081, T-4281 (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> and
memory in the editor and the Builder), T-5663 (the test widget's "as code" case; the plan and docs rows are changed),
T-5830 and T-5829 (the Animation block), T-6108 (a Pro premade's Builder blocks locked without Pro: a Pro lock, not the
Builder lock), T-6454 (reworded, below), T-6712 and T-6713 (the timed screens and the themes), T-0389, T-0635, T-6076,
T-6077, T-6091, T-6677, T-4183, T-4190, T-5083, T-5434, T-5796, T-5816, T-5827 and the editor look and test lines
(T-0588, T-0630, T-0863, T-4592, T-5093, T-5326, T-5806, T-6282, T-6315, T-6596, T-6708, T-6709, T-6710).

## Lines already in progress that the ruling changes

- **T-6694** (Idris, step 3 of ADR-008 s19: the lock with "Edit by hand"): its lock, its "Edit by hand" button and its
  seen clause change. Its notes show the first editor save of a Builder file already turns the Builder off, which is
  close to the new rule. Reword the open part; the in-editor keeping of a design file is a new line (3) so that the line
  under review does not grow. Pernille's open M finding on BuilderKeep stands as it is.
- **T-6078** (Page preview): says documents/app/editor.md is "(new)"; it exists since T-6076. Reworded below.
- **T-0192** (the editor preview pane, unbuilt on main): gains the "always runs" clause and its tests.
- **T-6669** (blocked, the compiler): no change; the new Widget frame needs it.

## Board lines

The coordinator adds and rewords these from this list. IDs for new lines come from the board's `add`; I name each by
its title. Every new line has Reviewer: Pernille once per merge (Commandment 13) unless said, Model: Opus high, and
By: an Investor #325 c7330984689.

### Reword (8 lines)

1. **T-6694**. Title becomes: `Keep the Builder's files marked, fingerprinted and shown`. In the what-sentence replace
   `the lock in the code editor with "Edit by hand", the banner's Undo and "Back to the Builder" from the Builder's own copy;`
   with `Builder files marked, not locked, in the code editor (there is no "Edit by hand" button): the first edit of any
   Builder file shows "Editing turns off the Builder for this project. Undo puts the Builder's version back." (DRAFT) with
   Cancel before anything is changed; the banner's Undo and "Back to the Builder" from the Builder's own copy;`. In Done
   when replace `seen: on the iPhone 17e Simulator, a locked Builder file, Edit by hand and Undo;` with `seen: on the
   iPhone 17e Simulator, a Builder file opened marked and not locked, its first edit's warning with Cancel, then the
   Builder off and Undo; a data function edited with no warning;`. Targets and the docs page `builder-files.md` stay.
   *Note of 2026-12-10 (T-6728): the warning's words are "This edit turns off the Builder for this project. Undo puts the Builder's version back.", as the app shows them
   (`BuilderKeep.swift`, `Words.warning`) and ADR-008 section 22.2 quotes them; "Editing turns off" above was this
   plan's draft.*
2. **T-4477** (umbrella). In its Steps sentence replace `the code view and "Edit as code";` with `the code beside the
   blocks, one project for both tools;`. After `ADR-008 (the Builder) is written before any Builder code.` add `The
   Builder and the code editor work on one project together (an Investor #325 c7330984689): a new Widget or Page project
   starts with the Builder's frame, empty; only a project started from scratch never offers the Builder; previews always
   run, and the Builder's own display is the preview, with several displays and animations (ADR-008 section 22).`
3. **T-4186** (umbrella). In Done when replace `the preview pane draws the unsaved script as a widget;` with `the preview
   pane draws the unsaved script as a widget, in any project, whether the Builder is on, off or never offered;`.
4. **T-0192**. After `preview budget 2 s until measured.` add `The pane always runs, for any widget or Page file in the
   person's own project, whether or not the project has the Builder or a design file the Builder can read (an Investor #325
   c7330984689); with the Builder on, the Builder's own display is the preview and this pane is the one for code (ADR-008
   section 22.3).` In its tests add `the pane draws a widget file in a project with no Builder entry, with the Builder
   off, and beside a design file that does not read`.
5. **T-6078**. In Targets replace `documents/app/editor.md (new)` with `documents/app/editor.md (exists: T-6711 wrote its
   Builder and preview part; this line adds its Page preview part)`. In Done when replace `docs page documents/app/editor.md
   says so, with its code-drawn diagram.` with `docs page documents/app/editor.md, its Page preview part, with its
   code-drawn diagram; a Page previews the same way whether its project's Builder is on, off or never offered.`
6. **T-6084**. Replace `a widget with no Page has no configuration screen and opens the Builder (a Builder widget) or its
   code;` with `a widget with no Page has no configuration screen and opens the Builder when its project has the Builder's
   frame, else its code, each one tap from the other;`.
7. **T-4478** (umbrella, Pages). After `After the Builder in the plan's order;` add `a new Page project starts with the
   Builder's frame as a new Widget project does (an Investor #325 c7330984689), once the Page output kind exists;`.
8. **T-6454** (the Builder catalogue). After `from the L17 research note and the lines of the Foundations, Builder and Pages
   features,` add `the lock and "Edit by hand" entries being the first-edit warning of ADR-008 section 22.2 (no button),`.

### New lines (8: six build, one design, one plan)

1. `[build] Start every new Widget project with the Builder's frame` \| Idris, P1: a + sheet pick that includes Widget makes,
   with no question asked, the Builder's frame for each widget: the base design document (root, the corner layer with the
   refresh button, no content blocks), its compiled view, the manifest's `builder` entry on, the fingerprints; Script alone
   and From scratch make none, and show no Builder button, switch, banner or "Back to the Builder" anywhere; the project
   opens in the Builder once the canvas exists (`BuilderLanding`), with the code one tap away. The "With blocks" and "With
   Python" start texts in `screens.md` are retired. Done when: test: land:xc, where a Widget pick, a Widget and Script
   pick, a Script pick and From scratch each write what is said here (the frame equals the compile of the base document;
   the last two write no `builder` key and list no Builder entry); seen: on the iPhone 17e Simulator, each of those
   picks; docs page documents/app/new-project.md says so, with its code-drawn diagram. Targets:
   pywidget/ios/App/Builder/BuilderProducts.swift, pywidget/ios/App/Builder/NewProjectSheet.swift,
   pywidget/ios/App/Projects/ProjectsView.swift, documents/app/new-project.md, pywidget/docs/how-it-works/screens.md.
   Links: part of T-4477; needs T-6669.
2. `[build] Start every new Page project with the Builder's frame` \| Idris with Pernille, P2: as line 1, for a Page pick:
   the catalog's Page outputs (ADR-008 section 4, "Page with the Pages feature"), a Page's base design with no content,
   its compiled view and fingerprints, so that `page.py`'s stand-in is replaced by the frame when the Page output kind
   exists (the migration rule in `new-project.md`). Done when: test: land:xc, a Page pick writes the frame and a Page and
   Widget pick writes both; seen: on the iPhone 17e Simulator, a new Page opens in the Builder and in the editor; docs
   page documents/app/new-project.md, its Page part. Targets: pywidget/ios/App/Builder, pywidget/ios/App/Pages,
   pywidget/python/pywidget_builder, documents/app/new-project.md. Links: part of T-4478; needs line 1 and T-4478's
   Page output step.
3. `[build] Keep a design file edited in the editor, and offer to add a missing piece` \| Idris with Pernille, P1: ADR-008
   section 22.2. A design file edited in the code editor is saved, read with the strict reader and compiled in the save
   order of section 6; reading and compiling, it is kept with the Builder on, the view compiled again, new fingerprints,
   the Builder's own copy and a note ("The design was changed in the code editor. The Builder made the widget's code again
   from it.", DRAFT) with Undo; an open Builder reloads or asks, as for a change from outside. An edit that leaves it
   unreadable first says the edit turns the Builder off (Cancel or Turn off), or offers "Add it back" when the one thing
   wrong is a named piece with a default (its `version` or `catalog` line, its root, the corner layer): Pernille lists
   which. Never invents blocks or values. Done when: test: land:xc, where an edit that still reads is kept, one that does
   not asks and each answer ends as written, a missing piece is added back and the Builder stays on, and a data function
   edit never warns; seen: on the iPhone 17e Simulator, each of those, light and dark; docs page
   documents/app/builder-files.md, its design file part, with its code-drawn diagram. Targets:
   pywidget/ios/App/Builder, pywidget/ios/App/Editor, pywidget/python/pywidget_builder, documents/app/builder-files.md.
   Links: part of T-4477; needs T-6694.
4. `[build] Draw a widget that is code in the Builder's display, read-only` \| Idris, P2: with the Builder off or the project
   one the Builder can't edit, the Builder's display, when opened, draws the tree of the latest run; its pieces can't be
   picked or moved; it says "This widget is code." (DRAFT) and offers "Back to the Builder" where ADR-008 section 9 does.
   Done when: test: land:xc, the display draws a Builder-off widget and a widget with an unreadable design, and offers
   no editing; seen: on the iPhone 17e Simulator, light and dark; docs page documents/app/builder.md, its display part.
   Targets: pywidget/ios/App/Builder, documents/app/builder.md. Links: part of T-4477; needs the canvas step (ADR-008
   section 19 step 4).
5. `[build] Show and edit every display of a widget on the Builder's canvas` \| Idris with Maren, P1: ADR-008 section
   22.4. A widget or Page with several displays, such as Day phases (morning trains, a day view, evening trains, a night
   view), shows a strip of its named displays; picking one draws it at every size, light and dark, from the saved samples,
   and pieces are picked and edited on it in place; the display that would draw now is marked. The design file holds one
   or more displays per output; what switches between them is T-6712's declared phases and conditions, written into the
   design file and compiled as its "Builder blocks" section sets. No second preview. Done when: test: land:xc, a design
   with four displays, each picked and edited, compiled and drawn; Day phases built from blocks shows its four phases;
   seen: on the iPhone 17e Simulator, Day phases' four displays on the canvas, light and dark; docs page
   documents/app/builder-displays.md (new) with its code-drawn diagram. Targets: pywidget/python/pywidget_builder,
   pywidget/ios/App/Builder, documents/app/builder-displays.md (new). Links: part of T-4477; needs T-6712 and the
   canvas step (ADR-008 section 19 step 4).
6. `[build] Play and edit animations on the Builder's canvas` \| Idris with Maren, P2: ADR-008 section 22.5. An Animation
   block plays on the canvas at its own rate and loop with a pause control; Reduce Motion shows its still frame; changing
   its frames, rate or transition in the inspector changes the display that is playing; T-5640's measured limits apply; a
   tap action that steps or starts it works on the canvas as the sample's own. Done when: test: land:xc, a canvas with an
   Animation block advances frames at its rate, pauses, and shows its still frame under Reduce Motion; seen: on the
   iPhone 17e Simulator, an animation playing and edited in place, a screen recording on #325; docs page
   documents/app/animation-component.md, its canvas part, with its code-drawn diagram. Targets:
   pywidget/ios/App/Builder, documents/app/animation-component.md. Links: part of T-4477; needs T-5830 and the canvas step.
7. `[design] Redraw the Builder frames for one project with the code editor` \| Maren, P2: the frames 16, 17 and iPad 6 of
   [`pywidget/docs/design/ide/spec.md`](../pywidget/ide-spec.html) 11.9 (`draw_projects.py`, `qa-projects.json`) are drawn for "Start with Blocks or
   Code" and a read-only Code side with "Edit as Code". Redraw for the ruling: no start choice; Builder files marked and
   editable; the first-edit warning and the Add it back offer; the strip of displays; the animation play and pause; the
   read-only display of a widget that is code. Words for the DRAFT strings of ADR-008 section 22. Inside the approved
   visual direction. Done when: file: pywidget/docs/design/ide/spec.md "11.9" with the frames and the words named, no
   "1.2" and no "Edit as Code" left. Targets: pywidget/docs/design/ide/spec.md, pywidget/docs/design/ide/draw_projects.py,
   pywidget/docs/design/ide/qa-projects.json. Links: part of T-4477; behind the functional lines above (c7331458864).
8. `[plan] Re-estimate the Builder after the ruling` \| Ines with Idris, P2: size ADR-008 section 22's steps 12 to 16
   (lines 3 to 6 above and line 1), add them to the Builder row of `ops/plans/T-4266-release-range.py`, and report the
   effect on the likely release (now Thu 2027-07-15, range 2027-04-04 to 2027-12-01) to the Investors; no date moves
   before their letter. Done when: file: ops/plans/T-6711-builder-reestimate.md "Likely release". Targets:
   ops/plans/T-6711-builder-reestimate.md (new), ops/plans/T-4266-release-range.py. Links: part of T-4477; needs lines 3,
   5 and 6 sized by Idris.

Count: 8 rewords, 8 new lines, 16 lines in all.

## What needs an Investor's answer

None stops the work; each has the default written above, and I will follow the default unless told otherwise.

1. **The compiled Python.** I read "design files can be edited directly" as the design file (`blocks/*.blocks.json`) and
   kept the rule that the compiled Python is never read back, so its first edit warns and turns the Builder off. If
   Evan meant that some edits to the compiled Python keep the Builder on, that is read-back and reverses c7149027427 A.
2. **A Script-only project, and a project made before the frame exists.** Script alone is treated like From scratch
   (no Builder). A project made earlier with a hand-written `widget.py` is not offered a frame by line 1; whether to
   offer to start a design alongside it (never reading the old code) is open in line 3's notes.
3. **Files from someone else.** I read c7313195686 (a shared file previews only through its pictures unless it is blocks
   only) as standing, and "previews always run" as the person's own project. Say if that is wrong: running a stranger's
   Python in a preview was refused on security grounds.
{% endraw %}

</div>
