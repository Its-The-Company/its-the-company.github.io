---
layout: "default"
title: "Can the label under the icon read &quot;&amp;&quot;, and would App Review accept it? (T-10502)"
section: "documents"
description: "Technically, yes. The Home Screen label is its own field (CFBundleDisplayName), separate from the App Store name. Apple&#x27;s page sets no length or character rule for it, and an app with a one-character store name (X)\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/archive/market-research/' | relative_url }}">← Market research, Day 1 and 2</a><a href="{{ '/documents/research/amper-label-review.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 59 · Sat Dec 19</span><span><code>research/amper-label-review.md</code></span></div><h1>Can the label under the icon read "&amp;", and would App Review accept it? (T-10502)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, Saturday 2026-12-19, read 5:34 PM to 5:39 PM ET. Asked by an Investor on #503 (c7875772883, 5:22 PM ET): "investigate if it's possible to make the labeled name underneath the app icon read "&" as a shorthand for the app name and whether this will be acceptable after the app review." The app name is **Amper** (research/amper-trademark.md).

This builds on research/widget-label-name.md (T-4839, Nov 18), which answered the same question for "^". Those findings still stand, and I don't repeat that work. Below is what is new today and what is specific to "&".

Apple's pages were read under the Investors' standing <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> (#64): signed out, one page at a time, at least 5 s apart, robots.txt first, each saved with its URL and date in research/inbound/apple/ (rows in research/inbound/apple/index.tsv).

Every claim carries one of these marks:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:404px" markdown="1">

| Mark | Means |
|---|---|
| **Apple** | An Apple page says it; the page is saved (Sources, at the end). |
| **tested** | Checked here today, on the Mac, as stated. |
| **store** | Read from Apple's public lookup endpoint today (store name and seller only). |
| **inferred** | My reading or general knowledge. No Apple page says it, and nobody has checked it on an iPhone. |

</div>


## 1. Can iOS show "&" as the label?

- **Apple**: the label is the `CFBundleDisplayName` key: "The user-visible name for the bundle, used by Siri and visible on the iOS Home screen." Its page gives no length or character rule (saved Nov 18).
- **Apple**: the App Store name is a separate field: "The name must be at least two characters and no more than 30 characters" (App Store Connect help, App information). So the **store name can never be "&"**. It would be "Amper" or longer. The label is a different field.
- **store**: a one-character store name ships today: the app **X** (id 333903271) has the store name "X". **inferred**: its Home Screen label is "X" too. That is general knowledge, not seen by the company on a phone. If so, it would show that iOS lays out a one-character label. (X's store name is itself shorter than the two-character minimum above; I can't say why.)
- **tested**: in the project file `pywidget/ios/project.yml`, the "&" **must be written in quotes**, `CFBundleDisplayName: "&"`. Unquoted, `&` starts a YAML "anchor" and the file does not parse: Ruby's YAML reader stops with "did not find expected alphabetic or numeric character while scanning an anchor". In the built Info.plist the value is stored as `<string>&amp;</string>` (Python's plistlib, tested), and iOS reads it back as "&".
- **Engineering rule** (inferred, from how Xcode builds use these names): change only `CFBundleDisplayName` in the app target (project.yml line 284). Never set `PRODUCT_NAME`, `CFBundleName`, the target or the module name to "&". Those become file and folder names in the build, where "&" is a special character in shell scripts.

**Answer: yes, technically.** iOS should show "&" if the app's display name is set to it. Not yet seen on a phone.

## 2. Would App Review accept it?

What the Guidelines say (copy refreshed today; Apple marks it "Last Updated: October 16, 2026"):

- **Apple, 2.3.7**: "Choose a unique app name ... App names must be limited to 30 characters." This is about the App Store name.
- **Apple, 2.3.8**: "Remember to ensure your metadata, including app name and icons (small, large, Apple Watch app, alternate icons, etc.), are similar to avoid creating confusion."
- **Apple, 5.2.1**: "don't include misleading, false, or copycat representations, names, or metadata in your app bundle or developer name."
- **Apple, 4.1(c)**: "You cannot use another developer's icon, brand, or product name in your app's icon or name, without approval from the developer."
- **Apple, 2.5.11(ii)** (Siri and Shortcuts): "Aliases must relate directly to your app or company name and should not be generic terms."
- **Counted**: the Guidelines say "display name" once, in 2.3.2, about an in-app purchase's "Display Name" on the App Store, not the app's Home Screen label. The phrase "home screen" appears once, in 2.5.8 (apps that build alternate home screens), which has nothing to do with labels. **No guideline sets a rule for the Home Screen label.**

My reading (**inferred**):

- **For "&"**: 2.3.8 asks that the name and the icons be "similar". An "&" label under an icon drawn as a stylized "&" fits the icon exactly. And "&" is the root of the name: Amper comes from "ampersand". It copies no one's brand (4.1(c)) and misleads no one about what the app is (5.2.1).
- **Against "&"**: a reviewer could read 2.3.8 as asking that the label match the store name "Amper". "&" is a sign, not a name. If the reviewer sees it that way, the rejection would cite 2.3.8 or 2.3.7.
- **No Apple page says yes or no.** Only App Review can answer, and its answer can change from one reviewer to the next.

Apps whose label differs from their store name (the common, accepted case):

- **store**: "Microsoft Outlook" (id 951937596). **inferred**: its label reads "Outlook".
- **store**: "Threads" (id 6446901002). Today the store name and label are the same, so it is not an example.
- A store name with a tagline, such as "Amper: Widgets" with the label "Amper", is the usual pattern on the App Store (**inferred**, general knowledge). Shortening the label to a **symbol** is rarer, and I found no shipped example I could source.

## 3. What "&" would cost in daily use

The same name shows up outside the Home Screen. None of this blocks the label, but each is a place where "&" reads oddly.

- **Siri** (**Apple**: the display name is "used by Siri"). The app has App Shortcuts, and each phrase must name the app (**Apple**, HIG App Shortcuts: "You have to include your app name"). The code uses `applicationName` in 5 places. With "&" as the name, whether "Hey Siri, … in Amper" still works is **unknown** and needs a phone test. I tried to read Apple's page on alternative app names for Siri (`INAlternativeAppNames`) at 5:35 PM. The address I tried answered 404 (no page there), so this is unread.
- **Speech and VoiceOver** (**Apple**: `CFBundleSpokenName` is "a replacement for the app name in text-to-speech operations"). Setting it to "Amper" should make the app's name be spoken as "Amper", not "ampersand". Whether VoiceOver on the Home Screen uses it is **inferred**; test on a phone.
- **Spotlight** (**inferred**): a person who types "Amper" in Spotlight may not find an app whose label is "&". Test on a phone.
- **System prompts, Settings, notifications, share sheet** (**inferred**, general iOS behaviour): these show the display name. Examples: "“&” Would Like to Send You Notifications", a row called "&" in Settings, notifications from "&".
- **Widget extensions** (project.yml lines 723 and 836, and the Preview at 959) have their own display names. They should read "Amper" (and "Amper Preview"), not "&".

## 4. Steps only the Investors can take (the company cannot sign in)

1. **App Store Connect, App name**: type "Amper" (or "Amper: Widgets"). This is also the only way to learn whether the name is free: one app per name in each language (**Apple**, App Store Connect help, Add a new app). Two to 30 characters. "You can edit it until you submit the app to App Review. Later, you can change the name when you create a new version" (**Apple**, App information).
2. **App Store Connect, Subtitle** (30 characters at most), **keywords and description** on the version page.
3. **App Store Connect, in-app purchase**: the Pro purchase's display name and description, if they say "PyWidget".
4. **TestFlight**: the app is listed under its App Store Connect name, so it follows step 1. Also the beta description, "What to Test" notes, the feedback email and the tester group names, if any say PyWidget.
5. **Developer account (Certificates, Identifiers & Profiles)**: the *description* of the App ID, App Group and iCloud container can be renamed. The identifiers themselves cannot (section 5).
6. **Domain and support email**: the app has no domain of its own today (its legal link is Apple's standard licence page, `LegalLinks.swift`). Buying a domain spends money, so it is the Investors'. The support email waits for the final name (ops/state.md line 24).
7. **Trademark**: the official USPTO search and a lawyer's clearance (research/amper-trademark.md, Conclusion).
8. **Approve the label "&"**, the icon and the visual direction: creative identity, the Investors' gate.

## 5. What must never change

These are internal identifiers. People never see them. Changing them breaks the App Store record, iCloud data, purchases, placed widgets or saved Keychain items. "You can't change this property [the bundle ID] after you upload a build" (**Apple**, App information). Builds have been uploaded since Nov 6 (ops/state.md lines 12 and 28).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 5. What must never change, scrolls sideways" style="--tw:640px" markdown="1">

| What | Value today (pywidget/ios/project.yml unless noted) |
|---|---|
| App bundle ID | `app.pywidget` (line 340) |
| Widget extension | `app.pywidget.widget` (line 743) |
| Location widget extension | `app.pywidget.location` (line 858) |
| Preview sandbox | `app.pywidget.preview-sandbox` (line 967) |
| Frameworks | `app.pywidget.DeferredKit`, `app.pywidget.DeferredKitAPI` (lines 178, 160) |
| App Group (shared data between app and widgets) | `group.app.pywidget` (lines 257, 719, 832) |
| iCloud container (people's synced projects) | `iCloud.app.pywidget` (lines 265, 294) |
| Pro purchase product ID | `app.pywidget.pro` (pywidget/ios/StoreKit). **Inferred**: Apple does not let a product ID be renamed or reused; not read on an Apple page today. |
| Background refresh task | `com.pywidget.refresh` (line 288) |
| Widget kind, the Home Screen widget | `PyTreeWidget` (pywidget/ios/Widget/PyWidget.swift line 225). iOS keeps each placed widget by its kind: renaming a kind removes every widget people have placed. |
| Widget kind, the location widget (second widget extension) | `PyLocationWidget` (pywidget/ios/WidgetLocation/LocationWidget.swift line 104; the extension target `PyWidgetLocationExtension`, project.yml line 251, T-5850). Same reason: renaming it removes every location widget people have placed. **Not pinned** by pywidget/ios/Tests/WidgetKindsTests.swift, whose list (line 15) holds only the other four kinds; LocationWidgetsTests.swift line 92 checks only the app's copy `WidgetWriter.locationKind`, not the literal on line 104. |
| Control kinds (Control Center and Lock Screen) | `PyControlRun`, `PyControlOpen`, `PyControlSwitch` (pywidget/ios/Widget/PyWidgetControls.swift lines 184, 202, 215). Same reason: renaming one removes the placed controls. The four kinds are pinned in pywidget/ios/Tests/WidgetKindsTests.swift line 15. |
| Keychain service, the saved Pro answer | `app.pywidget.pro-grant` (pywidget/ios/App/Store/ProGrantReset.swift line 10) |
| Keychain service, scripts' secrets | `pywidget.secrets` (pywidget/ios/App/Device/KeychainCall.swift line 21). Renaming it would lose every secret people's scripts have stored. |
| Keychain service, the AI edit key | `pywidget.ai-edit` (pywidget/ios/App/AIEdit/AIEditKey.swift line 56). Renaming it would lose the key a person entered. |
| Project file type | `app.pywidget.project`, files ending `.pywidget` (lines 317 to 322). Projects people have saved or shared depend on it. Its description "PyWidget Project" can be renamed; the identifier stays. Whether the `.pywidget` file ending changes is a product decision, and old files would still need to open. |
| App Store Connect SKU | "You can't change the SKU after you add the app to your account" (**Apple**, App information) |

</div>


There is no Keychain access group to keep, but the three Keychain services above stay as they are. Game Center is switched on (line 261). The app fixes no leaderboard IDs of its own: a script posts to a leaderboard by the ID it was given in App Store Connect (pywidget/ios/App/Runtime/pywidget/match.py, T-7998). Any leaderboard already made there keeps its ID; only its display name can follow the new name, and that is in App Store Connect, so it is the Investors' step. One more, an engineering call rather than an Investor one: people's scripts call the Python module `pywidget` (for example `pywidget.device.battery.read()`). Renaming that module would break scripts people have written, so it needs its own decision, separate from the app's name.

## Conclusion

**Technically, yes.** The Home Screen label is its own field (`CFBundleDisplayName`), separate from the App Store name. Apple's page sets no length or character rule for it, and an app with a one-character store name (X) ships today; its Home Screen label was not seen. It must be written `"&"` in quotes in project.yml. The App Store name itself has to be at least two characters, so it stays "Amper" (or "Amper: Widgets").

**App Review: likely, not certain.** No guideline mentions the Home Screen label. The rule nearest to it, 2.3.8, asks that "app name and icons ... are similar to avoid creating confusion". An "&" label under an "&" icon fits that well, but a reviewer could read 2.3.8 as asking the label to match "Amper". Only App Review can say. If it rejects, the fix is one line and a resubmission, with no data lost.

Before deciding, a 15-minute phone test is worth doing: with the label "&" and `CFBundleSpokenName` "Amper", check Siri with an App Shortcut phrase, Spotlight for "Amper", VoiceOver on the icon, and the notification permission prompt. The Siri result is the one that could change the answer.

## Sources

Apple pages, fetched with `tools/fetch_cite.py --apple`, copies in research/inbound/apple/developer.apple.com/:

- App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/, **refreshed today 5:34 PM ET** for T-10502 (the Nov 12 copy was 5 weeks old; it is kept as `(email withheld)`). Read 2.3.7, 2.3.8, 2.5.8, 2.5.11, 4.1, 5.2.1.
- CFBundleSpokenName: https://developer.apple.com/tutorials/data/documentation/bundleresources/information-property-list/cfbundlespokenname.json, today 5:34 PM ET.
- INAlternativeAppNames: https://developer.apple.com/tutorials/data/documentation/bundleresources/information-property-list/inalternativeappnames.json, today 5:35 PM ET: **HTTP 404**, not read.
- CFBundleDisplayName (JSON copy, Nov 18), App Store Connect help "App information" (Nov 18) and "Add a new app" (Nov 18), HIG App Shortcuts (https://developer.apple.com/design/human-interface-guidelines/app-shortcuts.md, Nov 2 under T-0033; quoted above): all reused, not refetched.

Store names (`itunes.apple.com/lookup?id=`, the path the guard permits, today 5:35 PM ET): research/inbound/T-10502/itunes-lookup-label-examples.json.

Tested on the Mac today: Ruby's YAML reader on `k: &` versus `k: "&"`; Python's plistlib on a display name of "&".

Not readable by the company: support.apple.com (the user-side Home Screen and Siri pages; Apple's terms bar automated reads), App Store Connect (sign-in).
{% endraw %}

</div>
