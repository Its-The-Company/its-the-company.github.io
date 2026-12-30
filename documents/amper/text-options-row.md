---
layout: "default"
title: "A Text&#x27;s options in three rows, so its Words stay in sight"
section: "documents"
description: "Maren, 27 December 2026, T-14091. It changes how an open Text&#x27;s options are arranged in the Builder. No option is taken away."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/text-options-row.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 70 · Wed Dec 30</span><span><code>pywidget/docs/design/builder-page/text-options-row.md</code></span></div><h1>A Text's options in three rows, so its Words stay in sight</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 27 December 2026, T-14091. It changes how an open Text's options are arranged in the Builder. No option is taken
away.

**Where it stands, 29 December (Idris, T-14261).** Built. Seen in the Simulator on an iPhone 18 Pro at the usual text size,
at xxxLarge, and at the smallest and the largest accessibility size. The iPhone SE below is by sums, not yet on an iPhone SE. At the accessibility sizes the pictures showed
three faults, since mended and seen mended: the … was wider than its tile, the Color menu cut "From the theme", and Data broke inside its word. The mend: tiles as wide as their sign with 8
between them, the alignment on a line of its own, a second line in the Color menu, and Data under the Words. A picture at
the usual text size showed one more: the "!" on the Color menu lay over that menu's arrow. The mark is now above the arrow
there, and past the menu's end at the accessibility sizes; on the typeface menu it is beside the arrow. Five screen tests
measure that the arrows are whole. All five have passed, the one at the largest accessibility size on 29 December.

At the smallest accessibility size a picture showed a fourth fault: "Chalkduster" broke over two lines and ended 2 points
above Bold, and its "!" lay on the Unit field's border. Mended, and seen mended at the smallest and the largest
accessibility size: the typeface's name keeps one line, 8 points or more are clear above Bold, and the "!" is clear of what
is above it and of the card's border, by 12.6 points at the largest size. Three of the five tests measure that, one of them
on a Text, where the card's top border is above it. The one at the largest size once measured the "!" to the settings' own
edge, 12 points inside the card, and called it too close; it measures to the border now, and has passed so.

**On an iPhone SE, the smallest iPhone Amper supports, Words shows without a scroll.** The whole Words box and its Data
button are on the screen when a Text opens: at the usual text size, and up to xxxLarge when the Text has no position line
("24 points down") under its name. That is by sums, not yet on an iPhone SE. Where it stops being true is under "Where it
doesn't hold".

**"Today" on this page, and "Now" in the pictures, mean the Builder as T-12386 built it,** on main since
27 December. Before it, a Text opened with Words first and its options after. T-12386 puts the options first, as Jeremy ruled, and that is what pushed
Words off the screen.



Dark: 1-before-after-dark.png.

## The choice

Six rows above Words become three. The outline, the curve and the fade each have a row of their own today. They move into
two small menus on rows that are already there.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The choice, scrolls sideways" data-n="1" style="--tw:692px" markdown="1">

| Row | Today (T-12386) | New |
|---|---|---|
| 1 | Typeface, size | Typeface, size |
| 2 | Bold, Italic, Strikethrough, alignment | Bold, Italic, Strikethrough, **…**, alignment |
| 3 | Outline the letters | in the **…** menu |
| 4 | Straight (the curve) | in the **…** menu |
| 5 | Color: its name, the color well, where the color is from | Color: its name, a small menu that says where the color is from, the color well |
| 6 | One color (the fade) | in the Color menu |
| then | Words, Data | Words, Data, then any note about this text |
| then | Follows Data, Let people change it in Setup, Advanced options | the same |

</div>


The options stay directly under the Text's name with Words after them, as Jeremy asked (#503) and as T-12386 builds it.
Dropdowns are what he asked for too.

Evan chose option A on #664, as drawn in [builder-one-page](builder-one-page-readme.html), picture `2-layer`. (His words "one row" there are
about the Follow Data row, not these options.) Its picture of a layer's options has the same "…" button after
Strikethrough, holding the outline and the curve, and one Color row. This page gives them their words, states and
measures. Three things here differ from that picture:

- **The fade** is in the small menu beside the color well. The picture has it inside a color panel that the well opens,
  with the theme's colors and See-Through (number 20). **That panel is the ruled place for the fade.** The Color menu is
  only for the time before it, if this design is built first. Once the panel exists, the fade goes in it as drawn, and the
  menu goes. The Color row stays one row of the same height either way, so Words stays where it is.
- **The curve's three choices** are listed in the "…" menu, not behind a "Curve" line. It saves a tap.
- **Words** come after the options, as Jeremy ruled. The picture draws them first.

## The measures

Points from the top of the screen. On the iPhone SE (375 by 667) the list ends at 667. On an iPhone 18 Pro (402 by 874) the
tab bar covers it from 840. The widget preview above the list is the one for a Small widget.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The measures, scrolls sideways" data-n="2" style="--tw:813px" markdown="1">

| Arrangement | Rows above Words | Words box | Data button | All in sight |
|---|---|---|---|---|
| Today, iPhone SE | 6 | 782 to 812 | 775 to 833 | no, 166 points too low |
| Today, iPhone 18 Pro | 6 | 824 to 854 | 817 to 875 | no, 35 points too low |
| A. One row of three menus | 4 | 674 to 704 | 667 to 711 | no |
| B. Everything in one strip | 3 | 622 to 652 | 615 to 659 | only while the text is straight |
| C. One closed group | 4 | 674 to 704 | 667 to 711 | no |
| D. Words first, options after | 0 | 462 to 492 | 455 to 499 | yes |
| **E. Two small menus (chosen)**, iPhone SE | 3 | 622 to 652 | 615 to 659 | **yes, 8 points spare** |
| **E. Two small menus (chosen)**, iPhone 18 Pro | 3 | 664 to 694 | 657 to 701 | **yes, 139 points spare** |

</div>


Why the others lost:

- **A, one row of menus for the outline, the curve and the fade** (the idea on the board). It saves two rows, and three
  are needed. The three menus also need 316 of the 319 points across, so one longer word breaks the row.
- **B, one strip with the color well and all three menus.** It fits at 302 of 319 points while the text is straight. With
  "Around a circle" it needs 349, so the row breaks for the people who use it.
- **C, one closed group called "Outline, curve and fade".** Words is still off the screen, and each option is one tap
  further away with nothing on show to say it is on.
- **D, Words first.** It has the most room, and it is what the picture on #664 draws. But it moves the options away from the
  name, where Jeremy asked for them, and leaves the last of six rows off the screen instead. If the order is changed one day,
  the two menus work the same way.

How sure this is: the rows are drawn by draw.py from the app's own sizes. Its drawing of today's
screen matches T-12386's picture of the iPhone 18 Pro within 1.5 points. The numbers are in
measures.json, and `python3 -B draw.py --check` measures them again. On the iPhone 18 Pro
in the Simulator, from the list's top to the end of Words and Data is 301.7 points of the 308 an SE would have, so 6 to
spare by that sum, not 8. No iPhone SE has been looked at.

## The two menus



Dark: 2-menus-dark.png.

**A name that ends in "…" opens a sheet with the same controls it has today.** The sheet is half height, so the widget
stays in view and changes as the person works. It has a title and a Done button.

**The … menu**, after Strikethrough:

- Outline the letters…
- a line, then the heading "Curve"
- Straight
- Around a circle…
- Bent…

The one in use has a checkmark. Tapping the checked one opens its sheet again, so it is also the way back to its settings.

**The Color menu** is the small word beside "Color" that says where the color comes from:

- One color
- Fades down…
- Fades across…
- a line, then "Use the theme's color", only when the Text has a color of its own

The color well at the end of the row still opens the color picker in one tap.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The two menus, scrolls sideways" style="--tw:540px" markdown="1">

| Sheet | Holds, as today |
|---|---|
| Outline | Letter outline (its color), Line width, Fill the letters, Remove |
| Curve, for "Around a circle" | Letter tops, Starts at, Center the words, and the line on the circle's size |
| Curve, for "Bent" | Bend, and the line that explains it |
| Fade | Fades to, Add a middle color, Through, Remove the middle color |

</div>


Remove also closes the Outline sheet, as there is nothing left to set in it. Choosing "Outline the letters…" adds the outline
in the text's own color, as today, and opens its sheet. "Straight" and "One color" have no sheet: they act at once.

## The exact words

New words only. Everything inside a sheet, and every note but the two at the end of this table, keeps the words it has
today.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The exact words, scrolls sideways" style="--tw:640px" markdown="1">

| Where | Words |
|---|---|
| Button after Strikethrough, drawn | … |
| The same button, spoken | More letter options |
| Its spoken value | "Outlined", "Bent", "Around a circle", "Outlined, bent", "Outlined, around a circle"; none when nothing is on |
| Added to that value when the letters can't be drawn that way | has a note under Words; for a Value, which has no Words, has a note below |
| Added to the Color menu's value when a fade can't show, or when a color or a fade is on outlined letters that aren't filled | the same two |
| The typeface menu's value when the typeface is missing, alone, as its label names the typeface | Has a note under Words; for a Value, Has a note below |
| Its menu | Outline the letters… / Curve / Straight / Around a circle… / Bent… |
| The Color menu, drawn | From the theme / Its own / Fades down / Fades across; an eye and "Hard to read" in their place while the colors are |
| The Color menu, spoken | "Color", then one of the first four; then "Hard to read" while the colors are |
| Its menu | One color / Fades down… / Fades across… / Use the theme's color |
| Sheet titles | Outline / Curve / Fade |
| Sheet button | Done |
| Note under Words, outlined letters that aren't filled with a color of their own (T-14264) | These letters aren’t filled, so their color doesn’t show. |
| The same note when they have a fade (T-14264) | These letters aren’t filled, so their fade doesn’t show. |
| The button under either | Fill the letters |

</div>


## Each state

**Options that are on are still seen.** The … button gets the ring that Bold has when it is on, and the Color menu says
"Fades down" or "Fades across". Row heights don't change, so Words doesn't move.



Dark: 3-when-on-dark.png.

**Notes and warnings.** They sit in one place, directly under Words, with the words and buttons they have today: a typeface
that is missing, letters that had to stay ordinary, a live time that can't be outlined, curved or faded, and colors that are
hard to read. T-14264 adds one with new words, for a color or a fade on outlined letters that aren't filled. It says nothing
about a color that the outline has too in light and in dark, as a new outline does, because that color is seen; a fade keeps
its note, and so does a color that follows data. Under the options, any one of them would push Words off the screen. The control each is about carries a
mark:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Each state, scrolls sideways" style="--tw:640px" markdown="1">

| Note | Mark |
|---|---|
| The typeface is missing | "!" at the corner of the typeface menu, beside its arrow (not in the pictures) |
| The letters stay ordinary | "!" at the corner of the … button |
| The colors are hard to read | an eye and "Hard to read" in the Color menu |
| A live time or value can't be outlined, curved or faded | "!" on the … button if an outline or curve is set, and at the corner of the Color menu, above its arrow, if a fade is set (not in the pictures); the reason is also in the menu |
| Outlined letters aren't filled, so their color or fade doesn't show (T-14264) | "!" at the corner of the Color menu, above its arrow (not in the pictures) |

</div>


On the iPhone 18 Pro the mark and the note are both in view. On the iPhone SE the mark is in view, and the note with its
buttons ("Use a Clearer Shade", "Keep Mine") is a short scroll below Words. T-12607's line on the board says that
"warnings and errors always stay in view". I read it as "never folded away behind the ?", and no note here is folded.
If it means the whole sentence with no scroll, the SE can't hold both that and Words.

For a live time, the menu items that can't be used are gray and the menu says why: "A live time can’t be outlined or
curved." or "A live time can’t fade. iOS would stop it."



Dark: 4-notes-dark.png.

**Long words.** The box starts at the same place and grows downward, to four lines at most, as today. On the SE the
first two lines are in view, with the Data button beside them. **Long names** (American Typewriter, with Subheadline) stay
on one line and end in "…". A row never takes a second line at the ordinary text sizes.

**Keyboard up.** The widget preview folds to one line and the list scrolls by itself, as today, and stops with the Words box and Data above the keyboard. On
the SE the box is at 362 to 392 and the keyboard starts at about 407.



Dark: 5-long-words-and-keyboard-dark.png.

**Larger text.** iPhone SE, at the three ordinary sizes above the standard one:


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Each state, scrolls sideways" data-n="3" style="--tw:345px" markdown="1">

| Text size | Words box | Data ends | Spare |
|---|---|---|---|
| xLarge | 623 to 655 | 661 | 6 points |
| xxLarge | 624 to 658 | 663 | 4 points |
| xxxLarge | 624.5 to 661.5 | 665 | 2 points |

</div>


These are the drawing's. Built, xxxLarge took all 308 of the SE's points on an iPhone 18 Pro in the Simulator, so by that
sum nothing is spare.

These are for a Text with no position line under its name. A long name stays on one line and ends in "…", so it changes
nothing here.

At the accessibility sizes the rows stack, the sheets open at full height, and Words needs a scroll. The typeface and the
size share a line only where the typeface's whole name fits beside the size. Otherwise each has a line of its own, and a name
too long even for that ends in "…".



Dark: 6-larger-text-dark.png.

**Light and dark.** The lowest contrast of anything new is 4.92 to 1 in light and 4.66 in dark, against the 4.5 we ask for.
The words on the Data button were below it, at 4.15 in light and 4.19 in dark. Data and "Use ordinary letters" now have the
accent on the theme's soft accent, 4.92 at the lowest by the palette's values.

**Tap sizes.** Every control is at least 44 points high and 44 wide.

## VoiceOver

In this order: the Text's name, Typeface, Size, Bold, Italic, Strikethrough, More letter options, Alignment, Color (the
well), the Color menu, Words, Data, any note, then Follows Data and the rest as today.

- More letter options and the Color menu are pop-up buttons, each with its value as in the table above.
- In the menus, the choice in use is read as selected.
- A sheet opens on its title. When it closes, VoiceOver returns to the button that opened it.
- Marks are never only drawn: "Hard to read" and "has a note under Words" are spoken with the control.

## What it costs in taps

Every option's name is found within one tap, and its settings are in its sheet. Some things take more taps than today:


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: What it costs in taps, scrolls sideways" data-n="2 3" style="--tw:424px" markdown="1">

| To do this | Today | New |
|---|---|---|
| Outline the letters | 1 | 2 |
| Change the outline's color, just after adding it | 2 | 3 |
| Change the outline's color later | 1 | 3 |
| Remove the outline | 1 | 3 |
| Bend the words | 2 | 2 |
| Change a bend already set | 0 | 2 |
| Make the color fade | 2 | 2 |
| Pick the fade's second color | 3 | 3 |
| Change the fade's second color later | 1 | 3 |
| Go back to one color | 2 | 2 |
| Use the theme's color | 1 | 2 |

</div>


A sheet also takes one tap, or a swipe down, to close. In return, on the SE nothing here needs a scroll first; today, Color
and the fade do. And changing the words, which people do most in a Text, needs no scroll, but for the cases below.

## Where it doesn't hold

"Words shows without a scroll" is for a Small or Medium widget on an iPhone SE or larger, up to the largest ordinary text
size. Words still needs a scroll:

- when the Builder shows the Large widget size on an iPhone SE, as the preview alone is 354 points tall;
- with Display Zoom set to Larger Text on an iPhone SE, which leaves 320 by 568 points;
- at the accessibility text sizes;
- from xLarge up on an iPhone SE, when the Text has a position line under its name, as a Text just added has ("24 points
  down"): by the sums Data then ends 2 points past the screen at xLarge and 15 at xxxLarge (Idris, 27 December: it stays so);
- when the Text is in a component linked to its original, as that section comes first.

## For the engineer

**When.** After T-12386 is on main, as this starts from its order. The outline, the curve and the fade are also in
T-13894's set 1, so build the two menus once, there or here, not twice. One rule for the fade: if the color
panel (number 20) is built in the same change or is already there, the fade goes in the panel and the Color menu isn't
built.

**Files**, in `pywidget/ios/App/Builder/`:


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: For the engineer, scrolls sideways" style="--tw:533px" markdown="1">

| File | What moves |
|---|---|
| `BuilderStylePanel.swift` | `textSection`: the … button joins the Bold row, before the alignment. The outline and curve section is no longer drawn in the list. |
| `BuilderLetterSection.swift` | Its controls go into the Outline and Curve sheets, unchanged. Its notes go under Words. |
| `BuilderLetterLookRows.swift` | `BuilderLetterFadeRow` becomes the Color menu's items and the Fade sheet. |
| `BuilderLayerRow.swift` | The text's `.colour` control draws the new Color row. `BuilderWordsField` is followed by the notes, with `BuilderContrastHint` in them. `BuilderPaintRow` stays as it is for backgrounds. |
| `BuilderLayerDataFiles.swift` | The Data button is 58 points tall, as its 44 is inside the button's own margins. Put the 44 outside, so it is 44 tall. |

</div>


- Four 44-point targets side by side: Bold, Italic, Strikethrough and …, tiles drawn 40 wide with 8 between.
- Make the menu items buttons with a checkmark, not a Picker: a Picker does nothing when the checked item is tapped again.
  Keep the order fixed, so the menu reads the same when it opens upward.
- The sheets are at medium height with the widget behind them still lit and usable, and at full height at the
  accessibility sizes.
- Keep the controls' identifiers (`builder.letters.…`, `builder.contrast…`). As built, four are gone with the rows they named:
  `builder.letters`, `builder.letters.curve`, `builder.style.letterFade` and `builder.letterFade`. New ones:
  `builder.letters.more`, `builder.style.colorMenu`, `builder.sheet.outline`, `builder.sheet.curve`, `builder.sheet.fade`.
- A Value uses the same sections, so it gets the same rows.

**The test that is red today**, on T-12386's code (on main since 27 December). In
`BuilderRowSettingsUITests`, on an iPhone SE with a Small widget: add a Text and open it. First check that the
screen is at rest: no keyboard is up, and `builder.style.typeface` starts within 60 points under the Text's name, so the
list hasn't scrolled by itself. Then, with no swipe, `builder.text.content` and `builder.text.addData` must both end at or
above the end of the list that can be seen. By the measures above, both are off the screen on T-12386's code.

Four more:

1. The same, with an outline and a bend on.
2. The same, at xxxLarge. Built, it has nothing spare, so it is the first to fail.
3. From the two menus, every control that T-12386's Text has can be reached, by its identifier.
4. `testANewTextOpensOnItsOptionsThenItsWordsWithItsGroupsClosed` still passes, and `BuilderContrastUITests` finds its note
   under Words.

## Approval

Not needed, in my reading. It uses the approved look (`creative/approved.md`, "Approved", item 10) and the approved name
(item 12): the same colors, type, buttons and system menus. The <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span> on #503 and #664 already cover the direction, and
the parts of #664's picture used here (20 and 21) have filled numbers, so they need no drawing for the Investors first. The
three differences above should be named in the next report to them.
{% endraw %}

</div>
