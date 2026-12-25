---
layout: "default"
title: "Pages and Python screens, tried again"
section: "documents"
description: "Ines, 24 December 2026. I drew none of this. &quot;M&quot; is the mockup, &quot;P&quot; a Pages picture, &quot;Py&quot; a picture in python-pieces/screens."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/tried-again.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/pages-screens/tried-again.md</code></span></div><h1>Pages and Python screens, tried again</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines, 24 December 2026. I drew none of this. "M" is the mockup, "P" a Pages picture, "Py" a picture in python-pieces/screens.

**Could someone make a Page without help? A simple one, yes.** I made a Page for books I lend: fields, a button, a list, a test, a change mid-test, real use, leave, open again. Nobody had to tell me anything, and my words stayed. **The Page I really wanted, no.** I wanted "Dune, lent to Sam" and could only keep "Dune" (1).

## Wrong, most serious first

The steps' README already asks for 2, 3 and 4. The pictures haven't followed.

1. **M: a button puts only one text field in a list.** The second field's words stay behind, and nothing says so. Nor can a button count up. Step 7 plans both. The mockup and P13 don't show them.
2. **P35: Load It drops what you typed in that window,** and the screen doesn't say so. It breaks rule 5 in [`states.md`](states.html): "Nothing is dropped without a question".
3. **P17: Close Without Them loses more than "the new entries".** Ticks, picks and removed rows go back too. P34 has the right words: "What changed since 9:32 AM would be lost."
4. **P30: "The last 100 in the list", under "newest first".** I couldn't tell which end goes. Step 3 says PyWidget can't know which is newest.
5. **Py 09, 1 of 3: I couldn't tell what had happened.** "Put back on 6 pieces. Keep. Choose another." Another what? The usual size begins "You edited habits.py". The largest text drops that and folds the widget away.
6. **Py 14, largest text** drops "This changes rain.py. Undo puts it back as it was", and what the AI says it changed.
7. **Py 02, 03, 04 and 09, largest text:** Test, Undo, Redo and Add are gone. It is Odalys's 10 again, mended for Pages only.
8. **P30: "It fits again" at 242 of 256 KB.** The warning starts at 80 percent, about 205, so it comes straight back.
9. **P32 and 33: "undo this for one day" doesn't say where.** It is in the title's menu. In M it is gone once you leave the Page.
10. **M: "Puts in" changed by itself,** from "Which book?" to "Who has it?", when I set On a tap to Your Python and back.
11. **M: Start Again did nothing I could see** on my list Page. Lists are always kept. The question says so, but the Page has no quick way to empty one.
12. **M, iPad:** the message about a new list covers Undo and Add.
13. **P32:** Start Again looks the same as Cancel. P17 and P34 make the losing button red.
14. **M, slips.** The layer says "Title: 0 minutes", the Page 100. In Edit, the first piece's outline is cut at the top.

## Taste

- P30: "The words typed; for a day, the screen and place too" took me two readings.
- Py 02: two arrows on one row. Which one opens it?
- P36: the keyboard has no delete key.

## What held

- **Odalys's items I saw mended:** 6 to 8, 10 to 13, 15 to 19, 21 to 25, 30, 34, 37, 40 and 41. 2 and 3 are, but for 3, 4 and 8 above. For 1, 5, 9, 14, 29 and 39 I rely on the mockup's own check. I ran it: 565 checks, no faults.
- **`try/README.md` is true** where I tried it. "Where it differs" should add 1 and 9, and "Only Odalys has tried it" is now old.
- Undo brought back a deleted list with its rows. Dark, right to left, iPad, and a small iPhone with very large text cut off no words I met.
- P31, P34 and P36 are clear at first sight, light and dark. So are Py 13 to 15 at the usual size.

## What I didn't check

No phone, finger, VoiceOver, Safari or real Arabic. A script played my taps in Chromium, and I judged from its pictures. Split screen and the next day I saw only through the check. I looked at 17 of the 36 Pages pictures: 30 to 36 and ten earlier ones. Of the dark Python pictures I saw three. I didn't settle Odalys's 4, 20, 26 to 28, 31 to 33, 35, 36 or 38.
{% endraw %}

</div>
