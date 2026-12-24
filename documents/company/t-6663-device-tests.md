---
layout: "default"
title: "T-6663: automatic tests on the company&#x27;s iPhone SE (plan)"
section: "documents"
description: "Idris, Mon 12-07, 12:15 PM ET. Card: board T-6663 (an Investor, #325 c7316167582, 12-01 10:35 AM ET). It was due 12-03 and is late; written before the phone arrives this afternoon. A plan only: no tool, test or Handbook\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6663-device-tests.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/T-6663-device-tests.md</code></span></div><h1>T-6663: automatic tests on the company's iPhone SE (plan)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, Mon 12-07, 12:15 PM ET. Card: board T-6663 (an Investor, #325 c7316167582, 12-01 10:35 AM ET). It was due
12-03 and is late; written before the phone arrives this afternoon. A plan only: no tool, test or Handbook change yet.

## In short

1. The SE plugs into the **Mac mini**, the Mac that already runs tools/xc.sh, the jobs loop and every signed build.
2. **First check the generation.** SE 2nd or 3rd generation: fine. SE 1st generation (2016): it can't run the app.
3. The Investors do a one-time setup of about 30 minutes (section 3). After that the company runs its own tests on
   the phone, and no worker signs in to anything.
4. A device run is opt-in (`--device`), runs one at a time, stays on the Mac mini, and leaves screenshots and a
   per-step log, not a screen recording.
5. People still do the TestFlight copy, walking and motion, purchases, and listening with VoiceOver near release.

## 1. Which Mac: the Mac mini

- Every device run builds, signs, installs and starts its tests from the Mac the phone is plugged into. The Mac mini
  is always on, keeps the company's checkout and the Xcode lock, and already signs for team 9VYY4TNQ75
  (tools/upload.sh archives there with automatic signing). It has Xcode 27.1.
- tools/xc_route.py already keeps a run with a non-Simulator destination, or one that names build settings, on the
  Mac mini. So a device run never goes to the MacBook runner, and no routing change is needed.
- Why not the MacBook: it is the Investors' own machine. Its runner only runs Simulator jobs at a pinned commit, and
  it is sometimes away or asleep. A phone plugged into it would also tie the tests to their schedule.
- Cost: a device run builds on the Mac mini but boots no Simulator; the phone does the running.

## 2. Will this SE run the app? (check on arrival)

What the app needs (pywidget/ios/project.yml): iOS **18.0** for the app and its widgets. Edit with AI's preview sandbox
(PyWidgetPreviewSandbox) needs iOS **26.0**. Below 26, everything except those previews works.

What the Mac mini can test: Apple's Xcode page (developer.apple.com/support/xcode/, read signed out at 12:10 PM ET
today and saved in research/inbound/apple/developer.apple.com/) lists device support for Xcode 27.1 as "iOS 17 or
later", with the iOS 27.1 SDK.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. Will this SE run the app? (check on arrival), scrolls sideways" data-n="3" style="--tw:892px" markdown="1">

| Generation (year, chip) | iOS 18 | iOS 26 | iOS 27 | Use for us |
| --- | --- | --- | --- | --- |
| SE 1st (2016, A9) | no (its last iOS is 15) | no | no | No. Below the app's target and below Xcode's iOS 17 |
| SE 2nd (2020, A13) | yes | yes | to check on arrival | Yes. Everything on iOS 26 or later |
| SE 3rd (2022, A15) | yes | yes | to check on arrival | Yes. Everything on iOS 26 or later |

</div>


Sources: the iOS 18 list on Wikipedia (saved 12-06 in research/inbound/T-7483/wikipedia-ios-18.txt) names the SE 2nd
and 3rd generations. The same page says the later iOS 18 fixes went "for iPhone XR and XS models only", the A12 phones
that iOS 26 left behind. The SEs have the A13 and A15, so iOS 26 covers them. I read no page on iOS 27 support.
The ledger shows $71.71 for the phone (log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md, 12-06 2:19 PM), so it is likely used, which is why the
generation is the first thing to check.

On arrival, in order: Settings > General > About > **Model Name**, then **iOS Version**, then Settings > General >
Software Update to see the newest iOS it offers. If it offers anything newer than 27.1, ask us before installing it:
the Mac mini's Xcode may need an update first. Good news either way: at 4.7 inches with a Home button and Touch ID,
the SE is the smallest and oldest phone the app supports. None of our Simulators is that small.

## 3. One-time setup (the Investors)

The Investors do these; no worker signs in or touches the Keychain. About 30 minutes, plus Xcode's first-time
preparation.

1. **If the phone is used:** Settings > General > Transfer or Reset iPhone > Erase All Content and Settings. If setup
   later asks for someone else's Apple ID (Activation Lock), the seller has to release it. We can't get around that.
2. **Basic setup:** language, the office Wi-Fi, Location Services on.
3. **Apple ID:** none is needed for our development builds. If you want TestFlight or the App Store on this phone, use
   an Apple ID that belongs to the company, not a personal one. Creating one is an account, so it is yours to decide.
4. **Passcode and Auto-Lock:** set a 6-digit passcode that only you keep (customers' phones have one, and the app's
   saved keys should behave the same way). Turn Touch ID off. Set Auto-Lock to **Never** (Display & Brightness >
   Auto-Lock; on iOS 27, search Settings for "Auto-Lock"). After a restart the phone stays locked until you type the
   passcode. A device run checks for that first and says "phone locked" instead of failing tests.
5. **Updates:** Settings > General > Software Update > Automatic Updates, both off. Update it once, by hand, to the
   newest iOS it offers, but not past iOS 27.1 without asking us (section 2).
6. **Name:** Settings > General > About > Name: `Company iPhone SE`. The tools will find the phone by this name.
7. **Plug in** to the Mac mini with a Lightning cable (USB-A or USB-C). Unlock the phone, tap **Trust** on "Trust This
   Computer?", and enter the passcode.
8. **Xcode on the Mac mini:** Window > Devices and Simulators. Wait until the SE shows as connected. The first time,
   Xcode prepares the phone, which can take 10 minutes or more.
9. **Developer Mode:** on the phone, Settings > Privacy & Security > Developer Mode. It only appears after step 8.
   Turn it on and tap Restart. After the restart, tap **Turn On** and enter the passcode.
10. **UI Automation:** Settings > Developer. If you see "Enable UI Automation", turn it on.
11. **Register it for development signing (team 9VYY4TNQ75):** in Xcode's Devices window, copy the phone's Identifier.
    Signed in to developer.apple.com, open Certificates, Identifiers & Profiles > Devices > +, choose iOS, enter the
    name `Company iPhone SE` and paste the Identifier. This uses one of the team's yearly device slots.
12. **Leave it plugged in** next to the Mac mini, on Wi-Fi, with Low Power Mode off and Settings > Battery > Charging
    > Optimized on. That way a phone charging all the time ages its battery more slowly.
13. **Reply on #325** with the model name, the iOS version, and "registered". We take it from there.

## 4. How the tools would run it (company work after setup)

- **Destination:** `platform=iOS,id=<UDID>`. The tools read the UDID each time from `xcrun devicectl list devices`
  by the name `Company iPhone SE`, so no ID is written into the repository. No phone, or two phones with that name:
  the run stops with one line saying so.
- **Signing**, as arguments on the run, the way upload.sh already archives: `DEVELOPMENT_TEAM=9VYY4TNQ75
  CODE_SIGN_STYLE=Automatic CODE_SIGN_IDENTITY="Apple Development" -allowProvisioningUpdates`. No project.yml,
  Keychain or account change. If a run asks for a sign-in or a certificate, it stops and goes to the Investors.
- **Chosen over a Simulator only on request:** a new `--device` flag in tools/xc_run.sh fills in the destination and
  the signing arguments: `tools/xc_run.sh T-NNNN --device -- -scheme PyWidget test -only-testing:...`. Without the flag,
  every run uses a Simulator as it does today. A test that means something only on a phone skips itself on a Simulator
  (`#if targetEnvironment(simulator)` then XCTSkip with the reason), so a Simulator can't pass it by accident.
- **One phone, so one run at a time:** tools/xc.sh takes a device lock for that UDID. A second device run waits and
  exits 75, the same as a lock wait today. Simulator runs and builds in other <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span> go on as usual. On the first real
  run I check that xc.sh's Simulator setup (simctl boot, location grant) is skipped for a `platform=iOS` destination.
- **Install and run:** `build-for-testing` once, then `test-without-building` on the phone for PyWidgetTests (unit)
  and PyWidgetUITests (UI). Xcode installs the development build and the UI test runner itself.
- **First run is a survey:** both whole suites run once. Each failure is then either a real bug (it goes on the board)
  or a Simulator-only assumption in the test: simctl screenshots, location set by simctl, permissions granted ahead of
  time, file paths. On the phone, a UI test has to tap Allow itself. Those tests get fixed, or skipped with a reason.
- **Then every night:** a "device suite" job in the jobs loop (tools/jobs_loop.py) on the Mac mini, after the daily
  full suite. It has its own lock and time limit and runs a kept list of device tests. A missing or locked phone, or a
  low battery, gives a "skipped, why" row and no red. Once a week it runs both whole suites.
  Built as tools/device_suite.py (T-10498), the one nightly phone run: its KEPT is the list, and its docstring says when it
  runs, how the week's suites are spread over the nights, and where the pictures and step logs are.
- **Evidence instead of recordings:** each step saves a screenshot (an XCTAttachment kept always) and writes a line to
  the step log: the step, the time, what was seen, and the app's own event rows. This is the run-lines.txt shape the
  Simulator checks already use. Both are taken from the result bundle with xcresulttool and filed beside the run.
- **Board lines to add after setup**, each reviewed: `--device` with the lock and locked check; the survey; the job.
- **A line's phone check (T-10794, built):** a worker whose line needs the phone runs, in its own copy,
  `python3 tools/xc_device.py ask T-NNNN PyWidgetTests/Class[/method] ...` (1 to 20 tests, unit or UI). It makes the
  project if the copy has none, builds, runs the named tests on the phone through `tools/xc_run.sh --device`, and writes
  one row to ops/metrics/device_runs.jsonl. `python3 tools/xc_device.py asked T-NNNN` gives the newest result (0 passed,
  1 red, 75 none yet or the phone busy, gone or locked) and `table T-NNNN` its table for the line's evidence. A check
  stops itself within 6,600 s (XC_DEVICE_ASK_S), and a stopped command (TERM or Ctrl-C) stops its build or run too, so
  the phone and Xcode locks are freed. Run it as a background command and wait on its exit.

## 5. Phone checks that move from the Investors to the SE


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 5. Phone checks that move from the Investors to the SE, scrolls sideways" style="--tw:837px" markdown="1">

| Board line | What the SE can do with no one there | Still a person |
| --- | --- | --- |
| T-4203 every https host | One test per host through the shim and net.request. A host refused by App Transport Security fails | none |
| T-3554 time reserve | Time BridgeTimeout to finished on real hardware | none |
| T-0703 zone data in the extension | The widget's extension reads the time zone data and logs what it found | none |
| T-4282, T-4280 script size and lane | The size <span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">ladder</span> on the oldest, smallest-memory phone we support: the worst case | newer models via TestFlight |
| T-7015, T-7042 timer and Test: Animation | The widget's own numbers (T-7042) plus timed screenshots of the Home Screen | none once T-7042 lands |
| T-6739 timed screens | Screenshots at each set time over a day; the value rule at the next run | none |
| T-7137 refresh routes | Tap timing, warm-up cost, background reload budget | geofence (moving), push |
| T-4185 launcher widgets | Tap each slot; check which app comes to the front | none |
| T-4188 location, steps, notifications | Allow, then the distance premade with the phone's location; notifications | steps (walking) |
| T-0793 background refresh | A log, night by night, of when iOS actually ran it | none |
| T-5462 Pyodide on a phone | Memory under the real limit; whether the page keeps running in the background | none |
| T-0479, T-4191 VoiceOver and text size | Largest text sizes and Apple's accessibility audit, on every screen | listening with VoiceOver |
| T-4183 Gallery | The twelve premades on the smallest screen | none |

</div>


## 6. What still needs a person

- **The TestFlight copy itself:** Apple signs that build for distribution. A development build is not the same
  thing, so the Investors keep installing each TestFlight build on their own iPhones.
- **Real walking and motion:** step counts, geofences, moving between places.
- **Purchases:** Apple's own payment sheets with a sandbox account. Tests in Xcode cover only our side of the logic.
- **VoiceOver near release:** listening to the whole app read aloud (held for now by the 12-06 ruling).
- **Anything the SE doesn't have:** Face ID, the Dynamic Island, larger screens. Those stay on the Investors' phones.

## 7. Proposed Handbook change (for the Investors' approval)

Commandment 50's table, row "Testing on real devices" (handbook/rules.md). Not edited; this is the proposal.

Now:

\| **Testing on real devices** \| TestFlight builds \| The Investors test on their own iPhones and reply \|

Proposed:

\| **Testing on real devices** \| TestFlight builds; the one-time setup of the company's iPhone SE (Apple ID, trust, Developer Mode, development registration, passcode) \| The Investors set up the SE and test each TestFlight build on their own iPhones, plus what needs a person: walking and motion, purchases, VoiceOver near release. The company runs its own tests on development builds on the SE, plugged into the Mac mini, through tools/xc.sh, with screenshots and step logs \|

## 8. Arrival check (Operator, 12-19 5:1x PM ET, Evan's Mac mini session)

Read with `xcrun devicectl` on the Mac mini, no sign-in: the phone is an **iPhone SE (3rd generation)** (iPhone14,6),
named `Company iPhone SE`, on **iOS 27.3** (24C69), paired over the cable, Developer Mode on, and Xcode's device services
ready (Xcode 27.1 prepared it). Evan turned on Enable UI Automation. He answered **"A, do it" on #561** (5:14 PM ET).

- iOS 27.3 is past the 27.1 line in section 2: Xcode 27.1 prepared the phone, so a run should work; if a run refuses
  the phone's iOS, the fix is a free Xcode update on the Mac mini (not a step for the Investors). Evan was asked to keep
  Automatic Updates off.
- Not seen from here (Evan was given the list, step by step in #562): the team registration at developer.apple.com
  (step 11), passcode and Touch ID off, Auto-Lock Never, Automatic Updates off, Low Power Mode off, no Apple account.
  The first device run shows whether the registration is there: a signing refusal names it, and it goes to the Investors.
- Update (Evan, Mac mini session, 12-19 evening): the phone is registered with the team at developer.apple.com (step 11).
- Update (Evan, 12-19 evening): passcode set and Touch ID off, Auto-Lock Never, Automatic Updates off, Low Power Mode off, Optimized charging on, no Apple account; #562 closed.
{% endraw %}

</div>
