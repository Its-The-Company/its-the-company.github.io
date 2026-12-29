---
layout: "default"
title: "Custom fonts for 1.0: a proposal for the Investors&#x27; approve"
section: "documents"
description: "Both are free. Neither declares a Reserved Font Name. Nothing is bought."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/custom-fonts.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 53 · Sun Dec 13</span><span><code>pywidget/docs/research/custom-fonts.md</code></span></div><h1>Custom fonts for 1.0: a proposal for the Investors' approve</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, T-8748, 2026-12-13. Part of T-4477 (the Builder).

**Status: a proposal only.** No font file is added to the app, the widget, the repository or `log/assets.md` by this
note. A new typeface is creative identity (gate 2, `creative/approved.md`), so nothing ships before an Investor's
approve on the card `ops/requests/custom-fonts-card.md`. Every face proposed here is free, so gate 3 (money) is not
touched; any paid face would need its own approve, and none is proposed. The build is a separate board line that waits
on that approve and on the phone check below.

## 1. Where this comes from

- The widget survey's `custom-font` gap (`widget-survey/gaps.md`, rank 32): "a licensed typeface beyond the system's
  four designs (a handwritten note, a split-flap face)". One surveyed widget is closer with it: sticky-note
  (`widget-survey/time/sticky-note/`, "a tilted yellow note with a pin and a folded corner").
- The survey card's option B (`ops/requests/survey-three-decisions-card.md`): "the company first proposes specific
  fonts and their licences for your approve (any that cost money need your approve too)".
- an Investor, #521 c7681404405, 5:11 PM ET 12-13: "Yes to all!" (`log/rulings.md`, the 5:11 PM ET entry of 2026-12-13).
- The <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> of 2026-11-14 5:21 PM ET (#300, A) and `design/builder-dnd/README.md` line 96: fonts that come from
  outside the system wait on the one-day phone check (T-4286). Section 4 says how this proposal depends on it.

## 2. The proposal


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. The proposal, scrolls sideways" style="--tw:923px" markdown="1">

| <span title="How many people show, in their own words, that they want this.">Need</span> | Proposed | Why this one |
|---|---|---|
| Handwritten note, and the sticky note | **Patrick Hand** (Patrick Wagesreiter), SIL OFL 1.1 | A plain, upright print hand. It stays readable at widget sizes, which Apple's widget guidance asks for ("If you use a custom font, do so sparingly, and be sure it's easy for people to read at a glance", saved in `design/builder-dnd/README.md` line 44). Latin, Latin Extended and Vietnamese. |
| Split-flap face | **A code-drawn flap** (section 5) over **Oswald** (Vernon Adams, Kalapi Gajjar, Cyreal), SIL OFL 1.1 | A condensed sans with a weight axis (200 to 700), the shape of a departure board's letters. Latin, Latin Extended, Cyrillic, Vietnamese. The flap itself is drawn in code, not taken from a font. |

</div>


Both are free. Neither declares a Reserved Font Name. Nothing is bought.

## 3. Sizes, from the real files

Every figure is from the file itself, read through GitHub's official API from `google/fonts` at commit
`97b86ff6f36d` (2026-12-11), with folder listings from `gh api repos/google/fonts/contents/<licence>/<family>`. The
four files I measured were downloaded only into my scratch folder for T-8748. (This note said their sha256 hashes were
noted there; that folder was not found on 2026-12-25, so section 9 has hashes taken from the files fetched that day.) None of them is in the repository.
(True when this was written, 2026-12-13. T-8763 has since added two of them, Oswald and Patrick Hand, in
`pywidget/ios/Fonts/`, after the approve on #523: section 9.)

"Once" is the cost when one copy serves both the app and the widget. "Twice" is the cost when a copy goes into each
bundle (section 4). "gzip -9" is my estimate of the download cost: the file compressed with `gzip -9`. It is not
Apple's own figure, which App Store Connect reports only after a build is uploaded.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3. Sizes, from the real files, scrolls sideways" style="--tw:1568px" markdown="1">

| Face | File | Once (bytes) | Twice (bytes) | gzip -9 (bytes) | Licence | Reserved Font Name | Scripts |
|---|---|---:|---:|---:|---|---|---|
| **Patrick Hand** (proposed) | `ofl/patrickhand/PatrickHand-Regular.ttf` | 214,772 | 429,544 | 88,148 | OFL 1.1 | none declared | latin, latin-ext, vietnamese |
| **Oswald** (proposed) | `ofl/oswald/Oswald[wght].ttf` | 172,088 | 344,176 | 90,780 | OFL 1.1 | none declared | latin, latin-ext, cyrillic, cyrillic-ext, vietnamese |
| **Proposed set** | | **386,860** | **773,720** | **178,928** | | | |
| Caveat (alternative) | `ofl/caveat/Caveat[wght].ttf` | 403,648 | 807,296 | 216,854 | OFL 1.1 | none declared | latin, latin-ext, cyrillic, cyrillic-ext |
| Permanent Marker (alternative) | `apache/permanentmarker/PermanentMarker-Regular.ttf` | 74,632 | 149,264 | 41,517 | Apache 2.0 | (not an OFL term) | latin |
| Shadows Into Light (alternative) | `ofl/shadowsintolight/ShadowsIntoLight.ttf` | 54,304 | 108,608 | not measured | OFL 1.1 | none declared | latin |
| Gochi Hand (not proposed) | `ofl/gochihand/GochiHand-Regular.ttf` | 37,352 | 74,704 | not measured | OFL 1.1 | **"Gochi" and "Gochi Hand"** | latin |
| Kalam (not proposed) | `ofl/kalam/Kalam-Regular.ttf` | 427,360 per weight | 854,720 | not measured | OFL 1.1 | none declared | (three weights, each about 430 KB) |

</div>


For scale: the app already ships seven mask fonts of about 1.4 KB each (`pywidget/ios/Shared/Animation/Fonts/`).

Why not the alternatives:
- **Caveat** has the most character, but it is about twice the size of Patrick Hand and is harder to read small.
- **Permanent Marker** reads most like a marker on a sticky note and is the smallest good fit. Its letters cover Western European accents (all 64 accented Latin-1 letters) but only 10 of the 128
  Latin Extended-A letters, so not Polish or Czech; and it has a separate licence to carry (section 6.2). It is a fair swap for Patrick Hand
  if the Investors want the marker look. Answer B on the card picks it.
- **Shadows Into Light** is light and thin, so it is hard to read at the small widget size.
- **Gochi Hand** is the smallest, but it declares Reserved Font Names. Any trimmed copy would have to be renamed
  (section 6.1).

## 4. The widget extension doubles the cost unless the phone check passes

The widget extension is its own process, with its own bundle. Today each bundle lists its own fonts: `UIAppFonts` in
`pywidget/ios/App/Info.plist` (line 55) and in `pywidget/ios/Widget/Info.plist` (line 30). `project.yml` copies the
mask fonts into both targets (lines 288 and 690). Two routes:

- **Route 1, a copy in each bundle (the route used today).** It needs no new code. Each font costs **twice** its
  bytes: 773,720 bytes for the proposed set. I am not claiming that this route has been seen working on a phone for a
  font like these; the only fonts it carries today are the mask fonts.
- **Route 2, one copy, shared through the App Group.** The app bundles the font once and copies it into the App Group's
  `fonts/` folder. The extension registers it each time it starts, with `CTFontManagerRegisterFontsForURL`, scope
  `.process`. This is the T-4286 probe's route (`pywidget/ios/Shared/FontProbe.swift`). On the iPhone 17e Simulator it
  drew a widget in Pacifico on 12-12, and the extension's footprint went from 36.9 MB to 34.2 MB
  (`pywidget/docs/investigations/t4286-font-probe-result.md`). The phone half is still open ([`ops/plans/pywidget/plan.md`](pywidget-plan.html)
  line 13, item 17): the Home Screen at small size, StandBy, a restart, and the extension's memory. That list is
  for the Investors to try on their TestFlight install, and Idris's commit 933305bbc6 notes that no TestFlight build
  yet gives them a way to place the probe widget. Each font costs **once**: 386,860 bytes.

So the size is **once if the phone check passes, twice if it does not**. Neither figure is settled. The build line
waits on that check. If the check fails, Route 1 still works for bundled fonts, at the higher cost, and the Investors
see that figure here before they approve.

Not measured: trimming the files to the letters the app needs. `fontTools` is not installed here, and I did not
install it for a proposal. Section 6 gives each licence's rule in case the build trims them.

## 5. Split-flap: draw the flap in code over a free face

A widget gets no continuous motion (`widget-survey/time/README.md` line 59: "no sweeping second hand or flap
animation"). So on the Home Screen, a split-flap font cannot do more than a drawn flap; both show a still card.

- **Code-drawn flap (recommended).** Each character sits on a card: two halves with a thin seam across the middle, the
  lower half a shade darker, and small hinge marks at the sides. The face inside is Oswald, or for zero extra bytes,
  the system's own monospaced design, one of the four we already have. Inside the app (the Builder preview, the
  gallery), the top half can flip down with SwiftUI when the value changes. The widget shows the still card. Under
  Reduce Motion the app swaps the value without flipping. Contrast between the letter and the card is checked by a
  script, as for every pair we draw. Cost: the face's bytes only (0 for the system face, 172,088 once for Oswald).
- **A dedicated split-flap font.** It draws the seam into each glyph, so it cannot move in the app either. It looks
  wrong at the sizes the Builder lets people pick, because the seam scales with the letter. I found none in
  `google/fonts`. I did not read any foundry's site for one, so **no dedicated split-flap font is named or proposed
  here**, free or paid. If the Investors want one, the company reads one named font's licence at its primary source
  (signed out, one page at a time) and brings it back with its price as its own approve (gate 3).

## 6. Licence fine print, per family

### 6.1 SIL Open Font License 1.1: Patrick Hand, Oswald (and Caveat, Shadows Into Light, Gochi Hand, Kalam)

Read from each family's `OFL.txt` in `google/fonts` (copied into scratch, not into the repository).

- **Embedding in an app is allowed.** The licence grants the right to "use, study, copy, merge, embed, modify,
  redistribute, and sell modified and unmodified copies", and condition 2 says the font "may be bundled,
  redistributed and/or sold with any software, provided that each copy contains the above copyright notice and this
  license".
- **Licence text and acknowledgements.** Each copy must carry the copyright line and the licence. Plan: a Fonts group
  in the app's existing acknowledgements screen. That screen is built by `tools/acknowledgements.py` from
  `pywidget/licenses/components.json` into `pywidget/ios/Acknowledgements/`, whose groups have no Fonts group today.
  The group shows each face's copyright line and the full OFL text. The copyright lines are:
  - Patrick Hand: "Copyright (c) 2010-2012 Patrick Wagesreiter ((email withheld))".
  - Oswald: "Copyright 2016 The Oswald Project Authors (https://github.com/googlefonts/OswaldFont)".
- **Reserved Font Name.** Condition 3: a Modified Version may not use a Reserved Font Name. The licence counts a
  trimmed file (a subset) as a Modified Version. Patrick Hand, Oswald, Caveat, Shadows Into Light and Kalam declare
  none in their header, so a trimmed copy may keep its name. Gochi Hand declares "Gochi" and "Gochi Hand", so a trimmed
  copy would need a new name, and "Gochi Hand" could appear only on the untouched file.
- **Copyleft.** Condition 5: the font files, changed or not, stay under the OFL and no other licence. That reaches
  the font files only. It does not reach the app's code or the widgets people make: "The requirement for fonts to
  remain under this license does not apply to any document created using the Font Software."
- **Not sold alone.** Condition 1: no font may be sold by itself. Selling the app with the fonts bundled inside it is
  allowed.
- **No endorsement.** Condition 4: the author's name is not used to promote the app, beyond the acknowledgement.

### 6.2 Apache License 2.0: Permanent Marker (only if the Investors pick it)

Read from `apache/permanentmarker/LICENSE.txt` in `google/fonts`.

- Embedding and redistribution are allowed (section 4). A copy of the licence goes in the acknowledgements screen.
- If the font's source has a NOTICE file, its attributions travel with it (4(d)). The `google/fonts` folder has none.
  The upstream project was not checked, and the build line checks it.
- A changed file must carry a notice saying it was changed (4(b)). A trimmed copy counts as a changed file.
- It is a permissive licence with no copyleft, and it has no reserved name.

### 6.3 Commandment 6 and the asset log

Every face here was drawn by a person and published years before generative models: Patrick Hand in 2011, Oswald in
2012 (dates from each family's METADATA). None was made by AI. This note contains no specimen image; the build line's
previews are drawn in code, with the real font files, and use no generative model. At build time each font file gets a
row in `log/assets.md` with its source URL, size, sha256 and licence, as Pacifico's row does for the T-4286 probe. That
probe font stays in tester builds only and is not part of this proposal.

## 7. What the build would be (after approve, and after the phone check)

The build line on the board waits on both. It covers:

1. Add the approved files. Use Route 2 if plan.md item 17 passes on a phone, Route 1 if it does not, and record the
   measured size change of the built app.
2. Add a Fonts group to `pywidget/licenses/components.json`, so the acknowledgements screen shows each copyright line
   and licence.
3. Add a `log/assets.md` row for each file.
4. Offer the faces in the Builder's font choice (`font` kind `custom`, which the tree can already name). If a file is
   missing, fall back to the system face.
5. Draw the split-flap card in code, with the in-app flip and its Reduce Motion fallback.
6. Check whether Patrick Hand's missing Cyrillic letters fall back cleanly to the system face. I have not verified this.

## 8. What was checked, and what was not

- Checked: file sizes and licence files, through GitHub's official API (`gh api`, `google/fonts`). Letter coverage
  from each downloaded file's cmap table (accented Latin-1, Latin Extended-A, Cyrillic): Patrick Hand 64, 128, 0;
  Oswald 64, 128, 222; Caveat 64, 127, 220; Permanent Marker 64, 10, 0. The gzip sizes come
  from the four downloaded files. Each family's Reserved Font Name comes from the header of its `OFL.txt`.
- Not checked: the App Store's own download and install figures, which come only from an uploaded build. Trimmed sizes.
  Any foundry website. Permanent Marker's upstream NOTICE. Whether Route 2 holds on a phone (plan.md item 17).
- No web page outside the GitHub API was fetched for this note.

## 9. What was built, and its size, 2026-12-26 (Idris, T-8763)

**Two copies, 773,720 bytes.** The app and its one widget extension each hold both files, 214,772 + 172,088 bytes. That is
the higher of the two figures the Investors were shown on #523 (386,860 or 773,720). For part of 2026-12-25 it would have
been three copies, 1,160,580 bytes, because a second widget extension drew the projects that use location. T-12879 folded
that extension into the first one the same day.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 9. What was built, and its size, 2026-12-26 (Idris, T-8763), scrolls sideways" style="--tw:426px" markdown="1">

| | Bytes | Against #523 |
|---|---:|---|
| One shared copy (Route 2) | 386,860 | as told |
| Two copies (what is built now) | 773,720 | as told |

</div>


**Measured in the built app** (Debug build for the Simulator, 2026-12-26 11:46 AM ET, every file in `PyWidget.app` except the
test bundle): **223,874,026 bytes before, 224,675,830 after, 801,804 more**. The four font files are 773,720 of that. The two
licences on the Acknowledgements screen are the other 28,084: its JSON file, and its text file, which the app and the
preview extension each hold. "Before" is the same build with those bytes taken away, not a second build. The App Store's
own download size comes only from an uploaded build.

The phone check of one shared copy, which #523 says decides the route, is still open. It would save 386,860 bytes.

The files, fetched on 2026-12-25 from `google/fonts` at commit `97b86ff6f36d`. Their sizes are the ones in section 3. The git
blob hash of each is the one GitHub's API lists for that path at that commit.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 9. What was built, and its size, 2026-12-26 (Idris, T-8763), scrolls sideways" style="--tw:944px" markdown="1">

| File here (`pywidget/ios/Fonts/`) | sha256 | git blob |
|---|---|---|
| PatrickHand-Regular.ttf, 1.003 | 0f173b3e6cb6d1af25babf7f0057c5ac4ee11f9992b0469bb817e967ef4ad0fc | fb45ccdbd344ab7f9f4ae98792521405e48cda3e |
| PatrickHand-OFL.txt | 377f4f9c19e935228552478eb68cc2ed82910988a60ba60e2ac73b09f32d02d1 | 4d5f9447f48357b6a4ac294604954b274059d119 |
| Oswald-Variable.ttf, 4.103 (upstream `Oswald[wght].ttf`, renamed on disk) | 5b38c246e255a12f5712d640d56bcced0472466fc68983d2d0410ec0457c2817 | d1a3b9cb1325bf20b3a06ef9849d21c411212a3b |
| Oswald-OFL.txt | 0fd731a904b729a4e02eaf5e8ebd06783edd9abe400e8882760160230675b652 | 4d4e319b6114be0174e6de5d8090408f78dc65b8 |

</div>


**One difference inside Patrick Hand.** The font's own name table says "Copyright (c) 2012 Patrick Wagesreiter
((email withheld))"; its OFL.txt says 2010-2012, same holder and address. The credit uses OFL.txt's line.
`pywidget/ios/scripts/check_bundled_fonts.py` allows exactly that pair of lines and no other. Oswald's two lines are the same.
{% endraw %}

</div>
