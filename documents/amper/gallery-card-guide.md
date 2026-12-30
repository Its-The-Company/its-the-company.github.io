---
layout: "default"
title: "The Gallery&#x27;s titles: a style guide"
section: "documents"
description: "Maren, 30 December 2026. T-14985. Asked for by Jeremy in #688: the titles shift when you tap between the widget sizes. This is a design; nothing in it is built."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/gallery-card-guide.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 70 · Wed Dec 30</span><span><code>pywidget/docs/design/gallery-card-guide.md</code></span></div><h1>The Gallery's titles: a style guide</h1><div class="byline"><span>By Maren, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 30 December 2026. T-14985. Asked for by Jeremy in #688: the titles shift when you tap between the widget sizes. This is a design; nothing in it is built.

**The rule in one line: when you tap another size, only the widget changes. The title keeps its place, its size and its letters.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" data-n="1 2" style="--tw:139px" markdown="1">

| Today | With this guide (mockup) |
|---|---|
|  |  |

</div>


Both are drawn by code from the numbers below, for an iPhone 393 points wide. A check on the second picture found each title in exactly the same place on Small, Medium and Large.

## What moves today, and why

On the widget's page in the new Gallery, the title is fitted into whatever room the widget leaves.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What moves today, and why, scrolls sideways" style="--tw:960px" markdown="1">

| What you see | Why | Where (`pywidget/ios/App/Gallery/Showcase/`) |
|---|---|---|
| The title jumps sideways | It is centered over a Small and starts at the left edge over every other size | `ShowcaseMade.swift:98` |
| On Large, the big title vanishes and a small one appears between the round buttons | A Large at full size leaves no room, so the title goes from up to 96 points to 19 | `ShowcaseMade.swift:97`, `ShowcaseStage.swift:399`, `ShowcaseScreen.swift:526` |
| On a small iPhone, a short title's letters also change size | Their size follows the height that is left over the widget | `ShowcaseMade.swift:97` |
| For a third of a second you see two titles | The old stage fades out over the new one, each with its title in its own place | `ShowcaseViews.swift:43`, `ShowcaseScreen.swift:116` |

</div>


`GalleryTileRule.swift` and `GalleryPagerViews.swift` don't cause it: the first decides what a tile may do, the second keeps the title in place.

## The guide

Heights are in points, from the top of the screen.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The guide, scrolls sideways" style="--tw:1122px" markdown="1">

| Part | iPhone | Small iPhone (under 700 high) | iPad |
|---|---|---|---|
| Stage: title and picture together | 468, as today | 326, as today | up to 640, as today |
| **Title's band** | 76 high, starts 48 under the top of the round buttons | 48 high, same start | 120 high, or 76 where the stage is under 600 |
| **Picture area** | the rest: 8 under the band, down to 12 above the stage's edge. 270 high | 186 high | 424 high at the full stage |
| Title, one row | 72, down to 40 | 44, down to 24 | 112, down to 40 (72 in the lower band) |
| Title, two rows | 36 each | never | 54 each (36 in the lower band) |

</div>


- **Place.** The title is centered in its band, and the widget is centered under it. A maker's own page may start at the left edge instead, but then on every size.
- **Name length.** The title takes one row, as large as fits. Below 40 it takes two rows, split where the two are most even. A single long word gets smaller instead. The band never grows or shrinks.
- **Font.** The widget's own kind of letters and weight, read once from its first sample, then kept for every size and sample. A maker's larger letters stop at the band.
- **Colors, samples and settings** may change the title's color, never its place, size or font. Contrast stays as now: 4.5 to 1 on the ground, 3 to 1 on shapes.
- **Larger text on the iPhone.** The title stays as it is, as today; the words below grow.
- **Scrolling.** The title goes, and the small one between the buttons comes, when the widget's top edge reaches the band. That is after about 19 points of scrolling on Large and 120 on Small and Medium. Today it is 134 for all, which would let a Large slide over its title.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The guide, scrolls sideways" style="--tw:582px" markdown="1">

| Widget size, on an iPhone 393 wide | How it stands in the picture area |
|---|---|
| Small, Medium, Lock Screen | Real size, on the lower edge |
| Large | Drawn at 76 percent: 258 × 270 instead of 338 × 354 |
| Extra Large, upright | Drawn at 49 percent: 167 × 270 |

</div>


**The price: on an iPhone a Large no longer shows at its real size**, which the agreed page promises (`documents/app/gallery-page.md:952`). It stands narrower than a Medium, and its smallest words are harder to read. I still prefer it, because the title stays. A 48-point band would show a Large at 84 percent, but hold every title to 44 points.

## How it moves

1. A tap on a size: the widget glides from the old size to the new in 0.36 seconds, its lower edge staying put, while the old picture fades into the new inside it.
2. The title, the buttons and the shapes stand still.
3. A tap on a sample: only a fade. Samples that change by themselves do the same, in 0.6 seconds.
4. With Reduce Motion on: a fade only, no glide.

**The other cards need no change.** On the new Gallery's front and in the old Gallery there is no size to tap that moves a title.

## For the engineer who builds it

- **The title:** `ShowcaseNameFit` (`ShowcaseMade.swift:94`, `ShowcaseScreen.swift:684`) takes the band as its room, not what the widget leaves, and splits the rows itself. `hasRoom` asks for 56 points and would refuse the small iPhone's band of 48.
- **The widget's size:** `ShowcaseMeasures.scale` (`ShowcaseScreen.swift:395`) and the stage's `place` (`ShowcaseStage.swift:386`). `nameInBar` is then never true.
- **Scrolling:** `named` and `ShowcaseStageNow` (`ShowcaseScreen.swift:526`) follow the widget's top edge.
- **The glide, the uncertain part:** `ShowcaseFades` draws the whole stage twice, the widget too, and `ShowcaseStageView` turns every other movement off. The widget has to come out of the two copies and be drawn once, with its frame moving and its picture fading. The title, ground and shapes can keep today's fade: two titles in one place look like one.
- **Tests:** a new one, that the title's box is the same for every size and sample. Three expect today's rule and change: `ShowcaseScreenTests.swift:384`, and in `ShowcaseStageTests.swift` "KeepsTheGroundAndThePart" and line 585.
- **`gallery-page.md`:** line 952, "The large name", "The small name" and "The change".
- **Hours, a guess:** 6 to 8 for the title that stays, and 6 to 10 more for the glide. The first alone already ends the jumping.

## Not confirmed

- I read the code and drew from it; I didn't watch it on a phone. I took Jeremy's "card" to be the widget's page in the new Gallery, because that is where the title moves.
- The letters in the pictures are close to the iPhone's, not the same, and iOS may split a long name's rows elsewhere today.
- How smooth the glide is has to be seen on a real iPhone.
{% endraw %}

</div>
