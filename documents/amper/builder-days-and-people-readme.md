---
layout: "default"
title: "The Builder, second set: naming a day, and an entry for each person"
section: "documents"
description: "Maren, December 27, 2026. These are drawings. Nothing new in them is built. The phones marked &quot;Now&quot; are drawn from the app&#x27;s code as it was that night; they are not screenshots."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-days-and-people-readme.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 67 · Sun Dec 27</span><span><code>pywidget/docs/design/builder-days-and-people/README.md</code></span></div><h1>The Builder, second set: naming a day, and an entry for each person</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, December 27, 2026. **These are drawings. Nothing new in them is built.** The phones marked "Now" are drawn from the app's code as it was that night; they are not screenshots.

The first set (`pywidget/docs/design/builder-one-page/`, issue #664) put the whole Builder on one page and is waiting for an answer. This set draws two of its missing things in full. It counts on the first set: if that one changes, this one does too.

Each picture is there in light and dark (`-light.png`, `-dark.png`), 1440 pixels wide.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:463px" markdown="1">

| Picture | What it shows |
|---|---|
| `1-naming-a-day` | How a dot, a square or a bar comes to stand for one day: now, the first shape, after. How each day looks and what VoiceOver says |
| `2-habits` | Three habits, each with this week's dots |
| `3-streak` | A count of days in a row |
| `4-mood` | A month of a mood, as colored squares |
| `5-an-entry-each` | A shared list where each person has an entry: what the maker chooses, what a person who joins sees, who can see it, and what it can't be |
| `6-vote` | A vote between three films |
| `7-who-brings-what` | Who brings what to a picnic |

</div>


**The idea is one idea.** A List has a menu named Repeats today. It gets a line for each saved value ("Walk, each day") and two for shared entries ("Film Night, each choice" and "Film Night, each person"). There is no new layer and no new page.

## Where each thing goes, and what makes room


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Where each thing goes, and what makes room, scrolls sideways" style="--tw:888px" markdown="1">

| New | Where it goes | What makes room |
|---|---|---|
| Which day a dot is | Repeats, in a List; Data, in a Chart | Nothing leaves the menu; it gets a line for each saved value |
| Which Days, Week Starts | Two rows of a List of days | "Rows at Medium" and "When There Are None" leave that List: seven rows, as the first set's List has. Week Starts shows only for a week or a month |
| One day alone, such as yesterday | A Day row under a Value's Data | Nothing; it shows only when the value remembers its days |
| A streak | "Days in a Row", a fifth ready-made formula beside the four drawn in the first set (none is built) | The New Formula sheet gets one more line |
| A color for each word | This or That offers a line for each word of a button's Next, with a color from the theme already in it | It fills lines and colors that would be chosen by hand |
| A name for a copy | One question after Duplicate | Nothing. Without it the copy would tick the same value |
| An entry each | Two rows in the Shared With People form | The Words or Number switch under each value becomes one row for all |
| Choosing or typing your entry | One line, "My Entry…", in When Tapped | It shows only when the widget has shared data |

</div>


(This or That picks one of two or more looks; Next steps through a button's words.)

A week starts with a letter in each dot. A month or a year starts without letters, because in a month each column is one weekday.

## The taps


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The taps, scrolls sideways" style="--tw:760px" markdown="1">

| Widget | Now | After |
|---|---|---|
| Three habits | 35, and two pieces of Python with Pro | 27 |
| A streak | 42, and two pieces of Python with Pro | 29 |
| A month of a mood | 38, and two pieces of Python with Pro | 29 with the theme's colors, 38 with three of your own |
| A vote | 37, and three pieces of Python with Pro | 35 |
| Who brings what | 29, and three pieces of Python with Pro | 28 |

</div>


A piece of Python counts as 3 taps, however long it is, so "Now" is kinder than it should be. The vote and the picnic take about as many taps after as now; what they lose is the Python. If you choose all three colors yourself, the month of a mood takes as many taps as now, 38, without the Python.

**Who counted.** Maren and Wrenna each counted, on paper, from the app's code and these drawings, and each found steps the other had missed. Take the numbers as near, not exact: nobody has made these widgets with a finger. The rule for counting is at the foot of pictures 2, 3, 4, 6 and 7.

**"The first shape"** in pictures 1 and 5 is what we tried first and dropped. For days, each dot was told its own day: 42 taps for a week and 186 for a month, against 6. For people, each person had a value with their name on it: everyone needs a widget of their own, and nobody can join later.

## What it costs

- The list of data gets longer: one line for each saved value, in a List and in a Chart.
- A value begins to remember on the day you choose "each day". Days before that show a dash, not a miss.
- The iPhone keeps more: a month needs 31 days and a streak needs up to a year. The first set's menu said 30 days, which is a day short for a month like December. That line has to change.
- Each habit is a saved value of its own, because a List's own ticks keep only how many, not which day.
- After Add, shared entries put nothing on the widget by themselves. You add a List and choose them in Repeats.

## What an entry each can't do

- **It isn't a secret vote.** Everyone invited can read every entry.
- **It isn't a lock.** "Only your own" is Amper's rule, not iCloud's. Someone who writes their own Python could change another person's entry.
- **A person who may only look can't choose.** Apple's invitation has that setting; it stops their entry too.
- **It isn't instant.** A change takes seconds or minutes to arrive.
- **The invitation doesn't bring the widget.** The maker sends that with Share.
- **It has never been tried between two iCloud accounts.** Sharing is built into the app, but its iCloud set-up isn't finished: on December 22 its last step (step 15 of issue #487) was still to come, and it waits for our word that it is time. Both come before an entry each is built.
- **200 people at the very most,** since shared data holds up to 200 values and each entry takes one. The Builder's form allows 20 values today, so that has to change too. We have not checked Apple's own limit on people in one share.

## Not drawn

- Shared entries over days, such as a family's habits. It needs both halves built first.
- Changing a day that has passed ("I walked yesterday and forgot to tap").
- A button with more words than the theme has colors.
- What a person sees when they leave a shared list, or are taken out of one.
- iPad and the largest text sizes.

Everything inside the widgets is made up: the names, the films, the picnic, the days. The pictures are drawn by code, with no image model.
{% endraw %}

</div>
