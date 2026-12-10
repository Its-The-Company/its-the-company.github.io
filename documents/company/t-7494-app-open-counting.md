---
layout: "default"
title: "Counting app opens with a Shortcuts automation: findings (T-7494)"
section: "documents"
description: "Words used. Documented means an Apple page I hold says it. Reported means a third party, a snippet or a forum says it. Needs a phone means nobody here can settle it without an iPhone on iOS 27."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7494-app-open-counting.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/T-7494-app-open-counting.md</code></span></div><h1>Counting app opens with a Shortcuts automation: findings (T-7494)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, Thu 2026-12-10, written 5:37 PM ET. Stage 3 of [`ops/plans/home-screen-planner.md`](home-screen-planner.html), from Investor an Investor'
answer on #325 (c7453772040, 2:34 AM ET 12-06, Q1 A): apps start in a ranked guess by kind, the person corrects it, and
"counting app opens through a Shortcuts automation is researched and phone-tested as a later stage". Research only:
nothing in `pywidget/` or any docs page changes here.

**How to read the sources.**
- **[W310]** Apple's WWDC 2026 session 310, "What's new in Shortcuts", transcript. Read signed out under the Investors'
  <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> (#64 c6408282742), one page, 2026-12-10 5:35:59 PM ET:
  `research/inbound/apple/developer.apple.com/videos_play_wwdc2026_310-5ce9d42b.html`. It was the 4th Apple page the
  company read today, under the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> of 12.
- **[G]** App Review Guidelines, the copy saved 2026-11-12 (T-4127),
  `research/inbound/apple/developer.apple.com/app-store_review_guidelines-7d7ba114.html`. Not fetched again.
- **[L]** Apple Developer Program License Agreement, the lines quoted in
  `research/inbound/T-7483/apple-guidelines-and-license-excerpts.txt` (T-7483).
- **[P]** Apple's "App privacy details" page, saved 2026-10-26 (T-0035),
  `research/inbound/apple/developer.apple.com/app-store_app-privacy-details-f876a284.html`. Not fetched again.
- **[M]** Apple's App Intents `IntentModes` page, saved 2026-11-15 (T-4542),
  `research/inbound/apple/developer.apple.com/documentation_appintents_intentmodes.md-d297a73c.html`.
- **[1sec]** one sec's help article "Initial Shortcuts Setup on iOS 27+": `research/inbound/T-7494/one-sec-ios27-shortcuts-setup.txt`
  (line numbers given). one sec is an App Store app whose method is exactly this: automations that run when a chosen
  app opens. This is the vendor's own page, so it is **reported**, not documented.
- **[S1] to [S13]** search-result snippets, not pages read: `research/inbound/T-7494/search-snippets-2026-12-10.txt`.
  Apple's Shortcuts User Guide and "What's new" notes are on support.apple.com, which `tools/terms_guard.py` refuses
  (Apple's site terms), so I only have their snippets. Forums are not documentation under the 10-26 ruling.
- **Code**: this copy at 3f768f6d5c, read only.

**Words used.** **Documented** means an Apple page I hold says it. **Reported** means a third party, a snippet or a
forum says it. **Needs a phone** means nobody here can settle it without an iPhone on iOS 27.

## The plain answer

1. **Yes, it can count, on the phone, with nothing sent anywhere.** The person makes a personal automation, "when
   [Instagram] is opened", whose one action is a new pywidget action, "Count App Open", with one of their layout's app
   tiles chosen in it. Each run adds one to that tile's count in a small file beside the layout. pywidget itself reads
   nothing about other apps. It only hears "this tile's app opened" from the person's own automation.
2. **pywidget is not told which app fired the automation.** No page I could read documents an input naming the app,
   so plan on **one automation per app**, each with its tile chosen in the action. Whether the automation's input
   names the app is test 4 below. If it does, one automation could cover many apps.
3. **Does it run without asking each time on iOS 27? Probably yes, but it is not documented and it needs a phone.**
   Apple's guide (snippet only, [S7]) says an automation asks by notification at first, and "you can also edit a
   personal automation to run without asking". On iOS 27 one sec's "Immediate Interventions trigger when you open the
   target app" ([1sec] lines 16 to 17), which can only work if the automation runs without asking. Whether a banner
   still shows each time is unknown on iOS 27. On iOS 26.0 one person reports there was no way to turn it off [S3].
4. **App Review: allowed, if the words are honest.** The rules are App Intents used for their purpose ([G] 2.5.1),
   counting only with the person's consent and an easy way out ([G] 5.1.1), no reuse or profiling ([G] 5.1.2), and copy
   that says "opens counted by your automation", never "screen time" or "your most used apps" ([G] 2.3.1). This
   feature adds nothing to the privacy label, because Apple defines "collect" as "transmitting data off the device"
   ([P]). Screen Time's license is not touched: no Family Controls.
5. **Estimate: likely 1.85 slot weeks (best 1.05, worst 3.8)**, section 6. The worst case comes from one finding in the
   code: every launch of the app, including a background launch for a Shortcuts action, starts Python early
   (`PyWidgetApp.swift`, T-7406). A count run on every app open must not pay for that.
6. **Recommendation:** build it as a **hint the person applies**, not a silent re-rank. The usage step shows each
   counted app's opens over the last 28 days, and one button, "Use counts", turns them into Daily, Sometimes and Rarely
   answers the person can still change. Count opens only, not closes. One P3 build line is added (section 7).

## 1. Can an automation run a pywidget action that counts?

**The trigger.** Apple's iOS 26 "What's new in Shortcuts" lists an App trigger, "When 'Weather' is opened or closed"
(snippet [S1]; the page is on support.apple.com, not read). iOS 27 moves automations into the shortcut editor: "Automations
now live directly in the Shortcuts editor, alongside the actions that run in a shortcut and they're easier to set up than
ever. To browse them and add one to a shortcut, you can visit the 'Automation' section in the editor" ([W310]). The
session names three new triggers (screenshot, keyboard, notification) and does not say the App trigger was removed;
one sec relies on it on iOS 27 ([1sec] lines 2 to 4). **Documented** for iOS 27: automations live in the editor.
**Reported**: the App trigger still exists on iOS 27.

**The action.** pywidget already gives Shortcuts six actions through App Intents. Five have `openAppWhenRun = false`, so
they run without bringing pywidget to the front: Run Script and Run Script with Input (`App/Intents/RunScriptIntents.swift`),
Refresh Widgets (`Shared/RefreshWidgetsIntent.swift`), and T-7493's two Home Screen guide actions
(`App/Intents/HomeScreenGuideIntents.swift`). The sixth, Open Page, has `openAppWhenRun = true`, since it shows a Page
full screen (`App/Intents/OpenPageIntent.swift` line 79).
Apple documents that an intent can declare it runs in the background (`IntentModes.background`, "the action can run in
the background", [M]). A counting action is the same shape as T-7493's "Start Home Screen Guides Over": a small
`perform()` that writes one file beside the layout.

**Where the count lives.** The packet assumed the App Group. The code points elsewhere. The layout is kept in the app's
own container, `Application Support/pywidget/home-screen/`, not the App Group (`Layouts/HomeScreenLayoutStore.swift`,
T-7487), and T-7493 already keeps a third small file there (`guide-page.json`). An action declared in the app target
runs in the app's process, so a fourth file, for example `app-opens.json`, belongs beside them. It is never in Files,
never in a project and never sent anywhere. The App Group is needed only in the worst case (section 6): if the action
has to move to an App Intents extension to avoid the app's launch cost.

**What the action receives.**
- **Not the app that fired it, as far as anything documented says.** No page I could read gives the App automation an
  input that names the app. Apple's guide (snippet [S5]) only says a host app's input goes to the first action. One
  Apple Community user reports an "Is Frontmost" property in the App category of inputs [S6], which is not the same
  thing. An Apple engineer's 2024 forum reply, quoted in a newer thread, says there was no supported way to act on the
  trigger's bundle identifier [S9]. **Needs a phone** (test 4).
- **So: one automation per app, with a parameter.** The action takes one parameter, "App", whose choices are the app
  tiles in the person's layout: an `AppEntity` with a query, copied from `ScriptEntity` and `ScriptQuery` in
  `RunScriptIntents.swift`. one sec works the same way, one app at a time ("Search for the app you're looking to add ...
  and select it from the list", [1sec] lines 12 to 14).
- **The tile needs an identity that lasts.** Today a `LayoutTile` has a kind, a symbol, a typed name, a colour and the
  person's answer, and no id (`Layouts/HomeScreenLayout.swift`). Names need not be unique, and a rename would lose the
  count. Counting therefore needs an optional stable `id` on app tiles in `layout.json`, which touches the strict reader
  (`HomeScreenLayoutReader.swift`; today `optional: ["usage"]`). The cheaper best case keys counts by the tile's name
  and accepts that a rename starts the count again.
- **Two apps in one automation count as one.** If a person picks Instagram and TikTok in the same automation, the
  action cannot tell them apart and both add to the one tile chosen in it. The setup steps say "one app per automation".

**What a count means.** "Is Opened" counts the times an app came to the front. That is not time spent in it, and an app
someone keeps open for an hour counts once. Whether switching back to an app through the app switcher, or opening it from
a notification or Spotlight, also counts is **reported nowhere I could read; needs a phone** (test 3). "Is Closed" adds
nothing to a ranking and has a reported bug: on iOS 26.6 it fires when Control Center or Notification Center is opened
[S4]. So count **opens only**.

**What it costs the phone.** Each counted open launches pywidget in the background if it isn't running. Today that
launch starts Python early on every normal launch (`PyWidgetApp.swift` lines 56 to 66, T-7406), so a count could cost a
Python start each time someone opens Instagram. The build must measure this, then either skip the early start for a
launch that only counts, or move the action to an extension (section 6).

## 2. The setup steps, and the taps

There are two routes. Neither tap count is checked on an iOS 27 iPhone, and test 6 counts them.

**A. By hand, the route Apple documents for any app.** These steps follow the pre-iOS 27 flow (Automation tab, then +).
iOS 27 moves automations into the editor [W310], so the button names may differ.
1. In PyWidget, on the Home Screen layout's Usage step, tap the app's row, then **Count opens…**. A sheet shows these
   steps with the app's tile already named. (Drawn by Maren. This sheet does not exist yet.)
2. Open **Shortcuts** and start a new automation (iOS 26: Automation tab, **+**; iOS 27: a new shortcut's
   **Automation** section).
3. Choose **App**, tap **Choose**, search for and pick **one** app, then tap **Done**.
4. Leave **Is Opened** on and **Is Closed** off.
5. Choose **Run Immediately** and turn **Notify When Run** off (if it is offered).
6. Add the action: search "Count App Open", tap PyWidget's action, tap **App**, and pick the same app's tile.
7. Tap **Done**.

That is about **12 taps and one search per app**. For the six apps a person most wants ranked, that is roughly 70 taps,
which is too many to ask for every app. So the sheet should suggest counting **only the apps the person is unsure
about**, and leave the rest to the guess and their own answers.

**B. A ready-made automation, on iOS 27 only (reported).** one sec writes: "With iOS 27, Apple has finally introduced
installing Automations automatically ... Simply tap on 'Add Intervention to Shortcuts', enable the automation inside the
import flow, and tap 'Add Shortcut'" ([1sec] lines 4 to 7). It also reports a bug where "Add Shortcut" fails, with a
workaround and a feedback number (lines 35 to 37). If pywidget could hand Shortcuts a ready shortcut with its automation
inside, setup would drop to about **4 taps per app** (pick the app, turn the automation on, Add Shortcut, back). **I
found no Apple page that says how an app offers one.** [W310] says automations now sit inside a shortcut, which fits a
shared shortcut that carries its automation, and MacStories mentions "a shareable automation that the user must enable"
[S10]. If it works through an iCloud shortcut link, publishing that link needs an Apple ID sign-in and is a public post,
so it would be the Investors' to approve and do, not the company's. **Open question, not for this stage.**

## 3. Does it run without asking, on iOS 26 and 27?


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 3. Does it run without asking, on iOS 26 and 27?, scrolls sideways" style="--tw:1280px" markdown="1">

| Point | iOS 26 | iOS 27 | Status |
|---|---|---|---|
| An App-trigger automation can run without asking | Apple's guide: a new automation asks by notification at first; "You can also edit a personal automation to run without asking" [S7] | one sec's immediate interventions fire on opening [1sec] lines 16 to 17 | **Reported** (snippet and vendor); not on any Apple page I could read |
| The control's name ("Run Immediately", "Run After Confirmation") | A community reply uses "Run Immediately" [S13] | Automations moved into the editor [W310]; names not given | **Needs a phone** |
| "Notify When Run" switch | Shown once asking is off, in the iOS 15.4 flow [S2]; on iOS 26.0 one user found **no such switch** for a mail trigger and got a notice every run [S3] | Not found | **Reported** for 26; **needs a phone** for 27 |
| A banner each run | Depends on the switch above | Unknown | **Needs a phone** |
| Shortcuts asks once, "Allow … to share data with PyWidget?" | Unknown for an action whose only input is a fixed tile | Unknown | **Needs a phone** |
| "Is Closed" fires falsely | Reported on 26.6 when Control Center opens [S4] | Unknown | **Reported**; avoided by counting opens only |

</div>


In short: the run-without-asking setting is described only by Apple's own guide, which we may not read, and by an App
Store app that depends on it. A banner every run would make the feature annoying, not impossible, so the phone check
decides how strongly the setup sheet recommends it.

## 4. App Review and privacy

- **[G] 2.5.1**: "Apps should use APIs and frameworks for their intended purposes." App Intents exist to give
  Shortcuts actions, and the person builds the automation. pywidget uses no private API and does not read the
  foreground app.
- **[G] 2.5.4**: "Multitasking apps may only use background services for their intended purposes." Nothing here asks
  for a background mode. The system runs the action when the person's automation calls it, as it does for Run Script.
- **[G] 5.1.1 (i)**: the privacy policy must "identify what data, if any, the app/service collects ... and all uses of
  that data". The policy and the docs page should add a sentence: counts of the opens your automations report, kept only
  on this iPhone, used only to rank the apps in your layout.
- **[G] 5.1.1 (ii)**: "Apps that collect user or usage data must secure user consent ... Paid functionality must not be
  dependent on or require a user to grant access to this data. Apps must also provide the customer with an easily
  accessible and understandable way to withdraw consent." Building the automation is the consent, and nothing counts
  without it. Withdrawing is deleting the automation, plus a **Forget counts** button in the Usage step that deletes the
  file. No Pro feature may depend on counting.
- **[G] 5.1.1 (iii)** data minimization: keep one number per tile per day, for the last 28 days. No times of day, no
  closes, no other apps' names beyond what the person typed.
- **[G] 5.1.2 (ii) and (iii)**: "Data collected for one purpose may not be repurposed without further consent"; apps
  "should not attempt to surreptitiously build a user profile". The counts rank the layout and nothing else, never
  analytics, and the person sees all of them in the Usage step.
- **[G] 2.3.1**: accuracy. Say "opens counted by your automations", never "screen time", "time spent" or "your most used
  apps". An app with no automation shows no count, not zero. Store text must not suggest pywidget sees app usage by
  itself.
- **Privacy label [P]**: "'Collect' refers to transmitting data off the device in a way that allows you and/or your
  third-party partners to access it for a period longer than what is necessary to service the transmitted request in
  real time." The counts never leave the iPhone, so this feature adds nothing to the label (I did not check what the
  app's current label says). If the app's own backup
  or export (`App/Backup/`) would carry the file, the build should leave it out, so it never leaves the device by our
  hand either.
- **Not touched**: Screen Time's license and Family Controls ([L] 3.3.3 P, T-7483 section 2). pywidget asks for no
  entitlement and no permission.
- **The plan's line "no other app's activity is ever read"** (plan, "What the answers decided") stays true only in
  this sense: pywidget reads nothing, and the person's own automation tells it about an open. That is a reading of the
  line, so I name it here for the Investors to confirm, since a count of Instagram opens is still a fact about another
  app.
- **Prior art (reported)**: one sec is on the App Store and works through App-opened automations that call its own
  actions [1sec]. That suggests App Review accepts the pattern. It is not a ruling.

## 5. Phone test for the Investors' TestFlight list (#422)

It gates nothing: the Investors' ruling of 11-29, 8:54 PM ET (#325 c7266537020), recorded as Ines's dated line of 12-10
in [`ops/plans/pywidget/plan.md`](../pywidget/pywidget-plan.html) (T-6256). It needs no new build, because it uses the Run Script action already in
TestFlight with a five-line script. An iPhone on iOS 27, about 20 minutes. Start a screen recording first. The names of
Shortcuts' buttons come from reports, not iOS 27, so note any that differ.

1. In PyWidget, make a project named **Count test** with this script, and run it once from the editor:
   ```python
   import sys
   from pywidget import files
   p = files.documents() / "opens.txt"
   with open(p, "a") as f: f.write(" ".join(sys.argv[1:]) + "\n")
   print(len(p.read_text().splitlines()))
   ```
   Look for: it prints **1**.
2. In **Shortcuts**, make a personal automation for **Weather**, **Is Opened** only, that runs PyWidget's **Run
   Script** with the Count test project's script (Run Script lists every `.py` file inside a project, T-0790) and the
   argument `Weather`. Choose to run it without asking, and turn **Notify When Run**
   off if it is offered.
   Look for: whether a run-without-asking choice exists, its exact name, and whether Notify When Run is there.
   Count the taps from opening Shortcuts to the finished automation.
3. Close Shortcuts. Open Weather **five ways**: from the Home Screen, from Spotlight, from the app switcher after using
   another app, from App Library, and once more from the Home Screen.
   Look for: any question before a run, any banner, whether PyWidget ever comes to the front, and whether Weather's
   opening feels slower.
4. Make a second automation for **Clock** and **Calculator together**, running Run Script with **Count test** and, as
   its argument, the automation's **Shortcut Input** (the variable). Open Clock, then Calculator.
5. Restart the iPhone, unlock it, and open Weather once. Then turn on **Low Power Mode** and open Weather once more.
6. Open PyWidget, run **Count test** from the editor with no argument, and read the file's lines in the console
   (`print(open(files.documents() / "opens.txt").read())`).
   Look for: how many `Weather` lines there are (7 opens were made in steps 3 and 5), and what step 4 wrote for Clock
   and Calculator.

**What each outcome changes.**

<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 5. Phone test for the Investors&#x27; TestFlight list (#422), scrolls sideways" style="--tw:640px" markdown="1">

| Outcome | What it changes |
|---|---|
| Runs with no question and no banner | Build as planned. The sheet says "run without asking". |
| Runs with no question but a banner every time | Build anyway. The sheet warns of the banner and suggests counting only two or three apps. |
| Asks every time, or no run-without-asking choice | Don't build the counting. The plan keeps the guess and the person's answers; T-8129 closes with this result. |
| PyWidget comes to the front | The action is wrong for this (Run Script is `openAppWhenRun = false`); report it to Idris as a bug. |
| Weather lines fewer than the opens made | Note which ways were missed. The copy says what is counted ("opens from the Home Screen and Spotlight"). |
| Step 4 wrote the app's name | One automation can cover many apps. The action takes text instead of a tile, and setup drops to one automation. |
| Step 4 wrote nothing, or the same text twice | One automation per app, as planned. |
| Weather visibly slower to open | This probe runs Python through Run Script, so its delay is an upper bound, not the cost of the counting action, which starts no script. The build's own measurement settles it; if even that is slow, the worst case (an extension, or no Python on count launches) becomes the likely one. |
| Run Script shows an error from the automation | The trigger results (asking, banner, taps) still stand; send the error to Idris as a Run Script bug. |
| A count missed after the restart or in Low Power Mode | Say so in the docs page. It does not stop the build. |
| Tap count | Replaces the "about 12 per app" in section 2. |

</div>


## 6. Time estimate (weeks on the company's one Xcode slot)

From the code at 3f768f6d5c, read only. These are my figures, unchecked by an engineer. T-7485 found my earlier ones
low, so I priced each part against the code that exists. The best calibration is T-7493 (one commit, 941e12971d:
an intent file of 121 lines, 42 lines in the store, 240 lines of tests, the docs recipe and a phone card), which both
Idris and I estimated at 0.75.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 6. Time estimate (weeks on the company&#x27;s one Xcode slot), scrolls sideways" style="--tw:1138px" markdown="1">

| Part | Files | Likely (best to worst) | Basis |
|---|---|---|---|
| The "Count App Open" action, its tile entity and query, the counts file, tests | `App/Intents/AppOpenCountIntent.swift` (new), `App/Layouts/AppOpenCounts.swift` (new), `App/Layouts/HomeScreenLayoutStore.swift`, `Tests/AppOpenCountTests.swift` (new) | 0.5 (0.3 to 0.8) | Same shape as T-7493's two actions; the entity and query copy `ScriptEntity` and `ScriptQuery` |
| A lasting id on app tiles | `App/Layouts/HomeScreenLayout.swift`, `App/Layouts/HomeScreenLayoutReader.swift`, `App/Layouts/LayoutEditorModel.swift` | 0.25 (0.1 to 0.5) | Best: key by name, no reader change. Worst: a format version bump for the strict reader |
| Counts in the Usage step: opens per app, "Use counts", "Forget counts" | `App/Layouts/LayoutUsageGuess.swift`, `App/Layouts/LayoutUsageView.swift`, `App/Layouts/LayoutEditorModel.swift` | 0.4 (0.25 to 0.75) | `LayoutUsageGuess.band` already splits a ranking into thirds; counts become one more ranking |
| The setup sheet and the docs page section with its diagram | `App/Layouts/` (new sheet), `documents/app/home-screen-layouts.md`, `documents/app/home_screen_layouts_svg.py` | 0.25 (0.15 to 0.5) | Maren draws and writes the copy (off the slot) |
| The launch cost of a count | `App/PyWidgetApp.swift`; worst case a new App Intents extension target, with counts moved to the App Group | 0.25 (0.1 to 1.0) | Every launch starts Python early today; a count must not |
| VoiceOver, large text and a UI test for the sheet and the Usage step's changes | `UITests/` (new test), the files above | 0.2 (0.15 to 0.25) | T-7485 added this line to my stage 1 figures; I had left it out again |
| **Total** | | **1.85 (1.05 to 3.8)** | |

</div>


Beside the slot: the Investors' phone test (about 20 minutes) and Maren's sheet and copy. Route B in section 2 (the
ready-made automation) is not in these figures.

## 7. Recommendation and board lines

**Build it at P3, as a hint the person applies.** The guess by kind and the person's own Daily, Sometimes and Rarely
answers stay as they are. A tile with an automation shows "Opened 41 times in 28 days", and "Use counts" sets the
answers from the counts in thirds, the way `LayoutUsageGuess.band` sets the guess. The person can still change any of
them. Count opens only. Suggest it for the few apps a person is unsure about, not for every app. Run the phone test
whenever an Investor has 20 minutes. It gates nothing, but the "asks every time" outcome would close the build line
unbuilt.

Board lines added (P3, by `python3 tools/board_tick.py add`):
- **T-8129** (Idris): Count app opens for the Home Screen planner. The checklist in section 5 is for whoever keeps the
  #422 TestFlight list (the company posts nothing from this task). The tool put it on the live board in the main checkout (ops/board.md line 193) and filed it under feature F-455.

## 8. What I could not read or prove

- **Wikipedia: refused.** Four Wikipedia pages (Shortcuts, iOS 17, iOS 26, iOS 27), asked for through its REST API,
  were refused by `tools/terms_guard.py`: `en.wikipedia.org/robots.txt` has `Disallow: /api/` for every user agent
  (saved copy `ops/robots/en.wikipedia.org.txt`). Per worker rule 14 (a refusal stops the item) that item stopped there. I did not try them
  another way.
- **support.apple.com** (Apple's Shortcuts User Guide and its iOS 26 and 27 notes) is closed to our tools by Apple's
  site terms, so every statement about "Run Immediately", "Notify When Run" and the App trigger's input rests on
  snippets ([S1] to [S13]) and one vendor's page.
- **one sec's terms**: `tools/terms_locate.py` found none for one-sec.app (2 fetches). For tutorials.one-sec.app it found
  only its help-desk host's privacy notice (front.com/legal/privacy-notice), which is not the site's terms. The tool
  counted 6 "automation sentences" in it. I re-read them through `terms_guard`: two are site menus, and four are about Front
  itself collecting visitors' data "automatically". None bars a scripted read. Robots.txt allowed the one read, as with
  MacMost in T-7483.
- **How an app hands Shortcuts a ready automation on iOS 27**: no Apple page found.
- **Unproven on a phone**: everything in section 3's "needs a phone" rows; which kinds of opening count; the launch
  cost of a count; behaviour after a restart and in Low Power Mode.
- **The estimate** is mine, unchecked by an engineer.
{% endraw %}

</div>
