---
layout: "default"
title: "T-8747: the public pixel canvas, design note before any build"
section: "documents"
description: "The CloudKit public database of the app&#x27;s existing container, iCloud.app.pywidget. No server of ours, no new service, no new account."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8747-public-canvas.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-8747-public-canvas.md</code></span></div><h1>T-8747: the public pixel canvas, design note before any build</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, with Odalys named on the line; 2026-12-13, 5:30 to 7:30 PM ET. Status: **design, nothing built for public
writes.** The Investors' <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>: an Investor, #521 c7681404405, 5:11 PM ET 12-13, "Yes to all!" to option B (log/rulings.md,
the entry of 2026-12-13 5:11 PM ET): public writes for the pixel canvas are in 1.0, with filtering, reporting, blocking and
removal under App Store Guideline 1.2, and any cost needs approve. Part of T-4477. Docs page:
`documents/app/public-canvas.md` with `public-canvas.svg`.

## 0. What exists today (read for this note)

- **The survey's widget.** `pywidget/docs/research/widget-survey/play/pixel-commons/` ("Today's canvas": one public
  picture a day, one dot per person, blank at midnight UTC). Verdict NEEDS, gaps `public-write` and `board-size`
  (`gaps.md`).
- **The call set, not on main.** T-7996 and T-7997 built `pywidget.shared` with `canvas(name)`, `dot(name, x, y,
  colour)` and `report(name, x, y)` (`pywidget/ios/App/Runtime/pywidget/shared.py`, section "T-7997: a public daily
  canvas"), answered by the stand-in store only; the CloudKit adapter answers `Unsupported`, so the canvas draws "The
  public canvas isn't available in this build of PyWidget." Rules already in it: a dot is a cell and one of 8 palette
  colours, no words or pictures; one dot per person per canvas per UTC day (a second tap moves it); a reader drops any
  dot the rules never make; `report` hides the dot on the reporter's own canvas at once, and a dot `REPORTS_HIDE` = 3
  people reported is hidden for everyone; `CANVAS_SIDE` = 10. That work is on branch `builder-gaps/integrate2`
  (merge aa1115e305, tip 6084ccfc35, 12-13 5:04 PM); `git merge-base --is-ancestor aa1115e305 main` says it is **not on
  main** and not on this branch. Everything below builds on it once it lands.
- **The container.** `iCloud.app.pywidget`, with record types `PWField` and `PWPublic` listed for the Investors' schema
  deploy (#487 step 15, `documents/app/shared-data.md` on that branch, "For the Investors"). Its question 3 ("may
  scripts write the public store?") is what #521 answered yes.
- **Board size.** A Builder Board now draws up to 32 x 32 (`BOARD_MAX_SIDE`, T-8137); the canvas still uses 10.

## 1. Where the canvas lives

**The CloudKit public database of the app's existing container, `iCloud.app.pywidget`.** No server of ours, no new
service, no new account.

- Why: the app already talks to this container for shared data (T-7996); reading the public database needs no iCloud
  sign-in, writing it needs one, and every record carries `creatorUserRecordID`, "The ID of the user who creates the
  record. ... Every user of the app has a unique user record that is empty by default"
  (`research/inbound/apple/developer.apple.com/documentation_cloudkit_ckrecord_creatoruserrecordid.md-4784b8fb.html`,
  fetched 12-13 5:34 PM ET). That ID is what the write <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span>, the reports and blocking key on, so the canvas needs no
  account system and no names.
- `investors/billing.json` has no hosting or server entry at all (it lists Claude credits and the two personal <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span>);
  nothing in it is a free hosting option. None is needed.
- Not chosen: a server or database of our own (a paid host, a moderation or image-filter service). Each would be a new
  account and a recurring cost (gate 3), would make the company hold the data on its own machines, and the dot has no
  text or image a paid filter could check. **Not proposed.** If the numbers in section 3 ever outgrow CloudKit, that
  becomes a priced proposal to the Investors for approve, never a sign-up.

## 2. Abuse limits


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. Abuse limits, scrolls sideways" style="--tw:811px" markdown="1">

| Limit | Value | Where it holds |
|---|---|---|
| Canvases | One public canvas, named `today` by PyWidget. Scripts and the Builder cannot name new public canvases: a name is words, and many canvases are many places to moderate. | App (the call set refuses other names for writes) |
| Size | **16 x 16 at go-live** (256 cells, one Board). 10 x 10 is too small for many writers; 32 x 32 is the Board's limit but makes a drawn symbol easier for a coordinated group. Raise to 24 x 24 only after a month of report numbers, by a recorded decision. | App and reader |
| Writes per person | One dot per person per canvas per UTC day. The dot's record name is fixed from the day and the writer, so a second save overwrites, never adds. | Record name (app); reader keeps one dot per `creatorUserRecordID` per day, the newest |
| Moves | A second tap moves your dot; at most 1 save per 10 seconds and 30 saves a day per person. | App |
| Reports | At most 20 reports per person per day; one person's reports on one dot count once. | App; reader counts distinct reporters |
| Reads | The app fetches the canvas at most every 5 minutes while open, and only records changed since its last fetch (a query on `modificationDate`, which the schema must mark queryable). The widget draws this iPhone's copy (the App Group cache, as shared data does) on its timeline, never waiting on iCloud. | App |
| Day end | A canvas shows only today (UTC). Each person's app deletes its own dots of earlier days at its next run (the creator may delete its own record); the company's sweep (section 4.4) deletes what is left after 30 days. | App; company sweep |
| CloudKit's own limits | A `requestRateLimited` or `quotaExceeded` answer is shown as "The canvas is busy; try again in a few minutes." and retried after the time CloudKit gives, never in a loop. | App |

</div>


**What the limits do not stop, said plainly.** CloudKit checks no field values on the server. The palette, the cell
range and the one-dot rule are kept by our app as it writes, and by every reader, which drops a dot the rules never
make and keeps one per writer per day. A modified client could still save a malformed record into its own slot; no
reader would draw it. What no rule stops is a group of people placing dots that together draw a symbol. That is what
the reports, the hiding and the company's removal are for, and it is why the size starts at 16 x 16.

## 3. What it costs

- **Money: nothing new.** CloudKit comes with the Apple Developer Program membership the Investors already pay
  (membership active since 10-28, `ops/state.md`). Apple's CloudKit page names no price and says: "get up to 1PB of
  storage for your app's public data" (`research/inbound/apple/developer.apple.com/icloud_cloudkit-7d73fb13.html`,
  fetched 12-13 5:32 PM ET). It publishes no per-request allowance on that page, so this note gives none. A dot record
  is a few hundred bytes (cell, colour, day and CloudKit's own fields); storage is not the limit, requests are.
- **Requests grow with writers.** Every reader fetches every writer's record for the day: CloudKit cannot sum them on
  the server (shared-data.md's finding). The incremental fetch and the 5-minute floor bound it per reader; the total is
  measured in CloudKit Telemetry, which needs an Investor sign-in, so the first month's numbers come from the
  Investors' look at it, or from a read-only telemetry step they choose.
- **People's time.** Someone must read reports within the window in section 4.2. That is the real cost of this feature.
- **No gate-3 request is needed for this plan.** A paid moderation host or filter service stays a proposal only, and
  is not proposed now.

## 4. App Store Guideline 1.2, all four in place before public writes go live

Guideline 1.2, quoted from Apple's page saved 11-12 (`research/inbound/apple/developer.apple.com/app-store_review_guidelines-7d7ba114.html`):
apps with user content "must include: A method for filtering objectionable material from being posted to the app; A
mechanism to report offensive content and timely responses to concerns; The ability to block abusive users from the
service; Published contact information so users can easily reach you", and "It is your responsibility to remove
content that violates this guideline". Each, for the canvas:

### 4.1 Filtering what gets written

A write is a cell and a palette index, nothing a person types: no words, no picture, no link, no name. The call set
refuses anything else before it reaches CloudKit, and every reader drops a dot outside the rules (section 2). Dots
from a person the company has banned are never drawn (4.3). There is no text to run a word filter on; the filter is
the shape of the data, and reports cover what the shape lets through.

### 4.2 A report button, and timely responses

- **Report** sits on every dot: in the app's canvas, a long-press on a cell gives "Report this dot" and "Hide dots from
  this person"; the widget's Report button (already in the premade) opens the app at that cell. A report hides the dot
  on the reporter's own canvas at once and saves a `PWReport` record (the dot's record name, a reason from a short
  fixed list: offensive, part of a symbol, spam; no free text). A dot 3 different people reported is hidden for
  everyone.
- **Timely responses.** Proposed: reports are read once a day, and a report is answered (the dot kept or removed, the
  person banned or not) within 24 hours. **Who reads them is not settled and must be before go-live:** reading reports
  needs CloudKit access that only a sign-in gives (4.4). The automatic hide at 3 reports covers the hours between.

### 4.3 Blocking a person

- **By the person.** "Hide dots from this person" keeps the dot maker's `creatorUserRecordID` in this iPhone's block
  list; their dots, today's and every later day's, never draw on this iPhone. Settings lists hidden people as "Person
  1, 2, ..." (no names exist) with Unhide. Nothing is sent.
- **By the company.** A `PWBan` record per banned `creatorUserRecordID`, written only by the company's moderator role;
  every reader drops a banned person's dots, and the app stops offering that person the Place button ("You can't add to
  the public canvas."). Kept 90 days, then reviewed.

### 4.4 A way for the company to remove content

In the public database a record can be changed by its creator only, unless a **security role** grants more. The
company's removal therefore needs, in the CloudKit Console of `iCloud.app.pywidget`:

1. a `Moderator` role with write on `PWDot`, `PWReport`, `PWBan` and `PWHidden`, granted to the iCloud account(s) the
   Investors choose; and
2. for World: read on `PWDot`, `PWReport`, `PWBan`, `PWHidden`; for Authenticated: create on `PWDot` and `PWReport`
   only.

With it, a Moderator screen in the app (shown only to an account holding the role) lists today's reports with the
dot drawn in place, and can remove a dot, hide a whole canvas for the day (`PWHidden`, every reader shows a blank
"Removed by PyWidget" canvas), ban a person, and run the 30-day sweep. **Each of these is an Investor step, because
it is a sign-in, not a spend.** Until the role exists the company cannot remove anyone's dot, so public writes cannot
go live. The exact Console wording of roles and permissions is checked against Apple's page when the build line runs.

### 4.5 Published contact information

The canvas's screen links to the support address and the privacy policy. `ops/state.md` says the support email waits
for the final app name. **Go-live needs that address published.**

## 5. Privacy (Commandment 6: collect only what the product needs, publish a policy, never sell; CCPA; GDPR)

**This changes the earlier shared-data reading.** Shared boxes live in the person's own iCloud, which we cannot read.
The public database is the company's: anything written there the company can read for as long as it stays. Apple's
App Privacy page defines "collect" as "transmitting data off the device in a way that allows you and/or your
third-party partners to access it for a period longer than what is necessary to service the transmitted request in
real time" (`research/inbound/apple/developer.apple.com/app-store_app-privacy-details-f876a284.html`). So the canvas
**collects**:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 5. Privacy (Commandment 6: collect only what the product needs, publish a…, scrolls sideways" style="--tw:1229px" markdown="1">

| Data | Why | Kept | App Privacy label (Wrenna to check) |
|---|---|---|---|
| The dot: cell, colour, day | To draw the canvas | Shown one day; deleted at the maker's next run, or by the 30-day sweep | Other User Content |
| `creatorUserRecordID` on each dot and report (a per-container ID; no name, email or Apple ID shown to us or other people) | One dot a day, counting reports once per person, blocking, bans | With the record it sits on; on a ban, 90 days | User ID |
| A report: which dot, a fixed reason | Guideline 1.2 | 30 days, then the sweep deletes it | Other User Content |
| Hidden people (local block list) | Blocking | This iPhone only; not collected | none |

</div>


- Other people can read a dot's `creatorUserRecordID` too (it comes with any public record); that is what lets them hide
  a person. It names no one. The policy says so.
- Nothing is used for tracking, advertising or analytics, and nothing is sold or shared (CCPA "sale" and "share":
  none).
- **GDPR.** Lawful basis: performance of the service the person asked for (placing a dot); legitimate interests for
  reports and bans (keeping the canvas safe), recorded in the policy. Data minimised to the table above. Rights: a
  "Delete my canvas data" button deletes the person's own dots and reports (the creator may); a ban record about a
  person is deleted on request through the support address. Apple stores the records in iCloud; the policy names Apple
  as the place it is kept.
- **CCPA.** The policy lists the categories (identifiers, user content), the purposes, no sale or share, and the same
  delete path.
- **The draft policy** (`pywidget/docs/release/privacy-policy-draft.md`) says there is no server of ours; for the
  canvas the honest words are "the public canvas is kept in Apple's iCloud for PyWidget, and PyWidget can read it".
  The new words and the label change go to the Investors to publish (a build line below).

## 6. No children under 13 (Commandment 7)

PyWidget is not made for children and is not in the Kids Category ([`pywidget/docs/release/submission-answers.md`](../pywidget/submission-answers.html)).
The answer sheet expects 4+ if every age answer stays None or No (#138, an Investor 11-14 chose "No" to unrestricted
web access). A public canvas is user content broadly
distributed, which Apple's age-rating form asks about ("User-Generated Content: Includes the broad distribution of
content created by users", saved age-ratings page, fetched 10-26), so the age-rating answers change; the new answers go
to the Investors with the build. **Proposal, not designed yet:** writing to (and seeing) the public canvas stays off
until the Declared Age Range API says the person is 13 or older; under 13, or declined, the canvas shows "The public
canvas isn't available." and nothing is written. The same Apple page names this API for under-13 limits. No age is
stored or sent by us.

## 7. Go-live checklist (all before the Release build turns public writes on)

1. The canvas store, filter, caps and incremental read built and tested (T-8764).
2. Report, hide-a-person and Delete my canvas data in the app and the widget (T-8765).
3. The Moderator screen, bans, canvas hide and the sweep (T-8766), and the Investors' Console steps: schema deploy
   with `PWDot`, `PWReport`, `PWBan`, `PWHidden`, `modificationDate` queryable, and the `Moderator` role granted.
4. Who reads reports, and the 24-hour window, recorded (T-8766).
5. Published support address, the policy words, the App Privacy label and the age-rating answers (T-8767).
6. The Declared Age Range check (T-8764).
7. Until all of these: the Release build keeps the canvas on "isn't available"; Debug and the Simulator use the stand-in.

## 8. The build, as board lines (added 12-13 with `tools/board_tick.py add --by "an Investor #521 c7681404405"`, before "## Priority: the site"; ids T-8764 to T-8767)

- **A, T-8764** `[build]` Save public canvas dots to iCloud with write limits (Idris with Pernille, P2): the CloudKit adapter
  for `canvas`, `dot`, `report` (`PWDot`, `PWReport`), the one canvas `today` at 16 x 16, record name fixed per day
  and writer, reader rules, rate caps, incremental read, day-end delete, Declared Age Range check; Release keeps it off.
- **B, T-8765** `[build]` Let people report a canvas dot and hide its maker (Maren with Idris, P2): Report and hide in the app's
  canvas and the widget, the hidden-people list with Unhide, Delete my canvas data, the support link.
- **C, T-8766** `[build]` Give the company a way to remove canvas dots (Idris with Odalys, P2): Moderator screen, `PWBan`,
  `PWHidden`, the 30-day sweep, the report-reading routine and its owner, and the Investors' Console steps as an ask.
- **D, T-8767** `[research]` Update privacy words and age rating for the canvas (Wrenna, P2): policy words, App Privacy label,
  age-rating answers, the support address, for the Investors to publish.

The ask for the Investors (sign-ins, no money): schema deploy with the canvas's record types, the `Moderator` role and
who holds it, and the support address. It goes with T-8766, not from this note. T-8764 needs T-7996 and T-7997 on main first.
{% endraw %}

</div>
