---
layout: "default"
title: "Every test script, one row each"
section: "documents"
description: "T-12771. Written by table.py from results.json; what the columns mean is in scripts.md."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/scripts-table.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-python-to-layers/scripts-table.md</code></span></div><h1>Every test script, one row each</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12771. Written by `table.py` from `results.json`; what the columns mean is in [scripts.md](scripts.html).

## Words (10)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Words (10), scrolls sideways" data-n="5" style="--tw:1475px" markdown="1">

| script | what it draws | safe by reading | copied: same or close | copy holds later | lost in a copy | places, and how many draw more than once | Python layer the same |
|---|---|---|---|---|---|---|---|
| acrostic | A season's name written down the side with a word for each letter. | 1 of 5 | 2 of 2 sizes | 0 | nothing at this moment | 5, 3 | 2 of 2 |
| anagram | A scrambled word to solve, with the answer after six in the evening. | 2 of 7 | 2 of 2 sizes | 0 | nothing at this moment | 6, 2 | 2 of 2 |
| big_date | Today's date, set large, with the week number. | 0 of 4 | 1 of 1 sizes | 0 | nothing at this moment | 4, 0 | 1 of 1 |
| countdown | Days until a trip. | 5 of 9 | 3 of 3 sizes | 3 | nothing at this moment | 9, 0 | 3 of 3 |
| flash_card | A vocabulary card: a word in Italian and what it means. | 6 of 10 | 2 of 2 sizes | 0 | nothing at this moment | 10, 0 | 2 of 2 |
| greeting | A greeting that follows the time of day. | 2 of 6 | 1 of 2 sizes | 1 | a symbol's own colouring | 6, 0 | 2 of 2 |
| hangman | A guess-the-word game standing on the Home Screen. | 2 of 8 | 1 of 1 sizes | 0 | nothing at this moment | 8, 3 | 1 of 1 |
| line_of_the_day | A line to think about, a new one each day. | 2 of 6 | 3 of 3 sizes | 0 | nothing at this moment | 5, 0 | 3 of 3 |
| morse | A short message in Morse code, drawn as dots and dashes. | 2 of 7 | 1 of 1 sizes | 0 | nothing at this moment | 6, 4 | 1 of 1 |
| word_clock | The time written in words, like "twenty past seven". | 1 of 2 | 2 of 2 sizes | 0 | nothing at this moment | 2, 1 | 2 of 2 |

</div>


## Lists (10)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Lists (10), scrolls sideways" data-n="5" style="--tw:1624px" markdown="1">

| script | what it draws | safe by reading | copied: same or close | copy holds later | lost in a copy | places, and how many draw more than once | Python layer the same |
|---|---|---|---|---|---|---|---|
| bin_days | The next bin days, each bin in its colour. | 3 of 8 | 2 of 2 sizes | 0 | nothing at this moment | 8, 5 | 2 of 2 |
| bookshelf | A <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> of books, each a coloured spine as thick as its pages. | 4 of 9 | 0 of 1 sizes | 0 | a text kept at its full size | 9, 3 | 1 of 1 |
| chores_rota | Who does which chore this week. | 1 of 8 | 2 of 2 sizes | 0 | nothing at this moment | 8, 5 | 2 of 2 |
| groceries_by_aisle | A shopping list grouped by aisle. | 4 of 8 | 2 of 2 sizes | 0 | nothing at this moment | 7, 3 | 2 of 2 |
| homework | Homework due, soonest first, late in red. | 1 of 11 | 3 of 3 sizes | 0 | nothing at this moment | 8, 6 | 3 of 3 |
| league | A chess club table with places, ties share a place. | 1 of 9 | 0 of 2 sizes | 0 | a see-through colour, a background; a see-through colour, fill | 9, 7 | 2 of 2 |
| packing_list | A packing list with a tick for what is packed. | 1 of 8 | 2 of 2 sizes | 0 | nothing at this moment | 7, 4 | 2 of 2 |
| plants | Which plants want water today. | 1 of 7 | 0 of 2 sizes | 0 | a gauge's own tint | 7, 6 | 2 of 2 |
| recipe_steps | Bread, step by step, with the step you are on opened up. | 7 of 25 | 1 of 2 sizes | 0 | a see-through colour, a background | 23, 4 | 2 of 2 |
| set_list | The set list for band practice, in two columns with the total time. | 4 of 14 | 1 of 1 sizes | 0 | nothing at this moment | 20, 10 | 1 of 1 |

</div>


## Conditions (10)


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Conditions (10), scrolls sideways" data-n="5" style="--tw:1582px" markdown="1">

| script | what it draws | safe by reading | copied: same or close | copy holds later | lost in a copy | places, and how many draw more than once | Python layer the same |
|---|---|---|---|---|---|---|---|
| battery_room | Charge left in the gadgets around the house. | 1 of 12 | 2 of 2 sizes | 0 | nothing at this moment | 11, 5 | 2 of 2 |
| kite_wind | What the wind is good for: a kite, a sail, or staying in. | 4 of 13 | 3 of 3 sizes | 0 | nothing at this moment | 13, 0 | 3 of 3 |
| parcel | Where a parcel is, one screen per state. | 4 of 6 | 2 of 2 sizes | 0 | nothing at this moment | 5, 0 | 2 of 2 |
| run_plan | Today's run from a training plan, or a rest day. | 6 of 15 | 1 of 2 sizes | 0 | a gauge's own tint | 12, 1 | 2 of 2 |
| school_day | The next lesson, or the weekend, or the holidays. | 2 of 14 | 1 of 1 sizes | 0 | nothing at this moment | 3, 0 | 1 of 1 |
| star_watch | Can I see the stars tonight? | 2 of 7 | 2 of 2 sizes | 0 | nothing at this moment | 7, 2 | 2 of 2 |
| washing | Is it a good day to hang the washing out? | 5 of 11 | 1 of 1 sizes | 0 | nothing at this moment | 7, 0 | 1 of 1 |
| what_to_wear | What to wear for the bike ride, from the temperature and the rain. | 4 of 7 | 0 of 1 sizes | 0 | a see-through colour, a background | 7, 3 | 1 of 1 |
| when_views | A small lake level sign that uses the library's own conditions. | 6 of 8 | 0 of 2 sizes | 0 | a piece shown only in dark mode; a piece shown by family, which the Builder has no choice for | 8, 0 | 2 of 2 |
| windows_open | Which windows and doors at home are open. | 3 of 8 | 3 of 3 sizes | 0 | nothing at this moment | 8, 0 | 3 of 3 |

</div>


## Charts and shapes (10)


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Charts and shapes (10), scrolls sideways" data-n="5" style="--tw:1610px" markdown="1">

| script | what it draws | safe by reading | copied: same or close | copy holds later | lost in a copy | places, and how many draw more than once | Python layer the same |
|---|---|---|---|---|---|---|---|
| activity_rings | Three rings inside each other: reading, music, outdoors. | 2 of 11 | 0 of 2 sizes | 0 | a piece kept to a shape (its width to its height); a see-through colour, stroke | 11, 8 | 2 of 2 |
| clock_face | A clock face drawn from nothing, with twelve marks and two hands. | 4 of 8 | 2 of 2 sizes | 0 | nothing at this moment | 7, 3 | 2 of 2 |
| hill_profile | The height profile of a hike, with the summit marked. | 5 of 9 | 0 of 1 sizes | 0 | a colour that fades (linearGradient), fill | 9, 0 | 1 of 1 |
| languages_donut | What a code folder is written in, as a donut with a legend. | 3 of 10 | 0 of 1 sizes | 0 | a piece kept to a shape (its width to its height) | 10, 6 | 1 of 1 |
| practice_heatmap | Piano practice for twelve weeks, a square a day. | 4 of 8 | 1 of 1 sizes | 0 | nothing at this moment | 8, 2 | 1 of 1 |
| radar | A radar chart of climbing skills. | 0 of 4 | 0 of 2 sizes | 0 | a piece kept to a shape (its width to its height); a see-through colour, fill | 4, 2 | 2 of 2 |
| spiral_year | The year as a spiral of dots, one for each day gone. | 2 of 4 | 0 of 2 sizes | 0 | a piece kept to a shape (its width to its height) | 4, 0 | 2 of 2 |
| steps_bars | Kilometres walked each day this week, as bars. | 2 of 7 | 2 of 2 sizes | 0 | nothing at this moment | 7, 4 | 2 of 2 |
| temperature_line | The day's temperature as a line with a soft fill under it. | 4 of 9 | 0 of 2 sizes | 0 | a colour that fades (linearGradient), fill | 9, 0 | 2 of 2 |
| tree_fractal | A bare winter tree that grows one branch level each month. | 2 of 3 | 2 of 2 sizes | 0 | nothing at this moment | 3, 0 | 2 of 2 |

</div>


## Live data (10)


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Live data (10), scrolls sideways" data-n="5" style="--tw:1596px" markdown="1">

| script | what it draws | safe by reading | copied: same or close | copy holds later | lost in a copy | places, and how many draw more than once | Python layer the same |
|---|---|---|---|---|---|---|---|
| air_quality | How clean the air is, on a scale of colours with a marker. | 9 of 13 | 0 of 2 sizes | 0 | a colour that fades (linearGradient), fill | 10, 0 | 2 of 2 |
| build_status | The last builds of my code, from an API answer. | 1 of 10 | 1 of 1 sizes | 0 | nothing at this moment | 7, 6 | 1 of 1 |
| bus_stop | When the next bus comes, counting down by itself. | 1 of 9 | 0 of 2 sizes | 0 | a timer that stops, pauses or runs between two dates | 6, 5 | 2 of 2 |
| feed_titles | The newest posts from a feed, read out of its XML. | 5 of 14 | 2 of 2 sizes | 0 | nothing at this moment | 8, 5 | 2 of 2 |
| garden_sensors | Readings from sensors in the garden, one dead now and then. | 1 of 8 | 0 of 2 sizes | 0 | a see-through colour, a background; a piece that fills the height | 7, 6 | 2 of 2 |
| match_score | A match score: before, during and after the game. | 0 of 1 | 1 of 1 sizes | 0 | nothing at this moment | 9, 1 | 1 of 1 |
| sites_status | Are my little web sites up? | 0 of 10 | 0 of 1 sizes | 0 | unexplained: $[0][4][1][4][3][1].lineJoin; $[0][4][1][4][3][1].points[2][1]: 0.262 != 0.263 | 9, 6 | 1 of 1 |
| tides | High and low water today, with the tide as a wave. | 4 of 8 | 0 of 1 sizes | 0 | a see-through colour, fill; a dash of your own lengths | 8, 0 | 1 of 1 |
| train_board | The next trains from my station, with delays and cancelled ones. | 2 of 14 | 1 of 3 sizes | 0 | a RoundedRectangle behind a piece | 11, 0 | 3 of 3 |
| weather_now | Weather now with the next hours. | 4 of 16 | 2 of 2 sizes | 0 | nothing at this moment | 12, 4 | 2 of 2 |

</div>


## Taps and saved values (10)


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Taps and saved values (10), scrolls sideways" data-n="5" style="--tw:1596px" markdown="1">

| script | what it draws | safe by reading | copied: same or close | copy holds later | lost in a copy | places, and how many draw more than once | Python layer the same |
|---|---|---|---|---|---|---|---|
| dice | Two dice for a board game, tap to roll. | 5 of 8 | 0 of 2 sizes | 0 | a shadow in a colour of its own | 12, 4 | 2 of 2 |
| game_scorer | Whose turn is it: a board game scorer for up to four. | 2 of 11 | 2 of 2 sizes | 0 | nothing at this moment | 11, 7 | 2 of 2 |
| habit_ticks | Habits for today, tap to tick, with the run of days in a row. | 1 of 7 | 2 of 2 sizes | 0 | nothing at this moment | 6, 5 | 2 of 2 |
| lap_counter | Count laps in the pool: plus, minus and start again. | 8 of 14 | 0 of 2 sizes | 0 | a state Text | 14, 0 | 0 of 2 |
| lights_out | Lights out: a tap turns a lamp and its neighbours over. | 1 of 5 | 0 of 2 sizes | 0 | a board of squares | 5, 2 | 2 of 2 |
| pet_robot | A little robot that gets sleepy when nobody taps it. | 1 of 4 | 1 of 1 sizes | 0 | nothing at this moment | 10, 0 | 1 of 1 |
| pomodoro | A study timer: 25 minutes of work, 5 of rest. | 0 of 9 | 1 of 1 sizes | 0 | nothing at this moment | 5, 0 | 1 of 1 |
| tab_pages | A knitting helper with tabs: rows, pattern and yarn. | 3 of 7 | 0 of 1 sizes | 0 | the Builder refused it: function 'tab-rows' is not name -> "module" | 12, 3 | 1 of 1 |
| three_in_a_row | Three in a row for two people on one phone. | 1 of 5 | 0 of 2 sizes | 0 | a board of squares | 5, 2 | 2 of 2 |
| walk_picker | How was the walk? Pick one of five faces. | 6 of 11 | 0 of 1 sizes | 0 | a piece shown by state.walk, which the Builder has no choice for | 11, 4 | 0 of 1 |

</div>


## Dates and time (10)


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Dates and time (10), scrolls sideways" data-n="5" style="--tw:1603px" markdown="1">

| script | what it draws | safe by reading | copied: same or close | copy holds later | lost in a copy | places, and how many draw more than once | Python layer the same |
|---|---|---|---|---|---|---|---|
| bake_schedule | When to start so the pizza is ready at seven. | 1 of 10 | 2 of 2 sizes | 0 | nothing at this moment | 10, 6 | 2 of 2 |
| day_progress | How much of the day, week, month and year has gone. | 1 of 8 | 3 of 3 sizes | 3 | nothing at this moment | 8, 6 | 3 of 3 |
| lesson_timeline | The evening class, minute by minute, planned ahead. | 0 of 0 | 0 of 2 sizes | 0 | a date Text | 4, 0 | 2 of 2 |
| month_calendar | This month as a small calendar, with today ringed and marked days dotted. | 2 of 9 | 0 of 2 sizes | 0 | a piece laid over another's own box; a Circle behind a piece | 9, 5 | 2 of 2 |
| moon_phase | The moon tonight, drawn with its shadow. | 2 of 6 | 0 of 2 sizes | 0 | a piece kept to a shape (its width to its height) | 6, 0 | 2 of 2 |
| now_and_next | A conference day: what is on now and what comes next. | 3 of 8 | 1 of 1 sizes | 0 | nothing at this moment | 7, 0 | 1 of 1 |
| screens_by_hour | One widget with a morning, a day and a night screen. | 0 of 0 | 2 of 2 sizes | 0 | nothing at this moment | 2, 1 | 2 of 2 |
| sun_arc | The sun's way over the sky, from sunrise to sunset. | 5 of 15 | 1 of 1 sizes | 0 | nothing at this moment | 5, 0 | 1 of 1 |
| tea_timer | Tea is steeping: a live timer and a bar that empties by itself. | 6 of 11 | 0 of 2 sizes | 0 | a bar that empties between two dates; a timer that stops, pauses or runs between two dates; a gauge's own tint | 10, 0 | 2 of 2 |
| world_clocks | What time it is for my pen friends. | 1 of 8 | 2 of 2 sizes | 0 | nothing at this moment | 8, 7 | 2 of 2 |

</div>


## Ways of writing (15)


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: Ways of writing (15), scrolls sideways" data-n="5" style="--tw:1617px" markdown="1">

| script | what it draws | safe by reading | copied: same or close | copy holds later | lost in a copy | places, and how many draw more than once | Python layer the same |
|---|---|---|---|---|---|---|---|
| card_classes | A notice board made of cards of three kinds. | 1 of 1 | 0 of 2 sizes | 0 | a see-through colour, a background | 17, 5 | 2 of 2 |
| decorated | Three tiles about the allotment, each framed by a decorator. | 1 of 1 | 0 of 1 sizes | 0 | a RoundedRectangle behind a piece | 8, 4 | 1 of 1 |
| fluent_builder | A constellation card written with a small language of its own. | 3 of 4 | 0 of 1 sizes | 0 | a see-through colour, stroke | 8, 1 | 1 of 1 |
| folder_tree | A folder and what is in it, indented like a tree. | 2 of 8 | 0 of 2 sizes | 0 | unexplained: $[0][4][0][3][len 1 != 0]; $[0][4][5][3][len 1 != 0]; unexplained: $[0][4][0][3][len 1 != 0] | 7, 5 | 2 of 2 |
| from_spec | A drawing described by data: nested lists that name views and modifiers. | 0 of 0 | 2 of 2 sizes | 0 | nothing at this moment | 6, 1 | 2 of 2 |
| functions_passed | A set of small dials, where the drawing function is an argument. | 5 of 9 | 1 of 2 sizes | 0 | a see-through colour, stroke | 11, 9 | 2 of 2 |
| globals_changed | A game log whose line numbers and colours come from globals changed while drawing. | 2 of 4 | 1 of 1 sizes | 0 | nothing at this moment | 3, 1 | 1 of 1 |
| layout_engine | A wall of photo frames packed by a small layout engine of my own. | 1 of 1 | 0 of 2 sizes | 0 | unexplained: $[0][4][0][3][len 2 != 1] | 4, 3 | 2 of 2 |
| life_grid | The game of life, a new generation every ten minutes. | 2 of 4 | 0 of 2 sizes | 0 | a piece kept to a shape (its width to its height) | 3, 0 | 2 of 2 |
| picked_later | A camping forecast that builds every view first and picks a few at the end. | 10 of 12 | 2 of 2 sizes | 0 | nothing at this moment | 12, 0 | 2 of 2 |
| reduce_stack | A stack of paper sheets, one laid on another. | 2 of 2 | 0 of 2 sizes | 0 | a RoundedRectangle behind a piece | 2, 1 | 2 of 2 |
| safe_pieces | A dashboard where one broken piece never breaks the rest. | 1 of 3 | 1 of 1 sizes | 0 | nothing at this moment | 9, 1 | 1 of 1 |
| subclassed_widget | A running log widget written as one application class. | 0 of 0 | 2 of 2 sizes | 0 | nothing at this moment | 12, 3 | 2 of 2 |
| twice_used | A chess position's score for both sides, with the same badge drawn twice. | 1 of 9 | 1 of 1 sizes | 0 | nothing at this moment | 10, 2 | 1 of 1 |
| with_helper | A birdwatcher's list whose look lives in a second file. | 1 of 2 | 0 of 2 sizes | 0 | unexplained: $[0][4][1][3][len 3 != 4]; $[0][4][1][3][0][1].bottom | 4, 2 | 2 of 2 |

</div>


## Sizes and themes (10)


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: Sizes and themes (10), scrolls sideways" data-n="5" style="--tw:1603px" markdown="1">

| script | what it draws | safe by reading | copied: same or close | copy holds later | lost in a copy | places, and how many draw more than once | Python layer the same |
|---|---|---|---|---|---|---|---|
| animated_loop | A breathing circle and a pattern that never stops, over a gradient. | 6 of 8 | 0 of 2 sizes | 0 | a piece kept to a shape (its width to its height); a piece that fills the height; a Animation | 8, 0 | 0 of 2 |
| dark_light | A page of my notebook in light and in dark. | 2 of 5 | 0 of 2 sizes | 0 | a piece laid over another's own box; a see-through colour, fill; a piece that fills the height; 1 more | 5, 1 | 2 of 2 |
| edge_to_edge | A mountain range that runs to the very edge of the widget. | 2 of 5 | 0 of 3 sizes | 0 | contentMarginsDisabled; a colour that fades (linearGradient), fill; a see-through colour, fill; 1 more | 5, 1 | 3 of 3 |
| four_designs | The same three numbers from a bike tour, a different design in every size. | 16 of 26 | 4 of 4 sizes | 4 | nothing at this moment | 32, 4 | 0 of 4 |
| lock_screen_set | Trail kilometres for the Lock Screen, in all three shapes. | 6 of 10 | 2 of 3 sizes | 2 | what a gauge shows inside | 10, 0 | 0 of 3 |
| percent_layout | A luggage weight scale drawn in real points. | 1 of 10 | 0 of 3 sizes | 0 | a see-through colour, fill | 10, 8 | 3 of 3 |
| pixel_art | A pixel mushroom that changes hat with the weekday. | 1 of 4 | 2 of 2 sizes | 0 | nothing at this moment | 4, 3 | 2 of 2 |
| size_table | A photo-of-the-day caption laid out from a table of sizes. | 4 of 5 | 3 of 3 sizes | 3 | nothing at this moment | 5, 0 | 3 of 3 |
| themes_object | A reading widget that can wear any of four themes. | 6 of 10 | 0 of 3 sizes | 0 | a see-through colour, fill | 10, 0 | 3 of 3 |
| tinted_care | A vinyl record on the turntable, drawn to look right on a Tinted Home Screen. | 6 of 11 | 0 of 2 sizes | 0 | a piece shown only in a tinted Home Screen | 11, 4 | 2 of 2 |

</div>


## Written the way an AI or a beginner writes (10)


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: Written the way an AI or a beginner writes (10), scrolls sideways" data-n="5" style="--tw:1617px" markdown="1">

| script | what it draws | safe by reading | copied: same or close | copy holds later | lost in a copy | places, and how many draw more than once | Python layer the same |
|---|---|---|---|---|---|---|---|
| bento | Bento - a grid of tiny tiles about the house. | 1 of 18 | 0 of 2 sizes | 0 | a gauge's own tint; a piece that fills the height | 14, 7 | 2 of 2 |
| calendar_agenda | Agenda - upcoming events with a colored timeline. | 6 of 14 | 2 of 2 sizes | 0 | nothing at this moment | 11, 7 | 2 of 2 |
| first_try | my first widget, says hello and the time | 2 of 5 | 1 of 1 sizes | 0 | nothing at this moment | 4, 0 | 1 of 1 |
| kitchen_languages | Kettle and kitchen log, written with string templates for everything. | 1 of 7 | 2 of 2 sizes | 1 | nothing at this moment | 7, 5 | 2 of 2 |
| music_player | Now Practising - a player-style card for a practice track. | 12 of 22 | 0 of 2 sizes | 0 | a shadow in a colour of its own; a see-through colour, a colour; a colour that fades (linearGradient), fill; 1 more | 27, 1 | 2 of 2 |
| random_fact | a random star fact every time it updates | 2 of 3 | 2 of 2 sizes | 0 | nothing at this moment | 3, 0 | 2 of 2 |
| shopping_messy | shopping | 2 of 24 | 2 of 2 sizes | 0 | nothing at this moment | 11, 0 | 2 of 2 |
| space_launch_card | Next Launch - a cinematic countdown card for an imaginary rocket. | 11 of 24 | 0 of 2 sizes | 0 | a see-through colour, a background; a piece laid over another's own box; a see-through colour, a colour; 1 more | 30, 1 | 2 of 2 |
| study_dashboard | Study Dashboard - a beautiful, modern overview of your week. | 7 of 25 | 0 of 3 sizes | 0 | a see-through colour, a background; a shadow in a colour of its own; a see-through colour, fill | 57, 25 | 3 of 3 |
| weather_class | Weather widget with a clean architecture. | 0 of 0 | 0 of 2 sizes | 0 | a symbol's own colouring | 8, 0 | 2 of 2 |

</div>


## Draws nothing (14)


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: Draws nothing (14), scrolls sideways" style="--tw:1059px" markdown="1">

| script | what it is | run on this Mac | what the person gets |
|---|---|---|---|
| capitals_quiz | A quiz about capital cities that asks and counts. | read only | asks a question: can't run in a widget; a Page can ask |
| convert_units | A unit converter for the command line. | SystemExit: 2 | nothing to open; choose what it prints |
| csv_summary | Turn a rainfall CSV into a monthly summary file. | ran: 4 lines printed, saves .csv | nothing to open; choose the file, or what it prints |
| json_tidy | Tidy a JSON file: sorted keys, no empty values, dates cut short. | ran: 16 lines printed, saves .json | nothing to open; choose the file, or what it prints |
| log_report | Read a log with regular expressions and report the slow and failed lines. | ran: 6 lines printed | nothing to open; choose what it prints |
| maze | Make a maze and the way through it, drawn with characters. | ran: 14 lines printed | nothing to open; choose what it prints |
| passwords | Make pass phrases that are easy to type. | ran: 5 lines printed | nothing to open; choose what it prints |
| pond_simulation | Frogs and flies in a pond, printed a week at a time. | ran: 17 lines printed | nothing to open; choose what it prints |
| rename_photos | Give a folder of photos tidy names by date. | ran: 4 lines printed, saves .jpg, .txt | nothing to open; choose the file, or what it prints |
| shapes_library | Classes for flat shapes, to be imported by other files. | ran: 0 lines printed | nothing to open; choose a value |
| sorting_demo | Watch a bubble sort and an insertion sort, step by step. | ran: 14 lines printed | nothing to open; choose what it prints |
| test_roman | Roman numerals, with their tests in the same file. | ran: 0 lines printed | nothing to open; choose what it prints |
| text_turtle | A turtle that draws a spiral with letters on a grid. | ran: 11 lines printed | nothing to open; choose what it prints |
| word_count | The most used words in a text. | ran: 7 lines printed | nothing to open; choose what it prints |

</div>


## Pictures and other kinds (12)


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: Pictures and other kinds (12), scrolls sideways" style="--tw:973px" markdown="1">

| script | what it is | run on this Mac | what the person gets |
|---|---|---|---|
| badge_svg | A round badge for a walking club, written as SVG by hand. | ran: 0 lines printed, saves .svg | one layer: the finished picture |
| ball_gif | A bouncing ball as an animated GIF. | read only | one layer: the finished picture |
| heatmap_numpy | Two waves crossing, as a heatmap made with numpy. | read only | one layer: the finished picture |
| lamp_control | A switch in Control Center for the desk lamp. | ran: 0 lines printed | a Control, not a widget |
| line_matplotlib | River height over ten days, as a matplotlib line chart. | read only | one layer: the finished picture |
| notes_server | A small web server that keeps notes in memory. | read only | never ends: can't run in a widget |
| oven_live | A Live Activity that follows the bread in the oven. | read only | a Live Activity, not a widget |
| paint_window | A window to paint in with the mouse, made with tkinter. | read only | never ends: can't run in a widget |
| poster_pillow | A poster for a village walk, drawn with Pillow. | read only | one layer: the finished picture |
| reading_page | A full-screen reading list with a button on every book. | ran: 0 lines printed | a Page, not a widget |
| terminal_clock | A clock in the terminal that never stops. | read only | never ends: can't run in a widget |
| water_reminder | Sends a notification for each plant that is thirsty today. | read only | sends a notification: can't be drawn |

</div>
{% endraw %}

</div>
