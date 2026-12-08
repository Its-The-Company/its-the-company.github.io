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

## Done (Idris, 12-07 1:30 AM to 2:30 AM ET)

- 77baf7b958: slice 1 (model, store, contrast, Pro gate; `ThemePalette` renamed `EditorPalette`, it clashed with
  Shared/Theme's type) and slice 2's code: `EditorDrawnTheme` + `EditorThemeRule.drawn` (stored `custom:<uuid>`),
  `EditorThemeStore.drawn/customThemes/save/rename/duplicate/delete` (delete of the chosen theme falls back to its
  base), `EditorTheme.Key.custom` (colours, face, base size), ConsoleEditor / LintLabelsView / RunestoneEngine through
  the one resolver, `ThemeMaker.swift` (sheet), the picker's own-themes group (New Theme, Edit Theme, Rename,
  Duplicate, Delete; locked = Pro chip + ProPaywallView), Settings' row names a custom theme. 50 `set.mytheme.*`
  strings in draw_settings.py SET_STR, exported (DRAFT <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>, for Maren). CustomEditorThemeTests 23/0,
  J-20261207-0157-land-chk-a5ab71-3-22da36.
- 67ed5fe8ee: documents/app/editor-themes-custom.md + .svg + editor_themes_custom_svg.py (--check 0);
  tests/run.sh site_documents_test.py report_assets_test.py passed.

The gating decision recorded under slice 1 below stands (Ines may overrule).

## Left (Idris, 12-07 6:15 PM ET): frames still not taken

The 18:1x try exited 75 before anything ran: xc.sh's Simulator gate read "1 Simulator(s) in use here (an app
running in it)". The app is app.pywidget (pid 81421, started 5:46:37 PM) in iPhone 17e FCC3968B, left by my own T-7563
--here run; no xcodebuild is running. It holds the gate until it is stopped (simctl terminate was refused before, so
an Operator or a Simulator reset is needed). Then: in pywidget/ios `xcodegen generate`; from the worktree root
`tools/xc_run.sh T-7541 --here -- test -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e'
-resultBundlePath "/Volumes/SANDISK SSD/company-scratch/T-7541-idris/t7541-seen.xcresult"
-only-testing:PyWidgetUITests/EditorThemeMakerUITests` (foreground, long timeout), export attachments into the
scratch folder, look at the three frames, keep them in documents/app/editor-themes-seen/, finishing commit.
Code, docs page, seen test and Pernille's review are already on main (merge 5c9914bba5); nothing else is left.

## Left (Idris, 12-07 3:45 PM ET)

History: this lane's commits were <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> at 1:10 PM (parked/b3/20261207-131055-35131) and are back on personal/b3 by
cherry-pick, unchanged (tree equal to the parked tip), with the test fix below on top.

Done since 02:30: whole PyWidgetTests target green, 4380 run, 5 skipped, 0 failed (J-20261207-1321-land-chk-a5ab71-2-
360c74). Pernille's review passed at 12:51 PM (ops/reviews/71019dc5...md) on the 6:34 AM seen test.

The 6:34 AM seen test passed for the wrong reason on the Mac mini (2:35 PM run, frames looked at): Cmd-A selects nothing
in iOS 27's fields, so the name became "My ThemeEmber Mine" and the hex field kept Ember's 993608; the test still
passed because an "Ember Mine" row left by an earlier run was in the Simulator's store, and the editor's default
script has no keywords to show the colour. Fixed: a fresh name each run, fields cleared by delete keys, Return closes
the keyboard before the colour row is tapped, the hex field pinned by place and checked to read 19C24A, the new row
must be listed and chosen, and the editor launches with a script holding def and return. Green on the MacBook,
iteration 1 (J-20261207-1531-land-chk-a5ab71-2-1035d1); that job keeps no screenshots.

1. Frames: run it once on the Mac mini with a result bundle (a boot is allowed 45 min after the last, T-7600):
   `tools/xc_run.sh T-7541 --here -- test -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e'
   -resultBundlePath /tmp/t7541-seen.xcresult -only-testing:PyWidgetUITests/EditorThemeMakerUITests`, then
   `xcrun xcresulttool export attachments --path /tmp/t7541-seen.xcresult --output-path <dir>`; look at
   thememaker-picker (hex 19C24A), thememaker-editor-light/-dark (green def/return, Menlo 18 pt); keep them in
   documents/app/editor-themes-seen/.
2. Review: the test edit changes the app change's key, so Pernille's 12:51 PM record no longer matches; she re-reads
   (the change since her record is the one UI test file).
3. The finishing commit "T-7541 Idris: ..." with Plain/Evidence/ws lines that git rm's this file.

## Slice 1 (Idris, 12-07): the model, storage, contrast check and Pro gate -- committed in 77baf7b958 (history below)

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

## Slice 2 plan (items 1-5 done in 77baf7b958 and 67ed5fe8ee; 6 is "Left" 2 above)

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
