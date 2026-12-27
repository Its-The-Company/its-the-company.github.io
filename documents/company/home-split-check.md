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

**In short.** All 54 projects that hold several things were split on these copies, and Undo put all 54 back. No file, no
edit and no made-up saved key was lost. To get there, the test first gave each widget with no key its key, by the app's own rule;
it was not a real send. The 54 are less varied than the number sounds: without their IDs they have 21 different contents.
In the first run, earlier the same day, one fault was found, in Undo. It is mended, and the mend is on main.

**The first run split only 2 of the 54.** The other 52 hold a widget the app had never sent, so it had no key yet, and
the split leaves such a project whole. That is no measure of people's projects. The 54 were left by our own screen tests,
each in a test folder of its own, where the app doesn't send new widgets unless a test asks for it
(`WidgetScriptSave.sendsUnsent`, read, not seen running). Everywhere else it sends a widget, and so gives it its key, when
it is made or when Projects is next shown. How the other 2 got their keys is not known.

## What was tried

- **The folders** are the company's own test app's, from two Simulators on the Mac mini, copied at 3:41 PM ET. No
  person's files and no phone's were read. Nothing came from the MacBook's Simulators, which this Mac can't reach, or
  from the company iPhone, for which no saved copy was found.
- **The amount:** 187 projects and 5 MB. 131 hold one thing or only scripts, and 54 hold several. The last 2 have
  nothing listed and sit beside some of the 54; they were there to be left alone.
- **The code** is main's of `1e5ff2611b`, with the mend below. It ran as a Mac program, not inside the app, on
  December 26 from about 8:20 to 8:35 PM ET. Saved keys were a stand-in in memory, and the test gave the answers the app
  will give about what is placed, what is connected and how much room there is. The copies were in new places, so the
  app's note of where each folder is was made again.
- **The keys:** 98 widgets had none. In each fresh copy they got one from the app's own `sendTarget`:
  `<id>.<output name>`, checked against every key in the index. None was refused, and none needed a number after it.
- **Twice each:** the 54 were tried as found, with the new keys in the index only. Then they were tried with the keys in
  the project's `pywidget.json` too, as a real send leaves them, and with made-up saved keys, kept data and Builder
  copies, because the folders had none.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What was tried, scrolls sideways" data-n="2" style="--tw:740px" markdown="1">

| Projects | Number | First run, no keys given | Second run, keys given |
|---|---|---|---|
| One thing, or only scripts | 131 | Nothing to split, nothing written | The same |
| Two widgets | 37 | Not split, nothing written | All split, all came back |
| Two widgets and a script | 9 | Not split, nothing written | All split, all came back |
| A widget, a Page and a script | 8 | 2 split, 6 not split | All split, all came back |

</div>


The 37 have only 4 different contents: 19, 10, 6 and 2 are alike. The 9 all differ from each other, and so do the 8.

## What passed, in the second run

Each of the 54 was split twice from a fresh copy, so 108 splits of 27 to 42 changes each.

- Each widget and Page is one item, once: 216 items from 108 splits. Every copied file is the same byte for byte. IDs,
  folders, the 90 connections and the 102 sent widgets' own files are right, and the other projects are untouched.
- A second run changes nothing.
- **Stopped before each change and started again**, on 8 of the 54, chosen so that every kind that was split is there: 557
  stops of the split and 166 of Undo. All ended the same as a run that wasn't stopped.
- With too little room, nothing is written (all 54).
- **Undo without an edit** puts the index, the project's files and the saved keys back as they were (all 54). A second
  Undo says there is nothing to undo.
- **Undo after an edit** in the project and in a new item asks first and writes nothing. After a yes, both edits are kept
  (all 54).

**What stays after Undo.** The new folders are put aside, not deleted. The new items' copies of the saved keys, kept data
and Builder copies stay on the device too. A widget's own file goes on naming the items it was in (`earlier`).

The folders copied at 3:41 PM were only read: all 871 files of that copy had the same contents after the second run
(815 of the test app's, and a note of the test's own in each of its 56 folders). After the first run the 815 files in the
test app's own folders were the same too.

In the first run one check of mine was too strict: it asked that a new item keep the Builder's notes on every design. The
split leaves out the notes on a widget that isn't in that item, and that is meant (`ProjectManifestReader.leaving` says
why). The check now asks for just the notes that belong there, and is green on all 68 items that have any.

## The fault, and its mend

After Undo, the record of where each item came from still said the project was split. Go Back to an older version would
then leave the project's `pywidget.json` as it was. All 4 undone splits showed it.

The failing case: split a project, undo it, and ask the record whether the project was split. It said yes.
`ProjectSplitWriterTests` now asks this after its Undo tests (`isBack`).

With the mend, Undo takes those lines out. In the second run none was left after any of the 108. `ItemOriginsTests` (12)
and `ProjectSplitWriterTests` (56) were green in the app when the mend went into main, on December 26 at 7:41 PM ET.

## Not shown yet

- A real project with an icon set or a Shortcut. None of the 54 has one. For this check an icon set and a Shortcut entry
  were added to copies of 2 of the 54: both split and came back whole, with 221 stops of the split and 45 of Undo. In the
  app's own tests only the plan of a split (`ProjectSplitTests`) has an icon set, not the part that writes it to disk
  (`ProjectSplitWriterTests`).
- Real saved keys, real kept data and real Builder copies.
- A project from someone else, on a real folder. The check that leaves such a project whole isn't written yet; step 7
  (T-13376) brings it.
- Projects made the ordinary way, with sending on and keys from a real send. The 54 were not.
- The split of a real folder inside the iOS app, on the MacBook's Simulators or on an iPhone. In the app only the tests'
  made-up projects have been split.

## Decided

A person's own project of several is always split. One with a widget that has no key yet waits until the app has listed
it, and is split at the next start. Someone else's project stays whole until the person makes it theirs (ADR-015 section
5, December 26). Which step builds what is in [`ops/plans/home.md`](home.html).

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
