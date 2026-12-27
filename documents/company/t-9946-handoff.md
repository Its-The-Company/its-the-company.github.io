---
layout: "default"
title: "T-9946, formulas in a design: what is made, and what is left"
section: "documents"
description: "Pernille, 25 December 2026; the join written on 26 December, on main at 794e26ac9a. Steps 1 and 2 of pywidget/docs/design/builder-formulas.md, section 7. The lines each shared file needed stood here until the join; they\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9946-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 67 · Sun Dec 27</span><span><code>ops/plans/T-9946-handoff.md</code></span></div><h1>T-9946, formulas in a design: what is made, and what is left</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 25 December 2026; the join written on 26 December, on main at 794e26ac9a. Steps 1 and 2 of
[`pywidget/docs/design/builder-formulas.md`](../amper/builder-formulas.html), section 7. The lines each shared file needed stood here until the join; they are in
the branch's commits now, a commit for each group of files. Paths start at `pywidget/`.

On 27 December the branch was moved onto main with the rename to Amper (T-10504), and its script was run on this branch's own files.
The catalog's minor is 53 now, one above main's: one line, `FORMULAS_SINCE` in catalog.py, and everything else reads it from
there. Other lines not on main yet have taken 53 too (T-12796, T-11475): whichever lands second takes the next number, and writes
the split's digests again (`tests/test_builder_blocks_split.py --write`).

## Made and tested

- `python/pywidget_builder/formula.py`: reads, checks, explains, writes the view's lines, renames.
- `python/pywidget_ui/_formula.py`: works a formula out; `Formulas.joined` puts the answers beside a widget's data;
  `shown_day` for a date Value.
- `python/pywidget_ui/_number_words.py` and its `number-words.json`: which words are a number. T-9996 is to read the same file: on
  25 December nothing else does, in Swift or Python.
- `tests/builder/test_formula.py` (mine); `formula_plain.py`, `test_formula_random.py`,
  `tests/widgets/test_formula_widgets.py` and the four `survey_gaps/formula-*.design.json` (Odalys).
- `docs/design/builder-formulas.md`, "Settled", S1 to S9: S9 lists every function to call.
- On 26 December the three study designs were made again: the study's own water-tally, bill-split and days-since were rewritten
  that day (T-13313, T-13328). The test now asks two things that need no join: each design's formulas answer what today's
  `read()` answers, and its layers, with those answers as data, draw what the study's own design draws. The third, the same
  picture from the compiler itself, runs since the join.
- What a formula can't do, found there: it can't build a list, so water-tally's twelve drops are twelve layers and not a List;
  and it can't join words, so days-since's "Last: Tue Dec 15" is a word beside a date Value.
- The join: `design.py` (`_check_formulas`, `bind_uses`, `rename_bind`, `upgrade`), `catalog.py`, `compiler.py`, `blocks/value.py`,
  `blocks/python.py`, `community.py`, `linked.py`, `checks.py` and its new golden, `bound.py`; in Swift
  `BuilderDesignReader.swift` (the shape alone), `BuilderDocument.swift` (keeps the list, and `==` compares it) and
  `AIEditBuilder.swift` (leave the list as it is). Tests: `builder/test_design_formulas.py`, `bridge/test_bound_formulas.py`,
  `builder/test_rules_buttons.py`, the shared fixtures in `bridge/fixtures/builder_blocks`, `ios/Tests/BuilderFormulasTests.swift`.
- Two holes found by reading and closed: `upgrade()` dropped a person's formulas when the design got a second display (its test was
  red first), and `==` in `BuilderDocument` took a change to a formula alone for no change (its test,
  `ios/Tests/Core/BuilderFormulasKeptTests.swift`, was red on 27 December with `a.formulas == b.formulas` taken out of `==`, and
  is green with it).

Measured on this Mac, in processor time: a sum of 400,000 whole numbers 0.36 s, of floats 1.07 s; reading the longest
formula 6 ms. Not measured on an iPhone.

## Open

- Nothing has been drawn in the app or on an iPhone, and none of the app's own tests has run with this change. What ran on
  27 December, on a Mac and outside the app: the design reader's tests and `BuilderFormulasKeptTests`, 33 in all, green, with
  only the files they need. The whole package `ios/Core` does not compile here (tried at 258b7c72ac): `LaneGuard.swift` and
  `BuilderMoves.swift` name types that are not in it. It was not tried on main, where those two files are the same.
- For the Builder's screens (step 4): deleting a setting that only a formula reads says nothing yet, nor does adding a field with a
  formula's name (`BuilderSettingsFields.swift`); Swift's `renamingData`, which only tests use, does not rename inside a formula
  (Python's `rename_bind` does). When an own setting of the widget has a formula's name, `linked.py` may still hand the setting,
  and not the answer, to a component.
- The tap's own run (T-11891, step 3): until it reads `draws`, a Button shows a formula's new answer at the widget's next run.
  Today's Swift takes the extra key and passes it by (`WidgetStateRules.declared` reads `ops` alone).
- Edit with AI (step 5): since 27 December an answer that leaves `formulas` out or changes them gets the design's own list back,
  spelled as it was (`BuilderDocument.keepingFormulas`, beside `AIEditBuilder.keepingSizes`), and Claude is told; rule B2 names the
  list as its one exception. A design with no formulas that Claude gives one keeps Claude's: nothing of the person's is lost, and
  the compiler checks it. Whether Claude may write formulas is step 5's question.
- `starts` (what a saved value starts at) stays empty until a design has a "Starts at". If a saved value begins again each day
  (T-11772), `joined` must read `state` for each moment: today one `state` serves them all.
- A saved infinity can't be in JSON, so its rule is untested by Odalys's second version.
- From Idris's reading, small and not mended: over 400,000 floats `place` took 1.22 s of processor time on a Mac, so the longest
  lists can take most of a run's 2 s; a bare `true` or `false` is read as the name of a value, so `saved.done = true` is never
  yes, and only `check` with the widget's names says so ("This widget has nothing called “true”."); `round(0,5)` is `round(0, 5)`, with no hint for a person who writes a comma in numbers.
- From Odalys's reading: `number-words.json` has no row for very long words. Python reads more than 100 digits after the point as 0
  and any number of zeros in front; T-9996 should add `0.` with 120 zeros and a 1 (0), and 5,000 zeros and a 1 (1), so Swift must
  answer the same.
{% endraw %}

</div>
