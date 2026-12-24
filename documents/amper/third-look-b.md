---
layout: "default"
title: "A third look: 14 more Pages, and the rows"
section: "documents"
description: "Idris, 24 December 2026, for T-12769. Read, not run."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/third-look-b.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/pages-any/third-look-b.md</code></span></div><h1>A third look: 14 more Pages, and the rows</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 24 December 2026, for T-12769. Read, not run.

**Ten of my 14 are whole; four lack something no row names.** Without those four, `plan_count.py` gives 37 after row 14 and 41 after row 15, not 40 and 45. Four phrases in the rows bring them back.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:582px" markdown="1">

| Page | Verdict | Missing, or a note |
|---|---|---|
| 4 Table | smaller | **Editing a cell**: not in row 15's list |
| 24 Paper to PDF | smaller | **Scanning paper** (edges, flattening): row 14 says only "camera" |
| 47 Words off a sign | smaller | **Reading words in a picture** |
| 58 Floor plan | smaller | **A picture sharp when pinched** (fact 1) |
| 25 Stock count | whole | Only Screen 2 says "read a code"; row 14 should |
| 48 Sound clips | whole | Only Screen 2 says "play"; row 14 should |
| 56 Star names | whole | If row 1 shows Python redraws smoothly |
| 69 Large words | whole | Row 14 should say words arrive during speech |
| 20, 40, 53, 63, 65, 67 | whole | – |

</div>


## Read in the code

Paths are under `pywidget/ios/`.

1. A picture over 1.5 million pixels or 1 MiB isn't drawn (`Shared/TreeNodes.swift:712-716`). A photo made to fit has no finer detail to show when enlarged.
2. Edit with AI is told that the Builder makes widgets, and that Pages are "ordinary files" (`App/AIEdit/AIEditBuilder.swift:38-52`).
3. A Page's failure already carries its line (`App/Pages/ProjectPage.swift:337-371`).
4. I found nothing in `ProjectPage.swift` that shows what a Page prints, and no text field in `pywidget_ui`.

The rest is judgement.

## Does the first version stand without row 11?

**Yes, with two additions.** The jump to a line needs nothing from row 11 (fact 3).

- **Prints, in row 9.** Otherwise a function that runs but does the wrong thing gives little clue.
- **Edit with AI learns the Page's design**: a new M after row 8. The plan counts on the AI for people's Python, but no row teaches it a Builder Page (fact 2).

## Sizes


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Sizes, scrolls sideways" data-n="1" style="--tw:536px" markdown="1">

| Row | Now | Honest | Why |
|---|---|---|---|
| 9 | 2 L, M | 2 L, M, S | Fair; the S is Screen 7's strip, with prints |
| 10 | L, M | L, 2 M | Files, photos and saving fill the L; the shared Page is an M, the four small things another |
| 11 | L | L, M | [`testing-a-page.md`](testing-a-page.html) has three M and an S here, before the AI's part |
| 12 | 3 M | 4 M, S | [`free-area.md`](free-area.html) has three M and an S, before the Builder. **No row names the frames' own route** |
| 14 | 5 M | 7 M | Camera is two (photo and codes; paper and words), sound two (record and play; speak and listen) |

</div>


**Move the shared Page out of row 10**, to an M after row 11. Rows 1 to 9 don't need it, and nobody has tried sharing between two iCloud accounts. The first version is then nine L, five M and an S.

## Order

- **Row 3:** "words typed during a two-second function" needs row 7's field. Move that test there.
- **Row 6:** Screen 2 shows a camera, map and free area, built later. Ask only for its groups.
- **Row 9: after 2 and 8.** "Same place" includes the open screen, which row 8 makes.
- **Row 10: after 4 and 8.** Asking before deleting belongs to row 8's Remove.
- **Row 14:** after 10 is right, but Pages 20 and 56 also need 12.

## The plan is behind its script

It says 15 whole after row 11, then 20 and 27. The script prints **14, 18 and 26**; 10, not 11, of the easy ones after row 11; and 41, not 42, with an early Web area.
{% endraw %}

</div>
