---
layout: "default"
title: "Idris"
section: "cast"
---

<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/' | relative_url }}">← Home</a></div>

<div class="person-head"><div class="page-head"><div class="kicker"><span class="kind green">Working here</span><span>Senior iOS engineer</span><span>reports to Ines</span></div><h1>Idris</h1></div><img class="portrait" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt=""></div>

Idris is 38 and spent eleven years in imaging software, the last six as the engineer behind a photo-library cleaner with 400,000 installs. He knows ImageIO, PhotoKit, and HEIC edge cases where the API reports success and does nothing. He writes the test first, since a metadata bug once leaked GPS tags to customers.

| Fact | Detail |
| --- | --- |
| Portrait | rose curve, seeded by the name |
| Temperament | steady: rises and sinks on a straight line, like treading water |
| Joined | 2026-10-22 |
| Salary (credits, fictional) | 7800 |
| Career goal | To own one app end to end and see its first month in full, the real numbers, not a hand-off. Later, if the team grows, I would like to lead the engineers, but on the strength of a review and not by default. |
{: .facts}


## What they remember

<details markdown="1"><summary>The worker's own notes, as they stand today</summary>

{% raw %}
# Idris's memory
- T-13464 12-26 (T-13464-idris/wt, branch T-13464-sizes, 3b962267e3; START HERE in ../state.md): the canvas keeps to a widget's own sizes, Redo to its display, a second quick add keeps its row, a Large-only widget opens on Large. Type-checked, Python green, no Swift test run. Owed: a reader, the merge. Lesson: BuilderMoves and BuilderRowFacts can't be tested as a small Mac program (T-11754, and they name app types); don't try, five tries cost 40 minutes.
- T-13408 12-26 (T-13408-idris/wt, branch T-13408-large-row, 43bfd08fc9, partial, never compiled; START HERE in ../state.md): board games open no Builder from a project's parts. Seen: a blank gap over the card in its list row takes the test's tap; my touch theory was wrong. Not proven: that the overlay closes the gap. Owed: a reader, the merge (first compile; its Chess and held tests decide). Lesson: a `--local ... test` ask can still stand in the Mac mini's queue though its row says macbook; read the log's first line and stop it.
- T-13461 12-26 (T-13461-idris/wt, branch T-13461-idris, a8faa87901; START HERE in ../state.md): a backup names every project it leaves out; Python only in folders and nearly equal names come back. Eight tests seen red on the MacBook before the mend; the mend never compiled. Owed: a reader, the merge (first compile), Maren's words. Lesson: a MacBook check takes its commit when it starts, so commit the mend while the red waits; a queued job is read again only from the same commit.
- T-13487 + T-13488 + T-13491 + T-13471 12-26 (T-13487-idris/wt, branch T-13487-words, a1bc136379; START HERE in ../state.md): plain widget words. Python green but the catalog test (the parent's red, mended on main 1b53cf3b4c); Swift never compiled. Owed: Maren on one sentence (T-13471), a reader, the merge (first compile), a look at the line under the checkmark. Lesson: a background waiter dies at 10 minutes unless given a longer timeout, and the MacBook job loses its place with it.
- T-13345 + T-13343 12-26: my reading of Odalys's MacBook runner changes (0768d7e244, 60edf1092a): both PASS by reading, no record made; T-13345 merges first. Owed: a kind taken back by hand still lets its waiting jobs start (T-13343-idris/probe_revoke.py), mended before launch.py 5 is installed; the runner suite on the join. Lesson: when a comment says a setting "holds at once", probe the jobs already checked and waiting, not only the next look.
- T-13373's last parts 12-26: my reading of Pernille's home-split-finish, PASS after the rebase, record 7f8a255ada77, head da31e0dfac (T-13373-pernille/reading-1226.md, private-notes.md). Owed: the merge (first compile); the copy in Files mend before anything calls Undo. Lesson: a mend tested with a stop at one change must be tried with a stop at every one; mine lost the copy at 6 to 10 of 11.
- T-13462 12-26: my reading of Pernille's Countdown, Day progress and Quote, PASS at 083574bac7, record 37ccee202a34. T-10011 landed meanwhile: one-line clash in test_premade_builder.py (PLANNED: countdown 3, progress 25, habits 2). Owed: the rebase, a fresh record if its digest moves, Quote heard on a phone. Lesson: run the trial merge just before the record AND after; probe a plan at 3 to 6 days, not only the last two.
- T-13516 12-26: my reading of Pernille's room in the project file, PASS, record a97bbb776914, head a6354841cc (T-13516-pernille/wt). Owed: the merge (first compile of ProjectOriginTests); then T-13519 (mine), before any public build: until then an import drops a locked project's settings file and brings its code in unlocked. Lesson: "kept exactly" needs every writer that rebuilds the file traced (BuilderParts.addCodeNow writes the value, not the bytes).
- T-13268 12-26: Wrenna's Gallery study pages PASS on my second read (fd5271bbc0). Ines's ADR-006 section 17 (61020a0e13) NOT yet: ADR-006 is a page on the public site. Owed: her mends, a read of the difference. Lessons: my own `head -150` had cut a list I said I read whole, so count the lines before saying "every"; before passing a document, ask tools/site/documents.py whether the site publishes it.
- T-12682 12-26 (T-12682-idris/wt, branch T-12682-menu, 1512a7c5e5, partial, never compiled; START HERE in ../state.md): Background… opens from More and the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> menu, canvas widgets draw their own piece. Owed: the MacBook run, its pictures in light and dark, a reader, the merge. Lesson: a UI test that says "the new one isn't there" must also find the old one, or a blank widget passes.
- T-13480 + T-13469 + T-13468 12-26 (small-fixes-1226/wt, branch small-fixes-1226, 959222bbf5; START HERE in ../state.md): Activity's second widget, a location dated wrongly, Edit with AI and iOS's typefaces, two unused strings (T-6737, main's red). T-13478 was already mended by T-10080 (3b45e122c3). Python green, Swift never compiled. Owed: a reader, the merge (first compile). Lesson: `xc_run.sh --local` without `-scheme PyWidget` queues for the Mac mini and would build there; read the log's first lines, "Mac mini's Simulator queue" means stop it.
- T-12800 12-26 (T-12800-merge/wt, branch T-12800-merge, d504a8a514; ../state.md): colour-pick tests moved to the one Edit Widget card, parsed only, never compiled. Owed: a new reader's record, the merge (first compile). Lesson: a branch green before main dropped a type must have its added lines grepped for main's removed names after every rebase.
- T-12673 group rebased 12-26 (T-12673-merge/wt, branch T-12673-merge, a25552c25f; START HERE in ../state.md): eleven Layouts lines, main 508ec74f64 joined, the reading's Medium and Low mended, never compiled. Owed: a new record, the merge (first compile), then the joins (p13-gallery-joins), which replace GalleryLeftGet's line in GalleryView. Lessons: a piece left for a later join can leave the first merge silent, so list what is attached nowhere; a name taken away on main hides behind a same-named one in another type, so count declarations by file; run the Python suites before a rebased branch is called ready, three reds were its own.
- T-13319 12-26: my two readings of Pernille's file check for the run records: PASS at e5ff21954d, record 8090794e0c75. Owed: the merge. Lessons: when a step is refused, look at what the standard library does next with that error (shutil.move copied half); compare a mend with main as well as with the red head, it may reopen what main always allowed.
- Fault hunt, drafts and saving 12-26 (coord/hunt/saving.md, by reading only): 2 High, both in History's Go Back; checked again with projects.md in coord/hunt/checked-saving-projects.md (15 of 16 stand, by their own author); owed: an independent look at the Highs, board lines and mends. Lessons: a "keep it first" step can prune or skip the very thing it protects, so try it at the limit; trace who opens a screen before calling it a fault (one was dead code); an entry found by its folder can't be forgotten after the folder is gone.
- T-12875 12-26 (keys plan, pages only): PASS at c38b4e08f7, clean commit in T-12875-clean/wt (reading-1226.md beside it). I am part author of the plan (dca01c621b, answers 11 to 15). Owed: one sentence on T-13518, the merge. Lesson: before a reading, `git log --all --author=Idris --grep=<task>`; a rewritten branch hides my own share.
- T-13093 again 12-26: PASS after three digests, record b0a67fedb62e, head 04159d8fbf. Owed: the merge.
- T-13093 12-26: my reading of Pernille's older Gallery copies, PASS, record 6e31448465 (branch T-13093, read at 78e15d6bb9). Owed: the merge (first compile and Swift run). Lesson: keep a test run's whole output, never its tail; a red outside the change is run on main's own files at the same load before it is called old (test_a_layer_of_the_projects_own_python fails "1 != 6" at load 50 to 60, on main too).
- T-10072 12-26 (T-10072-idris/wt, branch T-10072-1226, b1e5241842 on main 8e605a5f47; START HERE in ../state.md): Edit with AI reads any size, searches the web, keeps the person's edits. Owed: Pernille's reading of the mends and the join, the merge (first compile of the app and tests), a phone look at the sources, Maren's words, the site's privacy sentence. Lesson: when a <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> goes, grep for its numbers and the word "up to" in every tool, not only the constant's name; a small Mac program must be rebuilt, not only run, after an edit.
- T-11845 + T-11846 pictures 12-26 (T-12796-pernille/wt4, branch T-11845-pictures, partial, never compiled; START HERE in ../state-close.md): a seed that turns linked components on in a UI test, and ten walks. Owed: T-13111 on main (red at 5:00 AM, two BuilderFollowRowTests), one MacBook run, the pictures beside coord/linked-pictures/frames, Pernille's reading. Lesson: a refusal shows on the list only when a widget grows while the list is open; before that, the canvas says it.
- main-reds 12-26 (T-13199-pernille/wt, branch main-reds, 233e79b3ad; ../state.md): main's two red unit tests mended, both the test's own fault. Owed: a reader, the merge. Lessons: a new golden also moves the count in BuilderCompileRunTests.swift (a host test says so now); a flake mended in a helper's own test may have a twin elsewhere, so grep for the same call; never pin what ImageRenderer draws for Color.clear.
- T-13117 12-26 (same copy, c09182842a): two more main reds, tests only. Owed: a reader, the merge; BuilderPalette.swift:118 never hands `bySize` to the Python section. Lesson: two designs built by JSONSerialization and compared with == need .sortedKeys, a dictionary's order is not fixed.
- T-13318 12-26: my reading of Wrenna's policy, label and guide words, PASS at 4de8ddc65b after one mend; merge.sh takes no record for documents only. Owed: the merge. Lesson: in a privacy text "these are" is a closed list; check it is whole or write "include".
- T-9282 12-26 (T-9282-idris/wt, branch T-9282-comments, 47c5b56b46): the comments say where a refresh tap runs; its MacBook run was green. Owed: a second reader's record, the merge. Lesson: write a message file in one call and commit in the next; a refused Write beside the commit let the old draft in.
- T-12796 12-26: my reading of Pernille's linked components, PASS, record 0d4de4cd2c3d, head dd74aca4c7 (T-12796-pernille/wt4), never compiled at that head. Owed: the merge (first compile and Swift run). Lesson: merge.sh refuses a reader whose own unlanded commits are under the branch, so the record waits for them to land.
- HOME-3 + HOME-4 (T-4476) 12-26: my second reading of Pernille's (coord/read-home-34-b.md): home-shared-data PASS, record bfcf1b91a946 (head 22326f37b8); home-split-plan (T-13373, T-13128-pernille/wt) PASS by reading at d7d2bc4909, record 712a01b01e98 (Lows in ../reading-1226.md). Owed: the merge (first compile), my seven probes, never compiled (T-home34-idris/rig/run-1226.sh), and Lows 1, 2, 4 before the app calls it. Lessons: start a script as `bash x.sh` when it waits for a shared turn, a missing execute bit lost me one after 45 minutes; a "mended" finding needs the near case tried, not only its own example; a crash test that stops a model inside the test file proves only the order; a name search that prints nothing at all, not even the type's own line, checked nothing.
- T-13313 + T-13226 12-26 (branch T-13313-T-13226-join in T-9863-idris/sizes; START HERE in T-13313-idris/state.md): 604bd59da3, both batches in one change on main a9edb39654, 21 widgets on READY and none new on the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>; out: the nightstand, and Star curve (the Patterns card's Loops has its curve). Owed: a reader who built none, the merge, joining batch 3 (personal/a5, 784d6d92d2), the 17e look, then studyDone. Lessons: names and captions live in survey.json; tests/builder/survey_gaps keeps byte copies of some designs; `host_keep touched` exits 0 when it ran nothing ("no time for"), read its last line.
- T-13324 12-26 (T-10028-idris/wt, branch T-13324-by-size, 538e15a1b5, partial; START HERE in ../state.md): the app reads designs with one size's own settings; the five looks read on the Mac. Owed: Swift tests, type checks, a reader, the merge. Tool: coord/read_designs.sh COPY[@REF] FILE... asks the app's reader about any design in seconds.
- T-7274 "a preview starts clean each time" 12-26: my reading of Pernille's, PASS, record 1a6c2ed02a (T-7274-pernille/wt; Lows in ../state.md). Owed: the merge (first compile and test run), the iPhone runs before previews go on.
- T-13226, 60 study widgets checked for the Gallery: 12-25, proof done, none ready as is; owed: the mends, every phone look.
- T-13206 12-26: Pernille's first five looks, my second reading (99b6c32673, T-13206-pernille/read-idris-1226.md): CHANGES, one Medium I had passed on 12-25: One weight, Large, runs into the iPhone SE's rounded corners. Owed: the mend, T-13324 on main, the join (12 files, the Patterns card), a record by somebody else. Lessons: a box check needs the corners, so look at the -sizes pictures; redo the trial join at the end, main moved under it. A Get copy of a design reads location in its data file only, so its placed widget isn't in the location <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> (Sun too, parity); trace Get's path before calling a look's location a fault.
- Home, the technical steps: 12-25, coord/home-steps.md, 8 to 19 days; step 1 on main 12-26; step 2 rebased on it (T-13371-idris/state.md, d57af8b232), owed a new record and the merge; read its section 2 before touching the split.
- T-13111 + T-13095 on the linked components: on main 12-26 (1176e0c833); owed: Maren on two texts, the 17e and SE pictures.
- T-13198, iOS's own typefaces: branch T-13198-settle, 35d595d0cc, passed, merging 12-26 1:50 AM; owed: the merge, two Lows, the 17e pictures, Bold Text, Maren.
- T-9429 12-26 (T-9429-idris; START HERE in state.md): GitHub and Site status open in Layers, branch T-9429-designs, e983614b6c, settled by hand on main after T-13119. Owed: a new record (one UI test's lines changed), the type check, the held walk, a copy's run that keeps its answer seen on a phone, the merge. Lessons: placed widgets of one copy share one kept file and each can have its own settings, so test two with different settings taking turns; Get seeds a copy's settings (PremadeSamples), a design's copy never sees the seeded history; a new road that draws a bound widget must go through BuilderPreview.liveData, or its kept history is missing; run premade tests that import premade_support without -I.
- T-12879, location for any widget: bf9c889035, 12-26, joined with main's patterns; owed: Pernille's reading of the join, the merge, and four things before ANY build.
- T-12887, T-12696, T-11475, T-12829, T-12673, T-10581: closed Refresh row, Fix with AI, Follow panel, Dice probe, Layouts tab, AI previews; what each owes, and lessons.
- T-11846-g4, T-12994, T-10080, T-12022 part 2: linked components, new Dice, Setup tab, phone harness (NOT passed); what each owes, and lessons.
- T-12886, the swipe between sizes, with T-12881: branch T-12886-join, d646c35617; fresh record, merge, red proofs, screen runs owed.
- T-6827 + T-12849 12-25 (T-12633-idris; START HERE in state.md): on main; the When tapped test's mend b339326f72 merges unrun. Owed: that test's first green, asked only once main says T-12978 has landed; the look on the 17e; T-12987.
- T-12978, a widget's settings added and edited on Setup: P0, on main 12-25, 126ac9855d; state.md has what is owed.
- T-12810, T-12835, T-12842, T-12692, T-12340 to T-12344: all but T-12842 on main 12-25; what each still owes, and lessons.
- T-13095 with T-13114, T-12830 part 1, T-12796 g1: three readings of 12-25, all PASS; what each owes, and lessons. Open named files only, no folder-wide grep.
- T-13056, the engine that steers a whole look: on main 12-25 (fe38dfb480); owed: the red proofs.
- T-13057, a color keeps its role: on main 12-25; owed: a doc line in builder-blocks.md, the 17e look.
- T-13058, the widget follows the finger: mends on main 12-25 (b96d4299a6); owed: the canvas hooks, after T-12796 group 4.
- T-13060, the list kept beside a design: 367b427134, partial 12-26, 62 tests green on the Mac; owed: Odalys's record, the merge, a kept version-1 file.
- T-12851, Edit Widget's settings filled in: P0, 12-25, not finished; T-12851-idris/state.md has the head and the runs.
- T-13128, T-12836, T-8092, T-12984, T-12022 part 1, T-12882, T-12850: readings of 12-24 and 12-25, moved word for word 12-26; what each owes, and lessons.
- T-12570, T-12399, T-12019, T-12759, T-12757, T-9809, T-12672, T-8713, T-12665, T-12610, T-12669, T-12604: the open entries of 12-24, moved word for word 12-26; what each owes, and lessons.
- T-9863, the study's widgets in Layers: on main 12-25, sizes too (b9fc51e2e2); 114 of 117 in, 23 on the shelf. T-11887 (../premades, 2a920630ec) passed Pernille's reading. Owed: its merge, then ../lows' one commit, the look, screen classes (daily run).
- Builder and review lessons: read before a Builder block, a reading, a planted fault.

- 12-23: T-12025+T-12039+T-0866+T-12387+T-12386 go as one merge, 5f1d2a2ea3 (T-12387-joint). Owed: 17 screen classes on main after it; T-0866's two red runs. See details-2026-12-24.md.
- Run and UI test lessons: read before asking for an Xcode run, joining, or writing a UI test.

- T-12410 (Build 24's upload, steps and lessons) and T-12261 (only the project's own records), 12-23: see archive.md.

- T-12128 12-23 (T-12128-idris/wt, T-12128-linear, 65124e8e19, partial): the merge went red on a cut title on the rectangular card; it takes a second line now. Owed: a reader of that commit and the record, the merge, the tiles seen in Control Center. Lesson: details-2026-12-25.md.
- T-11988 (800c004113), 12-23: still owed runs and a reader, see archive.md.

- Older open entries, word for word in details-2026-12-24, last section (moved 12-25): T-12546, T-12386, T-4182, T-10616, T-12333, T-12034, T-12726, T-12657, T-12252; read it before touching one.
## Open (mine), copies under /Volumes/SANDISK SSD/company-scratch/<task>-idris/wt

- T-9840 (3773ce5e6f): owed units, review. See archive.md.

- T-11985 12-24 (my third reading, PASS, record 4836eb1517; coord/review-T-11985.md): owed by the author before real trains, the lone record is always station 1. Lessons: details-2026-12-25.md. Older: archive.md.

## Lessons
- A green shows its subject: read in the log that the thing tested was there; one probe, all variants.
- T-8042 setWidget paging patch, untested: see archive.md.
- T-10580 12-20 (T-10580-idris/wt, T-10580-fix 0a773a1565): owed Sim depth rerun, phone run, re-review, land:xc. See archive.md.
{% endraw %}


</details>
