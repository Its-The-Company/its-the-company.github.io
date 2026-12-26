---
layout: "default"
title: "C2: Device modules, Python API spec for v1"
section: "documents"
description: "The same script can run in three places. ADR-001 3.1 C4 sets the default execution: Python runs in the main app, the widget extension only renders (L3 option b). So a &quot;widget run&quot; is the app process producing a\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/c2-device-api.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 4 · Sun Oct 25</span><span><code>pywidget/docs/research/C2-device-api.md</code></span></div><h1>C2: Device modules, Python API spec for v1</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-10-25, Day 4. Desk spec, no Xcode run. Scope: ADR-001 section 3.1, C2 subset: clipboard, files, local notifications, http, location (When In Use), motion history (CMPedometer), keychain. Not in v1: HealthKit, contacts, photos, calendar, reminders (ADR-001).
Inputs read: build brief (C2, L1, L8, L12), ADR-001, L1-live-sensors.md (matrix, time model), L8-integrations.md, L9-shortcuts.md, L13-packages.md. L12 (Odalys, security) had not landed when this was written; section 1.5 says what it may change.
Host stubs: `pywidget/ios/python-stubs/` (section 10).

## 0. How the facts were checked

- developer.apple.com is a person-read source only (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>-v2 'P2 terms', <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G2a</span>). Every Apple fact here was read in the **local iOS 27.1 SDK** headers instead. Script: `C2-raw/bin/sdk_checks.sh`; output: `C2-raw/sdk-checks.txt` (three passes; line numbers there).
- Tags:
  - **[SDK]**: declaration, availability or doc comment read in the iOS 27.1 SDK header named.
  - **[M]**: from memory, not in the SDK headers. A person checks it in a browser on developer.apple.com, or a device run settles it, before code depends on it.
  - **[apple-page A#]** (added 2026-10-26, T-0142): Apple's developer page, read signed out on 2026-10-26 1:15-1:17 AM ET under the Investors' #64 ruling; quote, URL and time in pywidget/docs/release/app-review-matrix.md s1d item A#; the saved copy is in research/inbound/apple/developer.apple.com/ (index.tsv). A3 = Keeping a widget up to date, A4 = Accessing location information in widgets, A2 = Describing use of required reason API, A5 = AppShortcutsProvider, A6 = Complying with Encryption Export Regulations.
  - **[apple-page P#]** (added 2026-11-03, T-0046 slice 2): one of the 12 Apple pages Wrenna read signed out on 2026-11-03 1:21-1:23 AM ET under the #64 ruling (tools/fetch_cite.py --apple); P1-P12 and their saved copies are listed in section 11's 2026-11-03 note. P13-P16 (added 2026-12-04, T-0046 slice 3): four more pages Idris read signed out on 2026-12-04 3:13-3:14 AM ET the same way, listed in section 11's 2026-12-04 note.
- Passed is not the same as correct. An [SDK] tag proves the symbol exists at that iOS version. It does not prove it behaves the same in a background run or on a locked phone. Every "widget run" cell below is a device question until the L1/L3 prototypes run.

## 1. Rules shared by all seven modules

### 1.1 Run contexts

The same script can run in three places. ADR-001 3.1 C4 sets the default execution: **Python runs in the main app, the widget extension only renders** (L3 option b). So a "widget run" is the app process producing a timeline, not code inside the extension.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1.1 Run contexts, scrolls sideways" style="--tw:1225px" markdown="1">

| Context | `pywidget.context.mode` | How it starts | Can show a permission prompt | Typical lock state |
|---|---|---|---|---|
| App | `"app"` | User taps Run in the IDE | Yes | Unlocked, foreground |
| Widget run | `"widget"` | Foreground refresh, `BGAppRefreshTask`, or the Refresh Widgets intent from a Shortcuts automation | No | Often background; can be locked; can be before first unlock after a restart [M] |
| Shortcut | `"shortcut"` | Run Script / Run Script with Input (L9) | No, unless the intent continues in the foreground | Background or foreground; 30-second limit unless it reports progress (L8 rule 3, [SDK] AppIntents doc comment) |

</div>


`pywidget.context.foreground` (bool) is also exposed: a widget run started from the app's own Refresh button is foreground, and behaves like the app for sensors.

### 1.2 The Reading type (from L1 section 4)

Every sensor read returns a `Reading`, never a bare value, so no script can show stale data as live:

```python
@dataclass(frozen=True)
class Reading(Generic[T]):
    value: T | None
    sampled_at: datetime | None        # when the sensor produced it, not when the script ran; aware, phone's zone (T-3562)
    source: str                        # "live" | "refresh" | "history" | "app_cache" | "network" | "cache"
    stale_after: datetime | None       # author-declared or the per-module default
    unavailable_reason: str | None     # why a fresh value could not be read; the value may still be a cached one
    def is_stale(self, at: datetime | None = None) -> bool
```

Used by location, pedometer and `http.get(cache_for=...)`. Clipboard, files, notifications and keychain are services, not sensors, and return plain values.

### 1.3 Errors

One hierarchy, in `pywidget.errors`, re-exported by each module. Each class also subclasses the nearest built-in, so plain `except PermissionError:` works.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1.3 Errors, scrolls sideways" style="--tw:641px" markdown="1">

| Class | Built-in base | Raised when |
|---|---|---|
| `PyWidgetError` | `Exception` | Base class |
| `PermissionDenied` | `PermissionError` | The user said no, or a restriction applies. `.module`, `.fix` ("Settings > pywidget > Location") |
| `PermissionNotDetermined` | `PermissionError` | Never asked, and this context cannot prompt (widget run, shortcut). `.fix` = "Open pywidget and run this script once to allow it." |
| `NotAvailableHere` | `RuntimeError` | The call exists, but not in this context (e.g. clipboard in a widget run). `.context` |
| `LiveOnlyInWidget` | `NotAvailableHere` | A live stream asked for outside the app (L1 rule a) |
| `Unsupported` | `RuntimeError` | The hardware or OS lacks it (e.g. no floor counting) |
| `DeviceLocked` | `PermissionError` | Data is protected until the device is unlocked (or first unlocked after a restart) |
| `BridgeTimeout` | `TimeoutError` | The Swift side did not answer within `timeout` |

</div>


Native codes are mapped in each module section. The original code is kept in `.native` (e.g. `("CMErrorDomain", 105)`) for bug reports.

### 1.4 Permissions

- Prompts appear only in the `app` context, on first use or on an explicit `request_permission()`. Never in a widget run or a shortcut: those raise `PermissionNotDetermined` with the fix text.
- Builder mode and the linter (L2 PWL rules) read a script's imports and warn ahead of time: "This widget uses location; run it once in the app to allow it."
- Info.plist strings the app target needs (the spike owns the project; Ines or the spike owner adds them; copy is a draft for Maren):


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 1.4 Permissions, scrolls sideways" style="--tw:1358px" markdown="1">

| Key | Target | Module | Draft text | Evidence |
|---|---|---|---|---|
| `NSLocationWhenInUseUsageDescription` | App | location | "Your scripts and widgets use your location only when they ask for it. pywidget never sends it anywhere; your own script decides what to do with it." | [SDK] CLLocationManager.h, requestWhenInUseAuthorization comment (line 484) |
| `NSLocationTemporaryUsageDescriptionDictionary` (entry `ScriptLocation`) | App | location | "This script asked for your precise location for this session." | [SDK] CLLocationManager.h lines 547-555 |
| `NSMotionUsageDescription` | App | pedometer | "Your scripts and widgets read your step, distance and floor counts from the last seven days." | [apple-page P7] key name read. Apple: "This key is required if your app uses APIs that access the device's motion data, including ... CMPedometer ... If you don't include this key, your app will crash when it attempts to access motion data." |
| `NSLocalNetworkUsageDescription` | App | http | "Your scripts can talk to devices on your own network, such as a home server." | [apple-page P6] key read: "Any app that uses the local network, directly or indirectly, should include this description. This includes ... direct unicast or multicast connections to local hosts." |
| `NSWidgetWantsLocation` | Widget extension | location, only if C2-Q1 is adopted | (boolean) | [SDK] symbol `_kCLCommonNSWidgetWantsLocationKey` exported in CoreLocation.tbd (pass 2). This confirms L1's "[recalled key name]". Placement [apple-page A4, 2026-10-26]: the key goes in the widget extension's Info.plist (as this row has it), the purpose strings in the app's; the extension gets location only "for a short period of time after the widget is visible". Apple advises a separate extension for location widgets so only they prompt. Nothing on the page covers the app's own background runs, so section 7's background rule stays [M] |

</div>


Notifications, clipboard, files and keychain need no Info.plist string. Notifications and the paste prompt use system text [M].

### 1.5 Enforcement lives in Swift (and what L12 may change)

The Python modules are thin. Every check (context, permission, scope) is made again at the Swift bridge, which is the only code that calls Apple APIs. The Python stubs only describe the contract. The brief's L12 asks for permission checks at the bridge. If Odalys's L12 adds per-script grants (likely for keychain scope and for any code that did not come from the user), section 9 and the error table gain a `GrantRequired` case. Nothing else here should move.

### 1.6 Threading and timeouts

Calls block the script's thread. The bridge does any main-thread work (prompts, pickers) and returns, or raises `BridgeTimeout` after `timeout` seconds (default 10; in a widget run, <span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span> by the run's remaining budget). Completion handlers that Apple delivers on its own queues (CMPedometer: "returned on a serial queue" [SDK]) are joined in Swift, never in Python.

### 1.7 The widget-extension <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> (behind the flag; T-0676, T-4494)

ADR-007 chair line 2026-10-29 8:03 AM, item 2, adds a fourth place: a widget's script may run **inside the widget extension**, on each budgeted reload, with no app process. Since T-4494 every premade the build places there and every sent script starts in it: a project whose `pywidget.json` has no `"lane"` key, or no `pywidget.json` at all, or `"lane": "widget"`, runs in the widget; a typed other value (`"app"`) keeps it out; and a run that does not fit (its memory, its time, or an import the extension refuses) moves the widget to the app by itself, until new script text sends it back. The flag is off in code; its default is set from device numbers before the release candidate (ADR-007, same line, items 1 and 5). Everything in 1.1 and section 2 still holds for `"lane": "app"`, and for every widget when the flag is off or the widget has been demoted.

**Threat model (ADR-007 chair line 2026-10-29 4:54 PM, item 1; T-0733).** The lane runs the person's own scripts, which they wrote or pasted, on their own phone, inside our sandbox. It is a memory guard and a fair way to assign blame. It is not a security boundary, and it gives a script nothing the app lane lacks: same App Group, same files, and the full stdlib in the app. So there is no attacker to hold off. What could hurt is a crash, lost data, a stale picture shown as fresh, or an ordinary script punished for something it did not do. An ordinary script does not walk frames into runtime code (`sys._getframe`, `gc` referrers), does not rebind runtime or runner names, cells or defaults, does not set `__class__` on modules, and does not plant descriptors (item 2c). A route that needs one of those goes under "Not held" below.

**Cold-peak target: the extension's cold peak with a lane script <= 15 MB** (0.5 x the recalled ceiling C of about 30 MB; the tiny set measured 11.9-12.1 MB cold on the Simulator, L3). The target holds until the device C is measured (ADR-007 item 5, step 2); then the allowlist below is cut to fit, not the target raised.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 1.7 The widget-extension lane (behind the flag; T-0676, T-4494), scrolls sideways" style="--tw:937px" markdown="1">

| | Modules | Who it binds |
|---|---|---|
| Allowed (by top-level name) | `json`, `datetime`, `math`, `os` (the tiny set), `re`, `zoneinfo`, `collections`, `itertools`, `string`, `textwrap`, `pywidget`, `pywidget_ui`; plus `__future__` (a compiler directive) | The script's own imports |
| Never, whoever imports it | `ssl`, `urllib`, `http`, `email`, `sqlite3`, `asyncio`, `ctypes`, `_decimal`, `multiprocessing`, `concurrent`, with their C halves (`_ssl`, `_sqlite3`, `_asyncio`, `_ctypes`, `_multiprocessing`); every native package (`app_packages` is not on the extension's `sys.path`) | Every ordinary import, stdlib included. Deliberate in-process tampering in a run (removing the finder, calling `PathFinder` itself) is not stopped; every reset drops these modules and restores the lane's frozen state, the run's outcome lists any left resident (`never_resident`, widget lane only) and what the lane had to put back (`lane_tampered`, T-0707; the reset is checked again as its last step), and the backstop is demoting that widget to the app lane, as on a memory <span title="A test written in advance. If it fires, we drop the idea.">kill</span> (T-0693) |
| `pywidget` submodules refused in the lane | `pywidget.http` (ssl, urllib; use `pywidget.net`, T-0677), `pywidget.prompts` (nobody to answer; `decimal`), `pywidget.files` (`pathlib` pulls `urllib.parse`; the app's Documents are not readable from the extension); `pywidget.clipboard`, `pywidget.keychain`, `pywidget.notifications`: the extension answers their device calls `NotAvailableHere`, context `widget` (T-0675, `LaneDeviceRouter`; so do `device.location` and `device.pedometer`, which PyWidgetExtension never links) | The script's own imports |

</div>


Enforced twice with one text, `This widget updates when PyWidget runs it, not on its own, because it imports <name>.` (T-4836: the app cannot make or edit `pywidget.json`, and a refused import moves the widget to the app by itself, `refused_import`, so the text says what happens in the send line's words and asks for no edit; T-5275: Maren's words of 2026-12-06, the send line being the same sentence after "The script was sent."): the save-time scan refuses `"lane": "widget"` naming each import and its line, and a `sys.meta_path` finder installed only in the extension process raises `ImportError` with the same text. A script's own sibling modules are refused too: the mirror holds the entry script alone. Imports that allowed modules make for themselves (`typing`, `dataclasses`, `base64`...) load and count against the 15 MB, and so do the few that their C halves make with no Python frame (`_strptime` and `time` from `_datetime`, `_math_integer` from 3.15's `math`; lane.IMPLIED, T-0692). Code: `_pywidget_runtime/lane.py`; tests: `pywidget/tests/bridge/test_lane.py`.

**The extension's rule for the lane keys (T-0716, for T-0709; review T-0713 M3).** In the widget extension, and only there, a widget-lane `finished` outcome carries three lists, `never_resident`, `lane_tampered` and `lane_tampered_before`, and a Restart (reset) reply carries one, `lane_tampered`. Swift decodes each, and:

1. **Any of those keys missing, or not a list of strings: tampered.** Demote that widget to the app lane (as for `never_resident`) and end the extension process after the reply is handled. This includes an `internal_error` outcome or reply built without them (`_last_resort`, a failed reset): fail closed. The reason: every Python check, the NEVER purge and the keys themselves are gated on one runner value (`_CFG["lane"]`) that a run can change, and no Python value is out of a run's reach, so only Swift can notice the gate is off. With the extension flag off, or in the app process, the keys are absent by design and nothing changes.
2. **Any list non-empty: demote**, as T-0709 already says. Who is demoted: run outcome `never_resident` and `lane_tampered`, that run's widget; run outcome `lane_tampered_before`, the previous widget run in the same extension process (none: nothing to demote); reset reply `lane_tampered`, the run before the reset.
3. **`grave_full` in any list** (T-0715): also end the process; the lane keeps what checks take out for the life of the process, and the cap says it is full.

Test fixtures: the scenarios in `pywidget/tests/bridge/test_lane_t0713_rereview.py` (`test_M3_*` records outcomes with the keys missing; `extension_verdict` there is this rule in Python).

**Not held (ADR-007 4:54 PM line, item 3; T-0735).** Each route needs deliberate reach of the kind 2c lists; its worst effect is wrong blame among the person's own widgets, the lane's checks off for the rest of that process, an off-list import (memory only), or, for the deleted marker alone, a widget's own kills going unseen across processes (ADR-007 2026-11-02 4:02 AM line, item 4); and it ends at demotion, the marker or the memory kill. lane.py's header holds the full list (resident code, the record's cells, the `_CFG["lane"]` gate) and the detail; these are the routes added after T-0731:

- **Runner state through `_prepare`'s frame (T-0731 P2 family, past 829a3f91).** Route: a hook a run leaves (an object as `sys.argv`) fires in the next run's `_prepare` and writes the runner's globals or `_S` through `sys._getframe(2)`. Effect: 829a3f91 puts every other runner global back before `_go` reads it; open are the names the check is reached through and the `_S` values it does not compare (the next five bullets; a deleted or non-list `lane_tampered_before` is named `?` and fails closed). Backstop: demotion of the planter; the memory kill.
- **`_hooks_off` rebound (T-0734 R1).** Effect: the planter's code runs once in the next run's `_go`, before the check, which then puts it back; that run's imports are refused and `lane_tampered_before` names `runner:_hooks_off`. Blame is right. Backstop: the check, then demotion of the planter.
- **`_LANE_CHECK` rebound, its first call rebinding `_main_dict` (T-0734 R2).** Effect: the next run's own code undoes the lane and loads off-list and NEVER modules; its own `lane_tampered` blames it wrongly and its `lane_tampered_before` names the planter. The step's final check restores the lane for later runs, but off-list stdlib modules stay in `sys.modules` for them, unreported. Backstop: demotion of both widgets; NEVER modules purged at the next reset; the memory kill.
- **`_LANE_CHECK` with `_LANE_STEP` or any runner name on the path to it (`_last_step`, a fake `_hooks_off`; T-0734 R2b).** Effect: no check runs again in that process; every report key is present and empty, so rule 1 above does not fire, nobody is named, and off-list imports load. Backstop: the memory kill only.
- **A forged name in `_S["lane_tampered_before"]` (T-0734 R3a).** Effect: the next run reports it, charged by rule 2 to the previous widget run: the planter, or another of the person's widgets when the hook is delayed. Backstop: demotion.
- **That slot overwritten with `[]` or a list with no string (T-0734 R3b).** Effect: what the reset put back goes unnamed (a missed blame); the lane itself was put back. Backstop: the reset's check already restored the state; the memory kill.
- **`.lane-demoted.json` deleted or rewritten (T-0720, `LaneDemotions` in LaneGuard.swift).** Route: a script writes the runtime's own file in the App Group's widgets folder on purpose. It is in no script's folder (a project runs in its own folder, the lane's mirror is `lane-scripts/<id>/`), so clearing one's own folder does not reach it; the extension's call site must keep it outside `lane-scripts/`. Effect: that widget is un-demoted (a missing file reads as none); an undecodable file demotes every widget (fails closed). Backstop: a widget that tampers again is demoted again by the next run's report, and one that blows memory again is caught by the marker.
- **`.lane-demoted.lock` held or deleted (ADR-007 2026-11-01 1:03 PM item 1; T-0935).** Route: a script takes a `flock` on the file by its path, or deletes it. Effect: while held, `LaneDemotions.add` waits at most `LaneDemotions.lockWait` (0.5 s, `WidgetStateLock`'s bounded retry; T-0953, T-1855), then writes nothing and returns false: the marker path keeps the marker it found for the next turn, a refusal keeps `lane-refused`, and a judged demotion keeps each blamed id as its marker (`carryOut`). No demotion lands while the flock is held. Deleted, two writers can lock different files and lose an id. Backstop: the `flock` ends with the process that holds it, and a kept marker or a lost id demotes at the next turn, report or marker.
- **`widgets/<id>/ext.marker`, `lane-peak`, `lane-refused` rewritten or deleted (`LaneRunFiles`; same line; T-0935).** Route: a script writes them by their path in the App Group. A lane run's folder is `lane-scripts/<id>/`, so a lane script does not reach them by clearing its own folder. Effect: a marker written for a widget demotes it at its next turn (wrong blame among the person's own widgets); a marker deleted during a run hides that run's kill, so nothing is demoted, and a script that deletes its own marker in every run has its own kills go unseen across processes (ADR-007 2026-11-02 4:02 AM item 4, the one named row beyond item 3's three effects); `lane-peak` high refuses that widget (`oom_guard`, demoted in a later process), and another widget's `lane-refused` written with another text demotes it at its next refusal (wrong blame among the person's own widgets); `lane-peak` low is a named row (ADR-007 2026-11-03 7:51 PM item 1; T-1650): it lets through a run the margin would refuse (deleted or unreadable, it reads as the first run's 21 MiB, `LaneMargin.firstRunPeak`: that lets through only a widget whose real peak was higher, and refuses the rest), so at worst one memory kill, whose neighbours in that reload lose it and keep their cached trees. `lane-refused` deleted starts the count over, and deleted between every two refusals the widget is never demoted, only skipped as `oom_guard` (cached tree, stale clock) for as long as the deleting goes on; that is a break in 4:54 PM item 2a, so a fix and not a row (7:51 PM item 2). Backstop: the demotion itself for the forged ones; the marker for a low `lane-peak` (it stays down after the kill, the next turn demotes the widget to the app lane, and a demoted widget never reaches the margin again); for a deleted marker the memory kill at every reload, where its neighbours lose that reload and keep their cached trees; for a `lane-refused` deleted every time, and for repeated `oom_guard` in one process with nothing deleted, the badge from the second `oom_guard` in a row (`oom_guard_since` in status.json; Idris, T-1714). `status.json` deleted between every two refusals does not reset that: a missing `status.json` reads as a refusal already under way, so the badge comes from the first `oom_guard` after it, and only with a tree (ADR-007 2026-11-03 8:00 PM; T-1714). **That badge is planned, not built:** until T-1714 lands, `oom_guard` never carries a badge and this route has no backstop. At HEAD the lane also writes no `status.json` (`ExtensionLane.refused` records only `lane-refused`), so the badge needs the lane's `oom_guard` status write as well. Not in this bullet, because item 3 can't list it: see the stated limit below the list.
- **Forging a runtime file, one class for every file (ADR-007 chair line 2026-11-03 9:09 PM, items 1 and 4; T-1725, T-1766).** Item 3 now also says: "It may list forging (a script writing a runtime file's content by path, in the runtime's own format), even where the effect is a picture without its badge, when the effect ends at that widget's next status write by Swift, in either lane, or at demotion." Route: a script writes, by its path in the App Group, a widget's `status.json` with a made-up `last_outcome`, `failing_since`, `deferred_since` or `expired_runs`, its `lane-peak` (the bullet above), or its `tree.json`. No runtime API hands a script `widgets/<id>/`. Effect, among the person's own widgets: a picture without its badge (a forged `ok`, or a `tree.json` shown as fresh), a badge on a good widget (a forged `error`), or wrong since-text. Backstop: that widget's next run in either lane (T-1764: the extension runner calls `RunLogRecorder.recordWidgetRun`, row and `status.json` in one `state.lock` hold, as the app lane does); demotion for a forged `expired_runs` (T-1765: `recordWidgetRun` trusts only the ids the T2 handler listed in this process, `WidgetStatusStore.listedHere`, so an id only in the file still gets its row and status; launch recovery still skips a matched kill's status write, but `LoopBreaker.expiryLimit` (4) such kills in a row on background triggers demote). What that next write does not end, read at HEAD in WidgetStatus.swift: a forged `failing_since` stays while the widget keeps failing (`failed` keeps the streak's first failure) and a forged `deferred_since` while it keeps deferring, until a run ends `ok` (or, for `deferred_since`, fails); a forged `oom_guard_since` badges a refusal at once until an `ok`, a failure or an expiry; a `deferred` turn keeps a forged `last_outcome`, and `busy`, `tree_too_large` and `conflict` leave the file as it is; a failing run leaves a forged `tree.json` in place, badged. Unknown keys are carried; nothing reads them. A forged since-time in a failing or deferring streak is held to the streak's end (ADR-007 s13 chair line 2026-12-13, T-6869): the next `ok` clears both, and a failing run also clears a forged `deferred_since`. `deferred_since` has no reader; `failing_since` is a wrong time or an extra signal (a badge, a "Failing" Activity strip, a midnight redraw of the error card), never a missing one.

**Stated limit, not on this list (ADR-007 2026-11-02 4:02 AM line, item 3; T-0952).** A script run in the app sits in `widgets/<id>/`, so one that clears the folder beside its `__file__` deletes the files the runtime keeps there, its own widget's only: `ext.marker` (one missed demotion), `lane-peak` (the first run's need again), `lane-refused` (the count starts over), `tree.json` (its last picture), `status.json` (`WidgetStatusStore`: no badge until the next status write, which for a script clearing its own folder is the end of that same run; the keys carried across runs, `failing_since` and `deferred_since`, start over; ADR-007 2026-11-03 7:51 PM item 2; T-1715), `app-peak` (`AppMargin`, T-0793; T-4181 L1: deleted, the first run's need again; forged high, the widget is refused in the background with no badge; forged low, a background memory kill, and the loop breaker takes it off background triggers after two).


## 2. Context matrix (summary)

Row cells say what the call does. "BFU" = before first unlock after a restart.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 2. Context matrix (summary), scrolls sideways" style="--tw:1615px" markdown="1">

| Module | App (foreground) | Widget run, foreground | Widget run, background, unlocked | Widget run, locked or BFU | Shortcut |
|---|---|---|---|---|---|
| clipboard | Read (system paste prompt [M]), write | Same as app | `NotAvailableHere` (policy; background pasteboard access is restricted [M]) | `NotAvailableHere` | `NotAvailableHere` (Shortcuts has its own clipboard actions; pass text as input) |
| files | Documents, shared, picker, bookmarks | Documents, shared, bookmarks | Same, no picker | Our files: readable after first unlock (we set `CompleteUntilFirstUserAuthentication`, [SDK] constant). BFU: `DeviceLocked` (files are "inaccessible until the first time the user unlocks the device" [apple-page P11]; which error Python sees is a device check [M]) | No picker |
| notifications | Request, schedule, list, cancel, badge | Schedule if authorized | Schedule if authorized [M] | Same [M] | Schedule if authorized |
| http | Yes | Yes | Yes, inside the run budget [M] | Yes; Keychain-held tokens follow section 9 | Yes, inside 30 s |
| location | One-shot, live updates, full-accuracy request | One-shot (`source="live"`) | **No fix under When In Use** [M]: returns `last_known()` with `source="app_cache"`, reason `"when_in_use_background"` (see C2-Q1) | Same | Foreground only; background as left |
| pedometer | Query (prompt on first use [M]), live updates | Query | Query [M] | [M] (device run) | Query if authorized |
| keychain | Read, write | Read, write | Read, write | After first unlock: yes. BFU: `DeviceLocked` (errSecInteractionNotAllowed, [SDK]) | Read, write |

</div>


## 3. clipboard

Wraps `UIPasteboard.generalPasteboard` [SDK]. App context only in v1.

```python
from pywidget import clipboard

clipboard.has_text() -> bool                     # hasStrings, iOS 10 [SDK]; no paste prompt [apple-page P1]
clipboard.has_url() -> bool                      # hasURLs, iOS 10 [SDK]
clipboard.has_image() -> bool                    # hasImages, iOS 10 [SDK]
clipboard.detect(patterns=("url", "number", "search")) -> set[str]
                                                 # detectPatternsForPatterns, iOS 14 [SDK]; patterns ProbableWebURL,
                                                 # Number, ProbableWebSearch [SDK]; inspects without reading [apple-page P1: no prompt]
clipboard.get_text() -> str | None               # .string [SDK]; shows the system paste prompt when the content came
                                                 # from another app (iOS 16+) [M: P1 says only that the system
                                                 # "notifies the user" without user intent, since iOS 14; the
                                                 # iOS 16 prompt's form is a device check, C2-Q3]
clipboard.get_texts() -> list[str]               # .strings [SDK]
clipboard.set_text(text: str, *, local_only: bool = False, expires_in: float | None = None) -> None
                                                 # setItems:options: with UIPasteboardOptionLocalOnly /
                                                 # UIPasteboardOptionExpirationDate, iOS 10 [SDK]
clipboard.change_count() -> int                  # changeCount [SDK]
```

- **Denied paste.** If the user taps "Don't Allow", `string` comes back nil [M]. Nil also means "empty". The bridge tells them apart by reading back: if `hasStrings` was YES and `string` is nil, `get_text()` raises `PermissionDenied`, not `None`. This is the one place the module checks Apple's answer against a second read.
- `local_only=True` keeps the item off Universal Clipboard. Default `False` matches the system.
- No extension-unavailable marks on UIPasteboard.h [SDK: 0 marks], so the context rule is our policy, not an Apple restriction. It is still the right default: a background script that reads the clipboard is exactly what the iOS 16 prompt exists to stop.
- Errors: `NotAvailableHere` outside the app; `PermissionDenied` as above.
- Not in v1: images on the clipboard (Pillow is 1.1 at the earliest, ADR-001 C1), `UIPasteControl` (a view, not a script call; L8 lists it for the ui module).

## 4. files

Plain Python file I/O works without the bridge inside two folders the app owns. Anything else goes through the picker and bookmarks.

```python
from pywidget import files

files.documents() -> Path        # the app's Documents/Scripts data folder; where projects live (C5)
files.shared(script_id: str | None = None) -> Path
                                 # App Group folder for this script's widget data:
                                 # containerURLForSecurityApplicationGroupIdentifier, iOS 7 [SDK]
files.pick(types=("public.item",), *, multiple: bool = False, folder: bool = False,
           remember_as: str | None = None) -> list[Path]
                                 # UIDocumentPickerViewController initForOpeningContentTypes:, iOS 14 [SDK];
                                 # allowsMultipleSelection, iOS 11 [SDK]. App only. Cancel returns [].
files.bookmark(path: Path, name: str) -> None
files.bookmarks() -> list[str]
files.open_bookmark(name: str) -> ContextManager[Path]
                                 # resolves the stored bookmark, then start/stopAccessingSecurityScopedResource [SDK];
                                 # stop is guaranteed on exit
files.forget(name: str) -> None
```

- **iOS bookmarks are plain bookmarks.** `NSURLBookmarkCreationWithSecurityScope` is macOS only (CORRECTIONS.md, L8); on iOS the scope rides on the picked URL and is restored by `startAccessingSecurityScopedResource` after resolving [SDK NSURL.h doc comments]. If resolution reports the bookmark stale, the bridge re-creates it silently and keeps the name.
- **Protection class.** The bridge creates `documents()` and `shared()` with `NSFileProtectionCompleteUntilFirstUserAuthentication` [SDK constant], so widget runs on a locked phone can read them. The system default for app files is the same class [apple-page P11: "Complete until first user authentication. (Default)"]; we set it explicitly rather than trust a default.
- **Widget data size.** `shared()` is what the extension reads to render. The renderer only reads view trees and images the app wrote; the 'stale image' and memory rules come from L3 and ADR-002.
- **Coordinated reads** for iCloud Drive files use `NSFileCoordinator` in the bridge [SDK], because a file in iCloud may be a placeholder that is not downloaded yet [apple-page P15, 2026-12-04: "If a cloud-based file or directory has not been downloaded yet, calling this method starts the download process"; whether it is downloaded is read from `NSMetadataUbiquitousItemDownloadingStatusKey`. The page does not use the word "placeholder"]. `open_bookmark` downloads on demand with the run's timeout.
- **Privacy manifest.** CPython calls `stat()` everywhere; Apple counts file-timestamp reads as a required-reason API [read 2026-12-04, below]. The app's privacy manifest must declare the file-timestamp category with the "inside the app container / user-picked files" reason [read: C617.1 / 3B52.1, below]. Flag to whoever writes the manifest (L13 already flags OpenSSL's). 2026-10-26 [apple-page A2]: "For each executable or dynamic library in an app that uses a required reason API, the bundle that includes the executable or dynamic library needs to include a privacy manifest file that reports the API." So the app's manifest is not enough: the CPython framework and every native extension framework that calls one needs its own (T-0036). "Starting May 1, 2024, apps that don't describe their use of required reason API in their privacy manifest file aren't accepted by App Store Connect." 2026-11-03 (Wrenna, T-0046), from T-0035's saved reasons page (research/inbound/apple/developer.apple.com/tutorials_data_documentation_bundleresources_app-privacy-configuration_nsprivacyaccessedap-c6661a81.json, fetched 2026-10-27 2:39 AM ET; no new fetch): the file-timestamp reasons are **C617.1** ("timestamps, size, or other metadata of files inside the app container, app group container, or the app's CloudKit container") and **3B52.1** ("files or directories that the user specifically granted access to, such as using a document picker"). **Correction: 85F4.1 is a disk-space reason** ("display disk space information to the person using the device"), not a file-timestamp one; do not declare it for `stat()`. ~~Still [M]: the category key's exact name and that `stat()` is on Apple's list of file-timestamp APIs (neither is in the saved pages).~~ **Read 2026-12-04 (Idris, T-0046 slice 3; no new fetch)** from the saved NSPrivacyAccessedAPIType page (research/inbound/apple/developer.apple.com/tutorials_data_documentation_bundleresources_app-privacy-configuration_nsprivacyaccessedap-2e90d4ba.json, fetched 2026-11-04 10:48 AM ET for T-2113): the category key is **`NSPrivacyAccessedAPICategoryFileTimestamp`** ("The following APIs for accessing file timestamps require reasons for use."), and its API list names `stat`, `fstat(_:_:)`, `fstatat(_:_:_:_:)`, `lstat(_:_:)`, `getattrlist`, `getattrlistbulk`, `fgetattrlist`, `getattrlistat`, and Foundation's `creationDate`, `modificationDate`, `fileModificationDate`, `contentModificationDateKey`, `creationDateKey`. The same page lists two more reasons of the category not to declare: DDA9.1 (display timestamps to the person, nothing off-device) and 0A2A.1 (third-party SDK wrapper only).
- Errors: `PermissionError` from the OS passes through outside the sandbox; `KeyError` for an unknown bookmark name; `NotAvailableHere` for `pick` outside the app; `DeviceLocked` when a read fails before first unlock (EPERM on a protected file maps to it only if `context.mode != "app"`).

## 5. notifications (local only)

Wraps `UNUserNotificationCenter` [SDK]. No push in v1 (L8: push needs APNs on our account and a server).

```python
from pywidget import notifications

notifications.status() -> str
    # "not_determined" | "denied" | "authorized" | "provisional" | "ephemeral"
    # UNAuthorizationStatus; Provisional iOS 12, Ephemeral iOS 14 [SDK]
notifications.request_permission(*, provisional: bool = False, badge: bool = True) -> str
    # requestAuthorizationWithOptions: Alert|Sound|(Badge)|(Provisional, iOS 12) [SDK]. App only.
notifications.schedule(title: str, body: str = "", *,
                       at: datetime | None = None,          # UNCalendarNotificationTrigger [SDK]
                       after: float | None = None,          # seconds; UNTimeIntervalNotificationTrigger [SDK]
                       repeat: str | None = None,           # None | "hourly" | "daily" | "weekly"
                       id: str | None = None,               # same id replaces the pending one [SDK header line 62]
                       sound: bool = True,
                       thread: str | None = None,           # threadIdentifier [SDK]
                       passive: bool = False,               # interruptionLevel Passive vs Active, iOS 15 [SDK]
                       open_script: bool = True) -> str     # returns the id
notifications.pending() -> list[Notification]     # getPendingNotificationRequests [SDK]; only this app's, tagged by script
notifications.cancel(id: str) -> None             # removePendingNotificationRequestsWithIdentifiers [SDK]
notifications.cancel_all(script_only: bool = True) -> None
notifications.set_badge(count: int) -> None       # setBadgeCount:withCompletionHandler:, iOS 16 [SDK]
```

- **Exactly one of `at` or `after`.** Neither raises `ValueError`. The native `UNErrorCodeNotificationInvalidNoDate` (1400) [SDK] maps to `ValueError` too.
- **Repeats.** A repeating time-interval trigger must be at least 60 seconds [apple-page P2: "If this parameter is true, the value in the timeInterval parameter must be 60 seconds or greater."]; we only offer calendar repeats ("hourly" = minute matches; "daily" = hour and minute; "weekly" = weekday, hour, minute) and refuse `repeat` with `after`, so the limit never bites.
- **Pending cap.** iOS keeps at most 64 pending local notifications per app and drops the rest silently [apple-page P16, 2026-12-04, read on the UILocalNotification class page (iOS 4.0-10.0, the API UserNotifications replaced): "An app can have only a limited number of scheduled notifications; the system keeps the soonest-firing 64 notifications (with automatically rescheduled notifications counting as a single notification) and discards the rest." Two corrections to the old wording: the ones dropped are the latest-firing, not the newest added; and a repeating notification counts once. No UserNotifications page restates the figure, so that it still holds for `UNUserNotificationCenter` stays a device check]. The bridge counts before adding and raises `TooManyPending(PyWidgetError)` at 64 across all scripts, with each script's share in `pending()`. It does not let iOS drop silently. Show me the bytes: after every `schedule`, the bridge reads `getPendingNotificationRequests` back and raises if the id is missing.
- **Levels.** Time Sensitive needs an entitlement (`UNAuthorizationOptionTimeSensitive` is deprecated: "Use time-sensitive entitlement" [SDK]) and Critical needs Apple's approval [apple-page P4: an entitlement; "To request this entitlement for your app, fill out the request form"]. Neither in v1; `passive` and active only.
- **Tapping a notification** opens pywidget to that script's page. It never runs the script by itself (L12 rule: nothing runs code without the user's tap). `open_script=False` gives a plain notification.
- Not in v1: location triggers (`UNLocationNotificationTrigger` [SDK]; **corrected 2026-11-03** [apple-page P3]: it needs only When In Use, not more: "your app must have authorization to use Core Location and must have when-in-use permissions. (Because the system actually monitors the regions, you don't need to request always permissions for your app)." It stays out of v1 for scope, not authorization), attachments, actions.
- Errors: `UNErrorCodeNotificationsNotAllowed` (1) [SDK] → `PermissionDenied`; status not determined outside the app → `PermissionNotDetermined`; `UNErrorCodeBadgeInputInvalid` (1600) [SDK] → `ValueError`.
- Review note: notifications must not be used for marketing by us [primary, Guideline 4.5.4 p. 38; read 2026-10-26, see section 11: 4.5.4 names Push Notifications, so this rule is our own, stricter policy for local ones]. User scripts schedule only for their own user.

## 6. http

ADR-001: HTTP goes through the standard library and the bundled `requests` (L13 lists requests, urllib3, idna, certifi, charset-normalizer). Scripts may use those directly. `pywidget.http` adds only the two things a widget needs: an honest cache and a network status.

```python
from pywidget import http

http.get(url: str, *, headers: dict | None = None, params: dict | None = None,
         timeout: float = 10, cache_for: float | None = None) -> Response
http.post(url: str, *, json=None, data=None, headers=None, timeout: float = 10) -> Response
http.get_json(url: str, **kw) -> Any
http.status() -> Reading[NetworkStatus]
    # NetworkStatus(kind="wifi"|"cellular"|"wired"|"none", expensive: bool, constrained: bool)
    # one-shot NWPathMonitor read in the bridge [apple-page P12: start(queue:), currentPath, cancel()]

class Response:
    status: int; headers: dict; text: str; content: bytes
    def json(self) -> Any
    sampled_at: datetime; source: str      # "network" | "cache"
    stale_after: datetime | None
```

- **Cache.** With `cache_for=seconds`, a good response is stored in `files.shared()`; when the network fails, `get` returns the stored body with `source="cache"` and its original `sampled_at`, so the widget can show "from 2 h ago" (L1 rule b). Without `cache_for`, offline raises `Offline(PyWidgetError, ConnectionError)`.
- **TLS** (rewritten 2026-11-08, T-3400; ADR-009 s3 and s6, accepted 2026-11-07). In the build that ships no OpenSSL (manifest v3, landed with T-4202), https from Python goes through URLSession: `_pywidget_runtime/systls.py` puts an `http.client.HTTPSConnection` back whose socket hands each whole request to Swift as one `net.request` device call, and sets urllib3's `HTTPSConnectionPool.ConnectionCls`, so `urllib.request`, `requests` and `pywidget.http` all use Apple's trust store, user-installed roots, revocation checks and App Transport Security. A certificate that does not verify is `CertificateRejected(PyWidgetError, OSError)`; a server ATS refuses (older than TLS 1.2, no forward secrecy) is `TransportSecurityRefused(PyWidgetError, OSError)`. Neither is ever `Offline`, and `pywidget.http` never answers either from the cache. `import ssl` raises `ModuleNotFoundError` with one sentence saying where https went; there is no stub `ssl`. Bootstrap installs the shim in the app lane only, and only when the interpreter has no `_ssl` (or the config's `system_tls` forces it), so a build that still carries OpenSSL keeps CPython's `ssl` with certifi's CA list, and `ssl.SSLCertVerificationError`, as before. The `net.request` wire is defined in the module's docstring; T-3401's Swift half landed as T-3820 (a9108cc747), built to it. Bodies are buffered whole: a download over the bridge cap fails (accepted for 1.0, ADR-009 s6 item 5). Four more differences from OpenSSL (T-4303 from review T-4294; T-4524 and T-4526 from review T-4312): a proxy the script names (`ProxyHandler`, requests' `proxies=` or `HTTPS_PROXY`, `set_tunnel`) is refused with `systls.ProxyNotSupported`, a `ConnectionError`, before anything is sent, because URLSession goes to the address itself through the device's own proxy settings; the URL Swift gets is always the connection's own host and port plus the request target's path and query, and an `http.client` target that is neither a path (`/` or `?` first) nor an https URL for that same host (authority form, `*`, userinfo, a backslash) is refused with `systls.TargetNotSupported`, a `ValueError`, before anything is sent; the timeout Swift gets is for the whole request, not per read (http.client's one figure, connect + read for requests and urllib3; urllib3's `Timeout(total=N)` gives connect and read N each, so it reaches Swift as about 2N, and the run's budget still cuts it); and a refused certificate reaches requests as `requests.exceptions.SSLError`, as with OpenSSL. That error has no `__cause__` of its own (requests raises it while handling urllib3's `MaxRetryError`): it wraps urllib3's SSLError, whose `__cause__` is `CertificateRejected` (or `TransportSecurityRefused`), so a script finds the pywidget error at `e.args[0].reason.__cause__`; plain urllib3 raises `MaxRetryError` whose `reason` is that same urllib3 SSLError. urllib reports it as `URLError` whose `reason` is `CertificateRejected`.
- **Export compliance** (2026-10-26, [apple-page A6]). `ITSAppUsesNonExemptEncryption` is answered for the app "including any third-party libraries it links against", and "encryption that's built into the operating system" is the typical exempt case. CPython's OpenSSL is a linked library, not the OS's, so it is part of the answer. We do not add the key to Info.plist until the Investors answer (matrix s2c).
- **ATS.** App Transport Security governs URLSession and CFNetwork, so it covers Python's https in the OpenSSL-free build (TLS above). Plain `http://` stays on CPython's BSD sockets, which ATS does not cover [apple-page P5, partly: "ATS requires that all HTTP connections made with the URL Loading System, typically using the URLSession class, use HTTPS". The page names the URL Loading System and says nothing of BSD sockets; that sockets are outside ATS stays [M] until a device run sends plain http from Python]. Policy: plain `http://` works and prints a one-line console warning. We do not add ATS exceptions to Info.plist.
- **Local network.** Connecting to a LAN address shows the iOS Local Network prompt and needs `NSLocalNetworkUsageDescription` [apple-page P6: "requesting access to the local network"; covers "direct unicast or multicast connections to local hosts"]. Home servers are a common script target, so the string ships in v1.
- **Widget runs.** HTTP works inside the run's time budget. `timeout` is capped at the time left in the run (BGAppRefreshTask time is short [apple-page P10: "a short task"; Apple gives no figure]; the intent limit is 30 s [SDK doc comment, L8]). Low Data Mode: `status().value.constrained` lets a script skip big downloads; we do not block them.
- **Body cap, 10 MiB** (added by T-0394, accepted by Idris 2026-10-27, T-0424). `get` and `post` refuse a body over 10 MiB, before reading it when Content-Length says so. Reason: the body is held whole in memory inside a process that also renders widgets, and 10 MiB is far above any reply a widget can show; a script that needs more uses `requests` or `urllib` directly, which keep no cap.
- **`timeout` is the whole request** (added by T-0394, accepted by Idris 2026-10-27, T-0424): connecting, every redirect and the body, cut to the run's time left less `device.BUDGET_RESERVE_S` (0.5 s, T-3553, 2026-11-08: so a script can catch the `TimeoutError` and draw before the app's budget Stop; with the reserve or less left it raises at once). Reason: a run's budget is wall-clock, and a per-read timeout (as in `requests`) lets a server that drips a byte at a time hold the run past its budget indefinitely.
- **`status()`** (T-0424): Swift answers `http.status` with one NWPathMonitor update, then cancels the monitor. Not satisfied, or loopback only, is `"none"`; otherwise Wi-Fi wins over cellular (a path can list both), and any other link (wired Ethernet, or an interface iOS types as other) is `"wired"`. `expensive` and `constrained` are NWPath's own flags. The cases are in `pywidget/tests/device/fixtures/c2_calls.json` (rule 13).
- **Credentials.** Tokens come from `keychain`, never from source code (brief Section 0). The `requests` session we document reads the token at run time.
- Errors: `requests` and `urllib` exceptions pass through unchanged from direct use. `http.get` raises `HTTPStatusError(PyWidgetError)` for 4xx/5xx only if `raise_for_status=True`; `Offline`; `TimeoutError`.

## 6a. net (T-0677; the widget-extension lane's network)

ADR-007 chair line 2026-10-29 8:03 AM, item 2: `ssl`, `urllib` and `http` never load in the extension (1.7), so a `"lane": "widget"` script reaches the network through Swift. One code path in both processes: `Shared/NetFetch.swift` (compiled into the app and the extension); the app answers it through `NetCall` in its router, the extension's bridge (T-0675) calls the same `NetFetch.run`.

```python
from pywidget import net

net.get(url: str, timeout: float = 10, *, headers: dict | None = None) -> Response
class Response:
    status: int; headers: dict (case-insensitive look-ups); text: str
    ok: bool        # 200 <= status < 300
    def json(self) -> Any
```


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 6a. net (T-0677; the widget-extension lane&#x27;s network), scrolls sideways" style="--tw:640px" markdown="1">

| Point | Rule |
|---|---|
| Wire | `net.get {url, timeout, headers}` -> `{"ok": {status, headers, text}}`, or the bridge's `{"error": {class, message, fix, native}}` (1.3), with `"limit": "size"` too when only the extension's caps refused the answer (T-11960, bridge contract v5.42). Device-call timeout = `timeout` + 1 s, so Swift answers first |
| Scheme | `https://` only, checked in Python and again in Swift (1.5): `ValueError`. A redirect to `http://` is not followed (`PyWidgetError`); at most 5 redirects. Once one leads to another scheme, host or port, only `Accept`, `Accept-Language`, `User-Agent`, `Range`, `If-Modified-Since`, `If-None-Match` and `Content-Type` still go along, at that hop and every later one; until then every header does, and Swift puts back the `Authorization` that URLSession takes out on any redirect (`NetFetch.redirectKeeps`; `pywidget.http` has the same list, `_REDIRECT_KEEPS`; T-12883, 2026-12-25) |
| Timeout | The whole request (a timer, not URLRequest's per-read timeout). Python cuts it to the run's budget minus 0.25 s; Swift cuts it to **3 s inside the extension** (`NetFetch.extensionTimeoutCap`) and 60 s in the app. Running out: `TimeoutError` (a built-in class on the wire, added to the runtime's map for this call). In the widget lane (2 s budget) the bridge's own wait ends first, at the budget minus 0.5 s (`device.BUDGET_RESERVE_S`, T-3393), as `BridgeTimeout`, a `TimeoutError`: measured 1.51 s in PyWidgetExtension, 3 of 3 (T-0687). Corrected 2026-12-22 (T-11960, read in `net.get`): since T-3554 Python cuts it to the budget minus 0.5 s minus 0.25 s, so in the widget lane Swift's timeout ends first, after 1.25 s at most |
| Body | Text only: the server's charset, else UTF-8, undecodable bytes as U+FFFD. **Body cap 1 MiB in the app, 256 KiB in the extension** (`MAX_BYTES`/`EXTENSION_MAX_BYTES`, `NetFetch.Limits`), refused before reading when Content-Length says more, else as soon as it passes: `PyWidgetError`. **Reply cap 2 MiB in the app, 512 KiB in the extension** (T-0691): the reply carries the text JSON-escaped, so it is counted before it is built (`NetFetch.escapedSize`, never below the built size and equal to it for ASCII: `\b \t \n \f \r "` and `\` 2 bytes, any other control character 6, a U+FFFD 3, slashes not escaped; T-0698) and checked again once built; over it is `PyWidgetError` "the answer from <host> would be N bytes as text, over the 524288 bytes (512 KiB) pywidget.net passes to Python here..." (host only). See "Memory per call" below |
| Status | Any status is an answer (`r.ok` to check); nothing raises on 4xx/5xx |
| Errors | No connection, DNS, lost connection, roaming or data off: `Offline` (a `ConnectionError`), with `.native` = `("NSURLErrorDomain", code)`. Certificate or TLS failure: `PyWidgetError` with `.native`, never `Offline`. Anything else: `PyWidgetError` with `.native` |
| Asked only while PyWidget is in use (T-12039) | MET Norway's weather service (`api.met.no`; `InUseOnly` in `Shared/ServiceRecipe.swift`, the same list as `feed.IN_USE_HOSTS`): its terms allow no request while the app is not in use. As the request leaves, and again at each redirect, the app's own state is read; unless PyWidget is in front of the person the answer is `NotInUse`, a kind of `Offline`, with the reason and no `.native`. The extension and the preview process can't know, so they never ask it. `net.in_use {}` -> `{"ok": true}` or `{"ok": false}` gives the runtime the same answer, for `feed.on_terms` and for plain `http://`, which `systls` holds before it connects |
| Privacy | Ephemeral session: no cookie store, no URL cache. Swift logs nothing; a widget run that fails keeps the start of its replies in its own Activity entry, secrets out (T-11357, bridge contract v5.40). Error messages name the host, never the path or query. User-Agent `PyWidget-iOS`. Apple's trust store and ATS apply (unlike `pywidget.http`) |
| Context | Any run context, no permission. `pywidget.http` stays for the app lane (cache, POST, 10 MiB) |
| Host stub | `ios/python-stubs/pywidget/net.py` (T-0687, T-4751) answers from `_host.feed_http`, and refuses what the phone refuses: the runtime's own argument checks (headers: `TypeError` for a non-text name or value, `ValueError` for a line break, a name with a space or colon, over 32 entries; timeout: finite and above 0), a status outside 100-599 as the bridge's `RuntimeError`, the body cap with Swift's message word for word ("is over 262144 bytes (256 KiB)"), and the reply cap (2 MiB, 512 KiB in the extension) counted as `NetFetch.escapedSize` counts it, headers included, with Swift's "would be N bytes as text" message. `TestNetStubReplaysTheFixture` fails for each of these |

</div>


**Memory per call (T-0691, review T-0686 M1; in the extension T-0696).** The old text here said the body is held "about four times over". That holds for ASCII only: 1 MiB of control bytes is a 6 MiB reply, and 1 MiB of bytes that are not UTF-8 a 3 MiB one, and Python's decode costs about three times the reply again. Measured: peak physical footprint above the footprint at the device call (`ri_interval_max_phys_footprint`, reset when the call reaches Swift), one cold `net.get` per fresh process, through the real bridge, router and `NetFetch`.

**In the extension (T-0696, 2026-11-24, iPhone 17e Simulator iOS 27.0, forced lane Debug build).** One cold `net.get` per new PyWidgetExtension process (36 processes, 6 per body, bodies interleaved), from a `lane: widget` script placed on the Home Screen, over real HTTPS to a server on the Mac's 127.0.0.1 (HTTP/1.1, Content-Length, 16 KiB writes; a throwaway root in that private Simulator's trust store), so the first request pays for URLSession and the TLS stack inside the interval. `ri_interval_max_phys_footprint` is reset when the call reaches Swift (LaneNetPeak, forced Debug build only) and read at the script's next call. The 15 MB cold-peak target is read on lane-peak (LaneFootprint: the process's lifetime peak above its first reading, as ExtensionLane records it); the absolute footprints are beside it. MiB, median (min-max):


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 6a. net (T-0677; the widget-extension lane&#x27;s network), scrolls sideways" data-n="3 9" style="--tw:1301px" markdown="1">

| Limits, body | Body | n (cold) | Outcome | Footprint at call | Peak (absolute) | Peak above call | Lane-peak | Over 15 |
|---|---|---|---|---|---|---|---|---|
| extension, empty body | 0 | 6 | ok | 16.38 (16.27-22.10) | 16.77 (16.66-22.42) | 0.39 (0.33-0.41) | 11.80 (11.73-11.86) | 0 |
| extension, ASCII | 256 KiB | 6 | ok | 16.36 (16.31-16.42) | 17.53 (17.36-17.75) | 1.18 (1.02-1.33) | 11.80 (11.75-11.86) | 0 |
| extension, control | 256 KiB | 6 | refused by the reply cap | 22.01 (21.89-22.24) | 22.60 (22.42-22.92) | 0.59 (0.52-0.81) | 11.71 (11.64-11.86) | 0 |
| extension, binary | 256 KiB | 6 | refused by the reply cap | 16.35 (16.33-16.36) | 17.77 (17.75-17.80) | 1.42 (1.42-1.44) | 11.41 (11.34-11.44) | 0 |
| extension, control, longest that passes | 85.25 KiB | 6 | ok | 16.36 (16.35-16.38) | 17.90 (17.75-18.24) | 1.53 (1.39-1.89) | 11.73 (11.69-11.75) | 0 |
| extension, binary, longest that passes | 170.5 KiB | 6 | ok | 21.99 (21.96-23.22) | 24.46 (24.16-25.80) | 2.46 (2.06-2.61) | 11.48 (11.36-11.52) | 0 |

</div>


So inside the extension the largest lane-peak of 36 is 11.86 MiB, under the 15 MB target in every sample, and `net.get`'s own share (peak above the call) is at most 2.61 MiB, below the app host's 4.19, real transport included; `NetFetch.Limits.widgetExtension` stays as it is. The absolute footprint is over 15 MiB before `net.get` starts in every sample (16.3-23.2 MiB at the call; largest absolute peak 25.80 MiB, largest process lifetime peak at return 28.97 MiB), and comes in two groups: 10.6 MiB at the run's enter in a process whose call came about 11 s after it started, 16.3-17.5 MiB in one whose call came about 30 s after (all 12 control and binary-fits samples, and round 1's empty one). The cause of the second group is not checked; lane-peak is the same in both (11.3-11.9). A Debug Simulator build, not a phone: the device figures are the internal gate build's (ADR-007 item 5). Evidence: `docs/reviews/t0696-evidence/ext.jsonl` and `ext-table.md` (`ExtensionMemoryTests.testNetGetPeakInTheExtension`, `run-ext.sh`, `summarize.py`).

**Earlier, in the app (T-0691, T-0698; the XCTest host on the iPhone 17 Simulator, iOS 27), not in the extension**: before T-0675 the extension could not run a script, so the extension's limits were set in the app (`NetFetch.limits`) on the same code path, through a stubbed `URLProtocol`:


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 6a. net (T-0677; the widget-extension lane&#x27;s network), scrolls sideways" data-n="3" style="--tw:1077px" markdown="1">

| Limits, body | Body | n | Outcome | Peak MiB, median (min-max), T-0698 stub | T-0691 stub (before) |
|---|---|---|---|---|---|
| old (1 MiB body, reply uncapped), ASCII | 1 MiB | 6 | ok | 4.61 (3.86-5.52) | 4.46 (3.55-6.22) |
| old, control 0x01 | 1 MiB | 6 | ok | 15.61 (14.88-17.38) | 14.44 (13.84-16.81) |
| old, binary 0xFF (U+FFFD) | 1 MiB | 6 | ok | 12.91 (11.22-14.50) | 13.73 (12.47-15.03) |
| extension, empty body | 0 | 6 | ok | 0.38 (0.28-1.12) | 0.38 (0.20-0.91) |
| extension, ASCII | 256 KiB | 7 | ok | 1.34 (1.02-1.88) | 0.88 (0.59-1.52) |
| extension, control | 256 KiB | 6 | refused by the reply cap | 1.32 (0.66-1.52) | 0.47 (0.05-0.91) |
| extension, binary | 256 KiB | 6 | refused by the reply cap | 3.28 (0.86-4.19) | 1.36 (0.48-3.55) |
| extension, control, longest that passes | 85.25 KiB | 6 | ok | 1.97 (1.20-2.38) | 0.86 (0.34-1.72) |
| extension, binary, longest that passes | 170.5 KiB | 6 | ok | 2.26 (1.27-3.34) | 1.19 (1.11-3.44) |

</div>


So under the extension's limits (measured in the app) the largest of 37 cold samples is 4.19 MiB above the footprint at the call (a 256 KiB binary body the reply cap refuses; 3.34 MiB for one that passes), medians 0.4-3.3 MiB, against 11.2-17.4 MiB under the old limits for bad bodies. That is the largest of n samples, not a bound. T-0698 (review T-0697 M1) made the stub closer to a real cold call: the body is made inside `startLoading`, after the reset, and arrives in 16 KiB chunks (so `Data` grows by appends; the stub hands them over in one loop, so several can wait in the queue at once, which may err high), and `NetFetch.session` is made at the call. Before that (T-0691 column) the stub body was allocated before the reset and delivered in one chunk, and the session was made before the reset; the largest extension sample was 3.55 MiB. **Still left out:** bodies with a named charset (the `String(data:encoding:)` path: every stub row is plain `text/plain`, so all 55 samples took the UTF-8 path; a named charset gives an NSString-backed string that costs differently); the real HTTP/TLS/DNS stack (Network.framework, TLS, connection state), which a URLProtocol stub never loads; a fresh extension pays it on its first request. T-0696 took six samples per extension body over real transport in the extension (the table above), which supersedes these app-host deltas for the lane. The app keeps 1 MiB bodies; its reply cap refuses 1 MiB of control or binary bytes (warm in-process numbers for the app limits in the evidence, which undercount because freed memory is reused). Evidence: `pywidget/docs/reviews/t0691-evidence/` (T-0698: cold-t0698.jsonl, cold-t0698-table.md; T-0691: cold.jsonl, cold-table.md; run-cold.sh, summarize.py).

Tests: Python half `pywidget/tests/device/test_net.py` (the bridge stood in; importing `pywidget.net` loads nothing in the lane's never-list); Swift half `ios/Tests/NetFetchTests.swift` on a `URLProtocol` stub, no real network, plus one script through the real bridge and router. The fixture's Swift replay (rule 19, T-4750) is `NetFetchTests.testEveryNetGetCaseOfTheC2FixtureReplays`: every `net.get` case of `tests/device/fixtures/c2_calls.json` with a `swift: true` exchange (6 at T-4750: `net.get`, `.headers_sent`, `.not_found_is_an_answer`, `.extension_hang_cut_to_3s`, `.extension_answer`, `.offline`) has its `given.net` answered by the stub on `NetFetch.session`, and enters where the product does (T-5007, review T-4936 L1): a script's `_pwbridge.call` through the real bridge to the app's router or, for `given.net.extension`, the widget lane's (`LaneDeviceRouter`), both into `NetCall.handle`, which passes no limits, so `NetFetch.limits` falls back on the process's own choice; the test sets that choice (`NetFetch.actsAsExtension`, the seam over `inExtension`), never the limits. It must give the fixture's reply exactly, with the URL, method and headers it sent; a `TimeoutError`'s `native` must be null or `[NSURLErrorDomain, -1001]` (rule 19) and is then not compared; the hang must end within the 3 s cap. The count is read from the fixture and may not drop below 6. `ios/Tests/mutants-t4750.json` holds the mutants that test this on the runner (`tools/land_mutants.py`): the fixture losing one case's `swift` flag (the floor), the replay skipping a case (replayed against eligible; with six eligible cases the floor fails too, so this one mutant holds both checks), `NetFetch.run` ignoring `NetFetch.limits` (the extension's 3 s cut), `NetCall.handle` passing the app's limits, and `NetFetch.limits` ignoring the process's choice. From inside the extension process (T-0687 (a), 2026-11-17, iPhone 17e Simulator iOS 27.0, forced lane Debug build, HTTPS to the Mac's 127.0.0.1): `net.get` reached Swift in PyWidgetExtension with `NetFetch.inExtension` true and a 3 s cap; to a server that answers after 90 s, asking for 10 s, the script got `BridgeTimeout` after 1.51 s in each of 3 rounds (each a new process) and drew, and the run's row was `ok`, lane widget, 1538-1543 ms. So in the lane the 2 s budget, not the 3 s cap, ends a hung fetch. Evidence: `docs/reviews/t0696-evidence/hang.jsonl` (`ExtensionMemoryTests.testNetGetToAServerThatNeverAnswersInTheExtension`, run by `run-ext.sh` with `T0696_TEST`). Not yet: the same over cellular on a phone (T-0687 (c), device gate step 6).

## 7. location (When In Use)

Module `pywidget.device.location` (L1 naming). Always authorization is not in v1 (ADR-001).

```python
from pywidget.device import location

location.status() -> str          # "not_determined" | "restricted" | "denied" | "when_in_use" | "always"
                                  # instance authorizationStatus, iOS 14 [SDK]; class method deprecated [SDK]
location.accuracy() -> str        # "full" | "reduced"; accuracyAuthorization, iOS 14 [SDK]
location.request_permission() -> str
                                  # requestWhenInUseAuthorization, iOS 8 [SDK]. App only.
location.request_full_accuracy(purpose: str = "ScriptLocation") -> str
                                  # requestTemporaryFullAccuracyAuthorizationWithPurposeKey: [SDK]; "won't expire
                                  # while the user is still engaged with your app" [SDK]. App only.
location.sample(*, timeout: float = 10, max_age: float | None = 120,
                stale_after: timedelta = timedelta(minutes=30)) -> Reading[Location]
                                  # requestLocation, iOS 9 [SDK] (one-shot)
location.last_known() -> Reading[Location] | None
                                  # the bridge's own cache in the app's Application Support, not the App Group
                                  # (T-0540); source="app_cache"
location.updates(*, distance_filter: float = 10) -> Iterator[Reading[Location]]
                                  # app only; LiveOnlyInWidget elsewhere

@dataclass(frozen=True)
class Location:
    latitude: float; longitude: float
    horizontal_accuracy: float        # metres; larger under reduced accuracy
    altitude: float | None            # metres; [apple-page P8] CLLocation has altitude, verticalAccuracy,
    vertical_accuracy: float | None   #   horizontalAccuracy, speed, course, coordinate, timestamp (and ellipsoidalAltitude, floor)
    speed: float | None; course: float | None
```

- **The trap, under ADR-001's execution default.** `isAuthorizedForWidgetUpdates` lets the widget **extension** get a fix "if called upon to refresh within a few minutes of having been seen" [SDK, CLLocationManager.h line 253]. Under ADR-001 the extension does not run Python. The Python widget run happens in the app; when the app is in the background with When In Use, it gets no fix [M]. So in a background widget run, `sample()` returns `last_known()` with `source="app_cache"` and `unavailable_reason="when_in_use_background"`, never a fresh fix and never an error.
- **C2-Q1 (open, for Ines and the L3/ADR-002 owner).** A Swift-only step in the widget extension's timeline provider could take a one-shot fix when `authorizedForWidgetUpdates` is YES and write it to the App Group (T-0540: the bridge's own location cache is no longer there, so this would be a new, separate file; no Python in the extension, so L3's memory reasons hold). Python's next run would read it as `source="refresh"`. It costs `NSWidgetWantsLocation` in the extension and one more code path. The premade "distance to a saved place" widget (ADR-001 C11) is the first thing that needs it. Without it, that widget is honest but often old.
  *Placement ruled, 2026-11-20 (Ines, chair line in ADR-007 s14, T-0053):* the App Group premise above no longer holds (lane Python runs in the extensions). The fix lives only in the second extension's own container, `Library/Application Support/pywidget/device/location-refresh.json`, read only by that extension's Swift; the app keeps `app_cache`. C2-Q1 stays open until that extension is built and measured.
- `CLBackgroundActivitySession` (iOS 17) keeps a When-In-Use app "in use" in the background with the blue indicator, and a new session "may only become active while the app is foregrounded" [SDK]. That is a live-tracking session (a walk), not a widget refresh. Not in v1.
- **Prompt wait (T-0541, T-0548).** In the app, `sample` and `updates_start` of location, `today`, `history`, `by_day` and `updates_start` of pedometer, and `clipboard.get_text` and `get_texts` can show a system prompt on first use, so Python waits `PERMISSION_WAIT_S` (120 s) for them; for `sample`, `max(120, timeout + 2)`. Elsewhere they keep the 10 s (`timeout + 2` for `sample`), because Swift never prompts there. Contract: bridge-contract s4 v5.3 item 1.
- `max_age`: if the system's cached fix is younger than this, return it without waking GPS.
- Errors: `kCLErrorDenied` [SDK] → `PermissionDenied`; `kCLErrorPromptDeclined` ("Authorization request not presented to user" [SDK]) → `PermissionNotDetermined`; `kCLErrorLocationUnknown` ("CL will keep trying" [SDK]) → keep waiting until `timeout`, then `Reading(None, reason="no_fix")`; `kCLErrorNetwork` [SDK] → `Reading(None, reason="network")`. Not determined outside the app → `PermissionNotDetermined`.
- Default `stale_after` 30 minutes (L1 rule c).

## 8. motion history (pedometer)

Module `pywidget.device.pedometer`. Wraps `CMPedometer` [SDK].

```python
from pywidget.device import pedometer

pedometer.available() -> dict[str, bool]
    # {"steps", "distance", "floors", "pace", "cadence"}: isStepCountingAvailable, isDistanceAvailable,
    # isFloorCountingAvailable, isPaceAvailable (iOS 9), isCadenceAvailable (iOS 9) [SDK]
pedometer.status() -> str          # "not_determined" | "restricted" | "denied" | "authorized"; iOS 11 [SDK]
pedometer.request_permission() -> str
    # CoreMotion has no request call; the bridge makes a one-minute query, which shows the prompt [M]. App only.
pedometer.history(start: datetime, end: datetime | None = None) -> Reading[PedometerData]
    # queryPedometerDataFromDate:toDate:withHandler: "Data is available for up to 7 days" [SDK]
pedometer.today() -> Reading[PedometerData]                 # local midnight to now
pedometer.by_day(days: int = 7) -> list[Reading[PedometerData]]   # one query per calendar day
pedometer.updates() -> Iterator[Reading[PedometerData]]     # startPedometerUpdatesFromDate [SDK], from local midnight: the day so far; app only

@dataclass(frozen=True)
class PedometerData:
    start: datetime; end: datetime                # startDate, endDate [SDK]
    steps: int                                    # numberOfSteps (non-null) [SDK]
    distance_m: float | None                      # distance (nullable) [SDK]
    floors_up: int | None; floors_down: int | None  # floorsAscended, floorsDescended (nullable) [SDK]
    average_active_pace: float | None             # seconds per metre, iOS 10 (nullable) [SDK]
    current_pace: float | None                    # seconds per metre [apple-page P9]; iOS 9; live updates only [apple-page P13: nil "when you are performing a query for historical pedometer data"]
    current_cadence: float | None                 # steps per second [apple-page P9], iOS 9; live updates only [apple-page P14: nil "when you are performing a query for historical pedometer data"]
```

- **Seven days.** `start` older than seven days raises `ValueError("pedometer history covers the last 7 days")` before calling Apple. `by_day(days>7)` raises the same. We do not clamp quietly.
- **Nullable fields stay None.** A device without a barometer has no floors; we never fill in 0. `available()` lets the widget say "floors not counted on this iPhone".
- `sampled_at` = the query's `end`; `source="history"` (or `"live"` from `updates()`); default `stale_after` 60 minutes (L1). The system history can lag the present by minutes [M].
- **Simulator.** Step counting is unavailable in the Simulator [M]; tests use the host stubs, and the real reads need a device (L1 device checks line).
- Errors, from the CMError enum order in CMError.h (CMErrorNULL = 100, then +1 each) [SDK]: `CMErrorMotionActivityNotAvailable` (104) and `CMErrorNotAvailable` (109) → `Unsupported`; `CMErrorMotionActivityNotAuthorized` (105) and `CMErrorNotAuthorized` (111) → `PermissionDenied`; `CMErrorMotionActivityNotEntitled` (106) and `CMErrorNotEntitled` (110) → `PyWidgetError` (our bug; **corrected 2026-11-03**: a missing `NSMotionUsageDescription` does not return this code, the app "will crash when it attempts to access motion data" [apple-page P7], so the string must ship before any pedometer call); `CMErrorInvalidParameter` (107) → `ValueError`. Which code a pedometer query returns on denial is a device check [M].

## 9. keychain (the user's own secrets)

Module `pywidget.keychain`. Wraps `SecItemAdd`, `SecItemCopyMatching`, `SecItemUpdate`, `SecItemDelete` with `kSecClassGenericPassword` [SDK].

```python
from pywidget import keychain

keychain.set(name: str, value: str | bytes, *, shared: bool = False) -> None    # add, or update if it exists
keychain.get(name: str, *, shared: bool = False) -> str                         # KeyError if missing
keychain.get_bytes(name: str, *, shared: bool = False) -> bytes
keychain.exists(name: str, *, shared: bool = False) -> bool
keychain.delete(name: str, *, shared: bool = False) -> bool                     # False if it was not there
keychain.names(*, shared: bool = False) -> list[str]                            # names only, never values
```

- **Item shape.** `kSecAttrService` = `"pywidget.secrets"`, `kSecAttrAccount` = `"<project-id>/<name>"` by default, or `"shared/<name>"` when `shared=True` [SDK attribute names]. Per-project scope by default, so one project's script cannot read another project's token unless the user saved it as shared. L12 may tighten this (section 1.5).
- **Accessibility.** `kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`: "recommended for items that need to be accessible by background applications ... will never migrate to a new device" [SDK SecItem.h]. Widget runs work on a locked phone after first unlock. Not synchronizable in v1: a token never leaves the device through us or iCloud.
- **Access group.** The app's default group [SDK: "new items are created in the application's default access group"]. Under ADR-001 the extension does not need secrets. If C2-Q1 or a later ADR moves any fetch into an extension, both targets need a shared `keychain-access-groups` entry (an entitlement in the spike's project).
- **Never printed.** `repr()` of a secret in the console shows `'••••(12 chars)'`; the run log stores no values. The IDE's variable inspector masks values from `keychain.get`.
- Size cap: 16 KB per value (our limit; keeps a script from using the Keychain as storage).
- **Scope without a script id (T-0528, bridge contract s4 v5.3).** The script id is the bridge's record of the run. An editor buffer has none, so there only `shared=True` works; the per-script calls raise `PyWidgetError`. A script whose id is `shared` is refused the per-script scope too, because `shared/<name>` would be the shared scope. Values travel as base64 on the wire.
- Errors (SecBase.h values [SDK]): `errSecItemNotFound` (−25300) → `KeyError`; `errSecDuplicateItem` (−25299) → handled inside `set` as an update; `errSecInteractionNotAllowed` (−25308; returned "if the item's data is not available until a device unlock occurs" [SDK]) → `DeviceLocked`; `errSecMissingEntitlement` (−34018) → `PyWidgetError` (our bug); `errSecParam` (−50) → `ValueError`.

## 10. Host-Python stubs (`pywidget/ios/python-stubs/`)

- A pure-Python package with the same module names, signatures and docstrings as above, for two uses: jedi completion and docs in the IDE, and tests on a Mac with no device.
- Behaviour is an in-memory fake controlled by `pywidget._host` (`set_mode`, `set_permission`, `set_locked`, `feed_location`, `feed_steps`, `fake_now`). The defaults are a foreground app with every permission not determined, so a test must state the permission it relies on.
- The stubs encode the context rules from section 2 (clipboard refuses outside the app, a background widget run gets `app_cache` locations, no prompts in widget runs, the seven-day window, the 64-pending cap, keychain BFU). A test that passes against the stubs and fails on a device is a bug in this spec. Fix the spec and the stub together.
- Host interpreter: written for Python 3.9 (the Mac's `/usr/bin/python3`) and later, so it also runs on the app's 3.13.
- Tests: `python3 -m unittest discover -s pywidget/ios/python-stubs/tests`: 33 tests, green on the Mac's Python 3.9.6 (2026-10-25). One test parses this file's code blocks (46 signatures) and fails if a stub lacks one, so spec and stubs cannot drift apart. Four mutations (drop `keychain.names`, give background runs a live fix, let widget runs prompt, drop the seven-day check) each turned the suite red.

## 11. Open


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 11. Open, scrolls sideways" style="--tw:1044px" markdown="1">

| # | Question | Who | Blocks |
|---|---|---|---|
| C2-Q1 | Swift-only location fix in the widget extension, handed to the next Python run (section 7) | Ines (chair), L3/ADR-002 owner | Fresh location in background widgets; premade "distance to a saved place" |
| C2-Q2 | Browser read of the [M] facts below, on developer.apple.com | A person (G2a) | Code that relies on them |
| C2-Q3 | Device run: pedometer and location from a background widget run, locked and unlocked; denial error codes; paste prompt and nil-on-deny | Spike owner, with a device | Section 2 cells marked [M] |
| C2-Q4 | Privacy manifest: file-timestamp reason for CPython's `stat()`; one manifest per bundle that calls it (CPython and each native extension framework, A2, 2026-10-26) | Whoever writes PrivacyInfo.xcprivacy (with L13's OpenSSL entry) | Upload (once membership is active) |
| C2-Q5 | L12 per-script grants: does keychain scope go further than per project? | Odalys (L12) | Section 9 item shape |

</div>


[M] facts to read in a browser (C2-Q2): paste-prompt behaviour and nil-on-deny; `detect` without a prompt; background pasteboard access; default file protection class; iCloud placeholders; required-reason file-timestamp API; 60-second repeat minimum; 64 pending notifications; Critical alerts approval; location triggers' authorization; Guideline 4.5.4; NWPathMonitor; CPython TLS vs Apple trust store; ATS scope (URLSession only); Local Network prompt and key; BGAppRefreshTask time; no background fix under When In Use; CLLocation field names on 27.1; `NSMotionUsageDescription`; pedometer prompt on first query; current pace and cadence in live updates only; pedometer history lag; Simulator has no step counting; pedometer denial code.

2026-10-26 (T-0142): of this list, only the required-reason placement rule was read (A2, section 4); the category and reason code stay [M]. The `NSWidgetWantsLocation` placement was read too (A4, section 1.4). No other item has moved.

2026-10-26 7:52 PM ET (Wrenna, T-0046): **Guideline 4.5.4 read** [primary], from the Investors' #59 PDF of the App Review Guidelines (research/inbound/App Review Guidelines - Apple Developer.pdf, sha256 a33b8f22..., p. 38; no fetch). Apple: "Push Notifications must not be required for the app to function, and should not be used to send sensitive personal or confidential information. Push Notifications should not be used for promotions or direct marketing purposes unless customers have explicitly opted in to receive them via consent language displayed in your app’s UI, and you provide a method in your app for a user to opt out from receiving such messages." Tag change for section 5's review note: [M, Guideline 4.5.4] -> [primary, 4.5.4 p. 38], with one correction for the owner: the guideline's words name Push Notifications, and v1 sends none (local only). So it does not bar marketing by local notification outright; it bars push marketing without opt-in consent and an in-app opt-out. Our "no marketing by us" rule is our own policy, stricter than 4.5.4, and worth keeping. Main text left to Idris.

2026-10-26 7:52 PM ET (Wrenna, T-0046): the other 23 items are not read yet. The company's Apple day cap (12 pages, terms_guard.APPLE_DAY_CAP) had 1 page left at 7:48 PM and T-0034 took it (CLGeocoder, L16). Page plan for 2026-10-27, one page per group, .md copies: UIPasteboard (paste prompt, nil-on-deny, `detect`, background access); UNTimeIntervalNotificationTrigger (60 s repeat); UNLocationNotificationTrigger (authorization); the critical-alerts entitlement page; NSAppTransportSecurity (ATS scope); NSLocalNetworkUsageDescription; NSMotionUsageDescription; CLLocation (field names); CMPedometerData (pace and cadence). Second wave if the day allows: NWPathMonitor, BGAppRefreshTask, file protection default. These stay [M] whatever the pages say, because a device run or a non-Apple source settles them: pedometer history lag, Simulator step counting, pedometer denial code, no background fix under When In Use (C2-Q3), CPython TLS vs Apple's trust store (CPython's own docs, not an Apple fact). The required-reason category and code wait on T-0035's refresh of the reasons page. The 64-pending figure is not on any page I can name yet; it stays [M] until one is found.

2026-11-03 1:21-1:23 AM ET (Wrenna, T-0046 slice 2): the C2 s11 page plan, all 12 pages, fetched signed out with `tools/fetch_cite.py --apple` under the #64 ruling (the day cap is now used: 12/12). Saved copies in research/inbound/apple/developer.apple.com/:
- P1 UIPasteboard: documentation_uikit_uipasteboard.md-fd7eea9e.html
- P2 UNTimeIntervalNotificationTrigger init(timeInterval:repeats:): documentation_usernotifications_untimeintervalnotificationtrigger_init_timeinterval_repeat-091d670f.html
- P3 UNLocationNotificationTrigger: documentation_usernotifications_unlocationnotificationtrigger.md-74832410.html
- P4 Critical Alerts entitlement: documentation_bundleresources_entitlements_com.apple.developer.usernotifications.critical--df2ede46.html
- P5 NSAppTransportSecurity: documentation_bundleresources_information-property-list_nsapptransportsecurity.md-d70c7d7e.html
- P6 NSLocalNetworkUsageDescription: documentation_bundleresources_information-property-list_nslocalnetworkusagedescription.md-2f73fce7.html
- P7 NSMotionUsageDescription: documentation_bundleresources_information-property-list_nsmotionusagedescription.md-9047b631.html
- P8 CLLocation: documentation_corelocation_cllocation.md-c8e398a6.html
- P9 CMPedometerData: documentation_coremotion_cmpedometerdata.md-12ff9aeb.html
- P10 BGAppRefreshTask: documentation_backgroundtasks_bgapprefreshtask.md-3e39cb49.html
- P11 Encrypting your app's files: documentation_uikit_encrypting-your-app-s-files.md-e4352cf0.html
- P12 NWPathMonitor: documentation_network_nwpathmonitor.md-88dc4bd1.html

Where each listed item stands now (tags changed in place above):
- **Read:** `detect` and `has_text` without a prompt (P1); default file protection class (P11); 60-second repeat minimum (P2); Critical alerts by request form (P4); NWPathMonitor one-shot read (P12); Local Network prompt and key (P6); BGAppRefreshTask "a short task", no figure (P10); CLLocation field names (P8); `NSMotionUsageDescription` (P7); file-timestamp reason codes C617.1 and 3B52.1 (T-0035's saved reasons page, section 4); Guideline 4.5.4 (2026-10-26, above).
- **Corrected:** location triggers need only When In Use (P3, section 5); a missing `NSMotionUsageDescription` crashes the app rather than returning a NotEntitled code (P7, section 8); 85F4.1 is a disk-space reason, not a file-timestamp one (section 4).
- **Partly read, rest [M]:** paste prompt (P1 says the system "notifies the user" without user intent, since iOS 14; the iOS 16 prompt's form is a device check); ATS scope (P5 names the URL Loading System; that BSD sockets fall outside it is not on the page, device check); required-reason category key name and `stat()` on Apple's API list (not in the saved pages); pace and cadence (P9 gives units; "live updates only" is not on the class page).
- **Still [M], next slice T-1235:** background pasteboard access (not on P1); iCloud placeholders; 64 pending notifications (no page named yet); pace and cadence "live only" (currentPace and currentCadence member pages); required-reason category key and API list (NSPrivacyAccessedAPITypes page).
- **Stay [M], not an Apple-page fact:** nil-on-deny, pedometer prompt on first query, pedometer history lag, Simulator step counting, pedometer denial code, no background fix under When In Use (all device checks, C2-Q3); CPython TLS vs Apple's trust store (CPython's docs).

2026-12-04 3:13-3:14 AM ET (Idris, T-0046 slice 3, inside T-4188's feature session): four pages fetched signed out with `tools/fetch_cite.py --apple` under the #64 ruling, 5 s apart through terms_guard; saved copies in research/inbound/apple/developer.apple.com/:
- P13 CMPedometerData.currentPace: documentation_coremotion_cmpedometerdata_currentpace.md-d788518d.html
- P14 CMPedometerData.currentCadence: documentation_coremotion_cmpedometerdata_currentcadence.md-e5dbd32e.html
- P15 FileManager.startDownloadingUbiquitousItem(at:): documentation_foundation_filemanager_startdownloadingubiquitousitem_at_.md-eec784ac.html
- P16 UILocalNotification: documentation_uikit_uilocalnotification.md-89219515.html

Where the slice-2 "Still [M]" items stand now (tags changed in place above):
- **Read:** pace and cadence live only (P13, P14: both nil for a historical query, and nil on devices that do not gather them); iCloud not-yet-downloaded files (P15, section 4); the required-reason category key `NSPrivacyAccessedAPICategoryFileTimestamp` and `stat()` on its API list (T-2113's saved NSPrivacyAccessedAPIType page, no new fetch; section 4).
- **Read, with a correction:** the 64 pending cap (P16): iOS keeps the soonest-firing 64 and discards the rest, and a repeating notification counts once (section 5). The page is the old UILocalNotification class's; that UserNotifications keeps the same figure is a device check. The bridge's count (requests in `getPendingNotificationRequests`, one per repeating request) already matches "counts once".
- **Still [M]:** background pasteboard access (no Apple page names it; P1 does not). With paste prompt and ATS scope (partly read in slice 2), the device checks under C2-Q3, and CPython TLS (CPython's docs), these are what is left of C2-Q2; none of them is a page a fetch can settle today.

## Chair (Ines), 2026-10-25 9:16 PM ET: C2 and L12 names, and C2-Q5

Settles CORRECTIONS U1-17 for v1.
- **C2 governs v1 names**, because its stubs and 33 tests pin them: `pywidget.device.location`, `pywidget.device.pedometer`, `pywidget.keychain`; Keychain service `pywidget.secrets`, account `<project-id>/<name>` or `shared/<name>`. L12's `pywidget.location`, `pywidget.motion` and `pywidget.secret.<id>.<NAME>` are not v1 names.
- **C2-Q5 answered for v1: no.** Keychain scope stays per project, with shared on request. v1 runs only the user's own scripts (ADR-006 S0: marketplace compiled out; M1 struck), so a per-script wall guards against an author v1 does not have.
- **No `auth=` in v1.** `http.get` keeps its C2 signature; a script passes `headers={"Authorization": ...}` from `keychain.get`. L12's per-script grants and host-bound handles are the design for marketplace Python (M2, 1.1 or later) and come back with it, through a new ADR line and a C2 stub change together.
{% endraw %}

</div>
