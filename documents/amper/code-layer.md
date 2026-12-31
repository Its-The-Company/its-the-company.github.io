---
layout: "default"
title: "A Builder layer that holds your code (T-11691)"
section: "documents"
description: "Reviewed by Pernille, 2026-12-22, and widened that night by an Investor&#x27;s word that &quot;anything should be supported using the proposed Code Block layer&quot; (#547, c7937778690)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/code-layer.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 61 · Mon Dec 21</span><span><code>pywidget/docs/design/code-layer.md</code></span></div><h1>A Builder layer that holds your code (T-11691)</h1><div class="byline"><span>By Idris, Senior iOS engineer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-21. Asked by an Investor, #503 (c7935666134): steps 1 to 3 of `docs/research/python-to-builder.md`. ADR-008 section 10 planned this block and never built it. What of section 8 is built is said there.

Reviewed by Pernille, 2026-12-22, and widened that night by an Investor's word that "anything should be supported using the proposed Code Block layer" (#547, c7937778690).

**Status: being built**, in the order of section 8. Steps 2 and 3, the helper and what it says when the code goes wrong, were built on 23 December (T-12506), and so were step 4, the block in a design, and step 5, whole widgets in it (T-12604). Steps 6, 7 and 14 are built too, and so is step 8, which lets a person add the layer (T-12836, 24 December), though nobody has looked at it on a phone yet. The page for readers is `documents/app/builder-blocks.md`, "Your own Python, as a layer". Section 11 holds the review's decisions, how each was checked and what was not. "Tried" below means run on the Mac, through the app's own runtime or a rough prototype of the helper; nothing here was run on an iPhone. The words a person reads are settled in [`code-layer-words.md`](code-layer-words.html) (Maren, 24 December); where this note quotes an earlier draft, that one holds.

## 1. What a person sees

- Add, then More, then **Python**, the first under Also ("Code" is taken by the Builder's Code tab).
- The row **Draws** opens a list of the project's own widgets and drawing functions. Choosing one draws it in the preview, where the layer sits.
- Layers go over and under it. It takes the same place and size rows as any layer, plus padding, background, corners and opacity.
- A tap on it in the preview chooses the whole layer. Nothing inside it can be chosen or changed here: the Builder never reads the code back.
- A Python layer fills the widget until you size it, and looks as the code draws it. Adding a text over it changes nothing under it: the code's own background stays, unless the person sets one on the widget. A theme's background gives way to it.

## 2. The design file and the written Python

The design stores only which code, never the code:

    {"id": "b7", "block": "python", "set": {"file": "habits.py", "function": "widget"}}

`file` is the file's path inside the project (`habits.py`, `widgets/my clock.py`). It is loaded by path, so it needs no module name, and a file called `random.py` hides nothing. `function` names a top-level function or widget in it. The reader refuses any other shape and a path that leaves the project (`bad_setting`). The compiler writes into the view only a pair the app found in the project (as `compile_design`'s `functions` does for Buttons, `compiler.py:1951`), never text copied from the document. A pair that is gone compiles to the "isn't in this project" message.

**What a saved design holds, settled in step 4 (T-12604), for it stays on phones:**

- `file` and `function` are both left out until they are chosen, and neither is ever `""`. A layer with no file draws "Choose what this layer draws". One with a file and no `function` is that file's only widget (what sections 4 and 8 call `""`, which is how the view hands it to the helper). The list never writes such a one: it writes the widget's name also when the file has only one (section 4).
- A widget and a function are named in one field, for a file can't have both under one name. The app says which is which as it hands the compiler what it found: `code`, `{"habits.py": {"widgets": ["widget"], "functions": ["face"]}}`.
- A name is letters, digits and `_`, and any letter outside ASCII, not beginning with a digit. Python itself decides which letters are allowed, and one it refuses is a name no file has. The finder (step 7) writes a name the way Python keeps it (NFKC), so the design, the saved values and the file agree on it.
- The path is `/` between its parts and `.py` in small letters at its end. `.PY` is refused. The rules can be loosened later with no design changed, and never tightened.
- `by_size` may give a size its own file or function, as any setting; each size's code fills the widget at that size. Both readers take it (the app's since T-13324); the Builder's panel can't show or change it yet (T-10028's later steps).
- `settings` (T-14649, catalog minor 65) holds the values a person changed on this layer of the ones its function's file names in `SETUP` (T-14648, `documents/app/widget-setup.md`): `{"goal": 9, "petal": {"color": "#c2410c", "dark": "#fb923c"}}`.
  - Only what was changed is there. It is left out until something is, and an empty one is refused, so a layer whose last change is taken back is saved as it was before. It is optional: an old design draws and saves the same bytes.
  - A name follows a setting's rule; there are at most 12. A value is a number of at most 1,000,000,000 either way (`NUMBER_LIMIT`), `true` or `false`, a text of at most 5,461 characters (`SETTING_TEXT_MAX`), or a paint as every color row saves one (`{"color", "dark"}` or `{"role"}`).
  - Both readers judge that shape and nothing else (`layer_settings.is_settings`, `BuilderDesignReader.isPythonSettings`; one shared table, `tests/bridge/fixtures/builder_blocks/python_settings.json`). Neither looks at the code, so no change to it can make a design refuse to open.
  - `by_size` can't give a size its own: `bad_setting` on the block, as for `pieces`.
  - An app from before minor 65 refuses a design that has it, as with every newer setting. A design without it opens there.
- The rows of its look are the ones a box takes: padding, background, corners, opacity, and what every layer has (size, place, turn, outline, shadow, link, show when).

The view loads the file when it runs, as a Button's function is run today (`compiler.py:843-851`). The path is written in that same form, so the send and the Where It Runs scan follow it once their pattern takes any path the compiler writes (`BuilderButtonFunctions.swift:132` takes only `[a-z_][a-z0-9_]*.py` today). One new `pywidget_ui` helper does the rest:

    habits = ui.python_file(os.path.join(os.path.dirname(__file__), 'habits.py'), widget)

    def draw(data):
        return habits.ground(ui.ZStack(habits.layer(data), ui.Text("Over")))

What the compiler writes, as built (step 2):

- `ui.python_file(path, widget, function, bind=…, output=…)`, below the design's own actions. `function` is the design's: a function or a widget by its name in the file, or `""`. `bind` is `{the file's name for a value: this design's}`, for a file drawn by `draw(data)` or `SCREENS`; without it the file gets every value under its own name. `output` is the name of the widget the file itself draws, left out when it draws none.
- `layer(data, boxed=True)` for a layer with a size of its own, `layer(data)` for one that fills the widget. The rows of the layer (frame, padding, corners) go on what it answers. Layers are written from the back to the front, as now: the first that fills the widget gives the background. As built in step 4:
  - A layer fills the widget when it stands directly on it with no size and no place of its own. One inside a Column, a Row or another Layers is boxed.
  - One that fills keeps its background in its box all the same (`boxed=True`) when it has corners, an outline, a shadow or a turn, which are drawn on the box's edges, and when it is shown only in some places on the phone or by a saved value, for the widget's own background is made before the renderer hides it. Padding and opacity leave the background on the widget.
  - `background=` when the person gives the layer one, as the code's would be drawn over it (T-12836). It is the person's own colour or fade when the layer fills the widget and the widget has no background of its own, `bound_ink(...)` for one from data, so the code's stays when the value is no colour, and `False` when the design draws it on the layer's box.
  - `sizes=(…)` when the layer is shown at some sizes only, by "show at" or by `by_size`: two layers for two sizes each fill the widget at theirs, and code is not drawn for a size it isn't shown at. This and `background` are the two arguments step 4 added to the helper.
  - `settings={'goal': 9}` when the layer keeps values of its own (T-14649), in the names' order. It is on the layer's own call and not on `ui.python_file`, for two layers can draw one function and differ. It is written for a function only: a whole widget's settings are Setup's. The helper settles what the code makes of each (`_layer._kept`): one whose name is gone, or whose kind is another now, is passed over and the starting value stands; a number outside the range is its nearest end, a number of a setting whose least, most, step (1 when left out) and default are all whole is the nearest whole one, as an `int`, and a text over its most is cut; a color reaches the function as a color with its light and dark side.
  - A widget has one background and one margins setting for all its sizes. So layers shown at some sizes only give it theirs when, between them, they fill every Home Screen size the design offers; else each keeps its background in its box (`boxed=True`), or a red card shown at Small would turn Medium red. One that data may hide counts only for itself.
  - *Limits of the one background* (Idris's review; read in TreeView.swift, not seen on a phone). With other code at another size, the widget's background and margins are the backmost layer's at its first size, and another size's own background is drawn over it inside the margins, so the first one's colour shows as a rim. A size whose code has no background shows the first one's, edge to edge, with its margins setting: so do the sizes where one widget gives none, when it gives one at Small only, and Medium when the file shown there is gone. A layer shown at Small only has the theme's colour in the margins round it. A file that offers only Small, in a layer shown at every size, still gives the others its background: the compiler can't see what sizes a file offers, and boxing it would put the rim round every ordinary script. A real mend is a root for each size. Step 8 looks at all of them on a phone before the layer can be added.
- `ground(view, theme=paint)` round the whole view, once, from any one of the design's Python layers. The person's own background is a `.container_background(…)` on `view`; a theme's goes in `theme`, never on `view`. A fade the person sets from the theme's colour is their own background, and so is one from data (step 4).
- When the file is drawn by `draw(data)` and its data function takes settings, the design needs the file's `SETTINGS` fields too: a data function gets the settings of the view it runs for. Without them Sun's layer drew almost nothing (tried), so steps 5 and 15 add them with its values.

What the app hands the compiler for a file, and what the view says of it, as built in step 5:

- For a file that draws a widget of the project by itself, `code` also has `"output"`, that widget's name in `pywidget.json`; and when it draws it with `draw(data)` or `SCREENS`, `"bind"`, the values that output binds there (`{"temp": "forecast.t"}`), and `"settings"`, the file's `SETTINGS`. A script has only `output`. All of it is read from the project at each compile and none of it is in the design, so step 5 adds nothing that stays on a phone.
- A value is found by what it is, `source.output`, and never by its name: under the same name if the design has it there, else under the first name that has it. One the design doesn't have is left out, and the layer then says "sky.py stopped: KeyError: 'temp'" in its place. So step 15, or a person who takes a value off the design, is what decides whether the layer draws.
- A function is given every value under the design's names, so it gets `output` and no `bind`.
- The files' `SETTINGS` fields are written after the design's own, with their own defaults. A name goes to the design's own setting first, then to the first file that has it.
- A file reads the design's setting of its field's name when both hold the same kind of value (text, number, on or off, list, object). It keeps its own default when the kinds differ, when the design has a value of that name, and when an earlier file brought the name with another default: two files that both start `step`, one at 3 and one at 5, draw 3 and 5.
- *A data function reads the settings of the file it works for* (T-12657, `bound._settings_of`), so a name that two mean differently can't end the run and take the whole widget with it. One whose values a whole widget's file draws is given what that file is: its own `SETTINGS`, with the design's where the file reads the design's. When it still can't take one of the design's own values, it is called again with the file's default for it; not when it asked anything outside, for a website that gave no answer would be asked again about another place than the person chose. A function's layer says nothing of which data function its file came with: the design's settings come first there, with what they lack from the files, then each file's. An error it makes with all of them ends the run, as in any widget, and the last drawing stays.
- *A file that is gone, or that Python can't read, takes its settings with it,* so a data function that reads one fails. The run then goes on without its values (T-12657, `Held.goes_without`): the layer says the file isn't in this project, the others draw, and the log has the function's error. That holds only where nothing else draws those values as far as the view can say. Where a file that is here draws one, or the design itself does (a block, or a rule that picks a display), the run ends with the data function's own error and the last drawing stays, as in any widget. A function's layer is given every value the design has, so one that wanted a value that is lost says so in its place ("clock.py stopped: KeyError: 'temp'").
- *What that leaves:* a block of the design that draws such a value still ends the run. Step 15, which brings a file's values to a design, should write the settings they need into the design itself, so that they outlive the file.
- A setting's default may be 6 levels deep and 32 KB, as at a run, and its name is a setting's (`^[a-z][a-z0-9_]{0,31}$`). Any other field is left out, by itself (T-12657).

**One compiled form**, alone or among other layers, so there is one path to test:

- **`layer(data)`** is the code's drawing at the date being drawn. Code that is told its size is drawn once a size, each in a `ui.When("family", …)` branch the helper writes, side by side in one `ZStack` (a later entry shares with the first what is the same in each; it could not in an `otherwise`); sizes that come out the same share one. Code that is told no size (`draw(data)`, `ui.Screens`) is drawn once for all its sizes. Drawn once a size it brings T-10029's fault back: tried with Sun, 1 of its 13 planned times was kept that way, and 13 of 13 drawn once.
- **`ground(view)`** gives the widget what only its root may carry (`container_background`, `content_margins_disabled`, `invisible_background`) from the code. At each size the widget's one tap link is the design's own there, else the backmost layer's of those that draw one at that size (T-12836). This note first dropped all four. All 38 scripts of the study set a background and none changes it between Home Screen sizes (tried), so that rule would have taken the background off every one of them.
- **Whose background is drawn:** the one the person set on the widget, else the code's, else the theme's. The compiler writes the root's own background or the theme's in the same place (`compiler.py:38`), and a new widget starts on the theme Paper, so it must tell the two apart: the person's is written as today, and a theme's is handed to `ground` to use only when the code sets none. With several Python layers, the backmost one that fills the widget gives the background. A Python layer with a size of its own, or in front of another, keeps its background in its own box, as an ordinary one. `ground` never asks for the size, or step 1 would go back to a drawing a size: a script whose background differs by size gets its first Home Screen size's here, and the others inside those sizes' branches. Built and tried in step 2. In a box the widget's card and Tiles, which only a root may carry, are the card's plain surface (`bg.surface`), and a Lock Screen size has no box, as iOS draws no background there. One `invisible_background` can be on a root, so a script that sets one for each size keeps its first Home Screen size's.
- A design with this layer always compiles to `draw(data)` or `SCREENS`, with or without data. `bound.settings_only` already runs such a view with no data function; it also takes a widget that holds code.
- The helper loads the file once a run, after the design's own actions are declared, with `__file__` set and the file's folder on `sys.path`. The code runs the way a data function does (`bound._as_user`), so Stop reaches it. The helper catches the code's errors (section 6) but never `KeyboardInterrupt`, and passes on an import the widget itself refuses (`lane.LaneImportError`), so that widget moves to PyWidget instead of drawing a message.

## 3. Which code qualifies, and the picker

Found by reading lines only, never by running or importing (as `BuilderButtonFunctions.swift:45` does), in every `.py` file of the project, in folders too and whatever its name, up to the finder's present size limits.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 3. Which code qualifies, and the picker, scrolls sideways" style="--tw:960px" markdown="1">

| In the list | Recognised by | Label |
|---|---|---|
| A widget of the project, made in the Builder or not | a widget output in `pywidget.json`, without this one or any that holds it | its name, and its file |
| A widget in any other file | a top-level `x = ui.Widget(` or `x = k.make(`; each by its variable when a file has several | "The widget in habits.py", "clock in shapes.py" |
| A view function | a top-level `def` that needs only what the layer can give: `ctx`, `data`, `state`, `family`, `date` | `name` in file |
| Other functions | any other top-level function that needs no arguments | last in the list, under "Other functions" |

</div>


A function is called by the names of its arguments. `ctx` carries the size, the date and the saved values (`ctx.family`, `ctx.date`, `ctx.state`); `data` is the design's data. A function with a decorator above it (`@widget.render`, a timeline provider, an action) is not listed, so an ordinary script shows its widget once, not its `render` too. One that needs something else, such as `def city(name):`, isn't listed, because the app can't know what to give it; a one-line function that calls it is. That is also why a premade shows as its file's widget, not as `draw(f, data)`. A widget made in the Builder is a `draw(data)` file, so it is held as one, and stays editable on its own screen.

**Nothing qualifies:** the list says "Nothing here draws yet. A drawing function takes ctx and returns what to show. This one shows a word:", with the starter's two lines (`def face(ctx):`, `return ui.Text("Hello")`) and **New function**, which writes them to a file and chooses it. The button stays, and stands at the foot of the list also when the list isn't empty.

## 4. What the layer carries


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 4. What the layer carries, scrolls sideways" style="--tw:902px" markdown="1">

| | The file's whole widget | A single function |
|---|---|---|
| Planned updates | Yes, in the design's timeline | Redrawn at the design's own update times, with that time in `ctx.date` |
| Several displays (`ui.Screens`) | Yes: the layer shows the display due at each time | not applicable |
| Drawn by `draw(data)` | Yes: its values come through this design's | It gets the design's data |
| Settings | Yes, the file's own saved settings | It gets the design's settings in `data` |
| Saved values (state) | Yes, its own part of this widget's | Yes, this widget's (`ctx.state`) |
| Buttons inside it | Yes, the file's `@widget.action`s | Only actions the Builder view or that file declares |
| The Parameter typed in Edit Widget | Yes, as in any widget | Yes |

</div>


**Every kind is held one way.** The helper asks the code two things: the dates its drawing changes at, and its drawing at a date and a size. Tried with eight widgets inside a design under a text: Habits, Quote, Countdown and Dice (scripts), Day phases (several displays), Sun and Day progress (`draw(data)`), and a small `SCREENS` file whose rules read a value. Every planned date was kept (up to 29), and all 489 drawings were the same as the widget draws alone, once section 2's root settings were taken off both and the buttons' new names allowed for. That was the prototype. The built helper is held to the same eight in `tests/bridge/test_python_layer.py`: in seven designs each whose views the Builder's compiler wrote (alone, with a text over it and under a background of the design's own, with no theme and on Paper, and under a second Python layer), every date, size, reload, "stale after" and root setting, 4,074 drawings compared and none different.

**Planned updates.** The helper plans the code's timeline once a run and gives the dates to the design as one more value that changes by time (T-7930's `{"from", "value"}` steps). So `_timed_timeline` and a design's own `Screens.timeline` plan them as they plan any other (tried: Day phases' 29 dates inside a design with two displays). In a design with one display, a script's dates past 24 hours are kept too (Quote plans 7 midnights). *That needed a change this note said it didn't:* a value's changes stop at 24 hours, so Quote kept 1 of its 7. `_time.py` now lets this one value's dates past, and hands an entry the Smart Stack score the code gives. In a design with several, only the next 24 hours are, because the design's own switches are planned no further; the next run adds more. The byte, memory and entry budgets drop the farthest first. The reload asked for is the earlier of the two ("never" only if both say never). A widget with one entry and no policy asks for nothing, so it doesn't make the other ask now. The design's "stale after" wins; if it has none, the script's is used, from the time the script says its values were read. What a single function reads outside is asked for again in 15 minutes, as a data function's is; a whole widget says when by its own timeline.

*A limit:* a script's drawings are made as the design's timeline comes to them, after its timeline is planned. One whose timeline provider changes a value of the file between two entries, and whose render reads that value, draws every entry with the last one's. Such a script should put the value in the entry's state (`widget.entry(date, state)`).

**A widget drawn by `draw(data)`** needs the values its output binds in `pywidget.json`. Choosing it adds each of them to this design's own values, by the same reference, under its name or the next free one (`temp`, `temp_2`). The compile request carries the file's own `bind`, the compiler writes which of the design's values each name is, and the helper hands them over under the file's names. So saved samples, kept data, network rules and times work as they do for any value, and the bridge does not change. A field of the file's `SETTINGS` takes the design's setting of that name, else its default. Past 64 values or 16 sources (`app_manifest.py:387-390`) the choice is refused, naming the limit.

**Settings.** A script finds its settings by its widget's key (`_premade.py:474`, `ProjectSetup.swift:1-40`). The compiler writes the name of the widget the file itself draws, taken from the app's list of the project's outputs, so a Get copy's Setup page keeps working. Before a tap's action, the plan and the drawing, the helper gives the script's widget the run's key with that name as its last part (this note first said "when the layer is first drawn"; a script reads its settings while it plans, and Dice in its Roll). It can't do this on load: the run's key is set only after the view has executed (`widget_tree.py:438-445`). If the file draws no widget of its own, the script gets the layer widget's key, and only then do the design's fields and the script's settings share one `premade.json` (`BuilderSettingsFields.swift:11`): one key, one value, last save wins.

**Saved values** live with the widget the layer is in (`widget_tree.py:438-445`). A whole widget's values are one entry of the widget's, named by the file's path from the view that holds it, as the view writes it, and the widget's own name in the file (`"habits.py/widget": {...}`, `"art/shapes.py/circle"`). For a design at the project's top, where the Builder puts it, that is the path in the project; the widget by itself runs a copy of the view and its files in another folder, with nothing always there to say where the project begins, and gets the same names this way. So two files that both keep `count` never mix; a design's own names have no dot, so none can clash. The widget's name is always there, also when it is the file's only one: a second widget written beside it tomorrow leaves the first's values where they are. No design was ever saved under the shorter name this note first gave (`"habits.py"`), so nothing is moved. A file that is renamed starts empty. A new Builder widget starts empty, so a counter that had reached 12 in the script's own widget starts again. Keeping the old widget's name so its values stay is a follow-on, not this line.

**The widget's name in the file,** which its values and its buttons go by, is the one the design chose it by, and nothing else in the file has a say. A phone keeps both, so this is settled once:

- The values and the buttons stay when the widget is moved up or down in the file, when another is written beside it, and when it gets a second name, above or below (`main = circle = ui.Widget(…)`).
- A widget that is renamed and keeps its old name too (`circle = disc`) is still the one the design names. Renamed without it, the design's widget is gone: the layer says so, and chosen again by the new name it starts empty.
- A name that comes to hold another widget gives that one the values. Two layers that chose one widget by two names keep a set of values each.
- A design that names none (`""`) has the first name the file gives its one widget to go by, and a second name written above that one moves it. So the list writes the widget's name also when the file has only one (step 8), and `""` is only read.
- A single function's file has its buttons under the file's name alone. Where two of its widgets both declare `go`, the first in the file is the one that runs.

**Buttons.** An action must exist when the view file is executed, because actions run before anything is drawn (`widget_tree.py:660`). So the helper adopts the file widget's actions as it loads, at the top of the view, and gives the code's buttons the same names as it draws them. A name says whose the button is and nothing else, so it stays the same whatever else the design holds and in whatever order its layers load; a tap may come from a drawing made before either changed.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 4. What the layer carries, scrolls sideways" style="--tw:640px" markdown="1">

| The button `go` of | Its name in the design |
|---|---|
| a whole widget, `widget` in `habits.py` | `habits-widget.go` |
| a function of `habits.py` | `habits.go` |
| a whole widget of a file in a folder, or of one whose name has more than a–z, 0–9 and _ in it (`art/habits.py`, `my clock.py`) | `habits-1829253408-widget.go`, the number made from that same path |
| any of these past 64 characters, or taken (an action `Go` beside `go`) | the file's name cut to 16 letters, a number for its path, a number for the widget and the action, and as much of `go` as fits |

</div>


The design's own names have no dot, so none can clash. A tap on a button whose file is broken or gone, whose layer was taken out, or that the file no longer has runs nothing and changes no saved value. The widget is drawn again as it is now, with the layer's own words where its file is broken, and the log says "The tap on 'go' ran nothing: habits.py stopped: SyntaxError on line 12". A design that no longer holds any Python treats such a tap as it does one on any button taken out of it: the run ends with "no action", and the widget keeps its drawing. `pywidget.refresh` keeps its name (tried: renaming it fails the run). A `state_action`, which the widget applies without running Python, only reaches the top level of the saved values, so inside a layer it runs as an ordinary action: the tap still works, and takes a run. For the same reason a whole widget's `ui.Text.state` and `ui.WhenState` are read as the layer is drawn, not by the widget, and its `ui.set_link` can't work there. A single function keeps the widget's own values, so its file's rules, texts and links stay as they are. Tried on the Mac: two files that both keep `count`, in a design with a `count` of its own; each tap changed only its own.

**Each file is on its own,** as it is when it is a widget by itself. Its layer is given the design's values and saved values as copies, made for each drawing, so code that sorts a list in place or takes one out changes nothing for the next size, the next layer, the next update or the design. A list or an object is copied when the code first reads it, and once however often it is held, so data that points back at itself does so in the copy too. Its additions to `sys.path` and the project's modules it imports are its own too, put in place while its code runs and taken away after, also when it fails: two folders that each have a `helper.py` get the one beside them. The standard library, the packages and PyWidget's own modules are shared by all the files of a run. This holds where PyWidget draws the widget; the widget by itself refuses a file of the project as an import, as it always has, and is moved to PyWidget (section 6's last row).

## 5. Sizes, Lock Screen, preview

- All eight families. A function is called at every size the widget offers and must handle it. A whole widget is called only at sizes it declares; elsewhere the layer is empty, and a line under its row says so: "Draws only at Small, Medium and Large. At other sizes this layer is empty."
- The code is told the widget's size, not the layer's box. A small box in a large widget still gets "large". The row says so.
- Lock Screen sizes follow the same rules. A message there is the short form (section 6).
- **The canvas** runs the view as text, and that text had no `__file__`, so the path line stopped the whole drawing: `NameError: name '__file__' is not defined` (tried; a working folder alone doesn't help). Step 14, built on 22 December (T-11986), lets a text run name the file it stands for (`source.path`); that way the canvas draws the same bytes as the file on disk. It then finds the project's folder, the code's own files and its saved pictures, as the widget does.
- **When the design holds this layer**, a canvas run has the network off (`noNetwork`, which refuses `net`, `http`, `urllib` and plain sockets alike: tried), the widget's own key, so its settings show, and the app's 5 seconds, not the canvas's 30, so code that never ends stops soon. It draws the last saved code. A design without the layer keeps today's run.
- **The network is off** because the canvas draws again at every change: moving a text would send the person's request, on their key, each time. **Run it now**, a row of the layer, runs the whole widget live once (`BuilderWholeRun`) and shows that drawing until the next change.
- A preview that may run blocks only (`builder_run.py`, imports limited to `pywidget_ui`) gets no loader and a plain "Python" box. The Projects page's sample drawings leave a design with this layer out, as they do any code widget (`ProjectSampleRuns.swift:8-10`).

**Code that needs the app**, such as a script that asks a web service for a picture with the person's own key, saves the PNG and draws it. It works, and this is what the person sees:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 5. Sizes, Lock Screen, preview, scrolls sideways" style="--tw:960px" markdown="1">

| Where | What runs | What the person sees |
|---|---|---|
| Run, in the editor | All of it, with no time limit | The picture is made and saved in the project, and the widget gets it when the run ends, also when the run failed or was stopped. If they typed in a file of the project while it ran, it goes when they leave that file |
| A button on the project's Page | All of it, for up to 30 seconds | The same, with the Page still open. Taps that wait for each other go once, after the last. If the widget can't take the file, the Page says why |
| The canvas | All but the request | The picture it saved last; with none, whatever the code draws for that, or "habits.py uses the web. Tap Run it now to see it." |
| Run it now | All of it, for up to 5 seconds | The live drawing, or the words that it ran out of time |
| PyWidget redraws the widget (it is open, or iOS lets it refresh in the background) | All of it, for up to 5 seconds, about 4 of them for the request | The new picture if the service answers in time, else the one saved last |
| The widget by itself | None of it. A widget can't read the person's keys, send a request with a body or save files (`lane.py`), so the send gives the whole widget to PyWidget | The last drawing, until PyWidget redraws it. The design's other layers wait too, and Where It Runs says why |

</div>


If they leave PyWidget before the run ends, the run waits with it, and the widget gets the picture after they come back (read, not tried on an iPhone).

So such code is written to make the picture in Run or from a Page's button, save it beside itself, and have the layer draw the saved file; then every row above shows a picture. The docs page and Edit with AI's rules say so (step 8). A picture must be a PNG of at most 1 MiB and 1.5 million pixels, and today a larger one draws nothing and says nothing; section 6 gives it words.

What a widget can do by itself: ask a web address for text with `pywidget.net`, in about 1 second (at most 1.25, tried; not 3), and draw a picture at a plain web address with `net.image(url)`, from the copy PyWidget fetched for it.

## 6. When it goes wrong

The message is drawn in the layer's place in secondary ink. The rest of the widget draws as usual. The full traceback goes to the log. It replaces whatever the layer drew before.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 6. When it goes wrong, scrolls sideways" style="--tw:640px" markdown="1">

| What happens | What the person reads |
|---|---|
| The function raises, whatever kind of error it is (a cancelled `asyncio` task too) | face() stopped: KeyError: 'temp'; face() stopped: ValueError on line 12 |
| The file fails to load | habits.py stopped: SyntaxError on line 12 |
| Returns nothing, or not a view | face() didn't return a view |
| The file, or the function in it, is gone | habits.py isn't in this project; face() isn't in habits.py |
| No widget in the file, or several and none chosen | habits.py has no widget; shapes.py has 2 widgets: choose one |
| Returns a view a widget can't show (unknown button action, two tap links, one name both for a button that runs something and one that opens something, more than 2,048 buttons of one name, too large) | face() drew something a widget can't show: (the rule's own words) |
| Draws a picture file that is missing, isn't a PNG or is too large | art.png is 2.1 MB. A widget's picture can be 1 MB at most |
| Asks the web on the canvas | habits.py uses the web. Tap Run it now to see it (from step 8; "Tap Test" before it) |
| Never returns | On the Home Screen, no message: the run is ended and the widget keeps its last drawing. On the canvas: habits.py didn't finish in 5 seconds |
| Imports something the widget itself can't use, calls what only PyWidget has, or its web request is cut short by a limit only the widget has | No message: PyWidget runs the widget instead (section 5) |

</div>


Inline sizes read "face() error"; the circle reads "Error". The returned tree is checked before it is placed: these checks would otherwise fail the whole widget (`Widget._check_trees` and `ui.validate` in `pywidget_ui`).

**Decided as it was built (step 3).**
- *The last row was imports alone.* A widget moves to PyWidget for all three, but for a cut request only when its run hands over no drawing (`LaneChoice.judge`, T-11960). A message is a drawing, so it would have kept a slow website's layer in the widget for good. Such a run ends with the code's own error: the widget keeps its last drawing, and the message is PyWidget's to draw.
- *A failure is drawn where it happens.* A function that fails at one size gives that size the words and the others their drawing. The backmost layer stays the backmost when it fails, so nothing over it changes.
- *A message a website's bad answer left is not left standing.* The run asks to go again in 15 minutes, also for a whole widget, whose own timeline would have asked and now can't, and also when the file read it as it loaded.
- *The words:* at most 240 characters: the kind of error, then its text or its line. Anyone sees a Home Screen, an error's text may quote what the code read or was given, and no rule tells a password from a word (`'hunter2' is not a valid password`). So the text is said for three kinds only: the errors PyWidget defines, `ViewTreeError` and those of `pywidget.errors` (a `ValueError` that `pywidget.net` raises is not one); Python's `AttributeError`, `ImportError`, `IndexError`, `ModuleNotFoundError`, `NameError`, `RecursionError`, `TypeError`, `UnboundLocalError` and `ZeroDivisionError`, whose words name the code; and an error whose whole text stands word for word in the held file's function that failed, as in "KeyError: 'temp'" or a sentence the code raises. Any other is its kind and the line of the held file it came through, "ValueError on line 12", or its kind alone where it came through none. The log has all of it, as it does for any widget's error.
- *What such a text leaves out:* it is said as far as the first thing in it that may be private. A web address is its host and nothing after it ("GET api.example.com..."), and none at all when it may hold a login. The text also ends at a path, with or without an address before it, and at any other slash or # inside a word with three characters after it, so "km/h" stays; at a query; at a word such as token, password, header or Bearer, or key, pass, pw or pin before a colon or an equals sign; and at a long run of letters and digits. Where a secret ends can't be told, so nothing after one is said, and some harmless words go too. Only the first 400 characters are looked at, so a page-long text costs a drawing nothing.
- *What can still show:* any of those errors may quote a value, and one that nothing marks is then said. For example: a value handed to a view that can't take it; one used as the name of an attribute, an argument or a module ("'int' object has no attribute 'hunter2'", tried); one the code puts into a `TypeError` of its own; one typed into the very function that failed.
- *Lines and names:* an error of PyWidget's own views is said with its line: "face() stopped: line 3: …". A file imported by the held one is named: "habits.py stopped: SyntaxError in helper.py on line 1". A button's name reads as the file has it, 'go'.
- *Every kind of error is said,* also those Python does not count as ordinary: a cancelled `asyncio` task, `GeneratorExit`, a class of the code's own. Only a stop of the run is passed on, by itself or in a group of errors, and `SystemExit` with nothing wrong at the end of a file is no error.
- *One failure is logged once a run,* with its traceback, however many sizes and updates it is drawn at: the same kind of error from the same line is the same failure, whatever date or size its text names.
- *Button names are held to one rule over the whole widget:* a name both runs and opens in no two layers or updates, and the layer drawn later gets the words. A tree can have 2,048 buttons of one name, and all sizes and layers are one tree. The sizes or the layer that pass it say so. As with the bytes, the design's own buttons are not counted.
- *A picture* that isn't a PNG, is named by its whole path or has too many pixels has words of its own beside the two in the table. The widget by itself never says one is missing: it runs from a copy of the project, and a picture made since is only in PyWidget.
- *Too large* is for each drawing: the layers of a design share the 480 KB a widget may write, in the order they are drawn, and the one that passes it says how much was left. Sizes that draw the same count once. What the design draws besides is not counted, so a design at the very edge can still fail as a whole.
- *"Uses the web"* is said when the run has no network and the file asked for it at any time before it failed, by `net` or by a socket: as it loaded, as it planned or as it drew, and also when it caught the refusal and then had no widget, no view or no picture to show. Code that draws without the answer is drawn.
- *A whole widget's `ui.set_link`* only opens its address, and the log says so. Left as it was, the app would have applied the design's own rule of that name.

**Said to the app as well (T-13680).** A preview can be asked whether each layer drew, and is told the sizes and the kind of fault, with none of these words: [`bridge-contract.md`](bridge-contract.html) section 7, "Which layers drew". No screen asks yet.

**No time limit of the layer's own.** A drawing that came back is always shown. The 1 second share this note first proposed would have put "took too long" over good drawings: on a tester's iPhone, 12 of 21 widget runs PyWidget made in the background took over 1 second (the slowest 1.46) and every one drew. Nor could it stop code that never returns; only the run's own limit can: 2 seconds in the widget, 5 when PyWidget runs it. The one clock the layer shares is the timeline's: later dates stop being drawn at 0.8 seconds.

## 7. Old designs, older apps, places it can't go

- A design with no Python layer compiles to the same bytes as before. The goldens show it.
- **An older app** does not know the block; its reader says "The block “a block” is not one the Builder has.", or the layer's own name in place of "a block" when it has one (`design.py:144`, `BuilderDesignReader.swift:556`; tried with today's reader). The design file names only the catalog's major number (`design.py:496`), so it can't say "Update PyWidget" (`design.py:115`). Nothing is built for this: no public version exists, and the file is left alone and reads again in a newer app. Since step 4 both readers add "It may come from a newer PyWidget." By reading:
  - A design changed outside the app that it can't read turns the Builder off (`BuilderKeep.swift:10-12`, `395-399`).
  - A design unchanged since it was saved is not re-read by that check (`BuilderKeep.swift:310-327`); opening it in the Builder gets no tree (`BuilderDocument.swift:123-126`), so the code display opens instead: "The Builder can't read this widget's design."
  - An imported project: a design it can't read is not taken as a design file (`ProjectTransfer.swift:197-204`).
  - The compiled view itself needs `ui.python_file`; an app without it fails the widget's run, naming it.
- The catalog minor is 45 (step 4). Lines that take the same next number at the same time are no clash (`catalog.py`, T-7956).
- **Rename.** A function or a file renamed in the app is followed (step 6). A file renamed outside it shows "isn't in this project", and choosing it again mends it. Its saved values start again either way, and a renamed widget's do too, for both names are in the entry they are kept under (section 4).
- **Pro.** The layer, its buttons and its rows are free, with no mark (an Investor, #503 c7778992550, 12-16: "please don't refer to anything as a Pro feature from now on"). The picker must not ask `BuilderFunctionAccess`, which the Button's function row does.
- **ADR-008 s10** says the block compiles to "one import and one call". Since T-7985 project code is run by path. Proposed dated line for that section: "The block loads its file by path through `ui.python_file` and may carry a whole widget (docs/design/code-layer.md)." Not edited here.

**Inside a List row, a Board cell, a Button's face or an Animation's frames.** All four compile their pieces to ordinary calls (a row is `list_row_1(item, i)`), so a view function can go there: it is called for each row, cell or frame with that item's values in `data`. That is step 17, built 26 December (T-13485): the item's fields go over the design's values, and a field of a settings list that the item lacks is missing, never the setting of that name. What a holder can't hold is found when the function has drawn, by `_layer.py`, and said in the layer's place.

**What it can't hold, and why.** Nothing else in this note is turned away.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 7. Old designs, older apps, places it can&#x27;t go, scrolls sideways" style="--tw:960px" markdown="1">

| | What the person reads | Why it can't be done |
|---|---|---|
| Itself, or a widget that holds it | A widget can't hold itself | It would draw itself for ever |
| A whole widget in a List row, a Board cell or an Animation's frame | A whole widget can't repeat in a list. Choose a function that draws one row | A widget has one timeline, one set of saved values and one of each button; a row, a cell or a frame is drawn many times |
| A drawing with a button in it, inside a Button's face | A button can't hold another button | iOS gives a place on a widget one tap |
| A Page, a Control or a Live Activity | This has its own place on the phone. Set the widget's tap to open the Page | iOS draws each of them somewhere other than in a widget |
| A file that draws nothing | This file draws no view. Use it as a data function | There is nothing to place, and it already feeds any layer as data |
| Code that waits for an answer (`input()`, a prompt) | The error, in the layer's place | A widget is drawn with nobody there to answer. Ask in Run or on a Page and save the answer |
| Someone else's code, on the community canvas | “Clock” draws your own Python. A shared design can't hold it. You can share the project as a file instead. | PyWidget runs nobody else's code until they choose Make It Mine, so `community.py` refuses the block |
| Video, sound, scrolling, typing | none | iOS shows no widget that can. The code draws what `pywidget_ui` can draw |

</div>


## 8. Build steps

One commit each. The numbers are the draft's, so 9 to 13 stay T-11692's; 14 to 17 are new, and the order is at the end of this section. A letter stands for a folder:

**B** `pywidget/python/pywidget_builder/` · **U** `pywidget/python/pywidget_ui/` · **R** `pywidget/ios/App/Runtime/_pywidget_runtime/` · **A** `pywidget/ios/App/` · **S** `pywidget/ios/Shared/Bridge/` · **C** `pywidget/ios/Core/Sources/PyWidgetCore/` · **T** `pywidget/tests/` · **X** `pywidget/ios/Tests/` · **D** `documents/app/` · **P** `pywidget/docs/design/`

**Step 1 (T-10029): a drawing is made once an update, not once a size. Built, 12-22.** `Widget.entry` draws for the first size. If that drawing never asked which size it is for (`ctx.family`), it serves them all and is written once, as the entry's `view`. A widget that names fewer than the eight sizes (T-9428) writes them beside it (`families`). A drawing that asks is made for each size, as before. The compiler and the goldens don't change. `bound.py` does in one thing: a design that keeps a day of updates would also have asked for its next run a day later, so one that reads outside data now asks 15 minutes on (`bound.reads`; `documents/app/timed-screens.md`, "When a widget made of blocks asks to run again"). `premades-in-builder.md:116`'s plan to change every compiled design is not needed.

*Built another way than the draft in one place, the app's reader.* The draft gave the `view` to each named size as the entry is read (`ViewTreeEntry.init(from:)`), so that no later reader changes. `ViewTreeEntry` keeps `families` instead and answers by it when it is asked for a size (`root(for:)`): a later update writes only what differs from the first, and those parts are put back after the entry is read, so a view given to eight sizes there would be put back eight times in every update. A size the entry does not name still has no view, and an extra-large one takes Large's. Code that took a size out of the raw file reads either form now: in Python `pywidget_ui._same.by_size`, in the Swift tests `BridgeTests.views`.

The updates a design keeps, measured on the Mac with the built code, the drawing clock counting processor time:


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 8. Build steps, scrolls sideways" data-n="2" style="--tw:740px" markdown="1">

| Design | Planned | Before, at 8, 7 and 3 sizes | Now, at 8, 7, 3 and 1 |
|---|---|---|---|
| Day progress | 17 | 1, 1, 8 | 17 |
| Sun | 13 | 1, 1, 2 | 13 |
| Day phases | 29 | 6, 7, 18 | 29 |
| Clocks | 3 | 1, 1, 2 | 3 |
| Countdown | 2 | 1, 1, 2 | 2 |
| The study's Habits, with its midnight | 2 | 1 at 8 | 2 at 8 |

</div>


All 317 drawings compared, size by size, are the same as before. One update of the study's 37 whole copies falls from 7,004 KB to 874 KB (the scripts write 659 KB), and the three too large to draw now fit; so do the three survey designs `study_layers.py` left out for their size (76, 94 and 111 KB). One redraw of the study's Habits takes 16 ms of the Mac's processor time and writes 96 KB, where the script takes 4 ms and writes 26 KB; it was about 120 ms and 765 KB.

**Not every design keeps every update.** The run's limits did not change (480 KiB written, 4 MiB held, 0.8 s of drawing), and the updates farthest ahead go first. Sun only just fits: by itself, with a saved place, its 13 updates hold 4,068,971 of the 4,194,304 bytes a run may, and inside a design with a text over it 4,172,251 (the trial's figure, not measured again). Weather with a forecast keeps 12 of 13 in Fahrenheit, 51,643 bytes over at the last, and all 13 in Celsius. Clocks with no next shared hour keeps 37 or 47 of 61, 58 of which draw nothing new: its data steps a hidden date every minute ([`premades-in-builder.md`](premades-in-builder.html), Clocks). A design inside a code layer has less room than these by whatever stands around it.

A rule for all eight sizes only was tried and dropped: take one size off Day progress and it fell back from 17 updates to 1.

*Not measured:* the 0.8 seconds of drawing on an iPhone, which is slower than the Mac and may leave more of the farthest updates out. *Not changed, and now stricter than they need be:* the Builder's own limits that count a copy of the tree for each size (a Pattern's and a Shape's share of the points, a Board's cells, the 500 rows How many counts), and the study's sample drawings, still written once for each size.

- Files: U`__init__.py` (`RenderContext`, `Widget.entry`, `Entry`; `_check_trees` reads a shared tree once), `_validate.py`, `API.md`; `pywidget/ios/Shared/TreeTimeline.swift`; P`viewtree.schema.json`; `pywidget/tools/study_layers.py` (three widgets leave `LEFT_OUT`: they fit); D`timed-screens.md`, D`gallery.md:194`, P`premades-in-builder.md:52, 54, 116`, which describe the fault as it is today; one sentence in D`builder-blocks.md`.
- Tests: T`dsl/test_timeline.py` (never asked, asked, fewer sizes), T`bridge/test_bound.py`, `test_timeline_t7930.py`, T`test_viewtree.py`, T`widgets/test_study_layers.py`; the table's counts pinned in T`widgets/test_premade_builder.py` (its Clocks test pins 1 today), whose helper T`widgets/premade_builder.py:280, 308` must read either form. X`TreeTimelineTests.swift`: the named sizes get the view, others none, extra large takes Large's. By reading, these take a size out of the raw file and must read either form too: X`BuilderCompileRunTests.swift:86, 136`, `BuilderBindingsTests.swift:84`, `BuilderListBlockTests.swift:50`, `BuilderSavedStateTests.swift:44`, `BuilderTimelineTests.swift:235`, `PremadeDesignsTests.swift:101`.
- T-11702 repeats the study with `copy_trees.py` and `by_hand.py`; both read either form since this step.

**Step 2 (T-12506): the helper. Built, 12-23.** `ui.python_file`, `layer`, `ground`; the code's dates as one more value; the size and the date for functions; a widget that holds code runs with no data function. A held file may itself be a Builder view that holds Python (tried).
- Files: new U`_layer.py`; U`__init__.py` (one lazy function: 751 of the file's 32,000 tokens are left), `__init__.pyi`, `API.md`, `_time.py`; R`bound.py`, `widget_tree.py`.
- Tests: new T`dsl/test_python_layer.py` and T`bridge/test_python_layer.py`; T`dsl/test_module_size.py`.

**Step 3 (T-12506): failures in place. Built, 12-23.** The tree and its picture files are checked before the drawing is placed, and a run says whether it has the network (`data_test.net_refused`). What section 6 left open and how it was settled is there. On the Mac the checks take about 0.2 ms a drawing: 7 ms of Quote's 32 drawings, in a run of 35. Keeping each file on its own (section 4) adds about a tenth to a run that draws much: two functions, each with a helper of its own, at 8 sizes and 30 updates, took 159 and 167 ms of the Mac's processor time before it and 182 and 176 after. A function that reads a long list pays for a copy of it at each size and update. Not spared (T-12836): a function that changes its list would change the next size's drawing, and a test pins it. On Python 3.13, a function that asks its size, at 60 updates and 8 sizes, took 0.4 s for 500 rows and kept all 60 updates; with 2,000 rows 48 or 49 were kept, and with 10,000 rows 12 or 13. One that asks no size pays once an update: 0.70 s for 10,000 rows, all 60 kept.
- Files: U`_layer.py`; R`bound.py`, `data_test.py`.
- Tests: the same two new files, a case for each row of section 6 (the canvas's "didn't finish in 5 seconds" is the app's to say: step 7).

**Step 4 (T-12604): the block. Built, 12-23.** What a saved design holds and how each layer is written are in section 2. The refusal in a List, a Board, a Button and an Animation reads "The block “Days” can't hold a Python layer. Move it out, or draw the whole list in your Python."; a path "names a file the Builder can't use. It takes a .py file inside the project." The path rule's values are one table both readers are tested on (`python_names.json`). Edit with AI is not told of the block until step 8 (`catalog.AI_UNTOLD`), and a canvas that runs no code of the project draws "Python" in the layer's place. The compiler checks nothing on the disk: a link that leads out of the project is still the finder's to leave out (step 7), and with no finder yet nothing hands the compiler any `code`. *Seen by reading:* a design whose Python layer draws a ready-made row's credit beside a layer of its own that needs the same credit has the line twice.

The plan was: the catalog's row, both readers, the compiler (`compile_design(…, code=…)`), goldens, and the reworded "is not one the Builder has". Refused in shared designs, and in a List row, Board cell, Button face or Animation until step 17 (built 26 December, T-13485). A Button and a Board already have a list of what they refuse; for a List and an Animation the refusal is a new rule in both readers.

*The path is this step's to check, and nobody else's.* `ui.python_file` runs whatever path the view hands it: tried, `../out.py`, a whole path and a link to a file outside the project all run. So both readers refuse (`bad_setting`) a `file` that begins with "/" or "~", has a part that is empty, "." or "..", holds a backslash or a control character, or doesn't end in ".py". A link inside the project may still lead out of it, and only the app sees the disk: the finder that lists what the compiler may write (step 7) leaves out a file whose real path is outside the project's folder, so the compiler writes the "isn't in this project" message for it. Both rules want a test of their own. A Button's own function can only name a file beside the view (`_check_functions`), but one that is a link out of the project runs there too (`RUN_ACTION`, by reading), and the finder's check covers it.
- Files: U`_layer.py`, `__init__.pyi`, `API.md` (`sizes` and `background`); A`Builder/BuilderMoves.swift` (no move puts the layer where the reader refuses it); new B`blocks/python.py`; B`blocks/button.py`, `blocks/board.py` (those two lists); B`catalog.py`, `checks.py` (its random designs are drawn with no project, so they leave this block out), `compiler.py`, `design.py`, `goldens.json`, `community.py`; C`BuilderDesignReader.swift`; `pywidget/docs/guide/builder-limits.md`.
- Tests: T`builder/test_compiler.py`, `test_design.py`, `test_community.py`, `test_limits.py`, `test_theme.py`; T`dsl/test_ai_edit_builder.py`; T`fixtures/builder_blocks_split.json` (from T`test_builder_blocks_split.py --write`); T`bridge/fixtures/builder_blocks/cases.expect.json`, `python_names.json` and `migrated/`; T`builder/test_button_group.py`, `test_board_layers.py`; T`bridge/test_python_layer.py`; X`Core/BuilderButtonFaceTests.swift`, `BuilderCompileRunTests.swift` (counts the goldens), `AIEditBuilderTests.swift` (quotes the old sentence), `Core/BuilderDesignReaderTests.swift`, `Core/BuilderThemeTests.swift`.

**Step 5 (T-12604): whole widgets. Built, 12-23.** The runtime's half came with steps 2 and 3: the timeline, the displays, the `draw(data)` values, the settings key, the buttons and the saved values, with the tests this step first named (section 9's parity, a design with displays of its own, a tap and what it saves, two files that both keep `count`). This step is the compiler's: it writes `bind` and `output`, and the file's `SETTINGS` fields into the view (section 2). The compile request has no `code` yet, so in the app nothing changes until step 7. *For step 7:* the view says what the file's output bound when it was written, so a change to that output in `pywidget.json`, or to the file's `SETTINGS`, has to write again each design that holds the file.
- Files: B`compiler.py`, `blocks/python.py`.
- Tests: T`builder/test_compiler.py`; T`bridge/test_python_layer.py`: the parity again, with the views the compiler writes in place of the test's own. The compiler's tests run it too.

**Step 6: rename follows the layer.**
- *Built, 12-24 (T-12657), read by Idris.* Renaming a function in the app renames it in every layer that names it in that file, one size's own setting too, and the sheet lists each as a place ("Draws face"). A size that names another file but takes the layer's function name keeps that name, written out for it. With the Builder off the rename is refused where a layer draws the function, as it is for a button's. The views are compiled from the text about to be written (`texts`), so the next opening of the project writes nothing.
- *A file's own rename* (which this note first left to a new choice of the file): the designs that name it follow, right after it (`rename.follow_file`, `BuilderRename.follow`). Not in a project whose Builder is off or whose files were changed outside it: there the layer says "isn't in this project".
- *Decided: the saved values don't move.* They are kept under the file's path and the widget's name, in every widget placed on the Home Screen, so a renamed file's whole widget starts empty, and Rename File says so first, only for such a file (`BuilderPythonCode.drawsWidget`). Nothing takes the old values out: with its old name back, the file has them again as they were at the rename, and what was saved under the other name stays there. A function's layer has none of its own.
- Files: B`rename.py`, `project_code.py`; R`builder_run.py`; S`BuilderRunRequest.swift`; A`Builder/BuilderRename.swift`, `PyWidgetApp.swift`; P[`bridge-contract.md`](bridge-contract.html).
- Tests: T`builder/test_rename.py`, `bridge/test_builder_run_function.py`; X`BuilderPythonCodeTests.swift`.

**Step 7: finding the code, and the canvas.** The finder (it leaves out a file whose real path is outside the project: step 4), the compile request, the wider scan pattern, a canvas run that names its file with the network off and 5 seconds, and the Projects page leaving the layer out. Run on a file in a folder names its file too (`PyWidgetApp.swift:1886`), or a picture "beside the file" could not be saved from there.

*As built, 12-24 (T-12657), read by Idris:* the finder is Python's (`pywidget_builder/project_code.py`), because the compiler and the rename need the same answer; a compile request only names the project's folder (`root`, contract v5.43). `BuilderPythonCode.swift` keeps the canvas's side: while the canvas is in front and its design has a Python layer, it looks once a second at the dates of the files those layers read, and draws again when one changed. A thread the code starts as a daemon goes on after its drawing and after the Builder closes, one more at every drawing: its network stays refused and it can start no thread, but it takes time and memory. Any preview has this already; the canvas only draws more often. The canvas's run is the view's own, and **Run the widget** (`BuilderWholeRun`) stays the live one, with the network. Run on a file in a folder names its file (`ConsoleModel.runRequest`). *Left:* the send's scan for such a file's own imports (`BuilderButtonFunctions.modulePattern`), which waits for T-11441, the line that holds that file.

*Export, import and backup: built, 12-24 (T-12657), read by Idris.* The `.py` files in a project's folders travel at their paths (`ProjectStore.folderFiles`, one list for `sources/`, which T-11833 carried first, and every other folder). A second file whose name differs only in case gets a number, as at the top, and a project still counts as already here for a backup made before its folders were carried (`ProjectBackup.prints`). The page of a project from someone else lists them all. A picture beside them still doesn't travel, so a layer that draws one says it isn't in the project after an import.

*Also this step's, from the review of step 4 (by reading):* a project's export and backup listed only the files at its top (`ProjectStore.files(in:)`), so a design that names `widgets/clock.py` would have travelled without it, and nothing said so (built, above); an import may rename a file ("Utils.py" beside "utils.py" becomes "utils 2.py") while the design names the old one. And one name can be written in two Unicode forms (é as one character or two), which the compiler takes for two files: the finder and the design have to use one form for the path, as for a function's name.

*An import that is not made yet: built, 12-24 (T-12657)* (found in T-12506's second review). In the widget by itself every import is lazy (`-X lazy_imports=all`), so a held file that imports its view from another file (`from base import widget`, a function, `SCREENS`, `draw` or `SETTINGS`) read as if it had none, and drew false words such as "habits.py has no widget". Now the runtime makes that import when it needs the name (`_File.value`), as code of the file's own, so the widget's rule for who may import what still holds: the widget by itself is refused the project's other files, and PyWidget draws it. An import the drawing never needs stays unmade there, as in any widget; PyWidget makes every import at once, so one that is missing is said there.
- Files: U`_layer.py`; new A`Builder/BuilderPythonCode.swift`; A`Builder/BuilderButtonFunctions.swift`, `BuilderKeep.swift`, `BuilderCompile.swift`, `BuilderCanvasModel.swift`, `BuilderWholeRun.swift`, `BuilderPreviewView.swift`, `BuilderFunctionScreen.swift` (since T-13111, 2026-12-25: deleted, its run is in `BuilderCodeFunction.swift`, see [builder-one-code-editor.md](builder-one-code-editor.html)); A`Projects/ProjectSampleRuns.swift`; A`PyWidgetApp.swift`; S`BuilderRunRequest.swift`; R`builder_run.py`; P[`bridge-contract.md`](bridge-contract.html).
- Tests: new X`BuilderPythonCodeTests.swift`; X`BuilderButtonFunctionsTests.swift`, `BuilderCanvasTests.swift`, `ProjectSampleRunsTests.swift`, `SendLaneTests.swift`, `ProjectStoreTests.swift`; T`bridge/test_builder_run.py`.

**Step 8: what the person sees.** Rows, picker, **Run it now**, the Add menu, Edit with AI's rules, the docs. The list writes a widget's name in `function` also when it is the file's only one (section 4).

*The tap link, size by size: built, 12-24 (T-12836)* (found in T-12506's second review). `ground` kept a link or took it off whole. Where the backmost layer linked at Small only and the next layer's one drawing at every size, Medium and Large had no link, and now have the next layer's; the same when the backmost layer puts its link in a `When` of its own. A design with its own link at Large only took the code's off at every size, and now does at Large. Its tests are in T`bridge/test_python_layer.py`.

*Also from the review of step 4: built, 12-24 (T-12836).* Edit with AI took a design that holds this layer, so a request could change it, drop it or add one unasked. The app now holds the layer as it holds an Animation (A`AIEdit/AIEditPythonLayer.swift`, asked in `AIEditBuilder.designProblem`), and `firstTurn` tells the model. *Still open:* a look on a phone at the limits of the one background (section 2).

*Since T-13680 (12-30, partial):* Edit with AI may add the layer, with a reason or when asked, and the app draws it before it is kept. One that was there before the request is still the person's: it goes, or draws something else, only with their own words from that request. The rules tell Claude of the block in their part "python" alone, so `catalog.AI_UNTOLD` is empty; what a person set by hand in it (`pieces`, `settings`) is in `AI_UNTOLD_SETTINGS`. The page for readers is `documents/app/ai-edit.md`, "A Python layer from Edit with AI".

*The person's background on a layer that fills the widget (decided by Maren, 24 December. Built, 12-24, T-12836; not seen on a phone yet).* It fills the widget to its edges, and the code's own shows nowhere. As step 4 had built it, the person's colour was a box inside the margins, and the code's stayed round it as a rim 16 points wide.



- *Why.* The code's background stands behind the whole widget, so a colour that takes its place stands there too. Drawn from two compiled designs, the rim reads as a mistake in light and in dark: a square box fights the widget's round corners, nobody who picks green asked for a blue frame, and no row says where it comes from. Whoever wants a frame can still have one: a colour on the widget and another on the layer.
- *What stays.* A background on the widget is the widget's, and the layer's colour is then a box inside it, for the person chose both. A layer with a size, corners, an outline, a shadow or a turn keeps its colour in its box; so does one shown at some sizes only (`grounds`), and one in front of another Python layer that fills the widget (`place`). The code's margins setting stays the code's. A colour from data that is no colour leaves the code's.
- *How it is built.* U`_layer.py`: `layer(background=)` also takes a paint, or None for the code's own. `place` gives that paint to the layer's drawing at each size in place of the code's: it is the widget's when the layer fills the widget and is the backmost, and in its box when another fills behind it. It holds at every Home Screen size, also where the code fails or draws nothing. B`blocks/python.py`, `paints`: when `grounds` is true and the widget has no background of its own, fixed or from data, `make` writes the layer's colour or fade in the call, `background=<w.fill(…)>`, and with one from data `background=bound_ink(data['tint'], <the layer's own, or None>)`, instead of `background=False`. B`compiler.py`, `look`: the layer's look leaves that colour out (`own_look`), or it would be drawn twice; so the theme's rounded corners no longer cut it.
- *What to know.* On the Lock Screen such a colour is not drawn, as iOS draws no widget's background there. A widget with Lock Screen sizes only keeps the colour in the layer's box.
- *Its tests.* T`bridge/test_python_layer.py`: `test_a_layer_that_fills_gives_the_widget_its_background_and_one_with_a_size_keeps_it` (one paint, the widget's, in the person's green; with a background on the widget as well, both are drawn), `test_a_background_from_data_takes_the_place_of_the_codes_only_when_it_is_a_colour`, and two that begin `test_a_colour_given_to_a_layer`. T`builder/test_compiler.py`: `test_a_colour_given_to_a_layer_that_fills_is_the_widgets_unless_the_widget_has_one`. No golden design has such a layer, so none changed.

*The words* are in [`code-layer-words.md`](code-layer-words.html), a table for each place. Two built sentences changed for this step (T-12836): "Tap Test to see it" is now "Tap Run it now to see it" (U`_layer.py`, `web()`, and its tests), for Test is a play sign with no word on it; and the community's refusal is now "“Habits” draws your own Python. A shared design can't hold it. You can share the project as a file instead." (B`community.py`, `PYTHON_WORDS`).
- Files: a new rows file beside A`Builder/BuilderPatternSection.swift`; A`Builder/BuilderPalette.swift`, `BuilderRowFacts.swift`, `BuilderAddPopover.swift`, `BuilderMoves.swift`, `BuilderCanvasView.swift`, `BuilderLayerRow.swift`; A`AIEdit/AIEditBuilder.swift`; `pywidget/ios/Localization/Localizable.xcstrings`; D`builder-blocks.md`, `builder-canvas.md`, `edit-with-ai-reads.md`.
- Tests: X`BuilderAddConnectTests.swift`, `Core/BuilderRowFactsTests.swift`; a UI test; the screenshots of section 9.

**Steps 9 to 13 are T-11692's**, in hand in another session: keep a piece to a shape, a text at full size, a timer between two dates, VoiceOver, hide while locked, then `copy_trees.py` again. Build none of them here.

**Step 14 (new; built on 22 December, T-11986): a text run may name the file it stands for** (`source.path`). The run gets `__file__`, and the file's folder first on `sys.path` when it has no working folder.
- Files: R`runner.py`; S`PyBridge.swift`; A`Editor/EditorPreview.swift`; A`AIEdit/AIEditPreview.swift`; P[`bridge-contract.md`](bridge-contract.html).
- Tests: T`bridge/test_preview.py`; T`bridge/test_lane_t0727_odalys.py` and `test_lane_t0731_odalys.py` stay green; X`EditorPreviewTests.swift`.

**Step 15 (new; built on 24 and 26 December, T-12664 and T-13484, in A`Builder/BuilderPythonSettings.swift`): choosing a `draw(data)` widget adds its values** to the design. Undo takes them away with the layer's choice: the values are in `pywidget.json`, not in the design, so the Undo step carries them and the save that follows lets go of them.
- Files: A`Builder/BuilderCanvasModel.swift`, `BuilderParts.swift`.
- Tests: X`BuilderPythonCodeTests.swift`: the names, a taken name, the limits of 64 and 16.

**Step 16 (new): files a Run or a Page writes reach the widget when the run ends.**
- Files: A`PyWidgetApp.swift`; A`Pages/ProjectPage.swift`; D`project-save.md`, `pages.md`.
- Tests: X`ProjectEditReachesWidgetTests.swift`, `ProjectPageRunTests.swift`.

**Step 17 (built 26 December, T-13485): a view function in a List row, a Board cell, a Button's face or an Animation's frame.** Built in fewer files than planned: B`blocks/python.py`, `board.py`, `button.py`, `design.py`; U`_layer.py`; C`BuilderDesignReader.swift`; A`Builder/BuilderPythonRows.swift`, `BuilderPythonSection.swift`; `animation.py` has its frames' pictures counted together (`python.py` `framed`); `list.py`, `checks.py` and `compiler.py` needed no change. It keeps the catalog's minor at 45: no released app has the block and the refusal together.
- Files: B`blocks/list.py`, `board.py`, `button.py`, `animation.py`; B`catalog.py`, `checks.py`, `compiler.py`, `design.py`; U`_layer.py`; C`BuilderDesignReader.swift`; A`Builder/BuilderAddPopover.swift`.
- Tests: T`builder/test_list_block.py`, `test_board_layers.py`, `test_button_functions.py`, `test_animation_layers.py`, `test_design.py`; X`Core/BuilderDesignReaderTests.swift`.

### Build order

Who holds what was read from the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span>' copies at 1:04 AM on 12-22.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: Build order, scrolls sideways" style="--tw:669px" markdown="1">

| Step | Can start when | Why |
|---|---|---|
| 16 | now | nobody holds its files |
| 1 | T-11374 merges | both change U`__init__.py`, `_validate.py`, `API.md` and P`viewtree.schema.json`. Four lanes hold D`builder-blocks.md`, so its one sentence goes in last |
| 14 | T-11357 merges | both change `runner.py` and [`bridge-contract.md`](bridge-contract.html) |
| 2, then 3 | 1 merges | U`__init__.py`, then `_layer.py` and `bound.py` |
| 4 | T-11441, T-11692 and T-11374 merge | all four change `catalog.py`, `checks.py` and `compiler.py` |
| 5 | 3 and 4 merge | the helper and the block |
| 6 | 4 merges | the block (T-11441, which holds `BuilderRename.swift`, is in by then) |
| 7, then 8 | 4, 14 and 16 merge | the block, the named file, `PyWidgetApp.swift`. Step 8 also waits for the line in lane b2, which holds `BuilderCanvasView.swift` and D`builder-canvas.md` |
| 15 and 17 | 5 and 8 merge | whole widgets and the picker |

</div>


**Side by side, with no file in common:** 1, 14 and 16; then 2 or 3 beside 4; then 5 beside 6 and 7, or 8; then 15 beside 17. So two sessions can build it: one takes the runtime (1, 2, 3, 5), the other the Builder (16, 14, 4, 6, 7, 8). `compiler.py` is the one code file both change, in 4 and in 5, and 5 waits for 4.

## 9. Test plan for "Done when"

- **land:host, parity.** Habits, Quote, Countdown, Dice, Day phases, Sun, Day progress and a small `SCREENS` file: compile a design that holds the file's widget, alone and with a text over it, each with no theme and on Paper (where a new widget starts), run it as the app does, and compare with the widget run by itself: every size at every planned date, the background, the dates, the reload and "stale after". One more design sets its own background, and one holds two Python layers. Take out only node keys (`tests/widgets/premade_builder.py:404`), never `picture()` (`:354`), which hides differences. The root settings are compared where `ground` puts them, on the root. Set `ui._screen_clock` as `tests/builder/test_survey_clocks.py:65` does: on a busy Mac the real 0.8 seconds drops dates, and tests that use it go red (Day phases' did tonight, on untouched code).
- **land:host, a view function.** A one-line `def face(ctx)` that calls a premade's own drawing function gives the premade's tree at every size (the board line's first test).
- **land:host, failure.** A function that raises at one size only: that size shows the message, the others draw, and the layers around it are unchanged. Then one case per row of section 6.
- **land:host, the run.** A refused import moves the widget to PyWidget and is never drawn as a message; Stop ends code that never returns; with the network off, a request fails at once and the layer says so; a picture saved beside the file is drawn.
- **land:host, old files.** Existing goldens unchanged byte for byte.
- **land:xc.** The rows exist and write the design; the empty list; the message on the canvas; the canvas draws code that reads a file beside itself; a renamed function.
- **seen.** On the iPhone 17e Simulator: the layer under another layer; a picture made in Run, then drawn by the widget; the canvas before and after **Run it now**.
- **Owed, no gate:** the time a widget with this layer takes on an iPhone, by itself and in PyWidget's background, read from a tester's run log as section 6's numbers were.

## 10. Choices that could have gone the other way


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 10. Choices that could have gone the other way, scrolls sideways" style="--tw:951px" markdown="1">

| Chosen | Instead | Why |
|---|---|---|
| Design file names the file and function | keep the block nameless, ADR-008's import | two files may hold the same function name; most scripts use `render` |
| Functions and whole widgets both offered | functions only | the premades and most scripts are whole widgets; the study's "nothing lost" needs them |
| One compiled form, `ground` and `layer` (review) | `alone()` when it is the only layer | one path to test, and adding a text over the code never changes what is under it |
| The code's background, margins and tap link stay unless the person sets their own on the widget; a theme's gives way (review) | the design's always win | all 38 scripts set a background; the draft's rule took it off each one as soon as a second layer was added |
| A small runtime helper | write the loader out in every view | failures, actions and timeline in one tested place |
| Errors drawn in place | keep the last drawing | the line asks for the message in the layer's place |
| A function is called by its arguments' names (review) | only `def name(ctx)` | `ctx` still carries the size and the date; `data`, `state`, `family` or `date` alone work too, so more of a person's functions qualify as they are |
| The network is off when the canvas redraws, with **Run it now** (review) | on, as in Run | each change to the design would send the person's request again, on their key |
| No time limit of the layer's own (review) | 1 second | it would hide good drawings and can't stop code that never returns (section 6) |

</div>


## 11. The review's decisions (Pernille, 2026-12-22)

1. **An older app: build nothing for it.** No public version of PyWidget exists, only test builds. An older one says "The block “a block” is not one the Builder has." and leaves the file alone, and an update reads it again. *Checked:* today's reader, run on a design with this block. *Read only:* the screen that opens instead.
2. **The project folder on the canvas: the text run names its file** (step 14, built on 22 December, T-11986). *Checked before it was built:* the path line stopped the drawing with `NameError: name '__file__' is not defined`, with or without a working folder; with the file named, the canvas run wrote the same 1,632 bytes as the file on disk, and with the person's file gone the design's other layers still drew. T-11441 landed with the same fault: its Pattern built the path outside its `try`, so a design with the person's own figure didn't draw on the canvas, though the placed widget drew. T-11986 mended both.
3. **The 1 second limit: dropped** (section 6). *Checked:* one tester's iPhone log, 12 of 21 background runs over 1 second, all of them drawn; and a function that never returns can't be stopped from inside the drawing. The limits that hold are the run's: 2 seconds in the widget, 5 in PyWidget and on the canvas.
4. **Pro: free, no mark,** the layer and its buttons (an Investor, #503 c7778992550). *Read:* the Button's function row asks `BuilderFunctionAccess`; this picker must not.
5. **Safety: both rules hold.** The person's code runs only in their own project, where the app already runs it: in Run, in the editor's preview, in the widget and in PyWidget's redraws. It never runs before Make It Mine, in a shared design, or to picture a project nobody opened. The canvas is the one new place, so it has the network off. The Builder writes the design file and its own view and never the held file; it reads that file's `def` and widget lines to list them, and never turns code into layers.
6. **The files** are in section 8. The draft's lists missed most of `pywidget_ui`, the runtime and the Swift. T-10029's line on the board names `compiler.py`, which does not change; it needs step 1's list.
7. **T-11692: steps 9 to 13, all five rows, are built by the session that holds that line.** Nothing of them is built here.
8. **Nothing is turned away without a reason a person can read** (an Investor, #547 c7937778690). The draft's three refusals are gone: several displays, `draw(data)` and "The Builder can't hold this widget yet". *Checked:* eight widgets, 489 drawings, none different once the root settings were taken off (section 4). What is left is the table in section 7.
9. **Code that needs the app** works, with a drawing in every place once it has saved one (section 5). *Checked:* with the network off, `net`, `http`, `urllib` and a plain socket all fail at once as offline, and code that saved its picture draws the saved one; a widget by itself gives a request about 1 second.

**Not measured, and the one run that settles each.** Nothing ran on an iPhone or a Simulator, no Xcode test ran, and Swift was read, not run. The helper was only a prototype then, with no failure messages and with its files already loaded; steps 2 and 3 are the real one (12-23), held by their own two test files on the Mac.


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 11. The review&#x27;s decisions (Pernille, 2026-12-22), scrolls sideways" style="--tw:640px" markdown="1">

| What is open | The run that settles it |
|---|---|
| Step 1's rule against every host test | step 1's `land:host` |
| The helper loading a file itself, `ground` (whose background is drawn), and the messages of section 6 | steps 2 and 3's `land:host` |
| The canvas with the named file and the network off, in the app | step 7's `BuilderCanvasTests` |
| A picture made in Run reaching the widget | step 16's `ProjectEditReachesWidgetTests`, then section 9's "seen" |
| How long a widget with this layer takes on an iPhone | one tester's run log, after a test build holds step 8 |
| The screen an older app opens on such a design | today's test build, opened once on a Simulator with one |

</div>


**Maren's, answered on 24 December (T-12836):** the words, the name "Python", the empty list and **New function** are in [`code-layer-words.md`](code-layer-words.html); the background of a layer that fills the widget is in section 8, step 8.
{% endraw %}

</div>
