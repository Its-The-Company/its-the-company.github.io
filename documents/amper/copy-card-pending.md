---
layout: "default"
title: "Copy card (C51): approved 2026-11-16"
section: "documents"
description: "The rule: &quot;Plain words, sentence case, short sentences; says what happened, then what to do; calls the product &quot;PyWidget&quot;, never &quot;the app&quot;; no exclamation marks, no jokes.&quot; I applied it as written and added nothing to\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/copy-card-pending.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 26 · Mon Nov 16</span><span><code>pywidget/docs/design/copy-card-pending.md</code></span></div><h1>Copy card (<span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>): approved 2026-11-16</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Status: approved 2026-11-16**, except the strings under "Breaks the voice rule" and "Held" at the end. an Investor, 2026-11-16 9:45 PM ET, "approve", option A of #141 ((private)); recorded in `creative/approved.md` entry 8 and `log/rulings.md` 2026-11-16 9:45 PM. The rule and its two samples, quoted word for word, are in [`pywidget/docs/design/ide/spec.md`](ide-spec.html) s2.2.

Maren, 2026-11-17, T-4671. I read every string this card names against the rule. Each one that follows it has its DRAFT mark taken off here and reads "approved 2026-11-16". Each one that breaks it is listed at the end, with its reason, for its own card (T-4746). The file keeps its name so links to it hold. What still prints DRAFT elsewhere (the spec tables' C51 column, comments in the Swift source) is out of date; this card is the record.

Maren, 2026-11-02, T-1132 (the card as first written). No copy card existed: `grep -rl "copy card"` under pywidget/docs/design and ops/requests found none, and the only C51 cards in ops/requests are for look (NAME, PRO-SCREEN, FIND-TINT, PROPOSALs). This file collects every string marked DRAFT that day. Ines decides when it goes to the Investors. No Investor request is opened by this file.

## How the rule was read (T-4671)

The rule: "Plain words, sentence case, short sentences; says what happened, then what to do; calls the product "PyWidget", never "the app"; no exclamation marks, no jokes." I applied it as written and added nothing to it. Three readings, each taken from the approval or its samples, for Ines to confirm:

- **"Says what happened, then what to do"** is read on lines that report an event. Where the next step is the button beside the line (Try again, Open Settings, Allow Location), the button says what to do. A line with nothing for the person to do says what happened and stops (`st.closed`, `d.killed.mem`). Descriptions such as the captions and Uses lines report no event and are read for the other parts of the rule. Sample 2 does both.
- **Button and menu labels.** The approval says one-word labels follow Apple's conventions and need nothing. Sample 2 itself uses Apple's title case on longer labels ("Clear Activity", "Go to Line [n]", "Try in the Widget"), so a title-case label of two words or more is read as inside the voice.
- **The name.** "pywidget" in lower case is not "PyWidget": a string that writes it so breaks the rule. `[appname]` and `{app}` are `CFBundleDisplayName`, today "PyWidget", so they pass.

## What C51 covered here (2026-11-02; history, superseded by #141)

On 2026-11-02 `creative/approved.md` held **no copy guide and no voice**. Its only approved words were item 4, the Pro screen's headlines and "Pro is active" lines (pro-strings.json). s9.11 said so itself: "no copy guide is approved". So the split was by kind:

- **Class W (approved words):** reuses an approved string or an Apple label. Needs nothing.
- **Class F (functional label):** a one-word control label (Cancel, Done, Copy, Stop, Save). Apple's conventions, no identity in it. #141 now says so: "One-word button labels follow Apple's conventions and need none."
- **Class V (voice):** a sentence the product says in its own words. These were the new identity decisions; #141 approved the voice once, so every V string that follows the rule is cleared.

Voice as drawn then, and approved on 2026-11-16 as the rule above: plain words, sentence case, short sentences, says what happened then what to do, no "app" (the product is "PyWidget"), no exclamation marks, no jokes.

## 1. T-1102 premade catalog (T-1132's strings): approved 2026-11-16 (sample 1)

File: `pywidget/widgets/premade/catalog.json` (`caption`, `uses`, `empty_line`); screen: Gallery detail sheet, "What it shows" and "Uses" (spec [`pywidget/docs/design/ide/spec.md`](ide-spec.html) s9.11, `about.*`). They match `draw_gallery.py` ABOUT, read by `ast`. These 12 rows are sample 1 of the approved voice. catalog.json carries no DRAFT mark.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. T-1102 premade catalog (T-1132&#x27;s strings): approved 2026-11-16 (sample 1), scrolls sideways" style="--tw:725px" markdown="1">

| id | What it shows (caption) | Uses |
|---|---|---|
| countdown | Days to a date you choose. | The clock and the dates you save. |
| sun | Sunrise and sunset for a place you save. | A saved place; worked out on this iPhone. |
| steps | Today's steps and floors. | Motion & Fitness, asked once. |
| distance | How far you are from a saved place. | Your location while PyWidget is open, asked once. |
| altitude | Your altitude, with its accuracy. | Your location while PyWidget is open, asked once. |
| habits | A week of the habits you log. | What you log in PyWidget. |
| shortcuts | Your shortcuts, one tap away. | The shortcut names you pick. |
| storage | Free space on this iPhone. | The storage figure iOS gives PyWidget. |
| progress | How much of the day has gone. | The clock. |
| quote | A public-domain quote each day. | A list inside PyWidget. |
| clocks | The time in the places you pick. | The clock and time zones. |
| github | Stars, issues and checks for a repository. | GitHub, over the network; your token if you add one. |

</div>


- `st.empty` / `empty_line` (tile line when nothing is saved yet): "No data yet, so this shows sample data." Approved 2026-11-16.
- **Fixed (T-1147):** the five uses lines read "while PyWidget is open", "in PyWidget", "gives PyWidget", "inside PyWidget"; catalog.json regenerated, host tests green on both interpreters. *T-4671:* until today this table still showed the five old lines with "the app"; it now shows catalog.json's text, read 2026-11-17, which is what s9.11 lists.
- **Changed since (T-12387, 2026-12-23):** the table above is the wording as approved. The Uses lines of sun, steps, distance and github now say all their code reads and sends, in the same voice; today's words are in `draw_gallery.py` ABOUT and s9.11.

## 2. Gallery, rest of s9.11: approved 2026-11-16, and its six add steps 2026-12-27

File: [`pywidget/docs/design/ide/spec.md`](ide-spec.html) s9.11, `python3 pywidget/docs/design/ide/draw_gallery.py --strings` (60 ids today; 56 when this card was written). Screen: Gallery tiles, add sheet, detail sheet.

- **Approved 2026-11-16 (47 ids, the 12 `about.*` rows of section 1 among them):** labels `title`, `mode.*`, `sec.*`, `chip.*`, `src`, `st.retry`, `st.sample`, `st.allow.*`, `st.settings`, `fam.*`, `d.done`, `d.what`, `d.uses`, `add.t`; sentences `cap.free` "Live preview on your data."; `st.loading` "Running preview…"; `st.failed` "The preview didn't run."; `st.perm.motion`, `st.perm.loc`; `st.off.loc`, `st.off.motion` (read "PyWidget", T-1147); `st.offline` "You're offline. This shows sample data."; `st.empty`; `st.closed` "Premades can't be added right now."; `add.foot` "iOS adds widgets from the Home Screen and Lock Screen; PyWidget can't place one."
- Class W, not this card's: `pro:e.*` (5 ids), approved with the Pro screen (approved.md item 4).
- Added since (T-11824), words settled by Maren 2026-12-26, both in the shape of `st.empty`: `st.nosteps` "This device can't count steps, so this shows sample data.", Steps' line on a device that can't count steps; `st.noask` "iOS didn't ask about Motion & Fitness, so this shows sample data.", Steps' line when iOS ended the ask with an error and no answer, beside `st.retry`.
- **Approved 2026-12-27:** `add.home1..3`, `add.lock1..3`, with the name "Your widget" in them. an Investor, 11:40 AM ET, on #462: "Approve new name and the steps, although we should also add steps for Settings that can be added in Edit Widget (should match those from Setup)" ((private) `log/rulings.md` 2026-12-27 11:40 AM). The words as they stand today are in `GalleryStrings` (`GalleryView.swift`).
- Added since (T-14036), the steps he asked for, ours in the approved voice. The names in braces are the widget's own settings, read from its Setup and never typed here:
  - `add.home4` "To change its settings, touch and hold the widget, then tap Edit Widget."
  - `add.lock4` "To change its settings, touch and hold the Lock Screen, tap Customize, then tap the widget." Not seen on a screen yet: no widget in the Gallery has a Lock Screen size first, and the test's Lock Screen never opened Customize.
  - `add.set` "Tap a Setting row, then choose. You can change {settings}."
  - `add.type` "Tap a Setting row, then choose, or type in the search field and tap what appears. You can change {settings}." In place of `add.set` when one of the settings is a text, a time or a place.
  - `add.setup` "To change {settings}, open the widget’s Setup in Amper."
- Changed since (T-14036, Maren, 2026-12-28): the add sheet's title, `add.t` "Put {name} on the Home Screen", is gone, because iOS cut it. The title is `home`, "Put It on the Home Screen", the words of the button that opens the sheet, and over the Lock Screen's steps `add.t.lock`, "Put It on the Lock Screen", which has not been seen on a screen yet either.

## 3. Activity, s5.12: approved 2026-11-16 (sample 2)

File: [`pywidget/docs/design/ide/spec.md`](ide-spec.html) s5.12 and `draw_activity.py --strings` (104 strings today, 71 when this card was written; word check: no "app"). Screen: Activity list, status strip, run detail, clear alert, export. The whole table is sample 2 of the approved voice, so every string in it is approved 2026-11-16: the status words (Working, Failing, Too big to draw, Not run yet), the reasons (`o.*`: "Cut short by iOS", "Skipped: memory was low", "Waited for the next run"), triggers `t.*`, the three empty states, `d.*` detail lines, `note` ("Runs from the last 14 days. Kept on this iPhone, never sent anywhere."), `clear.m`, the labels.
- **`d.nokept`** (T-1146): "Output no longer kept. Only recent runs keep it." Approved 2026-11-16.

## 4. Completion and lint, s3.3 - 7 ids: approved 2026-11-16

File: `spec.md` s3.3, `draw_complete.py --strings`. Screen: editor completion popover foot, lint label and lens, VoiceOver. `cmp.basic` "Basic suggestions" (also `va.cmp.basic`); `lint.sheet.h` "{n} messages on line {line}"; `va.lint`, `va.lint.n`, `va.lint.hint`; `lint.more` "+{n}". The lint label itself is the module's `code` as words, e.g. "Unused import" (sentence case, as the rule asks). All follow the rule.

## 5. T-1115 console words - 4 strings: approved 2026-11-16

File: [`pywidget/docs/design/ide/project-save.md`](project-save.html) s7.1. Screen: editor console, next-launch line after a refused save, and the autosave line. Build ticket T-1120.
- `recoveredHead`: "A save was refused when you left PyWidget, so your text was saved as " (tail unchanged: "(open it from Projects).")
- `autosavePaused`: "Autosave is paused. Save a copy to turn it back on."
- `saveCopy()` line: "Saved your text as p/main (conflict).py. Autosave is on again."

## 6. Other DRAFT sets, one line each

- Run screen: [`pywidget/docs/design/ide/run-screen.md`](run-screen.html), 28 ids (Running, Waiting for you, Nothing was printed, the stop-and-open alert, `busy.line`, `restart.*`). **Approved 2026-11-16**, all 28.
- Home Screen setup and walkthrough: [`pywidget/docs/design/ide/home-setup.md`](home-setup.html), 55 ids. **Held:** #141 did not approve "the Home Screen setup walkthrough", and the steps wait on Idris's Simulator hand run (CHECK rows).
- Project save: `project-save.md` s5 (`st.name` "[file] is a name a widget keeps for itself; rename it", `vo.stale.sent`) and the rest of s7. **Approved 2026-11-16.**
- Words iOS shows outside PyWidget, [`pywidget/docs/design/states/state-spec.md`](state-spec.html) s9: the 15 ids in its table (`picker.intent.title` "Choose a widget" and the rest), the parameter labels and the six phrases. **Approved 2026-11-16.**
- Widget cards, state-spec: s3.1 the too-big card ("Too big to draw", "Script ran fine", "Tap to open", "Its view is more than a widget can hold in memory.", "Details in Activity", "What to do", steps 2 and 3, "Too big", its VoiceOver line), **approved 2026-11-16** except step 1. s3.2 the Pro card ("Needs Pro", "Tap to open"), **approved 2026-11-16** except its VoiceOver line. s3.3 ("Taps off"): its words follow the rule and are **approved 2026-11-16** as words; the design itself stays NOT APPROVED in state-spec for its own open points (glyph, route, the s4.1 branch). The unset card ("Choose a widget"; "Touch and hold, then Edit Widget"; "Touch and hold this widget, then tap Edit Widget."; "Choose"): the six visible rows **approved 2026-11-16**; its two VoiceOver lines break the rule.
- Bound-field errors: [`pywidget/docs/design/bound-fields.md`](bound-fields.html) s11: T-2461 ruled their wording and T-2463 applied it on Pernille's branch with the DRAFT markers off. Nothing left on this card.
- Pro (s5.7): approved with the Pro screen (approved.md item 4, words in pro-strings.json). Not this card's; see the note at the end.

## Breaks the voice rule (own card: T-4746)

Six strings on this card. Each writes the product's name "pywidget" in lower case; the rule says "PyWidget". Rewording each inside the rule needs no Investor card (entry 8: "new ones written the same way need no card").


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Breaks the voice rule (own card: T-4746), scrolls sideways" data-n="1" style="--tw:886px" markdown="1">

| # | Where | String | Reason |
|---|---|---|---|
| 1 | Gallery `add.home2` (spec s9.11) | Search for pywidget and add the widget. | "pywidget", not "PyWidget" |
| 2 | Gallery `add.lock2` (spec s9.11) | Tap the widget area and choose pywidget. | "pywidget", not "PyWidget" |
| 3 | Too-big card, systemLarge step 1 (state-spec s3.1; state-tokens.json `too_large.steps`) | Open it in pywidget | "pywidget", not "PyWidget" |
| 4 | Pro card VoiceOver (state-spec s3.2; state-tokens.json `pro_card`) | {name}. Needs Pro. Double-tap to open in pywidget. | "pywidget", not "PyWidget" |
| 5 | Unset card VoiceOver (state-spec <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> 2026-10-31; state-tokens.json `unset`) | pywidget. Not set to a widget yet. Touch and hold, then choose Edit Widget. Double-tap to open pywidget. | "pywidget", twice |
| 6 | Unset card VoiceOver, Lock Screen (state-tokens.json `unset_lock`) | pywidget. Not set to a widget yet. Double-tap to open pywidget. | "pywidget", twice |

</div>


Same fault, outside this card's sets, found while checking state-tokens.json and folded into T-4746: `update.detail` "Needs a newer pywidget", `update.inline` "Update pywidget", `first_draw.tap` "Open pywidget to draw it", and the `update` and `first_draw` VoiceOver lines. Strings 4 to 6 and two of these five (`first_draw.tap` and the `first_draw` VoiceOver line) are drawn today: the widget reads state-tokens.json, and WidgetPlacementTests, ChooseCardLockVoiceOverTests and FirstDrawCardTests assert the lower-case text. String 3 and the other three of the five (`update.detail`, `update.inline`, the `update` VoiceOver line) are bundled for cards not yet built, and no Swift reads them yet (corrected T-4886; the first line said they all ship today).

- **Fixed (T-4746, Maren, 2026-11-17):** all eleven now write the name "PyWidget" and change nothing else: the same words, the same order, the same lengths (`update.inline` "Update PyWidget" is still 15 characters). Strings 3 to 6 and the five are fixed in state-tokens.json, and where state-spec.md quotes them (s3, s3.1, s3.2, s9); the 2026-10-25 8:08 PM ruling's own words, quoted in s3.2 and in the ruling's section, stay as written. 1 and 2 are fixed in draw_gallery.py and spec s9.11. Strings 3 to 6 and the five are cleared under the rule. `add.home2` and `add.lock2` now pass the rule but stay held with the other four add steps (below). The three test files assert the new text, and the Choose card's Lock Screen line and the first-draw tap line are now asserted too. Code identifiers, bundle IDs, file paths and the `pywidget://` scheme are untouched.

## The name in the premade widgets' own lines and the Settings pages (T-4886, Maren, 2026-11-18)

Found in Idris's review of T-4746 (M1, L3). These lines wrote the name "pywidget" in lower case on the Home Screen, the Lock Screen and in the app. Each changes the case of the name and nothing else, except where the line said "the app", which the voice rule forbids (entry 8: "calls the product PyWidget, never the app"). All are cleared under the rule; no Investor card is needed. Code identifiers, module names, bundle IDs, file paths and the `pywidget://` scheme stay lower case.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The name in the premade widgets&#x27; own lines and the Settings pages (T-4886…, scrolls sideways" data-n="1" style="--tw:1000px" markdown="1">

| # | Where | String now | Change |
|---|---|---|---|
| 12 | Habits, no habits yet (`habits.py`; also the bundled first render `first-renders/habits.json`) | Add a habit in PyWidget. | case |
| 13 | Countdown, no events (`countdown.py`; also `first-renders/countdown.json`) | Add a countdown in PyWidget. | case |
| 14 | Sun, no place set (`sun.py`) | Choose a place for sunrise and sunset in PyWidget. | case |
| 15 | Altitude, location off and no fix (`altitude.py`, two lines) | Allow location for PyWidget to see altitude. / Open PyWidget once to take a fix. | case |
| 16 | Distance, no places, location off, no fix (`distance.py`, three lines) | Save a place in PyWidget. / Allow location for PyWidget to see distances. / Open PyWidget once to take a fix. | case |
| 17 | Shortcuts, empty and the Edit link (`shortcuts.py`, two lines) | Pick shortcuts in PyWidget. / Edit in PyWidget | case |
| 18 | GitHub, no repository (`github.py`) | Choose a repository in PyWidget. | case |
| 19 | World clocks, hints, empty, VoiceOver (`clocks.py`, four lines) | Open PyWidget for times / Offsets from here. Open PyWidget for times. / Pick cities in PyWidget. / World clocks, times paused. {cities}. Open PyWidget for times. | case |
| 20 | Launcher, no apps (`launcher/_launch.py`) | Add apps in PyWidget, then pick this widget. | case |
| 21 | Gallery "Uses" lines of the six launcher looks (`launcher/catalog.json`) | The apps you save in PyWidget ... | case |
| 22 | Settings page, widget settings unreadable, not saved, from a newer version (`SettingsPage.swift` `page.unreadable`, `page.cantsave`, `page.newer`) | PyWidget couldn't read this widget's settings, so it changed nothing. / PyWidget couldn't save this change. Try again. / These settings come from a newer PyWidget. Update PyWidget to change them. | case; in `page.newer` also "the app" becomes "PyWidget" |
| 23 | Settings page, location and city list (`page.loc.off`, `page.sun.cur`, `page.sc.foot`, `page.nocities`, `page.loc.nofix`) | Location is off for PyWidget. / Uses where this iPhone was when PyWidget was last open, ... / ... PyWidget can’t see your shortcuts to check it. / PyWidget couldn't read its city list. Reinstall PyWidget to get it back. / PyWidget couldn't find where this iPhone is. Try again outside or near a window. | case; in `page.nocities` also "the app" becomes "PyWidget" |
| 24 | Acknowledgements intro (`Acknowledgements.swift`, `Localizable.xcstrings`, `set.ack.intro`) | PyWidget is built on open-source software. Thank you to the people who wrote it. | case (it also started a sentence in lower case) |
| 25 | Steps, Motion & Fitness off (`steps.py`, the empty-state line) | Turn on Motion & Fitness for PyWidget in Settings. | case |

</div>


"Add a habit in PyWidget." and "Add a countdown in PyWidget." are the lines the two bundled first renders draw before PyWidget's first open. `check_states.py` now fails on any `copy` or `voiceover` value in state-tokens.json that writes the name in lower case (a scheme, module or file name is not copy), and `test_choose_card_lock_voiceover.py` adds two mutants (a lower-case name in `voiceover`, one in `copy`) and one false-positive guard (`test_code_names_are_not_copy`).

Row 25 and two more, T-4895 (Maren, 2026-11-28, from Idris's review of T-4886, M1 and L1): the Steps line was the one premade line T-4886 missed, so it is row 25 and cleared under the rule like the rest. Two strings outside the widgets also wrote the name in lower case and now read "PyWidget", case only: the Console note "the %s package built into PyWidget is used instead." (`runner.py`, DRAFT words; `test_runner_t0632.py` asserts it) and the update-card mockup's first step "Open PyWidget" (`draw_states.py`; the sheets `states-small`, `states-medium`, `states-large`, `states-xl`, `states-lock` and `states-too-large` and `qa.json` are redrawn). `test_name_case_in_copy.py` no longer exempts the Steps line (`KNOWN_OPEN` is empty).

Corrected T-4896 (Maren, 2026-11-23, from Idris's review T-4889, L2): rows 22 and 23 first said "the app" became "PyWidget" in all eight strings. It did in two, `page.newer` and `page.nocities`; the other six changed the case only. This paragraph first named one first render of two, and counted three mutants where there are two and a false-positive guard.

**What guards these lines (T-4896).** `check_states.py` reads only state-tokens.json. `pywidget/tests/a11y/test_name_case_in_copy.py` (host suite a11y) runs a widened form of its pattern over the rest: every string literal in `widgets/premade/` and `widgets/premade/launcher/` outside docstrings (rows 12 to 20), the `uses` and `caption` lines in `launcher/catalog.json` (row 21), the `page.*` table in `SettingsPage.swift` (rows 22 and 23), `settings-strings.json` and the keys and values of `Localizable.xcstrings` (row 24), and state-tokens.json's `copy` and `voiceover` tables again. It flags "pywidget", "pywidgets" and "Pywidget", and "pywidget:" too, which check_states.py lets through; it spares the `pywidget://` scheme, module ids, paths, identifiers and hyphenated tags (`pywidget-run`, `#pywidget-cities`). Each source has a mutant that plants a lower-case name in its real text. One string is exempt by name while its own line is open: the Steps line "Turn on Motion & Fitness for pywidget in Settings." (`steps.py`), open under T-4895; once that lands, the entry in the test's `KNOWN_OPEN` exempts nothing and is to be removed.

## T-0510: the words Shortcuts and Siri show from the Run intents (T-7647, Maren, 2026-12-07)

Source: `pywidget/ios/App/Intents/RunScriptIntents.swift` at b22bc1bec9, the strings marked DRAFT (C51) there. Not on this card: `proPremade` (row 40(a) and Ines's R3 ruling fix it), the six older App Shortcut phrases and the intents' titles and descriptions (approved 2026-11-16, state-spec s9). All the words below are read against the voice rule (`creative/approved.md` entry 8); each one approved or rewritten here follows it, so none needs an Investor card. Idris puts the rewritten words in; until he does, the Swift keeps its DRAFT marks.

**What I compared against.** Apple's two Human Interface Guidelines pages already saved under the #59 B ruling: Siri (`research/inbound/apple/developer.apple.com/design_human-interface-guidelines_siri.md-5d072521.html`) and App Shortcuts (`..._app-shortcuts.md-1eeacf13.html`), both fetched 2026-11-02 11:44 PM ET, signed out. They cover what this step needs, so I fetched no new page. Four of their points decide rows below, in my words: a response says clearly what happened and is as short as it can be; the spoken words stand alone, with no screen to lean on; a response leaves out the app's name, because the system already says which app is answering; an App Shortcut's values are ones a person can say without seeing the list. I did not hear Siri say these words on a device or the Simulator; that check is not done.

**One reading, added for these words.** The voice rule says to call the product "PyWidget". Apple says to leave the app's name out of a response. Both hold if PyWidget is never the subject of a sentence (Siri and Shortcuts already show the app), and is named only as the place where the person does the next step ("Open PyWidget ..."). Rows 26, 29 and 33 lose the name for this reason.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: T-0510: the words Shortcuts and Siri show from the Run intents (T-7647, Maren…, scrolls sideways" data-n="1" style="--tw:1404px" markdown="1">

| # | Where | Draft | Decision | Words now | Reason |
|---|---|---|---|---|---|
| 26 | `ShortcutRunError.noSuchScript` | PyWidget has no script named [name]. It may have been deleted. | rewrite | There's no script named [name]. If it was renamed or deleted, choose a script again in Shortcuts. | The name came out (the reading above). A script is keyed by its name, so a rename breaks a shortcut as a delete does (the ScriptEntity comment says so); the line now says both and the next step. "Shortcuts" is written in title case and plural, as Apple asks. |
| 27 | `noCode` | The script [name] has no code saved yet. | rewrite | The script [name] has no code yet. Write its code in PyWidget, then run it again. | Said what happened and stopped, where there is something to do. "saved" added nothing. |
| 28 | `pythonUnavailable` | Python couldn't start: [why]. Open PyWidget and try again. | rewrite | Python couldn't start. Open PyWidget, then try again. | [why] is the Swift error's own description (`"\(error)"`), a type name and its fields, which is not plain words and which Siri would read out. It belongs in the run log, not in the spoken line. |
| 29 | `busy` | PyWidget is already running a script. Try again when it finishes. | rewrite | A script is already running. Try again when it finishes. | The name came out. "A script", not "Another script": the one running can be the same script, started by its widget. |
| 30 | `stuck` | This script is stuck in native code and can't be stopped. Quit and reopen PyWidget to run Python again. Your files are saved. | rewrite | Python is stuck and can't be stopped. Quit and reopen PyWidget to run Python again. Your files are saved. | A Shortcut run is refused with `stuck` when an earlier run is stuck (bridge contract s5), so "This script" can name the wrong script. The console's stuck banner keeps its own words: there the script is the one on screen. "native code" is cut to keep it short; the console banner keeps it. |
| 31 | `timedOut` | The script ran longer than [s] seconds and was stopped. | approve | (as drafted) | Says what happened. There is no one step that fixes it, so it stops there, as the T-4671 reading allows. |
| 32 | `failed` | The script failed: [why] | rewrite | The script failed: [why]. With no [why]: The script failed. Then, only for a script the person wrote (not a premade) whose own code ended the run (`error`, `syntax_error`, `exit` with a code other than 0): Open it in PyWidget to fix it. | Ends with a full stop (left out when [why] already ends in ".", "?" or "!"). [why] is the error's type and its message (`RunScriptIntents.swift` `result`, the `default` case). Its one built-in reason, "the run ended without an outcome", becomes "it ended without a result": "outcome" is the bridge's word, not a person's. "it exited with code [n]" is approved. Pernille's L4 on 4d1d9195ad: when the record has no error, the code says the bare status word (`?? outcome.status`), such as "syntax_error" (the runner sends a syntax error with no error, only its place) or "internal_error"; a code word is not plain words, so the line stops after "failed." The next step is said only where it is true: a premade's bundled file cannot be edited (the Gallery's Get makes a separate copy, which is then the person's own script), and a run that ended outside the script's code (no result, `internal_error`) is not the person's to fix, so there the line says what happened and stops, as row 31 does. |
| 33 | `proUnchecked` | PyWidget couldn't check Pro just now. Try again in a moment. | rewrite | Couldn't check Pro just now. Try again in a moment. | The name came out. It still never says that Pro is off (T-4653's point). |
| 34 | `notInThisCopy` | This script can't run in this copy of PyWidget. | approve | (as drafted) | The fact and nothing else, as T-4654 asks. PyWidget is not the subject here. |
| 35 | `ShortcutRun.nothingPrinted` | The script finished without printing anything. | approve | (as drafted) | Cleared by the voice rule (`creative/approved.md` entry 8): it says what happened, and there is nothing to do. "finished" tells them it ran without an error. Corrected (Pernille's L5 on 4d1d9195ad): this row first said these were the Run screen's `empty.body` words, approved 2026-11-16. They are not: run-screen.md ([`ide/run-screen.md`](run-screen.html), line 69) marks `empty.body` DRAFT, and it has a second sentence, "Text from print() shows here.", which points at a screen Siri does not have, so it stays out of this line. The first sentences match, but the Run screen's Swift does not draw `empty.body` today. |
| 36 | The spoken short form (`ShortcutRun.spoken`) | The first 3 lines that hold anything, at most 200 characters, cut at a space, "…" when cut | approve | (as drafted) | Short enough to hear, and it stands alone. The whole output stays the action's value, so a shortcut that needs all of it still gets it. The "…" shows on screen, but heard aloud it most likely says nothing, so a listener may not learn the output was cut (not checked by ear). Words saying so would make every long result longer, so I left them out. |
| 37 | App Shortcut phrase | Run [script] in [PyWidget] | approve | (as drafted) | Short, one value, the app's name included, as Apple asks. It works only if [script] is a name a person can say: row 39. |
| 38 | App Shortcut phrase | Run [script] with [PyWidget] | approve | (as drafted) | The natural variant of row 37. The same condition applies. |
| 39 | `ScriptEntity.title` (and its `displayRepresentation`) | A widget's id, or "[project]/[file]" | rewrite | The rule below | Pernille's L3 on 9a8c10bb65: "Tips/main.py" is not something anyone says aloud, so "Run Tips/main.py in PyWidget" can't be spoken. A widget's id has the same fault: a project's widget is keyed "[project ID].[output]", the long key Edit Widget showed before T-4476. |

</div>


**How a script's title reads (row 39, Pernille's L3).** The title is what a person says after "Run". It is also what the Shortcuts picker shows, and what rows 26 and 27 put in for [name].

- **A project script.** The project's name, then the file's name without ".py": "helper.py" in Tips is "Tips helper". The file that opens with the project, `main.py`, is the project's name alone: "Tips". In both names "_" and "-" read as spaces: "daily_quote.py" in Tips is "Tips daily quote". The letters' case is kept as written.
- **A widget.** The name Edit Widget already gives it (`WidgetChoice`: a premade's title, an own widget's drawn name, "[name] ([key])" when it shares a premade's title, else its key). Not `WidgetID.printable(id)`.
- **Subtitle.** A project script's exact path, "Tips/helper.py"; a widget's is "Widget". When two scripts share a title (the widget "Tips" and the project Tips), Siri and the picker ask which one, and the subtitle tells them apart.
- **Typing finds it.** `ScriptQuery.entities(matching:)` matches the title as well as the path, so "Tips helper" typed into the picker finds it (today it matches only "Tips/helper").
- **The id does not change.** The shortcuts people have already made keep working. A stale project id still gets its title from its own two names, so row 26 can say it.
- `typeDisplayRepresentation` "Script" is a one-word label and needs nothing.

**For Idris, with the code.** Three docs quote row 29's old words and change with it: [`pywidget/docs/design/bridge-contract.md`](bridge-contract.html) (the `run` row's `busy` cell and the `busy` record row) and [`pywidget/app-guide-09-what-you-can-build.md`](app-guide-09-what-you-can-build.html) ("Limits."). The bridge contract's stuck banner (s5) is the console's text and stays. Pernille's L2 (the dialog's words are untested, T-7685) is the place to assert rows 35 and 36.

## T-0866: the two stale-widget lines, row and console: approved (T-8095, Maren, 2026-12-10)

Source: [`pywidget/docs/design/ide/spec.md`](ide-spec.html) s11.13 (`st.main`) and [`pywidget/docs/design/ide/project-save.md`](project-save.html) s1 case 4 and the strings table at the end of s3 (`con.refresh.fail`; line 77 above calls that table "s5"). Both are built with DRAFT marks: `con.refresh.fail` is `ConsoleModel.refreshFailedLine` (`pywidget/ios/App/PyWidgetApp.swift`), and `st.main` reaches the console through `sayMainImport` there, with Idris's interim words, after `WidgetScriptSave.mainImport` finds the import (`pywidget/ios/App/Projects/WidgetScriptSave.swift`, case 4). The row's `st.main` is not built yet. I read both against the voice rule (`creative/approved.md` entry 8). Each line below follows it, so none needs an Investor card. Idris swaps the words in; until he does, the Swift keeps its DRAFT marks and `documents/app/project-save.md` stays as it is.

*Status (Idris, 2026-12-12; Pernille's L2 on the T-0866 slice):* the words below are in. Since 1f4adb8de5 (main, 2026-12-11) `refreshFailedLine` and `mainImportLine` say them with no DRAFT mark, and `documents/app/project-save.md` carries them. The row's `st.main` is not built yet. What the paragraph above asked for is done in 1f4adb8de5: `testAFailedRefreshAtABoundaryIsSaidOnceUntilARefreshWorks` and `testTheRefreshFailedLineNamesTheFileAndOnlyAScriptsFailure` (which pins the four variants) quote the new `con.refresh.fail` words, and `testASiblingThatImportsMainIsSaidOnce` quotes the new `st.main` console words; the "imports main." prefix checks still hold, and `documents/app/project-save.md` changed with them. The line numbers in Maren's paragraph are from bd18d6edc6 and have moved; the tests are named here instead.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: T-0866: the two stale-widget lines, row and console: approved (T-8095, Maren…, scrolls sideways" style="--tw:1500px" markdown="1">

| Key | Where | Draft | Decision | Words now | Reason |
|---|---|---|---|---|---|
| `st.main` | Widget row, warning; a tap opens the file at the import | A widget can’t import main.py; move that code to another file | approve | (as drafted) | It says what happened, then what to do, in plain words and sentence case. The semicolon and no full stop are the row's form, as in `st.clash`. The tap goes to the import, so the row doesn't need to name the file. Left as drafted, so `draw_projects.py`'s sheets need no redraw. |
| `st.main` | Console form, once per widget file while the import stands | Idris's interim words: [path], line [n], imports main. On the Home Screen, main is this widget's own script, [file], so that import can't reach main.py and the widget won't refresh. Import it from a file with another name. | rewrite | [path], line [n], imports main. A widget can’t import main.py, so [file]'s widget keeps its last picture. Move the code it uses from main.py to another file, and import that file instead. | The console can't be tapped, so it names the file and line, and keeps Idris's first sentence. While this line stands, `con.refresh.fail` is held back (Pernille's L1, 12-06), so this line is the only one that tells the person the widget didn't update; it says so. The row's own reason comes next. "Import it from a file with another name" could be read as renaming main.py, and did not say what moves where. "On the Home Screen, main is this widget's own script" is true, but it explains the runner rather than what to do, so I left it out to keep the sentences short. [file] is the widget's own file, so when helper.py is shared, each widget's line is different. |
| `con.refresh.fail` | Console, once per widget file until a refresh works | [file] reached its widget [id], but the widget's refresh failed: [Error] in [path], line [n]. The widget keeps its last picture until a refresh works. | rewrite | [file] reached its widget, but the refresh failed: [Error] in [path], line [n]. The widget keeps its last picture. Fix the error, then run or close the file to try again. | The draft said what happened and stopped, but there is something to do. Run and closing the file are both boundaries (spec s11.7 item 1), so after a fix either one sends the project and refreshes the widget. Saving at a pause in typing is not a boundary, so the line doesn't say "save". [id] came out. [file] is the widget's own file, and a file is one widget's, so [file] already says which widget. A project widget's id can be the long "[project ID].[output]" key, which is not plain words (row 39's reason). "until a refresh works" said the same thing as "keeps its last picture". |

</div>


**`con.refresh.fail`, its variants.** The Swift builds the line from status.json's `error_type`, `file` and `line`, and calls it for the outcomes `error` and `timeout` only.

- **No line:** "... but the refresh failed: [Error]. The widget keeps ..." (the rest as above).
- **No type:** "[file] reached its widget, but the refresh failed in [path], line [n]." or, with no line either, "... but the refresh failed." Never "An error" (the Swift's stand-in today, which puts a capital after the colon) and never a bare status word (row 32's reason).
- **`InternalError`** (ADR-007 am. 4: `start_failed`, so the script never ran; `WidgetBadge.couldNotRun`): "[file] reached its widget, but the refresh didn't start. The widget keeps its last picture." It stops there. Nothing in the person's code caused it, so "Fix the error" would be untrue, as with row 32's `internal_error`.
- **`timeout`:** *changed 2026-12-22, see "Second reading" below.* It was: as the main line, with [Error] "TimeoutError" and the line the run was in when it was stopped (`WidgetStatus.timeout`).

**For Idris, with the code.** In `WidgetScriptSaveTests.swift`, the assertions at lines 811 and 842 quote the old `con.refresh.fail` words, and line 743 quotes the old `st.main` console words. The prefix checks at 738, 862, 883 and 887 ("imports main.") still hold. Once the words are in, `documents/app/project-save.md` changes with them. I heard no line read aloud and ran nothing: this is a reading of the docs and the Swift at bd18d6edc6.

### Second reading: `con.part.notsent`, and the timeout form of `con.refresh.fail` (Maren, 2026-12-22)

Both follow the voice rule (`creative/approved.md` entry 8), so neither needs an Investor card. [file], [path], [n] and [reason] are filled in; every other character is as written.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Second reading: con.part.notsent, and the timeout form of con.refresh.fail…, scrolls sideways" style="--tw:1563px" markdown="1">

| Key | Where | Draft | Decision | Words now | Reason |
|---|---|---|---|---|---|
| `con.part.notsent` | Console, once per file and reason: a widget file other than the open one was refused at a boundary, or a refused one was retried | [file] didn't reach its widget [id] with its project's changes. [reason] | rewrite | [file] didn't reach its widget with this project's latest files. [reason] | [id] came out, as in `con.refresh.fail`: [file] already says which widget, the id can be the long "[project ID].[output]" key, and the reasons that are about an id name it themselves. "This project's ... files" is the Page's phrase ("The widget didn't get this project's files."), and it ends the two uses of "its" that meant two things. "Latest" says the widget is behind, and it stays true on a first send, where nothing has "changed". |
| `con.refresh.fail`, `timeout` | Console, the outcome `timeout` only | [file] reached its widget, but the refresh failed: TimeoutError in [path], line [n]. The widget keeps its last picture. Fix the error, then run or close the file to try again. | rewrite | [file] reached its widget, but the refresh ran out of time in [path], line [n]. The widget keeps its last picture. Make the code faster, then run or close the file to try again. | Ines is right that "Fix the error" reads oddly here. PyWidget stopped the run at its time limit (`RunResultSink`: "interrupted" with the budget's stop sent), so the code raised nothing and there is no error to fix. "Fix the cause" would leave the person to guess the cause. "Ran out of time" says it, and "Make the code faster" is what to do. "The code", not "that line": the line is where the run was when it stopped, and the slow part may be earlier. |

</div>


**`con.part.notsent`, no variants.** One sentence, then the reason as it comes. I read it with the reasons in `WidgetScriptSave.swift`, `ProjectSendPlan.Refusal`, `WidgetIDProblem` and `ProjectIndex` (`sameWidgetLine`, `widgetOwnerUnknown`).

- **[file] stays the subject.** Many reasons begin "Its project ...", "Its widget's folder ..." or "It keeps the New widget id ...", and there "it" is the file. "[file]'s widget didn't get ...", or a clause about the widget before the reason, would make "Its widget" mean the widget's widget.
- **Nothing about what the widget shows meanwhile.** "Keeps its last picture" is not true of every refusal: a widget never sent has no picture, and one with an older copy can still run that copy. "Didn't reach ... with this project's latest files" is true of all of them, and the Page doesn't say it either.
- **No next step of its own.** Where there is something to fix, most reasons say it ("rename it", "Pick another id") or make it plain ("over 1000 files"). A rename or a delete in PyWidget is itself a boundary, and so is leaving a file after an edit, so the send goes again without being asked. A general "then run or close the file" would also contradict `widgetOwnerUnknown` ("Close PyWidget, open it again, then try again.") and repeat `busyWhy` ("The next save sends it again.").

**`con.refresh.fail`, `timeout`, with no line:** "[file] reached its widget, but the refresh ran out of time. The widget keeps its last picture. Make the code faster, then run or close the file to try again."

**An `error` whose type is TimeoutError** (the script's own, from a slow `net.get` for example) keeps the main line and "Fix the error": there the code did raise it. So the Swift chooses by the outcome, `.timeout`, not by the type's name. The main line and its other variants do not change.

**For Idris, with the code.** `testAnUnlistableProjectSaysWhyAtADelete` and the "side.py didn't reach its widget tide" assertion in `WidgetScriptSaveTests.swift` quote the old `con.part.notsent`, and `testTheRefreshFailedLineNamesTheFileAndOnlyAScriptsFailure` quotes the old timeout line. With no [id], the same file refused for the same reason under a new id is not said again, which is what "once per file and reason" already promised. This is a reading of the docs and the Swift at d7e92afdbf; I built nothing and heard nothing read aloud.

## T-11929: the words around a widget nobody has made yet (Maren, 2026-12-22)

The card's own words are in `states/state-tokens.json` (`unset.none.*`) and ruled on in [`states/state-spec.md`](state-spec.html), "Ruling, 2026-12-22 (Maren, T-11929)", with the two widget descriptions in its s9. Three more strings were settled in the same step. Each follows `creative/approved.md` entry 8, so none needs an Investor card.

**1. "Widget · Home", the second line in Shortcuts: approved as built.** It says what kind of thing the row is, then which project it's in, with the "·" Edit Widget puts between a widget and its project. The project comes in only when the title alone doesn't say which widget it is. `ScriptNames.widgetSubtitle` (`pywidget/ios/App/Intents/RunScriptIntents.swift`) carries no DRAFT mark now.

**2. The console line when a file becomes another widget: words settled, not built.** `ConsoleModel.idChangeLine` (`pywidget/ios/App/PyWidgetApp.swift`) still says the widget's key, which starts with a project's long ID. Five open copies were editing that file on 12-22, so the change waits for a line of its own. [file] is the file's name; [was] and [now] are `WidgetNames.named(id).title` for the old and the new widget.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: T-11929: the words around a widget nobody has made yet (Maren, 2026-12-22), scrolls sideways" style="--tw:488px" markdown="1">

| Outcome | Names | Words |
|---|---|---|
| `moved` | differ | [file] is now the widget [now], not [was]. If [was] is on your Home Screen, touch and hold it, tap Edit Widget and choose [now]. |
| `moved` | the same | [file] is now a new widget, also called [now]. If [now] is already on your Home Screen, touch and hold it, tap Edit Widget and choose [now] again. |
| `left` | differ | [file] is now the widget [now]. The widget [was] keeps the script it had. |
| `left` | the same | [file] is now a new widget, also called [now]. The [was] from before keeps the script it had. |

</div>


A moved widget leaves a placed copy with no script, so its line says what to do, in the order a person does it. "Has no script until" said why and left the steps out.

**3. The control in Control Center with nothing to choose: it needs words, and they belong on the tile.** iOS draws the picker's empty list and takes no words from us. The tile before a choice says "Choose in PyWidget" (`ControlFace.unset`, `pywidget/ios/Widget/PyWidgetControls.swift`). That is wrong both ways: the choosing is done in iOS, not in PyWidget, and with no control made there is nothing to choose. Proposed: **Choose a control** when there is one to choose, **Make one in PyWidget** when there is none. Not approved and not built: I haven't seen either on a tile, and a control's title has little room. **Run Python** and **Python Switch** can also list nothing because of Pro (`WidgetControl.proAllows`), where "Make one" would be untrue, so that case needs its own words. It needs a line of its own, with the tile seen at its sizes. *Settled and built since (Maren's final words, built by Idris, T-12128, 2026-12-23): both strings stay, in `WidgetControl.Unset`. On iOS 18 to 26, Run Python, and Python Switch when the only switches run a function, say **Needs iOS 27**. Where only Pro is the reason the tile keeps "Choose in PyWidget": T-10025 ends that case. Nobody has seen any of them on a tile; if Python Switch's cuts "Make one in PyWidget", it is to say **Make a switch** (not built). The location widget's card, with its own list empty, says **No location widgets**; its rows are `unset.location.*` in `states/state-tokens.json`. That card and its rows went with the location kind (T-12879, 2026-12-25): there is one kind of widget now.*

## T-12237: three more widget problems on a project's screen: approved, not built (Maren, 2026-12-25)

`st.notsent`, `st.clash` and `st.fail` (spec s11.13) take the place and the badge `st.main` has (spec s11.4, "`st.main` on today's widget cards"). Each follows `creative/approved.md` entry 8, so none needs an Investor card. "The row" is the widget's Last runs row; "the card" is its row in the parts list, which carries the badge. This is a reading of the docs and the Swift at 487f225ca1; I built nothing, and heard and saw nothing.

**1. The words, on the row.** [file] is the widget's own file by its name, [other] the other file's, and [path] the file under the project. A `main.py` in status.json's `file` is [file], as in the console. Apostrophes are straight, as in the console and in the reasons.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: T-12237: three more widget problems on a project&#x27;s screen: approved, not built…, scrolls sideways" style="--tw:1281px" markdown="1">

| Key | Draft | Words now | Glyph and colour | A tap opens |
|---|---|---|---|---|
| `st.notsent` | Not sent: [reason] | [file] didn't reach its widget with this project's latest files. [reason] | `exclamationmark.triangle.fill`, `statusWarning` | [file] |
| `st.notsent`, no reason | (none) | [file] didn't reach its widget with this project's latest files. Open [file], then close it to try again. | the same | [file] |
| `st.clash` | Same id as [file] in [project]; the later save wins | [other] has the same widget id, so it can replace this widget's code. Give Widget() in [other] an id of its own. | the same | [other] |
| `st.fail` | Last refresh failed: [Error], line [n] | The last refresh failed: [Error] in [path], line [n]. Fix the error, then run or close the file to try again. | `xmark.circle.fill`, `statusDanger` | [path] at line [n] |

</div>


`st.fail` shows exactly when the card says "Failing" (`ProjectListing.failure`), unless a line above it in section 2 shows. Its forms, by status.json:


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: T-12237: three more widget problems on a project&#x27;s screen: approved, not built…, scrolls sideways" style="--tw:690px" markdown="1">

| status.json | Words | A tap opens |
|---|---|---|
| `error`, no line | The last refresh failed: [Error]. Fix the error, then run or close the file to try again. | [file] |
| `error`, no type | The last refresh failed in [path], line [n]. Fix the error, then run or close the file to try again. | [path] at line [n] |
| `error`, neither | The last refresh failed. Fix the error, then run or close the file to try again. | [file] |
| `error`, `NoTree` | The last refresh failed: it drew no widget. Fix the code, then run or close the file to try again. | [file] |
| `error`, `schema_error` | The last refresh failed: PyWidget couldn't read what it drew. Fix the code, then run or close the file to try again. | [file] |
| `timeout` or `stuck` | The last refresh ran out of time in [path], line [n]. Make the code faster, then run or close the file to try again. | [path] at line [n] |
| `timeout` or `stuck`, no line | The last refresh ran out of time. Make the code faster, then run or close the file to try again. | [file] |
| `error`, `InternalError` | The last refresh didn't start. | the widget's Activity |
| `killed` | The last refresh was cut off before it finished. | the widget's Activity |

</div>


- **`st.notsent` is the console's sentence,** `con.part.notsent`, letter for letter, so the two can share one string. "Not sent: Its project has over 1000 files." put a capital after a colon, and the reasons need [file] before them: their "It" and "Its" are the file. The console's two sources are the same refusals (`widgetRefused`, `partRefusals`).
- **No reason:** the reason lives in memory only, and status.json keeps just the time (`send_refused_at`). After a relaunch the line shows when that time is there **and** the widget's folder is behind the file (`isBehind`). Both, because either alone can be true of a widget that has its latest files or was never refused. Closing [file] is a boundary, so the send goes again; if it is refused again, the reason is known again. A widget refused before it ever had a folder has no `send_refused_at`, so after a relaunch it says nothing until the next send.
- **`st.clash` names one file of this project.** "The later save wins" is no longer so. A widget output is sent by the index's key, not its `Widget(...)` id, and each output's key is its own. What can still happen: another top-level file, usually a copy, whose own id is that key. It is sent to the same folder, and the widget's own file goes back at a boundary that finds the folder behind. So "can replace", with no promise of which stands. Changing the id in the widget's own file changes nothing, so the line names the other file as the one to change. [project] came out: another project's file with the id is refused (`sameWidgetLine`), so it can't touch this widget. With two such files, the first by name is named; the next shows once that one is fixed.
- **`st.fail` gained [path] and the next step.** The error may be in `helper.py`, and the row's own lines above give the message but not the place. The last two forms have nothing for the person to fix, so they say what happened and stop.
- **Long parts are never cut.** A long name, path, error type or reason wraps, with no line limit, as `st.main` does: the name is what the person has to find. A tap on a [path] that is no longer a file in the project opens [file], with no line.

**2. One at a time.** The row and the card show the first of these that is true, and nothing of the others. Fix it, and the next one shows.


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: T-12237: three more widget problems on a project&#x27;s screen: approved, not built…, scrolls sideways" data-n="1" style="--tw:473px" markdown="1">

| Order | Key | Why it comes before the next |
|---|---|---|
| 1 | `st.notsent` | The widget is on older files, so whatever is said about those files may be fixed already, and no other fix arrives until this one does. |
| 2 | `st.clash` | The code in the widget may be the other file's, so its import or its error may be too. |
| 3 | `st.main` | The error that import raises names nothing useful (project-save.md s1). |
| 4 | `st.fail` | Last: the files arrived, they are the right ones, and they ran. |

</div>


The card's "Failing" tag keeps its own rule and stays while the last run failed, whichever line shows.

**3. When each goes,** at the next reading of the project's screen:

- `st.notsent`: when a send of [file] goes in. A send refused for another reason changes the reason.
- `st.clash`: when no other top-level file is sent to this widget's key: its id changed, or it was deleted or made another widget's file.
- `st.fail`: when a refresh works (status.json `ok`). A good send alone doesn't clear it, since the new files haven't run yet.

**4. VoiceOver.** The row's line is one button: "[widget title], [the words]", as `st.main` reads. None of the three has a value, because the file and line are already in the words. No hint. The card's label ends with the same words after a space; when they are `st.fail`'s, the word "Failing" comes out of that label, so the failure isn't said twice. The tag stays drawn. The glyph and the badge stay hidden.

**For Idris, with the code.**

- One value for the row, the card and the badge (which problem, its words, its glyph and colour, its tap), so the two places can't disagree. Read it off the main actor with `readMainImports`; the refusals come from every window's model.
- The clash check is `WidgetScriptSave.sendKey` over the project's other top-level `.py` files, compared by `WidgetID.key`. `sendKey` records nothing.
- Identifiers: `project.notsent.<output>`, `project.clash.<output>`, `project.fail.<output>`; `project.main.<output>` stays.
- The Builder's Setup draws the same Last runs row (`BuilderSetupPanel.swift`, not among this task's Targets). It should say the same line; add that file, or give it a line of its own.
- One test beyond the board line's: after [other] gets an id of its own, the widget still has its own file's code. An id change can take the old folder with it (`owned`), and our line is what asks for that change.
- Contrast on `bgSurface`, by script, over the six themes in `ThemeColors.swift`: `statusDanger` 5.56:1 at the lowest, `statusWarning` 11.02:1.

## Held (not cleared, not breaking)

- **Cleared 2026-12-27** (#462, section 2): `add.home1`, `add.home2`, `add.home3`, `add.lock1`, `add.lock2`, `add.lock3` (Gallery add sheet). What follows is how they stood until then. Ines ruled on 11-23 (ops/board_notes/T-5708.md) that the six count as the Home Screen setup walkthrough #141 did not approve, so they stay held until the Investors approve them (Commandment 4, creative identity). Request drafted, not yet posted: ops/requests/t5708-add-steps-card.md.
  Checked against iOS's own add flow on the iPhone 17e Simulator (T-5708, Maren, 12-03; screenshots in `ops/evidence/T-5708/`). What it showed: touch and hold an empty part of the Home Screen, and the top-left button, read by VoiceOver as Edit, is drawn as an icon; it opens Add Widget, Customize, Edit Wallpaper and Edit Pages. Search finds PyWidget, and its page opens on Python location widget (only the person's own widgets that use location, never a Gallery item), with Python widget a swipe away. A placed widget's touch and hold has Edit Widget, which opens a Widget row that lists the choices. On the Lock Screen, touch and hold shows Customize, which opens the Lock Screen editor directly, with no choice between Lock Screen and Home Screen; the empty widget area reads Add Widgets; PyWidget's page opens on Python location widget too; tapping the placed widget opens the same Widget row.
  Corrected inside the voice: `add.home1` "Touch and hold the Home Screen, tap Edit at the top left, then Add Widget." (was "..., tap Edit, then Add Widget."); `add.home2` "Search for PyWidget, swipe to Python widget, then tap Add Widget." (was "Search for PyWidget and add the widget.", which adds the location widget, where no Gallery item can be chosen); `add.lock2` "Tap Add Widgets, choose PyWidget, swipe to Python widget, then tap a size." (was "Tap the widget area and choose PyWidget."). `add.home3`, `add.lock1` and `add.lock3` match what iOS shows and are unchanged.
- `home-setup.md`, all 55 ids (section 6).

## Note for Ines: approved Pro words that the newer rule would not pass

Approved with the Pro screen on 2026-10-28 (item 4), so not cleared or blocked here: `eyebrow` and `e.settings` "pywidget Pro"; `row.refresh.l` "... with the app closed. iOS decides when."; `row.packages.l` "Bundled in the app, ..."; `free.all` "... when you open the app or a Shortcut runs". Rewording them inside the voice needs no card, but changing approved words is your call.

## What Ines decides

1. Whether class F needs no card (my reading: none). *Answered by #141: one-word labels need none.*
2. Whether to send the voice once (section 1 and 3 as samples) rather than 200+ strings. *Done: #141, approved 2026-11-16.*
3. Holding home-setup.md until the hand run. *Still held; #141 did not approve the walkthrough.*
4. The "app" fixes in sections 1 and 2 before the card goes. *Done in T-1147.*
5. *New (T-4671):* the three readings under "How the rule was read", the held add steps, and the approved Pro words above. *The add steps: answered by #462, approved 2026-12-27.*
{% endraw %}

</div>
