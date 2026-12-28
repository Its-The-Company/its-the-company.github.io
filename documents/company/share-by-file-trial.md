---
layout: "default"
title: "Sharing by file: the two questions for the makers"
section: "documents"
description: "Wrenna, December 28, 2026, 5:17 AM ET (T-14288, step 9 of ops/plans/share-by-file.md). Private: keep it off the site. Nothing here is built or sent: the sheets are only drawn (pywidget/docs/design/share-by-file.md) and\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/share-by-file-trial.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 68 · Mon Dec 28</span><span><code>ops/plans/share-by-file-trial.md</code></span></div><h1>Sharing by file: the two questions for the makers</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, December 28, 2026, 5:17 AM ET (T-14288, step 9 of `ops/plans/share-by-file.md`). **Private: keep it off the site. Nothing here is built or sent:** the sheets are only drawn (`pywidget/docs/design/share-by-file.md`) and nobody is invited. READ: I read it at the place named. GUESS: my own judgment. MEMORY: what I remember of TestFlight, to be checked on Apple's pages before anybody is invited.

**Answer.** Two weeks after the build goes out, the Investors ask each of about 25 makers whether they sent a widget and whether one came back. **Sending is a yes at 9 of 25, coming back at 3 makers.** Even a yes speaks only for makers like these: a reason to go on, not a proof.

The Investors chose this stop themselves (READ: `log/rulings.md`, December 26, 10:47 AM ET, answer 6). I read it as an exception, for this trial only, to "no outside testers" of November 14, 5:35 PM ET.

## The two questions

Above them: "Two short questions about the Amper trial. You don’t have to answer. Please leave out other people’s names."

**1. Have you sent someone a widget from Amper as a file?**
- Yes
- I tried, and it didn’t work
- No

If you like, tell us in one line what happened.

**2. Has a widget you sent come back to you, changed?**
- Yes
- We tried, and it didn’t work
- No, or I haven’t sent one

If you like, tell us in one line what was changed, or what went wrong.

**When (GUESS).** 14 days after the build goes out: two weekends, time for a friend to install Amper, change the widget and send it back. One reminder on day 17, in the same words, only to those who haven't answered: with 25 people each silence is 4 in 100, and a second reminder would be pressing. We close on day 21.

## What we count as a yes

The limits are my GUESS. The Investors settle them before the first invitation, and nobody moves them afterwards. "25" is everybody who had accepted when the build went out, whether or not they install it or answer.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What we count as a yes, scrolls sideways" style="--tw:798px" markdown="1">

| | Yes | No | Neither |
|---|---|---|---|
| **Sending** (question 1) | 9 or more say "Yes" | 3 or fewer say "Yes", and "Yes", "I tried" and no answer together are 8 or fewer | Everything else |
| **Coming back** (question 2) | 3 or more say "Yes" | Sending was a yes, and nobody says "Yes" or "We tried" | Everything else |

</div>


- **"I tried" is never a yes.** It is a fault to mend, counted by itself.
- **No answer is never a "Yes" or a "No".** It stays in the 25 and is always shown: "9 yes, 2 tried, 10 no, 4 didn't answer" (made-up numbers).
- **A widget sent only to an Investor doesn't count,** and "Yes" to question 2 counts only with "Yes" to question 1. Otherwise we count what people say.

**How unsure 25 people are.** The Wilson 95% interval gives the true shares that fit a count, if the 25 were drawn by chance. They aren't, so the real doubt is larger.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What we count as a yes, scrolls sideways" data-n="2" style="--tw:307px" markdown="1">

| Said yes | Share | Fits a true share of |
|---|---|---|
| 3 of 25 | 12% | 4% to 30% |
| 8 of 25 | 32% | 17% to 52% |
| 9 of 25 | 36% | 20% to 56% |

</div>


So 8 of 25 could be one in six or one in two. At 9 the low end first reaches one in five, which I take as the least worth building for; at 3 the high end is still under one in three. Three makers with a widget back is too few for a share: it only shows more than one lucky pair. Checked with:

```python
from math import sqrt
def wilson(k, n, z=1.96):
    p, d = k / n, 1 + z*z/n
    mid, half = (p + z*z/(2*n)) / d, z * sqrt(p*(1-p)/n + z*z/(4*n*n)) / d
    return round(100*(mid - half), 1), round(100*(mid + half), 1)
print([wilson(k, 25) for k in (3, 8, 9)])  # [(4.2, 30.0), (17.2, 51.6), (20.2, 55.5)]
```

With another number of makers the sending limits move: 8 and 2 for 20 people, 11 and 4 for 30.

## What the answers can't tell us

- **What the public would do.** These makers were picked.
- **What they'd do unasked.** Being invited to try sending makes people send, and some say yes to be kind. Both push the count up.
- **Whether strangers' widgets are wanted.** A file goes to someone you know; the Gallery is for people who don't know each other.

## What happens after each result

Nothing starts by itself: the Investors decide. The advice is ours (GUESS).


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What happens after each result, scrolls sideways" style="--tw:960px" markdown="1">

| Result | What it says | Our advice |
|---|---|---|
| Sending yes, coming back yes | The whole round works for makers like these | Build the Gallery's sharing next |
| Sending yes, coming back no or neither | People send widgets; changing and returning them isn't shown | Build sharing, and leave remixes for later |
| Sending neither, but "Yes" and "I tried" together are 9 or more | Faults may have hidden a yes | Mend them, then decide whether to ask once more |
| Sending neither, for any other reason | 25 people couldn't settle it | Read the open lines and do other work first. Don't ask again just for a better number |
| Sending no | Even these makers rarely sent one | Keep sending as a file, and put the Gallery's sharing off |

</div>


## What we keep

- **The Investors keep** one list, outside the repository: a number for each maker, how to reach them, and the answers. Only they see it.
- **The company gets** the totals, and the open lines without anything that points to a person. Only totals and our summary go into the repository or an Issue, because their history stays.
- **Deleted:** the list, the messages and the open lines, once the Investors have decided, at the latest 30 days after day 21. Makers and friends are then taken out of TestFlight.
- **Not used:** TestFlight shows the Investors some use and crashes by itself (MEMORY). We don't count from it.
- **Adults only,** makers and friends: 18 or older.

## Who does what

**The company** drafts the questions and, later, the invitation, makes the build when told to, and writes the summary. It contacts nobody. **The Investors** choose, invite, send, remind, keep the list, add up and decide.

**The invitation must say:**
- It is a trial for adults, and things may break. Keep a backup.
- A friend needs an iPhone with this trial of Amper, because the app isn't in the App Store.
- The friend can open the widget, read all of it, change it and send it on. A file can't be called back.
- Amper checks words and layers on both iPhones and may refuse a widget. It can't tell what a photo shows or everything that code does, so we never call a widget safe.
- After Make It Mine, a widget's Python runs like the friend's own code.
- Use a made-up name on the widget.
- Two short questions come after two weeks, and nobody has to answer. What we keep, and until when.

**The Investors must decide, before anybody is invited:**
1. **Are 9 and 3 the right limits?** We advise yes.
2. **How does a friend get the trial?** Without it a friend can't open the file, so nothing can come back. We advise one TestFlight link with a limit on how many can join, which makers pass to an adult they know: nobody has to collect friends' addresses (MEMORY). Or the Investors invite each friend by email. Friends aren't among the 25 and aren't asked.
3. **May this build go to people outside the company?** Apple reviews such a build first (READ: `documents/app/name.md`, line 152).
4. **The three questions at the end of `ops/plans/share-by-file.md`** (Apple's letter, a file has no end, plain Export). The first decides whether the trial can happen at all.
{% endraw %}

</div>
