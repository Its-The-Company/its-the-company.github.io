---
layout: "default"
title: "Can the iPhone read the order of a person&#x27;s apps from a Screen Time screenshot? (T-12672)"
section: "documents"
description: "On drawn pages it passes. That is not enough to promise it to anybody: no real page has been read."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/screen-time-reading.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/research/screen-time-reading.md</code></span></div><h1>Can the iPhone read the order of a person's apps from a Screen Time screenshot? (T-12672)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-24. Asked by Evan on
#633): "I think it would be helpful
to view your most commonly opened apps." This is step 13 of the build order in the
Home Screen layouts plan, [`pywidget/docs/design/home-layouts-final.md`](home-layouts-final.html), section 7 (T-12395). No button for it is in the
app. The reader is compiled into the app, where it is the only use of Vision, but nothing calls it yet.

## What the page shows: time, not opens

**It shows time.** Screen Time has no number that means "how often this app was opened".

What Apple's own page says (read 2026-12-24, 12:29 AM ET): for one app, iOS keeps three measures. They are the "total activity
time for this application", "the number of pickups made directly to the application" and "the number of notifications made by
the application" ([DeviceActivityData.ApplicationActivity](https://developer.apple.com/documentation/deviceactivity/deviceactivitydata/applicationactivity),
saved in `research/inbound/apple/`). None of the three is opens. That page is about what developers may ask iOS for, not about the
screen in Settings.

What I remember of the screen itself, from iOS versions before 27. **Not checked on iOS 27**, and Apple's help pages for
users are closed to us:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What the page shows: time, not opens, scrolls sideways" style="--tw:960px" markdown="1">

| Part, from the top | What it lists | Is it an order of apps? |
|---|---|---|
| Daily average, a chart, three kinds of app with their times | Times, but for kinds ("Social"), not apps | No |
| Most Used | An app or a website on each row, with its **time**, the longest first. A button changes the rows to kinds | **Yes, by time** |
| Pickups | How often the phone was picked up, and the apps used first after it, each with a **count** | No. A pickup is the first app after the phone was lying still; every later open is missing |
| Notifications | Apps with a **count** of notifications | No |

</div>


**So, a rule for every text we write:** from this picture nothing may say "opened N times", "most opened" or "opens". It gives an
order by time. The honest words are "Sorted by your Screen Time". Evan asked for the most commonly *opened* apps; time is
near that but not the same. A video app can lead by time with one open a day, and an app opened thirty times for a
few seconds can be far down.

## How it is read

`pywidget/ios/App/Layouts/ScreenTimeRead.swift`. Vision, Apple's own text reader, finds the text on the phone. Then one rule
picks the apps: a row is a name with a **length of time** of its own, and the names stand in one column. The rule goes by
the page's shape and not by its headings, so it needs no word list for each language; iOS's own formatter gives it "Std."
and "時間". A plain count is no time, so Pickups and Notifications give nothing. Fewer than three rows, or times that
don't go down, give nothing at all.

It keeps nothing and sends nothing: a list of names comes back, with no number in it, and the picture is let go.

## How it was tested

Pages drawn in code (`pywidget/ios/Tests/ScreenTimePictures.swift`), with made-up or plain names and plain coloured squares
for icons. Each is drawn for the iPhone 17e and SE, in light and dark: the list, the page as it opens, long names cut
short, half scrolled, scrolled down to the counts, the time at the end of the line, German, and Japanese. Four more
pictures are no list of apps: kinds of app, a podcast queue, names with counts, an empty page. Sixteen others were **kept
aside** while the rule was made and first run when it was finished: other names, two larger iPhones, French.

A name counts as read only when every letter is right. A curly ’ and a straight ' count as the same, since Vision gives the
straight one for both. A cut name counts when it is right up to its dots.

**To run it:** the pictures are read only by a script on the Mac, by hand, without Xcode. From the repository's root:

```
swiftc -O -swift-version 6 -parse-as-library -o /tmp/screen_time_read pywidget/ios/App/Layouts/ScreenTimeRead.swift \
  pywidget/ios/Tests/ScreenTimePictures.swift pywidget/ios/scripts/screen_time_read_check.swift
/tmp/screen_time_read            # the 36 pictures
/tmp/screen_time_read --aside    # the 16 kept aside
```

It ends with an error when the mark isn't met. The first picture after a build can take minutes. No test of the app reads
a picture: `ScreenTimeReadTests` checks the rule and the scoring alone, on lines set by hand, so it stays quick.

## Result

**On drawn pages it passes. That is not enough to promise it to anybody: no real page has been read.**

Mac mini, macOS 27.0.1, 2026-12-24, about 1:12 AM ET. The mark is 9 names in 10, in order, and nothing else taken as an app.
One small change to the rule came later ("Lim" is a name and not 11 minutes, below); the pictures have not been read again since.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Result, scrolls sideways" data-n="2 4 5 6" style="--tw:828px" markdown="1">

| Pictures | Names to read | Read | Wrong | Missed | Something else taken as an app | Order |
|---|---|---|---|---|---|---|
| 32 the rule was made with, and 4 that are no list of apps | 268 | **260 (97%)** | 4 | 4 | 0 | right on every one |
| 16 kept aside | 178 | **177 (99%)** | 0 | 1 | 0 | right on every one |

</div>


How it got there, so that nobody reads more into it:

- The first run read 193 of 268. Vision reads a very short bar in front of a time as a dot ("• 9m"), and the rule didn't know
  that. Three changes to the rule and Vision's language correction made it 260.
- That ’ and ' count as the same was decided after the first run too. Without it the figures are 256 of 268, and 173 of 178
  on the pictures kept aside: "Grandmother’s Kitchen…" and "Carnet d’été", on four pictures each. Both still pass.
- The kept-aside pictures first came back with 177 read and **2 marked as something else**. Both were the first row, showing dimly
  through the bar at the top, read rightly and in its place; my list of what the picture shows had left it out. I
  corrected that list, not the rule, and ran them again.
- 5 of the 36 pictures are under 9 in 10 on their own, each by one name of four to nine. My check first asked for 9 in 10 on
  every picture. After the second run (257 of 268) I changed it to all the names together, since one name of four already
  fails a picture. By the stricter reading the 36 don't pass, and the 16 kept aside do.

**What it gets wrong.** A name of one letter ("Q") was missed on 4 of the pictures that show it, and one of two letters
("Ab") on 1. "Übungsheft" lost its dots on the SE twice, and "音の箱" its last sign twice. A table of known names (T-11548) could mend
the wrong ones. A missed one leaves a gap that nobody is told about.

**What a drawn picture does not prove:**

- That iOS 27 draws the page this way. I drew it from memory. If names and times stand differently, the rule can fail whole.
- That the iPhone's Vision reads as the Mac's does, or how long it takes. On this busy Mac a new build's first picture took one and a half
  to nearly five minutes, and each later one about a second. The phone's first read must be timed.
- Real icons, which carry words and faces, and real app names. Only plain letters and numbers were drawn in icons.
- Very large text sizes, bold text, and languages written from right to left. Not tried.

**What the rule can't tell, known now:** the same list turned to kinds of app is recognised in English only; in another
language the kinds would be taken for apps. A page of something else with names and falling times would be read as if it
were Screen Time. An app named like a website, all in small letters, is left out with the websites. Vision can read a 1 as an l
and a 0 as an o, so the rule takes one such letter for a digit: an app called "Im" would be read as one minute and left out.
Two or more such letters together, with no real digit in the text, are a name ("Lim"). The cost: "11m" read wholly as letters
is taken for a name, and that row is lost.

**So:** no button and no promise until the phone run below passes. If it does, the list must be shown for the person to
correct before anything uses it, and its words are "Sorted by your Screen Time", never "opened".

Not run: anything on a Simulator or an iPhone. `ScreenTimeReadTests` goes with the merge's check;
built with swiftc on the Mac, its ten tests pass (2:20 AM ET). Two more tests, which read
the pictures inside XCTest, never finished: the one try that was let run hit its 20-minute limit in the first picture.
Nobody looked at what it was doing then. In a second try, stopped after two minutes, Vision was still preparing its model
for this Mac's chip. Both tests were taken out, so the figures above come from the script alone.

## Owed: one real page, on the company iPhone

The iPhone SE (3rd generation, iOS 27). **Only counts leave the phone, never a name.**

1. **Get the page ready, by hand.** Settings, Screen Time, App & Website Activity on, no passcode. Then open ten or more of
   Apple's own apps for two minutes each, the clearly longest first. With five apps in the list, "9 in 10" says nothing.
2. **Run one new UI test there**, `ScreenTimeRealPageUITests` (not written yet). `project.yml` gives the UI test target
   `App/Layouts/ScreenTimeRead.swift`, as it does `HomeScreenGridTable.swift`, so the test runs the same code and the app
   still has no button. The test opens the page, takes the picture in memory, reads it, and compares what came back with
   the rows' own accessibility labels, also in memory. It does this at the top of the list, scrolled by half a row, and
   once in dark.
3. **What it prints:** rows shown, read, wrong, missed, extra, in order or not, and the seconds of the first and second read. And two facts about the page: does the time
   stand under the name or at the end of the line, and does any row show a count of opens (we expect none).
4. **What must not leak a name.** No attachment and no saved file. Rows are found by their place, never by their label, since
   Xcode writes labels it looks for into its log. Failure messages carry counts only. Automatic screenshots and the screen
   recording are switched off for this run: `systemAttachmentLifetime` set to `keepNever` in the scheme's test action (from
   memory; a dry run on the Simulator must show an empty result bundle first). The result bundle stays in the task's folder, is searched for the ten names on that phone before anything is copied, and is deleted
   after the counts are written down.
5. **If the rows have no labels,** a person takes one screenshot, the test reads it from Photos, and the person counts by eye
   on the phone. The screenshot stays there and is deleted there.
6. **If the real page looks different from the drawn one,** the drawing and the rule are changed first, and this is run again.

It needs a free half hour on that phone and an Xcode run, so it was not done tonight.
{% endraw %}

</div>
