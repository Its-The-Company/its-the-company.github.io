---
layout: "default"
title: "What numpy, Pillow and the other new libraries make possible: forty widgets (T-12877)"
section: "documents"
description: "Pernille and Wrenna, with Idris, Maren, Ines and Odalys, Thursday 2026-12-24, 10:10 PM ET to after midnight."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/library-widgets.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/research/library-widgets.md</code></span></div><h1>What numpy, Pillow and the other new libraries make possible: forty widgets (T-12877)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille and Wrenna, with Idris, Maren, Ines and Odalys, Thursday 2026-12-24, 10:10 PM ET to after midnight.

**The question.** an Investor, #503 (c8047159616): "What will numpy and Pillow unlock for Pages and widgets?"

**What this rests on.** Forty Python files, 39 widgets and one tool, each written, run and measured on the Mac mini with the
libraries' exact versions, read by someone who hadn't written it, mended, and tried again by another. **None has been on an
iPhone or in the app yet**, because the app doesn't hold these libraries yet. The code that puts them in is written and waits for its
tests (T-12843). Where something was only read in the code, this page says so.

## The short answer

**For widgets: pictures and answers that PyWidget can't make today.**

- **Your own photos, remade.** Printed in two inks, turned into pixels, drawn as a map, dealt out one a day.
- **Pictures nobody drew.** A new woven cloth or sheet of marbled paper every day; a reef that grows and ants that wear a road
  between one look and the next.
- **Maps and light.** An island lit by the sun where it stands this hour; day and night round the whole world, with your cities.
- **Honest sums on your own lists.** "Is 38 pages a lot for a Thursday?", with an answer only when the numbers support one.
- **The other libraries bring dates, feeds, calendars, web pages, the sun and QR codes** (dateutil, feedparser, icalendar,
  Beautiful Soup, Astral, segno). They need little memory, and they do everyday things.

**The price:** a widget that uses any of these libraries is drawn by PyWidget, not by the widget itself. The Home Screen shows
the last drawing until iOS next gives PyWidget time, minutes to hours later. Because of this 16 of the forty draw
some hours or days ahead in one run.

**For Pages: the same pictures, with room and with taps.** A Page's run has 30 seconds, not 5, and it answers every tap. Five
of the forty want to be Pages more than widgets: Pond ripples (tap the water), Sand pile (tap to drop), Photo light and Photo
palette (look at one photo closely), and Contact sheet (make a PDF). **No Page was tried here.** By reading the code, a picture
file in a project draws nothing on a Page yet; T-12421 is that repair, and Pages work is paused.

**What stands in the way isn't the libraries.** Eighteen of the 39 widgets draw your own photo or list, and today there is no way to
bring one in without code. T-12914 is that step, and it matters more to these widgets than any other.



*An estimate, drawn on the Mac by our own code from what each widget hands over, not by the app. Symbols such as the Wi-Fi sign
are plain rings here. The photos, lists and numbers in it are made up; only the big cities are real.*

## The best ten

Chosen by Ines, first from the pictures alone and then with the notes and the checks. Each is proposed as a widget in the Gallery, under
More widgets, where it opens in Layers: its title, numbers, words and background can each be changed, and the picture is one layer. **None of these
Layers designs is built yet.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The best ten, scrolls sideways" data-n="1" style="--tw:1033px" markdown="1">

| | Widget | Why | It also needs | Board |
|---|---|---|---|---|
| 1 | **Night line** | Day and night round the world with your own cities. Useful every day; without numpy the night would have a hard edge and no dusk | – | T-12960 |
| 2 | **Island light** | A small island lit by your own sun, with real shadows. It shows best what the libraries can do | Astral (T-12843) | T-12961 |
| 3 | **Woven cloth** | A new cloth every day in colours you choose | – | T-12962 |
| 4 | **Two-ink photo** | Your photo as a two-colour poster. It held up on every photo we tried | A way to bring in a photo (T-12914) | T-12963 |
| 5 | **Photo reveal** | Your photo comes clear as you near a goal: a reason to look again tomorrow | T-12914 | T-12964 |
| 6 | **Crest of the day** (Waves in the table below) | A calm sea whose tallest wave shows the hour | – | T-12965 |
| 7 | **Inked walk** | Your last walk in ink, blue where you were slow and orange where you were quick | T-12914, and real recordings to try | T-12966 |
| 8 | **Light year** | Your whole year of daylight in one picture. Lovely, but after a week you have seen it | Astral (T-12843) | T-12967 |
| 9 | **Bin day** | People would really use it. It needs none of the libraries once its dates are written in plain Python, and then it can update with PyWidget closed | – | T-12968 |
| 10 | **Steady line** | Are your own numbers really going up? An honest answer, plain to look at | T-12914 | T-12970 |

</div>


- **Two steps come first:** T-12958 makes room in the Gallery, whose tests today refuse any widget that reads Setup or uses a library. T-12959 lets
  Get keep a first answer that holds pictures. Bin day needs only the first. All ten wait until numpy and Pillow are in the app (T-12843),
  since T-12958 does too.
- **One after another, not all at once:** all ten change the same few Gallery files.
- **Fewer hours ahead than the script:** a Layers design plans only the next 24 hours, while a script can hand over several days at once.
- **Not tried yet:** whether a widget on the Home Screen can read a file that you imported into its project. Four of the ten need that.
- **Six are useful at once,** with a few taps in Setup. The four that read your photo, walk or list wait for T-12914.
- **The next five:** Sand pile, Shadow clock, Pixel photo, Dot print and Marbled paper. Pixel photo would be a third photo widget; the pictures of
  Dot print and Marbled paper are too large for a layer today; the other two can't be real Layers designs yet, or nobody has tried.
- **Two that could be built sooner:** Hours of the year and Usual for a day came out ahead of Steady line in the last check. They are left out only
  because plain Python can do their sums, so they show nothing about the libraries.
- **Good, but not for the Gallery now:** Guest code, until Setup has a safe place for a password (T-12888). Front page is close to the Headlines
  widget that the Gallery already has.

## All forty

**How to read the tables.** *Work* is the processor's time for a first drawing on the Mac mini. *Memory* is the most it used, above what
Python and PyWidget's own drawing need. *Drawing + picture files* is what it hands to the widget for all the hours or days it draws ahead.
The four marks are out of 5, from someone who didn't write it: easy for a beginner to **read**, easy to make your **own**,
**wanted** on a Home Screen, and how much it **needs** its library. Each table has the best first.
The marks are from the second check, after the mends. Only the photo widgets still have the marks of their first reading.

### Your photos


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Your photos, scrolls sideways" data-n="4 5" style="--tw:1603px" markdown="1">

| Widget | What it shows | Libraries | Work, seconds | Memory, MB | Drawing + picture files, KB | Read, own, wanted, needs | Weak spot |
|---|---|---|---|---|---|---|---|
| **Two-ink photo**<br>`two_ink_photo.py` | Your photo printed like a cheap, lovely poster: two inks, visible grain, a different pair at night. | Pillow, numpy | 0.5 | 37 | 1 + 62 | 2, 4, 4, 5 | A photo on white turns mostly pink at night; greens look blue. |
| **Photo of the day**<br>`photo_of_the_day.py` | One photo a day as a paper print with its date; one taken on this day in an earlier year goes first. | Pillow | 0.3 | 16 | 3 + 210 | 3, 3, 4, 3 | Without a camera date it says "No date in this photo". |
| **Pixel photo**<br>`pixel_photo.py` | Your photo as 40 by 40 squares in up to ten colours it found by itself; Large shows them. | Pillow, numpy | 0.6 | 19 | 6 | 3, 5, 4, 5 | None found. |
| **Photo map**<br>`photo_contours.py` | Your photo redrawn as a map of hills, with lines where the brightness is equal. | Pillow, numpy | 0.6 | 53 | 1 + 792 | 2, 4, 5, 5 | A grainy sky gets a row of tiny loops. |
| **Photo reveal**<br>`photo_reveal.py` | A photo that starts as big blocks and comes clear as you near the last page. | Pillow, numpy | 0.5 | 52 | 2 + 6 | 2, 4, 4, 4 | A long title is cut in the small size; clear a little too early. |
| **Photo collage**<br>`photo_collage.py` | Every photo in a folder, each cropped round what stands out most, laid out a new way each day. | Pillow, numpy | 0.8 | 45 | 1 + 444 | 1, 3, 4, 4 | May choose a patch of plain grass as the part that stands out. |
| **Dot print**<br>`halftone_photo.py` | Your photo as newspaper dots that grow where it is dark, and glow where it is light at night. | Pillow, numpy | 0.4 | 53 | 1 + 145 | 2, 4, 4, 5 | Wants a photo of one clear shape; a night street is only specks. |
| **Photo palette**<br>`photo_palette.py` | The main colours of a photo, up to five, beside it, each with the code to copy. | Pillow, numpy | 0.7 | 29 | 6 + 204 | 2, 4, 4, 5 | A dark photo gives a row of near-blacks. |
| **Photo mosaic**<br>`photo_mosaic.py` | One photo built from 2,400 tiny pieces of your other photos. | Pillow, numpy | 0.9 | 48 | 1 + 207 | 1, 3, 2, 5 | **Not ready.** With three or four photos it looks like an error; it needs many. |
| **Photo light**<br>`photo_light.py` | How dark or bright a photo is, drawn over it, with stripes where detail is lost. | Pillow, numpy | 0.5 | 52 | 2 + 185 | 2, 3, 2, 5 | **Not for a Home Screen.** Useful once, while editing: better on a Page. |

</div>


### Patterns that change with the day


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Patterns that change with the day, scrolls sideways" data-n="4 5" style="--tw:1561px" markdown="1">

| Widget | What it shows | Libraries | Work, seconds | Memory, MB | Drawing + picture files, KB | Read, own, wanted, needs | Weak spot |
|---|---|---|---|---|---|---|---|
| **Woven cloth**<br>`woven_cloth.py` | A new cloth every day, drawn thread by thread from the same three plans a weaver uses. | Pillow, numpy | 0.6 | 38 | 15 + 176 | 3, 5, 5, 5 | The label covers much of the small size. |
| **Waves**<br>`noise_waves.py` | A sea of thin lines whose one tall orange crest crosses from left to right once a day, so where it stands is the hour. | Pillow, numpy | 0.8 | 29 | 51 + 659 | 3, 3, 5, 3 | Two colours only; near midnight half the crest is off the edge. |
| **Marbled paper**<br>`marbled_paper.py` | A new sheet of marbled paper every day, like the inside cover of an old book, in inks you choose. | Pillow, numpy | 0.9 | 46 | 11 + 1891 | 3, 5, 4, 5 | The days look alike. |
| **Stained glass**<br>`stained_glass.py` | A new leaded window each day, lit from the left in the morning and from the right after noon. | Pillow, numpy | 0.8 | 49 | 8 + 303 | 2, 4, 4, 4 | Pale colours of your own come out darker on the side away from the light. |
| **Moire rings**<br>`moire_rings.py` | Two sets of fine rings, one turning round the other through the day; the big shapes you see are in neither. | Pillow, numpy | 0.8 | 42 | 24 + 3126 | 3, 3, 2, 4 | **Not for a Home Screen**: too busy behind the time. |

</div>


### Small worlds that live on


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Small worlds that live on, scrolls sideways" data-n="4 5" style="--tw:1547px" markdown="1">

| Widget | What it shows | Libraries | Work, seconds | Memory, MB | Drawing + picture files, KB | Read, own, wanted, needs | Weak spot |
|---|---|---|---|---|---|---|---|
| **Ant trails**<br>`ant_trails.py` | Three hundred ants find a leaf, carry it home in pieces and wear a road that fades when it is gone. | Pillow, numpy | 0.7 | 28 | 1 + 49 | 2, 4, 5, 5 | The words cover one stone; the ants' own rules are hard to change. |
| **Forest years**<br>`forest_years.py` | A hillside that ages one year every 15 minutes: trees seed, grow old, burn and come back. | Pillow, numpy | 0.6 | 24 | 2 + 316 | 3, 4, 4, 4 | Over an hour it looks still; burnt trunks hardly show in dark. |
| **Sand pile**<br>`sand_pile.py` | Grains drop on one spot and topple into a carpet with perfect symmetry; tap Drop for 1,000 more. | Pillow, numpy | 0.4 | 15 | 2 + 3 | 3, 4, 4, 4 | Drop has to wait for the app. If two copies ever had separate states, old taps would pour again. |
| **Coral growth**<br>`coral_growth.py` | A new reef about every 12 hours that grows into a maze of coral, a little at each look. | Pillow, numpy | 1.1 | 44 | 1 + 118 | 3, 4, 4, 5 | The last four hours of each reef look still. At a slower pace a reef is cleared before it is full. |
| **Pond ripples**<br>`pond_ripples.py` | Tap the water and a pebble drops there; its rings spread, meet and bounce off banks and lily pads. | Pillow, numpy | 0.5 | 28 | 4 + 20 | 2, 4, 2, 5 | **Not ready.** Without a tap it is a flat square of colour, and nothing says that you can tap. |

</div>


### Maps and the sky


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Maps and the sky, scrolls sideways" data-n="4 5" style="--tw:1624px" markdown="1">

| Widget | What it shows | Libraries | Work, seconds | Memory, MB | Drawing + picture files, KB | Read, own, wanted, needs | Weak spot |
|---|---|---|---|---|---|---|---|
| **Island light**<br>`hill_shade.py` | A made-up island lit by the sun where it stands this hour, with long shadows at dusk and moonlit blue at night. | Astral, Pillow, numpy | 0.5 | 51 | 10 + 566 | 2, 5, 5, 5 | The sunrise is always in 24-hour time; dim at night. |
| **Night line**<br>`night_line.py` | The whole world now, day, dusk and night, with up to five cities of yours and their live times. | Pillow, numpy | 1.0 | 33 | 35 + 468 | 2, 5, 4, 4 | No coastline. After ten hours without a run the map stands still. |
| **Inked walk**<br>`walk_route.py` | A walk drawn in ink on plain paper, orange where you were quick, blue and soaked in where you slowed. | Pillow, numpy | 0.6 | 37 | 3 + 58 | 2, 4, 5, 4 | A run is all orange until two speeds are changed; no real recording tried. |
| **Honeycomb places**<br>`places_heat.py` | The places you go as a honeycomb: the more visits, the fuller and darker the honey. | Pillow, numpy | 0.8 | 60 | 2 + 46 | 2, 4, 4, 3 | Nobody likes to type coordinates; it wants a "here, now" tap. |
| **Wind strokes**<br>`wind_field.py` | A grid of wind numbers as brush strokes that follow the wind, thin where it is light and thick where it blows, with your own spot in words. | Pillow, numpy | 0.5 | 42 | 2 + 140 | 2, 2, 3, 5 | **A picture only.** Nobody has a grid of winds in a file; it needs a weather service that gives a whole map. |

</div>


### Sums on your own lists


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Sums on your own lists, scrolls sideways" data-n="4 5 6" style="--tw:1400px" markdown="1">

| Widget | What it shows | Libraries | Work, seconds | Memory, MB | Drawing + picture files, KB | Read, own, wanted, needs | Weak spot |
|---|---|---|---|---|---|---|---|
| **Hours of the year**<br>`day_ridges.py` | What time of day something happens, month by month, as twelve overlapping hills. | numpy | 0.4 | 19 | 92 | 4, 4, 5, 2 | Large only. Plain Python would do. One very full day hides a habit that is plain on all the other days. |
| **Usual for a day**<br>`usual_range.py` | Is today's number a lot for a Thursday? It compares today only with the same weekday, over six months. | numpy | 0.4 | 14 | 212 | 4, 5, 4, 1 | Nothing explains the stripes in the medium size. Plain Python would do. |
| **Steady line**<br>`steady_line.py` | Is it really going up, or is that just noise? A smooth line with a band, and words only when the numbers support them. | numpy | 0.4 | 22 | 44 | 4, 4, 4, 5 | Wrong up to 9 times in 100 when each number is much like the last; often silent about small changes. |
| **Year spiral**<br>`year_spiral.py` | A year of days wound so that weekdays line up, so a weekly habit shows as spokes. | numpy | 0.5 | 20 | 200 | 3, 4, 4, 2 | The answer is in the words, not in the spiral; doesn't say when a list has ended. |
| **Two lists**<br>`two_lists.py` | Do two things go together? A dot for each day, a line, and a sentence that never claims one causes the other. | numpy | 0.4 | 18 | 22 | 3, 3, 3, 3 | Shows no date, so an old list looks new; little reason to keep it once read. |

</div>


### Calendars and pages


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Calendars and pages, scrolls sideways" data-n="4 5 6" style="--tw:1456px" markdown="1">

| Widget | What it shows | Libraries | Work, seconds | Memory, MB | Drawing + picture files, KB | Read, own, wanted, needs | Weak spot |
|---|---|---|---|---|---|---|---|
| **Bin day**<br>`bin_day.py` | Which bin goes out next, how many nights are left, and a day later when there was a holiday. | dateutil | 0.1 | 1 | 94 | 4, 5, 5, 4 | It doesn't know streets where a holiday moves the bins a day earlier. |
| **Front page**<br>`feed_front_page.py` | The newest headlines of a few feeds set like a small newspaper, the newest largest; a tap opens the story. | feedparser | 0.1 | 6 | 65 | 3, 5, 4, 5 | Large only; five headlines; each feed is asked in turn. |
| **Time since**<br>`time_since.py` | "6 years, 9 months and 25 days ago", in real calendar time, with a tally of bars and dots to count. | dateutil | 0.1 | 3 | 137 | 4, 5, 4, 4 | Many counters like it exist; three dates at most. |
| **Next three**<br>`next_from_ics.py` | The next three things in a shared calendar, with repeats, moved dates and other time zones worked out. | dateutil, icalendar | 0.2 | 7 | 50 | 2, 5, 4, 5 | An event in an unknown time zone is read as the phone's time. |
| **Open today**<br>`table_from_page.py` | Today's opening hours and the next two days', word for word from the table on a place's own web page. | Beautiful Soup | 0.3 | 6 | 31 | 3, 2, 3, 5 | Many pages have no such table; then it says so and can do nothing. |

</div>


### The sun, and codes to scan


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: The sun, and codes to scan, scrolls sideways" data-n="4 5" style="--tw:1645px" markdown="1">

| Widget | What it shows | Libraries | Work, seconds | Memory, MB | Drawing + picture files, KB | Read, own, wanted, needs | Weak spot |
|---|---|---|---|---|---|---|---|
| **Guest code**<br>`guest_code.py` | Guests point a camera at it and join the Wi-Fi; only the network's name is written out. | segno | 0.1 | 6 | 46 | 4, 5, 4, 5 | Keep the password out of the code before you share it (T-12888). |
| **Shadow clock**<br>`shadow_clock.py` | A garden seen from above, with one post and the shadow it throws now; stones mark where the shadow will point at each hour. | Astral | 0.2 | 4 | 298 | 3, 4, 5, 3 | In the far north its drawing comes close to the limit, and a first sunset can be named two days late. |
| **Light year**<br>`light_year.py` | The whole year's daylight as one picture, January to December across and midnight to midnight down, with today marked and today's length beside yesterday's. | Astral, Pillow, numpy | 0.5 | 40 | 228 + 224 | 3, 4, 4, 4 | After a week you have seen it. |
| **Contact sheet**<br>`contact_sheet.py` | Every photo of a folder on numbered sheets, twenty to a page, saved as one PDF and a PNG of each page, for Letter or A4. | Pillow | 0.4 | 26 | a PDF | 3, 4, –, 5 | A tool, not a widget. Its Run in the app hasn't been tried. |
| **Code of the day**<br>`code_of_the_day.py` | A code that opens a different saved link each day, with a small picture in its middle. | segno | 0.2 | 10 | 348 | 3, 4, 3, 5 | A tap opens the link anyway, so the code only serves another camera. |

</div>


## Can they run inside the widget?

**No, none of the forty can today: each has to run in the app first.** A widget's own Python takes only a short list of modules, and
none of these libraries is on it (`documents/app/packages-included.md`). That rule comes before any limit. Here is how they stand
against the limits themselves:


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: Can they run inside the widget?, scrolls sideways" style="--tw:640px" markdown="1">

| Limit | The forty |
|---|---|
| A run inside the widget: 11 MB at most | 8 stay under it: Bin day, Front page, Time since, Next three, Open today, Guest code, Shadow clock, Code of the day. The other 32 don't, most of them by far (1 to 60 MB over all) |
| A widget's run in the app: 5 seconds in all | 0.1 to 1.1 seconds of work on the Mac mini. Loading numpy the first time on an iPhone hasn't been measured, and it counts |
| The drawing: 512 KB | The largest is 348 KB as measured here; Shadow clock reached 500 in its worst place |
| A picture file: 1 MB, PNG only | The largest is 444 KB. A photo with a lot of grain comes close; T-12918 would let a widget draw JPEG |
| A Page's run: 30 seconds | None comes near it |

</div>


- **The light ones don't use numpy or Pillow.** T-12922 measures dateutil, Astral and segno inside the widget on an iPhone. If they
  fit, a bin widget or a QR code could draw itself at midnight without PyWidget. Two don't need to wait: Bin day's and Time since's rules can be
  written with Python's own dates.
- **The clock on the Mac said more than the work.** The Mac was very busy, so one run took up to 8 seconds on the clock. The processor's
  time is the fair number, and an iPhone's will differ. Coral growth and Night line do the most work, so try those two against the 5 seconds first.
- **Photos cost the most.** The photo widgets were made to open a 12-megapixel JPEG small. A PNG of that size, or a JPEG saved the
  "progressive" way, took far more: up to 186 MB in Photo light, before a last change to save memory. Each photo widget now tells people to save a copy about 2,000 pixels long.

## What someone new to Python said

Every file was read by a helper who hadn't written it, as a person in their first month of Python would.

- **Easy to make your own, hard to read.** Most files got 4 or 5 for making them your own: the settings are at the top and in plain
  words. For reading, none got 5 and most got 2 or 3.
- **They got stuck in the same places:** numpy's way of working on a whole grid at once (`[:, None]`, `np.where`, `np.add.at`), two numbers
  packed into one, and sums with no word about where a number came from. Most of these have a comment now, or are gone.
- **The files are long.** We aimed at about 90 lines; they have 72 to 160. What makes them longer is mostly care: a missing
  file, a broken one, a wrong colour name.
- **The best to learn from** are Guest code, Bin day and Time since. The hardest are Photo collage and Photo mosaic.
- **They found real faults,** which are mended: a calendar that showed tomorrow's day in the evening, a tool that could delete a photo, a
  timetable that said "Closed" when the place was open, statistics that found patterns in noise.

## What the app still lacks, and the smallest change for each

Most useful first. Each has its own task on the board, except the two marked "near": those tasks are close, but don't promise this.


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: What the app still lacks, and the smallest change for each, scrolls sideways" style="--tw:1045px" markdown="1">

| What is missing | The smallest change | Board | Widgets it helps |
|---|---|---|---|
| A way to bring in your photo or list without code | Import Files takes photos and lists, not only Python | T-12914 | 18, and Contact sheet |
| Pictures saved where the guide would lead you draw nothing | The widget looks in the script's folder too | T-12912 | Every one with a picture |
| Options in Setup for a widget you wrote yourself | Show a Python widget's options in Setup | T-9950, T-11896 | Nearly all |
| Our examples take the day in world time, so the evening shows tomorrow | Use the phone's own day in every example | T-12913 | Every one with a date |
| A script can't open Photos | A call that opens Apple's photo picker | T-12916 | 11 |
| Both looks of a picture count against the limit | Measure on an iPhone whether iOS draws both; if not, count one | T-12355 | About 15 |
| No way to add "today's number" from the Home Screen or Shortcuts | A Shortcuts action that adds a line to a list | T-12919, T-12848 | 6 |
| Small libraries can't run in the widget itself | Measure three of them on an iPhone | T-12922 | 5 |
| A picture file must be a PNG | Take JPEG too | T-12918 | Photo widgets |
| A weekday or date stands still until the next drawing | A date text that changes at midnight | T-12921 | 2, and many others |
| A script can't share what it made | A call that opens the share sheet | T-12917 | Contact sheet |
| Your own lists are left out of an export | Ask, and take them along on a yes | T-12920 | Every one with a list |
| `When` refuses a single view, in words that don't say so | Take one view or a list | T-12915 | Any widget with an empty state |
| Moving a layer by a share of its size | A share as well as points | T-11481 | The five maps |
| Wind and weather for a whole map | Ask a weather service about many places in one go | Near: T-6737, T-12875 | Wind strokes |
| A place for a password in Setup | The keys work already planned | T-12888 | Guest code |
| Taps anywhere in a picture, read out by VoiceOver | Try a spoken name on each square of the tap grid first | Near: T-7909 | Pond ripples |

</div>


**Said to be missing, but there:** remembering a file you picked (`files.pick(remember_as=...)`), a page's raw bytes
(`pywidget.http`), a safe place for a password in code (`pywidget.keychain`), and showing views made earlier after a tap with no new
run (`ui.WhenState`). Our guide should say so where people look.

## Faults we found on the way

1. **Two folders, and nothing says which.** A script's shared folder and the widget's own folder are different places, and the widget
   reads pictures only from its own. Our own instructions got this wrong at first, and so did 25 of the widgets. All now save
   beside their code. Read in the code, not seen on a phone. T-12912.
2. **The time a widget is handed is world time.** After 7 PM in New York (8 PM in summer) an example copied from our guide shows tomorrow. T-12913.
3. **Our storage page says the Files app can see the projects folder.** It can't, and shouldn't, since locked Pro copies keep their code there.
   T-12914 corrects the page.
4. **A picture beside words can shrink.** In a stack, iOS shares the height equally before it asks who needs more, so Night line's map
   would have been drawn too narrow, with bare bands at its sides. `.layout_priority(1)` on the picture mends it. Found with our own drawing of the
   layout, not on a phone.

## What wasn't tried

**Owed on an iPhone, once the libraries are in the app:**

- That each picture shows at all, light and dark, and in the Tinted and Clear looks.
- The first drawing's time against the 5 seconds, numpy's first load included.
- The whole layouts: line breaks, cut words, larger text sizes, and what VoiceOver says.
- A real photo from Photos (HEIC), a real recorded walk, a real calendar, feed and web page.
- A camera pointed at Guest code and Code of the day. Apple's own reader on the Mac read every one.
- The hour and the day after a flight to another time zone.
- Contact sheet's Run in the app, with a few picked photos; Guest code with the password in the keychain.
- Any of them as a Page.
- The same widget placed twice: both would share one saved picture, reef or pond.
- How soon a tap on Pond ripples or Sand pile is answered.

**Not read twice:** many files were changed a little after their second check. All were run and measured again. One more person read the
last changes to ten of them, and made two small mends. The rest of those last changes, and these two mends, have been read only by the
person who made them.

**Also not tried:** a photo taken by a person. The four sample photos are drawn by our own code (`sample_photos.py`), so real grain,
faces and backlight may look different. No page, feed or calendar was fetched from the web.

## How it was done

- **Versions:** numpy 2.6.0rc1, Pillow 13.0.0, python-dateutil 4.0.0, Beautiful Soup 4.15.0, icalendar 7.3.3, feedparser 6.0.14, Astral 3.2 and segno
  1.6.6, with what they need, from their makers' published files, as an Investor allowed (#646). They ran in one locked process on the
  Mac mini: no network, and no writing outside a scratch folder.
- **Four pairs of eyes:** a maker, a beginner's reading, a mending, and a second check by someone else who tried to break it: missing, empty and
  broken files, odd photos, clock changes, other time zones, long names.
- **Everything is our own:** code, looks, sample photos, names and places. Nothing was copied, and no picture was made by an AI model; code drew them all.
- **To run one:** the files are in `pywidget/docs/research/library-widgets/`, their made-up lists in `samples/`. In the app, a widget's list or
  photo goes beside its code.
{% endraw %}

</div>
