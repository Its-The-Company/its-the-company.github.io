---
layout: "default"
title: "Train times in a widget, read straight from the phone (T-11923)"
section: "documents"
description: "Wrenna, December 22, 2026. Pages read 7:26 to 7:43 AM ET, one at a time, signed out. Asked by Evan on #605 (7:14 AM ET): &quot;A pre-made Component that shows ANY train times is in scope if this can be done safely, but not a\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/archive/market-research/' | relative_url }}">← Market research, Day 1 and 2</a><a href="{{ '/documents/research/train-times.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 62 · Tue Dec 22</span><span><code>research/train-times.md</code></span></div><h1>Train times in a widget, read straight from the phone (T-11923)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, December 22, 2026. Pages read 7:26 to 7:43 AM ET, one at a time, signed out. Asked by Evan on #605
(7:14 AM ET): "A pre-made Component that shows ANY train times is in scope if this can be done safely, but not a
2-stop component."

The question: can a widget's own Python, on the phone, read public train times with no server of ours, for any
station a person picks?

## The answer

- **Not for any station anywhere. Yes for any station on four networks: Boston (MBTA), the San Francisco Bay Area
  (BART), Finland's railways, and Norway.** Each one answers for a single station, lets an app show the times, and needs
  no account and no secret key.
- **New York can't be done this way, so its B and D trains stay out.** The MTA (subway, LIRR and Metro-North) and
  NJ Transit say in writing that an app may not send people to their servers. It has to go through a server of its own.
- **Of the nine US services we were asked about, two work: Boston and the Bay Area.** The others forbid it (four), need
  a key (Chicago, and Washington by a search excerpt), or have no public live times that I found (Amtrak).
- **What a person sees is a timetable with the last delays we read, not live times.** iOS decides when a widget
  updates, typically every 15 to 60 minutes. A tap on the widget's Refresh button asks again.

## The four that work

Read on December 22, 2026; the time (AM ET) is in the last column.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The four that work, scrolls sideways" style="--tw:2014px" markdown="1">

| Network | What one request gives | Key | May an app show it | Credit | Request limit | Read |
|---|---|---|---|---|---|---|
| **Boston, MBTA**: subway and commuter rail | JSON: one station's timetable for the hours we ask, with the live predictions added ([V3 API](https://www.mbta.com/developers/v3-api)) | None needed | Yes: "non-exclusive, limited, and revocable rights to use, reproduce, and redistribute the Data" ([licence](https://cdn.mbta.com/sites/default/files/2023-08/mbta-massdot-develop-license-agreement.pdf)). Using the data accepts the licence | "Clearly acknowledge MassDOT as the provider of the Data", but "Not reproduce or use MassDOT or any of its agencies or authorities logos or trademarks in connection with the Data" | "Requests made without an API key are limited to 20 requests per minute" ([page](https://www.mbta.com/developers/v3-api/best-practices)). It doesn't say whether that is for each phone | 7:26, 7:27 |
| **Bay Area, BART** | JSON: the next trains in minutes, with track, delay and cancellations; its sample shows three for each destination ([etd](https://api.bart.gov/docs/etd/etd.aspx)). A second request gives the station's timetable for the day ([stnsched](https://api.bart.gov/docs/sched/stnsched.aspx)) | One public key, printed for everyone on [its page](https://www.bart.gov/schedules/developers/api). It can change | Yes: "non-exclusive, limited and revocable rights to use, reproduce, and redistribute BART Data" ([licence](https://www.bart.gov/dla)). Using the data accepts it | "Give us a shout out or a link back", but "BART trademarks and copyrighted materials, including any confusingly similar variants, may not be used in association with Data" | No number: "don't hog community resources" | 7:26, 7:32 |
| **Finland, Fintraffic**: trains, for one station | JSON: the next trains, with track and cancellations, and an estimate once a train is under way ([railway page](https://www.digitraffic.fi/rautatieliikenne/), in Finnish) | None | Yes, "even commercially" ([terms](https://digitraffic.fi/en/terms-of-service)) | "Source: Fintraffic / digitraffic.fi, license CC 4.0 BY", with a link to the licence | 60 a minute for each internet address; more if the app names itself ([page](https://www.digitraffic.fi/en/support/instructions)) | 7:29, 7:34 |
| **Norway, Entur**: every stop in the country | JSON: a departure board with "real-time information, regardless of transport mode or operator" ([page](https://developer.entur.no/docs/open-services/journey-planner)). It is asked with POST, not GET | None, but every request must name the app | Yes: "free reuse for any purpose, including commercial use" ([terms](https://developer.entur.no/terms-of-service)) | "Inneholder data under Norsk lisens for offentlige data (NLOD) tilgjengeliggjort av Entur AS", with a link | 1,000 a minute for an app that names itself ([page](https://developer.entur.no/docs/open-services/journey-planner/rate-limiting)). Read strictly, all our phones share it | 7:30, 7:32 |

</div>


None of the four limits which countries the app is sold in. Finland and Norway allow commercial use in so many words;
Boston's and the Bay Area's licences don't mention it either way.

Boston also has [guidelines for showing its times](https://www.mbta.com/developers/real-time-display-guidelines) (7:27). For
commuter rail, clock times. "For Subway only, if a countdown is not available, show headways", such as "Every 8–13 min",
and not a list of planned times. So Boston needs two looks: one for commuter rail and one for the subway.

## The others, and why not at launch


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The others, and why not at launch, scrolls sideways" style="--tw:818px" markdown="1">

| Service | Why not now | Read |
|---|---|---|
| **MTA subway, LIRR, Metro-North** (GTFS Realtime, no key) | Forbidden from a phone: "MTA prohibits the development of an app that would make the data available to others directly from MTA's server(s)." ([terms](https://www.mta.info/developers/terms-and-conditions); our verdict of December 1: [`pywidget/docs/research/T-4673-mta-terms.md`](../pywidget/t-4673-mta-terms.html)) | Our copy of December 1 |
| **NJ Transit** (account) | Forbidden from a phone, in nearly the same words, and "not to be relied on for any commercial purposes" ([terms](https://developer.njtransit.com/terms/)) | 7:28 |
| **Chicago, CTA** (JSON) | "You must first get a key", and one key's 50,000 requests a day would have to serve all our phones together ([page](https://www.transitchicago.com/developers/traintracker/), [terms](https://www.transitchicago.com/developers/terms)). A key inside the app is not safe | 7:28 |
| **Washington, WMATA** | Its [licence page](https://developer.wmata.com/license) was refused to our reader, so its terms are unread. Search excerpt: a key is needed | Not read |
| **Amtrak** | Its [terms page](https://www.amtrak.com/planning-booking/policies/web-notices-terms-of-use.html) refused our reader. A search found no public live times from Amtrak | Not read |
| **Philadelphia, SEPTA** (JSON, no key) | It answers for one Regional Rail station ([API](https://api.septa.org/apidoc.json)). The [licence](https://wwww.septa.org/license-agreement/) names only its "Open Data Portal", and we would have to cover any claim against SEPTA that comes from our use. An Investor's choice, so later | 7:32 |
| **Minneapolis, Metro Transit** (JSON, no key) | It answers for one stop, but it is "beta, subject to change" ([API](https://svc.metrotransit.org/swagger)) and its [developer page](https://svc.metrotransit.org/index.html) gives no licence | 7:40, 7:41 |
| **Britain, National Rail** | An account on the Rail Data Marketplace, and terms to accept there ([page](https://www.nationalrail.co.uk/developers/darwin-data-feeds)) | 7:30 |
| **London, TfL** | Its [terms page](https://tfl.gov.uk/corporate/terms-and-conditions/transport-data-service) refused our reader. Search excerpts say it answers without a key at 50 requests a minute, so it is worth an Investor opening that page | Not read |
| **Germany, Deutsche Bahn** | An account that Deutsche Bahn has to switch on; the service is only for registered users, who keep its contents confidential ([terms](https://developers.deutschebahn.com/db-api-marketplace/apis/nutzungsbedingungen), in German) | 7:33 |
| **France, SNCF** (GTFS Realtime, no key, open licence) | One file for the whole country, only trains running in the next 60 minutes, with codes in place of station names ([page](https://www.data.gouv.fr/datasets/horaires-sncf), in French) | 7:30 |
| **Spain, Renfe** (GTFS Realtime, also as JSON, no key) | Commercial use is allowed with a credit ([licence](https://data.renfe.com/legal), in Spanish), but it is one file for each kind of train ([suburban](https://data.renfe.com/dataset/horarios-viaje-cercanias)) and the names come from other files | 7:41 |
| **Ireland, Irish Rail** (XML, no key) | It gives a station's trains for the next 90 minutes, but the [page](https://api.irishrail.ie/realtime/) gives no licence | 7:40 |
| **Vienna, Wiener Linien** (no key) | Open, commercial use allowed: "Ein API-Key ist nicht nötig" ([page](https://www.wienerlinien.at/open-data), in German). I have not read its technical document. **The first to add after the four** | 7:33 |
| **Hong Kong, MTR** (JSON, no key) | Commercial use is allowed with a credit and the same promise to cover claims ([terms](https://data.gov.hk/en/terms-and-conditions)), but its samples hold trains only 1 to 4 minutes away ([spec](https://opendata.mtr.com.hk/doc/Next_Train_API_Spec_v1.7.pdf)). Too short for a widget | 7:33 |
| **Japan, ODPT** | The [page](https://developer.odpt.org/) shows nothing without running its scripts. Search excerpt: an account and a token are needed | Not readable |
| **Belgium, iRail; Switzerland, transport.opendata.ch and search.ch** | Run by others, not the railways. [iRail](https://docs.irail.be/) says it "will likely need stricter rate limits"; the [Swiss one](https://transport.opendata.ch/docs.html) "is shared by thousands of applications" | 7:34 |

</div>


Two shortcuts that don't work:

- **Apple's own maps.** Apple's SDK says its transit option is "Only supported for ETA calculations" (iOS 27.1, MapKit's
  `MKDirectionsTypes.h`), so it gives a travel time and no departures.
- **A list of the world's feeds.** The Mobility Database marks which feeds need a key
  ([its description](https://raw.githubusercontent.com/MobilityData/mobility-database-catalogs/main/README.md), 7:35). Its site
  refuses automated reads of the list itself, so I have no worldwide count. No key also doesn't mean an app is allowed: the
  MTA needs none.

## Sizes, beside what one widget run may hold

Our limits, read in the code today:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Sizes, beside what one widget run may hold, scrolls sideways" style="--tw:960px" markdown="1">

| | PyWidget runs the widget's Python (every build) | The widget runs it itself (our test builds only) |
|---|---|---|
| Time for the whole run, the request included | 5 seconds; 25 for all widgets together in the background | 2 seconds |
| Largest answer, unpacked | 1 MiB (10 MiB through `pywidget.http`) | 256 KiB |
| Requests in one run | 3, and 144 a day for each widget | 1 |
| What it may keep between runs | 32 KiB in the widget's own file, and the last good answers `feed.get` got | Reads the file, can't write either |

</div>


Code: `BridgeLimits.swift`, `BackgroundBatch.swift`, `ExtensionLane.swift`, `LaneGuard.swift`, `NetFetch.swift`,
`pywidget/feed.py`, `bound.py`. A widget may ask any public https address, except the ones a service's own file refuses;
the MTA's are refused there already.

The weather widget already asks a service straight from the phone (`pywidget/widgets/premade/weather.py`): it names PyWidget
in the request, asks at most once an hour, waits longer when it is refused, and keeps the last answer. **Trains can't use its
helper, `feed.on_terms`.** That one waits at least 6 to 14 minutes between asks, so a tap on Refresh would redraw old times.
Day phases' helper, `feed.get`, fits: it asks again once the last answer is a minute old, and keeps that answer for when the
next ask fails. It has two gaps to close (pieces 5 and 19): it doesn't remember a refusal, and it can't POST, which Norway
needs.

What I measured, and what the publishers say:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Sizes, beside what one widget run may hold, scrolls sideways" style="--tw:960px" markdown="1">

| What | Size | Fits |
|---|---|---|
| **Finland, live**: Helsinki's next 20 trains, my one sample (7:43 AM ET, 2:43 PM in Helsinki) | 242,862 bytes; 8,774 when packed for sending. Read in under 3 ms with 0.8 MiB of memory on this Mac | Yes. 1 MiB holds about 86 trains, 256 KiB about 21 |
| What the widget would keep of it | 1,601 bytes for the 20 trains | Yes |
| **A raw city feed**, for scale: 10 saved reads of one New York feed (the B, D, F and M lines) | 60,174 to 190,053 bytes. Read by our own Python in 8 to 29 ms, with at most 0.7 MiB | Yes, but the terms forbid it |
| The timetable that feed needs for its names | 5,606,305 bytes packed, 43 MB unpacked | No |
| **France, whole country**, the publisher's figures | 457.1 KB, and a 4.6 MB packed timetable for the names | The first yes, the second no |
| **Station list**, inside the app | Our city list has 7,342 cities at 37 bytes each. 2,000 stations would be about 74 KB | Yes |

</div>


Helsinki is a busy station: those 20 trains covered only 29 minutes. Two hours there would be close to the 1 MiB limit.
I did not measure Boston, the Bay Area or Norway: the task allowed one sample, and Boston's and the Bay Area's
licences are accepted by using the data, which is for the Investors.

## The format

- Most agencies publish **GTFS Realtime**, a packed format (protobuf). Our own plain-Python reader for it exists:
  about 130 lines in `pywidget/relay/subway_relay.py`, written from the public description, with no code copied. So the
  format is not the obstacle.
- **The names are the obstacle.** A feed holds codes. The reference says of a stop's code: "Must be the same as in stops.txt
  in the corresponding GTFS feed" ([page](https://gtfs.org/documentation/realtime/reference/), 7:31). So a raw feed also
  needs the big timetable.
- **So use the services that answer in JSON for one station.** All four above do. No feed reader is needed on the phone.

## What "every 15 minutes or so" means for trains

- We never ask iOS for a refresh sooner than 15 minutes, and iOS decides when it comes. Apple: "a daily budget typically
  includes from 40 to 70 refreshes", or "every 15 to 60 minutes" ([page](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date);
  our copy of October 26, in [`pywidget/docs/research/L2-refresh-budget.md`](../pywidget/l2-refresh-budget.html)). Overnight, or for a widget nobody looks at, it can be longer.
- A delay announced after the last read doesn't show until the next one. So the widget must never say "live" or "3 min".
- **What it can say honestly:** clock times ("7:42"), "as of 7:31", and "Last read 7:31" once that is old. A train that has
  left makes way for the next one by the clock, with no new read. The Builder has all three pieces today: values that change
  at a set time, the "as of" stamp, and a Refresh button.
- That clock is coarse. Apple asks for changes "at least about 5 minutes apart" (the same page), so at a busy station several
  trains leave the list together.
- **A tap on Refresh runs the widget's Python without opening PyWidget** (seen on the iOS 26 and 27 Simulators, T-4772; not
  measured on iOS 18 to 25). With `feed.get`, that run asks the railway again unless the last answer is under a minute old.
  For the moment before someone leaves home, that tap matters most.
- This is why one answer must hold **hours of trains**. An answer with only the next few minutes goes empty before the
  next refresh. For Boston's subway, "Every 8 to 13 min" fills that gap.
- At the station where a train starts, Finland has no estimate until it leaves. None of the 20 trains in the Helsinki sample
  had one; the track and cancellations are still worth reading.

## The risks, biggest first

1. **Many people will look for their city and not find it, New York first.** The card has to name the four networks before
   anyone adds it. I can't size this: the two pages with US rider counts refused our reader.
2. **Someone trusts an old time and misses a train.** The "as of" time, the old-reading stamp and Refresh are part of the
   Component, not extras. Boston's licence also says "Not misrepresent the Data", so a planned time must not look live.
3. **A network can change or stop at any time.** Boston's and the Bay Area's rights are "revocable", and BART calls the service
   we would use its "Legacy API". With no server, we can only fix that in an app update; until then the widget says it can't
   read the times. BART's newer feed needs no key, and our own reader could read it.
4. **Boston's limit could rule Boston out.** Its 20 requests a minute without a key may be for each phone or for all of us
   together; the page doesn't say. Shared, it would carry about 300 widgets at one request every 15 minutes, and then
   Boston can't ship without a key. Piece 6 settles this as soon as step 0 is answered.
5. **The other limits are shared too.** Norway's 1,000 a minute is about 15,000 widgets, if they spread out. Phones on one carrier
   can share an internet address (general knowledge, not from a page), which matters for Finland's 60.
6. **The names "BART" and "MBTA".** Both US licences bar their trademarks beside the data, and both also want to be credited. An
   Investor should decide the words (step 0).
7. **Privacy.** The phone asks the railway directly, so the railway sees the phone's internet address, the station's code and
   that PyWidget asked, and nothing else about the person. Norway keeps such logs for 14 months. The privacy policy has to
   name the four, as its draft names the weather service.
8. **App Review.** Apple's rule 5.2.2 wants an app "specifically permitted" to use a service, and may ask for proof. The four
   have written permission; Ireland and Minneapolis don't, which is why they are out.

## Recommendation

**Yes: build one pre-made Component, "Train times", for any station on the four networks, and say plainly which four.**
It is safe in the ways that matter: no server, no account, no secret in the app, written permission from each service, and
nothing sent about the person beyond the station they picked. It is not "any train anywhere", and it leaves New York out.
So the question to put to the Investors with this page: **is a Component for these four networks, without New York, worth
building for launch?** Boston alone is 15 of the 20 pieces below; each network after it is one or two more.

**What the first version covers.** Boston first, complete, then the Bay Area, Finland and Norway, each added on its own. If
time runs out, the last network is left out and the Component still ships. If Boston fails its test (piece 6), the Bay Area
goes first with the same pieces. For the station: the next trains with line, destination, clock time, track and
"cancelled"; "as of"; the credit line; and Refresh. No trip planning, no alerts, no buses.

**How a person picks a station.** Add the Component, tap Station, choose the network, type a few letters, choose the
station. It works like Choose a Place does for cities: the list is inside the app, and nothing typed leaves the phone.
"Nearest station" can come later.

**Everyone else.** A service without a key that answers for one station can be read today with a few lines of Python, and
later with the Builder's Web data. Cities that need a key could come later, with each person's own key kept in the
iPhone's Keychain; each city's terms have to be read for that first.

**First, one answer from an Investor (step 0).** Boston's and the Bay Area's licences are accepted by using the data, as
the weather service's were (#365, November 25). Three things to approve:

1. PyWidget may use the four services under their published terms (the four licence links above).
2. The words. Both US licences bar their trademarks beside the data (quoted in the table). May "BART" and "MBTA" appear as
   plain words, or only place names? I suggest place names on the card and in the station search ("Boston", "San Francisco
   Bay Area"), and the agency's name only in the credit line, which both of them ask for. No logos anywhere.
3. The app may name itself in requests to Finland and Norway, as it does to the weather service.

**The build, in pieces of up to 45 minutes.** Pernille has the Python, Idris the iPhone screens, Maren the look and words.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Recommendation, scrolls sideways" data-n="1 3" style="--tw:419px" markdown="1">

| # | Piece | Needs step 0 |
|---|---|---|
| 1 | One checked file for each network: address, limits, credit, and its row here | |
| 2 | One common answer for all networks: line, destination, time, track, cancelled, in the station's own time zone. The rows move on by the clock, in steps of 5 minutes or more | |
| 3 | Boston's commuter rail, from the examples in its documentation: planned and predicted times, added and cancelled trains, after midnight | |
| 4 | Boston's subway, the same way: predicted trains as clock times, then "Every 8 to 13 min" | |
| 5 | The asking: `feed.get` with a wait after a refusal, and a rule that PyWidget runs this Component in our test builds too. There, the widget would run it itself, ask once a run and keep nothing | |
| 6 | **The test that decides Boston:** one station, for real. Is the limit for each phone (compare its `x-ratelimit` headers on two different connections)? How big is an answer, and how many hours does it hold? | Yes |
| 7 | The station list: a tool that reads each network's own list once and writes one small file, with its credits | Yes |
| 8 | "Station" as a new kind of setting in the Builder's file, with its checks | |
| 9 | The station search on the phone, made like the city search | |
| 10 | The Choose a Station screen: network, then name | |
| 11 | The same setting where a Component is set up in the Builder | |
| 12 | The Component at Small, Medium and Large: rows, "as of", Refresh, and where the credit shows at each size | |
| 13 | What it shows when something is wrong: no connection, no more trains today, the railway doesn't answer | |
| 14 | The card's words with the networks named, the help page, and the privacy lines for the Investors | |
| 15 | Proof on the Simulator at each size, then the list for a check on a real iPhone. **Boston can ship here** | Yes |
| 16 | Bay Area, from its examples: next trains, and the day's timetable asked once a day and cut to what the widget draws | |
| 17 | Bay Area for real | Yes |
| 18 | Finland: leave out empty trains, name the far end of a loop line, and one real read at a station in the middle of a line | Yes |
| 19 | Requests by POST that keep the same limits, waits and last good answer as `feed.get` | |
| 20 | Norway, then for real, noting how far ahead its board reaches | Yes |

</div>


Nothing starts before a yes to the question above. After it, the pieces with no "Yes" can start on made-up trains while an
Investor reads the terms. Piece 6 needs none of the others, so it comes first once step 0 is answered. If Boston fails it,
only pieces 3 and 4 are lost: every other piece serves the next network too.

## Not proven

- I have seen a real answer only from Finland. Boston, the Bay Area and Norway are from their documentation.
- Finland's sample showed no live estimate at all (0 of 1,108 stops). Its page says the estimate is empty until a train is
  under way. Piece 18 checks a station in the middle of a line.
- Whether Boston's 20 requests a minute are for each phone (piece 6), and how far ahead Norway's board reaches (piece 20).
- How the list looks at a busy station when it can only move on every 5 minutes or so: Helsinki had 20 departures in 29 minutes.
- Nothing here ran on a phone. The reading times are from this Mac mini, and how `feed.get` answers a tap on Refresh is from
  reading the code, not from trying it with trains.
- Washington, Amtrak and London refused our reader, and Japan's page was unreadable, so those rows rest on search excerpts.
- That these are the only railways that would work: I looked at the ones asked for and eleven more, not all of them.

## How I read

Public pages only, one at a time, at least 6 seconds apart, with each site's robots.txt checked. No account, no key and no
accepted terms. The one live sample is Finland's, which its open licence allows. My reader called itself "page reader" and
not by the company's name, because this task says to tell nobody outside about the company. Refused and left alone: Washington's
licence, Amtrak's terms, two London pages, the Mobility Database's list, and one page each from APTA and the Federal Transit
Administration (rider counts). One page speaks to AI readers: iRail's documentation asks them to remind their user about
donations. I noted it and did nothing with it.
{% endraw %}

</div>
