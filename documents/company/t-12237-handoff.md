---
layout: "default"
title: "T-12237 hand-off: written and mended, no Swift test has run"
section: "documents"
description: "A widget&#x27;s refused send, id clash, import main and failed refresh, shown on its project&#x27;s screen (the Last runs row, the card&#x27;s badge and label) and in the Builder&#x27;s Setup. The words and their order are Maren&#x27;s, in\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12237-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12237-handoff.md</code></span></div><h1>T-12237 hand-off: written and mended, no Swift test has run</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
A widget's refused send, id clash, `import main` and failed refresh, shown on its project's screen (the Last runs row,
the card's badge and label) and in the Builder's Setup. The words and their order are Maren's, in
pywidget/docs/design/copy-card-pending.md at 9ce63729fd.

## Where it is

Folder `/Volumes/SANDISK SSD/company-scratch/T-12237-idris`, base commit 9ce63729fd:

- `t12237-tracked.patch`: ten tracked files (project-save.md, copy-card-pending.md, BuilderSetupPanel.swift,
  ProjectPartsList.swift, ProjectSetup.swift, ProjectsView.swift, PyWidgetApp.swift, ProjectLastRunsTests.swift,
  ProjectLayersTests.swift, ProjectPartsListTests.swift).
- `ProjectWidgetProblem.swift`: the new file, which the patch does not hold. It goes to `pywidget/ios/App/Projects/`.
- `msg.txt`: a draft of the commit's message; its run line is still a placeholder.

The same change, new file included, is kept beside this note as `ops/plans/T-12237-unapplied.patch`: `git apply` it alone
if that folder is gone. Remove it in the commit that finishes the task.

## What ran

- No Swift compile, type check or Xcode test of this change, before or after the mends. Every ask waited in line for the
  MacBook runner and was stopped there (the last, units-9, was asked at 3:25 PM and had 5 ahead of it).
- Python host checks (tools/host_keep.py touched): 4 passed before the two mends; after them 3 passed, and
  pywidget/tests/privacy/test_user_granted_files.py had no time to run again.
- Nobody has seen the row on a screen.

## The next try

From the root of a clean copy:

1. `git apply "/Volumes/SANDISK SSD/company-scratch/T-12237-idris/t12237-tracked.patch"`, then copy
   `ProjectWidgetProblem.swift` to `pywidget/ios/App/Projects/`, then xcodegen in `pywidget/ios`.
2. Alone in its call, in the background, timeout 5400000 (`--local` sends the uncommitted tree to the MacBook; without it
   the script refuses uncommitted files):

   `tools/xc_run.sh T-12237 --local --out ops/runs/T-12237-units-10.log -- -scheme PyWidget -only-testing:PyWidgetTests/ProjectLastRunsTests -only-testing:PyWidgetTests/ProjectPartsListTests -only-testing:PyWidgetTests/ProjectLayersTests -only-testing:PyWidgetTests/WidgetScriptSaveTests -only-testing:PyWidgetTests/WidgetScriptSaveBurstTests -only-testing:PyWidgetTests/BridgeTests -only-testing:PyWidgetTests/ProjectStoreTests -only-testing:PyWidgetTests/ProjectTransferTests -only-testing:PyWidgetTests/WidgetCardTests -only-testing:PyWidgetTests/AppIntentsTests -only-testing:PyWidgetTests/ShortcutRecipeTests -only-testing:PyWidgetTests/BuilderSetupScreenTests -only-testing:PyWidgetTests/BuilderSetupChangesTests test`

   ProjectLastRunsTests has 11 new tests; read its executed count in the log.
3. ProjectsUITests and AddWidgetTests are owed too, and a picture of the row and the card.

## Pernille's reading, 12-25

Mended in the patch, each with a test:

- With no project index a widget clashed with itself, which hid `import main` and Failing.
- A good send from the Builder or Edit with AI left the old refusal on the row. A refusal is now said only when it is
  newer than the widget folder's last send (`sent_at`).
- An older save's refusal could beat a boundary's newer one: the newest is taken now (no test of its own).

Nobody but Idris has read the mends: they need a short read, and the whole change its review record, before it merges.

Left open:

- `BuilderSetupPanel.swift` reads the refusal again when the design changes, not when a send ends, so its line may stay a
  while after a good send (not fully traced).
- No test checks that `facts()` sets `current`, the app's real refusal lookup (`ConsoleModel.sendRefusal`), or the
  Builder's row.
- A path inside a widget's status.json error is shown in full.
{% endraw %}

</div>
