---
layout: "default"
title: "Widgets that test Pillow and matplotlib, with prompts for Edit with AI (T-14336)"
section: "documents"
description: "The question. an Investor, #503 (8:46 AM ET today): ideas for widgets that rely on Pillow and on matplotlib, why the library is essential or only recommended, and for the best ones a prompt for Edit with AI, so a later\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/library-prompts.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 68 · Mon Dec 28</span><span><code>pywidget/docs/research/library-prompts.md</code></span></div><h1>Widgets that test Pillow and matplotlib, with prompts for Edit with AI (T-14336)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, Monday 2026-12-28.

**The question.** an Investor, #503 (8:46 AM ET today): ideas for widgets that rely on Pillow and on matplotlib, why the library is
essential or only recommended, and for the best ones a prompt for Edit with AI, so a later TestFlight build tests the library and
Edit with AI together.

**What this rests on.** Our study of forty library widgets ([library-widgets.md](library-widgets.html)), the app's own pages and its
code. **Nothing here is built, and no prompt here has been run.** Where something is a guess, the page says so.

## Where things stand

- **Pillow isn't in the app yet.** It is being added now (T-14335). **matplotlib comes after it** (T-12845). NumPy and nine other
  libraries are already in the app's code.
- **Edit with AI isn't told about any of these libraries yet** (T-14287). So each prompt names its library. Three lines of its
  instructions pull the other way today: "Modules: only those rule 9 lists", the warning about "Any other import", and "a widget can't
  decode a photo". Until they change, it may refuse the library or draw plain shapes instead.
- **Your own photos can't be brought in without code yet** (T-12914). Ideas that need them are marked.
- **Not tried by hand.** The drawing behind these prompts was not run for this page. I found no Mac copy of
  Pillow or matplotlib that I may use: the files I found are the iPhone and Simulator ones, and the setup our study used wasn't in the
  places I looked. The Investors' <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> of December 24 (#646)
  covers Pillow and NumPy but not matplotlib. The nearest things we have measured are named under each prompt. They ran on the
  Mac mini, never on an iPhone.

## The limits that shape the ideas


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The limits that shape the ideas, scrolls sideways" style="--tw:640px" markdown="1">

| What | The limit |
|---|---|
| Who draws it | Amper, not the widget. The picture changes when you open Amper, tap a button in the widget, run a Shortcut, or when iPhone gives Amper time: minutes to hours later |
| Time to draw | 5 seconds for a widget's run |
| A picture saved as a file | PNG only, up to 1 MB and 1.5 million pixels |
| A picture handed over directly, as a Layers design does | PNG, up to 64 KB |
| All pictures in one drawing | 1,375,000 pixels together. Over that they are drawn softer. A light and a dark picture both count, by our reading of the code (T-12355 measures it). A Medium widget is about 1014 by 474, so a pair fits; a Large pair doesn't |
| matplotlib's first run | Not measured. It makes a list of fonts the first time, which may be slow. Watch for it |

</div>


### What a looping picture can do

A widget can't play a video or a GIF file, and it has no sound. It can do three things:

1. **Loop by itself.** 2 to 50 still frames over 2, 5 or 10 seconds, so up to 25 a second for 2 seconds. All frames together may hold
   2,750,000 pixels; past that only one still shows. Above 1,375,000 they are drawn softer, so the prompts stay under it: 20 frames of
   240 by 240. That looks a little soft in a Small widget. A boomerang's way back counts again: 11 frames out and 9 back make 20.
2. **Play once after a tap.** 2 to 60 frames, up to 2 seconds. The last frame stays.
3. **Change on a schedule.** One new still at a time, minutes apart or more.

Loops of our own drawings, at 5 frames a second, have been seen moving on an iPhone, and Evan called them "very choppy" (November 30).
**A loop of a person's own frames hasn't been seen on an iPhone.** With Reduce Motion or Always On, one still shows.

The Builder's Animation block already makes a loop from pictures or a piece of video you pick, with no code. For a plain loop, use that.
Pillow earns its place when the frames must be changed first: played back and forth, given one look, or drawn from nothing.

## Pillow ideas


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Pillow ideas, scrolls sideways" style="--tw:1173px" markdown="1">

| Idea | What you see | Is Pillow needed? | Waits for |
|---|---|---|---|
| **Marbled paper** (prompt 1) | A new sheet of marbled paper every day | Essential, with NumPy: NumPy works out every dot, and Pillow turns the dots into a small picture. Layers can't do it | Pillow |
| **Stamp of the day** (prompt 2) | A postage stamp with today's date, printed in a few rough inks | Recommended. Layers can draw the shapes and the date; the ink grain and the slightly missed print need Pillow | Pillow |
| **Swinging lantern** (prompt 3) | A glowing paper lantern that swings out and back | Recommended. Plain shapes can swing; the soft glow and blur need Pillow | Pillow |
| **Photo book** (prompt 4) | A page with two of your photos as prints, new each day | Essential for this look: opening the photos, turning them upright, cropping, shadows. Layers can show one ready picture | Pillow, photo import |
| **Photo boomerang** (prompt 5) | A burst of your photos playing forward and back | Recommended. The Animation block loops pictures; Pillow crops them alike, adds one look and saves them small | Pillow, photo import |
| Two-ink photo | Your photo as a two-color poster. Already planned (T-12963) | Essential | Pillow, photo import |
| Photo reveal | Your photo comes clear as you near a goal. Already planned (T-12964) | Essential | Pillow, photo import |
| Woven cloth | A new cloth every day, thread by thread. Already planned (T-12962) | Essential, with NumPy | Pillow |
| GIF on my widget | The frames of a GIF you like, looping | Essential: Pillow takes the frames out of the file | Pillow, and a way to bring in a GIF, which photo import doesn't list |

</div>


## matplotlib ideas

Layers already has a chart block: bars, a line, an area, a ring, a pie, a donut and points. For those, matplotlib is the wrong tool: the chart
block is sharper and needs no trip through Amper. These are charts it doesn't draw.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: matplotlib ideas, scrolls sideways" style="--tw:1194px" markdown="1">

| Idea | What you see | Is matplotlib needed? | Waits for |
|---|---|---|---|
| **Sun map of the year** (prompt 6) | How high the sun is at every hour of every day, as bands of color, with today marked | Recommended: it draws the bands, axes and labels in a few lines. Plain Python with a Layers color grid could come close, with much more code | matplotlib |
| **Practice by weekday** (prompt 7) | Seven rounded shapes that show how long you usually practice on each weekday | Recommended: it works out and draws each shape in one call. Our study found plain Python would do for a cousin, Hours of the year | matplotlib |
| Clock of my day | A round 24-hour chart of when you do something | Recommended: one call for round axes. Plain drawing could do it with more code | matplotlib |
| Today against usual | Your line over a shaded band of your usual range | Recommended. Our study did a cousin of it in plain Python | matplotlib |
| Wind rose | Where the wind blew from this month, and how hard | Recommended | matplotlib, and a weather history source we may use (not checked) |
| Twelve small charts | One tiny chart a month, all on the same scale | Recommended: it lines the charts up for you | matplotlib |

</div>


## Ideas that use both


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Ideas that use both, scrolls sideways" style="--tw:1017px" markdown="1">

| Idea | What you see | Why both | Waits for |
|---|---|---|---|
| **Island of the week** (prompt 8) | A made-up island as a map with height lines, printed in two inks | matplotlib finds the height lines (recommended: plain code would take far longer to write); Pillow does the paper and the two inks (essential) | Both |
| Chart on a photo | Your month's line across a dimmed photo | matplotlib draws the line on a clear background; Pillow lays it on the photo | Both, photo import |
| Growing chart | A chart that draws itself when you tap | matplotlib draws each frame; Pillow makes the frames small enough. Drawing 20 charts in 5 seconds may be too slow | Both |

</div>


## The prompts

**How to use them**

- Wait for a build that has the library. Pillow alone is enough for prompts 1 to 3.
- **Start from** says which kind of project to make. Prompts 1 and 3 to 8 start from **+**, then **Script**, and ask for a Python widget. Prompt 2
  starts from **+**, then **Widget**, so it tests a Layers design. Both roads get tested.
- Paste the prompt as it is. The two "passes when" lines are for you, not for the AI.
- **Judge it on the Home Screen.** We don't know yet whether the AI's own preview can load these libraries.
- **Before you check a new day or a new week, open Amper once.** Only prompt 1 draws tomorrow's picture ahead. The others can stay on
  yesterday's until Amper runs, and that isn't a failure.
- **The likeliest false pass** is a nice widget that quietly doesn't use the library. Look for `PIL` or `matplotlib` in the code.
- **A second round, after Edit with AI is taught the libraries** (T-14287): delete the words that name a library and paste the prompt in a
  new project. It should choose one by itself. Do this with 1, 6 and 8, where it matters most.

### 1. Marbled paper (Pillow, with NumPy)

**Start from:** +, then Script. **Waits for:** Pillow.

```text
Make a Medium widget that shows a sheet of marbled paper, like the inside cover of an old book: drops of ink floated on water, then pulled with a comb into waves and feathers. Fill the whole widget, edge to edge.

Every day gets its own sheet, with a clearly different comb pattern and colors from the day before. The same day always gives the same sheet. Use my iPhone's own date. Put the date small in a bottom corner, easy to read.

Write it as a Python widget file, not in Layers. Work out the pattern with NumPy and make the picture with Pillow; don't replace it with simple shapes. Save it as a PNG next to the widget's file, 1014 by 474 pixels, at most 64 colors, well under 1 MB. Draw today and tomorrow in one run, so it changes at midnight even if Amper isn't opened.
```

- **Library passes when:** the sheet shows at all, sharp and edge to edge, with fine, curling veins of ink and no bands or blocks where colors
  were dropped.
- **Edit with AI passes when:** the code imports `PIL` and `numpy`, the widget works with no fix by hand, and the sheet changes the next day.
- **Nearest measured:** `marbled_paper.py`, 0.9 seconds and 46 MB on the Mac mini. Its fault was that the days look alike, so the prompt asks for a clear
  difference.

### 2. Stamp of the day (Pillow, in a Layers design)

**Start from:** +, then Widget. **Waits for:** Pillow.

```text
Make a Small widget that looks like a postage stamp on a plain desk. The stamp has a perforated edge, a simple landscape with hills and a sun, and today's day number and month printed on it.

It should look printed, not drawn on a screen: three inks, rough grain in the ink, and one ink printed slightly out of place. Change the colors and the hills every day, and keep the same stamp all day. Use my iPhone's own date.

Make the whole stamp as one picture with Pillow, in Python, and show that picture in the design. Draw the date with Pillow too. Make it 360 by 360 pixels with at most 8 colors, and keep the PNG under 64 KB. Check the size in the code, and use less grain if it is too big.
```

- **Library passes when:** the grain and the misplaced ink are visible, and the date on the stamp is right and has clean letters.
- **Edit with AI passes when:** the stamp is one picture made by code that imports `PIL`, not a pile of Layers shapes, and the design still opens in the Builder.
- **Nearest measured:** nothing close. The study's Two-ink photo uses the same grain and ink idea on a photo.

### 3. Swinging lantern (Pillow, a boomerang loop)

**Start from:** +, then Script. **Waits for:** Pillow.

```text
Make a Small widget of a red paper lantern hanging from a string at night. It glows, and it swings gently from left to right and back, over and over, like a Boomerang.

Draw every frame with Pillow: soft light around the lantern, a slight blur as it moves fastest, and a few stars behind it. Make 11 different frames for the swing from left to right, then play frames 10 to 2 to come back, so there are 20 in all and no jump where it starts again.

Write it as a Python widget file, not in Layers, as a 2-second loop that keeps playing by itself on the Home Screen. Each frame is a PNG of 240 by 240 pixels, saved next to the widget's file. Nothing changes from day to day, so make the frames once and use them again.
```

- **Library passes when:** the glow fades smoothly into the dark, with no hard ring, and all the frames match in color.
- **Edit with AI passes when:** the lantern keeps swinging on the Home Screen with no tap, turns at both ends without a jump, and the code imports `PIL`.
- **Nearest measured:** nothing close. If only a still shows, check Reduce Motion first, then the size of the frames. Choppy movement is a fault of our
  loop, not of the prompt: please note how it looks.

### 4. Photo book (Pillow, your photos)

**Start from:** +, then Script, then import six or more photos. **Waits for:** Pillow and photo import.

```text
Make a Medium widget that looks like an open page of a photo book. Show two of the photos in this project as paper prints with white borders, slightly tilted, with soft shadows, on cream paper. Under each one, write the date the photo was taken. If a photo has no date, leave that line empty.

Pick a different pair every day and go through all the photos before any comes back. Use my iPhone's own date. In Dark Mode, use dark gray paper.

Write it as a Python widget file, not in Layers. Use Pillow to open the photos, turn them the right way up, crop them without stretching, and make the page. Open the photos at a small size to save memory. Save the page as a PNG next to the widget's file, 1014 by 474 pixels and under 1 MB; use fewer colors if it is too big. Never change my photos.
```

- **Library passes when:** a photo taken upright and one taken sideways both stand the right way up, and nobody is stretched.
- **Edit with AI passes when:** two new photos show the next day, Dark Mode has the dark page, and the code imports `PIL`.
- **Nearest measured:** `photo_of_the_day.py`, one photo, 0.3 seconds and 16 MB on the Mac mini. Whether the date a photo was taken survives the import isn't
  settled, so an empty date line isn't a failure.

### 5. Photo boomerang (Pillow, your photos)

**Start from:** +, then Script, then import 11 photos taken quickly one after another. **Waits for:** Pillow and photo import.

```text
Make a Small widget that plays the 11 photos in this project as a Boomerang: forward, then backward, over and over, with no jump. Take them in order of file name.

Use Pillow to turn each photo the right way up, crop all of them to the same square in the middle, and give them one warm, slightly faded film look, so they match. Make each frame 240 by 240 pixels and save it as a PNG next to the widget's file.

Write it as a Python widget file, not in Layers. Play frames 1 to 11 and then 10 to 2 as a 2-second loop that keeps playing by itself on the Home Screen, 20 frames in all. Make the frames once and use them again until the photos change. If there are more or fewer than 11 photos, still go forward and back, with at most 20 frames in all. Never change my photos.
```

- **Library passes when:** every frame has the same crop and the same color, with no flicker between photos.
- **Edit with AI passes when:** it plays forward and back on the Home Screen with no tap, and the code imports `PIL`.
- **Nearest measured:** nothing close. Compare it with the Builder's Animation block and the same photos: if that looks as good, this isn't worth the code.

### 6. Sun map of the year (matplotlib)

**Start from:** +, then Script. **Waits for:** matplotlib.

```text
Make a Medium widget that maps the sun over the whole year where I live. The months run from left to right, and the hours of the day from bottom to top. Color shows how high the sun is: deep blue for night, a thin band for twilight, then orange to pale yellow as it climbs. Mark today with a thin white line, and write how high the sun gets today, in degrees.

Let me pick my place in Setup, and use New York until I do. Work the sun out in the code; don't get it from the internet. Use my iPhone's own date, and standard time all year.

Write it as a Python widget file, not in Layers. Draw the map with matplotlib as filled contours, with month names and a few hours on the edges in letters I can read at arm's length. Save one PNG next to the widget's file, 1014 by 474 pixels and under 1 MB. One picture is enough for light and dark. A new one each day is enough.
```

- **Library passes when:** the bands are smooth curves, night is narrowest in June and widest in December, and no label is cut off.
- **Edit with AI passes when:** today's line is in the right month, the code imports `matplotlib`, and with New York the day's highest sun is about 26 degrees in late
  December (about 73 in late June).
- **Nearest measured:** the study's sun and light widgets, all without matplotlib. The time matplotlib takes on an iPhone is unknown: if the widget says it ran too
  long, that is a finding about the library, not about the prompt.

### 7. Practice by weekday (matplotlib)

**Start from:** +, then Script. **Waits for:** matplotlib.

```text
Make a Medium widget that shows how long I practice the piano on each day of the week. First make a file called practice.csv with 140 days of made-up numbers up to today: a date and the minutes. Make weekends longer and more uneven than weekdays. I'll put my own numbers in later.

Show a violin chart: seven rounded shapes, Monday to Sunday, wide where most days fall, with a line at the middle value. Color today's weekday orange and the rest gray. Above it write one short sentence, such as "Mondays are usually 25 minutes", with the real middle value from the file. Write "Sample numbers" small in a corner.

Write it as a Python widget file, not in Layers. Draw the chart with matplotlib's violin plot. Make one picture for light and one for dark, as PNGs next to the widget's file, 1014 by 474 pixels and under 1 MB each. Update once a day, by my iPhone's own date.
```

- **Library passes when:** there are seven smooth shapes, not bars, and Saturday and Sunday are visibly taller.
- **Edit with AI passes when:** it made `practice.csv`, the orange shape is today's weekday, the number in the sentence matches the file, and the code imports `matplotlib`.
- **Nearest measured:** `usual_range.py`, which compares weekdays in plain Python, 0.4 seconds on the Mac mini.

### 8. Island of the week (matplotlib and Pillow)

**Start from:** +, then Script. **Waits for:** matplotlib and Pillow.

```text
Make a Medium widget that shows a map of a made-up island, a new one every week. Draw it like an old hiking map: a coastline, height lines that get closer together where it is steep, two or three peaks with their heights, and an invented name for the island.

Make it look printed on cream paper in two inks, dark blue for the sea and lines and warm red for the high ground, with visible dots in the red and the red printed slightly out of place.

Write it as a Python widget file, not in Layers. Use matplotlib to find and draw the height lines, then use Pillow to turn that into the two-ink print. Use both. The same week always gives the same island, by my iPhone's own date, starting on Monday. Save one PNG next to the widget's file, 1014 by 474 pixels, at most 32 colors, under 1 MB.
```

- **Libraries pass when:** the height lines are smooth closed curves that never cross, and the red dots and the paper are visible.
- **Edit with AI passes when:** the code imports both `matplotlib` and `PIL`, the island stays the same all week, and it changes on Monday.
- **Nearest measured:** the study's Two-ink photo for the print (0.5 seconds and 37 MB on the Mac mini). The map part hasn't been tried.

## If only three get tried

**Marbled paper**, **Swinging lantern** and **Island of the week**. Together they cover a large still, a loop, and both libraries in one run, and none needs your photos.
{% endraw %}

</div>
