---
layout: "default"
title: "Where the buttons go: the patterns behind pywidget&#x27;s seven screens and the new-project chooser (T-6068)"
section: "documents"
description: "What this is. A research note, not a mockup. Each section names the patterns that apply to one screen, where each pattern comes from, and what I would do about it. Every Apple quote comes from a Human Interface\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/patterns.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 38 · Sat Nov 28</span><span><code>pywidget/docs/design/ui-review/patterns.md</code></span></div><h1>Where the buttons go: the patterns behind pywidget's seven screens and the new-project chooser (T-6068)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, 2026-11-28, for Maren (Projects, Builder, Page, the new-project chooser), Ines (First run, Editor) and Pernille (Gallery, Settings). Asked by Evan on #325 (c7249905259), 10:12 PM ET 11-28): deliberate, intuitive placement of buttons, with the Projects page putting existing projects first and the ways to make one behind a smaller "+".

**What this is.** A research note, not a mockup. Each section names the patterns that apply to one screen, where each pattern comes from, and what I would do about it. Every Apple quote comes from a Human Interface Guidelines (HIG) page fetched tonight under the standing <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> (one page at a time, signed out, saved with URL and date under `research/inbound/apple/`; the index is `research/inbound/apple/index.tsv`, rows tagged T-6068). Everything about other apps is marked **from general knowledge**: it is how those apps looked the last time I used them, not a page I fetched tonight, and anyone drawing from it should check on a device. The one rule this whole note rests on: **what people do most is largest and nearest; what they rarely do sits behind a smaller control.**

The mockups I read are the look picker's: [`pywidget/docs/design/new-look/README.md`](new-look-readme.html), the screens in `screens.py` and the HTML under `html/`. I changed none of them.

## 0. The six patterns that matter most (the first five are the ones to carry)

1. **The content is the page; creating is one symbol in the top bar.** Apple: "Provide actions that support the main tasks people perform. In general, prioritize the commands that people are most likely to want" (Toolbars). Every list-of-things app I know (Shortcuts, Scriptable, Notes, Freeform, Keynote, Pythonista; general knowledge) shows the existing things first and keeps "new" as one `+` or compose symbol at the trailing edge of the top bar. The Projects mockup's three start cards at the top of the screen break this; First run is the one place they belong. Apple's <span title="Can a buyer find it? Yes if the phrase is a store search suggestion or a top-10 app under it has over 100 ratings.">Pull</span>-down buttons page names the `+` shape outright: "An Add button could present a menu that lets people specify the item they want to add."
2. **One prominent button per view, and prominence by style, not size.** Apple: "Keep the number of prominent buttons to one or two per view" and "Use style — not size — to visually distinguish the preferred choice among multiple options" (Buttons). So "From scratch" in the chooser is made quieter by giving it a plain text style and the last position, not by shrinking it. Evan asked for "smaller and less prominent"; Apple's way to deliver "less prominent" is a quieter style in the same width.
3. **Symbols in bars, words in content.** Apple: "Prefer simple, recognizable symbols for items instead of text, except for actions like edit that aren't well-represented by symbols" and "Prefer system-provided symbols without borders" (Toolbars). So `plus` in the bar, "Select" as a word (it is an edit-type action), and never a bordered circle around a bar symbol.
4. **A tab bar navigates; it never acts.** Apple: "Use a tab bar to support navigation, not to provide actions" and "Don't disable or hide tab bar buttons, even when their content is unavailable" (Tab bars). Keep Projects / Gallery / Docs / Settings as they are in the mockups; never put New, Run or Get in the tab bar; show the Gallery tab on first run too.
5. **A scoped task goes in a sheet with Cancel on the left and Done on the right, and a swipe closes it.** Apple: "the Cancel button belongs on the leading edge of the top toolbar. When present, the Done button belongs on the trailing edge" and "Support swiping to dismiss a sheet" (Sheets). The new-project chooser, Settings sub-pages like the editor theme, and the Gallery "Make it mine" step fit a sheet. A long multi-step flow does not: "For complex or prolonged user flows, consider alternatives to sheets."
6. **Teach inside the app, not before it.** Apple: "Ideally, people can understand your app or game simply by experiencing it" and "Consider providing a collection of context-specific tips instead of a single onboarding flow" (Onboarding). First run is the Projects page with no projects, not a slideshow; the three starts and a Gallery row are the onboarding.

Sources for section 0 and the rest, each fetched 2026-11-28 ET, tagged T-6068 in `research/inbound/apple/index.tsv`:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 0. The six patterns that matter most (the first five are the ones to carry), scrolls sideways" style="--tw:748px" markdown="1">

| Page | URL | Fetched (ET) |
|---|---|---|
| Toolbars (includes the old Navigation bars page since June 9, 2025, per its change log) | https://developer.apple.com/design/human-interface-guidelines/toolbars | 10:20:22 PM |
| Tab bars | https://developer.apple.com/design/human-interface-guidelines/tab-bars | 10:20:56 PM |
| Buttons | https://developer.apple.com/design/human-interface-guidelines/buttons | 10:21:34 PM |
| Menus | https://developer.apple.com/design/human-interface-guidelines/menus | 10:21:50 PM |
| Sheets | https://developer.apple.com/design/human-interface-guidelines/sheets | 10:21:55 PM |
| Onboarding | https://developer.apple.com/design/human-interface-guidelines/onboarding | 10:22:00 PM |
| Pull-down buttons | https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons | 10:26:25 PM |
| Context menus | https://developer.apple.com/design/human-interface-guidelines/context-menus | 10:26:30 PM |
| Segmented controls | https://developer.apple.com/design/human-interface-guidelines/segmented-controls | 10:26:35 PM |

</div>


Earlier saved pages I re-read: Controls (T-4842, 2026-11-19; about Control Center, not relevant here), Widgets (T-1443, 2026-11-04), Accessibility (T-4542, 2026-11-15). I did not fetch a separate Navigation bars page: the Toolbars page says Apple folded that guidance in ("In iOS, a navigation-specific toolbar is sometimes called a navigation bar"), so one page covers both.

## 1. How the apps of this kind place "create" against "open existing"

All **from general knowledge**, iOS 17 and 18 era; check on a device before quoting a layout. "Trailing" means top-right in a left-to-right language.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. How the apps of this kind place &quot;create&quot; against &quot;open existing&quot;, scrolls sideways" style="--tw:1201px" markdown="1">

| App | What the main screen shows | Where "new" lives | What "new" opens |
|---|---|---|---|
| Shortcuts (Apple) | A grid of the person's shortcuts under a large "Shortcuts" title, with folders; Gallery is its own tab | One `+` at the trailing edge of the top bar | A new empty shortcut, editing at once |
| Notes (Apple) | The notes list for a folder, newest first | One compose symbol (square and pencil) at the trailing end of the bottom toolbar; the note count sits in the middle | A new empty note, keyboard up |
| Files (Apple) | Recents and Browse tabs; the files themselves | No `+` for a file at all; New Folder sits in the More (ellipsis) menu and in the long-press menu | A folder in place |
| Keynote, Pages, Numbers (Apple) | A Files-style browser of recent documents | One `+` at the trailing edge of the top bar | A template chooser, full-screen, with "Choose a Template" and a blank one first |
| Freeform (Apple) | A grid of boards, recents first | One compose symbol at the trailing edge | A new empty board |
| Reminders (Apple) | Lists and smart lists | "New Reminder" as a word-plus-symbol at the bottom-left; "Add List" at the bottom-right as plain text | A new row in place |
| Scriptable | A list of the person's scripts, with a gear at the leading edge | One `+` at the trailing edge | A new script in the editor, the name editable at the top |
| Pythonista 3 | A file browser (the Library) with recent files | A `+` at the bottom of the file list, which asks for the file's kind | A new file in the editor |
| Swift Playgrounds (Apple) | "My Playgrounds": large tiles for new items (App, Playground, "Get Started with Code") across the top, then "See All" into a gallery, then the person's own playgrounds below | The tiles themselves | A new playground or app from a template |
| Juno (Python notebooks) | Notebooks and folders in a Files-style browser | One `+` at the trailing edge | A new notebook |

</div>


What the table says, counted: nine of ten put existing work first. Of those nine, seven keep "new" as one symbol in a bar (Shortcuts, Notes, Keynote, Freeform, Scriptable, Pythonista, Juno), Files keeps it in the More menu, and Reminders uses a word beside the list. The one exception, Swift Playgrounds, is a learning app whose point is to start new lessons, and even it puts the person's own work below the tiles. pywidget is closer to Shortcuts and Scriptable than to Swift Playgrounds: once a person has a widget on the Home Screen, they come back to tweak it, run it and preview it. That is Evan's reading and it matches the pattern.

Also worth copying: Keynote's `+` does not create at once; it opens a chooser. That is the right shape for pywidget's new-project chooser because the new project has choices (which products it holds). Shortcuts, Notes and Scriptable create at once because they have nothing to ask.

## 2. Projects (Maren)

**What the mockup does now.** Large title "Projects", a "Select" pill at the trailing edge, search, then three start cards (a full-width accent "With blocks" card plus "From the Gallery" and "With Python" side by side), then "Recent" with the person's project cards.

**Patterns that apply.**

- *Content first, create behind `+`* (section 0.1; Toolbars "Actions"; Shortcuts, Scriptable, Notes, Keynote by general knowledge).
- *One prominent button per view* (Buttons): today the view has an accent start card, "Select" and a search field. The start card is the loudest thing on a screen whose job is to show existing projects.
- *Symbol in the bar, word for edit-type actions* (Toolbars): `+` as a symbol; "Select" stays a word because Apple names *edit* as the exception that symbols handle badly.
- *Large title* (Toolbars, iOS): "Use a large title to help people stay oriented as they navigate and scroll." Keep it.
- *Trailing edge holds the actions that must stay available* (Toolbars "Item groupings"): `+` and the More menu live at the trailing edge; search sits in the bar or just under the title.

**Recommendations.**

1. Remove the three start cards from Projects once the person has at least one project. Put a single `+` (SF Symbol `plus`, no border, no fill) at the trailing edge of the top bar, next to "Select". Apple's Pull-down buttons page names this exact case: "An Add button could present a menu that lets people specify the item they want to add," and says a menu of three items is the floor that makes opening it worthwhile. pywidget has exactly three ways to start, so the `+` is a pull-down with three items, in order: **New Project…** (opens the product chooser, section 9), **From the Gallery…** (switches to the Gallery tab), **From Scratch…** (an empty Python project in the Editor). The ellipses follow the Menus rule for items that ask for more. Select stays its own button: "Avoid putting all of a view's actions in one pull-down button." The three cards stay on First run only (section 3).
2. The project cards move up to where the start cards were. The first thing under search is the person's most recent project; on an iPhone 15-size screen that is four cards above the fold instead of two.
3. Each card's primary tap opens the project to edit (the Builder for a blocks project, the Editor for a Python one); a secondary action on the card ("Preview" or "Run") can sit as a small pill on the card itself, because previewing is the second most common thing people do, per Evan. Rarely used actions (Rename, Duplicate, Delete) go in the card's long-press context menu. Two rules from the Context menus page bind that: "Always make context menu items available in the main interface, too" (so Rename and Delete also exist in Select mode or in the project's own More menu), and destructive items go last, in red: "list them at the end of the menu and identify them as destructive." Hide an item that does not apply ("Hide unavailable menu items, don't dim them"); for instance no "Add to Home Screen" on a script-only project.
4. If "Select" and `+` sit together, keep them as separate items with space between: "Keep actions with text labels separate" (Toolbars) because a word next to a symbol can read as one button.
5. Keep "Recent" with its "See all" link, but consider whether "See all" is needed once the start cards are gone: with everything on one list the header can become a sort control (Recent / Name) instead.

**Risk to name.** Hiding creation behind `+` makes it slightly harder for a brand-new person to find. First run (section 3) covers that: on an empty Projects page the starts are the page.

## 3. First run (Ines)

**What the mockup does now.** Projects title, "No projects yet", three stacked start rows (With blocks with an accent chip, From the Gallery, With Python), then "New in the Gallery" with one tile that has Get and Make it mine pills.

**Patterns that apply.**

- *Onboarding by doing* (Onboarding): "Teach through interactivity" and "Postpone nonessential setup flows or customization steps." The empty Projects page is the onboarding; no slideshow, no permissions wall.
- *Empty state explains itself* (Tab bars: "If a section is empty, explain why its content is unavailable"). "No projects yet" plus the starts does that.
- *One prominent button*: the accent chip on "With blocks" is the one prominent element; the other two rows are plain. That is the right hierarchy and should survive into the chooser.
- *Optional tutorial lives in Settings* (Onboarding: "make sure it's easy for people to find if they want to view it later... in a help, account, or settings area"). The mockup's Settings already has "Show the tour again"; First run should not force the tour.

**Recommendations.**

1. Keep the stacked starts here, and make them the same three choices the `+` chooser offers (section 9), in the same order and words, so what a person learns on day one still holds on day ten. Under Evan's ruling the top row becomes "Build a project" (opens the chooser with the Builder assumed), then "From the Gallery", then "From scratch".
2. Keep the `+` in the top bar even on First run, dimmed or not, so the person sees where creation will live once the cards go. A control that is there on day one and gone on day two is the kind of "unstable and unpredictable" interface the Tab bars page warns about for tabs; the same spirit applies to bars.
3. Keep the "New in the Gallery" row: it is the "context-specific tip" Apple prefers to a tutorial, placed where it is useful.
4. Do not ask for anything (notifications, location, purchase) on First run. The Onboarding page: "Prefer letting people experience your app or game before prompting them for ratings or purchases."

## 4. Gallery (Pernille)

**What the mockup does now.** Large title "Gallery", search, a segmented control (All / Widgets / Starters / Parts), a section "Widgets, ready to use" with "See all 12", tiles with a Get or Make it mine pill.

**Patterns that apply.**

- *Content is the page*: the tiles are the content; there is no create here and there should be none. The Gallery's action is "take this", which belongs on each tile.
- *Primary role to the likely choice* (Buttons): "Assign the primary role to the button people are most likely to choose." On a tile, Get (accent) is primary and Make it mine is plain. Keep that; never make both accent.
- *Segmented control for the kind, search for the name*. The segmented control is a filter, not navigation; Apple's Tab bars page sends "controls that act on elements in the current view" to the content area or toolbar, which is where the mockup has it. The Segmented controls page allows "no more than about five segments on iPhone" and wants nouns: All / Widgets / Starters / Parts is four nouns, so it passes.
- *A scoped task in a sheet* (Sheets): tapping a tile for details, and "Make it mine", are scoped tasks; a sheet with Cancel at the leading edge and Done or Get at the trailing edge fits, and a medium detent lets the person peek: "consider supporting the medium detent to allow progressive disclosure of the sheet's content."

**Recommendations.**

1. One tap on a tile opens a detail sheet (name, what it does, what it touches, preview); Get sits in the sheet's trailing position as the primary action; Make it mine is a plain button under the preview. Get on the tile itself can stay as a shortcut, since nine-in-ten taps will be Get.
2. Keep "Touches: nothing"-style lines on tiles; they are the trust signal for a Python widget store and cost no button.
3. "See all 12" and the segmented control do the same job twice. Keep the segmented control (it is nearer the thumb and always visible) and drop the count-link, or turn the header into a plain label.
4. The Gallery tab stays visible even when the Gallery is empty or offline; show a reason in place (Tab bars: "Don't disable or hide tab bar buttons").

## 5. Editor (Ines)

**What the mockup does now.** A top bar with a back link to Projects, the project name "Weather" in the middle, a green accent Run pill at the trailing edge; a Blocks / Code segmented control; file tabs; a "Used by" line; the code; a run card at the bottom.

**Patterns that apply.**

- *One prominent action, trailing edge* (Toolbars: "Use the .prominent style for key actions such as Done or Submit... Only specify one primary action, and put it on the trailing side of the toolbar"). Run is that action in the Editor; the mockup places it correctly.
- *Standard Back* (Toolbars: "Use the standard Back and Close buttons... don't use a text label that says Back"). The mockup shows a chevron plus "Projects" (the previous screen's title), which is the standard form; keep it, never "Back".
- *More menu for the rest* (Toolbars: "Add a More menu to contain additional actions. Prioritize less important actions for inclusion in the More menu"). Rename, Add file, Share, Delete file, Project settings all belong in one ellipsis menu, not as separate bar items.
- *Menus list frequent items first with ellipses where more input follows* (Menus: "Prefer listing important or frequently used menu items first"; "Append an ellipsis to a menu item's label when the action requires more information").
- *Title under 15 characters* (Toolbars "Titles"): long project names truncate; design for it.

**Recommendations.**

1. Bar, leading to trailing: Back ("Projects"), the project name, then Run (prominent) and one More (ellipsis) menu. Nothing else in the bar. Three items a thumb can tell apart.
2. The More menu, in order: New File…, Rename Project…, Add to Home Screen (if the project has a widget), Share…, then a separator, then Delete File with the destructive role. Icons for all or none (Menus: "provide icons for all menu items in a group, or none of them").
3. The Blocks / Code segmented control is the second most-used control on this screen (Evan's direction has the Builder as the default way in, so people will switch to Code to look under the hood). Keep it at the top of the content, full width, as the mockup has it. It is the use the Segmented controls page names for iPhone, "to switch between closely related subviews", and its labels are nouns as that page asks; never add a third segment that performs an action ("Don't assign actions to segments in a control that otherwise represents selection state").
4. The run card: when a run finishes, the card's own action ("Open in widget", "Show the page") is the natural next tap and can be the card's one prominent pill. Errors should land in the card, not in an alert.
5. Keep the keyboard toolbar (indent, dedent, hide keyboard) separate from the top bar; it is an input accessory, not a toolbar in Apple's sense.

## 6. Builder (Maren)

**What the mockup does now.** Back to Projects, "Weather" in the middle, Blocks / Code segmented control, a stage with the widget preview, a Small / Medium size control, "Today · 5 blocks, top to bottom" with "Add a block" at the trailing side, then the block list.

**Patterns that apply.**

- *Content first, add at the edge of the list.* "Add a block" is the Builder's "new", and the mockup places it as a small accent word-plus-`plus` at the trailing side of the list header. That is the Reminders pattern (general knowledge: "New Reminder" as text plus symbol beside the list) and is right: the block list is the content, add is a small control.
- *Prominent action trailing* (Toolbars): the Builder has no Run; its prominent action is Done or "Put on Home Screen". Pick one, keep it at the trailing edge of the bar.
- *Context menu for rare block actions* (Menus): Duplicate, Move up / down, Delete on a block are long-press items, with drag to reorder as the direct route.
- *Modal state, contextual controls* (Toolbars, in its visionOS section, but the sense is general: "If your app can enter a modal state, consider offering contextually relevant toolbar controls... Be sure to reinstate the window's standard toolbar controls when the app exits the modal state"). Editing one block (a sheet with its fields) is such a state: Cancel leading, Done trailing, then back to the Builder's bar.

**Recommendations.**

1. Bar: Back ("Projects"), name, one prominent trailing action. If the project has a widget, that action is "Add to Home Screen" on first save and nothing afterwards (the preview and the Home Screen already agree). If a More menu is needed (Rename, Open in Code, Delete), it sits beside, as the only other bar item.
2. Keep the stage at the top and the size control under it; people look at the preview before they touch a block, so the preview is the "most used" element and earns the largest area.
3. "Add a block" stays where it is, small, at the list header; when the list is empty, a second, larger "Add your first block" appears in the empty space (the empty-state rule from section 3) and disappears once a block exists.
4. Tapping a block opens its settings in a sheet with a medium detent so the preview stays visible above it; Cancel leading, Done trailing, swipe to close (Sheets).
5. The blueprint variant's dimension lines are decoration; keep them off the hit areas of blocks (Buttons: 44 by 44 pt minimum).

## 7. Settings (Pernille)

**What the mockup does now.** Large title "Settings", grouped rows: PyWidget Pro / Restore purchase; Editor theme; Show the tour again / Support; Privacy Policy / Terms of Use / Acknowledgements; a footer about light and dark.

**Patterns that apply.**

- *Grouped rows, most used first* (Menus "Organization", by analogy: "People tend to start scanning... from the top"). A person opens Settings most often for the editor theme or to restore a purchase; legal links are last. The mockup's order is already right.
- *Rows that leave the app say so* (the mockup's `ext` arrow on Support, Privacy Policy, Terms). Keep the external arrow; a chevron promises an in-app page.
- *Ellipsis where more input follows* (Menus) applies to rows that open a purchase sheet: "Restore purchase" acts at once, so no ellipsis; "Buy PyWidget Pro…" would take one.
- *Tour lives here* (Onboarding): "Show the tour again" is exactly where Apple says to keep an optional tutorial.
- *No toolbar actions.* Settings has nothing to add or run; the bar holds the title only. If a Done is ever needed (Settings presented as a sheet from somewhere), it goes trailing.

**Recommendations.**

1. Keep the order: Pro, Editor, Help, About. Add nothing above Pro except, if the Investors ever want it, a one-row account or sync status.
2. Toggles for on/off settings (haptics, run on open) use the system toggle on the row, never a chevron into a page with one switch.
3. Pages behind a chevron (Editor theme) use the standard push with Back; a sheet is for a scoped task, a push for a sub-list.
4. Keep the version footer; it is where support asks people to look.

## 8. Page (Maren)

**What the mockup does now.** Back to Projects, "Events" in the middle, a well showing the widget as it looks now, "How your widget looks now", a list of events with an "Add Event" row inside the list card, a Past section, and a "Show on Small" picker row.

**Patterns that apply.**

- *The person's data is the content; add is a row at the end of it.* "Add Event" as an accent row inside the list is the Contacts / Reminders pattern (general knowledge) and the Apple square-button spirit ("adding or removing rows in a table... in close proximity to their associated view", Buttons, macOS section). It is right for a short list. If lists grow long, a `+` in the bar is reachable without scrolling; keep the row for lists under a screen and add the bar `+` only when the list regularly exceeds a screen.
- *Swipe to delete, long-press for the rest* (Menus, context menus). Deleting an event is a swipe; Duplicate and Edit are the row tap and context menu.
- *Preview on top* as in the Builder: the well is the most looked-at element and earns the top.
- *Picker rows* ("Show on Small"): a pop-up style row with the value and up-down chevrons, as the mockup draws, is the standard; do not turn it into a segmented control unless there are two or three fixed values.

**Recommendations.**

1. Bar: Back ("Projects"), the page's name, and at most one trailing item. Since the Page is the project's own user-facing screen, the trailing item is the one route back to building: an "Edit" word (Toolbars names *edit* as the action that symbols serve badly) that opens the Builder or the Editor, whichever made the project.
2. Keep "Add Event" as the last row of the live list, accent coloured, with a `plus` symbol; it is the second most common action on this screen after reading.
3. The explanatory lines under the list ("Medium shows the next three…") are the "context-specific tips" Apple prefers to a tutorial; keep them short and in place.
4. Past events can collapse behind a disclosure ("Past (12)") once they outnumber the live ones; a long list buries the picker at the bottom.

## 9. The new-project chooser (Maren), under Evan's ruling

**What Evan asked for.** Creating a project assumes the Builder; the person picks the product(s) the project holds (Page, plain script, widget and so on); the bare-bones files for each are made and the Builder opens; a From scratch choice stays, smaller and less prominent.

**Patterns that apply.**

- *A chooser after `+`* is the Keynote / Pages template chooser (general knowledge) and the Pythonista "new file kind" step: `+` opens a chooser, the chooser creates. Shortcuts and Notes skip it because they have nothing to ask.
- *Sheet, Cancel leading, Done or Create trailing, swipe to close* (Sheets). The chooser has a few choices and one confirm; that is a sheet, at the large detent so the choices sit still.
- *One prominent button, style not size* (Buttons: "Use style — not size — to visually distinguish the preferred choice"). Evan said "smaller and less prominent" for From scratch; the Apple-shaped way to be less prominent is a plain, borderless text button of the same width, last in the list. Prominence drops without the button getting hard to tap (44 pt minimum, Buttons).
- *Primary role to the likely choice* (Buttons): "Create" with the Builder is primary; it uses the accent; it is never destructive.
- *Ellipsis in the menu* (Menus): if the `+` ever becomes a pull-down menu instead of a direct tap, each item that asks a question ends with "…" ("New Project…", "From the Gallery…", "From Scratch…").
- *No settings up front* (Onboarding: "Postpone nonessential setup flows or customization steps. Provide reasonable default settings"). The chooser asks one question: what is in the project. Name, icon and colours come later, in the Builder.

**Recommended shape.**

1. Choose **New Project…** from the `+` menu on Projects (section 2); a sheet rises with "New Project" as its title, Cancel at the leading edge, Create at the trailing edge (accent, primary; dimmed until one product is chosen). If the team prefers a one-tap `+` that opens this sheet directly, that is also within the guidelines; the menu is the shape that keeps the Gallery and From-scratch routes one tap away without putting them on the sheet.
2. The body is a short list of products with checkmarks, in order of how often widgets get made: **Widget** (checked by default), **Page**, **Script**. Each row has a one-line plain description ("A widget for the Home Screen", "A page the widget opens", "A Python script you run in the app"). More than one can be checked; the row's own tap toggles it (Menus "Toggled items": a checkmark shows what is in effect).
3. Under the list, one quiet line: "Start from the Gallery instead" as a plain link, because that is the second most common way people start (First run order). It can go if the `+` menu already carries From the Gallery….
4. At the bottom, "From scratch (empty Python project)" as a plain text button, same width as the rows, no fill, no accent background, secondary text colour. It is the less prominent choice by style and position. Tapping it creates an empty project and opens the Editor on `main.py`. It appears in both places (the `+` menu and the sheet) because a person who has already opened the sheet should not need to back out to find it; if that feels doubled, keep it in the sheet and drop it from the menu, since the sheet is where the choice is made.
5. Create makes the bare-bones files for each checked product and opens the Builder on the first checked product. The Builder's Back goes to Projects, where the new project is now the first card.
6. On First run the same three choices appear as rows on the page itself (section 3), in this order: Build a project (opens this sheet), From the Gallery, From scratch. The words match the sheet's.
7. Do not offer "Blocks or Code" as the first question any more; under the ruling the Builder is assumed and Code is a segmented switch inside the project (section 5). Keep the words "Blocks" and "Code" for that switch only.

**What I would check on a device before this ships.** Whether a sheet at the large detent leaves the Create button reachable with one hand on a 6.1-inch phone (it does in Keynote's chooser by general knowledge, but pywidget's list is shorter and may fit a medium detent); and whether a dimmed Create reads as broken to a first-time person, in which case default-check Widget so Create is live at once, as item 2 says.

## 10. Across all screens

- **Hit areas**: 44 by 44 pt minimum for every control (Buttons). The mockups' 30 pt chips inside Settings rows are fine because the whole row is the hit area; the pills on Gallery tiles (30 pt tall) need a taller hit area than their drawn height.
- **Press states**: "Always include a press state for a custom button" (Buttons). Every pill and card the looks draw needs one; code-drawn looks can forget it.
- **Three groups at most in a bar, no bordered symbols, one prominent action, trailing** (Toolbars). This is the single checklist for every bar on the seven screens.
- **Tab bar**: four tabs, labels in single words, always visible except under a modal sheet (Tab bars). The mockups comply.
- **Colour**: "Avoid applying a similar color to toolbar item labels and content layer backgrounds" (Toolbars) and the same line for tab bars and buttons. The risograph and watercolor looks put colour in headers; the bar items on them should stay monochrome so they read as controls, not decoration.

## 11. What I did not do

- I fetched nine HIG pages and no more (the day <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> is twelve for the company; three are left for the others tonight). Layout, Search fields and Modality are the pages I would fetch next if a section above needs a direct quote.
- I fetched no third-party app page: the App Store (apps.apple.com) is terms-barred for scripts, and the other apps' own sites were not needed for a layout I could state as general knowledge. Every row in section 1 is marked as such.
- I changed no mockup, no site file and no board line.
{% endraw %}

</div>
