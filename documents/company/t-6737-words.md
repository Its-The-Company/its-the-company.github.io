---
layout: "default"
title: "T-6737: words for the Web data form, from Maren"
section: "documents"
description: "25 December 2026. Every word on the form, written to the voice in creative/approved.md, item 8. Copy the words between the quote marks as they stand. \\(\u2026) is filled in by the code. Spoken is VoiceOver&#x27;s label where it\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6737-words.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 66 · Sat Dec 26</span><span><code>ops/plans/T-6737-words.md</code></span></div><h1>T-6737: words for the Web data form, from Maren</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
25 December 2026. Every word on the form, written to the voice in `creative/approved.md`, item 8. Copy the words between
the quote marks as they stand. `\(…)` is filled in by the code. **Spoken** is VoiceOver's label where it differs from
the words you see. **Hint** is VoiceOver's hint.

Four things the words depend on:

- **Name the site, not the whole address,** in every sentence. The address may be long, or hold something private.
- **Say what is wrong beside the field it is about,** and speak it once when it appears.
- **Never show or speak the value of a key.** Name only the word before the `=`.
- **Numbers come from the catalog** (`web_data`), never typed into a sentence: they are changing today.

## 1. The entry in Connect

It stands in the group "From the web".


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The entry in Connect, scrolls sideways" style="--tw:725px" markdown="1">

| Place | Words | Hint |
|---|---|---|
| Name | "Web data" | |
| Line | "Values, lists or news from a web address" | |
| The entry | | "Opens a form, then adds a data file you can open in Code" (`connectAddsShared`, already there) |

</div>


## 2. The address


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. The address, scrolls sideways" style="--tw:1094px" markdown="1">

| Place | Words | Spoken | Hint |
|---|---|---|---|
| Title of the form | "Web data" | | |
| Line under the title | "Reads an open web address and shows what you pick from the answer." | | |
| Heading | "Address" | | |
| Field's example | "example.org/docks/7.json" | "Web address" | "The address to read. It starts with https://" |
| Under the field | "Whoever runs the site sees that PyWidget read it. The address is saved in the project and goes with it when you share it, so leave out keys and passwords." | | |
| Clear button | an ✕ symbol | "Clear the address" | |
| Heading | "What it sends" | | |
| Choice 1 | "Data" | "Data, in JSON" | |
| Choice 2 | "News feed" | "News feed: RSS, Atom or JSON Feed" | |
| Under it, for Data | "For an address that answers in JSON." | | |
| Under it, for News feed | "For RSS, Atom or JSON Feed. You get the first stories in the feed." | | |

</div>


If nothing is typed before the site's name, add `https://` for the person and don't complain.

"The first stories", not "the newest": `ready.py` keeps the feed's own order.

## 3. How often, and the name


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3. How often, and the name, scrolls sideways" style="--tw:753px" markdown="1">

| Place | Words | Hint |
|---|---|---|
| Row | "Read at most" | "How often PyWidget may ask the site" |
| Choices | "Every 15 minutes", "Every 30 minutes", "Every hour", "Every 6 hours", "Every day" | |
| Under it | "PyWidget reads it while it is open, or when iOS lets it refresh in the background. Between reads, the widget shows the last answer." | |
| Row | "Name" | "Names the data file" |
| Under it | "The data file will be sources/\(name).py." | |
| Name empty | "Give it a name." | |
| Name can't be used | "Use lower case letters, numbers and _, and start with a letter." | |
| Name too long | "A name is at most \(n) characters." | |
| Name taken | "This project already has data called \(name). Choose another name." | |

</div>


The five choices are five whole strings, not "Every" joined to the catalog's label: other languages can't join them.

In practice the time is longer: PyWidget adds 1 to 9 minutes, and a site may ask for more. "At most" stays true.

## 4. Test


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. Test, scrolls sideways" style="--tw:1094px" markdown="1">

| Place | Words | Spoken | Hint |
|---|---|---|---|
| Button | "Test" | | "Reads the address once and shows what it holds" |
| Button after a first answer | "Test again" | | the same |
| While it reads | "Reading \(site)…" | spoken once | |
| Still waiting, after 3 seconds | "Still waiting for \(site)." | spoken once | |
| Button while it reads | "Stop" | "Stop reading" | |
| Stopped by the person | "Stopped. Test again when you are ready." | | |
| The answer kept from a moment ago | "PyWidget waits a few minutes before it asks a site again, so this is the last answer." | | |
| It worked | "Read at \(time)" | spoken with the next line | |
| Under it | "\(n) values found. Pick the ones to use." (one: "1 value found. Pick it to use it.") | | |
| The address changed since | "The address changed. Test it again." | spoken once | |

</div>


After Stop, don't say that nothing was read: the ask may already have reached the site.

The frame says "Read it now". I chose **Test**: the board line asks for it, and it is what the Builder calls this
everywhere else.

## 5. When the test finds nothing to use

Each has what happened, then what to do. The first line is bold on screen; read both as one element.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 5. When the test finds nothing to use, scrolls sideways" style="--tw:960px" markdown="1">

| What happened | First line | Second line |
|---|---|---|
| Nothing in the answer | "\(site) sent an empty answer." | "Check the address, or try again later." |
| JSON with no values in it (`{}`, `[]`) | "The answer has no values in it." | "It may be empty for now. Try again later, or check the address." |
| Too slow | "\(site) didn't answer in time." | "Try again. If it keeps happening, the site may be too slow for a widget." |
| Not reached (`Offline`) | "Couldn't reach \(site)." | "Check that you are online and that the address is right." |
| Not secure (certificate, TLS) | "Couldn't make a secure connection to \(site)." | "PyWidget reads only over a secure connection. The site has to fix this." |
| Any other failure | "\(site) couldn't be read." | "Check the address and try again." |
| 401 | "\(site) asks for a sign-in or a key." | "Web data reads only open addresses." |
| 403 | "\(site) refused to answer." | "It may need a key, or may not allow apps to read it." |
| 404 or 410 | "\(site) has nothing at this address." | "Check the part after the site's name." |
| 429 | "\(site) asked PyWidget to wait." | "Test again later, and choose a longer time under Read at most." |
| 500 to 599 | "\(site) has a problem of its own." | "Try again later." |
| Any other status | "\(site) answered with an error (\(status))." | "Check the address and try again." |
| Too big | "The answer is too big for a widget." | "PyWidget reads up to \(size). See if the site has an address for a smaller part." |
| A web page (`<!doctype`, `<html`) | "This is a web page, not data." | "Look on the site for an address it calls an API, JSON or RSS." |
| Data chosen, and it is a feed | "This is a news feed." | "Choose News feed to read it." Button: "Read as a news feed" |
| News feed chosen, and it isn't one | "This isn't a news feed." | "If it is JSON, choose Data." Button, only when it is JSON: "Read as data" |
| Not JSON, a page or a feed | "PyWidget can't read this answer." | "Web data reads JSON and news feeds." |
| Sent on to an address on a home network | "\(site) sent PyWidget to an address on a private network." | "Web data reads only the open internet." |
| Sent on to an address without https | "\(site) sent PyWidget to an address that isn't secure." | "Web data reads only https:// addresses." |
| A site whose terms forbid it (`refused_hosts`) | "PyWidget can't read \(site)." | the recipe's own reason, as it stands |

</div>


"Not reached" must not say only "No connection": PyWidget can't tell a phone that is offline from a site's name typed
wrong. Hint on both "Read as" buttons: "Reads the same answer the other way".

**Never offer Add after one of these,** and keep what was typed.

## 6. An address that can't be used

Shown under the field, before anything is sent.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 6. An address that can&#x27;t be used, scrolls sideways" style="--tw:640px" markdown="1">

| What was typed | Words |
|---|---|
| Nothing | "Type a web address." |
| `http://` | "Web data reads only https:// addresses. Try it with https://." |
| Another start, such as `ftp://` | "Type a web address that starts with https://." (already used for an Image) |
| No site in it | "This address has no site in it. It should look like example.org/data.json." |
| A space, a quote or a letter outside the plain ones | "This address has a character it can't use: \(character). Copy the address from your browser." |
| For a space, in place of \(character) | "a space" |
| Too long | "This address is too long. It can be \(n) characters." |
| A port, such as `:8080` | "Web data can't use the :\(port) in this address." |
| A number for a site, or `.local`, `localhost` and the like | "This address is on this phone or your home network. Web data reads only the open internet." |
| A name and password before the site | "This address has a sign-in in it. Web data reads only open addresses." |
| A key | see below |

</div>


### A key in the address

The draft was "This needs a key, so it is code." It doesn't say what to do, and "it is code" isn't plain. In its place:

- First line: **"This address seems to have a key in it."**
- Second line: "“\(word)” is often a key or a sign-in. Anyone you share the project with could read it. If the site works without it, take it out."
- Third line: "Web data can't read a site that needs a key."

\(word) is the word before the `=`, such as `apikey`, never what follows it. "Seems" and "often" are on purpose: the check
also stops harmless words such as `code` and `user`.

Don't save the address, put it in a log or keep it in a draft while this is showing.

## 7. Picking the values


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 7. Picking the values, scrolls sideways" style="--tw:1052px" markdown="1">

| Place | Words | Spoken | Hint |
|---|---|---|---|
| Heading | "What it holds" | | |
| A single value | its name, then what it is now: "bikes", "6" | "bikes, 6" | "Uses this value" or, when picked, "Leaves this value out" |
| Yes or no | "Yes", "No" | | |
| Nothing there now | "Nothing now" | "\(name), nothing now" | |
| A group | its name, then "\(n) inside" | "\(name), a group, \(n) inside" | "Opens the group" or "Closes the group" |
| A list | its name, then "\(n) items" | "\(name), a list of \(n) items" | "Chooses what to keep of each item" |
| A list of numbers | its name, then "\(n) numbers" | "\(name), a list of \(n) numbers" | "Uses this list" or, when picked, "Leaves this list out" |
| Under a picked list | "\(name) can fill a List or a Chart." | | |
| How many are picked | "\(n) of \(most) picked" | | |
| At the most | "You can pick up to \(most). Leave one out to pick another." | spoken once | |
| Name can't be read | "PyWidget can't use this name." | "\(name), can't be used" | |
| Too deep | "This is too deep in the answer to use." | | |

</div>


Picked is a checkmark, and VoiceOver's own "Selected", never colour alone.

"or a Chart" is for a list of numbers, or a list whose items have a number. For any other list: "\(name) can fill a List."
A list of plain numbers should call its one key `value`: a Chart reads that name with no more settings.

### A picked value


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: A picked value, scrolls sideways" style="--tw:881px" markdown="1">

| Place | Words | Hint |
|---|---|---|
| Name field | "Name in the widget" | "What you see when you choose data for a layer" |
| Kind | "Words", "Number" (as in Shared with people) | |
| Number chosen, and it isn't one | "This isn't a number now, so the widget would show “--”." | |

</div>


### A picked list


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: A picked list, scrolls sideways" style="--tw:844px" markdown="1">

| Place | Words | Spoken |
|---|---|---|
| Heading | "Keep of each item" | |
| Under it | "Pick up to \(n)." | |
| A key | its name, then the first item's: "title", "Mill Bridge" | "title, Mill Bridge in the first item" |
| Nothing picked | "Pick at least one." | |
| Shorter than the most | "Keeps all \(n) items." | |
| Cut to the most | "Keeps the first \(kept) of \(n) items." | |
| Cut because the items are long | "The items are long, so it keeps the first \(kept) of \(n)." | |
| Only some items have the key | "Not every item has this." | |

</div>


"Keeps all \(n) items" is about this answer. If the next is longer it is cut, so show "Keeps up to \(most) items." under
it when there is room.

## 8. The credit line


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 8. The credit line, scrolls sideways" style="--tw:895px" markdown="1">

| Place | Words | Hint |
|---|---|---|
| Heading | "Credit" | |
| Field's example | "Data from Example City" | "Words the site asks you to show" |
| Under it | "Some sites ask for a line that says whose data it is. Look in their terms. It is added to the widget as a Text." | |
| When PyWidget knows the site's words, and the field is filled in | "\(site) asks for this line, so it always shows. You can add words after it." | |
| Under that, when what is typed isn't the site's own line | "The widget will say: \(line)" | |
| Too long | "A credit is at most \(n) characters." | |

</div>


- For a site PyWidget doesn't know, an empty field adds nothing. It doesn't know most sites' terms, so never say "No
  credit needed".
- For a site it knows, the site's own words always stay, as `web_credit` in `ready.py` keeps them, and what the person types
  comes after them. The two new lines above are Idris's; I read them and keep them. My first line said the words could be
  changed, and that is no longer so.
- If the credit is drawn some other way than as a Text, change the last sentence to what happens.

## 9. Add


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 9. Add, scrolls sideways" style="--tw:996px" markdown="1">

| Place | Words | Spoken | Hint |
|---|---|---|---|
| Button | "Add" | | "Adds the values you picked and a data file you can open in Code" |
| Button | "Cancel" | | |
| Not tested yet | "Test the address first." | | |
| Nothing picked | "Pick at least one value." | | |
| Added | | "Web data added" | |
| The file couldn't be written | "The data file couldn't be saved in your project. Nothing was added." | | |

</div>


Say why Add is off in words on the form, not only in grey.

Idris's own words, which I read and keep: "Whole answer", "The first item", "What you picked", "Leave out", "Leave out
\(name)", "Name in the widget, \(name)", "\(n) values", "\(n) of \(all) shown. The rest can't be picked here." and
"\(name) can't be used. Leave it out and pick another." One changes: when the catalog has no Web data, "Web data isn't in
this version of PyWidget."

## 10. A project from someone else

Rewritten to what is built. My first version had one Allow for each site. The project already has one gate, and it is
stronger: none of its code runs before **Make It Mine**, so no address is asked and nothing is drawn. So there is one
answer for the whole project, and its question names the sites. The words are in `BuilderWebHostsWords`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 10. A project from someone else, scrolls sideways" style="--tw:640px" markdown="1">

| Place | Words |
|---|---|
| The question, after the words every project gets; one site | "Its Web data reads \(site). PyWidget would ask for data while it is open, and when iOS lets it refresh in the background. The site would see your internet address and that PyWidget asked." |
| The same, more sites | "Its Web data reads these sites:", each site on its own line, then "PyWidget would ask for data while it is open, and when iOS lets it refresh in the background. Each site would see your internet address and that PyWidget asked." |
| The question, and a row; a file whose site can't be told | "PyWidget can't tell which site \(file) reads." |
| A row under "What it says it uses", for each site | "The internet: \(site), for its Web data" |
| The files changed after the question | "“\(project)” isn't yours yet. The question didn't name everything its Web data reads." Then "It reads \(sites).", the line for each file whose site can't be told, and "Choose Make It Mine on the project's page to be asked again." |

</div>


- "Web data" has a capital W, as in Connect: it is the thing's name.
- List only Web data here, and never say these are all the sites the project may ask. Other code in it may ask any site once
  it is yours, and the question's first sentences say so.
- Don't say a sample is shown before the answer. None is.

## 11. For Pernille: words the widget itself can show

These are `REASONS` and `reason()` in `ready.py`, read through **Web data message**. The first two are wrong as they
stand; the rest are easier reading.


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: 11. For Pernille: words the widget itself can show, scrolls sideways" style="--tw:1082px" markdown="1">

| Key | Old words | New words | Why |
|---|---|---|---|
| `backoff` | The site asked PyWidget to wait; it will try again later. | PyWidget is waiting before it asks this site again. | After a slow answer or an error PyWidget waits 30 minutes by its own rule. The site asked for nothing |
| `offline` | No connection. | The site couldn't be reached. Check the internet and the address. | A name typed wrong gives this too |
| `not_asked` | Not read yet. | Not read yet. Open PyWidget to read it. | Says what to do, as Weather does |
| `timeout` | The site did not answer in time. | The site didn't answer in time. | |
| `refused` | The connection was refused (a security or address problem). | A secure connection to the site couldn't be made. | `refused` also covers "failed" with no reason. If that is common, use: The site couldn't be read. |
| `budget` | Asked too often just now; it will try again. | This widget has read enough for now. It will try again. | |
| `nostore` | There is nowhere to keep the answer. | PyWidget couldn't keep the answer. | |
| `bad_json`, JSON | The answer is not JSON, or has none of the fields you picked. | The answer no longer has the values you picked. | It did when it was tested |

</div>


One line more, for lists that are cut. It is Pernille's, and I keep it as it stands: **"Only the first \(n) of each list
fit."** It says what the widget has and why, it is true with one list or many, and it is short enough for a widget. It
shows with the status `ok`, since nothing is wrong, and after "Last read …" when the answer is old.

`WebError`'s sentences are for people who write code, and stay. The form uses section 6 and never shows them.
{% endraw %}

</div>
