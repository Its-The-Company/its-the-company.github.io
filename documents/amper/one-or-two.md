---
layout: "default"
title: "One Builder or two, counted on ten Pages"
section: "documents"
description: "T-12769, Wrenna for Maren, 24 December 2026. Evan asked (#628) which causes &quot;the most convenience AND functionality&quot;: the widget&#x27;s Builder, or one of a Page&#x27;s own."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/one-or-two.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 66 · Sat Dec 26</span><span><code>pywidget/docs/design/pages-any/one-or-two.md</code></span></div><h1>One Builder or two, counted on ten Pages</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12769, Wrenna for Maren, 24 December 2026. Evan asked (#628) which causes "the most convenience AND functionality": the widget's Builder, or one of a Page's own.

**This is a count on paper.** Nobody has done these steps on a phone, and most of the screens counted aren't built. Every step is a row in one-or-two.tsv, and one_or_two_count.py adds them up.

**In short**

- **One Builder, but not as drawn.** Making and fixing ten Pages takes 593 actions in the same Builder (A) and 579 in a separate one (B). B leads by 2%, mostly in fixing, and one changed rule turns that round.
- **Our posted leaning (C), as posted, came last: 605.** Its full screen has no settings, so each fix goes out to the Builder and back in.
- **C with two changes (D below) does best: 577.** Its fixing takes the fewest actions, 53 against 61 to 71. I recommend D.
- **D's whole lead over A in actions is one thing:** the Page doesn't start again each time you go back to trying it. A could have that too. What A still couldn't do is show a fault and its setting together on the full-size Page.

## The four ways, as rules

**A. The same Builder, as drawn on 23 December.** The Page at three quarters size, layers under it. **Test** fills the phone. **Stop** throws the test's copy away, and the next Test starts fresh.

**B. A separate Builder.** The Page always at full size. Pieces come from a tray, by a tap (at the end) or a drag (to a place). A small bar over the chosen piece has Set. A switch says Edit or Use. It has its own top line and settings, and no picker to the project's widgets.

**C. One Builder with a full-screen view, as posted.** Making is as in A. A Full screen button opens the whole Page, with a switch: Arrange or Use. Settings stay in the Builder.

**D. C with two changes.**

1. **Test is the way in.** It opens the full screen already in Use, so there is one button and not two.
2. **In Arrange, a tap on a piece opens its usual settings** over the lower half of the Page (beside it on iPad).

## How I counted

- **From** the project's screen **to** a Page that was made, tried once, repaired once and saved.
- **An action** is a tap, a drag or one typed entry. Choosing from a menu is two taps. Scrolls, code and learning are kept apart.
- **Adding a piece** is two taps in every way, and its settings open by themselves. That is how Add works for widgets now (`documents/app/builder-canvas.md`). For B it is a kindness: its drawings don't say.
- **Putting a piece inside a Row or List** costs B a drag in place of one tap.
- **B, C and D keep the test's copy** while you switch, so a game or a typed search is still there. That is my rule for them; it isn't built anywhere.
- **Writing code** is one step, the same in all four, however long it takes.
- **Hidden** means the full-size Page is gone, or the part you must judge is covered, while you work on it. A's smaller picture stays in view, so for A this is a strict reading.
- Pasting a copied layer into a Page is assumed in all four; I found no such command today.

## The result

### iPhone: actions, and in brackets the one repair among them


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: iPhone: actions, and in brackets the one repair among them, scrolls sideways" style="--tw:556px" markdown="1">

| Page | A | B | C | D |
|---|---|---|---|---|
| 1 Packing list | 43 (7) | 40 (6) | 44 (7) | 41 (5) |
| 2 Practice log, two screens | 76 (8) | 75 (6) | 76 (7) | 73 (5) |
| 3 Settings form for a widget | 41 (4) | 41 (5) | 44 (6) | 41 (4) |
| 4 Form with 40 fields | 185 (6) | 185 (7) | 188 (8) | 185 (6) |
| 5 Table of 5,000 rows | 41 (5) | 40 (5) | 43 (6) | 40 (4) |
| 6 Drawing tool | 45 (5) | 44 (5) | 47 (6) | 44 (4) |
| 7 Falling blocks | 51 (9) | 47 (6) | 50 (7) | 47 (5) |
| 8 Bus times | 41 (7) | 38 (5) | 42 (7) | 39 (5) |
| 9 Photo with notes | 39 (6) | 36 (4) | 38 (4) | 37 (4) |
| 10 Shared with a widget | 31 (12) | 33 (12) | 33 (13) | 30 (11) |
| **All ten** | **593 (69)** | **579 (61)** | **605 (71)** | **577 (53)** |

</div>


### What the totals are made of


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What the totals are made of, scrolls sideways" style="--tw:570px" markdown="1">

| iPhone, all ten | A | B | C | D |
|---|---|---|---|---|
| Taps | 456 | 428 | 472 | 444 |
| Drags | 6 | 23 | 5 | 5 |
| Typed entries | 131 | 128 | 128 | 128 |
| "Write code" steps | 8 | 8 | 8 | 8 |
| Scrolls, not in the total | 6 | 3 | 3 | 3 |
| Times the Page is hidden | 19 | 10 | 18 | 10 |
| ...of those, during the repair | 11 | 2 | 10 | 2 |
| New things to learn, once | 0 | 5 | 2 | 1 |
| **Actions with 20 repairs a Page** | **1,904** | **1,738** | **1,954** | **1,584** |

</div>


The last row matters most if people fix far more often than they make, which is likely but not measured.

New things are met on every Page, so they are counted once. **A:** none, as Test and Stop are on a widget too. **D:** the switch. **C:** the switch and a Full screen button. **B:** the switch, the tray, the small bar, layers in a sheet, its own top line and settings. The new pieces and a Page's screens are new in all four.

### iPad: three Pages


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: iPad: three Pages, scrolls sideways" style="--tw:521px" markdown="1">

| Page | A | B | C | D |
|---|---|---|---|---|
| 4 Form with 40 fields | 185 (6) | 184 (6) | 188 (8) | 185 (6) |
| 6 Drawing tool | 45 (5) | 43 (4) | 47 (6) | 44 (4) |
| 10 Shared with a widget | 31 (12) | 32 (11) | 33 (13) | 30 (11) |
| **All three** | **261 (23)** | **259 (21)** | **268 (27)** | **259 (21)** |
| Hidden | 4 | 1 | 4 | 1 |

</div>


B and D tie here: with settings beside the Page, B's small bar isn't needed. The widget's Builder already has two columns on iPad (read in the code); a Page in them isn't drawn yet.

### The repair, step by step

You are using the Page and see something wrong.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The repair, step by step, scrolls sideways" data-n="1" style="--tw:680px" markdown="1">

| | Steps besides the fix itself | Taps |
|---|---|---|
| A | Stop, tap the piece, *fix*, Test, then get back to where you were | 3, and up to 4 more (Page 7: start the game, three moves) |
| B | Edit, tap the piece, Set, *fix*, Use | 4 |
| C | Arrange, tap the piece, leave full screen, *fix*, Full screen, Use | 5 |
| D | Arrange, tap the piece, *fix*, Use | 3 |

</div>


## What each way can't do

- **A** can't show a drawing area, a game or a photo at its true size while you set it. About 570 points of the Page show, at three quarters. It can't keep a game going while you fix its score.
- **B** can't go straight to the widget that shares the Page's functions, unless it gets the project's picker as well. Its sheet hides part of the Page whenever the layers are open: about 440 points are left.
- **C** can't change a setting while the Page fills the screen.
- **D** covers the lower half while a setting is open. On the drawing tool that hides the very edge being fixed, as in B. Its other risk is a mix-up: tapping a button in Arrange and waiting for it to run. The two states must look different.
- **None of them** makes a 40-field form quick. It takes 185 actions in A, B and D, about a third of the whole count. A way to **paste a list of labels and get a field for each** would save more than any choice between these four.
- **None of them** shows the Page and its widget together, so on Page 10 a copied number is corrected twice.

## What each costs

"Large", "medium" and "small" are Idris's words from the 23 December plan. **B's extras beyond that plan, and all of C and D's extras, are my estimates. He should check them.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: What each costs, scrolls sideways" data-n="1" style="--tw:538px" markdown="1">

| | To build | Afterwards |
|---|---|---|
| A | 2 large, 2 medium, 2 small | One set of screens |
| B | At least 4 large, 2 medium, 2 small. That was for a Page mode; a separate top line and settings come on top | Two sets |
| C | A's, and about 1 medium (choosing and moving on the full-size Page) and 1 small (the switch) | One set, one more view |
| D | A's, and about 2 medium (C's one; the settings over the Page) and 1 small. Keeping the copy between switches isn't sized | One set, one more view |

</div>


**Two things exist already, for widgets** (read in the code, not run by me). The Builder has Test and Stop, on a copy of the widget (`BuilderCanvasView.swift`, `BuilderTestCopy.swift`). It also opens one function full screen over itself (`BuilderFunctionScreen`), so the code already knows that pattern. (T-13111, 2026-12-25, took that screen out: a function opens in the Builder's Code. No step counted here used it.)

**What a second Builder would have repeated.** From 1 to 24 December, `git log` lists **303 changes** to the Builder's folder, under **128 task numbers**. That is an upper bound:

- many are parts or review fixes of one change;
- some concern only widgets, such as sizes and sending to the Home Screen;
- a second Builder could share the settings and the saving.

A closer figure: **159 of the 303** touched one of ten files that hold the screen itself (listed below). Those are the ones most likely to be done, and tested, twice.

## How fragile the result is

iPhone, all ten, with one rule changed at a time (repairs in brackets):


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: How fragile the result is, scrolls sideways" style="--tw:626px" markdown="1">

| If… | A | B | C | D |
|---|---|---|---|---|
| as counted | 593 (69) | 579 (61) | 605 (71) | 577 (53) |
| A keeps its test's copy too | **577 (53)** | 579 (61) | 605 (71) | 577 (53) |
| B opens settings on a tap, without Set | 593 (69) | **570 (53)** | 605 (71) | 577 (53) |
| B gets the parts picker | 593 (69) | 577 (61) | 605 (71) | 577 (53) |
| a drag counts as two | 599 (72) | 602 (63) | 610 (73) | 582 (55) |
| nobody keeps the copy | 593 (69) | 595 (77) | 621 (87) | 593 (69) |

</div>


- **The order of A, B and D is fragile.** They are within 16 actions of 593. With B's bar removed, B wins by 7. With A's copy kept, A ties with D.
- **Two things hold in every row.** C as posted is last. And D is never behind on repairs.
- **"Hidden" depends on my strict reading.** If A's three-quarters picture counts as good enough, A's 11 in the repair drop to 1 (Page 10, away at the widget).

So the taps don't settle one Builder or two. What does is the rest: B teaches five new things where D teaches one, costs at least two large pieces more than A, and has to be kept up twice.

## Recommendation

**D: one Builder, where Test fills the phone and has a switch, Arrange or Use.** That is my judgement, resting on the counts. It keeps what B does best, fixing in place at full size.

**In this order**, so each step is useful alone:

1. Test at full size, which A needs anyway.
2. Keep the copy, so going back to trying doesn't start over. That alone is the 16 actions between A and D.
3. Arrange, with settings over the Page.

**What would change my mind**

- *Towards A:* people trying steps 1 and 2 rarely miss Arrange. Then stop there.
- *Towards B:* people make whole Pages in the full screen. Then that view should open first, still in one Builder.
- *Against D:* people tap a button in Arrange and think it is broken.

**A comparison, from general knowledge only.** Tools for making games often let you play in place and change things while playing. Their known trap: changes made during play are lost at Stop. So in D, settings open only in Arrange and always go to the project, never to the test's copy.

## Not checked, and proposed as tasks

1. **Try the repair on paper frames or a prototype** with Pages 4, 6 and 7, timed, A against D. Taps aren't seconds.
2. **Idris sizes D's extras**, and says whether a Page can keep its copy when only a layer changed. A change to the code may have to start it again.
3. **Draw D** on iPhone and iPad: how Arrange looks different, and where its line sits so the Page's own title isn't confused with the Builder's.
4. **Size "paste a list, get the fields".**

<details><summary>Technical detail</summary>

- Changes: `git log --oneline --since=2026-12-01 -- pywidget/ios/App/Builder`, read 24 December, 9:46 AM ET.
- The ten screen files, my choice: `BuilderScreen`, `BuilderCanvasView`, `BuilderStage`, `BuilderStagePages`, `BuilderTopLine`, `BuilderAddPopover`, `BuilderLayerRow`, `BuilderPreviewView`, `BuilderDrop`, `BuilderScriptPart`. They hold 7,003 of the folder's 40,425 lines.
- The point figures (570, 440) are from [pieces-and-builder.md](pieces-and-builder.html), section 4.

</details>
{% endraw %}

</div>
