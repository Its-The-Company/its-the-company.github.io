---
layout: "default"
title: "Should PyWidget add Rust, or any second language?"
section: "documents"
description: "Not as machine code. Rust is normally turned into machine code before it runs. iOS runs only signed machine code, and an ordinary App Store app can&#x27;t make more while it runs. The exception is for browser engines, in the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/languages-1224.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/languages-1224.md</code></span></div><h1>Should PyWidget add Rust, or any second language?</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-24, for Evan's question on #503 (c8045886234, 3:46 PM ET). Web pages were read that afternoon.
**[M]** = measured, by us or in our records. **[R]** = read, with its source. **[I]** = my own inference or estimate.

## Summary

1. **Recommendation: don't add Rust as a language people write in the app. Keep Python as the one language.**
2. **Can it be done?** Yes, but slowly. Other apps say they compile Rust on an iPhone. An app like ours can't run the result as machine code, so most of Rust's speed is lost.
3. **Speed.** I tested the same route on a Mac, with C standing in for Rust. It ran 3 to 31 times slower than normal compiled code. Against our Python it was from slightly slower to about 3 times faster.
4. **Our delays are mostly not Python's.** A tap on Dice takes about a second in our test builds, and Python is 0.03 to 0.11 s of it. In App Store builds such a tap takes 1.2 to 1.6 s, or 5.5 to 6.7 s if iOS must start PyWidget first, because it goes through the app. A new language wouldn't change either wait much.
5. **Work [I].** Rust: about 35 to 110 worker-days, and an app roughly 70 to 300 MB larger. JavaScript: about 20 to 55.
6. **App Review.** No rule we found names Rust or forbids it. It would still add risk: a second way to run code, a large compiler, and more to explain.
7. **What does help: compiled parts under Python.** People keep writing Python and the heavy work runs 30 to 40 times faster (measured on a Mac). numpy, Pillow and matplotlib are already planned for 1.1.
8. **If we ever add a second language, it should be JavaScript,** because many people know it and iOS already contains it. It wouldn't be much faster.
9. **Scope.** The approved mission says "Python-powered widgets". A second language needs the Investors' "approve" for new words.
10. **One question for the Investors:** stay with Python alone for 1.0, and look at JavaScript again after release if people ask for it?

## 1. Can Rust written on the phone run on the phone?

**Not as machine code.** Rust is normally turned into machine code before it runs. iOS runs only signed machine code, and an ordinary App Store app can't make more while it runs. The exception is for browser engines, in the EU and in Japan ([Apple, Japan](https://developer.apple.com/support/alternative-browser-engines-jp/)) [R]. PyWidget isn't a browser. WebKit's own engineers say apps that use Apple's JavaScript engine on iOS "never had JIT support" ([bug 265151](https://bugs.webkit.org/show_bug.cgi?id=265151)); a JIT is what makes machine code while running [R].

**The way round is WebAssembly.** The compiler writes a neutral format, and a small program inside the app reads it step by step. Two things must then be in the app: the Rust compiler and that reader.

- **The compiler is big.** Rust's own project doesn't offer a compiler that runs on iOS or as WebAssembly, only one that builds *for* them ([platform list](https://doc.rust-lang.org/nightly/rustc/platform-support.html)) [R]. On a desktop Linux it takes 435 MB, plus 148 MB for LLVM ([Arch](https://archlinux.org/packages/extra/x86_64/rust/)) [R].
- **An unofficial one exists.** rubrc runs the compiler in a browser: a 70 MB compressed download, 21 s to load, no outside libraries, and "not yet ready for general production use" ([rubrc](https://github.com/oligamiq/rubrc), 2.0.0-beta.3) [R].
- **An iPhone app does it.** Crabrix says "Compilation and program execution stay on device" and that version 1.1.2 is approved and in the App Store. A small project with three libraries took about 28 to 30 s to build on an iPhone 13 mini; one with 22 took 126 s ([Crabrix](https://github.com/sergii-ziborov/Crabrix)) [R]. These are its maker's words; we haven't tried it.
- **Another, Syntactic,** is listed at 299 MB ([a third-party listing](https://mwm.ai/apps/syntactic/6787757494)) [R]. Our whole app was 22 MB zipped on 11-30 (`pywidget/packages/sizes.tsv`) [M].

**Readers of WebAssembly** are small and free to use, so they aren't the obstacle [R]:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. Can Rust written on the phone run on the phone?, scrolls sideways" style="--tw:826px" markdown="1">

| Reader | Licence | Size, by its makers | Speed and upkeep |
|---|---|---|---|
| WasmKit 0.5.1 | MIT | 2.0 MB zipped tool | In Swift, iOS 18 and later, updated this month. Crabrix's is derived from it |
| wasm3 0.9.0 | MIT | about 64 KB | 11.8 times slower than machine code; little upkeep now |
| wasmi 2.0.6 | MIT or Apache-2.0 | 0.4 to 1.1 MB zipped tool | In Rust, updated this month |
| WAMR 2.4.6 | Apache-2.0 | about 59 KB | Updated in November |
| Pulley (Wasmtime 52) | Apache-2.0 | 12 MB zipped library | About 10 times slower than machine code; iOS is in its lowest support tier |

</div>


None of these sizes is from an iPhone, and they aren't counted alike. I found no memory figures.

**Compiling on a server** would work, but:
- It costs money. Compiler Explorer, a large public service, pays about $3,600 a month ([its author](https://xania.org/202608/how-compiler-explorer-runs-on-aws)) [R]. Ours would start far smaller [I], but any spending needs the Investors' "approve".
- People's code would leave the phone, and nothing would build offline.
- The phone would download a compiled program that nobody can read. That is the riskiest route under Apple's rules (section 6).

**A Rust-like language is not an honest answer.** Rhai is small and free, but its makers say it is "roughly 2-3x slower than Python 3", and it lacks much of what makes Rust Rust ([Rhai](https://rhai.rs/book/about/benchmarks.html)) [R]. It would be a new language that few people know.

## 2. The widget's own process

- iOS ends our widget's process at **30 MB** (`documents/app/animation-premade.md:109-112`) [M].
- About **23 MB** is free for us at rest on an iPhone 15 (`pywidget/docs/decisions/ADR-007-execution-architecture.md:38-50`) [M]. Our widget Countdown took about 9 MB of it cold and 11 to 15 MB warm [M].
- **A Rust compiler can't fit.** Building would have to happen in the app.
- **A small, already compiled module with a small reader might fit.** Nobody has shown it, and it would sit beside Python or replace it.
- **JavaScript would probably fit.** An empty JavaScript engine added about 2.4 MB on this Mac [M]. The app Scriptable runs JavaScript widgets with it, and warns about widget memory ([Scriptable](https://scriptable.app/docs/)) [R].

**In App Store builds today, no Python runs in the widget at all.** The app runs the script and saves the result, and the widget draws it (`documents/app/widget-python.md:154`). Running Python in the widget is built, but switching it on there is the Investors' decision. A second language would first run in the app too, so the widget's limit alone doesn't rule one out.

## 3. Speed

### What Python costs us today


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What Python costs us today, scrolls sideways" style="--tw:960px" markdown="1">

| What | Time | Where |
|---|---|---|
| Starting Python in the widget, small script | about 23 ms | Simulator, [`pywidget/docs/research/L3-runtime-spike.md`](../amper/l3-runtime-spike.html) [M] |
| Countdown's whole run on a real iPhone, 69 runs | 14 to 283 ms; the middle run took 15 ms | ADR-007 [M] |
| Dice's Python after a tap | 31 to 114 ms Simulator, 60 to 79 ms iPhone | `documents/app/widget-python.md:28, 800, 814` [M] |
| The same tap in a test build, touch to picture | 883 to 975 ms, of which our code is about 290 ms | Simulator, `documents/app/widget-buttons.md:651-667` [M] |

</div>


**Where people do wait:**
- **A tap that has to go through the app.** This is how App Store builds work now. A tap that runs a function takes 1.2 to 1.6 s, and 5.5 to 6.7 s if iOS must start PyWidget first (Simulators, `documents/app/widget-buttons.md:651-667` and `pywidget/docs/design/builder-next-and-again.md:20`) [M]. The second document says "each tap runs Python", but Dice's script is about 0.03 to 0.11 s. Most of the wait is starting PyWidget and handing over [I]; we haven't split it between iOS and our own code. When the widget runs the Python itself, the same kind of tap takes 0.75 to 0.98 s [M]. That switch would help more than a new language.
- **Fresh data.** iOS reruns a widget typically every 15 to 60 minutes (`pywidget/app-guide-04-limits.md:36`). No language changes that.
- **Scrolling the Gallery.** That was drawing, not Python (`documents/app/scrolling-smoothness.md`).
- **Hard chess is the one place where Python's own speed counts.** We cut its thinking time from 0.9 to 0.5 s so that it fits; in the busiest test position it then looked less far ahead once in five (`documents/app/widget-buttons.md:186-193`) [M]. A small compiled part would probably fix that [I]. It would have to be allowed in the widget, which is a decision of its own (section 4).

Large 3D models are heavy too, but we already read them in compiled Swift (`pywidget/docs/design/pattern-3d-model.md:130`). That is the same idea as section 4.

### My test today, on a Mac

**A Mac is not an iPhone.** Read the ratios, not the times. Machine: Apple M1, macOS 27.0.1, Python 3.15.0, and macOS's own JavaScript engine with its fast mode (JIT) switched off, as on an iPhone. The Mac was busy (load 35 to 39), so times moved by up to about two times. Each figure is the best in milliseconds over at least three rounds of nine tries. The compiled C was timed in rounds of its own, minutes apart. Every language gave the same answers. [M]


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: My test today, on a Mac, scrolls sideways" data-n="2 3" style="--tw:568px" markdown="1">

| Test | Python | JavaScript | WebAssembly | Compiled C |
|---|---|---|---|---|
| Many small function calls | 4.0 | 3.7 | 4.6 | 0.15 |
| A plain loop, 500,000 steps | 20.9 | 13.4 | 6.5 | 2.0 |
| Maths (Mandelbrot picture) | 21.4 | 11.2 | 9.2 | 0.49 |
| Finding primes in a list | 22.1 | 14.2 | 19.6 | 0.66 |
| Counting words in text | 18.3 | 25.3 | not tried | not tried |
| Reading and writing JSON | 8.3 | 3.0 | not tried | not tried |

</div>


- **WebAssembly:** 3 to 31 times slower than compiled C. Against Python, from 0.9 to 3.2 times as fast.
- **JavaScript:** 1.1 to 2.7 times as fast as Python in five tests, and slower in the text test.
- **Compiled C called from Python:** 43 times faster in the maths test, 33 times in the primes test. Each call costs about 0.25 microseconds, so a part must do a lot of work per call.

Limits of this test:
- The WebAssembly was made from C, not Rust, and Apple's engine ran it. Crabrix uses a different reader. I'd expect Rust to be close to C, because their machine code runs at nearly the same speed: 2.19 s against 2.10 s in one published test, where Python took 372 s ([Benchmarks Game, n-body](https://benchmarksgame-team.pages.debian.net/benchmarksgame/performance/nbody.html)) [R].
- I called C through Python's `ctypes`. The app has that removed, so a real part would be a signed module built into the app.

## 4. Compiled parts under Python

This is how the Python world gets its speed, and we have planned for it.

**What people gain:** `import numpy` works. It fails today, and it is the error we expect new users to meet first (`documents/app/import-errors.md:14-18`). They also get charts, pictures and fast tables. Compiled packages can't be added by users later. They must be inside the app Apple reviews.

**Order and cost.** ADR-003 sets the size limits; the work is my estimate.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. Compiled parts under Python, scrolls sideways" style="--tw:912px" markdown="1">

| Part | Written in | Size limit, zipped | Work [I] |
|---|---|---|---|
| 1. numpy | C | 7 MB | with Pillow, 5 to 8 tasks, 6 to 15 worker-days |
| 2. Pillow (pictures) | C | 3 MB | see above |
| 3. matplotlib (charts) | C++ and Python | 10 MB | 3 to 5 tasks, 4 to 8 worker-days |
| 4. A small part of our own, such as chess search | C or Rust | under 1 MB [I] | 2 to 4 worker-days each |

</div>


- **None of the first three is Rust.** Rust fits part 4, and packages such as pydantic-core and orjson. Its tools now support iPhone builds ([PyO3](https://pyo3.rs/latest/changelog.html), [maturin](https://raw.githubusercontent.com/PyO3/maturin/main/Changelog.md), [cibuildwheel](https://cibuildwheel.pypa.io/en/stable/platforms/)) [R].
- We found no ready-made iPhone builds on PyPI for the Rust-based packages we checked (cryptography, orjson, tokenizers, polars), so we'd build them. orjson says it "does not and will not support" iOS ([its page](https://pypi.org/pypi/orjson/3.13.0/json)) [R].
- **The limit:** the widget's own process will never carry packages (ADR-003). The app can use them for a widget, because the app runs the script there. If Python in the widget is switched on later, widgets that use numpy still go through the app. A small part of our own, such as chess, would need its own memory check and a change to that rule.

## 5. Other languages

Speed is against our Python, without a JIT. "Used by" is Stack Overflow's 2026 survey (14,099 answers) [R]. "AI writes it" is MciBench 2026. Work and risk are mine [I].


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 5. Other languages, scrolls sideways" style="--tw:1906px" markdown="1">

| Language | Runs on iOS? | In a widget? | Added size | Memory | Speed against Python | Used by | AI writes it (first try) | Work for us | Review risk |
|---|---|---|---|---|---|---|---|---|---|
| **Python** (today) | yes | yes; off in App Store builds | none | 9 to 15 MB in a widget [M] | 1 | 58.0% | 66.3% | none | known |
| **Python with compiled parts** | yes | no packages there | up to 20 MB | not measured | 30 to 40 times in heavy work [M] | 58.0% | 66.3% | small | low |
| **JavaScript** | yes, built into iOS | yes (Scriptable) | about 0 | 2.4 MB empty, on a Mac [M] | 0.7 to 2.7 [M] | 62.0% | 66.4% | large | low to medium |
| **Rust** | through WebAssembly | not shown | 70 to 300 MB [I] | not measured | 0.9 to 3.2 [M, from C] | 18.0% | 48.0% | very large | medium |
| **C** | through WebAssembly (a-Shell) | not shown | tens of MB [I] | not measured | 0.9 to 3.2 [M] | 21.8% | 50.4% | very large | medium |
| **Lua** | yes (Codea) | likely [I] | under 1 MB | small [I] | 0.9 to 2.6 [R] | 9.4% | no figure | large | low to medium |
| **Swift** | part of it, through SwiftScript, iOS 26 on | not shown | not known | not known | none published | 5.9% | no figure | very large | medium |
| **Ruby** | a small version, mruby [I] | likely [I] | about 1 MB [I] | not measured | 0.7 to 2.1 [R] | 5.8% | no figure | large | low to medium |
| **WebAssembly made elsewhere** | yes | not shown | under 2 MB [I] | not measured | 0.9 to 3.2 [M] | no figure | not written by hand | medium | high: nobody can read it |

</div>


Rust's size is a wide guess, because the sources count differently: 70 MB is a compressed download (rubrc) and 299 MB is a store listing (Syntactic).

**Is Rust growing? Yes, Evan is right.**
- Stack Overflow: 7% used it in 2021, 14.8% in 2025 and 18.0% in 2026. It is the most admired language, at 67.4% ([survey 2026](https://survey.stackoverflow.co/2026/technology/data)).
- [TIOBE](https://www.tiobe.com/tiobe-index/), December 2026: 9th, up from 17th a year ago. Python is 1st.
- [PYPL](https://raw.githubusercontent.com/pypl/pypl.github.io/master/PYPL/All.js) counts searches for tutorials. December 2026: Python 49.9%, Rust 2.3%. Rust had 2.9% a year ago; its share fell while Python's rose sharply.
- So Rust is growing among working programmers, and about a third as many people use it as Python.

**Does AI write Rust well?** The tests disagree. In [MciBench 2026](https://drops.dagstuhl.de/storage/00lipics/lipics-vol394-esem2026/LIPIcs.ESEM.2026.25/LIPIcs.ESEM.2026.25.pdf), an average of ten older models, Rust had the lowest first-try pass rate of eight languages, and Python and JavaScript were level at the top. In [SWE-bench Multilingual 2025](https://www.swebench.com/multilingual.html), Rust scored higher than JavaScript, on different tasks. The gaps shrink with stronger models. A Rust compiler's strict checks do help an AI find its mistakes, but here each check could take half a minute.

## 6. App Review

Apple's words, from our saved copy of the guidelines, "Last Updated: October 16, 2026" ([page](https://developer.apple.com/app-store/review/guidelines/)):

- **2.5.2:** Apps may not "download, install, or execute code which introduces or changes features or functionality of the app". "Educational apps designed to teach, develop, or allow students to test executable code may, in limited circumstances, download code provided that such code is not used for other purposes." They "must make the source code provided by the app completely viewable and editable by the user." Whether Apple would count PyWidget as one isn't settled.
- **4.7** allows "certain software that is not embedded in the binary, specifically HTML5 and JavaScript mini apps and mini games, streaming games, chatbots, and plug-ins". It brings duties, such as filtering and reporting. It is about software an app *offers*, not code a user types, so it is no special help to JavaScript here [I].
- **Developer licence 3.3.1(B):** "an Application may not download or install executable code. Interpreted code may be downloaded", on conditions ([licence](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/)).

The guidelines name neither Python, Rust nor WebAssembly. What follows is my reading [I]:


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 6. App Review, scrolls sideways" style="--tw:640px" markdown="1">

| Choice | Risk against today |
|---|---|
| Compiled parts built into the app | About the same. Apple reviews them with the app |
| JavaScript typed by the user, run by Apple's engine | A little higher: a second way to run code to explain |
| Rust compiled on the phone | Higher: a very large compiler, plus libraries to download |
| Rust compiled on our server | Highest: the phone downloads compiled code that nobody can read |

</div>


**Apps that run other languages on the phone** [R; I haven't checked each one's store page today]: [a-Shell](https://github.com/holzschu/a-shell) (Python, Lua, JavaScript, C and C++), [Pyto](https://pyto.app/) (Python, with C tools), [Pythonista](https://omz-software.com/pythonista/), [Scriptable](https://scriptable.app/docs/) (JavaScript), [Codea](https://codea.io/) (Lua), and Crabrix (Rust).

**It hasn't always gone smoothly.** Apple challenged [iSH](https://ish.app/app-store-removal) and [a-Shell](https://mjtsai.com/blog/2020/11/09/ish-and-a-shell-vs-the-app-store/) in 2020, and [a Pythonista update](https://mjtsai.com/blog/2023/04/25/pythonista-3-4-update-rejected) in 2023. Apple told a-Shell to remove its WebAssembly command, among others, then allowed the app after an appeal. All three cases were resolved. In 2026 [Replit went four months without an update](https://9to5mac.com/2026/05/15/iphone-vibe-coding-app-ships-first-update-in-four-months-after-app-store-review-issue/), and [Anything was removed twice](https://techcrunch.com/2026/04/14/how-vibe-coding-app-anything-is-rebuilding-after-getting-booted-from-the-app-store-twice/). So we shouldn't call PyWidget a "vibe-coding" app in the store.

## 7. What a second language would touch

Python isn't one part of the app. It is under nearly all of it. 284 of our Swift files mention Python [M, a word search on 12-24].


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 7. What a second language would touch, scrolls sideways" style="--tw:832px" markdown="1">

| Part | Today | A second language needs |
|---|---|---|
| Widget library | `pywidget_ui`, 7,955 lines of Python | The same library again, kept in step for ever |
| Running code | 18,000 lines of Python in the app's runtime, plus the Swift bridge | A second runner with its own limits, errors, input and data access |
| Editor | Colours, completion and error checks for Python only | New colours, completion and checks. Rust's usual helper is another large program |
| Builder | Turns designs into Python (`documents/app/builder-compiler.md`) | Either a second compiler, or files the Builder can't open as blocks |
| Edit with AI | Writes and checks Python | New instructions, checks and test runs for each language |
| Packages | Pure Python packages from Files | Another package system, or none |
| Gallery, exports, backup | 52 ready-made entries, built on Python | New examples and new file types |
| Documents | 67 of our app documents mention Python | A second version of the coder's guide |
| Tests | 423 Python test files, 117,538 lines, plus the app's own | A second set for everything above |

</div>


**Estimates [I].** One worker-day is one worker for one day, with its tests, second reading and merge.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 7. What a second language would touch, scrolls sideways" style="--tw:823px" markdown="1">

| Choice | Tasks | Worker-days | What drives it |
|---|---|---|---|
| (a) Rust in the app | 25 to 40 | 35 to 110 | Getting an unofficial compiler to run well; then everything in (b) |
| (b) JavaScript scripts, not in the Builder | 15 to 25 | 20 to 55 | The second widget library, runner and editor |
| (c) numpy and Pillow under Python | 5 to 8 | 6 to 15 | Building, signing, size and licences. No new screens |

</div>


**How I got there.** I counted tasks from the table above. In the last 21 days, app tasks with three or more commits took 1.27 days on average from first to last commit (half took under 0.31) [M]. That misses the work before the first commit, so I use the average as a floor. For JavaScript's ceiling I took Pages, a new part of about the same reach, planned at 7.5 weeks or about 52 days ([`ops/plans/T-4770-reestimate.md`](t-4770-reestimate.html)). Rust's ceiling is twice that, because it needs all of the JavaScript work and a compiler besides. These are wide guesses. Rust's is the weakest, because nobody here has tried the compiler.

**Effect on the release [I].** If this went in before 1.0 on the line that sets the date, JavaScript would move July 2027 by about 3 to 8 weeks, and Rust by about 5 to 16.

## 8. Is it in scope?

- **Today, no.** The approved mission is: "pywidget lets people make, run and use Python-powered widgets and other small services on iPhone and iPad: write Python, build with blocks, or pick one ready-made" (`creative/approved.md:76`; `CLAUDE.md:7`).
- A second language would need new words, and the mission is one of the things only the Investors can approve. The store page and the review notes, which begin "a Python IDE for iPhone and iPad", would change too.
- **Compiled parts under Python are in scope.** They need no new words and are already planned for 1.1.
- The release is likely July 2027. Every week spent on a second language comes out of the Builder, Pages and testing.

## 9. Recommendation

**Keep Python as the one language. Get speed from compiled parts underneath it: numpy, Pillow and matplotlib in 1.1, as planned, and a small part of our own (in C or Rust) only where a measurement shows Python is what's slow. Look at JavaScript again after release if people ask for it.**

**What would change this:**
- Many people asking for one language by name after release.
- Apple letting ordinary apps make machine code on the phone.
- An official Rust compiler that runs inside an app at a reasonable size.
- A widget or Page that Python makes slow and a compiled part can't fix.

**One question for the Investors:** shall we stay with Python alone for 1.0, and look at JavaScript after release if people ask? A yes changes nothing in today's plan. A no means approving new mission words and a later date.

## What is not proven

- Any of these speeds on an iPhone. My tests ran on a Mac, and most of the others on Simulators.
- Apple's own words that ordinary apps can't make machine code. We found it only for browsers; the EU part comes from search results, and two forum pages refused us.
- That WebAssembly runs in Apple's JavaScript engine inside an iPhone app or widget. WebKit said no in 2023. [Safari 18.4](https://webkit.org/blog/16574/webkit-features-in-safari-18-4/) changed that for Safari, and [one developer](https://github.com/natify-sh/py-wasmhost) reports it working in an app on iOS 26.
- Crabrix's and Syntactic's own claims, their memory use, and whether each app named here is in the store today.
- How a reviewer would treat a second language in *our* app. Section 6's risk column is my judgement.
- How well today's strongest AI models write each language.
- All the work estimates.

## More sources

- WebAssembly readers: [WasmKit](https://github.com/swiftwasm/WasmKit), [wasm3](https://github.com/wasm3/wasm3/blob/main/docs/Performance.md), [wasmi](https://github.com/wasmi-labs/wasmi), [WAMR](https://github.com/bytecodealliance/wasm-micro-runtime), [Pulley](https://docs.wasmtime.dev/examples-pulley.html).
- Lua: [size](https://www.lua.org/about.html); speed against Python from the Benchmarks Game and [this set](https://programming-language-benchmarks.vercel.app/lua-vs-python). Ruby: [speed](https://programming-language-benchmarks.vercel.app/python-vs-ruby). [mruby](https://github.com/mruby/mruby). [SwiftScript](https://github.com/Cocoanetics/SwiftScript).
- Compiled Python parts on iOS must each be a signed framework in the app: [PEP 730](https://peps.python.org/pep-0730/).
{% endraw %}

</div>
