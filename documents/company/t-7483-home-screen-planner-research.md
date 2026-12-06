---
layout: "default"
title: "Home Screen planner: findings (T-7483)"
section: "documents"
description: "How to read the sources. Every Apple page was read signed out, one page at a time, through tools/fetch_cite.py --apple, and each one this page relies on is in research/inbound/T-7483/ with its URL and fetch time at the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7483-home-screen-planner-research.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-7483-home-screen-planner-research.md</code></span></div><h1>Home Screen planner: findings (T-7483)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, Sun 2026-12-06, written 2:23 AM ET. Asked by an Investor on #325 (the idea, c7453316915, 1:55 AM ET 12-06; his Plan answers, c7453458363, 2:07 AM). Plan: [`ops/plans/home-screen-planner.md`](home-screen-planner.html). Nothing here is built or decided; this page is for the Investors to choose from.

**How to read the sources.** Every Apple page was read signed out, one page at a time, through `tools/fetch_cite.py --apple`, and each one this page relies on is in `research/inbound/T-7483/` with its URL and fetch time at the top. Nine were fetched today (the company's <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> is 12 a day). Short names used below:

- **[G]** App Review Guidelines and **[L]** Apple Developer Program License Agreement: `research/inbound/T-7483/apple-guidelines-and-license-excerpts.txt` (the lines quoted here, from the copies saved 2026-11-12).
- **[T/name]**: `research/inbound/T-7483/name`.
- **[A/name]**: an Apple page saved earlier under `research/inbound/apple/developer.apple.com/`.
- Store figures: iTunes Lookup API, 2026-12-06 2:16 AM ET, `research/inbound/T-7483/lookup-home-screen-apps.json`.

Where Apple documents nothing, I say **no API found**: that is an absence in the pages read, not a page that says "forbidden". **Unproven** means it needs a test on a phone. Section 8 lists what I could not read.

## The plain answer

1. **No store app can read or rearrange the Home Screen.** No API found for either, and the one mechanism that sets a layout (a management profile) is for supervised company devices and is barred for consumers by the license. Closed.
2. **Screen Time data is closed to pywidget by Apple's license, not only by its privacy design.** The license lets an app use it only if the app's "primary purpose" is parental controls or personal focus and usage management. pywidget's is not. Even an app that qualifies sees the numbers only inside Apple's sandboxed view and may not charge for the feature.
3. **The elegant route for usage is to ask.** Three buckets (Daily, Sometimes, Rarely), about ten seconds, no permission prompt, no screenshot. Later, our own launcher widgets can count their own taps honestly.
4. **The guide wallpaper works, with two limits.** iOS has one Home Screen wallpaper for all pages, so it cannot change per swipe; and icons already on a page cover the guide. Both are answered by building the new layout on a fresh empty page, one guide per page, with the old pages hidden until the person is happy. A shortcut the person installs once can set each guide for them. Unproven on iOS 27.
5. **One route is truly "push and pull": pages made of our own widgets.** If a page is one or two pywidget widgets (launcher tiles plus content), the app can rewrite the whole page, keep several layouts and switch them, even by Focus, with no icon ever dragged. This is documented, and one store app already does it.
6. **Where:** a Layout is a kind of project, started from Projects and from a "Layouts" <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> in the Gallery. Not a tab of its own yet, and not inside the Builder, which edits one widget's pieces.
7. **Worth:** yes, in stages. The pull is "see my Home Screen finished before I move anything". A manual organising guide alone has drawn almost nobody (the one app that does only that has 1 rating in nearly ten months); finished-looking Home Screens have drawn hundreds of thousands.
8. **Estimates** (weeks on the company's one Xcode slot, likely with best to worst): planner core 4.0 (2.5 to 7); guide images +0.75 (0.5 to 1.5); guide set by shortcut +0.75 (0.5 to 2); widget-built pages +2.0 (1.25 to 4). Section 6 has the basis. They are mine, not yet checked by an engineer.

## 1. What a store app may do to the Home Screen, Lock Screen and wallpaper


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What a store app may do to the Home Screen, Lock Screen and wallpaper, scrolls sideways" style="--tw:960px" markdown="1">

| Angle | Verdict | What the source says |
|---|---|---|
| Read the icon layout (which apps, which page, which folder) | **Closed** | No API found. "Apps may only use public APIs" ([G] 2.5.1); "must not use or call any private APIs" ([L] 3.3.1 A). |
| Move, add or remove icons and folders | **Closed** | The only mechanism is the Home Screen Layout profile: "This layout is locked and can't be modified by the user", and it "Requires supervision" on iOS ([T/apple-documentation-devicemanagement-homescreenlayout.md]). Supervised means company or school devices. |
| A profile that adds icons (Web Clips) | **Closed to us** | Technically a Web Clip profile allows manual install without supervision ([T/apple-documentation-devicemanagement-webclip.md]). But "Configuration Profiles cannot be delivered to consumers other than for the purposes of configuration of Wi-Fi, APN, VPN, or MDM settings" ([L] 3.3.5 A), and "Apps offering configuration profiles must also adhere to these requirements" of the MDM rule ([G] 5.5). Some theme apps advertise icon packs applied "in just a few clicks" (Color Widgets) and "no shortcuts needed" (Icon Themer); their store text does not say how. **Uncertain** what they do; a search snippet quotes a Themify reviewer saying its icon profiles were removed "as required by the App Store". We should not copy it. |
| Custom icons through Shortcuts ("Open App" added to the Home Screen with a picture) | **Open, all by the person's hand** | The app can only supply pictures. Color Widgets' own text: "save the icons to your camera roll and set them in Shortcuts". One icon at a time. pywidget already offers Shortcuts as recipes (ADR-010; T-6892). |
| Set the wallpaper from our app | **Closed** | No API found. |
| Set the wallpaper through a shortcut the person owns | **Open after a one-time setup; unproven on iOS 27** | Shortcuts has "Get All Wallpapers", "Switch Between Wallpapers" and "Set Wallpaper Photo" (for the Lock Screen, the Home Screen or both, with preview, crop and blur switched off), and a Time of Day automation can "run immediately without confirmation" ([T/macmost-wallpaper-auto.txt] lines 23 to 29, a 2023-12-27 tutorial). Our part is an App Intent that hands the shortcut a picture; App Intents are ours to offer ([L] definition of "App Intents"). Search snippets of Apple's community forum report the action failing on some iOS 18 runs; I could not read those pages. |
| A different wallpaper on each page, changing with each swipe | **Closed** | A wallpaper is added "as a pair for the Lock and Home Screens" ([T/macmost-wallpaper-auto.txt] line 20): one Home Screen picture for every page. Nothing I read gives a page its own, and I found no trigger for a page swipe. |
| Focus | **The person's own setting; our widgets can follow it** | A person can link a wallpaper to a Focus ([T/macmost-wallpaper-auto.txt] lines 31 to 32) and "choose which pages and then apps to show on the Home" per Focus ([T/wikipedia-ios-15.txt] line 94). An app cannot set either. An app can offer a Focus filter: "When someone engages a Focus, the system executes your app's custom `SetFocusFilterIntent`" ([A/documentation_appintents_focus.md-9ea3dd24.html]), so our own widgets can change with the Focus. |
| Home Screen widgets | **Open; the person places them** | Ours to draw. The app can list its own placed widgets: `getCurrentConfigurations` retrieves "the list of user-configured widgets" ([A/documentation_widgetkit_keeping-a-widget-up-to-date.md-0b3389e1.html]): kind, size and settings, not position. A new extra-large portrait size "can appear on the Home Screen on iOS" ([A/documentation_widgetkit_widgetfamily_systemextralargeportrait.md-65ee2ab3.html], saved 12-05). |
| Lock Screen widgets and Controls | **Open; the person places them** | "Controls allow people to customize and configure Control Center, their Lock Screen, and the Action button with actions from your apps" ([A/documentation_updates_widgetkit.md-837e56d8.html], June 2024). Controls and Live Activities are planned pywidget features (F-423, F-424 in `ops/plans/features.json`). |
| Opening other apps from our widget | **Partly proven** | My T-2535 study: documented taps go to our own app; rivals claim direct launch from iOS 17; a phone test is still owed ([`pywidget/docs/research/app-launcher.md`](../pywidget/app-launcher.html)). Launcher widgets are an open feature (T-4185). |
| A replacement Home Screen | **Closed** | "Apps that create alternate desktop/home screen environments will be rejected" ([G] 2.5.8). Widgets on Apple's Home Screen are fine; an app that claims to replace it is not. |
| Knowing which apps are installed | **Nearly closed** | Only by asking iOS about schemes we declare, at most 25 for apps built with the iOS 27 SDK (quoted in `app-launcher.md` s3). And "don't collect information about which other apps are installed on a user's device for the purposes of analytics or advertising/marketing" ([G] 5.1.2 (iv)). |
| Rearranging from a Mac | **The person's option, nothing to build** | "In iOS 18.1, a new feature was introduced which enables users to edit the iPhone home screen through iPhone Mirroring" ([T/wikipedia-ios-18.txt] line 118). A useful tip for Mac owners: dragging with a mouse is easier. |

</div>


**Every angle that makes it more automatic, in one list.** Open: (1) the shortcut that sets each guide wallpaper; (2) pages built from our own widgets, which the app can rewrite, store and switch, section 3; (3) a Focus filter that switches those widget pages; (4) ticking off the plan's widget steps by reading our own placed widgets; (5) a Control or widget button for "next step". Closed, plainly: reading the layout, moving icons, profiles, setting the wallpaper ourselves, per-page wallpaper, Screen Time for an app like ours, private APIs.

Since iOS 18 a person "can place them anywhere" on the grid and change icon colour and size ([T/wikipedia-ios-18.txt] lines 112 to 114), so a planned layout with gaps can really be made by hand.

## 2. App usage data, in four groups

**(a) What an app may read on its own: nothing about other apps.** No API found for another app's usage, launches or badges. What we do own: taps on our own launcher widgets and opens of our own app. Counted on the phone, never sent anywhere, they become honest usage data for the apps a person launches through pywidget, with no prompt. That is a later refinement, not a first version.

**(b) With the person's permission: the Screen Time API. Closed to pywidget.**

- What it is: an individual can authorize an app on their own device ("requires approval from the owner of the device", [T/apple-documentation-familycontrols.md]).
- Who gets the entitlement: "Before submitting your app to the App Store, you must request permission to use the entitlement" (same page); the Account Holder asks, the extension needs its own request, and "Apple reviews your app" ([T/apple-documentation-familycontrols-requesting-the-family-controls-entitlement.md]). The form sits behind a sign-in, so it would be the Investors'.
- **The rule that closes it:** "To use the Family Controls Framework, Your Application must have a primary purpose of (1) offering family controls for parents and guardians ... and/or (2) offering individuals the ability to manage their devices to enable focus and productivity through focus controls, timers and task management, or personal device usage management. The Family Controls Framework may not be used for other purposes" ([L] 3.3.3 P). A Python IDE and widget builder has neither purpose.
- Even for an app that qualifies, the numbers stay in a box: "your extension runs in a sandbox. This sandbox prevents your extension from making network requests or moving sensitive content outside the extension's address space" ([T/apple-documentation-deviceactivity-deviceactivityreport.md]). The picker lets people choose apps "without revealing their choices to the app" ([T/apple-documentation-familycontrols.md]). So the report view could draw "your most used apps", but the planner could not use that to build a layout or a guide. A search snippet of Apple's developer forum has an Apple engineer answering "Yes" to whether this is intended; forum pages are not documentation under our <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>, so I did not read it.
- It cannot be a paid feature: "You may not monetize ... Screen Time APIs" ([G] 4.10).
- One new thing: in the EU only, with a second entitlement, an authorized app can read "the actual bundle identifiers of installed applications" ([T/apple-documentation-familycontrols-familyactivitydata.md] and the app-and-website-usage entitlement page). It is still the Family Controls Framework, so the same primary-purpose rule applies, and it is one region.

**(c) What the person can hand over themselves.**

1. **They tell us.** Sort apps into Daily, Sometimes, Rarely, or just pick the daily ones. No permission, no file, nothing leaves the phone. The one direct competitor offers exactly this ("By frequency (Daily, Sometimes, Rarely)", Home Screen Blueprint's store text). **Recommended.**
2. **The App Privacy Report file.** iOS keeps "the last seven days of app activity", shared from Settings as one file whose lines name each app's bundle identifier with `hits` and timestamps ([T/apple-documentation-network-inspecting-app-activity-data.md]). Shared into pywidget and read on the phone, it would rank apps by activity. It is one step, not a screenshot, but it is a rough stand-in (network contacts, not time on screen), the report must have been switched on days before, the file also lists every domain each app contacted, and Apple describes it as a developer's check of their own app. **Uncertain** how App Review would see it. Not for a first version.
3. **A Screen Time screenshot read by on-device text recognition.** Possible, and the clumsy step Jeremy wants to avoid. Not recommended.
4. A Screen Time export: none found. Apple's user guides are on a site our tools may not read, so this is not verified.

**(d) Never.** Private APIs or any silent read of other apps' activity ([G] 2.5.1, [L] 3.3.1 A); moving Screen Time data out of Apple's view; Family Controls in an app without that primary purpose ([L] 3.3.3 P); collecting usage data without consent, or making paid features depend on granting it ([G] 5.1.1 (ii)); installed-app lists for analytics or marketing ([G] 5.1.2 (iv)); quietly building a profile of the person ([G] 5.1.2 (iii)).

## 3. The guide wallpaper, and simpler routes

**What the idea needs to work.**

- **Icons cover wallpaper.** A guide under a page that is already full is hidden exactly where it matters. The answer is to build the new layout on a new, empty page: the guide shows each slot's outline and name, the person drags apps in, and the old pages are hidden, not deleted, until they are happy (pages "can be reordered, deleted, hidden", [T/wikipedia-ios-15.txt] line 113). Nothing is lost, and going back is un-hiding a page. **Unproven:** the exact steps on iOS 27, and whether an app can sit on the old and new page at once.
- **One guide per page, not per swipe** (section 1). The person finishes page 1, then moves to the guide for page 2.
- **Exact positions.** The guide must match the icon grid of each iPhone size, and I found no Apple page giving those positions. They can be measured once per screen size on our Simulators; that table is part of the estimate and has to be re-checked with each iOS.
- **Their own wallpaper must come back.** With the shortcut route the guide can live in its own wallpaper pair, so the person's wallpaper is never overwritten and the last step switches back. Unproven.

**Four ways to put a layout on the phone, simplest first.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3. The guide wallpaper, and simpler routes, scrolls sideways" style="--tw:1222px" markdown="1">

| Route | What the person does | What the app does | Notes |
|---|---|---|---|
| R1. Step list | Follows numbered steps, flipping between pywidget and the Home Screen | Shows the finished page and the next move; ticks widget steps itself by reading its own placed widgets | No iOS risk. Alone, this is what Home Screen Blueprint offers. |
| R2. Guide pictures | Saves the page's guide and sets it as wallpaper by hand | Draws one guide per page with the renderer the Builder's share pictures use | About five taps a page in Photos and Settings. |
| R3. Guide by shortcut | Installs one shortcut from a recipe once; taps it for "next page" and "put my wallpaper back" | An App Intent returns the next guide; the shortcut sets it | The closest to Jeremy's idea. Needs a phone proof on iOS 27 first; falls back to R2. |
| R4. Pages made of pywidget widgets | Places one to three widgets on a page, once | Fills them with launcher tiles and content, stores several layouts, switches them from the app or by Focus | The only real push and pull. Tiles are symbols, colours and names, never other apps' artwork (the build brief's hard limit on trademarked logos). No badges. Direct launch still owes its phone test (T-2535). Store precedent: Launcher, 3,403 ratings, "Change widget icons automatically based on day, time or location". Must never be sold as replacing the Home Screen ([G] 2.5.8). |

</div>


R1 to R3 arrange Apple's icons by the person's hand. R4 changes what a page is, so less has to be arranged at all. They combine: a layout can be one widget block the app controls plus a row of real icons the guide places.

## 4. Where it fits in the app

- **Not inside the Builder.** The Builder edits the pieces of one widget on that widget's own display (ADR-008 s7), and a project's screen lists its Widgets, Pages and Shared files (s23.1). A layout arranges whole widgets and icons across pages: one level up.
- **Not its own tab yet.** The app has three tabs, Projects, Gallery and Settings (`pywidget/ios/App/Projects/AppShell.swift`). A fourth is a claim that the planner is a pillar; that should wait for evidence that people use it.
- **Recommended: a Layout is a kind of project.** It starts from a tile on Projects ("Plan my Home Screen") and from a "Layouts" shelf in the Gallery, where each preset style is shown as a finished Home Screen with Get, as premades are today. A widget's own screen gains "Place on a layout". As a project it is saved, copied and shared by file like everything else.

**How it reuses the Builder's preview.**

- The Builder's display is "drawn by the same renderer the Home Screen uses (`TreeView`), at the chosen size's real point size, light or dark" (ADR-008 s7), from saved samples with no network (s8). The planner's canvas is a phone-shaped grid whose widget cells are that same display, so the layout preview is true to what the widget will show.
- Snap-to-layout, with every move also possible without a drag (#300 A, s7 and s13), is the same interaction one level up: widgets and tiles snap to grid cells and folders.
- A layout is a small data file read strictly, like the design file (s4): pages, cells, and references to widgets and app tiles, never code.
- The pictures the app makes when a project is shared, "each size, light and dark" (s19 step 10), come from the renderer that would draw guide images and a shareable picture of "my Home Screen".
- Icons in the preview are placeholders (a symbol, a colour, the app's name the person typed or picked), for the same reason as R4.

## 5. Is it worth building

**Who it draws in.** People who feel their Home Screen is a mess; people who want an "aesthetic" setup and dread the work; people at a new phone or a new iOS; and our own users, who must find room for a widget before they can enjoy one. Jeremy's point is the last group's barrier, and the planner removes it by showing the result first.

**What comparable apps do** (US store, lookup of 2026-12-06):


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 5. Is it worth building, scrolls sideways" style="--tw:655px" markdown="1">

| App | Ratings | What it sells |
|---|---|---|
| Widgetsmith | 784,513 | Widgets, wallpapers, themes to "design your home screen" |
| Color Widgets | 530,922 | "Set entire themes in just a few clicks": widgets, icon packs, wallpapers |
| Themify | 348,392 | For people who want a setup "without the hassle of setting up each element manually" |
| Widgy | 26,184 | A visual widget editor |
| Launcher | 3,403 | Launcher widgets that change by time and place |
| Home Screen Blueprint | 1 (since 2026-02-12) | "a step-by-step manual guide. You reorganize your apps yourself — nothing is changed automatically" |

</div>


Read as a marketer: the money is in **finished looks delivered with little effort**, and the setup hassle is the pain the biggest apps name in their own first paragraph. Organising advice alone, with no look and no help placing things, has drawn one rating in nearly ten months. That is one app, and I know nothing of its marketing, so it is a caution and not a proof. Search results (titles only; pages not read) put the iOS 14 wave at 5.7 million installs of the top 20 Home Screen apps in four days and such apps on about 15% of US iPhones two months later.

**What follows.**

- The feature's promise should be **"see your Home Screen finished before you move anything"**, then the fewest possible moves. Not "we organise your phone": we cannot, and store text that promises what the app does not do breaks [G] 2.3.1 (a).
- None of the big apps shows a whole-phone preview that is true to live widgets, and none can rewrite a page. pywidget can do both (the Builder's renderer; R4). That is where it is new.
- Do not lead with wallpapers. Apple names wallpaper apps among kinds it "will not accept ... unless they offer a meaningfully different or improved experience" ([G] 4.3 (b)). The guide is a tool inside the planner, not a wallpaper library.
- The full planner Jeremy chose (presets, swaps, suggestions, several pages) is close to a third pillar beside the IDE and the widgets. Staging it keeps the first two from waiting on it.

**Other ways to reach people who would never look for a widget builder.**

- Store screenshots and the site show finished Home Screens first, the Builder second.
- A "Layouts" shelf in the Gallery: complete setups (a commuter's, a student's, a minimal one), one Get each.
- An app-drawn picture of "my Home Screen" to share: the iOS 14 wave spread by shared screenshots.
- Time store and site updates to a new iOS and new iPhones, when people rearrange anyway.
- Accurate search terms such as "home screen" and "organize" ([G] 2.3.7 asks that keywords describe the app).

The company does no outreach, so these are the store page, the site and the app itself.

## 6. Time estimates

**Unit and basis.** A week is one engineer-week on the company's single Xcode slot ([`documents/restructuring/05-timeline.md`](../restructuring/05-timeline.html) line 36); work that needs no Xcode runs beside it. Compared against figures an engineer has checked: snap-to-layout 4.25 slot weeks (2 to 6.5; T-4870) and Pages 4.25 (2.6 to 7.75; T-5432). Pace check: 302 app merges landed in the 14 days 11-22 to 12-05, 21.6 a day (`ops/metrics/merge.jsonl`), and phase A's one slot week took 4 calendar days ([`ops/plans/T-4770-reestimate.md`](t-4770-reestimate.html) line 24). Ranges are roughly half down, three quarters up. **These are a researcher's figures. Idris should check them against the code, as he did the others, before anyone plans on them.** No dates: the Investors are not targeting one (`ops/state.md`), and this ranks below the Builder and Pages, so its slot work starts when they free the slot; the beside-slot parts can start sooner.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 6. Time estimates, scrolls sideways" style="--tw:1229px" markdown="1">

| Approach | On the slot: likely (best to worst) | Beside the slot | What it rests on |
|---|---|---|---|
| **A. Planner core.** Layout project and file; phone-grid canvas with the Builder's display and snap; several pages; preset styles that generate a layout from the person's picks; swaps; Daily, Sometimes, Rarely; step list with widget steps ticked by the app (R1) | **4.0 (2.5 to 7)** | 1.5: the layout <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">generator</span> and presets, Maren's drawings, the Gallery shelf's content | Canvas 1.75, file and store 0.5, presets on screen 0.25, swaps and suggestions 0.5, step list 0.5, accessibility and docs 0.5. Nearest checked figure: snap-to-layout, 4.25 |
| **B. Guide pictures (R2)** | **+0.75 (0.5 to 1.5)** | 0.25: grid measurements | The share-picture renderer exists in the plan; the grid table per iPhone size is the new part |
| **C. Guide set by shortcut (R3)** | **+0.75 (0.5 to 2)**, after B | none | Half a day of phone proof first. If the wallpaper action is unreliable on iOS 27, it is dropped and B stands |
| **D. Pages made of pywidget widgets (R4)**, with stored layouts and a Focus filter | **+2.0 (1.25 to 4)** | 0.5 | Needs launcher widgets (T-4185) finished and the direct-launch phone test |
| E. App Privacy Report import | +0.75 (0.5 to 1.5) | none | Not recommended for 1.0; App Review's view is uncertain |
| F. Screen Time | no estimate | | Not workable: [L] 3.3.3 P |

</div>


Sums: **A alone 4.0 (2.5 to 7). The full planner as answered in Q3, A + B + C: 5.5 (3.5 to 10.5). With D: 7.5 (4.75 to 14.5).** A smaller first cut of A (preview, by-hand list, step list, three fixed presets, no generator or suggestions) is about 2.5 (1.5 to 4.5).

## 8. What I could not read or prove

- **support.apple.com and apps.apple.com** are closed to our tools by their terms (`tools/terms_guard.py`), so Apple's Shortcuts and iPhone user guides were not read. The wallpaper actions rest on one 2023 tutorial page (MacMost: no terms page found on the site in 1 locate fetch; robots.txt allowed the read); the Focus and iOS 18 facts on Wikipedia.
- **Apple's developer and community forums**: not documentation under the 10-26 ruling. The Apple engineer's "Yes" on the report sandbox and the iOS 18 wallpaper errors are search snippets only.
- **TechCrunch: not read.** Its terms bar "any automated or manual process, including ... 'robots,' 'spiders,' 'scrapers,' ... to monitor, extract data from, copy" (`research/inbound/T-7483/techcrunch-terms.html`). Terms first, so that stopped the source; the 5.7 million figure is its headline as a search result. MacRumors: no terms page found in 4 locate fetches, not read; the 15% figure is its headline.
- **Unproven on a phone:** the wallpaper actions on iOS 27; the new-page-then-hide flow; an app on two pages at once; icon grid positions per iPhone; whether a guide stays readable behind iOS's wallpaper dimming or blur; direct launch from a widget (T-2535).
- **Not studied:** how the theme apps apply icon packs "in a few clicks"; a floating Picture in Picture guide (it would be using a video feature for something else, against [G] 2.5.1's "intended purposes", so I left it).
- **The estimates** are unchecked by an engineer.
{% endraw %}

</div>
