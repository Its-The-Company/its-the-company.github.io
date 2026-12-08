---
layout: "default"
title: "Review: T-4186, 38c26e1485 (Idris), &quot;editor tests draw the default theme whatever the Simulator kept&quot;"
section: "documents"
description: "Approve. No Blocking findings. The pin puts back what it changes, it swaps storage only, so no theme code is skipped, and the job logs back up the diagnosis line for line."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4186-38c26e14-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 48 · Tue Dec 8</span><span><code>pywidget/docs/reviews/t4186-38c26e14-pernille.md</code></span></div><h1>Review: T-4186, 38c26e1485 (Idris), "editor tests draw the default theme whatever the Simulator kept"</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille, 2026-12-08. Scope: `git diff main...HEAD -- pywidget/` on personal/b2 (five files, +61/-3).
Read: the whole diff; `EditorThemeStore` and `EditorThemeRule.drawn` (App/Editor/EditorThemeChoice.swift);
EditorThemeMakerUITests; the five failing test bodies; Ember's `EmberSyntaxBg` colour set; job results under
~/itsthecompany/ops/runs/macbook-jobs/ for 0258, 0315, 0417, 0459, 0613, 0705, 0709 and 0721 on 12-08.

## Verdict

**Approve.** No Blocking findings. The pin puts back what it changes, it swaps storage only, so no theme code
is skipped, and the job logs back up the diagnosis line for line.

## The three checks

**1. Does the pin restore what it changed?** Yes. `EditorThemePin` changes one thing, `EditorThemeStore.defaults`,
and `release()` puts the saved instance back and removes the suite's persistent domain
(EditorThemePin.swift:19-22). `removePersistentDomain(forName:)` acts on the named domain whichever instance calls it,
so the suite goes even if a test swapped `defaults` in between. Every class that pins releases in `tearDown`, which
XCTest runs after a failed test as well (ConsoleEditorOpenTests.swift:22, EditorGutterMarksTests.swift:13,
EditorThemeCatalogTests.swift:21). The catalog tests that swap their own suite and gates (EditorThemeCatalogTests.swift
around 226-303) save whatever `defaults` holds and restore it with `defer`, so they nest last-in-first-out inside the pin.
The new test writes Ember into the real `UserDefaults.standard` and puts back the exact earlier value, or removes the key
if there was none, in a `defer` (EditorThemeCatalogTests.swift:26-29). The UI side uses `-editor.theme default` in the
argument domain, which is volatile and goes with the process. A `choose()` during that run would be hidden by the
argument, but EditorGateUITests picks no theme.

**2. Can the pin hide a real theme bug?** Not in what these tests cover. All five are about the default pair and the
look: `testFreeThemeIsTheLooksCodeSet` checks the default pair against the look's code set, and the other four begin
with "the two looks must differ" preconditions, which only a default-pair theme can meet, because a catalogue theme
overrides the look. The pin changes only where the stored choice is read. `drawn`, `effective`, `EditorTheme.resolve`
and the engine's re-theme path run unchanged. The read from the real store is still covered by the new test's unpinned
half (EditorThemeCatalogTests.swift:32-33), and the paths that choose a theme (`choose(.graphite)`, `choose(.fern)`, locked
themes) still run on their own suites. EditorGateUITests checks highlighting with the default pair's keyword colour, so
pinning the default pair is the test's precondition, not a loosened check.

**3. Does the diagnosis hold?**
- J-20261208-0258-xc-test (slot 0) ran `EditorThemeMakerUITests` from 3:05 AM, and it passed at 3:12 AM. That test saves
  an Ember-based theme, the Save step chooses it, and it turns Developer mode's Unlock Pro on.
- J-20261208-0315 (slot 0, 3:56 AM) ran no editor suites.
- J-20261208-0417 (slot 0, 4:50 AM) was the first whole unit run on slot 0 after that, and it was red on exactly these
  5 tests. 0459 and 0613 on slot 0 were red on the same 5. The last whole run on slot 0 before 3:05 AM was 0206, and it
  was green.
- The failure values are Ember's colours: `[25, 18, 14]` is EmberSyntaxBg dark (#19120E), and `[252, 246, 238]` is
  EmberSyntaxBg light (#FCF6EE).
- The leftover choice is `custom:<uuid>` with an Ember base. `EditorThemeRule.drawn` draws that base, because Ember is
  in `free` and so never locked, and `current` reads Ember. That agrees with the code.
- Evidence for the change: 0705 ran on commit 1122bdbcf7, and its pywidget/ios tree matches 38c26e1485 except for
  EditorGateUITests. All 5 tests and the new one passed in it. 0721 ran on 8da3e405e2, the same tree as 38c26e1485,
  and `testA2cTwoThousandLineFileInLightAndDark` passed after failing in 0709 with "no keyword-coloured pixels".

## Findings

**L1 (Low): the source of the leak is still there.** pywidget/ios/UITests/EditorThemeMakerUITests.swift:44 (and :104,
the Save that chooses the theme). The test still leaves three things on the Simulator: the chosen custom theme
(`editor.theme`), its theme in `editor-themes.json`, and Unlock Pro switched on. This change protects the five unit tests
and one UI suite that are known to read the theme. Every other test that reads the stored theme, or Pro, on that slot
still gets whatever the last theme-maker run left. AIEditSettingsUITests already turns Unlock Pro off itself
(AIEditSettingsUITests.swift:34-43), which shows the problem is real. Follow-up: a `tearDown` (or `addTeardownBlock`) in
EditorThemeMakerUITests that chooses the default pair, deletes its own theme and turns Unlock Pro off, so it leaves the
slot as it found it. Not a blocker for this change.

**L2 (Low): the evidence is narrowed, not a whole run.** J-20261208-0705-land-chk-a5ab71-1-084da2 ran 78 tests, the
touched classes, not the whole PyWidgetTests target that failed 4463/5. The six relevant tests passed, and the new test
writes Ember into the real store itself, so the fix does not depend on the slot still holding the old state. Still,
"every whole unit run went red" should be closed by one whole unit run on slot 0 before the handoff calls the T-4186
<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> green.

**I1 (Info): fallback to the real store.** EditorThemePin.swift:16, `UserDefaults(suiteName:) ?? .standard`. This
init fails only for the app's bundle id or `NSGlobalDomain`, and never for a UUID name. If it ever failed, the pin would
quietly read the real store again, and the red would come back rather than be hidden. So it is safe as it is, but a
`precondition` or `XCTUnwrap` would say why.

**I2 (Info): the pin is easy to forget to release.** EditorThemePin.swift:10. The struct works only if each class
remembers to call `release()` in `tearDown`; a class that forgot would leave its suite in place for the next class in
the process. A helper such as `XCTestCase.pinDefaultEditorTheme()` that registers `addTeardownBlock` would make that
impossible. This is optional while there are three users.

**I3 (Info): the new test sets a built-in choice, not the custom one.** EditorThemeCatalogTests.swift:30 writes the
built-in `"Ember"`. The theme maker leaves `custom:<uuid>`. The pin ignores the real key whatever it holds, so the test
still proves the point, but the comment "Ember, as EditorThemeMakerUITests leaves one behind" (:22-23) is a little
loose: the maker leaves a custom theme whose base is Ember.

**I4 (Info): the pixel check is the default pair's.** EditorGateUITests.swift:48. With the launch argument, the gate
check never sees a custom theme. Whether a custom theme draws in the editor is covered only by EditorThemeMakerUITests'
screenshots, which assert no colours. That was true before this change too, and it is noted here only so nobody reads
the gate test as covering custom themes.
{% endraw %}

</div>
