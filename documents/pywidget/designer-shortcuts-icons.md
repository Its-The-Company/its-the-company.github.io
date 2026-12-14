---
layout: "default"
title: "Shortcuts and app icons in the Home Screen Designer (T-8779)"
section: "documents"
description: "Wrenna with Idris, 2026-12-13, from 6:05 PM ET. Step 6 of the Gallery and designer plan (ops/plans/gallery-and-designer.md on lane a3&#x27;s branch, bed8c17cad). The question comes from Evan&#x27;s plan answers on #503 (an\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/designer-shortcuts-icons.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 53 · Sun Dec 13</span><span><code>pywidget/docs/research/designer-shortcuts-icons.md</code></span></div><h1>Shortcuts and app icons in the Home Screen Designer (T-8779)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna with Idris, 2026-12-13, from 6:05 PM ET. Step 6 of the Gallery and designer plan (`ops/plans/gallery-and-designer.md`
on <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3's branch, bed8c17cad). The question comes from Evan's plan answers on #503 (an Investor, c7682079976, 5:55 PM ET):
"If it is possible for this app to be integrated with Shortcuts or design alternate app icons, this should be an included
functionality as well." Under an Investor's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> of 6:01 PM ET (log/rulings.md, 2026-12-13 6:01 PM), this is plans and
mockups only. **Nothing here is built** until the Investors approve the plan on #503. All words in the frames are
DRAFT (<span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>). Idris read it for truth about iOS and our code ([`pywidget/docs/reviews/t8779-idris.md`](t8779-idris.html), PASS with fixes);
his two must-fixes and his should-fixes are made in this version.

How each fact is marked:

- **[Apple]**: a developer.apple.com page saved under the #64 ruling (`research/inbound/apple/`, `index.tsv` has the
  URL and fetch time).
- **[SDK]**: the iOS 27.1 SDK headers in Xcode 27.1, read on the Mac mini today.
- **[repo]**: our own code or an earlier finding, with its file.
- **[Wiki]**: Wikipedia's *Shortcuts (Apple)* article, saved today (`research/inbound/T-8779/`).
- **[recalled]**: from memory, not read today. Every [recalled] fact is on the phone check (step B6) before any text in
  the app relies on it.

Apple's Shortcuts User Guide is on support.apple.com. `tools/terms_guard.py` refuses that site, and it is outside the
#64 ruling. So nothing about Shortcuts' own screens was read from Apple; widget-interactions.md hit the same wall (T-6892).



## In two minutes

**Shortcuts: yes, by name and by way of the Shortcuts app.** PyWidget can run one of the person's shortcuts. It does
this by opening the `shortcuts://run-shortcut?name=...` link, and the Shortcuts app then runs it. PyWidget can't list
the person's shortcuts, read them or make them [repo, L9 s1], or run them inside its own process [SDK: nothing in the
27.1 SDK does]. So the designer's Shortcut tile takes
a name the person types. The app's **Try it** runs that shortcut from the app. On the real Home Screen the tile
is the person's own shortcut, which they add from the Shortcuts app. The designer's Steps part tells them how. In a
widget, the Shortcuts launcher premade already runs a shortcut from a tile. That tap goes widget, then PyWidget, then
Shortcuts, and both apps are expected to show on the way (as #412 showed with Safari; not yet seen with Shortcuts). Apple documents no way for a widget to open another app directly, so the plan
doesn't depend on one.

**Icons a person designs: yes, through Shortcuts' Add to Home Screen.** No app can change another app's icon. A person
can, though: they make a shortcut with the **Open App** action, then use **Add to Home Screen**, which lets them pick
any picture as its icon [recalled]. The designer can draw that picture and save it to Files or Photos. It can also give
the person the steps, and open Shortcuts for them. Everything inside Shortcuts is done by hand, once per icon. There are
limits, said plainly before the person starts. The icon opens its app by way of Shortcuts. It shows no badge numbers
and none of the app's long-press menu. The real app's icon stays in the App Library. It has no dark or tinted version
of its own. All of these are [recalled] and go on the phone check (section 2d has the full list).

**PyWidget's own alternate icons: the mechanism is small; the icons are the Investors' call.** The app needs extra
icon sets in its asset catalog, named in one build setting. It needs a Settings row that lists them, and one call,
`setAlternateIconName`, after which iOS shows its own alert [Apple]. Every new icon is creative identity, so the
mechanism can be built with no extra icon and shown only once the Investors approve one.

**Never another company's logo.** Designed icons use shapes PyWidget draws itself, the screen's colours and the name
the person types. They never use an app's real icon, a logo or a brand-coloured preset. They also don't use SF
Symbols. Apple's HIG says its terms prohibit symbols "or images that are confusingly similar" in "app icons, logos, or
any other trademarked use" [Apple, SF Symbols HIG; the licence itself not read]. A picture a person sets as a Home
Screen icon is close enough to an app icon that we keep SF Symbols, and look-alikes of them, out of it.

**Recommendation.** Build the first two as one feature of the designer, in six board-sized steps (B1 to B6 below, about
four and a half to five working days): the Shortcut tile with Try it, the Icon sheet, saving the picture, the Steps recipe and the
phone check. Build the third (B7) only after the Investors approve at least one alternate icon. Nothing needs money.



## 1. App tiles through Shortcuts

### 1a. Can PyWidget run one of the person's shortcuts?

- **By link, yes.** The Shortcuts app takes `shortcuts://run-shortcut?name=[name]&input=...&text=...`, which "Executes a
  shortcut, optionally including an input". It also takes `shortcuts://` (opens the app), `shortcuts://create-shortcut`
  ("Creates a new shortcut and opens that shortcut in the editor") and `shortcuts://open-shortcut?name=` [Wiki,
  `wikipedia-shortcuts-app.txt` lines 109 to 116]. Wikipedia cites Apple's Shortcuts User Guide pages for these, which
  we may not read. PyWidget already builds and checks the run link: `LauncherTarget.shortcutLink(named:)` and
  `ShortcutRunLink.route` in `ios/Shared/LauncherSlots.swift`, with tests in `Tests/Core/LauncherSlotsTests.swift`
  [repo]. Opening it from the app is an ordinary `openURL`. Apple: `open(_:options:completionHandler:)` "isn't
  constrained by the `LSApplicationQueriesSchemes` requirement. If an app is available to handle the URL, the system
  will launch it" [Apple, canOpenURL page, quoted in app-launcher.md s3].
- **Not seen on a phone yet.** The link's form is not confirmed on a device (widget-interactions.md, "Shortcuts recipe";
  the launcher's #192 check never ran, because #192 moved to TestFlight measurements). Where the person ends up after
  the shortcut runs is not measured either. PyWidget registers no `pywidget://` URL scheme on purpose (`design/launcher/
  tap-path.md`), so the x-callback form can't bring the person back.
- **Not by API.** No public API lists, reads, edits, creates or runs a person's shortcut inside our process
  [repo, L9-shortcuts.md s1 for listing, reading, editing and creating; SDK for running: the 27.1 headers and
  interfaces have nothing that runs one]. App Intents go the other way: they put *our* actions into Shortcuts.
- **The name is the only handle.** PyWidget never learns whether a shortcut by that name exists. If none exists,
  Shortcuts shows its own error [recalled]. The designer says so before a person types ("PyWidget can't see your
  shortcuts").
- **Shortcuts can be deleted.** It is an app the person can remove [recalled]. Then the link opens nothing, and
  `openURL` reports that. Try it must say so, not fail silently (B2 tests it), and the icons made through it stop
  working too.

### 1b. Can a PyWidget widget button open another app?

- **Link and widgetURL go to our app first.** Apple: "When the widget or Live Activity receives an interaction, the
  system activates the containing app and passes the URL" to the app's URL handler [Apple, *Linking to specific app
  scenes*, saved 2026-11-05]. Seen on an iPhone in build 10: a widget's tap opened PyWidget, then Safari [repo,
  widget-interactions.md, #412].
- **A Button is not meant for opening apps.** Apple: "An interaction with a button or toggle should do more than open
  the app. If you want to offer an interaction that opens the app, use Link and widgetURL" [Apple, *Adding
  interactivity to widgets*, saved 2026-10-29]. PyWidget's run Buttons are, on iOS 27, `WidgetButtonAppIntent`
  (`supportedModes = .background`, `ios/Shared/WidgetButtonIntent.swift`). On iOS 18 to 26 a Button whose handler fits
  the lane runs in the widget extension (`WidgetButtonIntent`, `ios/Widget/WidgetButtonExtensionIntent.swift`); any
  other is a signed link that opens PyWidget and runs it there (T-4552) [repo]. None of them opens another app.
- **`openAppWhenRun` / `supportedModes = .foreground` open our app, not another one.** `openAppWhenRun` is deprecated
  from iOS 26 in favour of `supportedModes`, which exists only from iOS 26 [SDK, AppIntents.swiftinterface: "Please
  provide 'supportedModes' instead"; `@available(anyAppleOS 26.0, *)`]. On iOS 18 to 25, our floor being 18.0, only
  `openAppWhenRun` exists. `IntentModes.foreground` "requires your app intent code to run in a foreground process" [Apple,
  *IntentModes*]. Either way the process brought forward is PyWidget's. Our code could then open another app's link,
  but that is the same two hops as a Link, with PyWidget showing in between.
- **`OpenURLIntent` (iOS 18+ [SDK]) is documented for our own universal links.** "An app intent that opens one of your
  universal links ... You can also place the app intent on a button in an interactive widget ... The system
  automatically brings your app to the foreground" [Apple, *OpenURLIntent*, saved 2026-11-05]. Developer forum posts,
  read only as search snippets in app-launcher.md s1, say it opened another site's `https` link in Safari but not a
  custom scheme. That is secondhand, and those threads were mostly about iOS 18 Control Center controls, not Home
  Screen widgets. Apple's page doesn't say it, and `shortcuts://` is a custom scheme, so it would
  likely not work for Shortcuts anyway.
- **Our own rule.** A widget's links only ever point into PyWidget (L12 P5, `TreeRules.linkURL`), so a shared script
  can't send a tap somewhere of its choosing [repo]. A direct link to another app would be a security rule change and
  an Investor-visible decision (tap-path.md, "The option if it flashes").

**So, for the designer:** the Home Screen icon the person adds through Shortcuts is one tap to its app, by way of
Shortcuts (section 2). A *widget* tile that runs a shortcut goes widget, then PyWidget, then Shortcuts. That is the
Shortcuts launcher premade, which is built and in the Gallery.

### 1c. What PyWidget already gives Shortcuts

[repo, `ios/App/Intents/`, `ios/Shared/`]:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1c. What PyWidget already gives Shortcuts, scrolls sideways" style="--tw:853px" markdown="1">

| Action | Runs | Opens PyWidget? |
|---|---|---|
| Run Script, Run Script with Input | one of the person's scripts (`ScriptEntity`: a project's `shortcut` output, ADR-012: `{"kind": "shortcut", "run": "main.py", "key": ...}`, or a `widget` output's view), returning "what it prints" | No (`openAppWhenRun = false`) |
| Refresh Widgets | runs widgets again and asks iOS to redraw them (Refresh Widget, singular, is a widget's own and hidden from Shortcuts: `isDiscoverable = false`) | No |
| Open Page | opens a Page | Yes |
| Get Next Home Screen Guide, Start Home Screen Guides Over | hands a shortcut the designer's next guide picture as a PNG; resets the counter (T-7493) | No |

</div>


There are four App Shortcuts with Siri phrases: Run Script, Run Script with Input, Refresh Widgets and Open Page.
The Home Screen guide actions are a precedent for this plan: PyWidget hands a shortcut a picture it drew, and the
person's own shortcut does what only Shortcuts can do. They don't help with icons, though. Add to Home Screen takes its
icon in Shortcuts' own screen, not from an action's output [recalled], so a "Get Icon Picture" action would have nowhere
to send it. I don't propose one.

### 1d. Recommendation for app tiles

- Keep the layout's existing **Shortcut** kind (`LayoutAppKind.shortcut`, T-7489) and add **Try it**. Try it builds
  the link with `LauncherTarget.shortcutLink(named:)` and checks it with `LauncherTarget.check`, the launcher's own
  pair, opened from the app on a tap. One name rule for both: a layout tile's name is 1 to 64 scalars today
  (`HomeScreenLayout.swift`), while the launcher's Shortcuts names stop at 40 (`LauncherSlotStore.maxName`). I
  propose the field stops at 40 for the Shortcut kind and Try it refuses hidden characters as
  `ShortcutRunLink.isHidden` does. An older file with a longer Shortcut name is still read; its Try it says the name
  is too long. B2 decides and tests it.
- Make it clear the tile is a plan. The selection card says "On your Home Screen this is your own shortcut, added
  from the Shortcuts app".
- Add a step to Steps for each Shortcut tile, and for each app tile with a designed icon (frame 01, third panel).
- Do **not** build a direct widget-to-app path for this. It is undocumented, it would break L12 P5, and the designer
  doesn't need it.

## 2. Icons a person designs

### 2a. The route

In Shortcuts, a person makes a shortcut whose one action is **Open App**. Shortcuts shows a list of every installed
app for this, which PyWidget can't see. Then they choose **Add to Home Screen** from the shortcut's menu. That screen
lets them rename the shortcut and pick its icon from **Take Photo**, **Choose Photo** or **Choose File**, then **Add**
[recalled; the menu's place has moved between iOS releases, so the steps name the action, not the path].

This keeps to the designer's point 3 (`home-screen-designer.md`). PyWidget still never sees or draws the real app's
icon. The person picks the real app inside Shortcuts.

### 2b. What the person does by hand, each icon

1. In PyWidget: choose a shape, a ground and a colour, then tap **Save to Files** (or Photos).
2. In Shortcuts: make a new shortcut, add **Open App**, pick the app.
3. **Add to Home Screen**: tap the icon, choose the picture they saved, type the name, tap **Add**.
4. Optionally, remove the real app's icon from the Home Screen. It stays in the App Library.

That is about a minute an icon once they know the steps [recalled; not timed]. Four icons is four rounds. PyWidget
can't shorten steps 2 to 4.

### 2c. How the app can help, and what it can't do


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2c. How the app can help, and what it can&#x27;t do, scrolls sideways" style="--tw:846px" markdown="1">

| Help | Can PyWidget do it? | Source |
|---|---|---|
| Draw the icon picture, 1024 x 1024 PNG, no alpha, no metadata | Yes: `ImageRenderer`, as the guide pictures do (T-7492: "no text, time or EXIF chunk") | [repo] |
| Save it to **Files** | Yes, with the system's file exporter. It needs no permission | [recalled] |
| Save it to **Photos** | Yes. PyWidget already asks for add-only Photos access for guide pictures (`PHPhotoLibrary.requestAuthorization(for: .addOnly)`). The purpose string in `project.yml` names guide pictures only, so it gets widened | [repo] |
| Open Shortcuts | Yes: `shortcuts://`. Possibly `shortcuts://create-shortcut` to start a new one | [Wiki]; on the phone check |
| Make the "Open App" shortcut for them | **No.** No public API creates or imports a shortcut. An iCloud link to a shortcut someone built would need a company Apple ID (an account: the Investors' call), and it still couldn't choose the app or the icon | [repo, L9 s1, s3] |
| Set the icon for them | **No.** Only Shortcuts' own screen does it | [recalled] |
| Know when it's done | **No.** The step has a tick the person sets, as Steps' app steps already do. Today's words are "Mark done" and "I placed it" (`LayoutStepWords.swift`); "I added it" is new DRAFT copy for Maren | [repo, T-7490] |
| Install a Home Screen icon by a configuration profile (web clip) | **Not offered.** It is a profile the person must install through Settings, and a second, odd way to do one job. Guideline 5.5 holds apps offering profiles to the MDM rules | [recalled]; 5.5 [Apple] |

</div>


### 2d. Limits the person is told before they start

The **Good to know** box in frame 02 shows the first four (through Shortcuts, no badges, the App Library, no dark or
tinted version); the Steps recipe says the rest where they matter. Each is [recalled] and on the phone check (B6):

- **It opens through Shortcuts.** Recent iOS releases open the app straight away, with at most a brief Shortcuts banner
  rather than the Shortcuts app itself [recalled]. Whether iOS 27 shows a banner, and for how long, is not checked.
- **No badges.** A shortcut's icon shows no notification count. The real app's icon does.
- **The real icon stays.** The app keeps its own icon in the App Library and in Spotlight, so search finds both.
- **One picture for every look.** Unlike an app's own icon, a picture the person picks has no dark or tinted version,
  as far as I know [recalled]. How iOS 18 and later draws it in the dark and tinted Home Screen styles is unchecked.
- **Its long press is the shortcut's.** Touching and holding it shows the bookmark's menu, not the app's Quick Actions
  or widgets.
- **Removing it deletes it.** A shortcut's icon can't go to the App Library like an app's. Taken off the Home Screen,
  it is gone and has to be added again.
- **Large icons and hidden names move things.** iOS 18's larger icons or hidden names change an icon's size and
  place, and with them where the screen's waves fall (2e).
- **If Shortcuts is deleted,** these icons stop working (1a).
- **iPad.** The same route should work in Shortcuts on iPad [recalled]. The designer's iPad grid isn't measured
  anyway, so the frames draw only the iPhone.

### 2e. What the icon picture is made of

- **Shapes:** a small set PyWidget draws itself (frame 02 uses the designer's stand-in shapes). Not SF Symbols:
  "the prohibition against using symbols — or images that are confusingly similar — in app icons, logos, or any other
  trademarked use" [Apple, SF Symbols HIG, saved 6:10 PM ET today; the HIG's summary of the terms, not the licence]. The
  same words bar images "confusingly similar" to symbols, so our shapes are drawn from scratch, never traced from or
  measured against an SF Symbol, and are compared side by side with SF Symbols once before they ship (B3). The app's
  own interface may keep SF Symbols for its tiles, as `LayoutTile.symbol` does today. The Icon sheet shows only
  PyWidget's shapes, so what you see is what you save. The Shortcut kind's diamond is an in-app marker only, and it
  is never offered for a picture: it recalls the Shortcuts app's own mark.
- **Ground:** a plain colour, or the piece of the screen's tile set behind that place. The designer knows where the
  icon goes, as it already does for widgets. Like the widgets' waves, it lines up only if the person puts the icon
  where the plan says, at the standard icon size with names shown, and in the light style.
- **Colours:** the screen's palette and the approved ink. The shape keeps 3:1 against its ground (a non-text
  contrast floor), and any letters keep 4.5:1.
- **Letters:** optional, from the name the person types, drawn by the system font at runtime. No font file is shipped.
  I believe that is ordinary use of the system font, but since the picture becomes an icon it goes with the SF Symbols
  licence on the person-read list.

## 3. PyWidget's own alternate app icons

**What it needs** (all [Apple] unless marked):

- One icon set per alternate icon, named in the build setting **Alternate App Icon Sets**
  (`ASSETCATALOG_COMPILER_ALTERNATE_APPICON_NAMES`). Xcode writes `CFBundleIcons` / `CFBundleAlternateIcons` into
  Info.plist from it: "Don't edit or remove these keys manually from the Info.plist file" [Apple, *Configuring your app
  to use alternate app icons*, saved 6:10 PM ET]. In our project that is one line under the app target in
  `pywidget/ios/project.yml`, next to `ASSETCATALOG_COMPILER_APPICON_NAME: AppIcon` [repo].
- Apple's sample now makes each icon with Icon Composer. Ours today is an asset-catalog set of three 1024 px PNGs
  (light, dark, tinted) made by `ios/scripts/app_icon.py` from `pywidget/docs/design/icon/draw_icons.py` [repo]. A
  plain set has worked as an alternate since Xcode 13 [recalled]. But an `.appiconset` takes only the Any, Dark and
  Tinted looks; the **clear** look comes from an Icon Composer `.icon` file [recalled, Idris fairly sure]. So B7 and B8
  plan for `.icon` files, and a plain set is only the Simulator fallback.
- "Alternate app icons in iOS and iPadOS require their own dark, clear, and tinted variants. As with your default app
  icon, all alternate and variant icons are subject to app review" [Apple, HIG *App icons*, saved 11-18]. Our primary
  set has no **clear** variant [repo], which the 1.0 icon proposal should cover anyway.
- In code: check `supportsAlternateIcons`, then `setAlternateIconName(name)` (nil for the primary). Both are iOS 10.3+
  and "Extensions may not have alternate icons" [SDK, UIApplication.h]. So the widget extension can't change the icon.
  It works only from the app. "The system automatically displays an alert notifying people of the change" [Apple,
  sample page]. The alert stays: no trick hides it (2.5.1). The call fails, with an error and no change, unless the
  app is active [recalled]. A Settings row is always active, but B7 still shows the error if one comes. For the same
  reason I don't propose a Shortcuts action for it.
- **Ship only approved sets.** The build setting "Include All App Icon Assets"
  (`ASSETCATALOG_COMPILER_INCLUDE_ALL_APPICON_ASSETS`) would ship every set in the catalog, a DRAFT one included
  [recalled]. B7's test keeps it off, and the names list is the only source.

**How a person picks one:** a Settings row, **App Icon**, listing the sets, with a check on the current one read from
`alternateIconName` (nil is today's icon) (frame 03). The row shows only when `supportsAlternateIcons` is true and the
list holds more than today's icon.

**What it shouldn't be:** an icon that looks like another app. "Avoid creating one someone might mistake for another
app" [Apple, HIG]. Also 2.3.8: "Remember to ensure your metadata, including app name and icons (small, large, Apple
Watch app, alternate icons, etc.), are similar to avoid creating confusion." And 4.1(c): "You cannot use another
developer's icon, brand, or product name in your app's icon or name, without approval from the developer." [Apple,
Guidelines]

**Creative identity.** Every alternate icon is new creative work, and the Investors approve it (Commandment gate 2,
`creative/approved.md`: the Indent icon is the working copy, "likely to change before 1.0"). So I draw none. Frame 03
shows hatched boxes marked DRAFT. The natural time to propose alternates is with the 1.0 icon, maybe one for each
screen theme (T-8699), so they can be judged together.



## 4. Never another company's logo or icon (Commandment 6)

- **No real icons.** iOS gives no app the installed apps' icons (designer point 3), and we wouldn't use them if it did.
- **No logos, no look-alikes, no brand presets.** No "WhatsApp green" bubble, no camera that copies a camera app's
  mark. The shapes are generic (a speech bubble, an envelope, a note), drawn by us.
- **Typed names only.** The person types the name. PyWidget ships no list of other apps' names for this feature.
  The launcher's curated list is a separate, held feature (app-launcher.md s3).
- **No other company's marks in store pictures.** Screenshots and previews show the designer with generic names
  (Chat, Mail), never a real app's name or icon (2.3.9: "You are responsible for securing the rights to use all
  materials in your app icons, screenshots, and previews"; 5.2.1).
- **The person's own Home Screen is theirs.** What they name a shortcut for their own phone is their business. We
  give them nothing branded to work with.

## 5. App Review and privacy, option by option

Guideline quotes are from the saved guidelines (`app-store_review_guidelines-7d7ba114.html`, refreshed 2026-11-12).


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 5. App Review and privacy, option by option, scrolls sideways" style="--tw:1280px" markdown="1">

| Option | Guidelines that apply | Risk | Privacy |
|---|---|---|---|
| Shortcut tile with Try it (opens `shortcuts://run-shortcut`) | 2.5.1, public APIs only (`openURL` is public; no private `App-Prefs:` links, which `LauncherTarget.check` already refuses). 2.5.11, SiriKit and Shortcuts: we add no intent. 4.2.3(i), "should work on its own": the designer works without Shortcuts | Low | The typed name stays on the phone and goes only to the Shortcuts app in the link. With the AI, the layout (typed names included) already goes to Anthropic on Send with the person's own key (home-screen-designer.md, Privacy) |
| Icon pictures for Add to Home Screen | 2.5.8: "Apps that create alternate desktop/home screen environments will be rejected." It holds because PyWidget only draws a picture; the person makes each shortcut and sets each icon in Shortcuts, on the real Home Screen. The review notes say so when it ships (`review-notes-draft.md`, as the designer already plans). 4.2 minimum functionality: it's part of a designer, not a whole app. Our own caution, not a guideline's words: many apps on the store make Home Screen icons, so the store text leads with the designer, not icons. 2.3.1: the store text says "make icon pictures you set with Shortcuts", never "change any app's icon". 5.2.1: no third-party marks (section 4). 2.5.1: no private APIs. 5.5: no configuration profiles | Low, with 2.5.8 answered in the review notes | Drawn on the phone; nothing is sent. Files needs no permission. Photos is add-only, as today, with a wider purpose string (B4). The privacy policy draft and App Privacy answers gain nothing: no data collected |
| PyWidget's alternate icons | 2.3.8 (alternate icons similar to the app, no confusion), 2.3.9 (rights to the icon), 4.1(c) (no other developer's icon or brand), HIG (not like another app), each icon reviewed | Low, if the icons are ours and look like PyWidget | None |
| A direct widget-to-other-app link (not proposed) | 2.5.1 "intended purpose": Apple documents widget links into your own app only | Medium, and a security rule change (L12 P5) | A script could send taps anywhere, unless slots hold the links (tap-path.md) |

</div>


## Build steps

All are held until the Investors approve the plan on #503. Sizes: S is up to half a day, M about a day. Tests are
written first and seen red.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Build steps, scrolls sideways" data-n="1" style="--tw:1454px" markdown="1">

| # | Step | Owner | Files | Tests | Size |
|---|---|---|---|---|---|
| B1 | [design] Draw the Shortcut tile and the Icon sheet into the designer's redraw (from frames 01 and 02, with T-8652's Add and selection) | Maren | `pywidget/docs/design/home-screen-designer/draw.py`, its SVGs | its `--check` | S, folded into T-8652 |
| B2 | [build] Shortcut tile: the name field and **Try it**, opening the checked run link from the app | Idris | `App/Layouts/LayoutEditorView.swift`, `LayoutPlacement.swift`; reuse `Shared/LauncherSlots.swift` (`LauncherTarget.shortcutLink`, `check`) | Try it builds `LauncherTarget.shortcutLink` and opens it only when `LauncherTarget.check` passes; a refused name (empty, over 40 characters, hidden characters) opens nothing and says why; the name field stops at 40 for the Shortcut kind and an older, longer name is still read; `openURL` reporting false (no Shortcuts app) says so | S |
| B3 | [build] The icon design in the layout file and the picture: an optional `icon` on a tile (shape, ground, colour, letters), read as strictly as the rest, and raising the file's version (the layout file's version rule, [`ops/plans/gallery-and-designer-build.md`](../company/gallery-and-designer-build.html), Cross-cutting points); `LayoutIconPicture` draws a 1024 PNG | Idris with Maren | `App/Layouts/HomeScreenLayout.swift`, `HomeScreenLayoutReader.swift`, new `App/Layouts/LayoutIconPicture.swift` (not "AppIcon", which is PyWidget's own), the shapes as code | Reader: the new key at the raised version, a bad value of each kind, an old file still read, a file without an icon written at the version before, an `icon` object within the reader's `maxDepth` of 8. Picture: 1024 x 1024, RGB with no alpha, no text or EXIF chunk (reuse T-7492's chunk reader), the same bytes twice, each shape inside its box, contrast floors on every band of a waves ground. The shapes compared once, side by side, with SF Symbols (2e) | M+, 1.5 to 2 days |
| B4 | [build] **Save to Files** and **Save to Photos** from the Icon sheet | Idris | `App/Layouts/` (the sheet), `ios/project.yml` (the `NSPhotoLibraryAddUsageDescription` words, DRAFT) | unit tests: the exported document's bytes and file name; a refused Photos permission says so and leaves Files working. A UI test goes only as far as the system exporter's sheet appearing, since the exporter runs out of process | S |
| B5 | [build] Steps: one step for each Shortcut tile and each designed icon, with the recipe, **Open Shortcuts** and **I added it** | Idris | `App/Layouts/LayoutSteps.swift`, `LayoutStepWords.swift`, `LayoutStepsView.swift` | `HomeScreenStepsTests`: the steps appear, order, tick, an icon removed drops its step; the "Good to know" lines are present | M |
| B6 | [check] Phone check on TestFlight (Investors, by the list the company writes on #503): the run link from Try it; Add to Home Screen with Choose File on iOS 27 (names, banner, dark, tinted and clear looks, badge, Spotlight, long press, removing it, large icons); `shortcuts://create-shortcut` | Wrenna writes it; an Investor runs it | `documents/app/` check list | each line answered; the app's words change to match before release | S |
| B7 | [build, after an approved alternate icon] The App Icon row, `alternateIconName` for its check, and `setAlternateIconName` with its error shown; no alternate ships until one is approved | Idris | `ios/project.yml` (`ASSETCATALOG_COMPILER_ALTERNATE_APPICON_NAMES`; how XcodeGen adds `.icon` files to the target), `App/Pages/SettingsPage.swift`, the approved `.icon` files (`ios/scripts/app_icon.py` and `docs/design/icon/draw_icons.py` only for a plain-set fallback) | the Swift list of icon names matches the build setting and the icons in the target; `ASSETCATALOG_COMPILER_INCLUDE_ALL_APPICON_ASSETS` is off; the row is hidden with no alternates; a build check that Info.plist has `CFBundleAlternateIcons` | M |
| B8 | [design, creative] Alternate icon options as Icon Composer files with dark, clear and tinted looks, for approval with the 1.0 icon | Maren | `pywidget/docs/design/icon/` | its own check; the Investors' "approve" | M |

</div>


B1 to B6 are about four and a half to five days (B3 is the long one), beside the designer's other lines. B7 and B8 wait for the Investors.

## The frames

`designer-shortcuts-icons/draw.py` writes the three SVGs beside it: geometry and text only, no SF Symbol glyphs and no
outside asset. `python3 -I draw.py --check` holds every text run to 4.5:1 (3:1 for large text) on every ground it is
drawn on, and passed at this commit (308 runs, 0 problems). The colours, measured grid and red waves come from
`pywidget/docs/design/home_screen_designer_svg.py`. The red waves are widget content from Evan's example, a DRAFT for
the Investors' look.

**B1 has drawn these into the designer's redraw** (T-8652, 12-13 evening): frames 18 and 19 of
`pywidget/docs/design/home-screen-designer/`. They use the redraw's Add (an app box, then Choose app with the Shortcut
kind and Try it) and its selection (a ring and a touch and hold menu, not the button row in frame 01 here). The red
waves and the icon-picture shapes are approved for now (creative item 11, #524 c7685071727); PyWidget's own alternate
icons stay a DRAFT.

## What needs the Investors' approve

1. **The plan as a whole** on #503, with the rest of the Gallery and designer plan (an Investor's ruling of 6:01 PM ET).
2. **Any alternate icon of PyWidget's own** (gate 2, creative identity), with its dark, clear and tinted versions.
   The mechanism (B7) waits for at least one.
3. **The shapes in designed icons**, which people will see on their Home Screens. They are part of the designer's
   drawings (B1), so they go with T-8652's redraw.

Nothing here spends money or needs an account. An iCloud link to a ready-made shortcut would need a company Apple ID;
I don't propose one.

## What I could not check

- **Every Shortcuts screen name** (Open App, Add to Home Screen, Choose File) and whether iOS 27 shows a banner when a
  Home Screen shortcut opens. They are in Apple's Shortcuts User Guide on support.apple.com, which terms_guard refuses.
  B6 settles them on a phone, or an Investor can read the guide in a browser.
- **`shortcuts://run-shortcut` and `create-shortcut` on iOS 27.** The source is Wikipedia, citing Apple's guide. Not
  seen on a device yet.
- **How a picked icon looks** in the dark, tinted and clear Home Screen styles. iOS 18's own words on this are a
  person-read.
- **Whether `OpenURLIntent` opens another app's link from a widget.** Not documented; the only evidence is secondhand
  forum snippets (app-launcher.md s1). Not needed for this plan.
- **Whether `setAlternateIconName` works from a background App Intent.** Recalled as no; not needed.
- **Whether an `.appiconset` can carry a clear look, and the alternate-icon foreground rule.** Apple's current sample
  uses Icon Composer, and both facts are [recalled]. Pages worth one fetch each when B7 starts: Xcode's *Configuring
  your app icon*, *Creating your app icon using Icon Composer*, the build settings reference (Include All App Icon
  Assets) and `supportsAlternateIcons`.
- **The SF Symbols licence itself**, and whether drawing text with the system font into an icon picture is ordinary
  use. Only the HIG's summary was read. Person-read, or one fetch of the licence page if it is on developer.apple.com.
- **Long press, removal, large icons and a deleted Shortcuts app** (2d): recalled, on the B6 phone check.
- **No Simulator or device run** was made for this research: it is a plan, and nothing was built.
{% endraw %}

</div>
