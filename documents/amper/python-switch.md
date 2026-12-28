---
layout: "default"
title: "The Builder with Python hidden: options, a walk-through, and what we recommend"
section: "documents"
description: "Every picture is drawn by python-switch/draw.py, light and dark. Icons stand in for Apple&#x27;s symbols. The widget, its maker and its sites are invented."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/python-switch.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 67 · Sun Dec 27</span><span><code>pywidget/docs/design/python-switch.md</code></span></div><h1>The Builder with Python hidden: options, a walk-through, and what we recommend</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-27, T-14203. Asked for by Evan on #503. The plan is [`ops/plans/python-switch.md`](../company/python-switch.html). Nothing here is built or decided. The draft of the questions for Evan is [python-switch/issue.md](issue.html).

Every picture is drawn by `python-switch/draw.py`, light and dark. Icons stand in for Apple's symbols. The widget, its maker and its sites are invented.

**In one paragraph.** Each piece of Python gets a card in plain words, in a list called Data. Show Python on a card opens that piece of code at once, ready to change, for everyone. One switch in Settings, Python and Scripts, adds the Code screen and shows scripts on Home. It is off for new people. AI's change lands at once with a before and after, except when it would open a new site, use a new permission or a saved key, or when Amper can't tell. Then it asks before the new code runs.

## The example

One small widget, "Oslo Trip", used in every picture. Today is Monday, December 28, 2026.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The example, scrolls sideways" style="--tw:985px" markdown="1">

| Piece | What it does | Settings | Gives | Reaches |
|---|---|---|---|---|
| Weather | The forecast for the place you choose | Place | today's high 2°, tomorrow's high −1°, tonight's low −6°, the sky | weather.example |
| Days to Go | The days until you leave, January 15, 2027 | Leaving On | 18, "days to go" | nothing found |
| Switch Degrees | Celsius to Fahrenheit, and back, when tapped | none | nothing | nothing found |

</div>


"Count weekdays only" makes 18 into 14. "Leave out public holidays too" makes 14 into 13, and needs a new site.

Three people: one who doesn't code, one who does, and one who just got this widget from Nils. What each sees first (dark).

The third person doesn't start in the Builder. Someone else's project opens on its own page in Projects, where Amper shows the code and doesn't run it. The Builder opens after Make It Mine. We add two things to that page: the maker's description of each piece, and the sites read from all of its Python.

## 1. Reaching the code



(dark)

- **A. The code opens at once**, ready to change. The switch stays as it is. The first time only, a small question under the code offers the switch. *Recommended.*
- **B. It offers the switch first** (Evan's pick). Turn On opens the code. Not Now shows no code.
- **C. The code opens to read**, with Edit.

B asks a person to change the whole app to look at nine lines. Someone who says Not Now has code on their phone that they can't see until they turn the switch on. All Python would ask first too. That is the hardest state to explain to App Review. C guards against a slip, but Undo already does that.

## 2. The card, and where it lives



(dark)

- **A. A list called Data**, in the place Code has today, and the same card from any layer that shows one of its values. *Recommended.*
- **B. Inside Setup**, under the settings.
- **C. Only from a layer**, as a sheet. No list.

B is a serious rival, because Place already lives in Setup. But Setup is the page of things to change, and B fills it with how the widget is made. As drawn, B also leaves out Switch Degrees, and would need one more group for it. C has no way in to Python that no layer uses, such as data you just added.

**The order on the card:** the description, and who wrote it. Its settings. Its values right now. What it can reach. Change with AI. Show Python. The description is a person's or AI's words. Everything under it is what Amper read itself, and the card says that Amper can miss something.

A setting on the card and the same setting in Setup are one setting, shown twice. Opening a card opens no site: it shows the last values and when they were read, with a button to read again.

**The list has groups**, because "data" doesn't fit everything in it: Gives Values, Runs When Tapped, and Draws. Under them, This Widget has two rows: Can Reach, for the whole widget, and All Python, which opens every file with the switch on or off.



(dark)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. The card, and where it lives, scrolls sideways" style="--tw:547px" markdown="1">

| State | What the card does |
|---|---|
| No description | Offers Write a Description, and Have AI Write It. In the list, the row says what the code can reach instead |
| An old description | Keeps the words, says the code changed after them, and offers Edit or It's Still Right |
| The code fails | Says the line, and offers Go to Line, Fix with AI and Try Again. The widget keeps its last picture, as today |
| A site fails | Says which site, and offers no code |
| It can't tell the site | Says so. Never "nothing found" |
| Without Pro, or without a key | Everything works but the AI rows, which carry the Pro mark and name the key |
| From someone else | The maker's description, by name. The card starts after Make It Mine. Before that nothing runs, as today, and the page in Projects has the description, the sites and the code to read |
| Runs when tapped | No values. What a tap does, and Try It Here |
| Drawn all in Python | It has no layers, so the list says why, and its one card opens the code |

</div>


## 3. Saying yes to AI's change

Today each change is applied at once. After a request that changed files, the project's widgets are sent the new files and the placed widget is asked for a new picture, before the person has answered anything. The card shows the lines that changed and offers Undo.



(dark)


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3. Saying yes to AI&#x27;s change, scrolls sideways" style="--tw:960px" markdown="1">

| Option | What it changes about today | If you leave without choosing |
|---|---|---|
| **A. As today, with before and after** | Only the card: the widget and its values, before and after | It stays changed. A new site may already have been opened |
| **B. Nothing changes until you say so** | Every change is held, and the widget isn't sent until the answer. It still needs C's question for a new site, before the card can show a new number | Nothing changed. The card waits |
| **C. At once, but a new site asks first.** *Recommended* | A's card with Keep and Undo. A change that would open a new site, use a new permission or a saved key, or that Amper can't read, is held before it runs | It stays changed, or, for a held one, nothing changed |

</div>


Evan asked for Keep or Undo, with a new site named on the same card. That is fine for a wrong number. It isn't enough for a site: Undo can put the code back, but it can't take back a request already sent. So that one question has to come first, and it can't show the new number yet.

B looks safer than it is. To show "With the change: 14", Amper has already run the new code, and that run could have opened the site. So B needs the same question first, and then asks a second time for the change.

The app runs the changed code to get the new values. Claude runs no code today, and that stays.

## 4. The switch



(dark)


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. The switch, scrolls sideways" style="--tw:744px" markdown="1">

| | Off | On |
|---|---|---|
| The Builder's views | Setup, Layers, Data | Setup, Layers, Data, Code. Nothing moves |
| Adding data | Ready-made data, and asking AI | Also New Python function |
| Home | Scripts hidden | Scripts shown |
| Show Python and All Python | Work | Work |
| Your Python | Runs | Runs |

</div>


It takes the place of the approved switch Scripts on Home, in Settings under Advanced. It needs a wider name because it now does more. "Show Python" would be the same words as the card's button, and the button works with the switch off. That is a change to something Evan approved on #657, so it is one of the questions.

## The plan's five tasks, on paper

**This is our own walk-through on drawings. No person outside the company tried it, and it says nothing about what people would find or understand.** The designer of the options counted them.

How it was counted: the Builder is open on Layers with nothing chosen, and the switch is off. A tap is one. Typing something is one. Scrolling is none. The shortest way **through the card** is counted, or through Shows or a setting when no card is needed. "Code word" is a place where the person has to read or write Python. A widget from the Gallery or from someone else is counted from after Make It Mine.

### Where the cards live


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Where the cards live, scrolls sideways" data-n="5" style="--tw:920px" markdown="1">

| Task | A. Data, and from a layer | B. In Setup | C. Only from a layer | Code words |
|---|---|---|---|---|
| 1. Tomorrow's high, when Weather gives it | 3 | 3 | 3 | 0 |
| 1. The same, when it doesn't, with AI | 5 | 6 | 5 | 0 |
| 2. Another place, when Place is a setting | 5 | 5 | 5 | 0 |
| 2. The same, when it's only in the code, with AI | 5 | 6 | 5 | 0 |
| 3. Weekdays only, with AI | 5 | 6 | 5 | 0 |
| 4. What a Gallery widget reads | 2, for the whole widget | 3, one card at a time | 2, one card at a time | 0 |
| 5. Fix one line | 5 | 6 | 5 | 1 |

</div>


**Don't choose by these numbers.** B's extra tap is only the way there: a layer is on the screen already, and Setup is another view. If Setup had a Can Reach row too, task 4 would be 2 there as well. And in every option the three AI rows take 3 without any card, through Edit with AI in the bar: the button › type › send.

**Before Make It Mine**, task 4 takes no taps in the Builder. The project's page in Projects has the answer on it, in every option.

**Without Pro or a key**, the first row of task 1, the first row of task 2 and task 4 are the same. The other three rows with AI can't be done without writing Python.

Task 1 leaves the words "High today" on the widget. They are a layer of their own: 3 more in every option.

### Reaching the code


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Reaching the code, scrolls sideways" data-n="5" style="--tw:820px" markdown="1">

| Task | A. Opens at once | B. Switch first | C. Read, then Edit | Code words |
|---|---|---|---|---|
| 1 to 3, with a setting, a value or AI | doesn't arise | doesn't arise | doesn't arise | 0 |
| 4 | doesn't arise | doesn't arise | doesn't arise | 0 |
| 5 | 5 | 6 the first time, then 5 | 6 | 1 |

</div>


With the switch on, task 5 is also 5 through Code.

### Saying yes, after the request is sent


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Saying yes, after the request is sent, scrolls sideways" data-n="5" style="--tw:813px" markdown="1">

| Task | A. As today | B. Waits | C. New site asks | Code words |
|---|---|---|---|---|
| 1 to 3, with AI | 0 | 1 | 0, Keep is optional | 0 |
| 3, when it needs a new site | 0, and it never asks | 2: the site, then the change | 1 | 0 |
| 4 and 5 | doesn't arise | doesn't arise | doesn't arise | |

</div>


### The steps behind the numbers

- 1, given (3): the high › Shows › Tomorrow's High
- 1, not given, A and C (5): the high › From Weather › Change with AI › type › send
- 1, not given, B (6): view button › Setup › Weather › Change with AI › type › send
- 2, a setting (5): view button › Setup › Place › type › pick the city
- 2, in the code, A and C (5): the high › From Weather › Change with AI › type › send
- 2, in the code, B (6): view button › Setup › Weather › Change with AI › type › send
- 3, A and C (5): the number › From Days to Go › Change with AI › type › send
- 3, B (6): view button › Setup › Days to Go › Change with AI › type › send
- 4, A (2): view button › Data
- 4, B (3): view button › Setup › Weather
- 4, C (2): the high › From Weather
- 5, code at once, from a layer (5): the number › From Days to Go › Show Python › the line › type
- 5, switch first (6): the number › From Days to Go › Show Python › Turn On › the line › type
- 5, read first (6): the number › From Days to Go › Show Python › Edit › the line › type
- 5, cards in Setup (6): view button › Setup › Days to Go › Show Python › the line › type
- 5, switch on (5): view button › Code › days_to_go.py › the line › type
- The words beside the high (3): the words › their text › type

**What it told us.** The taps hardly differ. What differs is what a person is left with: Not Now with no code in sight, a card that only a layer can open, a site opened before anyone was asked. Two things changed in the drawings because of it. Task 4 took a card at a time, so the list got its Can Reach row. Without AI, the card is only as good as its settings and values.

## What we recommend

**1A, 2A, 3C, and one switch.**

- **For someone who doesn't code:** every value has a plain name and shows what it is right now. Tasks 1, 2 and 4 need no code and no AI, as long as the value or setting is there.
- **For someone who codes:** the code is one tap from the card, with no question in the way. With the switch on, Code is where it was, with every file.
- **For App Review:** with the switch off, all the Python in a person's own widgets can still be opened and changed. The switch does hide three things: the Code screen, New Python function, and scripts on Home. Someone else's code opens to read, and to change after Make It Mine, as today. The two rules, in Apple's words (`docs/research/L6-app-review.md`):
  - 2.5.2 lets educational apps download code in limited circumstances, and "Such apps must make the source code provided by the app completely viewable and editable by the user." Show Python and All Python do that with the switch off. In B they do it only once the switch is on.
  - 2.5.19: "Don't include any hidden, dormant, or undocumented features in your app; your app's functionality should be clear to end users and App Review." So the switch says what it does in both states, and the review notes should name it.
  - This can lower the risk. It can't promise a pass. Hiding Python behind a switch doesn't change what the app downloads or runs, and whether Amper counts as an educational app is Apple's to say.

**Should all Python have a plain description?** Every piece that has a card should, yes. Not every file: a helper nobody meets in the Builder needs none. It has to be allowed to be missing, because AI needs Pro and a key. We'd keep it as the note Python programmers already write at the top of a function, so it travels with the code. Pernille should check that before it is planned.

## Where the drawings disagree with the plan, or with Evan's picks

1. **Offering the switch on every card** (Evan's pick). The question comes once, under the open code, and never stands in the way.
2. **A new site beside Keep and Undo** (the plan's step for accepting). Too late: today the widget can run the new code before the person looks. It has to be asked first. Holding every change for a yes doesn't fix it, because showing the new number runs the code.
3. **"Names a new site"** can't be promised. Amper can read some addresses in code and not others. A promise needs a stop while the code runs, which is new work and not in the plan.
4. **Change with AI can't carry the card.** It needs Pro and the person's own key. Settings and values have to do the work, so ready-made data should give more of them. The ready-made Weather gives tomorrow's high only inside a list of days.
5. **"Data" is too narrow** for pieces that run when tapped or draw. We keep the name, since it's the one people will look for, and group the list.
6. **A widget drawn all in Python has no layers.** With Code hidden and no Draws card, it would open to almost nothing.
7. **The approved switch changes its name and grows.** The plan says it's the same switch. To the person reading it, it isn't.
8. **The card isn't the shortest way to AI.** The Edit with AI button in the bar takes 3. What the card adds is that Claude knows which piece you mean.
9. **Someone who just got a widget** never meets the card first. Their page is in Projects, before the Builder, so the description and the sites have to be there too.

## What is there already, and what is new


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: What is there already, and what is new, scrolls sideways" style="--tw:960px" markdown="1">

| Part | Today | New |
|---|---|---|
| Opening one function in the editor, and back | Built | The way in from a card, with the switch off |
| Values with what they are now, "Read at" | Built, in parts | One place that shows all of them |
| A function's settings | Built: the widget's settings it names | Shown on the card. A number written inside the code isn't a setting until someone makes it one |
| Change card, question card, Undo | Built | Before and after, Keep, holding a change before the widget is sent |
| A layer's list of data, with New Python function and Edit Python function | Built | The way to the card in place of Edit, and New only with the switch on |
| What the code can reach | Sites are read for Web data, on a project's page and before Make It Mine. For other Python it's designed (T-13574), not built | The same reading for all Python, on the card, and compared before and after a change |
| Someone else's project: its page, its code to read, Make It Mine | Built | The maker's descriptions on it |
| The switch | Designed for scripts, approved | The wider name, and the Code view |
| Descriptions, and marking them old | None | All of it |
| The Data list and the card | None | All of it |

</div>


## What drawings can't tell

- Whether people understand "Data", "Can Reach" or "Shown In". Only people can.
- Whether someone who doesn't code reads the description at all, or goes straight to the settings.
- How long the before and after takes to appear. The app has to run the code twice.
- How often Amper would have to say it can't tell the site. That needs a count over real widgets. If it's most of them, C asks nearly every time, people stop reading the question, and the stop in point 3 above has to be built first.
- What App Review will say.
- Large text sizes, VoiceOver and iPad aren't drawn. The card needs all three before it is built.
{% endraw %}

</div>
