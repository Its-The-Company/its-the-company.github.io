---
layout: "default"
title: "PyWidget&#x27;s alternate app icons: four options (DRAFT)"
section: "documents"
description: "Each option is Indent&#x27;s mark (draw_icons.py&#x27;s geometry, checked box for box) in the colours of a look PyWidget already has. No colour is new: the script reads each from its source file. The reference row in the pictures\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/alternate-icons.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 53 · Sun Dec 13</span><span><code>pywidget/docs/design/icon/alternate-icons.md</code></span></div><h1>PyWidget's alternate app icons: four options (DRAFT)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-13, from 9:05 PM ET (by `date`). Board line T-8858, step B8 of
[`pywidget/docs/research/designer-shortcuts-icons.md`](designer-shortcuts-icons.html) (section 3). Plan [`ops/plans/gallery-and-designer-build.md`](../company/gallery-and-designer-build.html),
from an Investor's approve on #524 (c7685006084, 8:54 PM ET; c7685071727, 8:58 PM ET), question 23: PyWidget's own
alternate icons are proposed together with the 1.0 icon.

> **DRAFT, not approved.** Each alternate icon is creative identity (charter gate 2), so each needs the Investors'
> own "approve", by name. Item 11 of `creative/approved.md` leaves them out in so many words. Nothing here goes into
> the app target, and the app shows none of them, until an Investor approves one. The mechanism that lets people
> pick one (B7, T-8857) waits for that.



## 1. First: the 1.0 icon is not settled

- **Today's icon is Indent, as the working copy only.** an Investor approved it on #92 (2026-11-01) and on #41
  (c6677927619, 2026-11-06): "I give your approval to show this icon as the working copy, although we will likely
  change it before 1.0" (`creative/approved.md` item 2). It ships in TestFlight builds from
  `pywidget/ios/scripts/app_icon.py`, drawn by `draw_icons.py` in this folder.
- **There is no 1.0 icon proposal on file.** I searched `creative/proposals/` (it holds only the site's top-bar logo
  request, T-2941, which is not the app icon), `pywidget/docs/proposals/` (PROPOSAL-003 is October's three
  directions, which ended in Indent as the working copy), the board and the repository for "1.0 icon". Every
  mention says the 1.0 icon "comes back as its own proposal". None has.
- **Two things in today's icon would need a decision anyway.** Its dark look uses the violet-to-coral Studio
  gradient, which item 9 ruled out ("the Studio design should NOT be purple"). And it has no clear look: it is an
  asset-catalog set of three PNGs (light, dark, tinted), and only an Icon Composer file carries a clear look.
- **So the alternates wait on the 1.0 icon.** Every option below keeps Indent's mark and changes only colours (and
  draws the knob as a hole, section 3), because App Review wants alternates to look like the app (2.3.8). If the 1.0 icon gets a new mark, these are
  redrawn on it: the mark is drawn in one place in `draw_alternates.py`, and the colours stay as they are. The card
  asks about the 1.0 icon first and about the alternates second.

## 2. The options

Each option is Indent's mark (`draw_icons.py`'s geometry, checked box for box) in the colours of a look PyWidget
already has. No colour is new: the script reads each from its source file. The reference row in the pictures is
today's working copy, drawn the same way for comparison. It is not an option.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. The options, scrolls sideways" style="--tw:1364px" markdown="1">

| Option | Light look | Dark look | Colours from | Why |
|---|---|---|---|---|
| **Swiss** | White mark on signal red `#C8281D` | Near-white code `#F0F0F0`, red switch `#FF6B5B`, on black `#0C0C0C` | `swiss-tokens.md` 2.1 (item 10, the default look) | The app's default look for now. In the light look, the red ground is the most distinct of the four at Home Screen size |
| **Studio** | Near-white code `#F0F0F0`, grey switch `#9C9C9C`, on dark grey `#191919` | The same on black `#0C0C0C` | `swiss-tokens.md` 2.2, Studio grey (item 9's black and dark grey) | A dark icon in both looks, for people who keep a dark Home Screen in light mode too |
| **Ember** | Brown-black code `#1B140F`, rust switch `#993608`, on cream `#FCF6EE` | Cream code, coral switch `#E88E6B`, on brown-black `#19120E` | `themes-pro/themes.json` Ember (item 5) | Warm. Matches the editor theme of the same name |
| **Fern** | Green-black code `#0F1A14`, green switch `#08662E`, on pale sage `#F1F8F2` | Pale code, green switch `#66B779`, on green-black `#0C1510` | `themes-pro/themes.json` Fern (item 5) | Calm. Matches the editor theme of the same name |

</div>


What each part takes: in Swiss light, the ground is the accent and the code and switch are the white ground colour
(`bgCanvas`); in Swiss dark and in Studio, the code is the text colour and the switch the accent; in Ember and Fern,
the code is the editor theme's text colour and the switch its keyword colour (the editor themes have no accent).
Graphite, the third editor theme, is left out: its slate blue switch (`#2E4376`) on near-white (`#F7F8FA`) is close
to today's light icon (cobalt `#2350B0` on paper). I didn't draw it to compare.

**My recommendation: Swiss and Studio, once the 1.0 icon is settled.** They are the two looks the app's own screens
use (items 9 and 10), and in the light look they are the only two you can tell from today's icon at a glance. In the
light look, Ember and Fern differ from today's icon mainly in the switch's colour and a faint tint in the ground. In
the dark look the four are closer: Swiss and Studio have the same code and ground there and differ only in the
switch (red or grey), and Studio's own light and dark looks are nearly the same (dark grey and black). When the screen
themes (T-8699, still being written in its own <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>) name their prebuilt themes, the list should follow them: one
alternate per prebuilt theme, drawn by the same script.

## 3. What iOS does with them, as Apple's own renderer shows it

Every picture here is rendered by `ictool`, the command-line tool inside Icon Composer (Xcode 27.1, Icon Composer
27.1, bundle 129), from the `.icon` file itself. Its six looks are the ones it names: Default (light), Dark,
ClearLight, ClearDark, TintedLight and TintedDark.

- **Light and dark:** each option keeps its own colours, with the renderer's highlight and shadow on the two
  layers. The layers are opaque: the file turns Icon Composer's translucency off (a choice made in the file, not
  by iOS), because with it on the ground showed through the lower code line and cut its contrast.
- **Clear and tinted: no ground colour, only the layers' brightness.** In ictool's renders those looks drop the
  ground colour and draw each layer in one material, keeping how bright each layer is. A first pass left the layers'
  own colours in, and the dark-on-light options (Ember, Fern, today's mark) came out faint. So every file sets Icon
  Composer's "tinted" appearance (its Mono, which covers both clear and tinted) to `draw_icons.py`'s own tinted
  greys: `#9E9E9E` for the code lines and white for the switch, so the switch is the brightest part, as in today's
  tinted icon.
- **Because every option uses those same greys, their clear and tinted pictures are identical**, byte for byte, to
  each other and to today's mark drawn the same way as an `.icon` (`qa.json`, `_same_in_every_row`). In ictool's
  renders, then, someone with a clear or tinted Home Screen would see no change on picking an alternate. The
  options could differ there only in brightness (other greys per option, which also changes how faint they get) or
  in shape. A different shape pulls against 2.3.8 ("similar to avoid creating confusion"), so I drew neither. It's
  a question for the 1.0 icon card.
- **The knob is a hole.** In today's icon the knob is a disc (`bg.surface` white in light, the ground in dark). In the clear and tinted looks
  that disc would turn into the same material as the switch and vanish, so here the switch is a pill with a round
  hole where the knob is. It looks the same in light and dark, and the knob still reads in clear and tinted.
- **Home Screen size** is 60 pt, so 180 px at 3x on an iPhone. `actool` names the primary icon's loose files
  `60x60@2x` (iPhone) and `76x76@2x~ipad` (iPad). The sheet shows 180 px 1:1. The 1024 px pictures are in
  `alternates/preview-1024/`.

**Measured** on the 180 px renders (5 by 5 pixels at each part, over the plain field), the floor being 3:1 for
graphics (WCAG 1.4.11). "Code" is the weakest of the three code lines; `qa.json` has each line:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3. What iOS does with them, as Apple&#x27;s own renderer shows it, scrolls sideways" style="--tw:960px" markdown="1">

| Row | Light: code, switch | Dark: code, switch | Clear light / dark: code, switch | Tinted light / dark: code, switch |
|---|---|---|---|---|
| Swiss | 5.79, 5.79 | 17.30, 6.78 | 2.51, 3.92 / 5.77, 12.53 | 2.98, 5.05 / 1.52, 2.25 |
| Studio | 15.57, 6.40 | 17.30, 7.11 | the same for every row | the same for every row |
| Ember | 16.94, 6.93 | 16.21, 7.43 | | |
| Fern | 16.46, 6.50 | 16.42, 7.71 | | |
| Indent (reference) | 15.78, 6.84 | 17.18, 7.13 | | |

</div>


Light and dark pass on every row. The clear and tinted figures are the renderer's treatment of the grey-and-white
mark, and the code lines fall below 3:1 in clear light and in both tinted looks for every option, as for today's
mark. The lowest are in the tinted dark look, which `ictool` draws dim at its default tint. They are reported, not
held to the floor. iOS draws the clear look over the person's own wallpaper with a live blur; here it sits on a plain
field, so those figures depend on the field.

**Two limits on the pictures.** They use ictool's default design generation, 27 (its `--design-generation` also
offers 26, whose renders differ slightly in shape and tint; the app runs on iOS 18 and later, so iOS 26 phones
are in scope), and its default tint, the purple: on a phone people pick their own tint.

**Size.** Compiled with `actool`, the reference alone makes a 4.8 MB `Assets.car`, and all five icons 23.4 MB:
about 4.6 MB more for each alternate (iPhone and iPad together, before App Store thinning; `qa.json`, `_actool`).
Shipping all four would add about 18 MB to the build before thinning. What a phone downloads after thinning is not
measured.

## 4. The `.icon` question: yes, they can be made here

Icon Composer files are folders: `icon.json` and an `Assets/` folder of layer pictures. I write them from Python,
in the format of Xcode 27.1's own empty template (`Icon Composer Icon.xctemplate`). Each icon has two layer groups:
`code` (three lines and the colon) and `switch`. Each layer is an SVG written by the script, with the ground and the
dark and tinted colours as fill specializations.

Three checks, all on this Mac mini, with no sign-in and nothing downloaded:

1. **`ictool` reads every file and renders all six looks.** It refuses what it can't read: an unknown appearance
   name, a rendition name it doesn't know, or a malformed gradient each stopped it during this work. So the keys
   used are keys it understands. That isn't proof that every key does what I meant. The pictures are the evidence
   for that, and I looked at each one.
2. **`actool` compiles them as alternates.** `xcrun actool` with the reference as the app icon and
   `--alternate-app-icon` for each option, at iOS 18.0 (the app's deployment target), for iPhone and iPad. It writes
   `Assets.car` and an Info.plist part whose `CFBundleIcons` and `CFBundleIcons~ipad` list exactly Ember, Fern,
   Studio and Swiss under `CFBundleAlternateIcons`, with no warnings (`qa.json`, `_actool`).
3. **`--check` (no render):** the files on disk are exactly what the script writes, no SVG has text, a picture or a
   link, the mark's boxes equal `draw_icons.py`'s `indent()`, and the clear and tinted greys equal its tinted set.

**For B7 (T-8857), once an icon is approved:** copy the approved `<Name>.icon` folders into the app's sources, add
them to the app target in `pywidget/ios/project.yml`, and name them in `ASSETCATALOG_COMPILER_ALTERNATE_APPICON_NAMES`.
Xcode then runs the same `actool` step as check 2. XcodeGen's handling of `.icon` folders is not checked (section
6). With `actool`, the names are the `.icon` folder names; that the build setting and `setAlternateIconName` take
the same names is expected but unchecked (B7).
Leave `ASSETCATALOG_COMPILER_INCLUDE_ALL_APPICON_ASSETS` off, so that a DRAFT file never ships.

## 5. The bans

- **Code-drawn only.** Rounded rectangles, circles and one pill with a hole, written by `draw_alternates.py`. No
  image model, no stock art, no font, no `<text>` and no `<image>` (checked). Apple's renderer adds the highlight
  and shadow, as it does to every icon.
- **No marks but ours.** No Apple symbol, no Python logo, no snake, no other app's icon. The mark is PyWidget's own
  working copy.
- **No new colours.** Every colour is read from an approved source (items 2, 5, 9 and 10): `tokens.json`,
  `swiss-tokens.md` 2.1 and 2.2, `themes-pro/themes.json` (its own status line still says DRAFT, but item 5 approved
  these values and they match the shipped `App/EditorThemes.xcassets`), and `draw_icons.py`'s tinted greys.
- **Not done (as for the October directions):** nobody has put these beside the rival apps' icons to look for a
  look-alike. That is a person's check, before an approve.

## 6. What I could not check

- **A device or the Simulator.** No icon was built into the app, and none was set with `setAlternateIconName`.
  The looks are `ictool`'s renders, at design generation 27 and the default tint. I take them to be what iOS
  draws, but they were not seen on a Home Screen, on iOS 26 or 27, or with a tint a person picked.
- **The App Store download size** after thinning (section 3 has the build's size).
- **iOS 18 devices.** The app supports iOS 18, which has no clear look. `actool` wrote loose fallback PNGs for the
  primary icon and put the rest in `Assets.car`. I didn't look inside it or at how iOS 18 draws the alternates.
- **Icon Composer's window.** I didn't open the files in the app itself (a window, not a command). `ictool` and
  `actool` read them.
- **Every key's meaning.** The `icon.json` keys were matched to Xcode's template and to the names inside Icon
  Composer, and checked by `ictool`'s refusals and by eye on the renders. Apple doesn't publish the format.
- **XcodeGen and `.icon` folders**, and whether `ASSETCATALOG_COMPILER_ALTERNATE_APPICON_NAMES` takes `.icon` names
  the same way as `actool`'s flag. That is B7's build check.
- **iPad sizes** (76 and 83.5 pt) were not rendered. Only the iPhone's 60 pt was.
- **The screen themes' own list** (T-8699): its page is not on main yet, so the options follow the looks that are.
- **Rival look-alikes** (section 5).

## 7. Files and how to rebuild

```
python3 pywidget/docs/design/icon/draw_alternates.py              # .icon files, renders, sheet, 1024 previews, qa.json
python3 pywidget/docs/design/icon/draw_alternates.py --check      # the .icon files match the script; no render
python3 pywidget/docs/design/icon/draw_alternates.py --big OUTDIR # also keep ictool's own 1024 px PNGs
```

It needs Xcode 27.1 (for `ictool` and `actool`) and Playwright's Chromium (for the sheet). `--check` needs neither.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 7. Files and how to rebuild, scrolls sideways" style="--tw:631px" markdown="1">

| File | What |
|---|---|
| `alternates/{Swiss,Studio,Ember,Fern}.icon` | The four DRAFT options, Icon Composer files |
| `alternates/Indent.icon` | Today's working copy as an Icon Composer file, for comparison only |
| `alternates/sheet-home.png` | Every row in all six looks at Home Screen size, 1:1 |
| `alternates/preview-1024/*.jpg` | Each option's light and dark looks at 1024 px, and the four shared clear and tinted looks |
| `alternates/qa.json` | Contrast per look, mask, file size, `_same_in_every_row`, `_actool` |

</div>


ictool's own 1024 px PNGs are 0.4 to 1.7 MB each (16-bit), so they stay out of the repository. `--big` writes them.
{% endraw %}

</div>
