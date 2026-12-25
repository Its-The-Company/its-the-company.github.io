---
layout: "default"
title: "Tried as a person would"
section: "documents"
description: "&quot;Steer&quot;, &quot;How it mixes with what is behind&quot;, &quot;&#123;&#125; is the value&quot;, &quot;Laid over everything&quot;, &quot;Path the words follow&quot;, &quot;Angular&quot;."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/tried.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/free-look/tried.md</code></span></div><h1>Tried as a person would</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 2026-12-24, 11:10 AM to 11:35 PM ET. I built none of this mockup. I used it in Chromium from its file: a phone at 390 x 844 with touch, light and dark, and a Mac at 1180 x 820, light only. I read no code and no README first. Engine and look files were still being changed while I tried it.

## What works

- **a. My own Tide (phone).** Big number red and in a serif, dots on the background, all from the plain start. The widget stays in sight while the settings scroll under it. A warning about hard-to-read words tells you and refuses nothing. I opened the spacing control but did not move it, and did not try a new corner.
- **b. Warmer and calmer (Mac).** Two dials, not one move. The list names all 21 things they changed, each with a switch. The big number went back to its exact old size, weight and color, and the rest stayed.
- **c. Home Screen (Mac).** A made-up screen matched well, and so did a PNG of my own; both gave good colors. The matched color is there to change afterward, but I did not change it.
- **d. Keep, then Walk (both).** The yellow look still feels like the same look: ground, numbers, ring and button all follow. A plain list says what had no place on Walk. The dotted one follows too.
- **e. The four questions.** Each answer changes the picture beside it and says its cost in a line. Q2 and Q3 are clear enough to choose from. Q1 is clear on a Mac and hard on a phone (fault 4). Q4 needs one more line (fault 8).
- **g. Words and a shape of my own (phone, dark).** Added, moved the words, two steps back took off the shape and then the move, one step forward put the move back. After a reload the words were where I left them.
- **Checks.** No sideways overflow at 320, 390, 768 or 1180. "A drawing, not the app" is always in the top bar. With the Change sections open, and on Steer, Home Screen, Keep and Questions, no control under 44 px, no text of the frame under 4.5 to 1 (320 and 768 light, 390 dark) and no missing label. Tab goes in reading order with a clear ring for the first 16 stops. Start Over asks first. No ready-made look is offered as a choice; the examples say the app would ship none.

## Faults, worst first

1. **An example can open with parts missing.** Mac: match Tide, Keep it, put it on Walk; in Questions pick "No: make it fully blank" and "Start my widget this way"; open Engine room on Walk from Made with it. The dial face, brass plates and map rim are gone: a loose needle on a green plate. The example's own small picture is complete. A reload does not mend it. In a fresh browser the same example opens whole, also after "fully blank" alone, so something earlier in that list causes it; I did not find which. Expected: the look as pictured. Likely app.js or render.js.
   Mended: an opened look lost the layers it adds (in model.js, Idris). Your steps now open Engine room whole on Walk, also after a reload, and Back brings your own look back.
2. **"Words" adds nothing you can see.** Change, Add a layer, Words. An empty box lands across the big number and the chart. No words, no cursor. You must find the section Words, then "Your own words ({} is the value)". Expected: sample words in place and the typing box open. Likely app.js.
   Mended: "Your words" lands in the emptiest place, and the typing box is open with the words selected.
3. **Choosing a part cuts off its neighbors.** Tap 4:12 PM on the plain Tide: the bottom of "Next high water" and the top of "in 2 hr 10 min" vanish inside the blue frame. Also on Torn ticket. It looks as if your change broke the widget, all the time you edit. Expected: a frame only. Likely render.js or app.css.
   Mended: choosing a part draws a thin line with small marks at the sides, and nothing beside it is covered.
4. **On a phone, Questions is about nine screens long (7,410 px).** In question 1 the widget has scrolled away when you reach the color picker, so you cannot see what your pick does. Expected: the picture stays in sight, as it does in Change. Likely questions.js.
   Mended: the picture stays in sight while you answer, and only the open question is long. The page starts at 2,000 px, and is 3,801 px with question 1 open (Idris).
5. **Made with it feels stuck.** On this very busy machine (load 90 to 100) the page took 9 s to show and an example 19 to 22 s to open, with nothing on screen saying so. The browser's own work was 0.9 s and 1.1 s, so a quiet machine should be far faster; I could not measure one. Other pages took 0.4 to 5 s here. Expected: draw what is in sight first, and stop drawing the rest once one is opened. Likely app.js.
   Mended: only pictures in or near sight are drawn, the page says "Drawing" and "Opening", and drawing stops once one is opened. On this busy machine the first picture took about 5 s and an example about 4 s to open; I had no quiet one.
6. **The questions do not say how to answer.** An answer is already chosen in each, though the page says nothing is decided, and nothing says where a choice should be sent. Expected: none chosen at first, or a line such as "Reply on #643 with the number and your answer". Likely questions.js.
   Mended: no answer is chosen at first, and a line above question 1 says "Tell us your answers on #643. This page sends nothing." (Idris).
7. **Tapping another part leaves you at the bottom.** Phone: scroll down in the number's settings, then tap the gray round the widget. The title changes far above; you see the end of the layer list. Expected: the new part's settings from the top. Likely app.js.
   Mended: another part's settings show from the top.
8. **"Paper" is never explained.** Question 4 rests on it, and its six pictures are tiny. Expected: "Paper, the look every new widget starts with", and larger pictures. Likely questions.js.
   Mended: question 4 says "Paper is the look every new widget starts with", and its pictures are larger. I have not looked at the larger pictures themselves (Idris).
9. **Undoing only the big number takes five switches**, scattered among 21 (color, thickness, and a size each for S, M and L). "Leave a layer alone" does it in one tap, but sits closed above, and its name does not say it works afterward. Expected: one switch per part. Likely steer.js.
   Mended: the list goes part by part ("Main number: 5 changes"), one switch takes the whole part back in one step, and its single changes are under it. "Leave a layer alone" now says it works after a dial is moved, too (Idris).
10. **A look put on Walk can lose its marks.** The yellow look draws the route in gold on a pale map with a yellow road; the red one puts a blue arrow on a red button. Both are hard to see and no warning says so. Expected: the same warning words get. Likely model.js.
   Mended: a symbol, chart, ring, bar or route under 3 to 1 against what lies behind it is now named, as words are. The gold route says "Route is hard to see in light: 1.8 to 1", and a blue arrow on red says 1.4 to 1 (Maren, December 25).
11. **Back forgets on reload.** The look stays, but Back is gray. Expected: a word about it, or keep the steps. Likely app.js.
   Mended: the steps are kept, so Back and Again work after a reload.
12. **Small things.** "Main number: color" is listed twice, the same words for two changes. "Mark for now: both to both" is listed as a change. Two colors are both named "dusty mauve, darker". The black message at the bottom covers settings and stays after the step is taken back. The heading is a serif in light and not in dark.
   Mended, two of these: the message now sits in the top bar, covers no setting and goes when its step is taken back; the heading is the same serif in light and dark.
   Changed, not yet seen on the page: colors with the same words now end in lighter, middle, darker and so on, so no two should share a name. The doubled "Main number: color" did not come up in 63 matches and steers from a plain start, so its cause is still open, as is "both to both" (Idris).
   Mended, both of those: a change now says what is different in it ("Mark for now: color", with the two colors), and a color shift too small to see is no longer made or listed. "Main number: color" twice most likely came from two changes made by hand, one after the other: I got the same pair that way, and in 528 matches and steers no single move had it. Each now shows its own colors, so the two can be told apart (Idris).

## Words I stopped at

"Steer", "How it mixes with what is behind", "{} is the value", "Laid over everything", "Path the words follow", "Angular".

Changed: "Angular" is now "Around a point". Then the other five (Idris): Steer now says "To steer is to change many parts at once, with one dial"; "Blend", "Your own words", "Color or pattern on top" and "Curved line of words" are the new names, each with a line under it, when opened, that says what it does. The line about {} shows only on a time or a number, the only places it works.

## What I expected and did not find

- One place to change the typeface of the whole widget; I found it only part by part, or through a Home Screen match.
  Mended: "Typeface of every part" on the whole widget changes them all in one step, with a switch to undo each part.
- A way to see the widget larger on a Home Screen drawn as an iPad; its words are too small to judge there.

## Not tried

- Job f in full: I opened three examples and changed the background of one (Engine room, which worked). Torn ticket and One number I only opened.
- A real phone, Safari, VoiceOver itself, the pages on a Mac in dark, Tinted, Clear, <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">Shelf</span>, and pasting a look as text.
- Console: the only errors were three look files not yet written when I first loaded it (05, 26 and 29). Text over pictures and the controls inside Made with it were not measured.
{% endraw %}

</div>
