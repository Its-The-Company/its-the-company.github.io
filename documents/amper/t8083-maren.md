---
layout: "default"
title: "T-8083 design read: the traceback card"
section: "documents"
description: "Verdict: nearly. It says the right thing first and it can be read. Three things must be mended: 1, 2 and 3."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/t8083-maren.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/reviews/t8083-maren.md</code></span></div><h1>T-8083 design read: the traceback card</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-25, left over from T-0389. Read: `pywidget/docs/screenshots/t0389/traceback-card-light.png` and `-dark.png`
(iPhone 17e, 1170 x 2532, made 2026-12-06), the IDE spec s3 "Traceback card" row, and `TracebackCard.swift` as it is on
2026-12-25. Sizes and colours were sampled from the two files by script (3 px = 1 pt), and contrast is WCAG 2. The
pictures are older than the Packages line (T-7539), and hold no folded library row, so I read those two in the code only.

**Verdict: nearly.** It says the right thing first and it can be read. Three things must be mended: 1, 2 and 3.

**Right as built.** Innermost first, with "Start here" on the first row. Python's own error words, unchanged. Raw and
Close sit clear of the console's hide button (T-0389's last mend). Contrast holds in both: red on the card 5.6:1 light and
5.6:1 dark, grey 7.0:1 and 7.2:1, the output under it 16.7:1 and 17.4:1.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" data-n="1" style="--tw:1000px" markdown="1">

| # | Finding | Measured | <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">Ruling</span> |
|---|---|---|---|
| 1 | **The rows are too close to tap.** They are plain footnote buttons with no height of their own, so a finger can open the wrong line. | rows 19.7 pt apart; 44 pt is the rule | **Mend**: `minHeight: 44` and a full-width hit area on each row, as T-7588 did for Packages |
| 2 | **Raw and Close are small and close together.** | "Raw" letters end at 319 pt, the X starts at 330 pt: 11 pt | **Mend**: 44 x 44 pt each |
| 3 | **Two closers side by side.** The X closes the card, the chevron beside it hides the console, and nothing says which is which. | seen in both pictures | **Mend**: on the sheet, Hide sits in the sheet's header (console-sheet.md), so only the X is left on the card. Where the console is a panel, keep the reserve and give the X a gap of 8 pt or more |
| 4 | **The title, the rows and the buttons are one red**, so an error and a link look alike. | `#C8281D` light, `#FF6B5B` dark for all | Later: rows in `text.primary` with a chevron at the end; red stays the error's |
| 5 | **Type and message share one line** in subheadline. The spec has the type as the headline and the message under it. | one line, 13 to 245 pt | Later: two lines, as the spec |
| 6 | **"Start here" is plain grey text.** The spec has a tag and a tint of 8 % on the row. | caption, `#595959` light | Later, with 4: the tag and the tint |
| 7 | **The line of code isn't shown** in a frame's row, so the reader must open the file to see it. | from the pictures | Later: one line of code font under the row, cut at the end |
| 8 | **Copy, Share, and Go to line N are missing**; Go to line shows only when no frame is the user's. The folded library row can't be opened. | from the code | Copy: later, on the card. Go to line: not needed, the rows do it; the spec's row should say so. Share and the opening row: not needed for v1, since Raw shows every frame |

</div>


**Not judged.** The largest text sizes, VoiceOver on a phone, a long message (cut at two lines until Raw), a syntax error,
and the card inside the new sheet: no picture shows them. One frame of the card in the sheet at medium, and one at the
largest text size, would settle most of it.

All of it stays inside the approved look. Findings 1 to 3 fit one small step; 4 to 7 are a second one, with the Copy
button of 8. Neither is on the board yet from this read.

## The build's differences from the console sheet's page, 25 December, 6:11 PM

Read from the code only: no screen, no picture. The rulings, one by one, are in
[console-sheet.md](console-sheet.html). Three were new mends, and Idris put them in the code the same evening;
no test had run on them when I read them:

1. A widget the person stopped was spoken as Failed. It says Stopped.
2. A widget cut off at its time limit put a whole sentence in the header. It says "Took too long" and the line.
3. A Script's own view had no way to the Runs Log. Its More menu has it.

**For later, three things**: a Script's own view gets the same console and prompt as a widget's; the header names the file
that runs when it is another project's; the Runs Log says why a failing exit code failed.

**Still waiting**: the frames from the iPhone 17e and the iPhone SE, and with them the counts of code lines and whether the
two Stop buttons read as clutter.

## The first pictures, 26 December, 7:06 AM

Read: the 47 pictures of run 15 (`T-8083-idris/frames15/`, a Simulator 402 x 874 pt), each opened. The names below leave out
`t8083-`. Sizes are read off the pictures (2 px = 1 pt), to a point or two. I ran nothing: a cause marked "from the code" was
read, not tried.

**Verdict: not yet.** The order of things is right, but the `>>>` bar takes the room the sheet was made for. H1 must be mended
and the sheet's pictures taken again before this goes to main. The five Mediums should go with it.

### High

**H1. The `>>>` bar is about six times too tall.** `2-ran-medium`, `3-prompt-answers`, `4-large`, `5-more`,
`9-largest-text`, `12-stopped` (light and dark), `10-traceback-light`, `editor-after-a-run` (light and dark).

- The page says 48 pt. The box is about 292 pt at rest, 158 with the keyboard up, 264 at the largest text, 320 in the editor
  outside the Builder.
- So the sheet at medium is about 154 pt, not half: its header and two or three lines of output. The code keeps about 7 lines,
  and half the screen is an empty box.
- The sheet also jumps when a run ends, because the bar comes back: its top is at 531 pt in `11-running` and 377 in
  `12-stopped`. After the mend a smaller jump stays, about 32 pt by my sums. Look at it then.
- From the code: `PromptField` (`ReplBar.swift`) fixes its width only, and nothing limits its height, so it shares the room
  equally with the panel above it. A fixed vertical size on the field should do it.
- **Ask of the test**: the bar's height is near 48 pt at the default text size. The tests found the bar and passed it; none
  measured it.

### Medium

**M1. The "new output" dot shows before anything has run.** `1-before-a-run` (light and dark), `editor-before-a-run` (light and
dark), `run-402-default`, `lines-1-at-rest`. It looks the same as the true one in `8-put-away-new-output`, so it means nothing.
From the code: the launch line "Python 3.15.1 ready" sets it, and it stays when another console is shown. **Mend**: only the
output of a run or a typed line sets it, and it belongs to the console that has the output.

**M2. Two Stops at once are clutter.** `11-running` (light and dark): the same word, look and action twice, about 370 pt apart.
**Ruling**, by the page's own rule: the file bar keeps Stop, the header keeps Clear, and More loses its Clear row. The file bar
is in view at both heights. From the code, the file bar also shows Stop for a typed line, so nothing is left without one. But
it shows it at once, where the header waits half a second: give the file bar the same wait, or Run may blink at each short line.
Check any place that shows the header without a file bar before its Stop goes.

**M3. An Image's address error is under the wrong field.** `field-Image-description`: "Type a web address that starts with
https://." stands in red under the description "Harbour", with the address out of view. The description has only a placeholder,
so once it is filled nothing names it. **Mend**: the error under the address, and a heading for the description. I didn't check
whether this is older than the change.

**M4. The keyboard covers the naming rule.** `field-Connect-data-file-name`: the field and Make Data File are in view, but
"Lower-case letters, digits and _, starting with a letter" is behind the keys while the name is typed. **Mend**: the rule
between the field and the button.

**M5. The traceback card's small targets are still there.** `10-traceback-light`: Raw ends 10 pt before the X, and the lines
are 19 pt apart. These are mends 1 and 2 of my 25 December read above; from the code, neither the rows nor the two buttons has a
44 pt area yet. The third, two closers side by side, is settled by the sheet's header.

### Low

- **L1.** `12-stopped`: the detail is cut at "5.55 s · KeyboardInterrupt,…", which loses the line, the useful part. For Stopped,
  say "5.55 s · line 3". This changes the spec's s4 too.
- **L2.** The light sheet pictures: the grey stops 34 pt above the foot and a white strip shows. It should run to the edge.
- **L3.** The sheet's outline goes round all four sides and cuts the `>>>` bar off from it. Keep the top edge only.
- **L4.** `3-prompt-answers`, `4-large`, `5-more`: two grabbers that look alike, about 63 pt apart, do different things. No
  change asked; watch it on a phone.
- **L5.** `10-traceback-light`: the card's words start at 12 pt, the header's at 16. Use 16.
- **L6.** `editor-runs-log`, `6-runs-log`: a run with no file is "Console" in the log and "Run: Untitled" in the output. Use one
  name. The rows have a ground of their own in dark and none in light.
- **L7.** `9-largest-text`: the folded widget's row reads "wi…" and "S…" beside very large undo and redo arrows. For the board.
- **L8.** The same setting is "VoiceOver" on a Chart, "Read aloud" on a Shape, and unnamed on an Image. Use one name. For the
  board.

**Two questions.** Is a row of code keys meant to stand over the keyboard in `7-typing-in-the-code` and
`lines-2-with-the-keyboard`? None shows. In `field-Text-words-growing` Undo is grey and Done has no dot after typing: is the
edit only not saved yet?

### Right as seen

- Before the first run there is no console, only its button. When the code takes the keyboard, the sheet and the button go and
  the typed line is in view.
- Typed lines print after `>>>` with their answers. The header rightly keeps the last run's state.
- With the prompt's keyboard up the sheet is large, and the file bar and Run stay in view.
- More has Runs Log, Restart and Copy All, in the page's order. The log's words, icons and times are the page's.
- At the largest text the sheet opens large, and the state's icon and word are whole.
- `11-running` shows medium at its right height, 308 of 617 pt, because no bar is drawn then.
- **Fields in view over the keys**: Button, Chart and Shape labels, Image address and description, data file name, new project
  name, place name on Setup, and a Text's four growing lines. The one hidden is the known one,
  `field-Text-words-with-the-widget-kept-by-hand`; the keys cut its tool row too.

**Counts for the page's table.** Output lines are about 15.5 pt apart (the page assumed 19), code lines 22. Code shows 17 to 18
lines at rest and 14 to 15 with the keyboard. After H1, medium should be near 276 pt with about 13 lines of output: worked
out, not measured.

### No picture shows these, so I don't pass them

- An iPhone SE, an iPad, or an iPhone on its side.
- `input()` waiting: its chip, its edge, and the header's words.
- A traceback in dark, at large, or with several rows (`10-traceback-light-2` is the same screen again).
- A widget's run: Drawn, Failed, and whether the widget stays in view at medium.
- Failed or Waiting at the largest text, and the SE at that size.
- More during a run or a question; the Runs Log empty, unreadable, or in large text.
- The `...` prompt, long output, the cut-output note, a banner, and a typed line that runs long.
- A Script's own view.
- Fields in dark, in large text, or on an SE; number fields; block names.
- Motion, Reduce Motion, VoiceOver, and the drag.

## The pictures with the keyboard up, 27 December, 7:25 PM ET

Read: 52 pictures, each opened (`T-8083-idris/p18-1227-shots/`, 44, and `p18-1227-shots-ai/`, 8), from the **iPhone 18 Pro
Simulator** on the MacBook, 402 x 874 pt, job J-20261227-1820-land-chk-a5ab71-3-1400f2. None is from a real phone, an iPhone 17e or
an iPhone SE. Sizes are read off the pictures (1.6 px = 1 pt), to a point or two. I ran nothing; "from the code" was read, not
tried. My first reading of 27 December (46 pictures of an earlier run) is in short form in the task's note on the board.

**Verdict: the two pictures I held the line for both pass. One thing must be mended before the line closes: a picture of a
Chart's label with the keys up.** The counts on the 17e and the SE are owed by the line itself, not by this reading.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The pictures with the keyboard up, 27 December, 7:25 PM ET, scrolls sideways" style="--tw:640px" markdown="1">

| Question | Ruling |
|---|---|
| Hide keyboard in Code | Passes, light and dark |
| Edit with AI with the keys up, and its Done | Passes; the icon later (T-14165) |
| A Shape's label at the keys | Acceptable to a person; its test stays red until the cause is mended |
| A Chart's label | **Must be mended before this line closes**: its picture has no keyboard |
| The other ten fields | Pass |
| Code's lines, 17 and 10 | Pass on this phone |
| Console, sheet, prompt, More, Runs Log, traceback | Pass; what is left is T-13285 and T-14129 |

</div>


**Hide keyboard in Code** (`hide-keyboard-1-in-code`, `-2-hidden`). The key row stands whole over the keys, and Hide keyboard is at
its right end, always in sight while the other keys scroll. After the tap the keys and the row are gone, the preview and the
Console button are back, and the code has its height.

**Edit with AI** (`t9181-keys-up-the-first-opening`, and the same over the canvas). The message, Send, the model and Done all
stand above the keys. **Done meets the Investor's ask**, "allows the keyboard to be hidden via button": it is a button, it is in
sight whenever the keys are up, and the test over a script taps it and finds the keys gone (`t9181-9-script-after-Done`). It isn't
Code's button, though, which is what the board's words say. From a project's page the chat's sheet has a Done of its own at the
top right that closes the chat (`t9181-3-from-the-list`), and, from the code, VoiceOver calls the Builder's checkmark Done too. One
word for two actions on one screen is worth mending, so T-14165 gives Edit with AI Code's icon and its name. It needn't hold
this line.

**A Shape's label** (`field-Shape-label`). A person sees the heading "Read aloud", the whole word "Moon" and the field's box, with its
lower edge on the keys. Nothing they read or type is hidden, so I accept the look. It is tight: 8 pt or more between them is
right. I don't ask for the test to be loosened.

**A Chart's label** (`field-Chart-label`). The picture shows no keyboard, and the large preview is open again. The field is at 737 to
771 pt, where the keys would cover it, and the test passed it because without keys the whole screen counts as room. So this
picture proves nothing. The first try read 319 to 353 with the room ending at 546, but I have no picture of that try. **Asked**:
the test fails a field that has no keys under it; a picture of this one with the keys up; and why the keys went, if the app
put them away. Until then the pages should say ten of twelve were seen above the keys, not eleven.

**The other ten fields**: Button label, Image address and description, a Text's words (twice, also with the preview kept by hand,
which was hidden on 26 December), data file name, New File, new project name, place name on Setup, and the Gallery's search.
Each is whole and above the keys. Make Data File is under them, which is T-14131.

**Code's lines** (`lines-1-at-rest`, `lines-2-with-the-keyboard`). I count the same: 17 whole lines at rest and 10 with the keyboard and
the key row. At rest the Console button stands over the right-hand end of the last three.

**The console.** Of 26 December's findings, these are mended in the pictures: the `>>>` bar is about 48 pt (H1), no mark shows
before a run (M1), the Image's description has a heading (M3), the naming rule is over the keys (M4), the card's words line up with
the header's (L5), and a run with no file is "Untitled" in both places (L6). Still there, and on the board: the white strip under
the light sheet, the printed error tight under the card (in light its first line, "Traceback:", is out of sight), "innermost first", and
the Runs Log's rows in light (all T-14129); the largest text (T-14130); and "in the app" on New Project (a note on T-12609).

**No picture shows these, so I don't pass them:**

- A real phone, an iPhone 17e, an iPhone SE, an iPad, or an iPhone on its side.
- Edit with AI with the keys up in dark, at the largest text, in the sheet from a project's page, or over a conversation. In every
  picture with keys the chat is still empty; in every picture with an answer the keys are down.
- The moment before Done is tapped over a script; the test alone says the keys were up.
- Hide keyboard or its key row at the largest text.
- Any field in dark or in large text.
- Stop and Stopped (M2, L1), an Image's address error (M3), the mark for new output, `input()` waiting, and a traceback at large or
  with several rows.
- Motion, Reduce Motion and VoiceOver.

## A Chart's label with the keys up, 27 December, 10 PM ET

Read: two pictures (`T-8083-idris/job2102-shots/`), the earlier Shape picture beside them, and the run's field lines. All are from
the **iPhone 18 Pro Simulator** on the MacBook, in light at the usual text size, job J-20261227-2102-land-chk-a5ab71-6-50e61e.
I ran nothing.

**Verdict: both pass. The picture I held the line for is here, and I ask for nothing more before it closes.** The 17e and SE counts
are still owed by the line itself.

- **A Chart's label**: the keyboard is up. The heading, the whole word "Steps", the caret and all of the field's box are in sight,
  with about 180 pt between the box and the keys. The preview is folded to its small row.
- **A Shape's label**: the box now ends about 49 pt above the keys, where it touched them at 7:08 PM. "Moon", the caret and the
  heading are in sight. That is more than the 8 pt I asked for. It is also more than the 12 pt the list gained, so the pictures don't
  show that the 12 pt alone moved it.
- **Why the keys had gone**: Idris's account is that the Simulator's keyboard lost its connection and iOS took the focus, and that the
  app didn't put the keys away. That answers my question. It is his finding; I haven't seen the recording of it, and these
  pictures can't show it. The test now fails a field with no keys under it, as I asked. It may tap once more first, and it
  prints a line when it does; this run's log has no such line, so the Chart's picture is from the first try.

**Later, not for this line**: the same kind of field is headed "VoiceOver" on a Chart and "Read aloud" on a Shape. One name is
enough; it belongs with the names on T-12609.

What no picture showed at 7:25 PM is still unseen, a real phone first.
{% endraw %}

</div>
