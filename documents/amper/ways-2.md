---
layout: "default"
title: "Four ways to make a theme a setting (T-12772)"
section: "documents"
description: "A answers the letter of the ask and little of the reason for it. A theme would sit among settings and behave unlike all of them: it would change the design, need a compile, be missing on code widgets and be the same on\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/ways-2.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/themes-in-setup/ways.md</code></span></div><h1>Four ways to make a theme a setting (T-12772)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-24. Details for [../themes-in-setup.md](themes-in-setup.html). Facts about the code are in
[today.md](today.html). What each way would do is judgement: none of them is built.

- **A. Move the button.** Today's Theme panel leaves Layers and opens from Setup. Nothing under it changes: the pick is in
  the design file and the widget is compiled again.
- **B. An ordinary setting.** A maker who wants to offer themes adds a "choice" setting, like a word list or a colour. It
  is asked wherever settings are asked.
- **C. A setting of every widget, applied when it is drawn (recommended).** Every widget's Setup starts with Theme. The
  widget's code says "the accent" and the phone fills in the colour. The same row is in Edit Widget for one placed copy.
- **D. One theme for the screen.** No theme on a widget. The Home Screen designer dresses a page or the whole Home Screen
  (screen-themes.md), and widgets follow.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:1400px" markdown="1">

| | A. Move the button | B. Ordinary setting | C. Every widget's setting | D. The screen's |
|---|---|---|---|---|
| **One widget** | Yes, Builder designs only | Only where the maker added it | Yes, every kind | No |
| **One placed copy** | No | Yes | Yes | No |
| **A project** | No | No | "Use in all 3 widgets here" | No |
| **A page or the whole Home Screen** | No | No | By following it (T-8716) | Yes, its whole point |
| **A person's own theme** | Kept in one design | No: a choice's list is the maker's | Yes, one list for all widgets | Yes |
| **Light and dark** | Yes, as today | One pick for both | Yes. "Dark mode uses" can name another theme | Yes |
| **The wallpaper** | Not possible | Not possible | Not possible | Not possible. Colours from a screenshot the person gives could come later |
| **Sharing** | The design carries it | The maker's list travels, not your pick | The look you see is the look you send. A theme is also a file | A theme file |
| **Who can pick** | Whoever edits the design | Whoever adds it, if the maker allowed it | Whoever has the widget: in Setup, or on the copy | Whoever arranges the screen |
| **Cost of a change** | A compile and a run | A new copy folder and a run. **What the copy saved, a game or a count, starts again** | A redraw | A redraw |
| **Widgets already made** | No change | No change, and no theme either, until each maker adds it | No change. The first pick compiles once | Only those that follow |
| **Work** | S | M, and then every maker's | L, mostly shared with D | L |

</div>


## Why not the others

**A** answers the letter of the ask and little of the reason for it. A theme would sit among settings and behave unlike all
of them: it would change the design, need a compile, be missing on code widgets and be the same on every copy. We
wouldn't ship it as a first step of C either: a pick would then hide what the palette and Edit with AI set (review.md, 5).

**B** is what Setup already does well, and it fails here for three reasons read in the code. A choice belongs to the maker,
so most widgets would have none. It uses one of the twelve settings a widget may have and one of Edit Widget's six rows. And
a copy's settings name its folder (`WidgetPlacement.swift` 74): change one and the copy gets a new, empty folder. That is
right for a word list. For a colour it would throw away someone's game.

**D** is right for "make it all match" and wrong as the only way: a person with one widget would have to open a Home
Screen designer to make it red. C and D need the same new part, a tree that names a theme's value instead of a colour
(T-8715), so building C first is most of D's work, not a detour.

## Two smaller choices inside C

**Where the name of the theme goes, or its values?** Both. The project keeps the pick with a full copy of the theme. If the
theme is deleted, or the project goes to another phone, the widget looks the same. A theme that changes updates the
widgets that use it only when its owner changes it, on their phone, with the count shown first ("Used by 2 widgets").

**A theme on Setup's list, or a grid of pictures?** A list. The stage above already shows the person's own widget in the
theme, which no small picture can match, and a row has room for where the theme came from. Evan also turned down style
tiles for the empty chat on 12-24.
{% endraw %}

</div>
