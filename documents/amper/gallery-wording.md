---
layout: "default"
title: "The Gallery&#x27;s words for makers and reporters (DRAFT, for the Investors to approve once)"
section: "documents"
description: "T-8868, Ines with Wrenna, Sun 2026-12-13. DRAFT. Not approved. Nothing here is in the app. The site lists this file under Documents, &quot;App Store drafts&quot;, as a draft (tools/site/documents.py); that is not publication to\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/app-store-drafts/' | relative_url }}">← App Store Drafts</a><a href="{{ '/documents/amper/gallery-wording.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Draft</span><span>Day 53 · Sun Dec 13</span><span><code>pywidget/docs/release/gallery-wording.md</code></span></div><h1>The Gallery's words for makers and reporters (DRAFT, for the Investors to approve once)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-8868, Ines with Wrenna, Sun 2026-12-13. **DRAFT. Not approved. Nothing here is in the app.** The site lists this file under Documents, "App Store drafts", as a draft (`tools/site/documents.py`); that is not publication to PyWidget's users. These are the states
and notices people see when they share to the Gallery, report an item or are blocked from sharing. The community
<span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> ships in its own update after 1.0, once Apple answers the letter in writing (#524, an Investor 8:54 PM ET 12-13,
question 13 A). Build steps D, E and F (T-8862 to T-8864) put these words in `Localizable.xcstrings`. Until the
Investors approve them, those steps use them as written here and mark them DRAFT in their own docs.

**Why the Investors approve these.** Commandment 10 (`python3 rules/lookup.py 10`): "Automatic transactional
messages that a user's own action triggers ... The Investors approve their wording once." Most of these follow the
person's own action (a share, a report). "Removed" and "You can't share to the Gallery" follow the company's action
and are shown the same way: a state in the app, never a message sent to anyone. The card #524 lists "the app's
status messages to makers" among the Investors' own steps before the shelf opens. Every line follows the approved
voice (`creative/approved.md` section 8: plain words, sentence case, what happened and then what to do, "PyWidget",
no exclamation marks), so no creative approval is asked beyond this one read.

**How to approve.** Reply "approve" to the card that carries this file, or name the lines to change. Placeholders in
angle brackets (`<title>`, `<maker>`, `<reason>`) are filled by the app. Every reason in section 3 is shown word for
word.

Source: [`pywidget/docs/design/community-gallery.md`](community-gallery.html) sections 3.1, 4.2, 9, 10.3, 11 and frames 01 to 04. Where a line
here differs from the design's draft words, the row says why.

## 1. Sharing (frame 01)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. Sharing (frame 01), scrolls sideways" style="--tw:881px" markdown="1">

| Where | Words | Note |
|---|---|---|
| Maker name field, hint | Make up a name. Don't use your real name. | #524 question 17: made-up names only |
| Maker name refused by the check | This looks like a real name or contact details. Make up a name. | The words check (step B) |
| Licence line, above the ticks | Shared under CC BY 4.0: anyone may use and change it, with credit to you. This can't be undone for copies people already got. | #524 question 15; CC BY 4.0 is irrevocable (its legal code, "Our licenses are irrevocable") |
| Tick 1 | I made this, or I have the right to share it. | |
| Tick 2 | I agree to the Gallery rules. | Links to the Gallery rules |
| Tick 3 | PyWidget's reviewers are AI agents that run on Claude, Anthropic's AI model. I agree that they read this item and my maker name, and that Anthropic receives them. | **Changed from the design's** "AI agents from Anthropic": the agents are the company's own, running on Anthropic's model. Guideline 5.1.2(i) asks for "explicit permission" before sharing with "third-party AI" |
| Button | Send for review | |
| After sending | Sent for review. You'll see the answer in My Gallery items, usually within 2 days. | The 48-hour target (Handbook section 10) |
| Sharing needs iCloud | Sign in to iCloud in Settings to share to the Gallery. | Browsing works signed out (design 10.3) |
| Daily limit | You can send 5 items a day. Try again tomorrow. | Design 10.3 |
| Report limit | You can send 20 reports a day. Try again tomorrow. | Design 10.3 |
| Waiting limit | You have 10 items waiting for review. Send more when some are read. | Design 10.3 |

</div>


## 2. States in My Gallery items (frame 02)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. States in My Gallery items (frame 02), scrolls sideways" style="--tw:902px" markdown="1">

| State | Words | When |
|---|---|---|
| In review | In review | Sent, not yet read |
| Listed | Listed. Anyone with PyWidget can find it in the Gallery. | A worker listed it |
| Not listed | Not listed: `<reason>`. Change it and send it again, or ask for a review. | A worker didn't list it |
| Removed | Removed: `<reason>`. Copies people already got stay with them. | The company removed a listed item |
| Withdrawn | Withdrawn. It leaves the Gallery within 12 hours. | The maker withdrew it |
| Withdraw, confirm | Withdraw `<title>`? It leaves the Gallery within 12 hours. Copies people already got stay with them, under CC BY 4.0. | Design 8.1: out of the index within 12 hours |
| Ask for a review, button | Ask for a review | Opens a message to the support address |
| Ask for a review, under the button | A person will look at it again. | #524 question 14 A: appeals go to the Investors |
| Sharing paused | Sharing is paused for a while. Your items stay as they are. | No worker can read (Handbook section 10) |
| Removed after a copyright notice | If you think this removal is a mistake, you can send a counter-notice. See Legal notices. | Design 11.4: the maker is told the way to send a counter-notice |
| Banned | You can't share to the Gallery: `<reason>`. You can ask for a review. | Design 11.3 |
| Busy | The Gallery is busy. Try again in a few minutes. | CloudKit's rate or quota answer (design 10.3) |
| Can't reach iCloud | Can't reach iCloud. Check your connection and try again. | **DRAFT, added 12-23 (T-8861), not approved.** The phone is offline or iCloud doesn't answer |
| iCloud refuses it | The Gallery couldn't take this. Try again later. | **DRAFT, added 12-23 (T-8861), not approved.** iCloud won't take the record from this person |

</div>


## 3. The reasons (fixed; a worker picks one and types nothing else)

Shown after "Not listed:", "Removed:" and "You can't share to the Gallery:". The first eight are the Report
sheet's reasons (design 11.1) word for word, in lower case after the colon, so a reporter and a maker read the same
words.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3. The reasons (fixed; a worker picks one and types nothing else), scrolls sideways" data-n="1" style="--tw:680px" markdown="1">

| # | Reason, as shown | Used for |
|---|---|---|
| 1 | offensive or hateful | Gallery rules, Content |
| 2 | sexual content | Gallery rules, Content |
| 3 | threats or bullying | Gallery rules, Content |
| 4 | someone's private information | Gallery rules, Content |
| 5 | a topic the Gallery doesn't allow | Gallery rules, Topics (the areas the charter's Commandment 7 bars, and anything aimed at children) |
| 6 | copies someone else's work | Gallery rules, Content |
| 7 | spam or misleading | Gallery rules, Content, including pretend device data |
| 8 | doesn't work | It doesn't draw, or it shows nothing useful |
| 9 | the maker name can't be used | A real-looking name or contact details |
| 10 | removed at the request of the copyright owner | Removed only, after a valid notice (the Gallery terms, written in step K, T-8869) |
| 11 | repeated breaks of the Gallery rules | Banned only: three items removed for good reason, or three upheld copyright removals |

</div>


## 4. Reporting (frame 03)


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. Reporting (frame 03), scrolls sideways" style="--tw:832px" markdown="1">

| Where | Words | Note |
|---|---|---|
| Report sheet, title | Report this item | |
| The reasons | Offensive or hateful · Sexual content · Threats or bullying · Someone's private information · A topic the Gallery doesn't allow · Copies someone else's work · Spam or misleading · Doesn't work | Design 11.1, no typing |
| Notice under the reasons | PyWidget's reviewers, AI agents that run on Claude, read every report. Anthropic receives the item and your reason, nothing about you. | Guideline 5.1.2(i). True only if the desk sends Anthropic no reporter ID (design 8.1: "never anything about the reporter") |
| Legal notice link | Copyright or other legal notice | Opens the Legal notices page |
| Support link | Contact PyWidget support | Opens the support address |
| After reporting | Thanks. This item is hidden on this device. We'll look at your report. | Hidden at once on the reporter's phone |
| Signed out of iCloud | This item is hidden on this device. To send a report, sign in to iCloud, or contact PyWidget support. | A signed-out report can't be saved (design 10.3) |
| Outcome: removed | We looked at your report. The item was removed. | |
| Outcome: stays | We looked at your report. The item stays in the Gallery: it doesn't break the Gallery rules. It stays hidden on this device. | |

</div>


## 5. Blocking and maker pages (frames 03, 04)


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 5. Blocking and maker pages (frames 03, 04), scrolls sideways" style="--tw:519px" markdown="1">

| Where | Words |
|---|---|
| Menu item | Block `<maker>` |
| Confirm | Block `<maker>`? You won't see their items on this device. They aren't told. |
| Settings, Gallery | Blocked makers |
| Unblock | Unblock |
| Menu item on a maker page | Report maker |

</div>


## 6. A copy someone got (frame 04)


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 6. A copy someone got (frame 04), scrolls sideways" style="--tw:853px" markdown="1">

| Where | Words | Note |
|---|---|---|
| Project page, credit | Based on `<title>` by `<maker>`. CC BY 4.0. | "CC BY 4.0" links to the licence; CC BY 4.0 section 3(a)(1) |
| After the person changes it | Changed from `<title>` by `<maker>`. CC BY 4.0. | Section 3(a)(1)(B): "indicate if You modified" |
| Link | Show in the Gallery | Hidden once the item is removed |
| Item page, no warranty | Shared as is, with no warranty. | Section 3(a)(1)(A)(iv): "a notice that refers to the disclaimer of warranties" |
| Item removed later | `<title>` was removed from the Gallery: `<reason>`. Your copy stays yours. | Design 11.3 |

</div>


## 7. Deleting Gallery data (Settings)


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 7. Deleting Gallery data (Settings), scrolls sideways" style="--tw:404px" markdown="1">

| Where | Words |
|---|---|
| Row | Delete my Gallery data |
| Confirm | Delete what you've shared or reported in the Gallery? Your listed items leave the Gallery within 12 hours. Copies people already got stay with them. Some records of our decisions are kept for a time, as the privacy policy says. |
| Done | Done. Your items and reports are deleted within 12 hours. The privacy policy says what we keep and for how long. |

</div>


Why the second sentence: design 8.1 keeps desk decisions (item and random maker IDs, no words) for 2 years, bans until <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span>, and a report for 90 days after its decision. "Delete everything" would not be true.

## 8. What the Investors are asked

1. Approve these words once, or name the lines to change.
2. Tick 3 and the Report notice depend on question 19 (the AI reviewers' terms), which is still open. If the
   desk's reading moves to an API key under commercial terms, the words stay true. If the shelf is never allowed to
   send items to Anthropic, both change.
3. Any new reason or state comes back here for its own approve before it ships.
{% endraw %}

</div>
