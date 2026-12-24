---
layout: "default"
title: "Trying to prove the plan wrong: the people side"
section: "documents"
description: "T-12771. Wrenna, 2026-12-24. Read only, but for one small run of follow.py."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/skeptic-people.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-python-to-layers/skeptic-people.md</code></span></div><h1>Trying to prove the plan wrong: the people side</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12771. Wrenna, 2026-12-24. Read only, but for one small run of `follow.py`.

**Verdict: stands with changes.** Findings 1 to 5 first.

## What was asked

an Investor, 12-20 (#503 c7887740724): "any Python-runnable widget can be deterministically converted into a Builder-editable version", without "limiting any functionality". 12-21 (c7935666134): "do steps 1 through 3 and prompt when it's time to assess the results". an Investor, 12-23 (c8009503617): "turn any python code into a Layer-friendly widget".

Question 2 asks openly if the plan fits these words. The title doesn't: say "opens as Layers".

## High

1. **The test takes a decision Jeremy kept.** T-11702 repeats the test after steps 1 to 3 and asks him. [`repeated-test.md`](repeated-test.html) says the result decides, "not a new discussion", and row 15 runs the copy test last. Neither <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> nor T-11702 is named. *Instead:* run measures 7 and 8 when those steps land. Investors decide.
2. **The converter he was offered wasn't tested.** The study's steps 4 and 5 turn `if`s into "show when", loops into repeats, and keep the rest as code. The harness copies one moment, so measure 8 nearly has to fail. *Instead:* add that mix to the ways; try it on ten scripts, or call its rejection judgement.
3. **A changed setting hides later code edits.** Colour the title blue here, then make it red in the code or with AI: it stays blue. Nothing says so. *Instead:* "Changed in Layers, so this edit won't show", with "Use the code's". Add it to measure 4.
4. **Frame 10 is untrue by the plan's own tool.** It moves the title into `heading()`, keeps it blue and says "The same". I ran `follow.py` on such a split: every moved piece came back "none". *Instead:* carry changes across a split, or draw the question.
5. **"The app found it by trying your code with an empty list" was never tried.** The 165 hidden places come from `SCENES` our authors typed. Real scripts have none. The cases, and the warning that a colour has meaning, rest on this. *Instead:* measure it, and warn whenever code works a colour out.

## Medium

6. **A friend's project** is shown, never run, until Make It Mine (ADR-012). Screen 1 has already run it.
7. **Two widgets.** The one on the Home Screen keeps its old look, and sending `habits.py` leaves the changes behind. Say so.
8. **No screen says pieces can't be moved.** People will drag them.
9. **"Only this one"** follows the third place, so sorting moves the colour to another habit. Leave it out. Hidden pieces need a lasting "1 hidden".
10. **Screen 8's button needs Pages,** paused on #610. Row 13 names only row 11.
11. **Row 4 keeps a copy of the code in the design.** A key deleted from the code would stay there. Keep fingerprints.
12. **Test gaps.** A script without `SCENES` passes measure 8 by itself (`copy_way`). Twenty real edits can't show 1 in 1,000. Measure 5 allows 100 ms more; an Investor wants taps "as fast as freaking possible" (12-20). Measure 9 skips findings 3, 7 and 9, and needs the Investors' word (UX tests, 12-21).

## Low

13. "Piece" means a ready-made part in `pages-any.md`. "From your code" is wrong for a friend's: use "From the code". Screen 12 leaves a non-coder stuck: add "Fix with AI".

## Sentences that say more than was shown

- "so nothing is lost": 99 of 105 were shown the same; taps weren't tried.
- "Layers that go on being right: 4": the copy types words in, but `blank()` ignores words. Countdown's number would be wrong tomorrow.
- "three things… did": the second tried one colour only.
- "nearly every script here" (question 2): true of a frozen copy only.

## The simpler plan

Rows 1 to 8 with colour, type, size and hide, for all of a loop, in the present case; plus 11 to 13. Five people try it before 9, 10 and 14. My judgement: most of the restyling for less work.

## Tried and couldn't break

Way 5 over 2, 4 and 6. The format: 2,345 words, exact heading, 15 rows. The one-way ruling.
{% endraw %}

</div>
