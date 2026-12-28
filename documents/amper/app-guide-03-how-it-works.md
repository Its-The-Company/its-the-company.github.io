---
layout: "default"
title: "App guide, part 3: How it works underneath"
section: "documents"
description: "The Python inside the app, how a script becomes a Home Screen widget, device features, files and offline use."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/app-guide/' | relative_url }}">← App Guide</a><a href="{{ '/documents/amper/app-guide-03-how-it-works.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Guide</span><span>Day 9 · Fri Oct 30</span><span><code>pywidget/app-guide-03-how-it-works.md</code></span></div><h1>App guide, part 3: How it works underneath</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Part 3 of 10 of the pywidget app guide. The index, with the reading notes, is [app-guide.md](app-guide.html).

## 3.1 The Python inside the app

The app carries a complete Python (version 3.15.1) taken from python.org, unmodified. Python runs in the app, not on a server, so scripts work without a connection. Apple does not let an app download code that changes how it works, so the scripts are your own and the pieces Python needs ship inside the app. A small fixed set of extra Python packages (add-on libraries of ready-made code) is bundled: requests and Jedi, NumPy and Pillow, and nine more for web pages, dates, calendars, feeds, the sun and QR codes (ADR-003, T-12842 and T-12843; matplotlib is not in 1.0). They work in scripts and in widgets that run in the app, never inside the widget extension; for NumPy, Pillow and the nine that is [unverified] until their first run on an iPhone. Python's built-in toolbox (its standard library) has a few unneeded parts cut out to save space (ADR-003); one of them is `ssl`, with OpenSSL itself, so `import ssl`, `hashlib.pbkdf2_hmac`, `hashlib.scrypt` and OpenSSL-only hash names are not in 1.0, while https works through `urllib.request`, requests and `pywidget.http` on Apple's TLS (ADR-009 s6 item 4, T-4202).

## 3.2 From a script to a Home Screen widget

Today's design, and the fallback if the widget-part Python <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> fails its phone tests (section 4.1): a widget cannot run Python itself, because Apple gives the widget part of an app only a small amount of working memory and a short time. So the work is split (ADR-007, option b):

1. The app runs your script. The script describes the widget as a short plain-text description of a picture: which text, which colours, which sizes. This description is called a view tree (a list of the pieces of the widget picture, ADR-002).
2. The app saves that description in a folder the app and its widget part share.
3. The widget part reads the description and draws it with Apple's own screen-drawing software. It never runs your Python.

Benefits: the widget works with light and dark mode, large text and the Lock Screen styles for free, and old widgets keep drawing after the app updates. Cost: the widget is only as fresh as the last time the app ran the script (section 4.1).

## 3.3 Device features

Scripts can use these (ADR-001, "device modules"). Location, steps, calendar, notifications and devices on your own network ask the person's permission through Apple's standard prompt the first time they are used. For all but notifications, the prompt shows the app's own sentences, given below.

- **Location**, only while the app is in use. Text shown: Amper reads your location when you, a script or a widget asks, and never sends it to us. Your scripts can share it. If you use Edit with AI, what a project saves or prints can go to Anthropic.
- **Steps, distance, floors and pace** from the phone's motion sensors. Text shown: Amper reads 7 days of steps, distance, floors and pace for widgets and scripts, also in the background, and never sends them to us. Your scripts can share them. If you use Edit with AI, what a project saves or prints can go to Anthropic.
- **Calendar**, read only: Amper keeps just each event's title, times and calendar color for your widgets, and never changes your calendars. Text shown: Amper reads your next 2 weeks of events for widgets and scripts, also in the background, and never sends them to us. Your scripts can share them. If you use Edit with AI, what a project saves or prints can go to Anthropic.
- **Notifications**, local ones the script schedules. The prompt is not drawn in any picture yet because no screen asks for it.
- **Clipboard**: iOS itself may ask before a script reads text copied in another app. **Files**: only places you pick. **Keychain**, the phone's locked store for passwords and keys, for example a service password a script needs.
- **Network**: a script may use the internet if you write it to. Some built-in widgets use it too: the city you pick for a weather widget goes to MET Norway, and the repository you pick for the GitHub widget goes to GitHub. If you use Edit with AI, what you ask and what Claude reads go to Anthropic with your own key. The app has no account and no analytics. A device on your own network, such as a home server, is asked about separately: iOS asks the first time a script or widget connects to one while Amper is open, and that first try can fail before you answer. In the background iOS doesn't ask; until you have allowed it, the connection fails. Text shown: Amper connects to devices on your network for widgets and scripts, also in the background, and never sends their answers to us. Your scripts can share them. If you use Edit with AI, what a project saves or prints can go to Anthropic.

None of the sensors work inside the widget; they run in the app, which then saves the answer for the widget. Not in version 1: health data, contacts, reminders, and reading your photo library (each needs its own permission and review).

## 3.4 Where files are kept

Scripts and widget data are kept on the device. The app's own folder holds your scripts and projects. A second folder, shared between the app and its widget part, holds each widget's drawing, a small note on how its last run went, and a 14-day log of runs (ADR-007). You can export a script as a .py file or a zip. None of it comes to us. Parts of it can leave the device: in what a script of yours sends, in what Claude reads when you use Edit with AI (that goes to Anthropic), in a widget's data that you share with people through iCloud, in your device's own backups, and in a folder that you keep in iCloud Drive yourself.

## 3.5 What Pro unlocks and how buying works

Pro is one non-consumable purchase (bought once, not renewed), no subscription. Decided on 2026-10-30 (#87): one purchase at $14.99, unlocking the Pro premade widgets. #87 also put the three editor themes Ember, Fern and Graphite in Pro; on 2026-11-30 the Investors made every editor theme free to everyone (#410, option C), so Pro does not include them. Which premades are Pro is the Investors' list (issue #324, option A, November 18): of the thirteen built today only Habit tracker is Pro and twelve are free (the thirteenth, the weather premade, was built after the first twelve and is on no Pro list, T-4707). The build's flag file says decided, with its themes row off for 1.0 and no theme named as Pro (its build check refuses one, T-2987); the theme picker is in Settings for every user, bought or not (T-2988). NumPy and Pillow, the two packages with compiled code, are in 1.0 and are not in Pro: everyone gets them free (section 3.1 says what is still to be tried on an iPhone; #503, T-12842, T-14335). matplotlib is not in 1.0. The Pro contents are fixed in the build before it is sent to Apple and are shown in the app; there is no hidden switch that changes what Pro unlocks after release (ADR-001; Apple's App Review rule 2.5.19). Apple handles the payment; the company never sees card details.

## 3.6 What works with no connection

Running scripts, the editor, the examples, the Pro screen's wording, Acknowledgements, and every widget drawing from the last run all work offline. Scripts that use the internet, built-in widgets that do (the weather and GitHub ones, for example), online games and Edit with AI need a connection. Buying or restoring Pro needs one.

Includes software developed by the University of California, Berkeley.
{% endraw %}

</div>
