---
layout: "default"
title: "AI pictures a person asks for in the app (T-9949)"
section: "documents"
description: "The ask. an Investor on #503 (c7756067198, 8:41 PM ET 12-15): &quot;investigate if AI-generated images can be wrapped into this functionality as well using the AI API of choice (or when AI is fully integrated inside)&quot;. His\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/ai-pictures.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 55 · Tue Dec 15</span><span><code>pywidget/docs/research/ai-pictures.md</code></span></div><h1>AI pictures a person asks for in the app (T-9949)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, Tuesday 2026-12-15, 10:44 PM to 10:55 PM ET; review fixes (Maren) 11:03 PM ET, words only, no new fetch.
Research only; nothing was built. This is a reading of public pages, not legal advice.

**The ask.** an Investor on #503 (c7756067198, 8:41 PM ET 12-15): "investigate if AI-generated images can be wrapped
into this functionality as well using the AI API of choice (or when AI is fully integrated inside)". His reading is in
`log/rulings.md` (2026-12-15 8:41 PM ET): a picture a person requests inside the app is not the company making AI
images, so the no-AI-images ban does not block the feature; anything paid or keyed stays with the Investors (gate 3).
"This functionality" is T-9948: a widget shows a picture fetched from a public https address, shrunk to the widget's
image limits and kept for the next redraw.

## The short answer

1. **The key the app already holds cannot make pictures.** Edit with AI uses the person's own Anthropic key, Pro only
   (`documents/app/ai-edit.md` lines 2 and 14; client `pywidget/ios/App/AIEdit/AnthropicEditClient.swift`). The bundled
   Anthropic API reference read today (the `claude-api` skill, model table cached 2026-10-06) lists text, tool-call,
   thinking and file outputs and no image-generation output or tool; Claude can draw a picture only by writing code
   (charts with matplotlib or pillow), which rule 6 already allows as code-drawn. So a "picture from AI" with a key
   means **a second key from a second provider**.
2. **Apple has a keyless route.** Apple's Image Playground framework has a programmatic `ImageCreator` (iOS 18.4 and
   later) that returns a `CGImage` from a text description and a style, with no key in the API [A1-A5]. It refuses to
   run while the app is in the background (`backgroundCreationForbidden`) [A3], so it can only run in the open app,
   never in the widget. **Where the picture is made (on the phone or on Apple's servers) is unread**: none of the five
   Apple pages says, and the `externalProvider` style's destination is unread too [A4]. So is any price.
3. **Every route lands in the same place in a widget:** generate in the app, save the result as a PNG in the widget's
   folder, and let the widget draw it like any other bitmap. The widget never calls an AI service.
4. **App Review treats this as user content.** Guideline 1.2 now names "AI content creation apps" and asks for a
   filter, a report route, blocking, and published contact details [<span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G1</span>]. Sending a prompt or a photo to a third-party
   AI needs clear disclosure and explicit permission [G2].
5. **The law already in force in the EU asks for a machine-readable mark on generated pictures** (AI Act Art. 50(2),
   in force for new systems since 2 August 2026) and, since 2 December 2026, bans putting on the market a system that
   can foreseeably make sexual pictures of real people or child abuse material without reliable safeguards (Art. 5(1)
   (ba), (bb), 1a) [E1-E4]. China requires visible and hidden labels and asks app stores to check them [C1]. Apple's
   route returns a bare `CGImage` with no file mark, and our widget path re-encodes any picture it must shrink or
   convert, which strips a provider's mark, so the app would have to add its own (section 3).
6. **Recommendation: option A** (Apple's Image Playground only, no key; no price seen on the pages read, an inference
   that it is free, not a reading) after 1.0's blocking work, with option B (a second provider's key) held until the
   provider pages below are read and the Investors decide on a demo key. A's odds depend on where Apple makes the
   picture, which is unread. Details and odds in "Options".

## Method and what I could not read

- Apple pages: fetched through `tools/fetch_cite.py --apple` under the Investors' standing <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> (#64 c6408282742),
  signed out, robots.txt first, 5 s apart, each saved with URL and date under `research/inbound/apple/` (five new
  pages, listed in Sources). The App Review Guidelines and the age-ratings page are the company's saved copies from
  2026-11-01 and 2026-10-26; I did not re-fetch them.
- Other sites: fetched one page at a time through `tools/fetch_cite.py` (the company's fetch tool; `terms_guard`
  checks the terms list and the live robots.txt before each request). Raw copies stay in my scratch folder, not the
  repository.
- **Rate slip, owned.** Some same-host requests went out under 5 s apart: Microsoft Learn 3, cloud.google.com 3, the
  EU AI Act Service Desk 2, ai.google.dev 5. Cause: `terms_guard.crawl_slot` waits only when a site's robots.txt names
  a Crawl-delay (the Apple 5 s gap is separate), and my one-page-per-run loop slept about 1 s between runs. Times:
  learn.microsoft.com 10:47 PM ET; cloud.google.com 10:47 PM ET (two refused at the redirect);
  ai-act-service-desk.ec.europa.eu 10:48 PM ET; ai.google.dev 10:46 PM ET (all five refused at the redirect). This
  breaks the task's polite-rate line. One page each, no crawling; logged here for the Operator. A non-Apple 5 s floor
  in `crawl_slot` would stop this happening again (proposal, not made).
- **Read the terms first, then stopped where they forbid bots:**
  - OpenAI: its Terms of Use cover "associated software applications and websites" and forbid "Automatically or
    programmatically extract data or Output" [<span title="The rule that decides whether an idea gets two blind graders now, waits (park), or stops.">T1</span>]. OpenAI's API docs, image guide, prices and usage policies:
    **unread**. The GPT-image facts below come from Microsoft's Azure documentation [M1-M3], not from OpenAI.
  - Stability AI: its terms cover the API "and our websites" and forbid access "through automated or non-human means
    (such as through a bot or script)" [T2]. Docs and prices: **unread**.
  - Black Forest Labs (FLUX): its terms cover bfl.ai and forbid "any automated means, such as robots, spiders,
    crawlers, scrapers" [T3]. Docs and prices: **unread**.
  - Google: its terms forbid automated access only "in violation of the machine-readable instructions on our web
    pages (for example, robots.txt files ...)" [T4], so I went on. But every ai.google.dev page I asked for (Gemini
    image generation, Imagen, pricing, Gemini API terms, safety settings) redirects to aistudio.google.com, and two
    cloud.google.com Vertex image pages redirect to docs.cloud.google.com; the guard refused both redirects (new host,
    terms not cleared). **Refused, so unread**, and I did not go around the refusal. The Vertex AI price page itself
    loaded [V1].
  - California: the code chapter for the AI Transparency Act (Business and Professions Code, Division 8, Chapter 25)
    on leginfo.legislature.ca.gov answered **HTTP 403**; not retried. California's duties are **unread** here.
  - Apple's list of devices that support Apple Intelligence sits on support.apple.com, which is on the company's
    terms-refusal list: **unread**. I use Apple's own words, "devices that support the capability" [A1].
- **Instructions in fetched text:** none of the pages read asked the company to do anything.

## 1. Services that could make a picture with the person's own key


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. Services that could make a picture with the person&#x27;s own key, scrolls sideways" style="--tw:1577px" markdown="1">

| Service | What I could read | Output, as published | Price, as published | Key and age |
|---|---|---|---|---|
| **Apple Image Playground** (`ImageCreator`) | [A1-A5], read 2026-12-15 10:44 PM ET | A `CGImage` [A5]; one or more images per request (`limit`) [A1]. Styles: animation, illustration, sketch, emoji, any, and `externalProvider` ("a style provided by an external provider"; what it routes to is unread) [A4] | No price on the pages read; the API takes no key (`init() async throws`) [A1] | No key. Where generation runs (phone or server) is unread. Runs only "on devices that support the capability" [A1]; `notSupported` and `unavailable` errors otherwise [A3]. Availability metadata: "iOS: 18.4.0 - 27.0.0" [A1] |
| **OpenAI GPT-image models** (via OpenAI directly) | Terms only [T1]; everything else unread | Unread at OpenAI | Unread | OpenAI's individual terms: "at least 13 years old ... If you are under 18 you must have your parent or legal guardian's permission" [T1]; its APIs fall under separate Business Terms (unread) [T1] |
| **Same models via Microsoft Azure OpenAI** | [M1-M3], read 10:47 PM ET | GPT-image-1 series: 1024x1024, 1024x1536, 1536x1024; "outputs images only in base64 (no URL option)"; 1 to 10 images a request; `output_format` png (and JPEG compression option) [M1]. Newer GPT-Image-2/2.5: custom sizes, "total pixels 655,360-8,294,400" [M1]. Page last updated 2026-04-17 | Unread (Azure price page not fetched) | Azure resource key; GPT-image-1 and 1.5 are "Limited access preview" [M1]. Every image carries a signed C2PA manifest with "description": "AI Generated Image" [M2] |
| **Google Imagen and Gemini image models** (Gemini API, AI Studio key) | Refused (redirect), unread | Unread | Unread | Unread |
| **Same models via Google Cloud Vertex AI** | Price page only [V1], read 10:47 PM ET | Gemini 3.1 Flash Image output "747 tokens ($0.045) for 512 (roughly 0.25MP), 1120 tokens ($0.067) for 1K"; Gemini 3 Pro Image "1120 tokens ($0.134) for 1K and 2K"; Gemini 3.1 Flash-Lite Image "$0.034 for 1K" [V1] | Imagen 4 $0.04, Imagen 4 Fast $0.02, Imagen 4 Ultra $0.06 per image [V1] | These are **Google Cloud** prices: a project, billing and cloud credentials, not the AI Studio key a person would paste in. The AI Studio prices are unread |
| **Stability AI** | Terms only [T2] | Unread | Unread | "You must be at least 18 years old" [T2]. Output: "you own the Output (to the extent permitted by applicable law)" [T2] |
| **Black Forest Labs FLUX** | Terms only [T3] | Unread | Unread | "You must be 18 years of age or older to use the Services" [T3] |

</div>


**Terms on showing results.** OpenAI's individual terms assign Output to the user ("you ... own the Output") and
forbid "Represent that Output was human-generated when it was not" [T1]; Stability assigns Output to the user [T2];
BFL may remove Output that breaks its Usage Policy, which names non-consensual intimate imagery and impersonation [T3];
Google's Generative AI Prohibited Use Policy (last modified 2024-12-17, an update announced for 2027-01-05) bars
child sexual abuse material, non-consensual intimate imagery, sexually explicit content "created for the purpose of
pornography", and impersonating a person "without explicit disclosure, in order to deceive" [T5]. With the person's own
key, the person is the provider's customer and bound by these; the app has to make it easy to keep them (a visible
"made with AI" label on export keeps OpenAI's line).

## 2. App Store Review Guidelines and age rating

Guidelines copy saved 2026-11-01 8:50 AM ET, page "Last Updated: October 16, 2026" [G0].

- **1.2 User-Generated Content** [G1]: "Apps that enable users to create, generate, upload, share, or otherwise
  contribute content ... This includes social media, user-generated content platforms, and AI content creation apps.
  To prevent abuse, such apps must include: A method for filtering objectionable material from being posted to the
  app; A mechanism to report offensive content and timely responses to concerns; The ability to block abusive users
  from the service; Published contact information". Mapping for a picture that stays on the person's phone:
  - Filter: a prompt check before sending, plus the provider's or Apple's own filter (section 4).
  - Report: a "Report this picture" action that opens a message to the published contact; nothing is sent without
    the person's tap.
  - Block: there are no other users to block while pictures stay private. Say so in the review notes.
  - Contact: the support address the app already publishes.
  - **AI pictures must never reach the public pixel canvas or any shared space.** If they did, the canvas's
    user-content duties and age row 2 ([`pywidget/docs/release/submission-answers.md`](submission-answers.html)) would apply to them as well.
- **1.1.4** overtly sexual material and **5.2.1** protected third-party material apply to anything the app shows [G0].
- **5.1.2(i)** [G2]: "You must clearly disclose where personal data will be shared with third parties, including with
  third-party AI, and obtain explicit permission before doing so." A prompt, and above all a source photo, sent to
  OpenAI or Google is that. Edit with AI's treatment (nothing goes until Send, the key stays in the Keychain, requests
  go straight to the provider) is the pattern to copy, plus a one-time consent screen naming the provider.
- **Age rating.** The saved definitions page (2026-10-26) has no AI-specific descriptor; its user-content rows are
  about content "broadly distributed" and social feeds [G3]. With private pictures, the 4+ reading holds on that page.
  Against it: the providers' own minimum ages (OpenAI 13 with a parent under 18; Stability and BFL 18) [T1-T3]. A keyed
  option is for people who already hold such a key, which the person, not the app, signed up for. Apple's route has
  no such minimum on the pages read (where it runs is unread; see section 1).
- **App Review needs to try it.** A keyed option needs a working demo key in the review notes, which means a sign-up
  and spend: the Investors' call (gate 3).

## 3. Labelling and safety laws, at the level a decision needs

**EU AI Act** (text as consolidated on the Commission's AI Act Service Desk, "EUR-Lex consolidated version ... as at 27
July 2026", with the Digital Omnibus changes marked) [E1-E4]:

- Art. 50(2): "Providers of AI systems, including general-purpose AI systems, generating synthetic audio, image, video
  or text content, shall ensure that the outputs of the AI system are marked in a machine-readable format and
  detectable as artificially generated or manipulated" [E1].
- Who is the "provider" here: the model maker is, for its model. My reading is that an app offering picture
  generation under its own name may count as the provider of an AI system too, even when the model is someone else's.
  That is a reading, not legal advice; it is the point a lawyer would settle.
- Dates: the regulation "shall apply from 2 August 2026" and Chapter IV (Art. 50) is not among the later dates [E2];
  systems already on the market before 2 August 2026 had until 2 December 2026 to meet 50(2) (Art. 111(4), added by
  the Omnibus) [E3]. pywidget is not yet on the market, so 50(2) applies from its launch.
- Art. 50(4): deployers of a system making a "deep fake" must disclose it; for "evidently artistic, creative,
  satirical, fictional" work the duty is limited to disclosing it "in an appropriate manner that does not hamper the
  display" [E1]. Whether a person's own non-professional use is outside the Act is not on the pages read.
- Art. 50(5): the information must be given "at the latest at the time of the first interaction or exposure" [E1].
- Art. 5(1)(ba) and (bb), in force since 2 December 2026 [E2]: a ban on placing on the market a system that makes
  realistic sexual images of an identifiable person without consent, or child sexual abuse material. Art. 5(1a): this
  covers a system whose functions make such output "a reasonably foreseeable and reproducible outcome" and that "does
  not have reasonable and adequate technical safety measures and other safeguards to reliably prevent" it [E4]. **This
  is why the app needs its own filter for a keyed option**: a key owner can have the provider's filter loosened
  (section 4).

**China** (if the app or the feature is offered in mainland China; the company has no recorded storefront decision I
could find): the Measures for Labelling AI-Generated Synthetic Content, in force since 1 September 2025 [C1]. Art. 4:
a visible label "在图片的适当位置添加显著的提示标识" (a prominent label at a suitable place in the picture), also in
downloaded or exported files. Art. 5: a hidden label in the file metadata with the content's nature, the provider's
name or code, and a content number. Art. 7: app stores must ask at review whether an app offers AI generation and
check its labelling material. Art. 9: an unlabelled copy only after the user agreement sets the user's duties, with
logs kept at least six months. Art. 10: no one may remove or alter labels or offer tools to do so. The Measures rest on
the Interim Measures for Generative AI Services (named in Art. 1), whose filing duties for an app are unread. Simplest
course: leave the feature out of the China storefront.

**California**: unread (leginfo 403, above). The AI Transparency Act should be read before any keyed option ships in
the US; I give no thresholds or dates from memory.

**What the laws ask of our widget path.** The widget only draws PNGs of at most 1.5 million pixels and 1 MiB per file
(`pywidget/ios/Shared/TreeNodes.swift` `TreeBitmapFile`, lines 577-584). Both limits are marked provisional in the
code (ours, not Apple's; the extension's memory ceiling is unpublished), so they may change. A 1024x1024 picture
(1,048,576 pixels) is under the pixel <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>, so size alone does not force a re-encode. A picture is re-encoded only when
it breaks a limit or is not a PNG: Azure's 1536x1024 and 1024x1536 sizes (1,572,864 pixels) and the newer custom
sizes above 1.5 M pixels; a JPEG output; or a PNG over 1 MiB (whether a 1024x1024 PNG from a provider exceeds 1 MiB
is unmeasured). A PNG within both limits could be saved byte for byte, which should keep an embedded mark (unchecked).
A re-encode drops Azure's C2PA manifest [M2]; whether Google's watermark survives is unread. Apple's `ImageCreator`
returns a `CGImage` [A5], not a file, so the app writes the PNG itself and any file mark is ours to add. So the app
would add its own: a machine-readable mark in each saved file's metadata (which standard to use is unread), a visible
"AI" badge in the app where the picture is chosen, and the label on export and share.

## 4. Content filters: what the services give and what the app adds

- **Azure OpenAI** [M3]: classifiers for "four categories (hate, sexual, violence, and self-harm) across four severity
  levels"; the system "runs both the prompt and completion"; there is a default filter, but "If your use case was
  approved for modified content filters ... You can choose to turn filtering partially or fully off". So with the
  person's own key the app cannot count on the provider's filter being on.
- **Azure image APIs** [M1]: "If the service recognizes your prompt as harmful content, it doesn't generate an image",
  with a content-filter error to show the person.
- **Google**: safety-settings page refused, unread. The Prohibited Use Policy [T5] lists what is barred.
- **Apple ImageCreator** [A3]: the errors read include `conceptsRequirePersonIdentity` ("a source image containing a
  person's face needs to be added") and `faceInImageTooSmall`, which suggests people are drawn only from a photo the
  person supplies. Apple's filtering is not described on the pages read, so I give it no credit.
- **The app would add**, for any option: a prompt check before sending (names of real people with sexual terms,
  minors with any sexual term, the 1.1 categories); the provider's refusal shown as plain words; a Report action; no
  public sharing; the visible and machine-readable labels; for a keyed option, the consent screen of 5.1.2(i). Rule 1
  and Commandment 13: this code is App-Review-facing, so it gets its own review and tests.

## 5. How it fits a widget

- **Generate in the app, never in the widget extension.** `ImageCreator` returns `backgroundCreationForbidden` when
  "the app is hidden or in the background" [A3], and the widget extension is a background process. A provider call
  from the widget would spend the person's money on every refresh (a widget gets about 40 to 70 refreshes a day,
  [`pywidget/docs/research/L2-refresh-budget.md`](l2-refresh-budget.html) line 15), put the key in the extension, and fight its memory (about
  30 MB on the one iPhone measured, `documents/app/widget-python.md` line 285).
- **Save it as a picture the widget draws.** The app writes the result as a PNG into the widget's App Group folder;
  the widget draws it through the existing bitmap path, within 1.5 million pixels and 1 MiB per file, and all bitmaps
  in one widget share a smaller decoded budget (`TreeNodes.swift` lines 577-591). T-9948's "kept for the next redraw"
  store is the same shape: a file the widget reads, with a placeholder on failure.
- **Refresh = a person's tap.** A new picture is made when the person taps Generate in the app (or a widget button
  that opens the app). No timed regeneration: it costs money on a key, and Apple's route cannot run unseen.
- **Builder.** An Image block's source could be "Made with AI" beside "From a web address", opening a sheet in the
  app; Python code would read the saved file like any bitmap. A design question for Maren and Pernille, not decided.

## 6. Rule 6 still binds the company

The Investors' reading <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> the ban for pictures a person makes in the app. It does not lift it for the company's own
material: no generated picture in screenshots, the site, marketing, the decision card or reports. Testing raises a
real question: a worker running real generation to test the feature is the company making AI pictures, yet rule 1
forbids shipping untested work. Three ways, for the Investors to choose: (a) tests use a stand-in generator that
returns a code-drawn picture (as `AIEditFakeAnswer.swift` stands in for Claude's answers) and a person, not a worker,
checks real generation on a device; (b) the Investors extend their reading to let workers run real generation in tests
without keeping or publishing the output; (c) both.

## 7. Options for the Investors

Odds and effort are my judgment from the readings above, not measurements.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 7. Options for the Investors, scrolls sideways" data-n="1" style="--tw:1000px" markdown="1">

| | What | Costs | Odds and risks |
|---|---|---|---|
| **A** | Apple Image Playground only: a "Made with AI" source for a widget's picture, made in the app on supported devices, saved as a PNG the widget draws. No key and no company but Apple named (where Apple makes the picture, and where the `externalProvider` style sends it, are unread); no price on the pages read (free is an inference, unread) | No money that the pages show. About a week of engineering and review after 1.0's blocking work (my estimate), plus the labels, prompt check, Report action and review notes | Odds depend on where Apple makes the picture, which is unread. If it stays on the phone: good odds (my guess, about 8 in 10), since 1.2 is answered for private pictures and 5.1.2(i) has nothing to disclose. If prompts or photos leave the phone (Apple's servers, or the `externalProvider` style, whose destination is unread): lower (my guess, about 6 in 10), since the app must then disclose that and ask first, as for B. Leaving out the `externalProvider` style removes one unknown. A person should read where it runs before build. Limits: supported devices only, iOS 18.4+, Apple's styles only |
| **B** | A second key from a provider the person chooses (OpenAI or Google first), beside Apple's route | Investor decisions before any build: which providers, and a demo key for App Review (sign-up and spend, gate 3). About three weeks (my estimate): consent screen, filter, labels and marking, per-provider clients, tests. Provider docs, prices and Google's terms still to be read by a person, since the sites bar bots or refused | Lower odds (my guess, about 5 in 10 on first review) and ongoing work: providers change models and prices, the EU and China duties fall on us as the app's maker, and the person's key may have filters loosened |
| **C** | Defer: record the findings, decide after 1.0 ships | Nothing now | No risk now; the Investor ask waits |

</div>


**Recommendation: A, after 1.0's crash, data-loss and App Review work, with B held.** A gives people AI pictures in
their widgets with no key and no company but Apple named (no price on the pages read; whether data leaves the phone is
unread and must be read before build), and it fits the widget path T-9948 is building. B should wait until a person has read OpenAI's and Google's own developer pages and terms and the
Investors have decided the demo key and the test question in section 6.

**Questions on the card:** choose A, B or C; how real generation gets tested (section 6); whether the feature (and the
app) goes to the China storefront.

The decision card was posted as issue #547 on 12-15 and corrected twice after review (11:02 PM and 11:06 PM ET, by the
Operator). #547 is its record; no copy is kept in the repository.

## Sources

Apple pages saved under `research/inbound/apple/developer.apple.com/`, fetched 2026-12-15 for T-9949:

- [A1] https://developer.apple.com/documentation/imageplayground/imagecreator.md, 10:44:17 PM ET, `documentation_imageplayground_imagecreator.md-9ffbfbd9.html`
- [A2] https://developer.apple.com/documentation/imageplayground.md, 10:44:25 PM ET, `documentation_imageplayground.md-da8fcd12.html`
- [A3] https://developer.apple.com/documentation/imageplayground/imagecreator/error.md, 10:44:30 PM ET, `documentation_imageplayground_imagecreator_error.md-8789ee82.html`
- [A4] https://developer.apple.com/documentation/imageplayground/imageplaygroundstyle.md, 10:44:35 PM ET, `documentation_imageplayground_imageplaygroundstyle.md-3186ddca.html`
- [A5] https://developer.apple.com/documentation/imageplayground/imagecreator/createdimage.md, 10:44:41 PM ET, `documentation_imageplayground_imagecreator_createdimage.md-9fda2a7a.html`
- [G0, G1, G2] https://developer.apple.com/app-store/review/guidelines/, the company's copy of 2026-11-01 8:50 AM ET (T-0845), `(email withheld)`; 1.2 [G1], 5.1.2(i) [G2]
- [G3] https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions, the company's copy of 2026-10-26 1:17 AM ET (T-0132)

Local, not a public page: the bundled `claude-api` skill (Claude Code bundled skills 2.1.307, model table cached
2026-10-06), read 2026-12-15 about 10:49 PM ET, for "the Anthropic API returns no generated pictures".

Other pages, read 2026-12-15 through `tools/fetch_cite.py`:

- [T1] https://openai.com/policies/terms-of-use/ (published and effective January 1, 2026), about 10:45 PM ET
- [T2] https://stability.ai/terms-of-use (effective July 31, 2025), about 10:45 PM ET
- [T3] https://bfl.ai/legal/terms-of-service (last revised August 1, 2026), about 10:45 PM ET
- [T4] https://policies.google.com/terms?hl=en-US, about 10:45 PM ET
- [T5] https://policies.google.com/terms/generative-ai/use-policy (last modified December 17, 2024), 10:46 PM ET
- [V1] https://cloud.google.com/vertex-ai/generative-ai/pricing, 10:47 PM ET
- [M1] https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/dall-e (last updated 2026-04-17), 10:47 PM ET
- [M2] https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/content-credentials (last updated 2026-02-27), 10:47 PM ET
- [M3] https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/content-filter (last updated 2026-08-04), 10:47 PM ET
- Microsoft's terms of use, https://www.microsoft.com/en-us/legal/terms-of-use, 10:47 PM ET: the scraping ban covers "the AI services", not the documentation
- [E1] https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50, 10:48 PM ET
- [E2] https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113, 10:48 PM ET
- [E3] https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111, 10:52 PM ET
- [E4] https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5, about 10:49 PM ET
- Europa reuse notice, https://commission.europa.eu/legal-notice_en, 10:48 PM ET (EU content under CC BY 4.0)
- [C1] https://www.cac.gov.cn/2025-03/14/c_1743654684782215.htm (CAC notice of 2025-03-14, Measures dated 2025-03-07), 10:48 PM ET

Refused or unread: ai.google.dev image generation, Imagen, pricing, terms and safety settings (redirect to
aistudio.google.com refused); cloud.google.com Vertex image overview and responsible-AI pages (redirect to
docs.cloud.google.com refused); leginfo.legislature.ca.gov (HTTP 403); OpenAI, Stability and BFL docs and prices
(their terms bar bots); support.apple.com (company terms list).
{% endraw %}

</div>
