---
layout: "default"
title: "Where the themes-in-Setup plan is wrong (T-12772)"
section: "documents"
description: "A placed copy loses its theme when the theme is deleted. The plan says deleting changes no widget (task 3), and"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/review-2.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/themes-in-setup/review.md</code></span></div><h1>Where the themes-in-Setup plan is wrong (T-12772)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-24. I wrote none of the plan. Read in the code and counted in our 90 designs; nothing was run in the app.

## Must fix

1. **A placed copy loses its theme when the theme is deleted.** The plan says deleting changes no widget (task 3), and
   already-made.md says losing the shared copy "loses nothing". That holds for a widget's pick, not a copy's. A copy's pick
   lives only in iOS's own Edit Widget settings, as an id (`WidgetPlacement.swift` 584-640; an option's id is <span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span> at 2 KB,
   `WidgetSetup.swift` 25), and the extension can't read the project. *Change:* keep the themes copies may wear in the App
   Group, and keep a deleted one while a copy may wear it. Add that test to tasks 3 and 10.
2. **Dropping "No theme" goes against an Investor <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>, and the plan doesn't say so.** #325 c7397982867: "A no-theme option
   can also be selected" (`log/rulings.md` 4921). The plan says it reverses only "two decisions of ours". One of those,
   decision 10, follows Jeremy's mockup, which keeps Theme in Setup's tool row (`setup-tab.md`). *Change:* say both, and ask
   the Investors about "No theme" or keep it.
3. **Task 6's proof can't see the hard cases.** None of the 90 has values changed by hand, mixed light and dark, a retired
   theme, or a fade from the theme's ground. The fade breaks: the compiler draws the plain background when a stop is a name
   ("The view tree's gradients take colours only", `compiler.py`, `fill`). *Change:* let gradient stops name a theme value,
   and add a made-up design for each case.
4. **17 of the 90 have no maker's value to write.** With no theme, the compiler adds no accent, well, corners or typeface
   (`compiler.py` 1613-1642). "The accent, and if nobody picked, #2350B0" has nothing to say there, or for a theme without a
   well. *Change:* add a third form, "if nobody picked, leave it as the phone draws it", with a test.
5. **Task 4 ships a half-working row.** 57 of the 73 Paper designs mix fixed and named colours, so until tasks 6 and 7 a pick
   changes part of them. Until 9 and 13, the palette and Edit with AI still change the design's theme, which a pick then
   hides. *Change:* keep the row off Builder designs until 7, and release 7, 9 and 13 together.

## Should fix

6. **"About 68 of the 90 whole" counts colours only.** A theme also sets typeface and corners. 40 of the 90 set none of the
   three themselves. Say 68 for colours, 40 for everything.
7. **Full copies can make a project unreadable.** `pywidget.json` is refused over 64 KB (`ProjectManifestReader.swift` 89,
   313). A theme may be nearly 16 KB (`TreeThemeValues.swift`), and a project holds 16 outputs. Store each theme once, and
   check the size before writing.
8. **The pick is filed under the widget's name.** Older code keeps that part without understanding it. Say what a rename, a
   delete and a reused name do.
9. **Save isn't covered.** Setup has Done and Throw Away (`setup-tab.md` 8, 9), and earlier versions include `pywidget.json`
   (`ProjectHistory.swift` 9). Say when a pick reaches the Home Screen, whether Throw Away takes it back, and whether
   restoring a version does.
10. **File lists are short.** Task 2 misses `GalleryView`, `BuilderCanvasView`, `BuilderPreviewView` and `TreePictures`,
    which each look the theme up by widget. Task 10 misses `LocationWidget.swift`, which has its own Edit Widget card. Task 6
    misses the tree checker and `blocks/chart.py`, `list.py` and `pattern.py`, so its L may be low.
11. **Two board tasks don't fit.** T-8715's done-when says saved designs compile to the same bytes; task 6 changes that, so
    rewrite it. T-6827 is about "When tapped" and may be closed unbuilt, so task 11 needs its own look at the card.
12. **The first pick compiles and runs.** Say what happens to edits saved but not sent, and to a widget that counts its runs.
    (My judgement; not traced.)

## Note

13. "Dark mode uses" another theme needs a rule: a theme has one typeface and one corner size, so say whose is used.
14. **The recommendation is right, in my judgement; the first release is too big.** Only Paper ships, and the per-copy row is
    the least proven part. I would release 2 to 7, 9 and 13 first, and 10 to 12 after a look on a phone.

## Looked at and found right

- Every figure from `count.py`: 90, 73, 17, 22, 62, 11, and 3 of 69.
- Both manifest readers keep parts they don't know, and every Swift writer I found passes them on.
- Duplicate, project files and backups carry `pywidget.json`.
- Nothing calls T-8713's theme file code yet, and one function gives every widget the same theme.
- Pages draw in the old table.
- The extension can carry a theme per copy without a new folder.
- No Pro lock (#534).

## Not checked

- Anything on a phone or Simulator, including redraw time and the extension's memory.
- The drawings, and "21 of 23" premades.
- Whether an older app refuses the new form cleanly.
- Get from the Gallery after task 6.
- Whether an Investor has answered `setup-tab.md`'s open item E.
{% endraw %}

</div>
