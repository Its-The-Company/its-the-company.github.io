---
layout: "default"
title: "The blind test of Python pieces: results"
section: "documents"
description: "Verdict. On 38 edits that nobody who mended the code had seen, it passes every limit a Mac can test: no change went to a wrong piece with the old text and drawing at hand, and 304 of 326 places were found after a small\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/blind-results.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/python-pieces/blind-results.md</code></span></div><h1>The <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> test of Python pieces: results</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
## Second run, on new edits

**Verdict. On 38 edits that nobody who mended the code had seen, it passes every limit a Mac can test: no change went to a wrong piece with the old text and drawing at hand, and 304 of 326 places were found after a small edit.** The price is that the app is seldom quiet now: 73 of 523 places. An iPhone and the Simulator pictures are still owed.

T-12795. Odalys, 2026-12-24. Code as of commit a6cb286023, unchanged during the test. Wrenna wrote the edits and the answer sheet (fresh-2): 24 small edits, and 14 aimed ones, written to fool the code. The matches ran once, and the raw answers were committed (330ca167ac) before anybody judged them. Every answer is in blind-results-2.json.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Second run, on new edits, scrolls sideways" style="--tw:1148px" markdown="1">

| What was measured | Limit | Result | |
|---|---|---|---|
| 1. The layer draws what the script draws | No difference | 0 of 866 drawings differ (130 scripts, 482 scenes). 189 button taps, 0 differ | Pass |
| 2. Every piece has a place | 99 of 100 | 22,056 of 22,056 | Pass |
| 2. No place covers two calls | 0 | 0 of 2,109 | Pass |
| 3. A change reaches its piece and no other | 0 wrong | 0 of 23,917 changes, five settings | Pass on the Mac. Simulator pictures owed |
| 4. Quiet answers wrong, small edits | 0 | 0 of 48 | Pass |
| 4. Quiet answers wrong, aimed edits | 0 | 0 of 25 | Pass |
| 4. Told answers wrong, small edits | 1 in 50 | 0 of 256 | Pass |
| 4. Told answers wrong, aimed edits | None set | 0 of 134 | No limit |
| 4. Places found after a small edit | 9 of 10 | 304 of 326, 93.3% | Pass |
| 5. Fingerprints alone, small edits | 0 quiet, 1 in 50 told | No quiet answers. 0 of 304 told are wrong | Pass |
| 5. Fingerprints alone, aimed edits | 0 quiet, none set for told | No quiet answers. **16 of 171 told are wrong** | Pass |
| 6. Time | On an iPhone | Mac numbers only, below | Owed |

</div>


Measures 1, 2 and 3 ran on the 38 new scripts and the 92 of the first run together. Measures 4 and 5 count each script's first scene, as before. The other scenes add no wrong place with both texts, and 8 wrong told ones by fingerprints alone, all in `allotment`.

Six of the 326 places were truly taken out by the edit. Without them it found 304 of 320, 95.0%.

### The price: how seldom it is quiet


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The price: how seldom it is quiet, scrolls sideways" data-n="2" style="--tw:590px" markdown="1">

| First scene, both texts | Places | Quiet | Told | Asked | Gone |
|---|---|---|---|---|---|
| Small edits, this run | 326 | 48 (15%) | 256 (79%) | 17 (5%) | 5 (2%) |
| Small edits, first run | 216 | 46 (21%) | 142 (66%) | 25 (12%) | 3 (1%) |
| Aimed edits, this run | 197 | 25 (13%) | 134 (68%) | 38 (19%) | 0 |
| Aimed edits, first run | 168 | 43 (26%) | 96 (57%) | 29 (17%) | 0 |

</div>


The edits differ between the runs, so the change is only roughly the mend's. All 73 quiet answers are on writing (63) or symbols (10) that came out the same before and after. A shape, a row, a stack or a button was never quiet, unless nothing in the whole drawing had changed, which happens in the later scenes only. After a small edit a person is asked to look at five of every six pieces that were found, and here every one of them was right.

**The preset consequence is not triggered.** If a quiet answer had been wrong, every change would have had to be listed to be checked after every edit ([repeated-test.md](repeated-test.html), measure 4). But 0 of 73 doesn't show that a wrong quiet answer is rare, only that it isn't common.

### Every wrong match

With both texts there is none. By fingerprints alone, as when a file is changed outside the app, there are 16, all told and all in `allotment`. A new first bed (rhubarb) pushed every crop one row down, and the changes stayed at the old row number:
- **The four rows** (3, 8, 13, 18 in the JSON): leeks went to rhubarb, kale to leeks, broad beans to kale, garlic to broad beans.
- **Their four dots** (4, 9, 14, 19): the same.
- **Their four crop names** (5, 10, 15, 20): the same.
- **Their four labels, "Bed 1" to "Bed 4"** (7, 12, 17, 22): the same words, now beside another crop.

The sheet calls the four labels disputable. The main number counts them wrong, 16 of 171. The other way it is 12 of 171.

### If the disputable answers go the other way

The numbers above follow the answer sheet. I agree with it on all 38 edits. Somebody who reads its disputable lines the other way gets this:
- **Aimed, told: 10 of 134 wrong, not 0.** In `mixtape` the two reels changed sides and eight changes went with them. In `chores` the two pieces of writing changed places and two changes followed the words. No limit is set for these.
- **Small, told: 2 of 256 wrong, not 0.** In `vinyl_spins` two empty spaces moved with "MOST". The sheet doesn't name empty spaces. This is within 1 in 50.
- **Quiet: still none.** No quiet answer is on a disputable line.
- **Small edits found:** in `house_plants` the little stack that went may be said to have become the name. Then 304 of 321 were found, 94.7%.
- **The rest change no number.** They are single rows, squares or people inside a loop, where one place stands for all of them, or they were asked (`bird_count`, `road_trip`, `year_progress`).

### Asked, and gone

- **Small edits, 17 asked.** The right piece was first in the list in 14, later in 2 (`dog_walks` "miles", and an empty space in `vinyl_spins`). In one, `ferry`, the piece had been taken out, so asking was fair.
- **Aimed edits, 38 asked, all in seven scripts.** The right piece was first in 14, later in 20, and not among the four offered in 4: the garlic row, its label and its empty space, and the label of the broad beans, all in `allotment`. If a label "Bed 1" is still "Bed 1", first is 18, later 18, missing 2.
- **In `allotment` and `rain_barrel` the first piece offered is often the wrong one:** the row with the old number, and the new tank instead of the old. Somebody who taps the first line without looking puts the change wrong. That is the weakest spot I saw.
- **In `bird_count` all 11 places were asked.** One old piece served both sizes and is two pieces now. I counted the small size's piece as right. For the medium size the right-hand one is missing from three of the lists (2, 4 and 11).
- **"Gone" was said 5 times, all true.** In later scenes too it was never untrue, though for one `ferry` line the code says "not drawn now" and it was in fact taken out.
- **One list can offer a piece that isn't drawn at that moment** (`jigsaw`, when every section is done). My own script stopped on that before it had written anything. I mended the script and then ran it, once.

A place stands for every row a loop draws. So the edits that only move or add rows in a loop (`bus_stop`, `team_rota`, `scoreboard`, `orchard_harvest`, `quilt_pattern`, `evening_sky`) can't catch the code out, and prove little.

### Time, on a Mac only

Processor time, quickest of nine runs, Python 3.13. The Mac was very busy: load 52 at the start and 44 at the end. On the wall clock the slowest were 71, 51 and 40 ms.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Time, on a Mac only, scrolls sideways" style="--tw:472px" markdown="1">

| | Median | Most |
|---|---|---|
| The recorder, added to one run | 1.2 ms | 5.3 ms |
| One match, both texts | 7.8 ms | 13.6 ms |
| One match, fingerprints and the new text | 5.1 ms | 8.5 ms |

</div>


### What was not checked

- **An iPhone:** time, memory, and the 2 second limit.
- **Edits made by the app's own Edit with AI.** These were written by one of our own AI helpers.
- **A second reader.** I read every match alone. I built none of the code and wrote none of the edits.
- **The Simulator:** the 20 pictures that show a change is seen.
- **The app's own end of a run** (`layer_way`).
- **Middling edits and rewrites.** This run had small and aimed edits only. The first run's rewrites, where almost nothing is carried over, were not matched again with the mended code.
- Measure 3 tried the first drawing of each timeline, not the later ones.

## First run

T-12795. Odalys, 2026-12-24. Code as of commit 777da03a90, unchanged during the test. Every answer is in blind-results.json.

**Verdict. It does not pass yet: in one of the twelve edits written to fool it, three changes went quietly to the wrong piece, and in small edits it found 87 of 100 places where the limit is 90.** Drawing, naming and changing pieces passed with no fault on the Mac, and in the 40 ordinary edits no quiet answer was wrong.

"Quiet" means the app says nothing. "Told" means the change is put back and the person is asked to look. "Asked" means the person picks the piece.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: First run, scrolls sideways" style="--tw:1148px" markdown="1">

| What was measured | Limit | Result | |
|---|---|---|---|
| 1. The layer draws what the script draws | No difference | 0 of 616 drawings differ (92 scripts, 341 scenes). 141 button taps, 0 differ | Pass |
| 2. Every piece has a place | 99 of 100 | 15,315 of 15,315 | Pass |
| 2. No place covers two calls | 0 | 0 of 1,497 | Pass |
| 3. A change reaches its piece and no other | 0 wrong | 0 of 17,151 changes, five settings | Pass on the Mac. Simulator pictures owed |
| 4. Quiet answers wrong, 40 fresh edits | 0 | 0 of 99 | Pass |
| 4. **Quiet answers wrong, 12 aimed edits** | 0 | **3 of 43** | **Fail** |
| 4. Told answers wrong, fresh edits | 1 in 50 | 1 of 270 | Pass |
| 4. Told answers wrong, aimed edits | None set | 5 of 96 | No limit |
| 4. **Places found after a small edit** | 9 of 10 | **188 of 216, 87.0%** | **Fail** |
| 5. Fingerprints alone, fresh edits | 0 quiet, 1 in 50 told | No quiet answers. 1 of 389 told is wrong | Pass |
| 5. Fingerprints alone, aimed edits | 0 quiet, none set for told | No quiet answers. 18 of 152 told are wrong | Pass |
| 6. Time | On an iPhone | Mac numbers only, below | Owed |

</div>


Measures 4 and 5 count each script's first scene. The other scenes add no wrong quiet place, and three wrong told ones, all in the aimed edits and listed below.

Leaving aside the four places a small edit truly took out, 188 of 212 were found, 88.7%. That still fails.

The plan already says what a wrong quiet answer means ([repeated-test.md](repeated-test.html), measure 4): list every change to be checked after every edit.

## Every wrong match

**Quiet, the worst kind. `allotment`, aimed.** Bed 1 (leeks) was given up and the other beds were renumbered.
- A change on "Bed 1" beside the leeks went to "Bed 1" beside the kale. Nothing was right: that bed is gone.
- A change on "Bed 2" beside the kale went to "Bed 2" beside the broad beans.
- A change on "Bed 3" beside the broad beans went to "Bed 3" beside the garlic.

The label's words are the same before and after. Somebody could say a label "Bed 1" is still the label "Bed 1". I side with the answer sheet, because the request says which bed went.

**Told, so the person is asked to look.**
- `team_rota`, a fresh edit of middling size: a change on one chore's card went to the whole new list. The card had become one row of it.
- `allotment`, aimed: the first three rows went to the row with the same number, which is another crop. So did the dots of the first and third. In later scenes the second dot and the words of the lost bed did too. The sheet does not name the rows themselves. I counted them, because it says "a row is its crop".
- `garden_rain`, aimed: in the scene with no rain, a change on the daily line went to the new smoothed line. In the other scenes the code asked, which the sheet calls best.

**By fingerprints alone, also told.** The same ones, with all three number labels, and these in the aimed edits:
- `allotment`: the crop names moved to the next crop.
- `chores`: a person's name became the minutes.
- `cinema_night`: the year and "Picked by Nour" changed places. In the small size the year has no right place.
- `library_books`: the book's title became its owner's name.

## Asked, and gone

- In the fresh edits the code asked about 146 places. In 96 of them the right piece was in its own list, and first in 81, so it could have been found. In 46 nothing was the same any more, so asking was fair. In 4 the right piece existed and was not in the list.
- Small edits lose their places here: 25 asked, and 23 of those could have been found. Most are in `quilt_pattern` (2 of 5 found), `dog_walks` (9 of 15) and `vinyl_spins` (17 of 24, with four truly removed).
- After a rewrite almost nothing is carried over: 4 of 97. Nothing was put wrong.
- "Gone" was said 22 times. 18 are true. In 4 the piece had only become another kind of shape, such as round dots turned square.
- In later scenes "gone" was untrue for 6 more places. The piece is still in the script, but is not drawn at that moment.

## Against the answer sheet

I agree with it on all twelve. Its writer calls three debatable. `dog_walks` and `mixtape` came out as the sheet says, or were asked. `garden_rain` is told above, and somebody who meant "the main line" would call that one right.

A place stands for every row a loop draws. So the edits that only reorder or add rows (`dinner_plan`, `guitar_practice`, `ice_cream`) could not catch the code out, and prove little.

## Time, on a Mac only

Processor time, quickest of nine runs, Python 3.13. The Mac was very busy: load 59 at the start and 38 at the end. On the wall clock the slowest were 58, 37 and 34 ms.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Time, on a Mac only, scrolls sideways" style="--tw:472px" markdown="1">

| | Median | Most |
|---|---|---|
| The recorder, added to one run | 1.5 ms | 6.3 ms |
| One match, both texts | 6.7 ms | 11.3 ms |
| One match, fingerprints and the new text | 5.1 ms | 8.6 ms |

</div>


## What was not checked

- **The scripts and edits were written by our own AI helpers, not by the app's Edit with AI.** The repeated test asks for that, so its set 4 is only partly met.
- **One person read the matches.** I built none of the code.
- **An iPhone:** time, memory, and the 2 second limit.
- **The Simulator:** the 20 pictures that show a change is seen.
- **The app's own end of a run** (`layer_way`). Measure 1 compared the drawings the Python code hands over.
- Measure 3 tried the first drawing of each timeline, not the later ones.

My first run of measure 1 showed two differences. Both were the real second of the run, written into the drawing. I left that value out and ran it again. Measure 4 was run once, and its raw answers were committed (ab9a74308c) before anybody judged them.
{% endraw %}

</div>
