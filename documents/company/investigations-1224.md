---
layout: "default"
title: "The six large investigations of December 24"
section: "documents"
description: "It lands as documents only, each investigation in its own commits under its own ID."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/investigations-1224.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/investigations-1224.md</code></span></div><h1>The six large investigations of December 24</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Asked for by an Investor on #503 (c8035473569, 9:04 AM ET 12-24): a massive investigation and planning phase with
mockups, on Evan's account, whose week resets Saturday 12-26, 10:00 AM ET, "without slowing down other work". The first
also answers an Investor #628 (c8035397497). an Investor (#503 c8035678209, 9:10 AM ET 12-24): nobody is at the Mac mini
for a couple of days, so no step may need a person there.

## Rules for every one

- **Read, think, write, draw. Nothing else.** No app code, no Xcode, no Simulator, no MacBook job, no phone run, no app
  merge. Where only a measurement can answer, write down the measurement as a task and go on.
- **One session runs all six** (an Investor #503 c8036143480, 9:25 AM ET 12-24: "If they can all be handled by the same
  session and each investigation sent to a subagent, that would be great"). The session that takes T-12769 takes the
  other five with it. It starts one lead helper for each investigation, all six at the same time, and each lead starts
  its own helpers, each with its own question and its own file.
- **Many helpers at once:** up to 18 in all, the six leads counted, while the Mac mini's load average stays under 40
  (`uptime`); over that, start no new ones until it falls. A helper that only reads and writes hardly loads it; rendering
  many drawings at once does, so render one set at a time. Opus for every lead and for judging and drawing; name the
  model in each call. When a lead finishes, its places go to the others.
- **Save as you go.** Commit each investigation's files by path under its own ID after each large step, so a stop at the
  session's time limit loses nothing. Pages (T-12769) is finished first if anything has to give.
- **One or two helpers try to prove the plan wrong** before it is called finished: someone who wrote none of it.
- **Start from what we have.** Read the papers named below before searching. Don't redo a finished investigation: say
  what still holds, what the app has changed since, and what is new.
- **Evidence and judgement are kept apart.** Count things where they can be counted. Nothing is called working unless a
  test or a screen shows it; "read in the code" is said as that.
- Public pages: signed out, one at a time, robots.txt and terms followed, at the site's own rate (nngroup.com: 60
  seconds; Apple's developer pages: 5 seconds, each saved with its address and date in research/inbound).
- Mockups are drawn by code (SVG, light and dark), with made-up content. No AI-made pictures. No copy of another app's
  artwork, icons, names or text.
- Inside the approved look (creative/approved.md). A new visual direction is a question for the Investors.
- Nothing about money, health, legal advice, gambling or children under 13 as an example (charter section 7).

## What each one hands over

1. One main page, at most 2,500 words, that starts with what we recommend and why; details in files beside it.
2. The mockups, light and dark, each with a sentence on what is new in it.
3. The other ways looked at, and why not those.
4. The questions only the Investors can answer, few and in plain English, each with a recommendation. The session does
   not post them: it names them in its hand-back, and the main account's session posts one card for each investigation.
5. **Tasks in the order to build them**, sized small, medium or large, each with the files it touches, what must come
   first, and how a test or a screen will show it done. Written in the page as a table, NOT added to the board: the main
   account's session adds them once the Investors have answered. At most 15 for each investigation; join small ones.
6. What was not checked.

It lands as documents only, each investigation in its own commits under its own ID.

## The six, in order

### 1. Any Page anyone can think of (T-12769)

Evan's answers on #628: "We want users to be able to make any conceivable Page and not limit them. The Builder should be
designed to effectively design and test any page. What is the best way to implement this?" On one Builder or two: "What
causes the most convenience AND functionality". On what a person sees when a Page opens again: "Maybe this should be up
to the user who designs it?" Already settled by him: a tap on a Page's row opens it to use, and editing moves to the
row's menu; everything is free for now; the letter to Apple covers Pages and is drafted much closer to launch; one test
build may measure speed on the company's iPhone. Building Pages stays paused while #610 is open.

Our first view, posted on #628, to be tested and not defended: three levels on one Page (ready-made pieces; Python
behind any piece; a free area drawn by the person's own Python that gets touches and can move); one Builder that gives a
Page the whole screen; the designer's switch for "as you left it" or fresh, starting on "as you left it".

- Try at least 60 Pages on paper, 20 of them hard (a drawing tool, a game that moves, a form with 40 fields, a table of
  5,000 rows, a camera tool, a map, a sound tool, a Page of many screens). For each: what the three levels can do, what
  can't be done, and whether the reason is ours, the iPhone's or Apple's rules.
- Compare one Builder with a separate one on the same ten Pages: steps, taps, what each can't do, what each costs.
- How a Page is tested inside the Builder: typing, scrolling, different phones and iPad, slow or no internet, a mistake
  in the code, a run on a copy of the project.
- Python's own frame rate and memory in the free area: what is known, what the one test build must measure.
- Draw every screen: making, setting up, testing and using a Page, on iPhone and iPad.
- **Due on #628 by Friday 12-25, 6:00 PM ET.** The finished page by 4:00 PM.

Start from: pages-plan and its two parts, builder-code-and-parts, code-layer, atomic-layers (all in the app's design
documents), and the pages document in the app's documents.

### 2. Any widget from Layers (T-12770)

- Take the 121 widgets of the widget survey and the style coverage's designs, add at least 200 more kinds people really
  use (described in our own words), and try each on paper with the Builder as it is on main today: made with Layers
  alone, with a little Python, or not at all.
- Rank what is missing by how many widgets need it. Six gaps are already written and wait to merge (letter widths,
  words around a circle, and four more) and six are on the board: count those as "coming", not as new.
- Look for the few general Layers or settings that close many gaps at once, before proposing single-purpose ones.
- Count the steps for 30 common widgets, and propose what would halve the longest ones.
- Read the settings panel that was rebuilt on 12-23 against its design and list every setting that is missing, hidden,
  named badly or doesn't say what it does. Five such faults turned up in one day.

Start from: the widget survey, style-coverage, general-layers-plan, atomic-layers, builder-letters-shapes-charts.

### 3. Any Python script into Layers (T-12771)

- Take the scripts of the Python-to-Builder test and at least 100 more kinds of script written for the purpose (never
  somebody else's code without a licence that allows it), and say for each what turns into Layers today, what stays as
  Python, and what is lost.
- Compare the ways: reading the code, running it once and reading what it drew, a Layer that holds the person's own
  Python (being built now), help from the AI, and mixes of them. What does each do with loops, conditions, live data,
  and code edited again after it was converted?
- Say what a person sees when something can't be converted, and draw it.
- Say exactly what the repeated test must measure, so its result decides how to go on.

Start from: python-to-builder in the research documents, code-layer, builder-code-paths, builder-with-code.

### 4. Themes as a setting in a widget's Setup (T-12772)

Evan on #633 (8:47 AM ET 12-24): "We are considering reworking themes soon (moving them to a configurable setting in a
widget's Setup)".

- What a theme is today, everywhere it is chosen or changed, and what people can't do with it.
- At least three ways to make it a setting in Setup: what one theme covers (a widget, a project, a whole Home Screen),
  a person's own themes, themes that follow light and dark or the wallpaper, sharing one, and a theme picked by whoever
  adds the widget rather than whoever made it.
- What happens to every widget already made with a theme, and to the premades and the themes counted as Pro.
- Draw the chosen way in the new Setup tab, on iPhone and iPad.

Start from: themes, theme-modes, themes-pro, screen-themes, setup-tab.

### 5. The first ten minutes in the app (T-12773)

- Walk every way from installing the app to a finished widget on the Home Screen, read from the code and our own
  pictures: for someone who codes, someone who doesn't, someone who arrives from a shared link, someone who only wants a
  ready-made one. Count every tap, every new word and every wait.
- Name each place where a person would stop, and why.
- Three different first runs, drawn in full, with what each leaves out. No sign-up, no tricks, nothing sold in them.
- What a person sees when something fails: no internet, no permission, a widget that shows nothing.

Start from: the app's documents, home-layouts-final, ai-across-the-app, setup-tab, gallery-search, the app's pictures.

### 6. Animations that use less memory (T-12774)

an Investor asked on #503 on the morning of 12-24. iOS stops a widget that uses more than 30 MB; our own line is 28.0.
Four dice moving at once measured 28.1 to 28.8 before the last mends.

- Where the memory goes, frame by frame, from the measurements we have.
- Every way to use less: fewer or smaller pictures, one picture reused, drawing in place of pictures, fewer frames,
  letting iOS move things itself, making the pictures ahead of time. For each: what it saves (say if that is a guess),
  what it costs in looks, and which animations it suits.
- What the Builder tells a person before they reach the limit, and what it does by itself. Draw it.
- The exact measurements for the company's iPhone, ready to run after Build 25 is sent.

Start from: widget-animation-limits, widget-animations, widget-one-shot-animation and widget-tap-animation in the
research documents, and Test: Animation's notes.
{% endraw %}

</div>
