---
layout: "default"
title: "Answers for #503 (Jeremy&#x27;s home screen and shortcut questions, 11:20 PM ET, December 15)"
section: "documents"
description: "One answer per question, to post as written. The full research, with every source, is pywidget/docs/research/home-screen-limits.md."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/home-screen-limits-answers.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 56 · Wed Dec 16</span><span><code>pywidget/docs/research/home-screen-limits-answers.md</code></span></div><h1>Answers for #503 (Jeremy's home screen and shortcut questions, 11:20 PM ET, December 15)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
One answer per question, to post as written. The full research, with every source, is
pywidget/docs/research/home-screen-limits.md.

## 1. Can a shortcut widget open a folder or collection of apps? Does it go through the Shortcuts app?

No app can open a real Home Screen folder, so the "folder" has to be something we draw in the widget. How a tap opens
an app depends on the iOS version. With what we've built and what Apple documents for iOS 18 to 26, a tap opens PyWidget
first, and PyWidget then opens the other app. Two other launcher apps claim a direct tap from iOS 17 on, which we
haven't confirmed. Through a shortcut, it's PyWidget, then Shortcuts, then the app. We saw that hop on Evan's iPhone, but nobody
has timed it, so I have no number. That flash is why the launcher widgets are
held back. New finding: iOS 27 documents a widget button that opens another app, or runs a shortcut, directly, with no
PyWidget in between (this corrects our earlier notes). The catch is that the person picks each button's app in the widget's own Edit Widget screen, one
by one. Apple says a shortcut that asks the person something (like a menu of apps) may open the Shortcuts app. So the
smoothest "folder" is the widget itself: tap a group, the widget redraws to show those apps, and you tap one.

## 2. A tap that plays a transition before opening the app

Partly. A widget can play an animation of up to 2 seconds after a tap (Apple's limit). It can't then open an app by
itself, so "tap once, watch, the app opens" isn't possible inside the widget. Two versions are possible. In the first, a tap
plays the transition and the spot turns into "Open". A second tap opens the app (through PyWidget before iOS 27). That fits your screen-time idea well,
since the second tap is the decision. In the second, one tap opens PyWidget, which shows the animation at any length
and then opens the app. Our way of playing drawn frames after a tap worked on a Mac but hasn't been tried on an iPhone
yet. I'd put it at about 70%. On screen time: PyWidget can't measure anyone's screen time, so we can say "a pause
before the app opens", not "reduces screen time".

## 3. The legal side: user-made animations naming or styled after other apps, and sharing them

This isn't legal advice; it's what a lawyer would start from. A person writing an app's name in their own widget
("Open Maps") is naming it to identify it, which is generally the low-risk kind of use. Apple's own rules for its
names allow exactly that, but never its logos. Logos, app icons, brand colours used to look official, and characters
are the risky part. Apple's App Store rules forbid us from using other companies' trademarks or copying their apps,
so the company must never ship premades named after, styled like, or showing another app. Generic ones are fine
("Pause before opening", a breathing ring), with the person typing the app's name. If people can share animations
inside PyWidget, App Review treats us as a user-content app. Then we must have filtering, a way to report, a way to
block people, and published contact details. A takedown process for copyright and trademark complaints is for
counsel to set up before sharing opens.

## 4. A free-form launcher: different sizes, folders that expand in place, one-screen builds

Mostly yes, and much of it is already built. Tiles can be any size or shape, anywhere on the widget (our draft
free-form launchers do this), and Apple names no limit on how many tap spots a widget has. A tap can redraw the
widget so the tiles around it change. A group opens in place, others disappear or stop responding, and the next tap
opens an app. Our Tic-tac-toe widget already works this way. Limits: each redraw takes a moment we haven't timed on a
phone, a quick second tap might land on the old picture, and animations stop at 2 seconds. On iPhone the biggest size
is Large. Apple's pages disagree on whether a new, taller "extra large portrait" size shows on iPhone in iOS 27. The
wide extra large size is iPad only. One-screen Home Screens are realistic: one or two big launcher widgets, with our
Home Screen designer giving the steps. No app can arrange the Home Screen for you.

## 5. Both combined

Yes. Tap a group, and the widget redraws into that group's apps with a short transition. Tap an app, and it opens
(directly on iOS 27, after the PyWidget flash on older iOS). Since a widget can't animate and then open an app in one
tap, the transitions go where a tap already redraws the widget: opening a folder, closing it, or a pause card ("Still
want this app? Tap again") before the final tap. Every piece is something Apple documents. What's left is two checks
on a real iPhone: does the animation play, and how fast does a tap redraw.

## 6. The big question: how far can we push the Home Screen?

Further than our launcher notes said last month, but not all the way to "the widget replaces the Home Screen". Real
now: free-form launchers, tiles your own code decides, and widgets that change in place on a tap. Newly documented in iOS 27:
opening apps and shortcuts from a widget without PyWidget flashing, set up by the person. Not possible: opening a
real folder, arranging the Home Screen for someone, one tap that animates and then opens an app, or seeing which apps
are installed or used. Three premade ideas, with my odds of working as described: a "Folder board" launcher (about
65%), a "Pause card" (about 55%), and a launcher that plays a full-screen animation in PyWidget before opening the
app (about 40%). One test build and one short filming session on an iPhone would settle most of the unknowns.

## 7. Edit with AI: attaching pictures or files, and web search

Both are possible with Anthropic's service and your own key. Neither is built. Pictures: it reads JPEG, PNG, GIF and
WebP (up to 10 MB each, base64-encoded, and 8000 by 8000 pixels) and PDFs (up to 600 pages, or 100 on models with a
smaller context). A phone photo, shrunk first, costs about half a cent on the default model, and a 20-page PDF about
12 to 18 cents. Word and Excel files would need saving as PDF first. What stops it is our own app: Edit with AI only
sends text, its + button attaches only your project's own text files, and our privacy policy draft says only text is
sent. The fix is a Photo and File option, shrinking pictures before sending, and an updated privacy policy. Web
search: Anthropic has a built-in search that costs $10 per 1,000 searches on your key, plus the extra text it reads.
It works with both models we offer. Our app would need to keep the search results it currently throws away and show
the sources. A web page could also try to trick the AI into writing harmful code into a project, so search needs a
safety design first. Both can go on the task list, as you asked.
{% endraw %}

</div>
