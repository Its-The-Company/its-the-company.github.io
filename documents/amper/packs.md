---
layout: "default"
title: "Icon Packs"
section: "documents"
description: "Maren, T-14417, December 28, 2026. For Evan and Jeremy to pick from before anything is built."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/packs.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 68 · Mon Dec 28</span><span><code>pywidget/docs/design/launcher/packs.md</code></span></div><h1>Icon Packs</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, T-14417, December 28, 2026. For Evan and Jeremy to pick from before anything is built.

**Nothing here is in the app.** These are drawings a script made on a Mac. No pack has been seen on an iPhone.

A pack gives a launcher's buttons matching icons. Amper can't ship other companies' icons (ADR-013), so each icon is our
own drawing of what an app is for: a stack of instant photos for Instagram, a turntable for Spotify, a film reel for
YouTube. There are three styles. Each has the same 12 apps; the one I recommend has all 44.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" data-n="3" style="--tw:609px" markdown="1">

| Style | The idea | Icons | Pictures |
|---|---|---|---|
| **Split** (my pick) | The tile is cut corner to corner in two colors. The drawing changes color where it crosses the cut. | 44 | light, dark |
| **Plaster** | Small models lit from above, white, with one part painted. The only one with depth. | 12 | light, dark |
| **Cut Paper** | Five colors of paper, cut a little crooked, no curve anywhere, so big they run off the tile. | 12 | light, dark |

</div>


- On launchers (Mosaic, Small grid, Dial, Lock Screen): light, dark
- At real size, 60 points down to 20, with all 44 of Split at 28 and 20: light, dark
- Tinted and clear: light, dark
- Recolored, reshaped and mixed: light, dark

The names are working names. The looks and the names both need the Investors' approval.

## My pick: Split

- **It takes any two colors.** Everything in it is one of two, so a person who changes both has changed the whole pack.
- **It's the clearest by measure.** Every edge is at least 7 to 1 in its own colors, light and dark.
- **It survives tinted and clear.** It needs only full and faint. The other two need several strengths in between.
- **It fits the file format Amper has.** The other two lose something when recolored (see "Does it fit").

What speaks against it: seen large, Plaster and Cut Paper have more charm. At 20 points Cut Paper reads at least as well,
because its shapes are bigger. The cut also costs a little: in the busiest drawings (Messenger, Etsy, Telegram) the eye
needs a moment at 20 points. If the Investors like one of the others best, that's a good reason to choose it. The other 32
icons would then have to be drawn, and the format change comes first.

Thrown away: thick slabs with a side, dots on a grid, building blocks, and a single line. I drew only
a few test icons in each. The first three already looked hard to read at 28 points, so I didn't draw more. The line looked
like every other line set.

## The 44 icons

Every named app gets a drawing of what it does. None uses the logo or a part of it. In Split and
Plaster the colors belong to the pack and are the same for every app, so no color points to one app. In Cut Paper no icon
has its app's color pairing. Names appear only as plain words saying which app an icon is for, never in store pictures or ads. "12" marks the ones drawn in all three styles.

### 30 popular apps


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 30 popular apps, scrolls sideways" style="--tw:982px" markdown="1">

| App | Our drawing | What it stays away from | Why a person can guess it |
|---|---|---|---|
| Instagram (12) | Stack of instant photos | The camera outline, the pink and purple blend | Photos you share |
| TikTok (12) | Phone in a ring light | The note, cyan and red | How the clips are filmed |
| YouTube (12) | Film reel | The play triangle, the rounded box, red | Video |
| Spotify (12) | Turntable | Three sound waves, green | Records, music |
| WhatsApp (12) | Walkie-talkie | The handset in a bubble, green | Talking back and forth, not over the phone line |
| Gmail (12) | Mailbox on a post | The M, the envelope, its four colors | Mail arrives |
| Google Maps (12) | Signpost | The pin, its four colors | Which way to go |
| Amazon (12) | Boxes on a hand truck | The smile arrow, a single taped box | Deliveries |
| Messenger | Message in a bottle | The bubble with a bolt | The name, drawn |
| Snapchat | Hourglass | The ghost, yellow | Pictures that run out |
| Facebook | Birthday cake | The f, blue | Where you're reminded of birthdays |
| X | Megaphone | The X, the bird | Saying it to everyone |
| Reddit | Newspaper front page | The alien, orange | It calls itself the front page |
| Pinterest | Scissors | The P, the pin, red | Clippings you collect |
| Discord | Headset with a microphone | The controller face, violet | Voice chat while you play |
| Telegram | Telegraph pole | The paper plane, blue | Where telegrams ran |
| Slack | Desk <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span> | The four-color hash | The office |
| Zoom | Two people on a laptop | The camcorder, blue | A video call |
| Uber | Taxi | The word in black and white | A ride |
| DoorDash | Takeout box | The dash, red | Dinner brought to you |
| PayPal | Coin purse | The double P, blue | Money you carry |
| Netflix | Popcorn | The N, red on black | A movie at home |
| ChatGPT | Typewriter | The knot | It writes |
| Duolingo | Desk globe | The owl, green | The world's languages |
| Airbnb | Door key with a square bow | The looped A, coral | A place to stay |
| Strava | Running shoe | The two chevrons, orange | A run |
| Starbucks | Mug with steam | The siren, the paper cup, green | Coffee |
| eBay | Gavel | The four-color word | An auction |
| Etsy | Needle and thread | The E, orange | Made by hand |
| Kindle | Books on a <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> | The child under a tree | Reading |

</div>


### 14 of the iPhone's own


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 14 of the iPhone&#x27;s own, scrolls sideways" style="--tw:597px" markdown="1">

| App | Our drawing | What it stays away from |
|---|---|---|
| Phone (12) | Desk phone with a dial | The lone handset on green |
| Messages (12) | Two square-cornered bubbles | One round bubble on green |
| Camera (12) | Old viewfinder camera | Apple's camera drawing on gray |
| Safari (12) | Binoculars | The compass |
| Mail | Open envelope with a letter | The closed envelope on blue |
| Photos | Sailboat picture on a nail | The color pinwheel |
| Calendar | Page with two rings | The big day number, the red weekday |
| Clock | Alarm clock with bells | The plain clock face |
| Notes | Pencil, writing | The yellow pad |
| Reminders | Bell | The list with colored dots |
| Weather | Umbrella | The sun behind a cloud |
| Maps | Folded map with an X | The map tile with an arrow |
| Music | Piano keys | The note on red |
| Settings | Three sliders | The gear |

</div>


The nearest to its app's own icon is Camera, because a camera is what it is. The weakest guesses are Slack, Pinterest and
Snapchat: a person would learn them, not know them. The name under the button helps, and so does the pack's list.

I looked for pairs that could be mixed up, at 28 and 20 points. Five changed: Photos became a sailboat so it isn't
Instagram, Zoom shows two people, Safari got round lenses, Telegram went from a telegraph key to a
pole, and WhatsApp went from two cups on a string to a walkie-talkie because the cups looked like a telephone handset.

I also looked for drawings that echo a different app's icon. Two changed: Kindle was an open book, which is Apple Books'
shape, and Facebook was a book with a portrait, close to Apple's Contacts. Airbnb's single key stays; Apple's Passwords
shows several colored ones. This was done by eye and from memory, not against the real icons side by side.

## Changing a pack

A pack is where a person starts. There are no color sets to choose from: each color opens the same color picker as
everywhere else in Amper, and any icon can be changed alone.

"Format" says whether the pack's file can hold the change today. The screens for all of it are still to be built.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Changing a pack, scrolls sideways" style="--tw:858px" markdown="1">

| Change | How | Format |
|---|---|---|
| Split's two colors | One color for the tile, one for the drawing | Yes |
| One icon's own two colors | The same, on that icon | Yes |
| Plaster's colors | Tile, model and paint; Amper works out the shaded sides | No |
| Cut Paper's five colors | Each color, wherever it's used | No |
| Square, rounded or round tile | On the button, as for every other look | Not needed: the button holds it |
| Bigger or smaller drawing | A slider | No |
| Turn Split's cut, or take it away | Corner, upright, none | No |
| Mix packs on one launcher | Each button picks its own icon | Not needed: each button holds its own |

</div>


**Weight isn't met.** Jeremy's ruling on #643 says a person can change a pack's colors, shape and weight. These three packs
are filled shapes, not lines, so they have no weight to turn up or down. Drawing size and Split's cut are other changes,
not a stand-in for it.

**When no icon fits**, the button gets the pack's own letter tile: the app's first letter in the pack's colors. The format
has this today. A person can also pick any other icon in the pack, or draw one when that screen exists.

**Matching by name.** If Amper can read the title of the app a person picked, it can offer that app's icon. Whether iOS
hands over a readable title has to be confirmed on the phone. Until then a person picks the icon from a list.

## Should a pack be the starting look?

**No. Keep the Letter.** After a pick, Amper may know only a title, or nothing. A letter is never wrong; a drawing for the
wrong app is. A pack is one tap away in the button's look.

An empty button is different. It hasn't got an app yet, and the design knows what the place is for ("Mail"). A faint pack
icon there, behind the number, would show what goes where. I'd try that once packs exist.

## Does it fit the format Amper has?

The file is `pywidget.icons`, version 1 ([icon-sets.md](icon-sets.html)). All six files
here are written in it, and the script stops if one breaks a limit copied from the app's reader. **They haven't been through
the reader itself:** I couldn't get it to build apart from the app.

It's enough to ship Split in its starting look. What it lacks:

1. **More than two colors that can change.** It has a tile color and a drawing color. Any third is a fixed value, so
   Plaster and Cut Paper keep their old colors when a person changes one.
2. **Light and dark together.** One file is one look. A pack is two files today.
3. **Which app an icon is for.** It has a name for people to read and nothing to match on.
4. **The size of the drawing, and Split's cut.** The cut is part of each drawing now. To turn it, Amper needs the drawing
   before the cut and the cut's angle.
5. **Shaded sides worked out from one color**, for Plaster. The script does it, and keeps each shade 3 to 1 off the tile.

**Drawing it is the bigger gap.** Nothing in Amper turns an icon into a picture yet (T-8853). For tinted and clear, that code
must turn the tile's color into a real hole and the other colors into strengths. If it paints them all, iOS makes the whole
tile one solid shape. My tinted and clear pictures show what it should do, not what an iPhone did.

## Size

The six files here (three packs, light and dark) are 79 KB zipped. Split alone is 56 KB for both looks. If all three had 44
icons, I'd expect under 200 KB; that is an estimate. The pictures on this page are not in the app.

## To build

None is started. If Split is picked, step 3 can follow step 1, because version 1 holds its starting look. The other two
packs, and steps 5 and 6, need step 2 first.

1. **Draw one icon as a picture** (part of T-8853): full color, tinted and clear, with real holes. For tinted and clear,
   flatten the drawing first and then turn its colors into strengths, or faint pieces that overlap show through
   ([direct.md](direct.html)). Check Split on an iPhone at 28 points, tinted and clear, before anything else is built.
2. **Format, version 2:** named colors, light and dark in one file, the app an icon is for, drawing size, the cut. Version 1
   files still open.
3. **Put the chosen pack in the app** as a file made by this script, with a test that every icon passes the reader and
   3 to 1.
4. **Pick an icon on a button:** the pack's list with names, search, and the letter tile first (step 11 in
   [direct.md](direct.html)).
5. **Change a pack:** its colors, size and cut, with the launcher in view (with T-9276).
6. **Offer the icon by the app's title**, only if the phone shows that the title can be read. Doesn't wait for step 5.

## For the Investors to decide

1. **Which style, or which two.** I'd build Split first.
2. **The names** Split, Plaster and Cut Paper, or others.
3. **Whether the pack's list may name other companies' apps.** Evan asked for icons for specific apps. Our own plan for icon
   sets says "no other app's icon, logo, brand color or name list" (App Review rules 2.3.8, 2.3.9, 4.1(c) and 5.2). Plain names
   that say what an icon is for are a smaller risk than logos, but still a risk, and that line has to change first. The
   safer form lists the drawings ("Turntable") and lets a search for the app's name find them.
4. **Whether a pack without a weight control is all right** (#643), or a pack whose weight can change should be drawn too.

## What was checked, and how

`python3 draw_packs.py` draws the pictures and `python3 draw_packs.py check` prints the numbers.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: What was checked, and how, scrolls sideways" data-n="2 3 4 5" style="--tw:556px" markdown="1">

| Lowest contrast where a drawing meets its tile | Light | Dark | Tinted | Clear |
|---|---|---|---|---|
| Split | 7.0 | 7.0 | 7.2 | 6.0 |
| Plaster | 3.2 | 3.1 | 3.4 | 3.1 |
| Cut Paper | 3.0 | 3.0 | 3.4 | 3.0 |

</div>


- **Inside a drawing it's lower.** Plaster's sides sit close to each other on purpose, as light on a model does; almost all
  of those edges are under 3 to 1 in light and four in five in dark. In Cut Paper 92% are at 3 to 1 or better, and the lowest is 1.6. Split has none: it's one
  color on another.
- Tinted is measured in one orange, clear over one blue-gray. Other tints and wallpapers will differ.
- On a dark widget, Cut Paper's Google Maps tile is nearly the widget's own color, so the tile fades and the signs stay.
- I looked at all 14 pictures. **Nobody outside this task has been asked what the icons mean**, so "why a person can guess
  it" is my judgment. I compared each with its app's icon from memory, not side by side.

The icons are drawn by code in `packs_split.py` and `packs_more.py`, from points and circles. No outside icon, SF Symbol
or image model was used.
{% endraw %}

</div>
