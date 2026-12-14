---
layout: "default"
title: "T-6859 handoff: Offer Edit with AI with your own key in Pro"
section: "documents"
description: "Card #442 (an Anthropic key for App Review and the seen check) is still OPEN with 0 comments (checked 08:3x ET), so the pasted-key edit cannot be tried; no code is left for this step. No Pernille agent was started."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6859-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-6859-handoff.md</code></span></div><h1>T-6859 handoff: Offer Edit with AI with your own key in Pro</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-09. Read this before starting another slice: the brief of 12-09 listed items that were already done.

## Done and on main (checked 12-09 against personal/b3 at 666a2571ce)

- The offer itself: key setting, model choice and the Edit with AI button in every build behind Pro; Pro tag and the
  Pro screen without Pro; key in the Keychain, this device only (b98268d61b, review fixes bd1fa0d525, c21bec0158).
- Docs page `documents/app/edit-with-ai.md` with its code-drawn diagram (`edit-with-ai.svg` from
  `edit_with_ai_svg.py`), 26ba49e89c. The 12-03 update of `documents/app/ai-edit.md` that a guard refused stays stopped (a refusal
  stops the item); edit-with-ai.md carries this step's docs and links to ai-edit.md for the session itself.
- Idris's two Lows (Keychain read on every redraw; empty Editor header after Remove): 2d96b5b2c1. The Editor group now
  always shows anyway, since Indent Width and Line Numbers joined it (T-7542).
- Idris's M1 (removing the last key can leave the Editor group): 211aebed05, the confirmed Remove action calls
  `onKeySaved` itself, `testRemovingTheLastKeyTellsSettingsFromTheAction`. Idris reviewed it PASS in
  [`pywidget/docs/reviews/t4186-534ec1e6-idris.md`](../pywidget/t4186-534ec1e6-idris.html).

## Left, and why no worker can close it

1. **The seen check's edit with a pasted key.** The card asks to see a Release build with Pro edit a file with a
   pasted key on the iPhone 17e Simulator. An edit needs a real Anthropic key; the fake answer (`AIEditFakeAnswer`) is
   compiled in Debug only, so a Release build can only call Anthropic. The company has no key it may use. Getting one
   costs money: Investors' "approve", decision card #442 (open, unanswered on 12-09). Do not paste or ask for a
   personal key; when #442 is answered, an Investor-provided key is pasted by a person, never committed or logged.
2. **The Release half without a real key** (Pro tag without Pro, Pro opens Edit with AI, a made-up key saved and
   removed): `AIEditSettingsUITests` runs it against a Release app through the EditorBench scheme (config Release):
   `tools/xc_run.sh T-4186 -- -scheme EditorBench -destination 'platform=iOS Simulator,name=iPhone 17e' test
   -only-testing:PyWidgetUITests/AIEditSettingsUITests`. Only the PyWidget scheme has a runner command, so this runs
   on the Mac mini only and exits 75 while any app runs in its Simulator. Result of the 12-09 attempt: see below.
3. **A key for App Review**: the same card #442.

## 12-09 attempt

- EditorBench run of AIEditSettingsUITests: not run. Two tries five minutes apart both exited 75 (the Mac mini's
  Simulator had an app running; this scheme can't go to the runner). Nothing ran, so there is no result. Next session:
  run the command in item 2 with the Bash tool's background option and retry while it exits 75; its screenshots
  (aiedit-*) are the Release half of the seen check.

## 12-09 second attempt (Pernille, T-4186 feature session)

- Not run again. Six tries of the item 2 command between about 7:40 AM and 8:20 AM ET, each a few minutes or more
  apart (two in the foreground, four with the Bash tool's background option), all exited 75: five with "the Mac mini
  is busy: 1 other xcodebuild test run(s) going here" (three different pids from other sessions), the last with "1
  Simulator(s) in use here (an app running in it)". Nothing ran, so there is still no result and no aiedit-*
  screenshots.
- The mini is shared, and nothing here can book it. The next try needs a window when no other session holds it, or
  a runner command for the EditorBench scheme (today only PyWidget has one, so this run can never go to the
  MacBook runner). That second option is a tools change for Odalys, not this step.


## 12-09 third attempt (Pernille, T-4186 feature session, about 9:05 AM to 9:43 AM ET)

- EditorBench run of AIEditSettingsUITests (item 2): four tries, all exit 75, so nothing ran and there are still no
  aiedit-* screenshots. Reasons given by xc.sh: CPU 0% idle (load 9.0), CPU 10% idle (load 10.2), then twice "1 other
  xcodebuild test run(s) going here (pid 42256)".
- Card #442 (an Anthropic key for App Review and the seen check): still open with no comments at 9:00 AM ET, so items 1
  and 3 stay with the Investors.
- The session's opening build-for-testing went to the MacBook runner as a whole-target run of 1c3ea69e
  (J-20261209-0924-land-chk-a5ab71-3-49a25d): 4562 run, 5 skipped, 1 test failing,
  `LaunchRunLogTests/testT4198AShortcutWhosePythonFailsThrowsWithNoPass` (expects only `pywidget.launch-run-log`,
  also gets `pywidget.run-log-prune`). It is in the run-log code, not this step's; noted so whoever owns T-4198 and
  the prune sees it.
- No code is left to write for this step. What closes it: one EditorBench run in a quiet window on the Mac mini (or
  a runner command for that scheme, a tools change for Odalys), then the pasted-key edit once #442 is answered.

## 12-10 attempt (Pernille, T-4186 feature session, about 7:00 PM ET)

- EditorBench run of AIEditSettingsUITests (item 2), one try with `--local`: exit 75, "the Mac mini's CPU is 1% idle
  (load 10.2)". Nothing ran; no aiedit-* screenshots. Card #442 still open with no comments (last update 12-03).
  No code left for this step; it still needs a quiet window on the mini, or a runner command for EditorBench (Odalys).

## 12-11 attempt (Pernille, T-4186 feature session, 12:10 PM ET)

- EditorBench run of AIEditSettingsUITests (item 2), one try: exit 75, "the Mac mini's CPU is 1% idle, under 40% (load 15.6 1-min, 14.3 5-min; 0 Simulator daemons)". Nothing ran; no aiedit-* screenshots.
- Card #442: still OPEN, 0 comments, last update 12-03 (checked 12:09 PM ET), so items 1 and 3 stay with the Investors.
- No code left for this step; it still needs a quiet mini or an EditorBench runner command (Odalys, T-5865).

## 12-11 second attempt (Pernille, T-4186 feature session, 5:21 PM ET onward)

- EditorBench run of AIEditSettingsUITests (item 2) with `--local`: first try 5:21 PM ET, exit 75, "the Mac mini's CPU
  is 0% idle, under 40% (load 11.0 1-min, 11.5 5-min; 0 Simulator daemons)".
- Try 2, 17:27: exit 75, CPU 39% idle (load 9.7 / 10.3).
- Try 3, 17:32: got past the gate and built, then exit 65 at 5:40 PM with no test run: "legal links:
  LegalLinks.privacyPolicy has no https URL; a Release build needs the in-app privacy policy link"
  (`ops/runs/xcodebuild-20261211-173300.log`, line 15285). **The command in item 2 is wrong:** a Release build that
  is not an archive needs the bench switch, as `scripts/editor_bench.sh` passes. The command that works is
  `tools/xc_run.sh T-4186 --local -- -scheme EditorBench -configuration Release -destination 'platform=iOS
  Simulator,name=iPhone 17e' PW_EDITOR_BENCH=YES test -only-testing:PyWidgetUITests/AIEditSettingsUITests`. With
  `PW_EDITOR_BENCH=YES` the check only warns, and the app is still a Release build without the Debug fake answer.
- Try 4 (corrected command), 17:41: exit 75, CPU 0% idle (load 91.5 / 64.6, 31 Simulator daemons). Retries of the
  corrected command ran five minutes apart, with no new start after 6:25 PM.
- Tries 5 to 12 (corrected command), 5:46 PM to 18:21: all exit 75, so nothing ran. Six were stopped by CPU load (0 to
  21% idle, 1-min load 9.2 to 19.8) and two (5:51 PM, 5:56 PM) by "1 other xcodebuild test run(s) going here (pid 97645)".
  There are no aiedit-* screenshots, and no Release test result yet.
- Still open: one run of the corrected command in a quiet window on the mini, or an EditorBench runner command
  (Odalys, T-5865). Item 2 above should use the corrected command. Card #442 was still OPEN with 0 comments at 6:26 PM ET.
- Card #442: still OPEN (label approval), 0 comments at 5:21 PM ET, so items 1 and 3 stay with the Investors.

## 12-12 attempt (Pernille, T-4186 feature session, 10:19 AM to 11:0x ET)

- Corrected EditorBench command (item 2) ran at last, `--local`: tries at 10:19 AM to 10:39 AM exited 75 (a whole-suite
  PyWidget run, pid 16613, held the mini until about 10:38 AM; then CPU 1% idle, load 17), the try at 10:43 AM got through.
  Result, exit 65 (`ops/runs/xcodebuild-20261212-104331.log`, Release build, EditorBench scheme, PW_EDITOR_BENCH=YES,
  iPhone 17e): 2 of 3 tests ran and passed, 1 failed.
  - PASS `testWithoutProTheRowIsTaggedAndOpensTheProScreen` (21.7 s): the Pro-tagged row opens the Pro screen.
  - PASS `testWithProTheRowOpensEditWithAI` (17.8 s): with Pro bought the tag is gone and the row opens Edit with AI
    (key field, model, project, Send; no Pro screen).
  - FAIL `testAKeySavedWithProCanBeRemovedWithoutPro` (31.9 s), AIEditSettingsUITests.swift:49, "Settings never drew
    its rows": the first test in a cold Simulator launched the app, tapped Settings at 15.6 s and `settings.theme`
    never appeared in 15 s, so the test stopped before it typed a key. That is the cold launch, not the Remove path;
    the other two tests, same `aiRow`, passed on the same build. The save-then-remove-without-Pro path is therefore
    NOT shown by this run; see the rerun below.
- Screenshots of the Release app (from the result bundle, kept in `ops/evidence/T-6859/`): `aiedit-settings-without-pro.png`
  (Edit with AI row with the lock and "Pro" tag, PyWidget Pro "Not purchased"), `aiedit-pro-screen-from-row.png`
  (Pro screen with "Edit with AI, using your own Anthropic key"), `aiedit-settings-with-pro.png` (Pro "Active", row
  without the tag), `aiedit-screen-with-pro.png` (Your key: "No key saved", Model Claude Sonnet 5.5, Project, the
  where-the-key-goes text). Nothing in them is a real key. - Card #442 (an Anthropic key for App Review and the seen check): still OPEN, 0 comments, last update 12-03 (checked
  10:19 AM ET). Items 1 and 3 stay with the Investors. No app code changed in this session; no code is left to write.
- Rerun of the failed test alone, 11:00 AM ET (two exit-75 tries before it, CPU 38% idle against the 40% gate), same
  command with `-only-testing:PyWidgetUITests/AIEditSettingsUITests/testAKeySavedWithProCanBeRemovedWithoutPro`:
  exit 0, `** TEST SUCCEEDED **`, 1 executed, 0 failures, 45.8 s (`ops/runs/xcodebuild-20261212-110035.log`). It saved
  a made-up key with Pro, dropped the purchase while the app ran, relaunched: the row carried the Pro tag, "Remove
  Edit with AI key" was there, and it removed the key after the confirmation. Screenshot
  `ops/evidence/T-6859/aiedit-settings-remove-without-pro.png` (Pro "Not purchased", row tagged Pro, Remove row below).
- Together: all 3 AIEditSettingsUITests pass in a Release EditorBench build (two in one run, the third alone after its
  cold-launch miss); that is item 2 done. The first run's miss was the first launch in a cold Simulator, so a
  whole-suite run after a quiet mini can still hit it once. Still open and not ours: items 1 and 3 (a real key, card
  #442, an Investor); the step stays open until a pasted key is tried. This commit is a partial slice, no Plain:,
  Evidence: or ws: lines.

## 2026-12-14 (Idris, T-4186 session, 8:03-9:45 AM ET): no commit

Card #442 (an Anthropic key for App Review and the seen check) is still OPEN with 0 comments (checked 08:3x ET), so the
pasted-key edit cannot be tried; no code is left for this step. No Pernille agent was started.
{% endraw %}

</div>
