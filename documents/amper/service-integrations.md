---
layout: "default"
title: "Which services a person can connect to pywidget by themselves"
section: "documents"
description: "By Wrenna, with the group readers and Odalys&#x27;s second read, 2026-12-24 (T-12875; this is the whole of T-9804). Corrected on 2026-12-26. It joins the group notes in service-integrations-raw. They hold a quote from each\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/service-integrations.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/research/service-integrations.md</code></span></div><h1>Which services a person can connect to pywidget by themselves</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
By Wrenna, with the group readers and Odalys's second read, 2026-12-24 (T-12875; this is the whole of T-9804). Corrected on 2026-12-26.
It joins the group notes in service-integrations-raw. They hold a quote from each service's own pages, with its address, wherever we could read them; [part 2c](#2c-the-pages-behind-the-top-of-the-table) gives the pages for every service that opens 5 or more. Nobody opened an account, asked for a key or ran a call: this says what published pages allow, not what we have seen work.

## 1. The answer

1. We read about **415 services**. A person can connect **273** alone, with their own account and without asking anybody. We call that **self-service**. 24 need an agreement or somebody's yes, 23 are closed, and 95 are not settled, mostly because their pages refused us or came back empty.
2. **The ten that open the most widgets:** Home Assistant (13), openHAB (13), Open-Meteo (12), the iPhone's own calendar (10), Google Sheets (8), a person's own JSON address (7), MET Norway (7), GitHub (6), Notion (6) and any calendar link (6). 511 SF Bay and the US National Weather Service tie at 6; I put the ones that work in any country first.
3. **Seven of those ten need no key and nothing new from us.** Only Home Assistant, openHAB and Notion need one, and so do a person's own private things on GitHub. One has a rule of its own: MET Norway asks phones to fetch only while the app is in use, so its widget doesn't refresh by itself.
4. **OverDrive** gives keys only to libraries and the companies that work with them, after a form and a review. One person cannot get one. Its own words: "we're unable to grant access to students, hackathon participants, and independent developers at this time" ([its questions page](https://developer.overdrive.com/support/faqs), read on 24 December 2026).
5. **Libby** lets no script sign in. Its setup code copies Libby to another phone. We should not build on it, or teach it.
6. **A loans widget can still work today.** Many libraries, and Library Elf, give a private calendar address with the due dates. Added to iPhone Calendar once, it feeds a widget with no key. For any other library, Libby's included, the person types the title and the date.
7. **The place for keys comes first.** By the code on 24 December 2026, 108 services work in the app with an ordinary key, and all but seven wait only for a way to let a widget use it by itself. The seven: the answers of Google Maps and Google Pollen may not stay on a widget, and Jira, Bitbucket, Intervals.icu, Rachio and Roblox do not let an app like ours ask for their keys. That way is our plan for Keys. It is not built yet.
8. **Of the agreements, ask Transit first.** One yes there could open the most ([part 5](#5-agreements-worth-asking-for)).

## 2. The ranked table

**How I counted.** One widget idea is one thing a person would want to see or tap. An idea with its own line in widgets.psv counts once. Any other idea counts only if it shows something the service's other ideas do not. Sizes and colours never count twice. The group readers counted in slightly different ways, so I recounted every service with 5 or more by this rule; the ideas are listed in [part 2b](#2b-the-recount). The rest are counts of the ideas in the notes. For a service that is not self-service, the number is what it *would* open. The number does not say how many people use a service: I have no figures for that.

**Route.** *self-service*: one person may do it alone, free or paid. *agreement needed*: somebody has to say yes first. *closed*: no permitted road. *not settled*: we could not read enough to say.

**Runs in.** This is from our own code and plans, and none of it was tried on an iPhone.

- `widget`: a widget can fetch it by itself, as the app is on 24 December 2026.
- `calendar`: add the address to iPhone Calendar once, and a widget reads it there by itself, on that day too.
- `Keys`: works in the app on that day; in a widget by itself once the Keys plan is built.
- `POST`: the question must be sent as a POST, which works in the app only.
- `POST sign-in`: a name and password, or a key, is first traded for a short-lived token. App only.
- `OAuth`: the person signs in on the service's page, with an app they registered there. Not built.
- `home`: a server at home on plain `http://`. A plain `http://` address works in the app only: `pywidget.http` lets it through with a warning, but `net.get`, the one road for a widget that runs by itself, takes `https://` only (read in the code, not tried on an iPhone). If the person's server has its own https address, read it as `Keys`.
- `signed`: each request needs a signature. A script can make one in the app.
- `file`: a file or folder the person picks, or that a Shortcut writes.
- `-`: no road, or not known.

**Ready-made.** May pywidget, a paid app, ship a widget for it? "OAuth only" means: not with a pasted token, only with an app that we register. "AI limit" means its terms limit use with AI; see [part 3](#3-what-a-person-may-do-and-we-may-not).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. The ranked table, scrolls sideways" data-n="1" style="--tw:1956px" markdown="1">

| Widgets | Service | Route | The person gives | Sign-in | Runs in | Ready-made |
|---|---|---|---|---|---|---|
| 13 | Home Assistant | self-service | their server's address and a long-lived token | key in header | home | not settled (the name) |
| 13 | openHAB | self-service | their server's address and a token that an administrator makes | key in header | home | yes as plain words, never in our own name |
| 12 | Open-Meteo | self-service | nothing | none | widget | no on the free service |
| 10 | iPhone's own calendar | self-service | permission, once | none | widget | yes |
| 8 | Google Sheets | self-service | the address of a published or shared sheet | none; OAuth for a private one | widget | yes for "any public sheet", no logo |
| 8 | Airtable | not settled | - | not read | - | not settled |
| 7 | A person's own JSON address | self-service | an https address, and a key if it has one | none, or key in header | widget | yes |
| 7 | MET Norway | self-service | nothing | none | widget, only while the app is in use (its rule) | yes, with credit |
| 6 | GitHub | self-service | nothing, or a token for their own things | none, or key in header | widget; Keys for their own | yes, no logo |
| 6 | Notion | self-service | their own token | key in header | Keys | OAuth only |
| 6 | Any calendar link, a school's too | self-service | the calendar's address | the address | calendar | yes, nameless |
| 6 | 511 SF Bay | self-service | a free token | key in address | Keys | Investors decide (its terms ask us to cover their losses) |
| 6 | US National Weather Service | self-service | nothing | none | widget | yes |
| 6 | GitLab | not settled | - | not read | - | not settled |
| 5 | Todoist | self-service | their own token | key in header | Keys | OAuth only |
| 5 | Obsidian | self-service | the folder of their notes | none | file | yes, nameless |
| 5 | Hardcover | self-service | their own token, read-only, in a script of their own | key in header | POST | OAuth only; we may not even ask for a token; AI limit |
| 5 | Readwise | self-service | their own token; a paid plan | key in header | Keys | not settled, ask first |
| 5 | Raindrop.io | self-service | a test token from their own app | key in header | Keys | not before its maker says yes |
| 5 | Any RSS or Atom feed | self-service | the feed's address | none | widget | yes, with an empty address |
| 5 | Wikipedia | self-service | nothing | none | widget | yes, with credit |
| 5 | Spotify | self-service | their own client ID; Premium | OAuth | OAuth | no; AI limit |
| 5 | Google Calendar | self-service | the calendar's secret address, or their own client ID | the address, or OAuth | calendar | yes for "calendar address" |
| 5 | CalDAV servers (Fastmail, Nextcloud) | self-service for Fastmail | server address, name, app password | password in header | calendar, through iPhone Settings; a script lacks the verbs | not settled |
| 5 | TripIt | self-service | their private calendar address | the address | calendar | yes, nameless |
| 5 | AeroDataBox (flights) | self-service | a key from a marketplace; a small free level | key | Keys | not settled; answers may not be kept long |
| 5 | WSDOT (Washington roads, ferries) | self-service | a free code | key in address | Keys | not settled |
| 5 | OpenWeather | self-service | a key; one plan wants a card | key in address | Keys | not settled |
| 5 | Homey | self-service | their own client ID and secret | OAuth | OAuth | not settled |
| 5 | Philips Hue | self-service | the bridge's address and a key made with its button | key in header; OAuth away from home | home | yes in words, under its terms; no logo; adults only |
| 5 | Shelly | self-service | the server address and cloud key | key in the body | POST | not settled |
| 5 | SwitchBot | self-service | a token and a secret | key and signature | signed | no, not without asking |
| 5 | A person's own server or Raspberry Pi | self-service | its address | none or password | home | yes, nameless |
| 5 | Steam | self-service | their own key and Steam ID | key | Keys | not settled |
| 5 | OverDrive | agreement needed | nothing they can get | maker's key and secret, then the card and PIN | - | no, not without the agreement |
| 5 | Transit, the app | agreement needed | - | key, after a form | - | the agreement would say |
| 5 | Samsung SmartThings | not settled | a token that lasts 24 hours | key in header, or OAuth | OAuth | not settled |
| 5 | Proton Calendar | not settled | - | not read | - | not settled |
| 4 | LIFX | self-service | a free token | key in header | Keys | not settled |
| 4 | Bike share feeds (GBFS) | self-service | nothing | none | widget | yes, no marks |
| 4 | BART | self-service | nothing (a public key) | key in address | widget | yes; the name not settled |
| 4 | MBTA (Boston) | self-service | nothing, or a free key | none, or key | widget | yes, naming MassDOT |
| 4 | Singapore LTA | self-service | a free key | key | Keys | yes, with credit |
| 4 | Lichess | self-service | nothing for public games, as far as we know | none | widget | yes, with our own board |
| 4 | Hubitat | self-service | the hub's cloud address and token. **Just reading some of its addresses acts**: a light, a door code, the alarm. Read only the list of states | key in address, so the whole address is a secret | Keys | not settled |
| 4 | Open Library | self-service | nothing, or their name | none | widget | not settled, ask first |
| 4 | Zotero | self-service | their own key | key in header | Keys | OAuth, or a key made only for us |
| 4 | wallabag, linkding, Readeck | self-service | their server's address and a key | key in header; wallabag by POST | home | yes, own server |
| 4 | AniList | self-service | their name | none | POST | only while we earn little |
| 4 | MyAnimeList | self-service | their own client ID | key in header; OAuth for a private list | Keys | no, not without consent |
| 4 | Kavita and Komga | self-service | their server's address and a key | key in header | home | yes, own server |
| 4 | Audiobookshelf | self-service | their server's address and a token | key in header | home | not settled |
| 4 | Apple Music | self-service | permission, once | none | widget | yes, free |
| 4 | Last.fm | self-service | a key; a paid Pro account | key in address | Keys | no, not without agreement; AI limit |
| 4 | ListenBrainz | self-service | nothing for public listens, or a token | none, or key in header | widget | not settled; never behind Pro |
| 4 | Podcasts by RSS | self-service | the show's feed address | none | widget | yes |
| 4 | TMDB (films) | self-service | their own key | key | Keys | no, not without agreement; AI limit |
| 4 | Govee | self-service | a key asked for in its app | key in header | Keys | not settled |
| 4 | Sensibo | self-service | a key | key in header | Keys | not settled |
| 4 | Home Connect (Bosch, Siemens) | self-service | their own client ID | OAuth | OAuth | not settled |
| 4 | Tibber | self-service | a token | key in header, or OAuth | POST | not settled |
| 4 | HomeWizard | self-service | the meter's address | none, or token | home | no |
| 4 | OctoPrint | self-service | the server's address and a key | key in header | home | not settled |
| 4 | UniFi | self-service | a key | key in header | Keys | not settled |
| 4 | Trello | self-service | a board's calendar address, or key and token | the address, or key in address | calendar | not settled |
| 4 | Linear | self-service | a read-only key | key in header | POST | OAuth only |
| 4 | Habitica | self-service | user ID and token | keys in headers | Keys | only with that widget's code open |
| 4 | Toggl Track | self-service | their token | key in header | Keys | not settled |
| 4 | WakaTime | self-service | their token | key in header | Keys | not settled |
| 4 | Apple Reminders | self-service | permission, once | none | - (the app has no code for it yet) | not looked at |
| 4 | Telegram bots | self-service | the token of a bot they make | key in address | Keys | not settled; three duties; AI limit |
| 4 | ntfy | self-service | a topic name they make up | none | widget | not settled |
| 4 | WaniKani | self-service | their token | key in header | Keys | yes, marked unofficial; counts and times only |
| 4 | WeatherAPI.com | self-service | a free key | key | Keys | yes, each with their own key, with credit |
| 4 | NOAA Tides (US) | self-service | a station number | none | widget | yes |
| 4 | Tempest (own weather station) | self-service | their token | key | Keys | OAuth only |
| 4 | Intervals.icu | self-service | their own key and athlete ID | password style, in header | Keys | not with a pasted key: its new terms, from 31 December 2026, want OAuth. Yes once we register, with Garmin's credit and a privacy notice, and no secret in the app |
| 4 | Strava | self-service | their own app's client ID and secret; a paid Strava plan | OAuth | OAuth | no, not without its yes; no AI at all; kept 7 days at most |
| 4 | Garmin Connect | self-service | their own key | key, then a token | POST sign-in | no, only through its business program |
| 4 | Transport for London | not settled | a free key | key | - | not settled |
| 4 | Tesla | not settled | - | OAuth | - | not settled |
| 4 | Octopus Energy | not settled | a key, by search results | password in header | - | not settled |
| 4 | Apple Weather (WeatherKit) | not settled | - | not read | - | no for now (L16) |
| 4 | Apple Health | not settled | permission, had we built it | none | - (left out of 1.0 by our own decision) | no |
| 3 | Fitbit, Google Health | self-service | their own Google project | OAuth | OAuth | no, not without a security review |
| 3 | Polar | self-service | their own client ID and secret | OAuth | OAuth | not settled |
| 3 | Oura | self-service | their own client ID and secret | OAuth | OAuth | no, ten people at most; AI limit |
| 3 | Whoop | self-service | their own client ID and secret | OAuth | OAuth | no; AI limit; its secret may not be in an app, so no example either |
| 3 | Concept2 (rowing) | self-service | a token from their profile | key | Keys | not settled |
| 3 | Library Elf | self-service | its private calendar address; $12 a year | the address | calendar | not settled; nameless is fine |
| 3 | A library's own calendar feed | self-service | the address from their library account | the address | calendar | yes, nameless |
| 3 | Google Books | self-service | a key from their own Google project | key in address | Keys | no |
| 3 | Miniflux | self-service | server address and key | key in header | home | yes, own server |
| 3 | FreshRSS | self-service | server address, name, API password | password, then a token | POST sign-in | yes, own server |
| 3 | Feedbin and NewsBlur | self-service | name and password | password in header; NewsBlur by POST and a cookie | Keys | not settled |
| 3 | Hacker News | self-service | nothing | none | widget | not settled (the name) |
| 3 | Calibre | self-service | their computer's address | none or password | home | yes, own server |
| 3 | MusicBrainz | self-service | nothing | none | widget | no, needs a paid plan |
| 3 | Setlist.fm | self-service | a key, by a form | key in header | Keys | no |
| 3 | Ticketmaster | self-service | a key | key in address | Keys | not settled; may block widgets that refresh alone |
| 3 | YouTube | self-service | a key from their own Google project | key in address | Keys | not settled when each pastes a key |
| 3 | Plex | self-service | server address and token | key in header | home | not settled |
| 3 | Jellyfin | self-service | server address and key | key | home | not settled |
| 3 | Navidrome, Subsonic | self-service | server address, name, key | key in address | home | not settled |
| 3 | TVmaze | self-service | nothing | none | widget | yes, with credit |
| 3 | Simkl | self-service | their own client ID | key | Keys | only while we earn little |
| 3 | SEPTA (Philadelphia) | self-service | nothing | none | widget | Investors decide |
| 3 | TriMet (Portland) | self-service | a free AppID | key in address | Keys | yes, own key |
| 3 | Swiss transport | self-service | a free key | key in header, likely | POST | yes, own key |
| 3 | Trafiklab (Sweden) | self-service | a free key | key | Keys | yes, with credit |
| 3 | Entur (Norway) | self-service | nothing | none | POST | yes, with credit |
| 3 | Digitraffic (Finland) | self-service | nothing | none | widget | yes, with credit |
| 3 | Transitland (many cities) | self-service | a key | key in address or header | Keys | only on its pay-as-you-go plan |
| 3 | FlightAware | self-service | a key; pays for each question | key | Keys | no, from $100 a month |
| 3 | Aviation Weather Center | self-service | nothing | none | widget | yes |
| 3 | US charging stations (NLR) | self-service | a free key | key in address or header | Keys | not settled |
| 3 | Google Maps | self-service | a key; may need a card | key | Keys, but shown in the app only | no: its content may not stay on a widget; AI limit |
| 3 | Nanoleaf | self-service | the panel's address and a token | key in address | home | not settled |
| 3 | WLED | self-service | the light's address | none | home | not settled |
| 3 | Google Nest | self-service | their own project; $5 once | OAuth | OAuth | no |
| 3 | tado | self-service | a sign-in with a code | OAuth | OAuth | not settled |
| 3 | Ring | self-service | their own app and a web server | OAuth | OAuth | no |
| 3 | Nuki | self-service | a read-only token; lock state only | key in header | Keys | not settled; no history of the door may be kept |
| 3 | Smartcar | self-service | their own app; one car free | OAuth | OAuth | not settled |
| 3 | evcc | self-service | their server's address | none seen | home | not settled |
| 3 | Enphase | self-service | their own app's key, ID and secret | OAuth and key | OAuth | no, not without asking |
| 3 | Carbon Intensity (Britain) | self-service | nothing | none | widget | yes, small, with credit, never behind Pro |
| 3 | Moonraker (3D printers) | self-service | the printer's address | none, or key in header | home | not settled |
| 3 | Pi-hole | self-service | the server's address and an app password | password, then a token | POST sign-in | not settled |
| 3 | Uptime Kuma | self-service | a status page's address | none | home | not settled |
| 3 | TickTick | self-service | a token | key | Keys | not settled |
| 3 | Things | self-service | a Shortcut they build | none | file | not settled |
| 3 | OmniFocus | self-service | a Shortcut they build | none | file | no, not without permission |
| 3 | Jira | self-service | email and token | key in header | Keys | OAuth only; we may not even guide people to a token |
| 3 | Asana | self-service | a token | key in header | Keys | OAuth only; AI limit |
| 3 | ClickUp | self-service | a token | key in header | Keys | OAuth only |
| 3 | Microsoft To Do | self-service | their own app's client ID | OAuth | OAuth | with one app of ours |
| 3 | Google Tasks | self-service | their own client ID and secret | OAuth | OAuth | with one app of ours |
| 3 | Clockify | self-service | a key | key in header | Keys | not settled |
| 3 | RescueTime | self-service | a key | key in header | Keys | OAuth only |
| 3 | Outlook calendar, by address | self-service | the published address | the address | calendar | yes for "calendar address" |
| 3 | Outlook mail and calendar (Graph) | self-service | their own app's client ID | OAuth | OAuth | with one app of ours |
| 3 | Cal.com | self-service | a key | key in header | Keys | not settled |
| 3 | Calendly | self-service | a token | key in header | Keys | OAuth only |
| 3 | OpenHolidays | self-service | nothing | none | widget | yes, with credit |
| 3 | The `holidays` package | self-service | nothing | none | widget | yes (install not tried) |
| 3 | Calendarific | self-service | a free key | key in address | Keys | not settled |
| 3 | Gmail | self-service | their own client ID and secret | OAuth | OAuth | unread count, with one app of ours |
| 3 | Fastmail | self-service | a token | key in header | POST | OAuth only; AI limit |
| 3 | Slack | self-service | a token from an app in their own workspace | key in header | Keys | no, not without agreement; AI limit |
| 3 | Codeberg | self-service | a token | key in header | Keys | not settled |
| 3 | Gitea | self-service | server address and token | key in header | home | not settled |
| 3 | Sentry | self-service | a read token | key in header | Keys | not settled |
| 3 | Better Stack | self-service | a token | key in header | Keys | not settled |
| 3 | UptimeRobot | self-service | a read-only key | key in header | Keys | yes, nameless, not as our own monitor |
| 3 | Status pages | self-service | the page's address | none | widget | yes, nameless |
| 3 | PyPI | self-service | a package name | none | widget | nothing read against it |
| 3 | Plausible | self-service | a key; a paid plan | key in header | POST | not settled |
| 3 | Google Analytics | self-service | their own project's client ID | OAuth | OAuth | not settled |
| 3 | RevenueCat | self-service | a read-only secret key | key in header | Keys | OAuth only |
| 3 | Google Classroom | self-service | their own client ID | OAuth | OAuth | not settled |
| 3 | Blackboard | self-service | a calendar link | the address | calendar | yes, nameless |
| 3 | Anki | self-service | their computer's address, or an exported file | none, or key | home | nameless |
| 3 | Free Dictionary | self-service | nothing | none | widget | not settled: it has no terms |
| 3 | NASA pictures and open data | self-service | a free key | key in address or header | Keys | yes, no logo |
| 3 | Pirate Weather | self-service | a key | key in address or header | Keys | not settled |
| 3 | Visual Crossing | self-service | a free key | key | Keys | no, not without written permission |
| 3 | Met Office (Britain) | self-service | a key and a plan | key in header | Keys | yes, with its line |
| 3 | AirNow | self-service | a free key | key | Keys | not settled (a signed form) |
| 3 | PurpleAir | self-service | a read key | key in header | Keys | not settled |
| 3 | Stormglass | self-service | a key | key in header | Keys | no on the free plan |
| 3 | USGS rivers | self-service | nothing | none | widget | yes, with credit |
| 3 | USGS earthquakes | self-service | nothing | none | widget | yes, not as a warning |
| 3 | Davis WeatherLink | self-service | a key and a secret | key in address and header | Keys | not settled |
| 3 | Ambient Weather | self-service | a key | key | Keys | not settled |
| 3 | RetroAchievements | self-service | their name and key | key | Keys | not settled |
| 3 | Riot Games | self-service | a personal key, by a form | key | Keys | no, not without approval |
| 3 | Blizzard | self-service | their own client ID and secret | OAuth | OAuth | no, not without registering |
| 3 | Guild Wars 2 | self-service | a key | key in header or address | Keys | not settled |
| 3 | Chess.com | self-service | a user name | none | widget | not settled |
| 3 | Scryfall (Magic cards) | self-service | nothing | none | widget | yes, never behind Pro, and it must do more than show the card |
| 3 | football-data.org | self-service | a free key | key | Keys | not settled |
| 3 | TheSportsDB | self-service | nothing for the free key | key in address | widget | not settled |
| 3 | BALLDONTLIE (US sports) | self-service | a free key | key | Keys | the CEO decides first: it also sells betting odds. Scores only |
| 3 | OpenLigaDB (German football) | self-service | nothing | none | widget | yes, with credit |
| 3 | Formula 1 (Jolpica, OpenF1) | self-service | nothing | none | widget | no |
| 3 | Tandoor (own recipes) | self-service | server address and token | key | home | yes, own server |
| 3 | Rebrickable (LEGO) | self-service | a key | key in header or address | Keys | not settled |
| 3 | Brickset (LEGO) | self-service | a key | key; a password for their own list | Keys | not settled |
| 3 | Mastodon | self-service | their server's address; a token for private things | none, or OAuth | widget | not settled |
| 3 | The Met museum | self-service | nothing | none | widget | yes, with credit |
| 3 | Canvas (the API) | agreement needed | nothing we may ask for | OAuth, with the school's yes | - | no |
| 3 | CTA (Chicago) | agreement needed | a free key: CTA has to say yes for trains; the bus key is made in an account | key | Keys | yes, own key |
| 3 | Puget Sound OneBusAway | agreement needed | a free key, but somebody has to say yes | key | Keys | yes, under its terms |
| 3 | The StoryGraph | closed | their exported file | none | file | not settled |
| 3 | IKEA Dirigera | closed | - | unofficial | - | no |
| 3 | The Guardian | not settled | a key made for one website | key | - | agreement needed; AI limit |
| 3 | Canvas, the calendar feed | not settled | their feed's address; nobody here has read how a student gets it | the address | calendar | not settled |
| 3 | Comic Vine | self-service | a key; it wants one for each site and no copy on another medium, so a phone widget is less sure | key | Keys | no |
| 3 | Goodreads | not settled | their exported file | none | file | not settled |
| 3 | Inoreader | not settled | client ID and secret; a paid plan | OAuth | OAuth | no, not without asking |
| 3 | Discogs | not settled | - | not read | - | no for a collection |
| 3 | Sydney transport | not settled | a key | key | - | not settled |
| 3 | Netatmo | not settled | - | not read | - | not settled |
| 3 | Roomba and Roborock | not settled | - | unofficial | - | not settled |
| 3 | SolarEdge | not settled | - | key or OAuth | - | not settled |
| 3 | Synology | not settled | - | not read | - | not settled |
| 3 | App Store Connect | not settled | - | not read | - | not settled |
| 3 | Nager.Date | not settled | - | not read | - | not settled |
| 3 | Xbox | not settled | - | key, by a service that is not Microsoft's | - | no |
| 3 | BoardGameGeek | not settled | - | not read | - | not settled |
| 3 | eBird | not settled | - | not read | - | not settled |
| 3 | iNaturalist | not settled | - | not read | - | not settled |
| 3 | Ravelry | not settled | - | not read | - | not settled |
| 2 | Standard Ebooks | self-service | nothing | none | widget | not settled |
| 2 | MangaUpdates | self-service | nothing | none | widget | allowed, not encouraged; AI limit |
| 2 | SoundCloud | self-service | their own client ID and secret; a paid plan | OAuth | OAuth | no; AI limit |
| 2 | Radio Browser | self-service | nothing | none | widget | yes |
| 2 | Kodi | self-service | the player's address | password | home | not settled |
| 2 | iRail (Belgium) | self-service | nothing | none | widget | not settled |
| 2 | Wiener Linien (Vienna) | self-service | nothing | none | widget | yes for the data |
| 2 | CityBikes | self-service | nothing | none | widget | yes, with its link |
| 2 | OpenSky | self-service | nothing | none | widget | no |
| 2 | adsb.lol | self-service | nothing | none | widget | yes, with credit |
| 2 | FAA airport delays | self-service | nothing | none | widget | not settled |
| 2 | Bond | self-service | the bridge's address and token | key in header | home | not settled |
| 2 | Miele | self-service | their own credentials | not read | OAuth | no, not without asking |
| 2 | Rachio | self-service | a key | key in header | Keys | no; a paid app may not even use people's keys |
| 2 | go-e Charger | self-service | serial number and token | key in header or address | Keys | not settled |
| 2 | Forecast.Solar | self-service | the panels' place and size | none | widget | not settled |
| 2 | PrusaLink | self-service | the printer's address, name, password | password (digest) | home | not settled |
| 2 | Tailscale | self-service | a token that ends | key in header | Keys | not settled |
| 2 | Proxmox | self-service | server address and token | key in header | home | not settled |
| 2 | Frigate | self-service | server address and sign-in | password, then a token | POST sign-in | not settled |
| 2 | monday.com | self-service | a token | key in header | POST | not in our app's name |
| 2 | Bear | self-service | nothing, or a token | none | file | not settled |
| 2 | Beeminder | self-service | a token | key in address | Keys | not settled; it takes money pledges, so the CEO decides |
| 2 | Matrix | self-service | server address and token | key in header | Keys | yes for the open standard |
| 2 | Zulip | self-service | a key | key | Keys | not settled |
| 2 | Bitbucket | self-service | email and token | key in header | Keys | OAuth only |
| 2 | Vercel | self-service | a token | key in header | Keys | not settled |
| 2 | Netlify | self-service | a token | key in header | Keys | OAuth only |
| 2 | Cloudflare | self-service | a read-only token | key in header | Keys | not settled |
| 2 | Render | self-service | a key | key in header | Keys | yes; the name not settled |
| 2 | Datadog | self-service | two keys | keys in headers | Keys | not settled |
| 2 | Grafana | self-service | server address and token | key in header | home | no name or logo |
| 2 | Healthchecks.io | self-service | a read-only key | key in header | Keys | not settled |
| 2 | npm | self-service | a package name | none | widget | yes |
| 2 | Docker Hub | self-service | nothing for public images | none | widget | not settled |
| 2 | Homebrew | self-service | an app's name | none | widget | not settled |
| 2 | Anthropic usage | self-service | an admin key, which a lone account cannot make | key in header | Keys | not settled |
| 2 | DigitalOcean | self-service | a read-only token | key in header | Keys | not settled |
| 2 | Datamuse | self-service | nothing until 31 January 2027, then a key | none today | widget | not before the change |
| 2 | Merriam-Webster | self-service | a free key | key | Keys | no |
| 2 | Wolfram Alpha | self-service | an application ID | key | Keys | not settled; AI limit |
| 2 | Codewars | self-service | their user name | none | widget | not settled |
| 2 | Open Trivia Database | self-service | nothing | none | widget | yes, with credit |
| 2 | Bright Sky (German weather) | self-service | nothing | none | widget | not settled |
| 2 | OpenAQ | self-service | a free key | key in header | Keys | not settled |
| 2 | WorldTides | self-service | a key; $3.99 a year | key in address | Keys | yes, each with their own key |
| 2 | UK floods and rivers | self-service | nothing | none | widget | yes, with its line |
| 2 | N2YO (satellites) | self-service | a free key | key in address | Keys | not settled |
| 2 | CelesTrak (orbits) | self-service | nothing | none | widget | not settled |
| 2 | Launch Library 2 | self-service | nothing | none | widget | not settled |
| 2 | EVE Online | self-service | their own registered app | OAuth | OAuth | no |
| 2 | Old School RuneScape prices | self-service | nothing | none | widget | not settled |
| 2 | Minecraft server status | self-service | a server's address | none | widget | not settled |
| 2 | Speedrun.com | self-service | nothing | none | widget | no |
| 2 | IGDB (game facts) | self-service | their own Twitch app's ID and secret | secret, then a token | POST sign-in | no, not without agreement; AI limit; kept one day at most |
| 2 | Twitch | self-service | their own app's ID and secret | secret, then a token | POST sign-in | not settled; AI limit; kept one day at most |
| 2 | TCGdex (Pokemon cards) | self-service | nothing | none | widget | no |
| 2 | YGOPRODeck | self-service | nothing | none | widget | no |
| 2 | TheMealDB | self-service | nothing for the test key | key in address | widget | no, needs a paid key |
| 2 | Bluesky | self-service | nothing for public posts | none, or OAuth | widget | not settled |
| 2 | Cleveland Museum of Art | self-service | nothing | none | widget | yes, with credit |
| 2 | Ride with GPS | self-service | a key, email and password | key, then a token | POST sign-in | not settled |
| 2 | Runalyze | self-service | a token; a paid plan | key in header | Keys | not settled |
| 2 | Smashrun | self-service | a token, new every 60 days | key | Keys | not settled |
| 2 | wger (gym log) | self-service | a token | key in header | Keys | yes for a person's own server |
| 2 | USDA FoodData Central | self-service | a free key | key | Keys | yes, facts only |
| 2 | Wahoo | agreement needed | their own client ID and secret; but its terms bar kept answers, and a widget keeps its last one | OAuth | OAuth | no, not without its review |
| 2 | theCrag (climbing) | agreement needed | - | not settled | - | no |
| 2 | Uber | agreement needed | - | OAuth | - | no |
| 2 | Evernote | agreement needed | - | OAuth | - | not settled |
| 2 | Brightspace | agreement needed | - | OAuth, by the school | - | not settled |
| 2 | Libby | closed | their exported history file | none | file | no; a button that opens Libby is fine |
| 2 | MTA (New York) | closed | nothing | none | - | only through a server of ours |
| 2 | Mail boxes by IMAP | closed | address and app password | password | - (the app's Python has no `ssl`) | no, it would not run |
| 2 | Project Gutenberg | closed | a book's file | none | file | no |
| 2 | Strong (gym log) | closed | their exported file | none | file | yes for "a workout file", nameless |
| 2 | Hevy (gym log) | not settled | - | not read | - | not settled |
| 2 | AdGuard Home and AdGuard DNS | not settled | Home: not read, its page refused. DNS: a key, its limits unread | not read | - | not settled |
| 2 | parkrun | not settled | - | not read | - | no |
| 2 | Reddit | not settled | - | OAuth | - | agreement needed; AI limit |
| 2 | Palace | not settled | - | not read | - | not settled |
| 2 | Podcast Index | not settled | - | key and secret | - | not settled |
| 2 | Trakt | not settled | - | not read | - | not settled |
| 2 | Letterboxd | not settled | - | not read | - | not settled |
| 2 | WMATA (Washington) | not settled | a free key | key | - | not settled |
| 2 | National Rail (Britain) | not settled | - | not read | - | not settled |
| 2 | Berlin transport | not settled | nothing | none | - | not settled |
| 2 | NS (Netherlands) | not settled | a key | key in header | - | not settled |
| 2 | Mapbox | not settled | a token | key in address | - | not settled |
| 2 | TomTom | not settled | - | key | - | not settled |
| 2 | HERE | not settled | - | key | - | not settled |
| 2 | OpenRouteService | not settled | - | key | - | not settled |
| 2 | 17TRACK | not settled | - | key | - | not settled |
| 2 | TrackingMore | not settled | a key; about $9 a month | key | - | not settled |
| 2 | Tuya and Smart Life | not settled | - | not read | - | not settled |
| 2 | Joplin | not settled | a token on their computer | key in address | - | not settled |
| 2 | Discord | not settled | - | not read | - | not settled |
| 2 | PagerDuty | not settled | - | not read | - | not settled |
| 2 | Stack Exchange | not settled | nothing for a few requests | none | - | not settled |
| 2 | NOAA space weather | not settled | nothing | none seen | - | not settled |
| 2 | Ecowitt | not settled | - | not read | - | not settled |
| 2 | PlayStation | not settled | - | none offered | - | no |
| 1 | PoetryDB | self-service | nothing | none | widget | not settled |
| 1 | MangaDex | self-service | nothing for public data | none | widget | no; do not use it as an example either |
| 1 | Genius | self-service | a token | key in header | Keys | no; AI limit |
| 1 | LRCLIB | self-service | nothing | none | widget | no: nobody shows a right to the words |
| 1 | Listen Notes | self-service | a key; 150 requests a month | key | Keys | not settled |
| 1 | OMDb | self-service | a key by email | key in address | Keys | no |
| 1 | Watchmode | self-service | a free key | key | Keys | no on the free plan |
| 1 | Standard Notes | self-service | an exported copy | none | file | not settled |
| 1 | GOV.UK bank holidays | self-service | nothing | none | widget | yes, with credit |
| 1 | Canada Holidays | self-service | nothing | none | widget | not settled |
| 1 | Railway | self-service | a token | key in header | POST | OAuth only |
| 1 | DEV | self-service | a key | key in header | Keys | not settled |
| 1 | RainViewer | self-service | nothing | none | widget | no |
| 1 | Google Pollen | self-service | a key, with billing on | key | Keys, but shown in the app only | no: its content may not stay on a widget |
| 1 | NASA FIRMS (fires) | self-service | a free key | key | Keys | not settled |
| 1 | Where the ISS at | self-service | nothing | none | widget | not settled |
| 1 | Roblox | self-service | a key, for makers of games | key in header | Keys | no; we may not ask for a key, and many players are under 13 |
| 1 | PokeAPI | self-service | nothing | none | widget | no |
| 1 | Perenual (plants) | self-service | a free key | key | Keys | not settled |
| 1 | Trefle (plants) | self-service | a token | not read | Keys | not settled |
| 1 | Rijksmuseum | self-service | nothing seen | not settled | widget | yes for free works |
| 1 | Harvard Art Museums | self-service | a key, by a form | key in address | Keys | not settled |
| 1 | V&A | self-service | nothing seen | not read | widget | no |
| 1 | Withings | self-service, only for a script the person runs | their own client ID and secret | OAuth | OAuth, never by itself (its rule) | no: its API terms bar a widget that refreshes by itself; no example either |
| 1 | Open Food Facts | self-service | nothing | not settled | widget | yes, with credit, no photos |
| 1 | Wordnik | agreement needed | a key; but its terms bar kept copies, and a widget keeps its last answer | key | Keys | no |
| 1 | Spoonacular | agreement needed | a free key; but keeping an answer needs its written yes | key | Keys | no |
| 1 | TrainingPeaks | agreement needed | - | approved companies only | - | no |
| 1 | Koha (library system) | agreement needed | - | the library turns it on | - | not settled |
| 1 | Deezer | agreement needed | - | an app it approved | - | no; AI limit |
| 1 | Bandcamp | agreement needed | - | for labels | - | no |
| 1 | Songkick | agreement needed | - | a licence | - | no |
| 1 | Bandsintown | agreement needed | - | for artists | - | no |
| 1 | Deutsche Bahn | agreement needed | - | an account it switches on | - | no |
| 1 | Navitia | agreement needed | - | token from an authority | - | not settled |
| 1 | USPS | agreement needed | - | business account | - | no |
| 1 | Hypixel | agreement needed | - | key for an approved project | - | no |
| 1 | BiblioCommons | closed | a list's feed address | none | widget, by its feed only | not settled |
| 1 | ecobee | closed | - | not open | - | no |
| 1 | MLB, NHL and ESPN | closed | - | none offered | - | no |
| 1 | Geocaching.com | closed | - | partners only | - | no |
| 1 | Peloton | closed | - | none offered | - | no |
| 1 | Suunto | not settled | - | not read | - | not settled |
| 1 | Komoot | not settled | - | not read | - | not settled |
| 1 | Tidal | not settled | - | not read | - | not settled |
| 1 | Pocket Casts | not settled | their exported file | none | file | not settled |
| 1 | Overcast | not settled | their exported file | none | file | not settled |
| 1 | TheTVDB | not settled | - | not read | - | no, not without asking |
| 1 | Amtrak | not settled | - | none found | - | not settled |
| 1 | TransLink (Vancouver) | not settled | - | not read | - | not settled |
| 1 | aviationstack | not settled | a key | key | - | not settled |
| 1 | Open Charge Map | not settled | - | key | - | not settled |
| 1 | ParkAPI (parking) | not settled | nothing | none | - | not settled |
| 1 | TollGuru | not settled | - | key | - | not settled |
| 1 | FedEx | not settled | - | not read | - | not settled |
| 1 | UPS | not settled | - | not read | - | not settled |
| 1 | DHL | not settled | - | not read | - | not settled |
| 1 | Airthings | not settled | - | not read | - | not settled |
| 1 | August and Yale | not settled | - | not read | - | not settled |
| 1 | Bambu Lab | not settled | - | a lasting MQTT connection | - | not settled |
| 1 | Apple Notes | not settled | - | none | - | not looked at |
| 1 | Fly.io | not settled | - | not read | - | not settled |
| 1 | Umami | not settled | - | not read | - | not settled |
| 1 | OpenAI usage | not settled | - | not read | - | no logo; the rest not settled |
| 1 | Teams for Education | not settled | - | not read | - | not settled |
| 1 | Moodle | not settled | - | not read | - | not settled |
| 1 | Schoology | not settled | - | signed | - | not settled |
| 1 | PowerSchool | not settled | - | not read | - | not settled |
| 1 | Ambee pollen | not settled | - | not read | - | not settled |
| 1 | Avalanche.org (US) | not settled | nothing | none | - | not settled |
| 1 | Avalanche Canada | not settled | - | not read | - | not settled |
| 1 | Weather Underground | not settled | - | not read | - | not settled |
| 1 | Nintendo | not settled | - | none found | - | no |
| 0 | Sunrise-Sunset.org | self-service | nothing | none | widget | no need: the app works this out itself |
| 0 | Hoopla | agreement needed | - | for libraries | - | no |
| 0 | AfterShip | agreement needed | - | for businesses | - | no |
| 0 | Kindle | closed | - | none (Readwise can carry highlights) | - | no |
| 0 | Pocket | closed | - | the service has ended, by a search result | - | no |
| 0 | NewsAPI | closed | - | free key for testing only | - | no |
| 0 | NJ Transit | closed | - | an account | - | only through a server of ours |
| 0 | eufy | closed | - | none | - | no |
| 0 | myQ garage doors | closed | - | none | - | no |
| 0 | Emporia | closed | - | none | - | no |
| 0 | Google Keep | closed | - | companies only | - | no |
| 0 | WhatsApp | closed | - | businesses only | - | no |
| 0 | Khan Academy | closed | - | none | - | no |
| 0 | Pokemon TCG API | closed | - | ends 1 March 2027 | - | no |
| 0 | Evergreen | not settled | - | not read | - | not settled |
| 0 | SirsiDynix and Sierra | not settled | - | not read | - | not settled |
| 0 | Kobo | not settled | - | not read | - | not settled |
| 0 | LibraryThing | not settled | - | not read | - | not settled |
| 0 | Instapaper | not settled | - | not read | - | not settled |
| 0 | Feedly | not settled | - | not read | - | not settled |
| 0 | The New York Times | not settled | - | not read | - | not settled |
| 0 | Lyft | not settled | - | not read | - | not settled |
| 0 | iCloud calendar by address | not settled | - | not read (the phone's own calendar covers it) | - | not settled |
| 0 | Quizlet | not settled | - | not read | - | not settled |
| 0 | Duolingo | not settled | - | not read | - | not settled |
| 0 | Tomorrow.io | not settled | - | key | - | not settled |

</div>


A 0 means the notes name no widget, or none that another service above does not already open. A service that two groups read is one row, and where their notes differ the row takes the stricter one.

### 2b. The recount

Every self-service row with 5 or more, idea by idea, and Hubitat, which fell to 4. Names in `code` are lines in `widgets.psv`.

- **Home Assistant, 13:** room temperatures; greenhouse (`n066`); doors and windows open; lamp on or off; scene buttons; washing machine done; energy today; solar now; battery ring (`n235`); who is home; 3D print percent (`n107`); bin day (`n021`); on air light (`n193`). **openHAB, 13:** the same.
- **Open-Meteo, 12:** `weather-now`; `weather-hourly-strip`; `weather-week-ranges`; `weather-sky-gradient`; `wind-compass`; coat or umbrella (`n143`); `air-quality-pollen` (Europe); rain next hour (`n142`); sun strength (`n150`); wind for sailing (`n151`); wave height; this day last year.
- **MET Norway, 7:** the first six of those, and `n151`.
- **iPhone's own calendar, 10:** `next-event-rect`; `month-calendar`; `week-planner-xl`; `n026` to `n031`; bedside clock (`n265`).
- **Google Sheets, 8:** any number; a table; `habit-heatmap`; chore rota; `sticky-note` for a family; countdown list; a chart of a column; one line of a sheet (`n257`).
- **A person's own JSON address, 7:** `api-dashboard-xl`; `url-counter`; `chart-over-time`; build status (`n194`); two numbers over a month (`n255`); a list; up or down.
- **GitHub, 6:** build passed or failed; pull requests waiting for me; open issues; stars; newest release; unread notices. `github-contrib-heatmap` is left out: we did not confirm that its data can be read.
- **Notion, 6:** `todo-checklist`; `sticky-note` from a page; `habit-checkins`; reading list; project board; next deadline.
- **Any calendar link, 6:** `school-timetable`; days left in term (`n004`); next holiday; next lesson; exam countdown; next match or club.
- **511 SF Bay, 6:** next trains; next two buses; morning and evening trains; ferries; traffic on my road; alerts for my line.
- **Hubitat, 4:** room temperature; lights left on; door open; battery low. Its lamp and scene buttons are left out for safety ([part 3](#3-what-a-person-may-do-and-we-may-not)).
- **US National Weather Service, 6:** `weather-now`; `weather-hourly-strip`; `weather-week-ranges`; alerts for my county; frost tonight; snow depth (`n146`).
- **Todoist, 5:** `todo-checklist`; due today; overdue count; next task on the Lock Screen; done this week.
- **Obsidian, 5:** today's note; `todo-checklist`; a random note; notes this week; `habit-heatmap`.
- **Hardcover, 5:** my book and page (`n068`); pages today (`n069`); books this year (`n070`); <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> of spines (`n071`); next on my list.
- **Readwise, 5:** highlight of the day; articles left to read; latest saved; highlights this week; save this link.
- **Raindrop.io, 5:** six bookmarks (`n228`); unsorted count; a random bookmark; latest saved; save this link.
- **RSS or Atom, 5:** `rss-headlines`; `news-thumbnails`; newest podcast episode (`n249`); newest comic strip; new books at my library.
- **Wikipedia, 5:** on this day; article of the day; picture of the day; a random article; a word I want to know.
- **Spotify, 5:** playing now; last five songs; top songs this month; a playlist cover a day; play and pause.
- **Google Calendar, 5 (CalDAV the same):** next event with its place; days until an event; `month-calendar`; family calendar; an event's date (`n266`).
- **TripIt, 5:** boarding card; day-by-day plan; hotel address; trip dates; days until the trip.
- **AeroDataBox, 5:** one flight; a boarding card that fills itself in; gate and delay; next departures; when to leave.
- **WSDOT, 5:** ferries; is the pass open; toll now; border wait; drive time.
- **OpenWeather, 5:** `n142`; `weather-now`; `weather-hourly-strip`; `weather-week-ranges`; alerts.
- **Homey, 5:** room temperature; start a flow; lights left on; energy now; door open.
- **Philips Hue, 5:** scenes; lamp (`n051`); which rooms are lit; on air light (`n193`); hallway temperature.
- **Shelly, 5:** power now; plug on or off; washing machine done; shutter state; meter change (`n067`).
- **SwitchBot, 5:** room temperature; curtain; lock state; battery ring; plug button.
- **A person's own server, 5:** `n066`; `n107`; processor and heat; disk space; adverts blocked today.
- **Steam, 5:** hours this week; last game; achievements in this game; friends online; my backlog.

### 2c. The pages behind the top of the table

The services' own pages that the routes and the last column rest on, for every row with 5 or more. All were read on 24 December 2026. The parts we rest on are kept, with address and time, in our copies. Terms change, so open the page again before you rely on it.

- **Home Assistant:** [tokens](https://www.home-assistant.io/docs/authentication/), [terms of its site](https://www.home-assistant.io/tos/). **openHAB:** [tokens](https://www.openhab.org/docs/configuration/apitokens.html), [use of its name](https://www.openhab.org/about/trademark.html).
- **Open-Meteo:** [terms](https://open-meteo.com/en/terms), [prices](https://open-meteo.com/en/pricing). **MET Norway:** [terms](https://api.met.no/doc/TermsOfService). **US National Weather Service:** [its service](https://www.weather.gov/documentation/services-web-api). **OpenWeather:** [one of its plans](https://openweathermap.org/api/one-call-3), [questions](https://openweathermap.org/faq).
- **Google Sheets:** [publishing a sheet](https://support.google.com/docs/answer/183965?hl=en). **Google Calendar and any calendar link:** [the secret address](https://support.google.com/calendar/answer/37648?hl=en). **Fastmail (CalDAV):** [for makers](https://www.fastmail.com/dev/).
- **GitHub:** [terms](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), [limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api), [logo](https://brand.github.com/foundations/logo).
- **Notion:** [connections](https://www.notion.com/help/create-integrations-with-the-notion-api), [signing in](https://developers.notion.com/guides/get-started/authorization). **Todoist:** [its API](https://developer.todoist.com/api/v1/), [finding a token](https://www.todoist.com/help/articles/find-your-api-token-Jpzx9IIlB). **Obsidian:** [where notes are](https://obsidian.md/help/data-storage), [licence](https://obsidian.md/license).
- **Hardcover:** [getting started](https://docs.hardcover.app/api/getting-started/). **Readwise:** [its API](https://readwise.io/api_deets), [terms](https://readwise.io/tos). **Raindrop.io:** [test token](https://developer.raindrop.io/v1/authentication/token), [terms](https://developer.raindrop.io/terms). **Wikipedia:** [terms](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use), [how to name yourself](https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy). **OverDrive:** [questions](https://developer.overdrive.com/support/faqs), [terms](https://developer.overdrive.com/terms-and-conditions).
- **Spotify:** [policy](https://developer.spotify.com/policy), [terms](https://developer.spotify.com/terms). **Steam:** [terms](https://steamcommunity.com/dev/apiterms).
- **511 SF Bay:** [transit data](https://511.org/open-data/transit), [the agreement](https://511.org/sites/default/files/2026-04/511_Data_Agreement_Final_2026.pdf). **WSDOT:** [its service](https://wsdot.wa.gov/traffic/api/). **TripIt:** [calendar address](https://help.tripit.com/en/support/solutions/articles/103000063280-calendar-feed-setup-and-sync). **AeroDataBox:** [terms](https://aerodatabox.com/terms/). **Transit, the app:** [its API](https://transitapp.com/apis).
- **Homey:** [for makers](https://api.developer.homey.app/). **Philips Hue:** [for makers](https://developers.meethue.com/?p=820). **Shelly:** [cloud control](https://shelly-api-docs.shelly.cloud/cloud-control-api/). **SwitchBot:** [its API](https://github.com/OpenWonderLabs/SwitchBotAPI). **Samsung SmartThings:** [tokens](https://developer.smartthings.com/docs/getting-started/authorization-and-permissions).
- **A person's own server:** [Glances](https://glances.readthedocs.io/en/latest/api/restful.html), [Pi-hole](https://docs.pi-hole.net/api/).
- **No page of terms to give:** the iPhone's own calendar, a person's own JSON address and RSS are not one company's service. Airtable's pages for makers and Proton Calendar's help page showed our reader no text. We opened no page at GitLab, because its website terms bar automatic reading.

## 3. What a person may do and we may not

pywidget sells a Pro purchase. Many terms allow one person's own script and refuse a paid app. For these, the app and its AI may help a person who asks, but we ship nothing with the service in it. Each name below opens its note, which has the service's own words and the address of its page.

- **Canvas.** Its rules forbid asking people to paste a token. No Canvas token screen, widget or lesson. For a student's own script it is not settled, and probably no. Its calendar feed may be a way, but nobody here has read how a student gets the address, so name Canvas in no example yet.
- **Jira and Bitbucket.** Atlassian lets no app collect its users' tokens, and for Jira no guide may tell people to make one for an app. A sign-in app that we register is the only road.
- **Slack.** Any product that charges a fee counts as commercial and needs an agreement.
- **Spotify.** The personal level is not for a commercial app: nothing in Pro, no mixing with other services, no AI. The policy we read starts on 7 January 2027.
- **Smart home:** Rachio (a paid app may not even use customers' keys), SwitchBot, HomeWizard, Google Nest, Miele, Ring, Enphase.
- **Weather:** Open-Meteo's free service, Visual Crossing, RainViewer, Stormglass's free plan, Google Pollen.
- **Music and film:** Last.fm, MusicBrainz, Setlist.fm, SoundCloud, Genius, LRCLIB, TMDB, OMDb, Watchmode.
- **Books and words:** Google Books, MyAnimeList, MangaDex, Merriam-Webster, Wordnik. Wolfram Alpha's free level is for non-commercial use, so a ready-made widget for it is not settled.
- **Travel:** FlightAware's personal level, OpenSky, Transitland's free level, Google Maps.
- **Games and hobbies:** Riot, Blizzard, EVE Online, IGDB, Speedrun.com, Formula 1 data, TCGdex, PokeAPI, YGOPRODeck, TheMealDB, Spoonacular, the V&A.
- **Fitness:** Strava, Garmin, Fitbit, Oura, Whoop, Withings, Wahoo. Workouts and sleep also fall under Apple's rules on health data, so our privacy policy would have to name each number first. The notes list what it must say.
- **OmniFocus.** Its name needs written permission.

**A pasted token is for the person's own script.** These services tell makers to use a registered sign-in instead: Notion, Todoist, ClickUp, Asana, Linear, Calendly, RescueTime, RevenueCat, Railway, Netlify, Fastmail, Tempest, Nuki and Zotero (which also allows a key made only for one app). So an example may show the script, and a ready-made widget waits for OAuth.

**Where we may not ask for a token at all.** Seven services go further, and their words are about an app like ours. For them we make no example, no guide and no Edit with AI step that asks a person to make a token or paste one. The road is a sign-in that we register, or the service's yes. What a person writes for their own account is between them and the service; for Canvas even that is probably not allowed.

- **Hardcover** ([getting started](https://docs.hardcover.app/api/getting-started/)): "Never ask a user to paste a PAT into your app." A PAT is a token that a person makes for themselves. Its page also speaks of "tools or scripts that have to use PATs"; whether that could mean us, only Hardcover can say.
- **Canvas** ([its guide to signing in](https://developerdocs.instructure.com/services/canvas/oauth2/file.oauth)): "asking any other user to manually generate a token and enter it into your application is a violation of Canvas' API Policy". [The policy](https://www.instructure.com/policies/canvas-api-policy) also bars use without a partnership, unless Instructure, its maker, says otherwise.
- **Jira and Bitbucket** ([Atlassian's security rules for apps](https://developer.atlassian.com/platform/marketplace/security-requirements/)): "An application must not collect or store credentials belonging to Atlassian user accounts such as user passwords or user API tokens." The rules are for apps in Atlassian's own store. For Jira, [its page on tokens](https://developer.atlassian.com/cloud/jira/platform/basic-auth-for-rest-apis/) says the same of every app that collects them. For Bitbucket we take the careful reading.
- **Intervals.icu** ([its terms](https://www.intervals.icu/api-terms) from 31 December 2026): an app for many people must use OAuth or another approved way "rather than collecting or sharing personal API keys".
- **Rachio** ([getting started](https://rachio.readme.io/reference/getting-started)): nobody may "collect or use Rachio customers' API keys" in a product that is sold, without its written yes.
- **Roblox** ([its page on keys](https://create.roblox.com/docs/cloud/auth/api-keys)): "Do not use prefill links to request API keys from other Roblox users. This violates the Creator Third-Party App Policy. Use OAuth 2.0 to request access to their resources." A prefill link is one that opens its key form with the choices made. We have not read the policy itself.

These pages were read on 24 December 2026. On 26 December we searched all the pages we had saved for this rule and read what the search found. A service whose page we could not read, or whose words the search missed, may have it too.

**Keys itself is an open point here.** It will save any key that a person brings, for any site they type. Atlassian's words are about storing, not only asking. Whether a person who saves such a token there, unasked, is covered by them is not settled, so read this again before Keys ships.

**AI limits.** These terms limit AI in some way: Spotify, Deezer, SoundCloud, Genius, TMDB, Last.fm, Hardcover, MangaUpdates, The Guardian, Slack, Telegram, Fastmail, Google Maps, Reddit, Wolfram Alpha, Oura, Whoop and Strava; Asana bars sharing its content with others. Most bar training a model, not one question about one person's data. **Strava goes furthest:** nothing it returns may reach an AI, even if the person agrees. Twitch's and IGDB's answers may not be shared with a third party, so they may not go to an AI either. Philips Hue's documentation counts as confidential, so do not feed it to an AI either. **The safe rule for Edit with AI: it sees the script and made-up answers, never a service's real answer.**

**Kept answers.** A widget keeps its last answer. Wordnik, Spoonacular and Wahoo bar that, so they are not self-service here, whatever their free key says. Strava allows seven days at most, and Twitch and IGDB 24 hours at most, so a widget must drop an older answer. WeatherAPI.com allows 60 minutes for the weather now and 24 hours for a forecast. Oura, Whoop and AeroDataBox allow it only as long as needed, and Nuki no lasting copies. What a person deletes at Strava must also be gone from the widget within 48 hours. No Google Maps or Google Pollen content may stay on a widget that keeps its last picture. We still count those two as self-service, because a person's own script may show an answer in the app and keep nothing; no widget of theirs can.

**Refreshing by itself.** Withings bars every request that the person did not start, so no widget that refreshes by itself may use it, not even the person's own. MET Norway asks phones to fetch only while the app is in use. Ticketmaster may block an app whose calls mostly do not come from a tap.

**Safety at home.** A widget may show whether a lock or garage door is shut. No single tap in a widget ever changes a lock, door, alarm, oven, hob, fireplace or heater. This matters for Home Assistant, openHAB, Homey, SmartThings, Hubitat, Nuki, Bond and Miele. **On Hubitat, just reading an address can act:** one turns on a light, another sets a door code, another arms the alarm. A refresh or a second try would repeat it. So a Hubitat widget reads only the list of states, and the person shares only sensors and lights with it.

**Secrets that must stay on a server.** Whoop says its secret must not be in an app. A person may register an app of their own there, but a script on an iPhone would go against Whoop's words, so we make no example for it.

**Decide before we ship:** BALLDONTLIE (also sells betting odds), Beeminder (takes money pledges), RevenueCat (shows a business's income).

## 4. What in the app holds services back

Counted by script from the "Runs in" column, self-service rows only. A service counts under its first word.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 4. What in the app holds services back, scrolls sideways" style="--tw:960px" markdown="1">

| What is missing | Services it would open | Where the plan is |
|---|---|---|
| **An ordinary key that a widget may use by itself** | 108 | Our plan for Keys. Planned, not built yet. For two of the 108, Google Maps and Google Pollen, only the app may show the answer. For five more, Jira, Bitbucket, Intervals.icu, Rachio and Roblox, only a person's own script may use the key ([part 3](#3-what-a-person-may-do-and-we-may-not)). |
| **Servers at home on plain http** | 27. The app's code can reach them while it is open. Two things are not done: the iPhone's question about the local network has no words of ours yet, and nobody has tried it on a phone. | For a widget by itself: none, on purpose. [builder-server-data.md](builder-server-data.html) keeps https only. A person whose server has an https address needs only the Keys plan. |
| **OAuth, a sign-in on the service's own page** | 24, with two exceptions among them: Withings only when the person runs the script, and Whoop not at all, since its secret must not be in an app | A later part of our plan for Keys. The person registers their own app. A service that takes only an https return address cannot be done without a web page of ours. |
| **A question sent by POST, from a widget by itself** | 11. They work in the app today, though for Hardcover only as a person's own script. | None yet. |
| **A POST sign-in that gives a short-lived token** | 7 | A later part of our plan for Keys, in the app only. NewsBlur's cookie sign-in is not in it. |
| **Files and Shortcuts** | 5. No sign-in is missing here. The widget is only as fresh as the file. | None needed. |
| **`ssl`, for mail boxes by IMAP** | 1 row, but it stands for Gmail, iCloud, Fastmail and most other mail | None. ADR-009 calls it "a candidate for 1.1 if users ask for it". |
| **Smaller gaps** | Signed requests (SwitchBot: possible in the app); Apple Reminders permission (`n032`); CalDAV's own verbs; MQTT (Bambu Lab); binary transit feeds | None yet. |

</div>


**Already open:** 80 services need nothing new, and 9 more come in through iPhone Calendar. No script in the app reads an `.ics` file by itself yet, so the Calendar road is the one to teach.

What I would build first: Keys, then OAuth. Keys opens the most, and OAuth is also the only allowed road to a ready-made widget for the big task apps.

## 5. Agreements worth asking for

Only the Investors can write to these companies, sign, or pay. No terms below are promised to say yes.

1. **Transit, the app, for its API.** It claims 1,500 cities in 37 countries, so one yes could put next trains and buses on Home Screens in all of them (5 widgets). *Unread:* its terms and its manual. *Ask first:* may people's own phones call it, and are New York and New Jersey in it? This is the one I would ask for first.
2. **OverDrive, for loans.** The Investor's own question (5 widgets). It needs a partner library, a review, a key for each library, a server of ours to hold the secret, and written leave for reminders. OverDrive says it cannot give access to independent developers now ([part 1](#1-the-answer) has its words).
3. **Home Assistant, for the use of its name** (13 widgets). The widgets need no agreement. Only the name does. *Unread:* clear words on the name.
4. **Samsung SmartThings** (5 widgets). A lasting sign-in and its developer terms. *Unread:* those terms.
5. **IGDB, for games** (2 widgets, on every console). Xbox, PlayStation and Nintendo gave us no road.
6. **TMDB** (4), **Slack** (3), **Canvas** (3).
7. **Strava's review** (4) and **Spotify's business tier** (5) come last. A yes from Strava is at its own choice, and its data may be kept only seven days and never reach an AI. Spotify's tier would not <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span> its rules on selling, mixing and AI. For runs, a file the person exports is the easy way.

**These need money, not a signature:** Open-Meteo's paid plan (12 widgets, in every country) and Transitland's pay-as-you-go plan (3 widgets, many cities).

**One Google app registered by the company.** It would open Google Calendar with places and far dates, the unread count in Gmail, Google Tasks and private Sheets, and perhaps Classroom and Analytics. People would tap "sign in" and make nothing themselves. Google checks an app that reads this kind of data. Until it has, at most 100 new people may sign in, past a warning. Reading the text of mail also needs a security check every year, so leave that out. One more rule of Google's: "Developer credentials may not be embedded in open source projects" ([its terms for makers](https://developers.google.com/terms), read on 24 December 2026). Until then a person can make their own Google project, for their own account; whether that sign-in comes back into our app is untested. After Google: one Microsoft app (Outlook and To Do), then one Atlassian app (Jira).

## 6. What the in-app AI may tell a person now

For T-9805: the 32 self-service rows above that open 5 or more, and Hubitat, because a wrong address there can do harm. A free way first, then paid. These lines fit the app's code as it is on 2026-12-24, before Keys is built; nobody has tried them on an iPhone. "In the app" means the widget shows the last answer and does not fetch by itself. The AI never asks for a key in the chat: the key goes into the app's Keychain (`pywidget.keychain`).

1. **Home Assistant:** Free: with your server's address and a token, a script can read it in the app. The token can do all that you can, so the script only reads. Paid: its cloud subscription gives an https address from anywhere.
2. **openHAB:** Free: at home, with your server's address and a token its administrator makes, in the app. Away from home is not settled.
3. **Open-Meteo:** Free: no key, and a widget can fetch it by itself, for your own use. Paid: only for commercial use.
4. **iPhone's own calendar:** Free: say yes to the iPhone's question once. Every calendar on the phone works.
5. **Google Sheets:** Free: publish the sheet to the web and give its address. Anybody with the address can then read it. A private sheet cannot be read yet.
6. **Your own JSON address:** Free: give any https address that needs no key.
7. **MET Norway:** Free: no key. It is the app's own weather source, and it asks phones to fetch only while the app is in use.
8. **GitHub:** Free: public facts need no key. Your own builds and pull requests need a token that can only read one project, in the app. Unread notices need a broader token, so leave them out.
9. **Notion:** Free: make a connection in Notion, not a personal token, and let it see one page. It works in the app.
10. **Any calendar link:** Free: add the link to iPhone Calendar, then a widget can read it.
11. **511 SF Bay:** Free: ask 511 for your own token. It works in the app.
12. **Hubitat:** Free: turn on Maker API on your hub and use its cloud address, in the app. Share only sensors and lights, and leave its alarm switch off: reading a wrong address there can set a door code. The whole address is a secret.
13. **US National Weather Service:** Free: no key, US only, and a widget can fetch it by itself.
14. **Todoist:** Free: copy your own token from its settings. It works in the app. Do not make a new one: that signs you out on all your devices.
15. **Obsidian:** Free: pick the folder of your notes in Files.
16. **Hardcover:** Not yet: it tells apps never to ask people for a token, so it needs a sign-in that the app does not have. Free: type the book, the page and the percent in Setup.
17. **Readwise:** Free: an RSS feed or your own file of quotes. Paid: with a Readwise plan, your own token, in the app.
18. **Raindrop.io:** Free: make your own app in its settings and copy the test token. It works in the app.
19. **RSS or Atom:** Free: give the feed's address.
20. **Wikipedia:** Free: no key.
21. **Spotify:** Free: what plays in Apple Music needs only a permission. Spotify itself needs Premium and a sign-in that the app does not have yet.
22. **Google Calendar:** Free: add your Google account in iPhone Settings, then a widget reads it.
23. **CalDAV (Fastmail, Nextcloud):** Free with your account: add it in iPhone Settings, then a widget reads it.
24. **TripIt:** Free: add your private TripIt calendar address to iPhone Calendar.
25. **Flights:** Free: AeroDataBox has a small free level with your own key, in the app; or type the flight in. Paid: its larger plans, or FlightAware for each question.
26. **WSDOT:** Free: ask for a code with your email. It works in the app.
27. **OpenWeather:** Free: the National Weather Service or MET Norway needs no key. OpenWeather needs your own key, and one of its plans a card.
28. **Homey:** Not yet: it needs a sign-in that the app does not have.
29. **Philips Hue:** Free: at home, with the bridge's address and a key made by pressing its button, in the app. Its terms are for adults only.
30. **Shelly:** Free: with the server address and key from its app, in the app.
31. **SwitchBot:** Free: with your own token and secret, in the app. For your own use only.
32. **Your own server or Raspberry Pi:** Free: at home by its address, in the app. With an https address and no key, a widget can fetch it by itself.
33. **Steam:** Free: ask Steam for your own key. It works in the app. Do not share the key.

**When a person asks for Canvas, Jira, Bitbucket, Intervals.icu, Rachio or Roblox:** say that the service does not let an app like ours ask for its token, and that we have no sign-in with it yet. Give no steps for making a token. Why: [part 3](#3-what-a-person-may-do-and-we-may-not).

**When a person asks for a library:** say that OverDrive and Libby give no keys to people, then offer the calendar feed of due dates, then a title and date typed in Setup. Paid: Library Elf, $12 a year.

**When the service is not on the list:** say that we have not settled it, look for a feed, a calendar address or an export, and never suggest copying a password or a signed-in session.

## 7. What is not settled

- **Nothing here was run.** No key was used, and no service at home was reached from an iPhone.
- **95 services are not settled.** Most of their pages refused our reader or came back empty. We asked once more and left them.
- **OAuth back into our app** is untested with a person's own Google project.
- **Many people, each pasting a key into one app:** YouTube, Steam and Telegram do not say plainly whether that is one app or many.
- **How far we read:** the notes read long terms by their parts on use, storing, money and AI, not word for word.
- **Self-service, but with terms we could not read in full:** OpenWeather, PurpleAir, RetroAchievements, Rebrickable, OpenSky, Codeberg, ClickUp and Clockify. Their other pages offer a key or an open address; read their terms before you rely on one.

**Pages worth an Investor opening,** since they refused us. Best first:

1. Transit's API terms and manual: `api-doc.transitapp.com`
2. Notion's developer terms, and Todoist's terms: both sent us to an address that refused
3. SmartThings' developer terms
4. Transport for London's data terms: `tfl.gov.uk`
5. WMATA's licence: `developer.wmata.com/license`
6. GitLab's API terms, stopped by our own terms guard
7. Tesla's developer pages: `developer.tesla.com`
8. Discord's developer terms
9. ListenBrainz's terms: `listenbrainz.org`

## 8. Who checked it

Odalys opened many of the pages again, in all eleven groups: check.md for nine of them, check-2.md for smart home and school. She found no invented quote. By her count, 254 services hold, 59 hold with a correction, 6 were wrong, and 73 she could not check. The other 33 of the 425 entries are in none of these counts. Her corrections to routes, ready-made widgets and safety are on this page. Each group note now carries them too, with the smaller duties, marked "corrected after the second read", so read a service's note before building on it. The eleven notes have 425 entries and this page has 415 rows, because nine services stand in two notes and one entry (film cameras) is a person's own log, not a service. The recount in part 2b is mine alone, and nobody has checked it.

**No second reader has checked these entries.** She lists them as not reached, or neither of her files names them. Read their pages again before we build on one.

- **Libraries:** a library's own feed other than ARL's, Readeck, The StoryGraph, Kindle, Kobo, Goodreads, Pocket, Instapaper, Feedly, Palace, Project Gutenberg and Gutendex, Evergreen, SirsiDynix and Sierra, LibraryThing, The New York Times; and RSS as a way in.
- **Music and film:** Apple Music's licence, Tidal, Pocket Casts, Overcast, Jellyfin, Subsonic, Cover Art Archive, Letterboxd, Trakt; and podcasts by RSS.
- **Travel:** Wiener Linien, Transport for London, WMATA, MTA, FlightAware, FAA airport delays, National Rail, Sydney, Berlin, Deutsche Bahn, Navitia, Amtrak, TransLink, Mapbox, TomTom, OpenRouteService, 17TRACK, TrackingMore, aviationstack, Open Charge Map, ParkAPI, TollGuru, FedEx, DHL, Lyft.
- **Smart home:** IKEA Dirigera, eufy, Uptime Kuma, Tuya, Netatmo, Airthings, Roomba and Roborock, August and Yale, Synology; and Home Assistant's paid remote address.
- **Notes and tasks:** Things, Joplin, Standard Notes, Airtable, Microsoft To Do, Google Tasks, Apple Reminders and Notes.
- **Calendars and mail:** the iPhone's own calendar, CalDAV, iCloud by address, Outlook through Microsoft, Proton, Nager.Date, IMAP, and ntfy's terms.
- **Developer tools:** GitLab, Gitea, Fly.io, PagerDuty, Umami, App Store Connect, Homebrew; and Datadog's quote, which she could not find again.
- **School:** Moodle, PowerSchool, Quizlet, Duolingo.
- **Weather:** Apple's WeatherKit, Tomorrow.io, Davis, Ambient Weather, Ecowitt, Weather Underground, Avalanche Canada, NOAA space weather, Ambee.
- **Games:** PlayStation, Nintendo, BoardGameGeek, eBird, iNaturalist, Ravelry.
- **Fitness:** Apple Health, Suunto, Komoot, parkrun.
{% endraw %}

</div>
