---
layout: "default"
title: "Richer actions for saved values in the Builder (T-11772)"
section: "documents"
description: "In short: a tap in a Builder widget can do more to a saved value without code: type with a board of buttons, tick one row of a list, clear, and start again each day."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-saved-value-actions.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-saved-value-actions.md</code></span></div><h1>Richer actions for saved values in the Builder (T-11772)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-22. The design T-9934 is built from. Asked by an Investor (#503, c7753066470) and an Investor (#503, c7754001792: a keyboard made of buttons must work; and c7755192748). **Built so far (2026-12-27): the rules of sections 3 to 7, in Python (`pywidget_ui/_saved_values.py`) and Swift (`WidgetSavedValues.swift`), joined to nothing: no widget and no screen uses them yet.**

**Status: reviewed, ready to build** (Pernille, section 16), in the order of section 11. "Tried" means run on the Mac with rough copies of these rules, kept outside the repo: the designs in Python, the example rows in Python and in Swift. Nothing here was run in the app, on a Simulator or on a phone.

**In short:** a tap in a Builder widget can do more to a saved value without code: type with a board of buttons, tick one row of a list, clear, and start again each day.

- 37 study designs ran a function behind a tap. 2 already work with today's actions, 9 more work with what this note adds, 6 wait for the three neighbour notes, and 20 stay functions.
- New actions: **Add to the end**, **Remove the last** and **Clear**. "Set to a Number" becomes **Set to**: a number, words, a list, the tapped item, or the time now.
- A saved value can hold one value for each row of a list, start at a number you choose, and start again each day.
- All of it runs in the widget with no Python, as Add 1 does today.

Paths: P is `pywidget/python/`, I is `pywidget/ios/`, T is `pywidget/tests/`. "(new)" marks what doesn't exist yet.

## 1. What a person sees

The words are drafts for Maren. The rows show on a Button and, new, on a Board.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What a person sees, scrolls sideways" style="--tw:769px" markdown="1">

| Action | Its rows | What a tap does |
|---|---|---|
| Add 1 | Saved value, By, Up to | as today |
| On and off | Saved value | as today; on a row's own value it ticks that row |
| Next | Saved value, How many | as today |
| Set to | Saved value, To: A number, Words, A list, The tapped item, The time now | saves that. "A number" is today's Set to a Number |
| **Add to the end** | Saved value, Add: The tapped item or Words, At most | puts one more piece after the others; when full, nothing changes |
| **Remove the last** | Saved value | takes the last piece away, whole |
| **Clear** | Saved values, one to eight | each goes back to its start |

</div>


- **Two rows belong to the saved value**, not to one Button, so every Button and Board on that value shows the same: **Starts at** and **Starts again each day** (section 5).
- **In a List's row or on a Board**, Add 1, On and off, Next, Clear and Set to (but not to the tapped item or a list) get a row **Works on**: "This row's own value" (what a new Button there starts with) or "One value for all rows". The other actions work on one value for all rows. The List and the Board get **Tell rows apart by** (section 4).
- **Nobody has to invent a name.** When an action is chosen and Saved value is empty, the Builder fills it: with the value another Button of that action changes, else with a free name (`count`, `done`, `page`, `word`). On and off outside a row always takes a free one (`done_2`), or two switches would move together. Remove the last and Clear start with the value the widget adds to, if there is one.
- **A checklist takes three steps:** add a List with its data, add a Button to its row, choose On and off. A Button with no face yet gets one at once: an empty circle, and a filled check when the row is ticked (two Symbols that follow This row).
- **A Board of plain words** shows a ticked cell, and the one Set to the tapped item saved, in its `picked` paint and ring, as Chess shows a chosen piece. A Board with pieces in its cells shows what those pieces follow.
- **To show it:** a Value can show **How many**, this row's own value, or a saved time as a date, a time or "3 days ago", with words after it in the same text. "Show from a saved value" gets **This row** and **How many**. A Progress bar and a Gauge can follow a saved value.
- **VoiceOver** reads a row or cell with On and off by its words, then "On" or "Off", as it does a Toggle today (`TreeNodes.swift:479`). Without that, a ticked and an unticked row sound the same.
- T-6857's five ready-made actions are these: add one and take one away (Add 1), next screen (Next), mark done today (On and off, starting again each day), reset (Clear).

## 2. The 37 designs

**The list.** A script walked every `pywidget/docs/research/widget-survey/*/*/design.json` and kept a design when any block, at any depth, has a `set.function` that isn't empty. At `b137c29f06`, where [`general-layers-plan.md`](general-layers-plan.html) counted, that gives 37 of 120, its number. Today it gives 36 of 121: `tally-counter` and `thinking-of-you` lost their function (T-9931) and `todo-note` came later (T-9864). The table has the 37 with their code as it is today, and `todo-note` as an extra row outside the totals. I read each `data.py` whole, helpers included.

**The test.** After a rules tap Python doesn't run, unless a formula reads what the tap changed (T-9946). The widget draws its last tree again with the new saved values, and Python runs only when it is due, never under 15 minutes after its last run (`LaneRerunRule.swift`). So a design works without its function only when everything the tap changes is drawn from the saved value itself; what `read()` works out from it stays old. A design that needs several things is counted once, at the hardest.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. The 37 designs, scrolls sideways" style="--tw:958px" markdown="1">

| Design | Its tap function | What it needs |
|---|---|---|
| **Works with today's actions: 2** | | |
| tools/tally-counter | `reset` | Set to 0; done in T-9931 |
| play/thinking-of-you | `send` | the ready-made Save to shared; done in T-9931 |
| **A new operation: 3** | | |
| play/score-table | `reset`: four scores to 0, the round to 1 | Clear of five values, with starts |
| tools/scoreboard | `new_game`: forgets the scores | Clear of one value (six until 26 December; T-13313 saves the scores by name, under one) |
| tools/<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>-note | `parked_now`: saves the time | Set to the time now, shown as "3 hours ago" |
| **A value for each row: 3** | | |
| tools/packing-list | `tick`: ticks the tapped row | On and off, this row's; How many; the bar |
| time/time-since | `reset`: saves the time for the tapped chore | Set to the time now, this row's |
| time/habit-checkins | `check`: ticks today for the tapped habit | On and off, on a name made of the habit and the day ("Read 2026-12-22"). The data function names today's, and from midnight the next day's: it gives the whole list as a timed value (T-7930) |
| **A fresh start each day: 3** | | |
| time/todo-checklist | `toggle`: ticks the tapped row for today | as packing-list, starting again each day |
| time/todays-three | `mark`: the same, with three rows | the same |
| tools/water-tally | `add_glass`: from 0 on a new day, then one more | Add 1, starting at 0 again each day |
| *time/todo-note, the extra* | `tick`: strikes a line for today | as todays-three |
| **Several steps or an "if" (T-9996): 1** | | |
| play/pocket-pet | `go`, `feed`, `pat` | Set to the tapped item, then "if the leaf is there, eat it". Its hunger is worked out from hours passed, a formula too |
| **A formula (T-9946): 3** | | |
| tools/bill-split | `change`, six Buttons | the Buttons are Add 1 with a start; each share, tip and total is worked out |
| tools/days-since | `did_it`: saves now | Set to the time now; the number of days is worked out |
| time/habit-streak | `done`: adds today | today's tick as in habit-checkins; the run of days is worked out |
| **The next item, or a random one (T-8082): 2** | | |
| tools/decision-picker | `pick_again` | a random item |
| time/journal-prompt | `another` | the next item, starting again each day |
| **Stays a function: 20** | | |
| play/d20-roll | `roll` | a random number, kept in a list of the last 20; no List is drawn from a saved value (builder-next-and-again.md, section 10) |
| play/bloom-grid | `plant` | the moves follow an online match's rules (`pywidget.match`) |
| play/claim-many | `claim` | the same |
| play/fence-lines | `draw_fence`, `quick_match`, `leave` | the same; the last two could be the ready-made online actions |
| play/word-duel | `add_letter`, `clear`, `submit` | `submit` checks a word list, scores it and sends it. The other two could be On and off for this cell (a second tap takes the letter back) and Clear |
| play/letter-<span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">ladder</span> | `pick`, `letter`, `undo`, `new_puzzle` | each step is checked against a word list |
| play/merge-tiles | `up`, `down`, `left`, `right`, `new_game` | slides and joins a grid of tiles |
| play/slide-eight | `slide`, `shuffle` | a tile moves only beside the gap |
| play/pair-match | `flip`, `new_game` | compares two cards and deals them at random |
| play/fog-field | `tap`, `toggle_mode`, `new_game` | one tap opens a whole clear area |
| play/sum-grid | `tap` | the digit is Next, but the marks add up rows and columns against the day's puzzle |
| play/echo-pads | `press`, `replay` | compares the taps with a random order |
| play/quick-tap | `tap` | measures from a random moment to the tap |
| play/trivia-daily | `answer_a`, `answer_b`, `answer_c` | marks an answer against the day's questions |
| time/focus-timer | `start`, `pause`, `skip` | works out an end time from what is left, then changes several values |
| play/shared-list | `tick` | writes a shared box, which saved-value rules never touch |
| play/chore-board | `done` | the same, two fields at once |
| play/signals | `next_signal` | writes a worked-out value to the person's own field in a shared box; a formula never saves (builder-formulas.md, decision 8) |
| play/streak-duel | `checkin` | the same, and a run of days |
| play/pixel-commons | `place`, `next_colour` | writes a public canvas, once a day |

</div>


**Tried.** For nine designs (score-table, scoreboard, packing-list, time-since, habit-checkins, todo-checklist, todays-three, water-tally, todo-note) I ran the design's own function beside these rules over random taps, 500 for time-since and 2,000 for each other one, with days passing where the day matters. What was ticked, counted and saved matched after every tap. parked-note is one saved time and was not run. I also listed every piece of these ten designs that follows data or a saved value, and section 6 can draw each one.

## 3. The operations


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3. The operations, scrolls sideways" style="--tw:960px" markdown="1">

| Python | In tree.json | What it does |
|---|---|---|
| `ui.Op.append(key, value=None, arg=None, most=None)` | `{"op":"append","key","value"` or `"arg","most"}` | puts one more piece, always words, at the end of a list |
| `ui.Op.remove_last(key)` | `{"op":"remove_last","key"}` | takes the last piece away |
| `ui.Op.set_arg(key, arg)` | `{"op":"set_arg","key","arg"}` | saves what the tapped row or cell sent |
| `ui.Op.set_now(key, each=None)` | `{"op":"set_now","key"}` | saves the time of the tap as `2026-12-22T15:04:05-05:00`, the phone's own zone |
| `each="item"` on `toggle`, `add`, `cycle`, `set` (not with a list), `set_now`, `clear` | `"each":"item"` | works on one row's own value: the row the tap names in its arg `item` (section 4) |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3. The operations, scrolls sideways" style="--tw:966px" markdown="1">

| What is saved before the tap | append | remove_last | set_arg, set_now |
|---|---|---|---|
| nothing, null, a number, true, false or an object | starts a list | changes nothing | saves it |
| an empty list, or empty words | one piece | changes nothing | replaces it |
| words | counts them as one piece, then adds | takes them, leaving an empty list | replaces them |
| a full list (`most` pieces, or 32 KiB) | changes nothing | takes the last | replaces it |

</div>


**Exactly,** in both languages:

- **What an operation reads.** The saved value, or its start when nothing is saved (section 5). It writes only its own key, and the next operation in the tap sees what it left: after Clear, Add 1 counts from the start. A saved null is a value: it counts as 0, not as the start.
- **Its args.** `arg` and `each` name one of the tap's args, by the same rule as a saved value's name. When that arg is missing, empty or not words, the operation changes nothing. `set_arg` also takes true, false and a number within 2^53 − 1; a whole number is written whole (2.0 as 2).
- **One row's value** (`each`). `toggle` keeps a list of ticks. Words count as one tick, anything else that isn't a list starts a new one, and unticking takes out every entry of that name. `add`, `cycle`, `set` and `set_now` keep an object by row, and anything else starts a new one. A row with no entry counts from the start when that is a number, else from 0. `clear` takes the row's entry out and may leave `[]` or `{}`.
- **Entries that aren't words** in a list a function wrote are kept, and are never a row's name.
- **The same words** means the same code points. Swift compares the UTF-8 bytes, never with `==`, which calls the two ways of writing "é" equal. One gap, by design: a Swift dictionary holds both ways as one key, so two rows that differ only in that share a number or a time. When a function has saved both, the next tap on any row of that value, another row's too, keeps one of the two numbers or times and loses the other, and which one is chance.
- **The time** is when the tap arrived (`performInWidget(_:arrived:)`), the same for the whole tap and for each time it tries again. Swift writes it with `RunLogExport.iso` and the day with `RunLogExport.day`: an offset with a colon, and the Gregorian calendar whatever the phone's is.

`pywidget_ui` refuses to draw a Button or Board whose action needs an arg it doesn't hold, so no such tap is ever drawn.

**Why these.** The board line asks for the first three. `set_now` came out of the sort: parked-note, time-since, days-since and pocket-pet's `pat` all save the time. `clear` and the list `set` exist in both languages and only need their Builder rows.

**Why a list of pieces, not one longer text.** Remove the last must undo the last tap, which may have added "Qu" or a hand with a skin tone, and the two languages cut a text at different places. With a list neither cuts one.

**Where the tapped item comes from.** Each row's Button and each cell carries its own args in tree.json, 1,024 bytes at most. A tap sends only its place and a hash of the action with those args (`WidgetActionSigning.v`), and `WidgetStateRules.rules(for:)` finds the action again by that hash. Today it drops the args; it must hand them to the rules. So a tap on a row that has changed since it was drawn matches nothing, and nobody can send an item the tree didn't draw. `ui.Board` gives every cell the same `args` today, so it gets `cell_args`, one object for each cell (new). The compiler writes the one arg the action reads: `item`, the row's name, or `words`. The name can't travel as `row`: every cell already sends its place as `cell`, `row` and `column`, and `ui.Board` refuses those three in `args`.

**The closed list.** L5 ([`pywidget/docs/research/L5-interactivity.md`](l5-interactivity.html)) section 15 S2 fixed the operations as `set`, `set_arg`, `toggle`, `add`, `cycle`, `toggle_member` and `clear`, and asks for a dated line for a new one. Proposed line, added in step 1: "`append`, `remove_last` and `set_now` join; `each` on six operations takes the place of `toggle_member`, which could tick a row but not count one." Still no conditions, no sums and no reading of one saved value into another.

**Held equal.** T`fixtures/state-ops-vectors.json` gets the rows of section 15: more `apply` and `bad` rows, which may carry `args`, `now` and `saved`, and two new lists, `seen` (section 5) and `reading` (section 6). `test_state_ops_t6888.py` and `WidgetStateOpsTests.swift` read them all. The rows were written by hand. They and the 49 there today give what each row says in two rough copies, one in Python and one in Swift beside the app's own `WidgetStateOps.swift` (section 16).

## 4. A value for each row

**How it is kept.** Ticks are a list of the ticked rows' names, in the order ticked: `"done": ["Milk", "Eggs"]`. Numbers, words and times are an object by row name: `"last": {"Watered plants": "2026-12-22T15:04:05-05:00"}`. Most of the study's functions keep one of these shapes already, so a function can go on reading the value.

**A row's name.** Python makes it when the widget draws (`row_names`, a helper the compiler writes into the view, new) and it travels in the tree: in the tap's args (`{"item": "Milk"}`), in This row and in How many. Swift never makes one. It is, in this order:

1. the field chosen in Tell rows apart by, when it holds words or a number. For an item that is plain words, any chosen field means the words;
2. in a List, the item's `name`, or the item itself when it is words or a number;
3. its place ("3"). A Board goes from 1 to 3, because a game's cells change their words.

- **On a Board** the row reads Its place (the start), Its words (`text`) or a field. Choosing Set to the tapped item on a Board that still has Its place sets Its words, since saving "3" helps nobody.
- **The same name twice:** a second "Eggs" becomes "Eggs#2", and so on up to a number no row above it has. The helper keeps the last number given for each name, so 2,000 rows alike stay quick.
- **It imports nothing.** The view the compiler writes counts as the person's own code, and `lane.ALLOWED` has neither `unicodedata` nor `hashlib`: importing one would move the widget's runs out of the widget and into the app. So the name keeps its own way of writing "é". Control characters (below U+0020, and U+007F to U+009F) and spaces at the ends come off by plain comparison. A name over 60 letters keeps its first 43, then "~" and a mark made as `row_button` makes one for an item (`blocks/list.py`), at most 16 digits. The "#2" comes after the cut.
- **It reads the data's own items,** before a List adds anything of its own to them.
- **A List and a Board on one value**, say one for each size, must tell rows apart the same way. The Builder gives a new one the other's choice and says so when they differ.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 4. A value for each row, scrolls sideways" style="--tw:519px" markdown="1">

| What happens to the items | The row's value |
|---|---|
| moved or sorted | goes with its row |
| renamed | the row is a new one and starts empty |
| taken out | kept, but not shown or counted; there again if the item comes back |
| two with the same words | each has its own. If those two swap places, their values stay by place |

</div>


**Limits.** A list in a saved value holds at most 32 KiB, counted alike in both languages: its words' bytes in UTF-8, and 3 for each entry. A tick past that pushes out the oldest ones; an added piece past it changes nothing. Without a limit, a list that changes daily, such as headlines read, would fill the 64 KiB a widget's saved values have in all (`WidgetStateFile.scopesLimit`), and past that every tap that saves is refused. 32 KiB is 1,820 ticks like "Read 2026-12-22", over a year of four habits. Numbers and times have no limit of their own: they grow only with rows someone tapped. If they fill the 64 KiB, the tap is refused: the tapped row stays as it was and Activity gets a line, with no mark on the widget (states/state-spec.md s11, "A Button tap that was refused"). That is better than dropping another row's number, which nobody would see go.

**Outside a row**, "This row's own value" works on the one value, and an action that needs the tapped item draws its face with no tap, as a rules Button with no saved value does today. One value used both for ticks and for numbers keeps whichever the last tap wrote; the Builder says so under Saved value.

## 5. Starts at, and starting again each day

Both are declared once, on the saved value: `widget.saved_value('glasses', start=0, each_day=True)` (new) writes `"saved": {"glasses": {"eachDay": true, "start": 0}}` at the top of tree.json. A start is anything but null that `Op.set` takes, checked by that same rule. Python refuses any other, and Swift skips an entry that breaks it.

**Starts at** is what the value is while nothing is saved: what a Value shows, what Add 1 counts from, and where Clear and a new day go back to. Without it a Value shows "--" until the first tap (`compiler.PLACEHOLDER`) and score-table's round would go from "--" to 1. A value the design adds to starts as an empty list by itself (the compiler writes `start=[]`), so a word is blank before its first letter.

- **A rules tap never writes the starts in.** Only the key an operation changes is saved, so a start changed in the Builder shows at once.
- **A row's own value** starts there too: a number is every row's start, a list is the rows ticked at first, words are the row picked at first.
- **A function** gets the starts filled in. What it returns is saved as it is, and one that returns nothing saves no start.
- **With nothing saved at all** (a preview, a widget never tapped) a draw reads the starts too, where today it reads nothing and goes by `held`.

**The day**

- One stamp for the widget, `"_day": "2026-12-22"`, sits beside its saved values, since they all turn at the same midnight. After a tap it is today's when any each-day value is saved, and gone when none is. A widget with no each-day value never touches it. The Builder's keys start with a letter, so `_day` is never one of them, and `saved_value` refuses it. A function sees it like any other key and needn't keep it.
- The day is the calendar day where the phone is now, the first ten letters of the tap's time.
- **Nothing runs at midnight.** An each-day value counts only while the stamp says so. A small rule drops the old ones first, the stamp with them (`fresh`); `seen` is that and then the starts of what is missing. Who applies which:
  1. a rules tap, `fresh` before its operations (`WidgetStateRules.apply`), with `saved` from the tree.json its rules came from. Under Test in the Builder (T-10081) that is the tree on the stage (`BuilderCanvasModel.testRule`), since the test's copy of the widget may hold an older drawing or none;
  2. a draw, the Builder's canvas and a Control's switch, `seen`, all in Swift;
  3. a Python run, `seen`, by its date in the zone `PYWIDGET_ZONE` names (`runner.py:1451`, read as `premade_v1.local_zone` reads it): in `Widget.run_action` for the handler, which gets the run's moment as a new argument, then in `bound.draw_from_sources` for the data function and in `Widget.entry` for the view, by each entry's own date. The document's own `state` stays without the starts, since `WidgetButtonRun` saves the state it finds there.
- **A widget nobody redraws at midnight.** WidgetKit draws an entry ahead of its date (`TreeTimeline.swift:457`), so the draw goes by the entry's own moment, `drawnAt`, never by the clock or by `date` alone: the current entry may be dated yesterday. In a tree with an each-day value the timeline gets one more entry at the next local midnight, a copy of the one in force then, as the age line has today. `AgeLine.nextChange` already finds that instant, also where a day starts at 1:00 AM; where the age line has an entry then, one serves both. Like the age line's, the entry isn't the script's, so it must not delay a timeline that asks again "at the end" (`TreeTimelinePlanner.timeline` skips `ageChange` entries for that; it must skip these).
- **If iOS draws it late,** a tap in between still counts for the new day. A tap on a row that still shows yesterday's tick leaves it ticked, for today.
- **Travel.** A stamp of today or of tomorrow stands. Fly west and the phone's date may go back a day: this morning's ticks stay, and the next tap writes the new place's day. Fly east into the next day and the values start again. A stamp further ahead, from a clock set wrong, doesn't stand. Tomorrow is the next date on the calendar, counted from the year, month and day, never "24 hours later": a day the clocks change has 23 or 25.
- **No stamp is not today.** So a value starts fresh when a person first turns the row on, unless another each-day value was tapped today. `run_action` stamps what a function returns by the same rule as a tap.
- **Two writers.** The app and the widget may save at once. Each save holds `state.lock` and is refused when the file moved since it was read. A rules tap then reads again, up to four times; a function's save that comes second is dropped with its line in Activity. All of it as today.
- **Known gaps.** Words a view writes from `ctx.state` are those of the run: they change at the next run, not at midnight. `Text.state` and `WhenState` change at midnight, and so does a file held as a layer, which is drawn again then. A Control has no timeline, so its switch may show yesterday's state until iOS asks it again; its tap is right. And after a flight west the stamp may outlive the midnight entry by a day, so old ticks can stay on the screen, uncounted, until the widget is next drawn.

## 6. Showing it

One function on each side, `reading` (new), turns a saved value into one plain value, and today's drawing goes on from there. It reads the saved value, or its start when nothing is saved. `Text`'s `state` content and `When` on `state.<key>` get three optional members, one of them at a time (two are refused):


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 6. Showing it, scrolls sideways" style="--tw:561px" markdown="1">

| Member | It reads as |
|---|---|
| `item`: a row's name | ticks or words: true when they hold the name, else missing. An object: that row's entry. A row with no entry, or any other value: the start when that is a number, else missing |
| `count`: true, or a list of names | a list: its entries. Words: 1. An object: its entries that are true, words, or a number but 0. With names, only those. Anything else, empty words too: 0 |
| `join`: words to put between | a list's words put together ("CAT"), its other entries left out. Missing when that is more than 32 KiB (section 7). Anything else as it is |

</div>


- A `state` Text also takes `style` for a saved time (`date`, `time`, `relative`, `offset`, `timer`), and `suffix`, words right after the value in the same text: "3 hours ago", "3 glasses of water today". The same text, because the Lock Screen's one line shows only the first text it is given (`TreeText`). A time is words as `set_now` and `pywidget_ui.iso` write them (`T`, seconds, then `Z` or an offset with a colon; a part of a second may come between), or a number of seconds since 1970. With anything else, or nothing, the fallback stands alone. Swift reads the words with `ISO8601DateFormatter` (`.withInternetDateTime`, then again `.withFractionalSeconds`), not with `Date(_:strategy:)`, which has only ever been given `Z` here: the app runs on iOS 18, and this Mac has no iOS 18 Simulator to try an offset on.
- **A trap:** a saved time in a live style must count in `TreeRules.isLiveText`. Without that, `fixed_size()` on it takes the extension down (T-0867).
- With no member, everything reads as today: a plain list is 0 for "at least" (`state-when.json`), and a plain "show when" shows its piece for an empty list. So the Builder turns How many on by itself when the chosen value is one the design adds to or ticks rows in.
- **How many** of a value the design adds to is all its pieces. For ticks it counts only the rows the data has now: the compiler passes the names of every row, drawn or not, of the List or Board whose taps change that value (of both, when two do). So a ticked item that was taken out never makes it "8 of 7". The "of 7" is a Text from data beside it. At most the first 500 rows (section 7).
- A look that follows a tick is two pieces, one shown when the row is on and one when it isn't, as saved-value looks are today. On a Board of plain words those two are the cell's ground, `picked` and its own (`board_cells`), with the words over them once.
- Bars take `ui.saved(key, item=None, count=None)` (new) as their `value`. With How many of a list's rows, a full bar is all the rows counted; otherwise it is the bar's own `total` or `max`. Last step: only the bars of packing-list and todo-checklist and water-tally's Lock Screen ring need it.
- For VoiceOver the `accessibilityValue` modifier may name a saved value and a row in place of its words, and reads "On" or "Off".
- **With T-9946:** a formula on a saved value is worked out in Python: the tap saves, then the widget runs, so its answer comes with that run (builder-formulas.md, decision 5).

## 7. The <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span>


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 7. The caps, scrolls sideways" style="--tw:847px" markdown="1">

| Cap | Today | Now | Why |
|---|---|---|---|
| Operations in one tap | 8 | stays | the most a design needed is 6, scoreboard's Clear until 26 December (T-13313) |
| One operation | 1,024 bytes | stays | the tapped item isn't in it. It is in the tap's args, which have 1,024 of their own |
| A saved value's name | 32 letters | stays | a row's name is in the value, not in the key |
| A list that Set to writes | 64 pieces | stays | what fits in 1,024 bytes |
| A widget's saved values | 64 KiB | stays | the last word: past it nothing is saved, the widget stays as it was and Activity gets a line. No red mark (state-spec s11); T-12056 makes the next tap open Amper and say why |
| Buttons of one name | 2,048 | stays | rows past it draw with no tap, as a function's do |
| A list in one saved value | none | **32 KiB** | half of the 64, so one full list leaves room for the widget's other values (section 4) |
| A row's name | none | **60 letters** | the tree holds it several times for each row, and a tree has 512 KiB |
| Words in Set to and Add to the end | none | **200 letters** | at 4 bytes each, inside an operation's 1,024 |
| Rows How many counts | none | **500** | their names go in the tree once for each size: 500 of 60 letters, 3 bytes each, in four sizes take 366 KB of its 512 KiB. A design that names no sizes is drawn for eight, which needs T-10029 first |
| Words `join` puts between two pieces | none | **200 letters** | as Set to types |
| The words a join makes | none | **32 KiB** in UTF-8 | what one list may hold, so a list a tap filled fits with up to 3 bytes between its pieces. 8,000 letters with 200 between would be 1.6 MB, and a widget has about 30 MB. It is counted before it is put together. Past it a Text shows its fallback, and a tap with steps fails that step and saves nothing |
| Values a tree says something of (`saved`) | none | **256** | each has 256 bytes of the 64 KiB then. No widget on the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> saves more than 10 under names of their own (2026-12-27). Past it the checks refuse the tree, and one nobody checked declares none |

</div>


Letters are code points, as in every text setting (`design.is_text`). The seven new caps each get a line in `catalog.LIMITS` and in `pywidget/docs/guide/builder-limits.md`, which `test_limits.py` checks (T-8137: no cap without a technical reason).

## 8. Where this ends

- **T-9996 (T-11777's note): a list of steps, and "if".** Also theirs: running a function or a refresh after a rule, and copying one saved value into another. A tap here does one thing; only Clear may name several values. On 12-15 F8 (several steps, with an "if") was recorded as folded into T-9934 (`log/rulings.md`, #503 c7755192748); since 12-16 it has a line of its own, T-9996 (#503 c7770468508). **That split holds.** Two things that seemed to need an "if" don't: Backspace, because Remove the last does nothing on an empty word, and water-tally, because "if it's a new day" is Starts again each day.
- **T-8082 (T-11773's note): the next item of a list whose length changes, and a random one.** Next with a fixed number stays as it is, but the menu calls it **Next page**, and Tell rows apart by is **Tell items apart by**: Maren's names, for whichever is built first. The file keeps `next` and `row_name`. The rest this build should know is in that note's section 14.
- **T-9946 (T-11774's note): anything worked out**, a sum, a run of days, a number of days since.
- An "if" goes against L5 S2 ("No expressions, conditions, loops"), the sentence that lets us tell App Review that the extension runs no code a person wrote. T-11777's note has to change it. T-11774's formulas run in Python, so they don't, and neither does this one.

## 9. The design file, older apps, Edit with AI, the Gallery

    "saved": [{"key": "round", "start": 1}, {"key": "glasses", "start": 0, "each_day": true}]

`saved` (new) is an optional top-level key in both versions of the file, beside `settings`. Each entry has a `key`, and a `start` (a number, words, or a list of words, each within Set to's limits), an `each_day` of true, or both. Anything else, or a key named twice, is `bad_saved` (new). New settings, each at the next free catalog minor when its step is built (43 is taken now):


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 9. The design file, older apps, Edit with AI, the Gallery, scrolls sideways" style="--tw:809px" markdown="1">

| Setting | On | Values |
|---|---|---|
| `action` | Button | also `append`, `remove_last`, `clear` |
| `action`, `key`, `by`, `up_to`, `to` | Board | as a Button's. `action` is `function` when absent, so today's Boards read as they do |
| `next_count` | Board | Next's How many, a Button's `count`. T-9933's grid List (built, not merged) reuses a Board's settings and has a `count` of its own |
| `to_kind` | Button, Board | `number` (when absent), `words`, `list`, `item`, `now`. For `append`, `item` is the tapped item and anything else means `to_words` |
| `to_words` | Button, Board | up to 200 letters, kept as typed: one space is a piece. A list is split at commas, the spaces at a piece's ends come off, and empty pieces are left out; more than 64 is `bad_setting` |
| `most` | Button, Board | 1 to 8,192, the one-letter pieces 32 KiB holds. No most when absent |
| `also` | Button | up to 7 more names for Clear, with spaces or commas between, empty ones left out. More than 7 is `bad_setting`; one that isn't a saved value's name, or comes twice, isn't written |
| `each` | Button, Board, Value, Progress, Gauge | true: this row's own value. On a Button or Board, for the five actions with Works on |
| `row_name` | List, Board | a field's name; on a Board `text` is its words |
| `format` | Value | also `how_many`, offered only with `from` at `state` (from data it reads as `text`). With `from` at `state`, today's date formats work too |
| `suffix` | Value | today's setting; with `from` at `state` it follows any format |
| `between` | Value | words between the pieces, none when absent |
| `from` | Progress, Gauge | as a Value's |
| `how_many` | Progress, Gauge | true: the bar shows How many |
| `show_each`, `show_count` | every block's looks | true, with `show_from` at `state` |

</div>


- **Where something is missing** the face is drawn alone, with no tap, as today: no saved value chosen, Add to the end with no words typed, a Button in a List inside a List or in a Board's cell. A setting the chosen action doesn't use stays in the file and isn't written. A Button with no words of its own shows its action's name.
- **Together with "then open"** (`then_open`, `shortcut`): not for an action that needs the row or the item. Its link carries no args (`StateLinkRoute`). Both readers refuse the pair as `bad_setting`, and the Builder hides those rows.
- **An older app** refuses a new action or setting as `bad_setting` ("The block “Button” has a setting the Builder can't use.") and `saved` as `bad_key`, and leaves the file as it is. Nothing more is built, for [`code-layer.md`](code-layer.html) section 7's reason: no public version exists. A widget and its extension update together, so a new tree never meets old Swift.
- **A design with none of these** compiles to the same bytes as before, but for one case. A rules Button in a List's row draws its face with no tap today (`documents/app/builder-blocks.md:1366`). In step 5 it becomes a real tap, on one value for all rows since an old file has no `each`. No golden has one; `test_list_row_tap.py` holds it to its face and changes.
- **Edit with AI** learns each action and setting in the step that adds it: `test_ai_edit_builder.py` holds `AIEditBuilder.swift`'s text to the catalogue. It is still told never to put code in a design.
- **The Gallery** keeps its rule that a shared Button only refreshes. New Button and Board settings join `drop` in `community.BLOCK_RULES`, so the copy leaves them out. `row_name`, `between`, `how_many`, the two looks, and `each` on a Value or a bar only draw, so they may travel. `saved` is left out of the copy too, so a saved value there shows "--", as today. That is a small new step: `community.py` refuses a top-level key it doesn't know, and `strip` drops only a block's settings. `test_community.py` fails until each is on a list.

## 10. The keyboard, worked through

A word of at most five letters: a Board of 3 rows and 10 columns bound to `letters`, two Buttons and a Value.

    board   {"bind": "letters", "rows": 3, "columns": 10, "action": "append", "key": "word", "to_kind": "item", "most": 5}
    button  {"action": "remove_last", "key": "word", "symbol": "delete.left"}
    button  {"action": "clear", "key": "word"}
    value   {"bind": "word", "from": "state"}

It compiles to these four lines, and a view that draws, once it has read `letters`, the last two:

    widget.saved_value('word', start=[])
    widget.state_action('board_1', ui.Op.append('word', arg='words', most=5))
    widget.state_action('button_1', ui.Op.remove_last('word'))
    widget.state_action('button_2', ui.Op.clear('word'))

    ui.Board('board_1', 3, 10, *cells, cell_args=[{'words': 'Q'}, {'words': 'W'}, …])
    ui.Text.state('word', join='', fallback='--')


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 10. The keyboard, worked through, scrolls sideways" style="--tw:597px" markdown="1">

| Tap | Saved | Shown |
|---|---|---|
| none yet | nothing | blank, the start |
| C, A, T | `["C", "A", "T"]` | CAT |
| Remove the last | `["C", "A"]` | CA |
| S, S, S, S | `["C", "A", "S", "S", "S"]` | CASSS; the fourth S changes nothing |
| Clear | nothing | blank |

</div>


- Add to the end sends the item's **words**, not its name, so two E's on a word-search board both add "E". They are the field chosen in Tell rows apart by, when there is one; else the item itself when it is words or a number, its `text` or its `name`, the first there is. The compiler writes `join` when the design adds to that value.
- A blank cell, or a row with none of those, sends empty words, so a tap there changes nothing. Words are cut at 200 letters with control characters left out: 200 of those would pass a tap's 1,024 bytes, and a tap too long stops the whole widget.
- **One tap in the Add menu:** a new component in P`pywidget_builder/ready.py`, "Keyboard", adds these four layers already joined, with ready-made data for the thirty cells, 26 letters and four blanks. A second one gets a free saved value (`word_2`). A Setup list or a data function can give other keys, and separate Buttons can each add fixed words. The space key of a short to-do entry is one of those: a Button that adds one space.
- **Speed.** A rules tap shows its new value about 0.37 s after the touch in the iOS 27.2 Simulator (`documents/app/widget-buttons.md`, T-8943). A second quick tap isn't lost: its commit reads again (`WidgetStateRules.apply`). Typing at speed on a phone hasn't been measured.
- **Enter** (check the word, or add it to a list and start the next) needs two steps, so it comes with T-9996. Until then it is a function Button that reads `"".join(state["word"])`.

## 11. Build steps


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 11. Build steps, scrolls sideways" data-n="1" style="--tw:814px" markdown="1">

| Step | What | Files | Xcode |
|---|---|---|---|
| 1 | The rules in Python: the operations, `each`, `saved`, `reading`, `cell_args`, the rows of section 15 | P`pywidget_ui/`: `_saved_values.py` (new, so `__init__.py` keeps its size budget), `__init__.py`, `__init__.pyi`, `_state_when.py`, `_validate.py`, `API.md`. `pywidget/docs/design/viewtree.schema.json`. I`App/Runtime/_pywidget_runtime/widget_tree.py`. T`fixtures/state-ops-vectors.json`, T`fixtures/state-when.json`, T`dsl/test_state_ops_t6888.py`, T`builder/test_state_looks.py`. `catalog.LIMITS` and `builder-limits.md`, for each cap in the step that adds it. The dated line in `L5-interactivity.md` | no |
| 2 | The same in Swift, the midnight entry and the Control. **Lands with 1:** both languages read the same rows | I`Shared/`: `WidgetSavedValues.swift` (new), `WidgetStateOps.swift`, `WidgetStateRules.swift`, `WidgetButtonIntent.swift` (the tap's time), `StateLinkRoute.swift` (its `v` needs a line for each operation, added words in base64 as `set`'s value is), `TreeStateWhen.swift`, `TreeView.swift`, `TreeRules.swift`, `ViewTreeSchema.swift`, `TreeTimeline.swift`, `WidgetControl.swift`. I`Widget/PyWidget.swift`. Tests of section 12 | yes |
| 3 | The keyboard in the file and the compiler: Add to the end, Remove the last, Clear and Set to (all but the tapped item), on a Button and a Board; the Keyboard component | P`pywidget_builder/`: `catalog.py`, `design.py`, `compiler.py`, `community.py`, `ready.py`, `checks.py`, `blocks/button.py`, `blocks/board.py`, `blocks/value.py`. I`Core/Sources/PyWidgetCore/BuilderDesignReader.swift` (the same refusals). The text in I`App/AIEdit/AIEditBuilder.swift` | for the reader |
| 4 | Its rows in the app. **The first thing people can use** | I`App/Builder/`: `BuilderRulesActions.swift`, `BuilderPalette.swift`, `BuilderAddComponents.swift`, `BuilderBoard.swift`, `BuilderSavedState.swift`, `BuilderLayerRow.swift` | yes |
| 5 | A value for each row: `row_name`, `each`, Set to the tapped item, How many, This row, dates and the words after them | the files of 3, and `blocks/list.py` | for the reader |
| 6 | Its rows | the files of 4, and `BuilderListBlock.swift`, `BuilderStateLooks.swift`, `BuilderBindings.swift`, `BuilderRowFacts.swift` | yes |
| 7 | Starts at, starts again each day: `saved` in the file, both rows, the canvas | `design.py`, `compiler.py`, `community.py`, `BuilderDesignReader.swift`, `BuilderDocument.swift`, `BuilderRulesActions.swift`, `BuilderSavedState.swift`, `BuilderCanvasModel.swift` | yes |
| 8 | Bars from a saved value | `blocks/progress.py`, `blocks/gauge.py`, `catalog.py`, `pywidget_ui/__init__.py`, `TreeView.swift`, `BuilderGaugeSection.swift` | yes |
| 9 | The nine designs and todo-note without their function, the parity test, the pages | the ten survey folders; T`widgets/test_saved_value_designs.py` (new). `documents/app/builder-blocks.md`, [`documents/app/edit-with-ai-reads.md`](edit-with-ai-reads.html). [`general-layers-plan.md`](general-layers-plan.html) section 0: "typing in a widget" becomes "the system keyboard" (#503 c7754001792) | no |

</div>


- Each step lands on its own, but 1 and 2 land together.
- **Written by scripts, never by hand:** the compiler's goldens (`python3 -I pywidget/ios/scripts/builder_goldens.py`), the block digests (`python3 -I pywidget/tests/test_builder_blocks_split.py --write`) and `edit-with-ai-reads.md` (`documents/app/edit_with_ai_reads.py`).
- `test_rules_buttons.py`, `test_survey_buttons.py` and `test_shared_builder.py` name today's four actions, so step 3 changes them.
- T-9934's Targets name only `button.py`, `catalog.py` and `compiler.py`. They need the files above.
- T-6857 changes the same rows. It is quickest after step 7, when all five of its actions exist and only their short names are left.
- T-9933's List as a grid is built and parked (8eb9031be1, under `refs/archive`), and also takes minor 41. It draws its cells as a Board, so whichever of the two lands second gives the grid the Board's action rows and takes the next free minor.

## 12. Test plan for "Done when"

T-9934: "land:host (each sorted design that falls to rules compiles without its function and is held equal); docs page documents/app/builder-blocks.md".

- **land:host, the designs (step 9).** T`widgets/test_saved_value_designs.py` (new), for the nine of section 2 and todo-note. Each `design.json` compiles, no Button or Board in it names a function, and its `data.py` holds no tap function. The test keeps a copy of the old function and of the old `read()`. It sends the same 2,000 random taps to both, with days passing, and after each tap compares the words, marks, counts and bars a person would see, worked out from the compiled tree and the saved values. Two differences are meant. Before a value's first tap the new design shows its start or "--", where the old one showed "--" or made a time up (parked-note, time-since). And VoiceOver says "On" where a design's own words said "packed" or "done".
- **land:host, the rules (step 1).** Every row of section 15 and the 49 of today.
- **land:host, a run (step 1).** A data function and a handler get today's values with their starts. A handler that returns a new dictionary still leaves the day's stamp; one that returns None leaves everything saved as it was. The state in the document holds no start the handler didn't return. A run just after midnight by the phone's zone, and still yesterday by UTC, starts fresh, and the other way round.
- **land:host, the keyboard (step 3).** The Keyboard component compiles to section 10's four `widget.` lines and that Board and Text, and its taps give section 10's table.
- **land:host, the rows of a list (step 5).** Sorted, renamed, taken out, two with the same words, 2,000 with the same words in time, a name over 60 letters, "é" in both forms, an item with no name. On a Board of plain words, Set to saves the cell's words and that cell shows as picked. The compiled view passes the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s own import check (`lane.py`).
- **land:host, refusals and old files (every step with a new setting).** Each new cap at its edge and one past it, `then_open` with a row's action, eight names after Clear's first, a wrong `saved`. The old goldens stay the same byte for byte. `test_community.py`, `test_limits.py`, `test_catalog_minor.py`, `test_module_size.py` and `test_ai_edit_builder.py` pass.
- **land:xc, the rules (step 2).** `WidgetStateOpsTests`: every row. `WidgetStateRulesTests`: a row's tap changes that row alone; a tap on a row that changed since the draw changes nothing; two quick taps both count; a set link can't run a row's action. A saved time ending in `-05:00`, `+00:00` or `Z` reads as the moment Python's `ui.date` reads, and a live one with `fixed_size()` still draws.
- **land:xc, the day (step 2).** `TreeTimelineTests`: the midnight entry in New York, on both clock-change days, and in Santiago on 2026-09-06, whose day starts at 1:00 AM. An entry dated yesterday but drawn today shows no old ticks. "At the end" isn't put off. `WidgetControlTests`: an each-day switch is off the next morning.
- **land:xc, the Builder (steps 4, 6, 7 and 8).** Each row writes the file the compiler tests read; `StateLooksTests` for This row and How many; choosing an action fills an empty Saved value, and On and off in a row gives a new Button its two Symbols.
- **seen,** on the iPhone 17e Simulator: add the Keyboard, type a word, remove a letter, clear it (step 4); build a checklist in three steps, tick two rows of seven and read "2", and hear VoiceOver's words for a ticked row (step 6).
- **Owed, no gate:** typing at a normal pace on an iPhone, and a checklist left overnight.

## 13. Choices that could have gone the other way


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 13. Choices that could have gone the other way, scrolls sideways" style="--tw:960px" markdown="1">

| Chosen | Instead | Why |
|---|---|---|
| All rows in one value | a key for each row (`done_3`) | Clear and How many would have to search the keys |
| A row by its name | by its place, as packing-list, todo-checklist and todays-three do today | sorting the list would move the ticks |
| Ticks as a list, numbers as an object | an object for both | a list knows its oldest tick, so it never fills the 64 KiB |
| Two rows named alike keep two values ("Eggs#2") | they share one | "Drink water" three times in a list is three things to tick |
| A full list ignores the next piece | the oldest piece goes | a sixth letter mustn't push out the first. A list of the last 20 stays a function's (d20-roll) |
| Start and day on the saved value | on each Button | a + and a − on one value could disagree |
| The rule at every read | a clean-up at Python's next run, or a task at midnight | a widget that only takes rules taps may not run for hours, and iOS promises no time |
| One more timeline entry | a reload at midnight | a reload may come late and counts against the day's allowance |
| Clear names its values | "Clear everything" | an online match is kept in the same place (`MATCH_KEY`), and would be lost |

</div>


## 14. For the Investors

Nothing here waits for an answer. These are defaults they may want to change:

- **Enter on the button keyboard** comes with T-9996, not with T-9934. The board's note of 12-15 named Enter and Backspace together, for this line. Backspace is in this one.
- **A day starts at midnight** where the phone is. There is no "my day starts at 4 AM".
- The names of the actions are drafts, and Maren's to settle.

## 15. The example rows to add

They are in T`fixtures/state-ops-vectors.json`, and `pywidget/tools/saved_value_rows.py` writes this block from that file (`--check` says whether the two are the same). An `apply` row with `saved` is a whole tap: yesterday's values go, the operations run, the day is stamped.

```json
{"apply": [
{"name":"append to a missing value starts a list","state":{},"args":{"words":"C"},"ops":[{"op":"append","key":"word","arg":"words"}],"out":{"word":["C"]}},
{"name":"append adds at the end, repeats kept","state":{"word":["E","G"]},"args":{"words":"G"},"ops":[{"op":"append","key":"word","arg":"words"}],"out":{"word":["E","G","G"]}},
{"name":"append of fixed words","state":{"word":[]},"ops":[{"op":"append","key":"word","value":"Qu"}],"out":{"word":["Qu"]}},
{"name":"append to a full list changes nothing","state":{"word":["C","A","T"]},"args":{"words":"S"},"ops":[{"op":"append","key":"word","arg":"words","most":3}],"out":{"word":["C","A","T"]}},
{"name":"append takes words as one piece","state":{"word":"CAT"},"args":{"words":"S"},"ops":[{"op":"append","key":"word","arg":"words"}],"out":{"word":["CAT","S"]}},
{"name":"append takes a number as no list","state":{"word":7},"args":{"words":"S"},"ops":[{"op":"append","key":"word","arg":"words"}],"out":{"word":["S"]}},
{"name":"append with no such arg changes nothing","state":{"word":["C"]},"args":{"item":"S"},"ops":[{"op":"append","key":"word","arg":"words"}],"out":{"word":["C"]}},
{"name":"append of a blank cell's empty words changes nothing","state":{"word":["C"]},"args":{"words":""},"ops":[{"op":"append","key":"word","arg":"words"}],"out":{"word":["C"]}},
{"name":"append of an arg that is not words changes nothing","state":{},"args":{"words":4},"ops":[{"op":"append","key":"word","arg":"words"}],"out":{}},
{"name":"append to empty words starts a list","state":{"word":""},"args":{"words":"S"},"ops":[{"op":"append","key":"word","arg":"words"}],"out":{"word":["S"]}},
{"name":"append keeps entries that are not words","state":{"word":[1,null,"A"]},"ops":[{"op":"append","key":"word","value":"B"}],"out":{"word":[1,null,"A","B"]}},
{"name":"append to a start that is a list","state":{},"saved":{"word":{"start":["A"]}},"ops":[{"op":"append","key":"word","value":"B"}],"out":{"word":["A","B"]}},
{"name":"remove_last takes the last piece whole","state":{"word":["C","\ud83d\udc4d\ud83c\udffd"]},"ops":[{"op":"remove_last","key":"word"}],"out":{"word":["C"]}},
{"name":"remove_last leaves an empty list","state":{"word":["C"]},"ops":[{"op":"remove_last","key":"word"}],"out":{"word":[]}},
{"name":"remove_last on an empty list","state":{"word":[]},"ops":[{"op":"remove_last","key":"word"}],"out":{"word":[]}},
{"name":"remove_last on words","state":{"word":"CAT"},"ops":[{"op":"remove_last","key":"word"}],"out":{"word":[]}},
{"name":"remove_last on a missing value writes nothing","state":{},"ops":[{"op":"remove_last","key":"word"}],"out":{}},
{"name":"remove_last on a number changes nothing","state":{"word":7},"ops":[{"op":"remove_last","key":"word"}],"out":{"word":7}},
{"name":"remove_last on empty words changes nothing","state":{"word":""},"ops":[{"op":"remove_last","key":"word"}],"out":{"word":""}},
{"name":"remove_last from a start that is a list","state":{},"saved":{"word":{"start":["A"]}},"ops":[{"op":"remove_last","key":"word"}],"out":{"word":[]}},
{"name":"set_arg saves the tapped row","state":{"pick":"Red"},"args":{"item":"Blue"},"ops":[{"op":"set_arg","key":"pick","arg":"item"}],"out":{"pick":"Blue"}},
{"name":"set_arg over a list","state":{"pick":["Red"]},"args":{"item":"Blue"},"ops":[{"op":"set_arg","key":"pick","arg":"item"}],"out":{"pick":"Blue"}},
{"name":"set_arg with no such arg changes nothing","state":{"pick":"Red"},"args":{},"ops":[{"op":"set_arg","key":"pick","arg":"item"}],"out":{"pick":"Red"}},
{"name":"set_arg of an object changes nothing","state":{},"args":{"item":{"name":"Blue"}},"ops":[{"op":"set_arg","key":"pick","arg":"item"}],"out":{}},
{"name":"set_arg of empty words changes nothing","state":{"pick":"Red"},"args":{"item":""},"ops":[{"op":"set_arg","key":"pick","arg":"item"}],"out":{"pick":"Red"}},
{"name":"set_arg of null changes nothing","state":{"pick":"Red"},"args":{"item":null},"ops":[{"op":"set_arg","key":"pick","arg":"item"}],"out":{"pick":"Red"}},
{"name":"set_arg writes a whole number whole","state":{},"args":{"item":2.0},"ops":[{"op":"set_arg","key":"pick","arg":"item"}],"out":{"pick":2}},
{"name":"set_arg of false","state":{},"args":{"item":false},"ops":[{"op":"set_arg","key":"pick","arg":"item"}],"out":{"pick":false}},
{"name":"set_now saves the tap's time","state":{},"now":"2026-12-22T15:04:05-05:00","ops":[{"op":"set_now","key":"at"}],"out":{"at":"2026-12-22T15:04:05-05:00"}},
{"name":"set_now in Greenwich writes +00:00, never Z","state":{"at":3},"now":"2026-12-22T20:04:05+00:00","ops":[{"op":"set_now","key":"at"}],"out":{"at":"2026-12-22T20:04:05+00:00"}},
{"name":"toggle each ticks one row","state":{},"args":{"item":"Milk"},"ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"done":["Milk"]}},
{"name":"toggle each unticks it and leaves the others","state":{"done":["Eggs","Milk"]},"args":{"item":"Eggs"},"ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"done":["Milk"]}},
{"name":"toggle each over a plain switch starts a list","state":{"done":true},"args":{"item":"Milk"},"ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"done":["Milk"]}},
{"name":"toggle each takes words as one tick","state":{"done":"Eggs"},"args":{"item":"Milk"},"ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"done":["Eggs","Milk"]}},
{"name":"toggle each takes out every entry of that name","state":{"done":["Milk","Eggs","Milk"]},"args":{"item":"Milk"},"ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"done":["Eggs"]}},
{"name":"toggle each unticks a row ticked at the start","state":{},"saved":{"done":{"start":["Milk"]}},"args":{"item":"Milk"},"ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"done":[]}},
{"name":"a number is no row's name","state":{"done":[2]},"args":{"item":"2"},"ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"done":[2,"2"]}},
{"name":"toggle each with no row changes nothing","state":{"done":["Milk"]},"ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"done":["Milk"]}},
{"name":"toggle each compares names by their code points","state":{"done":["Cafe\u0301"]},"args":{"item":"Caf\u00e9"},"ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"done":["Cafe\u0301","Caf\u00e9"]}},
{"name":"add each counts one row","state":{"n":{"Tea":1}},"args":{"item":"Cake"},"ops":[{"op":"add","key":"n","by":1,"each":"item"}],"out":{"n":{"Cake":1,"Tea":1}}},
{"name":"add each held at its least","state":{"n":{"Tea":0}},"args":{"item":"Tea"},"ops":[{"op":"add","key":"n","by":-1,"min":0,"each":"item"}],"out":{"n":{"Tea":0}}},
{"name":"add each over a number starts again","state":{"n":4},"args":{"item":"Tea"},"ops":[{"op":"add","key":"n","by":1,"each":"item"}],"out":{"n":{"Tea":1}}},
{"name":"add each counts a new row from the start","state":{"n":{"Cake":2}},"saved":{"n":{"start":5}},"args":{"item":"Tea"},"ops":[{"op":"add","key":"n","by":1,"each":"item"}],"out":{"n":{"Cake":2,"Tea":6}}},
{"name":"add each over an entry that is no number counts from 0","state":{"n":{"Tea":"x"}},"saved":{"n":{"start":5}},"args":{"item":"Tea"},"ops":[{"op":"add","key":"n","by":1,"each":"item"}],"out":{"n":{"Tea":1}}},
{"name":"cycle each","state":{"n":{"Tea":2}},"args":{"item":"Tea"},"ops":[{"op":"cycle","key":"n","count":3,"by":1,"each":"item"}],"out":{"n":{"Tea":0}}},
{"name":"set each","state":{},"args":{"item":"Tea"},"ops":[{"op":"set","key":"n","value":5,"each":"item"}],"out":{"n":{"Tea":5}}},
{"name":"set_now each keeps the other rows","state":{"last":{"Sheets":"2026-12-01T09:00:00-05:00"}},"args":{"item":"Plants"},"now":"2026-12-22T15:04:05-05:00","ops":[{"op":"set_now","key":"last","each":"item"}],"out":{"last":{"Plants":"2026-12-22T15:04:05-05:00","Sheets":"2026-12-01T09:00:00-05:00"}}},
{"name":"clear each takes one row's number","state":{"n":{"Cake":2,"Tea":1}},"args":{"item":"Tea"},"ops":[{"op":"clear","key":"n","each":"item"}],"out":{"n":{"Cake":2}}},
{"name":"clear each takes one tick","state":{"done":["Eggs","Milk"]},"args":{"item":"Milk"},"ops":[{"op":"clear","key":"done","each":"item"}],"out":{"done":["Eggs"]}},
{"name":"clear each of the only row leaves an empty object","state":{"n":{"Tea":1}},"args":{"item":"Tea"},"ops":[{"op":"clear","key":"n","each":"item"}],"out":{"n":{}}},
{"name":"clear each of a row with nothing changes nothing","state":{},"saved":{"done":{"start":["Milk"]}},"args":{"item":"Tea"},"ops":[{"op":"clear","key":"done","each":"item"}],"out":{}},
{"name":"a missing value counts from its start","state":{},"saved":{"round":{"start":1}},"ops":[{"op":"add","key":"round","by":1}],"out":{"round":2}},
{"name":"toggle from a start of true","state":{},"saved":{"on":{"start":true}},"ops":[{"op":"toggle","key":"on"}],"out":{"on":false}},
{"name":"a saved null counts from 0, not from the start","state":{"round":null},"saved":{"round":{"start":1}},"ops":[{"op":"add","key":"round","by":1}],"out":{"round":1}},
{"name":"after clear the next operation counts from the start","state":{"round":3},"saved":{"round":{"start":1}},"ops":[{"op":"clear","key":"round"},{"op":"add","key":"round","by":1}],"out":{"round":2}},
{"name":"a stamp is left alone with no each-day value","state":{"_day":"2026-12-21","round":2},"saved":{"round":{"start":1}},"now":"2026-12-22T15:04:05-05:00","ops":[{"op":"add","key":"round","by":1}],"out":{"_day":"2026-12-21","round":3}},
{"name":"a start nobody changed is not written","state":{},"saved":{"people":{"start":2},"round":{"start":1}},"ops":[{"op":"add","key":"round","by":1}],"out":{"round":2}},
{"name":"clear goes back to the start","state":{"p1":4,"round":3},"saved":{"p1":{"start":0},"round":{"start":1}},"ops":[{"op":"clear","key":"p1"},{"op":"clear","key":"round"}],"out":{}},
{"name":"a tap stamps the day","state":{},"saved":{"glasses":{"eachDay":true,"start":0}},"now":"2026-12-22T15:04:05-05:00","ops":[{"op":"add","key":"glasses","by":1}],"out":{"_day":"2026-12-22","glasses":1}},
{"name":"the first tap of a day starts fresh","state":{"_day":"2026-12-21","glasses":6,"total":40},"saved":{"glasses":{"eachDay":true}},"now":"2026-12-22T00:00:10-05:00","ops":[{"op":"add","key":"glasses","by":1},{"op":"add","key":"total","by":1}],"out":{"_day":"2026-12-22","glasses":1,"total":41}},
{"name":"a tap on yesterday's tick ticks it for today","state":{"_day":"2026-12-21","done":["Milk"]},"saved":{"done":{"eachDay":true}},"args":{"item":"Milk"},"now":"2026-12-22T07:00:00-05:00","ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"_day":"2026-12-22","done":["Milk"]}},
{"name":"clearing the last each-day value takes the stamp","state":{"_day":"2026-12-22","done":["Milk"]},"saved":{"done":{"eachDay":true}},"now":"2026-12-22T15:04:05-05:00","ops":[{"op":"clear","key":"done"}],"out":{}},
{"name":"a tap after a flight west keeps the ticks and takes the new day","state":{"_day":"2026-12-22","done":["Run"]},"saved":{"done":{"eachDay":true}},"args":{"item":"Read"},"now":"2026-12-21T19:00:00-08:00","ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"_day":"2026-12-21","done":["Run","Read"]}},
{"name":"the day is the first ten letters of the time, whatever follows","state":{"_day":"2026-12-21","n":4},"saved":{"n":{"eachDay":true}},"now":"2026-12-22","ops":[{"op":"add","key":"n","by":1}],"out":{"_day":"2026-12-22","n":1}},
{"name":"each names any arg","state":{"n":{"Tea":1}},"args":{"item":"Cake","row":"Tea"},"ops":[{"op":"add","key":"n","by":1,"each":"row"}],"out":{"n":{"Tea":2}}},
{"name":"set_arg names any arg","state":{},"args":{"item":"Red","colour":"Blue"},"ops":[{"op":"set_arg","key":"pick","arg":"colour"}],"out":{"pick":"Blue"}},
{"name":"add each held at its most","state":{"n":{"Tea":9}},"args":{"item":"Tea"},"ops":[{"op":"add","key":"n","by":1,"max":9,"each":"item"}],"out":{"n":{"Tea":9}}},
{"name":"cycle each takes its own step","state":{"n":{"Tea":0}},"args":{"item":"Tea"},"ops":[{"op":"cycle","key":"n","count":5,"by":-2,"each":"item"}],"out":{"n":{"Tea":3}}},
{"name":"a row's null counts from 0, not from the start","state":{"n":{"Tea":null}},"saved":{"n":{"start":5}},"args":{"item":"Tea"},"ops":[{"op":"add","key":"n","by":1,"each":"item"}],"out":{"n":{"Tea":1}}},
{"name":"toggle each over an object starts a list","state":{"done":{"Eggs":1}},"args":{"item":"Milk"},"ops":[{"op":"toggle","key":"done","each":"item"}],"out":{"done":["Milk"]}}
],
"bad": [
{"name":"append with neither words nor an arg","op":{"op":"append","key":"word"}},
{"name":"append with both","op":{"op":"append","key":"word","value":"A","arg":"words"}},
{"name":"append of a number","op":{"op":"append","key":"word","value":4}},
{"name":"append of no words","op":{"op":"append","key":"word","value":""}},
{"name":"append with room for none","op":{"op":"append","key":"word","value":"A","most":0}},
{"name":"append with room past 8,192","op":{"op":"append","key":"word","value":"A","most":8193}},
{"name":"append does not take each","op":{"op":"append","key":"word","value":"A","each":"item"}},
{"name":"remove_last takes no count","op":{"op":"remove_last","key":"word","by":2}},
{"name":"set_arg with no arg","op":{"op":"set_arg","key":"pick"}},
{"name":"set_arg with a value","op":{"op":"set_arg","key":"pick","arg":"item","value":1}},
{"name":"arg follows the key rule","op":{"op":"set_arg","key":"pick","arg":"Item 1"}},
{"name":"each is a name","op":{"op":"toggle","key":"done","each":1}},
{"name":"each follows the key rule","op":{"op":"toggle","key":"done","each":"Item 1"}},
{"name":"set with a list takes no each","op":{"op":"set","key":"n","value":["a"],"each":"item"}},
{"name":"set_now takes no value","op":{"op":"set_now","key":"at","value":"now"}},
{"name":"cycle's count is written whole","op":{"op":"cycle","key":"n","count":3.0,"by":1}},
{"name":"cycle's by is written whole","op":{"op":"cycle","key":"n","count":3,"by":1.0}},
{"name":"append's most is written whole","op":{"op":"append","key":"word","value":"A","most":8.0}}
],
"seen": [
{"name":"today's values stand","saved":{"done":{"eachDay":true}},"state":{"_day":"2026-12-22","done":["Milk"]},"now":"2026-12-22T23:59:59-05:00","out":{"_day":"2026-12-22","done":["Milk"]}},
{"name":"midnight empties them and leaves the rest","saved":{"done":{"eachDay":true}},"state":{"_day":"2026-12-22","done":["Milk"],"total":3},"now":"2026-12-23T00:00:00-05:00","out":{"total":3}},
{"name":"and shows the start","saved":{"glasses":{"eachDay":true,"start":0}},"state":{"_day":"2026-12-22","glasses":6},"now":"2026-12-23T00:00:00-05:00","out":{"glasses":0}},
{"name":"no stamp is not today's","saved":{"done":{"eachDay":true}},"state":{"done":["Milk"]},"now":"2026-12-22T09:00:00-05:00","out":{}},
{"name":"a flight west: tomorrow's stamp stands","saved":{"done":{"eachDay":true}},"state":{"_day":"2026-12-22","done":["Run"]},"now":"2026-12-21T19:00:00-08:00","out":{"_day":"2026-12-22","done":["Run"]}},
{"name":"tomorrow over a year's end","saved":{"done":{"eachDay":true}},"state":{"_day":"2027-01-01","done":["Run"]},"now":"2026-12-31T19:00:00-08:00","out":{"_day":"2027-01-01","done":["Run"]}},
{"name":"tomorrow in a leap year","saved":{"done":{"eachDay":true}},"state":{"_day":"2028-02-29","done":["Run"]},"now":"2028-02-28T19:00:00-08:00","out":{"_day":"2028-02-29","done":["Run"]}},
{"name":"a saved null keeps its start away","saved":{"round":{"start":1}},"state":{"round":null},"now":"2026-12-22T09:00:00-05:00","out":{"round":null}},
{"name":"a clock that ran ahead does not hold them","saved":{"done":{"eachDay":true}},"state":{"_day":"2027-01-22","done":["Run"]},"now":"2026-12-22T09:00:00-05:00","out":{}},
{"name":"a stamp that is no date","saved":{"done":{"eachDay":true}},"state":{"_day":20261222,"done":["Run"]},"now":"2026-12-22T09:00:00-05:00","out":{}},
{"name":"a start shows for a missing value only","saved":{"people":{"start":2},"round":{"start":1}},"state":{"round":3},"now":"2026-12-22T09:00:00-05:00","out":{"people":2,"round":3}},
{"name":"nothing declared changes nothing","saved":{},"state":{"_day":"2020-01-01","n":1},"now":"2026-12-22T09:00:00-05:00","out":{"_day":"2020-01-01","n":1}},
{"name":"an entry that breaks its rule is passed over, its start too","saved":{"n":{"eachDay":false,"start":1},"round":{"start":2}},"state":{},"now":"2026-12-22T09:00:00-05:00","out":{"round":2}}
],
"reading": [
{"name":"a ticked row","p":{"key":"done","item":"Milk"},"state":{"done":["Milk"]},"out":true},
{"name":"a row not ticked reads as missing","p":{"key":"done","item":"Eggs"},"state":{"done":["Milk"]},"out":null},
{"name":"the picked row","p":{"key":"pick","item":"Blue"},"state":{"pick":"Blue"},"out":true},
{"name":"a row's number","p":{"key":"n","item":"Tea"},"state":{"n":{"Tea":2}},"out":2},
{"name":"names are compared by their code points","p":{"key":"done","item":"Caf\u00e9"},"state":{"done":["Cafe\u0301"]},"out":null},
{"name":"how many","p":{"key":"word","count":true},"state":{"word":["C","A","T"]},"out":3},
{"name":"how many of the rows there are now","p":{"key":"done","count":["Milk","Eggs"]},"state":{"done":["Milk","Gone"]},"out":1},
{"name":"how many rows have a number that is not 0","p":{"key":"n","count":["Tea","Cake"]},"state":{"n":{"Cake":0,"Tea":2}},"out":1},
{"name":"a saved time counts, an entry of 0 or no words doesn't","p":{"key":"last","count":true},"state":{"last":{"Cake":"","Milk":0,"Tea":"2026-12-22T15:04:05-05:00"}},"out":1},
{"name":"how many of a missing value","p":{"key":"done","count":true},"state":{},"out":0},
{"name":"how many of a number","p":{"key":"n","count":true},"state":{"n":7},"out":0},
{"name":"pieces put together","p":{"key":"word","join":""},"state":{"word":["C","A","T"]},"out":"CAT"},
{"name":"an empty list is no words","p":{"key":"word","join":""},"state":{"word":[]},"out":""},
{"name":"join leaves words as they are","p":{"key":"word","join":", "},"state":{"word":"CAT"},"out":"CAT"},
{"name":"join leaves out what is not words","p":{"key":"word","join":""},"state":{"word":["C",1,null,"T"]},"out":"CT"},
{"name":"a row with no number reads as the start","p":{"key":"n","item":"Cake"},"saved":{"n":{"start":0}},"state":{"n":{"Tea":2}},"out":0},
{"name":"so does every row before the first tap","p":{"key":"n","item":"Cake"},"saved":{"n":{"start":0}},"state":{},"out":0},
{"name":"a row ticked at the start","p":{"key":"done","item":"Milk"},"saved":{"done":{"start":["Milk"]}},"state":{},"out":true},
{"name":"a plain switch ticks no row","p":{"key":"done","item":"Milk"},"state":{"done":true},"out":null},
{"name":"how many of words is 1","p":{"key":"pick","count":true},"state":{"pick":"Blue"},"out":1},
{"name":"a row ticked twice is one of the rows there are","p":{"key":"done","count":["Milk","Eggs"]},"state":{"done":["Milk","Milk"]},"out":1},
{"name":"a number too large to add to still counts","p":{"key":"n","count":true},"state":{"n":{"Tea":9007199254740992}},"out":1},
{"name":"empty words hold no row, whatever the start","p":{"key":"n","item":"Tea"},"saved":{"n":{"start":1}},"state":{"n":""},"out":null},
{"name":"a row's false is its value, not the start","p":{"key":"n","item":"Tea"},"saved":{"n":{"start":1}},"state":{"n":{"Tea":false}},"out":false},
{"name":"how many of a start's pieces","p":{"key":"word","count":true},"saved":{"word":{"start":["C","A"]}},"state":{},"out":2},
{"name":"a start's pieces put together","p":{"key":"word","join":""},"saved":{"word":{"start":["C","A"]}},"state":{},"out":"CA"},
{"name":"a join of 200 letters","p":{"key":"w","join":"\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9"},"state":{"w":["a","b"]},"out":"a\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9b"},
{"name":"a join of 201 letters reads as missing","bad":true,"p":{"key":"w","join":"\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9"},"state":{"w":["a","b"]},"out":null},
{"name":"a join that would make 32,769 bytes reads as missing, letters of two bytes counted as two","p":{"key":"w","join":"\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9"},"state":{"w":["a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","a","ab","abc","abc"]},"out":null},
{"name":"pieces of 32,769 bytes read as missing, a letter of two bytes counted as two","p":{"key":"w","join":"éééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééééé"},"state":{"w":["ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","ééééééé","éééééééééééééééééééééééééééééééa"]},"out":null},
{"name":"how many of false reads as missing","bad":true,"p":{"key":"w","count":false},"state":{"w":["a"]},"out":null},
{"name":"a row with no name reads as missing","bad":true,"p":{"key":"n","item":""},"state":{"n":{"":1}},"out":null},
{"name":"a join is counted in bytes: accented letters that make 32,769 read as missing","p":{"key":"word","join":"\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9"},"state":{"word":["\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9","\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9\u00e9a"]},"out":null}
],
"bad_saved": [
{"name":"an entry says something","saved":{"n":{}}},
{"name":"eachDay is true or left out","saved":{"n":{"eachDay":false,"start":1}}}
]}
```

Two rows are made in the test itself, since they are long. In a list of exactly 32 KiB a new tick pushes out the oldest, and a new piece changes nothing.

Idris

## 16. The review's decisions (Pernille, 2026-12-22)

**Ready to build, from step 1.** The 37 are sorted 2, 3, 3, 3, 1, 3, 2 and 20. (This review left them at 5 for a formula, 3 for the next item and 17 functions. The same day T-11774's note moved signals and streak-duel to functions, and T-11773's moved d20-roll.) What I changed in the note, and why:

1. **A row's name is made without an import** (section 4). The draft needed `unicodedata` and `hashlib`, and a widget that imports either no longer runs in the widget. *Checked:* the lane's own check (`lane.scan_source`) refuses both and passes the helper as it is now, which names 2,000 rows alike in 3 ms on the Mac.
2. **The rules now cover every value** (section 3): empty words, null, entries that aren't words, a start, two operations in one tap, and the two ways of writing "é", which Swift's `==` calls equal. Section 5 used to put the starts in before the operations, which would have saved them. *Checked:* the 110 rows of section 15, 31 of them new, and today's 49 come out right in my own Python copy and in a Swift one. Of 60,000 random taps the two differed on one, by section 3's known gap.
3. **Every row begins at Starts at** (sections 5 and 6). The draft would have shown "--" in each row until its first tap.
4. **A Board of plain words** (sections 1 and 4). The draft saved "3" for the third cell, and a ticked cell looked like the others.
5. **The day's stamp** (section 5) is left alone where no value starts again each day, and tomorrow is counted on the calendar. *Checked:* the rows of `seen`, with a leap year and a year's end.
6. **How many stops at 500 rows** (section 7). The draft put every row's name in the tree with no limit, so a long list could pass 512 KiB and stop the widget. Worked out, not measured.
7. **A Board's Next has its own name, `next_count`** (section 9), because the parked T-9933 gives `count` another meaning there. *Read only:* its code.
8. **The split with T-9996 holds** (section 8), told now as the record has it. With T-9934 alone the button keyboard types, takes a letter back and clears. Enter waits for T-9996.
9. **The Keyboard is one tap in the Add menu,** a component (section 10), since an Investor asked for parts that are easy to pick (#503 c7753066470).
10. **A saved time is read by `ISO8601DateFormatter`** (section 6), and step 2 also changes `WidgetButtonIntent.swift`, which knows when the tap arrived. *Checked:* on the Mac that reader and today's give the same moment, to a thousandth of a second, for `Z` and for an offset. iOS 18 can't be tried here.

*Also checked:* my own count of the 37, at `b137c29f06` and today; all 38 `data.py` files, read whole; today's reader, run on designs with the new actions, settings and `saved`, which it refuses as section 9 says; and that the files, lines and tests this note names exist. *Read only:* the app's Swift and the Gallery's rules.

**Not measured, and the one run that settles each.** Nothing ran in the app, on a Simulator or on an iPhone. My copies are in this line's scratch folder: a start for steps 1, 2 and 5, not code to ship.


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 16. The review&#x27;s decisions (Pernille, 2026-12-22), scrolls sideways" style="--tw:640px" markdown="1">

| What is open | The run that settles it |
|---|---|
| The rules in the app's own Python and Swift | steps 1 and 2: `land:host`, then `WidgetStateOpsTests` |
| The midnight entry, and a saved time in a live style with `fixed_size()` | step 2's `TreeTimelineTests` and `WidgetStateOpsTests` |
| Whether four sizes with 500 names each stay inside 512 KiB | step 5's `land:host`, at the cap's edge |
| A checklist left overnight, and typing at a normal pace | an iPhone, once a test build holds step 7 (section 12, owed) |

</div>


**Maren's:** the words of section 1, the two Symbols a new On and off gets, and the picked look on a Board.
{% endraw %}

</div>
