---
layout: "default"
title: "Plain words on a ready-made widget&#x27;s page (T-13216)"
section: "documents"
description: "Drawn by plain_widget_words_svg.py. The numbers are the rows below. add_glass is an example; Countdown has no such function. &quot;Opens its Page&quot; has no number because the code already says it (see &quot;Read and kept&quot;)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/plain-widget-words.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 66 · Sat Dec 26</span><span><code>pywidget/docs/design/plain-widget-words.md</code></span></div><h1>Plain words on a ready-made widget's page (T-13216)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-26. In the <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> tests on Build 25 (T-10509, `ops/evidence/ux/2026-12-25/report.md` 3.8, 3.10 and 3.11), people who had written nothing read "feeds 63 Values", "widget.py" and "Opens its code". One of them said it "made me think I was doing something wrong". This page says what those lines should say instead. The list of parts stays as it is; only its words change. No Swift is changed here.



*Drawn by `plain_widget_words_svg.py`. The numbers are the rows below. `add_glass` is an example; Countdown has no such function. "Opens its Page" has no number because the code already says it (see "Read and kept").*

## Words for the Investors to approve

**16 rows, and none waits for an answer.** 14 change words, and rows 11 and 12 keep today's.

- **Rows 13 and 15 to 17: approved.** They were one question on #462, and an Investor answered it on 26 December at 6:28 AM ET: "Approve A" (`log/rulings.md`). The four rows give the words as approved.
- **Rows 5 and 10 to 12: settled by the Home drawings.** an Investor answered #657 on 26 December at 8:17 AM ET, "A and C!", which approves the drawings as drawn (`log/rulings.md`; the drawings are in `home-drawings/`). "Open PyWidget" and "Nothing here yet" are in them. So are today's words for rows 11 and 12, and those stand.
- **Rows 1 to 4 and 6 to 9: ours to change.** They follow the voice approved in `creative/approved.md` item 8 (#141), which clears new sentences written the same way. That voice is in sentence case. Row 9 is the exception: "Edit Event" and the five titles like it are in title case, as Apple's short titles are and as "Add Event" already is in PyWidget.

The voice's approval leaves out the steps for putting a widget on the Home Screen. That is why the name those steps tell a person to look for (row 13) and the steps themselves (rows 15 to 17) were asked. Row 14 fell away on 26 December: it renamed "Python location widget", and since T-12879 iOS's list holds one PyWidget widget, which any location widget uses too.

**Where the voice and the drawings differ.** The approved voice calls the product "PyWidget", never "the app". Two sentences in the approved Home drawings say "the app": "A screen you open in the app." under New, and "A Page opens in the app." on the empty Home. The drawings are the newer approval and the more specific one, so the company decided on 26 December that their words stand, in those two places only. Everywhere else the voice's rule holds. Changing a drawn word would be a new question to the Investors, and this page doesn't ask it.

Paths start at `pywidget/ios/`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Words for the Investors to approve, scrolls sideways" data-n="1" style="--tw:1320px" markdown="1">

| # | Today's words, and the file | Proposed words | Why | Who decides |
|---|---|---|---|---|
| 1 | "Gets data · feeds 63 Values" (`App/Projects/ProjectPartsList.swift`, `getsData`; the second half is `feeds` in `App/Builder/BuilderProjectFiles.swift`) | **Gets the data to show** | The count means nothing to a person who built nothing. The line is the same for none, one or 63. | Ours to change: approved voice |
| 2 | "What Buttons do · actions.py" (`App/Projects/ProjectPartsList.swift`, `buttons`) | **What a button can do** | No file name. "Can" keeps it true when no button uses the function yet. | Ours to change: approved voice |
| 3 | "Page · scrolls" (`App/Projects/ProjectPartsList.swift`, `pageLine`) | **A screen in PyWidget** | "Scrolls" doesn't say what a Page is. | Ours to change: approved voice |
| 4 | "Widget · widget.py" (`App/Projects/WidgetActionSetting.swift`, and `nameLine` in `App/Projects/ProjectSetup.swift`) | **Widget** | The file name helps nobody here. The widget's own name is already on the screen. | Ours to change: approved voice |
| 5 | "Opens Projects", "Open Projects", "Default: opens Projects" (`App/Projects/WidgetActionSetting.swift`; the first two also in `Shared/WidgetSettingsIntent.swift`) | **Opens PyWidget**, **Open PyWidget**, **Default: opens PyWidget** | Projects becomes Home. In a widget's setting, "Home" would read as the iPhone's Home Screen. | **Approved as drawn** on 26 December (#657): "Open PyWidget". The other two say the same thing in the approved voice. |
| 6 | "Connect a data function or add a setting first: a layer follows a value either gives." (`App/Builder/BuilderBindings.swift`, `noData`) | **Nothing to follow yet. Connect data or add a setting, and this layer can change with it.** | Says what happened, then what to do. "Connect data" is what the Builder's own list is called. | Ours to change: approved voice |
| 7 | No words, only a dot on the checkmark (`App/Builder/BuilderTopLine.swift`, `BuilderDoneButton`). VoiceOver says "3 unsaved changes" on a widget, and "Unsaved changes" on a script or a Page. | A line under the checkmark, once: **Tap the checkmark to save your changes.** | A tester couldn't tell what the dot meant. | Ours to change: approved voice. It is a new line, so it needs a build task. |
| 8 | "Pinch" (`App/Builder/BuilderStylePanel.swift`, `BuilderStyleWords.pinch`) | **Pinch to zoom** | One word doesn't say what the pinch does. | Ours to change: approved voice |
| 9 | "Events", over the page that edits one event (`App/Pages/SettingsPage.swift`, `ItemEditor`) | **Edit Event** | You are in one event, not the list. It pairs with "Add Event". | Ours to change: a short title in title case, as Apple's |
| 10 | "No projects yet", with a code sign, `</>` (`App/Projects/ProjectBrowser.swift`, `emptyProjects`) | The Home drawing's **Nothing here yet**, with its outlines of a widget and a Page. If a build goes out before Home, only the sign changes, to the Widget row's four squares. | A person who chose no code shouldn't meet a code sign. | **Approved as drawn** on 26 December (#657). The sign alone is ours to change. |
| 11 | "Shows on your Home Screen and Lock Screen." (`App/Builder/NewProjectSheet.swift`, Widget) | No change: **Shows on your Home Screen and Lock Screen.** | The approved drawing of New has these words. | **Approved as drawn** on 26 December (#657) |
| 12 | "A screen you open in the app." (`App/Builder/NewProjectSheet.swift`, Page) | No change: **A screen you open in the app.** | The approved drawing of New has these words. The voice's rule about "the app" differs here (see above the table). | **Approved as drawn**, as row 11 |
| 13 | "Python widget", and under it "Shows a widget from your projects." (`Widget/PyWidget.swift`) | **Your widget**, and under it **Shows one of your widgets.** | A person who took Countdown doesn't know it is Python, and Projects is going. | **Approved** on 26 December (#462, option A) |
| 15 | "Search for PyWidget, swipe to Python widget, then tap Add Widget." (`App/Gallery/GalleryView.swift`, `add.home2`) | **Search for PyWidget, swipe to “Your widget”, then tap Add Widget.** | It must name what iOS shows. The quotation marks say that it is a name to look for, not the widget itself. | **Approved**, as row 13 |
| 16 | "Tap Add Widgets, choose PyWidget, swipe to Python widget, then tap a size." (`App/Gallery/GalleryView.swift`, `add.lock2`) | **Tap Add Widgets, choose PyWidget, swipe to “Your widget”, then tap a size.** | As row 15 | **Approved**, as row 13 |
| 17 | The same two sentences as Edit with AI tells them (`App/AIEdit/AIEditRegister.swift` and `App/AIEdit/AIEditInstructions.swift`) | **“Your widget”**, in its quotation marks, in place of "Python widget" | The chat and the Gallery must give the same steps. | **Approved**, as row 13 |

</div>


The approve covers all six steps. Rows 15 and 16 are the second step on each screen. The other four stay as `App/Gallery/GalleryView.swift` has them (`add.home1`, `add.home3`, `add.lock1` and `add.lock3`), and they no longer wait.

Today's words in these four rows were never approved: [`states/state-spec.md`](state-spec.html) section 9 lists the two in row 13 as drafts. On 3 November I wrote there that "Python widget" should stay because renaming it buys nothing. The tests say otherwise, so I have changed my mind.

## When each line is true

- **1.** Every function in that row gets data. If nothing shows the data yet, "to show" is still what it is for. It names neither a widget nor a Page, because either may show it.
- **2.** The row stands for a file, and may list several functions. The file's name is still where it is needed: hold the row, and what Rename and Delete File ask next names the file.
- **4.** The heading is over one widget's settings, on a screen titled with that widget's name, so the file name wasn't telling two apart. Since Build 25 the Builder's Setup leaves the heading out. The widget's settings screen (`WidgetSettingsView`) still has it. I found nothing that draws `nameLine` today; change it too, so the words can't come back.
- **5.** True before Home and after it: the tap opens PyWidget on its list. "Opens Projects" and "Opens PyWidget" are the same length, so the row wraps as it does today.
- **6.** Shown only when there is nothing to follow. It never names a colour or a symbol, because the rows differ from layer to layer.
- **7.** Shown the first time a change waits, until the first tap on the checkmark, and then never again. The same button is in two places: on a widget's screen, and on the one screen that scripts and Pages share. In both, the tap saves and closes the Builder. The line says only that it saves, because it answers one question, what the dot means; VoiceOver's hint already says both. It doesn't say "red", which is a theme's colour. It takes the place of "Pinch to zoom" and never stands beside it. VoiceOver keeps the words it has.
- **9.** Each list needs its own title: Edit Event, Edit Habit, Edit Item, Edit Place (two widgets), Edit Shortcut and Edit Site. That is one more optional word beside `add` in the page's own file. A Page without it, such as one a person wrote, says **Edit**.
- **13.** The list under it has every widget a person made or took from the Gallery. With none yet, the placed widget itself already says "No widgets yet".

For the largest text sizes the row lines are short: rows 1 to 3 have 20 to 21 characters, and the parts list lets a line wrap, never cuts it. Rows 6 and 7 are sentences on lines of their own, with room to wrap. None of this has been seen on a screen yet. Whoever builds a row looks at it at the largest size.

## Where the same words are used elsewhere

A string's English words are its key in `Localization/Localizable.xcstrings`, so two places with the same words share one entry.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Where the same words are used elsewhere, scrolls sideways" style="--tw:724px" markdown="1">

| Row | Also used in | What to do |
|---|---|---|
| 1 | The Builder's Code list says "feeds 63 Values" and "data function" from the same two strings. `ProjectPartsList` cuts the Code row's text at " · " to get its second half. | Change the parts list only, and stop reading that second half. Code keeps its words: whoever opens Code has gone looking for it. |
| 1 to 3 | `ProjectPartsListTests`; the help page `documents/app/projects-page.md` | New words in both |
| 4 | Two screens share the entry: the widget's settings and the project's name line. Shortcuts builds its own "Widget · Home" from the project's name (`App/Intents/RunScriptIntents.swift`). | Change both screens. Leave Shortcuts: its second half is a name, not a file. |
| 5 | The app and Edit Widget in iOS hold their own copies, and a test keeps them equal. Also `WidgetActionSettingTests`, `WidgetPlacementTests` and `EditWidgetUITests`, and the help pages `widget-tap-actions.md` and `widget-setup.md` with their drawings. | Change both copies together. [`ops/plans/home.md`](../company/home.html) step 10 says "Home everywhere"; this row is the exception. |
| 6 | Only here. The heading "Follows Data" and "Follows data" are in `BuilderRowFactsTests`. | Change the sentence, not the heading. |
| 7 | One button, used twice: `App/Builder/BuilderScreen.swift` (a widget) and `App/Builder/BuilderScriptPart.swift` (a script or a Page) | One line, in the button's own file, `App/Builder/BuilderTopLine.swift` |
| 8 | The layouts editor has its own hint. | Nothing |
| 9 | `ItemEditor` serves every list on every Page. | One word per list, in the catalog and the widgets' own files. Check `HabitsFocusUITests`, which looks for a bar called "Habits". |
| 11, 12 | Only the New sheet. The empty Home in the drawings also says "in the app". | Nothing. Both are built as drawn. |
| 13 | iOS shows it in its widget list and at the top of Edit Widget. Five test files look for it: `SystemStringsTests`, `WidgetKitCheckTests`, `ExtraLargeSizesUITests`, `LauncherWindowsUITests` and `WidgetLocationAskTests`. Many others have it only in a comment or a failure message. Eleven help pages in `documents/app/` say "Python widget". | Change only the shown name. The kind in code (`PyTreeWidget`) stays, or widgets already placed would be lost. `SystemStringsTests` compares row 13 with the table in [`states/state-spec.md`](state-spec.html) section 9, so change that table in the same commit. In the help pages, change it where it is the name iOS shows, `widgets-on-home-screen.md` first. Leave it where it means a widget written in Python, or tells what an older build showed. |
| 15 to 17 | Tests with the old sentences: `GalleryFaceTests` (rows 15 and 16) and `AIEditRegisterTests` (row 17). `pywidget/tests/dsl/test_ai_edit_screens.py` checks that the chat gives the Gallery's steps. [`documents/app/edit-with-ai-reads.md`](edit-with-ai-reads.html) is written by a script from what the chat is told. | Change all three rows in one commit, with both Swift tests, and make that help page again with its script. |
| 13 | "Pick a widget from your projects." (`Shared/WidgetPlacement.swift`) also says "projects". Nobody has seen it on a screen. | Leave it to Home's step 10. |

</div>


## Read and kept

I read the two pages from top to bottom in the testers' pictures. These lines stay:

- **"Functions"**, the group's heading. It is Evan's own word for it ([`setup-tab.md`](setup-tab.html), decision 3), so it isn't opened again. The line under each function now does the explaining.
- **`layers`**, the row's name. It is the function's real name in the widget's Python, not one of our labels, and the row opens that function. If a plainer name is wanted, the ready-made widget's function is what changes.
- **"Opens its code"** and **"Open its code"**. They show when a tap really does open code. Build 25 said it for Countdown. Since 25 December (T-8092) the code says "Opens its Page" there, or "Opens in the Builder" for a widget without a Page, so its words are mended without a change here. **Altitude still says it**, because it has no Page and no Builder design, and so does **Habit tracker** when Pro has locked the copy. A tap there really goes to the code. Other words would hide that, so what the tap does is what needs changing, in a task of its own. I read this in the code; it hasn't been seen on an iPhone.
- **"Follows Data"**, the heading. It belongs with "Follow…" and "Follows" on a layer's settings. Changing one would split the set.
- **"Widgets", "Sample data", "Small, Medium and 6 more", "Last runs", "Finished", "When tapped", "Show on Small"** and the line under Events. They are plain and true.
- **"Data function"** in other Builder sentences, such as "This widget has no data functions." They are deeper in the Builder, and a person meets them after connecting data. They would be a task of their own.
- **Edit Widget's "Widget" and "Parameter" rows.** They are T-13222, 28 December: "Parameter" goes, a script that reads it has a "Text" setting, and a copy that holds old text keeps the row as "Text for script".

## Before anyone builds it

- **The project's page goes when Home is built** ([`ops/plans/home.md`](../company/home.html) step 9). Rows 1 to 3 are worth building only if a build goes to testers before that, or if the list lives on somewhere else.
- **Rows 4 to 9 wait for nothing.** T-13370, which changed row 4's and row 5's file, is in the main app. Each of the six needs a build task, and one task can hold them all.
- **Row 10** is built with Home (T-13377).
- **Rows 11 and 12** need no build: the drawn words are today's.
- **Rows 13 and 15 to 17** are approved and wait for nothing. They need a build task, and they change together in one build: the name iOS shows, the Gallery's steps and Edit with AI's.

The table names each row's Swift file. Every new sentence in the app's own code also goes into `Localization/Localizable.xcstrings`. The exceptions are row 9, whose titles come from the seven widgets' own files, and row 17, which the chat reads as plain text.
{% endraw %}

</div>
