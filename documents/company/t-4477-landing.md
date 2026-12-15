---
layout: "default"
title: "T-4477 landing: Builder survey rounds 2 and 3 on main"
section: "documents"
description: "The landing commit is a2419966f5 (branch T-4477-plain of the copy T-4477-pernille/wt), author Idris, plain, on main 8d50280be7; two fix commits and this note follow it (see Checks). The final code head is a45fea1e44."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4477-landing.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 54 · Mon Dec 14</span><span><code>ops/plans/T-4477-landing.md</code></span></div><h1>T-4477 landing: Builder survey rounds 2 and 3 on main</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-14, for the Builder survey session (Evan's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> of 7:37 and 7:45 AM ET 12-14, log/rulings.md). Reviewer: Pernille.

## What the branch holds, in plain words

builder-gaps/integrate2 (head dc4e36c33d) is the working branch of the Builder survey: 197 commits past main's merge base
0c4ebf0e43, 37 of them merges, so it can't be landed as it is (landing takes plain commits only).

- **Round 1** (the premade features T-8026 to T-8031, T-8413 to T-8420, T-8034, T-8244, T-8415, the survey itself, and
  the reviews' fixes) **is already on main** as the squash f08667f343 (12-13 4:24 PM ET, taken from builder-gaps/integrate
  at a0e5b125aa). A plain replay of the whole branch from the merge base would put round 1 on top of its own squash, with
  107 conflicting files, so this landing takes the branch **from a0e5b125aa**: 155 commits (23 merges), 605 files.
- **Round 2** (survey, T-8549 to T-8552 look, settings and rule rows, Image, Motion, Shows menu, margins, battery;
  T-8137 limits raised; T-8096 Pattern layer, Sky colours, Patterns premade and the 20 aesthetic widgets; T-7993 and
  T-7998 Game Center games, Word duel and Claims; T-7996 and T-7997 shared data through CloudKit; the Python and Swift
  review fixes).
- **Round 3** (T-8786 WhenState, signed set links, Copy Words; T-8787 Board sizes, Chart dash; T-8791 a Shape's own
  points; T-6961 the Invisible background; T-8790 Pattern loops, Moire, Hypercube, Orbits; T-8789 typing into a shared box
  and public canvas writes; T-7148 a design's Control; T-8788 calendar events, device info, net.picture; the round-3
  review fixes fix3a to fix3c).
- One commit, not one per round: the rounds' merges interleave in the same files (catalog.py, compiler.py, the goldens,
  Localizable.xcstrings), so a round-2-only state is not a tree anything was ever tested at.

The landing commit is a2419966f5 (branch T-4477-plain of the copy T-4477-pernille/wt), author Idris, plain, on main
8d50280be7; two fix commits and this note follow it (see Checks). The final code head is a45fea1e44.

## Mechanical proof (tree level)

The combined diff of the new commit against main is not the whole of integrate2's diff from the merge base, since round 1
is already in main. The proof is therefore on blobs: for every path, the commit's tree equals integrate2's, or main's, or the
3-way merge of main's own later edit with the branch's, which the script reproduces with `git merge-file`; the rest are
the hand-settled files. Rerun: `python3 -I prove.py HEAD` from the copy (the script is below, its output follows).

Result: 605 paths in a0e5b125aa..integrate2. 575 equal integrate2's blob; 2 equal main's (the branch's change was already
there, or main's T-7986 split replaces it: pywidget/runtime/pro-flags.json, tests/widgets/premade_support.py); 23 are clean
3-way merges with main's own edits (reproduced); 5 are hand-settled (below). Of the 1059 paths integrate2 changed since the
merge base, head differs from integrate2 on 32, and main changed every one of those after the merge base: none unexplained.
Every path only main changed since the merge base is still main's, byte for byte. The commit touches nothing outside the
patch's 605 paths and the six files written new (below): 609 changed paths.


## Conflicts resolved

Six files conflicted in `git apply --3way` (11 hunks); a seventh case, research/inbound/apple/index.tsv, applied but is
an append-only log both sides added lines to (main 171 lines + the branch's 9 new ones = 180, no repeats).

1. pywidget/ios/App/Bridge/WidgetWriter.swift: main's T-8121 `reloadDrawnKinds(_ reloadKind:)` kept; T-7148's Controls
   reload added to its real WidgetKit path only, so a test that passes its own reload never touches real Controls; the
   sink's default reload is that one function (so it reloads the Controls too, as the branch's default did).
2. pywidget/ios/App/Builder/BuilderCanvasModel.swift: main's `runsAFunction` (Buttons and Boards, every display) kept, the
   branch's `await removeUnusedPictures()` (round 2) in front of it.
3. pywidget/ios/Tests/PreviewQueueTests.swift: the list of files that call WidgetKit's reload is main's (WidgetActivityView
   left it, T-8121) plus the branch's BuilderInvisible, CalendarCall, GameCenterCall, NetPictureFetch and
   InvisibleScreenshotView. Checked against `grep` of App/ and Shared/: the eleven files listed are the eleven that name it.
4. pywidget/runtime/pro-flags.json: main's T-7986 moved each premade's tier into its own file; main's file kept (it equals
   main's). The branch's three new premades are written the new way, as new files:
   pywidget/widgets/premade/tiers/{wordduel,claims,patterns}.json, basis lines copied from integrate2's pro-flags.json.
5. pywidget/tests/widgets/premade_support.py: main's catalog-read SHOWCASE and premade_samples loader kept; the branch's
   inline SAMPLES for wordduel, claims and patterns written as pywidget/tests/widgets/premade_samples/{wordduel,claims,patterns}.py
   (the sample text is the branch's).
6. pywidget/docs/research/widget-survey/README.md: the branch's totals (120 widgets) and test wording kept; main's T-8618
   "not on main yet" paragraph rewritten, because the first six pieces are on main since f08667f343.

The six files written new are the six in items 4 and 5. Note for the reviewer: integrate2's catalog entries for wordduel,
claims and patterns carry no `gallery` block, where main's other premades have one; the host run below says whether anything
checks it.

Checked that the squash f08667f343 dropped nothing: of its 130 files, 6 differ from a0e5b125aa; four are exactly the 3-way
merge of main's own edits (builder-canvas.md, WidgetWriter.swift, BuilderCanvasModel.swift, BuilderPalette.swift), one is the
hand-settled ProjectsView.swift (both seeds kept), one is Localizable.xcstrings (every key of a0e5b125aa is in it). The 433
paths integrate changed that the squash left out are the survey pages T-8618 landed earlier: 426 equal main's blob, 7 were
edited by T-8618 and merge in this commit.

Uncommitted work in the builder-gaps folders under company-scratch/builder-gaps/: none (git status --porcelain empty in all 29).

## Checks at the head (a2419966f5)

- Whole PyWidgetTests target, `tools/xc_run.sh T-4477 --local ... -only-testing:PyWidgetTests test`: job
  J-20261214-0803-land-chk-a5ab71-1-20d283 on the MacBook, passed, exit 0, 1327 s: 5176 executed, 4 skipped, 0 failures.
- First head a2419966f5: units 5176 executed, 4 skipped, 0 failures (J-20261214-0803-land-chk-a5ab71-1-20d283, 1327 s);
  host `run_host.py --both`: widgets red (14 failures, 14 errors on 3.9/3.13): the three new premades had no Gallery search
  facts (main's T-8775).
- Fix commits, each its own: 9ce8d07663 (Word duel, Claims and Patterns get `gallery` categories and keywords, the tool
  run) and a45fea1e44 (Patterns in Weather and sky, because "Other" is for community items; test_gallery_facts lets a
  premade name the colours it draws, since Claims draws four seat colours and Patterns one blue, and the facts format
  already has `own` for that; the Colour filter stays hidden, #524 question 3). **Pernille: this loosens one of main's
  tests; please read it** (pywidget/tests/widgets/test_gallery_facts.py, test_follows_theme_agrees_with_the_theme_tests_paint_rule).
- Final head a45fea1e44: units J-20261214-0958-land-chk-a5ab71-6-36478d, passed, exit 0, 1292.5 s: 5176 executed,
  5 skipped (GalleryAskTests' CoreMotion query skip is new beside the four skips of the first run), 0 failures.
- Final head a45fea1e44: `python3 -I pywidget/tests/run_host.py --both`: OK, 2 interpreters, 52 suites, 9580 tests, 0 failed
  suites (3.9.6: 4789; 3.13.18: 4791).
- Proof rerun at the final head (`python3 -I prove.py HEAD 8d50280be7`): 605 paths, 572 equal integrate2, 2 equal main, 23
  clean merges with main's edits; the 8 not reproducible by a plain 3-way merge are the 5 hand-settled files above, the
  index.tsv (both sides appended) and the three catalog entries the fix commits changed (wordduel, claims, patterns: the
  `gallery` member). Paths where head differs from integrate2: 35, 32 of them main's own edits and those 3 entries.
  Only path main alone changed that head also changed: test_gallery_facts.py (the fix). Nothing else.
- Not done: no Simulator "seen" check of any of these features (owed, per the step bodies above).

## The three commits

- a2419966f5 the landing (605 paths from a0e5b125aa..integrate2, 6 conflicts settled, 6 files written new)
- 9ce8d07663 the three premades' Gallery facts
- a45fea1e44 Patterns' category, the colour test
- (this note, committed last)

main moves: the commits are on main 8d50280be7, which has since advanced; a replay onto the current main
(tools/lane_settle.py) applies plain commits, and the proof script takes the base as its second argument.

## Settled onto main 7514b6c943 (12-14, Idris, tools/lane_settle.py)

Main had moved 22 commits past 8d50280be7. The four commits replayed one by one; only the first (the landing) stopped,
on two documents. Nothing in Swift or Python conflicted. The new commits are ee8c098dd6 (landing), f2655055f6 (Gallery
facts), 55be37487a (Patterns colour test), 4421b93ba0 (the note above), the review record, and this section; the old
tip is kept as refs/settle/T-4477-plain (80d3644502).

1. documents/app/widget-buttons.md (front matter): both sides edited the one `summary:` line. Main's version kept whole
   (its T-8212 / T-8227 sentence about Export measurements ordered by arrival, its date 2026-12-13 and time 6:45 AM); on it,
   the one clause about the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>, "the number has two digits, so one widget's drawing can hold at most 100 buttons of one
   name", replaced by the survey's "the number is bounded by the most measured (T-4477: 2,048, provisional; T-8137's
   15,420, was 100)". The `sources:` line is main's with the survey's additions already in it (no conflict).
2. pywidget/docs/design/bridge-contract.md, the prose (s7): main's "Builder run" paragraph now carries v5.37 (T-8262,
   rename and call). The survey's v5.36 paragraph "Settings with no data function" (T-8549) is kept as its own paragraph
   in front of it; main's paragraph is unchanged.
3. pywidget/docs/design/bridge-contract.md, the version table: the survey's v5.36 row (T-8549) kept, placed before main's
   v5.37 row (T-8262), so the table runs v5.35, v5.36, v5.37. Main's v5.37 row says "v5.36 is left to b40's unlanded s7
   Units line"; v5.36 is taken here by the survey's row.

No main change was dropped. Checked after: the survey's added and removed lines in the app code are the same as before
the settle, line for line; one file's surrounding lines differ (pywidget/ios/App/Builder/BuilderLayerRow.swift, where
main's T-8262 changed a comment beside the survey's edit), so the review key of the app change is new
(b590eeb94660 for the old c733ba1b29fa).

Checks on the settled branch: host suites `python3 -I pywidget/tests/run_host.py --both` OK (2 interpreters, 52 suites,
9690 tests; dsl and widgets timed out under load on the first run and passed on the second; the bridge suite failed one
test on the first full run of an earlier attempt and passed on the next); units `-only-testing:PyWidgetTests` on the
MacBook, J-20261214-1312-land-chk-a5ab71-4-13c9a1 at 88f24423: 5209 executed, 5 skipped, 0 failures.

## Settled again onto main f2831358f4 (12-14, Idris, tools/lane_settle.py)

Main had moved 56 commits past 7514b6c943 while the landing waited for its merge. Seven commits replayed; only the first
(the landing, now cb92ff422e) stopped, and on one file. Nothing else conflicted. The old tip is kept as
refs/settle/T-4477-plain (d3905afe5a); the head before this section was b4d0436162.

1. pywidget/ios/Localization/Localizable.xcstrings (97 conflict hunks, all the same kind: main added Gallery strings, the
   survey added Builder strings, in the same stretch of the catalog). Settled by key, not by hand-picking lines: main's
   file is the base, and every key the survey added (110) is put in beside its neighbour in the survey's order. Main's
   own change, the removal of "Free", stays removed. Two keys were added by both sides with the same English text:
   "Yellow" and "Paper"; one entry each, with both comments kept (main's, then "; " and the survey's). Result: 1074
   keys, valid JSON, no marker left; against main's file the only removed lines are those two comment lines' old text.

Checked after: the survey's added and removed lines in pywidget, outside this catalog, are identical to the ones before
the settle (62703 +/- lines each, `cmp` clean). In the catalog the survey adds the same 110 keys with the same text; the
only difference is the two extended comments, so the review key of the app change is new again.

## Two semantic collisions with main's newer work, made green (12-14, Idris; Pernille reviews the choices)

The textual settle was clean, but two tests of main went red on the survey's new pieces. Neither is a conflict a merge
tool sees.

**1. The community copy's allowlist (main's T-8859, `pywidget_builder/community.py`, design
[`pywidget/docs/design/community-gallery.md`](../pywidget/community-gallery.html) section 3.3).** The survey adds blocks, settings, style rows, a settings kind
and field key, a top key and ready-made data rows that the allowlist had never classified, so
`pywidget/tests/builder/test_community.py` stopped (6 failures). The rule used: pictures and links are left out, built-in
data only and none that needs a permission, caps, and "a new block joins the list only by a recorded decision"; where the
design is silent the piece is **left out of a community copy** (refused, no leave-out fix), and flipping one later is a
one-line move in that module. Each choice, with its reason:

- Image block: refused (section 3.3 "Not allowed: Image"; section 6, a picture). Pattern block: refused (a drawing from
  a recipe of numbers, not one of the listed shapes, gauges or charts; no recorded decision adds it).
- Layers `edge_to_edge`: kept (layout only, as `align`). Layers `invisible`, `invisible_row`, `invisible_column`:
  refused (the ground is a piece of the person's own Home Screen screenshot, a picture that is only theirs).
- Value `currency`: kept (formatting, as `unit` and `suffix`; its text goes through the words check; money topics are
  the desk's reading, section 7). Chart `dash`, `mark_from` and Shape `dash`, `kind_from`: kept (look and binds, as
  `kind` and `mark`). Shape `points`: refused (a drawn outline of up to 2,000 points can trace a picture, section 6's
  "drawn pictures").
- Button's `to`, `args`, `game`, `seats`, `turn_hours`, `box`, `field`, `change`, `value`, `value_from`, `shortcut`,
  `then_open`, `entry`: dropped from a refresh Button with a note, as `function`, `key`, `by`, `up_to` and `count` are.
  They belong to actions that run something, open a link or another app, which section 3.3 refuses; `then_open` and
  `shortcut` do nothing on a refresh Button.
- Board `rows_small` to `rows_lock_screen`, `column_sizes`, `row_sizes`: kept (layout, as the List's `rows_*`).
  Animation `frames_bind`: kept (it feeds the Animation's own layers, as `frames_from`).
- Style rows `gradient`, `gradient_via`, `gradient_to`, `shadow`, `strikethrough`, `strikethrough_from`,
  `text_align_from`, `show_from`, `show_least`, `show_top`, `show_in`, `motion`: kept (colours, looks and show rules,
  section 6: "colours, theme roles ... settings, not pictures").
- Settings kind `color` and field key `values`: kept, and every `values` entry is now placed for the words check
  (before, only a choice's options were), so a link cannot ride in a value, and a Symbol that draws a field now checks its `values` against the
  symbol list too (before, only its default and options). Settings kind `app`: refused (it opens another
  app; the matching data row `saved_apps` is refused already).
- Top key `control`: refused (a Control runs a function, opens an address or runs a Shortcut: "opens a link, opens
  another app").
- Ready-made data: `sky` allowed (the phone's clock and date, nothing fetched, as `last_updated`). `weather_colours`
  allowed: section 2 says "a built-in row may read the network under the app's own rules, as weather will from MET
  Norway ... because that is the app's code, not the item's", and it needs no permission and writes nothing; the place is
  the one the person typed (a place field's Use Current Location is still refused). It does send that place to MET
  Norway on the receiving phone, so Pernille may want it in the privacy words. `calendar` refused, reason permission
  (section 3.3 item 4 names the calendar). `gc_match`, `gc_scores` refused, reason network (Game Center moves and
  scores go through Apple's service; public shared writes are not allowed until Apple answers). `battery`, `device`
  refused, with a new reason "hardware". **This one is the cautious reading, not the design's own test**: both rows pass
  section 2's test (no permission, no write to the network), but ADR-006 13.3 item 3 ("no native capability until Apple
  answers on 4.7.2") is quoted as standing in section 3.3 item 4, and the design does not say whether the phone's own
  battery and model are a native capability. Allowing them is two words in `DATA_RULES`.
- Also for Pernille by name: `currency` is kept as formatting, but its only use is showing money (section 7's first
  area); the desk reads the topic, and refusing it is one word in `BLOCK_RULES`.

Tests: the lists are held to the catalog by the existing table tests, now with the module's `REFUSED_BLOCKS`,
`REFUSED_SETTINGS`, `REFUSED_KINDS` and `REFUSED_TOP_KEYS`; four new tests prove each choice
(`test_the_surveys_new_pieces_are_classified_as_decided`, `test_a_refresh_button_drops_what_other_actions_keep`,
`test_ready_rows_are_classified_as_decided`, `test_a_colour_field_and_its_values_are_words_too`); the strict-read test's
"unknown block" was an Image (which the catalog now has) and is a made-up block name now.

**2. The Gallery search's expectations (`pywidget/ios/Tests/GallerySearchTests.swift`).** `GallerySearch.swift` is
unchanged: the rule is premades first, then the weakest word's best place (name, keyword whole, keyword start, category,
caption, maker), ties in the catalog's order, a category filter keeps the items with that category in either slot. The
survey's premades Word duel (Games, Words), Claims (Games) and Patterns (Weather) joined the catalog, so the expected
lists moved by what that rule gives: Games and play is dice, tictactoe, checkers, chess, dot, wordduel, claims; "board"
in Games adds claims (its keyword "board game"); "time" adds two caption matches after the five keyword matches (Word
duel "a time against a friend", Patterns "the time of day"); "Words an" and "Words and quotes" add Word duel (second
category Words; "quotes" is in that category's label too). A visible change by the same rule: design question 3 says the
Colour row of the Filters sheet shows once an item has colours of its own, and Claims and Patterns have (orange, green,
blue, purple; blue), so `hasOwnColours` is now true and the Colour row now shows; the unit and the UI expectation flipped.
That row appearing is the one change a person will see that the packet did not name, so Maren and Pernille may want to
look at it. The
"five" in two test names was a snapshot of the catalog, not a product rule: nothing in the code limits a category's
size, and gallery-search.md's "five results ... Games and play shows five" (its UI-test plan, line 409) describes the
catalog when it was written. So the tests are renamed `testGamesAndPlayHoldsItsGamesInCatalogOrder` and
`testTimeFindsItsMatchesWithCountdownFirst`. The UI test `GallerySearchUITests.swift` said "five" too (the time rows and tiles, the Games chip and its
sheet count); its expectations follow the same lists (seven), and the two tests are renamed. Those edits are **not run**:
only the units were, so the Simulator UI run is owed.

Checks for this section (head b92188f9f0): host `python3 -I pywidget/tests/run_host.py --both` OK, 2 interpreters, 52
suites, 9780 tests, 0 failed suites (`dsl` 579 tests passed, also alone); units `-only-testing:PyWidgetTests` passed on
the MacBook runner, job J-20261214-1651-land-chk-a5ab71-2-14e782: 5227 executed, 5 skipped, 0 failures. The first units
job on d040085b, J-20261214-1618-land-chk-a5ab71-2-21ae94, had 2 failing tests (the "Words and quotes" list and the
Colour row), which the second commit settled. The UI test edits stay unrun.

## The proof script (kept here, not under tools/)

```python
"""Tree-level proof for T-4477's landing. Run from a copy holding the head commit: python3 -I prove.py HEAD 8d50280be7 (the main the commits were made on).
Facts used: MB = merge base of main and builder-gaps/integrate2; BASE = a0e5b125aa (the squash f08667f343's source);
MAIN = the main the head was made on (HEAD^); INT = builder-gaps/integrate2."""
import subprocess, sys, tempfile, os
g = lambda *a: subprocess.run(["git", *a], capture_output=True, text=True, check=True).stdout
head = sys.argv[1] if len(sys.argv) > 1 else "HEAD"
MAIN = g("rev-parse", sys.argv[2] if len(sys.argv) > 2 else head + "^").strip(); INT = "builder-gaps/integrate2"; BASE = "a0e5b125aa"
MB = g("merge-base", MAIN, INT).strip()
def blob(c, p):
    r = subprocess.run(["git", "rev-parse", "-q", "--verify", f"{c}:{p}"], capture_output=True, text=True)
    return r.stdout.strip() or None
names = lambda a, b: set(g("diff", "--name-only", a, b).splitlines())
int_changed = names(MB, INT); main_changed = names(MB, MAIN); base_to_int = names(BASE, INT)
head_changed = names(MAIN, head)
print("MB", MB[:10], "MAIN", MAIN[:10], "BASE", BASE, "INT", g("rev-parse", "--short=10", INT).strip(), "HEAD", g("rev-parse", "--short=10", head).strip())
print("paths changed MB..INT:", len(int_changed), "| MB..MAIN:", len(main_changed), "| BASE..INT:", len(base_to_int), "| MAIN..HEAD:", len(head_changed))
# 1. everything the commit touched is in the BASE..INT patch or is one of the files written new for main's T-7986 split
extra = sorted(head_changed - base_to_int)
print("1. paths the commit changed that are not in BASE..INT (written by hand):", extra)
# 2. every path of BASE..INT: head == INT, or head == MAIN (patch no-op), or a 3-way merge with main's own change
eq_int = eq_main = 0; merged = []; bad = []
for p in sorted(base_to_int):
    h, i, m, b = blob(head, p), blob(INT, p), blob(MAIN, p), blob(BASE, p)
    if h == i: eq_int += 1
    elif h == m: eq_main += 1; merged.append((p, "head == main (the patch changed nothing on main)"))
    else:
        # reproduce the 3-way merge: main, BASE, INT
        with tempfile.TemporaryDirectory() as d:
            for n, c in (("m", MAIN), ("b", BASE), ("i", INT)):
                r = subprocess.run(["git", "show", f"{c}:{p}"], capture_output=True)
                open(os.path.join(d, n), "wb").write(r.stdout if r.returncode == 0 else b"")
            r = subprocess.run(["git", "merge-file", "-p", os.path.join(d, "m"), os.path.join(d, "b"), os.path.join(d, "i")], capture_output=True)
            hb = subprocess.run(["git", "show", f"{head}:{p}"], capture_output=True).stdout
            if r.returncode == 0 and r.stdout == hb: merged.append((p, "clean 3-way merge of main's own edit and the branch's (reproduced)"))
            else: bad.append(p)
print(f"2. BASE..INT paths: {len(base_to_int)}; head == integrate2 for {eq_int}; head == main for {eq_main - 0}; "
      f"merged with main's edits {len(merged) - eq_main}; not reproducible by a plain 3-way merge (hand-settled): {len(bad)}")
for p, why in merged:
    if not why.startswith("head == main"): print("   merged:", p)
for p in bad: print("   hand-settled:", p)
# 3. the MB..INT view (advisor's form): head blob == INT blob except where main changed the path after MB
off = [p for p in sorted(int_changed) if blob(head, p) != blob(INT, p)]
unexplained = [p for p in off if p not in main_changed]
print("3. MB..INT paths where head differs from integrate2:", len(off), "| of them main changed the path after MB:", len(off) - len(unexplained), "| unexplained:", unexplained)
print("   (the squash f08667f343 carries round 1, so those paths equal integrate2 only through main's squash + this commit)")
# 4. every other path main changed since MB: head == main
other = [p for p in sorted(main_changed - int_changed) if blob(head, p) != blob(MAIN, p)]
print("4. paths only main changed since MB where head != main:", other)
# 5. paths changed by neither side: head == main trivially because the commit touches only the paths in 1/2
print("5. commit touches only paths of BASE..INT plus the written-new ones:", head_changed <= base_to_int | set(extra))
```

Its output at the final head:

```
MB 0c4ebf0e43 MAIN 8d50280be7 BASE a0e5b125aa INT dc4e36c33d HEAD a45fea1e44
paths changed MB..INT: 1059 | MB..MAIN: 1147 | BASE..INT: 605 | MAIN..HEAD: 610
1. paths the commit changed that are not in BASE..INT (written by hand): ['pywidget/tests/widgets/premade_samples/claims.py', 'pywidget/tests/widgets/premade_samples/patterns.py', 'pywidget/tests/widgets/premade_samples/wordduel.py', 'pywidget/tests/widgets/test_gallery_facts.py', 'pywidget/widgets/premade/tiers/claims.json', 'pywidget/widgets/premade/tiers/patterns.json', 'pywidget/widgets/premade/tiers/wordduel.json']
2. BASE..INT paths: 605; head == integrate2 for 572; head == main for 2; merged with main's edits 23; not reproducible by a plain 3-way merge (hand-settled): 8
   merged: documents/app/builder-canvas.md
   merged: documents/app/home-screen-layouts.md
   merged: pywidget/docs/release/privacy-label.md
   merged: pywidget/docs/release/privacy-policy-draft.md
   merged: pywidget/docs/research/widget-survey/info/README.md
   merged: pywidget/docs/research/widget-survey/play/README.md
   merged: pywidget/docs/research/widget-survey/time/README.md
   merged: pywidget/docs/research/widget-survey/tools/README.md
   merged: pywidget/docs/research/widget-survey/tools/control-toggle/notes.md
   merged: pywidget/ios/App/Builder/BuilderCanvasView.swift
   merged: pywidget/ios/App/Builder/BuilderPalette.swift
   merged: pywidget/ios/App/PyWidgetApp.swift
   merged: pywidget/ios/App/Runtime/_pywidget_runtime/lane.py
   merged: pywidget/ios/Localization/Localizable.xcstrings
   merged: pywidget/ios/Shared/ExtensionLane.swift
   merged: pywidget/ios/Tests/AIEditBuilderTests.swift
   merged: pywidget/ios/Tests/PremadesTests.swift
   merged: pywidget/ios/project.yml
   merged: pywidget/ios/python-stubs/pywidget/net.py
   merged: pywidget/tests/bridge/test_lane.py
   merged: pywidget/tests/pro_flags/test_pro_flags.py
   merged: pywidget/tools/premade_catalog.py
   merged: pywidget/widgets/premade/CATALOG.md
   hand-settled: pywidget/docs/research/widget-survey/README.md
   hand-settled: pywidget/ios/App/Bridge/WidgetWriter.swift
   hand-settled: pywidget/ios/App/Builder/BuilderCanvasModel.swift
   hand-settled: pywidget/ios/Tests/PreviewQueueTests.swift
   hand-settled: pywidget/widgets/premade/catalog/claims.json
   hand-settled: pywidget/widgets/premade/catalog/patterns.json
   hand-settled: pywidget/widgets/premade/catalog/wordduel.json
   hand-settled: research/inbound/apple/index.tsv
3. MB..INT paths where head differs from integrate2: 35 | of them main changed the path after MB: 32 | unexplained: ['pywidget/widgets/premade/catalog/claims.json', 'pywidget/widgets/premade/catalog/patterns.json', 'pywidget/widgets/premade/catalog/wordduel.json']
   (the squash f08667f343 carries round 1, so those paths equal integrate2 only through main's squash + this commit)
4. paths only main changed since MB where head != main: ['pywidget/tests/widgets/test_gallery_facts.py']
5. commit touches only paths of BASE..INT plus the written-new ones: True
```

## Step lines for the Operator to tick

The merge does not tick anything. Each step below is in this landing's commits (rounds 2 and 3). Every one of them
carries "Partial: the iPhone 17e seen check is owed" in its last commit body, so what is finished is the code, its tests
(units 5176 executed at the first head, host suites) and docs; **the `seen:` part of each Done-when is not done** and
stays open. Tick the line only where its Done-when has no `seen:` part left; otherwise tick the test/docs parts of the
line by hand and leave it open.

Round 2: T-8549, T-8550, T-8551, T-8552 (the survey's look, settings, rule and image rows), T-8137 (arbitrary limits
removed), T-8096 (Pattern layer, Sky colours, root background from data, Patterns premade, aesthetic 20), T-7993 and
T-7998 (Game Center; T-7998 also owes the signed-in two-player check to the Investors), T-7996 and T-7997 (shared data
through CloudKit; T-7997 also owes the two-account iCloud check to the Investors), T-8415's launcher-apps fixes, the
review fixes T-8099, T-8100, T-8103, T-8105, T-8108, T-8110.

Round 3: T-8786, T-8787, T-8788, T-8789, T-8790, T-8791, T-7148, T-6961.

Steps that landed earlier, in the squash f08667f343 (not carried by this commit): T-8026, T-8027, T-8028, T-8029,
T-8030, T-8031, T-8034, T-8244, T-8413, T-8414, T-8415, T-8417, T-8418, T-8419, T-8420 and the survey T-8618's pages with
its test. Their seen checks are owed too (the squash message says so).

Jobs 2 and 3 (the survey checked again against the Builder on main, then T-8908) follow as their own packets; the
survey README's "Which Builder" paragraph says the verdicts are the branch's own until then.
{% endraw %}

</div>
