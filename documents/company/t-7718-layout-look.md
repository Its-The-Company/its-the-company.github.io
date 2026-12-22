---
layout: "default"
title: "T-7718: the two points left to me (Maren, 12-22, 3:15 PM ET)"
section: "documents"
description: "Measured means the iPhone 17e (390 x 844, iOS 27.0) and the company iPhone SE (375 x 667, iOS 27.3). Sum means every other iPhone; the sums are sums.py and measure.py beside this file. Nothing here holds T-7718&#x27;s merge."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7718-layout-look.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 62 · Tue Dec 22</span><span><code>ops/plans/T-7718-layout-look.md</code></span></div><h1>T-7718: the two points left to me (Maren, 12-22, 3:15 PM ET)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Read at 5434d72e71: the eight iPhone 17e pictures and the SE's, both runs' own button and dock frames (`t7718-title-*`), the
view, its page and diagram, the designer's frames, and Apple's two saved pages (Tab bars, Toolbars, 11-28). I ran no Xcode
and no Simulator.

**Measured** means the iPhone 17e (390 x 844, iOS 27.0) and the company iPhone SE (375 x 667, iOS 27.3). **Sum** means every
other iPhone; the sums are `sums.py` and `measure.py` beside this file. Nothing here holds T-7718's merge.

## The decisions

1. **The empty bar: leave it in Layout, change it in Usage and Steps.** Once the name's line has scrolled away, Usage and
   Steps say "Home Screen" in the bar, as Projects, Settings and the Gallery do. Layout's bar stays empty. Undo becomes the
   arrow our frames draw, which is what lets the name fit whole at the large text sizes.
2. **The dock under the tab bar: change it, on every iPhone, and take the room from the tab bar.** The layout screen hides
   the app's tab bar, as the Builder does. The canvas, the dock and the spaces keep their sizes.

They go together. Apple's reason for keeping a tab bar is that without it "people can forget which area of the app they're
in". If the tabs go, the name must come back wherever a person can scroll it away and nothing else on the screen says it.

## 1. The name in the bar

**Layout stays empty, for two reasons.**
- The drawing says it. By sum some of the drawn phone is on screen at every scroll position, at the default size and at
  Accessibility XL (AX XL). Apple allows that: "If titling a toolbar seems redundant, you can leave the title area empty."
- It can't be done whole. The words need 107 points. The room, glass to glass less iOS's 12 on each side:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The name in the bar, scrolls sideways" data-n="2 3 4 5 6" style="--tw:529px" markdown="1">

| iPhone, text, opened from | Layout now | with the arrow | and T-8659's AI button | Usage, Steps now | with the arrow |
|---|---|---|---|---|---|
| 17e, default, Projects | 117 | 132 | 76 | 171 | 186 |
| 17e, default, Gallery | 89 | 104 | 48 | 142 | 158 |
| 17e, AX XL, Projects | 97 | 115 | 59 | 156 | 174 |
| 17e, AX XL, Gallery | 60 | 78 | 22 | 119 | 137 |
| SE, default, Projects | 102 | 118 | 62 | 155 | 171 |
| SE, default, Gallery | 72 | 89 | 33 | 125 | 142 |
| SE, AX XL, Projects | 81 | 99 | 43 | 140 | 158 |
| SE, AX XL, Gallery | 43 | 61 | 5 | **102** | 120 |

</div>


The two "now" columns are measured. The others take the arrow to be as wide as More (40 points, 46 at AX XL), which is my
estimate; the test will measure it. In Layout the name fits in one case of eight now, and in none once T-8659 lands.

**Usage and Steps get it back.** They are lists. By the code an app takes about 140 points, so the 12 apps of Few pages make
over 1,600, against about 700 on a 17e's screen. The name, the three parts and the heading all scroll away. + isn't in the
bar there, so there is room, and the one cut case is closed by the arrow.

**Build it so** (`LayoutEditorView.swift`):
- **Words:** "Home Screen", the navigation title already set at :140. Nothing new to write.
- **When:** `.barTitleOnceScrolled(titleHeight:)` (`NavigationTitleAppearance.swift:106`) in place of
  `.toolbar(removing: .title)` at :142. The height is the `layout.title` text's own, read with `onGeometryChange` as
  `SettingsView.swift:106` does (33.6 points at the default size, 57.3 at AX XL).
- **Where:** pass that height in Usage and Steps, and 0 in Layout (`largeTitleGone` reads 0 as never gone). Pass 0 too when
  the content is under 343 points wide, which is a screen under 375 (Display Zoom): the name would be cut there, so the bar
  stays empty as today. Make it one pure static function, `barNameHeight(part:contentWidth:measured:)`, for a unit test.
- **The jump:** Show on layout goes from a scrolled Steps to Layout with no scroll of its own, and the helper writes its
  `gone` only when the scroll reports. So that the name can't be left behind in Layout, the helper's line 99 becomes
  `.toolbar(removing: gone && titleHeight > 0 ? nil : .title)`. Projects and Settings don't change by it: their height is
  above 0 once measured.
- **Look, light and dark:** the app's bar title as it is, on one line, placed by iOS. In Swiss, the only look a person has
  today, that is SF semibold 17 in `textPrimary`, #111111 and #F0F0F0: 18.9:1 and 17.2:1 on the page. The other looks' faces
  fit too, by this Mac's own text measure (`faces.js`): Swiss 107.0 points, Paper 110.8, Studio 108.3, and the tightest room
  with the arrow is 120. Add no background. iOS softens what passes under a bar that has a title: seen
  in this app on the 17e, in the Gallery (dark, AX XL) and the guide sheet (light, AX XL).
- **Largest text:** 17 points at every text size, the app's rule for bar titles (T-0447) and iOS's. The name on the page is
  the one that grows. The bar's buttons hardly do: Undo went from 55 points to 64 between the default size and AX XL. So I
  take the largest size, AX5, to have AX XL's room. That is inferred, not measured.
- **VoiceOver:** the bar's title is a heading, "Home Screen". While scrolled, the page's own heading is still found too, as
  on Projects and Settings. No new words, no new motion.

**Undo as the arrow** (:155):
- `Button(LayoutWords.undo, systemImage: "arrow.uturn.backward")`, the form Projects' + has. Same action, `disabled`, tint and
  identifier (`layout.undo`). VoiceOver and Voice Control still have "Undo".
- The accent on the bar's glass: #C8281D at 5.4:1 in light, #FF6B5B at 4.9:1 in dark. A symbol needs 3:1.
- **Keep the order +, Undo, More.** The frames draw Undo first, but they never show the part changing. + is there in Layout
  only; at the left end it comes and goes without moving the other two under a finger.
- There is a second reason for it: Apple warns that a word beside a symbol "can create the illusion of a single action", and
  "+ Undo" reads that way. The Undo in the "Added to Projects" card stays a word (frame 05).

**Turned down:** a cut or shrunk name in Layout; a shorter word (the row on Projects says "Home Screen"); the three parts
pinned under the bar, which takes about 48 points from the screens that have least.

## 2. The foot of the screen

Opened from Projects, default text, nothing scrolled. The letters of the dock's names end 12 points under its apps.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. The foot of the screen, scrolls sideways" data-n="2 3 4" style="--tw:780px" markdown="1">

| iPhone | tab bar from | apps end | names end | with no tab bar |
|---|---|---|---|---|
| SE, 375 x 667 (measured) | 584 | 719 | 731 | scroll 78 and the whole drawn phone shows |
| 11 Pro, 375 x 812 (sum) | 729 | **743** | **755** | foot at 778: names clear by 23, the phone's outline by 9 |
| 17e, 390 x 844 (measured) | 761 | 746 | 758 | foot at 810: names clear by 52 |
| 14 Pro, 15, 15 Pro, 16, 393 x 852 (sum) | 769 | 758 | **770** | foot at 818: names clear by 48 |
| 16 Pro, 17, 18 Pro, 402 x 874 (sum) | 791 | 761 | 773 | foot at 840: names clear by 67 |

</div>


- **It isn't one old iPhone.** On 393 x 852 the names end on the tab bar's edge. At AX XL the apps run under it on all five
  (17e and SE measured). On the SE it covers the sixth row of apps as well as the dock.
- **Scrolling doesn't settle it.** While a finger is on a cell the page doesn't scroll (:137), so an app can't be carried to a
  dock that is out of sight. On the SE the drawing is 517 points tall and the room between the two bars is 510, so today no
  scroll position shows all of it. Without the tab bar there are 593.

**Where the room could come from,** on the 11 Pro, which needs 26 points to clear the names:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. The foot of the screen, scrolls sideways" style="--tw:804px" markdown="1">

| Way | Moves the dock up | |
|---|---|---|
| Smaller canvas, 0.72 to 0.68 | 27 | Clears by 1, and not at AX XL. Every widget gets harder to read, and there is a second scale to test |
| Shorter dock, its pads 16 to 8 | 6 | Not enough |
| Less space, the two gaps by the page row 16 to 8 | 16 | Not enough |
| **No tab bar** | **49**, and 83 on the SE | Enough, and nothing on the screen changes size |

</div>


**What speaks against it.** Apple asks for the tab bar to stay visible, and our own rule is that a pushed page of Projects
keeps it (`setup-tab.md:132`). The cost is one more tap, Back, to reach the Gallery or Settings. I choose it because this is
a canvas a finger works on, not a page to read. The Builder hides the tabs for that reason (`builder.md:119`). This same
screen, opened from the Gallery, has none today. The page's diagram draws tabs on Projects and the Gallery, and none on
Layout, Usage or Steps. T-8659 needs the foot for its text field (frame 13). The designer's frames draw no tab bar either,
but their script has none to draw, so I don't count that as a decision.

**Build it so:**
- `HomeScreenRow.swift`, on `HomeScreenScreen`'s outer `Group` (:220), not on `LayoutEditorView`. The model is nil until
  `.task` has read the file, so on the editor the tabs would show and then jump away.
  `.toolbar(ThemeGrid.isRegular(sizeClass, idiom: UIDevice.current.userInterfaceIdiom) ? .automatic : .hidden, for: .tabBar)`,
  with `@Environment(\.horizontalSizeClass) private var sizeClass`.
- **All three parts,** so the foot doesn't change with the part. Back brings the tabs back.
- **iPad:** at a regular width its tabs float at the top and cover nothing, so they stay. In a narrow window they go.
- **Light and dark:** no colour of ours is involved. The page's own ground runs to the edge.
- **Largest text:** at AX XL on the 17e the whole drawing shows unscrolled (its outline ends at 807, the foot is 810). On the
  11 Pro at AX XL, and on a 17e at AX5 where the name takes two lines, the page scrolls to its dock. That is right.
- **VoiceOver:** the three tabs are no longer elements here. Back is the way out. No words change.

**No frame drawn:** two committed pictures already show the result. `iphone-17e-layout-default-light.png` is this screen with
no tab bar (from Projects it sits 16 points higher, with Back for Done). `iphone-se-hint-light.png` is the SE without the
tabs, from a Debug launch: six rows whole, and the dock's edge at y 659, where my sum puts it.

## 3. Files, tests, and words that stop being true

**Tests.** `HomeScreenGuideLookUITests.dockClear` (:277) is written to fail when there is no tab bar, so replace its checks:
1. From Projects, `app.tabBars.firstMatch.isHittable` is false (as `ProjectPageUITests.swift:57` has for the Builder).
2. The foot is the window's end less 34, or the window's end on a screen under 800 tall. Unscrolled, the dock's first app plus
   17 points ends at or above the foot: at the default size on 800 or taller, at AX XL on 840 or taller. The 17 is its name's
   box, 22 + 1 at 0.72; the letters in it end at 12.
3. Elsewhere scroll from the right margin, as now, until `layout.phone` is whole between the bar and the foot (the SE has 76
   points to spare).
4. The tabs are back after Back; the walk's `openTab("Gallery")` already needs them.

No other UI test needs a change: the three that also use this screen (`LayoutDesignerUITests`, `LayoutShortcutUITests`,
`AppOpenCountSeenTests`) never use a tab, and Start again closes the screen before the tabs are asked for.

New, both ways in: in Usage, then Steps, the bar has no "Home Screen" at rest. After a swipe up it has one, as wide as its
words at 17 semibold, between the buttons, with a picture (`usage-scrolled`, `steps-scrolled`). Scrolled in Steps, tap **Show
on layout** (`layout.step.N.show`): Layout's bar has no name. (A tap on Layout just after the name has gone, while the three
parts still show, is the same case and needs no test of its own.)
Unit, in `HomeScreenPlacementTests`: `barNameHeight` gives the height in Usage and Steps at 343 and wider, and 0 otherwise.

**Words to change.**
- `NavigationTitleAppearance.swift` :84-87 and :104-105: they speak of a list led by the look's large title, on Projects and
  Settings. Add this screen, whose name is a `title1` line, and say that a height of 0 keeps the bar empty.
- `LayoutEditorView.swift` :108-110 and :139 (they speak of the tab bar, and of a bar that never draws the name); the look
  test's comments at :15, :26 and :265-276.
- `documents/app/home-screen-layouts.md` :219-238. In place of "The bar draws no title now; scrolled, the name goes up with
  the screen and the bar keeps only its buttons":
  "While that line shows, the bar draws no title. Once it has scrolled away, the bar says "Home Screen" in Usage and Steps, at
  17 pt whatever the text size, as on Projects and Settings. In Layout it stays empty: the drawing says which screen it is, and
  the words don't fit whole beside +, Undo and More. A screen under 375 pt wide (Display Zoom) keeps the bar empty in all three,
  so the name is never cut."
  In place of the sentences on the tab bar and the 840-point limit:
  "On an iPhone this screen hides the app's tab bar, as the Builder does, so the dock is in view when you drag an app to it.
  Back brings the tabs back. On an iPad they float at the top and stay."
  Then the new run's figures under "Seen".
- `documents/app/theme.md` :82-83, "On all three": add the Home Screen layout's Usage and Steps.
- [`pywidget/docs/design/home-screen-designer.md`](../amper/home-screen-designer.html), step 1: Undo is an arrow; the order is +, Undo, More; the AI button and + are
  in Layout only; no tab bar on an iPhone. Move this look there with the build, so the reasons are on main.
- `home_screen_layouts_svg.py`: in `nav()` the pill holds plus, the arrow and dots, 126 wide in Layout, and the arrow and dots,
  84 wide, elsewhere. The arrow's path is "undo" in the designer's `draw.py:100`. Screen 6 is Usage scrolled, so its head
  becomes the bar with the name in it (17 semibold, centred on 195, baseline 76), with no large name, rule or parts; the
  legend, as screen 3 draws it, goes above its first row. Its description says so.

## 4. The board line

- <input type="checkbox" class="task-list-item-checkbox" disabled="disabled" aria-label="Not done" /> [fix] T-NNNNN Title: Give the Home Screen layout the whole screen \| Idris with Maren, P2, after T-7718, from it (Maren's
look of 12-22 on Pernille's L2 and her 375 x 812 note): opened from Projects, the tab bar covers the dock. By sum a 375 x 812 iPhone
hides the dock's names and 14 of its apps' 49 points, a 393 x 852 one (14 Pro to 16) has the names on the bar's edge, and at
Accessibility XL the apps run under it on the iPhone 17e too (measured); the page can't scroll while an app is dragged. (1)
HomeScreenScreen hides the tab bar on an iPhone, as the Builder does; nothing changes size. (2) Usage and Steps, once scrolled,
say "Home Screen" in the bar, as Projects and Settings do; Layout's bar stays empty, where the words don't fit. (3) Undo is the
arrow the approved frames draw, still labelled "Undo". Measures, words and tests:
/Volumes/SANDISK SSD/company-scratch/T-7718-idris/maren/look.md, which the build moves into home-screen-designer.md. Done when:
test: land:xc (HomeScreenGuideLookUITests: no tab bar over the layout screen from Projects, back again after Back; on the 17e,
unscrolled, the dock's apps and names above the foot at both text sizes; Usage and Steps scrolled say the whole name in the bar,
both ways in; Show on layout from a scrolled Steps leaves none in Layout); seen: the same on the iPhone 17e Simulator, light and
dark, default and Accessibility XL, and on the company iPhone SE, where one short scroll shows the whole drawn phone; docs page
documents/app/home-screen-layouts.md with its code-drawn diagram. Targets: pywidget/ios/App/Layouts/HomeScreenRow.swift,
pywidget/ios/App/Layouts/LayoutEditorView.swift, pywidget/ios/App/NavigationTitleAppearance.swift,
pywidget/ios/UITests/HomeScreenGuideLookUITests.swift,
pywidget/ios/Tests/HomeScreenPlacementTests.swift, documents/app/home-screen-layouts.md, documents/app/home-screen-layouts.svg,
documents/app/home_screen_layouts_svg.py, documents/app/theme.md, pywidget/docs/design/home-screen-designer.md. Model: Opus high.
By: review of T-7718. Links: none.

Best before T-8659, which edits the same view and needs the foot.

## 5. For T-8659, and what nobody has seen

- **T-8659:** its AI button belongs to Layout alone, as + does, because its chat takes the place of the panel only Layout has. In
  Usage or Steps it would cut the name again in the Gallery's sheet (102 of 107 on the 17e, default). Frame 16 draws both
  buttons in Steps; that frame is mine to correct.
- **Not seen by anyone:** a 375 x 812 or 393 x 852 iPhone, AX5, and this screen on an iPad. If a Simulator of either iPhone size
  is at hand, one picture turns a sum into a fact. It isn't a condition of the line.
- **On the SE's scrolled pictures** the page row (Page 1, its + and its ⋯) stands in the bar beside the bar's own + and ⋯: two
  pluses and two menus in one line. Without the tab bar a person stops after 78 points, not 145, and the page row is then at y 91
  to 135, under the bar (74) and not in it.
{% endraw %}

</div>
