---
layout: "default"
title: "A linked component: change it once, every copy changes (T-11776)"
section: "documents"
description: "Idris wrote the model and the files, Maren the panel and the words, Pernille the review. The build is section 8&#x27;s twelve steps and T-9995. No app code is written."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/linked-components.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/linked-components.md</code></span></div><h1>A linked component: change it once, every copy changes (T-11776)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Status: ready to build.** Reviewed by Pernille, 2026-12-22, 5:00 AM ET (section 11). Step 1 waits only for T-11473, which changes the same readers. Still to measure: the time on an iPhone.

Idris wrote the model and the files, Maren the panel and the words, Pernille the review. The build is section 8's twelve steps and T-9995. No app code is written.

"Tried" means run on the Mac with a throwaway prototype, through the package's own reader and compiler (`/Volumes/SANDISK SSD/company-scratch/`: `T-11776-idris`, and `T-11776-pernille` with the review's changes). All else is by reading (section 10). Words in quotes for the person are final.

Folders: **B** `pywidget/python/pywidget_builder/`, **R** `pywidget/ios/App/Runtime/_pywidget_runtime/`, **A** `pywidget/ios/App/`, **S** `pywidget/ios/Shared/Bridge/`, **C** `pywidget/ios/Core/Sources/PyWidgetCore/`, **T** `pywidget/tests/`, **X** `pywidget/ios/Tests/`, **D** `documents/app/`.

## In short

- **Yes, inside one project.** A person turns a layer or a group into a component. Each copy keeps its layers in its own design file, as today, plus a small tag saying which component they came from.
- **Nothing else changes until the person says so.** After the component is edited, the app lists every place it is used. Update changes them all; one Undo puts them all back.
- **A copy keeps what is its own:** its place, its name, its data, and any value changed on it. Unlink makes it ordinary layers.
- **The compiler, the Home Screen and designs from before are untouched.** A design draws the same with its tags as without, and making a component leaves the widget's code the same, byte for byte (tried).
- **An older app can't open such a design in the Builder**, though its widget still draws. So both readers learn the tag in 1.0 (step 1), even if the panel comes later, and they keep whatever a later version adds to it.
- **"Whether" needs no new question to the Investors** (section 1).

## 1. The ADR's rule

**What was asked, and what was not.** No message says "build linked components" in those words. In order:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The ADR&#x27;s rule, scrolls sideways" style="--tw:762px" markdown="1">

| When (ET) | Who, where | What it says of this gap (F7) |
|---|---|---|
| 12-15, 7:57 PM | an Investor, #503 c7755192748 | Approves the gap-forward approach. The Company's proposal just before it said F7 should wait; recorded so (`log/rulings.md:6083-6087`). |
| 12-16, 7:22 AM | an Investor, #503 c7770468508, which T-9995 cites | Asks the Company to explain why F6 to F9 wait, and whether that still holds. He wants "essentially everything that's possible with Python to be renderable using the Layers/atoms". A link draws nothing new, so this alone doesn't ask for it. |
| 12-16, 7:29 AM | an Investor, #503 c7770674155 | On gaps that only help organization: if the only cost is time, "they should absolutely be built"; any other tradeoff must be told to the Investors at once. |
| 12-16, 7:30 AM | Company's reply, c7770711723 | Names F7's tradeoffs: someone edits one widget and is surprised that another changed, so it needs a clear linked or unlinked state and a way to unlink; and there is more to learn and to test. Its answer: "build them, designed for simplicity". |
| 12-16, 7:36 AM | an Investor, #552 c7770854927 | "Ultimately, we want to see progress on closing the gaps"; recorded for T-9993 to T-9997 (`log/rulings.md:6171-6176`). |

</div>


So the ask is real, but it is the 7:29 and 7:36 messages that carry it. A note on T-9995's line names them.

**<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">Ruling</span>: the rule stays, and gains one addition.** The sentence is "a change in the library never changes a widget already placed" (ADR-008:222).

1. **It is about the library,** which lives outside every project (ADR-008:221). Here the source is the project's own `components/<name>/` folder, where section 11 already puts an inserted component. A project still carries all it uses, and nothing outside it changes a widget.
2. **One change already reaches a whole project, after a list:** a rename (26.4, ADR-008:565; `A Builder/BuilderRename.swift:12`).
3. **It is the Company's own sentence.** Ines accepted the ADR as chair (ADR-008:3). The Investors' words behind section 11 ask for a library for each person (c7142863083, `log/rulings.md:3894`), not for this rule. So the Company may add to it.
4. **The surprise the Investors were told of can't happen:** no other widget changes before the list and the tap.

[`general-layers-plan.md`](general-layers-plan.html) section 5 kept a linked option "not before A has shown people cannot find the knobs". The Investors' answer came after that plan, and this design needs no knobs: any value can be changed on a copy.

**The amendment, word for word.** T-9995 adds it to ADR-008 as section 28 (`atomic-layers.md:101` has taken 27), and changes nothing above it:

> ## 28. Amendment of 2026-12 (T-11776): a copy may be linked to a component of its own project
>
> 1. **Section 11, "Inserting copies", stands:** a change in the library never changes a widget already placed. Added: a component in the project's own `components/<name>/` may have linked copies. A change to it reaches those copies, in that project's designs and no others, only when the person updates them, after the app has listed the places. Any copy can be unlinked, and is then ordinary layers.
> 2. **Section 11, "A component":** a block component made in the Builder is one file, `component.json`: its title, its layers, its settings fields, what each of its data names reads, and the catalog minor that wrote it. There is no separate fragment file. Author, licence, sample and what it touches come with sharing (T-7110).
> 3. **Section 4.1, "Blocks":** a block other than the root may carry `component`, the tag of a linked copy (docs/design/linked-components.md, section 5). It draws nothing. Its layers stay in the design file, with ids made from the copy's own id and the component's, unique in the document and the same after every update. A key inside the tag that a reader doesn't know is kept, not refused: the one exception to "Read strictly".
> 4. **Sections 9 and 22:** a component file is data. Changed outside the app, it changes no widget by itself and never turns the Builder off. The app never writes over one it can't read. Code lists it as text to read (26.1).
> 5. **Section 12:** a design's <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> hold for a component, and for every design after an update. An update that would break one writes nothing.
> 6. **Section 24.2 stands:** ready-made components expand into ordinary layers and are linked to nothing.

## 2. Which copies change, and the source

- **Every linked copy in the same project:** in one design, in its other displays, and in the project's other widgets. Only a widget has a design (`R app_manifest.py:724`), so Pages and scripts have no copies.
- **The source is `components/<name>/component.json`,** not one of the copies, so changing or deleting a widget never touches it.
- **Not across projects.** Each is shared, restored and deleted by itself, so a link out of one would break there. The library (T-7110) copies a component into another project, where it is that project's own.
- **Adding one of the project's own components places a linked copy.** Ready-made ones stay as they are: ordinary layers, which can then be made a component like any others.

**None of section 11's library is built.** Nothing in the app writes or reads a `component.json`. A Component is a place in the Add menu (`A Builder/BuilderAddComponents.swift:21-22`) that adds ordinary layers with new ids (`B ready.py:691`, `:770`; `A Builder/BuilderCanvasModel.swift:795`). Two checks alone know the folder: a file from someone else may hold it (`R builder_run.py:492-506`), and a project that has one can't be shared to the Gallery (`B community.py:1012-1013`). So the build makes the source too.

## 3. Widgets already on the Home Screen


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3. Widgets already on the Home Screen, scrolls sideways" style="--tw:589px" markdown="1">

| Moment | What changes |
|---|---|
| Make Component | Nothing. The widget's code stays the same, so nothing is sent. |
| While the component is being edited | Only the widget on screen. It saves as you go, and if placed it redraws once edits pause for 2 seconds, as today (`A Builder/BuilderWidgetSend.swift:15-18`). |
| Done | Nothing yet. The list shows each widget, how many copies it has, whether it is on the Home Screen, what it gains (a data name, a settings field), and any setting of a copy's own that goes with a removed layer. |
| Update | All the places, in one go. Each changed widget is sent at once, and a placed one runs once (`BuilderWidgetSend.swift:18-24`). |
| Undo | All of them go back and are sent again. |

</div>


If any one widget can't take the change (over a cap, or it doesn't compile), nothing is written and the words name that widget.

Copies change at **no other time**: not when a project opens, another widget is saved, or a file is changed outside the app. Going back to an earlier version in History brings back the designs and the component together.

## 4. What a copy has of its own


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 4. What a copy has of its own, scrolls sideways" style="--tw:640px" markdown="1">

| Thing | On a linked copy |
|---|---|
| Place (x and y, typed, at one size or from data; a corner; where it sits in Layers), the sizes it shows at, its name | Always its own; never in the component. One list in `B catalog.py` names these rows, so a new one (T-11481) is added in one place. |
| Width and height | The component's, until changed here |
| Any value of any layer: words, colour, symbol, what it reads; also at one size | The component's, until changed here. Then that one row is this copy's own, and every other row still updates. "Use the Component's" gives it back; "Use in Every Copy…" makes it the component's, after the list. Both are there only on a copy that reads "Linked". |
| Its data | One row for each thing the component reads. Choosing other data changes every layer of this copy that reads it. |
| Settings fields | Come with the component, a pick with the list it picks from. A field the widget has already is shared if only its label or default differs; otherwise the new one gets the next free key (`units_2`). From then on it is the widget's own to change, and it stays until the person removes it. |
| Adding, moving or removing layers | Not on a copy: edit the component, or unlink. With a layer inside a copy chosen, or the copy itself, + adds after the copy. |
| Theme | The widget's |

</div>


- **Nobody marks a row as own.** Each save compares the copy with its component and notes the rows that differ, whoever changed them: the person, Undo, or Edit with AI.
- **Edit in place.** Edit Component opens the copy where it stands, the rest of the widget dimmed: one at a time, and not while Edit with AI is working. The edit has its own top line, so Code, the project's parts and Edit with AI can't be reached until it ends. A row that is this copy's own stays its own.
- **How an edit ends.** Cancel puts the copy back, and asks first once something has changed. Done shows the list; with nothing in it for the other copies, it says so. From the list, Update writes and This Copy Only keeps the edit here; Back, pulling the sheet down, and Keep Editing after a refusal return to the edit with nothing written.
- **Unlink This Copy** acts at once: the tag goes, the layers stay, the picture is the same, and later changes to the component leave it alone. **Put Back** acts at once too: the component's layers again, with every value that differs on a layer both have kept as this copy's own. Each is one step for the tool row's Undo.
- **Update Every Copy…** takes a changed copy's layers into the component, but not the settings marked as its own.
- **Names.** A copy with no name of its own shows its component's title, in its row and as the hint in Name, where today's hint is the layer's type (`A Builder/BuilderLayerRow.swift:488`). No name is written on it, so Rename, which changes the title and never the folder, reaches every row and touches no design. A layer that had a name before Make Component keeps it (it is a comment in the widget's code, `B compiler.py:1134`); while it is the same as the title, the row shows it once, as frame 02 does.
- **Delete the component:** the app says how many copies there are; they stay, as ordinary layers. The tags go first and the file last, so a stop between them leaves "Not used yet" and no copy without its component.
- **The last copy is deleted:** the component stays in Add, "Not used yet".
- **The component can't be read.** Its copies draw on, and **no file the app can't read is ever written over.** Three cases:
  - *Gone:* Make It a Component Again writes it anew from this copy, under the same folder name.
  - *Damaged:* the same, after the old file is set aside beside it as `component.damaged.json` (numbered if that is taken).
  - *From a newer PyWidget:* the box asks for a newer PyWidget and offers only Unlink This Copy.

  Make Component never takes a folder name that exists.
- **The data it reads is gone from the project:** its copies behave as any layer whose data is gone; Add and Update are refused, naming the data.
- **A component inside a component: yes.** An update goes through the outer ones to every design. One that would hold itself, at any depth, is refused in Add and again at Update. **A copy is one unit:** an inner copy is added, removed, unlinked or updated only with the outer one, so when the outer can't be updated, nothing in it is. If the outer copy is unlinked, the inner ones stay linked.
- **What can't be one:** the widget's root. (A group with an Animation that has its own pictures can be one: every copy draws the same files, which are kept once.) **Where one can't go:** inside a List's row or a Board's cell only a component that reads no data, because there a name means the item's field first (`B design.py:1182`); the same for an Animation that draws a list's items. Make Component isn't offered inside any of these, nor inside a copy unless its component is being edited.
- **Undo while editing** is the canvas's own. After Make Component it takes the tag off, and the component stays in Add. **An update is one step** with its own Undo, like a rename (`BuilderRename.swift:20-23`): it works until one of the files it wrote changes again, and then says which. After that the way back is History. The canvas's Undo starts again after an update. Throw Away Changes undoes it too (`:25-32`). It is refused while another part or window has the project open (`:33-40`; `BuilderCanvasModel.swift:137`).
- **The app closes in the middle of an edit:** the work stays in that one widget. Changed values are that copy's own; changed layers read "changed here", and the panel offers the three ways out.

**The four states of a copy** (the panel needs no other):


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. What a copy has of its own, scrolls sideways" style="--tw:783px" markdown="1">

| State | Its row reads | Means |
|---|---|---|
| Linked | "Linked" | It matches its component, apart from its own rows |
| Behind | "Not up to date" | The component has changed and this copy has not: an update cut short, or a file changed outside |
| Changed here | "Changed here · updates skip it" | Layers were added, moved or removed by something other than Edit Component; or it was changed while it was behind, so nobody can tell which rows are its own |
| Component missing | "Component missing", or "Component can't be read" for a file that is there | The file is gone; or it is damaged; or it, or the copy's tag, needs a newer PyWidget |

</div>


## 5. The files

**The component**, `components/stat_card/component.json`, as the prototype writes it, with `minor` added (ids and the stamp are cut short here):

    {"schema": "pywidget.component", "version": 1, "catalog": 1, "minor": 42, "title": "Stat card",
     "data": {"steps": "health.steps"},
     "blocks": {"id": "a0000000-…", "block": "column", "set": {"spacing": 6}, "look": {"padding": 8}, "children": [
       {"id": "dccb2162-…", "block": "text", "set": {"text": "Steps"}},
       {"id": "accb2162-…", "block": "value", "set": {"bind": "steps", "format": "number"}, "look": {"bold": true}}]}}

`minor` is the catalog minor of the app that wrote it. `data` says what each of its names reads, as a widget's `bind` does in `pywidget.json`. `settings`, when it has any, is a design's own list of fields. The folder's name is the title in the form of a part's name, `_2` when taken.

**A copy**, in `blocks/week.blocks.json`. This widget calls the same data `count`, has its own words, and its own padding at one size:

    {"id": "f0000000-…", "block": "column", "set": {"spacing": 6}, "look": {"padding": 8}, "children": [
       {"id": "1ae4227a-…", "block": "text", "set": {"text": "This week"}},
       {"id": "6ae4227a-…", "block": "value", "set": {"bind": "count", "format": "number"}, "look": {"bold": true}}],
     "by_size": {"systemMedium": {"look": {"padding": 12}}},
     "component": {"name": "stat_card", "title": "Stat card", "data": {"steps": "count"}, "stamp": "1-ed4e2182…",
                   "own": {"f0000000-…": ["systemMedium.look.padding"], "1ae4227a-…": ["set.text"]}}}

- **`name`** is the folder. **`title`** is what the component was called when last seen, for the day its file can't be read (frame 10).
- **`data`** names every name the component's layers read, and this widget's own name for it.
- **`own`** lists this copy's own rows by layer. A row is named by where it is in the file: `set.text`, `look.bold`, `systemMedium.look.padding`, `show_on`, `title`; T-11473's will be `follow.look.width`. A Python layer's `set.file` and `set.function` go together, at every size: a copy that owns one owns them all, for a function's name means nothing in another file, and a size without a file or a function of its own takes the layer's.
- **`stamp`** is `1-` and the SHA-256 of the layers as the component has them: ids numbered, the component's data names, the place and own rows left out, 1 and 1.0 alike, no children the same as an empty list. It tells "changed here" from "behind" without keeping an old copy. The number says how it was made, so a later version can change that and still read an old one.
- **Ids.** The copy's top layer has the copy's own id. Every other layer has its id in the component XOR the first 16 bytes of the SHA-256 of its copy's id, as text; inside an inner copy that is the inner copy's id. XOR undoes itself, so the copy a component is made from, edited in or made again from keeps all its ids: its code doesn't change. When a copy takes its ids back (Put Back, a save, an update), a layer that was dragged out of it and still has one of them gets a new id. **An Animation keeps its pictures through all of it:** they are in a folder named by a layer's id, and wherever a layer gets another id, `frames_of` is written out with the folder's. Its value is never remade, so it is the same in the component's file, in every copy, and in copies inside copies. Updating twice gives the same ids. This is part of the format: once shipped, it never changes. A known answer: copy `f0000000-0000-4000-8000-000000000001`, layer `b0000000-0000-4000-8000-000000000001` give `762f0318-0356-dc2e-b4b3-70629f8f566b`.

**Reading the component** is strict, then as a design that holds only its layers and settings fields, so every rule, cap and message of `design.py` applies. A file that can't be read is from a newer PyWidget if its `version` or `catalog` is above the app's, or its `minor` is; any other is damaged.

**Reading the tag.** It is a block key from the next free catalog minor (41 is the last, `B catalog.py:882`, `:916`). `name`, a part's name so that it can't point outside `components/`, and `stamp`, text of up to 128 characters, must be there. `title` is text, `data` goes from names to names, `own` from ids to lists of text. A wrong shape, or a tag on the root or on a component's own top layer, is refused as `bad_component` ("The block “%s” has a link the Builder can't read."). **Kept, never refused:** any other key, a row name or a stamp's number it doesn't know, a component the project doesn't have, a stamp that doesn't match, an own row that is no longer there. Those are states of a copy, and must never stop a widget. A copy whose tag holds something the app doesn't know is left alone and reads as needing a newer PyWidget.

**Compiling: no change.** The tag draws nothing, so `compiler.py` leaves T-9995's Targets.

**Saving.** The compile run is given the components a design names (and those they name), and which copy is open for editing. Before compiling it marks the design's copies: it puts right the ids of one somebody made by copying, finds own rows, sets the stamps and titles. It leaves alone a copy that is open, behind or changed here. It answers with that design and each copy's state. (The prototype calls this `settle`; `BuilderKeep.swift:360` already has another.) The app writes that design. The canvas takes over the ids and tags only if nothing was changed since the save began, with no Undo step; if something was, the next save does it. The count of changes leaves out `stamp`, `own` and `title`, or one changed word would count as two: its layer, and the copy that holds it (`A Builder/BuilderDraft.swift:347`).

**Opening** compiles nothing today, so a design with a tag gets its states and counts from the same run without a write. A design with no tag sends and costs nothing more. All of the layer work is in Python: Swift reads and keeps the tag, and never compares a copy itself.

**Updating.** The Builder's own check of the project comes first, as for a rename (`BuilderRename.swift:18-19`). Then, in one run: mark every design against the component as it was, so nothing changed outside the app is lost; make each copy again from the new one; add the data names and settings fields each widget lacks; check and compile them all. Then two writes, as a rename does (`:12-17`): first the component files and `pywidget.json`, then all designs and views in the Builder's one ordered write (`A Builder/BuilderKeep.swift:474`, `:488`). If the second refuses, the first is put back. If the phone stops between them, the copies read "behind", the widgets draw as before, and Update finishes the job. In the other order a stop would leave new copies "behind" an old component, and Update would undo the edit.

**`pywidget.json`'s `builder` part stays as it is.** An unknown key or path there makes it unreadable, and turns an older app's Builder off for the whole project (`R app_manifest.py:703-704`, `:713`). So the component file gets no fingerprint, and a changed one is only ever "behind".

**Caps.** Copies count as ordinary layers: 400 layers, 12 levels, 256 KB a design (`B catalog.py:966`). What an update adds counts too: 64 data names (`R app_manifest.py:389`) and 12 settings fields (`B catalog.py:293`) a widget. A tag takes about 250 bytes (tried). How many components a project holds has no cap. One run reads at most 4 MiB of component files, as much as the 16 designs it may hold beside them (`R app_manifest.py:387`), because all of it is in the app's memory at once; that goes in `catalog.LIMITS` with this reason.

**What else reads a design or a component:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 5. The files, scrolls sideways" style="--tw:640px" markdown="1">

| Where | What must change |
|---|---|
| The canvas (`A Builder/BuilderDocument.swift:12`, `:297-307`) | It keeps only the keys it knows, so it would drop the tag on the first save. It must carry it, keys it doesn't know included. |
| Rename a function or a data name (`B rename.py:905`, `design.py:1252`) | Rename it in the component files too, and in each tag's `data`; then give each copy whose stamp matched before a new one, so linked, behind and changed here all stay what they were (tried) |
| An Animation in a component (`B blocks/animation.py:135`) | Its pictures are in a folder named by its layer's id, so another copy would lack them. An optional setting `frames_of` (minor 55) names the layer whose pictures it draws; absent, its own. Only a layer's id may be there, as it becomes part of a path. New pictures always go into the layer's own folder. In a copy, `frames`, `take` and `frames_of` are own rows together, at every size: given back, or used in every copy, all at once. Put Back alone is refused, and only when it would take out an Animation whose pictures no other layer or component draws, for the app would then delete them. Built (T-11849): both sweeps now read the whole project. The one for an Animation's older takes (`removeOtherTakes` in `BuilderCanvasModel.swift`, `unusedTakes` in `AnimationFrames.swift`) reads every design, component, view and kept copy, so a take that a copy left behind still draws stays. |
| Export and import (`A Projects/ProjectTransfer.swift:10-11`, `:194-204`) | They carry only `.py` files, designs and `pywidget.json`. Add `components/*/component.json`, both ways, read strictly first. |
| Duplicate and History | Nothing: both carry the whole folder (`A Projects/ProjectCardActions.swift:68`, ADR-014:13) |
| Sharing to the Gallery (`B community.py:182`, `:203`, `:1012-1013`) | Send plain layers: no tags, no component file, and no `frames_of`, as pictures don't go either. Refuse only a component that carries another maker's credit (T-7110). Until step 12 the key is refused, as `by_size` is. |
| Opening someone's blocks-only file | Nothing: the check allows the folder (`R builder_run.py:492-506`) |
| Edit with AI (`A AIEdit/AIEditBuilder.swift:61`) | Its rules list a block's keys and allow no other, so it could drop a tag. Step 1 adds one sentence: leave `component` as it is. T-9995 adds the rest: a value it changes becomes that copy's own; changed layers read "changed here"; a copy it makes by copying is linked too, once the save has put its ids right (the ids: tried). It can't write a component file (`A AIEdit/AIEditTools.swift:136`). |
| Code | Lists Python, views and designs today; a component file joins them, to read only |
| "Save as component" (section 11) | Make Component is its first half: it writes the project's file. T-7110 copies that same file to and from Mine. |

</div>


The canvas has no Duplicate or Paste for a layer (`A Builder/BuilderMoves.swift:30-39`). When it gets one, a linked copy is placed again by the same code as Add.

## 6. Older apps, and older designs

- **An app without this** refuses the design: `bad_key`, "The block “Column” has a field the Builder doesn't know." (tried in Python; in Swift by reading `C BuilderDesignReader.swift:659`, `:997`). It can't say "Update PyWidget", because the file carries only the catalog's major number.
- **What its person sees, by reading.** The widget draws, because its view holds nothing new. An unchanged design isn't read again, so the Builder stays on (`BuilderKeep.swift:310-326`). Opening that widget shows its code (`BuilderDocument.swift:123`). Import leaves the design out (`ProjectTransfer.swift:194-204`). If the design was also changed outside that app, its Builder turns off (`BuilderKeep.swift:395-399`).
- **When it can happen:** only by going back to an older build or opening a newer phone's project. No public version exists yet. **So step 1, both readers, goes in 1.0** even if the panel waits: then no public app ever refuses a tag. An app with step 1 alone keeps every tag and changes none; what is edited there is found by the first save in an app with the rest.
- **Designs from before** hold no tag. Not a byte of them changes.

## 7. Where it meets the notes and lines beside it

- **T-11473 (Follows in both readers), T-10028 (`by_size` in Swift's):** the same reader files as step 1. T-11473 goes first, as step 1 widens its walker; T-10028 in either order. Each key takes the next free minor. T-11476, T-11478 and T-11691 also touch `design.py` and need no order.
- **T-11774 (formulas), T-11381 (atomic layers):** a formula and a `follow` both name data. One walker lists and renames every data name of a layer, theirs and a tag's. "Follows" is their word for a setting that takes a value, so the words here say "linked".
- **T-11475 (a line under each setting):** "This copy only" is drawn on that line, so step 9 waits for it.
- **T-11775 (a setting at one widget size):** "This size only" and "This copy only" are two marks on that one line (the panel). An own row is already one setting at one size, so that note needs no change here.
- **T-11481 (place by share of the frame)** adds its rows to the one list of a copy's place. **T-11483 to T-11485** change the same Add files as step 7: whoever is second merges.
- **T-11777 (several steps in a tap):** steps name functions and saved values. Functions are the project's, so every copy runs the same one. Saved values are each widget's.
- **T-7110 (library):** section 5's last row.

## The panel (Maren)

`linked-components/draw.py` draws 14 frames, 390 points wide: all in dark, five of them in light too. Its `--check` reads them back: text at 4.5:1 or more in both modes, every control 44 points or more (but for iOS's own stepper and today's preview handle), nothing over anything else, only the approved tokens and system fonts, and the words below found in the frames they name. I looked at every file in a browser on the Mac. None of it has run on a phone, in the Simulator or with VoiceOver. The widgets, names and numbers are made up.

Nothing in the look is new: the Swiss tokens, SF Symbols, the Builder's own rows and panels, the rename's sheet, iOS's alerts and menus. **Five rules hold it together:**

1. **The row says Component.** A linked copy's row reads "Component: Stat card", and its second line says how it stands: a sign and words, never a colour alone. Unlinked, it reads "Column" again, or whatever it is.
2. **One box, under Name,** says it at length, always in that place.
3. **A filled button means the copy waits on the person, and a tap on it changes nothing by itself:** it opens the list, or asks for a title. So in the three states that need care the filled button is the safe one. Doing nothing is safe too: the copy still draws.
4. **A setting that is this copy's own says so where it is:** "This copy only", on a line under it, with the component's value beside it. The mark is the button for both ways out.
5. **While a component is edited, nothing else can be.** Cancel, its name and Done take the top line's place, the rest of the widget is dimmed, and the list holds the component's layers alone.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: The panel (Maren), scrolls sideways" data-n="1" style="--tw:653px" markdown="1">

| # | State | Frames | What the picture can't say |
|---|---|---|---|
| 1 | Make a component | 01 | The last row of a layer's or a group's panel; not there where section 4 says no, nor on a linked copy, which has the box. The title starts as the layer's name; Make is off while it is empty. The keyboard isn't drawn. |
| 2 | A linked copy | 02, 03 | Under the box come the copy's own top layer's settings, its data rows (Follows), then its layers. |
| 3 | A layer inside a copy | 04 | A long value is cut with "…" on the mark's line and whole in the menu. A setting stays marked even when it is set back by hand to the component's value. The line at the foot ends every layer's panel inside a copy. Moving and deleting are off there; a layer dragged goes back, and the same line shows where the canvas shows a refusal (10). |
| 4 | Editing the component | 05 | Displays and Theme are off: they are the whole widget's. + adds inside the component. This copy's own settings stay marked. Cancel puts the copy back as it was. |
| 5 | The list before an update | 06 | The widget on screen comes first, then the project's order. The numbers add up: 3 that change and 1 that stays are the 4 of frame 03. A long list scrolls behind the two buttons. While it works (at most 16 widgets, about a second on a busy Mac, not measured on a phone) the filled button reads "Updating…" and nothing can be tapped. This Copy Only keeps the edit on this copy: it then reads "Changed here" if its layers changed, or its new values are its own if only values did. With no other copy, Done skips the list. **Opened from 04, 08 or 09** there is no edit to keep, so the list has Back and Update alone, and a refusal has only Back. |
| 6 | After an update | 07 | The line pushes the list down. It goes with the next change to any of those widgets, as its Undo does. |
| 7 | Changed here | 02, 08, 14 | Edit Component isn't offered here, nor in 8 and 9: the copy doesn't match what would be edited. |
| 8 | Behind: "Not up to date" | 02, 09 | The number counts every copy that is behind, in every widget. |
| 9 | Component missing | 02, 10 | The row has the title its tag last saw; the box names the folder. It has other words for a file that is there and can't be read. |
| 10 | Refused | 11 | In the list's own sheet; with no list open, where the canvas shows a refusal today (`A Builder/BuilderCanvasView.swift:289`). It says what was not done, why, and what to do, and the widget it is about has the sign. |
| 11 | In the Add menu | 12 | The project's own come before the ready-made; with none, the group isn't there. A tap on a row adds a linked copy. |
| 12 | Before deleting one | 13 | The alert is the only stop: section 4 names no Undo for a delete. |

</div>


**A place** is one copy on a widget; a widget can have several. **A copy inside a copy:** the box and the marks mean the inner component, the second line names both, and a sentence stands where Unlink This Copy would. While the outer one is edited, it can be unlinked, and Edit Component is off on it: one at a time.

**Making one, and having a copy**


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: The panel (Maren), scrolls sideways" data-n="1 2 3 4" style="--tw:285px" markdown="1">

| 01 Make Component | 02 The Layers list | 03 A linked copy | 04 A layer inside it |
|---|---|---|---|
|  |  |  |  |

</div>


**Changing the component**


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: The panel (Maren), scrolls sideways" data-n="1 2 3 4" style="--tw:271px" markdown="1">

| 05 Editing it | 06 The list | 07 Updated | 11 Refused |
|---|---|---|---|
|  |  |  |  |

</div>


**When a copy waits on the person**


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: The panel (Maren), scrolls sideways" data-n="1 2 3 4" style="--tw:271px" markdown="1">

| 08 Changed here | 09 Not up to date | 10 Component missing | 14 Large text |
|---|---|---|---|
|  |  |  |  |

</div>


**Add, delete, and light**


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: The panel (Maren), scrolls sideways" data-n="1 2 3 4" style="--tw:236px" markdown="1">

| 12 The Add menu | 13 Delete | 02 in light | 04 in light |
|---|---|---|---|
|  |  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 11: The panel (Maren), scrolls sideways" data-n="1 2 3" style="--tw:177px" markdown="1">

| 05 in light | 06 in light | 12 in light |
|---|---|---|
|  |  |  |

</div>


### The words

Final, and the same everywhere in this note. Heads are sentence case shown in capitals, as the Layers list's are. Every number needs its singular: "Update 1 Place", "The other place doesn't change yet." (05), "This copy still has the old version." (09), "Its copy stays, as ordinary layers." (13).


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: The words, scrolls sideways" style="--tw:762px" markdown="1">

| Words | Frames | Where they differ from the draft |
|---|---|---|
| "Make Component…"<br>"Use it again, and change every copy at once." | 01 | Dots, because it asks first; the line says what it is for |
| "Make Component"<br>"It goes in the Add menu, and this one becomes its first copy."<br>"Cancel" "Make" | 01 | New |
| "Component: Stat card"<br>"Linked · 2 inside" | 02, 03 | New |
| "This copy only: 2 settings" | 02, 03, 05, 07 | New |
| "Not up to date" | 02, 07, 09 | New; "behind" is the model's word |
| "Changed here · updates skip it" | 02, 08, 14 | Says what follows from it |
| "Component missing" | 02, 10 | |
| "Used in 4 places" | 03, 12 | |
| "What you change here stays on this copy." | 03 | New |
| "Edit Component" | 03, 04 | |
| "Unlink This Copy" | 03, 08, 09, 10 | |
| "Keeps it like this, as ordinary layers." | 08, 09, 10 | New |
| "In Stat card · this copy only: 2 settings" | 04 | New |
| "This copy only"<br>"Component: Steps" | 04 | Was "Only this copy"; now the form of the app's "Medium only". The component's value is new |
| "Use the Component's"<br>"Use in Every Copy…"<br>"You see the list first" | 04 | Dots and the small line: the tap changes no other widget |
| "To add, move or remove layers, edit Stat card." | 04 | |
| "Cancel" "Editing Stat card" "Done" | 05 | |
| "LAYERS OF STAT CARD"<br>"The other 3 places don't change yet. Done shows you the list first." | 05 | New |
| "Back" "Update Stat card" | 06 | New |
| "Update changes all of these. One Undo puts them back."<br>"With This Copy Only, later updates skip this copy." | 06 | New |
| "CHANGES IN 3 PLACES"<br>"1 copy, the one you edited"<br>"2 copies · also gets the setting Goal"<br>"On Home Screen" | 06 | New, but for "On Home Screen" |
| "STAYS AS IT IS"<br>"1 copy. Its layers were changed there." | 06 | New |
| "This Copy Only" | 06, 11 | Was "Not Now", which doesn't say that the edit is kept |
| "Update 3 Places" | 06 | |
| "Stat card updated in 3 places." "Undo" | 07 | |
| "Its layers were changed here"<br>"It still draws. Updates to Badge skip this copy until you choose:" | 08, 14 | New |
| "Update Every Copy…"<br>"Makes Badge like this copy. You see the list first." | 08, 14 | Dots, and what it does |
| "Put Back"<br>"Badge's layers again. This copy's own settings stay." | 08 | What it does |
| "Day dots has changed"<br>"2 places still have the old version, and this is one of them." | 09 | Was one line with the button |
| "Update 2 Places…"<br>"Brings them up to date. You see the list first." | 09 | Dots, and what it does |
| "Its component is missing"<br>"“quote_line” isn't in this project. This copy still draws, but it can't update." | 10 | New |
| "Make It a Component Again…"<br>"Made from this copy, which stays as it is." | 10 | Dots, and what it does |
| "Nothing was changed"<br>"Today would have 412 layers, and a widget can hold 400. Take some out of Stat card or Today, then update again." | 11 | New |
| "THE 3 PLACES"<br>"2 copies · would have 412 layers"<br>"Keep Editing" | 11 | New |
| "In this project"<br>"Ready-made"<br>"Add one, then change it like any layer." | 12 | Was "This project"; the app has "In this project" already |
| "Rename…" "Delete…" | 12 | Dots: both ask first |
| "Delete Stat card?"<br>"Its 4 copies stay, as ordinary layers. They no longer change together."<br>"Delete Component" "Cancel" | 13 | The second sentence |

</div>


Words no frame draws:


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: The words, scrolls sideways" data-n="2" style="--tw:706px" markdown="1">

| Words | Frames | When |
|---|---|---|
| "Used only here"<br>"Used only here, so nothing else changes." | none | With no other copy: the box's title, and the line of 05 |
| "Used in 1 place"<br>"Not used yet"<br>"Used only inside Stat card" | none | In Add; the last when only another component holds it |
| "Linked to Stat card · 2 inside" | none | A copy that has a name of its own, other than the title |
| "Linked · this copy only: 1 setting" | none | The copy's own top layer has a setting of its own |
| "Width · this copy only" | none | The mark, where one row holds two settings |
| "Put Back would take out “Walk”, and nothing else uses its pictures. Drag it out of this copy first, or unlink the copy." | none | Put Back refused: it would take out this Animation, and nothing else draws its pictures |
| "Updating…" | none | The list, while it works |
| "This Copy Only keeps your edit here, nowhere else." | none | The list's second sentence when only settings changed |
| "Words becomes “This week” in every copy." | none | The list's first sentence after Use in Every Copy… |
| "1 copy, the one on screen" | none | The list, opened from 04, 08 or 09 |
| "1 copy · its own Words go with the removed layer" | none | The list, when a layer that goes has settings of a copy's own |
| "1 copy. It was changed there before it was updated."<br>"2 copies, inside Stat row, which can't be read." | none | The list's other reasons under "STAYS AS IT IS" |
| "Stat card updated. It's used only here." | none | Done with no other copy: the line of 07, with Undo |
| "Nothing to update. What you changed is this copy only." | none | Done, when every change is this copy's own: the line of 07, without Undo |
| "Throw away your changes?"<br>"Throw Away Changes" "Keep Editing" | none | Cancel, once something has changed. The app's own words |
| "It was changed before it was updated" | none | The head of 08, when that is the reason |
| "Makes Badge like this copy, but for its own settings." | none | 08, when the copy has settings of its own; then "You see the list first." |
| "Update Badge"<br>"Makes Badge like this copy." | none | 08 with no other copy: no list, as nothing else could change; then the line of 07 |
| "Component can't be read" | none | The row, for a file that is there |
| "Its component can't be read"<br>"“quote_line” is damaged. This copy still draws, but it can't update." | none | 10, for a damaged file |
| "The damaged file is kept beside it." | none | The alert of 01, when it is opened from there |
| "Its component needs a newer PyWidget"<br>"This copy still draws. Update PyWidget to change its component." | none | 10, for a newer file or tag. Unlink This Copy is the only button |
| "This project's components are too large to read together. This copy still draws, but it can't update." | none | 10, past 4 MiB. Unlink This Copy is the only button; 11 has the first sentence |
| "In Badge, inside Stat card"<br>"Part of Stat card. To unlink it, edit Stat card." | none | A layer of a copy inside a copy; and that copy's box, where Unlink would be |
| "It isn't used anywhere." | none | 13 with no copies |
| "Today would have 13 settings, and a widget can hold 12."<br>"Today would have 65 names for data, and a widget can hold 64."<br>"Today would be too large to save." | none | 11. Each goes on "Take some out of Stat card or Today, then update again." |
| "Today couldn't be made with the new Stat card." | none | 11, then the Builder's own reason |
| "Stat card can't go inside itself." | none | Add, and 11 |
| "Stat card reads “steps”, and this project has no data called that. Connect it, then try again." | none | Add, and 11 |
| "Stat card reads data, so it can't go in a List's row." | none | Add: the row is off, with this under its title |
| "Another part of this project, or another window, has the Builder open for editing. Finish there first, then update." | none | As the rename says it (`A Builder/BuilderRename.swift:181`) |
| "The Builder is off for this project, so nothing was updated." | none | The same (`:171`) |
| "Today changed after the update, so Undo didn't put anything back." | none | The same, but it names the widget, not its file |

</div>


The rename's other refusals (`BuilderRename.swift:169-197`) keep their sentences, with "updated" for "renamed".

### For everyone

- **VoiceOver.** The row: "Component, Stat card", then "Linked, 2 inside", "Not up to date", "Changed here, updates skip it", "Component missing" or "Component can't be read". The box's title is a heading, and each small line is its button's hint. The value of an own setting ends in "this copy only"; its mark is a button, "Words, this copy only. The component has Steps." In Add, the three dots are "More for Stat card". The dimmed rest is one element with no action: "The rest of Week, dimmed while you edit Stat card." Spoken when they happen: "Editing Stat card. The other 3 places don't change yet." "Stat card updated in 3 places." "Unlinked. These are ordinary layers now." "Put back. The layers are Badge's again."
- **Largest text.** Frame 14 is AX2. The same rules hold up to AX5, which isn't drawn: the preview folds to its strip, every line wraps and no height is fixed, the mark's line becomes two, "On Home Screen" goes under the name, and two buttons stack with the filled one on top.
- **Reduce Motion.** Two things move: the rest of the widget fades to its dim, and the line of 07 slides in. With Reduce Motion both are simply there.
- **iPad.** Not drawn. The panel is the right column, the list is a sheet in the middle as the rename's is (frame 20 of [`builder-code-and-parts.md`](builder-code-and-parts.html)), Add stays a popover, and the edit's top line spans the window.

### What it shares with T-11472 and T-11775

- **T-11472, an opened Component.** It is drawn: on main since 7750e5be57 (`atomic-layers/`), not in this copy yet. The panel is the same and in the same order; a linked copy only adds the box. Its data rows are that design's Follows rows, one for each thing the component reads; with more than one, each has the component's name for it beneath. A pick there writes the tag's `data`, so nothing becomes this copy's own. "Follow…" stays at a setting's end and "This copy only" is on the line below, so one setting can have both.
- **T-11775, a setting at one size.** The same line serves "This size only". A setting with both has both marks on it, and the component's value moves into the menu.

## 8. Build steps

Each is meant for one session of about 45 minutes. On the board, steps 1 to 12 are T-11839 to T-11850, in this order. 1 to 4 go in order; then 5 and 6 side by side; then 7, 8, 9. Steps 10, 11 and 12 go any time after what they need. Nothing shows in the app until the last step: `BuilderLinked.swift` holds one constant, off, that the tests turn on.


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: 8. Build steps, scrolls sideways" data-n="1 5" style="--tw:840px" markdown="1">

| # | Step | Files | Needs | Xcode |
|---|---|---|---|---|
| 1 | **Both readers carry the tag** (for 1.0). The key, its shape and the list of place rows; one walker for every data name of a block, which `rename_bind` uses too; the canvas keeps the tag; the count of changes; the AI's one sentence; the Gallery refuses the key | `B catalog.py`, `design.py`, `community.py` (`:182`); `C BuilderDesignReader.swift`; `A Builder/BuilderDocument.swift`, `BuilderDraft.swift` (`:347`); `A AIEdit/AIEditBuilder.swift` (`:61`); `D edit-with-ai-reads.md` | T-11473 | yes |
| 2 | **Make a component, place copies.** Read the file, ids, place, make, mark, states, put back, unlink | new `B linked.py` | 1 | no |
| 3 | **Update every copy.** Take an edit into the component; every design; data names and fields; one own row given back or given to all; delete | `B linked.py` | 2 | no |
| 4 | **The run.** A `components` mode beside the four of today (`R builder_run.py:79`), with and without a write; a compile marks the copies and answers the design and their states; the 4 MiB | `R builder_run.py`; `S BuilderRunRequest.swift`; `A Builder/BuilderKeep.swift` (`:436`), `BuilderCompile.swift` (`:77`); `B catalog.py`; [`pywidget/docs/design/bridge-contract.md`](bridge-contract.html) | 3 | yes |
| 5 | **The two writes**, Undo, Throw Away Changes, delete, a damaged file set aside. It sends at once, where a rename waits | new `A Builder/BuilderLinked.swift`; `A Builder/BuilderScreen.swift` (`:154`), `BuilderFunctionOpen.swift` (`undoRenames`), `BuilderCodeFunction.swift` (`renameBlocked`, `renamed`; both were in `BuilderFunctionScreen.swift` until T-13111, 2026-12-25) | 4 | yes |
| 6 | **The canvas.** A copy's layers stay together; one open copy, and Cancel; Unlink and Put Back as Undo steps; Add and + place after a copy; tags taken over from a save | `A Builder/BuilderCanvasModel.swift` (`:394`), `BuilderMoves.swift` (`:192`), `BuilderAddPopover.swift` (`:103`), `BuilderReadyData.swift` | 4 | yes |
| 7 | **The panel: rows, box, Add** (01, 02, 03, 08, 09, 10, 12, 13, 14) | new `A Builder/BuilderLinkedPanel.swift`; `BuilderAddComponents.swift`, `BuilderAddPopover.swift`, `BuilderLayerRow.swift`, `BuilderRowFacts.swift` (`:55`, `:120`); `pywidget/ios/Localization/Localizable.xcstrings` | 5, 6 | yes |
| 8 | **The panel: the edit and the list** (05, 06, 07, 11) | `A Builder/BuilderLinkedPanel.swift`, `BuilderScreen.swift` (the top line, `:1274`), `BuilderCanvasView.swift` (the line of 07, beside `sessionNotice`, `:471`); `Localizable.xcstrings` | 7 | yes |
| 9 | **The panel: a copy's own settings** (04) | `A Builder/BuilderStylePanel.swift`, `BuilderLayerStyle.swift`, `BuilderShapeSection.swift`, `BuilderLinkedPanel.swift`; `Localizable.xcstrings` | 8, T-11475 | yes |
| 10 | **Renames reach components** | `B rename.py`, `linked.py`; `A Builder/BuilderRename.swift` | 3 | yes |
| 11 | **An Animation's pictures:** `frames_of`, and the sweep of older takes | `B blocks/animation.py`, `linked.py`; `A Builder/AnimationFrames.swift`, `BuilderCanvasModel.swift` (`:310`) | 3 | yes |
| 12 | **Export, import, the Gallery, Code** | `A Projects/ProjectTransfer.swift`, `A Builder/BuilderProjectFiles.swift`; `B community.py` | 2 | yes |
| 13 | **T-9995: turn it on.** The constant; the AI's rules; the pages; the amendment; the UI test; what is to see | `A Builder/BuilderLinked.swift`; `A AIEdit/AIEditBuilder.swift`; `D builder-blocks.md`, `builder.md` (line 62), `edit-with-ai-reads.md`; ADR-008; new `pywidget/ios/UITests/BuilderLinkedUITests.swift` | 1 to 10, 12 | yes |

</div>


Step 6 meets nine open lines on `BuilderCanvasModel.swift` (T-10076, T-10077, T-10081 among them) and step 8 the three of T-7804 to T-7806 on `BuilderScreen.swift`: none needs an order, but don't build them side by side.

## Test plan

T-9995 is done when a land:host test shows two designs that place one linked component both changing when it changes, and land:xc passes. The first test below is that one; step 3 writes it.

**land:host**, new `T builder/test_linked.py`. What needs an update or takes an edit in is step 3's, the rest step 2's, unless a row names a later one:


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: Test plan, scrolls sideways" style="--tw:638px" markdown="1">

| Test | Proves |
|---|---|
| `test_two_designs_change_together` | Two designs, each with its own name for the data, hold a copy. New words, a new colour and an added layer reach both designs and both compiled views. A third design without a copy keeps its bytes. |
| `test_a_tag_draws_nothing` | A design compiles to the same text with its tags and without. |
| `test_making_one_changes_nothing` | Groups from designs in the tree, made components and made again from a copy: the widget's code is the same byte for byte, and another widget can place each. A folder name in use is never taken. (All 617 took about 2 minutes, so land:host takes a fixed sample.) |
| `test_ids` | Section 5's known answer; no id twice in a design; a layer that stays keeps its id, and so does one added in the edit after Done; updating twice changes nothing. |
| `test_the_place_stays_out` | x and y, typed, at one size or from data, are never in the component's file. A copy moved at one size keeps that place and still gets the component's padding there. |
| `test_own_rows_stay` | Own words, a cleared row, a value at one size and own data stay; the rest updates. "Use the Component's" gives a row back; "Use in Every Copy" gives it to the others. |
| `test_mark_finds_own_rows` | A value changed by anyone becomes own; marking twice is marking once; 1 and 1.0, and no children and an empty list, are no change; the copy open for editing is left alone. |
| `test_changed_layers_are_never_written_over` | A copy with a moved, added or removed layer, an inner copy unlinked by itself, or a value changed while behind reads "changed here", and an update leaves it alone. |
| `test_put_back` | The component's layers again; every value that differed stays as this copy's own, also one typed while it was behind. |
| `test_own_rows_lost_with_a_layer` | An edit takes away a layer that has a copy's own settings: the answer names the widget and the rows. |
| `test_a_copy_made_by_copying` | A copy whose layers all have new ids, as Edit with AI makes one: the save puts the ids right and an update keeps its own words, also when an inner component's file is missing. If the component has changed since, it reads "changed here" and loses nothing. |
| `test_take_back` | An untouched copy gives the component back byte for byte. An own row isn't taken. Two of its names pointed at one data name stay two. |
| `test_data_and_settings_come_along` | Every widget gets a free data name and a free field key; a pick brings its list; a field is shared only when nothing but its label or default differs; a 13th field writes nothing. |
| `test_inside_one_another` | A change to the inner one reaches every design through the outer one; own words stay; an unlinked outer copy leaves the inner ones linked; nothing inside an outer copy that can't be updated changes; a loop is refused, and so is a component that reads data in a List's row. |
| `test_caps_before_writing` | A component grown past 400 layers in one widget: refused, no design changed. Component files past 4 MiB (step 4): refused, nothing written. |
| `test_unlink_delete_missing` | The view is the same after each; later changes leave the copy alone. |
| `test_component_files_refused` | Not JSON, an unknown key, a bad layer, a name with no `data`: damaged. A higher `version`, `catalog` or `minor` with something unknown: newer. Each has its code, and no widget stops. Data the project no longer has: Add and Update are refused, naming it. |
| `test_a_later_tag_is_kept` | An unknown key, an unknown row name and a stamp `2-…` come through a mark and an update byte for byte, and that copy is left alone. |
| `test_a_rename_keeps_every_state` (step 10) | After a function and a data name are renamed, a linked copy is linked, one behind is behind, one changed here is changed here. |

</div>


**land:host**, in files that exist:


<div class="tbl" role="region" tabindex="0" aria-label="Table 16: Test plan, scrolls sideways" style="--tw:640px" markdown="1">

| Test | Proves |
|---|---|
| `T builder/test_design.py`, with new cases in `T bridge/fixtures/builder_blocks/cases.expect.json` (step 1) | The tag's shapes, read, kept and refused, with codes; `rename_bind` reaches a tag's `data` |
| `T builder/test_catalog_minor.py`, `test_community.py`, `T dsl/test_ai_edit_builder.py` (step 1) | The key's minor; the Gallery refuses it; the AI's rules name it |
| `T builder/test_compiler.py` | Golden views unchanged |
| `T bridge/test_builder_run.py`, `T builder/test_limits.py` (step 4) | The new mode, which writes nothing when asked only for states; a compile answers the marked design and states; a broken component file stops nothing; the 4 MiB has its reason |
| `T builder/test_rename.py` (step 10) | A renamed function changes in the component file and in every copy, a renamed data name only in that widget's tags |
| `T builder/test_animation_layers.py` (step 11) | A copy draws the pictures `frames_of` names |
| `T builder/test_linked.py`, `test_pictures_and_formulas_together` (step 11) | A component's shared pictures and a copy's formula both last through Make, Add, an update, Put Back and Unlink |
| `T builder/test_community.py` (step 12) | The Gallery's copy has no tag, no component file and the same view; another maker's component is refused |

</div>


**land:xc:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 17: Test plan, scrolls sideways" style="--tw:640px" markdown="1">

| Test | Proves |
|---|---|
| `X Core/BuilderDesignReaderTests.swift` (step 1) | Swift reads, keeps and refuses the same cases as Python |
| `X BuilderDraftTests.swift` (step 1) | One word changed in a copy counts as one change, though its tag changes too |
| `X BuilderCompileRunTests.swift` (step 4) | The answer's design and states are read; a design with no tag sends what it sends today |
| `X BuilderCanvasTests.swift` (steps 1, 6) | An edit keeps every tag, unknown keys included; a layer change inside a copy is held back with its words; + goes after the copy; Unlink and Put Back are one Undo step each; Cancel gives the copy back; a save's answer is not taken over once something has changed |
| new `X BuilderLinkedTests.swift` (step 5) | An update writes all or nothing; one cut short between its writes reads "behind" and Update finishes it; a delete cut short leaves no copy without its component; a damaged file is still there byte for byte after Make It a Component Again, and a newer one is never touched; refused while another Builder is open; Undo and Throw Away Changes give back every byte, and Undo is refused, naming the file, once one has changed since; both changed views are sent, and only a placed one runs |
| `X BuilderLinkedTests.swift` (steps 7 to 9) | Each state's words, the damaged and the newer file's among them; the list's numbers add up to the box's; only a copy's own settings carry the mark; Rename shows in every copy's row and changes no design; a name that is the title is shown once; Edit Component is off while Edit with AI is working |
| `X BuilderCodeFunctionTests.swift` (step 10; `BuilderFunctionScreenTests.swift` until T-13111) | A rename writes the component file too, and its Undo puts it back |
| `X BuilderAnimationTakeTests.swift` (step 11) | Opening the edited widget keeps the older pictures a copy that is behind still draws |
| `X ProjectTransferTests.swift` (step 12) | A project comes back from export with its component and links; a broken component file is left out and named |
| new `pywidget/ios/UITests/BuilderLinkedUITests.swift` (T-9995) | Make Component, add it to a second widget, edit it, read the list, go Back, then Done and Update: the second widget shows the change. Then Unlink. VoiceOver words are there. |

</div>


**The frames:** `python3 pywidget/docs/design/linked-components/draw.py --check` exits 0. Run it when a word or a frame changes.

**To see, the panel** (steps 7 to 9), beside its frames, on the iPhone 17e Simulator, light and dark:


<div class="tbl" role="region" tabindex="0" aria-label="Table 18: Test plan, scrolls sideways" style="--tw:640px" markdown="1">

| Do | See |
|---|---|
| Open Layers on a widget with a copy in each of the four states (02) | Each row says which, by a sign and words; still told apart in greyscale |
| Change a copy's words (04), then open another widget with a copy | "This copy only" under Words and nowhere else; the other widget is as it was |
| Edit Component, add a layer (05), then look at the other placed widgets | The rest is dimmed and can't be tapped; Code, the parts and Edit with AI can't be reached; no other widget has changed |
| Cancel an edit, once untouched and once changed; then Done after changing only an own setting | Untouched, it closes at once; changed, it asks first and puts the copy back; Done says there is nothing to update |
| Done, then Back (06) | The list's numbers add up to the box's; the edit is as it was left, and nothing is written |
| Done, then This Copy Only | No other widget has changed; this row reads "Changed here · updates skip it" |
| Done, Update, then Undo (07) | The line gives the list's number; every place changes, and every place goes back |
| In 08, 09 and 10, tap the filled button, then leave | Nothing has changed |
| Put a damaged component file in the project, then one with a higher `version` (10) | The first can be made again, and the damaged file is kept; the second offers only Unlink This Copy |
| Put Back, and Unlink This Copy, each followed by the tool row's Undo | The copy is as it was |
| An update that breaks a cap (11) | The words name the widget; Keep Editing returns to the edit; no widget has changed |
| Text at AX5; VoiceOver; Reduce Motion | No word is cut and every button can be reached; the words under "For everyone" are spoken; nothing fades or slides |

</div>


**To see, the widgets** (T-9995): two placed widgets of one project on the iPhone 17e Simulator, before and after an update, light and dark. **To measure on an iPhone:** an update of 16 widgets, and one canvas save in a design with 10 copies against the same design without tags.

## 9. Choices that could have gone the other way


<div class="tbl" role="region" tabindex="0" aria-label="Table 19: 9. Choices that could have gone the other way, scrolls sideways" style="--tw:746px" markdown="1">

| Choice | Taken | The other way, and why not |
|---|---|---|
| Where a copy's layers are | In its design, with a tag | Only a reference, filled in at compile. The file is smaller and nothing is ever "behind". But every reader of a design would then need the component, and 13 calls in Python and 29 in Swift read a design by itself (counted by searching). A missing component would also leave a hole in a widget at its next save. |
| How many files a component is | One | `component.json` beside a fragment file, as ADR-008:208 has it. Two files can be half written, or disagree. |
| Where the link is noted | In the design | In the component's file or `pywidget.json`. Undo, Throw Away Changes, the Builder's own copy and History all put back the design, so the link must go with it. |
| When other widgets change | After a list and a tap | At once. That is the surprise the Investors were told of. |
| Where a component is edited | In place, on a copy | On a screen of its own: no data and no size to see it at, and one more screen. |
| What a copy may change | Any value | Named knobs only. That needs a way to name them, and people would have to know it first. |
| Whether a group is linked | Only when asked | Every added component. Most are used once, and the panel would then be in everyone's way. |
| Deleting a component | Its copies stay as layers | Refuse while copies exist, which makes a person hunt for them. |

</div>


## 10. Tried, read and open

**Tried on the Mac**, Python 3.15.0, through `design.check` and `compile_design`. The prototype's one change to them lets the tag through as a block key.

- Idris's 65 checks pass on his prototype and on the review's. The review's 13 doubts found 9 faults in the first and none in the second (section 11); 13 more checks of what the review settled pass too.
- The 617 groups in the 157 designs of the premades and the test fixtures (all but a widget's root and one in a corner), each made a component: every widget's code stayed the same byte for byte, and a second copy read and compiled in another widget. A group with a name of its own, too: the name stays on the copy and isn't in the component.
- Speed, with other work on the Mac: for 16 widgets with 151 copies (1,979 layers) an update took 97 to 608 ms, and compiling the 16 took 243 to 1,095 ms.

**By reading only:** everything in Swift; the two writes, Undo and the send; the sweep of older takes; export, import and the Gallery; the rename's own code (its stamps are tried); Edit with AI; what an older app shows; the 4 MiB.

**By eye:** the panel's 19 files, by Maren in a browser on the Mac, nowhere else. No person outside the Company has read its words.

**Open, not stopping any step:** the time on an iPhone, and the 4 MiB, a first number until a phone has been measured.

## 11. The review's decisions

Pernille, 2026-12-22. I read the ADR's sections, the Investors' messages and every file and line this note cites, and ran the prototype with the cases I doubted. Where the model was wrong, the sections above are already mended:


<div class="tbl" role="region" tabindex="0" aria-label="Table 20: 11. The review&#x27;s decisions, scrolls sideways" style="--tw:951px" markdown="1">

| Found or left open | Decided | Held by |
|---|---|---|
| The ruling in section 1 | It is true to the messages. No question goes to the Investors: they were told this gap's tradeoffs and answered that they want the gaps closed; the rule is the Company's own; nothing here spends money or sets a new look. | |
| Making a component gave each layer of that copy a new id, so its widget's code changed; Done did it to each layer added in the edit; with an inner component's file gone the ids came out wrong (tried) | Ids by XOR, not the UUID v5 a display has (`B design.py:887`), which can't be undone | `test_ids`, `test_making_one_changes_nothing` |
| A place set at one size got into the component, and moving a copy at one size stopped every other setting at that size from updating (tried) | The place is always the copy's own; a row is one setting at one size | `test_the_place_stays_out` |
| 1 written 1.0, or no children written as an empty list, read "Not up to date" (tried) | Values are compared as values | `test_mark_finds_own_rows` |
| Put Back threw away a value typed while the copy was behind, though the words say its settings stay (tried) | It keeps every value that differs | `test_put_back` |
| A pick came without its list, and the component couldn't be read (tried); a field of the same key and kind but other choices was shared (read) | A pick brings its list; only like fields are shared | `test_data_and_settings_come_along` |
| An inner copy was updated in an outer one that couldn't be (tried, in my own first version) | A copy is one unit | `test_inside_one_another` |
| A later version's tag would be refused by 1.0 | Keep what isn't known; a number on the stamp; `minor` in the component file | `test_a_later_tag_is_kept` |
| Own settings went with a removed layer without a word | The list names them | `test_own_rows_lost_with_a_layer` |
| A cap of 32 components | None: a limit needs a technical reason (an Investor, #325 c7607213169). 4 MiB a run guards the memory. | `test_limits.py` |
| Delete wrote nothing about its order | Tags first, the file last | `BuilderLinkedTests` |
| Nothing gave the states on opening; one changed word would have counted as two changes (both read) | A run without a write; the count leaves the tag's own marks out | `BuilderCompileRunTests`, `BuilderDraftTests` |

</div>


**Maren's seven additions,** all taken, now in section 4:

1. **Back from the list:** yes. A mistake seen in the list must be mendable, and nothing is written before Update.
2. **Cancel asks first:** yes, with the words the app already has.
3. **The edit has its own top line:** yes, and Edit Component is off while Edit with AI is working. So nothing else writes the design under an open copy.
4. **+ adds after the copy:** yes, also when the copy itself is chosen, or a layer would go inside it.
5. **Unlink and Put Back act at once, with Undo:** yes, one step each.
6. **A new copy named after its component; Done says when there is nothing to update:** yes to both, but the name is shown, not written, or a Rename would leave old names behind. A name the person gave the layer before stays.
7. **A newer file is never written over:** yes, and no file that can't be read is. A damaged one may be all that is left of someone's work, so it is set aside before a new one is written.

**Not checked:** nothing in Swift was built or run, and there was no phone, Simulator or VoiceOver. I looked at frames 05, 06, 08 and 10 whole; of the other ten I saw the top and read every word against the model.
{% endraw %}

</div>
