---
layout: "default"
title: "Launchers that open the app you picked: the drawings and the build steps"
section: "documents"
description: "Maren, December 28, 2026 (T-14394). These are drawings. Step 1 of the build steps is in the code (T-14395); nothing else here is built. The ask is Evan&#x27;s, on #503 (1:52 PM and 2:00 PM ET that day). The facts about iOS\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/direct.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 69 · Tue Dec 29</span><span><code>pywidget/docs/design/launcher/direct.md</code></span></div><h1>Launchers that open the app you picked: the drawings and the build steps</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, December 28, 2026 (T-14394). **These are drawings.** Step 1 of the build steps is in the code (T-14395); nothing
else here is built. The ask is Evan's, on #503 (1:52 PM and 2:00 PM ET that day). The facts about iOS come from
[direct-launcher.md](direct-launcher.html). What a real iPhone could change is marked **to confirm** with a
number, and the ten numbers are listed together at the end, as they were asked. An iPhone has answered some of them since
(T-9960), with a small test widget and not "Your launcher" itself. The answer to each number is in direct-launcher.md,
under "To confirm on the iPhone".

**In short.** On iOS 27 a person adds a new widget, "Your launcher". In Edit Widget they pick an app for Button 1,
Button 2 and so on, from iOS's own list. A tap opens that app, and Amper doesn't show first. (Seen on an iPhone with a
test widget, T-9960.)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:512px" markdown="1">

| Picture | What it shows |
|---|---|
| `direct-1-builder` | A Button that opens an app, how it gets its number, and a list of buttons |
| `direct-2-place-and-pick` | The Gallery page, the two widgets in iOS's own gallery, and Edit Widget's rows for each size |
| `direct-3-widget` | Nothing picked, some picked, all picked; the three launchers; light, dark, tinted and clear |
| `direct-4-looks` | The five looks, the three shapes, an icon from a pack, and each look when tinted |
| `direct-5-share-and-older` | What a shared launcher leaves out, and what a tap does before iOS 27 |

</div>


Each is there in light and dark (`-light.png`, `-dark.png`), drawn by draw_direct.py from shapes and
words, with no image model. Every app in them is made up, and the symbols are stand-ins for Apple's own.

**What iOS gives, and what it doesn't**

- iOS shows its own Shortcuts sheet. "Open App…" there leads to the list of apps, and the sheet offers shortcuts and
  actions too. iOS hands Amper the one that was picked. Amper can open it and can read its title. For an app, that is its
  name alone: "Calculator". (Seen on an iPhone, T-9960.)
- Amper is never told which apps are on the phone. So the answer to "can we pull app options from the apps a user has
  downloaded" is yes for the person, in iOS's own list, and no for Amper.
- iOS gives Amper no app's icon, not even for the app that was picked. No other company's icon ships in Amper (ADR-013,
  section 1.5). Section 4 says what a button can show instead.
- Amper can't fill in a row for the person, and no button can open Edit Widget for them.



## 1. In the Builder

**Making one.** Add a Button. Its "When tapped" row gets one more choice, **Open an App**, beside Open Amper. That's
all a person has to choose. The card then shows:

- **Button 3**, with the line "In Edit Widget, pick its app in the row Button 3."
- **Name**, the words shown until an app is picked: "Maps", "Music", or left empty.
- **Look** and **Shape** (section 4).

**The number picks itself.** A new Button that opens an app takes the lowest number no other one uses. The number is then
saved with the Button and never moves by itself: not when the Button is dragged, not when another one is deleted. This
matters, because the picks belong to the numbers. If numbers moved, a tap would open the wrong app on a widget that is
already on somebody's Home Screen.

A person who wants another order taps the number and picks from a menu. Picking a number that is taken swaps the two. The
menu says what that does: "Launchers already on your Home Screen keep each app with its number."

**Any piece that can have a link can open an app**, not only a Button: a shape, a picture, a whole stack. In its Link row
the choice is the same, **Open an App**, and it takes its number the same way.

**A list or a grid** counts from 1 to N in the order its items are saved. The number is kept on the item, so a design that
sorts its tiles by size, as Mosaic does, still opens the right app from each tile. The list's card says "Button 1 to
Button 6". In the Builder two buttons never share a number, since a taken one swaps. In Python they can, and
then both open the same app.

**How many fit.** Edit Widget has a fixed number of rows for each size, so the Builder holds a design to them:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. In the Builder, scrolls sideways" data-n="2" style="--tw:265px" markdown="1">

| Size | Buttons |
|---|---|
| Small | 4 |
| Medium | 8 |
| Large and Extra Large | 16 |
| Lock Screen, rectangular | 2 |
| Lock Screen, round | 1 |

</div>


Past that, the card says "Small has 4 buttons. Button 5 isn't shown there." and Done still works, as the Builder's other
warnings do. No button is drawn smaller than 44 by 44 points on the Home Screen.

The study suggested 16 rows on every size, so a Small one could show 1 to 4 in the morning and 5 to 8 at night. We start
with fewer, because 16 rows for four buttons is a long list and none of the three launchers changes its buttons that way.
All 16 rows exist from the first step and iOS only shows fewer, so more can be shown later without losing anybody's picks.

**In Python** the same thing is one address, which goes wherever a link goes today:

```python
import pywidget_ui as ui

ui.Link(ui.picked_app(3), ui.Text("Maps"))
```

`ui.picked_app(3)` gives `pywidget://pick?button=3`. It names a number and never an app, so it is safe to save and share.



## 2. Get, and placing it

**It has to be a second widget.** iOS's picker needs iOS 27, and Amper runs from iOS 18, so the picker's rows can't be
added to the widget people have now. Even if they could, sixteen app rows would show up under every weather widget. So
the list iOS shows for Amper gets a second one:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. Get, and placing it, scrolls sideways" style="--tw:590px" markdown="1">

| Name in iOS's list | Line under it | On which iPhones |
|---|---|---|
| Your widget (today's, unchanged) | Shows one of your widgets. | iOS 18 and later |
| **Your launcher** (new) | Opens the apps you pick. | iOS 27 and later |

</div>


**How people are kept from mixing them up**

- **The Gallery page of a launcher names the one to add.** Its steps say "swipe to Your launcher" where the others say
  "Your widget". Nobody has to know there are two.
- **Your launcher lists only launchers.** Its Widget row holds only designs with a button that opens an app.
- **Your widget still draws a launcher** if someone adds that one. Its buttons then work as they do before iOS 27
  (section 5): one stop in Amper, then the app. Nothing is broken; it's only slower. Amper's page for that design says
  "Add Your launcher instead, and apps open directly." (This needs build step 7. Until then such a tap opens the page
  that says how to add Your launcher.)
- **It works before any design is chosen.** Your launcher starts as plain buttons, so a person who only wants a launcher
  never has to open the Builder.

The Gallery's steps for a launcher:

1. Touch and hold the Home Screen, tap Edit at the top left, then Add Widget.
2. Find Amper, swipe to "Your launcher", then tap Add Widget.
3. Tap Done, then touch and hold it, tap Edit Widget, then choose Mosaic.
4. Under it, tap Choose next to Button 1, then Open App…, then the app you want. Do the same for each button.

On the Lock Screen: touch and hold it, tap Customize, tap Add Widgets, choose Amper, swipe to "Your launcher" and tap a
size; then tap the widget, tap Choose next to Button 1, then Open App…, then the app you want. (Not yet tried on an iPhone.)

Before iOS 27 the page shows today's steps, with "Your widget", because "Your launcher" isn't in the list there.

## 3. Edit Widget's rows

In this order, on every size:

1. **Widget**: which launcher. "Plain buttons" until one is chosen.
2. **Button 1**, **Button 2** and so on, up to the number in the table above. Each opens iOS's Shortcuts sheet, where
   "Open App…" leads to the list of apps.
3. **Numbers**: Until Picked, Always or Never.

**Matching a row to a button.** Evan asked that the names be easy to map (December 16). iOS fixes a row's name when the
app is built, so the row can't say "Maps". The match is made on the widget instead:

- A button with nothing picked shows its own number, large, and the name the design gives it: **3**, "Maps".
- Once an app is picked, the row shows the app's title and so does the button. The two read the same.
- Numbers go away as buttons are filled. To move things around later, set Numbers to Always, and each number
  stands before the button's name: "3 Atlas". It is never in a corner, where it would read as a count of messages. On a
  button with no room for a name, as on Dial, the number takes the letter's place. **Never** hides the numbers, and hides
  buttons with nothing picked, for someone who wants only five of eight. The other buttons keep their places. While
  nothing at all is picked, Never shows the numbers anyway, so the widget is never blank.
- Numbers run as people read: left to right, then down. On Dial they go clockwise from the top.

Showing only as many rows as the chosen design uses would be better still. Your widget already does this for its Setting
rows. Whether iOS lets app rows do it too is **to confirm: 4**. The build doesn't wait for it.



## 4. The widget, and how a button looks


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. The widget, and how a button looks, scrolls sideways" style="--tw:797px" markdown="1">

| The button | What it shows | What a tap does |
|---|---|---|
| Nothing picked | An outline, its number, and the design's name for it or "Pick an app" | Opens Amper on one page with the steps to pick it |
| An app picked | Its look (below), and the app's title | Opens the app |
| Its app was deleted | To confirm: 5. Drawn as nothing picked if iOS says so | The same page |

</div>


VoiceOver always says the picked app's own title, whatever the design writes. A shared design can't put "Notes" on a
button that opens something else without VoiceOver giving it away.

### The five looks

Each Button has a **Look**. A person chooses it in the Builder.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: The five looks, scrolls sideways" style="--tw:718px" markdown="1">

| Look | What it is | Good for |
|---|---|---|
| **Letter** (the start) | The first letter of the picked app's own title, on a colored tile | Always right, whatever is picked |
| **Symbol** | One of Apple's symbols, as anywhere in the Builder | A design with one style |
| **Picture** | A picture the person adds from Photos or Files | Any icon they have or made |
| **Icon Pack** | One icon from a pack they have in Amper | A whole matching set |
| **Drawing** | Anything made in the Builder or in Python, in any shape | Everything else |

</div>


**Shape** is for a letter, a symbol, a picture or a pack icon: **Squircle** (the start), **Square** or **Circle**. A
drawing has the shape it is drawn in, and its whole box takes the tap.

**None of this needs a new kind of layer.** A Button already holds other layers as its face. Choosing a look puts the
right layer inside: a symbol, an image, or your own layers. The shape is the corner setting that image already has: 22.5%
of the side for a squircle, 0 for a square, half the side for a circle. So Python and Edit with AI can make all of them,
and a person can open the face and change anything.

**Why Letter is the start.** Two copies of one launcher can hold different apps. A symbol or picture belongs to the design,
so it is the same on both copies. A letter comes from the pick, so it is right on each. It is the title's first letter or
digit: iOS gave the app's name alone for Calculator, Clock and Notes, with no "Open" before it (T-9960). If there is no
title to read, the button shows its number.

In a list launcher such as Mosaic, each item can have its own symbol or picture, and the shape is one choice for the whole
list.



### Icon Packs

Evan's word is Icon Packs. The app's own pages call the same thing an **icon set** ([icon-sets.md](icon-sets.html)).

- **What exists today:** the file a pack is saved in, with its strict reader, writer and tests
  (`pywidget/ios/Core/Sources/PyWidgetCore/IconSetReader.swift` and `IconDrawing.swift`). An icon in it is a shape, one
  or two letters, a drawing, or the person's own picture. **There is no screen for packs yet, and nothing turns an icon
  into a picture yet.**
- **What is already planned** (theme 7, "Shortcuts and icon packs", in [`ops/plans/themes.md`](../company/themes.html)): draw an icon (T-8853),
  save one to Files or Photos (T-8854), show packs on the project page (T-9275), make and edit one by hand (T-9276), and
  ask the AI for one (T-9280).
- **What a launcher needs from them:** three things, and no change to packs. One function that draws one icon as a picture
  file in the widget's project (from T-8853). A list of the person's packs to pick from (after T-9276). And drawing that
  picture again when the pack changes.

So packs come last in the build. Until then a person can already use a saved icon as a Picture.

### Tinted and clear Home Screens, and dark

- **Dark:** each tile has a dark color of its own beside the light one, as widget colors do today.
- **Tinted and clear:** iOS drops the colors and keeps the shapes. A plain colored tile would turn solid white and swallow
  the letter on it. So the tile is drawn faint, at 18%, and the letter, symbol and name stay full. Amper already has that
  level for soft grounds, so this needs no new drawing code.
- **A drawn icon on a clear background** takes the tint, like a symbol. All its colors become one, so its details must be
  holes, not a second color. Faint pieces that overlap would show the overlap, so a drawn tile is best made as one shape.
- **A photo or a full square icon** turns gray. We have seen this on an iPhone SE for a photo that fills a widget, and
  not yet for one as small as a button.
- **Before an app is picked:** the outline and the number, both full. If the look is a picture, it shows faintly behind
  the number, so a half-made launcher still looks like itself.

How each really looks on the phone is **to confirm: 7**.



## 5. Before iOS 27

iOS has no way to open another app straight from a widget there, so a tap opens Amper first and then the app. "Your
launcher" isn't in the list on those iPhones. The same design is added as "Your widget".

- **Medium and larger:** a tap on a button opens Amper, which opens the app saved for that button. If none is saved yet,
  Amper asks once, with the Set Up App sheet it already has ([editor.md](editor.html)), and remembers it.
- **Small and the Lock Screen:** iOS gives the whole widget one tap there. With one button, it works as above. With more,
  Amper opens a small sheet with that launcher's buttons, and a second tap opens the app.
- **The button's name** is the saved app's name.
- The apps saved for each button are kept on the phone beside Launcher Apps, not in the project.

After an update to iOS 27, a launcher placed as "Your widget" keeps working this way. Its page in Amper suggests adding
"Your launcher" instead.

## 6. Edit with AI

An Investor <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> says nothing counts as finished until Edit with AI can write it. What people will ask for:

- "Make a launcher with six round buttons."
- "Make the clock open an app when I tap it."
- "Put my photo on button 2 and make them all circles."

What it writes is what the Builder writes: a Button with the action, its number, its name, and a face.

```json
{"type": "button", "action": "pick_app", "button": 2, "label": "Music"}
```

What it is told:

- It can't choose the app and must not say that it did. It ends with what to do: "In Edit Widget, pick an app for
  Button 1 to Button 6."
- It uses the lowest free numbers, keeps the numbers that are there, and stays within the size's count.
- It never draws another company's logo, and says so if asked. It offers a letter, a symbol, or the person's own picture.
- "Open Mail when I tap this" gives a Button named "Mail", with the same line about Edit Widget.

## 7. Shared and exact copies

**The picks never leave the phone.** iOS keeps them with the placed widget. They aren't in the project, so they are in no
shared copy, exact or not. The apps saved for iPhones before iOS 27 stay behind too. The other person gets the design,
sees 1, 2, 3, and picks their own.

**A picture the person added stays on their phone unless they say otherwise.** It may be another company's icon, and Amper
can't tell. Sending it to someone would be handing on somebody else's artwork.

- When a launcher with such pictures is sent as a file, the sheet says "2 button pictures stay on this phone" with a
  switch, **Include My Pictures**, that starts off. Under it: "Include only pictures you made or may share."
- The other person sees the letter in the same shape, so nothing looks broken.
- A launcher put in the Gallery never includes them, and has no switch.
- The person's own backup keeps everything.

Jeremy ruled today that an exact copy carries the settings a person chose. This is one step narrower for button pictures,
in an exact copy as in a template, and the reason is the line above.

Symbols, letters, drawings and shapes always go along. A pack icon follows the pack's own sharing rules (T-9279), and one
made from the person's own picture counts as that picture.

## Build steps

For T-14395. Plain launchers come first, looks second, packs last. Each step can land alone, and each leaves a working
app. "(new)" marks a file that isn't on main yet. Every new sentence on a screen also goes into
`pywidget/ios/Localization/Localizable.xcstrings`. New files in `App`, `Shared` and `Widget` need no line in
`pywidget/ios/project.yml`, which takes those folders whole.

**1. A working launcher.** The new widget, its rows for each size, and the plain grid of buttons it draws itself: number
when empty, letter and title when picked, and the Numbers row. A tap on an empty button opens Amper's page that says how to
pick its app, in every build. No design, no Builder and no Python yet. After this step a person on iOS 27 has a launcher,
and no button on it is dead.
- `pywidget/ios/Shared/LauncherPicks.swift` (new): `LauncherWidgetIntent`, rows `b1` to `b16`, the count for each size.
  Each row is a `SystemShortcut?` with no default, because the type has no public way to make one. The type is iOS 27
  only, so everything that names it is marked `@available(iOS 27.0, *)`.
- `pywidget/ios/Widget/LauncherWidget.swift` (new): the widget `PyLauncherWidget`, its timeline and the grid. The letter
  tiles' colors are in `pywidget/ios/App/Launcher/LauncherEditor.swift` (`LauncherHue`) today, which the widget can't
  read, so the table moves to `Shared`.
- **An empty button on Small and the Lock Screen can't be a Link.** iOS gives a Link no tap of its own there, and the whole
  widget has one address, so it can't say which button was tapped. Each empty button is a `Button(intent:)` that brings
  Amper forward and passes on its number. **To confirm: 10**; if it fails there, a tap anywhere opens the page
  without a number.
- `pywidget/ios/Widget/PyWidget.swift`: `LauncherWidget()` in `PyWidgets`, inside `if #available(iOS 27.0, *)`. It stands
  on a line of its own, and its kind is written out as `"PyLauncherWidget"`, or `WidgetKindsTests` can't see it.
- `pywidget/ios/App/Launcher/LauncherPickPage.swift` (new): the page "Pick an app for Button 3" and its steps
- `pywidget/ios/Shared/WidgetTapLink.swift` reads `pywidget://pick?button=3`, and
  `pywidget/ios/App/WidgetTapRouting.swift` opens the page. Both stay outside the `PYWIDGET_LAUNCHER` switch. That file
  has two switches over every kind of target, and the second (`widgetID`) wants a widget's id, which this address lacks.
- Tests: `pywidget/ios/Tests/LauncherPicksTests.swift` (new); `pywidget/ios/Tests/WidgetKindsTests.swift`, whose lists
  must name the new widget; `pywidget/ios/Tests/Core/AppLinkRouteTests.swift` with
  `pywidget/tests/fixtures/app-link-routes.json`, which `pywidget/tests/builder/test_survey_fixes.py` reads too
- **Before a public release**: launchers have been held for TestFlight only until a test on a real iPhone shows that a tap
  opens the other app without Amper flashing first, and the Investors have been told (#41, T-4185). T-9960 is that test
  for this widget. Landing the step and sending it to TestFlight don't wait for it.
- **These names can't change after a release**: `PyLauncherWidget`, `LauncherWidgetIntent`, `b1` to `b16`, the names of the
  Widget and Numbers rows, the three saved values of Numbers, and `pywidget://pick?button=`. From step 4, `pick_app` too. A
  change would empty the widgets people have placed or break saved designs. "Your launcher" is only words and can change
  any time.

**In the code, 12-29 (T-14395).** The widget goes only into the internal TestFlight builds made after this lands. The page
that says how to pick an app is in every build. Four things to know beside the text above:
- **The page's address** is read by `WidgetTapLink.pick(of:)` and opened by `LauncherTapHandling`, not by
  `WidgetTapRouting`. It names no widget, and its page shows above whatever is open.
- **An empty button on Small and the Lock Screen** runs `LauncherPickIntent` inside Amper, which opens the page itself and
  asks iOS to open no address. Only Debug builds register `pywidget://` with iOS, so in TestFlight an address would do
  nothing there. Seen on Small in the Simulator; not yet tried on an iPhone (to confirm: 10).
- **The Numbers row's saved names** are `numbers`, `untilPicked`, `always` and `never`. They can't change after a release.
- **The page gives steps only where they can be followed.** Before iOS 27 it says which iOS the widget needs. In a build
  without the widget it says that. The Lock Screen's steps show for Button 1, Button 2 and no number, because a Lock Screen
  launcher has no Button 3.

**2. Your own designs in it.** The Widget row, and a link to a button that becomes a real button.
- `pywidget/python/pywidget_ui/_links.py` and `__init__.py`: `picked_app(n)`, 1 to 16
- `pywidget/ios/Shared/TreeView.swift`: in the Link case, a `pywidget://pick?button=` address becomes a button when the
  widget hands over its picks. The picks come in through the environment as a function, so this shared file never names a
  type that only iOS 27 has. This happens before Small and the Lock Screen lose their links, or their buttons would be dead.
  An empty number becomes the button of step 1 that opens Amper, for the same reason.
- **The same address now comes from two widgets.** From "Your launcher" it opens the steps to pick an app; from "Your
  widget" it opens how to add Your launcher. The address names neither the widget nor the design, and step 7 needs both
  to find the saved app. The widget has to add that when it draws. The saved design keeps the short address.
- `pywidget/ios/Widget/LauncherWidget.swift`, and `PyWidget.swift`, whose timeline functions take today's Edit Widget
  type and must take the few values they need instead
- `pywidget/ios/Shared/LauncherPicks.swift`: the Widget row, launchers only
- `pywidget/ios/App/Bridge/WidgetWriter.swift`, `pywidget/ios/Shared/TreePresence.swift`: refresh the new widget and find
  the placed ones, wherever only `PyTreeWidget` is named today. These depend on that name too, so check each:
  `pywidget/ios/Shared/LauncherPremadeSlots.swift` (`widgetKinds`), `pywidget/ios/App/Layouts/LayoutStepsSource.swift`,
  `LayoutSteps.swift`, `pywidget/ios/App/Settings/MeasurementExport.swift`
- Tests: `pywidget/ios/Tests/TreeButtonTests.swift`, `WidgetWriterTests.swift`, `WidgetPlacementTests.swift`,
  `LauncherEditorSyncTests.swift`; `pywidget/tests/dsl/test_picked_app.py` (new). `DrawRecordTests.swift` and
  `LaneRestBenchTests.swift` look for the first line of today's snapshot and timeline functions, so they change too.

**3. The picked app's name and letter in a design.** A text that shows the title, or the design's own name before a pick.
VoiceOver takes the title too. The Numbers row now works in a design as it does in the plain grid: Always puts the number
before the name, and Never hides empty buttons once at least one app is picked.
- `pywidget/docs/design/viewtree.schema.json`, where a new part of a design is written down first. The app carries this file
  and checks designs against it. `pywidget/python/pywidget_ui/__init__.py` holds the same rules in `validate`.
- `pywidget/ios/Shared/TreeNodes.swift`, `TreeRules.swift`, `TreeView.swift`. `ViewTreeSchema.swift` only reads the schema,
  and changes only if the schema uses a word it doesn't know.
- Tests: `pywidget/ios/Tests/TreeNodesTests.swift`, `pywidget/tests/dsl/test_picked_app.py`, with all three Numbers
  values, and Never with nothing picked

**4. Open an App in the Builder.** The action, the number and its menu, the size warning, and the same choice in a Link
row. Lists number their items here. The Builder offers it on iOS 27 only, until step 7 is in and switched on; before that,
an older iPhone would have nothing to open.
- `pywidget/python/pywidget_builder/blocks/button.py`, `catalog.py`, `checks.py`, `ready.py` (the list's numbers)
- **The catalog's number.** The action's `since` is the next number free on the day this lands. 60 to 63 are spoken for
  (maps, a picture from the data, T-8763, T-9934), so expect 64. `MINOR` is worked out from the `since` numbers and
  never typed in. Step 10 takes one of its own the same way.
- `pywidget/ios/App/Builder/BuilderPalette.swift`, `BuilderContrast.swift`, `BuilderSettingsFields.swift`,
  `BuilderButtonNumber.swift` (new)
- `pywidget/ios/App/AIEdit/AIEditBuilder.swift`: only the action's name in the Button's line, so its list stays true
- Tests: `pywidget/tests/builder/test_pick_app.py` (new), `test_catalog_minor.py`, `test_list_row_tap.py`,
  `pywidget/ios/Tests/BuilderButtonNumberTests.swift` (new)

**5. Edit with AI writes one.** The words in section 6.
- `pywidget/ios/App/AIEdit/AIEditBuilder.swift`
- Tests: `pywidget/ios/Tests/AIEditBuilderTests.swift`, `pywidget/tests/dsl/test_ai_edit_builder.py`

**6. Mosaic, Dial and Lock in the Gallery**, with their own placing steps. They too are offered on iOS 27 only until step 7
is in and switched on. After that, older iPhones get them with today's "Your widget" steps.
- `pywidget/docs/research/widget-survey/tools/launcher-mosaic/`, `launcher-dial/` and `launcher-lock/`: `design.json` and
  `data.py` use the numbers instead of the saved apps
- `pywidget/ios/App/Gallery/StudyShelf.swift` (`studyDone`), `pywidget/ios/App/Gallery/GalleryView.swift` (the steps)
- Tests: `pywidget/tests/widgets/test_study_layers.py`, `pywidget/ios/Tests/GalleryGotPreviewTests.swift`,
  `pywidget/ios/UITests/GalleryUITests.swift`, both sets of placing steps

**7. "Your widget" opens the app through Amper**, before iOS 27 and for a launcher still placed that way after it. The app
saved for each button, and the small sheet for Small and the Lock Screen.
- `pywidget/ios/App/WidgetTapRouting.swift`: the address of step 1 now opens the saved app, or asks for it once
- `pywidget/ios/App/LauncherTapHandling.swift`, `pywidget/ios/Shared/LauncherSlots.swift`,
  `pywidget/ios/App/Launcher/LauncherButtonsSheet.swift` (new)
- Tests: `pywidget/ios/Tests/LauncherTapGateTests.swift`, `pywidget/ios/Tests/Core/AppLinkRouteTests.swift`
- This part of the app is switched off in public builds today (`PYWIDGET_LAUNCHER`). Turning it on is T-8216's.

**8. A person's own pictures stay home when they share.** It comes before the looks, so no picture can leave by mistake.
- `pywidget/ios/Core/Sources/PyWidgetCore/ProjectSendPlan.swift`, `pywidget/ios/App/Projects/ProjectSendPlan.swift`,
  `pywidget/ios/App/Projects/ProjectShareCheck.swift`
- Tests: `pywidget/ios/Tests/Core/ProjectSendPlanTests.swift`, `pywidget/ios/Tests/ProjectShareCheckTests.swift`

**9. Letter, Symbol, Picture, Drawing, and the shapes**, on a Button. The faint tile for tinted Home Screens.
- `pywidget/ios/App/Builder/BuilderButtonLook.swift` (new), `BuilderImageSection.swift`, `BuilderSettingsFields.swift`
- `pywidget/ios/App/AIEdit/AIEditBuilder.swift`: how each look is written
- Tests: `pywidget/ios/Tests/BuilderButtonLookTests.swift` (new), `pywidget/tests/builder/test_image.py`

**10. Looks for each button of a list launcher**, chosen in Setup: a Buttons row that lists them, each with a name, a look
and a picture, and one shape for all.
- `pywidget/python/pywidget_builder/catalog.py` (a setting kind, `buttons`), `pywidget/ios/App/Pages/PremadeSettings.swift`,
  `pywidget/ios/App/Builder/BuilderSetupPanel.swift`, and the three launchers' `data.py`
- Tests: `pywidget/tests/builder/test_survey_settings.py`, `pywidget/ios/Tests/BuilderSetupScreenTests.swift`

**11. Icon Packs.** Waits for T-8853 and T-9276.
- `pywidget/ios/App/Builder/BuilderButtonLook.swift`, and `pywidget/ios/App/Builder/BuilderIconPackPicker.swift` (new)
- Tests: `pywidget/ios/Tests/BuilderButtonLookTests.swift`

## To confirm on the iPhone

From Idris's test (T-9960). Each line says what changes here if the answer is no.

1. **The list and the tap.** Answered in part (T-9960, an iPhone SE on iOS 27.3). Calculator, Clock and Notes each opened
   from their own button, with no question. In the two taps we looked at frame by frame, the app filled the screen in under
   a second, and no Amper, Shortcuts or banner showed first. Still open: whether the list offers every app. (steps 1, 2)
2. **The title.** Answered (T-9960): a widget can read it, and for an app it is the name alone, "Calculator". (steps 1, 3, 9)
3. **Is there any picture in what iOS hands over?** The type has a place for an image. We expect none for an app. If there
   is one, Evan's first question has a better answer. (step 9)
4. **The rows.** How do 4, 8 and 16 look? Do the ones past the size's count stay hidden? Can the chosen design set how
   many show? If not, the count for each size stays fixed. (steps 1, 2)
5. **Keeping picks.** Do they last when the size, the design or the app version changes, and what is left when the picked
   app is deleted? (steps 1, 2)
6. **Small and the Lock Screen.** Do several buttons on Small each open their own app? Does a locked iPhone ask for Face
   ID first? If Small opens only one thing, it gets one button. (steps 1, 6)
7. **Tinted and clear.** Do the 18% tile, the letter, a small photo and an icon on a clear background read well? If not,
   the tile's level changes. (step 9)
8. **Shortcuts and actions.** The same list may offer these. Does a shortcut that asks a question work from a widget? If
   not, the steps say "pick an app" and no more. (step 6)
9. **Small before iOS 27.** Can a button on Small open Amper and tell it its own number there? Apple's pages suggest that it
   can ([designer-shortcuts-icons.md](designer-shortcuts-icons.html)), but nobody has tried it, so we drew the
   small sheet. If it can, Small needs no sheet. (step 7)
10. **An empty button on Small and the Lock Screen, iOS 27.** Does a tap bring Amper forward on the page for that number? If
    not, a tap anywhere on the widget opens the page without a number. (steps 1, 2)

## For the Investors

Two questions. Nothing waits for them.

1. **Is "Your launcher" the right name** in iOS's list, beside "Your widget"? We recommend it because the pair explains
   itself.
2. **May an exact copy leave out the person's own button pictures** unless they switch them on? Jeremy ruled today that an
   exact copy carries what a person set, so this is narrower. We recommend it because those pictures may be other
   companies' icons. Until there is an answer, they stay on the phone.
{% endraw %}

</div>
