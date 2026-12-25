---
layout: "default"
title: "T-9863 handoff (Idris, 24 December)"
section: "documents"
description: "In: aesthetic 19, time 25, info 25, tools 21, play 24 (114 of 117), bundled in pywidget/widgets/study. The three out are Launcher mosaic, dial and lock: they ask for apps, which Get doesn&#x27;t give (LEFT_OUT in\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9863-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-9863-handoff.md</code></span></div><h1>T-9863 handoff (Idris, 24 December)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
In: aesthetic 19, time 25, info 25, tools 21, play 24 (114 of 117), bundled in `pywidget/widgets/study`. The three out are
Launcher mosaic, dial and lock: they ask for `apps`, which Get doesn't give (`LEFT_OUT` in `study_layers.py`). In the
Gallery: 23, the 8 drawings and since the evening of 24 December 15 tools and games that need only the phone.
`documents/app/gallery.md` says why each of the others is out.

What works, play:

- **On one phone, by its own rules** (11): d20 roll, Merge tiles, Pair match, Letter <span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">ladder</span>, Pocket pet, Daily trivia, Sum
  grid, Fog field, Slide eight, Echo pads, Score table. Each is played by `pywidget/tests/widgets/test_study_play.py`.
- **Between people through Game Center** (5): Fence lines and Bloom grid (both also two people on one phone), Claim many,
  Word duel, Friends board. The rules are tested with a match made in the test; none has been played on two iPhones.
- **Between people through the shared iCloud store** (8): Chore board, Rank ring, Countdown together, Shared list,
  Signals, Streak duel, Thinking of you, Pixel commons. Tested with a store made in the test; none on a phone. The
  Builder has no button that sends the invitation (`shared.share`, documents/app/shared-data.md).

Info: API dashboard and Day phases transit read the saved address now, and show made-up values only until one is saved.
With Battery and storage, Weather now, Headlines, Counter from a URL and CSV table that makes seven of info's 25 that read
something real. The other 18 show made-up values whatever is saved (Site status says "All up" for each saved site and asks
none), so none of the 18 may go on the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> yet.

Tools: all 21 work from Setup, saved taps or the phone; Quote card's lines are a sample list a person has to check. QR code
card and Wi-Fi card make a real QR code (`test_study_qr.py`).

Owed before the merge:

1. The app's whole unit target, which runs at the merge.
2. A reader who isn't the author.
3. The seen check. The walk passes every tile under More widgets, edits Snowflake in Layers, and gets Tally counter and
   Doubles. The other thirteen new ones are seen as tiles only.
   `tools/xc_run.sh T-9863 --here --env TEST_RUNNER_GALLERY_SEEN=1 --out FILE -- -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' -only-testing:PyWidgetUITests/StudyLayersSeenUITests test`
   It needs the Mac mini: the MacBook's xc-test does not list TEST_RUNNER_GALLERY_SEEN (`tools/macbook-runner/kinds.json`).

Next:

- **Look at the samples T-12338's Align redrew.** No list of the 24 was kept. By their designs (an outer Layers with Align at
  the top left) they are Analog clock and the info batch without Wind compass and Battery and storage. First the Lock
  Screen circles (Weather now, Air quality, Counter from a URL), then the one-line sizes (Weather now, Word of the day,
  Counter from a URL). It needs the app's own renderer, so a Simulator turn.
- **The next two for the shelf,** each by an entry in `GalleryEntry.studyDone` and the look: Bill split (tools), which the
  coordinator allows as a plain tool as long as its words only split a sum, and today they do; and Battery and storage
  (info), which reads only the phone and needs a stored sample that says it is one.
- **Times drawn against now ("1 mth, 3 wk")** on a stored sample grow by a day each day, since the samples are fixed at
  31 October 2026. None of the 23 on the shelf has one. The mend is one place, T-11652's: draw a sample as of its entry.
- **A later question, not part of this change** (Maren and Pernille, 24 December): before the shelf passes 60, should Layouts
  come straight after Premades, and should More widgets have heads by category? Until it is decided, Layouts stays where
  the Investors have it.
- **`SETUP` is kept free** in every bundled widget: a Python widget is to declare its settings by that name (T-12882, then
  T-9950). The tool writes a Setup field's defaults as `SETUP_DEFAULTS`, and `test_study_layers.py` holds the rest.
- **A Button's label from data or saved state** isn't in the catalog. Tally counter's Lock Screen circle needs it: VoiceOver
  says "Add one" there and never the count.
- **Moss (`pocket_pet`) in Medium:** the pet can walk to a row Medium doesn't draw, and is then gone until it comes back. One
  list of squares serves both sizes; Medium needs its own.
- **Names with brackets** ("Doubles (sliding number tiles)", "Art frame (code-drawn print)") are the study's own; Maren may
  want them plain.
- **A phone's camera on the QR code,** and a phone joining a network from Wi-Fi card. Only macOS's reader has read them.
- Word clock names each letter's cell "Empty, row 1, column 1" to VoiceOver, and nothing says the time in words.
- Counter from a URL shows 0 when its address doesn't answer; it should say so. Its test's stand-in raises, the phone's
  `feed.get` returns an answer with no data, so the test doesn't see it.
- Weather now's forecast for a saved place has never been run here, and it tells MET Norway its name is "PyWidget widget
  (example)": settle that against MET's terms before the shelf (T-12039 has the app's own rules for its forecasts).
- **A Builder fault found on the way, not fixed:** in `pywidget_builder/design.py`, `_bind_blocks` and `rename_bind` know
  only a List's and a Board's children as rows. An Animation whose frames come from a list is a row's template too, so a
  widget's own name that is also a frame's field is counted, and renamed, wrongly.
- After a change to the survey: run `python3 -I pywidget/tools/study_layers.py` (5 to 16 minutes on a busy Mac mini), then
  `test_study_layers.py`, `test_study_play.py`, `test_study_qr.py` and `test_survey_on_main.py`.
{% endraw %}

</div>
