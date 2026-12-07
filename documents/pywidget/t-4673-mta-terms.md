---
layout: "default"
title: "The MTA&#x27;s data feed terms, read for Day phases (T-4673; plan ops/plans/T-4672-showcase-premades.md s4.4)"
section: "documents"
description: "T-4673 stops at the terms (plan s4.4 item 4). Nothing in the build may fetch a feed from an MTA host. The"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/t-4673-mta-terms.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 41 · Tue Dec 1</span><span><code>pywidget/docs/research/T-4673-mta-terms.md</code></span></div><h1>The MTA's data feed terms, read for Day phases (T-4673; plan ops/plans/T-4672-showcase-premades.md s4.4)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-01 ET. Pages saved under research/inbound/mta/ (sources.md lists URL and time); quotes cite
research/inbound/mta/mta-developer-terms.txt by line (`dft:N`). Read before any fetch of a feed, as s4.4 item 1 asks.
No feed was fetched.

## The row (shape of L16's verdict table)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The row (shape of L16&#x27;s verdict table), scrolls sideways" style="--tw:2240px" markdown="1">

| Widget | Source | Terms quote (file:line) | Commercial use | Cost | Key | Verdict |
|---|---|---|---|---|---|---|
| Day phases, transit view (B and D at 125 St and 34 St-Herald Sq) | **MTA subway GTFS-realtime feed**, fetched by the phone (plan s4.3: widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> first, app lane as fallback) | dft:6 "This agreement authorizes you to download and host the data on a non-MTA server (maintained by you or a third party) and to make the data available to others who will access that non-MTA server." dft:7 and dft:11 "MTA prohibits the development of an app that would make the data available to others directly from MTA's server(s)." dft:9-10 "you will provide that the MTA data feed is available to others only from a non-MTA server ... download and store the MTA data feed on a non-MTA server which users of your app will access". dft:14 a lag of more than 1 minute must be stated to the user. dft:15 "You will not state or imply that the data is accurate, complete, or timely." dft:12 nothing may imply the app is licensed by the MTA. dft:20-21 the developer must read the MTA's "requirements for when you need a license" (that page is not linked from the terms and was not read). dft:30 the MTA may change the terms at any time. | Not forbidden by the feed terms (dft:8: "provided without charge to users who agree") | 0 for the feed; a server of our own is not 0 | None named for subway feeds (the developers page names an account and key for Bus Time only) | **No-go for the design in s4.3.** Every path there has the phone read the MTA's server directly, which dft:7, 9-11 forbid. The terms allow it only through a server the company runs (or a third party runs for it), which ADR-001 excludes ("No account, no server") and which costs money: **gate 3, the Investors' call**, as L16 already found for MET Norway's proxy ceiling. Stop and ask (s4.4 item 4). |

</div>


## What follows

1. **T-4673 stops at the terms** (plan s4.4 item 4). Nothing in the build may fetch a feed from an MTA host. The
   transit view, the decoder and the widget-lane binary `net.get` line all wait on the answer.
2. **The question for Ines, to put to the Investors**: (a) run a small relay of our own that downloads the feed and
   serves it to the app (hosting, money, a sign-up: theirs to approve, and the privacy line changes); (b) ship Day
   phases in 1.0 with Today and Night only and no transit view; or (c) drop the transit phases until a city with
   open, direct-to-device terms is chosen. My view: (b) for 1.0. It builds now on code we have and keeps the
   phase plan, the Page and the Night view; (a) is a product decision with a running cost, and #278 asked for
   transit, so the Investors should hear it plainly rather than find it later.
3. **If (a) is chosen**, before any build: the license-requirements page of dft:20 is found and read; the lag line
   of dft:14 goes on the face whenever the relay's copy is older than 1 minute (it always will be in a widget, so
   in practice always); the "Updated 7:31 AM" line and a "Data from the MTA, through PyWidget's server" credit
   (dft:13, 16) replace any MTA-sourced wording; s4.3's "never live" rule already matches dft:15.
4. **The site terms** (https://www.mta.info/terms-and-conditions) grant use of the web site "for your non-commercial
   personal use" and say "Any commercial use is prohibited." They govern the web pages, not the feeds, but they
   apply to the company's own reads of www.mta.info. The three pages here were read to comply with the feed terms;
   any further read of www.mta.info (the license-requirements page, say) should wait for a person's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> on
   whether it fits that grant. The static GTFS files sit on rrgtfsfeeds.s3.amazonaws.com and were not touched.
5. **No terms_guard rule yet.** The feed terms do not bar the company's tools from downloading a feed to our own
   storage (dft:6); they bar the app from reading the MTA directly, which terms_guard cannot see. The rule s4.4
   item 2 asks for is written with the answer to item 2 above, so it encodes the chosen path (for (a), the relay
   host only; for (b) or (c), the feed hosts closed to every company tool), and goes to Odalys for review.

## The licensing page (read once 2026-12-06, #420 c7327279928)

Pernille, 2026-12-06 7:23 PM ET. https://www.mta.info/doing-business-with-us/licensing-program, the page the developers
page links as "apply for a license" (research/inbound/mta/mta-developers.html line 753) and the only page dft:20 can
mean. Saved as research/inbound/mta/mta-licensing-program.html, quoted by line from its text copy (`lic:N`).

- The developers page, read 12-01 (line 753-754): "Our data feeds are free to use. But to use our logos, maps, symbols
  or other intellectual property, you need to apply for a license." and "If an MTA-approved mobile application is
  provided to the public free of charge, the MTA requires a license but will not charge a license fee for the use of
  our intellectual property. Commercial and ad-sponsored applications may be charged a license fee."
- lic:7 names as MTA IP "registered trademarks like the MTA symbol, the MetroCard and the NYC subway route symbols".
  lic:8 lists the categories, among them "Station names (NYCT, MTA Bus, LIRR, MNR)", "Maps" and "NYCT subway route
  indicators". lic:10 "The MTA charges a fee for the use of its intellectual property." lic:8 and lic:13: a licence is
  asked for by email to the MTA or its licensing agent.

What follows for Day phases:

1. **The build draws no MTA symbol.** No route bullets (the coloured circles are "route indicators", lic:8), no MTA
   colours, no map, no MTA logo. The line is plain text in our own type ("B", "D"), as the feed's `route_id` gives it.
2. **Station names are listed as IP (lic:8).** A test build on the Mac mini and the Simulator shows "125 St" and
   "34 St-Herald Sq", which is not distribution. Whether a shipped Day phases showing station names (or the person's
   own label for a stop) needs an MTA licence, and whether PyWidget, a paid app, would be charged (developers page line
   754), is a release-time question for the Investors (gate 3 money, and only they may contact the MTA: no outreach).
   My reading, not a lawyer's: a person typing their own label for their stop is safer than a bundled station list.
3. **Nothing here blocks the test relay**, which #420 c7327123218 already allows: it serves only the person's own
   Simulator and Mac mini Wi-Fi, and nothing is published.
{% endraw %}

</div>
