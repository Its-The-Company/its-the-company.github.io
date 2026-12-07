---
layout: "default"
title: "T-4184 handoff"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. Steps in this session: T-5930, T-0866, T-0510."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 44 · Fri Dec 4</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Feature: A person's own script becomes a Home Screen widget. Steps in this session: T-5930, T-0866, T-0510.

## T-5930 (P0): committed on personal/b2 as 3ad6e81937 (MERGE POINT: yes at minute 100)

testAddWidget failed on the MacBook runner since 11-27 (about half of all runs that included it). The runner's own
logs (tools/xc_route.py logs <job>) show why: on a fresh Simulator clone, SpringBoard asks "Allow widgets from
“PyWidget” to use your location?" (T-5850's location extension, NSWidgetWantsLocation) when the gallery draws the
location kind or a placed widget first asks. The alert is modal: nothing under it is in the tree, so the count after
the add read 0, and the retry could not find Add Widget. The test now answers that prompt (Allow) in every wait
(UITestLaunch.swift: answerWidgetLocationPrompt, waitAnsweringLocationPrompt). In J-20261204-0521 the prompt came at
t=14.7 s inside the test, was answered, and the widget counted 0 -> 1.

The same class's testConsoleStripsANSIRewritesProgressAndShowsTheCapNote had failed since 12-01 with "15 earlier
lines", not 14. Not a product fault: T-6077 added Run's header line ("Run: Untitled"). The kept text began at row 13
(J-20261204-0528, printed once for that check). The test now counts the lines before Run and the header.

WidgetKitCheckTests' token rows (testE/testI/testR, "no token row in the widget's choices", 12-03 daily) may share
the location prompt; not checked here. Its placeTreeWidgets can call the same helper.

## T-0866 (P1): partial slice committed on personal/b2 as 10d7c2f4ef (MERGE POINT: yes at minute 105)

The kept patch applied clean and is deleted. The console says a boundary's failed refresh (status.json `error` or
`timeout` written by this refresh) once per widget file until a refresh works; `st.main` outranks it. New string
`con.refresh.fail` (DRAFT <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>, in project-save.md's table) waits for Maren. Checks: host 6006/0; whole unit target
3615/0 (J-20261204-0629-land-chk-a5ab71-4-448f78); UI ProjectsUITests + AddWidgetTests 11/0, 1 skipped
(J-20261204-0757-land-chk-a5ab71-1-07cded). Pernille's two Lows on 3ad6e81937/8a28df8940 are folded into this commit.
Still open on the line: status.json's refusal for the clock, and the project rows st.fail / st.main.
Runner note: the in-work <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> (T-7194, 2 jobs per clone) kept the UI run waiting about 50 minutes (nine exit-75 asks).

## T-0510 (P2): not started (no commit; the session hit its merge point)

(a) is done on main: one constant, ShortcutRun.userScriptName (RunScriptIntents.swift), used by the save
(WidgetScriptSave.swift) and the intent. OutsideProjectRunPathsTests checks save-then-intent only for an imported
project made mine; no test covers a plain own project's save. A drafted test, testTheEditorsSaveIsTheFileTheRunIntentsRun
(save weather.py declaring "tide" beside a plain main.py, ScriptQuery lists it, ShortcutRun.source runs the saved bytes
from widgets/tide/main.py, an id change makes the old id noSuchScript), is in the T-4184 scratch folder as
t0510-test.swift: append it to WidgetScriptSaveTests, red by pointing source(for:in:) at another file name, then green. (b) ProvidesDialog and a phrase with the script in it need
updateAppShortcutParameters(); the spoken words need Maren. (c) error copy waits on Maren and Wrenna (C51).

## Pernille's review of 3ad6e81937 (12-04, PASS; both Lows folded into 10d7c2f4ef, record ops/reviews/29034c4638101aac311a90c3dbb61b69bdb66201e2de4898ae70b58f0fb7396b.md)

Two Lows, not needed to merge; fold them into the next commit that touches these files:
- pywidget/ios/UITests/UITestLaunch.swift:78: the alert match `label CONTAINS[c] 'use your location'` would also tap another app's location alert on SpringBoard; add `AND label CONTAINS 'PyWidget'`.
- pywidget/ios/UITests/AddWidgetTests.swift:33-34/49: an empty console counts as `before == 1`, so a missing ready line passes; assert the console shows "ready", and drop the comment's "launch notice adds one", which no log shows.

## Still open: Pernille's two Lows on 10d7c2f4ef (12-04 review)

Not needed to merge; fold them into the next commit that touches pywidget/ios/App/PyWidgetApp.swift:
- L1 pywidget/ios/App/PyWidgetApp.swift:940-942: a refresh failure that arrives while st.main stands is recorded as said, so it is never said once st.main clears. Record a failure only when it is said.
- L2 pywidget/ios/App/PyWidgetApp.swift:934: the 1 s slack on the status.json stamp can take another run's status as this refresh's. A few ms is enough.

## T-7003 (P1): partial slice committed 12-04 evening (Idris, second session)

The 17:0x scratch patch applied clean on 6e690c06d5 and is committed: (2) turned dice no longer cropped
(TapFlipbook.bleed), (3) Show: dice and coin / dice only / coin only, (4) a tap on the dice rolls, on the coin flips.
Checks: host 6090/0 (both interpreters); whole unit target 3664/0, 4 skipped (J-20261204-2001-land-chk-a5ab71-2-322e44);
UI ProjectsUITests + AddWidgetTests 11/0, 1 skipped (J-20261204-2022-land-chk-a5ab71-2-117bb1); new frame test red
with the old mask (J-20261204-2022-land-chk-a5ab71-5-428950, 96 failures in 1 test), ShowAndTap red 5 of 7 on the old dice.py.
Still open on T-7003: (1) the roll starting at the touch is NOT in code. The wait is the press's run (the app's
background start), not the 2 s. Two routes, both written in documents/app/animation-premade.md, both a decision
beyond this step: a live Toggle with the next result rolled ahead (Toggles take no tap yet, L5 V1), or the press run
in the widget extension (about 80 ms on iOS 26.0, but the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> flag is off in App Store builds, ADR-007). Also not
done: "seen" on the iPhone 17e Simulator's Home Screen (no screenshots taken; the Mac mini Simulator was busy).

## Pernille's review of 0a88f2956f (12-04, PASS; record ops/reviews/daa44f49ab762b6068a5cf5a6fad09f31c7454d2502ba237f9a782d8d0921040.md, bbbcafe31f)

Checked: host dice + settings suites 60/0; ShowAndTap red 5 of 7 on the old dice.py (PW_PREMADE_DIR copy); svg --check up to date;
tap_animation_desk_check.swift with the bleed, 14 frames over 0.6 s, --after-fade: every check holds (3b see-through: no earlier
frame shows). Masks at rest sit at 10,000 pt, so 1,000 pt of bleed covers nothing there; the 1/60 s sweep only lengthens by ~10%.
Two Lows, not needed to merge; fold them into the next commit that touches these files:
- L1 pywidget/widgets/premade/dice.py:403,412: Dice only and Coin only still read "Dice and coin, ..." to VoiceOver, though the
  docstring says a dice-only widget never names a coin (the test and premade-dice.md:140 lock it in). Say "Dice, ..." / "Coin, ..."
  or change the docstring; Maren's call on the words.
- L2 pywidget/ios/Shared/Animation/TapFlipbook.swift:87: each frame's mask is now 2,040 pt square (14 frames per die); render and
  memory of that in the widget host are not measured. Watch it in the device run; a bleed near the widest family would do.

## T-7003 (P1): third session, 12-04 late (personal/b)

Committed as ea9afb3c7c (MERGE POINT: yes). Checks: host 6138/0 (3.9 and 3.13); whole unit target 3702/0, 4 skipped
(J-20261204-2322-land-chk-a5ab71-2-4437e0); UI ProjectsUITests + AddWidgetTests 11/0, 1 skipped
(J-20261204-2337-land-chk-a5ab71-1-278ef5). Next: Pernille's review of this branch, then T-7349.

(1) Decided, not built: the Toggle route (live Toggle whose other face is the tumble to a result rolled at the last
press). Recorded in documents/app/animation-premade.md ("Decision: the Toggle route") and log/decisions.md ("Tap
animation starts at the touch"). The extension route was set aside: it still waits for perform() and does nothing on
iOS 27 or with ADR-007's flag off. The build is T-7349 (board, part of T-5795): first a Simulator film of whether a
Toggle's new face plays a flipbook at the touch; if not, the decision reopens.
(2) L1 done: VoiceOver says "Dice, ..." / "Coin, ..." for Dice only / Coin only (DRAFT for Maren), test red first
(test_voiceover_reads_only_what_is_shown). L2 (2,040 pt masks in the widget host) not measured: needs the device or
Simulator Home Screen run; still open, watch it in T-7349's Simulator run.
(3) "seen" on the iPhone 17e Simulator not done: the Mac mini's only iOS 27 Simulator has had an orphan app.pywidget
running since 1:53 PM (no xcodebuild over it), so xc.sh takes no local run, and the MacBook runner's 2-job cap was full.
T-7003 cannot finish until T-7349 lands and the seen check runs; its done-commit then carries Plain/Evidence/ws.

## Pernille's review of ea9afb3c7c (12-04, PASS; record ops/reviews/3f39d7d32364e0141d7cb315a28853830ca2a5c8f7b8bd983bec116035720a3b.md)

Host widgets suite 853/0 on each interpreter; test_voiceover_reads_only_what_is_shown red with the old label. One Low, not needed to merge; fold it into the next commit that touches the file:
- pywidget/tests/widgets/test_premade_dice.py:269: the unrolled case ("Dice, 2 dice not rolled yet") is not covered.

## T-7003 (P1): fourth session, 12-05 early (personal/b)

Committed as 4403088462 (partial; MERGE POINT: yes at minute 116). Host suites 6206/0 (3.9.6, 3.13.18); no Xcode run (no
build input changed; the probe was reverted).
(1) T-7349's Simulator check came out NO: the Toggle route is reopened, not built (animation-premade.md "Check: ...",
log/decisions.md). Probe (never committed): scratch T-4184-idris/t7349-probe/ (ProbeToggle-v17.swift,
ProbeToggleTests-v17.swift, probe-tracked.patch, timeline-J-20261205-0141.txt). Runner job J-20261205-0141-land-chk-a5ab71-1-0573b1,
iOS 27.2 Simulator (slot model iPhone 18 Pro): no flipbook frame after the first and no new state at the touch on any
of 6 taps. On taps 2, 3, 5, 6 the widget held one faded picture until the intent returned (3 s), then drew the new
state at once; even the entry-keyed 2 s colour change (B) did not play on that redraw. On taps 1 and 4 (the first tap
of each of the test's two runs) B and E never changed in 9 s; A and D turned grey at the touch,
then A went to the flipbook's first frame.
(Corrected after Pernille's review of the first cut, which failed the wording "all 6 taps drew the new state"; the fix
is folded into 4403088462.)
Not re-decided: the extension route (iOS 18 to 26, lane flag) or a shorter run (T-7136). T-7349 is not a step of
T-4184 (plan refuses it); its board line carries the Operator's note that the route is reopened (lane-b 12-05).
Pernille's Low (test_premade_dice.py:269, unrolled VoiceOver lines) is folded into 4403088462.
(3) "seen" on the iPhone 17e Simulator still not done. Watch for it: B above suggests a redraw after a press may not
play the dice flipbook on iOS 27.2's Simulator, the first tap of a run may not redraw at all (tap more than
once), and Pernille's L2 (2,040 pt masks) is still unmeasured.
How to get a widget kind under test on the runner (cost 16 runs to learn): Simulator runs go to the MacBook (T-5865),
so no local film; the runner's slot keeps the gallery's kinds from main's build (descriptor cache), so a probe kind
showed only after the test launched the app once and waited 15 s (with CURRENT_PROJECT_VERSION bumped and the
location extension left out, so the gallery had one page); search "PyWidget" opens on the location kind otherwise.
The runner keeps only attachments tied to a failure: record an XCTIssue carrying the screenshots. Pixel reads from
XCUIScreen screenshots every 0.17 s worked; check the placed widget is yours (run 1 read "Choose a widget" text as black).

## T-7003 (P1): fifth session, 12-05 morning (personal/b)

Committed as 620c5b1fbf (MERGE POINT: yes): the decision and the seen findings, docs only (animation-premade.md, log/decisions.md); partial, no
Plain/Evidence/ws. Host 6234/0. NOT committed: the UI test (scratch T-4184-idris/t7003-seen-test.patch, applies clean
on this branch; film and logs beside it).
(1) Decided (animation-premade.md "Decision: no route starts the roll at the touch on iOS 27", log/decisions.md): the
extension route needs nothing from the premade (dice.py already declares timeout=0.5; with ADR-007's flag on, iOS 18
to 26, the renderer draws the in-widget intent) and does nothing on iOS 27; a shorter run (T-7136 landed, T-7231
measures) is the one lever on iOS 27. **(1) as worded ("no pause" on the iPhone 17e Simulator) needs an Investor's
answer**: reword it to the measured wait, or split it to its own line. Nothing more to build for (1) in T-7003.
Seen: WidgetKitCheckTests.testWDiceTapRollsCoinTapFlipsAndEachShowDraws (the patch; also adds it to setUpWithError's
always-run list, and makes setWidget's list edge read one snapshot, since a scrolled-away cell failed J-20261205-0715).
Medium Dice and coin, two taps on a die and two on the coin, filmed; then Show "Dice only" / "Coin only". Passed alone
3 times on the runner (J-20261205-0722, -0729, -0741, iOS 27.2): (3) and (4) hold. No tap played the tumble or flip:
each picture changed once to the landed face (warm 1.6-2.0 s, cold 3.6 s after the tap call began). So (2)'s corners
and (1)'s start cannot be seen on this Simulator; a phone film can.
Why not committed: plan check 4 (WidgetKitCheckTests + ProjectsUITests + AddWidgetTests) red twice on runner clone 1
(J-20261205-0750-land-chk-a5ab71-1-33f66f: testE/F/I/J passed, then testM and every later one failed; J-20261205-0822-...-27567c: every
Home Screen test failed from testE): addTreeWidget's "no Python widget Small page", the gallery offering only the
location kind ("page 1 of 3"). In both jobs the first failure came before the new test ran; testM passed at
J-20261205-0254. Cause not found; tell Odalys (runner). Unit checks green: whole unit target 3745/0, 3 skipped
(J-20261205-0750-land-chk-a5ab71-2-35345f). Next: once the runner's gallery shows the Python widget again, apply the
patch, rerun check 4, commit.
Open for T-7003: the Investor's answer on (1) and on where "seen" is filmed (phone vs Simulator); a phone film of a
roll (corners whole) for the done-commit. Pernille's L2 (2,040 pt masks) still unmeasured: needs a play that shows.

## T-7003 (P1): sixth session, 12-05 late morning (personal/b)

No app commit: the seen test (scratch T-4184-idris/t7003-seen-test.patch, still applies clean) is NOT committed. Plan
check 4 went red a third time for the same reason, before the new test ran: J-20261205-1041-land-chk-a5ab71-1-58f311
(54 run, 10 failed): every Home Screen test from testE failed at addTreeWidget's "no Python widget Small page" (the
gallery shows "page 1 of 3", no Python widget page); the two testW failures are at addTreeWidget's "Add Widget" wait
after those. Checks 1-3 green: host 6234/0; build-for-testing ran the whole unit target on the runner,
J-20261205-1025-land-chk-a5ab71-3-12ec50, 3751/0, 3 skipped; check 3 read from that job. Told Odalys's side by an event
(lane outbox). Next: once a Home Screen test passes on the runner again, apply the patch, rerun check 4, commit.
(1) "no pause": asked in <span title="A GitHub issue asking the Investors for something that is blocking work.">Urgent Request</span> #465 (A reword / B split off, recommended / C keep, default C). an Investor
answered at 10:29 AM ET (c7440477678): "What has the wait been reduced to? If it's sufficiently short then I'd say
it's met, but a noticeable pause is still suboptimal and worth fixing". Another session replies there. The measured
wait, iPhone 17e-class iOS 27.2 Simulator on the MacBook runner, after T-7136 (landed 12-04), from the start of the
tap call to the first changed shot (shots every 0.2 s; XCUITest's tap() call itself takes 0.6 s, so the wait from the
touch is up to about 0.6 s less): J-20261205-0741-land-chk-a5ab71-1-34b039: cold (first tap of the run) 3.64 s, warm
1.61, 1.95, 1.58 s (scratch t7003-film-J-20261205-0741.txt); J-20261205-0722-land-chk-a5ab71-1-585f9d and
J-20261205-0729-land-chk-a5ab71-1-303f8e also passed in the same 1.6-2.0 s warm and 3.6 s cold range. The picture
changes once to the landed face; no tumble plays on the Simulator. T-7231 measures the tap time on its own line.

## T-7003 (P1): seventh session, 12-05 night (personal/b)

No commit for T-7003: plan check 4 not green. The <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> copy (refs/archive/parked/b3/20261205-194802-50586) held
5d2f039f55 (the seen test testWDiceTapRollsCoinTapFlipsAndEachShowDraws, partial, never landed) and, in T-4183's
handoff, Pernille's review fixes as a patch (M1, M2, L1, L2). Both applied clean here and are saved together, with two
more test-helper changes, as one patch: scratch T-7003-idris/T-7003-seen-test-and-T-7442.patch (applies clean at
fd5ad8ebaf's tree for these files; WidgetKitCheckTests.swift and the two docs pages only, no app code).
- Host 6262/0 (3.9.6, 3.13.18). build-for-testing ran the whole unit target: 3780/0, 4 skipped
  (J-20261205-2135-land-chk-a5ab71-1-226644), and 3780/0, 3 skipped with the gallery wait below
  (J-20261205-2223-land-chk-a5ab71-2-56365d).
- Check 4 red, J-20261205-2151-land-chk-a5ab71-1-209432 (55 run, 10 failed): every Home Screen test at addTreeWidget
  ("no Python widget Small page"; the failure's tree shows the search list with the PyWidget cell and the keyboard
  up: the detail sheet never opened, and "Add Widget" matched the Home Screen's own button). Fix in the patch
  (T-7442): wait for a gallery page itself, else close the keyboard and tap the result again (3 tries).
- With it, testE and testWDice alone (J-20261205-2239-land-chk-a5ab71-2-352676): both placed (the retry branch
  never fired, so the detail opened at once that run), then both failed in setWidget: "0 listed but none inside the
  list" after 9 swipes over a 5-page list of "Keep (<id>.widget)" rows. Suspect: review L2's whole-SpringBoard
  snapshot (rows()), its error swallowed by try?. The patch now snapshots the list itself and prints/counts snapshot
  errors in the failure message. NOT run: from 11:00 PM to 11:40 PM every ask was exit 75 (the clone's 2-job cap full).
- Next: apply the patch, build-for-testing, run testE + testWDice alone; if green, plan check 4, then commit as
  "T-7003 Idris: partial, ..." (no Plain/Evidence/ws: (1) and (2) still need a phone film). If setWidget still lists
  0, go back to the live query for the match (L2 reopened with Pernille).

## Session 12-06 early (Idris, personal/b2): T-0510, T-0866, T-7186 committed (MERGE POINT: yes)

- 4255e001f4 T-0510 (partial): the drafted save-then-intent test, red with source(for:in:) on another name
  (J-20261206-0534-land-chk-a5ab71-1-16be3a, line 1921). Open: (b) ProvidesDialog + phrase (Maren's words), (c) error copy (C51).
- 36e50dd28c T-0866 (partial): Pernille's L1 (a failure held back by st.main is said once it clears) and L2 (5 ms
  slack on the status.json stamp, not 1 s); red at lines 887 and 894 in the same job. Open: status.json's refusal
  for the clock, project rows st.fail / st.main, con.refresh.fail copy (C51).
- 8b53fae391 T-7186 (finishes it, Plain/Evidence/ws): row() scrolls to certifi; the large-text test runs on every
  UI run; documents/app/acknowledgements.md + code-drawn svg; shots in ops/evidence/T-4190. Note: the Mac mini run
  that made the shots (xcodebuild-20261206-062456) failed earlier at open()'s 5 Settings swipes at AX5 (line 20);
  the runner passed. Untested 20-swipe fix: scratch T-4184-idris/s1206/t7186-open-swipes-untested.patch.
- Checks: host 6342/0; whole unit target 3865/0, 4 skipped (J-20261206-0541-land-chk-a5ab71-1-368f4d); UI
  Acknowledgements + Projects + AddWidget 16/0, 1 skipped (J-20261206-0601-land-chk-a5ab71-1-48c302).
- Next: Pernille's review of the branch, then the merge (feature_session.py landed T-4184 --since <main before>).
- Runner note: the T-7194 cap (2 in-work jobs per clone) was full from 5:11 AM to 5:34 AM; scratch s1206/try_run.sh asks
  each time a slot frees (slot_free.sh watches origin/macbook-results).

## Session 12-06 afternoon (Idris, personal/b2 from main 99c0e2f59b): T-6891 slice committed (MERGE POINT: yes)

- 3f4940530e T-6891 (partial): Tic-tac-toe premade (tictactoe.py, free, Small and Medium), two people on one iPhone,
  each square a cell of one ui.Board running `play`; New game in Medium; game in the widget's state, no Page; imports
  nothing (widget lane). Registered in pro-flags, catalog, trees, first renders, lane lists, Swift/Python lists (16).
  Docs premade-inputs.md s3.10, CATALOG.md. All words DRAFT for Maren.
- Checks: host 6378/0 (3.9.6, 3.13.18); build J-20261206-1606-land-chk-a5ab71-3-082e39; whole unit target 4160/0, 5
  skipped (J-20261206-1803-land-chk-a5ab71-2-1882bd, incl. BridgeTests.testAWholeTicTacToeGame...); UI Projects +
  AddWidget 11/0, 1 skipped (J-20261206-1829-land-chk-a5ab71-2-5485b6). Note: a narrowed build-for-testing answered
  the plan's test-without-building with exit 0 though it ran only the 4 touched classes (BridgeTests not among
  them); XC_WHOLE_TARGET=1 was needed for a real run.
- Not done, no commit: T-0866 (left: status.json refusal draws the clock, a slice of about 2 hours: WidgetStatus key
  `send_refused_at` written by WidgetScriptSave's refused() under state.lock when the folder exists, cleared after a
  committed send, read beside SentStale.behind in Widget/PyWidget.swift:163; plus st.main/con.refresh.fail copy, C51,
  Maren). T-0510 (b) and (c) wait on Maren's words (C51). T-7003 waits on an Investor's (1) and a phone film; the
  seen-test patch (scratch T-7003-idris) needs a WidgetKitCheckTests UI run. T-7004 (chess) not started.
- Next on T-6891: checkers (a move as two taps), a computer opponent for tic-tac-toe within 2 s, and the seen check (a
  whole game on a Medium widget, iPhone 17e Simulator Home Screen). Runner: a slot took 30 to 90 min per ask.
- Memory updated with this session's thread (Idris MEMORY.md); the oldest open line (T-6745) moved to archive.md. Handoff and memory commit: 4079373cd8.

## Pernille's review of 3f4940530e (12-06, PASS; record 605cfc3c74)

Host widgets + bridge + pro_flags 1507/0 on 3.9.6 and 3.13.18. Two findings, not needed to merge; fold them into the next commit that touches these files:
- Medium pywidget/tests/widgets/test_premade_tictactoe.py:91: the line test loops over the module's own `LINES`, so a missing or wrong line passes (swapping (2,4,6) for (0,4,8), or dropping (1,4,7), stayed green). List the eight lines in the test itself.
- Low pywidget/widgets/premade/tictactoe.py:52-54: kept() accepts a board with a move after a win (`XXXOO.O..`); safe as drawn.

## Session 12-06 evening (Idris, personal/b): T-0866 refusal clock committed; T-0510 waits on Maren

- 761369ab68 T-0866 (partial): `send_refused_at` in status.json.
  A send refused past the owner, held-id and same-key checks marks each folder it would have changed that is there
  (the id's, and the old id's on an id change), under state.lock with a 0.1 s wait, never making a folder; every run
  outcome carries it; the next send that goes in clears it in the staged folder (swaps out with the old folder).
  The provider reads it through SentStale.clock beside SentStale.behind; catch-up does not. snapshot() and the
  step-failure helper leave status.json out (s4 item 1). PreviewQueueTests lists WidgetScriptSave among the
  status.json users and checks it never names the frame.
- Checks: red J-20261206-1934-land-chk-a5ab71-1-015b13 (the 5 new tests); host 6390/0 (3.9.6, 3.13.18); build +
  touched classes J-20261206-2035-land-chk-a5ab71-2-3301c0 368/0; UI Projects + AddWidget 11/0, 1 skipped
  (J-20261206-2048-land-chk-a5ab71-3-270b5a); whole unit target 4217/0, 5 skipped
  (J-20261206-2140-land-chk-a5ab71-3-58a028; the run before it, J-20261206-2113-land-chk-a5ab71-2-22808d, was red
  only in PreviewQueueTests' status.json users list, fixed in the same commit).
- feature_session.py check after it: MERGE POINT: no, one fault: e812c6bd4d (T-6891, the kept and reviewed
  tic-tac-toe slice) has no step's ID of this session in its subject. The brief says leave it as it is (it lands
  with T-5983), so the session stopped there; the Operator decides how it lands.
- 761369ab68's author email is idris@thecompany (a typed --author), not the usual (email withheld); the
  name is right. Not amended.
- Left on T-0866: st.main and con.refresh.fail copy (DRAFT, C51, Maren); the failed-refresh badge is T-3291. Not
  checked: a refused text taken back to exactly what was sent may send nothing, so the clock would stay until the
  next send that goes in (project-save.md s4 row 5 note). Not seen on the Simulator yet (a refused send's clock).
- T-0510: no commit. (a) is done (save path and traceback root, RuntimeConfig.app). (b) ProvidesDialog needs the
  spoken words for empty output and errors, and the phrase with the script in it is new copy; (c) is copy (C51).
  Both wait on Maren; updateAppShortcutParameters() only matters once a phrase takes the script.
- Note: `swift test` in pywidget/ios/Core does not build on this branch (LaneGuard.swift needs LaneEntry, which lives in
  ExtensionLane.swift, an `import os` file outside the package). Not this session's change; Core tests ran on the runner.
- Not touched: tictactoe.py and its test (Pernille's Medium and Low on 3f4940530e still open).

## Pernille's review of 761369ab68 (12-06, PASS; record dc6c532ed2)

Checked: e812c6bd4d has 3f4940530e's patch-id, so that review stands. Two mutations of WidgetScriptSave.swift (clearRefusal removed; marks.append(id) before the owner checks) went red in J-20261206-2219-land-chk-a5ab71-2-0391e7 (testARefusedSendDrawsTheClockUntilASendGoesIn, testTwoOwnProjectsCantBothSendOneWidgetIDAndAMissingProjectKeepsItsKey), then reverted. Two findings, not needed to merge; fold them into the next commit that touches these files:
- Medium pywidget/ios/App/PyWidgetApp.swift:889 (with widgetSave ~1121): the "not checked" case is real. After a refusal that left a mark (staging disk full, rename, mirror), text taken back to exactly what was last sent equals widgetText, so no boundary sends it, and sendProject retries only the refused text; the up-to-date widget keeps the clock until the next send that goes in. Clear the mark (or resend: isNew is false, so nothing is <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span>) when a boundary finds the text back at widgetText while widgetRefused holds other text; test refuse, take back, boundary.
- Low pywidget/ios/App/Projects/WidgetScriptSave.swift:661-662: no test marks the `taken` folder or an existing target on an id change; an id change refused and then reverted leaves the target's mark until something sends to that id.

## Session 12-07 early (Idris, personal/b from main edeb31d968): T-0866 take-back fix committed (MERGE POINT: yes)

- a8e34f6d18 T-0866 (partial): Pernille's Medium on 761369ab68 fixed. A boundary that finds the text back at
  widgetText while widgetRefused holds other text sends it once more (same text, nothing lifted), so the mark clears.
  Her Low: testARefusedIDChangeMarksTheFolderItTakesAndTheOneItReplaces marks both folders; the target's mark after
  the id is taken back stays until a send to that id goes in (pinned in the test; still open, needs the refused id
  kept beside widgetRefused if it is to be cleared). L1/L2 of 10d7c2f4ef were already in bbfa137160.
- Checks: red J-20261207-0510-land-chk-a5ab71-2-36b9da (both new tests, the Low's by removing the taken mark);
  host 6428/0; whole unit target 4301/0, 5 skipped (J-20261207-0556-land-chk-a5ab71-1-55676d, XC_WHOLE_TARGET=1
  build, which ran every class of the plan's unit line); UI Projects + AddWidget 11/0, 1 skipped
  (J-20261207-0635-land-chk-a5ab71-1-27f1e5).
- Left on T-0866: st.main and con.refresh.fail copy (C51, Maren); the refused send's clock not yet seen on the Simulator.
- T-0510: not reached (merge point at minute 113); (b) and (c) still wait on Maren's words (C51), nothing else is open.
- Runner: the cap (2 jobs per clone) gave a slot after 20 to 30 min of asks each time.
- Next: Pernille's review of the branch, then the merge (feature_session.py landed T-4184 --since edeb31d968).

## Pernille's review of a8e34f6d18 (12-07, PASS)

Checked: PyWidgetApp.swift:899-905 sends text taken back after a refusal once more (same text, same id) and that send
clears the clock; no send repeats. The green jobs ran a8e34f6d18's app code; the red job (fix and `taken` mark removed)
failed both new tests (:1080, :1808). Not checked: no mutation of her own; host not re-run (no Python in the diff).
Two Lows, not needed to merge; fold them into the next commit that touches these files:
- L1 pywidget/ios/App/PyWidgetApp.swift:899-900 reads only this window's `widgetRefused`: a refusal in window A and a
  take-back in window B leaves the clock.
- L2 pywidget/ios/Tests/WidgetScriptSaveTests.swift:1814 pins the target's leftover mark as expected; flip it when the
  reverted-id-change gap is fixed.

## Session 12-07 morning (Idris, personal/b): T-0510 (b) committed, (c) on Maren's line T-7647 (MERGE POINT: yes)

- 9a8c10bb65 T-0510 (finishes it, Plain/Evidence/ws): Run Script returns ProvidesDialog (ShortcutRun.spoken: first 3
  non-blank lines, 200 characters, "…" when cut; nothingPrinted when empty; errors still throw with ShortcutRunError's
  words). Two phrases name the script ("Run ${script} in/with ${applicationName}"). ScriptLibraryUpdates.changed()
  (App/Intents) calls updateAppShortcutParameters(), one detached call per burst, from ProjectStore create, rename,
  delete, renameFile, deleteFile, writeNew, a write that makes a .py; markOutside, makeMine; WidgetScriptSave's
  sent() when a folder is made or an id changes; and PyWidgetApp's .active (Files or script changes). Tests count
  calls through the @TaskLocal `tell`. All new words DRAFT (C51).
- (c) is T-7647 (Maren, P2, review of the intents' DRAFT copy incl. the new dialog and phrases; board_tick placed it
  part of T-4184). It does not hold this branch's merge.
- Checks: red J-20261207-0716-land-chk-a5ab71-1-35aa69 (6 new/changed tests); host 6428/0; whole unit target
  4323/0, 5 skipped (J-20261207-0727-land-chk-a5ab71-2-0591d9, XC_WHOLE_TARGET=1); UI Projects + AddWidget 11/0,
  1 skipped (J-20261207-0744-land-chk-a5ab71-2-52214c). One wasted job: J-20261207-0711-...-389d6e failed to build
  (a closure holding XCTAssertThrowsError(try ...) counts as throwing, so `told` needed `try`).
- Not done: Pernille's L1/L2 on a8e34f6d18 (cross-window take-back; flip the pinned target mark) are still open;
  PyWidgetApp.swift was touched only at the .active handler. Not seen: Siri speaking the dialog or the phrase on a
  device (needs Siri, not in the Simulator tests).
- Next: Pernille's review of the branch, then the merge (feature_session.py landed T-4184 --since <main before>).

## Pernille's review of 9a8c10bb65 (12-07, PASS; record a84d9cf1a3)

Checked: d9449912e9 is a8e34f6d18's patch unchanged. ScriptLibraryUpdates folds a burst into one detached
updateAppShortcutParameters() (off the main thread; a call during a run queues one more, correct). Idris's green jobs
(0727 4323/0, 0744 11/0) ran trees identical to HEAD under pywidget/. Mutants, J-20261207-0825-land-chk-a5ab71-3-10964f:
deleteFile's changed() removed, red (:45); WidgetScriptSave's call made unconditional, red (:62); the dialog given the
whole value, GREEN. Three Lows, not needed to merge:
- L1 ProjectCardActions.swift:101 (Duplicate) and ProjectHistory.swift:519/523 (Go Back) add or remove listed .py files
  and tell nothing; Siri learns them only at the next foreground, so ScriptLibraryUpdates.swift:7 "every change" and the
  Plain line overstate. Call changed() in both (or also on `.background`), with a counted test each.
- L2 AppIntentsTests.swift:100 checks only the result's type: RunScriptIntents.swift:407 could say anything and stay green.
- L3 for T-7647: a project script's title is "Tips/main.py", which nobody says aloud; the phrase needs a sayable name.

## Hand-in 12-07 (Operator, personal/b)

Branch handed in for the land with T-0866 (d9449912e9) and T-0510 (9a8c10bb65), review record a84d9cf1a3. T-0510 (c),
the intents' DRAFT copy, is Maren's T-7647 (L3 above goes with it). Open for the next session: Pernille's L1/L2 on
9a8c10bb65 and L1/L2 on a8e34f6d18; Siri's spoken result and the script phrase not yet heard on a device.
{% endraw %}

</div>
