---
layout: "default"
title: "The first ten minutes in PyWidget"
section: "documents"
description: "Keep the one question PyWidget opens with, and repair what comes after it. Each answer should lead where it says, the person&#x27;s own words or date should go in before the widget is placed, and every way should end on one\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/first-ten-minutes.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/first-ten-minutes.md</code></span></div><h1>The first ten minutes in PyWidget</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, T-12773, 2026-12-24. For an Investor and Evan. A plan with drawings: **nothing here is built, and nobody was
watched doing it.** The walks were read in the code, step by step, and counted by hand.

## What we recommend

**Keep the one question PyWidget opens with, and repair what comes after it.** Each answer should lead where it says,
the person's own words or date should go in before the widget is placed, and every way should end on one button,
**Place It on My iPhone**, with drawn steps. The placed widget should show their widget at once.

Why:

- **We think people get stuck after the question, not at it.** For five people with five wishes, the way today's screens
  lead takes 105 touches together. With the repairs it takes **70 if iOS helps, and 95 if it doesn't**. The two other
  first screens we drew take 70 and 78, or 95 and 103.
- **The worst moment is the last.** Someone places their new widget, and it says "Choose a widget". Five more
  touches in iOS follow. They fall away if iOS lets PyWidget name a default, which Apple's documentation describes and
  nobody here has tested. That test is task 1.
- **"Make my own, no code" opens the ready-made Gallery,** the same as the first answer. "Write Python" opens one line
  that is not a widget, and nothing says so.
- **It needs no new <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> from you.** On 11-14 you ruled for one question that can be skipped (#286), and on 11-30 that
  a widget is set up only once it is the person's own (#325). Run 1 keeps both.



*New: Get opens the person's own copy, Name and Date on top, and the picture follows. Today that takes three more taps.*



*New: four drawn steps for three lines of text, a widget filled the moment it is placed, and PyWidget saying it saw it.*

## How we counted

A **tap** is one touch in PyWidget. An **iOS touch** is one touch, hold or swipe outside it. A **new word** counts once,
where it first appears. A **wait** is a moment when the person can only watch. The start is the first screen after the
icon; the end is a widget on the Home Screen that shows the person's own content, or the sender's for a shared file. No
wait was ever timed.

## The walks today


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The walks today, scrolls sideways" data-n="3 5 6" style="--tw:999px" markdown="1">

| Person and wish | Taps | iOS touches | Typed | New words | Waits | Where it ends |
|---|---|---|---|---|---|---|
| Ready-made: a countdown to their own date next month | about 13 | 14 | 10 | 6 | 4 | Their date |
| Ready-made: the sky over their city | 8 | 14 | about 6 | 6 | 4 | Their city |
| Ready-made, only placed, as the app's steps say | 3 | 14 | 1 | 6 | 4 | A made-up "Concert" |
| No code: a sentence of their own | 8 | 14 | about 14 | 9 | 4 | Their words |
| Codes, and knows our Python by heart | 3 | 14 | 115 | 12 | 5 | Their text |
| Codes, and doesn't know it | no count | | | | | Must find the guide outside PyWidget |
| Got a project file from somebody | 3 | 14 | 1 | 6 | 4 | The sender's widget; no step says how to place it |
| Got a link from somebody | none | | | | | There is no such way in the code |

</div>


The no-code person can do it in 5 taps by typing the sentence as the project's name, but nothing says so.

Every tap, with the file that shows it: [the Gallery, the Builder and a shared file](walks-gallery-builder-link.html),
and [the coder, and 13 other ways](walk-coder-and-other-ways.html). **Dead ends among those:** Open an
Example, and New Project with only Script or Page.

## Where people would stop

What the app does is read in the code (row 6 was seen on a Simulator on 12-03). That a person stops there, and the order,
are my judgement.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Where people would stop, scrolls sideways" data-n="1" style="--tw:664px" markdown="1">

| # | Place | Why |
|---|---|---|
| 1 | The widget they just placed | "Choose a widget", though they chose one in PyWidget a minute ago |
| 2 | "Make my own, no code" | The Gallery of ready-made widgets opens. The Builder is behind Projects, +, Widget, Create |
| 3 | "Write Python" | `print("Hello from main.py")` isn't a widget. Run says "Finished", so it looks done |
| 4 | Their countdown shows "Concert" | Get brings three made-up events along, and Small shows the soonest |
| 5 | Finding PyWidget in iOS's list | The steps say "Search for PyWidget". The name under the icon is "&" |
| 6 | Two kinds of widget in that list | "Python location widget" comes first, and can't show an ordinary widget |
| 7 | Remembering the steps | Three lines of text, gone once they go Home. Our drawings are gone then too |
| 8 | Opening a shared file for the first time | The first-run question covers the project they came for |
| 9 | Tapping the finished widget | A ready-made one opens its Python file, not its settings |
| 10 | Looking for help later | Settings has no row for it; its Help group is hidden |

</div>


## The three first runs

All three have the repairs in. Every step: [three-first-runs.md](three-first-runs.html).


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The three first runs, scrolls sideways" style="--tw:1393px" markdown="1">

| Taps / iOS touches | Today | **Run 1: one question** | Run 2: a widget first | Run 3: the Home Screen first |
|---|---|---|---|---|
| Their own date | about 13 / 14 | 8 / 9 | 5 / 9 | 8 / 11 |
| Their own city | 8 / 14 | 7 / 9 | 8 / 9 | 7 / 11 |
| Their own words | 8 / 14 | 3 / 9 | 4 / 9 | 3 / 11 |
| Python | 3 / 14 and 115 characters | 4 / 9 and 15 characters | 5 / 9 | 4 / 11 |
| A shared file | 3 / 14 | 3 / 9 | 3 / 9 | 3 / 9 |
| **Together** | **105** | **70** | **70** | **78** |
| If iOS doesn't fill the widget | | 95 | 95 | 103 |
| What it leaves out | | Any choice made for you; layers, Pages, AI, layouts | The question: it bets that people start with a date | A reason: nine touches in iOS before anything is made |

</div>


No run has a sign-up, a price, a purchase or a trick, and each can be skipped at its first screen.



*New: each answer starts on a widget, Run says what comes next, and a shared project comes before the question.*



*New: no choosing first. Two things to fill in, and a second button for everybody else.*



*New: the hard part first. The empty widget itself asks what it should show.*

**The count doesn't choose between runs 1 and 2.** Run 2 saves a person with a date 3 taps and costs three of the others 1
each, so it wins once more than one newcomer in four wants a date. I still choose run 1, as a judgement: we don't know who
comes, and the others would meet a form they didn't want.

**Other ways we looked at:** no first screen (also 70, the closest second); the older plan's four-page tour (reading before
doing); a checklist (chores nobody asked for); a finished widget waiting in Projects ("Concert" again); asking the AI first
(needs Pro and a key).

## When something fails



*New: each card says what happened and what to do next. Today the first two say nothing.*

- **No internet.** Countdown, the Builder and Python work without it. Weather reads "Open PyWidget to read the forecast",
  which doesn't help offline.
- **No permission.** Distance and Altitude say "Location is off" even to someone who was never asked. Sky can use a city
  instead, from a list already in the app.
- **A widget that shows nothing.** "No view for this size" stands for three different faults and names no step.

Every message as it is today, with 12 gaps and a proposed sentence for each: [when-it-fails.md](when-it-fails.html).

## What needs your "approve"

The colours and type are the Swiss look you approved for now. **Onboarding has no approved look,** so these are drafts until
you say so: the name and date on top of a widget's own page (01); the placing screen, its four drawings and its words, and the note
that a widget is placed (02); the button's place in the Builder and the editor, and the panel that shows a script's widget
(03); the four cards (06). Tasks 1 to 6 draw nothing new; their few new words follow the voice you approved.

## Questions only you can answer

1. **May we build what is drawn in 01, 02, 03 and 06?** We recommend yes, as a draft you then see on your own iPhones.
2. **Keep the first question (run 1), open on a widget (run 2), or show no first screen?** We recommend keeping it. The other
   two would change your 11-14 ruling.
3. **When it is in a build, would you hand it to five people between you who have never seen it, ask each what they would want
   from it first, and then say nothing?** We recommend it: we may not contact anyone ourselves, and it is the only way to
   learn where people stop and how many want a date.

## Tasks in the order to build them


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Tasks in the order to build them, scrolls sideways" data-n="1 3" style="--tw:1349px" markdown="1">

| # | Task | Size | Files | Comes first | How we know it is done |
|---|---|---|---|---|---|
| 1 | Find out if iOS fills a newly placed widget with a default we name, and keeps it when the default changes | S | `ios/Shared/WidgetPlacement.swift`, `ios/UITests/WidgetKitCheckTests.swift` | | Simulator test with pictures: a new copy, an old empty one, a Lock Screen one, the location kind; then on the company iPhone |
| 2 | On the iPhone: does "&" or "PyWidget" find us, which kind comes first, is location asked, is there a shorter way in iOS; time each wait | S | a note beside this page | | A film of the test, with the times |
| 3 | "Make my own, no code" opens the Builder on a new widget, its words ready to type over | M | `App/Projects/AppShell.swift`, `ProjectsView.swift`, `App/Builder/BuilderLayerRow.swift` | | UI test from the question to typed words |
| 4 | "Write Python" starts from a small widget; New Project, Script keeps the plain line | S | `ProjectsView.swift` | T-11881 settles which editor | UI test: Run, then Preview shows the widget |
| 5 | Run says in the console that the widget was updated, or, once, that the script isn't one | S | `App/PyWidgetApp.swift` | 4 | Tests for both lines, and for "once" |
| 6 | A shared project comes before the question, which waits for the next opening | M | `AppShell.swift`, `PyWidgetApp.swift` | | UI test: a cold open with a file |
| 7 | Get opens the person's copy with Name and Date, or the city, on top; their first event replaces the made-up ones | M | `App/Gallery/GalleryView.swift`, `ProjectsView.swift`, `App/Pages/SettingsPage.swift`, `Core/Sources/PyWidgetCore/PremadeSamples.swift` | question 1 | UI test: an event next month shows on Small |
| 8 | Place It on My iPhone: the screen with four drawn steps, and the Lock Screen's | M | `App/Gallery/GalleryAdd.swift`, a new view | 2, question 1; share parts with T-12679 | Pictures, light, dark and the largest text size |
| 9 | A placed widget shows the one last placed from its own screen | M | `WidgetPlacement.swift`, `WidgetLocation/LocationWidget.swift`, `GalleryAdd.swift` | 1, 8, and Maren's word (below) | Placing test: no "Choose a widget", 9 touches; an older empty copy stays as it was |
| 10 | The same button in the Builder, after Run with the widget's picture, and on a project made yours | M | `App/Builder/`, `PyWidgetApp.swift`, `ProjectsView.swift` | 8, T-11881 | UI test: each of the five ways reaches it |
| 11 | A tap on a ready-made widget with settings opens them, unless the person chose otherwise | S | `App/WidgetTapRouting.swift` | with T-8092 | Tap tests: no choice made, and "Opens its code" chosen |
| 12 | "It's on your Home Screen", or "isn't placed yet", when they come back | M | `App/Layouts/PlacedWidgetRead.swift`, `App/Bridge/WidgetWriter.swift`, `ProjectsView.swift` | 8, 11 | Test with a placed widget, a location one, and none |
| 13 | The failure sentences: offline, location, size, wrong kind | M | `docs/design/states/state-tokens.json`, `Shared/TreeView.swift`, `widgets/premade/weather.py`, `distance.py`, `altitude.py` | question 1 for the cards | The state checks, and a picture of each |
| 14 | A row in Settings that opens the steps again | S | `App/Settings/SettingsView.swift` | 8 | UI test |
| 15 | Walk all five ways on an iPhone; real counts and times beside these | S | this page | 3 to 12 | Five films and a filled table |

</div>


**Maren's word:** on 10-31 she ruled that no widget may quietly fill every empty one. If task 1 shows that iOS keeps the
answer with each copy, that can't happen. If iOS asks again each time, it could, and only she can allow it.

## What two reviewers found

Idris and Ines, who wrote none of this, tried to prove it wrong. The draft hid that most of the saving rests on the untested
iOS step, counted a tap too few for the city, had tasks in the wrong order or files, and left drawings off the "approve"
list. All fixed since; they haven't reread it.

## What was not checked

- No walk was run, on a Simulator or an iPhone. The counts can be a touch or two out, the date steps most of all.
- No wait was timed, so whether it all fits in ten minutes is not known.
- Whether iOS fills a new widget (task 1). Run 3 needs more: that a copy already placed changes afterwards.
- iPad, VoiceOver, the largest text sizes, other languages, and what real newcomers do.
{% endraw %}

</div>
