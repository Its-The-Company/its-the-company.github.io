---
layout: "default"
title: "T-6737, Web data in Connect: what is owed"
section: "documents"
description: "The form: pywidget/ios/App/Builder/BuilderWebDataForm.swift (the view), BuilderWebReader.swift (the read and the"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6737-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-6737-handoff.md</code></span></div><h1>T-6737, Web data in Connect: what is owed</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Written by Idris, 2026-12-25, 1:50 PM ET; brought up to date by the Operator, 2026-12-26, 5:20 AM ET, on branch
personal/a. Delete this file with the commit that finishes the task.

## What is built

- The form: `pywidget/ios/App/Builder/BuilderWebDataForm.swift` (the view), `BuilderWebReader.swift` (the read and the
  form's state), `BuilderWebData.swift` (the rules and the row, no view), `BuilderWebJSON.swift` (the answer read by
  Python's rules), `BuilderWebWords.swift` (Maren's words from [`T-6737-words.md`](t-6737-words.html)). It opens from Connect, "From the
  web", on an iPhone and an iPad: its sheet hangs beside Shared with people's in `BuilderCanvasView.swift` (T-12389).
- The question for a project from someone else: `BuilderWebHosts.swift`, asked by Make It Mine and by a restored backup.
  A Web data file names its site only when it is this version's template filled in; any other is named as a file whose
  site can't be told. So when the template changes, files made before the change are named that way too.
- `NetFetch.swift`, `NetPictures.swift` and `net.py` refuse more home-network names (Pernille's edit, eight files).
- Odalys's faults are mended, each with a test: five from the first reading, six from the evening of 12-25. A second
  reading of the evening's mends, up to the commit "Test reads JSON by the same rules as the
  data file", found nothing that
  stops the merge. No app code has changed since, only a test.

## What has been checked

- Python 3.13 on the mended code: builder 1,955 tests, root, stdlib, device, app_sources, python-stubs: all pass.
- Python 3.9: `builder` (goldens `chart_series` and `follow`) and `root` (24 stored digests) are red. Clean main at
  287651968e is red on the same cases, so this change didn't cause it. The merge runs 3.13 only.
- Swift, on the MacBook at 1:20 AM ET on 12-26 (J-20261226-0056-land-chk-a5ab71-4-119d04): 274 tests run, one failed,
  `testAnAnswerIsReadAsTheDataFileReadsIt`, on an answer with two byte order marks. The test was wrong, not the app: it
  read the fixture with JSONSerialization, which drops a mark from the front of every string, so no mark it meant to
  send was sent. It reads the texts with JSONDecoder now. (The first mend, and its reason, were wrong; the class was
  red again at 3:44 AM ET, J-20261226-0247-land-chk-a5ab71-6-18e3ab.) A Swift script with the app's own BuilderWebJSON
  behind a stubbed URLSession reads one mark and refuses two.
- Python 3.13 on the settled branch: 21 suites, 3,868 tests, on the MacBook (J-20261226-0108-host-<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-5499ab05-h-040246,
  `systls` on its second go), and `bridge`, `stdlib` and `widgets`, 2,426 tests, on the Mac mini: all pass.
  `lane_landcheck.py` itself ran out of its 900 s on the busy Mac mini, with no red test.
- The branch was settled onto main 5a64e1e089 at 5:17 AM. The digest file was written again, and `BuilderAddPopover.swift`
  keeps main's rule for an empty Button (T-8026) and this task's `beside`. The runs above are from before that: after it
  only the digest and web tests ran, and no Swift was built.
- `BuilderWebJSON.swift` against Python's json.loads on 60,056 damaged texts: 22 differ, all half an emoji in a name.

## What is owed, in this order

1. BuilderWebDataFormTests once more on the MacBook, green on the branch as it is now, from the worktree's root:
   `tools/xc_run.sh T-6737 --local --out <a log> -- -scheme PyWidget -only-testing:PyWidgetTests/BuilderWebDataFormTests
   test`. A 75 from the MacBook keeps its place for an hour: ask again from the same copy.
   Asked four times from 3:55 to 5:16 AM ET on 12-26 with no place given, so the mended test has only been compiled in
   part and its reasoning checked by script: it has not run.
2. The look, a run of its own with `-resultBundlePath <a new path>`: on the Mac mini while its CPU is 40% idle, or on
   the MacBook once main's `ops/runner_options.json` is on (T-13345). The Mac mini was at 0% idle all
   night of 12-26, and that switch was off. No picture of the form exists yet. BuilderWebDataFormTests keeps
   pictures of the form and of the widget, in light and dark, and
   `BuilderConnectSheetUITests/testWebDataOpensItsFormAndCancelAddsNothing` opens the form from Add:
   `xcrun xcresulttool export attachments --path <the result> --output-path <a folder>`, then open them.
3. A review again if any app code changed after that commit, bar the settling; `bash tools/merge.sh review --by Odalys`; then the
   finishing commit with `Plain:`, `Evidence:` and
   `ws:`.

## Known limits

- A redirect to a public name that leads to a private address is not caught; a typed name that does so is.
- No ready recipe has a fixed public address without a key, so the form offers none.
- Test and the widget still differ on extreme answers: a whole number over 4,300 digits, a fraction of about 20,000
  digits, lists nested more than about 900 deep, and two names that differ only in how a letter is encoded.
- `net.Response.json()` still refuses a byte order mark; the data file's own reading takes it.
{% endraw %}

</div>
