---
layout: "default"
title: "A server between PyWidget and the weather service: when, and what it costs"
section: "documents"
description: "MET Norway&#x27;s terms were read live on 2026-12-26 at 11:40 AM ET. The page says its last revision was on 2026-11-05. Our saved copy (L16-raw/terms/metno_tos.txt, committed 2026-10-25) is older than that revision. Every\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/weather-server-price.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 66 · Sat Dec 26</span><span><code>pywidget/docs/research/weather-server-price.md</code></span></div><h1>A server between PyWidget and the weather service: when, and what it costs</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, 2026-12-26 (T-12253). Desk research: public pages read signed out, and the app's code at 9012149278. Nothing was
bought, signed up for or asked of anyone. The request card is `ops/requests/weather-server-card.md`.

## In short

- **Not yet.** MET Norway's own FAQ says an app may ask it directly at "moderate traffic amounts", and that a central
  cache is useful as an app nears 20 requests a second. At launch we'd be far below that.
- **It would cost** $5 a month at 1,000 weather users a day, $5 to $9 at 10,000 and $9 to $23 at 100,000, on the host
  that suits it best (Cloudflare). A domain name comes on top, and I couldn't read its price.
- **It would move personal data to us.** Today we receive nothing. With a server, we'd receive each iPhone's internet
  address together with the city it asked about.
- **Come back at 10,000 downloads in all**, or sooner if MET Norway writes to us or slows the app down.

## What traffic calls for a server

MET Norway's terms were read live on 2026-12-26 at 11:40 AM ET. The page says its last revision was on 2026-11-05. Our saved
copy (`L16-raw/terms/metno_tos.txt`, committed 2026-10-25) is older than that revision. Every line below is from
the live page.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What traffic calls for a server, scrolls sideways" style="--tw:640px" markdown="1">

| What it says | Where |
|---|---|
| "Browsers and mobile apps should not contact the API directly, but instead use a local proxy (backend for frontend) server where you can cache data" | Terms, Direct client-to-API connections |
| "Low-volume websites and mobile apps may use simple cross-origin Javascript requests and direct image links, provided the sites identifies itself as described above. If you start generating a lot of traffic against the API, you must set up a caching proxy gateway and route all traffic through this." | same |
| "Anything over 20 requests/second per application (total, not per client) requires special agreement. If you have a mobile app, this means the total traffic from all installations." | Terms, Bandwidth |
| "Sites exceeding this limit are likely to be throttled, possibly also blocked if we cannot contact you for optimization." | same |
| "To guarantee anonymity we recommend using a proxy gateway so that the ip addresses of the users are not revealed to us." | Terms, Personal data |
| "For moderate traffic amounts it is ok to contact the API directly, as it would not benefit much from caching in your backend. However if you begin approaching the 20 reqs/sec limit you will need to start optimizing your traffic, in which case a central cache would be useful" | FAQ, "Can the client apps contact the API directly, or do I need a central proxy backend?" |
| "So far there are only 3 apps with > 20 reqs/sec (excluding Yr), so it is very rare that a properly designed app should need to go over the limit." | FAQ |

</div>


**"A lot of traffic" has no number, and neither has "moderate".** The only number on either page is 20 requests a second, for
every copy of the app together. The FAQ ties the server to nearing that number, so I measure against it. That is my
reading. MET Norway could call a smaller amount "a lot".

Going over 20 isn't something we could buy. The FAQ says to apply for an address of our own there, and names no price.

## What one person sends

From the code (`pywidget/ios/App/Runtime/pywidget/feed.py`, `on_terms`):

- A weather widget asks only while PyWidget is open in front of the person (`IN_USE_HOSTS`). Opening the app is what
  makes it ask, so requests follow openings, not hours.
- For one city, it never asks sooner than an hour after its last ask (`HOST_FLOORS`), nor before the time MET Norway's
  answer says it runs out. A few random minutes are added so that phones don't all ask at once. Changing the city of Next
  24 hours starts afresh, so the new city is asked for at once (`_book` in `pywidget/widgets/premade/weather.py`). I
  don't count those extra asks below, because a person rarely changes city (an assumption).
- An unchanged forecast costs a short "not modified" answer, but it still counts as a request.
- Each widget keeps its own copy. Two different weather widgets for one city send two requests. So does one widget built
  with both weather rows, Weather colours and Weather (the one in numbers), because each row keeps its own
  (`ready_forecast.py`). Such a widget counts as two in the table below.
- The place is one of the 7,342 cities in the app's list, to two decimals (about a kilometre), never the iPhone's location.

A script a person writes themselves can also ask MET Norway, without the hourly floor. T-12126 (open) closes two other
ways a request can leave while the app is closed. Neither is counted below.

**Assumptions. None of these is measured, because the app isn't out:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What one person sends, scrolls sideways" data-n="2 3" style="--tw:431px" markdown="1">

| | Usual | Busy |
|---|---|---|
| Weather widgets a person has | 1 | 2 |
| Times a day the app is opened when an ask is due | 2 | 4 |
| Requests per person per day | **2** | **8** |

</div>


- "User" means a person with a weather widget who opens PyWidget that day. People without one send nothing.
- The busiest second carries 10 times the average, the same factor as [`ops/plans/hosted-server.md`](../company/hosted-server.html). A month is 30 days.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What one person sends, scrolls sideways" style="--tw:861px" markdown="1">

| Users a day | Requests a day, usual / busy | Busiest second, usual / busy | With a server, sent on to MET Norway at most |
|---|---|---|---|
| 1,000 | 2,000 / 8,000 | 0.2 / 0.9 | 0.1 a second on average |
| 10,000 | 20,000 / 80,000 | 2.3 / 9.3 | 0.7 a second |
| 100,000 | 200,000 / 800,000 | **23** / **93** | 0.7 a second |
| 1,000,000 | 2,000,000 / 8,000,000 | **231** / **926** | 0.7 a second |

</div>


Bold is over 20. **The busiest second reaches 20 at about 86,400 usual users a day, or 21,600 busy ones.**

With a server, the last column stops growing. It asks once per city and shares the answer, so the most it can send is
7,342 cities × 8 times a day = 58,736 a day (0.7 a second), or 176,208 (2.0 a second) if it asked every hour. That
holds only if the whole server shares one store of answers.

## What it costs a month

Prices are from each host's own page, read signed out on 2026-12-26 at 11:40 AM ET, in US dollars before tax. The low figure
is the usual case, the high one the busy case.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: What it costs a month, scrolls sideways" style="--tw:530px" markdown="1">

| Users a day | Cloudflare Workers | DigitalOcean Droplet | AWS Lightsail |
|---|---|---|---|
| 1,000 | $5 | $6 | $5 |
| 10,000 | $5 to $8.81 | $6 | $5 |
| 100,000 | $9.05 to $22.77 | $6 | $5 |
| 1,000,000 | $56.61 to $225.81 | $12 to $48 | $7 to $84 |
| Domain name | **unverified** | **unverified** | **unverified** |

</div>


How each was worked out:

- **Cloudflare Workers** (https://developers.cloudflare.com/workers/platform/pricing/): $5 a month at least, with 10
  million requests, then $0.30 a million. Its shared store (KV) includes 10 million reads, then $0.50 a million, and 1
  million writes, then $5.00 a million. Work beyond 30 million milliseconds is $0.02 a million. I count one read per
  request, one write per ask of MET Norway every 3 hours, and 7 milliseconds a request, the figure in one of the page's own
  examples. Asking every hour instead adds at most $17.62. The free plan stops at 1,000 writes a day, so it doesn't
  hold even 1,000 users safely.
- **DigitalOcean** (https://www.digitalocean.com/pricing/droplets): the smallest size I'd use is 1 GiB of memory at $6,
  with 1,000 GiB of traffic. The next used here are $12 (2,000 GiB) and $48 (5,000 GiB).
- **AWS Lightsail** (https://aws.amazon.com/lightsail/pricing/): $5 (0.5 GB of memory, 1 TB of traffic), $7 (1 GB, 2 TB) and
  $84 (16 GB, 6 TB).
- **Traffic:** 21,784 bytes an answer, the size of our made-up test answer (`pywidget/tests/widgets/fixtures/met-norway-compact.json`).
  Nobody has measured a real one. I count every answer in full, though many would be shorter.

What the table leaves out:

- The DigitalOcean and Lightsail columns are chosen by traffic alone, for **one** machine. I haven't tested whether one
  keeps up at the busiest second, and a restart is a gap. A second machine doubles the figure, and sharing the
  load between them costs more again (not read).
- A domain is needed so that the address in the app is ours and can move to another host. I found no price I could read.
- **Fly.io isn't priced.** Our own guard refused its price page, because we haven't read the terms of the site it now sits on.
- We have no hosting account and no hosting credit. `investors/billing.json` lists only Claude credits.

**Best fit if we build one:** Cloudflare Workers. There is no machine to keep up to date or restart. A
spending limit can be set, but the page says it counts only requests and work, not the store, and that reaching it stops the
server. If a $6 machine is ever rented for the games ([`ops/plans/hosted-server.md`](../company/hosted-server.html)), the weather could
share it for nothing more at small numbers.

## What the server would receive

A server doesn't make the data go away. It moves part of it to us.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: What the server would receive, scrolls sideways" style="--tw:832px" markdown="1">

| | Today | With a server |
|---|---|---|
| MET Norway gets | The iPhone's internet address, the city's coordinates, the time | Our server's address, the city's coordinates, the time |
| We get | Nothing | The iPhone's internet address, the city's coordinates, the time |
| The hosting company gets | Nothing | The same as we do, since it runs the server |

</div>


- **The least it could keep:** the forecast for each city and when it runs out, with nothing about who asked. It would write no log of
  addresses. It still has to receive the address to answer, and the host may keep records of its own. How long, I
  couldn't find: [`ops/plans/hosted-server.md`](../company/hosted-server.html) notes that the Cloudflare agreement counts internet addresses in logs as
  personal data.
- **MET Norway** could no longer link a place to a person. That is what its terms recommend a server for.
- **Privacy label:** Coarse Location is already declared (#618). A server that keeps nothing about people might allow less,
  but I wouldn't promise it. "No company server" is one of the conditions the label's reasoning rests on (`privacy-label.md`,
  section 2), so the label would be read again.
- **Privacy policy:** the draft says "pywidget sends no personal data to us" and that there is "no server of ours". Both would
  become untrue. It would have to name the host and say what we keep and for how long.
- **European privacy law (GDPR):** we would be handling people's addresses ourselves. That means a data agreement with
  the host, a lawful reason, and an answer when somebody asks what we hold. This is a reading, not legal advice.

## What it costs in work

These are my estimates, not measurements.

- **To build:** a small server, and a change in more than one place in the app. `feed.on_terms` would send the request to
  our server. But the rules that hold requests back go by the service's name: "only while the app is open"
  (`IN_USE_HOSTS` in `feed.py`, `InUseOnly` in `ServiceRecipe.swift`) and "an hour between asks" (`HOST_FLOORS` in `feed.py`,
  `hostFloors` in `BuilderWebReader.swift`). They don't know our server's name, so each needs a decision and a change.
  Tests, a review by someone else, a new build and Apple's review come on top.
- **From the Investors:** a hosting account, a card, a spending limit and a domain. We can't do any of these.
- **To keep running:** an outside check every few minutes and a warning when it fails. On a rented machine,
  security updates and certificates too.
- **When it is down:** widgets keep showing the last forecast they have, and it ages. Every weather widget would now depend on us.
  Today a fault of ours can't stop the weather.
- **Switching needs a new build.** MET Norway's address is inside the app, and also in the weather code the Builder copies
  into people's projects. A redirect in `feed.on_terms` would cover those copies, but only for people who
  update. Older versions, and scripts that call the service themselves, would go on asking MET Norway directly. So the
  switch has to start well before the limit, not at it.

## Recommendation

**Not yet. Rent nothing now, and ask again at 10,000 downloads in all.**

Why that number: if every one of those people opened the app the same day, and all were busy users, the busiest second
would be 9.3 requests, under half of 20. That rests on our assumption that the busiest second is 10 times the average. It
would have to be 21.6 times to reach 20. That leaves room to build and for people to update. The launch plan guesses 5 to 20
downloads a day without help, and at 20 a day it takes 500 days. One post that does well could bring it much sooner.

**The app can't see its own traffic.** It has no analytics, by choice, and a "too many requests" answer stays on the phone
that got it. So the trigger has to be a number somebody can read:

1. **10,000 first-time downloads in all**, in App Store Connect, which only the Investors can open. I haven't checked that
   page's exact wording (unverified).
2. **MET Norway writes to us,** or people report that the weather has stopped updating.
3. **We rent a server for something else.** Then the weather costs little to add, and the privacy side is the question.
4. **The rule changes** so that weather may update while the app is closed. One widget could then ask up to 24 times a
   day, and the figures under "What one person sends" would no longer hold.

**Meanwhile, at no cost:**

- **Wait 3 hours outside the Nordic countries (T-13540).** MET Norway's forecast page (read 2026-12-26, 11:41 AM ET) says "Identical requests should not
  be repeated more often than every 30 mins for the Nordic region, or every 3rd hour for the rest of the world." Our
  floor is one hour everywhere. Unless the answer's own end time is later, we may ask too soon for most of the world.
  This one is worth fixing whatever is decided here.
- **Share one answer per city** between a person's weather widgets, and between the weather rows of one widget. In the
  busy case that halves the requests, if both show the same city. It has no board line yet.
- **Give MET Norway a way to reach us (T-13541).** Its terms ask for an email address, or a link to a website "where we can find contact
  information", and say that without one "you risk being blocked without warning". The app sends our website's address, and the
  press page there says contact details "will be listed here at launch". They need to be there before the app is out.
  The address has to come from the Investors. They asked on #98 and #108 to leave contact details until closer to launch, so
  it comes with that one request (T-1216).
- **Finish T-12126,** the two ways a request can still leave while the app is closed.

**A route I haven't priced:** the Mac mini could read the forecasts and put them in Apple's CloudKit, as #614 proposes for New York
trains. It needs no rented server, and we would receive nobody's address. But it would ask MET Norway for thousands of cities
nobody is looking at, which may break its rule against unnecessary traffic. Look at it first if the trigger is reached and
#614 has worked.

## What is and isn't checked


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: What is and isn&#x27;t checked, scrolls sideways" style="--tw:640px" markdown="1">

| Statement | Standing |
|---|---|
| MET Norway's terms, FAQ and forecast page | Read live 2026-12-26, 11:40 AM to 11:41 AM ET: https://api.met.no/doc/TermsOfService, https://api.met.no/doc/FAQ, https://api.met.no/weatherapi/locationforecast/2.0/documentation |
| The three hosts' prices | Read on their own pages the same day |
| How often the app asks | Read in the code, not observed on a phone |
| Requests per person, the 10-times peak | Assumptions |
| Size of a real answer | Not measured |
| Domain price, Fly.io's prices, how long a host keeps logs | Unverified |
| Whether one small machine is fast enough | Not tested |

</div>
{% endraw %}

</div>
