---
layout: "default"
title: "T-7550: the well look for the two extra-large Gallery pages"
section: "documents"
description: "For Idris&#x27;s build. Inside the IDE spec 9.2 Tile and the approved voice rule (creative/approved.md item 8: plain words, sentence case). No new colour, type, shape or chip. Sizes from documents/app/widget-sizes.md\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7550-well-look.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-7550-well-look.md</code></span></div><h1>T-7550: the well look for the two extra-large Gallery pages</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
For Idris's build. Inside the IDE spec 9.2 Tile and the approved voice rule (creative/approved.md item 8: plain words,
sentence case). No new colour, type, shape or chip. Sizes from documents/app/widget-sizes.md (measured, iOS 27.0).

**Names (String Catalog, comment "Gallery, fam.*" like the others)**
- `fam.xl` = "Extra large" for `systemExtraLarge`.
- `fam.xlport` = "Extra large portrait" for `systemExtraLargePortrait`.
- `fam.scaled` = "{family} · {percent}% size", new, for a tile scale that is not 0.5; `fam.half` stays for 0.5.
- Family lines: "Extra large · half size" (iPad), "Extra large portrait · 30% size" (iPhone). No dot inside a name.

**Sizes the well draws at (GalleryFamily.size)**
- `systemExtraLarge`: 628 x 300, the measured iPad Air 11-inch (M4), the iPad we test on.
- `systemExtraLargePortrait`: 342 x 554, the measured iPhone 17e.
- render.py and TreeNodesTests.sizes keep 715 x 338; the Gallery's table is its own, as Small to Large already are.
- The 0 pt failure was size()'s default: an extra-large view drawn in 158 x 158. With real sizes it goes.

**Scale rule:** the largest of 0.5, 0.4, 0.3 that leaves at least 8 pt between the drawn page and every edge of the
194 pt well in the narrowest tile (358 pt; Large at 0.5 leaves 8.5 pt, the tightest today).
- Extra large: 0.5, drawn 314 x 150; 22 pt each side on iPhone, 33 to 40 on iPad, 22 above and below.
- Extra large portrait: 0.3, drawn 103 x 166; 14 pt above and below. (1/3 leaves 4.7 pt; 0.35 leaves 0.)
- 715 x 338 at 0.5 would be 357.5 in a 358 well, flush with the card: the reason not to draw the Gallery at 715.
- The detail sheet draws each family at 100% where it fits (spec 9.2); where it doesn't, the well is scaled down as one,
  never above 1, to the width it is given less 16 pt a side (GalleryDetailWell, after Pernille's review): on an iPad's
  540 pt form sheet the extra large draws at about 76% (476 x 227), not clipped at 628.

**Inner margin:** 16 pt on every side, GalleryFamily.margins as for Small, Medium and Large (the default branch
already gives it; add nothing). Well corner radius 22 like the other Home Screen families.

**Order and which pages show**
- Small, Medium, Large, then the extra-large page, then the Lock Screen pages: the iOS widget gallery's order.
- A device shows only the extra-large page it can place: iPad `systemExtraLarge`; iPhone on iOS 27 or later
  `systemExtraLargePortrait`; an iPhone before iOS 27 neither. Vibrant stays Small and Lock Screen only (9.2).
- The tile opens on its first page as now; the remembered page rule is unchanged.

**What not to do**
- No device frame, Apple artwork, "iPad"/"iOS 27" badge or new chip on the page; the family line says it all.
- No crop or clip to make a page fit: scale by the rule, and never below 0.3.
- Don't change the 194 pt well height (rows must align), render.py's or TreeNodesTests' sizes, or fam.half's text.
- No generated images anywhere in this work; shots in ops/evidence/ are Simulator captures only.
{% endraw %}

</div>
