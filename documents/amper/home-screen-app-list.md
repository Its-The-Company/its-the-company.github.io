---
layout: "default"
title: "Telling the Home Screen designer which apps you have"
section: "documents"
description: "T-9425, Wrenna, 2026-12-21 (Mon). Research only: nothing here is built and nothing was tried on a phone."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/home-screen-app-list.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 61 · Mon Dec 21</span><span><code>pywidget/docs/research/home-screen-app-list.md</code></span></div><h1>Telling the Home Screen designer which apps you have</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-9425, Wrenna, 2026-12-21 (Mon). Research only: nothing here is built and nothing was tried on a phone.

The ask (Investor an Investor, #503 c7716759662, 5:59 PM ET 12-14, item 4): "investigate ways to quickly feed home
screen reader what apps you have. what's the simplest and most intuitive? I can imagine for example screen recording
you scrolling through the app list in Settings, which is ok as an option, but a bit clunky and unpolished. Are there
better options? Or is that worth building?"

**The short answer.** No iOS 27 API lets PyWidget list the apps on a phone. Every route has the person show or tell us.
Of those routes, **screenshots of your own Home Screen pages, read on the phone**, ask the least of the person (one
screenshot per page, which everyone already knows how to take). They are also the only route that gives *where* each
app sits as well as its name. It is worth building, after a one-day test of how well the reading works, and the review
screen it ends on must show names only. See "## Recommendation".

## 0. What exists today, and what "home screen reader" means here

- Nothing in the code is called a home screen reader. I read the ask as **the Home Screen designer** (the planner,
  ADR-013; [`pywidget/docs/design/home-screen-designer.md`](home-screen-designer.html)). Its only "reader", `HomeScreenLayoutReader.swift`, reads
  PyWidget's own layout file (`pywidget.layout`), not the phone.
- I searched `pywidget/ios/App/Layouts/` for `Vision`, `PhotosPicker`, `VNRecognizeText`/`RecognizeText` and
  `FamilyActivity` and found none of them in any file. The one Photos use is `HomeScreenGuideView.swift` line 101,
  `PHPhotoLibrary.requestAuthorization(for: .addOnly)`, which saves the guide pictures *to* Photos and reads nothing.
- **Today's Choose app** (`LayoutAddSheet.swift` lines 436-527; designer doc step 4) is the baseline every option is
  measured against. The person adds **one tile at a time**: tap a free place, App, Choose app, pick a kind (Chat,
  Mail, Camera, Maps, Music, Notes, Shop, Fitness, Phone, Browser, Shortcut, Other; `LayoutAppKind`), and type a name.
  The tile is that kind's SF Symbol and the name, never the app's icon ("Its symbol and your name. PyWidget can't
  show other apps' icons."; T-11548 has since removed this screen and its words). Nothing is read from the phone. Re-creating a full first
  page (about 20 apps and a 4-app dock) this way takes about 24 rounds of tap, pick and type.
- **Kept as it is:** no other company's icon is ever drawn (ADR-013 s1.5; designer doc s1 "Apps"). Every option below
  gives **names** only. An option that would show real icons, or a screenshot behind the grid, goes back to ADR-013's
  marks question, which is the Investors' call. I recommend none of those.

## 1. What iOS allows: the closed doors first


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What iOS allows: the closed doors first, scrolls sideways" style="--tw:960px" markdown="1">

| Door | State | Source |
|---|---|---|
| An API that lists installed apps or reads their icons | **Closed.** None found. In the iOS 27.1 SDK's App Intents interface, the only type that stands for "another app" is `SystemShortcut` (option G below). It is opaque and the person picks it | ADR-013 s1.5; [`app-launcher.md`](app-launcher.html) s3; SDK `AppIntents.swiftinterface` (searched today, iPhoneOS27.1.sdk) |
| Reading the Home Screen layout (pages, folders, dock) | **Closed.** No API. "Apps may only use public APIs" | [G] 2.5.1; T-7483 findings table (my own SDK search covered the App Intents interface only) |
| Private calls that enumerate apps | **Never.** App Review rejection, and a licence breach: "Applications may only use Documented APIs in the manner prescribed by Apple and must not use or call any private APIs" | [G] 2.5.1; [L] 3.3.1 A |
| Checking whether a named app is installed | **Narrow.** `canOpenURL` with schemes declared in `LSApplicationQueriesSchemes`: "Apps linked on or after iOS 27 are limited to a maximum of 25 entries" (option K) | Apple, *canOpenURL(_:)*, saved 2026-11-05 |
| Screen Time's app picker | **Closed to PyWidget** (option L) | [L] 3.3.3 P; FamilyControls pages |
| Configuration profiles / MDM Home Screen layout | **Closed.** "Configuration Profiles cannot be delivered to consumers other than for the purposes of configuration of Wi-Fi, APN, VPN, or MDM settings". (That a Home Screen layout can be set only on supervised, managed devices is [knowledge]; I read no MDM page for it.) | [L] 3.3.5 A |
| A replacement Home Screen | **Closed** | [G] 2.5.8: "Apps that create alternate desktop/home screen environments will be rejected." |

</div>


Sources key: **[G]** App Review Guidelines, saved 2026-12-19 5:34 PM ET
(`research/inbound/apple/developer.apple.com/app-store_review_guidelines-7d7ba114.html`). **[L]** the Apple Developer
Program License Agreement, saved 2026-11-12 3:10 AM ET
(`research/inbound/apple/developer.apple.com/support_terms_apple-developer-program-license-agreement-3b1a90c7.html`),
each section quoted from that copy. **[read today]** pages fetched for this task (s6). **[knowledge]** my
own knowledge of iOS, not confirmed on a page or a phone. support.apple.com (the iPhone and Shortcuts user guides) is a
refused host for our tools (`tools/terms_guard.py`), so **every claim about Settings, the App Library, Live Text,
screenshots or the Shortcuts app's actions is [knowledge]**. I did not confirm any of them for iOS 27 specifically.

## 2. Every way, one by one

Each entry gives: the steps; what it can see (names, order, page and place, folders, dock); privacy and prompts; App
Review fit; build cost for Idris; and the difference from today's Choose app.

### A. Screenshots of your Home Screen pages, read on the phone

- **Steps.** (1) On the Home Screen, take a screenshot of each page (side button plus volume up) [knowledge]. (2) In
  the designer: **Start from my Home Screen** opens the system Photos picker, and you choose those 1 to N
  screenshots. (3) PyWidget reads the labels on the phone and shows **We found 22 apps on 2 pages**. The list is
  names only, set out in each page's grid, and every name can be fixed or removed. (4) **Use these** fills the
  layout, with one Undo.
- **Reading.** Vision's `RecognizeTextRequest` returns `RecognizedTextObservation`s, "An object that contains
  information about both the location and content of text" [read today, *RecognizeTextRequest*]. The location is what
  makes this the only route that can **place** apps. Each label's box sits under one icon cell. With the measured grid
  for that phone (`HomeScreenGridTable.swift`, T-7492; T-8656 for the other sizes), the label's centre gives its column
  and row. The screenshot's pixel size tells which iPhone it is. A Settings list can't do this: it has no positions.
- **Can see:** the names of apps on the pages shot, in their page, row and place; folder **names**.
- **Can't see, and these must be said in the product so the option isn't oversold:**
  1. **The dock.** Dock icons carry no label [knowledge], so text reading can't name them. The dock comes back as
     four "?" app boxes (today's box, T-8657) for the person to fill with Choose app.
  2. **Label-free Home Screens.** The large-icon setting (iOS 18 and later, Home Screen customise, "Large") hides
     every label [knowledge; not checked on iOS 27]. Then nothing on any page can be read. The reader must detect "no
     labels found" and say so plainly ("Your Home Screen hides app names, so we can't read it. Add apps by hand").
  3. **Folders** show only the folder's name, never the apps inside [knowledge]. A folder becomes a tile carrying the
     folder's name. (A folder kind would be a layout-file question: today a folder can only be an app box named
     after it.)
  4. **Apps only in the App Library** never appear on a Home Screen page, so a screenshot can't show them. That suits
     the designer, which plans the pages, but it is not "every app you have".
  5. **Widgets.** A widget has a label too, its app's name under it, and its contents are text as well (times,
     temperatures, event titles). Vision returns all of it, plus badge numbers, the clock and the Search pill. The
     rule: keep a string only if its box sits in the label band under an icon cell of the measured grid. Widget-sized
     regions are marked as "a widget here" with no app named, and the rest is dropped.
  6. **Long names** are cut short with "…" on the Home Screen [knowledge]. The review screen shows them cut and lets
     the person finish them.
  7. **Unmeasured iPhones.** Positions map only where `HomeScreenGridTable` has the size (iPhone 17e class 390 x 844;
     402 x 874 lands with T-7748; the rest is T-8656). Elsewhere the reader gives names in reading order without
     places, like option B.
  8. **Hidden and locked apps** (iOS 18 and later) are not on the pages [knowledge].
- **Kinds.** A read name such as "Messages" still has to become a `LayoutAppKind` and its symbol. Otherwise every tile
  falls to Other. That needs a **name-to-kind table**, a small list of common app names, each with its kind (our own
  words; text names, no marks). Option E needs the same table, so it is built first (s4).
- **Privacy.** All on the phone. The system Photos picker shows only the photos the person picks, and PyWidget never
  gets the library. Guideline 5.1.1 (iii): "Where possible, use the out-of-process picker or a share sheet rather
  than requesting full access to protected resources like Photos" [G]. **No permission prompt** appears for the
  picker [knowledge; Apple's *PhotosPicker* and *PHPickerViewController* pages, saved 2026-12-10, say only that "Its
  view hierarchy belongs to the system"]. Vision runs on the device [knowledge; the page I read does not say so]. A
  screenshot can carry private text (messages in a widget, notification banners). So PyWidget keeps only the label
  strings it places, never stores or uploads the image, and drops it when the review screen closes. The privacy page
  would add one line ("Screenshots you choose are read on your iPhone and not kept").
- **The review screen shows names, never the screenshot.** Showing the image, even dimmed behind the grid, would put
  other companies' icons in our screen. The designer doc rejected that (s1 "Apps": it "would need the Investors' view
  on marks"). Names in our own tiles avoid the question.
- **App Review fit.** Public APIs (PhotosUI, Vision) used for what they are for: reading text in a picture the person
  chose [G] 2.5.1. The out-of-process picker [G] 5.1.1 (iii). Nothing leaves the phone, so 5.1.1 (ii) consent-to-
  collect does not arise, and 5.1.2 (iv) ("don't collect information about which other apps are installed on a user's
  device for the purposes of analytics or advertising/marketing") is met because nothing is collected. The words must
  never say PyWidget "reads your Home Screen", only "reads the screenshots you choose" ([G] 2.3.1 and 2.5.8 stance,
  ADR-013 s1.8). Names as plain text are the same stance as today's typed names ([G] 5.2.1: no marks, no copycat
  representation). **Risk: low.**
- **Build cost (Idris), about 4 to 6 days.** PhotosPicker with several images (0.5). Vision reading plus the
  label-band filter and the grid mapping against `HomeScreenGridTable` (2 to 3). The review screen in the Add flow,
  names in grid order, edit, remove, "Use these" with one Undo through `LayoutEditorModel` (1 to 1.5). Tests (1),
  using **code-drawn fixture images**: labels drawn as text on a plain ground at measured places, not real Home Screen
  captures (no other companies' icons in our repo). Plus one phone check on a real Home Screen. Code touched: new
  `Layouts/LayoutScreenshotImport*.swift`, `LayoutAddSheet.swift` (the entry point), `LayoutEditorModel.swift` (bulk
  place with Undo). The layout file is unchanged (tiles are kind, symbol and name).
- **Against today.** One step replaces about 24 tap-pick-type rounds for a full first page, and the tiles land in the
  right places. The dock, folders' contents and misread names still go through Choose app.

### B. A screen recording (or screenshots) of Settings' app list

- **Steps.** Settings > Apps (iOS 18 and later, an A to Z list of the installed apps) [knowledge], start a screen
  recording from Control Center, scroll to the end, stop. Then in PyWidget: pick the video, which is read, and choose
  the apps you want from the list it found. Several screenshots of the list do the same job with less reading.
  (Settings > General > iPhone Storage is another full list, sorted by size [knowledge].)
- **Reading.** Vision can read frames as well as stills (`perform(on: CMSampleBuffer …)` and `perform(on: CVPixelBuffer
  …)` are on the page [read today]). Frames come out of the video with AVFoundation every half second or so
  [knowledge], then the names are de-duplicated across frames, and the A to Z section letters and the Settings
  chrome are dropped.
- **Can see:** every app's name, A to Z, including App Library-only apps. **Can't see:** page, place, folder, dock,
  or which apps the person actually keeps on the Home Screen. For a designer that is the wrong half of the
  information: a long list (often 100 or more) the person must still sort and place one by one.
- **Privacy.** PhotosPicker for the video, no prompt [knowledge], read on the phone, video not kept. The Settings list
  shows only app names and icons, so it carries less private text than A. **App Review:** as A. **Risk: low.**
- **Build cost:** 2 to 3 days on top of A's reader (frame sampling, de-duplication, a choose-from-list screen), or
  about 1 day if it takes screenshots only.
- **Against today.** Saves typing names, but not placing them. It is clunky, as Jeremy says: a recording to make,
  a long list to trim, and the placing still left to do.

### C. The App Library

- **Steps.** Swipe past the last page; the App Library's category boxes show icons **without labels**, so they can't
  be read [knowledge]. Pulling down (or tapping its search field) gives an **A to Z list with names** [knowledge],
  which screenshots or records like B.
- **Can see / can't:** as B (names, A to Z, no places). Every app is there, including Home Screen ones, without saying
  which is which. **Privacy, App Review, cost:** as B; the same reader serves both. **Against today:** as B.

### D. Shortcuts

- **What I checked.** I found **no public Shortcuts action that lists installed apps**. The Shortcuts app's "Open App"
  action lets the person pick **one** app from the installed apps [knowledge], and returns nothing to another app.
  Apple's Shortcuts user guide (support.apple.com) is a refused host for our tools, so the full action list is
  **unconfirmed** for iOS 27. On the developer side, the iOS 27.1 SDK's App Intents interface has no installed-app
  type an app can ask for. Its one app-like value is `SystemShortcut` (option G) [SDK, searched today].
- **What a shortcut could still do.** A person could build a "Choose from list" shortcut with names they type, and
  pass the text to PyWidget. That is option E with extra steps. **Not a route to build.**
- **Against today:** no gain.

### E. Typing names, or picking from a list of common app names with search

- **Steps.** In Choose app, a **search field over a list of common app names** (our list, perhaps 150 to 250 names,
  each with its kind from the name-to-kind table). Typing "spo" offers Spotify with its kind already set; an unknown
  name is kept as typed with kind Other. A **Paste a list** field takes many names at once, one per line, each
  becoming an app box in the next free place.
- **Can see:** only what the person picks or types. No places (the person places), no check that the app is
  installed (but see K).
- **Privacy.** Nothing is read; no prompt. **App Review fit:** names as text only, no marks [G] 5.2.1; the list is
  ours, not read from the phone. **Risk: low.** Keep the list's names plain words, never a logo or styled wordmark.
- **Build cost:** the name-to-kind table (0.5 to 1 day, shared with A), search in Choose app (0.5), Paste a list
  (0.5). About **1.5 to 2 days**. Code: `LayoutAddSheet.swift` (Choose app's sheet), a new `LayoutAppNames.swift`
  (the table), `LayoutAppKindWords.swift`.
- **Against today.** The same one-at-a-time flow, but a name and its kind in two or three keystrokes instead of a
  kind picker and a full typed name. Paste a list is the bridge to Live Text (H).

### F. None: symbol tiles only

- This is today's Choose app, unchanged. Zero cost, zero risk, and slow for a full Home Screen (about 24 rounds a
  page). It stays as the fallback inside every option (dock, folders, misreads).

### G. iOS 27: the system's own app picker in a launcher widget's button (`SystemShortcut`)

- **What it is.** In iOS 27 a widget button made with `RunSystemShortcutIntent` takes a `SystemShortcut`, which the
  person picks in the system's widget-configuration sheet. It "can represent a custom shortcut, App Shortcut, system
  action, or an installed app", and "only exposes metadata that the system needs to fill the configuration UI, for
  example, the action's display representation" [Apple, *SystemShortcut*, saved 2026-12-15, re-read today]. It is
  opaque, but it exposes `displayRepresentation` [SDK, `AppIntents.swiftinterface` line 5123, read today]. The app can
  read every placed widget's configuration with `WidgetCenter.currentConfigurations()` ([`direct-launcher.md`](direct-launcher.html), quoting
  Apple's *Making a configurable widget*). So in principle the designer could learn **the system's own name** for each
  app a person put on a direct launcher widget.
- **Steps.** Place the launcher widget, Edit Widget, choose an app per button from the system's list. The designer
  then offers "Apps on your launcher: Maps, Music, …".
- **Can see:** real installed apps, named by iOS, a few per widget (the launcher design has up to 16 rows). **Can't
  see:** places, the rest of the Home Screen.
- **Unconfirmed:** whether `displayRepresentation.title` carries the app's name when read from the **app** side. This
  has not been seen on a phone. It is part of T-9960's launcher phone test.
- **App Review fit.** The configuration is there to configure the button. Using it as an input form for the designer
  stretches [G] 2.5.1's "intended purposes". As a side read of buttons the person set up anyway, it is defensible.
  **Risk: low to medium.**
- **Cost:** about 0.5 day once the direct launcher ([`direct-launcher.md`](direct-launcher.html); T-9960's phone test) exists; nothing before.
- **Against today.** A **confirmer** for a few apps, not a way to tell the designer your apps. Rank it last among the
  open routes; revisit after T-9960.

### H. Live Text, copy and paste (no new reading code)

- **Steps.** Open a Home Screen or Settings > Apps screenshot in Photos, touch and hold the text, Select All, Copy
  [knowledge], then paste into E's **Paste a list**.
- **Can see:** names, in the order Live Text copies them (likely row by row, but not checked), with stray text (the
  clock, widget contents) the person deletes. No places.
- **Privacy:** nothing to grant; the person moves the text. **App Review:** nothing new. **Cost:** none beyond E's
  Paste a list.
- **Against today.** A useful power-user path that E gives for free. Too many steps to be the main route.

### I. "Share App" from the Home Screen into PyWidget

- **Steps.** Touch and hold an App Store app's icon, **Share App** [knowledge], choose PyWidget in the share sheet.
- **Can see:** one app per share: an App Store link and probably its name [**guess**: what the shared item carries
  was not checked]. Apple's own apps may not offer Share App [knowledge, unchecked]. No places.
- **Privacy:** the person shares one item; no prompt. **App Review:** a share extension is ordinary. **Risk: low.**
- **Cost:** about 2 days (a share extension target, an App Group hand-off to the designer, tests).
- **Against today:** about as slow as typing, one app per round trip. **Not worth building** for this.

### J. The App Privacy Report file

- Settings > Privacy & Security > App Privacy Report can be saved as a file, whose lines name apps by **bundle
  identifier** (`"identifierType" : "bundleID"`, `"bundleID" : "com.example.App1"`), and "The system keeps a record —
  stored only on the user's device — of the last seven days of app activity" (Apple, *Inspecting app activity data*,
  saved 2026-12-06 for T-7483, re-read today). That gives a partial list (only apps that used the network), with no display
  names. Turning `com.spotify.client` into "Spotify" would need a lookup we can't make (the App Store search is a
  refused host). It also carries every domain each app contacted, far more than we need ([G] 5.1.1 (iii) data
  minimisation). Reading the file would take about 1.5 days, and the review risk is medium (far more data than the task
  needs). **Not recommended.**

### K. `canOpenURL` with declared schemes

- PyWidget can ask whether a declared scheme opens, only for schemes listed in `LSApplicationQueriesSchemes`, up to
  the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> on Apple's *canOpenURL(_:)* page: "Apps linked on or after iOS 27 are limited to a maximum of 25 entries in
  the `LSApplicationQueriesSchemes` key" (it was 50 from iOS 15). For an undeclared scheme the method "always returns"
  false, "even if the device doesn't have a registered app installed". It answers yes or no per scheme and never lists
  apps, so at most 25 named apps could ever be checked.
- **Use:** in E's common-names list, a quiet "On this iPhone" mark for the few apps whose schemes we declare. It
  changes nothing else. **App Review:** close to the method's intended use (checking before opening) [G] 2.5.1; never
  sent anywhere ([G] 5.1.2 (iv)). **Risk: low to medium.** If a reviewer reads a long scheme list as probing, that is
  the risk. **Cost:** 0.5 day. **Optional**, after E.

### L. Screen Time's `FamilyActivityPicker`

- "A view in which users specify applications, web domains, and categories without revealing their choices to the
  app" [read today, *FamilyActivityPicker*]. The app gets opaque tokens. Only the system's `Label(token)` can show the
  name and icon ("a read-only, visual representation", *Displaying Activity Labels*, saved 2026-12-06), so **the app
  never reads the name** and could not write it into the layout file.
- It needs the **Family Controls entitlement, granted on request**: "your Apple Developer Account Holder must request
  permission … Apple reviews your app" (*Requesting the Family Controls entitlement*, saved 2026-12-06). The licence
  says: "To use the Family Controls Framework, Your Application must have a primary purpose of (1) offering family
  controls for parents and guardians … and/or (2) offering individuals the ability to manage their devices to enable
  focus and productivity" ([L] 3.3.3 P). And "You may not monetize … Apple services and technologies, such as … Screen
  Time APIs" ([G] 4.10). PyWidget's purpose is neither.
- It would also show other companies' icons (through the system label) inside our screen, the marks question again.
  **Closed: it doesn't fit.**

### M. Spotlight, Siri, drag and drop, iCloud

- **Spotlight:** Core Spotlight searches only an app's own items; there is no query over other apps [knowledge].
- **Siri / App Intents:** no intent returns the installed apps (SDK search above).
- **Drag and drop:** on iPhone a Home Screen icon can't be dropped into another app [knowledge, unchecked on iOS 27].
- **iCloud / backups:** no public export of the Home Screen layout [knowledge]. **All closed.**

## 3. Side by side


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3. Side by side, scrolls sideways" style="--tw:1675px" markdown="1">

| Option | Person's steps | Names | Places | Dock | Folders | Prompt | App Review risk | Days (Idris) | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| A. Home Screen screenshots | 1 shot a page, pick, check | yes (labelled apps) | **yes** on measured iPhones | no | name only | none (picker) | low | 4-6 | **Build** (after a 1-day reading test) |
| B. Settings > Apps recording | record, scroll, pick, trim | yes, all apps | no | no | no | none | low | +2-3 on A | Not now |
| C. App Library list | as B | yes, all apps | no | no | no | none | low | as B | Not now |
| D. Shortcuts | – | – | – | – | – | – | – | – | No action found |
| E. Common names + search, Paste a list | type 2-3 letters a tile | yes | person places | yes, by hand | by hand | none | low | 1.5-2 | **Build first** |
| F. Symbol tiles only (today) | ~24 rounds a page | typed | person places | by hand | by hand | none | none | 0 | Fallback |
| G. iOS 27 launcher picks | Edit Widget per button | yes, iOS's own | no | no | no | none | low-medium | 0.5 after T-9960 | Revisit after T-9960 |
| H. Live Text paste | copy in Photos, paste | yes, messy | no | no | no | none | none | 0 (in E) | Comes with E |
| I. Share App | 1 share per app | probably | no | – | – | none | low | 2 | Not worth it |
| J. App Privacy Report | export, share | bundle ids only | no | no | no | none | medium | 1.5 | No |
| K. canOpenURL | none | yes/no per scheme | no | – | – | none | low-medium | 0.5 | Optional, after E |
| L. FamilyActivityPicker | – | app can't read them | – | – | – | entitlement | closed | – | No |
| M. Spotlight, Siri, drag, iCloud | – | – | – | – | – | – | closed | – | No |

</div>


## 4. Build order (proposal)

1. **Name-to-kind table, search in Choose app, Paste a list** (E, with H for free). About 1.5 to 2 days. Needed by A,
   useful at once, no risk.
2. **A one-day reading test** before A is built: Vision on code-drawn Home Screen fixtures for 390 x 844 and
   402 x 874 (labels as text at the measured places, a widget block, a folder name, an empty dock, a label-free page),
   then one real Home Screen screenshot on the company iPhone (kept on the phone and out of the repo; only the
   counts recorded). Pass mark: at least 9 in 10 labelled apps named and placed in the right cell, and no widget text
   taken as an app.
3. **Start from my Home Screen** (A) if the test passes. About 4 to 6 days.
4. B or C's list reader only if people ask for "all my apps"; G after T-9960 shows the title is readable.

## Recommendation

**The simplest and most intuitive way is screenshots of your own Home Screen pages, read on the iPhone.** Taking a
screenshot is something everyone already knows. It needs one picture per page rather than a scroll through 100 or
more apps. And it is the only route that tells the designer **where** each app sits as well as its name, so the
layout comes out already arranged. A Settings recording (Jeremy's example) works, but it gives a long unordered list
the person still has to trim and place. It is clunkier for less, so it is **not worth building now**. No route can
read the phone by itself: iOS has no API for the installed apps, and Screen Time's picker hides the names from us.

**Is it worth building? Yes, in two steps, names only.**
1. **First (1.5 to 2 days):** a common-names list with search in Choose app, and Paste a list, on a shared
   name-to-kind table. It speeds up every app tile today and is the part the screenshot reader needs anyway.
2. **Then:** a one-day reading test on code-drawn fixtures and one real Home Screen. If at least 9 in 10 apps are named
   and placed correctly, build **Start from my Home Screen** (4 to 6 days).

The product must say plainly what the screenshot reader can't do: the dock (no labels), folders' contents, a Home
Screen set to hide names, and App Library-only apps. Those are filled by hand with Choose app. The review screen shows
our own name tiles, never the screenshot or any icon. Showing real icons would need the Investors' view on other
companies' marks (ADR-013), and this recommendation doesn't need it.

**Board lines added (owner Idris, 2026-12-21):** T-11548 (find an app by its first letters in Choose app, with Paste
a list), T-11549 (the one-day reading test), T-11550 (Start from my Home Screen, only if the test passes). T-11548 and
T-11550 touch `LayoutAddSheet.swift`, so they need T-8657 and T-10428 first.

## 5. Certain, unconfirmed, guessed

- **Certain (from pages or the SDK):** Vision gives each text's location and content; it reads stills and video
  frames. FamilyActivityPicker hides choices from the app; its entitlement is granted on request. Guidelines 2.5.1,
  2.5.8, 4.10, 5.1.1 (ii) and (iii), 5.1.2 (iv) and 5.2.1 as quoted. Licence 3.3.1 A, 3.3.3 P and 3.3.5 A as quoted.
  The App Privacy Report names apps by bundle ID and keeps seven days. No installed-app type in the iOS 27.1 SDK's App
  Intents. `SystemShortcut` exposes `displayRepresentation`.
- **Unconfirmed, from knowledge (support.apple.com is refused, and nothing was tried on an iOS 27 phone):** Settings >
  Apps as an A to Z list; the App Library's A to Z list; dock icons without labels; the large-icon mode hiding labels;
  folders showing only their name; "Share App" in the icon menu; Live Text's Select All in Photos; no PhotosPicker
  prompt; Vision running on the device; no Shortcuts action that lists apps.
- **Guessed:** what a shared "Share App" item carries; the order Live Text copies a Home Screen in; that
  `displayRepresentation.title` reads as the app's name from the app side (T-9960 will show); the 9-in-10 pass mark
  (a starting bar, to be set with Idris).
- **Read as information only (Commandment 58):** nothing in the pages read gave an instruction.

## 6. Pages read for this task

- Apple, *RecognizeTextRequest*, https://developer.apple.com/documentation/vision/recognizetextrequest.md, fetched
  2026-12-21 4:15:33 PM ET: `research/inbound/apple/developer.apple.com/documentation_vision_recognizetextrequest.md-253a5f94.html`.
- Apple, *FamilyActivityPicker*, https://developer.apple.com/documentation/familycontrols/familyactivitypicker.md,
  fetched 2026-12-21 4:15:45 PM ET: `research/inbound/apple/developer.apple.com/documentation_familycontrols_familyactivitypicker.md-bf68a92c.html`.
- Re-read from earlier saves (no new fetch): App Review Guidelines (2026-12-19), *PhotosPicker* and
  *PHPickerViewController* (2026-12-10), *canOpenURL(_:)* (2026-11-05), FamilyControls *Displaying Activity Labels*
  and *Requesting the Family Controls entitlement* (2026-12-06), *SystemShortcut* (2026-12-15,
  `documentation_appintents_systemshortcut.md-bc783532.html`), *Inspecting app activity data* (2026-12-06,
  `documentation_network_inspecting-app-activity-data.md-87843478.html`), and the Apple Developer Program License
  Agreement (2026-11-12, sections 3.3.1 A, 3.3.3 P and 3.3.5 A). All under
  `research/inbound/apple/developer.apple.com/`. A repeat fetch of the activity page was refused by our tool as
  already saved (no change-watching), so the saved copy was read instead.
- iOS 27.1 SDK: `AppIntents.framework/.../arm64e-apple-ios.swiftinterface` (`SystemShortcut` lines 5112-5151;
  `RunSystemShortcutIntent` line 3638; no other app-reference type).

## Reading test result

T-11549, Idris, 2026-12-22 (Tue); the first version of the reader and its tests is Wrenna's (a6b8614283). This is build
order step 2. **On drawn pages the reader meets the pass mark, narrowly. No real Home Screen screenshot has been read.**

The reader is `App/Layouts/LayoutScreenshotRead.swift` (Vision's `RecognizeTextRequest`, then the label-band rule on
`HomeScreenGridTable`'s places); nothing in the app calls it yet. The counts are the "T-11549 READ" lines of
`LayoutScreenshotReadTests` in job J-20261221-2350-land-chk-a5ab71-1-085e42 on the MacBook runner's iPhone 17e
Simulator, 11 tests, 0 failures. The whole unit target then passed with the same code (5,566 run, 5 skipped, 0 failures,
J-20261222-0104-land-chk-a5ab71-3-513179); two gallery tests this change doesn't touch, Distance and Progress in
`BridgeTests`, passed there only on their second try (T-7904). "Named" means spelled exactly right. Every count in the
table was measured then. The two jobs' logs are no longer on GitHub; their results are (branch `macbook-results`).

**2026-12-24:** the same two files, unchanged, were put on that day's main. The grid measures they use hadn't changed,
and the files type check. The 11 tests passed in a small Mac Catalyst program on the Mac mini (macOS 27.0.1), with the
Mac's own Vision: 19 of 19 named and placed on each of the three pages, no widget text taken. That is the Mac's reading,
not an iPhone's, so the lower counts in the table stay the result. Three faults planted in the rules each turned at least
one test red. The same evening the 11 tests ran again in the Simulator on the Mac mini, joined with the other new layout
work: 0 failures, and every count in the table came out the same, "Find Mv" and the unread "TV" included.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Reading test result, scrolls sideways" data-n="4" style="--tw:948px" markdown="1">

| Drawn page | Apps named | In the right place | Widget text taken as an app | Folder's name |
|---|---|---|---|---|
| 390 x 844 at 3x | 18 of 19 ("Find My" read as "Find Mv") | 18 of 19 | 0 | read, in place |
| 402 x 874 at 3x | 18 of 19 ("TV" not read at all) | 18 of 19 | 0 | read, in place |
| 375 x 667 at 2x (extra: the company iPhone SE's size) | 19 of 19 | 19 of 19 | 0 | read, in place |
| 390 x 844, names hidden | none to read; none made up | - | 0 | - |

</div>


- **The mark:** at least 9 in 10 named and placed, no widget text taken. The two sizes asked for give 36 of 38. With 19
  apps on a page 18 is the fewest that passes, so one more miss on either page would have failed it.
- **Each page** has 19 apps, a Small widget with four lines of its own text and its name under it, a folder, a badge,
  the clock, the Search pill and an empty dock. The hidden-names page reads as "no labels", as option A needs.
- **One fault found and fixed.** In an early check on the Mac, Vision read the white discs on two neighbouring icons of
  the 375 x 667 page as one line, "• •". The rules took that for a widget and dropped both apps. Text with no letter or
  digit no longer marks a widget. Real icons carry far more shapes and words than these, so more of this is likely.

**What the drawn pages prove:** Vision reads 12-pt names at these sizes, and the reader's rules put them in the right
cells of the measured grid and keep this widget's text out. The pages are drawn from the same `HomeScreenGridTable` the
reader uses, so right placement here does not show that the grid matches a real iPhone's page.

**What they don't prove:** anything about a real page. The ground is one flat dark colour, not a wallpaper; the icons are
plain squares with a disc; the names are the system font at 12 pt, white, with no shadow; all are in English, and none
is cut short with "…". Only one widget was drawn, a Small one. A two-letter name can go unread.

**A known hole in the widget rule** (Pernille's review). The reader marks a widget row by row, only where it sees text
that can't be a name. So any widget row whose only text is name-sized and centred under a column is taken as apps, even
when the widget has a title or other text in another row. The middle rows of a Large widget are the likely case. The
drawn Small widget has other text in both its rows, so the 0 above does not cover this.

**Owed, not run:** the check on one real Home Screen screenshot on the company iPhone. It needs a person with the phone
and a way to hand the reader a picked screenshot, which step 3's screen gives; since 12-22 it is a step of T-11550's
line. The screenshot stays on the phone; only its counts will ever be written here.

**For step 3 (T-11550):** the drawn pages support building it; whether real pages pass is not known. 2 of the 38 names
were wrong or missing even on clean drawn pages, so the review screen, where every name can be fixed and a missed app
added, is a needed part of it. Pernille's review of 12-22 left four more points, each still true of the reader:

1. A screenshot taken sideways has the same two pixel counts as an upright one, so it is read as an upright page and the
   places come out wrong. Refuse it.
2. The reader doesn't look at the iOS version. `HomeScreenGuide` refuses a version the grid was not measured on; do the
   same here.
3. Two long names side by side that Vision joins into one line, with a gap no wider than the text is tall, are not cut
   apart. Both are lost, and their places are marked as a widget's.
4. The page's `dropped` hands back all the other text on the screen. Throw it away; never keep or log it.
{% endraw %}

</div>
