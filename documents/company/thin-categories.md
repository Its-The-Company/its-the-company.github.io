---
layout: "default"
title: "Features to add where work runs thin (T-7532)"
section: "documents"
description: "For the Investors&#x27; approve: nothing here is added to the board before it."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/thin-categories.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/thin-categories.md</code></span></div><h1>Features to add where work runs thin (T-7532)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
For the Investors' approve: nothing here is added to the board before it.


Ines, Sunday 2026-12-06, 12:19 PM ET. Asked for by an Investor on #325 (c7461202459, c7461367102): flag each work
category that is low on runnable features but still has room to improve, with the features we recommend; answer
Q5 A, a list for your approve. Plan: [`ops/plans/equal-accounts-full-speed.md`](equal-accounts-full-speed.html), item 5.

How I checked: `python3 tools/areas.py show` at 11d3b025de, then every open step's status and wait on the board.
A step marked waiting (on an iPhone check, an Investor issue or an upload) is counted as open but not runnable.
What each category still lacks was read against the build brief (`ops/plans/pywidget/build-brief.md`), the plan's
<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span> notes of 11-13 to 11-15 (1.0, 1.1 and "Maybe later"), ADR-003 and `creative/approved.md`, and checked in the
app's code at the same commit, so nothing below is already built.

## Which categories are thin


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Which categories are thin, scrolls sideways" data-n="4" style="--tw:814px" markdown="1">

| Category (account) | Open steps | Runnable now | Thin? |
| --- | --- | --- | --- |
| Foundations (main) | 4 | 0: all marked waiting on #422, the iPhone checks | Yes |
| Python in the app and packages (b) | 1 | 1: measure the download size | Yes |
| Settings and Pro (b, part of Gallery, Settings and Pro) | 1 | 1: one large-text test | Yes |
| Accessibility (b, same category) | 2 | 0: the real-iPhone checks are held until near release (Evan, #422 part E) | Yes |
| A person's own widgets (b, part of the editor) | 2 | 2 | Yes |
| TestFlight and the App Store page (main) | 14 | 8: seven test-widget steps and the missing app pictures | No |
| Pages (main) | 5 | 5 | No |
| Widgets on the Home Screen (main), the Builder (a), the editor, premades, running scripts (b) | 14 to 53 each | most | No |

</div>


Why the "No" rows are skipped:
- **Release.** It has 8 runnable steps. The rest is the store page, launch posts and the App Store Connect card,
  which you hold until launch is near (#428, #90). Adding store work now would go against that hold.
- **Pages.** 5 runnable steps, and the work is on the path to the release date (buttons, run-a-function). New
  Pages features would compete with it rather than fill idle time.
- **The rest** have far more runnable steps than sessions.

## The features we recommend

Estimates are in slot days (one session's working day) with a range, mine, not yet checked by the engineer who
would build them. Nothing here spends money, adds a server or account, touches a banned area, or adds a new look:
each screen uses the approved Paper and Studio structure (#291) and the approved voice (#141).

### Foundations (main account)

1. **Back up every project to one file, and bring a backup back.** One button writes all of a person's projects
   into a single file they save in Files; opening that file restores them, keeping each project's ID and skipping
   ones already there.
   Why: 1.0 has no sync or account (#288 A), so a lost or replaced phone can take a person's scripts with it. This
   is the plain guard against data loss. It reuses today's one-project export.
   Estimate: 2 slot days (1.5 to 4). Best started after the format 2 manifest step (T-5911) lands.
2. **Open a shared project by tapping its file.** A project file tapped in Files, Mail, Messages or AirDrop opens
   in PyWidget, which shows the outside-code notice (#284 A) before anything runs.
   Why: sharing by file is 1.0's whole way of sharing (#274 A), but today the person must open PyWidget and find
   the file from inside it. The app registers no file type of its own yet.
   Estimate: 2 slot days (1 to 4).

Considered and not proposed: a PyWidget folder in the Files app that edits in place (the brief's wish). Files
changed outside the app would skip the manifest and ID checks, which is a data-loss risk; the backup above gives
most of the value safely.

### Python in the app and packages (b account)

1. **A plain answer when an import fails.** When a script imports a package PyWidget doesn't have (numpy is the
   likely first), the console says so in one sentence, says whether it can be added from a file, and opens
   Settings > Packages.
   Why: 1.0 ships no native packages (ADR-003; #77 unanswered), so many people's first script will hit this. The
   brief asks for clear "not supported on iOS" messages, and ADR-003's "needs native code" message is not built.
   Estimate: 1.5 slot days (1 to 3).
2. **See what's included.** Settings > Packages lists every package that comes with the app, with its version and
   one line on what it is for, next to the ones the person installed.
   Why: today that screen shows only installed packages; the bundled list lives in Acknowledgements as licences.
   The brief asks for a package browser.
   Estimate: 1.5 slot days (1 to 2.5).

### Settings and Pro (b account)

1. **Make your own editor theme.** Start from any built-in theme and change its font, size and colours, with
   light and dark set separately. It sits inside Pro's themes; the Pro screen's approved words do not change.
   Why: your #291 answer said people can customize fonts, sizes and colours as specifically as they like, light
   and dark separately. Settings today offers a choice of four fixed themes. No new built-in theme is added,
   so no new look needs approving.
   Estimate: 4 slot days (3 to 7).
2. **Editor preferences.** Indent width (2 or 4 spaces) and line numbers on or off.
   Why: the editor fixes both today (4 spaces, numbers always on); code pasted from the web is often 2-space.
   Estimate: 1 slot day (0.5 to 2).

### Accessibility (b account)

1. **VoiceOver says how a run ended.** "Finished", "Stopped", or "Error on line 12: NameError", spoken when a run
   ends.
   Why: today a VoiceOver user has to search the console to learn whether their script worked.
   Estimate: 1 slot day (0.5 to 2).
2. **A person's own widget gets VoiceOver words.** Saving a script as a widget shows what VoiceOver will read on
   the Home Screen, warns when it will read nothing, and lets the person type a short description.
   Why: premades already set these words; a person's own widget only has them if they know the Python call. The
   same check already exists for widget buttons.
   Estimate: 2 slot days (1 to 3).

### A person's own widgets (b account)

1. **One script, many widgets.** A Parameter field in Edit Widget passes a word or number to the script, so one
   weather script can be placed twice for two cities. Scriptable offers the same field [recall, unverified].
   Why: today each placed widget can only choose which widget it shows, so a second city means a second script.
   Estimate: 3 slot days (2 to 6); each placed copy needs its own drawing.
2. **See your widget's last runs.** From a widget's project, the last few runs' output and errors, with times.
   Why: the run logs are only in Developer mode, which App Store copies don't have, so a person whose widget shows
   old data cannot see why. It must link to, not repeat, T-4182's failing-widget card.
   Estimate: 2 slot days (1 to 3).

## What it adds up to

Ten features, 20 slot days (12.5 to 36.5): main 4 (2.5 to 8), b 16 (10 to 28.5). Most would run in sessions
that are idle today, though each needs the build machine for its tests. No release date is estimated here: you
are not targeting one (an Investor #325 c7427682106). Once you approve, I add the approved ones to the board as
steps of their categories' features, each with its own estimate.

What would make this wrong: the #422 checks come back and Foundations has plenty of runnable work again; the
estimates are mine and Idris may size them higher; a category I called not thin runs dry first.
{% endraw %}

</div>
