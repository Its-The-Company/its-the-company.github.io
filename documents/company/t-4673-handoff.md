---
layout: "default"
title: "T-4673 hand-off: where the transit premade stands"
section: "documents"
description: "When it lands, documents/app/outside-data.md (the recipes part) gets its paragraph: second recipe, address &quot;person&quot;, refused mta.info (every host under it) and rrgtfsfeeds.s3.amazonaws.com in feed.get and NetFetch\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4673-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-4673-handoff.md</code></span></div><h1>T-4673 hand-off: where the transit premade stands</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Board line T-4673 (Build the time-of-day transit premade), part of T-5795, shaped by T-6712's plan
(ops/plans/T-6712-timed-screens-outside-data.md s2.5, s2.7, s3).

## Done (this commit)

1. **tools/terms_guard.py closes the MTA.** Every *.mta.info host and rrgtfsfeeds.s3.amazonaws.com are closed hosts
   (CLOSED_HOSTS, MTA_MESSAGE): refused to every company tool. Open: each host's /robots.txt, and the licensing page
   only while its saved copy does not exist (CLOSED_ONCE, a new once-only mechanism). tests/terms_guard_test.py
   section 6 (PASS 90); robots_live, arxiv_pages, crawl_delay and robots_rules tests green. The relay's own feed
   route is not built and nothing opens it yet.
2. **The licensing page was read once** (#420 c7327279928), 2026-12-06 7:23 PM ET:
   research/inbound/mta/mta-licensing-program.html and .txt (cited lic:N), listed in research/inbound/mta/sources.md;
   the reading is in pywidget/docs/research/T-4673-mta-terms.md, "The licensing page". It cannot be read again.

## Not committed: the NYC subway service recipe

Written and read by the Python reader (feed.read_recipe accepts it; feed.refusal refuses api-endpoint.mta.info with
its words), but **no Xcode build has tested it**: two build-for-testing tries ended exit 75 (the clone's two MacBook
runner slots were taken). It was deleted from the working tree. Its plan (feature_session plan T-4477 T-4673):
xcodegen generate, then the build-for-testing run, then PyWidgetTests (ServiceRecipeTests reads the bundle).
Restore it at pywidget/ios/App/Runtime/services/nyc-subway.service.json exactly as below:

```json
{
  "id": "nyc-subway",
  "name": "NYC subway arrivals (through your server)",
  "address": "person",
  "path": "/arrivals",
  "params": [
    {"name": "stop", "label": "Stop ID", "type": "text", "max_length": 12, "default": ""},
    {"name": "routes", "label": "Lines", "type": "picks", "choices": ["B", "D", "F", "M"], "max_picks": 4, "default": ["B", "D"]},
    {"name": "limit", "label": "How many", "type": "number", "min": 1, "max": 6, "default": 3}
  ],
  "outputs": [
    {"name": "fetched_at", "path": "fetched_at", "type": "date"},
    {"name": "feed_at", "path": "feed_at", "type": "date"},
    {"name": "arrivals", "path": "arrivals", "type": "list", "fields": [
      {"name": "route", "path": "route", "type": "text"},
      {"name": "at", "path": "at", "type": "date"}
    ]}
  ],
  "refused_hosts": [
    {"host": "mta.info", "why": "The MTA's feed terms allow its data in an app only from a server that is not the MTA's."},
    {"host": "rrgtfsfeeds.s3.amazonaws.com", "why": "The MTA's static files are the MTA's own server too."}
  ],
  "notice": "These times may not be real time: your server's copy of the MTA's data can be more than a minute behind.",
  "credit": "Data obtained from the MTA and served from your own server.",
  "lag_note_seconds": 60,
  "max_per_day": 144,
  "max_per_run": 1,
  "terms_row": "pywidget/docs/research/T-4673-mta-terms.md",
  "status": "test"
}
```

When it lands, documents/app/outside-data.md (the recipes part) gets its paragraph: second recipe, address
"person", refused mta.info (every host under it) and rrgtfsfeeds.s3.amazonaws.com in feed.get and NetFetch, notice =
the dft:14 lag line (lag_note_seconds 60), credit per dft:13 and 16 (never "provided by the MTA", dft:12), status test
until the Investors choose the release-time server (#420). The stop ID default is empty until the IDs come from the
MTA's static stop list.

## Left, in order

1. The recipe above: restore, xcodegen, build-for-testing, PyWidgetTests, commit with the outside-data.md paragraph.
2. The test relay on the Mac mini (#420 c7327123218): downloads the subway feed politely, decodes it, serves
   GET /arrivals as JSON (shape in T-6712 s2.5) to the Simulator and the mini's own Wi-Fi only; nothing opened to the
   internet. Its feed reads get their own narrow terms_guard route (the feed hosts, from the relay only).
3. Stop IDs for 125 St (downtown) and 34 St-Herald Sq (uptown) taken from the MTA's static stop list, never from
   memory. Note: rrgtfsfeeds is now closed to every tool, so that read needs the relay's route or a <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>.
4. pywidget/widgets/premade/day_phases.py on feed.get and ui.Screens; host test that <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>.scan_source is empty.
5. catalog.json row; pywidget/docs/design/premade-inputs.md phases and inputs.
6. Seen proof on the iPhone 17e Simulator: four views at their times, B and D times from the relay in both transit
   phases. Done-note names the lane, with P and T.
{% endraw %}

</div>
