---
layout: "default"
title: "T-9863 handoff (Idris, 23 December, evening)"
section: "documents"
description: "In: aesthetic 19, time 25, info 25 (69 of 117), bundled in pywidget/widgets/study. In the Gallery: 8, all aesthetic. The parked copy 82f57fc565 is used up: everything it held is in 4fd46027ba, with five more info\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9863-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/T-9863-handoff.md</code></span></div><h1>T-9863 handoff (Idris, 23 December, evening)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
In: aesthetic 19, time 25, info 25 (69 of 117), bundled in `pywidget/widgets/study`. In the Gallery: 8, all aesthetic.
The <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> copy 82f57fc565 is used up: everything it held is in 4fd46027ba, with five more info widgets.

Owed before the merge:

1. The app's whole unit target, which runs at the merge. The four classes the change touches passed on the MacBook on
   23 December (J-20261223-2106-land-chk-a5ab71-3-57caa8: 52 tests, 0 failures), `testEachStudyGetCompilesAndDraws` among
   them (20 s). That was before the branch was put on main's 579ec8c65b, which has T-10127; the two have not been
   compiled together yet.
2. The seen check. The walk covers Snowflake (aesthetic) alone; time and info have no widget on the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> to open yet.
   `tools/xc_run.sh T-9863 --env TEST_RUNNER_GALLERY_SEEN=1 --out FILE -- -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' -only-testing:PyWidgetUITests/StudyLayersSeenUITests test`
   It needs the Mac mini: `tools/jobs.py create` refused it (12-23, 8:01 PM), because the MacBook's xc-test does not
   list TEST_RUNNER_GALLERY_SEEN among the settings it takes (`tools/macbook-runner/kinds.json`).

Settled: the Gallery's words check read a refused word across the join in the id `habit_checkins`. Odalys allowed
"habitcheck" in `pywidget/python/pywidget_builder/gallery_words.json` (1d63604bf8); test_wordcheck passes, 49 of 49.

After Pernille's review (12-23): Word clock has its own 12 x 9 letters (ABOUT TWENTY PAST TEN), the old ones are in no file
at the tip, and `WordClock` in `test_study_layers.py` reads every word whole through the day. The drawn
tree labels each letter's cell "Empty, row 1, column 1" for VoiceOver and nothing says the time in words: to settle
before Word clock could be done.

Next:

- A real data function for API dashboard and Day phases transit: both show made-up rows whatever is saved in Setup.
- Look at the 24 time and info samples a Layers' Align redrew (T-12338), the Lock Screen circles and one-line sizes first.
- Battery and storage (`device_battery_storage`) reads the phone's own values: the first of these two batches that could be
  done and go on the shelf.
- `play` (24), then `tools` (24): `python3 pywidget/tools/study_layers.py --ids CAT`, add the category to `OPEN` and its
  words to `FACTS`, run the tool, then `test_study_layers.py`. Launcher mosaic, dial and lock ask for `apps`, which Get
  does not give, so the tool refuses them.
- Before queueing an app run, run `test_the_apps_own_data_test_makes_gets_sample`: it is Get's sample step on this Mac.
{% endraw %}

</div>
