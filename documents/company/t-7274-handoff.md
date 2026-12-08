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
5. Idris's review of 694bcd2568 (pywidget/docs/reviews/t4186-694bcd25-idris.md): M1, L1, L2 and the Info are
   written but NOT built or tested, <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> at refs/wip/T-7274-xpc-<span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> (d6be682b80; restore with
   `git cherry-pick d6be682b80` or `git checkout d6be682b80 -- <files>`). What it holds: host session sets an
   incoming-message handler that ends the session on any unasked message (L1); reply length checked before the Data
   copy (L2); the extension answers an unreadable message with an empty body (Info); test-build-only `.fill` and
   `.knock` calls; three new AIPreviewSandboxTests (project near projectMax hashed in the sandbox, reply at replyMax
   and one byte over, unasked message ends the session); ai-edit.md paragraph. Session of 12-08 5:00-5:50 AM never got
   a runner slot (exit 75 every try: the 2-job cap, account a ahead). Next: build-for-testing, the plan's runs, then
   commit and ask Idris to review.
{% endraw %}

</div>
