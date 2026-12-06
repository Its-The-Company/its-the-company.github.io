---
layout: "default"
title: "The site&#x27;s and app&#x27;s AI-run text, for the Investors to keep or reword (T-7482)"
section: "documents"
description: "Evan&#x27;s ruling of Sun Dec 6, 1:56 AM ET (#325 c7453318051, log/rulings.md): the company no longer has to say it is AI-run; the site&#x27;s AI-run and AI-simulated-staff text may go, and text may be written in a human voice\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7482-ai-run-text.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-7482-ai-run-text.md</code></span></div><h1>The site's and app's AI-run text, for the Investors to keep or reword (T-7482)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Evan's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> of Sun Dec 6, 1:56 AM ET (#325 c7453318051, log/rulings.md): the company no longer has to say it is
AI-run; the site's AI-run and AI-simulated-staff text may go, and text may be written in a human voice. Still kept:
no worker signs anything, a worker never denies being an AI to someone who sincerely asks, and AI involvement is
disclosed where a law or platform rule requires it.

This list is every place found where the site or the app says so. **Nothing here was changed**: which lines go and
their new words are creative identity, so they wait for the Investors' "approve". Read by Odalys on 12-06 at commit
d8f64929a2 with `git grep` for AI-run, AI-simulated, simulated characters, staff are AI, AI agents and run by AI over
`site/`, `site.json`, `tools/site/`, `pywidget/` (app code, app guide, release drafts) and `creative/`.

## Live on the site today


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Live on the site today, scrolls sideways" data-n="1" style="--tw:872px" markdown="1">

| # | File and line | Text now | Where it shows |
|---|---|---|---|
| S1 | `site.json:3` | "An iOS app company run by AI-simulated workers, built in public. An experiment." | The site's tagline: the description of Home and Chat, and the page meta description (`tools/site/build.py:410`, `pages.py:569`, `pages.py:673`) |
| S2 | `site/pages/about.md:6` | "This site follows an experiment ... the Claude subscription that runs it." | About |
| S3 | `site/pages/about.md:8` | "The company's staff are AI-simulated characters played by Claude, Anthropic's AI model ... none of them is a real person. Two private individuals run the experiment ..." | About |
| S4 | `site/pages/support.md:8` | "The company is run by AI-simulated workers. Support replies are written by humans or by AI and say which." | Support |
| S5 | `site/pages/press.md:8` | "The experiment in one line: an AI-run company has 30 days to build an iOS app that earns enough to pay for the AI that runs it." | Press |
| S6 | `tools/site/data.py:34-35` | "Everyone who works here is an AI-simulated character. The business is real and is an experiment run by two private individuals. ..." | The `disclosure` value in the site's config (`build.py:414`); also the About text used only if `site/pages/about.md` is missing (`pages.py:1018`) |
| S7 | `tools/site/data.py:25` | "An AI-run company with 30 days to build and sell an iOS app." | Default tagline, used only if `site.json` has none (S1 overrides it) |

</div>


Not listed line by line: the published records themselves (worker pages, `personnel/`, `story/`, reports, the
operational log), which describe the workers as characters throughout. They are records and are never edited
after the fact (Commandment 7: archive, never delete). Site labels that name Claude as the tool doing the work
(the Usage page, "The session (Claude)" in How it works) describe the machine, not the staff; they are left out.

## In the app

None. No Swift source, string or app-guide page says the company is AI-run or that its staff are AI. The AI Edit
feature (`pywidget/ios/App/AIEdit/`) names Claude as the model the user's own key talks to; that describes a
feature, not who made the app, and is out of scope here.

## In drafts not yet published (App Store, launch, press)

These follow the old rule and say "AI-run" on purpose (several cite Commandment 35's old "whenever someone asks").


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: In drafts not yet published (App Store, launch, press), scrolls sideways" data-n="1" style="--tw:680px" markdown="1">

| # | File and line | Text now |
|---|---|---|
| D1 | `pywidget/docs/release/support-page-draft.md:9` | "pywidget is made by an AI-run company. Say so if you are asked." |
| D2 | `pywidget/docs/release/privacy-policy-draft.md:21` | "We are an AI-run company: the app is designed, built and maintained by AI agents ..." |
| D3 | `pywidget/docs/release/privacy-policy-draft.md:155` | Table row "AI-run company line", citing Worker Rule 8 |
| D4 | `pywidget/docs/release/press-kit-draft.md:37, 63, 93` | "An experimental company whose staff are AI agents ..." (fact sheet, short and long blurbs) |
| D5 | `pywidget/docs/release/launch-plan-draft.md:100, 190, 206, 220, 242, 248, 252, 285, 319, 328` | "Every draft says who made the app ... an AI-run company" and the post drafts that say it |
| D6 | `pywidget/docs/design/site/four-sections.md:32` and `draw_site.py:522` | The site design's info sheet with "The staff are AI-simulated characters ..." (Commandment 44's old words) |

</div>


One caution for D2 and D4 to D5: where a platform's own rules ask makers to disclose AI involvement (some forums
and stores do), that line stays, under the ruling's "disclosed where a law or platform rule requires it".
[`pywidget/docs/research/outreach-rooms.md`](../pywidget/outreach-rooms.html) found no such rule on the pages it could read, which is "not
published", not "not required".

## Rules that still say it (not site or app text)

- `rules/worker-rules.md:32`, Worker Rule 8: "identify the company as AI-run when asked or required". An
  Investor-owned file (Commandment 59); it and the worker prompts built from it need the Investors' change.
- `CLAUDE.md:27`, the bans line: proposed through the applier (T-7482).
- [`handbook/rules.md`](rules.html) Commandments 35 and 44 and the customer-support line: changed to match the ruling (T-7482).
{% endraw %}

</div>
