---
layout: "default"
title: "Review: T-4183 lane, 1df22cde39 (T-8111 finishing) and e13f7a46a2 (handoff), Idris"
section: "documents"
description: "Acceptable. The no-time path stores only after gate has passed, through the same store as the live path (dropped while cacheAllowed is false, file protection, out of backups), and the fix it stores is exactly the one\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4183-1df22cde-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 52 · Sat Dec 12</span><span><code>pywidget/docs/reviews/t4183-1df22cde-pernille.md</code></span></div><h1>Review: T-4183 <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>, 1df22cde39 (T-8111 finishing) and e13f7a46a2 (handoff), Idris</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille, 2026-12-12 ~6:45 PM ET. Branch personal/b; branch-only diff (`main...HEAD`): the PNG and
ops/plans/T-4183-handoff.md. No app code changed. No Xcode run by me.

## Verdict: PASS

## What I checked

- **The picture.** pywidget/app-guide-shots/t8111-size-menu-17e.png, 1170x2532. Countdown's Setup, Size menu open:
  Small (ticked), Medium, Extra large, Extra large portrait, divider, Lock Screen circular, Lock Screen rectangular,
  Lock Screen inline. Seven names, whole words, no WidgetKit ids. This settles my M1 on e7d1e329ab.
- **It is the run's own picture.** Exported the attachments of ops/runs/t4183-shots-1212.xcresult: attachment
  `t8111-countdown-size-menu` (PNG) has the same SHA-1 as the committed file (ec8eb1dc...); its text twin reads
  `Small | Medium | Extra large | Extra large portrait | Lock Screen circular | Lock Screen rectangular | Lock Screen inline`,
  word for word the commit message.
- **The device.** Run log ops/runs/xcodebuild-20261212-180214.log: `-destination "platform=iOS Simulator,name=iPhone 17e"`;
  build log xcodebuild-20261212-163710.log: `TARGET_DEVICE_MODEL\=iPhone18,5` (the 17e). 2 executed, 0 failures
  (6:03:34-6:06:59 PM). The test checks each of the seven buttons by name (log lines 399-405) before it attaches.
- **Host.** The host_keep store holds a pass for every one of the 50 suite/interpreter keys of this tree (both
  interpreters; host_keep.jsonl 6:20:21 PM, task T-8111, code 0). I did not recount the 7742 figure.
- **Done when** (board line): seen on the 17e, all seven named, a test reads them; builder.md names them (line 120-121,
  unchanged, correct). Met.
- **Trailers.** Plain is true of what the picture shows and fits a non-engineer. Evidence is the committed PNG.
  `ws: editor` is a valid id in ops/workstreams.json and fits the Builder.
- **Handoff.** Agrees with the run log, the xcresult and the scratch copy: the Distance PNG in scratch
  (988FE0EA...) has the same SHA-1 as the bundle's `t4468-4-distance-setup` attachment.

## Findings

- **L1** ops/plans/T-4183-handoff.md quotes the Distance spoken words as "...south of you as of 6:04 PM"; the
  attachment `t4468-distance-spoken` reads "...south of you, as of 6:04 PM". A missing comma, but a quoted string
  should be the string.
- **L2** The handoff's "Seen, not fixed" (Units shows Miles while the widget says km; distance.json's default
  "device" is not one of its options) has no board line yet. It is a user-visible wrong state on a premade; it
  should get one before it is lost in a handoff.

## T-4468 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> (46501714ba's question)

Acceptable. The no-time path stores only after `gate` has passed, through the same `store` as the live path
(dropped while `cacheAllowed` is false, file protection, out of backups), and the fix it stores is exactly the one
`sample` would have served and stored with any time left; refreshing the cache from a young system fix the person
already allowed is what the cache is for.
{% endraw %}

</div>
