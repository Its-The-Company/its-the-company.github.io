---
layout: "default"
title: "Every state of the 20 screens"
section: "documents"
description: "T-12795. Maren, Thu 2026-12-24. Drafts: nothing here is built. The screens&#x27; numbers are those of the plan. A number such as [13] is a picture in this folder; &quot;can&#x27;t happen&quot; says why; everything else differs only by its\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/states.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/pages-screens/states.md</code></span></div><h1>Every state of the 20 screens</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12795. Maren, Thu 2026-12-24. Drafts: nothing here is built. The screens' numbers are those of [the plan](pages-any.html). A number such as **[13]** is a picture in this folder; "can't happen" says why; everything else differs only by its words, so the words are here and there is no picture.

What the six states mean:

- **First use:** the first time this screen opens for a new Page. It isn't a newcomer's first run of the app, which is postponed.
- **Empty:** there is nothing to list or show.
- **Loading:** it takes longer than about a third of a second. Anything faster shows nothing, so the screen doesn't flash.
- **No internet:** the iPhone or iPad has none, or the site doesn't answer.
- **Permission refused:** the person said no to the camera, the place or another part of the phone.
- **Too much to keep:** the Page's values are larger than a Page may keep: 256 KB at first, 1 MB later. A Page warns when it is nearly full, and asks at Done when it is full: [README](pages-screens-readme.html), "Decided by us".


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:2112px" markdown="1">

| Screen | First use | Empty | Loading | No internet | Permission refused | Too much to keep |
|---|---|---|---|---|---|---|
| 1. Making | A blank Page and four ways to start **[11]** | A Page with every piece deleted offers them again, but for Write It in Python, which would throw the design away **[11]** | The last picture stays, dimmed, with "Starting on a copy…". The layers already work **[11]** | The chip says "No internet, on a copy". Each piece shows what it last fetched, as in **[16]** | The piece says so inside the preview, as in **[16]** | The chip says "Too much to keep". A tap opens screen 14 **[30]** |
| 2. Adding | The usual list. Pieces used lately come first only after there are some | Can't happen: the list is part of the app, and it has no search | Can't happen: the list needs no Python | Can't happen: nothing is fetched | Camera, Map and Sound can still be added. Under the name: "Off for PyWidget in Settings" | Can't happen: a new piece keeps nothing yet |
| 3. Python behind a piece | "Nothing yet" beside On a tap, with the ready actions and Your Python under it **[13]** | The same as first use **[13]** | "Running…" stands where "Last run: 0.2 s" does | "Last run: no internet. Your Python was told." | "Last run: the camera is off for PyWidget." | "Last run: 0.2 s. sessions is now too large to keep." |
| 4. A free area | Four starts that already work, and Blank, which draws nothing until it is written **[13]** | "Nothing drawn. draw_tempo ran and drew no shapes." | The last drawing stays. After a second: "Still drawing…" | Can't happen by itself: a drawing isn't fetched. If its Python fetches, the same words as screen 3 | "On a touch" needs no permission. For tilt: "Motion is off for PyWidget" | Likely for the Drawing start: its strokes are kept and grow. The Page warns and asks as in **[17]**, and Make Room lists the strokes by size **[30]** |
| 5. Its code | The code of the start that was picked, ready to run | "Write a function that draws. Type g. to see the shapes." is the grey line in an empty file | "Running…" stands where "Saved, drawn again" does | The console prints "No internet" and the line that asked for it | The console prints "Refused: motion" and the line that asked for it | The console keeps its last lines and says "Older lines are gone" |
| 6. Many fields at once | An empty box with a grey example. Add is off **[12]** | The same as first use **[12]** | Can't happen: it reads the lines as they are typed | Can't happen: nothing is fetched | Pasting refused: the box stays empty and can be typed in | More than 60 lines: "Only the first 60. Paste the rest afterwards." |
| 7. Test, in Use | Can't differ: each test starts from a copy of the Page as it is now, unsaved changes too | The Page's own empty state **[15]** | "Copying the project's files" and how far it is. Stop ends the test; it can't be skipped **[14]** | The strip says it isn't a mistake in the code **[14]** | The strip: "The camera was refused. Your Python was told." The piece as in **[16]** | The strip: "sessions is too large to keep. A real Page would say so." with What's Kept |
| 8. Test, in Edit | Nothing chosen yet: "Tap a piece to see its settings" **[12]** | The same words when the chosen piece is deleted **[12]** | The Page is dimmed while it draws again; the settings stay open and can be typed in | As screen 7; the settings work without internet | As screen 7 | As screen 7 |
| 9. Try it with | Everything on Real | Can't happen: the choices are part of the app | "Run from the Start" becomes "Starting…" | "This iPhone has no internet, so Real is None too" under the choice | "As on this iPhone: the camera is off" under Permissions | Can't happen: it keeps nothing. 5,000 rows are given to the test alone |
| 10. A mistake | A Page that has never run has no last picture: the message stands on a plain ground | Can't happen: the screen is there only for a mistake | "Go to Line 12" opens the code at once; only the dimmed Page waits | Never shown as a mistake if the Python handles it. If not: "It needs the internet" with two buttons, Try Again first, then Go to Line 12. Not drawn | "The camera was refused, and this line needs it." The same two buttons | Never a mistake: the Page goes on, with the banner in **[17]** |
| 11. Another device | The iPhone in your hand is chosen | Can't happen: the list of devices is part of the app | The old picture stays, dimmed, while the new width is drawn | As screen 1 | As screen 1 | As screen 1 |
| 12. Opening a Page | A new Page appears first in Projects, with its kind's icon until it has a picture | Projects as it is today with nothing in it; not drawn again here | Rows show at once; a picture that isn't ready is the icon | No difference: projects are on the phone. One still in iCloud says "Waiting for the internet" | Can't happen: Projects needs no permission | The row says "Too much to keep" under the name, and opens as usual |
| 13. A game | The game waits: "Tap to begin", so that nobody loses while looking | "No best score yet" stands where the score goes | The ground and the score show first; the leaves begin to fall when Python is ready | A game with no online part shows nothing. An online one: "No internet. You can still play alone." | Tilt refused: "Motion is off for PyWidget. Drag instead." | Its best scores stay: a game keeps little. If not, the banner in **[17]** |
| 14. Opened again | "As it was left" is chosen; no values are listed | "Nothing to keep yet. A value your Python stores shows here." under Always kept | The switches show at once; sizes fill in as they are counted | Can't happen: it is all on the phone | Can't happen: it needs no permission | Which value is large and its size. If it holds sounds or pictures, See the Change… moves them to files **[30]** |
| 15. A big table | "No seeds yet" and a button to add one, if the designer gave the table one | Nothing found: the words searched for, and Clear Search **[18]** | Grey rows and "Reading the seeds…" **[18]** | The rows it has, with "From Tue 8:12 AM" above them, as in **[16]** | Can't happen for a table by itself. A file it may not read: "PyWidget can't open this file" and Choose It Again | The banner in **[17]**. Nothing already in the table is dropped |
| 16. iPad, Edit | The blank Page on the left; the four ways to start on the right | As first use | As screen 1, on the left only | As screen 1 | As screen 1 | As screen 1 |
| 17. iPad, Use | Values and What Ran are empty: "Use the Page, and what runs shows here" | "This Page has no values" under Values Now | As screen 7, on the left; the right side waits, grey | What Ran says "no internet" in place of the time | What Ran says "refused" in place of the time | Values Now shows the size beside the large value |
| 18. iPad, Code | As screen 5 | As screen 5 | As screen 5 | As screen 5 | As screen 5 | As screen 5 |
| 19. A Page in use | Its own empty state, written by its designer; PyWidget has a plain one if they wrote none **[15]**. On an iPad the middle column says "Pick a session" **[19]** | The same **[15]** **[19]** | Opens as it was left: the last picture, dimmed, with "Opening…" **[15]**. Opens fresh, or for the first time ever: its name and "Opening…" **[31]** | What it last fetched, how old it is, and Try Again **[16]** | The piece says what is off, and another way to do the same **[16]** | A banner when nearly full. When full, what is new stays on the Page (entries, ticks, picks and removed rows), and Done asks and names it **[17]**. Make Room **[30]** |
| 20. No Python | "Which list" offers New List when the Page has none | The same as first use | Can't happen: the short list is part of the app | Can't happen: a ready action uses no internet | Save a Copy asks for no permission: the person picks the place | Add to a List still adds; the banner in **[17]** |

</div>


## Six states that belong to no single screen


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Six states that belong to no single screen, scrolls sideways" style="--tw:960px" markdown="1">

| When | What the person sees | What they can do |
|---|---|---|
| The Python was changed and can't read what the Page kept **[32]** | "This Page changed, and can't read what it kept", with the value and the line. Nothing kept is touched | Go to Line 8, or Start Again, which asks and names what goes |
| Start Again **[33]** | A question: what goes, what stays, that it can be undone, and where. A second time within the day it adds that the older undo goes for good **[37]**. Then "Started again" | Undo, there and then or from the title's menu for a day **[37]** |
| Start Again or its Undo, when the iPhone is full **[39]** | "This iPhone is full, so nothing was changed." The Page is as it was | Free some space, then try again |
| The iPhone is full, so nothing can be saved **[34]** | A banner. The Page goes on and tries again after each tap. Done asks before closing | Try Again, or free some space in Settings |
| The Page was changed in another window of an iPad **[35]** | "Changed in another window" on the one that is behind. What is added there isn't kept until it is loaded | Load It. If something typed, added or ticked in that window would go, it asks first, and so does Done **[38]** |
| The keyboard is up **[36]**, **[12]** | The field and the button that uses it stay over the keys. In Edit the chosen piece and its settings do too | Go on typing |

</div>


## Rules the table follows

1. **A failure is said where it happened.** One piece that has no internet doesn't cover the Page.
2. **What was there stays there.** A slow, offline or broken Page shows its last good picture. Two openings wait on the start instead: a fresh one, and the very first.
3. **Say what still works.** Every refusal names another way, if there is one.
4. **PyWidget has plain words for each state, and the designer can change them.** So a Page whose designer thought of none of this still behaves.
5. **Nothing is dropped without a question.** The person chooses what goes, whether it is old or new.

"Lists: Empty", "Internet: None" and "Permissions: All refused" in Try It With show a designer three of these states. Loading has "Slow". Too much to keep gets a choice there after the first version: [README](pages-screens-readme.html), "Decided by us".
{% endraw %}

</div>
