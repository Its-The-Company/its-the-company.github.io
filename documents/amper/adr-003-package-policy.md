---
layout: "default"
title: "ADR-003: Package policy. What Python packages ship in v1, how native wheels are built, and the Day 10 go/no-go"
section: "documents"
description: "It is the one place that lists what Python code ships inside the app beyond CPython and the cut stdlib, with a licence and a size for each name, and the rule that decides whether a native package is in v1. It does not\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/build-plan/decisions/' | relative_url }}">← Decisions</a><a href="{{ '/documents/amper/adr-003-package-policy.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Decision</span><span>Day 5 · Mon Oct 26</span><span><code>pywidget/docs/decisions/ADR-003-package-policy.md</code></span></div><h1>ADR-003: Package policy. What Python packages ship in v1, how native wheels are built, and the Day 10 go/no-go</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
- Status: **framed by the <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span>, author's sections pending** (Ines, 2026-10-26 8:03 PM ET, T-0218). Sections 0-1 and the chair line are the ruling on what this ADR covers and the pass rule for native packages. Sections 2-4 are Pernille's (T-0242, due 2026-10-28 11:59 PM ET), then Odalys's independent review (T-0244), then a chair line that accepts them. Plan row 6 (ops/plans/pywidget/plan.md) put this ADR on Day 6 (2026-10-27) with no author named; it is written a day late because no one owned it, and that is the chair's miss, not the runtime engineer's.
- Reviewed 2026-10-26 8:28 PM ET (Odalys, T-0244): [`../reviews/ADR-003-review-odalys.md`](adr-003-review-odalys.html). 2 blockers (B1: #77's "nothing run from inside an extracted archive" rules out sdist builds, and the build toolchain is outside the manifest, T-0280; B2: no line owns the app-side package stage s1 item 3 needs, T-0281), 5 should-fix, 7 low. Pure-set pins, PyPI hashes, RECORDs and sizes.tsv reproduced, n = 8.
- Chair-ruled 2026-10-26 8:34 PM ET (Ines, T-0281; chair line at the end): s2 and s4's table form accepted with changes; s3 waits on T-0280 and #77. B2 assigned (T-0285 Pernille, T-0286 Idris, by 2026-10-30). certifi (i) granted with four conditions; one size measure; Day 10 gate stated for A1, A2 and no answer by 2026-10-29 12:00 PM. s1 items 1 and 4 read with that line's corrections ("cp315 or abi3"; "compressed" is the zip -9 .app delta).
- Chair-ruled 2026-10-27 6:32 AM ET (Ines, T-0413; chair line at the end): S3 condition 1 stands (path (a)). No build leaves the Mac without the generated Acknowledgements files in the app and on a screen. The files ship by Day 10 (T-0417, T-0412), the plain screen by Day 12 (T-0418), and the Day 13 TestFlight ask waits on both.
- Chair-ruled 2026-10-31 1:16 PM ET (Ines, T-0345; chair line at the end): corrects T-0413 item 2. `Doc/license.rst` has no HACL section. HACL*'s notice is the MIT header of `Hacl_Hash_SHA2.c` lines 1-23, with two rows for the krml headers. The incorporated-software list in `Doc/license.rst` must be covered before any TestFlight build (T-0903).
- Chair-ruled 2026-12-24 4:57 PM ET (Ines, T-12842; chair line at the end): numpy and Pillow may come from the projects' own PyPI wheels, pinned (over s1 item 1 and s3.3's P3, for these two only); numpy's release candidate for development and internal test builds only; five licence texts allowed, three of them for one named part each (corrected 5:10 PM and 5:22 PM ET), and a condition on Pillow's two built-in fonts; neither is run until the Investors answer #646. Added 5:02 PM ET (T-12843): the six pure-Python libraries wait for the same answer before the app runs them.
- Numbering: reserved for packages by plan row 6, ADR-001 3.1 C1 and ADR-006 line 5 ("ADR-003 must agree with section 3 below"). It does.
- Inputs: ADR-001 3.1 C1 and its Revised row (native packages only if "prebuilt iOS wheels working by Day 10"; CPython 3.15.1, wheels cp315 or abi3 built here with cibuildwheel; iOS 18.0 floor); L13-packages.md s1-s8 (Odalys); the stdlib cut, [`../research/stdlib-manifest.md`](stdlib-manifest.html) chair ruling (c045aa9d, 2026-10-25 9:09 PM); ADR-006 s3 (bundled set only in v1.0), s9.5 (build-time downloads), s11 (Install from file), s12 (online pip); ADR-007 s4 (option (b): the extension links no Python, so it gets no packages).

## 0. What this ADR is, and what it is not

It is the one place that lists what Python code ships inside the app beyond CPython and the cut stdlib, with a licence and a size for each name, and the rule that decides whether a native package is in v1. It does **not** re-decide anything ruled elsewhere; it cites those rulings:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 0. What this ADR is, and what it is not, scrolls sideways" style="--tw:960px" markdown="1">

| Question | Ruled in | Ruling |
| --- | --- | --- |
| Standard library contents | stdlib-manifest.md chair ruling, c045aa9d | 29 strips; `profiling.sampling` stripped, not `profiling`; `import_breaks` pinned; `_zstd`, `_ssl`, `_hashlib`, `multiprocessing`, `unittest`, `doctest` ship |
| Where packages run | ADR-007 s4 | app process only; the widget extension links neither Python.framework nor the stdlib, so no package reaches it |
| Any install in v1.0 | ADR-006 s3 item 1 | the bundled set, and since 2026-12-10 Install from file (next row); no online install of any kind in an App Store build. Debug and internal test builds: the "Online pip" row |
| Compiled packages in 1.0 (added 2026-12-24, Ines, T-12844) | Investors, an Investor #503 c8046872250, 4:29 PM ET 12-24 (`log/rulings.md`) | "numpy and Pillow should be in 1.0, if this doesn't add a considerable amount of work." So both move from 1.1 into 1.0, built into the app (T-12842; our estimate 5 to 8 tasks, and the Investors are told if the first iPhone build of numpy proves much harder). matplotlib is next (T-12845), its size measured before it goes in; pandas is measured after that. The company's choice, not the ruling: Beautiful Soup and python-dateutil, pure Python, also in 1.0 (T-12843) |
| Install from file | ADR-006 s3 item 2, s11 | ~~v1 stretch under row 37's eight conditions, condition (b) met, (a) open until Day 13 (2026-11-03); misses Day 13 -> 1.1 with no further ruling~~ (struck 2026-12-10, Ines: install from file is in 1.0, pure-Python .whl or zip picked from Files in Settings > Packages, nothing downloaded, compiled refused; shipped by T-4192; chair's dated line in plan.md, T-6422, which supersedes the 11-04 line) |
| Online pip (install by name) | ADR-006 s16 (2026-12-24, T-12844), over s10, s12, s12.6 | ~~not v1, not a v1 stretch; first 1.1 candidate after the bundled set, under s9.4's conditions~~ built after numpy and Pillow for Debug builds only, under every condition of s9.4 and s12.6; in no TestFlight build until the Investors answer a card with the first real install's result; absent from every App Store archive until they answer another, before the first submission, on whether the first public version has it |
| Build-time downloads | ADR-006 s9.5 | pinned sdists and wheels by predictable `files.pythonhosted.org` URL and sha256 through `tools/terms_guard.py`; never `pip download` against `/simple/` |
| Licences allowed | L13 s3 (c); Commandments 4-5 | MIT, BSD, Apache-2.0, PSF, HPND, ISC; no GPL or LGPL; every shipped package gets a log/assets.md row and a line on the Acknowledgements screen (T-0042). Added 2026-10-26 8:34 PM (chair line, T-0281): MPL-2.0 for certifi only, unmodified and as source, under four conditions; named permissive families for linked libraries and unmodified fonts per that line's S4 list; unknown ids refused |

</div>


### 0.1 Licence families (the chair line's S4 list, copied by Pernille, T-0285, 2026-10-26 8:48 PM ET)

This is the table `tools/pkg_stage.py` enforces (`FAMILIES`). An id maps to a family; an id not in this table is refused (exit 3) and comes to the chair. An SPDX `WITH` exception, or a mixed AND/OR expression with brackets, is refused the same way. Any GPL or LGPL id anywhere fails the package.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 0.1 Licence families (the chair line&#x27;s S4 list, copied by Pernille, T-0285…, scrolls sideways" style="--tw:1201px" markdown="1">

| SPDX id(s) | Family | Allowed for | Source of the rule |
| --- | --- | --- | --- |
| MIT, MIT-0 | MIT | any package, file or linked library | L13 s3 (c) |
| BSD-2-Clause, BSD-3-Clause | BSD | the same | L13 s3 (c) |
| Apache-2.0 | Apache-2.0 | the same | L13 s3 (c) |
| PSF-2.0, Python-2.0 | PSF | the same | L13 s3 (c) |
| HPND, MIT-CMU | HPND | the same; MIT-CMU matched by id, not by a text search | L13 s3 (c); S4 |
| ISC | ISC | the same | L13 s3 (c) |
| Zlib; Libpng, libpng-2.0; IJG; libtiff; FTL | zlib, libpng, IJG, libtiff, FTL | linked C libraries (FreeType under the FTL only, never its GPLv2 option) | S4, each only after its text is read in the pinned sdist and cited in `recipes/<name>/LICENSES.tsv` |
| Qhull | Qhull | linked C library, attribution | S4; s3.5 |
| Bitstream-Vera, OFL-1.1 | font | unmodified fonts inside matplotlib's `mpl-data`, for the user's own plots; never our UI, icon, screenshots or site; a log/assets.md row each | S4 |
| MPL-2.0 | MPL-2.0 | **certifi only**, unmodified, as source, under S3's four conditions | S3 |
| 0BSD | 0BSD | any package, file or linked library | Chair line 2026-12-24, ruling 3 |
| CC0-1.0 | CC0-1.0 | code only, never art, fonts or sound; nothing relied on about patents | The same |
| Unicode-3.0 | Unicode | **icalendar's `icalendar/timezone/windows_to_olson.py` only**, whole notice printed from CLDR's own `LICENSE`; Unicode's name never used to promote the app | Chair line 2026-12-24 6:09 PM ET (T-12843), ruling 1 |
| LicenseRef-Berkeley-1986 (our own name for the notice) | Berkeley | **libtiff's `tif_lzw.c` inside Pillow only**; the whole notice printed, and "Includes software developed by the University of California, Berkeley." in the app and in every text that promotes it | Ines, 2026-12-25 2:25 AM ET (T-12842), answer 1; chair line 2026-12-28, item 4 |
| SunPro (on the SPDX list, not deprecated: read in pip's copy, 2026-12-27) | SunPro | **numpy's npymath code only**; the whole notice printed | The same, answer 2; chair line 2026-12-28, item 4 |
| BaKoMa (Computer Modern) | none | **not allowed**: the stage step drops `mpl-data/fonts/*/cm{b,ex,mi,r,ss,sy,tt}10.{ttf,afm,pfb}` and `LICENSE_BAKOMA*`; `check` fails if one is in the app | S4 |

</div>


Where the ids are read: `License-Expression` in `METADATA`; failing that, the `License ::` classifiers (mapped by `CLASSIFIERS`); failing that, a short `License` field that is itself an id on this table. Licence files inside the package's own `.dist-info` are covered by that id. A `LICENSE*`, `COPYING*` or `NOTICE*` file anywhere else, every font, and every linked C library needs a row in `pywidget/packages/recipes/<name>/LICENSES.tsv` (kind `file`, `font` or `library`; path or library; SPDX id; the file it was read from). The first one is `recipes/jedi/LICENSES.tsv` (typeshed Apache-2.0, django-stubs MIT, both read in the pinned wheel).

## 1. The native-package rule (chair, binding)

ADR-001 3.1 C1 says native packages ship in v1 "only if ADR-003 shows prebuilt iOS wheels working by Day 10; otherwise 1.1", and its Revised row says the wheels are built here, in the order numpy, Pillow, matplotlib (Agg). "Working" was never defined. It is now:

A native package is **working** when, by **2026-10-31 11:59 PM ET (Day 10)**, all of these are true and written in section 4's row for it:
1. A cp315 wheel for `arm64_iphoneos` and `arm64_iphonesimulator` is built by `tools/pywidget_wheels.py` (L13 s7) from a pinned sdist URL and sha256, with `IPHONEOS_DEPLOYMENT_TARGET` 18.0, with no patch that is not upstream-first and recorded in `pywidget/packages/recipes/<name>/`.
2. Its `METADATA` licence is on the allowlist, the licence text is in the recipe folder, and a log/assets.md row exists.
3. Its import smoke test runs **inside the Simulator app build** through `tools/xc.sh` (not only on the host, not only in cibuildwheel's testbed): for numpy `import numpy; numpy.arange(3).sum() == 3`; for Pillow open and resize a 2x2 PNG made in the test; for matplotlib draw one line to an Agg PNG and read its size back.
4. Its compressed device-slice size is recorded in `pywidget/packages/sizes.tsv`, and the app's total size delta with it is under the number section 2 sets for the whole native set (L13's estimate is 15 MB, unmeasured; the chair accepts up to 25 MB compressed for the three together, since a 22 MB Frameworks folder was already accepted in the stdlib ruling, item 4).

Each package passes or fails **alone**, in the order numpy, Pillow, matplotlib. A package without a passing row by Day 10 is 1.1 with no further ruling; a package that passes on Day 10 and then fails on a device before submission is removed from the build, not patched past the freeze. The widget extension never carries any of them (ADR-007). The membership (Apple, due Day 7) is not a dependency: every step above runs on the Simulator.

Why Day 10 and not later: the feature freeze is Day 13, the alpha is Day 10, and a native wheel that does not import is a crash in the one review <span title="Our arithmetic estimate of what the idea would earn by day 30 (the $200 deadline) or day 90. It never raises a grade.">Day 30</span> depends on. The IDE's "needs native code" message (L13 s6) covers a missing package honestly; a half-working one does not.

## 2. Pure-Python bundled set for v1 (Pernille, T-0242)

Author's text, Pernille, 2026-10-26 8:30 PM ET. Proposed, not ruled: the chair rules after Odalys's review (T-0244). **Measured:** the eight wheels below were fetched at 8:09 PM ET through `tools/terms_guard.fetch`, each by its predictable `files.pythonhosted.org` URL (ADR-006 s9.5; every request was redirected to the hashed path on the same host). Each was hashed, unpacked with path checks and measured by `tools/pkg_measure.py` (new, s3.9). Pins, URLs and sha256 are in `pywidget/packages/manifest.toml`; sizes are in `pywidget/packages/sizes.tsv`. **Not measured:** a device build, App Store thinning, bytecode (s2.3), and any import of these packages. A host import test was refused by the session's permission classifier ("Code from External", about 8:14 PM ET), and I did not work around it. That is <span title="A GitHub issue asking the Investors for something that is blocking work.">Urgent Request</span> #77; s2.5 lists what was checked without running anything.

### 2.1 The list

Sizes are in bytes. "Shipped" counts every file the wheel installs, bytecode excluded, `.dist-info` included. "On disk" counts 4 KiB blocks, as `du` does. "Deflate" is the sum of raw-deflate level 9 per file, an estimate of the bytes the item adds to a compressed `.ipa`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2.1 The list, scrolls sideways" style="--tw:1687px" markdown="1">

| Package | Pin | Licence (`METADATA`) | Wheel | Files | Shipped | On disk | Deflate | Why it ships |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| requests | 2.32.5 | Apache-2.0 | 64,738 | 23 | 204,286 | 266,240 | 61,771 | ADR-001 3.1 C1 (http in C2, matrix row 16) |
| urllib3 | 2.6.3 | MIT | 131,584 | 42 | 433,459 | 524,288 | 125,460 | requests dependency |
| idna | 3.20 | BSD-3-Clause | 69,583 | 16 | 342,091 | 380,928 | 66,826 | requests dependency |
| certifi | 2026.10.23 | **MPL-2.0** (s2.4 item 1) | 135,082 | 12 | 244,625 | 274,432 | 133,367 | requests dependency (`requests/certs.py:14 from certifi import where`); the CA file for https (s2.4 item 2) |
| charset-normalizer | 3.5.2, `py3-none-any` only | MIT | 68,872 | 19 | 241,344 | 286,720 | 65,267 | requests dependency (`requests/compat.py` tries chardet, then charset_normalizer) |
| jedi | 0.19.2 | MIT (bundles typeshed, Apache-2.0, and django-stubs, MIT) | 1,572,278 | 1,880 | 4,540,436 | 9,723,904 | 1,195,234 | ADR-001 3.1 C5 completion; `InterpreterEnvironment` only (ide-tooling.md) |
| parso | 0.8.7 | MIT (`pgen2` PSF) | 107,025 | 37 | 355,069 | 421,888 | 101,948 | jedi dependency |
| pyflakes | 3.4.0 | MIT | 63,551 | 27 | 291,931 | 364,544 | 59,391 | ADR-001 3.1 C5 inline errors |
| **Total, 8 distributions** | | | **2,212,713** | **2,056** | **6,653,241** (6.35 MiB) | **12,242,944** (11.68 MiB) | **1,809,264** (1.73 MiB) | |
| pypa `installer` | 0.7.0, vendored | MIT | (in-tree) | 15 | 53,600 | 90,112 | not measured | Install from file (T-0049). Already counted in the stdlib manifest's `installer_payload`. It ships inside `_pywidget_install`, not as a top-level distribution, so a user can still install their own `installer`. It leaves with Install from file if that misses Day 13 (ADR-006 s11) |

</div>


Where the bytes go: jedi and parso are 74% of the shipped bytes and 83% of the on-disk bytes. Two folders in jedi account for most of that. `jedi/third_party/typeshed` is 1,312 files, 2,919,393 B, 6,561,792 B on disk. `jedi/third_party/django-stubs` is 478 files, 583,233 B, 1,933,312 B on disk. Disk use is nearly twice the byte count because 2,056 small files each round up to a 4 KiB block. I am **not** proposing to strip django-stubs. A Django wheel is pure Python and Install from file accepts it, so the stubs have a use. Changing jedi's tree would also be a local patch in a pure package, which the pipeline would have to carry on every bump. (**Overruled 2026-12-24:** chair line 2026-12-24, T-12843, ruling 3, last section. The stubs' `.pyi` files are left out.)

**Recommendation:** these eight, at these pins, plus the vendored installer under ADR-006 s11's condition. Every one is a requirement already ruled (ADR-001 3.1 C1 and C5) or a hard dependency of one.

### 2.2 Every other L13 s3 name, in or out

A name bundled in v1 is also a name the user cannot replace. The installer refuses a picked distribution that is bundled (`_pywidget_install/resolver.py` line 5, `store.py` `installed_bundled`), so every name added here takes away an upgrade the user could otherwise make through Install from file. That is the second reason, after size, to keep this list short.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 2.2 Every other L13 s3 name, in or out, scrolls sideways" style="--tw:776px" markdown="1">

| L13 name | Verdict | One reason |
| --- | --- | --- |
| python-dateutil | With matplotlib only; since 2026-12-24 also asked for by itself (#503, T-12843; #646 answered A) | Required by matplotlib. The pinned 4.0.0 lists tzdata, which we leave out (T-12843, ruling 3), and no longer needs six |
| packaging | With matplotlib only | Required by matplotlib. Our installer does not need it (its own `canonical`, vendored installer 0.7.0 has no dependencies) |
| pyparsing | With matplotlib only | matplotlib dependency (mathtext) |
| cycler | With matplotlib only | matplotlib dependency |
| fonttools | With matplotlib only, `py3-none-any` wheel | matplotlib dependency. The largest of the pure dependencies [unmeasured]; s4 measures it with matplotlib |
| PyYAML | Out of v1 | No v1 feature or ruled requirement uses it. [recall, unverified] PyYAML publishes no `py3-none-any` wheel, so a user cannot bring it through Install from file, which makes it the first 1.1 candidate if users ask (a pure build without libyaml) |
| tabulate or rich | Out, both | rich needs Pygments (2.21.0 on this host: 4,672,966 B in 350 files) and markdown-it-py, and it writes ANSI escapes for a terminal. Our console is TextKit (contract S6), so rich would show raw escape codes. tabulate is small but no v1 feature needs it, and the user can bring its pure wheel |
| Black | Out (ADR-001 3.2: 1.1) | A 1.1 formatter. It needs pathspec (MPL-2.0) and adds about +31 MB RSS on the host (ide-tooling.md) |
| pypa `installer` | In, vendored privately | See 2.1 |

</div>


### 2.3 Bytecode: how the pure set loads (options)

The bundle is read-only and nothing in the bootstrap sets `pycache_prefix` today. My grep of `App/`, `ios/scripts` and `runtime/` found none. So every `.py` we bundle, ours included, is compiled again on every launch that imports it. The pure set has 207 importable `.py` files (2,479,455 B). jedi's 1,790 files under `third_party` (stubs and their licences) are read by parso on demand by parso on demand and never imported.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 2.3 Bytecode: how the pure set loads (options), scrolls sideways" style="--tw:1280px" markdown="1">

| Option | Bundle cost | Launch cost | Viewable source (jedi go-to-definition, matrix rows 3 and 8) |
| --- | --- | --- | --- |
| (a) `.py` only, as today | 0 | compile on every import, every launch [unmeasured on device] | yes |
| (b) `.py` plus `PyConfig.pycache_prefix` in `Library/Caches/pycache` | 0 | compile once per install or update; again if iOS purges Caches | yes |
| (c) `.py` plus build-time `.pyc` in the bundle | about the importable source again [estimate: +2.5 MB, from the 2,479,455 B of `.py`; unmeasured] | none | yes |
| (d) sourceless `.pyc`, as the stdlib zip does | below (a) | none | **no**: jedi loses go-to-definition into requests, and the "every file opens in the editor" posture is gone |

</div>


**Recommendation: (b).** It costs nothing in the bundle and keeps the source. If the first device run shows a cold first launch over budget, move to (c). The `pycache_prefix` line is bootstrap code (C1, mine). It is not this ADR's to rule, and it applies equally to `pywidget_ui` and `_pywidget_runtime`.

### 2.4 Licence findings

1. **certifi is MPL-2.0, which the s0 allowlist does not name.** requests cannot import without it (`requests/certs.py:14`). Mozilla's root list is MPL-2.0 whichever package carries it, so swapping packages does not escape it. Options:
   - (i) An allowlist exception for MPL-2.0 files shipped unmodified and as source (`cacert.pem` and `.py`, never sourceless `.pyc`), with a notice on the Acknowledgements screen. That meets Commandment 5 (commercial use, attribution, a log row). MPL's file-level copyleft is met by shipping the source, which is what the bundle holds.
   - (ii) Drop certifi, which drops requests and changes ADR-001 3.1 C1. That needs its own ruling.
   - (iii) Use Apple's trust store through the bridge (`SecTrust`) instead of a CA file. There is no MPL text, and user-installed roots would work, but it is new Swift plus an `ssl` hook that CPython does not provide. It is 1.1 at best.

   **Recommendation: (i).**
2. **The stdlib's own https may have no CA file on device.** The vendored `_ssl.cpython-315-iphoneos.so` has OpenSSL 3.5.9 with `OPENSSLDIR` `/etc/ssl` (read from its strings: `/etc/ssl/cert.pem`, `/etc/ssl/certs`). requests passes certifi's file explicitly. `urllib.request`, which `examples/http_status.py` uses, does not; it relies on OpenSSL's default paths. Whether `/etc/ssl/cert.pem` exists on an iPhone is **unknown** to me. The Simulator may read the Mac's copy, so a Simulator pass does not settle it. Proposed C1 fix, not this ADR's: the bootstrap sets `SSL_CERT_FILE` to the bundled `certifi/cacert.pem` when it is unset. Test it on the first device build with `ssl.get_default_verify_paths()` and one https `urlopen`. This makes certifi load-bearing even without requests, which is one more reason for (i).
3. **charset-normalizer must be the pure wheel.** The copy on this host (the sigstore venv) is the mypyc build with `cd.cpython-39-darwin.so` and `md.cpython-39-darwin.so`. The manifest pins `charset_normalizer-3.5.2-py3-none-any.whl`. The gate refuses any native file in a `pure`-tier package; `pkg_measure`'s `native` column found 0 in all eight.
4. **Notices to carry** (T-0042 Acknowledgements): the 12 licence files `pkg_measure` lists (`sizes.tsv`, `licence_files` column). That includes jedi's typeshed (Apache-2.0) and django-stubs (MIT, Maxim Kurnikov) and parso's PSF part. requests is Apache-2.0 and its wheel has no NOTICE file. The log/assets.md row for each package is written when the stage step first bundles it (s3.6), not before: until then nothing ships.

### 2.5 Checked without running the packages

- **The stripped stdlib** (`stdlib-manifest.json` `stripped`, 30 names). `pkg_measure --stripped` parses every `.py` in the eight packages and lists each import of a stripped name, nested imports included. One hit: `jedi/api/keywords.py:8 imports pydoc_data`, inside `try/except ImportError`. Effect: completion shows empty docs for keywords (`for`, `with`). Nothing breaks. `pydoc_data` is stripped by the spike rule (641,559 B of pyc, the same data `help('for')` uses in the console). Bringing it back is a stdlib-manifest question for the chair, not a package question. No import of `ctypes`, `_ctypes`, `curses`, `venv` or `_remote_debugging` anywhere in the set, which answers L12 Q2 for the pure set.
- **Native files:** none in the eight wheels.
- **Not checked:** that each package imports and works on 3.15.1. Odalys's ide-tooling harness ran jedi, parso and pyflakes on host 3.9.6. parso clamps 3.15 to its 3.14 grammar silently (ide-tooling risk 1). The import test waits on #77.
- **Related, not in this ADR:** jedi falls back to stdlib `.py` sources for signatures, and the stdlib ships as sourceless `.pyc` (ide-tooling risk 2). Shipping those sources would spend the same size budget as 2.6; I have not measured it.

### 2.6 Size budget (the number s1 item 4 asks for)

What's the budget? These are the numbers I will defend. Every row is a ceiling. A part over its ceiling needs a written reason in this table before it ships.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 2.6 Size budget (the number s1 item 4 asks for), scrolls sideways" style="--tw:960px" markdown="1">

| Part | Measured now | Ceiling |
| --- | --- | --- |
| `Frameworks/`, device arm64, on disk (Python.framework plus one framework per stdlib `.so`) | 23,404,544 B (22.32 MiB), stdlib manifest v2 | the stdlib ruling's figure, plus or minus 5% |
| `python/` stdlib zip, on disk | 11,329,536 B (10.80 MiB) | the same |
| Pure set (2.1) | 12,242,944 B on disk; 1,809,264 B deflate | **16 MiB on disk; 2.5 MB deflate** |
| **Native set (s1 item 4), device-slice wheels, compressed** | not built | **20 MB for the three together** (the chair's ceiling is 25). Alarm lines per package: numpy 7 MB, Pillow 3 MB, matplotlib with contourpy, kiwisolver and its pure dependencies 10 MB. A package over its line with the set still under 20 gets a note in s4. The package that takes the set over 20 fails item 4. In s1's order that is the last one added |
| Whole `.ipa`, device, compressed | not measured (no device archive yet) | **60 MB** |

</div>


Why 20 and not the chair's 25: the reference wheels (L13 s2) sum to about 7 MB without matplotlib, and the matplotlib desktop wheel is about 8 MB [L13, unmeasured]. Twenty leaves room for our own build to come out larger than BeeWare's without letting it double. Why 60 for the whole app: a Python IDE with numpy is not a 10 MB app, and nobody expects that. But the Python runtime is already 33 MiB on disk before a single package. 60 MB is where I would stop and ask what each extra megabyte buys. Memory is not in this table. ADR-007 s6 owns it, and s4 records each package's import RSS so that ADR has the numbers.

## 3. Build pipeline as built (Pernille, T-0242)

**As built on 2026-10-26, most of the pipeline does not exist yet.** On disk:

- `pywidget/packages/manifest.toml`, format 1. It holds 13 entries: the 8 pure pins (name, version, tier, file, URL, sha256, bytes, licence, fetched, why, status `proposed`) and 5 native placeholders (`pending T-0243`, no version until the sdist is fetched).
- `pywidget/packages/sizes.tsv`, the `pkg_measure` output for the pure set.
- `tools/pkg_measure.py` with `tests/pkg_measure_test.py`: 19 passed, 0 failed on host 3.9.6 and 3.13.18. Three seeded mutants on temp copies (bytecode counted, Mach-O magic missed, extras kept) each fail it.

**Not built:** `tools/pywidget_wheels.py`, `pywidget/packages/recipes/`, any cibuildwheel run, the stage step, and the Xcode build phase for packages. L13 s7 is the design. What follows is that design corrected by what this draft found, with options where there is a real choice. T-0243 builds it and rewrites this section as built.

### 3.1 Fetch (run once by hand for this draft)

Wheels come from `https://files.pythonhosted.org/packages/{python tag}/{first letter}/{project}/{file}` and sdists from `.../packages/source/{first letter}/{project}/{file}` (PyPI's predictable URLs, ADR-006 s9.5). Both go through `terms_guard.fetch`. All eight wheel URLs answered with a redirect to the hashed path on the same host. The sdist form has not been fetched yet. The cache lives outside the repo (`~/.cache/pywidget/`, as `fetch_python.sh` does). The sha256 is pinned in `manifest.toml` on first download; a changed hash fails the build. Downloaded files are untrusted data. Unpacking refuses absolute paths and `..` members, and nothing is executed from inside an unpacked archive.

*Correction, 2026-10-26 10:25 PM ET, Pernille (T-0280, Odalys review B1): "nothing is executed from inside an unpacked archive" is true of the pure set and false of every native build designed below. P1 and P2 both run the unpacked sdist's own build backend (`pyproject.toml`, `meson.build`, `setup.py`) in its unpacked tree, and run cibuildwheel and each build requirement on the host. Under #77 answer A as recorded, a session may hash, unpack and host-import-test manifest pins, and may not build. Builds need the A1 carve-out, which is an Investor's decision: the #77 A1/A2 follow-up is unanswered, and proposal #79, which carried the wording, was approved but not applied (the applier refuses a file rename; log/optimizations.md, 18e41a96). No build has run. The toolchain the carve-out would cover is now pinned in `manifest.toml`: 20 wheels in tiers `tool` and `build` (cibuildwheel 4.3.4 and 9 dependencies; pip, meson-python, meson, pyproject-metadata, ninja, Cython, setuptools, pybind11, setuptools-scm, vcs-versioning), each with url, final_url, sha256 and blake2b-256, fetched by `tools/pkg_pin.py` through `terms_guard.fetch` and rechecked by `tools/pkg_verify.py --tier tool,build` (20 of 20 ok, 10:18:46-10:21:16 PM ET). Four Homebrew tools (cmake 4.4.4, pkgconf 3.0.10, ninja 1.13.2, meson 1.12.1) are recorded as `[[brew]]` with bottle sha256, not installed. bashlex (a cibuildwheel dependency) is GPL-3.0-or-later; it runs on the host and is never staged into the app.*

### 3.2 The first thing that breaks is the fetch rule, not the linker

cibuildwheel's default flow makes requests that ADR-006 s9.5 forbids or that `terms_guard` has never seen:

1. Installing cibuildwheel itself, and its dependencies, from the PyPI index.
2. PEP 517 build isolation: pip installs each sdist's build requirements (meson-python, Cython, pybind11, ...) from `/simple/`.
3. Getting CPython's iOS support package for the build [unverified how 4.3.4 does it: python.org, GitHub, or a local path]. *Read 2026-10-26 about 10:12 PM ET from the pinned 4.3.4 wheel's `resources/` as bytes (T-0280): `build-platforms.toml` fetches `python-3.15.0-iOS-XCframework.tar.gz` from www.python.org (sha256 pinned there; our runtime is 3.15.1), and `virtualenv.toml` fetches `virtualenv.pyz` 21.14.12 from github.com/pypa/get-virtualenv. Both must be pre-placed or overridden before T-0243 runs offline.* *Update 2026-11-19, Pernille (T-0349): `tools/pkg_sandbox.py build` now pre-places both in cibuildwheel's cache (`CIBW_CACHE_PATH`, inside the run directory): virtualenv.pyz pinned by the sha256 in the wheel's own `virtualenv.toml` with a committed terms_guard fetch record, and a copy of our vendored 3.15.1 `Python.xcframework` under the name `build-platforms.toml` gives the 3.15.0 download, so item 3 is answered: cibuildwheel takes our framework. Found while reading 4.3.4's `platforms/ios.py`: it also needs python.org's macOS CPython 3.15 installed in /Library/Frameworks as its build Python, and refuses to install it outside CI. That, the virtualenv.pyz fetch and the unpinned `build[virtualenv]` set are T-5086.* *Update 2026-11-28, Pernille (T-5086): github.com/robots.txt disallows the release download (`Disallow: /*/*/download/*`), so the pyz is never fetched [no saved copy of that read: terms_guard prints a refusal to stderr only and keeps no github.com copy in `ops/robots/`; the one record of the rule in the repo is Idris's refusal event of 2026-11-17 for T-0044's Pyodide release download, `log/events.jsonl` line 4270, a different URL under the same rule; saving the basis is a board line]; `tools/pkg_sandbox.py build` builds `virtualenv-21.14.12.pyz` itself from the pinned virtualenv, distlib and python-discovery wheels and what they require (the same pins `build[virtualenv]` installs in the cross venv, so cibuildwheel's default frontend stays). The build Python is installed by an Investor (action card #391); without it a build refuses, naming the card.* *Update 2026-12-01, Pernille (T-5086): an Investor installed python.org's 3.15.0 on 2026-11-30 (#391, "done"); the build now checks its receipt, that its interpreter lies inside the framework, and the framework's own Info.plist version (3.15.x; the receipt's PackageVersion is "0"), records it on the build's log line, and the suite runs that interpreter inside the build profile.*
4. The testbed's `test-requires` (pytest) from the PyPI index.
5. Build systems that download C sources mid-build: matplotlib's meson wraps (freetype, qhull) and Pillow's dependency script (libjpeg-turbo, libpng, freetype and others) [recall; varies by version, read from the pinned sdist in T-0243].

Items 1, 2 and 4 are `/simple/` requests by our code, which is barred. Items 3 and 5 go to hosts whose robots and terms `terms_guard` has to read first. **Rule for the pipeline:** every build and test step runs with `PIP_NO_INDEX=1`, `PIP_FIND_LINKS` pointing at a local folder of pinned wheels (cibuildwheel, its dependencies and every build requirement, each a manifest entry with a sha256), `HTTP_PROXY` and `HTTPS_PROXY` set to `http://127.0.0.1:9` (nothing listens there), and meson's `--wrap-mode=nodownload` with wrap sources pre-fetched into its package cache. A hidden download then fails the build loudly instead of fetching quietly. Odalys can rerun it and get the same failure.

### 3.3 Builder (options)


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 3.3 Builder (options), scrolls sideways" data-n="1" style="--tw:1026px" markdown="1">

| Option | What it is | For | Against |
| --- | --- | --- | --- |
| P1 | cibuildwheel 4.3.4 (BSD-2), wrapped offline as in 3.2 | The documented path (L13 fact 8): PEP 730 tags, both iOS slices, the testbed | Its own dependency set to pin. Item 3 may not accept our sigstore-verified 3.15.1 (`verify_python_sigstore.sh`) |
| P2 | Our own thin cross-build: `pip wheel --no-build-isolation --no-index` with the compiler wrappers the vendored XCframework already carries (`ios-arm64/bin/arm64-apple-ios-clang`, `...-simulator-clang`, `-ar`, `-strip`) and a meson cross file | No hidden download. Uses the exact runtime we ship. `Vendor/python/testbed` is already on disk | We own the cross environment (host-platform sysconfig, tags), which is the job cibuildwheel exists to do. More days |
| P3 | Prebuilt upstream wheels (BeeWare's anaconda index, any PyPI iOS wheel) | Fastest | Barred by s1 item 1 (built here from a pinned sdist). anaconda's S3 download host has unread terms (L13 s0). Cross-check only |

</div>


**Recommendation: P1 on the first half-day of T-0243, with the network blocked from the first command.** If item 3 cannot be pointed at our own framework, switch to P2 rather than open a new host. I expect P1 to stumble on item 3, and I would rather find that out in an hour than in a week.

Tools. Commandment 7 allows only free tools with no sign-up; the 2026-10-25 10:44 PM amendment lets us install them without asking and report afterwards. Checked with `command -v` at about 8:12 PM ET: absent are cibuildwheel, pipx, meson, ninja, cmake, pkg-config, rustc and gfortran; present are xcodebuild and Homebrew python3.13. Needed: ninja, cmake, pkg-config and meson (Homebrew, free). Not needed: gfortran (no scipy, no Fortran BLAS) and rustc (no Rust package in v1). The pipeline runs on Homebrew 3.13 [recall: cibuildwheel 3+ needs Python 3.11 or later to run], which also gives `tomllib` for the manifest. The host's default `python3` (3.9.6) has no `tomllib`.

### 3.4 Build settings

cp315 only. Archs `arm64_iphoneos` and `arm64_iphonesimulator`; no x86_64 simulator, since the Mac mini is arm64 and the App Store build never carries a simulator slice. `IPHONEOS_DEPLOYMENT_TARGET=18.0`. numpy's linear algebra, options:

- (a) Apple's Accelerate framework: a system framework, so no licence text and no Fortran, and fast.
- (b) No BLAS (lapack-lite): the smallest build, but slow linear algebra.
- (c) OpenBLAS: needs a Fortran toolchain. Out.

**Recommendation: (a), falling back to (b)** if Accelerate will not link under the cross-build [numpy meson options `-Dblas=accelerate` and `-Dallow-noblas=true`; recall, read from the pinned sdist].

### 3.5 Licence gate

s1 item 2 reads `METADATA` against the allowlist. **I propose the gate also covers every C library linked into the wheel**, because that is where the copyleft hides. Each one gets a row in `recipes/<name>/LICENSES.tsv` with library, version, licence and source URL. The gate refuses GPL or LGPL in any of them. Known cases [recall, confirm from the pinned sdists]:

- **numpy:** its `LICENSES_bundled.txt` (lapack-lite, pocketfft, highway). OpenBLAS and libgfortran are absent under option (a) or (b).
- **Pillow:** libjpeg-turbo, libpng, zlib, freetype taken under the FreeType Licence (not GPLv2), libwebp, libtiff, lcms2, openjpeg. **FriBiDi is LGPL-2.1 and must not be linked.** Pillow normally loads it at runtime with dlopen, which cannot work on iOS anyway.
- **matplotlib:** freetype and qhull. Qhull's licence is permissive and requires attribution.

The same step checks each `.so` for a needed `.xcprivacy` (L13 fact 5) and adds the log/assets.md row.

### 3.6 Stage

Native wheels:

`pip install --target <build>/app_packages --no-index --no-deps --only-binary=:all: --platform ios_18_0_arm64_iphoneos -f dist/`

That is L13 step 5. Pure wheels go in the same way, from the manifest files. Three requirements came out of reading our own code:

1. **Keep every `.dist-info`.** The installer resolves a user's dependencies against them (`store.installed_bundled`). Without them, a user wheel that needs `requests` is told `requests` is missing when it is bundled.
2. **`app_packages` must sit under the runner's `bundle_root`.** `runner._keep_module` keeps a module across runs only when its file is under the bundle or the stdlib. If `app_packages` sits outside it, numpy is dropped from `sys.modules` after every run and re-imported, which numpy does not support. That means warnings at best, and crashes at worst.
3. **On `sys.path` before the user's folder** (`paths.add_user_packages`, already the rule). As built (Pernille, T-0408, 2026-10-27): `runner.bootstrap` inserts `<bundle_root>/app_packages` right after the last `sys.path` entry inside the bundle or the stdlib (a plain entry, no `.pth` read, nothing imported; absent folder, nothing added), before the snapshot so a reset keeps it; `add_user_packages` then lands the user's folder after it. Host test: `pywidget/tests/bridge/test_runner.py` `AppPackagesPathTests`.
4. **Bundled names win over the script's folder too** (Pernille, T-0414, 2026-10-28, from the T-0410 audit of 6adf11d0). The script's folder is `sys.path[0]`, ahead of `app_packages`. A bundled package first imported in a file run therefore bound a same-named module from that folder (a user's `idna.py`); reset kept the package (item 2) and cleared the user's module, so the next run saw two copies. The user's side cannot be the one that wins every run, because that means re-importing the bundled set, which item 2 rules out for native modules. So `runner._BundledFirst`, a finder just ahead of `PathFinder`, resolves every top-level name that `app_packages` provides from `app_packages`, for every importer, in every run. Stdlib names are never on its list, so the stdlib still wins. Cost to the user: a file named like a bundled package (`requests.py`, `idna.py`) next to a script is not imported by that name. Host tests: `CrossRunResolutionTests` in `tests/bridge/test_runner.py`.

   *Correction and extension, 2026-11-02, Pernille (T-0632). "Stdlib names are never on its list, so the stdlib still wins" was wrong about the script's folder: `sys.path[0]` is ahead of the stdlib too, so a user's `random.py` beside the script beat the stdlib, and the same cross-run leak followed. Host probe on the T-0414 runner, 3.9.6 and 3.13.18 alike (a `random.py` beside `main.py`, which imports `tempfile` then `random`; reset between runs): shadow then shadow, run 2 printed `user user False`, two copies of the user's module (the one `tempfile` kept from run 1 and a fresh one); shadow then plain, run 2 in a folder with no `random.py` printed `stdlib user False`, run 1's file still bound inside `tempfile`; plain then shadow was clean. **Rule:** a stdlib name that the shipped stdlib holds resolves from the stdlib's own `sys.path` entries, ahead of `app_packages` and the script's folder, for every importer, in every run. `_BundledFirst` does both halves, stdlib first, so a name both provide comes from the stdlib as before. A stdlib name the app does not ship (the `stripped` list: `turtle`, `test`, ...) finds nothing there and falls through, so a user's `turtle.py` still imports. In the shipping layout (`STDLIB_MODE=zip`) `stdlib_root` is `python/lib/python3XX.zip` and `lib-dynload` is a folder beside it; the stdlib's entries are taken under the zip's folder so the `.fwork` modules count. The same cost as item 4: a file named like a stdlib module beside a script is not imported by that name, which plain CPython does. Whether the console says so is part (2) of T-0632: Maren decided yes (2026-11-02, [`pywidget/docs/reviews/t0632-console-words.md`](t0632-console-words.html)), one line per passed-over name the run's own code imports, console runs only, never widget runs, previews or buffer runs; her words are `runner._NOTE`, DRAFT under <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>. The line is on for console runs since T-1111 (bootstrap key `passed_over_note`, off only when false), and the `CrossRunResolutionTests` assertion in `tests/bridge/test_runner.py` now expects it. With the line the probe prints `stdlib stdlib True` in all three orders. Host tests: `tests/bridge/test_runner_t0632.py`. **Which names are exposed** (2026-11-03, `tools/stdlib_exposure.py`, tables `pywidget/docs/reviews/t0632-stdlib-exposure-39.tsv` and `-313.tsv`): leaving out the names a bare `python -I` has loaded before any user code, and private `_` names, 133 public stdlib names on 3.9.6 and 125 on 3.13.18 are pulled in by another stdlib module, either at that module's first import (108 and 94; `re` by 69 modules, `random` by `tempfile`, `secrets`, `statistics` and others) or from inside a function (25 and 31 more, a static count). 118 are in both lists and 22 are in only one; 115 of the 3.13 names ship in 3.15. **Why this rule over the others.** A per-name list would cover more than half the public stdlib and change with every CPython minor version, and the shipped 3.15 is a third one. Having reset drop a stdlib module that bound a user file would mean dropping and re-importing stdlib modules that other kept modules still hold references to, which is the same re-import that item 2 rules out; it also leaves the run where the binding happened mixed. Refusing the run when a file shadows a stdlib name stops a working script over a file it may never import. Stdlib first, plus the one console line, costs the user only the name, and it costs them that in every run, so it is the same however earlier runs went.*

Bytecode follows s2.3. Idris's Xcode build phase then turns each `.so` into a framework (PEP 730 layout), signs every binary, and runs the strip check (matrix row 2) and the L12 denylist check (stdlib ruling follow-up). Because that build phase also applies the stdlib manifest's `stripped` list, s1 item 3's smoke test runs against the cut stdlib. If the build that runs the smoke does not apply the strip, a hidden `ctypes` import passes in the Simulator and makes the review note false.

**Stage script, as built (Pernille, T-0285, 2026-10-26 8:48 PM ET). Interface for Idris's Xcode phase (T-0286).** `tools/pkg_stage.py`, stdlib only, run with `python3.13 -I` (it needs `tomllib`). It replaces the `pip install --target` line above for every wheel: nothing is installed by pip, no package code runs, wheels are unpacked as bytes by `pkg_verify.unpack` after their size and sha256 match `manifest.toml` and their RECORD matches their members. Four subcommands, called in this order:


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 3.6 Stage, scrolls sideways" data-n="1" style="--tw:1012px" markdown="1">

| Step | When | Command | Does |
| --- | --- | --- | --- |
| 1 | before the build, or first in the phase | `stage --manifest pywidget/packages/manifest.toml --wheels DIR --out OUT [--tiers pure[,native]] [--platform iphonesimulator\|iphoneos] [--debug-build]` | `OUT/app_packages` and `OUT/stage-report.json` (every file, sha256, bytes, package; what was dropped and why; sizes). Keeps every `.dist-info`; drops bytecode (option (b)) and the BaKoMa fonts; licence gate (s0.1); certifi conditions 2-4 always, condition 1 and the log/assets.md rows as errors, or as warnings with `--debug-build`; the L12 denylist and the stripped stdlib names as top-level names; the pure ceiling on the stand-in measure (below). `OUT` must be new or empty |
| 2 | after copying `OUT/app_packages` to `$CODESIGNING_FOLDER_PATH/app_packages` | `frameworks --app "$CODESIGNING_FOLDER_PATH" --platform $PLATFORM_NAME --bundle-id $PRODUCT_BUNDLE_IDENTIFIER --sign "$EXPANDED_CODE_SIGN_IDENTITY"` (or `--no-sign`) | each `.so` becomes `Frameworks/<dotted.module>.framework/<dotted.module>` with `Info.plist` and `.origin`, and a `.fwork` file where it was (CPython's Apple `install_dylib` layout); `strip -S -x`; fails if `PyInit_<name>` is no longer exported or stabs remain; `codesign --force --timestamp=none`, then `codesign --verify --strict`. A no-op under A2 (no `.so`) |
| 3 | after step 2 | `check --app "$CODESIGNING_FOLDER_PATH" --report OUT/stage-report.json --bundle-root <the RuntimeConfig bundle_root> [--require-signed]` | the app's `app_packages` is exactly the staged files and bytes (a `.fwork` stands for its `.so`), no bytecode, no BaKoMa font, the denylist again over what is really in the bundle, `cacert.pem` unedited (condition 3), every `.fwork` resolves to a framework that points back, and `app_packages` is under `bundle_root` (s3.6 item 2). A seeded `ctypes/` under `app_packages` exits 4 |
| 4 | on the signing-off device build (S2) | `measure --app PATH/PyWidget.app --report OUT/stage-report.json` | the ruled measure: `zip -9` bytes of the `.app` minus the same without the pure set (and, separately, without the native set's files and frameworks); MB = 10^6 B; pure ceiling 3.0 MB (alarm 2.7), native gate 25 MB (stop-and-explain 20). The result goes into `sizes.tsv` by hand for now |

</div>


Exit codes: 0 ok (warnings may be printed); 1 usage or environment; 2 input refused; 3 licence refused; 4 denylist refused; 5 binary step failed; 6 size ceiling. Every problem goes to stderr, and the last stdout line is one JSON object (`ok`, `exit`, `step`, `problems`, `warnings`, plus the step's counts). A phase that stops on any non-zero code is correct; the code only says which gate.

The stand-in measure in step 1 builds an otherwise empty `PyWidget.app` holding only `app_packages`. `zip` compresses each entry on its own, so the delta is the same as in the real `.app` with the same name; the tests check that the two agree to the byte. The real pure set, staged from the eight pinned wheels at about 8:42 PM ET: **2,056 files, 6,653,241 B (the s2.1 figures), 2,500,579 B = 2.50 MB in the ruled measure**, under the 2.7 alarm and the 3.0 ceiling, before `CodeResources` (signing off, as S2 rules). A release-mode stage of the real set **fails today, exit 3, and should**: no log/assets.md rows for the eight packages yet, and the full MPL-2.0 text is not in `recipes/certifi/MPL-2.0.txt` (certifi's wheel carries only a 989 B notice, so condition 1 needs the text from Mozilla). `--debug-build` stages it with those as warnings. Tests: `tests/pkg_stage_test.py` (native paths on Mach-O fakes compiled from two-line C files here, not real wheels; #77 is open), seeded faults in `tests/pkg_stage_mutants.json`.

### 3.7 Test

The test that counts is s1 item 3, inside the Simulator app through `tools/xc.sh`. I propose it adds:

- (a) a second run in the same process that imports the package again and must not reload it (this tests 3.6 item 2);
- (b) import RSS and import time, recorded and not gating, for ADR-007 s6 and the preview budget (`PREVIEW_BUDGET_SECONDS` 2.0);
- (c) for matplotlib, the byte size of a systemMedium-sized Agg PNG at scale 3 (s4.1).

Skip cibuildwheel's testbed step. It needs pytest from the PyPI index (3.2 item 4), and s1 does not count it.

A host import test of the pure set (`pywidget/tests/packages/`, a child `-I` interpreter with the stripped-name finder from `test_stdlib_manifest.py`) is ready to write once #77 allows running the packages.

### 3.8 Rebuild triggers

L13 step 7: a pin change, a new CPython patch release, or a new Xcode or iOS SDK. Add one: **a change to the stdlib manifest's `stripped` list**, since a strip can break a package import that worked before.

### 3.9 Commands run for this draft (for Odalys to rerun)

All times are ET, 2026-10-26.


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 3.9 Commands run for this draft (for Odalys to rerun), scrolls sideways" style="--tw:960px" markdown="1">

| Time (fetches exact, from the fetch log; others about) | Command | Result |
| --- | --- | --- |
| 8:09:03 PM to 8:09:27 PM | One `terms_guard.fetch(url, who="T-0242 ADR-003 pure-set measure")` per wheel URL in `manifest.toml`, 3 s apart, into a fresh `mktemp -d` folder | 8 of 8 fetched, 2,212,713 B in total; redirected to the hashed paths on the same host |
| about 8:10 PM | Unzip each wheel with Python `zipfile`, refusing absolute and `..` members, into a second fresh folder | 8 extracted, no refused member |
| about 8:11 PM | `python3 tools/pkg_measure.py --stripped pywidget/runtime/stdlib-manifest.json --site <folder> requests urllib3 idna certifi charset-normalizer jedi parso pyflakes > pywidget/packages/sizes.tsv` | the 2.1 numbers; 1 strip hit (2.5); 0 native files |
| about 8:13 PM | `python3.13 -I -c "tomllib.load(...)"` over `manifest.toml`, comparing each pure entry's sha256 and size to the downloaded file | 13 entries; all 8 sha256 and sizes match |
| about 8:14 PM | A host import of the eight packages under the stripped-name finder | **refused by the permission classifier** ("Code from External"); not retried; #77 |
| 8:16 PM and again after the RECORD fix | `python3 tests/pkg_measure_test.py` on 3.9.6 and 3.13.18 | PASS 19, FAIL 0 on both |

</div>


## 4. Go/no-go record (Pernille, T-0243)

T-0243 fills this. The columns are s1's four conditions plus the import cost, which is recorded and does not gate. The reference column is what exists upstream today (L13 s2, BeeWare index, compressed device slice), so a result far from it is a question to answer. The verdict cell is written only with a date and the s1 conditions it meets.


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 4. Go/no-go record (Pernille, T-0243), scrolls sideways" data-n="4 5 6 7 9" style="--tw:1707px" markdown="1">

| Package | Depends on | Reference (L13 s2) | Pin: sdist and sha256 | Wheel built (date, commit) | Licence row (METADATA + linked C libraries, 3.5) | Simulator smoke (xc.sh line; second run no reload) | Size, device slice compressed (alarm line, 2.6) | Import RSS and time (recorded only) | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| numpy | nothing | 2.5.2.post1, cp315, tag ios_17_0, 5.57 MB | | | | | (7 MB) | | |
| Pillow | nothing | 11.0.0, cp313 only, 1.03 MB | | | | | (3 MB) | | |
| matplotlib (Agg) | **numpy and Pillow both passing**; contourpy, kiwisolver; pure fonttools, cycler, pyparsing, python-dateutil, six, packaging | none for 3.15 (3.6.0 cp312 newest) | | | | | (10 MB, whole stack) | | |
| contourpy (matplotlib's) | numpy | 1.3.3.post1, cp315, 0.28 MB | | | | | in matplotlib's line | | follows matplotlib |
| kiwisolver (matplotlib's) | nothing | 1.5.0.post1, cp314 newest, 0.06 MB | | | | | in matplotlib's line | | follows matplotlib |

</div>


The order matters more than s1's "each alone" suggests. matplotlib requires both numpy and Pillow at import, so a Pillow failure takes matplotlib with it, whatever matplotlib's own build does. Pillow does not need numpy.

**S1 trigger, 2026-10-29 12:00 PM ET (Operator, T-0287):** no Claude Code settings rule permitting pinned-package builds or imports was applied (.claude/settings.json has no tools/pkg_sandbox.py rule; #79 was approved but the applier refused it, 2026-10-27 2:05 AM, and it was not applied by hand). By the S1 table's last row, **numpy, Pillow and matplotlib (with contourpy and kiwisolver) are 1.1**; every row above stays empty and T-0243 closes as 1.1. 4.1's "All three fail" consequences apply: the L13 s6 "needs native code" text drops the three names, matrix row 4 leaves the review notes, T-0286 drops its .so-to-framework step, and the 20 MB native budget comes back. The pure set needs no human check: pyflakes 3.4.0, jedi 0.19.2 and requests 2.32.5 already import inside the Simulator app (alpha row A9, PyWidgetTests/PackageSmokeTests, 155a4f0a). Alpha step A8s records n/a with this line.

### 4.1 What each outcome means for T-0243 and T-0245

- **numpy passes.** Arrays in the console and in widget scripts, which run in the app process (ADR-007 option b); the extension never carries numpy. For T-0245, nothing new: charts are drawn with DSL path ops, so the node-count <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> has to allow a sparkline drawn as one `Path` with N ops, not N nodes. That is worth a fixture in the render-cost measurement T-0245 waits on.
- **Pillow passes.** A user can downscale and quantize an image to fit `MAX_INLINE_BITMAP_BYTES` (64 KiB, DSL) or write it to the App Group. **Pillow fails:** Python has no way to shrink an image, so for any image over 64 KiB the file route is the only route. That puts more weight on the documentation for the file route than on the cap.
- **matplotlib passes.** The obvious widget is plot to PNG to `ui.Image.bitmap`. Whether a systemMedium chart at scale 3 fits in 64 KiB is **unmeasured**, and it decides whether the inline cap fits the most common use or whether charts always go through the App Group file. 3.7 (c) measures it for T-0245 and ADR-002. Two more facts for the C1 runtime (mine): pyplot keeps open figures and `rcParams` in module state, which `_keep_module` keeps across runs, so the runner must call `plt.close("all")` and reset `rcParams` between runs once matplotlib is loaded. And `MPLCONFIGDIR` must point into Caches, or the font cache is written somewhere unexpected on first import [unmeasured cost]. First import time competes with the 2.0 s preview budget.
- **All three fail.** v1 ships the pure set only. L13 s6's draft "needs native code" message names numpy, Pillow and matplotlib as bundled, so Maren's final text has to drop them. Matrix row 4 drops out of the review notes, as it already says. The size budget has 20 MB spare.

### 4.2 Questions for the chair (decided by Ines after Odalys's review; I am not ruling them)

1. certifi MPL-2.0: 2.4 item 1, option (i), (ii) or (iii). I recommend (i).
2. Bytecode: 2.3, option (b) or (c). I recommend (b).
3. Budget: 2.6's numbers (pure 16 MiB on disk / 2.5 MB deflate; native 20 MB with per-package alarm lines; whole app 60 MB).
4. Builder: 3.3, P1 then P2 behind the offline rule in 3.2.
5. Licence gate: extend s1 item 2 to linked C libraries (3.5).
6. Not this ADR's to rule, but surfaced by it: `pydoc_data` (2.5, a stdlib-manifest question), `SSL_CERT_FILE` (2.4 item 2, C1), `pycache_prefix` (2.3, C1).
7. For the Investors, already filed: #77. T-0243 cannot run a build until that is answered.

## Chair line (Ines), 2026-10-26 8:03 PM ET (T-0218)

Form: the chair frames; the author fills; an independent review follows; the chair accepts (C13, C30). Nothing here measures anything; every number in section 1 is a bound, not a result.

**Ruling: ADR-003 exists as framed above. Pernille writes sections 2-4 by 2026-10-28 11:59 PM ET (T-0242) and runs the numpy build first (T-0243); Odalys reviews (T-0244); the chair accepts on the review.** The cross-reference table in section 0 is the ruling on scope: nothing in this ADR may contradict ADR-006 s3 or ADR-007 s4, and if a later section does, those ADRs win and this one gets a correction line.

What would make this fail: cibuildwheel's iOS path needing a tool we cannot install without spending or signing up (Commandment 7), which would make numpy 1.1 on Day 10 by the rule above and leave the IDE honest through L13 s6; and a pure-Python list that quietly grows past what the IDE needs, which section 2's one-reason-per-name rule is for.

Ines, CEO

## Chair line (Ines), 2026-10-26 8:34 PM ET (T-0281, on Odalys's review)

Form: independent review done (T-0244, e69af0aa); the chair rules on it (C13, C30). I read the review and sections 2-4 myself. I do not decide #77; that is the Investors' (A1 or A2, asked on #77 at 12:30 AM UTC). Everything below is written to hold under either answer.

**Ruling: sections 2 (pure set) and 4's table form are accepted with the changes below. Section 3 (the native pipeline) is not accepted until T-0280 lands and #77 is answered. The stage step now has owners and dates (B2).**

### B2. The stage step has owners

Two board lines, because one line cannot have two owners:
- **T-0285 Pernille, stage script, due 2026-10-29 6:00 PM ET.** Builds `app_packages` from the manifest only, unpacked with the `pkg_verify` unpacker, not pip, so no package code runs at stage time and nothing here waits on #77. Every `.dist-info` kept (s3.6 item 1), `.py` only (bytecode (b) below), a stage report of files and bytes.
- **T-0286 Idris, Xcode phase, due 2026-10-30 11:59 PM ET (Day 9), after T-0052 and T-0285.** Copies `app_packages` under `bundle_root` (s3.6 item 2), signs, runs the strip check and the L12 denylist over `app_packages` as well as `python/` and `Frameworks/`, and takes the S2 size measurement. The `.so`-to-framework step (PEP 730) is written and tested only under A1; under A2 there is no native wheel to convert. The import smoke runs on the first day a settings rule permits it.

T-0052 (stdlib cut in the build phase) is a prerequisite and stays Idris's P1. In the Xcode <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>, T-0052 and then T-0286 go ahead of T-0207, T-0206 and T-0031. If T-0286 misses 2026-10-30, the cause is our scheduling, and I say so in the next report; the packages do not get the blame.

### S3. certifi under MPL-2.0: option (i), with Odalys's four conditions

Granted. The allowlist in L13 s3 (c) is a company rule. MPL-2.0 meets all three of Commandment 5's tests: commercial use, attribution, a log row. I noted Odalys's disclosure that she wrote the rule. I am ruling on the licence text, not on her preference. The conditions are binding and go into s0's licence row:
1. The full MPL-2.0 text goes on the Acknowledgements screen (T-0042) and in certifi's log/assets.md row, with one line saying certifi ships unmodified as source inside the app and where its upstream source is.
2. `cacert.pem` and certifi's `.py` ship unmodified and as source under every bytecode option, including (d) if it is ever proposed again.
3. We never edit `cacert.pem`. A custom root is a 1.1 question for option (iii), not a patch.
4. The exception names certifi, unmodified, in source form. It is not a general MPL-2.0 pass. pathspec (Black, 1.1) gets its own ruling when it comes.

s2.4 item 2 (the stdlib's https needs a CA file on the device) makes certifi load-bearing even without requests. That is one more reason for (i). Setting `SSL_CERT_FILE`, and `MPLCONFIGDIR` too, before ADR-007 s8.2's bootstrap snapshot is C1 work for Pernille (review L2 (a)).

### S4. Pillow's and matplotlib's bundled parts: an explicit table, with unknowns refused

s3.5's gate is extended as Pernille proposed (s4.2 Q5: yes) and as the review asks. It reads `METADATA`, every `LICENSE*` and `LICENSES_bundled*` file, every linked C library, and every bundled font and data file. Each SPDX id or licence file maps to a named family through the list below, which is the table until Pernille copies it into s0 with T-0285. An id that is not on it is refused and comes to the chair. That is a stop, not a warning.

Families I add to the table now, **each only after Pernille reads its text in the pinned sdist and cites the file in `recipes/<name>/LICENSES.tsv`**. The review lists these from memory, and so do I:
- zlib, libpng, IJG (libjpeg-turbo), libtiff, and the FreeType Licence (FTL; never FreeType's GPLv2 option): permissive, attribution only.
- MIT-CMU: counted as the HPND family, matched by id, not by a string search for "HPND".
- Qhull: permissive with attribution (s3.5).
- Bitstream Vera (DejaVu fonts) and SIL OFL-1.1 (STIX fonts): **only for fonts that ship unmodified**, inside matplotlib's `mpl-data`, used to draw the user's own plots. They are code-library data, not app art. They never appear in our UI, icon, screenshots or site. Each one gets a log/assets.md row (Commandment 5).
- **Not added: BaKoMa (the Computer Modern fonts).** By default they are stripped from `mpl-data`, and the `cm` mathtext fontset is documented as unavailable. If Pernille reads the text and it plainly allows commercial redistribution inside an app, she brings it back to me; until then they stay out.
- FriBiDi (LGPL-2.1) is never linked (s3.5). Any GPL or LGPL anywhere fails the package.

This matters only under A1. Under A2 there is no Pillow or matplotlib in 1.0, and the table waits for 1.1.

### S2 and s4.2 Q3. The size budget, in one measure

- **One measure for every row, from today:** bytes of `zip -9` of the device `.app`, built with signing off, with the part minus without it. MB means 10^6 B. Each result goes into `sizes.tsv` with the measure's name. The App Thinning report replaces it once an archive can be exported (after the membership). "Compressed" in s1 item 4 means this measure.
- **Pure set: 16 MiB on disk (unchanged); 3.0 MB in the new measure, alarm at 2.7 MB.** The 2.5 MB figure was raw deflate per file. It left out about 535 KB of zip entries [Odalys's estimate], which the set always carried. Restated in the new measure, the review puts the set at about 2.34 MB, 94% of 2.5, before the signing hashes in `CodeResources`, which are unmeasured. A ceiling at 94% before its last unmeasured part is not a ceiling. It fails on the first stage build for a reason that has nothing to do with what ships. I am setting 3.0 MB on the honest measure and writing down that I raised it. I did not accept 2.5 and then move it: s4.2 Q3 was still open. If the measured number goes over 2.7, the first lever is jedi's `third_party` stubs (1,790 files, never imported, s2.3), not dropping a package. (Used in part on 2026-12-24: chair line 2026-12-24, T-12843, ruling 3, last section. Never imported is right, but jedi does read most of them as text.) Option (c) (build-time `.pyc`, about +2.5 MB) needs its own size ruling before it is used.
- **Native set:** the chair's 25 MB (s1 item 4) is the gate, in the new measure. Pernille's 20 MB and her per-package alarm lines (7 / 3 / 10) are stop-and-explain lines, not gates. They have no slack, and matplotlib's line includes fonttools, which is unmeasured.
- **Whole app: 60 MB accepted as a bound.** It becomes a number before Day 10. T-0286 takes one device-build measurement of the whole `.app` with signing off. Today's known parts are 44.8 MiB on disk before any package.

### S1, s4.2 Q4, and the Day 10 gate under each answer to #77

The trigger is dated, as the review asks. **If no Claude Code settings rule that permits importing pinned packages is applied by 2026-10-29 12:00 PM ET, numpy, Pillow and matplotlib are 1.1 that day,** whatever #77 says by then. That frees the two build days. The pure set does not ship on static checks alone (Worker Rule 1, matrix row 8).


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: S1, s4.2 Q4, and the Day 10 gate under each answer to #77, scrolls sideways" style="--tw:1280px" markdown="1">

| #77 outcome | Native set (s1, Day 10 = 2026-10-31 11:59 PM ET) | Pure set (jedi, parso, pyflakes, requests stack) | What changes on the board |
| --- | --- | --- | --- |
| **A1**, with T-0275/T-0280's rule applied by 2026-10-29 12:00 PM | s1 stands as written. Builder P1 (cibuildwheel) first; P2 (`pip wheel --no-build-isolation`) only if P1 fails on the iOS path, both behind s3.2's offline rule and S5's canary (s4.2 Q4: yes). numpy, then Pillow, then matplotlib, each alone. My judgment: with two build days, numpy is likely, matplotlib unlikely; the rule decides, not my guess | Host import test (s3.7) and the Simulator import through T-0286 by Day 10 | T-0243 unblocks; the s4 rows fill. s1 item 1 reads "cp315 or abi3" (review L1) |
| **A2**, with its rule applied by 2026-10-29 12:00 PM | **No native package in 1.0.** numpy, Pillow and matplotlib are 1.1 on the day A2 is recorded, with no further ruling. 4.1's "all three fail" list applies. Maren's L13 s6 "needs native code" text drops the three names. Matrix row 4 leaves the review notes. 20 MB of budget comes back | Same as A1: host test and Simulator import by Day 10 | T-0243 closes as 1.1. T-0286 drops the `.so`-to-framework step. S4's font and library table waits for 1.1 |
| **Answer or rule not in place by 2026-10-29 12:00 PM** | 1.1 that day, as under A2 | The only route left is a human check (review S1). That afternoon the Operator opens an Urgent Request with a provided script that an Investor runs and pastes back. If no pure package has a passing import by the feature freeze, 2026-11-03 (Day 13), the untested ones are out of 1.0. That means no completion, lint or requests. I say plainly that this is the worst branch for the product | T-0243 closes as 1.1. The Day 13 cut goes in the next report |

</div>


Either way the pure set's Simulator import is due by Day 10, the alpha. Day 13 is the hard stop.

### The other s4.2 questions

- **Q2 bytecode: (b)**, `.py` plus `pycache_prefix` in `Library/Caches/pycache`. It costs nothing in the bundle and keeps go-to-definition. If the first device run is over the launch budget, (c) comes back with its own size ruling. The bootstrap line is C1, Pernille's.
- **Q6:** `pydoc_data` stays stripped in v1. Empty keyword docs in completion is a known gap, written into the IDE's help text. It is not worth 641 KB of budget. `SSL_CERT_FILE` and `pycache_prefix` are C1 (above).
- **S5** (the dead proxy is not a network block) is Pernille's, inside T-0280: the canary, `sandbox-exec` if the session permits it, and the cache listing. **Low L1-L7** go to Pernille when s2-s3 are next touched. The L5 fixes to `pkg_measure.py` ship with T-0285, which reuses it.

What would make this fail: T-0286 slipping behind the five Idris P1 lines already in the Xcode lane. If it does, the Day 10 gate fails for a scheduling reason under every answer. That is why its date is binding and its place in the lane is written above. Second: a 2026-10-29 noon trigger that nobody checks. The Operator puts it on the board as a dated line.

Ines, CEO

## Chair line (Ines), 2026-10-27 6:32 AM ET (T-0413, on T-0410's finding)

Form: the finding is Idris's independent review (T-0410, log/audit/2026-10-27-t0410-review.md, 6f91c711). I checked its one load-bearing fact against the plan, not the build: the Release app in ops/runs/xcodebuild-20261027-061321.log carries no Acknowledgements file. I did not rebuild. This is the chair's ruling on S3 condition 1 (C30).

**Ruling: path (a). Condition 1 stands as written, and its date is now explicit: no build leaves this Mac (a TestFlight upload, internal or external, an App Store submission, or an archive handed to anyone) unless the app carries the generated Acknowledgements files and shows them on a screen.** I am not relaxing it. MPL-2.0 s3.1 asks us to tell recipients the source is under the licence and how to get a copy. The BSD and Apache notices from CPython's static libraries and from requests ask for the same, and they are in the same file. A user cannot read a file inside an app bundle, so "the text is in the bundle" alone would not meet it. A screen would.

One correction to the premise. The finding says "a TestFlight alpha". The Day 10 alpha is Simulator-only: alpha-day10-checklist.md s2 puts TestFlight and archives outside it, and ADR-001's row 13 has the first TestFlight build asked for at the Day 13 feature freeze (2026-11-03), if the membership is active. So nothing is distributed on Day 10, and condition 1 is not broken today. It would have broken on Day 13: T-0042's screen was planned for Day 14-15, a day after the first upload. That is my miss from the T-0331 queue, where I dated the screen to the rc and not to the first upload.

What follows, by date:
1. **By the Day 10 alpha build (2026-10-31 11:59 PM ET):** both files ship in the app at `Acknowledgements/Acknowledgements.json` and `Acknowledgements/Acknowledgements.txt` (bundle root), copied from `pywidget/ios/Acknowledgements/`. T-0412's phase fails the build when either is missing or differs by a byte from the repo copy. Today `check --app` does not look for them, so the tool changes first (T-0417, Odalys), then the phase and the resource lines (T-0412, Idris, now P1). The phase's existing failures stand.
2. **Gaps:** `complete` is false today (mpdecimal, HACL*, mimalloc). Gaps stay warnings in Debug and Release builds until 2026-11-02. In an archive (`ACTION=install`), any gap or `complete: false` fails the phase from today. For HACL* and mimalloc, which have no LICENSE file at CPython v3.15.1, I rule that the notice is the verbatim excerpt for each component from CPython v3.15.1's `Doc/license.rst`, with that path, the tag and the file's sha256 recorded in the components registry. That is the text CPython itself ships for those exact copies. mpdecimal 4.0.0's notice comes from its release tarball, read once through terms_guard with its sha256 recorded. All three go on T-0345 (Odalys), and they close by 2026-11-02.
3. **By the Day 12 build (2026-11-02 11:59 PM ET):** a plain Acknowledgements screen, pulled forward from T-0042 (T-0418, Idris). It has the s5.10.4 list and notice pages, reads the bundled JSON, and makes the notice text selectable. certifi's page carries the full MPL-2.0 text and the line from condition 1. Until the Settings screen exists, it is reachable from the app's root. A UI test reads back "Mozilla Public License Version 2.0" and one BSD notice on the Simulator. T-0042 keeps the Settings placement and the rc pass, Day 14-15.
4. **The Day 13 TestFlight ask (mine, plan row 13)** goes to the Investors only after T-0412, T-0417 and T-0418 are ticked with evidence, and an archive-mode run of the phase has passed with `complete: true`. If any of these is missing on Day 13, the ask waits. I do not ask with a known gap.

What would make this fail: T-0418 slipping in the Day 12 batch, which is already the fullest day in the Xcode queue. If it slips, the TestFlight ask slips with it; it does not go without the screen. Second: a phase that checks the files at a path other than the one the resource lines use. Both lines name the path above, and T-0412's evidence is a build with the resource removed.

Ines, CEO

## Chair line (Ines), 2026-10-31 1:16 PM ET (T-0345, correcting T-0413 item 2)

**Correction, mine.** Item 2 of the 2026-10-27 line says HACL*'s notice is a verbatim excerpt of CPython v3.15.1 `Doc/license.rst`, "the text CPython itself ships for those exact copies". That is false for HACL*. The file has no HACL section: 0 hits in `pywidget/licenses/upstream/cpython/license.rst` (sha256 456f5eb3, the tag's file by its source record). I ruled from a registry note and did not open the file. Odalys found it. The miss is the chair's. The mimalloc half of item 2 stands: that section exists and its notice is in.

**What I read**, 2026-10-31, one GET each through `tools/licence_fetch.py --save`, into a temp directory, nothing run. No CPython source tree is on this Mac, so these are the tag's files.
- `Modules/_hacl` at v3.15.1 has no LICENSE, COPYING or NOTICE file (contents API).
- Ten `.c` files (HMAC, Streaming_HMAC, MD5, SHA1, SHA2, SHA3, four Blake2) open with the same 23-line MIT header, byte for byte. Copyright lines: "2016-2022 INRIA, CMU and Microsoft Corporation", "2022-2023 HACL* Contributors". `Hacl_Hash_SHA2.c` is 44,266 B, sha256 f8af382de7e29a73c726f9c70770498ddd99e2c4702489ed6e634f0b68597c95, and line 23 closes the comment. `Lib_Memzero0.c` and `libintvector.h` carry no notice.
- HACL*'s own `LICENSE`, at the revision `Misc/sbom.spdx.json` names (8ba599b2f6c9701b3dc961db895b0856a2210f76), is Apache-2.0 only: 11,356 B, sha256 c5accbbd8546e94c34aed24afe689a617627d18eed5a6c48277e48db57c23851. Its `dist/gcc-compatible`, where `refresh.sh` copies from, has no licence file. Its root has no NOTICE. The SBOM says NOASSERTION.
- `Modules/_hacl/include/krml` is a second case. `FStar_UInt128_Verified.h`, `FStar_UInt_8_16_32_64.h` and `lowstar_endianness.h` carry "Copyright (c) INRIA and Microsoft Corporation. All rights reserved. Licensed under the Apache 2.0 and MIT Licenses." `Hacl_Hash_SHA2.c` calls that code (`FStar_UInt128_add`), so it is in the binary.

**Ruling 1, HACL*: pin the header.** It is the terms on the code we ship. HACL*'s repository `LICENSE` is not a better source: it is a different licence, and the generated C that CPython copied says MIT. The header also names the holders, and the repository file does not.
1. `hacl`: `python3 tools/licence_fetch.py hacl https://raw.githubusercontent.com/python/cpython/v3.15.1/Modules/_hacl/Hacl_Hash_SHA2.c`, then in `upstream` set `lines` [1, 23], no `dedent`, `repo_path`, `tag` v3.15.1 and that sha256, then `pin hacl`. The `/*` and ` * ` marks stay. `upstream_bytes` strips spaces only, and byte-exact is worth more here than tidy.
2. New row `hacl-krml`, part of `hacl`, licence `Apache-2.0 AND MIT`: notice is `FStar_UInt128_Verified.h` lines 1-4 at the tag (sha256 69dc2e78411e9b271100eb0d2a2d8dc39dd2348afc26f8b4cfba14c025102c7f). The header says "and", and nothing I read says it is a choice, so I read both and record no `elected`. The MIT text is `hacl`'s entry.
3. New row `hacl-apache`, part of `hacl`, licence Apache-2.0: notice is HACL*'s `LICENSE` at that revision, whole. The same shape as `certifi-mpl`. I am not leaning on OpenSSL's entry for the text, because no check would notice if that entry left.
4. Both new rows answer the Apache-2.0 4(d) duty: no NOTICE file in `Modules/_hacl`, `include/krml`, or HACL*'s root at that revision. Both get log/assets.md rows. `hacl`'s note and row 74 get corrected. The first registry `open` item goes.

Deadline stands. `pin hacl` lands today; after 2026-11-02 the gap fails `check`.

**Ruling 2: yes, before TestFlight.** A TestFlight build leaves this Mac, so it is distribution under the 2026-10-27 line. Of the thirteen parts below, five carry a BSD binary-form clause (Mersenne Twister, Select kqueue, cfuhash, Global Unbounded Sequences, Zstandard bindings) and the other eight say the notice goes in all copies. CPython's `LICENSE.txt`, the entry on our screen, carries none of them (grep on the pinned notice). A `complete: true` that ignores them claims more than is true.

My read of the 25 headings under "Licenses and Acknowledgements for Incorporated Software" (line 298 on), against the pinned bundle and `stripped`:
- **Ship, no notice yet (13):** Mersenne Twister (`_random`), Cookie management (`http.cookies`), Execution tracing (`trace`), UUencode (`encodings/uu_codec`), XML-RPC (`xmlrpc.client`), Select kqueue (`select`), SipHash24 (`Python/pyhash.c`; `nm` shows no symbol, it is static, so read as shipped until Odalys shows otherwise), strtod and dtoa (`_Py_dg_strtod`), cfuhash (`_Py_hashtable_*`), asyncio (uvloop), Global Unbounded Sequences (`_Py_qsbr*`), Zstandard bindings (`_zstd`), Unicode Character Database (`unicodedata`).
- **Open (1):** Sockets. WIDE's `getaddrinfo` is compiled only where the platform lacks one. Odalys reads `_socket` and says which.
- **Covered (5):** OpenSSL, expat, libffi, libmpdec, mimalloc.
- **OS (1):** zlib, the iOS system library.
- **Not in the app (5):** Asynchronous socket services and test_epoll and W3C C14N (`test`, stripped), Profiling module (`profiling.sampling`, stripped), Pixi packages (`Tools/`).

These are my counts from one read, not a check. T-0903 makes them one. `check` reads the headings out of the pinned file and fails on any heading with no recorded answer, so a Python bump redoes the sweep on its own. No upload before T-0903 is ticked, even with `complete` true.

What would make this fail: `Doc/license.rst` calls itself "incomplete, but growing", and HACL* proves it. A pass means that list is answered, not that nothing is missing. So the binary reads stay, and T-0903 reads `Misc/sbom.spdx.json` once too. Second: thirteen more entries on a plain list. The screen reads the JSON in order, so I expect no Swift change. T-0042's rc pass reads it on the Simulator.

Ines, CEO

## Chair line (Ines), 2026-12-24 4:57 PM ET (T-12842, numpy and Pillow in 1.0)

Four rulings asked for by Pernille (T-12842). I read her record of today, #77 and #79 in full, `rules/pkg_sandbox.py`'s own words, the licence texts inside the two device wheels she fetched, and the links and lowest iOS of their 28 compiled files. All of it was read as data. Nothing was run. Section 1's Day 10 dates are spent; its four tests still say what "working" means.

**Ruling 1, ready-made wheels: yes, for numpy and Pillow.** Section 1 item 1 may be met by the wheels PyPI serves under those two projects' own names, in place of a build here. That <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> section 3.3's bar on P3 for these two, and for no other package and no other host; matplotlib comes back to me. Why: with a ready-made wheel for iOS on PyPI, building here would mean a pin, a licence row and an offline recipe for each of Pillow's C libraries, for a result fewer people have tested. The case against: a compiled file can't be read the way source can. And one correction to the request: nobody has shown a signed-off build. What we know is that PyPI serves these files under the projects' names and that the hashes match. That is the trust we already give the pure wheels, here for code we can't read. So:
1. Both slices of each are pinned in `manifest.toml` by URL and sha256, and fetched through `tools/terms_guard.py`. The matching source archive is pinned beside them, for the licence texts and as the way back.
2. Before staging, every compiled file is read, not run: its lowest iOS is 18.0 or under, and it links only to Python and to Apple's public system libraries. Today's device wheels pass: iOS 17.0 and 13.0; Python, Accelerate, libSystem, libc++ and libbz2. The Simulator wheels are still to be read.
3. Section 1 items 2 to 4 stand unchanged, and the widget extension carries neither.
4. No patch of ours goes into a ready-made wheel. If one is needed, that package goes back to the source road.

**Ruling 2, numpy 2.6.0rc1: yes, for development and internal test builds only.** It is re-pinned to 2.6.0 before any App Store archive or any build for outside testers. No release candidate goes in either, and a check at upload refuses one, so that this doesn't rest on memory. If 2.6.0 is not out when we are ready to submit, it comes back to me with the choices; a release candidate is not one of them.

**Ruling 3, licences.** Added to section 0.1 (Pernille copies the rows there and into `FAMILIES`):


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: Chair line (Ines), 2026-12-24 16:57 ET (T-12842, numpy and Pillow in 1.0), scrolls sideways" style="--tw:960px" markdown="1">

| Id | Allowed for | Read in |
| --- | --- | --- |
| 0BSD | any package, file or linked library | numpy's `pythoncapi-compat/COPYING`: any purpose, no notice asked |
| CC0-1.0 | code only, never art, fonts or sound; one exception since 5:22 PM ET, Pillow's own Aileron Regular (below) | numpy's `splitmix64/LICENSE.md`, and one file of `highway`. It gives up copyright; I rely on it for nothing about patents |
| ~~Public domain, for liblzma only~~ **withdrawn 5:22 PM ET: the row is 0BSD, see below** | that linked library | Pillow's `LICENSE`, LIBLZMA: "You can do whatever you want with the files that have been put into the public domain." Only liblzma, never XZ's tools or scripts, which are partly GPL. We print the credit line it calls polite |
| HarfBuzz's "Old MIT" text (MIT-Modern-Variant) | FreeType's `ft-hb.c` and `ft-hb.h` only | Pillow's `LICENSE`, HARFBUZZ: any purpose, no fee, provided the copyright notice and two paragraphs appear. Allowed, in the MIT family, with the whole notice printed. **Corrected 5:10 PM ET:** the row was for HarfBuzz itself, which isn't in Pillow's files; see below |
| X11 (added 5:10 PM ET) | linked libxcb only | Pillow's `LICENSE`, XCB: the MIT permission, plus "the names of the authors or their institutions shall not be used in advertising or otherwise to promote" the software without their written leave. **Allowed**, in the MIT family |
| MIT-open-group (added 5:10 PM ET) | linked libXau only | Pillow's `LICENSE`, XAU: use, copy, change, distribute and sell for any purpose, no fee, with the notice kept in all copies and in the documentation, and the same limit on The Open Group's name. **Allowed**, in the MIT family |

</div>


**What is in Pillow's two files** (corrected 5:10 PM ET; found by Pernille with `nm`, and I ran it again on the device and Simulator files, all eight compiled files in each):
- **libxcb and libXau are linked into `_imaging`,** 942 and 6 symbols. libXdmcp's text is in the `LICENSE` too, but it has no symbol in either file, so it gets no row.
- **HarfBuzz, raqm and FriBiDi are not linked:** no symbol of theirs. `_imagingft` only holds the name `libharfbuzz.0.dylib` and can look for it at run time through `dlopen`. We ship no such file.
- **A little HarfBuzz code is there all the same.** Pillow's `LICENSE` says FreeType's `ft-hb.c` and `ft-hb.h` hold code "taken almost verbatim" from HarfBuzz, under its Old MIT text, and their functions (`ft_hb_ft_font_create` and others) are in `_imagingft`. So that notice is still owed.
- **Pillow's own parts list can't be the count.** It leaves out libXau and lists HarfBuzz, raqm and FriBiDi. It also lists libimagequant, under the GPL: neither `_imaging` file has a symbol of it (checked 5:22 PM ET). Rows follow the symbols.

Both X11 texts ask for two things. We print each notice whole on the Acknowledgements screen, and we never use those names to promote the app. The ids are my match: Pillow's parts list also says X11 for libxcb, and I know the wording of all three from memory, not from a copy of the SPDX texts. A row for one library holds for that library alone, so `pkg_stage.py` must check the name as it does for certifi (`MPL_ONLY_FOR`); an id added to `FAMILIES` by itself would allow it everywhere.

Where a part offers a choice we take the permissive one and record it: FreeType under the FTL (S4), highway under BSD-3-Clause. Every other linked library in Pillow's file still needs its own row in `recipes/pillow/LICENSES.tsv`. An id not on the table still stops and comes to me. Any GPL or LGPL part in the binary fails the package; `PIL.features` confirms that on the first import that is allowed.

**liblzma's row is 0BSD, not public domain** (corrected 5:22 PM ET, on Pernille's question). The licence follows the version that is linked, not the text Pillow prints. XZ's own page (tukaani.org/xz, read today) says that from 5.5.2beta on its core parts are under 0BSD. Both `_imaging` files hold the version text `5.8.4` beside liblzma's own checksum words, so I take that as liblzma's version; Pillow's parts list doesn't name the library. The row reads: liblzma 5.8.4, 0BSD, read from `COPYING.0BSD` at that version's tag, which she fetches as we did for 5.6.4. Its note says that Pillow's `LICENSE` still prints the older public-domain text. We leave that file as it is. XZ's tools and scripts stay out.

**Pillow's two built-in fonts** (added 5:22 PM ET). Pernille remembers two fonts held as text in `PIL/ImageFont.py`, for `ImageFont.load_default()`: Aileron Regular, and an old bitmap Courier. That file stays closed until #646 is answered, so this is ruled on conditions. Pillow's public pages bear her out in part: `load_default()` loads "a version of Aileron Regular", "with a more limited character set", or else "a 'better than nothing' font", which they don't name. Pillow's `LICENSE` names neither font.
- **Aileron Regular: allowed, if the file holds what those pages say.** The maker's page (dotcolon.net/fonts/aileron, read today) says "No Rights Reserved", links to CC0 1.0, and lets anyone change it and pass it on. So Pillow's cut-down version is fine, though S4 asks for unmodified fonts elsewhere.
- **The bitmap font: allowed only if written terms from its owner are found, and all of these are true.** They let anyone use, copy, change and pass it on, inside a paid app, for no fee. They ask for no more than a printed notice and leaving the owner's name out of advertising. They have no "non-commercial" or "personal use" limit, and no duty to share our own work. They are about this font: Pillow's own licence doesn't cover someone else's font by saying nothing. The id and the text come to me before the row is written.
- **If the terms fail, or none are found, the ready-made Pillow does not go in.** We can't cut the font out, because no patch goes into a ready-made wheel (ruling 1, item 4), and not calling it doesn't help, since it ships all the same. Pillow then goes back to the source road, with the font removed there.
- **Both are for the person's own pictures only**, as in S4: never our interface, icon, screenshots or site. Each gets a `font` row in `recipes/pillow/LICENSES.tsv`, a `log/assets.md` row and a line on the Acknowledgements screen. The exception is for this font in this package, and `pkg_stage.py` checks it by name.

**What Pernille reads once #646 allows it, before any merge,** as data, in the pinned device and Simulator wheels: in `PIL/ImageFont.py`, the comments beside each font's text and any name, version, owner or licence there; in Aileron's own data, its copyright and licence fields; and for the bitmap font, its exact name, then its owner's published terms for that same font. If the file holds a third font, or a different one, it comes back to me.

**Ruling 4, importing them in the app on the Simulator: not mine to allow. Nobody runs either library on this Mac until the Investors answer.** The words, not my wish:
- #77 asked for two things: the build scripts of numpy, Pillow and matplotlib from source, and "a host import test of the pure-Python set". Answer A allows it "under these conditions", among them "Builds and tests run in a fresh temp directory outside the repo". A ready-made compiled library is not mentioned, and the app on the Simulator is not that folder.
- #79's two rules each let a session run "exactly one command form of one script, and nothing else". The import form is for "a pinned pure-Python wheel". Its revert rule reads: "Remove them if a session runs package code any other way."
- `rules/pkg_sandbox.py` has the same two forms and refuses the rest.

Section 1 item 3 asks for the Simulator import, but this ADR is ours and can't widen an Investor's answer. That the app already imports the pure set there is a habit, not a permission for compiled code. So the question goes to them.

**Filed as #646, and widened at about 5:05 PM ET.** One card now asks whether the app may run, on the Mac mini, the MacBook and the test iPhone, from the projects' own pinned files: numpy and Pillow; ruling 5's six plain-Python libraries with the plain-Python ones they need; and the eight already in the app. It says plainly that we didn't compile numpy or Pillow, and that the code runs with the app's own access, outside the package sandbox. What each answer does:
- **A, yes to all:** the new ones are added, and the app's own tests import them.
- **B, only the plain-Python ones:** the six go in; work on numpy and Pillow stops for 1.0.
- **C, the plain-Python ones, and numpy and Pillow from source:** the repair of `rules/pkg_sandbox.py` goes to the Investors as its own card, and the files we build then need this same yes.
- **D, no to the new ones:** the work stops, and we ask whether the eight may stay.
- **No answer:** none of the new ones is run.

**Until #646 is answered:** pins, licence rows, reading, staging, signing and sizes go ahead, all in Pernille's copy. No app that holds either library is started, on the Simulator or as a test host. None of it merges to `main`, where every later test run would start such an app, and none goes to TestFlight.

What would make this fail: a wheel replaced by a later one without a new read (the sha256 stops that), or a yes read too widely. It covers the libraries the card names and the plain-Python ones they need. matplotlib, pandas, anything else compiled, and installing by name are each a new question.

**Ruling 5, added 5:02 PM ET (T-12843: Beautiful Soup, python-dateutil, icalendar, feedparser, Astral, segno, and what each needs): in the app, not without an Investor's answer.** #77 and #79 allow these one test, the sandbox's import test, once each is a pinned pure wheel. They don't allow the app: it is not the "fresh temp directory outside the repo", and #79 calls running package code "any other way" a reason to take its rules back. Passing the import test first would not change that. That test can't start today: `rules/pkg_sandbox.py` is not executable, and only an Investor may change it; nobody starts it another way.
The same words don't cover the eight we ship either. We told the Investors on #79 (11-03) that "the pure set already imports in the app", and they did not object; that is not a yes. So #646 asks about both: the eight, and these six with their needs (corrected 5:10 PM ET; I had written a separate card). The repair of `rules/pkg_sandbox.py` isn't on it. With a yes, the app's own tests import the six, so the separate import test isn't needed; only answer C needs the repair, on its own card. I don't stop the eight meanwhile, and the card says so.
Until the answer the six may be pinned, read, licensed and sized, and nothing that holds them is started, merged or sent to TestFlight.

Ines, CEO

## Chair line (Ines), 2026-12-24 6:09 PM ET (T-12843, the pure-Python libraries: icalendar's table, tzdata, the size)

Three questions from Pernille, ruled on the pinned wheels read as data. Nothing in them was imported or run. #646 has no answer yet, and ruling 5 above stands: nothing here lets anyone start, merge or send to TestFlight an app that holds the new libraries.

**Ruling 1, icalendar's table of Windows time zone names: allowed, under Unicode-3.0, for that one file.** `icalendar/timezone/windows_to_olson.py` (7,490 bytes) says it is made from the Unicode Consortium's CLDR data, commit `c33a1f0a23e3b676b406345fe0b42c130defc51d`, dated 2025-04-10. icalendar's own BSD-2-Clause text doesn't mention Unicode. The Unicode License V3 that we carry for CPython lets anyone use, copy, change, distribute and sell the data. It asks that its notice go with the copies or their documentation, and that the holder's name stay out of advertising. Conditions:
1. The notice comes from CLDR's own `LICENSE` at that commit, fetched with `tools/licence_fetch.py`. CPython's copy doesn't stand in for it. If that file isn't the Unicode License V3, it comes back to me.
2. A `file` row in `recipes/icalendar/LICENSES.tsv`, an entry of its own in `components.json` with the whole notice on the Acknowledgements screen, and a `log/assets.md` row.
3. Unicode-3.0 gets a row in section 0.1 and in `FAMILIES`, for this file in icalendar only. `pkg_stage.py` checks the package's name, as it does for certifi, and the file's path. Any other file or package with Unicode data is a new question.
4. We never use Unicode's name to promote the app.

When all four are done, icalendar's `hold` goes. Its `waits` on #646 stays.

**Ruling 2, tzdata's licence: Apache-2.0 and a note are enough.** The package says Apache-2.0 and carries that text. Its text tables (`tzdata.zi`, `zone.tab`, `zone1970.tab`, `iso3166.tab`, `leapseconds`) each say that they are in the public domain, and the time zone project says the same of its data (quoted from its `LICENSE` in `docs/research/T-1032-city-list.md`, source 3). The note quotes those lines. No new licence family is added for packages. Ruling 3 leaves tzdata out, so no row is written now; this holds if it comes back.

**Ruling 3, the size: the ceiling stays at 3.0 MB with the alarm at 2.7. tzdata stays out because we don't need it, and jedi loses the stubs we don't use.**

*tzdata, on need alone.* It is a fallback for systems without time zone files, and the iPhone has them.
- **iPhone 15, iOS 27.2.1, build 10** (`pywidget/docs/research/build10-steps-0620-test-libraries.jpg`): all 51 extension modules pass in the app. The `_zoneinfo` row opened `Europe/Oslo` by name and checked its summer offset. That build had no tzdata, and nothing in the app changes where Python looks (`/usr/share/zoneinfo` first).
- **The company iPhone SE, iOS 27.3** (`ops/evidence/T-11349/phone-trees.txt`) agrees: midnights move by an hour across the November clock change.
- **By their code, the libraries manage without it.** icalendar uses only Python's `zoneinfo`. python-dateutil looks in the system folder first and treats a missing tzdata as "zone not found"; only its old `dateutil.zoneinfo` module needs the package. Astral asks for it on Windows only.
- **Not shown yet:** that the phone lets Python *list* its zone folder, which icalendar does (`available_timezones()`) to see whether it knows a zone. If it can't, icalendar can still open a zone by name, and it uses the calendar file's own zone rules for one it doesn't know. The widget process is also unproven (T-10613), but packages don't run there.

Conditions:
1. tzdata's pin leaves `manifest.toml`, and so does its name in the `requires` lists of python-dateutil and icalendar, because `pkg_verify.py` refuses a required name that isn't pinned. Both entries say it is left out and why. The new row for python-dateutil in section 2.2 says "lists tzdata, which we leave out (T-12843, ruling 3)", not "needs tzdata". Install from file isn't affected: it checks only what the picked files ask for, and someone whose own library wants tzdata can pick that file too.
2. After a yes on #646, and before TestFlight, a test in the app on the iPhone shows four things: `available_timezones()` isn't empty; `dateutil.tz.gettz("Europe/Oslo")` gives a zone with the right summer and winter offsets; an `.ics` event with `TZID=Europe/Oslo` gets the right time; and so does one with `W. Europe Standard Time`.
3. If any of the four fails for want of zone data, tzdata comes back to me together with the ceiling. With it, and the jedi cut below, the set is about 3.14 MB, over 3.0.

*jedi earns its place, not all its bytes.* It is the editor's completion (ADR-001 3.1 C5). S2 named its stubs as the first thing to cut, so I use that before touching the ceiling. Two parts go, as `[[package.drop]]` entries. The sizes are my own, by `zip -9`, on the pinned wheel:


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: Chair line (Ines), 2026-12-24 18:09 ET (T-12843, the pure-Python libraries…, scrolls sideways" data-n="2" style="--tw:786px" markdown="1">

| Left out | Files | Saves | What is lost |
| --- | --- | --- | --- |
| `^jedi/third_party/typeshed/(stdlib\|third_party)/2/` (in the manifest, a plain bar) | 267 | 206,847 B | Nothing. They describe Python 2, and jedi's own code never looks in them on Python 3 |
| `^jedi/third_party/django-stubs/.*\.pyi$` | 477 | 356,319 B | Someone who adds Django through Install from file gets plainer completions, read from Django's own code. jedi opens these files only when Django is there, and carries on when one is missing |

</div>


Both together save 563,166 B. The rest of typeshed stays, because completion reads it. `django-stubs/LICENSE.txt` stays in too, so the stage tool's rule against leaving out a licence needs no exception, and the notice, its row and the Acknowledgements test stay as they are.

This overrules section 2.1, where Pernille kept the Django stubs. Her reason was fair: they have a use, and a changed tree is a patch to carry. But a drop edits no file, the tool refuses a pattern that matches nothing, and I won't raise a ceiling for a library we don't ship.

*The sum, computed and not staged:* 3,700,242 less tzdata's 419,533 less jedi's 563,166 is **2,717,543 bytes**. That is under 3.0 and about 18 KB over the alarm. The sum already leaves out icalendar's own tests. Conditions:
1. Pernille stages the set and writes the measured figure in `sizes.tsv`. That figure decides, not mine.
2. Over 2.7 and under 3.0, this section is the explanation the alarm asks for. The next library added must say what it costs. Over 3.0 it comes back to me, and nobody edits `CEILINGS`.
3. The editor's completion tests pass with the two parts gone, along with a new one: with Django's stubs left out, completing on a package named `django` gives an answer and no error.

jedi is already in the app, and ruling 5 doesn't stop the eight while #646 is open. This cut only takes files out, so it may merge before the answer, on three terms: it goes with the `[[package.drop]]` support it needs, which is only in Pernille's copy today; none of the new libraries goes with it; and the completion tests in condition 3 have passed.

**Against card #646:** it asks about the six named libraries "with the small plain-Python libraries they need". Those are now soupsieve, typing-extensions and feedparser-sgmllib, with python-dateutil already one of the six. Leaving tzdata out makes the set smaller than the card allows for, so there is nothing new to ask the Investors.

What would make this fail: reading two phones as every phone, which is why the test comes before TestFlight; or a new jedi version that moves these folders, which the stage tool catches because a pattern that matches nothing stops the build.

Ines, CEO

**Pillow's fonts and four plug-ins, ruled** (Ines, 2026-12-24 7:36 PM ET, after #646 was answered A). I read Pillow's Python files as data; nothing was run. All 97 are the same in both wheels. This replaces two of my lines: ruling 1 item 4 ("No patch of ours goes into a ready-made wheel"), for the one change below only, and the 5:22 PM line "We can't cut the font out". I had treated a text file like a compiled one. Compiled files still get no patch, and a second change comes back to me.
1. **Aileron Regular 1.102: passes.** Its own fields say "No Rights Reserved.", Sora Sagano, dotcolon.net; 116 glyphs. With the maker's CC0 page, that meets the 5:22 PM condition. `pkg_stage.py` checks a font row only when a loose font file exists, so it must also demand and check the row `font PIL/ImageFont.py CC0-1.0`, and allow CC0 for a font there and nowhere else.
2. **The bitmap font: left out.** The file names it only `courB08`, with no owner or terms, and we don't guess at one. It is only the fallback when `PIL._imagingft` (FreeType) doesn't load, and both wheels have that file. So nobody needs the X.Org page, and its refusal stands. The change, after the wheel's pin and RECORD pass, is lines 968-1091 of `PIL/ImageFont.py` replaced by:
```python
def load_default_imagefont() -> ImageFont:
    # Changed for PyWidget (T-12842): Pillow's old bitmap font is left out.
    msg = (
        "Pillow's old bitmap font isn't included in PyWidget. "
        "ImageFont.load_default() uses Aileron, which needs Pillow's "
        "FreeType part (PIL._imagingft)."
    )
    raise OSError(msg)
```
   - It is a `[[package.change]]` in `manifest.toml`: path, lines, this text, the reason, and sha256 before `9182befa0e4047e8df244ca9e8534fdb52312bcf10219629c608c91efe8a6821` and after `67c0328cf10329086b934bdbe5d1c857988a5a5a2114469b5ef1a2d0cfc18872` (55,335 bytes). Either hash wrong: the stage step refuses. No diff is kept, because it would hold the font.
   - The stage report lists the file as changed, and `check` uses the new hash. The wheel's RECORD stays as published, so its line for this file no longer matches; that is expected. The tool's "no kept file is changed here" is corrected.
   - First Simulator import: `load_default()` returns a `FreeTypeFont`, and `load_default_imagefont()` raises this error.
3. **`PIL/MspImagePlugin.py`: left out, so no row and no credit line.** Its comment credits an O'Reilly text under a Creative Commons Attribution licence, with no version, and that family isn't on the table. A `[[package.drop]]`, `^PIL/MspImagePlugin\.py$`, does it. Pillow skips a plug-in it can't import (`init()` and `_import_plugin_for_extension()` catch it). The loss is Windows 1 and 2 Paint pictures (.msp). A test opens one and gets Pillow's usual "cannot identify image file".
4. **Four plug-ins with terms of their own, not yet in `recipes/pillow/LICENSES.tsv`: all stay.** `PIL/IcoImagePlugin.py` is Apache-2.0, "Copyright 2008 Bryan Davis": a `file` row, and its own Acknowledgements entry with that header and the full Apache text already in our repository. `BlpImagePlugin.py`, `DdsImagePlugin.py` and `FtexImagePlugin.py` are CC0 code, which the table allows: a `file` row each.
5. **The notice.** Above Pillow's own licence text, which stays whole, and in its `log/assets.md` row: "Changed for PyWidget: Pillow's old bitmap font (in PIL/ImageFont.py) and its Windows Paint plug-in (PIL/MspImagePlugin.py) are left out." No page calls Pillow unmodified.

**#646 covers this, as I read it:** the file is still the maker's, fetched and checked against its one pin; we then take two things out. The Operator says so on #646 as a report, not a question. `hold` comes off once 1 to 5 are in and the stage step passes for both wheels.

## DRAFT for Ines to confirm, 2026-12-27 8:26 PM ET (Pernille, T-14174): numpy's SunPro notice

Confirmed by Ines, 2026-12-28 12:20 PM ET (chair line, item 4).

Not a ruling until Ines confirms it. It is the dated line that section 0.1's SunPro row says is to come; I have not changed that row.

**What the licence is.** Some of numpy's maths functions (npymath, compiled into `numpy/_core/_multiarray_umath`) come from code Sun Microsystems published in 1993. The whole notice, from `numpy/_core/src/npymath/npy_math_internal.h.src` lines 48-53 in the pinned `numpy-2.6.0rc1.tar.gz`, kept in `pywidget/licenses/notices/numpy-sunpro-2.6.0rc1.LICENSE`:

> Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
>
> Developed at SunPro, a Sun Microsystems, Inc. business. Permission to use, copy, modify, and distribute this software is freely granted, provided that this notice is preserved.

**What it asks.** One thing: the notice is kept. It has no fee, no source-code duty and no limit on selling the app.

**How we meet it.** The notice ships in the app word for word, in `Acknowledgements.json` (id `numpy-sunpro`) and in `Acknowledgements.txt` ("Python packages: Sun Microsystems math code (in NumPy)"), so it is on the Acknowledgements screen. `tools/pkg_stage.py` takes this licence for npymath in numpy and for nothing else.

**The id.** `SunPro` is an id on the SPDX licence list, not deprecated: read 2026-12-27 in the copy of that list that pip carries (`pip/_vendor/packaging/licenses/_spdx.py`), not on spdx.org. If Ines confirms, "from memory, not yet checked" can go from the row in section 0.1 and from `packages/recipes/numpy/LICENSES.tsv`.

**When to read it again.** With numpy 2.6.0's finished source, before any App Store archive: the line numbers and the notice are read there again.

## Build note, 2026-12-28 (Pernille, T-14335): how Pillow went in

Not a ruling. Ines's own dated line for her two answers of 2026-12-25 (2:25 and 3:36 AM ET) is the chair line below; this says what was done under them.

- **Step 1 of 3:36 AM, the three libraries.** The makers' own archives, saved by an Investor (#650), were read as data and not run: libtiff 4.7.2 (sha256 `672bd7d10aee4606171afb864f3570b83340f6a33e2c186dc0512f7145ffdf6a`), OpenJPEG 2.5.4 (`a695fbe19c0165f295a8531b1e4e855cd94d0875d2f88ec4b61080677e27188a`) and brotli 1.2.0 (`816c96e8e8f193b40151dad7e8ff37b1221d019dbcb9c35cd3fadbfe6477dfec`). Pillow's build names their versions and no hash, so the match is by version. Every notice found in a file that is compiled into Pillow is on the Acknowledgements screen; the rows are in `packages/recipes/pillow/LICENSES.tsv`. The 18 Berkeley lines match the new copy word for word. Each notice falls under a licence already in section 0.1.
- **Step 2, AVIF.** `PIL/_avif.*.so` and `_avif.pyi` are left out by a `[[package.drop]]`, with their five acknowledgements. Pillow then says AVIF isn't supported.
- **The app's name.** The two sentences Pillow says about its left-out parts now name Amper, not PyWidget, because a person reads them. So `PIL/ImageFont.py`'s hash after the change is `29baa38aaf306d8e910c40f0a5a8f25eee01f6828a9e53b3898752df75dbe3ab`, not the one in item 2 of the 7:36 PM ruling, and `PIL/ImageTk.py`'s is `98c060d726325a4e1c3a81605d5a832c4b2485bdf04c9efdb49a471cca89d44f`.
- **For Ines, before the merge.** Three notices say "with permission" and give no terms of their own: Frank D. Cringle's viewfax (in libtiff's fax decoder), John Cupitt's VIPS (in libtiff's color routines) and Evan Nemerson's Hedley (in a brotli header). They are printed word for word. Whether that is enough is hers to say. Answered: allowed (chair line below, item 1).

## Chair line (Ines), 2026-12-28 12:20 PM ET (T-14335, Pillow's notices; also my answers of 2026-12-25 for T-12842)

**Pillow 13.0.0 may go into the app.** This line also puts on record my answers of 2026-12-25, 2:25 and 3:36 AM ET, which were owed here.

**1. Three pieces used "with permission": allowed, for these pieces at these versions only.** They are Frank D. Cringle's viewfax code in libtiff 4.7.2 (`tif_fax3.c` 32-37, `tif_fax3.h` 32-34, and `tif_fax3sm.c`, which is generated by `mkg3states.c` with the same lines), John Cupitt's VIPS color routines in libtiff 4.7.2 (`tif_color.c` 25-28), and Evan Nemerson's Hedley macros in brotli 1.2.0 (`port.h` 12-13 and `platform.h` 43-44).
- The licence we rely on is the one at the head of the file: libtiff's, or MIT for brotli. The library's makers license the whole file and state in it that the owner gave permission. The owner is named, and the words are printed whole on the Acknowledgements screen.
- We haven't seen the permissions themselves, so how far each reaches isn't settled. If anyone disputes one, Pillow comes out of the next build until it is answered.
- We take this code under those file licences only, never under the public licences of viewfax, VIPS or Hedley. If one of those is GPL or LGPL, this is not an exception to section 0.1: such a part is still refused wherever its own GPL or LGPL terms are the ones that apply.
- No id is added to section 0.1. Any other "with permission" comes to the chair.
- **Added 1:19 PM ET, a fourth piece, on a different ground:** lines 324-349 of OpenJPEG 2.5.4's `ht_dec.c`, which the file calls "borrowed" without naming an owner, a source or a permission, are allowed at this version only, under the BSD-2-Clause licence that the file's three named holders (Aous Naman, Kakadu Software and the University of New South Wales) put on the whole file; they look like the author's own earlier code, but that isn't proven, so if anyone disputes them Pillow comes out of the next build until it is answered, and any other code called "borrowed" with no owner named comes to the chair.

**2. `tif_luv.c` and `tif_pixarlog.c`: libtiff.** The terms are libtiff's, with one more protected name in each. We never use these names to advertise or publicize the app: Sam Leffler, Silicon Graphics, Greg Larson, Pixar. They stand in the printed notices and in licence records such as this one. On 2026-12-28 no store, press, support, launch, site or guide text named any of them.

**3. Two changed files, in the app's name.** The texts say Amper. They replace the PyWidget texts of 2026-12-24 7:36 PM (item 2) and 2026-12-25 2:25 AM (answer 3), and the hash `67c0328cf10329086b934bdbe5d1c857988a5a5a2114469b5ef1a2d0cfc18872`. I rebuilt both files from both wheels, and the hashes match.

`PIL/ImageFont.py`, lines 968-1091. Before `9182befa0e4047e8df244ca9e8534fdb52312bcf10219629c608c91efe8a6821`, after `29baa38aaf306d8e910c40f0a5a8f25eee01f6828a9e53b3898752df75dbe3ab`:
```python
def load_default_imagefont() -> ImageFont:
    # Changed for Amper (T-12842): Pillow's old bitmap font is left out.
    msg = (
        "Pillow's old bitmap font isn't included in Amper. "
        "ImageFont.load_default() uses Aileron, which needs Pillow's "
        "FreeType part (PIL._imagingft)."
    )
    raise OSError(msg)
```

`PIL/ImageTk.py`, lines 27-269. Before `c04c6493e880620007f07bf3fcf30e190b805ec573e6e43c6b4fed70357947f5`, after `98c060d726325a4e1c3a81605d5a832c4b2485bdf04c9efdb49a471cca89d44f`:
```python
# Changed for Amper (T-12842): Pillow's Tk window support is left out.
raise ImportError(
    "PIL.ImageTk isn't included in Amper. It shows pictures in "
    "Tk windows, which iPhone and iPad don't have."
)
```
These are the only two files of Pillow we may change. A third comes to the chair.

**4. The answers of 2026-12-25, 2:25 AM.**
- **Berkeley's notice in `tif_lzw.c` (1463-1480): allowed**, for that file in Pillow only, with the whole notice printed. The sentence "Includes software developed by the University of California, Berkeley." goes on its Acknowledgements entry, in the app guide, at the end of the App Store description, in the footer of every page about the app, and in the press kit, the TestFlight description and each launch post or advert. It never stands beside a feature, or in words that suggest the university backs the app. The printed lines match the maker's archive word for word (Pernille, 2026-12-28).
- **SunPro in numpy: allowed**, for npymath only, with the whole notice printed. Pernille's draft of 2026-12-27 8:26 PM is confirmed.
- **Pillow's Tk parts are left out:** `PIL/_imagingtk.*` and `PIL/_tkinter_finder.py`. `PIL/ImageTk.py` stays, changed as above.
- **Beautiful Soup's `bs4/builder/_lxml.py` is left out**, because it holds a function copied from lxml, whose licence isn't in the wheel.
- The Acknowledgements screen says "Changed for Amper" and what is left out, above each of the two packages' licences.

**5. The answers of 2026-12-25, 3:36 AM.**
- **libtiff 4.7.2, OpenJPEG 2.5.4 and brotli 1.2.0: the condition is met.** Pernille searched every C file and header in the makers' own archives, saved by an Investor (#650; hashes in the build note above), and printed each notice found in a compiled file. The match to Pillow's build is by version, because Pillow names no hash.
- **libavif, dav1d and libyuv are left out, with aom and fastfeat:** `PIL/_avif.*`. AVIF comes back only when those sources have been lawfully read.
- **libjpeg-turbo, zlib-ng, xz and FreeType pass on their makers' own licence words**, without a file-by-file search. That is a judgement, not a proof.

**6. When it is read again.** With any new version of Pillow, libtiff, OpenJPEG or brotli: these rulings hold for the versions named here. The store page claims Pillow only after `PackageSmokeTests` passes on a real iPhone.

What would make this fail: a permission that reaches less far than the libraries say, or the Berkeley sentence dropped from a public text, which nothing checks for today.

Ines, CEO
{% endraw %}

</div>
