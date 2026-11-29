---
layout: "default"
title: "T-2691: an archive made outside upload.sh stops on the gate mark (Organizer&#x27;s path)"
section: "documents"
description: "Organizer runs xcodebuild archive on the PyWidget scheme (Release). The condition comes in by a per-arch line in an outside xcconfig, which the pre-build settings check cannot see (a script&#x27;s environment does not\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/app-store-drafts/' | relative_url }}">← App Store Drafts</a><a href="{{ '/documents/pywidget/t2691-archive-check.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Draft</span><span>Day 38 · Sat Nov 28</span><span><code>pywidget/docs/release/t2691-archive-check.md</code></span></div><h1>T-2691: an archive made outside upload.sh stops on the gate mark (Organizer's path)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-11-28 5:53 PM, at f84dfe9a8e (main 03ec95dcf1 plus T-2943's build number 10). The record Pernille's review
(pywidget/docs/reviews/t2691-review.md, L1) asked for: each result with its command and its output, in a file the
commit names. The phase itself landed as b810bba81a (review T-4596, PASS); T-5850 added the location widget's target,
which carries the same phase.

## 1. Gate condition on, no upload.sh: refused (what Organizer would do)

Organizer runs `xcodebuild archive` on the PyWidget scheme (Release). The condition comes in by a per-arch line in an
outside xcconfig, which the pre-build settings check cannot see (a script's environment does not resolve `[arch=]`), so
only the post-build product check, reading the linked bytes, stands between it and an archive.

    $ cat gate-arch.xcconfig      (scratch T-4193-idris)
    SWIFT_ACTIVE_COMPILATION_CONDITIONS[arch=arm64] = $(inherited) PYWIDGET_LANE_GATE
    $ cd pywidget/ios && XC_LOCAL=here ../../tools/xc.sh -project PyWidget.xcodeproj -scheme PyWidget \
        -configuration Release -destination generic/platform=iOS -archivePath <scratch>/gate-organizer.xcarchive \
        -xcconfig <scratch>/gate-arch.xcconfig CODE_SIGNING_ALLOWED=NO archive

Output (xc.sh summary; full log ops/runs/xcodebuild-20261128-174951.log, 7320 lines, gitignored):

    error: .../UninstalledProducts/iphoneos/PyWidgetExtension.appex/PyWidgetExtension was compiled with
      PYWIDGET_LANE_GATE (it holds the gate build's mark) on an archive. Only upload.sh --internal --upload may
      archive it (T-2662, T-2851).
    error: .../UninstalledProducts/iphoneos/PyWidgetLocationExtension.appex/PyWidgetLocationExtension was compiled
      with PYWIDGET_LANE_GATE (it holds the gate build's mark) on an archive. Only upload.sh --internal --upload may
      archive it (T-2662, T-2851).
    ** ARCHIVE FAILED **
    exit 65

The log's failed-commands list (7316-7320) names "<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">Lane</span> gate product check" in PyWidgetExtension and in
PyWidgetLocationExtension; the pre-build "Lane gate check" ran at 1022 and 1629 and passed, as expected. The app target
never linked, because both extensions it embeds had failed, so its own product phase did not run here; its script text
is run on a marked executable by the host test below, and b810bba81a's logs show it on the app (review item 4).

## 2. Plain Release archive: goes through

The unsigned Release archive of 2026-11-27 (T-3081, at 09dc943c4f, ops/runs/xcodebuild-20261127-220821.log on the
Mac mini, exit 0) ran the same phases on all three executables with no mark and succeeded: the record is in
pywidget/ios/bench/t3081-framework-dsyms.txt. It carried PW_INTERNAL_TESTFLIGHT=YES only to pass the legal links check
(the privacy policy link is still unset, so a strict archive stops there first; review table row 121438); that switch
changes nothing for an executable without the mark.

## 3. Host test, today

    $ python3 -m unittest pywidget/tests/widgets/test_lane_gate_flag.py
    Ran 62 tests in 7.770s
    OK

ProductPhaseTests reads the phase from project.yml for all three targets (PyWidget, PyWidgetExtension,
PyWidgetLocationExtension) and runs its script as Xcode does on a planted executable: marked archive exit 1, marked
with PW_INTERNAL_TESTFLIGHT=YES exit 0, unmarked exit 0.

Not run: the internal-only path (upload.sh --internal --upload), which lets the mark through on purpose; it is
T-2943's upload, from a clean clone after the merge.
{% endraw %}

</div>
