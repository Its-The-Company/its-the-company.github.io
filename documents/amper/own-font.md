---
layout: "default"
title: "Your own font file in a widget (T-12939)"
section: "documents"
description: "Pernille, December 26, 2026. Step I of palette-plan-checked.md, part of T-4477, asked for by an Investor (#643), comment c8044856215: complete freedom over how a widget looks)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/own-font.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 66 · Sat Dec 26</span><span><code>pywidget/docs/design/own-font.md</code></span></div><h1>Your own font file in a widget (T-12939)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, December 26, 2026. Step I of [palette-plan-checked.md](palette-plan-checked.html), part of T-4477, asked for by an Investor (#643), comment c8044856215: complete freedom over how a widget looks).

**The question.** Can a person add a font file they have, and see their widget drawn in it? This page is only about a person's own file. The fonts PyWidget itself comes with are T-8763.

## The short answer

**Yes, build it.** A widget can draw in a font file kept in its own folder, and a big file costs the widget almost no memory if we open it the right way. The app should never put the font in anything it shares. What nobody has seen yet is any of this on an iPhone: every figure for a font here is from the Simulator.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The short answer, scrolls sideways" style="--tw:960px" markdown="1">

| Question | Answer | How sure |
|---|---|---|
| May a person use their font? | Their font's own license decides. We remind them once and don't block. | My reading of public pages, not legal advice |
| Can a widget load it from the project's folder? | Yes | Seen in a widget on the Simulator's Home Screen, by one of two ways (below) |
| Does a live time still tick in it? | It should | Not seen. The Simulator can't show it |
| What does it cost in memory? | Under half a megabyte more than the iPhone's own font, for files from 0.3 to 67 MB | Measured in a small program on the Simulator, not in a widget or on an iPhone |
| What if the file is gone or broken? | The words show in the iPhone's font, and the Builder says why | iOS's part measured, ours to build |

</div>


## 1. Rights

This section says what our product should do. It is my reading of public pages, not legal advice.

**Having a font on a computer isn't always a right to copy it to a phone.** Microsoft says so of the fonts that come with Windows: they may not be copied to other computers ([font FAQ](https://learn.microsoft.com/en-us/typography/fonts/font-faq), read December 26). **Many free fonts go the other way.** Under the SIL Open Font License a person may use a font, keep it and pass it on, as long as its copyright line and license go with it ([OFL FAQ](https://openfontlicense.org/ofl-faq/), questions 1.7 and 1.15, read December 26). PyWidget can't tell which license a person holds, so it should ask for care and then not hand the file to anyone else.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. Rights, scrolls sideways" style="--tw:624px" markdown="1">

| What the person does | What PyWidget does |
|---|---|
| Adds a font for their own widget | Allows a .ttf or .otf file of 4 MB or less that iOS can read. Shows one reminder, the first time |
| Backs up all their projects | Puts the font in. It is their own copy, for themselves. Today a backup leaves fonts out |
| Exports a project to send to someone | Leaves the font out and names it. This is what an export does today with any file it doesn't know |
| Opens a project whose font was left out | Shows the words in the iPhone's font, and names the font to add |
| Shares a widget to the Community Gallery | Leaves the font out. Already decided: an item carries no fonts ([community-gallery.md](community-gallery.html)) |

</div>


**A font file carries a mark about this, and it doesn't settle it.** The mark (`fsType`) says whether the maker allows the font inside other files: 0 is yes, 2 is not without permission ([OpenType's OS/2 page](https://learn.microsoft.com/en-us/typography/opentype/spec/os2), read December 26). It speaks about putting a font in a document, not about one person's use of it. Since we never send the font on, the first version needn't read it. An earlier note would have let an export carry a font after the person ticked that they have the right. I leave that out for now: it needs a 0 in the file, that tick, and a place for the font's license, all for something nobody has asked for.

**The words.** DRAFT, for Maren:

- The first time, under the Add button: "Use a font you're allowed to use. PyWidget leaves it out when you export or share."
- In the export, when a font was left out: "Pacifico isn't included. Whoever opens this project can add their own copy."

## 2. Loading it in a widget

**Can it reach the file? Yes.** Sending a widget to the Home Screen copies every file of its project into the folder the app and its widgets share (`WidgetScriptSave.swift`), so the font is already there. That send has a limit: one file over 4 MB, or more than 32 MB together, and the whole send is refused, so the widget stops updating. The font's own limit keeps clear of it (section 3).

**Where the file lives may change.** On December 25 an Investor asked for Projects to go from the app, with each widget and each Page kept on its own and no folder of shared files (#503)); nothing of that is built until an Investor answers. The font would then live with the widget or the Page that uses it.

**There are two ways to use it.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. Loading it in a widget, scrolls sideways" style="--tw:895px" markdown="1">

| | A. Register the file, then ask for the font by name | B. Make the font straight from the file |
|---|---|---|
| Apple's call | [CTFontManagerRegisterFontsForURL](https://developer.apple.com/documentation/coretext/ctfontmanagerregisterfontsforurl(_:_:_:)), then SwiftUI's `.custom` | [CTFontManagerCreateFontDescriptorsFromURL](https://developer.apple.com/documentation/coretext/ctfontmanagercreatefontdescriptorsfromurl(_:)), then SwiftUI's [Font from a CTFont](https://developer.apple.com/documentation/swiftui/font/init(_:)) |
| Seen in a widget? | Yes, on the Simulator's Home Screen (T-4286) | Not yet |
| Two different files with one name | The second is refused (error 305), and its words are drawn **in the first file's letters, with no warning** | Each file draws its own letters |
| Lasts | As long as the process, so each new one registers again, also one that only draws a stored widget | As long as the font is held |

</div>


One process draws many widgets, so A can put one project's letters in another's widget. That happens when a person has two versions of a font. **B is the better way, if a widget draws it.** The build tries B first and keeps A as the proven one. With A, each file needs a check that the name it got is its own.

Two details for the build. A font made by B is made at one size (my reading, not tried), so the app must scale it itself for a person's text size. And a file can hold several faces (a test file here held eight), so the design must keep the face's name next to the file's.

**A live time.** iOS keeps a live time going while the widget isn't running ([Apple's page on dates in widgets](https://developer.apple.com/documentation/widgetkit/displaying-dynamic-dates)). Our loops are live timers drawn in a font that comes with PyWidget, and an Investor saw them play on an iPhone ([widget-animation-limits.md](widget-animation-limits.html)). So a timer can run in a font that isn't iOS's. For a font that came from a file in our shared folder **nobody has seen it**. The Simulator's Home Screen doesn't redraw timers, so this needs an iPhone.

## 3. Memory

A widget gets about 30 MB on the iPhone we measured ([ADR-007](adr-007-execution-architecture.html), section 6). I measured what a font adds.

**Measured** on December 26 at 12:07 AM ET, on the iPhone 17e Simulator (iOS 27.0). It was a small program of my own, one fresh process a row, drawing one short text. **It wasn't our widget, and it wasn't an iPhone.** The raw runs and the program are kept. Megabytes added to the process once the words were drawn:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3. Memory, scrolls sideways" data-n="2 3 4" style="--tw:523px" markdown="1">

| Font file | Registered (A) | Straight from the file (B) | Whole file read into memory first |
|---|---|---|---|
| The iPhone's own font, for comparison | 0.6 | 0.6 | 0.6 |
| Pacifico, 0.3 MB | 0.9 | 1.0 | 1.4 |
| Source Serif, 1.2 MB | 0.9 | 0.8 | 2.0 |
| Arial Unicode, 23 MB | 0.8 | 0.7 | **24.0** |
| Songti, 67 MB | 0.6 | 0.7 | **67.5** |

</div>


- **The size of the file hardly matters when iOS opens it by its address.** The font added at most 0.4 MB over the iPhone's own.
- **Never read the file into memory first.** A 23 MB font would then use most of a widget's 30 MB.
- Chinese words in Arial Unicode came out the same: 0.7 MB registered, 24.0 MB read whole.

**Earlier, in a real widget on the Simulator:** 36.9 MB before Pacifico was registered and 34.2 MB after, so its cost was lost in the ordinary movement (T-4286).

**Not known:** the figure inside the widget on an iPhone, and for several fonts at once. My estimate is under 1 MB a font. The build has to measure it.

**A limit on the file: 4 MB.** Memory doesn't ask for one. The rest of the app does, on every path a project's file takes:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 3. Memory, scrolls sideways" data-n="2" style="--tw:699px" markdown="1">

| Path | Its limit for one file today | What a larger font would do |
|---|---|---|
| Sending a widget to the Home Screen (`WidgetScriptSave.swift`) | 4 MB | The whole send is refused, so the widget stops updating |
| Restoring a backup (`ProjectBackup.swift`, `MiniZip.swift`) | 4 MB | The whole backup can't be opened, so none of its projects can be restored |
| History (`ProjectHistory.swift`) | 8 MB | Left out without a word, so going back to an earlier version wouldn't bring it back |

</div>


A font of 4 MB passes all three as they are. The other choice was 10 MB, with three limits raised. I turned it down: the limits guard every file, not only fonts, and a PyWidget from before the change still couldn't open a backup with a larger font in it.

**What 4 MB costs.** Of the 242 .ttf and .otf files in our Mac's font folders, 236 are 4 MB or less (.ttc files, which hold several fonts, not counted). The six larger ones are Apple's own interface font, two Korean fonts, a Chinese one, and Arial Unicode twice. So most fonts for Latin letters fit, and many full Chinese, Japanese and Korean ones won't. If people ask for those, the three limits rise together, for fonts only.

**All of a project's files share 32 MB in a send,** fonts and pictures too. So a font that would take the project past that is refused when it's added, with words, not later at the send. A larger font that someone puts in the folder with the Files app still stops the send, and the message names it, as for any file over 4 MB today.

## 4. When the file is gone, damaged or not a font

Same Simulator, 12:07 PM to 12:10 AM ET. Nothing crashed in any of these.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 4. When the file is gone, damaged or not a font, scrolls sideways" style="--tw:902px" markdown="1">

| The file | What iOS did | What the person should see |
|---|---|---|
| Not a font (text, or a picture named .ttf), empty, or cut short | Refused it: error 104, no faces | Refused when they add it, with words |
| Gone | Refused it: error 101, no faces | The words in the iPhone's font, same size |
| Damaged in the middle | **Took it, and drew damaged letters** | Odd letters. We can't tell these from a strange font; adding the file again mends it |
| Deleted, cut short or replaced after it was loaded | Went on drawing the letters it had | Nothing until iOS starts the widget's process again, then as above |

</div>


So the rule is: **a missing font never makes an error card.** The widget's facts matter more than its typeface. The Builder tells the person, on the layer. A font added again gets a new file name, so a running widget can't go on showing the old one.

DRAFT words, for Maren:

- When a file is refused: "PyWidget can't read this font. Choose a .ttf or .otf file."
- When it's over the limit: "This font is 14 MB. Choose one of 4 MB or less."
- When the project has no room for it: "This project's files would be over 32 MB together. Remove a font or a picture first."
- On the layer: "Pacifico isn't in this project, so this text uses the iPhone's font. Add it again."

## What I didn't check

- Anything on an iPhone. T-4286's phone half is still open too: the Home Screen, StandBy, and after a restart.
- Way B in a widget. I had a trial ready, but the Mac was too busy to start it on the night of December 26, so it never ran.
- The Lock Screen's one-line widget. Our earlier note (builder-dnd) expects it to keep the iPhone's font.
- Fonts another app has installed on the iPhone. That is another way in, and I didn't look at it.

## What we should do

**Build it, in one step: T-13334, on the board.** It comes after T-13198, which gives a layer the list of typefaces iOS already has; "Add a font" is one more row in that list.

- **What a person gets.** They choose a .ttf or .otf file from Files, up to 4 MB. It goes into the project's `assets/fonts/`, under a new name, and the design keeps that name and the face's own. The widget draws in it.
- **First step.** Try way B in a real widget on the Simulator. If the widget doesn't draw it, use way A, and check that the name each file got is its own. Then try that bare widget on the company iPhone, before building the Builder's part, since the iPhone is what nobody has seen.
- **Files.** `catalog.py`, `design.py`, `compiler.py` and `looks/letters.py` in the Builder's Python; `pywidget_ui/__init__.py`; the tree's schema; `BuilderDesignReader.swift`; a new `Shared/OwnFont.swift`, used by `TreePaint.swift` and `TreeLetters.swift`; a new `BuilderFontSection.swift`; `ProjectExtras.swift`, `ProjectTransfer.swift` and `ProjectBackup.swift`, because an export and a backup share their code today and a font goes only in the backup. `WidgetScriptSave.swift`, `MiniZip.swift` and `ProjectHistory.swift` stay as they are. The full paths are on the board line.
- **Done when, in tests.** Two different files with one name each draw their own letters. A missing, a cut and a non-font file fall back and are named. A person's text size still scales the font. An export leaves the font out and says so, and a backup brings it back. A font of exactly 4 MB is added, goes with a send, comes back from a backup, and comes back when a person goes to an earlier version. One byte more is refused when it's added, and so is a font that takes the project past 32 MB.
- **Done when, on the company iPhone.** A widget in an added font on the Home Screen, before and after a restart; a live timer ticking in it; and the widget's memory with a small font and with one close to 4 MB. **If that shows more than 2 MB for a font, or a timer that stops, the build ends there and this page changes.** The 2 MB is my line: twice my estimate, on a budget of 30.
{% endraw %}

</div>
