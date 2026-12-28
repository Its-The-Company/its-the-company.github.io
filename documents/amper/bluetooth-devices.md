---
layout: "default"
title: "Which Bluetooth devices Python can read (T-14366)"
section: "documents"
description: "No iPhone has run anything for this page. It rests on Apple&#x27;s pages, the headers in Apple&#x27;s iOS 27.1 SDK, our own code and three developer sources. &quot;Not documented&quot; means I looked in those and found nothing either way\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/bluetooth-devices.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 68 · Mon Dec 28</span><span><code>pywidget/docs/research/bluetooth-devices.md</code></span></div><h1>Which Bluetooth devices Python can read (T-14366)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, 2026-12-28. The ask is Jeremy's (an Investor, #503, 10:48 AM and 11:01 AM ET that day): a person picks a
Bluetooth device, Amper reads and saves what it says, and Python or a layer shows it. The battery level is one
ready-made example. Health devices stay out. These are the facts; Maren draws from them, and nothing is built before
the Investors have seen the drawings.

**No iPhone has run anything for this page.** It rests on Apple's pages, the headers in Apple's iOS 27.1 SDK, our own
code and three developer sources. "Not documented" means I looked in those and found nothing either way. The last
section is the test that settles what is left.

How sure: **Settled** is Apple's own words or headers. **Reading** is my conclusion from them. **Not documented** waits
for the phone.

## The answers


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The answers, scrolls sideways" data-n="1" style="--tw:921px" markdown="1">

| # | Question | Answer | How sure |
|---|---|---|---|
| 1 | Which devices show values? | Game controllers, through Apple's own controller framework. Other devices only if they offer the value over Bluetooth's open service system and iOS lets an app see it. Apple doesn't say which keyboards, mice, headphones or speakers pass. | Controllers settled; the rest not documented |
| 2 | AirPods' battery? | No. Apple's SDK has no public way to read it. They can't be chosen in the first version. | Settled for the SDK |
| 3 | Game controllers? | Yes: level and charging state, if the controller reports them. No Bluetooth permission is mentioned anywhere I read. | Settled; the permission is not documented |
| 4 | When can it be read? | Plan on "while Amper is open". A widget shows the last saved value, which can be hours or days old. | Reading |
| 5 | Apple's picker or our own list? | Our own list. Apple's picker shows only devices named in the app when we build it. | Settled |
| 6 | How would Python read it? | `bluetooth.read("controller")` gives the saved values and the time they were read. | Our design |
| 7 | How big, and when? | Five steps. After version 1.0, controllers first. | Recommendation |
| 8 | What must the phone settle? | Six short checks, about 20 minutes of a person's time (my estimate). | Written, not run |

</div>


## 1. Which devices show a value

For the kinds of device asked about, an app has two public routes to the battery.

- **The controller framework** (GameController). It covers game controllers only. The keyboard and mouse classes beside
  it have a name and a kind, and no battery (`GCKeyboard.h`, `GCMouse.h`, `GCDevice.h`). Settled.
- **Core Bluetooth.** An app connects to a device and reads the services it offers. "Battery" is one standard service
  (its number is 180F). It works only if the device offers that service and iOS lets the app see it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. Which devices show a value, scrolls sideways" style="--tw:669px" markdown="1">

| Device | Route | What we know |
|---|---|---|
| Game controllers | Controller framework | Level and state, when the controller supports it. Settled. |
| Keyboards and mice | Core Bluetooth | An app may ask iOS for devices already connected to the phone that offer a named service (`CBCentralManager.h`). Which keyboards and mice iOS returns is **not documented**. One open-source iPhone app looks up a connected Logitech mouse this way, including by the battery service, but the file I read never reads a battery value [Madeira]. |
| Headphones and speakers | Core Bluetooth | Many use the older kind of Bluetooth for sound. iOS gives an app their name while they play sound, with no battery (`AVAudioSession`). Whether any also offer the battery service is **not documented**. |
| Trackers | Core Bluetooth | Depends on the maker. **Not documented.** AirTags: nothing in the SDK gives an app their battery. |
| Room and plant sensors | Core Bluetooth | The best fit after controllers: temperature, humidity and battery are often standard services. Many makers use a private format instead, which Amper would show only as raw bytes. Reading, from general knowledge of Bluetooth; check each one. |
| Home accessories | HomeKit | Apple has a battery value for these (`HMCharacteristicTypeBatteryLevel`), behind a different permission. Outside this plan. |

</div>


**What iOS keeps to itself.** The Batteries widget and Settings show levels for AirPods and other Apple accessories. No
iOS framework I found hands an app that list. I searched the headers and interfaces of every framework in the SDK for
"battery". None that I found gives the level of AirPods, headphones, keyboards or mice. Others cover their own kinds of
device, such as HomeKit for home accessories and DockKit for motorized phone stands.

**Health and fitness stay out.** The rule for the code: Amper reads nothing from a device that offers any service on the
list below, not even its battery. A heart-rate strap may offer the battery service as well, so looking at the battery
alone would let it in. An app learns all of a device's services only after connecting to it (`CBPeripheral.h`), so the
rule needs three stages:

1. Devices already connected: ask iOS which of them offer a health service, and leave those out of the list.
2. Devices nearby: leave out any whose broadcast names a health service. A broadcast may not name them all.
3. After the person taps one: connect and check its services before reading or saving anything. If one is on the list,
   stop, and say "Amper doesn't read health or fitness devices."

The services:

- Health: heart rate, blood pressure, glucose (both kinds), body thermometer, pulse oximeter, weight scale, body
  composition, insulin delivery, hearing aids.
- Bike and gym: cycling power, cycling speed and cadence, running speed, fitness machines. **This line is our reading,
  not Apple's.** Apple's rule 5.1.3 opens "Health, fitness, and medical data are especially sensitive", so we leave them out.

The rule has a hole: a health device that uses only its maker's private service for its readings can't be recognized.
In step 4 below, its battery could still be shown; with raw reading (step 5), its health readings could be too. That is
why raw reading comes last and needs its own decision. Whoever builds this must check the service numbers against the Bluetooth
group's published list; I haven't read it for this page.

## 2. AirPods

**Apple gives apps no public way to read AirPods' battery.** What each part of the SDK does give:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. AirPods, scrolls sideways" data-n="3" style="--tw:713px" markdown="1">

| Part of the SDK | What it gives | Battery |
|---|---|---|
| Sound output (`AVAudioSession`) | Name and kind of the current output | None |
| Headphone motion (`CMHeadphoneMotionManager`) | Head movement, connected or not | None |
| AudioAccessoryKit (iOS 26.4) | For makers of headphones: placement, switching | None |
| ExternalAccessory | Name, maker, model, serial number | None |

</div>


**The answer somebody will find.** A Stack Overflow answer from 2023 (75809628, not accepted) says to listen for the
AirPods' Bluetooth broadcast and take the battery from its second byte. Its own second example treats the broadcast as
starting with Apple's company number, so the second byte looks like part of that number, not a battery. Projects on
Android and Linux do get the level, by working out what one of them calls "the proprietary protocol used to exchange
data between AirPods and Apple devices" [LibrePods]. A GitHub search for "airpods battery ios" in Swift found none.

Even if the iPhone lets an app hear that broadcast, we shouldn't use it. The format is guesswork that Apple can change
at any update. Rule 2.5.1 wants frameworks used "for their intended purposes", and 1.1.6 bars "inaccurate device data".
**So a "yes" from the phone wouldn't change this plan.**

**In the first version AirPods can't be chosen.** One line by the list says why: "iOS doesn't share AirPods' battery with
apps." Amper could show their name while they are the sound output, but a name alone isn't worth a widget.

## 3. Game controllers


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3. Game controllers, scrolls sideways" style="--tw:816px" markdown="1">

| Question | Answer | Source |
|---|---|---|
| What is given | A level from 0 to 1, and a state: discharging, charging, full or unknown | `GCDeviceBattery.h`, iOS 14 |
| Which controllers | Any that iOS treats as a controller *and* that reports a battery; the field is empty otherwise. The SDK names DualSense, DualShock 4, Xbox, "made for iPhone" and others. It has no list of which report a battery. | `GCController.h`, `GCProductCategories.h` |
| Is showing it allowed | Yes. Apple describes the field as useful to "display the current battery level and status" | `GCController.h` |
| Bluetooth permission | None mentioned in the headers or on the page. **Not documented**; check 1 | `GCController` page |
| Must Amper be open | Button presses reach only the app in front. For the battery it is **not documented**, so plan on open | `GCController.h` |
| Can a widget read it itself | **Not documented**; check 5. A widget can show the last saved value | Headers |

</div>


Two facts the drawings must carry:

- **An empty reading looks like 0%.** The level starts at 0 and the state at "unknown". Amper must turn that pair into
  "no value", as it already does for the phone's own battery (`BatteryCall.swift`), and never draw 0%.
- **A controller has no lasting identity.** The headers give a name and a kind, and no identifier. Amper can remember
  "DualSense controller", but can't tell two of the same kind apart.

## 4. When it can be read


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 4. When it can be read, scrolls sideways" style="--tw:1209px" markdown="1">

| | Amper open | Amper in the background | Amper closed | In the widget itself |
|---|---|---|---|---|
| Controller | Yes. Settled | Not documented; plan on no | No | Not documented; plan on no |
| Bluetooth device | Yes, with permission. Settled | No, unless we add Apple's Bluetooth background mode or start a Live Activity. Settled | Only with that mode, and only in some cases. Settled | Not documented; plan on no |

</div>


- Without the background mode, Apple's guide says an app can't do Bluetooth work in the background, and events wait
  until it is open again.
- With the mode, iOS wakes the app when a device connects, disconnects or sends a value, for about 10 seconds. Apple
  also asks such apps to let the person start and stop it. Rule 2.5.4 limits background modes to their intended purposes.
- From iOS 26 there is a second way: an app that starts a Live Activity before it leaves the screen keeps its Bluetooth
  rights while in the background. It suits a session the person starts, not a widget that is always there.
- **I recommend no background mode in the first version.** It costs battery, asks App Review for more, and still
  can't promise a fresh value.
- For widgets, another iPhone project reached the same place: its widget uses Wi-Fi because it "found nothing about Core
  Bluetooth" in Apple's widget documents, and it shows the state the app last saved [WLED].

**How old a value can be.** There is no upper limit. A saved value is as old as the last time Amper was open with the
device connected, so an old value is the normal case, not a fault. The widget must always say when it was read:

- read today: "as of 9:41 AM";
- read before today: "as of Sat 9:41 AM", and the date after a week;
- never read: "--" and "Open Amper near this device".

"Connected" goes stale in the same way, so the first version doesn't offer it. The time of the reading already says when
the device was last there.

## 5. Picking a device


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 5. Picking a device, scrolls sideways" style="--tw:874px" markdown="1">

| | Apple's picker (AccessorySetupKit, iOS 18) | Our own list |
|---|---|---|
| What it shows | Only devices whose maker number or service, plus a name or similar, we list in the app when we build it | Controllers, devices already connected that offer a service we name, and devices nearby |
| Device a person happens to own | **No**, unless we listed it | Yes, if iOS shows it |
| Permission | Apple says it avoids "overly-broad Bluetooth" access | The full Bluetooth permission. Controllers appear without it, as far as documented |
| If the lists don't match | "the app crashes" | Not applicable |

</div>


**Our own list wins**, because the ask is for a device the person picks. Whether both can live in one app is not
documented, and we don't need it.

**When to ask.** Controllers are listed first and ask nothing. The Bluetooth question comes only when the person taps
"Other Bluetooth devices", never at launch. If they say no, controllers still work, and the row says how to change it
in the Settings app.

**The permission's words.** iOS closes an app that uses Bluetooth without this text. A draft in the style of our Local
Network text:

> Amper finds and reads the Bluetooth devices you choose, for widgets and scripts, and never sends their answers to us.
> Your scripts can share them. If you use Edit with AI, what a project saves or prints can go to Anthropic.

It leaves out "also in the background" because the first version wouldn't do that.

**App Review.** Three rules bear on it. 2.5.1: public frameworks for their intended purpose, and the app's description
says so. 1.1.6: no "inaccurate device data", which is why the time is always shown. 5.1.3: health data, which we leave
out. I found no special form or approval for Bluetooth in the pages I read.

**App Store privacy answers.** Apple counts data as collected when it leaves the phone; data "processed only on device"
isn't. Reading and saving a device on the phone adds nothing to our answers. Edit with AI is the exception to check: a
device's saved values and its name can go with a project. **Names are personal**: a device is often named after its
owner. The saved name should stay out of the project's files, and a shared project shouldn't carry it.

**Sharing a project.** Apple calls a device's identifier "unique, persistent". It doesn't say another phone would see
the same one. So a shared or copied project asks each person to choose their own device in Setup.

## 6. How Python would read it

In the style of `pywidget.device.battery.read()`, a dict with `None` for anything the device doesn't say:

```python
from pywidget.device import bluetooth

d = bluetooth.read("controller")   # the name this project gives the device; the person picks it in Setup
d["values"]["battery"]             # 0.0 to 1.0, or None when the device doesn't say
d["values"]["state"]               # "unplugged", "charging", "full" or "unknown"
d["read_at"]                       # when Amper read it (a datetime), or None if it never has
```

- `read()` always answers from the saved copy, in the app and in a widget alike, so it never waits and never asks a
  question. This is how calendars work now: the app keeps a copy and the widget reads that (`CalendarShared.swift`).
- No device chosen yet: every value is `None`. It isn't an error, so a new widget draws "--".
- Ready-made values for the first version: `battery` and `state`. With sensors: `temperature` and `humidity`.
- Later, `bluetooth.read_raw("sensor", service, characteristic)` for a value Amper doesn't know, as bytes.

In the Builder's data list this is one row, "Bluetooth device", with the outputs Battery level (text), Battery level 0
to 100 (for a gauge), Battery state, and As of. The phone's own Battery row in `ready.py` is the pattern.

## What we would build


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: What we would build, scrolls sideways" style="--tw:1143px" markdown="1">

| Step | What a person gets | Pieces | Waits for |
|---|---|---|---|
| 1. The phone checks | We know which devices to promise | One small test app, six checks | A person and the devices |
| 2. Controllers | Pick a controller; its battery shows in a widget with its time | A reader in the app, a saved copy, the Python module, tests on both sides | Check 1 |
| 3. Choosing it | The device row in the Builder's data list, in Setup and in Edit Widget | Three screens and the ready-made row | The drawings in part 7, approved |
| 4. Other Bluetooth devices | Keyboards, mice and sensors that offer a standard value | The list, the permission, the health rule, a Core Bluetooth reader, new permission and privacy words | Checks 2 and 4 |
| 5. Raw values | Python reads what Amper doesn't know | One more call and a guide page | A decision on the health hole in part 1 |

</div>


For scale: the phone's battery call was four files of 241 lines with its tests. Step 2 is larger, since it also
watches for controllers and saves a copy. Step 4 is the largest: Core Bluetooth has to find, connect, read and let go,
and each part can fail.

**Recommendation: after version 1.0, controllers first (steps 1 to 3), then step 4 once the phone has answered.**

- Nothing else in the app depends on it, and I found no line on the board that puts Bluetooth in 1.0.
- Step 4 adds a permission and new privacy words, which is a poor thing to add just before the first App Review.
- AirPods, the first example asked for, can't show a battery. The Investors should see that before anybody builds.

If the Investors want a piece in 1.0, steps 2 and 3 for controllers alone are the piece to take, since no permission is
documented for them.

## 7. How it looks in Amper

This part is Maren's, December 28, 2026. **Drawings only: nothing here is built, and no iPhone has tried it.** iOS shares
no AirPods battery with apps, so AirPods can't be chosen. A game controller can be read.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 7. How it looks in Amper, scrolls sideways" data-n="3" style="--tw:447px" markdown="1">

| Picture | Light | Dark |
|---|---|---|
| 1. Choosing a device, with iOS's question | light | dark |
| 2. In the Builder | light | dark |
| 3. In Setup and Edit Widget | light | dark |
| 4. On the Home Screen, and the six checks | light | dark |

</div>


**The one choice: what "Choose a Device" on a layer opens.**

- **A, recommended: the list opens right there.** Two taps (Choose a Device, then the device), and the person is still on
  the layer. Setup keeps the same choice.
- **B: it opens Setup, as a place does today.** At least five taps, counted on paper: Choose a Device, the Device row, the
  device, and two to get back to Layers. It matches Place, and nothing new has to be learned.

If A is approved, a place could work the same way later. That is its own change, and it isn't drawn.

**Rules for whoever builds it.**

- The "Bluetooth device" row sits in Add, under Connect, beside Battery. It adds two layers: the value, and "As of". A person may remove "As of"; the value's layer then
  says "This widget doesn't say when its battery level was read. It can be days old." with "Add “As of”".
- Adding the row a second time makes a second Device setting, so one widget can show two devices. This is my proposal, and
  it isn't drawn.
- The time is "as of 9:41 AM" today, "as of Sat 9:41 AM" before today, and "as of Dec 14" after a week.
- With no value the widget shows "--" and one line, never 0%. Someone who chose no device reads "Choose a device in
  Amper"; never read, "Open Amper near this device"; a controller that gives no level, "This controller doesn't report its
  battery"; Bluetooth refused, "Bluetooth is off for Amper". A value read before the refusal stays, with its time.
- "Near" is not enough for a controller: it has to be on. Setup has room to say so ("To read it now, turn the controller
  on."); the small widget doesn't.
- A widget never says "Connected".
- Setup's row is called Device and says "Choose a Device" until one is chosen. Edit Widget uses the setting rows it has
  now ("Device: as in Amper"), and lists only devices already chosen in Amper.
- With two controllers of the same kind, the list shows one row that says Amper can't tell them apart.
- A health or fitness device that shows itself only after the tap gets the line "Amper doesn't read health or fitness
  devices.", and nothing is read or saved.

**What each check could change** (part 8 describes them).


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 7. How it looks in Amper, scrolls sideways" style="--tw:568px" markdown="1">

| Check | What it could change in the pictures |
|---|---|
| 1. A controller's battery | If iOS asks for permission, controllers move under the question in picture 1, and "Not allowed" stops them too. If no level can be read, we stop and tell the Investors. |
| 2. Which devices iOS shows | The keyboard and the sensor in picture 1 are examples. A kind joins the list only if the iPhone shows it. |
| 3. AirPods | Nothing, we expect. |
| 4. Remembering a device | Whether "Choose Again" in picture 3 is needed. |
| 5 and 6. Reading inside a widget | If it works, a button on the widget could read again without opening Amper. That isn't drawn. |

</div>


## 8. The try on the iPhone

One small test app with one button per check and a log on screen. Idris builds it; nobody has built or run it. It needs
a controller, AirPods, and a Bluetooth keyboard or mouse if one is at hand. **Not needed: any health device.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 8. The try on the iPhone, scrolls sideways" style="--tw:1741px" markdown="1">

| Check | Device | What the person does | What the app logs | If yes | If no |
|---|---|---|---|---|---|
| 1. Controller battery | The controller | Pair it in Settings, open the test app, wait a minute, then plug the controller in to charge | Name, kind, level and state at 0, 10 and 60 seconds and after plugging in; whether iOS asked any permission. The person writes down the level iOS itself shows | Step 2 goes ahead with no permission | No level: the row says "This controller doesn't report its battery". Permission asked: controllers move behind it too |
| 2. Devices already connected | Keyboard or mouse, and AirPods | Allow Bluetooth, with each device connected | Which devices iOS returns for the battery, device-information and keyboard-and-mouse services, and the battery value if it can be read | That kind goes in the list | That kind is left out, and the words say so |
| 3. AirPods | AirPods | Play a sound through them, open and close the case nearby | The sound output's name; whether check 2 returned them; whether a scan hears them | The plan stays as it is (part 2) | The same, and Jeremy's question has a tested answer |
| 4. Remembering a device | Whatever check 2 returned | Restart the phone, open the app; then forget the device in Settings and pair it again | Whether the saved identifier still finds it, after each | The choice lasts | Setup must say "Choose this device again" |
| 5. Controller inside a widget | The controller | Add the test widget, close the app, tap the widget's button | Whether the widget sees the controller and its level | A button tap can refresh the value without opening Amper | The widget shows only the saved value, as planned |
| 6. Bluetooth inside a widget | Whatever check 2 returned | The same | Whether Core Bluetooth starts in the widget and can read the battery | The same, for step 4 | As planned |

</div>


Check 1 has one more part: go to the Home Screen, and let the app log the controller's level about 10 and 20 seconds
later in a short background task. A yes means Amper's ordinary background refresh, which it already has, might save a
fresher value. A no leaves the plan as it is.

For checks 5 and 6 a "yes" on the test phone is still undocumented by Apple, so it could only improve on the plan. The
drawings don't depend on it.

## Sources

Apple's pages, saved in `research/inbound/apple/developer.apple.com/` on 2026-12-28 with their addresses and times in
`research/inbound/apple/index.tsv`, unless another day is given:

- "Discovering and configuring accessories" (AccessorySetupKit): the picker, its lists, the crash.
- "Core Bluetooth", and "Using Core Bluetooth Classic", which only points to a 2019 talk.
- "Core Bluetooth Background Processing for iOS Apps", an archived guide: background, closed, 10 seconds.
- `NSBluetoothAlwaysUsageDescription`: the permission text.
- `GCController`: the controller page.
- App Review Guidelines and App Privacy Details, saved earlier: rules 1.1.6, 2.5.1, 2.5.4, 5.1.3, and "collect".

Apple's headers: the iOS 27.1 SDK in Xcode 27.1, files named where used.

Not read: Apple's Accessory Design Guidelines. Our fetch tool refused the file as too large ("a download, not a page"),
so it was left there.

Developer sources, read 2026-12-28. They are other people's reports, not Apple's word:

- [Madeira] github.com/willfaust/Madeira, `app/Madeira/LogiSideButtons.swift`, at 1f8d9b02. Not an App Store example: it
  describes itself as for "jailed iOS".
- [WLED] github.com/chrisliebaer/wled-app-ble, `iosApp/wled/Widget/WledDeviceWidgetTimelineProvider.swift`, at 5664b872.
- [LibrePods] the README of the LibrePods project on GitHub.
- Stack Overflow, through its official API: answer 75809628 on question 64086631 (AirPods), and answer 35453305 on
  question 34301034 (headphones), which only suggests trying Core Bluetooth.
{% endraw %}

</div>
