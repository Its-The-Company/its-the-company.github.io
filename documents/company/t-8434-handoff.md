---
layout: "default"
title: "T-8434 handoff"
section: "documents"
description: "Paused, no commit. speech() in pywidget/widgets/premade/clocks.py and pywidget/tests/widgets/test_clocks_repeat.py exist only in T-8424&#x27;s unlanded &quot;(partial)&quot; commits (personal/b3: 9809218d09, 5c9659d028, 544a53e549)\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8434-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-8434-handoff.md</code></span></div><h1>T-8434 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Paused, no commit. `speech()` in pywidget/widgets/premade/clocks.py and
pywidget/tests/widgets/test_clocks_repeat.py exist only in T-8424's unlanded
"(partial)" commits (personal/b3: 9809218d09, 5c9659d028, 544a53e549), not at
the line's base fb6f10ee or on main 621bdea6. T-8424's land check
(J-20261213-0418-land-chk-a5ab71-4-439066) was still queued. The board line now
says "needs T-8424". The line's "test_clocks_repeat.py (new)" is wrong: T-8424
creates it; this task extends it.

What was drafted on a copy of the T-8424 tree: speech() writes the shared
span's start and end as style "time" parts in the phone's zone with no
advances; describe()'s fallback text is unchanged. test_clocks_repeat then
passed 8/8 (a 24-hour formatter finds one format at every minute of the hour);
on the old speech() it fails with Maren's mixed sentence. Other widget tests,
test_screens_t6731 and showcase_relative_test passed; three other failures
also failed without the change (two files missing from the copy, one Python
path test).

Once T-8424 has landed: apply the patches below with `git apply` (do not copy
whole files), run the host tests, write documents/app/premade-overlap-clocks.md
(draft below), then queue the iPhone 17e Simulator 24-hour VoiceOver check.
The screen's span is a separate line: T-8455.

## clocks.patch

```diff
--- a/b/pywidget/widgets/premade/clocks.py	2026-12-13 05:10:31
+++ b/pywidget/widgets/premade/clocks.py	2026-12-13 05:22:57
@@ -420,21 +420,27 @@
 
 
 def speech(data):
-    """describe()'s words as R5 parts, word for word (Maren's): each time a part in its zone that advances, the
-    countdown a relative part; None where describe() has no time in it (no places, paused)."""
+    """describe()'s words as R5 parts (Maren's): each place's time a part in its zone that advances, the shared
+    span's start and end parts in the phone's zone that do not (T-8434), the countdown a relative part; None where
+    describe() has no time in it (no places, paused). Every time is a style "time" part, so the sentence follows
+    the phone's 12- or 24-hour setting in one format; the cost is describe()'s short hours ("9 AM to 12 PM" is
+    spoken "9:00 AM to 12:00 PM"). describe() stays the label's text, for a renderer that reads no parts."""
     cities = data["cities"]
     if not cities or paused(data):
         return None
     ov = overlap(data)
     nxt = ov["next"]
+    zone = getattr(data["tz"], "key", None)   # None for a fixed offset: the part then reads the phone's own clock
+
+    def at(d):   # a span's start or end: a fixed instant, so no advances
+        return ui.Text(d, style="time", time_zone=zone)
     out = []
     if nxt is not None and not ov["all_day"] and not ov["now_in"]:
-        out += ["Shared hours %s to %s, in " % (k.clock(nxt[0], data["tz"]).replace(":00", ""),
-                                               k.clock(nxt[1], data["tz"]).replace(":00", "")),
-                ui.Text(nxt[0], style="relative"), ". "]
+        out += ["Shared hours ", at(nxt[0]), " to ", at(nxt[1]), ", in ", ui.Text(nxt[0], style="relative"), ". "]
+    elif nxt is not None and ov["now_in"] and not ov["all_day"]:
+        out += ["Shared now, to ", at(nxt[1]), ". "]
     else:
-        out.append("%s. " % ("No shared hour" if nxt is None else ALL_DAY if ov["all_day"]
-                             else "Shared now, to %s" % k.clock(nxt[1], data["tz"])))
+        out.append("%s. " % ("No shared hour" if nxt is None else ALL_DAY))
     today = data["now"].astimezone(data["tz"]).date()
     for i, (n, z, _) in enumerate(cities[:4]):
         when = {1: " tomorrow", -1: " yesterday"}.get((city_time(data, z).date() - today).days, "")
```

## test_clocks_repeat.patch

```diff
--- /tmp/t8434-test.orig.py	2026-12-13 05:11:22
+++ pywidget/tests/widgets/test_clocks_repeat.py	2026-12-13 05:28:26
@@ -5,10 +5,16 @@
 force, drawn at its advance) equals what draw() and describe() give at that minute: every family's tree, with each
 time read as 'h:mm AM' in its zone (hhmm(), as the times were strings until T-8424), each relative text and the
 countdown compared as an instant, the now stub within 1e-4 of the bar (two roundings to 4 places), and the VoiceOver
-parts read out against describe()'s words. Cases: the default places across the shared span's start, +5:30 and +5:45
+parts read out against describe()'s words (said(): the shared span's hours in full, as its parts speak them since
+T-8434). Cases: the default places across the shared span's start, +5:30 and +5:45
 places across their midnights, a DST change, and the phone's midnight. Mutants (each must fail at the first minute
 it gets wrong): a change-minute base entry dropped, the stub's rate set to 0, a relative text advanced.
+
+T-8434 (Pernille, from Maren's VoiceOver read): every time in the label's parts is a style "time" part, so read with
+a 24-hour formatter at every minute of the hour the sentence has one format, never "9 AM" beside "13:21". Mutant: the
+span written as text again (speech() before T-8434) fails at the first minute.
 """
+import re
 import datetime as dt
 import json
 import unittest
@@ -50,16 +56,40 @@
 ]
 
 
-def time_text(content, now):
-    """A date content as the times read until T-8424: 'h:mm AM' in its zone for style time, else its instant."""
+def hour24(t):
+    """'13:21': a style "time" part as a phone set to 24-hour time draws it (en_US, two-digit hour)."""
+    return t.strftime("%H:%M")
+
+
+def time_text(content, now, fmt=None):
+    """A date content as the times read until T-8424: 'h:mm AM' in its zone for style time (or `fmt`, a phone's
+    12- or 24-hour formatter), else its instant. A time with no timeZone reads on the phone's clock (k.ZONE)."""
     when = dt.datetime.fromisoformat(content["date"].replace("Z", "+00:00"))
     if content.get("style") == "time":
-        return m.hhmm(when.astimezone(Z(content["timeZone"])) if "timeZone" in content else when)
+        return (fmt or m.hhmm)(when.astimezone(Z(content["timeZone"]) if "timeZone" in content else k.ZONE))
     if content.get("style") == "relative" and now is not None:
         return k.hours_minutes((when - now).total_seconds())   # the countdown's instant, in describe()'s words
     return "{%s %s}" % (content.get("style"), content["date"])
 
 
+def said(d):
+    """describe(d) as the label's parts speak it (T-8434): the shared span's start and end as whole times, '9:00 AM to
+    12:00 PM' for describe()'s '9 AM to 12 PM'; every other word the same."""
+    text, ov = m.describe(d), m.overlap(d)
+    nxt = ov["next"]
+    if nxt is None or ov["all_day"] or ov["now_in"] or m.paused(d):
+        return text
+    a, b = (k.clock(x, d["tz"]) for x in nxt)
+    short = "Shared hours %s to %s, " % (a.replace(":00", ""), b.replace(":00", ""))
+    assert text.startswith(short), text
+    return "Shared hours %s to %s, " % (a, b) + text[len(short):]
+
+
+def spoken(parts, now, fmt):
+    """A label's parts read as one string, each time part through `fmt`."""
+    return "".join(p["value"] if p["kind"] == "string" else time_text(p, now, fmt) for p in parts)
+
+
 def normal(node, now):
     """A drawn tree with each date content read out, `rate` and `advances` left out, and a label with parts read
     out as one string (its `text` is the base minute's, the fallback)."""
@@ -122,6 +152,7 @@
             k.ZONE = old
             m.bases = bases
         self.first = now.replace(second=0)
+        self.now = now
 
     def first_wrong(self):
         """(minute, family, where) of the first minute the planned copy draws wrong, or None."""
@@ -133,7 +164,7 @@
                 want = json.loads(ui.dumps(m.view(f, d).to_dict()))
                 label = want["m"][-1]          # today's words: describe() at this minute, not its parts
                 label.pop("parts", None)
-                label["text"] = m.describe(d)
+                label["text"] = said(d)
                 want = normal(want, t)
                 got = normal(entry["views"][f], t)
                 d = differ(got, want)
@@ -158,10 +189,86 @@
         label = entry["views"]["systemMedium"]["m"][-1]
         self.assertEqual(label["text"], "Shared hours 9 AM to 12 PM, in 39 minutes. New York 8:21 AM, "
                                         "London 12:21 PM, Berlin 1:21 PM.")
-        self.assertEqual(normal(label, now)["text"], "Shared hours 9 AM to 12 PM, in 39 minutes. "
+        self.assertEqual(normal(label, now)["text"], "Shared hours 9:00 AM to 12:00 PM, in 39 minutes. "
                                                      "New York 8:21 AM, London 12:21 PM, Berlin 1:21 PM.")
 
 
+CLOCK12 = re.compile(r"\b\d{1,2}(:\d\d)? ?[AP]M\b")   # '9 AM', '12:21 PM'
+CLOCK24 = re.compile(r"\b\d\d:\d\d\b")                # '09:00', '13:21'
+BARE = re.compile(r"\b\d{1,2}:\d\d\b(?! [AP]M)")        # a time with no AM or PM after it, in a 12-hour reading
+
+
+class OneFormat(unittest.TestCase):
+    """T-8434: read with a 24-hour formatter, the label's parts have no 12-hour time at any minute of the hour; read
+    with a 12-hour one, every time has its AM or PM. Every case, every family, every minute's planned copy."""
+
+    def each_label(self, run):
+        """(minute, family, label) for the now entry at its own time, then each minute of the hour as planned."""
+        for t in [run.now] + [run.first + dt.timedelta(minutes=i) for i in range(1, WINDOW + 1)]:
+            entry = ui._expand(run.doc, t)
+            for f in m.FAMILIES:
+                yield t, f, entry["timeline"]["entries"][0]["views"][f]["m"][-1]
+
+    def test_one_format_at_every_minute(self):
+        for name, now, places, zone, _ in CASES:
+            with self.subTest(name):
+                old = k.ZONE
+                k.ZONE = Z(zone)
+                self.addCleanup(setattr, k, "ZONE", old)
+                run = Run(now, places, zone)
+                seen = 0
+                for t, f, label in self.each_label(run):
+                    parts = label["parts"]
+                    for p in parts:   # no time is written as text: every one is a part the phone formats
+                        if p["kind"] == "string":
+                            self.assertIsNone(CLOCK12.search(p["value"]), (t, f, p["value"]))
+                            self.assertIsNone(CLOCK24.search(p["value"]), (t, f, p["value"]))
+                    h24 = spoken(parts, t, hour24)
+                    self.assertIsNone(CLOCK12.search(h24), (t, f, h24))
+                    self.assertGreaterEqual(len(CLOCK24.findall(h24)), len(places), (t, f, h24))
+                    h12 = spoken(parts, t, m.hhmm)
+                    self.assertIsNone(BARE.search(h12), (t, f, h12))
+                    self.assertEqual(len(CLOCK12.findall(h12)), len(CLOCK24.findall(h24)), (t, f, h12, h24))
+                    seen += 1
+                self.assertEqual(seen, (WINDOW + 1) * len(m.FAMILIES))
+
+    def test_the_base_minute_on_a_24_hour_phone(self):
+        """Maren's read (board T-8434): 12:21Z and 13:00Z, default places, phone in New York."""
+        old = k.ZONE
+        k.ZONE = Z("America/New_York")
+        self.addCleanup(setattr, k, "ZONE", old)
+        for now, want in ((at(2026, 10, 27, 12, 21), "Shared hours 09:00 to 12:00, in 39 minutes. New York 08:21, "
+                                                      "London 12:21, Berlin 13:21."),
+                          (at(2026, 10, 27, 13, 0), "Shared now, to 12:00. New York 09:00, London 13:00, "
+                                                    "Berlin 14:00.")):
+            with self.subTest(now.isoformat()):
+                label = Run(now, DEFAULT, "America/New_York").doc["timeline"]["entries"][0]["views"]["systemMedium"]
+                label = label["m"][-1]
+                self.assertEqual(spoken(label["parts"], now, hour24), want)
+                # the fallback text for a renderer that reads no parts stays describe()'s, short hours and all
+                self.assertNotIn(":00 AM to", label["text"])
+                self.assertTrue(label["text"].startswith(("Shared hours 9 AM to 12 PM", "Shared now, to 12:00 PM")),
+                                label["text"])
+
+    def test_the_span_written_as_text_fails_at_the_first_minute(self):
+        """The mutant: the span's start and end as 12-hour text again, as speech() wrote them before T-8434."""
+        name, now, places, zone, _ = CASES[0]
+        run = Run(now, places, zone)
+        for e in run.doc["timeline"]["entries"]:
+            for root in e["views"].values():
+                for node in walk(root):
+                    if node.get("m") == "accessibilityLabel" and node.get("parts"):
+                        node["parts"] = [{"kind": "string", "value": time_text(p, None)}
+                                         if p["kind"] == "date" and p["style"] == "time" and not p.get("advances")
+                                         else p for p in node["parts"]]
+        old = k.ZONE
+        k.ZONE = Z(zone)
+        self.addCleanup(setattr, k, "ZONE", old)
+        first = next(((t, f) for t, f, label in self.each_label(run)
+                      if CLOCK12.search(spoken(label["parts"], t, hour24))), None)
+        self.assertEqual(first, (run.now, m.FAMILIES[0]))
+
+
 class Mutants(unittest.TestCase):
     """Each wrong reading fails, and at the first minute it gets wrong."""
 
```

## documents/app/premade-overlap-clocks.md (draft)

````markdown
---
title: The Overlap clocks premade
owner: Pernille
date: 2026-12-13
time: 05:40
summary: Overlap clocks is a free premade widget that shows up to four places, each with its working hours as a bar across the phone's day, the hours they all share, and how long until the next shared hour starts. Each place's time ticks by itself for an hour after a run. VoiceOver reads the shared hours and every place's time in the phone's own 12- or 24-hour format, one format for the whole sentence.
status: app
sources: pywidget/widgets/premade/clocks.py pywidget/tests/widgets/test_clocks_repeat.py pywidget/tests/widgets/test_premade_overlap.py pywidget/tests/widgets/test_premade_small_rows.py pywidget/docs/design/widgets/showcase.md pywidget/docs/design/premade-inputs.md pywidget/docs/design/widgets/clocks-after-horizon.md pywidget/docs/decisions/ADR-002-widget-view-tree.md
---

# The Overlap clocks premade

Overlap clocks (premade 11, free) shows up to four places. Each has its working hours as a bar on the phone's day,
midnight to midnight; the hours every place shares are marked in the accent colour, and a line says when the next
shared hour starts ("in 39 min, 59 sec"). The places and their hours are chosen on its Page; the default is New York,
London and Berlin, 9:00 to 17:00 in each place's own time. Small, Medium, Rectangular and inline.

## Times that tick by themselves

Since T-8424 a run draws an hour. Each place's time is a time text in that place's zone, which the phone draws at
each minute itself, so it stays right for the hour without running any Python. A new picture starts only when
something else changes: the phone's date, a place's date ("tomorrow", "yesterday"), a clock change, or the start or
end of the shared hours. After the hour the widget shows each place's offset from the phone until PyWidget runs again
(`pywidget/docs/design/widgets/clocks-after-horizon.md`).

## What VoiceOver says

Medium, Small and the Lock Screen sizes all read one sentence: the shared hours, then each place's time.

- Before the shared hours start: "Shared hours 9:00 AM to 12:00 PM, in 39 minutes. New York 8:21 AM, London 12:21 PM,
  Berlin 1:21 PM." (default places, phone in New York, 12:21 UTC on 2026-10-27; "39 minutes" is how the tests read
  the countdown, which the phone speaks in its own words, below).
- While they last: "Shared now, to 12:00 PM. New York 9:00 AM, London 1:00 PM, Berlin 2:00 PM."
- "No shared hour" or "Shared all day" when there is no span to name; a place on another date adds "tomorrow" or
  "yesterday" after its time.

**One format (T-8434).** Every time in the sentence is a time the phone formats, so it follows the phone's
12- or 24-hour setting throughout. On a 24-hour phone the first example reads "Shared hours 09:00 to 12:00, in 39
minutes. New York 08:21, London 12:21, Berlin 13:21." Before T-8434 the shared hours were written as 12-hour text, so a
24-hour phone heard "9 AM to 12 PM" beside "13:21". The shared hours' start and end are fixed moments read on the
phone's clock; only the places' times move each minute. The cost: the spoken hours are always whole times, "9:00 AM"
where the older text said "9 AM".

**The countdown.** the countdown is a relative time the phone counts down by itself; iOS speaks it in its own
words (on screen "39 min, 59 sec"), not the description's "39 minutes"; how it sounds is to be heard on a device. Its moment is the start of the shared hours, and that start always begins a new picture, so it never counts
past zero.

**For a renderer that reads only text.** The label keeps a plain-text version, written as the widget's description
at the run's own minute ("Shared hours 9 AM to 12 PM, in 39 minutes. ..."), in 12-hour form. A renderer that cannot
read the time parts says that.

**Tests.** `pywidget/tests/widgets/test_clocks_repeat.py` draws every minute of the hour in four cases (the default
places across the start of the shared hours, half-hour and 45-minute zones across their midnights, a clock change,
and the phone's midnight) and checks that what the phone would show and say equals a fresh draw at that minute. Its
`OneFormat` tests read the label's time parts with a 24-hour formatter and with a 12-hour one, at every minute and in
every size, and find one format each time, with no time left as text; the shared hours written back as 12-hour text
fail at the first minute.

## On screen: not yet one format (proposal, T-8455)

The screen still writes the shared hours as 12-hour text beside the places' times, which do follow the phone's
setting: Medium's "9:00 AM–12:00 PM", Rectangular's "Shared 9 AM–12 PM", Small's "1–4 PM" or "From 10:30 AM", the
inline "Shared from 9:00 AM", and Medium's axis labels "12 AM 6 AM 12 PM 6 PM". The proposal (board T-8455, for
Maren to choose):

1. Medium, Rectangular, the inline line and Small's "Until" and "From" forms draw the span's ends as phone-formatted
   times, as VoiceOver does. Each is measured in its frame at both formats first, since the 12-hour form gains ":00"
   where the short form dropped it.
2. Small's range form ("1–4 PM", one AM or PM, whole hours short, as iOS writes a range) cannot be built from two
   times: "1:00 PM–4:00 PM" is 15 characters, over the 13 that fit beside the refresh button, so it would always fall
   back to "From 1:00 PM". Either Small keeps the 12-hour range (a known mix on Small only), or the view tree gains a
   time-range text that iOS formats ("1–4 PM" or "13:00–16:00"), measured before it is chosen.
3. The axis labels become phone-formatted times of the day's fixed hours ("00:00 06:00 12:00 18:00" in 24-hour form).
````
{% endraw %}

</div>
