---
layout: "default"
title: "What the design file keeps of a person&#x27;s changes"
section: "documents"
description: "T-12826, 2026-12-25. Pernille. Task 4 of any-python-to-layers.md. Both readers are written from this page: Python (pywidget_builder/design.py) and Swift (BuilderDesignReader.swift). The cases they share are in\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/design-file.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/python-pieces/design-file.md</code></span></div><h1>What the design file keeps of a person's changes</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12826, 2026-12-25. Pernille. Task 4 of [any-python-to-layers.md](any-python-to-layers.html). Both readers are written from this page: Python (`pywidget_builder/design.py`) and Swift (`BuilderDesignReader.swift`). The cases they share are in `tests/bridge/fixtures/builder_blocks/python_pieces.json`.

## The one new setting

A Python block's `set` may have **`pieces`**. It is optional, its type is `pieces`, and it came with catalog minor **54**. The design's version (1 or 2) and the catalog's number (1) stay as they are.

```json
"set": {
  "file": "habits.py",
  "function": "draw",
  "pieces": {
    "v": 1,
    "changes": [
      {"piece": ["Text", ["habits.py", "draw", "row", 2], ["habits.py", "row", "ui.Text", 1]],
       "set": {"colour": {"color": "#112233", "dark": "#ddeeff"}, "size": 20}},
      {"piece": ["Circle", ["habits.py", "draw", "ui.Circle", 1]],
       "set": {"hidden": true}, "state": "check"}
    ],
    "marks": {"habits.py": "9f3ac01b22"},
    "secret": "ff672b47a5",
    "files": {"habits.py": {"draw": [["row", "", "", "", "d6ea14da66", null, null]]}}
  }
}
```

## The value, key by key

An object with exactly these keys. Any other key is refused.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The value, key by key, scrolls sideways" style="--tw:519px" markdown="1">

| Key | Must be there | What it takes |
|---|---|---|
| `v` | yes | the integer `1` (not `1.0`, not `true`) |
| `changes` | yes | a list of 1 or more **changes** |
| `marks` | yes | an object, `{file: mark}`: a **file** and 10 characters of `0-9a-f` |
| `secret` | with `files` | 10 characters of `0-9a-f`: a seal that says which secret made the fingerprints. It is not the secret |
| `files` | with `secret` | the **fingerprints** |

</div>


`secret` and `files` are both there or both missing. Missing means that nothing can be found again after an edit made outside the app, and each change is asked about.

**A change** is an object with exactly:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The value, key by key, scrolls sideways" data-n="2" style="--tw:463px" markdown="1">

| Key | Must be there | What it takes |
|---|---|---|
| `piece` | yes | the place's name: a list of the kind (a **name**), then 1 or more **steps** |
| `set` | yes | an object of 1 to 5 **settings** |
| `state` | no | `"check"` or `"ask"`, never null |

</div>


- A **step** is a list of exactly four: a **file**; a function's name (text, `""` at the top of the file); what is called (a **name**); which one of those it is in that function (an integer, 1 to 1,000,000,000).
- A **file** is what the `python_path` type takes, as the block's own `file`.
- **Text** is what the `text` type takes: no control character, as long as the file holds. A **name** is text that isn't empty.

**Across the changes:**

1. Two changes whose `state` is not `"ask"` never have the same `piece`. (Compared as lists: text by its Unicode scalars, never by what looks the same.)
2. Each file in a step of a change whose `state` is not `"ask"` has a mark in `marks`. A mark for another file is allowed.

**The settings:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The value, key by key, scrolls sideways" style="--tw:404px" markdown="1">

| Setting | Takes |
|---|---|
| `colour` | the `paint` type: `{"role": …}`, or `{"color": "#rrggbb"}` with an optional `"dark"`, lower-case |
| `type` | an object of `design` (a choice of the look `font_design`: default, rounded, serif, monospaced), `weight` (a choice of the look `weight`: ultraLight to black), or both |
| `size` | a **number** from 1 to 1000, or a choice of the look `font` (largeTitle to caption2), or an object of `width`, `height` or both, each a number from 1 to 1000 |
| `words` | text; it may be empty |
| `hidden` | `true` |

</div>


A **number** is what the `number` type takes: an integer or a finite fraction, never `true`.

The readers don't check that a setting fits the kind of piece: which kinds have which settings can grow without a new format. The run's log says so where one doesn't (below).

**The fingerprints**, `files`, are what `places.kept` gives: `{file: {function: [calls]}}`. The function's name is text, and may be `""`. Each **call** is a list of exactly seven:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The value, key by key, scrolls sideways" style="--tw:724px" markdown="1">

| At | What | Takes |
|---|---|---|
| 0 | what is called | a name |
| 1 | its name in pywidget_ui | text |
| 2, 3, 4 | its own arguments, its first argument, the whole call | a seal each: `""`, or 10 characters of `0-9a-f`, then an optional `~` |
| 5 | the call it stands in | null, or an integer from 0 to one less than this call's own index in the list |
| 6 | the last call of the chain it begins | the same |

</div>


A call never stands in itself or in a later one, so nothing that walks outwards can go round for ever.

**Limits.** 1000 points is `SIZE_LIMIT`. Nothing else has a number of its own: the design file's 256 KiB bounds how many changes there are and how long the words can be. At the deepest layer a design can have (12 levels, version 2) the value ends at JSON depth 32. That was the most a file may have; since T-12060 it is 40 (`json_depth`), so there are 8 levels to spare.

## When it is refused

**Always `bad_setting`, on the block**, wherever in the value the fault is. The order of checks is therefore the reader's own: `file`, `function` and `pieces` are read where every setting is. Two more:

- `pieces` in one size's own `set` (`by_size`): `bad_setting`. A change is for the whole place, in every size that draws it. Both readers refuse it.
- Too many bytes or too deep: `too_large` and `too_deep`, as for any design.

**An older PyWidget** knows no `pieces`, and refuses the design with `bad_setting`. It never opens it without the changes, and never writes it back without them. A design with no changes has no `pieces`, not an empty one, so it still opens there.

**On one line.** `pieces` is written on one line, as a Shape's points are: sorted keys, `", "` and `": "` between. A list with a line for each number would cost several times the bytes.

## Which changes are drawn


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Which changes are drawn, scrolls sideways" style="--tw:554px" markdown="1">

| `state` | Means | On the Home Screen |
|---|---|---|
| none | the person made it, or PyWidget is sure of it, or the person tapped Keep | drawn |
| `"check"` | put back after an edit; the person hasn't looked yet | not drawn |
| `"ask"` | its piece wasn't found. `piece` is its **old** name, and another piece may have that name now | not drawn |

</div>


**`marks` keep a change off the wrong piece after an edit outside the app.** A mark is made from one file's text (`pywidget_ui._restyle.mark`). The widget makes it again as it loads the file. Where it isn't the same, every change with a step in that file is left out, and the rest of the drawing stays. Then the app matches, as [rules.md](rules.html) section 4 says, and writes new marks.

**A mark holds no typed text, number or comment.** Every text in quotes, every number, every comment and every empty line is taken out before it is made; then SHA-256, the first 10 hex figures. What stays is the code itself: names, signs and the spaces before a line. So it needs no secret, and nothing in quotes can be tried out against it. That matters: a widget has no secret, and a friend's iPhone has another one.

**What that costs, and it is a change to rules.md:** an edit outside the app that alters only typed words and numbers, or adds, changes or removes comments and empty lines, leaves the mark as it was. The changes go on being drawn, and they are on the right pieces, because a place's name has no typed words in it. **The one case that goes wrong:** two calls that differ only in their typed words or numbers change places (`Text("High")` and `Text("Low")`, or `cells0` and `cells1`). Until the app has opened the project, the change is on the other one. The fingerprints do notice it then.

**An f-string is taken out whole,** with the code in its braces, even where that code has the same quotes in it (`f"{get("a key")}"`, Python 3.12 on). So a change to the code in its braces leaves the mark as it was. That code makes words, not pieces. Where each text ends was compared with Python's own tokenizer on a Mac, over 1,419 files (Python 3.13) and 1,638 files (3.15): the same in all.

## How the widget puts them on

The compiler writes the changes to draw into the view, as one more argument, and nothing else of `pieces`:

```python
code_1 = ui.python_file(path, widget, 'draw', pieces={'changes': [[['Text', ['habits.py', 'draw', 'ui.Text', 1]], {'size': 20}]], 'marks': {'habits.py': '9f3ac01b22'}})
```

`pywidget_ui/_layer.py` then does this, and none of it for a layer with no change:

1. It makes each file's mark again and leaves out the changes that go through a file whose mark is another one.
2. It loads the file and draws with a recording on ([recording.md](recording.html)), so that each piece has its place. A layer with changes is loaded before one of the same file without them, so that a view made as the file loads has a place too.
3. `_restyle.restyle` puts the changes on. One that can't be, or with which the drawing isn't valid or is too large, is left out by itself. The rest stay.
4. Each one left out is said in the run's log, by its kind of piece and its setting, never by the words the person typed ([the lines](settings.html)).

A List, a Board, a Button or an Animation may hold the layer (T-13485). A change is then on every copy of its piece: in every row, cell and frame.

Where Python's frames can't be read (the preview of Edit with AI, until `_pwbridge.calls()` exists) and before Python 3.11, no place is known, so no change is drawn, and the log says so.

## The secret

The fingerprints are sealed with a secret, so that nobody who gets the design can try out short words against them ([matching.md](matching.html)).

- **What:** 32 random bytes from the system, made the first time a change is kept.
- **Where:** the iPhone's Keychain, in the app's own group, under a service of its own, `pywidget.pieces`. A script's `pywidget.keychain` reaches only `pywidget.secrets`. It is set never to leave this device: not synchronised, and readable only while the iPhone is unlocked (`kSecAttrAccessibleWhenUnlockedThisDeviceOnly`), like the key for Edit with AI.
- **Who needs it:** only the app, to find changes again after an edit made outside it. Neither reader, the compiler, the compiled view nor the widget is ever given it.
- **On another iPhone,** or after the Keychain is lost, there is another secret. The `secret` seal says so and the old fingerprints aren't used. While the marks fit, the changes are drawn, and the app seals the code again with its own.

**No export, share or Gallery file carries it,** for three reasons that can each be tested:

1. The format has no place for it: a key the readers don't know is refused.
2. A test looks for the secret and for everything typed in the script (as text, hex and Base64) in the design's bytes and in the compiled view's.
3. Exports and backups are made from the files in the project's folder (`ProjectTransfer`), and the secret is in none. The Gallery takes no design with a Python block (`community.py`).

**Not built yet:** the Swift that makes and keeps the secret. No screen makes a change yet, so nothing needs one.

## When a file gets another name

PyWidget's own rename (`rename.follow_file`) changes the name in the steps, the marks and the fingerprints with the block's `file`. A mark is made from the text only, so it still fits.
{% endraw %}

</div>
