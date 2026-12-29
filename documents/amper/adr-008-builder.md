---
layout: "default"
title: "ADR-008: The Builder: blocks that compile, on the phone, to the widget&#x27;s own Python, one way"
section: "documents"
description: "The Builder is how someone who doesn&#x27;t write Python makes a widget. They pick pieces (text, a value from their data, a symbol, a gauge, a button), drop them onto the widget itself, where they snap into rows, columns and\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/build-plan/decisions/' | relative_url }}">← Decisions</a><a href="{{ '/documents/amper/adr-008-builder.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Decision</span><span>Day 41 · Tue Dec 1</span><span><code>pywidget/docs/decisions/ADR-008-builder.md</code></span></div><h1>ADR-008: The Builder: blocks that compile, on the phone, to the widget's own Python, one way</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
- Status: accepted, 2026-12-01, accepted by Ines (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span>), after Pernille passed 787bcf77c8 (the Python side: nothing left lets a stranger's file run code before Make It Mine; her two Lows go to step 2) and Maren's pass of the person's side. Proposed by Idris, 2026-12-01, T-6641, the first step of the Builder feature, T-4477; revised the same morning after Maren's and Pernille's reviews of 6bcd2b9e31, which passed neither, and again after their reviews of 7de6da4060, where Maren passed the person's side and Pernille did not pass the Python side; both passed 5af925d28e; then brought in line the same morning with the Investors' answers to Q1 and Q2, #325 c7312924712, and with an Investor's approval of the share-time pictures, #325 c7313195686; then after Pernille's review of fa5b4ad475, which passed Q2 and not the record: a stranger's preview runs with the project folder off the import path, share pictures have a scale, sizes and totals, a save checks the fingerprints first, and design files are read as UTF-8 only). Acceptance is the reviewers' (Pernille for the Python side, Maren for the person's side, Commandment 13) and then the chair's. Nothing here is built by this commit; no Builder code is written against this record until it is accepted (T-4477: "ADR-008 (the Builder) is written before any Builder code").
- For the chair: Q2 B's extra day in step 3 moves the likely release by one day, from Mon 2027-07-12 to Tue 2027-07-13. This record does not change `ops/milestones.json`; the release row moves only by its own dated line. Chair, 12-01: accepted with Q2 B, so the likely release is Tue 2027-07-13; `ops/milestones.json` moves in its own commit.
- Amended 2026-12-01 (Ines, chair, T-6711) by the Investors' ruling, #325 c7330984689 (an Investor, 7:48 PM ET): the Builder and the code editor work on one project together, not one or the other. Section 22 says what changes in sections 3 (item 5), 8, 9 and 19 (steps 3, 4, 5 and 7), and adds steps; where an earlier section differs from section 22, section 22 is right. Marked below with "Amended" where it bites.
- Amended 2026-12-02 (Idris, T-6807) by an Investor's "do it", #325 c7354015890 (1:09 PM ET 12-02), to the proposal c7352449012: the Builder edits the parts of one project screen (Widgets, Pages, Shared); a widget opens to its display, one Settings section and its files; a one-part project opens straight on that part; Edit Widget on the Home Screen shows the widget's Settings in 1.0. Section 23; where an earlier section differs, section 23 is right.
- Amended 2026-12-03 (Idris, T-7107) by an Investor's #325 c7397144921 (7:46 PM ET 12-03): a text's typeface, bold, italic and alignment; any piece's exact size in points, resized by its corners with an option to keep its proportions; and pieces placed anywhere, on a one-point grid. Built as catalog 1's style rows (minor 1; section 4.1's additive rule, no design-file version change; the root refuses a size or place in both readers). Sections 7 and 14 carry dated lines; the person's side is `documents/app/builder-canvas.md`, "Size, place and text style".
- Amended 2026-12-08 (Maren with Idris, T-7331) by an Investor's #325 c7427559648 (6:51 PM ET 12-04): the project screen already has a place for Live Activities and Controls, as two more groups of parts after Widgets, each opening on the Builder's Setup as a widget does, so adding them later is a new kind in one list and not a redesign. Section 25; nothing is built by it.
- Amended 2026-12-13 (Idris, T-8259) by an Investor's #503 answers c7641348847 and c7641389819 (8:33 and 8:35 PM ET 12-11), the T-8258 frames he approved (c7642558358, 9:39 PM ET 12-11), and an Investor's words typed into a Mac mini session (12:29 AM ET 12-13, `log/rulings.md`): the compiled view and the design file are view-only while the Builder is on and hand-editing starts only after Turn the Builder off in settings; Code lists the project's files; a function opens full screen with Run, its console and the live widget; a rename reaches the whole project after listing the places; one Builder per project, its parts picked from the title, Scripts among them. Section 26; where an earlier section differs, section 26 is right.
- Dated line, 2026-12-25 (Ines): decided, not built: the project screen and the parts picker go, and the Builder opens one item (an Investor, #503 c8083201232). [`ADR-015-home-items.md`](adr-015-home-items.html) changes sections 23, 25 and 26.
- Asked by: the Investors' answers that shape the Builder, each read where it is recorded (`log/rulings.md`, [`documents/restructuring/06-decisions.md`](../restructuring/06-decisions.html)):
  - #270 A (an Investor, 10:41 AM ET 11-13): 1.0 waits for the Builder; the firm release date is fixed at the Builder's first phone proof.
  - #276 A "for now" (10:50 AM ET 11-13): the Gallery holds only our premade projects, widgets and components; the Builder lets a person pick from premade components; sharing Python is for a later build.
  - #295 B (5:35 PM ET 11-14): no outside testers; the third phone proof is made by the company.
  - #300 A (5:21 PM ET 11-14): snap to layout on the live widget, every move also possible without a drag.
  - #325 c6982170889 (9:54 AM ET 11-18) and c6985066876 (rename B): display code in its own files; every dynamic value bound to a named output of a data function; a used output can't be deleted, and renaming it offers to rename every reference.
  - #325 c7141696226 (2:10 PM ET 11-24): every Builder widget starts with a refresh button in its top-right corner, movable to any corner.
  - #325 c7142863083 (2:58 PM ET 11-24): one-way editing, replacing two-way (#287 C); Gallery items offer Get and View; a component library per person. Its clause that a hand edit inside what the Builder can show keeps the Builder working was replaced by the next answer.
  - #325 c7149027427 (7:55 PM ET 11-24), option A, strict, answering c7148866478: no read-back of hand edits; a hand edit by any amount, caught by a fingerprint, turns the Builder off for the project, with Undo; Builder files are highlighted and locked in the editor with a warning, and can be shown or hidden in a project's file list. The company settled the lock as "(b), the warning offers a way out" ([`documents/restructuring/03-structure.md`](../restructuring/03-structure.html) s3; T-5819). For a design file changed outside the app, the answer below (Q2 B) updates it.
  - #325 c7249905259 (10:12 PM ET 11-28): a new project assumes the Builder and starts from the products picked.
  - #325 c7250545393 (11:15 PM ET 11-28), choice A: a Test button on each data function, a saved sample, the Preview from sample values.
  - #325 c7278302723 (7:20 AM ET 11-30): a script that can run inside the widget runs there by default; the Builder says when it can't, and its preview and test check it.
  - #410 C (7:42 PM ET 11-30): today's themes are free; the theme editor is Pro.
  - #414 c7311254926 (7:31 AM ET 12-01): until close to release, a passing Simulator test is enough proof for an accessibility feature; accessibility comes after the normal functions.
  - #325 c7312924712 (an Investor, 8:37 AM ET 12-01), answering this record's section 18: Q1 A, a blocks-only file from someone else draws its preview before Make It Mine (buttons inert, no network, labelled as the sender's sample); Q2 B, a design file changed outside the app keeps the Builder on while the change is still in the Builder's format. The same comment proposed screenshots or recordings in shared files; the Operator's reply (c7312946601) recommended app-made pictures at share time, which he approved in the next comment.
  - #325 c7313195686 (an Investor, 8:47 AM ET 12-01): "Live preview shows for Builder-compatible builds, and all others must use only the generated screenshots/screencaps as a preview." A blocks-only file draws its live preview (Q1 A); every other shared file shows only the pictures the app made when it was shared, each size, light and dark, labelled as the sender's; no sender-made images or video (sections 9 and 11; section 19, step 10).
  - #325 c7330984689 (an Investor, 7:48 PM ET 12-01): the Builder and the code editor are used together; a new build with a Page or Widget gets the Builder's frame, empty; code stays editable within limits; previews always run; the Builder's own display is the preview and copes with several displays and animations; only a project started from scratch never offers the Builder (section 22).
- Sits on: ADR-001 (scope; its Builder row and s6), ADR-002 (the view tree, with the 11-13 amendment's `k` key and checker per output), ADR-006 (s4's compiler rule, 13.3, 14.2 and 14.3), ADR-007 (where a widget's Python runs; s4, s5, s6), ADR-011 (widget actions), ADR-012 (the project folder and manifest; its `formats.blocks` and reserved `builder` key). Draft it grows from: [`pywidget/docs/research/L17-builder.md`](l17-builder.html) (L17).
- Checked at 5ac9b67262 against the Builder code on main: `pywidget/ios/App/Builder/` (`BuilderCanvasLayout.swift`, `BuilderProducts.swift`, `BuilderPlace.swift`, `BuilderPreview.swift`, `DataTest.swift`, `DataTestView.swift`, `NewProjectSheet.swift`), `pywidget/python/pywidget_ui/__init__.py`, `pywidget/ios/App/Runtime/_pywidget_runtime/limits.py`, [`pywidget/docs/design/bridge-contract.md`](bridge-contract.html) (v5.19 to v5.21). For people: `documents/app/builder.md`.

## Plain summary (for the Investors)

The Builder is how someone who doesn't write Python makes a widget. They pick pieces (text, a value from their data, a symbol, a gauge, a button), drop them onto the widget itself, where they snap into rows, columns and layers, and set each piece's look in a style panel. Every widget starts with a refresh button in its top-right corner, which they can move to any corner.

What they build is saved as a small design file that holds only the pieces and their settings, never code. Each time it changes, the app turns it into ordinary, readable Python on the phone, with the same tools a programmer's widget uses, and that Python is what runs: in the preview, and on the Home Screen. So a Builder widget is a normal widget, with the same limits and the same look.

The Python is always visible. In the code editor a Builder file is shown highlighted and locked, with "Made by the Builder. Change it in the Builder." A person who wants to change it by hand can, with "Edit by hand", after a warning that this turns the Builder off for that project; Undo, or "Back to the Builder" later, puts the Builder's version back. Python never turns back into blocks. As you answered (Q2 B), a design file changed outside the app (in Files, on a Mac) keeps the Builder on when the Builder can still read it: the app makes the widget's Python again from it and says so, with Undo. A design file it can't read, or any change to the Python it wrote, turns the Builder off in the same way as Edit by hand. A person's own data scripts stay ordinary Python, editable at any time without touching the Builder, and appear in the Builder as one block each.

*Amended 12-01 (section 22): there is no locked file and no "Edit by hand" button. A new project with a Widget or a Page starts with the Builder's frame, empty, and the Builder and the code editor open the same project. A design file edited in the editor that still reads is kept with the Builder on; the first edit to the compiled Python, or to a design file that no longer reads, says first that it turns the Builder off, with Undo. The Builder's own display is the preview. Only a project started from scratch never offers the Builder.*

Each person has a component library: the components that come with the app, ones they saved themselves ("Save as component"), and ones taken from their other projects. A Gallery item offers Get (your own copy, Builder on) and View (its files and its Builder view, read only, from which a part can be saved as a component). Projects and components pass between people only as files.

You answered both questions of section 18 on 12-01 (#325 c7312924712). Q1 A: a blocks-only file from someone else draws its preview before the person makes it their own, with its buttons doing nothing, no network, and the drawing labelled as the sender's. Q2 B: a design file changed outside the app that the Builder can still read keeps the Builder on, as above. You then approved pictures of the widget inside a shared file (#325 c7313195686): a blocks-only file draws its live preview; every other shared file previews only through the pictures the app made when it was shared, one per size in light and in dark, labelled as the sender's. No picture or video the sender made is shown. This is in the sharing step.

## 1. Context

The Builder is in 1.0 (#270 A) and is phase D's whole subject. L17 drafted it in October as a list editor for a later version; since then the Investors have chosen snap-to-layout editing on the live widget (#300 A), one-way editing, strict, in place of two-way (#325, 11-24), with a design file changed outside the app kept when the Builder can still read it (Q2 B, 12-01), a component library per person, Get and View in the Gallery, the refresh button every Builder widget starts with, and the data functions every bound value comes from. Several Builder steps are already on main ahead of this record (section 2), because the Investors asked for them directly; this record is written to match them, and says plainly where it changes one.

What the record must settle before any block code: the shape of the design file, so the fingerprint and sharing can rely on its bytes; the compiler's safety rule (ADR-006 s4), so a design file stays data; how one-way editing looks in the editor; where every limit is enforced; and the order of the later steps.

## 2. What is on main already


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. What is on main already, scrolls sideways" style="--tw:1257px" markdown="1">

| Part | Where | What it does today | What this record does with it |
|---|---|---|---|
| New project by product (T-6069) | `BuilderProducts.swift`, `NewProjectSheet.swift` | + makes a project from the picked products, each with a bare starting file (`widget.py` for a widget) and a format 2 output; it opens the editor through `BuilderLanding`, the stand-in until the canvas exists | Kept. Once the compiler lands, a widget's starting file is the compiler's output of the base design document (section 7), and `BuilderLanding` opens the Builder. The hand-written Swift starting text is retired in that step; its tests become golden tests of the compiler |
| Corner layout (T-5817 slices 1 and 2) | `BuilderCanvasLayout.swift`; `BuilderProduct.widget.startingText` | The base widget holds one refresh button at `topTrailing`; a drag ends in the nearest corner (`snap`), and the same move is possible without a drag (`move`); `BuilderCorner` raw values are fixed because projects will store them; the starting file draws `ui.RefreshButton()` in the layout's corner | Kept as the design file's corner layer (section 3); the raw values are the document's values |
| Where a widget runs (T-6323 slice 1) | `BuilderPlace.swift`, `SendLane.runs` | Says "In the widget" or "In the app, because ..." by the send's own rule, over the view and its data files | Kept; the editor shows it (section 8). Its size half arrives with the whole-widget run |
| Data function tests (T-6081) | `DataTest.swift`, `DataTestView.swift`, contract s7 "Data function test" (v5.20) | A Test button per data function: live, saved sample, no network, service error; the first good answer is saved as the sample | Kept; the custom block (section 10) and every bound value use these samples |
| Preview from samples (T-6081 slice 3) | `BuilderPreview.swift`, contract s7 "Bound widget run" (v5.21) | A preview run draws a bound widget from its data functions' saved samples, in the states `sample`, `empty` and `long` | Kept; the live preview (section 8) is built on it |
| The Animation component is Pro (T-5829) | `pro-flags.json` `entitlements.components`, `ProGates.isComponentLocked` | A widget using `ui.Animation` draws the Pro card until Pro is bought | The catalog's Pro column reads the same row (section 4) |

</div>


Not on main: a block document, a catalog, a compiler, the canvas view, the code editor's locked mode, and the component library. `ProjectStore` admits `.py` names only.

## 3. Decision

1. **A design file per Builder output**, `blocks/<output>.blocks.json`: JSON holding block names from one catalog and typed settings, never code or expressions (section 4; since T-9946 one list of formulas, section 28). The project's `pywidget.json` names it and keeps the Builder's fingerprints under the `builder` key ADR-012 reserved (section 4.3).
2. **One catalog** in Python, `pywidget_builder.catalog`: one row per block, read by the palette, the settings form, the style panel, the compiler and the tests (section 5).
3. **The compiler is Python and runs in the app's own interpreter** on the device, on the app's one run queue (ADR-007 s4.2). It builds the output's view file from `ast` nodes, never by pasting text, so no setting can become code (ADR-006 s4). The same document, compiler and runtime always give the same bytes (section 6).
4. **What runs is the compiled file**, the same file in the preview and on the Home Screen: the preview runs it in the app; the widget runs it in the widget or the app by ADR-007's rule. The keys that tie a drawn piece to its block are written into that file, not added on preview runs (section 6). A Builder widget is a normal widget with a normal view tree (ADR-002); there is no Builder-only format or renderer.
5. **One way, strict for code** (c7149027427 A, with Q2 B for design files). *Amended 12-01, section 22: "locked" and "Edit by hand" below are replaced by the warning at the first edit.* The Builder owns two files per output: the design file and its compiled view. Both show highlighted and locked in the code editor. "Edit by hand" unlocks them after a warning that it turns the Builder off for the project, with Undo and later "Back to the Builder". A compiled view is never read back: any change to one that the Builder did not write, by any amount, in the app or outside it (Files, a Mac, a restored backup), turns the Builder off for the project in the same way. The design file is the only file ever read back, and only from outside the app and only when it reads strictly against the catalog (section 4.1) and compiles: then the app compiles it again, writes new fingerprints and keeps the Builder on; a design file that doesn't read turns the Builder off (section 9). *Note of 2026-12-10 (T-6728): since section 22.2, "only from outside the app" no longer holds. A design file edited in the app's code editor that still reads and compiles is kept the same way, with the Builder on; one the edit leaves unreadable is offered "Add it back" when its one fault is a named piece the app can write with its default, and the Builder stays on. The compiled view is still never read back.*
6. **The canvas is the live widget** (#300 A): pieces snap into rows, columns and layers, and the corner layer holds the refresh button and any other corner piece; every move has a named action without a drag (sections 7, 13).
7. **Premades are made of blocks** where the catalog can draw them, with their data functions as built-in Python components; the Gallery's View and Get rely on it (section 7a).
8. **A custom block** wraps a person's own data function (a source), and later a hand-written view, as one block the Builder never rewrites (section 10).
9. **Components**: a source, a view or the pair, in `components/<name>/` with `component.json`; a library per person (built-in, mine, from my projects); inserting copies; "Save as component" checks it; sharing is by file only (section 11).
10. **Limits are checked while building**, with the widget's own numbers (section 12). Accessibility is part of every move from the start and is proved on the Simulator for now (#414; section 13).

## 4. The design file

### 4.1 Shape

Shown in reading order; the file itself is written with sorted keys (below).

```json
{
  "schema": "pywidget.blocks",
  "version": 1,
  "catalog": 1,
  "output": "today",
  "root": {"id": "5b1d…", "block": "layers", "children": [
    {"id": "9a0c…", "block": "column", "set": {"spacing": 6, "align": "leading"}, "children": [
      {"id": "1f2e…", "block": "text", "set": {"text": "Today"}, "look": {"font": "headline"}},
      {"id": "77c4…", "block": "value", "title": "Temperature", "set": {"bind": "temp", "format": "number", "unit": "°"},
       "look": {"font": "largeTitle", "foreground": {"role": "primary"}}}
    ]},
    {"id": "0d3a…", "block": "refresh_button", "corner": "topTrailing"}
  ]}
}
```

- **Blocks**: `id` (a lower-case UUID the app writes once, unique within the document; the compiler writes it as the node's ADR-002 `k`, section 6, and it is BuilderComponent's id today), `block` (a catalog name), `title` (optional: the person's own name for the piece, text of at most 80 scalars, shown in the Layers list and in the block's comment in the compiled file; absent, the catalog's label is used), `set` (its settings), `look` (style rows, section 14), `show_on` (the widget sizes it draws at; absent means all), `children` (container blocks only), `corner` (pieces in the root layer's corner slot only; `BuilderCorner`'s four raw values). Every block that enters a document as a copy (a component or a Gallery View part inserted, a block duplicated, a paste) gets fresh ids for itself and every block inside it, so the same component inserted twice gives two sets of ids, and each `k` in the compiled tree names one block (tap-select and the line map rely on it).
- **Values are typed by the catalog row**, never free: text (at most 500 scalars, no control characters, no lone surrogates), integer and number (finite, within the row's range; `true` and `false` are neither), bool, one of a closed list, a theme role or a colour (`#rrggbb` with an optional dark variant; since T-13057, minor 50, it may keep the theme role it was, as `{"role", "color", "dark"}`: the colour is drawn, and the role gives only its strength in Tinted and Clear), an SF Symbol name from the bundled list, a date, a `bind` name (one of the output's `bind` names in `pywidget.json`, ADR-012 s4), an action (ADR-011's value, read by its reader), an asset path inside the project's `assets/`. **No value is code, a formula or an expression** (ADR-006 13.3 item 2); since T-9946 one list beside the blocks, `formulas`, holds formulas (section 28). A value that changes at run time comes only from a `bind` name, so every dynamic value is bound to a named output of a data function (#325 c6982170889).
- **Read strictly.** The bytes are UTF-8 and nothing else: a file that doesn't decode as UTF-8, or that starts with a byte order mark (`EF BB BF`), is unreadable. Both readers decode first and parse the text after (Python's `json.loads` and Swift's `JSONSerialization` would otherwise take UTF-16 or UTF-32 bytes, and Python's would take a BOM), so a file in another encoding never reaches the JSON parser. Unknown keys, a key repeated in one object, an unknown block, a block `id` used twice, a wrong type (a bool where an integer or number belongs, a string holding a lone surrogate, written as a `\ud800`-style escape) or a value out of range make the file unreadable, with one plain message naming the block ("The block “Weather icon” has a size the Builder can't use.", DRAFT). These rules are also what a design file changed outside the app must pass to be kept (section 9, Q2 B). A `catalog` or `version` newer than the app's is refused with ADR-012's `newer_format` words for the part (`formats.blocks`). Additive within a catalog major: a new block or setting raises the catalog's minor and an older app refuses only documents that use it.
- **Older versions.** The app keeps a reader for every `version` and `catalog` it ever wrote (1.0 has one of each). An older document is read by its own reader and shown as it is; it is rewritten in the current version only when the person next changes it in the Builder, in the same save that compiles its view again, so opening or listing a project never rewrites it. A change that the newer reader can't read forward is a new major, and the step that makes it writes its migration with a golden test per old fixture.
- **Canonical bytes, one writer.** Python makes the bytes: `pywidget_builder` serializes the document with sorted keys, two-space indent (T-4477 round 3: a Shape's own `points` on one line, about 14 bytes a point where the indent cost up to 120), UTF-8 (not ASCII escapes) and a final newline, so its bytes change only when its content does. Swift holds the document while the person edits and sends it as JSON to each compile run; it never serializes the file itself. `ProjectStore` writes the bytes the run returns, unchanged, in one atomic replace (section 6, "When it runs"). Swift's reader only reads, by the same strict rules, and step 1's shared fixture table keeps the two readers agreeing. The fingerprint (4.3) relies on this. The one file the app fingerprints without having written it is a design file kept from outside the app (section 9, case 2), whose bytes stay as its owner left them until the next Builder edit.
- **<span title="A measured fact that holds a grade below a letter, however good the rest is.">Caps</span> (provisional, set at the catalog step from the premades' largest documents, then kept):** 256 KiB, 400 blocks, 12 levels. Over a cap, the editor stops adding and says why; a file over it is unreadable.

### 4.2 Names and the binding

The design file names data only by `bind` names. The manifest's `outputs.<name>.bind` maps each to `".<output>"` (ADR-012 s4), and the reference check guards it: a used output can't be deleted, and a rename offers to rename every reference (B, c6985066876). Design files are references too: the check reads every design file of the project, and the rename offer rewrites them and compiles again. A `value` block whose `bind` has gone is shown on the canvas with "No data" and its message, never dropped.

### 4.3 In `pywidget.json`

ADR-012 reserved `builder` for this record and listed `formats.blocks`. Format 2 already keeps the key and reads nothing in it; this record fills it:

```json
"formats": {"tree": 1, "actions": 1, "blocks": 1, "bind": 1},
"builder": {
  "on": true,
  "show_files": true,
  "designs": {"today": "blocks/today.blocks.json"},
  "files": {
    "blocks/today.blocks.json": {"sha256": "<hex>"},
    "widget.py": {"sha256": "<hex>", "compiler": "1.0", "runtime": "3.15.0"}
  }
}
```

- `designs` maps a widget output to its design file; the output's `view` is the compiled file (for a project made with +, `widget.py` today; the Builder never moves it).
- `formats` keeps ADR-012's keys: `actions` when an output has `tap` or `buttons` (ADR-012 s9), and `blocks` when the project has a design file.
- `files` holds, for each Builder file as the Builder last wrote it (or, for a design file, last kept it from outside, section 9), its SHA-256; for a view, also the compiler version and the Python runtime (`sys.version_info[:3]`) that wrote it. The versions are kept per view, because views are compiled again one at a time (section 6) and `ast.unparse` can change between runtimes. The same two versions are in the view's own header (line 2).
- `pending` has the shape of `files` and is present only while a save is being written (section 9, "A save cut short").
- `on` is the project's Builder switch (section 9); `show_files` is the file list's switch (shown by default, c7149027427).
- Written only by the app, in the manifest's one atomic write; runs can't write it (ADR-012 s4's file check). A missing or unreadable `builder` means the Builder is off for the project, never a refusal of the project.

## 5. The catalog

One table, `pywidget/python/pywidget_builder/catalog.py`. Each row: the block's name, its group, the `pywidget_ui` call it compiles to, its settings (name, type, default, range), the style rows it takes, the outputs it may appear in (widget now; Page with the Pages feature, through ADR-002's checker per output), whether it is Pro (`pro-flags.json` `entitlements.components`, read by `ProGates`), and the key of its label in Maren's words. Swift reads a JSON export of the table that is checked in, and a test fails when the two differ (as `pro-flags.json` and its contract are kept in step today).

**1.0's groups** (L17 s2, reshaped by #300 A):


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 5. The catalog, scrolls sideways" style="--tw:748px" markdown="1">

| Group | Blocks | Compiles to |
|---|---|---|
| Layout | Row, Column, Layers, Space, Divider | `ui.HStack`, `ui.VStack`, `ui.ZStack`, `ui.Spacer`, `ui.Divider` |
| Content | Text, Value (a bound output shown as text, number, date or timer), Symbol, Image (a project asset), Gauge, Progress, Shape | the matching nodes of ADR-002's catalog |
| Controls | Refresh button, Button (with an ADR-011 action) | `ui.RefreshButton()`; `ui.Button` with its action |
| Recipes | Ring, Sparkline, Bars | calls to a public recipe module, if Pernille and Maren make one public (L17 Q4); until then these are not offered |
| Motion (Pro) | Animation | `ui.Animation` (its inspector is T-5830's) |
| Data | one block per data function of the project (a custom block, section 10) | the `bind` entries; nothing in the view |

</div>


**Style is rows, not blocks** (L17 Q3, Maren's to confirm): padding, frame, background, foreground, font, corners, shadow, opacity, written by the compiler in one fixed order, since SwiftUI's order changes the picture and a non-coder should not need to know it.

**Growth rule**, as ADR-002 ruling 1: a block enters the catalog when a premade or the base widget needs it, with its row, its golden test and its renderer fixture. Brought-in fonts wait on the one-day phone check (#300 A).

## 6. The compiler, in the app's own Python

- **Where.** `pywidget/python/pywidget_builder/`, bundled into the app's runtime beside `pywidget_ui`. It runs in the app's interpreter, on the one run queue, as part of a preview run or a save. Never in the widget extension: the extension draws trees and runs sent files only (ADR-007).
- **Input and output.** A design file and the output's `bind` in; the text of the view file and a map from each line to its block id out. The view has the shape every widget view has, with `draw(data)` taking the bound values (ADR-012 s4 "How a bound widget runs").
- **Readable.** One statement per block, in block order, under a comment naming the block (its `title`, or the catalog's label). Lines 1 and 2 are fixed text that no document can change: "# Made by the PyWidget Builder. Change it in the Builder." and "# Compiler 1.0, Python 3.15.0." (our own version strings). The design file's name is on line 3. Python reads a coding declaration only from lines 1 and 2 (PEP 263), so no block text can reach them, and a `title` such as `coding=latin-1` can't change how the file's strings are decoded.
- **Safe by construction** (ADR-006 s4; L17 s2): every value enters as an `ast.Constant`, written by `ast.unparse`. Comments are the one place text is pasted: every character that is not `str.isprintable()` becomes a space, and a comment is at most 80 characters. No string from a document ever becomes a Python name, attribute or keyword: the compiler invents every name (`value_1`). Each node a block makes carries `k="<block id>"`, an `ast.Constant` whose id has passed the UUID pattern. An asset path or a module name passes a strict pattern or the document is refused.
- **`k` in `pywidget_ui`.** Today no `pywidget_ui` node takes `k`. Step 2 adds it (section 19): every node accepts `k=`, a string of at most 64 characters, written into the tree and ignored by renderers (ADR-002 amendment item 3, with its renderer fixture test). Writing it into every compiled view, not on preview runs only, keeps the file the preview runs and the file the widget runs the same. Its cost is about 45 bytes per node in `tree.json`, under 20 KB at the 400-block cap, counted against the drawing's 512 KiB like any other byte.
- **Deterministic.** The same document, `bind`, compiler version and runtime give the same bytes. `ast.unparse` can change between Python releases, so the runtime is part of what a view records (4.3), golden files are pinned to the bundled runtime, and a runtime update regenerates them in the same commit. Nothing compares views made on different runtimes by their bytes: Make It Mine compares syntax trees (section 9).
- **Tests that must stay.** Golden files per block and per premade. L17's 15 hostile values, plus coding declarations (`# -*- coding: latin-1 -*-`, `vim: set fileencoding=latin-1`) and line and paragraph separators, as settings, as `title`s and as asset names, each checked three ways against the same document with plain values: the module's `ast.dump`, with every `ast.Constant`'s value masked, is identical; the number of `COMMENT` tokens (`tokenize`) is identical; and every constant reads back equal to the value that was set. A property test over random valid documents: it compiles, the file parses, `ui.validate` passes the tree, and two processes with different `PYTHONHASHSEED`s write the same bytes. A refused document never writes a file. **A stranger's preview imports nothing from the folder**: a blocks-only folder holding a planted `pywidget_ui.py` (and a planted module for every other top-level name the compiled view or `pywidget_ui` imports, each writing a marker file when imported) is previewed, and the test passes only when the drawing is made, no marker exists, and the run's `sys.path` and working directory hold no path inside the folder; the same folder with a `.py` file added is refused as not blocks-only before any compile.
- **Errors land on blocks.** A run's error carries its line (`ViewTreeError.lineno`, traceback frames); the line map turns it into a block id, and the canvas rings that block with the message.
- **When it runs.** On every edit (for the preview), and on save. A run returns the design file's canonical bytes, the view's text and the line map; it writes nothing. `ProjectStore` writes a save in a fixed order, each step an atomic replace: the manifest with `builder.pending` (the new fingerprints), the design file, the view, then the manifest with `pending` moved into `files`, and the Builder's own copy of the design (section 9). The manifest, design file and view can't be one atomic step, so a save cut short between them is found and finished, never taken for a hand edit (section 9). **A save never writes over a change it hasn't seen.** The whole save is one coordinated write on the project folder (`NSFileCoordinator`, so Files and any other coordinating writer wait for it), and inside it, before the first write, the app reads every Builder file of the output (a coordinated read) and checks its fingerprint against `files` (or `pending`). All matching, the save goes ahead. A file that doesn't match was changed outside the app while the Builder was open: nothing is written, section 9's cases decide (case 2 for a design file that still reads beside an untouched view, case 3 otherwise), and the editor follows them (section 9, "An open Builder"). The fingerprint check at listing and before a send reads the same way. A writer that doesn't coordinate (a Mac's sync, say) can still land between the check and the writes; the next fingerprint check finds that as an outside change, by the same cases, so it is never lost silently, only found one check later. An app update with a newer compiler or runtime does not rewrite anyone's widget by itself: a view keeps running as written, with the versions it records, and is compiled again only when the person next changes that design in the Builder.

**Phone proof 1** (05-timeline s2; it fixes the release date, #270 A): on an Investor's iPhone, in an internal TestFlight build, the compiler runs in the app's own Python (3.15, not the Mac's 3.9 L17 probed), the goldens and the hostile values pass, and a widget compiled on the phone is placed and draws.

## 7. The canvas

- **The live widget is the canvas**, drawn by the same renderer the Home Screen uses (`TreeView`), at the chosen size's real point size, light or dark. Each piece reports the block it came from by the `k` the compiled file wrote (ADR-002 amendment item 3; section 6), so a tap selects the block.
- **Snap to layout** (#300 A; Maren's variant 1, `design/builder-dnd/README.md`): a piece dragged from the palette or from the widget lands in a row, a column or a layer; the container under the finger lights and a bar shows the place. The room-making redraw during a drag is Swift's own, from the last tree; the drop changes the document, and the compiled preview follows (section 8). Free placement (variant 2) is not in 1.0. *Amended 12-03 (T-7107, #325 c7397144921): a piece on the widget's own layer, or a corner piece, rests where it is let go, as `x` and `y` style rows in whole points from where the layout puts it; snapping into rows and columns stands.*
- **The corner layer.** The root block is a Layers block whose corner slot holds corner pieces: the refresh button at `topTrailing` in every new widget (c7141696226), moved by a drag that ends in the nearest corner or by a named move. This is `BuilderCanvasLayout` as built; its four raw values are the document's.
- **Sizes.** One document draws every size the output supports. A piece can be hidden at a size (`show_on`), which compiles to `ui.When("family", …)`. The canvas switches size; a piece that overlaps or clips at a size with the long sample is marked there.
- **The Layers list** shows the same tree and takes the same actions: the second way in, and the precise one.

### 7a. Premades as blocks

The premades are the proof that the Builder can make good widgets (an Investor, #41 c6938306456, 11:26 PM ET 11-16). Each free premade's display is rewritten as a design file, and its fetching code becomes a built-in Python component (a custom block of ours), so the catalog needs no special block per premade (05-timeline s2). A premade enters the Gallery as blocks when its compiled tree equals today's tree for its sample data at every size, ignoring `k`, or Maren accepts each listed difference. One that needs a part the catalog does not have yet (the dice's tap flipbook, for instance) stays Python, is listed with the reason, and the catalog grows by the rule in section 5 before it is left out of 1.0's blocks. Get gives the person a copy with the Builder on; View shows its files and its Builder view read-only.

## 8. The block editor and its live preview

*Amended 12-01 (section 22.3 to 22.5): the canvas is the preview, there is no second preview inside the Builder, and the canvas shows each of a widget's displays and plays its animations.*

- **Screens.** The canvas on top with the chosen piece ringed (#291's Builder stage); under it, the palette (from the person's library, section 11), the settings form for the chosen block, and the style panel. On iPad: palette and layers on the left, the widget in the middle, style on the right (Maren's frames 1 and 2). Words and look are Maren's; every screen uses the theme layer's tokens.
- **Live preview.** Each edit sends one preview run: compile and run in the same queue turn, with the data functions' saved samples (`BuilderPreview`, contract v5.21), so it needs no network and gives the same picture every time. Edits made while a run waits are folded into one (the latest document wins). The states `sample`, `empty` and `long`, and the error card, are one tap away, at every size in light and dark (c7250545393 A). *Note of 2026-12-10 (T-6728): the live preview is the canvas (section 22.3 (b)): each preview run redraws the canvas of section 7, and the sizes, light and dark, and the states act on it; there is no preview pane in the Builder.*
- **The bound for phone proof 2.** On an Investor's iPhone, from a block change to the redrawn preview, with no other run waiting, over 50 edits of a 40-block document: median at most 150 ms, 95th percentile at most 300 ms. L17 measured 14.3 ms median for a tiny script on the Simulator; nothing is measured on a phone yet. If the bound is missed, the fallback is L17's: lower blocks to a tree in Swift for the instant redraw, confirmed by the Python run, with a test that both trees are byte-equal for every catalog fixture (about one more slot week).
- **Where it runs.** The editor shows `BuilderPlace`'s answer, "In the widget" or "In the app, because …", and the whole-widget run (T-6081) shows its memory and time against the widget's limits (section 12; c7278302723).
- **Undo** in the editor is the document's history for the session; it never goes back past Edit by hand (section 9).

## 9. The code view, "Edit by hand" and one-way editing

*Amended 12-01 (section 22.2): where this section says a Builder file is locked and has an "Edit by hand" button, read instead: it opens editable with the Builder's mark, and the warning "Editing turns off the Builder for this project. Undo puts the Builder's version back." comes at the first edit of the compiled Python or of a design file that no longer reads, as the same single action; a design file edited in the editor that still reads is kept, like case 2. Everything else here stands.* *Note of 2026-12-10 (T-6728): the warning's words are "This edit turns off the Builder for this project. Undo puts the Builder's version back.", as section 22.2 quotes them and the app shows them (`BuilderKeep.swift`, `Words.warning`); "Editing turns off" in the amendment above was a draft.*

What the Investors chose: one way, strict (c7149027427 A, which replaced c7142863083's read-back clause), with the lock settled by the company as (b) (03-structure s3, T-5819), and one exception for design files changed outside the app (Q2 B, c7312924712). Python is never read back, whether it is changed in the app or outside it. A design file is read back only when it was changed outside the app and still reads strictly; inside the app, Edit by hand turns the Builder off before any change is made.

- **Builder files are visible.** The design file and the compiled view are listed in the project's files with the Builder's mark, and the project's switch (`builder.show_files`) hides them; shown by default. The code behind every block stays visible (ADR-001 s2).
- **Locked in the code editor.** A Builder file opens read-only, highlighted, with "Made by the Builder. Change it in the Builder." and one button, **Edit by hand**. The button leads to a warning that says what it does: "Editing by hand turns off the Builder for this project. Undo puts the Builder's version back." (DRAFT words for Maren). The Builder's menu has the same "Edit by hand", leading to the same warning; the action has no second name. The code view is also reachable from the Builder: choosing a block lights its lines, and a tap on a line chooses its block (the line map).
- **Edit by hand.** After the warning, the project's Builder files unlock, `builder.on` becomes false, and a banner offers Undo. The banner stays on the project page until the person closes it or chooses Undo; it never times out, so nobody using VoiceOver or Switch Control is rushed. After it is closed, "Back to the Builder" on the project page does the same. From then on the compiled views are ordinary Python the person owns.
- **The Builder's own copy.** Each save also keeps a copy of every design file as the Builder wrote it, in the app's Application Support, outside the project, keyed by the project. It is used only if it matches the file's fingerprint; when it is missing or stale while the design file still matches its fingerprint (a save cut short before the copy), the app writes it again from the design file. A design file kept from outside (below) becomes the new copy, and the copy before it is kept until that change's note is closed, for its Undo. The app never changes it while the Builder is off. A copy is deleted with its project (deleted in the app, or found gone when projects are listed), and a design file's copy is deleted in the save that removes that design from the project (its output removed in the Builder); otherwise it is kept, while the Builder is off too, since Undo and "Back to the Builder" need it.
- **Undo and "Back to the Builder"** put every Builder file back as the Builder last wrote it: the design files from that copy, the views compiled again from them, then the fingerprints, and the Builder on. If any Builder file was changed since, it first says how many lines in which files will be lost (DRAFT words for Maren). Nothing built in blocks is lost either way. Where this phone has no matching copy (a project brought from another phone) and a design file no longer matches its fingerprint, "Back to the Builder" is not offered for that project, and the project page says why.
- **What never turns the Builder off.** Editing a data function or any other ordinary Python file (backend scripts, helpers, a custom block's file); changing settings in the Builder's settings form; an app update with a newer compiler or runtime (section 6); a design file changed outside the app that still reads (case 2 below).
- **A change made where the Builder can't stop it** (Files, a Mac, a restored backup) is found by the fingerprints, checked when the project is listed and before any widget send:
  1. **A save cut short is not a hand edit.** While `builder.pending` is present, each Builder file is the app's own if it matches its `files` fingerprint (not written yet) or its `pending` one (written). When every file is, the app finishes the save: it compiles the design file again where its view did not land, writes that view with this compile's fingerprint and versions, and moves `pending` into `files`; or it drops `pending` when none of the save landed. A save whose last manifest write was lost still has `pending`, so it is finished the same way. None of this turns the Builder off.
  2. **A design file changed outside the app that still reads is kept** (Q2 B). When a design file matches neither its fingerprint nor a pending write, and its view still matches its fingerprint or a pending write of the app's own, the app reads the design file with section 4.1's strict reader (every `version` and `catalog` this app has a reader for, the caps included) and compiles it. Both passing, it is taken as the new design, in the save order of section 6: inside the same coordinated write as any save: the view compiled again, the manifest's fingerprints for both files, the Builder's own copy, and the Builder stays on (a `pending` from an earlier save is replaced by this save's). The design file itself is not rewritten: its fingerprint is taken over its bytes as found, so a file kept in a Mac's version control doesn't change under its owner; the Builder's next edit writes it in canonical bytes, as any edit does. A note on the project page says "The design was changed outside the app. The Builder made the widget's code again from it." with Undo, which puts the design before it back from the copy kept for it and compiles its view again (DRAFT words for Maren). A `bind` name the manifest no longer has is not a reason to refuse: the block shows "No data", as in section 4.2.
     **An open Builder.** When this happens while the person has the output open in the Builder, the change is found by the save's check (section 6) or sooner, by the editor's file presenter (`NSFilePresenter` on the design file and its view). The Builder never saves over it. With no edits since its last save, the editor reloads the kept design and shows the same note. With edits since, it asks: "The design was changed outside the app. Use that version, or keep yours?" (DRAFT words for Maren). "Use that version" reloads it and drops the edits since the last save; "Keep yours" saves the person's document as a normal save, and the version from outside becomes the copy that save's Undo puts back. A change that case 3 decides turns the Builder off: nothing is written, the editor says so and closes, and the banner's Undo applies.
  3. **Anything else turns the Builder off.** A design file that doesn't read or doesn't compile (a file from a newer app included, with ADR-012's `newer_format` words); any view that matches neither its fingerprint nor a pending write, by any amount, even when its design file is unchanged or was kept by case 2; and a missing design file or view: each turns the Builder off for the project, with the same banner and the same way back (and `pending`, if present, is dropped). A view is never compiled again to compare it, and never read: a design file and its view restored together from an older backup, or checked out together from an older commit on a Mac, compile to each other but turn the Builder off, since keeping the view would be read-back of Python (Pernille's review, section 21). Undo and "Back to the Builder" then restore both from the Builder's own copy.
- **No read-back of code.** Python edited by hand never becomes blocks. The only path from code into the Builder is a custom block (section 10); the only file the Builder reads back is a design file, by case 2 and nothing looser. *Note of 2026-12-10 (T-6728): since section 22.2, a design file edited in the code editor is read back by the same strict reading as case 2 and kept with the Builder on, and "Add it back" writes one named missing piece with its default instead of turning the Builder off. It is still a design file and nothing looser; Python is never read back.*
- **A project opened from a file** is outside code and shown, never run (ADR-012 s7, #368 A). It is not a hand edit on this phone: its design files are the sender's Builder's. When the person makes it their own, the app compiles each design file again on the device and compares the syntax trees (`ast.dump`, so comments and layout don't count) of its compile and of the view that came with it. Equal: the app writes its own compile in place of the view sent, keeps its copy of the design, writes the fingerprints, and the Builder is on. Different: the person picks the Builder's version (Builder on) or the code as sent (Builder off); the outside-code words say which file differs, and say also when the view sent records another compiler or runtime, since that alone can explain a difference. So a shared project can never show blocks that differ from the code it runs.
- **A blocks-only file draws its preview before Make It Mine** (Q1 A, c7312924712). **Blocks only** is a list of what the file may hold, checked before anything is compiled: the manifest, design files under `blocks/`, block components (`component.json` and its design fragment) and pictures under `assets/`, and nothing else. A file holding any `.py` file, anywhere in it, is not blocks-only, and neither is one holding any other file outside that list (a `.pyc`, `.so`, `.pth`, zip or wheel among them); it is shown as outside code (below). A blocks-only file is compiled on the device by our compiler, from the sender's design files read strictly, and drawn by a preview run, under four conditions: **the project folder is kept off the import path**: unlike a project run, whose folder is first on `sys.path` (`ProjectStore`, `runner.py`, and `bound.py` for a bound run), this run's `sys.path` holds only the app's own runtime modules (the bundled runtime with `pywidget_ui`, the standard library and `app_packages`; not the project folder, not the person's own packages folder), and its working directory is not the project folder, so nothing in the sender's folder can be imported, whatever its name; the compiled view, run from memory, imports only `pywidget_ui`, since a blocks-only file has no custom block and the compiler writes no other import in this mode; its buttons, the refresh button included, do nothing when tapped (the drawing's actions are not wired); the run has no network (the Test's no-network mode, T-6081); and the drawing is labelled "The sender's design, drawn as a sample" (DRAFT words for Maren). Step 2 adds the test for the first condition (section 6, "Tests that must stay"). A Value block, with no data function behind it in such a file, draws the catalog's placeholder for its format (such as "--" for a number; DRAFT). The compile is kept in memory and never written into the project, which stays as sent until Make It Mine. The sender's pictures under `assets/` (those its Image blocks name) are drawn only within section 12's picture limits, their pixel size read from the file's header before any is decoded. Anything holding Python stays shown and never run until Make It Mine (#368 A); before then it previews only through the pictures the app made when it was shared (section 11, c7313195686).

## 10. The custom block

How a person's own Python reaches the Builder, and the only way code joins blocks (03-structure s3, option d).

- **A data function as a block (sources; in 1.0).** Every entry of `sources` in `pywidget.json` shows in the palette's Data group as one block with its outputs. "Use this file as a block" on a `.py` file picks the function (default `read`), runs the Test (T-6081) and offers the outputs of its first good answer to name; it writes the `sources` entry through ADR-012's checks. Placing a Value block offers those outputs and writes the `bind`. The file stays ordinary Python, edited in the code editor at any time, and the Builder never rewrites it. Its saved sample is what the preview draws.
- **A hand-written view as a block (in 1.0 if the Builder is on time; cut first if it runs late, 05-timeline question 3).** A `draw(data)` function in a project file, shown as one block the Builder can't open: a tap in the preview chooses the whole block. It compiles to one import and one call. The module must be a `.py` file in the project, checked by its path before the import is written (never a module of the app's or of Python's own library), and its name must pass a strict pattern, else the block is refused; the compiler writes the import from the checked path, never from text in the document. Whether the file still has the `draw` the block expects is checked by reading it with `ast`, never by running it.
- Where it runs follows its imports: a data function that imports location keeps the widget in the extension only beside a view that does (`SendLane.runs`, T-4477 review M1), and the Builder names the file and the reason.

## 11. Components, the library, "Save as component" and sharing by file

- **A component** (ADR-006 14.3; 03-structure s1) is a source, a view or the pair, in a folder with `component.json`: name, version, settings with types and defaults, a sample of its data, what it touches, author, licence. A **block component** holds a design fragment (blocks and settings, no code); a **Python component** holds Python files.
- **The library, one per person, three <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelves</span>** (c7142863083): **Built in** (ours, inside the app, read-only: Text, Images, Buttons, Animation (Pro), Weather and the premades' other data functions); **Mine** (saved by the person); **From my projects** (the components inside their other projects, offered to copy into Mine). It lives in the app's Application Support, outside every project, so deleting a project never deletes a saved component.
- **Inserting copies** the component into the project's `components/<name>/` and, for a source, adds its `sources` entry. A project file therefore carries everything it uses, and a change in the library never changes a widget already placed. A newer version of a library component is not offered to projects already using it (later). A name already used in the project is offered a new name, never overwritten. A block component's blocks get fresh ids on every insert (section 4.1).
- **"Save as component"** on a chosen group of blocks, a data function or a view, in the person's own Builder or in a Gallery item's View. It checks on the device: settings have names, types and defaults; a sample is present, so a preview needs nobody's real data; what it touches is declared and matches what it imports (read with `ast`). Passing, it goes into Mine.
- **Sharing by file** (ADR-006 14.2, S1b): a project (as today's export) or a component, saved to Files or the share sheet. Before a component leaves, the person picks a licence from a short list and ticks "I have the right to share this" (03-structure s3 check 3). A component file someone else made is opened the way a project file is: a Python component is outside code, shown and never run until made the person's own (ADR-012 s7); a block component holds no code and goes into Mine after the same page shows what it says it uses and draws it as the sender's sample, as a blocks-only project file does (section 9, Q1 A). The app downloads nothing and hosts nothing.
- **Pictures in a shared file** (an Investor, c7313195686, approving the Operator's reply c7312946601 to his question in c7312924712). A blocks-only file draws its live preview (section 9, Q1 A) and needs no pictures. Every other shared file, project or component, previews before Make It Mine only through pictures the app made itself when the file was shared: one per size the widget supports, in light and in dark, labelled on the receiving phone "The sender's widget, as it looked when shared" (DRAFT words for Maren). No picture or video the sender made is shown as a preview, and no video is made. A component with no view to draw (a data function alone) carries no pictures and shows its files. **Which tree draws each picture.** At share time the app runs the widget once per size it supports, in the app (the editor's preview run, one queue turn each): a bound widget from its data functions' saved samples (`BuilderPreview`'s `sample` state, no network), any other widget by its view's own run as the app's preview runs it. Each run's tree is drawn twice by `TreeView`, the Home Screen's renderer, once in light and once in dark, at that size's point size; a size whose run fails or is refused gets no picture, and the share page says which. Because the samples and runs are the sender's own data, the share page shows the pictures to the sender before the file leaves. **Scale and sizes.** The point sizes are the Gallery's (`GalleryView`): small 158 × 158, medium 338 × 158, large 338 × 354, circular 72 × 72, rectangular 160 × 72, inline 234 × 26. Each picture is drawn at 3x (small 474 × 474 pixels, medium 1014 × 474, large 1014 × 1062, circular 216 × 216, rectangular 480 × 216, inline 702 × 78), or at 2x (exactly half the 3x size in each direction) where the limits below need it. **Size limits** (section 12): each picture's PNG is at most 2 MiB, and all of a file's pictures together at most 8 MiB. A picture whose 3x PNG passes 2 MiB is drawn at 2x; if the file's total still passes 8 MiB, its largest 3x pictures are drawn at 2x, largest first, until it fits. A 2x picture's uncompressed pixels are under 2 MiB at every size (large: 676 × 708 × 4 = 1,914,432 bytes), and twelve worst-case 2x PNGs come to about 6.8 MiB, so every widget gets every picture. **What a picture carries.** Only the image: the app writes each PNG with no text (`tEXt`, `zTXt`, `iTXt`), time (`tIME`) or EXIF (`eXIf`) chunk, strips any the writer adds, and step 10's test reads every chunk name. **On the receiving phone.** The pictures sit under fixed names in the file, one per size and appearance, and only those names are read. Each is a PNG whose pixel size, read from its header before any decode, is exactly its name's 3x or 2x size; whose bytes are at most 2 MiB, with the named pictures together at most 8 MiB (over the total, none is shown, and the page lists the file's contents instead); and which carries none of the chunks above. One that fails is not shown. Each is decoded only when shown, one at a time, scaled to its place on the screen as it is decoded, so the largest costs at most about 4.1 MiB (1014 × 1062 × 4 bytes) and usually far less. Any other image or video in the file is never shown as a preview. The receiving phone cannot prove a picture was made by the app, which is why they are always labelled as the sender's. Showing them runs nothing.
- **Pro.** A Pro component (Animation) is offered to everyone in the palette with its Pro mark; inserted without Pro, the widget draws the Pro card, as `ProGates.isComponentLocked` does today.

## 12. Limits

A Builder widget meets exactly a programmer's widget's limits, because it is one. The Builder checks them while building so the person learns of a limit on the block that causes it, not on the Home Screen.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 12. Limits, scrolls sideways" style="--tw:888px" markdown="1">

| Limit | The number today | Where the Builder checks it |
|---|---|---|
| The widget's drawing (`tree.json`) | 512 KiB (`MAX_WIDGET_TREE_BYTES`, contract s7, and its Swift twin); the Dice and coin premade's test holds its largest tree under 128 KB | Each preview run reports the tree's size; the editor shows it against the cap and stops at the cap with a message naming the largest blocks |
| A picture | 64 KiB of PNG for an inline picture (`MAX_INLINE_BITMAP_BYTES` counts the encoded bytes); in memory a picture takes its decoded size, width × height × 4 bytes | An Image the person adds is scaled down to the largest size it is drawn at, in pixels at the phone's scale, and stored as a project asset. On insert the Builder checks both: the encoded bytes against the cap, and the decoded size against the widget's memory budget (W), so a small file of a very large picture is caught. One that still can't fit is refused, in words; the whole-widget run measures the real peak |
| Animation frames | `ANIMATION_MAX_FRAMES` 300, the flipbook's 60 frames and 2 s | The Animation inspector offers only what fits (T-5830) |
| Memory inside the widget | The widget budget W is 23 MB, the lowest free memory measured at rest (iPhone 15, iOS 26.6.2); the extension's ceiling C was about 30 MB on that phone; a run starts only with headroom of twice its last peak (ADR-007 s6) | The whole-widget run measures the peak and the time; over the budget, the Builder says "Runs in the app, because it needs more memory than a widget has" (DRAFT) and the widget runs in the app |
| Time inside the widget | 2.0 s with the redraw (ADR-007 s5) | The same run; over it, the same move to the app, with its words |
| What a widget may draw | ADR-002's checker per output | The palette offers only blocks the output's checker allows |
| The design file | 256 KiB, 400 blocks, 12 levels (provisional, section 4.1) | The editor stops adding at a cap, with its reason |
| A share picture (section 11) | Not a widget limit: an app screen shows it. Drawn at 3x, or 2x where needed, at the Gallery's point sizes; at most 2 MiB of PNG each and 8 MiB for all of a file's pictures; no text, time or EXIF chunks | At share time the app picks 3x or 2x per picture so every size fits; the receiving phone checks the exact pixel size, the bytes and the total before any decode, and refuses a picture that fails |

</div>


The editor itself is an app screen and has none of the widget's limits (ADR-007 s1 item 3). The widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> is off in the store build until its device tests pass (ADR-007 s13); with it off, every widget runs in the app, and the Builder says so.

## 13. Accessibility

- **Every move without a drag** (#300 A), built with each move, not after: each piece on the canvas is one VoiceOver element read in layout order, with the actions Move earlier, Move later, Move into the next row, Move out of this column, Wrap in a new row, Move to a corner (the four corners, `BuilderCanvasLayout.move`), Wider, Narrower, More space after, Edit style, Delete; "Add here…" lists every place a new piece can go. The Layers list takes the same actions. On iPad, arrows, Option-arrows, Command-D and Command-Z. These actions are also how the tests drive the Builder.
- **The widget a person makes reads well.** Text reads itself; Symbol, Image and Gauge blocks carry a spoken label setting (filled from the block's name until changed), and a gauge and its label are one stop with a spoken value (ADR-002 ruling 3, A2). The compiler writes these; a block without one is marked in the editor.
- **The Builder's own screens** take larger text and the theme's contrast, as every app screen does.
- **Proof, for now** (#414, 12-01): a passing Simulator test is enough. Each step's tests drive its moves through the accessibility actions on the Simulator (XCUITest), and an Accessibility Inspector audit of the Builder's screens runs before the umbrella closes. The iPhone VoiceOver check (#414's test) runs close to release. Accessibility polish (spoken wording, larger-text layouts of the style panel) comes after the normal functions, as its own step (section 19, step 11).

## 14. Style and the theme

The style panel's first choice for every colour and font is a theme role (the semantic paints `Shared/TreePaint.swift` lists, plus `primary`, `secondary`, `tertiary`, and the text styles), which the renderer resolves from the theme in force, so changing the theme restyles a Builder widget without touching its design file. A fixed colour (with its dark variant) and a system font size and weight are the second choice. *12-03 (T-7107): a Text's and a Value's typeface is one of the system's four designs (default, rounded, serif, monospaced), with bold, italic and alignment rows; the theme's display face is not offered as a typeface.* The theme editor is Pro (#410 C) and is not part of the Builder; where it sits in the app is Maren's, with the themes feature. ADR-001 s6 asked this record to say both.

## 15. Options considered


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 15. Options considered, scrolls sideways" style="--tw:960px" markdown="1">

| Question | Options | Chosen, and why |
|---|---|---|
| Editor | L17's list editor (E1); a free canvas (E2); Blockly in a web view (E3); a template form (E4); snap to layout on the live widget (Maren's variant 1) | Snap to layout (#300 A), with the list kept as the Layers list. E3's web reuse is not asked for, and its touch VoiceOver is unverified (L17 s3) |
| Blocks and code | One way (a); hybrid with a read-only view (c); round trip (b, #287 C, chosen 11-14 and replaced 11-24); custom block (d) | One way, strict, with the lock and a way out, plus (d): the Investors' 11-24 answers. (b) costs a parser and a rule people meet by surprise |
| The lock | Locked for good (a); the warning offers "Edit by hand" (b) | (b), settled in T-5819: a changed file must turn the Builder off anyway, and (a) would leave someone wanting one changed line no way but copying the code by hand |
| A design file changed outside the app | Turn the Builder off (c7149027427 A; 03-structure s3); take it back if it still reads | Take it back if it reads strictly and compiles, keeping the Builder on with new fingerprints (Q2 B, c7312924712); one that doesn't read, or any changed view, turns it off with Undo. Views are still never read back |
| A blocks-only file from someone else, before Make It Mine | Draw its preview, buttons inert, no network, labelled as the sender's (A); the Layers list only (B) | A (Q1 A, c7312924712): the person sees the widget before choosing, and nothing the sender wrote runs, only our compiler's output of data read strictly |
| Previewing any other shared file before Make It Mine | Its files only; pictures or recordings the sender adds (c7312924712); pictures the app makes at share time (c7312946601) | App-made pictures, each size, light and dark, labelled as the sender's (c7313195686): the person sees the widget without anything the sender wrote running, and nothing the sender chose to show stands in for it |
| Where Undo's copy of a design lives | In the project; in the app's own storage | The app's storage: a copy in the project could be changed along with it, and would travel in every shared file. Its fingerprint says whether it is still the Builder's |
| Where `k` is written | On preview runs only (ADR-002's amendment as written); in every compiled view | In the view: the preview and the widget then run the same file, for about 45 bytes per piece |
| A save cut short | Treat it as a hand edit; write the fingerprints first as `pending` and finish the save | `pending`: a phone switched off mid-save must not cost someone the Builder. A compile-again compare for a changed view was dropped: `pending` already covers a lost last manifest write, and the compare would keep an older design-and-view pair restored from a backup, which is read-back |
| Where the compiler runs | Swift; Python in the app; on a server | Python in the app: one implementation for the compiler and its tests, the same `ast` tools, nothing leaves the phone, and nothing is downloaded (ADR-006 s4, 13.4) |
| How it writes Python | Text templates; `ast` nodes | `ast` nodes: a value can't become code by construction (L17's probe, 15 of 15) |
| The preview | Run the compiled Python; lower blocks to a tree in Swift | Run the Python: what you see is what runs. Swift lowering is the fallback if phone proof 2 misses |
| The library's place | Inside each project; in the app's own storage | The app's storage, with inserts copied into the project: a shared project carries what it uses, and the library survives deleting a project |

</div>


## 16. Consequences

- Good: a Builder widget is an ordinary widget, so every limit, lane, test and renderer already built applies, and the code behind every block is real, readable Python.
- Good: the design file is pure data. A shared project or component made of blocks only carries no code, which is the form T-5083's question to Apple can ask about. A 1.0 project file may carry Python too (data functions, custom blocks), so that question names "blocks only": a file holding only the manifest, design files with no custom block, block components and pictures, and no `.py` or other importable file anywhere (section 9).
- Good: the fingerprint makes "the Builder is on" a fact the app checks, not a promise.
- Cost: every look a person wants must be a catalog row, a golden test and a renderer fixture; novel looks wait for a release, or need Edit by hand.
- Cost: a person who edits by hand loses the Builder for the whole project, not one file. This is the Investors' rule and is said before the edit. A change made outside the app to a view, or to a design file the Builder can't read, does the same, and is said after it, on the banner.
- Cost (Q2 B): a second rule, met mostly on a Mac: a design file changed outside the app is kept when it reads and the view is untouched, so the app rewrites a view nobody asked it to, at listing or before a send, and says so with Undo. A design and view restored or checked out together still turn the Builder off. About a day more in step 3.
- Risk (Q1 A): the app compiles and draws a stranger's design file before the person chooses to keep it, so the strict reader, the caps, the compiler's hostile-value tests and the picture limits are what stand between that file and the phone. Nothing in such a file is code, a file holding any `.py` file isn't blocks-only, the run keeps the project folder off the import path, and the preview writes nothing to the project.
- Cost: the preview shares the app's one interpreter, so it can wait behind a widget refresh or a console run (ADR-007 s4.2).
- Risk: `ast.unparse` output changes with Python; goldens are pinned per runtime (section 6).

## 17. What this changes in other records (dated lines added on acceptance, not before)

- **ADR-002**, the Decision's Builder bullet ("round-trip only for Builder-written files that still parse to the subset", and ruling 6's "L17 option c on a"): replaced by one way, strict for code: no Builder-written Python is read back, and the only file read back is a design file changed outside the app that reads strictly (Q2 B; section 9). Its amendment item 3's "emitted on preview runs" becomes "written into every compiled Builder view" (section 6); `pywidget_ui` gains `k` in step 2.
- **ADR-012**, s4: `formats.blocks` is 1, and `builder` holds section 4.3's fields (fingerprints, per-view compiler and runtime, `pending`); the reference check also reads design files (section 4.2).
- **03-structure s3**: stands as written for code: any changed view turns the Builder off. Q2 B changes it for design files: one changed outside the app that still reads is kept, with the Builder on (section 9, case 2). This record adds the details s3 left to ADR-008: the Builder's own copy that Undo restores from, the save cut short that is not a hand edit, and the syntax-tree compare for a file opened from outside. One wording change: the button is "Edit by hand", and what it does is said in its warning, not in brackets.
- **ADR-012**, s7: a project opened from a file is shown and never run, except that a blocks-only file draws its Builder preview, as the sender's sample, before Make It Mine (Q1 A; section 9).
- **`documents/app/new-project.md`**: the widget's starting file comes from the base design document once the compiler step lands.
- **T-4477's line**: its Done when's VoiceOver clause is proved on the Simulator for now and on the iPhone close to release (#414); its steps are section 19's.

- **The 12-01 ruling, T-6711** (section 22): ADR-001's Builder row and its "locked" clauses, `03-structure.md` s3 (its lock, its "Blocks\|Code" switch), `05-timeline.md` s2, `06-decisions.md` item 18, `ops/state.md`, `plan.md`'s dated line of 11-24, `design/ide/spec.md` 11.9, `documents/app/builder.md`, `new-project.md` and `editor.md` carry dated lines or fixes that point here.

*Note of 2026-12-10 (T-6728).* The ADR-002 and 03-structure s3 bullets above say the only design file read back is one changed outside the app. Since section 22.2 that also covers a design file edited in the app's code editor that still reads (kept, the Builder on), and an edit that leaves one named piece missing is offered "Add it back" instead of turning the Builder off. The compiled Python is still never read back.

## 19. Later steps (board lines for the Operator to add, each when it starts)

In order. Each is a step of T-4477 (Reviewers, once per merge, Commandment 13: Pernille for the Python side and Maren for the person's side, as for this record, with Pernille also reviewing the Swift Idris writes; Idris reviews what Pernille writes, since no one reviews their own work. Model: Opus high). Base and By are written by the add, not here. Each Done when names its docs page with its code-drawn diagram (Restructuring decision 29).

1. `[build] Read and write the Builder's design file and catalog` \| Pernille with Idris, P1: the design file of section 4 (shape, strict reading, older versions, canonical bytes made by Python, caps) and the catalog table of section 5 in `pywidget_builder`, its JSON export, and a Swift reader that agrees; `formats.blocks` and the `builder` key (section 4.3, `pending` included) in both manifest readers; `ProjectStore` admits `blocks/*.blocks.json` (listed, read with the strict reader, written only from a compile run's bytes), so that step 2 can write the base design into new projects. Done when: test: land:host and unit, where one fixture table of valid and refused documents (duplicate ids, repeated keys, lone surrogates, bools as integers, a UTF-8 BOM, and the same document in UTF-16 among the refused) gives the same answer in Python and Swift, canonical bytes round-trip, `ProjectStore` lists and refuses design files by the same table, and the Swift export test fails on a changed row; docs page documents/app/builder-blocks.md with its code-drawn diagram.
2. `[build] Compile blocks to a widget's Python on the phone` \| Pernille with Idris, P1: the compiler of section 6 (`ast` only, fixed lines 1 and 2, comment and name rules, `k` on every node, line map, goldens per bundled runtime, the hostile-value and property tests), the preview run for a stranger's blocks-only file with the project folder kept off `sys.path` and the cwd (section 9), `k` in `pywidget_ui` (every node, at most 64 characters, with ADR-002's renderer fixture test), and the base design document whose output replaces `BuilderProduct.widget.startingText`. Phone proof 1. Done when: test: land:host and land:xc, where the goldens, the hostile values (as settings, titles and asset names, by the three checks of section 6) and the property test with two `PYTHONHASHSEED`s pass, a blocks-only preview of a folder holding a planted `pywidget_ui.py` never imports it (section 6's test, run in the bundled runtime), and the base document's compiled file, run in the bundled runtime, draws the same tree at both sizes as the old starting text did; seen: on an Investor's iPhone from an internal TestFlight build, the compiler's checks pass in the app's own Python and a widget compiled on the phone is placed and draws; docs page documents/app/builder-compiler.md with its code-drawn diagram.
3. `[build] Keep the Builder's files locked, fingerprinted and shown` (*amended 12-01, section 22.2: marked, not locked; no "Edit by hand" button; the warning at the first edit; the design file edited in the editor is the separate step 12*) \| Idris, P1: the lock in the code editor with "Edit by hand", the banner's Undo and "Back to the Builder" from the Builder's own copy; the save order with `pending`; the fingerprint check of section 9 at listing and before a send; Q2 B's keeping of a design file changed outside the app that still reads (compiled again, its bytes fingerprinted as found, the copy before it kept for the note's Undo; about a day of this step); every save inside one coordinated write that checks the fingerprints first, and an open Builder that reloads or asks (section 6, section 9's "An open Builder"); the show/hide switch; Make It Mine's syntax-tree compare. Done when: test: land:xc, where each of section 9's cases ends as written: a save cut short after each of its writes; a changed design that still reads with its view untouched (kept, Builder on, view compiled again, the design's bytes unchanged, and its note's Undo putting the design before it back); one that doesn't read, and one from a newer catalog (off); a changed view alone, and a changed design that reads together with a changed view (off); a design changed outside while the Builder is open, with and without edits since the last save (never overwritten: reloaded, or the question, each answer ending as written), and a view changed while it is open (nothing written, off); an older design and view restored together (off); a missing file; an app update with a newer compiler; Undo after edits; and no copy on the phone; seen: on the iPhone 17e Simulator, a locked Builder file, Edit by hand and Undo; docs page documents/app/builder-files.md with its code-drawn diagram.
4. `[build] Build the Builder's canvas on the live widget` (*amended 12-01: the canvas is also the preview; displays and animation are steps 14 and 15*) \| Idris, P1: section 7's canvas: pieces mapped to blocks by `k`, snap to rows, columns and layers, the corner layer from `BuilderCanvasLayout`, sizes and `show_on`, the Layers list, every move as a named action. Closes T-5817's seen part. Done when: test: land:xc, the drop-place search on stored documents and a UI test doing every move by accessibility actions alone; seen: on the iPhone 17e Simulator, a new widget's refresh button dragged to each corner and a piece snapped into a row; docs page documents/app/builder-canvas.md with its code-drawn diagram.
5. `[build] Edit blocks with a live preview` (*noted 2026-12-10, T-6728, from section 22.3 (b): the live preview is the canvas of step 4, not a second pane; the preview runs, states and sizes act on the canvas*) \| Idris with Maren, P1: section 8's palette, settings form, style panel and preview (compile and run in one queue turn from saved samples, edits folded, states and sizes), errors on their blocks, where it runs. Phone proof 2. Done when: test: land:xc, a preview run per edit with the latest document winning and an error ringing its block; seen: on an Investor's iPhone from an internal TestFlight build, section 8's bound met over 50 edits, numbers on #325; docs page documents/app/builder-editor.md with its code-drawn diagram.
6. `[build] Make the free premades from blocks` \| Idris with Pernille, P1, beside the slot: section 7a: each free premade as a design file with its data function as a built-in component; trees equal to today's at every size with samples, or Maren's accepted differences; a list of any left in Python and why. Done when: test: land:host, the equality test per premade; docs page documents/app/builder-premades.md with its code-drawn diagram.
7. `[build] Show a Builder file's code beside its blocks` \| Idris, P1: the code view of section 9 reached from the Builder, the line map both ways, the same warning at the first edit (not an "Edit by hand" menu item; section 22.2). Done when: test: land:xc, a chosen block lights its lines and a line chooses its block; seen: on the iPhone 17e Simulator; docs page documents/app/builder-files.md, its code view section.
8. `[build] Use a data function or a view of your own as a block` \| Idris with Pernille, P1: section 10: sources first, then the view half (cut first if late). Done when: test: land:host and land:xc, "Use this file as a block" writes a checked `sources` entry, a hostile file or module name is refused, and the view block's `draw` is found by reading only; docs page documents/app/builder-custom-block.md with its code-drawn diagram.
9. `[build] Keep a component library and save components` \| Idris, P1: section 11's library (three shelves, in Application Support), insert by copy with name clashes, "Save as component" with its checks, in the Builder and in a Gallery item's View. Done when: test: land:host and land:xc, an insert copies and a later library change leaves the project unchanged, the same component inserted twice gets distinct ids, a component missing a sample or a declared touch is refused with its reason; seen: on the iPhone 17e Simulator, a part saved from a Gallery View and placed in a new widget; docs page documents/app/builder-components.md with its code-drawn diagram.
10. `[build] Share a Builder project or a component by file` \| Idris, P1: export with the licence and right-to-share tick; opening a component file (block components to Mine after the page; Python components outside); Q1 A applied: a blocks-only project or block component from someone else draws its preview before Make It Mine, with the project folder off the import path (step 2's run), buttons inert, no network, under the sender's-sample label, compiled in memory only (section 9); the blocks-only list checked before any compile. The app-made pictures of section 11 (c7313195686): made at share time for every file that isn't blocks-only, each size, light and dark, from the share-time run's tree at the named scale and sizes, shown to the sender before the file leaves, and the only preview such a file has on the receiving phone, labelled as the sender's. Done when: test: land:xc, a shared blocks-only project opened elsewhere draws under its label with every button inert and no network request, writes nothing into the project, and compiles to the same view at Make It Mine; a shared file holding a planted `pywidget_ui.py` beside its design files is not blocks-only, never compiled or run, and previews only through its pictures; and a Python component or a file holding a data function never runs before Make It Mine; a shared file that isn't blocks-only shows exactly its app-made pictures (each size, light and dark) under the sender's label, and an extra image or a video placed in the file, a picture of the wrong pixel size, one over 2 MiB, a set over 8 MiB, or one carrying a `tEXt`, `tIME` or `eXIf` chunk, is never shown; the pictures the app writes are at 3x, or 2x for one forced past 2 MiB by a large photo asset, and carry only image chunks; docs page documents/app/builder-sharing.md with its code-drawn diagram.
11. `[build] Make the Builder read well with VoiceOver and larger text` \| Idris with Maren, P2, after steps 4, 5 and 9: section 13's spoken labels in compiled widgets, the Builder's screens at the largest text, an Accessibility Inspector audit. Done when: test: land:xc, an XCUITest making the starter widget with VoiceOver actions alone; seen: on the iPhone 17e Simulator, the audit clean (#414: Simulator proof is enough until close to release); docs page documents/app/builder.md, its accessibility section.

Phone proof 3 is T-4477's own Done when and needs no line. T-5663 (the Builder edge-cases test widget) starts after step 2; T-5830 (Animation frames) after step 5; T-5083 (the Builder question for Apple) after phone proof 3, using section 16's "blocks only".

## 20. What would make this fail

- The compiler is slow or large in the app's Python, or `pywidget_builder` adds noticeably to the app's launch: phone proof 1 shows it, and the date is fixed only then.
- The preview misses section 8's bound on a phone: the Swift lowering fallback costs about a slot week and a second path to keep equal.
- The premades need parts the catalog can't reach in time, and the Gallery's View shows code more often than blocks.
- People edit by hand to change one value the catalog lacks, and lose the Builder for the project; then the catalog is too small, and the first follow-up is the block they wanted, not read-back.
- Apple reads a design file as code (ADR-006 13.5); sharing by file is the person's own act and the app downloads nothing, which is why 1.0 shares only that way.

## 21. Sources

`log/rulings.md` (the answers listed at the top); `ops/board_notes/T-5819.md` (c7148866478, the A-or-B question that c7149027427 answered); Maren's and Pernille's reviews of 6bcd2b9e31 and of 7de6da4060, and their passes of 5af925d28e, and Pernille's review of fa5b4ad475 (H1, M1, M2, L1, L2; 12-01); an Investor's answers to Q1 and Q2 (#325 c7312924712, 8:37 AM ET 12-01) and the Operator's reply (c7312946601); an Investor's approval of the share-time pictures (#325 c7313195686, 8:47 AM ET 12-01); [`documents/restructuring/03-structure.md`](../restructuring/03-structure.html) s1, s3; `05-timeline.md` s2; `06-decisions.md` items 1, 5, 7, 18, 26; [`ops/plans/pywidget/plan.md`](pywidget-plan.html) chair notes 2026-11-13 10:53 AM and 2026-11-15, and the dated line of 2026-11-24; `ops/state.md`; `design/builder-dnd/README.md` with Idris's check of 11-18; [`pywidget/docs/research/L17-builder.md`](l17-builder.html) and `L17-raw/inject_probe.out`; the ADRs named at the top; the code named in section 2. No outside page was read for this record, and no outside text gave an instruction.

Idris

## 22. Amendment of 2026-12-01 (T-6711): the Builder and the code editor on one project

Source: an Investor, #325 c7330984689 (7:48 PM ET 12-01; the words are in `log/rulings.md` under "2026-12-01 19:48 ET"), and the same evening's c7331458864 (functional work comes before theming; timed screens and outside data are T-6712's). Chair: Ines. Idris and Pernille amend the sections named below when their steps start, and Maren sees the words. Nothing here is built, and it does not move `ops/milestones.json`.

**What stands.** One way, strict, for the compiled Python: it is never read back into blocks (c7149027427 A). The strict design-file reader and its caps, the fingerprints, the Builder's own copy, Undo and "Back to the Builder", data functions as blocks, and the cases of section 9 for changes made outside the app. Q1 A and the share-time pictures (c7312924712, c7313195686) are about files from someone else, and stand: the ruling's "previews always run" is about a person's own project, in the editor.

**22.1 A new project with a Widget or a Page starts with the Builder's frame.** No question is asked ("blocks or script"). For each Widget or Page picked, the app writes the frame with empty internals: the base design document (its root, and for a widget the corner layer holding the refresh button, c7141696226, and no content blocks), the view compiled from it, the manifest's `builder` entry with `on` true and the fingerprints. A Page's frame needs the Page output kind of the Pages feature. A project made with only a Script, or From scratch, gets no `builder` entry and the Builder is never offered in it: no Builder button, no switch for showing Builder files, no banner, no "Back to the Builder". The + sheet's choice of products stays (`new-project.md`); only the choice between blocks and code goes. A project that already exists without a frame (made before this step) is not changed by it; whether it is offered one is the first of step 12's open points.

**22.2 Editing in the code editor.** Every file opens and edits; a Builder file carries the Builder's mark and the words "Made by the Builder". The pre-edit lock and the "Edit by hand" button go. In their place:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 22. Amendment of 2026-12-01 (T-6711): the Builder and the code editor on one…, scrolls sideways" style="--tw:640px" markdown="1">

| The file edited in the editor | What happens |
|---|---|
| Ordinary Python: a data function, a helper, a backend script, a custom block's file | Free. Never turns the Builder off (section 9, "What never turns the Builder off"). |
| A design file | After the editor's save, the app reads it with section 4.1's strict reader and compiles it. Both passing, it is kept in the save order of section 6, in one coordinated write: the view compiled again, new fingerprints, the Builder's own copy, the Builder on. A note says "The design was changed in the code editor. The Builder made the widget's code again from it." (DRAFT words for Maren), with Undo as in section 9 case 2. An open Builder reloads or asks, as in section 9. |
| A design file the edit leaves unreadable or not compiling | Before the save is accepted the editor says "This edit turns off the Builder for this project. Undo puts the Builder's version back." (DRAFT) with Cancel and Turn off the Builder. When what is missing is one named piece the app can write with its default (the file's `version` or `catalog` line, its root, the corner layer), the editor offers "Add it back" first and the Builder stays on. It never invents blocks or values. Which pieces qualify is Pernille's to list in step 12, from section 4.1's strict reader. |
| The compiled view | The first edit per file and session shows the same warning before any change is made. Cancel leaves the file untouched. Turn off the Builder does what "Edit by hand" did (the Builder off, the banner with Undo, "Back to the Builder" later). There is still one action and one pair of words. |

</div>


*Note of 2026-12-10 (T-6728): the one pair of words is "This edit turns off the Builder for this project. Undo puts the Builder's version back." with Cancel and Turn off the Builder, the app's own strings (`BuilderKeep.swift`, `Words.warning` and `Words.turnOff`). Section 9's amendment note, the T-6711 plan and the 03-structure dated line quoted a draft, "Editing turns off ..."; each now carries a note pointing here.*

The Builder's code view (step 7) shows the same files with the same rule. Changes made outside the app follow section 9's cases 1 to 3 unchanged.

**22.3 Previews always run.** (a) The editor's Preview pane (T-0192; the Page preview, T-6078) runs the unsaved buffer of any widget or Page file in a person's own project, whatever `builder.on` says, with no design file, or with a design the Builder can't read: nothing in the preview path reads the Builder's state. (b) With the Builder on, the canvas of section 7 is the preview. The Builder has no second preview pane; the sizes, light and dark, and the `sample`, `empty` and `long` states of section 8 act on the canvas. (c) With the Builder off, or on a project the Builder can't edit, the Builder's display (if opened) draws the tree of the latest run, read-only: its pieces can't be picked or moved, and it says "This widget is code." with "Back to the Builder" where section 9 offers it. (d) A project opened from a file keeps section 9's Q1 A and the share-time pictures.

**22.4 Several displays.** One widget or Page can have several displays, such as the multi-phase transit widget (Day phases: morning trains, a day view, evening trains, a night view). The canvas shows the output's displays as a strip, each named; picking one draws it, at every size, in light and dark, from the saved samples, and pieces are picked and edited on it in place, as on a single display. The one that would draw now is marked. What makes the widget move from one display to the next (a time of day, a condition) is T-6712's: its declared phases and conditions are written into the design file and compiled by the compiler as T-6712's "Builder blocks" section sets. This record fixes the need: a design file holds one or more displays per output, and a version change of the design file, if any, is Pernille's with T-6712.

**22.5 Animations.** An Animation block (Pro, T-5829; frames from T-5830) plays on the canvas at its own rate and loop, with a pause control, and Reduce Motion shows its still frame. Changing its frames, rate or transition in the inspector changes the display that is playing. T-5640's measured limits apply as on the Home Screen. A tap action that steps or starts an animation (T-5830's tap choice) works on the canvas as the sample's own, not as a real tap.

**22.6 Steps.** Section 19's steps 3, 4, 5 and 7 are narrowed as marked. Added, in this order after step 11, each a step of T-4477: 12. a design file edited in the editor is kept, with "Add it back"; 13. every new Widget project starts with the frame (and Page, when Pages land); 14. the canvas shows and edits every display; 15. the canvas plays and edits animations; 16. the Builder's display draws a widget that is code, read-only. The effect on the release date is not estimated here: Ines re-estimates with Idris (the release-range tool, `ops/plans/T-4266-release-range.py`) once step 14's size is known. The board lines are in [`ops/plans/T-6711-builder-with-code.md`](../company/t-6711-builder-with-code.html).

Ines


## 23. Amendment of 2026-12-02 (T-6807): one project screen in three parts, the widget's one Settings section, Edit Widget in 1.0

Source: an Investor, #325 c7354015890 (1:09 PM ET 12-02): "do it" to the Operator's proposal c7352449012 (11:46 AM ET 12-02), with two of its open points decided: a widget's Settings are also reachable from the Home Screen (iOS's "Edit Widget" on long-press), planned for 1.0; and a project with only one widget, Page or extension skips the three-part screen and opens straight on that part. He also asked that every document and task be brought in line. Limited by an Investor's 2:14 PM ruling (#325 c7355832862, `log/rulings.md` 2026-12-02 2:14 PM): Edit Widget is built only if the settings it shows stay in step both ways with each widget's own Settings in the app, a change on either side showing on the other; if iOS can't do that, it is left out. Plan: Idris (T-6807). Drawing: Maren, `documents/app/project-screen.md` and `.svg` (code-drawn, light and dark); where the drawing and this section differ on what a person sees, the drawing is right and this section is corrected. Build: T-6808 and the steps in 23.7. Nothing here is built by this commit.

**What stands.** Sections 3 to 22: one way and strict, the design file, the compiler, the canvas being the preview (22.3), several displays and animations (22.4, 22.5), and every rule about files from someone else. What changes is where a person meets them: on one screen per project, not on a Builder screen of its own.

### 23.1 The three parts

Opening a project shows one screen, in this order:
1. **Widgets**, each widget output of `pywidget.json` (ADR-012 s4), with its live display at a glance.
2. **Pages**, each Page output (T-4478).
3. **Shared**, what every part uses: the data functions (`sources`), helpers and other files, marked "Used by every part" in Maren's drawing. A project's other outputs, a Script (`run`) or a Shortcuts action (`shortcut`), are listed here with their file (23.4 asks whether they are the Investor's "extension").

*2026-12-02, T-6818 (an Investor #325 c7357859810, 3:31 PM ET, `log/rulings.md`): the parts are a project's final products, widgets, Pages and plain Scripts (no visual part), more kinds later (an iMessage extension, not in 1.0). Built as `ProjectProductKind` (one list: Widgets, Pages, Scripts) and `ProjectParts.groups`: a `run` output is a Script; a `shortcut` output joins the Script whose file it runs, or makes that file a Script when no `run` output runs it (one that runs a widget's file adds nothing); Shared is the data functions, then every other file no product is made of. 23.4's open question is answered by the same rule: a Script is a product, a Shortcuts action is not one. Every project opens on this page, one product too (23.4, the 5:01 PM rule).*

**An empty part shows no heading** (company decision, T-6807; Maren confirms it in her drawing, which leaves it open): a project with widgets and no Pages shows Widgets and Shared only, as iOS lists hide an empty section, and the screen's + offers a new Widget or Page. Shared shows whenever it holds a file.

The order follows how people think ("my widget", "my page"), not how the files are stored. Today's pager of `ProjectParts` and `ProjectSetup` (T-6331, `documents/app/project-setup.md`) is the start of it: its parts are grouped under the three headings instead of paged in one row.

### 23.2 A widget opens to its display, its one Settings section, then its files

- **Display.** The Builder's display (section 7), which is also the preview (22.3 b): the sizes, light and dark, and the `sample`, `empty` and `long` states act on it. A widget that is code shows the latest run, read-only (22.3 c).
- **Settings**, one section holding both kinds a widget has today:
  - *What it shows* (Countdown's events, Sky's place): the fields a premade declares ([`pywidget/docs/design/premade-inputs.md`](premade-inputs.html) s4) and, later, the ones a person's own project declares, drawn by today's `SettingsPage` field kinds as rows of this section. The separate settings Page the app made for each premade (T-4468, T-4904) goes; its rows, saving and lock (premade-inputs s2.3) are kept as they are.
  - *What taps and buttons do*: ADR-011 s9's When tapped row and Buttons rows (`WidgetActionSetting`, T-4557), moved from "the widget's settings" detail into this section unchanged.
- **Files**: the widget's view and design files, opened in the code editor (section 22.2).

**Kept with the widget.** Both kinds are stored where they are today and reached only from the widget: what it shows in the widget's settings file (`premade.json` for a premade; the project's settings file in phase C), what taps and buttons do in the widget's `tap` and `buttons` in `pywidget.json` (ADR-011 s10, ADR-012 s9; a premade's in `premades.json`). A Page is something a person builds. A Page that changes a widget's settings edits that same file through the same reader and lock, never a copy, so there is still one place they are kept.

### 23.3 The Builder edits the parts of that screen

The Builder is not a screen of its own reached from the project. On a widget's screen, Edit makes the display the canvas of section 7 in place, with the palette and inspector of section 8; the Settings section is the same rows, and the files under it open in the code editor. A Page's screen does the same for the Page. Nothing is in two places. Where sections 7 to 9 say "the project page" or "the Builder's menu", read the widget's (or Page's) screen. The banner, Undo and "Back to the Builder" of section 9 sit on the part's screen they concern.

### 23.4 One part: straight to it

*2026-12-02, withdrawn by Evan's rule of 5:01 PM ET (#325 c7360113379, `log/rulings.md` 5:01 PM): every project opens on its project page, one with a single Widget, Page or Script too, shown there as one card, with Add for a Script, Widget or Page always in view. There is no path straight to a part, and T-6820 is not built.* On a one-product project the page shows that product's group alone (an empty group has no heading, 23.1) and Shared when it holds a file; 23.4's two settled points (Back to Projects on a skipped project, Shared under the part's Files) fall with it.

A project whose outputs are exactly one part (Shared files are not parts and do not count) opens straight on that part's screen: a widget on its widget screen (23.2), a Page on the Page, an extension on its file. Adding a second part shows the three-part screen from then on; removing back to one opens straight again.

**Settled here (company decisions, T-6807), from what Maren's drawing shows without deciding (`documents/app/project-screen.md`, "Drawn as a reading, not decided"):** on a skipped project Back goes to Projects, and the project's Shared files are listed under that part's Files, so nothing becomes unreachable.

**Open: what an "extension" is.** The word is the Investor's (c7354015890); the + sheet today makes a Widget, a Page or a Script (`documents/app/new-project.md`), and ADR-012 s4's outputs are `widget`, `run` (a Script) and `shortcut` (a Shortcuts action). The company's reading, until the Investors say otherwise: an extension is an output that runs outside a widget or a Page, a Script or a Shortcuts action, and each counts as a part; so a project made with only a Script opens straight on its file. The question is asked in the date-effect reply ([`ops/plans/T-6807-date-effect.md`](../company/t-6807-date-effect.html)); T-6818 builds the reading and changes one rule if the answer differs.

### 23.5 Edit Widget on the Home Screen, in 1.0

Today a placed widget is an `AppIntentConfiguration` with one parameter, which widget it shows (`ChooseWidgetIntent` in `pywidget/ios/Shared/WidgetPlacement.swift`); Edit Widget shows that one row. In 1.0 it also shows the widget's Settings, but only if the spike T-6825 answers yes to both of its checks below; a "no" on either means Edit Widget is left out of 1.0, per an Investor's 2:14 PM ruling (#325 c7355832862, `log/rulings.md` 2026-12-02 2:14 PM), and the rest of section 23 is built without it. What iOS allows, and so what the plan is built on:
- The rows are the intent's parameters, fixed when the app is built, the same for every widget of that kind. Which choices a row offers can depend on the widget chosen (an entity query reading the chosen widget, iOS 17 and later). Whether a row can be hidden for a widget that has no such setting is the first thing the spike (step T-6825) settles on the iPhone 17e Simulator; if it can't, the rows read "Not used by this widget".
- iOS draws the Edit Widget card as **one list with no section headings** (Maren's frame 4), so the Settings section's two groups show as one list in the section's order.
- The sheet edits only simple values: pick one from a list, a place, text, a link, on or off, a number, a date. Lists a person builds (events, habits, cities) are built in the app; Edit Widget can pick among them where the widget shows one ("Show: next event" or a named event).
- **Not checked yet: whether what taps and buttons do can be offered there at all**, as a choice from a fixed list whose entries depend on the widget (its Page, its code, Projects, a declared function, one row per button name). Maren drew it as if it can. The spike T-6825 checks it on the iPhone 17e Simulator. If it can't, Edit Widget is left out of 1.0, by the same ruling: it is not offered with part of the Settings, and it is not worked around. T-6827 is built only if the spike finds it can.
- The app can read a placed widget's choices but never write them (`WidgetCenter` lists the configurations). So the sheet cannot show the app's latest values.

**One place, both ways, or no Edit Widget.** The ruling of 2:14 PM requires one place: a change in Edit Widget shows in the app's Settings section, and a change in the app shows in the card. What iOS gives (above) makes the second half hard: the card shows the values stored in the placed widget's configuration, and the app cannot rewrite them. The spike T-6825 tries it: each row's value resolved from the widget's Settings when the card is drawn (an entity whose title is read fresh), and a choice made in the card written back to the widget's Settings through the same reader and lock. If the card can show a value that the app has since changed, the two are not kept in step, and Edit Widget is left out of 1.0. There is no per-placed-copy way: a value that belongs to one placed widget and not to its Settings is what the ruling rules out, so T-6829 (one run per set of placed choices) is dropped by it, and T-6828 only carries the app's value to the card and the card's to the app.

**Spike result (T-6825, 2026-12-02, Idris): no. Edit Widget is left out of 1.0.** Run on the iPhone 17e Simulator (iOS 27) at 5:21 PM ET, with a throwaway configuration intent built only with `PYWIDGET_SPIKE_6825` (`documents/app/t6825-spike/src/`, outside the app tree and every target; its first lines say how to run it again). Its rows: Widget (Countdown or Sky), Show and When tapped (each list read from the chosen widget through `@IntentParameterDependency`), and Refresh button. Show was kept in one place, a Settings file in the App Group, as T-6828 would keep it: the query answered every stored value with that file's value now, and the widget's provider wrote a card choice to the file under the lock only when the choice was newer than the file. Evidence: `documents/app/t6825-spike/` (three screenshots and the call log, `notes.txt`).
- **Tap and button choices in the one-list card: yes.** When tapped listed Open its Page, Open its code, Open Projects and Run refresh() for Countdown, and Refresh button the same list as a row of its own; choosing Run refresh() and Open Projects was kept (shot 3).
- **The card and the app's Settings kept in step both ways: no.** Card to app works: choosing Named event in the card reached the provider (`show.id=named@…`), which wrote it to the Settings under the lock (the app then read `show=named`), and a later reload with the old choice did not write over a newer change made in the app (`wrote=false`). App to card does not: after the app set the Settings back to Next event and reloaded the timeline, iOS asked the query again and got the title Next event (`show.entities(for: …) settings=next`, and the provider saw `show.title=Next event`), yet the reopened card still read **Named event** (shot 3). The card draws the value as it was stored when it was chosen, and the app cannot rewrite a placed widget's stored choices, so a change made in the app never shows in the card.
- Not finished, and no longer needed: whether a row can be hidden for a widget that does not use it, and Show's list for Sky (the test did not find the Widget row a second time). Countdown's Show list was Next event and Named event, from the chosen widget.

So, by an Investor's 2:14 PM ruling (#325 c7355832862), Edit Widget is not built for 1.0: T-6826, T-6827, T-6828 and T-6830 are dropped, and frame 4 of the drawing is not built. Placing a widget still uses today's one-row card (Choose a widget); a widget's settings are changed in the app only. Nothing is built around it.

**2026-12-22 (T-10127, Idris): Edit Widget now carries a widget's settings, for one placed copy.** an Investor's ask of 17 December (#503 c7813096031) is for values that belong to the placed copy, which the 2 December ruling had ruled out and which this section says there is no way to do. There is one now: a value picked in the card is that copy's own, so the app holds no second value for the card to fall out of step with, and the app's Setup is the default for what a copy does not set. The spike's finding stands (the app cannot rewrite what a card stored) and is why it is built this way. Rows: Widget, up to six Setting rows whose lists come from the chosen widget's Setup, and Parameter. Tap and button choices are still not in the card. How it works and its limits: `documents/app/widget-setup.md`.

### 23.6 What this changes in other records (dated lines added in this commit)

- [`pywidget/docs/design/premade-inputs.md`](premade-inputs.html): s1, s2.1, s2.5 and s2.6. The settings Page becomes the widget's Settings section (23.2); its fields, saving, lock, place picker, privacy and strings stand.
- [`pywidget/docs/decisions/ADR-011-widget-actions.md`](adr-011-widget-actions.html) s9: "the widget's settings" is the widget screen's Settings section; the rows are unchanged. s10 stands.
- [`pywidget/docs/decisions/ADR-012-project-manifest.md`](adr-012-project-manifest.html) s9: stands; the choices stay on the widget output, edited from its Settings section.
- [`pywidget/app-guide-05-being-built.md`](app-guide-05-being-built.html), `documents/app/project-setup.md`, [`ops/plans/app-features.md`](../company/app-features.html) s12.
- Open board lines, by a note each (`tools/board_tick.py note`): T-6084 (a widget's settings become its Settings section, not a Page), T-6755, T-4704 and T-6058 (their "settings Page" is the Settings section; their work stands), T-4557 (its rows move into the section), T-4478 (the premade settings screens no longer move into Pages).

### 23.7 Steps (board lines, each about 45 minutes of work; part of T-6808)

Idris, P1, from T-6807/T-6808 (an Investor #325 c7354015890, limited by c7355832862). T-6826 to T-6830 are built only if T-6825 answers yes to both of its checks; a "no" on either leaves Edit Widget out of 1.0 and drops them. Pernille reviews once per merge (Commandment 13), Maren checks the look against her drawing.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 23.7 Steps (board lines, each about 45 minutes of work; part of T-6808), scrolls sideways" style="--tw:734px" markdown="1">

| ID | Step | Proof |
|---|---|---|
| T-6818 | Group a project's parts as Widgets, Pages and Shared, and find the one-part case (`ProjectParts`) | ProjectPartsTests |
| T-6819 | Draw the project screen in three parts | seen, light and dark |
| ~~T-6820~~ | Withdrawn by the 5:01 PM rule (#325 c7360113379): every project opens on its project page | none |
| T-6821 | Open a widget on its display, Settings and files | seen |
| T-6822 | Show what a widget shows in its Settings section (SettingsPage's rows; the Gallery and widget-tap routes open the widget) | PremadeSettingsTests: an edit is read by the widget's next run |
| T-6823 | Put When tapped and Buttons in the same Settings section | WidgetActionSettingTests |
| T-6824 | Edit a widget's display in place with the Builder | BuilderCanvasUITests |
| T-6825 | Find what Edit Widget can show on iOS 27 (spike): rows per widget; tap and button choices in the one list; the card and the app's Settings kept in step both ways. A "no" on either of the last two leaves Edit Widget out of 1.0 (2:14 PM ruling) | this section, "Spike result" |
| T-6826 | Add the widget's Settings to the Edit Widget sheet | WidgetPlacementTests |
| T-6827 | Add When tapped to the Edit Widget sheet (built only if T-6825 finds it can be offered; if not, Edit Widget is left out) | WidgetPlacementTests |
| T-6828 | Keep the card and the widget's Settings in step: a card choice written to its Settings under the lock, the app's value shown in the card; nothing per placed copy | WidgetPlacementTests |
| ~~T-6829~~ | Dropped by the 2:14 PM ruling (#325 c7355832862): no per-placed-copy choices, so no run per set of them | none |
| T-6830 | Change a setting from Edit Widget on a long-press, in a UI test | EditWidgetUITests, light and dark |
| T-6831 | Bring the project screen's docs page and the app guide in line with the build | the page and its diagram |

</div>


### 23.8 Date effect

Release row now (`ops/milestones.json`, 12-01): likely Tue 2027-07-13, range 2027-04-04 to 2027-12-06. Figures in working days on the Xcode slot, mine, not yet measured:
- Edit Widget: likely 7.5 days, 1.5 weeks (best 1.0, worst 3.0): the spike 0.5, the Settings rows with choices from the chosen widget 2, When tapped 0.5, keeping the card and the app's Settings in step both ways under the lock 1.5, the app's side of it 2, the long-press UI test 1.
- The three-part screen, the one-part skip, the widget screen and the Builder in place: about 3.5 days, less what they replace (T-6084's settings Page and Pages' "premade settings screens registered as Pages", about 2.25 days): net 0.25 weeks (0 to 0.75).
- **Built** (T-6825 answers yes to both): likely 1.5 + 0.25 = 1.75 weeks later, 1.75 x 7 = 12.25, so 12 days: Sun 2027-07-25; range best 1.0 + 0 = 1.0 week, 7 days after 2027-04-04: Sun 2027-04-11; worst 3.0 + 0.75 = 3.75 weeks, 26.25 so 26 days after 2027-12-06: Sat 2028-01-01 (every low end and every high end added together, weeks times 7 rounded to the nearest day, the cautious way of `ops/plans/T-4266-release-range.py`).
- **Left out** (a "no" on either T-6825 check, per the 2:14 PM ruling): only the spike stays, 0.5 days, 0.1 week (taken at 0.5 days at both ends: it is a half-day check that stops at its answer). Likely 0.1 + 0.25 = 0.35 weeks, 2.45 so 2 days after Tue 2027-07-13: Thu 2027-07-15; range best 0.1 + 0 = 0.1 week, 0.7 so 1 day after Sun 2027-04-04: Mon 2027-04-05; worst 0.1 + 0.75 = 0.85 weeks, 5.95 so 6 days after Mon 2027-12-06: Sun 2027-12-12.

This record does not move `ops/milestones.json`; the release row moves by its own dated line if the chair takes these figures. The reply to the Investors is drafted in [`ops/plans/T-6807-date-effect.md`](../company/t-6807-date-effect.html).

Idris

## 24. Note of 2026-12-05 (T-7109): built-in components, ready-made data, and the weather item held

Source: an Investor, #325 c7397144921 (7:46 PM ET 12-03): "ready-made data (weather, clocks and the others the premades already have, reused); whole components (a die that rolls when its button is tapped, an icon showing the weather); each choice shown with an icon, easy to pick." Idris, with Maren's design rules. It records what T-7109's slices B and C built and why the weather slice is held; it changes no section above and does not move `ops/milestones.json`.

**24.1 Ready-made data.** The rows are `pywidget_builder/ready.py`'s, carried in the catalog export as `ready_data` (not a design row, so the catalog's minor is unchanged and the reader never reads them). Picking one in the Add menu writes `sources/<name>.py` (a plain data function the person may open in the code editor, T-7106), its sample in `samples/<name>.json` (DataSample's format, so the canvas and the Preview draw at once with no test run and no network), and in `pywidget.json` the source, a `bind` entry per output (the output's own name, or `<name>_<output>` when the widget binds that name to something else) and `formats.bind` 1, inside one coordinated write of the project folder; then a Value bound to the row's chosen output. A file of the person's own at that path is never written over. Two rows now: Last updated (the phone's clock read when the widget runs, as premade clocks.py reads it) and Dice (one six-sided die from `os.urandom` with no bias, as premade dice.py rolls). Last updated (named "Date and time" until Odalys's review L12, where it read as a broken clock) is when the widget last ran, not a ticking clock, and its name and the line the Add menu shows under it (the row's `about`) say so: a bound Value is text from the run, a datetime cannot be kept in a sample, and pywidget_ui has no live wall-clock style (its `time` and `date` styles show the instant given; only `relative`, `offset` and `timer` count on their own, and they show a span). A ticking time needs a Value format for a live date that a sample can hold, a later step. Each output carries a `title`, the words the Value's data picker shows for it before the row's name (L15: "Roll", "Time it ran", never the bind name); the person's own data is shown by its bind name.

**24.2 Built-in components expand into ordinary blocks.** A component from the Built in shelf (section 11) is, for now, ready-made data and a group of catalog blocks that show it (ready.py `COMPONENTS`). Inserting one adds its data as 24.1 does (with no Value of its own) and its blocks, each with a fresh id (section 4.1), every setting written `@<data>.<output>` replaced by the bind name that output got. Nothing of the component remains in the project but those blocks and the data function: no `components/<name>/` folder and no `component.json`, so the design file, its reader and the compiler are unchanged, and the same component inserted twice gives two sets of ids. Section 11's folder form stays the form for Mine, From my projects and sharing, which are later steps. The first is the die: a Column holding a Value bound to the roll (Large Title, bold) and a Button whose action is refresh, labelled Roll. Slice 1's rule holds: a refresh Button shows the refresh arrow whatever its words, and its words are what VoiceOver reads; a die-face action is T-6857's.

**24.3 Weather is held (slice D).** The weather data and the weather-icon component (a Symbol with an optional bind setting) are not built in this line yet, because a data function cannot meet MET Norway's terms with what the runtime gives it today. The terms (L16-data-sources.md's row, and the terms page as premade weather.py records it, revision 2026-11-05) ask for: a User-Agent naming the app and the company site; every answer cached, and asked again only after its Expires, with If-Modified-Since; at once less traffic on a 429 (and Retry-After honoured), a stop after a 403; and no new data while the app is not in use. Premade weather.py meets them with its own file as the cache (`fetch`, `due`, the locked save) and by running only in the app lane. A data function has none of that:
- it has no store of its own: bound.py runs it as a fresh module with no file to keep an answer, its Expires or a backoff in, and the widget extension may not write the shared folder (ADR-007 s8, as feed.py records it);
- `pywidget.feed`, the nearest helper, keeps the parsed data only (no Last-Modified, no Expires, so no If-Modified-Since and no Expires-timed ask), has no backoff on 403 or 429 (only a daily count), keeps nothing in the widget lane, and lets the widget lane make one request a run, which the "not while the app is not in use" term rules out for MET Norway;
- a data function cannot tell which lane runs it (no public call says so), so it cannot refuse to ask from the widget;
- a data test (T-6081) runs the function and must write no state (DataTestGate), so a cache the function wrote itself would need the gate to know about it.
The smallest safe design, for its own slice with Pernille (the runtime is hers): a per-project weather cache file in the project's data folder, read and written only through one runtime helper that holds the premade's rules (`fetch` and `due` moved, not copied: User-Agent, Expires, If-Modified-Since, the 1-hour floor, the stagger, the 429, 403 and error backoffs) under the premade's lock, that asks only in the app lane and only reads in the widget lane, and that a data test runs against its own throwaway copy. Until then no Builder data function asks MET Norway, and no test fetches from it. The Symbol's bind setting is held with it: it is a catalog row change (minor 4) with no ready-made data to bind yet but the die's `face`, so it goes in with the weather slice, where the Edit with AI rules change with it.

## 25. Live Activities and Controls: where they sit on the project screen (T-7331)

Source: an Investor, #325 c7427559648 (6:51 PM ET 12-04): Live Activities and Controls are not a build focus now (their lines, T-7149 and T-7148, are P3), but the project screen's structure must already hold them where it feels most natural, beside Widgets, Pages and Shared (section 23) and the Builder's Setup, so that adding them later needs no redesign. Maren, with Idris. Drawing: `documents/app/project-screen.md`, "Live Activities and Controls", and `documents/app/project-screen-live.svg` (code-drawn, light and dark, the Swiss set of `creative/approved.md` item 10, nothing new in it). Nothing here is built; it changes no section above and does not move `ops/milestones.json`.

**25.1 The decision: two more kinds of part, in the one list.** A Control and a Live Activity are each a part of a project, as a widget is: something the person makes, places somewhere iOS draws, and opens in the Builder. So the project screen gains two groups, and its order becomes **Widgets, Controls, Live Activities, Pages, Scripts, Shared** (`ProjectProductKind` in `ProjectParts.swift` gains `control` and `liveActivity` between `widget` and `page`, each with a heading string beside "group.widget"). Why there: the first three are what a person places (the Home Screen; Control Center, the Lock Screen and the Action button; the Lock Screen and the Dynamic Island) and each is drawn in the person's own style; Pages open in the app and Scripts are code, so they stay after. The order of section 23.1 (Widgets, then Pages, then Shared) is unchanged; the new groups sit inside it.
- **No redesign, nothing to hide.** An empty group shows no heading (23.1), so a project with no Control and no Live Activity looks as it does today, frame 1 of the old drawing stands, and nothing is shown for a feature that is not built. The screen's line under the title counts parts ("5 parts, 1 shared file"), not widgets.
- **A row, not a card.** A widget is a card because it is drawn at real size on a grey field. A Control (a tile) and a Live Activity (a wide, short banner) have no size worth a card on a phone's list, so each is a row: a small picture of it in the person's colours, its name, one line saying what it is, a chevron. The row's line names what it runs or what starts it ("Button. Runs fetch_tides()"); that function or Script is not a part and stays where it is (Shared or Scripts), as a Shortcuts action stays part of the Script it runs (T-6818).
- **It opens as a widget does (T-7105, T-7446).** Tapping the row opens the Builder on Setup: one screen, two modes. At the top the part drawn at real size with its own control (a Control: Button or Toggle; a Live Activity: Lock Screen or Dynamic Island, two displays of one part, as a widget's sizes are); below it one Settings section in two groups, **What it shows** and then what the part does (a Control: **What it does**, When tapped; a Live Activity: **What starts and updates it**); the pencil starts Edit, and Save or Discard ends it. The ask says "Setup tab": the build has had no tabs since T-7446, so Setup is the mode a part opens on, and nothing in this section depends on there being tabs. The Settings follow 23.2's rule: kept in one place, in the part's own output of `pywidget.json`, edited from Setup and from Edit, never copied.
- **In the manifest.** ADR-012 s4 reads `widget`, `run`, `shortcut` and `page` and refuses any other kind, so these are two new output kinds (`control`, `live_activity`, names that fit the output-name rule). Adding them is a dated line in ADR-012 with the build step; it is not done here.
- **Add.** The + sheet (`documents/app/new-project.md`) offers Control and Live Activity when the part can be built, not before.

**25.2 What iOS keeps, and what this does not settle.** The person adds a Control from Control Center, the Lock Screen or the Action button, and a Live Activity is started by a script while PyWidget runs; so Setup sets what the part is, never where it goes, as for a widget on the Home Screen. A Live Activity updated by push while PyWidget is closed needs a server, which waits for the Investors' approve (T-7149) and is not drawn. The row names in the drawing (Name, Symbol, Title, Shows, Started by, Ends: After 8 hours) are placeholders to show the shape of the two groups; T-7148 and T-7149 decide the real ones, with the sizes and the date effect they owe on #325. Whether a Toggle shows a value row, the Dynamic Island's three layouts (compact, expanded, minimal) on Setup's control, and what Edit draws for each, wait for those lines.

**25.3 What a later build touches.** One case and one heading string each in the kind list; Setup's rows per kind; the manifest kinds; the + sheet's rows; the line counting parts under the title, which is not built yet (`documents/app/project-screen.md`). The project screen itself is not redrawn. Idris is asked to check the Swift side of this plan: Maren read the kind list from the file and has not run it.

Maren

## 26. Amendment of 2026-12-13 (T-8259): the Builder's code and parts, one Builder per project, Scripts in it

Source: an Investor, #503 plan mode c7641206455 (8:25 PM ET 12-11), his answers c7641348847 and c7641389819 (8:33 and
8:35 PM ET), and his approval of the 23 T-8258 frames as drawn, c7642558358 (9:39 PM ET; `log/rulings.md` 2026-12-11
9:39 PM, with the one undrawn choice the company made: a part switched away from with unsaved changes gets a dot in the
picker, and no question). an Investor, typed into a Mac mini session at 12:29 AM ET 12-13 (`log/rulings.md` 2026-12-13
12:29 AM): the one Builder holds all of a project's Widgets, Pages and Scripts, "including support for scripts that do not
impact a visual component". The plan is [`ops/plans/builder-code-and-parts.md`](../company/builder-code-and-parts.html); the frames and their words are
[`pywidget/docs/design/builder-code-and-parts.md`](builder-code-and-parts.html) (Part A, frames 01 to 08 and 18 to 21). Idris.

**What stands.** One way, strict: Python is never read back into blocks (c7149027427 A). The strict design-file reader
and its caps, the fingerprints, the Builder's own copy, Undo and "Back to the Builder" (section 9); section 9's cases 1
to 3 for a change made outside the app, case 2 included (a design file changed outside the app that still reads is
kept); every rule about files from someone else (sections 9 and 11, Q1 A); 22.1's frame for a new Widget or Page;
22.3 to 22.5; 23.1's groups as `ProjectProductKind` builds them (Widgets, Pages, Scripts; Shared is not a part);
section 25. What changes is how code is edited while the Builder is on, and that the Builder is one screen per project.

### 26.1 Compiled files are view-only while the Builder is on (answer 1; frames 01 to 03)

While `builder.on` is true, a widget's compiled view (`widget.py`) and its design file open read-only, in the Builder's
Code and in the code editor alike: a lock tag, no Run (the widget on the stage is the view's preview), and the note "The
Builder writes this file. Change it in Layers, or turn the Builder off to type in it." (draft words, frame 01) with a
link to the one way to type in it. This **supersedes 22.2's last two rows** (the first-edit warning on the compiled view,
and the save-time reading of a design file edited in the editor with its "Add it back") and the matching part of
section 9's 12-01 amendment note: nobody types in these files while the Builder is on, so there is no first edit to warn
about and no in-app design-file edit to read back. "Add it back" stays where it still has a use: a design file changed
outside the app that case 3 would otherwise turn off, which Pernille's step-12 list governs.

**Turn the Builder off** is a row of its own in a BUILDER section of the part's Setup (frame 02), the screen's only
red row, and asks first (frame 03, a system alert: "Turn the Builder off? You can then type in widget.py. Layers will
say This widget is code until you go Back to the Builder."). It does what section 9's "Edit by hand" did: `builder.on`
false, the banner with Undo, "Back to the Builder" later. It is the only way to hand-edit a compiled file. Built by T-8260.

### 26.2 Code is the project's files (answer 2; frames 04 and 18)

The Builder's Code tab opens on the project's files as a list in three groups: **Compiled, read only** (each view and
design file the Builder writes, locked), **Functions** (button and data function files), **Helpers** (every other
Python file; a Shared one is tagged Shared and is as editable as the rest). Each row says in one line what the file
holds and which parts use it. A locked file opens as 26.1 says; any other opens full screen (26.3), and its edits join
the part's draft, so Save and Discard keep or drop them with the rest. Editing a function or helper never turns the
Builder off (section 9, "What never turns the Builder off"). On an iPad the list and the open file are two panels beside
the stage, which narrows to 380 pt while Code is open (frame 18). Built by T-8261.

### 26.3 One function full screen, with Run, its console and the live widget (answer 3; frames 05 and 19)

A function opened from its layer row or from Code takes the whole screen: the same editor as Code, showing only that
function's file; the live widget (80% on the iPhone, its own column on the iPad) beside the sample inputs; Run; and the
function's console (its prints and its result). **Sample inputs**: a function that takes `state` and `args` runs with
the "Run with" values, which are kept in the project beside the function, as a data function's saved sample is
(`DataTest`, c7250545393), so they are the same on the next open and on another phone with the project. Running it runs
the function as a button tap would (ADR-011), against the part's draft, so the live widget shows what the tap would
draw; nothing is sent to the Home Screen until Save. Built by T-8262.

### 26.4 A rename reaches the whole project, after listing the places (answer 4; frames 06 and 20)

Renaming a function starts from its name (frame 06). Before anything changes, a sheet lists every place the name is
used, in three groups: in this part's files, in the Builder (bindings and button actions in the design files), and in
the project's other widgets and Pages; each row gives the file and line, or the piece. The button names the count
("Rename in 9 places"). The places are found by reading the Python with `ast` (definitions, calls, imports, attribute
references to the module it lives in) and the design files' function references, so text in a string or a comment is
not renamed; the sheet says that a name built while the code runs (`getattr`, text) can't be found. A new name that is
not a Python identifier, is a keyword, or is already used in a file the rename touches is refused with the reason. The
rename is one coordinated write: every file changed, the views compiled again from the changed design files, the
fingerprints, the Builder's own copy; Undo puts every file back. The finding and rewriting live in the app's Python
(`pywidget_builder`), so the host tests check them. Built by T-8263.

*Changed 2026-12-25 (T-13111), 26.2 to 26.4:* an Investor asked (#503 c8070026330) that "the code editor should be the
same regardless of whether an editable function is selected", and prefers the one "built directly into the Builder". So
no file opens full screen any more: a function opens in Code like every other file, at its `def`, under the same
preview. A line under the file bar says what Run runs and holds "Run with" and Rename; the prints and the result are in
Code's Console; the preview shows the returned state until the saved one is asked for. What a run passes, where its
values are kept and what a rename changes stay as written above. The page:
[`pywidget/docs/design/builder-one-code-editor.md`](builder-one-code-editor.html).

### 26.5 One Builder per project: the parts picker (answer 5; frames 07, 08 and 21)

The Builder is one screen per project. Its title is a picker of the project's parts (a menu on the iPhone, a popover on
the iPad), in 23.1's order: **Widgets** (each with its sizes), **Pages** (each with its count of blocks), **Scripts**
(26.6), then New widget, New Page and New script. To make room on the iPhone the view button beside it keeps only its
icon (frame 07, approved). Swiping the stage moves between the sizes of the chosen widget only; it never changes the
part, so Layers never swaps under a swipe. A Page is not a size: its stage shows the Page cut off at the foot to say it
scrolls, a label stands where the size dots were, and Layers lists the Page's blocks (frame 08; the Page's own blocks are
T-4478's). **Per part, as today**: each part keeps its own Layers, draft, undo, Save and Discard, and Builder on or off.
A part left with unsaved changes keeps them while the Builder is open and shows a dot in the picker; there is no question
on switching. Discard and Save act on the part on screen; leaving the Builder with any part's changes unsaved asks
once, naming the parts. Nothing project-wide is built: no undo across parts. Opening a part from Projects (a card's
drawing, `ProjectLanding`) opens the one Builder on that part. Built by T-8264.

### 26.6 Scripts: parts that draw nothing (an Investor, 12-13)

A **Script** is 23.1's: a `run` output, together with any `shortcut` output that runs the same file (`ProjectParts.groups`).
It draws nothing on any screen, so the Builder has no stage, sizes, Layers or Builder switch for it. Chosen in the
picker, a Script shows:
- **Where the stage would be, its run**: Run, the time and outcome of its last run in the app, and its console (prints,
  the error with its line). A line under it says what starts it: "Runs when you tap Run" and, for each Shortcuts action
  on its file, "Shortcuts: <its title>". A script runs as a whole file, as the editor's Run runs it (`ConsoleModel.run`),
  so it needs no sample inputs; in the Builder it runs the part's draft text with the project's folder as its working
  folder and first import path (the text run the editor's preview and nested files use, T-6749, T-7106), so trying an
  edit needs no Save. One run at a time, as everywhere in the app (T-0568).
- **Below it, Code**: its file open and editable, with 26.2's list of the project's other files a tap away. A Script is
  ordinary Python the Builder never writes, so nothing about it is read-only and nothing in it turns the Builder off.
  Its edits join its part's draft, like any Code edit (26.2).
- **The AI button** opens the project's session, as on any part ([`ops/plans/ai-everywhere.md`](../company/ai-everywhere.html), T-8266, which swaps the
  Code panel for the chat here as it swaps Layers or Code on a widget).

A script that writes files a widget reads, or asks for widgets to refresh, does so through the same calls as from the
editor (ADR-007); the Builder shows only the script's own run.

**Which projects open in the Builder.** 22.1 gave a project made with only a Script no `builder` entry and never offered
it the Builder. The entry stays out (there is nothing to compile, and nothing to turn off), but the one Builder now opens
on any project with a Widget, a Page or a Script, so a Script-only project opens on its Script there, and New widget or
New Page in its picker writes 22.1's frame and the `builder` entry at that moment. This is closer to the Investors' own
words of 12-01 ("only a project started from scratch never offers the Builder", c7330984689): a project from scratch,
with no part, still opens in the code editor and never offers the Builder. Built by T-8416.

*Changed 2026-12-25 (T-8092), after the Investors' answer on #608 (A, yes):* a project with no part opens in the Builder
too, on Code, each Python file as a Script. Nothing is written into its `pywidget.json` for that, and it still has no
`builder` entry and no Layers. Every way into a project's Python now opens the Builder on Code
([`pywidget/docs/design/builder-code-paths.md`](builder-code-paths.html)).

### 26.7 What this changes elsewhere

- Section 9 and 22.2: as 26.1 says. 22.2's first table row (ordinary Python is free) stands.
- 22.1: as 26.6 says.
- 23.3 ("The Builder is not a screen of its own reached from the project"; already narrowed by T-7105's Setup tab): the
  Builder is one screen per project, reached from a part. The project page (23.1's groups) stays the overview, where parts
  are added, removed and set up; each row and card opens the Builder on its part.
- `ProjectLanding` (`ProjectCardActions.swift`): `.page` and `.script` land in the one Builder on that part once 26.5 and
  26.6 are built; until then they land where they do today.
- [`ops/plans/builder-code-and-parts.md`](../company/builder-code-and-parts.html), the person's pages `documents/app/builder.md` and `documents/app/project-setup.md`:
  each build step brings its page in line.

### 26.8 Steps (board lines, each part of T-4477)

T-8260 (26.1), T-8261 (26.2), T-8262 (26.3), T-8263 (26.4), T-8264 (26.5), and T-8416 for 26.6, the Script part in the
picker with its run, console and Code, after T-8264. The release date is not re-estimated here: the Script part
reuses the console and the editor the app already has (the editor's Run for a script file), and the Operator re-reads
the range when T-8264 is sized.

Idris

## 27. Amendment of 2026-12 (T-11381): a setting follows a value

Source: an Investor, #503 c7918287053 (11:04 AM ET 12-21), and the design [`pywidget/docs/design/atomic-layers.md`](atomic-layers.html), section 3.
First step: T-11473, 2026-12-24, the file and the Python reader. Pernille.

### 27.1 The record (s4.1)

A block may have `follow`, an object of `set` and `look` (at least one, neither empty), beside its own `set` and `look`.
Each part is keyed by a row the block takes that the catalog marks `follow`, and each value is a **follow record**, a
typed value in one of two forms (a number's; the other types' are 27.8):

- `{"bind": <name>}`: the value as it is.
- `{"bind": <name>, "from": [a, b], "to": [c, d], "clamp": true}`: a straight line, `a` drawn as `c` and `b` as `d`.
  `from` and `to` come together, two ends each. A `from` end is a number or `{"bind": <name>}`; a `to` end is always a
  number, so what the setting takes is checked when the file is read. `clamp` is true when left out.

The fixed setting stays in `set` or `look`, and is what a missing value draws. The marked number rows are: in the looks
`padding` and its four edges, `width`, `height`, `corners`, `opacity`, `x`, `y`, `font_size` and `rotation`; in a Shape
`line_width`, `corner_radius`, `sides`, `start` and `end`. **No value is code, a formula or an expression**, as s4.1
says: a record holds names and numbers and no operator. Computed values (plan F9) are the design's `formulas`, section 28;
a record may name one.

### 27.2 What is refused

Every fault is `bad_setting` on the block, found after its `look` and before its `by_size` and `show_on`:

- a `from` of two numbers whose first is not the smaller. Its words end "Make the first number smaller than the second."
  With a value for either end it can't be told here, and the helper answers it when the widget is drawn (T-11474);
- an end that is a bool, not finite, or past `NUMBER_LIMIT` in `from`; a `to` number outside the row's own limits, or a
  value's name in its place. `to` may fall, and may be a fraction on a whole-number row;
- a row the block doesn't take, one the catalog doesn't mark, and on the root any row it doesn't have (`PIECE_ONLY`);
- a row that also has its old `<row>_from` in the same `look` or `set`: two values for one setting;
- an empty part, an unknown field, a form that is another type's (27.8), and `"auto"` or share ends, until the step that
  adds them.

### 27.3 The old rows

`x_from`, `y_from`, `width_from`, `height_from`, `corners_from`, `rotation_from` and the rest (`catalog.FOLLOW_OLD`)
stay in the format with their own rules and are never rewritten. `design.follows` reads each as the record it says, the
value as it is. A record of that form on a row that has an old one compiles to the old row's bytes; every design from
before compiles byte for byte as it did.

### 27.4 At one size (T-9887)

A `by_size` part may have a `follow` of its own, by the same rules; the root's may not, for it holds only its tap. At
that size (`design.at_size`):

- a follow the part gives takes the place of the block's fixed row, its follow and its old `<row>_from`. A fixed row in
  the same part is what a missing value draws; with none it is the row's default;
- a fixed row or an old `<row>_from` the part gives takes the place of the block's follow;
- a fixed row alone leaves the block's old `<row>_from`, whose fallback it is, as it did before this amendment.

### 27.5 Names (s4.2)

The reference check and a rename read every `bind` in a `follow`, a record's and an end's, at every size.
`design.data_slots` is the one walk over a block's bound names, and both use it: a new place for a name is added there
and nowhere else (T-11839's tag on a linked copy was the next). A List's or a Board's cell names are the item's fields
and are still not walked (T-7931).

### 27.6 An older app

`follow` is catalog minor 48. An older app answers a design that has it with `bad_key` ("has a field the Builder doesn't
know"), and one that has it only inside a `by_size` part with `bad_setting`, as it did for `by_size` before minor 41: the
file carries the catalog's major only, so "made in a newer version" can't be said. A test holds both
(`test_follow.py`, `test_an_older_reader`). A shared design (`community.py`) with a `follow` is refused until a decision
adds it, as `by_size` is.

### 27.7 What this step leaves

- This step held the range and T-11474 draws it. A record that is not an old row's form (a range, or a value as it is on
  a row with no old one, such as `opacity`) stays on the drawn block's `follow` (`compiler.by_size_roots`), and the view
  draws it with `bound_map(...)`, its fixed setting where the value is no number (`_Writer.follow`). What the compiler
  decides from a fixed row it decides from a follow of that row too: a piece with a followed size or place is placed
  (`compiler.placed`), a Python layer with followed corners or rotation keeps its background in its box
  (`blocks/python.py`, `spreads`), and a picture that fills its layer is cut at the layer's edge when a range
  brings its corners to 0. The old row `corners_from` keeps the bytes it had, so there a picture whose value is 0 is
  still drawn past its layer.
- No screen offers a follow of its own: the Builder's Follows row is step 4 of the design (T-11475). The old menus
  (Follows Data, Corners from, Width from and the rest) show the value a record of their row follows, and a pick there,
  "Its own" too, takes the record's place, for the reader refuses one setting with two values (`dropFollow`). A range in
  such a record goes with it. A record of any other row (`opacity`, `padding`) has no menu until T-11475.
- A `corners` follow on the widget's own block (the root) is drawn like any other, through `bound_map`. The root never
  took the old row `corners_from`, and still refuses it.
- The design's caps (16 entries a block, 8 stops, 16 steps) are not kept: 27.8.
- `json_depth` stays 32. A follow with a value for an end, inside a `by_size` part, on a block at the twelfth level of a
  version 2 design nests 33 deep and is `too_deep`. So do steps and a table there, and a ramp, which nests one deeper
  (T-11476 measured it; `test_follow.py`, `test_how_deep_a_follow_may_stand`). On the block itself all of them read at the
  twelfth level, and in a `by_size` part up to the eleventh. **Since T-12060** `json_depth` is 40, for a tap's list of
  steps, and all of these read at the twelfth level in a `by_size` part too.
- The Swift reader takes a `follow` on the block with this step, and a `by_size` with T-10028, its `follow` included. The
  shared table therefore has no case of the second; `test_follow.py` has.
- Still to come from the design's list for this section: the Repeat's names and share ends, Components made of layers,
  and ADR-002's share frame and Text runs.

### 27.8 Colours, choices, symbols and switches (T-11476)

Written 2026-12-25, joined 2026-12-27, catalog minor 57. Pernille. A row's type says which forms its record has
(`catalog.FOLLOW_FORMS`, in the export as `follow.forms`), and a row takes no other type's. Every marked row still takes `{"bind": <name>}`.

- A **paint**: `{"bind", "from": [a, b], "ramp": [{"at", "paint"}, ...], "blend"}`. The value's share of the way from `a`
  to `b`, held to 0 to 1, picks a colour: blended between the two stops it is between, or with `"blend": false` the last
  stop's at or below it. `from` is a number's (27.1). Two stops or more, the first at 0, the last at 1, each past the one
  before. A stop is a colour and its dark twin, **never a theme's role alone**: iOS works a role out as it draws, so the
  widget's Python has no colour to blend. T-12802 is the way for a theme's own colours.
  A stop may be a colour that kept the role it was (T-13057, s4.1), `{"role", "color", "dark"}`: a colour picked in a steered
  widget is one, and it has a colour to blend. The file holds the stop as it was picked, its role too, and a save keeps it.
  What is drawn is the colour alone, as for any colour from data (`bound_ink`), so in Tinted and Clear a ramp is at full
  strength whatever its stops' roles say: two stops may have two roles, and which strength a blend of them has is not
  decided. A role the catalog doesn't have, or one with `dark` and no `color`, is no paint and is refused as such.
- A **choice** or a **symbol**: `{"bind", "steps": [{"below", "use"}, ...], "else"}`, the first step a number is below, each
  past the one before, else `else`; or `{"bind", "table": [{"is", "use"}, ...], "else"}`, the first row whose words the
  value is, else `else`, and with no `else` the fixed setting. Each `use` is a value the row itself takes.
- A **switch**: `{"bind"}`, on while the value holds (`show_when`'s rule), or `{"bind", "is": <words>}`, on while it is those
  words (`show_is`'s rule).

For a paint, a choice or a symbol, a value that is missing, of the wrong kind, not finite or too large draws the fixed
setting, as in 27.1. A switch is off with a missing value, whatever its fixed setting; only in a List, an item without the
field keeps the fixed one. Nothing is ever an error. A Button's or a Gauge's symbol that has no fixed one draws no symbol
then.

**A background that follows** (12-25, from Odalys's review). A layer whose only background is a ramp has its theme's
corners, as one with a fixed background has, and none while the value gives no colour. The value as it is has none, as the
old `background_from` it is written as. The **widget's own** background is painted in one of two places. In a widget with a
theme, or one whose background a Python layer gives, every form fills the whole widget, edge to edge. In any other, the value as it is
fills the whole widget (the old `background_from`), and a ramp, like a fixed colour, is behind the content, inside the
widget's margins: so going from "as it is" to a ramp moves the colour inward. A fade one of whose parts follows draws, on a
layer that has an old `background_from` or `foreground_from` too, what the same fade fixed draws there: none under a
background from data, and under a foreground from data the fade while the data gives no colour. A Text whose **text style**
follows has its theme's typeface while the style drawn is a display one (Title 3 and up), as the same style fixed has.

**Which rows.** Every paint, choice, symbol and switch row whose answer can be worked out as the widget is drawn is marked;
the comment over `catalog.FOLLOW_KEY` names each row that isn't, and `test_follow.py` holds the list. The reasons are: the
root alone takes it, for the whole widget (`edge_to_edge`, `invisible`); it decides which code or pictures are written as
the design compiles (every Animation row, a Chart's and a Pattern's `kind`, a Button's `action`, a Value's `format`, a
layer's `motion`); it is held to the rest of the design as that compiles (`cut`, `curve`, a Chart's `own_voice`); it says
how the data is shaped, and the wrong answer is an error in the widget's place (a Chart's `paints`) or another number of
rows than the design was held to (a List's `days_show` and `week_starts`, T-14007); or it is itself the
rule by which a layer shows (`show_from`, `show_in`, `show_top`). A picture's file and a link are of other types: which
file follows by a table, in the design's section 2, is not built, and a link keeps its `link_from`.

**Old rows.** `background_from`, `foreground_from`, `text_align_from`, `strikethrough_from`, `kind_from`, `mark_from` and a
Symbol's own `bind`, which names it, read as the value as it is, and a record of that form compiles to their bytes (27.3).

**No caps.** The design asked for 16 entries a block, 8 stops and 16 steps. Maren's note of 24 December drops a cap that no
iPhone needs, and none does: a list here becomes one constant in the widget's Python and one answer in its tree, so the
file's 256 KiB is the bound.

**What is refused** is refused as in 27.2, `bad_setting` on the block. Three faults have words of their own (Maren's,
T-11805), said in this order and before a `from` that doesn't rise and two values for one setting: a stop that is a role
alone, stops out of order, steps out of order.

**An older app** (minor 48 to 56) knows `follow` and not these forms: it answers with `bad_setting`. An app from before 48
answers as in 27.6.

## 28. Amendment of 2026-12 (T-9946): small formulas

Source: what the Investors asked (an Investor, #503 c7770468508 and c7755192748; an Investor, #547 c7937778690) and the design
[`pywidget/docs/design/builder-formulas.md`](builder-formulas.html) (T-11774), whose "Settled" part holds every rule. Pernille; written 2026-12-25, joined 2026-12-26.

**A setting is never code or a formula. One list, `formulas`, holds formulas in the closed language of builder-formulas.md, read
only by our own reader.** That amends s4.1 and leaves the rest of it as it was: a block still names a value, and the name may be
a formula's.

- **The file.** `"formulas": [{"name", "title", "formula"}]`, optional, at the top, since the catalog minor `FORMULAS_SINCE` in catalog.py. A wrong
  shape, a name given twice, a circle or a formula that can't be read is `bad_formulas`. Swift reads the shape alone; Python reads
  the formula at each compile. An older app answers `bad_key` and leaves the file as it is.
- **The view.** The compiler writes each formula as calls of `pywidget_ui._formula`: no `eval`, no attribute read, no name from
  the formula but as a quoted word. A run works them out after the data function and the saved settings, and puts each answer
  beside the data under its name, so everything that reads a name reads a formula. A formula wins over data of its name.
- **What says no.** The Gallery refuses a shared design with formulas (`community.REFUSED_TOP_KEYS`; ADR-006 stands). Edit with AI
  keeps the list as it is and writes none. A preview that runs no code of a project draws none of the answers.
- **A tap.** A Button that changes a saved value a formula reads has `"draws": true` in the document's `actions`: the rule saves,
  and the answer needs a run. The app reads the mark with T-11891; until then such a widget shows the new answer at its next run.
- **What this step leaves.** No screen writes a formula yet: that is step 4 of the design (its section 7).
{% endraw %}

</div>
