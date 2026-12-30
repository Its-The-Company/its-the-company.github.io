---
layout: "default"
title: "One code editor in the Builder (T-13111), and a function made from a layer&#x27;s setting (T-13112)"
section: "documents"
description: "A file opened in Code, under the pinned preview. A function opened a full screen of its own over the Builder (BuilderFunctionScreen.swift): two screens for one draft. Nothing stored changes."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-one-code-editor.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/builder-one-code-editor.md</code></span></div><h1>One code editor in the Builder (T-13111), and a function made from a layer's setting (T-13112)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-25, with Maren's answers of the same day worked in. T-13111 is built from this page. T-13112 is designed here and built after T-11475 (the Follows rows).

## What the Investor asked

an Investor, #503 c8070026330, 10:34 AM ET 12-25:

> the code editor should be the same regardless of whether an editable function is selected. I've attached two screenshots. The one for the uneditable file is preferred, since its built directly into the Builder. Also, for any case where a value in a Layer follows data, you should be able to create a Python function directly from the Layer. Clicking it will open up the file from the Code viewer, and the user can easily navigate back to the Layer they were editing.

## How it was

A file opened in Code, under the pinned preview. A function opened a full screen of its own over the Builder (`BuilderFunctionScreen.swift`): two screens for one draft. Nothing stored changes.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: How it was, scrolls sideways" style="--tw:851px" markdown="1">

| Way into a function | Code | Opens now |
|---|---|---|
| A Button's "Edit and run", a refresh button's rows (T-12887) | `BuilderFunctionOpenRow`, `BuilderRefreshRows` | Code, at the function's `def` |
| A Value's data file, its menu's rows | `BuilderLayerDataFiles` | the same |
| Code's file list and the name's menu | `openFromList` | Code, at the file's top |
| An error's line, an Edit with AI change, a link | `openCode`, `openInCode` | Code, as before |

</div>


Only a row that names a function jumps to its `def`. A file already on screen, chosen again, stays where it is.

## T-13111: decisions

1. **The file bar holds Files, the name and Run**, for every file.
2. **One line under the file bar, in every file that has Run**: "Runs next_word", "Runs this file" or "Runs the widget", so nothing moves or looks disabled from file to file. With more than one choice it is a menu: the file's functions, This file, The widget, then Rename… and Where it runs… (the old "Runs in the widget" strip). With one choice there is no arrow; nothing is greyed. A design file and any other locked file with no Run have no line. The line stays when the preview is folded.
3. **Which function.** The one a row or the menu chose, until the person moves the cursor; then the top-level function the cursor is in. Above the first `def`, and while a `def` is half typed, the last one stays. "This file" or "The widget" chosen in the menu stays until a function or another file is chosen. A function a run can't call shows "Runs this file".
4. **One Run button.** Its menu gets **Run next_word**, first. A plain tap (and Command-R) runs what the line says.
5. **Run with opens in place**, under the line, only when tapped: `state`, `args`, a data function's settings, saved values and apps, and the two ways to start again. A function that takes nothing has no Run with. A run closes it, and opening it closes the Console. Values are kept for each function while the Builder is open.
6. **What a run printed and returned goes to Code's Console.** An error is Code's error card with its Go to line.
7. **The preview shows the state a run returned**, and a line right above the Console says so: "The preview shows this run's state." with **Show saved state**. After an error, a Stop, a function that returned None or a data function there is no line, and the preview is the saved state's. Leaving the file, any other run, a design edit, Test, Discard and Done put the saved state back too. When the widget can't be drawn with the returned state, the reason stands there in red. The line is hidden while the on-screen keyboard is up.
8. **A run sends nothing to the Home Screen.** The file is saved into the draft first. Leaving Code while one runs doesn't stop it; its answer is printed, and doesn't change the preview.
9. **One draft, one editor, one way to save.** The file joins Code's draft when it opens (`noteCodeFile`), so Done keeps it and Throw Away Changes brings the old text back.
10. **Rename** opens from the line's menu, with today's sheet. Its note and Undo use 7's place, until the next edit, run or file. A rename and its Undo put the saved state back, so 7's line doesn't return.
11. **The way back.** In a file opened from a layer the file bar's first button is **‹ Layer** in place of ‹ Files (on an iPad only then). It returns to that layer, open, with the row in view; VoiceOver says "Back to" and the layer's name. It stays when the file is changed with the name's menu, whose last row is **All files**. It goes when the list, Layers or Setup is opened.
12. **In Test** a file opens read only, and the line says "Runs this file" or "Runs the widget": no function, no Rename, no Run with.

**Gone with the old screen:** a Done that saved and stayed in the function (the Builder's one Done saves and closes; a run saves the file into the draft); the empty Console's hint (Code's Console has none for any file); the drawn state as the preview's VoiceOver value (the Console says what was returned).

## What a person sees and does

Tapping "Edit and run" on a Button turns the panel to Code; the preview, its sizes, the tools and Done don't move.

- **iPhone SE.** The line is 44 points. The preview folds for the keyboard as it does for code, also for a Run with field. Run with scrolls inside at most half of the panel.
- **iPad.** The file list stays beside the code.
- **VoiceOver.** Order: file bar, the line, Run with, code, the note, Console. A run's end is spoken. Run's hint: "Runs next_word. Hold for more."
- **Largest text.** The line stays one line at every size: its text stops growing where the file bar's does, with the large content viewer. The name shortens in the middle; "Run with" is never cut, and its short values go first. Open fields grow in full. Under the code, the note's button goes below its sentence.
- **Reduce Motion.** Nothing slides.

## T-13112: a function made from a layer's setting

**Where.** A setting's data list reads: Search, Nothing, the values by file, the widget's formulas, then a last card with Connect More Data…, New Formula… and **Write It in Python…** (T-11892). The Python row stays when a search finds nothing. It belongs in every list where a layer picks data: the Follow lists first, `BuilderDataPicker` in the same task if it fits, else right after. A setting that follows a function's value has the row **Edit Python function** in the setting itself; a value from elsewhere (Battery, Calendar) doesn't.

**What it is.** A data function. `BuilderPythonChoices.newFunction` finds the free name; `BuilderConnectData` writes, connects and takes back.

**File and name.** `sources/<setting>.py`, or `<setting>_2` when that is taken, also by the key of one of the widget's own settings (its value would win, and the setting would do nothing). The function is `read()`, and its one value has the file's name.

**Its starting text returns what the setting has now**, so connecting it changes nothing on screen:

```python
def read():
    # Opacity follows this: 1 is 100%.
    # Change it, then tap Run.
    return {"opacity": 0.8}
```

Any other setting's first line is "<Setting> follows this value." The second line is always the same: on one line with the first it ran off an iPhone's screen (T-13112, 2026-12-29).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: T-13112: a function made from a layer&#x27;s setting, scrolls sideways" style="--tw:640px" markdown="1">

| Kind | Example of the returned value |
|---|---|
| number | `0.8` (a percent setting as it is stored) |
| words | `"Hello"` |
| color | `"#3A7D44"`; with another for Dark Mode, as a theme color has, `{"color": "#3A7D44", "dark": "#6FBF7B"}` (the comment names the theme color) |
| choice | `"circle"` |
| list | `["Milk", "Bread"]`, the list's items now, at most 8 |
| yes or no | `True` |
| nothing of its own (a width that follows what is inside) | `None`, which leaves it as it is, said in the comment |

</div>


**Connecting.** The value is followed as it is (T-11475's pass-through form), with no range. The fixed setting stays under it for when the function fails.

**Its Run draws the preview** with the value it returned: "The preview shows this run's value." with **Show saved value**. For now a good Run doesn't also save its value as the sample, so Layers draws the saved one.

**One Undo.** File, manifest and design change in one step, and Undo takes all three back. The file goes only while it still holds the starting text; else Undo disconnects it, the file stays, and the note says so. An Undo that takes the open file away goes back to the layer with its row in view, never to an empty editor or another file. Throw Away Changes follows the same rule.

**Opening and coming back.** It opens in Code at `return`. ‹ Layer goes back to the setting's row; VoiceOver says "Back to Opacity".

## Where it is, and tests

T-13111: `BuilderCodeFunction.swift`, `BuilderCodeFunctionBar.swift`, `BuilderPythonDefs.swift`; unit tests for the decisions, the old screen's UI tests moved to Code. T-13112, for each kind: the function is written, followed and compiles; Undo takes all back; ‹ Layer lands on the row.

No open questions.
{% endraw %}

</div>
