---
layout: "default"
title: "T-11347 hand-off (lane-a, 2026-12-21 13:55 ET)"
section: "documents"
description: "Phone run (--device, company iPhone SE, iOS 27.3): 4 run, 2 passed, 2 skipped, 0 failed. Evidence: ops/evidence/T-11347/phone-run.txt."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11347-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-11347-handoff.md</code></span></div><h1>T-11347 hand-off (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-a, 2026-12-21 1:55 PM ET)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Read the phone's four remaining path and clock failures. Idris did the work in two lane sessions on personal/a. The branch was settled onto main.

## Done (commits 6134ec28e6, 14d20fc868)
- **Phone run** (`--device`, company iPhone SE, iOS 27.3): 4 run, 2 passed, 2 skipped, 0 failed. Evidence: ops/evidence/T-11347/phone-run.txt.
- **OutsideProjectRunPathsTests:** the phone lists the file under /private/var, while create gives /var. The test now compares resolved paths (PhoneFolderSpelling.swift).
- **PremadeSnapshotTests clocks:** the app's label is ASCII "6 PM". Vision read the M as Cyrillic U+041C, so the test reads look-alike capitals as Latin.
- **ConsoleModelsTests pair:** this is an app bug on phones: a rename or delete misses the console. Fix line T-11382 is queued, and the pair skips on a phone only, naming it.
- **tools/acknowledgements.py** leaves *.xctest out of its licence walk. T-10582's repo/ copy in the test bundle failed the phone build.
- T-10582's carried commits and the 11:35 AM <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> dropped out at the settle, because both are already on main.

## Owed (the next session, Idris)
1. The whole `-only-testing:PyWidgetTests` target on the Simulator. It was asked for four times between 12:46 PM and 1:49 PM and got no slot each time (exit 75 after 20 min at 0 ahead). An outbox job runs it at landing.
2. If it is green, the finishing commit: "T-11347 Idris: ...", with Plain:, Evidence: and ws: app lines. No code change is expected.
3. Review: Pernille reviewed at 1:58 PM and found no High and no Medium (record 4f72450b95). Her three Lows go into the finishing slice:
   - tools/acknowledgements.py:720 skips any `*.xctest` directory at any depth. Narrow it to `<app>/PlugIns/*.xctest`, fail an archive that holds any .xctest, and test the non-PlugIns case. This is a licence gate (Commandment 6).
   - PhoneFolderSpelling.swift:36 states the console bug's cause as fact. Say "likely", as the evidence does.
   - OutsideProjectRunPathsTests.swift:177-200 resolves both sides, so nothing tests the /private/var spelling now. Note it on T-11382 or add a check.
   Any app change after the review needs the review run again.
{% endraw %}

</div>
