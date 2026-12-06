---
layout: "default"
title: "Home Screen planner: plan (T-7483)"
section: "documents"
description: "Help people lay out their whole Home Screen and Lock Screen, not just build one widget. Preset layout styles (many folders or few; large widgets centred, small ones side by side, or a cascade), a live preview like the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/home-screen-planner.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/home-screen-planner.md</code></span></div><h1>Home Screen planner: plan (T-7483)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Investor an Investor, Plan mode on #325: the idea at 1:55 AM ET 12-06 (c7453316915), the questions at 1:59 AM
(c7453353147), the answers at 2:07 AM (c7453458363).

## The goal
Help people lay out their whole Home Screen and Lock Screen, not just build one widget. Preset layout styles (many
folders or few; large widgets centred, small ones side by side, or a cascade), a live preview like the Builder's,
swaps for widgets, app icons and shortcuts, suggestions, and several pages. Reluctance to rearrange a Home Screen keeps
people from widget apps, so this could draw in people who would never look for a widget builder.

## What the answers decided
- **Research first** (Q1 A): Wrenna writes a findings page before any build plan, on **Fable 5.2** (the standing
  Fable rule, log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md 11-30 2:22 PM and 5:02 PM; never 5.1), at the effort the work needs.
- **In 1.0** (Q2 A), beside the Builder and Pages, **but below them in priority** for now. The research gives a time
  estimate for each way of doing it; the Investors use those to decide the timeline.
- **The full planner** (Q3 C): presets, swaps, suggestions, several pages.
- **App usage data** (Q4): to be investigated. Simple, efficient and elegant; ideally no clumsy screenshot step.
- **Where it lives in the app** (Q5): to be investigated (its own tab, inside the Builder, or elsewhere).

## Steps
1. **T-7483, research (Wrenna, Fable 5.2):** writes ops/plans/T-7483-home-screen-planner-research.md. It answers:
   - what iOS lets an app do to the Home Screen and Lock Screen, and to wallpapers, including Shortcuts and Focus
     filters, Lock Screen widgets, Control Center controls, configuration profiles, and anything Apple reserves;
   - app usage data, in four groups: what an app may read on its own; what it may read once the person allows it
     (Screen Time / Family Controls / DeviceActivity, and Apple's rules for that entitlement); what the person can
     export by hand; what is never allowed;
   - the "paint by number" guide wallpaper (one image per page) and any simpler or more automatic route;
   - where the planner fits in the app, and how it shares the Builder's preview;
   - whether it is worth building, as an app marketer would judge it: who it draws in, what other apps do, and other
     ways to reach people who would not look for a widget builder;
   - **a time estimate for each workable approach**, so the Investors can decide the timeline.
   Apple's pages are read one page at a time under the 10-26 ruling and saved in research/inbound/; nothing needs a
   sign-in.
2. **The build plan:** when the findings are in, the company posts them on #325 with any questions they raise. Once
   the Investors pick an approach, the build steps go on the board as one feature of the app, below the Builder and
   Pages.

## Risks
- iOS lets no app read or rearrange another app's icons or the Home Screen itself; the research may show the guide
  wallpaper and preview are as far as a store app can go.
- Screen Time data is limited by Apple's privacy rules: an app sees usage only inside Apple's own report views and
  may not export it. A planner built on it may have to suggest a layout without seeing the numbers itself.
- Adding it to 1.0 adds weeks; the estimates are there so the Investors can weigh that.

## Left out for now
- Building anything before the findings are in and the Investors have chosen.
- Anything that needs a private API, a jailbreak or a profile that would fail App Review.
{% endraw %}

</div>
