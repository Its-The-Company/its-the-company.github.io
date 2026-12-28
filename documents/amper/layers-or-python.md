---
layout: "default"
title: "Layers or plain Python: what each costs Claude, and which looks better"
section: "documents"
description: "T-14148, Wrenna, for Evan&#x27;s question on #639: does Claude use considerably more when it builds a widget out of the app&#x27;s Layers than when it writes plain Python, and are those widgets worse?"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/layers-or-python.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 68 · Mon Dec 28</span><span><code>pywidget/docs/research/layers-or-python.md</code></span></div><h1>Layers or plain Python: what each costs Claude, and which looks better</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-14148, Wrenna, for Evan's question on #639: does Claude use considerably more when it builds a widget out of the app's
Layers than when it writes plain Python, and are those widgets worse?

**The method below was written and committed before any widget was made.** Anything changed later is listed under "Changes
after the start", with the reason. Written against the app's code at 35749c62da.

## The ten ideas

The customer's words, the sizes, the made-up answers and the facts to check are in `layers-or-python/ideas.py`, word for word.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The ten ideas, scrolls sideways" data-n="1" style="--tw:601px" markdown="1">

| | Idea | Kind | Size |
|---|---|---|---|
| 1 | The date | simple | Small |
| 2 | Days until a trip to Lisbon | simple | Small |
| 3 | A kind sentence for each day, with flowers | floral | Medium |
| 4 | A sailboat at sunset, no words | a drawing | Small |
| 5 | Glasses of water, with a button | a button | Small |
| 6 | The weather, from an address | live data | Medium |
| 7 | The next four trains, from an address | live data | Medium |
| 8 | This month, and how much of the year is over | Large | Large |
| 9 | Four habits, seven days each, to tap | Large, with buttons | Large |
| 10 | Four cities' times, day or night | simple | Medium |

</div>


The addresses are made up and nothing is asked of the network. The answers change between the maker's checks and the pictures,
so a value typed in by hand shows.

## What each maker is given

Each idea is made twice, by a fresh maker each time: twenty makers. Which of a pair is made which way is drawn by lot.

- **The same for both:** the person's words, the app's general instructions, its library and its rules (22,411 characters,
  taken from the Swift by `documents/app/edit_with_ai_reads.py`), the same tool, the same model and the same effort.
- **Layers only:** a new Builder project as the app starts one, the app's rules for Layers and the reference of every block
  (66,031 characters more, so 88,442 in all). These are what the app sends for a Builder project.
- **Python only:** a new project with no widget in it.
- **Model:** the app starts with Claude Sonnet 5.5 at medium effort. The makers are Claude Code agents on its `sonnet` choice at
  medium effort, and each says which model it is. The company's usual setting for test agents (Opus, high) is not used here,
  because the app's starting choice is what is asked about.
- **The tool** (`layers-or-python/tool.py`) reads, writes, sets the data and checks. It answers in the app's own words, and a
  design is read and compiled by the app's own compiler. A design the Builder refuses is not kept, as in the app.

No maker is told that there are two ways, that it is compared, or what is counted.

### Where this is not the app

The same for both ways, unless it says otherwise:

- `check` runs the widget and tells Claude whether it drew and with which words. In the app Claude can't run a widget yet. In the
  app a refused design comes back at once, while a mistake in plain Python shows only when Claude reads the run's report. So
  "right the first time" is counted apart from the end result.
- The person says yes to a new widget at once. There is no web search, and none of `read_measurements`, `read_run_report`,
  `add_part` and `clear_bind`.
- The maker writes a draft file and hands it over, instead of sending the text in the call.
- Claude Code's own instructions are around the app's.

## What is counted

By `layers-or-python/count.py`, from the tool's own logs. The words are T-12697's, so that the two can be compared later: the
model, the time, the tokens and price, a picture, and Maren's word on how it looks against what was asked.

1. **Given:** the characters of the instructions, the tool list, the project's list and the request.
2. **Written:** the first version of each file whole; a later version as its changed passages, old and new. After a refused
   version the next one is counted whole, because the app keeps nothing of a refused one.
3. **Requests:** one for each call of the tool and one for the closing reply. The app can put several calls in one request, so
   this is the most it would take.
4. **Mends:** versions of a file after its first. Refused calls and failed checks are counted too.
5. **Time:** from the first call to the last; the harness's time for the whole maker beside it.
6. **Price, modelled:** what these characters would cost in the app at Sonnet 5.5's prices ($2 a million tokens in, $2.50 to
   store, $0.10 to read again, $10 out), at 3.6 characters a token. The instructions are stored once and read again in each
   later request, as the app does. The comparison hardly depends on the 3.6; a second figure counts the design's long block ids
   double, since they take more tokens for their length.
7. **Usage as the harness reports it** for each maker. It has the harness's own instructions in it, in both ways. Its size is
   worked out from the first pairs, and the comparison is given with it and with it taken off, as an estimate.

Claude's thinking is in 7 and not in 1 to 6. That Layers starts with about four times the instructions was known before the start;
it is not a finding. What it does to the price is.

## The pictures, the facts and the judging

- Every result is drawn in light and dark by the company's drawing tools on the Mac: no Simulator, no phone. Apple's symbols are
  stand-ins. A widget that doesn't draw gets a card that says so.
- A coin toss makes one of each pair A and the other B. The key is kept outside the pictures' folder and out of the repository
  until the judging is done.
- **Maren** sees the pictures and the ten requests. For each pair she says which is better for what was asked, A or B, or that
  she can't choose, and why in a sentence; and for each widget whether she'd hand it to the person.
- `look.py` checks each widget against the idea's facts: the right day, the right trains, a tap that counts. A widget can look good
  and be wrong, so this is reported beside her word and she isn't told it.

## What would count, fixed now

- **"Considerably more":** the middle of the ten price ratios (6 above) is 1.5 or more, **and** Layers costs more in at least
  nine of the ten pairs.
- The longer instructions can pass that bar by themselves, whatever Claude writes. So the price is always given in two parts as
  well: with the instructions, and without them (the work alone: what Claude wrote, was answered and read again). The same bar
  is put to the second part, and the answer says which part the difference comes from, and how many cents it is.
- **"Worse":** Layers loses at least eight of the ten pairs in Maren's judging. "Can't choose" is not a loss.
- A widget that doesn't draw loses its pair. If neither draws, nobody wins it. All of them stay in the count.
- Anything between is written down as **not settled by ten ideas**, whichever way it leans. The same bars hold the other way
  round for Python.

## What ten ideas can't settle

- One widget for each idea and way can't tell the way from that maker's luck.
- One model at one effort. A stronger model may write Layers better, or cheaper.
- Only new widgets, not changes to one that's there; and changes are where a design or a file is sent again.
- The real price: thinking, retries and several calls in one request are the app's, and this is a model of them.
- How it looks on a phone, how it feels to wait, and what a person does with the result afterwards. In Layers they can go on by
  hand; nothing here measures what that is worth.
- One judge.

## Changes after the start

After the first pair (idea 1), before the second. The first pair keeps its widgets and its counts.

1. The tool stopped a run at 60 seconds. The Mac was busy and its drive slow, and one good design was turned away for it. The
   limit is 240 seconds now, and a call stopped by it is left out of the counts, as it is the tool's fault and not Claude's.
2. `check` gave a date as the bare moment ("2026-12-28") instead of the words drawn ("Monday"). Both makers spent calls on that,
   so the first pair's requests are a little high. `check` now gives the words as they are drawn.
   This was not fair to one of the two: its widget really shows the bare date, and the old `check` gave it no way to tell. So
   the comparison is given with idea 1 and without it.
3. The drawing tool didn't know the parts of a date (weekday, month), a place's own time, the live clock and letter spacing.
   `look.py` draws them now, as the app's tests have them, and lists whatever else it can't draw.
4. The harness's `sonnet` is Claude Sonnet 5.6; the app starts with Sonnet 5.5. The prices are the same.

After the second pair (idea 2), before the third. It keeps its widgets and its counts too.

5. `check` failed on a gradient as the widget's ground. Both makers met it on their first check, and both went on to another
   ground, so idea 2 lost the same thing on each side. `check` draws gradients now, and if the drawing of the words ever fails
   it gives the words undrawn and notes the fault in a log.
6. `check` says which moment it drew ("At Monday, December 28, 2026, 10:00 AM in New York"), as makers spent calls asking.
7. The drawing follows the app (`ios/Shared/TreeView.swift`) in three more things: only the root's `container_background`
   reaches the widget's edge, `content_margins_disabled` takes the margins away, and a clipped view that fills keeps its size
   (one widget had drawn blank). It also shrinks a text with a `minimum_scale_factor` when the room is too low, not only when
   it is too narrow, and gives an italic's last letter its lean. All pictures are drawn after this, the first two pairs again.

After the sixth pair (idea 6), before the seventh.

8. One maker of idea 6 asked the harness's own adviser twice, which its brief ("no other agent") was meant to rule out and
   didn't name. From idea 7 on, both makers of a pair were told not to. For eight
   of the other makers of ideas 1 to 6 it isn't known whether they used it. So the comparison is given with idea 6 and without it, as with idea 1.

After the last pair, before anybody judged. No widget was touched or made again.

9. The first pictures showed faults of the drawing tool, found by looking at them and reading the app's drawing code. Mended in
   `look.py`, for both ways alike: a `Board` wasn't drawn; the refresh button lacked its disc and size; a bar's own color was
   ignored; four symbols were dashed squares and have a drawn stand-in now; a text half a pixel too wide was cut instead of
   shrunk. All ten pairs were drawn again after this, and only these pictures are judged.
10. The check "one tap shows 1" took a button that always says "+ 1" for the count. It looks for a new 1 now.
11. `count.py` also works out the harness's overhead (method, 7): the least that any of the twenty used beyond the counted text.
    That is an estimate, and it has the makers' drafts and thinking in it.

## What we found

Twenty widgets made, all twenty drew, all ten pairs judged on 2026-12-27. The key, the counts and the facts are in
`layers-or-python/result/`; Maren's words for every pair are there too (`judgement.md`). The widgets' own files and the tool's logs
are not in the repository, so the counts can't be worked out again from it. Odalys checked this section on the same day against the results,
the logs and the app's code, and mended it.

**In a sentence:** a widget in Layers costs Claude about 2.7 times as much, most of it for reading the app's longer instructions;
whether it looks worse isn't settled by ten ideas: Maren liked the Python one better in six pairs and the Layers one in four.

### What it costs

Prices are modelled (see "What is counted"), for a new widget at Claude Sonnet's prices.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What it costs, scrolls sideways" style="--tw:821px" markdown="1">

| The middle of ten | Python | Layers | Layers to Python, pair by pair |
|---|---|---|---|
| Price | 4.6 cents | 13.2 cents | 2.7 times (1.9 to 5.5), higher in 10 of 10 |
| Price without the instructions | 2.3 cents | 4.0 cents | 1.45 times (0.85 to 7.2), higher in 9 of 10 |
| Characters given | 25,200 | 91,400 | 3.6 times |
| Characters written | 5,090 | 7,250 | 1.6 times, higher in 7 of 10 |
| Requests | 10.5 | 10.5 | the same |
| Mends after the first version | 2.5 | 1 | fewer in Layers |
| Minutes, the whole maker | 1.55 | 1.8 | 1.3 times (0.7 to 1.9), higher in 7 of 10 |
| Ran at the first check, with nothing refused before it | 2 of 10 | 9 of 10 | |
| Passes every automatic check of the facts | 10 of 10 | 8 of 10 | |

</div>


- **The whole price passes the bar set before the start** (1.5 times or more, and higher in at least nine pairs): considerably more.
  The gap is about 8 cents by the middle of ten, and about four fifths of it is the longer instructions.
- **Without the instructions it doesn't:** the middle is 1.45, a hair under 1.5. Not settled by ten ideas. Without idea 1 it is
  1.54 in 8 of 9 pairs, without idea 6 1.37, without both 1.45; it sits close to the line whichever way it is cut.
- **The usage the harness reports for each maker leans the same way:** Layers higher in 10 of 10, 1.46 times by the middle with the
  harness's own instructions in it, and about 2.7 times with them taken off, which is an estimate.
- **One widget stands out.** The flowers of idea 3 took 38,386 characters as a design and 5,359 as Python: 26 cents and 5. The other
  drawing, the sailboat of idea 4, was the cheapest of the ten in Layers (9 cents), so this isn't true of every drawing.
- **Layers ran at the first check far more often, but that isn't the same as being right:** the date widget of idea 1 is one of the
  nine, and it shows the wrong words. All eight first checks that failed in Python failed on one mistake: the function under `@widget.timeline_provider`
  was written with one argument, and the app gives it two, the date and the state. The app's instructions name that function and
  don't say what it is given. Every maker that wrote one made the mistake; the two that wrote none passed. One sentence
  might close most of this gap. That is not tested.
- **The two in Layers that miss a fact:** idea 1 never shows the weekday or the month, and idea 7 counts down "5 min, 59 sec" where the
  check looked for 6 minutes. The checks are simple ones: for the sailboat they ask only for a drawing without words, so the Python
  one passes although its sea and sunset sky are missing.
- **The minutes settle nothing.** No bar was set for time, and they have the tool's own work on a busy Mac in them.

### How they look


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: How they look, scrolls sideways" style="--tw:854px" markdown="1">

| Pair | Better | How sure | Would hand over: Layers | Python | Why |
|---|---|---|---|---|---|
| 1 Date | Python | very | no | yes | Layers shows a raw "2026-12-29", and it is cut |
| 2 Lisbon | Layers | sure | yes | yes, just | a larger number and a picture that feels like a holiday |
| 3 Flowers | Layers | sure | yes | yes | the flowers frame the sentence |
| 4 Sailboat | Layers | very | yes | no | Python's sky and sea were not drawn |
| 5 Water | Python | fairly | yes, just | yes | eight marks show progress; Layers has a refresh button with nothing to fetch |
| 6 Weather | Layers | fairly | yes | yes | the same facts, larger |
| 7 Trains | Python | not sure | no | no | in Layers the refresh button lies on the next train's time |
| 8 Calendar | Python | slightly | yes | yes | looks more finished; Layers has a needless refresh button |
| 9 Habits | Python | sure | no | yes | in Layers the refresh button lies on today's name |
| 10 Cities | Python | slightly | yes | yes | larger times with room round them |

</div>


- **Layers lost six pairs of ten. The bar for "worse" was eight, so this is not settled**, and no more is it for Python.
- **She would hand over 7 of the 10 Layers widgets and 8 of the 10 Python ones.**
- **One fault comes back in what Layers lost.** In four of its six losses (5, 7, 8, 9) she names the refresh button in the corner,
  which a new Builder widget starts with: it covers words (7, 9), or it is there with nothing to fetch (5, 8, 9). It is never her
  only reason. Of pair 7 she says that without it (and without seconds in the time left) the Layers one would win.
- Python's clearest loss, the sailboat, also has a cause in the app: a drawing given as the widget's background is accepted
  and then not drawn. Its stepped edges are the widget's own.
- **The judging was only partly <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span>.** Maren wasn't told which was which, but the folder's name says what is compared, and from
  pair 5 on she saw two families of looks before she had written her verdicts down. She guessed that the narrow-bordered family
  was Python; in all six of those pairs it was Layers. Pairs 7, 8 and 10 are close and weigh least, and all three went to Python.

### What we propose

1. Keep Claude starting in Layers. The reason is that the person can go on by hand afterwards, which this test didn't measure; the test
   itself doesn't show Layers to be better. The price of it is 8 to 9 cents for a new widget, by the model.
2. Shorten what the app tells Claude about Layers. It is the largest part of the difference. Jeremy asked that Layers should not
   jeopardize the convenience of building with AI, and that it should build faster (#503, 2026-12-16, 7:54 AM ET). The middle
   maker took 1.8 minutes in Layers and 1.55 in Python, which doesn't settle that question.
3. Mend the refresh button: no button on a widget with nothing to fetch, and layers that keep clear of it (T-12526). A widget made from the chat
   starts with the button (`documents/app/ai-edit.md`, "Adding a part to any project"), and nothing tells Claude when to take it
   away. It did so in five of the ten, and left it in three that fetch nothing (5, 8, 9). (T-14196 did the first half on 28 December: no such
   button to begin with, and Claude is told when to add one.)
4. Say what a date's value must be (a moment with its time and zone, or Unix seconds), so that a date never shows raw.
5. Say in the general instructions what the function under `@widget.timeline_provider` is given: the date and the state.
6. Draw a view given to `container_background`, or say no to it.

**What this still doesn't settle** is listed under "What ten ideas can't settle". Most of all: no phone and no real key were used,
and changes to a widget that is already there were not measured.

## Afterwards: the instructions, shorter (T-14195)

Idris, on 2026-12-27, for proposals 2, 4 and 5. Everything above is about the app at 35749c62da; the scripts in `layers-or-python/` now follow
the app as it is since this change. Three of the ten ideas were made again with the new texts on 28 December: what came of it is at the end
("Three of the ideas again").

- The rules for a design say what a date's value must be, and the general instructions say that the function under
  `@widget.timeline_provider` is given the date and the state. Both were checked against the runtime's code. This made Python's
  instructions 332 characters longer.
- A style row that many blocks take is described once, in a named group, instead of at nearly every block.
- Eight parts of the rules (charts, boards, patterns, letters as shapes, moves on a tap, settings, Control, Python layers) go only when
  a request needs them. How the app knows, and what happens when it guesses wrong, is in `documents/app/ai-edit.md`, "The parts, when they
  are needed". No rule was dropped.

### Characters given, and what they do to the price

By `count.py`, unchanged, as in the table above: "given" is the instructions, the tools and the request. The price is the same modelled one, for the
same twenty makers' work from their own logs, with only the length of the instructions and tools changed. So it is what that work would
have cost with the new texts, not what new work costs.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Characters given, and what they do to the price, scrolls sideways" data-n="6 10" style="--tw:1165px" markdown="1">

| Idea | Parts sent with the request | Layers, given: before | after | Price: before | after | Python, given: before | after | Price: before | after |
|---|---|---|---|---|---|---|---|---|---|
| 1 Date | settings | 91,408 | 70,910 | 11.4 cents | 9.2 | 25,224 | 25,638 | 4.2 cents | 4.2 |
| 2 Lisbon | settings | 91,393 | 70,895 | 12.3 | 10.5 | 25,209 | 25,623 | 6.4 | 6.4 |
| 3 Flowers | settings | 91,410 | 70,912 | 26.2 | 24.4 | 25,226 | 25,640 | 4.8 | 4.8 |
| 4 Sailboat | settings | 91,357 | 70,859 | 9.0 | 7.4 | 25,173 | 25,587 | 4.0 | 4.0 |
| 5 Water | settings | 91,421 | 70,923 | 10.6 | 8.8 | 25,237 | 25,651 | 4.4 | 4.4 |
| 6 Weather | settings | 91,827 | 71,329 | 14.6 | 12.4 | 25,643 | 26,057 | 4.1 | 4.2 |
| 7 Trains | settings | 91,932 | 71,434 | 14.1 | 11.8 | 25,748 | 26,162 | 5.1 | 5.1 |
| 8 Calendar | board, settings | 91,390 | 73,511 | 14.9 | 13.0 | 25,206 | 25,620 | 4.6 | 4.6 |
| 9 Habits | settings | 91,433 | 70,935 | 14.9 | 12.9 | 25,249 | 25,663 | 5.8 | 5.8 |
| 10 Cities | settings | 91,431 | 70,933 | 11.0 | 9.0 | 25,247 | 25,661 | 4.6 | 4.7 |
| **The middle** | | 91,416 | 70,928 | 13.2 | 11.2 | 25,232 | 25,646 | 4.6 | 4.7 |

</div>


- **Layers is given about 22% less** (20% for the calendar, whose words also bring the board). Of that, the app's own text went from 88,442 to 67,862
  characters. The study's own tool list grew by 82, for the new tool `builder_part`.
- **Layers to Python, pair by pair:** 2.8 times the characters instead of 3.6, and 2.2 times the price (1.6 to 5.1) instead of 2.7. It is still
  higher in 10 of 10, so the bar for "considerably more" is still passed. The gap by the middle of ten is 6.5 cents instead of 8.6.
- **Nine of the ten designs use only parts that would have gone with the request.** Idea 9 is the other: its design uses a board and nothing in its
  words says so. Claude would have asked for that part, or been given it with the answer to its design: about 2,750 characters and 0.2 cents
  more, which aren't in the table.
- The words that call for a part were chosen with these ten requests known, so this says little about other people's requests.

### Three of the ideas again

Six new makers on 28 December, both ways of:

- **Idea 1, the date.** In Layers it showed the bare "2026-12-29", and it is what the sentence on a date's value is for.
- **Idea 8, the calendar.** Its words bring the board part.
- **Idea 9, the habits.** It needs the board part and its words don't bring it.

In Python all three failed their first check on the function under `@widget.timeline_provider`, which is what the other sentence is for.

What would count, written down before the start and left as it was:

- The date in Layers shows the weekday and the month in words (`look.py`'s facts).
- No Python maker's first check fails because of what that function is given.
- In idea 9, if the design uses a board, `calls.jsonl` shows how the part came: asked for, or with the answer. Either is right. A design that ends
  wrong in something that part says means the part goes back to what everyone gets.
- All six draw and pass the facts they passed before. One that doesn't is read by hand first: three ideas can't tell the texts from a maker's luck.
- The prices stand beside the table above and settle nothing by themselves.

**What came of it.** All six ran, drew and passed every fact, and neither of the mistakes that the new sentences are for came back. Layers
still cost more: 2.95 times Python by the middle of three. And Maren, blind again, preferred the Python one in all three.

Against what was fixed:

- **The date shows words.** The Layers widget says the weekday and the month: "Tuesday", "29", "December" on the pictures, which are drawn for
  Tuesday 29 December, and "Monday", "28", "December" in its maker's own check, which ran at Monday 28 December. The first time it showed
  "2026-12-29" three times.
- **No Python maker failed a first check.** All three wrote the function under `@widget.timeline_provider`, and all three gave it the date and
  the state. The first time all three had written it with one argument.
- **In idea 9 Claude asked for the board part itself**, before it wrote its design. The finished widget passes every fact, the taps too.
- **All six draw and pass their facts.** The first time the date in Layers missed two of its three.

One thing went wrong on the way: in idea 9 in Layers, the app refused to connect the data, because "habits.py never names day1, so read() can't
return it". The check that followed ran, but showed "--" in place of every value. The maker rewrote its file and the second check showed them. The count
calls that no first try and no failed check. This maker's forerunner had one refusal too.

The old numbers are the first study's, for the same three ideas; the new ones are counted by the same `count.py`:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Three of the ideas again, scrolls sideways" data-n="6 7 8 9 11" style="--tw:1014px" markdown="1">

| Idea, way | Given: before | after | Written: before | after | Requests: before | after | Ran at the first check, with nothing refused before it: before | after | Price: before | after |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 Date, Layers | 91,408 | 70,895 | 2,372 | 1,920 | 14 | 10 | yes | yes | 11.4 cents | 8.0 |
| 1 Date, Python | 25,224 | 25,643 | 2,511 | 1,791 | 13 | 6 | no | yes | 4.2 | 3.0 |
| 8 Calendar, Layers | 91,390 | 73,496 | 6,268 | 9,008 | 15 | 9 | yes | yes | 14.9 | 10.4 |
| 8 Calendar, Python | 25,206 | 25,625 | 3,919 | 3,966 | 11 | 4 | no | yes | 4.6 | 3.5 |
| 9 Habits, Layers | 91,433 | 70,920 | 15,678 | 26,874 | 10 | 15 | no | no | 14.9 | 18.7 |
| 9 Habits, Python | 25,249 | 25,668 | 6,345 | 5,307 | 14 | 6 | no | yes | 5.8 | 4.2 |

</div>


- **Five of the six cost less than before, and the gap between the ways did not close.** Layers to Python is 2.7 times for the date (2.7 before),
  2.95 for the calendar (3.25 before) and 4.45 for the habits (2.6 before). The middle of these three went from 2.7 to 2.95. Python got cheaper
  too: with no failed check to mend, its makers took 4 to 6 requests instead of 11 to 14.
- **The habits in Layers cost more than before, although Claude was given less:** 18.7 cents. The table above reckoned 12.9 for the old work with the new texts.
  This maker wrote 1.7 times as much as the first one and took 15 requests instead of 10. That is more than the shorter texts saved.

Maren's words, whole, are in `result/again-judgement.md`; the counts, the facts and the key are beside them (`again-*.json`). The pictures
are `pairs/again-*.png`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Three of the ideas again, scrolls sideways" style="--tw:582px" markdown="1">

| Pair | Better | How sure | Why |
|---|---|---|---|
| 1 Date | Python | slight | its accent color stays in dark; the Layers one's goes gray |
| 8 Calendar | Python | clear | in Layers a refresh button nobody asked for touches the Sunday "S", and today is only a gray disc in dark |
| 9 Habits | Python | clear | in Layers the refresh button covers the end of "Tap a day to tick it"; Python has a color for each habit |

</div>


For pairs 8 and 9 the one change she would make to the Layers widget is to take the refresh button away. These six were made just before T-14196,
which does that: a widget made from a chat now starts without the button. None has been made since.

**What three ideas can show.** That Claude can use the new sentences: no maker that could have made either mistake made it. For the
function that is more than luck would easily give: eight of the ten first Python makers had failed on it, and none of these three did. And that
Claude can find a part it wasn't sent, once.

**What they can't show:**

- How often. One maker each, and the texts were written with these faults known, on ideas picked because they had failed. Other requests may fail
  in other ways.
- That Layers got cheaper or dearer to use beside Python. The price of one idea moves by several cents with the maker, as the habits show.
- That Python looks better. It is one judge and three pairs. Layers was A in all three, by the lot, so a liking for the second picture can't be told
  apart. The refresh button was in two of the three, so it is mixed up with the way itself, and it hints at which one is Layers.
- That a phone or a real key does the same. None was used. No picture shows a ticked day.

The steps, for the next time, from the repository's main folder, with a new empty folder outside it for `<parent>`:

1. `python3 pywidget/docs/research/layers-or-python/briefs.py <parent> 1 8 9` makes the six folders, draws by lot which maker makes what, and writes
   `<parent>/briefs/m01.txt` to `m06.txt`.
2. Give each brief, word for word and alone, to a new Claude Code agent on the `sonnet` choice at medium effort, the two of a pair at the same time. The brief says
   to use no other agent and no adviser.
3. `python3 pywidget/docs/research/layers-or-python/count.py <parent> <parent>/count.json` gives the counts and prices.
4. `python3 pywidget/docs/research/layers-or-python/look.py facts <parent> <parent>/facts.json` gives the facts.
5. `python3 pywidget/docs/research/layers-or-python/look.py draw <parent> <pictures' folder> <key file outside it> 1 8 9` draws the three pairs as A and B. Maren
   judges them as before. A folder name that doesn't say what is compared mends what made the first judging only partly blind.
{% endraw %}

</div>
