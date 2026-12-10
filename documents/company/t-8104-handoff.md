---
layout: "default"
title: "T-8104 handoff: keep the picked Home Screen screenshot on the device"
section: "documents"
description: "Partial: a tested slice, committed. The done-line&#x27;s &quot;seen&quot; (on the iPhone 17e Simulator: a screenshot picked, still there after a relaunch, replaced and removed, light and dark) has not been seen. The UI test for it\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8104-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/T-8104-handoff.md</code></span></div><h1>T-8104 handoff: keep the picked Home Screen screenshot on the device</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Partial: a tested slice, committed. The done-line's "seen" (on the iPhone 17e Simulator: a screenshot picked, still
there after a relaunch, replaced and removed, light and dark) has **not** been seen. The UI test for it,
`InvisibleScreenshotUITests`, has **never passed**.

## Done

- `pywidget/ios/App/Invisible/InvisibleScreenshotStore.swift`: one file, `invisible/home-screen.png` in the App Group
  container. A pick is kept only when its pixels, upright (EXIF orientation 5 to 8 turned), equal the screen's
  `UIScreen.nativeBounds`. Otherwise it is refused with a reason: sideways, another size (both sizes named), or
  unreadable. What is kept is a new PNG with no EXIF, GPS or TIFF fields. The write is atomic, so a refused or failed
  Replace keeps the old file. Remove; a kept file from another screen is reported as not fitting.
- `pywidget/ios/App/Invisible/InvisibleScreenshotView.swift`: Choose, Replace, Remove (confirmed), a small copy and its
  size, the refusal line. The words are drafts for Maren. `InvisibleGate`: Debug builds launched with `PW_INVISIBLE`
  only.
- `pywidget/ios/Tests/InvisibleStoreTests.swift`: 12 tests (round trip and relaunch, metadata stripped, EXIF turn,
  each refusal, Replace, refused Replace keeps the old bytes, Remove twice, another screen's file).
- Docs: `documents/app/invisible-background.md` ("Keeping the screenshot (T-8104)") with
  `invisible_background_svg.py` and `invisible-background-screenshot.svg` (`--check` passes).
- Apple pages saved for the privacy section (2026-12-10, `tools/fetch_cite.py --apple`): PhotosPicker and
  PHPickerViewController, under `research/inbound/apple/developer.apple.com/`.

## Outside the card's Targets, and why

- `DeferredKit/API/DeferredKitAPI.swift`, `DeferredKit/Kit/DeferredKitStore.swift`: the app may not link PhotosUI
  (T-7877; the build's "Deferred links check" fails it), so every Photos picker lives in DeferredKit. The existing
  `photosPickers` always draws a pictures row and a video row; this adds `photoPicker(_:)`, one picture, original
  encoding (`.current`), selection cleared after each pick.
- `App/Settings/SettingsView.swift`: the only way to reach the screen until the Builder's "Invisible" choice
  (T-8106) exists. One row under Widgets, shown only where `InvisibleGate.isOn`, so no Release build shows it.

## Tests

- Whole `PyWidgetTests` target green on the MacBook runner: J-20261210-1249-land-chk-a5ab71-2-2208fc (started 12:49:36 PM),
  4683 executed, 4 skipped, 0 failures. Every app and unit-test file in this commit was last changed before that
  start (10:36 AM to 10:39 AM).
- `UITests/InvisibleScreenshotUITests.swift` last changed 1:16:33 PM. It compiled in the green build-for-testing that
  began 1:16:58 PM (ops/runs/xcodebuild-20261210-131658.log, exit 0). It has never passed.
- `pywidget/tests/privacy/test_manifest_sources.py`: 11 tests OK. There is no Info.plist or privacy manifest change.

## Left

1. Seen, on the iPhone 17e Simulator, in light and in dark: pick, relaunch and still there, a refused pick, Replace,
   Remove. The test does both appearances in one run (`XCUIApplication.pywidget(style:)`; the scan test bans
   `XCUIDevice.appearance`).
2. The one run that reached the picker (1:09 PM, ops/runs/xcodebuild-20261210-130944.log) failed: the picker's pictures
   are not in the app's accessibility tree. The picker draws out of process; the tree under the sheet holds only the
   app's own screen. The test now taps cells by place: three columns, under the "Private Access to Photos" note, whose
   foot is at 287 pt. The 1:09 PM picker shot showed the order, newest first: light, dark, then Evan's picture. That
   place-tap version has not run.
3. When it passes, put its shots in ops/evidence/T-6961, and write the seen facts on the docs page.

## The Simulator and the rerun

Simulator "T-8104 iPhone 17e", 1E990D19-3896-4E74-A215-B584ED53D81F (iOS 27.0). Its library is seeded with
`xcrun simctl addmedia`, in this order: a dark Home Screen shot (1170 x 2532), a light one (1170 x 2532), then
research/inbound/325's 1179 x 2556 picture. Delete the Simulator once the seen run is in.

```
TEST_RUNNER_SHOT_DIR=/tmp/<new dir> TEST_RUNNER_INVISIBLE_SEEDED=1 XC_SECOND_TRY=0 tools/xc_run.sh T-8104 --here \
  --out <scratch>/ui.log -- -scheme PyWidget -destination id=1E990D19-3896-4E74-A215-B584ED53D81F \
  -derivedDataPath "/Volumes/SANDISK SSD/company-scratch/T-8104-idris/dd" \
  -only-testing:PyWidgetUITests/InvisibleScreenshotUITests test-without-building
```

Build first (`build-for-testing`, same destination and DerivedData) if the tree changed. Point SHOT_DIR at /tmp:
`simctl io` could not write to the SSD scratch folder (permission error). It must run here (`--here`), not on the
runner, because the seeded library and the shot folder are on the Mac mini.

## Why it stopped: exit 75

From 11:45 AM to 2:00 PM, every `--here` run but one ended in exit 75 before xcodebuild started. The reasons were "the Mac
mini's CPU is 0% idle, under 40%" (load 22 to 110), or "a Simulator was booted on the Mac mini N min ago ... one boot
here at most every 45 min" (T-7600). My own hand boot at 10:59 AM, made to seed the library, started one of those gaps.
Boot nothing by hand before the rerun.
{% endraw %}

</div>
