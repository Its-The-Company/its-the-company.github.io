---
layout: "default"
title: "Python pieces: what is built, and what isn&#x27;t"
section: "documents"
description: "T-12795, 2026-12-24. The plan is any-python-to-layers.md: somebody picks a piece of what a Python script draws, changes its look without touching the script, and the change stays on that piece when the script is edited\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/python-pieces-readme.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/python-pieces/README.md</code></span></div><h1>Python pieces: what is built, and what isn't</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12795, 2026-12-24. The plan is [any-python-to-layers.md](any-python-to-layers.html): somebody picks a piece of what a Python script draws, changes its look without touching the script, and the change stays on that piece when the script is edited. This folder holds the Mac half of the plan's tasks 1 to 3.

**The three Python parts are written and tested on a Mac. The app calls none of them yet, so nobody can use this today.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:709px" markdown="1">

| Part | Code | Page |
|---|---|---|
| Which call drew each piece | `pywidget_ui/_places.py` | [recording.md](recording.html) |
| Five settings put on a finished drawing | `pywidget_ui/_restyle.py` | [settings.md](settings.html) |
| Finding each change again after an edit | `pywidget_builder/places.py`, `made_from.py` | [matching.md](matching.html) |

</div>


Also here:

- [<span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span>-results.md](blind-results.html): the test on edits the builder had not seen, run twice. The first run missed two limits.
- [review.md](review.html): the code read by somebody who didn't write it.
- screens/: the largest text size, and a picture drawn again with AI.
- `fresh/` and `fresh-2/`: the scripts and edits of the two runs. Both have been used, so **a third run needs new ones.**

## The second blind test


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The second blind test, scrolls sideways" style="--tw:739px" markdown="1">

| | Limit | Result |
|---|---|---|
| The drawing stays the same with recording on | No difference | 0 of 866 differ |
| Every piece has a place | 99 of 100 | 22,056 of 22,056 |
| A change reaches its piece and no other | 0 wrong | 0 of 23,917 |
| Put back without a word, and wrong | 0 | 0 of 73 |
| Put back and listed to be checked, and wrong | 1 in 50 for small edits | 0 of 256; aimed edits 0 of 134 |
| Found again after a small edit | 9 of 10 | 304 of 326, 93.3% |

</div>


**What that costs a person:** only 73 of 523 places are put back without a word. After an edit most changes are right, and the app still asks for a look at them. The plan expected fewer.

**After that test** the code's second reader found that two exchanged `if`s could still move a change to a look-alike without a word. That is mended (3c6a008a80), but the third reader found an ordinary edit that still did it: one goal changed from 8 to 10, and the change to Water's "Done" went to Books' "Done". While mending that, the builder found two more: two branches exchanged, and one function put for another in a list. All are listed to be checked now (2949a6cd52), and when the builder counted the first scenes again, the counts above were the same. **Still open:** a change can stay quietly on its own line of code when that line is about something else now, because its condition changed, or because the line was deleted and one with the same words was put in under another condition. It is number 10 in matching.md's list of what is owed, to be closed before the app calls the code.

**When a file was changed outside the app** there is less to go by. Then 16 of 171 were wrong in the edits written to fool it. All 16 are listed to be checked.

## What a later task has to do

- **T-12826, the design file (task 4):** keep the changes and the fingerprints; close points 10 and 11 in matching.md first; decide where the secret behind the fingerprints is kept, and that no export carries it; add the calls listed in recording.md and "The lines a later task adds" in settings.md; give the reason `not_drawn` a sentence, since none of Maren's five fits. **Written on 25 December:** the design file ([design-file.md](design-file.html)), the changes on the running widget, the preview's places on the Python side, and a draft of the sentence for Maren (screens). Owed: the Swift half of the preview's places, and a look on an iPhone.
- **`_pwbridge.calls()` in C and its Swift half.** Without them the preview of Edit with AI has no places.
- ~~A lock on starting a recording~~: done on 25 December. When two threads begin at once, one goes on and the other is refused ([recording.md](recording.html)).

## What was not checked

- **An iPhone or the Simulator, on any point:** time, memory, the 2 second limit, and the 20 pictures that should show a changed piece looks right.
- **Edit with AI itself.** Our own AI helpers wrote the scripts and the edits.
- **A second reader of the matches.** One person judged each blind run.
- **The app's own Python, 3.15.1.** The 104 tests of the three parts pass on 3.13. On the Mac's 3.15.0 all passed too: matching's 53 on the last code, the other 51 on code that hasn't changed since. On 3.9 they ran in part. The blind test and the other numbers here are from 3.13.
- **The full set of host tests** on this branch, in one run. On 25 December the bridge suite passed whole (885 tests, on 3.13 and on 3.9); everything runs together when the branch lands.
- **Rewrites** with the mended code, in a blind test. In the first run's scripts almost nothing is carried over after a rewrite, and the person is asked.
{% endraw %}

</div>
