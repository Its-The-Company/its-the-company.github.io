---
layout: "default"
title: "The panel&#x27;s words: what a tap does, on a Button and a Board"
section: "documents"
description: "The app is called Amper now (T-10504): where a word below says PyWidget, the app says Amper."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/words.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/builder-tap-steps/words.md</code></span></div><h1>The panel's words: what a tap does, on a Button and a Board</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-25. T-9934 (saved-value actions) and T-9996 (steps and If). Final words: copy them from here as they stand. What each part does is in [builder-saved-value-actions.md](builder-saved-value-actions.html) and [builder-tap-steps.md](builder-tap-steps.html); where their words differ from these, section 6 says which wins.

The app is called Amper now (T-10504): where a word below says PyWidget, the app says Amper.

How to read the tables:

- `count`, `word`, `10`, `next_word()` and `votes` are examples: the person's own name or number goes there. Everything else is exact, capitals and full stops included.
- Words a person typed stand in curly quotes in a sentence: Set word to “Blue”. Numbers and saved values' names don't: Set best to count.
- An **item** is a row of a List or a cell of a Board. No sentence says "row" or "cell" for it, but for the Board's heading.
- "Same" under VoiceOver means it reads the words shown.

## 1. The actions

### 1.1 Where they are picked


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1.1 Where they are picked, scrolls sideways" style="--tw:640px" markdown="1">

| Place | Words |
|---|---|
| Heading on a Button | When pressed |
| Heading on a Board | When a cell is tapped |
| A Board with nothing chosen | **Nothing yet**, and under it: Choose what a tap does. |
| The first choice in a Board's sheet, above every group | **Nothing**, with the line: A tap does nothing. Not in Add a Step |
| The button that makes it a list | Add a Step |
| The sheet's title | the heading above for the first action, **Add a Step** for the next ones |
| The sheet's way out | Cancel |

</div>


The sheet's groups, in this order. A group with nothing in it isn't shown, except Your functions.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1.1 Where they are picked, scrolls sideways" style="--tw:888px" markdown="1">

| Group | Its line | In it |
|---|---|---|
| (no heading; only in Add a Step) | | If… |
| Change a saved value | These run in the widget at once. | the seven of 1.2 |
| Show another item | none | Next item, Previous item, Random item |
| Your functions | none | Run next_word(); with none: No functions yet. A tap can run def name(state, args): written at the top of a Python file in this project. |
| Shared data and games | none | Save to shared, Play online, New online game, Check the game, Leave the game, Post score |
| Only as the last step | A tap can end with one of these. It can't go inside an If. | Refresh, Open PyWidget, Open an Address, Run a Shortcut, Copy Words, Type into shared box |

</div>


For a first action, "Only as the last step" reads **Refresh or open**, with no line. Show another item comes with T-11773; until it is built the group is empty, so it isn't shown.

### 1.2 Names, and the line under each


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 1.2 Names, and the line under each, scrolls sideways" style="--tw:711px" markdown="1">

| Name | Line in the sheet | Its icon (SF Symbol) |
|---|---|---|
| If… | Checks a value, then does its steps or skips them. | `arrow.triangle.branch` |
| Add 1 | Adds to a number, or takes away from it. | `plus.circle` |
| On and off | Ticks and unticks, for a checklist or a switch. | `switch.2` |
| Next page | Counts up from 0 and starts again, to turn pages you made. | `arrow.right.circle` |
| Set to | Saves a number, words, a list, the tapped item or the time now. | `arrow.counterclockwise.circle` |
| Add to the end | Puts one more piece at the end, such as a letter. | `text.append` |
| Remove the last | Takes the last piece away. | `delete.left` |
| Clear | Puts saved values back to their start. | `eraser` |
| Next item | Shows the next item of a list. After the last comes the first. | `forward.end` |
| Previous item | Goes back one item in a list. Before the first comes the last. | `backward.end` |
| Random item | Shows another item of a list, picked at random. | `shuffle` |
| Run next_word() | Runs in PyWidget, then refreshes the widget. | today's |
| Save to shared | Changes one value of the shared data. | today's |
| Play online | Finds players through Game Center. | `person.2.fill` |
| New online game | Starts a new game and waits for players. | `person.2.fill` |
| Check the game | Looks for the other players' moves. | `person.2.fill` |
| Leave the game | Leaves the game you're in. | `person.2.fill` |
| Post score | Posts a saved value to a leaderboard. | `trophy.fill` |
| Refresh | Runs your data functions again, then draws the widget. | today's |
| Open PyWidget | none: the name says it | today's |
| Open an Address | Opens a web page or another app. | today's |
| Run a Shortcut | Opens PyWidget, which runs your Shortcut. | `play.square` |
| Copy Words | Opens PyWidget, which copies the words and says so. | today's |
| Type into shared box | Opens PyWidget to type words or a date into the shared data. | `keyboard` |

</div>


- On a Button outside a List, Set to reads: Saves a number, words, a list or the time now.
- On internal TestFlight, a function's line reads: Runs in the widget, then refreshes it. Before iOS 27: Opens PyWidget, runs, then refreshes the widget.
- The icons stand beside a name that says the same, so VoiceOver skips them.

Lines for a choice that can't be picked. It is dimmed, and the line takes the place of its own:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 1.2 Names, and the line under each, scrolls sideways" style="--tw:640px" markdown="1">

| Choice | Line |
|---|---|
| Refresh, beside a function, Save to shared or a game | This tap already refreshes the widget. |
| If…, inside an If | Not inside another If. Use Otherwise, if. |
| All of Only as the last step, inside an If | the group's line stands; no line each |
| Anything but Refresh in Only as the last step, when a step uses the tapped item, an item's own value or your data | Not with a step that uses the tapped item or your data. |
| The other way round, with one of them last: The tapped item, This item's own value, From your data, and each name in the data groups of What to check | Not with a last step that opens PyWidget. |
| In Type into shared box: A date, with Add to it (and Add to it, with A date) | A date can't be added to a number. |
| Anything, when the list is full | This tap has all the steps it can hold. (Duplicate is dimmed in a step's menu too, with no line.) |

</div>


### 1.3 The rows of each action

Rows stand in this order. **Works on** shows only in a List's item or on a Board.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 1.3 The rows of each action, scrolls sideways" style="--tw:449px" markdown="1">

| Action | Rows |
|---|---|
| Add 1 | Saved value · Works on · How much (only in a list of steps) · By · Up to (Down to, when By is under 0) |
| On and off | Saved value · Works on |
| Next page | Saved value · Works on · How many |
| Set to | Saved value · To · the row for that choice · Works on (not for A list or The tapped item) |
| Add to the end | Saved value · Add · Words, for that choice · At most |
| Remove the last | Saved value |
| Clear | Saved values · Works on |

</div>


Then, under their own small heading **For every tap that changes** `count`: Starts at · Starts again each day. With Clear, these two aren't shown.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 1.3 The rows of each action, scrolls sideways" style="--tw:975px" markdown="1">

| Row | Choices or field | Empty field shows | Footer |
|---|---|---|---|
| Saved value | a name, or one from its menu | Choose a saved value | To show it, add a Value and choose `count` under Saved values. |
| Saved values (Clear) | Add a Saved Value, up to eight | Choose a saved value | Each goes back to its start. |
| Works on | This item's own value · One value for all items | | own: Each item keeps its own. · all: Every item changes the same one. |
| How much | A number · A saved value · From your data | | none. A number shows By; the other two show the sheet of frame 04 in its place |
| By | stepper; reads "By 1" | | none |
| Up to | a number | No limit | none |
| Down to | a number | No limit | none |
| How many | stepper; reads "How many: 3" | | Counts 0, 1, 2, then 0 again. (its own numbers; over 4 pages: Counts 0 to 7, then 0 again.) |
| To | A number · Words · A list · The tapped item · The time now · A saved value · From your data | | see below |
| Add | The tapped item · Words · A saved value · From your data | | see below |
| At most | a number | No limit | When it's full, a tap adds nothing. |
| Starts at | by what the action saves: the next table | Nothing | Shown before the first tap. Clear goes back to it. |
| Starts again each day | off, on | | At midnight it goes back to its start. |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 1.3 The rows of each action, scrolls sideways" style="--tw:865px" markdown="1">

| Starts at, for | Field or choices | Footer, where it differs |
|---|---|---|
| Add 1, Next page, Set to a number | a number; shows 0 | |
| Set to words, Add to the end, Remove the last | words | |
| Set to a list | a list, with a comma between the pieces | |
| On and off, one value | Off · On | |
| On and off, an item's own value | a list of names | These items are ticked at first. |
| Set to the tapped item | words | The item chosen at first. |
| Set to the time now | no Starts at row | |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 1.3 The rows of each action, scrolls sideways" style="--tw:868px" markdown="1">

| Choice in To or Add | Its row | Empty field shows | Footer |
|---|---|---|---|
| A number | Number | 0 | none |
| Words, in To | Words | Nothing | none |
| Words, in Add | Words | Words to add | A space counts too. |
| A list | List | Red, green, blue | Put a comma between the pieces. |
| The tapped item | none | | in To: Saves which item was tapped. · in Add: Adds the tapped item's words. |
| The time now | none | | Saves when it was tapped. |
| A saved value · From your data | the sheet of frame 04 | Choose a value | none |

</div>


- The tapped item is offered only in a List's item and on a Board.
- A saved value and From your data are offered only in a list of steps, in To, in Add and in How much.
- Names the Builder fills in: `count`, `done`, `page`, `word`, `pick` (Set to the tapped item), `last` (Set to the time now), then `count_2` and on.

**Tell items apart by** is a row of the List and the Board. Its choices: **Its place** · **Its words** · each field by its name. Its footer: Ticks and values follow this when your data changes. With Its place: Ticks and values stay in their place when your data changes.

The rows of the other actions. "Today's" means the words in the app now, kept as they are.


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 1.3 The rows of each action, scrolls sideways" style="--tw:1152px" markdown="1">

| Action | Row | Choices, or what the empty field shows | Footer |
|---|---|---|---|
| Next item, Previous item | List | the List's name; filled in when there is one | none |
| Random item | List, then Can repeat | off, on | Off, each tap shows a different item. On, any item can come up, the one showing too. |
| Run next_word() | Values It Passes | today's | today's |
| Refresh, Open PyWidget | none | | |
| Open an Address | Address | https://example.com | A web page, or a link to another app. |
| Run a Shortcut | Shortcut name | Good night | Exactly as it's written in Shortcuts. |
| Copy Words | Words to copy | today's | today's |
| | Or the words from; not shown in a list of steps | These words, then your data | In a List, each item copies its own. |
| Save to shared | Shared data, then Value to change | today's | today's |
| | How it changes | Add to it · Add to a list · Add on a new line · Set it to | today's |
| | With | Words or a number | none |
| Type into shared box | Shared data, then Value to change | today's | today's |
| | How it changes | as in Save to shared | today's |
| | Asks for | A date · A line of words | today's |
| Post score | Leaderboard, then Score saved as | today's | today's |
| The online games | Game name, Players, Time for each turn | today's | today's |

</div>


In all of today's sentences, "until then the button does nothing" becomes "until then a tap does nothing".

### 1.4 The words a new Button starts with


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 1.4 The words a new Button starts with, scrolls sideways" style="--tw:726px" markdown="1">

| Action | Button | Action | Button |
|---|---|---|---|
| Add 1 | Add 1; Add 5; Take 1 | Add to the end | Add; “E” gives E |
| On and off | the two Symbols of section 3 | Remove the last | Remove last |
| Next page | Next | Clear | Clear |
| Set to 0 | Reset | Set to the tapped item | Choose |
| Set to 5, “Blue” | Set to 5; Set to Blue | Set to a list; the time now | Set list; Save time |

</div>


Every other action keeps the words it starts with today. A list of steps takes its first step's words. If the first step is an If, the words are "Tap".

### 1.5 Each action as a step

One sentence each, shown in the list and read by VoiceOver.


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 1.5 Each action as a step, scrolls sideways" style="--tw:640px" markdown="1">

| Step | Sentence |
|---|---|
| Add 1 | Add 1 to count · Add 1 to count, up to 10 · Take 1 from count, down to 0 · Add round to total |
| On and off | Turn sound on or off |
| Next page | Next page of 3 |
| Set to | Set count to 0 · Set word to “Blue” · Set colours to a list of 3 · Set pick to the tapped item · Set last to the time now · Set best to count · Set word to nothing |
| Add to the end | Add “E” to the end of word · Add a space to the end of word · Add the tapped item to the end of word · Add word to the end of words, at most 5 |
| Remove the last | Remove the last of word |
| Clear | Clear count · Clear count and best · Clear count, best and 3 more |
| This item's own value | the same, then "for the tapped item": Turn done on or off for the tapped item |
| Function | Run next_word() |
| Save to shared | Add 1 to votes in shared data · Set votes to 0 in shared data · Add “Eggs” to the list votes in shared data · Add “Eggs” on a new line to votes in shared data |
| Next item, Previous item, Random item, games, Post score, Refresh, Open PyWidget | the name alone |
| Open an Address | Open example.com |
| Run a Shortcut | Run the Shortcut “Good night” |
| Copy Words | Copy “Gate code 4471#” |
| Type into shared box | Type into shared box |

</div>


A sentence wraps and is never cut. Typed words over 40 letters end in "…" in the sentence only.

### 1.6 The list and the If


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 1.6 The list and the If, scrolls sideways" style="--tw:640px" markdown="1">

| Part | Words |
|---|---|
| A last step's mark | Always last |
| A function's mark, and no other step's | Pro |
| Button in an open step | What it does |
| A step's menu | Move Up · Move Down · Duplicate · Delete. Otherwise and a last step have only Delete. |
| A closed If | If count is at least 10 and sound is on: Run next_word() and 1 more. Otherwise, 2 more. It names the first step of the If and counts the rest; all the steps after its first part are counted together |
| While a step is dragged, where it would land | At the top · After step 1 · First in the If · In the If, after step 2a · First in Otherwise, if · In Otherwise, if, after step 2b · First in Otherwise · In Otherwise, after step 2c |
| Buttons in an If | Add a Check · Add a Step · Otherwise, if · Otherwise |
| Two checks or more | All of these · Any of these. In the sentence: "and" · "or" |
| The sheet for a check | What to check. Search data. Saved values. Then each file's name. Foot: Data is what the widget shows when it's tapped. |
| Under a name in it | How many it holds · This item's own value |
| How (the second menu) | is · is not · is at least · is less than · is on · is off · is empty · is not empty |
| Compare with (the third) | field shows: Number or words. Its menu: Type a number or words · A saved value · From your data |

</div>


"is on", "is off", "is empty" and "is not empty" have no third menu. Search with no match: No match. Try other words.

How a check reads in the sentence:


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: 1.6 The list and the If, scrolls sideways" style="--tw:482px" markdown="1">

| Checked | Sentence |
|---|---|
| A number | count is less than 10 · count is not goal |
| On or off | sound is off |
| Words | word is “CAT” · word is empty |
| How many it holds | number of words is at least 3 |
| This item's own value | done for the tapped item is on |

</div>


A saved value that holds pieces is compared as one word: C, A, T is “CAT”. There is nothing to choose for it.

The line under the list. When more than one row fits, the lowest one here wins. One action with no list shows no line.


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: 1.6 The list and the If, scrolls sideways" style="--tw:575px" markdown="1">

| The list holds | Line |
|---|---|
| Only saved values and Ifs | Runs in the widget at once. If a step fails, every saved value stays as it was. |
| A function, shared data or a game | Runs in PyWidget, then refreshes the widget. If a step fails, every saved value stays as it was. |
| The same, before iOS 27 | Opens PyWidget, does the steps, then refreshes the widget. If a step fails, every saved value stays as it was. |
| The same, internal TestFlight | Runs in the widget, then refreshes it. If a step fails, every saved value stays as it was. |
| Refresh, last | Runs in PyWidget. If a step before Refresh fails, every saved value stays as it was. |
| Something that opens, last | Opens PyWidget, does the steps, then opens the address. If a step before that fails, nothing is saved or opened. |

</div>


For the last one, "opens the address" becomes: runs the Shortcut · copies the words · opens the shared box. For Open PyWidget: Opens PyWidget and does the steps. If a step fails, nothing is saved.

After adding a function, shared data or a game took Refresh out, this stands above that line until the next change: Refresh removed. This tap already refreshes the widget.

### 1.7 Empty, unfinished and wrong

Under the row it is about, with the warning triangle. A step's sentence shows "…" for what is missing: Add 1 to …


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: 1.7 Empty, unfinished and wrong, scrolls sideways" style="--tw:640px" markdown="1">

| When | Sentence |
|---|---|
| No saved value | Choose a saved value |
| Set to or Add from a value, none chosen | Choose a value |
| Add to the end, no words | Type the words to add |
| If with nothing to check | Choose what to check |
| Check with nothing to compare | Type a number or words |
| If, or Otherwise, with no steps | Add a step here |
| Open an Address, empty | Type an address |
| Run a Shortcut, empty | Type the Shortcut's name |
| Copy Words, empty | Type the words to copy |
| Save to shared or Type into shared box, not set | Choose the shared data and its value |
| A game with no name | Type the game's name |
| Post score with no leaderboard | Type the leaderboard's ID |
| How many it holds, of a value no Add to the end adds to | Nothing adds to `word`, so there is nothing to count |
| Function gone from the code | It isn't in this project any more |
| A check's data gone | Your data has no goal any more |
| One unfinished step in a list | 1 step isn't finished. Until it is, a tap does nothing. |
| More | 3 steps aren't finished. Until they are, a tap does nothing. |
| One action, no list | Until this is finished, a tap does nothing. |
| A Button in a List inside a List, or in a Board's cell | A button here shows its face only. A tap does what the board does. (in a List: A tap here does nothing.) |

</div>


Refused as it is typed; the field keeps what it had:


<div class="tbl" role="region" tabindex="0" aria-label="Table 16: 1.7 Empty, unfinished and wrong, scrolls sideways" style="--tw:640px" markdown="1">

| Field | Sentence |
|---|---|
| Saved value's name | A name is small letters, digits and _, up to 32, and starts with a letter. |
| By | Type a whole number from -1,000 to 1,000. |
| Up to, Down to, Starts at, a number in To | Type a whole number from -1,000,000 to 1,000,000. |
| At most | Type a whole number from 1 to 8,192. |
| Words in To, Add or Starts at | Up to 200 letters fit here. |
| A list | This list is too long to save with one tap. Make it shorter. |
| A list of more than 64 pieces | A list can have 64 pieces. |
| Anything that makes one step, or an If's checks, too long | This step is too long to save. Make its words shorter. (an If: Use fewer checks, or shorter words.) |
| A ninth value in Clear | Clear can take eight saved values. |

</div>


Said under the row, with nothing refused:


<div class="tbl" role="region" tabindex="0" aria-label="Table 17: 1.7 Empty, unfinished and wrong, scrolls sideways" style="--tw:767px" markdown="1">

| When | Row | Sentence |
|---|---|---|
| Ticks and numbers on one value | Saved value | Another button uses `done` for ticks. Choose another name, or each tap replaces what the other saved. (or "for numbers") |
| A List and a Board on one value differ | Tell items apart by | Another list or board on `done` uses Its words. Choose the same here, or ticks won't match. |
| A new one took the other's choice | Tell items apart by | Set to match the other one on `done`. |
| Two items with the same words | Tell items apart by | Two items are both “Milk”, so they share one value. |
| An item's name over 60 letters | Tell items apart by | A name here can have 60 letters. Longer ones can't be ticked. |
| More than 500 items | How many it holds | Counts the first 500 of 812 items. |

</div>


### 1.8 Showing it


<div class="tbl" role="region" tabindex="0" aria-label="Table 18: 1.8 Showing it, scrolls sideways" style="--tw:832px" markdown="1">

| Where | Row or choice | Words |
|---|---|---|
| A Value's data menu | heading, in place of "Saved by your functions" | Saved values |
| A Value on a saved value | switches | How many it holds · This item's own value |
| | Between pieces, a field | shows: Nothing. Footer: Such as a comma and a space. |
| | Words after, a field | shows: Such as “ glasses today” |
| | Show the time as | Date · Time · How long ago |
| Show from a saved value | its line | Use the name the button changes. Shown while it holds something, not 0 or off. |
| | switches | How many it holds · This item's own value |
| Progress bar, Gauge | Shows, a choice | From a saved value |
| Add menu | **Keyboard** | Letter keys, with Remove last and Clear, for word games and short notes. |

</div>


### 1.9 When a tap fails

Activity has a title, a line saying which step and why, and what became of the rest.


<div class="tbl" role="region" tabindex="0" aria-label="Table 19: 1.9 When a tap fails, scrolls sideways" style="--tw:412px" markdown="1">

| Title | When |
|---|---|
| Step 2c failed | a step in a list |
| Failed | an action with no list |
| Not saved | the steps worked but couldn't be saved |
| Didn't run | nothing was started |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 20: 1.9 When a tap fails, scrolls sideways" style="--tw:638px" markdown="1">

| What went wrong | Second line |
|---|---|
| The code stopped | Run next_word(): ValueError, line 12 |
| Too slow | Run next_word(): it took too long. A tap has 5 seconds in all. (its own number) |
| The function is gone | Run next_word(): it isn't in this project any more. |
| It sent back something that can't be saved | Run next_word(): what it returned can't be saved. |
| Data a step or check reads didn't come | If count is at least 10: goal didn't come with the tap. Open PyWidget to refresh the widget, then tap again. |
| The tapped item has no name | Turn done on or off for the tapped item: this item has no name, so it can't keep its own value. Choose another field in Tell items apart by. |
| Shared data, a game, Post score | the step's sentence, a colon, then today's reason |
| Refresh, last | Refresh: then the data function's own reason |
| The address | Open example.com: iOS couldn't open it. Check the address. |
| Saved values full | This widget's saved values are full, so the tap was not saved. Clear one, then tap again. |
| What the tap sends is too long | This tap sends too much data, so nothing was done. Check fewer or shorter values. |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 21: 1.9 When a tap fails, scrolls sideways" style="--tw:559px" markdown="1">

| Third line | When |
|---|---|
| Every saved value stayed as it was. | a step failed, or it couldn't be saved |
| The steps before it were saved. | a last step failed |

</div>


PyWidget, if it is open, says all three lines in one notice with the button **Activity**. Any other "Not saved" or "Didn't run" keeps today's sentence (`RunLogExport.swift`). Skipped steps aren't failures and get no line, and nor is adding something that isn't a number: it adds nothing.

### 1.10 Test


<div class="tbl" role="region" tabindex="0" aria-label="Table 22: 1.10 Test, scrolls sideways" style="--tw:568px" markdown="1">

| Place | Words |
|---|---|
| Heading | After your tap |
| A step's mark | Ran · Skipped · Failed · Not reached |
| A check | Yes, count was 10 · No, count was 8 · No, count was 8 and best was 9 |
| A value with nothing in it | No, count was empty |
| An on or off check | Yes, sound was on · No, sound was off |
| A last step that leaves the test | Not in a test |
| An unfinished action | This tap does nothing yet. Stop the test, then finish it. |

</div>


## 2. VoiceOver


<div class="tbl" role="region" tabindex="0" aria-label="Table 23: 2. VoiceOver, scrolls sideways" style="--tw:1129px" markdown="1">

| Control | Label | Value | Actions or hint |
|---|---|---|---|
| The action, one alone | When pressed (Board: When a cell is tapped) | Add 1 | Opens the choices. |
| A choice in the sheet | its name, then its line | "Selected" from iOS | dimmed ones say "Dimmed" from iOS |
| Saved value | Saved value | count | none |
| Its menu | Choose a saved value | none | none |
| Remove a value from Clear | Remove best from Clear | none | none |
| By · How many | the word | 1 · 3 | swipe up or down, iOS's own |
| Up to · Down to · At most | the word | 10, or No limit | none |
| How much · To · Add · Works on · Tell items apart by · How it changes | the word | the choice | Opens the choices. |
| Starts at | Starts at, for every tap that changes count | 0, or Nothing | none |
| Starts again each day | Starts again each day, for every tap that changes count | On, Off | none |
| A step | Step 1 of 2. Add 1 to count. | none | Move Up, Move Down, Duplicate, Delete |
| A step in an If | Step 2a, 1 of 1 in the If. Set count to 0. · Step 2b, 1 of 1 in Otherwise, if. … · Step 2c, 1 of 1 in Otherwise. … | none | the same |
| A closed If | Step 2 of 2. If count is at least 10: Set count to 0. | none | the same |
| An unfinished step | Step 1 of 3. Add 1. Not finished: Choose a saved value. | none | the same |
| A step with a mark | Step 2c, 1 of 1 in Otherwise. Run next_word(). Pro. · Step 3 of 3. Refresh. Always last. | none | the same; a last step has only Delete |
| Handle · menu | Move step 2a · More for step 2 | none | none |
| The check's three menus | What to check · How · Compare with | count · is at least · 10 | Opens the choices. |
| Remove a check | Remove the check on sound | none | none |
| All or any | Checks that must fit | All of these, Any of these | Opens the choices. |
| Otherwise, if · Otherwise buttons | Add Otherwise, if · Add Otherwise | none | none |
| Add a Step, inside an If | Add a Step to the If · Add a Step to Otherwise, if · Add a Step to Otherwise | none | none |
| A tested step | Step 2a. Set count to 0. Skipped. | none | none |
| A tested check | If count is at least 10. No, count was 8. | none | none |
| Activity's line | 9:41 AM. Step 2c failed. Run next_word(): ValueError, line 12. Every saved value stayed as it was. | none | none |

</div>


"…" is never read: an unfinished step says its action's name from 1.2, then what is missing from 1.7.

Said after a change:


<div class="tbl" role="region" tabindex="0" aria-label="Table 24: 2. VoiceOver, scrolls sideways" style="--tw:484px" markdown="1">

| Change | Said |
|---|---|
| Move | Moved. Step 1 of 3. · Into the If. Step 2b, 2 of 2. · Into Otherwise. Step 2c, 1 of 1. · Out of the If. Step 3 of 4. |
| Add, duplicate | Added. Step 3 of 3. |
| Delete | Step 2 deleted. (an If: Step 2 and its steps deleted.) |
| Check added, removed | Check added. · Check removed. |
| Refresh taken out | Refresh removed. This tap already refreshes the widget. |
| A last step replaced | Open PyWidget replaced Refresh. |
| A setting | Saved value changed · Setting changed, as today |

</div>


On the widget:


<div class="tbl" role="region" tabindex="0" aria-label="Table 25: 2. VoiceOver, scrolls sideways" style="--tw:640px" markdown="1">

| Thing | VoiceOver |
|---|---|
| An item with On and off | its words, then On or Off: "Milk, On" |
| A Board's cell, Set to the tapped item, the saved one | its words, then "Selected": "E, row 2, column 3, Selected". The others say nothing more |
| The On and off Button with only Symbols, outside a List | On and off, then On or Off. In a List, the item's words take the label's place |
| Buttons with only an icon | the action's name in 1.2 |

</div>


The two Symbols are never read by themselves.

## 3. The Symbols, the picked look, and contrast

**A new On and off Button:** off is `circle`, on is `checkmark.circle.fill`. Both are 22 pt, regular weight, in the theme's accent, centred in a 44 by 44 pt tap area. The two take the same room, so nothing moves when one replaces the other. The shape tells them apart, so they work without colour.

**A picked or ticked cell of a plain Board:** the ground `picked` (`accent.soft`), a 3 pt ring inside the cell's edge in `ring` (`accent`), and the words over both in the Board's own ink, same size and weight. Ticked and picked look alike. The ring carries the look; the ground alone is too faint (1.2:1).

Worked out by script from the theme's colours: "Paper", the one a new widget starts on. Marks need 3:1, words 4.5:1.


<div class="tbl" role="region" tabindex="0" aria-label="Table 26: 3. The Symbols, the picked look, and contrast, scrolls sideways" style="--tw:967px" markdown="1">

| Pair | Light | Dark | Tinted, on `#0F1014` | Clear, on white 30% over it |
|---|---|---|---|---|
| Symbols on the widget's ground | `#2350B0` on `#FFFFFF` **7.38** | `#9C9C9C` on `#191919` **6.40** | white **19.01** | white **7.14** |
| Ring against a plain cell | 7.38 | 6.40 | 19.01 * | 7.14 * |
| Ring against the picked ground | on `#E4EBF8` 6.16 | on `#2A2A2A` 5.23 | on white 18% 11.19 | 4.55 |
| Words on the picked ground | `#1C1B19` 14.37 | `#F0F0F0` 12.60 | 11.19 | 4.55 |
| Words on a plain cell | 17.21 | 15.43 | **1.00 today**, 19.01 * | **1.00 today**, 7.14 * |

</div>


\* **Needs a change in code.** When iOS tints a widget, a plain cell's ground (`bg.surface`) is drawn as solid white (`TreePaint.swift`, `roleAlpha`), and its words are white too, so they can't be seen. This is from reading the code, not from a picture. The build must draw no ground for a cell whose `light` paint is the default when the widget is tinted or clear; the starred figures are for that. Take a tinted picture of a plain Board first to confirm it.

iOS picks the real tint and the wallpaper shows through clear, so the last two columns are stand-ins for a dark and a middling ground. A person's own colours aren't held to these figures.

## 4. The largest text (body 53 pt, small words 44 pt)

Width for words: iPhone 17e 334 pt, SE 319 pt. In a menu, less its arrows and edges: 270 and 255. The widths are worked out with `draw.py`'s letter table, not measured on a phone.

**What every row does:** the icon goes. The row's name takes the first line, its value the next, at full width. A switch, stepper, Pro or handle goes on a line with the number, or under the name when there is no number. A step's words start under its number, also inside an If. Nothing is cut with "…", so today's one-line value (`BuilderChoiceRow`) must wrap here.


<div class="tbl" role="region" tabindex="0" aria-label="Table 27: 4. The largest text (body 53 pt, small words 44 pt), scrolls sideways" style="--tw:853px" markdown="1">

| Row or choice | iPhone 17e | SE, where it differs |
|---|---|---|
| Add 1 · On and off · Next page · Set to · Clear | one line | |
| Add to the end · Remove the last | Add to the / end · Remove the / last | |
| Saved value · Works on · How many · Starts at · At most · Up to · By | one line | |
| Starts again each day | Starts again / each day | |
| Tell items apart by | Tell items / apart by | |
| How much · Next item · Previous item · Random item · Can repeat | one line | |
| How it changes · Shortcut name · Value to change | How it / changes · Shortcut / name · Value to / change | |
| Words to copy | one line | Words to / copy |
| New online game · Time for each turn | New online / game · Time for each / turn | |
| Change a saved value · Only as the last step | Change a / saved value · Only as the / last step | |
| When a cell is tapped | When a cell / is tapped | |
| Add 1 to count | one line | Add 1 to / count |
| Turn done on or off for the tapped item | Turn done on / or off for the / tapped item | |
| Set count to 0 · Otherwise, if · Add a Check | one line | |
| Run next_word(), as a step | Run / next_word() | |
| In a menu: This item's own value | This item's / own value | |
| One value for all items | One value / for all items | One value / for all / items |
| The tapped item | The tapped / item | The / tapped / item |
| The time now · A saved value · From your data | The time / now · A saved / value · From your / data | |
| is less than | one line | is less / than |
| is not empty · Any of these | is not / empty · Any of / these | |
| next_word(), in a menu | next_ / word() | |

</div>


**Names with no spaces.** `next_word()` is 271 pt wide: it fits a row but not a menu, and a name may have 32 letters or more. When a name alone is wider than its row, let it break after each `_` (a zero-width space there, on the screen only: never in the file, in a copy, or in VoiceOver's label). A part still too wide breaks between letters, with no hyphen. When the name fits, the line breaks at the space before it.

No single word of this page is wider than 259 pt ("Otherwise," in bold), so none breaks inside itself in a row on either phone. Notes at 44 pt: the widest piece is `next_word():`, 237 pt.

## 5. Frames drawn again, 2026-12-25


<div class="tbl" role="region" tabindex="0" aria-label="Table 28: 5. Frames drawn again, 2026-12-25, scrolls sideways" style="--tw:575px" markdown="1">

| Frame | What changed |
|---|---|
| **01-one-action**, light and dark | the shorter footer under Saved value; Starts at and Starts again each day are new |
| **11-add-a-step**, light and dark | the top of the sheet: Next is Next page, Set to a Number is Set to; Add to the end, Remove the last and Clear are new; each has its line |
| **13-add-a-step-end**, light and dark | new: the same sheet scrolled to its end, since it is now longer than the screen |

</div>


The other frames keep their words and their files.

## 6. Where words disagree


<div class="tbl" role="region" tabindex="0" aria-label="Table 29: 6. Where words disagree, scrolls sideways" style="--tw:960px" markdown="1">

| Today, or in the notes | Now | Why |
|---|---|---|
| Next (the app; frame 11) | **Next page** | settled 12-22. The Button still starts as Next, and the file keeps `next` |
| Tell rows apart by | **Tell items apart by** | settled 12-22. The file keeps `row_name` |
| Set to a Number | **Set to**, with A number | it saves five kinds of thing |
| This row's own value · One value for all rows · This row | **This item's own value** · **One value for all items** | a Board has cells, and "items" is already in Tell items apart by |
| How many, on a Value | **How many it holds** | as frame 04; How many is Next page's row |
| "Runs in the widget at once, with no Python: changes a saved value.", under all four | a line each; the group says "These run in the widget at once." | one line for all told nobody which to pick |
| "Show it with a Value set to the widget's saved state, with the same name. Lowercase letters…" | "To show it, add a Value and choose `count` under Saved values."; the rule for names only when a name breaks it | one thought at a time |
| "…until then the button does nothing." · "or _" as a first letter (`BuilderStateLooks`) | a tap does nothing · starts with a letter | a Board has no button; the code wants a letter |
| Opens the app. · Opens the app: a small form… | **Opens PyWidget.** · Opens PyWidget to type… | the approved voice says PyWidget |
| Saved by your functions | **Saved values** | actions save them too; frame 04 |
| Then, with Run a Shortcut and Or open | last steps: **Run a Shortcut**, **Open an Address** | one way to say what comes last. An old file's Then shows as its last step |
| Open PyWidget, does the steps, "then opens the address", for every last step | its own ending for each | a Shortcut isn't an address |
| "Stop the test, then name the saved value it changes." | This tap does nothing yet. Stop the test, then finish it. | the name is filled in now; something else may be missing |
| "…are full, so the tap was not saved." | the same, then: Clear one, then tap again. | says what to do |
| Is at least · Is at most · Has the words (a List's rows) | stay as they are there; an If has the eight of 1.6 | the If has no "at most": use "is less than" |
| Frame 08's "ValueError, line 12" | stays | it is what the code's writer needs to find it |
| A value cut in the middle at large text | wraps | section 4 |
| What it does (a row of Save to shared) | **How it changes** | "What it does" is now the button in an open step |
| In a list's row, each row copies its own. | **In a List, each item copies its own.** | items, as everywhere here |

</div>


In the notes only, and never on the screen: operation, rule, key, state, args, `each`.
{% endraw %}

</div>
