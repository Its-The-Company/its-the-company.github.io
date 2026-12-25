---
layout: "default"
title: "A look with no limits: how the mockup is made (T-12876)"
section: "documents"
description: "A drawing to try, not the app. Open index.html in a browser. Nothing here is built in PyWidget, and all content is made up. What was learned is in free-look.md."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/free-look-readme.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/free-look/README.md</code></span></div><h1>A look with no limits: how the mockup is made (T-12876)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**A drawing to try, not the app.** Open `index.html` in a browser. Nothing here is built in PyWidget, and all content is made up.
What was learned is in [free-look.md](free-look.html).

## The rule

A person has complete freedom over how a widget looks (an Investor, #643). Any part of any layer can be changed by hand. There are
no presets to choose from. The mockup never refuses a value; it may say that words are hard to read.

## The files

Plain scripts, no modules, no network, no libraries: `index.html` must work opened from a folder. Everything hangs on one global,
`FL`. Each file starts `window.FL = window.FL || {};` and adds only its own part.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The files, scrolls sideways" data-n="3" style="--tw:599px" markdown="1">

| File | Gives | Loaded |
|---|---|---|
| `widgets.js` | `FL.widgets`: the three widgets | 1 |
| `props.js` | `FL.props`: every property that can be changed, with its kind and its words | 2 |
| `reach.js` | `FL.reach`: what the app holds today for each property | 3 |
| `render.js` | `FL.render`: a widget and a look in, an SVG string out | 4 |
| `model.js` | `FL.model`: looks, moves, undo of a piece, keep, use on another widget | 5 |
| `steer.js` | `FL.steer`: one move for the whole widget | 6 |
| `controls.js`, `controls.css` | `FL.controls`: the colour, ground, font, shape and spacing editors | 7 |
| `home.js` | `FL.home`: made-up Home Screens, colours read from a picture, matching | 8 |
| `questions.js` | `FL.questions`: the four questions of #643, each answer switchable | 9 |
| `looks/NN-name.js` | `FL.looks.push({...})`: the thirty looks | 10 |
| `app.js`, `app.css`, `index.html` | the screens | last |

</div>


## The three widgets

Each is a list of layers, drawn in order. The same content always, so that only the look differs.

- **Tide** (`tide`): place, next high water (time), "in 2 hr 10 min", a height chart over the day with a mark for now, a wave symbol, a divider, low water.
- **<span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">Shelf</span>** (`shelf`): a title, a List of three books (cover picture, name, author, a progress bar), pages read today, a button "Read 10 pages".
- **Walk** (`walk`): steps as a big number, a Gauge ring to a goal, a drawn map picture with a route shape, distance, a symbol, a refresh button.

```js
FL.widgets.tide = { id, name, sizes: { small: {w:158,h:158}, medium: {w:338,h:158}, large: {w:338,h:354} },
  layers: { small: [ {id:'place', kind:'text', part:'title', text:'Gull Sound', x,y,w,h}, ... ], medium: [...], large: [...] } }
```

`kind`: text, value, symbol, chart, gauge, progress, shape, divider, picture, button, list. A layer keeps its `id` in every size. A
List's rows are layers with `row: 0..2` and `of: 'cover'|'name'|'author'|'bar'`; a look sets `books.name` once for all rows, or
`books.name.1` for one. `part` is how a kept look finds its place in another widget: title, hero, body, note, mark, fill, line,
picture, button, ground.

## A look

```js
{ name: 'Mine',
  root:   { ground, frame, inset, overlay, corner },
  layers: { hero: { ink: '#123456', font: {size: 44}, ... }, 'books.name': {...} },
  added:  [ { id:'a1', kind:'shape'|'text'|'picture'|'symbol', at:'back'|'front'|{over:'hero'}, x,y,w,h, sizes?, props:{...} } ],
  order?: ['ground', ...ids] }
```

Any single value may be one value for both, or `{ l: light, d: dark }`. A missing value is the start's. Sizes: `layers` holds what
is true at all sizes; `bySize: { small: { layers, root, added } }` overrides it.

**Paint**, used for every ink, ground, fill, track, line and frame:

- `'#rrggbb'` or `'#rrggbbaa'`
- `{ type:'linear', angle, stops:[[0,'#..'],[1,'#..']] }`, `{ type:'radial', cx, cy, r, stops }`, `{ type:'conic', cx, cy, angle, stops }` (drawn in wedges)
- `{ type:'texture', pattern, ink, ground, size, angle, amount, seed }`: dots, lines, grid, checks, waves, hatch, grain, halftone, weave, stars, scales, bricks, rings, confetti, or `pattern:'own', path:'M..', w, h`
- `{ type:'picture', id, fit:'fill'|'fit'|'tile', x, y, scale, blur, dim, tint }`: ids from `FL.home.pictures`, and `own:<data URL>`
- `{ type:'stack', paints:[bottom, ..., top] }`, and any paint may carry `opacity` and `blend`

**Layer properties** (all optional):


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: A look, scrolls sideways" style="--tw:2891px" markdown="1">

| Group | Properties |
|---|---|
| Colour | `ink`, `ground`, `fill`, `track`, `opacity`, `blend` |
| Letters | `font: { family, size, weight, width, italic, tracking, leading, case, align, digits, underline, strike }`; `letters: { outline:{paint,width}, curve:'M..', baseline, warp }` |
| Shape | `corner: n` or `[tl,tr,br,bl]`, `cornerKind`: round, cut, scoop, notch; `clip: 'circle'|'M..'` (0..100 box); `line: {paint,width,dash,cap,inset}`; `shadow: [{x,y,blur,paint,inner}]`; `blur` |
| Place | `dx`, `dy`, `w`, `h`, `pad` (n or [t,r,b,l]), `rotate`, `skew`, `scale` (n or [x,y]), `flip`, `z`, `hide` |
| Words | `text` for the person's own words, `format` for times and numbers |
| Marks | `symbol: name | path`, `chart: { style:'line'|'area'|'bars'|'dots'|'steps'|'ribbon', width, smooth, gap, corner, now }`, `gauge: { style:'ring'|'arc'|'bar'|'pips'|'needle'|'fill', width, start, sweep, cap, pips }`, `progress: { style:'bar'|'pips'|'line'|'fill', height, cap, pips }`, `divider: { style:'line'|'wave'|'zigzag'|'dots'|'own', path }` |
| List | `gap`, `divide`, `stagger`, `rowGround` |

</div>


`font.family` is one of the iPhone's own: `default`, `rounded`, `serif`, `monospaced`, or any other family name a person types (drawn if the
computer has it, with a note that the app needs the font file).

## Calls everyone may count on

- `FL.render.widget(widgetId, look, { size, mode:'light'|'dark', homeMode:'full'|'tinted'|'clear', tint, idPrefix, pick })` → SVG string. Every layer is
  a `<g data-layer="id">`. Pure: no DOM, same input, same output. `idPrefix` keeps gradient ids apart on one page.
- `FL.render.paint(paint, mode, boxW, boxH, idPrefix)` → `{ defs, fill }`, or a picture of it for a swatch.
- `FL.render.resolve(widgetId, look, {size, mode})` → every layer with its final values, the start's filled in. The inspector and `reach` read this.
- `FL.model.start(widgetId)` → the starting look (Paper with the iPhone's normal typeface, or as question 4 says).
- `FL.model.create(widgetId)` → a document `d`: `d.look()`, `d.set(layerId|'root', 'font.size', value, {mode, size, label})`, `d.move(label, changes)`, `d.moves()`
  → `[{ id, label, on, changes:[{layer, prop, mode, size, from, to, on}] }]`, `d.turn(moveId, on)`, `d.turnPiece(moveId, i or [i, ...], on)`, `d.back()`, `d.again()`, `d.add(layer)`, `d.onchange(fn)`, `d.load(look)`, `d.save()`.
- `FL.model.keep(d, name)` → a kept look: root, added, and what each `part` wears. `FL.model.use(kept, otherD, {parts?})` → a move on `otherD`, with a list of what had no place.
- `FL.steer.dials` → `[{id, from:'Calm', to:'Loud', ...}]`; `FL.steer.changes(widgetId, look, {dialId: -1..1}, {keep:[layerIds]})` → changes for `d.move`.
- `FL.home.screens`, `FL.home.pictures`, `FL.home.svg(screenId, {device:'iphone'|'ipad', mode, slots})`, `FL.home.colours(pictureId|dataURL)` → `[{hex, share, words}]`, `FL.home.match(widgetId, look, colours, {what:['colour','typeface','corners','ground']})` → changes.
- `FL.questions` → `[{ n, ask, answers:[{id, words, recommended, draw(ctx)}] }]`; `ctx` gives `{el, doc, mode, device}`.
- `FL.controls.paint(el, value, {mode, onchange})`, `.colour`, `.font`, `.shape`, `.spacing`, `.line`, `.shadow`, `.number`, `.path`, `.mark`: each draws an editor into `el`.
- `FL.reach[prop]` → `{ today: 'yes'|'part'|'no'|'iphone', note, task }`.

A value nobody handles is drawn as if it were missing, never an error.

## Look and words of the mockup itself

System fonts. The frame of the mockup follows the app: Paper in light, Studio in dark, tokens in `../tokens.css`. Plain American English, short, "color" in
what a person reads. A person's things are named by themselves, never by us. Every page says "A drawing, not the app".
{% endraw %}

</div>
