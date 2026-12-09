---
layout: "default"
title: "T-4673 hand-off: where the transit premade stands"
section: "documents"
description: "The four files came back unchanged from the private ref (main had not touched them since 2eedbc298a): nyc-subway.service.json (the recipe), test_service_recipes.py (test_nyc_subway_recipe), ServiceRecipeTests.swift\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4673-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-4673-handoff.md</code></span></div><h1>T-4673 hand-off: where the transit premade stands</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Board line T-4673 (Build the time-of-day transit premade), part of T-5795, shaped by T-6712's plan
(ops/plans/T-6712-timed-screens-outside-data.md s2.5, s2.7, s3).

## Done (this commit)

1. **tools/terms_guard.py closes the MTA.** Every *.mta.info host and rrgtfsfeeds.s3.amazonaws.com are closed hosts
   (CLOSED_HOSTS, MTA_MESSAGE): refused to every company tool. Open: each host's /robots.txt, and the licensing page
   only while its saved copy does not exist (CLOSED_ONCE, a new once-only mechanism). tests/terms_guard_test.py
   section 6 (PASS 90); robots_live, arxiv_pages, crawl_delay and robots_rules tests green. The relay's own feed
   route is not built and nothing opens it yet.
2. **The licensing page was read once** (#420 c7327279928), 2026-12-06 7:23 PM ET:
   research/inbound/mta/mta-licensing-program.html and .txt (cited lic:N), listed in research/inbound/mta/sources.md;
   the reading is in pywidget/docs/research/T-4673-mta-terms.md, "The licensing page". It cannot be read again.

## Done 12-07: the NYC subway service recipe (landed from refs/wip/T-4673-nyc-subway = 0cb6037543)

The four files came back unchanged from the private ref (main had not touched them since 2eedbc298a):
nyc-subway.service.json (the recipe), test_service_recipes.py (test_nyc_subway_recipe), ServiceRecipeTests.swift
(testTheAppBundlesTheNYCSubwayRecipe), documents/app/outside-data.md (the second-recipe paragraph). xcodegen
generate, then, 2026-12-07 ET:
- host_keep, both interpreters: 48 suites, 6430 tests, 0 failed.
- build-for-testing + ServiceRecipeTests on the MacBook runner, J-20261207-0730-land-chk-a5ab71-3-1552c2: 10 tests,
  0 failures; the new Swift test compiled and passed.
- the whole PyWidgetTests target, J-20261207-0735-land-chk-a5ab71-1-33f47a (973 s): 4318 executed, 5 skipped,
  0 failures; in it ServiceRecipeTests 10, PremadesTests 4, PremadeSnapshotTests 9, all passed.
refs/wip/T-4673-nyc-subway can be deleted once this commit is on main.

## Left, in order

1. ~~The recipe~~: done 12-07 (above).
2. The test relay on the Mac mini (#420 c7327123218): downloads the subway feed politely, decodes it, serves
   GET /arrivals as JSON (shape in T-6712 s2.5) to the Simulator and the mini's own Wi-Fi only; nothing opened to the
   internet. Its feed reads get their own narrow terms_guard route (the feed hosts, from the relay only).
3. Stop IDs for 125 St (downtown) and 34 St-Herald Sq (uptown) taken from the MTA's static stop list, never from
   memory. Note: rrgtfsfeeds is now closed to every tool, so that read needs the relay's route or a <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>.
4. pywidget/widgets/premade/day_phases.py on feed.get and ui.Screens; host test that <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>.scan_source is empty.
5. catalog.json row; pywidget/docs/design/premade-inputs.md phases and inputs.
6. Seen proof on the iPhone 17e Simulator: four views at their times, B and D times from the relay in both transit
   phases. Done-note names the lane, with P and T.

## 12-07 session (T-5795, from main 5bc25456fd): no build commit; what stops items 2 to 6

Checked before building, 2026-12-07 ET. Nothing fetched; tools/terms_guard.py unchanged (every MTA host still closed).
- **T-6729** (feed.get) is on main (pywidget/ios/App/Runtime/pywidget/feed.py, merged 0afc3c97a0); its line stays
  open only for its Simulator proof and diagram, so it does not hold the code. **T-6730** is no longer an open line.
  **T-6731** (ui.Screens) is done.
- **Item 2, the relay, needs the closed hosts.** #420 c7327123218 says the feed hosts open to the relay only, but no
  route is built, and this session's dispatch counts opening it as needing a ruling, so I did not write one and then
  fetch through it. Also: the real-time feed's address is not in any saved page. The developers page links
  "Real-time feeds" to https://api.mta.info/ (mta-developers.html line 512), which no tool has read and the guard
  closes; I will not take a feed address from memory. The ruling should say: (a) the relay may read the subway
  real-time feed host(s) at a polite rate, (b) whether one page of api.mta.info may be read once to take the feed
  address, saved under research/inbound/mta/. The decoder and the JSON server (shape T-6712 s2.5) need no fetch and
  could be built and host-tested on a made-up feed first; I left them for the session that opens the route, so the
  relay lands whole.
- **Item 3, stop IDs, needs the same ruling plus the static bucket.** The stop list is in
  https://rrgtfsfeeds.s3.amazonaws.com/gtfs_subway.zip (mta-developers.html line 450), a static schedule file, not the
  real-time feed c7327123218 names; the ruling should name it (one download, by the relay's route or by hand).
- **Item 4, day_phases.py, waits on item 3 and on T-4704.** Its default stops (125 St downtown, 34 St-Herald Sq
  uptown, plan T-4672 s4.1) are item 3's IDs, and its Settings section needs the time and stop field kinds of T-4704
  (Idris, P2, open). The Today and Night views (s4.2) need neither and could be built ahead, but a premade with no
  defaults and no Page fields would ship nothing a person can see, so I did not start it alone.
- Items 5 and 6 follow item 4.

## 12-07 afternoon session (T-5795): the wait is asked, the relay's core is built

- **The ruling is asked: #479** (urgent, opened 2026-12-07 by tools/urgent.py; card
  ops/requests/t4673-mta-feed-reads-card.md, kind security, reply approve or no, deadline 2026-12-14 6:00 PM ET). It
  asks for all three reads at once: one api.mta.info page for the feed address, the relay's feed reads (at most once
  every 30 s, only while a test runs), and one download of gtfs_subway.zip for the two stop ids. No newer ruling or
  Investor answer on these hosts was found in log/rulings.md or on #420 (closed 12-01) before it was opened. The board
  line is blocked on #479 (lane outbox; it reaches the board when this branch lands).
- **Built: pywidget/relay/subway_relay.py** (item 2 without its network source). A pure-Python GTFS Realtime decoder
  (field numbers checked against Google's gtfs-realtime.proto, read once and saved in research/inbound/gtfs-realtime/
  with sources.md), the GET /arrivals JSON answer in T-6712 s2.5's shape, a held copy read at most every 30 s and served
  up to 10 minutes after a failed read (then 503), listening only on loopback or a private address, refusing other
  clients, and TLS by --cert/--key because feed.get asks only https://. Its one source today is a feed file on disk.
  Tests: pywidget/tests/relay/test_subway_relay.py, made-up feed and stop ids (T01S), 22 tests on both interpreters,
  the TLS one with an openssl-made certificate; one asserts the answer fits nyc-subway.service.json's outputs and
  limit, one that the relay's source names no MTA host.
- **Next, after #479 says approve:** read the api.mta.info page (saved under research/inbound/mta/), add a narrow
  terms_guard route for the feed host from the relay only, add a network source to the relay beside FileSource
  (the same Relay holding and 30 s floor), and read gtfs_subway.zip once for the two stop ids. Then the Simulator
  needs to trust the relay's certificate (`xcrun simctl keychain <device> add-root-cert`, untested) before feed.get
  can reach it. If #479 says no: day_phases.py is built against the relay on a made-up feed, labelled as made up,
  and the line stays open.
- **day_phases.py** still waits on T-4704 (time and stop Settings fields) and on the stop ids; not started.

## 12-08 session (T-5795, lane-a3): review lows and stop ids committed; Day phases built, <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> untested on Xcode

#479 was answered A (an Investor c7495780694, 2026-12-07 3:52 PM ET, log/rulings.md). **In this commit** (host-tested):
- **Idris's four review lows on the relay** (13592d3fa7): a feed time before 1970 or past year 9999 is left out at
  decode (`_time`, `TIME_MAX`), so `iso()` never raises and one bad row no longer drops every reply; stop and route ids
  are matched with `fullmatch` (a trailing newline is refused); the TLS handshake moved out of `accept()` into the
  request's own thread with a 10 s limit (`_Server.get_request`, `Handler.setup`; idle connections close after 30 s),
  so a client that connects and stays silent no longer holds the relay; a test of the 403 for an outside client.
  The three behaviour tests fail on the old code (checked in a scratch copy). Relay suite 24 tests, both interpreters.
- **Stop ids from the MTA's list.** tools/terms_guard.py opens `https://rrgtfsfeeds.s3.amazonaws.com/gtfs_subway.zip`
  only while its copy does not exist (CLOSED_ONCE, as the licensing page); tests/terms_guard_test.py 103/0. Downloaded
  once through terms_guard.fetch, 2026-12-08 2:20 AM ET, HTTP 200, 5,606,305 bytes: research/inbound/mta/gtfs_subway.zip,
  row in sources.md. From its stops.txt and stop_times.txt: **125 St downtown is A15S** (stop A15 "125 St"; B trips
  to Brighton Beach and D trips to Coney Island-Stillwell Av call at A15S, direction 1) and **34 St-Herald Sq uptown
  is D17N** (stop D17 "34 St-Herald Sq"; B to Bedford Park Blvd and 145 St, D to Norwood-205 St, direction 0). The
  other 125 St stops (116, 225, 621) carry the 1, 2/3 and 4/5/6, and R17 (34 St-Herald Sq) the N/Q/R/W.
  The ruling's other two reads (one api.mta.info page for the feed's address, the relay's feed reads) are not opened.

**Built but not committed: Day phases** (`refs/wip/T-4673-day-phases` = afc842b668, the whole slice on top of this
session's base; the same diff as a patch in the scratch folder T-4673-pernille). day_phases.py on `ui.Screens` and
`feed.get` with `only` and `lead=600`; its Page (server, four `time` starts, B/D toggles, weekdays only, today's
three); registered as free (pro-flags.json, catalog.json and its tree, the Python and Swift lists and counts 19 -> 20,
widgetkit_check.sh's lane names; test_lane counts `feed` as answered in the extension); test_premade_day_phases.py
(24); premade-inputs.md s3.13, s2.8, s4.2; CATALOG.md. host_keep on that tree: both interpreters, 50 suites, 6,714
tests, 0 failed. **Not committed because no Xcode run came back:** the build-for-testing with its 6 touched Swift test
classes was queued as J-20261208-0315-land-chk-a5ab71-1-199904 (tree d94ad4d7) and had 2 jobs ahead of it at the
hand-in (3:55 AM ET); every earlier ask, 2:38 AM to 3:13 AM, was exit 75. The next session restores the ref
(`git checkout refs/wip/T-4673-day-phases -- <its 28 paths>`), regenerates the project, asks the same xc_run
build-for-testing (an unchanged tree reads that job's result), then the unit target, and commits.

Left, in order:
1. ~~Land the parked Day phases slice~~: done 12-08 morning (below).
2. The relay's network source: read the one api.mta.info page (saved under research/inbound/mta/) for the subway
   feed's address, add the relay's narrow terms_guard route (B/D feed only, at most every 30 s, only while a test
   runs), and a source beside FileSource.
3. The Simulator: trust the relay's certificate (`xcrun simctl keychain <device> add-root-cert`, untested), set the
   Page's server to the relay, and see the four views at 7:00 AM, 1:00 PM, 6:00 PM and 11:00 PM with real B and D
   times in both transit phases (the Done-when). A UI test that seeds the file, as PremadePageUITests does for Site
   status.
4. Night's sunrise (plan s4.2) is not drawn; T-4704's `stop` field and the Page's Save refusals for equal or
   out-of-order starts; a `choice` row for each phase's view. Maren: the look (no frames yet) and the DRAFT words; the
   credit is on Medium and Large only, not Small. The Screens timeline at 7:00 AM is 41 entries and 254 KB, near
   the 256 KiB <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> (the Screens drop the farthest ticks past it).

## 12-08 morning session (T-4477 step 1, from main 8b1c311dea): Day phases landed

The parked slice came over as afc842b668's own changes (cherry-pick -n), not a diff against main. The relay, terms_guard
and gtfs_subway.zip parts were already on main through 1e9e2f8176 and came over unchanged; sources.md now points at
premade-inputs.md s3.13 for the stop-id reading. Idris's 12-08 low is fixed: test_subway_relay.py's two 9999 tests use the
literal 253402300799 (LAST_SECOND), not sr.TIME_MAX, so on code without the limit they fail on iso(), not on a missing
name. Checks, 2026-12-08 ET:
- host_keep, both interpreters: 50 suites, 6,718 tests, 0 failed (relay 24 each).
- build-for-testing, J-20261208-0924-land-chk-a5ab71-2-064f45: narrowed to the 6 touched classes, 188 executed, 0 failed.
  The narrowing left out BridgeTests (FirstOpenPassTests.swift extends it with the free <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>, now with day_phases), so:
- the whole PyWidgetTests target (XC_WHOLE_TARGET=1), J-20261208-0932-land-chk-a5ab71-2-350f28 (1,068 s): 4,473
  executed, 5 skipped, 0 failures; the free-shelf, no-Pro guard and bundled-premades-in-the-app tests passed.
gtfs_subway.zip stays in research/inbound/mta/ (committed in 1e9e2f8176): ruling #479 asks for each read to be saved
there, it is the only source of the stop ids, and CLOSED_ONCE opens the URL again only if the copy is missing, so deleting
it would reopen the host. research/inbound already keeps saved files of a similar size (Investor screenshots of 5-6 MB). It is not bundled in the app.
Items 2 to 4 below are still open.

## Idris's review of the Day phases slice (2026-12-08, pass, no High)

For the next T-4673 session, before TestFlight:
- Medium, day_phases.py:333: the lag notice the MTA terms ask for (dft:14) shows on Large only; Small, Medium and
  Lock Screen show times without it.
- Low, day_phases.py:435-437: with weekdays only on, Night's VoiceOver label on a Friday says "from 6:00 AM" while the
  face says "No trains set for Saturday" (reproduced).
- Low, day_phases.py:19: the docstring says "the Page's footer says why"; there is no footer.
- Low, day_phases.py:165: a typed ".../arrivals" server becomes "/arrivals/arrivals".
- Low, test_premade_day_phases.py:207: the refused-host test uses a fake; the real feed.refusal() is never called.

## 12-08 evening session (T-5795 step 1, lane-a2): Idris's review fixed, api.mta.info read, the relay's feed route built

Ruling #482 (an Investor c7524838979, 2026-12-08 12:16 PM ET) widened #479 A: any MTA page, file or feed the premade needs,
through the guard, saved under research/inbound/mta/; #479's relay limits stand. **In this commit:**
- **Idris's review of Day phases.** Medium: the lag notice (dft:14) now shows on every face with times: Large the
  recipe's whole NOTICE; Small and Medium "May not be real time" under the Updated line (Small drops its eyebrow for the
  room; Medium's credit is one line, scale 0.7); rectangular in its title ("125 St, may not be real time"); inline first
  ("May lag: B 7:04 AM, D 7:07 AM"); VoiceOver ends "May not be real time." The short words are DRAFT for Maren.
  Lows: Night's VoiceOver says the face's "No trains set for Saturday" (night_words, one source for both); the
  docstring no longer claims a Page footer; a typed ".../arrivals" (or with a trailing /) is not doubled; the
  refused-host test now asks the real feed.refusal() (in a child, the app's pywidget package on the path) about the
  address the premade builds from "api.mta.info" and draws its words. test_premade_day_phases 25 tests; the premade
  fixture tree day_phases.json regenerated (make_premade_trees.py --check was DIFFERS: its host test checks only the
  first 12 premades, not the showcase ones; not fixed here).
- **api.mta.info read once each** (terms_guard CLOSED_ONCE, 4:58 PM ET): the front page (a script shell) and its script
  static/js/main.bc5d42b5.js (2.7 MB), saved with rows in research/inbound/mta/sources.md. The B/D feed address is
  https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-bdfm (script byte 2,577,760); no key or account
  ("Accounts and API keys are no longer required"). api-endpoint.mta.info/robots.txt answers 403 (no rules).
- **The relay's route, tools/terms_guard.py relay_feed()**: MTA_BD_FEED only (exact string; no other feed, query,
  case or redirect), only with PW_RELAY_TEST=T-NNNN set (the test run), at most once every 30 s across processes
  (flock ledger in the temp dir, RELAY_RATE_FILE), robots.txt followed, 8 MiB cap. fetch() and every other tool still
  get MTA_MESSAGE for it. tests/terms_guard_test.py section 7; 147/0.
- **The relay's network source, GuardSource** (pywidget/relay/subway_relay.py): `PW_RELAY_TEST=T-4673 python3
  pywidget/relay/subway_relay.py --mta-bd --minutes 30 --cert C --key K`; reads stop at the window's end and the server
  shuts down 10 minutes after; a refusal or failed read keeps the held copy (as a missing file). The address comes from
  terms_guard, so the relay names no MTA host. Relay suite 29 tests, both interpreters (fake guard; no feed read).

Checks, 2026-12-08 ET: host_keep both interpreters 50 suites, 6,766 tests, 0 failed (relay 29 each, day_phases 25);
tests/terms_guard_test.py 147/0, robots_live 58/0, crawl_delay 187/0, robots_rules 99/0, arxiv_pages 137/0. Xcode: the
build-for-testing ran the whole PyWidgetTests target (no test class matched a Python-only change),
J-20261208-1746-land-chk-a5ab71-2-35c6f7 (972 s): 4,522 executed, 5 skipped, 1 test red,
BridgeTests/testT3560EveryOtherShelfPremadeDraws, on **Dot** only ("dot entry 0 systemSmall: the app's first run differs
from the bundled render": a 10 by 10 first run against a 4 by 4 bundled tree). Not this diff (no Dot file touched):
other lanes' jobs J-20261208-1722-land-chk-a5ab71-2-179fe2 and J-20261208-1803-land-chk-a5ab71-3-3634cd fail the same
test on Dot. Day phases passes in the same loop. The narrowed PremadesTests/PremadeSnapshotTests re-ask got exit 75
(queue) and was not re-run: both classes ran green inside the whole-target job.

## Idris's review of the feed route, 0236226712 (2026-12-08, pass, no High)

Next to do, before anything else in the list below:
- Medium, fix before the first real feed read: tools/terms_guard.py:722 relay_feed leaves only a last-time/count ledger
  in the temp dir; ruling #479 asks that each read be saved with its address and date in research/inbound/mta/.
- Low, day_phases.py:331: the notice comes last in the one-line title, so a cut drops it (and the handoff's quoted
  title above leaves out the direction).
- Low: relay_feed lets a non-OSError http.client.HTTPException escape, and Relay.snapshot catches only OSError.
- Low: a clock stepped back frees the 30 s slot (the `0 <=` check).

**Left, in order:**
0. The four review items just above (the Medium first: no real feed read until each read is saved).
1. The seen proof (the Done-when): run the relay with --mta-bd on the Mac mini, a certificate the Simulator trusts
   (`xcrun simctl keychain <device> add-root-cert`, untested), the Page's server set to it, and see the four views on
   the iPhone 17e Simulator at 7:00 AM, 1:00 PM, 6:00 PM and 11:00 PM with real B and D times in both transit phases.
   The first real feed read is also the decoder's first real feed: check its answer against the made-up one. A long
   Simulator/UI run goes to the MacBook runner (`python3 tools/jobs.py create`); the relay must run where the
   Simulator can reach it, so a runner job needs the relay started in the same job.
2. Then the closing commit with Plain:, Evidence: and ws: lines (done-note names the lane, P and T).
3. Still open from before: Night's sunrise; T-4704's `stop` field and the Page's Save refusals for equal or
   out-of-order starts; a `choice` row for each phase's view; Maren's look and words (the new short notices too); the
   7:00 AM timeline near the 256 KiB cap; test_premade_trees_fixture checks only the 12 v1 trees.

## 12-08 night session (T-5795, lane-a): review items fixed, the four views seen with live train times

**Idris's review of 0236226712, all four items:** (Medium) tools/terms_guard.py `relay_save`: every relay read is saved,
its raw bytes and a row (local time, epoch, task, address, outcome, bytes, sha256, file) in
research/inbound/mta/relay-reads/reads.tsv; a failed read is a row with its error; a read that cannot be saved is not
handed on. (Low) an `http.client.HTTPException` comes back as an OSError. (Low) a clock stepped back takes the 30 s slot
from the new clock instead of freeing it. (Low) day_phases.py's rectangular title puts the notice first ("May lag: 125
St, downtown"). tests/terms_guard_test.py 155/0.

**Seen, iPhone 17e Simulator, 10:58 AM to 11:01 PM ET:** UITests/DayPhasesSeenTests.swift (an extension of
WidgetKitCheckTests; skips unless the relay answers on 127.0.0.1:8787). How it was run: `make_test_tls.sh` into the
scratch folder, `simctl boot` + `simctl keychain <udid> add-root-cert ca.pem`, then `PW_RELAY_TEST=T-4673 python3
pywidget/relay/subway_relay.py --mta-bd --minutes 45 --cert leaf.pem --key leaf.key` in the background, then
`tools/xc_run.sh T-4673 --here ... -only-testing:PyWidgetUITests/WidgetKitCheckTests/testZDayPhasesFourViewsWithLiveTrainTimes
test` (--here: the relay is on this Mac's loopback, the MacBook runner cannot reach it). Pass: Night at the default
starts; Morning, Day and Evening with their starts moved to now; live D times in both transit phases, matched against
the relay's own answer. Shots in pywidget/docs/design/day-phases-seen/. Six feed reads, all saved. The decoder's first
real feed decoded with no error (routes F, D, M, FS).
The shared iPhone 17e lists 20 pages of own widgets left by other tests before the premades, so setWidget's 16 swipes
never reached Day phases; the test's own chooser pages further (13 swipes). The Edit Widget sheet has no search field.

**Not committed: the seen test.** UITests/DayPhasesSeenTests.swift and its one-line setUp exemption in
WidgetKitCheckTests.swift are parked at refs/wip/T-4673-seen-test (restore with `git checkout refs/wip/T-4673-seen-test
-- pywidget/ios/UITests/DayPhasesSeenTests.swift pywidget/ios/UITests/WidgetKitCheckTests.swift`, then xcodegen). The
plan's UI check, the whole WidgetKitCheckTests class on the shared iPhone 17e (--here, ops/runs/xcodebuild-20261208-232017.log),
went red on testI, testM, testQ and testR (no row in a 20-page choice list; a Home Screen placement that failed). My diff
adds one name to setUp's list and one test; I could not show before the hand-in that those reds are the device's and
not mine, so the Swift is not committed. Next: run the class on main's tree on the same device to compare.

**Left:** a B time on the widget: the B does not run late at night (the 11:01 PM feed held no B trip), so the run must
be repeated in B service hours (weekday daytime), same commands. Then the closing commit with Plain:, Evidence:, ws:.
Still open from before: Night's sunrise, T-4704's `stop` field and Save refusals, a `choice` row per phase, Maren's
look and words (the "10 min, 37 sec" count may be too busy), the 7:00 AM timeline near the 256 KiB cap.

## 12-09 early session (T-5795 step 1, lane-a, 2:35 AM ET on): Idris's 12-08 night lows

**Idris's three lows on 5ad5811360:**
- research/inbound/mta/sources.md: every row is now in the one table at the top (four rows had sat after paragraphs,
  outside it, among them the relay-reads row at :44); each source's note is its own heading below. The stale "No feed has
  been read yet." is gone: the api.mta.info note now says the feed is read only by the relay, and the relay-reads note
  counts its reads from reads.tsv rather than a fixed number.
- .gitattributes: `*.pb binary` (tools/terms_guard.py relay_save keeps each read's ~75 KB of protobuf in
  research/inbound/mta/relay-reads/; no text diff or merge of them). tests/union_merge_test.sh 64/0.
- The 12-08 night whole-target record, plainly: ops/runs/xcodebuild-20261208-230225.log ends "Executed 4541 tests, with
  5 tests skipped and 4 failures (0 unexpected)". The 4 failures are two assertions each in two tests on their first
  try (-retry-tests-on-failure -test-iterations 2): BridgeTests/testT3364DistanceDrawsInTheGalleryAndAsAWidget and
  BridgeTests/testT3364ProgressDrawsInTheGalleryAndAsAWidget ("the gallery tile's preview did not come back good", "no
  tree"), log lines 28745-28790. Both passed on the second try. Neither is a Day phases file; neither was re-run alone.

**Checks, 2026-12-09 ET:** host_keep both interpreters 50 suites, 6,838 tests, 0 failed (about 2:45 AM, on the
sources.md and .gitattributes change; the 4:22 feed read, its reads.tsv row and this text came after it, and the
re-run was still waiting for a host slot at the commit, 5:10 AM, so it is not counted here). The whole PyWidgetTests target
(the session's build-for-testing, which land_xc ran as the whole target on the MacBook), J-20261209-0334-land-chk-a5ab71-3-00ba75
at c6f00feb with the seen test's two Swift files in the tree (UITests only): 4,554 executed, 5 skipped, 0 failing tests.
Its summary line again says "4 failures (0 unexpected)": the same two BridgeTests, testT3364Distance... and
testT3364Progress..., failed their first try ("the gallery tile's preview did not come back good", "no tree") and
passed their second. Two whole-target runs in a row, the same two first tries: a repeatable first-run flake in the
T-3364 gallery preview tests, not Day phases'; worth its own line for whoever owns T-3364. The plan's own
build-for-testing (XC_TASK T-4673) got exit 75: no queue place on the MacBook in 1,200 s, nothing ran.

**(b) The seen test: still parked, not brought in.** It needs the relay on this Mac, so `--here`. xc.sh would not take
--here: "the Mac mini is busy: 1 Simulator(s) in use here (an app running in it)" (tools/xc_route.py:1508): an
app.pywidget process in the shared iPhone 17e, running since 1:40 AM ET with no xcodebuild on this Mac. Not mine; I did not
stop it. xc.sh sent the run to the MacBook instead, where the relay cannot be reached and the test would only skip, so I
stopped that run before it reached the runner. refs/wip/T-4673-seen-test is unchanged. One feed read was made while the
relay was up for it (4:22 AM ET, 60,174 bytes, D only, no B), saved as #479 asks and committed with this
(relay-reads/20261209-042215-gtfs-bdfm.pb and its reads.tsv row). The relay was stopped at once after.

**(c) Live B times: not done.** B service had not started (4:22 AM feed: D trips only at 125 St downtown).

**Left, for the next session (weekday daytime, B in service, the Mac mini's Simulator free):**
1. Start the relay (`make_test_tls.sh` cert in the scratch folder is good until 2026-12-11 3:24 AM UTC; after that make a
   new one and `simctl keychain <udid> add-root-cert ca.pem`), then restore the seen test (`git checkout
   refs/wip/T-4673-seen-test -- pywidget/ios/UITests/DayPhasesSeenTests.swift pywidget/ios/UITests/WidgetKitCheckTests.swift`,
   then xcodegen) and run it with `--here`. It passes on "at least one B or D time"; for the line's "live B and D times",
   check the shots show a B time, or tighten the test to ask for both when the relay's answer holds both.
2. The plan's UI check, the whole WidgetKitCheckTests class with the seen test in it: if testI/M/Q/R are red again, run
   the class on main's tree on the same device to show whether the reds are the device's.
3. The closing commit with Plain:, Evidence:, ws:.

## 12-09 day session (T-5795 step 1, lane-a, 9:13 AM ET on): seen with live B and D times; the line's check is done

**Seen, iPhone 17e Simulator (FCC3968B), 9:16 to 9:21 AM ET, B in service:** the seen test, restored from
refs/wip/T-4673-seen-test and tightened: for each of B and D the relay's answer holds at that moment, at least one of that
line's clock times must be on the widget (a line the relay has no trip for, the B late at night, is not asked for; the run
prints which were). Pass, ops/runs/xcodebuild-20261209-091635.log, 1 executed, 0 failures. Morning (default starts, 125 St
downtown): relay B 9:26, 9:37 and D 9:23, 9:27, 9:34, 9:40; read off the widget B 9:26, 9:37 and D 9:23, 9:27, 9:34.
Evening (starts moved, 34 St-Herald Sq uptown): relay B 9:29, 9:37, 9:43 and D 9:22, 9:33, 9:36; all six read off the
widget. Day and Night (starts moved) read their words. Shots: pywidget/docs/design/day-phases-seen/ (the morning view is
now the default-starts one and the night view the moved one; last night's morning-starts-moved and night-default-starts
shots, D only, are replaced). Three feed reads (9:18:30 AM, 9:20:23 AM, 9:21:01 AM ET), each saved by relay_save with its
reads.tsv row; the relay was stopped at 9:22.
How it was run: the relay as before (`PW_RELAY_TEST=T-4673 ... --mta-bd --minutes 45`, the scratch cert), and xc_run.sh
--here with the destination by id (the test CA is in that Simulator's keychain, the relay on this Mac's loopback; by name,
xc.sh's gate sends a --here run to the MacBook, where it can only skip). A wait loop (scratch seen_wait2.sh) held the try
until the Mac mini's CPU was 45% idle; the first try at 9:15 got exit 75 (27% idle), nothing ran.

**The plan's UI check, the whole WidgetKitCheckTests class with the seen test in it,** same device, --here:
ops/runs/xcodebuild-20261209-093246.log, 52 executed, 29 skipped, 11 failing tests: E, F, I, M, Q, R, T, W (Dice, Refresh
button), Z (Checkers, TicTacToe); the seen test skipped (relay stopped). Every I/M/Q/R red is "no <name> row in the
widget's choices after ~44 s (11 cells drawn, 16 swipes)". **Main's tree on the same device** (my two Swift files set
aside, xcodegen, the four tests alone): ops/runs/xcodebuild-20261209-102520.log, 8 executed, 8 failures, the same words.
So the reds are the device's (the shared 17e's 20 pages of own widgets ahead of the premades; setWidget's 16 swipes), not
this change. Worth its own line: setWidget should page as far as chooseDayPhases does, or the shared 17e be cleared.

**Checks (feature_session plan T-5795 T-4673):** host_keep both interpreters, 50 suites, 6,838 tests, 0 failed. xcodegen.
build-for-testing (land_xc ran it as the whole PyWidgetTests target on the MacBook, J-20261209-0940-land-chk-a5ab71-1-1702a5):
4,562 executed, 6 skipped, 1 failing test, LaunchRunLogTests/testT4198AShortcutWhosePythonFailsThrowsWithNoPass (expects
only "pywidget.launch-run-log", gets "pywidget.run-log-prune" too). Not this change (UITests and docs only); the same test
is red in J-20261209-0725-land-b, J-20261209-0851-land-a and J-20261209-0924-land-chk-a5ab71-3, after T-7406's 6:47 AM
LaunchRunLog change on main. xc.sh's verdict for the check was exit 0. The plan's unit filters (PremadesTests,
PremadeSnapshotTests) ran inside that whole target.

**Left, not this line's check (follow-ups):** Night's sunrise; T-4704's `stop` field and Save refusals; a `choice` row
per phase; Maren's look and words: the Medium row cuts a line's third time ("9:23 AM, 9:27 AM, 9:34...") and the "5 min,
36 sec" count may be too busy; the 7:00 AM timeline near the 256 KiB cap; test_premade_trees_fixture checks only the 12
v1 trees; the T-3364 first-try flake and the T4198 red above for their owners.

**Idris's review of fa88618c75 (2026-12-09, PASS WITH NOTES, no High):** the test skips cleanly without the relay
(0.27 s in 093246.log); the setUp exemption names only this test; every wait has a limit; the three feed reads each
have a reads.tsv row with matching hashes; Plain:, Evidence: and ws: agree with the three logs; testI/M/Q/R are red on
main's tree too (102520.log, 8 of 8); T4198 is fixed on main by T-7857 (ebcdc540b2). Lows for the next session:
DayPhasesSeenTests.swift:154 matches a time anywhere on the widget, not on its B or D row (the "Updated" time or the
other line could satisfy it); :30 limit=6 counts both lines together, so six early D trains leave B unchecked
silently; :150 Night skips the failure-word check.
{% endraw %}

</div>
