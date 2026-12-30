---
layout: "default"
title: "The Gallery&#x27;s titles: a style guide"
section: "documents"
description: "Maren, 30 December 2026. T-14985, and T-15012 for Extra Large. Asked for by Jeremy in #688: the titles shift when you tap between the widget sizes. This is a design; nothing in it is built."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/gallery-card-guide.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 70 · Wed Dec 30</span><span><code>pywidget/docs/design/gallery-card-guide.md</code></span></div><h1>The Gallery's titles: a style guide</h1><div class="byline"><span>By Maren, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 30 December 2026. T-14985, and T-15012 for Extra Large. Asked for by Jeremy in #688: the titles shift when you tap between the widget sizes. This is a design; nothing in it is built.

**The rule in one line: when you tap another size, only the widget changes. The title keeps its place, its size and its letters.** Extra Large is the one exception: there the parts around the widget slide too, but never the title. It has [its own section](#extra-large).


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
| Extra Large, upright | Real size: the picture area grows, see [Extra Large](#extra-large) |

</div>


**The price: on an iPhone a Large no longer shows at its real size**, which the agreed page promises (`documents/app/gallery-page.md:952`). It stands narrower than a Medium, and its smallest words are harder to read. I still prefer it, because the title stays. A 48-point band would show a Large at 84 percent, but hold every title to 44 points.

## How it moves

1. A tap on a size: the widget glides from the old size to the new in 0.36 seconds, its lower edge staying put, while the old picture fades into the new inside it.
2. The title, the buttons and the shapes stand still. To and from Extra Large, the shapes move with the picture area's lower edge.
3. A tap on a sample: only a fade. Samples that change by themselves do the same, in 0.6 seconds.
4. With Reduce Motion on: a fade only, no glide.

**The other cards need no change.** On the new Gallery's front and in the old Gallery there is no size to tap that moves a title.

## Extra Large

Jeremy wants it at its real size, and other parts may slide to make room for it (#688). Drawn with the Gallery's own Countdown widget, before, halfway and after, light and dark:

- The iPhone sheet, with two versions to compare
- The iPad sheet
- The single pictures and the code that draws them

A check in that code found the title in exactly the same place on every picture of a device.

### Upright, on an iPhone


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Upright, on an iPhone, scrolls sideways" style="--tw:823px" markdown="1">

| | A. Real size (recommended) | B. Only the picture area grows |
|---|---|---|
| Widget | 354 × 570, 100 percent | 315 × 507, 89 percent |
| Picture area | down to the foot, 774 | down to 708, over the row of sizes |
| Row of sizes, "Sample data" | slide down into the foot, left of Get. The row scrolls sideways and fades at its ends | slide down, but stay on their own band |
| Foot | the name, the maker and "Uses the clock…" fade out. Get stays | as it is |
| Details | under the foot; scroll to it | under the foot; scroll to it |

</div>


I recommend A. It is what Jeremy asked for, and the widget is seen exactly as it will stand on the Home Screen. **The price:** while Extra Large is chosen, the foot doesn't say what the widget uses. Those words come back when another size is tapped or the page is scrolled. If they must always be in sight, take B.

Both are for a screen 874 high. A fits when the space between the title's band and the foot, less 8 above and 15 below, holds the widget. On a lower screen the widget is drawn smaller, as large as that space allows, and the sizes still go into the foot.

### Wide, on an iPad


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Wide, on an iPad, scrolls sideways" style="--tw:631px" markdown="1">

| Part | Upright, 820 × 1180 |
|---|---|
| Widget | 628 × 300, 100 percent, centered on the page, 12 above the picture area's edge |
| Picture area | grows from 468 wide to the whole page, 788. Its height stays 640 |
| Title | stays centered over the left 468. It doesn't move to the new middle |
| Details, and About where a widget has one | slide down 640, beside the sizes |
| Sizes, Get | stay |
| Shapes | grow with the picture area and sink 44, so that none touches the title. The lowest one is drawn 44 taller |

</div>


On its side the picture area is 689 wide by the app's own rule, so the 628 fits and nothing slides. That is worked out, not drawn.

### How it moves

1. Everything slides together in the same 0.36 seconds, and back the same way.
2. The old picture is gone by halfway; the new one comes in over the whole move. So two texts never lie over each other.
3. The row of sizes takes the foot's colors when it arrives there, not on the way.
4. A shape that would lie under the title and make it hard to read fades out, by the app's own rule of 3 to 1.
5. With Reduce Motion on: a fade only, nothing slides.

### Where the numbers come from


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Where the numbers come from, scrolls sideways" style="--tw:640px" markdown="1">

| Number | From |
|---|---|
| iPhone 18 Pro: screen 402 × 874, 62 kept free at the top and 34 at the bottom | The screen: `documents/app/home-screen-layouts.md:1160`. The kept-free edges: `ShowcaseCardTests.swift:359` and `ShowcaseScreenTests.swift:614`, for the 17 Pro. **That the 18 Pro's are the same is a guess** |
| Medium there, 353.67 × 168.33 | measured, `documents/app/home-screen-layouts.md:1160` |
| **Extra Large there, 353.67 × 569.67** | **worked out, not measured:** two more pairs of rows of 200.67 on a Medium. The same sum gives the iPhone 17e's measured 342 × 554 |
| iPad Air 11-inch: Medium 300 × 136, Extra Large 628 × 300 | measured upright, `documents/app/widget-sizes.md` |
| The page on the iPad, 788 × 1148 | `documents/app/gallery-page.md:1104`, worked out |
| **What an iPad lays a widget out on before shrinking it, 342 × 155 and 715 × 342** | **a guess:** 715 × 338 is in our design system; the rest is from memory. It only sets how small the words are |
| Where the page's round button stands on the iPad, 4 under its edge | read from the code, not seen on an iPad |
| The frames, the status bar and the round corners | illustration only |

</div>


## For the engineer who builds it

- **The title:** `ShowcaseNameFit` (`ShowcaseMade.swift:94`, `ShowcaseScreen.swift:684`) takes the band as its room, not what the widget leaves, and splits the rows itself. `hasRoom` asks for 56 points and would refuse the small iPhone's band of 48.
- **The widget's size:** `ShowcaseMeasures.scale` (`ShowcaseScreen.swift:395`) and the stage's `place` (`ShowcaseStage.swift:386`). `nameInBar` is then never true.
- **Scrolling:** `named` and `ShowcaseStageNow` (`ShowcaseScreen.swift:526`) follow the widget's top edge.
- **The glide, the uncertain part:** `ShowcaseFades` draws the whole stage twice, the widget too, and `ShowcaseStageView` turns every other movement off. The widget has to come out of the two copies and be drawn once, with its frame moving and its picture fading. The title, ground and shapes can keep today's fade: two titles in one place look like one.
- **Tests:** a new one, that the title's box is the same for every size and sample. Three expect today's rule and change: `ShowcaseScreenTests.swift:384`, and in `ShowcaseStageTests.swift` "KeepsTheGroundAndThePart" and line 585.
- **Extra Large, sizes:** the page draws a Medium at 338 × 158 and an Extra Large at 342 × 554 on every iPhone 390 wide or more (`GalleryFamily.size`, `ShowcaseHome.scale`). "Real size" needs each phone's own numbers.
- **Extra Large, the slide:** the stage's height (iPhone) and width (iPad) in `ShowcaseMeasures` follow the chosen size. On the iPhone the row of sizes is drawn once and goes from the deck into `ShowcaseGetFoot`. On the iPad the stage has to lie over both of the columns in `whole()`, and the right one starts 640 lower.
- **Extra Large, VoiceOver:** the row of sizes keeps its place in the reading order. What the widget uses must still be read out while its words are hidden.
- **`gallery-page.md`:** line 952, "The large name", "The small name" and "The change".
- **Hours, a guess:** 6 to 8 for the title that stays, and 6 to 10 more for the glide. The first alone already ends the jumping.

## Not confirmed

- I read the code and drew from it; I didn't watch it on a phone. I took Jeremy's "card" to be the widget's page in the new Gallery, because that is where the title moves.
- The letters in the pictures are close to the iPhone's, not the same, and iOS may split a long name's rows elsewhere today.
- Medium cuts "Launch day" short in the Extra Large pictures. By my sum the real widget does too, since its refresh button takes 39 points from each row. I haven't seen that on a phone.
- How smooth the glide is has to be seen on a real iPhone.
{% endraw %}

</div>
