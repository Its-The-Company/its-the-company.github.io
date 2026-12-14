---
layout: "default"
title: "Review of T-8779: Shortcuts and app icons in the designer"
section: "documents"
description: "Reviewed: pywidget/docs/research/designer-shortcuts-icons.md and designer-shortcuts-icons/draw.py with its three SVGs, at ded15d4959. python3 -I draw.py --check passes (3 files, 304 runs, 0 problems), and the SVGs match\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t8779-idris.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 53 · Sun Dec 13</span><span><code>pywidget/docs/reviews/t8779-idris.md</code></span></div><h1>Review of T-8779: Shortcuts and app icons in the designer</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewed: [`pywidget/docs/research/designer-shortcuts-icons.md`](designer-shortcuts-icons.html) and `designer-shortcuts-icons/draw.py` with its three
SVGs, at ded15d4959. `python3 -I draw.py --check` passes (3 files, 304 runs, 0 problems), and the SVGs match the
script's output byte for byte. No web page was fetched. Line numbers are the document's own.

**Verdict: PASS with fixes.** The core answers hold: no widget path to another app, Shortcuts reached only by link,
icon pictures only through Add to Home Screen, and alternate icons only from the app. Two statements are false as
written: a guideline quote spliced from two sentences, and a [repo] claim naming the wrong intent type. Several
limits and one App Review guideline are missing.

## Findings

1. **must-fix. Line 224, the 2.3.8 quote is spliced from two sentences.** The doc has: 2.3.8: "make sure ... icons (small, large, Apple
   Watch app, alternate icons, etc.), are similar to avoid creating confusion". In the saved guidelines, "make sure"
   belongs to the age-rating sentence ("so make sure your app and in-app purchase icons, screenshots, and previews
   adhere to a 4+ age rating"). The alternate-icons sentence is a different one: "Remember to ensure your metadata,
   including app name and icons (small, large, Apple Watch app, alternate icons, etc.), are similar to avoid creating
   confusion." (`app-store_review_guidelines-7d7ba114.html`). The ellipsis joins the two, so the quote isn't
   word for word. **Fix:** quote the second sentence whole.

2. **must-fix. Lines 90-91, the [repo] claim names the wrong type and covers only iOS 27.** The doc has: "PyWidget's widget buttons run in the
   background (`WidgetButtonIntent`, `supportedModes = .background`) [repo]". `WidgetButtonIntent`
   (`ios/Widget/WidgetButtonExtensionIntent.swift`) sets no `supportedModes`. It is the iOS 18 to 26 <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> intent and
   runs in the widget extension. The type with `supportedModes: IntentModes { .background }` is
   `WidgetButtonAppIntent` (`ios/Shared/WidgetButtonIntent.swift:45-49`), and it is `@available(iOS 27.0, *)`. On
   iOS 18 to 26, a Button that doesn't fit the lane "keeps the signed link (the app opens and runs it, T-4552)"
   (same file, lines 16-18). So some of our Buttons do open PyWidget today. **Fix:** "On iOS 27 a run Button is
   `WidgetButtonAppIntent` (`supportedModes = .background`). On 18 to 26 it runs in the extension
   (`WidgetButtonIntent`), or it is a signed link that opens PyWidget. None of them opens another app." The conclusion
   stays the same.

3. **should-fix. Line 175, "The Good to know box in frame 02 lists these".** Section 2d has five limits, but the frame
   (`draw.py` `s_icon_saved`, lines 418-419) draws three: through Shortcuts, no badges, App Library. The dark, tinted
   and clear look and the iPad limit aren't in it. B5's test ("the 'Good to know' lines are present") would then
   test a list nobody has fixed. **Fix:** either say the frame shows three and name them, or add the look line to
   the frame (iPad can stay in the doc only).

4. **should-fix. B2 (line 266) doesn't match the layout's name rule.** A layout tile's `name` is "1 to 64 scalars,
   the project name's rule" (`App/Layouts/HomeScreenLayout.swift:67`). The 40 <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> B2 tests belongs to
   `ShortcutRunLink.route` (`LauncherSlotStore.maxName = 40`, `Shared/LauncherSlots.swift:221,271`). That is the
   premade's `pywidget://run?shortcut=` route, not the link Try it would build. `LauncherTarget.shortcutLink(named:)`
   has no length cap. As planned, a 41 to 64 scalar Shortcut tile is a valid layout and Try it refuses it. **Fix:**
   say which rule wins. Either the reader caps `kind: shortcut` names at 40 (with an old-file test), or Try it applies
   40 plus `ShortcutRunLink.isHidden` itself and the field stops at 40 for that kind. Also, "`ShortcutRunLink`
   allows" in B2 should read "`LauncherTarget.shortcutLink` + `check`", since `ShortcutRunLink` parses our own
   scheme.

5. **should-fix. Section 5 (lines 251-256) leaves out guideline 2.5.8.** The saved guidelines have: "2.5.8 Apps that create alternate
   desktop/home screen environments will be rejected." The team already cites it for this designer
   (`home-screen-designer.md:67,380`, `home-screen-layouts.md:30,324`). It applies most to the icon-picture row, the
   closest this plan gets to re-theming the Home Screen. **Fix:** add 2.5.8 to that row, with the reason it
   holds: the person sets each icon in Shortcuts; PyWidget only draws a picture. Also, 4.1 is "Copycats". Its (c)
   ("You cannot use another developer's icon, brand, or product name in your app's icon or name") belongs on the
   alternate-icons row. "Icon changer apps are common" is our own observation, not 4.1 or 4.3 text. 4.3(b) names
   "wallpaper" among saturated kinds, not icon apps. I'd keep the icon-picture risk at Low only with 2.5.8 answered
   in the review notes.

6. **should-fix. Line 254, "2.5.1: no configuration profiles".** 2.5.1 doesn't mention configuration profiles. In the
   saved guidelines, the only "configuration profile" text is under 5.5 Mobile Device Management ("Apps offering
   configuration profiles must also adhere to these requirements"). **Fix:** cite 5.5, or drop the guideline and
   keep it as our own choice.

7. **should-fix. Lines 208-213 and B7/B8: the "clear" variant and a plain asset-catalog set may not fit together.**
   The HIG quote is right ("require their own dark, clear, and tinted variants"). From memory [recalled, fairly
   sure]: an `.appiconset` in Xcode 26/27 takes only Any, Dark and Tinted appearances. A clear variant comes from an
   Icon Composer `.icon` file. That would explain why Apple's sample "requires an Icon Composer file" for each
   alternate. If so, `ios/scripts/app_icon.py` (B7, "more sets"), which writes three PNGs into an `.appiconset`, can't
   meet the HIG line, and B8's "dark, clear and tinted" needs Icon Composer files. I agree with the doc that a plain
   set still works as an alternate technically (it has since Xcode 13). The risk is the HIG and review requirement,
   not the build. **Fix:** in B7/B8, plan for `.icon` files (and check how XcodeGen adds them to the target). Keep
   "a plain set" as the Simulator fallback test, not the plan. Also, B7's script source is
   `pywidget/docs/design/icon/draw_icons.py`, which feeds `app_icon.py` (its own docstring), so name both.

8. **should-fix. Section 3 leaves out alternate-icon facts B7 will hit.** All of these are [recalled], so they belong
   on the "could not check" list or B7's tests:
   - **Foreground only.** `setAlternateIconName` fails, with an error and no change, unless the app is active. This
     covers a background App Intent (the doc's own recall agrees) and very early launch. The Settings row is
     foreground, so the design is fine, but B7 should handle and show the completion error.
   - **The alert can't be suppressed.** Don't use any private trick that hides it (2.5.1).
   - **"Include All App Icon Assets"** (`ASSETCATALOG_COMPILER_INCLUDE_ALL_APPICON_ASSETS`, Xcode 13+). If on, it
     ships every set in the catalog, which would ship an unapproved DRAFT set. B7's test should assert it is off, or
     that the names list is the only source.
   - **iPad.** `supportsAlternateIcons` is true on iPad as on iPhone (I have no reason to doubt it). The SDK gives
     only iOS and tvOS availability, no iPad split.
   - Read `alternateIconName` for the row's check mark (the doc names only `supportsAlternateIcons` and the setter).

9. **should-fix. Section 2d is missing limits a person would hit.** Each is [recalled] and I'm fairly sure of them;
   they should go to the B6 phone check:
   - Long-press on the designed icon shows the shortcut bookmark's menu, not the app's Quick Actions or its widgets.
   - Taking it off the Home Screen deletes it ("Delete Bookmark"). It can't go to the App Library, so it has to be
     made again.
   - Home Screen "Large" icons, or hidden labels (iOS 18+), change icon size and place. Together with the dark,
     tinted and clear looks, this breaks the "screen's waves" join (2e and open question 1), which the doc only ties
     to placement.
   - The Shortcuts app can be deleted. With it gone, these icons and Try it stop working. Try it should handle
     `openURL` returning false, and B2 should test that.
   - Screen Time limits and badges show on the real icon only. "No badges" already covers part of this.

10. **should-fix. Lines 48-51 and 188-191: half of the SF Symbols rule is applied.** The quote is exact and on the
    saved HIG page. But the same sentence also bars "images that are confusingly similar". The doc applies the rule
    only to SF Symbols glyphs, not to our own shapes. A speech bubble or envelope is generic, so the risk is low, but
    the doc should say how the shape set stays clear: drawn from scratch, never traced from or measured against an SF
    Symbol, and reviewed side by side once. Also, the saved page is the HIG's summary of the terms ("Be sure to
    understand the terms and conditions..."). The binding terms are the SF Symbols licence, which wasn't read, so
    "Apple's terms forbid" (line 50) should say "the HIG says Apple's terms forbid". The conclusion (none in exported
    pictures, allowed in in-app tiles, as `LayoutTile.symbol` does today) is sound and fairly cautious.

11. **should-fix. The frame text tells the person to pick an app that may not exist.** `draw.py:410`: "In Shortcuts,
    make a new shortcut with the Open App action, and pick Chat." "Chat" is the person's typed label
    (`home-screen-designer.md` point 3). The Open App list shows real app names (Messages, WhatsApp...), so there is
    no "Chat" to pick. **Fix:** "...and pick the app this tile is for", or name the tile and the app separately.

12. **note. In frame 02, the Shortcut tile's diamond shape is exported as an icon.** `s_icons_on_canvas` draws
    `canvas(..., designed=True, shortcut=True)`, so Morning run becomes a `made_icon` with the `"shortcut"` shape
    (two nested diamonds). The Icon sheet's SHAPE row doesn't offer that shape, and the diamond loosely recalls the
    Shortcuts app's mark. Consider keeping it as an in-app kind marker only and drawing Morning run's designed icon
    from the offered shapes.

13. **note. Lines 92-96: `supportedModes` exists only from iOS 26.** The SDK has `@available(anyAppleOS 26.0, *)`
    on `IntentModes` and `supportedModes` (`AppIntents.swiftinterface:3106,3249`), and our deployment target is
    18.0 (`project.yml:5`). On 18 to 25, only `openAppWhenRun` exists. The statement is true; add "(26+)" so
    nobody plans on it for 18.

14. **note. Lines 99-101: the OpenURLIntent forum snippets lost their caveat.** app-launcher.md s1 says those
    threads "are mostly about iOS 18 Control Center controls, not Home Screen widgets". Keep that. My own memory
    agrees that https universal links open and custom schemes don't, but I'm unsure about widgets specifically.

15. **note. Line 29 "run them silently [repo, L9 s1]" and line 76.** L9-shortcuts.md s1 covers listing, reading,
    editing and creating, not running. I searched the 27.1 SDK's framework headers and swiftinterfaces for
    `runShortcut`/`run-shortcut`/`WFWorkflow` and found nothing, so "[SDK]" holds. Tag the "run" part [SDK], not
    L9.

16. **note. Lines 32-33 and 108: "both apps show on the way" isn't measured for Shortcuts.** #412 measured
    widget, then PyWidget, then **Safari**. For Shortcuts the same two hops are expected (widget-interactions.md
    says the Shortcuts recipe is unverified). Say "expected, as #412 showed with Safari".

17. **note. Line 117: Run Script runs more than `shortcut` outputs.** ADR-012 line 135: "A Shortcut (`ScriptEntity`,
    a key): a `shortcut` output's `run`, or a `widget` output's `view` as today."

18. **note. Line 170, the "I added it" tick, "as Steps' app steps already do".** The tick exists, but its words
    today are "Mark done" and, for a widget, "I placed it" (`LayoutStepWords.swift:13,96`). "I added it" is new
    DRAFT copy for Maren. Say so.

19. **note. Line 171, web clip row: "it opens a link rather than an app".** [recalled, unsure] A Web Clip payload
    can name a target app (`TargetApplicationBundleIdentifier`, iOS 14+), possibly MDM-only. The verdict (not
    offered) holds either way. Soften to "and is a profile the person must install".

20. **note. Line 274 and the sizes.** By the doc's own sizes (S up to half a day, M about a day), B1 to B6 add up to
    at most 4 days, not "four to five". As the engineer: B3 (a new strict key with its problems, a shape set as code,
    the PNG with chunk, alpha and determinism tests, and contrast on a multi-band ground) is more like 1.5 to 2
    days. B4's UI test that drives the system file exporter in the Simulator is brittle, since the exporter runs out
    of process. Unit-test the exported document and name, and UI-test only up to the exporter sheet appearing. B3
    should also test the reader's `maxDepth = 8` with an `icon` object (root, pages, page, cells, cell, app, icon is
    7). Name the file `LayoutIconPicture.swift` rather than `AppIconPicture.swift`, which reads as PyWidget's own
    AppIcon.

21. **note. Line 197, letters "drawn by the system font at runtime".** I believe drawing with the system font
    through SwiftUI at runtime is ordinary use and not the downloadable SF font licence [recalled, unsure]. Since
    the picture becomes an icon, list it with the SF Symbols licence question below.

## The [recalled] facts, judged

- Add to Home Screen with Take Photo / Choose Photo / Choose File: **agree.**
- Opens via a brief Shortcuts banner on recent iOS: **agree** for iOS 15 to 17. **Unsure** for 18+.
- No badge: **agree.** Real icon stays in the App Library and Spotlight: **agree.**
- One picture, no dark or tinted variant: **agree.** iOS applies its own tint or clear treatment to such icons in
  those styles; **unsure** exactly how.
- iPad same route: **agree.**
- Nonexistent shortcut name gives Shortcuts' own error: **agree.**
- Add to Home Screen's icon can't come from an action's output: **agree.**
- Files exporter needs no permission: **agree.**
- `setAlternateIconName` not from a background intent: **agree** (see 8).
- "About a minute an icon": plausible, untimed.

## Apple pages worth one fetch each (not fetched)

- The SF Symbols licence or terms page linked from developer.apple.com/sf-symbols/, for the binding wording (item 10).
- developer.apple.com/documentation/xcode/configuring-your-app-icon: whether an `.appiconset` can carry a clear
  variant, and the alternate-set rules (item 7).
- developer.apple.com/documentation/xcode/creating-your-app-icon-using-icon-composer: clear and tinted variants in
  `.icon` files (item 7).
- developer.apple.com/documentation/xcode/build-settings-reference: `ASSETCATALOG_COMPILER_INCLUDE_ALL_APPICON_ASSETS`
  (item 8).
- developer.apple.com/documentation/uikit/uiapplication/supportsalternateicons: any foreground note (item 8).

## Checked and true

- Every quote from the saved Apple pages, word for word except item 1: Linking to app scenes ("activates the
  containing app and passes the URL"), Adding interactivity ("should do more than open the app ... use Link and
  widgetURL"), OpenURLIntent (three fragments), IntentModes ("requires your app intent code to run in a foreground
  process"), the alternate icons sample ("Don't edit or remove these keys manually from the Info.plist file"; "The
  system automatically displays an alert notifying people of the change"), HIG App icons ("Alternate app icons in iOS
  and iPadOS require their own dark, clear, and tinted variants. As with your default app icon, all alternate and
  variant icons are subject to app review"; "Avoid creating one someone might mistake for another app"), SF Symbols
  HIG, canOpenURL (via app-launcher.md s3), and guidelines 2.3.9, 2.5.11, 4.2.3(i).
- Saved times in the doc match `index.tsv` (SF Symbols and the sample 6:10 PM ET today; OpenURLIntent and linking
  11-05; interactivity 10-29; HIG app icons 11-18; guidelines refreshed 11-12).
- SDK: `supportsAlternateIcons`/`setAlternateIconName` are iOS 10.3 and `NS_EXTENSION_UNAVAILABLE("Extensions may
  not have alternate icons")` (UIApplication.h:277,280). `openAppWhenRun` is deprecated in iOS 26 with "Please
  provide 'supportedModes' instead". `OpenURLIntent` is iOS 18.0.
- The Wikipedia lines (the URL-scheme table, quotes exact; refs 9 to 11 are Apple's Shortcuts User Guide).
- Repo: `LauncherTarget.shortcutLink(named:)`, `LauncherTarget.check` (refuses `app-prefs`/`prefs`),
  `ShortcutRunLink.route`, and `Tests/Core/LauncherSlotsTests.swift` exist. The 40 cap exists (in
  `ShortcutRunLink`/`LauncherSlotStore`; see 4). No `CFBundleURLTypes` in project.yml, which matches tap-path.md.
  `TreeRules.linkURL` takes only `pywidget`.
- Repo: the four App Shortcuts (Run Script, Run Script with Input, Refresh Widgets, Open Page) in
  `PyWidgetShortcuts`. Refresh Widget is `isDiscoverable = false`. The `openAppWhenRun` values in the 1c table are
  right. The guide intents' titles are right.
- Repo: Photos is `.addOnly` (HomeScreenGuideView.swift:101). The `NSPhotoLibraryAddUsageDescription` names guide
  pictures only (project.yml:287). `ASSETCATALOG_COMPILER_APPICON_NAME: AppIcon` is under the PyWidget app target
  (project.yml:320). The AppIcon set is three 1024 px RGB PNGs (light, dark, tinted), with no alpha and no clear,
  from `scripts/app_icon.py`.
- Repo: `LayoutAppKind.shortcut` (T-7489). The layout reader refuses unknown keys, so "read as strictly as the
  rest" is the right bar. Every file and test named in B1 to B8 exists (or is marked new). Board line, <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>
  (log/rulings.md 2026-12-13 6:01 PM) and Evan's quote (#503 c7682079976) are as cited.
- The frames: geometry and text only, no SF Symbol glyphs, no embedded or linked asset, system font only.
  `--check` passes and is byte-exact. Frame 03 draws no icon (DRAFT boxes only).
{% endraw %}

</div>
