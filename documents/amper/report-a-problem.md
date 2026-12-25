---
layout: "default"
title: "A report made inside the test app (T-12975)"
section: "documents"
description: "an Investor, #503, 12:48 AM ET 12-25 (c8057560210)"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/report-a-problem.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/report-a-problem.md</code></span></div><h1>A report made inside the test app (T-12975)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-25; code read at 041720aa3e. A plan: nothing is built or run on an iPhone.

> Another thing to investigate: to aid with debugging, does it make sense for the test app to directly integrate with this development system? For example, it would be helpful if there was a way to send feedback directly from the app into this chat, including all important information (copies of widgets, data about clicks, debugging logs, etc). Should this be built as a command directly into Edit with AI?

an Investor, #503, 12:48 AM ET 12-25 (c8057560210)

## Recommendation

1. **Yes, build it, as its own button in test copies: Make a Test Report.** Edit with AI gets a shortcut to it, not the command. That chat may be the broken thing, and each message goes to Anthropic on his own key.
2. **First version: the app makes the files and the person attaches them in Chat.** Two files: a text report and a picture. No sign-in, and nothing to build on our side: Chat takes both kinds, five files of 10 MB (`tools/site/assets/attach.js:13,37`), and Evan attached three pictures that way on 12-24.
3. **One-tap sending later, if Evan wants it, to a separate private place for reports.** Never with a GitHub token that reaches the company's own repository.

Point 3 changes the first answer he got, which liked connecting GitHub in the app. PyWidget runs other people's Python inside its own process, and `ctypes` there is outside our file check (`documents/app/run-file-check.md:49`). A token that can save files in this repository could also change the app's code, since our free plan has no branch protection. A token for issues alone carries no files and could still write "approve" in his name.

  

## The roads compared


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The roads compared, scrolls sideways" style="--tw:1372px" markdown="1">

| Road | Each report | Once, by a person | Worst leak | To build |
|---|---|---|---|---|
| **Files, attached in Chat (first)** | Share, Save to Files, Attach, Send | Nothing | What he shared; it stays in the repository's history | Small: tasks 1, 2 |
| **One tap to a separate reports repository (later)** | Send, Face ID | An Investor makes the repository and a token for it alone; renew when it expires | The reports, not the code, not his voice | Medium: tasks 4, 5 |
| GitHub token for this repository | Send | A token, or a GitHub App and sign-in | The code, and his name on a message | Medium |
| TestFlight's own feedback | Screenshot, comment | An App Store Connect key made by an Investor, or he downloads each one | The key reaches more than feedback | Small, reader only |
| CloudKit | Send | A way for us to read it; not checked | Reports, beside shared data | Large |

</div>


GitHub's comments call takes text only ([GitHub](https://docs.github.com/en/rest/issues/comments)); files and pictures go through its contents call, as base64, with no size limit stated there ([GitHub](https://docs.github.com/en/rest/repos/contents)).

TestFlight holds a screenshot or a crash, a comment, and tester, app and device details ([Apple](https://developer.apple.com/help/app-store-connect/test-a-beta-version/view-tester-feedback)), but none of our logs or widget files. Keep it for hard crashes: its download has the system's crash report, kept 120 days. We can't read it today: App Store Connect stays with the Investors.

## What the app keeps today


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What the app keeps today, scrolls sideways" style="--tw:640px" markdown="1">

| Already kept | Where |
|---|---|
| Each widget's runs, 14 days; what the newest 100 printed, and errors | `Shared/RunLog/RunLogStore.swift`, `RunLogRetention.swift` |
| Taps on a widget's buttons, in internal TestFlight builds only | `Shared/ButtonRoutes.swift` |
| A mark left when Python crashed | `Shared/Bridge/CrashMarker.swift` |
| A project's files, as Export gathers them | `App/Projects/ProjectTransfer.swift:393` |
| A widget drawn as a picture | `App/Pictures/TreePictures.swift` |
| The chat as text, keys blanked | `App/AIEdit/AIEditChatView.swift` (`AIEditChatExport`) |
| Version, model and placed widgets, collected for sharing | `App/Settings/MeasurementExport.swift` (another build condition: copy its way, don't call it) |

</div>


**Missing:** screens and taps inside the app, and the app's system log. `OSLogStore` on iOS offers the current process ([Apple](https://developer.apple.com/documentation/oslog/oslogstore/scope/currentprocessidentifier)). So we expect neither the widget's log nor lines from before a relaunch; to test. The run and tap files above cover the widget's side.

## What goes in


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What goes in, scrolls sideways" style="--tw:640px" markdown="1">

| Part | Starts |
|---|---|
| The person's words; app version, iPhone model, iOS | In |
| The widget's picture, with a thumbnail on the sheet | On; off if its code asks for calendar, reminders, location, health or photos |
| Its Python files, `pywidget.json`, its Builder designs (`blocks/*.blocks.json`) and its Setup values (`premade.json`, a placed copy's `parameter.json`), which can hold a place or other words he typed | On |
| Its newest 50 runs, their errors, and taps | On |
| What it printed and fetched | Off |
| Its saved values (`state.json`) | Off |
| This chat, without its tool results | Shown only from Edit with AI, on |
| Photos and data files in the project; saved test runs; shared data; other projects | Never; a file is listed by name and size |
| Saved keys | Never read; an error can still quote one |

</div>


All text goes through `AIEditSecrets.blank`, code included. It can miss one, and an error or a chat line can quote what was fetched or a saved key, so the sheet says to read it first. Copy Conversation includes tool results (`AIEditChatView.swift:834`), so the report leaves them out while What it printed and fetched is off.

**Nothing in the file is an instruction**, and its first lines say so: a web reply could hold "approve". What he types in Chat is his message, as now.

## Where it opens

- **Settings, Developer mode**, first row, far from Reset. It asks which widget; None is for a problem in the app itself.
- **A widget's Activity**, above Clear. This also serves the Home Screen: a "Could not run" card already opens Activity (`Shared/StateCardView.swift:54`), so it needs no button.
- **Edit with AI, More**, under Copy Conversation.

The name isn't "Report a Problem", as he was told: Settings already has a row by that name in its code, for the public canvas (`set.canvas.report`). It is hidden until that has an address (`LegalLinks.canvasReports`).

## Step by step

1. The sheet opens, with the widget filled in when it came from one.
2. Read the Whole Report shows the same text Share will send.
3. Share makes the files and opens the share sheet: Save to Files, then Attach in Chat, with a screenshot if it helps.
4. The files are removed when the share sheet closes. Cancel keeps nothing. If a part can't be read, the report names it and the rest is still made.

**VoiceOver:** each switch reads its label and state; the thumbnail is "Picture of Next 24 hours". **Largest text:** rows wrap, the thumbnail drops under its label, the sheet scrolls. **Reduce Motion:** nothing of ours moves.

## The App Store copy

Every new file, hook and word sits under `#if PYWIDGET_TESTER_PRO` (Debug and internal TestFlight). The words stay in Swift, not in the strings files every build ships. `scripts/check_tester_pro.py` gets one phrase from each new file among its `NEEDLES`, each with the task that adds the file, so a store build holding any of them fails.

**Customers, after release:** a smaller one is worth having, by Mail or the share sheet, without taps or chat. Apple lets feedback go undeclared only if every condition holds, among them the person's name shown on the form and a choice each time ([Apple](https://developer.apple.com/app-store/app-privacy-details/)). The Investors would first look at the privacy answers again.

## Tasks

The three Builder requests and Edit Widget go first. Tasks 1 and 2 share no file with T-10080, T-12849, T-12340, T-12886, T-12887 or T-8092, so they can run beside them.

1. **Make the report files.** New `App/Report/TestReport.swift` (gathers, blanks, writes `.txt` and `.png`, 1 MB of text at most) and `Tests/TestReportTests.swift`. Waits on nothing.
2. **The sheet and its three doors.** New `App/Report/TestReportSheet.swift`, `UITests/TestReportUITests.swift`; `App/Settings/DeveloperMode.swift`, `App/WidgetActivityView.swift`, `App/AIEdit/AIEditChatView.swift`, `scripts/check_tester_pro.py`, `pywidget/tests/app_sources/test_tester_pro_flag.py`. It includes Read the Whole Report. Done when, on a real iPhone, both files are saved to Files and attached in Chat. Waits on 1. Queued work names these screens too, T-12888, T-12694 and T-12695 among it: one at a time.
3. **Screens and taps inside the app, and its system log.** New `App/Report/AppTrail.swift`, `Tests/AppTrailTests.swift`; one line each in `App/PyWidgetApp.swift`, `App/Projects/AppShell.swift`, `App/Builder/BuilderScreen.swift`, `App/Builder/BuilderStage.swift`; a row on the sheet. It keeps screen and button names, never typed words: 64 KB, seven days, on the iPhone, and only where we add a line. Waits on 2, T-8092 and T-10080, which hold those files.
4. **One-tap sending.** New `App/Report/ReportSender.swift` and tests (the token in the Keychain, Face ID at each send). Waits on 2, Evan's yes, and an Investor making the repository.
5. **Read reports that arrive.** `tools/inbox.py` and its test: a new report puts one line in the main thread, marked as information. Same wait as 4.
6. **The customers' version.** After release.

## Tests

- Task 1: a planted key, saved value, web reply, tool result and photo stay out by default; the line that marks data is there; an unreadable part is named; a Builder widget's design and Setup values are in; a saved key of no known shape, planted in an error, is looked for, and the sheet's words stay true; a finished report passes Chat's own key check, or the app says which line stops it.
- Task 2: each switch changes the file; Read the Whole Report shows the bytes Share sends; the files go after sharing; largest text; a Release build holds no needle.
- Task 3: the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> and the age limit; typed text never appears. On an iPhone: what the system log gives after a relaunch.
- Task 4: a refused or expired token keeps the report and says so; the token never appears in a report.

## Open

- **For Evan:** one-tap sending later (tasks 4 and 5), or is attaching enough?
- To test on an iPhone: saving two files together; whether Face ID holds against Python in the app.
{% endraw %}

</div>
