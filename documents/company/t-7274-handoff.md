---
layout: "default"
title: "T-7274 handoff"
section: "documents"
description: "Run Edit with AI previews inside the preview sandbox. Parts 1, 3 and 4 are built and reviewed (board notes); AIEditPreview.offered stays false until part 2."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7274-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-7274-handoff.md</code></span></div><h1>T-7274 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Run Edit with AI previews inside the preview sandbox. Parts 1, 3 and 4 are built and reviewed (board notes);
`AIEditPreview.offered` stays false until part 2.

## Done this session (partial commit)

- Idris's T-7216 note "consider AppExtensionPoint.EnhancedSecurity": the extension point now carries
  `EXRequiresEnhancedSecurity` (PreviewSandbox/PyWidget.appexpt). ExtensionKit then refuses an NSXPCConnection to the
  extension ("NSXPC connection type unavailable", all 8 AIPreviewSandboxTests red, J-20261208-0045-land-chk-a5ab71-2-158181),
  so the transport moved to a libxpc `XPCSession`: `AIPreviewSandboxMessage` / `AIPreviewSandboxAnswer` (Codable, JSON
  body as a string), host `process.makeXPCSession()` (comes inactive: cancellation handler set, then `activate()`),
  extension `ConnectionHandler(onSessionRequest:)`, a run answered later through `message.reply`. The session is
  cancelled exactly once (close or deinit; libxpc crashes on an active session released). AIPreviewSandboxTests 8/8,
  J-20261208-0144-land-chk-a5ab71-3-575546. The Simulator still lets the sandbox read the Documents and App Group
  probe files under Enhanced Security (logged by the probe test).

## Left

1. Part 2 on a real iPhone (needs one; not this session's): the file half of
   `testTheSandboxIsAnotherProcessThatCannotReachTheKeyTheGroupOrTheAppsFiles`, other projects, a LAN address and any
   Local Network prompt, recorded; and now also that the sandbox starts under Enhanced Security on a device, loads the
   app's Python.framework and answers (hardened-process checks could refuse it there; unknown).
2. Then: privacy-policy-draft.md and review-notes-draft.md rewritten (Claude's code runs in a sandbox), the 2.5.2
   reasoning, `AIEditPreview.offered = true`, the question's words widened only to what the device run shows, and
   Idris's slice-4 L4 (screenshot, VoiceOver pass of the question).
3. Unchecked: install on iOS 18 (no iOS 18 runtime on the Mac mini or the runner: only 26.0 and 27.x).
4. Separate lines from the 12-07 review: T-7723 (hard-stopped preview reports internal_error) and T-7724 (prove the
   guard refuses other monitoring callbacks).
5. Idris's review of 694bcd2568: M1, L1, L2 and the Info are landed in 1e4c0f0d0f (from refs/wip/T-7274-xpc-<span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span>,
   plus one fix: an unasked message that arrives before Session.init finishes now closes the process after init).
   AIPreviewSandboxTests 11/11, J-20261208-1143-land-chk-a5ab71-2-539018 (near-cap project 8,388,605 bytes of files,
   11,360,486 on the session, answered in 0.15 s; a reply at replyMax 2,031,616 bytes in 0.02 s). Next: Idris reviews
   1e4c0f0d0f. The plan's Editor UI filters were not run: the runner narrowed to the touched class, and the change
   does not touch the Editor. The whole target runs at merge.

## 2026-12-11 17:2x (Pernille, T-4186 step 1): no code, state brought up to date

- Item 5 is closed: Idris reviewed 1e4c0f0d0f (2dd6e6d423, OK to land, 2 Low, 3 Info); both Lows landed in 0b4fd6293a
  (AIPreviewSandboxTests 11/0, J-20261210-1836-land-chk-a5ab71-1-06c4c1; red-without-fix not run). The three Infos are
  notes that ask for no change.
- Item 4 is closed: T-7723 landed in 06a94a1c99 + 53f0b8e85e, T-7724 in ffd22c7a3e.
- Items 1-3 are unchanged and still blocked. No iPhone the company may use is connected; the only paired physical
  device is the Investors' own iPhone 15, which stays untouched unless they offer it. The simulator runtimes are
  still only iOS 26.0 and 27.0. Part 2 needs a company test iPhone (or the Investors' say-so) and a person at it for
  the Local Network prompt; the drafts, `offered = true` and slice-4 L4 follow that run.

## 2026-12-14 (Idris, T-4186 session, 8:03-9:45 AM ET): no commit

Step 1 needs a company test iPhone and a person at it (part 2, the Local Network prompt); none is connected, so no
Pernille agent was started. Nothing changed since the 12-11 entry above.
{% endraw %}

</div>
