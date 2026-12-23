---
layout: "default"
title: "Builder widgets and our server: only the trains are left (T-11771)"
section: "documents"
description: "Both answers need all of (a) to (d), because Day phases takes a private address today. Where A adds something, it says so. What each decision becomes in each build is in one table after (d)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-server-data.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-server-data.md</code></span></div><h1>Builder widgets and our server: only the trains are left (T-11771)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-22, with Pernille's runtime facts of the same night. The design note and test plan for T-7923 (Connect Builder widgets to the Mac mini server), from an Investor's #325 c7561790958 (1:36 PM ET 12-09).

**Status: reviewed by Pernille, 2026-12-22; ready to build. Nothing here is built.** Not proven yet: whether a widget on an iPhone may ask our server by itself, whether it may use a number as the address, whether a run that gets no answer stays inside its 2.0 s there, and that `keep_last` is enough (the last section before the test plan). Words a person reads are drafts for Maren. "The server" is the relay on the Mac mini, `pywidget/relay/subway_relay.py`. "PyWidget" is the app itself, as against a widget on the Home Screen. Paths are under `pywidget/` unless they begin with `documents/` or say "repository".

## What is there today

Read in the code on 12-22; "run" where it was also tried that night.

- **The server** answers `GET /arrivals?stop=&routes=&limit=` with the next trains at one stop. It listens only on the Mac itself or a private address. **No server stands all day:** real trains come only inside a test window of at most 120 minutes (`--mta-bd --minutes`; <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span> #479 A and #482). A saved feed file has no such window.
- **Day phases** asks it with `feed.get`, at the address typed in "Your Server" on its page. Get gives the widget as a Builder design (T-10009, 12-16; `PremadeDesigns.held`), so it already is a Builder widget that reads our server. It has shown real trains only in the Simulator, inside such a window (10:58 PM ET 12-08 and 9:16 AM ET 12-09).
- **A widget of your own can already do it** (run). A plain data function of about 15 lines, one Text setting and the Builder's switch between displays drew the server's trains, and "Server not reachable" when it was gone. No new kind of block is needed for that.
- **Nothing sends to the server.** The games ship with Game Center only (`ios/App/Runtime/pywidget/match.py`).
- **The address is not checked.** The page saves any text up to 200 characters. The widget finds out later, and then shows inside words (run): "Your server did not answer (offline)." or "url must start with https:// (pywidget.net sends nothing unencrypted)".
- **PyWidget has no words for iOS's local network question**, in any build (`ios/project.yml` and the three Info.plist files), and no exception to iOS's HTTPS rule.

**Who asks the server depends on the build** (`WidgetLane.extensionFlag`, `ios/Shared/LaneGuard.swift`):


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What is there today, scrolls sideways" style="--tw:640px" markdown="1">

| Build | Who runs a widget's Python, and so asks |
|---|---|
| App Store; a plain build from Xcode, on a phone or in the Simulator | PyWidget only: when it is opened, after a save, and in the background refreshes iOS allows. The widget draws what PyWidget saved |
| Internal TestFlight, every one since 12-10 (T-8088) | The widget itself, at most every 15 minutes. PyWidget after a save or a change |
| App Store, if the Investors approve T-8358 | As internal TestFlight |

</div>


## The relay page's four open points

`docs/design/game-relay.md`, "What the Builder half still has to settle":


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The relay page&#x27;s four open points, scrolls sideways" style="--tw:640px" markdown="1">

| Point | Now |
|---|---|
| 1. The address on the phone, with the Simulator's default | Settled in (a). There is no default |
| 2. HTTPS, the certificate, iOS's question, who asks | Settled in (b), except what only a real iPhone can tell |
| 3. The seat token and the join code | **Gone** with the games |
| 4. A data source, a move action, "Server not reachable" | The move is **gone**. The state is settled in (c). The data source is option A |

</div>


## Decisions, the same for A and B

Both answers need all of (a) to (d), because Day phases takes a private address today. Where A adds something, it says so. What each decision becomes in each build is in one table after (d).

### (a) The address

**Typed** on the widget's own settings page, in "Your Server", one address for one widget. A puts the same field in the widget's Setup. *Why:* a run already gets its widget's own settings, in PyWidget and in the widget (`bound.py`). One address for the whole app would need a new store, a new way into the widget and a new screen, for a field that a hosted server makes optional.

**Stored** in that widget's settings file in the App Group, `scripts/<widget key>/premade.json`, as today. Not in the Keychain: an address is no secret. To keep it so, an address that holds a user name or password is refused.

**Checked twice,** so a slip is caught where it is typed and not on the Home Screen:

1. *When the field is left, with no network.* Spaces go; `https://` is added when nothing is there; a trailing `/`, `/arrivals` and any query are dropped, so a pasted link works. Refused, with the reason under the field: `http://`, a user name or password, no host, a bad port, more than 200 characters, the MTA's own hosts (the recipe's list), and on a real iPhone `127.0.0.1`, `localhost` or `::1`, which are the iPhone itself. A refused address is not saved. Emptying the field clears the address (today a field with a `format` refuses that). One table of cases holds Python and Swift to the same answers, as the service recipes' table does. In the page's declaration it is `format: server`, beside today's `format: github-repo`.
2. *Then PyWidget asks the server once* and says what came back: **Check**, in (b).

**No default, not even in the Simulator.** The tests type `https://127.0.0.1:8787` themselves, as `DayPhasesSeenTests` does. *Why:* a field's default is part of the design file, so it would travel with every copy, and on a real iPhone that address is the iPhone itself. A adds one rule: a `format: server` field with a `default` is refused by both readers.

**What is shared with a design, and what never is:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: (a) The address, scrolls sideways" style="--tw:640px" markdown="1">

| Where the widget goes | The address |
|---|---|
| Export, PyWidget's own backup, a project file sent to someone | Not in it: settings are kept outside the project. The other person sees "No server yet" |
| The iPhone's own backup | In it, as every setting is |
| A copy in the community Gallery | Not in it. Under A, a widget with Train Times can't be sent there at all until the server is public: it would arrive empty for everyone |
| Edit with AI | Not sent: it gets the project's files only |
| A kept answer, or the sample of a data row | Holds the answer, never the address |
| What a person types in a function's "Run with" | Kept in the project's `samples/`: an export leaves it out today, Edit with AI can read it |
| The widget's words, a run's row, a tester's exported measurements | The reason in words, never the address |

</div>


**One hole, found by trying it (12-22).** A person can still type an address into another field's default or a layer's words, and send that widget to the Gallery. Its word check (`python/pywidget_builder/wordcheck.py`) refuses `https://…` and numbers such as `192.0.2.10:8787`, but lets `server.local`, `localhost:8787` and `[2001:db8::20]:8787` through. Step 2 closes it for both answers.

### (b) HTTPS and iOS's local network question

**HTTPS only, with no exception in any build.** *Why:*

- Our own code refuses `http://` before anything is sent (`net.py`, `NetFetch.swift`, and again on a redirect), so an exception in the Info.plist alone would open nothing.
- The exception that would do it, `NSAllowsLocalNetworking`, opens `http://` to every local name and number at once, for every widget and script, not to one server.
- On another Wi-Fi the same private address is a stranger's device. The certificate is what stops the widget from believing it.
- A hosted server has a public certificate, so the exception would come out again.

**The certificate:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: (b) HTTPS and iOS&#x27;s local network question, scrolls sideways" style="--tw:484px" markdown="1">

| Where | What makes it trusted |
|---|---|
| Simulator | `ios/scripts/make_test_tls.sh` makes a throwaway one for 127.0.0.1 (2 days); `xcrun simctl keychain <id> add-root-cert`. Works today (the 12-08 and 12-09 runs) |
| The company's iPhone | Nothing. The phone check needs none: "certificate refused" proves that the request arrived |
| An Investor's iPhone | A certificate made for the server's address, installed and trusted by hand in Settings. Only if an Investor wants live trains on it; no step here waits for it |
| A hosted server | A public certificate. Nothing to install, and iOS asks nothing |

</div>


**iOS's question.** PyWidget gets `NSLocalNetworkUsageDescription`, which is T-0047, still open. Draft: "PyWidget connects to a server or device on your Wi-Fi when you give a widget its address, or run a script that asks for one." It goes in the app only: "the app's `Info.plist`, not to the app extension's" (TN3179).

**When iOS asks.** Right after a person types an address, with PyWidget open. Check runs by itself when a new address is saved, before the widget's own run, and again on a tap. It waits up to 10 seconds, because iOS "may deny the operation immediately, before the user has responded to the alert". Calendar is asked for the same way, when its data is added. Today the run after a save would bring the question, in iOS's stock words, and that first try would most likely fail as "offline".

**Who asks the server: whichever process runs the widget, as today.** In App Store and plain builds that is PyWidget. In internal TestFlight builds it is the widget itself. Nothing is added to choose between them. *Why let the widget ask where it may:* it is the Investors' rule ("Making it run inside the widget should be the default for scripts that are able to run inside the widget", an Investor #325 c7278302723), and train times are old within minutes, while PyWidget's background runs come when iOS allows them.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: (b) HTTPS and iOS&#x27;s local network question, scrolls sideways" style="--tw:442px" markdown="1">

| What we know of a widget that asks by itself | Source |
|---|---|
| "In general, app extensions share the Local Network privilege state of their container app" | TN3179 |
| An extension that counts as running in the background, before the person has answered, is refused "without presenting the local network alert". So PyWidget must ask first | TN3179 |
| "The simulator doesn't support local network privacy." Our Simulator runs prove the request, and nothing about this question | TN3179 |
| **Not known:** whether a WidgetKit extension counts as one of these. The page names no widget | Only an iPhone |
| **Not known:** whether iOS's HTTPS rule lets a private *number* through on an iPhone: since iOS 17 it "no longer allows connections to IP addresses by default" (NSAllowsLocalNetworking). Our Simulator reached https://127.0.0.1 with no exception | Only an iPhone |

</div>


Step 1 asks the company's iPhone both. **No other step waits for its answer** (an Investor #325 c7266537020: no phone test gates work), because the answer changes two small rules and not the design. If a widget can't ask, a widget that reads a typed server is kept in PyWidget, by a rule beside each of the two that keep Weather there (`ios/App/Runtime/_pywidget_runtime/lane.py`: one for the ready-made file, one for a copy in the Builder). Internal TestFlight builds then behave as App Store builds do. If a private number is what iOS refuses, the person types the server's `.local` name; no exception is added.

### (c) When the server can't be reached


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: (c) When the server can&#x27;t be reached, scrolls sideways" style="--tw:1257px" markdown="1">

| State | `feed.get`'s word | On the widget | Check, in PyWidget |
|---|---|---|---|
| No address | none | "No train times", "Add your server's address in Settings." (today's words) | Check is off |
| Not reachable | offline, timeout | "Server not reachable", "It answers only on its own Wi-Fi." | "Server not reachable. Is this iPhone on the server's Wi-Fi, and is the server on?" |
| iOS was told no | offline, we expect; a widget can't tell | the same | "PyWidget isn't allowed on your local network. Turn on Local Network for PyWidget in Settings." and **Open Settings** |
| Certificate | refused | "Server not trusted", "Open PyWidget and tap Check." | "This iPhone doesn't trust the server's certificate." |
| Answered without trains | status, bad_json, too_big | "No train times", "Your server answered without any." | "The server answered, but not with train times." |
| Times over 30 minutes old, or the day's 144 requests are used up | any; budget | "No recent times", "Open PyWidget to update." (today's words) | none |
| Fine | none | the trains | "Your server answered at 7:31 AM." |

</div>


The widget never shows an inside word or the address. PyWidget can tell the third row from the second, though not from the request itself: Check also opens a connection with Apple's Network framework, which waits with the reason `localNetworkDenied` (TN3179). It may say so while iOS's question is still open, so Check counts its 10 seconds from when the question closes.

**Never a hang.** A widget's own run makes one request of 1.25 s at most (its 2.0 s, less 0.75 s kept back to draw), and the widget's whole turn ends by 4.0 s, whatever happens. A run in PyWidget waits 3 s. Check waits 10 s, with progress shown, and the page can be left. A widget's run that passes 2.0 s is stopped and shows the failed mark; a second one in a later process, with no good run between, moves the widget to PyWidget until its code or the app changes. Away from the server a run can wait its whole 1.25 s, so this will be close: steps 1 and 10 read how long the runs took, and if they come near 2.0 s, Day phases waits less.

**The next try comes 15 minutes later, in the travel hours. Today it doesn't** (run). After one failed answer at 7:00 AM, the Builder design that Get gives asks again at 5:15 PM, in every build. Day phases placed as it is asks at 4:55 PM where the widget asks, because its "No train times" view names no time to refresh, and from 7:30 AM where PyWidget does (its old-data mark). The design also never asks just before a travel phase: after a noon run it says "No recent times" from 5:00 to 5:20 PM. The cause is Pernille's (T-10009): `day_phases.layers` drops when to ask next. Step 6 repairs both, in every build: a data function may return `ask_again`, in seconds, with its values, and `bound.py` makes it the timeline's policy. A copy someone made with Get before steps 5 to 7 keeps its own older file. *Since T-10029 (12-22) the Builder design's half is closed without `ask_again`:* a data function that reads outside data asks again after 15 minutes, answered or not, and one its `only` hours turned away asks as they open, less the lead (7:15 AM after a failed answer at 7:00; 4:50 PM after a noon run; `AsksToRunAgain` in `tests/widgets/test_premade_builder.py`; `documents/app/timed-screens.md`). For step 6 that leaves Day phases placed as it is, and `ask_again` only for a function that wants another pace: decide there whether it is still needed.

**The last times are kept, up to 30 minutes.** This matters most on the way out: the next refresh is off the home Wi-Fi.

- *When PyWidget asks,* they are kept already (run): `feed.get` holds the last answer for an hour, and Day phases shows it with "Last read" in place of "Updated", then says "No recent times" at 30 minutes. Nothing to build.
- *When the widget asks by itself,* nothing is kept (run): one failed run replaces good times with "No train times". A widget may not write the shared folder, so neither `feed.get` nor a function's own store (`kept`) can hold its answer. This is new:
  - A run whose request got no answer says so on its timeline: `keep_last: 1800`, how many seconds old a stored drawing may be and still stand. PyWidget's run says it too when it draws an answer it had kept, or older times could replace the widget's own. Day phases placed as it is sets it in its own file, not in the shared `_premade.py`: the copy Get gives runs that file on the frozen `premade_v1`, where a new argument would stop it. A Builder widget's data function returns `keep_last` with its values, and `bound.py` puts it there.
  - `RunResultSink.finish`, the one place that stores a drawing, already lets a newer drawing stand, in just the builds where the widget asks by itself (`newerTreeStands`). There, in the same locked step, it now also lets the stored drawing stand when the new one says `keep_last`, and the stored one doesn't and is younger than that by its `sampled_at` (one dated ahead of the clock never stands, as today). The next try still comes 15 minutes later: `LaneRerunRule` counts from the last run, whatever it stored.
  - *Decided in the review:* the seconds are `keep_last`'s own, not the stored drawing's `stale_after`. The Builder design has no `stale_after`, so the rule would never have held for the widget Get gives; and giving it one would put iOS's old-data clock on its Today and Night views.
  - Never after a save, an edit or a tap: there the person must see what happened. PyWidget's runs say which it was (`RunInfo.trigger`). The widget's own runs carry no trigger, so `ExtensionLane` has to hand a tap over.
  - The kept drawing ages by itself: a train that has gone drops off, and at 30 minutes it says "No recent times". Placed as it is, Day phases does so today. The Builder design doesn't, when each stop has the six trains it asks for (run, at three times of day): one run has room for five entries, 20 minutes, and the last stays up with its trains. Step 6 spaces them at 0, 5, 10, 15 and 30 minutes, which fitted at all three (run).

*Why not an error:* an error keeps the last drawing too, but puts the failed mark on the widget at once (`WidgetStatus.showsBadge`), each time you leave home. *Why not PyWidget's last answer:* a widget can read the store that PyWidget wrote (run), but where the widget runs by itself PyWidget seldom does, so that answer is usually hours old.

### (d) App Review

A reviewer can't reach a server on our Wi-Fi, so **nothing that needs one is in the App Store build.**

- **The rule:** while the train recipe says `"status": "test"` (`ios/App/Runtime/services/nyc-subway.service.json`), an App Store build is made without Day phases (its file, design, catalog entry and sample picture, and its rows in `pro-flags.json` and `premade-titles.json`) and, under A, without the Train Times row. The list under Edit Widget is made from the flag file (`WidgetChoices.premades`), so with its row left there it would still offer a widget that can't draw. An external TestFlight build, which Apple reviews too, counts as an App Store build here. Debug and internal TestFlight builds (`PYWIDGET_TESTER_PRO`) keep them. The day the recipe says `released`, they are in, with no other change.
- The recipe file itself stays in every build. It is also what refuses the MTA's own servers, which their terms ask for.
- *Left out, not switched off:* "Don't include any hidden, dormant, or undocumented features in your app" (2.5.19), and "Enable backend services so that they're live and accessible during review". The launcher widgets are left out by build in the same way.
- *Not a sample mode:* a built-in demo needs "prior approval by Apple", for an app whose login can't be shared (2.1).
- **What the reviewer sees:** no train widget and no server field. iOS's question appears only if they give a script, or Site status, a local address.
- **Review notes, now (DRAFT):** "PyWidget asks for Local Network access only when a person's own script or widget connects to a device on their Wi-Fi. Nothing in the app needs it for review."
- **Review notes, once hosted (DRAFT):** "Day phases shows New York subway times from our own server, live during review. Add it from the Gallery; no account or address is needed." No private address ever goes in the notes.
- Two release questions stay with the Investors: the paid server (#420; the plan is [`ops/plans/hosted-server.md`](../company/hosted-server.html)), and the MTA's licence for station names in a paid app (`docs/research/T-4673-mta-terms.md`). Day phases is on their Pro list "once it has buttons" (#324 A), so the question above tells them it is left out.

### What each decision becomes in each build


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: What each decision becomes in each build, scrolls sideways" style="--tw:960px" markdown="1">

| Decision | PyWidget asks: App Store and plain builds | The widget asks: internal TestFlight builds |
|---|---|---|
| (a) The address and its check; (c) the words | the same | the same |
| (b) HTTPS only, the certificate | the same | the same; whether a certificate trusted by hand also counts in the widget is not known |
| (b) iOS's question | from Check, or PyWidget's next run | from Check. The widget then relies on PyWidget's answer (not known) |
| (b) If a widget may not ask | nothing changes | a widget that reads a typed server stays in PyWidget, and this column becomes the left one |
| (c) The wait | 3 s | 1.25 s |
| (c) The next try | after 15 minutes too, but when iOS gives PyWidget a background run | after 15 minutes (both from step 6) |
| (c) The last times | kept already, and shown for 30 minutes | not kept today; steps 7 and 8 keep them for 30 minutes |
| (c) How old the times get | as old as PyWidget's last run | about 15 minutes in the travel hours; up to 30 in the Builder design until step 6 |
| (d) Day phases is in it | App Store: no, until the server is hosted. Plain: yes | yes |

</div>


So until the server is hosted, the App Store half of the left column is about a person's own widgets only. If T-8358 turns the widget's own runs on in App Store builds, they move to the right column. Its limits, as written today, keep 2.0 s for a refresh but give a button's function 1.0 s in all, which leaves a request 0.25 s. That is too little, so a button that asks a server would have to run in PyWidget there.

## What A adds

One more row of ready-made data, `train_times`, in the Connect list under "From the web". Not a new kind of layer, and nothing is sent. Measured against today, it saves a person about 15 lines of Python and one setting added by hand.

- **It brings its settings with it:** Your Server, Station, B Trains, D Trains. Today a row can't: the person adds the place for Weather colours by hand. The row gets a list of fields, added once; a second row uses the same ones. This is most of A's work (steps 12 and 13).
- **Station** offers the two stops Day phases already names, 125 St downtown and 34 St uptown. More stops ship more of the MTA's list, so they wait for the licence question.
- **What a layer can show:** the next train in words, its line, its time, the next six for a Repeat, the station, the time read, a `status` (`ok`, `old`, `waiting`, `problem`, as Web data has) and a `message` in (c)'s words. `status` goes by the answer's age: a widget's own Old After counts from its last run, so a run that failed politely would look fresh. When a train has gone, the next one takes its place with no new run (T-7930's timed values).
- **Its sample is made-up trains,** as every row has one, so the canvas draws before any server is set.
- **The MTA's two notices come along,** "May not be real time" and the credit, as one line: `ready.CREDITS` takes one for a row, as Weather colours has. The compiler draws it in the corner when the design doesn't.
- **Its request is the widget's own, `feed.get`.** Not Web data's road (`feed.on_terms`): that asks only in PyWidget, and Web data refuses private addresses and every port but 443, on purpose.
- **The Test button passes the saved settings.** Today a data test gets none, so Test would always say "Add your server's address".

## If the server is hosted later (T-7924)

Nothing above is undone.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: If the server is hosted later (T-7924), scrolls sideways" style="--tw:512px" markdown="1">

| Piece | On that day |
|---|---|
| Address | The recipe's `address` goes from `"person"` to `https://` and the server's name; `feed` gets one step that reads it. The recipe format takes no port, so the server answers on 443. "Your Server" stays, optional: empty means PyWidget's own |
| `/arrivals` and its answer | The same |
| HTTPS, iOS's question | A public certificate, no question. No exception to take out, because none went in |
| Words, last times kept | The same, and worth more: a phone has no signal in a tunnel. "It answers only on its own Wi-Fi." shows only for a typed address |
| App Store build | The recipe says `released`, and Day phases (and A's row) are in |
| Privacy policy draft | "No server of ours" stops being true and must change first |

</div>


[`ops/plans/hosted-server.md`](../company/hosted-server.html) says a release would "point the Builder's server setting" at the hosted address. There is no such setting in the code; the recipe's `address` is the place.

## Build steps

Each fits one sitting of about 45 minutes, builds and is tested by itself, and is reviewed by the other of us. **B is steps 1 to 10. A is steps 1 to 16.**

**What waits for what.** Steps 2 to 9 don't wait for step 1, for any phone, or for the Investors' answer: they are the same whatever the iPhone says and whichever letter comes back. Steps 1 and 10 run when the company's iPhone is free, and their findings are written into this note. Steps 7 and 8 matter only where the widget asks by itself, so they can come after 9; their Simulator check then moves with them. Only steps 11 to 16 wait for an answer, A.

*Decided in the review:* leaving Day phases out of App Store builds, step 8 before, is a line of its own (below): the Investors' ask doesn't need it, and it is owed only before the first App Store build. Step 6 is new: without it one failed try costs most of a day.


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: Build steps, scrolls sideways" style="--tw:724px" markdown="1">

| Step | What | Files |
|---|---|---|
| 1 | Ask the company's iPhone, with today's app: may the widget itself reach the server, may it use a number, and how long a run without an answer takes. Built with the widget's own runs on, by the command T-10618 used on that iPhone on 12-21 (*decided in the review:* so the phone tool needs no new switch) | `ios/UITests/ServerOnPhoneUITests.swift` (new) |
| 2 | One check for an address, in Python; the Gallery's word check refuses local names | `ios/App/Runtime/pywidget/feed.py`; `tests/stdlib/server_address.fixtures.json` (new); `tests/stdlib/test_server_address.py` (new); `widgets/premade/day_phases.py`; `tests/widgets/test_premade_day_phases.py`; `python/pywidget_builder/wordcheck.py`; `tests/builder/test_wordcheck.py` |
| 3 | The page refuses a bad address and says why; what was typed stays in the field | `ios/project.yml` (step 2's table, for the Swift tests); `ios/Shared/ServerAddress.swift` (new, with its link in `ios/Core/Sources/PyWidgetCore/`); `ios/App/Pages/PremadeSettings.swift`; `ios/App/Pages/SettingsPage.swift`; `tools/premade_catalog.py`; `widgets/premade/day_phases.py` and its `catalog/day_phases.json`; `ios/Tests/Core/ServerAddressTests.swift` (new); `ios/Tests/Core/PremadeSettingsTests.swift`; `docs/design/premade-inputs.md` |
| 4 | Check, and the words for iOS's question (closes T-0047's local network part) | `ios/project.yml`; `ios/App/Info.plist`; `ios/App/Pages/ServerCheck.swift` (new); `ios/App/Pages/SettingsPage.swift`; `ios/Localization/Localizable.xcstrings`; `ios/Tests/ServerCheckTests.swift` (new) |
| 5 | Plain words for each state, and the docs page: "Your own server", with the 15 lines for a widget of your own | `widgets/premade/day_phases.py`; `tests/widgets/premade_designs/day_phases_design.py`; `widgets/premade/day_phases.blocks.json`; `tests/fixtures/builder_blocks_split.json` (the design's digests); `tests/widgets/test_premade_day_phases.py`; `tests/widgets/test_premade_builder.py`; `tests/bridge/test_bound.py`; `documents/app/outside-data.md` |
| 6 | The next try: 15 minutes after a failed one. The Builder design asks when the ready-made widget does, and one run reaches its own "No recent times" | `ios/App/Runtime/_pywidget_runtime/bound.py`; `widgets/premade/day_phases.py`; `docs/design/bridge-contract.md`; `tests/bridge/test_bound.py`; `tests/widgets/test_premade_day_phases.py`; `tests/widgets/test_premade_builder.py` |
| 7 | The last times are kept where the widget asks: the run says so | `python/pywidget_ui/__init__.py`; `ios/App/Runtime/_pywidget_runtime/bound.py`; `docs/design/viewtree.schema.json`; `docs/design/bridge-contract.md`; `widgets/premade/day_phases.py`; `tests/bridge/test_bound.py`; `tests/widgets/test_premade_day_phases.py`; `tests/widgets/test_premade_builder.py` |
| 8 | The last times are kept where the widget asks: the stored drawing stands | `ios/Shared/TreeTimeline.swift`; `ios/Shared/Bridge/RunResultSink.swift`; `ios/Shared/Bridge/WidgetRunLog.swift`; `ios/Shared/ExtensionLane.swift`; `ios/Tests/ExtensionLaneTests.swift` |
| 9 | Seen in the Simulator, in both kinds of build | `relay/make_test_feed.py` (new: made-up trains from now on, so no check reads the MTA); `ios/scripts/feed_check_server.py` (answers `/arrivals` too, then goes down when told); `ios/UITests/DayPhasesSeenTests.swift`; `ios/UITests/ServerCheckUITests.swift` (new); `documents/app/outside-data.md` |
| 10 | Seen on the company's iPhone, with the new words | `ios/UITests/ServerOnPhoneUITests.swift`; `documents/app/outside-data.md` |
| 11 (A) | The data row, in Python | `python/pywidget_builder/ready.py`; `python/pywidget_builder/community.py`; `tests/builder/test_ready_trains.py` (new); `tests/builder/test_community.py`; `tests/fixtures/builder_blocks_split.json` |
| 12 (A) | A text setting takes `format: server`; a row carries its fields | `python/pywidget_builder/catalog.py`; `python/pywidget_builder/design.py`; `python/pywidget_builder/ready.py`; `tests/builder/test_settings_kinds.py`; `tests/fixtures/builder_blocks_split.json` |
| 13 (A) | The same in the app | `ios/Core/Sources/PyWidgetCore/BuilderDesignReader.swift`; `ios/App/Builder/BuilderReadyData.swift`; `ios/App/Builder/BuilderCanvasModel.swift`; `ios/App/Builder/BuilderSettingsFields.swift`; `ios/Tests/BuilderReadyDataTests.swift` |
| 14 (A) | Connect offers it, in test builds only | `ios/App/Builder/BuilderAddConnect.swift`; `ios/Core/Sources/PyWidgetCore/BuilderDesignReader.swift`; `ios/Tests/BuilderConnectSheetTests.swift` |
| 15 (A) | The Test button passes the saved settings | `ios/App/Builder/DataTest.swift`; `ios/Shared/Bridge/DataTestRequest.swift`; `ios/App/Runtime/_pywidget_runtime/bound.py`; `ios/Tests/DataTestTests.swift` |
| 16 (A) | Seen, and the docs page | `ios/UITests/BuilderTrainTimesUITests.swift` (new); `documents/app/outside-data.md` |

</div>


## What the board lines become

**T-7923 under B** (the games and the move leave it; it is P0 today, and the new priority is Ines's call):

> Title: Make Day phases' server address work on a real iPhone \| Idris with Pernille, P1. Steps 1 to 10 of [`pywidget/docs/design/builder-server-data.md`](builder-server-data.html). Done when: test: land:host and land:xc; seen: on the iPhone 17e Simulator, with the relay on made-up trains, Check says the server answered, Day phases shows a train, and a new one says "Server not reachable"; in a build where the widget asks by itself, the train stays when the server stops, and the widget asks again 15 minutes later (host tests); docs page documents/app/outside-data.md, "Your own server". The iPhone's findings (steps 1 and 10) are added to the note when they have run and hold nothing open. Links: part of T-4477; closes T-0047's local network part.

**T-7923 under A:** the same line, then a second one that needs it:

> Title: Add train times to the Builder \| Pernille with Idris, P1. Steps 11 to 16. Done when: test: land:host and land:xc; seen: on the iPhone 17e Simulator, Train Times added from Connect to a new widget shows a train from the relay in a layer, and "Server not reachable" when the relay is off; docs page documents/app/outside-data.md, "Train Times". Links: part of T-4477; needs T-7923.

**A line of its own, under both:**

> Title: Leave Day phases out of App Store builds \| Idris with Pernille, P1, before the first App Store build. (d) of [`pywidget/docs/design/builder-server-data.md`](builder-server-data.html). Done when: test: land:host and land:xc; seen: a Release build in the Simulator has no Day phases in the Gallery or in the list under Edit Widget, and a Debug build has it in both. Targets: pywidget/ios/project.yml (the premades, their titles and the flag file, in the app and both widget extensions), pywidget/ios/scripts/test_only_premades.py (new), pywidget/ios/scripts/premade_titles.py, pywidget/runtime/pro_flags.py, pywidget/tools/premade_catalog.py, pywidget/widgets/premade/day_phases.py (names its recipe), pywidget/tests/widgets/test_release_premades.py (new), pywidget/docs/release/review-notes-draft.md. Links: part of T-4477.

**Lines the board line did not mention, which overlap:**

- T-6738 (Rebuild Day phases from blocks): in effect done by T-10009. Whoever closes it checks its "seen" half against T-10009's.
- T-6739 (timed screens and outside data on a phone): steps 1 and 10 do its "a feed fetches in the widget and in the app" part.
- T-6735 and T-6737 (an "outside data" block and its form, for any service): under A their subway part is done by steps 11 to 16. For other services, both were written before Web data's Python half landed (T-9937, 12-16); whoever takes them first decides whether they are still wanted beside it.

## Where the board and older pages differ from the code

The code wins.


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: Where the board and older pages differ from the code, scrolls sideways" style="--tw:640px" markdown="1">

| Says | The code, 12-22 |
|---|---|
| T-7923: the server serves the games, and a widget "sends a move to it" | The games use Game Center; nothing sends to the server |
| T-7923's docs page is `documents/app/builder-canvas.md` | The server's reading is described in `documents/app/outside-data.md` |
| [`game-relay.md`](game-relay.html): connect 3 s, whole request 5 s, one more try after 1 s | One limit for the whole request: 3 s in PyWidget, 1.25 s in the widget; no second try |
| [`game-relay.md`](game-relay.html): one "Server not reachable", with the last value greyed out | Today the widget shows `feed.get`'s own word (offline, timeout, refused, status and so on), and nothing greys by itself. PyWidget's runs keep the last times and say "Last read"; the widget's own keep nothing |
| `docs/research/C2-device-api.md`: the local network words ship in version 1; `docs/release/app-review-matrix.md` row 16 counts on them | They are in no Info.plist; T-0047 is open |
| `docs/research/premades-builder/day_phases.md`: "Partly" possible in the Builder | Done: the Gallery gives it as a Builder design |
| The 12-09 seen run of Day phases with live trains | Older than its Builder design (12-16), so step 9 owes it again |

</div>


## What was run, read and left unproven

- **Run on the Mac mini, 12-22:**
  - The server's host suite: 46 tests on Python 3.9 and on 3.13, all green (3:36 AM ET). The network helper's suite, `stdlib`: 245 tests on Python 3.9, all green (3:43 AM ET).
  - Pernille's probe, by her and again by me (3:47 AM ET): Day phases, and a plain data function in a real Builder design, through the app's own `NetFetch.swift` built for the Mac, against the real server on 127.0.0.1 with made-up trains. It showed the words `feed.get` says for each kind of trouble, both waits (1.25 s and 3 s), the last times kept by PyWidget's runs and lost by the widget's, and trains from the 15 lines. A Mac command tests nothing of iOS's HTTPS rule or its local network question.
  - The Gallery's word check on twelve texts, and on twenty in the review (the hole in (a)).
  - In the review (3:50 AM ET), with made-up trains and no network: when Day phases and its Builder design ask again, from runs at six times of day, the 7:00 AM one also without an answer; and what one drawing says as it ages. Then step 6, tried on copies in memory: with a few lines more in `bound.py` the design asked again at 7:15 AM, with and without an answer, and at 4:55 PM after a noon run; with spaced entries it reached "No recent times".
  - Read only: the Mac's firewall is on, and its list already lets `/usr/bin/python3` take incoming connections, so a phone check should need no change to it.
- **Not run:** nothing in Xcode, the Simulator or on a phone.
- **Read from Apple** (signed out, one page at a time, saved under `research/inbound/apple/developer.apple.com/`): on 12-22, TN3179 "Understanding local network privacy" and NSAllowsLocalNetworking; the App Review Guidelines were already saved ("Last Updated: October 16, 2026").
- **Read in Xcode's own headers:** a UI test can reset iOS's local network answer on a phone (`XCUIProtectedResourceLocalNetwork`), so steps 1 and 10 should need nobody's hands.
- **Unproven until an iPhone runs it:** the two "Not known" rows in (b); which word a "Don't Allow" gives; that 1.25 s is enough for a first HTTPS request over Wi-Fi; that a run which waits it out (1.32 s on the Mac mini) and then draws stays inside 2.0 s; that the company's iPhone is on the Mac mini's Wi-Fi and the firewall lets it in. That a build with the widget's own runs on works on that iPhone is shown: T-10618 ran one there on 12-21.
- **Unproven until built:** that `keep_last` is enough to keep the last times in the widget. It is read from `RunResultSink`'s rule for a newer drawing, not tried.

## Test plan

Run the host tests with `python3 pywidget/tests/run_host.py --both <suite>`, the Swift tests through `tools/xc_run.sh`. "New" means the test does not exist yet. No test reads the MTA.

### Both answers (steps 1 to 10); for B, the whole plan

**Host tests**


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: Both answers (steps 1 to 10); for B, the whole plan, scrolls sideways" style="--tw:960px" markdown="1">

| File | Tests | Holds |
|---|---|---|
| `tests/stdlib/test_server_address.py` (new; suite `stdlib`) | `test_every_case_of_the_table`, `test_a_pasted_link_becomes_the_address`, `test_a_name_and_password_are_refused`, `test_the_mta_itself_is_refused`, `test_no_words_hold_the_address` | (a), Python's half |
| `tests/builder/test_wordcheck.py` (suite `builder`) | new in `ContactDetails`: `test_a_local_name_is_a_link` (`server.local`, `localhost:8787`, `[2001:db8::20]:8787`), and everyday words with "local" added to `test_not_links` | (a), the hole |
| `tests/widgets/test_premade_day_phases.py` (suite `widgets`) | `Asking.test_a_failed_answer_is_no_train_times` and `test_a_refused_address_is_no_train_times_with_its_words` change; new: `test_each_failure_has_its_plain_words`, `test_no_inside_word_and_no_address_is_drawn`, `test_a_kept_answer_says_last_read_then_no_recent_times`, `test_a_failed_answer_asks_again_in_15_minutes`, `test_a_failed_answer_asks_to_keep_the_last_drawing`, `test_no_address_never_keeps` | (c) |
| `tests/widgets/test_premade_builder.py` | `DayPhases`, new: `test_the_design_says_the_same_words_for_each_failure`, `test_the_design_asks_when_the_premade_does`, `test_one_run_reaches_no_recent_times`, `test_the_copy_loads_on_the_frozen_premade_v1` | the Builder design equals the Python widget |
| `tests/bridge/test_bound.py` (suite `bridge`) | new in `BoundRuns`: `test_ask_again_is_the_timelines_policy_and_no_output`, `test_keep_last_marks_the_drawing_and_is_no_output`, `test_keep_last_takes_whole_seconds`, `test_a_plain_function_reads_a_server` (the docs page's 15 lines, so they stay true) | (c), Python's half |
| `tests/widgets/test_release_premades.py` (new) | For the App Store line: `test_a_test_recipe_keeps_its_widget_out`, `test_a_released_recipe_lets_it_in`, `test_a_tester_build_keeps_everything`, `test_the_catalog_the_titles_and_the_flag_file_have_no_row_without_its_file`, `test_the_recipe_stays_and_refuses_the_mta_in_every_build` | (d) |
| `tests/relay/test_subway_relay.py` (suite `relay`) | unchanged: `test_shape_matches_the_recipe`, `test_https`, `test_outside_client_is_403`, `test_missing_feed_is_503` | the server's side |

</div>


**Unit tests**


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: Both answers (steps 1 to 10); for B, the whole plan, scrolls sideways" style="--tw:783px" markdown="1">

| File | Tests | Holds |
|---|---|---|
| `ios/Tests/Core/ServerAddressTests.swift` (new) | `testEveryCaseOfTheTableGivesPythonsWords`, `testThisIPhonesOwnAddressIsRefusedOnAnIPhoneOnly` | (a), Swift's half |
| `ios/Tests/Core/PremadeSettingsTests.swift` | new: `testAServerFieldSavesTheCleanAddressOrSaysWhyNot` | (a), the page |
| `ios/Tests/ServerCheckTests.swift` (new) | `testEachAnswerHasItsWords` (200, 503, bad JSON, offline, timeout, certificate, local network refused), `testCheckEndsByTenSeconds`, `testNothingIsSentBeforeAnAddressIsSaved`, `testTheAppSaysWhyItAsksForTheLocalNetwork`, `testTheWidgetsPlistHasNoSuchWords` | (b), (c) |
| `ios/Tests/NetFetchTests.swift` | unchanged: `testNoConnectionIsOfflineWithAppleCode`, `testACertificateFailureIsNeverOffline`, `testARedirectIntoAPrivateNetworkIsNotFollowed`, `testAPrivateServerMayRedirectWithinThePrivateNetwork` | (b) |
| `ios/Tests/ExtensionLaneTests.swift` | new: `testAKeptDrawingStandsWhileItIsFresh`, `testADrawingPastItsTimeIsReplaced`, `testASaveOrATapIsNeverKept`, `testAKeptRunIsNoFailure` | (c), Swift's half |

</div>


**Simulator checks** (iPhone 17e, on this Mac, since the server is on its loopback; each skips when no server answers). A Simulator says nothing about iOS's local network question.


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: Both answers (steps 1 to 10); for B, the whole plan, scrolls sideways" style="--tw:958px" markdown="1">

| File | Tests | Build, and what is seen |
|---|---|---|
| `ios/UITests/DayPhasesSeenTests.swift` | `testZDayPhasesFourViewsWithLiveTrainTimes`, run again on the Builder design, with the relay on `relay/make_test_feed.py`'s trains | Plain, `tools/xc_run.sh T-7923 --here`: PyWidget asks; a train in both travel views |
| the same | new: `testZDayPhasesKeepsItsTimesWhenTheServerStops`, made as T-6729's feed check is: the test tells its server to go down, so the address stays and nothing is saved | The widget's own runs on, `WK_FEED=1 WK_LANE=1 WK_ONLY=… ios/scripts/widgetkit_check.sh`: the same train before and after |
| the same | new: `testZDayPhasesSaysServerNotReachable` | Both builds: the words, on a widget that never had a train |
| `ios/UITests/ServerCheckUITests.swift` (new) | `testCheckSaysTheServerAnswered`, `testCheckSaysNotReachable`, `testABadAddressIsNotSavedAndSaysWhy` | Plain: the page, light and dark, and at the largest text size |

</div>


**The company's iPhone** (steps 1 and 10; no person needed, and nothing waits for it), with the widget's own runs on: `tools/xc_run.sh T-7923 --device --out <log> -- -scheme PyWidget -derivedDataPath build/dd-lane-device 'SWIFT_ACTIVE_COMPILATION_CONDITIONS=$(inherited) PYWIDGET_LANE_FORCED' -only-testing:PyWidgetUITests/ServerOnPhoneUITests test`. In a plain build: `python3 tools/xc_device.py ask T-7923 PyWidgetUITests/ServerOnPhoneUITests`. The relay runs under `/usr/bin/python3` on the Mac mini's private address. The test gets that address when it runs; it is never committed and never in a picture, and the result file, which holds typed text, stays on the Mac.


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: Both answers (steps 1 to 10); for B, the whole plan, scrolls sideways" style="--tw:724px" markdown="1">

| `ios/UITests/ServerOnPhoneUITests.swift` (new) | Step | Answers |
|---|---|---|
| `testAWidgetBeforeAnyAnswer`: iOS's answer reset, the widget's own refresh first | 1 | whether iOS stops it quietly, as TN3179 says of a background extension |
| `testAfterAllowTheWidgetAsksByItself`: address typed, Allow tapped | 1, 10 | "(refused)" today, "Server not trusted" after step 5, from the **widget's own** run (its row in PyWidget's list of runs says so, and how long it took): the request arrived. "(offline)": it did not |
| `testANumberAndALocalName` | 1 | whether iOS's HTTPS rule refuses a number (`TransportSecurityRefused`) or only the certificate (`CertificateRejected`) |
| `testCheckAsksInOurWords`: our words read in the alert, in a plain build too | 10 | the question comes from Check, in the build where PyWidget asks and in the one where the widget does |
| `testDontAllowSaysHowToTurnItOn` | 10 | PyWidget's words and Open Settings; the widget's "Server not reachable" |

</div>


Each skips on a Simulator, with that reason, so a Simulator can't pass it. A widget that never gets through after Allow is a finding, not a red test: the fallback in (b) is built instead.

### A only (steps 11 to 16)


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: A only (steps 11 to 16), scrolls sideways" style="--tw:776px" markdown="1">

| Kind | File | Tests |
|---|---|---|
| Host | `tests/builder/test_ready_trains.py` (new; suite `builder`) | `test_the_row_asks_with_its_saved_settings`, `test_no_address_is_waiting_and_asks_nothing`, `test_each_failure_is_a_status_and_the_same_words_as_day_phases`, `test_the_next_train_moves_up_when_one_has_gone`, `test_the_notice_and_the_credit_are_drawn` |
| Host | `tests/builder/test_community.py` | `test_every_ready_row_is_classified` and `test_ready_rows_are_classified_as_decided` gain the row; new: `test_a_widget_that_needs_your_server_is_not_sent` |
| Host | `tests/builder/test_settings_kinds.py` | new: `test_a_server_field_takes_no_default`, `test_format_is_refused_before_its_minor` |
| Unit | `ios/Tests/BuilderReadyDataTests.swift` | new: `testARowBringsItsSettingsOnce`, `testASecondRowUsesTheSameFields` |
| Unit | `ios/Tests/BuilderConnectSheetTests.swift` | `testTheTenRowsAreInFourGroupsByPlainNames` changes; new: `testTrainTimesIsOfferedInTestBuildsOnly` |
| Unit | `ios/Tests/DataTestTests.swift` | new: `testTheTestButtonPassesTheSavedSettings` |
| Simulator | `ios/UITests/BuilderTrainTimesUITests.swift` (new) | `testTrainTimesFromConnectToTheHomeScreen` in both builds, `testServerNotReachableOnTheCanvasAndTheWidget` |
| Company's iPhone | none of its own | It asks as Day phases does; steps 1 and 10 answer for it |

</div>


### What waits for a person

- **The answer to the question above.** Only steps 11 to 16 need it.
- **Real trains on an iPhone:** the certificate has to be trusted by hand in Settings. Offered to an Investor who wants it; blocks nothing.
- **Leaving home with the widget on the screen:** the kept times, then "No recent times", on a phone that really changes networks. Blocks nothing.
{% endraw %}

</div>
