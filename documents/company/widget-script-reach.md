---
layout: "default"
title: "What a widget&#x27;s script may read of your other projects (T-12310)"
section: "documents"
description: "Ines, 25 December 2026. Pernille raised it on 23 December in her review of T-12261. She read this page against the code the same night, and her corrections are in. This is the company&#x27;s own decision: it touches no\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/widget-script-reach.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/widget-script-reach.md</code></span></div><h1>What a widget's script may read of your other projects (T-12310)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines, 25 December 2026. Pernille raised it on 23 December in her review of T-12261. She read this page against the code
the same night, and her corrections are in. This is the company's own decision: it touches no money, no creative identity
and no law. The privacy policy's words stay the Investors' to approve, as before.

**In short.** A script in PyWidget can open the files of your other projects. That is how the app is meant to work: they
are all your own, and some widgets share data on purpose. A project from someone else doesn't run until you make it
yours, and the question you answer first says that it can then use your saved keys and your other projects. We keep it so
and say it in more places. Nothing in PyWidget walls your own projects off from each other, their saved keys included.
Claude gets a rule to stay in its project, and the app's own run records are to be kept for the app.

## 1. What a script can open today

"Tried" is a run through the app's real Python runner on a Mac, with made-up files and each place's own settings (25
December; the file check's own 7 tests passed the same night). "Read" is from the code only. Nothing here was tried on
an iPhone, except where it says so, and no Simulator was free for the app's own test of the file check.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What a script can open today, scrolls sideways" style="--tw:1600px" markdown="1">

| Where the Python runs | Your other projects' code | What other widgets saved, and web answers they kept | Other widgets' run records, with what they printed | Change or delete them? |
|---|---|---|---|---|
| In the app: Run, a Page, a Shortcut, a widget's run in the app, the Builder's data functions | Yes. Tried | Yes. Tried | Yes. Tried | Yes, tried. Each project's `pywidget.json` and the app's copies of it are guarded against accidents, which is no certainty |
| Inside the widget | The copies the widgets run from: yes. The project folders: no, iOS is designed to keep the app's own storage from it. Read | Yes. Tried | Yes. Tried | Yes, tried, with the same guard on the app's copies |
| A preview of Claude's code (built, and switched off in this version) | No. Seen on the company iPhone SE (`documents/app/ai-edit.md`) | No | No | No |
| Claude's own steps in a project's chat | No: this project's files only. Read | No | This project's widgets only. Read | It changes this project's code files only |
| Claude's own steps in the chat for all projects | Yes: it lists your projects and reads any project's files, which is what that chat is for. Read | No | No | It changes no project's files. It makes, renames and files projects, and asks before it deletes one |

</div>


More that a run can reach:

- **In the app only (read):** the kept AI chats, the projects' History, and the last location reading. All three are
  files in the app's own storage.
- **In the app and the widget (read):** the console's record of runs; the calendar copy, if you allowed Calendar; and the
  Home Screen screenshot, if you gave one for an Invisible background. All are in the storage that the app and its
  widgets share.
- **Your photo library:** no. A script gets only what you pick.
- **Files you picked elsewhere (read):** a place that one script remembers can be opened by your other scripts too.
  `files.bookmarks()` lists the names of all of them.

**Packages you added** run too, when a script imports them. A package is often someone else's code, and it can reach what
that script can. You add one yourself, from Files, and can read its files in Settings > Packages.

**Keys (read; Pernille checked it in her review).** A saved key is in the iPhone's Keychain, not in a file. PyWidget has
no call for reading another project's saved key. That guards against accidents and is no wall: don't count on it to keep
one of your projects from another's key. A key saved as shared is there for all your scripts, as its name says. Claude's
own key is a separate item that none of our calls returns. A key typed into a script's code is like any other text in
that file.

**Data that widgets share on purpose.** `files.documents()` is the folder of all your projects, and `files.shared()`
takes another script's name. Both are in our written guide to the calls.

## 2. What a person would expect

- **Your own scripts and Gallery widgets.** On a computer, your scripts can open your other files. PyWidget's calls say
  the same.
- **A project from someone else.** It is shown and never run until Make It Mine. The question says: "Once it's yours, it
  runs like code you wrote: it can use your saved keys, your other projects and the internet." So we already ask, at the
  moment that matters.
- **Code that Claude writes.** Here the expectation is narrower. You opened a chat in one project, and the app says that
  Claude's steps stay in it. They do. But the code it writes runs as yours does.
- **The way off the phone.** When a widget fails, the app keeps what it printed. In that project's chat Claude can read
  it without a question, and so it goes to Anthropic. If the script had opened another project's file and printed it,
  that goes too. It takes three things together: a script that opens another project, prints what it found, and fails.
  We know of no case. Nothing tells Claude not to write such a script.

**What we have promised.** The privacy policy's draft says that a run report "can send your own data" that a widget
printed. That is true, but it doesn't say that this can come from another project. The privacy label's notes say "Another
project's widgets can't be read". That is true of Claude's steps, and too short about a script's own output. The label's
answers (T-12252) don't change: what a widget printed is already declared as Other User Content.

## 3. Close it, ask, or say so


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3. Close it, ask, or say so, scrolls sideways" style="--tw:960px" markdown="1">

| Choice | What it gives | What it costs |
|---|---|---|
| **Close it:** a check in our Python that refuses other projects' files | Stops accidents. It is no wall: all your code runs in one Python with the app's own rights, and iOS has no smaller room for one script | It breaks the two documented calls above and widgets that share data, or needs a list of exceptions that people must learn. It would also let us promise something we can't keep |
| **A real wall:** each project in a process of its own | A true limit | A large piece of work, more memory and slower widgets. ADR-012 leaves it for after 1.0, with the Investors' word |
| **Ask** each time a script opens another project | A choice | A widget can't ask while it draws. People would tap Allow for their own files |
| **Say so,** and close the two paths nobody uses on purpose | The truth, and fewer accidents | Three small steps |

</div>


## Decided

**We say so.** (Ines, 25 December 2026.) Your scripts may open your other projects' files. We build no general check on
reading, and we never call one a wall. The reasons: the files are your own, sharing them is a feature, and a project from
someone else waits for your yes, to a question that names your other projects and your saved keys.

**What the review changed.** The first draft had a fourth reason, that saved keys are kept apart. That promised too much,
and it is out. I asked again whether the decision holds on the other three. It does: only a process for each project
would keep keys or files apart, and Make It Mine already names both. The honest cost is that your own projects have to
trust each other, and the packages you add. So the pages say that, about keys too.

**Three small steps follow.** The first and the third each close a path that no one uses on purpose:

1. **Claude keeps to its project (T-13317, Idris, P2).** One rule in Claude's instructions: code it writes doesn't open,
   change or print another project's files unless you ask for that, and then its reply says which. A rule like this
   guides Claude; it doesn't bind it.
2. **We say it where people look (T-13318, Wrenna, P2).** The policy's draft, the label's notes and the guide for people
   who write widgets. It comes after T-12902, which writes what those pages say about keys.
3. **The run records are for the app (T-13319, Pernille, P3).** The check that already guards `pywidget.json` also covers
   the whole folder of run records, the console's among them, for reading, changing and deleting. No documented call
   gives them to a script, and none of our Python opens them (searched 25 December). It guards against accidents only.
   On a busy Mac it added about 1 microsecond to each file opened (25.8 to 26.8) and half a kilobyte of memory. The step
   measures a widget's start again and leaves the check out if that adds more than 1 ms or 0.1 MiB.

**One step for keys was already planned: T-12891** (Idris, P1, part of Keys). It makes the guard on saved keys
better. It is still no wall between your own projects, and T-12902 tells people so.

**Changing and deleting** is the bigger matter, and we looked at it by itself. A script can change another project's code
or saved data, because writing files in your projects is a documented use. A slip with the usual "remove this folder and
all in it" call is refused in the app when a project's `pywidget.json` is inside (tried). History keeps earlier versions
of code that the app saved. It doesn't keep a widget's saved data. We add no further check.

**We look at this again** if a project from someone else may ever run before Make It Mine, or if a person tells us that
one widget changed another's files.

T-12313 (Claude reads the runs of a widget's placed copies) stays its own task. It keeps to one project too.

## What Pernille's review answered

iOS is designed to keep the app's own storage from a widget, though we haven't tried it on a phone. The Builder's data
functions go through the same runner as any run in the app. She found nothing else of ours that opens the run records from
Python. The cost figure is plausible, and she measures it again in T-13319.
{% endraw %}

</div>
