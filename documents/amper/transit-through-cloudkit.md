---
layout: "default"
title: "New York train times in any widget, through CloudKit (T-11959)"
section: "documents"
description: "MTA&#x27;s eight subway feeds \u2192 the Mac mini, once a minute \u2192 CloudKit&#x27;s public database \u2192 PyWidget, one station \u2192 the widget. One station is one record of a new type, PWTrains, named nyc_subway_a15, with one text in it\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/transit-through-cloudkit.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/transit-through-cloudkit.md</code></span></div><h1>New York train times in any widget, through CloudKit (T-11959)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-22, for Evan's question on #609 (8:42 AM ET): "What's important is that one could make a widget that
uses NYC train times from the app".

**Status: a design. No train time has gone through CloudKit.** Built since (T-11985): the first two steps of the proof
(section 8), switched off, with made-up trains and a stand-in on the Mac mini. Run for the design, on the Mac mini alone: this page's own code, through the app's own runner, with a folder in CloudKit's place (today's `shared.public`
stand-in, not a record read by name) holding a real B, D, F and M read from December 9; a key's signature; the sizes, from
the MTA's timetable and ten saved reads. Not run: any read of the MTA, any request to CloudKit, the Simulator, an iPhone.

## 1. The answer

1. **Yes, very likely.** The Mac mini copies the times to CloudKit about once a minute, and PyWidget on any iPhone reads
   one station from there. The person types no address and needs no iCloud account, and we rent no server.
2. In Python it is one call. In the Builder it is a three-line function first, then a ready-made "Train Times".
3. The MTA's terms allow it, if no phone asks the MTA itself and the widget says the times may not be real time.
4. The widget shows clock times and how old they are, never a live countdown. How fresh they are depends mostly on how
   often iOS lets PyWidget run, so every such widget needs a Refresh button.
5. What decides it is whether CloudKit takes 496 small records a minute, all day. Apple publishes no number. The first
   proof (section 8) finds out in a day and a night, with made-up trains.

**Is it allowed?** By the MTA's terms (`research/inbound/mta/mta-developer-terms.txt`), yes:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The answer, scrolls sideways" style="--tw:724px" markdown="1">

| Line | The MTA's words | Here |
|---|---|---|
| 6 | "download and host the data on a non-MTA server (maintained by you or a third party) and to make the data available to others who will access that non-MTA server" | The Mac mini downloads, Apple's servers host |
| 7, 11 | "MTA prohibits the development of an app that would make the data available to others directly from MTA's server(s)." | No phone asks the MTA |
| 14 | With over a minute's lag, say it "may not be real time" | In the words that come with every time (section 5) |
| 12, 15 | Never imply that the app "is licensed by MTA", or that the data is "accurate, complete, or timely" | No "official", "live" or "on time" |
| 18, 19 | "You will not modify or delete any of the data." An app may use "some but not all" | Each time and line as the MTA gave it |
| 27, 28 | The MTA may end the feed "at any time for any reason or no reason and without notice" | An off switch that needs no app update |

</div>


- **Our own rule doesn't yet.** #479 and #482 let the Mac mini read the feed only while a test runs, for our Simulator and
  a phone on its Wi-Fi. Reading all day, for everyone, needs a new yes (section 7).
- **Open:** station names are on the MTA's licensing list, and it "charges a fee" (`mta-licensing-program.txt`, lines 8
  and 10). Whether a list of them in a paid app needs a licence is a question for the MTA.
- **Not in Pro.** Apple: "You may not charge any fees to users for access to or use of the iCloud service through Your
  Applications" (developer agreement, Attachment 4, 2.2). New York times belong in the free app.

## 2. The road

MTA's eight subway feeds → the Mac mini, once a minute → CloudKit's public database → PyWidget, one station → the widget.
One station is one record of a new type, `PWTrains`, named `nyc_subway_a15`, with one text in it:
`{"v": 1, "read": 1766411468, "n": [["B", 1766411520, "D03"]], "s": [["D", 1766411610, "D43"]]}`. `read` is the time the MTA
put on its feed (the oldest, where a station's lines come from several); `n` and `s` are the two directions; a train is its
line, its time and its last stop's id.

A phone asks for the record by name, never by a search: by default any signed-in person can add a public record but only
its maker can change it, so a search could return a stranger's. We make all 496 names before the first public build, so
nobody can take one first.

Sizes at 8:30 on a weekday, by the timetable (at 9:18 one real read held 177 trains, the timetable says 179):


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. The road, scrolls sideways" data-n="2 4" style="--tw:979px" markdown="1">

| One record for | Records | A phone downloads | Requests a minute | Saves a day | |
|---|---|---|---|---|---|
| **a station** | 496 | about 1 KB, at most 3 | 3 | 714,240 | **First choice** |
| ten stations | 72 | about 10 KB | 1 | 103,680 | The fallback, if Apple slows us down |
| a line | 29 | 11 KB, at most 25, for each line that stops there | 1 | 41,760 | No: Times Square needs a dozen |
| all | 1 | 390 KB | 1 | 1,440 | No: over our own 256 KB for one value |

</div>


**CloudKit's limits.** [200 records a request, 1 MB a record](https://developer.apple.com/library/archive/documentation/DataManagement/Conceptual/CloudKitWebServicesReference/PropertyMetrics.html):
we are far under. For requests Apple gives no number: an app that ["issues many CloudKit requests in a short time frame"](https://developer.apple.com/documentation/technotes/tn3162-understanding-cloudkit-throttles)
is told to wait, and the wait in Apple's own example is 110,207 seconds, over 30 hours. It names "recurring spikes in
request rates from many devices" too, so phones must never all ask on the same minute.
**Cost:** nothing beyond the developer membership. Apple gives ["up to 1PB of storage for your app's public data"](https://developer.apple.com/icloud/cloudkit/)
(ours is half a megabyte), names no price, and may limit our use at any time (Attachment 4, 3.4).

## 3. How a person uses it

**In Python**, the smallest use is `trains.next("nyc", "A15", way="S").text`: the trains and their age in one line. A widget:

```python
import pywidget_ui as ui
from pywidget import trains
widget = ui.Widget("home_trains", name="Home trains", families=["systemSmall"])

@widget.timeline_provider
def plan(now, state):
    return trains.next("nyc", "A15", lines="BD", way="S").timeline(widget)

@widget.render
def draw(ctx):
    t = trains.shown(ctx)
    rows = [ui.Text("%s  %s" % (r.line, r.clock)) for r in t.rows]
    return ui.VStack(ui.Text("Home, downtown").bold(), *rows, ui.Text(t.note), ui.RefreshButton())
```

Run at 9:26 today, it drew "Home, downtown", "D 9:31", "B 9:34", "D 9:35" and "As of 9:26. May not be real time." It also
planned a new drawing as trains leave, and one that takes the times away after 30 minutes, with no new run. `trains` is a
new module (today's is a sketch in a scratch folder). Old or missing times never raise an error: the words say it.

**Finding "A15".** The MTA lists 496 stations with only 379 different names: four are "125 St", and Times Square is five
stations. So `trains.find("125")` will answer with each one's lines, and `next` will take several stations at once (neither
is in the sketch). The widget shows the person's own label ("Home, downtown").

**In the Builder, first:** a data function, with nothing new to build on the screen. It gives `next` ("D 9:31"), `later`
("B 9:34, D 9:35") and `note` to put in any text, and each moves on by the clock.

```python
from pywidget import trains
def read():
    return trains.next("nyc", "A15", lines="BD", way="S").values()
```

**In the Builder, then:** "Train Times" in the ready-made data, with no code. The person chooses the network, the station (a
search), the lines, the direction and how many trains, and writes a label ([`builder-server-data.md`](builder-server-data.html), "What A adds", without
its server address). **On #609's Component, last:** New York as the fifth network, with the same screens and the same shape
of answer, read from our copy where the other four are asked directly.

## 4. The app, or the widget by itself

PyWidget can use iCloud today; the widget extension can't (`PyWidget.entitlements`, `PyWidgetExtension.entitlements`).


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 4. The app, or the widget by itself, scrolls sideways" style="--tw:1192px" markdown="1">

| Who reads | Where it works, iOS 18 to 27 | Time | Unproven |
|---|---|---|---|
| **(a) PyWidget; the widget draws. For 1.0** | Every build, signed in to iCloud or not | At most 3 s of a run's 5 | A signed-out read, and how long one takes; iOS may put it off on a low battery |
| (b) The widget asks CloudKit's web address | Where widgets run their own Python: our TestFlight builds, and the App Store if T-8358 is approved | At most 1.25 s of a run's 2 | Apple: "a request may not have enough time to complete before the system halts the widget extension". It needs a token Apple describes for websites |
| (c) iCloud in the widget extension | As (b) | CloudKit must start inside 2 s | Its memory and its time |

</div>


**(a) in the code:** one new call beside `shared.public` that the widget's own process refuses; a rule the app already has
(T-4280) then runs that widget in PyWidget from there on. Without the refusal it would keep drawing the phone's last copy,
which nothing renews. The check at save can't do this alone: in a Builder widget it doesn't read the data function.

**When PyWidget runs the widget:** when it is opened, after a save, when iOS gives it time in the background, and on a
Refresh tap. iOS decides how often, so we promise no number: **a person who doesn't tap Refresh may often see "Not updated
since".** A tap runs PyWidget on iOS 27 by design, and did on iOS 26 in the Simulator; iOS 18 to 25 is unmeasured (T-9283).

## 5. Honesty and failure

**How old.** The MTA's own time was 1 to 13 seconds before our read, the copy adds up to a minute, and PyWidget's last run
adds minutes to hours. The age counts from the MTA's time, so it shows a stuck feed and a stopped Mac mini too.
**What an old time is worth.** In our saved reads, a platform's next train was off by a median of 18 to 54 seconds after 2
to 8 minutes. After 17 to 25 it was 83 to 103 seconds, and 8 to 9 minutes for one platform in ten (all from one late
evening). So a time over 30 minutes old isn't shown.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 5. Honesty and failure, scrolls sideways" style="--tw:640px" markdown="1">

| What happened | What the widget says (drafts, for Maren) |
|---|---|
| All is well | "As of 9:16. May not be real time." |
| The MTA, the Mac mini or its internet stopped | The times, and "Not updated since 9:04. May not be real time." |
| Over 30 minutes old, for any reason | No times: "Not updated since 8:31.", and Refresh |
| The phone has no connection | The last times, and "No connection. Last read 9:16. May not be real time." |
| No trains at that station now | "No trains listed. As of 9:16." |
| The MTA ends it | One command on the Mac mini marks every record off: "New York times have ended." |

</div>


**What we control:** those words are in `text`, in `values()` and in our examples, and Train Times and the Component always
draw them; someone's own Python can leave them out. **"Never live":** no "live", "now" or "in 3 min", only a clock time and
when it was read; a train that has left can stay up to 5 minutes. **No MTA look:** a line is its letter or number in the
widget's own type, with no bullet, colour, map or logo. **Names:** without a licence we need, the list shows lines and
distance instead.

## 6. All day on the Mac mini

- **It starts** as the job `cloud_copy` in `tools/jobs_loop.py`, which restarts itself. It is off until
  `ops/jobs_config.json` says `"off": false`. The loop asks every 30 seconds and the copier makes one round a wall-clock
  minute of it: a 60-second job really starts every 60.3 to 61.3 seconds, and once in 26 after 75, so it would lose minutes.
  Tried for half an hour with the real loop and a stand-in: 31 minutes, 31 whole rounds.
- **It costs the machine** 11,520 feed reads and 4,320 requests to CloudKit a day. Measured on the stand-in, a round of
  rush-hour size is 476 KB in three requests 15 seconds apart, so at most 0.7 GB a day goes up; what comes down is by
  estimate under 1 GB. It takes 0.8 s of processor, 20 minutes a day, nearly all of it Swift reading the signer's text: a
  built copy would be quicker, and would lie where a session can change it. A feed takes 8 to 15 ms to decode, up to 0.9 s
  when the machine is full. No feed is kept; the log is 0.3 MB a day.
- **It opens nothing.** The Mac mini only sends, so what [`ops/plans/hosted-server.md`](../company/hosted-server.html) (part E) holds against a public server
  here doesn't apply, except that it isn't always up: five restarts since October 21.
- **Who notices:** the job tells the coordinator after 10 minutes without a good save. If the whole Mac mini is off, only the
  widgets say so, or an alert an Investor sets in Apple's CloudKit Console. Apple's reviewers would see it too.
- **It costs no money.** These would: a $6.00-a-month server, if the copying should leave the Mac mini (Evan, December 9:
  "not hosted locally by us"; the same program, no app update), and an MTA licence, if one is needed.

## 7. What only an Investor can do

1. **For the first proof, approve the signer and add its key:** about 7 minutes in two visits, none of it at the Mac mini.
   [`ops/plans/new-york-trains-key.md`](../company/new-york-trains-key.html) is the card, with the file's whole text, the clicks and how each is undone. Reply
   approve; on your own computer, add the four lines we post at icloud.developer.apple.com; reply with the Key ID it shows.
   The secret half is made inside the Mac mini's security chip, which gives it to nobody. A file of yours reads each
   request, answers only the jobs loop, and signs nothing but whole train records for CloudKit's development side.
2. **For real times, say yes on #609:** "The Mac mini may read the MTA's eight subway feeds once a minute, all day, for
   anyone's widget, and keep no copy of each read."
3. **Before the first TestFlight build with trains:** #487's step 15, with `PWTrains` on its list. We post fresh directions.
4. **Before the App Store:** ask the MTA if the station list needs a licence, or tell us to ship it without names.

## 8. The first proof, then the build


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 8. The first proof, then the build, scrolls sideways" data-n="1" style="--tw:597px" markdown="1">

| | What | Time | Needs |
|---|---|---|---|
| P1 | **Built (T-11985).** Made-up trains for 496 stations as signed records, tried on a stand-in: `pywidget/relay/cloud_copy.py`, its test | 45 min | |
| P2 | **Built, switched off.** The job and its log: `tools/jobs_loop.py`, `tests/jobs_loop_test.py`; the signer, as a proposal, and its test: [`ops/plans/new-york-trains-key.md`](../company/new-york-trains-key.html), `tests/cloudkit_sign_test.py` | 45 min | |
| P3 | The approve, then the key | 7 min | An Investor |
| P4 | `cloud_copy` switched on: a round a minute for 24 hours, in CloudKit's development side, read back with `cloud_copy.py report`. Two rounds on December 24 saved nothing: step 6 below | None of ours | The Mac mini |
| P5 | PyWidget reads one record by name: `SharedCall.swift`, `SharedCloudKit.swift`, their tests | 45 min | MacBook |
| P6 | 20 timed reads signed out in the Simulator, then on an iPhone on Wi-Fi and on mobile data | 45 min | MacBook, iPhone |
| P7 | A real read: the B, D, F and M feed by the test relay, as #479 allows, made into records and drawn on the Mac mini alone | 45 min | |

</div>


**It works if** 1,425 of the 1,440 rounds are saved whole, Apple never asks us to wait over a minute, and 19 of 20 reads on
the iPhone take under 3 seconds. **If Apple slows us down:** the same day again with ten stations a record, then with a round
every two minutes. **If that fails too,** this road is closed and the $6.00 server is the other one. Still open after it:
whether CloudKit's live side has the same limits, whether the key works there, and the seven feeds we have never read.

### P3 and P4, step by step (the Operator)

1. **Post the card:** `python3 tools/request_card.py ops/plans/new-york-trains-key.md --label proposal --out
   ops/requests/new-york-trains-key-issue.md`, then the line it prints. One comment, "Not applied automatically", follows
   by itself and is right: the card names no test, so only an approve applies it.
2. **After the approve,** the file is added when the session ends. Then set `"off": false` for `cloud_copy` in
   `ops/jobs_config.json`, and run `tools/install-launchd.sh --jobs` once, so that the running loop knows the job.
3. **A minute later:** `python3 -I pywidget/relay/cloud_copy.py key --state .git/company-jobs/cloud_copy.json`. The step
   that added the file closed the issue, so open it again: `python3 tools/requests_close.py reopen N`. Then comment
   "Please add these four lines on Apple's page and reply with the Key ID.", with the four lines under it. Keep those
   words: a comment that asks for nothing lets the request sweep close the issue. If the first command says there is no
   key yet, `ops/runs/jobs.log` has the signer's reason: post that on the issue instead, and switch the job off.
4. **With the Key ID:** the same command with `--id` and the ID. The next minute sends the first round.
5. **After ten minutes, and after a day:** `python3 -I pywidget/relay/cloud_copy.py report --log ops/runs/cloud_copy.jsonl`.
6. **If it says NOT_FOUND,** as both rounds of December 24 did, `PWTrains` is most likely missing on the development side.
   Apple says an app's first save makes a record type there, and doesn't say whether a save with a server's key does. So
   after a failed round the copier sends one record alone. If that is saved, the type is there and nobody clicks anything.
   If it is refused and CloudKit's words name the record type, ask an Investor for this, on their own computer:
   1. icloud.developer.apple.com > CloudKit Database > `iCloud.app.pywidget` > **Development**.
   2. Schema > Record Types > "+". Name: `PWTrains`. Create Record Type.
   3. Add, next to Record Fields. Name: `value`. Type: String. Save Changes.

   While its job is on, the copier tries again by itself, at most 15 minutes later unless CloudKit names a longer wait. If
   the words don't name the record type, ask nobody yet: read the row's `reasons` first. PyWidget reads a record by its
   name, which needs no index. If the refusal is ACCESS_DENIED instead, the type most likely lacks a permission: Apple's
   schema page lists World read, Authenticated create and Creator write for a public type. No page we have read says where the Console shows them, or whether a new type
   has them.

For a new key, once an Investor has deleted the old one in Keychain Access: remove `cloud_copy.public.pem` and
`cloud_copy.key_id` in `.git/company-jobs/`, and go on from step 3.

### Build steps

Each at most 45 minutes. A path that starts with `ios/`, `relay/`, `python/` or `docs/` is under `pywidget/`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Build steps, scrolls sideways" style="--tw:892px" markdown="1">

| # | Step | Files | MacBook | 1.0 |
|---|---|---|---|---|
| 1 | After the yes: the guard's all-day road to the eight addresses, and a first read of the other seven | `tools/terms_guard.py`, `tests/terms_guard_test.py` | | Yes |
| 2 | All eight into station records, tested on those reads (we assume they have the first one's shape) | `relay/cloud_copy.py`, `pywidget/tests/relay/test_cloud_copy.py` | | Yes |
| 3 | The alarm and the off switch | `tools/jobs_loop.py`, `tests/jobs_loop_test.py`, `relay/cloud_copy.py` | | Yes |
| 4 | The read finished: 3 seconds, then the last copy; the refusal, tried with a Python widget and a data function | `SharedCall.swift`, `SharedCloudKit.swift`, `SharedStandIn.swift` in `ios/Shared/SharedData/`, `SharedCallTests.swift` | Yes | Yes |
| 5 | `pywidget.trains`, from the sketch, with several stations in one call | `trains.py`, `shared.py` in `ios/App/Runtime/pywidget/`, `shared_standin.py`, a new `test_trains.py` | | Yes |
| 6 | The station list and `find` | A new `tools/nyc_stations.py`, one JSON file beside `trains.py`, its test | | Yes |
| 7 | The page with both examples, tested; the privacy draft | `documents/app/new-york-trains.md`, `docs/guide/widgets.md`, `docs/release/privacy-policy-draft.md` | | Yes |
| 8 | A day on an iPhone: how old the times got, how long Refresh takes | A note | Yes | Yes |
| 9, 10 | "Train Times": its data, sample and credit, then its settings on the screen | `ready.py`, `catalog.py`, `compiler.py` in `python/pywidget_builder/`; `ios/App/Builder/BuilderReadyData.swift`, a UI test | For 10 | Can wait |
| 11, 12 | Road (b): the widget asks by itself | `ios/Shared/Bridge/LaneDevice.swift`, `NetFetch.swift`, `trains.py` | Yes | Can wait |
| 13, 14 | New York in the station search #609 builds (its pieces 8 to 11), then as its fifth network | With that Component | Yes | Can wait |

</div>


So: five steps of ours for the proof, then eight for Python and the Builder's function. Four of the thirteen need the MacBook.
{% endraw %}

</div>
