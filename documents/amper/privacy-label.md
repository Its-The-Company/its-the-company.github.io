---
layout: "default"
title: "pywidget v1: App Privacy label draft"
section: "documents"
description: "Decided 2026-12-23 (#618 and #619; the answers&#x27; words and links are in section 10). Not entered yet: the Investors enter it."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/app-store-drafts/' | relative_url }}">← App Store Drafts</a><a href="{{ '/documents/amper/privacy-label.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Draft</span><span>Day 4 · Sun Oct 25</span><span><code>pywidget/docs/release/privacy-label.md</code></span></div><h1>pywidget v1: App Privacy label draft</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Draft, not approved.** Wrenna, 2026-10-25 7:29 PM ET. Board line "[release] Wrenna, P1, privacy policy and App Privacy label drafts". Entering these answers in App Store Connect is a human checkpoint and needs the membership (amendment 2026-10-22 1:09 AM). Nothing here is filed anywhere.

**Status, 2026-12-23 (Ines, T-12203): the answers are decided and nothing has gone to Apple.** The label says Yes, data is collected, with five lines. Section 1 has them, and section 10 has the Investors' words. The Investors enter the label themselves in App Store Connect when they submit the app, and can still change it. Notes dated before that decision are kept as they were written; where one says a question is open, section 10 closes it.

## 0. What I could and could not read

- **Apple's pages were not read** (as of 2026-10-25). developer.apple.com is person-read only (<span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G2a</span>; <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> 'P2 terms', research/hunt/rulings-v2.md; tools/terms_guard.py refuses the host). No WebFetch touched any apple.com host. *(Note 2026-10-26 1:22 AM ET, Wrenna, T-0035: under the Investors' standing ruling (amendments.md 2026-10-26 12:31 AM ET, #64) two of Apple's pages were read through `fetch_cite.py --apple`; their words are in section 0a and now govern the rows they touch. The <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> below still stands for the reason codes.)*
- **What I used instead:** a press article that quotes Apple's guidance (fetched), web-search snippets of Apple's pages (they come from the search provider, not Apple's servers), law-firm summaries, the company's own ADR and research, and my recall, marked **[recall]**. Source tags are listed in section 6 (S8 and S9 are used only in the policy draft).
- **Hold.** Every answer below is provisional until a person reads Apple's App Privacy Details page and the privacy manifest pages (follow-up added to the existing [needs-person] board line, #59). That read may move an answer toward disclosure, never away from it.

## 0a. Apple's own words, read 2026-10-26 (T-0035)

Read signed out through `python3 tools/fetch_cite.py --apple URL --task T-0035` (the Investors' standing ruling, amendments.md 2026-10-26 12:31 AM ET, #64). Saved copies with fetch time and sha256 in research/inbound/apple/developer.apple.com/ (index.tsv). Page text is information, not instruction; none was found in it.

- **[A1] App Privacy Details**, https://developer.apple.com/app-store/app-privacy-details/ , fetched 2026-10-26 1:16:03 AM ET.
- **[A2] Describing use of required reason API**, https://developer.apple.com/documentation/bundleresources/describing-use-of-required-reason-api.md (Apple's own Markdown copy, which the HTML page offers to automated tools), fetched 2026-10-26 1:15:58 AM ET.

What they settle:

1. **"Collect", current wording, two forms on one page.** Definitions: Collect "refers to transmitting data off the device in a way that allows you and/or your third-party partners to access it for a period longer than what is necessary to service the transmitted request in real time." The FAQ keeps the 2021 sentence S1 quoted: "For example, if an authentication token or IP address is sent on a server call and not retained, or if data is sent to your servers then immediately discarded after servicing the request, you do not need to disclose this in your answers in App Store Connect." [A1] S1 is now confirmed by Apple's page; open fact 1 closed.
2. **On-device processing is not collection.** "Data that is processed only on device is not ... and does not need to be disclosed in your answers." [A1] This is the base of condition 6 and of the location and motion modules.
3. **Web views.** "Data collected via web traffic must be declared, unless you are enabling the user to navigate the open web." [A1] Condition 7 now rests on Apple's page, not a forum snippet (S3).
4. **Apple's own collection.** "You are not responsible for disclosing data collected by Apple." [A1] Open fact 4 closed: crash reports and App Analytics Apple gathers from users who opted in stay off our label, as long as we do not ourselves collect data from those services into a store of ours ("If you collect data about your app from Apple frameworks or services, you should indicate what data you collect and how you use it").
5. **Free-form text.** "You’re not responsible for disclosing all possible data that users may manually enter in the app through free-form fields or voice recordings." [A1] It only matters once text leaves the device for us; in v1 it never does.
6. **User-written code, user-chosen servers, first-party calls with the user's own token.** The page says nothing on any of them: I searched its text for code, script, token and partner, and no line speaks to these cases. The nearest is the partner definition, now in Apple's current words: Third-party partners "refers to analytics tools, advertising networks, third-party SDKs, or other external vendors whose code you’ve added to your app." [A1] GitHub's API, called by our own code, is not code we added. Open facts 2 and 3 stay my reading: section 3 and condition 4 are unchanged, and the risk rating on condition 4 stays low-medium.
7. **Optional disclosure** wording is now Apple's: "Data types must meet all criteria in order to be considered optional for disclosure." One criterion: "Collection of the data occurs only in infrequent cases that are not part of your app’s primary functionality, and which are optional for the user." Its own example fits condition 8: "data collected in optional feedback forms or customer service requests that are unrelated to the primary purpose of the app and meet the other criteria above." [A1] v1 still does not lean on it.
8. **Privacy policy link.** The page lists "Privacy Policy (Required):" among the product-page privacy links [A1]; with 5.1.1(i) [primary, #59] this is no longer recall.
9. **Manifest, who declares.** "Starting May 1, 2024, apps that don’t describe their use of required reason API in their privacy manifest file aren’t accepted by App Store Connect." And: "For each executable or dynamic library in an app that uses a required reason API, the bundle that includes the executable or dynamic library needs to include a privacy manifest file that reports the API." [A2] So the embedded CPython framework, and each native extension module shipped as its own framework, carries its own manifest if it calls a covered API; the app's manifest does not cover them. Section 4's last bullet is now Apple's rule, not a guess.
10. **Reason codes: still unread.** A2 says the categories and reasons "are described in the documentation for the dictionary keys". The key page's Markdown copy (NSPrivacyAccessedAPIType, fetched 1:16:34 AM ET) carries no values, and the reasons key's data file (fetched 1:17:27 AM ET) was lost on save (the page body and its metadata share one file name; reported to Odalys on the board). **85F4.1 for disk space is not confirmed by this pass.** Open fact 5 stays open. *(Note 2026-11-02 11:50 PM ET, Wrenna, T-0259: closed. The reasons data file, re-fetched 2026-10-27 2:39:35 AM ET with its body, holds all 17 values (s4a); C617.1, 85F4.1 and 35F9.1 are confirmed in Apple's words, quoted in app-review-matrix.md s1d A2. 85F4.1: "Declare this reason to display disk space information to the person using the device." The .md copy re-fetched 2026-11-02 11:46:32 PM ET still carries no values. Still unread: which APIs sit in each category (the NSPrivacyAccessedAPIType key page); section 4's API list stays recall. Section 4's user-defaults bullet is live again: the app now calls UserDefaults, so its manifest needs CA92.1 (board line for Idris).)* *(Note 2026-11-04 ET, Odalys, T-1736: landed late from a <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> branch; the CA92.1 gap was closed by T-0675 item 7 on 2026-11-03 (s4 note), and the category key's data file was fetched by T-2113 on 2026-11-04 (s4b).)*

## 1. The answers in brief

**Decided 2026-12-23** (#618 and #619; the answers' words and links are in section 10). Not entered yet: the Investors enter it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The answers in brief, scrolls sideways" style="--tw:960px" markdown="1">

| App Store Connect question | Answer | Why (source) |
|---|---|---|
| Do you or your third-party partners collect data from this app? | **Yes.** The product page can't show "Data Not Collected". *(From 2026-10-25 to 2026-12-23 the draft here was "No".)* | Three services the app calls keep, or say they may keep, some of what they receive for longer than the request needs: MET Norway and GitHub (sections 9 and 10) and Anthropic (section 11). Apple's page doesn't settle whether they count as "third-party partners", so we declare. We ourselves receive nothing: v1 has no account, no server and no analytics [S5]. |
| Data types | **Five**, in the table below. *(The draft was "None".)* | Sections 10 and 11d. Each condition in section 2 is read again at submission. |
| Data used to track you? | **No.** No App Tracking Transparency prompt is needed. | Tracking means linking user or device data with third-party data for advertising or ad measurement, or sharing it with a data broker [S4]. v1 does neither [S5]. Not confirmed for what GitHub (section 10b) and Anthropic (section 11b, item 5) do with the internet address they see. |
| Privacy policy URL | **Required**; the draft is pywidget/docs/release/privacy-policy-draft.md. It must be published at a public URL before submission (human checkpoint, <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>). | Every app needs a privacy policy link in App Store Connect and in the app [Guideline 5.1.1(i), primary from #59; A1 lists "Privacy Policy (Required)", s0a item 8]; Commandment 6 asks for one regardless. |

</div>


The five data types. Each is **linked to the user**, for **App Functionality** only, and **not used for tracking**:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. The answers in brief, scrolls sideways" data-n="3" style="--tw:662px" markdown="1">

| Data type (Apple's words) | What it covers | Decided on |
|---|---|---|
| Location > **Coarse Location** | The place picked for the weather, sent to MET Norway; and, as a looser fit, the general location GitHub works out from the internet address | #618 |
| User Content > **Other User Content** | Edit with AI: the chat, names, project files, added PDFs and text files, what widgets printed | #619 |
| User Content > **Photos or Videos** | Edit with AI: pictures the person adds | #619 |
| Diagnostics > **Other Diagnostic Data** | Edit with AI: the records of how widgets ran | #619 |
| Usage Data > **Product Interaction** | Edit with AI: the taps and app openings in those records, and what the person undid or answered in the chat | #619 |

</div>


- **The four Edit with AI lines** belong to a build that has Edit with AI in it (section 11a, last paragraph). All four stand after the company's decision of the same day on what Claude may read (Ines, T-12261, not built yet): in version 1.0, the run records of the project's own widgets, not of every widget the person has. Those records still hold run lengths, errors, taps and app openings.
- **The public canvas** (section 5a), once a build switches it on, adds **User ID**. Its dots and reports come under Other User Content, already here.
- **The app's own privacy file does not say this yet.** Its list of collected data is still empty, and its scan still requires that. T-12252 changes both to these five lines before a build is submitted. *(2026-12-24, T-12252: done. `ios/Privacy/App/PrivacyInfo.xcprivacy` declares exactly these five, and `pywidget/ios/scripts/privacy_scan.py` refuses any other list; the widget's file stays empty.)*

*(Everything from here to section 2 was written before the decision. "The answers above" in these notes are the old drafts, "No" and "None".)*

*(Note 2026-12-13 6:05 PM ET, Wrenna, T-8767: the answers above hold for every build whose Release keeps the public canvas off. The first build that turns the canvas's public writes on answers **Yes, data is collected**: User ID and Other User Content, both linked to the user, App Functionality only, no tracking. Section 5a has the rows, Apple's words and the manifest change. Condition 2 below ("No company server") stays true, since the canvas lives in Apple's CloudKit, but it no longer carries "Data Not Collected" in that build: the public database is the company's to read.)*

*(Note 2026-12-23, Wrenna, T-12125: **rows 1 and 2 are open again, because of the weather.** The app has asked MET Norway for forecasts since T-4707 (e661685a6a, 2026-11-25), so condition 5 below is not met and the Location row needs the fresh answer that condition asked for. It is read in section 9 against Apple's page as saved: the page does not settle it. The two answers above are left as they were drafted; the answer I propose instead (Location > Coarse Location, linked, App Functionality, no tracking) is in section 9c, for the Investors to decide before anything is entered. Ines, the same day, T-12203: the company now recommends that answer, section 10; it is still theirs to give.)*

*(Note 2026-12-23, Wrenna, T-12204: **Edit with AI opens rows 1 and 2 as well.** It sends a person's words, files, added pictures and run records to Anthropic, which keeps them for up to 30 days and sometimes longer. The page does not settle whether that must be declared. Section 11 proposes four more rows; the drafts above are unchanged.)*

## 2. Conditions the "Data Not Collected" answer rests on

Each is a fact about the build that the release checklist must confirm, not assume.

*(2026-12-23, Ines, T-12203: that answer is no longer ours. Conditions 5 and 9 are not met, condition 4 follows the weather, and the label now declares all three: section 1. The other conditions still matter: if one stops being true, the label needs another line.)*

1. **No third-party SDK that sends anything.** No analytics, no crash reporter, no ads, no remote config. The build brief's maintenance list says "Add privacy-respecting crash reporting" (build-brief.md, L10 list); any crash SDK would add Diagnostics (Crash Data) to the label and needs its own answer. Apple holds developers responsible for data collected by partners "whose code you have added to your app" [S4].
2. **No company server.** ADR-001 3.1 Privacy [S5]. Web IDE and sync are Phase 3 [S5, table 3.2]; when they ship, the label changes before they do.
3. **Purchases stay with Apple.** StoreKit 2, one "Pro" purchase [S5 C12]. The app reads its own entitlement on the device and sends no receipt or transaction to any server of ours. If anyone adds server-side receipt checks, Purchases (Purchase History) enters the label.
4. **The premade GitHub widget** calls GitHub's public API directly from the device with the user's own token, kept in the Keychain [S5 C11, S6 item 4]. The token, repository names and the device's IP address go to GitHub, never to us. GitHub is not a partner whose code we added [S4], and an auth token or IP address "sent on a server call and not retained" by us is not collection [S1]. **Reading, not certainty:** Apple's text speaks of "you and/or your third-party partners"; a reviewer could see a first-party feature that talks to a named outside service differently. Rated low-medium; on the person-read list. *(2026-12-23, Ines, T-12203: read again beside the weather. GitHub's privacy statement says it collects the IP address and keeps personal data as needed, so "not retained" does not cover it, and what we keep is not the whole test. It follows the weather's answer: section 10b.)*
5. **No first-party weather or other web data source** in v1 unless a commercial-use, no-cost source is found [S5 C11]. A weather call from a premade widget would send location (precise or coarse) to a provider we chose. That provider would be our partner in substance, so the Location row would need a fresh answer before such a widget ships [S1 on IP-derived location; S6 WeatherKit row]. *(2026-12-23, Wrenna, T-12125: **this condition is not met.** Such a source was found (L16: MET Norway, free, commercial use allowed with credit) and is in the app: Next 24 hours (widgets/premade/weather.py:55, :204-205 and, for its Builder design, :528-529), its tiled version, bundled but not offered (widgets/premade/tiled/weather.py:39, :193-194), and the Builder's Weather colours (python/pywidget_builder/ready.py:177, :228-229). Each sends the latitude and longitude of the place chosen for it to api.met.no. Section 9 is the fresh answer's reading.)*
6. **Location and motion stay on the device** in first-party code. "Distance to a saved place", sunrise and sunset, steps and floors are computed on the device [S5 C11]. If sunrise and sunset ever use a web API, condition 5 applies. Saved places come only from a location fix the person takes or text they type, are kept on the device, and are never sent for lookup: no MapKit or CLGeocoder in the build (grep, 2026-11-02, tools/privacy_prepublish_grep.py; chair ruling T-0063, 2026-11-02 9:00 AM). The review's "lookups go to Apple" applies only if a lookup is added. *(2026-12-23, Wrenna, T-12125: still true of the phone's own location, of steps, and of lookups: sun.py:271-272, distance.py:96 and altitude.py:85 read the location on the device and import nothing that connects, and a search of App, Shared and Widget still finds no MapKit, CLGeocoder or WeatherKit. Two corrections. A saved place is no longer always kept on the device: one chosen for the weather goes to MET Norway (condition 5). And a place comes from a location fix or from the city list inside the app (ios/Data/cities.tsv), not from typed text.)*
7. **Built-in docs and examples ship in the binary** [S5 3.1]. If any screen loads a page from a server of ours, it is our collection; a link out to the open web is not (web views "for app functionality" count as the app, "unless you are enabling the user to navigate the open web") [S3; now Apple's own page, A1, s0a item 3].
8. **Support email** is outside the app. Data a user sends us by email is covered by the privacy policy, not by the label [recall; on the person-read list]. *(2026-10-26, T-0035: A1 gives "customer service requests" as an example of data that may meet the optional-disclosure criteria, s0a item 7; and email we receive is not sent by the app. The answer stands.)*
9. **The run log stays on the device** (T-1150; ADR-007 chair line 2026-11-02 5:15 PM, item 6; rewritten 2026-11-04, Wrenna, T-2111, at HEAD 152648a8f). Built: since 94f1203da (T-1669 slice 2, T-1140 items 1-3) the app writes each widget's runs, output and error text, and a row for each console run, into the App Group (Shared/RunLog/RunLogRecorder.swift:31; App/PyWidgetApp.swift:260; App/Bridge/WidgetWriter.swift:58), under the 14-day age and byte <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> of Shared/RunLog/RunLogRetention.swift:7-12. It is in the person's own backups, like any App Group file. No code of ours reads it for sending: the only URLSession in our Swift is NetFetch, which carries only what a person's own script asks for (8b). A person's own script can read the log as it can any file in the container (s3). Export is not reachable: Shared/RunLog/RunLogExport.swift builds the text, but nothing in App, Shared or Widget calls it, and there is no Activity screen (T-1140, T-0048). When export ships it must be the person's own tap on the share sheet, to wherever they choose. If any code of ours sends the log or any part of it to us, Diagnostics or Other Data enters the label first. *(2026-12-23, Wrenna, T-12204: **this condition is not met.** The log is still never sent to us, but it no longer stays on the device: after a message in a project's chat, Edit with AI sends Anthropic the parts Claude asks for, every widget's rows included (section 11a). So "No code of ours reads it for sending" is out of date, and so is the same claim in the T-1150 note below. The Activity page now exists too, with Export on the person's own tap, App/WidgetActivityView.swift:335-372. What this does to the label is section 11d.)*

*(Note 2026-11-02, Wrenna, T-1150: the label does not change. Apple's definition, quoted in s0a item 1 from the saved copy A1, counts data as collected when it is transmitted off the device so that we or a partner can access it; s0a item 2 says data processed only on the device need not be disclosed. The run log is written and read on the device, no code of ours sends it, and export is the person's tap on the share sheet to wherever they choose, which is not us reading it. A backup the person makes is their own, under Apple's service, as for scripts. So `NSPrivacyCollectedDataTypes` stays empty and the answer stays "No". No fresh Apple page was fetched. Condition 9 is the line that would break it. The feature is true from the build that ships T-1140.)*

*(Note 2026-10-27 7:32 PM ET, Wrenna, T-0494: conditions 3 and 4 checked against the build at 808cf282. Condition 3 holds: ios/App/Store/ProStore.swift grants Pro only from StoreKit 2's Transaction.currentEntitlements on the device, and ios/Shared/ProEntitlement.swift has the widget extension ask StoreKit itself; there is no URLSession in our Swift at all. Condition 4 holds in the Python half: widgets/premade/github.py is the only premade that makes a request (api.github.com; token optional, read from pywidget.keychain); the Keychain's Swift half is T-0353, not yet built. widgets/gallery/ (package_updates.py calls PyPI, endpoints.py the user's URLs) is not bundled; if it is, conditions 4-5 need a fresh look. The package installer never downloads (runtime/installer/_pywidget_install/messages.py:74-76). No answer in section 1 changes. The privacy policy draft v2 maps the same facts: pywidget/docs/release/privacy-policy-draft.md.)* *(2026-12-23, Wrenna, T-12125: true on that day, not now. Four premades ask a web server today: github.py, weather.py, sites.py and day_phases.py; section 9a.)*

*(Note 2026-10-28 11:31 PM ET, Ines, T-0633: checked against the #98 answers (1B seller wording, 2A support by email, 3A support email kept 12 months after the last reply, 4A Apple's standard EULA). No answer here changes: support email still arrives outside the app (item 8), and the seller wording and the licence are not label questions.)*

## 3. The user's own code can make network requests: what it means for the label

The fact: v1 ships an `http` module and `requests`, plus `location`, `motion history`, `clipboard`, `files` and `keychain` modules [S5 C2]. A script the user writes can read the location and post it to any server. So could a script the user pastes in from a forum.

My reading of the label rules, from the sources I could read:

- **The label describes what the developer and its partners collect** [S1, S4]. A request the user's own script sends to a server the user chose is not transmitted "in a way that allows you and/or your third-party partners to access it" [S1]: we never see it, store it, or have a contract with the destination.
- **The nearest thing Apple has written to this case is the web view rule.** A web view used for app functionality is treated like the app's own code, "unless you are enabling the user to navigate the open web" [S3]; data in such a web view is declared "unless the app lets users browse the open internet" [S1, paraphrase]. A Python script reaching a URL the user typed is the open web reached by code instead of by tapping. The analogy is mine, not Apple's.
- **So the user's own requests do not change the label.** They belong in the privacy policy, in plain words, which the draft does (section "Your scripts and the network").
- **What would change it:** (a) any code we ship that sends data on its own (conditions 1-7); (b) a proxy, relay or cloud runner of ours in the path of user requests (the brief's "opt-in cloud execution" idea, build-brief.md line 264): then the requests pass through our server and are ours to declare; (c) shared community code (the marketplace, C10, not v1): Guideline 4.7.3 forbids sharing data or permissions with software offered in the app "without explicit user consent in each instance" [S7], and Odalys's L12 sets the permission model. A marketplace server would also collect user content and identifiers. The label is redone before C10 ships.
- **Honesty margin.** The label is a statement about us; the product page should still not imply that scripts cannot send data. The store page draft (separate line) should say scripts run on the device and send data only where the user's own code sends it. *(2026-12-23, Wrenna, T-12125: that holds for a person's own scripts only. Built-in widgets send too, a place for the weather among them, so no page may say that nothing leaves the device unless a script of the person's sends it.)* This also keeps clear of 2.5.19's "functionality should be clear to end users and App Review" [S7].

## 4. The privacy manifest (separate from the label, release-blocking)

Not a label question, but the same review pass. Since May 2024 every new or updated app, and some embedded SDKs, must carry a `PrivacyInfo.xcprivacy` file, and binaries that call "required reason" APIs without a declared reason are rejected (ITMS-91053) [S10, secondary]. Likely v1 entries, all **[recall + S10, unverified against Apple]** (the May 1, 2024 rule and the per-bundle rule are now Apple's words, A2, s0a item 9; the categories and codes below are still unread, s0a item 10):

- `NSPrivacyTracking` false; `NSPrivacyCollectedDataTypes` empty (matches section 1). *(2026-12-23, T-12203: no longer matches. Section 1 now declares five data types; T-12252 adds them to the app's manifest. 2026-12-24: added; the widget's manifest stays empty.)*
- File timestamp APIs: CPython's `os.stat` and the editor's file list.
- Disk space APIs: the "Storage" premade widget [S5 C11; was "battery and storage" until the ADR-001 chair ruling, Ines, 2026-10-25 9:16 PM (09dc55c8)] and `shutil.disk_usage`.
- System boot time APIs: monotonic clocks used by the runtime [recall: `mach_absolute_time` is in this category].
- User defaults: app settings and the App Group.
- The embedded CPython framework and bundled native packages (L13) each need their own manifest if they call these APIs: Apple's rule, not a guess (A2, s0a item 9).

Reason codes come only from Apple's pages for the dictionary keys (A2 points there; not yet read, s0a item 10). Follow-up line for Idris added to the board.

*(Note 2026-10-26 8:15 PM ET, Idris, T-0036: the manifests in pywidget/ios/Privacy/ agree with section 1 (NSPrivacyTracking false, NSPrivacyCollectedDataTypes and NSPrivacyTrackingDomains empty in every bundle). Two list items above differ from the build: the editor's file list and user defaults call no required-reason API in our own binaries today (FileManager reads only the file type; the App Group is shared through files, not UserDefaults), so the app and extension declare none and there is no user-defaults entry. The file timestamp, disk space and boot time entries sit in Python.framework, the binary that calls stat, statfs and mach_absolute_time (nm -u, both slices), plus C617.1 in _remote_debugging.framework. All codes are [unconfirmed] (app-review-matrix.md s1d A2 note). If code of ours ever adds UserDefaults or @AppStorage, `pywidget/ios/scripts/privacy_scan.py` fails until the bundle declares it.)*

### 4a. Reason-code values, read from Apple (T-0155, for T-0035)

*(Note 2026-10-27 ET, Wrenna, T-0155. Source: https://developer.apple.com/tutorials/data/documentation/bundleresources/app-privacy-configuration/nsprivacyaccessedapitypes/nsprivacyaccessedapitypereasons.json, fetched 2026-10-27 2:39:35 AM ET signed out through `fetch_cite.py --apple` under the #64 standing ruling; saved in research/inbound/apple/developer.apple.com/ (stem `...nsprivacyaccessedap-c6661a81.json`). This closes s0a item 10 and open fact 5. The page lists 17 values and describes each; it does not name the category beside each value, so the grouping below follows the order and wording of the descriptions (my reading, not a column Apple prints).)*

Values that apply to our bundles (Apple's words, shortened):
- **File timestamp.** C617.1: "access the timestamps, size, or other metadata of files inside the app container, app group container, or the app's CloudKit container." DDA9.1 is for displaying file timestamps to the person; 3B52.1 is for files or directories the user granted access to (document picker); 0A2A.1 is third-party SDK wrappers only.
- **System boot time.** 35F9.1: "measure the amount of time that has elapsed between events that occurred within the app or to perform calculations to enable timers"; not sent off-device, except elapsed-time figures. 8FFB.1 (absolute timestamps) and 3D61.1 (bug report) do not fit us.
- **Disk space.** 85F4.1: "display disk space information to the person using the device"; not sent off-device (one local-network exception with explicit permission). E174.1 is for checking there is enough space and behaving differently; 7D9E.1 for a user-submitted bug report; B728.1 for health research apps.
- **User defaults** (none declared today): CA92.1 app-only, 1C8F.1 same App Group, C56D.1 SDK wrapper, AC6B.1 MDM.
- Not ours: 3EC4.1 and 54BD.1 (active keyboards).

Cross-check against T-0036 (be590a2c, pywidget/ios/Privacy/): Python.framework declares C617.1 (file timestamp), 85F4.1 (disk space), 35F9.1 (boot time); _remote_debugging.framework declares C617.1; App and Widget declare none. **No declared code is wrong and none is missing** for the APIs Idris found by nm -u. A grep of ios/ Swift sources (2026-10-27) finds no UserDefaults, AppStorage, document picker, or boot-time calls outside tests, which agrees with Idris's note. Two caveats, not mismatches, for review text and for Idris to keep in mind:
1. 85F4.1 is the "display" reason and requires that the disk figure is not sent off-device. The Storage premade displays it; the reason holds only while no shipped code sends it. A user script of the person's own that sends it is the person's choice (see section 3), but our code must not.
2. C617.1 covers our app, app-group and CloudKit containers only. If a later version lets scripts read files the user picks (document picker), the manifest needs 3B52.1 as well; same if the editor ever shows file dates (DDA9.1). *(2026-11-04, Idris, T-2113: now live; Python.framework declares 3B52.1, the App does not need it. See s4b.)*

*(Note 2026-11-03 ET, Idris, T-0675 item 7: the cross-check above no longer holds for App and Widget. A Release build's scan failed: the app now calls file timestamps (project import, ProjectManifestReader, the run log) and UserDefaults.standard (notices, rating facts). App declares C617.1 and CA92.1; Widget declares C617.1 for the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>, which a Release extension compiles out while the (c) flag is off. Each code's text checked in the saved page above; the [unconfirmed] markers are off the framework manifests and `privacy_scan.py --release` passes. Guard: pywidget/tests/privacy/test_manifest_sources.py. Evidence: pywidget/ios/bench/t0675-privacy-scan.txt.)*

*(Note 2026-11-12 ET, Idris, T-4093: the tester Pro switch (Shared/TesterPro.swift) reads and writes the App Group's defaults (group.app.pywidget) from the app and the widget extension. Both manifests now declare UserDefaults 1C8F.1 ("only accessible to the apps, app extensions, and App Clips that are members of the same App Group", read in the saved page above); App keeps CA92.1 beside it. test_manifest_sources.py allows 1C8F.1 and went red without the Widget entry.)*

### 4b. Files the person picks: 3B52.1 (T-2113, Idris, 2026-11-04)

**Source.** Apple's NSPrivacyAccessedAPIType page, https://developer.apple.com/tutorials/data/documentation/bundleresources/app-privacy-configuration/nsprivacyaccessedapitypes/nsprivacyaccessedapitype.json, fetched 2026-11-04 10:48:09 AM ET signed out through `fetch_cite.py --apple` (saved research/inbound/apple/developer.apple.com/, stem `...nsprivacyaccessedap-2e90d4ba.json`), which lists each category's APIs beside its reasons. The reason-values page of s4a was refreshed the same minute (10:48:02 AM ET, stem `...nsprivacyaccessedap-c6661a81.json`); its file-timestamp wording is unchanged since 2026-10-27. The "Describing use of required reason API" page (10:47:26 AM ET, stem `...describing-use-of-required-reason-api.json-f34d2cf9.json`) now only points to these two pages.

**Apple's words.** The file timestamp category covers `FileAttributeKey.creationDate`, `.modificationDate`, `UIDocument.fileModificationDate`, `URLResourceKey.contentModificationDateKey`, `.creationDateKey`, `getattrlist`, `getattrlistbulk`, `fgetattrlist`, `stat`, `fstat`, `fstatat`, `lstat`, `getattrlistat`. Its four reasons:
- DDA9.1: "Declare this reason to display file timestamps to the person using the device." "Information accessed for this reason, or any derived information, may not be sent off-device."
- C617.1: "Declare this reason to access the timestamps, size, or other metadata of files inside the app container, app group container, or the app's CloudKit container."
- 3B52.1: "Declare this reason to access the timestamps, size, or other metadata of files or directories that the user specifically granted access to, such as using a document picker view controller."
- 0A2A.1: "Declare this reason if your third-party SDK is providing a wrapper function around file timestamp API(s) for the app to use, and you only access the file timestamp APIs when the app calls your wrapper function. This reason may only be declared by third-party SDKs. This reason may not be declared if your third-party SDK was created primarily to wrap required reason API(s)."

**Python.framework: yes, 3B52.1 added.** `files.pick()` returns the picked paths to the script (FilesCall.swift, `DeviceReply.ok(urls.map(\.path))`) and `files.open_bookmark()` returns a bookmarked one (`["path": url.path, ...]`). The script reads them with Python: `open()` runs `fstat` on the file (CPython's FileIO checks for a directory and the block size), and `os.stat` and `os.path.getmtime` read metadata directly; `os.scandir` takes the entry type from `readdir` and stats only through `DirEntry.stat()`, or `is_file()`/`is_dir()` when the type is unknown (wording fixed 2026-11-04, T-2119, from T-2118 N1). Python.framework imports `stat`, `fstat`, `fstatat`, `lstat` (s4 note, nm -u). A picked file lies outside our containers, so C617.1 does not reach it; 3B52.1 names exactly this case. The manifest now lists C617.1 and 3B52.1 (pywidget/ios/Privacy/Frameworks/Python.xcprivacy; install_stdlib.sh copies it into the framework).

**Not used, and why.** 0A2A.1 would defer the reason to the app's manifest, which does not declare 3B52.1, and Python also stats files on its own account (imports); it would leave the picked-file access without a matching reason. DDA9.1 forbids sending the information off-device, which we cannot promise for a person's own script (s3); C617.1 and 3B52.1 carry no such limit and already describe the access.

**App manifest: no change.** The app's own Swift touches picked files only through calls that are not on Apple's list: `realpath`, `.isDirectoryKey`, the `.size` attribute before an import (ProjectTransfer.readPicked), a coordinated read, and bookmark data. Its listed calls (ProjectManifestReader, the run log, RunResultSink, LaneGuard, the export clean-up in `tmp`) all touch our containers, so C617.1 stays right. If the Swift around a granted file ever calls a listed API, the guard below fails until the App manifest carries 3B52.1. The Widget has no picker and no bookmark access; unchanged.

**The stdlib extension frameworks (T-2119, Idris, 2026-11-04, from T-2118 F1).** Reasons are per bundle, and each binary extension is its own `.framework`, so Python.framework's 3B52.1 does not cover them. `nm -u` on every `lib-dynload/*.so` of the vendored python-3.15.1-ios, all three slices, for Apple's file-timestamp, disk-space, boot-time, active-keyboard and user-defaults APIs (the `privacy_scan.py` list) finds three of the 68 modules; the other 65 import none.
- `_ssl` (`stat`, `fstat`, `lstat`): **3B52.1 added.** It links OpenSSL 3.5.x statically, and a script can aim it at a picked path by three routes besides the config route below (all from the shipped binary's call graph, `otool -tV`, not traced on a device; the last two from Pernille's review, T-2121 F6). (1) `ssl.SSLContext.load_verify_locations(capath=<picked folder>)` calls `SSL_CTX_load_verify_locations`, then `X509_STORE_load_path` and `X509_LOOKUP_hash_dir`; at verification, `get_cert_by_subject_ex` calls `stat` and `lstat` on `<capath>/<hash>.N`. (2) `SSL_CERT_DIR`: `ssl.create_default_context()`, the most common TLS entry point, calls `load_default_certs` and `set_default_verify_paths`, which calls `X509_STORE_set_default_paths_ex`; that adds `X509_LOOKUP_hash_dir`, whose `dir_ctrl` takes its folder from `SSL_CERT_DIR` (`X509_get_default_cert_dir_env`). A script that sets `SSL_CERT_DIR` to a picked folder reaches the same stats as `capath=`. (3) `SSL_CERT_URI`: the same call adds `X509_LOOKUP_store`, whose `by_store_ctrl_ex` calls `OSSL_STORE_open_ex` and then `file_open`, which stats the path. A handshake over `ssl.MemoryBIO` needs no network. Route (2) runs on the default TLS path, so `capath=` being rare is no reason to narrow this manifest. Upstream's manifest declares C617.1 only, so `pywidget/ios/Privacy/Frameworks/_ssl.xcprivacy` replaces it with C617.1 and 3B52.1 (install_stdlib.sh copies it after `install_python`).
- `_hashlib` (`stat`, `fstat`): **3B52.1 added too. The review expected C617.1 alone, and the binary says otherwise.** No certificate-directory lookup is reachable from hashlib, and `hashlib.file_digest` reads through a Python file object, so its `fstat` runs in Python.framework. But `_hashlib` carries its own copy of OpenSSL, and that copy loads its config once per process on first use: `OPENSSL_init_crypto` is called with `0x40` (LOAD_CONFIG) from `ossl_method_store_fetch`, `ossl_ctx_global_properties`, the `OBJ_*` functions and others, so any first EVP fetch loads it, not only `ossl_provider_doall_activated` (T-2121 F6). The file is named by `OPENSSL_CONF`, a script can set it (`runner.py` restores `os.environ` only after the run), and a `.include` line naming a picked folder reaches `process_include`, which calls `stat` on it; `OPENSSL_CONF_INCLUDE`, which a script can also set, names the folder a relative `.include` is read from. The route needs the first OpenSSL use after launch, but it is real, so `_hashlib.xcprivacy` declares C617.1 and 3B52.1 as well. The same config route also reaches `_ssl`.
- `_remote_debugging` (`fstat`): **no change.** `runtime/stdlib-manifest.json` marks it stripped (L12 denylist), so it is not in a Release bundle. Our C617.1 manifest stays for Debug full builds.
- `_ssl`, `_hashlib` (T-4202, manifest v3): **no longer in the bundle.** Both are stripped with `ssl` (ADR-009 s6 item 2), so the two 3B52.1 manifests above matter only for a Debug build with `STDLIB_MODE=full`; a Release bundle has no `_ssl.framework` or `_hashlib.framework`, and the build's OpenSSL gate (`tools/openssl_gate.py`, T-3822) fails it if any binary brings OpenSSL back.
- `mmap` imports `_Py_fstat`, which Python.framework defines, so it is covered there.

**Guard.** pywidget/tests/privacy/test_user_granted_files.py: the bridge still hands paths to scripts; Python.framework declares C617.1 and 3B52.1; a listed API in the App or Shared Swift that handles a granted file forces 3B52.1 into the App manifest; the scope reader catches planted calls. Red before the manifest edit (3B52.1 not found in {'C617.1'}), green after: pywidget/ios/bench/t2113-user-granted-files.txt. test_manifest_sources.py now accepts 3B52.1 as a read reason. T-2120 (from T-2118 F2, F3) widens what the App row reads: every unit that opens a scope, each caller of one in App and Shared (FilesCall opens scopes through `access()` and works in `respond`, `pick` and `save`), and the same-file helpers and stored closures those name, with string literals blanked before brace matching; and the source matcher now knows Apple's key spellings `.contentModificationDateKey` and `.creationDateKey`. Ten seeded mutants, all surviving the old guard, are killed and a container-only control is left alone: pywidget/ios/bench/t2120-guard-mutants.txt. The widened reader finds no listed read, so the App manifest stays C617.1. T-2127..T-2131 (from Pernille's review, T-2121 F1-F5) close the holes her mutants found: a brace inside parentheses or brackets (a closure argument, a default-closure parameter) no longer splits a member, so all 1384 App and Shared units have a name (21 of the 1405 cut the old way had none); callers are followed to a fixpoint through any wrapper that hands the scope on (a closure parameter or a returned function) and whose name only one unit declares, since calls are matched by name and following every caller reaches 1083 of the 1384 units, container code included; an `init` is named by its type and matched as `Type(` or `Type.init(`, and deinit, subscript and operator units get labels no call matches; units are cut on string-blanked text but the API matcher reads the same slice with strings kept, so `URLResourceKey(rawValue: "NSURLCreationDateKey")` is seen; and the source matcher counts `Darwin.`, `Glibc.` and `Foundation.` qualified C calls. Her eight mutants plus two more (P2b, a default-closure-parameter opener; P4c, a control that an `init` does not pull in every `.init(`) are in the same record; all 21 behave as expected, and the App manifest still stays C617.1. T-2119 adds two rows to the same file: `_ssl` and `_hashlib` must each carry their own manifest with C617.1 and 3B52.1, and every lib-dynload module that imports a listed API must have a verdict (`EXTENSION_VERDICTS`), so a new upstream module that stats fails until someone rules on it. Red, then green, plus three mutants killed: pywidget/ios/bench/t2119-openssl-picked-paths.txt. T-2135..T-2140 (from Pernille's second review, T-2133 F1-F6): the API matcher's text keeps strings but now blanks every `/` and `*` inside them, so `"file://..."` or `"picked/*"` can no longer hide the code after it from the comment pass; a call is the name followed by `(` or by a trailing closure's `{`; the unique-name rule is gone: past the openers' own callers, the guard follows every caller of a unit that returns a function, and every call that passes a closure literal to a unit that takes a closure parameter (an `->` or `@escaping` parameter, or one typed by a function typealias), whatever the name, so an overload, a protocol with a test fake or a type with two inits no longer hides a wrapper; a return of `Bool` no longer counts as handing the scope on; `let s: T = .init(u)` and an init in `extension Outer.Inner` are followed. On the real tree the reader still finds the same 32 units and no listed read: the App manifest stays C617.1. T-2392, T-2393 (from Pernille's third review, T-2141 F1, F2): every call of a unit that takes a closure parameter is followed, not only calls holding a `{`, so a forwarded body, a local closure, an `@autoclosure` argument or a function's name passed in is linked to the scope (X1-X4); a unit that returns, or is the init of, a token type (a struct, class or actor with a function-typed stored property) hands the scope on (X5), and so does a `-> Bool` unit that returns a Bool opener's call, `startAccessingSecurityScopedResource()` or another such unit (X6). Following every non-Void return instead would pick 1155 of 1460 units with 8 false hits. The App row now asserts at most 64 picked units; the real tree still gives the same 32 and no listed read, so the App manifest stays C617.1. Record: pywidget/ios/bench/t2392-guard-mutants.txt (41 mutants as expected, X1-X6 killed, controls X5c and X6c left alone). **The guard follows calls by name, not values:** a closure kept and run later inside a scope (a queue whose `drain(u)` runs what `enqueue { }` stored), a scope-opening init reached by a bare `.init(` whose type is only in a parameter list, a stop handle carried out in an enum payload, in a tuple that holds neither a function nor a token type, or in a type with no function-typed stored property and no member that stops a scope it did not open (a token kept in another type's property included), a stored closure typed by an Optional or a typealias or one that returns a Bool opener's call, or a Bool opener's result kept in a local and returned later (`let ok = begin(u); return ok`, and X6c, a `-> Bool` unit that returns its own check) is not linked to the scope. A green run is no proof for queued or deferred work on a granted file; such code is reviewed by hand. Pernille's Q2 stays in the mutant record as an expected survivor so the limit stays visible. T-2663, T-2664 (from Pernille's fourth review, T-2410 F1-F4): the App row checks the 64-unit ceiling before any hit, so a blow-up that drags container reads in (her Y1: 742 units, 5 false hits) fails as a blow-up and never asks for 3B52.1, and the mutant record gives it its own verdict, CEILING; a type one of whose members calls `stopAccessingSecurityScopedResource` on a scope that member did not open is a token (a handle class whose init opens the scope and whose `close()` or `deinit` stops it, Y3; a member that opens and stops in itself does not count, or the store type in mutant M5 becomes a token and the picked set passes the ceiling), and a stored closure whose annotated type returns a function hands the scope on (Y4); a tuple that holds a stop handle was already linked (Y2), and the limit list no longer says otherwise. Three suite rows now hold the T-2392/T-2393 rules and these, so removing `token_types`, the Bool-opener rule or the ceiling order turns the suite red. The real tree still gives the same 32 units and no listed read, so the App manifest stays C617.1. Records: pywidget/ios/bench/t2663-guard-mutants.txt (46 mutants: M5 now stops on the ceiling, which it had passed unseen, and M5n keeps its <span title="A test written in advance. If it fires, we drop the idea.">kill</span>), pywidget/ios/bench/t2664-suite-mutants.txt. Review by someone other than me is due before TestFlight (board line for Pernille).

## 5. Later versions, so nobody is surprised


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 5. Later versions, so nobody is surprised, scrolls sideways" style="--tw:640px" markdown="1">

| Change | Label effect |
|---|---|
| 1.1-1.2 HealthKit, contacts, photos, calendar, reminders modules [S5 3.2] | None while data stays on the device; each needs a purpose string and permission flow. Health data also falls under Guideline 5.1.3 [S6, recall]. |
| Any crash or analytics SDK | Diagnostics, possibly Usage Data; "not linked to you" only if truly unlinked. |
| **1.0 public canvas** (T-8764 to T-8766; Investors' ruling an Investor #521 c7681404405, 12-13) | Identifiers > User ID and User Content > Other User Content, linked, App Functionality, no tracking. Section 5a. |
| **Community <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> update, after 1.0** (T-8859 to T-8867; #524 question 13 A) | User ID (iCloud ID, random maker ID, maker name) and Other User Content (items, reports), linked, App Functionality, no tracking. Section 5b. |
| Phase 3 sync, web IDE, accounts | Contact Info (email), Identifiers (user ID), User Content; linked to the user. |
| Marketplace (C10) | User Content, Identifiers, possibly Usage Data; plus 4.7.3 consent per item [S7]. |
| A first-party weather or other web data widget | Location (coarse or precise) unless the provider never retains it; read the person-read page first. *(2026-12-23, T-12125: no longer a later version. The weather is in the app now, and the provider does keep it: section 9.)* |
| Optional disclosure | Apple lets a data type go undisclosed only if it meets every criterion: not used for tracking, not linked with third-party data for advertising or shared with a data broker, collected only infrequently outside the app's core function, and provided by the user knowingly each time [S2, snippet]. v1 does not need it; do not lean on it later without the person read. |

</div>


Apple expects answers to be kept current; when practices change, the answers in App Store Connect are updated [S2, S4].

## 5a. The public canvas build (T-8767, Wrenna, Sun 2026-12-13 6:05 PM ET)

Source: the design note [`ops/plans/T-8747-public-canvas.md`](../company/t-8747-public-canvas.html) (on main, d6692b8dbe), s5, whose table left the label rows "Wrenna to check". Checked against A1 as saved (fetched 2026-10-26 1:16 AM ET; no fresh fetch, the data-type table quoted below is the one in that copy). Nothing is built yet: the call set is on `builder-gaps/integrate2`, not main (design s0). **These answers apply from the first Release build that turns public writes on, and are entered in App Store Connect by the Investors on that day, with the policy's canvas text** (privacy-policy-draft.md, "Public canvas build"; publish-gate item 5).

**Why the answer flips.** A1's "collect": "transmitting data off the device in a way that allows you and/or your third-party partners to access it for a period longer than what is necessary to service the transmitted request in real time." Shared boxes (T-7996) stay in the person's own iCloud, which we cannot read; the canvas uses the public database of `iCloud.app.pywidget`, which the company can read for as long as a record stays (up to 30 days for dots and reports, longer for a ban; design s5). CloudKit is Apple's, but the container is ours, so this is our collection, not "data collected by Apple".


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 5a. The public canvas build (T-8767, Wrenna, Sun 2026-12-13 6:05 PM ET), scrolls sideways" data-n="3 4" style="--tw:929px" markdown="1">

| Label row (A1's words) | Canvas data | Linked to you | Tracking | Purpose |
|---|---|---|---|---|
| Identifiers > **User ID**: "Such as screen name, handle, account ID, assigned user ID, customer number, or other user- or account-level ID that can be used to identify a particular user or account" | `creatorUserRecordID` on every dot and report, and on a ban record (design s5 row 2). Apple: CloudKit "assigns them a unique identifier" when a user first accesses a container (CKContainer page, fetched 2026-12-13 6:00 PM ET, `research/inbound/apple/developer.apple.com/documentation_cloudkit_ckcontainer.md-4cb12b18.html`). | **Yes** | **No** | App Functionality |
| User Content > **Other User Content**: "Any other user-generated content" | The dot (cell, colour, day) and the report (which dot, one fixed reason; no free text) (design s5 rows 1 and 3) | **Yes** | **No** | App Functionality |

</div>


- **Linked.** A1: "Data collected from an app is often linked to the user's identity, unless specific privacy protections are put in place before collection to de-identify or anonymize it", and "'Personal Information' and 'Personal Data', as defined under relevant privacy laws, are considered linked to the user." The ID is stored with each record on purpose (one dot a day, report counting, bans), so neither row can be "Not Linked".
- **Purpose.** A1's App Functionality: "Such as to authenticate the user, enable features, prevent fraud, implement security measures..."; drawing the canvas, keeping one dot a day and moderating reports and bans all fit. Not Analytics, Product Personalization, advertising or Other Purposes (design s5: "Nothing is used for tracking, advertising or analytics").
- **Not chosen:** Gameplay Content ("saved games, multiplayer matching or gameplay logic, or user-generated content in-game"; pywidget is not a game), Photos or Videos (a dot is not a photo), Emails or Text Messages (no text), Device ID (the ID is account-level, not device-level), Customer Support (a report is a moderation flag inside the app, not a support request). The hidden-people list is on the iPhone only: not collected (s0a item 2).
- **Optional disclosure does not apply**: placing a dot is the canvas's primary function, not an infrequent side case (s0a item 7).
- **The privacy manifest must agree** (s4; T-8764's file, Idris's edit): the app's `PrivacyInfo.xcprivacy` gains two `NSPrivacyCollectedDataTypes` entries, User ID and Other User Content, each linked true, tracking false, purpose App Functionality. The key and value names (`NSPrivacyCollectedDataTypeUserID`, `NSPrivacyCollectedDataTypeOtherUserContent`, `NSPrivacyCollectedDataTypePurposeAppFunctionality`) are **[recall]**: read Apple's privacy-manifest page before typing them. The widget extension writes no canvas record (its Report button opens the app, design s4.2), so its manifest stays empty unless T-8765 changes that. The checks in s8a that expect an empty list need the same change, in the same build.
- **Conditions this rests on** (re-check at the build): no field beyond cell, colour, day, reason and CloudKit's own; no free text anywhere in a canvas record; no discoverability request (a CKUserIdentity lookup would bring names into reach); no analytics on canvas use. Any of these changing changes this section first.

## 5b. The community shelf update (T-8869, Wrenna, Sun 2026-12-13)

**DRAFT. For the update that opens the community shelf, which is not 1.0** (#524 question 13 A, an Investor 8:54 PM ET 12-13: the shelf ships in its own update after 1.0, once Apple answers the letter in writing). Until then the shelf is compiled out of Release builds (design s14), and this section changes nothing in 1.0's label. Source: [`pywidget/docs/design/community-gallery.md`](community-gallery.html) s8.1, which left the label rows "to confirm at step K". Checked against A1 as saved (fetched 2026-10-26 1:16 AM ET; no fresh fetch). Entered by the Investors in App Store Connect on the day the shelf update ships, with the policy's Gallery text (privacy-policy-draft.md, "Community shelf update"; publish-gate item 6).

**The answer is "Yes, we collect" for the same reason as the canvas (5a):** what is shared and reported sits in the public database of `iCloud.app.pywidget`, which the company can read for as long as each record stays (design s8.1: up to 2 years for decisions). If the canvas has shipped, the label already says Yes, and the shelf adds no new row, only new data under the same two rows, plus one new recipient (Anthropic) that the label does not list by name.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 5b. The community shelf update (T-8869, Wrenna, Sun 2026-12-13), scrolls sideways" data-n="3 4" style="--tw:929px" markdown="1">

| Label row (A1's words) | Gallery data | Linked | Tracking | Purpose |
|---|---|---|---|---|
| Identifiers > **User ID**: "Such as screen name, handle, account ID, assigned user ID, customer number, or other user- or account-level ID that can be used to identify a particular user or account" | The iCloud user record ID on every submission and report; the random maker ID the desk assigns; **the maker name**, which is a made-up handle, and A1 names "screen name, handle" under User ID | **Yes** | **No** | App Functionality |
| User Content > **Other User Content**: "Any other user-generated content" | The item (blocks, title, description, category, colours) and the report (which item, one fixed reason) | **Yes** | **No** | App Functionality |

</div>


- **Name, not chosen (a reading for the Investors).** Design s8.1 proposed Name "conservatively, in case a real one slips through". A1's Name row is "Such as first or last name"; the maker name is meant to be made up (#524 Q17), the words check refuses real-looking ones, and A1 puts "handle" under User ID. My draft answer is User ID only. Declaring Name as well would also be true of a slipped-through real name and costs only a line on the product page. **[theirs]**.
- **Not chosen:** Photos or Videos and Audio Data (an item carries none, design s6); Emails or Text Messages (no messages); Customer Support (an appeal or a legal notice is an email to the support address, which stays outside the label, s2 item 8); Usage Data and Diagnostics (no analytics; a Get is recorded nowhere, design s8.2); Device ID (the IDs are account-level). The blocked-makers list and the age range stay on the device: not collected.
- **Optional disclosure does not apply**: sharing and reporting are the Gallery's own functions.
- **Anthropic.** The reviewers' reading sends items and maker names to Anthropic (design s8.1). A1's "collect" covers data "you and/or your third-party partners" can access, so the two rows above already cover it; the label names no recipients. The policy names Anthropic, and the Share sheet asks first (Guideline 5.1.2(i)).
- **The privacy manifest** gets the same two `NSPrivacyCollectedDataTypes` entries as the canvas (5a), if the canvas has not added them already. Key names are **[recall]**, as in 5a.
- **Conditions this rests on** (re-check at the shelf update): no free text beyond title, description and maker name; no picture, link or contact field; no discoverability request; no analytics on Gallery use; the Get path writes nothing to iCloud.

## 6. Sources

- [S1] 9to5Mac, "Apple provides additional guidance for developers on App Store privacy labels", 2021-02-23, fetched 2026-10-25 between 7:27 PM and 7:29 PM ET: https://9to5mac.com/2021/02/23/apple-provides-additional-guidance-for-developers-on-app-store-privacy-labels/ . Quotes Apple: "'Collect' refers to transmitting data off the device and storing it in a readable form ... for longer than the time it takes you and/or your third-party partners to service the request"; "if an authentication token or IP address is sent on a server call and not retained ... you do not need to disclose this in your answers in App Store Connect"; web views declared unless users browse the open internet; IP-derived data declared by use. Five years old: the current page may differ (hold, section 0).
- [S2] Web-search snippet (provider, not Apple's server) of Apple's "App privacy details on the App Store", https://developer.apple.com/support/app-privacy-on-the-app-store/ : optional disclosure needs all criteria, including "not linked with Third-Party Data for advertising or advertising measurement, nor shared with a data broker" and the user "affirmatively chooses to provide the data for collection each time". Not fetched (G2a).
- [S3] Web-search snippet of Apple Developer Forums thread 678760, "App Tracking Transparency in a Webview": "If you are using a webview for app functionality, it should be treated the same way as native functionality in your app, unless you are enabling the user to navigate the open web." https://developer.apple.com/forums/thread/678760 . Not fetched (G2a).
- [S4] Search snippets of law-firm summaries of Apple's 2020 guidance: third-party partners are "analytic tools, advertising networks, third-party SDKs, or other external vendors whose code" is added to the app; tracking defined as linking with third-party data for advertising or ad measurement, or sharing with a data broker; answers must be updated when practices change. Koley Jessen https://www.koleyjessen.com/insights/publications/Apple_Disclosure_Requirements ; Foley https://www.foley.com/insights/publications/2020/12/apple-developers-disclose-privacy-detail-app-store/ . Not fetched.
- [S5] pywidget/docs/decisions/ADR-001-mvp-and-phasing.md, sections 3.1 (C2 device modules, C11 premade library, C12 billing, Privacy) and 3.2.
- [S6] pywidget/docs/research/L8-integrations.md, rule 4 (OAuth only, tokens in the Keychain), Health and WeatherKit rows.
- [S7] pywidget/docs/research/L6-app-review.md, s0 (G2a, owed browser read) and the 4.7.3 and 2.5.19 rows (search-snippet wording, G2a-held).
- [S10] Search snippets of vendor guides on privacy manifests (secondary): techconcepts.org privacyinfo-xcprivacy guide; theswiftk.it.com 2026 checklist; Singular SDK privacy manifest FAQ. Apple's own page (developer.apple.com/documentation/bundleresources/privacy-manifest-files) not fetched.
- build-brief.md: ops/plans/pywidget/build-brief.md (crash reporting line; cloud execution line 264; L12 text).
- [A1], [A2] Apple's own pages, read 2026-10-26 under the standing ruling; URLs, times and what they settle in section 0a.
- Recall items are marked [recall] where used.

## 7. Open facts (person read, #59 follow-up)

1. ~~Current wording of the "collect" definition and its examples (S1 is 2021).~~ Closed 2026-10-26 (A1, s0a item 1).
2. Whether Apple's page now says anything about apps that run user-written code or reach user-chosen servers. Read 2026-10-26: it does not (A1, s0a item 6). Stays my reading; App Review could still ask.
3. Whether a first-party widget calling an outside API with the user's own token (GitHub) needs any disclosure. Read 2026-10-26: A1 is silent (s0a item 6). Stays low-medium. *(2026-12-23, T-12203: goes to the Investors with the weather, section 10b. Answered the same day: it is declared, under the Coarse Location line, #618. Apple's page still doesn't settle it.)*
4. ~~Whether crash reports and App Analytics that Apple shares from users who opted in are outside the label.~~ Closed 2026-10-26: "You are not responsible for disclosing data collected by Apple." (A1, s0a item 4).
5. Required-reason API categories and reason codes for the manifest. Closed 2026-10-27 (T-0155, section 4a): values read from Apple's reasons page; T-0036's codes match.

## 8. Label against the code at HEAD (T-1800, Wrenna, 2026-11-04 9:37 AM ET, HEAD bbeb56e97)

No label row changes here (that is a decision; the findings went to Ines as one board line). Paths are under pywidget/ios/ unless they start with widgets/ or tests/. Greps run 2026-11-04 on App, Shared, Widget, Core/Sources and StoreKit, comment lines dropped.

### 8a. What pywidget/tests/privacy already checks (all three files pass at HEAD)

- **test_privacy_scan.py** (9 tests, synthetic bundles): `scripts/privacy_scan.py` fails a framework without a manifest, a missing or empty reason, an `[unconfirmed]` code in Release, an .app or .appex whose manifest has `NSPrivacyTracking` not false or `NSPrivacyCollectedDataTypes` not an empty array (privacy_scan.py:172-175), and an `nm` that cannot run (a stand-in `xcrun` that exits 72: the problem names the file, the exit and nm's stderr; before T-4637 this read as "no symbols" and passed). This is the only automated guard on label row 1.
- **test_manifest_sources.py** (4 tests): each target's own Swift and C sources call no required-reason API its manifest does not declare (App: C617.1, CA92.1; Widget: C617.1), including the extension lane a Release build compiles out.
- **test_check_legal_links.py** (8 tests): a Release or archive build fails without an https privacy URL in App/LegalLinks.swift (label row 4).
- **tests/privacy_scan_phase_test.py** (outside this folder; T-1839, order check added by T-4637 on 2026-11-23): the Release-only "Privacy manifest scan" phase fails a stripped or `[unconfirmed]` manifest, is off for Debug, and, when a generated PyWidget.xcodeproj is there, comes after `Embed Foundation Extensions` and `Embed Frameworks` in the PyWidget target's `buildPhases` (skipped, and said, when none is generated).
- **Not checked by any test:** what code sends off the device. That rests on `tools/privacy_prepublish_grep.py` (run today: "clean: 0 hits" with NetFetch.swift excepted; `--policy` check: "ok: policy names the run log") and on reading, below.

### 8b. Every kind of data the app or its extensions touch


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 8b. Every kind of data the app or its extensions touch, scrolls sideways" style="--tw:1257px" markdown="1">

| Data | Where (file:line) | Can it leave the device? | Label row that covers it |
|---|---|---|---|
| Location | App/Device/LocationCall.swift:287 (CLLocationManager), :317 requestWhenInUseAuthorization (no Always key: project.yml:206-207 sets When In Use and temporary full accuracy only); last fix cached in the app's Application Support, :419-437 | Only if the person's own script sends it (8b row "Network fetch") | s1 rows 1-2 via condition 6 and s3. Premades sun.py, distance.py, altitude.py import no network module |
| Steps, distance, floors | App/Device/PedometerCall.swift:205-232 (CMPedometer); purpose string project.yml:209 | Only by the person's script | Condition 6, s3; steps.py has no network import |
| Network fetch, app | Shared/NetFetch.swift:214-225 (ephemeral URLSession: no cookie, no cache, nothing logged, s1-12); called only from Shared/Bridge/NetCall.swift:15 for `pywidget.net.get`, registered at App/Device/DeviceRouter.swift:21; Python side App/Runtime/pywidget/net.py:10 and http.py (Python sockets, urllib, requests also usable, http.py:25-31) | **Yes**, to the URL the script names. Cross-host redirects drop Authorization, Cookie and Proxy-Authorization (NetFetch.swift:339-341; http.py:24) | s3 (the user's code), conditions 1, 2 and 7 (no SDK, no server of ours, no web view: WKWebView, SFSafariViewController grep 0) |
| Network fetch, widget extension | Shared/Bridge/LaneDevice.swift:16 routes `net.get` to the same NetCall; since T-4494 the extension lane runs every sent script and every premade the build places in the widget (Runtime/premade/lane-app.json keeps the rest in the app: weather and GitHub fetch, so they stay there), and none of the premades it runs imports a network module *(2026-12-23, T-12125: the extension runs no Python in a build a person can get, ios/Shared/LaneGuard.swift:22. Were it on, weather, github and sites would stay in the app by the same scan, run again today, but day_phases would run there, and it asks the person's own server through pywidget.feed, day_phases.py:174)* | Only for a person's own lane script *(and Day phases, to the server the person typed, were the lane on)* | s3 |
| Weather *(row added 2026-12-23, T-12125)* | widgets/premade/weather.py:204-205 and :528-529; widgets/premade/tiled/weather.py:193-194 (not offered); python/pywidget_builder/ready.py:228-229 (Weather colours) | **Yes**, to MET Norway (api.met.no): the chosen place's latitude and longitude, a line naming PyWidget, the IP address. Only while PyWidget is open in front of the person (T-12039, section 9a) | None yet: condition 5 is not met. Section 9 *(since 2026-12-23: Coarse Location, section 1)* |
| GitHub premade | widgets/premade/github.py:23 and :27 (api.github.com only), :36-38 (token from the Keychain as a Bearer header, optional), :64 and :84 (the two GETs) | **Yes**, to GitHub only: repo names, the optional token, the IP address | Condition 4 |
| http cache | App/Runtime/pywidget/http.py:16-21: `cache_for` keeps the last good answer in the script's shared folder, never the request headers | No | Condition 6's on-device rule (s0a item 2). Not named in the policy (finding F5) |
| Network status | App/Device/NetworkStatusCall.swift:65 (NWPathMonitor reads the link type) | No | s0a item 2 |
| Local notifications | App/Device/NotificationsCall.swift:85 requestAuthorization, :304 local center; PyWidgetApp.swift:19 presenter. No remote-notification registration and no aps-environment entitlement (grep 0; both entitlement files hold only the App Group) | No | s0a item 2 |
| Clipboard | App/Device/ClipboardCall.swift:26-28, :94 (scripts); App/PyWidgetApp.swift:747 (the console's Copy button) | Only by the person's script | s3 |
| Files and bookmarks | App/Device/FilesCall.swift:379 (document picker, asCopy false), :302 and :313 (security-scoped bookmarks, kept in Application Support, :181 and :233); App/Projects/ProjectsView.swift:81 and :233 (fileImporter for .zip and .py), :52, :213, :225 (ShareLink export); App/Projects/ProjectTransfer.swift:182 | Export only by the person's tap on the share sheet | s0a item 2, s3. Manifest caveat s4a item 2 is now live (finding F3) |
| Keychain secrets | App/Device/KeychainCall.swift:108-109 (kSecAttrSynchronizable false), :135 (AfterFirstUnlockThisDeviceOnly), :125-172 SecItem calls | Only where the person's script sends a secret (github.py sends its token to GitHub). Never synced to iCloud Keychain | Condition 4, s3 |
| Crash marker | Shared/Bridge/CrashMarker.swift:3-5 and :40 (a file in Caches, plus faulthandler's file, only while a run is in Python); read back at launch by Shared/RunLog/RunLogRecorder.swift:153 and App/PyWidgetApp.swift:596 | No. No crash SDK; Apple's own crash reports are Apple's (s0a item 4) | Condition 1 and s1 row 2 (no Diagnostics) |
| App Group run log | App/PyWidgetApp.swift:260 (`runLog = .appGroup`), :790 (console rows); App/Bridge/WidgetWriter.swift:66 (widget rows); Shared/RunLog/RunLogRecorder.swift:31 (App Group container), :162 (prune). Shared/RunLog/RunLogExport.swift:21 builds the export text, but nothing in App calls it, and there is no Activity screen | No: no network code reads it, and export is not reachable yet *(2026-12-23, T-12204: **now yes**, to Anthropic, when Claude reads it in a project's chat, App/AIEdit/AIEditFindings.swift:88-112 and section 11a; and by the person's own Export on the Activity page. Console rows still stay)* | Condition 9 (its text "not built at this HEAD" is stale: finding F1) *(not met since Edit with AI reads the log)* |
| UserDefaults | App/PyWidgetApp.swift:449 and App/SceneFile.swift:43 (notices seen); App/RatingFactsLedger.swift:202 (rating facts: session days and last outcome). `requestReview` is named only in comments (App/RatingRequestRule.swift), so no rating sheet is asked for at HEAD. *(2026-11-27, Idris, T-0273: App/RatingPrompt.swift now writes the rating facts and is the one requestReview call; still UserDefaults, still on the device only, so this row's answer holds and CA92.1 covers it)* | No | s0a item 2. Rating facts are on-device usage facts; the policy draft names them since T-0273 ("When to ask for a rating") |
| Purchase entitlement | App/Store/ProStore.swift:13-19 (Transaction.currentEntitlements and Transaction.updates on the device) | No; payment is Apple's | Condition 3 |
| App Shortcuts | App/Intents/RunScriptIntents.swift:205-217 (AppShortcutsProvider: Run Script, Run Script with Input, Refresh Widgets) | Apple may extract anonymized phrases and titles (Apple's AppShortcutsProvider page, policy-draft held row) | s0a item 4 (Apple's own collection): no label change. Policy finding F2 |
| Links out | Shared/TreeView.swift:163 (a widget's Link opens its URL); App/Store/ProPaywallView.swift:451 (legal links); the one hard-coded host in our Swift is www.apple.com | The open web, by the person's tap | Condition 7 |
| Bench log | App/Bench.swift:6, :78-81 (bench.jsonl in the App Group, only under the -bench launch argument) | No | s0a item 2 |
| Game Center (T-7993, T-7998) | App/Device/GameCenterCall.swift (GKTurnBasedMatch, GKLeaderboard; the app only); Shared/GameCenterShared.swift (`gamecenter.json` in the App Group: one signed-in flag, no name or id); widgets/premade/wordduel.py `_post`; the Builder's Post score button (T-9936), python/pywidget_builder/blocks/button.py `score_source` | Moves and scores go to Apple's Game Center under the person's own Game Center player, only by their own tap: Play online and the taps of the online game it starts, or a Post score button, alone or in the Leaderboard Component, which sends the score that widget saved to the one leaderboard its ID names (a function of their own that calls `pywidget.match` sends what it is written to). **Word duel keeps the top 3 friends' Game Center display names and scores of today's board in the widget's shared state (App Group)**; they stay on the device | Apple's Game Center is Apple's service, signed in by the person; the label's answer for data we collect is unchanged. Owed: a line in the privacy policy draft naming Game Center |

</div>


### 8c. Every label row, and the code that makes it true


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 8c. Every label row, and the code that makes it true, scrolls sideways" style="--tw:860px" markdown="1">

| Label row (s1) | The code that makes it true at HEAD | Holds? |
|---|---|---|
| Data collected: **No** | Privacy/App/PrivacyInfo.xcprivacy and Privacy/Widget/PrivacyInfo.xcprivacy: `NSPrivacyCollectedDataTypes` and `NSPrivacyTrackingDomains` empty, enforced by scripts/privacy_scan.py:172-175. The only outbound path is NetFetch (8b), which carries only what a script asks for to the host it names; no SDK, no server of ours, no web view; premade traffic is github.py to GitHub only *(2026-12-23, T-12125: both halves have changed. Four premades ask a web server, the weather among them, and three Swift files make web requests, not one: section 9a)* | Yes on 2026-11-04. **Open since the weather: section 9c** *(decided 2026-12-23: the answer is Yes, section 1; the app's manifest says so since T-12252, 2026-12-24)* |
| Data types: **None** | Conditions 1-9 checked in 8b: 1 (no SDK: grep), 2 (no host of ours in Swift), 3 (ProStore.swift:13-19), 4 (github.py, KeychainCall.swift, NetFetch.swift:339-341), 5 (no WeatherKit, no weather premade *[2026-12-23, T-12125: still no WeatherKit, but there is a weather premade, so 5 is not met]*), 6 (LocationCall.swift:317, :437; PedometerCall.swift; no CLGeocoder or MapKit, prepublish grep 0), 7 (no web view), 8 (support email outside the app), 9 (run log local *[2026-12-23, T-12204: no longer; Edit with AI can send it to Anthropic, so 9 is not met]*) | Yes on 2026-11-04; condition 9 rewritten to match the build (F1, T-2111). **Location is open since the weather: section 9c. User Content, Diagnostics and Usage Data are open since Edit with AI: section 11d** *(decided 2026-12-23: all are declared, five types, section 1)* |
| Tracking: **No** | `NSPrivacyTracking` false in both manifests; no ATTrackingManager, no advertisingIdentifier (grep 0) | Yes |
| Privacy policy URL: **Required** | App/LegalLinks.swift privacyPolicy nil until published; tests/privacy/test_check_legal_links.py fails a Release build without an https URL | Not yet true by design: blocked on the SLOT 2A address and publishing |

</div>


### 8d. Findings (no label row is wrong; four documents and one manifest lag the code)

- **F1. Condition 9 and the policy's run-history rows are behind the build.** The app now writes the run log (94f1203da, T-1669 slice 2). Condition 9's "not built at this HEAD" and the policy source row "[planned: T-1140]" are stale. The other way round: the policy's "It leaves your device only if you export it from the share sheet" and "tap Clear on a widget's Activity screen" describe screens that do not exist yet (RunLogExport.text has no caller). Publish gate 2a still applies to those two sentences. *(Closed 2026-11-04, Wrenna, T-2111: condition 9 rewritten. In the policy draft the export and Clear sentences are taken out of the text and held under gate 2a until T-1140 and T-0048 ship the Activity screens; the source row now says the log is written. New at the same read: the launch prune, RunLogRecorder.atLaunch at Shared/RunLog/RunLogRecorder.swift:153, which calls pruneAll at :162, has no caller in App, Shared or Widget, so a widget that stops running keeps rows past 14 days; age is pruned only when that widget writes again (Shared/RunLog/RunLogStore.swift:223, RunLogRetention.swift:82). T-1140's launch-recovery item wires it; gate 2a now names it.)*
- **F2. An AppShortcutsProvider ships** (RunScriptIntents.swift:205). Publish gate 3 says to add the held sentence once it does, and the policy's "Shortcuts" section names only Refresh. Policy only; the label does not change (Apple's own collection). *(Closed 2026-11-04, Wrenna, T-2111: the held sentence is in the policy's Shortcuts section, and that section now names all three shortcuts.)*
- **F3. The document picker ships, and the manifest caveat in s4a item 2 is now live.** Scripts can open files outside our containers (FilesCall.swift:379, bookmarks :302). Python.framework declares only C617.1, which covers our own containers; if a script stats a picked file, Apple's 3B52.1 ("files or directories the user granted access to") is the matching reason. Manifest question for Idris, not a label row. *(Closed 2026-11-04, Idris, T-2113: 3B52.1 added to Python.framework's manifest; the App's own Swift calls no listed API on a picked file, so its manifest stays C617.1 and CA92.1. Reading in s4b.)*
- **F4. The policy's source table marks as [planned: T-0353, T-0047] what is now built:** Keychain (KeychainCall.swift), location, pedometer, clipboard, files, notifications, and both purpose strings (project.yml:206, :209). Publish gate 2's cut list for T-0353 no longer applies. Its "v1 dropped ... no file picker exists" row is stale too: project import and export are built (ProjectsView.swift:81, :52). Each policy sentence still reads true; the evidence column is out of date.
- **F5. On-device stores the policy does not name:** the cached last location fix (LocationCall.swift:419-437; the purpose string at project.yml:206 says so), http `cache_for` answers (http.py:16-21), rating facts (RatingFactsLedger.swift:202), and the crash marker (CrashMarker.swift:40). None leaves the device, so the label holds. "What stays on your device" would be more complete if it named the location reading and cached web answers. *(Closed 2026-11-04, Wrenna, T-2111: two bullets added, the last location reading (kept out of backups, LocationCall.swift:478-482; deleted when access goes, :93-94) and kept web answers (http.py:16-21, :410-412). Ruled out: rating facts, because nothing writes them at HEAD (RatingFactsStore and RatingFactsLedger are named only in App/RatingFactsLedger.swift and App/RatingRequestRule.swift; requestReview only in comments), so a line is added the day T-0273's wiring ships; the crash marker, because it is a file in Caches that exists only while a run is inside Python (CrashMarker.swift:3-5, removed by end() at :93-95), and what it leaves behind is a console line (App/PyWidgetApp.swift:596) or a killed row in run history that carries no output (RunLogRecorder.swift:176-190), both covered by bullets already there.)*

## 9. The weather and the Location row, read again (T-12125, Wrenna, Wed 2026-12-23, HEAD a8399b9a7a)

**In one line:** the app sends the place a person picks for the weather to MET Norway, which keeps it with their IP address; Apple's page does not say plainly whether that counts, so I propose we declare it, and the Investors decide. *(Ines, the same day: the company recommends it too. Section 10. **Decided later that day: it is declared, #618.**)*

*(2026-12-24, T-12125, Ines, HEAD 2283cfff57: T-12039 is on main, so 9a now says when the weather is asked for. This section and every weather sentence in this file were read again against the code. No answer changes: asking less often doesn't change what MET Norway receives or keeps.)*

### 9a. What the code sends

Paths are under pywidget/.

- **Who asks.** Next 24 hours (widgets/premade/weather.py:55, :204-205; its Builder design by :528-529), offered in the Gallery. Weather colours (python/pywidget_builder/ready.py:177, :228-229), offered in the Builder (ios/App/Builder/BuilderAddConnect.swift:48). The tiled Weather (widgets/premade/tiled/weather.py:39, :193-194) is in the app, and no Gallery tile offers it (ios/App/Gallery/GalleryGet.swift:315).
- **What goes.** The place's latitude and longitude, a line naming PyWidget and the company's site (weather.py:56), and, as with any request, the phone's IP address. The place's name is not sent.
- **When.** Only while PyWidget is open in front of the person, and a built-in widget asks at most once an hour while its place stays the same (feed.py:503); a new place is asked about at once. The app reads its own state as each request leaves (ios/App/Device/DeviceContextApp.swift:20-24; not known counts as no). A background refresh, a Shortcut or a widget's button with the app closed reads the forecast already kept and sends nothing. The rule goes by the address, `api.met.no`: ios/App/Runtime/pywidget/feed.py:509 and :156-165, asked in `on_terms` (:765); ios/Shared/ServiceRecipe.swift:568, asked in ios/Shared/NetFetch.swift:354, :428 and :732; `_hold_plain` in ios/App/Runtime/_pywidget_runtime/systls.py for plain http. This describes the app and its built-in widgets; what a person's own script sends is that person's own code (section 3). GitHub is asked in the background too. *(Added 2026-12-24, T-12125, lines at HEAD 2283cfff57.)*
- **How exact the place is.** Two decimals, about a kilometre. A weather place is a city from the list inside the app: the list holds two decimals (ios/Data/cities.tsv, 7,342 cities, counted) and the app rounds a city to two (ios/App/Pages/PremadeSettings.swift:642). The code writes it out to four, so 51.51 goes as 51.5100, which adds nothing.
- **Never the phone's own location today.** Use Current Location is shown only for a place inside a list (ios/App/Pages/SettingsPage.swift:1068-1076; PlacePicker.swift:108); the weather's place is a single field, which has no such button (SettingsPage.swift:549, :828). A fix would be kept to three decimals (PremadeSettings.swift:642), and three is Apple's line for Precise Location. **If that button ever comes to the weather, the row below becomes Precise Location.**
- **A place nobody picked.** A new copy of Next 24 hours starts with London (ios/App/Pages/PremadeSamples.swift:110).
- **The other premades that ask a web server:** github.py:77 and :97 (condition 4), sites.py:178 and day_phases.py:174 (addresses the person can set). None sends a location. In Swift, three files make web requests: ios/Shared/NetFetch.swift:271, ios/App/Builder/BuilderImageSection.swift:152 (a picture's address) and ios/App/AIEdit/AnthropicEditClient.swift:182 (Edit with AI). **What the last one means for the label is not read here**; the policy draft already asks for that reading before publishing. *(Read the same day, T-12204: section 11.)*

### 9b. What the two sources say

**Apple [A1]**, the copy saved 2026-10-26 1:16 AM ET, which sections 5a and 5b also used. No fresh fetch: the copy is two months old and whole, and the Investors' ruling allows no fetching to watch a page for changes. Whoever enters the answers sees Apple's current words then.

1. Collect: sending data off the device "in a way that allows you and/or your third-party partners to access it for a period longer than what is necessary to service the transmitted request in real time."
2. Third-party partners: "analytics tools, advertising networks, third-party SDKs, or other external vendors whose code you’ve added to your app."
3. Coarse Location: "lower resolution than a latitude and longitude with three or more decimal places". Precise Location: "the same or greater resolution". Both are about "the location of a user or device".
4. Optional disclosure needs every criterion. Among them: collection "only in infrequent cases that are not part of your app’s primary functionality", and the person's "name or account name is prominently displayed in the submission form", who "affirmatively chooses to provide the data for collection each time". And: "data collected on an ongoing basis after an initial request for permission must be disclosed."
5. Linked: "“Personal Information” and “Personal Data”, as defined under relevant privacy laws, are considered linked to the user."

**MET Norway's terms**, as saved for L16 (docs/research/L16-raw/terms/metno_tos.txt, under "Personal data"): "If you call the API directly from an app or browser, the user's IP address will be stored in our logs, along with any possible geocoordinates used in requests." They do not say for how long. The re-read of 2026-11-25 (docs/design/premade-inputs.md section 3.8) lists what had changed, and this is not on that list. Nothing was fetched from MET Norway for this section.

### 9c. What follows


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 9c. What follows, scrolls sideways" style="--tw:960px" markdown="1">

| Question | Answer | How sure |
|---|---|---|
| Is the place kept longer than the request needs? | **Yes.** It goes into logs with the IP address, so the "not retained" example (section 0a item 1) does not cover it | Settled by MET Norway's own words |
| Is it kept by us or by a partner? | **By Apple's literal words, no.** We never see it, and MET Norway has no code in the app: our own code calls it, as with GitHub (section 0a item 6). But we picked the service, and the person cannot pick another, which is why condition 5 called it a partner "in substance" | **Not settled.** The page never speaks of a web service the app's own code calls |
| Is a picked city "the location of a user"? | Often, since people pick where they live; not for London in a new copy, or a friend's city | **Not settled** by the page |
| Does optional disclosure let us leave it out? | **No.** The forecast is asked for again and again, it is what the widget is for, and no form shows the person's name each time | Settled by the page |

</div>


**Finding: the page does not settle whether we must declare it.** Its literal definition of a partner supports today's draft, "None". What it says the label is for, to "help your customers understand what data is collected from your app and how it is used", points the other way.

**Proposed answer, not entered: declare it.** *(Taken as the company's recommendation, and **decided 2026-12-23**: the label declares it, section 10. Not entered yet.)* Location > **Coarse Location**; purpose App Functionality; **linked to the user**, because it is logged beside an IP address, which MET Norway itself files under "Personal data" (item 5 above); not used for tracking, since we use it for no advertising and give it to no data broker. Why:

- Section 0 says this reading may move an answer toward disclosure, never away from it.
- "Data Not Collected" on the product page is hard to square with a widget whose own page says the place and the iPhone's address "are sent and logged there" (SettingsPage.swift:49).
- Declaring more than the literal words ask costs us that badge. Declaring less risks an untrue label.

**If the answer is yes, these change in the same build:** rows 1 and 2 of section 1; the app's privacy manifest, which gains a Coarse Location entry (its exact key is still to be read on Apple's page); ios/scripts/privacy_scan.py:172-175 and its tests, which today fail any manifest whose list is not empty; and every page that says "Data Not Collected". **The same question is then asked of GitHub** (condition 4), since the literal words cover both alike. *(Asked and read: section 10b.)* *(2026-12-23, T-12203: the answer is yes. Section 1 is changed; the manifest, the scan and the other pages are T-12252's. 2026-12-24: done; the key is `NSPrivacyCollectedDataTypeCoarseLocation`, read on Apple's page.)*

**If the answer is no,** record that the Investors read "partner" literally, and keep the policy's sentence on MET Norway's logs, which is true either way.

**A third road:** the terms suggest a proxy of our own, so that MET Norway never sees a person's IP address. That is a server, so it costs money and is the Investors' call, and the place would then reach us. *(It would not settle this row by itself, and it is still open: section 10d.)*

### 9d. Found on the way, not changed here

- **The app's location permission text is not true for a weather place.** ios/project.yml:304 and :848: "The last reading and the places you save stay on this device, and PyWidget never sends them anywhere." A place saved for the weather is sent. Apple's Guideline 5.1.1(ii) asks for purpose strings that "clearly and completely describe your use of the data". App code: a fix for Idris, in Maren's words, before submission. *(Fixed 2026-12-24, T-12264: the location, motion and calendar texts now say that nothing goes to us, that a script decides what it does with the data, and that Edit with AI can send what a project saved or printed to Anthropic. The motion and calendar texts also say that the app reads them in the background. The five entries of the label are the same.)*
- **press-kit-draft.md:31** says "Nothing leaves the device unless a script you run sends it", and gives the label as "Data Not Collected". The first is untrue since the weather; the second waits for the decision above. *(Decided: "Data Not Collected" is wrong now too. T-12252 corrected the line on 2026-12-24.)*
- **"Colours for the weather where you are"** (ios/App/Builder/BuilderAddConnect.swift:176): it is the weather of the city picked, not of where the person is. *(Fixed 2026-12-24, T-12264: "Colours for the weather in a city you pick".)*

## 10. Decided: the label declares it (T-12203, Ines, Wed 2026-12-23)

**Decided on 2026-12-23.** The label says Yes, data is collected, with the five lines in section 1. Each is linked to the user, for App Functionality, not used for tracking.


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 10. Decided: the label declares it (T-12203, Ines, Wed 2026-12-23), scrolls sideways" style="--tw:1280px" markdown="1">

| Question | The Investors' answer, word for word | How we read it | Our reply |
|---|---|---|---|
| **#618, weather places** (card: ops/requests/T-12203-privacy-label-card.md) | "sure" (an Investor, 2026-12-23 6:22 AM ET, (private)) | As A, our recommendation: declare Location > **Coarse Location**. The same line stands for GitHub | (private) It says how we read "sure", and to tell us there if they meant B |
| **#619, Edit with AI** (card: ops/requests/T-12204-edit-with-ai-label-card.md) | "use your best judgement here" (an Investor, 2026-12-23 6:23 AM ET, (private)) | They left it to the company, so our recommendation, A, stands: **Other User Content**, **Photos or Videos**, **Other Diagnostic Data** and **Product Interaction** | (private) |

</div>


**Nothing has gone to Apple.** The Investors enter the label themselves in App Store Connect when they submit the app, and they see Apple's current words then. Both requests are closed; a reply on either reopens it.

**What follows:** T-12252 brings the app's privacy file, its scan, the policy draft and the press kit into line with the five lines. Until then the app's file still declares nothing. *(2026-12-24, T-12252: done in the app's file, its scan and these drafts.)*

**The recommendation, as made earlier the same day, before the answers:** App Privacy would say Yes, data is collected: Location > **Coarse Location**, linked to the user, for App Functionality, not used for tracking. The one row covers the weather and, as a looser fit, the general location GitHub works out from the IP address (section 10b). Sections 10a to 10d are the reasons, as written then.

### 10a. Why, for the weather

I read section 9's quotes against A1 as saved and they hold. I agree with Wrenna's proposal. How I weigh it:

- **For "None":** Apple's words. The page says it twice: partners "whose code you integrate into your app", and "external vendors whose code you’ve added to your app". MET Norway has no code in the app. This is a fair reading, and the strongest one against mine.
- **For declaring, new here:** the page's own rule for web views. "Data collected via web traffic must be declared, unless you are enabling the user to navigate the open web." It is written for web views, which the app doesn't have, so it is a comparison, not a rule for us. But it draws the line at who picked the site, not at whose code it is. We picked MET Norway, and the person can't pick another.
- **For declaring, the main reason:** the label is there to tell people what is collected, and we already know the place is logged with the iPhone's address. The app says so on the weather widget's own page (SettingsPage.swift:49). A store page saying "Data Not Collected" would contradict the app.
- **What a mistake costs.** Declare when we needn't have, and the page carries one row too many. Leave it out when we should have declared it, and the label is untrue. Answers can be changed without an app update (A1: "you do not need to submit an app update in order to change your answers"), but the manifest is part of the app and needs a new build.
- **The badge may go anyway.** The Investors put the public canvas in 1.0 (2026-12-13, #521), and the first Release build that turns it on answers Yes (section 5a). So declaring the weather costs the badge only in a build where the canvas is still off.

This is the company's reading of Apple's page, not legal advice, and App Review could read it either way.

### 10b. GitHub, read the same way

- **What is sent** (widgets/premade/github.py:77 and :97, headers :46-52): the repository's name, in the address; a line naming PyWidget; the person's own GitHub token, if they saved one; and the iPhone's IP address, as with any request. A new copy asks about python/cpython until the person changes it. No location is sent.
- **What GitHub says it keeps.** Its terms put API use under its privacy statement: "All use of the GitHub API is subject to these Terms of Service and the GitHub Privacy Statement" (saved in research/hunt/H235-raw/pages/). No copy of that statement was saved, so I read it once, signed out, on 2026-12-23 at 4:28 AM ET (research/inbound/t12203-github-privacy/, effective April 27, 2026). It collects "data about your interactions with the Services, such as IP address, device information, session details, date and time of requests"; it says "we infer your general geographic location based on your IP address"; and it keeps personal data "as long as your account is active and as needed" for the purposes it lists.
- **What it does not say:** whether it keeps the repository's name or the token from an API request, or how long it keeps anything from a person with no account. The word API is not in it: it covers all of GitHub's services.
- **What it says about advertising** (added in the fact check, Wrenna, 2026-12-23). Its California section says GitHub "shared" "identifiers/contact information, Internet or other electronic network activity information, and inferences drawn from the above" with "advertising networks, data analytics providers, and social networks", for "marketing, advertising, and audience measurement". It doesn't say whether API requests are part of that. A1 asks whether "you and/or your third-party partners use data from your app to track users", so if GitHub counts as a partner, "not used for tracking" is true of us and **not confirmed for GitHub**. "None" has the same gap. MET Norway's terms, as saved, mention no advertising.

**So the same answer follows.** The partner question is the same one: our own code calls a service we picked. And GitHub says it collects the IP address and keeps personal data as long as it needs it, which is longer than one request, though not how long. For an address that is kept, A1 says to declare types "based on how you use IP address, such as precise location, coarse location, device ID, or diagnostics"; GitHub names a general location, so Coarse Location is the closest row. That is a reading: A1's sentence is about an address "you collect and store", the app sends GitHub no location, and GitHub lists other uses of personal data too, such as security. If the Investors choose "None" for the weather, GitHub is "None" for the same reason.

**No second row is proposed for the repository's name or the token,** because nothing read says they are kept. The token belongs to the person's own GitHub account. Edit with AI raises the same question, a person's own key with a service, and T-12204 reads it; what it finds applies here too. *(Found: a person's own key adds no row by itself, section 11e.)*

### 10c. What each answer changes


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 10c. What each answer changes, scrolls sideways" style="--tw:724px" markdown="1">

| | Declare it (recommended) | Leave it out |
|---|---|---|
| Label | Yes; Coarse Location, linked, App Functionality, no tracking | No; "Data Not Collected", until the canvas opens |
| App | The app's manifest gains the entry, and privacy_scan.py:172-175 and its tests expect exactly that entry. One line of its own, after the answer, in the build that is submitted | Nothing |
| Words | The policy draft's "pywidget does not collect your personal data" and "We share no data about you with anyone, because we hold none", and press-kit-draft.md:31 | press-kit-draft.md:31's first sentence, untrue either way (section 9d) |
| Risk | One row more than Apple may ask for | An untrue label, if Apple counts a service the app calls |

</div>


**Not covered by either answer:** Site status and Day phases ask addresses the person can set, which is nearer to A1's "open web". Edit with AI is T-12204's *(section 11)*.

### 10d. Our own server between the app and MET Norway: still open

The card the Investors accepted on #365 (2026-11-25) said the privacy text and this question would come to them separately. I searched the request cards, the rulings and the board on 2026-12-23, and neither has gone to them since. The privacy text goes with the policy, which waits for launch by their own word (#426). The server is not asked in this card, for two reasons:

- **It isn't needed to settle the label, and may not change it.** MET Norway would no longer get the iPhone's address, but it would still log the place, and our server would receive both.
- **There is no price to put in front of them yet.** The terms say mobile apps "should not contact the API directly, but instead use a local proxy", let "Low-volume websites and mobile apps" use "simple cross-origin Javascript requests and direct image links" (which is not quite what our app sends), and say an app "must" set up a proxy once it makes "a lot of traffic", with no number given. A server costs money, so it needs their approve, with a price and the number of users that calls for it.

## 11. Edit with AI, read against Apple's page (T-12204, Wrenna, Wed 2026-12-23, HEAD 9b71ce633b)

**In one line:** Edit with AI sends what a person types, their files, added pictures and run records to Anthropic, which keeps them for up to 30 days and sometimes longer; Apple's page does not say plainly whether that counts, so I propose we declare it, and the Investors decide.

**Decided the same day (Ines, T-12203): it is declared, with the four rows in 11d.** The Investors were asked in #619 and answered "use your best judgement here", so our recommendation stands; section 10 has the links. Nothing is entered yet. What follows is Wrenna's reading as she wrote it, before the answer.

This is my proposal, not yet the company's recommendation, and not in the card the Investors have (#618). It is a reading of public pages, not legal advice. One thing to weigh it with: the company's workers, me included, run on Claude, which Anthropic makes.

*(Corrected the same day, Wrenna, after Idris checked it against the code. The proposal is now four rows, not three: I had written that taps on a widget's Buttons are recorded only in a test build, and that is untrue. 11a also names more of what is sent.)*

### 11a. What the code sends

Paths are under pywidget/ios/App/AIEdit/ unless another is given.

- **Where it goes.** One address, Anthropic's (AnthropicEditClient.swift:182), sent at :268 from one loop (AIEditSession.swift:838-844). Nothing passes through us.
- **When.** Only after the person taps Send, or one of three buttons that send for them (the policy draft lists them). One tap can start up to 30 requests (AnthropicEditClient.swift:192), and each carries the whole chat so far (:226-235).
- **What the person writes or adds.** Their words, up to 4,096 characters a message (AnthropicEditClient.swift:189). Up to three pictures, PDFs or text files a message (AIEditAttachment.swift:53-60, :173-197), picked in a Files sheet (AIEditChatView.swift:279). A picture is made smaller and loses its place, camera and time (AIEditAttachment.swift:77-106); a PDF goes as it is (:118-125). The files' names go too (:179, :186, :190-193).
- **Their projects.** The project's name and file list (AIEditSession.swift:819-827), and the text of any file they attach (:559-578) or Claude asks for (:965-969). The chat over all projects sends every project's and folder's name, their file names, and any file Claude asks for (AIEditAppWide.swift:207-225).
- **Run records.** Any message in a project's chat, or on Edit with AI's page in Settings, is enough. Claude decides whether to read them, and the app asks no question first. The chat over all projects has none of these steps (AIEditSession.swift:835-836). There are three:
  - **A report on one of this project's widgets:** its five newest failed runs, with errors, what the widget printed, and the start of what websites answered (AIEditRunReport.swift:109-127; WidgetErrorReport, :29-31, :43-56).
  - **The 30 newest rows of one of this project's widgets,** successes too (AIEditMeasureTool.swift:23, :69-101).
  - **The 40 newest rows of any widget the person has,** other projects' and premades included (AIEditFindings.swift:36, :64-114).
- **What a row holds** (ios/Shared/RunLog/RunRow.swift:107-135): the widget, the time, what started the run, how long it took, the memory it used, how it ended and, for an error, its type, file and line. It holds no printed output and no error message; some rows add a short reason in the app's own words (ios/Shared/Bridge/WidgetRunLog.swift:25-27).
- **What started the run can be the person.** Every build writes a row for a tap on a widget's Button (`widget_action`, ios/Shared/WidgetButtonRun.swift:181), for a refresh button's tap that iOS runs in the app (`intent`, ios/App/Bridge/WidgetWriter.swift:424), and for widgets run because the app was opened (`app_foreground`, ios/App/PyWidgetApp.swift:198). The row says that a Button was tapped and when, not which one.
- **Clear Activity doesn't reach the chat.** It deletes the widget's log folder (ios/Shared/RunLog/RunLogStore.swift:143-149). What Claude already read stays in the kept chat (AIEditSaved.swift:31) and goes again with each later message in it.
- **Console runs can't be read.** Their rows, and those of scripts run from Shortcuts, are in a file of their own (`log/console.jsonl`, ios/Shared/RunLog/RunLogStore.swift:36) that none of the three steps opens.
- **What the person did in the chat:** changes they undid and answers they gave (AIEditSession.swift:682, :1239-1240), and whether a widget they just added is on their Home Screen (AIEditRegister.swift:140-149).
- **Tap timings.** Claude can ask for a tap on a Button, and the card's Send to Claude sends how long that tap took (AIEditLiveTest.swift:102-113, :180-193). The timings come from a file that only a test build writes (ios/Shared/ButtonRoutes.swift:38, ios/Shared/LaneGuard.swift:19-23), so an App Store build has none to send today.
- **Three editor settings,** in the chat over all projects (AIEditAppSettings.swift:41-57).
- **With every request:** the person's key, in a header (AnthropicEditClient.swift:252), and, as with any request, the iPhone's IP address and what iOS adds by itself: the app and system versions and the person's preferred languages. (No line of ours sets the languages. A plain request from the same Apple networking code on a Mac carried them, 2026-12-23; I haven't seen one from an iPhone.)
- **Not sent:** the phone's own location as such, though a file or a run's output can hold one. The Home Screen plan isn't sent either (nothing in AIEdit/ names it; T-8659 and T-8660 would change that).

If nothing is for sale in a build, Edit with AI isn't in it (AIEditAccess.swift:17-20) and this section doesn't apply. T-10025 is to take that rule out.

### 11b. What the sources say

**Apple [A1]**, as saved 2026-10-26; no fresh fetch. Section 9b has its words on collecting, partners, optional disclosure and "linked". These are added here:

1. On free text: "Mark "Other User Content" to represent generic free form text fields". And: "You’re not responsible for disclosing all possible data that users may manually enter in the app through free-form fields".
2. The same answer goes on: "if you have a feature that enables users to upload a particular media type, such as photos or videos, then you’ll need to disclose the specific type of data."
3. Linked means linked to the person's identity "(via their account, device, or other details) by you and/or your third-party partners".
4. On practices that differ between people: "disclose all data collected from your app, unless it meets all of the criteria outlined in the Optional Disclosure section."

**Anthropic.** Its Commercial Terms (effective Jun 17, 2025, saved 2026-11-01, research/inbound/t0845/) "govern Customer’s use of Anthropic API keys", and its Consumer Terms say those terms cover "any Anthropic API key" (research/inbound/T-8869/law-excerpts.md). So they apply to a private person's key too. The saved terms don't say how long anything is kept, so I read four pages, once each, signed out, on 2026-12-23 at 4:59 and 5:01 AM ET, after tools/terms_guard.py allowed them (research/inbound/t12204-anthropic/):

1. **How long** (Privacy Center, dated July 1, 2026): "For Anthropic API users, we automatically delete inputs and outputs on our backend within 30 days of receipt or generation, except" in four cases, among them a no-retention agreement and keeping them longer to enforce its Usage Policy. If a chat is flagged: "up to 2 years", and safety scores "up to 7 years".
2. **For whom** (Data Processing Addendum, effective Feb 24, 2025, part of the Commercial Terms), B.1: "Customer is the controller and Anthropic is Customer’s processor." Here the customer is the person whose key it is.
3. **What it may not do with it.** B.3.a: it will not "“sell” or “share” Customer Personal Data". Commercial Terms, B: "Anthropic may not train models on Customer Content from Services."
4. **Whose data it is.** Schedule 2, H: "Customer Data associated with a specific customer is easily identifiable."
5. **Its Privacy Policy** (effective Dec 10, 2026) "does not apply to content that we process on behalf of customers of our business offerings". It does list the IP address, "including information about the location of the device derived from your IP address", among what it receives when its services are used. It gives no fixed time for keeping that, and speaks of "sharing your personal data for targeted advertising to promote our products and services", which people can opt out of. It does not say whether that reaches API requests.

The fourth page (models with stricter retention) also says 30 days, and changes nothing here.

### 11c. What follows


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 11c. What follows, scrolls sideways" style="--tw:951px" markdown="1">

| Question | Answer | How sure |
|---|---|---|
| Is it kept longer than the request needs? | **Yes.** Up to 30 days as a rule, longer if flagged. Some accounts have a no-retention agreement, but item 4 of Apple's words asks for all data, not the most private case | Settled by Anthropic's own words |
| Is it kept by us or by a partner? | **By Apple's literal words, no**, as with the weather: we never receive it, and Anthropic has no code in the app | **Not settled** |
| Does optional disclosure let us leave it out? | **No.** It needs every criterion, and two fail: no name or account name is shown beside what is sent, and after one Send files and run reports go without a new choice each time | Settled by the page |
| If declared, is it linked to the person? | **Yes.** The key ties each request to their Anthropic account | Settled, if Anthropic counts as a partner |
| Is it used for tracking? | **No** for the content (item 3 above). **Not confirmed** for the IP address (item 5) | As stated |

</div>


**The partner question is closer here than for the weather.** An Investor could fairly declare the weather and not this.

- **For leaving it out:** Apple's literal words; the person has their own account and agreement with Anthropic; Anthropic handles the content on their behalf, not ours; and nothing goes until they paste a key and tap Send. MET Norway has none of the last three.
- **For declaring:** we picked Anthropic, and the person can't pick another. Our code decides what goes along, including run records the person never chose. It is the app's own feature, not the open web. And the label is there to "help your customers understand what data is collected from your app and how it is used".

### 11d. Decided answer, not entered: declare it

*(Proposed by Wrenna; decided 2026-12-23, #619, section 10. After the same day's decision on T-12261, the run records in the last two rows are those of the project's own widgets only, once it is built. Every row still stands.)*

All rows: linked to the person, App Functionality, not used for tracking by us.


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 11d. Decided answer, not entered: declare it, scrolls sideways" style="--tw:909px" markdown="1">

| Label row | What it covers | How well it fits |
|---|---|---|
| User Content > **Other User Content** | The chat, names, project files, added PDFs and text files, what widgets printed | Good: Apple's own answer on free text |
| User Content > **Photos or Videos** | Pictures the person adds | Good: Apple's own answer on uploads |
| Diagnostics > **Other Diagnostic Data** | Run records: when, how long, memory used, how it ended, errors | Looser. They measure the person's widgets as much as the app. Performance Data ("launch time, hang rate, or energy use") fits less well |
| Usage Data > **Product Interaction** | The same run records, for what they say about the person: that they tapped a Button or a refresh button, or opened the app, and when. Also what they undid or answered in the chat | Good on the words: "Such as app launches, taps, clicks, scrolling information, [...] or other information about how the user interacts with the app". But we send the records to find faults, not to study what people do |

</div>


**Why Product Interaction is on the list.** Every build records these taps, and Claude can read them (11a). Apple's words name taps and app launches outright. One record can be two types: its time and what started it are about the person, and its length, memory and errors are about the run. The case against is that Apple's page doesn't say whether a tap that shows only as the start of a widget's run counts. If the Investors declare Edit with AI, I would declare this row too.

Why declare: section 0 lets this reading move an answer only toward disclosure. The app's own screen already says these things go "straight to Anthropic" (AIEditView.swift:19-23). And declaring too much costs extra rows, while declaring too little makes the label untrue. **How sure:** that the content is kept, certain; that Apple requires the rows, not settled.

**This replaces my note of 2026-11-01** (docs/research/T-0845-byok-ai-scope-note.md, section 3), which proposed one row, not linked, "we hold nothing". Apple's page asks about partners too, so what we hold is not the test.

**Looked at and not proposed:**

- **User ID, for the key.** It is a sign-in key for an account the person already has with Anthropic. Nothing I read says the copy sent with a request is kept.
- **Coarse Location, from the IP address.** Section 10b's reading of GitHub would apply here too, and if #618 is answered A the row is already on the label. If it is answered B, this row stays off with it. *(It was answered A: the row is on the label, and no separate one is added.)*

**Still open:**

- The partner question, which only Apple can settle.
- A place, a calendar event or a health figure inside a file or a run's output. Apple's exemption is for what people "manually enter"; a widget's printed output is not quite that. I count it as Other User Content.
- How long Anthropic keeps the IP address of an API request.

### 11e. What this changes elsewhere

*(2026-12-23, Ines, T-12203: settled since this was written. Edit with AI had its own question, #619, and #618 and #619 were both answered in favour of declaring. T-12252 needs all five lines, with Apple's key names read first.)*

- **The Investors' card, #618,** speaks of one "Coarse Location" line and says Edit with AI will come to them separately if it changes the label. It does, so it needs its own question. T-12252, which prepares the app's privacy file for "exactly that entry", would need these four rows too, with Apple's key names read first.
- **The public canvas** (section 5a) already brings Other User Content, linked, for the same purpose. Once it is on, that row covers both; the other three are new.
- **GitHub's key** (section 10b asked): a person's own key does not by itself add a row, and it does not by itself take one away. It ties the request to their account, so what is declared is "linked". What makes Anthropic's case closer is that it handles the content on the person's behalf. GitHub's statement, as read in 10b, says it keeps personal data as needed for the purposes it lists.
- **If the answer is to leave it out,** record that the Investors read "partner" literally. The policy's section on Edit with AI stays, since App Review Guideline 5.1.2(i) asks for that disclosure whatever the label says.

### 11f. Against the privacy policy draft

The draft's list of what Edit with AI sends matches the code as I read it. I changed nothing in it: no sentence there is plainly untrue today. Four things to settle:

1. **"Anthropic's terms and privacy policy apply to what it receives"** is too loose. For the content, Anthropic says its privacy policy does not apply (11b, item 5); the Commercial Terms and their Data Processing Addendum do. Suggested: "Anthropic's Commercial Terms and Data Processing Addendum apply to what you send; its privacy policy covers your account with it."
2. **It doesn't say how long Anthropic keeps it.** Suggested: "Anthropic says it deletes what it receives this way within 30 days, or keeps it longer in some cases, such as when its safety systems flag it."
3. **"Your scripts, widgets and files stay on your device unless you choose to send one"** (the short version). After Send, Claude chooses which files it reads. The Edit with AI section says so; the short version doesn't.
4. **If the rows are declared** *(they are, since 2026-12-23)*, "pywidget does not collect your personal data" and "We share no data about you with anyone, because we hold none" would contradict the label, as section 10c already says for the weather.

**Found on the way, not changed here:**

- **The Activity page's note** says runs "stay on this" iPhone "unless you ask Edit with AI to look into a run" (Shared/RunLog/ActivityList.swift:310), and that "that run's report" then goes to Anthropic. That is untrue: after any message in a project's chat Claude can read the runs without being asked to, successes too, and every widget's. The policy draft has it right. The sentence gets a task of its own; nothing in the app is changed here.
- **The note under the key field** (AIEditView.swift:19-23) leaves out added pictures and files, and the other run records. docs/release/review-notes-draft.md already lists this as due before a build is submitted.
- *(2026-12-23, T-12261, Idris: both notes above are corrected in the app's code, in Maren's words. Claude's steps now read only the run records of the project's own widgets, so "every widget's" above describes builds made before that change. The policy draft still says "every widget you have"; T-12252 corrects it.)*
- **press-kit-draft.md:31 and store-page-draft.md:225** say nothing leaves the device "unless a script you run sends it". Edit with AI makes that untrue, as the weather does (section 9d). *(2026-12-24, T-12252: both lines are corrected.)*
{% endraw %}

</div>
