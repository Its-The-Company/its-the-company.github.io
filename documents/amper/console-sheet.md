---
layout: "default"
title: "The console sheet in Code, on an iPhone (T-8083)"
section: "documents"
description: "Every mend below was in the code by 6:11 PM, read there by me; no test had run on them yet. Each later is for the board, not this step."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/console-sheet.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/ide/console-sheet.md</code></span></div><h1>The console sheet in Code, on an iPhone (T-8083)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-25, for Idris to build. It fills in [`spec.md`](ide-spec.html) s3 ("Status strip", "Console sheet", "REPL bar"), s4 and
s5.3 for the Builder's Code. It uses the approved look's tokens and the approved voice (`creative/approved.md` items 8
and 10), so nothing here needs a new approval. Heights and line counts are **worked out from the parts' sizes, not
measured**; the counts from the Simulator replace them.

## As built, where it differs (12-25, from the code; I agree with each)

- **Not the system's sheet.** Over a system sheet that stays up, the question on Back, Edit with AI and the paywall could
  not appear. So the sheet is drawn inside Code's own panel, with a grabber that drags and takes a tap, the two heights
  for VoiceOver ("Half", "Full"), the scrub gesture, and no motion with Reduce Motion (`ConsoleSheet.swift`, decision 1).
- **It covers the code's place, not the screen.** The file bar and its Run stay in view at both heights. Medium is half of
  that place, and never less than the header and three lines of output; where that would leave under 60 pt of code, it
  takes the whole place. So the sheet's rows in the table below are too tall: count them again from the frames.
- **The widget folds at large too**, by the same rule, whichever run opened it.
- **When the code takes the keyboard, the sheet goes away**, and the next run opens it again. That is the app's doing, not
  a person's choice.
- **Code on an iPad gets this header** on its panel. The stand-alone editor keeps its corner chevron.

## <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">Rulings</span> on the build's differences (12-25, evening, from the code; nothing seen on a screen)

Every **mend** below was in the code by 6:11 PM, read there by me; no test had run on them yet. Each **later** is for the
board, not this step.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Rulings on the build&#x27;s differences (12-25, evening, from the code; nothing seen…, scrolls sideways" style="--tw:640px" markdown="1">

| Difference | Ruling |
|---|---|
| Large covers the code's place under the file bar, not the screen | Right. Run and the file's name stay in reach |
| A run still out keeps the sheet when you come back to Code | Right. What it prints, or asks, is what you come back for. With nothing running the sheet stays away, as the table below says |
| The widget folds at medium, unless the last run was the widget's | Right, and it is this page's own rule. At large it folds after either run |
| The stand-alone editor keeps its panel and chevron, with Runs Log in its More, after Restart | Right. Its bar has Run, Clear and More already; a second header would repeat them |
| A Script's own view has the `input()` line only, no `>>>` | Right for this step: its console is a 180 pt box at the top, far from a bar at the foot. But a project of only a script then has no prompt anywhere. **Later**: give a Script's Code the same console as a widget's |
| A Script's own view has no Runs Log | **Mend**: a row in its More, after Restart. Such a project never reaches Code's header |
| After a typed line's `input()` is answered, the keyboard was gone | **Mend**, made in the code: it comes back to the prompt if it was up for the answer. After a Run's `input()` the prompt doesn't take it, which is right |
| How a widget's run ended was spoken twice | **Mend**, made in the code: only the fuller words are spoken ("Drawn", "Failed, line 4 in rain.py"). With them, a widget the person stopped was spoken as Failed: **mend**, it says "Stopped" |
| A widget stopped at its time limit | It says **Failed**, since nobody stopped it. **Mend** its detail to "Took too long", the Runs Log's words: a whole sentence is cut on an SE before it says what happened |
| The state belongs to its console: another project's Code says how that project's last run ended | Right. If the other project's run is still out, the header there reads "Not run yet" beside a Stop. Stop is true (Python runs one thing at a time) but doesn't say what it stops. **Later**: name the file that runs |
| Names let go before another run, because they may hold a file, database or connection open | Right: a widget that reads a half-written file can't tell why. The console says so once, over the answer to the next typed line: "Your names were cleared: another run started, and they may have held a file, database or connection open. Run your file to get its names back." It promises the file's names only, since Run doesn't bring back what was typed |

</div>


**The Runs Log** (`ConsoleRunsLog.swift`):


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Rulings on the build&#x27;s differences (12-25, evening, from the code; nothing seen…, scrolls sideways" style="--tw:640px" markdown="1">

| Choice | Ruling |
|---|---|
| No run number | Right. The log's number starts again at each launch and counts widget runs too, so two rows of a day could share it. The time tells them apart |
| A row opens nothing | Right. The log keeps no output and no line, and a row that opened to say so would be a dead end. The note over the list says it first, and a row has no chevron |
| A script that raises KeyboardInterrupt itself reads Stopped | Right. The header says Stopped for it too, so the two agree |
| A failing exit code reads Failed alone | Right as long as the log can't tell it from a run whose end was lost: don't guess. The header does say SystemExit. **Later**: write that word in the log, and the row can show it |
| "From Shortcuts", "Didn't run", and the note on what is kept | Right |

</div>


Settled on the pictures (Maren, 27 December): two Stops were clutter. The header keeps Clear and the file bar keeps Stop.

## Room

The code takes everything under the file bar. The console takes none of it until it is opened, and then it lies over it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Room, scrolls sideways" style="--tw:818px" markdown="1">

| | iPhone 17e (390 x 844) | iPhone SE (375 x 667) |
|---|---|---|
| Code at rest, console hidden, widget shown | about 18 lines (11 with the console under it) | about 13 (6) |
| Code at rest, console hidden, widget folded | about 26 | about 21 |
| Code with the keyboard up (widget folded) | about 13 (9 with the console under it) | about 9 (6) |
| Sheet at medium (`.medium`, half the screen) | about 422 pt; 13 lines of output; 9 lines of code over it | about 334 pt; 10; 6 |
| Sheet at large (`.large`) | about 777 pt; 31 lines of output; no code | about 627 pt; 25; none |
| Sheet at large, keyboard up | about 18 lines of output | about 14 |

</div>


Code lines are 22 pt and output lines 19 pt, at the default text size. The Builder's tool row (44 pt) is counted.

- **Medium** is where a run opens the sheet. The code behind it scrolls, and the file bar takes taps
  (`presentationBackgroundInteraction(.enabled(upThrough: .medium))`).
- **Fold the widget while the sheet is at medium after "Run this file"**, by the keyboard's own rule (a fold or show by
  hand still wins). Unfolded, the 17e keeps one line of code and the SE none. After "Run the widget" it stays shown: its
  drawing is what the run was for. If this rule can't go in with the sheet, leave it out and say so.
- **Keyboard up in the sheet**: go to large when the prompt bar takes the keyboard, and back to where it was after. The
  bar sits on the keyboard, and the newest output sits on the bar.
- **Accessibility text sizes, and an iPhone on its side**: open at large. Half a screen would hold two or three lines.
- **Where it is not a sheet** (Idris's choice, 12-25; I agree): in Code on an iPad, and in the stand-alone editor on any
  device, the console stays a panel under the code, hidden until the window's first run. The `>>>` bar shows only while
  the console does. The iPad's panel has this header; the stand-alone editor keeps the chevron, and has Runs Log in its
  own More.

## The header: one row, under the grabber

`[Console / state]  ······  [Clear]  [More]  [Hide]`

1. **Console** (headline), and under it the state (footnote): s4's icon, word and detail, unchanged. This is s3's status
   strip as the header's second line, not a 36 pt row of its own. The word is semibold in s4's colour; the detail is
   `text.secondary`, with tabular figures.
2. **Clear** (`trash`), also while a run is out. Stop is the file bar's, in view at both heights.
3. **More** (`ellipsis.circle`), in this order: **Runs Log** (`clock.arrow.circlepath`), Restart, Copy All, End Input
   (only while a script waits).
4. **Hide** (`chevron.down`), `console.hide` as today. The swipe is not the only way to put it away.

16 pt at the sides; every button 44 x 44. On the SE that leaves 203 pt for the words.

**What gives way**, in this order: the detail is cut at its end; then it goes; then the state's word takes a second
line. The word and its icon are never cut, and colour is never the only sign. The buttons stop growing at xxxLarge, as
the file bar's do; Console and the state go on growing. VoiceOver always reads the whole detail.

**The state words are s4's**: Not run yet, Running, Waiting for input, Finished, Failed, Stopped. Waiting's detail is
`input()` alone until the runtime sends the line; don't make one up. A line typed at the prompt is not a run: it leaves
the last run's state and number as they were. If it runs long enough to need stopping (half a second), the header says
Running and the file bar's Run becomes Stop, then both go back.

Under the header: the note on cut output, the traceback card (at most three quarters of the room, then it scrolls), the
output, the prompt bar.

## The prompt bar

One place at the foot, 48 pt, three states:

- **Idle**: `>>>` in accent console type, the field, and Send (dimmed while the field is empty). A plain 1 pt
  `line.strong` edge. It never takes the keyboard by itself. Return runs the line; the line is printed after `>>>` in the
  output, then its answer; the field empties and keeps the keyboard for the next one, also when the line asked
  something with `input()`.
  In an unfinished block (`for x in y:`) the prompt reads `...`, and an empty line ends the block.
- **`input()` waits**: as built (`ReplBar`): the accent edge at 1.5 pt, the `input()` chip, the keyboard raised.
- **A run is out and asks nothing**: no bar. A field that can't be used isn't drawn.

If Python can't answer here (the banner over the code says why), there is no bar either. Autocorrect, capitals and smart
quotes are off: a curly quote is a SyntaxError.

## What hides it, what brings it back


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: What hides it, what brings it back, scrolls sideways" style="--tw:640px" markdown="1">

| Hides the sheet | Brings it back |
|---|---|
| A new window: hidden until its first run | Run, either kind, at medium, until a person has hidden it by hand |
| Hide, or a swipe down: this stands for later runs | The **Console** button over the code's bottom corner |
| A tap on a line in the traceback: the code shows that line | `input()` starting to wait, always |
| Files, Layers, Setup or Back | |

</div>


- The Console button is there before the first run too: the prompt is worth reaching without one. It keeps its dot for
  new output and for the app's own lines (a save that didn't reach its widget), but not for Python's ready line.
  **While the code has the keyboard it is not drawn**, so it never covers the line being typed.
- Hiding never stops a run. Run puts the code's keyboard away before the sheet comes up.
- The last two rows on the left are the app's doing, not a choice (`ConsoleModel.consoleChosen` stays as it was), so the
  next run still opens it. Coming back to Code doesn't raise it by itself. **A run still out keeps it**: leave Code
  during a run, and the sheet is there when you come back.
- Another file of the project, chosen in the file bar, leaves the sheet up: they share one console.

## Motion and VoiceOver

- **Reduce Motion**: the sheet comes, goes and changes height without moving. Running's dot is still, the fold and the prompt bar
  change without animation, and new output jumps to the end.
- **Order**: Console (a header; its value is the state and whole detail, "Finished, 0.05 s, run 2"), Clear, More,
  Hide Console, the cut-output note, the traceback card, the output, the prompt field, Send.
- **Labels**: "Clear", "More", "Hide Console" (hint: "The Console button over the code brings it back."), "Python
  prompt" (hint: "Runs one line of Python in this project."), "Input: ..." as built, "Send". The `>>>` and the chip are
  hidden from it.
- **Said by itself, once**: Waiting for input, Finished, Failed, Stopped. After a widget's run: "Drawn", "Failed" with its
  line and file, or "Stopped", and not the header's word as well. The seconds are never read out as they count.
- The scrub gesture hides the sheet; the grabber's own action moves it between the two heights.

## Runs Log

- **In More**: "Runs Log", in the console's header, the stand-alone editor's More and a Script's More. It opens as a sheet
  with the title "Runs Log" and Done.
- **A row**: s4's icon and word with the time, then the file and "0.05 s". A failed run adds its exception type. The
  newest is first, under the day. At accessibility sizes the parts stack. VoiceOver reads a row as one: "Failed,
  main.py, 0.05 seconds, 9:40 AM, NameError".
- **Empty**: "No runs yet" over "Run a file and it is listed here for 14 days." No drawing and no button.
- **Can't be read**: "The runs couldn't be read. Close this list and open it again."

## For Maren's look at the frames

17e and SE, light and dark: before a run; medium after each kind of Run; large with a traceback; `>>>` with the keyboard;
`input()` waiting; More open; Runs Log empty and with rows. At AX5 on the SE: the header in Waiting for input, and in Failed
with ModuleNotFoundError.
{% endraw %}

</div>
