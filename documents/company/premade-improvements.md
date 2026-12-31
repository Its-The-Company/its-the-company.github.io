---
layout: "default"
title: "Improvements to single Gallery widgets, noted and not built"
section: "documents"
description: "For Evan and Jeremy. Evan, December 30, 12:27 PM ET (#688)): no individual widget is changed for now; their improvements are noted here, and the two of you choose the final list. Today&#x27;s Gallery widgets only prove what\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/premade-improvements.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span><span><code>ops/plans/premade-improvements.md</code></span></div><h1>Improvements to single Gallery widgets, noted and not built</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
For Evan and Jeremy. Evan, December 30, 12:27 PM ET (#688)): no individual widget is changed for now; their improvements are noted here, and the two of you choose the final list. Today's Gallery widgets only prove what widgets can do. They aren't part of the finished app.

When a newcomer trips on one of these and the cause is in the Builder, or in something every widget uses, that cause is mended as usual and isn't on this list.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:1280px" markdown="1">

| Widget | What could be better | Found by | If you keep the widget |
|---|---|---|---|
| Habits | At Large it says "Tap a habit to log", but a tap only opens the app. The words "Tap to open" are written and tested, and not put in | Newcomer tests, December 30 | T-14869, ready to put in |
| Habits | A tap on the Home Screen should tick the habit | Newcomer tests | T-14870, not started |
| Habits, Countdown | Made-up entries stay beside your own; the first one of yours should clear them. In Habits they make the streak wrong | Newcomer tests | T-14876, not started |
| Quote | No setting for its words: people had to delete them and add new ones | Newcomer tests | No task |
| Sun, Small | The time stands under the refresh button | Our own look at the pictures | The general mend (words keep clear of the button) may cover it |
| Steps, Small | The number touches the refresh button | Our own look at the pictures | The same |
| Crayon | Evan's own version goes in, as Evan asked, once the Builder's repairs are in | Evan | T-14813 |
| Loud comic | The letters of its shadow don't match its words | Our own look | No task |
| Dice, Day phases, Dot | Some values in the code do nothing when changed, since Setup decides | Newcomer tests, December 30 | T-14920, started |
| Overlap clocks | VoiceOver and the shared hours don't follow a 24-hour phone | Our own look | T-8434, not started |
| Countdown, Distance, Altitude, Storage, Overlap clocks, GitHub | An extra-large size, for iPhone and iPad | Our own look | T-7551, not started |
| Several | Words, names and times cut short on small iPhones | Our own look | T-14755, not started |
| Five board games | Hard to read on a tinted Home Screen | Our own look | T-13223, not started |
| Steps | On a device that can't count steps, it should say so before asking for a permission | Our own look | T-13830, not started |
| Sky, Day progress, Word duel | They can show an old picture some hours after their last update | Our own look | T-12181, not started |
| Patterns, Claims | Follow the colors a person picked | Our own look | T-12711, not started |
| Dice | VoiceOver reads the result several times | Our own look | T-14560, not started |
| Counter from a web address | Read a goal typed the French way, and say so when it can't be read | Our own look | T-15164, not started |
| Site status | With five sites, the day's history is cut short | Our own look | T-13470, not started |
| Quote | Its list of quotes carries a note of ours, with a name, in a file people get. It is a value in the code, so it stayed | The check that shipped files carry no notes of ours | T-14911; then take its line out of `ALLOWED` in `test_shipped_text.py` |

</div>


**New widgets we thought of.** Nobody has asked for these and none is built. Pick any you like: Night line (day and night on a map with your cities), Island light (an island lit by your own sun), Woven cloth (a new cloth each day), Light year (your year of daylight), Two-ink photo, Photo reveal (a photo uncovered as you near a goal), Inked walk (your last walk drawn in ink), Steady line (are your numbers going up or down), Bin day (which bin goes out tonight), and Crest of the day (a sea whose tallest wave shows the time). Tasks T-12960 to T-12968 and T-12970.

The list grows as we find more, one short line each. The full words of each task number are kept in ops/board_points/T-15199.md.
{% endraw %}

</div>
