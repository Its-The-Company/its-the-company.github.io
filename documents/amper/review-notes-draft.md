---
layout: "default"
title: "pywidget v1: App Review notes, draft"
section: "documents"
description: "[App Name] is a Python IDE for iPhone and iPad. Users write and run their own Python; a script can draw a Home or Lock Screen widget."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/app-store-drafts/' | relative_url }}">← App Store Drafts</a><a href="{{ '/documents/amper/review-notes-draft.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Draft</span><span>Day 4 · Sun Oct 25</span><span><code>pywidget/docs/release/review-notes-draft.md</code></span></div><h1>pywidget v1: App Review notes, draft</h1><div class="byline"><span>By Wrenna, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, 2026-10-25, started 7:57 PM ET; revised 8:01 PM ET for ADR-006 (<span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G10</span> package sentence; G5 now strips every premade mention). Revised 2026-10-30 (T-0812) against the code at HEAD 01af3633 (app code unchanged since 6f3cade5): section HEAD CHECK below lists each claim. Draft, not approved. Pasting it into App Store Connect, submitting, and any reply to App Review are human checkpoints. Matrix and sources: app-review-matrix.md (same folder). Every guideline reading behind this text is provisional until a person reads Apple's page (matrix section 0).

**Read again on 2026-12-23, 12:46 AM ET (`date`), for T-12166 (Wrenna), at commit 62aedef2f1** (the app's code at main's dc87bd6b85 is the same): what the notes say of iCloud sharing, controls, hidden features, servers and the widget extensions. The notes said nothing in the app was hidden or dormant and never named iCloud sharing; both are put right. The other sentences are as T-11356 read them on 2026-12-22. **Ines has decided about the parts that are off: "Ines's decision" below.** Read in the code only; no build was run.

## How to use this draft

- The notes field holds 4,000 (one guide says 4,000 bytes; matrix section 1). The text between the markers below is plain ASCII, so characters and bytes are the same. Count it with the command at the end before pasting.
- Square brackets are filled at submission. A bracketed sentence with a gate (G1-G9, matrix section 4) is **deleted** if its gate fails, never softened or kept "for now". The notes must match the build exactly (2.3.1, 2.5.19).
- Use the App Store name the Investors choose in place of [App Name].

## Notes text


[App Name] is a Python IDE for iPhone and iPad. Users write and run their own Python; a script can draw a Home or Lock Screen widget.

HOW CODE RUNS
Code comes from: (1) Python the user types or pastes[T-0355: , or opens from their own files], or packages picked in Files; (2) examples and premade widgets compiled into this build[T-6859: ; (3) Python that Edit with AI writes into the user's project]. The app downloads no code from us. No store, feed or import-from-URL of others' code. Others' project files are shown, not run, until the user accepts a warning. [T-0191: The gallery shows only our own premade widgets. ]Examples open in the editor first.[T-0901: Premades open as editable copies.] Scripts can use the network. [T-6859: Edit with AI sends the request, project files, added pictures and files, and widgets' run records to Anthropic with the user's own key, not via us; its edits apply at once, each a diff with Undo.]

RUNTIME
Bundled: CPython [3.15.1], its standard library and packages [requests, numpy, Pillow, jedi and others]. Users add pure-Python packages from Files; none downloaded; compiled ones refused. Native modules are signed frameworks.
[T-0043 Simulator run + G8: Python reaches iOS features only through fixed Swift functions we wrote on public APIs. ctypes and the Objective-C runtime bridge are removed, so scripts can't call native APIs directly.]

DEVICE FEATURES
Scripts can use: clipboard, files, local notifications, location (When In Use only), motion history (steps, floors, distance), calendar (read only), Game Center, and the Keychain for secrets. Location, motion, calendar and notifications are asked at first need; the app works if any is refused. Local Network is asked only if a user's script or widget reaches a device on their Wi-Fi. Photos is add only. No HealthKit or contacts.

WIDGETS
Python runs in the main app (open, background refresh, actions, buttons and controls) and saves the result; [<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">LANE</span>-OFF: the widget extension draws it and runs no Python.] Background refresh only updates the user's widgets. Controls: Run Python, Open and Run Python, Python Switch. Premade widgets ship[T-2372: , all free]. Some call GitHub, MET Norway or addresses the user can set; five games can use Game Center. [T-5829: Animated widgets show frames in turn, each masked by a SwiftUI timer or date Text in a bundled font drawing digits as boxes. Public API only, no reloads.]

[T-8662: LAYOUTS TAB
The user draws layouts of their Home Screen and moves icons by hand from guide pictures. The app can't change the real one, only see our widgets on it. A page's widgets can share one drawn background.[T-12677: A layout can be shared as a file; its projects are others' project files, as above.] App Intents: Get Next Home Screen Guide, Start Home Screen Guides Over, Count App Open (Settings > App Opens).]

ICLOUD SHARING
Users can share a widget's data with people they invite, by Apple's sharing screen. It is in the owner's iCloud (CloudKit), copied to each device. Scripts and projects are not synced.

SHORTCUTS
App Intents: Run Script, Run Script with Input and Refresh Widgets run the user's own scripts; input is data, not code. Open Page opens a user's page.

IN-APP PURCHASE
One non-consumable, "[Pro name]", unlocks [G6].

PRIVACY
No account, sign-in or server of ours, analytics or tracking. Scripts, widgets and logs stay on the device unless the user sends them[T-6859: or uses Edit with AI; Claude can read the project's widget logs unasked]. Game moves and scores go to Game Center. No server turns a feature on or off.

DEMO
1. Projects > Examples > Tip splitter > Run.
2. Projects > + > Script > Create. Type print("hello"), tap Run.
3. [G9: There, type: from pywidget.device import pedometer; print(pedometer.today()). Tap Run. Allow Motion.]
4. Gallery > Sky > Get. Long-press Home Screen > + > [App Name] > Your widget, then Edit Widget > Sky.[T-0191: Open its source in the app.]
5. Settings > Amper Pro: buy, or Restore purchase.


## Gates the bracketed text depends on


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Gates the bracketed text depends on, scrolls sideways" style="--tw:640px" markdown="1">

| Bracket | Gate (matrix section 4) |
|---|---|
| ctypes and Swift-only sentences (bracket T-0043 Simulator run + G8; Ines <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> T-2310, R2) | T-0043's Simulator escape run and G8 on a Release archive both pass; a build rule (`pywidget/ios/scripts/stdlib_cut.py:36`, `:284-285`) and the `stdlib_cut.py interp` scan of the vendored Python.xcframework slices (T-2319, `pywidget/tests/stdlib/evidence/t2319-interp-scan.txt`) are not enough. No fallback that says ctypes is absent: if either fails the sentences are deleted |
| WIDGETS section, demo step 4, and every premade mention in HOW CODE RUNS ("and premade widgets", "including our examples and premade widgets", the gallery clause) | G5 Day 14 cut line (matrix 2a claim B). Passed: widgets are in 1.0 (ops/v1_scope.json "widget-engine", done), so the labels on the section's head and on demo step 4 are gone since 2026-12-22 (T-11356) |
| T-0355 bracket (opens from their own files) | T-0355 Projects and Files on main; fails: the bracket goes |
| T-0191 brackets (gallery clause, premade source) | T-0191 gallery screen on main; fails: the brackets go, and the premade source cannot be claimed |
| T-0790 bracket | T-0790 picker lists any script; fails: the bracket goes. Passed: on main since d1e58568e0 (2026-11-30), so the sentence says "the user's own scripts" with no bracket (T-11356) |
| T-0657 bracket (Settings > Pro) | T-0657 Settings screen on main (freeze row F8); fails: the bracket goes |
| T-0811 bracket (iPhone path to the examples) | T-0811 on main; fails: only the iPad path stays, and the page and the notes say iPad. Passed: on main since ace7014b2c (2026-11-24). The Examples row sits under the projects on the Projects tab on every device (`pywidget/ios/App/Projects/ProjectBrowser.swift:564`), so demo step 1 has one path and no bracket (T-11356) |
| T-5815 brackets (the Projects and Settings tabs) | T-5815's tab bar on main. Passed (`pywidget/ios/App/Projects/AppShell.swift:13-14`), so the labels are gone (T-11356) |
| LANE-OFF bracket | The flag default ruled by Day 24 (launch plan LANE gate); if LANE-ON, this sentence is rewritten from the launch plan's LANE-ON text, through <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span> |
| Background refresh clause in WIDGETS | T-0795 (Ines): left as it was, not checked here |
| Pro name and contents | G6 Investors (PROPOSAL-001, PROPOSAL-002 s6). Undecided on purpose until close to launch, and no feature is called a paid one until then (an Investor #503 c7778992550, 2026-12-16), so [G6] holds no proposal since T-11356 |
| IN-APP PURCHASE section at all | G7 App Store Connect product exists. If 1.0 sells nothing, the section and demo step 5 go whole |
| "There are no hidden, dormant or server-enabled features." and "The build has no code paths for features not described here." (was bracket G8; Ines ruling T-2309, R1) | **Out of the notes since 2026-12-23 (T-12166).** At 62aedef2f1 both are false, and G8 passing would not make them true: the parts in "Ines's decision" below are in the build too, and so is the code that runs Python in the widget extensions, behind a constant (`pywidget/ios/Shared/LaneGuard.swift:19-23`). They come back only when a Release archive is seen to hold none of these. The ruled fallback, "Nothing is switched on at runtime or from a server.", is false as well, because a launch argument opens test screens at runtime; it isn't used. In their place PRIVACY says "No server turns a feature on or off." (rejection-replies-draft.md, 2.5.19-1). If the public canvas goes live, that sentence comes out: its off switch is a record in iCloud (`pywidget/ios/Shared/SharedData/SharedCanvas.swift:96-98`) |
| ICLOUD SHARING, and "Shared widget data goes to iCloud" (no bracket, on purpose) | Before a submission: the record types are live in CloudKit's production database (an Investor step) and two people on two iCloud accounts have shared a widget (`documents/app/shared-data.md`: not done). **Fails: don't submit.** The paragraph is never dropped to get round it while the code is in the build; that would be the old denial again (2.5.19, 2.3.1) |
| Controls (WIDGETS) | G4, passed: `RunPythonControl`, `OpenAndRunPythonControl` and `PythonSwitchControl` are in the widget extension (`pywidget/ios/Widget/PyWidget.swift:329-331`, read at 62aedef2f1). Fails, if one is taken out: its name comes out |
| Demo step 3 wording | G9 purpose strings final |
| T-6859 brackets (source (3) and the Edit with AI sentence in HOW CODE RUNS; the PRIVACY exception) | Edit with AI is in the submitted build and the published privacy policy has its "Edit with AI" section (privacy-policy-draft.md). Fails: all three brackets go whole. On main today the app asks for the purchase before it sends anything, and shows no Edit with AI at all when nothing is for sale (`pywidget/ios/App/AIEdit/AIEditAccess.swift:17-20`); T-10025 takes that out. A build with nothing for sale and without T-10025 has no Edit with AI, and all three go |
| T-8662 bracket (the Home Screen designer) | The plan, its steps, the guide pictures and the three actions are in the submitted build (all on main at HEAD 15d7870dcb; section "Home Screen Designer" below). Fails: what is missing comes out by name, or the sentence goes whole. If Claude's part (T-8659, T-8660) or a widget's Place setting (T-8655) ships, the sentence names it first (2.3.1 (a)). "Widgets on a page can share one drawn background." needs the Background screen of a layout's page (T-8653, T-12682; on branch personal/a2) in the submitted build. Fails: that sentence goes |
| T-12677 bracket (sharing a layout as a file; inside the T-8662 bracket) | Share… on a layout (T-12677) is in the submitted build, and a layout file opens in it. Fails: the bracket goes whole. "As above" is HOW CODE RUNS: "Others' project files are shown, not run, until the user accepts a warning"; if that sentence changes, read this one again |
| T-5829 bracket (animated widgets) | The Animation component (T-5829) is in the build that is submitted, seen on an iPhone, with its frame <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> set from a measured iPhone limit (T-5640). Fails: the sentence goes, and section "Animation" below says what replaces it. Never sent with a frame rate in it |

</div>


G3 (packages) is decided for 1.0: not in this version, and its sentence is gone (store page draft, section 7 rows 5, 24, 25). This line used to say the same of G4 (Control Center); that is no longer so, and WIDGETS names the three controls (T-12166). G10 (install from file) is in 1.0, so its sentence stays (2026-12-10, T-8098; ops/v1_scope.json "install-from-file"); the table rows below that call it failed are the 2026-10-30 reading.

## Ines's decision: at submission a part is on or out (T-12166, 2026-12-23)

Nothing is named to Apple as switched off. What is in the build today and not offered (evidence: rejection-replies-draft.md,
2.5.19-2 and 2.5.19-6):

- **Out of App Store builds:** the study widgets the Gallery doesn't offer, the Layers designs of Chess, Steps and Storage,
  and the tiled Weather, Time and Sunset (T-12188); the launcher editor and the preview sandbox (T-12189); the test launches
  (T-12190). All three board lines are open, so all of it is still in the build.
- **The public canvas stays in,** because the Investors put it in 1.0 (#521 c7681404405). Nothing is submitted while it is
  off, and Settings hides its Public Canvas group until it is on (T-12188; today the group shows,
  `pywidget/ios/App/Settings/SettingsView.swift:153`). So the notes Apple gets must describe the canvas, and "No server turns
  a feature on or off." comes out (gate table above). Neither is done in this draft.
- **Python in the widget extensions stays in,** under the Investors' rulings. T-8358 carries it (its App Store limits, which
  wait on the Investors). Until it is on, the notes say the extensions run no Python.

## Animation (T-5831, Idris, 2026-12-01; draft)

What the [T-5829] sentence in WIDGETS covers, so a reviewer who reads it finds the build doing exactly that (2.3.1, 2.5.19). Three
ways a widget moves, all in `ui.Animation` and `ui.Flipbook` (pywidget_ui) and drawn by the widget extension:

1. **A loop that plays by itself** (T-5640, T-5662): each frame is drawn by the widget's code; each is masked by a
   `Text(date, style: .timer)` in a mask font the app bundles. The fonts are made in our own code
   (`pywidget/ios/scripts/make_mask_fonts.py`, no outside font or tool) and draw the seconds digits as a filled or an
   empty box, so each frame shows during its own turn. No reload, no private clock API.
2. **A run that plays once from a date** (T-6412): the same, with a date text whose sign ("-" before the date, "+" after
   it, as Apple documents) is the mask; it rests on its last frame.
3. **A run that plays once on a tap** (T-6506, `ui.Flipbook`): WidgetKit's own update animation, at most 2 s, which
   Apple documents for widgets. The free Dice premade uses only this one.

Why the notes say it at all: 1 and 2 use public APIs only (2.5.1, first sentence), but a date text used as a frame mask
is not a purpose Apple describes, which 2.5.1's "intended purposes" sentence reaches, and 2.5.1 also asks that the
integration be indicated in the app description; 2.5.19 bars undocumented features. So the notes name the method in
one sentence, and the store description's [[AN]] sentence says a widget can animate, with Pro (store-page-draft.md s6,
s9). Matrix row 47. Risk: **Medium, provisional** for 1 and 2, Low for 3 (pywidget/docs/research/widget-animations.md
s2.6, T-5635). **Ines's rating is owed**; until she gives it, Medium stands, and ratings move only up on a person's read.

What the notes do not say, on purpose: no frame rate and no smoothness. Nothing has been measured on an iPhone
(pywidget/docs/research/widget-animation-limits.md "Limits": the iPhone 17e Simulator never redraws a timer text;
build 10 played 5 and 2 frames a second on an Investor's iPhone, called "very choppy"). The Test: Animation widget is
TestFlight-only and absent from the App Store build (T-5657), so the notes do not name it.

Since T-11356 (2026-12-22) neither the [T-5829] sentence nor the IN-APP PURCHASE line says which features are paid: the
Investors decide that close to launch (an Investor #503 c7778992550), and whoever fills G6 names them there then (2.3.2).

If the gate fails (the component is not in the build): the sentence goes whole. If only the tap run (3) ships, it
becomes: "Widgets can play a short animation on a tap with WidgetKit's update animation." (78 characters.)

## Edit with AI (T-6859, Pernille, 2026-12-02; rewritten by Ines, T-11356, 2026-12-22, at HEAD 15d7870dcb; draft)

What the three [T-6859] brackets cover. Edit with AI is a chat with Claude over one project, with the person's own
Anthropic API key; opened from the top bar of the Projects page, the Gallery or Settings, it works over all their
projects. Settings holds only the page for the key (T-12692). Claude asks the app to list, read and write files, step after step, until it is done or
the person taps Stop. It can also search the web, which Anthropic does on its own servers (T-10072). Code: `pywidget/ios/App/AIEdit/`; docs: `documents/app/ai-edit.md`.

**What it sends**, from the device straight to Anthropic, nothing through the company: the chat so far, the project's
name and file list, the text of each file Claude reads or writes, the pictures, PDFs and text files the person adds, a
run report of a widget (what its newest run printed, however it ended; for failed runs the message, the traceback, what was printed and what websites answered) and the
other run records of that project's widgets, Button taps included. Claude can read both after any message in a project's
chat, with no question first; its steps can't open another project's. The chat over all projects reads none. The bracket's
"widgets' run records" stands for the last two. The policy's "Edit with AI" section has the whole list, and the two must say the same.

A Home Screen layout has a chat of its own, which only reads (T-12698). It sends what the person types and what Claude
answers, the pictures, PDFs and text files the person adds, and the names of all their layouts; for each layout Claude reads,
its pages and dock, with the places and sizes of its widgets and the names and places of the apps and shortcuts on it, as the
person typed or chose them; the names and sizes of their widgets, the names of their projects, folders and files, and any file
Claude reads in any project. The app doesn't ask before Claude reads any of these. Shared backgrounds, the steps done, the
counts of opens and run records are not sent. The chat over all projects can start an empty layout and opens its chat with
the person's words in the message box, not sent.

**What it changes.** A change is written as Claude makes it, and its card shows the line diff with Undo (T-7444,
an Investor #325 c7450315202, item 1). There is no Keep any more. Until T-11356 the bracket still said "kept only on
Keep", which had been untrue since T-7444 landed.

**Why the notes say it.** HOW CODE RUNS lists where code comes from. What Claude writes is text from Anthropic that becomes
the user's own file, so it is the list's third source; until T-11356 the notes said there were only two. 2.5.2 bars apps
that "download,
install, or execute code which introduces or changes features or functionality of the app". Our case: Claude's text
changes the user's project and never the app, the user can read and edit every line of it, and Claude runs no code (its
preview tool is off until T-7216, decision 12-04). It runs only as the user's own code does: when they run it, when a
widget that uses it updates, or when the app draws a widget or Page that uses it on its own screens or runs one of its
functions again, as the editor does after a change. There is one exception (T-13680, `log/decisions.md`). Before Amper
keeps a Python layer that Claude adds or changes in a widget, or new code or data for one, the app draws that widget on
your device, with no network. It may do so several times in a request. It tells Claude whether the layer drew and, if
not, the kind of fault, the widget size, the type of Python error and its line. It tries the layer's settings the same
way, and also tells Claude the names of any that do not work, and how (T-14652): the code never reads it, no other value
changes the drawing, or a value stops it; or that the list of settings cannot be read, and which rule it breaks. If a
change of Claude's would take away a layer's setting, it tells Claude that setting's name. The older argument, that
nothing is saved which the user has not kept, went with Keep; no reply to App Review may use it.

Open, not decided here:
- **5.1.2(i), third-party AI.** "You must clearly disclose where personal data will be shared with third parties,
  including with third-party AI, and obtain explicit permission before doing so." (Apple's page, last updated October 16,
  2026, saved 2026-11-12, `research/inbound/apple/developer.apple.com/(email withheld)`.) For us: the
  policy, the note under Save Key on the key page (`AIEditCopy.note` in `AIEditView.swift`), the person's own
  key, and nothing sent before a tap on Send. One weak point: run records, a failed run's report included, go when
  Claude asks for them, with no question of their own. The note now says so, and names the pictures and files a person
  adds (T-12261); the Activity page says it too.
- A reviewer needs an Anthropic key to see an edit. The company cannot give one without spending money (the Investors'
  "approve", the charter's third gate); without a key the chat opens and takes a message, and Send sends nothing and shows
  a card with Add a Key (T-12692). Whoever fills the notes decides with the Investors whether a demo key is offered, or whether the notes say the feature
  needs the user's own key and nothing else.
- **The store description said otherwise** *(put right 2026-12-24, T-12252: it now says that scripts, some built-in
  widgets and Edit with AI can send data)*. store-page-draft.md:225 ended "Nothing leaves the device unless a script you run
  sends it.", which is untrue with Edit with AI in the build (2.3.1). Later the same day (T-12264) it was made to name
  the places: MET Norway for the city, GitHub for the repository, and Anthropic for Edit with AI. The page still
  doesn't list Edit with AI among the features.
- **3.1.1(a) and 3.1.3, the button to Anthropic's website (T-12692; Ines's reading, 2026-12-24, not Apple's answer).**
  Outside the United States an app may not have buttons or calls to action that lead to buying elsewhere (the same saved
  page). The key page's button opens Anthropic's page of the person's API keys, never a billing or price page. The page
  says as facts that Anthropic charges the person's own account and that the AI answers only while it has credit; it
  gives no price, no step for adding credit and nothing to buy. The card for a billing problem has no link to Anthropic,
  only Change Key and, once some of the work is done, Send Again. If App Review asks: "Edit with AI sends requests to the
  user's own Anthropic account, using a key the user makes there. Amper sells no Anthropic credit and receives no money
  from Anthropic. The website button opens Anthropic's API keys page; the words about charges and credit only say who
  bills and why a request can fail." Open, not settled:
  - What a person with a new account sees at that page. Only an Investor can sign in and look, before submission.
  - Whether App Review takes the key as a "license key" (3.1.1), since Pro sells a feature that also needs an account
    paid for elsewhere.
  - If App Review objects to the billing card, its second line becomes "The Anthropic account this key belongs to may have
    no credit left. You can use a key from another account."
- Guideline 4.7 names chatbots among "software that is not embedded in the binary" and asks for filtering and reporting
  (4.7.1). Whether a chat with the person's own key counts is not settled; a person reads the page before submission
  (matrix section 0).
- **2.5.19 and "no hidden, dormant" features.** T-10025 will keep the purchase code in the app but dormant. The NO HIDDEN
  FEATURES sentences are out of the notes since T-12166, and they don't come back while that code is dormant in the build.
  It isn't among the parts "Ines's decision" above names, so whether it can stay at submission is still open.

## Home Screen Designer (T-8662, folded into T-11356; Ines, 2026-12-22, at HEAD 15d7870dcb; draft)

What the [T-8662] bracket covers, so a reviewer who reads it finds the build doing exactly that. "Designer" is the
company's word: in the app the tab says Layouts. Docs:
`documents/app/home-screen-layouts.md`; design: [`pywidget/docs/design/home-screen-designer.md`](home-screen-designer.html), section 4.

**Where a reviewer finds it.** The Layouts tab (`pywidget/ios/App/Layouts/LayoutsTab.swift`). A layout is one page to
edit: the user draws pages of widgets and app tiles. The steps list the moves, which the user makes one at a time. Guide
pictures are saved to Photos (add only) or handed to a shortcut. Shortcuts has the three actions the bracket names
(`pywidget/ios/App/Intents/HomeScreenGuideIntents.swift`, `AppOpenCountIntent.swift`). (T-12680: the Usage part, which
asked how often each app is used, is gone; read this paragraph again once T-12678 and T-12679 are merged.)

**What Count App Open keeps (T-12680).** The user makes an automation in Shortcuts that runs when an app is opened, and
chooses the app in our action: any app on a layout, or in the app's own list of names. Each run adds one to that app's
number for the day. Amper keeps the app's name and one number a day, never the time, on the device only, out of its
backups and ours. Only the last 28 days are counted; an older day is never shown, and leaves the file the next time the user
opens the app or an app is counted. The counts put the most opened apps first in Add Apps, which says "Opened N times in 28 days", and do nothing else. Settings > App Opens lists them, says how counting works
and that Amper can't see which apps a person has or opens, and has Forget Counts, which deletes them all. Deleting a
layout does not.

**What it doesn't do.** It doesn't move an icon, change the wallpaper or see where anything is. Steps says: "Only you can
move icons on your Home Screen. Amper shows each move, and ticks the widgets it can see." iOS tells the app which of
its own widgets are placed, never where (`LayoutStepsSource.swift:4-7`). Claude can read
a layout, in that layout's own chat and only when the person asks there (T-12698), and can't change one.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Home Screen Designer (T-8662, folded into T-11356; Ines, 2026-12-22, at HEAD…, scrolls sideways" style="--tw:727px" markdown="1">

| Guideline | Apple's words | For us |
|---|---|---|
| 2.3.1 (a) | "All new features, functionality, and product changes must be described with specificity in the Notes for Review section of App Store Connect (generic descriptions will be rejected) and accessible for review." | The bracket names the screen, its limits and its three actions. The [T-12677] bracket names sharing a layout as a file, and what a project in it is. A page's own background (T-8653, T-12682) has its own sentence. What isn't built is not named: a widget's Place setting (T-8655), Claude changing a layout (T-8660). A layout's own chat, which only reads, is built (T-12698), so the bracket has to name it before a submission; it doesn't yet |
| 2.3.3 | "Screenshots should show the app in use, and not merely the title art, login page, or splash screen." | The layout screen is the app in use. A store picture of widgets whose backgrounds join is a real capture from an iPhone where a person placed those widgets by hand, never a composite |
| 2.3.4 | "previews may only use video screen captures of the app itself" | No Home Screen animated in an editor. The Simulator never redraws a timer text, so a moving capture comes from an iPhone. Whether a recording of the Home Screen counts as "the app itself" is not settled by the page; a person decides before a preview is made |
| 2.5.1 | "Apps may only use public APIs"; "Apps should use APIs and frameworks for their intended purposes and indicate that integration in their app description." | WidgetKit's list of the app's own placed widgets, Photos add only, App Intents. Moving backgrounds use the timer mask that the [T-5829] sentence names (Medium, section "Animation"); the designer adds no new method |
| 2.5.8 | "Apps that create alternate desktop/home screen environments will be rejected." | It is a plan, not a second Home Screen: nothing is launched from it (Try it runs one shortcut, by the name the user typed, to check that name), and the real one is never replaced |
| 2.5.14 | "Apps must request explicit user consent and provide a clear visual and/or audible indication when recording, logging, or otherwise making a record of user activity." | **Open.** Count App Open keeps how often the user's own automation ran, a number per app per day for 28 days, on the device only. Making the automation is the consent, and Settings > App Opens shows every count and deletes them (T-12680), but a count itself shows and says nothing as it is made. T-7494 read 2.5.1, 2.5.4, 5.1.1 and 5.1.2 for this and not 2.5.14. A person reads it before submission |
| 5.2.1 | "Don't use protected third-party material such as trademarks, copyrighted works, or patented ideas in your app without permission" | An app tile is a system symbol, a colour and a name the user types or picks. No other app's icon, logo or brand colour ships with the designer. **Names do (T-11548):** the list for adding apps finds other makers' apps by name, as plain words, once the user types the start of one, and since T-12680 Count App Open's list of apps in Shortcuts shows those names without typing. A person reads this before submission. Our own pictures of it use plain names (Chat, Camera, Maps) |

</div>


The words are from Apple's page last updated October 16, 2026, saved 2026-11-12
(`research/inbound/apple/developer.apple.com/(email withheld)`). The readings are
provisional until a person reads the page (matrix section 0).

**Words for the store page (proposed; nothing is in store-page-draft.md yet).** "Plan your Home Screen: draw pages of your
widgets and apps, then follow the steps and guide pictures to set them up yourself." A caption for a screenshot of the
layout: "Plan it here. Place it yourself." The store text never says Amper arranges, moves, reads or detects anything on
the Home Screen (2.3.1, 2.5.8), and names no other app.

**Privacy.** The app sends the layouts, the placement record and the counts to nobody by itself; the policy draft's layout
bullets say so. Apart from guide pictures and the user's own device backups, a layout leaves the device only in a file the
user makes and sends from the share sheet: a backup file, or, in a build with T-12677, a layout they share. App names and the
user's own projects are in a shared layout only when switched on; the counts are in neither file, and neither is the note
Amper keeps of a deleted project that a layout still has (T-12681). The label gains nothing
from this: nothing reaches us.

**Sharing a layout is in the notes text (T-12677; Wrenna, 2026-12-25).** 2.3.1 (a) above wants new features described, so the
[T-8662] paragraph has a [T-12677] bracket. "As above" is HOW CODE RUNS: "Others' project files are shown, not run, until the
user accepts a warning." In the code a shared layout's projects come in by the same import (`LayoutShare.swift`, `bringIn`).
To make room, these were shortened with the same meaning: the paragraph's title (LAYOUTS TAB, the app's own word) and its
first sentences ("layouts", no longer "plans"), when the four permissions are asked, the ICLOUD SHARING sentences, and demo
steps 2, 3 and 5. Recount, tools/store_copy_check.py --notes, every bracket in: 3999 characters, 3999 bytes, of 4,000 (3995
before). One character of headroom.

**A page's own background is in the notes text (T-8653, T-12682; Wrenna, 2026-12-25, after Pernille's second read).** The
new sentence is "Widgets on a page can share one drawn background." The screen is `LayoutBackgroundSheet.swift`. "Which of
its widgets it has" is now "which of our widgets it has", as the two "its" could be misread. To make room, four sentences
were shortened with the same meaning: source (2) and "Scripts can use the network." in HOW CODE RUNS, what is bundled in
RUNTIME, and the ctypes sentence. Recount, tools/store_copy_check.py --notes, every bracket in: 3992 characters, 3992
bytes, of 4,000. Eight characters of headroom. If the background isn't in the submitted build, its sentence goes; the
cuts can stay.

## HEAD check (T-0812, 2026-10-30, read by Wrenna; no build run)

**This table is history: the code of 2026-10-30, not today's build** (T-12166, 2026-12-23, at 62aedef2f1). Don't answer App Review from it. Rows that deny something the build now has: G4 (three Control Center controls are in it), G10 (install from file is in it), "No HealthKit, contacts, photos, calendar" (the calendar can be read and pictures can be added to Photos; HealthKit and Contacts are still not imported), "Settings" and "Examples" (both screens exist), "the only in-app gallery" (the Gallery exists), and "Twelve premades" (the Gallery lists 23).

Method as in store-page-draft.md section 7: **Confirmed** means I read the code at HEAD 01af3633 (pywidget/ios and pywidget/runtime unchanged since 6f3cade5, per T-0789). **Failed** means the sentence was untrue at HEAD; it is now fixed or carries the task that makes it true. No Simulator or device run in this task.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: HEAD check (T-0812, 2026-10-30, read by Wrenna; no build run), scrolls sideways" style="--tw:960px" markdown="1">

| Claim | At HEAD | Result |
|---|---|---|
| G3 numpy, Pillow, matplotlib bundled | `packages/manifest.toml`: all "pending T-0243", not pinned, so `pkg_stage.py` skips them; store page row 5 | **Failed.** Replaced by "not in this version" |
| G4 Control Center control | No `ControlWidget` anywhere in App, Shared, Widget | **Failed.** Sentence and gate deleted |
| G10 install from file | No installer in App; T-0212 dated 1.1 | **Failed** for the shipped form at that HEAD (T-0212 landed later, 03a2225a3e; the RUNTIME sentence now says users add pure-Python packages from Files) |
| "Each permission is asked ... with a purpose string" | Purpose strings only for location (When In Use) and motion in `App/Info.plist`; notifications use `requestAuthorization`; files use the picker; clipboard and Keychain have no prompt | **Failed.** Reworded per permission. Refusal handling confirmed in `LocationCall`, `NotificationsCall`, `PedometerCall` (PermissionDenied) |
| "Settings > [Pro]" and Restore Purchases | No Settings screen (T-0657 open). The Pro screen is under More > "pywidget Pro" (`PyWidgetApp.swift`), shown only if `gates.sellsPro`; its link reads "Restore purchase" (`pro-strings.json`) | **Failed.** Now says More > pywidget Pro; Settings carries T-0657 |
| "Examples > [Tip Splitter] > Run" | No Examples screen. iPad only: More > Open in New Window lists the 10 examples (`SceneFile.all`). iPhone has no entry (T-0811) | **Failed on iPhone.** iPad path stated; iPhone path carries T-0811 |
| Tip Splitter "asks two questions" | `examples/tip_splitter.py` `main()` asks bill, tip percent and number of people | **Failed.** Now "three" |
| "All source, including our examples and premade widgets, is fully viewable and editable" | Examples open in the editor and run edited (`ContentView`/`open`, `BundledExamples.runSource`). No screen opens a premade's source; the Pro caption says "Source opens with Pro" (`pro-strings.json` `e.caption`); no gallery (T-0191) | **Failed.** Now examples only; premade source carries T-0191, "Pro ones once bought" |
| "the only in-app gallery shows our own premade widgets" | No gallery screen (T-0191 open) | **Failed.** Bracketed under T-0191 |
| "opens from their own files" | No Projects or Files screen in the editor (T-0355 open) | **Failed.** Bracketed under T-0355; "iCloud Drive" dropped, as on the store page |
| Demo 2 "Projects > + > New Script" | No Projects screen; the main screen is the editor and console | **Failed.** Rewritten to the main screen |
| Demo 3 "Examples > Steps Today" | Steps Today is a premade widget, not an example, and no screen runs it | **Failed.** Rewritten as a two-line script (G9: the prompt wording is checked on a device) |
| Demo 4 "add the Sunrise widget; open Widgets in the app" | One widget, "Python widget", with a ChooseWidgetIntent picker (`Widget/PyWidget.swift`, `WidgetPlacement.swift`); no Widgets screen | **Failed.** Add Python widget, then choose Sunrise; the source step carries T-0191 |
| Run Script "from the user's library" | The picker lists widgets/<id> ids only (T-0790) | **Failed.** Reworded; T-0790 bracket |
| "extension only draws it and runs no code" | `Widget/PyWidget.swift` `timeline(for:)` draws the saved document (ADR-007 chair line 5:14 PM) | Confirmed; bracketed LANE-OFF |
| [T-0043 Simulator run + G8] ctypes and the Objective-C bridge removed | `stdlib-manifest.json` L12 denylist; `stdlib_cut.py` DENY_EXACT | Confirmed in the build recipe; the sentence stays bracketed until T-0043's Simulator run and G8 pass |
| requests, jedi, pyflakes bundled | Pinned pure wheels staged by `install_packages.sh`; no run | Confirmed in the recipe; Simulator row A9 for requests |
| No HealthKit, contacts, photos, calendar | No such API or plist key in App, Shared, Widget, Core | Confirmed |
| Run Script, Run Script with Input, Refresh Widgets | `RunScriptIntents.swift`, `RefreshWidgetsIntent.swift` titles | Confirmed |
| Twelve premades; GitHub status widget, token in Keychain | 12 files in `widgets/premade`; `github.py` header | Confirmed (gate N) |
| Free app complete for your own Python | #87; Run has no entitlement check | Confirmed |
| Background refresh sentence | Left for T-0795 | Not checked here |

</div>


Follow-ups for code, on the board: T-0811 (iPhone examples), T-0191, T-0355, T-0657, T-0790. Nothing new needed.

## Count

`python3 -c "import re,sys;t=open(sys.argv[1]).read();n=re.search(r'\n(.*?)\n',t,re.S).group(1);print(len(n),'chars',len(n.encode()),'bytes')" pywidget/docs/release/review-notes-draft.md`

Count at draft time, with every bracket still in: 3,578 characters, 3,578 bytes, all ASCII (2026-10-25 7:59 PM ET, by the command above); 422 left for fills. Bracket fills (version, package list, Pro name and contents) must keep it under 4,000.

Recount 2026-10-25 8:01 PM ET after the ADR-006 revision (G10 brackets added), same command: 3,781 characters, 3,781 bytes, all ASCII, with both G10 brackets in. Only one is kept at paste: 3,713 if Install from file ships, 3,597 if not (by script, each bracket removed in turn). Worst case leaves 287 for the other fills; the Pro paragraph (G6) is the one to watch.

Recount 2026-10-30 (T-0812), same command, every bracket still in: 3997 characters, 3997 bytes, ascii=True; with every T-bracket deleted, 3563. Other brackets (G1, G5, G6, G9, LANE-OFF) are filled or deleted at paste; the Pro paragraph (G6) is the one to watch.

Recount 2026-11-02 (T-0451, Wrenna), same method (text between the markers, by script), after the T-0449 bracket (the Home Screen sentence, 118 characters with its brackets): every bracket still in: 4115 characters, 4115 bytes, ascii=True, **115 over the 4,000 limit**; with every T-bracket deleted, 3590; with only the T-0449 bracket deleted, 3998. So the limit holds only if the bracket text left in at paste is trimmed (the Pro paragraph, G6, and the placeholders are filled or cut then), or a T-bracket's gate fails. Open: whoever pastes the notes trims about 115 characters, and the count is rerun after the fill; I have not cut another team's sentence.

Trim 2026-11-02 (T-1084, Wrenna): repetition cut, no fact removed. Worst case, every bracket and label in: 3890 characters, 3890 bytes, ascii, so 110 left for bracket edits. Check: `python3 tools/store_copy_check.py pywidget/docs/release/review-notes-draft.md --notes` (fails over 4,000 characters or bytes; seen red at 4114 on the T-0451 text).

Recount 2026-11-04 (T-2397, Wrenna), tools/store_copy_check.py --notes, every bracket in: 3993 characters, 3993 bytes, of 4,000 (was 3,890). Changed for B-staged 6a (#142): (a) the T-0191 bracket "the Pro ones once bought" is gone, replaced by [T-0901: Premades open as editable copies.]; (b) "Twelve premade widgets" gains [T-2372: , all free]; (c) the background refresh sentence gains [T-2373: Pro unlocks it.] with the 6b fallback beside it (if T-0795 cuts refresh, the sentence goes and Pro is themes only); (d) [contents - G6] now reads [G6: [T-2373: background refresh and ][T-0272: editor themes]]. Nothing at HEAD changed: no entitlement check on refresh and no theme picker were found (scope map rows below), so every new claim is bracketed. Seven characters of headroom: the next added bracket needs a cut first.

Recount 2026-11-30 (T-4190, Idris), tools/store_copy_check.py --notes, every bracket in: 4019 characters, 4019 bytes, of 4,000 (4062 before this change, already over). #410 C (an Investor 2026-11-30 7:42 PM ET) makes every editor theme free to everyone, so [contents - G6] lost its [T-0272: editor themes] bracket and the 6b note no longer says Pro is themes. Still 19 over: the next edit must cut before anything is pasted.

Recount 2026-12-01 (T-5831, Idris), tools/store_copy_check.py --notes, every bracket in: 3995 characters, 3995 bytes, of 4,000
(4019 before). Added the [T-5829] animated widgets sentence (section "Animation"), 170 characters with its leading space. Cut
to make room, no claim removed: ", compiled into this build" in the T-0191 bracket (said in (2) before it); "the app itself
never fetches code" (the sentence before it says the app does not download or run code); "passed to that script" in
SHORTCUTS; "and prints the result" in demo step 1; the Files sentence shortened; "where the user can read and edit them before
they run" to "to read and edit before running"; the two iPhone demo brackets merged into
"[T-0811: iPhone: [T-5815: Projects tab > ]Examples > tip_splitter.py > Run.]" (T-5815's path fills T-0811's
[Examples entry]). Five characters of headroom.

Recount 2026-12-02 (T-6859, Pernille), tools/store_copy_check.py --notes, every bracket in: 3991 characters, 3991 bytes, of
4,000 (3995 before). Added the [T-6859] Edit with AI sentence in HOW CODE RUNS (section "Edit with AI"), 156 characters with
its leading space. Cut to make room, no claim removed: "development environment" to "IDE"; "The app runs code from" to
"Code comes from"; "Users write and run their own Python scripts, and" to "Users write and run their own Python;"; "in the app"
after the bundled standard library; the numpy sentence to "No compiled packages (such as numpy) and no package installer
in this version." (replaced 2026-12-10, see the recount below); "inside" to "in" for native modules; "the user's own secrets" to "the user's secrets"; the permission
sentence to "Location, motion and notifications are asked the first time a script needs them (purpose strings, system
prompt)"; "There is no HealthKit" to "No HealthKit"; "ship in the build" to "ship"; the GitHub token clause to "no account
needed; an optional token stays in the Keychain."; "complete for writing and running your own Python" to "complete for the
user's own Python"; the PRIVACY list to "No account, sign-in, server, analytics or tracking." Nine characters of headroom.

Recount 2026-12-03 (T-6859 review, Idris's medium 3; Pernille), same check: 3996 characters, 3996 bytes, of 4,000 (3991
before). PRIVACY's "Scripts, widgets and logs stay on the device and in folders the user chooses" was not true with the
[T-6859] bracket in (a file goes to Anthropic when the user sends it), nor of a user's script that sends data; it now
ends "unless the user sends them", as the policy draft's short version says, and it holds with or without the bracket.
Cut to make room, no claim removed: "to read and edit before running" to "to read and edit first"; "Background refresh is
used only to update the user's widgets." to "Background refresh only updates the user's widgets."; "changes show as a diff,
saved only on Keep" to "edits show as a diff, kept only on Keep" in the [T-6859] bracket. Four characters of headroom.

Recount 2026-12-10 (T-8098, Ines), tools/store_copy_check.py --notes, every bracket in: 3998 characters, 3998 bytes, of 4,000 (3994 before). Install from a file is in 1.0 (ops/v1_scope.json "install-from-file"), so RUNTIME's "No compiled packages (such as numpy) and no package installer in this version." (78 characters) became "Users add pure-Python packages from Files; none downloaded; compiled ones refused." (82). Two characters of headroom.

Recount 2026-12-10 (T-8098, Ines, after Pernille's review): the "Code comes from only two sources" sentence now names the packages picked in Files (", or packages picked in Files"), because user-added packages are code from the user's files and only the T-0355 bracket covered them. To pay for it: "(app storage or a Files folder)" became "(app storage or Files)", "Examples open in the editor to read and edit first." became "Examples open in the editor first.", and "the Keychain for the user's secrets" became "the Keychain for secrets". Same check, every bracket in: 3990 characters, 3990 bytes, of 4,000. Ten characters of headroom.

T-7102 (Pernille, 2026-12-03): the [T-6859] bracket's "sends one file and the user's request" became "sends project
files and the request" (Edit with AI now sends the files Claude reads in the chosen project). Recount, same check:
3994 characters, 3994 bytes, of 4,000. Six characters of headroom.

Recount 2026-12-22 (T-11356, Ines, at HEAD 15d7870dcb; again after Pernille's reviews of 86c9890880 and 847239f5fd),
tools/store_copy_check.py --notes, every bracket in: 3982 characters, 3982 bytes, of 4,000 (3990 before). Eighteen
characters of headroom.
- **Added:** the [T-8662] HOME SCREEN DESIGNER paragraph; everything Edit with AI sends, and its exception in PRIVACY; Open
  Page in SHORTCUTS.
- **HOW CODE RUNS, put right:** code came "from only two sources", with Edit with AI's edits named four sentences later; they
  are now source (3). "Does not ... run code from ... other users" and "no ... sharing" were not true either: a project can
  be exported as a file, and one from someone else opens, is shown and not run, and runs once the user has tapped Make It
  Mine and accepted its warning (`pywidget/ios/App/Projects/ProjectFileType.swift:11-15`, `ProjectTransfer.swift:541`,
  `ProjectsView.swift:1279`, `:1302-1304`). The notes now say so. app-review-matrix.md:247 (row A) quotes the older words;
  its owner reads it again before a submission.
- **PRIVACY, put right:** "and in folders the user chooses" is gone. No project is kept in a folder the user picks (the policy
  draft's source table, row "v1 dropped ..."). store-page-draft.md:225 still says "in the folders you choose".
- **Put right, because the build says otherwise:** there was "no photos or calendar access", but scripts can read the
  calendar and guide pictures are added to Photos (`pywidget/ios/project.yml:311`, `:314`). "Clipboard ... no prompt": iOS can
  ask before a paste (`ClipboardCall.swift:15`). Edits "kept only on Keep": they apply at once. "Twelve premade widgets":
  the catalogue has 23, so the number is gone. Demo step 1: the Tip splitter asks in three prompts, not with input().
  Demo step 2: Projects has no With Python button; it is + > Script > Create. Demo step 4: Sunrise is called Sky now, and
  since T-10075 (on main 2026-12-22, 59f6ef2fe0) Edit Widget lists only the widgets in Projects, so the step starts with
  Get in the Gallery.
- **Cut to make room, no claim lost:** the labels of gates that have passed (G5 on the section's head and demo step 4,
  T-0790, T-0811, T-5815); which features are paid ([T-2373], [6b], "(Pro)"; gate G6's row says why); "no account needed" twice, as PRIVACY
  says it; "(purpose strings, system prompt)"; the purchase screen, which was named twice; "(app storage or Files)".
- **Put right after Pernille's review:** WIDGETS named only the GitHub widget's requests, and this list counted two games on
  Game Center. All 23 premades read (the policy's source table, "What connects to the internet"): GitHub repository asks
  GitHub, Next 24 hours asks MET Norway, Site status and Day phases ask addresses the user can set (not "types": Site status
  starts with the samples apple.com and github.com, `pywidget/ios/App/Pages/PremadeSamples.swift:125`), and five games can use
  Game Center (Chess, Checkers, Tic-tac-toe, Word duel, Claims). The user's own scripts can use it too (`pywidget.match`), so
  it is in DEVICE FEATURES. The GitHub token's own clause went to make room; DEVICE FEATURES names the Keychain. T-11831
  (2026-12-30) leaves Day phases out of App Store builds, and the sentence holds without it: Site status still asks such
  addresses.
- **Not put right, for lack of room:** the Builder, where the user makes a widget from layers without writing code, isn't
  named, and neither are a widget's Buttons; 2.3.1 (a) asks for every new feature. Whoever fills the notes names them when
  the brackets come off, and reads HOW CODE RUNS again: the script the Builder writes from the user's design is code too.

Recount 2026-12-23 (T-12166, Wrenna, at 62aedef2f1), tools/store_copy_check.py --notes, every bracket in: 3992 characters,
3992 bytes, of 4,000 (3982 before). Eight characters of headroom.
- **Added:** the ICLOUD SHARING paragraph; in PRIVACY, where shared widget data and game moves and scores go, and "No server
  turns a feature on or off."; the three controls in WIDGETS.
- **Out, because it was false:** both NO HIDDEN FEATURES sentences, with their heading (the gate table says why).
- **Put right:** "the widget extension only draws it and runs no code" is now "the widget extensions draw it and run no
  Python": there are two, and they do save a switch's or a Button's value.
- **Cut to make room:** "A script can describe a widget with our Python view library." (the first paragraph says a script can
  draw a widget); what the Tip splitter asks; "In the editor" in demo step 2; and "The free app is complete for the user's
  own Python." That last one is a claim, and it needs gate G6 first: on iOS 27 the Run Python control asks for Pro
  (`pywidget/ios/Widget/PyWidgetControls.swift:191-194`). Whoever fills G6 puts it back if it is true then.
- **Still not named, for lack of room:** the Builder, as the 2026-12-22 entry says; and that a script can read values we
  publish in iCloud (`pywidget.shared.public`), which the 2.5.2 reply does say.
- **Changed after Pernille's review, the same day:** 3997 characters, 3997 bytes, of 4,000; three of headroom. WIDGETS left
  out Python started by a widget's Button, a control or a Shortcuts action, which also runs in the app. PRIVACY denied any
  sign-in, but Game Center's own sign-in screen can appear (`pywidget/ios/App/Device/GameCenterCall.swift:500-516`), so the
  denial is now of an account, sign-in or server of ours.

Recount 2026-12-23 (T-12262, Wrenna), tools/store_copy_check.py --notes, every bracket in: 3997 characters, 3997 bytes, of
4,000 (3997 before). Three characters of headroom.
- **Put right:** PRIVACY's [T-6859] bracket said logs leave when the user "asks Edit with AI". Claude can read the run records
  of the project's own widgets by itself, after any message in the project's chat, so it now says "unasked", and whose.
  True since T-12261; before it, Claude could read every widget's.
- **Cut to make room, no claim lost:** "Shared widget data goes to iCloud" in PRIVACY (ICLOUD SHARING says it); "There is" before
  "no store, feed"; "may make network requests" to "can use the network"; "the first time a script needs them" to "when a script
  first needs them".

Recount 2026-12-27 (T-12843, Pernille), same check: 3996 characters, 3996 bytes, of 4,000 (3988 before). Four characters of
headroom. numpy is in 1.0, so RUNTIME's list is "[requests, numpy, jedi and others]" (it was "[requests, jedi, pyflakes]").
"Compiled ones refused" still holds: it is about packages a user adds. Paste the list only for a build that has been seen to
import numpy on an iPhone.

Recount 2026-12-28 (T-14335, Pernille), same check: 3990 characters, 3990 bytes, of 4,000 (3996 before). Ten characters of
headroom. Pillow is in 1.0 too, so RUNTIME's list is "[requests, numpy, Pillow, jedi and others]", and "Native modules are
signed frameworks in the bundle" lost "in the bundle" to make room. Paste the list only for a build that has been seen to
import numpy and Pillow on an iPhone.

Recount 2026-12-30 (T-11831, Idris), tools/store_copy_check.py --notes, every bracket in: 3997 characters, 3997 bytes, of
4,000 (3990 before). Three characters of headroom.
- **Added:** the Local Network sentence in DEVICE FEATURES, from [`pywidget/docs/design/builder-server-data.md`](builder-server-data.html), "(d) App
  Review", shortened to fit. The note's own words ended "Nothing in the app needs it for review."; that did not fit.
- **True only of a build without Day phases,** the one widget of ours that needs a server on the person's own network. An App
  Store or external TestFlight build is made without it while its service file says "test" (`documents/app/build-switches.md`,
  item 9), so the notes don't name it, and no address of ours goes in them.
- **For the day the service file says "released"** (DRAFT, not in the notes now): "Day phases shows New York subway times from
  our own server, live during review. Add it from the Gallery; no account or address is needed." PRIVACY's "No account,
  sign-in or server of ours" is then false and is put right in the same change.
- **Cut to make room, no claim lost:** "tab" in the demo steps; "the home screen" in demo step 4 and in the first paragraph;
  "In the editor" in demo step 3; "Photos access is" is "Photos is"; "a fixed set of Swift functions" is "fixed Swift
  functions"; "The only in-app gallery shows" is "The gallery shows only"; shorter words in LAYOUTS TAB and ICLOUD SHARING.

## Scope map (T-1762, Wrenna, 2026-11-04 10:10 PM ET): each claim and demo step against ops/v1_scope.json

**This table is history: the scope and code of 2026-11-04, not today's build** (T-12166, 2026-12-23, at 62aedef2f1). The row "Moved out of 1.0" says "not in the build" of the Builder, own AI keys (Edit with AI), widget buttons and Control Center: all four are in it. The row "NO HIDDEN FEATURES" and the 2026-11-05 note under the table give the fallback "Nothing is switched on at runtime or from a server.", which is false (the gate table above). iCloud sharing, Game Center and the Home Screen designer came later and have no row.

Form as store-page-draft.md section 10. Scope is the B-staged re-plan (#142; ops/plans/pywidget/plan.md chair note 2026-11-04, Ines T-2354; ops/v1_scope.json as_of 2026-11-04T22:03). "Open line" is from `grep "^- \[.\]" ops/board.md` at 10:10 PM ET; "done" means the row is done and no line is needed, with the path. Source read at HEAD 858c96cfe, no build run. Where HEAD and a row disagree, HEAD is written here and the row goes to Ines (T-2381, T-2396). Freeze is 2026-11-30. A bracket whose line misses is deleted whole, never softened. This replaces the 2026-11-03 table, which was read against the old scope.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Scope map (T-1762, Wrenna, 2026-11-04 22:10 ET): each claim and demo step…, scrolls sideways" style="--tw:1920px" markdown="1">

| Notes claim or demo step | v1_scope row | Row state | HEAD 858c96cfe | Open line that finishes it, or done path | At risk for 11-30 |
|---|---|---|---|---|---|
| Intro and RUNTIME: write and run Python; CPython and stdlib bundled | runtime | done | as row | done: ops/site-checks/alpha-rehearsal-2026-10-29/423fbf49/INDEX.md row A1 | no |
| Bundled packages: requests, jedi and others | pure-packages | done for the first eight; the nine more came with T-12843 | as row | first eight done: same INDEX.md row A9; the nine: `PackageSmokeTests` (`IncludedPackagesTests.swift`) on an iPhone | no |
| Bundled packages: numpy, Pillow (T-12842, T-14335) | native-packages | in the app, numpy since T-12843 and Pillow since T-14335; no iPhone has run them | none yet | `PackageSmokeTests` (`IncludedPackagesTests.swift`) on an iPhone | no |
| The old sentence "Compiled packages such as numpy are not in this version, and there is no package installer" (untrue of numpy since T-12843, the row above; no longer in the notes) | native-packages, install-from-file | cut to 1.2 (B-staged); cut to 1.1 (install-from-file is now in 1.0, 2026-12-10, T-8098: the sentence says users add pure-Python packages from Files) | none staged | done: compiled packages are stated as refused and pure-Python files as user-added (2026-12-10, T-8098: the old cell read "stated as absent, which is true"; install from file is shipped, T-4192, T-6422); no date for 1.2 goes in the notes | no |
| T-0043 Simulator run + G8: ctypes and the ObjC bridge removed; Swift-only reach | bundle-strip | in progress | denylist is a build rule; no Release archive checked (ruling R2) | T-0043 (strip, Simulator escape run), G8, and T-2320 (b) puts the sentence behind that bracket | **yes**: out of the notes until T-0043 and G8 pass |
| HOW CODE RUNS: types or pastes; examples open in the editor | editor, examples | done; done | as rows | done: App/PyWidgetApp.swift:584, :632 | no |
| T-0355 bracket: "opens from their own files" | projects | in progress (stale) | ProjectsView with Import Files and Import Project ships (App/Projects/ProjectsView.swift; More > Projects, App/PyWidgetApp.swift:1028) | T-2381 (Ines marks the row); the bracket may stay on HEAD's evidence | no, on HEAD |
| T-0191 bracket: the only in-app gallery shows our own premades | gallery | not started (stale) | GalleryView reachable from More > Gallery (App/PyWidgetApp.swift:1055), slice 1 eab3728af | T-2267, T-2268 (T-0191's rest), T-2372 (all-free <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>); row state to Ines, T-2396 | **yes**: bracket goes if T-0191 misses |
| T-0191 bracket: "Each premade's source opens in the app, the Pro ones once bought" | gallery, pro-placement | not started; not started (B-staged) | no Open source action found | T-0901 (open as editable copy, free); **"the Pro ones once bought" is wrong under 6a (no Pro premade in 1.0): flagged for removal**, T-2397 (a) | **yes** |
| Device features: clipboard, files, notifications, location, motion, Keychain | device-modules | done | as row | done: T-0353 abe146d0, T-0354 a779625e (P3 follow-ups only) | no |
| WIDGETS: Python describes a widget, the main app runs it, the extension draws | widget-engine | done | as row | done: INDEX.md rows A3, A4a, A4b | no |
| LANE-OFF bracket: the extension runs no code | widget-engine | done | lane code and the Python link sit in the Release extension (ruling R1) | T-2317 (lane out of the Release extension), then G8; T-2320 (a) | **yes** |
| Background refresh sentence | pro-placement | not started (B-staged) | no entitlement check on refresh; refresh itself blocked | T-0793 [b], T-2373 (Pro gates refresh, 6a), T-0795 [b] cut check 11-12; wording T-2397 (c) | **yes**: if T-0795 cuts refresh, the sentence goes (6b); Pro then has nothing these notes name, since every editor theme is free (#410 C) |
| Twelve premade widgets; GitHub status calls the public API | premades, gallery | in progress; not started | 12 files in widgets/premade | T-2268 (every premade through the Simulator), T-2372 (all free); "all free" wording T-2397 (b) | yes: "twelve" holds only if all 12 pass |
| SHORTCUTS: Run Script, Run Script with Input, Refresh Widgets | intents | done | App/Intents/RunScriptIntents.swift:207-215 | done: INDEX.md row A10 | no |
| T-0790 bracket: "or any script from the user's library" | intents | done (widget ids only) | picker lists widgets/<id> only | T-0790, T-0510 | yes: bracket goes |
| Locked premades in Shortcuts (not in the notes; reply row 40(a)) | pro-placement | not started (B-staged) | ShortcutRun.source never checks the lock (ruling R3) | T-2316 (check stays, locked set empty in 1.0) | no for the notes |
| IN-APP PURCHASE: one non-consumable; Restore at More > pywidget Pro | pro | done | Pro button label "pywidget Pro" (App/Store/pro-strings.json e.settings), shown only if sellsPro (App/PyWidgetApp.swift:1061) | done: INDEX.md rows A7a-c; product is gate G7 (human) | no |
| "[contents - G6]" | pro-placement, themes | not started (B-staged); not started | Settings has a themes flag; no theme picker found | G6 (Investors: name); contents now background refresh only (T-2373): #410 C (2026-11-30) made every editor theme free, so T-0272's bracket is gone (T-4190); wording T-2397 (d) | yes: each item named only if its line lands |
| T-0657 bracket: "Settings > Pro shows it too" | settings | not started (stale) | SettingsView with Pro row and Restore purchase, More > Settings (App/PyWidgetApp.swift:1057); T-2225 3/3 green | T-0657 still open; row state to Ines, T-2396 | low: built at HEAD |
| PRIVACY: no account, no server, no analytics | privacy | in progress | as row | label and policy link: gate G11 (human); T-0047 [b] | no for the sentence |
| NO HIDDEN FEATURES: "no code paths for features not described" | bundle-strip | in progress | lane code in the Release extension (ruling R1) | T-2317, G8; T-2320 (a) puts it behind G8 with the fallback "Nothing is switched on at runtime or from a server." | **yes** |
| Demo 1, iPad: More > Open in New Window > tip_splitter.py > Run | examples, ipad | done; in progress | App/PyWidgetApp.swift:1045-1051, iPad only | done: examples row; iPad layout F4 is not this step | no |
| Demo 1, iPhone: [Examples entry] > tip_splitter.py > Run | examples | done (files) | **no iPhone entry**: Open in New Window needs supportsMultipleWindows; no examples list in Projects or Gallery | T-1759 (Maren, where it lives), T-0811 (Idris builds it), T-1757 | **yes, highest**: if T-0811 misses, the notes and page say iPad only |
| Demo 1 text: three questions with input() | examples, prompts | done; in progress | tip_splitter.py uses input() | done for input(); T-0447, T-0458 would change the text if the example moves to native prompts | no, unless T-0458 lands |
| Demo 2: type print("hello") in the editor, Run | editor, runtime | done | Run in the toolbar (App/PyWidgetApp.swift:1036) | done | no |
| Demo 3 (G9): pedometer.today(), Allow Motion | device-modules | done | as row | done; purpose strings gate G9 (human) | no |
| Demo 4 (G5): add Python widget, Edit Widget > Sunrise | widget-by-tap, premades | in progress (stale) | T-0512 ticked 2251c18e3; T-0684 landed, review pass ce660a229 | T-0757 (signed-device promise), T-2268 (Sunrise through the checks); row state to Ines, T-2396 | yes, until T-0757 shows it on a device |
| Demo 4 follow-on: open its source | gallery | not started | no Open source action found | T-0901, T-2268 | **yes**: T-0191 bracket |
| Demo 5: More > pywidget Pro, see and test the purchase | pro | done | as IN-APP PURCHASE row | done; G7 (human) | no |
| In 1.0 now, not in the notes: preview pane and Run as widget; internet examples; Shortcut recipes; small website | preview-pane, internet-draw, shortcut-recipes, website-premades | in 1.0 (B-staged); not started (x3) | not built | T-0192, T-0048; T-2375; T-2376; T-0050. A notes sentence or demo step for any of them is added only after its line is on main | no: the notes claim none |
| Moved out of 1.0: Builder, own AI keys, web projects, widget buttons, advanced libraries, Control Center, share extension | (versions 1.1, 1.2) | 1.1 or 1.2 | not in the build | none for 1.0 (T-2377, T-2378 hold them). The notes say compiled packages are refused, and install from file is in 1.0 (2026-12-10, T-8098; T-6422); **no demo step uses any of them**, so none is flagged (the T-0449 bracket is deleted, T-2320 (c)) | no |
| Not in the notes, by design: themes, traceback taps, completion, rating, a11y, tour | themes, traceback-taps, completion-lint, rating, a11y, tour | not started or in progress | not checked here | T-0272, T-0389, T-0656, T-0273, T-0025, T-0193 | no |

</div>


Read for the freeze: demo step 1 on iPhone (T-0811) is still the step most at risk; demo step 4 and its source follow-on hang on T-0757, T-2268 and T-0901. One bracket is flagged for removal now, not at the freeze: "the Pro ones once bought" (no Pro premade in 1.0; T-2397 (a)). The T-0449 Home Screen sentence is deleted (G13 fired, 1.1; T-2320 (c)). The ctypes, "no code paths" and LANE-OFF sentences wait on T-0043, T-2317 and G8. Demo steps 2, 3 and 5 depend on no open build line. This table changes no sentence between the markers; the count is unchanged.

2026-11-05 (T-2482 for T-2320, Wrenna): T-2320's wording re-applied on this version. The ctypes and Swift-only sentences sit behind [T-0043 Simulator run + G8] with no fallback (Ines ruling T-2310, R2); "no code paths" sits behind [G8: lane out of the Release extension] with the fallback "Nothing is switched on at runtime or from a server." (T-2309, R1); the T-0449 bracket is deleted, gate G13 fired 2026-11-03 11:59 PM and the feature is 1.1 (T-2311, R3; ops/plans/release-rulings-2026-11-04.md). The text between the markers changed, so I recounted: `tools/store_copy_check.py --notes`, every bracket in, 3940 characters, 3940 bytes, of 4,000.

2026-11-05 (T-2527, Wrenna): the gate row's stdlib_cut.py cites checked at HEAD 966f36dce and moved from :31 and :280 to :36 (DENY_EXACT) and :284-285 (the bundle denylist test in check()); the row now names T-2319's vendored-slice interp scan as also not enough. The ctypes bracket stays: no Release archive has been checked. Nothing between the markers changed: `tools/store_copy_check.py --notes`, 3940 characters, 3940 bytes, of 4,000.
{% endraw %}

</div>
