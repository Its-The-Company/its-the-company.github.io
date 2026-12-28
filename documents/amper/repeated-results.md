---
layout: "default"
title: "The repeated test, part A: the results"
section: "documents"
description: "T-12827. Wrenna, 2026-12-27. The limits were set on 12-24 in repeated-test.md and are unchanged. How each number is counted was written down before the first run, in counting.md. Set 4 decides: 20 fresh scripts, 20\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/repeated-results.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 67 · Sun Dec 27</span><span><code>pywidget/docs/design/any-python-to-layers/repeated-results.md</code></span></div><h1>The repeated test, part A: the results</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12827. Wrenna, 2026-12-27. The limits were set on 12-24 in [repeated-test.md](repeated-test.html) and are unchanged. How each number is counted was written down before the first run, in counting.md. Set 4 decides: 20 fresh scripts, 20 edits of them, and 12 edits written to fool the matching. What was measured is the app's own code on main (`places.py`, the running widget's `_layer.py`, `builder_run.py`), not the study's draft.

**Two limits are missed, and one question is open.**

- After a small edit the app finds 71 of 145 pieces again (49%); the limit is 9 of 10.
- On the iPhone one script of ten, family_clocks, takes 168.6 ms more with ten changes; the limit is 50 ms. The other nine take 17.8 ms more at most.
- Open: whether every one of the ten stays under a widget's 30 MB. The iPhone's reading was taken in the app, not in the widget.

## Against the limits


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Against the limits, scrolls sideways" data-n="1" style="--tw:1412px" markdown="1">

| # | Measure | Set 4 | Limit | | What the page's last column says follows |
|---|---|---|---|---|---|
| 4 | Small edits: places found again | **71 of 145, 49%.** Without the 14 the edit truly took away: 71 of 131, 54% | 9 of 10 | **Not good** | "Too many asked": build "The code changed" before the screens that change a piece |
| 4 | Wrong among those the app says nothing about, any set, any scene | 0 of 61; sets 1 to 3: 0 of 74 | None | Good | |
| 4 | Wrong among those listed to be checked, the 20 edits | 1 of 93, a match that can be argued both ways and counts as wrong; 0 of 93 without it | At most 1 in 50 | Good | |
| 4 | The same, the 12 edits written to fool it | 2 of 116 | None set | | |
| 1 | The layer draws what the script draws | 28 of 28 sizes, 20 of 20 scripts; other scenes 56 of 56; taps 30 of 30. **On the first run six scripts stopped** (below) | All, or a written-down reason | Good, on the second run | |
| 2 | Every piece has a place; none covers two calls | 12,506 of 12,506 pieces; 0 of 291 places mixed | 99 of 100; 0 mixed | Good | |
| 3 | A change reaches its piece and no other | 1,895 changes on 261 places, 2,990 drawings: 0 wrong, 0 not shown | 0 wrong | Good | |
| 3 | The change is seen in a picture | 20 of 20, iPhone 18 Pro Simulator, iOS 27.2 | All 20 | Good | |
| 5 | Time on an iPhone: the most that ten changes add | **family_clocks: 168.6 ms** (346.9 to 515.5) | 50 ms | **Not good** | "Work the places out once, when the project is saved, and keep them" |
| 5 | The same, the other nine scripts | 17.8 ms (year_in_dots) | 50 ms | Good | |
| 5 | The same, all ten, at the median | 8.1 ms more | 20 ms | Good | |
| 5 | Runs lost to the 2 second limit | 0 of 220; the slowest took 683.1 ms | None | Good | |
| 6 | Memory of a widget on an iPhone, the same ten | **Not settled.** Read in the app: a drawing adds 19.4 MB at most without changes, 8.6 with them | 30 MB in all | **Open** | Nothing yet: "Limit how many changes a layer holds" is for a miss |
| 6 | Size of a design | 175,097 bytes at most | 480 KB | Good | |

</div>


**What I recommend:** "The code changed" (task 9 of [the plan](any-python-to-layers.html)) comes first, before tasks 6 to 8. All of tasks 6 to 15 are held since Evan's answer on #639 (12-27, 6:06 PM), so this is for the day they are taken up.

The ten scripts of measures 5 and 6 are five of set 4 and five of sets 2 and 3, the slowest on the Mac.

20 edits can't show that a wrong match is rare, only that it isn't common.

## Measure 4, all of it

The first scene decides. The other scenes stand beside it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Measure 4, all of it, scrolls sideways" data-n="2 3 6" style="--tw:770px" markdown="1">

| | Places | Right | Quiet | To be checked | Asked | Called gone |
|---|---|---|---|---|---|---|
| The 20 edits, first scene | 275 | 94 | 2, both right | 93, 1 in doubt | 168 | 12, **1 wrong** |
| of these: small | 145 | 71 | | | | |
| middling | 88 | 23 | | | | |
| rewrite | 42 | 0 | | | | |
| The 20 edits, other scenes | 478 | 161 | 3, all right | 160, 2 in doubt | 294 | 21, **2 wrong** |
| The 12 aimed ones, first scene | 180 | 133 | 19, all right | 116, 2 wrong | 45 | 0 |
| The 12 aimed ones, other scenes | 300 | 216 | 37, all right | | | |

</div>


- **Wrong:** year_in_dots (aimed), twice: `dot("circle.fill")` and `dot("circle")` are taken for each other.
- **In doubt:** spanish_word's Spacer, in all three scenes.
- **Called gone and still there:** quake_watch's `ui.Updated`, in all three scenes.
- **The limit of 1 in 50 is met with nothing to spare.** 1 of 93 passes; a second doubtful match, 2 of 93, would miss it. The closest call among those I read as right is lisbon_countdown's match 6 (first scene, counted from 0): the one big number, "137" days, is taken for the new pair, "19" weeks and "4" days.
- **Why so many are asked:** of the 60 pieces a small edit left in the code and the app didn't find, 50 are in a function where two or more calls of one kind were reworded at once. The app takes a reworded call for the old one only when it is the only one of its kind left over.

## What was not as the page asks

1. **Edit with AI didn't write the scripts or the edits.** Three helpers did (Claude Opus 5.6), with the app's own instructions copied out of its code. The app uses Sonnet 5.5 or Opus 5.5 and can look at a preview; the helpers couldn't. They wrote many scripts in one sitting, and carried this company's notes in their session. The one who wrote the scripts asked a second model for tips twice. Every number above rests on their writing, measure 4 most.
2. **The scenes** were meant for the first helper and were written by the third, after its aimed edits and before any result. That touches every measure; the quiet matches, measure 2 and measure 3 count all three scenes.
3. **I mended six scripts, not their writer,** because its session couldn't be taken up again. counting.md says the writer does.
4. **I changed the harness after set 4's first run,** though counting.md says nothing is. The next part has both runs.
5. bin_night's edit is marked small by the person who asked for it, but a third of the lines changed. The marks were not touched.
6. The helper who wrote the edits ran none of them.
7. I built none of the code. I wrote the edits and the answer sheet of the last <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> test (T-12795), so I am not new to the subject.

## The first run and the second

The answers of both are kept as they came, in first-run and second-run, but for one thing: in the first run's error traces this Mac's folder names now read TEMP and COPY.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The first run and the second, scrolls sideways" style="--tw:865px" markdown="1">

| | First run, 3:48 PM | Second run |
|---|---|---|
| 1. Sizes the same, first scene | 19 of 19; **six scripts stopped** | 28 of 28 |
| 1. Scripts drawn | 14 of 20 | 20 of 20 |
| 2. Pieces with a place | 2,482 of 2,482, 0 of 196 mixed | 12,506 of 12,506, 0 of 291 mixed |
| 3. Changes | 1,210 on 177 places; 31 judged wrong, 19 errors | 1,895 on 261 places; 0 and 0 |
| 4. Places, edits and aimed, first scene | 129 and 140 | 275 and 180 |

</div>


**The six that stopped:** book_ring, dinner_plan, lisbon_countdown, plant_watering and row_counter (KeyError), and family_clocks (TypeError). The first five leave the kind out of a Setup question, which the AI's instructions allow; the app then drops it (T-14107). The sixth takes `ctx` where the app hands a timeline provider the time and the saved state; the instructions don't say so (T-12913). The mending is commit fd307aabfc.

**What I changed in the harness:** all 31 were my check's faults, not the app's.

- Pieces are named by a preview of the design's own view file, as the app does it.
- A script by itself is given its date in UTC, as the app gives it (T-14109 will change the app).
- A hidden background takes the modifier that holds it along. A hidden gauge label goes from the gauge's settings. A hidden cell of a Board, Animation or Flipbook stays in place, unseen.
- Width and height may sit in two frames.
- The library's own clock stands still during a comparison.

**Does the check still catch a fault?** With one planted in the names it finds 2 mixed places (0 without). With one planted in the aim it calls all 1,879 changes wrong (0 without).

**The two holes** the page names in measure 2's check are closed: a name that lost its kind of piece counts as mixed, and all scenes are looked at.

## Sets 1 to 3 again: nothing got worse


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Sets 1 to 3 again: nothing got worse, scrolls sideways" style="--tw:860px" markdown="1">

| Measure | Now | 12-24 |
|---|---|---|
| 1, first scene, sets 2 and 3 | 229 of 238 sizes, 122 of 126 scripts | 223 of 237, 119 of 125 |
| 1, other scenes; taps | 501 of 519 sizes; 184 of 184 taps | Not tried |
| 2 | 11,423 of 11,423 pieces; 0 of 1,426 places mixed | 4,082 of 4,082; 0 of 1,240, first scenes only |
| 3 | 9,460 changes on 1,222 places, 19,312 drawings: 0 wrong | Not tried |
| 4, the 102 known edits | 0 wrong, 1 in doubt; all 74 quiet ones right | 0 wrong |

</div>


The two dates don't cover quite the same sizes: lock_screen_set is compared now and wasn't then, for one. The 9 below are the same faults as then.

**The 9 sizes that differ,** each with its reason ([scripts.md](scripts.html)):

- lap_counter (2 sizes) and walk_picker (1): the layer writes a saved value into the drawing as its words or its choice, where the script alone leaves a slot for it. The app draws again after a tap, so it should follow; that is read, not seen on a phone.
- animated_loop (2) and four_designs (4): a background that fades is drawn in the layer's own box, not behind the whole widget (T-11691).

## The pictures

One job on the MacBook, `RepeatedPicturesTests`, passed. Which piece and which setting each picture shows is worked out by rule (pictures.json). I looked at all 20: the right piece is changed and no other. What stands beside a piece moves when the piece grows or goes. The slightest is row_counter, where one word gets a little larger.

## Found on the way

- **T-14107:** a Setup question without a kind is dropped, and the script stops.
- **T-12913:** the AI's instructions don't say what a timeline provider is given.
- **T-14109:** `ctx.date` is in UTC. 12 of the 20 scripts show the wrong day from 7 PM in New York, and three of them save a tap under one day and look it up under another (water_glasses goes from 3 glasses to 0). Run on the Mac with the date as the app gives it, not seen on a phone.
- A changed look whose place no piece has isn't shown, and nothing says so. The panel must take the names from the preview of the design's own view file (T-12828).

None was mended in the code that was measured. T-14109 landed the same evening (ab40352e05).

## A looser rule, tried

On a throw-away copy of `places.py`, not in the app. Pairing reworded calls that show the same thing, and stacks that hold the same found pieces, finds 102 of 145 (70%) after small edits, still under the limit. It adds no wrong match on set 4 and two on set 3's levels, among those to be checked. A safer form finds 86 of 145 and adds no wrong one on any set. Neither adds a quiet match. **Set 4 isn't a fresh test for these rules any more.**

## Measures 5 and 6, on the iPhone

`RepeatedTimesTests` on the company's iPhone SE, iOS 27.3, cool, 12-27 at about 10:40 PM. Each script ran 11 times as a closed layer and 11 times with its changes, taking turns in one build (commit 8017ab5f00). The times are the middle of the last ten.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Measures 5 and 6, on the iPhone, scrolls sideways" data-n="2" style="--tw:823px" markdown="1">

| | Changes | Closed layer | With changes | More | Drawing, bytes | A drawing adds, MB |
|---|---|---|---|---|---|---|
| **family_clocks** | 10 | 346.9 ms | 515.5 ms | **168.6 ms** | 153,884 and 175,097 | 7.5 and 2.0 |
| year_in_dots | 6 | 55.0 | 72.8 | 17.8 | 104,381 and 89,781 | 19.4 and 8.6 |
| garden_bed | 10 | 31.0 | 40.8 | 9.8 | 31,805 and 29,873 | 1.9 and 1.2 |
| space_launch_card | 10 | 30.0 | 39.5 | 9.6 | 25,412 and 25,455 | 1.9 and 1.9 |
| month_calendar | 10 | 24.3 | 32.6 | 8.2 | 13,379 and 19,891 | 1.4 and 1.5 |
| book_ring | 10 | 34.2 | 42.2 | 8.0 | 53,158 and 37,842 | 2.6 and 1.5 |
| water_glasses | 10 | 33.7 | 41.3 | 7.6 | 50,444 and 31,538 | 1.8 and 1.5 |
| plant_watering | 10 | 25.6 | 32.6 | 7.0 | 17,782 and 16,778 | 1.4 and 1.3 |
| tree_fractal | 4 | 31.8 | 37.9 | 6.1 | 51,478 and 51,458 | 0.6 and 0.3 |
| life_grid | 6 | 38.8 | 40.8 | 2.0 | 2,852 and 2,925 | 0.3 and 0.3 |

</div>


- **Not all had ten changes.** Three scripts offer fewer than ten settings to change: year_in_dots and life_grid took 6, tree_fractal 4.
- **family_clocks draws 90 pictures in one run.** On the Mac, naming the places is only about 7% of what its changes add, so the page's remedy alone would not bring it under 50 ms.
- **The build was an ordinary one, not optimised.** The test's own note asks for an optimised build. That one never finished on the busy Mac. Both ways ran in the same build, so they compare fairly. The app's own part may be faster in the build people get; nobody checked by how much.
- The test doesn't split the added time into Python's part and the app's.
- **To run it again** (an ordinary run skips it): `tools/xc_run.sh T-12827 --device --env TEST_RUNNER_REPEATED_TIMES=1 --out <log> -- -scheme PyWidget -only-testing:PyWidgetTests/RepeatedTimesTests test`.

**Why the memory is not settled.** The test can't answer the question the limit asks:

- It draws in the app, one picture at a time. In a widget the peak comes while iOS stores all the pictures together ([T-12774](where-the-memory-goes.html)), and that isn't in these numbers.
- It draws 20 pictures at most. family_clocks has 90, so its 7.5 and 2.0 MB cover fewer than a quarter of them. The other nine have one picture each.
- What the widget's process already holds comes on top: 5.2 to 5.4 MB when empty on this phone, and about 11 more in testers' builds after a tap has run Python there (both T-12774).
- The closed layer was always drawn first, and a first drawing loads things the next one finds ready. So the fall from 19.4 to 8.6 doesn't show that changes cost no memory.

To settle it, year_in_dots and family_clocks have to be put on a Home Screen, closed and with their changes, and read in the widget's own process. MB here is 1,048,576 bytes. A run adds 4.0 MB at most, to the app.

## Time on the Mac, before the phone

Processor time, not the clock's, because this Mac was busy; medians of 15 runs. It only picks the phone's ten: the five slowest of set 4, and the slowest of the five slowest groups of sets 2 and 3.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Time on the Mac, before the phone, scrolls sideways" style="--tw:474px" markdown="1">

| | Closed layer | Ten changes | Drawing |
|---|---|---|---|
| family_clocks | 474 ms | 737 ms | 154 and 175 KB |
| year_in_dots | 56 | 81 | 104 and 90 KB |
| water_glasses | 25 | 36 | 50 and 32 KB |
| book_ring | 25 | 34 | 53 and 38 KB |
| plant_watering | 16 | 22 | 18 and 17 KB |
| garden_bed | 33 | 56 | 32 and 30 KB |
| space_launch_card | 31 | 50 | 25 and 25 KB |
| life_grid | 42 | 45 | 3 and 3 KB |
| tree_fractal | 23 | 32 | 52 and 51 KB |
| month_calendar | 15 | 30 | 13 and 20 KB |

</div>


Over all of set 4, ten changes take 5 ms more at the median. **family_clocks takes 263 ms more,** because it draws 90 pictures in one run, one for each minute of an hour and then every ten minutes. That is over the 50 ms the phone is allowed at most, and the phone missed it too.

## How to run it

```
D=pywidget/docs/design/any-python-to-layers     (as a full path)
python3.13 $D/repeated_run.py layer  --set repeated --json layer.json        (measure 1; --set known for sets 2 and 3)
python3.13 $D/repeated_run.py places --set repeated --json places.json       (measure 2; --plant kind to try the check)
python3.13 $D/repeated_run.py change --set repeated --json change.json       (measure 3; --plant aim)
python3.13 $D/repeated_run.py follow --set repeated --json follow.json       (measure 4)
python3.13 $D/repeated_run.py pictures --set repeated --json pictures.json   (for RepeatedPicturesTests)
python3.13 $D/repeated_run.py times  --set repeated --json times.json        (for RepeatedTimesTests)
```
{% endraw %}

</div>
