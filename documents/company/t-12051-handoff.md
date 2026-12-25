---
layout: "default"
title: "T-12051 handoff"
section: "documents"
description: "The work is written and its code reviewed, but no Xcode test has run on it, so the code is not on the branch. The change is ops/plans/T-12051.patch (app, tests, string catalog, two docs pages, one survey comment). The\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12051-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12051-handoff.md</code></span></div><h1>T-12051 handoff</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The work is written and its code reviewed, but no Xcode test has run on it, so the code is not on the branch. The change
is `ops/plans/T-12051.patch` (app, tests, string catalog, two docs pages, one survey comment). The two Apple pages it
cites are saved under `research/inbound/apple/` in the commit that brought this note.

## What the patch does

1. `keyFits` is `nonisolated`: the warning at BuilderPostScore.swift:35 is gone.
2. A Post score tap makes three Game Center calls, not four. The board's ID was already kept for posts; the fourth call was
   the scores' own look-up, which now uses the board the post has just found (10 seconds, same player, no failure kept).
3. The Leaderboard screen test empties a field at its end and expects its own check to fail (XCTExpectFailure).
4. Empty fields say what goes there, and a line says the button does nothing yet. Words are DRAFT for Maren.
5. The docs say Best Score is a setting the leaderboard needs (Apple's page), and so does the Investors' step in
   documents/app/premade-multiplayer.md. One text missing from the catalog since T-6827 is added.

## What ran (12-25)

- Type check of the changed files: one warning before, none after.
- 8 changed unit tests in a small Mac program, sign-in stubbed: green, and red with each fault planted (Idris's and Pernille's).
- Host: 12 of 12 test files, string catalog tests, 105 of 105 documents checks.
- Pernille's review: the code passes, four Lows. The unclear docs sentence is mended in the patch; three bundled comments are
  T-13018; two are open, below.

## What is left

1. `git apply ops/plans/T-12051.patch`.
2. The app's own unit run and the Leaderboard screen test's first run. Every ask from 1:36 to 4:24 AM ended with no place
   (exit 75, a wait and not a red); the last three saw 1 ahead. From the same copy the place is kept until about 5:24 AM ET on 12-25,
   and the copy holds T-9282's files too, so one run serves both. The one call, with a new `--out` log, is in
   `/Volumes/SANDISK SSD/company-scratch/T-9282-idris/state.md`. If that copy is gone: the steps
   `python3 tools/feature_session.py plan T-4477 T-12051` prints once the patch is applied, with
   `-only-testing:PyWidgetTests/BuilderRulesActionsTests` added.
3. That first run settles Pernille's Low 4: BuilderComponentsUITests.swift:156 takes an emptied field's value to be its placeholder.
4. The commit, with `Plain:`, `Evidence:` and `ws:` lines, and the branch's review record. Remove this note and the patch in it.
5. Maren on the draft words. On a phone, once a leaderboard exists: whether the scores shown right after a post include the
   new one (GameCenterCall.swift:867 reads them from a board object loaded before the post; unmeasured).
{% endraw %}

</div>
