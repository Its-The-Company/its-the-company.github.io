---
layout: "default"
title: "Own Gallery cards"
section: "documents"
description: "T-14642, Maren, December 29, 2026. Drawn, not built. Asked for by an Investor in #688: people can draw their own card if they want, and use AI for it if they want (c8190305203). Neither is needed to share a widget."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/own-cards-readme.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 69 · Tue Dec 29</span><span><code>pywidget/docs/design/own-cards/README.md</code></span></div><h1>Own Gallery cards</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-14642, Maren, December 29, 2026. **Drawn, not built.** Asked for by an Investor in #688: people can draw their own card if
they want, and use AI for it if they want (c8190305203). Neither is needed to share a widget.

The idea in one line: **a card's background is a design in the Builder**, like any other, with the name and the live widget
locked on top. So there is one tool to learn, one undo, and one chat.

## The sheets

Each is one PNG in light and one in dark, `<name>-light.png` and `<name>-dark.png`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The sheets, scrolls sideways" style="--tw:407px" markdown="1">

| Sheet | What it shows |
|---|---|
| `start` | The card step of sharing, which isn't in the app yet. Do nothing, and Amper's own card is used. Background has a new tile, Draw Your Own. Then the way back, and what everyone sees |
| `by-hand-1` | The Builder with the card on its canvas; Add; a shape's options; a shape of the person's own |
| `by-hand-2` | All layers; the other look; Start Over and Use a Ready-Made Layout; a photo as a layer (later) |
| `with-ai` | Edit with AI, opened by the same sparkles button, with the card as its subject: ask, answer, ask again, undo |
| `investors` | Edit the Card on one of our own widgets' pages, in the test build only, and the before and after |
| `refusals` | Card full; name hard to read; a picture that moves (later); a picture that isn't allowed (later) |
| `ipad` | By hand and with AI, on iPad |

</div>


To draw them again: `python3 -B data.py` (reads the two hand-drawn cards of the gallery study, writes `data.js`), then
`python3 -B shoot.py [sheet ...]`. It stops on an error in the page, a missing font, a cut word or a picture of 2 MB or more.
Everything is drawn in code. The letters and small marks stand in for Apple's.

## What a person can and can't do

- **Can use:** circle, oval, rectangle, rounded, capsule, polygon, line, arc, a shape or line of their own, groups, and
  Amper's list of symbols for shared widgets. Each with fill, line color, opacity, turn and shadow, and with a color of
  its own for Dark. All of that is in the Builder today. Own Shape and Own Line are simpler names for its "Shape from data"
  and "Line from data", since a card has no data.
- **New:** Shows In, which is Both, Light or Dark. And a fade inside a shape's own outline: today the Builder fades only a
  layer's whole box, which is enough for a sky but not for a rocket's fin.
- **Can't use:** text, buttons, data, patterns, Python, anything that moves, and two of the Builder's kinds of shape, Map and
  Lock Screen backdrop. They aren't in Add. A layer of that kind that is pasted or that a chat asks for isn't taken, and a
  line says so: "A card can't hold text. The name is already on it."
- **Can't cover:** the name, the live widget and Get. They aren't in the card's file at all. The app draws them last, over
  whatever the file holds.
- **Can go past the edges.** An iPad shows more at the sides. When a layer ends inside the iPad's wider card, Amper points it
  out under On iPhone, iPad.
- **Start Over** puts back the card Amper made. **Use a Ready-Made Layout** keeps the drawing for another day. Both can be
  undone.

In the first version a drawing works with the layout Scene only, and one drawing stands behind all samples.

## What a page's file must hold

The page's file stays as it is (`documents/app/gallery-page.md`, "A page's file"). It gains one word, and a second file lies
beside it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What a page&#x27;s file must hold, scrolls sideways" style="--tw:818px" markdown="1">

| Key | What | When it is wrong |
|---|---|---|
| `background.kind`: `drawn` | A fourth kind beside shapes, color and picture. Scene only | Read as Scene's own background, the widget's shapes |
| `background.file` | The drawing's file, `card.json`, sent with the page | Send refuses. Reading does the same as above |
| `background.color` | As today: the color under everything, light and dark. It also shows when a drawing can't be read | The layout's own color |

</div>


`card.json` is a Builder design, so it can be opened, undone and changed by the chat like any design. Three things are new in it:

- **A canvas of its own**, the card: 393 wide and 468 high. Places count from the card's width, so other iPhones scale it.
- **Shows In** on a layer: `both`, `light` or `dark`. Left out means both.
- **A fade as a shape's fill**, with the same choices a background has: down, across or out from the middle. What draws our
  widgets takes such a fill already; the Builder doesn't offer it.

The page's own list of 24 shapes can't do this work: it has no groups, symbols, shadows or names, so a drawing could never be
opened again as it was left.

**A card made of the page's own shapes keeps them until somebody edits it.** Edit the Card turns the shapes into the
Builder's layers once, and when the check mark keeps the change, the card is `drawn` from then on; a card nobody edits stays
as it is. That holds for Countdown and Moss, which T-14643 draws from such shapes (`samples[].shapes`).

A shape at the same place in Light and in Dark becomes one layer with two colors. Any other gets Shows In: Light or Dark. A
shape's second color becomes its fade. The layers come in one by one and without names, since the page's file has neither
names nor groups. If its samples have different shapes, the first sample's are taken.

The names people give their layers stay on their own phone. They are taken out of the file that is sent, because nobody would
see them on the page and somebody would have to read them.

## Limits (all are proposals)


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Limits (all are proposals), scrolls sideways" style="--tw:596px" markdown="1">

| What | Limit |
|---|---|
| Layers in a card, groups counted too | 100 |
| Points in the whole card | 2,000. The Builder allows as many in one shape today |
| `card.json` | 256 KB, as for the page's file |
| Pictures, later | 1 to a card. JPEG, HEIC or PNG, still, 4 MB and 3,000 pixels after Amper makes it smaller |

</div>


The first three are to be measured in step 4 on the oldest iPhone we support, with the Gallery's front scrolling. If it
stutters, they go down.

## What is checked before a card appears


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: What is checked before a card appears, scrolls sideways" style="--tw:676px" markdown="1">

| When | Who | What |
|---|---|---|
| While drawing | The person's phone | The limits, and that every layer is of an allowed kind. Is the name readable, in light and in dark? |
| At Send, later | The person's phone | The same again on the finished file, and that the file named is there |
| On arrival, later | The Mac mini | The same rules by its own reading: kinds, limits, symbols, sizes. It believes nothing the file says about itself. It can't measure pictures of a card, so it doesn't judge whether words are readable |
| Before it is public, later | A person | Looks at the card in light and dark. Shapes can draw a logo or something rude, which no rule finds. An Investor signs, as for every shared widget |
| Every time it is shown | The viewer's phone | Measures the words on the drawing again and mends them |

</div>


**Words stay readable** by the order the new Gallery already has: the words' color moves first; if that isn't enough, a plain
band stands behind them. A drawing never stops Send because of it. The maker is told which layer is in the way.

## The build, in steps

**The days are guesses**: one worker's working days, with a second reader and test runs, and without waiting for a file another
session has. "Builder" means that the step changes files kept for the Builder's session.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: The build, in steps, scrolls sideways" style="--tw:896px" markdown="1">

| Step | What | Days left | Who holds the files |
|---|---|---|---|
| Done in T-14643, step 1 | A card drawn by hand reads from a file, passes the makers' own check, and is drawn on the page and the front, light and dark, with readable words. Its tests pass. It goes in by itself, before the steps below | 0 | Gallery |
| In T-14643, step 2 | The layouts Quiet, Sign and Story for people's own cards, and Large at full size. Written, last run not green yet. **The first version doesn't need it** | 0 here | Gallery |
| 1 | The card's file: the word `drawn`, `card.json`, its allowed kinds and limits, checked alike in the app and in Python | 1½ | Gallery |
| 2 | The card on the Builder's canvas: its size, the locked name and widget, the shorter Add, On iPhone / iPad / front, the card around a shape in the Points sheet, "This card is full" | 2 | Builder |
| 3 | The way in and back: Gallery Card in a project's menu, kept with the project, Start Over, Use a Ready-Made Layout, Share the Card File | 1½ | Projects |
| 4 | One drawing of `card.json` for the Builder's preview, the page and the front; the name is measured on the drawing itself; the limits are measured on an iPhone. T-14643 step 1 did this for plain shapes; left is the Builder's kind of drawing | 1½ | Gallery |
| 5 | Edit with AI with the card as its subject: the chip, what the chat may add, undo | 1 | Builder; follows T-14664 |
| 6 | Shows In: Both, Light, Dark (1). A fade inside a shape (½) | 1½ | Builder |
| 7 | Edit the Card on our own widgets, Take It Back, Send Card File, and our command that makes the before and after (1). A page's own shapes turned into layers, with a test that the card looks the same afterwards (½) | 1½ | Gallery; after step 6, goes with T-14633 |
| Later | Photos: the picture layer, its shade, making it smaller, taking out where it was taken. The review of pictures is work of its own and not counted | 3 | Builder and Gallery |
| Later | A page and a place on the front for a person's own project. Today only Amper's own widgets have them | 2 | Gallery; comes with sharing |
| Later | Sending: the drawing goes with the widget, the Mac mini's check, the page that says a card needs another picture | 2 | Waits for sending itself |

</div>


Steps 1 to 7 come to 10½ days one after another. Steps 1 and 2 can go side by side.

## The smallest first version, for Build 27

**Steps 1 to 6, a guess of 9 days.** A person draws a card from shapes, symbols and fades, by hand or by asking the chat. They
see it with their name and widget on it in the Builder's preview: On iPhone, On iPad and Gallery Front, light and dark. Step 6
is in it because the two cards drawn here need it: the rocket has a sun by day, a moon by night, and fins that fade.

- **Who sees it: the Investors, in our own TestFlight builds.** The new Gallery isn't in the App Store's Amper.
- **Where it starts:** a row in the project's menu. It stands in for the card step of sharing, drawn in `start`, which isn't in
  the app yet.
- **Not in it:** a real Gallery page for a person's own project, sending a card to other people, photos, other layouts than
  Scene.
- **For our own widgets, before step 7:** an Investor gets the widget, draws on it, and sends us its card file from the menu.
  We put it on that widget's page and on the front in the next build. The drawing starts from the card Amper makes; opening
  the hand-drawn Countdown or Moss itself comes with step 7.
- **If time is short,** cut step 5 first. Steps 1 to 4 and 6, a guess of 8 days, work fully by hand, and don't wait for T-14664.

## What an Investor decides

One question, in an issue of its own: do a person's photos come in the first version or later? The proposal is later. Shapes
alone make both cards shown here, and photos need a review that finds what mustn't be shown.
{% endraw %}

</div>
