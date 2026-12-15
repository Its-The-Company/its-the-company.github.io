---
layout: "default"
title: "Shared data: widgets that people share through iCloud (T-7996)"
section: "documents"
description: "shared.public(name) reads records in the container&#x27;s public database. Apple: &quot;The public database is always available, even when the device doesn&#x27;t have an active iCloud account ... your app can fetch specific records\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/shared-data.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 50 · Thu Dec 10</span><span><code>pywidget/docs/design/shared-data.md</code></span></div><h1>Shared data: widgets that people share through iCloud (T-7996)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-10, from Evan's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> (#325 c7575523790, 2026-12-09 11:55 PM ET): "Cloudkit for shared widgets
should be included in 1.0 and be a top priority feature to implement, with support in the Builder". Status: the call
set and a stand-in store are built and host-tested (`pywidget/ios/App/Runtime/pywidget/shared.py`,
`_pywidget_runtime/shared_standin.py`, `pywidget/tests/shared_data/`). The Swift CloudKit adapter waits on the
Investors adding the iCloud capability (s9). Apple pages are saved under `research/inbound/apple/developer.apple.com/`
(fetched 2026-12-09, signed out): `documentation_cloudkit_ckrecord.md-*`, `documentation_cloudkit_shared-records.md-*`,
`documentation_cloudkit_ckdatabase.md-*`, `documentation_cloudkit_ckdatabasesubscription.md-*`, and the WidgetKit
page `documentation_widgetkit_keeping-a-widget-up-to-date.md-*` (T-0012).

## 1. The call set

```python
from pywidget import shared
s = shared.read("groceries")            # a snapshot; never raises for signed out or offline
s = s.write({"milk": True}, clear=["eggs"])   # last write wins per field; s.overwrote says whose value went
shared.share("groceries")               # app only: Apple's invite sheet; the link, or None if closed
shared.watch("groceries")               # widget only: redraw this widget when the box changes
shared.public("quotes")                 # the app's public store, read-only, works signed out
shared.boxes()                          # your boxes and the ones shared with you
```

- A **box** is a named set of fields (`[a-z_][a-z0-9_]{0,31}`, the widget-state key rule). `read(name)` finds a box
  of that name someone shared with you, else your own, which is empty until its first write: no "create" call. Two
  people sharing a box of one name with you is a ValueError that asks for `owner=`.
- A snapshot is a read-only mapping, as `widgets.state` is. `info(field)` gives who wrote it (`by`, `by_me`), when
  (`at`), and what that write replaced unseen (`replaced`).
- Invites go through Apple's own sheet (UICloudSharingController; shared-records page, "Invite Participants"). The
  owner picks people and read-only or read-write there. Python never sees an address or a phone number.

## 2. The data model

- **One box is one CloudKit record zone** in its owner's private database, named after the box. The Builder names a
  widget's box after the widget, so each widget has its own zone. A zone share (CKShare with the zone's ID) shares
  every record in it; CloudKit then shows the zone in each participant's shared database (shared-records page,
  "Share a Record Zone or Hierarchy", "Manage Share Participation").
- **One field is one record** of the type `PWField`, record name = field name, with one String field `value` holding
  the value's JSON text. One record per field gives each field its own change tag, so conflicts are settled per field
  by CloudKit's own tags; who and when are the record's `lastModifiedUserRecordID` and `modificationDate`. A
  `replaced` String field holds the JSON of what the last write replaced unseen (s4).
- **Values** are JSON: None, bool, 64-bit int, finite float, str, list, dict with str keys, at most 8 deep. Python
  encodes each value once (`shared.encode`); that text is what is sent, stored and counted. Not CKAsset, not
  CLLocation, not dates (send ISO text): one String type keeps the schema fixed, which a production container needs
  ("the server returns an error if you ... save a record that contains unknown keys", CKRecord page).
- **Limits.** Apple: "the data that a record stores must not exceed 1 MB. Assets don't count toward this limit"
  (CKRecord page, Important box). Ours are smaller, because a widget reads a whole box at once in an extension with
  little memory: a field at most 256 KiB (262,144 bytes) of JSON, a box at most 1 MiB in all and 200 fields. Over any,
  `SharedTooLarge` in plain words ("'body' would be 262,146 bytes; a shared field holds at most 262,144 bytes. Nothing
  was saved."). Python refuses a field before sending; the store refuses the box total and the count.

## 3. The public store

`shared.public(name)` reads records in the container's public database. Apple: "The public database is always
available, even when the device doesn't have an active iCloud account ... your app can fetch specific records ... but
it can't create or modify records" (CKDatabase page). Scripts may only read it; PyWidget writes it (data for premades,
from the CloudKit Console). A script-writable public store would be content one user posts for all users, which App
Review treats as user-generated content (Guideline 1.2: filtering, reporting, blocking); we do not take that on in 1.0.

T-7997 (12-13): the daily canvas premade is the one exception it probes, a dot per person per day, written through
`shared.dot` and `shared.report`, built to 1.2 as far as a dot allows (no words, one a day, hide and report, hidden
after REPORTS_HIDE reports, gone at the day's end) and answered by the stand-in only. The CloudKit store answers it
Unsupported until the Investors rule on the question in documents/app/shared-data.md, "For the Investors".

T-8789 (2026-12-13; Investor an Investor, typed into the Mac mini session at 6:02 PM, log/rulings.md: every surveyed widget
Builder-friendly, the survey's pixel-commons among them): scripts and Builder widgets now write the public store, but
only as the canvas's dots (`shared.dot`, `report`, `block`), never as a public store's own fields, which stay
PyWidget's. CloudKit answers them: `PWDot` and `PWReport` records in the public database, written by the app, never the
widget extension, with Guideline 1.2's safeguards (documents/app/shared-data.md, "The public canvas").

## 4. Conflicts: last write wins per field, and the person is told

- A write sends, for each field it sets or clears, the change tag the writer's snapshot saw. Fields not named are
  untouched, so two people changing different fields at once both keep their change.
- When a named field's tag has moved since the snapshot (someone else wrote it), the write still lands: last write
  wins. The value it replaced comes back in `Snapshot.overwrote` (field, value, by, at), so the writer's script or the
  Builder can say "Ana had set milk to 1; yours replaced it". The replaced value also stays on the field as
  `info(field).replaced`, so the person whose value went sees it at their next read. Your own earlier write is not a
  conflict.
- CloudKit side: save with `.ifServerRecordUnchanged`; on `serverRecordChanged`, take the server record, put the
  replaced value into `replaced`, and save again over the server record's tag. Two phones writing one field at once:
  one lands first, the other is told (tested with two processes on one folder: `TwoWriters.test_two_phones_at_once`).

## 5. Signed out, and no network

- **Signed out of iCloud** (CKContainer accountStatus not `.available`): `read` returns status `signed_out`, no box, no
  fields, and the message "Sign in to iCloud in Settings to see shared data." It never waits on the network. A write,
  share or watch raises `NotSignedIn` (a PermissionError) with `fix` "Settings > [your name] > iCloud"; nothing is
  saved. The public store still reads. On sign-out the app deletes its cache (another person may sign in next).
- **No network**: `read` returns status `offline` with this iPhone's last copy of the box (the cache in the App
  Group) and "No connection. Showing what this iPhone saved last.", or no fields and "No connection, and nothing is
  saved on this iPhone yet." A write raises `Offline`; nothing is saved and nothing is queued in 1.0 (a queue would
  need its own conflict rules; later if people ask).

## 6. How a widget redraws on a change

1. `shared.watch(box)` in a widget run records (widget, box) in the App Group. The app keeps one
   CKDatabaseSubscription on the private and one on the shared database (a database subscription "executes whenever a
   change occurs in a custom record zone", which matters "for the shared database because you don't know what record
   zones exist in advance": CKDatabaseSubscription page), with silent pushes (Background Modes: remote notifications).
2. A push wakes the app; it fetches the changed zones, writes the App Group cache, and calls
   `WidgetCenter.shared.reloadTimelines(ofKind:)` for the kinds whose widgets watch a changed box. The app does the
   same after its own write (the server does not push to the device a change came from).
3. The widget's next run reads the cache. Limits we accept: silent pushes are not delivered to an app the person
   force-quit, and a widget gets "from 40 to 70 refreshes" a day (keeping-a-widget-up-to-date page), so a busy box
   shows the latest within minutes, not seconds. WidgetKit push notifications need our own server; we have none.

## 7. What the Builder shows

Built (slice 2 the Python side, host-tested in `pywidget/tests/builder/test_shared_builder.py` and
`pywidget/tests/shared_data/test_shared_fields_change.py`; slice 3 the Swift form and the Button's section,
`BuilderSharedData.swift` and `BuilderSharedViews.swift`, tested in `BuilderSharedDataTests`). The form's row is
made in Swift from the catalog's `shared_data.source` template; `tests/bridge/fixtures/builder_blocks/shared_row.expect.json`
holds it equal to `ready.shared_row`.

- **Data source "Shared with people"** (`pywidget_builder/ready.py` `shared_row`): the box name (the form proposes
  `box_name(widget name)`: "Our groceries!" is `our_groceries`) and 1 to 20 fields, each a name, a title and a kind,
  words or a number. It makes a row in the ready-made rows' shape, so BuilderReadyData adds it as it adds Dice: a source
  file named after the box whose `read()` returns `shared.fields(BOX, FIELDS)`, every field (or its start, "" or 0,
  until someone saves one) plus `status`, `message` and `note`. A signed-out or offline widget draws `message` instead
  of blanks; `note` says "Ana's change to eggs replaced Ben's." on both phones (s4). In a widget `fields()` also calls
  `watch`, so a change by anyone redraws it; in the app (a test run, the Preview) it doesn't. A value of another kind
  than the field's start becomes that kind when it reads as one, else the start shows: a widget never fails on someone
  else's write. A yes/no kind waits for a block that draws one (a Value shows words or a number).
- **Button action "Save to shared"** (`catalog.SHARED_ACTION`, its settings catalog minor 23): `box`, `field`, `change` (set, add,
  append) and `value`. It compiles to an action of its own, `shared-<n>`, which runs `shared.change(box, field, change,
  value)`: set (a number when the field holds one), add (the number, 1 when empty), append (on a new line). change()
  never raises for signed out, offline, read only or too large; it returns "Saved.", "Saved; Ben's change to eggs was
  replaced.", or "Not saved: ..." in words, which the action prints to the log, and the widget's next run shows the
  state through `message` and `note`. pywidget.shared is on the widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s list, so the tap runs in the widget. The
  Builder fills `box` with the box of the widget's shared data; an empty or malformed box or field draws the face with
  no tap, as a missing function does. Toggle waits with yes/no.
- **Reading again** is the Refresh action's: it runs the data functions, the shared one among them.
- **"Share with..."** needs a route that opens the app at the box and Apple's sheet, both Swift; it comes with the
  adapter (s9), since the sheet is the adapter's.
- Until the adapter, the app's bridge answers Unsupported, so a shared data function draws its starts with status
  "unavailable" and a Save button says it saved nothing (`fields()` and `change()` catch Unsupported). Trying the Save
  Button against the stand-in in the Preview waits on the Simulator switch below.

## 8. The stand-in store

`_pywidget_runtime/shared_standin.py` answers the same wire as the adapter will, backed by files in one folder that
several "people" (StandIn objects, or processes) share under one lock: a box per owner, per-field tags, a per-person
cache, watchers and a reload log. Switches: `signed_in`, `online`, `latency`, `context`, `widget`, `before_write` (lands
another person's write between a read and a write), `inject`, `publish`, `invite_link`/`accept`. `pywidget.shared`
uses it when `PYWIDGET_SHARED_STANDIN` names a folder; the next slice sets that (Simulator builds only) to a folder in
the App Group, so the app and its widgets share it. It is a test fixture: no Release build sets the variable.

## 9. Next steps

Status 12-13: items 1 (steps 1 to 14 on #487) and 2 are done: `ios/Shared/SharedData/SharedCloudKit.swift` (the store,
in the app and the widget extension), `ios/App/SharedData/SharedSync.swift` (the subscriptions, the push, the redraw)
and `SharedSharing.swift` (the sheet, accepting an invite). Item 3's form is built. Left: the schema deploy (step 15)
and the two-account check, both the Investors' sign-ins; the record types are listed in the docs page.


1. **Investors (sign-in):** add the iCloud capability with CloudKit to the app and the widget extension, create the
   container (e.g. `iCloud.<bundle id>`), add Background Modes > Remote notifications, and later deploy the `PWField`
   schema to production in the CloudKit Console. The App ID changes, so provisioning profiles are re-made.
2. **Swift adapter** (Idris with me): `ios/App/Device/SharedCall.swift` on the wire in `shared.py`'s docstring; share
   sheet; CKAcceptSharesOperation on `userDidAcceptCloudKitShareWith`; subscriptions and the reload of s6; the cache.
   XCTest replays the same cases the host tests run.
3. **Builder** (s7): the Python side is built; the Swift form for shared data, the Save action's section in the
   palette and the Simulator stand-in switch remain; the docs page `documents/app/shared-data.md`.
4. **Privacy:** the policy line below, and the privacy label checked by Wrenna against Apple's App Privacy page
   (my reading, not yet checked: data in the person's own iCloud that we cannot read is not "collected").

## 10. Privacy policy words (draft for the Investors to publish)

> **Widgets you share.** If you share a widget's data with other people, pywidget keeps that data in your iCloud
> account, using Apple's iCloud service, and the people you invite reach it through theirs. You choose who to invite
> in Apple's own sharing screen. The people in a shared widget see its data and, if you allow it, change it; their
> names are shown on their devices and yours, so each change says who made it. None of this goes to a server of
> ours, and we cannot read it. You can remove people or stop sharing at any time in the same Apple screen. Apple's
> privacy policy applies to iCloud.

Note for the draft (pywidget/docs/release/privacy-policy-draft.md): "There is no account, no sign-in, no server of
ours" stays true (iCloud is the person's Apple account, not ours), but "Your scripts, widgets and files stay on your
device unless you choose to send one" needs "or share one" added when this ships.
{% endraw %}

</div>
