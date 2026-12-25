---
layout: "default"
title: "T-12082 handoff (Operator, from Pernille&#x27;s report, 2026-12-25 07:57 EST)"
section: "documents"
description: "The change is ops/plans/T-12082.patch, made on dc6158b824 (branch personal/b5). It holds five files: BuilderPatternSection.swift, BuilderCanvasModel.swift, BuilderPatternModelTests.swift, documents/app/builder-canvas.md\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12082-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12082-handoff.md</code></span></div><h1>T-12082 handoff (Operator, from Pernille's report, 2026-12-25 7:57 AM EST)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Written and typechecked. No app code is committed, no test has run, and nobody has reviewed it.**

The change is `ops/plans/T-12082.patch`, made on dc6158b824 (branch personal/b5). It holds five files: `BuilderPatternSection.swift`, `BuilderCanvasModel.swift`, `BuilderPatternModelTests.swift`, `documents/app/builder-canvas.md` and `documents/app/builder-blocks.md`. From the repository root:

```
git apply ops/plans/T-12082.patch
```

It started from the draft of 12-23 (refs/archive/<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a/20261223-014808-84779) and replaces it.

## 1. What it does

- The 3D model file being read, and a bad file's words, belong to the layer and not to the open row.
- The newest pick wins, so a slow first file can't replace a second one. A deleted layer takes nothing.
- Added by Pernille, not in the line: the "no room" warning now shows under a bad file's words.
- Five new tests.

## 2. What was checked

- App code, the changed tests and every UI test file typecheck with 0 errors. That is not an Xcode build.
- `python3 tools/feature_session.py plan`'s host run: 1 passed.
- No Xcode run: four asks from 6:16 to 7:54 AM ET got no place on the MacBook. Three ended in exit 75 and the last was stopped with 5 jobs ahead of it. `--here` was sent to the MacBook too.

## 3. What is owed, in this order

1. Run `BuilderPatternModelTests` and `BuilderPatternTests` with the patch applied. Ask for the place first, before anything else in the session.
2. Show the limit test red: in `take`, ask `model.document.block(id)` for the limit, run the same class, then take the fault out.
3. Commit the code with `Plain:`, `Evidence:` and `ws:` lines, and remove this note and the patch in the same commit.
4. A review by someone who wrote none of it.
{% endraw %}

</div>
