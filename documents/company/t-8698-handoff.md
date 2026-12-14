---
layout: "default"
title: "T-8698 handoff: UI tests put back Unlock Pro and the Edit with AI key"
section: "documents"
description: "pywidget/ios/UITests/UITestLaunch.swift gets a new helper, SharedSettings.putBack(in:afterLaunch:), plus"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8698-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-8698-handoff.md</code></span></div><h1>T-8698 handoff: UI tests put back Unlock Pro and the Edit with AI key</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-13 5:30 PM ET. Nothing here is committed as code: the change never had a passing test run. It is all
in `ops/plans/T-8698-handoff.patch`.

## What the patch does

- `pywidget/ios/UITests/UITestLaunch.swift` gets a new helper, `SharedSettings.putBack(in:afterLaunch:)`, plus
  `XCUIApplication` helpers: `reachInSettings`, `turnUnlockProOff`, `aiKeyRemoveRow` and `removeSavedAIKey`, and a
  small `UIWait.until`. `putBack` launches the app and opens Settings. It turns Developer mode's Unlock Pro off with
  T-7761's on-then-off rounds (that commit, 1e9e5d614d, is only on personal/b). It then removes a saved Edit with AI key
  through Settings' Remove row and its confirmation. Last, it launches the app again, waits 11 s (past
  TesterPro.readTimeout), and reads both back. It prints `T-8698 after <test>: Unlock Pro <v>, Edit with AI key
  <saved\|none>`, and fails if either one is still there.
- The four classes add a teardown block that calls `putBack`: BuilderSavedStateUITests, BuilderButtonFunctionUITests,
  EditorThemeMakerUITests and AIEditSettingsUITests. The block is added in `setUpWithError`, so it runs whether the
  test passed or failed. Blocks run last added first, so it runs after EditorThemeMaker's theme put-back, which turns
  Pro on again. AIEditSettings clears its SKTestSession purchases after each launch, so the Remove row can show.
- `documents/app/testing.md` gets a new section, "What a UI test puts back". It lists the two settings and where each
  is stored: App Group `group.app.pywidget` key `tester.pro.unlock`, and Keychain service `pywidget.ai-edit` account
  `anthropic-api-key`. It also lists what other tests or every launch reset.
- No app code changed.

## Runs

- J-20261213-1608-land-chk-a5ab71-4-074975 failed to build (exit 65):
  `EditorThemeMakerUITests.swift:13:69: error: sending 'self' risks causing data races`.
- J-20261213-1643-land-chk-a5ab71-1-54bef3 failed to build (exit 65) with the same error in
  BuilderSavedStateUITests.swift:18. Changing `setUp` to `setUpWithError` did not fix it.
- The fix is in the patch: `nonisolated(unsafe) let test = self` before `addTeardownBlock { @MainActor in ... test
  ... }`. The three classes without StoreKit compile cleanly to SIL on the Mac mini under Swift 6
  (`swiftc -emit-sil -wmo`). AIEditSettingsUITests can't be compiled there, because the host SDK has no
  StoreKitTest module. Its same change has not been compiled anywhere.
- Two more requests (4:23 PM and 5:10 PM) waited 20 minutes each and never got a runner slot (exit 75). A third was
  stopped at 5:27 PM.

## What is left

1. Apply: `git apply ops/plans/T-8698-handoff.patch` from the repository root, then commit it on a task branch.
2. Get one passing runner run of the four classes:
   `tools/xc_run.sh T-8698 --local --out /tmp/t8698.log -- -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' -only-testing:PyWidgetUITests/BuilderSavedStateUITests -only-testing:PyWidgetUITests/BuilderButtonFunctionUITests -only-testing:PyWidgetUITests/EditorThemeMakerUITests -only-testing:PyWidgetUITests/AIEditSettingsUITests test`
3. The after-run read: the job's xcodebuild log should show a `T-8698 after <test>: Unlock Pro 0, Edit with AI key
   none` line for each test. Quote those lines as the evidence.
4. Review by someone other than Idris, then land. T-7761 changes `AIEditSettingsUITests.openSettings`. Whichever of
   the two lands second has a small conflict to resolve in that file. Once T-7761 is on main, its `turnUnlockProOff`
   can call the shared helper.
{% endraw %}

</div>
