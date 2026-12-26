---
layout: "default"
title: "Keys: its screens, their words, and a mockup to try"
section: "documents"
description: "T-12875, Maren, 2026-12-24. Nothing here is built. The plan is ops/plans/secrets.md, not published yet; this page draws it, as Wrenna found it again on 26 December, after its third read and after she tried the screens\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/service-keys.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/service-keys.md</code></span></div><h1>Keys: its screens, their words, and a mockup to try</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12875, Maren, 2026-12-24. Nothing here is built. The plan is `ops/plans/secrets.md`, not published yet;
this page draws it, as Wrenna found it again on 26 December, after its third read and after she tried the screens as three people
([her review](screens-review.html), with what was done about each finding). Where a drawing and the plan differ, the
plan wins, and [the difference is named below](#where-this-page-and-the-plan-meet).

- **The drawings:** 47 screens, each in light and dark, drawn by service-keys/draw.py and
  service-keys/kit.py. `python3 -I service-keys/draw.py` draws them again. With `--check` it only
  checks: every file is up to date and named on this page, words fit, tap areas are at least 44 points and don't
  overlap, and contrast is at least 4.5:1 (3:1 for large words). The lowest is 4.65:1. A screen's number is the one in its
  heading here; from 26 on, the file's name has the same number.
- **The mockup:** open service-keys/mockup.html in any browser. [How to try it](#the-mockup).

Every service, name and number is made up. Sites end in `.example`, which belongs to no one. No company's logo is used.

## What holds on every screen

1. **PyWidget says what happened, then what to do.** One sentence each, and one strong button.
2. **The site is always named.** A key is as safe as the place it goes to, so each question names the site in full, and
   it is never cut short in a question. Where a person types a password, the site stands in the largest words.
3. **A key's value is never shown again** after it is saved. Its last four characters tell two keys apart.
4. **A widget never asks for a key.** It says "Open PyWidget to add a key", and its tap opens the page that can help. It says
   the same when a person chose Don't Allow, so a widget's picture never tells anyone that a key of that name is saved. "Not
   allowed yet" stands only on PyWidget's own pages: Setup, Activity and the key's page.
5. **Red in a question means that something is lost** ([alerts.md](alerts.html)). So Allow is not red. Remove Key and Replace
   Key are. The drawings give a red answer a red edge; the app uses the system's own question and its red.
6. **PyWidget's boxes don't look like Claude's words.** In the chat the box for a key has its own frame and a lock.
7. **VoiceOver never reads a key**, except the words under "What you typed" after a person asks to see them.

"VoiceOver" under each screen lists what it says for each thing that can be tapped, top to bottom. Words that can't be
tapped are read as they are written.

**"Website" is Web data in the app.** The drawings of screens 10, 11, 29 and 30, and the mockup, were made before the Builder's form for
a site was built. They call it Website, and so do those screens' words below, which repeat what is drawn. In the app the form is called
**Web data**: Add, then the Connect tab, then "From the web". Build with that name. The form has no Key row yet; the plan's step 26 adds it.

## Settings, Keys

### 1. Keys, with none saved

Light · Dark

- **Words.** "Some websites give you a key, like a long password, so that they know who is asking." "Save it here
  once. Then pick it by name in any project, with no need to type it again." Button: Add a Key. "Keys stay on this iPhone,
  locked by iOS. PyWidget sends each one only to its own site, and never shows it again." "The key for Edit with AI has its
  own row in Settings. No project can use it."
- **Why.** Most people have never seen an API key. The first sentence says what one is, before any word such as "token".
  The last line answers the question a person who uses Edit with AI will have: is this the same key? It is not.
- **VoiceOver.** "Settings, Back button". "Add a key" (the plus). "Add a Key".

### 2. Keys, with several saved

Light · Dark

- **Words.** NEEDS YOU: Town library, "Sign in again". READY: Bus times, "Used by Commute"; Photo of the day, "Used by
  Pictures"; Weather station, "Not tried yet". SAVED BY YOUR CODE: notes-sync, "From a script, with
  pywidget.keychain".
- **While no project uses any key**, one line stands under the list: "To use one: open a widget, then Add, Connect, Web data, and
  choose it there." So a person who has just saved the first key knows where to go.
- **Why.** The one that needs a person stands first, so nobody has to open five pages to find it. The second line says who
  uses a key, because that is what a person needs to know before they remove it. What scripts saved is another store with
  other rules, so it stands apart.
- **VoiceOver.** "Town library, Sign in again". "Bus times, ready, used by Commute". "Weather station, Not tried
  yet". "notes-sync, From a script, with pywidget.keychain".

### 3. Add a key

Light · Dark

- **Words.** Cancel, Add a Key, Save. Kind: Key. "Letters and digits that a site gives you. Sign in there and look in its settings or
  help for “API key” or “token”." Name: Bus times. Key: dots, with Paste. "Pasted. Clear Clipboard". Show.
  Site: api.bustimes.example, "The address its help page gives for requests. It often starts with api. PyWidget sends the key there
  and nowhere else." Sent: Not sure. "Sent as Authorization: Bearer, the usual way. If the site then refuses it, you can choose
  another."
- **When a project or Claude filled Sent in**, the line under it says so: "From the project.", or "Claude suggested this." With In the
  address chosen: "The site's logs will show the key."
- **Why.** Nobody types forty characters, so Paste is a button. A pasted key stays on the clipboard for other apps to
  read, so Clear Clipboard stands right there. Sent is the one hard question, so a person may say that they don't know, and
  [screen 42](#42-a-new-key-that-has-never-worked) puts a wrong guess right.
- **VoiceOver.** "Kind, Key, menu". "Name, text field, Bus times". "Key, secure text field". "Paste". "Clear Clipboard".
  "Show what you typed". "Site, text field, api.bustimes.example". "Sent, Not sure, menu".

### 4. The same sheet, with Show on

Light · Dark

- **Words.** Screen 3's, and "What you typed", then the key. Hide, where Show was. The field keeps its dots.
- **Why.** The plan keeps the field a secure one at all times, so the plain words stand above it and can't be edited.
  They go when PyWidget leaves the front. Typewriter letters, so that 0 and O look different.
- **VoiceOver.** "Hide what you typed". "What you typed" is read one character at a time.

### 5. A key's own page

Light · Dark

- **Words.** KEY: "Ends in XMPL", "Added December 20. Works: the site answered on December 20", Change Key…, Site, Sent. USED BY:
  Commute, "Reading only". IN PYTHON: `key="Bus times"`, Copy. Rename…, Remove Key….
- **The second line** says how the key is doing. "Not tried yet" until a site has answered; "No good answer yet" when it has answered, but
  never well; then "Works", with the time of the first good answer, or its day once that is past ([screen 46](#46-a-changed-key-that-works)).
- **Used by** says what each project may do: "Reading only", "Reading and sending" or "Not allowed yet". Its widgets stand on the project's page.
- **Why.** What it is, who uses it, how to write it, how to end it, in that order. Site opens the only place where a site
  is added to a key. Remove is last and asks first.
- **VoiceOver.** "Change Key…". "Site, api.bustimes.example". "Sent, In a header, X-Key". "Commute, Reading
  only". "Copy the words for Python". "Rename…". "Remove Key…".

### 6. What one project may do with a key

Light · Dark

- **Words.** MAY USE BUS TIMES AT: api.bustimes.example, "Reading only" (or "Reading and sending"), a menu
  ([screen 41](#41-allowing-sending-or-taking-it-back)). "Allowed December 20. If Commute wants to send something there too, PyWidget
  asks you once." WIDGETS THAT USE IT: Morning bus, Next bus home, "Last answer today at 4:12 PM". Stop Using Bus times…. "The key
  stays in Keys. Only Commute stops using it."
- **Why.** Stop Using and Remove are easy to mix up, so the line under it says what stays.
- **VoiceOver.** "api.bustimes.example, Reading only, menu". "Morning bus, Last answer today at 4:12 PM". "Stop Using Bus times…".

### 7. The site refused the key

Light · Dark

- **Words.** "Refused". "api.bustimes.example refused this key on December 24. PyWidget stopped sending it. It may be
  mistyped, switched off or over its limit: the site's own page says which." Change Key…. "Last worked December 23 at 9:30
  PM". Try Again. Open the Site's Help, "Opens bustimes.example". Commute, "2 widgets show their last picture". Remove Key….
- **Open the Site's Help** is there when the key came with a help address. Without one the row isn't there.
- **Why.** PyWidget knows that the site said no. It doesn't know why, so it names the three usual reasons and says who
  knows. "Last worked" is often enough for a person to remember what they changed. A key that has never worked gets
  [screen 42](#42-a-new-key-that-has-never-worked) instead.
- **VoiceOver.** "Change Key…". "Try again, asks the site once". "Open the Site's Help, Opens bustimes.example". "Commute, 2 widgets show their last picture".

### 8. A sign-in that has run out

Light · Dark

- **Words.** "Sign in again". "The sign-in at library.example has ended, and the site refused a new one on December 24.
  PyWidget won't try again by itself: many sites lock an account after a few wrong tries." Name, Password. "Your name and
  password go to **login.library.example**". "This is where library.example signs people in. Your widgets carry on once it accepts
  them. PyWidget keeps the password as it keeps a key, and signs in by itself next time." Cancel, Sign In.
- **Why.** An ended sign-in is renewed without a word. This sheet comes only when the site refused the new one too. The
  site stands in the largest words, since this is the one place where a person types a password they may use elsewhere.
- **VoiceOver.** "Name, text field, 0000 0000 1234". "Password, secure text field". "Sign In".

### 9. Removing a key that widgets use

Light · Dark

- **Words.** "Remove Bus times?" "Commute uses it. Morning bus and Next bus home keep their last picture and stop
  updating." "PyWidget can't bring the key back. It still works at the site until you switch it off there." Remove Key,
  Keep It.
- **After Remove Key**, when the key came with a help address, one line stands on the list until the person leaves it: "Bus times is
  removed here. To switch it off for good, go to its site." Open the Site's Help. Not drawn.
- **Why.** It names the widgets, not a count. The last sentence matters most to someone whose key has leaked: removing it
  here does not end it there.
- **VoiceOver.** The title and both sentences first, then "Remove Key", "Keep It".

## Using a key

### 10. A data function picks a key by name

Light · Dark

- **Words.** Connect Data, Website: Address, Key. The menu: No key; Bus times, "For this site"; Photo of the day, "For
  pictures.example"; Town library; Weather station; Add a Key…. "Choosing a key lets Commute read this site with it. Run
  Test asks the site once and lists its values."
- **Why.** The choice is the permission, and the line says so, so no question follows it. Each key shows its site. Choosing
  one for another site gives screen 13's sentence, and the row stays as it was.
- **VoiceOver.** "Key, Bus times, menu, open". "Bus times, for this site, selected". "Photo of the day, for
  pictures.example". "Add a Key…". "Run Test".

### 11. The layer that shows it

Light · Dark

- **Words.** Layer "Value: minutes". Data: bus_times. Shows: minutes, 7. "Uses the key Bus times", "Opens Website,
  where the key is chosen".
- **Why.** A layer never holds a key: its data does. A second Key menu here could disagree with the first, so there is one
  line that says which key is used and opens the place that decides it.
- **VoiceOver.** "Value, minutes, expanded". "Data, bus_times, menu". "Shows, minutes, 7, menu". "Uses the key
  Bus times. Opens Website, where the key is chosen".

### 12. The same key in Python

Light · Dark

- **Words.** `net.get("https://api.bustimes.example/14", key="Bus times")` in a function, then `print(bus_times())`. The
  console: `{'minutes': 7, 'then': [19, 34]}`.
- **Why.** The code holds a name, so it can be shared or shown on a screen. The console shows what the code printed and
  nothing of ours.
- **VoiceOver.** "Run bus_times.py". The code is read as the editor reads it today.

### 13. A key that is for another site

Light · Dark

- **Words.** "Another site". "Photo of the day is for pictures.example. Commute asked to send it to api.bustimes.example, so
  it wasn't sent." Don't Send It, Open Keys. IF THE KEY IS FOR BOTH: "Only you can add a site to a key, on the key's own page. Do
  it only if the service says that both sites are its own." The widget shows its last picture, "From 9:12 AM".
- **From the Web data form** the same box says "This address is at api.bustimes.example. Photo of the day is for pictures.example." Open
  Keys keeps the form as it was, and Back returns to it, so nothing is typed twice.
- **Why.** This is how a shared project would try to carry a key away. So Don't Send It is the strong button, and no tap
  here adds a site.
- **VoiceOver.** "Don't Send It". "Open Keys".

### 14. A project asks for the first time

Light · Dark

- **Words.** "Let Commute read api.bustimes.example with Bus times?" "This project came from someone else. If you allow it,
  its widgets and scripts can ask that site for your data." "They don't see the key. You can change this on Commute's
  page for Bus times." Allow, Don't Allow.
- **Why.** Who asks, what for, where, and how to take it back. "This project came from someone else" is left out for a
  project a person made.
- **After Don't Allow.** The project's code hears what it hears when no such key is saved. The project's page says "Not
  allowed yet", and [screen 47](#47-after-dont-allow) offers Allow, so a person can change their mind.
- **VoiceOver.** The title and both sentences, then "Allow", "Don't Allow".

### 15. A project wants to send for the first time

Light · Dark

- **Words.** "Let Commute also send to api.bustimes.example with Bus times?" "It could add, change or delete things there."
  "Until you allow it, Commute can only read. You can change this on Commute's page for Bus times." Allow, Don't Allow.
- **Why.** Reading a list and emptying it are not the same thing. The question comes when a person runs the script, with
  the script in view, never from a widget.
- **VoiceOver.** As screen 14.

## Without a key

### 16. On the Home Screen

Light · Dark

- **Words.** Morning bus, never drawn before: "Open PyWidget to add a key". Library books keeps its last picture, with "From
  Tuesday" in the corner ([screen 36](#36-how-old-a-kept-picture-is-at-every-size)).
- **Why.** Other people see a Home Screen. The widget names no service and shows no code.
- **VoiceOver.** "Morning bus. Open PyWidget to add a key". Library books is read as it always is, then "Last updated Tuesday".

### 17. The same widget in PyWidget

Light · Dark

- **Words.** "Needs a key". "Commute needs a key named Bus times to read api.bustimes.example." Add Key. Choose a Saved
  Key…. How to Get One, "Opens bustimes.example". "This link came with the project. PyWidget hasn't checked it." UNTIL THEN: "The
  widget stays on your Home Screen and says to open PyWidget. It asks the site for nothing."
- **With no help address**, the row isn't there. In a project from someone else its place says "This project doesn't say where to get
  one. Ask the person who shared it."
- **Before Make It Mine** the same page opens without Add Key and Choose a Saved Key, so a person can see what it would take.
- **Why.** The tap on the widget lands here, not on a list. Add Key opens screen 3 with the name, site and Sent filled in.
  How to Get One shows in full the site it opens, as the link may come from a stranger. It opens in the browser, never inside PyWidget,
  and nothing loads before the tap.
- **VoiceOver.** "Add Key". "Choose a Saved Key…". "How to Get One, Opens bustimes.example".

### 18. A shared project opened without its keys

Light · Dark

- **Words.** KEYS THIS PROJECT USES: Bus times, "Needs a key for api.bustimes.example"; Town library, "Needs a sign-in for
  library.example". "A shared project never carries keys. Tap one to add yours, or to see where to get it. What needs no key works
  now." WIDGETS: Morning bus, "Waits for Bus times"; Library
  books, "Waits for Town library"; Leave by, "Small and Medium".
- **Why.** The project opens and works as far as it can. Nothing stops a person at the door, and each widget says what it
  waits for. A row opens screen 17 for a key and [screen 44](#44-a-widget-that-needs-a-sign-in) for a sign-in, where the way to get one stands.
- **VoiceOver.** "Bus times, for api.bustimes.example, needs a key". "Town library, for library.example, needs a sign-in".
  "Morning bus, Waits for Bus times".

## Edit with AI

### 19. The box for a key

Light · Dark

- **Words.** Claude: "The bus site wants a key. Put yours in the box below, not in a message." The box: "This box is PyWidget's, not
  Claude's. Claude is told that you saved it and never sees the key." How to Get One, "Opens bustimes.example". "Claude suggested it.
  PyWidget hasn't checked it." Name, Key. "Commute may send it only to **api.bustimes.example**", Edit. "Claude chose this site. Is it where your key is from?" Not
  Now, Save and Allow.
- **Why.** Claude can be wrong about a site, or misled by a page it was given. So the site is the largest thing in the box,
  with the question a person can answer. The message field is dimmed, so a key isn't typed into the chat by mistake.
- **VoiceOver.** "How to Get One, opens bustimes.example". "Name, text field, Bus times". "Key, secure text field". "Paste". "Edit the
  site". "Not Now". "Save and Allow".

### 20. The question before the box replaces a key

Light · Dark

- **Words.** "Replace the key Bus times?" "Commute uses it at api.bustimes.example. Its widgets will ask with the new key
  from now on." "PyWidget can't bring the old key back." Replace Key, Cancel.
- **When.** After Save and Allow in [screen 38](#38-claudes-box-for-a-key-that-is-already-saved), before anything is saved.
- **Why.** Adding a key takes one tap. Replacing one loses the old one for good, so it gets one more.
- **VoiceOver.** The title and both sentences, then "Replace Key", "Cancel".

### 21. After it is saved

Light · Dark

- **Words.** "Bus times", "Saved. Claude was told that, not the key". The changed file, Undo This Change. Under the widget:
  "Made-up times. Test, in the Builder, asks the site."
- **Why.** A preview asks no site, so its numbers are not real, and the line says so. Undo takes back the code and leaves the
  key, and VoiceOver says that as well.
- **VoiceOver.** "Bus times, saved. Claude was told that, not the key. Opens the key". "bus_times.py, 18 lines changed". "Undo
  this change. The key stays saved".

## The largest words, and an iPad

### 22. The list at the largest text size

Light · Dark

The words are screen 2's. The symbols go, and names wrap: no name or state is cut short. The drawing is taller than a
phone, because it shows the whole page. **VoiceOver** as screen 2.

### 23. Add a key at the largest text size

Light · Dark

The words are screen 3's. Paste and Show each get a button of their own under the field, so the dots keep their room.
In its field the site is cut short at the end, so the line under it says it in full: "PyWidget sends the key only to
api.bustimes.example". **VoiceOver** as screen 3, and it reads the site in full.

### 24. The list on an iPad

Light · Dark

One column, 720 points wide, under the tabs. Wider rows would put a name and its arrow too far apart. **VoiceOver** as
screen 2, with the tabs first.

### 25. Add a key on an iPad

Light · Dark

The same sheet in the middle, 540 points wide, with the same words. **VoiceOver** as screen 3.

## A private link

Some calendars and planners give an address that is itself the secret. PyWidget keeps it whole, like a key (the plan's section
5b, step 36). In the drawings the project is Trips, the widget Next trip, and the link Trip calendar.

### 26. The form for a new key, with Kind open

Light · Dark

- **Words.** Key, "Letters and digits that a site gives you". Name and password, "Sent each time". Signs in first, "Then carries
  the pass that the site gives". Private link, "An address only you have, as calendars give". Below: Name, "Such as Bus times"; Key,
  "Paste it here".
- **Why.** The four names alone don't tell a person which one they have. Each line says what they are holding. Save stays dim until
  the form has what it needs.
- **VoiceOver.** "Kind, Key, menu, open". "Key, Letters and digits that a site gives you, selected". "Private link, An address only
  you have, as calendars give".

### 27. Add a private link

Light · Dark

- **Words.** Kind: Private link. "An address only you have, as calendars give. Look in the site's settings or help for “secret address”
  or “subscribe”." Name: Trip calendar. Link: dots, with Paste. "Pasted. Clear Clipboard". Show. "Anyone who has this
  link can read what it shows. PyWidget keeps it like a key." "PyWidget sends it only to **trips.example**." "This is the site in
  the link you pasted. If it isn't where your link is from, don't save it."
- **Why.** The link says where it goes, so Site and Sent aren't asked. The site stands in the largest words, because it is the one
  thing in the link that a person can check. Before anything is pasted, the last two lines aren't there.
- **When it can't be saved**, a box stands under the field and Save stays dim. For `http`: "This link can be read on the way. Look for
  one at the site that starts with https." For a link with a name and a password in it: [screen 40](#40-a-private-link-that-cant-be-saved-as-it-is).
  A link that starts with `webcal` is taken as it is.
- **VoiceOver.** "Kind, Private link, menu". "Link, secure text field". "Paste". "Clear Clipboard". "Show what you typed".

### 28. A link pasted as a key

Light · Dark

- **Words.** Under Kind, screen 3's line. "This is a link". "Save it as a private link? Then PyWidget reads the site from it, and there is nothing more to fill
  in." Make It a Private Link.
- **Why.** A person who was told "paste your key here" pastes the link. One tap changes the kind and keeps what they pasted. They may
  also go on with Site and Sent, so it doesn't block.
- **VoiceOver.** "This is a link" is said once, after the paste. "Make It a Private Link".

### 29. Website, with an address that may be a private link

Light · Dark

- **Words.** Under Address: Use a Private Link…. After such an address is pasted: "Is this link only yours?" "Anyone who has this link
  may be able to read your data. Save it as a private link?" Save It, Keep It Here. "If you keep it here, the link stands in the
  project's code, and goes along when you share the project."
- **Why.** PyWidget guesses from the look of the address, so it asks and never blocks. The last line says what each answer means,
  since "keep it here" sounds harmless.
- **VoiceOver.** "Address, text field". "Use a Private Link…". "Save It". "Keep It Here". "Key, No key, menu".

### 30. Website, with a private link chosen

Light · Dark

- **Words.** Address: Trip calendar, "Private link, trips.example". "The link is the address and the key in one, so there is no key to
  choose. The project holds only its name." After Run Test: "This is a calendar". "Website reads values, not calendars. Add it to the
  iPhone's Calendar app and use Calendar, or ask Edit with AI to write the code."
- **Why.** The Key row goes, so that nobody looks for a second key. The box says what does work, twice, as most private links are
  calendars.
- **VoiceOver.** "Address, Trip calendar, private link, trips.example, menu". The box is read when the test ends.

### 31. A private link's own page

Light · Dark

- **Words.** PRIVATE LINK: "Saved", "Added December 20", Change Link…, Site. "The link is never shown again, not even in part. Anyone who
  has this link can read what it shows." USED BY: Trips, "Reading only". IN PYTHON: `net.get(key="Trip calendar")`, Copy. "The code writes
  no address: the link has it." Rename…, Remove Link….
- **Why.** No last characters, as the end of a link is part of the secret. The Python line is the whole call, because the missing
  address is the thing people would get wrong.
- **VoiceOver.** "Change Link…". "Site, trips.example". "Trips, Reading only". "Copy the words for Python". "Rename…". "Remove Link…".

### 32. A project needs a private link

Light · Dark

- **Words.** "Needs a private link". "Trips needs a private link named Trip calendar." Add Link. Choose a Saved Link…. How to Get One,
  "Opens help.trips.example". "This link came with the project. PyWidget hasn't checked it." WHAT IT IS: "An address that a site makes for you alone, as calendars and planners do. Whoever has it
  can read what it shows, so it is kept like a key."
- **Why.** No site is named, as the next owner's calendar may be somewhere else. So the page says what a private link is instead.
  On the Home Screen the widget says "Open PyWidget to add a key", as for every key.
- **VoiceOver.** "Add Link". "Choose a Saved Link…". "How to Get One, Opens help.trips.example".

### 33. The site no longer knows the link

Light · Dark

- **Words.** "Refused". "trips.example no longer knows this link. It said so twice, the last time on December 24, and PyWidget stopped
  asking. Sites end a link when you make a new one there." Change Link…. "Last worked December 22 at 9:30 PM". Try Again. Trips, "Next
  trip shows its picture from Tuesday". Remove Link….
- **Why.** Making a new link is the usual reason, and a person knows whether they did.
- **VoiceOver.** "Change Link…". "Try again, asks the site once". "Trips, Next trip shows its picture from Tuesday".

### 34. The site sent the link on to another site

Light · Dark

- **Words.** "Passed on to another site". "trips.example passes Trip calendar on to www.trips.example, so PyWidget stopped. It didn't go
  to the second site." Don't Send It, Open Keys. IF BOTH ARE THE SAME SERVICE: "Many sites have a second name that starts with www. If you
  know that www.trips.example is theirs too, add it under Site, on the link's own page. PyWidget then asks whether Trips may read there."
- **Why.** Screen 13's words would blame the project, and here the site did it. Most often this is harmless, and now and then it isn't. So
  both sites are named in full, Don't Send It is the strong button, and only the person adds the second site.
- **VoiceOver.** "Don't Send It". "Open Keys".

### 35. Add a private link at the largest text size

Light · Dark

The words are screen 27's, with Paste and Show under the field. The site comes before the small print, so that it is met first.

### 40. A private link that can't be saved as it is

Light · Dark

- **Words.** Under Kind, screen 27's line. "A name and a password are in it". "Save those two as a Name and password. Then use the address without them." Change Kind.
  "In a link they stand before the site: name:password@site."
- **Why.** Such a link is an ordinary address with a sign-in in front. Change Kind opens the same sheet as Name and password, and the
  last line shows a person which part is which.
- **VoiceOver.** The box is read once, after the paste. "Change Kind".

## A kept picture, a sign-in, and Claude's second question

### 36. How old a kept picture is, at every size

Light · Dark

- **Words.** "From 9:12 AM" on the same day, "From Tuesday" in the same week, "From 12/3/26" before that.
- **They stay true by themselves.** At midnight "From 9:12 AM" becomes the weekday, and a week later the date, though nothing ran in
  between: the changes are set when the picture is kept.
- **One age, not two.** A design that says "Updated …" itself keeps its own words and gets no second age.
- **A note the code draws is a new picture.** If the code catches the error and draws its own note, that note is shown, with no age. So the
  ten examples let the error stop the run, and the last picture stays.
- **Where.** Small, Medium, Large and Extra Large: 11 points, semibold, the second text colour, in the top corner at the end of the
  line. The words stand wholly in the 16 points of margin that a widget's picture leaves free, so they cover nothing. The longest
  date is about 75 points wide, and Small has 126.
- **Where words don't fit**, the clock mark stands instead: a picture that fills the widget to its edge, the three Lock Screen sizes, a
  corner that already has a button, and a text size at which the words are higher than the margin.
- **Why.** "7 min" from yesterday can make a person miss a bus. The words say how old it is and nothing of a key, as other people see a
  Home Screen.
- **VoiceOver.** After what the widget says: "Last updated Tuesday". With the clock mark too.

### 37. A key that signs in first, refused

Light · Dark

- **Words.** "Sign in again". "The sign-in at library.example has ended, and the site refused a new one on December 24. PyWidget won't
  send your password again by itself." Sign In…. SIGNS IN FIRST: "Saved", "Last worked December 22 at 9:30 PM"; Signs in at,
  login.library.example; Site, library.example. USED BY: Commute, "Library books shows its picture from Tuesday". Remove Key….
- **Why.** The next step is a name and a password, so it doesn't say "Refused" or "Change Key". Sign In… opens screen 8. No Try Again
  here: trying the same password again may lock the account.
- **VoiceOver.** "Sign In…". "Signs in at, login.library.example". "Site, library.example". "Remove Key…".

### 38. Claude's box for a key that is already saved

Light · Dark

- **Words.** "Change a Key". "This replaces the key that Commute uses. The box is PyWidget's, not Claude's: Claude never sees the key."
  "Commute sends it only to **api.bustimes.example**". "The site you saved. This box can't change it." Not Now, Save and Allow.
- **Why.** The first thing said is that something is replaced. Edit isn't there: the box changes a key's value, never its sites. Save
  and Allow then asks screen 20's question. Cancel there comes back to nothing changed, and the chat says "Not saved. Commute keeps the key
  it had."
- **VoiceOver.** "Name, text field, Bus times". "Key, secure text field". "Paste". "Not Now". "Save and Allow".

### 39. Claude's box when the name is taken

Light · Dark

- **Words.** Claude: "The bus site wants a key. Use the one you have, or put a new one in the box below, not in a message." The box: "Use
  Bus times", "You have this key for this site already". Name for a new key: Bus times 2. "Your Bus times stays as it is.
  In Commute's code the new key is still called Bus times." Key. "Commute may send it only to **api.bustimes.example**", Edit. Not Now,
  Save and Allow.
- **When.** A key named Bus times is saved, and Commute doesn't use it yet. If the saved one is for another site, the first row isn't
  there. The same name is offered in screen 3 when a person types one that is taken.
- **Why.** A name is not a reason to lose a key, so nothing is replaced here. The saved key comes first, because most often it is the right
  one. What Claude hears is the same as in screen 21: it isn't told that the name was taken.
- **VoiceOver.** "Use Bus times, you have this key for this site already". "Name for a new key, text field, Bus times 2". "Key, secure text
  field". "Paste". "Edit the site". "Not Now". "Save and Allow".

## Putting it right

Seven screens drawn after Wrenna's review, for the places where a person had no next step.

### 41. Allowing sending, or taking it back

Light · Dark

- **Words.** The menu of a site on screen 6. Reading only, "Commute can ask, and change nothing". Reading and sending, "It can also add,
  change or delete there". Not allowed, "Commute stops using the key there".
- **Where.** From the project's page, and from Used by on the key's page. A private link has the same three choices.
- **Why.** Both questions say "You can change this on Commute's page for Bus times", so the change has to be there, both ways, without
  ending everything. Only a person changes it, and it counts from the next request. The answer is kept: Commute won't ask again.
- **VoiceOver.** "api.bustimes.example, Reading only, menu, open". "Reading only, Commute can ask, and change nothing, selected". "Reading and
  sending, It can also add, change or delete there". "Not allowed, Commute stops using the key there".

### 42. A new key that has never worked

Light · Dark

- **Words.** "Refused". "api.bustimes.example refused this key. It may be sent in a way the site doesn't expect, or be mistyped." Change How
  It's Sent…. "Added today. It hasn't worked yet". Change Key…. Open the Site's Help. Site. Sent, Not sure. "Look in the site's help for
  "header" or "authentication". PyWidget tries once after each change, and never by itself."
- **When.** For the kind Key only: while there has been no good answer since the key or its Sent last changed, and always while Sent is Not
  sure. After that it is screen 7.
- **Why.** A person who chose Not sure would otherwise look for a typing mistake that isn't there. PyWidget doesn't try other ways by
  itself: many wrong tries can lock an account.
- **VoiceOver.** "Change How It's Sent…". "Change Key…". "Open the Site's Help, Opens bustimes.example". "Site, api.bustimes.example". "Sent,
  Not sure".

### 43. The widget's page when the key is refused

Light · Dark

- **Words.** The widget with its last picture, "From Tuesday". "Refused". "api.bustimes.example refused Bus times on December 24. It may be
  mistyped, switched off or over its limit: the site's own page says which." Change Key…. Try Again. Open the Site's Help. "The widget
  keeps its picture from Tuesday until the site answers again."
- **Why.** A person sees an old picture and taps it. They land here, on what happened and what to do, not in the Builder.
- **VoiceOver.** The widget, "Last updated Tuesday". "Change Key…". "Try again, asks the site once". "Open the Site's Help, Opens
  bustimes.example".

### 44. A widget that needs a sign-in

Light · Dark

- **Words.** "Needs a sign-in". "Commute needs your name and password for library.example, saved as Town library." Add Sign-In. Choose a Saved
  Sign-In…. How to Get One, "Opens library.example". "This link came with the project. PyWidget hasn't checked it." WITHOUT ONE: "This widget
  waits. The rest of Commute works without it."
- **Why.** Nobody calls a library card a key, so inside PyWidget these words say name and password. On the Home Screen the sentence is the
  same for every kind, and gives nothing away.
- **VoiceOver.** "Add Sign-In". "Choose a Saved Sign-In…". "How to Get One, Opens library.example".

### 45. Add a sign-in

Light · Dark

- **Words.** Cancel, Sign-In, Save and Allow. Name in PyWidget: Town library. User name, card number or e-mail. Password, Paste, Show. "Your
  name and password go to **login.library.example**". "With the pass it gets there, Commute can read library.example. PyWidget sends nothing
  to any other site."
- **Why.** Two fields called Name would be filled in the wrong way round. The site that gets the password stands largest, and the line
  under it says why it isn't quite the site in the project.
- **VoiceOver.** "Name in PyWidget, text field, Town library". "User name, card number or e-mail, text field". "Password, secure text field".
  "Paste". "Show what you typed". "Save and Allow".

### 46. A changed key that works

Light · Dark

- **Words.** Screen 5 after Change Key…: "Ends in NEW1", "Changed today. Works: the site answered at 9:41 AM".
- **Why.** After a refusal a person wants to hear that it is over. PyWidget says so only when the site has answered; until then it says "Changed
  today. Not tried yet".
- **VoiceOver.** The line is read once when the answer comes.

### 47. After Don't Allow

Light · Dark

- **Words.** "Not allowed yet". "Commute asked to read api.bustimes.example with Bus times, and you didn't allow it. It won't ask again." Allow….
  Choose Another Key…. WIDGETS THAT WAIT FOR IT: Morning bus, "Says "Open PyWidget to add a key"". "Commute isn't told that you have this key. To
  its code, it looks as if none is saved."
- **Why.** The widget asks for a key that the person knows is saved. This page says why, and is where to change it.
- **VoiceOver.** "Allow…, asks once more". "Choose Another Key…". "Morning bus".

## The mockup

service-keys/mockup.html is one file that loads nothing from anywhere. Open it in a browser. The
buttons beside the frame switch between iPhone and iPad, and light and dark. Three more make something happen: the sites refuse
every key, a private link is passed on to another site, and a day goes by. A list there names nine things to try, and ticks each
one off. The next one also stands under the frame:

1. Settings, Keys: add a key.
2. Projects, Commute, Morning bus: read a website with the key, and show it in the layer.
3. Projects, Commute, bus_times.py: write the key's name in the code, then run it. tell_me_late.py asks to send too. Run it first, and one
   question covers both.
4. Projects, My Project, My widget: read a site of your own. Its address can be typed.
5. Projects: open the shared project Loans, which lacks its sign-in.
6. Projects: open the shared project Trips, add a private link, then let the link be passed on.
7. Commute, Morning bus, Edit with AI: give the key in PyWidget's box, not in the chat.
8. Let the sites refuse every key, find out what happened, and put a key right.
9. Settings, Keys: remove a key that a widget uses, then see the Home Screen.

**It is a drawing, not the app.** It says so, and says not to type a real key. Paste fills in a made-up one. It keeps nothing
that is typed into the key field, stores nothing and sends nothing: reloading the page starts again. Its Python doesn't
run, and only the name after `key=` can be changed. Words in dashed boxes belong to the drawing. It has fewer rows than the
drawings: no Rename and no Copy. It has one thing they don't: Take Off, beside each site while a key has two or more. A private
link's own site has none, as it is part of the link. It asks first: "Take files.bustimes.example off Bus times? Commute can't use Bus
times there any more." Take Off, Cancel.

Tested in Chromium by a script: all nine tasks on both sizes in both appearances, one of them in a window as narrow as a phone.
Lowest contrast of the words 4.92 to 1, no touch area under 44 points, nothing cut off. The page asked for nothing but itself, no
storage or cookie was written, and the typed key was not in its memory. Not tried in Safari, with VoiceOver or on a real iPhone.
On 26 December its words were brought up to the plan (Don't Send It, one question for a first post, Take Off's question, the line that
says whether a key works). A script then tried those changes again and walked tasks 1, 2, 3, 5, 6, 8 and 9 again, offline, and met no error.
Later that day the line under Kind began to say where to find a key or a link. A script read it for all four kinds, in a wide window and in
one as narrow as a phone, where nothing ran past the edge, and walked tasks 1, 2, 3 and 5 once more. The other tasks were not walked again after that.

## Not drawn, with the plan's words

An engineer meets these in the plan's steps. They use the same rows, notes and questions as above.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Not drawn, with the plan&#x27;s words, scrolls sideways" style="--tw:640px" markdown="1">

| What | Words |
|---|---|
| Locked | "Unlock this iPhone once after a restart, then the key can be used." |
| Checking | "Asking api.example.com…", Cancel |
| Saved by your code | "Saved by a script with pywidget.keychain." Use as a Key, Remove |
| A key in the chat's message | "This looks like a key. Save it in Keys instead?" Save It as a Key, Send Anyway, Cancel |
| After Save It as a Key | "Older versions of this project still have the key in them. If you have shared it, make a new key at the site." |
| Keys left from before | "There are 3 saved keys on this iPhone from before. Keep them or remove them?" |
| Delete Project | "Its widgets stop using Library." |
| Share | "Keys are not included: Library." When a key has no help address: "Where can someone get this key?", which can be left empty |
| After a restore from PyWidget's backup | "Choose the keys again for each project." |
| In the Remove and Stop Using questions | "Clear the Picture", for a person who doesn't want the last picture to stay |
| Taking a site off a key (the mockup has it) | "Take files.example.net off Library? Loans can't use Library there any more." Take Off, Cancel, then Clear the Picture |
| A project whose first request sends something (the mockup has it) | "Let Loans read api.example.com and send to it with Library? It could add, change or delete things there." Allow, Don't Allow |
| Under Ready, when the site has answered but never well | "No good answer yet" |
| A key of a kind that this version doesn't know | "Needs a newer PyWidget" |
| A question that came while a run waited | Run Again, under the question |
| Setting up a key that signs in first | Try It, which signs in once and shows the names of the fields in the answer, never their values |
| Claude's box | One sentence why the key is needed, and how it is sent, which the person can change |

</div>


Also not drawn: the menu of Sent, the fields of "Name and password" and "Signs in first", the Add a Site sheet
(the mockup has one), and a shared project's page before Make It Mine.

## Where this page and the plan meet

Four things this page asked for on 24 December are in the plan now: a kept picture says how old it is (screen 36); a key that
signs in first says "Sign in again" (37); a project that names a key it was never given leads to a question (14); and Claude's
box asks once more before it replaces a key (20). Wrenna's review added three rules, and they are in the plan too: a site's menu on the
project's page (41), Not sure as the first way to send (3, 42), and where to get a key (17).

Wrenna read both again on 26 December and mended what had come apart: Leave It is now Don't Send It (13, 34), a key says "Not tried yet"
until a site has answered (2, 5), Used by says what a project may do (5, 31), and a link pasted as a key starts at Not sure (28). What
the plan has and no screen shows is in the table above. In Claude's box (19) the reason stands in Claude's own message for now, and how
the key is sent isn't there. Where words still differ in a detail, the plan's count.

Two sentences began on this page and are in the plan now: a link that the site passes on (34), and a link with a name and a password in it (40).

Words I settled where the plan leaves room: "No key" and "Add a Key…" in the Key menu; "Needs a sign-in" for a key with a
name and password; dates as the phone writes them.

## An idea for later

A list of key names while a person types `key=` in the editor. It was in an early drawing of screen 12. No step builds it,
so it is out.

## Still open

- Screens 10, 11, 29 and 30 and the mockup still say Website. The form they stand on (T-6737) is in the app as Web data, without a
  Key row. They need drawing again with its name, and beside its other rows.
- Whether the row Keys in Settings shows that a key needs a person, and whether a notification may say so.
- Whether the app switcher or a screen recording shows the secure field or the words over it. The plan's step 18 looks.
- What Clear the Picture looks like inside a question that already has two answers.
- The symbols are drawn stand-ins. The app uses Apple's own, chosen when it is built.
- Nothing was read aloud by VoiceOver or seen on a real phone: these are labels to build from, not a test result.
- The words are drafts until the built screens are read.
- Whether Keys is free is not decided. The screens draw it as free, with no lock and no price.
{% endraw %}

</div>
