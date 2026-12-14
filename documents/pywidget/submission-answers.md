---
layout: "default"
title: "Submission answers sheet: age rating and export compliance (DRAFT)"
section: "documents"
description: "T-1110, Wrenna, 2026-11-02. Reader: the Investors, at submission (Days 47-48). The Investors fill in App Store Connect; nothing here is entered for them, and the questionnaire itself sits behind sign-in (I did not see\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/app-store-drafts/' | relative_url }}">← App Store Drafts</a><a href="{{ '/documents/pywidget/submission-answers.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Draft</span><span>Day 12 · Mon Nov 2</span><span><code>pywidget/docs/release/submission-answers.md</code></span></div><h1>Submission answers sheet: age rating and export compliance (DRAFT)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-1110, Wrenna, 2026-11-02. Reader: the Investors, at submission (Days 47-48). The Investors fill in App Store Connect; nothing here is entered for them, and the questionnaire itself sits behind sign-in (I did not see it).

**Code read at commit `33789648`** (HEAD of main when written; `pywidget/ios`). Facts from `Shared/NetFetch.swift` were last changed at `17108b8e`. Every fact below carries the grep or file that supports it. Re-run them at the submitted build; any change in the web, sharing or crypto rows below changes an answer.

**Apple's text**, saved signed out under the 2026-10-26 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>, no fresh page fetched:
- Age ratings: https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions, fetched 2026-10-26 1:17 AM ET, `research/inbound/apple/developer.apple.com/help_app-store-connect_reference_app-information_age-ratings-values-and-definitions-e3df83c5.html` (T-0132). Called **AGE** below.
- Encryption: https://developer.apple.com/documentation/security/complying-with-encryption-export-regulations.md, fetched 2026-10-26 1:17 AM ET, `research/inbound/apple/developer.apple.com/documentation_security_complying-with-encryption-export-regulations.md-d41c9f28.html`. Called **ENC** below.

Marks: **[mine]** a reading from code, safe to type as written; **[theirs]** the Investors' to give, with the reason.

## Answers the Investors gave (issue #138, recorded 2026-11-17 by Ines, T-1119)

Both questions on #138 are answered. The Investors type these themselves in App Store Connect, behind their sign-in; the company types nothing for them.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Answers the Investors gave (issue #138, recorded 2026-11-17 by Ines, T-1119), scrolls sideways" style="--tw:1280px" markdown="1">

| Question | Answer | In plain words | Investor's words and link |
|---|---|---|---|
| 1. Age rating, unrestricted web access (row 1 below) | **A: "No"** | Answer "No" to unrestricted web access. If every other age answer stays "None" or "No", the app is rated 4+. | "A", an Investor, Sat 2026-11-14 4:00 PM ET, (private) (the question as re-asked: (private)) |
| 2. Export compliance (section 2) | **F** (from the card that replaced C, D and E: (private)) | Builds that still carry Python's own OpenSSL: answer "Standard encryption algorithms" at each upload, add no encryption setting to the app, and leave France out of the App Store countries while those builds are on sale. The first build without that OpenSSL (ADR-009; setting work is T-3399, not landed at this writing): the setting "uses non-exempt encryption: NO", and France can go back in. If the removal slips past the freeze, 1.0 is not sold in France until the update that removes it. | "F, at least for now while we’re in early development", an Investor, Sat 2026-11-14 3:29 PM ET, (private) |

</div>


- "For now" is part of the answer: the Investors can choose differently for the final build at any time, and France is added back under Pricing and Availability, which is theirs.
- Still theirs, not asked as a question on #138: whether the U.S. year-end self-classification report applies (the F card says it "is still your call either way"), and the "not for kids" choice in section 0.
- Neither answer changes a Handbook rule, so no ruling was recorded.

## 0. Company limits, said plainly (Commandments 6 and 7)

The app is not in any banned area: not finance, medical, legal, gambling, adult content, weapons and substances, or politics. It is not made for children under 13 and does not market to them. The age rating below is a content rating, not a claim that children are the audience. Choose the "not for kids" path where the form offers one (the Kids Category is not sought) **[theirs]**, because it is the company's decision of audience and the form asks the person. Nothing here is legal advice; where the encryption answer turns on law it is marked **[theirs]**.

## 1. Age rating

Scale in AGE: 4+, 9+, 13+, 16+, 18+, Unrated ("An Unrated app can't be published on the App Store"). Categories and wording are quoted from AGE; the form's exact question text was not read, so match each row to the question that carries the same label.

**Draft result: 4+** (row 1 answered "No" by the Investors on #138, see the answers above). It holds only while every row below stays "None" or "No". AGE places Unrestricted Web Access at 16+; that is the one row with a live question (row 1).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. Age rating, scrolls sideways" data-n="1" style="--tw:1320px" markdown="1">

| # | AGE descriptor (quoted) | Draft answer | Code fact and how to re-check | Who |
|---|---|---|---|---|
| 1 | Unrestricted Web Access: "Users can navigate to any webpage within the app or freely browse the web." "May include: embedded browser functionality or browser app." | **No** (reading). Reason in note A. | No web view or browser: `grep -rnE "WKWebView\|SFSafariViewController\|import WebKit\|import SafariServices" pywidget/ios --include=*.swift` returns 0 in App, Shared, Widget (checked at `33789648`). `pywidget.net.get` takes an `https://` URL only (`Shared/NetFetch.swift` line 83) and returns text to the script; nothing is rendered. | **[theirs]**, answered A ("No") on #138, see the answers above. The one judgement call: if you read user-written fetching as "freely browse the web", the rating is 16+. |
| 2 | User-Generated Content: "broad distribution of content created by users", broadly distributed videos, photos, text, audio | **No** while the Release build keeps the public canvas off (design s7 item 7). **Yes** in the build that turns public writes on: section 1a. | No server, no account, no feed. Share is a person's own file or project zip to the system share sheet (`ShareLink` in `App/Projects/ProjectsView.swift` lines 52, 213, 225; Files import in the same file, lines 81, 233). No gallery, no download of others' code in v1 (ADR-006 line 200: "no pip, no downloaded code, no gallery"). Re-check: `grep -rnE 'https?://' --include='*.swift' App Shared Widget` shows one fixed link (`App/LegalLinks.swift` line 11, Apple's standard licence text, opened by the system, not in an in-app browser) and no app-owned endpoint. | [mine], but see note B |
| 3 | Social Media / Social Media Disabled for Users Under 13 | **No / not applicable**, in v1 and (a reading, Note C) in the canvas build: section 1a | No feed, likes, comments or discovery; same greps as row 2. | [mine] |
| 4 | Messaging and Chat | **No** | No in-app communication feature; no MessageUI, CloudKit or GameKit import (grep of `import (MessageUI\|CloudKit\|GameKit)` found 0). This evidence goes stale in the canvas build, which imports CloudKit; the answer there is in section 1a (Note D). | [mine] |
| 5 | Advertising | **No** | No ad SDK, no AdSupport or tracking import (grep 0). | [mine] |
| 6 | Parental Controls (in-app) | **No** | No such feature in the app. | [mine] |
| 7 | Age Assurance | **No** | No age check; Declared Age Range not used. **Yes** in a build that ships the canvas's Declared Age Range check (T-8764), and only then: section 1a. | [mine] |
| 8 | Profanity or Crude Humor; Horror/Fear; Alcohol, Tobacco, Drugs | **None** | The app's own text and the 10 bundled examples (`pywidget/examples/*.py`: csv_summary, date_calculator, dice_roller, http_status, json_pretty, password_generator, text_cleaner, tip_splitter, unit_converter, word_count) hold none. A person should read the final store text and any sample data at the submitted build. | [mine], re-read at submit |
| 9 | Medical or Treatment Information; Health or Wellness Topics | **None** | Steps, altitude and similar come from the device sensors as numbers for the user's own widget; the app gives no diagnosis, advice or calorie or diet guidance. Check the Pro premade names at the submitted build: if any widget offers "exercise recommendations" or "calorie tracking", this row becomes "Health or Wellness Topics" (9+). | **[theirs]**, since a premade list is still moving (Q11, `store-page-draft.md` line 224) |
| 10 | Mature or Suggestive; Sexual Content or Nudity; Graphic Sexual | **None** | Nothing in the bundle. | [mine] |
| 11 | Cartoon or Fantasy Violence; Realistic Violence; Prolonged Graphic; Guns or Other Weapons | **None** | Nothing in the bundle. The `dice_roller` example is a die, not a game of chance for stakes. | [mine] |
| 12 | Gambling; Simulated Gambling; Loot Boxes | **None** | No betting, no randomized purchase. The one purchase is a single StoreKit 2 non-consumable "Pro" (`App/Store/ProStore.swift` lines 6 to 11), a fixed feature set, not a loot box. | [mine] |
| 13 | Contests | **None** | No ranking, leaderboard or competition. | [mine] |

</div>


**Note A, why row 1 is "No".** Apple's own examples are "embedded browser functionality or browser app", and the Python code a person writes asks for text through one function and prints it. A script can also reach any HTTPS host through the bundled `urllib`, `http.client` or `socket` (`urllib` is in the bundle: the stdlib manifest keeps `_ssl` and `_hashlib`, [`pywidget/docs/research/stdlib-manifest.md`](stdlib-manifest.html) lines 51, 64; `examples/http_status.py` imports `urllib.request`). So the reachable set is "any URL by code", not "any page for a person to view". I read that as not browsing, and I read the questionnaire's own wording only through AGE, not the form. This is a reading, not a ruling: an App Review reviewer or Apple could read it the other way, and the cost of "Yes" is a 16+ label. It is the Investors' to give.

**Note B, user-generated content.** Users write scripts and widgets, and may export a project file. That is content they create but is not "broadly distributed" by the app. If a later version adds a gallery or an Explore tab with other people's code (ADR-006 section 13 plans it for after 1.0), rows 2 and 3 change at once, and Guideline 1.2 duties (report, block, filter) apply (`research/L6-app-review.md` line 53). Not so in the build described here.

*Note B, canvas update (T-8767, Wrenna, Sun 2026-12-13 6:03 PM ET).* The Investors ruled on 12-13 (an Investor #521 c7681404405, 5:11 PM ET, "Yes to all!" to option B) that 1.0 gets **public writes for the pixel canvas**: one public 16 x 16 picture a day that everyone's dots make (design note [`ops/plans/T-8747-public-canvas.md`](../company/t-8747-public-canvas.html) on main, d6692b8dbe). That is the broad distribution of content created by users, so it is the trigger this note warned of, arriving before any gallery. **The v1 "No" in rows 2 and 3 still holds, with this condition:** every build submitted while the Release build keeps the canvas on "The public canvas isn't available in this build of PyWidget." and writes nothing (design s7 item 7). The first build that turns public writes on is answered with section 1a, and needs Guideline 1.2's four duties in place first (filter, report, block, published contact; design s4). Debug and Simulator builds use the stand-in store, and are not submitted.

### 1a. The canvas build: age-rating answers for user content (T-8767)

For the first Release build that turns the public canvas's writes on (T-8764 to T-8766 done, design s7 checklist complete). Same source, **AGE** (saved 2026-10-26; no fresh fetch: the definitions and the rating table below are quoted from that copy). Rows not listed keep their answer from the table above.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 1a. The canvas build: age-rating answers for user content (T-8767), scrolls sideways" data-n="1" style="--tw:1143px" markdown="1">

| # | AGE descriptor (quoted) | Canvas-build answer | Why | Who |
|---|---|---|---|---|
| 2 | User-Generated Content: "Includes the broad distribution of content created by users as a component of the app's intended user experience." "May include: broadly distributed videos, photos, text, and/or audio created by users of the app." | **Yes** | Each person's dot is drawn for everyone on the one public canvas (design s1, s2). A dot is a cell and a colour, not a photo or text, but it is content a user creates, shown to all users, as part of the app's intended experience. | [mine] |
| 3 | Social Media: "Redistribution, amplification, or interaction with user-generated content through a social feed or similar discovery method that visibly spreads content to many users." "May include: feeds that allow users to engage with and amplify user-generated content through features such as views, likes, comments, and shares." | **No** (reading, Note C) | One canvas a day, no feed, no likes, comments, shares or view counts, no profiles, no names; a dot is not redistributed or amplified. Report and "Hide dots from this person" act on content but spread nothing. | **[theirs]**, Note C |
| 3b | Social Media Disabled for Users Under 13 | **Not applicable** while row 3 is No | Apple's text: "At a minimum, the Declared Age Range API is called to check users' age ranges before enabling social media features." It describes social media, which row 3 reads as absent. | [mine] |
| 4 | Messaging and Chat: "Users can directly communicate with one another through features within the app." "May include: text, voice and/or video chat, direct and/or group messaging, or public posting." | **No** (reading, Note D) | No messages, no text, no person-to-person channel. "Public posting" is the one phrase that touches the canvas. | **[theirs]**, Note D |
| 7 | Age Assurance: "Mechanism to confirm an individual's age meets the age requirement for accessing specific content or services." "May include: declared age range API; ..." | **Yes only if** T-8764 ships the Declared Age Range check (design s6, a proposal, not designed yet); otherwise **No** | The design proposes that writing to and seeing the canvas stays off until the Declared Age Range API says the person is 13 or older. Answer from the submitted build's code, not this sheet. | [mine], at submit |

</div>


**Draft result for the canvas build: still 4+**, worked out from AGE's rating table, not assumed. AGE's 4+ row lists "In-App Controls: Parental controls, Age assurance; Capabilities: User-generated content, Messaging and chat, Advertising". So rows 2, 4 and 7 answered Yes all stay at 4+. Only "Social media" and "Social media disabled for users under 13" sit at 13+ (and at 16+ in Australia's regional table). Row 1 ("No", #138 A) and row 9 (premade list) are untouched by the canvas.

Regional, from the same page: Brazil's self-rated pictogram table ("Possible values for self-rated Brazil age pictograms") places "User-generated content" at **A6** (its "AL" row has only parental controls and age assurance), so **in Brazil the canvas build shows A6 instead of AL**. Korea's "All" row and Vietnam's "00+" row both list user-generated content (no change). Australia's regional values do not list it. If Social Media were read Yes (Note C), Brazil's table puts it at A16.

**Note C, why Social Media reads No.** AGE's examples are feeds with views, likes, comments and shares that spread content to many users. The canvas is a single shared picture with no feed, no ranking and nothing to like or share inside the app; every dot is equally visible and none is spread further. A reviewer could still read "interaction with user-generated content ... that visibly spreads content to many users" as covering a public picture everyone sees. The cost of "Yes" is **13+** (16+ in Australia), and then "Social Media Disabled for Users Under 13" would be the honest companion only if the age check ships. This is a reading, not a ruling: the Investors' to give.

**Note D, Messaging and Chat.** AGE lists "public posting" among its examples. A dot is a placement on a shared picture, with no words and no addressee; I read it as not communication. Either answer keeps 4+ in AGE's main table (its 4+ row lists "Messaging and chat"), but Brazil's A12 row lists "Messaging and chat", so a Yes shows A12 in Brazil (corrected 2026-12-13, T-8869, from Pernille's review). **[theirs]**; my draft is No.

**Kids and under-13 (Commandment 7).** Unchanged: pywidget is not made for children under 13, does not market to them, and the Kids Category is not sought (section 0). A 4+ content rating is not a claim that children are the audience. The canvas adds a reason to keep it so: user content seen by strangers.

### 1b. App Privacy label for the canvas build (T-8767)

Checked against Apple's App Privacy Details page as saved (https://developer.apple.com/app-store/app-privacy-details/, fetched 2026-10-26 1:16 AM ET, `research/inbound/apple/developer.apple.com/app-store_app-privacy-details-f876a284.html`; no fresh fetch). Full reasoning and the manifest change: [`privacy-label.md`](privacy-label.html) section 5a.

- **"Do you collect data?" changes from No to Yes** for the canvas build. Apple: "Collect" "refers to transmitting data off the device in a way that allows you and/or your third-party partners to access it for a period longer than what is necessary to service the transmitted request in real time." The public database is the company's to read, and dots and reports stay up to 30 days (design s5).
- **Identifiers > User ID**: Apple's definition, "Such as screen name, handle, account ID, assigned user ID, customer number, or other user- or account-level ID that can be used to identify a particular user or account". The iCloud user record ID on each dot and report is an assigned, account-level ID. Purpose: **App Functionality** (Apple: "Such as to authenticate the user, enable features, prevent fraud, implement security measures..."). **Linked to the user: Yes.** **Used for tracking: No.**
- **User Content > Other User Content**: Apple's definition, "Any other user-generated content". The dot (cell, colour, day) and the report (which dot, a fixed reason). Not Photos or Videos, not Emails or Text Messages; Gameplay Content ("saved games, multiplayer matching or gameplay logic, or user-generated content in-game") is not the right row because pywidget is not a game. Purpose: **App Functionality**. **Linked: Yes** (each carries the User ID, and Apple's page: "'Personal Information' and 'Personal Data', as defined under relevant privacy laws, are considered linked to the user"). **Tracking: No.**
- Nothing else changes: no contact info, no location, no usage data, no diagnostics from the canvas. The local list of hidden people never leaves the iPhone (on-device, not collected).
- **When**: the Investors change the answers in App Store Connect for the build that turns public writes on, the same day the policy's canvas text is published. Not before (it would claim collection that does not happen), not after.

### 1c. Published support address (design s4.5)

Guideline 1.2 asks for "Published contact information so users can easily reach you" (design s4, quoting the saved guidelines page), and the canvas's screen links to the support address and the privacy policy (s4.5).

- **No support address exists in the repo.** `ops/state.md` line 24: "support email waits for the final name (internal TestFlight goes first, #41 c6646956613)". The privacy policy draft and [`support-page-draft.md`](support-page-draft.html) carry the placeholder **SLOT 2A** (Investors' answer 2A on #98: support by email, not set up yet). The `@itsthecompany.local` addresses in git history are commit-author labels, not mailboxes, and must not be published.
- **What the Investors must set up**: one support email address that a person or the company can read (a sign-in, and a spend only if the mailbox costs money: then gate 3, approve first), then send it to the company. It fills SLOT 2A in the policy (three places now, with the canvas section), the support page, and the canvas screen's link (T-8765).
- **Go-live waits on it** (design s4.5), and so do two paths the policy promises: deleting a ban record on request, and objecting to the use of reports. Until the address exists, public writes cannot go live.

### 1d. The community <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> update: age-rating answers (T-8869)

**DRAFT. For the update that opens the community shelf, not 1.0** (#524 question 13 A, an Investor 8:54 PM ET 12-13). Same source, **AGE** (saved 2026-10-26; no fresh fetch). Re-read Apple's live page before the shelf update is submitted (design s8.4 asks for it; not done here). Rows not listed keep their answer from the table above, or from 1a if the canvas has shipped.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 1d. The community shelf update: age-rating answers (T-8869), scrolls sideways" data-n="1" style="--tw:1232px" markdown="1">

| # | AGE descriptor (quoted) | Shelf-update answer | Why | Who |
|---|---|---|---|---|
| 2 | User-Generated Content: "Includes the broad distribution of content created by users as a component of the app's intended user experience." | **Yes** | Listed items are shown to everyone in the Gallery's search | [mine] |
| 3 | Social Media: "Redistribution, amplification, or interaction with user-generated content through a social feed or similar discovery method that visibly spreads content to many users." | **Yes, in my draft** (reading, Note E) | Unlike the canvas (Note C), the Gallery is a search over other people's items with a Get button: a "discovery method" that spreads each item to many users, even with no likes, comments, counts or ranking by popularity (design s4.4) | **[theirs]**, Note E |
| 3b | Social Media Disabled for Users Under 13: "Users under 13 don't have access to social media capabilities. At a minimum, the Declared Age Range API is called to check users' age ranges before enabling social media features. Only age-appropriate UGC is delivered." | **Yes**, if row 3 is Yes | The 13+ gate (#524 Q16; T-8865) calls Declared Age Range before showing, sharing or reporting community items, and shows premades only otherwise. The Gallery rules refuse content above the app's rating | [mine], at submit, from the built gate |
| 4 | Messaging and Chat: "Users can directly communicate with one another through features within the app. May include: ... public posting." | **No** (reading, Note E) | No messages, no comments, no replies. Sharing an item is a kind of public posting, but there is no person-to-person channel. With row 3 Yes, either answer keeps 13+ (AGE's 4+ row lists it). With row 3 No and row 4 Yes, Brazil shows A12, whose row lists "Messaging and chat" (Pernille's check of the same page, T-8869 review) | **[theirs]** |
| 7 | Age Assurance: "May include: declared age range API; ..." | **Yes** | The same gate as row 3b | [mine], at submit |

</div>


**Draft result for the shelf update: 13+, if row 3 is Yes.** AGE's 13+ row lists "Capabilities: Social media, Social media disabled for users under 13". With row 3 read No, the rating stays 4+, as for the canvas. Regional, from the same saved page (checked by Pernille in the T-8869 review): with Social media Yes, **Australia 16+, Korea 15+, Vietnam 16+, Brazil A16**.

**Note E, why Social Media reads Yes here and No for the canvas.** AGE's words are "a social feed or similar discovery method that visibly spreads content to many users". The canvas is one picture with no way to find anyone's dot. The Gallery is built for finding other people's items (search, filters, maker pages) and copying them. The design left out likes, follows and popularity rankings on purpose, and a reviewer could read that as "not social media". 13+ costs little: the shelf is already off below 13 (Q16), and PyWidget is not made for children (section 0). Answering No where Apple reads Yes is a metadata rejection. **[theirs]**; my draft is Yes.

### 1e. Store description and App Review notes for the shelf update (T-8869)

**DRAFT.** For the shelf update only. These go into `store-page-draft.md` and [`review-notes-draft.md`](review-notes-draft.html) in the change that ships the shelf (the plan's "App Review notes" section; T-8662 owns the designer's lines in the same notes file). They are kept here until then so nothing in 1.0's drafts describes a feature 1.0 doesn't have (Guideline 2.3.1).

**Store description** (design s14 item 6; the DPLA's 3.3.1(B) reading in 01b): one sentence saying that people can share widgets and Pages made with the Builder to the Gallery and get ones others shared, and that every shared item is read before it appears. Its exact words are written in `store-page-draft.md` in the shelf update's change, where store copy waits for creative approval and is not published on the site; this file is.

**App Review notes, "Community items in the Gallery"** (2.3.1(a): "All new features ... must be described with specificity in the Notes for Review"):

> This version adds community items to the Gallery. People 13 or older (by the Declared Age Range API; premades only otherwise) can share a widget or Page made with the Builder. A shared item is a design file: blocks from the fixed set in the reviewed app, with text, Apple's system symbols, colours and built-in data. It holds no code, pictures or links. The receiving device builds the widget with the app's own compiler, which writes every value as a constant; nothing from the item runs until the person taps Get and makes it their own project. Items are stored in the app's CloudKit public database.
>
> Every item is checked on the device, checked again by our own tool, and read by our reviewers before anyone else sees it. Our reviewers are AI agents; a person reviews any decision on request, and our owners review a sample each week. Report (with fixed reasons) is on every community item and maker page; three reports hide an item for everyone until it is re-read. Block hides a maker on the device. We can remove items and stop makers from sharing. Our support address and the Gallery rules are linked from the Gallery and the Report sheet. There are no comments, messages, likes or follower counts, and nothing is sold. No server can turn a feature on.
>
> To try it: [two test iCloud accounts, if Apple asks; the steps from T-8871's proof]. [[Q13: add the date and reference of Apple's written answer to our question, which this update waits for. NOT FINAL.]]

Every sentence is **[planned]** and is checked against the shelf update's build before it is entered (the Investors enter it, behind their sign-in).

## 2. Export compliance (encryption)

### 2a. The question, in Apple's words (ENC)

"Set the value to `NO` if your app, including any third-party libraries it links against, doesn't use encryption, or if it only uses forms of encryption that are exempt from export compliance documentation requirements. Otherwise, set it to `YES`." And: "Typically, the use of encryption that's built into the operating system, for example, when your app makes HTTPS connections using URLSession, is exempt from export documentation upload requirements, whereas the use of proprietary encryption is not." And: "If your app uses exempt forms of encryption, you might alternatively be required to submit a year-end self-classification report to the U.S. government."

### 2b. What the code does at `33789648`


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 2b. What the code does at 33789648, scrolls sideways" style="--tw:960px" markdown="1">

| Fact | Support | <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">Lane</span> |
|---|---|---|
| `pywidget.net.get` makes one HTTPS GET through `URLSession` (ephemeral configuration, no cookies, no cache); anything not `https://` is refused. | `Shared/NetFetch.swift` header (lines 1 to 12), `makeSession` (lines 214 to 225), scheme check (line 83). This is Apple's own exempt example, system TLS. | app and widget extension |
| Our own Swift hashes: SHA-256 through CryptoKit in a developer bench only (`App/Editor/EditorBench.swift` line 136); it is a digest, not encryption of data. The Pro purchase uses StoreKit 2. | `grep -rn "import CryptoKit\|import CommonCrypto" pywidget/ios --include=*.swift` (App, Shared, Widget): only `EditorBench.swift`. | app |
| Stored secrets use the system Keychain (`kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`), the OS's own. | `App/Device/KeychainCall.swift` lines 18, 135 | app |
| **The one non-system item:** the bundled CPython ships `_ssl` and `_hashlib`, linked against its own **OpenSSL 3.5.9** (read from the vendored `_ssl.cpython-315-iphoneos.so` strings). User code that imports `ssl`, `urllib`, `http.client` or `hashlib` uses that OpenSSL rather than the system's TLS. | [`pywidget/docs/decisions/ADR-003-package-policy.md`](adr-003-package-policy.html) line 121; [`pywidget/docs/research/stdlib-manifest.md`](stdlib-manifest.html) lines 51, 64 | app only: the widget extension links no Python and `lane.py` line 252 lists `ssl`, `_ssl`, `urllib` among names that cannot run there |
| No algorithm of our own. We wrote no cipher, no key exchange, no custom protocol; OpenSSL is standard, public, third-party code, and TLS and hash functions are the standard algorithms. | `grep -rniE "AES\|ChaCha\|RSA\|HMAC\|encrypt\|decrypt" pywidget/ios/App pywidget/ios/Shared pywidget/ios/Widget --include=*.swift` found 3 hits at `33789648`, all text: two in `App/Projects/MiniZip.swift` (it refuses encrypted zips) and one error message in `Shared/NetFetch.swift`; no cipher code (re-run at submit). | |
| `ITSAppUsesNonExemptEncryption` is **not** in either Info.plist, deliberately, so the form is asked each upload. | `grep -n "ITSApp" pywidget/ios/App/Info.plist pywidget/ios/Widget/Info.plist pywidget/ios/project.yml` returns nothing | |

</div>


### 2c. Draft position and who decides

The form's key question, "does your app use encryption", is **Yes in the plain sense** (TLS, hashing, Keychain), because ENC says "including any third-party libraries it links against", and CPython's OpenSSL is one. The follow-up (non-exempt or exempt) is the part that turns on law.

- **Where my reading ends.** The system-TLS part is Apple's stated exempt case. The OpenSSL part is standard, public, unmodified, used for ordinary HTTPS and hashing, and is not proprietary. Apple's page gives operating-system encryption (HTTPS through URLSession) as its typical exempt example; whether standard open-source TLS inside a bundled interpreter also meets the exemption, and whether a year-end self-classification report to the U.S. government is owed, I have not read from a primary text (BIS rules, Apple's "Determine and upload app encryption documentation" page, not saved). That is a question of law and the form's declaration is a legal statement. **[theirs]**, under Commandment 6.
- **Questions for the Investors**, as first drafted (Wrenna, 2026-11-02). Status checked 2026-11-23 by Ines (T-1119): these went to #138, and the answer table at the top is the one to use. Questions 1 and 3 are closed by F; question 2 is still the Investors' and was not asked as its own question; question 4 was settled on the company side by ADR-009 (decided 2026-11-07, OpenSSL removal planned before the 2026-11-30 freeze).
  1. At submission, answer the encryption question yourself on the form. A Python IDE with a full OpenSSL is probably a case Apple expects to say "Yes, standard encryption only", but I have not confirmed it and will not guess. Do you want the company to fetch the one Apple page, "Determine and upload app encryption documentation" (a single public page under the standing ruling), before Day 47? I did not, to keep to one page budget; I can on your word.
  2. Do you accept filing, or deciding about, the BIS annual self-classification report that ENC mentions? It is a government filing and only you can make it.
  3. Do you want `ITSAppUsesNonExemptEncryption` set in the plist once you decide (Idris's file edit; `YES` or `NO` is your declaration)? Until then there is no key, so App Store Connect asks every upload.
  4. Would you prefer to remove the OpenSSL question altogether by pointing Python's `ssl` at system TLS? ADR-003 line 118 floats it for 1.1 at best; it is Pernille's and Idris's decision, and it would not remove the hashing library.
- **No one has claimed** the app uses no encryption. Do not type "No" on the strength of this sheet. Under F, "None" and the plist key NO apply only to the first build without Python's OpenSSL (T-3399); every build before it is "Standard encryption algorithms".

## 3. What is left

- Item 12 in `ops/questions.md` (named in the matrix, [`app-review-matrix.md`](app-review-matrix.html) lines 256, 276) is not in the file as written; the matrix points to it for the encryption question. I added no pointer, as there is nothing to attach it to; Ines should open it from section 2c (task note).
- Both #138 questions are answered (table at the top): row 1 is "No" (A), so the rating is 4+, and the encryption answer is F. Row 9 (premade list) is the one row still open that could move the rating (to 9+). Under F, France stays out of the App Store countries until the OpenSSL-free build ships; that setting and every form entry are the Investors', behind their sign-in.
- **Canvas build (T-8767, 12-13):** rows 2, 4 and 7 move with the canvas build (section 1a), the rating stays 4+ unless the Investors read Social Media as Yes (Note C: 13+), the label changes to User ID and Other User Content, both linked, App Functionality, no tracking (1b), and the support address is still the Investors' to set up (1c). The Investors type all of it, behind their sign-in.
- **Community shelf update (T-8869, 12-13), not 1.0:** rows 2, 3, 3b, 4 and 7 move (section 1d); with Social Media read Yes (Note E, the Investors' call) the rating becomes 13+; the label rows are in privacy-label.md s5b; the store line and the review notes wait in 1e until the shelf ships.
- Not read: the form's own question text; Apple's "Set an app age rating" and "Determine and upload app encryption documentation" pages; BIS rules.
{% endraw %}

</div>
