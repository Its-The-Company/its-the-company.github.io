---
layout: "default"
title: "Map outlines, and borders people disagree on"
section: "documents"
description: "T-14140, part 1. Wrenna, 27 December 2026. This comes before any outline goes in the app. Information, not legal advice. Counts are from Natural Earth&#x27;s own files, version 5.1.1, dated May 2022."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/map-outlines-and-borders.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 68 · Mon Dec 28</span><span><code>pywidget/docs/research/map-outlines-and-borders.md</code></span></div><h1>Map outlines, and borders people disagree on</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-14140, part 1. Wrenna, 27 December 2026. This comes before any outline goes in the app. Information, not legal advice.
Counts are from Natural Earth's own files, version 5.1.1, dated May 2022.



## What I recommend

Take Natural Earth's 1:50m "countries" file, and draw The Rest as one land with no lines in it, so a border shows only around a ticked country. Cut the disputed places out as pieces of their own that ticking a country never fills; the list shows each one, unticked, under every country that claims it. A person who disagrees ticks or unticks the piece, but can't move a line. We don't pick the pieces: they are the places on Natural Earth's own list of 28 disputed areas that its country-by-country views don't agree on, which gives 24.

**Taiwan, Kosovo and the Falklands aren't pieces.** The views disagree about them too, but they aren't on that list: each is a whole country or territory in the file. So each is listed once, under its own name, as in iOS, and ticking China, Serbia or Argentina never fills it. That is a choice as well, and part of the first question below.

**What it costs.** Ticking Ukraine leaves Crimea and two parts of the east plain until the person adds them. Ticking India leaves Jammu and Kashmir and Arunachal Pradesh plain. Some people will dislike that, and it **does not meet** the Indian or Chinese rules below. "Neutral" doesn't mean "safe".

**No dashed line:** in The World at Medium, 20 of the 24 pieces are under 4 points at their widest. Crimea is 3.5 by 1.6.

## 1. How Natural Earth draws them

It shows borders "according to their de facto status": "We show who actually controls the situation on the ground". It says this "does not please everyone", and recommends combining its countries and disputed areas "to match [your] particular political outlook" [1]. I tested a point inside each place:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. How Natural Earth draws them, scrolls sideways" style="--tw:853px" markdown="1">

| Place | In the 50m countries file | The file's own note |
|---|---|---|
| Crimea | Russia | Admin. by Russia; Claimed by Ukraine |
| Taiwan | Its own country | Self admin.; Claimed by China |
| Kashmir | Split: India, Pakistan, and Aksai Chin in China | India's part claimed by Pakistan; the others by India |
| Arunachal Pradesh | India | Admin. by India; Claimed by China |
| Western Sahara | West in Morocco, east its own | West: Admin. by Morocco; Claimed by Western Sahara |
| Kosovo | Its own country | Type "Disputed" |
| West Bank and Gaza | Palestine (no Gaza at 110m) | Partial self-admin. |
| Northern Cyprus, Somaliland | Each its own country | Self admin.; Claimed by Cyprus / by Somalia |
| Falklands | Their own | Admin. by U.K.; Claimed by Argentina |

</div>


**Points of view** exist at 10m only. The download has 33: ISO, "top-level countries", and 31 countries, China, India, Pakistan, Russia and Ukraine among them (all 31 are in the saved parts). **Thirty of those 31 give Crimea to Ukraine.** The plain file would fill it when somebody ticks Russia.

## 2. Apple's rules and countries' laws

- **Apple.** The review guidelines don't mention borders. Section 5: apps "must comply with all legal requirements in any location where you make them available" [2]. In 2019 Apple showed Crimea in Russia to users in Russia, because of a law there; elsewhere its maps drew no international border around it [3]. I found no report of an app refused over a map's borders.
- **India.** Whoever "publishes a map of India, which is not in conformity with the maps of India as published by the Survey of India" faces up to six months in prison, a fine, or both, on the Government's complaint only [4]. This is a police website's copy; I couldn't check that it is current.
- **Mainland China**, in my own reading of the Chinese: a world map touching China's border must show its whole territory, by the state's standard drawing (articles 9, 10); public maps need official review, except simple ones such as metro maps (15); so do imported products with a map on them (16); fines reach 200,000 yuan (49 to 54) [5].
- **Pakistan.** A 2020 law reportedly sets up to five years in prison for unofficial maps. I saw this in a search result only [6].
- **Russia.** A bill on maps that dispute its territory passed a first vote in December 2022 [7]. In May 2023 it had not been adopted [8]. I couldn't settle what came next.

**Not settled:** whether a small map in a widget counts as "publishing" or needs China's review; whether these laws reach a developer abroad; Vietnam, Argentina and Turkey; India's 2021 map guidelines (the official site couldn't be read). I found no recorded choice of the countries Amper is sold in. Leaving out mainland China is already waiting for the Investors, because of Edit with AI (`docs/release/submission-answers.md`).

## 3. Which file, and how small it gets


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3. Which file, and how small it gets, scrolls sideways" data-n="2" style="--tw:380px" markdown="1">

| "Countries" file | Places | Points | Shape file |
|---|---|---|---|
| 1:110m | 177 | 10,654 | 181 KB |
| **1:50m** | **242** | **99,613** | **1.6 MB** |
| 1:10m | 258 | 548,471 | 8.8 MB |

</div>


- **110m is out.** It lacks 65 of the 50m places, 29 of them sovereign states: Malta, Singapore, Bahrain, Maldives, Mauritius, Monaco, Barbados, Samoa and others.
- **"Countries", not the other two.** "Sovereignty" (201 places) folds Greenland into Denmark. "Map units" (265) splits countries further.
- **In the app: about 291 KB,** under the 300 KB limit: 41,163 points, plus a rougher copy for The World. Small countries keep all their points (Malta 14, Singapore 8), so they look angular up close.
- **On a widget: 1,817 points** for The World at Medium with the four countries pictured; 2,031 with twelve. With many more ticked, or Canada (4,126) or Russia (3,229) up close, the map must be thinned further, as Amper does with Shapes today.
- **Dots.** 105 countries are under 3 points at Medium. Draw a dot only for a ticked one. (As built, 28 December: judged at the smallest Home Screen size the map is in, never at the Lock Screen's when it is in one.)

All 31 views agree on four more places in the disputed file, so they stay whole: Transnistria, North Borneo and two river headwaters in South America. Some of the file's notes, such as Artsakh's, may be out of date.

## 4. Names and codes

- **Codes:** the two-letter ISO list, plus XK for Kosovo, as iOS and our city list do. Read the file's `ISO_A2_EH` column; plain `ISO_A2` has "CN-TW" for Taiwan.
- **Names:** iOS's own, in the person's language, so the wording is Apple's: Taiwan, Kosovo, Palestinian Territories, Western Sahara, Türkiye, "China mainland". (US English, checked on a Mac, not an iPhone.) "China", "Turkey", "Palestine" and "UK" may not match, so we need a short list of other accepted names.
- **No code:** Somaliland, Northern Cyprus, Crimea and the other pieces, except Western Sahara (EH). iOS has no names for the two I tried, Somaliland and Northern Cyprus. We write and translate these names ourselves, and find the places by name only. We don't invent codes.
- **A code but no shape of its own:** 25 in iOS's list, some not countries (EU, UN). French Guiana, Réunion, Guadeloupe, Martinique and Mayotte are inside France. The app should say so instead of failing silently.

## 5. The Investors' two choices

1. **Whose lines?** (a) Pieces of their own, with Taiwan, Kosovo and the Falklands under their own names only: **my pick**. (b) The file as it is: simpler, but ticking Russia fills Crimea. (c) The view of the person's own country: closest to what each expects, but we'd ship 31 answers, and one widget would change from phone to phone.
2. **India, mainland China and, to be safe, Russia and Pakistan?** **My pick: don't offer the map there until somebody qualified has checked.** Russia is in because Apple changed its map there over a law, and I couldn't settle the newer bill. It's easy to undo. Whether Amper can hide it by country is untested. I haven't checked Natural Earth's Indian and Chinese versions against the official maps, so they aren't an answer yet.

**For the build:** a line of its own in `licenses/components.json`, and a check that no country's shape disappears (my trial cut lost Saint Helena).

## Sources

Read on 27 December 2026 unless noted; parts, addresses and times are in `research/inbound/t14140-maps/`. [1] Natural Earth, [disputed boundaries policy](https://www.naturalearthdata.com/about/disputed-boundaries-policy/), [terms (public domain)](https://www.naturalearthdata.com/about/terms-of-use/), [downloads](https://www.naturalearthdata.com/downloads/). [2] Apple, App Review Guidelines, our copy of 26 December in `research/inbound/apple/`. [3] [RFE/RL, 2019](https://www.rferl.org/a/apple-reevaluates-map-policy-crimea-ukraine-russia-dispute/30300084.html). [4] [Criminal Law Amendment Act, 1961](https://www.mahapolice.gov.in/uploads/acts_rules/TheCriminalLawAmendmentAct,1961.pdf), section 2(2) and (3). [5] [Map Management Regulations](https://www.gov.cn/zhengce/content/2015-12/14/content_10403.htm), State Council of China. [6] The News (Pakistan), story 723903, not opened. [7] [Meduza, 2022](https://meduza.io/en/news/2022/12/20/draft-bill-to-outlaw-maps-that-dispute-russia-s-territorial-integrity-passed-in-first-reading). [8] Novaya Gazeta Europe, 25 May 2023, corrected the same day (address in the saved index).
{% endraw %}

</div>
