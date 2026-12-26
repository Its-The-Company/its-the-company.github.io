---
layout: "default"
title: "Icon sets as a Project deliverable, and how they join whole-screen themes (T-9194)"
section: "documents"
description: "A project can hold an icon set: icons made of PyWidget&#x27;s own shapes, letters, a small drawing or the person&#x27;s own picture, in a theme&#x27;s colours, saved as pictures, which the person then adds to the Home Screen by hand\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/icon-sets.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/icon-sets.md</code></span></div><h1>Icon sets as a Project deliverable, and how they join whole-screen themes (T-9194)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
A project can hold an icon set: icons made of PyWidget's own shapes, letters, a small drawing or the person's own
picture, in a theme's colours, saved as pictures, which the person then adds to the Home Screen by hand in Shortcuts,
because iOS allows nothing else. This is the plan. Section 1, what the file holds, is built (T-9274, 2026-12-24).

Maren, 2026-12-14, from 12:10 PM ET, with Idris (iOS) named on the line. Asked by Evan (an Investor, #503 c7702181017,
9:23 AM ET 12-14): "put "Icon sets as a Project deliverable" on the board. integrate this with themes if it makes
sense". It sits beside the Project and deliverable model (ADR-008 section 23 and ADR-012 section 4), the designer plan
(T-8635, [`home-screen-designer.md`](home-screen-designer.html)), the whole-screen themes (T-8699, [`screen-themes.md`](screen-themes.html)) and the findings on Shortcuts
and app icons (T-8779, [`pywidget/docs/research/designer-shortcuts-icons.md`](designer-shortcuts-icons.html)). This page began as a plan and the screens
it plans are not built; section 1 now says what the reader does, and where the two differ from 12-14 it says so.
PyWidget's own alternate app icon is a separate line (T-8857) and this page leaves it alone.

The drawing is on the docs page, `documents/app/icon-sets.md`, as `documents/app/icon-sets.svg`, written by
`documents/app/icon_sets_svg.py` as rectangles, paths and words (no generated image, no outside asset;
`--check` holds every text to 4.5:1 on its ground and every mark to 3:1).

Step 1's screens are drawn (T-9272): the project page's Icon sets group, the set, one icon, the Theme sheet's icon row
with Redraw, and the set's steps, in light and dark on the iPhone 17e, in `pywidget/docs/design/icon-sets/` (`draw.py`
and five SVGs). They show nothing the recalled facts below say.

How each fact is marked, as in T-8779: **[repo]** our own code, plans or earlier findings, with the file; **[Apple]**
a developer.apple.com page the company saved, named in T-8779; **[recalled]** from memory and not read, so it goes on
the phone check and no text in the app relies on it until then.

## In two minutes

**What you will be able to do.** In a project, tap **+** and choose **Icon set**. You get a short list of icons. Each
has a name, a face (one of PyWidget's own shapes, up to two letters, a small drawing, or a picture of your own),
colours, and a place it leads to: a Page or a Script in the same project, or
an app or a shortcut whose name you type. PyWidget draws each as a 1024 by 1024 picture, and saves all of them to Files
or Photos in one go. It then lists, for each icon, the steps you do in Shortcuts to put it on your Home Screen. The
project page shows the set as its own group, **Icon sets**, beside Widgets and Pages.

**What iOS does not allow, said plainly.** No app can change another app's icon, and no app can add an icon to your
Home Screen. The only route iOS gives is the Shortcuts app: you make a shortcut whose action is Open App (or PyWidget's
Open Page or Run Script), choose **Add to Home Screen**, and pick the picture. You do that by hand, once for each icon,
which is about a minute each by our guess [recalled; not timed]. So an icon set is the one deliverable of the
three that PyWidget cannot put in place for you. A widget is placed with Add Widget; a Page opens in the app.

**The trade-off, plainly.** The icon you get is a bookmark that opens an app, not the app's own icon. The real icon
stays in the App Library and in search. In exchange you may use any picture you like, and it is the only way iOS
allows. We believe these icons open by way of Shortcuts, show no badge, have none of the app's long-press menu, and have
no dark or tinted version of their own [all recalled]. The app says none of this until the phone check has.

**Themes.** Yes, the sets join themes, in one direction and with one limit. A set **takes its colours from a theme**
(ground, mark, and the typeface of any letters) and remembers which theme and version. When the theme changes, the set
shows "older than this theme" and redraws in one tap, with Undo. A theme can **travel with its set**: sharing a theme
offers to include the set. **The limit:** a theme can never change an icon already on your Home Screen. That icon is a
picture iOS keeps. To change it, save the new picture and add it again. A theme also has a light and a dark look, and a
picture has only one.

**Whose they are.** A set you make is your own content. A set the company ships is creative identity and goes to the
Investors for an approve (`creative/approved.md`; gate 2), and nothing in it is made by an image model. That ban is for
the app's own look and the company's work, not for you: people using Edit with AI may use pictures made with AI
(an Investor, #633, 2026-12-24). So an icon of yours may be your own picture, made with AI or not, and PyWidget treats
both the same and asks neither. The AI in the app never makes a picture: it writes a small drawing, which is data the
reader checks ([`ai-across-the-app.md`](ai-across-the-app.html), question 3).

**What I recommend.** One new kind of project part, `icons`, holding a strictly read data file; the pictures drawn by the
renderer T-8853 already plans; handing over by T-8854's saving and T-8855's steps; the colours taken from a theme and
remembered; the theme file itself left unchanged. Ten board-sized steps, listed under "## Steps".

## What exists, and what it decides


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What exists, and what it decides, scrolls sideways" style="--tw:960px" markdown="1">

| What | Where | What it decides |
|---|---|---|
| A project's outputs are `widget`, `run`, `shortcut` and `page`; any other kind is refused with `bad_output`. A new kind arrives as a dated line in ADR-012 with its build step | `ADR-012-project-manifest.md` s4; `ProjectManifestReader.swift`; ADR-008 s25 (`control`, `live_activity`) [repo] | An icon set is a new output kind, `icons`, added the way those two are |
| The project screen shows Widgets, Pages, Scripts and Shared, in that order; an empty group shows no heading; `ProjectProductKind` is one list | ADR-008 s23.1; `ProjectParts.swift` [repo] | An Icon sets group fits as one more entry of that list, with the same empty rule |
| A designed icon is an optional `icon` on a designer tile (shape, ground, colour, letters); `LayoutIconPicture` draws a 1024 PNG, no alpha, no metadata. On the board, not built | T-8853; `designer-shortcuts-icons.md` B3 [repo] | The set reuses that renderer and those rules. There is no second renderer |
| Save to Files and add-only Photos; one Steps entry per designed icon, with the recipe and **I added it**. On the board, not built | T-8854, T-8855 [repo] | Handing over reuses both. This plan adds the one-go save of a whole set and the steps for a set |
| PyWidget gives Shortcuts **Open Page** and **Run Script** actions, so an icon can lead to a Page or a Script of ours | `pywidget/ios/App/Intents/` (`OpenPageIntent.swift`, `RunScriptIntents.swift`); research s1c [repo] | An icon's "leads to" for our own parts is a real action the person picks in Shortcuts |
| Add to Home Screen sets an icon only in Shortcuts' own screen; no public API makes, imports or lists a shortcut | research s2a, s2c [repo, recalled for the screen] | The by-hand step cannot be shortened by PyWidget |
| The shapes PyWidget offers for people's icon pictures are approved "for now", as drawn; never Apple's symbols or other companies' logos. No alternate icon of PyWidget's own is approved | `creative/approved.md` item 11 [repo] | The set uses only those shapes. More shapes, or a set the company ships, come for an approve |
| A theme is one strictly read file that holds a look and nothing else: four colours, corners, typeface, ground, kit, option values. It never holds a picture, an address or code | [`screen-themes.md`](screen-themes.html) s1 [repo] | Icons stay out of the theme file. A set points at a theme; the theme does not point at a set |
| Themes are applied where a widget is drawn, with no run. A picture on the Home Screen is not redrawn by anything | [`screen-themes.md`](screen-themes.html) s3, s4; research s2 [repo] | A theme change reaches widgets live and icons never. This is the limit above |
| Themes are shared by file with credit and a card on opening (T-8719); the Theme sheet is T-8716. Both on the board, not built | [`screen-themes.md`](screen-themes.html) Build steps [repo] | A set rides the same share and shows on the same sheet |
| 1.0's Gallery holds only the company's own items, plus sharing by file; no <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> of other people's work | [`ops/plans/pywidget/plan.md`](pywidget-plan.html) (#274 A) [repo] | A set is shared by file only. No shelf of everyone's sets |
| Other people's Python never runs in the app's own process; a shared item is data | ADR-006 s4 [repo] | A set is data (shape ids, colours, names, a drawing's numbers, the name of a picture file beside it), never code |
| People may use their own pictures, made with AI or not; the AI writes a drawing, never a picture | [`ai-across-the-app.md`](ai-across-the-app.html) question 3; an Investor #633 c8034978580 [repo] | The file can name a person's own picture and hold a drawing (T-9274) |

</div>


## 1. What an icon set is

A **set** is one small file, `pywidget.icons` version 1, kept in the project folder (for example `icons/tide.icons.json`)
and named by an output of kind `icons`. It is read strictly: a key the reader does not know refuses the file, so there is
no place in it for a web address or code. The reader is `IconSetReader.swift`, the drawing's is `IconDrawing.swift` (both
in `pywidget/ios/Core/Sources/PyWidgetCore/`), and every row below has its test in `IconSetReaderTests.swift` (T-9274).

```json
{"schema":"pywidget.icons","version":1,"name":"Tide icons","look":"light","ground":"#a8322d","mark":"#ffffff",
 "from_theme":{"id":"waves_red","name":"Waves red","revision":2},
 "icons":[
  {"id":"0b8e6f0a-1c1d-4a52-9f43-5a7be1a0c001","name":"Tides","shape":"other","leads_to":{"kind":"page","output":"tides"}},
  {"id":"0b8e6f0a-1c1d-4a52-9f43-5a7be1a0c002","name":"Beach","picture":"icons/beach.jpg","leads_to":{"kind":"app","name":"Photos"}},
  {"id":"0b8e6f0a-1c1d-4a52-9f43-5a7be1a0c003","name":"Sun","drawing":{"pieces":[
    {"kind":"circle","x":0.5,"y":0.5,"r":0.2,"fill":"mark"},
    {"kind":"path","points":[[0.2,0.8],[0.8,0.8,0.5,0.7]],"stroke":"#ffd9a0","width":0.05}]}}]}
```


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. What an icon set is, scrolls sideways" style="--tw:404px" markdown="1">

| Part | What it holds |
|---|---|
| **Name** | `name`, 1 to 40 scalars, no hidden characters, not only spaces |
| **Look** | `look`, `light` or `dark`: the look every picture in the set is drawn in. One look, because a saved picture has one |
| **Colours** | `ground` (one plain colour, `#rrggbb` in lower case) and `mark`. Each icon may hold its own `ground`, `mark` or both |
| **Typeface** | `typeface`, optional, for letters: a theme's word (`default`, `rounded`, `serif`, `monospaced`, `display`). It names a system face; no font file |
| **Credit** | `from_theme`, optional: the theme's `id`, `name`, `revision` (the theme file's own word for its counting version, 1 to 1,000,000) and `by` when it has one. For the "older than this theme" mark, and `name` so the project page can say which theme with no theme file on the phone. The set never needs the theme file to be read or drawn. `name` and `by` follow the theme file's own rule for them, not a set's (see "Hidden characters") |
| **Icons** | `icons`, a list in the person's order. It may be empty: a set just made. No limit of its own (see "Bounds") |
| **An icon** | `id` (a lower-case UUID, made once, never changed, no two the same), `name` (1 to 40 scalars: the name the person types in Shortcuts), **exactly one face**, its own colours if it has them, and `leads_to` |
| **Leads to** | `{"kind":"page","output":…}` with an output name of this project (ADR-012 section 4); `{"kind":"script","file":…}` with a project script's file, as Run Script picks it; `{"kind":"app","name":…}` or `{"kind":"shortcut","name":…}` with a typed name. Left out while the person has not chosen, which the app shows as "Choose one". It is a note that writes the steps. PyWidget never opens it, and never learns whether an app or shortcut of that name exists |

</div>


**The four faces.** An icon has exactly one of these keys; none or two is refused (`bad_icon`).


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 1. What an icon set is, scrolls sideways" style="--tw:404px" markdown="1">

| Key | What it holds |
|---|---|
| `shape` | An id from PyWidget's shape list: `chat`, `mail`, `camera`, `music`, `fitness`, `other`. The list and each shape's lines live in `IconShape` (IconDrawing.swift); they are approved for now (`creative/approved.md` item 11) |
| `letters` | 1 or 2 scalars, each a letter, a digit or a mark that belongs to a letter. No emoji (nor "ℹ", which Unicode calls a letter), no selector that asks for one (U+FE0E, U+FE0F) and no private-use scalar (Apple's logo is one): `bad_letters` |
| `drawing` | Pieces drawn in order, in a square that runs from 0 to 1 across and down. See "A drawing" |
| `picture` | The name of a picture file inside the project's folder: the person's own, made with AI or not. See "A person's own picture" |

</div>


**A person's own picture (T-9274; Ines 12-24, from an Investor #633 c8034978580).** The set's file never holds the
picture's bytes. It holds a **path from the project's folder** (`"picture":"icons/beach.jpg"`), and the picture is a
file beside the set, so the set stays small and readable, a backup or a share carries the picture as any project file,
and two icons may use one picture.

- **It is never an address.** Anything that starts like one (`https://`, `www.`, `data:`, `file:`) is refused as
  `picture_address`. A path must be relative, with no `..`, no backslash and no hidden character, at most 1,024 scalars,
  and end in `.png`, `.jpg` or `.jpeg` (`bad_picture`). A photo from an iPhone is often HEIC: the app turns it into one of
  these when the person picks it, so a set opens the same wherever it goes.
- **The file is looked at apart from the set.** Reading a set does not touch its pictures, so one lost picture never costs
  the person the other icons. `IconSetReader.pictureProblems(_:projectPath:)` then says, for each icon, what is wrong:
  `missing`; `outside` (the path leaves the folder or passes through a link); `not_a_file`; `too_large` (over 16 MiB);
  `too_many_pixels` (over 4,096 on a side); `unreadable` (not a PNG or JPEG, or cut short).
- **Why those bounds.** The renderer draws 1,024 pixels, so 4,096 is already four times what it can use, and a
  4,096 by 4,096 picture opened to draw takes 64 MB of memory, which the app can afford one at a time. 16 MiB is above any
  JPEG of that size and most PNGs. The app makes a bigger photo smaller when the person picks it; it is not refused there.
- **What the check does not do.** It reads the file's structure (its start, its size and its end), not every pixel. A
  picture damaged in the middle passes here and fails when it is drawn; T-8853's renderer must say so then.
- A picture need not be square: the renderer fills the square with its middle. Its colours are the person's, so the
  contrast check leaves it alone.

**A drawing.** What the AI writes for an icon, and the Builder may one day: `{"pieces":[…]}`, each piece one of three.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 1. What an icon set is, scrolls sideways" style="--tw:404px" markdown="1">

| Piece | Keys |
|---|---|
| `circle` | `x`, `y` (its middle), `r`, and `fill`, `stroke` or both |
| `path` | `points`, `closed` (optional; true joins the end to the start), and `fill`, `stroke` or both. A point is `[x, y]`, or `[x, y, bx, by]` when the line that arrives at it is a curve through (bx, by) at its middle: the Builder's Shape writes its points the same way (T-8563) |
| `sign` | `sign` (an id from the shape list), `x`, `y` (its middle), `size` (the side of its box), `stroke`. Its line keeps the shape's own thickness |

</div>


- `fill` and `stroke` are a colour: `"mark"` or `"ground"`, which follow the icon's own and so change with **Redraw in this
  theme**, or `#rrggbb`. `stroke` on a circle or path needs `width`, and `width` needs `stroke`. Lines end and turn round.
- `x`, `y` and points go from -1 to 2, so a circle may hang over the edge, which cuts it. `r` and `size` are over 0 and at
  most 2; `width` is over 0 and at most 1.
- There is no text, gradient, see-through colour or turning yet. Each is a new key, so an older app refuses it and says so.
- **What a drawing can't be, each with its own reason:** one that names an Apple symbol (`apple_symbol`), a picture
  (`picture_in_drawing`), a font file (`font_in_drawing`), an address (`address_in_drawing`) or code (`code_in_drawing`).
  All of them are refused by the strict keys in any case; the reason is there so that Claude is told what to write
  instead (T-9280).

**Bounds, and why.** A set has no limit on icons; what can be too much is what one picture or one file costs.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 1. What an icon set is, scrolls sideways" style="--tw:575px" markdown="1">

| Bound | Number | Why |
|---|---|---|
| Points in one path | 2 to 100 | A path that crosses itself costs the cube of its points. Measured on the Mac mini, the worst path we could make at 1,024 pixels, filled and stroked: 0.05 s for 100 points, 0.22 s for 200, 7.2 s for 500 |
| Points in one drawing | 2,000 | The worst drawing within all three bounds took under 1 s there; an ordinary one of the same size 0.01 to 0.1 s. Not measured on an iPhone |
| Pieces in one drawing | 1 to 200 | The same measure |
| The file | 4 MiB | A plain icon is about 150 bytes, and the largest drawing about 80 KB, so this is thousands of plain icons or some fifty of the largest drawings; it is there so a file that is no set is refused before it is read. The person meets it as "too large", never as a number of icons |

</div>


**What a set never holds:** a picture's bytes, a font file, a web address, code, an SF Symbol, or a name list of other
companies' apps. The person types an app's name; PyWidget ships none. PyWidget can't tell what a person's own picture
shows, and doesn't look.

**Hidden characters.** A control character, or one that takes no space and shows nothing (a zero-width space, a
direction change, a filler), is refused as `hidden_character` in every name the set gives and in letters, so a name shows
all it holds. The rule is a little wider than a project name's; like that one, it refuses the joiner inside some emoji (a
family), while plain emoji pass. **A credit is the exception:** `from_theme`'s `name` and `by` are the theme's words, so
they take what the theme file's reader takes, joiners and all (Persian and Hindi spell with one), and a set can credit any
theme there is. Only a control character that reader refuses (U+0000 to U+001F, U+007F) is `hidden_character` there; an
empty one, one over 40 scalars, or one with `://` or `www.` in it is `bad_name`.

**The bytes.** `IconSetReader.write` has one way to write a set (this order of keys, no spaces, numbers as short as they
go, one line end), and reads back what it wrote before handing it over, so the app can't write a set it would refuse. A
set the app wrote is read and written to the same bytes. One written by hand is read, and comes out in this form.

**Checked on save.** The shape keeps 3:1 against its ground and any letters 4.5:1, as T-8853 checks. A set that fails is
not refused: `IconSetFile.contrastFindings` says which icon fails and offers the nearest mark and the nearest ground that
pass. A drawing fails only when none of its colours reaches 3:1, because one soft colour beside a clear one is a choice.
A "piece of the screen's waves" as a ground is not in a set: it depends on where a tile sits on a page, so it stays a
designer-tile feature (T-8853).

**Pictures out.** Drawn by `LayoutIconPicture` (T-8853): 1024 by 1024, no alpha, no text or EXIF chunk (so a photo's place
and date don't travel with an icon), the same bytes twice. Letters are drawn by the system font at runtime; no font file
ships. The theme's typeface applies to them when the colours come from a theme.

### Options for what an icon is made of


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Options for what an icon is made of, scrolls sideways" style="--tw:960px" markdown="1">

| Option | Cost | Risk |
|---|---|---|
| **A. Data only: PyWidget's shapes, colours, letters, a small drawing, or the name of a person's own picture** (recommended; built in T-9274) | One strict reader; reuses T-8853's renderer | A set stays safe to open from anyone: a drawing is numbers and colours, and a picture is a file the project already holds |
| B. An icon drawn in the Builder, on a square canvas | A new canvas kind in the Builder, its checker and its compiler | The largest cost. A shared set would then carry designs, which is a bigger thing to read strictly |
| C. An icon drawn by a person's Python | A run to make each picture; the same run for a shared set | Other people's code to run for a picture, against ADR-006 s4. Not proposed |

</div>


A is built. B is left open: a later version can add a fifth face that names a Builder design without changing the four
that exist.

## 2. How a project holds a set

- **A manifest output.** `{"kind": "icons", "file": "icons/tide.icons.json", "title": "Tide icons"}`. The reader checks the
  file is a regular file inside the folder with the `.icons.json` ending, as it does for a Page's `view`. A project may have
  several sets. The kind is a dated line in ADR-012, written with the build step, not before.
- **A group on the project page.** **Icon sets**, after Pages and before Scripts, with Shared last. An empty group shows no
  heading (ADR-008 s23.1). Tapping a set opens it (section 3). The group's place is a company decision; it is the one
  place on the page that draws the set's icons themselves, small.
- **Where it sits among the deliverables.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 2. How a project holds a set, scrolls sideways" style="--tw:926px" markdown="1">

| Deliverable | What the person makes | How it is handed over | Who puts it in place |
|---|---|---|---|
| Widget | a drawing and its code | added from the Home Screen's Add Widget, or by the designer's steps | the person, with iOS's own Add Widget |
| Page | a screen | opened in the app | the app |
| Script | code that draws nothing | run by hand, or from a shortcut | the app or the person's shortcut |
| **Icon set** | a list of icons | pictures saved to Files or Photos, and steps | **only the person, in Shortcuts, once for each icon** |

</div>


## 3. Handing a set over

1. **Make it.** Add an icon: a name, a face (a shape, letters, a drawing or a picture of your own), colours, and where it leads. For a Page or Script of the project,
   the app picks from its own list (a Page by its output name, a Script by its file). The sheet looks like the designer's Icon sheet, with a grid.
2. **Save the pictures.** **Save all** sends every picture to a Files folder, named by icon, or to Photos with add-only
   access, as T-8854 does for one. One save for the whole set.
3. **Do the steps.** The set's steps, for each icon: make a shortcut with Open App, Open Page or Run Script (the action
   named from `leads_to`); choose Add to Home Screen; pick the saved picture; type the name; tap Add. Each step has the
   person's own **I added it**. PyWidget cannot tell when it is done [recalled; T-8779 s2c]. The recipe names the action,
   not the screen path, which moves between iOS releases.
4. **Share it.** As a file through the share sheet, to another PyWidget. The opening card shows the name, `by`, which
   theme it took its colours from, and the icons. Targets that point at parts of the sender's project (`page`,
   `script`) become "choose one" on the receiver's phone. A set that names pictures of the person's own is shared with
   those files beside it, or the receiver sees which icons lack theirs. No shelf of other people's sets in 1.0.

### Options for how a person gets icons on the Home Screen


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: Options for how a person gets icons on the Home Screen, scrolls sideways" style="--tw:1278px" markdown="1">

| Option | What it is | Cost | Risk and limits |
|---|---|---|---|
| **A. Shortcuts' Add to Home Screen** (recommended) | A bookmark with our picture; by hand, once for each icon | Pictures, steps; no new API | Opens by way of Shortcuts; no badge; no long-press menu of the app; the real icon stays; no dark or tinted version [all recalled]. Cannot be shortened by PyWidget |
| B. Icon tiles in a launcher widget | A Small or Medium widget that shows the pictures and opens through PyWidget; the Shortcuts launcher premade already runs a shortcut from a tile | A later step, feeding its tiles from a set | It is a widget, not an icon: it takes widget sizes and cannot sit in the Dock or in a folder [recalled]. The tap goes widget, PyWidget, then the target, and shows PyWidget on the way (research s1b). It would follow a theme live, which A cannot |
| C. A profile or web clip | An install through Settings | n/a | Not offered: a second odd way to do one job, and Guideline 5.5 treats apps that offer profiles under the MDM rules [recalled] |
| D. PyWidget's own alternate icon | Our app's icon, chosen in Settings | n/a | A separate line (T-8857); each icon is creative identity |

</div>


## 4. How the sets join themes

**The question.** Evan: "integrate this with themes if it makes sense." It makes sense for the look, and it cannot for the
phone. A theme already holds what an icon needs: a ground, an accent for the mark, a typeface. A person who has chosen
Waves red for the whole Home Screen would reasonably want icons that match. What a theme cannot do is reach a Home Screen
icon after it was added.

### Options for the join


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: Options for the join, scrolls sideways" style="--tw:1280px" markdown="1">

| Option | What it means | Cost | Risk |
|---|---|---|---|
| A. The theme file points at a set | A new `icon_set` key in `pywidget.theme` | A reader change in T-8712's file; a theme version up | A look file would hold a pointer to content, against its own rule that it holds a look and nothing else. The pointer dangles on a phone that lacks the set. Blocked on T-8712 |
| **B. The set takes a theme's colours and remembers it; a theme can travel with its set** (recommended) | **The set holds its own colours and `from_theme`. The Theme sheet lists the sets made from the theme in force. Sharing a theme offers to include them** | A mark on the set, a row on the Theme sheet and a bundle in the share (T-8716, T-8719) | A set is a copy of the colours at one time, not a live link. That is the truth about a Home Screen icon, and the app says it |
| C. No join | A set has its own colours only | Smallest | A person re-colours every set by hand after a theme change. It does not answer Evan's ask |

</div>


**B in practice.**

- **Taking colours.** In a set, **Take colours from a theme** copies the theme's background, its accent (or foreground, whichever
  keeps 3:1) and its typeface for letters, in the set's look. It records `from_theme` (id, name, revision and `by`,
  each as the theme file has it). The theme in force
  for the Home Screen is the first one offered. The contrast check of section 1 runs. A theme with a tiled or gradient ground gives
  its first colour: a piece of the waves belongs to a place, not a set.
- **When the theme changes.** The set shows "older than Waves red, version 3". **Redraw in this theme** is one tap and has
  Undo, and changes only the set's colours. It then offers the steps again for every icon whose picture changed, because
  nothing on the Home Screen changed.
- **What the Theme sheet shows.** One row under the theme: "Icons made from this theme: Tide icons (4), older than this
  theme. Redraw." Nothing in the theme's own file changes.
- **Sharing.** Sharing a theme offers **Include icon sets** and sends the theme file and the set files together in one
  share. The opening card reads "Waves red, with 4 icons". A set opened alone says which theme it took its colours from, and
  works without it. A set never needs the theme file to be drawn.
- **Light and dark.** A theme has two looks; a picture has one. The set is drawn in its `look`. For both, make two sets.
  How iOS draws a Shortcuts bookmark icon in the dark and tinted Home Screen styles is not checked [recalled]; it is on the
  phone check.

## 5. What needs the Investors (gate 2 and the rest)


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 5. What needs the Investors (gate 2 and the rest), scrolls sideways" style="--tw:916px" markdown="1">

| Part | Needs an approve? | Why |
|---|---|---|
| The icons part, its file, its screens and the steps | No | Company decisions; screens are drawn in the approved Swiss set |
| The shapes people draw with | Already approved "for now" (item 11) | As drawn in the T-8779 frames; more shapes, or a changed look, come back |
| **A set the company ships** (a Gallery example, a set in a theme the company ships) | Yes | Creative identity; each comes with previews on a <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span> card. The company would draw the icons itself, code-drawn |
| A set a person makes | No | Their own content, as their own colours in the Builder are |
| Swiss, Ember, Fern or Graphite as widget themes carrying a set | Yes, with the theme (T-8720's card) | Item 10 and item 5 do not cover them |
| PyWidget's own alternate app icon | Yes, each icon | A separate line (T-8857); not this plan |
| A shelf of everyone's sets | Yes | The same six decisions as a shelf of themes ([`screen-themes.md`](screen-themes.html) s5; #274 A) |

</div>


## 6. App Review and privacy

- **2.5.8** (no alternate home screen environments): it holds as it does for T-8779's icon pictures. PyWidget only draws and
  saves a picture; the person makes each shortcut and sets each icon in Shortcuts, on the real Home Screen. The review notes
  say so when it ships.
- **2.3.1.** Words say what is true: "Save the pictures" and "Steps to add each icon", never "adds the icons to your Home
  Screen". The app never says it changed an icon.
- **2.3.8, 2.3.9, 4.1(c), 5.2.** No other app's icon, logo, brand colour or name list. A typed name stays the person's. No
  SF Symbol in a picture (the SF Symbols terms bar it, as T-8779 s2e quotes).
- **4.2.** A set is part of an app that builds widgets and Pages; it needs no Shortcuts to be useful.
- **Privacy.** A set stays on the phone. A shared file holds a `by` name only if the person types one. Photos access stays
  add-only (T-8854). Nothing is sent anywhere. With the AI (step 9), the set goes to Anthropic with the person's own key, on
  Send, as the layout does. The set only names a picture of the person's own; the picture itself goes only when the
  person adds it to the message. Saving an icon writes a new picture, so a photo's place and date stay behind.

## Recommendation

**Icon sets are a new kind of project part: a strictly read data file, drawn by PyWidget's own renderer, handed over as
pictures and steps, and put on the Home Screen by the person in Shortcuts. They join themes by taking a theme's colours
and remembering which, not by living in the theme file.**

1. **The part.** Output kind `icons`, file `pywidget.icons` version 1, group on the project page.
2. **The renderer.** T-8853's `LayoutIconPicture`; no second one.
3. **The handing over.** T-8854's saving, T-8855's steps; one save for a whole set.
4. **The join.** Take colours; "older than this theme"; a row on the Theme sheet; shared with the theme on request. The
   theme file does not change.
5. **The honesty.** The Shortcuts trade-off is said before the person starts, and the phone check owns the unverified parts.

What it costs: ten board lines. What it risks most: the by-hand route. If people will not do a minute of Shortcuts for each
icon, the set is a good set of pictures that stays in Files. Option B in section 3 (tiles in a launcher widget) is the
answer to that, and is left for after the phone check says how the by-hand route feels.

## Steps

Board-line-sized, in order. Owners are a suggestion for the Operator; every line's code is reviewed by someone other than
its author. The lines named T-8712 to T-8720 and T-8853 to T-8856 are already on the board and are not redone here.
No line here touches T-8857. Tests are written first and seen red.

1. Title: Draw the icon set screens. Owner: Maren. Priority: P1. Needs: nothing built; uses the shapes already approved
   for now. Done when: file: pywidget/docs/design/icon-sets/ (new) holds draw.py and its SVGs for the project page's Icon
   sets group, the set screen (grid, an icon's name, shape, colours and where it leads, Save all), the Theme sheet's icon
   row with Redraw, and the set's steps, in light and dark on the iPhone 17e; `python3 -I draw.py --check` passes with every
   text at 4.5:1; docs page documents/app/icon-sets.md updated to match. Targets: pywidget/docs/design/icon-sets/ (new),
   documents/app/icon-sets.md.
2. Title: Let a project hold an icon set. Owner: Idris with Pernille. Priority: P1. Needs: nothing. Done when: test:
   land:xc (ProjectManifestReaderTests: an `icons` output with a `file` inside the folder ending `.icons.json` reads; a
   missing, outside, symlinked or wrongly named file, or another kind's key, is refused as `bad_output` (any other key was
   too, until T-13516: one no kind has is a later version's fact, kept and written back); every older manifest
   reads to the same bytes) and test: pywidget/tests/bridge/test_app_manifest.py (the Python reader in
   app_manifest.py reads and refuses the same cases, from the shared cases table, and the schema and the mutants file
   carry the new kind); the bridge-contract version goes up, because a manifest output gains a key it never had (a Page
   carries only `kind`, `view` and `title` today; an `icons` output adds `file`); ADR-012 gets its dated line and
   documents/app/project-manifest.md the new kind; the version table in bridge-contract.md gets a row. Targets:
   pywidget/ios/Core/Sources/PyWidgetCore/ProjectManifestReader.swift,
   pywidget/ios/Core/Sources/PyWidgetCore/ProjectManifestFormat2.swift, pywidget/ios/Tests/Core/ProjectManifestReaderTests.swift,
   pywidget/ios/App/Runtime/_pywidget_runtime/app_manifest.py, pywidget/docs/design/app-manifest.schema.json,
   pywidget/tests/bridge/app_manifest_mutants.json, pywidget/tests/bridge/fixtures/app_manifest/cases.expect.json,
   pywidget/tests/bridge/test_app_manifest.py, pywidget/docs/decisions/ADR-012-project-manifest.md,
   pywidget/docs/design/bridge-contract.md, documents/app/project-manifest.md.
3. Title: Read and write an icon set file strictly. Owner: Idris. Priority: P1. Needs: step 2 (the shape list and the drawing's reader
   live here, and T-8853 uses them). Done when: test: land:xc (reader cases: every key and bound of section 1; the four
   faces; a person's own picture read back the same, and a missing or unreadable one named; a drawing read back the same,
   and one that names an Apple symbol, a picture, a font file, an address or code refused with its own reason; an unknown
   key, a hidden character, a shape id that is not in the list, a letters value over two scalars each refused with its own
   reason; a write then read gives the same bytes; the contrast check offers the nearest passing colours). Targets:
   pywidget/ios/Core/Sources/PyWidgetCore/IconSetReader.swift (new), pywidget/ios/Core/Sources/PyWidgetCore/IconDrawing.swift
   (new), pywidget/ios/Tests/Core/IconSetReaderTests.swift (new). Written 2026-12-24 (T-9274).
4. Title: Show icon sets on the project page. Owner: Idris. Priority: P1. Needs: steps 1 and 2. Done when: test:
   land:xc (ProjectPartsTests: `icons` outputs make an Icon sets group after Pages and before Scripts; an empty group has no
   heading; a set's `.icons.json` file belongs to its set and never falls into Shared; a project with no set is
   unchanged; **+** offers Icon set; one set's row shows its icon count and the theme it
   took its colours from); docs page documents/app/project-screen.md gets the group. Targets:
   pywidget/ios/App/Projects/ProjectParts.swift, pywidget/ios/App/Projects/ProjectSetup.swift,
   pywidget/ios/Tests/ProjectPartsTests.swift, documents/app/project-screen.md.
5. Title: Make and edit an icon set by hand. Owner: Idris with Maren. Priority: P1. Needs: steps 1, 3 and 4; T-8853 landed
   (its `LayoutIconPicture` and shape list). Done when: test: land:xc (add, rename, reorder and delete an icon, each with Undo; a shape from the
   list only; `leads_to` picks from the project's own Pages and Scripts; a deleted Page leaves the icon marked "choose one",
   never broken; the same bytes from the same set twice; a screenshot on the iPhone 17e in light and dark matches step 1's
   frames). Targets: pywidget/ios/App/Icons/IconSetView.swift (new), pywidget/ios/App/Icons/IconSetModel.swift (new),
   pywidget/ios/Tests/IconSetModelTests.swift (new).
6. Title: Save a whole set and list its steps. Owner: Idris. Priority: P1. Needs: step 5; T-8854 and T-8855 landed.
   Done when: test: land:xc (Save all writes one folder of 1024 by 1024 pictures named by icon, or all to Photos add-only;
   a refused Photos permission says so and leaves Files working; the steps list one entry per icon with the action named
   from `leads_to` and the person's own **I added it**; no text says an icon was added to the Home Screen); docs page
   documents/app/icon-sets.md. Targets: pywidget/ios/App/Icons/IconSetExport.swift (new),
   pywidget/ios/App/Layouts/LayoutSteps.swift, pywidget/ios/App/Layouts/LayoutStepWords.swift,
   pywidget/ios/Tests/IconSetExportTests.swift (new), documents/app/icon-sets.md.
7. Title: Take a theme's colours for an icon set. Owner: Idris. Priority: P2. Needs: steps 3 and 5; T-8712 and T-8716
   landed. Done when: test: land:xc (colours copied from Paper and a test theme in light and dark; the set's contrast check
   runs on them; `from_theme` records id and version; a theme change shows "older than this theme"; Redraw changes only
   colours and has Undo; the Theme sheet row lists the sets made from the theme in force; the theme file's bytes never
   change). Targets: pywidget/ios/App/Icons/IconSetTheme.swift (new), pywidget/ios/App/Layouts/LayoutThemeSheet.swift,
   pywidget/ios/Tests/IconSetThemeTests.swift (new).
8. Title: Share a theme together with its icon sets. Owner: Idris. Priority: P2. Needs: step 7; T-8719 landed.
   Done when: test: land:xc (the share offers **Include icon sets** only when the theme has sets made from it; theme and
   set files go in one share; the opening card reads the theme's name, `by`, and the sets; a set opened alone works and
   names its theme; `page` and `script` targets become "choose one"; no key outside the strict readers is read). Targets:
   pywidget/ios/App/Layouts/ThemeShare.swift, pywidget/ios/Tests/ThemeShareTests.swift.
9. Title: Ask the AI to make an icon set. Owner: Idris, reviewed by Pernille. Priority: P2. Needs: steps 3 and 7;
   T-8718 landed. Done when: test: land:xc (`propose_icons` writes only a set file that the strict reader accepts: names,
   a drawing, a shape id or letters, colours, `leads_to`; a picture file in place of a drawing goes back to Claude, because
   Claude writes drawings and only the person adds a picture; the change is shown and has one Undo; a refused file changes nothing). Targets: pywidget/ios/App/AIEdit/AIEditLayoutTools.swift, pywidget/ios/App/AIEdit/AIEditAppChanges.swift,
   pywidget/ios/Tests/AIEditIconSetTests.swift (new).
10. Title: Add icon sets to the phone check. Owner: Wrenna. Priority: P2. Needs: steps 5 and 6 in a TestFlight build; T-8856.
    Done when: file: documents/app/designer-phone-check.md (made by T-8856) gets an "Icon sets" part that lists, for a set
    made in the app, what an Investor checks by hand on iOS 27, each line with an empty answer: Add to Home Screen with
    Open Page and Run Script (does each action find its Page or Script, and under which name), the same icon in the light,
    dark and tinted Home Screen styles, a badge, the long press, removing it, and how long the whole set took;
    documents/app/icon-sets.md says in the same words that each of these is [recalled] until answered. Targets:
    documents/app/designer-phone-check.md, documents/app/icon-sets.md.

**Asked of the Investors, not a step.** Once step 10 is in a TestFlight build, an Investor runs the "Icon sets" part by
hand and answers each line; that answer is its own item (a card, as T-8856 leaves its answers), and no session waits on
it to finish a step. When an answer comes, a session writes it into documents/app/icon-sets.md, this page and
pywidget/docs/research/designer-shortcuts-icons.md, and changes any words the answer disproves.

Not in these steps, named so they are not forgotten: icon tiles in a launcher widget (section 3, option B; after step 10);
a designer tile that uses an icon from a set (after T-8853 and step 5); a Gallery example set and any company-shipped set
(each waits on the Investors' approve and on the shelf rules); a shelf of everyone's sets; an icon drawn in the Builder.

## What would make this fail

- **People will not do the by-hand minute.** Then sets stay a set of pictures in Files. Step 10 times it; option B is the
  answer.
- **The recalled facts are wrong.** If Add to Home Screen takes no picture, or opens an app another way, the steps and the
  words change. Nothing in the app says them before step 10 has.
- **Open Page or Run Script do not show in Shortcuts as expected** (a Page's name, a Script's list). Step 10 checks each;
  the steps would then say "choose it by name".
- **A set's colours fail on a theme's ground.** The contrast check offers the nearest colours that pass.
- **A theme changes and the person expects the Home Screen to change.** The "older than this theme" mark and the words in
  step 7 say what happens, in plain words, where the person redraws.

## Sources read

`documents/app/project-screen.md` (front matter and frames); [`pywidget/docs/decisions/ADR-008-builder.md`](adr-008-builder.html) s23, s26.6;
`ADR-012-project-manifest.md` s4; [`pywidget/docs/design/screen-themes.md`](screen-themes.html);
[`pywidget/docs/research/designer-shortcuts-icons.md`](designer-shortcuts-icons.html) (the findings of T-8779, including its [recalled] facts, which this
page does not strengthen); `creative/approved.md` items 5, 9, 10 and 11; the board lines T-8853 to T-8857 and T-8712 to
T-8720; `ProjectParts.swift` (`ProjectProductKind`), `ProjectManifestReader.swift` and `pywidget/ios/App/Intents/` by file
name. No outside page was fetched; no Apple page was read for this plan.
{% endraw %}

</div>
