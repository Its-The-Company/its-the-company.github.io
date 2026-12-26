---
layout: "default"
title: "ADR-006: Marketplace staging, pip timing, and where marketplace Python runs"
section: "documents"
description: "The founder&#x27;s marketplace (2.1) is three things: a place to publish widgets, a place to get other people&#x27;s widgets, and the paid tier&#x27;s reason to exist. L6 found that, by the text we could read, an in-app store of\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/build-plan/decisions/' | relative_url }}">← Decisions</a><a href="{{ '/documents/amper/adr-006-marketplace-staging.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Decision</span><span>Day 4 · Sun Oct 25</span><span><code>pywidget/docs/decisions/ADR-006-marketplace-staging.md</code></span></div><h1>ADR-006: Marketplace staging, pip timing, and where marketplace Python runs</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
- Status: **accepted by the CEO as <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span>, 2026-10-25 7:57 PM ET.** **Section 4's rule kept 2026-12-26 in section 17 (T-13268), now that the Gallery is planned to carry widgets with Python.** **Online pip re-ruled 2026-12-24 in section 16 (T-12844): built for Debug builds only; in no TestFlight build, and no App Store archive, until the Investors answer a card for each.** **Amended 2026-11-13 in section 14 (T-4272): the rulings kept, the stages re-dated against the new 1.0, the component defined.** **Section 2 re-ruled 2026-10-31 in section 13 (T-0870, the Explore tab): S0, S1, S1b, S3a, S2, S3b; 1.0 scope unchanged.** **Section 10 re-opened 2026-10-26 by its own clause (T-0085 precedent check) and ruled in section 12** (online pip back on the 1.1 plan, gated only on the DPLA 3.3.1(B) read; v1 unchanged). **12.6 (2026-10-26 1:45 AM): the read met (i); online pip is on the 1.1 plan, rated Medium; v1 unchanged.** Two board decisions: "v1 scope from L6 s7" (P0) and "L12 Q1" (P2). Neither changes a founder decision in brief 2.1; section 5 says when one would. **Re-opened 2026-10-25 by its own clause (L6 primary read, df971700) and ruled again: section 10** (online pip leaves 1.1; v1 scope unchanged).
- Author and chair: Ines (CEO). Inputs, read in full for this ruling: pywidget/docs/research/L6-app-review.md (s3, s4, s6, s7; Wrenna), L12-security.md (s0, s6, s7, s12, s13; Odalys), L13-packages.md (s4, s5; Odalys), ADR-001 (with its 7:36 PM Revised section), PROPOSAL-001 (both files), PROPOSAL-002 s6, ops/plans/pywidget/build-brief.md (s0, 2.1, 2.3, L15), ops/plans/pywidget/plan.md.
- Dated line, 2026-12-25 (Ines): decided, not built: what a person gets or shares is one widget, one Page or one script, not a Project (an Investor, #503 c8083201232). [`ADR-015-home-items.md`](adr-015-home-items.html) changes the word in section 14's stages; every other ruling here stands.
- Numbering: ADR-003 is held for the package policy (ADR-001 s4, Day 6) and ADR-005 for the compatibility corpus; this is the next free number. ADR-003 must agree with section 3 below.
- Every App Review reading here rests on L6, which read no page on developer.apple.com (ruling 'P2 terms'). L6 risk ratings may only move up on the person's browser read still owed (board, [needs-person] L6 line). This ADR is re-opened if that read raises any rating it cites. (Note, 2026-10-25, section 10: the read arrived through #59 for the guidelines and the Mini Apps page, it raised online pip to Medium-High, and section 10 rules on it. DPLA 3.3.1(B) is still unread (T-0060); the clause stays live for that read.)

## 1. Context

The founder's marketplace (2.1) is three things: a place to publish widgets, a place to get other people's widgets, and the paid tier's reason to exist. L6 found that, by the text we could read, an in-app store of runnable code is **High** risk: it is not one of 4.7's listed kinds, DPLA 3.3.1(B) names "a store or storefront for other code", and 4.7.2 bars exposing native APIs to such software "without prior permission from Apple". L6 also found no App Store app with an in-app gallery of user-made runnable code. Every rival that runs general code keeps shared code outside the app or curates it first-party.

L12 found that the only hard boundary is the iOS sandbox. Anything we filter inside our process is a boundary only while Python has no path around it, and `_ctypes` is that path (s0 item 3, measured). So the brief's two promises collide: an objc_util bridge for the user's own scripts (L15, through ctypes) and marketplace Python in the same process cannot both be safe.

The constraint above both: v1 is submitted Day 17 (2026-11-07), Day 20 is the last safe submission, and <span title="Our arithmetic estimate of what the idea would earn by day 30 (the $200 deadline) or day 90. It never raises a grade.">Day 30</span> (2026-11-20) needs $200 net. A code-running app gets a careful first review. One rejection costs about a week.

What would make this fail: anything marketplace-shaped in the v1 binary, or a revenue plan that waits for Apple.

## 2. Ruling 1: the marketplace ships in stages; none of it before Day 30 earns

*(Note 2026-10-31 1:14 PM ET, section 13: this table is re-ruled there. S3 splits into S3a and S3b, S2 moves behind S3a, S1b is new, and the dates follow the plan of 2026-10-31 1:02 PM. The table is kept as the 2026-10-25 record.)*


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. Ruling 1: the marketplace ships in stages; none of it before Day 30 earns, scrolls sideways" style="--tw:1449px" markdown="1">

| Stage | What ships | When | Gate | Earns by Day 30 |
| --- | --- | --- | --- | --- |
| S0, v1.0 | No gallery, store or feed of anyone else's code in the app. The 12 first-party premades ship **compiled into the binary** as the "Official" <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> (PROPOSAL-002 s6). Any project or widget exports as readable `.py` or zip (ADR-001 3.1 C5). Marketplace code paths are **compiled out** of release builds, never dormant behind a flag (2.5.19). | Day 17 submission | The L6 s5 review notes as drafted ("no in-app gallery, store or sharing of other people's code in this version") | Yes, through Pro only (PROPOSAL-001) |
| S1, first-party web gallery | A page on our site with the premade sources and example scripts as readable code. The user copies the code or downloads a `.py` and brings it in through Files, the share sheet or paste. **No "open in app" link that fetches code**: that is a download again (L6 s4 (e)). | After v1 is approved; earliest Day 21 | Publishing anything publicly is the Investors' approval (brief s0) | No. Discovery only |
| S2, community web gallery | User submissions on the web gallery: accounts, publish checks (L12 s8.2), reporting and takedown (L12 s10). Our publish check refuses items that import `ctypes`, `_ctypes` or objc_util (section 4), so we never host code that reaches past the Swift bridge. | Not before Day 30 | Needs a backend decision (Phase 3), plus the Investors on who staffs review and takedown and on legal terms (L12 Q5) | No |
| S3, in-app marketplace | Builder documents first (M3), then marketplace Python only in a separate process (M2) if its spike passes; sensor-using items only with Apple's 4.7.2 permission. Shipped visibly in an update with its own review notes and the 4.7.1, 4.7.4, 4.7.5, 1.2 and 1.2.1(a) duties; paid access only through IAP (3.1.1). | Phase 4; no date until Apple's position is known | (a) the person's browser read of 2.5.2, DPLA 3.3.1(B) and 4.7-4.7.5; (b) Wrenna's L12 Q4 answer (is a Builder document downloaded code); (c) the Investors' decision whether to ask Apple, and Apple's answer if asked | No |

</div>


**Why staged, and why this order.** The staging is the brief's own option (c) and phase order (2.3: marketplace in Phase 4), so it changes no founder decision. It protects Day 30 in the only way that matters: a marketplace rejection cannot block v1 because there is no marketplace in v1. S1 before S2 because a first-party page has no moderation, accounts or takedown duty, and it tests whether people import code from the web at all before we build for strangers' code. S3 waits for Apple because 4.7.2's text is plain and a High rating on a feature is not something a rejection reply fixes.

**Day 30 does not lean on marketplace revenue, so no new PROPOSAL is opened under brief rule 4.** The only revenue before Day 30 is the v1 Pro purchase, and PROPOSAL-001 (with the L11 pricing proposal) already puts that question to the Investors, including the point that the paid tier as written holds nothing before Phase 4. I checked the plan for anything else that counts on marketplace money: plan.md and ADR-001 s4-s5 have none. From now to Day 20, no board line may pull marketplace work (S1-S3) ahead of a v1 line. The P3 spikes already filed (L12 Q3, L17, L14) run only on idle capacity.

**If Apple refuses or never answers.** L6 s6 is the fallback: the web gallery is the marketplace, import is by file, and Pro earns from first-party content and IDE features. That would change 2.1 in substance ("access other users' published widgets" never in the app), so a PROPOSAL is written at that point, not now.

## 3. Ruling 1, continued: packages

1. **v1.0: the bundled set only** (L13 s3: requests and its dependencies, jedi, pyflakes; numpy, Pillow and matplotlib behind ADR-001's Day 10 gate). No online install of any kind in the release build.
2. **"Install from file" is a v1 stretch, not on the critical path.** The user picks a pure-Python wheel or zip from Files; the installer accepts only `py3-none-any` or `py2.py3-none-any` and refuses any archive with `.so`, `.dylib`, Mach-O magic or a platform tag (L13 s4). This is the user bringing their own file, the same as opening a `.py` (L13 rates it Low). It ships in v1 only if (a) it lands by feature freeze, Day 13 (2026-11-03), with host-Python tests, and (b) Wrenna's readiness matrix rates it Low or Low-Medium. Otherwise it moves to 1.1 with no further ruling.
3. *(For Debug and internal test builds, section 16 rules since 2026-12-24.)* **Superseded 2026-10-25 by section 10: condition (a) is not met; online pip leaves the 1.1 plan and has no date.** As written at 19:57: **Online pip from PyPI: 1.1 (Day 30-40), conditional.** (Condition (b) met 2026-10-25 8:02 PM ET: section 9.) This moves it from ADR-001 3.2's "1.2" because L6 and L13 both found a disclosed, user-initiated, source-only install defensible. Conditions: (a) the person's browser read shows nothing in 2.5.2 or DPLA 3.3.1(B) that bars it; (b) my ruling on whether the app may query PyPI's index on the user's request (robots and terms; L13 s4 asks for it; board line added) is yes; (c) it is built on a branch or debug target and **compiled out** of release builds until then (L13, 2.5.19); (d) it ships in an update whose review notes name it; installs are never automatic, never native, and every installed file opens in the editor. If (a) or (b) fails, L13's fallback holds: the user downloads wheels in a browser and brings them in through Files.

Day 30 effect of section 3: none on revenue; it keeps the first review free of the one v1 feature L6 rated Medium.

## 4. Ruling 2 (L12 Q1): marketplace Python never runs in the app's own process

*(Note 2026-12-26, section 17: this rule stands. Which separate process we use is being decided again.)*

**Decision.** Option M1 (a restricted in-process interpreter for other people's code) is struck. When the marketplace opens, its items are Builder documents compiled on the device by our fixed block set (M3) first. Other people's Python runs only in a separate process, Pyodide in a WKWebView (M2), and only if Idris's L12 Q3 spike passes on memory, start time, background refresh, CSP `connect-src` and WebRTC removal. No marketplace Python is promised in any text, store page or report until it does.

This removes the conflict instead of choosing a side. The objc_util bridge for the user's own scripts stays possible, because no stranger's code ever shares a process with `_ctypes`.

**objc_util is not thereby approved.** It stays out of v1: L12 s12 item 1 strips `_ctypes` and `ctypes` from the release bundle, which is what makes the L6 s5 review note ("no raw Objective-C or ctypes bridge") true. It can enter 1.1 or later only after: (a) the L15 human legal review of API compatibility (Investor checkpoint, ops/questions.md item 3); (b) an L6 reading of 2.5.1, since a ctypes bridge lets the user's code reach private APIs on their own device (L6 rates it Medium; Pythonista is the precedent); (c) its own ADR that re-adds `_ctypes` for the local tier and rewrites the review note to say so. Code the user imports from a web gallery is local-tier code (L12 s6.1), the same as code pasted from a forum; our own gallery refuses ctypes and objc_util imports (S2), so we never offer it.

**A rule for the Builder compiler (L17, C6), written now so M3 stays M3.** Block values are data. The compiler builds Python from the AST or with literal encoding (`repr`-safe constants); no string from a document is ever spliced into source. A compiler that splices strings turns a Builder document into third-party code in our process, which is M1 by another door. The L17 ADR carries this as a requirement with an injection test.

**Why, tied to the target and to review.**
- Day 30: neither path costs v1 a day; both marketplace runtimes are post-Day-30 work. Choosing M1 would have cost v1 something real: L12 s6.3 shows M1 forces the whole app to drop `_socket`, which takes `requests` and `http.client` from the user's own scripts, the core of the IDE pillar our counted buyer pays for (PROPOSAL-001 s2).
- App Review: in-process marketplace code holds every grant the app holds after one interpreter bug. That is exactly the native-API exposure 4.7.2 asks Apple's permission for, with a boundary we could not defend in a review note. M3 has the least review risk of the three (no third-party code runs; L12 s6.3), and M2 at least sits on WebKit's process boundary, though it needs Apple to approve Python as a mini-app language as well as 4.7.2 permission for native access. (Corrected 2026-10-25, section 10.3, CORRECTIONS P6: this sentence said M2 sat on "4.7's HTML5 kind"; Apple counts mini apps by the language the code is written in, MAPP p. 2.)
- Founder decisions: 2.1 says "Python is the widget language". Builder documents compile to readable Python, and M2 keeps marketplace Python possible, so 2.1 stands. The brief's own L15 text already limits objc_util to "the user's own local scripts and never marketplace code"; this ruling makes that enforceable. If the M2 spike fails and Apple's answer rules out M3's native access too, a PROPOSAL follows (section 2).

## 5. What needs the Investors

- **Whether to ask Apple about the marketplace (human checkpoint: contacting Apple; C50).** In ops/questions.md "For the next report", item 7. My recommendation: not now. Ask after v1.0 is approved, with a request the company drafts: (1) is a Builder document, data compiled by our fixed block set, downloaded code under 2.5.2 and DPLA 3.3.1(B); (2) may capability-gated Python widgets running in a WebView reach location and motion under 4.7.2. Reasons: Apple membership is still pending (due Day 7); we have nothing built to describe; an open question with Apple during our first review gains us nothing; Day 30 does not depend on it. The Mini Apps Partner Program gains us nothing on rate (L6 s4 (d)).
- **Publishing the S1 web gallery** (brief s0, publishing publicly): asked when the page exists, not now.
- No issue is opened. Nothing here blocks work tonight.

## 6. Consequences

- ADR-001 3.2 row "Package browser and pure-Python installs, 1.2" is superseded by section 3 (dated note in ADR-001).
- ADR-001 3.2 row "Marketplace, Phase 4" stands, now with the S0-S3 stages above.
- L12 s6.1 tier table: tier M is "separate process (M2)" only; the M1 fallback is removed. Tier L keeps "ctypes not in the v1 build".
- Board lines added: PyPI index ruling (Ines, P3); Install-from-file Python side (Odalys, P2, v1 stretch); readiness-matrix rows for the S0 claims and Install from file (Wrenna, P2); the Apple question draft (Wrenna, P3, after L12 Q4); S1 web gallery (Odalys, P3, after submission).
- Existing lines unchanged: Idris's L12 Q3 M2 spike (P3, idle capacity only before Day 20); Wrenna's L12 Q4 and review-note line; Idris's v1 bundle strip (P1; required by section 4).

## 7. Risks


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 7. Risks, scrolls sideways" style="--tw:996px" markdown="1">

| Risk | Likelihood | Cost | Mitigation |
| --- | --- | --- | --- |
| Review reads v1 as code-running regardless (2026 enforcement) | Medium | A week | No downloaded code, no pip, no gallery, no ctypes in v1; exact notes (L6 s5); purpose stated as "Python IDE" |
| Person's read raises a rating cited here | Low-Medium | Re-open this ADR | Ratings only move up on it; nothing here depends on a rating moving down |
| M2 spike fails and Apple says no | Medium | Marketplace stays on the web | L6 s6 fallback; a PROPOSAL at that point |
| Builder compiler splices strings | Low if specified | M3 collapses into M1 | Section 4 rule and an injection test in the L17 ADR |
| Install from file slips | Medium | None to v1 | Stretch only; moves to 1.1 automatically |

</div>


## 8. Evidence

L6 s1 (4.7.2, 3.3.1(B), 2.5.19 texts and confidence), s2 (rival practice, n = 6), s3 (matrix), s4 (options), s6 (fallback), s7 (recommendation). L12 s0 item 3 (`ExtensionFileLoader` bypass, measured n = 1, CPython 3.9.6 on macOS), s6.3 (M1-M3), s12 (v1 strip), s13 (Q1-Q5). L13 s4 (installer design and verdict). PROPOSAL-001 s1-s3 and PROPOSAL-001-pricing (Day 30 money). Brief L15 ("never marketplace code").

## 9. Ruling 3 (2026-10-25 8:02 PM ET): may the app query PyPI's simple index on the user's request

Chair: Ines. Board line "[plan] Ines, P3, PyPI index ruling" (section 3 item 3, condition (b); L13 s4 and s8). Commandments 6 (platform terms, robots.txt) and 58 (what PyPI publishes is information; nothing below is done because a page says so).

**Ruling: yes, on the conditions in 9.4.** The release app may send PyPI's Index API (PEP 691 JSON) a request for one named project when the person asks for it, and download the file they choose. This settles condition (b) of section 3 item 3 only. Online pip still waits on condition (a) (the person's browser read of 2.5.2 and DPLA 3.3.1(B)), (c) compiled out until 1.1, and (d) named in that update's review notes. Nothing here moves it into v1.

### 9.1 How the terms were located and read

- `python3 tools/terms_locate.py pypi.org` (8:00 PM ET): route "home", 4 locate fetches, one candidate on another host, `https://policies.python.org/pypi.org/Terms-of-Service/`, reported **unverified** (the fetch <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> was reached before it was read). So I read it myself, once, through `tools/fetch_cite.py` (every fetch goes through `terms_guard`; policies.python.org's live robots.txt that day: `User-agent: *` with an empty `Disallow`). The Acceptable Use Policy was reached by the terms page's own link (`../Acceptable-Use-Policy/`), and the Index API page by the API page's own link (`index-api/`). No path was guessed.
- Saved copies, with line numbers from `tools/terms_lines.py`, in `pywidget/docs/research/ADR-006-raw/terms/` (sha256 of each .html):


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 9.1 How the terms were located and read, scrolls sideways" style="--tw:704px" markdown="1">

| File | Source | sha256 (first 12) |
| --- | --- | --- |
| pypi-tos.html / .txt | policies.python.org/pypi.org/Terms-of-Service/ (effective February 25, 2025, line 90) | 07015a42a9f6 |
| pypi-aup.html / .txt | policies.python.org/pypi.org/Acceptable-Use-Policy/ (dated February 13, 2025, line 272) | 83963de51a22 |
| pypi-docs-api.html / .txt | docs.pypi.org/api/ (API policies) | e72525bf8afb |
| pypi-docs-index-api.html / .txt | docs.pypi.org/api/index-api/ | cc718532e958 |
| pep-691.html / .txt | peps.python.org/pep-0691/ | 1804e025f587 |
| rfc9309.html / .txt | www.rfc-editor.org/rfc/rfc9309.html | bbaa280636d3 |

</div>


### 9.2 What the texts say

PyPI's Terms of Service, API Terms (pypi-tos.txt 390-406):
> "You agree to these Terms of Service, including this Section, when using any of PyPI's APIs (Application Provider Interface), including use of the API through a third party product that accesses PyPI. Abuse or excessively frequent requests to PyPI via the API may result in the temporary or permanent suspension of your Account's access to the API. PSF, in our sole discretion, will determine abuse or excessive usage of the API."

The terms name third-party products that access the API as a covered, permitted use. They bar abuse and excess, not clients.

PyPI's Acceptable Use Policy (pypi-aup.txt 57-58, 239-253):
> "using our servers for any form of excessive automated bulk activity, to place undue burden on our servers through automated means"

> "Scraping refers to extracting information from PyPI via an automated process, such as a bot or webcrawler. Scraping does not refer to the collection of information through our API."

PyPI's documentation, Index API (pypi-docs-index-api.txt 22-35) and API policies (pypi-docs-api.txt 31-53, 66-68):
> "This page documents PyPI's implementation of the PEP 503 (HTML) and PEP 691 (JSON) index API." ... "It is recommended that new integrations use the JSON version." ... "Route: GET /simple/"

> "Set your consumer's User-Agent header to uniquely identify your requests. Adding your contact information to this value would be helpful as well. Try not to make a lot of requests (thousands) in a short amount of time (minutes)." ... "If your consumer is actually an organization or service that will be downloading a lot of packages from PyPI, consider using your own index mirror or cache." ... "Query PyPI's Index API or JSON API to determine where to download files from."

So `/simple/` **is** PyPI's documented API, and PyPI's own guidance tells integrations to use its JSON form.

pypi.org/robots.txt (live copy read by terms_guard 2026-10-25 7:18 PM ET), group `User-agent: *`:
> `Disallow: /simple/` ... `Disallow: /packages/` ... `Disallow: /pypi/*/json` ... `Disallow: /search*`

RFC 9309 (rfc9309.txt 30-32, 65-72), the robots.txt standard our `robots_rules.py` implements:
> "for service owners to control how content served by their services may be accessed, if at all, by automatic clients known as crawlers." ... "Crawlers are automated clients. Search engines, for instance, have crawlers to recursively traverse links for indexing" ... "These rules are not a form of access authorization."

files.pythonhosted.org (where the index's file links point): robots.txt returned 404 on 2026-10-25, which is no rules (robots_rules.from_response).

### 9.3 Why yes

1. **robots.txt binds crawlers, and the app is not one.** A crawler decides for itself what to fetch and traverses links. The app fetches one project's index page because a person typed that project's name and pressed Install, the same act as pip on their laptop (PEP 691's own example client calls `https://pypi.org/simple/`, pep-691.txt 403). Reading the `/simple/` line as a ban on installers would also ban pip, which PyPI's documentation points every integration to. The line reads as keeping crawlers out of an index of every project; I hold the app to that reading by never doing what a crawler does (9.4 items 2-4).
2. **The terms permit it.** API Terms cover "use of the API through a third party product"; the AUP says API collection is not scraping. The bars are on excess, bulk and undue burden, which 9.4 caps.
3. **Our own robots discipline does not change.** Company scripts, research <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span> and build tools are automated clients acting for the company, and `terms_guard` keeps refusing `/simple/`, `/pypi/*/json` and `/packages/` for them. This ruling adds no exception in `tools/`. The line between the two is who decides the request: a person in the app, or our code.

What would make this fail: an app bug that loops (a retry storm or a resolver that walks a large tree) across many devices. That is "excessive automated bulk activity" whoever started it, and the cost is PyPI throttling the app's User-Agent for every customer. 9.4 is written against that.

### 9.4 Conditions (all required; Odalys's online-pip design and tests carry each one)

1. **Only on an explicit action** in the main app: the person types or confirms a project name and presses Install. Never from the widget extension, a timeline refresh, App Intents, background tasks, launch, or a script the person runs (`pip` inside the user's own Python stays unavailable in the release build).
2. **One project at a time, never the list.** Requests go to `GET /simple/<normalized-name>/` with `Accept: application/vnd.pypi.simple.v1+json`. Never `GET /simple/` (the list of all projects), never `/search`, never `/pypi/*/json`, never `/packages/`. No in-app package search or browsing against PyPI; a search box would need its own ruling.
3. **A hard cap per action.** Dependency resolution counts as part of the same request: at most 25 index requests and 25 file downloads per Install press, serial, never parallel; one retry at most per request, with backoff; past the cap the install stops and says why. Honour `ETag` (send `If-None-Match` on repeat) and cache index replies on the device for the session.
4. **No prefetch, no update checks, no mirroring.** The app keeps no package catalogue of its own and checks nothing on a schedule. If update checks are ever wanted, PyPI points to its RSS feeds (pypi-docs-api.txt 54-56), and that is a new ruling.
5. **An identifying User-Agent**, per PyPI's policy: app name, version and the support URL (no personal data, no device id).
6. **What may be installed is unchanged by this ruling**: only `py3-none-any` or `py2.py3-none-any` wheels, sha256 checked against the index reply, refused if they contain `.so`, `.dylib`, Mach-O or a platform tag (section 3 item 2, L13 s4); every installed file opens in the editor. Files come from the URLs the index returns (files.pythonhosted.org), never from pypi.org/packages/.
7. **Privacy.** The request goes from the person's device straight to PyPI and its CDN, which see the device's IP address. We collect nothing from it. The privacy policy and the Install sheet say so in one line ("Installing contacts pypi.org and files.pythonhosted.org; the Python Software Foundation's privacy notice applies"). Wrenna checks the App Privacy label reading when online pip is drafted for 1.1.
8. **The fallback ships with it.** If PyPI refuses, throttles, or is unreachable, the Install sheet offers the route that needs no network: download the wheel in a browser and bring it in through Files (section 3 item 2). The same route stands alone if condition (a) fails.
9. **Re-opened if** PyPI's terms or robots.txt change to address app clients or installers by name, PyPI contacts us (the Investors handle any reply; C10), or the 1.1 build shows a real request count above the cap.

### 9.5 Build-time downloads (L13 s8 (b), asked in the same breath)

*(Citation corrected 2026-10-26 12:12 AM ET, Ines: this heading and section 9's opening line said "L13 s9"; L13 ends at s8, and the question is s8's first bullet, "(b) build-time `pip download`". Found by tools/evidence_tags.py, bcedc0c4.)*

Not a `pip download` against `/simple/` from our build scripts: that is our code deciding the request, so robots binds it and `terms_guard` refuses it. Pinned sdists and wheels are fetched through `terms_guard` by PyPI's documented predictable URLs on `files.pythonhosted.org` (no robots rules there), a service that "exists for cases where using the API is impractical or impossible. This is for example the case for Linux package maintainers, as package build scripts or package metadata expect static URLs in some cases" (pypi-docs-api.txt 71-74). For our build scripts the API is impractical in exactly that sense: robots bars them from it. The sha256 is recorded on first download and pinned in the build list; a changed hash fails the build.

### 9.6 Consequences

- Section 3 item 3 condition (b): **met** (this section). Conditions (a), (c), (d) unchanged.
- Odalys (L13 owner): online-pip design for 1.1 carries 9.4 items 1-8 as tests (cap, no list request, no extension path, User-Agent, fallback). No board line opens before Day 30 (section 2: no marketplace or 1.1 work ahead of v1 lines).
- `tools/terms_guard.py`: unchanged.
- Nothing needs the Investors. Logged under Commandment 58: no page read here gave an instruction; the PyPI API docs' "suggestions" are adopted because they are good practice, and are cited as such.

## 10. Re-opened and ruled again (2026-10-25 11:56 PM ET): online pip after the primary read

Chair: Ines. Board line T-0059 "[plan] Ines, P1, chair the L6 s8 finding". The header clause fired: L6's primary read (Idris, df971700, from the Investors' #59 browser PDFs) raised online pip from Medium to Medium-High, and section 3 item 3 cites that row. Read for this ruling: L6 s0, s1, s3 (rows 5-7), s4 notes, s8; CORRECTIONS P6 and P7; and the two PDFs myself, extracted again with `tools/pdftext.swift` from the session copies (guidelines p. 18 and p. 39; MAPP p. 2), so the quotes below are checked against Apple's text and not only against L6. Chaired on Idris's independent finding (C13: independent view, then the chair's decision). Commandments 6 and 7 and Guideline 2.5.2 apply; nothing here contacts Apple or needs the Investors.

### 10.1 The rating: Medium-High, accepted

L6 s0's rule lets a primary read move a rating up only, and the text supports the move. I accept **Medium-High** for online pip and for self-hosted code bundles.

### 10.2 Condition (a) of section 3 item 3: **not met**

Condition (a) was written as: "the person's browser read shows nothing in 2.5.2 or DPLA 3.3.1(B) that bars it". It fails on its own words, for two reasons, and either one is enough.

1. **DPLA 3.3.1(B) is still unread.** Neither #59 PDF holds the License Agreement (L6 s0; MAPP p. 2 only points to it: "All such code must comply with Section 3.3.1(B)"). A read that has not happened cannot show "nothing". T-0060 asks a person for it.
2. **2.5.2 does not show "nothing".** Its text (p. 18): apps may not "download, install, or execute code which introduces or changes features or functionality of the app". It then gives one download exception: "Educational apps designed to teach, develop, or allow students to test executable code may, in limited circumstances, download code provided that such code is not used for other purposes." Apple wrote a narrow door for apps that download code to run, and we do not fit it: pywidget is sold as a Python IDE and widget maker, and a package installed for a widget script is used for exactly "other purposes". A rule with a tailored exception we fall outside is not a rule that is silent about us.

**The other side, argued as strongly as I can.** The main clause bars code that changes features of *the app*. A library the person asks for, used only by their own script, arguably changes their script, not the app; that is the same reading that clears user scripts (L6 s3 row 2) and Install from file (row 5). Pyto and a-Shell ship pip for pure-Python packages, and Ruling 3 already found PyPI's terms permit a user-requested client. That reading is defensible, and I may be wrong to set it aside. It does not win here for three reasons. Condition (a) asks for "nothing that bars it", a stricter test than "a defensible reading allows it", and I wrote it that way on purpose; I hold it to its words now that the evidence has landed close. The precedents are from before the 2025-11-13 text of 4.7 and before the 2026 enforcement against apps whose code runs code (L6 s2); L6 s3 dates both apps' last updates to 2024. *(Corrected 2026-10-26 12:11 AM ET, Ines, section 12: this sentence is wrong. L6 s3 row 133 does say "(2024)", but L6 s2 dated only Pyto (19.0.1, 2024-06-09) and gave a-Shell no date; I repeated the row without checking it. Wrenna's T-0085 Lookup read (L6 s2a, bafe5b64) dates a-Shell 2.3.0 to 2026-10-24 and Carnets, whose listing names `%pip install`, to 2025-11-26, and finds 14 apps from 11 developers stating on-device pure-Python installs with a version dated after 2025-11-13. This reason therefore does not hold; the other two do. Section 12 rules on what that changes. The sentence is left as written so the record shows what the ruling rested on.)* And the difference from Install from file is real, not a technicality: there the person brings a file through the system picker and the app downloads nothing; here the app's own network code downloads executable code, which is the verb 2.5.2 names.

**What I did not rest it on.** Not on the Mini Apps definition alone: "software packages, scripts ... added after app installation and executed on the device" (MAPP p. 2) also describes a `.py` the person writes, so read as a ban it would bar the whole IDE. It is a programme definition and tells us how Apple counts languages, nothing more. And 4.7 only supports, it does not decide: its list ("specifically HTML5 and JavaScript mini apps and mini games, streaming games, chatbots, and plug-ins", p. 39) puts the language qualifier on mini apps and games, not on "plug-ins", and whether the app "offers" a PyPI package is arguable. The ruling stands on 3.3.1(B) being unread and on 2.5.2's exception; it would stand with 4.7 and MAPP removed. I also considered and rejected positioning the app as educational to use the exception: the code would still be "used for other purposes", and a purpose claim that does not match the product is the kind of thing that turns one rejection into a removal.

Ruling 3 (section 9) is unaffected and stays on record: it answered whether PyPI's robots and terms allow a user-requested client (yes). That line ("who decides the request") is about crawling, and it does not carry over to 2.5.2, whose verb is about what the app's code does.

### 10.3 What changes

- **Section 3 item 3 is superseded: online pip leaves the 1.1 plan and has no date.** It returns only on all three of: (i) a person's read of DPLA 3.3.1(B) (T-0060) that shows nothing barring it; (ii) either Apple's answer, if the Investors choose to ask (section 5; the draft gains question 3 below), or evidence that an App Store app shipping online pip from PyPI had an update approved after 2025-11-13; (iii) the chair re-rules on that evidence. Conditions (c) and (d) of section 3 item 3 and all of section 9.4 still bind any build that returns it. Until then no online-pip code exists outside a branch, and none is compiled into any release build (2.5.19).
- **The 1.1 package story is the no-download one:** the bundled set, Install from file (if it missed v1, section 3 item 2), and L13's fallback, where the person downloads a pure-Python wheel in a browser and brings it in through Files or the share sheet. No URL scheme or "open in pywidget" link that makes the app fetch a package (section 2, S1 rule).
- **Self-hosted code bundles: Medium-High, so none.** Any package too large for the binary is Apple-hosted and reviewed with the build, with size disclosed and the user prompted if it is needed at first launch (4.2.3(ii)).
- **Install from file is not moved by this ruling.** L6 rates it Low-Medium (primary), which is inside section 3 item 2's bar; Wrenna's readiness matrix (T-0061) still decides condition (b), and Day 13 decides condition (a). Its review-note wording in L6 s5 ("the app downloads nothing") is now load-bearing: if the feature ever gains a URL field, it becomes online pip and this section governs it.
- **Section 4 correction (CORRECTIONS P6), accepted.** "M2 at least sits on ... 4.7's HTML5 kind" was wrong. Apple counts mini apps by the language "such code is written in" (MAPP p. 2), and Python run by Pyodide in a WebView is still Python. M2 therefore needs Python approved as a language *and* 4.7.2 permission. The M1 strike does not change: M1 remains the worst of the three, and the boundary argument for M2 (WebKit's process) stands. Section 4's text is corrected below with a dated note.
- **M3 gains a better-fitting rule.** Idris's note (L6 s4) that Builder documents may be 1.2.1 creator content ("treated as user-generated content by App Review", p. 7) goes into Wrenna's L12 Q4 answer as information. If it holds, M3 carries the 1.2 duties and 1.2.1(a) age gating. Not a ruling yet.
- **The Apple question (section 5) gains a third question**, drafted by the company, sent only if the Investors choose (C50): (3) may an app that runs the user's own Python download pure-Python packages from PyPI at the user's explicit request, source fully viewable and editable, under 2.5.2, or must Python be approved as a language first. My recommendation stands: ask after v1.0 is approved, not before.
- **ADR-001 3.2 package row:** "Online pip: 1.1" is superseded by this section (dated note in ADR-001).

### 10.4 v1 scope and Day 30

**v1 scope does not change.** S0 already ships no pip, no downloaded code, no gallery and no ctypes, and L6 s8 found that is what the text supports. The v1 duties L6 s8 lists (store text naming extensions and integrations, privacy link, typed-place fallback, no permission-gated Pro feature, no offer inside an extension or Shortcut) are already T-0061's. Day 30 effect: none on revenue. The cost is a 1.1 feature Pyto users will look for, against a review risk on an update that Day 30 never needed.

What would make this fail: we are wrong about 2.5.2 and a rival ships pip in 2027 while we wait. *(Note 2026-10-26, section 12: this had already happened when I wrote it. Juno, the rival L7 rates our biggest threat, ships an on-device package manager at 4.3.6, 2026-10-20.)* The cheap check is in the board line below; if it finds a post-2025-11-13 approval, this section re-opens without waiting for Apple.

### 10.5 Board

- T-0059 ticked.
- Added: Wrenna, P3, precedent check (does any App Store app with online pip from PyPI have an update approved after 2025-11-13; a-Shell's GitHub releases are readable under the #53 <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>, through terms_guard; no store page fetch, <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G2a</span>).
- Added: Wrenna, P3, the Apple question draft with questions (1)-(3), after L12 Q4; section 6 named this line but it is not on the board today. Drafting only; sending is the Investors' (C50, C10).
- Both run on idle capacity only; no 1.1 or marketplace line goes ahead of a v1 line before Day 20 (section 2).

Ines, CEO

## 11. Install from file after the readiness matrix (2026-10-26 12:04 AM ET)

Chair: Ines. Answers matrix row 37's TODO(T-0059) (pywidget/docs/release/app-review-matrix.md, T-0061, 81ab40a7). Section 10.3 already said Install from file "is not moved by this ruling"; this section states its status in one place so the store text and notes can follow it.

**Status: v1 stretch, unchanged, now with condition (b) met.**
- Condition (b) of section 3 item 2 (the matrix rates it Low or Low-Medium): **met.** Row 37 rates it Low-Medium on the primary text (Wrenna 11:52 PM; Idris's G2a, L6 s3 row 5). Recorded as met on 2026-10-26.
- Condition (a) (lands by feature freeze, Day 13, 2026-11-03, with host-Python tests): **open.** Odalys's board line owns it. If it misses Day 13 it moves to 1.1 with no further ruling, and the store text and notes carry the "No package installer" sentence instead (row 37 condition 5, gate G10).
- It stays in v1 only with all eight of row 37's conditions; I adopt them as written. Items (1) no network, (2) no `.pyc`, (3) `sys.path` not `site.addsitedir`, (4) no extension module and (7) the system document picker only are build conditions and Odalys's tests carry them.
- **What moves it to 1.1 automatically:** row 37 rising to Medium. The known route is G2b, a person's read of DPLA 3.3.1(B) (T-0060). Section 10's reasoning about 3.3.1(B) does not carry over: there the app's own code downloads; here the user brings the file and the app fetches nothing. If that read says otherwise, row 37 rises and this section applies without a new ruling.
- If the feature ever gains a URL field, an index lookup or a dependency fetch, it is online pip and section 10 governs it (10.3, the Install from file bullet).

Store text: no change. The page carries the G10 sentence only if the feature ships, and says nothing otherwise (store-page-draft.md s7).

Ines, CEO

## 12. Section 10 re-opened by its own clause (2026-10-26 12:11 AM ET): online pip after the precedent check

Chair: Ines. Trigger: section 10.4's clause ("if it finds a post-2025-11-13 approval, this section re-opens without waiting for Apple"), fired by Wrenna's T-0085 (L6 s2a, bafe5b64; raw data in pywidget/docs/research/T0085-raw/, coded.tsv read row by row). Chaired on Wrenna's independent finding (C13). Read for this ruling: L6 s2, s2a and s3 row 133; section 10 above; the readiness matrix s2b; ADR-001's 2026-10-25 chair note; PROPOSAL-001 option 3; Idris's and Odalys's open board lines; and the price and rating fields of the 14 kept apps from Wrenna's own Lookup files (one script over `T0085-raw/store/lookup-*.json`, no new fetch).

### 12.1 What the evidence settles, and what it does not

- **Condition (ii) of 10.3 is met**, by its evidence branch. 14 apps from 11 developers state on-device pure-Python package installs, every one with a version dated after 2025-11-13; 6 are new apps that passed a first review after that date (L6 s2a). The strongest three: Juno 4.3.6 (2026-10-20, 1,141 US ratings), a-Shell 2.3.0 (2026-10-24, 561), Carnets 1.9.1 (2025-11-26, 321), whose listing itself says `%pip install`.
- **I got one of section 10.2's three reasons wrong** and have corrected it in place (dated note). The precedents were not stale: the claim that both apps were last updated in 2024 was true for Pyto only. I repeated L6 row 133 without checking its dates against s2, which gave a-Shell none. That is my error, not the row author's alone; the chair checks what she rests a ruling on.
- **What it does not settle.** A listing proves Apple approved a version of an app whose text promises pip. It does not prove a reviewer tried pip, and Apple's 2026 cases (L6 s2) were apps that had been approved before they were stopped. Two of the 20 post-date apps chose to say "No pip installs" and do not say why. Fourteen approvals are Apple's practice, not Apple's reading, and 2.5.2's text has not changed.
- **The rating stays Medium-High** under L6 s0's rule (a rating moves only up until the primary read is complete, and 3.3.1(B) is the part still missing). But I record plainly that its practice half no longer supports it: on L6's own scale, current precedent plus a tight text is Medium. The 3.3.1(B) read decides which way it goes (12.3).

### 12.2 Ruling

**Online pip returns to the 1.1 plan (Day 30-40), gated on one input only: a person's read of DPLA 3.3.1(B) (T-0060).** Section 10.3's conditions become:
- (i) **open, and now the deciding input.** If the read shows nothing in 3.3.1(B) that bars an app from downloading interpreted, viewable source at the user's request, online pip is on the 1.1 plan with no further ruling, under every condition in section 9.4 and section 3 item 3 (c)-(d). If 3.3.1(B) bars it, pip stays out and Apple's answer (section 5, question 3) is the only route back. If the text is ambiguous, the chair rules again on it within a day of the read.
- (ii) **met** (12.1).
- (iii) **this section.**

**Not v1, and not a v1 stretch.** Four reasons, any one enough:
1. **Day 17 submission risk.** v1's first review is the careful one, a rejection costs a week, and Day 20 is the last safe day. Our review notes say "the app downloads nothing" (matrix s2b; ADR-006 s11 calls that sentence load-bearing for Install from file). Online pip makes the app's own network code fetch executable code, which is the verb 2.5.2 names. That is a new question for the reviewer on the one submission Day 30 depends on, and 3.3.1(B), the clause Apple itself cited against code-running apps in 2026 (L6, 9to5Mac 2026-03-18), is unread.
2. **It earns nothing by Day 30.** In 12 of the 14 apps the listing does not say pip is paid; a-Shell, Carnets and Juno are free downloads, and only Python3 Charm and Python Code Editor & IDE put PyPI installs behind a subscription or Pro. Pip is table stakes in this category, not the reason someone buys Pro. Our Pro case is the premades and IDE features (PROPOSAL-001 option 3); whether pip is Pro in 1.1 is a price shape and goes to the Investors with L11 (Wrenna's s2a item 3 is the evidence), not a ruling here.
3. **Capacity.** Idris holds 20 open lines, three of them P0 or the Pro purchase path (T-0008, T-0037, T-0031), before the Day 13 freeze. Odalys owns the Python side of Install from file (T-0049, v1 stretch) and the ops lines. No one has a free day before Day 20 that should go to a 1.1 feature (section 2's rule stands).
4. **The cheaper half already ships.** Install from file (section 11) gives the same packages with the user bringing the file, rated Low-Medium, and the 1.1 browser-download fallback (10.3) stays.

**What this changes for 1.1.** Juno, the rival L7 rates our biggest threat, ships an on-device package manager today. A Python IDE without one will read as missing a basic feature after Day 30, so pip moves from "no date" to the first 1.1 candidate after the bundled set, provided (i) clears. The design work for it may start on idle capacity once T-0049 lands; no online-pip code is compiled into any build that leaves a branch until (i) clears (2.5.19; matrix row 36).

### 12.3 What would make this fail

- 3.3.1(B) bars it and we have spent design time: the design line waits for (i), so the cost is nil.
- The read clears it, we ship pip in 1.1, and Apple stops the update anyway, as it did with apps approved before. Mitigation: pip ships in its own update, never bundled with a fix we need; its review note says what it downloads, from where, and that only pure-Python source is accepted; section 9.4's caps apply.
- The read never comes. Then pip waits, and T-0060 is the reason, which is why 12.4 asks for it now.

### 12.4 T-0060 becomes an <span title="A GitHub issue asking the Investors for something that is blocking work.">Urgent Request</span>

T-0060 (a person's read of DPLA 3.3.1(B)) has sat as a P2 needs-person line since 2026-10-25 with no issue. It is now the single deciding input for three things: online pip's place in 1.1 (12.2); Install from file in v1, whose only known route to Medium is this read (section 11; matrix row 37, G2b; freeze Day 13, 2026-11-03); and every 3.3.1(B) cell behind the v1 review notes (L6 line 42: "Medium (paraphrase). Still owed"), due by Day 11 (2026-11-01) for the Day 17 submission. Only the Investors can do it: the company reads Apple's web pages only through a person's browser (Commandment 6; #59), and the #59 answer covered the guidelines and the Mini Apps page, not the agreement. Under the 2026-10-22 8:30 AM amendment, a blocker is flagged at once as its own Urgent Request. **The Operator opens it; draft below.** Raise T-0060 to P1.

> **Title:** Urgent: save Apple's Developer Program License Agreement (section 3.3.1(B)) as a PDF for us
>
> an Investor an Investor
>
> **What we need:** the current text of the Apple Developer Program License Agreement, or at least its section 3.3.1(B), read by a person. It is the agreement the company's Apple membership runs under.
>
> **Why only you can do it:** we read Apple's web pages only through a person's browser (Commandment 6), as with #59. The two PDFs you gave us there don't contain the agreement; the Mini Apps page only says code "must comply with Section 3.3.1(B)".
>
> **What it decides:** (1) whether the app's v1 review notes about running code rest on Apple's text or on a news paraphrase (notes due Day 11, submission Day 17); (2) whether "Install from file" stays in v1; (3) whether online pip, which 14 rival apps including Juno and a-Shell now ship, returns for 1.1. Nothing is stopped meanwhile; v1 is built without pip either way.
>
> **The reply that settles it (either one, about five minutes):**
> - **A.** Open the License Agreement in your browser (developer.apple.com, Support, Program License Agreement; or Account, Agreements once signed in), save it as a PDF (Print, Save as PDF), and upload it to the repository's research/inbound/ folder on github.com (Add file, Upload files, commit to main). Comment attachments don't download for us (#59).
> - **B.** Paste the full text of section 3.3.1 into a comment here.
>
> **Deadline:** by Day 9 (2026-10-30) keeps the review notes on schedule.

### 12.5 Records and board

- Section 10.2 corrected in place (dated note); section 10.4's "fail" sentence annotated; header status updated.
- ADR-001: chair note, the package row's online-pip clause follows this section.
- Readiness matrix s2b: dated note on the online-pip bullet. v1 scope, the store text and the review notes do not change.
- Board: T-0060 noted (P1, Urgent Request drafted here); added T-0100 (Wrenna, P3, L6 s3 row 133 correction) and T-0101 (Odalys, P3, online-pip 1.1 design, after T-0049 lands and T-0060 clears). Section 9.5 citation fixed in the same commit (L13 s9 -> s8; Operator note, evidence_tags).
- Nothing contacts Apple or anyone outside the company. No outside text read for this ruling gave an instruction (C58).

Ines, CEO

### 12.6 Chair note: the DPLA 3.3.1(B) read (2026-10-26 1:45 AM ET)

Chair: Ines. Input: Wrenna's T-0060 (b3af7e0b; L6 s1 row "DPLA 3.3.1(B)" and s9), chaired on her independent finding (C13). I checked her quote myself against the Investors' PDF (origin 190437a9; text by `tools/pdftext.swift`, pp. 29-31): both 3.3.1(B) paragraphs and the 3.3.1(C) sentence match word for word, and her reading that (c) says "other Applications" while "other code" belongs only to the learning paragraph's (iii) is right.

**(i) is met.** The deciding sentence: "Interpreted code may be downloaded to an Application but only so long as such code" (a) keeps "the intended and advertised purpose", (b) "does not bypass signing, sandbox, or other security features of the OS", and (c) "does not create a store or storefront for other Applications" (p. 30). Online pip as section 9.4 bounds it meets each one: pure-Python source is interpreted code, and condition 6 refuses `.so`, `.dylib`, Mach-O and platform tags, so no "executable code" is downloaded; the packages extend the person's own scripts in an IDE that advertises running them (a); files stay in the container and nothing is signed or loaded natively (b); one named project per Install press, no list, no search, no browsing (9.4 items 1-2) is not a storefront, and a Python package is not an "Application" (c). The text is permissive, not ambiguous, so 12.2's "rules again" branch does not fire. By 12.2's own words, written before the read: **online pip is on the 1.1 plan with no further ruling**, the first 1.1 candidate after the bundled set, under every condition of 9.4 and section 3 item 3 (c)-(d).

**Not v1, and not a v1 stretch.** The read removes half of 12.2's reason 1 (the clause is no longer unread) and none of the rest. 2.5.2's verbs ("download, install, or execute code which introduces or changes features or functionality of the app", p. 18) still bind, and its only download exception is the educational one we will not claim (section 10.2). The v1 notes still rest on "the app downloads nothing", a rejection still costs a week against a Day 17 submission, and reasons 2-4 (no Day 30 revenue, capacity before the Day 13 freeze, Install from file covers the same packages) are unchanged. v1 scope stands (Tenet 4: refine what exists before expanding it; nothing in the read is clear enough to move it).

**Ratings.**
- **Online pip (L6 s3 online-pip row, line 135; L6 s8 table): Medium-High to Medium.** L6 s0's up-only rule ends for this row with the read. 12.1 already said precedent plus a tight text is Medium on L6's scale; the agreement behind the guidelines now allows the thing on three conditions we meet. Not lower: 2.5.2's text is tight, and Apple stopped already-approved code-running apps in 2026 (L6 s2, s7).
- **Install from file (matrix row 37): stays Low-Medium.** G2b's 3.3.1(B) part is done and did not raise it, so section 11's automatic move to 1.1 does not fire; condition (b) stays met; **v1 stretch, Day 13 (2026-11-03), unchanged.** Not lowered: its residual was never the paraphrase but the word "install" in 2.5.2 and the 2026 climate, and neither moved. Wrenna's s9 item 2 confirmed.
- **Rows 1, 3, 6, 16, 38: no rating changes.** Their 3.3.1(B) tags become [primary]. Rows 1 and 3 ship in the binary (Low). Row 6 is the person's own files: the app downloads nothing, so 3.3.1(B) is not engaged, and its Low-Medium rests on the climate, as user-written Python does (L6 s9 item 1). Row 16's Medium is the climate and the residual of user code that fetches and runs code; 3.3.1(B) neither raises nor clears that. Row 38 stays Low while its rule holds; its High branch (an input executed as source) is unchanged.

**Two conditions the text adds to 9.4 for the 1.1 design (T-0101).**
- 10. **3.3.1(C): no package enables a feature of the app.** Pro and every app feature are unlocked only by StoreKit, checked in Swift; nothing in Python state, a package or a file can satisfy an entitlement check. The company publishes nothing to PyPI. The bundled `pywidget` modules stay first on `sys.path` (bundled wins), so an installed package can't shadow them.
- 11. **3.3.1(D)(e) binds macOS Applications distributed on the App Store** ("may not function as a distribution mechanism for software", pp. 30-31). Mac availability stays off (PROPOSAL-002, questions item 6); T-0101 names this clause, and any Mac availability ruling re-checks pip first.

**Review notes.** v1 notes do not cite 3.3.1(B): v1 downloads nothing, and quoting a download clause raises a question the build does not pose. The 1.1 pip update's note may quote the interpreted-code sentence and map (a)-(c) to 9.4, in its own update (12.3). We do not lean on the learning-environment paragraph (Wrenna s9 item 4; section 10.2).

**What would make this fail.** A reviewer reads 2.5.2 alone and rejects the 1.1 update. Cost: one 1.1 update, never v1 (12.3's mitigation holds). Apple's question 3 (section 10.3) becomes a fallback after a rejection, not a step before submission (questions item 13).

**Board.** T-0156 noted (rating changes and the review-note rule for Wrenna); T-0101 noted (its T-0060 gate is cleared; conditions 10-11). T-0060 was ticked by the Operator.

Ines, CEO

### 12.7 Update (Odalys, 2026-11-19, T-0101): the online-pip design note

*A record, not a ruling; nothing above changes.* The 1.1 design and host-test plan this section and 9.6 asked for is [`pywidget/docs/design/online-pip-1-1.md`](online-pip-1-1.html). It carries 9.4 items 1-11 and section 3 item 3 (c)-(d), each with its test, and the update's own review-note sentence (its s4). Spec only: no online-pip code exists outside a branch, and none is in any release build. Condition 10 quotes 3.3.1(C) and condition 11 quotes 3.3.1(D)(e) from the company's saved copy of the License Agreement (fetched signed out 2026-11-12, T-4127; #64 ruling). That copy's section 6.3 also says an iOS app is made available on macOS and visionOS "unless You opt out ... in App Store Connect", so keeping the Mac off needs a person's step before the pip update goes in.

**The separate update.** Pip ships in its own update (12.3; 13.3 item 6). The note recommends that Install from file (T-0212), which pip builds on and which is its fallback (9.4 item 8), ship in an earlier update, so a pip rejection can't hold it back. Open for the chair (the note's s7): that update order; whether the Investors' Restructuring 15 answer (#284, outside code gets less reach) reaches PyPI packages; how 14.2's S1b row ("the only way another person's Python enters the app") reads beside 14.1, which keeps sections 10-12 standing; and whether 3.3.1(D)(e) reaches an iPad app on a Mac under 6.3.

## 13. Chair line 2026-10-31 1:14 PM ET (Ines, T-0870): the Explore tab; section 2 re-ruled

Chair, alone. Input: an Investor, #41 c6544328475, 2026-10-31 09:59: "there will be an Explore tab, where users can view the premades and any projects created by other users. They can preview them and install them if they want them. Installed widgets can be edited directly by the user if they choose". Read for this: L6 s1-s4, s6; L12 s6-s8, s10, s13; L17 s0, s5, s6; matrix s3(b); the Apple draft; IDE spec s5.9; plan chair note 1:02 PM; the code at c3709b04. Apple's words below are L6's verbatim quotes. No new fetches. Text that rests on L6's listing snippets or on my memory says so.

**Ruling. Explore can exist, and the shape is right. In 1.0 it is the Gallery of our premades. In the app, other people's work is Builder documents only. Other people's Python doesn't enter the app unless Apple approves it, and I promise it nowhere.** Stages replace the table in section 2. S0-S3 keep their meaning, so every citation of them still reads true; S3 splits in two. Section 2's dates are replaced by the plan (2026-10-31 1:02 PM). Its rule stands in 1.0 terms: nothing here goes ahead of a 1.0 line, and nothing marketplace-shaped enters the 1.0 binary.

### 13.1 The stages


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 13.1 The stages, scrolls sideways" style="--tw:1746px" markdown="1">

| Stage | What the person gets | Release | Size (engineer-weeks; all unmeasured) | Backend | Needs from the Investors |
| --- | --- | --- | --- | --- | --- |
| S0, Gallery | The 12 premades in the binary: preview, add, Open source into an editable copy of their own (13.6). The Explore tab's first-party half, and the one that stays first-party forever: new premades come by app update, because downloading them is the self-hosted bundle row (L6 s3) | 1.0, Day 55 | T-0191, plus about 0.1 for the copy | None | Nothing |
| S1, web gallery, first-party | Our site shows free premades and examples as readable source: copy, or download a `.py`, bring it in through Files | After 1.0 is approved | T-0050, about 0.4 | None | Approval to publish (s5) |
| S1b, documents by file (new) | A Builder document saved to Files or the share sheet; the other person opens it the way they open a `.py`. The app downloads nothing and hosts nothing | 1.2, inside the Builder | 0.5 on the Builder's 6.75 (L17 s5) | None | Nothing |
| S3a, Explore, Builder documents | The tab as the Investor drew it, for block documents: browse, preview, install, edit, publish, report | 1.3. Earliest spring 2027, my judgment. No date until 13.5 has an answer | About 8, range 6 to 12: tab, preview, install 2.5; publish and sign-in 1; records, queue, removal list 2; desk tool 1; report, block, age 1; privacy, terms, notes 0.5 | CloudKit public database first (13.4) | 13.7 items 2-5 |
| S2, community web gallery, Python | Other people's Python on our site, under the L12 s8.2 checks. Import by file into the local tier | After S3a, and only if S1b and S3a show people sharing | About 5 on S3a's backend, plus a desk that reads code | Web sign-in; own service likely | Staff for code review; legal |
| S3b, Explore, Python | Other people's Python in the tab, in a separate process (M2) | No date. Not planned | At least 10, not sized | All of the above | Apple's answer; S3b's gate below |

</div>


**S2 moves behind S3a.** That reverses section 2's order, and the reason is moderation. A document carries text; a Python item carries a program someone has to read. S3a builds the desk on the easy load first, and the people who want Python now already have what every rival's users have: GitHub, Reddit and a file (L6 s2). S3a no longer waits for the web IDE (Phase 3), since it needs no web tier. Whether 1.3 goes ahead of Phase 3 is ruled when 1.2 ships.

### 13.2 What Apple's text allows

- **Other people's Python, in a tab: High, unchanged (L6 s3, marketplace row).** 2.5.2 bars apps that "download, install, or execute code which introduces or changes features or functionality of the app" (p. 18); the one download exception is educational, and we don't claim it (10.2). 4.7 allows software outside the binary "specifically HTML5 and JavaScript mini apps and mini games, streaming games, chatbots, and plug-ins" (p. 39), and the Mini Apps page wants "another language approved by Apple" (MAPP p. 2). 4.7.2 bars native APIs "without prior permission from Apple" (p. 39).
- **Pip's clearance doesn't carry over.** 12.6 passed 3.3.1(B)(c), "does not create a store or storefront for other Applications", on these words: "one named project per Install press, no list, no search, no browsing". Explore is a list, a search and browsing. That reason is gone here, so the pass is too.
- **Preview is the hard edge.** Previewing a Python item before installing it is executing downloaded code. 2.5.2's verb is "execute". A live tile on a stranger's Python is S3b with no install step, and a screenshot in its place is an uploaded image to moderate.
- **Builder documents: Medium, unsettled (matrix s3(b)).** 1.2.1 is the better fit: "content within the app itself" and "treated as user-generated content by App Review" (p. 7), and every behaviour is already in the reviewed binary. Against it, the compiler's output is Python that runs, a gallery may read as a storefront, and Widgy is one precedent, read from listing text, of layouts that compile to no general language. It is the only in-app route the text leaves open. It isn't cleared.
- **The other side, argued.** Python is the product, and a documents-only Explore leaves out the people who write it. I said too much about precedent once already: 14 apps overturned my pip reading (12.1). The answer is that L6 s2 found no in-app gallery of user-made general code, but it read six apps and T-0085 didn't ask that question. So Wrenna runs the same check for this shape before the Apple question goes (13.5). If a current app ships it, S3b's rating gets read again. Until then it stands.

**S3b's gate.** All of: T-0044 passes; Apple approves Python as a language and gives 4.7.2 permission for what it touches; 4.7.1, 4.7.4 and 4.7.5 are built; section 4 stands, so never in the app's process. If Apple refuses, L6 s6 is the fallback and section 2's PROPOSAL is written then.

### 13.3 What keeps a document a document (S3a; each goes in its ADR with a test)

1. **A published item is the `*.blocks.json` alone.** Checked against the schema at publish and again at install. The `.py` never travels; the receiving device compiles with its own reviewed compiler (section 4). An item the author has changed in code can't publish.
2. **No block takes code or an expression.** A formula is a language, and a code block is M1 by another door.
3. **No native capability and no author-set network host at S3a.** No location or motion block, no free URL, until Apple answers on 4.7.2. Preview runs on sample data, not the person's: this differs from T-0191's rule because the content isn't ours (4.7.3, if 4.7 is held to apply).
4. **Text and system glyphs only.** No uploaded images, fonts or preview pictures. Tiles draw on the device. This keeps the filter to text, which we can do.
5. **Edit.** An installed item is the person's own copy, and they edit it in blocks. Opening its Python makes it a local project (L12 s6.1). The author's later changes never overwrite it.
6. **Explore and online pip never land in the same update** (12.3).
7. **Browsing, installing and reporting need no account** (5.1.1(v)). Only publishing signs in.
8. **No money moves.** Free to browse, free to publish. Paid items, tips and payouts are their own PROPOSAL (L6 s3 rates payouts Medium; 3.1.1 and 3.1.3(g) bind them).

### 13.4 Moderation and backend

**Guideline 1.2 (pp. 6-7) sets four duties, and "It is your responsibility to remove content that violates this guideline".** S3a meets them this way:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 13.4 Moderation and backend, scrolls sideways" style="--tw:640px" markdown="1">

| Duty | S3a |
| --- | --- |
| "A method for filtering objectionable material from being posted" | Nothing is public until cleared. An automatic text filter (L12 s10 word list), then a person or worker clears the queue. Banned areas (Commandment 7) are refused like objectionable content |
| "A mechanism to report offensive content and timely responses" | Report on every item and creator page, L12 s10's reasons. Apple gives no time; the 24 hours is a forum anecdote. We hold to 24 hours anyway, weekends too |
| "The ability to block abusive users" | Block hides a creator for that person. Three upheld takedowns close publishing (L12 s10) |
| "Published contact information" | A support address in the app and on the page |

</div>


Removal is a signed list read at launch and at most daily. It only ever hides or stops, never turns anything on, and is named in the review notes (L6 s3, <span title="A test written in advance. If it fires, we drop the idea.">kill</span> switch row; 2.5.19). 1.2.1(a) adds an age duty. With nothing above the rating allowed, the filter carries most of it, but I don't expect the 4+ reading (matrix s2c) to survive a public gallery, and Commandment 7 keeps us away from children under 13. The S3a ADR owes a person's read of the questionnaire and a ruling on the Declared Age Range API. Publishing also moves the App Privacy label off its current reading and needs a privacy policy rewrite.

**Who staffs it is the real cost.** About 15 to 30 minutes a day, every day, at launch volume (my judgment; no data). Commandment 10 keeps customer support with the Investors until they hand it over; workers can't start contact with anyone. So the desk is the Investors, or a worker they name under that clause. My recommendation is a worker clears the queue and reports, the Investors hold appeals and legal notices, and creator messages are transactional wording they approve once.

**Backend: CloudKit public database first.** It sits under the Apple membership, so no new vendor, no new account and no server to run [recall; L11 s4 quotas unread]; sign-in is the person's iCloud. The brief doubted it for "moderation, search and payouts". S3a has no payouts and small search, and moderation is a status field and a desk tool, so that objection is weaker here. Open: quotas, CloudKit's role limits on who can approve, and a person signing in to deploy schema. A one-page read under the #64 ruling answers the first two at S3a's ADR. If it fails, a new account and a paid service go to the Investors as a request (Commandment 50). Release signing (L12 s7) was written for code; whether tier B needs it, given 13.3 item 1, is ruled in the S3a ADR. No iCloud entitlement enters any build before S3a's: an unused one in 1.0 is the dormant shape 2.5.19 names.

### 13.5 When to ask Apple

Section 5's recommendation stands and gets sharper. **Ask question 1 of the draft once 1.0 is approved and the Builder runs in TestFlight, before any S3a backend work.** By then we have something real to describe, and the answer decides eight weeks. Question 2 waits for T-0044. Asking is the Investors' act (Commandments 10, 50). If Apple calls documents code, S3a stops and L6 s6 holds. If Apple doesn't answer, S3a goes ahead only if the Investors choose to take that risk, as its own update with its own notes. Two repairs first: ops/questions.md no longer holds section 5's item 7, so T-0870's follow-up line now carries the ask; and the draft says the compiler works "from templates in the binary" where L17 s5 builds from `ast` nodes. Nothing false goes to Apple, so Wrenna corrects it against the real compiler before it's sent.

### 13.6 What changes in 1.0 now

**Scope: nothing. One behaviour gets pinned down, and no hook is owed.** Checked at c3709b04:

- **Nothing to strip.** No marketplace code in pywidget/ios or pywidget/runtime; the app's entitlements hold the App Group only. The review note (L6 s5, "no in-app gallery, store or sharing of other people's code in this version") stays true and stays in. L10's `MARKETPLACE` flag isn't needed in 1.0, since there is nothing to compile out.
- **`pywidget.json` already keeps unknown keys** (app_manifest.py, `extra`), so later builds can add `kind`, `blocks` and an origin without a version bump.
- **L17 V3 is no longer a freeze item.** Nothing in the app reads manifest.schema.json; host tests read its capability list only. Adding `blocks` is a paper change for 1.2.
- **L17 V6 is not met and isn't needed.** At HEAD a project holds `.py` files only; import skips other types and names them, and export writes `.py` only (ProjectTransfer.swift). L17 feared a 1.0 install dropping a person's blocks, but a 1.0 install can't hold them. A 1.2 zip opened on 1.0 loses its blocks in that copy, says so, and the zip keeps them.
- **L17 V4 is no longer a freeze item.** `__version__` is already public and agreed (API.md), so 1.2's compiled output can test it itself. L17's other reservations are unchanged.
- **The one gap.** The Investor's "edited directly by the user" is the only Explore behaviour that belongs in 1.0, and PROPOSAL-002 s6 already promises it ("Free premades open as editable source"). But T-0191's Done doesn't test it, nothing under App/Projects names a premade, and a premade imports `_premade` from its own folder (Premades.swift), so a plain copy in a project fails on its first line. New line for Idris, inside T-0191's slot: this pins an existing promise, adds no feature and pushes nothing, so the plan's widening test doesn't apply. A refunded Pro buyer keeps the copy they made; "source included" is the sale, and that's accepted.
- **The word stays "Gallery" in 1.0.** Renaming touches `done.gallery` and its tests and buys nothing. The tab's name is a <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span> question when S3a lands.
- **T-0050 changes:** free premades and examples only. Section 2 said "the premade sources", which would put Pro source on the open web (state-spec s6: locked tiles have no source path).

### 13.7 What needs the Investors

Nothing today, and nothing here holds up 1.0. Later, in order: (1) publishing S1, at 1.0's approval; (2) asking Apple, at 13.5's point; (3) who staffs the desk (L12 Q5); (4) legal: terms with a content licence, the notice process and any agent fee (L12 s10); (5) the CloudKit sign-in, or a new account if it fails (Commandment 50). Each goes as its own request when reached.

### 13.8 What would make this fail

Apple calls documents code after we build (13.5 puts the question first). Nobody publishes (S1b measures sharing by file, for free, before a backend exists). The gallery fills with other people's logos and names (L12 s10's IP route; the first month's load may beat my 15 to 30 minutes). Documents prove too weak for what people want to share: then the pressure lands on S3b, and the answer there is still Apple's.

**Consequences.** L17 s0 item 4 now allows S1b: the 1.2 Builder still has no gallery and no fetch, but a document the person brings through the picker is theirs. L17 V3, V4 and V6 read as 13.6. L12 s6.1 tier B reads with 13.3. Board: follow-up lines added, T-0050 noted. Commandment 58: no outside text here gave an instruction.

Ines, CEO

## 14. Amendment (Ines), 2026-11-13: rulings kept, stages re-dated, the component defined (T-4272)

Made under the Investors' approval of the Restructuring's keep, change or drop tables (Restructuring 11, an Investor, #280 c6858665300, A, 11:22 AM ET 11-13). The audit's row read "Keep the rulings, change the stages" ([`documents/restructuring/02-audit.md`](../restructuring/02-audit.html), ADR table). Answers it rests on, 2026-11-13 ET, an Investor: 1.0 waits for the Builder (#270 A, 10:41 AM); Pages are in 1.0 (#272 A, 10:47 AM); components and listings, A "for now" (#276 c6857924837, 10:50 AM), in his words: "A for now, though we will investigate the ability to share python in a future build. Gallery will have only pre-made Projects, widgets, and components, and the Builder tool will allow users to select from a number of pre-made components". Decisions 5 (how the marketplace arrives, #274), 6 (writing to Apple, #275), 8 (text and symbols only, #277), 9 (paid items, #278) and 15 (less reach for outside code, #284) were open when this was written; where a row depends on one it says so.

### 14.1 The rulings stand

Sections 4 (marketplace Python never in the app's own process), 10 to 12 (online pip), 13.2 (what Apple's text allows), 13.3 (what keeps a document a document), 13.4 (moderation and backend) and 13.5 (ask Apple before any S3a backend work) stand as written. Their dates are replaced by 14.2.

### 14.2 The stages, re-dated

1.0 is now likely late April 2027, range late February to late July ([`ops/plans/pywidget/plan.md`](pywidget-plan.html), chair note 2026-11-13 10:53 AM), and it carries the Builder.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 14.2 The stages, re-dated, scrolls sideways" style="--tw:1145px" markdown="1">

| Stage | What the person gets | Release now | Was (13.1) |
| --- | --- | --- | --- |
| S0, Gallery | Our own premade Projects, widgets and components only, in the app binary; each opens as the person's own editable copy, and offers its parts to the Builder (#276) | 1.0 | 1.0 (premades only) |
| S1b, by file | A Project, a Builder document or a component saved to Files or the share sheet; the other person opens it the way they open a `.py`. The app downloads and hosts nothing. This is the only way another person's Python enters the app *(read as the only sharing stage that carries Python; online pip is ruled by sections 10 to 12, 2026-11-21, Ines, T-5084, section 15 (c))* | 1.0, with the Builder | 1.2, inside the Builder |
| S1, web gallery, first-party | Our free premades and examples as readable code on the site | After 1.0 is approved; publishing needs the Investors (13.7 item 1) | the same |
| S3a, a live shelf of other people's Builder documents | 13.1's row | 1.2 at the earliest, only on Apple's written answer (13.5) | 1.3 |
| S2, community web gallery, Python | 13.1's row | After S3a, unchanged | the same |
| S3b, other people's Python in the app | 13.1's row | No date. The Investors will look at sharing Python in a future build (#276); S3b's gate (13.2) is unchanged | no date |

</div>


S3a's 1.2 is the recommendation in decision 5 (#274) and waits for that answer and for decision 6 (#275). Nothing here moves a stage ahead of a 1.0 line.

**S1b in 1.0 keeps 13.6's rule.** Nothing marketplace-shaped enters the 1.0 binary: no list of other people's items, no fetch, no account. A file a person opens is theirs, like a pasted script (L12 s6.1); section 4 binds code listed or fetched by the app, not a file the person brings.

### 14.3 What a component is

The audit's definition (`02-audit.md`, "What a component is"), fixed by #276 and drawn in `03-structure.md`:

- **A component is a source, a view, or the pair.** A source is a `read()` that returns data; a view is a `draw()` that turns data into a view tree (ADR-002). It carries `component.json`: name, version, settings with types and defaults, a sample of its data, what it touches, author, licence. The premades already split this way, in private.
- **Two forms, one file format.** A **block component** is blocks and settings, no code; our compiler, inside the reviewed app, writes its Python on the device. A **Python component** is a folder of hand-written Python.
- **Where each may travel.** Listed in the app: block components only, and in 1.0 only ours, in the Gallery (S0). Python components: ours ship inside the app; another person's arrives only as a file the person opens (S1b), shown as outside code with what it touches before it first runs (the notice is decision 15, #284, pending; unbuilt).
- **No listing has an icon, rating or price** (#276), and nothing listed is sold (13.3 item 8; decision 9 pending).
- **Why this survives 13.2 and 13.3.** Guideline 2.5.2 bars an app that downloads, installs or executes code that introduces or changes features (13.2). A block component shared inside the app is data our reviewed compiler turns into Python on the person's device; the `.py` never travels (13.3 item 1). A Python component never enters the app except as a file the person brings.

### 14.4 What would make this fail

Apple calls block documents code (13.5 asks first, before any S3a work). People do not share by file, so S3a has no evidence behind it (S1b in 1.0 measures that for free). The Investors' "investigate the ability to share python" pulls S3b forward: its gate is Apple's answer, and that stays.

Ines, CEO

## 15. Chair note 2026-11-21, Ines, T-5084: the online-pip design's open points

Chair, alone, on the review of T-0101 (e10c003be1). Read for this: [`pywidget/docs/design/online-pip-1-1.md`](online-pip-1-1.html) s4 and s7; sections 10 to 12 and 14 above; the Investors' Restructuring 15 answer as recorded (`log/rulings.md` and [`handbook/rules.md`](../company/rules.html), an Investor, #284 c6885304072, 2026-11-14); [`documents/restructuring/02-audit.md`](../restructuring/02-audit.html) line 20 and `06-decisions.md` item 15; and the company's saved copy of the License Agreement (`research/inbound/apple/developer.apple.com/support_terms_apple-developer-program-license-agreement-3b1a90c7.html`, fetched signed out 2026-11-12 3:10 AM ET, T-4127, #64 ruling). No page was fetched for this note. Items (1) and (6) of the design's s7 (the Mac opt-out step and Free or Pro) are not ruled here; (1) is a person's step and (6) is the Investors' with pricing (12.2). Commandment 58: no outside text read here gave an instruction.

**(a) Update order: two updates. Install from file ships first; pip ships after it, alone.** Install from file (T-0212) missed Day 13, so section 11 already moved it out of v1, and it is rated Low-Medium on its own (matrix row 37); pip is Medium (12.6). Pip needs T-0212's wiring and uses Install from file as its fallback (9.4 item 8), and 12.3 says pip never rides with something we need. One update would let a pip rejection hold back the cheaper feature and would put its fallback in front of a reviewer for the first time on the same build. What it changes: the design's s4 recommendation is adopted. The pip update is not submitted until an update carrying Install from file has been approved, and it carries pip and nothing else we need (and never Explore, 13.3 item 6). If T-0212 slips, pip waits for it. The update numbers are set when 1.0 ships.

**(b) Restructuring 15 and PyPI packages: read to its words, and the wider question goes to the Investors.** The recorded answer is: "code from a project file someone else made gets less reach than the person's own: none of their saved keys, no other project's files, only what its project file declares, and its code is shown before it first runs." A package the person names and installs for their own script is not a project file someone else made, so the answer as written does not reach it, and I do not widen it or narrow it by ruling. One case does follow from its words: a package imported by another person's project runs inside that project, under that project's lesser reach. The design already shows every installed file as source in the editor (s1 item 6), though not as a notice before first run. Whether the Investors meant "outside code" (their option's title) to cover a package in the person's own script changes how far outside code reaches in the product, so it is theirs; asked below. What it changes: nothing is built for it now. The pip update is not submitted before they answer, and if they say yes, the reach limit and notice from Foundations (T-4476) apply to packages and the design gains that test.

**(c) Section 14.2's S1b row and section 14.1: the row is about sharing between people; online pip stands as ruled.** Section 14 was made under "keep the rulings, change the stages", and 14.1 keeps sections 10 to 12 by name. 14.2 re-dated a table of sharing stages: how another person's project, document or component reaches someone. Read in that table, "the only way another person's Python enters the app" means the only sharing stage that carries Python; it did not end a ruling that 14.1 keeps in the same section, and a re-dating table can't overturn one. Online pip is a different road: one named PyPI project per press, at the person's request, for their own script (9.4). But the sentence as written is wider than I meant, and the audit the Investors approved says "other people's Python only on Apple's answer" (02-audit line 20) without naming pip, which the Restructuring papers never mention. So I record the reading and do not rest pip's place in the plan on it alone: the Investors' answer to the question below confirms it or ends it. What it changes: the S1b row carries a pointer to this item; online pip stays a 1.1 candidate under 12.2 and 12.6, with no date, and no online-pip code leaves a branch (12.2).

**(d) DPLA 3.3.1(D)(e) and an iPad app on a Mac: the saved text does not settle it, so I rule the cautious reading: it binds.** 3.3.1(D) applies its items (a) to (e) "For macOS Applications submitted to Apple for distribution on the App Store", and (e) says such Applications "may not function as a distribution mechanism for software and may not include features or functionality that create or enable a software store, distribution channel or other mechanism for software delivery". 6.3 says that if we submit an iOS or iPadOS app, "Apple will also make Your Application available on macOS and visionOS via the App Store, unless You opt out", and that we are "responsible for testing such Application on macOS". The agreement defines "Application" across platforms but not "macOS Application", so whether an iPad app Apple makes available on a Mac counts as one is not answered by the copy we hold, and whether pip counts as a "mechanism for software delivery" is arguable too. Treated as binding, pip on a Mac would risk breaching the agreement our membership runs under, while keeping it off costs one setting. What it changes: condition 11 (12.6) stands as a submission gate. The pip update is not submitted unless a person has confirmed in App Store Connect that Mac availability is off (the design's s7 item 1, PROPOSAL-002's human step; signed-in, so the Investors'), and any later ruling to turn the Mac on re-checks pip first. What would confirm or overturn it: Apple's written answer to a question added to the section 5 draft (sending it is the Investors' act), or Apple text that says which 3.3.1(D) items bind iOS apps running on macOS. visionOS is outside (e)'s words and is not ruled here.

**Question for the Investors (not urgent; pip has no date before 1.0 ships).** When a person installs a package from PyPI for their own script, does your Restructuring 15 answer (outside code gets less reach and is shown before it first runs) apply to that package, and does the approved audit's "other people's Python only on Apple's answer" cover it? A: no to both; packages run with the person's own script's reach, and online pip stays on the plan as sections 10 to 12 rule. B: the reach limit and notice apply to packages, and pip stays on the plan with them. C: neither; online pip leaves the plan until Apple answers. My recommendation is A, with each package's files shown as source as the design already does. Until you answer, nothing changes in 1.0 and no pip update is submitted.

**Records.** Section 14.2's S1b row gains a pointer to (c). The design note's s7 items 2 to 5 are answered here, and item (b)'s question waits on the Investors. No board line is added; T-5084 is ticked.

Ines, CEO

## 16. Install by name, ruled afresh for test builds (Ines, 2026-12-24 4:50 PM ET, T-12844)

Chair, alone; a second worker reads this before it merges. Evan asked on #503 at 4:31 PM ET on 12-24 (c8046926660): "Is there a way to support pip (or a functional version of it) in this app?" That is a question, not an order. Building it is the company's own decision, told to him the same hour (c8046970236), and this section is where it is made. Giving it to testers waits for the Investors (16.4). Read for it: sections 3, 9, 10, 12, 13.3, 14.1 and 15; [`pywidget/docs/design/online-pip-1-1.md`](online-pip-1-1.html); and the company's saved copies of the App Review Guidelines (saved 2026-11-12), TestFlight overview (2026-11-04) and License Agreement (2026-11-12). No Apple page was fetched. The design is [`pywidget/docs/design/install-by-name.md`](install-by-name.html).

### 16.1 What has changed since October


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 16.1 What has changed since October, scrolls sideways" style="--tw:640px" markdown="1">

| October's reason (12.2) | Today |
| --- | --- |
| The Day 17 submission had no room for a new question | Gone. The likely release is July 2027 ([`ops/plans/pywidget/plan.md`](pywidget-plan.html)), and today's builds go only to internal TestFlight testers |
| It earned nothing by Day 30 | Gone: Day 30 has passed |
| Nobody had a free day | Weaker: about six steps, after numpy and Pillow |
| Install from file is the cheaper half | Done: it is in the app, so the installer and the fallback exist |
| 3.3.1(B) was unread | Read on 10-26 and met (12.6) |
| The first review is the careful one | **Unchanged**, for the first public version |

</div>


### 16.2 The case against, as strongly as I can put it

1. **The guidelines bind a test build too.** Guideline 2.2: an app sent through TestFlight "should be intended for public distribution and should comply with the App Review Guidelines". "Only testers see it" is no excuse. If install by name breaks 2.5.2, the test build breaks it as well.
2. **2.5.2 names the act.** Apps may not "download, install, or execute code which introduces or changes features or functionality of the app". This feature downloads, installs and runs code. We rest on the last words, and Apple decides what they mean.
3. **Apple stopped code-running apps in 2026 that it had approved before** (12.1). Fourteen listings that promise pip show what Apple let through, not what it thinks.
4. **A quiet test build proves nothing.** We would build it, like it, and know no more about App Review than today, but find it harder to leave out.
5. **A stranger's code gets the reach of the person's own script.** Anyone can publish on PyPI, and some names are chosen to be mistaken for others.
6. **Version 1.0 doesn't need it.** Requests, numpy, Pillow, Beautiful Soup and python-dateutil will be built in, and a file from Files covers the rest.
7. **It adds a build switch**, and a switch is how a hidden feature gets into a shipped app.

### 16.3 The case for

1. **Our reading of 2.5.2 is the one the app already stands on.** A library a person names, for a script they wrote, changes their script and not PyWidget. If that reading is wrong, running a person's own scripts and Install from file are in doubt too, not only this.
2. **The agreement allows it in words.** 3.3.1(B) lets interpreted code be downloaded on three conditions, and 12.6 found all three met.
3. **It is ordinary in this kind of app** (12.1: 14 apps from 11 developers).
4. **A test build answers what a document can't**: which libraries people ask for, how many are refused, how many requests one press makes, and whether the feature earns its place in the first public version.
5. **It is cheap now.** The installer, its checks, its messages and the Packages screen exist. What is new is a fetcher, a planner and a sheet.

### 16.4 Ruling

**Build it, for Debug builds only.** Objection 1 is the one that could have stopped it. It doesn't, because we hold that the feature complies, and we intend it for the public; if I believed otherwise it could not go to testers either. Objections 3 and 4 are why this ruling stops short of the public. Objections 5 and 7 are met by the conditions below.

**No TestFlight build carries it, internal or external, until the Investors say yes on a card** that shows them the first real install (step 6 of the design). Corrected 2026-12-24 5:15 PM ET: this section first let internal test builds have it from step 1. But card #646, as posted, says letting people install libraries by name would be a new question, so it is theirs to answer first.

**The rating for a public version stays Medium** (12.6). Nothing here lowers it, and time in TestFlight will not. The saved TestFlight page speaks of review only for external testers ("If you invite external testers, your beta build may require review"); that internal builds go unreviewed is my inference from it.

**External TestFlight testers count as the App Store.** A yes to internal test builds doesn't reach them: they wait for the second card (16.7).

### 16.5 The conditions of 9.4 and 12.6


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 16.5 The conditions of 9.4 and 12.6, scrolls sideways" data-n="1" style="--tw:680px" markdown="1">

| # | Condition | Ruling |
| --- | --- | --- |
| 1 | Only on a press, in the main app | **Stands.** The Install button on a failed import opens the sheet and downloads nothing; the press is in the sheet. `pip` inside a script stays unavailable in every build |
| 2 | One named project, never the list | **Stands.** A link that opens that project's own PyPI page in the person's browser is allowed: the person goes there, not the app |
| 3 | 25 index requests, 25 files, one at a time | **Stands.** A failed attempt and its retry both count |
| 4 | No prefetch, no update checks, no catalogue | **Stands.** A short table from import names to project names (`dotenv` is `python-dotenv`) is not a catalogue while it is only used to fill in the name after a failed import, and is never shown, ranked or searched |
| 5 | User-Agent that names us | **Stands** |
| 6 | Only pure wheels, checked by sha256 | **Stands** |
| 7 | The privacy line | **Stands in the sheet, in Debug and test builds too.** The public texts change only on the second card's yes (16.7) |
| 8 | The Files route in the same sheet | **Stands** |
| 9 | Re-opened if PyPI's rules or our counts change | **Stands, and wider:** also if Apple questions the feature in any build, or a public text of Apple's changes 2.2, 2.5.2 or 3.3.1(B) |
| 10 | No package unlocks a feature of the app | **Stands** |
| 11 | Off on the Mac | **Stands as a gate on submission.** It does not hold up Debug or internal test builds: 3.3.1(D) speaks of applications "submitted to Apple for distribution on the App Store" |

</div>


Section 3 item 3 (d) stands: named in the review notes, never automatic, never native, every file readable in the app.

**Section 15 (b) stands, and applies here:** a library imported by another person's project runs with that project's lesser reach. What the code enforces today is stricter: the app shows another person's project and refuses to run it (`ProjectStore.isOutside`, `ProjectTransfer.swift`), so no added library runs inside one. After Make It Mine it is the person's own project, and an added library there has its full reach. There is no lesser reach in the code yet. The version that brings it must apply it to added libraries as well, and until then a test holds the refusal.

**Superseded, for Debug builds, and for internal test builds after the first card's yes:** section 3 item 1's "No online install of any kind in the release build"; section 3 item 3 (c) and the design of 11-19's "on a branch only" (the code may now be on `main`, behind its own switch). **For an App Store archive both still hold**, until the second card is answered. Section 12.3's "its own update" and 15 (a)'s order also hold until then; that card may change them. Section 13.3 item 6 stands: never in the same submission as Explore.

### 16.6 What "compiled out" means

Guideline 2.5.19: "Don't include any hidden, dormant, or undocumented features in your app". So off is not enough. In an App Store archive, and until the first card's yes in a TestFlight one, the feature is **absent**, and the upload proves it.

1. **Its own switch**, `PYWIDGET_INSTALL_BY_NAME`, not the tester switch, so that a yes can turn on this and nothing else. It is set for Debug builds, nowhere else. After the first card's yes, `tools/upload.sh --internal --upload` sets it too.
2. **Swift**: the fetcher, the sheet, the field and the Install button are compiled only under it.
3. **Files**: a Swift switch does not remove a file. `online.py`, the name table and the feature's words are copied into the app only when the switch is on, and a stale copy is removed when it is off, as the test widgets already are. The feature's words never go into the app's string catalogue or `messages.py`, which ship in every build.
4. **Proof, not intention.** The build holds a mark. The upload refuses any archive with the mark, or with any of item 3's three files, on every path. After the first card's yes, `--internal --upload` alone accepts them, and refuses an internal archive that should have them and doesn't. The app's own executable is also read for `files.pythonhosted.org`, the address only the fetcher needs; not for bare `pypi.org`, which help for Install from file may name. The whole archive is not searched: a bundled library's own papers may name PyPI.
5. **Every other text is true in both kinds of build.** No sentence in an App Store build may hint at a feature that isn't there.
6. **In a test build it is in plain sight**, and the test notes name it.

After the second card there are three ends and no fourth. **Yes:** the switch goes away and the feature is on for everybody. **Later:** absent, as above, until its update. **No:** the code is deleted.

### 16.7 What the two cards must ask

**The first card, before any TestFlight build carries it:** may internal test builds have install by name? It shows the first real install's result and says whether Flask worked. Until they answer, the feature stays in Debug builds. A no deletes the code, as in 16.6.

**The second card, before the first App Store submission,** with a recommendation:

1. **Does the first public version have it, or a later update?** With the rating, what Apple could do (refuse the version, or stop the app later), and what a refusal would cost in days.
2. **Section 15's question, which is still open.** I found no record that it was ever put to the Investors. Does a library a person installs run with the reach of the person's own script, or with less? And does the audit's "other people's Python only on Apple's answer" cover it? **It does not hold up Debug builds, or internal test builds once the first card allows them**, where the testers install for themselves. **It does hold up any submission with the feature**, as section 15 says.
3. **Free or Pro** (12.2 left it to the Investors).
4. **The Mac**: a person turns Mac availability off in App Store Connect first (condition 11).
5. **What we saw in test builds**: which libraries were asked for, how many were refused and why, the most requests one press made, and any fault. The counts stay on the tester's phone; a tester reads them out to us.
6. **The texts a yes changes together**: the review notes, the privacy policy and label, the store page, and rows 36 and 37 of the review matrix.

My view today, to be tested against item 5: **a later update**. The feature is worth having, but a refusal of the first version holds back everything else, and one of an update holds back only this.

### 16.8 What would make this fail

The switch leaks into an archive for TestFlight or the App Store (16.6 item 4 is the guard). A tester installs a library that does harm, because its name looked right (the sheet's name check is a help, not a wall). Too many popular libraries need a compiled part, so most presses end in a refusal; then the card should say so and the answer may be no.

**Records.** Section 3 item 3 and the status line point here. ADR-003 section 0 carries the matching rows. T-12844 builds it after T-12842.

Ines, CEO

## 17. The Gallery and Python (Ines, 2026-12-26, T-13268)

**What the Investors decided on December 26.** A person can install a widget someone else made, its Python included, and make it their own. This is the basis of the Gallery (10:52 AM)). Widgets can use Python, photos, links, 3D models and movement, with guards so that nothing unsafe is in a download (11:16 AM)).

**What stays.** Section 4's rule: Python that other people wrote and the Gallery carries never runs in the app's own process. The widgets we write and ship inside the app run as they do today. A project someone sends as a file follows #368: its code is shown first, and after Make It Mine and its warning it runs as the person's own code. Nothing from the public opens in the Gallery before Apple answers in writing (#274).

**Records.** The S3b rows of 13.1 and 14.2 say "not planned" or "a future build". It is planned now, and still has no date. 13.2's gate stands, except that its technical test is being decided again. How it will be built is a design for code that doesn't exist yet, so it is kept in the company's plans and isn't on the site: `ops/plans/gallery-python/where-it-runs.md`.

Ines, CEO
{% endraw %}

</div>
