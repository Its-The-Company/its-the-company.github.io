---
layout: "default"
title: "The Builder&#x27;s code and parts, and Edit with AI across the app (T-8258)"
section: "documents"
description: "How the frames are made. 23 SVG frames in builder-code-and-parts/: 17 on the iPhone 17e (390 x 844 pt) and 6 on an 11-inch iPad in landscape (1180 x 820 pt). builder-code-and-parts/draw.py writes them in plain Python\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-code-and-parts.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 51 · Fri Dec 11</span><span><code>pywidget/docs/design/builder-code-and-parts.md</code></span></div><h1>The Builder's code and parts, and Edit with AI across the app (T-8258)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-11, night. Part of T-4477, the Builder. Nothing here is built. The build lines (T-8259 to T-8264,
T-8266 to T-8270, T-8273 to T-8275) wait for Evan to see these frames on #503.

**What this answers.** Evan's two plan-mode sessions on #503, both written up as plans:

- [`ops/plans/builder-code-and-parts.md`](../company/builder-code-and-parts.html) (his answers c7641348847 and c7641389819): five decisions about code and parts.
- [`ops/plans/ai-everywhere.md`](../company/ai-everywhere.html) (c7641812525, c7641859941): Edit with AI becomes a feature of the whole app.
- T-8265's Edit with AI frames were combined into this line on his word (c7641908821).
- One more frame for c7642058675 (T-8273 to T-8275): the AI asking for a tap on a Home Screen widget Button.

**How the frames are made.** 23 SVG frames in `builder-code-and-parts/`: 17 on the iPhone 17e (390 x 844 pt) and 6 on an
11-inch iPad in landscape (1180 x 820 pt). `builder-code-and-parts/draw.py` writes them in plain Python, as geometry and
text. It loads `builder-layout-2/draw.py` for the widget, the layer rows and the code colours, and copies the small
chrome helpers of T-8255's `builder-editing-room/draw.py`. No image model was used. Nothing was downloaded, traced or
embedded, and the type names only system fonts. The new icons are stand-in paths; the build uses SF Symbols.

- `python3 draw.py` writes the frames.
- `python3 draw.py --check` exits 1 unless every frame is well-formed SVG with a size and a viewBox, matches the script
  byte for byte, embeds and links nothing, names only system fonts, and every text colour reaches 4.5:1 on its ground.
  Today: 23 frames, 0 problems, lowest 5.62:1 (the accent on the raised grey).

**The look.** The approved Swiss look in dark mode (`creative/approved.md` item 10, [`swiss-tokens.md`](swiss-tokens.html) 2.1). Nothing is a
new colour, face or component. The editing screen's chrome is T-8255's one top line (view button, title, sparkles,
Done), which is also only drawn, not built. If Evan changes that line, these frames follow it. In menus and alerts, red
marks only an action that deletes or turns the Builder off ([`alerts.md`](alerts.html)).

**Words are drafts.** Every string in a frame is a draft for Evan to read. The people and numbers in them (9 places,
2.2 s, 9:42:07 AM, "Streak", "Stats") are made up to show a real case. The tap timings use plain words; the build names
them from what Export measurements reads (T-8273 and T-8274 own that).

## Part A. The Builder's code and parts

### 1. The compiled widget.py is view-only; "Turn the Builder off" is in settings



**01 Code, widget.py.** The file opens with a lock tag and no Run, because the widget on the stage is its preview. The
note says what to do instead and links to the one way to type in it. The first-edit warning of ADR-008 s9 and s22
(T-8255 frames 07 and 10, "Editing it turns off the Builder") goes: nobody types in this file while the Builder is on,
so there is no first edit to warn about.



**02 Setup, the settings.** A BUILDER section under the widget's own, the place Evan named ("in settings"). The red row is
the only red on the screen, because it is the one action that takes something away.



**03 The alert.** It asks first and says what changes, in the words the code view already uses ("This widget is code",
"Back to the Builder", `docs/research/builder-code-view.md`). The same system alert is used on the iPad.

### 2. The Code tab is the project's files as a list



**04 The file list.** Three groups: the compiled files (locked), the function files, and the helpers (a Shared one is
tagged, and it is editable, as Evan said). Each row says what the file holds and who uses it, in a line. Tapping a
locked file opens frame 01; tapping an editable file opens it full screen (frame 05).

*Since T-13111 (2026-12-25): an editable file opens in Code itself, at its top, see
[builder-one-code-editor.md](builder-one-code-editor.html).*



**18 iPad, files and widget.py.** Two panels beside the stage: the list and the file. The stage narrows to 380 pt while
Code is open, so the code keeps about 490 pt. That is a choice I made. The older iPad frames keep a 640 pt stage for
Layers.

### 3. One function full screen, with Run, its console and the live widget

*Since T-13111 (2026-12-25): this screen is gone. A function opens in the Builder's Code, with the preview above it, and
Run, Run with and its console are Code's own, see [builder-one-code-editor.md](builder-one-code-editor.html). Frames 05
and 19 show the screen as it was built by T-8262.*



**05 iPhone.** From top to bottom: the top line with Builder as the way back; the live widget at 80% beside the sample
inputs; the file bar; the code; the console. The editor is Code's, with only this function's file. Edits join the draft
(Save or Discard keeps or drops them, as every Code edit does), so Done keeps its dot.

- **Sample inputs.** A function that takes `state` and `args` needs values to Run. The "RUN WITH" fields hold them, kept
  with the function. The plan's risk list names this.
- **Room.** The preview strip takes 150 pt, the code 270 pt (about 14 lines) and the console 246 pt. The widget and the
  inputs share the strip because the preview competes with the code on the 17e.



**19 iPad.** The widget gets a column, and the console gets the whole width under the code.

### 4. A rename changes the name everywhere, and lists the places first

*Since T-13111 (2026-12-25): the sheet is the same, but opens over Code, from "Rename next_word…" in the menu of the
line under the file bar, see [builder-one-code-editor.md](builder-one-code-editor.html).*



**06 iPhone.** The sheet starts from the function's name. The list is in three groups, so it is clear that the Builder's
own bindings and other widgets and Pages are part of it. Each row gives the file and line, or the piece, and the line
that matches. The button states the count. The note says what a rename can't find: names built while the code runs
(getattr, text), as the plan's risks say. Nothing changes until the button is tapped.



**20 iPad.** The same sheet, centred.

### 5. One Builder per project: a picker of its parts, the size swipe inside one widget



**07 iPhone, the picker.** The title becomes a button with a chevron. Its menu lists each widget with its sizes and each
Page with its blocks, with New widget and New Page at the foot. Swiping the stage still only moves between the sizes of
the one widget (T-8255 frame 06), so it never changes the part. To make room for the title's picker on the iPhone, the
view button keeps only its icon and chevron. That is a trade I want Evan to see (question 1).



**08 iPhone, a Page.** A Page is not a size. The stage shows the Page, cut off at the foot to say it scrolls, and the size
dots are replaced by a label. The layers list the Page's own blocks. This is what keeps the Layers panel from swapping
under a swipe, the first risk in the plan. Pages' own Builder blocks are T-4478's, not designed here.



**21 iPad.** The picker is a popover from the title. The view button keeps its word, because there is room.

## Part B. Edit with AI across the app

### 1. The AI button in the top bar of every main screen



**09.** The button is the same everywhere: the sparkles in a round button, at the right of the bar. On Projects it sits
left of the existing pill, so nothing moves. Gallery and Settings have no trailing controls on the iPhone today, so the
button stands alone. Inside a project it opens that project's session; outside it opens the app-wide one (frame 12).
Edit with AI's old bar at the foot of the Builder, Setup and Code goes (T-8255 already moves it).

### 2. In the Builder: the chat in place of the Layers or Code panel



**10, Layers.** The stage, the tools and the grabber stay, so the change shows above as it lands, and there is no second
layer of scrolling: the chat is the panel. Three ways back, as Evan said: the "Layers" chip at the panel's head, the
view button, and the filled sparkles button again. The Sessions button carries a dot when another session needs a
look (frame 15).



**11, Code.** The same panel, with Code as the way back and the file it sees named in the head.



**22 iPad.** The chat takes the right column in place of the layers.

### 3. Outside a project: it makes and files projects with Undo, and asks before a delete or a settings change



**12, make and file.** It acts at once. The cards say what now exists, and one Undo takes back all three changes
together. The composer's line says "Asks before it deletes."



**13, asks first.** A delete and a PyWidget setting wait for a yes, in a card that says nothing has changed yet. Only the
delete is red, as the alert rule says. Which actions ask is Evan's rule (answer 3): a delete, and any settings change.



**14, an iOS setting.** The AI can't change it, so it says what to turn on and opens iOS's Settings. An app can open
only its own page there, so the AI's words name the setting to look for on that page. This is a draft of the wording,
and the build may find a better route per setting.



**23 iPad.** The sheet has two columns: the Sessions list and the chat.

### 4. The Sessions list



**15.** Each project's session is a row with its state: working, waiting for you, or done. Each state has a word and an
icon, so colour is not the only sign. Tapping a row opens its project. The note at the foot is the plan's: sessions run
while PyWidget is open and pick up again when it is opened, because iOS pauses an app's work soon after it leaves the
screen.

### 5. The AI asks for a tap on a Home Screen widget, and shows its timing on return (T-8274)



**16, the ask.** The card names the Button, shows it ringed on the widget, and says it is waiting. The line under it says
why the AI cannot just watch: iOS pauses PyWidget while the Home Screen shows. The head says "waiting for a tap".



**17, on return.** The AI reads the tap that arrived while the app was away and shows where the time went, with the
Button's 2-second delay as the example Evan gave. The two answers are offered as buttons; shortening is a normal change
with Undo.

## What these frames change in the T-8255 frames

- Frames 07 (the view menu with its "turns off the Builder" line) and 10 (the first-edit alert) are replaced by this
  page's 01 to 03. The view button's menu becomes just Layers and Code.
- The sparkles button now has two states, outlined and filled, and the Sessions dot.

## Questions for Evan

1. **Title picker and the view button.** With the picker, the title needs about 150 pt, so on the iPhone the view button
   shows only its icon. Is that fine, or should the picker be somewhere else (for example under the title, as a strip)?
2. **Per-part save.** Undo, Save and "Builder off" stay per part. When someone switches parts with unsaved changes, should
   the picker mark that part with a dot, or ask first? These frames don't draw either.
3. **Where a rename starts.** These frames start it from the function's name. Is that where you expect it?
4. **The iPad's Code stage.** A narrower stage (380 pt) while Code is open: acceptable?

## Not covered

Pages' own Builder blocks (T-4478); any project-wide undo; light-mode frames (dark only, as T-8255's); the Swift side. The build lines own those.
{% endraw %}

</div>
