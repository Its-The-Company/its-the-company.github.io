---
layout: "default"
title: "T-7696 handoff: editor settings rows tests (paused 2026-12-13 14:25 ET, lane b3)"
section: "documents"
description: "The load gate refused every unit run here (exit 75) from 13:01 to 14:16 ET, load 44 to 191, 14 tries; the UI class never had a slot. The MacBook runner job is only made once a branch lands, so it was no way around this."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7696-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-7696-handoff.md</code></span></div><h1>T-7696 handoff: editor settings rows tests (paused 2026-12-13 2:25 PM ET, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b3)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Read this first, then carry on from it.

## What exists

- Patch, both WIP commits (9ceaff4abe, 8ed53d79f6) as `git format-patch` output:
  `/Volumes/SANDISK SSD/company-scratch/T-7696-idris/t7696-shift-tab-and-settings-rows.patch`.
  It applies cleanly on 79d722638f (`git apply --check`). Apply with `git am` or `git apply`.
- The commits were taken off personal/b3 because nothing in them was run; nothing of T-7696 is on main.
- `build-for-testing` with the patch is green (ops/runs/xcodebuild-20261213-124142.log, b3 worktree).

The patch holds:
- `pywidget/ios/Tests/EditorSettingsTests.swift`: a new test sends the editor's own shift-tab key
  command up the responder chain (not `outdentLines` directly) and checks an outdent of 2 at Indent
  Width 2 and 4 at 4.
- `pywidget/ios/UITests/EditorSettingsUITests.swift` (new): two tests, light and dark, tap the real
  Indent Width and Line Numbers rows in Settings and check the open editor indents by the new width
  and the gutter goes; teardown sets 4 spaces and line numbers on again.
- `documents/app/editor-settings.md`: the testing section describes both.

## Still owed

1. Run the unit class: `tools/xc_run.sh T-7696 -- ... -only-testing:PyWidgetTests/EditorSettingsTests`,
   then the whole `-only-testing:PyWidgetTests` once.
2. Run the UI class with a result bundle for the light and dark frames of the Settings Editor group
   (iPhone 17e Simulator), and bring the page's frames up to date.
3. The page's code-drawn diagram of the Settings panel leaves out the Edit with AI row; match the real screen.
4. One commit, "T-7696 Idris: ...", with `Plain:`, `Evidence:` and `ws:` lines; then a review by a worker
   who wrote none of it.

## Why it paused

The load gate refused every unit run here (exit 75) from 1:01 PM to 2:16 PM ET, load 44 to 191, 14 tries;
the UI class never had a slot. The MacBook runner job is only made once a branch lands, so it was no way
around this.
{% endraw %}

</div>
