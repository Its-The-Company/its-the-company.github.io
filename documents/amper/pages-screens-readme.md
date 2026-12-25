---
layout: "default"
title: "Pages: the screens the plan left out"
section: "documents"
description: "T-12795. Maren, Thu 2026-12-24. The plan for Pages drew 20 screens at the usual text size, in English, on a whole iPhone or iPad, with everything going well. This folder draws the rest: the largest text, right to left\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/pages-screens-readme.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/pages-screens/README.md</code></span></div><h1>Pages: the screens the plan left out</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12795. Maren, Thu 2026-12-24. [The plan for Pages](pages-any.html) drew 20 screens at the usual text size, in English, on a whole iPhone or iPad, with everything going well. This folder draws the rest: the largest text, right to left, an iPad's split screen, and what a person sees when something is new, empty, slow, offline, refused or too large.

**Drafts: nothing here is built.** All content is made up. Every picture is drawn by draw.py, and each screen is there dark and light, side by side.

**What it comes to:**

- **All 20 screens change at the largest text**, but by few rules: names go over values, rows of choices become menus, the preview folds to one line on an iPhone, and a table becomes a list.
- **A Page should follow its own language**, even while the app itself is only in English (the one question below).
- **An iPad's split screen needs no third layout.** Half an 11-inch iPad gets the iPhone's. Half a 13-inch one gets the iPad's two sides, narrower, if iOS calls it wide.
- **A slow Page shows its last picture while it opens**, if it opens as it was left. One that opens fresh, or for the first time, shows its name and "Opening…" until it has started, so nobody sees yesterday's ticks.
- **Nothing a person typed is dropped without a question.**

## One question for you

**May a Page run right to left while PyWidget is in English?** We recommend yes: a Page's settings get Direction, set to Automatic, which follows the Page's own words. The app has only English today, so without this an Arabic or Hebrew Page would stand the wrong way round.

## Decided by us

- **A full Page asks before anything goes.** It warns when a Page is nearly full, and asks at Done if what is new doesn't fit. The person makes room, or closes without it. The only other way is to drop entries quietly, and then somebody loses part of a list without knowing. (This was question 3.)
- **A Page may keep 256 KB at first and 1 MB later** (step 3, step 4). At 150 letters an entry, that is about 1,700 entries, then about 7,000. This is arithmetic, not a test.
- **At the five largest text sizes, side-by-side pieces stack**, always, with no switch to turn it off. Otherwise words are cut for the people who need them most. (This was question 2.)
- **A designer can try "too much to keep" in a test**, as one more choice in Try It With, after the first version. (This was question 4.)

## The largest text

Drawn at Apple's largest size, where ordinary words go from 17 points to 53.



**Decides:** a layer's row shows its icon and name, and its detail only when chosen. In a piece's settings the name goes over the value. While a piece is open the preview folds to one line, Show the Page, and the row with Test, Undo, Redo and Add stays under it. The Builder's top line stops growing earlier, as it does in the app today.



**Decides:** Console and Stop take the first line, Edit and Use the second. The strip keeps one figure and opens the rest. In Edit, the chosen piece stays in sight above its settings.



**Decides:** a band of the last good Page stays at the top, with the piece that failed ringed. The message scrolls under it and the two buttons stay. A code line isn't wrapped: it slides sideways, and fades at the edge to show that it goes on. In Projects the icon goes over the name.



**Decides:** a table becomes a list, each row's values under its name, sorted from a menu. In a Page, pieces side by side go one under another.



**Decides:** a menu opens as a sheet over the whole screen, one name a row and never cut. It closes with Cancel, since nothing is chosen until a row is tapped. The short notes go; VoiceOver still reads them.



**Decides:** a piece's name stays at the top while its settings scroll. Over its code, the running area folds to one line, as Code's preview does in the app today. Code stops growing at 26 points. The plan's screen 4 says "Finger moves: A thing"; here it says "A finger moves: One shape" and "Which shape: knob", which is plainer. The plan's words should follow.



**Decides:** a sheet keeps its one button in sight. A row of choices becomes a menu. "Run from the Start" shortens to "Run".





**Decides:** an iPad's Page shown on an iPhone stays large enough to read, and slides both ways. A note stays only under the choice that is on. In a Page, three buttons whose words don't fit show their signs; a button without a sign goes under its neighbour. **Words that Python draws in a free area grow too**, unless the designer says not to. [The free area's page](free-area.html) doesn't mention this yet, and a drawing can run into its own words, so the area has to be told the size.

### On an iPad

An iPad keeps its two sides, and its top line grows all the way, as it does today.





**Decides:** Try It With folds to one line, or the values would begin off the screen. "Live, on a copy" shortens to "On a copy", the half that says nothing real is touched. At every size that chip is at least 44 points high, since a tap opens it. The preview is still an iPhone's Page.





**Decides:** at the five largest sizes a column needs 520 points, not 390. So a whole iPad held sideways shows two, and the third screen, Tempo, joins the title's menu.

Every one of the 20 changed its layout, so there is no list of screens that only grow.

## Right to left

The Page's words are Arabic. Plain bars stand for the app's own words, which nobody has translated.



**Decides:** the Page runs by its own language, and the Builder around it by the app's. The left pair is what our question asks for.






<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Right to left, scrolls sideways" style="--tw:640px" markdown="1">

| Mirrors | Doesn't |
|---|---|
| The order of pieces, columns, buttons and layers | Code, and the names in it |
| Back, the arrow at the end of a row, undo and redo | The digits inside a number |
| Which side words begin on | A chart's time, which runs from left to right |
| The layer list's indent | Play, the clock, the tick, the search glass |

</div>


A designer can turn a chart's time round.

<details><summary>The Arabic words and what they mean, for whoever checks them</summary>


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Right to left, scrolls sideways" style="--tw:638px" markdown="1">

| Arabic | Meant |
|---|---|
| التمرين | Practice |
| هذا الأسبوع | This week |
| 1 س 40 د | 1 h 40 min |
| من 3 ساعات | of 3 hours |
| أضف جلسة | Add a session |
| ماذا عزفت؟ | What did you play? |
| 25 دقيقة | 25 minutes |
| أضف | Add |
| الجلسات | Sessions |
| سلّم صول، سلّم ري | Scales in G, Scales in D |
| ثنائي، الصفحة الأولى | Duet, first page |
| فالس بطيء | Slow waltz |
| تدريب السمع | Ear training |
| اليوم، أمس، الاثنين | Today, yesterday, Monday |
| الأحد الماضي، السبت الماضي، الجمعة الماضية | Last Sunday, last Saturday, last Friday |
| تم | Done |
| الأسبوع، العنوان، الدقائق | Week, Heading, Minutes |
| قائمة البذور | Seed List |
| ابحث في 5,000 بذرة | Search 5,000 seeds |
| الاسم، الزراعة، الأيام، الارتفاع، سم | Name, Sow, Days, Height, cm |
| فبراير، مارس، أبريل، مايو | February, March, April, May |
| بصل، بطيخ، جزر، خس، ريحان، سبانخ | Onion, watermelon, carrot, lettuce, basil, spinach |
| سلق، شمندر، فجل، فلفل، فول، كزبرة | Chard, beetroot, radish, pepper, broad bean, coriander |
| ن ث ر خ ج س ح | The days' first letters, Monday to Sunday |

</div>


</details>

## An iPad's split screen

An 11-inch iPad held sideways: a half is about 585 points wide, a third about 375.







**Decides:** one rule for the Builder. A window iOS calls narrow gets the iPhone's layout, stretched; any other gets two sides. The Builder already asks iOS this. **A Page in use** gets one column for each 390 points: one below 780, two up to 1,170, three above. The width decides. A designer's setting can only make them fewer. Resizing changes only the layout: what was typed, the open screen and the chosen piece stay.

### A 13-inch iPad



**Decides:** half is about 683 points, 98 more than on the smaller iPad. If iOS calls that wide, the Builder shows its two sides: 300 for the preview, 383 for the settings, as wide as an iPhone's. The tools take two rows, and in Try It With the rows of choices become menus.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: A 13-inch iPad, scrolls sideways" style="--tw:839px" markdown="1">

| Window | The Builder | A Page in use |
|---|---|---|
| Half, 683 points | Two sides, drawn above | One column, since two begin at 780. As drawn for the 11-inch, only wider |
| A third, about 375 points | The iPhone's layout, as drawn for the 11-inch | One column, as drawn for the 11-inch |

</div>


## Every state

[states.md](states.html) has all 20 screens and six states each, 120 in all: what the person sees, or why it can't happen. Under the table are six more that belong to no single screen. The ones that look different are drawn here.



**Decides:** a blank Page offers four ways to begin, one of them by saying in words what it is for. The layers work before the Python has answered.



**Decides:** an empty place says what to do there. Add Fields stays over the keyboard.



**Decides:** nobody meets an empty code file unless they pick Blank, which says it draws nothing yet. Your Python comes last, after the actions that need none.



**Decides:** a slow copy shows how far it is, and Stop ends the test. It can't be skipped, because a test never touches the real project. No internet is never shown as a mistake in the code. Try it with stays in reach, since that is how the internet is put back.



**Decides:** PyWidget has plain words for an empty list; the designer can write better ones. The dimmed picture is for a Page that opens as it was left.



**Decides:** a Page that opens fresh, or for the very first time, shows its name and "Opening…", never an old picture.



**Decides:** old values show their age, with the day. A refusal offers another way first, then Settings.



**Decides:** the warning comes at 80 percent. The question names everything that would go back, not only new entries: ticks, picks and removed rows too. If iOS ends the app while a Page is full, what is new is held in a file of its own and shows at the next opening, still waiting for an answer (step 3).



**Decides:** Make Room works for anybody who uses the Page, with no Python in sight. Besides one entry at a time it offers the first 100 or the last 100 in a list at once, as step 3 has it. PyWidget can't know which end is the newest, so each names the first and the last row that would go. In the picture the last 100 have just been removed, and the Page is under the 80 percent, so the warning doesn't come straight back. On the right is what the maker sees. Moving sounds to files changes the Page's Python, so See the Change comes before anything is written.



**Decides:** nothing kept is touched until the person chooses, and mending comes first. Start Again normally leaves what is Always kept. Here that is the very thing the Python can't read, so it is put aside too. The question says so, and that Undo, in the title's menu, brings it back for a day. Start Again is red wherever it is the answer to a question, since something goes. "Go to Line 8" becomes "Edit" when no line in the Page's own file is to blame (step 3).



**Decides:** the question says what goes, what stays, and that it can be undone, with where.



**Decides:** once the line at the foot has gone, Undo Start Again stays in the title's menu for a day. A second Start Again within that day replaces what could be undone, so its question has one more sentence. It is left out when there is nothing older to lose.



**Decides:** a full iPhone is said on the Page, with where to free some space. Done asks, as for a full Page.



**Decides:** a Start Again or an Undo that can't be saved isn't done at all, and says so where "Started again" would stand.



**Decides:** the window that is behind says so and waits. Load It is never done by itself.



**Decides:** if something was typed, added or ticked in that window and isn't kept, Load It asks before it goes, and so does Done. If there is nothing to lose, it loads at once. There is no undo, so the question says "for good".



**Decides:** the field being typed in, and the button that uses it, stay over the keys. In Edit, so do the chosen piece and its settings.





**Decides:** an empty column says what fills it.

## Try it

try/index.html opens in a browser.

## Building steps

steps/README.md has them, one file for each step.

## What was not checked

- **Nothing ran on a phone, an iPad or a simulator.** These are drawings. Where words wrap comes from a guess at each letter's width, looked at in a Mac's browser.
- **The drawing check** passes on 39 sheets: they match the script, and no words stand under 4.5 to 1 against their ground. It doesn't measure the dimmed pictures behind a wait or a question, which are faint on purpose, the fading ends of code lines, or the plain bars.
- **Right to left is drawn for five screens only:** 1, 3, 8, 15 and 19. The other 15 follow the same rules.
- **No reader of Arabic has read the Arabic.** I wrote it, and the plain words should be right, but the music words need a reader. Hebrew, Persian and Urdu aren't drawn.
- **Apple's page on right to left wasn't opened.** What mirrors is from general knowledge, the status bar at the top most of all.
- **How much of Arabic text iOS would mirror by itself** in a Page drawn by our own reader is unknown.
- **The iPad widths** are rounded. That iOS calls half a 13-inch iPad wide is from memory: Apple's table wasn't opened and no iPad was asked. If it says narrow, that half gets the iPhone's layout instead. Upright iPads, two thirds, and windows of any size follow the rules but aren't drawn. The window's own buttons aren't drawn either.
- **The keyboard on the glass** is drawn on three iPhone pictures (12 and 36), plain and from memory. The real one is taller when it suggests words. It isn't drawn at the largest text, on a small iPhone, on an iPad or right to left.
- **VoiceOver, a keyboard with real keys, bold text and higher contrast** weren't looked at.
- **The largest text** is drawn at that one size, on one size of iPhone and one iPad. The four sizes under it, and the states, right to left and split screen at large text, aren't drawn. Some lists run off the foot of a picture; what is below follows the same rules. On a small iPhone the band of Page over a mistake may have no room.
- **The ten states drawn last** (30 to 39) are at the usual text size only, on an iPhone, but for the two windows on an iPad (35 and 38). The line after a tap that was refused, "That wasn't added: the Page is full.", isn't drawn. Nor is Done's question in a window that is behind: it uses the words in 38.
- **The sizes in 17 and 30** are made up, and the sums are arithmetic. No Page was filled. Step 3 gives no example of how much an entry takes.
- **One case still loses something without a question:** a window that is behind another one (35) and is closed from outside the Page, or ended by iOS, before Load It. What was typed, added or ticked there since is gone, and no picture says so. The steps' README lists it with two other cases.
- **One note in an older paper** still has words changed here: the plan's own [picture 14](pages-any.html) says "The words typed; for a day, the screen and place too".
- **520 points for a column and 26 for code** are my judgement from these drawings, not a test with a reader.
- **Whether Python's drawing can be told the reader's text size** was not asked of an engineer.
- **"Can't happen" in the table** is reasoning about a plan, not a test. A builder should doubt each one.
- **Odalys looked at the first 29 sheets** and read these pages; [what she found](tried-2.html) is mended here, but for the mockup's part.
- **Ines tried it a second time, cold.** She looked at 17 of the 36 sheets there were, 30 to 36 among them, and [found](tried-again.html) four that said too little or something untrue about what is lost: 17, 30, 32 with 33, and 35. They are mended here, and 37 to 39 are new. What became of her points about the mockup is in its own README. She also missed a delete key on the keyboard in 36; it still isn't drawn.
- **Nobody but me has looked at the mended ones or at 37 to 39,** and nobody has tried any of it on a person.
{% endraw %}

</div>
