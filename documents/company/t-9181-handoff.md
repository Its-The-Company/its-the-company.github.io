---
layout: "default"
title: "T-9181 handoff"
section: "documents"
description: "Show the message box when an AI chat resumes (an Investor #503 c7701575516)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9181-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 62 · Tue Dec 22</span><span><code>ops/plans/T-9181-handoff.md</code></span></div><h1>T-9181 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Show the message box when an AI chat resumes (an Investor #503 c7701575516).

Not ready to land. Pernille's review of 22 December says the change needs work first, the final code has no finished run,
and no app code was committed in this session.

## Where the work is

Next to this note, from the repository root:

- `git apply ops/plans/T-9181-final.patch`: the whole change, nine files, two of its tests' files included
  (`AIEditResumeUITests.swift` is new). It applies to a clean c6899c143e. The Operator checked at 07:06 AM ET that the
  result was the same, file for file, as the session's working files, which were then put back to main's.
- `git apply ops/plans/T-9181-script-part.patch`: the room rule for a script and a Page (`BuilderScriptPart.swift`
  only), which I took out. It applies on top of the first. Finding a wants it back.

Both are copies of the ones in `/Volumes/SANDISK SSD/company-scratch/T-9181-idris/` (there `script-part.patch`), which also
holds the logs and `commit-partial.txt`, a draft commit message: its device words are wrong (finding b), and two results
are blank. Take these patches and the script out of ops/plans when the change lands.

What T-9181-final.patch changes:

- `AIEditOverBuilder.swift`: the chat's head, box and about five lines of the conversation get their room first
  (`AIEditUnderDrawing`); the widget on Setup or in code is cut at its foot, the canvas's stage folds.
- `AIEditChatView.swift`: Done (T-11336) stands in the composer, under Send, not in a bar over the keyboard.
- `AIEditResumeUITests.swift`, three tests in `AIEditOverBuilderTests.swift`, `PW_SEED_TIDE_LARGE` in
  `ProjectSetup.swift`, the pages edit-with-ai.md (with its diagram and script) and ai-edit.md.

## Pernille's findings

Hers, from reading the change and a layout probe on the Mac. Not yet confirmed on iOS, except b, which I checked.

Before it lands:

- a. `Builder/BuilderScriptPart.swift:319`: Pages and Scripts keep the old layout. With a 17e on its side and no keys up,
  a Page's message box and Send hang half off the bottom, and Back, AI and Done are off the top; over a Script, only
  those three are off. script-part.patch, with `gives`, fixed it in her probe. Put it back, with sideways tests that are
  red without it. (I had taken it out because nothing failed without it: no test turned a Page or a Script sideways.)
- b. edit-with-ai.md:128, 141 and 211, `AIEditOverBuilder.swift:355`, the unit tests and the draft message say "iPhone
  17e". She is right that the runs were not on one: see "Runs". Correct the words, or run again on a real 17e Simulator
  (390 x 844), which has 30 points less height than what was tested.
- c. `AIEditChatView.swift:244`: at the largest text size with no key saved, Open Settings falls off a 17e.

Can follow:

- d. `AIEditChatView.swift:386`: typing with the iPhone on its side over the canvas probably hides the box, Send and now
  Done.
- e. `AIEditOverBuilder.swift:266`: a stage folded for room ignores taps.

## Runs, 22 December

Every command asked for `name=iPhone 17e`. All four finished jobs ran on the MacBook runner's own iPhone 18 Pro Simulator
instead (iOS 27.2, 402 x 874), going by the device id in each job's result.json and that id's model name in
xcresult-summary.json files. So the box is not shown to fit on a 17e anywhere yet, the script with the keys up included.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Runs, 22 December, scrolls sideways" style="--tw:944px" markdown="1">

| Job | Tree | Result |
| --- | --- | --- |
| J-20261222-0538-land-chk-a5ab71-3-3097ee | a2542516: no room rule, Done in its old bar | 4 of 5 failed, as expected; the script test passed, so it proves nothing about the rule |
| J-20261222-0514-land-chk-a5ab71-1-32ed97 | feee5ef2: the room rule, Done in its old bar | stopped at the 30-minute limit. Units: 5565 run, 5 skipped; the Distance and Progress gallery checks (T-7904, open) each failed on the first try and passed on the second. In the page's chat the box could not be tapped with the keys up: the red for the Done move. The script test failed in its own cleanup, since corrected |
| J-20261222-0546-land-chk-a5ab71-1-126ece | feee5ef2, the same tree again | stopped at the 30-minute limit. Units and the two UI failures the same as above. It got further: the canvas test and the iPhone-on-its-side test passed, both red without the room rule |
| J-20261222-0524-land-chk-a5ab71-3-118ab0 | a61d42c0: the same app code, the cleanup corrected | 8 passed, 0 failed: the script test, AIEditEntryUITests, BuilderPartsUITests |

</div>


The three runs with the room rule also had script-part.patch in. The final code has no finished run: its two asks never
got a place on the runner (the first pair ended with exit 75, the second pair I stopped at about 07:05 AM ET, before
either had a job). No run has passed the tallest widget on Setup or in code with the fix in; both are red without it.

## Left

1. Findings a, b and c, then d and e or a board line for them.
2. On the finished code, two separate jobs: all of AIEditResumeUITests with
   `AIEditChatUITests/testAReplyIsCopiedWholeOrInPart` (it taps Done), and the whole PyWidgetTests with
   `XC_WHOLE_TARGET=1`. Together they hit the runner's 30-minute limit.
3. A run on a real iPhone 17e Simulator. Naming it in `-destination` did not get one from the MacBook runner.
4. The Simulator pictures (t9181-*), into documents/app/edit-with-ai-seen and linked from edit-with-ai.md. None was
   taken: the Mac mini was at 0 to 16% idle each time I looked and its gate wants 40%, and the MacBook returns pictures
   only with ops/runner_options.json on.
5. Review again, then the finishing commit.
6. Not run: a Page above the chat, a smaller iPhone, typing with the iPhone on its side, the widgets host suite.
{% endraw %}

</div>
