---
layout: "default"
title: "Review of the code behind Python pieces"
section: "documents"
description: "Verdict on da74fafdf8: yes, the app&#x27;s Python code on this branch may land. Odalys, 2026-12-24. It is the only change to the code since my yes on 749aa4d656. The earlier readings, mine included, missed the bridge suite\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/review.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/python-pieces/review.md</code></span></div><h1>Review of the code behind Python pieces</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
## The last change before the landing

**Verdict on da74fafdf8: yes, the app's Python code on this branch may land.** Odalys, 2026-12-24. It is the only change to the code since my yes on 749aa4d656. The earlier readings, mine included, missed the bridge suite: nobody had run it, and one of its tests was red.
- **The mend is honest.** `import pywidget_ui` loads neither file, and nothing a widget draws with imports them. Loaded by hand, they now bring only `_same.py`; before, also `_ast`, `threading` and `warnings`. `_ast` loads only when a place's name is asked for. The test reads only imports at the start of a line, so it can't show this itself.
- **`going_on` is no worse than before, and better once:** a <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">generator</span> that goes on in another thread is found now. Two wrong answers are as old as the code: a `with` held at a `yield` or `await` counts as ended, and with another thread calling without pause, 2 to 18 of 100,000 answers were wrong in four runs (before the mend: 17 to 30 in three). Either lets a second recording end the first. Nothing in the app records yet.
- **Class names and the two small classes:** no two kinds of node share a name, and nothing uses what the named tuples lost. `Restyled` still unpacks, compares, copies and pickles.
- **Can wait for T-12826:** the tests stay green if `going_on` looks only in the asking thread, or says no where frames are refused. It needs a test with a second thread, one with frames refused, and one that a drawn widget loads neither file.
- **Green on 3.13:** bridge file 19, places 23, restyle 28, module size 3, following 53. **Not checked:** the rest of the bridge suite, the widgets and app_sources suites (the Operator's), 3.15, an iPhone, memory in the widget itself.

## The reading for the landing, after the mend

**Verdict on 749aa4d656: yes, the app's Python code on this branch may land.** Odalys, 2026-12-24. I read only the change since 3b4f5b5fb9; the reading of that commit is below.
The two lines do only what they should. With no new drawing nothing raised an error or was quiet, in the test and in my own cases; without either line, the new test goes red. "Can only turn a quiet answer into 'to check'" is true now, and so are the new lines on speed and the count of 104.
Green on 3.13: following 53, places 23, restyle 28, module size 3. Not run by me: the 53 on 3.15.0, the full host suite, an iPhone.
For T-12826, older than the mend: `judge` (line 706) raises `ValueError` when a place comes with an empty list as its old drawing and a new drawing is given. `drawing` never makes such a list.

Odalys, 2026-12-24, on commit 3b4f5b5fb9 (code: 2949a6cd52). **Verdict: no, for one word.** My two cases are closed, but the mend brought a new crash. With that word and a test for it, and green tests, my answer is yes; only that change need be read again.

- **Mend before it lands: `places.py` 629, `its_own`.** `follow` with the old drawing and no new one raises `TypeError: argument of type 'NoneType' is not iterable`, on any ordinary piece. The top of the file allows that call ("when the app has them"), and the code before the mend answered "check". It is what the app has when the edited code stops with an error. In a copy, `in (drawn or ())` in place of `in drawn` gives "check" again, and `Own` and `Rules` stay green. No test makes this call.
- **My two cases are "check" now**, through `elif`, two `if`s and the helper, with the title edited or not. With the old `places.py` under the new tests, all five new tests go red, my cases with "quiet" where "check" is due.
- **I found no new way to a quiet change on another call.** I tried 23 kinds of twin, 21 of them with the title edited too: in loops, in helpers one and two deep, lambdas, classes, nested and decorated functions, other files. One was quiet, and it stays on its call: `L[0]` that became `L[1]`, of a list filled by one call.
- **The case left open** came up once in 1,500 random edits (the builder's script, my seed): 126 quiet answers judged, 1 wrong. It was a line deleted and one with the same words added, as point 10 of matching.md says, plainly and truly. I agree it needn't hold the landing.
- **Unusual shapes:** 15 tried (no steps, a step no text has, a file missing on either side, empty drawings, fingerprints). Only the one above raises an error.
- **Time, for T-12826:** 300 lines in one function, 902 places: 460 ms became 730, 610 became 1,120, and 390 became 950 when all say the same. No fault at that size on a Mac; not measured on a phone.
- **The pages are true** on the counts: 72 and 425 by the test, 73 and 390, 276 and 794 by my own run of the builder's script. One sentence isn't, until the word is in: that the mends "can only turn a quiet answer into 'to check'".

**Run, all green:** on 3.13, places 23, restyle 28, following 52, module size 3; on 3.15.0, following 52. **Read:** the change since 6bd281df0d, the class `_Follow`, and the pages' change. **Not read again, unchanged since my first reading:** the other three Python files, the other two test files, settings.md. **Not checked:** the full host suite, an iPhone, the bridge, threads, Python 3.9, the full sweep of machine edits, and the design pages and pictures beside the code.

## The reading for the landing

Odalys, 2026-12-24, on commit 0ad84763e5. I wrote none of the code or its tests; I ran and judged the second <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> test. **Verdict: no, not yet.** One ordinary edit, a single number, can still move a change to another call and say nothing. The app calls none of this, so nobody is hurt today.

**Mend before it lands.** Below, `r` is a list drawn in one stack, Water is 8 and Books is 15. All of it was run.

1. **`places.py` 576-584 and 910: found by its spot alone, and quiet.** `if WATER >= 8:` adds `ui.Text("Done")`, `elif BOOKS >= 10:` adds the same. Change the 8 to 10: Water's change goes to Books' "Done", another call, quietly. With two `if`s, goals 8 and 20 that both become 10 do it too, with nothing exchanged. Those are the numbers of point 2 of the first reading, which the second calls mended. It is mended only when something else in the widget changes as well. A warning sign for rain, then for wind, does the same.
2. **`places.py` 454-456 and 911: the same through a helper, even when the title is edited too.** Both lines add `badge("Done")`. `_carry` takes the other `badge` call, as the only one drawn that ends in the same text, and calls it "by_calls".

**This is worse than the open case 9.** There the change stays on the same call. Here it leaves it, and matching.md promises that quiet means the same call. So its "One way to a quiet wrong answer is still open", the README's "One such case", and lines 26-28 of `places.py` are not true today.

**A mend that works in a copy:** on line 910, after `alone(k)`, add `and _carry(k, self.moved, None) == to`. Every case above is then "check". In the 76 edits, 78 quiet and 419 check become 76 and 421; the other 46 tests stay green. It needs a test for each of the two points, the new counts, and the pages put right. Case 9 stays open.

**Can wait for T-12826:** five more changes of what a piece is about that stay quiet and aren't in matching.md's table: through `functools.partial`, a `global` set in a function, a comprehension's `if`, `setattr`, or a dictionary filled by a helper. The change stays on its call.

**What held.** All eight files are new, and drawing a widget loads none of the four modules. Nothing in them sends, runs, writes or deletes; the one `open` reads the script's own files. I found no secret, personal data or copied notice in the change. 55 malformed or extreme values given to `_restyle.py` on each of five pieces raised no error, and the drawing given in was unaltered.

**Run, all green:** on 3.13, places 23, restyle 28, following 47, module size 3; on 3.15.0, the first three.

**Read whole:** the four Python files, the three test files, matching.md, settings.md, this page. **Skimmed:** the README's long lines, and the start of `places_follow_judged.json`. **Not checked:** an iPhone, the bridge, threads, Python 3.9, the full host suite, the full sweep, speed, and the other pages and pictures that land with the code.

## Third reading

Idris, 2026-12-24, on commit 1c1257ec39. I wrote none of it. **Verdict: yes, it may land.** My line is in, the five tests hold my cases, and nothing in the app calls this code yet. It isn't ready to be called: see "Still owed".

- **The change since a6cb286023:** that line (`places.py` 910, in a shorter form that means the same), the docstring of `unchanged`, five tests, and the counts 78 and 419. Nothing else in the code or the tests.
- **The tests fail for the right reason.** In a copy I took the mend out: four of the five went red, each with "quiet" where "check" is due, and the counts went back to 81 and 416. Then I took out `why == "by_calls"`: only the fifth went red, "Leader" and "Behind" quiet. With no fault, all 47 are green.
- **The docstring of `unchanged` is true about an `if` around the call, but it doesn't say enough.** "Their values read the same" is too much for a default value: `n=LOW` became `n=WIND`, and the answer was still quiet. An `if` around an assignment *is* read. The table in [matching.md](matching.html) has it right. Mend the words together with point 10 there.
- **The case left open is still open** (matching.md, "What is owed", 9). I ran it: Water's change goes quietly to Books' "Done". I still agree it needn't hold the landing. It takes two changes in one edit, nobody can meet it before the app calls this, and it is written down for T-12826.
- **Nothing found that a landing must not carry.** The four Python files are new, and no other file of the app's Python changes. They write no file and use no network; `_places.py` only reads the script's own files. The tests write in temporary folders. I searched the whole change for keys, addresses, phone numbers and copied notices: only the made-up keys in the tests. Git tracks no `__pycache__`.

**Run, on a Mac with Python 3.13.18, all green:** places 23, restyle 28, following 47, module size 3. Also six that look at every bundled file or its words: bundled clean 3, limits 10, standard library 74 and 24, names in copy 11, Pro grants 16.

**Still owed before the app calls it:** points 9 to 11 of "What is owed" in matching.md (the open case, what `unchanged` doesn't read, the seven faults no test catches), and a run on an iPhone, with the app's bridge and its real threads.

**Not checked:** the full host suite, Python 3.9 and 3.15 on this commit, and the design pages and pictures that land beside the code, which I only searched.

## Second reading

Idris, 2026-12-24, on commit a6cb286023. I wrote none of it. **Verdict: not yet.** One mend is only half done: after one ordinary edit, a change can still move to the wrong piece and say nothing. The mend is one line, plus five tests. Recording, settings and speed are sound. The app calls none of this yet, so nobody is hurt today. All cases below were run, on a Mac with Python 3.13.

### Mend before it lands

1. **`places.py` 910: when the whole widget draws the same, look-alikes aren't minded.** `unchanged` (602) reads a call and its values. It doesn't read what stands around the call. So these go quietly to the wrong piece:
   - Two alerts, both showing: `if RAIN: rows.append(ui.Image.symbol("exclamationmark"))`, then the same for `WIND`. Exchange the two `if`s, and rain's change is on wind's sign.
   - `def pair(a, b)` becomes `def pair(b, a)`, called as `pair(HOME, AWAY)`, both 0. The same with two exchanged default values.
   - `from scores import HOME as A, AWAY as X`, the two names exchanged. The same when `scores.py` exchanges its own two lines, or a `match` exchanges its names.
   - `first = Row(HOME)` and `second = Row(AWAY)` exchanged, with `first.view(), second.view()` left as they were (`made_from.py` 210).

   **The mend:** `(same or why == "by_calls" and …` becomes `(same and alone(k) or why == "by_calls" and …`. I tried it in a copy: every pair above is then "check". It costs 3 quiet answers in the 76 blind edits: 81 quiet and 416 check become 78 and 419. The aimed edits don't change. The counts in the test and in matching.md must follow.
2. **Tests to add:** the four cases above by name, as no test has them today. The fifth is for the same line's `why == "by_calls"`: I took it out and all the tests stayed green. This case fails without it: `Text("Ann"), top, Text("Ben"), low` in one stack, where `if A > X:` sets `top` to "Leader" or "Behind", and `if X > A:` sets `low`. Turn both `>` into `<`.

### Before the app calls it

- **The line above doesn't close this one.** Two `if`s each add "Done", and only Water's shows (Water 8, Books 15). Exchange the `if`s and make both goals 10: Water's change goes quietly to Books' "Done". It takes two changes at once, so I don't hold the landing for it.
- **matching.md line 13 promises too much.** It says everything a piece is made from reads as before. A changed condition (`if COLD:` to `if WET:`), a changed default value, `from sky import later as word`, or a local name that hides the module's own (`made_from.py` 180) all stay quiet. The change stays in the same spot, but what the piece shows is another thing. `unchanged` should read conditions, loops, parameters, imports, `match` names, a method's object, and names by scope. Until then, correct the page.
- Seven planted faults that no test caught. In `places.py`: the RecursionError catch in `follow` taken out, `if not lone:` (781) always true. In `made_from.py`: the tests of an `if` not read, attributes not followed, another file's names not followed, "renamed" never said. In `_places.py`: the `except` of `__enter__` taken out; that one is harmless, as the next recording takes over. I didn't run the class of machine-made edits against them; it may catch some.

### The first reading's points


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The first reading&#x27;s points, scrolls sideways" style="--tw:767px" markdown="1">

| Point | Now | Does a test fail without the mend? |
|---|---|---|
| 1, matched by position | Half: exchanged calls are right, the cases above aren't | Yes, for the half that is done |
| 2, by the drawing alone | Mended | No, see 2 above |
| 3, a stop between lines | Mended. I raised a stop at each of 108 places: recording stayed on after two, and the next recording always put it right | Yes |
| 4, a very long chain | Mended: 480 are read, 600 and 1,200 give "no places" and still draw | Yes, except in `follow` |
| 5, typed text | The page was corrected, not the code. Honest | Not needed |

</div>


From "can wait": renamed functions, halving in `_restyle.py`, `10**400`, unequal lengths and `taken` are mended. The lock and the Python version are written down. I didn't look again at settings.md's `changed()`.

### What held

- Renumbered rows, a removed first or middle row, exchanged names and "Done" twins in a flat list: nothing quiet and wrong.
- 300 lines with 151 places: 0.06 s to read, 0.08 s to match. 300 look-alike texts: 0.41 s. 320 values all moved: 0.49 s.
- No key, personal data or copied code. The keys in the tests are made up.
- On 3.13, green: places 23, restyle 28, following 42, module size 3, Python layer 24. On 3.15.0, green: 37 of the following tests, and 45 of places and restyle.

### Not checked

An iPhone, the app's bridge or its real threads. Python 3.9 this time. The full host suite: it had started but not finished when I wrote this. The class of machine-made edits against my planted faults. The second blind test, which I didn't open.

## First reading

T-12795. Idris, 2026-12-24, on commit 777da03a90. I wrote none of it. **Verdict: not yet.** Recording and settings are sound, but the matching can put a change on the wrong piece and say nothing. The app calls none of this yet, so nobody is hurt today.

Paths: `places.py` is in `pywidget_builder`, `_places.py` and `_restyle.py` are in `pywidget_ui`. "Run" means I saw it happen, on a Mac with Python 3.13.

## Mend before it lands

1. **`places.py` 510-515 and 647: a widget that draws the same is matched by position alone.** `ui.Text(str(HOME)), ui.Text(str(AWAY))`, both 0, lines exchanged: Home's colour goes to Away, quietly. Two empty progress bars do the same. Matching by the calls gets both right. Ask, or say "check", when the two ways disagree or two pieces look alike. Run.
2. **`places.py` 542-553 and 649: a piece found only by what it draws can be quiet.** Water says "Done" from 8, Books from 20. Both goals become 10, and Water's change goes to Books' "Done", quietly. A tick symbol does the same. This road should never be quiet on the drawing alone. Run.
   The blind test's three wrong quiet answers (`allotment`) share the cause: the same look isn't proof of the same thing. I had proved 1 and 2 before I read it. [rules.md](rules.html) 4.1 and 4.4 have the same holes, so mend them too, and add a test for each case.
3. **`_places.py` 121-150: a stop at the wrong moment leaves the recording on.** The app stops a slow script with an exception that can land on any line. Between the lines of `__enter__` or `__exit__`, it leaves the changed functions in place, and every later recording fails with "already". I placed the exception by hand; I haven't seen the app do it.
4. **`_places.py` 52-65, `places.py` 90-116: a very long chain breaks the reading.** 600 `.line()` calls on one chart draw today, but the table and the matching raise RecursionError (480 are fine). Catch it, and answer "no places". Run.
5. **`places.py` 142 and 157-158: matching.md line 67 promises more than the code does.** Text typed in a call that draws nothing is left out when it is a plain argument. Inside some larger expressions it still leaves a sealed mark. The text isn't readable, and a guess can only be tried by someone who also has the phone's secret. Close it, or correct the page. Run.

## Can wait, but before the app calls it

- `places.py` 299-301: time grows about 20 times when the renamed functions double: 40 take 0.2 s, 80 take 3.2 s of processor time. With 250 I had no answer when my run ended.
- `_restyle.py` 396-409: if one change makes a drawing the check refuses, 300 changed pieces take 4.1 s. Halve the list instead of going one by one.
- `_restyle.py` 168 and 386-387: a size of `10**400`, or a piece's changes that aren't a dictionary, raise an error where a refusal is due.
- `places.py` 444: a table and a drawing of different lengths are paired without a word, so names shift. Raise instead.
- `places.py` 551: nothing tests `now[0] not in taken`. I took it out and all the tests stayed green.
- `_places.py` 122 and 144: "is one on?" and "turn it on" are two steps with no lock. Read only.
- settings.md's proposed `changed()` trusts any recording that is on, even another folder's, and would then skip the changes silently. Read only.
- The pages and tests say the app has Python 3.13. It has 3.15.1 (`ios/scripts/fetch_python.sh` 7).

## What held

- The three test files pass on 3.13, 3.15.0 and 3.9 (3.9 skips what needs newer Python).
- Record, change, save as JSON, edit, match, change again, edit again: the names agree all the way.
- Threads turning the recording on and off, and drawing meanwhile: 12,000 turns, never left on.
- 3,000 pieces in a loop: a 9 KB table in 7 ms. The drawing given to `_restyle.py` is never altered.
- I planted 37 faults in a copy, one at a time. The tests caught 36; the other is in the list above.

## Not checked

An iPhone or the app's bridge, on any point. The app's real threads. All 151 study scripts again, and the pages' own numbers. The full host suite: it waited 15 minutes for a slot and never started. Five more planted faults, all for `_restyle.py`: I ran out of time.
{% endraw %}

</div>
