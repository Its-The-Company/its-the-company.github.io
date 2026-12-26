---
layout: "default"
title: "How people rate and review widgets in the Gallery (T-13575)"
section: "documents"
description: "Nothing here is approved, and nothing here is built. Wrenna, December 26, 2026, for an Investor and Jeremy. Sizes in days are GUESSES."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/build-plan/decisions/' | relative_url }}">← Decisions</a><a href="{{ '/documents/amper/gallery-ratings.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Decision</span><span>Day 66 · Sat Dec 26</span><span><code>pywidget/docs/decisions/gallery-ratings.md</code></span></div><h1>How people rate and review widgets in the Gallery (T-13575)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Nothing here is approved, and nothing here is built.** Wrenna, December 26, 2026, for an Investor and Jeremy. Sizes in days are GUESSES.

1. **The idea.** A week after Get, the app asks one thing: "Was Still Air worth its place?" The page then says "9 in 10, worth its place". Stars can come first, as Jeremy asked, and nothing is lost when this replaces them.
2. **False ratings.** Only somebody who got the widget, and had it on their screen, can rate it. Once each, after a week. A rating never moves a widget up, so a false one wins little. A patient, paid crowd could still get through.
3. **Reviews.** 200 letters at most. Software checks the words, an AI reader only points, and one of you two decides before anything shows. About 10 minutes a day at 1,000 reviews a month (GUESS). If nobody has time, nothing new shows.
4. **Apple's age rating.** Expect 13+ for the whole app instead of 4+, and 16+ in Australia. The Gallery alone may already cause that. A rating or a count of downloads makes it close to sure (our reading; only Apple decides).
5. **We suggest:** try ratings on our own phones now (6 days), open ratings and the downloads count together with the Gallery, and add reviews later. **To agree with all of it, answer "1 to 3: yes"** ([the questions](#questions-for-the-investors)).

## The idea we recommend

**Worth Its Place.** Room on a phone's screen is scarce, and a widget takes some every day. So the honest question isn't "how many stars?" but "was it worth the room?" It suits a widget app, because here the thing you rate lives on your screen.



- **The question** comes once, a week or more after Get, as a quiet line when you open PyWidget. It's never a notification and never covers anything. You can also find it on the widget's page.
- **Three answers:** "Yes, it's staying", "Yes, it did its job", "No". The middle one is there for a trip countdown: it was worth it, and now it's over.
- **Then one word, if you like:** Quick to read, Good looking, Useful, Calm, Fun. When ten people have picked words, the page can say "Most say: quick to read." We translate five words once, so they work in every language.
- **On the page:** ten small places, nine filled, and "9 in 10". A tap opens the exact numbers: "1,132 of 1,204. 940 kept it, 192 say it did its job, 72 say no." (All made up.)

### The other ways, judged


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The other ways, judged, scrolls sideways" style="--tw:960px" markdown="1">

| Way | For it | Against it |
|---|---|---|
| **Stars** | Everybody knows them, and Jeremy asked for them "for now" | People mean different things by three stars (GUESS). With Get beside them the page comes closer to the App Store's, and Apple bars an app that is "confusingly similar" (Guideline 5.2.5, [E1][E1]) |
| **Thumbs, or a like** | One tap | It says little, and it's the "like" that Apple's age rating names |
| **One word: what it's good for** | Kind and useful, works in every language | It can't say that a widget is bad. Best as the second tap |
| **How many keep it, measured silently** | Nobody has to do anything, and it's hard to flatter | It means watching people's screens and telling us. We'd need consent, and it feels wrong. It also punishes a trip countdown ([D1][D1-data]) |
| **Hold to compare:** two widgets in the same weather, "Which would you keep?" | Fun, and close to Same Moment | It makes a ranking, which we don't want, and few people have had both |
| **Worth Its Place** (chosen) | It's about widgets, two taps, no typing. The answer comes from use, not from a first look | It has to be learned. It's slow, by a week. People who drop a widget and never open PyWidget again don't say No, so the number may flatter (GUESS) |

</div>


Two things from the findings speak for it. In our model, ordering by the share who keep a widget came nearer to its true quality than counting how many keep it: 0.65 against 0.54, where 1 is perfect. The model took keeping as quality, so it's a hint, not proof ([D1][D1-data]). And Chrome's store uses "downloads vs. uninstalls over time" beside ratings ([December 15, 2026](https://developer.chrome.com/docs/webstore/discovery)).

### Stars first, and nothing lost

1. **From the first day the sheet asks both:** the stars, and "Was it worth its place?" Each answer keeps both, with the word, the widget's version and the date.
2. **The page shows one of them.** Stars at first, if you want them.
3. **When you say so, the places take over.** They're full on the first day, because the answers are already there.
4. **The old stars stay** behind a tap: "Stars until March 3: 4.8 from 312." We never turn four stars into a yes. Nobody said that.

**My advice: choose between the two on our own phones, before the Gallery opens.** Then the public never sees a switch.

### A new widget with three ratings

It says **New** and "3 answers so far". No number, no gray stars, no zero, and no downloads count below ten. The number comes at **ten** answers. So a new widget looks new, not bad. After 60 days with fewer than ten, "New" becomes "Few answers yet". Why ten: there are ten places to fill, and a few friends count for less. The drawn page (T-13698) says five today. That would change.

### Does the number move a widget up? No

**Recommendation: keep the rule that nothing is ranked by popularity.** Your answer today was our picks on the front, and it stands.

- **It keeps cheating cheap to ignore.** If a number buys a place, people buy the number. In our model with 20 visitors a day, cheats got 45% of all looks when the share who keep it set the order ([D1][D1]).
- **It keeps us farther from the under-16 laws** in the UK and Australia ([E3][E3]).
- **New widgets get a fair chance.**

Against it, openly: in the same model that order showed people better widgets (0.67 against 0.42 for our picks and turns). So look again at about 200 Gallery visitors a day. Until then the number informs you on the page, and does nothing else. The Gallery says so.

## Who may rate or review


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Who may rate or review, scrolls sideways" style="--tw:748px" markdown="1">

| | Rate, by taps | Write a review |
|---|---|---|
| Who | Somebody who got it and had it on their screen, even if they took it off after a day. Your phone checks that. The Lock Screen counts too | Somebody who has rated it |
| From when | A week after Get | The same moment |
| Age | 13 | **18, like publishing:** a review is words in public |
| Sign-in | iCloud, which the phone already has. No account with us | The same sign-in and made-up name as for publishing |
| How often | Once for each widget and iCloud account | One for each widget |
| Change it | Any time. The new one replaces the old one | Any time. It's looked at again before it shows |
| Take it back | One tap on the widget's page. Gone from the number within a day | The same. Gone from the page at the next refresh |

</div>


- **Nobody rates their own widget.** Neither do you two, the company's workers or your families. The Gallery's rules say so.
- **A new version** doesn't wipe the number. A tap shows "Since version 3: 22 of 23."
- **Without iCloud,** your answer stays on your phone as your own note, and isn't counted.

## False ratings

It happens elsewhere. Google says it blocked 160 million spam ratings and reviews ([February 19, 2026](https://blog.google/security/keeping-google-play-android-app-ecosystem-safe-2025/)). A maker on itch.io reported one-star ratings from accounts minutes old ([August 2024](https://itch.io/t/4016515/fake-ratings-attacks)).

**What a few can do** (sums, made-up widgets):


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: False ratings, scrolls sideways" style="--tw:592px" markdown="1">

| Who | Before | After |
|---|---|---|
| 5 friends say yes to a small, middling widget | 5 of 10 = 50% | 10 of 15 = 67% |
| The same 5, on a bigger one | 200 of 400 = 50% | 205 of 405 = 51% |
| 5 rivals say no to a good one | 36 of 40 = 90% | 36 of 45 = 80% |
| 100 paid people say no to it | 36 of 40 = 90% | 36 of 140 = 26% |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 4: False ratings, scrolls sideways" style="--tw:860px" markdown="1">

| Who | What we'd do | What that doesn't stop |
|---|---|---|
| **A few false accounts** | Each one needs an iCloud account, a Get, the widget on a screen, and a week's wait. Makers can't rate their own | A maker with five iCloud accounts and a week. A changed copy of the app could also claim all of it |
| **The maker's friends** | No number before ten answers. Friends who really use it may rate it: they're people too | Kindness. The number of a small widget is always a little too good |
| **A paid crowd, for or against** | Answers can't be more than downloads. If a day brings more answers than the week before it, and at least ten, they wait and the page says "We're looking at new answers" (GUESS for the limit). PyWidget counts them or drops them. A maker who paid is out | A slow crowd with real accounts. We'd learn of it by a report, or never |
| **Us** | Our own widgets carry our name. No gifts for ratings, no made-up numbers | |

</div>


**What helps most is that there's little to win:** no place on the front, no money, no prize. And we'll never say "real ratings only". We'll say what we do: "Only people who had it on their screen are asked."

## Reviews



- **Length:** 200 letters. No pictures, no links, no names to call out.
- **Refused on the phone, before Send:** web and mail addresses, phone numbers, and the Gallery's own list of refused words. It's the same check that a widget's words go through ([the plan][plan], 3.3). The phone marks the word, so it can be fixed.
- **Marked for a closer look:** insults, a person's name, other subjects the Gallery doesn't allow, the same text many times.
- **Who decides:** one of you two. Software and the AI reader only point. The AI reads a review only if its writer said yes on the sheet; Apple asks for that (5.1.2(i), [E1][E1]). Otherwise you read it without help. It needs the paid key you haven't approved yet, and works without it.
- **What we tell people:** "PyWidget decides what shows in the Gallery, by these rules." We never promise that a person looks at each one.
- **The rules are about harm, never about praise.** "It drained my battery" shows. "The maker is an idiot" doesn't.
- **A hurtful one:** report it, hide it, or hide everything by that writer. One report of a threat or private details hides it for everybody until you decide; for anything else it takes three (GUESS). A maker can't delete reviews, or only praise would be left. A maker can close reviews for a widget, and the page says who closed them.
- **An older version:** each review names its version. After an update the older ones stand below, under "Written before version 3."
- **Languages:** English first, because one of you has to read it. The app says so before anybody types. Taps work in every language.
- **Which come first:** the newest, one order for everybody. No "most helpful": that would be a like.

**The maker's answer.** Recommendation: no free words. An answer invites an answer, and then we run a chat. In its place the maker has one fixed line to tap: **"The maker says this is mended in version 3."** It says the thing a reader needs, and nobody has to check it for insults.

### How much work it is

GUESS, for every 100 reviews: 90 clean ones at 10 seconds (15 minutes), 10 marked ones at a minute (10), 2 reports at 2 minutes (4), and one second look for every 200 reviews at 5 minutes (2.5). Together **31.5 minutes for 100 reviews**.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: How much work it is, scrolls sideways" style="--tw:817px" markdown="1">

| Reviews a month | A month | A day, for the two of you together | If clean ones showed without a look |
|---|---|---|---|
| 100 | 32 minutes | 1 minute | under 1 minute |
| 1,000 | 5 hours 15 minutes | 10 to 11 minutes | 5 to 6 minutes |
| 10,000 | 52 hours 30 minutes | 1 hour 45 minutes | 55 minutes |

</div>


This comes on top of approving widgets, for which the study suggested 30 minutes a day ([A4][A4]). So 1,000 a month is possible and 10,000 isn't. **At 1,000 a month we'd ask you again:** let clean ones show by the rules alone, or take in fewer.

**When nobody has time,** nothing opens by itself. New reviews wait, and aren't shown. Their writers read "Waiting". What's reported and hidden stays hidden. After 14 days without a decision the app stops taking new ones: "Reviews are paused for a while." After 30 days a waiting review goes back to its writer. Ratings go on, since they hold no words.

## What we'd keep about people


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: What we&#x27;d keep about people, scrolls sideways" style="--tw:909px" markdown="1">

| What | Why | How long |
|---|---|---|
| A rating: the answer, stars if any, the word, the version, "was on the screen: yes" | The number | Until it's taken back or the widget is gone; 24 months at most (GUESS) |
| iCloud's number for that account. Only our own computer can read it | One rating each, and taking it back | As long as the rating |
| A review and its made-up name | It's on the page | Until it's taken back or the widget is gone. Not shown: 30 days |
| A report: which review, the reason | To decide | 90 days after the decision, as for widgets |
| Why a review was refused or taken out | To explain it, and to stop repeats | As the Gallery's other decisions |
| Downloads: one number for each widget | The count | While the widget is up. The mark a Get leaves goes within a day, once it's added |

</div>


**Not kept:** what else is on your screen, who got a widget, who was asked and didn't answer, your age, your real name. A maker sees what everybody sees, and never who.

**To delete it:** take back one answer on the widget's page, or everything with "Delete my Gallery data" in Settings. That works on any phone with the same iCloud account. Without an iCloud account nothing ever reached us: delete the app, and it's gone. For anything else there's the support address, which must exist first.

**Ages.** Under 13: none of this. They see our own widgets, no ratings and no reviews, and nothing is sent. 13 to 17: they see both and rate by taps, but don't write. When an iPhone gives no age, it's treated as under 13, as the Gallery's plan suggests. In Texas, and soon in Utah and Louisiana, a minor also needs a parent's yes ([E2][E2]). **A lawyer** must say whether a tap counts as agreeing to our terms.

## Apple

**What it asks for** (Guideline 1.2, text of October 16, 2026, in [E1's data][E1-data]), and our answer:


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Apple, scrolls sideways" style="--tw:640px" markdown="1">

| Apple's words | Ours |
|---|---|
| "A method for filtering objectionable material from being posted to the app" | The words check, then a decision before anything shows |
| "A mechanism to report offensive content and timely responses to concerns" | Report on every review; hidden first, decided within 24 hours if you can hold to that |
| "The ability to block abusive users from the service" | Hide a writer on your phone; PyWidget can shut one out for everybody |
| "Published contact information" | The support address. It doesn't exist yet, and nothing opens without it |

</div>


**The age rating** (Apple's page, copy of October 26, 2026, same file).

- Content made by users alone still allows 4+.
- "Social Media" doesn't. Apple describes it as "a social feed or similar discovery method that visibly spreads content to many users", with "features such as views, likes, comments, and shares".
- Answering yes to that means **13+; 16+ in Australia and Vietnam, 15+ in Korea, A16 in Brazil.** It holds for the whole app, also for somebody who only writes Python in it. Closing the feature under 13 doesn't lower it.
- Our own draft for the Gallery already says yes, even without ratings ([the draft](submission-answers.html), 1d). So ratings, a downloads count and reviews probably cost nothing more. But they take away the chance to argue for 4+.
- Reviews may also mean yes to "Messaging and Chat", whose examples include "public posting". That doesn't go above 13+. A tap doesn't, in our reading.

**App Review.** Ratings and reviews go in as part of an update that shows them openly, with a test account and our rules in the notes. In some US states a new age rating is a "significant change", and a parent is asked again ([E1's data][E1-data]).

**Questions only Apple can answer:** Does a rating by taps make the Gallery "Social Media"? Does a downloads count? They belong in the letter you're keeping for later.

## Laws on ratings and reviews

This is a map, not legal advice.

- **United States.** The FTC's rule on reviews (16 CFR 465) bars buying or selling fake signs of popularity for business, and posing as independent when you review your own product ([465.8](https://www.law.cornell.edu/cfr/text/16/465.8), [465.6](https://www.law.cornell.edu/cfr/text/16/465.6), no date; read December 25 for [E2][E2-data]). So: no bought numbers, and nobody of ours rates.
- **European Union.** Whoever removes something must give the writer a reason ([the Commission](https://digital-strategy.ec.europa.eu/en/policies/dsa-brings-transparency), December 7, 2026). The plan does.
- **UK and Australia.** Showing makers how many liked or kept their work is one of the features that can bring in the rules for under-16s ([UK draft](https://www.legislation.gov.uk/ukdsi/2027/9780348289893/body), December 8, 2026; [Australia](https://www.legislation.gov.au/F2025L00889/latest/text), March 26, 2026). Ratings, counts and reviews all lean that way. **So open in the United States first, and keep all three out of the UK and Australia until a lawyer has answered.**

**Questions for the lawyer:** What do the EU and the UK ask about fake reviews, above all if we say "only people who had it"? Our findings hold nothing on that. May a maker close reviews, and may we refuse an unkind but true one? Do the under-16 rules catch a rating without an order by popularity?

## What must exist first, in order


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: What must exist first, in order, scrolls sideways" data-n="1 3" style="--tw:753px" markdown="1">

| # | Step | Days (GUESS) | Done when |
|---|---|---|---|
| | **On our own phones, with our own widgets. Nothing leaves the phone** | **6** | |
| 1 | The phone knows when you got a widget, and whether it has been on your screen | 2 | Still right after a restart, on a new phone and in a remix |
| 2 | The question, stars and places on one sheet; change it, take it back | 2 | Also with VoiceOver and the largest letters |
| 3 | The numbers card: New, a number, "we're looking" | 2 | Each state looks right with made-up numbers in a test build |
| | **For the Gallery's opening** | **9** | |
| 4 | A place for the answers, and deleting them | 3 | Gone everywhere within a day |
| 5 | The downloads count, with nothing about people | 2 | The mark is gone once it's added |
| 6 | Adding up on our own computer: once each, a sudden rush waits | 3 | The false crowds from the table above are played through |
| 7 | Ages, privacy words, Apple's age form | 1 | The lawyer's answers are in |
| | **After the opening** | **10** | |
| 8 | Writing a review, and the check on the phone | 2 | |
| 9 | The screen where you decide | 3 | 20 clean ones in under 4 minutes |
| 10 | Report, hide, shut out | 2 | |
| 11 | Reviews on the page, older versions, "mended" | 2 | |
| 12 | The rules for reviews, in plain words | 1 | |

</div>


Steps 4 to 12 also wait for the Gallery itself: Apple's written answer, the support address, and the screen where you approve widgets.

**The smallest useful first step is 1 and 2: 4 days.** With our own widgets only, a week after you add one, PyWidget asks if it was worth its place. The widget's page then says "You said: it's staying", and you can list the ones you kept and the ones you dropped. That's useful alone, and it shows us whether the question feels right. It shows no public number, because there is none.

## Build now, later, or never


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: Build now, later, or never, scrolls sideways" style="--tw:903px" markdown="1">

| Part | Now, on our phones | After opening, or with it | Never |
|---|---|---|---|
| **A. Stars, beside Worth Its Place** | **Suggested** | With the opening: the one you prefer | |
| **B. Downloads count** | | **Suggested,** with the opening | |
| **C. Reviews** | | **Suggested,** once approving widgets runs calmly | |
| **D. The maker's answer in free words** | | "Mended in version 3", with C | **Suggested** |
| **E. Rank by any of these** | | Look again at 200 visitors a day | **Suggested until then** |

</div>


**What it costs to wait: little.** Stage, sizes, samples, the description, remixes, facts and Get look the same without any of this. The numbers card shows only the remixes, or stays away. The page ends after the facts. Nothing has to be moved later: both have their place in the drawings. One thing is lost by waiting: ratings can't be collected backwards. So A and B should be ready on the first day, and C needn't be.

## What this would change in other pages

[The Gallery's plan][plan] 4.4 (no likes, no comments) and 8.1 (what's kept; "A Get is not recorded anywhere"), [the Gallery's search](gallery-search.html) (unchanged: no counts in the order), [Apple's forms](submission-answers.html) 1d, the privacy policy, and the drawn page (five becomes ten; the maker's answer).

## What I couldn't check

- Nobody outside the company was asked. "A week", "ten", 200 letters and every speed are GUESSES. Step 2 is there to try them.
- How well a phone can tell that a widget was on the screen. Step 1 finds out. Until then you'd confirm it with a tap.
- I opened no web page for this. Everything about other products and laws comes from the Gallery study's findings, read on December 25 and 26.

The two drawings are written by hand in SVG. The finished screens are Maren's (T-13698).

[E1]: ../research/gallery-study/findings/E1-apple.md
[E1-data]: ../research/gallery-study/findings/E1-data.md
[E2]: ../research/gallery-study/findings/E2-us-law.md
[E2-data]: ../research/gallery-study/findings/E2-data.md
[E3]: ../research/gallery-study/findings/E3-world-law.md
[D1]: ../research/gallery-study/findings/D1-rising.md
[D1-data]: ../research/gallery-study/findings/D1-rising-data.md
[A4]: ../research/gallery-study/findings/A4-approval.md
[plan]: ../design/community-gallery.md
{% endraw %}

</div>
