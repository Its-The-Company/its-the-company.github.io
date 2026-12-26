---
layout: "default"
title: "The Gallery study: the prompt"
section: "documents"
description: "Work out the best way for people to publish the widgets and Pages they make in pywidget, and for others to find, judge and get them. Cover the whole system: publishing from the Builder, screening, the Gallery&#x27;s shelf\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/gallery-study-prompt.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/gallery-study-prompt.md</code></span></div><h1>The Gallery study: the prompt</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
For Jeremy (#503, 7:35 PM ET 12-25, answers 8:14 PM ET). **Status: ready to start; it waits for an Investor's "go".** Everything under "The prompt" is what the study is given, word for word.

## What Jeremy's answers settled


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What Jeremy&#x27;s answers settled, scrolls sideways" style="--tw:575px" markdown="1">

| Question | Answer |
|---|---|
| What a shared project may contain | Layers first; the study works out what adding Python later would take |
| Its pictures | The maker picks widgets, sizes and Pages; the app draws them, so they match what you get |
| The project's screen | A fixed structure, like an App Store page: set places for the title, text, sample widgets, sample Pages and so on |
| Who approves at the start | Automatic checks, then an Investor approves each project; the study says when that can be handed over |
| What the study hands over | A report, drawings of two or three directions for every new screen, a build plan with sizes, and trial code for the project's screen |

</div>


---

## The prompt

### The goal

Work out the best way for people to publish the widgets and Pages they make in pywidget, and for others to find, judge and get them. Cover the whole system: publishing from the Builder, screening, the Gallery's <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>, each project's own screen, and how a project rises. For every decision that is costly to change later, or that sets how the app looks, give the Investors two or three real options with drawings and one recommendation.

Success: after reading the report for ten minutes, an Investor can choose, and a builder can start the next day without asking what was meant.

### The ask, in Jeremy's words

> how can we best create a gallery that:
> 1) allows a user to freely share their project, with safeguards in place to protect against harmful code being sent to the public
> 2) a screen for each individual project that enables a user to choose screencaps of their widgets/Pages for display on the widget sharing screen (analogous to selecting an app in an app store) so that you can see the available views of the project and the functionalities that come with it visually in order to help the user make a determination on whether or not they want to download the project
> 3) (to be fleshed out later) a way to promote a project, in whatever way is the best and most ethical, to push a widget/project up the list of available widgets/projects. Also, potentially a way to set up a company under a verified account to share their company-specific widgets under a verified method
> 4) prioritizing a beautiful and highly customizable sharing / display screen for individual projects that allows people to fully embrace the aesthetic that they're trying to market (potentially including the interactive widget within the screen, if that is a good idea)
>
> this also requires a system for publishing widgets, so this entire system requires its own architecture and place within the widget builder as a whole. consider all of the ways in which this can be built, and think about what an expert in the field of a developer on a social media platform might think about. what layers of screening to projects going through? should this be manual to start? should there be some automatic security checks before a manual step for the admins? analyze all possible directions.
>
> also, developing a display page for the gallery requires a whole separate screen. how can this be best architected?
>
> all elements of this study should consider the best possible ways to orchestrate these changes and <span title="A memo that proposes one idea to the Investors as the product. Only a B or better becomes one.">pitch</span> several options for the Investors' consideration, especially on high-stake and fundamental creative decisions.

### What is settled

Don't reopen these; design within them. If you find strong evidence against one, say so once, on the report's first page.

1. A shared project is made of layers. No Python from a stranger runs on anyone's phone in the first version.
2. The maker picks which widgets, sizes and Pages to show. The app draws the pictures. Nobody uploads one.
3. A project's screen has a fixed structure with particular places for the title, text, sample widgets, sample Pages and so on, much as an App Store page works. It must still not look like the App Store.
4. Automatic checks come first, then an Investor approves each project by hand.
5. Promotion and verified companies get options only. Nothing is built for them.
6. Nothing opens to the public before Apple answers in writing. No ads, and nobody under 13.

### What to challenge

The sharing plan approved on December 13 ([`pywidget/docs/design/community-gallery.md`](../amper/community-gallery.html)), with `community-sharing.md`, `gallery-search.md` and `ADR-006-marketplace-staging.md`. Read them first. Don't repeat them: for each main choice in them say keep, change or drop, and why. Steps A, B and search are already in the app, so changing those has a cost: name it.

### The questions

**A. Safety: what may be shared, and who checks it**

1. **What does "layers only" leave out?** Most good widgets get their data from a Python function. Go through every ready-made widget in the app and count: which could be shared as layers with the app's built-in data, which couldn't, and what is missing. If too few could, what is the smallest safe addition that changes that?
2. **How could a project do harm with no Python in it?** Cover at least: false or hateful words, words that show only at one size, hour or data value, links and web addresses, tracking, copying a bank's or a brand's look, designs that freeze a phone, a harmless version swapped for a bad one after approval, and somebody else's work. Then write 40 harmful projects on paper and run each through every screening set-up you propose. Report which got through.
3. **What should each layer of screening do?** On the maker's phone, on our Mac mini, and by a person. For each: what it catches, what it wrongly refuses, what it costs, and what happens when it is down. Compare at least three complete set-ups, from lightest to strictest.
4. **What does an Investor see when approving?** Design the approval screen. Measure how long one project takes, then show what 10, 50 and 500 projects a day would mean. Cover updates to an approved project, refusals with a reason, appeals, and taking a project down at once, also from phones that already have it.
5. **When can approval be handed over, and to what?** Give a measurable rule, such as a number of approvals in a row where the automatic checks agreed with the Investor, and what would bring it back to hand approval.
6. **What would Python need later?** Compare never, functions from our own library only, Python that a person has read, and Python in a sandbox. For each: what Apple's text says, what would have to be built, and what could still go wrong.

**B. The project's screen**

7. **Which places does it have?** List each one, its order, whether it must be filled, its limits, and what shows when it is empty. Start from: name, maker, one line, the main view, more views, description, what it can do, what it needs (data, permissions, sizes, iOS version), what's new, more by this maker, Get, Report.
8. **How does the maker choose the views?** Design the picker. The drawings must never show the maker's own data (their place, calendar, names or typed words): say how example data takes its place, and how the maker can check it.
9. **Should the widget be live on the page?** Compare a still picture, one that answers taps with example data, and the full widget running. Weigh safety, speed, battery, VoiceOver, and how well it helps someone decide.
10. **How does a maker's style come through in a fixed structure?** This matters most to the Investors: the page must be beautiful, highly customizable and feel like the project. Compare places that never move with ones a maker may reorder, repeat or hide. Explore color, ground, typeface, the main view's size and staging, light and dark, and motion. Say what stays readable whatever the maker picks, and prove it at the largest text size.
11. **How is it built?** One screen for ready-made and shared projects, or two? Where does the code live, what is stored, what is drawn on the phone, and what works offline?

**C. Publishing, as part of the Builder**

12. **Where does publishing start, and what are its steps?** From the Builder to "it's in the Gallery": draft, check, waiting, approved, refused, updated, withdrawn. Say what the maker sees at each step, and how few steps are enough.
13. **What happens after someone gets it?** Updates, changes made to a copy, sharing a changed copy, credit to the first maker.
14. **How do shared projects sit beside our own in the Gallery?** Browsing, search, categories, and an empty shelf on the first day.
15. **Which foundation holds it?** Compare CloudKit, as planned, with two others. Include how the approval screen reaches it, what a person must sign in to, what costs real money, and what is hard to change later.

**D. Rising in the Gallery, and companies (options only)**

16. **What are fair ways for a project to rise?** Compare at least five, such as our own picks, newest, by need or season, and how many people keep it. For each: how it could be gamed, whom it favors, and what data it needs. The December plan has no likes and no popularity ranking: say whether that should stay. Paid promotion meets our "no ads" rule: explain that conflict, don't design around it.
17. **What would a verified company be?** What the mark promises, how a company proves who it is, which person checks, what it may do that others can't, how a false one is caught, and what Apple's rules say.

**E. Apple and the law**

18. **Which of Apple's rules apply?** Quote each one with its date, and say what it means for each option. Update our unsent letter to Apple so that it asks about this design. An Investor sends it.
19. **What do the main markets ask of an app that publishes other people's work?** Takedowns, reports, minors, sellers, records. Name the law, what it asks, and which design choice meets it. Mark every point that needs a lawyer.

**F. What others learned**

20. **What went well and wrong elsewhere?** Study at least eight places where people publish things they made, including social platforms, app stores, shared shortcuts, design communities, extension stores and game platforms. For each: how they screened at the start, what broke, what they changed. Use their own public pages, with a link and date for each claim.

### How to work

Use Opus 5.6 throughout, at the highest effort for steps 2, 3 and 6. Up to 30 workers. Everyone writes to files, so a stopped session loses nothing.

1. **Research.** One worker for each group of questions, and one for each two or three outside places. One page of findings each, with sources.
2. **Three whole systems.** Three workers each design a complete system, from the Builder's button to the approved page, without seeing the others' work: one aims for the safest, one for the easiest for makers, one for the most beautiful page.
3. **Attack.** For each system, separate workers play an expert developer from a social media platform, a person with bad intentions, Apple's reviewer, a maker in a hurry, someone deciding whether to get a project, an Investor with 50 projects to approve, a person using VoiceOver at the largest text, and a privacy lawyer. Each writes down what broke.
4. **Drawings.** Two or three directions for every new screen, drawn with code, on iPhone, in light and dark, with the project's screen also on iPad and at the largest text. Draw the project's screen with the same four projects in every direction: a quiet weather widget, a loud game, a plain timer and a company's widget. The directions must differ in idea, not only in color.
5. **Second look.** People who didn't draw them judge every direction against the questions above. Weak ones are redrawn or dropped, and the report says which.
6. **One recommendation.** Take the best system and the best parts of the other two.
7. **Trial code.** The project's screen in SwiftUI, for the recommended direction, with the four projects: real layers, the view picker, and a style that changes the page. It lives in its own copy, never goes into the main app from this study, and says what it doesn't do.
8. **Check.** A fresh reader opens every source and tests every claim, count and drawing against it, then checks the report against Jeremy's words above, point by point. Anything that doesn't hold is mended or removed.

### Limits

- The Builder milestone comes first. The study takes no test place an app task is waiting for: the trial code gets a type check, then one Simulator run for its pictures when the line is free.
- Nothing is published, sent to Apple, bought or signed up for. No accounts are opened on other platforms.
- One worker reads every Apple page: the saved copies in `research/inbound/` first, then at least 5 seconds between requests, each new page saved there with its address and date. For every other site, check its terms, robots.txt and `tools/terms_guard.py` first, and give each site to one worker only. Signed out, a page at a time. Copy nobody's design, code or text.
- The 40 harmful projects and what got through stay in the private repository, never on a site page.
- No AI-made pictures. New looks are proposals until an Investor approves them.
- Say what was measured, what was read, and what is a guess.

### What to hand over

1. **The report:** page one holds the recommendation, the decisions for the Investors (at most seven, each with options, cost and what is hard to undo), and what surprised you. Ten minutes to read; details behind links.
2. **The drawings**, on one page, side by side, by screen.
3. **The build plan:** steps in order, each with its size, what it depends on, what can be built before Apple answers, and what changes in the December plan.
4. **The screening test:** the 40 harmful projects and what each set-up caught.
5. **The trial code**, with pictures of it running.
6. **The letter to Apple**, ready for an Investor to send.

### The clock

Evan's week resets Sat 12-26 at 10:00 AM ET and Jeremy's at 2:00 PM ET. Unused usage is lost at each. By 10:00 AM, A, B and the drawings of the project's screen are saved and committed; by 2:00 PM, everything that is finished.

If the usage runs short, finish in this order: A and B, the drawings of the project's screen, the report, C, the other drawings, the trial code, E, D, F. Hand over what is finished, and say what isn't.

---

## The company's notes

- **Usage:** the study runs in a session of its own on Evan's and Jeremy's accounts (Evan's 30% used at 7:48 PM ET 12-25, Jeremy's 44% at 7:12 PM).
- **Why trial code wasn't recommended at first:** partly usage, which Jeremy's answer settles. The rest: it shares the line for tests with the Builder milestone, and it can only be written once a direction is picked. So it comes after the recommendation and waits for a free test place.
- **Clash to settle in the report:** the sharing plan's answer 13 A puts the shelf in its own update after 1.0; the theme plan says everything stays in 1.0.
{% endraw %}

</div>
