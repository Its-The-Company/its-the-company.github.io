---
layout: "default"
title: "What held Edit with AI back: one long chat, read from end to end"
section: "documents"
description: "Idris, December 30, 2026, T-14789. From Evan&#x27;s note on #688 (12:03 AM ET): find every fault in how Edit with AI worked, and correct each at its root."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/edit-with-ai-launcher-chat.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 70 · Wed Dec 30</span><span><code>pywidget/docs/research/edit-with-ai-launcher-chat.md</code></span></div><h1>What held Edit with AI back: one long chat, read from end to end</h1><div class="byline"><span>By Idris, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, December 30, 2026, T-14789. From Evan's note on #688 (12:03 AM ET): find every fault in how Edit with AI worked, and correct each at its root.

**What was read.** The export of one chat, all 240 entries, numbered #1 to #240 below as in the export. I read every request, answer, report and tool result. I skimmed the long generated code files and the repeats of the same design file. The export shows personal things, so this page names no place, app, link or line from it. Roots are given as file and line in main at b88f345c18d; paths start at `pywidget/`. The chat ran on Build 26, and the page says where main already differs. Nothing was run for this page: no Xcode, no phone. A root marked "likely" is reasoned from the code and not proven.

## In short

- The chat took 52 minutes (11:04 AM to 11:56 PM ET), 11 requests, 36 calls to Claude and 177 tool uses. It ended with a widget that worked.
- **The largest loss was one hidden sentence.** Amper itself refused the train address, and the widget's own code caught that refusal and carried on. Claude could not see it. It made three wrong fixes in 15 minutes, until Evan typed the refusal in by hand.
- **Second: Claude did not know what Amper offers.** Neither its instructions nor its tools name the refused addresses, the train times being built, or the new launcher widget. The last 7 minutes went to that.
- **Third: Claude worked <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> on looks.** It never saw a picture of the widget, so three requests were partly about looks that were wrong, and it could not open the widget whose style it was to copy.
- **Claude changed the design one line at a time.** 34 one-line edits followed each other in one answer: about a dozen took off the same background, and about ten changed a line limit. That cost about a minute, less than it seems from the chat.
- `pathlib` should be supported, and T-14790 does it. It did not stop the trains.
- Two answers told Evan things about the trains that weren't true, and one gave a wrong cause for cut text. All three were guesses told as findings.

## The faults

The numbers are labels, not ranks. By time and requests lost, the order is 1 with 2, 13, 4, 8, 5, 3, and then the rest. "Small" means under 45 minutes for one worker.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The faults, scrolls sideways" data-n="1" style="--tw:1320px" markdown="1">

| # | What happened | What it cost | Root | What ends the whole class |
|---|---|---|---|---|
| 1 | A refused address was invisible (#92 to #213). The code caught the error and printed it, so the run counted as good. The report gives failed runs only. | 3 wrong fixes, 15 minutes, 3 requests | `ios/App/AIEdit/AIEditRunReport.swift:45` takes failed runs only; `ios/App/Runtime/_pywidget_runtime/replies.py:22` drops the web answers of a run that drew. The printed line was kept on the phone (`ios/Shared/RunLog/RunLogStore.swift:107`) and never shown. | The runtime records each refused or failed request, whatever the code catches. The report shows the newest run, good or bad, with its output and those requests. |
| 2 | Claude wrote an address Amper always refuses (#9 on), and every tool said it was saved. | The start of fault 1; about 45 minutes until trains showed | The refusal is asked only when the fetch happens (`ios/Shared/NetFetch.swift:163`, `:491`; `ios/App/Runtime/pywidget/feed.py:1378`). Nothing asks it of the text of a file. No instruction lists refused addresses. | Check addresses when a file is written, and answer with the refusal and what to use instead. |
| 3 | One-line edits of the design: 34 in a row at #128 to #161 (64 seconds), 9 or 10 at #37 to #46, about 12 at #178 to #189. | About 1 minute 45 seconds of waiting, near 2 seconds for each edit. The edits came many to a call, so they did not cost a call each. | `ios/App/AIEdit/AIEditTools.swift:351`: `edit_file` takes one passage. Each design edit is checked and saved, and the view made again (`ios/App/AIEdit/AIEditSession.swift:1595`). How much of the 2 seconds is writing and how much is saving isn't in the export. | `edit_file` takes a list of changes, all or none, saved once, and one change can go to many layers. |
| 4 | Claude never saw what it made. Looks were mended from Evan's words, one round each (#92, #115, #167). | 3 rounds about looks | `ios/App/AIEdit/AIEditPreview.swift`: the preview tool is held back until its sandbox is proven on a phone. | T-7274. It shows looks. It has no internet, so it would not have shown fault 1. |
| 5 | The final fix needed Evan to run a script twice by hand and send back what it printed (#227 to #239). | 2 rounds, about 3 minutes | No tool runs a script: the whole list is at `ios/App/AIEdit/AIEditTools.swift:330`. | T-14355, Claude runs a script after a yes. |
| 6 | Some sites' answers arrived packed and unreadable with a plain `requests.get` (#239). | Part of the last round; it can hit any widget | `ios/App/Runtime/_pywidget_runtime/systls.py:93` removes the header that says how the body is packed, and `:46` assumes iOS has unpacked it. iOS does not unpack zstd. Likely: Python 3.15 with urllib3 2.6 offers zstd by itself. The answer's first bytes are zstd's mark, so that part is proven. | The bridge offers only what iOS unpacks: gzip, deflate and br. Small. |
| 7 | "Internal error" after a tap at 11:52 PM, with no other word (#217). | A blind round; never explained | `ios/Shared/Bridge/RunResultSink.swift:500`. The row has no duration, so most likely the run left no end record at all. The cause of this one is not known. The two mends for a canceled wait (T-4239, T-5788) were already in Build 26. | Every "Internal error" row carries a reason: no end record, an unknown state, or the runner's own words. |
| 8 | Claude could not open the Gallery widget whose style it was asked to copy (#31, #55). It said so honestly. | A rebuild from a description, then a second whole rewrite | `ios/App/AIEdit/AIEditSession.swift:1291`: a project's chat gets no Gallery tools; the app-wide chat has them (`ios/App/AIEdit/AIEditAppChanges.swift:232`). | A project's chat can search the Gallery and read one design. |
| 9 | Connecting data was refused because the names were worked out in code (#70). | 20 seconds and one long call | In Build 26 the check (`ios/App/AIEdit/AIEditBind.swift:138`) needed names written out. | **Already on main** (T-14609, December 29); it reaches Evan with the next build. |
| 10 | The tool said list fields were "not connected" when they need no connection (#15, #35, #77, #126), and that a new sample was not used, without saying what to do (#35, #126). | False alarms, and old numbers in the Builder | `ios/App/AIEdit/AIEditBind.swift:97` counts the fields of a list's rows; `ios/App/AIEdit/AIEditSession.swift:1903`, `:1905`. | Count only what needs connecting, and let a new sample replace the old one. The words are mended beside this page. |
| 11 | Taking values off left them in the project (#47 to #53, #66): empty values, an old data file, old samples. | A cleanup round, and leftovers still there | `ios/App/Projects/ProjectBinding.swift:680` passes no source, so the function's own list stays; there is no tool that deletes a file. | Clean the source's list with the last value, and offer to delete what nothing uses. |
| 12 | The same `pathlib` error was read eight times (#94 to #230), never mended and never told to Evan. | A real fault left standing, and noise in every report | The report repeats old runs and doesn't say they are older than the last change (`ios/App/AIEdit/AIEditRunReport.swift:45`). Light runs refuse the import (`ios/App/Runtime/_pywidget_runtime/lane.py:375`), and the tool that saved the file (#22) said nothing, as in fault 2. | T-14790 supports `pathlib`. For every other refused import, the write tools say so at once (item 3). Fault 1's mend says how old a failure is. |
| 13 | Nobody told Claude that train times are being built into Amper (#191 to #240). It searched the web for Amper's own feature, tried a third-party service with a guessed call, and told Evan he would need his own server. | 4 rounds, about 7 minutes | No instruction names it (`ios/App/AIEdit/AIEditInstructions.swift:22`, `:136`), and the feature isn't open: T-11985, then T-12464. By #714 the times stay in our test area for now. | Land the two lines, then one sentence in the instructions. Until then the refusal says it is coming, if Maren wants that said. |
| 14 | A white page took many color edits (#178 to #189). The gray fade was iOS replacing the widget's background, and the dark panels were Claude's own backgrounds on each button. | 1 to 2 rounds | The rules explain the theme (`ios/App/AIEdit/AIEditBuilder.swift:335`), but the design had fixed colors on each layer. No rule says that iOS can replace a background. | Two sentences in the rules, and fault 3's many changes in one call. |
| 15 | Cut paragraphs were blamed on a one-line limit (#166). | Seven edits that could not help | There is no such limit by default (`python/pywidget_builder/catalog.py:246`: none means as many lines as fit). The real cause was likely the room each part got. | Seeing the picture (T-7274). |
| 16 | 11.7 million tokens read in 36 calls; 93 percent came from the cache. | Waiting and money | Each call sends the whole chat again, about 320,000 tokens on average here. The largest part was whole files: about 370,000 characters read with `read_file` and 170,000 written with `write_file`, against 42,000 from both report tools. `read_file` gives a whole file, or a large part of it (`ios/App/AIEdit/AIEditSession.swift:1490`). | `read_file` of one layer of a design, and an old reading of a file left out once a newer one is there. T-14495 shortens the instructions only. |

</div>


## Where the first list needs correcting

- **`pathlib` was one old failure, shown eight times.** It came from a light run at 11:31 PM, before all the fixes. The trains ran in the app, where `pathlib` works.
- **No one-line limit was there.** See fault 15.
- **The launcher answer at 11:28 PM was right for Build 26.** "Your launcher" is on main and not in that build (`documents/app/build-switches.md`). The same answer becomes wrong with the next build that has it, so the instructions must change with it.
- **Computed names in data are already mended on main.** See fault 9.

## What Evan was told that wasn't true

1. After the second fix: that the train feeds were answering in a form the widget couldn't read. They had never answered. Amper refused the request on the phone.
2. After the third: that an earlier version had received an answer from the train service, and that the newest request ran out of time. Neither happened.
3. That a one-line limit had cut the paragraphs.
4. At the end: that nothing in Amper offers train times and that he would need his own server. True of the build, but it left out that the company is building it, because Claude wasn't told.

Three answers were better. #114 called its cause likely and said that Amper had kept no error, #166 said that neither change had been seen running, and #213 said plainly that the last three fixes had been aimed at the wrong thing.

**Which instructions were broken, and which were missing**

- Broken: "say what you saw" (the `pathlib` failure was never mentioned), and "a few short sentences, no headings" (several long answers had both).
- Missing: say when a cause is a guess; what is refused; trains; the launcher; that iOS can replace a widget's background; make many changes in one call.
- Misleading: "call `read_run_report`, then fix what it shows". It shows old failures and hides the newest run, so following it led to the wrong fixes.

## Should `pathlib` be supported?

Yes. It is the ordinary way to name a file in Python, and our own instructions suggest it for a picture's path (`ios/App/AIEdit/AIEditInstructions.swift`), while another rule refuses it in light runs. It is refused only because it brings in `urllib`, which light runs leave out (`ios/App/Runtime/_pywidget_runtime/lane.py:375`, `:381`). Pernille has it in T-14790.

## The open lines, checked


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The open lines, checked, scrolls sideways" style="--tw:916px" markdown="1">

| Line | Does it cover its fault? | Where it should come |
|---|---|---|
| T-14346, shorter instructions | Not these faults. It holds the instructions file, so every new sentence waits for it. | First of the wording: finish and merge it |
| T-14355, run a script after a yes | Fault 5, once it works in a project's own chat too: the files it names are the app-wide chat's. It would also have shown fault 1 in one round. | Before T-7274 and T-14349. It is written as waiting on T-14349, and I see no need for that in the run itself. |
| T-7274, preview | Faults 4 and 15. Not the trains, since a preview has no internet. | After T-14355. Its phone check is the long part. |
| T-12697, ten real requests | It is the test of all this, not a mend. | After items 1 to 5 below, with this chat's request as the eleventh |
| T-14495, instructions on demand | A part of fault 16, the smaller part. | After items 1 to 5 |
| T-12464, train times (needs T-11985) | Yes, fault 13. | Up from P2, since #714 allows the feeds. T-11985 first. |
| T-14349, open screens and share | None of these faults. | As it is |
| T-14652, layer settings | None of these faults. | As it is |

</div>


## What changes, in order


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What changes, in order, scrolls sideways" data-n="1" style="--tw:971px" markdown="1">

| | Change | Ends | Size | Waits on |
|---|---|---|---|---|
| 1 | The run report shows the newest run even when it ended well, with what it printed, and says which failures are older than the last change | 1, 12 | Small, then the MacBook's tests | Nothing |
| 2 | The runtime keeps each refused or failed web request of a run that drew, and the report shows them | 1 | About two hours, MacBook | 1 |
| 3 | A refused address, or an import that light runs refuse, is said when the file is written, with what follows and what to do instead | 2, 12 | About an hour, MacBook | Nothing |
| 4 | `edit_file` takes many changes at once, and one change for many layers | 3, 14 | About two hours, MacBook | Nothing |
| 5 | The bridge offers only gzip, deflate and br | 6 | Small, host tests | Nothing |
| 6 | `pathlib` in light runs | 12 | In work | T-14790 |
| 7 | "Internal error" keeps and shows its reason | 7 | Small, then the MacBook's tests | Nothing |
| 8 | Claude runs a script after a yes, with the internet | 5, 1 | Large, MacBook | T-14355, freed from T-14349 |
| 9 | New sentences in the instructions: guesses are called guesses; an old failure is still told; refused addresses; the launcher; backgrounds; many changes in one call | 1, 3, 13, 14 | Small | T-14346 merged |
| 10 | Connecting data: no false "not connected", a new sample replaces the old, nothing left behind | 10, 11 | About an hour, MacBook | T-14776 for the sample |
| 11 | Repeat this chat's request from start to end on a phone, with nobody helping | The test of 1 to 10 | An hour and a phone | 1 to 5, T-12697 |
| 12 | Preview | 4, 15 | Large, a phone | T-7274 |
| 13 | A project's chat opens a Gallery design | 8 | About two hours, MacBook | Nothing |
| 14 | Train times | 13 | Large | T-11985, T-12464 |
| 15 | `read_file` of one layer; instructions on demand | 16 | An hour, then large | T-14495 for the second |

</div>


**Why the process let this through.** Edit with AI is tested by parts: each tool, each instruction, each screen. The line that tries real requests from start to end (T-12697) is still open, and its list of requests has none for a service that Amper refuses. Item 11 is that test. It passes when the widget works, no cause is told that a report doesn't show, and Evan is asked for nothing that Amper already knows.
{% endraw %}

</div>
