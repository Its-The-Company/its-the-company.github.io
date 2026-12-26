---
layout: "default"
title: "ADR-014: A project&#x27;s History: a version per save, kept by fingerprint, Go Back as a new version"
section: "documents"
description: "pywidget/ios/Tests/ProjectHistoryTests.swift: save, join, list with changed lines, view by fingerprint, Go Back with nested folders and take folders and its undo, the files kept before Go Back, the ID kept, a missing\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/build-plan/decisions/' | relative_url }}">← Decisions</a><a href="{{ '/documents/amper/adr-014-project-history.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Decision</span><span>Day 46 · Sun Dec 6</span><span><code>pywidget/docs/decisions/ADR-014-project-history.md</code></span></div><h1>ADR-014: A project's History: a version per save, kept by fingerprint, Go Back as a new version</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
- Status: **proposed**, 2026-12-06, Idris (T-7545). For review with the build (Commandment 13).
- Asked by: an Investor, #325 c7461953169 (12:50 PM ET 12-06): "a basic form of Version Control, so edits to a project
  can be reversed, and earlier versions can be viewed".
- Dated line, 2026-12-25 (Ines): decided, not built: History belongs to one item, and Go Back never brings back a widget or Page that is now another item (an Investor, #503 c8083201232). [`ADR-015-home-items.md`](adr-015-home-items.html) section 6 changes item 5.
- Dated line, 2026-12-26 (Pernille, T-13460): items 4 and 8. The files now are recorded before the coordinated write and
  looked at once more inside it, with no lines counted there; the limit never drops the version Go Back is on its way to;
  Go Back writes over or removes no file that isn't in the version just recorded, and looks at every place before its
  first write; a project with more than 2,000 files keeps no version, as one over 50 MB. *Why:* each of these could lose a file or
  the version asked for.
- The page for people: `documents/app/project-history.md`, with its code-drawn diagram.
- Sits on: ADR-012 (one folder, one manifest, one ID; s5, s7), ADR-008 s6 and s9 (the Builder's ordered write and its
  fingerprint check), T-7446 (the Builder's Edit draft and Undo), T-5830 (Animation take folders), T-7452 (Edit with
  AI's kept chat), T-7537 (the backup).

## 1. Decisions

1. **A version is the project's files after one save**, every regular file in the folder at most eight folders deep,
   but hidden names, links, `__pycache__` and files over 8 MB. *Why:* one rule covers the code, the manifest, the
   Builder's designs and views, the data functions and an Animation's frames, so going back to a design brings back the
   frames it names even after the takes sweep removed them; no part of the app needs to say what it owns.
2. **Kept in the app's own data, by the manifest ID, each file's bytes once by SHA-256**
   (`Application Support/pywidget/project-history/<id>/index.json` and `blobs/`). *Why:* never in the folder, so Files,
   an export and the backup (T-7537 packs project folders) carry no version, as the chats and the Builder's copies are
   kept; the ID survives a rename; a fingerprint store makes a version that changed one file cost that file. A size and
   modification-time stamp per file means a save reads only the files that changed.
3. **One version per save, never per keystroke, and coarser than every Undo already built**, which it replaces nowhere.
   The code editor's saves of one file join one version while the file stays open, at most five minutes from its first
   save, and a new one begins when another file opens or the app leaves the foreground. The Builder records at a
   draft's Save, none at Discard. Edit with AI records one per request that changed files, named by the request, and
   none while a Builder draft is open (its changes join the Save's). A save that leaves the files as the newest version
   has them makes none; joined edits all taken back remove their version.
4. **Go Back records first and is itself a version.** Every window saves; the files as they are now are recorded (only
   if no version has them); one coordinated write of the folder puts the version's files back (written where their
   bytes differ, removed where the version had none, emptied folders removed; hidden files, links and over-size files
   are never touched); a Restored version is recorded. Every stored file is read and checked against its fingerprint
   before the first write, so a missing one changes nothing. *Why:* the Investors asked that edits can be reversed; a
   Go Back that could not itself be reversed would lose the newest work.
5. **The ID and everything under it stay.** `pywidget.json` is put back only when it names the project's own `id`, and
   is never removed; the projects index and the Keychain are not written. *Why:* ADR-012 s5: placed widgets, Shortcuts
   and saved keys hang on the ID and the keys.
6. **On a Builder project the version is the Builder's own set.** The design, its view and the manifest's fingerprints
   of both were written together by the Builder's save when the version was made, so after Go Back the fingerprint
   check finds them its own and the Builder stays on; `BuilderKeep.settle` then writes the Builder's copy again, and the
   views go to their placed widgets through `BuilderViewSend`. Nothing is compiled again. The board line asked that Go
   Back "goes through the Builder's own save"; this meets its purpose (fingerprints match, the Builder stays on) with
   the bytes that save wrote, and a reviewer may disagree.
7. **Edit with AI's chat is left as it is.** Its Undo this change writes only over the bytes it wrote, so after a Go
   Back it refuses as for any change made elsewhere.
8. **The limit: the latest 100 versions or 50 MB of stored bytes per project**, the oldest dropped first and counted,
   and History says how many were dropped; the newest is always kept. A project whose own files are over 50 MB keeps
   none, and History says so; their sizes are added up before any file is read, so nothing is stored for them
   (Pernille's review, M2, 12-06). Go Back on such a project writes nothing and says why, since the files as they are
   could not be kept first and the Go Back could not be undone (review H1).
9. **Outside code has no history** (ADR-012 s7): a project from someone else records nothing; Make It Mine gives a new
   ID, so its history starts empty. Delete in the app removes the history; a project found missing keeps it.
10. **Free, not Pro.** The words are DRAFT for Maren.
11. **History is a way into the code** (review M3): a got Pro premade's copy whose code is locked asks for the Pro
    screen instead, as its other code views do.

## 2. What would make this fail

- A file written by something other than the app (Files, a script's `files.documents()`) between two saves is in the
  next version, named by what made that save. Known limit, said on the page.
- Two windows saving two files of one project in turn make a version at each turn, since each window has its own
  mark and only the newest version takes joins. Known limit.
- A Go Back while a Builder draft is open on the same project, in any window (an iPad's second window reaches History
  while the first edits), or while an Edit with AI request works on it, is refused with a line saying why, so a
  canvas save or a request's write never lands on top of a Go Back (review L4, 12-06; this line said "not offered"
  before, which an iPad's second window disproved).
- `index.json` can't be read: it and the stored files are moved as they are into an `unreadable-…` folder beside a
  fresh index, which the next save begins, and History says so; Delete removes them with the rest. An index that is
  there but can't be opened now records nothing until it can (review L5).
- A version's file over 256 KB is shown as "too large to show", not read on the main actor (review L5).

## 3. Tests

`pywidget/ios/Tests/ProjectHistoryTests.swift`: save, join, list with changed lines, view by fingerprint, Go Back with
nested folders and take folders and its undo, the files kept before Go Back, the ID kept, a missing stored file, unsafe
paths, the version and byte limits, delete, no ID and outside projects, and Go Back on a real Builder project (the
Builder stays on, the ID and the index's entries unchanged). Review fixes: Go Back refused when the files now are too
big, nothing stored for a project over the limit, an unreadable index set aside and one that can't be opened left, a
file too large to show, Go Back refused during a draft or an Edit with AI request, and History of a locked copy asking
for Pro (`ProPremadeCopyTests`).

Idris
{% endraw %}

</div>
