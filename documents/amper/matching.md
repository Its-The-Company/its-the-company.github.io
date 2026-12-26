---
layout: "default"
title: "A script was edited: which piece does each change belong to now?"
section: "documents"
description: "The first blind test failed on this code. On 40 fresh edits and 12 aimed ones (results), 3 of 43 quiet answers in the aimed edits were wrong (the limit is 0), and 188 of 216 places were found after a small edit, 87.0%\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/matching.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/python-pieces/matching.md</code></span></div><h1>A script was edited: which piece does each change belong to now?</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, T-12795, 2026-12-24. Code: `pywidget_builder/places.py`. Test: `tests/builder/test_places_follow.py`. The app doesn't call it yet, and nothing here has run on an iPhone.

**The first <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> test failed on this code.** On 40 fresh edits and 12 aimed ones ([results](blind-results.html)), 3 of 43 quiet answers in the aimed edits were wrong (the limit is 0), and 188 of 216 places were found after a small edit, 87.0% (the limit is 9 in 10). A [review](review.html) then found two more ways to a quiet wrong answer. The rules below were changed for both. **A second blind test on 38 new edits then passed every limit a Mac can test** ([results](blind-results.html)). **`fresh/`, the scripts of the first one, has been read since and no longer counts as fresh.**

Someone makes a title red in Layers, then edits the script. The app has to find the title again, or say it can't. **A change put quietly on the wrong piece is the worst result, so when in doubt it asks.**

## The four answers


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The four answers, scrolls sideways" style="--tw:724px" markdown="1">

| Answer | When | What the person sees |
|---|---|---|
| **quiet** | Its own calls and the values they name read as before (see below), its own calls lead to it and have no undrawn twin (see "Which call is its own"), nothing else in the widget draws the same, and either the whole widget draws as before, or this text or symbol does and its row is unchanged | Nothing |
| **check** | Found, but not as surely as that | The change is back on, and listed to be checked |
| **ask** | Not sure | Up to four likely pieces, the likeliest first |
| **gone** | No piece was found that it could be, and no call of its own. It can still be drawn: a piece made by `map` has no place, and a loop's place may belong to its other pieces | "PyWidget can't find this piece", and why that may be |

</div>


Each answer has a short reason (`WHY`). The words are Maren's, in [settings.md](settings.html) with when each one shows.

## The rules, in order

**Two rules find a piece:**

1. **By its call.** The old and the new code's calls are lined up, function by function. A call must have the same words, or be the only one of its kind left over. A stack must still hold what it held. A renamed function, or a call moved to another function of the same file, is followed.
2. **By what it draws.** If rule 1 found nothing, and one old and one new piece alone draw the same words or symbol in the same look, they are the same piece. A figure alone is not enough: a low of 9 is not a gust of 9.

**The same look is never proof of the same thing.** A piece found by its look alone is told, never quiet. If the whole widget draws the same, each piece is the one drawn in its spot, unless its call stands elsewhere now: two scores that are both 0 and changed lines follow their calls, or are asked about.

**Which call is its own.** Quiet needs all of these; without one of them the answer is "to check":

- The lined-up calls themselves lead to the new place, in functions of the same names. Its spot in the drawing, or being the only call drawn that ends the same way, isn't enough. `if WATER >= 8` and `elif BOOKS >= 10` each add "Done"; make the 8 a 10, and Books' "Done" stands where Water's stood.
- No twin is left undrawn. A twin is a call in the same function that reads the same, with all that is said on it. Only the order tells twins apart, so when two branches are exchanged the order points at the wrong one. When both twins are drawn, as "Water" in the small size's branch and in the medium's, what each draws tells them apart.
- It draws the same in the same widget sizes.

So a second goal that says "Done", added under the first, now puts the first one's change on the list to check, though nothing happened to it.

**What a call is made from** (`made_from.py`) is read too: the names in it, followed to where they get their value. New numbers in the same list are the same piece, told. Another variable, or two values that changed places, may be another piece, asked. By fingerprints alone this can't be read.

**What stands around a call is not read.** So quiet promises that the change is on the same call, which draws the same now. It doesn't promise that the piece is still about the same thing.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The rules, in order, scrolls sideways" style="--tw:640px" markdown="1">

| Read | Not read |
|---|---|
| The words of the call, of all that is said on it, and of each call on the way down to it | The condition a call stands under: `if COLD:` that became `if WET:` |
| The values of the names in them, through plain assignments and the arguments a helper is called with | A loop whose variable the call doesn't use: `for _ in ONE` that became `for _ in TWO` |
| The list a loop runs over, when the call uses the loop's variable | The order of a function's parameters, and their default values |
| The `if` around an assignment to one of those names | What an `import` line brings in under a name (`from sky import later as word`), and the names a `match` gives |
| | The object a method belongs to: `row = Row(HOME)` that became `Row(AWAY)`, with `row.view()` left as it was |
| | Which of two values of the same name counts, when a local one hides the module's own |
| | What `functools.partial` was given: `partial(line, LOW)` that became `partial(line, WIND)` |
| | A `global` that a function sets |
| | The `if` of a comprehension: `for n, a, b in ROWS if a` that became `if b` |
| | What `setattr` puts on an object |
| | A dictionary that a helper fills |

</div>


Each line on the right stays quiet today when the piece draws the same, nothing else does, and its call has no undrawn twin. The change stays on its call. If something else draws the same, the answer is "to check": that came with Idris's [second reading](review.html). The last five lines are Odalys's, from the reading for the landing; I ran one case of each, and all five are quiet.

**The rest only take back what was found, and ask instead:**

3. It doesn't show in the same widget sizes as before.
4. Two old pieces ended on one new piece.
5. It draws none of its old words, and is made from something else, or another piece draws those words now.
6. It draws what *another* piece drew before (two names that changed places).
7. It is a bar or gauge whose value comes from something else now.
8. It has no words and draws something else, and is made from something else; or a second piece like it stands beside it now.
9. It is made by a renamed function that draws another thing now.
10. It is a shape or stack made by a helper, and the words beside it were asked about or are others now.
11. It is a stack, and nothing that was in it is in it now; or it was one row and holds all of them now.
12. **It stands in a row, and something in that row stands elsewhere now.** Then all of the row is asked about, its number too: "Bed 1" beside the kale is not "Bed 1" beside the leeks.
13. It was found by its look, on a place whose own piece is found nowhere.

Rules 9, 12 and 13, and "made from" in 5, 7 and 8, are new since the blind test. None names a script, a word or a number from the test sets.

## The numbers

Measured on a Mac with Python 3.13. "Right" means as read by Idris, Odalys and me, who all worked on this.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The numbers, scrolls sideways" data-n="2 3 4 5 6" style="--tw:812px" markdown="1">

| With both drawings | Places | Quiet | To check | Asked | Gone | Wrong |
|---|---|---|---|---|---|---|
| The 76 edits, before | 739 | 242 | 281 | 185 | 31 | 0 |
| Before the second reading's mend | 739 | 81 | 416 | 212 | 30 | 0 |
| Before the landing's mend | 739 | 78 | 419 | 212 | 30 | 0 |
| **now** | 739 | 72 | 425 | 212 | 30 | 0 |
| The 26 edits written to fool it, before | 190 | 41 | 60 | 83 | 6 | 0, and 1 in doubt (to check) |
| **now** | 190 | 15 | 85 | 86 | 4 | 0, and 1 in doubt (to check) |

</div>


Six matches of the aimed edits are new. I read them alone, and counted them right.

**The first blind test's scripts, seen by now and so no proof** (first scene, against its answer sheets):


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The numbers, scrolls sideways" style="--tw:513px" markdown="1">

| | Before | Now |
|---|---|---|
| Small edits found | 188 of 216, 87.0% | 208 of 216, 96.3% |
| Middling edits found | 177 of 224, 79.0% | 163 of 224, 72.8% |
| Rewrites found | 4 of 97 | 2 of 97 |
| Aimed: quiet, right and wrong | 40 and 3 | 22 and 0 |
| Aimed: told, right and wrong | 91 and 5 | 92 and 0 |

</div>


- **The price: far fewer quiet answers, 72 where there were 242.** Most went to "to check". Fewer pieces are found in the 76 edits, 497 and not 523 (the plan had 528), and in middling edits.
- **The machine's edits**, eight kinds over 126 scripts: 6,863 right, 214 asked, 161 rightly gone, 0 wrong (before: 6,843, 234, 161, 0). The everyday test does one script in three; `--table` does all.
- The time for one edit was 4 to 6 ms at the median before these rules, 20 ms at most. I haven't timed the new ones. With 120 renamed functions an answer comes in under 3 seconds of processor time; past 30 by 30 they are asked about and not compared.

**These sets are known, and the rules were changed after seeing them. They show that nothing got worse, no more.** The [second blind test](blind-results.html), on new edits, is the proof there is: 0 of 73 quiet and 0 of 390 told answers wrong, 304 of 326 places found after a small edit.

**That test ran on the code before the last two mends** (a6cb286023). Both only add conditions to "quiet" and touch nothing else, so they can only turn a quiet answer into "to check". `fresh-2/` has been read by now and is no longer fresh.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: The numbers, scrolls sideways" data-n="3 4 5 6" style="--tw:633px" markdown="1">

| The second test's edits | Places | Quiet | To check | Asked | Gone |
|---|---|---|---|---|---|
| The blind run, first scenes | 523 | 73 | 390 | 55 | 5 |
| Counted again after the second reading's mend, and after the landing's, by the builder | 523 | 73 | 390 | 55 | 5 |
| The blind run, the other scenes | 1,250 | 293 | 777 | 166 | 14 |
| Counted again after the second reading's mend, by the builder | 1,250 | 278 | 792 | 166 | 14 |
| And after the landing's, by the builder | 1,250 | 276 | 794 | 166 | 14 |

</div>


In all 1,773 answers, the first mend changed 15 and the second 2, each from quiet to "to check": 14 spacers and 3 rows, in later scenes. Every piece was found in the same place as before.

## Each reason, and the sentence on screen 09

Maren's five sentences are in screens/README.md.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Each reason, and the sentence on screen 09, scrolls sideways" style="--tw:640px" markdown="1">

| The matching's reasons | Her sentence |
|---|---|
| `by_calls`, `by_drawing`, `widget_same` | "Put back. Is it the right piece?" |
| `rival` | "More than one piece could be the right one. Which one is this for?" |
| `hidden`, `not_now` | "PyWidget can't find its piece in what's drawn right now, so it does nothing." |
| `call_lost`, `sizes`, `shared`, `words`, `swapped`, `value`, `same_code`, `helper`, `emptied`, `moved`, `taken`, `another`, `row` | "PyWidget can't tell which piece this is for, so it does nothing." |
| `gone` | "PyWidget can't find its piece in habits.py now, so it does nothing." |
| `not_drawn` | **None fits:** the piece was matched by its code, and no drawn piece has its place. It is "to check", but there is nothing to look at. Its own reason says so by itself: "PyWidget matched this piece by its code, but can't find it in what's drawn right now. Check it when it shows." |
| `widget_same`, `piece_same`, when quiet | None needed |

</div>


`not_now` and `gone` come with no pieces to offer, so "Choose its piece" has to open the whole list there.

## A file changed outside the app

Then the old text and the old drawing are gone. The design keeps **fingerprints**: for each function that draws, the list of its calls, and a short seal (40 bits) of each one's arguments. Never the code.

Everything found this way is to be checked; nothing is ever quiet. The 76 edits: 420 found, 0 wrong. **The aimed ones: 119 found, 29 wrong and 2 in doubt.** With no old drawing, "High" and "Low" that changed places can't be noticed. So the screen must not call these certain.

The fingerprints are a little larger than the code itself: 1.8 KB at the median, 6 KB at most.

## What the fingerprints protect, and what they don't

- **Not in them at all:** what is typed in a call that draws nothing (a web request, its headers, a password check), and constants and default values outside any call. The test types another key all over a script, and what is kept stays the same, byte for byte. **The exception:** text typed in something that is looked up with square brackets (`KEYS["home"]`, `"abc"[0:2]`) in such a call still leaves a sealed mark, because `DATA["high"]` is how a script names what it draws. The mark can't be read; a guess at the text can be tried only by someone who also has the phone's secret. I corrected this page and not the code, because a change there would change every fingerprint.
- **Also left out of drawing calls:** anything that looks like a key: four characters or more with a figure among them, or sixteen or more, unbroken. Colours are the exception.
- **Can be guessed by someone who has the design *and* the secret:** short words and numbers handed to a drawing call. `Text("Ann")` can be found by trying names. So can a password of plain letters under sixteen, or a number, that is typed into a drawing call or handed to a helper that draws.
- **Readable by anyone who has the design:** the names of files, functions and of what is called. Not their contents.
- **So the secret must stay on the phone**, 16 random bytes or more, apart from the design, and out of exports, backups that are shared, and the Gallery. Stored beside the design, it opens the third point to everyone. With another secret, the old fingerprints are refused and not misread.
- A fingerprint of a whole file must be sealed the same way. A plain hash of a file lets a short key in it be tried out.

## What is owed

1. **A better first guess when it asks.** In the second blind test's aimed edits the right piece came first in 14 of 38 lists, later in 20, and was missing in 4.
2. Where the secret is kept, and that no export carries it (task 4).
3. **Always asked, even when it looks easy:** a file that was renamed, and a function moved to another file.
4. Only one moment is compared. A piece that shows only at night is found by its call alone, and is to be checked.
5. By fingerprints alone, answers can still be told wrong (29 of 119 above; the review's cases too). None is quiet.
6. Noticing swapped words after an outside edit. Not built; it needs sealed words of the old drawing.
7. Time and memory on an iPhone.
8. A chain of many hundreds of calls (600 `.line()` in one chart) can't be read: `calls` raises SyntaxError with the file's name, as for a file with a mistake in it. The app must then keep every change as it is, and say so.

**For T-12826, before the app calls this** (from the [second reading](review.html)):

9. **Closed by the landing's mend:** a quiet change that went to another call. It was wider than this page said. Not only two exchanged `if`s with both goals changed did it, but one goal changed, or two branches of an `if` and `elif` exchanged with no number changed, or one function put for another in a list. All are "to check" now, each with a test. I also made random edits of scripts whose lines all say "Done". In 1,500 of them 67 quiet answers were on another goal's line without the mend, and none with it. **In 5,000 others, with the mend, one was:** Books' line was deleted and a line for Pages with the very same words was added, in one edit. To the matching that is one call whose `if` changed, which is point 10. (The one script in seven that also has a title under each goal wasn't judged.)
10. **Still open: the change stays on its call, quietly, and the call is about another thing now.** `unchanged` should also read what the table above lists as not read, by scope. For example, "Done" under Water's `if` and "Finished" under Books': exchange the two conditions and change a goal, and "Done" is Books' now. A line deleted and another put in with the same words, under another `if`, is the same case: there the change is on what a person would call another line.
11. Seven faults, planted on purpose, that no test caught:
    - `places.py`: the RecursionError catch in `follow` taken out; `if not lone:` always true.
    - `made_from.py`: the tests of an `if` not read; attributes not followed; another file's names not followed; "renamed" never said.
    - `_places.py`: the `except` of `__enter__` taken out. Harmless, as the next recording takes over.
12. **It got slower.** With 902 places from 300 lines in one function, an answer takes 730 to 1,120 ms. Before the landing's mend (2949a6cd52) it took 390 to 610. Odalys measured both on the Mac; nobody has on an iPhone.
{% endraw %}

</div>
