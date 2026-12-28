---
layout: "default"
title: "One list of settings for each widget (T-12882)"
section: "documents"
description: "Jeremy (#503) wants Settings &quot;implemented in the best and most natural way before tying it into the Edit With AI functionality&quot;."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/widget-settings.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/widget-settings.md</code></span></div><h1>One list of settings for each widget (T-12882)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-25, third pass. Pictures: `widget-settings/index.html`. **On main by 25 December:** the redraw at once
(T-12850) and section 2, changing the list in Setup (T-12978). The rest follows in section 7's order.

Jeremy (#503) wants Settings "implemented in the best and most natural way before tying it into the Edit With AI
functionality".


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:640px" markdown="1">

| Asked on 12-24 | Answer |
|---|---|
| Setup's settings show under Edit Widget (Evan) | One list feeds both |
| "Pre-populate with default settings selected" (Jeremy) | A filled row for each setting |
| Rows "just labeled “Setting”" (Jeremy) | iOS fixes the label. The value names the setting: "Place: Paris" |
| Redraw at once (Evan) | T-12850 |
| Settings, not set themes; any look (both) | A maker adds any setting |
| Location is a capability (Jeremy) | Any Place can offer it |

</div>


## 1. Where a setting lives

**Each widget has one declaration.** The app's values live in `premade.json`, a copy's own picks in iOS.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. Where a setting lives, scrolls sideways" style="--tw:589px" markdown="1">

| Case | The list |
|---|---|
| Builder design | `"settings"` in `blocks/<widget>.blocks.json` |
| Python only | `SETUP = [...]`: the same fields, read without running it (T-9950) |
| Builder turned off by a Python edit | `SETUP` if the script has one; else the kept design's list |
| Gallery copy | Its own design's, in the Gallery's words where unchanged (T-12849) |
| A Page or a script | None, and no card; it keeps its own files |

</div>


**Why `SETUP`:** the tab's name. `SETTINGS` is taken: compiled views hold it as `{key: default}`. `bound.py`, and
`project_code.py` for a design's Python layer, turn `SETUP` into that shape. Only a plain
list of entries with key and kind counts; otherwise the script runs and Setup says why. A `ui.Palette` (T-12807) joins the end.

**Before T-9950, no bundled widget may hold the name `SETUP`,** or Edit with AI could edit the wrong one. None does since
T-9863 (December 25). Check: `git grep -nw SETUP -- pywidget/widgets pywidget/tools` prints nothing.

## 2. Changing the list

**Setup gets Edit and Add a Setting**; the section leaves Layers. A layer's "Let people change it in Setup" makes a setting
tied to it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. Changing the list, scrolls sideways" style="--tw:449px" markdown="1">

| Change | In the Builder |
|---|---|
| Add | Name, then kind and choices. It joins the end, saying "Nothing uses this yet" |
| Rename | The name changes, its key never |
| Rename a choice | The saved value stays; the default takes the new words |
| Reorder | Drag in Edit |
| Remove | Asks first |

</div>


Placed copies keep their picks, except a removed setting's. In Python, keep the `key` and saved value.

**Remove says** "2 layers use Units. They keep what they show now." If Python has its key: "weather.py uses it and may stop
working." For a List: "Show picks from this list, so it goes too."

## 3. The Edit Widget card

Order: Widget, the settings, When tapped, and "Text for script" on a copy that holds text from the old Parameter row
(T-13222). Lists, dates, check-ins and saved apps stay in Setup. Every other setting gets a row, up to a widget's 12.

**Every row up to the last with a value shows.** Today a row after an empty one hides, yet its pick is drawn
(`WidgetPlacement.swift:624`). An empty row between lists nothing
when no setting is left.

**The send stores each setting's row in `setup-fields.json`** (T-12851, 25 December). The first choice, rows that work out
their setting from what the rows hold, can't be built: the rows fill, then every list stays at "Loading..." and the widget
never gets its values (seen in the iPhone 17e Simulator). A row reads only the Widget row.

- A setting keeps its row, whatever Setup's order. A new one takes the next row; with all 12 given out, the first row whose
  setting is gone.
- A removed setting's row says "Not used" while a row below it has a setting. The last rows hide.
- A value is **filled in** by iOS, **a pick**, or **a chosen "As in PyWidget"**. Each has its own id, with the key. A pick has
  its setting's kind too, and counts only while the setting is of that kind.
- What a person sets in a setting's own row, "As in PyWidget" included, beats an old pick elsewhere, never a filled one. Of two
  old picks, the higher row's counts.
- Words are looked up by key and value, so a rename shows.
- Known, and left: on a card placed before this, two rows can name one setting until the person sets one of them.
- Known, and left: a new setting avoids a removed one's key only while that key has a row. Once 12 rows have been given out, a
  new setting takes the removed one's row and the key is free again. A later setting of the same name and kind then meets the
  old pick on a card placed before.

**The build must prove that no card shows a wrong value.** What T-12851's probes had to show, and what each "no" means:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3. The Edit Widget card, scrolls sideways" style="--tw:640px" markdown="1">

| Question | If not |
|---|---|
| Does iOS ask each row's default again when the widget changes, and on an old card? | Fixed defaults, if iOS asks for their words again; else one "Settings" row with several picks, after telling Jeremy |
| Can a row's list and default read its own value, and the other rows'? | The fallback |
| Can empty rows be hidden, and do 12 fit? Can a shown row follow an empty one? Does a filled-in default count as a value? | Six rows; spare ones say "Not used" |
| Are a filled row's words new after Setup changes? | "Place: as in PyWidget" |
| Is a filled row's "As in PyWidget" ticked? Does a picked "Paris" read "Place: Paris"? | No tick. The list says "Place: Paris" too |
| Does an untouched row give the widget its filled id? | It gives nothing. Both follow the app |

</div>


## 4. Defaults, and "follows the app"

**The copy's pick, then Setup's value, then the default.**

- An untouched row follows the app, also after Setup changes: "Place: Paris (app)".
- A pick is that copy's own, **also when it equals the app's value today**. It starts that copy's own game or count, unless
  only colours hang on it. "As in PyWidget" brings the first back.
- "Place: as in PyWidget" comes first, with "Paris now" under it. Every line of the list names its setting, since iOS writes
  the picked line's words in the row (T-13588).
- Another widget keeps a pick only for the same key and kind.

## 5. What is a setting


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 5. What is a setting, scrolls sideways" style="--tw:624px" markdown="1">

| Thing | Setting? |
|---|---|
| Place, units, choice, switch, time, text | Yes |
| Location, Home and music permission | No: declared; the app asks |
| Palette | Only if a maker adds one |
| Colours set by hand, a free look | No, the design (T-12876) |
| Keys and passwords | Never: the Keychain. A Text setting's page says it is plain text |

</div>


**Current Location,** a choice inside Place, always follows the phone. A Place offers it with `"current": true`, which also
declares location.

*Note, 25 December (T-12879, Idris):* "always follows the phone" holds in a test build only. In an App Store build the app
supplies the place: a new one when PyWidget runs the script open in front, otherwise the last one it saved, which can be old.
The words a person reads must not say it follows them
(Location in any widget).


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 5. What is a setting, scrolls sideways" style="--tw:554px" markdown="1">

| | Shape |
|---|---|
| Setup saves | The last city as a stand-in: `{"name": "Paris", "lat": …, "lon": …, "zone": …, "current": true}` |
| A copy's pick | `{"current": true}` |
| Python reads `settings["place"]` | The first shape, filled in by the run: "Here", the fix, the phone's zone. No fix: the city. No city: `{}`, as today. Widgets use `location.sample()`; they refuse `last_known()` |

</div>


Distance's one-fix "Use Current Location" becomes **"Use Where I Am Now"**.

**Sky and its copies** have a switch, `use_current`, beside their one Place. Any such design shows one Place row; its Python
keeps the old key. An old On reads as Current Location and beats a picked city, whose row is then free. An old Off with no city means the app's.

## 6. What Edit with AI may do


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 6. What Edit with AI may do, scrolls sideways" style="--tw:589px" markdown="1">

| It may | It may not |
|---|---|
| Read the list, what Setup shows and what is on the card | Read or change a copy's picks |
| Add, rename, reorder or remove a setting, its choices, its default | Change what a person saved in Setup |
| Tie a layer or function to a setting | Put a key in a setting |

</div>


**One road:** it edits the list, the design check judges it, the usual send does the rest. It knows no screen or
row. It gives Remove's warnings first.

## 7. Building it

`App`, `Core`, `Shared`, `Tests` and `UITests` are in `pywidget/ios/`. **T-12849 merges as it is.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 7. Building it, scrolls sideways" style="--tw:727px" markdown="1">

| Step | Line | Files |
|---|---|---|
| 1 | T-12850 | Its own |
| 2 | T-12851: section 3; T-12849's tool then asks its rule | Its own, `App/AIEdit/AIEditMeasureTool.swift`. Fallback only: `App/Projects/WidgetSetupFile.swift`, `WidgetScriptSave.swift`, `App/Pages/PremadeSettings.swift` |
| 2, beside | **New: edit settings in Setup** (after T-10080) | `App/Builder/BuilderSettingsFields.swift`, `BuilderSetupPanel.swift`, `BuilderLayerRow.swift`, `BuilderSettingPage.swift` (new); `Tests/BuilderSurveySettingsTests.swift`, `UITests/BuilderSetupTabUITests.swift`; `documents/app/builder-blocks.md` |
| 3 | T-12879 | Its own |
| 3, beside | T-9950 (after T-9863's rename): `SETUP`, and only that in Edit with AI's rules | Its own, all of `App/Projects` among them; `pywidget/python/pywidget_builder/project_code.py` |
| 4 | **New: Current Location in Place** (after both of step 3) | `pywidget/python/pywidget_builder/catalog.py`, `design.py`, `community.py`; `App/Runtime/_pywidget_runtime/bound.py`; `Core/Sources/PyWidgetCore/BuilderDesignReader.swift`; `App/Builder/BuilderSettingsFields.swift`; `App/Pages/PlacePicker.swift`, `PremadeSettings.swift`, `SettingsPage.swift`; `App/Projects/SendLaneScan.swift`, `WidgetSetupFile.swift`; `Shared/WidgetSetup.swift`, `Tests/WidgetSetupTests.swift`; `pywidget/widgets/premade/sun.py`, `sun.blocks.json`, `catalog/sun.json`; `documents/app/widget-setup.md` |
| 5 | **New: teach Edit with AI section 6** (after step 4) | `App/AIEdit/AIEditInstructions.swift`, `AIEditBuilder.swift`; `documents/app/ai-edit.md` |

</div>


**Turns on shared files,** one line at a time. A palette line (T-12802 to T-12807) that isn't ready never holds up step 4.
Any other line naming one of these files, like T-11896, goes between.


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 7. Building it, scrolls sideways" style="--tw:640px" markdown="1">

| File | Order |
|---|---|
| `BuilderSettingsFields.swift` | New Setup line, T-12803, T-12804, step 4 |
| `builder-blocks.md` | New Setup line, T-12802 |
| `catalog.py`, `design.py`, `BuilderDesignReader.swift` | T-12802, step 4 |
| `WidgetSetup.swift`, `widget-setup.md` | T-12851, T-12803, step 4, T-12807 |
| `WidgetSetupFile.swift` | T-12851 (fallback only), T-12802, T-9950, step 4 |
| `PremadeSettings.swift` | T-12851 (fallback only), T-12802, T-12803, step 4 |
| `AIEditInstructions.swift` | T-12849, T-9950, step 5 |

</div>


**T-12804 adds a palette from Setup's Add a Setting, not Layers,** so it needs the new Setup line.

**Checks.** "As in PyWidget" clears an old Units pick in row 1. Place a copy with Paris, move Units first, change Units: Place is
still Paris. Remove row 2's setting: row 3 still shows. An untouched card uses the widget's own folder. VoiceOver can reorder.

**For the Investors:** nothing.
{% endraw %}

</div>
