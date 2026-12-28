---
layout: "default"
title: "Can matplotlib be built for iPhone? The short try (T-12845)"
section: "documents"
description: "In short. After approvals, probably yes; not today. The locked build tool can&#x27;t start, and four of the C archives matplotlib needs sit at addresses our rules bar. Size, an estimate: 9.3 to 9.8 MB zipped, just under the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/matplotlib-try.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 68 · Mon Dec 28</span><span><code>pywidget/docs/research/matplotlib-try.md</code></span></div><h1>Can matplotlib be built for iPhone? The short try (T-12845)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-28, from 3:10 PM EST; first written down at 3:23 PM. Read and measured on the Mac; **no iPhone build was made**.

**In short.** After approvals, probably yes; not today. The locked build tool can't start, and four of the C archives matplotlib needs sit at addresses our rules bar. Size, an estimate: **9.3 to 9.8 MB** zipped, just under the 10 MB line. Work left, an estimate: **17 to 33 hours**, 2 to 4 working days, plus waits for approvals. I call that **more than a day or two** (section 5 says why), so by #684 we stop here and tell the Investors.

Each line below says how I know it: *measured*, *read* (in the project's own files), or *estimate*.

## 1. What is needed


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What is needed, scrolls sideways" style="--tw:983px" markdown="1">

| Part | Version | Kind | Licence, as its own file states it | iPhone file for Python 3.15 |
|---|---|---|---|---|
| matplotlib | 3.11.2 (2026-09-11) | compiled | matplotlib's own, BSD-style | none: its release workflow builds Linux, Windows and macOS only, up to Python 3.14 (read) |
| contourpy | 1.4.0 | compiled | BSD-3-Clause | none on PyPI. Its release notes call iPhone files "experimental", on a nightly service we may not read |
| kiwisolver | 1.5.1 | compiled | BSD (Modified BSD) | **yes**, iPhone (62,420 bytes) and Simulator (64,577); both fetched, hashes match |
| fonttools | 4.69.1 | plain Python | MIT | not needed |
| pyparsing | 3.3.4 | plain Python | MIT | not needed |
| cycler | 0.12.1 | plain Python | BSD | not needed |
| packaging | 26.3 | plain Python | Apache-2.0 or BSD-2-Clause | not needed |
| numpy | 2.6.0rc1 | compiled | BSD-3-Clause, 0BSD, MIT and CC0-1.0 | already in the app |
| Pillow | 13.0.0 | compiled | MIT-CMU | already in the app |
| python-dateutil | 4.0.0 | plain Python | BSD-3-Clause | already in the app |

</div>


fonttools has a second licence file. Of what it names, Adobe's glyph list (BSD-3-Clause), cu2qu (Google, Apache-2.0) and a piece of PyFilesystem2 (MIT) are part of the library itself; its fonts under the OFL are for its tests, and none is in the wheel.

"None" rests on the project's own workflow and on asking for the one file name it would have; the index can't be listed under our rules.

**C libraries that would be built into matplotlib:** Agg 2.4 (in its source), and five it downloads during the build: FreeType 2.14.3, HarfBuzz 14.1.0, libraqm 0.10.5, SheenBidi 3.0.0, Qhull 8.0.2.

**Licences.** Read in matplotlib's source: FreeType (its own licence, chosen over the GPL), HarfBuzz (Old MIT), libraqm (MIT), SheenBidi (Apache-2.0), Last Resort font (OFL-1.1), ColorBrewer (Apache-2.0), Solarized (MIT), Yorick (BSD-style). All look like families ADR-003 allows; Ines has not ruled on them. Not read yet: Qhull's own text, and each C archive file by file. The Computer Modern (BaKoMa) fonts are not allowed and must come out. The AMS and Courier 10 fonts are test data and would not ship.

**Taking Computer Modern out needs a small patch** (read, not run). matplotlib's default maths text (`DejaVuFonts` in `_mathtext.py`) still looks those fonts up, and draws the prime sign (`x'` in maths) from them. Without a patch the prime would be wrong, and each use would log warnings. The `cm` maths font choice must be switched off too.

## 2. Can our build tool do it today? No

The Investors' permission covers one program, `rules/pkg_sandbox.py`. In my copy, `rules/pkg_sandbox.py build kiwisolver --platform ios` answered `permission denied` (exit 126). No package code ran. The file is the Investors', so I changed nothing.

It needs:

1. **The right to run.** Its mode is 100644: `git update-index --chmod=+x rules/pkg_sandbox.py`. Asked for in #330 and #401; T-5235.
2. **The text of `tools/pkg_sandbox.py`**, keeping the four lines that name its own path. The locked copy is still the one of 2026-11-30 (blob 4e86010163); ours is b904e0b5af (T-5086). The old text wants a `virtualenv` download from an address our rules bar, and can't read the Python 3.15 in `/Library/Frameworks`.
3. **ninja where the build looks for it** (read). contourpy and matplotlib are built by ninja. cibuildwheel hands an iPhone build only the programs it finds on the PATH, and for contourpy, which asks for ninja by name, it stops if ninja is missing. matplotlib doesn't name it, so its recipe must (`CIBW_XBUILD_TOOLS=ninja`), or it fails later. Our tool pins ninja but never puts it on the PATH. This is new code, in no version of the tool.
4. **A way in for matplotlib's five C archives** (read). The build has no network, and our tool takes wheels only. This is new code too.
5. **Perhaps more system names in `MACH_ALLOW`.** The tool itself says a real build will ask for more. Each one is a reviewed line, and each one found is another approval. Not knowable without a build.

1 and 2 are ready to approve now, and are enough to start the tool, not to build matplotlib. contourpy also needs 3; matplotlib needs 3 and 4. **No text exists yet for 3 and 4**, so nobody can approve them today.

**The four files we can't fetch.** github.com's robots.txt bars the addresses of HarfBuzz, libraqm, Qhull and SheenBidi (checked with `tools/terms_guard.py`, nothing requested). An Investor would download them by hand, as with Pillow's three in #650. FreeType's address is not barred. matplotlib's source holds the expected SHA-256 of all five, so a hand-made download can be proved right.

**`tools/pkg_sandbox.py` was not used to build**, though the brief names it. It can run, but the permission doesn't cover it, and ADR-003 says nobody starts the build another way.

**Ines's part.** Her <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> on ready-made iPhone files covers numpy and Pillow only. She must widen it to kiwisolver, or we build that too.

## 3. The build

Not done, because of 2.

## 4. Size

**An estimate, from published files.** matplotlib's and contourpy's are the Mac files (matplotlib's for Python 3.14); kiwisolver's is the real iPhone file; the rest is plain Python, the same everywhere. Bytes counted by `tools/pkg_measure.py`, zipped by `tools/pkg_stage.py` (`zip -9`, as in `pywidget/packages/sizes.tsv`).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 4. Size, scrolls sideways" data-n="2" style="--tw:481px" markdown="1">

| Part, as it would ship | Files | Unzipped, bytes | Zipped, bytes |
|---|---:|---:|---:|
| matplotlib, Agg only | 212 | 17,892,902 | 7,344,623 |
| fonttools | 368 | 5,070,848 | 1,313,942 |
| contourpy | 22 | 1,030,183 | 280,873 |
| packaging | 28 | 499,179 | 131,160 |
| pyparsing | 22 | 475,022 | 126,007 |
| kiwisolver | 8 | 248,178 | 60,922 |
| cycler | 6 | 22,614 | 8,806 |
| **Total** | **666** | **25,238,926** | **9,266,333** |

</div>


- **With only the cuts the brief names** (tests, sample data, Computer Modern, every drawing part but Agg): **9,794,522 bytes zipped**, 27,110,327 unzipped. That is 0.21 MB under the 10 MB line.
- The table also leaves out what no iPhone drawing needs: PDF and PostScript font metrics, desktop toolbar pictures, type stubs, a manual page. That is 0.73 MB under the line.
- Both margins are thin for an estimate: an iPhone build can differ either way, and signing adds a little.
- With numpy and Pillow (6.12 MB) the compiled set is about 15.4 MB, under its 20 MB line.
- matplotlib's fonts are 3.8 MB of it zipped, and its compiled parts 2.1 MB.
- **A way down:** for drawing pictures, matplotlib uses only fonttools' table of letter names (`fontTools.agl`). Shipping only what that needs could save about 1 MB. Read, not tried.
- The four new plain-Python parts are 1.58 MB. ADR-003 counts them in matplotlib's 10 MB, but the build script counts by tier: it would put them on the plain-Python set, 2.71 of 3.0 MB today, and refuse. One line in the script or the page must settle that.

## 5. What is left

Hours are an estimate of our own clock time, runs and readings included, waits for approvals not. Only "into the app" has a real yardstick: joining Pillow took from 8:43 AM to a finished reading at 2:28 PM today, after a night of licence work from 12-24 to 12-25, and its iPhone file was ready-made. **The two build rows are guesses**: this tool has never made a real build.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 5. What is left, scrolls sideways" style="--tw:404px" markdown="1">

| Step | Hours |
|---|---:|
| ninja and the C archives in the build tool, with tests and a reader | 3 to 5 |
| Pins and recipes: matplotlib, contourpy, five C archives, an older setuptools_scm (matplotlib wants below 10, we pin 10.3.4) | 1 to 2 |
| contourpy for iPhone and Simulator, the first real build this tool ever makes | 1 to 3 |
| matplotlib, both | 3 to 8 |
| Into the app: signing, notices of five C libraries, fonts, the prime sign, the font cache's folder, figures closed between runs, the AI's line | 6 to 10 |
| Simulator and iPhone runs, memory, a reader, the merge | 3 to 5 |
| **Total** | **17 to 33** |

</div>


That is 2 to 4 working days of eight hours. We also work nights: without a pause it is about 1 to 1.5 days, and if everything went right the work alone could fit inside a day or two.

**I still call it more than a day or two**, for three reasons:
- It can't run without a pause. An Investor has to change the locked tool by hand, probably more than once (3, 4 and 5 above), and download four files. Ines has rulings to make.
- The build rows have no upper end. If one C library won't build for iPhone, the hours are wrong.
- It comes back with every new matplotlib and every new Python, below.

**What it costs again**
- A new matplotlib: 3 to 5 hours, and new downloads by hand if it moved to newer C libraries.
- A new Python (3.16, once a year): 4 to 8 hours, unless the projects publish iPhone files by then. A 3.15.x update should need no new build.
- A security fix in FreeType or HarfBuzz: ours to notice and rebuild. With Pillow the project does that.

**The riskiest part** is matplotlib's own build. Its project has no iPhone build, on its release or on its main branch, and five C libraries must be built for iPhone inside a sandbox that has never run a real build. If one won't build, the 3 to 8 hours are wrong.

## What I would do

Stop matplotlib here. If the Investors want it anyway, don't ask for the tool twice: write and test points 3 and 4 in `tools/` first, then ask once for all of 1 to 4 and the four files. contourpy is the cheap proof after that, 1 to 3 hours; decide on matplotlib when it has built. Asking again whether the projects publish iPhone files costs minutes, and could make most of this unnecessary.

A small bug on the way: `tools/pkg_pin.py` (`wheel_metadata`) and `tools/pkg_measure.py` (`licence_of`) both stop on matplotlib's licence field, because it is not plain ASCII. Not mended; it belongs to the task that pins matplotlib.
{% endraw %}

</div>
