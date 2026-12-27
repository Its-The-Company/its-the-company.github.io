---
layout: "default"
title: "The split, tried on copies of the test app&#x27;s folders (T-13373, Pernille, 26 December 2026)"
section: "documents"
description: "ops/plans/home.md, step 4, asks for this before the split may touch a real project. The page has no names and no contents of any project."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/home-split-check.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 66 · Sat Dec 26</span><span><code>ops/plans/home-split-check.md</code></span></div><h1>The split, tried on copies of the test app's folders (T-13373, Pernille, 26 December 2026)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
[`ops/plans/home.md`](home.html), step 4, asks for this before the split may touch a real project. The page has no names and no
contents of any project.

**In short.** On these copies the split lost no file and no edit. But only 2 of the 54 projects that hold several things
were split. The other 52 hold a widget the app had never sent, so it has no key yet, and the split leaves such a project
whole. So this is a first result, not the full proof. One fault was found, in Undo, and mended.

**2 of 54 is no measure of people's projects** (added the same evening). The 54 were left by our own screen tests, each
in a test folder of its own. In those folders the app doesn't send new widgets unless a test asks for it
(`WidgetScriptSave.sendsUnsent`, read, not seen running). Everywhere else it sends a widget, and so gives it its key, when
it is made or when Projects is next shown. How the other 2 got their keys is not known.

## What was tried

- **The folders** are the company's own test app's, from two Simulators on the Mac mini, copied at 3:41 PM ET. No
  person's files and no phone's were read. Nothing came from the MacBook's Simulators, which this Mac can't reach, or
  from the company iPhone, for which no saved copy was found.
- **The amount:** 187 projects and 5 MB. 131 hold one thing or only scripts, and 54 hold several. The last 2 have
  nothing listed and sit beside some of the 54; they were there to be left alone.
- **The code** is the split of `c4a56eb144`, run without and then with the mend below. It ran as a Mac program, not
  inside the app. Saved keys were a stand-in in memory, and the test gave the answers the app will give about what is
  placed, what is connected and how much room there is. The copies were in new places, so the app's note of where
  each folder is was made again.
- **Twice each:** the 54 were tried as found, and again with made-up saved keys, kept data and Builder copies, because the
  folders had none.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What was tried, scrolls sideways" data-n="2" style="--tw:625px" markdown="1">

| Projects | Number | Result |
|---|---|---|
| One thing, or only scripts | 131 | Nothing to split, nothing written |
| Two widgets, never sent | 37 | Not split, nothing written |
| Two widgets and a script, never sent | 9 | Not split, nothing written |
| A widget never sent, a Page and a script | 6 | Not split, nothing written |
| A widget with a key, a Page and a script | 2 | Split |

</div>


Why the 52 weren't split is read from the code and from the copies' index, where none of their widgets has a key. The
test itself shows only that the split refused them and wrote nothing.

## What passed, on the 2 that were split

Each was split as found and with the additions, so 4 splits of 34 to 42 changes each.

- Each widget and Page is one item, once. Every copied file is the same byte for byte. IDs, folders, connections and
  the widget's own file are right, and the other projects are untouched.
- A second run changes nothing.
- Stopped before each change and started again: 152 stops of the split and 40 of Undo. All ended the same as a run that
  wasn't stopped.
- With too little room, nothing is written.
- Undo without an edit puts the project back. A second Undo says there is nothing to undo.
- Undo after an edit in the project and in a new item asks first and writes nothing. After a yes, both edits are kept.

The originals were only read. Afterwards all 815 files had the same contents and times as before. (Another job had
reinstalled the test app in between, which gave one folder a new name.)

One check of mine still shows red, for these 2 only: it asked that a new item keep the Builder's notes on every design.
The split leaves out the notes on the widget that isn't in that item. That is meant (`ProjectManifestReader.leaving`
says why, and has a test), so the check is too strict and the split is right.

## The fault, and its mend

After Undo, the record of where each item came from still said the project was split. Go Back to an older version would
then leave the project's `pywidget.json` as it was. All 4 undone splits showed it.

The failing case: split a project, undo it, and ask the record whether the project was split. It said yes.
`ProjectSplitWriterTests` now asks this after its Undo tests (`isBack`).

With the mend, Undo takes those lines out, and none is left in the 4. The split's own tests are green with it on the
Mac (21 and 56). `ItemOriginsTests` needs the app and has not been compiled or run whole; its new test of the record,
`testAnUndoneSplitIsNoLongerInTheRecord`, was run by itself on the Mac and is green. **The mend changes app code, so it
needs a new reading and a new record before it is merged.**

## Not shown yet

- A real split of a project with two widgets, an icon set or a Shortcut. Only the made-up projects of
  `ProjectSplitWriterTests` have that.
- Real saved keys, real kept data and real Builder copies.
- A project from someone else, on a real folder.
- Projects made the ordinary way, with sending on. The 54 were not.
- The split inside the iOS app, on the MacBook's Simulators or on an iPhone.

## To decide before the split is switched on

A project with a widget that has no key yet stays one project. That is what the split does by design. Home will show a
card for each thing in a project that isn't split (T-13377), so nothing would be hidden. A person's own widget gets its
key when the app lists the projects, so few should lack one, but nobody has counted. Someone else's project is never
sent, so its widgets have none until the person makes it theirs. What the app does with both is for Ines and Idris to
decide.

## The marks of T-13517 and T-13518: a later test

T-13517 will mark whose widget it is. T-13518 will keep the person's yes to a widget's use of saved keys and of other
projects. Neither is built. The split and its Undo must carry both, and **whichever is merged second, these or the
split, brings a test for it, before step 6 (T-13375)**. The test splits a marked project, looks at every item, stops at
each change, and undoes it, also after a yes was given or taken back in between.

Where a mark would be lost if nobody thought of it:

1. **The new items' lines in the index.** `ProjectSplit.plan` fills each new line field by field, so a new field is
   simply empty there. Only the item that stays copies its whole line.
2. **A split that goes on after a stop.** `ProjectSplitWriter.writeIndex` writes a new item's line from the plan again.
   A mark changed after the plan was written would be put back.
3. **Undo.** `unwindIndex` takes the new items' lines out, and their marks go with them. The question Undo asks speaks
   of files, kept data and keys, not of a yes. Which answer wins must be decided; I propose the stricter one.
4. **A record of its own,** such as T-13518's of which project each widget belongs to. No step of the split writes it,
   so a placed widget would still count as the old project's and lose its saved keys. It needs a step, a part in Undo,
   a check before the plan is written (`records`), and a place in the copy put aside.
5. **The project's own file is no place for a mark.** The split leaves `origin` out of all items but one, and a person
   can edit that file.

Two items split from one project also become "other projects" to each other. The files they shared must not then need a
new yes.
{% endraw %}

</div>
