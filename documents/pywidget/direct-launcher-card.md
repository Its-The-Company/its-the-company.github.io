---
layout: "default"
title: "Decision card: launcher widgets that open apps directly (T-9956)"
section: "documents"
description: "For the Investors, on #503. Answers an Investor&#x27;s 11:49 PM ET message (12-15). Written by Wrenna, 12:02 AM ET (12-16). Research only, nothing built yet. The full page with sources is\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/direct-launcher-card.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 55 · Tue Dec 15</span><span><code>pywidget/docs/research/direct-launcher-card.md</code></span></div><h1>Decision card: launcher widgets that open apps directly (T-9956)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
For the Investors, on #503. Answers an Investor's 11:49 PM ET message (12-15). Written by Wrenna, 12:02 AM ET (12-16).
Research only, nothing built yet. The full page with sources is [`pywidget/docs/research/direct-launcher.md`](direct-launcher.html).

**What we found**

- **iOS 27 adds a widget button that opens another app directly**, without going through PyWidget. Apple's page calls
  it "An app intent you use in widgets to open another app or perform an App Shortcut, custom shortcut, or system
  action" (*RunSystemShortcutIntent*, developer.apple.com, saved 2026-12-15). Not yet seen on a phone. The catch:
  the person picks each button's app in Edit Widget (touch and hold the widget, then Edit Widget, then one pick per
  button). PyWidget can't fill those picks in, because Apple gives apps no way to make one.
- **How many buttons:** Apple doesn't give a number. Our test code with 16 buttons passes a type check against the iOS 27
  SDK. Every Home Screen size would offer 16 rows in Edit Widget, and the Lock Screen 1 or 2 (our guess). The widget
  would draw at most 4 at once on a small, 8 on a medium and 16 on a large, so a small widget can still rotate
  through 16 apps. Not yet seen on a phone.
- **Easy to connect (if built):** each design would name its buttons by number ("Button 3"), and Edit Widget would
  list Button 1, Button 2 and so on in the same order. In Python it would be `ui.AppButton(3, ...)`. In the Builder, a
  Button would get a new action, "Open an app (Edit Widget)", with a button number.
- **Apps that change over time:** the widget would draw only the buttons in the current rotation, for example Buttons
  1 to 4 in the morning and 5 to 8 in the evening. A button that isn't drawn can't be tapped. Its pick should be kept
  for when it comes back (inferred; the phone test checks). Each app would be picked once.
- **Opening apps with no Edit Widget step:** Apple documents no way. Two rival launchers claim one on older iOS. Our own
  phone test of that was planned in November and never ran, so it's untested, not ruled out. If it works, it would mean
  relaxing our rule that a widget tap only goes into PyWidget, and it would rely on behaviour Apple doesn't describe
  (some App Review risk).
- **iOS 18 to 26:** the new button doesn't exist there. Those phones would keep today's route: the tap opens PyWidget,
  which then opens the app, so PyWidget always shows first (a visible flash). The same design would work on both.
- **The release gate you set (#41) blocks older iPhones.** Launchers stay in internal test builds until a phone test
  shows a tap opens the other app with no PyWidget flash. Today's route always flashes, so under any option iPhones on
  iOS 18 to 26 get no public launcher, unless the phone test finds a no-flash route there or you change the gate.
  That gate is yours to change, not ours.

**Options**

- **A. Test on a phone first, then build the iOS 27 direct launcher, keeping today's route for older iPhones.**
  Recommended. Step 0 would be under a day of code for a test build, then one afternoon on two iPhones, one on iOS 27
  and one on iOS 18. It would show the Edit Widget screen and check for any flash or Shortcuts screen. It would also run
  the old "no Edit Widget" test, so we'd learn whether the route you'd prefer exists. The test needs an Investor's
  iPhone or a test phone; which phone is yours to decide. Then at least 7 working days for the widget, the Python and
  Builder buttons, and the launcher premades (a guess from the step sizes in the full page; about 7 to 13 if the
  largest step takes no more than four days). Under the gate above, today's route would stay in internal builds only,
  so A's public launcher is iOS 27 only, the same as B, until you change the gate (or the phone test finds a no-flash
  route on iOS 18).
- **B. The same, but iOS 27 only.** Launcher widgets would be offered only on iOS 27, and today's route with the flash
  retired. Since the gate already keeps older iPhones from a public launcher, B's real cost is smaller than it looks:
  internal testers on iOS 18 to 26 lose the launcher, and if you later relax the gate there is no older-iPhone route
  to release (it would have to be rebuilt). Less to maintain.
- **C. Run only the phone test now, and decide after.** Under a day of code, then one afternoon on the same two
  iPhones (an Investor's or a test phone, your choice). Nothing else changes until the results are on #503.
- **D. Not now.** The launcher stays in internal builds as it is.

**Recommendation: A.** The direct button is the only documented way to open an app from a widget without PyWidget
showing first. Apple's page says "When a person configures the widget, they choose the button's action. It can: Open
another installed app." (*RunSystemShortcutIntent*, saved 2026-12-15). The phone test comes first because it also
answers whether the no-Edit-Widget route exists. If it does, we'll bring that back to you as a separate choice,
since it changes a safety rule.

**Not known yet:** how the Edit Widget picker looks, how long a tap takes to open an app, whether any banner shows,
what happens if a picked app is deleted, and whether the Lock Screen sizes behave like the Home Screen ones. Step 0
answers these.

Reply with A, B, C or D, or with changes.
{% endraw %}

</div>
