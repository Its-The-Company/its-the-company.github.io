---
layout: "default"
title: "Widget states v0: error badge, stale mark, error card, update card, locked premade tile"
section: "documents"
description: "A failed run also means old data, so the badge outranks the stale mark. Never a blank widget."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/state-spec.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 4 · Sun Oct 25</span><span><code>pywidget/docs/design/states/state-spec.md</code></span></div><h1>Widget states v0: error badge, stale mark, error card, update card, locked premade tile</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-10-25. Status: **proposal** (<span title="Commandment 51: the Investors approve every visual before it ships.">Commandment 51</span>; nothing approved). Source: PROPOSAL-002 s5 (error states on the widget) and s6 (premades: live preview, Pro lock, source after purchase). Direction A shown; every colour is a role from `../tokens.json`, so direction B is a token swap.

Files (all in this folder):
- `draw_refresh.py`, `states-refresh.png`, `refresh-qa.json`: s10 Refresh and age (T-1434, draft C51).
- `state-tokens.json`: priority, slot geometry, SF Symbol names, role per mode, surfaces per family, copy strings, VoiceOver strings. Single source for the drawings and for the build.
- `draw_states.py`: draws the six sheets and writes `qa.json`. Imports the shared widget drawings from `../mockups/draw.py`. Headless Chromium, no image model.
- `check_states.py`: runs `../check_tokens.py` (336 pairs, 0 fails), then 71 state pairs (60 token pairs, 11 mockup approximations), 0 fails, plus the copy rules of s3.1 and s3.2, the stale rule of s1 (`>=`, absent means never) and "Double-tap" in every VoiceOver string. Closest: vibrant white 0.66 on the accessory background, 5.30:1.
- Sheets (1x, 1,595,639 B for the first six): `states-small.png`, `states-medium.png`, `states-large.png`, `states-xl.png`, `states-lock.png`, `gallery-locked.png`. Added 2026-10-25 21:10: `states-too-large.png` (297,270 B) and `states-pro-card.png` (177,330 B), every family and every surface mode on one sheet each (`draw_states.py too-large`, `draw_states.py pro-card`; a one-sheet run now merges into `qa.json`). `qa.json`: 0 clipped, 0 truncated, 0 off canvas, 0 text over text, 0 under 11 pt, 0 slot over text, 0 traceback text, 0 exception types on the Lock Screen; on the two new sheets also 0 Pro-card words outside the allowed set, 0 prices, 0 slots on a Pro card, 0 blame words on the too-large card, 0 text outside the accessoryCircular circle.

## 1. Which state shows

One state at a time; first match wins (`state-tokens.json` `priority`):


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. Which state shows, scrolls sideways" data-n="1" style="--tw:781px" markdown="1">

| # | State | Trigger (renderer) | Shows |
|---|---|---|---|
| 1 | Update card | tree `version` is not one this renderer reads | Card naming the update |
| 2 | Pro card | a Pro premade, and `entitlement.json` lacks its entitlement or is missing (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span> ruling item 3, ADR-007 7.1 row 2) | Card: lock, name, "Needs Pro", "Tap to open" (s3.2) |
| 3 | Error card | no good render in the App Group yet; **or** `render-fault.json` says `tree_too_large` | Card: "Script error", line, "Tap to open"; the too-large variant (s3.1) |
| 4 | Error badge | newest run failed, a last good render exists | Last good render plus badge in the slot |
| 5 | Stale mark | `stale_after` is set and `now >= sampled_at + stale_after` (at or after: ADR-007 7.1 row 5, chair line Ruling 3). Absent `stale_after`: never stale (ADR-007 7.4, chair line A1) | Last good render plus clock in the slot |

</div>


A failed run also means old data, so the badge outranks the stale mark. Never a blank widget.

**Stale needs its own timeline entry.** A widget only redraws at entries. The provider inserts one synthetic entry with `stale = true` at `T = sampled_at + stale_after`, wherever T falls among the entries, not only after the last one (ADR-007 7.4, S9); if T has already passed, the current entry is stale from the start. Without that entry the mark would wait for the next reload. The entry at T itself is stale, so the trigger is `>=`, not `>`; a `>` would leave it unmarked. If the synthetic entry ends up last, an `.atEnd` reload moves to T; that is the right moment to ask, not an extra reload (the 7.4 fixture asserts it). Closed by the ADR-007 chair line, Ruling 3 (Ines, 2026-10-25 9:08 PM), which answers the earlier question to Idris.

**Absent `stale_after` means never stale**, as the shipped DSL does: no synthetic entry, no clock. The honest default sits in the IDE's "New widget" template instead, which sets `stale_after=timedelta(minutes=30)` as the premades do (chair line A1; template line is Pernille's and Idris's).

**Pro card row.** Ruling 3's third delta (Pro card between the update card and the error card) was already in this table and in `priority` from the 8:08 PM ruling; `check_states.py` fails if it moves.

## 2. The corner slot (badge and stale mark, Home Screen families)

- 16 pt glyph, centre 14 pt from the top and trailing edges, so it sits in the default 16 pt content margin and never moves or covers the user's layout. QA: 0 slot-over-text in every family.
- 2 pt halo in the widget's own container background (full colour and accented). No halo in vibrant.
- Margins under 14 pt (some devices, StandBy): same size and position; it overlaps the content corner and the halo keeps it legible.
- Badge = `exclamationmark.circle.fill` (filled, heavy: act). Stale = `clock` (outline, light: information). Same slot, different weight, so they read apart in grey.
- **Note, 2026-10-26 1:51 AM ET (Maren, T-0144). Dark halo and placement.** The halo is a knock-out, not a fill: the card's own paint (the `widgetCard` gradient in dark, `bg.surface` in light), drawn at the card's own size and coordinates and masked to the 20 pt circle, so it is the card itself at that spot. d94d7339 fills the circle with `widget.card.start`, but the top-trailing corner is further along the 150° gradient, so the halo shows as a disc: rim contrast 1.68:1 (habits medium) and 1.45:1 (storage small) in dark, 1.51 and 1.34 in dark Increase Contrast. Knock-out: 1.01 in both, 1.00 in light (`draw_stale_slot.py`, `stale-slot.jpg`, `stale-slot-qa.json`). Full colour only: in accented and vibrant the system draws the ground, so no halo there (was "full colour and accented"). Correction to the first bullet: a 16 pt glyph centred 14 pt in reaches 22 pt (halo 24 pt), past the 16 pt margin, so content in the top-trailing 8 × 8 pt corner goes under the slot at the default margin too (habits medium: "of 21", 1 overlap; storage small: 0). The knock-out is what keeps both legible; it is not only for margins under 14 pt. Placement (Idris, T-0037): `.contentMarginsDisabled()` on the configuration; the tree padded by `@Environment(\.widgetContentMargins)`; the slot on the full-bleed frame, `.padding(.top, 6).padding(.trailing, 6)`. Clock colour `widget.onCard.secondary`, 4.77:1 or more on the card. Board line T-0160.
- Small: one tap target, so the badge is not separately tappable; the widget keeps the user's `widgetURL`, or opens the run log if the script set none. Medium and larger: the slot is a `Link` to the widget's Activity screen.
- **Note, 2026-12-07 (Maren, T-6757). The slot gives way to a refresh button.** A refresh button laid over the whole widget in the top right corner (every ready-made, test and new Builder widget, #325 c7141696226) shares that corner with the slot, and on Medium and larger their tap areas meet. The slot, badge and clock alike, then moves to the bottom right corner at the same geometry (centre 14 pt from the bottom and trailing edges); with both trailing corners taken, top left, then bottom left. The button never moves or hides. Full rule and the checks the build runs: pywidget/docs/how-it-works/screens.md, "The failure mark and the refresh button". Built 2026-12-07 (T-7686, Idris): `CornerMark.corner` in Shared/TreeView.swift; documents/app/widget-refresh-mark.md. QA at the new point: 0 slot over text in every Home Screen size of every ready-made and test widget (test_premade_refresh SlotKeptClear; Habits Large, Storage Small and Weather Medium and Large give their last row 8 pt on the right to get there); glyph contrast at the bottom right, dark on its bg.sunken ring 8.05:1 in every size (bare card 6.08 to 6.43:1), light 6.54:1 (CornerMarkCornerTests).

## 3. The cards (renderer-drawn)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3. The cards (renderer-drawn), scrolls sideways" style="--tw:804px" markdown="1">

| Family | Error card | Update card |
|---|---|---|
| systemSmall | glyph + widget name, "Script error", "Line 12", "Tap to open" at the bottom | glyph + name, "Update", "Needs a newer Amper", "Tap to open" |
| systemMedium | small composition left; right: exception type (mono, one line, tail truncation), "in trip.py", "Failing since 8:48" | right: "View tree v2", "This app reads v1", "Update in the App Store" |
| systemLarge | medium composition, then "Recent runs": 4 rows of time, glyph, "Failed", duration | medium composition, then "What to do": 3 numbered steps |
| systemExtraLarge | medium composition and the run list side by side, centred vertically | same with the steps |
| accessoryCircular | glyph, "Line 12" | glyph, "Update" |
| accessoryRectangular | glyph + "Script error"; "Line 12"; "Tap to open" | glyph + "Update needed"; "Needs a newer Amper"; "Tap to open" |
| accessoryInline | glyph + "Error, line 12" (14 chars) | glyph + "Update Amper" (12 chars) |

</div>


The whole card is the tap target: `widgetURL` to `pywidget://open?widget=<id>&line=<n>` (IDE at the failing line, ADR-001 "go to line"). The update card opens the app's update prompt.

**No traceback, anywhere.** No widget in any family shows the traceback or the exception message: messages can carry the script's data. The exception type and file name appear only on Home Screen medium, large and extra large. The Lock Screen is public, so its cards show the line number only (`check_states.py` and `qa.json` test both rules). The full traceback stays in the Activity screen.

### 3.1 Error card, `tree_too_large` variant (proposed copy, C51)

ADR-007 7.1 row 3 and 7.2: the extension's render rule (ADR-007 s6) refused the tree. The script ran and returned a valid tree; nothing in it failed. So the card says what happened and does not blame the script. Sheet: `states-too-large.png`.

- **Glyph:** `arrow.down.right.and.arrow.up.left.circle.fill` [recall, Idris confirms the name] in `status.warning`, never `status.danger`. Same colour family as the update card: both mean "nothing wrong in your code, one step to take". Accented: the glyph alone is accentable. Vibrant: white 1.0.
- **No line number, no exception type, no file name.** There is no failing line. Same position as the error card's words, so the card grammar holds.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3.1 Error card, tree_too_large variant (proposed copy, C51), scrolls sideways" style="--tw:484px" markdown="1">

| Family | Copy |
|---|---|
| systemSmall | glyph + name, "Too big to draw", "Script ran fine", "Tap to open" |
| systemMedium | small composition left; right: "Its view is more than a widget can hold in memory.", "Details in Activity" |
| systemLarge | medium composition, then "What to do": 1 "Open it in Amper", 2 "Show fewer rows or images", 3 "Run it to draw again" |
| systemExtraLarge | medium composition and the steps side by side |
| accessoryCircular | glyph, "Too big" |
| accessoryRectangular | glyph + "Too big to draw"; "Script ran fine"; "Tap to open" |
| accessoryInline | glyph + "Too big to draw" (15 chars) |

</div>


- **Tap:** the widget's Activity screen, where the app logs the fault as a run row on its next launch (ADR-007 7.2): `pywidget://open?widget=<id>&view=activity` (proposed; Idris names the route).
- **VoiceOver:** "{widget}. Too big to draw in a widget. The script ran fine. Double-tap to open its activity."
- **Step 2 is advice, not a promise.** The rule compares render cost with live headroom (ADR-007 s6), so a smaller view is the user's one lever; the card does not quote MB figures we have not measured.
- `check_states.py` fails if any too-large string says error, fail, crash or bug, or carries a line number. The QA in `draw_states.py` checks the drawn text the same way.

### 3.2 Pro card (proposed copy, C51)

Chair ruling 2026-10-25 8:08 PM item 3, ADR-007 7.1 row 2. A placed Pro premade whose entitlement is gone (refund, Family Sharing removed, restore on a new device not yet run). The app has stopped writing its timeline. Sheet: `states-pro-card.png`.

- **Home Screen, every family:** lock glyph, the premade's name (caption, `text.secondary`, <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> as on the other cards), "Needs Pro" (headline, `text.primary`), "Tap to open" (caption). Nothing else. Centred in the widget: this is a whole-widget state, not a report on a run, and centring tells it apart from the error cards in grey. Large and extra large stay mostly empty; that is the honest picture of a widget that is not running.
- **Lock Screen:** glyph and "Needs Pro" only (circular: glyph above the words; rectangular: one line at the top; inline: glyph + "Needs Pro", 9 chars). No name.
- **Never the last good render** (it would keep Pro content running unpaid), never blank, never a price, a currency, "Buy", "Unlock", "trial" or "subscribe" (App Review Guideline 4.4, pp. 35-36 of the #59 PDF: extensions "may not include marketing, advertising, or in-app purchases"; the widget extension is one, app-review-matrix.md rows 22 and 40; ruling item 3). No corner slot on a Pro card.
- **Glyph:** `lock.fill`. Full colour `text.secondary` (quiet, not an alarm: 3:1 checked in A and B, light and dark); accented: the glyph alone is accentable; vibrant: white 1.0.
- **Tap:** the premade's detail sheet (ruling item 3), which carries the offer in the app, not on the Home Screen. Small: `widgetURL`; medium and larger: the whole card is the target.
- **VoiceOver:** "{name}. Needs Pro. Double-tap to open in Amper." Same string on the Lock Screen. Aligned 2026-10-25 from the 8:08 PM ruling's "Tap to open in pywidget": the ruling decides placement and the card's visible words; its item 4 quotes the VoiceOver string as the delta to draw, and nothing in its reasoning is about the verb. VoiceOver activates with a double tap, and the other four card strings already say "Double-tap", so a bare "Tap" would teach the wrong gesture on one card. The visible word stays "Tap to open", as on every card, so no sheet changes. `check_states.py` now fails on any VoiceOver string that says "Tap" without "Double-". Ines can reverse it in one line of `state-tokens.json`.
- `check_states.py` fails if `pro_card` is not between `update` and `error_card` in `priority`, if any Pro card string (or its VoiceOver) carries a price or sales word, or if the Lock Screen string is more than the title. `draw_states.py` QA fails on any drawn word outside {name, "Needs Pro", "Tap to open"} (Lock Screen: "Needs Pro"), any price, any slot on a Pro card, and any text outside the accessoryCircular circle.
- **Note, 2026-10-26 12:16 AM ET (Maren, T-0062).** Citation: the bar above was "2.5.16" until now (CORRECTIONS P5). 2.5.16 says only that widgets "should be related to the content and functionality of your app" (p. 20); 4.4 is the rule that bars a purchase inside an extension. Design unchanged. The 8:08 PM ruling's own 2.5.16 bullet is Ines's text and is not edited here. Checked against the 12:05 AM ruling (5 free, 7 Pro, no Pro premade needs a permission): s3.2 holds. No Pro premade asks for a grant, so a Pro card never stands in for a "Location is off" state, and its tap opens the detail sheet with no prompt. Checked against Storage (premade 8, Pro; families small, medium, circular, rectangular; stale after 6 h; LOW SPACE under 10%): an unentitled Storage shows the Pro card, never its last render, LOW SPACE or the stale mark (`pro_card` outranks `stale` in `priority`); "STORAGE" (7 characters) fits the small name line; circular and rectangular follow the Lock Screen bullet. One mismatch, not redrawn: `states-pro-card.png` names its samples MOON (small), HOURLY WEATHER (medium), HABITS (large) and TODAY BOARD (extra large) (`NAMES` in `draw_states.py`). Only HABITS is in the 7 Pro. They are placeholders for name length, and the card's words do not depend on them. On the next re-render, take the names from the Pro set: STORAGE (small), WORLD CLOCKS (medium), HABITS (large), DAY PROGRESS (extra large). Re-rendered 2026-10-26 1:19 AM ET (T-0104): `NAMES` now STORAGE, WORLD CLOCKS, HABITS, DAY PROGRESS; `states-pro-card.png` 180,835 B, QA 0 faults.

### 3.3 Taps off: `failed.jsonl` at 100 (draft copy, NOT APPROVED, C51)

Maren, 2026-10-26 2:41 AM ET, T-0157. Answers the wording part of L5 s5.9 Q-T130-2 (chair note, Ines, 1:46 AM ET): at 100 rows every handler tap on the widget is refused, `queue` and live; ops-only actions still run; a refused `link` tap opens the app on the widget's failed rows. Draft UI text: it goes to the Investors with the next creative batch and is not approved. Sheet: `states-taps-off.png` (714,341 B, 1x), drawn by `draw_taps_off.py` (copy in its `COPY`, the single source until approval), QA in `taps-off-qa.json`.

**What the widget shows.** The last good render, unchanged, with a new glyph in the corner slot (s2): `exclamationmark.octagon.fill` [recall; Idris confirms the name]. The octagon is the stop sign: filled and heavy like the error badge (act), and a different outline from every circle glyph, so it reads apart from "last run failed" in grey. Colour as the error badge: `status.danger` in full colour, the glyph alone accentable in accented, white 1.0 in vibrant; knock-out halo in full colour only (s2 note T-0144). No words on the widget.

**Priority (s1).** New row between the error card (3) and the error badge (4): trigger `state.json` `failed_count >= 100` (L5 s5.9 chair note 2:32 AM, B2). It outranks the badge and the stale mark because only the person can clear it. Joins `priority` and `state-tokens.json` after approval, not before.

**Why no words on the widget (the constraint, measured).** The chair's example "Fix this widget in PyWidget" is 226.8 pt wide in SF semibold at caption2 xxxLarge (17 pt), where widgets clamp. The small widget on the smallest iOS 18 iPhone (SE, 375 pt) is 148 × 148 pt [recall], 116 × 116 pt inside the margins. "Fix this widget" alone is 121.6 pt: it fits only as a full-bleed strip with no glyph, and the strip takes 30 pt of the 116 pt layout height (26%). Option B on the sheet draws it: the user's buttons are clipped at xxxLarge (QA `option_b`, 1 fault, kept as evidence). The slot never moves or covers the user's layout (s2), so the words go where the person meets the refusal: the tap.

**What a tap does (the renderer; mine, Idris confirms against L5 s4.1).** At render time, if `failed_count >= 100`, the intent chooser in L5 s4.1 gets a first branch: an action with a handler is drawn as a `Link` to the widget's Activity screen on its failed runs (proposed `pywidget://w/<id>/activity?show=failed`, unsigned because it only opens a screen, L5 s7.2; this and s3.1's `view=activity` must become one route, Idris names it). In systemSmall a `Link` is not its own target, so the node is drawn plain and the widget's `widgetURL` becomes that route while taps are off. Ops-only Buttons and Toggles stay intents and keep working. Why: a refused intent tap gives the person nothing but a reload, and a handler Toggle would flip at once [recalled, L5 s4.2] and then snap back, which shows a change that did not happen. The tap-time check in the extension and the app stays the authority: it covers a render drawn before the 100th row landed and the one-low `failed_count` window (B2). The first refused tap reloads the widget into this state.

**Families.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3.3 Taps off: failed.jsonl at 100 (draft copy, NOT APPROVED, C51), scrolls sideways" style="--tw:881px" markdown="1">

| Family | Shows | Tap |
|---|---|---|
| systemSmall | last render + octagon in the slot | handler nodes plain; whole widget opens the failed runs |
| systemMedium, Large, ExtraLarge | last render + octagon in the slot | the slot and every handler node open the failed runs |
| accessoryCircular, Rectangular | 14 pt octagon per s5 | `widgetURL` opens the failed runs (Buttons are inert on the Lock Screen, L5 s9) |
| accessoryInline | octagon replaces the leading symbol; the text stays | as above |

</div>


Surfaces as s4: small in light (A Paper), dark (B Studio), accented, vibrant (StandBy); medium to extra large in light, dark, accented; Lock Screen vibrant. Glyph contrast at the slot, 3:1 floor: light 6.54; dark, sampled on the card gradient under the slot centre, 3.91 (large) to 4.70 (medium) (the gradient's start colour alone would read 2.75, but the slot never sits on it); accented sample tint 6.90; vibrant 21.0. The glyph has no text, so Dynamic Type does not change it; the sample content is drawn at xxxLarge, QA 0 clipped, 0 truncated, 0 text over text, 0 slot over text.

**VoiceOver** ("{app}" is `CFBundleDisplayName`, now "PyWidget", so a rename does not break the copy; "Double-tap" as s3.2):
- Widget summary (small) and the slot element (medium and larger), label: "{widget}. Fix this widget. Buttons that run its script are off." Hint: "Double-tap to open its failed runs in {app}."
- Each handler node: its own label from the script, unchanged; value "Off"; hint "Double-tap to open the failed runs in {app}."
- Lock Screen: the same label and hint. Nothing in them is private.
- No count in the widget strings: `failed_count` can read one low (B2), so the exact number is said only in the app, from the file.

**What the tap opens** (the T-0048 Activity screen, filtered to failed runs; Idris builds):
- Arrival banner, only after a refused tap: "That tap did not run. Fix this widget to turn its buttons back on." with "Back" (as the L5 s4.2 result banner). True on every path: no ops applied, no row written.
- Header: octagon + "Buttons are off". Body: "{widget} has {n} failed runs saved. Buttons that run its script stay off until you clear them. Buttons that only change the widget still work." Then "Most failed with {type} on line {line} ({k} of {n})." `n` is the file's line count, which may be over 100.
- Actions: primary "Open script at line {line}" (the fix is in the script; one primary per screen), then "Clear {n} failed runs" (`status.danger`), "Export" (share sheet only, PROPOSAL-002 s5). Clear asks first: "Clear {n} failed runs?" / "Their tracebacks are deleted from this device. Buttons that run the script turn back on." / "Clear", "Cancel". After it: "Buttons are back on." and the app reloads the widget. Rows can also be deleted one at a time; buttons come back below 100, so "until you clear them" errs toward the full clear.
- Row reasons: error "{type}, line {line}"; timeout "Took too long" (L5 s11); killed "Stopped after 3 tries"; conflict "Not saved: state changed during the run"; a cut traceback adds "Traceback cut to its last 4 KB".
- Dynamic Type to AX5: at AX1 and up the three actions stack full width and the rows stack time over reason (sheet: AX3 panel). Contrast: Clear text 5.49 light, 8.05 dark; primary 7.38 light, 6.83 dark.

Open: glyph name and the route (Idris); the s4.1 branch (Idris, Ines); C51 with the next creative batch. On approval, `taps_off` joins `priority` and the `voiceover` block, and `check_states.py` gets its copy rules.

## 4. Rendering modes


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 4. Rendering modes, scrolls sideways" style="--tw:987px" markdown="1">

| Mode | Glyphs | Words | Background |
|---|---|---|---|
| Full colour | badge `status.danger`, update `status.warning`, stale `text.secondary` (`widget.onCard.secondary` on the card); knock-out = the card's own paint (`bg.surface` light, the gradient dark; s2 note T-0144) | `text.primary`, `text.secondary` | `bg.surface` |
| Accented | the glyph alone takes `.widgetAccentable()` | default group (primary, secondary opacity) | system |
| Vibrant | white 1.0 (stale 0.66), knock-out transparent | white 1.0 and 0.66 | none; wallpaper or StandBy black |

</div>


Surfaces per family (`state-tokens.json` `surfaces`, [recall], Idris confirms): small meets full colour, accented and vibrant (StandBy); medium, large and extra large meet full colour and accented; the three Lock Screen families meet vibrant only. "Run as widget" offers only these combinations. The sheets draw exactly these.

## 5. Lock Screen families

No margins, so the slot changes:
- accessoryCircular: 14 pt glyph in the top-trailing corner of the 72 pt square, outside the ring. **Unverified:** the square's corner may be clipped to the circle; if it is, the glyph moves to replace the label line. Idris checks in the Simulator.
- accessoryRectangular: the user's content is laid out 18 pt narrower (142 pt), the 14 pt glyph at the top-trailing end.
- accessoryInline: the leading symbol is replaced by the state glyph; the text stays.
- **Note, 2026-11-28 (Idris, T-0472). Built.** The 72 pt square's corner is not clipped on the Simulator (T-0467), so the first circular option stands. Circular and rectangular: a 14 pt glyph flush in the top-trailing corner (centre 7 pt in; in circular its centre is outside the circle and no ink reaches the ring's middle, radius 33). Rectangular: the content gives up an 18 pt trailing strip while the slot holds a mark. Inline: WidgetKit draws no overlay there (T-0467 drew no clock at all), so every Image in the tree is dropped and the state glyph leads. The badge shares the slot and follows the same rules with its own glyph. Tests: `CardMarksTests`.

## 6. Locked premade tile (gallery)

Anatomy: preview well (live render of the real premade in the selected mode) / name + chip / family / caption.
- Pro: chip `lock.fill` + "Pro" (`key.text` on `key.bgAlt`), caption "Live preview. Source opens with Pro." (`text.tertiary`).
- Free: chip "Free" (`text.secondary` on `bg.sunken`) and an "Open source" button.
- Locked tiles have **no source path**: no button, no "View source" in the context menu, no source in Share or drag. Tap opens the premade's detail sheet, which offers Pro.
- The gallery has one mode switch (Full colour, Accented, Vibrant) that redraws every preview. Lock Screen premades always preview vibrant; small previews StandBy in vibrant.
- One primary action per screen: "Unlock with Pro" in the section header (`accent`).
- Extra large tiles appear only in the iPad gallery, at 100%.
- VoiceOver: "{name}, {family} widget, Pro. Live preview. Source opens with Pro."
- *Note, 2026-10-26 10:40 PM ET (Maren, T-0334).* The build spec for this tile is now IDE spec s5.9 (`ide/draw_gallery.py`, three sheets). Two changes from the bullets above: Extra large draws at 50% in a tile and at 100% in the iPad detail sheet (715 pt does not fit a 395 pt tile); and the tile has states (loading, failed, permission needed, declined, offline, no data) with a "Sample data" chip whenever the well is not the user's own run. Five Free chips, seven Pro, read from pro-flags.json.

## 7. VoiceOver

Strings in `state-tokens.json` `voiceover`. Each state is one combined element: the badge, for example, reads "Trip. Last run failed at 9:12. Showing the result from 8:40." Glyphs alone are `accessibilityHidden`.

## 8. Open

1. Can a free user place a Pro premade on the Home Screen? PROPOSAL-002 s6 says "live preview to everyone, source after purchase" but does not say. The tile assumes no (preview only). Ines decides. **Answered:** no, by the chair ruling below; the Pro card (s3.2) is its item 3.
2. accessoryCircular corner clipping (section 5). Idris, Simulator.
3. The surfaces table is from memory of Apple's rules; Idris confirms with design-system-v0 s10.
6. Pro card VoiceOver: **Closed 2026-10-25**, aligned to "Double-tap" (s3.2 says why).
9. The five sheets drawn before 9:10 PM caption the stale mark "now − sampled_at > stale_after". The drawn state is unchanged by Ruling 3, so they were not redrawn; `draw_states.py` now writes "now ≥ sampled_at + stale_after", and the next redraw carries it. s1 is the rule.
7. The too-large glyph name and the `view=activity` route are [recall] and proposed; Idris confirms both. Dark extra large is not drawn on the two new sheets (same layout as light on dark tokens, dropped to keep the PNG under 300 KB); the dark token pairs are checked.
8. The too-large card is decided per render; `render-fault.json` is the record for the app, not a sticky state. When a smaller tree arrives and passes the rule, the card goes without the app clearing anything. Idris confirms the renderer reads it that way.
4. iOS 26 Clear style: treated as accented here [recall]; not drawn. *T-1438, 2026-11-03 (Maren):* still open. Clear is drawn as an approximation on every premade sheet (render.py CLEAR row), and the accent group is now drawn on `widgets/modes-accented.png` and `states-accented.png`; whether Clear reports `.accented` and honours the group needs Apple's widget HIG page, whose fetch moved to T-1443 (the 12-a-day cap was spent on 11-03). **CLOSED 2026-11-04 (T-1443, Maren).** Apple's widgets HIG page (Markdown copy, https://developer.apple.com/design/human-interface-guidelines/widgets.md, fetched 2026-11-04 7:58 AM ET, saved as `research/inbound/apple/developer.apple.com/design_human-interface-guidelines_widgets.md-d0d8b773.html`, "Appearances" and "Rendering modes") confirms the recall: on the iPhone and iPad Home Screen people pick light, dark, clear or tinted; "In a clear appearance, the system desaturates the widget and adds translucency, highlights, and the Liquid Glass material." Clear is rendered in the accented mode: "the system removes the background and replaces it with a tinted color effect for a tinted appearance and a Liquid Glass background for a clear appearance. Additionally, it divides the widget's views into an accent group and a primary group, and then applies a solid color to each group." On iPhone and iPad "the system tints primary and accented content white", and full-color images are desaturated by default in tinted or clear. So Clear reports `.accented` and honours the accent group; the accented sheets and the render.py CLEAR row stand, and nothing is redrawn. The system draws the real glass; the CLEAR row stays an approximation.
5. Ines reviews; then `state-tokens.json` merges into `tokens.json` under `widget.states`. C51 approval goes with the direction pick.

### 8.1 T-1438 accented pass (Maren, 2026-11-03, DRAFT C51)

Sheets: `widgets/modes-accented.png` (12 premades small and medium, the free five at their accessory families, gallery 07 Run heatmap) and `states-accented.png` (the 8 premade states at small and medium), drawn by `widgets/draw_modes.py` through render.py. Each row has accented light, accented dark and a group map (accent group magenta, default grey). `check_widget_modes.py --strict`: 12 trees, 52 views, all must-be-zero counts 0.

Colour alone (the brief named heatmap, progress, habits):
- 06 Habits: passes. Done is a filled disc, not done a ring: a shape cue in every mode. The today ring is only 0.5 pt heavier, and a done today loses it; minor, not proposed.
- 09 Day progress: passes. Every bar has its percent in text.
- 03 Steps: passes. Today's bar is last and has its day letter; the hero carries the number.
- Gallery 07 Run heatmap (an L4 gallery design, not a premade): fails. Four steps by luminance alone; stripped, white at 0.18 / 0.36 / 0.66 / 1.00, adjacent steps 1.81:1 to 2.57:1 on the two grounds drawn (sheet footer). The total and Today count carry the number; the grid does not.

10. Heatmap steps need a second cue. Proposed: size per step (0 runs a 35% square, 1-2 55%, 3-5 80%, 6+ full), centred in the cell, so a level reads by size where luminance fails.
11. 08 Storage medium, stale: the top-trailing "Last read 1:52 PM" runs under the s2 corner slot (QA: outside the margin, three panels). 04 Distance medium's top-trailing stamp only just clears it. **Closed (T-1456, Maren, 2026-11-05):** the design copy's `stamp()` is `ui.Updated()` (s10 c), in the bottom row of both; render.py draws the node (ViewThatFits of the two forms); states-accented.png and modes-accented.png faults 0, qa.json faults 0 for all 12. The premades follow in T-1441; `pywidget/tests/widgets/test_age_line_copy.py` reads the design copy and the product so the two cannot drift.
12. CLOSED 2026-11-03 (T-1454). The stale glyph drew in the default group; `stale_slot()` in render.py now sets `accent = True` on the glyph's paint context (the glyph alone, as s4 says; s4 unchanged). It is magenta in the group map: 10 of 10 stale slots on states-accented.png (`rgba(214,36,110)`, counted by script; the accented light and dark panels take the tint as before). modes-accented.png draws no stale rows. Landed on main 2026-11-03 8:16 PM from <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a3/20261103-193553-92775 by applying files (the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> refused it as changed outside its worktree). Full colour ignores the flag, so those sheets are unchanged. The error badge and taps-off glyph are not drawn by `stale_slot()`; they are renderer-drawn cards and were not in the grey list. Idris's build still follows s4.
13. CLOSED 2026-11-03 (T-1454). (a) 07 Shortcuts medium: not a renderer fault. The group-map HTML for the 4 tiles carries 4 magenta glyphs (`rgba(214,36,110)`); only the tile labels are grey, because the tree marks the glyph alone, not the label. Read as grey on the first pass; redrawn sheet shows magenta glyphs. (b) 04 Distance small, accented dark: the renderer was at fault. The dark face is the rounded one, 68 px wide against a 67 px slot, and `SCALE_JS` ignored overflow under 2 px (`+ 1`), so the text neither scaled nor fitted and CSS drew the ellipsis; QA_JS shares that tolerance, so it did not flag it. `SCALE_JS` now scales on any overflow (44 px to 43.35 px; "2.1" whole on the redrawn sheet). QA_JS keeps its +1 tolerance. Checks after the redraw: `draw_modes.py` modes sheet faults 0, states sheet faults 3 (the known item 11 stamp under the corner slot, unchanged); `check_widget_modes.py --strict` and `check_states.py` green.

Proposed build lines (for Ines to place; not built, not on the board):
- B5 (Pernille, P2): `widgets/gallery/run_heatmap.py` `cell()`: frame each step at its own size (0.35, 0.55, 0.8, 1.0 of `size`) inside a fixed `size` frame; legend uses the same cells. Check: `render.py --set gallery 07` and `draw_modes.py`, heatmap row readable in the group map; contrast table unchanged.
- B6 (Pernille, P2): `premade.py` storage and distance, systemMedium: when `ctx.stale`, move the top-trailing stamp to the footer or give the header 22 pt trailing space. Check: `draw_modes.py`, states sheet faults 0. Done in the design copy by T-1456 (both stamps in the bottom row in every state); the product by T-1441.

## 9. Words iOS shows outside the app (T-0051, T-1436, DRAFT C51, NOT APPROVED)

Idris, 2026-10-28 (the four picker strings, in `pywidget/ios/Shared/WidgetPlacement.swift`); Maren, 2026-11-03 (every other string in the build, the final DRAFT words, the lengths). Nothing here is approved: it goes with the next creative batch (C51). Mock: `system-strings.png` (211,099 B, 1x; Add Widget sheet and Edit Widget sheet in light and dark, App Shortcuts tiles in light and dark; labelled PROPOSAL), drawn by `draw_system_strings.py` (no image model; the sheets, greys, blue and the system's own words are stand-ins from [recall] of iOS 18, not Apple art), QA in `system-strings-qa.json`: 15 strings measured, 0 over budget, 0 clipped, 4 stand-in text pairs 4.5:1 or more per mode. `COPY` in the script is the single source until approval.

**What is in the build** (grep of `pywidget/ios` for `configurationDisplayName`, `.description(`, `AppShortcut`, `static let title`, `@Parameter(title:`, `typeDisplayRepresentation`): one widget kind (`PyTreeWidget`; `WidgetKindsTests` refuses another), four App Intents (Choose widget, Refresh Widgets, Run Script, Run Script with Input), two entity types, three App Shortcuts. A premade is no kind of its own (it is a choice in the picker once it is got into a project: T-10075), so there is no per-premade gallery entry and no separate Lock Screen picker string: the Lock Screen picker reads the same kind name and description. There is no Control or Live Activity string.

**The name.** No string below carries the product name. Two do today ("Asks iOS to redraw your PyWidget widgets", "Runs a PyWidget script"); both lose it, because iOS prints the app's name beside the action already and the name is the Investors' call. The three phrases that need it use the system token (`\(.applicationName)`), so a rename changes nothing here. The table shows the token as `{app}`; the mock draws the working name.

**Length.** Apple states no character limit for any of these [recall; I did not fetch a page]. Budgets are mine: the sheet at 375 pt (iPhone SE), 20 pt margins, so 335 pt of text; an Edit Widget row label 150 pt; a Shortcuts tile title 132 pt on two lines; each string must fit its line count at the default type size. Widths are one line at the surface size, measured in SF by `draw_system_strings.py`. At accessibility sizes every one of these wraps further; the sheets scroll, so no budget is claimed there.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 9. Words iOS shows outside the app (T-0051, T-1436, DRAFT C51, NOT APPROVED), scrolls sideways" data-n="3" style="--tw:1637px" markdown="1">

| ID | String (DRAFT) | Chars | One line at | Budget | Where it lives | Was |
|---|---|---|---|---|---|---|
| `kind.name` | Your widget | 11 | 99.6 pt (17 pt semibold) | 1 line in 335 pt | `Widget/PyWidget.swift` `.configurationDisplayName`; Add Widget gallery, Lock Screen picker, Edit Widget header | "Python widget" until T-13487 (12-26) |
| `kind.description` | Shows one of your widgets. | 26 | 194.6 pt (15 pt) | 2 lines in 335 pt; fits on 1 | `Widget/PyWidget.swift` `.description(`; under the name in the gallery, the Lock Screen picker and the Edit Widget sheet | "Shows a widget from your projects." until T-13487 (12-26), "Shows one of your widgets or a premade." until T-10075 (12-22: the picker lists the projects' widgets alone), "Draws your script's widget." before |
| `picker.intent.title` | Choose a widget | 15 | 139.0 pt | 1 line in 335 pt | `Shared/WidgetPlacement.swift` `ChooseWidgetIntent.title` | "Choose widget" |
| `picker.intent.description` | Pick a widget from your projects. | 33 | 232.8 pt (15 pt) | 2 lines in 335 pt; fits on 1 | `ChooseWidgetIntent.description`; not seen on any screen (the settled note below) | "Pick one of your widgets or a premade widget." until T-10075, "Pick which of your widgets or premades this widget shows." before |
| `picker.param.widget` | Widget | 6 | 57.3 pt | 1 line in 150 pt | `@Parameter(title: "Widget")`, the row label in Edit Widget; the empty row's value is iOS's own "Choose", since the row's list can be searched (T-13222) | same |
| `picker.param.parameter` | Text for script | 15 | 104.6 pt | 1 line in 150 pt | `@Parameter(title: "Text for script")`, the last row in Edit Widget, only on a copy that holds text from before T-13222 | "Parameter" until T-13222 (12-28) |
| `picker.entity.type` | Widget | 6 | 57.3 pt | 1 line in 150 pt | `WidgetChoiceEntity.typeDisplayRepresentation` (Shortcuts, Siri) | same |
| `refresh.title` | Refresh Widgets | 15 | 138.6 pt | 1 line in 335 pt | `Shared/RefreshWidgetsIntent.swift` `title` | same |
| `refresh.description` | Runs your widgets again and asks iOS to redraw them. iOS limits how often widgets refresh, so the update can be delayed. | 120 | 864.5 pt (15 pt) | 3 lines in 335 pt; fits in 3 | `RefreshWidgetsIntent.description` | "Asks iOS to redraw your Amper widgets. ..." |
| `run.title` | Run Script | 10 | 87.3 pt | 1 line in 335 pt | `App/Intents/RunScriptIntents.swift` `RunScriptIntent.title` | same |
| `run.description` | Runs one of your scripts and returns what it prints. | 52 | 358.0 pt (15 pt) | 2 lines in 335 pt; fits in 2 | `RunScriptIntent.description` | "Runs a PyWidget script and returns what it prints." |
| `runinput.title` | Run Script with Input | 21 | 175.7 pt | 1 line in 335 pt | `RunScriptWithInputIntent.title` | same |
| `runinput.description` | Runs one of your scripts with text as its input and returns what it prints. | 75 | 504.4 pt (15 pt) | 3 lines in 335 pt; fits in 2 | `RunScriptWithInputIntent.description` | "Runs a PyWidget script with text as its input ..." |
| `tile.refresh` | Refresh Widgets | 15 | 122.3 pt (15 pt semibold) | 2 lines in 132 pt; fits on 1 | `AppShortcut(... shortTitle:)`, the Shortcuts tile and Spotlight | same |
| `tile.run` | Run Script | 10 | 77.0 pt | 2 lines in 132 pt; fits on 1 | `AppShortcut(... shortTitle:)` | same |
| `tile.runinput` | Run Script with Input | 21 | 155.0 pt | 2 lines in 132 pt; fits in 2 | `AppShortcut(... shortTitle:)` | same |

</div>


Parameter labels and the entity type stay as they are and are listed so a grep finds them: `Script` (`ScriptEntity.typeDisplayRepresentation` and both intents' script parameter), `Arguments`, `Input`. Their only change is none.

**Phrases** (`AppShortcutsProvider`; each carries the app token once, which iOS requires [recall]; no limit on phrase count or length is stated on Apple's page, L9 s2.4):


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 9. Words iOS shows outside the app (T-0051, T-1436, DRAFT C51, NOT APPROVED), scrolls sideways" style="--tw:585px" markdown="1">

| Shortcut | Phrases (DRAFT) | Was |
|---|---|---|
| Run Script | "Run a script in {app}", "Run a {app} script" | same |
| Run Script with Input | "Run a script with input in {app}", "Run a {app} script with input" | first only |
| Refresh Widgets | "Refresh my {app} widgets", "Refresh {app} widgets" | first only |

</div>


The second phrases are new so each shortcut has the two ways a person says it that Run Script already has; no new capability.

**Reasons, once each.** *Choose a widget* gains its "a": the Choose a widget card says it (ruling 2026-10-31 12:25 PM), and the card's headline follows this string, so the two must be one. *Your widget* takes the place of *Python widget* (T-13487, approved in #462, option A): the person may never write Python, and the words say whose widget it is. The kind in code stays `PyTreeWidget`, so a placed widget keeps its place. *Gallery description* no longer says "script's": a person who places a premade has no script. *Premade* stays the word (the store page draft uses it). *"your widgets"* in the Refresh text is honest: T-0512 runs every placed widget's script before the reload. *"Amper"* leaves the two descriptions: see The name.

**The two descriptions, settled (Maren, T-11929, 2026-12-22).** Both stay as T-10075 wrote them. `kind.description` is the line that matters: Evan's own recording of build 10 (`pywidget/docs/research/build10-412-0184-picker-shows-keys.png`) shows Edit Widget's sheet headed "Python widget" with a line that begins "Show" above the Widget row. Build 10's `kind.description` began "Shows"; its `picker.intent.description` began "Pick". So "Shows a widget from your projects." stands over the list when it is empty too, and it says where the choices come from. `picker.intent.description` has been seen nowhere; it is true, so it stays. The mock's Edit sheet still draws that one, and is not redrawn. **Since 12-26 (T-13487)** `kind.description` is "Shows one of your widgets.", with the name *Your widget* above it; the mock was drawn again with both.

**Open (Idris, Simulator, under the build line).** Whether `picker.intent.title` shows anywhere in the Edit Widget sheet [recall: uncertain]. Whether the Lock Screen picker shows the gallery's description. The tile's real width.

**Proposed build line (for Ines to place; queued on the board as T-1442):** swap the strings in the table in `Widget/PyWidget.swift`, `Shared/WidgetPlacement.swift`, `Shared/RefreshWidgetsIntent.swift`, `App/Intents/RunScriptIntents.swift`; add the two phrases; no other change. Test: a unit test reads `COPY` from `system-strings-qa.json` or the table and fails if a Swift string differs, or if any of the four files holds "Amper" in a user-facing literal. WidgetKit Simulator shots of the Add Widget sheet, Edit Widget sheet and Shortcuts tiles beside the mock.

## 10. Refresh and age (T-1434, DRAFT C51, NOT APPROVED)

Maren, 2026-11-03 11:23 AM ET. Freshness as the person sees it: the control that asks for new data, the moment while it runs, the line that says how old the picture is, and what a refresh clears. Written ahead of T-0678 (the Refresh intent), so the intent builds to it. Every word below and on the sheet is draft UI text (C51) and goes with the next creative batch. Sheet: `states-refresh.png` (335,190 B, 1x), drawn by `draw_refresh.py` (no image model; stand-in glyph paths for the named SF Symbols; copy in its `COPY`, the single source until approval). QA in `refresh-qa.json`: 0 clipped, 0 truncated, 0 text over text, 0 slot over text, 0 slot over the button, 0 tap areas outside the widget, 0 cut times; 32 contrast pairs, 0 under the floor. `check_states.py` now reads it (its section 8) and fails on any fault.

Frames: before tap (stale: read 1:52 PM, now 2:46 PM, stale after 45 min), pending, refreshed, refresh failed; systemSmall and systemMedium in light and dark full colour and in accented, at xxxLarge (widgets clamp there); one light row at Large; accessoryRectangular in vibrant. Large and extra large take the medium bottom row unchanged and are not drawn.

**The constraint, said once (rewritten 2026-11-03 10:34 PM ET, T-1806).** The Lock Screen families meet vibrant only (s4), so "full colour and accented" cannot be drawn for accessoryRectangular. Buttons are **not** inert there. The saved Apple page `adding-interactivity-to-widgets-and-live-activities` (research/inbound/apple/index.tsv, saved 2026-10-29 7:39 AM ET under T-0671) lists the sizes that "can include buttons and toggles", among them "`WidgetFamily.accessoryCircular` on iPhone and iPad" and "`WidgetFamily.accessoryRectangular` on iPhone and iPad"; accessoryInline is not on the list. The same page: "On a locked device, buttons and toggles are inactive and the system doesn't perform actions unless a person authenticates and unlocks their device." So a Lock Screen Button works once the person has unlocked, and not before. The 11:23 AM text said "inert" from memory (L5 s9, [recall]); the page contradicts it (Wrenna's ledger, research/freshness-claims.md row B2). Whether circular and rectangular carry the refresh control is now a design choice, made in (a) under "Lock Screen families".

**Idris confirms in the Simulator (T-0678 item 2, iOS 18 and iOS 26 runtimes; write the answers and the runtime here):** (1) a tap on the refresh Button in accessoryRectangular, with the device unlocked and the Lock Screen still showing, runs the Refresh intent once [recall: Face ID unlocks without leaving the Lock Screen; the page does not say]; (2) what a tap on a locked device does: an unlock prompt or nothing, and whether the action then runs after unlock or is dropped (the page says only that it is not performed); (3) the system's pending look on the Lock Screen, if it has one. If (1) fails on either runtime, rectangular falls back to R0 below (no control) on that runtime and this paragraph says so. The sheet `states-refresh.png` still draws the Lock Screen row with no control (its "pending" cell is the before frame); `lock-refresh.png` supersedes that row for the control.

**The three checks, as run (Idris, 2026-12-27, T-4433).** `UITests/LockRefreshUITests.swift` (`testZRefreshTapOnTheLockScreen`) places `ui.RefreshButton()` on the Lock Screen in both sizes that draw it, taps, and counts the widget's own runs, by the number it draws and by its run log. **The tap is on in accessoryRectangular and accessoryCircular:** `TreeRefreshButton.tap` returns the refresh intent for both, and `.none` under taps off (`Tests/RefreshAgeRendererTests.swift` pins the rule and the hosted view).


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 10. Refresh and age (T-1434, DRAFT C51, NOT APPROVED), scrolls sideways" style="--tw:1194px" markdown="1">

| Check | iOS 26.0 Simulator (pywidget-wk-check-26) | iOS 27.0 Simulator (pywidget-wk-check) | A phone; iOS 18, 27.1 and 27.2 |
|---|---|---|---|
| Which code | an older main, 12-27 in the morning; **not run on T-4433's finished code** | T-4433's finished code, 12-28, and older mains, 12-27 | none |
| (1) unlocked, Lock Screen showing: one tap | one run, Rectangular and Circular; the Lock Screen stays, the app never comes to the front | the same: each size tapped once on T-4433's finished code, and three times before | not measured |
| (2) slept and woken with the side button: one tap, Rectangular | one run, no passcode screen, the app never comes to the front | the same: tapped once on T-4433's finished code, and three times before | not measured |
| (3) the system's pending look, watched for 6 s after each tap | no large one: in Rectangular, both times, the kept pictures show the arrow and the old number unchanged until the new number fades in, 4.8 s after the tap on a busy Mac; in Circular no picture was kept | not settled: in Rectangular, unlocked, as on 26.0, with the new number at 5.5 s; in Circular no picture was kept; slept and woken, the new number came after the 6 s, and iOS's own "Swipe up to open" came and went over the arrow meanwhile (all of that on 12-27). On T-4433's finished code no picture was kept in 6 s in either size, unlocked, and the new number came after that; slept and woken, the stills say nothing (below) | not measured |

</div>


**The runs (AM ET).** On T-4433's finished code: 27.0, 2026-12-28, 1:10 to 1:15: this test passed, three taps, one run each, with 105 unit tests beside it, 0 failures (xcodebuild-20261228-004240.log). **iOS 26.0 was not run on this code:** a place in the Mac mini's queue did not come in time. Its last pass is the one below, before T-14007 and T-8655 changed the tap and widget code; T-13887 has the rerun.

On older mains, 2026-12-27: 26.0, 1:26 to 1:33: this test passed, three taps, one run each, in a run that was red from an older size test (T-13888). 27.0, 1:47 to 1:54: this test passed, three taps, one run each. 27.0, 12:09 PM to 12:42: an earlier version of the test went through its three taps twice, one run each by the run log, and was red from two faults of its own, not of the tap: it kept its count in two folders, so the first tap's number did not move, and a clean-up step found nothing to press. Both are out of the test.

**What check 3 watched, and what it can miss.** The test takes stills of the screen, about 0.3 s apart, for 6 s. It starts when its tap call returns, about 0.4 s after the touch is sent, so a flash at the touch itself is not in them, and the table's seconds count from there. It keeps a still only when the tapped widget's whole area has changed by more than 0.4 (the mean over the color channels, of 255) since the last one kept. In Rectangular the arrow is so small that its vanishing altogether would come to about 0.36 (worked out from the stills taken before the tap), so an arrow that dimmed or went away and came back between two kept stills would not have been noticed. In Circular on 27.0 its vanishing would come to about 0.73, so that would have been kept, but a dimming to half would not. So these runs rule out a change to the whole widget that lasts, such as the old number dimmed or covered, and not a faint one, a short one, or one of the arrow alone. For 27.0 slept and woken they say nothing about the time between 6 s and the new number. On 12-28 they say nothing at all for that state: "Swipe up to open" kept moving, so the tap call waited a minute for the screen to come to rest and the first still, about a minute after the touch, already had the new number.

**What this does not say.** Neither Simulator has a passcode, so check 2 is a device that slept and woke, not a locked one in Apple's sense: a tap on a phone locked behind a passcode is not measured, and Apple's page above is all we have for it.

### (a) The control: a named refresh, not `@widget.action`

- **Authors get `ui.RefreshButton()`** (proposed, B1). It writes a Button whose action is the reserved name `pywidget.refresh`, with no entry in `actions` and no handler. The renderer maps it to T-0678's Refresh intent.
- **Why not `@widget.action`.** An action is "state in, new state out" (L5 R12): it runs the author's handler, counts against the taps-off rule (s3.3), and every author would draw a different glyph for the same job. A refresh changes no state; it asks the runtime to fetch with `force` and rerun (bound-fields s5 "Refresh button"), one run per tap. One name, one glyph, one behaviour, so a person learns it once across every widget.
- **Glyph:** `arrow.clockwise` [recall; Idris confirms the name], in the default group (not accentable: in accented mode the tint belongs to the data). Colour `text.secondary` (`widget.onCard.secondary` on the dark card). Size follows `footnote` to the xxxLarge clamp (13 to 19 pt).
- **Shape and slot, Home Screen (small, medium, large, extra large):** a 32 pt circle (`bg.sunken` light; white 0.16 on the dark card; white 0.14 accented), bottom-trailing corner of the content area, 44 × 44 pt tap area centred on it (QA: inside the widget in every frame). Bottom-trailing because top-trailing is the state slot (s2) and the two must never meet (QA 0 overlaps). Contrast (`refresh-qa.json`): glyph on its circle 5.95:1 or more (light 5.95, dark 6.13 small and 6.35 medium, accented 6.27; floor 3:1); age line 6.80:1 or more (floor 4.5:1). Same size in every family: it is a control, not decoration.
- **Placement is the author's, the slot is the default.** `RefreshButton()` can sit anywhere in a layout; the premades and the New-widget template put it in the bottom row with the age line, and that is what the sheet draws.
- **Lock Screen families (proposed, T-1806, Maren, 2026-11-03 10:34 PM ET, DRAFT C51).** Measured on `lock-refresh.png` (100,562 B, 1x) by `draw_lock_refresh.py` (no image model; 72 × 72 and 160 × 72 pt from tokens.json `families_pt_393`; stand-in wallpaper); every tap area, overlap and age form is in `lock-refresh-qa.json`. Options C0 to C2 and R0 to R2 are drawn there.
  - **Inline: none.** Not on Apple's list. The renderer draws nothing for a `RefreshButton` there, not a dead glyph; the whole widget opens the app.
  - **Rectangular: yes, R2.** A 44 pt trailing column with the glyph (13 pt, white, no circle: vibrant gives the circle nothing to be) at its foot, so the tap area is the full 44 × 44 pt, bottom-trailing as on the Home Screen, 0 pt² over the slot and 0 pt² over text, 17% of the widget; the rest still opens the app. The text column narrows to 110 pt, and the age line takes the small widget's rule: full "Updated 23:59" and "Updated 12/31/26", short "12:59 PM" and "Wednesday", nothing truncated. Rejected, R1 (glyph at the end of the age row): it keeps the full line in all four forms, but its tap area meets the widget edge and is 28.5 × 44 pt inside it, 65% of the 44 pt width [recall: no touch lands outside the widget].
  - **Circular: none in the premades and the template, by design, not by constraint** (an author's own is drawn and takes a tap, T-4433). C2 (glyph under the value) needs a 44 pt tap area that is 48% of the 72 pt circle and lies over 380 pt² of the value, so a tap on the number would refresh instead of open. C1 (the whole circle is the Button) leaves nothing that opens the app. One number, one tap, into the app; the app's run refreshes it on the next reload.
  - **Who places it.** The premades and the New-widget template put `RefreshButton()` in rectangular as R2 and not in circular (B4's owner). The renderer draws a `RefreshButton` an author places in circular or rectangular, as it does on the Home Screen (placement is the author's); only inline draws nothing.
  - **Locked:** drawn the same; no locked look of ours. What an inactive tap shows is the system's (confirm item 2 above). Contrast on the stand-in wallpaper: glyph 15.17:1 (floor 3:1), age line 7.40:1 (floor 4.5:1); real wallpapers are the system's vibrant treatment, not ours.
- **Under taps off (s3.3):** the refresh reruns the failing script, so it is treated like a handler node: drawn as a `Link` to the failed runs.
- **VoiceOver:** label "Refresh"; while pending, value "Refreshing".

### (b) Between tap and new tree

- **Default `invalidatableContent`** (the modifier is in the schema; the renderer adds it, B2): on the age line, and on every node whose value is bound to a field (bound-fields s5), since those are what a refresh replaces. Nothing else by default; an author marks other nodes with `.invalidatable_content()`.
- **Not on** the refresh glyph (it should look as it did: the tap registered, the thing is working), the labels, or the corner slot. Never the whole widget: a fully redacted widget reads as blank, and s1 forbids a blank widget.
- **The slot holds** during pending: the stale clock and the badge stay until a new tree says otherwise (d).
- **A second tap while pending does nothing new:** T-0678's rerun rule runs once per tap and skips a tree younger than the minimum interval.
- The sheet's dimming (opacity 0.38) is a stand-in for the system's own effect [recall: a dim and pulse]; it is not a contrast claim. Idris confirms the look in the Simulator under T-0678.

### (c) One age line

- **Words:** "Updated {time}" today; "Updated {weekday}" for the last six days; "Updated {date}" (short numeric, locale) before that. `{time}` is `Text(date, style: .time)`, so 12- or 24-hour follows the person's setting. "Last read" retires: it is a second wording for the same fact, and it reads as a sensor term on a fetch.
- **One string, one colour, in every state.** Stale does not change the words or the colour (`text.secondary`); the clock in the slot is the stale signal, in one place. The present premade stamp adds `exclamationmark.circle` in `status.warning` when stale: that is the error badge's glyph saying something else, and it is what pushed the T-0469 row under the slot. It goes (B4).
- **Which time (rewritten T-1836, Maren, 2026-11-03 10:59 PM ET, from Idris's T-1792 note 3; DRAFT C51 for the words only, the rule is not copy):** the earliest of the clocks that can mark this picture stale. Those are (1) each bound field **drawn with its value**, at its `at`, and (2) the script's run, at `sampled_at`, **when the tree sets `stale_after`**. If neither gives a time, `sampled_at`; with no `sampled_at`, no line (B3). The line never claims a newer picture than the oldest number on it.
  - **Why `stale_after` is the switch.** It is the author's existing statement that the script's picture can go out of date, and s1 and bound-fields s6 ("Two clocks, earliest wins") already read it for the stale mark. Using the same clocks for the line means the line and the stale clock can never disagree: there is no frame where the clock says "old" and the line says "2 minutes ago". A bound-only widget leaves `stale_after` unset (bound-fields s6 already asks for that), so a reload that refetches fields without a script run moves its line forward, as it should.
  - **Rejected: an author marker** on `ui.Updated()`. It would be a second statement of the same fact, free to contradict `stale_after`. **Rejected: guessing from the tree** ("a `Text` that is not bound and not a literal"). Every unbound `Text` reaches the renderer as a literal; "Steps" and a computed "4,210" are the same kind of node, so the renderer cannot tell a label from a number.
  - **A bound field newer than `sampled_at`, said plainly.** With `stale_after` set, the line shows the older of the two (`sampled_at`). With it unset, the field's `at`, even when it is newer. T-1793's `AgeLine.time` (25cb26374) takes the field's time in both cases, which is right only for the second. In code: `min(boundFieldTimes + (staleAfter != nil || boundFieldTimes.isEmpty ? [sampledAt] : []))`.
  - **A field drawn as its placeholder does not count:** never fetched, cleared by the `declared` rule, or past `until` (bound-fields s6). `--` is not a claim, so it has no age.
  - **Worked examples** (now 2:46 PM; stand-in widgets, not premades):


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: (c) One age line, scrolls sideways" style="--tw:1314px" markdown="1">

| Tree | Clocks that count | Line (medium; small shows the short form) | Stale clock | What a person reads |
|---|---|---|---|---|
| All bound: bus `next` at 2:41, `temp` at 2:38; `stale_after` unset; app last ran the script 9:02 AM | 2:41, 2:38 | "Updated 2:38 PM" | none | Both numbers are from 2:38 or later. 9:02 AM is not shown: nothing on the face came from that run |
| All script: "212 GB free", `sampled_at` 1:52 PM, `stale_after` 45 min | 1:52 | "Updated 1:52 PM" | yes, since 2:37 | One number, from 1:52, and the clock says it is old |
| Mixed, script clock on: bus `next` at 2:41; script's "Leave in 9 min" from 2:05; `stale_after` 30 min | 2:41, 2:05 | "Updated 2:05 PM" | yes, since 2:35 | The oldest number is from 2:05, so the line says 2:05. The old rule said 2:41 here, beside a stale clock |
| Mixed, script clock off: bus `next` at 2:41; script writes "Route 42" and the stop name; `stale_after` unset | 2:41 | "Updated 2:41 PM" | none | The only number is from 2:41; the labels make no time claim. If the author leaves the clock off on a computed number, the stale mark is wrong first, and the line follows it; the fix is the author's `stale_after` |
| Stale bound field: `temp` at 1:40 (`max_age_s` 600, offline since), bus `next` at 2:41; `stale_after` unset | 1:40, 2:41 | "Updated 1:40 PM" | yes, since 1:50 (T(field)) | One number is from 1:40, and the clock says so. The fresh bus time does not hide it |
| Placeholder: `steps` past `until` (draws "--"), nothing else bound; `sampled_at` 9:02 AM yesterday, a Monday; `stale_after` unset | none, so `sampled_at` | "Updated Monday" (small, xxxLarge: "Mon") | none | Nothing new since that run; "--" makes no claim |

</div>


  - The T-1797 forms are unchanged: which time is picked here, how it is written is the bullets below (full, short, abbreviated weekday).
- **Truncation priority (settles T-0469's class of bug):** the time never truncates, wraps or scales (`fixedSize`, priority highest); the word "Updated" drops whole, never ellipsised (ViewThatFits: "Updated 1:52 PM", else "1:52 PM"); a title in the same row truncates before the age line loses its word. And the age line never sits in the top row: the top-trailing 24 pt is the slot's. In T-0469's terms: Storage medium moves its stamp to the bottom row.
- **Measured (SF, regular, `caption2`):** "Updated 1:52 PM" 138.1 pt at xxxLarge (17 pt), 89.4 pt at Large (11 pt); "1:52 PM" 64.4 pt. Room beside the button: small 78 pt, medium 251 pt. So **small shows the short form even at Large type**; medium and up show the full line at every size. The short form sits next to the refresh arrow, which labels it; VoiceOver always reads the full "Updated at 1:52 PM". Risk, stated: a bare time can be read as the clock. If Wrenna's read test shows that, small drops the circle fill (bare glyph, 44 pt tap area kept), which gives 97 pt at Large (13 pt glyph, 6 pt gap) and fits the full line there; at xxxLarge small still shows the short form.
- **Small widget, decided (T-1797, Maren, 2026-11-03 10:24 PM ET, DRAFT C51): A, the 32 pt circle with the short form; one family needs a third form.** Sheet `age-line.png` (504,504 B, 1x) by `draw_age_line.py` (no image model): A and B on Steps, Distance, Altitude and Storage (stand-in values), light, dark and tinted, Large and xxxLarge, 48 widgets; `age-line-qa.json` holds every width beside its room (60 cells) and 0 faults (clipped, truncated, text over text, tap area outside, no form fits). Room in small: A 78 pt at both sizes; B 97 pt at Large, 91 pt at xxxLarge. B's only gain is at Large, and it is partial: "Updated 1:52 PM" 89.4, "Updated 12:59 PM" 96.4 (0.6 pt spare, inside the gap between Chromium and SwiftUI layout), "Updated 23:59" 78.5 and "Updated 12/31/26" 91.8 fit, but "Updated Wednesday" 107.9 does not, so one widget would change wording by day of week (the Altitude row). B also puts its 44 pt tap area over up to 8.9 pt of the age text (Steps, Large), so a tap on the end of the line refreshes instead of opening the app; clearing it needs a 15.5 pt gap, which leaves 87.5 pt, under the 89.4 pt the shortest full line needs. The constraint makes B's gain impossible without the overlap. At xxxLarge B gives nothing (full forms 121.3 to 166.8 pt against 91). A shows one form per size in small, every hour and day: the short form (widest "12:59 PM" 75.3 pt at xxxLarge in 78). Contrast passes in both: A's glyph on its circle 5.95:1 at least, B's bare glyph 7.08:1 (floor 3:1); age line 7.08:1 at least (floor 4.5:1). **Third form:** systemSmall at xxxLarge, the weekday only: "Wednesday" 93.0 pt does not fit 78 (nor B's 91); the abbreviated weekday "Wed" (locale) 35.8 pt does. So B3's ViewThatFits is full, short, abbreviated weekday; the time never gets a third form and the date's short form fits (68.1 pt). Medium, large and extra large show the full line in every form at both sizes (widest 166.8 pt in 251). Lock Screen rectangular at 13 pt shows the full line in every form (widest 127.5 in 142); at a 16 pt stress size the weekday falls to "Wednesday" (87.6), and whether the Lock Screen grows that far is unverified (Idris, Simulator). Widths are en-US SF regular as Chromium sets it; other locales are not measured. The bare-time risk stays as stated; the arrow labels it and VoiceOver reads the full line. No read test: one with people is outreach (C10).
- **Lock Screen rectangular:** the third line, white 0.66, 13 pt: "Updated 1:52 PM" fits the 142 pt line (QA full form in every frame). With the R2 refresh column (a) the line is 110 pt and follows the same ViewThatFits: full for "Updated 23:59" and "Updated 12/31/26", short for "12:59 PM" and "Wednesday" (`lock-refresh-qa.json`).

### (d) What a refresh clears


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: (d) What a refresh clears, scrolls sideways" style="--tw:1187px" markdown="1">

| After the tap | Error badge | Stale clock | Age line |
|---|---|---|---|
| New tree written, run succeeded | clears (newest run succeeded, s1 row 4) | clears if no bound field is still past its limit (both clocks, bound-fields s6) | the new time |
| Script failed, timed out, or the forced fetch failed | **shows** on the last good render (outranks the clock, s1) | stays under it | unchanged: the last good time |
| Bound field missed but the script ran | none | stays for that field until its value arrives | that field's old time |

</div>


- A refresh tap is the person asking "is this current?", so a failed refresh must answer, with the badge. A **scheduled** reload whose fetch fails stays silent (no badge), as now: the stale mark covers it when it matters. The refresh intent writes a failed run row when its own forced fetch fails (B5).
- Both marks clear in the same reload that carries the new tree; nothing in the app has to clear them.

**Decisions, T-1863 (Maren, 2026-11-03, from Pernille's review T-1845 F2-F4, [`pywidget/docs/reviews/t1845-pernille.md`](t1845-pernille.html)).** The words are draft UI text (C51) and go with the next creative batch.

1. **Shortcuts stay silent (F4).** A `shortcut` run whose forced fetch fails writes no failed row and shows no badge, like a scheduled reload. Why a person would agree: the row cannot tell a Siri request from an automation, and the automation is the common case. A red mark left by a 7 a.m. run you never watched greets you as a fault that had passed before you looked, and no tap of yours caused it. The widget still does not claim fresh numbers: the age line keeps the old time, and the stale mark comes once a field is past its limit. If iOS ever lets the row tell a person's request from an automation, this decision is reopened. `control` and `widget_action` (reserved, things a person taps) stay silent until their own lines decide (T-1862 item 3). No code change: `isRefreshTap` and `testOnlyTheRefreshTapAsks` already say this.
2. **Row 3 can happen on a tap, and it does not badge (F3).** A forced fetch **came back** when this attempt moved `fetched_at` (a 2xx JSON body arrived, bound-fields s4-s5). If that body lacks a bound field's path, or carries it as a value that counts as missing (bound-fields s4: wrong type, `null`, `bad_value`), or a sensor field beside it is refused (`no_permission`, `unavailable`), the tap is row 3: the run row is `ok`, no badge, the stale mark stays for that field while it is past its limit, and the age line shows that field's old time, because (c) takes the oldest shown time. Why no badge: the tap was answered. The source replied, and the next tap gets the same reply, so a badge here would be one no tap can clear, and people learn to ignore a mark like that. The age line still says the old time, which is the honest answer. A forced fetch **failed** (row 2, badge) when the widget declares a `url` and this attempt did not move `fetched_at`, whatever fields.json's `error` says. The clock decides, not the code: `error` holds one code, and the fetch and the `steps` query run together (bound-fields s5 step 5), so a tap made offline with Motion access off can store `no_permission`, and read by its code that tap would come back with no badge though nothing new arrived. The network codes (`offline`, `timeout`, `http_status`, `too_large`, `tls`, `not_json`) say why a fetch failed; they do not decide that it did. A widget with no `url` makes no forced fetch: a tap on a sensor-only widget is row 1, or row 3 when its sensor is refused, never a failed fetch. In the rule this is `forcedFetchOK: true` for "came back", `false` for "failed" and nil for no `url`; `ageMoves: true` means this run's time is offered to (c), and (c) picks the missed field's older time (T-1862 item 2). The rule does not change; B5 maps fields.json's clocks onto `forcedFetchOK` with `RefreshOutcomeRule.forcedFetchOK(declaresURL:fetchedAtBefore:fetchedAtAfter:)` (T-1882; keyed on the clocks by T-2264, from Pernille's review T-1989 F2; wording Idris's, DRAFT until Maren confirms it).
3. **What run detail says for a refresh whose script ran but whose forced fetch failed (F2).** The row is `error` with T-1862's token as `error_type` (proposed `FetchFailed`); it has no file, line or traceback.


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: (d) What a refresh clears, scrolls sideways" style="--tw:724px" markdown="1">

| Key | Text | Where |
|---|---|---|
| `o.fetch` | Could not get new data | Activity row reason and run detail header, `error_type` = `RefreshOutcomeRule.fetchErrorType` (12.4, 12.5) |
| `t.tap` | From the widget | trigger `intent`, the widget's Refresh button: row line 2 and the run detail header (12.4's trigger words have none for it today) |
| `d.fetch` | The script ran fine, but new data did not arrive. The widget keeps its last good numbers until a refresh gets through. | run detail line under the header, beside `d.big` |

</div>


The header then reads "Could not get new data", "Failed · From the widget". Why these words: the person tapped Refresh and the badge sent them here. The first thing they need is that their script is not broken, so they do not go hunting through code. The second is that the numbers on the widget are old, and what clears the badge. There is no Traceback card and no Go to Line, because there is no line. The Output card shows the script's own output as usual. **Not in v1: the cause** ("no connection", "no answer in time"). The row has no key for fields.json's code, and fields.json keeps only the latest attempt, so an older run's detail would show another run's cause. Adding the cause needs a RunRow key (ADR-007 7.5), which is a schema change; it comes back as its own line if people ask for it.

### Proposed build lines (for Ines to place; not built, not on the board)

- **B1 (DSL, Pernille):** `ui.RefreshButton()` writes `{"t": "Button", "p": {"action": "pywidget.refresh"}}` with the `arrow.clockwise` label; `@widget.action` refuses names starting `pywidget.`; `ui.validate` and the schema accept a Button whose action is `pywidget.refresh` with no `actions` entry. Test: a tree with it validates in Python and Swift.
- **B2 (renderer, Idris, with T-0678):** map `pywidget.refresh` to the Refresh intent; draw the 32 pt circle and 44 pt tap area; add `invalidatableContent` to the age node and bound-field nodes; draw it where the author places it in accessoryRectangular and accessoryCircular (the system keeps it inactive until unlock; T-1806; accessoryCircular's cap of 0 tap controls was <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> by T-8089) and nothing in accessoryInline; under taps off, the s3.3 branch.
- **B3 (DSL and renderer):** an age node, `ui.Updated()`, that the renderer resolves to the oldest shown time by (c) "Which time" (bound fields drawn with a value, plus `sampled_at` when `stale_after` is set; T-1836) and draws the (c) forms as a <span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">ladder</span> of up to three steps, widest first (rewritten T-2064, Maren, 2026-11-04 8:05 PM ET, from Pernille's review T-1915 F2 and Idris's T-1947; DRAFT C51 for the words only, the ladder was decided in T-1797 and T-1859). Full "Updated {x}", then short "{x}", then, **for the weekday only**, abbreviated "{Wed}" (`.weekday(.abbreviated)`, 35.8 pt; "Wednesday" is 93.0 pt in small's 78 pt at xxxLarge, `age-line-qa.json` Altitude/A/\*/xxxL). The time ("1:52 PM") and the date ("12/31/26") stop at short: two steps. The time never drops, wraps or scales (`Text(date, style: .time)`, `fixedSize`). One decider: the renderer draws `ViewThatFits` of `AgeLine.ladder(for: line.form)` in that order (the decider Idris chose on the T-1440 line), so SwiftUI measures caption2 at the environment's Dynamic Type size in the real room; the view never reads `Line.visible`, which stays as the host rule tested against `age-line-qa.json` widths. Date and form come from `AgeLine.line(...)` with the one `now` (T-2013). The weekday and date formatters take the same time zone as the rule (`.environment(\.timeZone, tz)`), so the name and the day count agree. VoiceOver always reads the full line ("Updated at 1:52 PM", "Updated Wednesday"), whatever step is drawn.
- **B4 (premades, owner of `widgets/premade.py`):** `stamp()` becomes `ui.Updated()` in the bottom row; the stale branch ("Last read", warning glyph) goes. Closes T-0469 with Idris's reshoot.
- **B5 (runtime, Idris):** the refresh intent writes a failed run row when its forced fetch fails, so s1 row 4 shows the badge; scheduled reloads do not.

Open: glyph names (Idris, [recall]); the Lock Screen refresh tap on a phone, locked behind a passcode too, and on iOS 18, 27.1 and 27.2 (answered on the iOS 27.0 Simulator, and on 26.0 on an older main only, T-4433; the table under the constraint paragraph; the 26.0 rerun is T-13887's too); the system's pending look on a phone; the small-widget short form is settled above (T-1797: A, plus the abbreviated weekday at xxxLarge); Lock Screen text growth past 13 pt (Idris); C51 with the next creative batch.

## 11. Why the picture stopped updating (T-3290, Maren, 2026-11-07; words DRAFT C51, NOT APPROVED)

Read at HEAD aa76a3bfe: Widget/PyWidget.swift `drawn` (:42-69), Shared/TreeView.swift `CornerMark` (:86-140), Shared/LaneGuard.swift `WidgetLane.badged` (:32), Shared/WidgetStatus.swift `showsBadge` (:267) and the writers (:147-245), ADR-007 Amendment 4. **The gap.** The slot is built and drawn (`CornerMark`, `.badge` and `.stale`), but `entry.badged` is set only from the demoted list (`WidgetLane.badged`, flag off in Release). `showsBadge` has no caller outside tests, so no `status.json` outcome (script errors, timeouts, start_failed, oom_guard) draws a badge. A widget whose runs fail keeps its last picture with no mark until it crosses `stale_after`, and then shows the grey clock, which says "old", not "broken". Frames: `why-stale-light.jpg`, `why-stale-dark.jpg` (small and medium in full colour, the three Lock Screen families in vibrant), drawn by `draw_why_stale.py`; QA `why-stale-qa.json`.

**The decision in one sentence.** One mark says whether the picture is old or the run failed; the cause is said (VoiceOver) and shown one tap away (Activity), never written on a widget that still has a picture. Why: the slot is 16 pt in the content margin so it never covers the person's layout; any words there would, and in accented and vibrant a second glyph shape at 14-16 pt is a code nobody learns.

**What draws a mark** (with a last good render; s1 rows 4 and 5, first match wins; taps-off, s3.3, stays above both):


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 11. Why the picture stopped updating (T-3290, Maren, 2026-11-07; words DRAFT…, scrolls sideways" style="--tw:1206px" markdown="1">

| `status.json` | Mark | VoiceOver (combined element, s7) | Tap (s2) |
|---|---|---|---|
| missing, `ok`, `deferred` only, unknown word | none; the clock once past `stale_after` | the script's own label; `voiceover.stale` with the clock | the script's `widgetURL` |
| `expired` with no `failing_since` | as above | as above | as above |
| `error` (any type but `InternalError`), `timeout`, `stuck` | badge | `badge.script`: "{widget}. Last run failed at {time}. Showing the result from {good_time}." (today's `error_badge`) | Activity, `show=failed` |
| `error` with `InternalError` (start_failed, ADR-007 am. 4), `killed` | badge | `badge.norun`: "{widget}. Could not run at {time}. Showing the result from {good_time}. Opening [appname] updates it." | Activity, `show=failed` |
| `oom_guard` and `showsBadge` true, with `failing_since` set (T-10073: the run before the skips failed); with none, as `ok` | badge | `badge.memory`: "{widget}. Skipped to save memory since {time}. Showing the result from {good_time}." | Activity, All (12.4's oom_guard rule) |
| `expired` with `failing_since` set | badge (the failure still stands) | `badge.script` or `badge.norun` by `error_type` | Activity, `show=failed` |
| demoted for a run that never came back (`lane-moved` `killed`), when that run began after `ts` (T-10073; any other move draws nothing) | badge | `badge.moved`: "{widget}. Last run was stopped at {time}. It now updates when [appname] opens." | Activity, `show=failed` |

</div>


`{time}` is `status.json` `ts` (for memory, `oom_guard_since`, or `ts` when that is the year-1 under-way stamp); `{good_time}` is the tree's `sampled_at`, and with none the clause drops. Times as the age line writes them (s10 c). No exception message, file name or traceback in any string (s3 "No traceback, anywhere"). Medium and larger: the slot's `Link` is its own element, "Why it stopped updating. Opens Activity." (`badge.link`). Small: no separate target (s2), so the string carries no "Double-tap".

**Quiet.** A picture minutes old is not an error: nothing is drawn until the script's own `stale_after` passes, and then only the grey clock (light weight, `text.secondary`; 0.66 in vibrant). `deferred`, `busy`, a lone `expired` and the first oom_guard refusal of one reload draw nothing: they mend themselves, and the clock covers them if they last. Only a failed run turns the corner red, and the badge outranks the clock (s1). One glyph for every failure cause: the badge is `exclamationmark.circle.fill`, heavy, `status.danger`, as built.

**Families.** Small, medium, large, extra large: the s2 slot, unchanged geometry and knock-out halo. Badge contrast on the dark card at the slot's own point on the gradient: 3.96:1 small, 4.68:1 medium, 3.86:1 large (3:1 floor, 1.4.11); 6.54:1 on light (`why-stale-qa.json`; 0 slots over text). Dark ring (Maren, 2026-12-06, T-3291): those dark figures were measured against the card and came out 2.97 small, 3.42 medium, 2.91 large on the Simulator, so in Dark only the badge sits on a 19 pt `bg.sunken` disc (#06070C, the same with Increase Contrast) centred under the 16 pt glyph inside the 20 pt halo; it shows as a ring and through the glyph's cut-out "!". The heavy symbol draws a little past its 16 pt size (its red reaches 8.50 pt from the centre at worst on the Simulator, and the glyph sits about 0.12 pt up-left; it is not forced to the exact centre), so the 19 pt disc (Maren's call, 2026-12-06 7:20 PM, over the first 18 pt) leaves 1.0 pt of ring all round; CardMarksTests reads pure disc colour 9.0 pt out on 16 rays. Red on the ring: 8.05:1, 9.02:1 with Increase Contrast, in every size. Light keeps the plain knock-out; accented and vibrant are unchanged (no halo). accessoryRectangular: content 18 pt narrower, 14 pt glyph top-trailing (s5). accessoryCircular: 14 pt glyph in the square's top-trailing corner, clipping unverified (s8 item 2). accessoryInline: the badge replaces the leading symbol; the text stays. Vibrant: badge white 1.0, clock 0.66.

**No picture yet: the norun card.** With no tree and `error_type` `InternalError` or `killed`, s3's error card would say "Script error / Line 12" about a script that never ran. Variant (DRAFT C51): small `norun.title` "Could not run", `error.tap` "Tap to open"; medium adds `norun.detail` "Your script did not run" and "Failing since {time}" (as s3's medium); large and extra large: the medium words, no run list. accessoryCircular: glyph, "Open"; accessoryRectangular: glyph + "Could not run", the widget name, "Tap to open"; accessoryInline: glyph + "Could not run" (13 chars). VoiceOver `norun_card`: "{widget}. Could not run. Your script did not run. Double-tap to open its activity." Tap: `pywidget://open?widget=<id>&view=activity&show=failed` (no line to go to). Built: the s3 error card (T-0048, ef433720a9) and this norun variant (T-3291, adec3bfba7), both in StateCardView.swift; with no picture and a failed run the widget draws one of them, and "No view for this size" (TreeView.swift) is left only for a tree with no view for that family.

**How it clears.** The next `ok` from either lane clears `failing_since` and the outcome (`WidgetStatus.ok`), and the reload that follows the run drops the badge from every entry. Opening [appname] runs every placed widget (WidgetWriter.passIDs), so for norun and memory opening the app is the fix. The badge is read once per timeline and set on every entry, as `badged` is today; it never clears on its own, by time, or on `expired`, `deferred` or `busy`. A refresh tap that fails (s10 d) badges as before.

**The mark says one thing (T-10073, Idris, 2026-12-22; an Investor, #503 c7793162139, 9:44 PM ET 12-16: the mark stood on widgets "behaving correctly or recently refreshed").** The badge is drawn only while the widget's newest run failed, and the next good run takes it away. So four things that are no failed run no longer draw it: a widget the lane moved to [appname] (it stayed red for good, whatever its later runs did); runs skipped for memory after a good one; the widget's own try, on a run nobody tapped for, stopped by a limit only the widget has (its 2 s, a module only [appname] has), which now leaves the last run's word in `status.json`; and a refused Button tap (ADR-011 s4 M2). A stopped run found after a later good one no longer writes `killed` over it. Each keeps its row in Activity. Since T-11960 (the same day) the widget's own limits include the ones on a web request (its time, an answer over 256 KB), when the run then drew nothing, whatever the script did with the refusal; one [appname] would refuse too still draws the badge. The row's detail then says under "Why" which limit it was (DRAFT words, `LaneReadout.Words.cut`). The glyph, its colours and the words are unchanged, but for `badge_refused`, which T-11962 took out (below).

**A Button tap that was refused (T-11962, Maren, 2026-12-22): no sign of its own in the widget.** After a refused tap the widget draws the picture it had: no mark, no words, no new glyph, whatever the cause. A red mark that is already there stays, since the last run did fail. Two things go with the choice. Activity has to say in plain words why nothing ran, and since T-12055 it does. And a button whose taps can never be saved any more gets an answer at the next tap, not a mark (T-12056).

What each refusal leaves in Activity, read in the code at 2ba65fd183, before T-12055 (none has been seen on a phone). In the widget none of them leaves anything. *Since T-12055* each row below that reads "TapNotRun", red cross, reads "Didn't run", grey clock, with its line, and the two with no line of their own (the App Store build's changed button, the `pywidget://set` link) have one.


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: 11. Why the picture stopped updating (T-3290, Maren, 2026-11-07; words DRAFT…, scrolls sideways" style="--tw:960px" markdown="1">

| Why nothing ran | Activity today | Does tapping again help? |
|---|---|---|
| A run was going: a quick second tap, this widget's own update, or another widget's run in the widget's process | "Didn't run", grey clock | yes, once that run has ended |
| Too little memory. Only the App Store limits refuse for it, and no build has them on (T-8358) | "Skipped: memory was low", grey clock | yes |
| The widget was moved to [appname] | "Didn't run", grey clock | yes: the redraw sends the next tap there |
| The button changed after it was drawn, or its script now runs in [appname] | "TapNotRun", red cross, under Failed. In an App Store build, for a button that only changes a saved value: no line | yes: the redraw has the new button |
| Its function is gone from the script | "TapNotRun", red cross | no, but the next tap opens [appname], which says so (N2, ADR-011 s8) |
| Its save lost its turn or could not be written, or iOS stopped the tap while it waited | "TapNotRun", red cross (no line when the saved values' file stays locked for a second) | yes |
| **The saved values can't be read** (any button that runs something), **or are full** (64 KiB, a button that only changes one) | "TapNotRun", red cross | **never**, and the button looks the same each time |
| A link that saves a value and then opens something (`pywidget://set`), its save refused | **no line**; the link still opens | as its cause |

</div>


Near to these: a tap that finds a run iOS had stopped is refused as well, and the red mark it leaves is that run's (table above). A function that ran and whose values came to more than 64 KiB did fail, so its red mark is right. When a function's save comes second to another tap's, it is dropped ("conflict", grey question mark), and the widget shows the other tap's values. On iOS 27 a tap that [appname] runs in the background can be refused too and leaves the same. A tap that opens [appname] to run something is answered there by its notice. Three taps leave no line and need none: on a ready-made widget whose Pro has lapsed (it shows the Pro card), on one whose folder is gone, and in the moment the widget's process ends. Taps off at 100 failures (s3.3) is not built.

*What iOS draws by itself.* Checked: in T-11288's film (iPhone 17e Simulator, iOS 27.0, the dice, three clean taps that ran) the tapped button goes paler 0.29 to 0.39 s after the touch and comes back with the new picture at 1.3 to 2.0 s. Apple's page says that the system reloads the widget when `perform()` returns and that a button "doesn't remain in a pressed state"; ours returns the same way after a refusal. Only inferred from that: after a refused tap the button goes paler and comes back as it was. Not known: a phone, other widgets, the tinted looks, what VoiceOver says. A `Toggle` is a still picture today (ADR-011 s7); once it is live, its flip and its return are iOS's own sign.

*Why none:*
1. The picture is already the true answer: the count, the switch or the board stands where it was.
2. The refusal we expect most is a second tap while the first one runs. That widget changes a moment later, and a sign on it would be the very thing T-10073 took away: a mark on a widget that was just refreshed.
3. For every cause but values that are full or can't be read, the next tap runs, or opens [appname], which says why. I expect people to tap again without being told; nobody has watched them do it.
4. Each mark has one meaning: red, the last run failed; the clock, the picture is old. A third would have to be learned. If it stayed, no run would take it down, since none ran; one that goes by itself after a few seconds is possible (a second timeline entry), but it is a new visual idea for the Investors to approve, against a fault neither of them has reported.
5. Nothing shows that it happens often. The one phone log with taps in it (iPhone 15, 12-02 to 12-11, `research/inbound/505/`) holds 54, all on dice widgets, and not one was refused. None came within 2.5 s of the run before, so it says nothing about quick second taps.

*Who loses by it.* Someone who taps and puts the phone away at once, and someone whose button changes a thing the widget doesn't draw: neither can tell that the tap didn't count. For the second, the widget should draw what its button changes. Someone using VoiceOver can hear that the value is still the old one, and not why.

*The one cause with its own answer (T-12056).* What a button is drawn as doesn't look at the saved values (`TreeButtonTap.route`), so with them full or unreadable every tap ends the same way. After such a refusal the redraw is to draw that one button as its link, as it does when the function is gone, until something on that widget saves again. The next tap then opens [appname], which tries the save once more. If it is refused again, the notice says that the tap wasn't saved and why, and offers to clear the widget's saved values, asking first. The link, the notice and the alert are parts the app has; clearing a widget's saved values is new.

*In Activity (T-12055)* a tap that ran nothing is no failure: "Didn't run", the grey clock, not under Failed, and one line that says why and what to do. The words are in ide/spec.md 12.4 and 12.12 (`o.tapnorun`, `t.tapped`, `d.tap.*`), DRAFT (C51). `badge_refused` is out of `state-tokens.json`: it was the words of a mark nobody draws, and no Swift file read it.

*What would make this wrong.* (1) A phone's log of 200 taps or more has over 1 in 50 refused (rows with trigger `widget_action` that ran nothing, against all of that trigger's). The first answer is then fewer refusals, ADR-011 s11's shorter budget or queue, and a sign only if that fails. (2) An Investor or a tester thought a tap had counted when it hadn't. (3) On a phone the paler look can't be seen. (4) The App Store limits go on and refuse taps for memory. For 2 to 4 a sign goes to the Investors as a proposal with frames, starting from one that goes by itself.

**Build (Idris).** In `TreeProvider.drawn`, `.drawn` case: read `widgets/<id>/status.json` through `WidgetStatusStore`; `e.badged = WidgetLane.badged(...) || WidgetStatus.showsBadge(status, treeExists: true)` (since T-10073 `WidgetBadge.of(...) != nil` alone); change `showsBadge`'s `.expired` case to `status.failingSince != nil`. Carry the cause (`script`, `norun`, `memory`, `moved`) on the entry so `CornerMark` reads the s11 VoiceOver string instead of the fixed "Last run was stopped"; on medium and larger wrap the slot in `Link` to the route above. The norun card with the s3 error card. Tests: one per row of the table, the clear on `ok`, and `expired` after `error` keeping the badge.

**[appname]** is a placeholder: no product name is approved (creative/approved.md, Not yet approved item 12). Layout, glyphs and colours are approved item 2 and s2 as built; only the words wait on C51.

**What would make this wrong.** If testers read the one badge as "my script is broken" when the cause was ours (norun), a second glyph for norun comes back to me; and if the dark large slot measures under 3:1 on a device (the gradient is a CSS approximation), the badge takes a 1 pt ring in the halo.

## Chair ruling, 2026-10-25 8:08 PM ET (Ines): may a free user place a Pro premade on the Home Screen

Open item 1 above. Read: PROPOSAL-001 (options 2 and 3, questions 1-2), PROPOSAL-002 s5-s6 (3 free, 9 Pro; 6 and 6 under option 3), ADR-001 3.1 (C11, C12), L11 s1 and s3 (window effects, conversion assumptions), app-review-matrix.md rows 25 and 32 and the 3.1.1 and 2.5.16 lines in its section 1.

**Ruling: no. Placement follows the lock.** A free user sees every Pro premade as a live preview and cannot put it on the Home Screen, the Lock Screen or StandBy. No time-boxed trial placement in v1. No "one Pro premade of your choice" slot. The free share of the library (3 now; 6 if the Investors approve PROPOSAL-001 option 3) is the free user's Home Screen presence, and the user's own scripts as widgets stay free and unlimited. This sits inside every PROPOSAL-001 option: which premades are locked is configuration (the one flag file in the Pro purchase line); placement reads the same flag. If the Investors make all premades free, the rule has nothing to act on.

What it means in the build:
1. **Gallery and detail sheet (s6 as drawn).** The live preview runs the real premade on the user's own data, in every family it claims and in the gallery's three modes. The detail sheet's one primary action for a free user is "Unlock with Pro"; after purchase it becomes the add action. No source path, as drawn.
2. **The system widget picker.** The configuration list (the widget's App Intent entity query) offers the user's own widgets, the free premades, and Pro premades only when the entitlement is present. A free user never configures a Pro premade from the Home Screen side, so no locked widget is ever placed.
3. **Entitlement lost after placement** (refund, Family Sharing removed, restore on a new device not yet run). The app stops writing that premade's timeline and the widget shows a new state, the **Pro card**: lock glyph, the premade's name, "Needs Pro", "Tap to open". Never the last good render (that would keep the Pro content running unpaid), never blank, never a price or "Buy" on the Home Screen. Tap opens the premade's detail sheet. Priority: after the update card, before the error card (no run is made, so there is nothing to badge). Lock Screen families: glyph and "Needs Pro" only.
4. **Deltas:** Maren draws the Pro card in all families and the three modes, with its VoiceOver string ("{name}. Needs Pro. Tap to open in pywidget."), adds it to `state-tokens.json` `priority`, and checks it with `check_states.py`. Idris builds items 2 and 3 with the Pro purchase line, tested with the StoreKit configuration file (purchase, refund, restore). Board lines added.

Why, on conversion (arithmetic on L11's stated assumptions, not a forecast):
- The highest-intent moment we get is a free user tapping a Pro premade because they want it on their Home Screen. Preview-only meets that moment with the offer, every time. A trial spends it and moves the decision to the trial's end.
- The window is 10-13 selling days (L11 s1). With a 7-day trial and downloads spread evenly, users who arrive in the last 7 days reach the end of their trial after <span title="Our arithmetic estimate of what the idea would earn by day 30 (the $200 deadline) or day 90. It never raises a grade.">Day 30</span>: 54% to 70% of the window (7 of 13, 7 of 10). For a one-time purchase that is the same effect L11 found for trials on subscriptions: money moves out of the window.
- The live preview already removes most of what a trial would teach: it is the real widget with the user's own steps, sunrise and repository. What a trial adds is ownership on the Home Screen, and we could not tell whether it worked: the privacy label is "Data Not Collected", so the app measures no trial conversion. App Store Connect gives downloads and purchases in aggregate only.
- Pro must hold something worth $9.99 (PROPOSAL-001 s2: 29 sales at 30%, 24 at 15%). A free pick of one Pro premade gives away a ninth of option 2's contents to every user, and adds a choice screen and saved state, to save a decision the preview already makes easy.

Why, on App Review (tags as in the matrix; the guideline page is unread until #59, so these may only move up):
- 3.1.1 [snippet]: Pro is unlocked by one in-app purchase and nothing else; preview-only adds nothing beside it. A time-boxed trial of a non-consumable is, as I recall the guideline [recall], a second, zero-price non-consumable named as a trial, which must state its length, what stops at the end and the price before it starts. That is a second App Store Connect product (waits on the membership, Day 7, and the Paid Apps Agreement, Day 12), a second item for the reviewer to test, and a clock in our code. Not for a first submission.
- 2.5.16 [snippet]: widgets "should be related to the content and functionality of your app". A placed widget that turns into a sales notice when a trial ends is an advertisement on the Home Screen. Under this ruling no free user ever has one; the Pro card in item 3 appears only after a refund or a revoked share, and carries no price or sales copy.
  - **Correction, 2026-10-26 12:17 AM ET (Ines).** Wrong citation, my error. 2.5.16 (p. 20) only says widgets "should be related to the content and functionality of your app"; it does not bar sales copy. The bar is 4.4: extensions "may not include marketing, advertising, or in-app purchases" (p. 36), as Maren's T-0062 note above (5761b953) and CORRECTIONS P5 say. The ruling does not change: the Pro card carries no price or sales copy, now on 4.4's words. 4.4 also asks us to name the extensions in the app's marketing text; that goes to the store-page owner with P5.
- 2.3.1 and 2.5.19 (matrix rows 25 and 32): locked premades stay visible, previewable and named in the store text, so nothing is hidden and Pro's contents match the build. Rows 25 and 32 are unchanged by this ruling.

PROPOSAL-001: the ruling does not change options 1-5 or the price. A free trial is a price shape, so it is the Investors' (final pricing is a human checkpoint in the build brief, as PROPOSAL-001 states), not mine: question 2 now names it, with the company's recommendation (none in the launch window) and the default (none). ops/questions.md item 1 says the same.

Revisit: in 1.1, if App Store Connect shows Pro purchases under 1% of downloads (L11's low assumption) over the first 30 days on sale, test a trial then, with the Investors' approval of the price shape.

## Chair ruling, 2026-10-26 12:05 AM ET (Ines): no Pro premade needs a permission grant (5.1.1(ii))

Settles matrix row 42 (pywidget/docs/release/app-review-matrix.md, T-0061, 81ab40a7) and the second half of T-0063. Read: Guideline 5.1.1(ii)-(iv) in the Investors' #59 PDF myself (text extracted with tools/pdftext.swift; pp. 42-43, "Last Updated October 16, 2026"), L6 s1 and s8 (df971700), matrix rows 17, 18, 28, 42, 43, 44, PROPOSAL-002 s6, premade.py's data-source table (rows 4 and 5), ADR-007 Ruling 2, and the 8:08 PM ruling above.

Apple's text, 5.1.1(ii) (pp. 42-43): "Apps that collect user or usage data must secure user consent for the collection, even if such data is considered to be anonymous at the time of or immediately following collection. Paid functionality must not be dependent on or require a user to grant access to this data. Apps must also provide the customer with an easily accessible and understandable way to withdraw consent. Ensure your purpose strings clearly and completely describe your use of the data." And (iv) (p. 43): "Where possible, provide alternative solutions for users who don't grant consent. For example, if a user declines to share Location, offer the ability to manually enter an address."

**Ruling: Distance to a saved place and Altitude move to the free set. The build default is 5 free, 7 Pro, and no Pro premade asks for any permission.**
- Free (5): time and countdowns, sunrise and sunset, steps and floors, distance to a saved place, altitude.
- Pro (7): habit tracker, Shortcuts launcher, storage, day progress, quote of the day, world clocks, GitHub repository status (if it passes the cut line).
- Standing rule from now on: Pro never gates a premade, a device module or any feature that needs a permission grant (location, motion, notifications, or any later one). The `location` and `motion` modules stay free for every user's own scripts (ADR-001 3.1 C2). PROPOSAL-001 option 3's IDE features (themes, bundled packages, debugger, formatter) need no grant, so the rule costs that option nothing.

Why not the other two ways out in row 42:
- **(a) Read "this data" as collected data only, and change nothing.** Wrenna's scope note is a fair reading of the first two sentences, and the privacy label's "Data Not Collected" uses Apple's App Store Connect sense of "collect" (sent off the device). But the same paragraph then says "Ensure your purpose strings clearly and completely describe your use of the data", and that sentence binds every permission prompt, on-device or not. A reviewer who reads (ii) as a rule about permission grants in general has the paragraph on their side. A person reading the text cannot settle how App Review applies it; only a rejection would. A Pro distance widget that shows "Location is off" until the buyer grants location is the plainest case of "paid functionality ... dependent on" a grant I can draw.
- **(c) Keep them in Pro with a no-permission mode (T-0063's typed place).** Row 43 is right: a typed place cannot give "where you are now". Distance from a typed place to a saved place is a fixed number, and altitude for a typed place needs an elevation source over the network: a new third party, a new privacy-policy line, and a break with the privacy drafts' conditions (the same reason MET Norway left 1.0, ADR-001 9:16 PM). Neither is a working Pro feature. T-0063's typed place still applies to the free versions as row 43 says: a plain "Location is off" state, once, with no nag, and the saved place itself typed.

What it costs, and why it is still right by Day 30:
- Pro holds 7 premades, not 9. PROPOSAL-001's sale count for $9.99 does not change; what a buyer gets for it shrinks by two. The two that moved are the most immediately useful (ADR-007 Ruling 2 called distance "the premade a buyer understands in one glance"); as free premades they now do the job the free set exists for, showing the engine working on the Home Screen on day one, which is where the Pro tap starts.
- Against that: a 5.1.1(ii) rejection on the Day 17 submission costs at least one review round, days we do not have before Day 30 (the selling window is 10-13 days, L11 s1). Two Pro premades are worth less than that.
- Build cost: none beyond configuration. Free or Pro is one flag per premade in the Pro purchase line's flag file (T-0031); the 8:08 PM rules (preview, placement, Pro card) read the same flag.
- A side effect that helps: the gallery's live preview of a Pro premade runs on the user's own data (s6). With no Pro premade needing a grant, a free user's preview never raises a permission prompt for something they have not bought.

Deltas:
1. Idris: in T-0031's flag file, distance and altitude default to free. T-0063 closes its 5.1.1(ii) check against this ruling.
2. Odalys: a host test that fails if any premade flagged Pro declares a capability that needs a permission grant (location or motion, read from the premade's declared capabilities: its manifest `capabilities` once premades carry one, premade.py's data-source table until then), so the rule survives later changes to the split (board line).
3. Wrenna: the store page's <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G6</span> free sentence and matrix rows 28, 42 and 44 follow this ruling (board line with the exact text).
4. Maren: the gallery's Free chips now sit on five tiles; nothing else in s6 changes.

**What needs the Investors.** Which premades are free is part of PROPOSAL-002 s6 and of Pro's contents in PROPOSAL-001, both human checkpoints. The company builds to its default until they change it (PROPOSAL-002 status line), so this does not block work. ops/questions.md item 10 asks them to confirm the new split for the next report; no issue opened. If they put either premade back in Pro, the matrix row 42 risk (Medium) returns with it, and the report says so.

Ines, CEO

## Ruling, 2026-10-31 12:25 PM ET (Maren, with Idris, T-0684 part b, F19): what a just-placed, unset Python widget shows

**Option B, with one change: the card is drawn by the extension, never by Python, and it never reads a file.** An unset widget (id `new_widget`, no choice made in Edit Widget) draws one fixed "Choose a widget" card. Why: it is the only option that is right at placement, before the app has run once (iOS tells the app nothing, ADR-007 s5.1), and it hands no script a quiet takeover of every unset widget (A's third cost). Smallest version that still reads: one verb, one instruction. The fallback line "No view for this size" stays for a real missing file on a chosen widget; it is not this state. Not decided here: a widget that is set to a choice whose folder has no render yet; that is a separate state and needs its own line.

**Card grammar.** Follows the Pro card (s3.2): centred, whole-widget, no corner slot, no name line (the id `new_widget` is never shown), `text.primary` headline, `text.secondary` caption and glyph. It is not a fault, so the glyph is `text.secondary`, never `status.warning` or `status.danger`. Glyph: `square.dashed` [recall, Idris confirms the name]; accented: the glyph alone is accentable; vibrant: white 1.0. Layout per family: ProCardView's `content` switch with the name line removed.


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: Ruling, 2026-10-31 12:25 ET (Maren, with Idris, T-0684 part b, F19): what a…, scrolls sideways" style="--tw:888px" markdown="1">

| ID | Family | Copy (DRAFT, C51) |
|---|---|---|
| `unset.small` | systemSmall | glyph, "Choose a widget", "Touch and hold, then Edit Widget" |
| `unset.medium` | systemMedium | glyph, "Choose a widget", "Touch and hold this widget, then tap Edit Widget." |
| `unset.large` | systemLarge, systemExtraLarge | same words as medium; large and extra large stay mostly empty, as on the Pro card |
| `unset.circular` | accessoryCircular | glyph above "Choose" |
| `unset.rect` | accessoryRectangular | glyph + "Choose a widget", one line at the top |
| `unset.inline` | accessoryInline | glyph + "Choose a widget" (15 chars) |
| `unset.voiceover` | Home Screen families (`system*`) | "Amper. Not set to a widget yet. Touch and hold, then choose Edit Widget. Double-tap to open Amper." |
| `unset.voiceover.lock` (token `voiceover.unset_lock`; T-0891, DRAFT C51, 2026-11-03) | Lock Screen families (`accessory*`) | "Amper. Not set to a widget yet. Double-tap to open Amper." |

</div>


- **"Choose a widget" is the picker's own title** (`picker.intent.title`, s9; it read "Choose widget" when this was ruled and is "Choose a widget" in the T-1436 draft): one verb in both places. If Ines or the Investors change the s9 string, this headline follows it.
- **Lock Screen VoiceOver matches what the card shows (T-0891, T-0886 M1).** The card has no instruction line there, so the spoken label has none either: `voiceover.unset_lock`, picked by `family.hasPrefix("accessory")`. It is the Home Screen line without its touch-and-hold sentence, and it names no other route (Customize, Edit Widget): the Lock Screen path is [recall] and unread on a device, and a wrong instruction is worse than a short card. Smallest version that still reads: state, then tap. 0 hits for "touch", "hold", "app" and "Edit".
- **Lock Screen carries no instruction line**: editing a Lock Screen widget starts in Customize, not a touch-and-hold on the widget, and a wrong instruction is worse than a short card.
- **No "Tap to open" on this card**, the one departure from the card grammar: a second instruction would compete with the one that matters. The card is still the tap target.
- **Tap:** just the app. `widgetURL` with no route; nothing to open to, since no widget id is set. The foreground is the useful part: it lets the app write for any widget the person has chosen since. Small: `widgetURL`; medium and larger: the whole card.
- **Words never used:** error, fail, "No view", a price or a sales word, "App Store", the id `new_widget`. `check_states.py` should cover the new strings with the Pro card's rules plus the id.
- **Cost, stated plainly:** one drawn card, six layouts (small, medium, large and extra large share words). No file, no Python, no timeline entry. Redrawing is a sheet for the check scripts (`states-unset.png`), not done in this ruling.

**As built (Idris, 2026-10-31, T-0684).** `square.dashed` is a real symbol (unit test). A shipped build decides from the configuration alone and reads no file, as ruled. One difference, Debug only: the `-widget-run` and `-widget-install` test hooks write `widgets/new_widget`, and the WidgetKit checks place unset widgets to draw those trees, so in Debug an unset widget with a tree there draws it; no shipped path writes that folder. WidgetKit needs a timeline, so the card is one entry that never reloads, with no tree. Words are in `state-tokens.json` (`unset.*`, voiceover `unset`) and `check_states.py` carries the rules asked for above. Lock Screen families are checked by a rendered unit test, not on a device Lock Screen.

### Ruling, 2026-12-22 (Maren, T-11929): the same card while there is no widget to choose

Edit Widget lists only the widgets in a person's projects (T-10075), so with no project it opens on an empty list, and the card above sent people there. **The card now has a second set of words, used whenever that list would be empty.** Same card, same symbol, same tap.


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: Ruling, 2026-12-22 (Maren, T-11929): the same card while there is no widget to…, scrolls sideways" style="--tw:804px" markdown="1">

| ID (`unset.none.*`) | Family | Copy (inside the approved voice, `creative/approved.md` item 8) |
|---|---|---|
| `small` | systemSmall | glyph, "No widgets yet", "Make or get one in Amper" |
| `medium` | systemMedium, systemLarge, both extra large | glyph, "No widgets yet", "Make one in Amper, or get one from its Gallery." |
| `circular` | accessoryCircular | glyph above "No widgets yet" |
| `rect` | accessoryRectangular | glyph + "No widgets yet", then "Make or get one in Amper" |
| `inline` | accessoryInline | glyph + "No widgets yet" (14 chars) |
| `voiceover.unset_none` | every family | "Amper. No widgets yet. Double-tap to open Amper, then make or get one." |

</div>


- **One step, not two.** It never mentions Edit Widget: the card turns to "Choose a widget" by itself once there is one to choose, and that is when the second step is said. "Its Gallery", because iOS has a widget gallery too.
- **The Lock Screen does get a line here.** The reason it has none above is that a Lock Screen widget is not edited by touch and hold. Making a widget is the same from anywhere.
- **What it reads.** The 2026-10-31 ruling's "never reads a file" now holds for whether the card is drawn, not for its words: those come from the list Edit Widget itself uses (`WidgetChoiceQuery.offersNone`). No list written yet does not count as none: then the widgets Amper has sent count, as they do in Edit Widget.
- **When it changes.** The card's timeline still asks for nothing. Amper reloads the widgets when its projects get their first widget and when they lose their last (`ProjectStore.publishWidgets`).
- **The largest text.** The system symbol gives way before the words do (`ViewThatFits`), in both sets of words: at the largest text a widget sees, a small one has no room for both.
- **The round one's words stay inside the circle.** Two lines at most, 5 pt in from each side, in both sets of words. Without that, "No widgets" at the largest text was as wide as the circle and touched its edge (seen in the pictures of J-20261222-1850-land-chk-a5ab71-3-28d691). `ChooseCardPicturesTests` measures it: nothing lit within 2 pt of the edge.
- **Not covered by this ruling.** "Python location widget" lists only the widgets that ask for location. With projects but none of those, its list is empty and its card still said "Choose a widget". Built since (Idris, T-12128, 2026-12-23): it goes by its own list (`LocationWidgets.offered`) and has a third set of words, Maren's, `unset.location.*` and `voiceover.unset_location`, since "No widgets yet" is wrong for a person who has other widgets. `title`, `circular` and `inline`: "No location widgets" (19 chars). `small` and `rect`: "Make one in Amper". `medium` and up: "Make one in Amper that uses your location." VoiceOver, every family: "Amper. No location widgets. Double-tap to open Amper, then make one." Not seen drawn yet; `ChooseCardPicturesTests` draws it at every size. **Gone since (Idris, T-12879, 2026-12-25):** there is one kind of widget now, its list holds every widget, and location is something any of them can use. So the third set of words left with the location kind: `unset.location.*` and `voiceover.unset_location` are no longer in `state-tokens.json`.

**View on New Project (not part of this ruling, no change now).** It should stop writing `print("Hello from main.py")` and write a short widget template that declares `Widget()` with the project's own id, so the first save, place and choose shows something on the Home Screen. `templates/new_widget.py` is the likely source, with its refused `new_widget` id replaced; it stays unbundled for now. The script content is Pernille's API and the copy is for the Investors (C51), so this needs its own line. Until then the Hello line stays. I did not read the template file for this ruling.

## Ruling, 2026-11-12 11:46 AM ET (Maren, T-3565, from T-3561 F4): what a sensor premade shows when its sensor does not answer

Read at 5dfcf280b7: `widgets/premade/_premade.py` `kept_reading` and `notice`, `steps.py` `_kept`, the `kept_reading` calls in `distance.py` and `altitude.py` (all as fd775635d left them), s1, s10 (c) and (d), s11 "Quiet". Apple's saved HIG widgets page (`research/inbound/apple/index.tsv`, saved 2026-11-04 7:58 AM ET under T-1443): "show content quickly without hiding stale data behind placeholder content", and "consider displaying text that describes when the data was last updated".

**The case.** A Steps, Distance or Altitude widget run asks its sensor and gets no answer in time (`TimeoutError`). Since fd775635d: inside the premade's stale rule (`now - sampled_at < stale_after`; Steps 60 min, Distance and Altitude 30 min) it draws the kept reading again with that reading's own `sampled_at`, and the run ends `ok`. Past the rule it draws the `notice` card, "No step count / Could not get new data." (Distance and Altitude the same detail line), and the person's numbers are gone.

**(a) Past the stale rule: the kept reading with the stale treatment, not the notice.** The kept reading draws until its local day ends, with its own `sampled_at`, so the renderer's clock (s1 row 5) is on from the first entry and the age line (s10 c) says when it was read. The notice draws only when there is no kept reading from today (or it is malformed, as now).
- Why a person would agree: a sensor that did not answer once says nothing about the device or the numbers (T-3550). "1,240 steps, Updated 8:02 AM" with the clock is true and still useful; "No step count" is less true, because it is the same title the card uses for "This device does not count steps." It also takes away a number the person had, which is what Apple's line above warns against, and it breaks s1's rule that a failure keeps the last good render and marks it. s11 "Quiet": a condition that mends itself draws nothing new, and the clock covers it if it lasts.
- Why the local day is the cap: Steps and Altitude already show only today's reading (`since=local_midnight`), because yesterday's count is not today's. Distance gets the same cap past its rule: a distance stamped "Monday" is not one a person can act on. Inside the rule nothing changes for Distance (a fix from 11:50 PM still draws at 12:05 AM). For Distance this is replaced by the 2026-11-27 ruling below (T-4832): since T-4628 it keeps no fix, and every timeout draws "No recent location".
- What would make this wrong: if Wrenna's read test shows people read an old step count as today's total despite the clock and the age line, the notice comes back past a second, longer cap (for example 3 hours), and this section says so.

**(b) Inside the rule: dropping the failed-run badge is confirmed.** No badge, the reading's own time on the stamp, the clock when its time comes. The script did not fail: it handled a sensor that was slow, and the badge means "your run failed, look in Activity" (s11), where the person would find nothing to fix. Past the rule the same holds, so no badge there either; the clock is the one mark. This also covers a Refresh tap (s10 d) whose sensor times out: the age line does not move, which is the answer, as in T-1863 decision 2 ("the tap was answered"). A tap-only badge would need the premade to know its trigger; that comes back as its own line only if testers report a Refresh that seemed to do nothing.

**Build (Idris, one line, from T-3565).** In `kept_reading`, past the stale rule return the kept reading while it is from today's local day instead of None: Steps and Altitude drop the `< stale_after` cap and keep `since=local midnight`; Distance keeps its in-rule window and adds "or from today". The `notice` stays for no reading from today. Tests in `test_premade_sensor_timeout.py`: past the rule, same day, the tree carries the kept value and `sampled_at`, and the run is `ok`; past midnight (Steps, Altitude) and past rule plus midnight (Distance), the notice. No words change, so nothing here waits on C51.

## Ruling, 2026-11-27 (Maren, T-4832, from T-4700 M1): what Distance shows when Location does not answer

This replaces part (a) of the 2026-11-12 ruling, for Distance only. Part (b), no badge, still stands. Distance keeps no fix (T-4628). Instead, the last good tree stays.
- **Inside the 30-minute rule** (across midnight too): the last good tree stays as drawn, "as of 8:02 AM". At 30 minutes it gets the clock and "Last read 8:02 AM". No new words, no badge. The run writes nothing. It keeps only a tree drawn from a fix less than 30 minutes old, never a notice, so T-3561 F2 stays green. The file holds the fix's time, never a place.
- **Past it:** "No recent location" / "Could not get new data." No distance. VoiceOver reads "Distance, no recent location".
- **No reading ever:** the nofix card, "No location yet" / "Open Amper once to take a fix."

The words follow the approved voice (#141), so no C51 card is needed. Build: Pernille, an outcome that keeps the last tree with no badge; Idris, the sink; tests in test_premade_sensor_timeout.py. If the keep would break T-3561 F2, every timeout draws "past it", and this section will say so. Note for T-4834: tree.json's distance and bearing, read with the saved place, locate the person to about 0.1 km.

Why (Maren): the tree keeps a distance the person saw minutes ago, marked with its time. Past 30 minutes it shows the distance from where they were, not from where they are.

**Built, 2026-11-27 (Idris, T-4832): the fallback. The keep would break T-3561 F2, so every Distance timeout draws "past it".** A run can keep the last tree only by knowing that tree was drawn from a fix under 30 minutes old. The one place the run could learn that is a fix time in premade.json, and the run writes it while it reads, before the sink writes anything; that is T-3550's `_read_at` mark again. In F2's case (`test_premade_sensor_timeout.py`, STOPPED) a run finds Location off and its notice lands; the next run reads a fix and its tree never lands (a Stop after the read, a draw error, a refused write); a timeout ten minutes later finds a fix time 11 minutes old, writes nothing, and "Location is off" stays on the widget as if it were fresh. Telling a fix's tree from a notice would need the sink to read tree.json itself, which this ruling does not describe, and the keep outcome (Pernille's) is not built. So: `distance.py` draws "No recent location" / "Could not get new data." on every timeout, in the rule, across midnight and past it, with no distance and no badge, and VoiceOver reads "Distance, no recent location"; the nofix card is unchanged. Tests: `test_premade_sensor_timeout.py` (`assert_recent` in the real-runner sequences and the injected-clock cases, and `DistanceTimeoutWords` over every family); `test_premade_sensor_reading.py` knows the new title. If the keep comes back, it is a sink-side check of the standing tree (its own design line), and this section says so.

## The Investors' Pro tag list, 2026-11-18 (#324 A; recorded by Idris, T-4692, 2026-11-23)

Supersedes the Free/Pro split of the 2026-10-26 12:05 AM chair ruling above; its standing rule (Pro never gates a premade
that needs a permission grant) stays. The Investors answered "A" on <span title="A GitHub issue asking the Investors for something that is blocking work.">Urgent Request</span> #324 (an Investor, 12:36 AM ET 11-18,
(private) log/rulings.md): the Pro tags are
"Habit tracker, Focus timer, Flashcards, Day phases once it has buttons". Only that list sets a tag (charter 57, 58);
never whether a handler ran in the widget (showcase plan T-4672 s9). Of the premades built today only Habit tracker is
on it; Focus timer, Flashcards and Day phases join the Pro line when each is built with its buttons. #340 A (11-21
9:48 PM): a widget's refresh button is not a Pro button and tags nothing.

What the tag means is #41 (an Investor 00:27 AM ET 11-17): every premade works for everyone; a Pro-tagged one can have
its inputs set by anyone, and editing its design, layout or code needs Pro. `pywidget/runtime/pro-flags.json` carries
the tag as `"pro"`; `pro_flags.validate()` and `tests/test_pro_grants.py` read the two lines below.

- Free (11): Countdown, Sunrise and sunset, Steps and floors, Distance to a saved place, Altitude, Shortcuts launcher, Storage, Day progress, Quote of the day, World clocks, GitHub repository.
- Pro (1): Habit tracker.
{% endraw %}

</div>
