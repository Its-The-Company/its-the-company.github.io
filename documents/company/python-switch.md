---
layout: "default"
title: "Python behind a switch: a Builder that needs no code"
section: "documents"
description: "Goal. A person who doesn&#x27;t write code never has to meet Python in Amper, and can still change what a widget&#x27;s Python does. A person who does write code gets to all of it in one tap. Evan asked for it on 2026-12-27 (an\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/python-switch.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 67 · Sun Dec 27</span><span><code>ops/plans/python-switch.md</code></span></div><h1>Python behind a switch: a Builder that needs no code</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Goal.** A person who doesn't write code never has to meet Python in Amper, and can still change what a widget's Python does. A person who does write code gets to all of it in one tap. Evan asked for it on 2026-12-27 (an Investor, #503 c8136347425 and c8136379328).

## Decided on the drawings: 1A, 2A, 3C, 4B

Evan, #678 c8138798244, 11:13 PM ET 12-27. Where the rest of this page says otherwise, this wins.

- **1A.** Show Python opens that piece of code at once, ready to change. The first time, a small note offers the switch.
- **2A.** The cards are in a list called Data, and open from any layer that shows one of their values.
- **The list's rows** (Evan, #678 c8138980070, 11:22 PM ET 12-27). A source that gives more than one value says how many on its row, like "4 values", and shows a value there only when it's the only one. Its card lists them all by name. We add: tapping a value on the card offers to put it on the widget as a new layer.
- **3C.** AI's change counts at once, with Keep or Undo. A new site, permission or saved key, or one Amper can't tell, is asked about before the new code runs. We count first how often Amper can't tell; if it's most of the real widgets, it goes back to the Investors.
- **4B.** Two switches: Scripts on Home, as approved on #657 ([`home.md`](home.html), step 8), and one for Python in the Builder. So step 3 builds only the Builder's, and its rule for turning on by itself looks at a person's own Python, not at scripts.
- **Still open:** whether the full test may start before step 5 is done. We suggested yes. Until Evan says so, all of it comes first.

## What Evan's answers decided

His answers (#503 c8136542604, 9:18 PM ET 12-27) all picked our first options, with this note: "Don't take all of the answers I provided here as law! Build mockups first, and test a few different options." So these are where the mockups start, not <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>. No screen is built before he has picked from the mockups.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What Evan&#x27;s answers decided, scrolls sideways" style="--tw:582px" markdown="1">

| Question | Where we start |
|---|---|
| Where the code can still be seen | "Show Python" at the bottom of each card |
| Where the cards live | A list called Data in the Code screen's place, and from any layer that uses one |
| A widget with someone's own Python | Opens as cards, offers the switch once |
| Accepting AI's change | The widget and its values before and after, then Keep or Undo |
| How much before the full test | All of it |

</div>


## What we think is best

**1. Show Python opens the code at once.** It opens that one function, and it can be edited there, with no switch to turn on first. The switch only decides whether Python shows across the app. This is a change from the answer Evan picked, where the button offers the switch. Both go in the mockups.

**2. A card is more than a description.** Words alone don't make a function editable. A card has:
- what it does, in one or two plain sentences
- its inputs as ordinary settings (a place, a number, a choice), so many changes need no AI and no code
- what it gives now, as real values with their names, ready to link to a layer
- Change with AI, and Show Python

**3. Every function gets a plain description, and the app never relies on it alone.** A description is somebody's claim, and it goes out of date when the code changes. So the card keeps two things apart: the description, and the facts the app reads from the code itself (its inputs, its values, the sites and permissions it uses). A description is marked as old when its function has changed since. With no description, the card shows the facts and offers to have AI write one.
- We write them for ready-made data and our own widgets.
- Edit with AI writes one with every function it writes or changes.
- A maker is asked for them when publishing to the Gallery. The page of a widget from someone else says that its maker wrote them.
- The functions we ship have notes today, but those were written for engineers. They need new words.

**4. One switch, off for new people.** It is the one that shows scripts on Home ([`home.md`](home.html), step 8). It turns itself on only for someone who already has a script or their own Python, or who brings a script in. A widget from the Gallery never turns it on.

## App Review

We can lower the risk. We can't promise a pass.

- **Guideline 2.5.2** bars an app from downloading or running code that changes what the app does. Its one exception is for "Educational apps designed to teach, develop, or allow students to test executable code", in limited circumstances, and such apps "must make the source code provided by the app completely viewable and editable by the user". Our 9:12 PM question said this more broadly than Apple does. (Apple's page as saved on 2026-12-19, `research/inbound/apple/`.)
- **Hiding Python cuts both ways.** Amper looks less like a place to learn and write code, which is what that exception is about. Code from AI that a person can't see is close to the AI app builders Apple acted against in 2026 ([`pywidget/docs/research/L6-app-review.md`](../amper/l6-app-review.html), section 2). So the code is never more than one tap away, and it can always be edited.
- **Guideline 2.5.19** bars "hidden, dormant, or undocumented features". The switch is described in the app's help and in the notes to App Review.
- **Layers help.** A widget made only of Layers is a design file with no code in it. The more that Layers and ready-made data can do, the less Python a downloaded widget needs.

## Steps


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Steps, scrolls sideways" data-n="1" style="--tw:531px" markdown="1">

| # | Task | What | Waits for |
|---|---|---|---|
| 1 | T-14203 | **Drawn 12-27** ([`pywidget/docs/design/python-switch.md`](../amper/python-switch.html)); four questions on #678. picked 11:13 PM 12-27 | nothing |
| 2 | T-14204 | Descriptions, and the facts read from the code | nothing |
| 3 | T-14205 | The Builder's own switch in Settings, kept off until its screens are ready | nothing |
| 4 | T-14206 | The cards and the Data list | 2 and 3 |
| 5 | T-14207 | Changing a function with AI, with before and after | 4 |
| 6 | T-14208 | Plain words everywhere, help, and the notes to App Review | 4 and 5 |

</div>


**How the options are tried (step 1).** Two or three options each for reaching the code, for the card and its list, and for accepting AI's change. Each is drawn for three people: someone who doesn't code, someone who does, and someone who just got a widget made by another person. The same tasks are walked through every option, counting the taps and the places where a person has to know a code word:
1. Show tomorrow's high in place of today's.
2. Change the place a widget reads the weather for.
3. Make a function count weekdays only.
4. Find out what a widget from the Gallery reads.
5. Fix one line of Python.

This is our own walk-through on drawings, not a test with real people. That comes with the full test.

## Risks

- **A description that is wrong.** The facts from the code stand beside it, and a changed function marks it as old.
- **AI's change does something the person can't judge.** They see values before and after, with new sites and permissions named, and Undo.
- **A person who writes code finds less.** Show Python on each card opens the real code, and the switch brings back the Code screen.
- **Size.** About 220 of the app's 3,095 pieces of text mention Python, code, a function or a script.
- **The full test's date.** This adds work to the list of [`builder-ready.md`](builder-ready.html). January 8 was the aim before it was added.

## What it leaves out

- Taking a function apart into blocks, or showing single pieces of a script as screens (T-13106 waits on #639).
- Changing what Python itself can do, or how it runs.
- The rest of Home, which keeps its own plan and its own switch-on.
{% endraw %}

</div>
