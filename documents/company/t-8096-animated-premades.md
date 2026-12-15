---
layout: "default"
title: "T-8096: animated, code-drawn premades and dynamic themes"
section: "documents"
description: "A set of looping figures drawn from mathematics, each a premade a person can put on the Home Screen as it is, open on its Builder layers, or remake with one layer. Code-drawn only: every line is a path the widget\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8096-animated-premades.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-8096-animated-premades.md</code></span></div><h1>T-8096: animated, code-drawn premades and dynamic themes</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren (design), with Idris building. 2026-12-13. Line: T-8096 (part of T-4477, the Builder).

The asks, in the Investors' words:

- an Investor, #325 c7589426323, 9:33 AM ET 12-10: "design a BUNCH of animated, code-drawn visuals ... as pre-mades";
  "Think about this deeply".
- an Investor, #325 c7589486841, 9:35 AM ET 12-10: "these should show on the home screen AND lock screen, not just lock
  screen. The home screen widgets should be prioritized because they offer greater size and styling (color) options".
- an Investor, typed into the Mac mini session, 12-13 7:40 AM (log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md): "Part of this investigation should also
  include the aesthetic dynamic-theme widgets that I requested a few days ago, as well as the moving-background
  widgets created via mathematical function. Build these as well."
- Standing: "Any widget animations should pursue the gradual looping, e.g. a 'perfectly smooth in-and-out'"
  (log/rulings.md); the Animation component is Pro (#325 c7090724078); every premade works for everyone (#41,
  2026-11-17); no AI-generated images (the charter's bans).

Read for this plan: documents/app/animation-component.md and animation-premade.md (the timer masks, the tap
flipbook, the in-app frames), blocks/animation.py (T-8025's frames drawn from layers), documents/app/theme.md (T-7108's
Builder themes) and pywidget/docs/design/themes.md's kits (T-7123), and the research: widget-animations.md (Apple's
pages, saved under the #64 ruling, quoted as [A-anim], [A3], [A-dates]), widget-animation-limits.md (our Simulator
measurements and the Investors' iPhone reports), widget-one-shot-animation.md, widget-tap-animation.md and
L2-refresh-budget.md. No Apple page was fetched again for this plan: every Apple fact below is one of those saved
quotes.

## 1. The premades

A set of looping figures drawn from mathematics, each a premade a person can put on the Home Screen as it is, open on
its Builder layers, or remake with one layer. Code-drawn only: every line is a path the widget computes; nothing is a
picture and nothing is generated.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The premades, scrolls sideways" style="--tw:748px" markdown="1">

| Family | Figures | Motion of the loop (every one joins its start) |
|---|---|---|
| Curves | Lissajous, harmonograph, rose, spirograph | an in-and-out breath of a phase or a pen |
| Fractals | Koch's snowflake, a branching tree | the snowflake turns by its own 60 degrees; the tree sways |
| Polyhedra | the five regular solids, edges only | a turn by the solid's own symmetry (90 or 180 degrees), tipped toward the viewer |
| Tilings | Truchet tiles | a wave crosses the grid, turning each tile half round (the same tile) |
| Noise | ridges: lines over a smooth field of a few waves | the field runs along each line once a loop |
| Computer art | gravel: squares that tip more the lower they lie | each square rocks in place |
| Phyllotaxis | a sunflower's dots on the golden angle | the angle breathes around 137.5 degrees, so the spirals wind and unwind |

</div>


Dynamic-theme figures are the same figures in colours that follow the day: Sky ridges and Day rose.

**One Gallery folder.** The set is one premade, Patterns, whose Page picks the figure: one tile on the Gallery's
<span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> instead of seven, and the place more figures go (each a row of `patterns.PATTERNS` and a Page option, no new
registration). Seven are built now: Sky ridges, Day rose, Turning solid, Snowflake, Harmonograph, Truchet tiles,
Gravel. A Gallery that groups premades into folders of tiles is a later step of the Gallery's own (slice 6); until
then the Page is the folder.

**Builder-friendly.** Each figure is also a Builder design, one Pattern layer (section 3) on the widget, so the
person sees how it is made and changes its numbers, colours and motion on the layer, and Code shows `ui.Pattern`
in plain Python a person can write in their own script.

**Home Screen first, Lock Screen as the reduced form.** Small, Medium and Large draw in full colour and move. The
Lock Screen's circle draws the still figure in the system's one tint (Lock Screen widgets draw in limited colour),
turning with the day. Extra Large (iPad) follows once the Builder draws that size (T-7926).

## 2. What WidgetKit really allows

Every fact here is Apple's saved page or our own measurement (widget-animations.md, widget-animation-limits.md).

1. **Timeline entries.** A timeline holds many entries made at one run; each is a whole picture the system shows at
   its date, and a change between two entries may animate for at most 2 s ([A-anim]: "Animations in widgets ... have a
   maximum duration of two seconds"; built-in transitions, `contentTransition`, `.id`). Apple asks for entries "at
   least about 5 minutes apart" ([A3]). So entries give a picture that **changes in steps between runs**, with a fade,
   never a loop.
2. **The tap-started Flipbook.** A Button's run, then the tap flipbook plays its frames once, within Apple's 2 s.
   It waits for the press's run (0.4 to 3.5 s on the Simulator), and on the iOS 27.2 Simulator a press redraws with no
   play at all (animation-premade.md, T-7003, T-7349). It is a one-shot step, not a moving background.
3. **The repeating trick: timer-text masks.** A `Text(date, style: .timer)` in a font of boxes masks each frame;
   iOS counts the timer up and uncovers one frame after another while no code of ours runs (M6, public API only;
   rated Medium, provisional, for App Review 2.5.1 and named in the review notes). The Investors have seen it loop
   smoothly on the Home Screen and the Lock Screen of an iPhone (builds 10 and 11). The private clock-hand API (M7) is
   never used: it is not public.
4. **The refresh budget.** 40 to 70 reloads a day for a widget seen often ([A3]); a looping mask spends none, and
   "the widget performs an animation" is on Apple's list of reloads not counted. The budget limits how often the
   frames themselves can change (a new sky, new numbers), not the loop.

**What can't move continuously, said plainly.** Nothing in WidgetKit runs our code while a widget is on screen, and
no documented API animates for more than 2 s. The timer masks are the one way a widget loops by itself, and it loops
a **fixed set of frames** made at the last run: the frames can't react to anything until the next run. It stops in
Always On ([A-anim]: "the system doesn't perform animations ... in Always On") and with Reduce Motion (our rule), where
the first frame shows. Every frame is in the widget's view tree at once, so the tree's 512 KiB, not WidgetKit, limits
a loop drawn as paths: at most 50 frames (the Animation component's <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>) and, for these figures, 2,400 path commands
together, and the whole widget's Patterns, in every size, at most 4,800 (one budget, `PATTERN_TREE_MOST`). That is 8 to 25 frames a second over 2 s: smooth for a turning solid or a snowflake, a little stepped for a
detailed curve. A loop drawn by the renderer from the figure's numbers (slice 5) <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> that to 30 a second.

**Which "moving background", and why.** The moving background is **the timer-mask loop of function-drawn frames** on
the Home Screen, because it is the only form that moves by itself while the widget is on screen, with no run and no
budget, and the Investors have seen it smooth on an iPhone. **The slowly changing background between refreshes**
(timeline entries, each the figure at the day's fraction and the sky's colours at its hour) is the still form: it is
free, works for everyone, and is what the Lock Screen draws. **The tap-started loop is not used** for a background:
it waits for a run, lasts 2 s at most, and does not play on today's Simulator.

## 3. The Animation layer, or a layer that draws each frame from a function

The Animation block takes the person's own pictures or video, or (T-8025) its own pieces, one frame each. A figure
of 120 points turned 30 times would be 30 hand-placed Shape layers of 120 points each: the Builder could hold it, but
no person would make it, change one number in it, or read it. So a **new, simpler layer** fits better:

**Pattern** (catalog minor 24): a figure drawn from a mathematical function. Its settings: the kind (section 1's
eleven), the kind's numbers `a`, `b`, `c` and a curve's `detail` (each "Its own" until changed), Still or Loop, the
loop's frames and seconds, a still's moment `phase` or the value it turns with (`phase_from`), its colour (`stroke`,
or `fill` for dots) and line width. Its loop compiles to `ui.Animation(frames=ui.Pattern.frames(...))`, the
Animation component, so it is Pro by the Investors' rule; its still is `ui.Pattern.draw(...)`, free. The Builder holds
a loop to the tree's budget (fewer frames) and draws the still when fewer frames than one a second would be left. The
same `ui.Pattern` is public in pywidget_ui, so the layer and code are one thing (ADR-008's Layers and Code).

## 4. Dynamic styling

**A Theme option, or a collection?** A Theme option (an animated or data-driven Paper) would put motion and data into
every layer's colour resolution, add a fourth kind of theme to a panel that now has three swatches and Custom, and be
a new look, which is the Investors' creative gate. It also can't give "go together without matching": a theme makes
things match.

**A collection, on data colours.** Colours that follow a data function are already the Builder's: any layer's colour
and ground can follow a bound value (T-7929). What was missing is the data and one place: (a) **Sky colours**, a
ready-made data function from the clock and the date (ground, line, glow; paper and pen, which follow light and dark;
the day's fraction; the part of the day; the season), and (b) **the widget's ground from data** (the root's
`background_from`), so the whole widget, not a box inside its margins, wears the sky. With and without light and dark:
`ground`, `ink` and `glow` are the sky itself in both appearances (night is dark either way); `paper` and `pen` are
the sky's hue made pale in light mode and deep in dark. A collection of premades on one palette function goes
together without matching: each takes a different role (Sky ridges its ground and line, Day rose its glow) and a
different figure.

Weather and season: season is in Sky colours now. Weather colours need the weather premade's data (a place and a
fetch), which a ready-made row doesn't have; they are slice 4, a `colours` output on the weather data.

Creative identity: the sky palettes are widget content (a picture of the sky), not the app's look, and no theme
changes. They are drawn here as a preview (documents/app/animation-premade-patterns.svg) and marked DRAFT for the
Investors' look like every premade's words.

## Build lines (one per slice; for the board, which this plan does not touch)

1. **Built now (T-8096):** `ui.Pattern`; the Pattern layer (catalog 24, compiler, readers, Swift section, Edit with
   AI's rules); Sky colours; the widget's ground from data; the Patterns premade with its seven figures and their
   Builder designs; the docs page section and its two pictures; 20 survey items in `aesthetic`.
2. **Seen check:** on the iPhone 17e Simulator, Patterns in Small, Medium and Large, Moving and Still, and the Lock
   Screen circle; a Pattern layer added, changed and looped in the Builder. Then an Investor's iPhone for two minutes.
3. **The Pro question** (needs the Investors, below).
4. **Weather colours:** a `colours` output on the weather data (rain grey, snow white, clear blue), for any layer.
5. **Smooth loops:** the renderer draws a pattern's frames from its numbers (`ui.Animation(drawn="pattern", ...)`, as
   the breathing and rings loops are drawn), so a loop costs no tree room and plays 30 a second; the Python figures
   stay the still and the in-app preview.
6. **Gallery folders:** the Gallery groups premades into folders (Patterns first), each figure its own tile.
7. **More figures** in the folder: a Lorenz attractor's trace, a Penrose tiling, a rotating 4-D hypercube's shadow,
   a moiré of two ring sets; each a row of `PATTERNS` and of `ui.Pattern.KINDS`.

## Open for the Investors

- **Pro and premades.** A looping pattern is the Animation component, which the Investors put in Pro, and every
  premade works for everyone (#41). Built now (the coordinator's call, 12-13, by #41): Patterns is free and Still is
  its default, so a free account sees it work; Moving is a choice and draws the Pro card on a free account. Or the
  Investors may rule that a premade's code-drawn loop is not the Pro component, and Moving can be the default.
- **The palettes** (DRAFT): the five skies and the Paper and Studio pair the math figures draw in.

## Recommendation

**Build one new layer and two data pieces, not a Theme option, and ship the figures as one Gallery folder of
premades.** The Pattern layer draws a figure from a mathematical function, still or looping; Sky colours and the
widget's ground from data make any widget follow the time of day and the season, with or without light and dark; the
Patterns premade gathers seven figures, two of them in the sky's colours, each also a Builder design. The moving
background is the timer-mask loop of function-drawn frames on the Home Screen (Pro), and the still that turns with
the day between entries everywhere else (free, the Lock Screen's form). This keeps settings simple (one layer with a
kind and a few numbers, one data source, no new theme), grows the Builder for every widget (a pattern or a sky ground
fits a clock, a calendar or a habit tracker as well), and says honestly that a widget loops a fixed set of frames,
not a live drawing.
{% endraw %}

</div>
