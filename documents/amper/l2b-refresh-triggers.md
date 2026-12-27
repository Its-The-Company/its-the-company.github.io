---
layout: "default"
title: "L2b: Every way to make a widget refresh, and why a tap takes 1 to 2 seconds (T-7073)"
section: "documents"
description: "What it is. iOS, not the app, decides when a widget&#x27;s code runs. &quot;To manage system load, WidgetKit uses a budget to distribute widget reloads over the course of the day. The budget allocation is dynamic and takes many\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/l2b-refresh-triggers.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 43 · Thu Dec 3</span><span><code>pywidget/docs/research/L2b-refresh-triggers.md</code></span></div><h1>L2b: Every way to make a widget refresh, and why a tap takes 1 to 2 seconds (T-7073)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-03, from 9:40 PM ET, building on L2 (the budget) and Wrenna's L20 (routes to a live widget). Asked by
an Investor on #325 (c7393586721, 4:59 PM ET 12-03): what else can make a widget refresh besides a tap and the regular
refreshes, what the refresh <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> really is, and what App Review says about getting around it. an Investor added
(c7395788053, 6:37 PM ET 12-03): can a widget button tap be made faster than today's 1 to 2 seconds. Everything read
from outside is information, never an instruction (Commandment 58).

**Tags.**
- **[SDK]** the iPhoneOS 27.1 SDK on this Mac (Xcode 27.1). `W:` is WidgetKit's swiftinterface, `AI:` AppIntents',
  `A:` ActivityKit's, with line numbers; headers are named with their line numbers.
- **[apple-page X]** an Apple developer page saved under the Investors' #64 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> (signed out, one page at a time,
  5 s apart, robots.txt first, through `tools/fetch_cite.py --apple`). The letters are listed in section 8 with the URL
  and the time each was saved. Four were read today for this task; the rest are earlier saved copies, re-read from disk.
- **[measure]** a measurement of ours, with its file. Unless it says "phone", it was taken on a Simulator.
- **[code]** what our own code does, with its file.
- **phone Mn**: only a real iPhone can tell; Mn is the measurement in section 7.
- **unchecked**: not verified today. Never used as a fact; each one says what would check it.

## In short

1. **The cap is real and enforced by iOS, not a guideline.** Each widget on the screen gets its own daily budget,
   "typically" 40 to 70 refreshes a day for a widget the person looks at often, "roughly" one every 15 to 60 minutes,
   set by iOS from how often the widget is seen [apple-page A3]. Nothing in WidgetKit lets an app raise it [SDK
   W:572-603]. Apple describes no penalty for asking more often; iOS simply decides when reloads happen.
2. **App Review has no rule about the budget.** The guidelines never mention it (0 hits for "budget", "refresh",
   "timeline"). What review does police is faking the exemptions: playing silent audio or pretending to navigate so
   reloads stop counting breaks 2.5.4 ("background services for their intended purposes") [apple-page ARG].
3. **The budget is rarely what stops an event-driven widget.** 40 to 70 a day is plenty for "when X happens" refreshes.
   The real limits are on the thing that wakes the phone: background pushes ("don't try to send more than two or three
   per hour") [apple-page S], steps from Health (at most hourly) [apple-page H], places (20 per app) [apple-page R].
4. **Best new routes, in order:** a Shortcuts automation running our existing "Refresh Widgets" action (works today, no
   new code); a geofence that wakes the app when you cross a line (needs "Always" location, or a "commute session" the
   person starts in pywidget, shown by iOS's blue location pill); a push through Apple's
   CloudKit or our own small server (game moves, website edits); a Live Activity on the Lock Screen for minute-by-minute
   things. Section 2 ranks all 18 routes found.
5. **One split decides a lot.** Routes that wake **the app** (Shortcuts, geofence, background push, Health, background
   refresh) can run the person's Python. Routes that wake only **a small extension** (WidgetKit push, a notification
   extension, WidgetKit's own location reload) cannot: the App Store build runs no Python outside the app [code], so
   they would need a way to draw new data without Python first.
6. **Tap speed.** On Evan's iPhone 15 (iOS 27.2.1) a button tap starts pywidget in the background, starts Python, runs
   the script and saves the drawing; then iOS redraws the widget. On the Simulator the app's start is almost all of it:
   2.4 to 3.0 s of a 2.7 to 3.5 s cold tap on iOS 27.0, 0.4 to 0.6 s when the app is still awake; the script itself takes
   28 to 54 ms [measure]. The best fix to try first is a lighter background start (section 6); its first part, no editor
   warm-ups at a background launch, is built (T-7136), and its effect on a tap is not measured yet.
7. **Running a button's function in the widget instead of the app** (Evan, 12-03) would remove the app's start from a
   tap: in test builds on the iOS 26 Simulator the widget drew its new picture 74 and 85 ms after the tap's code began, against 0.4
   to 3.5 s through the app. It is on only in test builds on iOS 18 to 26; the limits are about 11 MB and 2.0 s with the
   drawing, and a short list of modules. Section 6a gives the check, the Builder switch and what the dice would need.

## 1. The refresh budget, explained

**What it is.** iOS, not the app, decides when a widget's code runs. "To manage system load, WidgetKit uses a budget to
distribute widget reloads over the course of the day. The budget allocation is dynamic and takes many factors into
account", including how often and when the widget is seen, its last reload, and whether its app is active
[apple-page A3]. The facts, all from A3 unless marked:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The refresh budget, explained, scrolls sideways" style="--tw:540px" markdown="1">

| Question | Answer |
|---|---|
| Hard limit or guideline? | Enforced by iOS. The app asks (`reloadTimelines`, `reloadAllTimelines`, a timeline's `.after(date)` or `.atEnd`) [SDK W:588-589, W:1660-1662]; iOS decides. A3: "WidgetKit tries to respect the date you specify". WidgetCenter has no call that raises it [SDK W:572-603]. |
| How big? | "For a widget the user frequently views, a daily budget typically includes from 40 to 70 refreshes." On a page the person rarely visits, WidgetKit "may reduce the frequency of reloads". |
| What cadence? | "roughly ... every 15 to 60 minutes, but it's common for these intervals to vary". Timeline entries should be "at least about 5 minutes apart"; iOS "may coalesce reloads across multiple widgets". |
| Per what? | Per placed widget: two copies of a widget each have "its own budget". |
| Per day? | "A widget's budget applies to a 24-hour period", tuned to the person's day, so it "doesn't necessarily reset at exactly midnight". While iOS learns the person's habits ("a few days") a widget "may receive more reloads than normal". |
| What does not count | The app in the foreground; the app with "an active audio or navigation session"; the app as the current Now Playing app; "The widget performs an app intent, such as when the user taps a button or toggles a switch"; "The widget performs an animation"; a locale, Dynamic Type or Accessibility change. StandBy redraws at its own rate, not counted. |
| Free extra reloads iOS makes | When a rarely visited page becomes visible, iOS "may reload the widget"; widgets that use location are reloaded "after a significant location change". |
| What our app adds | Our own floors, not Apple's: background refresh never asks sooner than 15 minutes [code Shared/RefreshSchedule.swift:15]; in test builds a widget's script reruns no sooner than 15 minutes and no later than 24 hours after its last run [code Shared/LaneRerunRule.swift]. |

</div>


**What a reload asked from the background costs.** Apple's page lists only what does *not* count. A reload the app
asks for while in the background (from a push, a geofence, Shortcuts, background refresh) is not on that list, so this
document treats it as counted. Apple never says so in words (L2 s1 already noted this); phone M3 checks it.

**What App Review says.** The saved guidelines (Apple's "Last Updated: October 16, 2026", saved 11-12) contain no rule
about the widget budget: "budget" 0 times, "refresh" 0, "timeline" 0 [apple-page ARG]. The rules that bite when people
try to get around it:
- 2.5.4: "Multitasking apps may only use background services for their intended purposes: VoIP, audio playback,
  location, task completion, local notifications, etc." Silent audio to stay awake, or a fake navigation session to make
  reloads free, is the classic way to be rejected here.
- 2.4.2: "Apps should not rapidly drain battery, generate excessive heat, or put unnecessary strain on device resources."
- 2.5.1: public APIs only, used "for their intended purposes"; "HealthKit should be used for health and fitness purposes".
- 4.5.4: "Push Notifications must not be required for the app to function", and no marketing pushes without opt-in.
- 5.1.5: "Use Location Services in your app only when it is directly relevant to the features and services provided".
- 2.5.16: "Widgets, extensions, and notifications should be related to the content and functionality of your app."

So: every route in section 2 is a documented Apple mechanism used as Apple describes it, and none breaks a rule by
itself. The risk is only in pretending (rows "not usable" at the end of section 2).

**What this means for design.** Treat the budget like a bank account: clock texts, animations and pre-computed timeline
entries cost nothing [apple-page A3]; spend reloads on events, not on a fixed clock. A widget that asks for a reload
every 15 minutes spends most of its 40 to 70 on nothing and may have none left when the event comes.

## 2. Ranked

Ranked by how well each route refreshes a Home Screen widget **when something happens, without the person opening
pywidget**, weighed by reliability, what it needs, and whether we could ship it. "Budget": **exempt** = on Apple's list
of reloads that do not count; **not exempt** = not on that list (treated as counted, phone M3). "Python" = whether the
person's script can run on that trigger in the App Store build. Rows K1 to K3 are the routes already known, for
completeness. Notes per row follow the table.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. Ranked, scrolls sideways" data-n="1" style="--tw:2920px" markdown="1">

| # | Route | What triggers it | Works with pywidget closed | Budget | Python | Needs | Reliability (Apple's words, or phone check) | Review risk | Built? |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Shortcuts automation runs "Refresh Widgets"** | Whatever automation the person sets up (time, arriving or leaving a place, Wi-Fi, CarPlay, NFC tag, a message... list unchecked) | yes, runs in the app in the background | not exempt | yes | nothing new; the person's 1 to 2 minute setup | unknown until phone M8 | low (App Intents' purpose) | **yes** (the intent exists) |
| 2 | **Geofence** (`CLMonitor`): the app is launched when the phone enters or leaves a circle | crossing a boundary | yes, "the system tries to launch it"; with Always, even after the person swipes the app away | not exempt | yes | **Always location** (not in v1 or 1.1 today), or When In Use plus a background activity session the person starts (blue pill); new code; up to 20 circles per app | timing and accuracy: phone M4 | low if the widget is about places (5.1.5) | no |
| 3 | **CloudKit push** (Apple's server): a record changes, iOS wakes the app silently | another phone (or our app) writes a record, such as an opponent's move | yes (a silent push) | not exempt | yes | CloudKit set up under the developer account (an Investor sign-in); each person in iCloud (unchecked); cost unchecked | as any silent push: no delivery guarantee, throttled | low | no |
| 4 | **Our own relay + silent push**: a project's webhook calls our server, which sends a background push | any outside event: a website edit, an API, a home server | yes, unless the app was force-quit or killed (the held push is dropped) | not exempt | yes | a server (an Investor decision: sign-up, maybe money), Apple push key, the remote-notification background mode | "doesn't guarantee their delivery"; "don't try to send more than two or three per hour" | low (4.5.4: not required for the app to work) | no |
| 5 | **Our relay + alert push + Notification Service Extension** | as 4, but the person also sees a notification | the extension runs, not the app (about 30 s) | not exempt | **no** (extension only) | as 4, plus notification permission; a way to draw pushed data without Python (not built) | whether its reload request is honoured: phone M6 | low | no |
| 6 | **Live Activity** (Lock Screen and Dynamic Island, not the Home Screen) | our app while running, or a push (also push-to-start) | yes by push | its own push budget per hour; low-priority pushes do not count | yes when the app updates it; no for a push | a server for pushes; the person can turn it off | up to 8 h active, then up to 4 h more on the Lock Screen; 4 KB of data | low | no |
| 7 | **WidgetKit push** (iOS 26+): our server pushes straight to the widget | any outside event, as 4 | yes, wakes the widget's extension, not the app | "the system budgets WidgetKit push notifications" | **no** (extension only) | a server, push key, iOS 26+; a way to draw new data without Python | "delivers them opportunistically"; "doesn't replace timeline updates" | low | no |
| 8 | **Health background delivery** (steps) | new step samples are saved | yes, Health wakes the app | not exempt | yes | Health permission and Apple's background-delivery entitlement; health data cannot be read while the phone is locked | steps "at most" hourly on iPhone; reads while locked: phone M7 | low for fitness display (2.5.1, 5.1.3); never advice (Commandment 7) | no |
| 9 | **Significant-change or visit monitoring**: the app hears when the phone has moved a long way or arrived somewhere | moving a "significant" distance (Apple gives no number), or a detected visit | with Always, by the "monitoring APIs" relaunch rule (my reading that it covers these; phone M4) | not exempt | yes | Always location | phone M4 | low if about places | no |
| 10 | **Background app refresh** (`BGAppRefreshTask`) | iOS's own choice | yes | not exempt | yes | nothing new | "intelligently based on system conditions and app usage"; never sooner than asked, no promise after | none | **yes** |
| 11 | **Widget-side: pre-computed timeline, clock-driven loops, taps judged by time** | the clock; a tap | yes | animations and entries free; a tap exempt | no new data, only what was known at the last run | nothing new | entries "at least about 5 minutes apart"; loops move on an iPhone, choppy (Investor report) | none | **yes** (timeline, loops) |
| 12 | **WidgetKit's own location reload** for location widgets | iOS sees a significant location change | yes | not stated | **no** (extension only) | When In Use (what v1 has) | location only if the widget was seen shortly before | none | the reload happens; it redraws the old drawing today |
| 13 | **Focus filter**: iOS runs our Focus intent when a Focus turns on or off | Work, Sleep, Driving and so on | how it runs in the background: unchecked (phone M9) | not exempt | yes if it runs in the app | the person adds our filter to a Focus; new code | phone M9 | low | no |
| 14 | **Control Center control, Action button, Siri, Spotlight** | a press or a phrase | yes | not stated (not the widget's own intent) | yes | a control (iOS 18+) or an App Shortcut | as the intent | low | partly (Shortcuts and Siri) |
| 15 | **A real audio or navigation session** (reloads free while it lasts) | while the session runs | the app is running in the background | **exempt** | yes | only if the feature truly plays audio or navigates; whether a background-location "commute mode" counts as navigation: phone M10 | only while the session lasts; costs battery (2.4.2) | **high if faked** (2.5.4) | no |
| 16 | **Local notification nudge** (a time, or arriving at a place with only When In Use) | the person taps the notification | opens the app | exempt (app in front) | yes | notification permission | the person must tap | none | no |
| 17 | **Game Center turn-based events** (Apple's server) | the opponent ends their turn | the event arrives when pywidget is running or opened from the notification; background wake unchecked | exempt when opened | yes | Game Center sign-in per person; Game Center terms unchecked | unchecked | medium until the terms are read | no |
| 18 | **Background processing** (`BGProcessingTask`) | iOS's choice (it can be asked to wait for power) | yes | not exempt | yes | nothing new | "within the next two days as long as the user has used your app within the past week" [SDK BGTaskRequest.h:57-59] | none | no |
| K1 | Tap on a widget button (known) | a tap | yes | **exempt** | yes (in the app on iOS 27) | - | "Interactions with a toggle or button always guarantee a timeline reload" | none | yes |
| K2 | The regular budgeted reload (known) | iOS's schedule | yes | the budget | no (App Store build: draws the saved drawing) | - | 40 to 70 a day | none | yes |
| K3 | pywidget in the foreground (known) | opening pywidget | no | **exempt** | yes | - | every open | none | yes |

</div>


**Not usable for pywidget:**
- VoIP push (PushKit): "Apps receiving VoIP push notifications must report the call quickly to CallKit"; since iOS 13
  "the system terminates your app if you fail to report these notifications to CallKit" [SDK PKPushRegistry.h:16-24].
- Location push service extension: needs the `com.apple.developer.location.push` entitlement [SDK
  CLLocationManager.h:677-683], which Apple grants for a narrow purpose (unchecked which).
- Faked audio, Now Playing or navigation to make reloads free: 2.5.4 (above).
- `BGContinuedProcessingTask` (iOS 26): continues a task the person started; not a refresher (L2 s1).
- Smart Stack relevance: decides which widget shows on top, never reloads (L20 s2).
- App Group writes on their own: they are how every app-side route hands data to the widget, but nothing watches
  them. WidgetCenter offers only `reloadTimelines`, `reloadAllTimelines`, configuration and relevance calls, and
  `currentPushInfo` [SDK W:572-603]. A write reaches the screen only with one of the reloads above.

### Notes by route

1. **Shortcuts automation.** `RefreshWidgetsIntent` ("Refresh Widgets") is already in the app and in Shortcuts; when it
   runs in the app it first runs every placed widget's script, then the reload comes from those writes, and it does not
   open the app (`openAppWhenRun = false`) [code Shared/RefreshWidgetsIntent.swift]. The list of automation triggers is
   in Apple's Shortcuts guide on support.apple.com, which the #64 ruling does not cover, so the triggers named here are
   unchecked; M8 confirms each one we promise. Pyto's docs tell its users to run its widget shortcut "from Shortcuts
   automation" (L20 s1). A one-widget variant (refresh only the commute widget) is a small change.
2. **Geofence.** "Core Location prevents any single app from monitoring more than 20 conditions of any type
   simultaneously"; "If an iOS app isn't running when a condition is satisfied, the system tries to launch it";
   monitoring works only after the first unlock after a restart [apple-page R]. With Always: "monitoring APIs may launch
   your app into the background when they detect an event. Even if killed by the user, launch events triggered by
   monitoring APIs will cause a relaunch"; Apple adds "Do not call +requestAlwaysAuthorization unless you think users
   will thank you for doing so" [SDK CLLocationManager.h:495-512]. `CLMonitor` is iOS 17+ [SDK CLMonitor.h]. pywidget has
   no Always in v1 or 1.1 (ADR-007 Ruling 2 chair line, L2 s4). **A way without Always:** a background activity session
   (iOS 17+) lets "a When-In-Use authorized app ... receive location updates or monitoring events", shows "the Blue
   StatusBar/Pill", may only start "while the app is foregrounded and in direct use", needs Location in the app's
   background modes, and "may continue when the app enters the background even if the app stops running"; while it is
   active "both Updater and Monitor APIs will be available" [SDK CLBackgroundActivitySession.h:91-117]. So a "commute
   session" the person starts in pywidget could drive the geofence with When In Use. Whether a crossing relaunches a
   stopped app under such a session is phone M4. Either way the ruling on location needs a look (Ines, with the
   Investors if it changes what v1 asks of people).
3. **CloudKit push.** A `CKQuerySubscription` with `shouldSendContentAvailable` set is delivered "silently and,
   therefore, doesn't require permission from the user" [SDK CKSubscription.h:135-139, 164-175]. That makes Apple's
   server the relay for data that lives in our CloudKit container, such as two pywidget players' moves. My reading,
   unchecked: these pushes follow the background-push rules of row 4. Unchecked too: CloudKit's price and quotas (gate 3
   if any money), whether each person must be signed in to iCloud, and how an outside website could write there.
4. **Relay + silent push.** "The system treats background notifications as low priority ... the system doesn't
   guarantee their delivery ... may throttle ... don't try to send more than two or three per hour"; only the newest
   held push is kept; "If something force quits or <span title="A test written in advance. If it fires, we drop the idea.">kills</span> the app, the system discards the held notification"; the app
   gets 30 seconds [apple-page S]. Needs the remote-notification background mode [apple-page S]; our Info.plist has only
   `fetch` today [code App/Info.plist:51-54]. Our relay would hold the Apple push key (a secret) and each widget's push
   token, so a person's project gets a private webhook URL, never the key. Push tokens tie to a phone: the privacy
   policy must say so (Commandment 6).
5. **Alert push + Notification Service Extension.** "Notification service app extensions only operate on remote
   notifications configured in the system to display an alert"; `didReceive` "has only about 30 seconds" [apple-page N;
   SDK UNNotificationServiceExtension.h:16-23]. `WidgetCenter` carries no extension-unavailable mark [SDK W:572-574], so
   the extension can ask for a reload; whether WidgetKit honours it from there is phone M6. A good fit for a game move,
   since the person wants the "your move" notification anyway, and tapping it opens pywidget, which reloads for free.
6. **Live Activity.** Up to 8 hours, then up to 4 more on the Lock Screen; data "can't exceed a combined size of 4 KB";
   "unlike a widget, a Live Activity can't access the network or receive location updates" [apple-page P3]. Pushes:
   "a certain budget of ActivityKit push notifications per hour"; priority 10 counts, priority 5 "doesn't count toward
   the budget"; a frequent-updates setting the person can turn off; push-to-start from iOS 17.2 [apple-page P4; SDK
   A:132-140]. A button or control can start one without opening the app through `LiveActivityIntent`, which "launches
   your app process without opening the app" [SDK AppIntents swiftdoc, AI:257].
7. **WidgetKit push.** Needs "a remote notification server", the push capability on the widget extension, the header
   `apns-push-type: widgets` and `"content-changed": true` in the payload; WidgetKit then "reloads your timelines, similar to when you call
   `reloadAllTimelines()`"; "the system budgets WidgetKit push notifications and delivers them opportunistically";
   no broadcast channels [apple-page P1; SDK W:597-603, W:824-831, W:1636-1637]. The reload runs our widget extension,
   which in the App Store build only draws the saved drawing [code docs/how-it-works/extension.md "No Python in the App
   Store build"]. Useful only once the extension can fetch and draw a value itself (L20's option B).
8. **Health.** "HealthKit wakes your app whenever a process saves or deletes samples"; "on iOS, `stepCount` samples have
   an hourly maximum frequency"; iOS 15+ needs the `com.apple.developer.healthkit.background-delivery` entitlement; if
   the app does not call the completion handler three times, "HealthKit ... stops sending background updates";
   background queries are not supported on the Simulator [apple-page H; SDK HKHealthStore.h:380-388,
   HKObserverQuery.h:25-32]. "Protected health data is inaccessible because the device is locked" [SDK HKDefines.h:34],
   so a wake while locked may read nothing: phone M7. Our Steps premade runs in the app today [code extension.md].
9. **Significant change and visits.** "Start monitoring significant location changes"; no distance is given [SDK
   CLLocationManager.h:656-665]. Visits are delivered "even across application relaunch events" [SDK
   CLLocationManager+CLVisitExtensions.h:17-29]. That note 2's relaunch rule for "monitoring APIs" covers both is my
   reading of the header's words, checked by M4.
10. **Background app refresh.** "launch your app briefly so that you can download data ... based on system conditions and
    app usage"; `earliestBeginDate`: "the system doesn't guarantee launching the task at the specified date, but only
    that it won't begin sooner" [SDK BGTaskRequest.h:26-40]. Ours is registered and asks no sooner than 15 minutes [code
    Shared/RefreshSchedule.swift, App/Bridge/BackgroundRefresh.swift]. Its real cadence on a phone is still unknown (M3).
11. **Widget-side ideas.** Section 4.
12. **WidgetKit's location reload.** "For widgets that use Location Services, WidgetKit reloads them after a significant
    location change happens" [apple-page A3]; the widget is "in use" only "for a short period of time after the widget
    is visible" [apple-page A4]. Free, and works with When In Use, but today it redraws the saved drawing.
13. **Focus filter.** `SetFocusFilterIntent`: "an app intent that you use to adapt your app's behavior when Focus
    changes" [SDK AI:10900 and swiftdoc]. That iOS runs it in the background at the change is unchecked (M9).
14. **Controls and Siri.** Same intents, different buttons. A reload they cause is not "the widget performs an app
    intent", so it may count (M3).
15. **Audio or navigation session.** Exempt by A3. A background activity session (note 2) keeps location running in
    the background with the blue pill [SDK CLBackgroundActivitySession.h:91-117]; Apple does not define "navigation
    session", so whether such a session makes reloads free is M10. Only honest for a feature that truly navigates.
16. **Local notification nudge.** `UNLocationNotificationTrigger` needs only When In Use ("Because the system actually
    monitors the regions, you don't need to request always permissions") [apple-page U]. The page says nothing about our
    code running when it fires, so the person must tap it; the app then reloads for free.
17. **Game Center.** "called when it becomes this player's turn ... The boolean indicates whether this event launched or
    brought to forground the app" [SDK GKTurnBasedMatch.h:73-80]. Apple hosts the turn notifications, so no server of
    ours. Whether a turn event can wake the app in the background, and whether Game Center's terms allow a general
    two-player channel for people's own scripts, are unchecked.
18. **Background processing.** "when conditions are favorable for battery life", for "deferrable, longer-running
    processing", "within the next two days" [SDK BGTaskRequest.h:54-59]. Not a freshness route.

## 3. The split that decides what each route can do

pywidget draws a widget by running the person's Python. In the App Store build Python runs only in the app: "The
switch that would let the widget run a script itself is off in every build that can reach the App Store" [code
docs/how-it-works/extension.md]. So:

- **Routes that wake the app** (1, 2, 3, 4, 8, 9, 10, 13, 14, 15, 18; 6 when the app updates it; 16 and 17 by opening
  pywidget) run the script as the app does today, write the drawing to the App Group and ask for a reload. They work
  with every widget a person can write.
- **Routes that wake only an extension** (5, 7, 12) get new data or a reload but cannot run Python. They redraw the
  saved drawing unless we add a no-Python way to show new data: a value slot the push fills in, or L20's option B
  (declared fetch or location steps in Swift). That is a design decision, not a refresh limit.

## 4. Jeremy's widget-side idea: a looping, random widget whose taps trigger refreshes

It works, with one clarification: **every tap already is a refresh**, and it is free [apple-page A3, P5]. Randomness
cannot make extra refreshes happen without a tap, because between reloads the widget's code does not run at all; iOS
only shows what was prepared [apple-page A3: "your widget extension is not continually active"].

What can be done, and is partly built:
- **Pre-computed "random" timelines.** One run writes many entries, each with its own random-looking content, at least
  about 5 minutes apart; iOS shows each at its time with no reload [apple-page A3; SDK W:1338-1344].
- **Clock-driven loops.** Our timer-mask method already plays looping frames from one drawing (T-5640): on an iPhone the
  loops move, "very choppy" at 5 frames a second on the Home Screen (an Investor's report, 11-30, a report, not our
  measurement; widget-animation-limits.md). The order of the frames can look random while being a fixed function of
  the clock.
- **A tap judged by the clock.** Because the loop is a function of time, the tap's handler can work out which frame was
  showing when it ran and decide the outcome: "tap when the light is green", whack-a-mole, a slot machine. The tap
  reaches our code some hundreds of milliseconds after the touch (section 6), so the game needs that much tolerance;
  the exact delay is phone M1.
- **iOS's own animation of the change**, up to 2 seconds, when the tap's reload brings a new drawing (widget-animations.md).

## 5. Example widgets the best routes would allow


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 5. Example widgets the best routes would allow, scrolls sideways" style="--tw:895px" markdown="1">

| Widget | Route | How it behaves |
|---|---|---|
| Commute: "nearer home or nearer the office" | 2 (geofence) | Two circles, one around each place, each with a radius of half the distance between them: inside one, you are certainly nearer that place. Crossing either wakes pywidget, which runs the script and redraws. The gap between the circles is covered by more circles (20 in all) or by route 9. Without Always: a commute session the person starts (blue pill, note 2), or route 1 (an "arrive at the station" automation). |
| Commute while travelling | 6 (Live Activity) | "Next train in 3 min" on the Lock Screen, updated by push or by the app while it runs, for up to 8 hours. |
| Turn-based game against a real person | 3 (CloudKit) or 5 (relay + alert) | The opponent's move writes a record; the other phone is woken (3) or shows "Your move" (5); the board redraws. A slow game (a few moves an hour) fits Apple's "two or three per hour" for silent pushes; how many visible notifications route 5 may send is unchecked. A fast game needs pywidget open (free reloads) or a Live Activity. |
| A website or repository changed | 4 (relay) | The site's webhook calls the project's private relay URL; the widget redraws within minutes when the push gets through. |
| Steps, hour by hour, never opening the app | 8 (Health) | At most one wake an hour; check M7 for locked phones. |
| Shopping list on the fridge | 1 (NFC automation, unchecked) | Tap the phone on a sticker; the list widget redraws. |
| Work dashboard | 13 or 1 (Focus) | Turning on the Work Focus redraws the dashboard. |
| Reaction game | 11 | The clock-driven loop plays; each tap is judged by the clock and redraws for free. |

</div>


## 6. Tap speed: where the 1 to 2 seconds go, and what would shorten them

**The path today.** Evan's phone was an iPhone 15 on iOS 27.2.1 on 12-01 (build10-phone-test-412.md). On iOS 27 a button with a
`run` is drawn as `WidgetButtonAppIntent`, which iOS runs **in the app's process, in the background**
(`allowedExecutionTargets .main`, `supportedModes .background`), and the refresh button's `RefreshWidgetIntent` the same
way [code Shared/WidgetButtonIntent.swift, Shared/RefreshWidgetIntent.swift]. The app checks the tap, starts Python,
runs the handler, writes the drawing and the run row, and returns; then iOS reloads the widget and redraws it [code
App/Bridge/WidgetHandlerRun.swift; apple-page P5 "When you return from the `perform()` function, the system reloads the
widget's timeline"]. On iOS 18 to 26 in the App Store build such a button is a link that opens pywidget [code
WidgetHandlerRun.swift `button` doc].

**Where the time goes** (Simulator, Debug, one small widget; T-4774, 2026-11-29, 12 taps per runtime
[measure pywidget/ios/bench/t4774-tap-cost/2026-11-29/]):


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 6. Tap speed: where the 1 to 2 seconds go, and what would shorten them, scrolls sideways" style="--tw:968px" markdown="1">

| Step | iOS 27.0, app closed | iOS 26.0, app closed | App still awake from a tap 5.6 to 8.7 s before |
|---|---|---|---|
| Touch to app process start (iOS launching the intent) | 354-471 ms | 302-325 ms | none |
| App start to the run row (app start-up, Python start, script, drawing saved) | 2381-3040 ms | 843-876 ms | - |
| of which the script itself | 28-38 ms | 29-30 ms | 33-54 ms |
| Touch to run row, total | **2735-3511 ms** | **1145-1198 ms** | **367-577 ms** (both runtimes) |
| Run row to the new picture on screen (iOS reloads and redraws) | not measured | not measured | not measured |

</div>


These are not phone figures, and the "touch" is XCUITest's `tap()` call, which itself takes 0.49 to 0.63 s to return, so
the first row is approximate (T-4774 plan "How it was measured"). Python's cold start alone was 63 to 137 ms in our
<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> bench (docs/reviews/t2014-pernille.md); on a phone, premade runs took 23 to 146 ms
(docs/investigations/t3783-not-drawn.md, iOS 27.2). For comparison, when the handler runs inside the widget's own
extension (test builds only), the extension drew the new picture 74 and 85 ms after `perform()` began (its own draw
log line; when the Home Screen showed it is not in the log) [measure
research/inbound/widget-buttons/2026-12-03-testy-ios26-run2 and 2026-12-01-g-l5-1a-ios26-pm, iOS 26.0 Simulator].

So on the Simulator almost all of a cold tap is **the app starting in the background**, not Python and not the script.
Why iOS 27.0 starts the app 1.7 s slower than 26.0 was never explained (T-4774 "Open"). Evan's 1 to 2 seconds fits a
mix of cold taps (app asleep) and warm ones on a faster phone, but no phone figure exists yet (M1).

**A lead in our code, not measured.** Every launch, including a background one for a tap, also starts editor-only work
on the same Python: `ConsoleModel.boot` starts the bridge, then `EditorTooling.attach`, which starts the editor's jedi
completion warm-up on its own thread unless a run is already live, and `SendLaneScan.warm`, which starts the send scan's
worker thread and has it parse one line (lane.py itself is imported with Python, by the runtime's `__init__`); the launch pass then does its run-log housekeeping [code App/PyWidgetApp.swift:16-88 and 1214-1236,
App/Editor/EditorTooling.swift:125-144]. Python threads share one interpreter lock, so a tap's run that starts just
after the warm-up shares the interpreter with it. Whether this slows a tap is unknown; M2 measures it.

**T-7136 (2026-12-04): the editor warm-ups no longer start for a background launch.** `ConsoleModel.boot` now hands
both warm-ups (`EditorTooling.attach` and `SendLaneScan.warm`) to `LaunchWarmups` [code App/WidgetTapRouting.swift],
which starts them once Python is up and the app has been active (UIApplication `.active`, or its
`didBecomeActiveNotification`): on a normal launch as soon as both are true, after a background launch (a tap's intent,
background refresh, a Shortcut) only if the person then opens the app. Python's start, the run-log pass and the tap's
run are unchanged; the other launch work listed above (the console's file, ProjectMove, the sweeps) still runs.
Tested by unit tests [code Tests/LaunchWarmupsTests.swift]. The app logs one line (subsystem app.pywidget, category
launch) when it holds the warm-ups and when they start. Run on 2026-12-04 at 3c6ddc8579 on the Mac mini (iPhone 17e
Simulator, iOS 27.1 SDK): LaunchWarmupsTests 7 run, 0 failed (ops/runs/xcodebuild-20261204-105135.log,
Test-PyWidget-2026.12.04_10-52-39--0500.xcresult); the whole PyWidgetTests target 3649 run, 3 skipped, passed
(ops/runs/xcodebuild-20261204-110334.log, Test-PyWidget-2026.12.04_11-03-40--0500.xcresult); one unrelated StoreKit test,
ProStoreTests testClearRightAfterAnOutsidePurchaseLeavesNothing, timed out on its first try and passed on xc.sh's second.

Tap time, before and after T-7136:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 6. Tap speed: where the 1 to 2 seconds go, and what would shorten them, scrolls sideways" style="--tw:624px" markdown="1">

| | Touch to run row, cold tap, iOS 27.0 Simulator |
|---|---|
| Before (T-4774, 2026-11-29, 4 cold taps) | 2735-3511 ms, median 2944 ms [measure bench/t4774-tap-cost/2026-11-29/] |
| After (T-7136) | **Measured 2026-12-08 (T-7231): no gain the Simulator can show.** Cold taps, touch to run row, iOS 27.0 Simulator, 4 per run. **Quiet pair (the one to read)**, back to back on one Simulator, 11 minutes apart: before (f012f91466) **2549-3365 ms, median 2901** [measure bench/t7231-tap-cost/2026-12-08/before-run2/], Mac mini load (1 min) 13.7 at the start and 5.8 to 13.7 during, CPU 37.8% idle at the start; after (0f5e6e4a0b, T-7136's last code commit) **2676-3045 ms, median 2927.5** [measure bench/t7231-tap-cost/2026-12-08/after-run2/], load 9.8 at the start and 9.2 to 23.8 during, CPU 47.7% idle at the start. The ranges overlap and the medians differ by 26 ms. Warm taps (8 each): median 466 ms before, 440.5 ms after. **Loaded pair (do not compare)**: before 3301-4297 ms, median 4034 [measure bench/t7231-tap-cost/2026-12-08/before/], load 15.3 at the build's start and 53.7 when the run ended (no sampler ran, so the load during its taps is unknown, between those); after 3133-3440 ms, median 3232.5 [measure bench/t7231-tap-cost/2026-12-08/after/], load 27.9 at the start and 55 to 80 during its taps (CPU 0% idle). That pair's 20% "gain" is the Mac's load, not T-7136. The 11-29 figure (median 2944 ms) agrees with the quiet pair. "After" is 0f5e6e4a0b, 23 commits past f012f91466: T-7136's two code commits and others that touch screens (T-6323, T-5830, T-7105), none the launch path. |

</div>


How T-7231's runs were made, since the Mac mini is rarely quiet: a fresh Simulator's own boot <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> the load from under 20 to 150-500 for 8 to 15 minutes (seen on every try, 12-08 1:11 PM to 3:02 PM), and xc.sh refuses a Simulator run at load 40 or more, under 40% idle CPU, or a second boot inside 45 minutes (T-5865, T-5972). So the pair used one private iPhone 17e Simulator on iOS 27.0, booted once, kept up, and each run started only after load (1 min) was under 30 and CPU at least 50% idle; the tap_cost.sh steps were unchanged (its poller, the one test, tap_cost_summary.py), each worktree (f012f91466, 0f5e6e4a0b) with its own derived data. The quiet pair's runs also sampled the load every 10 s (load.log in each folder). A run that failed on the Home Screen's "Add Widget" step or the gate left no figures and is not counted.

**T-7406 (2026-12-08): where a cold tap's time goes, and the part of fix 1 the app's own files can reach.** `LaunchTimeline` [code App/WidgetTapRouting.swift] writes one notice line per launch step (subsystem app.pywidget, category launch-timeline) with the milliseconds since the kernel created the process. Four cold taps at HEAD 4f90c2a69a with the T-7136 skip and only these marks [measure bench/t7406-tap-wait/2026-12-08/before/, Mac mini load 6.8 to 12.9, 66% idle at the start]:


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 6. Tap speed: where the 1 to 2 seconds go, and what would shorten them, scrolls sideways" style="--tw:818px" markdown="1">

| Step (iOS 27.0 Simulator, Debug, cold tap) | ms, 4 taps | Ours to change? |
|---|---|---|
| Process created to the first line of `PyWidgetApp.init` | 1801-2784, median 2036 | no: before any PyWidget code runs |
| `init` begins to the console's boot beginning | 291-421 | yes: the system's launch work and the main thread's first turn |
| Boot begins to Python started | 262-348 | the start itself is needed; where it begins is ours |
| Python started to the run row | 85-160 | the tap's run, 39-71 ms of it the script |

</div>


So 63 to 70% of a cold tap's 2.5 to 3.5 s on this Simulator passes before PyWidget's first line. A plain `simctl launch` (no tap) shows the same 1.7 to 1.9 s (first launch after install 3.1 s), and so does a Debug build without the 76 MB `PyWidget.debug.dylib` (`ENABLE_DEBUG_DYLIB=NO`; bench/t7406-tap-wait/2026-12-08/launchtimes-result.txt). What it is was not found that day (found 12-09, next paragraph): the app links Python.framework and 60 system libraries [measure otool -L], and the 11-29 bench already saw iOS 26.0 start the same app 1.7 s faster (T-4774 "Open"). A Release build for the Simulator was refused by the build's own legal-links check (T-0485), so whether a phone's Release build pays it is **unchecked**; M1 on a phone and an Instruments "App Launch" trace on this Simulator would tell. None of it is in PyWidgetApp.swift or WidgetTapRouting.swift.

**What the 1.8 s is (T-7406, 2026-12-08 11:35 PM to 12:02 AM ET, found).** It is the iOS 27.0 Simulator's dynamic loader loading about 1,100 more system images because the app links **StoreKit** and **PhotosUI**. A `sample` of PyWidget's launch (1 ms) puts all 906 samples inside `dyld_sim` (`JustInTimeLoader::loadDependents`, mostly reading load commands) [measure bench/t7406-tap-wait/2026-12-08/dyld-probe/sample-pywidget-launch.txt]. To find the link, one-file UIKit apps (the same log line as `LaunchTimeline`) were linked with one framework at a time and launched cold on the same Simulator, interleaved [measure dyld-probe/results.txt; Mac mini load 15 to 300 throughout, so the pattern is the figure, not any one number]:


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 6. Tap speed: where the 1 to 2 seconds go, and what would shorten them, scrolls sideways" style="--tw:790px" markdown="1">

| App linked with | "app init begins", ms (launches) | Images dyld loaded |
|---|---|---|
| UIKit only | 245-630 (typically 280-400) | 552 |
| SwiftUI, AVFoundation, Photos, WidgetKit, CoreLocation, CoreMotion, Network, CryptoKit, WebKit, AppIntents (each alone) | 250-530 (a few single launches 870-2470 while the load climbed; repeats 265-400) | 552-641 |
| Python.framework, embedded as the app does | 283, 292, 322 | not counted |
| **StoreKit** alone | 1838-4652 (5 launches) | 1,640 |
| **PhotosUI** alone | 1711, 1881 | 1,648 |
| The app's other 22 system frameworks and Python, no StoreKit, no PhotosUI | 417, 423, 514 | not counted |
| Those plus StoreKit | 2136, 3497, 3666 | not counted |
| Those plus PhotosUI | 2047, 2072, 2143 | not counted |
| Those plus both (the app's own set) | 2003, 2060, 2108 | not counted |

</div>


So without those two frameworks the app's own set starts in about 0.42 to 0.51 s on this Simulator, and with either it takes 2.0 s or more. Python.framework costs nothing at launch. On the **iOS 26.0 Simulator** the same app set, both frameworks included, starts in 295 and 362 ms (StoreKit alone 298, 304; PhotosUI alone 244, 269; the rest 254, 265; UIKit only 245, 247), though the Mac's load was 180 to 300. That is the 1.7 s the 11-29 bench (T-4774) could not explain: it is the iOS 27.0 Simulator runtime's loader, not anything in pywidget's code, and not Python. What no run here can say is whether a **phone** pays any of it: on a phone those images come from the shared cache with prebuilt loaders, and the only phone figure in the files (Evan's iPhone 15, iOS 27.2.1) is a whole-tap 1 to 2 s, not a launch breakdown. Not done, on purpose: splitting StoreKit (Pro's purchase, `ProStore`, `ProPaywallView`, `ProEntitlement`, `TesterPro`, `RatingPrompt`) and PhotosUI (`AnimationInspector`'s two pickers) into a framework loaded on first use. StoreKit 2's types are Swift-only, so that is an embedded framework behind an Objective-C protocol, a rewrite of the purchase path; it would remove a cost that exists on one Simulator runtime and is not shown on any phone. The cheaper, honest next step is the phone figure: `LaunchTimeline`'s first line already prints milliseconds since process creation, so one TestFlight launch read from the device's console (Console.app, the phone's log) says it. If a phone shows more than about 0.3 s before `PyWidgetApp.init`, the split is worth its risk.

**Where a cold tap's last 0.3 s goes inside the app, and the cut (T-7406, 2026-12-09, 12:37 AM to 1:00 AM ET).** The tap-cost test taps the refresh button, so what runs is `RefreshWidgetIntent` in the app (`WidgetWriter.refreshButton`); this part is the same on every iOS 27 phone and does not depend on the Simulator's loader. New `LaunchTimeline` lines mark each step [code App/Bridge/WidgetWriter.swift `run`, App/Bridge/LaunchRunLog.swift; Shared/WidgetButtonRun.swift and App/Bridge/WidgetHandlerRun.swift carry the same marks for a Button's run]. From the moment iOS hands the tap to the app (`perform()`) to the row, before the cut, 8 cold taps (4 in each of two runs, at 1-min load 3.8 to 20) [measure bench/t7406-tap-wait/2026-12-09/before-run1/, before-run2/]:


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 6. Tap speed: where the 1 to 2 seconds go, and what would shorten them, scrolls sideways" style="--tw:640px" markdown="1">

| Step after `perform()` reaches the app | ms (typical of 8 cold taps) |
|---|---|
| Waiting for the run log's launch pass (`LaunchRunLog.afterStart`: the recovery, then the **prune of the whole run log**) | about 160 to 185 (the pass is 244 to 320 ms from its start; the recovery in it is 37 ms and taking its background-task assertion 18 ms; **the prune is 210 to 290 ms**) |
| The run in Python | 38 to 41 |
| Tree and row written | 57 to 68 |
| `perform()` to done, total | 277, 278, 289, 297, 304, 333, 347, 388; median 300.5 |

</div>


The prune is the launch pass's last step. The recovery has to land before this launch's first run writes its widget's outcome (a `killed` row; LaunchRunLog's own doc), so the tap waits for it, but nothing waits on the prune, and a fresh process always prunes (`claimPrune` is per process), so every cold tap paid it. **The cut:** the pass returns after the recovery and the render faults, and the prune starts right after on its own, in its own background-task assertion (`pruneHoldName`, as an activation's prune has) [code App/Bridge/LaunchRunLog.swift `afterStart`, `prunesSettled`]. Same rule as before for the daily spacing; the prune still runs once per process per day; `LaunchReport.pruneStarted` says the pass claimed and started it (`pruned` keeps its meaning: a prune made inside the pass removed something). Pernille's review (M1) found that this held for one ordering only: a tap whose `perform()` reaches the app before the console's boot makes the pass claims the prune itself at the top of `WidgetWriter.run`, and that road still awaited it. Since the fix the road only starts it (`pruneSoonWhenDue`), whichever side claims it, and waits for no more than its assertion being taken, so an early return still leaves it its background time [code App/Bridge/LaunchRunLog.swift `pruneSoonWhenDue`; test Tests/WidgetWriterTests.swift `testT7406ATapThatClaimsThePruneDoesNotWaitForIt`]. In all 12 cold taps measured for this change the pass claimed first, so the numbers here are that ordering's. After, 8 cold taps (two runs, load 3.3 to 24) [measure after-run1/, after-run2/]:


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 6. Tap speed: where the 1 to 2 seconds go, and what would shorten them, scrolls sideways" style="--tw:853px" markdown="1">

| | Before | After |
|---|---|---|
| `perform()` to done, cold tap, 8 taps | 277-388, median 300.5 ms | 103, 106, 108, 116, 117, 134, 138, 141; median 112 ms |
| Touch to run row, cold tap, iOS 27.0 Simulator (tap_cost.sh, 8 taps) | 2718-3553, median 3211.5 ms | 2636-3424, median 2917.5 ms |
| Warm tap, touch to run row (16 taps) | 456-581, median 523 ms | 403-568, median 455 ms |

</div>


Reading: inside the app a cold tap now waits about **190 ms less** (300 to 112, 63%); that is the figure to trust, since it comes from the app's own lines. The whole-tap median fell 294 ms, more than the 190: the touch-to-launch part, which this change cannot touch, was 468 ms before and 412 ms after, so about 60 ms of the 294 is the harness. Warm taps (no pass, no prune: the app was running) moved 68 ms with no code path changed, which is the size of the noise. On a phone the prune's cost depends on the log's size (the test log is small: a handful of widgets), so a person with many widgets and a long log paid more; the figure on a phone is not measured. The first `applog.txt` in each folder also holds the lines of the run before it (the Simulator's log was read for the last 6 to 12 minutes). The other part, the 0.37 to 0.44 s between `init` and `perform()`, was timed with two more lines (the app delegate's `didFinishLaunching`) in 4 cold taps [measure bench/t7406-tap-wait/2026-12-09/marks2-run1/applog.txt]: `init` ends 25 to 36 ms in; **our delegate's `didFinishLaunching` begins 264 to 329 ms in**, so about 240 to 290 ms pass between the end of `PyWidgetApp.init` and the first line of our own code after it, in UIKit's and SwiftUI's own start of the app (no window's content ever runs in a tap's launch); the console's boot begins 10 ms after it, and `perform()` reaches the app 90 to 140 ms after that (372 to 443 ms from `init`). Nothing there is in a file of ours; what it is inside the system was not found (a `sample` of the launch sees only the loader, the paragraph above), and a Release build, which the legal-links check refused, may pay far less of it.

**Fix 1, built: Python starts first** [code App/PyWidgetApp.swift `init`]. A detached task asks for `PyBridge.start()` at the top of a normal launch, before ProStore, the sweeps and the console's model; the console's boot and a tap's intent ask again and get the first start's result (`PyBridge.start` returns it to every caller, T-4641's gate holds work that must run before it; [code Tests/EarlyPythonStartTests.swift] starts three at once and compares the results). Python's start now returns 204 to 289 ms after `init` begins in 11 of 12 taps (the twelfth, 669 ms, is the 1335 ms tap below); before, Python was up 553 to 769 ms after `init` began, when the console's boot began it. The row now comes 493 to 651 ms after `init` begins in the same 11 taps, 290 to 370 ms after Python is up, so the tap's run waits for something else; what, not found (the system's hand-over of the intent is the guess).


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 6. Tap speed: where the 1 to 2 seconds go, and what would shorten them, scrolls sideways" style="--tw:1052px" markdown="1">

| | Cold tap, touch to run row | `init` begins to run row | Warm tap |
|---|---|---|---|
| Before (T-7406; HEAD 4f90c2a69a, timeline marks only; 4 taps) [measure bench/t7406-tap-wait/2026-12-08/before/] | 2885-3883, median 3210 | 638-930, median 697 | 394-512, median 444.5 (8) |
| After (T-7406) (fix 1; 3 runs, 12 taps) [measure bench/t7406-tap-wait/2026-12-08/early-python-run1/, -run2/, -run3/] | 2618-4482, median 3064 | 493-1335, median 570 (the 1335 is one tap; the other 11 are 493-651) | 381-554, median 470.5 (24) |

</div>


Same Simulator (kept up since 3:48 PM, rebooted once at 5:14 PM), each run begun at 1-min load 9.5 / 10.1 / 7.7 (12-08 4:29 PM, 5:20 PM, 5:25 PM) after the gate's checks; during the runs load went 6.3-13.7, 7.4-26.2 and 5.8-14.2 [load.log in each folder]. Reading: the part after the app's own start fell by about 127 ms (697 to 570, 18%), a cold tap by about 146 ms in the median (3210 to 3064, 4.5%), and the spread between taps (the pre-`init` second, 1.8 to 2.8 s) is bigger than either, so the whole-tap figure alone does not show it. Warm taps did not change, as expected (their median moves 26 ms, inside the noise). The before has one run of 4 taps; a second would narrow it. **Checks as they stood on 12-08:** the whole PyWidgetTests target ran once on the private Simulator at 12-08 5:45 PM (ops/runs/xcodebuild-20261208-174531.log): 4521 run, 5 skipped, EarlyPythonStartTests and LaunchWarmupsTests passed, and 12 ProStoreTests failed twice each with "StoreKit did not answer within 30.0 s" (the StoreKit test daemon on that Simulator; the change does not run in the unit-test host, which has no early start). Their rerun on the shared Simulator got exit 75 (load) and was not made; a second "before" run was not made on this Simulator either. The phone's figures came on 12-24 (the iPhone SE rows below).

**The dice and the Builder's Add 1, before and after the fixes built (T-7406, 12-16, Idris).** Method: T-8943's `TapStagesTests` (the touch is XCTest's own "Synthesize event" line, joined by `ops/evidence/T-9119/touch_times.py`; the first change is the first screenshot that differs from the rest picture, so it is the start of the tumble, good to about plus or minus 85 ms, Evan's bar of #530), the plain build (no lane: the App Store's path, iOS 27 runs the dice's Python in the app in the background), the MacBook runner's iPhone 17e Simulator, iOS 27.2, Debug, Dice and the rules counter, 3 cold taps (app stopped first) and 3 warm ones each. **It was not an idle Mac:** the runner works up to 4 jobs at once (`parallel: 4` in each job's result.json) and the two jobs below started at 1:43 AM and 1:44 AM ET on 12-16, so they ran side by side; the order of the rows is a comparison on the same runner and the same tree but not a measurement made alone. The figures are in `bench/t7406-tap-wait/2026-12-16/` (`taps.jsonl`, `summary.txt`, `touch.txt` of each).


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 6. Tap speed: where the 1 to 2 seconds go, and what would shorten them, scrolls sideways" style="--tw:1600px" markdown="1">

| After (T-7406) | Dice, warm: touch to first change | Dice, cold: touch to first change | Dice, cold: app process age when `perform()` returns | Dice, cold: age at Python ready |
|---|---|---|---|---|
| Before the work (12-05, b09de6f598, J-20261205-0741-land-chk-a5ab71-1-34b039; **another method**: the picture changed, 160 ms shots, from just before the test's `tap()` call) | 1,580 to 1,950 ms | 3,640 ms | not recorded | not recorded |
| Before fix 1 (main 0390bce6b3 with the early Python start in `PyWidgetApp.init` left out for the run, never committed; J-20261216-0143-land-chk-a5ab71-5-417f01, snapshot 0a9ad019) | 1,092 ms (1,009 to 1,092) | 3,712 ms with a running extension (189 s old) and 6,258 ms with a new one (2.2 s old); the second cold tap never showed a changed picture, so the job exited 65; the two do not make one figure | **2,650 ms** (2,632 to 2,794) | **2,449 ms** (2,446 to 2,561) |
| After (T-7406), fix 1 and fix 2 (main 0390bce6b3, the same tree with the early start in; J-20261216-0143-land-chk-a5ab71-3-02b1c6, snapshot 115284c4, exit 0) | 968 ms (956 to 979) | 5,200 ms (4,960 to 5,811), all three with a **new extension** (1.8 to 2.1 s old) | **2,259 ms** (2,253 to 2,493) | **2,101 ms** (2,080 to 2,305) |
| Before fix 3 (with an extension already running, as the after row's was: the first cold tap of J-20261216-0212-land-chk-a5ab71-1-32f8a8, the "After, fix 1 and fix 2" tree, main 0390bce6b3, plus a Debug-only mark; the Roll through the app in the plain build, the App Store's path; that tree has T-8943's check cut (49bd9cf49d) as the job below does, while T-8943's own 12-14 Before run, J-20261214-0228-land-chk-a5ab71-1-321b27, came before that cut, so it is not the before of fix 3. **One tap**, another job and day than the after) | 968 ms (956 to 979; the row above) | **3,049 ms** (one tap: the app stopped, the extension 394 s old) | 2,281 ms | 2,100 ms |
| After fix 3 (12-14: T-8088's lane, the Roll's Python runs inside the widget; **the gate (TestFlight) build only**, the lane is off in the App Store build, which still takes the row above; T-9119's J-20261214-0654-land-chk-a5ab71-1-1372f1, the same runner, Simulator and method, section T-9119 step 4) | **954 ms** (953 to 968) | **950 ms** (949, 952: the app stopped, the widget's extension already running, 173 and 183 s old; a tap on a new extension **not measured**, so the 5,200 ms of a new extension above has no after) | the app plays no part | not recorded |
| Fix 3, T-8088's own seen run (main 324b2c2276, 12-19 11:25 AM, the Mac mini's iPhone 17e Simulator with iOS 27.0, `gate_session_build.sh --seen`; another Mac, iOS and test, so not a row to compare with the ones above; its evidence file is on main, not yet in this branch) | Roll 1,083 and 1,355 ms, Flip 1,515 ms (every tap in the widget, in a running extension; warm and cold not told apart) | (as warm) | - | - |
| Before fix 1, 12-24, iPhone SE, side `off` (**marks, not pictures: from the touch to the widget's new drawing returned to iOS, not what a person sees**; method, load and what `on` is not: "The pair" below; iOS 27.3, commit 872053f348, 24 taps) | 1,523 ms (1,428 to 1,663; 12 taps; the second Roll, 11 to 17 s after the cold one: PyWidget still running from it, suspended, and the extension new, under 0.1 s old) | extension running 1,871 ms (1,762 to 1,963; 3 taps); extension new 1,860 ms (1,786 to 2,001; 9 taps) | running 553 ms (471 to 603; 3); new 488 ms (459 to 641; 9) | running 284 ms (241 to 333; 3); new 259 ms (241 to 376; 9) |
| After (T-7406), fix 1, and before fix 3, 12-24, iPhone SE, side `on` (the same run, build and marks; 24 taps) | 1,511 ms (1,475 to 1,557; 12 taps; PyWidget and the extension as in the row above) | extension running, about 22 s old, 1,749 ms (1,687 to 1,803; 3 taps, and 1 left out whose dice never changed); extension new 1,846 ms (1,754 to 1,962; 8 taps) | running 449 ms (432 to 508; 3); new 471 ms (436 to 512; 8) | running 230 ms (214 to 254; 3); new 229 ms (217 to 240; 8) |
| After (T-7406), fix 3, 12-24, iPhone SE, side `lane` (the same run, build and marks; TestFlight builds only; 24 taps) | 1,030 ms (987 to 1,058; 11 taps, and 1 left out whose dice never changed; the second Roll, 11 to 17 s after the cold one: **PyWidget not running, as for all 24 taps of this side**, and the extension running, 17 to 93 s old) | extension running, about 22 s old, **1,194 ms** (1,184 to 1,241; 3 taps); extension running, 32 to 82 s old, 1,015 ms (1,007 to 1,206; 8 taps); extension new 1,242 ms (**one tap**) | the app plays no part | the app plays no part |
| Fix 4 (iOS 26 only) | built only in the held patch 00494d4ec7, **not in this build** and not measured; it waits on `WK_OS=26 testWholeWidgetTapRunsWithoutOpeningPyWidget` passing on an iOS 26.0 Simulator, and it does not touch an iOS 27 tap | | | |
| Fixes 5, 6 and 7 | not built: 5 is Guideline 2.5.4's question (the Investors'), 6 buys nothing on these taps (Python is ready before the tap arrives), 7 is iOS's own step (reasons below) | | | |

</div>


**On the iPhone SE (12-24, the three rows above, one run), from the touch to the new drawing returned to iOS.** **Fix 3 shows a gain on a cold tap: about 0.55 s** with the extension running and about 22 s old on both sides (1,749 to 1,194 ms, 3 taps each, no overlap). The other 8 cold taps in the widget met an extension 32 to 82 s old (median 1,015 ms), and no tap through the app met one that old, so they are compared with nothing; with a new extension fix 3 has one tap. **A second Roll 11 to 17 s after the first** took 1,511 ms through the app and 1,030 ms in the widget, about 0.5 s less, no overlap. That compares the two routes each in the state its own first Roll leaves, not one state on both: through the app PyWidget was still running and the extension was new; in the widget PyWidget was not running and the extension was. **A Roll in the widget while PyWidget runs was never measured,** so nothing here says what fix 3 gives then. **Fix 1 shows no gain a person could notice:** warm 1,523 against 1,511 ms; cold with a new extension 1,860 against 1,846, the spreads lying over each other; with the extension running 1,871 against 1,749, but three taps each and overlapping. What it does move is Python being ready, about 30 ms earlier in the app's life (259 to 229 ms, new extension), not the 0.35 s of the Simulator: on this phone the app's whole start to `init` took 37 ms, not 1.7 s. The time to the first change on the screen has not been measured on a phone for these sides.

Reading, said plainly (12-16, the Simulator). **Fix 1 shortens what our code can reach on a cold tap, by about 0.35 to 0.4 s; the whole-tap figures are too few to say whether a person sees it.** The app's side, from the process's creation to Python being ready for the tap and to `perform()` returning, is 348 ms and 391 ms shorter in the median with the early start (three of three taps each side, non-overlapping: 2,080 to 2,305 against 2,446 to 2,561, and 2,253 to 2,493 against 2,632 to 2,794). The touch to first change cannot be set side by side as two medians: the before's two taps met extensions of different ages (3,712 ms with one 189 s old, 6,258 ms with a new one), and the after's three all met a new extension (4,960 to 5,811, median 5,200). Taken by extension age there is one before tap each way: with a new extension 6,258 against 4,960 to 5,811; with a running one 3,712 against the 3,049 of the next job's first tap (the same tree plus a Debug mark, 394 s old extension). Both point the same way as the app side, but one tap a side, across jobs, in a cold tap whose larger part is iOS's and varies by 0.85 s from tap to tap even with the same extension age (4,960 to 5,811 here), shows nothing; a fair pair was never run on a Mac, and the iPhone SE's (above) stands in for it. **Warm taps did not improve** (968 against 1,092 ms; fix 1 does not touch them, and the 124 ms is the two jobs' noise). **Fix 2 cannot move the dice** (its roll is Python; it changes a Builder rules Button's tap, which runs no Python): the counter rows of the same two jobs, a rules widget written for the test with the same `state_action`, are 372 ms warm (368 to 380) and 665 ms cold (594 to 1,343) after, 377 and 384 ms in the other job, against the dice's 968 warm: a Builder-made Add 1 now answers about 2.6 times as fast as the dice when warm (both with a running extension: the counter's 140 to 157 s old, the dice's 11 to 30 s). Cold, the counter's taps met an extension 112 to 131 s old and the dice's 5,200 a new one, so the two are not compared; against the one cold dice tap with a running extension (3,049 ms, the next job) the counter is about 4.6 times as fast, one tap across two jobs. Before fix 2 a Builder Button ran its function through the app, the dice's path. The figure of the Builder-made file itself on the Home Screen is the seen check below.

**What a cold dice tap's 5.2 s is made of now (found in these taps, not yet cut).** Of the 5,200 ms: 600 ms until `tap()` returns (the test's own call), about 1,850 ms until the app's intent begins (the app's process, 1,685 to 1,947 ms old when `PyWidgetApp.init` begins: the loader on this Simulator, T-7406 12-09), about 0.2 s of our own work in `perform()`, and then **1,885 ms from `perform()` returning to iOS asking the widget extension for its timeline, while the app is idle** (no mark of ours falls in it). In all three cold taps that timeline call went to a **freshly created extension process**, 1,767 to 2,050 ms old when its first timeline began (a new pid each time; the warm taps and the counter's taps reached an extension 11 to 157 s old). So on a cold tap the extension's own start, the same kind of loader cost the app showed in 12-09 (it links WidgetKit, SwiftUI and `Python.xcframework`; this job took no count of its loaded images, the next job did: 810, below), is about as long as the app's. It is iOS's to start; what is ours is what the extension links and runs before `getTimeline`. **Measured in the next job** (12-16, J-20261216-0212-land-chk-a5ab71-1-32f8a8, the same plain build with a Debug-only mark `ext: bundle init` in `PyWidgets.init`, the extension's first line of ours; `bench/t7406-tap-wait/2026-12-16/extension-probe-and-seen/`): in the 3 cold dice taps whose extension was new, `PyWidgets.init` ran at **1,620, 1,637 and 1,751 ms** of the process's age with **810 dyld images loaded, Python's among them**, and the first timeline began 79 to 102 ms after it. The fourth cold tap (the first of the job) met an extension 394 s old and its touch to first change was 3,049 ms against 5,040 to 5,215 (median 5,071) for the three with a new extension (1.6 to 1.75 s old at our first line): **the extension's cold start is about 2 s of a cold dice tap**, the app's about as much. So 1.6 to 1.75 s of an extension's cold start is **before any line of ours**: the loader, the same cost the app showed (the cold dice touch to first change in that job: 3,049, 5,071, 5,040, 5,215 ms, median 5,055; the warm tap 997 ms). A lighter link might cut part of it (Python loaded on first use, as T-7877 did for StoreKit), but Python is one image of 810, so the gain is not shown and is not claimed; the other 800 are SwiftUI's and WidgetKit's and the system's. Not built.

**Found (12-19): GameKit brings StoreKit and PhotosUI back into the app's launch; the test scheme does not.** The app's `dyld images` mark in the jobs above (the "After" tree, main 0390bce6b3) reads `dyld images 1200 (StoreKit loaded, PhotosUI loaded)` at `app init begins`, 1,685 to 2,026 ms after the process was created, though T-7877 (12-09, iOS 27.0 Simulator) had brought that to 394 ms and 599 images by loading both on first use. The cause is `import GameKit` in App/Device/GameCenterCall.swift (T-7993's Game Center carrier, on main from 282893f675, 12-14), the app's only GameKit import: on the iOS 27.0 Simulator a one-file app that links GameKit and nothing else of ours loads **1,195 images with StoreKit and PhotosUI among them** at its first line, against 504 for UIKit alone; none of the other 22 system frameworks the app links loads either (504 to 574 images), and all 23 together give the same 1,195 as GameKit alone (`bench/t7406-tap-wait/2026-12-19/gamekit-probe/results.txt`, 6:36 PM to 6:45 PM ET, Mac mini, load 35 to 57; the image counts do not depend on the load, the milliseconds do: 1,885 to 2,282 ms with GameKit; without it, UIKit alone took 276 and 339 ms and each of the other 22 alone 260 to 409 ms). The dates agree: the 12-14 lane job (daddd094, before 282893f675) has the app at 597 images with neither loaded and `app init begins` at 358 to 412 ms on the same MacBook runner, iOS 27.2 and the same scheme (`ops/evidence/T-8943/lane-before/`); every plain run since 12-16 has 1,198 to 1,200 with both loaded, on iOS 27.2 (MacBook) and 27.0 (Mac mini, 12-19, taps 4:34 PM to 4:42 PM). The scheme's StoreKit configuration (`PyWidget.storekit`) is not it: the probe has no scheme and no XCTest. A Release build links GameKit too, so it loads the same frameworks; the cost on a phone is not measured (the 1.5 to 2 s is a Simulator figure). `scripts/check_deferred_links.py` missed it because it follows only the app's own `@rpath` frameworks, not what a system framework loads. **The extension's lead:** StoreKit alone gives 809 images (1,826 ms at the first line under that load; WidgetKit, SwiftUI and StoreKit together also 809, at 1,808 ms), the widget extension's 810 at `PyWidgets.init` in the 12-16 probe above; the 12-19 `PyWidgetExtension.appex` links StoreKit (Shared/ProEntitlement.swift and Shared/TesterPro.swift read it there). So a cold tap that meets a new extension likely waits about 1.5 s for StoreKit's images in the extension too. Not built in this slice. **The fix and its pair (12-19 evening, not done):** the fix is T-7877's pattern again: GameKit's own calls move into DeferredKit, behind plain values in DeferredKitAPI, and `check_deferred_links.py` bans GameKit. It is written but not in the app's tree (ops/plans/T-7406-gamekit-deferred.patch). On the Mac mini its one build (7:03 PM ET) compiled the app and DeferredKit and then failed the new link check (`PyWidget.debug.dylib links ... GameKit`). The cause is the patch itself: it left `- sdk: GameKit.framework  # T-7993` in project.yml's app target, so that build's link line passed `-framework GameKit`, with no `-dead_strip_dylibs`, and the app links GameKit whatever its objects import (Pernille's review, 12-19). I first put the failure down to stale object files compiled at 10:15 AM ET still carrying GameKit's autolink; no committed record shows that, and the link line explains the failure alone, so that reading is withdrawn: a fresh DerivedData would fail the same way. The patch, regenerated on 12-19 evening, now removes that line too; after applying it, `xcodegen generate`, then a clean build. A build passing the check is not yet shown. **12-20 (lane a2, Idris):** with the patch applied and `xcodegen generate`, a build-for-testing on the Mac mini's existing DerivedData (1:12 AM ET, iPhone 17e Simulator, exit 0, ops/runs/xcodebuild-20261220-011235.log on the Mac mini) ran the Deferred links check and passed it; `otool -L` of the built `PyWidget` and `PyWidget.debug.dylib` lists no GameKit, StoreKit or PhotosUI, and only the embedded, unlinked DeferredKit.framework links GameKit. The whole PyWidgetTests run on it is still owed (two tries queued behind the Mac mini's idle gate and its merge host tests from 1:21 AM to 3:00 AM ET, CPU 0 to 1% idle, 1-min load 6 to 35; neither started), so the patch is still not in the app's tree. No tap run before or after the fix has run since. From 6:43 PM to 7:55 PM ET every other try was refused by xc.sh's idle gate (exit 75; Mac mini CPU 0 to 37% idle, 1-min load 7 to 109). The MacBook runner was not alone either: at its 7:15 PM check-in it was running J-20261219-1914-land-chk (1-min load 5.5); it runs up to 4 jobs at once (`parallel_jobs` in ops/runner_slots.json). The runner's way in for TapStagesTests (`armedOnRunner` flipped in the working tree, as the 12-14 and 12-16 jobs did) was not tried. So the before figure is still the 12-19 seen run above (taps 4:34 PM to 4:42 PM ET) (personal/a3 at 5b1ee8a825, Mac mini, iOS 27.0, 1,198 images, `app init begins` at 1,922 and 2,797 ms, cold dice 5.73 and 6.69 s, not idle). The after figure of this change is owed, by T-10520 now. **12-21 and 12-23: still not on main.** The change without its review fixes (2b02ae84f5) passed the whole PyWidgetTests in a <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> copy on 12-21. The file kept now under the patch's name is that change with the review fixes added, and in that form it has never been built: the 12-19 and 12-20 builds above were of the earlier form. What is owed, and why it waits, is in the section "T-7406. The parked work against main" below.

**Added 12-24:** on the iPhone SE fix 3 takes about 0.55 s off a cold tap, to the new drawing returned to iOS (3 taps each side at the same extension age), and about 0.5 s off a second Roll seconds later, each route in the state its own first Roll leaves; fix 1 gives nothing a person could notice (the 12-24 rows and their reading above); the pairs on an idle Mac were not made, and T-7406 closes on the phone's pair (Operator, 12-24).

**Each fix, as it stands on 12-19 (T-7406, settled on main; the rows above).** **1** (Python first, editor warm-ups after a window) is built and on main: on the same tree, with and without it, a cold tap's app side is 0.35 to 0.4 s shorter; the whole-tap figures have one before tap for each extension age, so they neither show nor rule out a change a person would see. **2** (Builder rules buttons with no Python, the red mark) merged 12-11 in 89b51a1ad4 and is seen on the Home Screen (12-16); it cannot move the dice, whose roll is Python, and makes a Builder-made Add 1 about 0.37 s warm and 0.67 s cold from the touch in the counter rows. **3** (a Button's Python inside the widget on iOS 27) is T-8088's lane, in the gate (TestFlight) build only: there the dice's first change comes about 0.95 s after the touch, warm or with the app stopped, with the extension already running (173 to 211 s old). Through the app on a tree with the same T-8943 check cut it is 968 ms warm and, with the app stopped and the extension running (394 s old), 3,049 ms (one tap, another job and day): so it does not move a warm tap (14 ms, inside the plus or minus 85 ms of a shot) and takes about 2.1 s off a cold one while the extension is running. The 5,200 ms cold taps through the app met a new extension (1.8 to 2.1 s old) and are not comparable with the 950; the App Store build keeps the app's path, and a tap in the gate build that meets a new extension is not measured. **4** (iOS 26) is built only in the held patch 00494d4ec7 and is not in this build: it waits on `WK_OS=26 testWholeWidgetTapRunsWithoutOpeningPyWidget` passing on an iOS 26.0 Simulator (its own board line, T-10436). **5**, **6** and **7** keep their reasons: 5 is Guideline 2.5.4's question and the Investors' call, 6 buys nothing on a tap here because Python's early start is finished before the tap arrives, and 7 is iOS's step. **Not on an idle Mac:** the fix 1 pair ran side by side on the MacBook runner (four jobs at once) on 12-16, and the fix 3 pair are one 12-16 tap and two 12-14 taps on the same runner and Simulator; neither pair was measured alone on an idle Mac, and the 12-16 tree (0390bce6b3) has T-8943's check cut but not its decode cut (57380fbc8f, 1ed3acf356), which came later and cut about 0.3 s of ours from every dice tap (section T-8943).

**What the parked T-7406 copies still hold that main lacks, and the commands for the pair on a quiet Mac:** the section "T-7406. The parked work against main" below.

On 12-08 (history, kept as written): fixes 2 to 7 of the table below, as T-7406 met them: **2** (instant feedback in the widget) needs the widget extension's and Shared files (`Widget/`, `Shared/`), which T-4181's session holds; not started here. **3** needs the Investors' lane decision (Python in the extension on iOS 27, ADR-007 and ADR-011): written as a request card in T-7406's reply, not built. **4** is Shared's intent files, T-4181's; not started. **5** (keep the app awake) is the 2.5.4 risk and was left. **6** (faster Python start) is the runtime's, at most 0.26 to 0.35 s of start that fix 1 now overlaps with the system's own launch work; not started. **7** is iOS's step.

**Fixes 2 to 6 on 12-09 (T-7406, second session).** **6** (faster Python start) now buys nothing on a cold tap here: Python's early start returns 215 to 250 ms after `init` begins and iOS hands the tap to the app (`perform()`) 385 to 445 ms after it, so the start is finished before the tap arrives (after-run1 and -run2 applog.txt: "early Python start returned" against "refresh button reached the app"); it would matter only on a phone where the hand-over comes sooner, which no figure shows. **5** (keep the app awake) was not built: the app already stays alive 5.6 to 8.7 s after a tap, a longer hold is Guideline 2.5.4's question, and it is the Investors' call, not an engineering one. **2** (instant feedback) and **4** (iOS 26 background intent) were not started: 2 has its two halves already (rules-only functions draw as the in-widget intent on every iOS, T-6888; `invalidatableContent` on the refresh age line and bound fields, state-spec s10 b), and what is left is choosing which nodes a given Button's run replaces, a design question for Maren; 4 needs a Button intent that runs in the app on iOS 26 without `allowedExecutionTargets` (an iOS 27 API), and where the system would put it when both the app and the extension carry the type is exactly what the 26.0 Simulator has to show first, with a tap that must not fall silent if it picks the extension (`WidgetButtonTap.run` runs nothing there). What is built and measured this session: the part inside the app (300 to 112 ms) and the finding that the 1.8 s before `init` is the iOS 27.0 Simulator's loader.

**Fixes, ranked** (expected gain first; the editor warm-ups part of fix 1 is built, T-7136 above, and the Python-first part, T-7406 above; fix 2's no-Python half (c) was built by T-6888, its use is T-7406 fix 2, merged 12-11; fix 3 is T-8088's lane, gate build only; fix 4 is a held patch, 00494d4ec7, waiting on the iOS 26.0 Simulator run, T-10436; 5 to 7 are not built, for the reasons in the 12-19 paragraph above):


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 6. Tap speed: where the 1 to 2 seconds go, and what would shorten them, scrolls sideways" data-n="1" style="--tw:1000px" markdown="1">

| # | Fix | Expected gain | Cost and risk |
|---|---|---|---|
| 1 | **Lighter background start**: when pywidget is launched only to run an intent, skip the editor warm-ups, the console's file and other screen work until a window appears; start Python first | up to most of the 2.4 to 3.0 s (27.0 Simulator) or 0.85 s (26.0), whatever M2 shows the extras cost | small to medium code change; no review risk. Measure first (M1, M2) |
| 2 | **Instant feedback before any code runs**: make toggles live (they draw but do not respond until 1.1 [code test output research/inbound/widget-buttons/2026-12-03-testy-ios26-run2/run-output.txt]); Apple: "`Toggle` updates its appearance optimistically and indicates its new state immediately"; mark views that will change with `invalidatableContent` [apple-page P5]; for simple changes (count +1, flip, next item), a Swift step in the extension that needs no Python (designed in L5 s4.1; **built** by T-6888 as `widget.state_action(name, ui.Op...)`, applied in the widget on any iOS from 18 in 1.7 to 2.9 ms, but on 12-11 no premade and no Builder Button used it: corrected under T-7406 fix 2, widget-buttons.md "Instant feedback" (c)) | the tap looks answered at once; for simple changes the redraw could be near the 74 to 85 ms seen in the extension | medium; no review risk |
| 3 | **Run small handlers in the widget's extension** on iOS 27 too (section 6a) | 0.4 to 3.5 s down toward 74 to 85 ms plus the touch, for a small widget; the dice keep their own drawing time (6a.2) | needs the lane decision: Python in the extension is off in App Store builds (memory limit, ADR-007 and ADR-011; L20 rates review risk medium) |
| 4 | **iOS 26 phones**: use the background intent there too, instead of a link that opens pywidget (on the 26.0 Simulator such an intent ran in the app without opening it, T-4772) | removes the app opening on screen for iOS 26 users | small; iOS 18 to 25 unmeasured (T-5522) |
| 5 | **Keep the app awake between taps** | warm taps are 0.37 to 0.58 s | iOS decides; holding it longer than our run needs is the 2.5.4 risk. Only what we have: the app stays after a tap at least 5.6 to 8.7 s [measure T-4774]; how long beyond: M1 |
| 6 | **Faster Python start or script** | at most the 63 to 137 ms start and 28 to 54 ms script | small gain |
| 7 | **The redraw after the run** | unknown | iOS's own step; in the App Store build our extension only reads the saved drawing there [code Widget/PyWidget.swift TreeProvider] |

</div>


## 6a. Run in the widget: the check and the Builder switch

Idris, 2026-12-05, T-7153. Asked by an Investor on #325 (c7401063300, 11:18 PM ET 12-03): "Can tap functions running
directly in the widget instead of in the app speed them up? If so, add this to the investigation and a simple way to
check if a function for a button is able to be run within the widget." Nothing was built and no Simulator was run for this section;
every figure is from a file named beside it. No Apple page was read: the SDK on this Mac answered what was needed.

**Short answer.** Yes, it is faster, and the code to do it already exists, but today it is switched on only in test
builds on iOS 18 to 26. The main limit is memory: the widget's process has about 23 MB free on the one phone measured,
so a function and its widget's drawing must stay at or under about 11 MB, and finish, drawing included, in 2.0 s. On
iOS 27 our buttons always run in the app; the SDK allows pinning a button to the widget there, but we have not tried it.

### 6a.1 Can a button's function run inside the widget, iOS 18 to 27?


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: 6a.1 Can a button&#x27;s function run inside the widget, iOS 18 to 27?, scrolls sideways" style="--tw:1044px" markdown="1">

| iOS | What happens today | Can it run in the widget? | Evidence |
|---|---|---|---|
| 18 to 25 | Test builds with the lane on: as 26. App Store builds: the button is a signed link that opens pywidget | yes, by deduction: our extension-only intent has no other process to run in | L5 s0 (SDK: "By default, the system performs an intent ... using any available target"); **not run on 18 to 25** (T-5522) |
| 26 | Test builds with the lane on: `WidgetButtonIntent` runs `perform()` in PyWidgetExtension. App Store builds: the link | **yes, seen** | [measure] T-4577 test Y, iOS 26.0 Simulator: "perform btn_flylxe/add in PyWidgetExtension pid 47518" (research/inbound/widget-buttons/2026-12-03-testy-ios26-run2) |
| 27 | Every build: `WidgetButtonAppIntent`, pinned to the app (`allowedExecutionTargets .main`), run in the background | yes by the SDK, **not tried** | [SDK AI:3111-3112, 3571-3583] `IntentExecutionTargets.widgetKitExtension`: "The system performs the intent or query in a widget extension" (iOS 27). [code] `TreeButtonTap.RunForm.here` returns `.appIntent` on 27 whatever the lane says |

</div>


Two switches decide it, both ours:
- **The lane flag** (`WidgetLane.extensionFlag`, Shared/LaneGuard.swift) is off in every build that can reach the App
  Store, and `scripts/check_lane_gate.py` refuses to upload a build that has it on, except the internal TestFlight
  one [code; docs/how-it-works/extension.md]. ADR-007 s3 says the store build's flag is set by the phone sitting
  (lowest free memory on the oldest supported phone), on unless that proves the lane impossible. That sitting has not
  happened.
- **The iOS 27 form** (`TreeButtonTap.RunForm.here`): on 27 every button that runs a function draws the app's intent.

**Limits inside the widget** (what ADR-007 s3 and s5 and ADR-011 s4 and s7 already enforce):


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: 6a.1 Can a button&#x27;s function run inside the widget, iOS 18 to 27?, scrolls sideways" style="--tw:776px" markdown="1">

| Limit | Value | Source |
|---|---|---|
| Memory | 2 x P <= W, so P (the run's peak above the process's resting memory) at most about 11 MB, with W = 23 MB, the lowest free memory at rest seen (iPhone 15, iOS 26.6.2, 44 cold processes, 23.0 to 25.2 MB); the process's ceiling there was about 30 MB. A first run assumes 9 MB. Countdown used 9 MB cold, 11 to 15 MB warm | ADR-007 s3, s6; `LaneChoice.widgetBudget`, `LaneMargin.firstRunPeak` [code]. Older phones and iOS 27: **not measured** |
| Time | One 2.0 s budget for the lock wait, the function and the drawing together (`ExtensionLane.budgetSeconds`). The button is drawn for the widget only when the function's declared `timeout` plus T (the widget's last measured drawing time in the widget) is at most 2.0 s, so the default `timeout=2.0` never qualifies | ADR-011 s4 (M1); `TreeButtonTap.tap` [code]. Apple publishes no time limit for `perform()` in a widget extension (L5 s10) |
| Modules | Only `json`, `datetime`, `math`, `os`, `re`, `zoneinfo`, `collections`, `itertools`, `string`, `textwrap`, `pywidget`, `pywidget_ui`. Never `ssl`, `urllib`, `http`, `email`, `sqlite3`, `asyncio`, `ctypes`, `_decimal`, `multiprocessing`, `concurrent`, any native package, nor `pywidget.http`, `.prompts`, `.files`, `.clipboard`, `.keychain`, `.notifications`; `pywidget.device.location` and `.pedometer` are answered only by the app. Enforced at send by `lane.send_lane` and at run by an import finder | ADR-007 s5; `lane.ALLOWED`, `NEVER`, `DENIED_SUBMODULES`, `APP_ONLY_SUBMODULES` [code App/Runtime/_pywidget_runtime/lane.py] |
| Network | `pywidget.net.get` only (a Swift URLSession call, the same in both processes); `net.request` and every Python HTTP module are app-only | ADR-007 s2; lane.py `APP_ONLY_NET_METHODS` [code] |
| App Group writes | The function's new state and the redrawn tree, written under `run.lock` (one run per widget across app and widget) with `state.lock`'s short holds inside, before `perform()` returns; the extension never writes the mirrored scripts or the manifest | ADR-011 s7; ADR-007 s5 [code `ExtensionLane.tap`, `WidgetStateCommit`] |
| Locked phone | Buttons do nothing until the person unlocks | ADR-011 s3 [apple-page A3 there] |

</div>


When a limit is hit, nothing is lost: a run the memory margin refuses writes an `oom_guard` row and shows the badge; a
widget killed mid-run is moved to the app by its marker; either way the next drawing shows that button in its app form,
so the next tap runs in pywidget (ADR-011 s4, ADR-007 s5).

### 6a.2 How much faster


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: 6a.2 How much faster, scrolls sideways" style="--tw:960px" markdown="1">

| Path | Tap to result | Source |
|---|---|---|
| In the widget, iOS 26.0 Simulator, a one-line test widget, extension already running | `perform()` began to the widget's new drawing: **74 and 85 ms** (2 taps). Touch to `perform()` and drawing to screen: not in the log | [measure] research/inbound/widget-buttons/2026-12-03-testy-ios26-run2, 2026-12-01-g-l5-1a-ios26-pm |
| In the app, iOS 27.0 Simulator, small widget | touch to run row: cold **2735 to 3511 ms**, warm **367 to 577 ms**; app start alone 2.4 to 3.0 s of a cold tap | [measure] bench/t4774-tap-cost/2026-11-29 (section 6) |
| In the app, iOS 27.2 Simulator, the dice and coin widget | from just before the test's tap call (which itself took 0.58 to 0.61 s): state saved 2.62 s cold, 0.80 to 0.81 s warm; tree written 3.03 s cold, 1.14 to 1.40 s warm; **picture changed 3.64 s cold, 1.58 to 1.95 s warm** | [measure] documents/app/animation-premade.md "Seen on the Home Screen" (b09de6f598, job J-20261205-0741-land-chk-a5ab71-1-34b039) |

</div>


What running in the widget removes: the app's background start (about 1.8 s of the dice's cold tap, 2.62 against 0.81 s
to the saved state), and the hand-off from the app back to the widget after the run (on the dice, 0.21 to 0.81 s from
tree written to picture changed). What it keeps: iOS delivering the touch, Python's start if the widget's process is
new (63 to 137 ms in our bench), and the run itself. For the dice the run is not small: 0.33 to 0.59 s passed between
the saved state and the written tree, most likely the drawing of its 76 KB tree (the fixture
tests/widgets/fixtures/premade-trees/dice.json), which the widget would have to do too (my reading, not measured
apart).

**Expected, an estimate until measured:** for the one-line test widget, from 0.4 to 3.5 s through the app down to
about 0.1 s of our own work plus iOS's touch and redraw. For the dice, cold taps from 3.6 s to about the warm figure,
and warm taps from 1.6 to 2.0 s to roughly 1.0 to 1.3 s from the same starting point (0.6 s of it the test's tap call),
because the dice's own drawing stays. Measured nowhere yet: any tap in the widget on iOS 27, and any tap in the widget on
a phone (section 7, M1).

### 6a.3 The check: "runs in the widget", or why not

One check, built from rules that already exist, so what it says is what the widget does. For one button's function, in
this order, the first that fails is the answer (its words are DRAFT, Maren's):

1. **This build runs widgets' Python in the widget** (`WidgetLane.extensionFlag`). Else: "This version of PyWidget
   runs every function itself."
2. **The widget is not set to the app** (its `lane` in pywidget.json) and **was not moved there on this phone**
   (`.lane-demoted.json`). Else: "Moved to PyWidget", with the reason the widget's own strip gives (`LaneReadout`, T-4281).
3. **Every file the widget runs passes the lane's scan** (`lane.send_lane` over the view and each data file,
   `SendLane.runs`): allowed imports only, no app-only device or network call. Else: "Uses urllib, which only PyWidget
   has." The scan is per file, not per function, on purpose: the widget runs the whole script (the function, then the
   drawing) in one process, so a function cannot fit when its file does not. A static walk of one function's calls
   would add nothing the file scan misses and would miss computed imports, which the run-time finder catches.
4. **Memory:** the widget's measured P at most W / 2 (about 11 MB). Else: "Needs 14 MB; the widget has 11."
5. **Time:** the function's declared `timeout` plus T at most 2.0 s. Else: "Needs 2.3 s with the drawing; the widget
   allows 2.0."

Items 1 to 4 and T are exactly `BuilderPlace` (App/Builder/BuilderPlace.swift, T-6323), which the Builder already
shows for the whole widget; item 5 is `TreeButtonTap.tap`'s rule. So the check is one small Swift function over those
two (proposed name `ButtonPlace.check(widget:function:)`), with no new scanner. Where its figures come from is shown,
as ADR-007 s3 item 8 asks: "measured in the widget", "measured in PyWidget" (the Builder's Preview run),
or "Not measured yet". Until a run in the widget has measured T, the renderer keeps the button in its app form
(`TreeButtonFiles.laneT`), so the first taps go through the app even when the check passes on an estimate.

**One line:** a button runs in the widget when its widget's files pass the lane's import and call scan, its measured
peak is at most about 11 MB, and the function's declared time plus the widget's drawing time is at most 2.0 s;
otherwise it runs in pywidget, and the first failing reason is named.

### 6a.4 The Builder switch

- **Where:** on the Button block's inspector in the Builder (ADR-008 s8), and on the button's row in the widget's
  Settings section (ADR-011 s9, ADR-008 s23.2). Words are DRAFT, Maren's: "Run in the widget".
- **Shown only when the check passes.** Otherwise the row says "Runs in pywidget" and the reason from 6a.3.
- **What it sets:** the function's declared time, the switch the renderer already reads. On: the compiled
  `@widget.action(name, timeout=0.5)` (or the function's measured time, rounded up, when that is larger and still fits);
  off: the default `timeout=2.0`, which never runs in the widget. No new stored field and no format change. In a project
  written by hand the Builder does not edit the Python (ADR-008 s22.2), so the row shows the state and the line to change
  instead of a switch.
- **On does not promise.** At each drawing the renderer re-checks with the newest figures; a button that stops fitting
  is drawn in its app form, so the tap still works, just slower.

**A no-Python step for simple changes** (the card's third part): L5 s4.1 designed `WidgetOpsIntent`, a small fixed set
of state edits (set, toggle, add, cycle, toggle a member, clear; at most 8 per action) applied by Swift in the widget,
"in under 10 ms" by L5's estimate, with no Python and so no memory question. It is designed for 1.1, not built, and it
only changes state: the picture changes only if the tree already draws from that state, which nothing does yet. It does
not fit the dice (a random roll is not one of the edits).

### 6a.5 What the dice and coin widget would need

The dice already fit what can be checked without a phone: their imports pass (`lane.premade_lanes` gives `dice` no
refused import, run today with Python 3.15.0 on this Mac), and `roll` and `flip` declare `timeout=0.5`. Not known: their
P and T in the widget, never measured.

To make their taps run in the widget:
1. **The lane on in the build that is used.** For a test build: the gate build or `WK_LANE=1`. For the App Store: the
   Investors' decision (below), after the phone sitting sets W on the oldest supported phone.
2. **iOS 27:** `TreeButtonTap.RunForm.here` draws the widget's own intent on 27 for a button that passes the check, with
   the app's background intent (not the link) for one that does not; `WidgetButtonIntent` declares
   `allowedExecutionTargets [.widgetKitExtension]` on 27; test Y's "skip on 27" goes and it runs on the 27 Simulator,
   the first proof that `perform()` runs in the widget there. ADR-011 s4's "on 27+ in pywidget" gets a dated line.
3. **The dice measured in the widget:** P (cold and warm) and T on the 27 Simulator and a phone. If their drawing
   takes 0.3 to 0.6 s there as in the app, 0.5 + T fits 2.0 s.

**Is it safe?** Within the guards already built, yes: the memory margin refuses before running, a kill moves the
widget to the app, `run.lock` keeps app and widget from committing the same widget twice, and state and tree are
written whole or not at all. The worst a person sees is one tap that shows the badge, then the next tap running in the
app. What is not yet shown: the dice's memory on a phone, a tap in the widget on iOS 27, and ADR-011's device checks
(G-L5-2, step 9). **The App Store question for the Investors:** turning the lane on in the store build puts Python in
the widget's process; App Review's rules (2.5.2, 4.7) say nothing about which process runs code, and two apps of our
kind (Scriptable, Pyto) run scripts in their widgets on the Store today (L20 s1, risk rated medium only because no
ruling covers the process). The build follows as its own lines once the Investors have that question.

## 7. What only a phone can tell: measurements to run

Each on an Investor's iPhone with a TestFlight build that logs one line per step (a run-row field or an os_signpost),
read from Settings > Export measurements or a sysdiagnose. None needs the Simulator.


<div class="tbl" role="region" tabindex="0" aria-label="Table 16: 7. What only a phone can tell: measurements to run, scrolls sideways" data-n="1" style="--tw:685px" markdown="1">

| # | Measurement | How |
|---|---|---|
| M1 | A tap's full timeline: touch, app launch, Python ready, handler start and end, drawing saved, `perform()` returns, the extension's timeline call, the new picture | 10 cold and 10 warm taps on a test widget whose handler logs each step; a 120 fps screen recording gives touch to pixels; also how long the app stays awake after a tap |
| M2 | What the editor warm-ups cost a background tap | the same 10 cold taps with a test-build switch that skips them at a background launch |
| M3 | Whether reloads asked from the background count | a test build whose app asks for a reload on every background wake (Shortcuts automations through the day, plus background refresh), logging each request and each timeline call for 3 days: how many are honoured, and when they stop |
| M4 | Geofence timing | 200 m circles around two places on a commute; the crossing time (from the phone's own location log) against the app's wake and the redraw; once with pywidget swiped away; once with When In Use and a background activity session instead of Always |
| M5 | Push delivery | silent, CloudKit and WidgetKit pushes, one every 20 minutes for a day, logging arrival delay and drops, locked and unlocked (needs the relay or CloudKit first) |
| M6 | A reload asked from a notification service extension | send alert pushes; log whether and when the widget's timeline is called |
| M7 | Health wakes | steps background delivery for a day: wake times, and whether the read works while locked |
| M8 | Shortcuts triggers | set arrive, leave, NFC, message and Focus automations running "Refresh Widgets"; check each runs without asking and time to redraw |
| M9 | Focus filter | whether our `SetFocusFilterIntent` runs in the background when a Focus turns on |
| M10 | Navigation exemption | with a background-location session active, whether reloads beyond the day's budget are still honoured |

</div>


## 8. Sources

Apple pages, saved under research/inbound/apple/developer.apple.com/ (index.tsv). The four read for this task were
fetched on 12-03 for T-7073, at 9:48:12, 9:48:22, 9:48:27 and 9:48:34 PM ET.


<div class="tbl" role="region" tabindex="0" aria-label="Table 17: 8. Sources, scrolls sideways" data-n="1" style="--tw:571px" markdown="1">

| Tag | Page | Saved |
|---|---|---|
| A3 | https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md | 10-26, 1:15:53 AM ET |
| A4 | https://developer.apple.com/documentation/widgetkit/accessing-location-information-in-widgets.md | 10-26, 1:16:39 AM ET |
| P1 | https://developer.apple.com/documentation/widgetkit/updating-widgets-with-widgetkit-push-notifications.md | 10-29, 7:38:39 AM ET |
| P3 | https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities.md | 10-29, 7:39:00 AM ET |
| P4 | https://developer.apple.com/documentation/activitykit/starting-and-updating-live-activities-with-activitykit-push-notifications.md | 10-29, 7:39:12 AM ET |
| P5 | https://developer.apple.com/documentation/widgetkit/adding-interactivity-to-widgets-and-live-activities.md | 10-29, 7:39:17 AM ET |
| U | https://developer.apple.com/documentation/usernotifications/unlocationnotificationtrigger.md | 11-03, 1:21:34 AM ET |
| ARG | https://developer.apple.com/app-store/review/guidelines/ (Apple's "Last Updated: October 16, 2026") | 11-12, 3:10:10 AM ET |
| S | https://developer.apple.com/documentation/usernotifications/pushing-background-updates-to-your-app.md | 12-03, 9:48:12 PM ET (new) |
| N | https://developer.apple.com/documentation/usernotifications/modifying-content-in-newly-delivered-notifications.md | 12-03, 9:48:22 PM ET (new) |
| R | https://developer.apple.com/documentation/corelocation/monitoring-the-user-s-proximity-to-geographic-regions.md | 12-03, 9:48:27 PM ET (new) |
| H | https://developer.apple.com/documentation/healthkit/hkhealthstore/enablebackgrounddelivery(for:frequency:withcompletion:).md | 12-03, 9:48:34 PM ET (new) |

</div>


SDK files read (iPhoneOS27.1.sdk): WidgetKit swiftinterface (W:572-603, 824-831, 1338-1344, 1636-1637, 1660-1662);
AppIntents swiftinterface and swiftdoc (AI:257, 309, 3250, 3571, 3603, 10900; for section 6a, T-7153: AI:3111-3112 and 3571-3583, `IntentExecutionTargets`); ActivityKit swiftinterface (A:132-140,
466-526); BackgroundTasks BGTaskRequest.h; HealthKit HKHealthStore.h, HKObserverQuery.h, HKDefines.h; CoreLocation
CLLocationManager.h, CLLocationManager+CLVisitExtensions.h, CLMonitor.h, CLBackgroundActivitySession.h; UserNotifications UNNotificationServiceExtension.h;
UIKit UIApplication.h:443-446; CloudKit CKSubscription.h; GameKit GKTurnBasedMatch.h; PushKit PKPushRegistry.h.

Apple page requests today: 4, all saved. Left unread on purpose: Apple's Shortcuts guide (support.apple.com, outside the
ruling; M8 checks on a phone instead), CloudKit pricing and web services, Game Center's terms (each named "unchecked"
above).

## T-7406. The parked work against main, and the pair

Idris, 2026-12-23, against main db97f700c1. T-7406's work was spread over eleven parked refs. This is what each holds, so
nobody has to compare them again. How: each commit's patch was matched with the commits on main (`git patch-id`, and
`git range-diff` where the match was not exact), and its added lines were looked for in main's files today.

**In one line: fixes 1, 2 and 3 are on main (3 in the TestFlight build only); fix 4 is not, and is T-10436's; 5, 6 and 7
were never built, by decision (section 6); one piece of app code is missing and worth having, the GameKit change below.**

### The seven commits at `refs/archive/disk-clean/20261213/T-7406-idris/wt`


<div class="tbl" role="region" tabindex="0" aria-label="Table 18: The seven commits at refs/archive/disk-clean/20261213/T-7406-idris/wt, scrolls sideways" style="--tw:741px" markdown="1">

| Kept commit | What it is | On main? |
|---|---|---|
| 72a1263428 | the tap-cost test can tap a widget's own Button | on main, 03a2957487, the same patch |
| 38ade58071 | fix 4: iOS 26 Buttons run in the background | **not on main, on purpose**: T-10436's patch 00494d4ec7 holds it, and is the one to use |
| 4768251b35 | Maren's design for fix 2 (the page and its drawing) | on main, dcb033a528; only the page's date, summary and sources differ. 16 of its added lines are no longer on main as written |
| 27e35f3997 | row 2 of "Fixes, ranked" says the no-Python step is built | on main, 1673f8b02f, without its words about fix 4 |
| 49bd480682 | a rules tap that does not save leaves its Activity line and the red mark | on main, 12a9cc6a87. Replaced in part: the review (b427710a52) rewrote the lock test's wait, and since T-10073 (52995605a9) the red mark no longer reads this refusal; the Activity line stands |
| d1362a9db7 | the Builder Button's Add 1, On and off and Next with no Python | on main, 7b25bbffdc, written into `blocks/button.py`, where T-8193 had moved the Button. T-8552 (in 282893f675) added a fourth, Set to a Number |
| c0bb7f670c | the test that records the pending look | on main, 038756a038, the same patch; ec5eba9a1e ran it, b427710a52 its review's fixes |

</div>


### The other refs (all under `refs/archive/`)


<div class="tbl" role="region" tabindex="0" aria-label="Table 19: The other refs (all under refs/archive/), scrolls sideways" style="--tw:1280px" markdown="1">

| Ref | What it holds | On main? | May the ref go? |
|---|---|---|---|
| `disk-clean/20261213/T-7406-odalys/wt` (9 commits) | fix 2 and its review fixes, replayed | on main: 1673f8b02f, dcb033a528, 12a9cc6a87, 7b25bbffdc, 038756a038, ec5eba9a1e, b427710a52, df7ec2a08d, c97cf47d5c | yes |
| `disk-clean/20261214/T-7406-idris/wt-acde6526e363` (2) | the tap-cost test, and fix 4 again | the first on main (03a2957487); fix 4 as above | yes, while 00494d4ec7 is kept |
| `disk-clean/20261217/T-7406-idris/wt-13bf7e71be3d` (5) | the 12-16 work, and **00494d4ec7** | on main: 54f2976691, 29f9cc397a, 909a246fb0, 5f6be4036f; 00494d4ec7 is not | **no: it keeps T-10436's patch** |
| `parked/b2/20261213-184013-49582` (3) | a table row saying "not measured" on 12-13, and that day's load log | not on main; replaced by the 12-16 figures | yes |
| `parked/a2/20261219-144405-16373` (13) | the 12-16 work again, the After (T-7406) rows, review fixes | on main: 54f2976691 to 4edbc62522, and the review record 011cfd12; the last commit is only pictures a test redrew | yes |
| `parked/a3/20261220-005013-9072` (9), `parked/a2/20261220-150649-83209` (4) | the GameKit finding, its probe, and the first forms of the patch | the finding and the probe are brought over with this section, without the probe's lists of process IDs and launches; the patches are replaced by the one below | yes, once this section is on main |
| `parked/a/20261221-090414-91409`, `parked/a/20261221-105210-39714` (the same 4 commits, then leftovers) | the GameKit change in the app (2b02ae84f5), its review fixes (49c923de2f), and those taken out again (1899cfcf7b) | **missing and worth having**: `ops/plans/T-7406-gamekit-deferred.patch` is both in one | one of the two stays until the change is on main |
| `parked/a/20261222-235259-75636` (1) | the tap test's pair mode, `tap_pair_summary.py`, `macwatch.py`, a first form of the first table | brought over with this section | yes, once this section is on main |

</div>


Left out on purpose: the queued board notes (`ops/lane-outbox/`) and memory files in those refs, which would play old notes
back. The branches `T-7406-fix2-old` and `T-7406-fix2-split-pre8204` are fix 2 before its merge, on main as in the first row.

### Missing and worth having: GameKit loaded only when needed

`import GameKit` in App/Device/GameCenterCall.swift makes the app load StoreKit and PhotosUI at every start, a widget tap's
too ("Found (12-19)", section 6). The change moves GameKit's calls into DeferredKit, as T-7877 did for StoreKit.

**This belongs to T-10520 now** (cut what the app and its widgets load at start), no longer to T-7406.

**Not in the app.** T-9936 is committed (9e229ffac3, 12-22) and parked, not on main yet. It changes GameCenterCall.swift
and GameCenterCallTests.swift, and the patch does not apply to it (GameCenterCall.swift, checked 12-23). The rest is no
use without that file: the app would still link GameKit, and the new link check would fail the build. The patch applies
cleanly to main db97f700c1 (checked, not built there). What it is worth on a tap is not measured.

Owed by T-10520, in this order, once T-9936 is on main:

1. Apply `ops/plans/T-7406-gamekit-deferred.patch` and settle GameCenterCall.swift by hand: T-9936's look-up before a post
   (`Boards.exists`, a GKLeaderboard call) becomes a call of `DeferredGameCenter` beside `submit` and `scores`; its list of
   boards already found stays in the app, and so does its test. No `import GameKit` may be left in the app.
2. `xcodegen generate`, `test_check_deferred_links.py`, then the whole PyWidgetTests. The change without its review fixes
   passed it on 12-21 (5,450 tests, 5 skipped, 0 failures, in a parked copy). The review fixes (a sign-in whose load failed
   is asked again, and answers "unavailable") have never been built.
3. Pernille's second review: her Medium of 12-21 is what those fixes answer.
4. The app's `dyld images` mark at `app init begins`, before and after: StoreKit and PhotosUI should no longer be loaded.

T-10520's board line still names this finding by its old heading, "A lead, not a finding".

### The pair: half run on the iPhone SE on 12-24, not run on an idle Mac

T-7406 first asked for the dice's warm and cold tap before and after each fix built, on the same idle Mac. Fix 2 cannot move
the dice (their roll is Python), so there are two pairs: fix 1 (`off` against `on`) and fix 3 (`on` against `lane`).

**How T-7406 closes.** The pairs on an idle Mac were not made: by the Operator's decision of 12-24, T-7406 closes on the
iPhone SE's pair below. The run for the time to the first change on the screen is T-10617's now: its notes
(`ops/board_notes/T-10617.md`, 12-24) name the script to run and what it leaves on the phone.

**What has run, and what hasn't (12-24, Idris).** On the company iPhone SE, which is where a person meets the wait:


<div class="tbl" role="region" tabindex="0" aria-label="Table 20: The pair: half run on the iPhone SE on 12-24, not run on an idle Mac, scrolls sideways" style="--tw:640px" markdown="1">

| Part | State |
|---|---|
| Both pairs' time marks, from the touch to the new drawing returned to iOS (72 taps, 2:14 to 2:43 PM ET) | run once; the "12-24, iPhone SE" rows of section 6 |
| The time to the first change on the screen, **with the crop put right** | **never run on a phone.** The test with the right crop has been built and skips itself on the Simulator, as it should there (by T-7406's board note of 12-24; the log is not kept here); no tap has been made with it |
| The one command below | its parts have run by hand (switch, build, taps, marks, reader); the command itself only on a made-up tree and phone (`tests/test_tap_pair_summary.py`) |
| The pairs on one idle Mac, as T-7406 first asked | never run, and no longer asked for: the Mac mini was not idle (its load was read by hand, 24 to 35, while the phone's taps ran; the phone did the work, the Mac only drove it) |

</div>


**How the phone's pair is made.** One Release gate build (EditorBench scheme) serves all three sides, so nothing differs
between them but the switch: `bench/t7406-tap-wait/2026-12-24/phone-pair.patch` lets the app be opened with `T7406_SIDE`,
and `off` leaves Python's early start out, `on` keeps it and sends the Roll to the app, `lane` sends it to the widget. The
patch also turns the tap's time marks on in Release, which are otherwise in Debug builds only. It is never committed as
app code. **`on` is the App Store's route, not its build:** the App Store build has no Python in the widget compiled in, so
its Button's action goes to the app; here the same action goes to the app because the switch is off, in an extension that
still carries the lane's code. `UITests/TapPairPhoneUITests.swift` takes the sides in the order off, on, lane, lane, on,
off, and skips itself unless asked for. **Run alone without `T7406_PAIR=1` it ends with exit 65,** as every test it has
skips and `xc.sh` counts that as no test run; that is not a failure of the app and no P0. So a command that only names
the class, in the PyWidget scheme, carries `-only-testing:PyWidgetTests/EarlyPythonStartTests` beside it. The command below
needs no such companion: it sets the switch, and its EditorBench scheme holds no unit tests.

**The next run (T-10617's), in one command**, from the root, in the background, with OUT a new folder outside the repository:

```
pywidget/ios/scripts/tap_pair_phone.sh OUT
```

It puts the switch in, builds, makes the 72 taps on the iPhone SE, copies the marks and pictures off the phone, takes the
switch out of the app files again, and prints the figures. **It needs** the iPhone SE (connected, unlocked, no Medium
widget of ours on its first page) and the Mac's one Xcode slot, both free. From then it takes about 31 minutes when
`T7406_DD` names a DerivedData that holds this build already; from an empty one the build alone took about 45 minutes more
(the 12-24 trial: started 1:15 PM, first test step 2:00 PM ET). It waits up to 90
minutes for each, and exits 75 if it gets neither. Before a first change is used, open a few taps' `-before` and `-change`
pictures of each side and kind. The reader also says how much later the old crop would have read each tap.

**What a run leaves behind, and the reset.** The script says this at its start, and looks at the phone at its end.

- **The measuring app stays on the phone** after every run, a green one too, until another build is installed over it.
- **A run cut short can leave `widget-python-ios27.off` in the App Group.** The file survives a new build, and every later
  build with Python in the widget then sends a Roll through the app without a word, so its taps read as the app's.
- **A SIGKILL (`kill -9`, a Mac that goes down) leaves the switch in this copy's app files.** No script can answer one. Any
  other end takes it out. By hand, from the root:
  `git apply -R pywidget/ios/bench/t7406-tap-wait/2026-12-24/phone-pair.patch`

The phone's reset, with it unlocked and no run on it (the launch is the test's own last step; by hand it has never run):

1. Only if another build is over the measuring app already, put the measuring app back:
   `xcrun devicectl device install app --device "Company iPhone SE" OUT/dd/Build/Products/Release-iphoneos/PyWidget.app`
2. `xcrun devicectl device process launch --device "Company iPhone SE" --terminate-existing --environment-variables '{"T7406_SIDE":"clear"}' app.pywidget`
3. `xcrun devicectl device info files --device "Company iPhone SE" --domain-type appGroupDataContainer --domain-identifier group.app.pywidget --no-recurse --search widget-python-ios27.off`
   A file listed means it is still there. None listed is no proof (next paragraph).
4. Install a normal build over the measuring app. By eye: the test's Medium widget and its project "Dice and coin" may be
   left too.

**After the 12-24 run:** its last step, the app opened with the switch set to `clear`, ran at 2:42 PM ET. That step is
what says `widget-python-ios27.off` is gone. A listing of the App Group half an hour later, and another at 11:22 PM, did not
show the file, but neither is proof: the 11:22 PM listing showed only `Library`, though the app keeps `widgets/` and `log/`
in the same folder. The measuring app itself was replaced by 4:53 PM: from then on the phone's time marks hold a line only a
Debug build writes ("at-rest reading done").

**The run that never started, 12-24, 10:54 AM to 11:21 PM ET:** the command was started, waited for the phone behind another
session's run, and was stopped by hand; nothing was built or installed. On its stop the switch came out of the app files.

**The first run's first-change times were thrown out: it looked at the wrong part of the picture.** The test cut
the dice out of each screenshot by its frame in points, but a screenshot on the iPhone comes in pixels, two to a point, so it compared a strip just above the dice: the widget's top left corner with its DICE heading, and a sliver of wallpaper at its left. That strip changes only when a tumbling die
pokes into it: 13 of the 72 taps read as "never changed", and the kept pictures show the dice changed in 11 of them. The
other 59 can have read late, never early, by an amount that run can't tell. Its marks don't come from pictures and stand:
`bench/t7406-tap-wait/2026-12-24/run-1-taps.log`, `run-1-stages.jsonl` and `run-1-summary.txt`, whose figures the reader
now gives without a first change. **The older rows of section 6 are not marked:** `TapStagesTests` cuts the dice out the
same way, but on the Simulator, where the size of its change differs from tap to tap (0.46 to 2.79 in the rows kept) as
the dice's own does, while the strip gave the same 1.04 each time; the Simulator's picture size itself was not printed.

**The two taps whose dice really stayed the same** are in no figure and are two single taps. At 2:33:03 PM ET a warm Roll in
the widget (`lane`) began, had Python ready, handed its request to Python 0.9 s after the tap's call began, and left no
further mark: no answer, no saved value, no new drawing. The next marks, 9 s after the call, come from new processes. Why
is unknown (T-10514 has it); it is one of the 24 taps this run made inside the widget. At 2:33:41 PM ET a cold Roll through the app (`on`) ran, saved and was drawn
again; the dice read 2 and 2 before and after, so most likely it rolled the same faces.

Other things to know about that run: every widget the phone held was drawn again after a Roll through the app (a few test
widgets were left on it), the same for `off` and `on`; and each cold tap's app was ended by the test, not by a person's swipe.

That run's summary is made again by `scripts/tap_pair_summary.py se=run-1-taps.log --stages run-1-stages.jsonl --still
1798140783.11,1798140821.22`; the two numbers are those two taps' calls.

The rest of this section is the Mac's pair, which has not run. No task owes it; the steps are kept for whoever wants it.

**Conditions.** The Mac mini, because the MacBook takes none of these test settings and may run four jobs at once. No merge,
no host tests, no other Xcode run and no agent working on it, from ten minutes before the build to the last tap. My own
bar: 1-minute load under 4 and the processor at least 80% idle before the first run. A run during which `macwatch.py` shows
a merge, host tests, a second `xcodebuild` or a median under 70% idle is thrown away and made again. (The test itself is
work, so the bar is lower while it runs.) Nobody has seen how idle the Mac is during such a run; if the first one alone
breaks the bar, write down what was seen and set it again before comparing anything.

**Once, first.** The pair mode compiles (MacBook, J-20261223-0150-land-chk-a5ab71-3-19b8b0) but has never run. Make the first run below a trial, and `read` it before the
rest: each cold tap must say which extension it met, with no line "NOT what the test asked for" and none "NOT timed" (the
extension left no line after the touch, so the tap is "unknown" and counts in no figure).

From the root of a clean copy of main with this section, in which nothing is committed until the copy is put back.
Set the copy up as any app copy first (the link to `ios/Vendor/python`, `scripts/fetch_editor.sh --offline`). `OUT` is a
folder outside the copy. The patch adds a switch that leaves Python's early start out, so one build serves both sides of
fix 1; it was checked to apply, not built. `build` makes that build and a second one in the TestFlight configuration.

```
git apply pywidget/ios/bench/t7406-tap-wait/2026-12-22/early-python-switch.patch
(cd pywidget/ios && xcodegen generate)
pywidget/ios/scripts/tap_pair.sh OUT build
```

When both builds have ended and the Mac is quiet again, start the watch in the background, then the six runs, each a
background command of its own, started when the one before has ended. The order puts a slow drift of the Mac on every side:

```
python3 -I pywidget/ios/bench/t7406-tap-wait/2026-12-22/macwatch.py OUT/watch.jsonl 120
pywidget/ios/scripts/tap_pair.sh OUT off-1
pywidget/ios/scripts/tap_pair.sh OUT on-1
pywidget/ios/scripts/tap_pair.sh OUT lane-1
pywidget/ios/scripts/tap_pair.sh OUT lane-2
pywidget/ios/scripts/tap_pair.sh OUT on-2
pywidget/ios/scripts/tap_pair.sh OUT off-2
pywidget/ios/scripts/tap_pair.sh OUT read
git apply -R pywidget/ios/bench/t7406-tap-wait/2026-12-22/early-python-switch.patch
```

`off` against `on` is fix 1. `on` against `lane` is fix 3: the Roll through the app, as in the App Store build, against the
Roll inside the widget. Each run leaves its whole log as `OUT/<step>.full.log`, which `read` takes. A run that failed, or
passed only on `xc.sh`'s second try, is left as `.failed.log`: make it again. Making a step again sets its earlier logs
aside as `OUT/<step>.old-<time>.*`, which `read` never takes, so if the new run fails or never starts, that step is
missing until it is made. `read` refuses, with no figure, when a log stops before the test ended. Give the watch more
minutes if it ends first.

Every tap of a `lane` run must show a `widget/widget_action/ok` row; `app/...` means the roll went through the app, and
the run is no "after". A cold tap that meets a new extension with the widget's own Python has never been measured.

**Reading it.** Compare warm with warm, "cold, extension running" with the same, and "cold, extension new" with the same. The
script sorts each tap by the extension it really met. Then write the rows in the "After (T-7406)" table of section 6, with
the Mac, iOS version, commit, load and number of taps, and keep the logs' tap lines and `watch.jsonl` in `bench/`.

## T-7877. StoreKit and PhotosUI loaded on first use

Idris, 2026-12-09, T-7877 (P0; an Investor accepted it on #325, c7549361475, 6:22 AM ET 12-09). From T-7406's finding
above: on the iOS 27.0 Simulator, about 1.8 s of a cold widget tap passed before `PyWidgetApp.init`, while dyld loaded
StoreKit, PhotosUI and about 1,100 images they depend on.

**What was built.** The app's own binary no longer links StoreKit or PhotosUI. All of its code that needs them is in
a new framework, **DeferredKit** [code pywidget/ios/DeferredKit/Kit/DeferredKitStore.swift], which the app embeds but
does not link; `Deferred.store()` [code App/Store/Deferred.swift] loads it off the main thread the first time anything
asks, and every later caller gets the same load. The two sides talk through **DeferredKitAPI**
[code DeferredKit/API/DeferredKitAPI.swift], a small framework the app does link, which holds plain values only
(a transaction's id, product id, verified, revoked; a product's id and display price; the purchase result). What asks,
and so loads it: ProStore's `Transaction.updates` listener and unfinished drain, which now start when the app's first
scene becomes active instead of in `init` [code App/PyWidgetApp.swift]; the Pro screen's product, purchase and restore;
a Pro premade's gate read (`ProEntitlement.gates()`, only for a premade the bundled flag file locks); the tester
switch's AppTransaction read; the rating request [code App/RatingPrompt.swift]; and the Animation inspector's two
Photos pickers [code App/Builder/AnimationInspector.swift], which show dimmed until DeferredKit answers. Every rule
that decides Pro is where it was (ProStore, EntitlementEvidence); only the calls into StoreKit moved. The widget
extensions read StoreKit themselves as before (`#if !PYWIDGET_DEFERRED_STORE` in Shared/ProEntitlement.swift and
Shared/TesterPro.swift; the app is built with that flag).

Why this way (the options the task named, each tried on a probe first, bench/t7877-deferred/2026-12-09/probe/results.txt):


<div class="tbl" role="region" tabindex="0" aria-label="Table 21: T-7877. StoreKit and PhotosUI loaded on first use, scrolls sideways" style="--tw:1206px" markdown="1">

| Option | At launch | Launch, ms (3 rounds, interleaved) | Verdict |
|---|---|---|---|
| Linked as before ("eager") | StoreKit and PhotosUI loaded, 819 images | 1924, 2620, 1942 | the cost |
| ld's `-delay_framework` (delay-init) | not in the image list (542 images) | 1816, 1953, 1871 | **no gain**: dyld still walks their dependents at launch |
| Weak linking | loaded when present | not tried | weak only lets a library be missing |
| A cached entitlement read without StoreKit | StoreKit still linked | not tried | removes nothing: Swift links what a file imports, and the widget's gate must not trust a cache any script could write (CONTRACT.md s2) |
| **A framework embedded, not linked, loaded on first use** | **not loaded (505 images)** | **276, 274, 287** | built; the load moves to first use: 1.9 to 2.4 s on this Simulator |
| (UIKit only, for scale) | 504 images | 344, 280, 262 | |

</div>


**Purchases are not missed (Guideline 3.1.1).** The listener starts at the first active scene, which is at launch for
every launch a person sees; a launch only to run a widget's button never shows a scene and does not start it. StoreKit
keeps every transaction until a listener finishes it, and the drain of `Transaction.unfinished` at the next scene's
start picks up anything that arrived meanwhile (Ask to Buy, another device, a refund). The Pro gates a background
launch needs still read StoreKit directly, through DeferredKit (`ProEntitlement.gates()`). The app's own gates
(`ProStore.gates`), which a widget tap's routing reads at once, take the last launch's answer until the first read: as
first built they did not, and a buyer's cold tap was routed as locked (Pernille's M1, fixed below).

**Guards.** A build phase, "Deferred links check" [code scripts/check_deferred_links.py], fails any build whose app,
debug dylib or a framework they link at launch links StoreKit, PhotosUI, their SwiftUI overlays or DeferredKit itself
(one `import StoreKit` in App/ would bring the cost back silently); its tests are pywidget/tests/test_check_deferred_links.py.
`DeferredKitTests` reads the running app's own load commands for the same thing, and loads DeferredKit and draws the
Photos rows. `LaunchTimeline` now writes, right after "app init begins", how many images dyld has loaded and whether
StoreKit or PhotosUI is among them, so a phone's console shows it too.

**Before and after, the same tap_cost.sh method as T-7406's** (T-7406's `TAP_COST_DEVICE` version of the script, dfe99459b3,
pointed at each copy: bench/t7877-deferred/2026-12-09/tap_cost_t7406.sh). iPhone 17e iOS 27.0 Simulator (FCC3968B), kept
booted, Debug builds; "before" is main at 5062963a1c, "after" is this change; two runs of 4 cold and 8 warm taps on each
side, run in the order before, after, before, after (12-09 6:51 AM, 7:08 AM, 8:07 AM, 8:12 AM ET), each begun with the Mac mini's
1-min load 5.6 to 16.8 and no other Xcode run on it [measure bench/t7877-deferred/2026-12-09/before-run1/, after-run1/,
before-run2/, after-run2/; summary.txt, taps.jsonl and the app's LaunchTimeline lines in applog.txt]:


<div class="tbl" role="region" tabindex="0" aria-label="Table 22: T-7877. StoreKit and PhotosUI loaded on first use, scrolls sideways" style="--tw:960px" markdown="1">

| Cold tap, 8 taps a side | Before (main) | After (T-7877) |
|---|---|---|
| **Touch to run row** | 2965-4739, **median 3322.5 ms** (runs: 3497.5, 3106.5) | 2908-3793, **median 3068.5 ms** (runs: 3111, 2962.5) |
| Process created to `app init begins` | 1788-3518, median 2096.5 | **368-402, median 393.5** |
| Process created to "early Python start returned" | 2018-3775, median 2358 | 1979-2762, median 2097 |
| Launch to run row | median 2865.5 | median 2620 |
| Touch to launch (the harness's own part) | median 456 | median 456 |
| Warm tap, touch to row (16 a side) | 506.5, 520.5 (two runs) | 521.5, 548 |

</div>


T-7406's 2918 ms (their run log prune cut, not on main yet) is the same measure on their copy; this table's before is
main without that cut, so the two changes add, but no run here has both.

**Reading.** dyld no longer makes the app wait before its first line: `init` begins about 1.7 s sooner (2096.5 to
393.5 ms, every tap under 0.41 s), and the image count there is 599 with StoreKit and PhotosUI not loaded. But a whole
cold tap is only about **254 ms** faster in the median (3322.5 to 3068.5, 8%), because in this harness most of that
dyld work comes back right after `init`: Python's start, which used to return 0.2 to 0.3 s after `init`, now returns
1.6 to 2.3 s after it, at the same moment as before (median 2358 against 2097 ms from the process's start). A
diagnostic build (not committed) listed the images loaded between `init` and that moment, 423 of them
[measure bench/t7877-deferred/2026-12-09/diag-run1/applog.txt]: the first is the system's
`AccessibilitySettingsLoader.bundle`, then AccessibilityUtilities, Siri text-to-speech, VoiceOver, MapKit, WebKit,
HealthKit, RealityKit and, among them, StoreKit itself. That is iOS's accessibility support being loaded into the app,
very likely because the UI test drives it through accessibility (XCUITest); the same system framework graph StoreKit
pulled in at launch, it now pulls in instead, and Python's start waits on dyld's lock meanwhile. The probe app, launched
without XCUITest, loaded no such images in its first 2.4 s and kept the whole gain (274 to 287 ms against 1924 to
2620, above). So: in the tap_cost harness the change is worth about a quarter of a second; for a person who does not
use an accessibility feature that loads those bundles it should be worth most of the 1.5 to 2 s, which **no run here
measures** (it needs a tap without XCUITest: a phone, or the Simulator tapped by hand, reading LaunchTimeline's lines).
A person who does use one pays the graph either way. T-7406's marks on the iPhone SE (12-24, section 6) say what a phone
pays before `init`: 37 ms for the whole of it, with StoreKit and PhotosUI loaded; no accessibility feature was tried there.

**Tests.** The links check passed in every after build ("deferred links: StoreKit and PhotosUI are not in the
launch set") and the built app's `otool -L` shows it [measure bench/t7877-deferred/2026-12-09/links.txt]; every tap-cost
run built the whole PyWidgetTests and PyWidgetUITests targets. Python: test_check_deferred_links (7), test_rating_request_sites
(2), test_tester_pro_flag (36), tools' acknowledgements_test (106 checks) pass. Xcode: six asks of the MacBook runner,
6:46 AM to 9:05 AM ET, found no place (exit 75); the seventh, J-20261209-0946-land-chk-a5ab71-2-5165e1 at f23251d38b, ran
172 tests of DeferredKitTests, ProStoreTests, ProStoreCatchUpTests, ProStoreCatchUpForeignIDTests, ProPaywallTests,
StoreKitConfigTests, TesterProTests, RatingPromptTests, AnimationFramesTests, EditorThemeCatalogTests, FirstOpenPassTests,
ShortcutProGateTests and the UI tests ProPaywallUITests and RatingRequestUITests: 171 green, 1 red, DeferredKitTests'
own launch-link test (it read only images under the .app, and a test run loads the frameworks from the build products
folder). cdd1dd2036 fixed that filter; J-20261209-1010-land-chk-a5ab71-1-48d6e4 ran DeferredKitTests green.

**Review fixes (Pernille, on f23251d38b).** M1: the Pro entitlement read starts at the first active scene (about 3.6 s
after `init` in the bench), but a widget tap's routes read `ProStore.shared.gates` the moment the link arrives
(WidgetTapRouting's Pro copy Page, ConsoleModel.openProjectFile's Pro copy lock), so a buyer's cold tap was routed as
locked. Now every answer a read gives is kept in one Keychain item of its own service, `app.pywidget.pro-grant`
(`ProGrantCache` [code App/Store/ProStore.swift]), and until this process's first read the gates take it; the first
read replaces it (a refund since the last launch locks then, and the widgets reload). Not on the launch or tap path:
one Keychain read, no StoreKit. Not UserDefaults or the App Group, which user Python can write (CONTRACT.md s2), and
the Python keychain module reaches only its own service (`pywidget.secrets`). The Pro row, the Pro screen and Restore
still read the read's own answer, never the cache. L2: a read that cannot reach StoreKit (DeferredKit did not load)
was "no Pro"; it is now unknown and changes nothing (ProStore keeps what the gates had; `ProEntitlement.current` in the
app answers the cached one); the listener tries DeferredKit twice, 1 s apart, then is cleared so the next active scene
tries again; the Photos rows try twice and then say under the dimmed rows that photos cannot be opened right now
(words marked DRAFT for Maren). Tests: Tests/ProColdStartTests.swift (a cached buyer's gates open before any read; a
cold tap's file open of a Pro copy opens for a buyer and asks for Pro otherwise; the first read replaces the cache;
unknown changes nothing; the listener's two tries and the next start's; the retry; the Keychain item).
J-20261209-1052-land-chk-a5ab71-3-1516d0 at cdf4c62d with these fixes: 179 tests of the classes above plus
ProColdStartTests (7), ProPremadeCopyTests, ProThemeSwatchTests and ProEditLockTests, 0 failures (the two UI test
classes were not in this run). The mutants named at the top of ProColdStartTests were not run.

**Second review fixes (Pernille, on 83e25410a8).** M: the Keychain item outlives `clearTransactions()` and an uninstall on
the Simulator, and no test can reach it, so a UI test that bought Pro left the next test's app unlocked until its first
StoreKit read. Every UI test launch (`XCUIApplication.pywidget`, `forgetPro` on by default) now sets PW_PRO_GRANT_RESET=1,
and a Debug app deletes the item in `PyWidgetApp.init` before anything reads the gates (`ProGrantReset` [code
App/Store/ProGrantReset.swift]). A Release build has neither the key nor the delete: pywidget/tests/test_pro_grant_reset.py
compiles that file both ways and runs each with the variable set (5 tests; with `#if DEBUG` turned to `#if true`, 2 fail).
L: a Keychain read that fails (locked since start) was read as "not bought" and kept, and the first StoreKit read then
wrote that over the buyer's item. Now it is unknown: the gates say no for that moment but keep nothing, the next ask reads
the item again, only StoreKit's own answer is ever written, and `launchGrant` follows the item only when a write took.
L: the Photos rows' "can't be opened" line and its two tries have a hosted-view test (DeferredKitTests).
J-20261209-1117-land-chk-a5ab71-2-4085bc at 8c48af65: 121 tests, 1 skipped (ProPaywallUITests' review screenshots), 0
failures, including ProColdStartTests (13), DeferredKitTests (7), ProStoreTests, ProPaywallTests, TesterProTests,
UITestLaunchScanTests and the four Pro and rating UI test classes. The Swift mutants named in ProColdStartTests were not run.

**Open.** Pernille's look at the second fixes before TestFlight (Commandment 13). The phone figure (M1). The widget extensions still link StoreKit for their own Pro gate; their cold start on
the iOS 27.0 Simulator pays the same dyld cost when iOS redraws a widget after a tap (step 7 of the table above), not
measured here. The rating request and a first Pro screen now wait for DeferredKit's load the first time (1.9 to 2.4 s on
this Simulator, in the background; the listener's start at the first active scene usually has it loaded before a person
gets there).

## Random pick in the widget

Idris, 2026-12-12, from 1:10 PM ET, T-8217. From Evan's build 18 export files on #505 (c7630382638, 1:19 PM ET
12-11). The question is the one our correction on #505 (c7632945589, 3:02 PM ET 12-11) promised to check: can a roll
of the dice or a flip of the coin be a `state_action` rule that the widget applies in Swift, as count, flip and next
item have been since T-7406 fix 2? No
app code was changed and no Simulator was run for this section. Every figure comes from a file named beside it.

**Short answer: no, not as a state rule.** Drawing a random face in Swift is easy. The problem is the picture.
Python bakes the Dice and Coin look into tree.json, and nothing in the renderer redraws a die or a coin from
state.json. On Evan's phone a premade Dice tap already runs in the widget in about 75 ms, so the most a Swift rule
could save there is about 70 ms of the roughly 2 s he feels. It would cost about 3 to 4 working days, and the
Dice and Coin look would have to give somewhere. The next step is reading build 20's export (T-8212), not this build.

**1. Where a Dice tap's time goes today (build 18, Evan's iPhone 15).** Premade Dice's runs file
[measure research/inbound/505/20261211T181908-runs-pywidget.premade.dice.jsonl]: on 12-11 from 9:26 to 9:29 AM ET,
16 taps ran in the widget (`lane` widget, `trigger` widget_action) in 60 to 79 ms, median 75 ms. One more ran in a
freshly started widget process in 167 ms. A rules tap took a median of 1.7 and 2.9 ms in T-6888's two runs
(documents/app/widget-buttons.md, "Instant feedback"). Swapping the run for a rule therefore saves about 70 ms on a
warm tap and about 165 ms on a cold one. Everything else in the 2 s happens either before `perform()`'s first line
or after the run ends [code Widget/WidgetButtonExtensionIntent.swift:62-77]. The rules path and the Python path return
at the same point, and WidgetKit reloads after both. That reload does not run Python again for Dice:
`LaneRerunRule` reruns only when the tree's own ask has come [code Widget/PyWidget.swift:99-105], and Dice asks for no
reload (`ReloadPolicy.never`, widgets/premade/dice.py:417-419). Which part of the remaining time is iOS's
(touch to `perform()`, the wait before WidgetKit asks, timeline to screen) and which is our provider (`timeline_ms`,
which includes reading the 76 KB tree) is exactly what T-8212's `taps-<id>.jsonl` splits. That timing is in build 20
(internal TestFlight, 8:42 PM ET 12-11). No build 20 export has arrived: `research/inbound/505/` holds only the three
build 18 files. **If the split puts the time in iOS's stretches, a Swift rule cannot reach it.**

One more part of the 2 s is ours, and on purpose. The tumble and the flip each play for 0.6 s
(`TUMBLE_SECONDS`, `FLIP_SECONDS`, dice.py:177-178), counted from the moment the new timeline entry reaches the
screen [code Shared/Animation/TapFlipbook.swift:33]. The result face shows only at the end of that animation. If
"touch to the new face" means the landed face, 0.6 s of Evan's 2 s is the animation itself. This is not checked: it
needs Evan to say whether he sees the tumble.

**2. The random draw in Swift: easy, and the tests can stay seeded.**
- The rule set has five ops: set, toggle, add, cycle and clear [code Shared/WidgetStateOps.swift:22-29]. None of
  them picks at random.
- A roll would need a new op, for example `roll(key, count, sides)`, that writes a list of `count` faces from 1 to
  `sides`. A flip would need `pick(key, from)`, plus a way to copy `coin` into `coin_was` first, as the handler does
  (dice.py:139-144).
- Each new op has to go into Swift (`read` and `apply`, WidgetStateOps.swift:44-135), into Python's mirror
  (`_op_problem`, `_apply_ops`, `ui.Op`, python/pywidget_ui/__init__.py:3195, 3254, 3288), and into the shared
  vectors in tests/fixtures/state-ops-vectors.json.
- Deterministic tests: `apply` would take an injected `RandomNumberGenerator`, which is the system generator in the
  widget and a scripted one in tests. The faces would be drawn by the same rejection step dice.py already uses
  (`_Urandom.randint`, dice.py:67-77), on 32-bit draws, rather than `Int.random(in:using:)`. Then one list of draws in
  the vectors file gives the same faces in both readers. Python's host tests keep their existing hook (`RANDOM`,
  dice.py:64; test_premade_dice.py:78-109).
- `count` and `sides` come from the Page's settings file (dice.py:131-136). They would be written into the rule when
  the tree is drawn. The app already redraws when the Page changes, so that part holds.

**3. Keeping the look: this is the cost.**
- What Dice and Coin show is drawn by Python into tree.json at the run:
  - every die's pips or outline;
  - 14 tumble frames, whose passing faces come from a hash of the press count (`_mix`, `tumble_values`,
    dice.py:182-195);
  - 15 coin frames, whose faces and widths depend on the face before the flip and the face after it (`flip_pose`,
    dice.py:216-229);
  - "Total 8", "Heads", and the VoiceOver line (`describe`, dice.py:402, 718).
- Each flipbook replays when its `play` value changes, and Python writes the press count into that value
  (dice.py:286, 319).
- The only view that reads state.json when the widget draws is a `state` Text [code Shared/WidgetStateRules.swift:137-163;
  Widget/PyWidget.swift:260-261].
- So after a Swift roll, state.json would hold the new faces, but the widget would draw the old tree: the same dice,
  no tumble, the old total. Keeping the look needs all four of these, none of which exists:
  1. A tree node that chooses its child by a state value, with every possible face drawn into the tree ahead of the
     tap.
  2. A flipbook whose `play` comes from a state key.
  3. A total and a VoiceOver line read from state.
  4. Tumble frames that no longer depend on the result. This changes the look: every roll would tumble through the
     same faces.
- The coin is worse. Its frames depend on both the old face and the new one, which gives six flipbooks of 15 frames
  instead of one.
- The size check rules out drawing it all ahead. The largest Dice tree is 127,889 B (T-6575's worst case, worked by hand) against the 128 KB test
  (test_premade_dice.py:430-460). The test's own comment says the frame counts give way until the extension's memory
  with this tree is measured (T-5795).
- The alternative is to move the tumble and flip math into Swift and draw Dice natively. That is a second renderer for
  one premade, which the design avoids (one tree, one renderer).
- Both routes are new viewtree schema kinds and renderer work. That is far more than a new op.

**4. Where it would matter: the App Store build, not build 18.** The internal builds are all gate builds with the
Python lane on (T-8088), so Dice already runs in the widget there. In a build with the lane off, which today is every
build that can reach the App Store (6a.1), the Dice button works differently. On iOS 18 to 26 it is a link that opens
pywidget. On iOS 27 it starts the app in the background: 0.4 to 3.5 s on the Simulator (section 6). A rules tap runs
in the widget on every iOS from 18, lane or not [code Shared/TreeActionButton.swift:196-198], so in that build a Swift
roll would remove the app from the tap entirely. That is the only case where this build pays off, and it waits on the
Investors' lane decision for the store build (6a.5).

**5. What it would cost, if built anyway** (one engineer; each step is app code, reviewed before TestFlight):


<div class="tbl" role="region" tabindex="0" aria-label="Table 23: Random pick in the widget, scrolls sideways" data-n="1" style="--tw:683px" markdown="1">

| Step | Work | Hours |
|---|---|---|
| 1 | `roll`, `pick` and a copy op in WidgetStateOps and pywidget_ui, the injected generator, vectors in both readers | 4 to 5 |
| 2 | A state-chosen node and a flipbook `play` read from state: viewtree.schema.json, pywidget_ui and its .pyi and API.md, TreeView, Builder preview, tests | 8 to 10 |
| 3 | Total and VoiceOver line from state (a `state` Text with a prefix, an accessibility label from state) | 2 to 4 |
| 4 | dice.py redrawn in the new form, under 128 KB (fewer frames, or a simpler coin flip, with Maren's eye on the look), its 551-line host test, DicePremadeTests, DiceFlipbookTests, DiceTapFreshInstallTests, the seen UI test | 8 to 12 |
| 5 | Simulator seen run (tap to landed face), screenshots, review and fixes | 3 to 4, plus queue waits |
| | **Total** | **about 25 to 35 hours, 3 to 4 working days** |

</div>


**Recommendation.** Do not build it now.
1. Read build 20's export first (T-8212), so we know whether the remaining time is in iOS's stretches or in our
   provider.
2. If `timeline_ms` is large, the cheaper levers are a smaller Dice tree (fewer frames) or a shorter tumble.
   This is an option for Maren, not a finding.
3. If the Investors keep the lane off for the App Store build, this build is the way to keep Dice off the app there.
   It becomes worth its 3 to 4 days then, and only then.

No board line was added. The trigger for one is either of the two decisions in the recommendation.

## T-8943. A widget redraws at once after a tap: the stages, the fixes, the figures

Idris, 2026-12-14 (12:00 AM to 4:30 AM ET). Asked by an Investor #503 (c7687803343, 11:40 PM ET 12-13): "Investigate all
methods to make this as lightning quick as possible so a tap not only runs the code quickly but actively refreshes
quickly ... ideally be added in the next build and applied to all of the active premades and as a general fix to the
widget rendering." **Status (12-16): measured, two cuts made, and the Simulator's Before and After read on the same Mac
(the last tables): about 0.3 to 0.35 s of ours off every dice tap.**

**How it was measured.** Each tap is timed from the touch (the call of XCUITest's `tap()`, which itself takes 0.45 to
0.6 s to return) through one line per stage that the app and the widget extension each write on one millisecond clock
(`Shared/TapStages.swift`, Debug builds only; a Release build writes nothing), to the first screenshot that shows the
widget changed (`UITests/TapStagesTests.swift`, `scripts/tap_stages_summary.py`). The picture's time is the middle of the
span between the last unchanged shot and the first changed one, which is 160 to 180 ms wide, so it is good to about
plus or minus 85 ms. Runs: the MacBook runner's iPhone 17e Simulator, iOS 27.2, through `tools/xc_run.sh --local` (the
job's own xcodebuild log carries the lines; ops/evidence/T-8943/). The Mac mini's load kept every run of its own at exit
75 all night, so no figure here is from the Mac mini. The runner carries no setting of ours, so the test is switched on by
a constant flipped in the job's working tree, never committed.

**Correction, T-9119 (12-14): the jobs below that say "with the lane compiled in" had no lane compiled in** (the runner's job takes no build setting; section "T-9119" at the end). Every dice figure in T-8943's tables is the App Store configuration's app path, as its own text half-says.

**Which build is "the next TestFlight build".** Every internal TestFlight build has the lane compiled in and
WidgetPython's switch on, so on iOS 27 a button whose function fits runs its Python **inside the widget**; the App Store
configuration (lane off) wakes the app in the background (section 6). The jobs for the dice with the lane compiled in
(`PYWIDGET_LANE_FORCED`, `J-20261214-0228`, `-0340`) never got the dice into the widget: the test waited 60 s for a run of
the widget's own and saw none ("widget-lane renders: 0 before, 0 after"), so the dice's taps ran in the app, as the App
Store's do. Two more jobs with the gate build's flag (`PYWIDGET_LANE_GATE`) are queued (see the last table). So **every
dice figure below is the app path (iOS 27's background intent)**, and the counter and toggle, whose taps are rules the
extension applies with no Python, are the same in both builds.

**No premade is a counter or a toggle.** None of the 20 premades declares a `state_action` (widget-buttons.md, "Instant
feedback"); the ones with taps are Dice and coin, Dot, Tic-tac-toe, Checkers and Chess, all Python. The counter and the
toggle here are rules widgets written for the test (the Builder's "Add 1" and "On and off" make them), the nearest thing
to "a tap whose effect is a saved value".

### Before: where a tap's time goes (medians, ms after the touch call, J-20261214-0228, iOS 27.2 Simulator)


<div class="tbl" role="region" tabindex="0" aria-label="Table 24: Before: where a tap&#x27;s time goes (medians, ms after the touch call…, scrolls sideways" style="--tw:1419px" markdown="1">

| Stage | Counter (rules, extension), 10 taps | Toggle (rules, extension), 10 taps | Dice, app path, warm, 6 taps | Dice, app path, cold, 4 taps |
|---|---|---|---|---|
| Intent starts (`perform()` begins) | 282 to 297 | 285 to 288 | 421 | 2,377 (the app's start: 1,970 ms from process creation) |
| Action read, Python ready, request built | no Python | no Python | +46 | +48 |
| The handler (Python) | the rules, 3 to 5 | the rules, 3 to 4 | 31 | 74 |
| The drawing checked (**the schema check**) | none | none | **154 (range 743 to 988 ms in all)** | **289** |
| The drawing written, reload asked, row written | none | none | 2, 0, 5 | 3, 5, 9 |
| `perform()` returns | +0 to 1 | +0 | +2 | +2 |
| iOS asks the extension for the timeline | **+178 (iOS's)** | **+177 (iOS's)** | +169 | +2,451 (the app was cold) |
| The extension answers (reads and decodes tree.json) | +3 | +4 | **+49** (a 76 KB tree) | +47 |
| The new picture seen | +277 to 296 | +298 | +321 | +334 |
| **`perform()` begins to the picture** | **466 to 488** | **487 to 488** | **886 (856 to 1,167)** | 3,307 (1,088 to 6,188) |

</div>


What this shows:

1. **A rules tap is already as quick as ours can make it**: our part, the rules, is 3 to 5 ms and `perform()` returns
   at once. The 466 to 488 ms from `perform()` to the picture is almost all iOS's: 178 ms before it asks the extension
   for the timeline, a 3 ms answer, then about 300 ms until the screen changes (about 80 ms of that is this test's own
   screenshot reads). Nothing in our files moves those stretches; the one thing tried (asking for the reload ourselves
   as the drawing is written, below) has no drawing to wait on for a rules tap.
2. **A Python tap's biggest stretch of ours is the drawing's check, not Python**: the handler is 31 ms, and the tree
   check in `RunResultSink.finish` is **154 ms warm and 289 ms cold** on the dice's 76 KB tree: five times Python. It is
   the same stretch the lane's in-widget tap passes through (same sink), and every premade and every widget a person
   writes pays it on every run. This is what T-8212's 340 to 600 ms "inside `perform()`" was.
3. **Cold taps are the app's start**: 2.0 to 2.3 s from process creation to `perform()` on this iOS 27 Simulator, the
   loader cost found in T-7406 (the phone's is not known; M1).
4. The extension's own read of the 76 KB tree is 49 ms (the rules widgets' tiny tree 3 ms), and a Roll lays out 29
   flipbook frames, so a lighter dice drawing would shorten it. That is the dice's look (Maren and the Investors', creative
   identity), so it is a proposal here, not a change (section 6a, the T-8088 arithmetic).

### What was built, in order of gain

1. **The drawing's check reads the schema and the tree as Swift values** (`ViewTreeSchema.isValid`; the cut for stretch
   2). The checker cast every schema keyword of every `oneOf` alternative on JSON values, and each alternative that did not
   match went on to check the node's whole subtree. `isValid` now compiles the schema once (`Fast`, `FastNode`) and reads
   the tree once (`J`); `errors(_:)` still lists every problem, unchanged. Host figures (the same code, `-O`, Mac mini
   load 100 to 150, best of 3; ops/evidence/T-8943/schema-validate-bench.txt):


<div class="tbl" role="region" tabindex="0" aria-label="Table 25: What was built, in order of gain, scrolls sideways" style="--tw:493px" markdown="1">

   | Premade tree | Size | Before | After |
   |---|---|---|---|
   | Dice and coin | 76 KB | 1,527 ms | **39 ms** |
   | Dot | 47 KB | 1,225 ms | **21 ms** |
   | Chess | 26 KB | 822 ms | **14 ms** |
   | Checkers | 26 KB | 596 ms | **16 ms** |
   | Weather (a widget with no taps) | 33 KB | 543 ms | **29 ms** |
   | Tic-tac-toe | 10 KB | 361 ms | **3 ms** |

</div>


   The host runs are slower than the Simulator's 154 ms in absolute terms (the Mac was at load 100 to 150), so read the
   ratio, about 30 to 40 times, not the milliseconds. The verdicts are held together by the existing schema tests, a
   test over every golden and schema-invalid fixture, a seeded mutation test, and a host differential run of 750 mutations
   of five premade trees with 374 refused trees and **0 disagreements**
   (`ViewTreeSchemaCheckTests.testIsValidGivesTheVerdictOfTheFullListOnEveryFixture`,
   `.testIsValidAgreesWithTheFullListOnSeededMutationsOfATree`). It applies to **every premade with taps and to every
   widget**, because it is the one check every run's drawing passes (`RunResultSink.finish`), in the app and in the
   extension alike.
2. **(Built, then taken out in T-9119 after Pernille's review.) A tap in the widget asked for the reload as its drawing was
   written** (`ExtensionLane.tapSink`, `reloadTimelines(ofKind: "PyTreeWidget")`). Apple's page says the system reloads the
   widget when `perform()` returns, and in J-20261214-0654's dice tap the ask came at 552 ms and `perform()` returned at
   559, so the most it could gain was 7 ms. It also cost: `reloadTimelines(ofKind:)` reloads every widget of the kind, and
   that job's Python taps show 2 to 3 timeline asks each against 1 for the counter and toggle taps, which ask for no
   reload. The extra asks are ours. The tap's sink is the lane's own again; the system's reload on return is the only one.
   No same-configuration A/B was run to show a gain, so none is claimed.
3. **A draw parses tree.json's `actions` once, not twice** (`TreeButtonFiles.read`): the dice's 76 KB tree was parsed
   twice for every drawing, for the declared timeouts and for the rules-only functions. Not timed.
4. **A run's reload asks only for the kinds that can draw the widget** (`WidgetWriter.reloadDrawnKinds(forWidget:)`): the
   second extension (location) is no longer woken by a tap on a widget that declares no location. Not timed.

5. **(12-16) The tree's decode reads the parsed bytes, not a guess per node** (`JSONValue.Parsed`, `ViewTreeDocument.decode`).
   Every draw in the extension (`TreeFile.read`) and every tap's action lookup (`WidgetActionSigning.candidates`, from
   `WidgetButtonTap.resolve` and, in the widget, `WidgetStateRules.rules` first) decode the whole tree.json into
   `JSONValue`s, and `JSONValue.init(from:)` found each node's kind by asking the decoder for a Bool, a number, a string and
   a list in turn, every wrong guess a thrown `DecodingError`: four for each object, two for each string. The tree is now
   parsed once by JSONSerialization (the parser the drawing's check uses) and each view converted from it in one pass,
   found by the decoder's coding path; a value holding a number with more digits than a Double carries (an
   `NSDecimalNumber`) is left to the decoder as before, so the two premade trees that hold such numbers, Weather and Steps, gain least. Host figures (Mac mini, best of 5,
   ops/evidence/T-8943/tree-decode-bench.txt, its source beside it):


<div class="tbl" role="region" tabindex="0" aria-label="Table 26: What was built, in order of gain, scrolls sideways" style="--tw:822px" markdown="1">

   | Premade tree | Size | Before, -O | After, -O | Before, -Onone | After, -Onone |
   |---|---|---|---|---|---|
   | Dice and coin | 76 KB | 84 ms | **6.7 ms** | 99 ms | **7.9 ms** |
   | Dot | 47 KB | 28 ms | **4.2 ms** | 33 ms | **5.3 ms** |
   | Chess | 26 KB | 22 ms | **2.4 ms** | 21 ms | **2.6 ms** |
   | Checkers | 26 KB | 21 ms | **1.9 ms** | 22 ms | **2.4 ms** |
   | Tic-tac-toe | 10 KB | 6 ms | **0.8 ms** | 6 ms | **1.0 ms** |
   | Weather (a widget with no taps; it holds long decimals) | 33 KB | 20 ms | **12.3 ms** | 17 ms | **14.8 ms** |

</div>


   The values are equal on all 23 premade trees (the bench) and on every premade tree and golden in
   `TreeDecodeQuickTests`, which also holds true against 1, false against 0, null, a 50-digit number, nesting and escapes. A host run of 1,380
   seeded mutations of the 23 trees (ops/evidence/T-8943/tree-decode-mutations.txt) gave 555 equal decodes, 825 refused by
   both and **0 disagreements**; a second run of 4,600 mutations inside the views alone gave 4,543 equal, 57 refused by both,
   **0 disagreements**.
   It applies to every widget, premade or not, on every draw, and to every tap's lookup in the app and in the widget.

**Tried and left (with the reason).** An explicit reload from a Python tap in the widget (item 2: at most 8 ms, and more
timeline asks). `invalidatableContent` for a pending look: iOS 27.2 draws none on the Home Screen
(T-7406; no evidence file holds this, see "Slice 12-20", item 1). Asking for a reload from a rules tap: nothing is written that the system's own reload would not read.
Python in the extension for the store build (the lane decision): not built, as asked; it went to the Investors as card #533 (answered B, 12-14; see the owners after "Seen (12-19)").

**Python in the extension on iOS 27 for the App Store build (written for the Investor card, #533; not built).** It is built and on in
every internal TestFlight build, behind the WidgetPython switch (T-7878). What it gains in the build that reaches the App
Store, from the measured switch-on and switch-off runs in widget-python.md (iOS 27.0 Simulator, a counter-like "Add",
12-09): touch to the new value saved **129 ms median** in the widget against **2.54 s** with pywidget closed and 159 ms
with pywidget already awake. The cost is the Investors' question: Python in the widget's process, a memory limit of
about 11 MB per run on the one phone measured (6a.1), and App Review risk rated medium in L20 only because no ruling
covers the process.

**Apple's public pages** (research/inbound/apple/; fetched 2026-12-14 12:07 AM ET one at a time, 5 s apart, and the
10-29 copy of "Adding interactivity to widgets and Live Activities"): `WidgetCenter.reloadTimelines(ofKind:)` ("Reloads
the timelines for all widgets of a particular kind": no call reloads one placed widget); `AppIntent.perform()`;
`Toggle(isOn:intent:label:)`; "When you return from the `perform()` function, the system reloads the widget's timeline",
"Interactions with a toggle or button always guarantee a timeline reload", "Make sure any code that's necessary for the
timeline update runs before you return from `perform()`". Our drawing is written before `perform()` returns in every
path; no page promises that a reload asked earlier is drawn earlier.

**The After run (12-16), Before and After on the same Mac, 46 minutes apart.** Both are MacBook runner jobs on its iPhone
17e Simulator, iOS 27.2, the App Store configuration (the dice's tap runs in the app; the counter and toggle are rules in
the extension), with the same test, 2 cold and 3 warm taps of each widget. **After** is today's main with the tree-decode
change (item 5), job `J-20261216-0035-land-chk-a5ab71-2-24a70c`. **Before** is the same tree with the two timed cuts (items 1
and 5) undone in the working tree for the job only, items 3 and 4 kept, and the new test held out (`ViewTreeSchema.isValid` as the full list, as before item 1, and
TreeTimeline.swift as on main, the old decode), job `J-20261216-0045-land-chk-a5ab71-1-30d2cc`; never committed. That undone check times the same as the code before
any T-8943 change on the host (ops/evidence/T-8943/before-flip-check.txt), so it is the original check; its 290 ms
against J-0228's 154 is the run and the drawing, not the flip. Medians,
ms after the touch call; the dice's drawing was 47 to 48 KB in these runs. Taps, per-tap lines and summaries:
ops/evidence/T-8943/plain-before-1216* and plain-after2*. "iOS asks the extension for this widget" is the ask
for the tapped widget's own id (the summary script's first ask can be another placed widget's). A first After try,
`J-20261216-0020-land-chk-a5ab71-6-339833` (main alone), failed before any tap: the Home Screen's Add Widget sheet never
appeared (WidgetKitCheckTests.swift:4082 and :4095, twice; plain-after-1216-placement-failed.log), so it gave no figures.


<div class="tbl" role="region" tabindex="0" aria-label="Table 27: What was built, in order of gain, scrolls sideways" data-n="6 8" style="--tw:1853px" markdown="1">

| After (T-8943) | Dice warm, Before | Dice warm, After | Dice cold, Before | Dice cold, After | Counter, Before | Counter, After | Toggle, Before | Toggle, After |
|---|---|---|---|---|---|---|---|---|
| `perform()` begins | 418 | 619 | 2,475 | 2,350 | 277 | 288 | 272 | 281 |
| action found in the tree (a decode) | **480** | **626** | **2,517** | **2,376** | - | - | - | - |
| rules answered | - | - | - | - | 280 | 291 | 276 | 283 |
| Python ready | 481 | 627 | 2,523 | 2,378 | - | - | - | - |
| request built | 483 | 629 | 2,532 | 2,388 | - | - | - | - |
| Python answered | 516 | 659 | 2,619 | 2,463 | - | - | - | - |
| drawing in hand | 517 | 661 | 2,624 | 2,468 | - | - | - | - |
| drawing checked | **807** | **698** | **2,933** | **2,512** | - | - | - | - |
| drawing written | 808 | 699 | 2,935 | 2,513 | - | - | - | - |
| reload asked | 808 | 699 | 2,945 | 2,520 | - | - | - | - |
| row written | 814 | 705 | 2,954 | 2,526 | - | - | - | - |
| `perform()` returns | 815 | 706 | 2,955 | 2,527 | 280 | 291 | 276 | 284 |
| iOS asks the extension for this widget | 1,030 | 846 | 4,284 | 3,571 | 466 | 416 | 437 | 395 |
| the extension answers (reads and decodes the tree) | **1,080** | **858** | **4,334** | **3,585** | **470** | **420** | **441** | **399** |
| timeline returned (Debug's own second read) | 1,123 | 864 | 4,376 | 3,591 | 471 | 422 | 442 | 400 |
| first changed screenshot | 1,502 | 1,107 | 4,727 | 3,909 | 760 | 579 | 549 | 559 |
| `perform()` begins to the picture | **1,090** | **488** | **2,252** | **1,560** | **484** | **291** | **277** | **278** |
| 12-21 probe, Toggle look (Mac mini, iOS 27.0, gate; ms **from the touch**, middle of the shot): first change on the tapped face | - | **807** (798-824; the first shot the test can take) | - | 795, none | - | none on 4 of 5 | - | not read |
| 12-21 probe: the new drawing (the next step in the picture) | - | 1,492 (1,475-1,731) | - | none in 2.4 s, 1,495 | - | 904 (778-1,252; 4 of 5 taps) | - | not read |
| 12-21 probe: `perform()` begins / returns / iOS asks for the tapped widget (medians) | - | 360 / 504 / 1,027 | - | 522, 368 / 889, 520 / 1,542, 1,059 | - | 123 / 128 / 708 (all 5) | - | - |
| 12-21 seen run, Button as shipped (same Simulator, gate) | not run: exit 75 twice in the queue (slice 12-21) | | | | | | | |

</div>


Our own stretches of the dice's tap, Before to After (warm; cold in brackets):


<div class="tbl" role="region" tabindex="0" aria-label="Table 28: What was built, in order of gain, scrolls sideways" style="--tw:644px" markdown="1">

| Stretch | Before | After | The cut |
|---|---|---|---|
| `perform()` begins to the action found (a tree decode) | 62 ms (42) | **7 ms** (26) | item 5 |
| The drawing's check | 290 ms (309) | **37 ms** (44) | item 1 |
| iOS's ask to the extension's answer (a tree decode) | 50 ms (50) | **12 ms** (14) | item 5 |
| The answer to the timeline's return (a second decode, Debug builds only) | 43 ms (42) | **6 ms** (6) | item 5 |
| `perform()` begins to `perform()` returns, in all | 397 ms (480) | **87 ms** (177) | items 1 and 5 |

</div>


What this shows, and what it does not:

1. **Ours is cut by about 0.3 to 0.35 s on every dice tap**: warm, 253 ms off the check, 55 off the action lookup and
   38 off the extension's read (cold: 265, 16 and 36), plus about 37 off a read only Debug builds make. Python itself is
   30 to 33 ms warm in both runs; `perform()` now returns 87 ms after it begins on a warm tap, against 397.
2. **The touch-to-picture figures moved more than our stretches, and not only for the dice.** The dice's `perform()` to
   the picture went from 1,090 to 488 ms warm and 2,252 to 1,560 cold, but the counter, whose path neither cut touches
   in any way that costs more than a few ms (its tree is tiny), went from 484 to 291 ms, all of it after the extension
   had answered, in iOS's drawing; the toggle stayed at 277 and 278. So about 0.2 s of the dice's drop is this
   Simulator's own run-to-run spread in iOS's part, and **the fair figure of the cuts is the 0.35 s of ours**, not
   the 0.6 s end to end. On a phone in Release the decode costs are smaller in milliseconds (host -O figures in item 5)
   but in the same proportion.
3. **What stays is iOS's and the dice's look**: 110 to 215 ms on a warm tap from `perform()` returning to iOS's ask
   for the widget (1.0 to 1.3 s on the dice's cold taps), and 240 to 380 ms from the timeline's return to the first
   changed screenshot for the dice (its 29-frame flipbook; 110 to 290 ms for the rules widgets), plus, on a cold tap,
   the app's start (1.7 to 2.1 s more before `perform()` than a warm tap on this Simulator, T-7406's loader cost).
4. The counter and toggle (rules in the extension, no Python) are as quick as before: rules 3 ms, `perform()` returns at
   once, the extension answers in 4 ms.

The 12-14 runs agree with the per-stage cuts: J-20261214-0411 (item 1 only, an earlier version of the test) had the
check at 35 ms, the action lookup at 45 ms and the extension's read at 51 ms; today's After has 37, 7 and 12.

**Seen (12-19).** The seen check, on the Mac mini's iPhone 17e Simulator (iOS 27.0), App Store configuration
(`scripts/tap_stages.sh <out> <udid> plain`, branch personal/a3 at 5b1ee8a825, which contains the decode cut
2637690f67), 2 cold taps (app stopped) and 3 warm of each, from 4:34
to 4:42 PM ET; the screen was recorded the whole time (`simctl io recordVideo`). Seconds from the touch call to the first
screenshot that shows the new drawing; the recording's own first change after the button's press look agrees within
0.2 s. Every figure includes the 0.5 s the test's `tap()` takes to return.


<div class="tbl" role="region" tabindex="0" aria-label="Table 29: What was built, in order of gain, scrolls sideways" style="--tw:858px" markdown="1">

| Seen, 12-19 | Cold | Warm |
|---|---|---|
| Dice and coin (premade, the app runs the Python) | **5.73, 6.69** (recording 5.75, 6.66) | **1.53 to 1.62** (recording 1.38 to 1.53) |
| Counter (rules, the test's own widget) | 0.97, 1.09 | 0.96 to 1.03 |
| Toggle (rules, the test's own widget) | 1.06, 1.12 | 0.97 to 0.99 |

</div>


**This does not meet the bar "a tap redraws with no visible pause".** A cold dice tap leaves the widget unchanged for
more than five seconds (the stills show "Tap Roll" at 5.65 s and the new faces at 5.80 s): the intent began 2.8 to 4.2 s after
the touch call (the app's process was 2.3 and 3.5 s old by then: its start), then 0.89 and 3.12 s passed from `perform()` returning to iOS's ask for the dice
(iOS asked first for the test's other placed widget, 17 ms and 2.34 s after the return) and 0.36 and 0.43 s from the dice's own answer to the
recording's change. A warm dice tap shows its new faces about a second after the press look with nothing changing between. The counter and toggle change about 0.75 s after
the intent begins (no app involved, cold or warm). These are slower than the MacBook's After row above (dice cold
3.9 s, warm 1.1 s), and four things differ: the machine, iOS (27.0 here, 27.2 there), this Mac mini's load (6 to 15
around the run) and the recording during the taps; which of them makes the gap is not known. The long cold dice pause
is on both. A first change is a jump to the landed faces:
the recording has no tumble frames between. (Corrected 12-19, item 5 below: this paragraph first gave 1.2 s to iOS's ask and
1.3 s, warm 0.9 s, from "the extension's answer" to the picture; those were counted from the extension's answer for the
test's other widget, which iOS asks for first, not the dice's own. The summary script now takes the tapped widget's own ask.) Evidence: ops/evidence/T-8943/seen-1219-run/ (per-tap.txt, taps.jsonl,
summary.txt, xc.txt, the three earlier tries refused for load, exit 75) and ops/evidence/T-8943/seen-1219-frames/
(stills from the recording for dice, counter and toggle, cold and warm: before the touch, at the press, just before and
at the first change; each name is its second in the recording).

**Which configuration the seen bar is read on, and who owns each wait left (Idris, 12-19; no app code changed).**
The line aims at "the next TestFlight build after 21", and every internal TestFlight build is the gate build, with the
lane on (an Investor, #325 c7587321932, 8:18 AM ET 12-10); Evan's #530 (7:58 AM ET 12-14) makes the measure the touch to the
first visible change. So the seen bar is read on the **TestFlight (gate) configuration**, which follows from that aim and that ruling, not decided
here; the App Store configuration is given beside it because the App Store build has no lane. The figures, each with its
own touch, so they are not subtracted from one another:

- **App Store configuration**, the seen run above (Mac mini, iOS 27.0, from the `tap()` call, which adds about 0.5 s):
  Dice 5.73 and 6.69 s cold, 1.53 to 1.62 s warm; counter 0.96 to 1.09 s; toggle 0.97 to 1.12 s.
- **TestFlight configuration**, T-9119's After row below (MacBook runner, iOS 27.2, from XCTest's "Synthesize event" line,
  plus or minus 85 ms): Dice, Dot and Tic-tac-toe medians 0.75 to 0.98 s (single taps 0.75 to 1.17 s), the counter and
  toggle medians 0.37 to 0.51 s; 2 of the 20 Python taps (Dice, in a failed first run of the test) changed nothing in 7 s.
- **TestFlight configuration**, T-8088's own seen run (Mac mini, iOS 27.0, 11:25 AM to 11:34 AM ET 12-19, every tap in the
  widget, from XCTest's "Synthesize event" line): Dice's Roll and Flip 1.08 to 1.52 s from the touch to the first changed shot.

Whether about 0.9 s is "no visible pause" is the Investors' call; this note does not judge it, and T-8943 stays open.
The waits left, and the line or card that owns each:

1. **A cold tap that wakes the app** (every Python tap in the App Store build; in the TestFlight build, a function that does not
   fit the lane): two starts before any line of ours, the app's (1.7 to 1.95 s in the 12-16 jobs, with StoreKit and
   PhotosUI loaded: "Found (12-19)" in section 6 says why) and, when iOS makes one, a new extension's (1.6
   to 1.75 s, 810 images). T-7406 holds the fixes measured so far, on the iPhone SE too (12-24); reading both starts
   outside the test's setup, in a Release build, and cutting what the numbers show is **T-10520** (added 12-19).
2. **Python in the widget for the App Store build** (the lane decision): card **#533**, answered **B** by Evan at 12:22 PM
   ET 12-14 (c7707694478): the stricter App Store limits are approved and go on only after a phone export replaces the
   provisional figures, the owed work is done and reviewed (**T-8358**, **T-8359**, Pernille's two review items, ADR-007
   section 13's conditions), and an Investor replies "go" on #533. The phone export was card #532 (Build 20's timings):
   log/rulings.md records no answer, and its default (work from the Simulator) took effect 12-17, so B's first condition
   has no export to meet it yet. No new card was opened.
3. **Taps that change nothing** (2 of 20 above) and **a tap on an extension iOS has ended** in the TestFlight
   configuration: **T-10514**; read and measured in "After (T-9119)" below. Of these 2, one is a reload iOS never asked for and one is
   not settled; a third, on 12-26, was a Roll that repeated its faces. Open: the Roll that stopped halfway on the iPhone SE on 12-24.
4. **The reload asked before the run row is written** (Pernille's Low, `WidgetButtonRun.swift`): **T-9065**.
5. The warm App Store Dice tap's 0.9 s on the Mac mini, against about 0.25 s in the MacBook's After row: **measured
   (12-19, below); not one stretch, and most of it iOS's.** It stays with T-8943.

**Item 5, measured (Idris, 12-19; no app code changed).** The 0.9 s was counted from the wrong answer. On every dice tap
iOS asks the extension for two widgets: first for the test's other placed widget, 15 to 32 ms after `perform()` returns on four of five taps (2.3 s on the second cold tap)
(`new_widget`, the counter and toggle's), then for the dice. The summary script took the first ask of any widget; it
now takes the tapped widget's own (`scripts/tap_stages_summary.py`, the line's id) and gives the other one apart as
"another widget asked first". Read that way, from the same 12-19 run's lines and recording (no new run), a warm tap on the
Mac mini splits like this (medians of 3 taps, ms; ranges in brackets):


<div class="tbl" role="region" tabindex="0" aria-label="Table 30: What was built, in order of gain, scrolls sideways" style="--tw:1269px" markdown="1">

| Warm tap, App Store configuration | Dice, Mac mini (iOS 27.0) | Counter, Mac mini | Toggle, Mac mini | Dice, MacBook After (27.2) | Counter, MacBook | Toggle, MacBook |
|---|---|---|---|---|---|---|
| `perform()` returns to iOS's ask for the tapped widget | **534** (484-576) | 535 (506-585) | 522 (519-546) | 139 (138-140) | 128 (125-199) | 109 (109-113) |
| the extension's answer for it | 16 | 4 | 4 | 13 | 4 | 4 |
| its answer to the recording's change | **218** (216-226) | 39 (37-47) | 39 (34-46) | (no recording) | | |
| its answer to the first changed screenshot's start | 332 (302-378) | 90 (64-136) | 115 (109-125) | 163 (137-166) | 64 (62-238) | 73 (70-80) |

</div>


So, of the dice's 0.9 s (the screenshot figure: the middle of the first changed shot comes about 0.2 s after the recording's change, so by the recording it is about 0.77 s): **about 0.53 s is iOS's own wait between `perform()` returning and its ask for the dice**, and
the counter and toggle wait the same on that run (0.52 to 0.54 s) with no app, no Python and no reload of ours; on the
MacBook it is 0.11 to 0.14 s for all three. It is this Simulator's (or this Mac's load, 6 to 15 then), not the dice's.
**About 0.2 s is the dice's own picture after its answer**, by the recording, against 0.04 s for a rules widget: about
0.18 s more (by the shots, 0.22 s more on the Mac mini and 0.09 to 0.10 s on the MacBook). That part is likely ours (not isolated: the tree is the one difference named, not timed on its own): iOS
drawing the dice's tree, 76 KB with the 29-frame flipbook (14 tumble frames, 15 coin frames, each drawn whole and
masked; `TapFlipbook`), against a few views for the counter. It is not cut here: the frames are the tumble the Investors
ruled stays (an Investor #530, 12-14 07:58: "the tumble stays as it is"; frame counts from an Investor #325, 11-30), so
"the landed faces as the first frame" would change it, and a smaller drawing that keeps the same tumble needs its own
before-and-after pair of Simulator runs on one idle Mac (two `tap_stages.sh` runs, 45 minutes apart by the boot rule),
which did not fit this session. On a cold tap the dice's own answer to the recording's change was 0.36 and 0.43 s, and
iOS's ask for the dice came 0.89 and 3.12 s after `perform()` returned. Evidence: ops/evidence/T-8943/seen-1219-run/own-answer.txt
(per tap, from `own_answer.py` beside it), summary-own-id.txt, and ops/evidence/T-8943/plain-after2-summary-own-id.txt and
plain-before-1216-summary-own-id.txt (the 12-16 runs read the same way; the After table above already used each widget's own ask).

**Slice 12-20 (Idris): the immediate look, iOS's wait before it asks, the dice's drawing.** Evan's standing instruction
(log/rulings.md): improve the tap delay until no room is left, with no time goal. Each stage below ends in a cut or in a
measured reason it goes no lower.

**Item 1. The immediate look: a change at the touch, before iOS asks for the timeline.** Item 2 shows the wait before the
ask is iOS's and no call of ours shortens it, so the one way past it is a look iOS draws by itself at the touch. What is on
file and what is new:

* **Never built for a tap.** The renderer draws a tree's `Toggle` node as `TreeToggle`, a still picture of its `isOn` with
  no intent ("no SetValueIntent until 1.1", L5 S7), and every tap target is `Button(intent:)` (`WidgetButtonExtensionIntent.drawn`,
  `TreeActionButton`). The counter and toggle in the tables are Buttons with a `state_action`.
* **Apple's route for it** (the saved "Adding interactivity to widgets and Live Activities" page): "`Toggle` updates its
  appearance optimistically and indicates its new state immediately — without waiting for the result of the performed
  action", and "If you define your own `ToggleStyle`, check the `isOn` property and add the correct appearance for on and off
  states". So a tap target drawn as `Toggle(isOn:intent:)` with a style whose on look differs could change at the touch, and
  the new drawing then replaces it when iOS asks.
* **`invalidatableContent`.** This section's line "iOS 27.2 draws none on the Home Screen (T-7406)" has no evidence file
  under ops/evidence/ or bench/ and no log line; it is a claim, not a measurement, until the probe below reads it.
* **The probe, built, not yet run** (`ops/evidence/T-8943/pending-look-probe.patch`, to apply to a working tree for one
  run and put back; none of it is in the app or the tests): in the widget, the counter's and the dice's tap target drawn as `Toggle(isOn: false, intent:)` with a style
  that draws the face at 0.4 opacity while on; the test's toggle widget keeps its Button with the face marked
  `invalidatableContent()`. In the same patch, `TapStagesTests` finds the target as a button or a switch and, with
  `TAP_STAGES_TRAIL=<s>`, keeps shooting after the first change, each shot's difference from the rest picture in the measured
  part and in the tapped target's own frame, and from the shot before; `pending_look.py` reads the touch from XCTest's
  "Synthesize event" line (from the `tap()` call when the log has none, which runs 0.1 to 0.5 s early) and gives touch to pending look and touch to the new drawing per tap. `scripts/tap_stages.sh gate`
  builds the internal TestFlight configuration itself (its setting read from `scripts/gate_session_build.sh --setting`).
* **Its run waits on a test slot.** Two tries on the Mac mini's iPhone 17e Simulator (iOS 27.0, already booted), the gate
  configuration with the probe, `TAP_STAGES_TRAIL=1.5 scripts/tap_stages.sh <out> <udid> gate dice,counter,toggle`: the first
  waited in the Simulator queue from 1:53 to 2:43 AM ET 12-20 (another run ahead, then a merge's host tests, then 0% idle
  CPU at load 25 to 39) and was stopped by my own 50-minute wait, never started; the second, 2:44 to 2:52 AM ET with an
  8-minute queue limit, ended exit 75 (`ops/evidence/T-8943/pending-probe-1220/`); the third, 3:49 to 4:39 AM ET with a 50-minute limit and Dot added as a Button control in the same run (`pending-look-probe-1220-dot.patch`, the as-run patch), stayed second in the queue and ended exit 75 at 3,004 s (load 21 to 72, 0% idle; `pending-probe-1220/run3/`). The unpatched gate seen-run patch (script and test hunks only) is `ops/evidence/T-8943/seen-gate-1220.patch`. Tries 4 to 6 (6:00 to 7:17 AM ET, the same as-run patch on a copy of main with no app difference, widgets `dice,counter,toggle,dot`; `pending-probe-1220/run4/`): the fourth stood first in the queue, waited 1,208 s behind a merge's host tests and ended exit 75 at 2,858 s; the fifth (limit 900 s) and sixth (limit 600 s) ended exit 75 at 914 s and 600 s with the CPU 0 to 31% idle at load 15 to 22. Nothing was built or tapped, so **no
  figure exists for the pending look yet**, and nothing of it is claimed. What the run decides: if the target changes in the
  first shot after the touch, a Python tap's first visible change would move from about 0.75 to 1.0 s (gate configuration,
  T-9119's After row) to under 0.2 s, and a rules tap's from 0.37 s, because iOS's hold (item 2) and the run both come after
  it. Before it ships it needs Maren's pending look (the probe's 0.4 opacity is a stand-in), VoiceOver kept a button (a
  `Toggle` reads as a switch; the probe's test finds it as one), the 1.1 note on live Toggles (L5 S7) read again, and review.
* **Mac too, and the Lock Screen**: not in the probe. Apple's page says an iPhone widget on a Mac waits longer for the new
  timeline ("This process may take extra time"); a look at the touch would cover that wait too (inferred, not measured).

**Item 4. The TestFlight-configuration seen run on the iPhone 17e Simulator: not run; it waits on a test slot.** The
probe run above could not stand for it: the patch changes the drawing of all three widgets it taps (dice and counter as
Toggles, the toggle widget's face marked `invalidatableContent`), so none of them is the TestFlight drawing. The seen run
needs the unpatched gate build (`scripts/tap_stages.sh gate` from the patch with only the script and test files applied),
and the next probe run needs a control left a Button in the same run (Dot or Tic-tac-toe), so Toggle and Button taps are
read side by side on one Simulator. Not tried on 12-20 morning: the probe goes first and never got a slot (item 1). A
MacBook runner job cannot stand in for the seen run: it gives no screen recording and `TapStagesTests` keeps no shots (no
`XCTAttachment`), so the frames would exist nowhere; it waits for a Mac mini slot. The probe is different, since its answer
is the `trail` figures in the test's own lines: a `jobs.py create` job builds a main commit, which holds the patches only as
unapplied files, but T-9119's `tools/xc_run.sh --local` route (step 2's recipe) builds the work copy's snapshot, so it can
carry the probe with the patch applied, `tapStagesArmedOnRunner` true, the gate condition by the recipe and the trail fixed
at 1.5 s in the test (the environment variable is not known to reach the runner), split in jobs under the runner's 1,800 s
limit. Not queued on 12-20: it was not ready inside the session's time. It is the next route if the Mac mini stays refused. T-9119's After row (MacBook runner, iOS 27.2: Python taps 0.75 to 0.98 s, rules
0.37 s from the touch) and T-8088's Mac mini run (Dice 1.08 to 1.52 s) stay the gate configuration's latest figures.

**Item 2. iOS's wait between `perform()` returning and its ask for the tapped widget: not ours, measured from the runs on
file (no new run).** The four things of ours that could move it, one by one (`ops/evidence/T-8943/asks_order.py`, output
`asks-order-1220.txt`, over the 12-19 Mac mini run and the 12-16 MacBook After run):

1. *Which reload call, and when.* A dice tap through the app calls `reloadTimelines(ofKind:)` before `perform()` returns
   (`WidgetWriter.reloadDrawnKinds`). iOS answers that call at once for the **other** placed widget of the kind: its ask
   comes 15 to 32 ms after the return (Mac mini, 4 of 5 taps) and 16 to 22 ms (MacBook, 5 of 5). The **tapped** widget's
   own ask, on the same taps, comes 484 to 576 ms (Mac mini, warm) and 138 to 140 ms (MacBook, warm) after the return. So
   an explicit reload reaches iOS at once and still does not bring the tapped widget's ask forward: iOS holds that one.
   The counter and toggle taps (cold and warm; no app is involved) ask for no reload of ours and wait the same (Mac mini
   441 to 634 ms, MacBook 105 to 199 ms). The **cold dice taps** are longer and not in these ranges: the tapped widget's ask
   came 887 and 3,115 ms after the return on the Mac mini and 191 and 1,898 ms on the MacBook, and on each Mac's second cold
   tap even the other widget's ask came late (2,336 and 1,681 ms), which points at a new extension process being started
   (T-10520's line, the cold start; not measured here).
   T-8943 item 2 (12-14) had already found an explicit reload from the widget's own tap at most 7 ms sooner.
2. *`TapReloadMark`.* The 12-16 MacBook runs predate it (T-10126, 12-17), so the Mac mini and MacBook figures above also
   differ by it. The clean pair is T-9119's own, the same MacBook in the gate configuration: Before (12-14, no mark) and After
   (12-19, the mark), counter 373 and 374 ms, toggle 375 and 374 ms from the touch to the first change (warm medians). The
   mark is written before `perform()` returns and read only in the extension's answer for other widgets
   (`LaneRerunRule.reruns`).
3. *Timeline entries and payload.* The dice premade's tree holds **one** entry (`atEnd`), as small as an answer gets, and
   its 76 KB waits the same as the rules widgets' small trees (the extension reads those in 3 to 4 ms) on each Mac. The
   extension's own answer is 4 ms (rules) to 16 ms (dice) once asked; the wait is before it.
4. *Returning from `perform()` earlier.* A rules tap already returns 0 to 1 ms after the rules (3 to 5 ms after it
   begins) and waits the full stretch. Apple's page asks that "any code that's necessary for the timeline update runs before
   you return from `perform()`", so the drawing cannot be written after the return.

So the 0.11 to 0.2 s (MacBook, iOS 27.2) and 0.44 to 0.63 s (Mac mini, iOS 27.0) of warm taps and rules taps are iOS's own hold on the tapped widget
after the intent, alike for a 3 ms rules tap and a Python tap, with or without our reload, whatever the payload. **No call
of ours shortens it.** What can be done about it is not to wait for it: item 1.

**Item 3. The dice's own drawing after its answer (about 0.2 s against 0.04 s for a rules widget): not cut in this slice.**
The 29 flipbook frames are the tumble the Investors ruled stays (an Investor #530), so a cut has to leave the tumble
pixel-identical, shown by a golden compare of every frame, and needs its own before-and-after pair of runs. No such cut was
built or measured here; it stays on T-8943's line (board note, 12-20). Item 1's pending look makes this stretch matter
less: it comes after the first visible change, not before it.

**Slice 12-21 (Idris): the probe ran, and the seen run.** Both on the Mac mini's iPhone 17e Simulator (iOS 27.0), in the
internal TestFlight configuration (`tap_stages.sh ... gate`, `TAP_STAGES_TRAIL=1.5`). Times here are ms **from the touch**
(XCTest's "Synthesize event" line), not from the touch call as in the After table above, and this Simulator is the slower
Mac's, so they compare with each other and not with the 27.2 rows.

**The probe (item 1), run 6:13 AM to 06:45 AM ET, exit 65; `ops/evidence/T-8943/pending-probe-1221/`** (run.txt, taps.jsonl,
trail.txt, pending.txt). The patch was applied for the run only and reverted (`git diff --stat` empty under pywidget/ios
after). The first iteration failed before any tap (the Home Screen's widget list never showed "Dice and coin",
WidgetKitCheckTests.swift:3763). The second tapped the dice 5 times and the counter 5 times, both drawn as
`Toggle(isOn:intent:)` with the 0.4-opacity stand-in style; it then tapped the toggle widget (Button, face marked
`invalidatableContent`) once and failed straight after, when the patch's line read the control's frame after the tap and no
"On and off" button matched any more (TapStagesTests.swift:217). So **the toggle's `invalidatableContent` and the Dot
control gave no figure**, and the claim "iOS 27.2 draws none" stays unmeasured.

What the shots show. The test cannot shoot before `tap()` returns, 0.30 to 0.56 s after the touch, so its first shot starts
0.46 s (counter) to 0.74 s (dice) after the touch: **a look earlier than that cannot be timed by this test**, only seen to be
there by then.

* **Dice, warm (3 taps): a look before the new drawing.** The first shot, 0.71 to 0.91 s after the touch, already differs
  from the rest picture by 5.1 to 5.4% of the dice's pixels and stays so; then one step of the same size at 1.39 to 1.82 s
  brings the dice to 0.6 to 0.9% from rest, the new face. iOS asked for the tapped widget's timeline at 998 to 1,105 ms, so
  the first look was on screen **before iOS had asked us for anything**: it is iOS's own, the Toggle's optimistic look.
  First visible change: by 0.81 s (the first shot's middle, median of the 3) against the new drawing at 1.49 s (median), so
  **about 0.68 s sooner or more** on a warm dice tap (the look may have come earlier than the first shot). Python ran in the extension (`perform()` began 359 to 361 ms after the touch, returned
  at 497 to 505).
* **Dice, cold.** Tap 0: 8.1% from the first shot (0.71 s) to the trail's end (2.4 s), no new drawing inside it. Tap 1:
  0.16% in the first three shots (over the test's 0.02 line, but a thirtieth of the warm taps' look), then 5.7% at 1.41 s
  and no second step: no dimmed look shown on this tap.
* **Counter (5 taps): not shown.** The control's own frame read 0 change on 4 of the 5 taps (30% on cold tap 0, with the
  part unchanged: read as a wrong frame), so the toggle-style look was not seen on the counter's face; on 4 taps the part
  changed at 0.69 to 1.14 s (warm 0.69 to 0.92), which is the new drawing
  (iOS's ask at 596 to 708 ms warm). On 3 warm taps the first shot (0.46 s) already differed by 0.17 to 0.66% and the next
  step brought another value; with the control frame at 0 that is not read as a pending look.

**Verdict:** a gain on the dice, about 0.68 s or more warm, shown before iOS's ask; not shown on the counter, and not read on
the toggle (`invalidatableContent`) or the Button control. Not built in this slice (packet); the build is a new board line,
with Maren's pending look in place of the stand-in, VoiceOver kept reading it as a button, and review. The cold tap 1 and the
counter say the look is not on every Toggle tap, so that line starts with a run that reads each premade's control frame.
A screen recording was tried and gave no frames (the first could not write to the external disk; the second was stopped
with TaskStop and left unfinalized).

**Correction (Idris, 2026-12-21 11:48 PM ET, T-11288): the "about 0.68 s sooner" above is not a gain over today's widget.** It
is the time from the look to the new drawing in the same Toggle taps. The probe drew the dice only as a Toggle and never
tapped a plain `Button(intent:)` beside it, so it could not say what a plain Button shows. The text above stays as measured.

T-11288's run tapped both, the dice only, on the iPhone 17e Simulator (exit 0; the Toggle with a 0.6-opacity stand-in, not
the probe's 0.4). The times are from the run's own screen recording, ms from the touch, for the 3 taps per look (1 cold,
2 warm) that began from an undimmed control (`ops/evidence/T-11288/ui-run-1221-night/`, film-times.txt):

* **First visible change:** Toggle 278, 302, 333; plain Button 288, 327, 386. The ranges overlap, so with 3 taps each **the
  Toggle is not shown to be sooner**. On all 6 the change came before iOS asked for the timeline (1,039 to 1,572).
* **What changes:** a plain Button gets iOS's own highlight (the Roll capsule goes paler); the Toggle's stand-in pales the whole
  control. The Toggle's Roll capsule then stayed pale after the new drawing, until the next tap; cause not known.
* **Clock:** the recording's start is known only from its attachment's timestamp. The shots of 7 of the 8 taps could check it,
  and fit an offset of -68 to +179 ms. It is one recording, so the offset is taken as the same for both looks: compare the
  looks, and do not read the figures as exact times.

**Still not known:** a phone; the counter and toggle widgets with both looks; Dot and Tic-tac-toe in film or stills; what a
`perform()` that throws leaves on screen.

**The seen run (item 4), the unpatched gate build: not run, it waits on a test slot.** The as-run patch is
`seen-gate-1220.patch` with one test change: the tapped control's frame is read before the tap, not after it, so the probe's
:217 failure cannot recur and the first shot is not held back by a query (`ops/evidence/T-8943/seen-gate-1221-asrun.patch`;
reverted after, `git diff --stat` empty under pywidget/ios). Command: `XC_GATE_QUEUE_WAIT=<s> TAP_STAGES_TRAIL=1.5
pywidget/ios/scripts/tap_stages.sh ops/evidence/T-8943/seen-1221-run FCC3968B-7D31-43EB-9C8B-98696CD4957F gate
dice,counter,toggle`, with Simulator stills to be taken by `simctl io screenshot` in a loop (about 2 s apart here; the
recording route was blocked, "Host recording is already in progress", after the probe's stopped recording). Try 1, 6:46 AM to
07:11 AM ET, limit 1,500 s: second in the Mac mini's Simulator queue behind one run throughout, exit 75 at 1,514 s
(`seen-1221-run/try1-xc.txt`). Try 2, 7:12 AM to 7:15 AM, limit 180 s: CPU 5% idle at load 12 to 14, exit 75 at 193 s
(`try2-xc.txt`). No third try: the probe's build and test took 32 minutes, so a run started after 7:15 AM could not end, be
read and be committed before the 8:00 AM reply. Nothing was built or tapped and no frame exists, so **the Toggle look's
same-day Button comparison is still owed**; it is T-11288's first step. Until it runs, the dice's comparison is the
probe's own new drawing (1,492 ms) and the 12-19 App Store run on this Simulator (warm dice, first change 1.53 to 1.62 s from
the touch call; `seen-1219-run/per-tap.txt`).

## T-9119. The wait before every widget tap: which path a tap takes in the Investors' build, and where its time goes

Idris, 2026-12-14. Asked by an Investor #503 (c7697512614, 6:38 AM ET 12-14): a delay "up to maybe 2+ seconds after the tap
before any animation or result triggered ... for every app, as opposed to just the dice and coin. Are you building a
universal fix and correctly identifying the root cause?" Evan, #530, 7:58 AM ET: the bar is the time from the touch to the
**first visible change** (the tumble or the turn starting), not the landed face; the animation's length does not count.
Every figure below is that: from the touch to the first screenshot that differs from the rest picture.

### Step 1. Which path each premade's tap takes in the build the Investors have

**The build.** `tools/upload.sh --project --internal --upload` reads `scripts/gate_session_build.sh --setting`:
`SWIFT_ACTIVE_COMPILATION_CONDITIONS=$(inherited) PYWIDGET_LANE_GATE`. That one condition does three things that matter
here: `WidgetLane.extensionFlag` is true (the widget extension runs lane widgets, `Shared/LaneGuard.swift`); `WidgetPython`'s
switch is on (`isOn`: the flag compiled in and no `widget-python-ios27.off` in the App Group; nothing else switches it);
and the lane margin only records (`LaneMargin.recordOnly`), so rule c (memory now) is never short. On iOS 27 the
extension then draws each Button with `TreeButtonTap.RunForm.widgetPython`, whose per-function rule is `WidgetPython.whyNot`:
**a** the widget ran in the lane and has an `ok` lane render (its drawing time T; `LaneRerunRule.firstMeasureDue` gets
that render at the first refresh after placing); **m** no tap of the function ended `timeout`, `stuck`, `oom_guard` or
`killed` in the widget; **b** its own newest tap, run and drawing together, takes at most 1.0 s (twice that fits the lane's
2.0 s), or before any tap its declared `timeout` + T fits 2.0 s; **c** memory now (never short in this build). A function
that passes is drawn as `WidgetButtonIntent`, which iOS 27 runs **in the widget's own process**; any other is drawn as
`WidgetButtonAppIntent`, which wakes pywidget in the background. The App Store build has no `PYWIDGET_LANE_GATE`, so every
tap there is the app's.


<div class="tbl" role="region" tabindex="0" aria-label="Table 31: Step 1. Which path each premade&#x27;s tap takes in the build the Investors have, scrolls sideways" style="--tw:1600px" markdown="1">

| Premade, function (declared `timeout`) | Lane placement (`premade_lanes.py`) | Path in the TestFlight build | Why | Seen |
|---|---|---|---|---|
| Dice and coin: Roll, Flip (0.5 s) | widget lane | **in the widget** | a (render T 0.07 to 0.12 s), b (0.5 + T under 2.0; its taps run 30 to 80 ms) | Simulator, 5 of 5 taps: run row `widget/widget_action/ok`, route `fits` |
| Dot: go (0.5 s) | widget lane | **in the widget** | the same; T 0.015 s | 5 of 5 taps, `fits` |
| Tic-tac-toe: play, new game (0.5 s) | widget lane | **in the widget** | the same; T 0.017 s | 5 of 5 taps, `fits` |
| Checkers: play, opponent, new game (1.0 s) | widget lane | **in the widget** before its first measured tap (1.0 + T under 2.0); stays there while its slowest tap is under 1.0 s | rule b | rule only (`PremadeTapRoutesTests`); no tap run here |
| Chess: move (1.5 s), new game (0.5 s) | widget lane | **in the widget** before its first measured tap (1.5 + T under 2.0); a Hard move (0.9 s of search, so a tap near 1.0 to 1.1 s) fails b after it is measured, and then **wakes the app**; Easy and Medium (under 0.3 s) stay | rule b | rule only; no tap run here |
| The other premades (weather, github, shortcuts, sites, steps, storage, sun, altitude, distance) | app lane (they import `pywidget.http`, `keychain`, `files`, `device.location` or `urllib.parse`) | no Button that runs code, so no tap path | | n/a |

</div>


Clocks, countdown, day phases, habits, progress and quote declare no `actions`: nothing to tap. No premade declares a
`state_action`, so none is a "rules" tap; the counter and toggle in the tables are two widgets this test writes.

**Why the forced lane build ran no taps in the widget (T-8943's J-20261214-0228 and -0340): the condition was never compiled
into the app or the extension.** The MacBook runner's job carries no build setting of ours (`tools/xc_route.py`: "a job carries
none, so the runner would test the plain build"; the job's own command line, first lines of its xcodebuild log, holds only
`OTHER_SWIFT_FLAGS`). In J-20261214-0340 the compiler lines for the Swift packages (Runestone and its queries) carry
`-DPYWIDGET_LANE_FORCED`; the lines for `PyWidget` and `PyWidgetExtension` read `-DDEBUG -DPYWIDGET_TESTER_PRO` and nothing
more. With no lane in the extension nothing could run a widget there, so the test saw "widget-lane renders: 0 before, 0
after" and every dice figure in T-8943 is the app path, as the App Store's. It was not the iOS version (27.2), the Pro
gate, a fit rule, a stale demotion or a memory guard: with the condition really compiled in (below) the same iOS 27.2
Simulator, the same widgets and the same test gave a lane render at the first placing (`widget/system/ok`, 71 ms for the
dice) and route `fits`. **T-8943's text that "the jobs for the dice with the lane compiled in" showed none is therefore
wrong: they had no lane compiled in. Its figures are the App Store configuration's.**

**The one run of the exact configuration** (J-20261214-0654-land-chk-a5ab71-1-1372f1; iPhone 17e Simulator, iOS 27.2, Debug,
`PYWIDGET_LANE_GATE` in the app, both extensions and the test targets, by a hand edit of the
copy's `project.yml`, never committed; 15 `-DPYWIDGET_LANE_GATE` compiler lines in the log; ops/evidence/T-9119/). Run rows
of every Python tap: `widget/widget_action/ok`, in both cold and warm taps (the app's state makes no difference: it is not
woken). Two limits of what a Simulator can say: its free memory reads 0 (unknown), so rule c cannot be shown refusing, and
the build is Debug, not the phone's Release. **What no run here can show is whether an Investor's phone takes this path:**
that is decided there by rules a, m and b with a phone's own numbers (a kill by iOS moves a function to the app until the
next build, T-8399). The phone says which in its Export measurements: each tap's line in `routes-<id>.jsonl` carries
`ran` (`widget` or the app) and `rule`/`detail` (`fits`; `a` "not measured"; `m` "moved killed"; `b` with the figures;
`c`).

### Step 2. Making the in-widget path work in the TestFlight build

Nothing in the app's code was keeping a fitting tap out of the widget: with the condition compiled in, every Python tap of
Dice, Dot and Tic-tac-toe ran in the widget on the first try (table in step 4), cold and warm alike. What was wrong was the
measuring configuration and the sentence built on it (T-7878's "those builds run taps in the widget" is true of the build
as written; T-8943's "the lane build ran none" was a plain build). Two things follow, and are done:

* `PremadeTapRoutesTests` holds the rule over the premades' own declared timeouts: every function of every premade with
  taps fits before its first measured tap, and a Hard chess move (1.1 s tap) does not fit once measured. Printed table:
  ops/evidence/T-9119/units2.log lines `T-9119 ROUTE`.
* The recipe for a runner job that really carries the gate condition (below), so the next measurement is not another plain
  build. The condition's name may appear in one file only (`scripts/gate_session_build.sh`; `test_lane_gate_flag.py`
  and `test_tester_pro_flag.py` fail on any other), so the recipe is prose, not a script.

**Recipe (one measuring job, never committed).** In the work copy, in `pywidget/ios/project.yml`, change the Debug line
`SWIFT_ACTIVE_COMPILATION_CONDITIONS: "$(inherited) PYWIDGET_TESTER_PRO"` of the five targets PyWidget, PyWidgetExtension,
PyWidgetLocationExtension, PyWidgetTests and PyWidgetUITests to end `PYWIDGET_TESTER_PRO PYWIDGET_LANE_GATE"`, and set
`tapStagesArmedOnRunner` in `UITests/TapStagesTests.swift` to `true`. Queue the job with
`tools/xc_run.sh T-NNNN --local --out <file> -- -project PyWidget.xcodeproj -scheme PyWidget -destination
'platform=iOS Simulator,name=iPhone 17e' -only-testing:PyWidgetUITests/WidgetKitCheckTests/testT2TapStagesOnScreen test`;
once the log says `queued J-`, put both files back with `git checkout` (the runner builds from its snapshot). Check the
result: the job's xcodebuild log holds `-DPYWIDGET_LANE_GATE` on the `PyWidgetExtension` lines, and the test prints
`T-9119 LANE <premade> ...: rows [...widget/system/ok...]; drew [... fits ...]`. A request that changes the tree gets a new
job: the same command reads a job only while the tree is unchanged.

**An App Store build (lane off) is not touched.** Putting Python in the extension for it changes ADR-007 and ADR-011
(Python in the widget's process, a memory limit measured on one phone at about 11 MB a run, App Review risk rated medium in
L20), so it is not built here. For an Investor card: the gate-configuration figures below are what it would buy
(first change 0.75 to 0.95 s from the touch in an already-running extension, against about 1.2 s with the app running and
about 5.5 s with app and extension stopped, through the app on the same Simulator for the dice, from T-8943's plain-configuration
job J-20261214-0228-land-chk-a5ab71-1-321b27, iOS 27.2 Simulator; the stopped-extension case in the widget is not measured).

### Step 3. A tap that must wake the app: what is left to cut

Nothing that earns its risk. T-7406 and T-7136 already built the parts the packet names: the editor's warm-ups wait for a
window after a background launch (`LaunchWarmups`), Python's start goes first on a detached task (`PyWidgetApp.init`), and
the run-log prune left the tap's way. What is left, with the numbers on file (bench/t7406-tap-wait/2026-12-09, iOS 27.0
Simulator, Debug): `PyWidgetApp.init` itself takes 25 to 60 ms from "init begins" to "init ends" (that is the whole of the
console's model, its file open and the launch tasks), `perform()` comes 0.37 to 0.44 s after init begins (the system's
hand-over), and 1.8 to 2.0 s of a cold tap passes before the first line of our code on that Simulator
because its dynamic loader loads about 1,100 more images for StoreKit and PhotosUI (T-7406, found 12-09; a phone loads
them from the shared cache, so this part is not known to exist there). Moving the console's file open and the launch tasks
behind a window would take at most the 25 to 60 ms and reorders work whose order its comments fix (`ProjectMove` "before any screen lists them"), so it
is left. The way to stop paying the app's start is not to wake the app (step 2).

### Step 4. Touch to first visible change, in the TestFlight configuration

**How.** `UITests/TapStagesTests.swift` (T-8943's test, now also tapping Dot's cells and Tic-tac-toe's next empty square) on
the MacBook runner's iPhone 17e Simulator, iOS 27.2, Debug build with the gate condition (recipe in step 2). Per premade 2
cold taps (the app stopped first) and 3 warm ones. **The touch** is XCTest's own "Synthesize event" line in the job's
xcodebuild log (the call of `tap()` begins 0.1 to 0.3 s earlier, which is why T-8943's "touch" figures run high), joined
to the test's wall clock (`touch_times.py` over the job log and the test's `T-8943 TAPSTAGES` lines; ops/evidence/T-9119/).
**The first change** is the first screenshot that differs from the rest picture in the tapped part of the widget (the
dice's own button, the whole widget for the rest), so it is the start of the tumble or the turn, never the landed face;
each shot is 160 to 180 ms wide, so a figure is good to about plus or minus 85 ms. Evan's ruling (#530, 7:58 AM ET 12-14).

**Before (T-9119 start: T-8943's code on the gate configuration), J-20261214-0654-land-chk-a5ab71-1-1372f1.** "Cold" below means the app was stopped first; on the in-widget path the app plays no part, and all 25 taps of this job ran in **one already-running extension process** (pid 89851, 173 s to 1,062 s old). **A tap after the extension has been ended (a phone ends it between taps) pays the extension's own launch and Python's start and was not measured; it is the likeliest remaining multi-second path in this build on a phone.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 32: Step 4. Touch to first visible change, in the TestFlight configuration, scrolls sideways" style="--tw:1485px" markdown="1">

| Premade, tap | Path, rows | Touch to first change, cold taps | Touch to first change, warm taps | Touch to `perform()` | `perform()` to first change |
|---|---|---|---|---|---|
| Dice and coin, Roll | widget, `widget/widget_action/ok` x5 | 949, 952 (median 950 ms) | 968, 954, 953 (954) | 260 to 316 | 658 to 689 |
| Dot, a cell | widget, x5 | 755, 855 (805) | 844, 843, 1,026 (844) | 279 to 371 | 499 to 508 |
| Tic-tac-toe, a square | widget, x5 | 821, 748 (784) | 752, 756, 748 (752) | 264 to 316 | 482 to 494 |
| A counter (rules, no Python; a test widget, no premade is one) | widget | 405, 377 (391) | 376, 373, 373 (373) | 89 to 137 | 263 to 278 |
| A toggle (rules; a test widget) | widget | 373, 375 (374) | 374, 377, 375 (375) | 93 to 117 | 269 to 281 |
| Checkers, Chess | in the widget by the rule; not run here (their boards need legal moves in turn) | not measured | not measured | | |

</div>


The same dice tap through the app (T-8943's plain-configuration run, the path a function that does not fit takes, and the
App Store's): `perform()` begins 421 ms (warm) or 2,377 ms (cold) after the `tap()` call and the picture follows 886 ms or
3,307 ms later, so about 1.2 s warm and 5.5 s cold from the touch on this Simulator (the call-to-touch 0.13 s taken off; the 421, 2,377, 886 and 3,307 ms are
J-20261214-0228-land-chk-a5ab71-1-321b27's medians, the table above); a
good part of the cold figure is this Simulator's own loader (step 3). In the widget a tap with the app stopped costs the same as one with it running, because the app is
not involved; a tap on a stopped extension is the unmeasured case above.

**Where a widget tap's time goes (dice, warm, ms after the touch call; one tap of J-0654, the others within 10 ms; the 585 ms timeline in that tap's lines is not the tapped widget's: most likely another placed widget of the same kind, reloaded by the explicit reload of item 2, since the counter and toggle taps, which asked for none, show 1 timeline ask each and the Python taps 2 to 3; not traced to a widget id).** `perform()`
begins 401; the rules check 41 (it reads the 76 KB tree: 3 ms on the small trees); the marker, the action's resolution and Python's readiness 44; the handler 29;
the drawing's check 33 (T-8943's cut: 154 before); the row 7; our reload was asked at 552 (removed since: it came 7 ms before) and `perform()` returns 559; iOS
asked the extension for the timeline 113 ms later (664) and the answer, which reads and decodes the tree, took 129 ms
(793); the first change was on screen 296 ms after that (1,089). Ours is about 160 ms inside `perform()` and 130 in the
provider; iOS's are the 270 before `perform()`, the 113 before it asks and the 300 to draw. No stretch of ours is
anywhere near a second, and nothing on this path waits 2 s.

**What this says about "2+ seconds on every widget".** On the Simulator in the exact gate configuration every tap's first
change comes 0.37 s (rules) to 0.95 s (the dice's 76 KB, 29-frame drawing) after the touch, of which ours is about 0.01 s for the rules widgets (the
rules 3 to 5 ms and the answer 3 to 4 ms in J-20261214-0228) and about 0.29 s for the dice (160 ms in `perform()`, 130 ms in the
provider); Dot and Tic-tac-toe fall between, not broken down.
A wait of 2 s or more appears only where a tap wakes the app (a function that fails rule a, m or b, a build with no lane,
the refresh button's own intent, the App Store build) or where iOS itself is slower on a phone than here; no number on
this Mac can tell which on Jeremy's phone. The phone can: its Export measurements hold, for each tap, `ran` (widget or app),
the `rule` that decided and its figures, and the arrival, run and timeline times on its own clock
(`routes-<id>.jsonl`, T-8204 and T-8212). One export taken right after a Roll tap names the path and the stretch.


<div class="tbl" role="region" tabindex="0" aria-label="Table 33: Step 4. Touch to first visible change, in the TestFlight configuration, scrolls sideways" style="--tw:1352px" markdown="1">

| After (T-9119) | Dice and coin, Roll | Dot | Tic-tac-toe | Counter | Toggle |
|---|---|---|---|---|---|
| Before: touch to first change, warm (J-20261214-0654, above) | 954 ms | 844 ms | 752 ms | 373 ms | 375 ms |
| **After, warm** (3 taps each; the taps' own figures) | **975 ms** (987, 975, 746) | **762 ms** (774, 758, 762) | **815 ms** (815, 853, 779) | **374 ms** (373, 374, 591) | **374 ms** (374, 375, 373) |
| Before: touch to first change, cold | 950 ms | 805 ms | 784 ms | 391 ms | 374 ms |
| **After, cold** (2 taps each, the app stopped first) | **883 ms** (962, 804) | **753 ms** (761, 746) | **972 ms** (1,172, 772) | **505 ms** (628, 382) | **373 ms** (374, 373) |
| After, touch to `perform()` (all taps) | 268 to 326 | 267 to 282 | 282 to 355 | 95 to 160 | 102 to 112 |
| **After, ended extension, cold** (T-10514, 12-20: the extension killed right before each tap, the app stopped; 6 taps, 6 changed the picture) | **3,124 ms** (4,808, 3,131, 3,499, 3,081, 3,118, 3,069) | not measured | not measured | not measured | not measured |
| The same, 12-26, the Dice of T-12994 (4 taps, 4 changed the picture) | **3,138 ms** (3,033, 3,156, 3,137, 3,139) | not measured | not measured | not measured | not measured |
| **After, ended extension, warm** (T-10626, 12-26, the Dice of T-12994: the extension killed right before each tap, the app in the background; 5 taps, 5 changed the picture) | **2,877 ms** (2,969, 3,107, 2,817, 2,862, 2,877) | not measured | not measured | not measured | not measured |

</div>


**After (T-9119), measured 12-19.** Method as in "How" above and the Before row: `TapStagesTests`, the iPhone 17e Simulator, iOS 27.2, Debug,
the gate condition compiled in by the recipe of step 2 (a hand edit of `project.yml` and the test's armed flag in the work copy for the job, put back
with `git checkout` once the job was queued; nothing of it is committed), the touch from XCTest's "Synthesize event" line, the first change the first
screenshot that differs (plus or minus 85 ms). Code: this branch's tip c7cac2cb23 (main's 11 newer commits change no file under pywidget/ios; one adds a
paragraph to this note) plus the two measuring edits; it contains the `LaneRerunRule` change of T-9119 and everything T-7406, T-8088 and T-10126 did since. The
test was split in two jobs so each stays under the runner's 1,800 s limit (the earlier attempts, below, did not):

* **J-20261219-1714-land-chk-a5ab71-1-1041f0** (5:15 PM to 5:45 PM ET, 1,731 s, exit 0; Dice and Dot): **the test ran twice.** Its first run failed after 614 s at
  `WidgetKitCheckTests.swift:3761`, "no ["Dot"] row in the widget's choices after 38 s" (the test could not find Dot in the widget gallery's list, which is
  the test's search, not a tap), and the runner's second iteration passed (688 s). The figures above are the passing iteration (taps 1 to 10 of
  ops/evidence/T-9119/gate-after-a-it2-taps.jsonl). The failed first run had already tapped Dice five times, and they are a second sample, not folded into
  the medians: cold 963 ms (one tap); warm 956 and 970 ms; **two of the five taps changed nothing in 46 screenshots (7 s)**: in one the extension ran the
  Python (`perform()` returned 492 ms after the call) and **iOS never asked it for a new timeline at all**, in the other the timeline was asked, answered and
  drawn and the picture did not differ in the tapped part. Why: "The two unchanged pictures" below; both are in `gate-after-a-it1-taps.jsonl` and `gate-after-a-it1-ages.txt`. A picture
  that does not change after a tap would read as a long wait to a person, so these two are not set aside; they are two of the 20 Python taps made of Dice, Dot and
  Tic-tac-toe (10 in the table, 5 more Dice taps in the failed first run, 5 of Tic-tac-toe), one cold, one warm.
* **J-20261219-1732-land-chk-a5ab71-2-32b046** (5:33 PM to 5:51 PM ET, 1,071 s, exit 0, one run, 648 s; Tic-tac-toe, Counter, Toggle).

Both ran with the runner at `parallel: 4` (other jobs on the Mac at the same time). Both logs carry 15 `-DPYWIDGET_LANE_GATE` compiler lines, 3 of them for
`PyWidgetExtension`, and `T-9119 LANE ... fits` lines for Dice, Dot and Tic-tac-toe (`button ... widget fits timeout 0.5 T 0.014 to 0.083`).
Evidence: ops/evidence/T-9119/ (`gate-after-a-xcodebuild.log.gz`, `gate-after-b-xcodebuild.log.gz` (gunzip before `touch_times.py`), `gate-after-*-result.json`, the taps files, `gate-after-*-touch.txt`
from `touch_times.py`, `gate-after-*-ages.txt` from `tap_ages.py`).

**Is the tap still in the widget on today's code? Yes, for all three premades.** Every one of the 20 Python taps in the two jobs (Dice 10, Dot 5, Tic-tac-toe 5)
wrote the run row `widget/widget_action/ok`, and none wrote an `app/...` row; the rules widgets' taps wrote no run row. Commits since the Before run (3e510c22cc)
that touch the tap's files, none of which changes which path a function takes: T-8943's decode cut (ccf1dc5918), T-8088's `performInWidget` move and decode-once
(45a5893a80, e10fa11414: the same body, in Shared so a unit test drives it), T-10126's `TapReloadMark` (0ac16b803f, ab8e6d26e3: a tap redraws only the tapped widget),
and T-7406's Debug-only marks of the extension's first line and loaded images (909a246fb0, 16b00ac3ae). T-7406's other fixes are the app's start (fix 1), Builder
rules buttons (fix 2), and the in-widget path itself, which is T-8088's (fix 3, already in the Before run). All 30 taps ran in **one extension process per job** (pid 65712,
201 to 1,188 s old, and pid 85839, 193 to 535 s old), so, as in the Before run, **a tap on an extension iOS has ended was not measured**.

**What the comparison shows.** **Nothing changed beyond what a shot can tell apart.** Warm, the five medians are within 82 ms of the Before ones (dice +21, Dot -82,
Tic-tac-toe +63, counter +1, toggle -1); cold, within 67 ms for dice (-67), Dot (-52) and toggle (-1), and further for Tic-tac-toe (+188: its two taps were 1,172 and 772 ms) and
the counter (+114: 628 and 382 ms); with two cold taps each, one slow tap moves a median by that much. Each figure is good to about plus or minus 85 ms, so none of
these is a change. **The time is still what it was: 0.37 s for a rules tap, 0.75 to 0.98 s for a Python tap in the widget; no tap of the 30 took 2 s to change the picture (two showed no change at all, below).** The one
difference in the tap's stages is the count of timeline asks after a tap: **1 for every tap, Python or rules** (the Before run's dice taps drew 2 to 3, the
ones in the Where-the-time-goes paragraph above); that matches T-10126's change (only the tapped widget redraws), but it was not isolated here, and it
did not shorten the touch to first change. The `LaneRerunRule` change itself, whose saving was estimated at about 40 ms for the dice, is below this method's
resolution, so these figures can neither show it nor rule it out; the unit test that holds its equivalence is the evidence it changes no answer.

**Where a multi-second wait remains (found, not fixed here).** (1) A tap whose function does not fit, or the App Store build (no lane): the app wakes, 1.2 s
warm and about 5.2 to 5.5 s cold on this Simulator, as measured in "After (T-7406)" above and unchanged by this task. (2) A tap on an extension iOS has ended (a phone
does this between taps): not in these two jobs; measured since (T-10514; Simulator, Debug with the gate condition), about 3.1 s with the app stopped and 2.9 s with it in the background. (3) The two unchanged pictures in the
failed first iteration above: read below (T-10514). The phone's Export measurements still say which path a tap took.

**The two unchanged pictures (T-10514, 12-20 and 12-26, Idris).** Read from the stage lines with `ops/evidence/T-10514/tap_causes.py` over
`ops/evidence/T-9119/gate-after-a-it1-taps.jsonl` (all five taps in one extension, pid 65712, 200 to 256 s old). Tap 1 and tap 2 are the file's `n`, which counts from 0. They are two different things, and only the first is settled:

* **Tap 1 (cold): a reload that never came.** The extension ran the Roll (`perform()` 408 to 492 ms after the `tap()` call), wrote the
  new tree (486 ms) and returned; then no `ext: timeline begins` line came in the 12 s the test reads. Our code had nothing left to
  do: the one redraw after a tap in the widget is iOS's own reload after a Button's App Intent returns (T-9119 took ours out, and the
  extension's `sink: reload asked` line asks for none). **iOS's budget does not fit:** Apple's page says a widget's App Intent does
  not count against it (section 1, "What does not count") and that a tap on a button "always" gives a reload (K1), and iOS asked as usual
  at the three taps that followed (648, 685 and 679 ms after the call). So it is one lost reload, on iOS's side; why it was lost,
  nothing written inside the extension can tell.
* **Tap 2 (warm): asked, answered, and the picture stayed.** iOS asked at 648 ms and had its answer at 662; the 40 shots whose figures are
  kept then differ from the rest picture by exactly 0, and all 46 by less than the 0.02 line. The answer reads tree.json, which the tap had
  written 156 ms before. That run did not keep the dice before and after, so two readings stay open: **the Roll landed on the faces already
  shown** (1 in 36 for two dice), or iOS did not put its answer on the screen. **Not settled.** A tap with the same marks was caught on
  12-26 with its dice kept, and it was a repeat (next paragraph), so a repeat can look like this; that does not show this tap was one.
  The tumble the Dice of 12-19 drew at every Roll does not decide it either: the 12-19 recording on the Mac mini's Simulator has no
  tumble frames, only a jump to the landed faces ("A first change is a jump", above), so a repeat could have passed there without a trace.
* **How often, in `TapStagesTests`' gate runs on the Simulator.** 2 of those 5 taps, and none in the others kept up to 12-20: 0 of 25 Before
  (J-20261214-0654), 0 of 10 and 0 of 15 in the After jobs' passing runs, 0 of 20 plain taps in the 12-20 run below. On 12-26, 1 of 12 plain taps, its cause known.
* **A third kind, on the iPhone SE, not explained.** At 2:33:03 PM ET on 12-24, 1 of the 24 Rolls that run made inside the widget was handed to
  Python and never answered: nothing saved, nothing drawn, and the next marks come from new processes ("The two taps whose dice really stayed the
  same", in the iPhone SE's part). It is the only recorded one whose Python run did not finish. None of the 47 Simulator Rolls of 12-20 and 12-26
  below did this; a phone record of the cause, or 100 Rolls in the widget without it, is still owed (T-10514).

**One unchanged picture with its cause on record: the same faces again (T-10514, 12-26, Idris).** J-20261226-2149-land-chk-a5ab71-2-191184,
the run described below, whose taps are counted from 1 here and in the pictures' names (tap 3 is `n` 2 in the file). Tap 3, a warm Roll in the widget, went from 1 and 3 to **1 and 3** (`rolls` 2 to 3). Everything ran as at the other
taps: `perform()` returned 435 ms after the call, iOS asked at 588 and had its answer at 621. The 37 shots of the next 10 s, and the whole widget
at the end, differ from the picture before by exactly 0; the pictures are `ops/evidence/T-10514/gate-1226-tap3-before.jpg` and `-after.jpg`.
So it is neither a lost reload nor iOS's budget: the new picture was the old one.

* **What a person sees.** The Dice turns once at every Roll, a repeat too (`documents/app/premade-dice.md`), so where the turn plays, a repeat
  still shows. With Reduce Motion on, or in Always On, nothing moves by design, and a repeat then changes nothing at all. For fair dice
  and coins that is 1 Roll in 36 with two six-sided dice, 1 in 6 with one, and **1 Flip in 2 with one coin** (worked out, not measured).
* **No turn was seen in this run.** At all 20 taps that changed, the first changed shot differs from the rest picture by the same figure as the
  settled one; in the 9 whose pictures were kept (tap 13 to tap 21) the two are the same byte for byte. Yet the turn is written as 0.6 s, the total changes only after it, and a shot takes about 0.16 s. Why the Simulator plays none is not
  known, and whether today's Dice turns on an iPhone at a repeat has not been filmed (T-12731 has the Dice's motion).
* **Ours, not mended here:** a Roll that repeats should leave some mark when nothing may move. What that mark is changes the widget's look, so it
  is Maren's choice.

**A tap on an extension iOS has ended (T-10514), J-20261220-0524-land-chk-a5ab71-3-425bb6** (MacBook runner, iPhone 17e Simulator, iOS 27.2, Debug
with the gate condition by step 2's recipe, `parallel: 4`, 6:10 to 6:29 AM ET 12-20; the Dice of before T-12994; 2 cold, 8 warm and 3
ended-cold taps in each of two iterations; exit 65, both iterations stopped at the first ended-warm tap, "the dice widget left the Home
Screen" after the test had opened the app). Evidence: `ops/evidence/T-10514/` (`gate-ended-taps.jsonl`, `gate-ended-xcodebuild.log.gz`, `gate-ended-result.json`).

* **Plain taps:** 20 of 20 changed the picture, each with one timeline ask and `rolls` one higher. Touch to first change, warm: **767 ms** median of 16
  (754 to 793); cold: 977, 765, 962 and 765 ms.
* **Ended extension, the app stopped:** 6 of 6 changed the picture, **3,124 ms** median (3,069 to 4,808; the 4,808 is the first one of the job), about 2.3 s
  more than on a running extension. No extension line came between the kill and the touch. (The first iteration's touches were read
  on 12-26: `touch_times.py` had skipped a "Start Test" line that says `t = 0.01s`.)
* **Where it goes** (the second iteration, ms after the call): the new extension is 1.8 s old at `perform()`, so iOS started it about
  0.4 s after the call; its first line of ours (`ext: bundle init`) comes at 2,128 to 2,189, **about 1.7 s after the process began**, before any
  code of ours; `perform()` follows 73 to 134 ms later, Python is ready 115 to 129 ms after that, `perform()` returns at 2,481 to 2,541; iOS asks
  for the timeline 156 to 176 ms later and the picture changes 536 to 581 ms after the ask. Ours is about 0.4 s of the 3.1 s.

**The same on today's Dice, and with the app in the background (T-10514 and T-10626, 12-26), J-20261226-2149-land-chk-a5ab71-2-191184** (MacBook
runner, iPhone 17e Simulator, iOS 27.2, 9:49 to 10:01 PM ET, `parallel: 2`, exit 0, one run, 487 s). **The configuration is Debug with
`PYWIDGET_LANE_GATE` on the five Debug lines of `project.yml`** (step 2's recipe: a hand edit in the work copy for this one job, put back after it and never
committed). That is the condition under which TestFlight's builds run a widget's Python inside the widget; this was a Debug build on a Simulator, not the TestFlight archive. 15 compiler lines carry the
condition, 3 of them for `PyWidgetExtension`; all 21 taps wrote `widget/widget_action/ok`. The dice are found in the shot at 1 pixel a point (`scale` 1), and
the kept pictures show them. Evidence: `ops/evidence/T-10514/gate-1226-*`.

* **Plain taps:** 2 cold (911, 886 ms) and 10 warm, of which 9 changed the picture, **750 ms** median (744 to 991), and one repeated its faces (above).
  All 12 ran in one extension, 169 to 284 s old, with one timeline ask each.
* **Ended extension:** 9 of 9 changed the picture, **3,138 ms** with the app stopped and **2,877 ms** with it in the background. Each time the extension
  was gone at the touch and a new process ran the Roll (`ended_held`). The two medians are 0.26 s apart, so an app in the background helps little; most of the wait is the extension's own start.
* **Where it goes** (all 9, ms after the call): the new process starts at about 0.4 s, `ext: bundle init` comes at 1,967 to 2,418 with 810 images loaded, **1.6 to 2.0 s
  after the process began**; `perform()` 68 to 101 ms later, Python ready 119 to 152 ms after that; iOS asks for the timeline 224 to 334 ms after
  `perform()` returns, and the picture changes 294 to 496 ms after the ask.

**What loads in the ended extension's 1.7 s (T-10626, 12-20, Idris): StoreKit, linked by our own code.** The extension
links `StoreKit` directly: `Shared/ProEntitlement.swift` and `Shared/TesterPro.swift` import it in every target built without
`PYWIDGET_DEFERRED_STORE`, and only the app is built with it (T-7877 put the app's StoreKit behind DeferredKit; still so on main
12-26). Method as on 12-08 (the app's probe): one-file binaries linked with a framework set (`swiftc`, no app code) and the
installed extension itself, each started with `simctl spawn` and `DYLD_PRINT_LIBRARIES=1` on this Mac's iPhone 17e Simulator,
**iOS 27.0** (the runner's 27.2 was not installed here), 3 rounds in turn, load about 37. Evidence:
`ops/evidence/T-10626/dyld-probe/` (`run1.txt`, `extension-images.txt`, the scripts).


<div class="tbl" role="region" tabindex="0" aria-label="Table 34: Step 4. Touch to first visible change, in the TestFlight configuration, scrolls sideways" data-n="4" style="--tw:996px" markdown="1">

| Linked with | Process age at `main`, ms (3 runs) | Images loaded, then moved to "delayed" | Images left |
|---|---|---|---|
| The extension's own set (WidgetKit, SwiftUI, AppIntents, CloudKit, CoreMotion, EventKit, StoreKit, ...; the exact list given to this probe was not kept, `extension-images.txt` lists 17 of Apple's that the extension links) | 2,091, 2,038, 2,093 | 1,224, 415 | 809 |
| The same set without StoreKit | 382, 380, 386 | 604, 9 | 595 |
| WidgetKit, SwiftUI, Foundation, AppIntents | 458, 318, 318 | 566, 22 | 544 |
| Those four and StoreKit | 3,315, 2,036, 2,092 | 1,224, 415 | 809 |
| The set without EventKit / without CloudKit | 2,043 to 2,064 / 2,001 to 2,039 | 1,224, 415 | 809 |
| The set without StoreKit, EventKit and CloudKit | 340, 329, 333 | 567, 22 | 545 |
| **The installed PyWidgetExtension** (Debug, 12-19) | (not timed: it stops outside an extension host) | **1,226, 415** | **811** |

</div>


**Reading.** StoreKit alone is the loader's 1.7 s: with it `main` comes at 2,040 to 2,090 ms, without it at 380 to 386, as a bare
WidgetKit binary does. EventKit, CloudKit and the rest cost nothing that shows. The runner's `ext: bundle init` reads **810** images on iOS 27.2
in every ended tap, so it is the same load. That corrects "What a cold dice tap's 5.2 s is made of now" above ("the other 800 are SwiftUI's
and WidgetKit's and the system's"): about 215 of the 810 are StoreKit's, and they are what costs the time. Limits: a Simulator on iOS
27.0; the iOS 26.0 Simulator paid 0.3 s for the same link on 12-08, and a phone loads system images from its shared cache, so a
phone's share is not known.

**Not cut here: T-10520 has it** (cut what the app and its widgets load at start). The cut is ours: build the extension with
`PYWIDGET_DEFERRED_STORE` and DeferredKit (`project.yml`, `Shared/ProEntitlement.swift`), as T-7877 did for the app. Loading it late alone would
only move the 1.7 s to the first `ProEntitlement.gates()` of a premade's timeline, and the Dice is one: the Pro read has to be
skipped or answered from a saved value there too (nothing is Pro since T-10026).

**The earlier attempts at this row (12-14), and `gate-after-b2.log`.** That log is the LaneRerunRule change's own try, not a partial After: J-20261214-0755-land-chk-a5ab71-4-012b43
(stopped by the runner at its 1,801 s limit) and J-20261214-0826-land-chk-a5ab71-4-110d8f (exit 75, still running when the wait ended); it holds no
`TAPSTAGES` line (0 of them), so no figure came from it. The change: `LaneRerunRule.reruns` no longer reads and decodes tree.json when the widget's last run is under 15
minutes old (the floor), since inside it nothing is due whatever the tree asks. It gives the same answer as before at the floor's edges
(`RefreshTapTests.testTheVerdictAtTheFloorsEdgesIsTheFullRulesWhateverTheTreeAsks`; it cannot fail on the old code, which
gave the same verdicts, so it holds the equivalence, not the saving). Units for the final code (after the explicit reload came out): J-20261214-1207-land-chk-a5ab71-4-123aab,
400 tests in the 17 classes the change touches, 0 failures; host suite `run_host.py --both` 8,426 tests, 0 failed suites (run by hand in this clone, not a queued job, so it has no job ID).
{% endraw %}

</div>
