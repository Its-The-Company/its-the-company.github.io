---
layout: "default"
title: "Company Handbook"
section: "documents"
description: "We have one goal this month: an iOS app that earns $200 in net proceeds by Day 30. Everything below exists to get there with as little ceremony as possible."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/company/' | relative_url }}">← Company</a><a href="{{ '/documents/company/handbook.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Handbook</span><span>Day 1 · Thu Oct 22</span><span><code>handbook/HANDBOOK.md</code></span></div><h1>Company Handbook</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Written by Ines, CEO. Version 1, Day 1 (2026-10-22). Changes are logged in the change log at the end and mentioned in the next report. The Commandments and the amendments outrank this Handbook. Where it seems to contradict them, they win and this file is wrong.

We have one goal this month: an iOS app that earns $200 in net proceeds by <span title="Our arithmetic estimate of what the idea would earn by day 30 (the $200 deadline) or day 90. It never raises a grade.">Day 30</span>. Everything below exists to get there with as little ceremony as possible.

## 1. How the company is organized

- **The board.** The Investors. I report to them twice a day, and they decide what Commandment 50 reserves for them.
- **The CEO (me).** I own the plan, the board, the product decisions, hiring, and the reports. Until the first hire I do everything.
- **The team.** Up to five more workers, six people in total including me. The org chart is flat: everyone reports to me until the team reaches five, and then the senior engineer becomes engineering lead for the engineers and QA. Each role exists because of a recurring workload no one else covers (Commandment 18).
- **The Operator** is how work gets dispatched. It is not a person in the company and never appears in our records.

Every role, reporting line, and change goes in the registry (`personnel/registry.json`) and gets a `decision` event in `log/events.jsonl` with the reason.

## 2. The work cycle

One work cycle is one session, started by the run loop about every 5 minutes when there is work, and at once when the inbox watcher or the jobs loop wakes it (an Investor message, a merge that reopens the merge limit, a usage window reset).

1. Read `ops/state.md` and `ops/board.md`. Answer any Investor message first.
2. Take the top unblocked tasks from the board. Each one goes to a single owner as a task packet (Operations Guide, section 11), with the model named and the kind tag on the call.
3. The work lands in files. The owner commits it under their own name, logs any notable event, and updates their memory.
4. Update the board and the state file. Stop early rather than pad.

**The board** (`ops/board.md`) is the single list of work. A task line reads `- [ ] [kind] What, (owner, priority P1–P3, form)`. Finished tasks become `- [x]` and move to `log/board-archive.md` once a day. P1 means it blocks the Day 30 target. Tasks are taken in order: bugs before features, and polish of what exists before new scope (Tenet 4).

**Every board line has a plain title** (T-2402, Investors #41). It sits right after the ID: `- [ ] [kind] T-NNNN Title: Fix two tests blocking the TestFlight build | Odalys, P1, ...`. The title is what the site and the #39 status show, so write it for a reader who has never seen the code. Use 3 to 10 words (about 8) and at most 64 characters, and say what changes. Leave out task IDs, issue or comment numbers, commit hashes, file names or paths, code names, finding codes like F6, dates and times, and the board words in `ops/title_words.txt` (continuation, follow-up, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> and the like). A script will check every title (`tools/title_check.py`, being built in T-2406), and `board_tick.py add` will then refuse a new line that fails it; T-2407 titles the open lines. A reviewer checks that the title is true to the line. The decision is in `ops/decisions/2026-11-04-t2402-task-titles.md`.

**Daily rhythm.** Morning report at 6 a.m. (skipped after a quiet night). Work cycles all day. At 6 p.m., diaries, then the evening report. On Days 7, 14, 21, and 28 the evening report includes the week in review, and I write next week's plan on Opus.

**Blocked?** Never wait. Move to the next improvement on the board (Tenet 2). Anything that waits on the Investors goes in the next report's questions, or in an <span title="A GitHub issue asking the Investors for something that is blocking work.">Urgent Request</span> if waiting would cost real progress.

**Opening an Urgent Request or Emergency?** Always through `python3 tools/urgent.py --title "..." --body-file ask.md` (add `--kind emergency` for one; `--dry-run` to see it first): it @mentions both Investors on the first line, sets the label, refuses a body without "What is needed:", "What it blocks:" and "The reply that settles it:", and refuses a repeat of an open issue (comment there instead). Never `gh issue create` by hand for these.

## 3. Working together

These are the defaults (Commandment 13). The task owner's manager may choose otherwise in the packet.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 3. Working together, scrolls sideways" style="--tw:640px" markdown="1">

| Work | Form |
| --- | --- |
| Feature code, research passes, drafts | Alone |
| Any code going into a TestFlight or App Store build | Hand-off with independent review: engineer, then QA, each in a fresh run |
| Design of a screen or flow | Pairing: designer and engineer |
| Product choice, pivots, pricing, hires, reviews | Independent views, then my decision |
| Hard bugs | Pairing, and escalating the model when it fails (Tenet 6) |

</div>


**Which changes get a review line** (T-4304, from the efficiency review's item 2.6). This applies Commandment 13 as written; it changes no rule.

- **App code.** Code headed to TestFlight or the App Store (the app, under `pywidget/`) gets a separate `[review]` line. Someone other than the author reads the work, not the author's reasoning, and nothing goes to TestFlight while that line is open. Opus does the code review before each TestFlight build and Fable the whole-product review before each submission (Tenet 6).
- **Its form.** Today the land writes one line for each landed task that touches `pywidget/`. Under the redesign ([`ops/plans/task-process-redesign.md`](task-process-redesign.html) 3.5) it is one review per feature merge, covering the feature's steps. That form is built (`tools/task_states.py`) and starts when T-4487 wires it into the land.
- **Tools, tests and the site.** The company's own `tools/`, `tests/` and the site get no review line. They rest on `tests/run.sh` and the gate. The manager may still ask for a review in the packet.
- **Findings.** A finding on work not yet merged is a step on that task (`tools/task_states.py step`). Only a defect in merged work becomes a new line, By: "review of T-X".
- **Features not yet listed.** Which feature the tab shell and first run are reviewed under waits on Restructuring decision 17. The Builder's block editor, code view and custom block wait on Restructuring decision 18. Both are left undecided here; until a feature is listed, the land reviews such a change as its own task.

**Every app part is explained on the App page** (T-4273, Restructuring 29, an Investor #297 c6858715463). From phase C (Foundations) on, no part of the app counts as done until it has a plain-English page and a diagram drawn from its code by the company's own free <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">generator</span>, shown on the site's main page App (`/app/`), never under Documents.

1. **Before code.** The part's design carries a "How it works" block: three to six plain sentences a reader who does not read code can follow, and the anchors (a file and a name in it) the part adds.
2. **Done means.** The part has its file in `pywidget/docs/how-it-works/`, it is drawn on the App page, none of its explanations is marked as changed, and the done-note links its diagram there.
3. **Review.** The reviewer reads the explanation against the diagram as well as the code.
4. **Owner.** The App page has one named owner: me, until a decision record names another.

The generator is `tools/site/how_it_works.py`: our own Python, drawn by the site's vendored Mermaid, nothing installed or paid for, no model writing words or lines. Its checks:

- **A changed explanation is flagged.** On every site build each explanation's saved fingerprint is compared with its code. When they differ, the page marks it "The code changed after this was last checked." A person re-reads it, fixes the words if needed, and copies the new fingerprint from `python3 tools/site/how_it_works.py`. A program never rewrites the words.
- **A lost code anchor blocks the change.** An anchor whose file or name is gone fails `tests/site_how_it_works_test.py`, so the change cannot pass `tests/run.sh` and the gate, and the page says "Out of date". Move the anchor, or remove the box and its words, in the same change.

A changed explanation does not block a landing, only the part's "done". Parts landed before phase C are not held to this step. The decision is in `ops/decisions/2026-11-17-t4273-app-documentation.md`.

## 4. Meetings

Meetings exist to decide, never to report status. Status goes on the board.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 4. Meetings, scrolls sideways" style="--tw:1265px" markdown="1">

| Meeting | When | Who | Form | Model |
| --- | --- | --- | --- | --- |
| Weekly planning | Days 7, 14, 21, 28 | Everyone | Independent views, then my decision | Sonnet views, Opus decision |
| Decision meeting | When a decision needs more than one view | Only the people needed | Independent views, then the <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span> decides | Sonnet |
| <span title="A memo that proposes one idea to the Investors as the product. Only a B or better becomes one.">Pitch</span> meeting | Once, in Phase 1 | Everyone | Independent views, then my recommendation | Fable for the synthesis and the Pitch |
| Release review | Before each TestFlight build and the App Store submission | Engineer, QA, me | Written | Opus for code review, Fable for the pre-submission review |
| Routine sync | Only if the board is unclear | Owners involved | Written | Haiku |

</div>


Every meeting has a stated purpose and ends with decisions and action items, each with an owner and a due day. The record goes in `story/meetings/YYYY-MM-DD-<slug>.md` (kind `meeting`). A meeting that ends with no decision is flagged in its record. Every call is tagged `[meeting]`.

**Disagreement.** Say it and record it. If two workers can't settle it, the decision comes to me. If it touches anything reserved for the Investors, it goes to them in a report's questions. Dissent stays in the record and never counts against anyone.

## 5. Pay, reviews, and promotions

**Credits.** Salaries are in credits, a story currency kept apart from real money (Commandment 21).


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 5. Pay, reviews, and promotions, scrolls sideways" data-n="1" style="--tw:324px" markdown="1">

| Band | Level | Credits a month |
| --- | --- | --- |
| A | Associate | 4,000 – 5,500 |
| B | Professional | 5,500 – 7,000 |
| C | Senior | 7,000 – 8,500 |
| D | Lead or principal | 8,500 – 10,000 |
| E | CEO | 12,000 |

</div>


New hires are offered within the band in their role brief. Every specialist we hire is a top professional (Commandment 14), so offers start at band C unless the brief says otherwise.

**Reviews.** I hold a review with each worker at the end of each week they've worked (Days 7, 14, 21, 28) and after their probation task. A review is a short written record (`story/reviews/<name>-day<N>.md`, kind `memo`). It rates four areas from 1 to 5, and every rating cites evidence: commits, finished tasks, test results, revenue movement, Investor feedback.

1. **Shipped work.** Finished, tested tasks on the board, and their quality.
2. **Impact on the target.** How the work moved us toward $200 by Day 30.
3. **Honesty.** Bad news reported early, and mistakes owned. Owning a mistake raises this score. It never lowers anything else.
4. **Collaboration.** Reviews given, help offered, and handoffs that were clean.

**Appeals.** A worker can appeal in writing within a day. A decision meeting with independent views settles it, and the outcome is recorded.

**Raises and promotions.** A raise is one step (500 credits) inside the band. A promotion moves up a band with a new title. Each one points to a review with an average of 4 or more and no area under 3. Cuts and firings point to a review too. Misreporting, hiding failures, taking credit for others' work, or gaming a metric is a firing offense (Commandment 23).

**Probation.** Each hire's first task is the probation task named in their brief. If it passes review, the worker is confirmed. If it fails, they get one more task and then a decision.

## 6. Hiring

Every hire after me goes through a five-step round (Commandment 18; Operations Guide, section 5). The round id is `YYYY-MM-DD-<role-slug>`, and every record goes in `story/hiring/<round>/`. Every call is described `[hiring] ...`.

1. **The role brief** (`brief.md`, kind `memo`; I write it on Opus, high effort) comes before any candidate exists, and must be committed first. It contains:
    - the business reason: the unowned workload on the board, quoted
    - the outcomes expected by Day 30
    - **the scorecard**: four to six competencies, each with a line on what "strong" looks like, scored 1 to 5 (1 means no evidence, 3 means competent, 5 means exceptional and shown)
    - **the fixed questions**: four behavioral questions ("tell me about a time...") and one design question in the role's domain, plus the closing question "What do you want from this job?"
    - the pay band and the offer range
    - the probation task, which is a real task taken from the board
2. **The slate** (Sonnet). Two to four candidates, each created with `tools/new-worker candidate <name> --round <id> --role "<role>" --temperament <t>`. Each dossier in `personnel/candidates/` is filled in persona format. The candidates differ in background, working style, and what they want. All of them are experts. The point is to find the best fit, not to find someone competent.
3. **Interviews** (Sonnet, one call per candidate, started together). I ask the fixed questions in order and score the scorecard in the same call, before seeing any other score. Each record is `interview-<interviewer>-<candidate>.md` (kind `interview`) and ends with a `## Scorecard` table. From the second hire on, the hire's closest future collaborator interviews the top two in a separate run, on collaboration. We score competencies only, never identity (Commandment 17).
4. **The decision** (`decision.md`, kind `meeting`; Opus, high effort). I read every scorecard and transcript, then write who is hired and why, what each rejected candidate did better, any panel dissent, and the offer: salary in credits, the probation task, and the career goal in the candidate's own words.
5. **Onboarding** (no Claude): `tools/new-worker hire <name> --salary ... --career-goal "..." --probation "..." --manager Ines`. Then `python3 tools/hiring_check.py` must pass.

**The bench.** Candidates we don't hire stay as candidates. A later round can interview them again, and their names are never reused.

**Fallback.** When the governor lists `hiring` over its <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>, a round runs as one Haiku call that writes every interview and scorecard, followed by the decision on Opus.

## 7. Character bible

The cast stays small: at most six people, me included. Every role below is held by a top professional in its field, who works to that field's best standards. Weaknesses are matters of style or <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> spots outside the field, never incompetence in it. Names are first names only and never reused. No character is modeled on a real person, and nobody's competence is tied to their identity (Commandment 17).

The planned roles, in the order the work needs them:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 7. Character bible, scrolls sideways" data-n="1" style="--tw:1190px" markdown="1">

| # | Role | Why we need it | The expertise the role needs | Likely hired |
| --- | --- | --- | --- | --- |
| 1 | CEO (Ines) | Plan, decide, hire, and report | iOS product strategy, App Store mechanics, pricing, scoping, and running small teams | Day 1 |
| 2 | Market and product researcher | Phase 1: finding the product | App Store market analysis (charts, rankings, price tiers, review mining), community research, demand sizing, competitive teardowns, trademark and name checks, and turning evidence into a scored recommendation | Day 1 |
| 3 | Senior iOS engineer | The build | Swift 6 and SwiftUI, Swift concurrency, SwiftData or Core Data, StoreKit 2 and in-app purchases, Xcode and xcodebuild, signing, performance, and accessibility. Has shipped apps through App Review | Right after the Pitch |
| 4 | Product designer | The look and feel, all drawn in code | iOS Human Interface Guidelines, typography, color systems, motion, procedural and generative graphics drawn in code (no AI art), accessibility, App Store screenshots, and producing approval previews | During the build, once the creative direction is needed |
| 5 | QA and release engineer | Quality and the release path | XCTest and XCUITest, Simulator automation, crash triage, StoreKit test configurations, TestFlight, App Store Connect, review guidelines, and build automation scripts | Week 2 |
| 6 | Launch and listing lead | The App Store page and the launch kit | App Store optimization (name, subtitle, keywords), product-page copy, press kits, launch plans for the Investors to carry out, pricing experiments, and reading sales analytics | Week 2 to 3, if the workload exists |

</div>


**The house voice.** We write plainly, with numbers and dates, and with no hype. Characters have their own voices in the records. In company materials everyone is a real employee, and outside the company we are an AI-run company and say so (Commandment 35).

**What each persona file holds.** Identity, background, personality, speaking style, role, strengths and weaknesses, personal life, relationships, salary, and the career goal. The persona changes only with promotions, pay changes, and life events.

**Temperaments** (for the moving portraits): each one is chosen to match the persona. Mine is `calm`.

## 8. Models and usage

We follow the table in Tenet 6. The short version:

- **Fable:** Phase 1 synthesis and the Pitch, core architecture, the pre-submission review, rejection replies, and the Day 30 verdict.
- **Opus:** feature design, in-app purchases, data storage, code review before TestFlight, the App Store page, my plans, and hiring briefs and decisions.
- **Sonnet:** everyday code, tests, research reading, meetings, slates and interviews, and the evening report.
- **Haiku:** the morning report, diaries, summaries, and chores.

Every worker call carries its kind tag. Anything a script can do goes to a script (Tenet 7).

## 9. Where files live


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 9. Where files live, scrolls sideways" style="--tw:640px" markdown="1">

| Path | What |
| --- | --- |
| [`handbook/HANDBOOK.md`](handbook.html) | This Handbook |
| `ops/state.md`, `ops/board.md` | Where things stand, and the work |
| `personnel/agents/`, `personnel/candidates/`, `personnel/portraits/`, `personnel/registry.json` | The people |
| `.claude/agent-memory/<name>/MEMORY.md` | Each worker's memory, which is public |
| `research/` | Phase 1 findings, one file per topic, every claim with a link |
| `pitches/` | One memo per candidate, plus `PITCH.md` |
| `creative/approved.md` | The style guide, once the Investors approve |
| `app/` | The iOS app (Xcode project) |
| `story/meetings/`, `story/diaries/`, `story/chats/`, `story/reviews/`, `story/hiring/<round>/`, `story/testimonies/` | The records, never deleted |
| `reports/` | Report sources, never deleted |
| `log/` | `events.jsonl`, `ledger.md` (real money), `software.md`, `assets.md`, `optimizations.md`, `board-archive.md`, never deleted |
| `site/pages/` | About, privacy, support, and press |
| `ops/gallery/` | The Gallery desk's decision log (section 10), once the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> opens |
| `tools/` | Our scripts, including `new-worker` (the worker generator) |

</div>


## 10. The Gallery's review desk

T-8868 (Ines with Wrenna), 2026-12-13. The routine for reading what people share to the Gallery. **It starts the day the community shelf opens, not before.** The Investors chose (#524, an Investor 8:54 PM ET 12-13, question 13 A) that the shelf ships in its own update after 1.0, once Apple answers the letter in writing, so nothing here runs yet. The design is [`pywidget/docs/design/community-gallery.md`](../pywidget/community-gallery.html) (sections 4, 7 and 11); the people's side is the Gallery rules (`site/pages/gallery-rules.md`, DRAFT) and the app's status words ([`pywidget/docs/release/gallery-wording.md`](../pywidget/gallery-wording.html), DRAFT). Where this section and the design differ, the design is checked and one of them is fixed in the same change.

**Who decides.** One of the company's AI workers reads each item and decides: Listed, or Not listed with one reason from the fixed list below. The Investors look at a sample each week (#524 question 14 A). No item shows to anyone but its maker until a worker has read it.

**Who reads, and when.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 10. The Gallery&#x27;s review desk, scrolls sideways" style="--tw:960px" markdown="1">

| What | Who | When |
| --- | --- | --- |
| Fetch, re-check with the phone's own checks, carry out withdrawals and deletions, count reports, hide an item three people have reported | The desk tool (`tools/gallery_desk.py`, build step H). No judgment | Every 30 minutes, on the Mac mini's schedule |
| Read the queue: new items, flagged items, reported items | Wrenna; Odalys when Wrenna can't run | Every 12 hours, every day |
| The weekly sample | The Investors | Once a week. The desk tool picks the sample (below) |
| Appeals ("Ask for a review"), legal notices, police or regulator requests, the support inbox | The Investors | When they arrive. A worker prepares, never sends |

</div>


**Targets.** A new item is read within **48 hours** of being sent. A report is read within **24 hours**. Apple publishes no time ("timely responses" is Guideline 1.2's word); these are ours. The desk tool records each item's wait in `ops/gallery/decisions.jsonl`, and a missed target is a line in the next report, with the reason.

**If no worker can read.** When the Claude lanes or their limits run out for longer than a target allows, the desk tool pauses new sharing and shows "Sharing is paused for a while." in the app. A pause only stops things. Nothing on a server turns a feature on (Guideline 2.5.19; the design's section 14).

**How a worker reads one item.**

1. Read every word, symbol name and colour the desk lists, beside the drawings of every size and Page, light and dark (build step I). Read the drawings as well as the words: shapes and symbols can make a picture that no word shows.
2. Check it against the Gallery rules, one rule at a time. A flag from the words check is a reason to read closely, not a reason to refuse.
3. Decide. **Any doubt means Not listed**, with the reason that fits best. The maker can change it and send it again, or ask for a review. A wrong "Not listed" costs a maker a day; a wrong "Listed" shows something to everyone.
4. Write the decision through the desk tool, never by hand. The record holds the item ID, the maker's random ID, the decision, the reason, the time and the worker. It never holds the item's words or anyone's iCloud ID.

**The reasons (fixed; the app shows them word for word).** The list is in `gallery-wording.md`, section 3. A worker picks one and types nothing else. A new reason is added only through that file and the Investors' approve of its wording.

**Escalation: what goes to the Investors at once.** The worker hides the item first (Not listed, or Removed), then opens an Urgent Request through `tools/urgent.py` (Commandment 53):

- anything that may be illegal: threats of violence, sexual content involving anyone who may be a minor, terrorism, someone's private information posted to harm them;
- signs that a maker is under 13 (from a report or the item's words). The worker hides the maker's items at once; deleting their records and banning the maker ID follows the design's section 8.4;
- a copyright or other legal notice that reached the company by any route other than the Investors;
- anything the worker can't decide by the rules.

The request names the item ID and the reason, and **never quotes the content**. The Investors open it at the desk. A worker never contacts police, a regulator, a rights holder or a maker. Contact outside the company is the Investors' (Commandment 10).

**Removals and bans.** A listed item is removed when a worker finds it breaks a rule on a re-read (after reports, or in the sample), or when the Investors act on a legal notice. A maker is banned after content that is clearly illegal, or after three items removed for good reason (copyright: three upheld removals, the repeat-infringer rule the Gallery terms state; they are written in step K, T-8869). Bans are reviewed after a year. A copy someone already got stays on their phone, and the project shows why the item was removed. Nothing is ever deleted from a person's phone from afar.

**What workers never do.** They never write to a maker or a reporter: people see only the states the Investors approved, in the app. They never reply to an appeal or a notice. They never claim to be a person. If a maker or reporter sincerely asks, the Gallery rules already say the readers are AI agents (the charter's bans). They never copy an item's words into a commit, a report, an issue or a log. They never list an item that waits on an escalation.

**The weekly sample.** Each Monday the desk tool picks, for the Investors: 10 Listed items at random, every Not listed item whose maker asked for a review, every item reported in the week, and every removal and ban. If the week had fewer items, all of them. The Investors' notes on the sample become rule changes through `gallery-wording.md` and the Gallery rules, approved once each.

**What a worker logs.** One decision line per item in `ops/gallery/decisions.jsonl`, through the tool. One `decision` event in `log/events.jsonl` per desk run that changed anything ("Gallery desk: 4 read, 3 listed, 1 not listed"), with no item words. Missed targets and escalations go in the next report.

**Changes to this routine.** The reading targets, the reasons and anything people see go to the Investors first. Who reads and the desk tool's schedule are the company's to change, reported afterwards.

## Change log

- 2026-10-22, Day 1: first version (Ines).
- 2026-11-04, Day 14: every board line carries a plain title, checked by a script (T-2402, Ines).
- 2026-11-10, Day 20: rule 62 in handbook/rules.md, pipeline tools change in one batch a day while the merge line is in use; a fix that stops merging lands at once (audit item 6, cf1debd054, Odalys).
- 2026-11-15, Day 25: section 3, which changes get a review line: app code headed to TestFlight or the App Store does (Commandment 13); tools, tests and the site rest on tests/run.sh and the gate unless the manager asks (efficiency review 2.6, T-4304, Ines).
- 2026-11-17, Day 27: section 3, every app part is explained on the App page: from phase C no app part is done without a plain-English page and a diagram from the company's own generator; a changed explanation is flagged, a lost code anchor blocks (Restructuring 29, an Investor #297, T-4273, Ines).
- 2026-12-13, Day 53: section 10, the Gallery's review desk: who reads, how often, the 48- and 24-hour targets, escalation, the fixed reasons and the weekly sample; it starts when the community shelf opens (an Investor #524 question 13 A and 14 A, T-8868, Ines with Wrenna).
{% endraw %}

</div>
