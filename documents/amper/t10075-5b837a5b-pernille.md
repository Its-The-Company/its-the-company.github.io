---
layout: "default"
title: "T-10075: independent read of 5b837a5b57"
section: "documents"
description: "The picker meets the ask. Not passed yet: one thing must be fixed before this lands (finding 1). The rest can be board lines or small fixes. After the fix I only need to read that diff."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/t10075-5b837a5b-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/reviews/t10075-5b837a5b-pernille.md</code></span></div><h1>T-10075: independent read of 5b837a5b57</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
> **What came after (Operator, 2026-12-22).** This is the first of four reads, kept as written. The change passed at
> c9fec59076, where findings 1, 5, 6, 9 and 14 are fixed, and 7 in part. Later reads asked for two more fixes, both in
> test support, and both are in that commit. The record is
> `ops/reviews/182bd91c05a32895005a148a69e9f0b18039289d92c3649d44a18a691acf7fa9.md`. Findings 2, 3, 8, 10, 11, 12, 13
> and the rest of 7 are on the board in T-11981; finding 4 is in the notes of T-11931 and of T-11928, which is now a step
> of T-11981. The changed UI tests had not run when it passed (T-11969).

Pernille, 2026-12-22, 9:25 AM ET. Read at 5b837a5b57 (base bee199ce0c), with Idris's uncommitted edit to
`ProStoreTests.swift` as it stood at 9:13 AM. I wrote none of this change.

## Verdict

The picker meets the ask. **Not passed yet: one thing must be fixed before this lands (finding 1).** The rest can be
board lines or small fixes. After the fix I only need to read that diff.

How I know: almost everything here is from reading the code. I ran one thing, a small cost program on the Mac mini
(finding 1), and I read the results of the MacBook run J-20261222-0742-land-chk-a5ab71-1-08560b. I ran no unit test, UI
test or Xcode build, and nothing on a phone.

## Must be fixed before it lands

### 1. Medium. Deleted projects make every later delete, rename and new widget slower, on the main thread

`pywidget/ios/App/Projects/ProjectWidgetPublish.swift:36-43`

A deleted project's folder stays in `widgets/` for good (that is right: a placed copy draws from it). But each time the
list is written, every such leftover is compared with every project that has a file of the same name. Every widget made
with + is `widget.py` and every script is `main.py`, so for those that is all of them (a Gallery copy's file has its own
name, and meets only copies of the same widget). Each comparison reads the project's file, its pywidget.json twice and
the index. Leftovers are never removed, so it only grows.

Where a person meets it:

- on the main thread at each project delete (`ProjectStore.swift:267`), each rename (`:251`) and each widget's first
  send (`WidgetScriptSave.swift:598`), a Gallery Get included. Select's Delete does it once per project
  (`ProjectBrowser.swift:897`);
- in the background each time the app is opened and each time it is left. It holds `indexLock` throughout, so the main
  thread waits for it: opening Projects, and a waiting Builder save as the app goes to the background
  (`BuilderWidgetSend.swift`, `observeBackground`), where iOS ends an app that takes too long.

The cost program uses the repository's own manifest reader and the store's steps, copied and cut down. All projects were
made the + way, the worst case. Processor time on the Mac for one write of the list, two runs (9:08 and 9:16 AM):


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. Medium. Deleted projects make every later delete, rename and new widget…, scrolls sideways" data-n="1 2" style="--tw:488px" markdown="1">

| Projects | Leftover folders | As written | Leftovers skipped by their ID |
|---|---|---|---|
| 10 | 0 | 14, 16 ms | 14, 8 ms |
| 10 | 10 | 211, 182 ms | 24, 11 ms |
| 20 | 20 | 893, 679 ms | 42, 34 ms |
| 30 | 60 | 4.6, 4.3 s | 100, 76 ms |
| 50 | 50 | 7.0, 6.6 s | 172, 112 ms |

</div>


These are Mac figures. I have no iPhone figure.

**Fix.** Skip an id whose part before the first "." is a project ID (`WidgetTapLink.isProjectID`, the test `plainName`
already makes). Only an output's key looks like that, and every own project's keys are already in `held`. A Builder
widget's own text names itself after the project (`BuilderProduct.widgetID(for:)`), not by its key, so nothing is lost;
the program listed the same number of widgets both ways. Put the choice of ids in a small function of its own and test
that a leftover key is not in it, so the test does not depend on time.

**Beside it, Low:** `delete` and `rename` write the list on the main thread and then call
`ScriptLibraryUpdates.changed()`, which writes it again off the main thread. In Select's Delete, one write after the loop
would do.

## Board lines

### 2. Medium. Three Home Screen cards still print the long ID as the widget's name

`pywidget/ios/Widget/PyWidget.swift:148` (Not drawn yet), `:162` (update), `:172` (error), and `:195` for the words of the
corner mark. For a person's own widget `PremadeTitles.title(widgetID:)` returns the id itself
(`WidgetPlacement.swift:246`). So someone who picks "Garden" before its first run sees 0315FAD6-….WIDGET on the card.

The code is older than this change and is not in the picker, so it need not hold the landing. But this change makes it
easier to meet: a Gallery widget is now always a copy of the person's own, and a copy's card shows its ID where a
ready-made widget's card showed its title. T-11931 does not cover it (it names Shortcuts, Activity and the run logs). The
names are already there: `WidgetChoiceQuery.named([id]).first?.title`. I would do this one first.

### 3. Low. A new install still draws every free ready-made widget once, for a list that no longer holds them

`pywidget/ios/App/Bridge/WidgetWriter.swift:95, 230-250`. The app draws each one ahead so that a ready-made widget chosen
in Edit Widget shows at once (T-3149). Nobody can choose one there now, and I found no other reader of those drawings. It
costs Python runs and battery on first use, and one that never draws is tried again at each pass. The comments still give
the old reason.

### 4. For the lines already queued

- T-11931: Shortcuts' list also still offers a deleted project's widget (project-identity.md says so). Add it there.
  `idChangeLine` (`PyWidgetApp.swift:1213`) can also tell a person to choose a long ID in Edit Widget, when a file sent by
  its own name becomes a project's widget in the same session.
- T-11928: the gate build's overrun and size-<span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">ladder</span> widgets can't be placed from a TestFlight build any more either. The
  phone ladder runs a Debug build, so it is not blocked.
- The answer on #503 should say plainly that the launcher widgets asked for on 12-11 can't be newly placed until T-11928.

## Low, small enough to go with the fix

5. **`GalleryUITests.swift:820`.** Add widget now makes and sends a copy, and this test does not set `PW_GET_SEND=0`, so
   each run leaves one more widget folder in the shared Simulator. That is the trouble `GalleryGet.send`'s comment
   describes from T-5709. One line; do it before the UI run in T-11969.
6. **`WidgetPlacement.swift:514` (Debug only).** The widgets a UI test asks for are added after the person's own. A
   leftover copy that drew "Countdown" now has exactly the label a test looks for, and comes first, so the test can pick
   the copy. Before, the copy had its ID after the name. Put the asked-for ones first. Also before T-11969's UI run.
7. **Tests.** Nothing holds the write in `ScriptLibraryUpdates.changed()` (`:32`) or on leaving the app
   (`PyWidgetApp.swift:205`): the tests call `publishWidgets()` themselves. Take either out and all stays green, while a
   duplicated, imported or made-mine project, a deleted file, a change in Files or an edited title stops reaching the
   list. The writes in delete, rename, deleting a missing project and the first send are held.
8. **`GalleryView.swift:1316-1335`.** If the copy is made but its send is refused, the steps still open and say to choose a
   widget the list does not hold. A tap on Add while Get is working does nothing, and no steps follow.
9. **`documents/app/projects-page.md:344`.** "As soon as the project is deleted, here or in Files": for Files it is only
   once PyWidget is next opened.
10. **Names after a rename.** A widget made with + has no title of its own, so once drawn it keeps the project's old name
    in the list until it is compiled again; the new name is on the second line.
    `testARenamedProjectIsRenamedInTheList` covers only one that never drew. Edit with AI also says "choose Widget" for
    such a widget (`AIEditRegister.swift:234`), where the list says the project's name.
11. **A widget written by hand and last sent before 11-18** has no record of its file (`.sent.json`, T-1905), so it is not
    offered until it is saved again.
12. **Not new, a little likelier now.** `delete` takes the project out of the index and then removes its folder, and
    `create` makes the folder and then records it. A background read between the two steps records the folder as someone
    else's, and Projects can then show a "Missing" row for it. Siri's list already reads this way
    (`RunScriptIntents.swift:122`); this change adds a second reader. Holding `indexLock` across both steps closes it. I
    have not seen it happen.
13. `TreePresence.swift:64` will add a row "index.json: refused id" to its diagnostic list.
14. The commit message says 477 tests and 470 passed; the run's own summary says 478 and 471.

## Your questions

- **Every way a project or title changes.** Create, delete, rename, deleting a missing project, import, Make It Mine,
  duplicate, History and a new or deleted part all reach the list, straight away or through `changed()`. A title edited
  in the app reaches it when the app is left. A change made in Files reaches it when the app is next opened.
- **A stale, missing, unreadable, half-written or very large list.** Safe. The write is one atomic replace. A missing or
  unreadable file, a link, one over 2 MB or another format all read as no list, and the picker then offers the person's
  own folders by name. Placed widgets do not depend on it.
- **Two writers at once.** Only the app writes, under one lock that the same thread may take again. I found no second
  lock it could meet in the other order.
- **Before the first unlock.** The file is readable after the first unlock, as every other file the widget reads.
- **Cost at launch and on leaving.** Off the main thread, but the main thread waits for the lock: finding 1.
- **A placed widget.** Keeps its id, keeps drawing and keeps its name, with its project deleted or as a ready-made widget
  nobody got.
- **An ID as a name.** Not in the picker. Findings 2 and 4, and T-11931.
- **The Gallery's Add widget.** A second tap makes no second copy, and one already got is used. A Pro ready-made widget can
  still be got as before. A failed copy says why and shows no steps. Finding 8 is what is left.
- **The Debug-only hooks.** `EditWidgetTestOffers`, its launch call and its use in the picker are all inside `#if DEBUG`,
  and `tools/upload.sh:272` archives Release. I did not look inside a built app.
- **ProStoreTests.** Nothing in this change explains the 7 failures. They read Pro as unlocked while no purchase was
  there, which only Developer mode's switch does, and the change does not touch it. In a whole-target run other classes
  turn it off first; this run had 26 classes and not those. I found the same failures in no other MacBook run from
  12-10 to 12-22. Idris's uncommitted fix (on before the class, off before each test) looks right by reading.

## Not checked

The whole unit target and the changed UI tests have not finished a run on this code yet. My memory note and the review
record wait until you ask for them.
{% endraw %}

</div>
