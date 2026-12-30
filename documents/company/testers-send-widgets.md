---
layout: "default"
title: "Sending widgets, changing premades, and going back"
section: "documents"
description: "T-14814. Drawn by Maren, December 30, 2026, for Evan&#x27;s decision (#688, 1:14 AM ET) and Jeremy&#x27;s question about history (#688, 2:30 AM ET). Nothing new here is built. A &quot;premade&quot; is one of our own ready-made Gallery\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/testers-send-widgets.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 70 · Wed Dec 30</span><span><code>ops/plans/testers-send-widgets.md</code></span></div><h1>Sending widgets, changing premades, and going back</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-14814. Drawn by Maren, December 30, 2026, for Evan's decision (#688, 1:14 AM ET) and Jeremy's question about history (#688, 2:30 AM ET). Nothing new here is built. A "premade" is one of our own ready-made Gallery widgets. An "admin" is one of the two Investors.

**In short**

- One way in, one list to decide from. A new widget, a new version of it and a change to a premade all go through **Share to the Gallery** and all land in **To Review**.
- The version people have stays in the Gallery until the new one has its yes. Nobody's own copy ever changes by itself.
- An admin's own change to a premade needs no second yes. The other admin sees it and can stop it.
- Every project has a History, and the Gallery keeps every approved version. Going back is one button and one question.
- Before accounts exist, testers send the project as a file. That part can be in the next test build.

## 1. What we already have


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What we already have, scrolls sideways" style="--tw:960px" markdown="1">

| Part | State | Where |
|---|---|---|
| Packing a widget for the Gallery, and refusing what may not travel | Built, no screen yet | `pywidget/python/pywidget_builder/community.py` |
| "What changed" between two versions, in plain sentences | Built (T-14766), no screen yet | the same file, `compare`; `documents/app/community-gallery.md` |
| Checks for refused words and for files | Built, no screen yet | `pywidget/python/pywidget_builder/wordcheck.py`, `filecheck.py` |
| The phone's side of the Gallery's store, with 5 sends a day and 10 waiting | Built against a stand-in, not in the released app | `pywidget/ios/App/Community/GalleryStore.swift` |
| Sending a project as a file | In the app today, as Export Project… | `pywidget/ios/App/Projects/ProjectTransfer.swift` |
| A better page for that, Send as a File | Drawn, being built (T-14329) | `pywidget/docs/design/share-by-file/01-send.png` |
| History of a project, with Go Back | In the app today | `documents/app/project-history.md` |
| Sending a new version | Drawn | [`pywidget/docs/design/community-gallery.md`](../amper/community-gallery.html), section 18 |
| Accounts, and an admin editing a premade | Drawn | `pywidget/docs/design/accounts.md` |
| The review desk (T-8866) | Planned. **It is the same screen as the admin's list, so it is drawn once: picture 4** | `ops/plans/gallery-study-build.md` |

</div>


These pictures replace pictures 6 and 7 of `accounts.md`, and the older review pages of the Gallery study. The rest is reused as it is.

## 2. The drawings

Each has a dark twin with `-dark` in its name. Names and pictures in them are made up.

**1. A person sends a widget.** Making an account comes up the first time only. The page says what is sent and what stays.


**2. A person edits their widget and sends it again.** Now and Yours, side by side. Version 1 stays until version 2 has its yes.


**3. A person suggests a change to a premade.** No button on the premade. They change their own copy and share it as usual; one choice makes it "A change to Quote of the day". If the answer is yes, their public name goes on its page, because the license they agree to (CC BY 4.0) asks for credit.


**4. What an admin sees.** One list, before and after, everything that changed, then Approve or Decline with a reason. One yes is enough, and the first answer counts. For a premade the reasons also have "Not for this premade". No AI reads or decides.


**5. An admin changes a premade.** Their Send is the yes. The same tests run before it goes into a build, and a change that has Python in it is read by one of our engineers first.


**6. An admin takes a widget down.** Always with a reason, which its author reads. People who have it keep it. The version is deleted from our side; only its number, the date and the reason stay. An older version can't come back after that without a new yes.


**7. What the author hears.** In one place, with the reason and the next step. No notification and no email.


**8. Every project has a history.** For everybody, and with the changed lines for people who write code.


**9. The Gallery keeps every approved version.** A maker puts their own back, an admin a premade's.


## 3. What leaves the phone, the limits, and older copies

**Through the Gallery, once it opens**

- **Sent with every widget:** the design at every size; its card, and the example values the maker picked for its page; the names of the built-in data it uses; the title, the sentence, the category and the colors; the public name; the version of Amper; and which questions Amper asked before Send, with the answers. The page in picture 1 shows this in short.
- **Sent with a new version as well:** which widget it replaces, and the line about what's new. **With a change to a premade:** which premade, and the line that says why.
- **Added by iCloud:** a number for the account, without a name or an email.
- **After a yes to a premade change,** the design and the public name go to Amper's AI team, which runs on Claude by Anthropic, to be built into the app. The person agrees to that before they send. An admin's own change goes the same way at once.
- **Never sent:** saved keys, answers typed in Setup, the person's own data, other projects, the project's History, email, or anything from the Apple Account.
- We can't know what somebody types into a title or draws into a design. The words are checked on the phone, and a person reads every item before anybody else sees it.
- Only widgets made of layers with built-in data can go this way. One with its own Python can't yet.

**As a file, today.** The file holds the whole project: its Python, designs, pictures and icons. Saved keys aren't in it. Amper takes the hidden details out of pictures, such as where a photo was taken, and asks first when something in a file looks like a key. **It may still hold words and settings the person typed in**; we haven't proven otherwise. Send as a File (T-14329) will send blank settings unless the person chooses an exact copy. Until then we should tell testers to look first. Nothing goes to us by itself: the tester chooses who gets the file. **Once an Investor hands it to us, the AI team, which runs on Claude by Anthropic, reads the whole file**, so testers should be told that too before they send one.

**Limits.** 5 sends a day and 10 waiting, counting new widgets, new versions, suggestions and put-backs together. One waiting version per widget. One waiting suggestion per premade. 2 MB per widget.

**People who have the old version of a premade.** Their copy and their edits stay exactly as they are. A quiet line says there is a newer one; Get brings it as a second project. If the premade changed while somebody was working on a suggestion, Amper says so and offers Start Again or Send Anyway.

**Does a changed premade need a new app build? Yes, in 1.0.** Our premades are part of the app, so a yes means "in the next build". Other people's widgets are different: once sharing opens, a yes shows them without a build. Taking one down needs no build either.

**Which premades.** 89 of the 92 in the Gallery come with a design the Builder can open. Habit tracker, Steps and Storage don't yet, so they can't be changed this way.

## 4. History, and the branch question

**On the phone.** Today Amper keeps the latest 100 versions of a project, up to 50 MB, and Go Back can itself be undone. New: a small picture per version, Then and Now, **Name This Version**, and **Start a Copy from It**. Named versions are never dropped by Amper. They have 50 MB of their own per project; when that is full, Amper asks which name to take off.

**Branches: we recommend none for 1.0.**

1. A copy does the main job of a branch: try something else, keep both, each with its own history. On a phone both can even be on the Home Screen.
2. What a copy can't do is bring one change back by itself. A mistake mended in one has to be mended in the other by hand, and the copy isn't tied to the first one's Home Screen widget or Gallery page.
3. So we add one row, **Use It in "Tonight's Moon"**, which puts the copy in the first one's place as a new version. Mixing two sets of changes stays by hand. Real branches would solve that, but also bring "which one am I in?" to everybody, for a case few people will meet.

**In the Gallery.** Every approved version is kept with its date, its changes, who made it and, for admins, who said yes. A maker's put-back needs no new review, because that exact version already had its yes; the checks run again, and it waits while a report is open. **A takedown changes that:** no version from before it comes back without a new yes in To Review. A premade's put-back goes out with the next build, after the same tests.

**What that changes in our plan** (`community-gallery.md`, 18.10 and 18.12). Today's plan deletes a replaced version: the public copy a day later, the maker's sent copy after 30 days. New: the public copy still goes a day later, and **the sent copy stays**, readable only by its maker and the admins. Today's plan also says nothing goes back by itself, "because a signature is for one exact copy at one time". Putting a version back without a new review changes that rule, so an engineer has to confirm it is safe before step 17.

- **Storage: small.** Half of our own 71 premade designs are under 35 KB and the largest is 248 KB, so ten older versions of an ordinary widget come to about a third of a megabyte. At the most, 2 MB each. We haven't checked Apple's allowance for the app.
- **Privacy: a real cost.** We keep people's older designs for longer. So the page says it, and a maker can delete any single older version.
- **Take It Out of the Gallery now deletes everything:** the widget is gone from the Gallery usually within a day, and all its versions, older ones too, within 30 days. "Delete my Gallery data" does the same for all their widgets. Copies other people already have stay theirs, and so does a change already built into a premade; we take the name off if asked.
- **A version taken down for breaking the rules is deleted** and can't be put back, by anybody.

## 5. Build steps

Hours are an agent's working time with a second worker's review. **All are a GUESS**, from similar steps this week; waiting for a test machine isn't counted.

**A. Can be in the next test build. No accounts needed.** Whatever is finished by then goes in.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 5. Build steps, scrolls sideways" data-n="2" style="--tw:699px" markdown="1">

| Step | Hours | Waits for |
|---|---|---|
| 1. Finish Send as a File, blank settings first (T-14329) | 4 | 2 |
| 2. Check the file on the phone, out and in (T-14328) | 4 | nothing, for widgets made of layers. For ones with Python, Ines's word on one security rule (ADR-006, section 4); we found none written down |
| 3. Lay a changed premade from a file over ours, and test it (T-14633) | 3 | nothing |
| 4. Make the design file the original of each premade (step 8 of `accounts.md`) | 4 | nothing |
| 5. Pack a premade the same way, so "what changed" works for it too | 2 | nothing |
| 6. History: name a version, with its own 50 MB | 3 | nothing |
| 7. History: start a copy from a version, and Use It in the first one | 4 | nothing |
| 8. History: small pictures, Then and Now | 4 | nothing |
| **Together** | **28** | |

</div>


With steps 1 to 5 a tester changes a premade, sends the file to an Investor, and the Investor hands it to us as with Crayon. We lay it over the premade and it goes into the build after. The file still has to be passed on by hand; step 11 ends that for the Investors. For everybody it ends when steps 16, 19 and 21 are done and Apple has answered.

**B. Once accounts exist.** The accounts themselves are a plan of their own (`accounts.md`) and aren't counted. This part doesn't wait for Apple's answer.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 5. Build steps, scrolls sideways" data-n="2" style="--tw:699px" markdown="1">

| Step | Hours | Waits for |
|---|---|---|
| 9. Set up and prove the admin role | 3 | accounts; about 10 minutes of an Investor on Apple's developer site |
| 10. Edit on a premade, for admins, and Send Changes | 6 | 4, 5, 9 |
| 11. The Mac mini fetches the change, tests it, and shows where it stands; Decided and Stop | 5 | 3, 10; an Investor's yes to the new tool on the Mac mini |
| 12. A premade's history, and putting a version back | 3 | 11 |
| **Together** | **17** | |

</div>


**C. The community Gallery.** Steps 13 to 17 can be built now against the stand-in, and 18 once two other tasks are in. Steps 19 to 22 wait, by the Investors' own rule, until the letter to Apple has gone, and nobody can share until Apple has answered.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 5. Build steps, scrolls sideways" data-n="2" style="--tw:627px" markdown="1">

| Step | Hours | Waits for |
|---|---|---|
| 13. Keep every version in the store, older ones too (T-14767, now larger) | 4 | nothing |
| 14. Share to the Gallery, and My Gallery Items (T-8862) | 8 | nothing |
| 15. Send a new version, and take it back (T-14768, T-14769) | 6 | 13, 14 |
| 16. "A change to Quote of the day" | 3 | 5, 14 |
| 17. In the Gallery side of History: put back, delete one | 4 | 6, 13, 15 |
| 18. The lines for people who have it: newer version, taken down (T-14770) | 3 | 13; T-8863 and T-8864 |
| 19. To Review, Approve and Decline (T-8866) | 8 | 9, 11, 13, 16; the letter |
| 20. Take It Down, and reports (with T-8864) | 4 | 19 |
| 21. Connect the store to iCloud (T-12175) | 5 | accounts; the letter |
| 22. Prove all of it between two accounts (T-8871) | 4 | 15 to 21; T-8863, T-8864, T-8865 |
| **Together** | **49** | |

</div>


**All of it: 94 hours (GUESS; between 70 and 140).** 18 of them are the history parts: steps 6, 7, 8, 12 and 17.

**Not counted,** because they have tasks of their own: the accounts; other people's widgets in the Gallery's search (T-8863); Report, Block and the maker's page (T-8864), apart from what step 20 needs; and the age check (T-8865). Sharing can't open without them.

Not in here: a way to stop a harmful widget that is already on people's phones. Taking it down doesn't do that. It needs its own task.

## What we couldn't check

- Nobody has seen these on a phone; they are drawings.
- Whether today's exported file leaves out everything a person typed.
- iCloud's side: who can read a kept version, and how much room Apple gives. The plan says only the maker and the admins; step 21 has to prove it.
- What Apple will answer about sharing.
{% endraw %}

</div>
