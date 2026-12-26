---
layout: "default"
title: "Home: every widget, Page and script on its own"
section: "documents"
description: "Goal. Projects goes from the app. A person opens Home and finds each widget and each Page as its own item, any widget or button can open any Page, and every widget already on a Home Screen keeps running. Evan decided it\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/home.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/home.md</code></span></div><h1>Home: every widget, Page and script on its own</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Goal.** Projects goes from the app. A person opens Home and finds each widget and each Page as its own item, any widget or button can open any Page, and every widget already on a Home Screen keeps running. Evan decided it on 2026-12-25 (an Investor, #503 c8082069051 and c8083201232): "Do this as soon as it is safe. It is high priority for the next build, but should be placed wherever it can be done most efficiently."

**The rules it follows** are in [`pywidget/docs/decisions/ADR-015-home-items.md`](../amper/adr-015-home-items.html): what an item is, what moves, what is kept, what is lost, and when it is safe. This page has the order.

**Two limits from what we told Evan.** Home, New and the scripts setting are not built before he has answered their drawings (promised on #503 by Saturday, December 26, 12:00 PM ET, with a length for the whole change). No build has the split before placed widgets are shown to survive it on the company iPhone, and a new build still waits for an Investor's word.

**Not part of this.** New Page features (#610), a personal library of components (T-7110), layouts (they keep their own tab).

## The steps

Steps 1 to 4 can start now, beside the rows of [`ops/plans/builder-ready.md`](builder-ready.html). Two people is the most that helps: 1 then 2 by one, 3 then 4 by the other. The few files that a branch in test also changes go last, as the table says. Steps 5 to 10 come after the Builder changes in test. Each step goes into the main app as soon as it is done.

**One switch, off.** Steps 6 to 9 and the words of 10 go into the main app switched off, so no build can have half of this. The switch goes on once, in step 10. "The joined branch" below is `p13-gallery-joins`: Layouts and the Gallery (T-12681, T-8653, T-12997 and others).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The steps, scrolls sideways" data-n="1" style="--tw:1000px" markdown="1">

| # | Step | Waits for | Proven by |
|---|---|---|---|
| 1 | **Open any Page when a widget or button is tapped.** A link names a Page by its item and its internal name. "When tapped" and a button's action, which are one picker, list every Page with search. Someone else's Page is not offered until it is made yours. **It has no switch, so it holds a build:** before any build has it, either step 5's iPhone try has shown that a button on Small and the Lock Screen opens its own Page, or the button's row says it may not work there | Nothing | Unit tests: a Page of another project opens from a widget and from a button; a renamed one still opens; a deleted one says so; every old link reads as before |
| 2 | **Remember where each item came from.** One record, from old project and part to the item it is now, asked by taps, layouts, Shortcuts, History and old files | 1, for `WidgetTapRouting.swift` only; the record itself can start now. How a layout asks it goes last, after the joined branch. Edit with AI reads the record from step 6 on, because T-12696 has its file now | Unit tests: each kind of old name finds its item, and with an empty record everything works as today |
| 3 | **Share saved data between a widget and a Page.** One setting on both, data only, and Python that works today needs no change | Nothing for the design and the engine. The row a person sees waits for its drawing and for T-12696 | Python and unit tests: a list edited on a Page changes the widget; off, it doesn't; a `.py` file and a key never cross |
| 4 | **Split a project on copies.** The splitting code with its copy-aside, journal and Undo, called by nothing in the app yet | 2 and 3, for what it writes; the joined branch and T-13060, for one file each. The plan of a split, its test projects and its crash tests are all in new files and can start now | On the Mac: every kind of project, stopped at every step, run twice, undone; copies of the test app's real folders; read whole by someone other than its author |
| 5 | **Open any Page from a layer and Edit Widget,** from a Control, and from a button on the small sizes. On Small and the Lock Screen a button is tried on an iPhone first, because our sources disagree on whether iOS allows it | 1, T-12879, T-13198, the joined branch. The iPhone try is a new file and can start now | Unit tests, a Simulator recording, and the button on Small and the Lock Screen on the company iPhone |
| 6 | **Make every new thing its own item.** New, Get, Get All, Edit with AI, import and restore. Sharing a widget asks whether to include its Page, on by default. An old file that holds several things opens as several items. The New screen itself is step 8 | 2, 3, 4, T-12879, T-12796, T-12696, T-13111 with T-13095, T-6737, the joined branch | Unit tests for each way in; an old backup and an old shared file open whole; a widget and its Page restored together still open and update each other; code from someone else stays unrun |
| 7 | **Split the projects already on a phone,** with a word about it, Undo, and the copy kept in Settings until the person deletes it. Proven on the iPhone in a test copy with the switch on | 6, and T-13111 with T-13095, T-13112, T-8083, T-6737 and the joined branch, for the file that starts the app | On the company iPhone: the new app over the old one, with a widget from a project of several, a ready-made widget, a Shortcut, a saved key and a layout in place; pictures before, after, after a restart, and after Undo |
| 8 | **Show everything on Home.** Home takes the place of Projects, with the setting that shows scripts | Evan's answer to the drawings; 2, 4, T-12696, the joined branch | Unit and screen tests; pictures light and dark, largest text; a project put back by Undo still shows all its things |
| 9 | **Open one item in the Builder.** The parts picker and the project screen go. A Page's Setup says what opens it, and deleting it names them | 8, T-12887, T-13060, T-13058, T-13111 with T-13095, T-13112, T-12796 | Unit and screen tests; every door to a widget (Home, a layout, a notification, Edit with AI) opens the right one |
| 10 | **Say Home everywhere, check the whole change, and switch it on.** Words and help pages; then step 7's iPhone check once more on the finished app; the switch goes on when its pictures have been seen. Code nothing uses any more goes later, after a build with the split has been used | 5, 7, 8, 9 | No screen or page says "project" where it means an item; the iPhone check repeated |

</div>


**The riskiest is 7.** It is the only step that changes what is already on a person's phone, so everything it does is run on copies first, in 4.

**How long (Idris, 2026-12-25).** About 8 to 19 days from Saturday, December 26: between about January 2 and January 14, with two or three working side by side. The numbers come from how long our own nearest tasks took. The low end needs Evan's answer to the drawings by Monday, December 28, and the Builder changes and the joined branch in the main app by December 29. The high end needs everything step 6 waits for there by about January 2. The high end is the slowest we have seen, not a limit. Waits on people, on the one iPhone and for an Investor's word for a build are not counted.

**How the clashes were found.** On 2026-12-25 the files of steps 1 to 4 were compared by script with every file changed on the branches of T-12696, T-12796, T-12879, T-12887, T-12984, T-13058, T-13060, T-13111 with T-13095, T-13112, T-13198 and T-13206. T-8083, T-12927 and T-12928 are on other accounts, so only the files their board lines name were compared. The text catalogue (`Localizable.xcstrings`), `AIEditSession.swift` and `PyBridge.swift` met. So did the joined branch, which Idris found the same evening by comparing every unmerged branch: `LayoutWidgetLibrary.swift` (step 2), `ProjectIndex.swift` (step 4), and two lines of `WidgetActionSetting.swift`, which step 1 can live with. The catalogue is changed by nearly every task, so a step adds its words last. Branches move; compare again when a step starts.

## Tasks that end

Each was read again on the board against Evan's answers. All four come from asks of Evan's or from a review, so the closing note says which later answer ended them.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Tasks that end, scrolls sideways" style="--tw:960px" markdown="1">

| Task | Why it ends | What is kept |
|---|---|---|
| T-7799, offer shared button functions in the project and pickers | Answer 3: each widget has its own copy of its code | Nothing. T-7891 and T-6858 no longer wait for it |
| T-6856, let any widget or Page use shared button functions | The same | Nothing goes into the app. Its first slice was saved and is not on main |
| T-12997, get several Gallery widgets into one project | Each widget is its own item, so there is no set's project to put it in | **Its code is already joined into the Layouts and Gallery branch, so it isn't taken out:** it goes into the main app with that branch, and its line ends then. Kept: each widget remembers its own place in the Gallery, and changes to one project file take turns. Step 6 changes the one part that no longer fits, putting a set's widgets in one project. T-12998 no longer waits for it |
| T-13141, turn the Builder off for one widget of a project | Once a widget is its own item, the switch it already has is for that widget alone | Nothing. If step 7 is ever dropped, this comes back |

</div>


## Tasks that wait

- **Saved keys, from step 7:** T-12890, T-12891, T-12897, T-12900, T-12901 and T-12953. They record which project may use a key. After the split that is an item, and doing it before would mean doing it twice. Only T-12890 needs the link; the others already wait for it. The parts of T-12888 that don't, such as T-12889, go on.
- **Pages,** unchanged: T-7804, T-4478, T-5664, T-6715, T-12421, T-12423, T-7335. Evan's answer 4: widgets first.

## Tasks that change

Whoever takes one reads "project" as "item" and checks its text against the record first.

- **No longer wait for an answer about scripts:** T-7805 and T-11879. Scripts stay, as a third kind.
- **Looks and patterns become widgets of their own,** and Get All adds a set together: T-12993, T-12998, T-13000, T-13119, T-13144, T-13206, T-13207, T-13208, T-13210, T-13211, T-13214. The drawing work is the same; only where the widget is kept changes, so none of them stops.
- **Layouts:** T-12675, T-12676, T-12677, T-12681 find a widget through step 2's record.
- **Edit with AI:** T-12695, T-12696, T-12702, T-12749, T-12782, T-9810. A request for a widget and a Page makes two items and offers to link them (step 6). T-12696 finishes as it is.
- **Files from someone else:** T-12914, T-12920.
- **Icon sets:** T-9274, T-9276, T-9277, T-9280.
- **Linked components:** T-11843, T-11846, T-11850 and T-12796 link inside one widget only. T-12796 finishes as it is.
- **Opening and messages:** T-13240, T-4476, T-6714.
- T-7110, a person's own components, stays as it was asked and is not part of this.

## What would make it late

- Evan changes the drawings: steps 8 to 10 move, the rest doesn't.
- The Builder changes in test merge late: steps 5 to 10 move with them, a day for a day. If the joined branch merges late, so do the ends of 2 and 4.
- One button on Small or the Lock Screen can't open its own Page: step 5 says so where the button is made, and goes on.
- A placed widget doesn't survive the iPhone check: the switch stays off, and the build goes without Home or waits. That choice is made then, with the pictures.
{% endraw %}

</div>
