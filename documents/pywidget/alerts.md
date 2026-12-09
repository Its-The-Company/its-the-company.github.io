---
layout: "default"
title: "Questions: which answer is red, and which is suggested"
section: "documents"
description: "T-6937, Maren, 2026-12-09. Decided: one rule for every question the app asks (every SwiftUI .alert and .confirmationDialog, and the widget prompts&#x27; UIAlertControllers). Build line: T-7848 (Idris). Frames drawn by code\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/alerts.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 49 · Wed Dec 9</span><span><code>pywidget/docs/design/alerts.md</code></span></div><h1>Questions: which answer is red, and which is suggested</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-6937, Maren, 2026-12-09. Decided: one rule for every question the app asks (every SwiftUI `.alert` and
`.confirmationDialog`, and the widget prompts' `UIAlertController`s). Build line: T-7848 (Idris). Frames drawn by
code, light and dark, in alerts/ (`python3 alerts/draw.py --check`).

## The rule

1. **Red means something is lost.** Only an answer that loses work or data is red, and it is the system's red: the
   destructive role (`role: .destructive`, `UIAlertAction.Style.destructive`). The app's own red never colours an
   answer.
2. **Every other answer is in the label colour**, black in light and white in dark: the suggested one, OK, Cancel.
   This is how iOS 27 draws an alert's answers when nothing tints them (T-0447's widget alert: Keep in black,
   Delete in the system's red).
3. **The suggested answer comes first.** In a stack: the suggested answer on top, the destructive one under it,
   Cancel last. With colour, it is the one answer that is neither red nor Cancel.
4. **A filled answer only where its colour is ours.** A fill is the answer Return gives in a question with a text
   field and no red answer: today only the widget prompts (`PromptAlertController.preferredAction`). Its fill is
   Swiss's light accent, #C8281D, in both appearances, with the system's white words (5.56:1). A SwiftUI question
   has no default action (`.keyboardShortcut(.defaultAction)`): SwiftUI fills it with the window's tint, the system
   blue, and the app sets no window tint.

## The "Add it back" case

The code editor's question when a hand edit removed one named piece of a Builder design (BuilderDesignEdit.swift,
`BuilderKeep.Words.addBack`). Add it back is the safe, suggested answer; Turn off the Builder loses the Builder.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The &quot;Add it back&quot; case, scrolls sideways" data-n="2 3" style="--tw:310px" markdown="1">

| | Light | Dark |
|---|---|---|
| Today (as T-6923 left it) |  |  |
| The rule |  |  |

</div>


**Why today fails.** All three answers are red. In light, the destructive answer (#E8282C) is the brighter of the
two reds, so the eye goes to it first. In dark, the app's accent (#FF6B5B) and the system's red as the alert draws it
(#FF6D70) are the same colour to the eye: the only thing that tells Add it back from Turn off the Builder is its
place. The app's red labels are also 3.32:1 (light) and 3.22:1 (dark) on their capsules, under 4.5:1.

**Under the rule.** Add it back and Cancel are black or white (12.55:1, 9.00:1); Turn off the Builder is the only red
in the alert, so it reads as the one that costs something.

## Two more cases


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Two more cases, scrolls sideways" data-n="2 3" style="--tw:431px" markdown="1">

| | Light | Dark |
|---|---|---|
| A question whose answer loses something: Turn off the Builder (the version error, T-6923); the Delete Project dialog keeps the same colours |  |  |
| A widget's text prompt: Return answers Save |  |  |

</div>


The field prompt's fill is the one change to the T-0447 prompts: today their tint is the look's accent per
appearance, and white on the dark accent #FF6B5B is 2.80:1. My T-0447 pass on 12-07 called the prompts' dark
contrast fine; I missed this one, and it is fixed here.

## Options weighed

- **The suggested answer filled in the app's colour** (the board line's second example). Not taken. The app's colour
  is red, so a red fill next to a red destructive answer makes the safe answer look like the most dangerous one. A
  SwiftUI alert also can't do it per question: its default action fills with the window's tint (the system blue,
  T-6923's red on blue), and changing the window's tint changes every UIKit control in the app.
- **The system blue for the suggested answer.** Not taken: the board line rules it out, and the app has no blue.
- **Non-destructive answers in the label colour, only destructive ones red** (the board line's first example). Taken,
  with rules 3 and 4 so a question still shows which answer is suggested.

## For the build (T-7848)

- **Where the tint comes from.** T-6923's shots show a SwiftUI alert's answers take the SwiftUI tint of the view the
  `.alert` hangs on (the app sets `.tint(theme.color(.accent))` high in each screen), and that a destructive answer
  keeps the system's red under any tint. So the question alone takes a label-colour tint (for example
  `Color.primary`), and the screen behind keeps its own. How it is scoped is the engineer's choice; the screenshots
  decide.
- **Every question.** 27 files in pywidget/ios/App hang a `.alert`, `.confirmationDialog` or `UIAlertController`
  (on 2026-12-09); 58 answers have the destructive role. Drop any `.keyboardShortcut(.defaultAction)` on a question.
  Order: suggested, destructive, Cancel.
- **The widget prompts.** `PromptAlertController.viewDidLoad` sets `view.tintColor` to the accent per appearance;
  it becomes #C8281D in both. Check the prompts' `.default` answers come out in the label colour under it (T-0447's
  Keep did; Keep is a cancel answer).
- **The words are approved.** The version error's words, design.py `TOP_KEY_WORDS` ("This design has a field the
  Builder doesn't know.") and `WRONG_LAYOUT_WORDS` ('This design says "version": %d, but it is laid out as version
  %d.'), and the Swift reader's copies in BuilderDesignReader.swift: their "DRAFT words for Maren" comments go.
- **Seen.** Add it back, Turn off the Builder, Delete Project and a widget's text prompt on the iPhone 17e
  Simulator, light and dark, beside frames 02 to 04.

## Contrast of every answer

From `python3 alerts/draw.py --table`; colours read from the T-6923 and T-0447 Simulator shots (iPhone 17e, iOS 27),
the most common pixel of each part.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Contrast of every answer, scrolls sideways" style="--tw:733px" markdown="1">

| Appearance | Answer | Colour on its capsule | Contrast | Set by |
|---|---|---|---|---|
| light | Add it back (today) | #C8281D on #C8C8C8 | 3.32:1 | today's app tint |
| light | Turn off the Builder | #E8282C on #C8C8C8 | 2.63:1 | the system's destructive red |
| light | Cancel (today) | #C8281D on #C8C8C8 | 3.32:1 | today's app tint |
| light | Add it back | #000000 on #C8C8C8 | 12.55:1 | the rule |
| light | Cancel | #000000 on #C8C8C8 | 12.55:1 | the rule |
| light | Save | #FFFFFF on #C8281D | 5.56:1 | the rule |
| dark | Add it back (today) | #FF6B5B on #494949 | 3.22:1 | today's app tint |
| dark | Turn off the Builder | #FF6D70 on #494949 | 3.29:1 | the system's destructive red |
| dark | Cancel (today) | #FF6B5B on #494949 | 3.22:1 | today's app tint |
| dark | Add it back | #FFFFFF on #494949 | 9.00:1 | the rule |
| dark | Cancel | #FFFFFF on #494949 | 9.00:1 | the rule |
| dark | Save | #FFFFFF on #C8281D | 5.56:1 | the rule |
| dark | Save (today, T-0447) | #FFFFFF on #FF6B5B | 2.80:1 | today's app tint |

</div>


**Not ours, not changed.** The system's destructive red is 2.63:1 (light) and 3.29:1 (dark) on its capsule, and the
alert's message grey is 3.41:1 and 3.48:1 on its card. Apple draws both, and Increase Contrast darkens them. The rule
keeps them as Apple draws them: replacing the destructive role with our own red would lose that.

## How the frames are drawn

`alerts/draw.py` writes plain SVG: rectangles and text in the system font, no picture, no downloaded asset, no image
model. `--check` fails on a frame that differs from the script's output, links or embeds anything, names a font
other than the system's, or has an answer the rule colours under 4.5:1. The type is close to the system's, not
measured: the frames show colour, order and weight, not exact text metrics.
{% endraw %}

</div>
