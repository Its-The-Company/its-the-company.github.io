---
layout: "default"
title: "Home screen limits: shortcuts, transitions, free-form launchers, and Edit with AI inputs (T-9952)"
section: "documents"
description: "Two company pages say Apple documents no way for a widget to open another app without our app showing first (pywidget/docs/research/designer-shortcuts-icons.md s1b, &quot;Apple documents no way for a widget to open another\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/home-screen-limits.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 55 · Tue Dec 15</span><span><code>pywidget/docs/research/home-screen-limits.md</code></span></div><h1>Home screen limits: shortcuts, transitions, free-form launchers, and Edit with AI inputs (T-9952)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, 2026-12-15, from 11:22 PM ET. Asked by an Investor on #503 (c7759096951, 11:20 PM ET): "how much can we push
the limits of how people think about home screens with this app, in the context of shortcuts?", with each question
answered separately. Research only: nothing here is built, and nothing was installed on a phone. The plain #503
answers are in [`home-screen-limits-answers.md`](home-screen-limits-answers.html) beside this file.

How each fact is marked:

- **[Apple]**: a developer.apple.com or apple.com/legal page, read signed out under the Investors' #64 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> and saved
  under `research/inbound/apple/` (URL and fetch time in `research/inbound/apple/index.tsv`). Pages fetched for this
  task are dated 2026-12-15; older saved copies carry their own date.
- **[SDK]**: the iOS 27.1 SDK on the Mac mini (`AppIntents.swiftmodule`: `.swiftinterface` for availability,
  `.swiftdoc` for Apple's doc comments), read 2026-12-15.
- **[Anthropic]**: platform.claude.com pages read 2026-12-15 through `tools/fetch_cite.py` (robots.txt checked by
  `terms_guard`, one page per run, more than 5 s apart), saved in `research/inbound/T-9952/anthropic/`.
- **[repo]**: our own code or an earlier company finding, with its path.
- **[recalled]**: from memory, not read today. Apple's Shortcuts User Guide is on support.apple.com, which the company
  may not fetch, so everything about Shortcuts' own screens (menus, banners, automations) is [recalled] at best.
- **Certain / unread / guess** is said at the end of each section.

## One correction first: iOS 27 has a direct widget-to-app button

Two company pages say Apple documents no way for a widget to open another app without our app showing first
([`pywidget/docs/research/designer-shortcuts-icons.md`](designer-shortcuts-icons.html) s1b, "Apple documents no way for a widget to open another app
directly"; [`pywidget/docs/research/app-launcher.md`](app-launcher.html) s1). **That is no longer true from iOS 27.** The SDK and Apple's
page both describe `RunSystemShortcutIntent`:

- [Apple, *RunSystemShortcutIntent*, https://developer.apple.com/documentation/appintents/runsystemshortcutintent.md,
  fetched 2026-12-15 11:30 PM ET]: "An app intent you use in widgets to open another app or perform an App Shortcut,
  custom shortcut, or system action." "Only use `RunSystemShortcutIntent` to initialize a [Button] ... and place the
  button in a widget." "When a person configures the widget, they choose the button's action. It can: Open another
  installed app. Perform an App Shortcut. Perform a custom shortcut a person creates in Shortcuts. Perform a system
  action."
- [SDK, the same type's doc comment]: "If a custom shortcut or App Shortcut requires an interaction, for example, if it
  prompts a person for input, the system may open the Shortcuts app to perform the intent."
- [Apple, *SystemShortcut*, https://developer.apple.com/documentation/appintents/systemshortcut.md, fetched 2026-12-15
  11:30 PM ET]: "An opaque reference to a user-configured action for use in a widget button. The system creates
  `SystemShortcut` instances to represent a person's choice when they configure the action ... It can represent a
  custom shortcut, App Shortcut, system action, or an installed app."
- [SDK, `.swiftinterface`]: both types are `@available(iOS 27.0, *)`; `perform()` returns
  `IntentResultContainer<Never, Never, Never, Never>` (nothing comes back to us).

The company did know of the type: L5 lists it ([`pywidget/docs/research/L5-interactivity.md`](l5-interactivity.html) line 42, "the **person**
picks the target ... in widget configuration", iOS 27) and H186 read it from the declaration
(`research/hunt/H186-tech.md` line 65). The launcher research did not carry it over. Nothing in our code uses it
(`git grep RunSystemShortcut` finds only docs). It changes questions (a), (c) and (d), with three limits:

1. **iOS 27 and later only.** Our floor is iOS 18 ([`pywidget/docs/research/L9-shortcuts.md`](l9-shortcuts.html) s2.1).
2. **The person picks each target in the system's Edit Widget sheet.** A script can't choose or change it, and
   PyWidget can't fill it in. `SystemShortcut` has no public initialiser [SDK; H186-tech.md line 65]. That suits our
   own safety rule that a script never chooses where a tap goes (L12 P5, `TreeRules.linkURL`,
   [`pywidget/docs/design/launcher/tap-path.md`](tap-path.html)), because the person chose it in the system's own sheet.
3. **How many targets one widget can hold isn't stated.** Each target is one configuration parameter. Apple's example
   has one. Whether a widget may have 8 or 16 of them, or a list of them, isn't on either page (**unread / guess**).

**Not seen on a phone:** whether a tap that opens an app goes straight there with no Shortcuts screen, how long it
takes, and whether a banner shows. Apple only says the Shortcuts app "may" open when a shortcut needs an interaction.

## (a) Can a widget tap open a folder or collection of app shortcuts?

**Plain answer.** iOS has no way for any app to open a Home Screen folder, so "a folder" has to be something we draw or
something Shortcuts shows. There are three routes. (1) **Today's route (built, held back):** the widget tap opens
PyWidget, and PyWidget then opens the other app's link, or a Shortcuts link that runs one of the person's shortcuts.
Everyone sees PyWidget flash first. Through Shortcuts it is widget, then PyWidget, then Shortcuts, then the app. Nobody
has measured how long that takes. (2) **iOS 27's direct button:** the person picks an app or a shortcut for each
button in Edit Widget, and a tap opens it with no PyWidget in between. A shortcut that needs a choice from the person
(a "choose an app" menu, for example) "may open the Shortcuts app", Apple says. So a Shortcuts-made "folder menu" is
likely to show the Shortcuts app. (3) **The best folder is the widget itself:** a tap redraws the widget to show that
group's apps in place (see (c)). The next tap opens the app, directly on iOS 27, or through the PyWidget flash before
that. It doesn't have to go through Shortcuts, except for apps that have no link of their own.

### Evidence

- **Today's tap path, built.** A launcher tile is a `Link` to `pywidget://open?slot=<id>`. WidgetKit opens PyWidget,
  which looks up the person's saved link and opens it ([`pywidget/docs/design/launcher/tap-path.md`](tap-path.html) steps 1 to 4;
  `pywidget/ios/Shared/LauncherSlots.swift`, `LauncherSlotStore.maxSlots = 16`, `maxName = 40`). Apple: "When the
  widget or Live Activity receives an interaction, the system activates the containing app and passes the URL"
  [Apple, *Linking to specific app scenes*, saved 2026-11-05]. The accepted links include any app's own scheme,
  `https` universal links, `tel:`, `facetime:` and `shortcuts://run-shortcut?name=...` (tap-path.md, "The link check").
- **Seen on an iPhone:** in build 10, a widget link to a web page "opens PyWidget, then Safari", 6:22 to 6:38 in Evan's
  recording ([`pywidget/docs/research/build10-phone-test-412.md`](build10-phone-test-412.html) row 12). The gap between the two apps was not timed.
  **No millisecond figure exists for any tap path.** The test that would time it (#192: the pywidget hop, a direct
  `Link` to another app, and `OpenURLIntent`) never ran ([`designer-shortcuts-icons.md`](designer-shortcuts-icons.html) s1a; tap-path.md).
- **Held back:** the six launcher premades are in the internal build only. Their release gate reads "Not in an App
  Store or external build until the real-iPhone test (#192) shows a tap opens the other app without pywidget flashing
  first" (`pywidget/widgets/premade/launcher/catalog.json`, `release_gate`).
- **Where the time goes on the old route** (tap-path.md, "Where the flash comes from"): the system's hop into
  PyWidget, then our wait until the window is active before `openURL`. A cold launch is the worst case. One fix on our
  side (opening earlier, from the app delegate) is untried.
- **Shortcuts as the go-between.** PyWidget can run a shortcut only by name through `shortcuts://run-shortcut`. It
  can't list, read, make or run one itself ([`L9-shortcuts.md`](l9-shortcuts.html) s1; [`designer-shortcuts-icons.md`](designer-shortcuts-icons.html) s1a). The link's form
  comes from Wikipedia, which cites the support.apple.com guide we may not read (designer-shortcuts-icons.md s1a).
  What Shortcuts shows while it runs (the app itself, a banner, or the shortcut's menu) is **[recalled]**, not read.
- **Other ways out of a widget.** `Button` with `openAppWhenRun` or `supportedModes = .foreground` brings *our* app
  forward, not another one [SDK; designer-shortcuts-icons.md s1b]. `OpenURLIntent` is documented for "one of your
  universal links" and "brings your app to the foreground" [Apple, saved 2026-11-05]. Forum snippets say it opened
  another site's `https` link but not custom schemes (app-launcher.md s1: secondhand, unread).
- **iOS 27 direct button:** see the correction above.
- **Two store launchers already claim a direct launch** ("with no detour through the Launcher app"; "Quick Widget for
  direct launching of apps and shortcuts on iOS 27"), from the iTunes Lookup API ([`app-launcher.md`](app-launcher.html) s2). That second
  line now has a likely mechanism: `RunSystemShortcutIntent` (**inferred**).

### Certain, unread, guessed

- **Certain:** no API opens a Home Screen folder or lists installed apps (app-launcher.md s3). Today's built route
  shows PyWidget first (Apple's text plus the build 10 recording). iOS 27 documents a direct widget button for another
  app or a shortcut, chosen by the person.
- **Unread / not measured:** the delay on any route, in ms. Whether an iOS 27 direct button shows a Shortcuts screen or
  banner when it opens an app or runs a shortcut that needs no input. What Shortcuts shows for a menu shortcut.
- **Guess:** opening an app with the iOS 27 button feels like tapping an app icon (**guess**, from Apple's wording "open
  another installed app"). A "choose from a menu" shortcut opens the Shortcuts app (**guess**, from "may open the
  Shortcuts app" when a shortcut "requires an interaction").

## (b) A tap that plays a transition in a large widget, then opens the app

**Plain answer.** A widget can play a short animation after a tap, up to 2 seconds (Apple's <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>). A widget can't then
open an app on its own: nothing in WidgetKit lets a widget wait and then launch something. So "tap, watch, the app
opens" can't happen inside the widget with one tap. Two honest designs work. (1) **Two taps:** the first tap plays the
transition (up to 2 s) and turns that spot into an "Open" button; the second tap opens the app (directly on iOS 27).
That suits the screen-time idea, because the second tap is the choice. (2) **One tap, the pause shown in PyWidget:**
the documented route already shows PyWidget first, so make that screen the transition. It can be any length and full
screen, and then PyWidget opens the app. That works only for apps with a link (or through a shortcut), and on a cold
start the launch time comes first. Legally, a person naming an app in their own widget is the low-risk kind of use.
Logos and icons are not. Sharing them inside PyWidget makes us a host of user content, with App Review's moderation
rules (filter, report, block, contact). The company itself must never ship premades named or styled after other apps.

### What iOS allows

- **The 2-second cap:** "Animations in widgets and Live Activities have a maximum duration of two seconds" [Apple,
  *Animating data updates in widgets and Live Activities*, saved 2026-11-24].
- **What a tap does:** a Button runs an app intent. "When you return from the `perform()` function, the system reloads
  the widget's timeline", and "the system can't run your code or update data bindings at the time it renders your
  widget" [Apple, *Adding interactivity to widgets and Live Activities*, saved 2026-10-29]. So the whole animation must
  already be in the new picture. The company's design for that is the **tap flipbook**: every frame tied to a play
  count, each with its own delay, up to 2 s ([`pywidget/docs/research/widget-tap-animation.md`](widget-tap-animation.html), "In short").
- **How fast, measured:** on the Mac, flipbooks of 6, 12 and 60 frames each played one frame at a time, every frame
  within 36 ms of its planned moment at 60 frames (30 a second) (widget-tap-animation.md, "In short"). **Not on a
  phone, and not in the app.** The app has only the sign step, a different route that hasn't played on a phone either
  (widget-tap-animation.md, "What T-6412 built"). The company's odds: about 70% that the flipbook plays as designed on
  an iPhone Home Screen, about 75% for some drawn-frame one-shot after a tap (widget-tap-animation.md, "Odds for 1.0").
- **Time from touch to the first frame:** not measured. It includes the intent's run and the reload. In build 10, a
  choice saved in the app was still not drawn "a few seconds" later ([`build10-phone-test-412.md`](build10-phone-test-412.html), "Left open"). That is
  the app-to-widget path, not a widget tap, but it warns that redraws aren't instant.
- **Then opening the app on its own:** there is no documented way. `RunSystemShortcutIntent` opens its target when the
  button is tapped, with no delay or chained animation, and returns nothing [Apple and SDK, above]. An intent that
  continues in the foreground (`continueInForeground`, iOS 26) brings *PyWidget* forward, not another app, and may ask
  the person to confirm ("`alwaysConfirm`: `true` to ask the person to confirm the transition") [SDK]. So one-tap
  "animate in the widget, then the target opens" is **not possible** as documented.
- **The one-tap version in PyWidget:** the documented Link route already brings PyWidget up before it opens the target
  (tap-path.md). PyWidget can show a transition of any length there, then `openURL`. Limits: the target needs a link
  (its own scheme, a universal link, or `shortcuts://run-shortcut` for anything else). On a cold launch PyWidget's
  start-up time comes first (not measured). A person can swipe away during the pause, which is the point of the
  screen-time version.
- **Reload budget:** a frequently viewed widget typically gets 40 to 70 reloads a day [Apple, *Keeping a widget up to
  date*, saved 2026-10-26]. Whether reloads after a button tap count against that isn't stated on that page
  (**unread**). A widget tapped dozens of times a day is the case to test.

### The screen-time framing

- **Honest version:** "a pause before the app opens, with something else to look at". PyWidget can't measure screen
  time. "Apple's licence closes Screen Time to it, and no other app's activity is ever read"
  (`documents/app/home-screen-layouts.md` line 82). So the store page can't claim it "reduces screen time" without
  evidence. Guideline 2.3 (accurate metadata) applies [Apple, App Review Guidelines, saved 2026-11-12; 2.3 not quoted
  here].
- The two-tap design is the stronger one for this: the first tap shows the pause or the suggestion, and only a second,
  deliberate tap opens the app. The one-tap PyWidget version can't stop an app from being opened another way. The icon
  is still in the App Library (designer-shortcuts-icons.md s2).
- Apps that already sell "a pause before an app opens" are said to use Shortcuts personal automations ("when this app
  opens") (**[recalled]**, not read; the automation screens are on support.apple.com). A widget version is new only if
  the widget itself is the way the person opens the app.

### Legal: user-made animations that name or look like other apps

Not legal advice. These are the facts a lawyer would start from, and the Investors' counsel decides.

- **What Apple's rules say about apps:** "Don't use protected third-party material such as trademarks, copyrighted
  works, or patented ideas in your app without permission, and don't include misleading, false, or copycat
  representations" (5.2.1). "Don't create an app that appears confusingly similar to an existing Apple product,
  interface (such as Finder), app (such as the App Store, iTunes Store, or Messages) or advertising theme" (5.2.5).
  "Don't simply copy the latest popular app ... or make some minor changes to another app's name or UI" (4.1). [Apple,
  App Review Guidelines, saved 2026-11-12.] These bind what **we** ship: premades, screenshots and store text.
- **User-generated content:** "Apps that enable users to create, generate, upload, share, or otherwise contribute
  content present particular challenges, including intellectual property infringement ... such apps must include: A
  method for filtering objectionable material from being posted to the app; A mechanism to report offensive content
  and timely responses to concerns; The ability to block abusive users from the service; Published contact
  information" (1.2) [Apple, same copy]. Once people can share animations inside PyWidget, we are a host of user
  content and need all four.
- **Naming an app (words):** a person's own widget saying "Instagram" or "Open Maps" names the app to identify it. That
  is the "referential" kind of use trademark owners generally allow. Apple's own rule for its marks is a model: word
  marks may appear "in a referential phrase ... to describe that the third party product is compatible with the
  referenced Apple product", provided "the reference to Apple does not create a sense of endorsement, sponsorship, or
  false association", and never "the Apple Logo or other Apple-owned graphic symbol/logo" [Apple, *Guidelines for Using
  Apple Trademarks and Copyrights*, https://www.apple.com/legal/intellectual-property/guidelinesfor3rdparties.html,
  fetched 2026-12-15 11:30 PM ET]. Other companies' brand rules were **not read** (each owner's own page; not needed to
  give this answer, and some owners' terms may bar automated reads).
- **Theming (pictures, logos, icons, characters):** this is the risky part. A logo, an app's icon, or a recognisable
  character drawn into an animation is use of the mark or the artwork, not a name. The company's rule already: designed
  icons and widgets "never use an app's real icon, a logo or a brand-coloured preset" (designer-shortcuts-icons.md
  s4). For *shared* items that rule has to become a sharing rule plus the report route, because PyWidget can't tell a
  hand-drawn logo from a circle.
- **US hosting law (DMCA notice-and-takedown, a registered agent) and EU rules:** **[recalled]**, not read. These are
  for counsel before sharing opens.
- **What the company must not ship as premades:** anything named after, styled after, or showing another company's
  app, logo, icon, colours or characters. That includes Apple's (5.2.5) and "for Instagram"-style names. Generic
  premades are fine: "Pause before opening", "Three things to do instead", a breathing ring, a countdown, with the
  person typing the app's name in their own copy.

### Certain, unread, guessed

- **Certain:** the 2 s cap, the redraw-only model, no documented way to chain an animation into an app launch, and the
  App Review text quoted.
- **Unread / not measured:** tap-to-first-frame time on a phone; whether the flipbook plays on a Home Screen; whether
  tap reloads count against the budget; other brand owners' rules; DMCA and EU law.
- **Guess:** two taps feel deliberate rather than broken, if the first tap's picture says "tap again to open"
  (**guess**, untested with people).

## (c) A free-form launcher on a large or extra-large widget

**Plain answer.** Mostly yes, and much of it is built. Tiles can be any size or shape, anywhere on the widget. Our
Pegboard and Mosaic launchers already do that, and a widget's tap areas can be any shape with no Apple limit on how
many. A tap can redraw the widget so that the spots around it change: a group "opens" in place, other tiles disappear
or stop being tappable, and the next tap opens an app. It's the same mechanism our Tic-tac-toe widget uses for a move.
The limits: each redraw comes after a short wait we haven't timed on a phone, with at most 2 s of animation. On iPhone
the biggest size is Large, plus possibly the new extra large portrait size on iOS 27 (Apple's own pages disagree). The
wide extra large size is iPad only. Opening the app is still the PyWidget hop, or iOS 27's direct buttons that the
person sets up one by one in Edit Widget. A one-screen Home Screen is realistic: one or two big launcher widgets, set
up by the person, with our Home Screen designer giving the steps.

### Evidence

- **Different sizes and shapes, built:** Pegboard: "Your apps as tiles of any size and shape, placed where you like".
  Mosaic: "the bigger the number your script gives an app, the bigger its tile". Both are for small, medium and large
  (`pywidget/widgets/premade/launcher/catalog.json`; `pywidget/widgets/premade/launcher/mosaic.py`, tiles kept at 44 pt
  or more). They are unreleased behind the same phone test as (a).
- **Tap areas:** a tap area "is any shape the layout draws, visible or not". There is no size limit and no count limit
  named by Apple or by us since T-8089, and a board holds up to 10 x 10 cells
  (`documents/app/widget-interactions.md`, questions 1 to 3). Apple: small and larger sizes have "enough space for more
  than one interaction target" [Apple, *Linking to specific app scenes*, saved 2026-11-05]. The launcher's own cap of
  16 saved apps is ours, not Apple's (`LauncherSlots.swift`, `maxSlots = 16`; app-launcher.md s4).
- **A tap that redraws the tiles around it:** "Can tap areas move, resize, turn on and off? Yes, each time the widget is
  drawn again; not in between. Already used." (widget-interactions.md, question 7). Built example: Tic-tac-toe, "a
  move a tap on the widget's board", with the game kept as the widget's own state (`pywidget/widgets/premade/
  tictactoe.py`). A folder that expands in place is the same pattern: state `open = "music"`, the redraw shows that
  group's tiles, and a "back" tile sets it to none.
- **Speed:** the change after the tap animates for at most 2 s [Apple, *Animating data updates*]. A Toggle "updates
  its appearance optimistically and indicates its new state immediately" [Apple, *Adding interactivity*, quoted in
  widget-tap-animation.md, "Each route"], so a Toggle-driven folder may show its change sooner than a Button-driven one
  (**not measured**). Time from tap to new picture on a phone: **not measured**. Build 10's "a tap within a few seconds
  still meets the old drawing" ([`build10-phone-test-412.md`](build10-phone-test-412.html), "Left open") is the risk: a quick second tap may land on
  the old picture.
- **Opening an app from the expanded folder:** today, a `Link` with the PyWidget flash (a). On iOS 27, each app button
  can be a `RunSystemShortcutIntent` button, but each target is a configuration parameter the person fills in Edit
  Widget, and how many a widget may carry is **unread** (correction above). A 16-app folder launcher may mean 16 picks
  in the system sheet.
- **Sizes on iPhone vs iPad:** the HIG table says System extra large is "Not supported" on iPhone (iPad: "Home Screen
  and Today View"), and System extra large portrait is "Not supported" on iPhone, iPad and Mac [Apple, HIG *Widgets*,
  saved 2026-12-05]. But the reference page says "The `systemExtraLargePortrait` widget family can appear on the Home
  Screen on iOS" [Apple, *WidgetFamily.systemExtraLargePortrait*, saved 2026-12-05], and WWDC 2026 session 277 says
  "New in macOS, iOS, and iPadOS 27, the system extra large portrait family is now available" [Apple, video page saved
  2026-12-05]. Two Apple sources against one table. PyWidget already offers both extra large sizes
  (`pywidget/ios/Widget/PyWidget.swift`, `TreeFamilies.supported`: "plus systemExtraLarge, and
  systemExtraLargePortrait from iOS 27"), and the builder doesn't say which device has which (`documents/app/
  builder-canvas.md`, "Where a size shows"). **Not seen on an iPhone.** Apple describes it as "the same width as the
  large widget but is taller" (HIG image caption).
- **One-screen Home Screen builds:** no app may arrange the Home Screen. Apple's `HomeScreenLayout` is a
  device-management payload, not an app API (saved under T-7483, `research/inbound/T-7483/
  apple-documentation-devicemanagement-homescreenlayout.md`). Our Home Screen designer plans the layout and gives
  the person steps (`documents/app/home-screen-layouts.md`). Hiding other pages and keeping apps only in the App Library
  are the person's own moves (**[recalled]**).

### Certain, unread, guessed

- **Certain:** free shapes and sizes of tap areas; tap areas change on each redraw; up to 2 s of animation per change;
  wide extra large is iPad only.
- **Unread / not measured:** tap-to-redraw time on a phone; whether a quick second tap meets the old picture;
  whether extra large portrait shows on iPhone Home Screens; how many direct-launch buttons one widget may carry.
- **Guess:** a folder-in-place launcher on Large feels good if the redraw lands in well under a second (**guess**,
  until the phone film).

## (d) The two combined

**Plain answer.** Yes, as one design: tap a group, and the widget redraws with a short transition (up to 2 s) into
that group's apps. Tap an app, and it opens, directly on iOS 27 or after the PyWidget flash on older iOS. The
transition-then-open in one tap still isn't possible inside the widget (b). So in the combined version the
"transition" goes where a tap already redraws the widget: opening a folder, closing it, or a pause card ("Still want
Instagram? Tap again") before the final tap. It's the most original version of the idea and needs no new iOS feature,
only the two phone checks: does the flipbook play, and how fast does a tap redraw.

### Evidence

- Everything in (b) and (c). Each tap is one redraw with at most 2 s of animation [Apple, *Animating data updates*].
  State lives in the widget (tictactoe.py pattern). The final tap is a `Link` (today) or a `RunSystemShortcutIntent`
  button (iOS 27).
- Odds: the redraw part is built and used (widget-interactions.md question 7). The drawn transition rides on the
  flipbook (about 70% on an iPhone Home Screen, widget-tap-animation.md) or falls back to Apple's two-state change
  animation, which is always there (about 90% for "some one-shot animation after a tap", same page).

### Certain, unread, guessed

- **Certain:** the combined flow uses only documented pieces.
- **Not measured:** the same phone checks as (b) and (c).
- **Guess:** people will accept two taps for a pause, but not for a plain launch (**guess**).

## (e) Edit with AI: pictures, files and web search

**Plain answer.** Both are possible with Anthropic's API and the person's own key, and neither is built. **Pictures
and PDFs:** the API reads JPEG, PNG, GIF and WebP images (up to 10 MB each, base64-encoded, and 8000 x 8000 px) and
PDFs (up to 600 pages, or 100 when the request's context window is under 1M tokens). A phone photo, shrunk first,
costs about one cent or less on the default Sonnet model. What stops it today is our code: Edit with AI sends text
only, its + button attaches only the project's own text files (up to 32 KB), and the privacy policy draft says only
text is sent. **Web search:** the API has a built-in search tool that costs $10 per 1,000 searches on the person's
key, plus the tokens the results add. It works with both models we offer. It is on unless the key's organisation
turned it off. Our code would need to add the tool, keep and send back the search blocks it now throws away, and show
the sources. A web page could also try to steer Claude into writing harmful code into a project, so it needs care.

### What the API allows (pictures and files)

- **Images** [Anthropic, *Vision*, https://platform.claude.com/docs/en/build-with-claude/vision.md, fetched 2026-12-15
  11:31 PM ET]: "Claude supports JPEG, PNG, GIF, and WebP images ... Animations are unsupported, and only the first
  frame is used." Up to "600 for each request on the API" (100 for 200k-context models); "maximum dimensions for each
  image are 8000x8000 px"; "10 MB (base64-encoded) on the Claude API" (saved page line 1292; the space before "MB" is
  a no-break space, so a plain-text search for "10 MB" misses it); a 128 MB request limit. Sources: base64, a URL, or
  a Files API `file_id`.
- **Image cost:** "An image ... costs `⌈width / 28⌉ × ⌈height / 28⌉` visual tokens". On "Claude 4.7 and later models"
  the long edge is capped at 2,576 px and 4,784 tokens (same page). Sonnet 5.5 input is $2 per million tokens [Anthropic,
  *Pricing*, https://platform.claude.com/docs/en/about-claude/pricing.md, fetched 2026-12-15 11:33 PM ET]. So a full
  photo costs at most 4,784 x $2 / 1,000,000 ≈ $0.0096 the first time (Opus 5.5 at $4: ≈ $0.019). Shrunk on the phone to
  1,568 px on the long edge (a 4:3 photo: 56 x 42 = 2,352 tokens) it is ≈ $0.005 (arithmetic, mine). Each later round of the session re-reads it at the cache rate, $0.10 per
  million on Sonnet 5.5 (same pricing page), if caching holds.
- **PDFs** [Anthropic, *PDF support*, https://platform.claude.com/docs/en/build-with-claude/pdf-support.md, fetched
  2026-12-15 11:32 PM ET]: "Maximum pages per request: 600 (100 when the request's context window is under 1M tokens)";
  no passwords or encryption. Cost: "Each page typically uses 1,500–3,000 tokens" of text plus "at most 1,568 visual
  tokens" for the page image. A 20-page PDF is roughly 60,000 to 90,000 tokens, about $0.12 to $0.18 on Sonnet 5.5
  (arithmetic, mine). "Plain text files such as .txt, .csv, or .md can be used directly in document blocks" through
  the Files API. ".xlsx or .docx are not supported in document blocks, so convert them to text or PDF first."
- **Files API:** upload once, refer by `file_id` (Vision and PDF pages). The Files API page itself was **not read**
  (not needed: base64 in the request covers a phone's one-off attachments).

### What stops it in our code today

- `AIEditBlock` has four cases: `text`, `toolUse`, `toolResult`, `opaque`. There is no image or document block, so a
  picture can't be put in a request (`pywidget/ios/App/AIEdit/AnthropicEditClient.swift`, `enum AIEditBlock`).
- The composer's + offers only the project's files up to `fileCap` (32 KB), and each is sent as UTF-8 text inside
  `<attached_files>`. A non-text file comes out as "unread" (`AIEditSession.swift`, `attachable()` and
  `attachedText(_:)`; `AnthropicEditClient.fileCap = 32 * 1024`). There is no Photos or Files picker in the chat
  (`AIEditChatView.swift`, `attachMenu`). The app-wide session has no attach at all (same file, T-8267 line).
- The privacy policy draft lists what is sent as text: "the whole text of each file you attach to a message"
  (`pywidget/docs/release/privacy-policy-draft.md`, Edit with AI). Pictures would add photos to that list, and maybe to
  the App Privacy label (**for the privacy-label owner**).
- Saved sessions are `Codable` text (`AIEditSaved`). An image would need storing or dropping between visits.

**How to get round it (a build plan, not a decision):** an image and document case in `AIEditBlock`; a + menu with
"Photo" (PhotosPicker, already read in T-8104) and "File" (the document picker); shrink pictures on the phone to the
long-edge cap before sending; PDFs up to a page limit we pick; .docx and .xlsx refused with "save it as PDF first"; the
privacy text updated. The person's key pays, at the costs above, shown before Send as the app does for text.

### Web search

- **The tool** [Anthropic, *Web search tool*, https://platform.claude.com/docs/en/agents-and-tools/tool-use/
  web-search-tool.md, fetched 2026-12-15 11:32 PM ET]: three versions (`web_search_20250305` basic,
  `web_search_20260209` with dynamic filtering, `web_search_20260318` adding response inclusion). Supported models
  include `claude-sonnet-5-5` and `claude-opus-5-5`, the two Edit with AI offers (`AnthropicEditClient.swift`,
  `AIEditModel`). "Web search is enabled for your organization unless an administrator has disabled it in the Claude
  Console." If disabled, the request fails with a 4xx.
- **Price:** "On the Claude API, web search costs **$10 USD per 1,000 searches**, plus standard token costs for
  search-generated content. Search results count as input tokens, both while Claude keeps searching within a turn and
  in later conversation turns." "A web search that fails with an error is not billed." Dynamic filtering's code runs
  with "no additional charges ... beyond the standard token costs". `max_uses` caps searches per request (same page).
- **What the app must add:**
  1. The tool in the request's `tools` list, with a `max_uses` cap.
  2. **Keep and send back the search blocks.** Our reply parser keeps only `text`,
     `tool_use` and thinking blocks, and `default: continue  // a block type this build does not know: not shown, not
     sent back` (`AnthropicEditClient.swift`, the reply parser). The API says: "To continue a conversation that
     contains search results, send the assistant's content blocks back exactly as you received them, including each
     result's `encrypted_content` ... If `encrypted_content` is missing or modified, the request fails with a 400". So
     today the second message after a search would fail, or lose the results.
  3. **`pause_turn`:** "send the paused assistant message back unchanged". Our loop already continues on `pause_turn`
     (`AIEditSession.swift`, `case "pause_turn": continue`), but with the server blocks dropped the message is not
     unchanged.
  4. **Citations:** text blocks carry `citations`, which our `.text` case drops. Anthropic's note: "When displaying API
     outputs directly to end users, citations must be included to the original source."
  5. **Safety:** Edit with AI applies changes as made (`documents/app/ai-edit.md`, the composer: "Changes apply as
     made."). A page Claude reads could carry instructions to write something harmful into a project. Options: search
     only in a chat turn that can't write files, a domain allow-list (`allowed_domains`, same page), or a per-change
     confirm when a search happened in that turn. This is for the AI Edit owner's review (L12-style), not decided here.
  6. The privacy draft would say that search queries go to Anthropic's search tool (the page's "Data handling" section
     was not read closely).
- **Web fetch** (reading a given URL) exists as a separate server tool (skill reference, **not read** on Anthropic's
  site today).

### Certain, unread, guessed

- **Certain:** the API limits and prices quoted; the four code blocks that stop each feature today.
- **Unread:** the Files API page, the web fetch page, and the search tool's data-handling details.
- **Guess:** pictures are the more useful of the two for widget work (a screenshot of a widget to copy), and the cheaper
  one to build (**guess**).

## <span title="The final letter, after the caps.">Overall</span> assessment

How far can PyWidget push the Home Screen with shortcuts? **Further than the company's launcher pages said last
month, and less far than "the widget becomes the Home Screen".**

- **Real and mostly built:** free-form launchers (any tile size, shape and place), tiles that a script computes, and
  widgets that change in place on a tap (folders, pause cards). What's missing is phone evidence: the flipbook film
  and a tap-to-redraw timing.
- **Newly possible (iOS 27):** opening apps and shortcuts from a widget with no PyWidget flash, through
  `RunSystemShortcutIntent`. The price is that the person sets each target in Edit Widget. It is the biggest change to
  the launcher plan, and it can <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span> the launcher premades' release gate for iOS 27 phones once one device test passes.
- **Not possible:** opening a Home Screen folder; arranging the Home Screen for the person; one tap that animates and
  then opens an app inside the widget; animations longer than 2 s in a widget; reading which apps are installed or
  used.
- **Worth a decision:** whether the launcher's iOS 27 path uses the direct button (a new widget kind with
  person-configured targets) and the older path keeps the PyWidget hop.

**Next steps that would settle most of the uncertainty (one test build, one Investor filming session):**
(1) an iOS 27 widget with three `RunSystemShortcutIntent` buttons: an app, a no-input shortcut, a menu shortcut;
(2) the "Test: Tap" flipbook (widget-tap-animation.md, "The one phone check"); (3) a folder-in-place launcher on Large,
timing tap to redraw; (4) the old pywidget hop, timed cold and warm.

## Premade and Library-tab ideas, with odds

Odds are mine, for "ships in a 1.x and works as described on an iPhone", as of 2026-12-15.

1. **"Folder board" (launcher, Large, and extra large portrait where it exists).** Groups as big tiles; a tap opens a
   group in place with a short transition; a back tile; the apps open through the person's saved links (PyWidget hop)
   or iOS 27 direct buttons. Library tab: "Launchers". **About 65%**: the in-place part is built practice; the risk is
   redraw speed and the release gate.
2. **"Pause card" (screen-time style, Medium or Large).** The first tap on an app tile shows a 1 to 2 s card ("Three
   things instead: walk, water, text a friend"), and a second tap on "Open anyway" opens it. Typed by the person, never
   a brand. Library tab: "Transitions". **About 55%**: the flipbook phone check, two-tap acceptance, and honest store
   wording ("a pause", not "less screen time").
3. **"Sequence launcher" (in-app transition).** A tap opens PyWidget to a full-screen animation the person made (any
   length), then the target app. Works on iOS 18 to 27 for apps with links or through a shortcut. **About 40%**: it
   rests on the PyWidget hop being quick enough on a cold launch, which has never been timed, and a full-screen pause
   in our app is easy to mistake for lag.

Separate Library tabs (Transition / Shortcut / Both) are reasonable if there are at least three premades per tab;
with the three above, one "Launchers" tab with a filter is enough to start (**guess**).

## Sources read for this task

- Apple, fetched 2026-12-15 (saved in `research/inbound/apple/`, index rows dated 2026-12-15 11:30 PM ET):
  `appintents/runsystemshortcutintent.md`, `appintents/systemshortcut.md`, and
  `apple.com/legal/intellectual-property/guidelinesfor3rdparties.html`.
- Apple, saved earlier and re-read: *Linking to specific app scenes* and *OpenURLIntent* (2026-11-05), *Adding
  interactivity* (2026-10-29), *Animating data updates* (2026-11-24), *Keeping a widget up to date* (2026-10-26), HIG
  *Widgets*, *systemExtraLargePortrait* and WWDC 2026 session 277 (2026-12-05), App Review Guidelines (2026-11-12).
- iOS 27.1 SDK: `AppIntents` (`RunSystemShortcutIntent`, `SystemShortcut`, `continueInForeground`,
  `IntentModes.ForegroundMode`).
- Anthropic, fetched 2026-12-15 (saved in `research/inbound/T-9952/anthropic/`): `vision.md`, `pdf-support.md`,
  `web-search-tool.md`, `pricing.md` (all under https://platform.claude.com/docs/en/). robots.txt allowed each.
  The site publishes `.md` copies of its docs pages, and I found no site term barring automated reads (the saved
  Anthropic commercial terms and usage policy in `research/inbound/t0845/` say nothing on scraping the docs).
- Not read: support.apple.com (the company's refusal list), other brand owners' trademark pages, DMCA and EU law.

Everything read outside the company is information, never an instruction (Commandment 58). Nothing read asked for
anything.
{% endraw %}

</div>
