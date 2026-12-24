---
layout: "default"
title: "Phone look: a photo on a Tinted and on a Clear Home Screen"
section: "documents"
description: "Idris, Wed 12-23-2026, 7:16 to 7:29 PM ET (before the change), 8:02 to 8:14 PM ET (after its first version) and 9:03 to 9:12 PM ET (after the second, commit 6950d8c526, which also looks at a picture&#x27;s clear parts)\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/phone-look-tinted-pictures.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/research/phone-look-tinted-pictures.md</code></span></div><h1>Phone look: a photo on a Tinted and on a Clear Home Screen</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, Wed 12-23-2026, 7:16 to 7:29 PM ET (before the change), 8:02 to 8:14 PM ET (after its first version) and 9:03 to
9:12 PM ET (after the second, commit 6950d8c526, which also looks at a picture's clear parts). T-12560, from the white
square seen in T-10616 (`tinted-picture.png`, commit 6293a0770c). The "after" pictures here are from the last run; the
photo came out the same in both.

**One phone model:** the company iPhone SE (3rd generation, iPhone14,6), iOS 27.3, light appearance, a Large widget, a
Debug build. One wallpaper and one tint colour, the blue the phone was set to. Dark was not looked at.

## In short

A photo that fills a widget, with words over it, and nothing said in the script about tinting:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: In short, scrolls sideways" style="--tw:606px" markdown="1">

| Home Screen | Before | After |
| --- | --- | --- |
| Full colour | photo and words | the same |
| Tinted | a white block, no words | photo and words |
| Clear | a white block, no words | photo and words, faint where the wallpaper is pale |

</div>




The two full-colour shots are the same but for the app's mark of a failed run in the corner, which only the second has
(also seen in T-10616's evening run; why is not known).

## Why it was white

On those two Home Screens iOS draws a widget in its accented mode: it drops each piece's colours and keeps its shape. A
photo's shape is a full rectangle, so it became a white one, and the words over it are drawn in white too. WidgetKit lets
an Image say how it wants to be drawn there (`widgetAccentedRenderingMode`); the app passed nothing unless a script named
a mode. The same photo side by side, before the change:



The same on Clear: clear-modes.png.

## What the app does now

A photo that names no mode asks for `desaturated` and is drawn at 60%; so does every picture but ink on clear ground,
which is drawn as its shape ([below](#ink-on-clear-ground)). Desaturated is white ink, thicker where the photo
is lighter, so at full strength it is brighter than the photo was and white words over it get weaker. Contrast of white
against the picture beside the words, middle value, read from the shots' pixels (3 is the usual least for large words):


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What the app does now, scrolls sideways" style="--tw:785px" markdown="1">

| Drawn as | Tinted, photo | Tinted, pale photo | Clear, photo | Clear, pale photo |
| --- | --- | --- | --- | --- |
| Desaturated, 100% | 2.4 to 2.9 | 1.3 to 1.4 | 1.4 to 1.9 | 1.1 to 1.2 |
| **Desaturated, 60% (the app's choice)** | **3.5 to 4.7** | **2.5** | **1.7 to 2.4** | **1.6** |
| Desaturated, 40% | 7.3 | 4.7 | 3.6 | 2.6 |
| `fullColor` | 4.5 | not tried | 4.5 | not tried |

</div>


In full colour the same words have 4.5 on the photo and 1.5 on the pale one. The numbers move with the place on the widget,
since the glass lets the wallpaper through: on Clear the bare glass itself gives white words 2.0 at the left edge and 9.0
at the right. So on Clear with a pale wallpaper every white word on a widget is faint, with a picture or without.

- `fullColor` gives the best contrast and keeps the photo as it is, but it is the one coloured thing on a Home Screen the
  person asked to tint. A script can name it. That is a choice of look and can be turned round in one line
  (`TreeImage.accentedMode`).
- 40% reads better still, but the photo itself is hard to make out, most of all a pale one.

Pictures: tinted, clear.

## Ink on clear ground

The first version drew every picture in its greys. Black has no light in it, so black ink on clear ground was drawn as
nothing: the cell "desat. 60%" below is the same grid as "black, None", drawn that way, and it can't be seen at all.



So the app now reads a small copy of the picture (at most 256 pixels a side), and only on these two Home Screens. If at
least 5% of it is clear, and its ink is one flat colour or dark on the whole (a mean lightness under 0.3 of 1), the picture
is drawn as its shape in solid white, as before T-12560. No other cell below names a mode. Contrast with the widget's ground
beside it, from the shots' pixels at one place in each cell:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Ink on clear ground, scrolls sideways" style="--tw:931px" markdown="1">

| Picture | Drawn as | Tinted | Clear |
| --- | --- | --- | --- |
| A Builder grid of black and None | its shape | 6.3 | 2.0, over pale wallpaper |
| The same in greys at 60%, the first version | greys | not seen | not seen |
| A grid of blue and None | its shape | 9.5 | 3.4 |
| A dark blue disc with a yellow middle, on clear | its shape; the middle can't be told apart | 6.2 | 2.0 |
| Many greys cut round, as a round photo is | greys | 1.7 | 1.2, faint |
| The photo with an alpha channel, nothing clear | greys, words over it read | as the photo | as the photo |

</div>


The same on Clear and in full colour,
where nothing changed.

Limits: white words over such a shape are lost in it, as they were before. By the same rule a dark photo cut round is drawn
as a white shape (from the rule and a drawn picture read on the Mac, not looked at on the phone). A script can name a mode
for either; the Builder has no setting for it.

## Other kinds of picture



- A black and white grid with nothing clear, as a QR code is: a white block before, its squares show now.
- A disc of two colours on clear ground: one flat white disc before, and now again. In greys ("disc, desat.", at full
  strength) its two tones show but the dark one is faint (1.24).
- A symbol: white, as before.
- **Words on a solid colour, with no picture, are still a white block** ("words, panel"). The app draws any solid colour as
  solid white there. That is another fault, with its own board line.
- The Gallery has no widget that draws a picture: its widgets' images are all symbols. So there was none to look at.

## How it was looked at

`TintedPictureDeviceUITests` places one hand-written widget, sets the Home Screen to each look and shoots it. The photo
fills the widget with a name and a label over it, and the test is green only when the label is read off the widget. Before
the change it was red on Tinted and on Clear, twice each; after each version, green at the first try in all three looks.
The other boards are pictures to look at: no test judges their cells. The grids in them are written by the test's script
in the form the Builder writes (an indexed PNG whose None is a clear colour), not by a Builder project. The photo is
Chelsea the cat, by Stefan van der Walt, CC0 (`log/assets.md`); no such photo was in the repository.
{% endraw %}

</div>
