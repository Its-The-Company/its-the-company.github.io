---
layout: "default"
title: "Moving widgets and presets in the Gallery"
section: "documents"
description: "A study for an Investor&#x27;s two questions in #688 (December 30, 2026, 12:40, 12:50 and 12:56 PM ET). By Maren. Nothing here is built. Hours are a guess, counted from the steps and not measured; they include tests and a\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/gallery-moving-cards.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 70 · Wed Dec 30</span><span><code>ops/plans/gallery-moving-cards.md</code></span></div><h1>Moving widgets and presets in the Gallery</h1><div class="byline"><span>By Maren, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
A study for an Investor's two questions in #688 (December 30, 2026, 12:40 PM, 12:50 PM and 12:56 PM ET). By Maren. **Nothing here is
built.** Hours are a guess, counted from the steps and not measured; they include tests and a second worker's check.

## The short answer

Both questions have one answer, and it is already on the page you pointed to: **the row of samples under the sizes** ("Partly
cloudy", "Rain", "Night"). Those samples are the presets. They gain three things.

1. **A sample can move.** Amper plays the widget's own movement from its drawing. No video, no upload, nothing new to store.
2. **Get can bring the sample you picked.** Pick Red, tap Get, and the widget arrives in Red. The line by Get says so.
3. **Amper fills in the row for the maker.** A maker can publish without touching it, or add a preset with one tap.

Videos stay what the drawings already made them: one optional sample a maker can add. They are not how movement is shown.

The page we start from, the whole page:



What it gains (dark):



## 1. Moving widgets

**Today.** On a widget's page the stage already draws the widget with the same code that draws it elsewhere in the app, so by
reading the code a moving widget should move there (`ShowcaseScreen.swift:478-488`). The front's cards are still pictures, each
drawn once (`ShowcaseFront.swift:384-404`). Nobody has written down seeing a loop on the new page on a phone.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. Moving widgets, scrolls sideways" style="--tw:1145px" markdown="1">

| | A. Amper plays the widget itself | B. Amper records a short clip | C. The maker uploads a screen recording |
|---|---|---|---|
| What it takes | Mostly there. The app has a player that draws one frame at a time (`InAppFrames.swift:4-31`). About 5 to 6 hours with the first step below | A recorder and a video player. The app has neither. About 10 hours | A picker, a trimmer, a player, storage and review. About 10 hours |
| Smoothness | At the widget's own speed. The player was made for one at a time; many at once isn't proven | Smooth, and lighter when many play | Whatever was recorded |
| Battery | Draws while it plays, so few should play and not for long. We have no battery figure for iPhone (`tiled-battery.md:33`) | Lower while playing, also not measured | Same as B |
| Storage and hosting | Nothing. The movement is a few numbers in the drawing | A file for each size, light and dark, made again at every change | Up to 20 MB each, the limit already drawn (`stage-templates/README.md:89`) |
| Review by you | A look at the moving sample | The same, plus the file | Each video watched to its end |
| Privacy | Sample data only | Sample data only | A recording can show a person's messages, photos or place |
| True to the Home Screen | Yes: the frame the widget would show at that moment (`InAppFrames.swift:9-11`) | True when made, old after a change | Can't be known |

</div>


**Recommended: A.** It is the lightest to keep, the most honest, and a maker does nothing for it.

**The same on the Home Screen?** The Gallery would play at the widget's own speed, never smoother. On build 11 you said the usual 30
frames a second looks smooth on the Home Screen, and that slow ones look choppy, such as 2 a second on the Lock Screen
(`widget-animation-limits.md:88, 121`). A choppy widget should look choppy here too. Neither was measured.

**The rules that keep it calm:**

- **On a widget's page, one thing moves:** the widget on the stage. The small samples in the row stand still. Today each of them is
  drawn with the same code as the stage (`ShowcaseScreen.swift:1228-1242`), so they'd all move at once. That is the first fix.
- **On the front, one card moves:** the large one at the top. It plays once through when the page is at rest, then stands still.
  Nothing moves while you scroll. A Gallery full of live widgets once lost 27% of its frames (`scrolling-smoothness.md:56`; our
  limit is 5%). We'd measure on a real iPhone before a second card moves.
- **Still** with Reduce Motion (works today, `TreeAnimation.swift:27`), and with Low Power Mode and VoiceOver (new for loops).
- **The round button by the sizes** stops the samples' turns today. It would stop the movement too, and stay stopped.
- **A moving sample gets its full loop** before the next one comes. A turn is 5 seconds today; loops are 2, 5 or 10.
- **A widget that doesn't move stands still.** Nothing is faked to make a card livelier. Its row still changes by itself from
  sample to sample, as it does in the drawings.



**How much would move?** Not much yet. Of the 114 widgets of our widget study, 15 move by themselves and 3 more after a tap. Our
pattern widgets start on Still, with Moving as a choice (`documents/app/gallery.md:133`), so they need a "Moving" sample to show
it. These widgets are a proof of <span title="One product idea inside a lane. C1 is the lane&#x27;s first idea.">concept</span>; the count only shows how rare movement is.

**One thing comes first.** In the recording of Build 26, the Gallery's pictures stayed blank for 9.5 seconds after a scroll. That
fix is already first in line. Movement on the front waits for it; the widget's own page doesn't have to.

## 2. A sneak peek: presets, choices or videos

**Presets are the better idea.** Single choices on the page need a small Setup screen inside the Gallery: more to read before Get,
and every mix must look right. A preset is one tap, looks right because someone chose it, and has a name.

**There are two kinds of sample, and the page must be honest about it:**

- **A choice:** a color, a style, Moving. The widget can be set up that way, so Get brings it. By Get it says "Arrives in Red."
- **A moment:** rain, night, a break. It shows what the widget looks like then. Get can't bring rain, so no line is added.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. A sneak peek: presets, choices or videos, scrolls sideways" style="--tw:754px" markdown="1">

| | Presets in the row | Choices to tap on the page | Videos |
|---|---|---|---|
| For the person | One tap, one row they know | A second row or a sheet | Watch, don't touch |
| For the maker | Filled in already | Choose which ones to show | Record, cut, upload |
| For your review | One quick look for each, 8 at most | Every mix | Watch each one |
| What Get brings | The one on the stage | The mix | The usual one |

</div>


**How many:** 1 to 8, the limit already drawn (`stage-templates/README.md:89`). We'd aim for 3 to 5: more than four don't fit
beside each other on an iPhone.

**Who makes them:** Amper does, from the widget's own moments and settings. That rule is already written: "the moments of that day
and the choices in Setup that change the widget's picture, the day first, 8 at most" (`stage-templates/README.md:108`).

**What is missing:** our own widgets' pages have one sample each today (`ReadyMadeSource.swift:125`), so they have no real row. And
Get doesn't know which sample was picked (`ShowcaseGet.swift:146`). If you already have the widget, picking a sample never changes
yours.

**Taps.** Before Get, the stage takes no taps on the widget (`ShowcaseScreen.swift:506`), and that should stay the rule for
anything that runs. What can work later is a **prepared tap**: the maker's button shows a second picture that was drawn beforehand.
Nothing runs. This has not been tried. An earlier check did something close: the app answered 63 taps in six widgets without Python,
and 60 changed what shows (`gallery-study/findings/B3-live.md:19`). But those were ready-made actions such as Add 1, the kind now
being taken out.
Start with our own widgets: a shared copy may only have a refresh button today (`community.py:186-190`). Which ready-made actions
stay is being settled with the simpler Builder (an Investor's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> today, 2:11 AM ET), so this comes last.

## 3. The setup for a maker

**There is no setup screen in the app today.** It exists as drawings: the step with few parts
and the card step. So this is a change to a plan, not to a screen.



- **No choice made:** the row is filled in, named and in order, all on a made-up day with sample data. The first sample is the
  card. A widget that moves, moves. The maker can tap Done.
- **Choice one, Add a sample.** The drawn list has three ways: a snapshot, a picture, a video. New at the top is **From your
  settings**. It shows the widget's own colors, styles and switches as buttons. Each one tapped becomes a preset.
- **Choice two, Moves or Stands still.** It is in a sample's own panel, and only if the widget moves.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3. The setup for a maker, scrolls sideways" style="--tw:667px" markdown="1">

| | The plan as drawn | With this |
|---|---|---|
| Presets from settings | Only those Amper filled in | One tap each |
| Movement | Not mentioned | By itself, with one switch |
| What the maker must do | Nothing | Nothing |
| New rows on the main setup screen | | None |

</div>


From your settings offers switches, choices, colors and symbols. It leaves out typed words, places, dates, lists and photos, because
those are the maker's own things. Sample names go through the same words check as other names.

## 4. Asking for it in words

Edit with AI opens from its one place, the sparkles button. In this setup the chat's subject is the Gallery page. There is no chat
in the new Gallery today (`documents/app/ai-edit.md:66`), and "the card as the chat's subject" is already planned.




<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. Asking for it in words, scrolls sideways" style="--tw:568px" markdown="1">

| A maker types | What changes |
|---|---|
| "Add a red one and put it first" | A Red sample, first in the row, so it is the card |
| "Show it in every color" | One sample for each color, up to 8 in all; it says which were left out |
| "Show the moving one first" | The order |
| "Don't let the card move" | Stands still, on the first sample |
| "Name this one Night" | The name, up to 16 letters |
| "Take out the dark ones" | Those samples go |

</div>


Every answer says what changed and has **Undo this change**. **It can't** make pictures or videos, run code, use the maker's own data,
make a still widget move, or publish. Asked for that, it says so in a sentence and names what it can do.

## 5. Size and safety

**Size is harmless.** Measured on December 30, on the files in the repository:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 5. Size and safety, scrolls sideways" style="--tw:526px" markdown="1">

| What | Middle one | Largest |
|---|---|---|
| A widget's Python file (227 files) | 3.8 KB | 67 KB |
| The same, without our 113 small study files | 12 KB | 67 KB |
| A design made in the Builder (185 files) | 8 KB | 248 KB |
| One drawing with its sample data, plain widgets | 14 to 25 KB | 304 KB |
| One drawing with its sample data, the clock and weather looks | 179 and 216 KB | 354 KB |
| All pictures of one clock or weather look | 0.6 to 0.7 MB | 2.2 MB |

</div>


- So the "about 13 KB, nearly all under 70 KB" you were told holds: 12 KB without the study's files, and none over 70 KB.
- **A preset is only a few words** ("Color: Red"), about 2 KB at the very most, so eight are 16 KB at most. The phone draws each
  from the design it already has.
- Eight finished drawings of the largest kind would be over our 2 MB limit for a shared widget (`community.py:132`). So we send the
  choices, not the drawings.
- A maker's video, up to 20 MB, is the only heavy part. One more reason to keep it optional.

**No code goes into the Gallery.** A shared widget is a design file: "It carries no Python"
(`pywidget/docs/design/community-gallery.md:80`). The phone draws
it with sample data, buttons do nothing, and it uses no network (lines 399-400 there). Presets and movement keep that as
it is.

**The care belongs to running code, not to storing it.** Running a stranger's Python before Get would mean code you haven't chosen
runs because you scrolled past it. We recommend never doing that. What is safe to show before Get is drawings and prepared
drawings.

**Movement from other makers needs one check more.** Fast flashing can harm people. Shared copies stand still today
(`documents/app/community-gallery.md:224`), and stay so until every moving sample is checked for flashing. That is step 3.

## 6. Steps


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 6. Steps, scrolls sideways" style="--tw:860px" markdown="1">

| Step | What you'd see | Hours |
|---|---|---|
| **1. Samples that move, on our own widgets' pages** | Several samples in each row, the moving ones move, the round button stops them. Then one moving card on the front, once the blank pictures are fixed | 5 to 6 |
| 1b. Get brings the sample | "Arrives in Red.", and it does | 2 to 3 |
| 2. The maker's setup | The row filled in by itself, From your settings, Moves or Stands still | 8 or more |
| 3. Movement in other makers' widgets | Their samples may move, after the flash check | 5 |
| 4. Edit with AI for the row | The sentences above | 3, after the card's own chat |
| 5. Prepared taps | A tap shows the second picture, on our own widgets' pages | 6 |

</div>


**Step 1 is worth having alone.** It shows both ideas on the page you like, in a test build, with no upload, no hosting and no review
to add. Our own samples can be drawn today: the tool that draws every mix of a widget's choices exists (`pywidget_builder.gallery.shelf`).
**Step 2 is the least sure.** An iPhone can't yet draw the made-up day itself; only our own tools can (`stage-templates/README.md:354`).

That is about 29 hours or more in all.

## What we couldn't confirm

- How a loop looks on the new page, and what it costs in battery and frames, on a real iPhone. All of that is from reading the code.
- Whether prepared taps feel right. Nobody has tried them.
- How large a recorded clip would be. None was made.
- Whether a stored sample's clock and its loop fit together exactly. By reading, the loop follows the phone's real clock.
- `documents/app/gallery-page.md` says no build has the new Gallery yet. Build 26 (December 29) does, so that page is out of date.

The pictures are drawn in code from the agreed page's own files; each PNG has an SVG of the same name beside it. Short file names
above are in `pywidget/ios/App/Gallery/` and its `Showcase/`, `pywidget/ios/Shared/Animation/`, `pywidget/python/pywidget_builder/`,
`pywidget/docs/research/`, `documents/app/` and `pywidget/docs/research/gallery-study/drawings/publish/`.
{% endraw %}

</div>
