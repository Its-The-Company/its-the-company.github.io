---
layout: "default"
title: "A person&#x27;s changes on a finished drawing"
section: "documents"
description: "T-12795, Pernille, 24 December 2026. Task 2 of any-python-to-layers.md, by section 3 of its rules. The code is pywidget_ui/_restyle.py; its test is tests/dsl/test_restyle.py. No app or widget uses it yet."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/settings.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 66 · Sat Dec 26</span><span><code>pywidget/docs/design/python-pieces/settings.md</code></span></div><h1>A person's changes on a finished drawing</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12795, Pernille, 24 December 2026. Task 2 of [any-python-to-layers.md](any-python-to-layers.html), by section 3 of its [rules](rules.html). The code is `pywidget_ui/_restyle.py`; its test is `tests/dsl/test_restyle.py`. No app or widget uses it yet.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:599px" markdown="1">

| Setting | What it writes | Places with it, of 1,240 |
|---|---|---|
| Colour | A text's or symbol's colour, a gauge's or bar's tint, a shape's fill, or its outline when the fill is clear or missing. Light and dark both | 678 |
| Type | Family, weight or both, in the text's own font. With no font, one is made from its parent's, or from Body | 422 |
| Size | A text's or symbol's font size, in points or as a text style. For a shape, bar or gauge, the first frame that gives that side, or a new one nearest the piece | 678 |
| Own words | The text's words | 424 |
| Hidden | The piece is left out and the gap closes. A Board's cell, or a frame of a moving picture, keeps its place, unseen and unheard | 1,037 |

</div>


Type and Size are two changes and one font: taking one back leaves the other. A change that can't be put on is left out, the rest is drawn, and the caller gets a sentence that says why. With no changes the drawing is the same one. `offers` lists a place's settings, and `facts` what the panel can say about it, such as "the code changes these words".

## The numbers

Of the 151 scripts, 126 draw here, 23 have no widget and 2 fail to draw. (recording.md counts 125: it goes by what a script says it is, and `lamp_control.py` says it is a Control Center switch, though it draws a widget as well.) Of 4,085 pieces, 14 have no place under the trial's names; the rest are in 1,240 places.

Every setting a place offers was tried in each widget size: 4,876 changed drawings. In all of them the place's own pieces changed, no other piece's look did, and the drawing passed `validate`. All but Hidden at once give a valid drawing too, the same as one after another (compared in each script's first size).

- The everyday test takes a quarter of the scripts, and `PYWIDGET_SWEEP=all` all of them. The everyday file took 22 seconds, the full sweep 75 and 118, all on a very busy Mac (15 of processor time), so the full one hasn't been seen under a minute in its final form.
- The slowest single change took 0.32 seconds on a busy Mac. Nothing was timed on an iPhone.
- With eight faults put in the code one at a time, the rule tests caught seven and the everyday sweep the eighth. The sweep alone misses four.

## Does a colour given to a piece truly win?

By reading `TreeView.swift`, and in the test's own account of what reaches a piece, yes. Nobody has seen it on a screen.

- **Over a parent:** yes, over a plain colour and a gradient. The nearest wins.
- **Over a run inside the text:** there are none. A text in a widget is one string in one style.
- **Over what is behind it:** in 2 places the code's style also colours a background, so the code's stays and the person's goes nearer the text.
- **A symbol in its own colours:** no. The rules missed this. It ignores any colour, so Colour also makes it a one-colour symbol. 2 places have one.

## Where a rule was wrong or silent

1. **Hidden can empty a button.** Hiding the only thing in a button or a drawing is refused ("Hide the whole button instead"), and so is hiding the outermost piece. 50 places are such an only thing.
2. **A `bold()` beside the font** sits on top of Type's weight, in 26 places. Type then writes its weight there too.
3. **Headline is bold by itself,** and would turn thin when made a size in points. The weight is kept.
4. **A size in points** stops following the person's text size. The panel should offer the text styles first.
5. **A new colour is solid.** 64 places have a see-through one now, such as a ring's pale track. The panel should say so.
6. **A bar's height** changes only the space around it, and a round gauge's size probably does too.
7. **A gauge's label** with no font has a size only iOS knows, so it offers Size and not Type.
8. **A drawing made in points** doesn't grow with its frame, so it has no Size.
9. **A loop's texts all get the same words.** In 120 of 424 text places the code changes the words, and the panel must say so first.

## The lines a later task adds

I ran these in a copy of the package. A design with two changes on its Python layer drew them, and left out a wrong third and logged it, with and without the runtime's own `Recording` on. All of `test_python_layer.py` passes there (95 tests, 1 skipped). Only one `Recording` can be on, and a design's Python can hold another design's: without the `if` in line 1, 5 of the 95 failed.

1. `_layer.py`: import `nullcontext` from `contextlib`, `Recording, name_from` from `._places`, and `as_view, restyle` from `._restyle`. Then, first in `_File.__init__`; last in `_Running.__enter__`; and after `file = self.file` in its `__exit__`:

   ```python
   self.places = Recording(view_folder, leave_out=("view.py",))
   ```
   ```python
   self.rec = file.places if Recording.on is None else None
   if self.rec: self.rec.__enter__()
   ```
   ```python
   if self.rec: self.rec.__exit__()
   ```

2. `python_file`, in `__init__.py` and in `_layer.py`: add `changes=None` after `output=None`; the first passes it on to `read(...)`. In `_layer.py`, after `layer = _PythonFile(...)`, for pairs of a place's name and `{setting: value}`:

   ```python
   layer.changes = dict((name_from(name), mine) for name, mine in changes or ())
   ```

3. `_layer.py`, `_PythonFile.__init__`, before `self.owns`:

   ```python
   self.changes, self.refused = {}, {}     # the person's; {(place, setting): why one is not on}
   ```

4. `_layer.py`, `_PythonFile.fitted`: `_walk(node, fit)` becomes `_walk(self.changed(node), fit)`. Above `check`:

   ```python
   def changed(self, node):
       """The drawing with the person's changes on it. One that can't be put on is left out and said."""
       if not self.changes:
           return node
       places, own = Recording.on, self.file.places
       if places and not set(places.roots) & set(own.roots):       # another folder's, which knows none of these pieces
           for place, mine in self.changes.items():
               for setting in mine:
                   self.refused[(place, setting)] = "Another script was being drawn."
           self.held.log("%s: your changes were left out. Another script was being drawn." % self.who)
           return node
       with nullcontext() if places else own:
           tree = node.to_dict()
       places = places or own
       done = restyle(tree, self.changes, places.place_of)
       for place, setting, why in done.refused:
           self.refused[(place, setting)] = why
           self.held.log("%s: a change of yours was left out (%s of %s). %s" % (self.who, setting, place[0], why))
       return node if done.tree is tree else as_view(done.tree)
   ```

   The folder check (`roots`) was added after the review and hasn't been run in the copy.

## Maren's words

T-13107, 26 December 2026. Every sentence a person reads when a change to a piece can't be drawn, or waits after an edit. Each says what happened, then what to do if there is something to do. Each was checked against the code that chooses it, and some old ones were not true there. Pernille, then Odalys, ran cases that made some of the new ones false, and those are mended here. The sentences say "color", the U.S. spelling. The keys in the code keep "colour".

### A change that can't be put on (`_restyle.py`)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: A change that can&#x27;t be put on (_restyle.py), scrolls sideways" style="--tw:960px" markdown="1">

| Old | New | When it shows |
|---|---|---|
| That isn't a colour a widget can draw. | PyWidget can't read this color. Choose it again. | The saved color is malformed |
| That isn't a type a widget can draw. | PyWidget can't read this typeface or weight. Choose it again. | The family or the weight is none a widget has |
| A size is a number from 1 to 1000, or a text style. | The size has to be from 1 to 1000 points, or one of the text styles, such as Title. | A text or symbol, given another size |
| A width or a height is a number from 1 to 1000. | The width and the height each have to be from 1 to 1000 points. | A shape, bar or gauge, given another size |
| Words are letters, numbers and signs. | PyWidget can't read these words. Type them again. | The saved words aren't text |
| There is a letter in there that can't be drawn. | These words have a character that can't be drawn. Type them again without it. | Half of a character, such as a broken emoji |
| Nothing would be left of this button. Hide the button instead. | Hiding this would leave the button empty. Hide the whole button instead, or the layer if the button is all it shows. | Hiding the last thing in a button, switch or link. A button that is the whole drawing can't be hidden either, so the layer is named too. For the last thing in a layer: "Hiding this would leave the layer empty. Hide the whole layer instead." |
| This is the whole drawing. Hide the layer instead. | This piece holds the whole drawing. Hide the layer instead. | Hiding the outermost piece |
| This piece has no such setting. | This can't be changed on this piece. | A setting the piece doesn't offer, as when a text became a shape |
| A widget can't show the drawing with this on it. | With this change added, a widget can't show this drawing. | The finished drawing fails its check. The change alone may be fine, so the sentence doesn't blame it |
| These changes can't be read. | PyWidget can't read these changes. Make them again. | All that is saved for one piece is malformed |

</div>


### What the panel says about a piece (`_restyle.py`, `NOTES`)

These had a key and no sentence.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What the panel says about a piece (_restyle.py, NOTES), scrolls sideways" style="--tw:741px" markdown="1">

| Key | Sentence | When it shows |
|---|---|---|
| `spoken` | VoiceOver reads words set in your code here. Changing the words you see doesn't change them. | A text with its own accessibility label |
| `see-through` | Your code makes this color see-through. A new color won't be. | A color that is partly clear |
| `own colours` | This symbol has colors of its own. A color you choose here replaces them all. | A symbol drawn in several colors |
| `space only` | A new height may only change the space around it, not the piece itself. | Every bar and gauge. "May", as nobody has seen a round gauge do it |

</div>


### Why a change waits, or is to be checked (`places.py`, `WHY`)

A sentence claims what the matching compared and no more. The last column says what that was, and where the sentence would be false if it said more. Two things hold for all of them:

- **A piece that wasn't found can still be drawn.** The matching sees only pieces with a place. One made by `map` has none, and in a loop the one place there is may already belong to the loop's other pieces.
- **Each says what to do next**: "Check" when the change is back on, "Choose the right piece, or remove your change." when it isn't.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Why a change waits, or is to be checked (places.py, WHY), scrolls sideways" style="--tw:1061px" markdown="1">

| Key | Old | New | What was compared |
|---|---|---|---|
| `widget_same` | The widget still draws the same. | PyWidget found no difference in what the widget shows. Check that this is the right piece. | Every piece with a place has its old settings and its old turn in the drawing. Where it stands can differ: a text can go from under another to beside it. Not compared: pieces with no place, and what is inside a picture's file. When the answer is quiet, nothing is shown |
| `piece_same` | It still draws the same. | PyWidget found no difference in what this piece shows. | Its own settings, in each size. It can still look different, as when the stack around it gets a font or a picture's file has changed. Always quiet, so nobody is shown it and there is nothing to do |
| `by_calls` | Found by its place in the code. | PyWidget matched this piece by the code that draws it. Check that it's the right one. | The calls that lead to it, lined up with the new code's. The line can stand in another function now |
| `by_drawing` | Found by what it draws. | PyWidget matched this piece by the words, symbol or picture your code gives it. Check that it's the right one. | Its code didn't settle it, and one new piece alone has the same words, symbol or picture in the same look. A picture in a file is compared by the file's name |
| `not_drawn` | Found in the code, but not drawn right now. | PyWidget matched this piece by its code, but can't find it in what's drawn right now. Check it when it shows. | It wasn't drawn before either. Its call is in the new code, and no drawn piece has that place. The same words can be drawn by another way down to the call |
| `call_lost` | The code that draws it changed too much. | PyWidget can't tell whether your code still draws this piece. Choose the right piece, or remove your change. | Its calls lead to no piece found now, and another piece could be it. One small edit can do that, and so can an `if` that is false now, with the piece's own code untouched |
| `sizes` | It shows in other widget sizes now. | PyWidget didn't find this piece in the same widget sizes as before. Choose the right piece, or remove your change. | The sizes its place is found in: more than before, fewer, or others. `map` can draw it in the missing one |
| `shared` | Two pieces became one. | PyWidget can't tell which piece this is now, or whether it's still there. Choose the right piece, or remove your change. | Two old pieces lead to one, no single new piece is drawn where this one was, or its code says one piece and the drawing another. Two zeros that changed places do that, though they match one to one |
| `words` | It draws other words now. | PyWidget can't tell from what this piece shows whether it's still the same one. Choose the right piece, or remove your change. | The words, numbers or symbols differ and the code can't be compared, or everything one helper writes is different now. A symbol has no words, so the sentence doesn't name them |
| `swapped` | It draws what another piece drew before. | The piece PyWidget first matched to this one shows something another piece showed before. Choose the right piece, or remove your change. | What the piece found by its code shows, beside what the other old pieces showed |
| `value` | It shows another value now. | The code for this bar or gauge has changed, and it may show something else now. Choose the right piece, or remove your change. | The first argument written without a name, and the names in it when the code is there to read. The value can be the same: `ProgressView(DONE / 5)` became `ProgressView(value=DONE / 5)` |
| `same_code` | Its code is the same, but it draws something else now. | PyWidget can't tell from the code whether this is still the same piece. Choose the right piece, or remove your change. | No words to go by, and code that can't be compared. The drawing can be the same |
| `helper` | The words beside it changed. | What is drawn together with this piece may have changed or moved. Choose the right piece, or remove your change. | None of the words, numbers or symbols from the same call of a helper was settled at that point. "May", as one can be found by what it draws right after |
| `emptied` | Nothing that was in it was found again. | This group may hold different pieces now. Choose the right piece, or remove your change. | None of what it held was found in it, or it was one row and holds all of them now. "May", as a piece that is asked about can still be in it |
| `moved` | The values behind it changed places. | The values your code gives this piece may have changed places. Choose the right piece, or remove your change. | A name has the value another name had, or a list's values stand elsewhere in it. "May", as Monday and Tuesday look like that when they become Tuesday and Wednesday |
| `taken` | Another piece draws its words now. | What this piece showed may be in another piece now. Choose the right piece, or remove your change. | A new piece at another place in the code shows something this one showed. "May", as that can be this very piece, drawn by another line |
| `another` | It is made from something else now. | The code behind this piece has changed, and may be about something else now. Choose the right piece, or remove your change. | Its line uses other names, a name in it is set from something else further up, its loop goes over another list, or its function has another name. It can still be the same number, as when `str(N)` became `fmt(N)` |
| `row` | What stands beside it changed places. | Something in this group of pieces may have changed places. Choose the right piece, or remove your change. | A piece of its group (a row, a column or a stack) seems to be elsewhere now, or the group holds pieces of two old ones. Also said of the group itself. "May", as two counts that both went up can look like a swap |
| `rival` | The code draws two pieces like it now. | More than one piece of this kind is here now, and PyWidget can't tell which is this one. Choose the right piece, or remove your change. | A piece of the same kind, which no old piece was matched to, is in the same stack. It can have been there before, drawn by another line |
| `hidden` | Its code is still there, but it isn't drawn right now. | There may still be code for this piece, but PyWidget can't tell whether the piece is drawn right now. Choose the right piece, or remove your change. | No free piece could be it, and its calls line up with some in the new code. Mostly an `if` that is false now. But that line can be drawn, with another old piece matched to it |
| `not_now` | Nothing like it is drawn right now. The code may still draw it at another time. | PyWidget can't find this piece among the ones drawn right now. Your code may draw it at another time. Choose the right piece, or remove your change. | No free piece could be it, its own call wasn't found, and a call of its kind draws no piece now |
| `gone` | The code no longer draws a piece like it. | PyWidget can't find this piece now. Your code may draw it another way, or not at all. Choose the right piece, or remove your change. | No free piece could be it, its own call wasn't found, and no call of its kind is left over |

</div>


### The log's lines (`_layer.py`): go in when T-12826 is on main

These lines aren't on main yet, so no code here has the new ones. A line in the log has no full stop at its end unless a sentence from the tables above follows it. "habits.py", "draw()" and "a text" stand for the real file, layer and piece.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: The log&#x27;s lines (_layer.py): go in when T-12826 is on main, scrolls sideways" style="--tw:960px" markdown="1">

| Old | New | When it shows |
|---|---|---|
| habits.py was edited since your changes to what it draws were made. Open PyWidget to check them | habits.py was edited after you changed pieces it draws, so those changes aren't shown | The file reads differently than when the change was made. Add "Open this widget in PyWidget to check them" only when screen 09 is built: today there is nothing there to open |
| The same line | PyWidget can't read helpers.py, so your changes to what it draws aren't shown | The file is missing or can't be opened. Nobody edited it, so the old line is untrue. The code has to tell the two apart |
| draw(): a change of yours to a Text (colour) was left out. *Why* | draw(): the color you chose for a text isn't shown. *Why* | One refused color |
| The same, with (type) | draw(): the typeface or weight you chose for a text isn't shown. *Why* | One refused type |
| The same, with (size) | draw(): the size you chose for a text isn't shown. *Why* | One refused size |
| The same, with (words) | draw(): the words you typed for a text aren't shown. *Why* | Refused words |
| The same, with (hidden) | draw(): you hid a text, but it still shows. *Why* | A refused Hidden |
| The same, with (look) | draw(): your changes to a text aren't shown. *Why* | All of one piece's changes |
| draw(): your changes to its pieces were left out | draw(): a widget can't show this drawing with your changes on it, so it is drawn without them | The changed layer is refused as a whole, and drawn as the code has it |
| draw(): your changes to its pieces were left out: another folder's code is being drawn | draw(): your changes to its pieces aren't shown here, because code from another folder is drawing it | A helper from another folder is running |
| draw(): your changes to its pieces were left out: *error* | draw(): your changes to its pieces aren't shown. PyWidget couldn't put them on: *error* | Something went wrong while putting them on |
| Nothing is said | draw(): PyWidget can't tell apart the pieces this code draws, so your changes to them aren't shown | The layer has changes, and no piece of its drawing has a place |

</div>


The refusal "With this change added, a widget can't show this drawing." covers a drawing that is too large as well there. If the code can tell that case apart, it says "With this change added, the drawing is too large for a widget."

**The kinds, in words.** Today the log prints the code's own name, such as "a VStack" or "a Image".


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: The log&#x27;s lines (_layer.py): go in when T-12826 is on main, scrolls sideways" style="--tw:526px" markdown="1">

| In the code | In the log |
|---|---|
| Text | a text |
| Image | a picture or symbol |
| VStack, HStack, ZStack, Group, When | a group of pieces |
| Rectangle, RoundedRectangle, Circle, Capsule, Ellipse, ContainerRelativeShape, Path | a shape |
| Gauge, ProgressView | a gauge, a progress bar |
| Button, Toggle, Link | a button, a switch, a link |
| Board | a board |
| Animation, Flipbook | a moving picture |
| Divider, Spacer | a line, a space |
| Anything else | a piece |

</div>


### A script whose pieces can't be told apart

This is the last row of the log's table. No piece has a place in the preview of Edit with AI until `_pwbridge.calls()` exists, on Python before 3.11, in one chain of hundreds of calls, and in code run from a text. The line belongs in `_Layer.changed`, before the changes are put on: the layer has changes, and `place_of` gives nothing for every piece. Nothing on main can reach that yet.

The screens to come need two more, for the same trouble:

- Picking a piece: "PyWidget can't tell the pieces of this drawing apart, so you can't change them one by one here. You can change them in habits.py."
- After an edit, when `calls` can't read the file (point 8 in matching.md): "PyWidget can't tell the pieces of habits.py apart any more, so your changes to them aren't shown. They are kept."

## What is owed

- The pictures of 20 changed scripts on the Simulator, before and after. Not run. First: a weight over a `bold()`, a one-colour symbol, a round gauge with a new size, a gradient behind a coloured text.
- A second reader for the code. (Maren has read the refusals and notes: see [her words](#marens-words).)
- The [log's sentences](#the-logs-lines-_layerpy-go-in-when-t-12826-is-on-main) above, once T-12826 is on main.
- The limits on a drawing's size and buttons come after this step. A change that passes one stops the whole layer, and isn't left out by itself.
{% endraw %}

</div>
