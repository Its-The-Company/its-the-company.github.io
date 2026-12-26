---
layout: "default"
title: "Remixes: how people share their own version of a widget (T-13699)"
section: "documents"
description: "Nothing here is approved, and nothing here is built. It is a plan to read and change. Nothing from the public opens in the Gallery before Apple has answered us in writing. Widgets, makers and numbers in the examples are\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/gallery-remixes.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 66 · Sat Dec 26</span><span><code>pywidget/docs/design/gallery-remixes.md</code></span></div><h1>Remixes: how people share their own version of a widget (T-13699)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, 2026-12-26. Asked by Jeremy on #503 at 4:44 PM ET: "Consider Remixes as its own feature and think about how best
to implement this, both visually and conceptually".

**Nothing here is approved, and nothing here is built.** It is a plan to read and change. Nothing from the public opens in
the Gallery before Apple has answered us in writing. Widgets, makers and numbers in the examples are made up. Every size in
days is a GUESS.

**In five lines**

1. A remix is a new widget that began as somebody's shared widget and shows a difference you can point at. New colors alone aren't one.
2. It has its own page, name, maker, Get and Report, and it also stands as a tile on the first widget's page.
3. Every remix names the maker before it and the very first maker. The remixer can't remove that.
4. Our own idea is **Same Moment**: the stage turns the first widget into the remix, in the same weather at the same hour, so you see only what changed.
5. We can build and try that with our own widgets first, with nothing public: about 14 days.

## How it works

You are on the page of **Still Air**, a weather widget by marrow fen. Below the description is a row called **Remixes**. Each
tile is a small picture, a name, a few words on what's different, and who made it: "Harbor Wind. Adds the wind. No hills. by
salt kettle."

You tap the tile. Harbor Wind's own page opens. For a moment its stage shows Still Air, and then the hills go and the wind
comes in. It is still 11 degrees at Tern Harbor. Hold the widget and Still Air is back; let go, and it's the wind again.
Swipe the stage, and the next remix takes its place, in the same moment.



If you'd like to make one yourself, tap **Remix This**. You get a copy that is yours. Move something, or type "add the
wind". Share it if you like: it gets a page of its own, and marrow fen is named on it.



**Already answered** by an Investor on December 26 (the answers, number 5),
and kept here: remixes are on unless the maker closes the widget. They show in a Remixes section on the first widget's page.
Each has its own page, approval and Report. The maker is asked once: "Show remixes on my page: Yes / Ask me first".

## What counts as a remix

**The test:** put the two side by side with the same sample. If you can say what's different without naming a color, it's a
remix.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What counts as a remix, scrolls sideways" style="--tw:860px" markdown="1">

| What somebody did | What it is | Where it goes |
|---|---|---|
| Got it, changed nothing | A copy | Stays on their phone. Can't be shared as new |
| Changed only the settings: the place, the units | Their copy, set up their way | Stays with them |
| Changed only the colors | Their copy, in their colors | Stays with them, or goes to a friend as a file |
| Added, removed or moved a part; other letters, words or pictures; another thing it shows; a new size | **A remix** | A page of its own, and a tile on the first widget's page |
| The first maker improved it | A new version | The same page, under What's New |
| The first maker made a sister of it | A new widget | "More by marrow fen" |

</div>


**Recommendation: new colors alone don't earn a place.** Colors are the easiest thing to change, so they would fill the row
first (GUESS). On Scratch one new color counts as a remix, and that angers artists
([Scratch's wiki, November 22, 2026](https://en.scratch-wiki.info/wiki/Remix)). A study of 175,000 designs for 3D printing found
that most remixes came from a tool that only adjusts settings, and that these rarely led to more
([2015, summary](https://ilab.ucalgary.ca/publications/chi-2015-oehlberg)). This costs something: a beautiful recolor stays
out. So the app says what would make it a remix, and never just "no": "Only the colors are new. Change one more thing, and
you can share it as a remix."

**Who judges it?** Three parts, each doing what it's good at:

1. **The app finds the difference.** It lays the two designs side by side, draws both with the same samples, and writes a first draft: "Adds a wind row. Removes two hills."
2. **The remixer says it better,** in 40 characters or fewer.
3. **PyWidget decides what shows in the Gallery.** Those are the words people read. We don't say that a person looks at each one, and we don't call a remix checked, safe or approved.

**A remix that has gone far** can also stand on its own in the Gallery, beside other widgets. We'd start with this rule: less
than half of the first widget's parts are left (GUESS, to be tried on real remixes). It still names the first maker.

## The way there


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The way there, scrolls sideways" style="--tw:818px" markdown="1">

| Step | The person taps | The person reads |
|---|---|---|
| 1. Still Air's page | **Remix This**, at the end of the Remixes row. Or **Get**, and a change later: both lead to the same place | "Change it, name it, share it. marrow fen is credited on your page." |
| 2. A copy of their own | **Make It Mine** | What it uses, in plain words. "This copy is yours. What you change stays on your phone until you share it." If it has Python, the code is shown first, with the warning the app already gives |
| 3. The change | A part, or a sentence to the AI helper: "add the wind" | At the top: "From Still Air by marrow fen". Hold the widget to see the first one |
| 4. It's a remix | **Share Remix**. It appears when the test above is passed | "What's different: Adds the wind. No hills." |
| 5. Its own page | A template, a name, and a line of thanks if they like | "Remixed from Still Air by marrow fen". Shown, and not theirs to change |
| 6. Look it over | **Send** | What they agree to (next section). "PyWidget decides what shows in the Gallery." |

</div>


**Remix This is Get and Make It Mine in one go,** and then it opens the widget ready to change. **Get** stays the only button
that never leaves the screen, since most people come to use a widget, not to change it (GUESS).

**The page starts fresh.** The first maker's pictures, video, description and page don't come along, only the widget does.
Nobody should wear somebody else's shop front. The app also asks for a new name: two widgets called Still Air would confuse
everybody.

**After Send**, the remixer sees one of these:

- "Sent. You can still take it back."
- "Harbor Wind is in the Gallery." If marrow fen chose Yes: "It's on Still Air's page too." If marrow fen chose Ask Me First: "We've asked marrow fen to show it on Still Air's page."
- "Not listed", with the reason and what they can do about it.

## Credit




<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Credit, scrolls sideways" style="--tw:589px" markdown="1">

| Page | Its credit |
|---|---|
| A remix | "Remixed from Still Air by marrow fen" |
| A remix of a remix | "Remixed from Harbor Wind by salt kettle. First made by marrow fen." |
| A longer family | The same two, the one before and the first. A tap lists those between |
| Made from a widget shared privately | "Remixed from a widget shared privately." Never which, or whose |

</div>


- **Where:** under the maker's name, on the first screen, in PyWidget's own letters. The remixer can't cover, change or shrink it. It also travels inside the widget's file.
- **PyWidget writes it,** from what the copy itself remembers. Nobody has to type it.
- **A line of thanks is extra,** and it's the remixer's own: "Thank you, marrow fen, for the quiet sky." At most 120 characters, and it may stay empty. A credit written by an app is correct; a person's thank-you is kind (GUESS that makers will value it more).
- **It never sounds like a blessing.** "Remixed from" doesn't say that marrow fen likes it. Only marrow fen can say that, with a pick (below).

### What makes it true: the license

Every widget's page says "CC BY 4.0. Shared as is, with no warranty." In plain words: anybody may use it, change it and share
it, also for money, if they credit the maker. The [license](https://creativecommons.org/licenses/by/4.0/legalcode.en), section
3(a), asks a sharer to keep the maker's name, say that it was changed, and link to the work and the license. The credit line,
"What's different" and the License row do those things together.

**What a maker agrees to before sharing** (a draft; a lawyer must read it):

> I made this, or I may share it. People may use it, change it and share it, even for money, if they credit me (CC BY 4.0).
> I can take it out of the Gallery, but not out of the hands of people who have it, and their remixes stay.

**A remixer agrees to the same,** and to one line more: "This began as Still Air by marrow fen, and my page says so."

**A lawyer must confirm:**

1. That "Remixed from" with "What's different" is enough to say it was changed.
2. That naming two makers and listing the others behind a tap is enough for a long family.
3. What the credit may say when we take a harmful widget out, or when a maker leaves or asks not to be named.
4. That a remix may not be closed. We'd make this our own rule: what came in open stays open.
5. The agreement's words, and what happens with a photo, a typeface or Python that came with another license.

The license doesn't cover brands, a person's face or a person's private life. A credit never makes those fine.

## What the first maker decides


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: What the first maker decides, scrolls sideways" style="--tw:640px" markdown="1">

| The maker can | The maker can't |
|---|---|
| Choose **Yes** or **Ask Me First**, when they share and any time after | Take a remix out of the Gallery. If it does harm, they report it like anybody else |
| **Pick** one remix. It comes first, marked "marrow fen's pick" | Change a remix's name, words or page |
| **Hide** a remix from their own page, with no reason asked | Take back the license from copies and remixes that exist |
| Ask us to take their name off a remix. It then reads: "Remixed from Still Air. Its maker asked not to be named here." | Ask for money, or see who got a remix |
| **Close** a widget to remixes. This comes after the Gallery's opening, and needs its own license (a lawyer) | Close one that is already open. They share a new widget instead |

</div>


**Recommendation: with Ask Me First, no answer means no tile.** The remix still has its own page and can be found. The page
belongs to the first maker, so silence shouldn't put a stranger's work on it. The question waits quietly in the app, and
several come as one: "3 new remixes of Still Air". The remixer can always see where theirs stands: "Not on Still Air's page.
Yours is still up." No reason is given, and none is asked for.

## When something changes or goes



**One rule: improvements are offered, harm is stopped, and nothing else travels.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: When something changes or goes, scrolls sideways" style="--tw:960px" markdown="1">

| What happens | To copies | To remixes |
|---|---|---|
| **The first is changed** | The new version is offered | Nothing by itself. The remixer is told once, sees both versions, and may take a new part in |
| **The first is taken out by its maker** | They stay | They stay, with the credit but no link. Each page's row now reads "More from this family", so they still find each other |
| **The first maker leaves the Gallery** | They stay | The same. The name becomes "a maker who left" (a lawyer) |
| **The first is taken out by PyWidget for harm** | They stay, with a notice. A harmful one can be stopped | Those with the harmful part are hidden until it's decided. The others stay. The credit reads "Remixed from a widget that's no longer here." |
| **The first is taken out for copying somebody** | They stay, with a notice | Those with the copied part are hidden, and each maker is told why and how to answer (a lawyer) |
| **A remix is changed** | Offered to those who have the remix | Remixes of it: as in the first row. The first widget: nothing |
| **A remix is taken out by its maker** | They stay | Its own remixes stay. The first widget: nothing |
| **A remix is taken out for harm** | As above | Its own remixes with that part are hidden. The first widget and its maker carry no blame, and nothing on their page says so |

</div>


**The harmful part is what we look for,** not the credit. A remix that dropped the harmful part did nothing wrong. One that
kept it isn't saved by a new name.

## How remixes look on a page

**A tile says three things:** its name, what's different, and who made it. The picture shows the first widget's own sample, so
all tiles stand in the same weather at the same hour. No stars, no numbers and no button on a tile: those are on the remix's page.

**Good words for "What's different"** name a thing: "Adds the wind. No hills." The app offers its own draft if somebody
writes "Better!!"

**How many, and which first**

1. Up to six tiles in one row, then "See all 37".
2. The maker's pick, if there is one.
3. The newest one. There's always a place for somebody new.
4. The rest: the most different from each other first, in a new order each day.

**Recommendation: don't sort by downloads.** The first ones would stay first forever (GUESS). Scratch paused its most-loved and
most-remixed rows in October 2025 ([its wiki, July 4, 2026](https://en.scratch-wiki.info/wiki/Front_Page)). A download of a remix
counts for the remix, not for the first widget.

**An empty section** is one line and a button: "No remixes yet. Yours could be the first." **Remix This.** Most pages will look
like this: on Scratch only about one project in ten is ever remixed
([its researcher, May 9, 2013](https://mako.cc/copyrighteous/the-remixing-dilemma)). So it must look finished, not lonely.

**Ten near-copies become one tile.** When two remixes have the same parts in the same places, colors aside, the first one shared
stands in front. In See All its tile adds "and 9 like it". The other nine keep their pages and lose nothing but the front seat.

**A widget with 400 remixes** has the same short row. "See all 400" opens a page of its own, with near-copies stacked, more
tiles as you scroll, a field to search in, and one choice: **All, Looks different, Shows more, Shows less**. The app
works those out from what changed. In the Gallery's own search a family gets one card, for whichever member fits best, so
400 timers can't bury a stranger's one.

**For everybody:** "Hold" is also a button, "Show the first one", for VoiceOver, Switch Control and a shaky hand. VoiceOver
reads a tile as "Harbor Wind. Adds the wind, no hills. By salt kettle." With Reduce Motion the stage changes at once. At the
largest letters the tiles stand under each other.

## What makes it fun, and ours

I looked for something people who don't code would enjoy, and would show to somebody else.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: What makes it fun, and ours, scrolls sideways" style="--tw:960px" markdown="1">

| Idea | For it | Against it |
|---|---|---|
| **Same Moment** (chosen). The stage turns the first widget into the remix, in the same sample. Hold to compare, swipe for the next | You get it in one second, without reading. It works because our widgets are live and share their samples; a gallery of pictures can't do it. It adds no row to the page | It needs a sample that fits both. If a remix shows something quite different, the stage only fades from one to the other |
| **A family tree** you can walk through | Lovely on paper. It shows who inspired whom | Most trees would have one branch. It's small and hard to read on a phone (GUESS). Scratch closed its trees in October 2025, since removed work still showed there ([its wiki, November 22, 2026](https://en.scratch-wiki.info/wiki/Remix)) |
| **Pass It On**: a widget goes around a few friends, and each changes one thing | The most fun with friends, like a drawing game. Good later, by file | It needs four people and some patience. Alone, there's nothing to do |
| **This week's twist**: "Make it work at night" | A gentle start for somebody without an idea | Somebody must run it each week, and an empty week looks sad |
| **Swap one thing**: drag the wind from one remix onto another | Feels like magic, and it would teach the Builder | The biggest to build, and two parts may not fit. The credit would have more than one parent |

</div>


**Recommendation: Same Moment.** It shows the idea of a remix better than any sentence, and it's useful on the first day,
on your own phone, before anybody shares anything: change one of our widgets, hold, and see how far you've come. "Pass It On"
is my second choice, once sharing by file works.

It should last about half a second and happen once, when you come from the first widget's page. If you found the remix some
other way, its stage simply shows the remix, and Hold still brings back the first one. When the first one has been taken out,
there is no Hold.

## Rules for harm

A remix follows every Gallery rule that a first widget follows. Three things are special:

- **It makes fun of a person,** perhaps the first maker. Not allowed if it targets a real person or bullies the maker. The first maker can hide it from their page at once, report it, and have their name taken off. Their report says that it's about them. A joke about the weather is fine.
- **It copies a brand:** a logo, a name, a known character. Out, whoever put it there first. The credit names a maker; it doesn't give a permission nobody had.
- **It hides something.** Each remix is laid beside the widget it came from, so what's new stands out. Its page has a line written by PyWidget, not by the remixer: **"New in this remix: opens a web site. Asks for your place."** If nothing is new there, it says so. Harm that arrives in small steps, one remix after another, is compared with the first widget too, not only with the last.

**Two more reasons in Report** on a remix's page: "It makes fun of somebody" and "The credit is wrong". Many reports alone don't
take a remix out for good or block its maker; on Scratch people have misused that
([its wiki, December 10, 2026](https://en.scratch-wiki.info/wiki/Report)).

**What data is kept**


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Rules for harm, scrolls sideways" style="--tw:958px" markdown="1">

| Kept | Why | How long |
|---|---|---|
| Which widget and version it was made from, and the first of the family | Credit, the row, finding harm | While the remix is in the Gallery |
| The makers' picked names in the credit | The license asks for it | The same, unless a maker leaves or asks |
| "What's different" and the thanks | They're on the page | While the page is up |
| Yes or Ask Me First; the pick; what's hidden | The maker's own page | While the first widget is in the Gallery |
| The mark of a part taken out for harm, and the reason | So that it can't come back under a new name | As the Gallery's own rules on removals say |

</div>


**Not kept:** who looked, who held or swiped, who got a remix, and what you change on your phone and never share. A first
maker sees a number, never a name.

## What must exist first, in order

**First, with our own widgets only. Nothing public, nothing from a stranger: about 14 days (GUESS).**


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: What must exist first, in order, scrolls sideways" data-n="1 3" style="--tw:753px" markdown="1">

| # | Step | Days (GUESS) | Done when |
|---|---|---|---|
| 1 | **A copy remembers where it came from:** the widget before it, the version, the first of the family | 3 | It survives a rename, a file and a new phone |
| 2 | **The app finds the difference** and writes it in a few words | 3 | It's right on 50 pairs of our own, and says "I can't tell" when it can't |
| 3 | **"From" and Hold** on a widget you changed yourself | 2 | You hold, and see ours; you let go, and see yours |
| 4 | **Same Moment** on the stage | 3 | Two widgets, one sample, half a second; also with Reduce Motion and VoiceOver |
| 5 | **The row, See All and the empty line,** with six remixes we made of two of our own widgets | 3 | One, six and 400 made-up tiles look right |

</div>


Then stop, and look at it together. If Same Moment isn't fun on our own widgets, it won't be fun on others'.

**Then, on top of sharing itself: about 12 days (GUESS).** The maker's page, its templates and the way to send are other steps
and aren't counted here.


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: What must exist first, in order, scrolls sideways" data-n="1 3" style="--tw:751px" markdown="1">

| # | Step | Days (GUESS) | Done when |
|---|---|---|---|
| 6 | **A remix by file,** with its credit | 1 | A friend opens it and sees both names |
| 7 | **Share Remix:** what's different, thanks, the fixed credit | 2 | It can't be sent without a name of its own |
| 8 | **The maker's choices:** Yes or Ask Me First, pick, hide | 2 | Silence never puts up a tile |
| 9 | **Near-copies stacked;** one card a family in search | 2 | Ten twins show as one |
| 10 | **Changing and taking out,** as in the table above | 3 | Each row has a test |
| 11 | **The agreement and the rules,** with the lawyer's answers in them | 2 | The lawyer's five points are settled |

</div>


**Last, without a date:** Apple's written answer, then a try with a few invited makers, then everybody.

**Hard to change later, so decide it first:** what a copy remembers (step 1), and that a remix is a widget of its own, not a part
of the first one's page. The order of tiles, the words and the look can change any day.

## What this would change in other pages

- [The Gallery's plan](community-gallery.html), section 9, says "Changed from". This page says "Remixed from", Jeremy's own word. One of the two should stand everywhere.
- [The project file](adr-012-project-manifest.html), section 8, already keeps a place for the widget a remix was made from. Step 1 fills it.
- [The Builder](adr-008-builder.html), section 9, and Make It Mine stay as they are.

## What I couldn't check

- I read section 3(a) in our saved copy of a sister license (CC BY-SA 4.0), and Creative Commons' own questions and answers. The lawyer should read CC BY 4.0 itself.
- Nobody outside the company was asked. The 40 characters, "less than half" and the half second are GUESSES.
- I found no product that shows a remix this way, but I didn't search for one, so I make no claim to be first.
- How often the app can name a difference well, above all in a widget with Python. Step 2 is there to find out.
- The pages about other products were read by the studies of the Gallery and of open and closed widgets on December 25 and 26. I opened none of them again.

The four drawings are written by hand in SVG. The finished screens are Maren's (T-13698), and the way a maker builds a page is T-13709.
{% endraw %}

</div>
