---
layout: "default"
title: "Three first runs, counted the same way"
section: "documents"
description: "The measure is the walks&#x27; own. A tap is one touch in PyWidget. An iOS touch is one touch, hold or swipe outside it. Typing is in characters, 1 of them for iOS&#x27;s widget search. Start: the first screen after the icon\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/three-first-runs.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/first-ten-minutes/three-first-runs.md</code></span></div><h1>Three first runs, counted the same way</h1><div class="byline"><span>By Wrenna, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, T-12773, 2026-12-24. **None of this is built.** The counts for today come from the two walk files beside this
one, read in the code. The counts for the plans are steps counted on paper and on the drawings. No person has tried any
of them.

**The measure is the walks' own.** A tap is one touch in PyWidget. An iOS touch is one touch, hold or swipe outside it.
Typing is in characters, 1 of them for iOS's widget search. Start: the first screen after the icon. End: a widget on the
Home Screen shows the person's own content.

**Five people.** A date: someone counting to their own event, next month. A city: someone who wants the sky over theirs.
Own words: no code, a sentence of their own. Python: someone who codes. Shared: a `.pywidget` file somebody sent.

## What all three share

These repairs matter more than which first screen wins. Each run below is counted with them in.

1. **A placed widget shows the person's widget by itself.** Today it says "Choose a widget", and five more iOS touches
   follow: hold, Edit Widget, the Widget row, the name, close. That is 14 touches; without them it is 9.
   - *The way we would take: ask iOS.* A widget's list can name a default: "The default value for parameters using this
     provider when no value is provided by the user" (Apple, `defaultResult()`, read 2026-12-24). Apple's own example of
     a configurable widget has one. PyWidget names none (read in the code). The default would be the widget whose placing
     screen was opened last. **Not proved:** that iOS keeps that answer with that one copy when the default changes later,
     and what happens to copies placed before, with nothing chosen. If iOS asks again each time, those copies would all follow
     the newest widget, which is what Maren's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> below forbids; then this way needs her word too.
   - *The way in reserve: our own rule.* PyWidget's code draws the "Choose a widget" card whenever nothing is chosen
     (`ios/Shared/WidgetPlacement.swift:681`). It could draw a remembered widget instead. **Maren ruled against this on
     2026-10-31** (`states/state-spec.md`): one widget would quietly take over every copy with nothing chosen. That reason
     still holds, so this way needs her new ruling and a narrow form: only the widget last placed from its own screen,
     never one a script names.
   - The card stays in both ways, for a widget placed before PyWidget has made anything. In both, the app must remember
     which placing screen was opened last where the widget can read it, and forget it when that project is deleted. The
     location kind names a default only for a widget that uses location.
   - *Built 2026-12-30 (T-14872), the first way, in Debug builds alone until a trial passes.* `WidgetDefault`
     (`ios/Shared/WidgetDefault.swift`) gives the widget last got, saved or opened its steps for, else the newest,
     else none. No code of ours can keep a placed copy as it is if iOS asks again: the widget is never told which copy
     it draws. So release builds leave it off. **The trial, on a phone with a Debug build; open Edit Widget on no copy
     before step 5:**
     1. On the build the phone has before this change, add an Amper widget from iOS's list. It says Choose a widget.
     2. Install a Debug build with this change (no other build has it). In Amper, Get Countdown. Add an Amper widget from iOS's list. It shows Countdown.
     3. Get Dice and add another. It shows Dice, and the first two haven't changed.
     4. In Amper, change something in Countdown and save, then restart the phone and wait a minute.
     5. It passes only if the first copy still says Choose a widget, the second shows Countdown and the third still
        shows Dice. Write down the iOS version. If any copy changed to another widget, set `WidgetDefault.on` to false.
     After a pass: `on` is true in release builds too, and Maren's words for these steps go in ("Tap Done. If it isn't
     {name}, ...", her section 7 of 12-30). Also settle first: a widget the app sends again by itself (a part behind its
     project's files, or one never sent) counts as saved too, so it can take the place of the one the person saved.
     Checked so far: the unit tests of the choice passed on the iPhone 17e Simulator on 12-30. None of them has been
     run against code without the change, the two widget extensions' copy of the rule was built by that run and not
     drawn by it, and the trial above has not been done.
2. **Their own content goes in before placing.** Get opens the person's own copy at once, with name and date, or the city,
   on top, and the picture changes as they type. The first event of their own replaces the made-up ones, so "Concert"
   can't hide it. The fields are never in the Gallery: Evan ruled on 2026-11-30 (8:02 AM ET, #325) that the Gallery is for View
   and Get, and that a widget is set up only once it is yours. My first draft had them there; it would have saved one tap.
3. **One button ends every way: Place It on My iPhone,** the words the Layouts plan already uses. It opens the steps with a
   drawing of each, and PyWidget says when it sees the widget. The app can already read which widgets are placed
   (`ios/App/Layouts/PlacedWidgetRead.swift`), though never where.
4. **Each answer leads where it says.** "Make my own, no code" opens the Builder on a new widget, ready to type. "Write
   Python" opens a small script that is already a widget.
5. **A shared project comes first.** If PyWidget was opened by a file, the question waits for the next opening.
   Make It Mine and its warning stay exactly as they are.

## Run 1. One question, and every answer ends on the Home Screen (recommended)

The sheet of today, over Projects: "What would you like to do first?", three answers and Skip. What changes is what comes after.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Run 1. One question, and every answer ends on the Home Screen (recommended), scrolls sideways" data-n="3" style="--tw:637px" markdown="1">

| Person | The steps | Taps | iOS | Typing |
|---|---|---|---|---|
| A date | Ready-made; Countdown; Get; Name; Date; next month; the day; Place It | 8 | 9 | 10 |
| A city | Ready-made; Sky; Get; the place; the search field; the first result; Place It | 7 | 9 | about 6 |
| Own words | Make my own (the words are ready to type over); Done; Place It | 3 | 9 | about 14 |
| Python | Write Python; the word to change; Run; Place It | 4 | 9 | about 15 |
| Shared | Make It Mine; the warning's Make It Mine; Place It | 3 | 9, after 1 | 1 |

</div>


**What it leaves out.** It never explains layers, Pages, keys, Edit with AI, layouts or the Lock Screen. It asks before
showing anything of PyWidget. It doesn't choose for a person who has no idea, except that Countdown comes first. Somebody
who wants only a script that prints finds a widget in `main.py`; New Project, Script still gives them the plain one.

## Run 2. A widget first, no question

The first screen is one live countdown with its name and date, and Place It on My iPhone. **Something Else**, below it,
opens the three answers of run 1.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Run 2. A widget first, no question, scrolls sideways" data-n="3" style="--tw:628px" markdown="1">

| Person | The steps | Taps | iOS | Typing |
|---|---|---|---|---|
| A date | Name; Date; next month; the day; Place It | 5 | 9 | 10 |
| A city | Something Else, then as run 1 | 8 | 9 | about 6 |
| Own words | Something Else, then as run 1 | 4 | 9 | about 14 |
| Python | Something Else, then as run 1 | 5 | 9 | about 15 |
| Shared | As run 1 | 3 | 9, after 1 | 1 |

</div>


**What it leaves out.** The choice: PyWidget decides that everybody starts with a date. A person who came to write Python
meets a form about an event. It also hides that there are three ways to make a widget behind two words. And to fit the
11-30 ruling, PyWidget must make the person a Countdown copy before they have asked for one.

## Run 3. The Home Screen first

The first screen shows the steps for placing a widget, before the person has one. The placed widget reads "Tap to
choose what this shows". That tap opens PyWidget on the three answers, and what they make goes straight into that widget.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Run 3. The Home Screen first, scrolls sideways" data-n="3" style="--tw:637px" markdown="1">

| Person | The steps in PyWidget | Taps | iOS | Typing |
|---|---|---|---|---|
| A date | Ready-made; Countdown; Get; Name; Date; next month; the day; Use This | 8 | 11 | 10 |
| A city | Ready-made; Sky; Get; the place; the search field; the first result; Use This | 7 | 11 | about 6 |
| Own words | Make my own; Done; Use This | 3 | 11 | about 14 |
| Python | Write Python; the word to change; Run; Use This | 4 | 11 | about 15 |
| Shared | As run 1 | 3 | 9, after 1 | 1 |

</div>


The two more iOS touches are the tap on the widget and going Home again to see it.

**What it leaves out.** A reason to do it. The nine dullest touches come before anything of the person's own is seen. A
coder is sent away from the app before writing a line. Its gain is real, though: the hard part is over once, and
everything after it shows in place. It also needs iOS to change a copy that is already placed with nothing chosen, which is
the opposite of what repair 1 hopes for.

## Side by side


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Side by side, scrolls sideways" style="--tw:1125px" markdown="1">

| | Today | Run 1 | Run 2 | Run 3 |
|---|---|---|---|---|
| A date: taps / iOS | about 13 / 14 | 8 / 9 | **5** / 9 | 8 / 11 |
| A city | 8 / 14 | 7 / 9 | 8 / 9 | 7 / 11 |
| Own words | 8 / 14 (5 with the sentence as the project's name) | 3 / 9 | 4 / 9 | 3 / 11 |
| Python | 3 / 14, and 115 characters by heart | 4 / 9, about 15 characters | 5 / 9 | 4 / 11 |
| Shared | 3 / 14, with no steps shown | 3 / 9 | 3 / 9 | 3 / 9 |
| **All five, touches together** | **105** | **70** | **70** | **78** |
| The same, if iOS doesn't fill the widget (repair 1) | | 95 | 95 | 103 |
| New words: date, city, own, Python, shared | 6, 6, 9, 12, 6 | 4, 4, 4, 10, 4 | 3, 4, 4, 10, 4 | as run 1 |
| Waits: the same five | 4, 4, 4, 5, 4 | 3, 3, 2, 4, 2 | 2, 3, 2, 4, 2 | as run 1 |
| Screens before their first own thing | 1 question | 1 question | none | the steps, then iOS |
| Fits the 11-14 ruling (one question that can be skipped) | yes | **yes** | no | no |

</div>


The touch that opens a shared file is left out of every column. "Today" is the way the screens lead a person; with the trick
for own words, today's total is 102.

**What the counts say.** The repairs save 35 of 105 touches, and 25 of those 35 only if iOS fills the widget. Runs 1 and 2
cost the same 70, so the counts do not decide between them. Three things do, and they are judgement:

- We don't know which of the five people come. Run 1 costs none of them a detour; run 2 bets on one.
- The Investors ruled on 2026-11-14 for one question that can be skipped. Run 1 needs no new ruling.
- Apple's advice is a short, optional start, taught by doing (Human Interface Guidelines, Onboarding, saved
  2026-11-28). All three can meet it. The same page says people "don't need to learn how to use the system or the device",
  which is the case against run 3: it opens with a lesson about iOS.

**What would change my mind.** Run 2 saves a person with a date 3 taps and costs a person with a city, own words or Python 1
each. So, of the newcomers who bring no file, once more than one in four want a date, run 2 costs fewer touches. Five people
asked what they want first would give a hint of that share, not a measurement.

## Looked at and left


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Looked at and left, scrolls sideways" style="--tw:640px" markdown="1">

| Way | Why not |
|---|---|
| No first screen; Projects' own three starts do the work | The same taps as run 1, and nothing covers the page. The closest second, and what remains after Skip. It drops the question the ruling asks for |
| The four-page tour of the older plan (IDE spec 5.6) | Pages are read before anything is made. Two of its ideas live on here: the date on page 3, and the drawn steps on page 4 |
| A checklist on Projects ("1 of 4 done") | One more thing to read and to close, and it asks a person to do things they may not want |
| A finished widget waiting in Projects from the start | Somebody else's content again, which is today's "Concert" stop |
| Asking the AI what to make | Needs PyWidget Pro and the person's own key first, so it can't be anyone's first minutes |
| Steps that follow the person out to the Home Screen (a Live Activity) | A Live Activity shows on the Lock Screen and in the Dynamic Island. Whether it stays readable while the Home Screen is being edited is unknown, and nine touches need no such thing |

</div>
{% endraw %}

</div>
