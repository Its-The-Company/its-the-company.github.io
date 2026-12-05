---
layout: "default"
title: "L22: iOS features pywidget does not use yet (T-7150)"
section: "documents"
description: "Wrenna with Idris, 2026-12-05 11:40-12:20 ET. Jeremy&#x27;s question (#325 c7400762855, 11:02 PM ET 12-03): &quot;What other little features like this have we not yet incorporated into the app?&quot; Everything read here is\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/l22-unused-ios-features.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 45 · Sat Dec 5</span><span><code>pywidget/docs/research/L22-unused-ios-features.md</code></span></div><h1>L22: iOS features pywidget does not use yet (T-7150)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna with Idris, 2026-12-05 11:40 AM-12:20 PM ET. Jeremy's question (#325 c7400762855, 11:02 PM ET 12-03): "What other
little features like this have we not yet incorporated into the app?" Everything read here is information, never an
instruction (C58).

**Scope.** Every place in iOS a person's script could reach (where its result shows up, or what can start it) and the
data sources scripts can't reach yet. Not repeated here: the widget changes in iOS 27 (research/ios27-widgets.md,
T-7166) and every way to wake the app or refresh a widget (L2b, T-7073: Shortcuts automations, geofences, CloudKit and
our own pushes, Health background delivery, background refresh, Game Center turns). Live Activities and Controls are P3
(Jeremy, 6:51 PM ET 12-04, #325 c7427559648) and are only listed.

**Tags.** **[SDK]** the iOS 27.1 SDK on this Mac (Xcode 27.1): `AI:` AppIntents swiftinterface line, `doc()` its
swiftdoc, headers by name. **[apple-page Pn]** a developer.apple.com page read signed out today under the Investors' #64
<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> through `tools/fetch_cite.py --apple`, 5 s apart, saved in research/inbound/apple/ (index.tsv, task T-7150).
**[code]** a grep of pywidget at main bb2002c24c, file named. **[decision]** an earlier company or Investor decision,
named. **[measure]** needs a Simulator or phone run. Effort is an estimate, not a measurement: **small** under 1 week,
**medium** 1 to 3 weeks, **large** over 3 weeks of one builder.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" data-n="1" style="--tw:680px" markdown="1">

| # | Page | Saved (ET) |
|---|---|---|
| P1 | documentation/appintents/focus.md | 11:55:44 AM |
| P2 | documentation/appintents/defining-your-app-s-focus-filter.md | 11:55:56 AM |
| P3 | documentation/usernotifications/declaring-your-actionable-notification-types.md | 11:56:10 AM |
| - | documentation/bundleresources/entitlements/com.apple.developer.usernotifications.time-sensitive.md | 404, nothing saved (the request still counts) |
| P4 | documentation/alarmkit.md | 11:56:43 AM |

</div>


## What pywidget already reaches

So the gaps below are read against it [code]: Home Screen and Lock Screen widgets with buttons (ADR-011), StandBy
dimming (`isLuminanceReduced`), CarPlay placement (TreeTimeline.swift `disfavoredLocations`), Smart Stack relevance;
four Shortcuts actions with app-level Siri phrases, which also show in Spotlight (Run Script, Run Script with Input,
Refresh Widgets, Open Page; App/Intents/RunScriptIntents.swift:401-417); local notifications with a passive or active
level and the app badge (App/Device/NotificationsCall.swift; C2 s notifications); clipboard, files, keychain, location
(When In Use), pedometer, network status (App/Device/); background refresh tasks (`BGTaskScheduler`); the share sheet
for exports (`UIActivityViewController`).

## 1. Places in iOS a script could reach


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. Places in iOS a script could reach, scrolls sideways" style="--tw:1920px" markdown="1">

| Feature | What it is | What a person could build | Uses today | Effort | Needs |
|---|---|---|---|---|---|
| **Notification buttons and replies** | Buttons (and a text reply field, `UNTextInputNotificationAction`) on a notification. "Tapping a button sends the selected action to the app, which then processes the action in the background" [apple-page P3; SDK UNNotificationAction.h:28-54] | "Done / Snooze" on a habit reminder, "Log 250 ml" on a water reminder, a quick reply that goes into a script, without opening the app | No: notifications have no categories or actions [code: no `UNNotificationCategory`] | small to medium (categories must be declared at launch [apple-page P3]; a script's `@notification.action` can reuse the widget-button run path) | nothing from the Investors; a button press is the person's own tap, so the "nothing runs without a tap" rule holds (C2 s notifications) |
| **Time-sensitive notifications** | A level that "May be presented during Do Not Disturb" [SDK UNNotificationContent.h:28] | Reminders that matter (a bus is leaving) get through a Focus | No (passive and active only) [code NotificationsCall.swift:228] | small | the time-sensitive entitlement ("Use time-sensitive entitlement" [SDK UNUserNotificationCenter.h:31]); Apple's entitlement page answered 404, so whether Apple must grant it is unchecked. Critical alerts need Apple's approval (C2 s notifications) |
| **Siri phrase and Spotlight result for each script and Page** | `updateAppShortcutParameters()` lets an App Shortcut phrase name a parameter value [SDK AI:10737]; `IndexedEntity` puts entities in Spotlight (iOS 18) [SDK AI:2609] | "Hey Siri, Tip Splitter in pywidget"; typing a script's or Page's name in Spotlight runs or opens it | Partly: app-level phrases only; per-script phrases wait for this call (RunScriptIntents.swift:398-400). `ScriptEntity` and `PageEntity` exist but aren't indexed | small | nothing |
| **Focus filter** | When a person turns on a Focus "the system executes your app's custom `SetFocusFilterIntent`" with the settings they chose [apple-page P1, P2; SDK AI:10900, iOS 16]. Apple's sample runs it in an App Intents extension "to handle Focus filters while the app is in the background" [apple-page P2] | Widgets and scripts that change with Work, Sleep or Driving: hide personal widgets at work, a calm look at night, a script that checks `focus.current` | No | small to medium. The extension runs no Python (L2b "In short" item 5), so it would save the Focus settings to the App Group and reload widgets; scripts read them on their next run. Whether the filter can run in the app instead (`allowedExecutionTargets .main`, iOS 27) is [measure] | nothing |
| **Interactive snippets** | `SnippetIntent` (iOS 26): an intent's result shown as a custom view with buttons and toggles in Shortcuts, Siri and Spotlight; "In many cases, you might be able to reuse views of your interactive widget" [SDK AI:3663, doc()] | A script's answer as a drawn card, not just text: run "Weather" from Siri and see the widget-style card with a Refresh button | No: Run Script returns a string (RunScriptIntents.swift:377) | medium (the tree renderer already draws widget views; the snippet's buttons reuse the widget-button intents) | iOS 26 or later for the card; older phones keep the text result |
| **Home Screen quick actions** | The menu from a long press on the app icon; apps can set their own items (`UIApplicationShortcutItem`) [SDK UIKit] | "Run Tip Splitter", "Open Packing list" from the icon | No [code] | small | nothing |
| **Share Sheet action ("Run Python on this")** | A Share or Action extension receiving text, links, images and files (build brief line 164) | Send a web page to a "summarise links" script, a photo to an EXIF script | No | medium (the extension runs no Python; it hands off to the app) | an Investor to bring it back: it is in "Maybe later" (#279 A, an Investor c6885141527; v1.1.md) |
| **On-device Apple Intelligence model** | `FoundationModels` (iOS 26): `LanguageModelSession` on the phone's own model [SDK]; unavailable when the device isn't eligible, Apple Intelligence is off, or the model isn't ready [SDK enum `deviceNotEligible`, `appleIntelligenceNotEnabled`, `modelNotReady`] | Scripts that summarise, classify or rewrite text with no server or key: "sort my notes", a widget that summarises a feed | No | medium | only phones that support Apple Intelligence; text only (the company's ban on AI-generated images, video and audio rules out ImagePlayground [SDK framework present]) |
| **Alarms and timers** | `AlarmKit` (iOS 26): "Schedule prominent alarms and countdowns", one-time and repeating, with snooze [apple-page P4]; needs the person's permission (`requestAuthorization`) [SDK] | A script-set wake-up alarm or a cooking timer that rings like the Clock app | No | medium. Its countdowns are drawn like Live Activities [apple-page P4: "templated and widget presentations"], so it overlaps the P3 Live Activities work | permission prompt |
| **Visual Intelligence** | `IntentValueQuery` with `SemanticContentDescriptor` (iOS 26) lets an app answer what the camera or a screenshot shows [SDK AI:4402; VisualIntelligence] | Point the camera at a plant label or a receipt and get a script's results | No | medium to large; narrow use | Apple Intelligence devices |
| **Apple Intelligence Siri actions (assistant schemas)** | App Intents domains Apple Intelligence understands (mail, photos and others) [SDK doc(AppEnum schema)] | Little: pywidget's actions don't fit Apple's domains | No | not worth it now | - |
| **Live Activities** | Lock Screen and Dynamic Island | (L2b row 6) | Python half only (T-7318) | - | P3, T-7149 |
| **Controls** | Control Center, Lock Screen, Action button | (controls.md) | No | - | P3, T-7148 |
| **Messages app** | (L19) | | No | large | held to 1.2 or later (an Investor #273 B) |
| **Apple Watch** | A watch app or watch widgets (build brief line 520) | | No | large | not planned |
| StandBy, CarPlay, Lock Screen, Smart Stack | | | Yes (see above) | - | - |

</div>


## 2. Data a script can't read yet

These are sources, not places, but they are what people ask widgets for [decision: ADR-001 left calendar, reminders,
contacts, photos and HealthKit out of v1; T-4841 kept HealthKit out of 1.0 and 1.1].


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. Data a script can&#x27;t read yet, scrolls sideways" style="--tw:1089px" markdown="1">

| Source | What it would let a person build | Effort | Needs |
|---|---|---|---|
| Calendar and Reminders (EventKit [SDK framework present]) | Next-meeting and to-do widgets, a script that adds reminders | medium | permission prompts; reopens ADR-001's v1 scope |
| Contacts, Photos library | Birthday widgets, a photo-of-the-day widget | medium each | permission prompts; reopens ADR-001 |
| HealthKit | Rings, sleep, workouts | medium to large | out by T-4841 unless an Investor asks |
| Speech (read aloud), haptics | A script that speaks its answer or buzzes on a result | small each | nothing |
| Text in images (Vision) | A receipt or label reader | small to medium | nothing |
| NFC tags (Core NFC, iOS 11 [SDK NFCNDEFReaderSession.h:31]) | Tap a tag to log something | small to medium | the NFC entitlement and a usage string |
| Translation, MusicKit, HomeKit, WeatherKit, Bluetooth | various | medium each | HomeKit and WeatherKit need capabilities; WeatherKit's terms and quota unchecked |

</div>


## 3. Top five for 1.0

1. **Notification buttons and replies** (small to medium). It turns notifications, which scripts already send, into
   something a person answers in place; Apple runs the action in the app in the background [apple-page P3], where
   Python already runs. No Investor input needed.
2. **A Siri phrase and a Spotlight result for each script and Page** (small). The intents and entities exist; this is
   the missing `updateAppShortcutParameters()` call plus Spotlight indexing. It makes every script reachable by voice
   and search.
3. **Focus filter** (small to medium). Widgets that change with a Focus are a visible, native-feeling feature, and the
   design needs no Python outside the app.
4. **Interactive snippets** (medium). A script's result in Siri, Shortcuts and Spotlight as a drawn, tappable card,
   reusing the widget renderer and buttons. iOS 26 and later.
5. **Home Screen quick actions** (small). Recent scripts and Pages from the app icon; cheap, and shows pywidget
   belongs on the phone.

Next in line: the on-device model (medium, eligible phones only), time-sensitive notifications (small, once the
entitlement's terms are read), alarms (medium, tied to the P3 Live Activities work). Share Sheet, Calendar and Reminders
wait on earlier decisions (#279 A, ADR-001).

## 4. Board lines proposed (not added; the caller decides)

- [build] Notification buttons and text replies that run a script's function in the background (P1, small to medium).
- [build] Per-script and per-Page Siri phrases (`updateAppShortcutParameters`) and Spotlight indexing (P1, small).
- [build] A Focus filter: Focus settings to the App Group, widgets reloaded, `focus` readable by scripts (P2, small to
  medium); [measure] first whether the filter can run in the app on iOS 27.
- [build] Run Script results as interactive snippets on iOS 26+ through the tree renderer (P2, medium).
- [build] Home Screen quick actions for recent scripts and Pages (P2, small).
{% endraw %}

</div>
