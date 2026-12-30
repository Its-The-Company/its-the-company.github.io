---
layout: "default"
title: "How the AI works across the app (T-12669)"
section: "documents"
description: "Amended 2026-12-29 (T-14664): one place for the AI, the rule for its button and its chat on every screen, and how to ask from a chosen layer. Evan asked for it on #688) at 10:25 AM ET. None of that part is built except\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/ai-across-the-app.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/ai-across-the-app.md</code></span></div><h1>How the AI works across the app (T-12669)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-24, with Idris (the code and the screens), Pernille (what Claude is told, and what went wrong) and Wrenna
(other apps). Evan asked for this on #633) at 12:12 PM and
12:18 AM ET, and answered our two questions at 8:47 AM; his answers are in the plan now, and in his words
[at the end](#what-the-investors-decided). This began as a plan with nothing built; some steps have
been built since, and `documents/app/ai-edit.md` says which. "Guess" marks what nobody has tried or measured.

**Amended 2026-12-29 (T-14664):** [one place for the AI](#one-place-for-the-ai-t-14664), the rule for its button and its chat on
every screen, and how to ask from a chosen layer. Evan asked for it on
#688) at 10:25 AM ET. None of that part is built except where it says so.

## The answer in ten lines

1. **One assistant, "Edit with AI", with a chat for each thing:** the app, a layout, a project.
2. **You never ask twice.** When work belongs in another chat, your words go along.
3. **A change to something you have happens at once, with Undo.** Something new is shown first, and one tap builds it.
4. **One prompt can make a whole Home Screen.** Your widgets and the Gallery's appear at once; new ones are drawn in place.
5. **What you see is the real widget,** drawn by the app with sample values. Build makes the projects and uses no AI.
6. **Every piece says Yours, Gallery or New.** The app writes that, never the AI. Tap a piece to swap it.
7. **If one piece fails, the rest stays.** Try that one again, or build without it.
8. **"Give everything red theming" is one theme on the layout,** set by the app. It isn't the AI rewriting each widget.
9. **Icons are drawn from shapes the AI writes.** Claude writes drawings, not photos. You put the icons on the Home Screen by hand.
10. **No key? You can look around and write your wish first.** The key is asked for when you tap Send.

## How it works today

Read in the code on 12-24. Not watched in the running app.




<div class="tbl" role="region" tabindex="0" aria-label="Table 1: How it works today, scrolls sideways" style="--tw:960px" markdown="1">

| Where | What the AI may do | What is missing |
|---|---|---|
| **The app's chat** (Projects, Gallery, Settings) | Make, rename and file projects; search the Gallery; change a setting, after asking | It can't make or change a widget. It says to open the project and ask again there: about 8 taps, and you type it twice. No + for pictures |
| **A project's chat** (its page, the Builder, a Page, the code editor) | Change that project's files at once, with Undo; take pictures and files | It sees no other project and no Gallery. Pictures come from Files, not Photos |
| **Settings, "Edit with AI (your own key)"** | A third, older form for one project | Not saved. It never shows Claude's questions |
| **A layout** | Nothing on 12-24. Since then its chat opens under the page (T-12698) | A chat was written on a branch (T-8659) |
| **An icon set** | Nothing | Icon sets aren't built. The plan has six shapes, and none is a flower |

</div>


Four things matter most for this plan:

- **Claude isn't told enough.** Its rules say Builder widgets come in Small and Medium only, which is out of date. It never
  hears a widget's size in points, the person's theme, or how to design well.
- **It never sees its own work,** and nobody has measured how good its designs look.
- **It can't open most Gallery designs.** 11 of our 18 are over its limit of 32 KB a file.
- **An empty chat is a white page.** No screen says where a key comes from, or what a request cost in money.

## One place for the AI (T-14664)

> **Tap the sparkles at the top right, and the same chat opens: under your work on iPhone, beside it on iPad.**



This is how a widget in the Builder works today, taken to every other screen. It adds no screen. It takes away the full-screen
chat, the iPad's chat window in the middle, the wand, and a second way in from the editor's More menu.

### The details

- **The button.** The sparkles are the first of the buttons at the top right: left of +, More, Run or Done. They are outlined
  while the chat is closed and filled while it is open. Tapping them again closes the chat.
- **iPhone.** The chat takes about the lower half. Your screen stays above it and still works. The handle gives either one
  more room. The tabs at the bottom go while the chat is open.
- **iPad.** The chat takes the right side. The tabs at the top and the button don't move. In a window under 760 points wide, the
  width at which the Builder goes to one column today, the chat opens under your work, as on an iPhone.
- **One top line in every chat.** Left: the way back ("Layers" or "Code" in the Builder, "Close" elsewhere). Middle: "Edit with AI"
  and what the chat is about. Right: the list of chats, and More. Close, at the left, leaves the chat; Done, at the right, puts the
  keyboard away. On a small iPhone Done stands in this line, in place of the list and More, while you type.
- **Offers inside a feature may stay** (Fix with AI, Make one with AI, Describe Your Home Screen, Ask Edit with AI) if they open that
  same chat, in that same place, with your words or the subject filled in. Nothing is sent until you tap Send.
- **One symbol.** The sparkles mean the AI and nothing else does. The row for your key in Settings gets a key.
- **One exception: a Page or a game shown full screen has no button,** because you are using it and it needs the whole screen.
  Done takes you back to a screen that has the sparkles.
- Sheets, history, sharing and a run's page need no sparkles of their own. The rule says where the AI is when a screen has it.

### Every place today

Read in the code at `1f548383c3`, 2026-12-29; paths are under `pywidget/ios/App/`. Not watched in the running app. **Of 15
places, 1 kept the rule and 14 broke it.** With T-14728 a layout's chat (6 and 15) keeps it too: 3 keep it and 12 break it. One of the
12 (8) is already right on iPhone and wrong only on iPad.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Every place today, scrolls sideways" data-n="1" style="--tw:1320px" markdown="1">

| | Place | In the code | Where the button is, and what it opens | Verdict |
|---|---|---|---|---|
| 1 | Projects | `Projects/ProjectsView.swift:104`, `:134` | Sparkles, left of + and More. A full sheet | Breaks: the sheet |
| 2 | A project's page | `Projects/ProjectsView.swift:986`, `:1038` | Sparkles, left of More. A sheet | Breaks: the sheet |
| 3 | Gallery | `Projects/AppShell.swift:421`, `Gallery/GalleryView.swift:488` | Sparkles alone. A sheet | Breaks: the sheet |
| 4 | Settings | `Projects/AppShell.swift:429` | Sparkles alone. A sheet | Breaks: the sheet |
| 5 | Layouts | `Layouts/LayoutsTab.swift:450`, `:400` | Sparkles, left of +. A sheet | Breaks: the sheet |
| 6 | One layout | `Layouts/HomeScreenRow.swift:391`, `Layouts/LayoutEditorView.swift:224` | Sparkles. The chat opens under the page | Right since T-14728: under on iPhone, beside on iPad, with the Builder's top line. Before, it was under on iPad too |
| 7 | The Builder, a widget | `Builder/BuilderScreen.swift:1719`, `AIEdit/AIEditOverBuilder.swift` | Sparkles. Under the widget, or at the right on iPad | **Keeps it.** A widget the Builder isn't editing still has its chat below on iPad |
| 8 | The Builder, a Page or a script | `Builder/BuilderScriptPart.swift:493`, `:395` | Sparkles. The chat opens under the drawing | Right on iPhone. Under on iPad too |
| 9 | The code editor | `PyWidgetApp.swift:2951`, `:2970`, `:3004` | Sparkles after Run and Clear, and a wand row in More. A sheet | Breaks: order, second way in, wand, sheet |
| 10 | A Page, full screen | `Pages/ProjectPage.swift:399`, `:417` | A wand beside Done. A sheet | Breaks: the button goes (the exception) |
| 11 | Fix with AI on a project's page | `Projects/ProjectSetup.swift:586` | Beside the error. A sheet, words filled in | Breaks: the sheet |
| 12 | Fix with AI on a run's page | `WidgetActivityView.swift:760` | Beside the error. A sheet; from the Builder, already in its panel | Breaks: the sheet |
| 13 | Make one with AI, in a Gallery search that finds nothing | `Gallery/GalleryFront.swift:292`, `Gallery/GalleryView.swift:946` | Under the words. A sheet, words filled in | Breaks: the sheet |
| 14 | The new Gallery front, in test builds | `Gallery/Showcase/ShowcaseSentenceAnswer.swift:138`, `Gallery/Showcase/ShowcaseTab.swift:89` | An offer in the search's answer opens a sheet. No sparkles on the front | Breaks: no button, and the sheet |
| 15 | Describe Your Home Screen, on an empty layout | `Layouts/LayoutEditorView.swift:184` | A big button. The chat opens under the page | As 6 |

</div>


The wand is also in Settings on "Edit with AI: Key and Model" (`AIEdit/AIEditAccess.swift:106`) and on the screen for buying
(`Store/ProPaywallView.swift:673`). Neither opens the chat, so they aren't counted.



### Every planned place


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Every planned place, scrolls sideways" style="--tw:937px" markdown="1">

| Planned | Where it is drawn | Verdict |
|---|---|---|
| Your own Gallery card | [`own-cards/README.md`](own-cards-readme.html) (T-14642) | Keeps it: the Builder's sparkles, with "Gallery Card" named in the message |
| A Python layer's settings | `python-layer-settings/` and [its plan](../company/python-layer-settings.html) (T-14484) | "Change with AI…" becomes the row "Ask Edit with AI…". "Ask AI for Settings…" and "Fix with AI…" stay as offers, with sparkles and no Pro tag |
| Changing a function | [python-switch.md](python-switch.html) | The same: right as offers if they open this chat with the function named. The wand and the Pro tag go |
| Themes for a screen | [screen-themes.md](screen-themes.html) | "Make with AI" opens the layout's chat with words filled in |
| Steering a look | [steer-a-look.md](steer-a-look.html) | Keeps it: no button of its own |
| Icons | [icon-sets.md](icon-sets.html) | Keeps it: the chat of the project |
| Change with AI after Get in the Gallery | question 1 below (T-12695) | Keeps it: an offer that opens the copy's chat |
| The other layout steps | the table of steps below | Keep it: all in the layout's chat |

</div>


"Pro" is never drawn beside any of these (an Investor, 12-16).

### Asking from a layer

The Builder keeps the simple settings, and what is complicated goes to Python or to Edit with AI (Evan and Jeremy, #688). So
the way from a layer to the chat matters most. Today the chat is told only which widget's file is open (`Builder/BuilderScreen.swift:520`), so
a person has to describe the layer in words.



- **What you have chosen goes along.** With a layer chosen, the chat's message box names it: "Text: Water today". The × takes it out, and
  you ask about the whole widget. Tapping another layer above puts that one in. The message you sent keeps the name above it.
- **Every layer's settings have the row "Ask Edit with AI…",** just above Advanced Options, a Python layer's too. The sparkles
  at the top do the same with a layer chosen. The row is there because that is where people look when no setting fits.
- **A button's list of actions has the same row,** "For anything that isn't in this list". It takes the place of the sentence that shows
  `def name(state, args)` when a project has no functions (`Builder/BuilderButtonFunctions.swift`, shown by `Builder/BuilderPalette.swift:382` and
  `Builder/BuilderControl.swift:430`). When a project has functions, they are listed first and the row is last. A tap closes the list
  and opens the chat with "When this is tapped, " begun.
- **When layers aren't enough,** Claude says why in a sentence and offers one Python layer, with Add and Not Now. Today it isn't allowed
  to and stops. That change is T-13680 and T-14430; only its place in the chat is drawn here.

**Not built:** the name in the message, both rows, and Claude's Python layer. **Built:** the chat's place in the Builder.
On a small iPhone the row's room comes from the plan for a shorter layer page, so whether both fit without scrolling is a guess.

### Screen by screen

Each has a dark twin (`…-dark.png`). Made by `ai-across-the-app/one-place/shoot.py` from `sheets.js`, `place.js` and `place.css`; every
picture is drawn in code.











### What it replaces, and what nobody has tried

- **It replaces two drawings the Investors approved on December 11:** the app's chat as a full sheet (frame 12 of
  [builder-code-and-parts.md](builder-code-and-parts.html)) and the iPad's window with the list of chats beside the chat (frame 23). The list of chats
  stays, behind its button. The post on #688 asks if that is all right.
- **Opening something from the app's chat.** A project the chat makes opens above it, and the chat becomes that project's own, as it does
  today inside the sheet. If you open a project from the list yourself, the app's chat closes and is kept.
- **The keyboard on an iPhone.** In the Builder today the widget folds to one line while the keys are up, and comes back when they
  go (`AIEdit/AIEditOverBuilder.swift:269`). T-14728 tried it with a layout on an iPhone SE: the page is 120 points
  high, and three lines of the chat and part of a fourth show over the message box. The frames that show words being typed are drawn without the keyboard, except frame 4 of `code-light.png`.

## How it all connects



**The one rule for Undo and Build.** A change to a piece you have happens at once, with Undo (Evan's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> of 12-05). Pieces
that are added to a layout are shown first and wait for Build (Evan's yes on #524, question 9). The page's own Undo button takes
back the last change, yours or the AI's; Undo All in the chat takes back everything from one Build.

**Every way a request can start**


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: How it all connects, scrolls sideways" style="--tw:640px" markdown="1">

| You start from | What happens |
|---|---|
| **An empty layout** | "The whole path" below |
| **A layout with things on it** | The same chat changes it. It takes the place of "Suggest a layout" and "Arrange for Me" |
| **A widget of yours:** "make the rest match this" | Say it in the layout's chat. It reads that widget's colors and shapes first, and leaves the widget as it is |
| **A Gallery widget:** "this one, but floral" | Get it, then tap **Change with AI** on the note that follows. That opens your copy's own chat. The Gallery's own is never changed |
| **A Gallery layout** | Get makes it yours. Then its chat changes it, like any other |
| **Another layout:** "make this match Work" | A layout's chat can read your other layouts, but changes only its own. Two layouts can wear the same theme |
| **Several pages** | It plans one page at a time, so you see the first before you pay for the next |
| **A picture or a file** | + in any chat |
| **A widget that failed** | Fix with AI on its page |
| **Other people's widgets** | After 1.0, with the Gallery's community part. The AI reads their words as text, never as orders |

</div>


**Three people each choice was held against, on paper only**

- **Ana, first day, wants a pretty screen.** No widgets, no key. She can ask for any style in her own words, or tap a short thing to ask for, and
  gets one Build.
- **Ben has ten widgets.** The plan uses his before the Gallery's, and never changes one he didn't name.
- **Chloe writes Python.** Nothing opens by itself, nothing is suggested over her code, and a layout's chat can't touch her files.

## The whole path











Frame 10 is the placing card of [home-layouts-final.md](home-layouts-final.html), with the icons after the rest. On a layout that isn't
Current, the big button of frame 8 is Make Current. The drawings leave out the page buttons.

**What is honest to promise for "floral"**

- **Widgets: yes.** The Builder's shapes take curves, and any piece can turn, so a flower can be drawn today. A study of ours did
  it. Nobody has asked Claude for one yet, so how good it looks is a guess.
- **The Gallery: little.** Searching "floral" or "flower" finds two drawings, Rose and Sunflower, each a widget of its own on
  the Patterns card (T-12691). Neither is a picture of a flower: one is a curve with petals, the other a sunflower's seeds as
  dots.
- **A Gallery widget in floral colors, as in frame 3:** after the layout's theme, steps 14, 29 and 30. Until then it keeps its own.
- **Icons: not yet.** Nothing in the app draws one. It takes steps 32 to 35.

## The seven questions

### 1. Several new widgets from one prompt


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 1. Several new widgets from one prompt, scrolls sideways" style="--tw:865px" markdown="1">

| Question | Options and what each costs | Pick |
|---|---|---|
| Shown first, or made at once? | At once: fast, but four projects to clean up when it's wrong. **Shown first:** one more tap | **Shown first** |
| What is shown? | A named box: cheap, tells you nothing. **The real design with sample values:** the AI's work is done here. The finished widget with live data: slowest, wasted if you discard | **The real design** |
| One chat or one for each? | Four chats: each reads the rules again, about twice the tokens, and they don't match. **The layout's chat draws them all:** one look, one Undo | **The layout's chat** |
| Together or in turn? | All in one answer: cheapest, but a blank wait. **One at a time:** reads more, mostly at the low repeat price | **One at a time,** each appearing in its place |

</div>


- **They match** because Claude writes one short look first: colors, typeface, corners and a small motif such as a petal. Every new
  widget uses it.
- **Four new widgets at most before it asks.** For more, the plan shows the empty places and one button: "Draw 3 More".
- **Stop** keeps what is drawn. **One of four fails:** its place stays, with Try Again and Build Without It.
- **Data.** Claude writes the part that gets the data while it draws the piece, and the plan says "Shown with sample values". If the
  data doesn't come after Build, the widget's page has Fix with AI, and its chat already knows the error.
- **Build** is the app's own work: it makes the projects, adds the Gallery's widgets and fills the layout.
- **Undo All** stays in the chat after the app is closed, and each piece has its own Undo. A widget you have changed since
  is kept, and the app says so.
- **Later.** Say it in the layout's chat, or tap the widget. Each new widget's own chat begins with what you asked for it, so
  it knows. If you move something while Claude works, your move stands.
- **Leaving the app.** iOS usually gives about 30 seconds. The plan and every finished drawing are saved, and Carry On does the rest.

### 2. Yours, the Gallery's or a new one


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 2. Yours, the Gallery&#x27;s or a new one, scrolls sideways" data-n="3" style="--tw:662px" markdown="1">

| Options | Cost | |
|---|---|---|
| Ask for each piece | Four questions before you see anything | |
| Let you choose from a list first | Work before the first picture | |
| **Show what there is, draw only what is missing, and offer a new one on a tap** | Sometimes a wrong first pick | **Pick** |

</div>


For "a Home Screen with floral icons and widgets", step by step:

1. The app gives Claude your widgets, and the Gallery's with sizes and colors. Today it gives no colors or sizes.
2. Claude uses what fits: yours first, then the Gallery's. It draws a new one only where nothing fits, or where you asked for one.
3. Each piece has its label: **Yours, Gallery or New.** The app knows where a piece came from; the AI doesn't get to say.
4. Tap a piece: others that fit, **Make a New One,** or Remove. Swapping costs no AI credit.
5. Icons go the same way: a set you have comes first, then new ones. The Gallery has no icon sets today, so an icon is Yours or New.
6. "Only mine" or "all new" stays chosen for that chat, and is shown above the message box.

**It asks only what a picture can't answer,** such as which city or whose birthday. Everything else it shows. We found no other
app with a clear pattern for "library or new", so this one is ours to test.

### 3. Icons


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 3. Icons, scrolls sideways" data-n="3" style="--tw:692px" markdown="1">

| Options | Cost | |
|---|---|---|
| Six shapes of ours, in your colors (today's plan) | Least work. No flowers | |
| **Claude writes a small drawing: circles, curves, colors, and a sign we drew, such as a camera** | The icon file must hold a drawing, and the app must draw it | **Pick** |
| Your own pictures, made with AI or not | No request to Claude. Already planned | **Also** |

</div>


- It is the same kind of drawing as a Builder widget, so there is one way to draw. **One difference:** no Apple symbols, whose
  terms bar them from icons. No logos.
- **Pictures made with AI are allowed for you.** The app's own look and the company's own work have none. The limit is what Claude can
  do: it writes drawings from shapes and code, not photos or paintings. A picture comes from Photos or a file, and it may be one you
  made with AI somewhere else. Making one inside the app, with Apple's Image Playground, is a line for after 1.0 (T-11737).
- **The six shapes are no longer the AI's only choice.** They stay, approved for now on #524. What a person's AI draws for them is that
  person's own, not PyWidget's look, so we don't ask for a new approval.
- **Said before the work, not after:** you add each icon by hand in Shortcuts, and it shows no red badge. So you choose which
  apps get one. In frame 7 the person keeps the old icons of Chat and Mail.
- Icons can wait for another day. The widgets don't need them.

### 4. The three kinds of chat


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 4. The three kinds of chat, scrolls sideways" data-n="3" style="--tw:692px" markdown="1">

| Options | Cost | |
|---|---|---|
| One endless chat that knows where it is | Old talk is paid for again in every request, and mixes up projects | |
| Three separate ones, as today | You ask twice | |
| **One assistant, a chat for each thing, work handed on** | The hand-over must be built | **Pick** |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 4. The three kinds of chat, scrolls sideways" style="--tw:741px" markdown="1">

| Chat | May change | Hands on |
|---|---|---|
| **The app's** | Projects, folders, settings after asking, new layouts and widgets to start | A change to a widget goes to its project; a Home Screen goes to a layout |
| **A layout's** | Places, sizes, theme, background, icons, and the Builder widgets on it | A widget in Python goes to its project's chat, with your words in the box. You tap Send |
| **A project's** | Its own files, as today | "Another widget like this" starts a new project |

</div>


- **A layout's chat takes any prompt, and any picture or file:** "move the weather widget to the bottom right", a screenshot of your
  Home Screen, or a photo whose style you like.
- **"Give everything red theming"** sets the layout's theme, with one Undo. It can't reach widgets in Python that set their own colors,
  the widgets Claims and Patterns, or icons already on your Home Screen. The app names what kept its own colors.
- A widget changed from a layout has the same card and Undo in both chats. If it is on another layout too, the card says so: "Also on Work".
- **Finding a chat again:** open the thing, and its chat is there. The list of all chats is in each chat; a row opens
  the project, as Evan ruled on 12-11, and now with its chat already showing.
- One word on screen, **chat**. Today it is "chat", "session" and "conversation" by turns. One symbol, the sparkles; the wand goes.

### 5. The AI button

Always the same symbol, at the top right, left of +. The head of the chat says what it works on. Where the chat opens on each screen, and
what breaks that today, is in [One place for the AI](#one-place-for-the-ai-t-14664).


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 5. The AI button, scrolls sideways" style="--tw:888px" markdown="1">

| Screen | What it opens | What an empty chat offers |
|---|---|---|
| Projects | The app's chat | "A widget that shows…", "A new Home Screen", "Put my projects in folders" |
| A project | Its chat | "Change its colors to…", "Make the text bigger", "Add a widget that shows…" |
| Builder | The project's chat, under the widget, as today | The same three, for the widget in view |
| Code editor | The project's chat | Nothing. The button only |
| Gallery | The app's chat | "Find a widget that shows…", "Make a widget that shows…". An empty search has "Make It with AI", with your words |
| A Gallery widget's page | None. After Get, the note has Change with AI: your copy's chat | The same three as a project |
| Layouts | The app's chat | "A new Home Screen", "A Home Screen for work" |
| A layout with nothing on it | The layout's chat, below the page | "My widgets on one page" (once you have one), "A page for work", "A page for mornings" |
| A layout with things on it | The same chat | "Move the widgets to the bottom", "Make room for one more widget" |
| A Page | The project's chat, from the Page's Builder | "Add a button that…", "Make the text bigger" |
| An icon set, once they are built | The project's chat | "Icons for the apps in my dock", "Make the signs bigger" |
| Settings | The app's chat, as Evan ruled for every main screen | "Turn off line numbers", "Let widgets update in the background" |

</div>


**An empty chat is an open box.** You can ask for any style, so there are no styles or colors to pick from (Evan, 12-24). Under
"Or tap one of these to start" are two or three short things that can be asked for on that screen. A tap writes the words in the box, a
second tap takes them out, what you typed yourself stays, and nothing is sent. Where the words end in "…", you finish them. They go
away with your first message and come back with New Chat. Each is shown only once the AI can do it.

**Where it should not be:** over a Page or game while you use it, on Place It on My iPhone, or over Python code as a suggestion. It
never opens by itself. In Settings the older form goes, and its row opens the key and the choice of model.

### 6. No key, or no idea what to type




<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 6. No key, or no idea what to type, scrolls sideways" style="--tw:846px" markdown="1">

| Question | Options and cost | Pick |
|---|---|---|
| When is the key asked for? | Before the chat (today): people may leave before they have tried it. **At Send:** they have written a wish, and it is kept | **At Send** |
| No idea what to type? | Styles and colors to tap: they limit you to ours. Only an empty box: nothing to start from. **An open box, with two or three short things to ask for** | **The open box.** Evan: "no need to limit ourselves" |
| Don't want to pay? | **Use a Free Gallery Layout,** beside Add a Key | **Always offered** |

</div>


**Picking one of the app's ready-made themes in the chat** isn't necessary, Evan says, and is left out for now to keep this simple. The
Investors are thinking of moving themes into a setting in a widget's Setup. That is not decided, so no theme step here changes for it.

**What it costs, at Anthropic's list prices.** All estimates:


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 6. No key, or no idea what to type, scrolls sideways" style="--tw:590px" markdown="1">

| Request | Sonnet 5.5 | Opus 5.5 |
|---|---|---|
| A usual request in a project | about $0.06 to $0.10 | about $0.12 to $0.20 |
| A Home Screen with two new widgets | $0.10 to $0.30 | $0.20 to $0.60 |
| Four new widgets with live data | $0.40 to $0.60 | $0.80 to $1.20 |

</div>


The first row comes from two real conversations (44 requests, 85 calls, 6.4 million tokens read, most of them repeats at the low price). Both
ran on Opus 5.5; the Sonnet column is the same work at Sonnet's price. The other rows are guesses. Four new widgets may take 2 to 8 minutes in all.

- **Before something big:** the app shows the empty places first, and past four new widgets it waits for a tap that says about how much.
- **After each message:** "Used about $0.25 of your AI credit." Only "about": Anthropic's bill is the true one.
- **Trying again, swapping:** a second drawing uses credit and says so. Swapping, Build and Undo use none.

### 7. From a Screen Time picture




<div class="tbl" role="region" tabindex="0" aria-label="Table 13: 7. From a Screen Time picture, scrolls sideways" data-n="3" style="--tw:641px" markdown="1">

| Options | Cost | |
|---|---|---|
| Ask iOS for the numbers | iOS doesn't hand an app the times of your other apps | |
| Ask you to mark each app | A form with dozens of rows | |
| **You add a screenshot to the message** | The picture goes to Anthropic with your words, like any picture you add | **Pick** |

</div>


- It says what it read, in order, and then moves the apps, with Undo. Most used go in the dock and lowest.
- **If it can't read one,** it moves nothing, says so, and says which screen to take. If it reads only some names, it moves those and
  names the rest as not read. It never guesses an app.
- For someone without a key, the same picture may be read on the phone: that is step 13 of [home-layouts-final.md](home-layouts-final.html).
- Nobody has tried a real Screen Time picture with either way yet.

## What this changes

**The layout chat on the branch `T-8659-settle2`: finish it.** Idris wrote it, and Pernille passed it on 12-14; one
commit came after, and no green run of its screen test is on record. Its reader is strict and tested, it already has the dashed places and the Build card, and starting again would only write the same file reader twice. Six files
clash with main, three of them the layout screen that step 2 of home-layouts-final.md rewrites. So its reader and tools go in first, and
its screen part is made fresh on the new page.


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: What this changes, scrolls sideways" style="--tw:640px" markdown="1">

| Line | Verdict |
|---|---|
| **T-8659** Ask the AI for a whole Home Screen | **Changes** to its first half: the reader and tools. Add New as a third kind of piece, take out the limit of 12, save the plan, and stop sending people to the app's chat. The screen half gets lines of its own |
| **T-8660** Build it, with one Undo | **Changes.** Build stays. "One at a time" and "Change" leave the card: tap a piece, or write. That alters frames 13 and 14 and question 9, which Evan approved on #524, so our message tells him |
| **T-8718** Themes by AI | **Changes** to themes alone, and moves up: it is how "give everything red theming" works. Restyling widgets that keep their own colors comes later, in its own line |
| **T-8713, T-8715, T-8716** The layout's theme | **Hold,** and matter more. They must come before we promise red Gallery widgets |
| **T-8653** Keep a background in the layout | **Holds.** T-8716 waits for it. Waves is the only kind; there is no floral one |
| **T-9810** Widgets as Builder designs | **Holds, and goes first** |
| **T-11999, T-12685** Correct what Claude is told | **Hold, and go first,** in one change. Add sizes in points and a short part on good design |
| **T-10072** Big files | **Holds.** Needed before Claude edits a copy from the Gallery |
| **T-9809** A new project opens its own chat with your words | **Holds,** and becomes the hand-over between all chats |
| **T-10103** Add a part to a project from its chat | **Holds.** For a widget that belongs in the same project |
| **T-10001** Speed in Layers | **Holds.** Measure one new widget before four |
| **T-9181** No message box in a reopened chat | **Mended on main.** Only its last test run is owed |
| **T-9805** Service choices, and keys for services in a chat | **Holds.** Those are other keys than the AI's own |
| **T-7274** Let Claude see its widget drawn | **Holds.** Python widgets need it. For Builder widgets the app draws, and step 28 tells Claude what it saw |
| **T-9280** Icon sets by AI | **Changes.** Drawings, not a choice of six shapes |
| **T-8853, T-9274** Keep and draw an icon | **Change before they start:** the file must be able to hold a drawing |
| **T-9275, T-9276, T-9278, T-9279, T-8854, T-8856** Icon sets by hand, their colors, sharing, saving, the phone check | **Hold** |
| **T-8855, T-9277** Steps for icons | **Hold,** as placing cards, as home-layouts-final.md says |
| **T-11549, T-11550** Start from your own screenshots | **Hold.** They stay on the phone and need no key |
| **T-11737** Apple's picture maker | **Holds,** after 1.0. This plan doesn't need it |
| **T-10025** Everything free | **Holds, with a trap:** today the AI button hides when there is nothing to sell. Step 13 mends that |

</div>


The older form in Settings falls away; the key and the choice of model stay. No line is dropped.

## The order to build in

Each step is one build of up to 45 minutes, a guess. "HL" is a step in home-layouts-final.md. "New" had no line on the board
when this was written; T-12691 to T-12704 came after.

**These come first.** Steps 4 and 14 can start at once, side by side. Steps 1 and 10 start when two changes now in work are on main
(T-12351, and HL 1). The others share the chat's files, with each other and with work already open, so they go in one after another.


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: The order to build in, scrolls sideways" data-n="1" style="--tw:508px" markdown="1">

| Step | What | Line |
|---|---|---|
| 1 | Correct what Claude is told: all sizes, sizes in points, a short part on good design | T-11999, T-12685 |
| 2 | A new widget from the app's chat is a Builder design, in its own project. Goes in after 1 | T-9810 |
| 3 | A new project opens its own chat, with your words. Written, to merge | T-9809 |
| 4 | Gallery search gives sizes and colors, and finds the study drawings | New |
| 5 | + in the app's chat; pictures from Photos, or pasted, in every chat | New |
| 6 | New Chat asks before it deletes the old one | New |
| 7 | The key is asked for at Send, with the page that says where one comes from | New |
| 8 | "Used about" under each answer | New |
| 9 | The older form in Settings, which never shows Claude's questions, goes | New |
| 10 | The branch's strict reader and tools, on main, with no button yet | T-8659 |
| 11 | A reopened chat always has its message box. On main; one test run is owed | T-9181 |
| 12 | Files over 32 KB, and web search. Built 26 December | T-10072 |
| 13 | The AI button always shows, whether or not anything is for sale | T-10025 |
| 14 | Widgets can draw in any theme | T-8713 |
| 15 | Fix with AI on the page of a widget that failed | New |

</div>


**These wait for others.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 16: The order to build in, scrolls sideways" data-n="1" style="--tw:814px" markdown="1">

| Step | What | Line | Waits for |
|---|---|---|---|
| 16 | **Measure:** ten requests on the company iPhone with Evan's test key, floral among them. Time, cost, and pictures of what came out | T-12697 | 1, 2, and the key's hand-over to the app (T-11993, with the guard change of #613), all on main |
| 17 | A chat hands work to a project's chat, with your words; Change with AI after Get in the Gallery | New | 3 |
| 18 | One word "chat", one symbol, and a row in the list opens the project with its chat showing | New | 17 |
| 19 | A layout's chat opens under the page and is saved with that layout; the app's chat can start a layout | New | 7, 10, HL 2 and 8 |
| 20 | It moves, resizes, swaps and removes, with Undo | New | 19 |
| 21 | It changes a Builder widget on the layout, with the same card in both chats; it reads your other layouts | New | 17, 20 |
| 22 | The plan on the page: Yours and Gallery, with labels, kept when the app closes; "only mine" and "all new" | New | 4, 20 |
| 23 | Tap a piece: swap, Remove. Discard the plan | New | 22 |
| 24 | **Build and Undo All** for Yours and Gallery. The first whole path a person can use | T-8660 | 23 |
| 25 | One look, and one new widget drawn in the plan | New | 2, 22 |
| 26 | Several, one by one: Stop, Try Again, Draw More, Carry On | New | 25 |
| 27 | Build makes the new widgets' projects; their chats begin with what you asked | New | 17, 24, 26 |
| 28 | The app tells Claude about cut-off text and faint colors after each drawing | New | 25 |
| 29 | Builder and Gallery widgets follow the layout's theme | T-8715 | 14 |
| 30 | Pick a theme for the layout | T-8716 | 14, T-8653 |
| 31 | Ask the AI for a theme or a background: "give everything red theming" | T-8718 | 20, 29, 30, HL 9 |
| 32 | The icon file can hold a drawing | T-9274 | T-9273 |
| 33 | The app draws that icon, in the layout | T-8853 | 32 |
| 34 | Claude draws a set of icons in the plan | T-9280 | 27, 33 |
| 35 | Choose which apps get one; your own pictures | T-9275, T-9276 | 33 |
| 36 | Icons as placing cards, after the widgets and apps | T-8855, T-9277 | 33, HL 3 |
| 37 | Two or three short things to ask for in an empty chat, in the words of question 5's table | T-12703 | 2, 19, 24 |
| 38 | Apps by use, from a Screen Time picture, tried with a real one | New | 5, 20 |

</div>


- **Every step that adds a button that sends** (Try Again, Draw More, Make a New One, Carry On) adds it to the privacy text too, which
  names each such button today. Fix with AI and Change with AI only fill in the words: you tap Send.
- **T-9274 waits for T-8853 today.** Steps 32 and 33 turn that round, so the two lines are reworded before either starts.
- **Before step 26,** someone checks whether iOS lets the drawing go on after you leave the app. Newer versions have a way for long tasks a
  person starts; that is from memory, and not checked.

## What the Investors decided

We asked two things on 12-24: how to get one real test, and whether to offer style tiles and a row of colors in an empty chat. Evan
answered at 8:47 AM):

> 1. B
> 2. Building with AI can make any style imaginable, so no need to limit ourselves. The user should be able to pick a theme from the pre-made themes that the app offers, if they want, but this is not necessary. We are considering reworking themes soon (moving them to a configurable setting in a widget's Setup) so this may be skipped for simplicity
>
> Also, AI imagery is allowed for users using Edit With AI. It's just not allowed for any visual elements of the app itself

What that means here:

- **The real test, step 16.** We send ten requests of our own from the company iPhone with Evan's test key, a floral one and a Screen Time
  picture among them, for up to about $10 of its credit (a guess). Every time, price and picture on this page is a guess until then. The
  layout's chat isn't built yet, so this tests one new widget at a time, not a whole Home Screen.
- **What it waits for.** Steps 1 and 2, and the part that hands the key to the app (T-11993). Evan approved how the key is read
  (#613)), but that change was taken out again on 12-22 when its checks
  didn't finish, so it has to go back in first.
- **An empty chat, step 37.** No style tiles, no colors, and no theme picker for now. It is an open box with two or three short things to
  ask for (question 5).
- **Pictures made with AI** are allowed for people using Edit with AI, and not for the app's own look (question 3).

No step waits for an Investor's answer now.
{% endraw %}

</div>
