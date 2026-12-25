---
layout: "default"
title: "A person&#x27;s changes on a finished drawing"
section: "documents"
description: "T-12795, Pernille, 24 December 2026. Task 2 of any-python-to-layers.md, by section 3 of its rules. The code is pywidget_ui/_restyle.py; its test is tests/dsl/test_restyle.py. No app or widget uses it yet."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/settings.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/python-pieces/settings.md</code></span></div><h1>A person's changes on a finished drawing</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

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

1. **Hidden can empty a button.** Hiding the only thing in a button or a drawing is refused ("Hide the button instead"), and so is hiding the outermost piece. 50 places are such an only thing.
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

## What is owed

- The pictures of 20 changed scripts on the Simulator, before and after. Not run. First: a weight over a `bold()`, a one-colour symbol, a round gauge with a new size, a gradient behind a coloured text.
- Maren's reading of the refusals and notes, whose words are mine, and a second reader for the code.
- The limits on a drawing's size and buttons come after this step. A change that passes one stops the whole layer, and isn't left out by itself.
{% endraw %}

</div>
