---
layout: "default"
title: "Launcher widgets that open apps directly (T-9956)"
section: "documents"
description: "Since then a phone has answered (T-9960, 2026-12-28 and 29). The answers are in &quot;To confirm on the iPhone&quot;, below. Where the text of December 15 says unseen, untested or inferred, that section is the newer word."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/direct-launcher.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 55 · Tue Dec 15</span><span><code>pywidget/docs/research/direct-launcher.md</code></span></div><h1>Launcher widgets that open apps directly (T-9956)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, 2026-12-15, from 11:50 PM ET. Asked by an Investor on #503 (c7759631909, 11:49 PM ET): "look into the app
launcher that allows users to launch apps directly from the widget, even if it means that each button needs to have
the app chosen via Edit Widget", with buttons that are "easily connected to the apps that they are meant to open", and
support for "launcher widgets that dynamically update, including those whose apps change over time". Direct opening
without Edit Widget "would be preferred". This follows my T-9952 finding ([`home-screen-limits.md`](home-screen-limits.html), "One correction
first", commit 17f1ea95f8). Research only. Nothing here is built, and nothing was run on a phone. The Investors' card
is [`direct-launcher-card.md`](direct-launcher-card.html) beside this file.

**Since then a phone has answered (T-9960, 2026-12-28 and 29).** The answers are in "To confirm on the iPhone", below.
Where the text of December 15 says unseen, untested or inferred, that section is the newer word.

How each fact is marked:

- **[Apple]**: a developer.apple.com page, read signed out under the Investors' #64 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> through
  `tools/fetch_cite.py --apple`. Two pages were fetched for this task and are saved in this commit (rows in
  `research/inbound/apple/index.tsv`):
  - *IntentCollectionSize*, https://developer.apple.com/documentation/appintents/intentcollectionsize.md, fetched
    2026-12-15 11:56 PM ET.
  - *Making a configurable widget*, https://developer.apple.com/documentation/widgetkit/making-a-configurable-widget.md,
    fetched 2026-12-15 11:56 PM ET.

  Two pages were fetched by T-9952 and are not re-fetched here. They are on the T-9952 branch, not yet in this copy:
  - *RunSystemShortcutIntent*, https://developer.apple.com/documentation/appintents/runsystemshortcutintent.md, fetched
    2026-12-15 11:30 PM ET. Saved at
    `17f1ea95f8:research/inbound/apple/developer.apple.com/documentation_appintents_runsystemshortcutintent.md-8f61403f.html`.
  - *SystemShortcut*, https://developer.apple.com/documentation/appintents/systemshortcut.md, fetched 2026-12-15
    11:30 PM ET. Saved at
    `17f1ea95f8:research/inbound/apple/developer.apple.com/documentation_appintents_systemshortcut.md-bc783532.html`.

  Older saved pages carry their own dates.
- **[SDK]**: the iOS 27.1 SDK in Xcode on the Mac mini, read 2026-12-15. `AppIntents.swiftinterface` and
  `WidgetKit.swiftinterface` give declarations and availability (line numbers are from `arm64e-apple-ios`).
  `.swiftdoc` gives Apple's doc comments.
- **[typecheck]**: a small Swift file I typechecked against that SDK (`swiftc -typecheck`, deployment target iOS 18.0).
  The files and commands are in the appendix, so anyone can rerun them. Code that typechecks has **not** been seen in
  Edit Widget on a phone, and the build-time App Intents metadata step was not run.
- **[repo]**: our own code or an earlier company finding, with its path.
- **guess / inferred / unread** are said where they apply.

## The short answers

1. **The API:** `RunSystemShortcutIntent(shortcut:)` on a SwiftUI `Button(intent:)` in a widget. The widget's
   `WidgetConfigurationIntent` has a parameter of type `SystemShortcut`, and the person picks that parameter's app or
   shortcut in Edit Widget. It needs iOS 27. Apple gives no number of buttons per widget. One widget can carry many
   such parameters, and 16 typecheck.
2. **PyWidget's way in:** a new iOS 27 widget kind ("Python launcher") with Edit Widget rows **Button 1 to Button 16**,
   plus a tree node `ui.AppButton(slot, ...)`, plus a Builder Button action "Open button N's app". A design names a
   slot *number*. The person fills that number in Edit Widget.
3. **Apps that change over time:** the script leaves out the slots that aren't in the current rotation. A slot that
   isn't drawn has no button and no tap. Its Edit Widget pick stays in the configuration (**inferred**).
4. **Without Edit Widget:** Apple documents none. `SystemShortcut` has no public initialiser, so PyWidget can't fill
   in a pick. Two store apps claim a direct launch from iOS 17. Our own check of that (#192 / T-4185) never ran.
   Untested, not ruled out.
5. **iOS 18 to 26:** today's hop, where the tap opens PyWidget and PyWidget then opens the saved link. PyWidget flashes
   first. The same design falls back to it.

## (1) Which iOS 27 API does the direct open

### The names

- **The control: `Button(intent: RunSystemShortcutIntent(shortcut:))`.** [Apple, *RunSystemShortcutIntent*]: "An app
  intent you use in widgets to open another app or perform an App Shortcut, custom shortcut, or system action." "Only
  use `RunSystemShortcutIntent` to initialize a [Button] with the [`init(_:intent:)`] initializer and place the button
  in a widget. The run system shortcut intent doesn't provide functionality in other contexts."
- **The intent:** `public struct RunSystemShortcutIntent : SystemIntent`, with `init()` and
  `init(shortcut: SystemShortcut)`. `perform()` returns `IntentResultContainer<Never, Never, Never, Never>`, so nothing
  comes back to PyWidget. The intent is `@available(iOS 27.0, *)` and unavailable on macOS, tvOS, watchOS and visionOS
  [SDK, AppIntents lines 3633-3657].
- **The parameter type: `SystemShortcut`.** [Apple, *SystemShortcut*]: "An opaque reference to a user-configured
  action for use in a widget button. The system creates `SystemShortcut` instances to represent a person's choice when
  they configure the action for a button in a widget. It can represent a custom shortcut, App Shortcut, system action,
  or an installed app." It "only exposes metadata that the system needs to fill the configuration UI, for example, the
  action's display representation". [SDK, lines 5107-5152]: the struct declares only `==`. It has no public `init`,
  isn't `Codable`, and exposes `displayRepresentation` (the title the system shows). Its resolver is
  `EmptyResolverSpecification`, so we can't offer our own list of choices.
- **The configuration intent: ours, a `WidgetConfigurationIntent` with `@Parameter var shortcut: SystemShortcut`.**
  Apple's own example [Apple, *RunSystemShortcutIntent*]:

  ```swift
  struct LauncherWidgetConfigurationIntent: WidgetConfigurationIntent {
      @Parameter(title: "Action")
      var shortcut: SystemShortcut
  }
  // ... AppIntentConfiguration(kind:intent:provider:) { entry in
  Button(intent: RunSystemShortcutIntent(shortcut: entry.configuration.shortcut)) { ... }
  ```

  Apple's example is non-optional. *Making a configurable widget* says "If your widget includes nonoptional
  parameters, you must supply a default value", but no default `SystemShortcut` can be made. So PyWidget should declare
  `SystemShortcut?` (optional), which typechecks (appendix, a.swift). Whether Apple's non-optional example builds and
  shows an empty row is **unread / untested**.

### What the person does in Edit Widget

- Apple: "When a person configures the widget, they choose the button's action. It can: Open another installed app.
  Perform an App Shortcut. Perform a custom shortcut a person creates in Shortcuts. Perform a system action."
  [Apple, *RunSystemShortcutIntent*].
- Edit Widget is built from the intent's parameters: "WidgetKit uses the parameter type information to automatically
  create the user interface for editing the widget", and "The order of the parameters in the intent determines the
  order in which they appear when a person edits your widget" [Apple, *Making a configurable widget*].
- So the person touches and holds the widget, taps Edit Widget, and sees one row per button ("Button 1", "Button 2",
  ...). Tapping a row opens the system's own picker, and they pick an app, an App Shortcut, one of their shortcuts or a
  system action. The press-and-hold and the row are how every configurable widget works today [repo:
  `ChooseWidgetIntent`'s Widget and Parameter rows, `pywidget/ios/Shared/WidgetPlacement.swift` line 378]. **What the
  system's picker looks like, its order and its search are unseen**: no Apple page describes it, and no phone has
  shown it to us.
- A shortcut that needs input may still show the Shortcuts app: "If a custom shortcut or App Shortcut requires an
  interaction, for example, if it prompts a person for input, the system may open the Shortcuts app to perform the
  intent." [Apple, *RunSystemShortcutIntent*]. **Not seen on a phone:** whether opening an app this way shows any
  Shortcuts screen or banner, and how long it takes (T-9952 left the same gap open).

### How many buttons a widget can carry, per family

- **Apple gives no number.** Neither the RunSystemShortcutIntent page nor the SystemShortcut page states a limit
  (T-9952 noted the same). Each button is one parameter. Apple's example has one.
- **Many fixed parameters work [typecheck].** An intent with a Widget row and **16** optional `SystemShortcut`
  parameters typechecks (appendix, e.swift).
- **A list parameter with a per-family size also exists in iOS 27 [SDK; typecheck].** AppIntents line 5346 adds,
  `@available(anyAppleOS 27.0, *)`, an `IntentParameter` initialiser for collections of `_SystemIntentValue` (which
  `SystemShortcut` is) taking `size: [IntentWidgetFamily : IntentCollectionSize]`. Its doc comment says "The size of the
  array for a widget family. Use this to limit the amount of values." [SDK, swiftdoc]. `IntentCollectionSize` has
  `init(exactly:)` and `init(min:max:)` [Apple, *IntentCollectionSize*]. So
  `@Parameter(title: "Buttons", size: [.systemSmall: 4, .systemMedium: 8, .systemLarge: 16]) var buttons: [SystemShortcut]`
  typechecks (appendix, d.swift). **How Edit Widget draws such a list is unseen.**
- **Edit Widget can show different rows per family [SDK; typecheck].** `ParameterSummary` has
  `When(widgetFamily: .oneOf, [...]) { ... } otherwise: { ... }` and `When(widgetFamily: .equalTo, ...)`
  (AppIntents lines 4720-4723, iOS 17), plus a `Switch` over widget family (line 4669). Showing 4 rows on a small
  widget, 8 on a medium and 16 on a large typechecks (appendix, e.swift). That Edit Widget then hides the other rows is
  **inferred** from the API's purpose and **untested**.
- **Which families allow a Button at all [Apple, *Adding interactivity to widgets and Live Activities*, saved
  2026-10-29]:** "Widgets of the following sizes can include buttons and toggles": systemSmall, systemMedium,
  systemLarge, systemExtraLarge, systemExtraLargePortrait, and accessoryCircular and accessoryRectangular "on iPhone
  and iPad". accessoryInline isn't listed, so it gets no direct button. The RunSystemShortcutIntent page says nothing
  about families. That it works in every Button family is **inferred**.
- **Our <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> (a design call, not Apple's):** the launcher premades already cap small at 4, medium at 8 and large at 16
  (`pywidget/widgets/premade/launcher/_launch.py` `CAP`, from [`app-launcher.md`](app-launcher.html) s4), and each tap area is at least
  44 pt (`MIN_TAP`). That cap is about **buttons drawn at once**. It must not also limit **rows offered in Edit
  Widget**, or a small launcher could never rotate: "1 to 4 in the morning, 5 to 8 in the evening" needs 8 rows on a
  widget that draws 4. So there are two numbers:
  - **Drawn at once** (a check on each timeline entry): small 4, medium 8, large, extra large and extra large portrait
    16, accessoryRectangular 2, accessoryCircular 1 (**guess** for the last four, for Maren to overrule).
  - **Rows offered:** all 16 on every Home Screen family, so slot numbers run 1 to 16 everywhere. The Lock Screen
    families offer only their 2 or 1 (**guess**, as above).

  If 16 rows feel long on a small widget, the other form is a **"Buttons used"** number row first, with
  `When(\.$count, ...)` showing only that many Button rows. That form typechecks (appendix, a.swift). Which one reads
  better is a UX call for Maren (**guess**).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: How many buttons a widget can carry, per family, scrolls sideways" data-n="4" style="--tw:775px" markdown="1">

| Family | Direct button allowed (Apple) | Drawn at once (design call) | Rows offered in Edit Widget (design call) |
|---|---|---|---|
| systemSmall | yes | 4 | 16 |
| systemMedium | yes | 8 | 16 |
| systemLarge | yes | 16 | 16 |
| systemExtraLarge (iPad) | yes | 16 | 16 |
| systemExtraLargePortrait (iOS 27) | yes | 16 | 16 |
| accessoryRectangular (Lock Screen) | yes, iPhone and iPad | 2 | 2 |
| accessoryCircular (Lock Screen) | yes, iPhone and iPad | 1 | 1 |
| accessoryInline (Lock Screen) | not listed | 0 (no direct button) | 0 |

</div>


### Fixed rows or one list: fixed rows

A list (`[SystemShortcut]`) renumbers itself. If the person removes the second pick, the third becomes the second, and
a design's "slot 3" silently opens a different app. Fixed rows `Button 1` to `Button 16` keep each number tied to its
row, so a design can rely on "slot 3" meaning the third row forever. **Recommendation: fixed optional rows,** with
`ParameterSummary` limiting only the Lock Screen families (or following a "Buttons used" row). The list form stays a fallback if the device check finds that 16 rows are refused or
look wrong.

### The new widget kind is required

`SystemShortcut` is iOS 27 only, and Swift refuses an iOS 27 stored property in a type that exists on iOS 18:
"error: stored properties cannot be marked potentially unavailable with '@available'" [typecheck, appendix, b.swift].
So the buttons can't be added to today's `ChooseWidgetIntent` (`WidgetPlacement.swift` line 378) without raising the
floor, and changing that intent would disturb every widget already placed. A second kind, `@available(iOS 27.0, *)`,
added to `PyWidgets` with `if #available(iOS 27.0, *) { LauncherWidget() }`, typechecks with an iOS 18 floor
[typecheck, appendix, c.swift]. Today's bundle is in `pywidget/ios/Widget/PyWidget.swift` line 320, and the kinds list
is tested by `pywidget/ios/Tests/WidgetKindsTests.swift` [repo].

## (2) How PyWidget would expose it

### The rule that keeps it safe

Today a widget tap may only point into PyWidget (L12 P5, `TreeRules.linkURL`). A script names a saved slot, never a
URL ([`app-launcher.md`](app-launcher.html) s6, `LauncherSlots.swift` header). The direct button keeps that rule's purpose. The **person**
picks the destination in the system's own sheet. The script picks only *which numbered button to draw and what its face
shows*. A script can't choose, read or change the destination, because `SystemShortcut` is opaque and has no
initialiser [SDK].

One new risk, and its guard: a shared script could draw "Notes" on a button whose pick is a banking app. **Guard
(proposal):** the renderer, not the script, sets every direct button's VoiceOver label to the pick's own
`displayRepresentation.title` ("Opens Maps"), and draws a small title line unless the design turns it off. So the
system's name for the destination is always there.

### Python design

A new node, drawn by the extension (proposal; names are for Pernille and Idris to settle):

```python
import pywidget_ui as ui

# One button: Edit Widget's "Button 3" decides where it goes.
ui.AppButton(3, ui.Symbol("music.note"), ui.Text("Music"))

# The label may be left empty: the renderer then shows the pick's own title and icon place.
ui.AppButton(1)

# Older iPhones (and the old widget kind): fall back to a launcher slot saved in PyWidget, through today's hop.
ui.AppButton(3, ui.Text("Music"), fallback="music")
```

- `slot`: an integer from 1 to 16 (1 to 2 on accessoryRectangular, 1 on accessoryCircular). A tree that draws more
  buttons at once than the family's drawn-at-once number is refused too. Anything else is refused by `TreeRules` and
  by the Python check, like
  `_launch.SLOT_RE` today.
- `fallback`: an optional saved-slot id (`^[a-z0-9][a-z0-9-]{0,31}$`, `LauncherLink.isSlotID`). It is used only where
  there is no direct button (see (5)).
- What the renderer draws:
  - On the iOS 27 launcher kind, with that row picked: `Button(intent: RunSystemShortcutIntent(shortcut: pick))`
    around the script's face.
  - On the iOS 27 kind, with that row empty: an inert tile (no Button) saying "Set in Edit Widget". Apple documents no
    way for code to open Edit Widget (none found in the SDK), so the tile can only tell the person (**guess** at the
    words; Maren's).
  - On iOS 18 to 26, or in the old kind: `Link("pywidget://open?slot=<fallback>")` when `fallback` is given and the
    launcher gate is on (`LauncherEditorGate`, `LauncherTapHandling.swift`). Otherwise an inert tile.
- What the script can read: `pywidget.context.slots`, a dict of slot number to the pick's title (`{1: "Maps", 3:
  "Music"}`), empty rows left out. The extension reads the picks from its configuration. The app can also read every
  placed widget's picks with `WidgetCenter.currentConfigurations()` and `WidgetInfo.widgetConfigurationIntent(of:)`
  [SDK, WidgetKit lines 96 and 587; Apple, *Making a configurable widget*: "To access the intent of any widget that the
  user has installed, use `getCurrentConfigurations(_:)` ... and call `widgetConfigurationIntent(of:)`"]. That tells a
  script the names of the apps the person chose. It stays on the device, like the Parameter text today
  (`pywidget.context.parameter`, `WidgetPlacement.swift` lines 15-27). This is a v2 item: see build step 6.

### Builder design

- The Button block gets one more ready-made action, **"Open an app (Edit Widget)"**, beside Refresh and Open PyWidget
  (`pywidget/python/pywidget_builder/blocks/button.py` `BUTTON_ACTIONS = ("refresh", "open_app")`; words and icons in
  `pywidget/ios/App/Builder/BuilderPalette.swift`). It is stored as `"open_slot"` with a **Button number** setting
  from 1 to 16 (1 to 2 on the Lock Screen), and compiles to `ui.AppButton(n, ...)`.
- Its "where it runs" line, following T-6857's rule: "Opens the app you pick for Button n in Edit Widget. iOS 27 and
  later." (draft words for Maren).
- On the canvas the block shows "Button 3", and in the preview it shows the slot's title once the widget is placed and
  picked. A **Next free number** default makes the third such button 3, so the numbers match Edit Widget's rows in
  order.
- Rotation in the Builder needs nothing new: blocks already have `show_when` / `show_is`
  (`pywidget/python/pywidget_builder/catalog.py` lines 159, 175, 512), so a button can be shown only when, say, a
  time-of-day value equals "morning".

### Connecting a design to its apps, step by step (what the person does)

1. In PyWidget, open or make the launcher design. Its page says which numbers it uses: "Buttons 1 to 4: morning apps.
   5 to 8: evening apps." (The design's own words, written by its author.)
2. On the Home Screen, add the "Python launcher" widget and choose the design in its Widget row (the same row as
   today's kind).
3. Touch and hold, then Edit Widget. Fill Button 1, Button 2 and so on. Each is one pick from the system's list.
4. Done. Each tap opens its pick directly (iOS 27). Empty rows show "Set in Edit Widget".

## (3) Launchers whose apps change over time

- **Leave it out, rather than moving it off screen.** WidgetKit draws each timeline entry's view afresh. A button that
  the script doesn't put in the tree for that entry doesn't exist in that view, so it can't be tapped. "Off screen"
  isn't a WidgetKit idea: a widget view is clipped to its frame, and hiding a live button outside the frame would be a
  trick with no benefit. **Inert** means drawing the tile without a Button, for example a greyed tile for "not now".
- **The script decides, per timeline entry, which slots to draw.** The existing `now.py` premade already reorders its
  tiles by time of day (`pywidget/widgets/premade/launcher/now.py`; [`app-launcher.md`](app-launcher.html) s7 "Tiles that come and go").
  With direct buttons, the same script draws `ui.AppButton(n)` for the slots in the current rotation and nothing for
  the rest. A morning entry draws 1 to 4, and an evening entry, already in the timeline, draws 5 to 8. No Python runs
  at the moment of the switch, because the timeline carries both [repo, the premades' `plan(...)`, `_launch.py`
  docstring].
- **What happens to a hidden slot's Edit Widget pick:** it stays. The pick is a parameter value in the widget's saved
  configuration, and drawing or not drawing a Button doesn't touch it (**inferred** from *Making a configurable
  widget*: the configuration is the intent the system keeps per placed widget and passes to the timeline provider; not
  tested). The Edit Widget row stays visible for the family whether or not the button is drawn today. So a rotation of
  12 apps on a medium widget that shows 4 at a time needs 12 rows picked once. That works because every Home Screen
  family offers all 16 rows, and the family cap limits only how many are drawn at once (see (1), "How many buttons").
  A rotation can use up to 16 apps per widget.
- **Rotation by name (v2):** with `context.slots`, a script can rotate by title ("show Maps and Weather before 9 AM").
  That needs the run to know each placed widget's picks. Two placed launchers with the same design but different picks
  would then need to run separately, as two copies with different Parameter text already do (`WidgetPlacement.swift`
  lines 15-27: a placement's folder is named from a hash of the Parameter). Folding the picks' titles into that hash is
  the likely route (**inferred**, Idris to judge). v1 rotates by slot number, which needs none of this.
- **A slot whose app was deleted:** unseen. What a `SystemShortcut` for a removed app does on tap, and what Edit Widget
  shows for it, are undocumented. That's a device-check row.

## (4) Is there a direct open without Edit Widget?

**Apple documents none, two rival store apps claim one, and nobody has tested it.**

- **Not through the iOS 27 button.** `SystemShortcut` has no public initialiser and isn't `Codable` [SDK, lines
  5107-5152], and its resolver is empty. So PyWidget can't fill a pick in, copy one widget's picks to another, or offer
  a preset. Apple's configuration "recommendations" (`recommendations()` returning `AppIntentRecommendation`) need an
  intent we build, which we can't do with a `SystemShortcut` in it, and Apple describes them for Apple Watch [Apple,
  *Making a configurable widget*, "Offer configurable widgets and complications on Apple Watch"].
- **Not through any other documented API.** `Link` and `widgetURL` open our own app first: "the system activates the
  containing app and passes the URL" [Apple, *Linking to specific app scenes*, saved 2026-11-05; quoted in
  [`app-launcher.md`](app-launcher.html) s1]. `OpenURLIntent` is documented for "one of your universal links" and brings "your app to the
  foreground" [Apple, *OpenURLIntent*, saved 2026-11-05; [`designer-shortcuts-icons.md`](designer-shortcuts-icons.html) s1b]. A search of the iOS 27.1
  SDK's AppIntents, WidgetKit and SwiftUI doc comments for "another app" finds only `RunSystemShortcutIntent` [SDK,
  swiftdoc grep, 2026-12-15].
- **The undocumented claim.** Two store launchers say they open apps "straight from the widget" from iOS 17 (iTunes
  Lookup text, [`app-launcher.md`](app-launcher.html) s2, read 2026-11-05). One also says "Quick Widget for direct launching of apps and
  shortcuts on iOS 27", which now has a likely mechanism: this button (**inferred**). Forum snippets (search results
  only, never read in full) said an `https` link through `OpenURLIntent` opened Safari but a custom scheme didn't
  ([`app-launcher.md`](app-launcher.html) s1). **Our device check of a direct `Link` to another app's scheme and of `OpenURLIntent` (#192,
  later T-4185) never ran** ([`designer-shortcuts-icons.md`](designer-shortcuts-icons.html) line 77; `_launch.py` docstring).
- **Even if it works, it costs two rules.** It would mean a widget link that leaves PyWidget, which changes L12 P5
  (`tap-path.md`, "The option if it flashes"). And it rests on behaviour Apple doesn't describe, which is App Review
  2.5.1 risk ("use APIs ... for their intended purposes", [`app-launcher.md`](app-launcher.html) s5). The person would still have to tell
  PyWidget which app each tile opens (the saved-slot list), so it saves the Edit Widget step, not the setup.
- **So:** run the old check on a phone as step 0 of the build (rows b to d of [`app-launcher.md`](app-launcher.html) s1's test, on iOS 18
  and iOS 27). If a direct `Link` opens another app with no PyWidget flash, that is a second route for the Investors to
  weigh against L12 P5 and 2.5.1. Until then, plan on Edit Widget.

## (5) What iOS 18 to 26 get

- **The new kind isn't offered.** It is `@available(iOS 27.0, *)` and sits behind `if #available` in the bundle
  [typecheck, c.swift]. The widget gallery on iOS 18 to 26 shows only today's "Python widget" kind (**inferred** from
  how availability works; not seen).
- **Today's hop, unchanged.** A launcher tap opens `pywidget://open?slot=<id>`. iOS opens PyWidget with it, PyWidget
  looks the slot up in the person's saved slots (App Group `launcher/slots.json`) and opens the link saved there: an
  app's scheme, a universal link, or `shortcuts://run-shortcut?name=...` [repo, `pywidget/ios/Shared/LauncherSlots.swift`
  header, `pywidget/ios/App/LauncherTapHandling.swift` header]. PyWidget shows first, and through Shortcuts it is
  widget, PyWidget, Shortcuts, app ([`home-screen-limits.md`](home-screen-limits.html) (a)). Nobody has measured the delay.
- **Still held back.** The launcher premades ship only in internal PYWIDGET_LAUNCHER TestFlight builds until a phone
  test shows a tap opens the other app without PyWidget flashing (`_launch.py` docstring lines 7 to 13, release gate
  #41 c6653117254; `LauncherEditorGate`). Today's hop always shows PyWidget first, so under that gate iPhones on iOS 18
  to 26 get **no public launcher** with or without the iOS 27 kind, unless step 0 finds a no-flash route on iOS 18
  (section (4)) or the Investors change the gate. The gate is the Investors' ruling; only they can change it.
- **One design for both.** `ui.AppButton(n, ..., fallback="music")` draws the direct button on iOS 27's launcher kind
  and the hop link elsewhere, so a design author writes one script. Apps with no link of their own can be reached on
  the hop only through a shortcut.
- **iOS 27 users who keep the old kind** get the hop too. The launcher page should point them to the new kind.

## (6) Build steps, tests and a size guess each

Sizes: S is under a day, M is one to two days, L is three or more days of one engineer (**guesses**). Each step is
reviewed by someone other than its author before TestFlight (Commandment 13).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: (6) Build steps, tests and a size guess each, scrolls sideways" data-n="1" style="--tw:1000px" markdown="1">

| # | Step | Tests | Size |
|---|---|---|---|
| 0 | **Device check (decides (4) and the open questions).** A throwaway iOS 27 widget kind in an internal PYWIDGET_LAUNCHER build. 16 optional `SystemShortcut` rows shown by family. Buttons for an app, an App Shortcut, a no-input shortcut, a menu shortcut and a deleted app. A button left undrawn for a day, then drawn again. The list form (`[SystemShortcut]` with `size:`) beside it. `currentConfigurations()` read from the app. On iOS 18 and 27: a direct `Link` to `music://`, `widgetURL` to a third-party scheme, `OpenURLIntent` with `https` and with a custom scheme. | A screen recording per row on a real iPhone (flash or none, Shortcuts screen or banner, time from tap to app), and a filled-in results table in this file. | S code (under a day), plus one afternoon with two iPhones, one on iOS 27 and one on iOS 18 (an Investor's or a test phone; which is the Investors' to decide) |
| 1 | **New kind `PyLauncherWidget` with `LauncherWidgetIntent`**: the existing Widget and Parameter rows, then `button1` to `button16: SystemShortcut?`, with all 16 rows on Home Screen families and a `ParameterSummary` limiting the Lock Screen to 2 or 1 (or a "Buttons used" row, if Maren prefers). Added to `PyWidgets` behind `if #available(iOS 27.0, *)`. | `WidgetKindsTests` lists the new kind. A unit test that the intent's rows are in order 1 to 16 (Mirror). A build with an iOS 18 floor. | M |
| 2 | **Provider**: the new kind draws through the same `TreeProvider` path (`PyWidget.swift`). The drawing code is made to accept either intent, so placements, Pro gating and first renders behave the same. | Existing TreeProvider tests run for both kinds. A test that a design chosen in the new kind draws the same tree as in the old. | M |
| 3 | **Tree node `app_button`** (`ui.AppButton(slot, *label, fallback=None)`), checked by the Python side and `TreeRules`: slot 1 to 16 (Lock Screen 1 to 2), no more drawn at once than the family cap, at least 44 pt, no URL field. Renderer: picked gives the `RunSystemShortcutIntent` Button, empty gives the inert "Set in Edit Widget" tile, older iOS or old kind gives the fallback `pywidget://open?slot=` Link (gate on) or inert. VoiceOver label from the pick's title. | Python unit tests (shape, refusals). Swift `TreeRules` tests. Render tests for the three states on iOS 27 and the two on iOS 18. A test that a script can't set the label that VoiceOver reads for the destination. | L |
| 4 | **Builder action "Open an app (Edit Widget)"** (`open_slot`, Button number setting, Next free number default), compiling to `ui.AppButton`. | `pywidget_builder` catalog and compile tests. `BuilderPalette` words test. A design file round-trip test. | M |
| 5 | **Premades**: port the launcher premades (`pegboard.py` grid, `now.py` rotation) to `AppButton` with `fallback` slot ids, so each works on both routes. | The premade tests per family and cap. A rotation test: morning and evening entries draw different slots and never an undrawn slot's button. | M |
| 6 | **v2: `context.slots`** (titles of the picks for the script), and placements keyed by the picks so rotation by name works per placed widget. | Tests that two placed launchers with different picks get different runs, and that the titles file holds titles only. | M |
| 7 | **Release**: internal TestFlight, then the step 0 recording repeated on the real build. The launcher gate opens for iOS 27 only if the recording shows no PyWidget flash. The Investors are told before anything ships publicly (`_launch.py` gate). App Review note: the destinations are chosen by the person in the system's sheet. | The recording on the build that ships. `tools/xc.sh` test run green. | S |

</div>


Steps 1 to 3 are the minimum for a working direct launcher. Steps 4 and 5 make it easy to connect and to start from.
Step 6 can wait. Steps 1 to 5 and 7 add up to **at least 7 working days** (four M, one L, one S), about 7 to 13 if the
L step takes no more than four days; there is no firm upper bound, since every size is a guess.

## To confirm on the iPhone

Maren, 2026-12-29, from Idris's test (T-9960). The ten numbers are those of "To confirm on the iPhone" in
[direct.md](direct.html). The page for the Investors is `documents/app/launcher-phone-test.md`.

- **PHONE**: seen on the company's iPhone SE, iOS 27.3, on December 28 and 29, with a test driving it.
- **SIM**: seen only on the iPhone 18 Pro Simulator, iOS 27.2. That is not a phone answer.
- **Not tested**: nobody has looked.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: To confirm on the iPhone, scrolls sideways" data-n="1" style="--tw:608px" markdown="1">

| # | Asked | Answer |
|---|---|---|
| 1 | The list and the tap | **PHONE.** "Choose" opens Apple's Shortcuts sheet, not a list of apps. "Open App…" there leads to a list "App" with a search field, and one tap on an app returns to the card, with no Done. Its first screen, Amper to FaceTime, had every Apple app we expected; the rest was not compared. On Medium six buttons held three apps between them, and each opened the right one, with no question. In two taps looked at frame by frame, no Amper, Shortcuts or banner showed; the app began to open after about 0.3 and 0.5 s and filled the screen in 0.7 to 0.9 s. A tap about 4 points outside button 1's box opened button 1's app too |
| 2 | The title | **PHONE.** A widget can read it: the app's name alone, "Calculator", not "Open Calculator". The subtitle is empty |
| 3 | A picture in what iOS hands over | **PHONE**, for three apps: none. A shortcut's or an action's: **not tested** |
| 4 | The rows | **PHONE.** Small 4, Medium 8, Large 16, and none past the size's count. About four show at once on this small phone. The chosen design can set how many show, at once and on the same card. An empty row reads "Choose". The list form has rows without names, and a picked one gets a handle to drag it. Whether a pick on a hidden row is kept: **not tested** |
| 5 | Keeping picks | **Open.** PHONE: closing the card keeps them. PHONE: after an app update, with Amper not opened since, a placed widget still drew the old build's words with its setting kept, but iOS had not taken up the new version yet, so this doesn't show that a pick survives. With Amper opened after the update, a change of size or design, and a deleted app: **not tested** |
| 6 | Small and the Lock Screen | **PHONE** for Small: two buttons each opened their own app, and a third ran an action. The Lock Screen and a locked iPhone: **not tested**, that needs a person with the phone in hand |
| 7 | Tinted and clear | **PHONE**, light look only, one wallpaper. The 18% tile with a white letter or symbol reads in both: keep the level. A small desaturated picture reads as shades of the tint. An icon on a clear background reads as a white shape with its holes. A full tile, or a picture marked accented, turns into a solid white square. A picture left in full color keeps its colors and stands out. A real photo's fine detail: **not tested** |
| 8 | Shortcuts and actions | **PHONE.** The list offers them. "Show Code Scanner" worked from Small with no question. Clock's "Set Timer", which asks, brings Apple's own dial down over the Home Screen and opens no app. A person's own shortcut that asks: **not tested** |
| 9 | Small before iOS 27 | **Not tested**, this phone has iOS 27 |
| 10 | An empty button | The page for that number: **not tested**. PHONE: a tap on an empty place of a Small opened Amper, on Projects, while the picked buttons beside it opened their own apps. The Lock Screen: **not tested** |

</div>


**The card can break during picking.** PHONE. Apple's list closed by itself, the card read "Unable to Load", and the picks
made since the card was opened were lost; picks from an earlier closing stayed. It happened in 7 of the 18 card sessions in
which Apple's list was opened, and in none of the 10 in which it was not. All were with the test driving, so it may be the
test's own doing. In four of the seven the search's keyboard was up, in three it was not. The cause is not known, and nobody
has tried it by hand. SIM: not seen in three tests.

**Two more, for whoever builds it.**

- SIM: iOS lists a new build's widgets in its gallery only after the app has been opened once.
- One widget kind can have the iOS 27 buttons on iOS 27 and the old settings before it, when the widget's own `body` returns
  one of two configurations with `if #available(iOS 27.0, *)`. That passes the type check for iOS 18 and up, and has not
  been run. So "The new widget kind is required", in (1), is no longer certain.

**Of step 0 in (6), still open:** a direct `Link`, `widgetURL` and `OpenURLIntent` to another app, everything on iOS 18, a
button left undrawn for a day, and `currentConfigurations()` read from the app. The findings say nothing about them, so
(4) stands as written.

## Certain, unread, guessed

- **Certain (Apple's words or the SDK):** the API names, iOS 27 only, the person picks each target in widget
  configuration, an opaque `SystemShortcut` with no public initialiser, a possible Shortcuts screen for shortcuts that
  need input, the Button families, parameter order is Edit Widget's order, and the app can read placed widgets'
  configurations.
- **Typechecks, not seen on a phone:** 16 optional rows, the per-family `ParameterSummary`, `[SystemShortcut]` with a
  per-family `size:`, and the iOS 27 kind behind `if #available` with an iOS 18 floor. The App Intents metadata step at
  build time was not run.
- **Unread:**
  - Apple pages for `ParameterSummary`'s widget-family `When` and `Switch`, for the `IntentParameter` `size:`
    initialiser, and for `WidgetInfo` (SDK declarations and doc comments only).
  - Any Apple page or video on how Edit Widget draws a `SystemShortcut` row or list. No WWDC 2026 session was read.
  - Apple's Shortcuts User Guide, which is on support.apple.com and refused for the company.
  - How rival launchers work inside (not readable).
- **Not measured:** the time from tap to app on any route, whether a direct open shows a banner, what a deleted app's
  pick does, and whether a pick survives being undrawn.
- **Guesses:** the Lock Screen caps (2 and 1), the build sizes, the "Set in Edit Widget" wording, and that rival apps'
  iOS 27 direct launch uses this button.

## Appendix: the typecheck files

Run in a scratch folder on 2026-12-15 against the iOS 27.1 SDK, each with
`xcrun --sdk iphoneos swiftc -typecheck -target arm64-apple-ios18.0 <file>`. No output means it passed.

**a.swift: optional rows, a `When` on another row, a list row. Passes.**

```swift
import SwiftUI
import WidgetKit
import AppIntents

@available(iOS 27.0, *)
struct LauncherIntent: WidgetConfigurationIntent {
    static var title: LocalizedStringResource { "Launcher" }
    @Parameter(title: "Button 1") var b1: SystemShortcut?
    @Parameter(title: "Button 2") var b2: SystemShortcut?
    @Parameter(title: "Count", default: 2) var count: Int
    static var parameterSummary: some ParameterSummary {
        When(\.$count, .greaterThan, 1) {
            Summary { \.$b1; \.$b2 }
        } otherwise: {
            Summary { \.$b1 }
        }
    }
}

@available(iOS 27.0, *)
struct ListIntent: WidgetConfigurationIntent {
    static var title: LocalizedStringResource { "List" }
    @Parameter(title: "Buttons") var buttons: [SystemShortcut]
}
```

**b.swift: adding a row to an intent that exists on iOS 18. Fails** with `b.swift:7:6: error: stored properties
cannot be marked potentially unavailable with '@available'`.

```swift
import SwiftUI
import WidgetKit
import AppIntents

struct OldIntent: WidgetConfigurationIntent {
    static var title: LocalizedStringResource { "Old" }
    @available(iOS 27.0, *)
    @Parameter(title: "Button 1") var b1: SystemShortcut?
}
```

**c.swift: an iOS 27 kind in a bundle with an iOS 18 floor. Passes.** The kind draws the direct Button when the
row is picked and a `Link` into PyWidget when it is empty.

```swift
import SwiftUI
import WidgetKit
import AppIntents

@available(iOS 27.0, *)
struct LIntent: WidgetConfigurationIntent {
    static var title: LocalizedStringResource { "L" }
    @Parameter(title: "Button 1") var b1: SystemShortcut?
}
@available(iOS 27.0, *)
struct E: TimelineEntry { let date: Date; let configuration: LIntent }
@available(iOS 27.0, *)
struct P: AppIntentTimelineProvider {
    func placeholder(in context: Context) -> E { E(date: .now, configuration: LIntent()) }
    func snapshot(for configuration: LIntent, in context: Context) async -> E { E(date: .now, configuration: configuration) }
    func timeline(for configuration: LIntent, in context: Context) async -> Timeline<E> {
        let t = configuration.b1?.displayRepresentation.title
        _ = t
        return Timeline(entries: [E(date: .now, configuration: configuration)], policy: .never)
    }
}
@available(iOS 27.0, *)
struct LW: Widget {
    var body: some WidgetConfiguration {
        AppIntentConfiguration(kind: "L", intent: LIntent.self, provider: P()) { e in
            if let s = e.configuration.b1 {
                Button(intent: RunSystemShortcutIntent(shortcut: s)) { Text("Go") }
            } else {
                Link(destination: URL(string: "pywidget://launcher-setup")!) { Text("Set up") }
            }
        }
    }
}
struct Other: Widget {
    var body: some WidgetConfiguration { StaticConfiguration(kind: "O", provider: Q()) { _ in Text("x") } }
}
struct Q: TimelineProvider {
    func placeholder(in context: Context) -> SimpleEntry { SimpleEntry(date: .now) }
    func getSnapshot(in context: Context, completion: @escaping (SimpleEntry) -> Void) { completion(SimpleEntry(date: .now)) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<SimpleEntry>) -> Void) { completion(Timeline(entries: [], policy: .never)) }
}
struct SimpleEntry: TimelineEntry { let date: Date }
struct B: WidgetBundle {
    var body: some Widget {
        Other()
        if #available(iOS 27.0, *) { LW() }
    }
}
```

**d.swift: a list row with a per-family size. Passes.**

```swift
import AppIntents
import WidgetKit
@available(iOS 27.0, *)
struct ListIntent: WidgetConfigurationIntent {
    static var title: LocalizedStringResource { "List" }
    @Parameter(title: "Buttons", size: [.systemSmall: 4, .systemMedium: 8, .systemLarge: 16]) var buttons: [SystemShortcut]
}
```

**e.swift: a Widget row, 16 optional rows, and rows shown by family. Passes.** It was generated by a short script:
`@Parameter(title: "Button N") var bN: SystemShortcut?` for N = 1 to 16, with this summary:

```swift
static var parameterSummary: some ParameterSummary {
    When(widgetFamily: .oneOf, [.systemSmall, .accessoryCircular, .accessoryRectangular]) {
        Summary { \.$widget; \.$b1; \.$b2; \.$b3; \.$b4 }
    } otherwise: {
        When(widgetFamily: .equalTo, .systemMedium) {
            Summary { \.$widget; \.$b1; /* ... */ \.$b8 }
        } otherwise: {
            Summary { \.$widget; \.$b1; /* ... */ \.$b16 }
        }
    }
}
```
{% endraw %}

</div>
