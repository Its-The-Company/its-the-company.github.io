---
layout: "default"
title: "The Keys screens and mockup, tried by someone who didn&#x27;t draw them"
section: "documents"
description: "T-12875, Wrenna, 2026-12-24. Nothing here is built; every point is about a drawing. I drew none of it. I used the mockup first, then looked at the screens, and only then read the plan and the page."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/screens-review.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/service-keys/screens-review.md</code></span></div><h1>The Keys screens and mockup, tried by someone who didn't draw them</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12875, Wrenna, 2026-12-24. Nothing here is built; every point is about a drawing. I drew none of it. I used the mockup first,
then looked at the screens, and only then read the plan and the page.

**What I looked at.** mockup.html and screens 01 to 25, as committed at 9107387fe8; the plan
(`ops/plans/secrets.md`) as at dca01c621b; the page [service-keys.md](service-keys.html) as at 9107387fe8. Maren was redrawing while
I read: I saw screens 10 and 16 in light before her change and in dark after it. Her new screens, 26 to 38, are not reviewed here.
Numbers are those in the file names.

**How serious.** *Stops*: the person can't go on, or is sent to a place that can't help. *Slows*: they get there, after a wrong turn
or a guess. *Small*: a word or a detail.

## What I found


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What I found, scrolls sideways" data-n="1" style="--tw:1253px" markdown="1">

| No. | Where | What happened | What I propose | How serious |
|---|---|---|---|---|
| 1 | Screen 23, then 05. Mockup: tell_me_late.py, Run, Allow, Don't Allow | The question about sending says "You can change this in Settings, Keys." I went there, and to the project too. Both open a page that says "Reading only" and offers one thing, Stop Using. Sending can't be allowed there. After Allow it says "Reading and sending", and that can't be taken back without stopping everything. | Make each site's line on screen 05 a menu: Reading only, Reading and sending. | Stops |
| 2 | Screens 03, 22, 25: "Sent: In a header, X-Key" | Someone who writes no code can't answer this, and it looks already answered. If the guess is wrong the site says no, and screen 13 then gives three reasons (mistyped, switched off, over its limit), none of which is this one. They would change a good key again and again. | Start with "Not sure" or no choice, not a filled-in guess. Add to screen 13: "or sent in a way the site doesn't expect", with a tap to Sent. | Stops |
| 3 | Mockup: Commute, Morning bus, Connect Data | I could name my key "Weather" and give it a weather site, but the Address of the website is fixed to the bus site. My own site can't be tried to the end, and nothing says that the field is fixed. | Say so in a dashed box, as the Python page does, or let the address be typed. | Stops (the mockup only) |
| 4 | Mockup: a refused key | There is none, so the third person can't begin. The page says so; the mockup doesn't. | Add a sixth thing to try: "The bus site refuses the key". | Stops (the mockup only) |
| 5 | Mockup: Loans, "Needs a sign-in" | Someone with no account at that site has Add Key and nothing else. "How to Get One" is on screen 11 only; it is also missing from the shared project's own page, screen 12. | Put How to Get One, with the site it opens, in the mockup, and one tap from screen 12. | Stops (a person with no key yet) |
| 6 | Screen 03 and mockup: Site | I typed the site where I got the key, `www.skyweather.example`. It was accepted. Many services answer at another address than the one people sign up at. The mistake showed only much later, as "Another site". | Under the field: "The address its help page gives for requests. It often starts with api." | Slows |
| 7 | Screen 24 and mockup: "Another site" | The sentence is clear and I did recover. But Open Keys leaves the form: nine taps, and a choice in a menu, to be back at Run Test. "Commute asked to send it" also puts on the project what I had just chosen myself. "Leave It" doesn't say what is left. | Come back to the form after Add a Site. When the person chose the key: "You chose Weather, which is for ...". For Leave It: "Don't Send It". The plan has these words too. | Slows |
| 8 | Screen 24, the widget at the top | It says "Open PyWidget to add a key", above a message that says there is a key, for another site. | Show the last picture, or "Open PyWidget" alone. | Slows |
| 9 | Screens 02, 12 and mockup | "Ready" stands there as soon as something is saved, before any site has said yes. The mockup's shared project says "Ready" and "Up to date" at once. | "Saved, not tried yet" until the first good answer, and a Test on the key's page. | Slows |
| 10 | Mockup: change a key | After Save the page looks just as before: "Saved, Added today". Someone whose key was refused can't tell whether the new one works. Screens 01 to 25 don't draw this moment. | "Changed today", then "Works: api.bustimes.example answered at 9:41" or "Refused". | Slows |
| 11 | Screen 13 | "The site's own page says which", but there is no tap to that page. If the key is over its limit, the red Change Key is the wrong thing to do; waiting is right. | Add a row that opens the site, with its address in view. | Slows |
| 12 | A refused key, met from the widget | Screen 11 draws the widget's page for a missing key, not for a refused one. A person taps an old widget and would land on a page nobody has drawn. | Draw it: the same box, "Refused", Change Key. | Slows |
| 13 | Screens 11, 12, 14 and mockup: Loans | "Needs a sign-in", then a button Add Key, then a sheet called Add a Key, for a library card and a password. I wondered whether I had to get a key first. | When the kind is a name and a password: button and title "Add Sign-In". | Slows |
| 14 | Mockup: the same sheet | Two fields ask for a name: "Name", already "Town library", and "Your name at the site". A library wants a card number. I left the second one empty; it was saved and called Ready. | "Name in PyWidget", and "User name, card number or e-mail". Say when it is empty. | Slows |
| 15 | Screen 14, against 06 and the mockup | The password goes to `login.library.example`. Elsewhere the key is for `library.example`, "here and nowhere else". A careful person stops here and is right to. | Show both sites wherever the key's sites are shown, or use one site in all the drawings. | Slows |
| 16 | Mockup: after the first key is saved | The list says "No project uses it yet" and nothing says what to do next. I tried Gallery, then Projects. | One line under the list: "To use it: open a widget, Connect Data, Website, and choose it there." | Slows |
| 17 | Mockup: tell_me_late.py, first Run | Two questions, one after the other. The first is about reading, but this script only sends. | If the first request is a post, ask one question that covers both. This is for the plan as well: it asks for reading first. | Slows |
| 18 | Mockup: bus_times.py, Don't Allow, Run again | The same question came back at the next Run. The plan says that Don't Allow is kept. The mockup's project page has a good place to change it ("Not allowed yet", Allow...), but the question says "Settings, Keys", where the key says "No project uses it yet". | Don't ask again; let the question name the project's page. | Slows |
| 19 | Mockup: `key="bus times"` for the saved key "Bus times" | "Needs a key", with Add Key, though the key is in the list. The plan ignores capitals in names. | Ask the first question instead, as the plan says. | Slows |
| 20 | Screen 20, the largest text | The site is cut to "api.bustim…" just where a person must check it. The page says this is on purpose, as the field scrolls. | Let the site take two lines, or repeat it in full in the sentence below. | Slows |
| 21 | Screen 15 | The plan's card has one sentence why and a help link. The screen has neither; Claude's words say "Get one there", with nowhere to tap. | Add How to Get One, with the site it opens. | Slows |
| 22 | Screen 12 | The rows give no site. The plan's sentence there names it ("... a key named Library for api.example.com"), and VoiceOver is given it, but the eyes are not. | Second line: "Needs a key for api.bustimes.example". | Slows |
| 23 | In the plan, not in screens 01 to 25, and not in the page's "Not drawn" list | A new key whose name is taken: the offer of the saved one, or "Library 2" (I didn't try this in the mockup). The project's page after Don't Allow, which only the mockup has. | Draw the second, as it goes with numbers 1 and 18. Put the first in the list. | Slows |
| 24 | Screen 18 | The plan says after Remove that the site still accepts the key, with the help link. The screen says it before, which is better, but has no link. | Keep the words where they are; show the link after. | Small |
| 25 | Mockup: Show | The typed key appears above the field and pushes everything down by about 80 points. My next tap missed the Site field. | Keep that space free, or put the words below. | Small |
| 26 | Screen 01 | "so that only you can read your account": a weather site has no account of mine to read. | "so that they know who is asking". | Small |
| 27 | Screens 05, 07; mockup: Commute | "Widgets that ask with it", "bus_times asks with Bus times", "Sends the site a wish to be told": each read twice. | "Widgets that use it", "Uses the key Bus times", "Asks the site to tell you". | Small |
| 28 | Mockup: a key with two sites | A site can be added to a key, but I found no way to take one off. The parts of the plan I read don't say how either. | Swipe to remove, or say it in the plan. | Small |
| 29 | Mockup: Website | The button shows "minutes"; tapping the value "line" to have that one did nothing. With two sites the key's name is cut off in the menu. | A dashed box that says so; the name alone in the closed menu. | Small |
| 30 | The mockup page in a window of 390 by 844 | The drawn iPhone starts under the first screenful, so the list of things to try and See the Home Screen are out of sight while you use it. Its buttons come out 40 points high, as the frame is drawn smaller. The iPad is 358 points wide there and can't be read. | See the Home Screen and the next thing to try under the frame too; offer iPad only in a wide window. | Small |

</div>


30 findings: 5 stop a person (2 of them only in the mockup), 18 slow them, 7 are small.

## How the three people did

**(a) No code, a new key from a weather site: did not reach the end with their own site.** The first screen explained a key well, Paste was
easy to find, and the key was saved. Then I didn't know where to go next (16), and the website's address was fixed to the bus site (3).
By adding the bus site to my weather key, which nobody should do, I did see a number in the widget. In the mockup I never met Sent; on
the screens it would have stopped me (2).

**(b) A friend's project that asks for a key: reached the end.** Five taps from Projects to a widget with books in it. I hesitated at
"Add Key" for a sign-in (13) and at the two names (14). With a key already saved, Choose a Saved Key was offered, as it should be. A person
with no account at the site would have been stuck (5).

**(c) A key that stopped working: could not begin in the mockup** (4). I changed a working key instead: that took few taps, and the warning
that the old key is lost came before it was lost, but nothing said whether the new one works (10). On the screens, 13 is clear about what
happened, and Change Key is the first thing one sees.

## What held up

- Run Test without a key says "The site wants a key" and what to do. A name typed as a site is refused with an example.
- "Another site" kept my key from being sent to the wrong place, and said so in words I understood.
- Remove says what stops, and that the key still works at the site.
- **Contrast**, worked out again with a script of my own on all 50 files: every word of the app that I could measure is 4.5 to 1 or more.
  My script marked two things that are not faults of the app: the clock on the dimmed status bar, which is iOS's, and the last line of
  screen 20, where the picture ends in the middle of a line. It left out the dimmed words behind a question.
- **Touch areas**: the drawings' own check, run on a copy of the committed files, passes all 312 at 44 points or more. I didn't measure
  them a second way.
- **iPad** and **dark**: no cut or overlapping text seen on the 25 screens.

## What I did not try

- Safari, VoiceOver, a real iPhone or iPad. Only Chromium, with taps from a script, and the menus chosen with keys, as their lists
  don't show in its pictures.
- The mockup in dark, and its tasks on the iPad size, where I only looked at the first page.
- Screens 26 to 38, and any words changed after the versions named at the top.
- Real people. I played all three, and I know what a key is; somebody who doesn't would find more.

## What was done about each

Maren, 2026-12-25. Two-digit numbers are screens in this folder; "mockup" is mockup.html, written anew. Nobody but me
has tried the new parts yet.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What was done about each, scrolls sideways" data-n="1" style="--tw:480px" markdown="1">

| No. | Done | What, or why not |
|---|---|---|
| 1 | Yes | Each site on the project's page for a key has a menu: Reading only, Reading and sending, Not allowed (05, 41). Both questions name that page. The mockup has the menu too. |
| 2 | Yes | Sent starts at "Not sure" and says what is then tried (03). It can be changed later (42). A key that never worked says that the way it is sent may be the reason, with Change How It's Sent first. The mockup does the same. |
| 3 | Yes | My Project in the mockup takes any https address. Commute's stays fixed, and a dashed box says so. |
| 4 | Yes | "The Sites Refuse Every Key" beside the frame, and a task for it. |
| 5 | Yes | How to Get One, with the site it opens, on the shared project's page (12, 44) and in the mockup. |
| 6 | Yes | Your sentence, under the field (03 and mockup). |
| 7 | In part | In the mockup, Open Keys keeps the Website form, and Back or adding the site returns to it. When the person chose the key, the words are "This address is at ...". "Leave It" stays, as it is in the plan's decisions. |
| 8 | Yes | The widget at the top keeps its last picture (24). |
| 9 | In part | The second line says "Not tried yet" until the first good answer. The group is still called Ready, which is the plan's name. There is no Test on the key's page: a key has a site but no address to ask. |
| 10 | Yes | "Changed today", then "Works", with the time, or "Refused" (46 and mockup). |
| 11 | Yes | Open the Site's Help, with the site in view (13 and mockup). |
| 12 | Yes | Drawn (43), and in the mockup. |
| 13 | Yes | Add Sign-In, and the sheet is called Sign-In (44, 45 and mockup). |
| 14 | Yes | Your two names for the fields (45). The mockup says when the second is empty. |
| 15 | Yes | The sheet names the site that gets the password and the site that is then read (14, 45 and mockup). |
| 16 | Yes | One line under the list, while no project uses a key. In the mockup and in the page's words; no screen shows it. |
| 17 | No | One question for both would change a decision in the plan: the first yes is for reading only. Named in my report, for the plan. |
| 18 | Yes | Don't Allow is kept, and the console leads to the page where it can be changed (47 and mockup). |
| 19 | Yes | Capitals don't matter in the mockup's names. |
| 20 | Yes | The site stands in full, on two lines if it must (20). |
| 21 | Yes | How to Get One in Claude's card, with "Claude suggested it. PyWidget hasn't checked it." (15 and mockup). |
| 22 | Yes | The second line names the site (12). |
| 23 | Yes | A taken name is drawn (39), and so is the page after Don't Allow (47). |
| 24 | In part | The words before Remove stay. The link after it is in the page's words, not drawn. |
| 25 | No | The plan puts the typed words above the field. Space kept free for them would push Site off the first screenful for everyone. |
| 26 | Yes | Your words (01 and mockup). |
| 27 | Yes | Your words (05, 07 and mockup). |
| 28 | In the mockup | Take Off, beside each site after the first. The plan doesn't say how, so it isn't drawn; it is in my report, for the plan. |
| 29 | Yes | The values are rows, and a tap shows that one. The closed menu shows the name alone. |
| 30 | Yes | In a narrow window the iPhone keeps its full size, the iPad choice is hidden, and Home Screen and the next thing to try stand under the frame. |

</div>


25 of the 30 are done, or done in the mockup; 3 in part (7, 9, 24); 2 not (17, 25).

**Later (Wrenna, 26 December).** The plan changed on 7, 17 and 28 after this table was written, and the drawings follow it now. 7: the
button is Don't Send It, on screens 24 and 34 and in the mockup. 17: a project that starts with a post gets one question for both, in
the mockup; no screen shows it. 28: Take Off is in the plan, beside each site while a key has two or more, and it asks first; in the
mockup, not on a screen. So 27 are done, 2 in part (9, 24) and 1 not (25).

**The third person's task can be tried now.** Add a key, let the sites refuse it, open the widget from the Home Screen and put it right:
that walk reached "Works" in the script's run. A script isn't a person, so it still wants somebody who hasn't seen it.
{% endraw %}

</div>
