---
layout: "default"
title: "Community sharing: the design step before any of it is built"
section: "documents"
description: "T-10454, Maren with Ines&#x27;s input (the line), Mon 12-21, 2:00 PM ET, read at 1789cb56c3 (base 7c827b81e4b2). A design note, not code. No money is spent by this note, nothing is sent to anyone, and the board is not edited\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/community-sharing.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 61 · Mon Dec 21</span><span><code>pywidget/docs/design/community-sharing.md</code></span></div><h1>Community sharing: the design step before any of it is built</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-10454, Maren with Ines's input (the line), Mon 12-21, 2:00 PM ET, read at 1789cb56c3 (base 7c827b81e4b2). **A
design note, not code. No money is spent by this note, nothing is sent to anyone, and the board is not edited here**:
section 10 lists the exact line changes for whoever takes them.

Asked by Jeremy on #503 (c7872656293, 1:41 PM ET 12-19): "the ability to share widgets in the community Gallery
should be a step that we put a lot of thought into later, add this after premades". The theme plan made this note
step 3 ([`ops/plans/themes.md`](../company/themes.html), theme 8, Community sharing).

This note is a decision layer. It does not restate the two designs it sits on; it cites them by section:

- **The Gallery <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>**: [`pywidget/docs/design/community-gallery.md`](community-gallery.html) (T-8778, Wrenna with me and Pernille; frames in
  `community-gallery/`), approved on #524.
- **The public canvas**: [`ops/plans/T-8747-public-canvas.md`](../company/t-8747-public-canvas.html) (T-8747, Idris) and `documents/app/public-canvas.md`.

## 1. The <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span> in force


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The rulings in force, scrolls sideways" style="--tw:640px" markdown="1">

| Ruling | What it settles |
|---|---|
| an Investor #503 c7682079976, 5:55 PM ET 12-13 | Community widgets and Pages are in 1.0's scope; until the submission system exists the Gallery holds premades only |
| an Investor #521 c7681404405, 5:11 PM ET 12-13 (option B) | **The public canvas's public writes are in 1.0**, with filtering, reporting, blocking and removal under Guideline 1.2; any cost needs approve |
| an Investor #524 c7685006084, 8:54 PM ET 12-13 | The Gallery plan approved with every recommended answer (questions 1 to 5, 7 to 17, 21 to 23). For sharing: **13 A**, the community shelf ships in its own update after 1.0, and its iCloud store and review desk wait for Apple's written answer; **14 A**, an AI worker reads and decides each listing, the Investors check a weekly sample; **15**, every item under CC BY 4.0; **16**, community items, sharing and reporting need a declared age of 13 or over, and an unknown age means premades only; **17**, made-up maker names only. Nothing that spends money is approved |
| an Investor #524 c7685071727, 8:58 PM ET 12-13 | The DRAFT looks, the example community colours among them, approved "for now" |
| an Investor #503 c7872656293, 1:41 PM ET 12-19 | Sharing is thought through later, after premades (this note) |

</div>


**Not settled by #524** (each was "not settled by approve" on the card): question 18 (a DMCA agent, money), 19 (the
AI reviewers' terms), 20 (who holds the CloudKit review access).

**Where two records differ.** The theme plan (12-19) says "Everything stays in 1.0. Nothing leaves the board." Card
#524's 13 A says the shelf ships after 1.0. The theme plan's line reads as "no line is dropped from the board", but it
can also be read as "the shelf is back in 1.0", and that answer is not in `log/rulings.md`. Commandment 57: on a
conflict the company follows the more cautious answer. **This note follows 13 A** and asks (section 11, question 1).
The canvas is a different ruling (#521 B) and stays in 1.0.

## 2. What is built at 1789cb56c3 (verified, not recalled)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. What is built at 1789cb56c3 (verified, not recalled), scrolls sideways" style="--tw:640px" markdown="1">

| Piece | State |
|---|---|
| Step A, the community copy and its checks (T-8859) | On main: `pywidget/python/pywidget_builder/community.py`, 9c4074c735 |
| Step B, the words check (T-8860) | On main |
| Steps J, K, L (T-8868, T-8869, T-8870): desk routine and Gallery rules, privacy, licence and takedown words, the letter to Apple | On main as DRAFTs for the Investors (42c3ce1dd0, e4a09b3583, 5ff3e4af56); none is approved or sent |
| T-8776, the Gallery search | On main (0d9868701d) |
| Steps C to I and M (T-8861 to T-8867, T-8871) | Not started; no `pywidget/ios/App/Community/` folder exists |
| The letter to Apple (#275) | Not sent. The draft says the company never sends it; the Investors do |
| **The public canvas** | **Built and on main** through T-4477's survey rounds 2 and 3 (282893f675, under T-8789's line): `pywidget/ios/Shared/SharedData/SharedCanvas.swift`, the canvas half of `SharedCloudKit.swift`, `pywidget/ios/App/Runtime/pywidget/shared.py` (`canvas`, `dot`, `report`, `block`). It differs from T-8747 (next table) |

</div>


**What the canvas code does today, against T-8747's design:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. What is built at 1789cb56c3 (verified, not recalled), scrolls sideways" style="--tw:640px" markdown="1">

| T-8747 says | The code at HEAD |
|---|---|
| s2: 16 x 16 at go-live, raised only after a month of report numbers, by a recorded decision | `CANVAS_SIDE = 32` (T-8789 "raised the canvas from 10" to the Board's 32; T-8789's line says "at the Board's new size") |
| s2: one dot a day, 1 save in 10 s, 30 saves a day | One dot a day, moved at most `DOT_WRITES = 3` times |
| s6: writing and seeing stay off until Declared Age Range says 13 or older | **No age check.** No Declared Age Range call exists anywhere in `pywidget/ios` (a search for it finds only `pageRange`) |
| s7 item 7: the Release build keeps the canvas on "isn't available" until the go-live checklist is done | **No Release switch.** `dot()` needs only a signed-in iCloud account and `paused()` false. `paused()` is true only when a `PWPublic` record with the pause field exists in the public database, and it falls back to false when none can be read |
| s4.2: 3 reporters hide a dot for everyone | As designed. Every reader reads the reports, each with its reporter's per-app ID (the `shared.py` comment says so) |

</div>


Every build carries it: `PyWidgetCloudKitContainer` (which `SharedCloudKit.carried` reads) and the iCloud entitlement
are set on the app target in `project.yml` for every configuration, Release included. So the canvas's write path is
open in every app build, to anyone signed in to iCloud, at any age, unless an
Investor sets the pause record or the production schema lacks `PWDot`. I did not check which record types the
Investors deployed to production on #487, or whether a TestFlight build has written a dot. The canvas premade's own
files sit in `pywidget/widgets/premade/shared/pixel_canvas/`, which the Install premades phase in `project.yml` does
not copy as I read it, but `pywidget.shared` is in the bundled runtime, so a person's own script can call `dot()`.
This is the first decision below (D1), because Commandment 7 and Guideline 2.5.19 ("hidden, dormant, or
undocumented features") come before any new feature.

## 3. What people share, and what never leaves the device

**The Gallery** (community-gallery.md s2, s3.2, s3.3, all kept): a community item is the Builder's design files (at
most 6 widgets and Pages), the names of the built-in data rows it uses, its theme roles and colours, and the words the
maker types (title, description, category, made-up maker name). The receiving phone writes the Python itself.

**The canvas** (T-8747 s4.1, kept): a cell, a palette colour and the day. Nothing typed.

**Never leaves the device, in either** (this list is the test list for T-8862 and T-8864's reviewers):

- **Code**: any `.py` file, data functions, scripts, components in Python.
- **Secrets**: saved API keys and the other secrets the AI's setup field stores (the 12-14 self-serve ruling), tokens,
  passwords. A design file holds no value that is code (ADR-008 4.1), and step A's allowlist drops any key that is not
  a known block setting, so a secret has no field to ride in.
- **The person's data**: samples of it, the values a widget last drew, shared-box contents, calendar events,
  location, Health or anything behind a permission.
- **Network targets**: URLs, hosts, API endpoints, feed addresses. An item can use only built-in data rows that need
  no permission and write nothing to the network (community-gallery.md s2, s3.3 check 4); a link in the words is
  refused by step B.
- **Pictures, fonts, sounds, screenshots**, and the project's name, history or place in Files.
- **Identity**: name, email, Apple Account. CloudKit gives the app none of these, and the app asks for none.

## 4. Review, reports, removal and bans

The Gallery's route is community-gallery.md s4 and s11, approved as 14 A. The canvas's is T-8747 s4. They differ for
good reasons (an item lasts while listed, a dot lasts a day), but they should share one gate, one access and one
routine:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. Review, reports, removal and bans, scrolls sideways" style="--tw:951px" markdown="1">

| | Gallery item | Canvas dot |
|---|---|---|
| Before it shows | Checked on the phone (A, B), checked again at the desk, read by an AI worker; nothing shows until read (s4.1) | The shape of the data is the filter: a cell and a colour; readers drop malformed dots |
| Report | 8 fixed reasons, no typing; hidden at once for the reporter; 3 people hide it for everyone at the desk's next 30-minute run; reports readable by the desk only | 3 fixed reasons; hidden at once for the reporter; 3 people hide it on every phone, because every reader counts; reports readable by every reader |
| Block by the person | Block maker, Settings > Gallery > Blocked makers, by maker name | Hide this person's dots; today's code unblocks everyone at once from Settings > Public canvas |
| Removal and bans | The desk writes `PWRemoved` and `PWGalleryBan`; a ban after illegal content or 3 upheld removals; reviewed after a year | A Moderator writes `PWHidden` and `PWBan`; a ban kept 90 days |
| Who reads, and when | An AI worker every 12 hours (Wrenna, Odalys as backup, s4.2); reports within 24 hours, items within 48 | **Not settled** (T-8747 s4.2). Today only an Investor's iPhone holding the Moderator role could remove a dot |
| Appeals, legal notices, the support inbox | The Investors (s4.2, s11.4) | The Investors |
| Makers and reporters hear | App statuses only, worded once by the Investors; no worker sends a message (Commandment 10) | The same |

</div>


## 5. Privacy

- **What is collected** is the tables in community-gallery.md s8.1 and T-8747 s5, unchanged. Under Apple's
  definition both are collecting, because the public database is the company's. Nothing is used for tracking,
  advertising or analytics; nothing is sold or shared.
- **Names.** Only the made-up maker name the person picks (17). The words check refuses ones that look real or hold
  contact details; the desk refuses the rest. The canvas has no names at all ("Person 1, 2" in Settings).
- **The CloudKit ID.** A listed Gallery item carries a random maker ID the desk assigns, never the iCloud ID. The
  canvas exposes the iCloud ID for pywidget on every dot **and every report** to every reader. The policy draft
  (`pywidget/docs/release/privacy-policy-draft.md`, the canvas section's "Your iCloud ID" paragraph) says other copies
  can read it on dots, but not that they can read it on reports, which tells a dot's maker which ID reported them.
  D5 settles it.
- **The policy.** One rewrite covers both features: T-8767's canvas words and T-8869's Gallery words are both DRAFTs
  in the same file. The Investors publish it once, before the first of the two goes live.
- **Anthropic.** Items and maker names go to Anthropic when a worker reads them. The Share screen's third tick asks
  first (Guideline 5.1.2(i), frame 01). Whether that reading is lawful and within the accounts' terms is question 19,
  unanswered (section 11).
- **No AI-made pictures** (Commandment 9): community items carry no pictures, and the desk's drawings are the app's
  own renderer drawing blocks, not a generative model.

## 6. The age rule (Commandment 7: no children under 13)

Question 16 settled it for the Gallery: community items, Share to the Gallery and Report work only when iOS's
**Declared Age Range** says 13 or over. Under 13, declined, not shared, or iOS before 26 (no range at all): the
Gallery shows premades only, the switch is hidden, nothing is sent, no age is stored or sent by us
(community-gallery.md s8.4). If the desk learns that a maker is under 13, their items and records are deleted and the
maker ID banned.

The canvas follows the same rule, by the same code (D3): under 13 or unknown, the canvas reads "The public canvas
isn't available." and nothing is written or shown. Nothing aimed at children under 13 may be shared (the Gallery
rules, s7 item 7).

## 7. What it costs to run

- **Money: nothing new, and none is spent by this note.** CloudKit's public database comes with the Developer
  Program membership the Investors already pay (T-8747 s3). Any paid service is the Investors' approve (charter gate
  3, Commandment 50), each as its own card with a checked price: the DMCA agent's fee (question 18, about $6 a filing,
  unverified); an API key with business terms for the desk (question 19, if they choose it); an EU or UK
  representative, if T-8869's readings find one required.
- **CloudKit quotas.** Apple's page names up to 1 PB of public storage and no per-request allowance; requests are the
  limit, not storage. The Gallery reads one index at most every 6 hours per open Gallery; the canvas reads changes at
  most every 5 minutes. Telemetry needs an Investor's sign-in, so the first month's numbers come from their look.
- **The desk's worker time (an estimate, not measured).** Two queue reads a day. At 20 new items a day and about 2
  minutes of a worker's reading each, plus reports, about 45 minutes of one worker's session a day, drawn from the
  personal accounts' usage, which is the company's scarcest resource. The desk pauses sharing, never
  opens it, when no worker can run.
- **Investors' time.** A weekly sample (14 A), appeals, legal notices, and the support inbox. For the canvas, until
  D4's routine exists, reading reports daily on a phone.

## 8. The public canvas

Kept as T-8747 designed it, in 1.0 by #521 B, with these changes:

- **Size: 32 x 32 stays.** It is built, tested and matches T-8789's line. T-8747 s2's worry (a group can draw a symbol
  more easily on a bigger canvas) is answered by one dot a person a day, the 3-report hide, the Moderator's
  hide-the-day (`PWHidden`) and the pause record. T-8747 s2's "raise only after a month" is superseded by this note.
- **Writes off until go-live** (D1), with the 13+ gate (D3).
- **Reports read by the same routine** as the Gallery's (D4).

## Decisions

1. **D1. The canvas's public writes are made safe before any new sharing work.** A new fix line (section 10) puts
   them behind the 13+ gate and keeps them off in Release builds until T-8747 s7's checklist is done; Debug and the
   Simulator keep the stand-in. Verified at 1789cb56c3: neither exists today.
2. **D2. The Gallery shelf follows #524 13 A**: it ships in its own update after 1.0; T-8861's iCloud store and
   T-8866's desk wait for the letter to Apple to be sent; the screens (T-8862 to T-8865) are built against the
   stand-in store, after Premades is the top theme. Where the theme plan reads otherwise, section 11 asks.
3. **D3. One age gate for both.** T-8865's `AgeGate` (Declared Age Range, 13+, unknown means off) is the only age
   check in the app; the canvas calls it too, and T-8764's own age check is dropped from that line.
4. **D4. One report routine and one CloudKit access for both.** The Handbook's Gallery desk routine (T-8868's DRAFT)
   also covers canvas reports, with the same 24-hour target, the same named reader and the same access the Investors
   choose (question 20). Until the desk can lawfully run (question 19), the canvas cannot go live, because no one is
   named to read its reports.
5. **D5. Canvas reports stay readable by every reader in 1.0**, because that is how 3 reports hide a dot without a
   server, and the privacy policy says so in plain words (the reporter's iCloud ID for pywidget, no name). When the
   desk runs, the hide moves to the desk and reports become desk-only, as the Gallery's are.
6. **D6. What never leaves the device is the list in section 3**, and it is the reviewers' checklist for T-8862 and
   T-8864: code, secrets, the person's data, network targets, pictures, identity.
7. **D7. No board line goes except this one.** Six lines change (section 9), two are added, and T-10454 closes with
   this note.
8. **D8. The canvas stays 32 x 32 at go-live**, as built under T-8789; T-8747 s2's 16 x 16 start is superseded
   (section 8 gives the safeguards that replace it).

## 9. Every Community sharing line

The theme plan lists 11 lines for theme 8; T-8866 is a [tools] line the theme count leaves out, and T-8789 carries the
canvas code that is built. The done steps are listed so nothing is missed.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 9. Every Community sharing line, scrolls sideways" style="--tw:808px" markdown="1">

| Line | Title | Verdict | How |
|---|---|---|---|
| T-8859 | The community copy and its checks (A) | Done | No change |
| T-8860 | The words check (B) | Done | No change |
| T-8861 | Keep the Gallery's community store in iCloud (C) | **Change** | Drop "(on builder-gaps/integrate2, not on main)": the container and the CloudKit adapter are on main (282893f675). Reuse `SharedCloudKit`'s adapter; the T-8764 alternative goes. Gate unchanged (13 A) |
| T-8862 | Share to the Gallery and My Gallery items (D) | Keep | Add section 3's list to its done-when as a test: nothing in it is ever in a sent item |
| T-8863 | Show community items in the Gallery's search (E) | Keep | ProjectCards.swift's <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-b claim may have cleared; check at start |
| T-8864 | Report, Block and the maker page (F) | Keep | Settings: one Community section holding Blocked makers and the canvas's hidden people, side by side |
| T-8865 | Show community items only to people 13 or older (G) | **Change** | Becomes the app's one age gate (D3): add "and the public canvas (dot, report, block, and showing it)" to its scope, and a host test that the canvas is off without a 13+ answer |
| T-8866 | Run the Gallery's review desk on the Mac mini (H) | **Change** | Add "also reads canvas reports (D4)" and a second gate: question 19 answered |
| T-8867 | Draw each waiting item for the desk (I) | Keep | |
| T-8868 | Desk routine, Gallery rules, status words (J) | Done | No change; the routine's DRAFT gains canvas reports when T-8866 lands |
| T-8869 | Privacy, licence and takedown words (K) | Done | No change here; the policy fix of D5 is a line for T-8767's text (below) |
| T-8870 | The letter to Apple (L) | Done | No change |
| T-8871 | Prove sharing end to end (M) | Keep | |
| T-8747 | The canvas design note | Done | Superseded on size and age by this note (section 8) |
| T-8767 | Canvas privacy words and age rating | Done | D5's sentence goes into the same DRAFT (new line below) |
| T-8789 | Typed input and public writes for shared widgets (Builder abilities) | Keep | Not this theme; its canvas half is the code D1 fixes |
| T-8764 | Save public canvas dots to iCloud with write limits | **Change** | Stale: the adapter, `shared.py` and the canvas rules exist (T-8789), and 16 x 16 is now 32 x 32. Re-scope to what is missing: the incremental read on `modificationDate`, the day-end delete, the 20-reports-a-day <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>. Its age check and Release switch move to the new fix line |
| T-8765 | Let people report a canvas dot and hide its maker | **Change** | Report and block exist in code. Re-scope to: the hidden-people list with Unhide one at a time (today it is "unblock everyone"), Delete my canvas data, the support and policy links, in T-8864's Community section |
| T-8766 | Give the company a way to remove canvas dots | **Change** | Keep the Moderator screen as the Investors' own tool; the daily reading routine moves to T-8866 (D4) |
| T-10454 | Design community sharing before it is built | **Go** | Done by this note |

</div>


## 10. Proposed board changes (exact text, for whoever runs them)

1. **Add** before T-8764, `[fix]`, P0, Idris with Pernille, "from T-10454 (pywidget/docs/design/community-sharing.md
   D1; #521 B, Commandment 7)": **"Keep the public canvas's writes off in Release and behind the 13+ gate"**. The
   canvas's `dot`, `report` and showing the canvas answer "The public canvas isn't available in PyWidget now." in a
   Release build until T-8747 s7's checklist is recorded done, and in every build below a 13+ Declared Age Range
   answer (T-8865's gate, or a minimal one it then replaces). Done when: test: land:host (each age answer, Release off);
   land:xc. Targets: `pywidget/ios/Shared/SharedData/SharedCloudKit.swift`, `pywidget/ios/Shared/SharedData/SharedCanvas.swift`.
2. **T-8861**: replace "Uses the iCloud.app.pywidget container from T-7996 (on builder-gaps/integrate2, not on main)
   and the CloudKit adapter from T-8764, or C builds it" with "Uses the iCloud.app.pywidget container and
   SharedCloudKit's adapter, on main since 282893f675".
3. **T-8865**: after "community items, sharing and reporting off below 13 or when not shared" add "; the same gate
   keeps the public canvas off (community-sharing.md D3)", and to its done-when "a host test that the canvas is off
   without a 13+ answer".
4. **T-8866**: after "Gate: waits for the letter to Apple to be sent" add "and for card #524 question 19's answer;
   also reads the public canvas's reports (community-sharing.md D4)".
5. **T-8764**: replace "one canvas named today at 16 x 16" with "one canvas named today at 32 x 32 (built by T-8789)";
   replace its scope with "the incremental read on modificationDate, the day-end delete of the person's own dots, the
   20-reports-a-day cap"; drop "the Declared Age Range check" and "the Release build keeps public writes off" (both in
   the new fix line); drop "Needs the T-7996 and T-7997 work on main first".
6. **T-8765**: replace "Settings lists hidden people as Person 1, 2 with Unhide" with "Settings > Community lists
   hidden people as Person 1, 2 with Unhide one at a time (today: unblock all)".
7. **T-8766**: replace "a written routine naming who reads reports daily and answers within 24 hours" with "the daily
   report reading is T-8866's routine (community-sharing.md D4); this screen is the Investors' own tool".
8. **Add**, `[research]`, P2, Wrenna, "from T-10454 D5": **"Say in the canvas policy words that reports carry the
   reporter's iCloud ID and other copies can read it"**. Target `pywidget/docs/release/privacy-policy-draft.md`.
9. **Close T-10454** with this note.

## 12. What this note could not check

- Which record types the Investors deployed to the production schema on #487, and so whether a TestFlight build can
  write a dot today.
- Whether any build has shipped with the canvas calls reachable by a person's own script on a phone.
- CloudKit's roles and server-to-server keys (community-gallery.md s16 still holds).
- The desk's worker time: an estimate, with no submissions to measure.
{% endraw %}

</div>
