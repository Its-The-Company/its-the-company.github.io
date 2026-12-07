---
layout: "default"
title: "T-7541 handoff: Make your own editor theme"
section: "documents"
description: "&quot;Making a theme is Pro (the Pro flag file&#x27;s themes entitlement)&quot; cannot be done through the file&#x27;s themes row without breaking two other constraints: pro_flags.validate() requires its items to be catalogue themes that\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7541-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 47 · Mon Dec 7</span><span><code>ops/plans/T-7541-handoff.md</code></span></div><h1>T-7541 handoff: Make your own editor theme</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Board line: T-7541 (an Investor #325 c7461953169, from T-7532). Base 23b6cf71bf98. <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">Lane</span> personal/b.

## Slice 1 (Idris, 12-07): the model, storage, contrast check and Pro gate -- WRITTEN, NEVER RUN, NOT COMMITTED

Every Xcode try (5, 12:15 AM to 12:25 AM ET 12-07) ended exit 75: the runner had 2 checks of this clone, and the Mac mini
was 0% idle. Nothing compiled. The files are in the scratch folder `python3 tools/scratch.py new T-7541 --worker
Idris` prints: copy `untracked-moved/CustomEditorTheme.swift` to pywidget/ios/App/Editor/,
`untracked-moved/CustomEditorThemeTests.swift` to pywidget/ios/Tests/, `git apply EditorThemeChoice.patch`, then
`xcodegen generate` and `tools/xc_run.sh T-7541 --local -- test -scheme PyWidget -destination
'platform=iOS Simulator,name=iPhone 17e' -only-testing:PyWidgetTests/CustomEditorThemeTests`, then the whole
PyWidgetTests target, then commit by path.

- `pywidget/ios/App/Editor/CustomEditorTheme.swift` (new): `ThemeRGBA` (sRGB components, no hex, ADR-004 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> 3),
  `ThemeContrast` (WCAG 2 ratio, warning under 4.5:1, never rounded), `EditorFontChoice` (iOS's own faces only:
  system mono, Menlo, Courier New, Courier, system, system serif, American Typewriter, Avenir Next, Georgia,
  Helvetica Neue; the bundled PyWidgetMask fonts are icon masks, not text faces), `EditorSlot.common` / `.more`,
  `ThemePalette` (22 slots keyed by name), `CustomEditorTheme` (starts as a built-in theme, light and dark apart,
  size 10...28 pt base, a missing slot draws as its base theme), `CustomThemeStore`
  (Application Support/pywidget/editor-themes.json; save, rename, duplicate, delete; an unreadable file is moved
  to editor-themes.unreadable.json, never written over).
- `pywidget/ios/App/Editor/EditorThemeChoice.swift`: `ThemeMakingAccess` (hidden / locked / open).
- `pywidget/ios/Tests/CustomEditorThemeTests.swift` (new).

### Decision taken here (record it; Ines may overrule)

"Making a theme is Pro (the Pro flag file's themes entitlement)" cannot be done through the file's `themes` row
without breaking two other constraints: pro_flags.validate() requires its items to be catalogue themes that are
not free (#410 C), and turning the row on adds the Pro screen's "More themes" row, so the Pro screen's approved
words would change. So the gate follows Edit with AI's (AIEditAccess, T-6859): Pro on sale and bought opens it;
on sale and not bought shows New Theme with the Pro chip (opens the Pro screen); nothing for sale (C3) or an
untrusted file hides New Theme. The Pro screen does not mention theme making (its words are unchanged by order).
A person's themes are kept if Pro lapses; the editor then draws the built-in theme each started from.

## Slice 2 (next): the screen, the picker and the editor

1. Selection: `EditorThemeStore` keeps a custom theme as `custom:<uuid>`; `EditorTheme.Key` carries the custom
   theme (or its id) so `EditorTheme.resolve` and the font use it; `EditorSlot.drawn` callers
   (ConsoleEditor, LintLabelsView, RunestoneEngine.codeGround) go through one resolver. Locked or deleted:
   draw the base theme (deleted: the default pair). Font: `EditorFontChoice.font(ofSize: size)` replaces the
   15 pt monospaced face in `EditorTheme.init`, then UIFontMetrics and the zoom as today.
2. `ThemeMaker.swift` (new): name, Start From (the four built-in), Font, Size (stepper), Light / Dark segmented
   with a live code sample each (draw with `EditorTheme` on a small read-only text view or the swatch), the common
   eight ColorPickers, then a More Colours disclosure with the other 14; the contrast warning under the sample
   when `isContrastLow(dark:)`. Save writes through `CustomThemeStore.app`.
3. `EditorThemePicker.swift`: the person's themes as rows after the built-in ones (swatch from the palette),
   a New Theme row (`ThemeMakingAccess`: locked = Pro chip + ProPaywallView, hidden = no row), swipe actions and a
   context menu for Rename, Duplicate, Delete (Delete of the chosen theme falls back to its base).
4. Words: every new string in settings-strings.json in the approved voice, DRAFT for Maren (New Theme, Font,
   Size, Light, Dark, More Colours, the 22 slot names, the warning, Rename, Duplicate, Delete, the copy name).
5. Docs: documents/app/editor-themes-custom.md with a code-drawn diagram (`editor_themes_custom_svg.py` beside
   the other *_svg.py pages; tests/run.sh).
6. Seen check: queue with `python3 tools/jobs.py create` on the MacBook runner: iPhone 17e, a theme from Ember with
   a new font, size and keyword colour, drawn in the editor in light and dark.

Run record: five Xcode tries, 12:15 AM to 12:25 AM ET 12-07, each exit 75 (runner full, Mac mini 0% idle); slice 1 never ran.
{% endraw %}

</div>
