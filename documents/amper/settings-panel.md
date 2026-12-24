---
layout: "default"
title: "The settings panel: what is missing, hidden, badly named or silent"
section: "documents"
description: "Idris for Maren, T-12770, 2026-12-24. Read in the code only; nothing was run. &quot;New&quot; means I found no open board line for it."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/settings-panel.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-widget-from-layers/settings-panel.md</code></span></div><h1>The settings panel: what is missing, hidden, badly named or silent</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris for Maren, T-12770, 2026-12-24. Read in the code only; nothing was run. "New" means I found no open board line for it.

## The counts

44 faults: 13 missing, 6 hidden, 14 badly named, 11 that don't say what they do. 11 are on the board, 33 are new. Six more were dropped because the code disproved them. A switch that does nothing counts as "doesn't say".

**The worst five (my judgement)**

1. **Tint on a Tinted Home Screen can't be reached (1).** The switch is written and the guide describes it, but no screen draws it.
2. **"Colour" that colours nothing (20, 21).** On a Shape with a fill or line, and on a Gauge or Progress bar with No theme.
3. **Numbers that go back without a word (30), and angles in 15° steps (2).** A person can't set an exact arc.
4. **Data choices that vanish (15, 16), or miss a List's own fields (3).** A chart in each row of a List can't be picked.
5. **"Line" and "Motion" each mean several things (32, 33),** sometimes on one layer.

## The table

Files: SP BuilderStylePanel, LR BuilderLayerRow, RF BuilderRowFacts, BB BuilderBindings, SH BuilderShapeSection, CH BuilderChartSection, PT BuilderPatternSection, PA BuilderPalette, CM BuilderCanvasModel, TP BuilderThemePanel, IM BuilderImageSection, AN AnimationInspector (all `.swift`, in `ios/App/Builder/`). `.py` files are in `python/pywidget_builder/`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The table, scrolls sideways" data-n="1" style="--tw:1976px" markdown="1">

|#|Setting|Layers|Fault|What a person meets|Evidence|Fix, with the words|Size|Board|
|-|-|-|-|-|-|-|-|-|
|1|Tint on a Tinted Home Screen (not offered)|Text, Value, Symbol, Gauge, Progress, Shape|Missing|The guide names a switch no screen shows|TP:723; its only door is SP:55, which no caller opens|Put it after Colour, same name|S|New|
|2|Exact angles, width, sides, corners|Shape|Missing|Steppers only; angles move 15° a tap|SH:215-245|Typed fields beside the steppers|S|New|
|3|A List item's fields (not offered)|Chart, Shape, Pattern|Missing|Data lists only the widget's values; a Gauge offers the item's|SH:308, PT:356, CH:146; compiler reads them, chart.py:621|Offer them, headed "From this row"|M|New|
|4|Spoken words (not offered)|Symbol, Gauge, Progress, Animation|Missing|No field|symbol.py:22, gauge.py:41, progress.py:11, animation.py:89|"VoiceOver words"|S|T-7909|
|5|VoiceOver says (not offered)|Inner Layers|Missing|Only the whole widget has it|BB:77|Offer it on groups|S|T-7909|
|6|A setting for one size (not offered)|All but Board|Missing|Only "Rows by Size" exists|BuilderBoard.swift:588|"Only on Small", "Only on Medium", "Only on Large"|L|T-9994|
|7|From the web|Connect|Missing|The group is always empty|BuilderAddConnect.swift:57|Its form|M|T-6737|
|8|Outline's own colour|All with an outline|Missing|Five theme colours; an own colour shows only if the file has one|SP:824, 856|"Own colour…"|S|New|
|9|Text size (not offered)|Symbol, Button, Board|Missing|"Size and weight" mentions a text size nobody can see|SP:104-107, 685-686|Show "Text size"|S|New|
|10|Any other icon|Symbol|Missing|61 icons, no search; data may name any|PA:730, catalog.py:946|"Search or type a name"|M|New|
|11|Divider colour and thickness|Divider|Missing|Only opacity; the catalog lacks both|divider.py:6|"Colour", "Thickness"|M|New|
|12|See-through colours|All colour wells|Missing|The well hides opacity, with no reason|LR:1477, SH:196, CH:338|Allow it, or say "For see-through, use Opacity"|S for words|New|
|13|Numbers that follow data (not offered)|See the list below|Missing|Some settings have a data twin, most don't|BB:145-168|Follows rows|L|T-11475, T-11805|
|14|Background's fade|All with a background|Hidden|The menu appears only after an own colour is picked|SP:1198, 1213|"To fade it, pick your own colour"|S|New|
|15|Width, Height, X, Y, Corners, Kind "from"|Most; Shape|Hidden|Gone while there is no data; Follows Data explains, these don't|SP:266, SH:290; BB:145|"Connect data to let this follow it"|S|New|
|16|The widget's Follows Data|Whole widget|Hidden|The whole group is gone with no data|BB:207|Same line as 15|S|New|
|17|Shape's Data|Shape|Hidden|Appears for three kinds only, unsaid|SH:112|"Arc, Line from data and Shape from data can follow a value"|S|New|
|18|Show when|All|Hidden|Lives in two groups; one row goes once the other is set|BB:75, 159; BuilderStateLooks.swift:189|One place, When It Shows|M|New|
|19|Rows low in an open layer|All|Hidden|Reported off screen; not proven by me|Board line|As the board says|M|T-12757|
|20|Colour|Shape|Doesn't say|Ignored once Fill or Line is set|shape.py:258-266|Hide it then, or "Fill and Line are used instead"|S|New|
|21|Colour|Gauge, Progress, refresh button|Doesn't say|With No theme it isn't compiled; the old panel hid it, the new one doesn't|compiler.py:1613-1622; TP:706-715; LR:1445|"Needs a theme", or make it work|S/M|New|
|22|Icon, with a note and no control|Refresh button|Doesn't say|A heading over nothing to change|PA:816-817|Remove the heading|S|T-12492|
|23|Fill and Line colour wells|Shape|Doesn't say|A blue well beside "None"|SH:191|An empty well|S|New|
|24|File, Draws|Python layer|Doesn't say|Read only, no word on where to change them|PA:126-141|"Change this in the file"|S|T-11691|
|25|Size in points, Lines|Text, Value|Doesn't say|0 means automatic|SP:561, 602|"Automatic", "No limit"|S|T-12607|
|26|Only when it is|Follows Data|Doesn't say|Cut at 40 characters, silently; the catalog allows far more|BB:92|"Up to 40 characters", or <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span> it|S|New|
|27|Follows Data's help|All|Doesn't say|Needs code words: "status.danger", "leading"|BB:168-181|Menus instead of words|M|T-11805|
|28|Each value's own colour|Chart|Doesn't say|The note shows raw JSON|CH:676|"Each item needs a number and a colour", plus a sample button|M|New|
|29|Bar gap, ring and other shares|Chart|Doesn't say|Typed as 0.36; the <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> says percent|CH:531-545|"36%"|S|New|
|30|Every typed whole number|All|Doesn't say|Out of range or with decimals, the old number returns|SP:339-343|"From 0 to 1000", under the field|S|New|
|31|Centre|Text, groups|Badly named|"Centered", "Centre", "Centred"|SP:457, RF:791, BuilderFillAndInside.swift:50|"Centre"|S|T-12609|
|32|Line|Shape, Divider, Pattern, Chart|Badly named|A colour, a dash style, a shape, a divider|SH:358, 370, 417; RF:768; PT:497|"Line colour", "Line style", "Straight line", "Divider"|S|New|
|33|Motion|All, Pattern, Animation|Badly named|Three meanings, two on one layer|SP:751, PT:485, AN:729|"When it changes", "Plays", "How frames move"|S|New|
|34|W, H, X, Y|All|Badly named|Single letters; minus means left or up|SP:352-353, 372-373|"Width", "Height", "Move right", "Move down"|S|New|
|35|After it, beside Unit|Live dates|Badly named|Two fields both add words after|RF:994, 1041; value.py:346-353|"Words after"; hide Unit there|S|New|
|36|Icon|Button, Symbol|Badly named|The layer is "Symbol", its data row "Symbol from"|PA:815, BB:153|"Symbol" throughout|S|New|
|37|Relative, Offset, Timer, Clock|Value|Badly named|No example until chosen|RF:883-888|"In 3 min", "+3 min", "Running timer", "Time now"|S|New|
|38|Corners, twice|Rounded Shape|Badly named|One rounds the shape, one its box|SH:396, CM:2252|"Shape's corners", "Box corners"|S|New|
|39|Priority|All|Badly named|Its note explains it well; the name doesn't, and the range (a billion either way) is unsaid|SP:704-710, 783; BuilderLayerStyle.swift:66|"Keeps its room"|S|New|
|40|Shows|Value; all|Badly named|Its data, and where on the phone it appears|BuilderReadyData.swift:252, LR:1656|"Where it shows" for the second|S|New|
|41|Edge to edge, Reach the Edges|Chart, widget|Badly named|Two names, near the same idea|CH:521, LR:1645|"Fill the chart's width" for the chart|S|New|
|42|Read aloud, VoiceOver, Description|Shape, Pattern, Chart, Image|Badly named|Three names for spoken words|SH:386, PT:502, CH:661, IM:524|"VoiceOver words"|S|New|
|43|First, Last text baseline|Row|Badly named|A designer's term|RF:796-797|"Line up first lines", "Line up last lines"|S|New|
|44|<span title="Whether we may and can build it: our rules and banned areas, and a first version Idris can finish by Day 22. A subject off the Investors&#x27; list is noted, not dropped.">Fit</span>|Image|Badly named|A menu called Fit whose choices are Fit and Fill|IM:519-522|Menu: "How it fills"; choices: "Whole picture", "Fill and crop"|S|New|

</div>


## No "from data" way at all

- **Text:** size, typeface, weight, bold, italic, digits, letter spacing, lines, shrinking.
- **Look and place:** opacity, padding, outline, shadow, fade, priority, motion, spacing, group alignment.
- **Value:** unit, words after, decimals, currency.
- **Gauge and Progress:** lowest, highest, style, "Full at".
- **Chart:** goal, lowest, highest, kind.
- **Shape:** fill, line, width, angles, sides.
- **The rest:** button words and icon, picture fit, a List's row count and empty words, a layer's spoken words, Pattern's numbers.

I found no rule a person could guess: colour follows data but a Shape's fill doesn't; corners do but padding doesn't.

## Good, and should stay

- Options come first, then data, then closed groups, as ruled.
- Closed groups sum up what is set inside them.
- Data menus are searchable and grouped by file.
- A Value shows a sample line under its Unit.
- Chart switches say why they are dimmed.
- The notes on Image address, List rows, Invisible Background and Board sizes are clear.

## Not checked

- Nothing was seen on a phone or Simulator. "Can't be reached" and "ignored" come from following the code.
- Whether a Gauge with No theme really stays uncoloured (21) needs one look at a drawn widget.
- Whether low rows are out of reach (19) is the board's report.
- Dark Mode, larger text and VoiceOver order weren't read.
- Sizes are estimates. New words are proposals for Maren.
{% endraw %}

</div>
