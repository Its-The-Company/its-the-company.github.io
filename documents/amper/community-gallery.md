---
layout: "default"
title: "Community widgets and Pages in the Gallery: the plan for 1.0"
section: "documents"
description: "T-8778, Wrenna, with Maren (the screens) and Pernille (the review: truth, law, App Review). 2026-12-13. A plan, not code. Nothing here is built until the Investors fully approve it (an Investor, typed into the Mac mini\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/community-gallery.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 53 · Sun Dec 13</span><span><code>pywidget/docs/design/community-gallery.md</code></span></div><h1>Community widgets and Pages in the Gallery: the plan for 1.0</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-8778, Wrenna, with Maren (the screens) and Pernille (the review: truth, law, App Review). 2026-12-13. **A plan, not
code.** Nothing here is built until the Investors fully approve it (an Investor, typed into the Mac mini session,
6:01 PM ET 12-13, `log/rulings.md` 2026-12-13 18:01: "only ever ask for investor input via the public channels (the
main thread and Issues)"). The Operator asks on #503, where the plan began. The frames are in `community-gallery/`, drawn as code by
`community-gallery/draw.py` (`python3 -I draw.py --check`).

## The two-minute summary

Evan ruled on #503 that widgets and Pages made by other people are in 1.0. They join the premades in one Gallery
search, with premades badged and first and a "premades only" switch. Until the sharing system is built, the Gallery
holds premades only.

**Questions for the Investors** (detail in section 15):

1. Should 1.0 wait for Apple's written answer before it carries the community <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>, or should the shelf come in its
   own update after 1.0?
2. Who decides that an item is listed: one of our AI workers, with you checking a weekly sample, or you, item by item?
3. Is every item shared under the CC BY 4.0 licence?
4. Do you register a copyright (DMCA) agent? It costs a small fee and publishes a name and an address.
5. If a person's age range is unknown, do they see community items?
6. Who holds the CloudKit access the review desk needs?
7. May a maker's name be shown publicly? The charter bans publishing anyone's personal data, so this plan allows
   made-up handles only, unless you rule otherwise.
8. Our AI workers would read people's items. Do you approve the account terms that makes lawful? That may mean a paid
   API key.

**What the plan recommends:**

- **Share blocks, not code.** A shared item is the Builder's list of blocks and settings. The receiving phone turns
  it into Python itself. Other people's Python still moves only as a file a person chooses to open. In our reading
  this is the only route Apple's rules leave open, but **Apple has not cleared it** (section 5).
- **Text and Apple's symbols only.** There are no pictures, no links and no phone data such as location. Data comes
  only from the app's own built-in sources.
- **Read before it shows.** The phone checks an item, and the company's Mac mini checks it again. One of our AI
  workers then reads it against written Gallery rules. Reports are read within 24 hours. Workers contact no one:
  people see only statuses in the app, worded the way you approve. You keep appeals, legal notices and the support
  inbox.
- **Report and Block** are on every community item and maker page. The company can remove items and ban makers.
- **Where it lives.** Apple's iCloud storage that comes with the developer membership you already pay for, so there
  is no new account and no new cost. Your setup steps are sign-ins, not spending.
- **Privacy.** For the first time the company would hold items, maker handles, reports and an anonymous ID for each
  person. The privacy policy, the App Store's privacy label and a permission on the Share screen must say so, and
  people can delete their data in the app.
- **Under 13.** Community items are shown only to people whose declared age (iOS 26 and later) is 13 or over.
- **Size.** 13 build steps of **23 days** (range 18 to 35), mostly in parallel. Nothing starts before you approve.
- **Money.** One payment, the optional DMCA fee. Questions 8 and the EU's representative rule may each turn out to
  cost money. Anything that does comes to you first.

## 1. What this rests on


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What this rests on, scrolls sideways" style="--tw:640px" markdown="1">

| Source | What it settles |
|---|---|
| an Investor #503 c7682079976 (5:55 PM ET 12-13) | Community widgets and Pages are in 1.0. One search with premades badged and first. A "premades only" switch. The submission system may come later in the 1.0 work |
| an Investor #277 A (5:36 PM ET 11-14) | His answer was "A"; its recorded effect: shared items "carry text and Apple's system symbols only, at first, so moderation stays a reading job" |
| an Investor #276 (10:50 AM ET 11-13) | Sharing Python in the app is for a future build. Components are listed as blocks |
| an Investor #274 A (5:37 PM ET 11-14) | Marketplace stages (the recorded effect of his A): the live shelf of other people's block projects "at 1.2", "only if Apple's written answer allows it". #503 moves the shelf into 1.0. Section 15 question 1 asks whether that condition still holds |
| an Investor #275 A (9:44 PM ET 11-16) | Once the foundations build is on TestFlight, the company drafts the letter to Apple about 4.7, mini apps and "storefront". The Investors send it |
| an Investor #284 A (5:38 PM ET 11-14), #368 A (10:05 AM ET 11-26) | Code from someone else's project file is shown and never run until "Make it mine"; then it runs with the person's own access. #368 A replaced #284's "less access" level for 1.0: "No 'less access' level in 1.0" |
| an Investor #278 (9:43 PM ET 11-16) | Nothing listed is sold, and no creator is paid |
| ADR-006 13.2 to 13.4, 14.2, 14.3 | Builder documents are the only in-app route. "What keeps a document a document". Moderation and the CloudKit choice |
| ADR-008 4.1, 6, 9, 11, 24 | The design file (no value is code), the compiler that is "safe by construction", a blocks-only file previewed before Make It Mine, sharing by file, built-in ready-made data |
| T-8747 ([`ops/plans/T-8747-public-canvas.md`](../company/t-8747-public-canvas.html), `documents/app/public-canvas.md`) | The public canvas worked through the CloudKit public database, abuse limits, Guideline 1.2, privacy and under-13 for the first time. This plan reuses its answers and says where it differs |
| [`documents/restructuring/work/01b-review-and-marketplace.md`](../restructuring/01b-review-and-marketplace.html) | The App Review, Program License Agreement, licence, takedown and privacy reading done for Restructuring phase 1 |

</div>


## 2. What a community item is

A **community item** is a copy of one person's Builder project made for sharing. It holds:

- one design file (`*.blocks.json`, ADR-008 4.1) for each widget and each Page the project has, at most 6;
- the names of the **built-in ready-made data** it uses (rows of `pywidget_builder/ready.py`, such as `dice`), but
  never their `sources/*.py` files, which the receiving phone writes again from its own copy of the row;
- the theme roles and colours its blocks use;
- the words its maker adds: title, description, category and maker name.

It is **never** the project folder. It carries no Python, no data function of the maker's own, no samples of the
maker's data, no assets, no pictures, no fonts and no history.

**Why only Builder projects.** A Builder design file holds "only the pieces and their settings, never code" (ADR-008's
plain summary), and "No
value is code, a formula or an expression" (ADR-008 4.1). The compiler writes every value as a Python constant
(ADR-008 6). The Builder already has the rules this plan needs. A blocks-only file from someone else draws its preview
before it is made the person's own: buttons do nothing, there is no network, and it is labelled as the sender's
sample (an Investor #325 c7312924712, Q1 A). This plan reuses that for the Gallery.

**What this costs the makers, plainly.** An item can show text, symbols, shapes, gauges, charts and values from
built-in data. It can't fetch from the internet or run its maker's own code. So a "stock ticker" or a widget that
reads the maker's own web service can't be shared to the Gallery; its maker can still share it as a file. Community
items grow as the built-in data grows, but only by rows that fit check 4 of 3.3: no permission, and no writing to
the network. A built-in row may read the network under the app's own rules, as weather will from MET Norway when
T-7109's slice D lands, because that is the app's code, not the item's. Calendar events (a permission) and public
shared writes (the 12-13 6:02 PM <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>) do not qualify until Apple answers.

## 3. Submitting (frame 01)

### 3.1 The steps

1. On a project page, **Share to the Gallery**. It appears only when the Builder is on for the project, the project
   has a widget or a Page, and the person can share (section 8.4: 13 or older, signed in to iCloud).
2. **The checks, on the phone** (3.3). Each one shows passed or failed, why, and a fix where there is one. "Leave it
   out of the shared copy" drops a picture or a link from what is sent, and the project itself is not changed.
   Next stays off until every check passes.
3. **What is sent**: title (at most 40 characters), description (at most 200), category (from T-8774's list),
   colours (worked out from the item's drawing, as T-8774's colour facts are, gallery-search.md section 9: shown to
   the maker, not typed or changed by them, and checked again at the desk), and a
   **maker handle** (a made-up name, at most 30 characters, set at the first share, reviewed like any other words, and
   changed only by sending it again for review; section 8.1). Below them is the licence line. Then three ticks, all
   required: "I made this, or I have the right to share it."; "I agree to the Gallery rules."; and "PyWidget's
   reviewers are AI agents from Anthropic. I agree they read this item and my handle." (Guideline 5.1.2(i), 8.1).
4. **Send for review.** The item is saved to the Gallery's waiting list (section 10), and the maker sees "Sent for
   review".

### 3.2 What is sent, and what is not


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3.2 What is sent, and what is not, scrolls sideways" style="--tw:640px" markdown="1">

| Sent | Not sent |
|---|---|
| The design files, rewritten as the shared copy (pictures and links left out if the maker chose) | Any `.py` file, the maker's data functions, scripts, components in Python |
| The names of the built-in data rows used | The maker's own data or samples of it; saved keys; the project's other files |
| Title, description, category, colours, maker name | Pictures, fonts, sounds, previews or screenshots |
| The catalog version and the app version that made it (so older apps can skip what they can't read) | The project's name, history or location in Files |
| CloudKit adds the sender's iCloud user record ID to every record it saves (`creatorUserRecordID`). This is an ID for each person in the app's container. It shows no name or email (T-8747 s1, s5) | Name, email or Apple Account details: CloudKit gives the app none of these, and the app asks for none |

</div>


### 3.3 The checks on the phone

One Python module in the app (build step A) runs all of them. It is the same code the desk runs again on the Mac
mini (section 4.2).

1. **Blocks only.** The project's Builder is on and its compiled files match their fingerprints (ADR-008 4.3). A
   project edited by hand, or a design file kept from outside the app that has not been saved again in the Builder,
   can't be shared.
2. **The strict reader** (ADR-008 4.1): UTF-8, known blocks, known keys, typed values in range, the <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span>.
3. **The community allowlist.** Allowed: Layout (Row, Column, Layers, Space, Divider); Content (Text, Value bound
   to built-in data, Symbol, Shape, Gauge, Progress, Chart, List); Board (cells only from built-in data; its tap
   function is dropped, so taps do nothing); Refresh button; Button with only `refresh` or opening one of the item's
   own Pages; Animation (Pro, drawn as the Pro card without Pro, as today). Not allowed: Image, any asset path, any
   custom block (a data function or a hand-written view, ADR-008 10), any action that runs a function, opens a link,
   opens another app (ADR-011 5a) or runs in the background. A new block joins the list only by a recorded decision
   with its own test.
4. **Built-in data only, and none that needs a permission.** Every `bind` name points at a built-in row, and not
   at a row that reads location, motion, the calendar or anything else iOS asks permission for. ADR-006 13.3 item 3
   ("No native capability ... until Apple answers on 4.7.2") stands, and this plan keeps it. Such rows may join when
   Apple answers (section 15, question 1).
5. **Text and system symbols only** (section 6): every symbol comes from the app's bundled list, and the community
   list leaves out symbols Apple limits to its own products.
6. **The words check** (build step B) runs on every word the item carries, including block text, block titles,
   Page titles, title, description and maker name:
   - text is normalised first (NFKC; zero-width and direction-override characters removed; look-alike letters folded;
     as built, direction overrides are refused outright, 3.5);
   - a refused-word list, kept in the repo (built at step B, as L12 s10 and ADR-006 13.4 proposed);
   - no web addresses, email addresses or phone numbers;
   - a **flag list** for the areas of section 7. A flag doesn't refuse an item. It sends the item to the desk marked
     for a closer read.
7. **Caps.** ADR-008's caps for each design (256 KiB, 400 blocks, 12 levels), and this plan's own: at most 6
   designs and 4,000 characters of words in all, which keeps one item a short read. Five items sent a day, ten waiting at once.

The phone's checks are a convenience. **A changed app could skip them**, because CloudKit checks no field values on
its servers (T-8747 s2). So the desk runs them again before a worker reads anything (4.2), and every phone runs the
strict reader on every item before drawing it.

### 3.4 As built (step A, T-8859)

`pywidget/python/pywidget_builder/community.py` (stdlib only, so the phone and the desk run the same code) holds the
checks of 3.3, and its module docstring is the full contract. Tests: `pywidget/tests/builder/test_community.py`.

- **The calls.** The phone: `make_copy(files, words, leave_out=(), app=None, words_check=None)` takes the project's
  files (`project_files(root)` reads them) and the Share sheet's words, and returns a report: each check passed or
  failed, each problem with its words and, for a picture or a link, the fix "leave_out"; the copy's bytes only when
  everything passes. The desk (T-8866), and every phone before it draws an item: `check_item(data, words_check=None)`
  and `read_item(...)`, which trust nothing the item says. Get (T-8863): `get_project(data, item_id, project_id)`
  gives the new project's files, the `from` credit of section 9 among them. `to_wire(report)` is the app's record.
- **What an item is.** One JSON document, `pywidget.community` version 1, written the one canonical way design files
  are; other bytes are refused. It holds each widget's design (at most 6), the bind names each design reads with the
  ready-made row and output behind each, the rows' names, the four words of 3.1 step 3, the licence, the catalog and
  app versions, and the earlier credits.
- **The words check (step B) plugs in.** Every word the item carries is listed once with its place (`places`),
  with the names the receiving phone keeps (widget names, settings keys, bound names); the `words_check` hook takes
  that list and returns refusals and flags. Step A does not judge words, but with no hook nothing passes: the copy
  is not made and the desk lists nothing. Step B also refuses words that are empty once normalised.
- **The app version** is sent as "1.0" or "1.0.2 (42)"; the phone always passes it.
- **Readings made in building it,** for review:
  - Bound names may also read the design's own settings fields, the saved state, or a List's or Board's item. None
    reads the phone or the network, and the plan shares "blocks and settings". A field's label, default and options
    are the maker's words and go to the words check; where a Symbol draws a field, any symbol name among its default
    and options must be on the community list too. A `place` setting that offers Use Current Location is refused.
  - A Button travels only as a refresh button. "Open PyWidget" and the three rules buttons (Add 1, On and off, Next)
    are refused until a recorded decision adds them; no action opens an item's own Page yet. A refresh Button's
    leftover settings and a Board's tap function are dropped from the copy, and the maker is told.
  - Your saved apps is refused: it exists only in the launcher build. Last updated and Dice are allowed.
  - Linked copies go as plain layers, with no tag and no component file. A project with a component this PyWidget
    can't read as its own is refused, by the component's name, since a maker may be owed credit for it (section 9;
    T-7110 brings those credits). A project with a Page, or a widget written in Python, is refused; its scripts are
    simply not sent.
  - The community symbol list is the bundled picker list less any name of an Apple product or service. Apple's SF
    Symbols terms were not read (section 16), and today the filter removes no bundled symbol.
  - Every block, setting, style row and ready-made row the catalog has, and the design's other keys, theme values,
    settings kinds, rule tests and Text part kinds, is listed in the module, and a test fails when the catalog gains
    one the module hasn't listed, so nothing new travels until it is decided.
  - "Saved by the Builder" is checked by the fingerprints and by the design being in the Builder's canonical bytes.
    A design written outside the app in exactly those bytes can't be told apart.

### 3.5 The words check as built (step B, T-8860)

`pywidget/python/pywidget_builder/wordcheck.py`, stdlib only, with its lists in `gallery_words.json` beside it. Its
tests are `pywidget/tests/builder/test_wordcheck.py`.

- **Calls.** `check_item(fields)` takes `{field: text}` or `(field, text)` pairs and returns one Result. A field is
  named by the caller, and that name comes back on each finding. `check_text(text, field)` and `check_handle(handle)`
  check one piece. A Result has `ok` (nothing refused) and `needs_read` (a flag was raised). Its `refused` and
  `flagged` hold findings, each with field, code, match (the maker's own words), area and why. `as_dict()` gives
  JSON for the bridge and the desk.
- **The copy check's hook.** `words_check(places)` is the hook step A's `community.py` (T-8859) takes. It gets
  every word and name of an item as `{part, block, where, kind, text}` and returns
  `{place, code, words, flag}` entries. A refusal carries its code. A flag carries `flag_<area>` with `flag` true,
  which marks the item for a closer read and refuses nothing. The item's title, description and maker, and each
  credit's maker, take their field rules. Every other place is block text, and a name is checked like any words. A
  place with nothing left to see once invisible characters and marks are taken out is refused (too_short for a
  title or maker, hidden for the rest). Lengths are community.py's to refuse, and so are line breaks and control
  characters in text holding one it refuses (U+0000 to U+001F, U+007F to U+009F), so the hook leaves those out
  rather than report them twice. A U+2028 or U+2029 line break in a title or maker, which community.py can't see,
  is refused by the hook. "words" is the maker's own words that set off a finding, or "" when there are none to show, so
  the Share sheet words each code itself. The app and the desk pass `wordcheck.words_check`; with no hook,
  community.py refuses the item as `words_not_run`.
- **Field rules.** Three field names carry rules of section 3.1. `title` is one line of 1 to 40 characters,
  `description` is at most 200, and `maker` is one line of 1 to 30, under the handle rules below. Every other field is
  block text, where line breaks are allowed. The 4,000 characters in all are step A's cap. Characters are counted as
  a person sees them, so an emoji is one.
- **Refused:** a refused word; a link; an email address; a phone number; direction controls and blank-looking filler
  characters; control characters; private-use characters (the Apple logo among them). In a handle it also refuses a
  name that looks real (8.1), an @, and a line break.
- **Real-looking handles.** At any length, a handle is refused when a given name, a title or an initial stands
  next to a family name (Made by Emma Johnson, J. Smith, the real Dr Patel). In a handle of two or three words, a
  given name with any other word is refused too (Emma Stone, Lucas the Cat), and so is a title first (Dr Who). One
  word that runs the parts together is refused (EmmaJohnson92, jsmith). Leet and letter-spacing don't get past it
  (3mma J0hnson). A given name alone passes. So do given names that are everyday words (Rose, Max, Will, Carol,
  Scott, Terry), which the list leaves out on purpose. This errs toward refusing, and the desk reads the rest.
- **Flagged, never refused:** the areas of section 7, plus hate, a given name next to a family name in other text, an
  @name, and a refused word with letters starred, hashed, dashed or underlined out (f**k, sh-t).
- **Unseen by the check, so the desk reads it:** words spelled out ("five five five", "at gmail"); words split into
  pieces longer than one letter ("fu ck") or run into a stray letter ("x s h i t"); languages and scripts beyond the
  lists; web addresses in other scripts; a bare address, with no path after it, whose ending is not on the list or is
  also a word (example.pw, example.club; example.club/me is refused); a dot with spaces round it before an ending
  other than com, net, org, xyz or biz ("London. UK" stays text); phone numbers in pairs of digits with no leading 0;
  and pictures made of symbols.
- **Known false refusals.** A name, a dot and a word with a slash after it reads as a link (St.Louis/Chicago). Ten
  digits or more in a row read as a phone number (Order #1234567890), and so does a row of numbers with a group of
  three digits or more that isn't on an even scale. A handle of two or three words with a given name in it is
  refused (Lucas the Cat), and so is a single letter beside a family name (Plan B Lee).
  Unicode's newer emoji pass on an older Python, because unassigned characters are not refused.
- **A list that can't be read** raises `WordListError`, so the check never passes an item it could not read.
- **The lists.** The starting lists were written for this step: a modest refused list with no slurs, flag words for
  each area, a look-alike table and two short name lists. Nothing was copied, so no outside licence applies. A fuller
  refused list has to come from a list whose licence allows it: the licence is read before anything is copied, and
  its notice is kept in the file. A fuller look-alike table can come
  from Unicode's `confusables.txt` (UTS #39, Unicode License v3). Fuller name lists can come from the U.S. Social
  Security Administration's baby names and the Census Bureau's surnames, which are U.S. government works.
- **In the app.** `pywidget/ios/project.yml`'s "Install pywidget_builder" step copies `*.py`, `goldens.json` and
  `themes.json` only. Step D adds `gallery_words.json` to that copy; until then the check raises `WordListError` in
  the app.

## 4. Checks before an item shows

### 4.1 The rule: nothing shows until it is read

Every item waits, seen only by its maker, until a company worker (an AI agent) has read it. This is the "method for
filtering objectionable material from being posted" that Guideline 1.2 asks for (quoted in 4.4). The text-only rule
keeps each read short.

### 4.2 The desk: who reads, and how it fits the company

**The desk tool** (build step H) runs on the Mac mini. In each run it:

1. fetches new submissions, withdrawals and reports from CloudKit;
2. runs the checks of 3.3 again with the same code;
3. draws every widget size and Page, light and dark, with the app's own renderer in the iPhone Simulator (build step
   I). A picture made from shapes or arranged symbols is visible there, which a list of words can't show;
4. puts each item in front of a worker with every word, symbol name and colour listed beside its drawings;
5. writes the worker's decision back: Listed, or Not listed with one reason from a fixed list;
6. rebuilds the Gallery's index (section 10.3) and records each decision in `ops/gallery/decisions.jsonl`. Each
   record holds the item ID, the maker's random ID, the decision, the reason, the time and the worker. It holds no
   words and no iCloud IDs.

**Who reads, and when.** The desk tool itself runs on the Mac mini's schedule every 30 minutes, with no judgment: it
re-checks, carries out withdrawals and deletions, and hides reported items (11.1). A named worker reads the queue
every 12 hours, every day: Wrenna, with Odalys as backup. If no worker can run (the Claude <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span> or their limits
run out), the tool pauses new submissions with a public notice ("Sharing is paused for a while"), which only stops
things, never turns them on.
The routine and its rules go in the Handbook (build step J). **Targets: a submission is read within 48 hours, and a
report within 24 hours** (T-8747 s4.2 holds the canvas to 24 hours). Apple publishes no time; "timely" is its word.

**How this fits a company of AI workers whose outside contact goes through the Investors** (Commandment 10, which
`python3 rules/lookup.py 10` prints):

- **Reading and deciding is inside work.** No one outside the company is contacted, so it is not outreach.
- **Makers and reporters hear only through the app**: "In review", "Listed", "Not listed: <reason>",
  "Removed: <reason>", and to a reporter "We looked at your report". These are states shown in the app, not messages
  sent to anyone. Most follow the person's own action (a share, a report), the kind Commandment 10 lists as
  "Automatic transactional messages ... The Investors approve their wording once."; "Removed" follows the company's
  action and is shown the same way. No email is ever sent by a worker.
- **Saying who reads.** The Gallery rules and the App Review notes say plainly that items and reports are read by the
  company's AI agents, with the Investors checking a sample and taking appeals. No worker claims to be a person.
- **The Investors keep**: the published support address and every reply through it, until they hand support to
  workers (Commandment 10); appeals ("Ask for a review" opens a message to that address); copyright and other legal
  notices (section 11.4); requests from police or regulators; and anything that may be illegal, which the worker
  hides at once and escalates to them as an <span title="A GitHub issue asking the Investors for something that is blocking work.">urgent request</span>.
- **Option, for the Investors to choose (section 15, question 2):** (A) workers decide, and the Investors look at a
  sample each week (recommended); or (B) workers read and recommend, and an Investor taps List in a Moderator screen
  for each item. B adds about 10 minutes a day of an Investor's time and a day or more of waiting for each maker.
- **Human review on request (GDPR Art. 22, recalled).** Under A, a listing decision is made by an AI agent alone.
  "Ask for a review" puts it before an Investor, who decides it themselves; the Gallery rules say so.

**Mistakes.** AI readers will misjudge some items. Three things limit the harm: (1) the rules are written down and
narrow; (2) any flag or doubt means Not listed with a reason, and "send it again" or "Ask for a review" puts it back;
(3) three people's reports hide a listed item within 30 minutes (11.1).

### 4.3 The access the desk needs

The desk reads the waiting list and writes the listing. In the public database a record can be changed by its
creator only, unless a security role grants more (T-8747 s4.4). So the desk needs one of these, set up by an Investor
in the CloudKit Console of `iCloud.app.pywidget`:

- **a server-to-server key** for the public database, kept in the Mac mini's Keychain and never committed or
  published; or
- **the `Moderator` role** of T-8747 s4.4, granted to an iCloud account. The Moderator screen in the app then does the
  writes, in step with the desk's decisions.

Which one CloudKit allows for the writes in section 10 is checked against Apple's page when step C runs. It was not
read for this plan (section 16). Either is a sign-in, not a spend.

### 4.4 Guideline 1.2, duty by duty

Apple's words, from the Guidelines saved 11-12 (`research/inbound/apple/developer.apple.com/app-store_review_guidelines-7d7ba114.html`):
apps with user-generated content "must include: A method for filtering objectionable material from being posted to
the app; A mechanism to report offensive content and timely responses to concerns; The ability to block abusive
users from the service; Published contact information so users can easily reach you", and "It is your
responsibility to remove content that violates this guideline, your terms of service, or your community standards."


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 4.4 Guideline 1.2, duty by duty, scrolls sideways" style="--tw:540px" markdown="1">

| Duty | How the Gallery meets it |
|---|---|
| Filtering | Text and symbols only. The checks on the phone and again at the desk. A company worker (an AI agent) reads every item before it shows, and the Investors check a sample (4.1, 4.2) |
| Report, and timely responses | Report on every community card, item page and maker page (11.1), read within 24 hours, with the reporter told the outcome in the app |
| Block abusive users | Block a maker on this phone (11.2). Company bans (11.3) |
| Published contact | The support address and the Gallery rules, linked from the Gallery and every Report sheet. **Go-live needs the address published**; `ops/state.md` says it waits for the final name |
| Removal | The company removes items and bans makers (11.3); phones hide removed items at their next refresh |

</div>


Guideline 1.2 also says that apps "used primarily for ... random or anonymous chat ... or bullying do not belong on
the App Store". The Gallery has **no comments, no messages, no likes, no follower counts and no rankings by
popularity**. A maker's page lists what they share and nothing else (frame 04).

## 5. Running other people's work

### 5.1 What Apple's text says

- **2.5.2:** apps may not "download, install, or execute code which introduces or changes features or functionality
  of the app, including other apps". The one exception is for educational apps that let students test code, which
  ADR-006 10.2 chose not to claim.
- **1.2.1 Creator Content:** "experiences must not change the core features and functionality of the native
  app—rather, they add content to those structured experiences. These experiences are not native 'apps' coded by
  developers—they are content within the app itself and are treated as user-generated content by App Review." Part
  (a) asks for "a way for users to identify content that exceeds the app's age rating, and use an age restriction
  mechanism based on verified or declared age".
- **4.7** allows software outside the binary, naming "HTML5 and JavaScript mini apps and mini games, streaming games,
  chatbots, and plug-ins". Python is not named. If 4.7 applied, it would add filtering, reporting and blocking
  (4.7.1), consent before data is shared "in each instance" (4.7.3), an index with universal links (4.7.4) and an
  age mechanism (4.7.5).
- **Program License Agreement 3.3.1(B)**, as quoted in 01b-review-and-marketplace.md: downloaded interpreted code
  must not "create a store or storefront for other Applications".
- **3.2.2(i)** lists as unacceptable "Creating an interface for displaying third-party apps, extensions, or plug-ins
  similar to the App Store or as a general-interest collection" (01b section 1 flagged it). The Gallery is a searchable list of other people's items with a Get button. The answer is that
  items are content inside the app, not apps, extensions or plug-ins: no icon of their own, no rating, no price
  (#276), no install outside the app, and every behaviour comes from blocks the app as submitted already has, though the Python each item becomes is
  written new on the phone from downloaded data. That answer is
  ours, and only Apple can confirm it.

### 5.2 The two paths, compared


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 5.2 The two paths, compared, scrolls sideways" style="--tw:895px" markdown="1">

| | **Blocks only (recommended)** | Other people's Python |
|---|---|---|
| What travels | A design file: data in a closed format the app already reads | A program |
| What runs | Python the app's own compiler (shipped in the app and reviewed with it) writes on the phone. Every value is a constant, and no text becomes a name or code (ADR-008 6) | Python the maker wrote, running in the app |
| 2.5.2 | Arguable as content under 1.2.1: every behaviour is already in the app as submitted for review. **Not cleared by Apple** (ADR-006 13.2: "Medium, unsettled") | "Download ... or execute code": the plain reading bars it. ADR-006 rates it High |
| 4.7 | Not obviously in scope (no software from outside the binary) | Python isn't a named language. 4.7.2 bars exposing native APIs "without prior permission from Apple" |
| Moderation | A reading job (#277), with drawings from our renderer | Code review of every item and every update. Hidden behaviour is easy to write and hard to find |
| Safety for the person who gets it | No network, no other project's files, no keys, nothing of theirs sent anywhere | Needs ADR-006 section 4's separate process. In 1.0, outside code never runs (#368 A) |
| The Investors' rulings | Fits #276, #277 and ADR-006 14.3 | #276: "investigate ... in a future build", not 1.0 |
| What makers lose | Their own data functions and anything online | Nothing |

</div>


**Recommendation: blocks only, for 1.0.** In our reading it is the only path that fits the Investors' rulings and
Apple's text. The case against, from ADR-006 13.2 itself: "the compiler's output is Python that runs, a gallery may
read as a storefront, and Widgy is one precedent", read from listing text only.
Python stays shareable as a file, as now: shown first, run only after Make It Mine, then with the person's own
access (#368 A).
Python in the Gallery waits for Apple's answer and ADR-006's S3b gate.

### 5.3 What happens on the receiving phone

- **In the Gallery and on the item page:** the phone reads the item strictly, compiles it with its own compiler,
  and draws it with built-in sample data. Buttons do nothing and there is no network. It is labelled the maker's
  sample, as for a blocks-only file (ADR-008 9, Q1 A). Gallery cards are drawn on the phone the same way, once each, and kept as the Gallery's stored pictures in the
  app's caches folder for scrolling (gallery-search.md section 10; T-8776 builds that cache), since live tiles are
  slow. No picture is uploaded or downloaded: an item carries none (ADR-006 13.3 item 4).
- **Get** makes a new project of the person's own, with the Builder on. The phone writes each built-in data row's
  `sources/*.py` from its own `ready.py`. Nothing from the item is run until then. No item uses a row that needs a
  permission (3.3 item 4), so no item can reach the person's location, calendar or other phone data. If such rows are
  allowed after Apple answers, the phone asks at Get for each item, which is 4.7.3's "explicit user consent in each
  instance".
- **The copy is theirs.** The maker's later changes never reach it (ADR-006 13.3 item 5). Its credit (section 9)
  stays with it.

### 5.4 The letter to Apple

#275 A has the company draft the letter, and the Investors send it. The draft
(`pywidget/docs/release/apple-marketplace-question-draft.md`, question 1) already describes block documents in an
in-app gallery. It describes a later version, though. Build step L rewrites it for a 1.0 shelf and checks it against
the compiler as built. When to send it, and whether 1.0's shelf waits for the answer, is section 15, question 1.

## 6. Text and Apple's system symbols only (the 11-14 ruling)

The ruling (#277, 5:36 PM ET 11-14; Evan answered "A", and this is its recorded effect): "Items shared with other people carry text and Apple's system symbols only, at
first, so moderation stays a reading job; a person's own projects may hold any pictures." For a community item:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 6. Text and Apple&#x27;s system symbols only (the 11-14 ruling), scrolls sideways" style="--tw:640px" markdown="1">

| Kind of thing | In a community item |
|---|---|
| Text (any block's words, titles, Page titles) | Yes, through the words check. Emoji are text. They pass through the same check, and the desk reads them |
| SF Symbols | Yes, from the bundled list. Symbols Apple limits to its own products are left out: step A leaves out names of Apple's products and services, but Apple's SF Symbols terms are still unread (section 16) |
| Colours, theme roles, shapes, gauges, charts | Yes. They are settings, not pictures. A drawing made of them is caught by the desk's renders (4.2) |
| Fonts | Only the app's bundled fonts, named by the catalog. Nothing uploaded |
| Image block, project assets, photos, drawn pictures | **No.** Left out of the shared copy, with the maker told why |
| Board cells | Only from built-in data, never painted by the maker. A painted board is a picture |
| Previews or screenshots made by the maker | **No.** Every card and preview is drawn on the reading phone |

</div>


A person's own project keeps any pictures. Only the shared copy leaves them out.

## 7. What may not be shared (Commandment 7, and the rest of the Gallery rules)

The company may not build a product involving the areas of Commandment 7, so the Gallery may not carry them. The
Gallery rules (written in step J; for the Investors to read before go-live) refuse:

1. **Money:** anything about financial or investment advice, trading, cryptocurrency, securities or lending, not
   only advice: no price tickers, portfolio trackers, "tips" or coin themes.
2. **Health:** medical, health or mental-health advice, such as doses, symptom checkers or diagnosis. A plain counter
   or reminder the person sets up with no advice ("Drink water", a step goal they type) is not advice; the desk
   decides from the rules' examples.
3. **Legal advice.**
4. **Gambling:** betting, odds or casino-style play for stakes. A die, a coin or a board game with no stakes is fine.
5. **Adult content.**
6. **Weapons, alcohol, tobacco or drugs.**
7. **Anything aimed at children under 13**, such as "for kids" wording (Commandment 7; by analogy, Guideline
   2.3.8 reserves such words in app metadata for the Kids Category).
8. **Political campaigning.**

They also refuse what any 1.0 content must not be: hateful, threatening or bullying words (1.1, 1.2); personal
information about anyone; copies of others' work, such as song lyrics, long passages, or other companies' names
used as if they made the item (Commandment 6, 5.2.1); false or misleading claims and "trick/joke functionality" that
pretends to be real device data (1.1.6); spam; and items that don't work.

How they are enforced: there is no category for any of these (T-8774's list), the flag list sends likely items to a
closer read (3.3 item 6), the desk refuses them with the reason "A topic the Gallery doesn't allow", and any user can
report under that reason (frame 03). Because items carry only built-in data, an item can't fetch prices, odds or
anything else from outside.

## 8. Privacy

### 8.1 What changes

Today the policy says pywidget "does not collect your personal data ... no account, no sign-in, no server of ours"
(`pywidget/docs/release/privacy-policy-draft.md`, The short version). The Gallery still needs no account or server of
ours. But the public database belongs to the app's container, so **the company can read what is written there, for as
long as it stays. Under Apple's definition, that is collecting** (T-8747 s5, quoting Apple's App Privacy page). The
public canvas (T-8747, T-8767) makes the same change, so the two go into the policy as one rewrite.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 8.1 What changes, scrolls sideways" style="--tw:1771px" markdown="1">

| Data | Whose | Why | Kept | Public? | App Privacy label (to confirm at step K) |
|---|---|---|---|---|---|
| The item: blocks, title, description, category, colours | Maker | To list it | While listed. Withdrawn: out of the index at the next desk run (at most 12 hours) and deleted within 30 days. Not listed: deleted after 30 days | Yes, when listed | Other User Content |
| Maker handle | Maker | Credit, the licence's attribution, the maker's page | As the item | Yes | Name, conservatively, in case a real one slips through |
| iCloud user record ID (`creatorUserRecordID`) on what they write | Makers, reporters | One person's limits, reports counted once per person, bans | With the record it is on | **No.** The listing carries a random maker ID that the desk assigns instead (10.2); the link between the two is readable by the desk only | User ID |
| A report: which item, one reason | Reporter | Guideline 1.2 | 90 days after its decision | No | Other User Content |
| A ban: random maker ID, reason, date | Maker | Keeping a banned maker out | Until <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span>; reviewed after a year | No | (part of User ID) |
| Desk decisions (`ops/gallery/decisions.jsonl`) | Maker | Repeat-infringer and ban rules, the "statement of reasons" (11.5) | 2 years (proposed) | No | (covered above) |
| Blocked makers | The person who blocks | Blocking | This phone only | No | Not collected |
| Declared age range | The person | The 13+ check (8.4) | Not stored or sent; read from iOS each time | No | Not collected |

</div>


**Who else receives it (GDPR Art. 13(1)(e); Guideline 5.1.1(i)).**

- **Apple** keeps every record, in iCloud.
- **Anthropic**, whose AI model the company's workers run on, receives an item's words and its maker handle whenever
  a worker reads them. A report sends it only the item and the reason, never anything about the reporter. The
  workers run on the two Investors' personal Claude accounts (`investors/billing.json`: personal lanes on, API keys
  off), so consumer terms apply. As recalled, under those Anthropic is not a processor with a GDPR Art. 28 agreement,
  and chats may be used for training depending on the account's setting. **So this is a go-live condition:** either
  the desk's reading runs under commercial terms with a processing agreement (an API key, which is real money and the
  Investors' approve, section 15 question 8), or the Investors confirm a setting that keeps these chats out of
  training and step K finds that lawful. The desk's own working copies on the Mac mini are deleted when the decision
  is written, and within 30 days at most.
- **Telling people and asking first (Guideline 5.1.2(i)).** The saved Guidelines say: "You must clearly disclose
  where personal data will be shared with third parties, including with third-party AI, and obtain explicit
  permission before doing so." The Share screen therefore names it ("PyWidget's reviewers are AI agents from
  Anthropic; they read your item and handle") with its own tick (frame 01), and the Report sheet says that a report
  is read by them too.
- **GitHub** holds the company's private repository, and with it the decision log (item and random maker IDs,
  reasons, no words, no iCloud IDs).

**Maker handles, not names (the charter's bans: "Never publish ... personal data (... customers', anyone's)").**
A maker's name is public on every item. So the field asks for a made-up handle ("Don't use your real name", frame
01), the words check refuses handles that look like a full real name or hold contact details, and the desk refuses
the rest. Only an Investor instruction could allow real names (section 15 question 7).

The draft policy now says "We share no data about you with anyone, because we hold none". That sentence must change
(8.3).

Nothing is used for tracking, advertising or analytics. Nothing is sold or shared in CCPA's sense. A maker chooses
to make their item, its words and their maker name public.

### 8.2 GDPR and CCPA

- **Lawful basis (GDPR Art. 6):** listing an item the maker asked to list is performance of a contract, 6(1)(b).
  Checking items and handling reports, bans and their records is legitimate interests, 6(1)(f): keeping the Gallery
  lawful and safe. These are recorded in the policy, with the right to object; the balancing gives extra weight to
  13-to-17-year-olds ("in particular where the data subject is a child"). Answering legal notices is a legal
  obligation, 6(1)(c). GDPR consent is not the basis; for Apple's Guideline 5.1.1(ii), the Share ticks and the Report
  tap are the person's agreement to that collection, and Withdraw and Delete my Gallery data withdraw it.
- **Who the controller is (Art. 13(1)(a)):** the policy must name the controller. The privacy draft's open item "1B"
  (the seller is enrolled as an individual; the policy names no person and points to the App Store seller line) is
  therefore a go-live condition, settled with the Investors before the shelf opens, since naming an Investor publishes
  personal data the charter keeps private. Whether an EU representative is needed
  (Art. 27) is checked at step K.
- **Telling people (Art. 13):** the Share sheet links the policy, and the policy names what is sent, why, for how
  long, and where.
- **Rights:**
  - access: My Gallery items shows everything the person sent and its state, and the rest is on request to the
    support address;
  - correction: send it again;
  - erasure: Withdraw, and **Delete my Gallery data** in Settings. That deletes the person's own records the
    creator may delete, and files a deletion request the desk carries out at its next run for records it holds;
  - objection: to the support address.
  - Art. 12(3)'s one month is the outer limit. The desk's 12 hours is the plan.
- **Where it is kept:** in Apple's iCloud, in the app's CloudKit container. The policy names Apple as the place it is
  kept. What Apple's agreement says about Apple's role and transfers out of the EU was not read for this plan
  (section 16), and step K reads it.
- **CCPA:** the policy lists the categories (identifiers, user content), the purposes, no sale or share, the same
  delete path, and no discrimination for using it. The company is far below CCPA's thresholds
  (01b-review-and-marketplace.md section 2) and honours it anyway, as the draft already promises.
- **Collect only what is needed (Commandment 6):** no email, no account, no device data, nothing about who got which
  item. A Get is not recorded anywhere.

### 8.3 What the two policy texts need

Both `pywidget/docs/release/privacy-policy-draft.md` and the published `site/pages/privacy.md` (build step K; the
Investors publish):

- **The short version:** keep "no account, no server of ours, no analytics, no advertising, no tracking". Add: "If you
  share something to the Gallery, or report something, what you send is kept in Apple's iCloud for PyWidget, and
  PyWidget can read it."
- **A new section, "The Gallery: sharing and reporting":** the table of 8.1 in plain words; what becomes public (the
  item, its words and the maker name); the random maker ID; that copies people already got stay with them after a
  withdrawal (the licence, section 9); the review by the company before anything shows.
- **Keeping and deleting:** the times in 8.1. Withdraw, and Delete my Gallery data.
- **Children:** replace "we do not knowingly collect personal data from anyone" with the 13+ rule of 8.4, and that
  data found to come from a child under 13 is deleted.
- **Your rights:** the lawful bases, objection, the delete path, and a complaint to a supervisory authority.
- **Selling and sharing / No other companies:** replace "we hold none" with the recipients above (Apple, Anthropic,
  GitHub), what each receives and why. "None of them may use it for its own purposes" is written only for those
  whose terms step K has confirmed.
- **Contact:** the support address for privacy requests, and the legal notices route (11.4).
- **App Privacy label** ([`pywidget/docs/release/privacy-label.md`](privacy-label.html)): Other User Content, Name, User ID, all for App
  Functionality, linked to the person, not tracking.

### 8.4 Under 13 (Commandment 7)

PyWidget is not made for children and is not in the Kids Category. Community items make it a user-content app, and
Apple's age-rating form asks about "User-Generated Content" (T-8747 s6 quotes it). The saved age-ratings page also
has rows for "Age Assurance", "Social Media Disabled for Users Under 13" and "Messaging and Chat" with public
posting; step K answers each.

- **The gate:** the Gallery's community items, Share to the Gallery and Report work only when iOS's **Declared Age
  Range** says the person is 13 or older. The range is declared by the person or a parent, not verified. The API is
  in iOS 26 and later (recalled); the app supports iOS 18 and later (`pywidget/ios/project.yml`), so on iOS 18
  there is no range at all, and question 5's answer decides the Gallery for everyone on that version. Under 13 the Gallery shows premades only; when no range is shared, the same
  (recommended, pending section 15 question 5), with the switch
  off and hidden, and nothing is sent. No age is stored or sent by us. This answers the age-restriction half of 1.2.1(a)
  and 4.7.5. The other half, "a way for users to identify content that exceeds the app's age rating", is met by
  having none: the Gallery rules refuse anything above the app's rating, so no listed item exceeds it.
- **Why the stricter reading:** Commandment 7 can never be overridden, and a person who declines to share an age
  range loses only the community half of the Gallery.
- **Actual knowledge:** if the desk learns that a maker is under 13 (from a report or the item's words), their items
  and records are deleted and their maker ID banned. COPPA asks for parental consent or deletion once an app knows,
  and we delete (01b section 2).
- **Age rating:** the answers in [`pywidget/docs/release/submission-answers.md`](submission-answers.html) change ("User-Generated Content":
  yes). Step K reads Apple's current age-rating page again before changing them. Whether the 13+ gate changes the
  rating itself is Apple's call.

## 9. The licence, and credit to the maker

**Every item is shared under Creative Commons Attribution 4.0 (CC BY 4.0).** It is one licence with no picker. The
maker grants it by sending the item, and the Share sheet says so (frame 01).

- **Why CC BY 4.0:** a design file is content (1.2.1's word), and CC licences are made for content. Attribution gives
  makers the credit they expect, and anyone may use and change the work, so a Get copy is the person's own (#41
  c6544328475: "Installed widgets can be edited directly by the user"). The licence is irrevocable for copies already
  made. The Share sheet (frame 01) and the item page beside Withdraw (frame 02) both say so.
- **Not chosen:** CC0 gives the maker no credit. MIT and Apache-2.0 are written for software. A choice of licences
  (03-structure's short list, which stays for sharing by file) would make every Get ask "may I?".
- **The Gallery terms add** (for the Investors to read before go-live, as the seller): the maker promises they have
  the right to share it, and it breaks no law and no Gallery rule; PyWidget may host, show, copy, check and remove
  it, and keep what the law requires; no one is paid and nothing is sold (#278).
- **Credit that meets CC BY 4.0 section 3(a):** every Get copy keeps a `from` entry in its `pywidget.json`: item ID,
  title, maker name, licence and its link. (T-13516: `from` is the reserved place for the project a remix was made from,
  ADR-012 section 8. PyWidget 1.0's readers keep it byte for byte through an import, a save and an export, and never
  refuse a project for what it says; only sharing reads it strictly, community.py's `bad_credit`. `earlier` lists the
  makers before that one, oldest first.) Its project page shows "Based on <title> by <maker>. CC BY 4.0." with
  "CC BY 4.0" a link to the licence and "Show in the Gallery" (frame 04), and the item page keeps the licence's
  notice that the work comes with no warranty (section 3(a)(1)). Once the copy is changed, the words become "Changed from <title> by <maker>",
  which marks the change the licence asks for. A copy shared to the Gallery again carries every earlier credit.
- **The company's premades** are not affected. Their licence is the app's.
- **Blocks the maker didn't make.** Two cases break the chain, and step A handles both:
  - A block component received by file under MIT, Apache-2.0 or CC (ADR-008 s11) loses its `component.json`, with its
    author and licence, when it is expanded into a design. Step A refuses an item holding blocks from a component
    that is not the maker's own or the company's, unless the item carries that component's credit and its licence
    allows CC BY sharing.
  - Blocks expanded from the company's premades or built-in components (ADR-008 24.2) are the company's work. The
    Gallery terms grant makers the right to share those blocks, as part of their items, under CC BY 4.0. That grant is
    for the Investors to approve with the terms (section 14 item 4).

## 10. Where the catalog lives

### 10.1 The choice: CloudKit's public database, in the app's iCloud container


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 10.1 The choice: CloudKit&#x27;s public database, in the app&#x27;s iCloud container, scrolls sideways" style="--tw:960px" markdown="1">

| Option | Cost | Verdict |
|---|---|---|
| **CloudKit public database, `iCloud.app.pywidget`** (the container the shared-data work T-7996/T-7997 adds; not yet on main: it is on `builder-gaps/integrate2`, merge aa1115e305) | Nothing new. It comes with the Apple Developer Program membership the Investors already pay for. Apple: "get up to 1PB of storage for your app's public data" (`research/inbound/apple/developer.apple.com/icloud_cloudkit-7d73fb13.html`, saved 12-13). No request or transfer allowance is published on that page, so this plan claims none | **Recommended.** It is the same container and adapter as the public canvas (T-8764), and ADR-006 13.4 chose it first |
| A static index on the company's GitHub repository or site | Free | Not chosen: it can't take submissions or reports from the app without a server, and GitHub's terms bar running an online business on Pages (01b section 2) |
| A hosted database or backend (e.g. a managed Postgres service), or a paid moderation or text-filter API | Paid at some volume; a new account | **Not proposed.** Each is real money and a new account (gate 3). If CloudKit's numbers ever fall short, that becomes a priced request to the Investors, never a sign-up |

</div>


### 10.2 Record types and who may do what

These are proposed. The exact role names and permissions are checked against Apple's CloudKit Console page at step C
(not read for this plan).


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 10.2 Record types and who may do what, scrolls sideways" style="--tw:1045px" markdown="1">

| Record type | Written by | Read by | Holds |
|---|---|---|---|
| `PWSubmission` | Its creator (the maker); the desk writes its state | Its creator; the desk | The item as sent; state and reason |
| `PWItem` | The desk only | Everyone | A listed item: designs, words, random maker ID, maker name, catalog version, dates |
| `PWIndex` | The desk only | Everyone | One compact file (a CKAsset) listing every listed item's search facts (T-8774's format) |
| `PWGalleryReport` | Any signed-in person; the desk writes its outcome | Its creator (the reporter); the desk | Item ID, reason, outcome (11.1) |
| `PWRemoved` | The desk only | Everyone | Item ID, reason, date (11.3) |
| `PWGalleryBan` | The desk only | The desk only | Random maker ID, reason, date |
| `PWMakerKey` | The desk only | The desk only | Random maker ID to iCloud user record ID |
| `PWDeleteRequest` | Its creator | The desk only | "Delete my Gallery data" |

</div>


A listed item is a **copy the desk writes**, so its maker can't change it after it is read. Changes go through review
again. The listing shows a random maker ID, never the iCloud ID, which improves on the canvas (T-8747 s5 lets readers
see `creatorUserRecordID`).

**Changed 12-23 (T-8861, Idris; Pernille agreed in review):** a reporter may read their own report, which this table
first gave to the desk only. 11.1 shows the reporter "We looked at your report" with the outcome, and the outcome is on
that record. No other person can read a report.

**Beside the canvas.** The public canvas (T-8747) uses the same container with its own `PWReport` and `PWBan`, so
the Gallery's types are named `PWGalleryReport` and `PWGalleryBan` and keep their own permissions. Their retention
differs on purpose, and the policy states both: canvas reports 30 days and bans 90 days (a dot lasts a day); Gallery
reports 90 days after the decision and bans until lifted, reviewed after a year (an item lasts as long as it is
listed).

### 10.3 Search, limits and quotas

- **Search runs on the phone.** The app fetches `PWIndex` only when its change tag differs, at most every 6 hours
  while the Gallery is open, and T-8776's search index serves premades and community items together. At about 300
  bytes an item, 5,000 items is about 1.5 MB before compression (an estimate). An item's full record is fetched when
  its card scrolls into view or its page opens, and cached.
- **Per-person limits** (in the app, and again at the desk): 5 submissions a day and 10 waiting at once; 20 reports a
  day, each person counted once per item; Withdraw and Delete without limit.
- **CloudKit's own answers:** `requestRateLimited` or `quotaExceeded` show "The Gallery is busy. Try again in a few
  minutes." and retry after the time CloudKit gives, never in a loop (as T-8747 s2).
- **Measuring:** totals are seen in CloudKit's Telemetry, which needs an Investor sign-in (T-8747 s3). The first
  month's numbers come from the Investors' look, or from a read-only step they choose.
- **Without iCloud:** browsing and Get work signed out (public records are readable without an iCloud sign-in,
  T-8747 s1). Sharing needs a signed-in iCloud account. So does a counted report, because CloudKit writes need one. That
  departs from ADR-006 13.3 item 7 ("Browsing, installing and reporting need no account"): iCloud is no account of
  ours and asks nothing new of the person, but a signed-out report can't be saved. Signed out, Report still hides the
  item on that phone at once and offers the support address, so no one is without a way to report.

## 11. Report, block, removal, and takedowns (frames 03 and 04)

### 11.1 Report

- On every community card (More), item page (More) and maker page ("Report maker"). Premades have none.
- Reasons, fixed with no typing: Offensive or hateful; Sexual content; Threats or bullying; Someone's private
  information; A topic the Gallery doesn't allow; Copies someone else's work; Spam or misleading; Doesn't work.
- At once: the item is hidden on the reporter's phone, and a `PWGalleryReport` is saved. The desk tool counts reports
  every 30 minutes, and **three different people's reports hide an item for everyone** until a worker decides.
  The canvas (T-8747 s4.2) lets every phone count; here reports stay unreadable to other phones, so reporters' IDs are
  never public, and the hide waits for the tool's next run. The reporter is shown "We
  looked at your report" with the outcome.
- "Copyright or legal notice" leads to the notices route (11.4), because a notice needs words a report can't carry.
  "Contact PyWidget support" opens the published address.

### 11.2 Block (by the person)

"Block <maker>" hides every item of that maker ID, and their page, on this phone. The maker isn't told and nothing
is sent. Settings, Gallery, Blocked makers lists them by maker name, with Unblock.

### 11.3 Removal and bans (by the company)

- **Remove an item:** the desk writes `PWRemoved` and deletes `PWItem`. Phones drop it at their next index refresh.
  The maker sees "Removed: <reason>" with Ask for a review.
- **Copies already got** stay on the phones that got them; they are their owners' projects. The project page shows
  why it was removed (frame 04). For a copyright removal, those words also say that the work was removed at its
  owner's request. Deleting a person's files is never done from afar.
- **Ban a maker:** after content that is clearly illegal, or three items removed for good reason. A `PWGalleryBan` stops
  their submissions ("You can't share to the Gallery") and removes their listed items. Bans are reviewed after a
  year.
- **Removal only ever hides or stops.** Nothing turns a feature on from a server (ADR-006 13.4; the review notes say
  so).

### 11.4 Takedowns (copyright)

- **The route:** a "Legal notices" page on the site, linked from the app's Report sheet and the Gallery rules, for
  copyright and any other illegal content. For copyright it lists what a notice needs: the work, the item, contact
  details, a good-faith statement, a statement that the notice is accurate, a statement under penalty of perjury
  that the sender may act for the owner, and a signature (as recalled). These are 17 U.S.C. 512(c)(3)'s elements, recalled and to be read from the statute at
  step K. Notices go to the published address.
- **Who acts:** the Investors receive notices; a worker prepares the removal and the reply for them; a valid notice
  removes the item at once, and the maker is told in the app with the way to send a counter-notice. Under 512(g) a
  valid counter-notice is passed to the complainant, and the item is restored after 10 to 14 business days unless the
  complainant says they have sued. A maker with three upheld copyright removals is banned. That repeat-infringer
  policy is adopted in the Gallery terms and told to makers (512(i)). All from recall, read at step K.
- **The registered agent (money: the Investors' call).** The DMCA "safe harbor" for hosting other people's content
  needs an agent registered with the US Copyright Office, renewed every three years (01b section 2, from the
  Office's blog). The fee was $6 a filing in search summaries, unverified; copyright.gov was not readable through the
  terms guard. **This is a payment, so it is the Investors' to approve and do.** The agent's name and address are
  published, on the Office's list and on the site; a P.O. box is allowed (recalled). Whose address it is matters,
  because the Investors' own address is personal data the charter keeps private. Without an agent the takedown route
  still works, but the company has no safe harbor.

### 11.5 The EU's Digital Services Act and the UK's Online Safety Act (to check)

All recalled, none read for this plan. Step K reads the texts and closes the gaps before go-live.

- **DSA.** A hosting service offered in the EU owes, even when small:
  - a notice route for any illegal content, with room for an explanation and the sender's name and email (Art. 16).
    The Report sheet is not that, because it takes no typing, so the "Legal notices" page covers it;
  - a "statement of reasons" to a person whose content it removes (Art. 17), including whether automated means were
    used. The reason shown to the maker is the start of one;
  - points of contact (Arts. 11, 12);
  - terms that describe moderation, including any automated tools (Art. 14);
  - reports to the authorities of suspected serious crimes (Art. 18);
  - a legal representative in the EU for a provider outside the EU (Art. 13), which may cost money and would then go
    to the Investors first.
- **UK Online Safety Act.** A service where users share content with each other owes, before it opens to UK users,
  an illegal-content risk assessment and a children's access assessment (people aged 13 to 17 can use it); then
  illegal-content takedown, reporting and complaints routes, terms that describe them, and records.
- **UK GDPR Art. 27** (a UK representative) and **the UK Age Appropriate Design Code** (13 to 17-year-olds).
- **US state app-store age laws** (Utah and Louisiana; Texas's enjoined, as recalled) also put duties on developers,
  not only on Apple.

## 12. The frames

Drawn as code by `community-gallery/draw.py`: the iPhone 17e, light above and dark below, the Swiss interface colours.
The blue and sand grounds are example item content. The community card follows the plan's T-8774 line (maker name,
Report through More, the Page badge). T-8774's own card wasn't drawn yet, so its look wins where the two differ.


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 12. The frames, scrolls sideways" style="--tw:526px" markdown="1">

| File | Shows |
|---|---|
| `01-submit-iphone.svg` | The checks, on the phone (one failing, with its fix); what is sent; sent for review |
| `02-in-review-iphone.svg` | My Gallery items (In review, Listed, Not listed with a reason, Removed with Ask for a review); an item in review |
| `03-report-block-iphone.svg` | More on an item's page (Report, Block, Gallery rules); the Report sheet, with its notice and support links; Block |
| `04-maker-page-iphone.svg` | A maker's page (name and listed items only, no dates or counts of followers); a Get copy's credit, and what it shows if the item is removed later |

</div>


iPad frames are left for the build steps, following T-8774's iPad layout.

## 13. Build steps

Each is board-sized. They start only after the Investors approve this plan on #503, and the board IDs are given when
the lines are added. Sizes are days of a worker's build-and-test time, each with its review. They are estimates, not
measured.


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 13. Build steps, scrolls sideways" data-n="1 6" style="--tw:1228px" markdown="1">

| Step | What | Owner | Files | Tests | Days |
|---|---|---|---|---|---|
| A | The community copy and its checks: allowlist, strict read, leave-out of pictures and links, built-in data names, caps, symbol list (built: T-8859, section 3.4) | Pernille | `pywidget/python/pywidget_builder/community.py` | `pywidget/tests/builder/test_community.py`: hostile documents (ADR-008 6's list), every refused block, canonical bytes, round trip to a Get project | 2 |
| B | The words check: normalising, refused words, links, emails and phone numbers, the flag list | Odalys with Wrenna | `pywidget/python/pywidget_builder/wordcheck.py`, `pywidget/python/pywidget_builder/gallery_words.json` | `test_wordcheck.py`: look-alike letters, zero-width and direction characters, emoji, false positives from a word sample | 1.5 |
| C | The Gallery store on CloudKit: record types, submit, withdraw, delete request, index and items fetch with change tags, reports, limits, busy answers; compiled out of Release builds until the go-live build (section 14) | Idris with Pernille | `pywidget/ios/App/Community/GalleryStore.swift`, its stand-in store; shares T-8764's CloudKit adapter | Host tests on the stand-in: limits, retries, a removed item dropped, a banned maker refused | 3 |
| D | Share to the Gallery and My Gallery items (frames 01, 02) | Maren with Idris | `pywidget/ios/App/Community/ShareToGalleryView.swift`, `MyGalleryItemsView.swift` | UI tests of each check's fix, the ticks, Withdraw; VoiceOver labels | 2.5 |
| E | Community items in the Gallery: cards in T-8776's search, the item page, the preview from blocks and samples, Get with the `from` credit and permission asks, removal notices | Idris | `pywidget/ios/App/Gallery/` (T-8776's views), `pywidget/ios/App/Projects/` | Host and UI tests: premades first, the "premades only" switch, preview inert, Get writes `from` and the ready rows | 2 |
| F | Report, Block, the maker page, Blocked makers in Settings (frames 03, 04) | Maren with Idris | `pywidget/ios/App/Community/ReportSheet.swift`, `MakerPageView.swift`, Settings | UI tests: hidden at once, three reports, Block and Unblock | 2 |
| G | The 13+ check with Declared Age Range: community items, sharing and reporting off below 13 or when not shared | Idris with Wrenna | `pywidget/ios/App/Community/AgeGate.swift` | Host tests of each answer, including declined | 1 |
| H | The desk tool: fetch, re-check with A and B, queue for a worker, write decisions, rebuild the index, carry out withdrawals, deletions, removals and bans, the 30-day sweep, the decision log | Odalys with Pernille | `tools/gallery_desk.py`, `ops/gallery/` | `tests/gallery_desk_test.py` against a stand-in: each state change, a forged submission refused, the log holds no words or iCloud IDs | 3 |
| I | The desk's drawings: the app's renderer in the iPhone Simulator draws each item's sizes and Pages, light and dark, for the desk | Idris | `pywidget/ios/Tests/GalleryDeskRender.swift` (new; the `PyWidgetTests` target, which runs hosted in the app) | A golden item draws the same each run | 1 |
| J | The desk routine and the Gallery rules: who reads, how often, the 24- and 48-hour targets, escalation, reasons, the transactional wordings for the Investors to approve once | Ines with Wrenna | `handbook/` (the routine), `site/pages/gallery-rules.md`, [`pywidget/docs/release/gallery-wording.md`](gallery-wording.html) | `tools/` site tests for the new page | 1 |
| K | Privacy, licence and takedown words: both policy texts, the App Privacy label, the age-rating answers, the Gallery terms, the Legal notices page, the App Store description, the App Review notes; reading Apple's DPLA on CloudKit data, Anthropic's terms, the DSA, the UK Online Safety Act and UK GDPR, and 17 U.S.C. 512 | Wrenna | `pywidget/docs/release/privacy-policy-draft.md`, `site/pages/privacy.md`, [`pywidget/docs/release/privacy-label.md`](privacy-label.html), [`pywidget/docs/release/submission-answers.md`](submission-answers.html), `site/pages/legal-notices.md`, `site/pages/gallery-terms.md` | The site's documents tests; Pernille's review | 2 |
| L | The letter to Apple, rewritten for a 1.0 shelf and checked against the compiler as built | Wrenna | `pywidget/docs/release/apple-marketplace-question-draft.md` | Its own count command; Pernille's review | 0.5 |
| M | The end-to-end proof: share from one test iCloud account, list at the desk, find, Get, report and remove from another, in CloudKit's development environment, then on an Investor's iPhone in TestFlight | Pernille with Idris | `ops/plans/T-8778-proof.md` | The proof's steps, recorded | 1.5 |

</div>


**Total: 23 days of work** (2 + 1.5 + 3 + 2.5 + 2 + 2 + 1 + 3 + 1 + 1 + 2 + 0.5 + 1.5). **Range 18 to 35**: CloudKit's roles
and server keys are unread (section 16), and E depends on T-8776's shape.

- **Order:** A and B first. Then C, and H on C's records. Then D, E, F and G side by side. I goes with H, and J, K and
  L can run at any time. M is last.
- **What it needs first:** T-8776 (search) for E; T-8774's card and facts for D and E; T-8764's CloudKit adapter for C
  (or C builds it, and T-8764 reuses it); the Builder's Make It Mine and blocks-only preview (ADR-008 9), already
  designed.
- **Against ADR-006's 6 to 12 weeks for this stage (S3a, 13.1):** that figure included the browse tab, previews,
  install and a sign-in. Those are now T-8776, T-8777 and ADR-008's own work, and CloudKit's identity replaces the
  sign-in. This plan sizes only what is left.
- **For Ines:** the work adds about 23 days, but the shelf can't go live before the Investors' steps in section 14 and,
  if they choose so, Apple's answer (section 15, question 1).

## 14. Before go-live, and the Investors' own steps

**No dormant feature.** Guideline 2.5.19: "Don't include any hidden, dormant, or undocumented features in your
app". Until all of these hold, the community code is compiled out of Release builds, not hidden behind a switch, and nothing on a server can turn it on. It goes live
only in a new build that has it in, described in that build's review notes (2.3.1(a): "All new features, functionality, and
product changes must be described with specificity in the Notes for Review section of App Store Connect"). Debug and the Simulator use the stand-in store.

1. Steps A to M are done, and each is reviewed by a worker who wrote none of it: Pernille for D, E, F, G, I, J, K and
   L; Odalys for A and M; Idris for B; Maren for C and H.
2. **Investors (sign-ins, no money):** deploy the schema of section 10.2 to production; set its permissions; create
   the server-to-server key or grant the Moderator role (4.3).
3. **Investors:** the support address published (waits for the final name, `ops/state.md`).
4. **Investors:** read and approve the Gallery rules, the Gallery terms with CC BY 4.0, the policy changes and the
   transactional wordings, once each.
5. **Investors:** send the letter to Apple (#275), and decide whether the shelf waits for its answer (section 15,
   question 1).
6. The App Store description says that the app offers community items people share (Agreement 3.3.1(B), as 01b
   quotes it, and 03-structure s4), drafted at step K for the Investors.
7. The App Review notes describe the Gallery's community items, the desk, and the demo steps for the reviewer, with
   two test iCloud accounts if Apple asks for them.

## 16. What this plan could not check

- **CloudKit's security roles and server-to-server keys:** whether a key can write records whose type grants writes
  only to a role, and the Console's exact words. Apple's pages were not read (no fetch was made for this plan), so
  4.3 and 10.2 are proposals.
- **CloudKit's request and transfer limits** for the public database: not published on the saved page, so none are
  claimed.
- **Declared Age Range** as it works now: its answers, its regions, and Apple's current age-assurance duties under
  US state laws (recalled, unread).
- **Apple's SF Symbols terms**, for which symbols are limited to Apple's own products.
- **Apple's role for CloudKit data under GDPR**, and transfers out of the EU (the Developer Program License
  Agreement, saved as a PDF, was not read for this).
- **17 U.S.C. 512 (notices, counter-notices, the repeat-infringer policy), the Copyright Office's agent rules and
  fee, the EU DSA, GDPR Art. 27 and the UK Online Safety Act:** recalled or from search summaries only.
- **Anthropic's terms** for the Investors' personal accounts the workers run on: processor status, training
  settings and retention (8.1). Recalled only.
- **GDPR Art. 22, UK GDPR Art. 27, the UK Age Appropriate Design Code and US state app-store age laws:** recalled.
- **The live App Review Guidelines:** the quotes are from the copy saved 11-12. Step K checks them against the live
  page.
- **App Review's own reading** of block documents under 2.5.2 and 1.2.1: only Apple can give it (section 15, question
  1).

## 17. Sources

- App Review Guidelines, saved 11-12 (signed out, under the standing ruling): `research/inbound/apple/developer.apple.com/app-store_review_guidelines-7d7ba114.html`, sections 1.1.6, 1.2, 1.2.1, 2.3.1, 2.3.8, 2.5.2, 2.5.19, 3.2.2, 4.7, 5.1.1, 5.1.2, 5.1.4, 5.2.1.
- CloudKit overview, saved 12-13 by T-8747: `research/inbound/apple/developer.apple.com/icloud_cloudkit-7d73fb13.html`; `creatorUserRecordID`, saved 12-13: `research/inbound/apple/developer.apple.com/documentation_cloudkit_ckrecord_creatoruserrecordid.md-4784b8fb.html`.
- Rulings: `log/rulings.md` entries 2026-11-13 10:50 AM (#276), 2026-11-14 5:36 PM (#277), 5:37 PM (#274), 5:38 PM (#284), 2026-11-16 9:43 PM (#278), 9:44 PM (#275), 2026-11-26 10:05 AM (#368), 2026-12-13 5:11 PM (#521), 5:55 PM (#503), 6:01 PM (an Investor), 6:02 PM (an Investor).
- ADR-006 (sections 4, 10.2, 13, 14), ADR-008 (sections 4, 6, 9 to 12, 24), ADR-011 (sections 5a, 7), ADR-012 (section 7).
- [`ops/plans/T-8747-public-canvas.md`](../company/t-8747-public-canvas.html) (commit d6692b8dbe) and `documents/app/public-canvas.md`.
- [`documents/restructuring/work/01b-review-and-marketplace.md`](../restructuring/01b-review-and-marketplace.html); [`documents/restructuring/03-structure.md`](../restructuring/03-structure.html) (section 3, "Making a component publishable"; section 4).
- `pywidget/docs/release/privacy-policy-draft.md`, `site/pages/privacy.md`, `pywidget/docs/release/apple-marketplace-question-draft.md`.
- The Gallery plan: `ops/plans/gallery-and-designer.md` at bed8c17cad (lane a3's branch).
{% endraw %}

</div>
