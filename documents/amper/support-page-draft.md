---
layout: "default"
title: "pywidget support page: draft for 1.0"
section: "documents"
description: "Wrenna, T-1109 [the support page draft]. Checked against the code at commit 1cde09ab (git rev-parse --short HEAD, 2026-11-02). Nothing here was run on a phone: signing is open (issue #100), so every line that depends on\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/app-store-drafts/' | relative_url }}">← App Store Drafts</a><a href="{{ '/documents/amper/support-page-draft.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Draft</span><span>Day 12 · Mon Nov 2</span><span><code>pywidget/docs/release/support-page-draft.md</code></span></div><h1>pywidget support page: draft for 1.0</h1><div class="byline"><span>By Wrenna, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, T-1109 [the support page draft]. Checked against the code at commit **1cde09ab** (`git rev-parse --short HEAD`, 2026-11-02). Nothing here was run on a phone: signing is open (issue #100), so every line that depends on a phone's behaviour is marked **[unverified]**. Reader: App Review and buyers. `site/pages/support.md` is not changed; T-0788's [the Day 24 sweep] sweep moves this text at the release candidate. Apple requires a Support URL that leads to contact information (app-review-matrix s2c).

## Contact

[[PLACEHOLDER: SUPPORT EMAIL. The Investors give it (same slot as SLOT 2A in the privacy policy draft). NOT AN ADDRESS. Do not publish while this line exists.]]

*Not for the page. If someone asks who makes pywidget, the answer is:* "Igniem is run by two human cofounders." *Only for the direct question "did you use AI?", the answer is:* "Yes, we coded it with AI." [the cofounders see this sentence first]

---

## Questions and answers

### 1. How do I put a widget on my Home Screen?

Touch and hold the Home Screen, tap the plus button, and pick pywidget's "Your widget". Then choose which widget it shows. The list offers the widgets in your projects. To use one of the 23 ready-made widgets, open it in the Gallery and tap **Get** first: that puts your own copy in Projects, and then it is in the list. Adding it from iOS this way is the only route in 1.0; the app has no "Add to Home Screen" button of its own. [unverified on a phone]

Source: `ios/Widget/PyWidget.swift` ("Your widget", "Shows one of your widgets.", T-13487); `ios/Shared/WidgetPlacement.swift` (`WidgetChoices.offered`: a premade is chosen by getting it into Projects first, T-10075); test `testThePickerOffersTheProjectsWidgetsAndNothingElse` in `ios/Tests/WidgetPlacementTests.swift`; "Get" in `ios/App/Gallery/GalleryView.swift`; 23 files in `widgets/premade/`. Corrected 2026-12-24 (T-12262, Wrenna); until then it said the list offered eleven free ready-made widgets.

### 2. How fresh is my widget?

It depends on what the widget shows. Clocks and countdowns count by themselves and stay live, with no help from the app. Anything that needs new facts (a step count, the forecast, a delay) is only as new as the last time the app ran the widget's script. Opening the app is the sure way to update. iOS may also let the app run your widgets in the background now and then, when iOS chooses. The built-in weather is the exception: its forecast, from MET Norway, is read only while pywidget is open in front of you.

Source: app guide 4.3 (added in `ed65b220`) and 3.2; ADR-007 (`docs/decisions/ADR-007-execution-architecture.md`, option b); `widgets/premade/clocks.py` and `countdown.py` with `tests/widgets/test_clocks_after_horizon.py`. Background runs: `ios/App/Bridge/BackgroundRefreshTask.swift` (T-0793).

### 3. Can a widget update without opening the app?

Yes, now and then. iOS can let pywidget run your widgets in the background, with new data from the web too. iOS chooses when, and it may be seldom, so don't count on a set time. Refresh Widgets in a Shortcuts automation (question 9) is another way. The built-in weather is the exception: its forecast is read only while pywidget is open in front of you. [unverified on a phone]

Source: `ios/App/Bridge/BackgroundRefresh.swift` and `BackgroundRefreshTask.swift` (T-0793: a `BGAppRefreshTask` runs the widgets' scripts in the app's process); weather: `ios/Shared/ServiceRecipe.swift` `InUseOnly` (T-12039). Python inside the widget itself is built but switched off in a build a person can get (`WidgetLane.extensionFlag`, `ios/Shared/LaneGuard.swift`). Corrected 2026-12-24 (T-12262, Wrenna); until then the answer was "Not with new data, at this build", untrue since T-0793.

### 4. What is the little clock in the corner of my widget?

That is the stale mark. It means the picture is older than the time your script allowed (`stale_after`). The ready-made widgets set that time themselves: for example Distance 30 minutes, GitHub 45 minutes, Storage 6 hours. A widget whose script sets no `stale_after` never shows the mark. A red circle with an exclamation mark is different: the last run was stopped. To clear either, open pywidget and run the script again.

Source: `ios/Shared/TreeView.swift` (the "clock" icon, accessibility label "Stale"; the "exclamationmark.circle.fill" icon, label "Last run was stopped"); `ios/Shared/TreeTimeline.swift`; ADR-007 7.4; tests `testStaleEntryInsertedBetweenEntries` and `testAbsentStaleAfterIsNeverStale` in `ios/Tests/TreeTimelineTests.swift`; `STALE_AFTER` in `widgets/premade/distance.py`, `github.py`, `storage.py`. Run-again clears it: [unverified on a phone].

### 5. How do I restore pywidget Pro on a new phone?

Open the Pro screen and tap "Restore purchase". It asks the App Store for purchases on your Apple Account and then checks Pro again. If it finds one, Pro is active. If not, the screen says nothing was found. It needs a connection. Restore only runs when you tap it.

Source: `ios/App/Store/ProStore.swift` (`restore()` calls `AppStore.sync()`, then re-reads the entitlement); `ios/App/Store/pro-strings.json` ("link.restore": "Restore purchase"); tests `testRestoreWithAPurchaseAndWithout`, `testFailedRestoreShowsItsOwnLineOnBothScreens` and `testT0051RestoreBringsProPremadesBack` in `ios/Tests/ProStoreTests.swift`. The App Store's real answer is [unverified] until a signed build.

### 6. What does Pro unlock?

Pro is one purchase, not a subscription. Of the 23 ready-made widgets, only Habit tracker is on the Pro list; the other 22 are free. Every editor theme is free to everyone and none is part of Pro (issue #410, option C); no package is gated behind Pro either. The price comes from the App Store, not from a file in the app. The app guide says $14.99 once (issue #87); the build does not hold that figure.

Source: `runtime/pro-flags.json` (`themes.on` false; `packages.on` false); `TIER` in each of the 23 files in `widgets/premade/` (22 "free", `habits.py` "pro"); `runtime/pro_flags.py`; `ios/Shared/ProFlags.swift`. Counted again 2026-12-24 (T-12262, Wrenna); until then it said eleven free. This answer and question 5 go or change with T-10025, which makes every feature free (an Investor #503); until it lands, the build also asks for Pro for Edit with AI and the Animation part.

### 7. Which Python packages come with Amper 1.0?

Amper 1.0 includes NumPy and Pillow; Beautiful Soup, python-dateutil, icalendar, feedparser, Astral and Segno; requests; and what these need. It also has jedi, parso and pyflakes, which the editor uses. Settings > Packages lists them all with their versions. They work in scripts and in widgets that run in the app; a widget that runs on its own on the Home Screen can't use them. Pillow opens and saves PNG, JPEG, GIF, TIFF, WebP and JPEG 2000 pictures; it can't open HEIC, the iPhone camera's usual format, or AVIF. matplotlib, pandas and other compiled packages are not in 1.0. python-dateutil comes without the tzdata package: `dateutil.tz.gettz` uses the time zones already on your device, but its two old calls, `dateutil.zoneinfo.gettz()` and `dateutil.zoneinfo.get_zonefile_instance()`, stop with a message that tzdata is required. 1.0 has no online package install: you cannot download a package inside the app. You can add your own from Files: in Settings > Packages, Add a package from Files takes a pure-Python wheel (.whl) or a zip of Python source, and scripts you run in the app can import it. Nothing is downloaded, and a compiled package is refused with a plain message.

Source: `packages/manifest.toml` (every pin without `waits` or `hold` is in the app); `ios/Tests/AppPackagesLayoutTests.swift`; ADR-003, <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span> lines of 2026-12-24 4:57 PM ET (T-12842, numpy and Pillow) and 6:09 PM ET (T-12843, the pure-Python packages), and its table row on install in v1.0; ADR-006 s3. That these packages work on a phone is [unverified] until `ios/Tests/IncludedPackagesTests.swift` (class `PackageSmokeTests`) has run on one. Install from a file: `ops/v1_scope.json` "install-from-file" (in 1.0, shipped by T-4192; the chair's dated line of 2026-12-10, T-6422); Release build seen on the iPhone 17e Simulator, `pywidget/docs/reviews/t6393-evidence/README.md`. Whether a compiled package that is not in the app (`pandas`) fails cleanly on a phone is [unverified].

### 8. Which version of Python is it?

Python 3.15.1, taken from python.org and unmodified. The app needs iOS 18.0 or later. A few unused parts of Python's standard library are cut out to save space, so a module such as `turtle` is not there. So is `ssl`: pywidget 1.0 carries no OpenSSL, and `import ssl` says so. `hashlib.pbkdf2_hmac`, `hashlib.scrypt` and the hash names only OpenSSL provides (such as ripemd160 and sm3) are not in 1.0; md5, sha1, sha2, sha3 and blake2 are. https still works: use `urllib.request`, requests or `pywidget.http`, which go through Apple's own TLS, trust store and App Transport Security. A server whose certificate does not verify, or one App Transport Security refuses, gives a named error that says which; a download over the bridge's size <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> fails.

Source: `packages/manifest.toml` (`python = "3.15.1"`, `ios_min = "18.0"`); `ios/project.yml` (`deploymentTarget iOS "18.0"`); `ios/App/Runtime/_pywidget_runtime/runner.py` header ("Runs on CPython 3.15.1 on the device"); `runtime/stdlib_manifest.py`; ADR-003; ADR-009 s6 items 1 and 4 and `runtime/stdlib-manifest.json` format 3 (T-4202).

### 9. Does pywidget work with Shortcuts?

Yes, three actions: **Run Script**, **Run Script with Input** and **Refresh Widgets**. A Shortcuts automation can run Refresh Widgets at a time you pick, for example 7:00. Whether an automation fires on time is up to iOS [unverified]. Refresh Widgets has the app run your widgets' scripts and redraw; it does not make a widget live.

Source: `ios/App/Intents/RunScriptIntents.swift` (`RunScriptIntent`, `RunScriptWithInputIntent`, `PyWidgetShortcuts`); `ios/Shared/RefreshWidgetsIntent.swift`; tests `testAppShortcutsListAllFourIntents` (Open Page joined the three in T-7067) and `testRefreshWidgetsCallsReloadOnce` in `ios/Tests/AppIntentsTests.swift`. Automation timing: app guide 9.1.

### 10. What does pywidget send, and to whom?

Nothing of yours goes to us. There is no account or sign-in of ours, no server of ours, no analytics, no ads and no tracking. Your scripts, your widgets and each widget's recent runs are kept on your device. The main things that can leave it:

- **Your scripts.** A script you write or paste can use the internet and send data wherever that script says; that is the script's doing, and it is your call to run it.
- **The weather.** The weather widgets (Next 24 hours, Big and plain, Not by color, Off the grid, Music page, Engine room, Letters only, Ugly on purpose, Small print, Crayon, Fogged window, Hill map, Cut-out letters, Loud comic, Book spines, Messy notebook) and Weather colours send the city you pick to MET Norway, the Norwegian weather service, to get its forecast.
- **Other built-in widgets that connect.** GitHub repository asks GitHub about the repositories you name. Site status and Day phases ask the addresses you type. Some games can be played through Apple's Game Center. The privacy policy names each one.
- **Widgets you share.** A shared widget's data is kept in your iCloud account, and the people you invite can see it.
- **Files you share.** A project, a backup or a Home Screen layout goes where you send it, and anyone who gets the file can read it.
- **Edit with AI,** if you use it. What you ask, the pictures and files you add, and what Claude reads go straight from your device to Anthropic, with your own key. After any message in a project's chat, Claude can read that project's files and the runs of that project's widgets, without asking you first. For a widget's newest run and for its failed runs, that includes what the widget printed and any error message; for failed runs, also the start of what websites answered it. So it can include your location, steps or calendar events, if your project saved or printed them. The chat that works on all your projects can read any project's files, but no runs. A Home Screen layout's own chat can read your layouts, with the names of the apps and shortcuts on them, and any project's files, but no runs, and changes nothing. Anthropic says it deletes what it receives this way within 30 days as a rule, and keeps some of it longer, for example if its safety systems flag a chat; the privacy policy has the details.

The Python packages and the editor run on your device and send nothing. Apple may share crash data if you chose to share analytics with app developers, in iOS settings.

Source: privacy policy draft v3 (`pywidget/docs/release/privacy-policy-draft.md`, "The short version", "Your scripts and the network"); `ios/Privacy/App/PrivacyInfo.xcprivacy` (tracking false, no tracking domains; since 2026-12-24, T-12252, it declares the label's five data types, for what the weather sends to MET Norway and Edit with AI to Anthropic). The Apple analytics line is [recall] in that draft, not confirmed. 2026-12-24 (T-12262 and T-12264, Wrenna): the answer now says that runs are kept, and names what the old one left out: the weather, the other built-in widgets that connect, shared widgets, and Edit with AI (policy draft, "Built-in widgets", "Widgets you share", "Edit with AI"; how long Anthropic keeps it, "How long Anthropic keeps it"). 2026-12-25 (T-12677, Wrenna): "Files you share" added (policy draft, "A backup file you make", "A layout you share"). The words "or a Home Screen layout" are published only with a build that has T-12677; without it the line says "A project or a backup goes where you send it".

### 11. How do I write and run my first script? (DRAFT, T-1760, <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>)

Open pywidget. The editor is the first thing you work in: type or paste Python, then tap **Run**. What your script prints, and any error, shows in the console below the editor. Tap **Stop** if it runs too long. Text typed straight into the editor is scratch and is not saved. To keep a script, tap **Projects**, make a **New Project**, then a **New File** in it. A file in a project is saved when you pause typing, before each Run, and when you leave the app, so a run always uses what you see. Ten example scripts ship with the app (for example a tip splitter, a dice roller and a word count). [unverified on a phone]




### 12. Where are my scripts kept, and how do I move them to another device? (DRAFT, T-1760, C51)

Your scripts live on your device, in the app's own Scripts folder, grouped in projects. Nothing is uploaded to us. If you use Edit with AI, what you ask and what Claude reads go to Anthropic. To move a project: open **Projects**, touch and hold a project (or open it) and choose **Export Project…**. That makes `name.zip` with your `.py` files inside, which you can send to your other device with the share sheet. On the other device, open **Projects**, choose **Import Project…** and pick the zip. Inside a project, **Import Files…** adds single `.py` files, and **Share…** sends one file. There is no iCloud sync: a move is a copy you make yourself. Deleting a project removes its files from the device and cannot be undone. [unverified on a phone]



### 13. What is the little badge in the corner of my widget? (DRAFT, T-1760, C51)

A small clock means the picture is older than your script allowed (`stale_after`). A red circle with an exclamation mark means the last run was stopped; the widget keeps showing the last good picture under it. If a widget has failed before it ever drew a good picture, it should show a card that says "Script error" with a line number and "Tap to open", but that card is not in this build, so this page does not promise it. To clear either mark, open pywidget and run the script again [unverified on a phone]. See also question 4.


---

Page footer, the last line, on its own and beside no feature (ADR-003; the page may not go out for a build that holds Pillow without it):

Includes software developed by the University of California, Berkeley.

---

## Claim-check table (commit 1cde09ab)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Claim-check table (commit 1cde09ab), scrolls sideways" data-n="1" style="--tw:968px" markdown="1">

| Answer | Claim | Evidence | Status |
| --- | --- | --- | --- |
| 1 | Picker lists the projects' widgets only; a premade comes in through Get (2026-12-24) | `WidgetPlacementTests.swift` | code and test; phone [unverified] |
| 2, 3 | The app can run widgets in the background when iOS allows (2026-12-24; the row said there was no such code) | `ios/App/Bridge/BackgroundRefreshTask.swift` (T-0793) | code; phone [unverified] |
| 2 | Clocks and countdowns planned as a row of pictures | `clocks.py`, `countdown.py`, `test_clocks_after_horizon.py` | code and test |
| 3 | Widget-side <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> flag false in Release | `LaneGuard.swift` lines 14 and 16 | code |
| 4 | Clock icon is "Stale", exclamation is "Last run was stopped" | `TreeView.swift` | code |
| 4 | No `stale_after` means never stale | `TreeTimelineTests.swift` | test |
| 5 | Restore calls `AppStore.sync()` then re-reads | `ProStore.swift` | code and tests |
| 6 | 22 free premades and 1 Pro (Habit tracker); themes and packages off (2026-12-24) | `TIER` in `widgets/premade/*.py`, `runtime/pro-flags.json` | file |
| 7 | Nineteen packages: numpy, Pillow and seventeen in plain Python (2026-12-28, T-14335; the row said eighteen, without Pillow) | `packages/manifest.toml`; `IncludedPackagesTests.swift`, `AppPackagesLayoutTests.swift` | code and tests; phone [unverified] |
| 8 | 3.15.1, iOS 18.0 | `manifest.toml`, `project.yml` | file |
| 9 | Three Shortcuts actions | `RunScriptIntents.swift`, `AppIntentsTests.swift` | code and test |
| 10 | No tracking; nothing goes to us, and five data types are declared for what the weather and Edit with AI send to others | `PrivacyInfo.xcprivacy`, privacy policy draft v3 | file |

</div>


## Open items for the owner

- The contact line is a placeholder; the Investors give the address.
- Answer 1's "no Add button of its own" was read from the code, not seen on a phone.
- A copy check: `tools/store_copy_check.py` counts marked store fields only; this file has none, so it was not run. I searched the file for the checker's competitor names by eye and by grep: none appears.
{% endraw %}

</div>
