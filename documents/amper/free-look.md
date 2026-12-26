---
layout: "default"
title: "A look with no limits (T-12876)"
section: "documents"
description: "A page with three made-up widgets: a tide clock, a reading shelf and a walk. You can change every part of them by hand, and nothing is refused. We also made thirty very different looks with it, for thirty made-up\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/free-look.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 66 · Sat Dec 26</span><span><code>pywidget/docs/design/free-look.md</code></span></div><h1>A look with no limits (T-12876)</h1><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Open one file, and make a widget look any way you like. Then answer four questions on #643** (they are in section 4).

It is for an Investor's words there: "the theme should be completely customizable and steerable into however the User wants. There shouldn't be preset options (such as Harbor and Clay)."

## 1. What this is

A page with three made-up widgets: a tide clock, a reading <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> and a walk. You can change every part of them by hand, and nothing is refused. We also made thirty very different looks with it, for thirty made-up people, to learn what the app can't do yet. **It is a drawing, not the app.** Nothing here runs in PyWidget yet. The thirty looks were made as tests, never choices to offer; on December 25 an Investor ruled that all of them become premades, in the same styles, as Weather and Time widgets (#503), 12:31 PM ET). Their drawings are in [look-premades.md](look-premades.html).

**To open it:** in a copy of the repository, open `pywidget/docs/design/free-look/index.html` in Chrome. It needs no internet.

**The first two minutes:**

1. Tap **4:12 PM**. Change its color, its typeface, its size. Drag it somewhere else.
2. Press **Steer** and move one dial. Every change it made is listed, and each can be switched off.
3. Press **Home Screen** and pick one, or use a picture of your own. The widget takes colors from it, and you can still change each one.
4. Press **Questions** for the four open questions, drawn. Press **Made with it** for the thirty looks.

The arrows at the top take any step back. The mark beside each setting says whether the app can do it today.

**Two names used below:** the **Builder** is the part of the app where you make a widget without code. **Python** is the code a widget can be written in.

## 2. The thirty looks



Each look was judged by one of us who hadn't made it, before reading the maker's notes: **28 yes, 2 nearly, 0 no.** The first round, on December 24, gave 17 yes and 13 nearly (1, 2, 3). The 13 were judged again after mending, some more than once (4, 5, 6). So 11 of the 28 came only after mending, and many still have small faults, which the judges' lists name.

**The two still at "nearly":** 14, whose faint time shows at once on one blue Home Screen, while its book names get lost on a tiled one; and 17, whose small words are too small to stitch.

In the table, the last column is what the app's Builder and Python together could draw of it today, from reading the code.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. The thirty looks, scrolls sideways" data-n="1" style="--tw:749px" markdown="1">

| # | Look | Would its person say yes? | How far the app could come today |
|---|---|---|---|
| 01 | Bakery chalkboard | yes | half |
| 02 | One number | yes | most |
| 03 | Torn ticket | yes | hardly |
| 04 | Music page | yes | less than half |
| 05 | Stair window | yes | half |
| 06 | Engine room | yes | half |
| 07 | Courtyard tiles | yes to the eye; its Arabic is unchecked | half |
| 08 | Big and plain | yes | most |
| 09 | Not by color | yes | half |
| 10 | Day and night | yes | half |
| 11 | Off the grid | yes | most |
| 12 | Letters only | yes | most |
| 13 | My own photo | yes | most |
| 14 | Nearly nothing | nearly | hardly; more on Clear |
| 15 | Ugly on purpose | yes | half |
| 16 | Small print | yes | half |
| 17 | Cross-stitch | nearly | half |
| 18 | Neon sign | yes | half |
| 19 | Engraved silver | yes | hardly |
| 20 | Crayon on the fridge | yes | half |
| 21 | Fogged window | yes | hardly |
| 22 | Gold frame | yes | half |
| 23 | Hill map | yes | half |
| 24 | Cut-out letters | yes | hardly |
| 25 | Loud comic | yes, after small mends | half |
| 26 | Book spines | yes | half |
| 27 | One weight | yes | most |
| 28 | Boiled sweets | yes | hardly |
| 29 | Messy notebook | yes | half |
| 30 | All round | yes | half for Walk, hardly for Tide |

</div>


## 3. What can't be reached

The limits in the thirty notes, about 200, (`free-look/looks/notes/`), joined where two are the same. A bold letter is a step in [our plan](palette-plan-checked.html). A T- number is a task on our board. X1 to X4 are new steps that these looks gave us. On the board they are T-12944 (X1), T-12945 (X2), T-12946 (X3) and T-12947 (X4).

### The app doesn't do it yet

In order of how many looks each step opens, then by size. This isn't the order to build in: E1 comes before E3, and the plan has the rest.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The app doesn&#x27;t do it yet, scrolls sideways" data-n="1" style="--tw:1640px" markdown="1">

| # | What a person wanted | What stops it | Looks that met it | The step that opens it | Key in the design file |
|---|---|---|---|---|---|
| 1 | A hand, a typewriter, an old book's letters | The app has the iPhone's four typefaces | 24: all but 08, 11, 14, 18, 21 and 30 | T-13198 for 22 that iOS brings with it; T-8763 for ones we bundle (waits on the Investors); **I** for your own file | `font_file: "Name.ttf"` |
| 2 | Outlined, narrow or gold letters, words round a circle, odd cuts, a tinted photo, a turned word that takes its turned room | T-12339 to T-12344 are written but have not run yet; the rest isn't written | 20: 01–03, 06, 07, 09–11, 13, 15, 18, 19, 22, 23, 25–30 | **N** (T-12339 to T-12344), T-12350, then **P** for each corner alone and **U** to shrink a long curved line | Those tasks' own; P: `corner_each`, `corner_kind`, `outline_dash` |
| 3 | A thick bar, a needle, a dial with numbers, a ring for progress, a bar of leaves or # signs | The Gauge is the iPhone's own, in five forms. Our Progress bar has one thickness | 12: 04, 06, 08–10, 12, 20, 24, 25, 27, 28, 30 | **O** (T-11483), T-11479 | None: they become layers |
| 4 | Chalk, crayon, brick, dots or a garden inside letters, bars and rings | A paint is a color or a fade, never a picture | 10: 01, 05, 07, 09, 17, 18, 20–22, 25 | **E3**, after E1, with T-12354 so a dot is stored once | `{"picture": "<asset>", "fit": "tile", "size": 8}` as a paint |
| 5 | Notes, seedlings, books or sweets for a chart's hours; one color for rising water and one for falling; a wave bent into a ring; hours that start on a line | A chart has one mark and one paint | 10: 04, 05, 08–10, 24, 26–28, 30 | **R** (T-11484, with a shape, turn and paint for each hour), T-11476; T-11479 for the ring | `width`, `ends`, `curve` on the Chart |
| 6 | Brackets on tonight's high water, drips from the digits, notes hung on a line, an arrow that knows what it joins | Every layer has its own place; none can hold on to another | 10: 03, 04, 10, 11, 13, 18, 21, 25, 26, 29 | **X1, new.** Hold a layer to another layer. Points on a chart come with T-11484 | `hold: {"to": "title", "at": "bottom"}` |
| 7 | Every letter from another magazine, no two 2s alike, raised numbers, one dead letter | A line of text has one style | 10: 01, 04, 11, 15, 16, 18, 20, 22, 24, 29 | T-11482, down to one letter. It should add typeface, turn, mirror, and a fixed order, so styles stay put when a number changes | That task's own |
| 8 | Light inside an edge, letters cut in, wet glass, a photo that melts away, a button that gives when pressed | We have never seen any of these in a widget | 9: 01, 06, 11, 13, 18, 19, 21, 22, 28 | **V**, a look on an iPhone. It should add a pressed button, where a turned button takes the tap, and what three glows cost in memory | None until seen |
| 9 | Colored shadows, something rubbed out, one leaf in four corners, another layout at night | In the Builder, shadows are black and come in three sizes, and nothing blends or mirrors. Python can do those three | 9: 01, 10, 11, 15, 18, 20, 22, 25, 28 | **E2** | `shadows`, `blend`, `mirror`, `show_in: "dark"` |
| 10 | A torn, crumbling or wobbly edge | Every edge is clean, and nobody would type the points | 5: 01, 03, 20, 21, 24 | **X2, new.** A rough edge on any layer, its outline or its letters. After T-12342, T-12343 and **P** | `edge: {"kind": "torn", "amount": 3, "seed": 7}` |
| 11 | A photo in pure black and white, in a few flat inks, or in squares | T-12344 tints a picture and does no more | 4: 17, 19, 25, 27 | **X3, new.** Fewer colors, or larger squares, on any picture. After T-12344 | `picture_look: {"levels": 2, "square": 3}` |
| 12 | Brass that shines round a dial, a glow, the strongest pink an iPhone can show | In the Builder, a fade has few colors and few places it may go. Python has more fades, but neither has the strongest colors | 4: 05, 06, 15, 22 | **E1**, with the wider colors | `{"gradient": {…}}`, `"space": "p3"` |
| 13 | Everything held to three lines, or to squares, letters too | Nothing holds a layer in line, and the Builder's places are whole points | 3: 12, 17, 27 | **X4, new.** Guide lines and a grid that layers hold to, half points too. After X1 | `guides: {"x": [16, 120.5], "y": []}`, `grid: 2.5` on the widget |
| 14 | "One size, one weight, everywhere"; one lamp for every shadow; "as if somebody dropped it" | Each layer is set by itself | 3: 06, 11, 27 | **A** for letters, **C** for light and scatter | None |
| 15 | Lines of text closer together | No setting for it. Python can place each line by itself | 2: 12, 16 | **Q**, which gives more space for certain. Less space is not yet proven | `line_space` |
| 16 | VoiceOver to say the words that were hidden or typed as pictures | The Builder can't set it on words; Python can | 2: 02, 12 | T-7909 | That task's own |
| 17 | Colors, or faint letters, taken from a picture | Nothing reads a picture | 2: 13, 14 | **G**, after question 1 | None |
| 18 | A whole widget that starts at the right, with its own digits and hours | The app has no direction | 1: 07 | **W** for the direction. Its digits and hours come after, and have no step on the board yet | `direction: "rtl"`; later `language: "ar"` |
| 19 | A number as tall as the widget, whatever its length | Letters keep their proportions | 1: 02 | **U** | `letter_fit: "height"` |

</div>


The counts for X1 and X3 take in a few looks that wanted something close to it: ten looks for X1, of which about eight fit as it is planned, and four for X3, of which three did. One of the four, 27, now has its covers drawn in thin lines instead, which X3 wouldn't make from a picture. Until these steps are built, Python is the way.

### iOS won't allow it

No step opens these. The last column is what to tell the person. These rest on our records: Apple's documentation and pictures of a real iPhone. None was tried again for this page.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: iOS won&#x27;t allow it, scrolls sideways" data-n="1" style="--tw:858px" markdown="1">

| # | What a person wanted | Looks | What we say |
|---|---|---|---|
| 20 | A ticket's torn end, square corners, holes, a round widget, or light that falls outside the widget | 03, 05, 07, 15, 27, 30 | "Your iPhone gives every widget the same rounded corners, and shows nothing outside them. We can draw your shape inside." |
| 21 | No box at all, only the wallpaper | 14, 30 | "Your iPhone puts a background behind each widget. A photo of your wallpaper comes close. On a Clear Home Screen it is clear glass." |
| 22 | Their own colors on a Tinted or Clear Home Screen | 13 | "Your iPhone colors the words and shapes there. A photo can keep its colors, if the widget asks for that." |
| 23 | Silver that moves as you tilt it, a slow sunset | 10, 19 | "A widget can't feel your iPhone tilt. Your iPhone goes from light to dark at once, but a widget can change its colors step by step by the clock." |
| 24 | No name under the widget | 14 | "Your iPhone writes the app's name there, and PyWidget can't remove it." An iPhone setting hides the names of apps. We believe it hides this one too, but haven't seen it. |
| 25 | More room for small stitched words, or for six lines of one size | 17, 27 | "Your iPhone sets the size. A larger widget has the room." |

</div>


### Only this drawing can't do it

For most of these the app already has a way. We read that in its code; we didn't try it with these looks.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Only this drawing can&#x27;t do it, scrolls sideways" data-n="1" style="--tw:914px" markdown="1">

| # | What was missing here | Looks | In the app |
|---|---|---|---|
| 26 | Moving or turning several parts as one, and which lies on top | 03, 06, 11, 17, 20, 26 | A Row, Column or Layers turns and moves with all it holds |
| 27 | A border that blinks, a tube that flickers | 15, 18 | The Animation block repeats a few drawings on the Home Screen. It stands still if Reduce Motion is on |
| 28 | Room that makes itself: the rest moves down, a long number shrinks but a short one doesn't grow, the least important part goes first | 01, 02, 08, 09 | Rows and Columns do it, with settings for what gives way first, how many lines and how small |
| 29 | Words made from numbers: yesterday's price, a sum, "in two hours" in Arabic, a child's spelling, a typed picture | 01, 07, 12, 16, 20, 29 | Python writes them at each update |
| 30 | A needle, a ring or a scene that follows a number or the hour; three books side by side | 05, 06, 26, 30 | Turn, size and place can follow a number; a List can run across |
| 31 | Letters that sit low, soft or speckled patterns, drops that don't bend the view | 01, 02, 04, 06, 18, 20, 21, 29 | The browser draws these; the app draws its own way |
| 32 | Hints: covered words, words through a border, gray on a wallpaper, how a color-<span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> person sees it | 09, 11, 14, 15 | Not there yet. **L** will check words on any layer against what is behind them, and T-12810 a palette's words. The rest is for this page |

</div>


### Left out, and why

- **Python can draw it, and a setting would serve one look:** columns, hyphens and text that is even on both sides (16; we believe the iPhone's text has no setting for that last one, but haven't tried), a large first letter and a frame with corner pieces (22), map lines, tiny symbols, folds and lettered edges (23), fine engraving, swelling lines and woven initials (19), stained glass and the light it throws (05), patterns inside a map's river and <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">park</span> (09), stars that avoid words (10), letters typed over letters (12), words that keep off a dog's face, a shade behind the words only, and a crop that follows a lamp or a shed (13, 21), an edge on letters that darkens only where it must (21), covers and a map in thin lines (27), one tube bent through a whole word (18), writing that turns the corner (29), route dots each half mile (04).
- **The wish works against itself:** fog thin enough to name a tree through, and light enough at night to read on (21); a real map with no corners (30).
- **Asked for, so not a limit:** a map read before a tide (23), empty space round a circle (30), 6-point type that ignores the larger-text setting (16).
- **The note was wrong, or it's mended:** the page already breaks a long name into two lines (08), shrinks a title to its spine (26), gives day and night a photo each (13) and widens only the gaps between words (16).

## 4. The four open questions of #643

Jeremy has already said yes to matching the Home Screen. These four are still open, and **nothing below is built before you answer.** We tried each one in the page. To answer, reply on #643 by number, or with "yes to all".

**1. Where do the matching colors come from?** We put three widgets on eight made-up Home Screens. One tap gave a set of colors from the screen each time. The page checked the words against the widget's background, by day and by night, and warned about none of the 24. By hand the same takes up to five picks for light and five for dark. But a gray wallpaper gives only gray, so a suggestion alone isn't enough. **We recommend both:** the app suggests colors from a picture of your wallpaper, and you change any of them or pick your own.

**2. What can match besides color?** To our eyes, colors alone already made the widget belong. A typeface, corners and a background gave it more character, and more to go wrong: on one screen the new letters were wider and 4:12 PM almost touched the chart. **We recommend that the person chooses,** each with a switch: colors first, the other three later.

**3. May someone match a widget whose maker didn't offer it?** We put one screen's colors on all thirty looks. Simple ones, such as 02 and 08, took them well. Others broke. The lake photo (13) and the fogged garden (21) vanished under a flat color. The stripes that stand in for color (09) were lost. Dark words landed on dark labels (11, 26). **We recommend yes, on their own copy only, and they can undo it.** After this test we'd add three terms: it leaves pictures and patterns alone, shows the result before it's kept, and checks words against what is right behind them.

**4. Is Paper blank enough as the start?** Paper is the look every new widget starts with. Evan chose it on December 24. Its large words are in a book typeface by day and a rounded one by night, so one widget looks like two. With the iPhone's normal typeface it looks the same in both, and keeps its blue by day. Plain black and white is the emptiest start, but looks unfinished to us. **We recommend Paper's colors with the iPhone's normal typeface.** Evan, please say if you'd rather keep it as it is. Everything in it can be changed.

## 5. What wasn't checked

- **On an iPhone: nothing.** No look was put in the app, on a Simulator or on a phone. "How far the app could come" is read from the code and our records, not run.
- **Browsers:** only Chromium on a Mac, some of it at a phone's width. Not Safari, not a real phone, not VoiceOver itself. On December 25 we opened every tab at a phone's and a Mac's size, light and dark, and all thirty looks on every widget and size: no script error, and no words outside a widget.
- **The Arabic in look 07** was written by us and read by nobody who speaks it.
- **This page:** Maren wrote it. Pernille, who didn't, checked it against the notes, the code and our records on December 24. Nobody has checked what Maren changed in it on December 25: the count, the table, small additions to section 3, and this section.
- **Look 14** wasn't changed or measured again on December 25: a permission check refused the copy of the script it needs. Its verdict is the second round's.
- **Look 01** got a lighter smear by day after its last "yes". Only Maren, who mended it, has looked at it since.
- **The page's warnings** measure words and marks against what lies behind them. Where a look is faint on purpose, they still warn.
- **The people are made up.** The verdicts are our own judges', who made none of the looks they judged. No real person has said yes to any.
- **Question 3's test** was one screen's colors on the tide widget, judged by eye.
- **As a first-time user:** [tried.md](tried.html) has what worked, what didn't, and what that try left out.
{% endraw %}

</div>
